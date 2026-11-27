import 'dotenv/config';
import express from 'express';

const app = express();

// تقييد حجم الطلبات وحماية الخادم من الحمولات الكبيرة
app.use(express.json({ limit: '20kb' }));
// تقديم ملفات الواجهة الأمامية الثابتة من مجلد public
app.use(express.static('public'));

const PORT = process.env.PORT || 3000;

// قائمة النماذج المرتبة: يبدأ بالنموذج المطلوب ثم ينتقل تلقائياً للبدائل
// ملاحظة: تمت إزالة النماذج المتقاعدة (gemini-2.0-flash و gemini-2.5-flash-lite)
const PRIMARY_MODEL = (process.env.GEMINI_MODEL || 'gemini-3.8-flash').trim();
const CANDIDATE_MODELS = Array.from(new Set([
    PRIMARY_MODEL,
    'gemini-3.8-flash',
    'gemini-3.5-flash-lite'
]));
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// إعدادات إعادة المحاولة
const RETRY_STATUSES = [429, 503, 504];      // أخطاء مؤقتة: أعد المحاولة على نفس النموذج
const FALLBACK_STATUSES = [404, 429, 500, 502, 503, 504]; // انتقل للنموذج التالي
const MAX_ATTEMPTS_PER_MODEL = 2;
const RETRY_DELAY_MS = 2000;
const TOTAL_DEADLINE_MS = 45000;             // حد أقصى لإجمالي وقت الطلب

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// ---------- System prompts ----------

/**
 * يبني تعليمات النظام الخاصة بمساعد "راحة" حسب اللغة المختارة
 * @param {'ar' | 'en'} language
 * @returns {string}
 */
function getSystemPrompt(language) {
    if (language === 'en') {
        return `You are Raha, a warm and calm assistant for mental wellness and sleep.
Reply in English only, in 2 to 3 short sentences. Never use any Chinese, Japanese, or Arabic characters.
First acknowledge how the user feels, then give one simple, practical suggestion.
Never diagnose and never recommend medication.
If the user seems to be in danger, encourage them to contact emergency services or someone they trust.`;
    }
    return `أنت راحة، مساعد ودود وهادئ للصحة النفسية والنوم.
أجب باللغة العربية الفصحى البسيطة والواضحة فقط، في جملتين إلى ثلاث جمل قصيرة وبنبرة دافئة.
يُمنع منعاً باتاً استخدام أي حروف أو كلمات صينية أو يابانية أو إنجليزية أو أي لغة غير العربية في ردك.
ابدأ بالاعتراف بشعور المستخدم، ثم قدّم نصيحة عملية واحدة وبسيطة.
لا تشخّص ولا تنصح بأدوية.
إذا بدا أن المستخدم في خطر، شجّعه على التواصل مع الطوارئ أو مع شخص يثق به.`;
}

/**
 * ينظف نص الرد من أي حروف غير مرغوبة مثل الرموز الآسيوية أو الحروف الإنجليزية عند اختيار العربية
 * @param {string} text
 * @param {'ar' | 'en'} language
 * @returns {string}
 */
function cleanReply(text, language) {
    if (!text) return '';
    let cleaned = text.replace(/[\u4E00-\u9FFF\u3400-\u4DBF\u3040-\u309F\u30A0-\u30FF\uAC00-\uD7AF]/g, '');
    if (language === 'ar') {
        cleaned = cleaned.replace(/[a-zA-Z]/g, '');
    }
    return cleaned.replace(/\s{2,}/g, ' ').trim();
}

// ---------- Crisis detection ----------

/**
 * يوحّد بعض أشكال الحروف العربية والتشكيل لتسهيل الكشف الدقيق عن عبارات الخطر
 * @param {string} text
 * @returns {string}
 */
function normalizeArabic(text) {
    return text
        .replace(/[\u064B-\u0652\u0640]/g, '')
        .replace(/[أإآ]/g, 'ا')
        .replace(/ى/g, 'ي');
}

const CRISIS_AR = /انتحر|اقتل نفسي|انهي حياتي|انهاء حياتي|اذي نفسي|اؤذي نفسي|اجرح نفسي|(ابي|ابغى|ابغي|اريد ان|ودي|اتمنى ان|اتمنى لو|نفسي) ?(اموت|موت)|(ما|مو|لا) ?(ابي|ابغى|ابغي|اريد) ?(اعيش|ان اعيش)|كرهت حياتي|تعبت من الحياة/;
const CRISIS_EN = /suicid|kill myself|end my life|want to die|wanna die|hurt myself|self[- ]?harm|don'?t want to (live|be alive)/i;

/**
 * يتحقق مما إذا كانت الرسالة تتضمن إشارات خطر أو إيذاء للنفس
 * @param {string} text
 * @returns {boolean}
 */
function isCrisis(text) {
    if (typeof text !== 'string') return false;
    return CRISIS_AR.test(normalizeArabic(text)) || CRISIS_EN.test(text);
}

