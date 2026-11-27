import 'dotenv/config';
import express from 'express';

const app = express();

app.use(express.json({ limit: '20kb' }));
app.use(express.static('public'));

const PORT = process.env.PORT || 3000;
// نستخدم نموذج Gemini 2.5 Flash السريع والمجاني والممتاز في اللغة العربية
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// ---------- System prompts ----------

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

// دالة لتنظيف الرد من أي رموز أو حروف صينية/يابانية قد تظهر بالخطأ
function cleanReply(text, language) {
    if (!text) return '';
    let cleaned = text.replace(/[\u4E00-\u9FFF\u3400-\u4DBF\u3040-\u309F\u30A0-\u30FF\uAC00-\uD7AF]/g, '');
    if (language === 'ar') {
        cleaned = cleaned.replace(/[a-zA-Z]/g, '');
    }
    return cleaned.replace(/\s{2,}/g, ' ').trim();
}

// ---------- Crisis detection ----------

function normalizeArabic(text) {
    return text
        .replace(/[\u064B-\u0652\u0640]/g, '')
        .replace(/[أإآ]/g, 'ا')
        .replace(/ى/g, 'ي');
}

const CRISIS_AR = /انتحر|اقتل نفسي|انهي حياتي|انهاء حياتي|اذي نفسي|اؤذي نفسي|اجرح نفسي|(ابي|ابغى|ابغي|اريد ان|ودي|اتمنى ان|اتمنى لو|نفسي) ?(اموت|موت)|(ما|مو|لا) ?(ابي|ابغى|ابغي|اريد) ?(اعيش|ان اعيش)|كرهت حياتي|تعبت من الحياة/;
const CRISIS_EN = /suicid|kill myself|end my life|want to die|wanna die|hurt myself|self[- ]?harm|don'?t want to (live|be alive)/i;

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

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'Raha AI', model: MODEL });
});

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

    if (isCrisis(lastUser.content)) {
        return res.json({ reply: CRISIS_REPLY[language], crisis: true });
    }

    if (!GEMINI_API_KEY) {
        console.error('[Gemini] Missing GEMINI_API_KEY in environment variables!');
        return res.json({ reply: FALLBACK.busy[language] });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
        // تحويل المحادثة لتتوافق مع صيغة Google Gemini API
        const contents = messages.map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }]
        }));

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                systemInstruction: {
                    parts: [{ text: getSystemPrompt(language) }]
                },
                contents,
                generationConfig: {
                    temperature: 0.3,
                    maxOutputTokens: 200
                }
            }),
            signal: controller.signal
        });

        if (!response.ok) {
            const errText = await response.text();
            console.error(`[Gemini] HTTP ${response.status}:`, errText);
            return res.json({ reply: FALLBACK.busy[language] });
        }

        const data = await response.json();
        const rawReply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        const reply = cleanReply(rawReply, language);

        return res.json({ reply: reply || FALLBACK.empty[language] });

    } catch (error) {
        console.error('[Gemini] request failed:', error.name === 'AbortError' ? 'timeout' : error.message);
        return res.json({ reply: FALLBACK.busy[language] });
    } finally {
        clearTimeout(timeout);
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Raha is running on port ${PORT}`);
});