const CRISIS_REPLY = {
    ar: 'أنا آسف أنك تمر بهذا الألم، وما تقوله مهم جداً. أنت لست وحدك، وسلامتك أهم شيء الآن. إذا كنت في خطر أو تفكر بإيذاء نفسك، تواصل فوراً مع الطوارئ (911 في السعودية) أو مع مركز وزارة الصحة (937)، أو اطلب من شخص قريب منك أن يبقى معك الآن.',
    en: "I'm really sorry you're going through this, and what you shared matters. You're not alone, and your safety comes first. If you're in danger or thinking about hurting yourself, please contact your local emergency services right now (911 in Saudi Arabia, or 937 for the Ministry of Health), or ask someone close to you to stay with you."
};

const FALLBACK = {
    busy: {
        ar: 'تعذّر الرد الآن. جرّب مرة ثانية بعد قليل، وخذ نفساً عميقاً في هذي الأثناء.',
        en: "I couldn't reply just now. Please try again in a moment, and take a deep breath in the meantime."
    },
    empty: {
        ar: 'ما وصلني رد واضح، ممكن تعيد صياغة سؤالك؟',
        en: "I didn't get a clear reply. Could you rephrase your question?"
    }
};

// ---------- Routes ----------

// نقطة فحص حالة الخادم والنموذج الأساسي
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'Raha AI', model: PRIMARY_MODEL });
});

// نقطة استقبال رسائل المحادثة وإرجاع رد المساعد الذكي
app.post('/api/chat', async (req, res) => {
    const language = req.body?.language === 'en' ? 'en' : 'ar';
    const raw = req.body?.messages;

    if (!Array.isArray(raw) || raw.length === 0) {
        return res.status(400).json({ error: 'Invalid message.' });
    }

    const messages = raw
        .filter(m => m && ['user', 'assistant'].includes(m.role) && typeof m.content === 'string' && m.content.trim())
        .slice(-8)
        .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));

    const lastUser = [...messages].reverse().find(m => m.role === 'user');

    if (!lastUser) {
        return res.status(400).json({ error: 'Invalid message.' });
    }

    // الرد الفوري الآمن في حال رصد مؤشرات خطر
    if (isCrisis(lastUser.content)) {
        return res.json({ reply: CRISIS_REPLY[language], crisis: true });
    }

    // التحقق من وجود مفتاح Gemini قبل إرسال الطلب
    if (!GEMINI_API_KEY) {
        console.error('[Gemini] Missing GEMINI_API_KEY in environment variables!');
        return res.json({ reply: FALLBACK.busy[language] });
    }

    // تحويل سجل المحادثة لصيغة Google Gemini API
    const contents = messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
    }));

    const requestBody = JSON.stringify({
        systemInstruction: {
            parts: [{ text: getSystemPrompt(language) }]
        },
        contents,
        generationConfig: {
            temperature: 0.3,
            // رُفع من 200 لأن بعض النماذج الحديثة تستهلك جزءاً منه في التفكير
            maxOutputTokens: 400
        }
    });

    /**
     * يستدعي نموذج Gemini المحدد مع مهلة زمنية ومعالجة آمنة للأخطاء
     * @param {string} modelName
     */
    async function callModel(modelName) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 18000);
        try {
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: requestBody,
                    signal: controller.signal
                }
            );

            if (!response.ok) {
                const errText = await response.text();
                console.error(`[Gemini:${modelName}] HTTP ${response.status}:`, errText);
                return { ok: false, status: response.status, reply: null };
            }

            const data = await response.json();
            // دمج كل أجزاء النص في الرد (بدل الجزء الأول فقط)
            const parts = data.candidates?.[0]?.content?.parts || [];
            const rawReply = parts.map(p => p.text || '').join('').trim();
            const reply = cleanReply(rawReply, language);
            return { ok: true, status: 200, reply };
        } catch (error) {
            console.error(`[Gemini:${modelName}] request failed:`, error.name === 'AbortError' ? 'timeout' : error.message);
            return { ok: false, status: 504, reply: null };
        } finally {
            clearTimeout(timeout);
        }
    }

    try {
        const startedAt = Date.now();

        // تجربة النماذج بالترتيب، مع إعادة المحاولة عند الأخطاء المؤقتة (503/429/504)
        // والانتقال للنموذج التالي عند 404 أو بعد استنفاد المحاولات
        for (const modelName of CANDIDATE_MODELS) {
            for (let attempt = 1; attempt <= MAX_ATTEMPTS_PER_MODEL; attempt++) {
                if (Date.now() - startedAt > TOTAL_DEADLINE_MS) {
                    return res.json({ reply: FALLBACK.busy[language] });
                }

                const result = await callModel(modelName);

                if (result.ok) {
                    return res.json({ reply: result.reply || FALLBACK.empty[language] });
                }

                // خطأ مؤقت: انتظر ثم أعد المحاولة على نفس النموذج
                if (RETRY_STATUSES.includes(result.status) && attempt < MAX_ATTEMPTS_PER_MODEL) {
                    await sleep(RETRY_DELAY_MS);
                    continue;
                }

                // غير ذلك: اخرج من حلقة المحاولات وانتقل للنموذج التالي
                break;
            }
        }

        return res.json({ reply: FALLBACK.busy[language] });
    } catch (unexpectedError) {
        console.error('[Gemini] unexpected error:', unexpectedError.message);
        return res.json({ reply: FALLBACK.busy[language] });
    }
});

// تشغيل الخادم والاستماع على المنفذ المحدد
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Raha is running on port ${PORT} (primary model: ${PRIMARY_MODEL})`);
});