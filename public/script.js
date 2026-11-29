
// ==========================================
// RAHA - MAIN JAVASCRIPT
// ==========================================

const $ = s => document.querySelector(s);

$('#year').textContent = new Date().getFullYear();

// ==========================================
// TRANSLATIONS
// ==========================================

const translations = {

ar: {
    logo: "راحة",
    logoSub: "مساحة لطمأنينتك",

    navHome: "الرئيسية",
    navMental: "الصحة النفسية",
    navAwareness: "التوعية",
    navSleep: "النوم",
    navMood: "مزاجي",
    navAssistant: "المساعد الذكي",
    navCta: "ابدأ المحادثة ✨",

    heroEyebrow: "🌿 مساحتك الهادئة تبدأ هنا",
    heroTitle: "خذ نفسًا عميقًا،",
    heroSubtitle: "كل يوم فرصة للراحة.",
    heroDescription: "نصائح بسيطة للصحة النفسية، وعادات نوم أفضل، ومساحة آمنة للتعبير عن مشاعرك مع مساعد ذكي يقدم إرشادات عامة.",
    heroButton: "تحدث مع المساعد ←",
    tipsButton: "اكتشف النصائح",
    trust: "♡ خطوة صغيرة اليوم تصنع فرقًا غدًا",
    artText: "امنح نفسك لحظة هدوء ✦",

    care: "اهتم بنفسك",
    pathsTitle: "مسارات صغيرة لحياة أكثر توازنًا",
    pathsDescription: "اختر ما تحتاجه اليوم وابدأ بخطوة بسيطة.",

    mentalTitle: "صحتك النفسية",
    mentalDescription: "طرق لطيفة للتعامل مع التوتر والضغوط اليومية.",
    sleepTitle: "نوم هانئ",
    sleepDescription: "عادات تساعدك على الاسترخاء وتحسين جودة نومك.",
    moodTitle: "كيف تشعر اليوم؟",
    moodDescription: "سجّل مزاجك وتعرّف على مشاعرك دون أحكام.",
    discover: "اكتشف المزيد ←",
    recordMood: "سجّل مزاجك ←",

    peace: "🪴 راحة بالك",
    mentalHeading: "صحتك النفسية تستحق الاهتمام",
    mentalIntro: "لا تحتاج إلى تغيير كل شيء دفعة واحدة. ابدأ بعادات صغيرة قابلة للاستمرار.",
    tip1: "خذ استراحة قصيرة من الشاشات خلال يومك.",
    tip2: "تحدث مع شخص تثق به عندما تشعر بالضغط.",
    tip3: "خصص وقتًا لنشاط تستمتع به.",
    tip4: "اطلب مساعدة مختص إذا أثرت الأعراض في حياتك اليومية.",
    beKind: "كن لطيفًا مع نفسك",

    // AWARENESS SECTION
    awEyebrow: "💚 تعرّف أكثر",
    awTitle: "ما هي الصحة النفسية؟ ولماذا نتحدث عنها؟",
    awIntro: "الصحة النفسية ليست غياب المرض فقط، بل هي حالة توازن تساعدك على مواجهة ضغوط الحياة، والتعلّم والعمل، والمشاركة في مجتمعك.",
    awMonth: "أكتوبر",
    aw3Chip: "اليوم العالمي للصحة النفسية",
    aw3Title: "يوم واحد، ورسالة تمتد لكل أيام السنة",
    aw3Text: "في 10 أكتوبر من كل عام يلتقي العالم حول فكرة واحدة: أن الصحة النفسية حق للجميع. بدأه الاتحاد العالمي للصحة النفسية عام 1992، وتدعمه منظمة الصحة العالمية، لنشر الوعي وتقليل الوصمة وتشجيع الدعم. ولكل عام شعار مختلف.",
    aw1Title: "الصحة النفسية للجميع",
    aw1Text: "كما نهتم بصحة أجسامنا، نحتاج أن نهتم بصحتنا النفسية. وكل إنسان يمر بأيام صعبة، وهذا لا يعني ضعفًا.",
    aw2Title: "لماذا هذا الاهتمام؟",
    aw2Text: "الخوف من نظرة الناس يمنع كثيرين من طلب المساعدة. والحديث بصراحة عن الصحة النفسية يكسر الصمت ويشجّع على الدعم المبكر.",
    awStatPre: "أكثر من",
    awStatNum: "1 مليار",
    awStatText: "إنسان حول العالم يعيش مع حالة صحة نفسية. لست وحدك.",
    awStatSrc: "المصدر: منظمة الصحة العالمية، 2025",
    awSourcesTitle: "مصادر موثوقة للمزيد",
    awSrc1Name: "منظمة الصحة العالمية (WHO)",
    awSrc1Desc: "حقائق وإرشادات وتقارير عن الصحة النفسية حول العالم.",
    awSrc2Name: "الاتحاد العالمي للصحة النفسية (WFMH)",
    awSrc2Desc: "الجهة التي أسّست اليوم العالمي للصحة النفسية.",
    awVisit: "زيارة الموقع ↗",

    sweetDreams: "أحلام سعيدة",
    quietNight: "ليلة أكثر هدوءًا",
    sleepHeading: "روتين بسيط لنوم أفضل",
    sleepIntro: "النوم الجيد يبدأ بعادات متكررة ومريحة.",
    sleepTip1: "حاول النوم والاستيقاظ في أوقات متقاربة.",
    sleepTip2: "قلل الكافيين في ساعات المساء.",
    sleepTip3: "اجعل غرفتك هادئة ومظلمة ومعتدلة الحرارة.",
    sleepTip4: "خفف استخدام الشاشات قبل النوم.",
    breatheButton: "جرّب تمرين التنفس",
    stop: "إيقاف",
    breathInstruction: "اتبع الدائرة: شهيق 4 ثوانٍ، زفير 6 ثوانٍ.",

    moment: "لحظة مع نفسك",
    moodHeading: "كيف تشعر اليوم؟",
    moodIntro: "اختر شعورك، فكل المشاعر تستحق أن نفهمها.",
    happy: "سعيد",
    calm: "هادئ",
    stressed: "متوتر",
    sad: "حزين",
    tired: "متعب",
    moodPlaceholder: "اضغط على الشعور الذي يعبّر عنك.",
    moodNote: "يُحفظ اختيارك على هذا الجهاز فقط، وليس تقييمًا طبيًا.",

    moodHappy: "جميل! استمتع بهذه اللحظة وشارك طاقتك الإيجابية 🌼",
    moodCalm: "الهدوء هدية. خذ وقتك واستمتع بها 🌿",
    moodStressed: "قد يساعدك التنفس البطيء أو أخذ استراحة قصيرة 💚",
    moodSad: "مشاعرك مهمة. ربما يساعدك الحديث مع شخص تثق به 💜",
    moodTired: "حاول منح جسمك وقتًا للراحة والاهتمام بنومك 🌙",

    inhale: "شهيق",
    exhale: "زفير",

    smartCompanion: "✨ رفيقك الذكي",
    assistantHeading: "تحدث مع مساعد راحة",
    assistantIntro: "اسأل عن الاسترخاء، التوتر أو تحسين النوم، واحصل على إرشادات عامة.",
    assistantName: "مساعد راحة الذكي",
    assistantNote: "إرشادات عامة • ليس بديلاً عن المختص",
    welcomeMessage: "أهلًا بك في راحة 🌿 أنا هنا لأشاركك نصائح عامة عن الصحة النفسية والنوم. كيف أقدر أساعدك اليوم؟",

    prompt1: "تخفيف التوتر 🌱",
    prompt2: "نوم أفضل 🌙",
    prompt3: "تمرين استرخاء 🧘",

    inputPlaceholder: "اكتب سؤالك هنا...",
    send: "إرسال ←",
    chatTeaser: "مرحبًا 👋 كيف تشعر اليوم؟ أنا هنا لأسمعك.",
    chatOnline: "متاح الآن، اسألني أي شيء",
    chatOpen: "افتح المساعد الذكي",
    chatClose: "إغلاق",
    chatSend: "إرسال",

    journeyLabel: "🌷 رحلتي مع مزاجي",
    journeyTitle: "مساحة مخصصة لشعورك",
    journeyIntro: "لأن كل شعور يحتاج إلى عناية مختلفة.",
    chooseMoodTitle: "اختر شعورك أولاً",
    chooseMoodText: "سنقترح عليك نصيحة وتمريناً يناسبان مزاجك.",
    weeklyLabel: "📊 متابعة أسبوعية",
    weeklyTitle: "ملخص مزاجك خلال 7 أيام",
    privacyMood: "بياناتك محفوظة على جهازك فقط.",

    langLabel: "اللغة",
    themeLabel: "تغيير المظهر",
    thinking: "جاري التفكير...",
    connectionError: "تعذر الاتصال بالمساعد الذكي.",
    responseError: "لم يصل رد من المساعد.",

    disclaimer: "تنبيه: المعلومات هنا للتوعية العامة فقط وليست تشخيصًا أو علاجًا. في حالات الخطر الفوري، تواصل مع خدمات الطوارئ المحلية.",

    footerText: "لأن راحتك مهمة، خطوة بخطوة.",
    footerCopyright: "راحة • معلومات توعوية عامة"
},

en: {
    logo: "Raha",
    logoSub: "A space for your peace",

    navHome: "Home",
    navMental: "Mental Health",
    navAwareness: "Awareness",
    navSleep: "Sleep",
    navMood: "My Mood",
    navAssistant: "AI Assistant",
    navCta: "Start Chat ✨",

    heroEyebrow: "🌿 Your peaceful space starts here",
    heroTitle: "Take a deep breath,",
    heroSubtitle: "Every day is a chance to relax.",
    heroDescription: "Simple mental health tips, better sleep habits, and a safe space to express your feelings with an AI assistant providing general guidance.",
    heroButton: "Talk to the Assistant →",
    tipsButton: "Explore Tips",
    trust: "♡ A small step today makes a difference tomorrow",
    artText: "Give yourself a moment of peace ✦",

    care: "Take Care of Yourself",
    pathsTitle: "Small Steps Toward a Balanced Life",
    pathsDescription: "Choose what you need today and start with a simple step.",

    mentalTitle: "Mental Health",
    mentalDescription: "Gentle ways to manage stress and everyday pressure.",
    sleepTitle: "Better Sleep",
    sleepDescription: "Habits that help you relax and improve sleep quality.",
    moodTitle: "How Are You Feeling Today?",
    moodDescription: "Track your mood and understand your feelings without judgment.",
    discover: "Discover More →",
    recordMood: "Track Your Mood →",

    peace: "🪴 Peace of Mind",
    mentalHeading: "Your Mental Health Deserves Attention",
    mentalIntro: "You don't need to change everything at once. Start with small, sustainable habits.",
    tip1: "Take short breaks from screens throughout your day.",
    tip2: "Talk to someone you trust when you feel stressed.",
    tip3: "Make time for an activity you enjoy.",
    tip4: "Seek professional help if symptoms affect your daily life.",
    beKind: "Be Kind to Yourself",

    // AWARENESS SECTION
    awEyebrow: "💚 Learn more",
    awTitle: "What is mental health, and why do we talk about it?",
    awIntro: "Mental health is more than the absence of illness. It is a state of balance that helps you cope with life's pressures, learn and work, and take part in your community.",
    awMonth: "October",
    aw3Chip: "World Mental Health Day",
    aw3Title: "One day, a message for every day of the year",
    aw3Text: "Every 10 October the world comes together around one idea: mental health is a right for everyone. It was started in 1992 by the World Federation for Mental Health and is supported by the World Health Organization, to raise awareness, reduce stigma and encourage support. Each year has a different theme.",
    aw1Title: "Mental health is for everyone",
    aw1Text: "Just as we care for our bodies, we need to care for our minds. Everyone has hard days, and that is not a weakness.",
    aw2Title: "Why does it matter?",
    aw2Text: "Fear of being judged stops many people from asking for help. Talking openly about mental health breaks the silence and encourages early support.",
    awStatPre: "More than",
    awStatNum: "1 billion",
    awStatText: "people worldwide live with a mental health condition. You are not alone.",
    awStatSrc: "Source: World Health Organization, 2025",
    awSourcesTitle: "Trusted sources to learn more",
    awSrc1Name: "World Health Organization (WHO)",
    awSrc1Desc: "Facts, guidance and reports on mental health worldwide.",
    awSrc2Name: "World Federation for Mental Health (WFMH)",
    awSrc2Desc: "The organization that founded World Mental Health Day.",
    awVisit: "Visit website ↗",

    sweetDreams: "Sweet Dreams",
    quietNight: "A More Peaceful Night",
    sleepHeading: "A Simple Routine for Better Sleep",
    sleepIntro: "Good sleep starts with consistent and relaxing habits.",
    sleepTip1: "Try to sleep and wake up at similar times.",
    sleepTip2: "Reduce caffeine in the evening.",
    sleepTip3: "Keep your bedroom quiet, dark, and at a comfortable temperature.",
    sleepTip4: "Reduce screen time before bedtime.",
    breatheButton: "Try the Breathing Exercise",
    stop: "Stop",
    breathInstruction: "Follow the circle: inhale for 4 seconds, exhale for 6 seconds.",

    moment: "A Moment With Yourself",
    moodHeading: "How Are You Feeling Today?",
    moodIntro: "Choose your feeling. Every emotion deserves to be understood.",
    happy: "Happy",
    calm: "Calm",
    stressed: "Stressed",
    sad: "Sad",
    tired: "Tired",
    moodPlaceholder: "Select the feeling that describes you.",
    moodNote: "Your choice is saved only on this device. This is not a medical assessment.",

    moodHappy: "Wonderful! Enjoy this moment and share your positive energy 🌼",
    moodCalm: "Calmness is a gift. Take your time and enjoy it 🌿",
    moodStressed: "Slow breathing or taking a short break may help 💚",
    moodSad: "Your feelings matter. Talking to someone you trust may help 💜",
    moodTired: "Give your body time to rest and take care of your sleep 🌙",

    inhale: "Inhale",
    exhale: "Exhale",

    smartCompanion: "✨ Your Smart Companion",
    assistantHeading: "Talk to Raha Assistant",
    assistantIntro: "Ask about relaxation, stress, or better sleep and receive general guidance.",
    assistantName: "Raha AI Assistant",
    assistantNote: "General guidance • Not a replacement for a professional",
    welcomeMessage: "Welcome to Raha 🌿 I'm here to share general tips about mental health and sleep. How can I help you today?",

    prompt1: "Reduce Stress 🌱",
    prompt2: "Better Sleep 🌙",
    prompt3: "Relaxation Exercise 🧘",

    inputPlaceholder: "Write your question here...",
    send: "Send →",
    chatTeaser: "Hi 👋 How are you feeling today? I'm here to listen.",
    chatOnline: "Online now, ask me anything",
    chatOpen: "Open the AI assistant",
    chatClose: "Close",
    chatSend: "Send",

    journeyLabel: "🌷 My Mood Journey",
    journeyTitle: "A space for your feelings",
    journeyIntro: "Because every feeling needs different care.",
    chooseMoodTitle: "Choose your mood first",
    chooseMoodText: "We'll suggest advice and an exercise that fit your mood.",
    weeklyLabel: "📊 Weekly Tracking",
    weeklyTitle: "Your mood summary for the last 7 days",
    privacyMood: "Your data is saved on your device only.",

    langLabel: "Language",
    themeLabel: "Change theme",
    thinking: "Thinking...",
    connectionError: "Unable to connect to the AI assistant.",
    responseError: "No response was received.",

    disclaimer: "Notice: This information is for general awareness only and is not a diagnosis or treatment. In an immediate emergency, contact your local emergency services.",

    footerText: "Because your comfort matters, one step at a time.",
    footerCopyright: "Raha • General Awareness Information"
}

};

// ==========================================
// LANGUAGE SYSTEM
// ==========================================

let currentLanguage = localStorage.getItem('raha-language') || 'ar';

if (!['ar', 'en'].includes(currentLanguage)) {
    currentLanguage = 'ar';
}

function getCurrentLanguage() {
    return currentLanguage;
}

function getText(arabic, english) {
    return currentLanguage === 'en' ? english : arabic;
}

function t(key) {
    return translations[currentLanguage][key] || key;
}

function setLanguage(lang) {
    if (!['ar', 'en'].includes(lang) || lang === currentLanguage) return;
    currentLanguage = lang;
    localStorage.setItem('raha-language', currentLanguage);
    applyLanguage();
}

function changeLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    localStorage.setItem('raha-language', currentLanguage);
    applyLanguage();
}

function applyLanguage() {
    const isArabic = currentLanguage === 'ar';

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        element.placeholder = t(key);
    });

    document.querySelectorAll('[data-mood]').forEach(btn => {
        const moodKey = {
            سعيد: 'happy',
            هادئ: 'calm',
            متوتر: 'stressed',
            حزين: 'sad',
            متعب: 'tired'
        }[btn.dataset.mood];

        if (moodKey) {
            btn.querySelector('span').textContent = t(moodKey);
        }
    });

    document.querySelectorAll('.lang-opt').forEach(btn => {
        const active = btn.dataset.lang === currentLanguage;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
    });

    const themeBtn = $('#themeBtn');
    if (themeBtn) {
        themeBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    }

    const chatInput = $('#chatInput');
    if (chatInput) {
        chatInput.setAttribute('aria-label', t('inputPlaceholder'));
    }

    if (selectedMood && moodMessageKeys[selectedMood]) {
        const moodResult = $('#moodResult');
        if (moodResult) moodResult.textContent = t(moodMessageKeys[selectedMood]);
    }

    updateBreathingText();
    renderMoodJourney();
    renderWeeklyMood();

    if (typeof updateWidgetLabels === 'function') updateWidgetLabels();

    const messages = $('#messages');
    if (messages) messages.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';

    document.title = isArabic
        ? 'راحة | صحتك النفسية ونومك'
        : 'Raha | Mental Health & Sleep';

    document.querySelectorAll('[data-prompt-ar]').forEach(btn => {
        btn.dataset.prompt = isArabic
            ? btn.dataset.promptAr
            : btn.dataset.promptEn;
    });
}

document.querySelectorAll('.lang-opt').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// ==========================================
// DARK / LIGHT MODE
// ==========================================

function applyTheme(theme) {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    localStorage.setItem('raha-theme', theme);

    const themeBtn = $('#themeBtn');
    if (themeBtn) {
        themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
        metaTheme.content = theme === 'dark' ? '#172522' : '#e8f4f1';
    }
}

const savedTheme = localStorage.getItem('raha-theme') || 'light';
applyTheme(savedTheme);

const themeBtnElem = $('#themeBtn');
if (themeBtnElem) {
    themeBtnElem.addEventListener('click', () => {
        const isDark = document.body.classList.contains('dark-mode');
        applyTheme(isDark ? 'light' : 'dark');
    });
}

// ==========================================
// MOOD TRACKER & MESSAGE KEYS DEFINITION
// ==========================================

const moodMessageKeys = {
    سعيد: "moodHappy",
    هادئ: "moodCalm",
    متوتر: "moodStressed",
    حزين: "moodSad",
    متعب: "moodTired"
};

const moodJourneyContent = {
    ar: {
        happy: {
            icon: "🌼",
            title: "سعيد؟ حافظ على هذه الطاقة الجميلة",
            advice: "استمتع بلحظتك الحالية، وشارك سعادتك مع شخص تحبه. حاول أن تتذكر شيئاً جميلاً حدث اليوم.",
            exercise: "تمرين الامتنان: اكتب ثلاثة أشياء تشعر بالامتنان لوجودها في حياتك."
        },
        calm: {
            icon: "🌿",
            title: "أنت في حالة هدوء، استمتع بها",
            advice: "امنح نفسك وقتاً للاستمتاع بالسكينة، وحاول الابتعاد قليلاً عن الضوضاء والشاشات.",
            exercise: "تمرين الحضور: لاحظ خمسة أشياء تراها، وأربعة أشياء تلمسها، وثلاثة أصوات تسمعها."
        },
        stressed: {
            icon: "💚",
            title: "لا بأس، خذ الأمور خطوة بخطوة",
            advice: "ليس عليك حل كل شيء الآن. توقف قليلاً وخذ استراحة، وحاول تقسيم المهام الكبيرة إلى خطوات صغيرة.",
            exercise: "تمرين التنفس: خذ شهيقاً لمدة 4 ثوانٍ، ثم زفيراً ببطء لمدة 6 ثوانٍ. كرر ذلك عدة مرات دون إجبار نفسك."
        },
        sad: {
            icon: "💜",
            title: "مشاعرك مهمة وتستحق الاهتمام",
            advice: "لا تضغط على نفسك لتكون سعيداً طوال الوقت. تحدث مع شخص تثق به، وامنح نفسك مساحة للتعبير عن مشاعرك.",
            exercise: "تمرين الكتابة: اكتب ما تشعر به الآن دون أحكام، ثم اكتب شيئاً صغيراً قد يجعلك تشعر براحة أكبر."
        },
        tired: {
            icon: "🌙",
            title: "جسمك يحتاج إلى بعض الراحة",
            advice: "خفف المهام غير الضرورية، واشرب الماء، وامنح نفسك فرصة للاسترخاء والنوم الكافي.",
            exercise: "استراحة هادئة: ابتعد عن الشاشة لمدة 10 دقائق، وأغمض عينيك واسترخِ في مكان مريح."
        }
    },
    en: {
        happy: {
            icon: "🌼",
            title: "Feeling happy? Keep that beautiful energy",
            advice: "Enjoy the present moment and share your happiness with someone you care about. Remember something good that happened today.",
            exercise: "Gratitude exercise: Write down three things you feel grateful for in your life."
        },
        calm: {
            icon: "🌿",
            title: "Feeling calm? Enjoy this peaceful moment",
            advice: "Give yourself time to enjoy the quiet and take a little break from noise and screens.",
            exercise: "Mindfulness exercise: Notice five things you can see, four things you can touch, and three sounds you can hear."
        },
        stressed: {
            icon: "💚",
            title: "It's okay. Take things one step at a time",
            advice: "You don't have to solve everything right now. Take a break and divide big tasks into smaller steps.",
            exercise: "Breathing exercise: Inhale for 4 seconds, then slowly exhale for 6 seconds. Repeat comfortably."
        },
        sad: {
            icon: "💜",
            title: "Your feelings matter and deserve care",
            advice: "You don't have to feel happy all the time. Talk to someone you trust and give yourself space to express your feelings.",
            exercise: "Writing exercise: Write down how you feel without judging yourself, then write one small thing that might bring you comfort."
        },
        tired: {
            icon: "🌙",
            title: "Your body may need some rest",
            advice: "Reduce unnecessary tasks, drink some water, and give yourself a chance to relax and get enough sleep.",
            exercise: "Quiet break: Step away from screens for 10 minutes, close your eyes, and relax somewhere comfortable."
        }
    }
};

const moodNames = {
    ar: {
        سعيد: "سعيد",
        هادئ: "هادئ",
        متوتر: "متوتر",
        حزين: "حزين",
        متعب: "متعب"
    },
    en: {
        سعيد: "Happy",
        هادئ: "Calm",
        متوتر: "Stressed",
        حزين: "Sad",
        متعب: "Tired"
    }
};

const moodIcons = {
    سعيد: "😊",
    هادئ: "😌",
    متوتر: "😟",
    حزين: "😔",
    متعب: "😴"
};

const moodKeys = {
    سعيد: "happy",
    هادئ: "calm",
    متوتر: "stressed",
    حزين: "sad",
    متعب: "tired"
};

let selectedMood = null;
let moodHistory = [];

function getLocalDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

try {
    const savedHistory = JSON.parse(
        localStorage.getItem("raha-mood-history") || "[]"
    );

    if (Array.isArray(savedHistory)) {
        moodHistory = savedHistory.filter(item =>
            item &&
            moodKeys[item.mood] &&
            typeof item.date === "string"
        );
    }
} catch (error) {
    moodHistory = [];
}

function saveMoodHistory() {
    try {
        localStorage.setItem(
            "raha-mood-history",
            JSON.stringify(moodHistory)
        );
    } catch (error) {
        console.warn("Could not save mood history.");
    }
}

document.querySelectorAll("[data-mood]").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll("[data-mood]").forEach(b => {
            b.classList.remove("selected");
        });

        btn.classList.add("selected");
        selectedMood = btn.dataset.mood;

        moodHistory.push({
            mood: selectedMood,
            date: getLocalDate(),
            timestamp: Date.now()
        });

        moodHistory = moodHistory.slice(-500);
        saveMoodHistory();

        renderMoodJourney();
        renderWeeklyMood();

        const moodResult = $('#moodResult');
        if (moodResult && moodMessageKeys[selectedMood]) {
            moodResult.textContent = t(moodMessageKeys[selectedMood]);
        }
    });
});

function renderMoodJourney() {
    if (!selectedMood) return;

    const key = moodKeys[selectedMood];
    if (!key) return;

    const content = moodJourneyContent[currentLanguage][key];
    if (!content) return;

    const moodContentElem = $('#moodContent');

    if (moodContentElem) {
        moodContentElem.innerHTML = `
            <div class="advice-icon">${content.icon}</div>
            <h3>${content.title}</h3>
            <p>${content.advice}</p>
            <div class="advice-exercise">
                🧘 ${content.exercise}
            </div>
        `;

        moodContentElem.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    }
}

function renderWeeklyMood() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const lastSevenDays = new Date(today);
    lastSevenDays.setDate(today.getDate() - 6);

    const weeklyEntries = moodHistory.filter(entry => {
        const entryDate = new Date(entry.date + "T00:00:00");

        return (
            entryDate >= lastSevenDays &&
            entryDate <= today
        );
    });

    const counts = {
        سعيد: 0,
        هادئ: 0,
        متوتر: 0,
        حزين: 0,
        متعب: 0
    };

    weeklyEntries.forEach(entry => {
        if (counts[entry.mood] !== undefined) {
            counts[entry.mood]++;
        }
    });

    const total = weeklyEntries.length;
    const sortedCounts = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const mostMood = sortedCounts[0];
    const isArabic = currentLanguage === "ar";

    const weeklySummary = $('#weeklyMoodSummary');

    if (weeklySummary) {
        weeklySummary.innerHTML = `
            <div class="week-stat">
                <strong>${total}</strong>
                <span>${isArabic ? "إجمالي التسجيلات" : "Total entries"}</span>
            </div>
            <div class="week-stat">
                <strong>${new Set(weeklyEntries.map(e => e.date)).size}</strong>
                <span>${isArabic ? "أيام التسجيل" : "Days tracked"}</span>
            </div>
        `;
    }

    const weeklyBars = $('#weeklyMoodBars');

    if (weeklyBars) {
        weeklyBars.innerHTML = Object.entries(counts)
            .map(([mood, count]) => {
                const percentage = total ? (count / total) * 100 : 0;

                return `
                    <div class="week-bar-row">
                        <span>
                            ${moodIcons[mood]}
                            ${moodNames[currentLanguage][mood]}
                        </span>
                        <div class="week-bar-track">
                            <div class="week-bar-fill" style="width:${percentage}%"></div>
                        </div>
                        <strong>${count}</strong>
                    </div>
                `;
            }).join("");
    }

    const weeklyMost = $('#weeklyMoodMost');

    if (weeklyMost) {
        if (total === 0) {
            weeklyMost.textContent = isArabic
                ? "ابدأ بتسجيل مزاجك لتظهر لك إحصائيات الأسبوع 🌷"
                : "Start tracking your mood to see your weekly summary 🌷";
        } else {
            const tiedMoods = Object.entries(counts).filter(([, count]) => count === mostMood[1]);

            if (tiedMoods.length > 1) {
                weeklyMost.textContent = isArabic
                    ? "لديك أكثر من شعور متكرر هذا الأسبوع. جميع مشاعرك مهمة 💚"
                    : "You have several equally frequent moods this week. All your feelings matter 💚";
            } else {
                weeklyMost.textContent = isArabic
                    ? `أكثر شعور سجلته هذا الأسبوع: ${moodNames.ar[mostMood[0]]} ${moodIcons[mostMood[0]]}`
                    : `Your most frequently recorded mood this week: ${moodNames.en[mostMood[0]]} ${moodIcons[mostMood[0]]}`;
            }
        }
    }
}

const latestMood = [...moodHistory]
    .sort((a, b) => b.timestamp - a.timestamp)[0];

if (latestMood) {
    selectedMood = latestMood.mood;

    const moodBtn = document.querySelector(`[data-mood="${selectedMood}"]`);

    if (moodBtn) moodBtn.classList.add("selected");

    const moodResult = $('#moodResult');

    if (moodResult && moodMessageKeys[selectedMood]) {
        moodResult.textContent = t(moodMessageKeys[selectedMood]);
    }
}

renderMoodJourney();
renderWeeklyMood();

// ==========================================
// BREATHING EXERCISE
// ==========================================

let breathTimer;
let breathTime = 0;
let breathingActive = false;

function updateBreathingText() {
    const inhale = breathTime % 10 < 4;
    const breathCircle = $('#breathCircle');

    if (breathCircle) {
        breathCircle.textContent = inhale ? t('inhale') : t('exhale');
    }
}

const breatheBtn = $('#breatheBtn');

if (breatheBtn) {
    breatheBtn.addEventListener('click', () => {
        const breathingElem = $('#breathing');

        if (breathingElem) breathingElem.hidden = false;

        breathingActive = true;
        breathTime = 0;

        clearInterval(breathTimer);
        updateBreathingText();

        breathTimer = setInterval(() => {
            breathTime++;
            updateBreathingText();
        }, 1000);
    });
}

const stopBreathe = $('#stopBreathe');

if (stopBreathe) {
    stopBreathe.addEventListener('click', () => {
        clearInterval(breathTimer);
        breathingActive = false;

        const breathingElem = $('#breathing');

        if (breathingElem) breathingElem.hidden = true;
    });
}

// ==========================================
// AI CHAT
// ==========================================

const history = [];
let busy = false;

function bubble(text, who, language = getCurrentLanguage()) {
    const messagesContainer = $('#messages');

    if (!messagesContainer) return null;

    const el = document.createElement('div');
    el.className = 'bubble ' + who;
    el.textContent = text;
    el.dir = language === 'ar' ? 'rtl' : 'ltr';

    messagesContainer.appendChild(el);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    return el;
}

async function send(message) {
    if (busy || !message.trim()) return;

    busy = true;

    const language = getCurrentLanguage();
    const sendBtn = $('#sendBtn');
    const chatInput = $('#chatInput');

    if (sendBtn) sendBtn.disabled = true;
    if (chatInput) chatInput.value = '';

    bubble(message, 'user', language);

    history.push({
        role: 'user',
        content: message
    });

    const loading = bubble(
        t('thinking'),
        'bot',
        language
    );

    if (loading) {
        loading.textContent = '';
        loading.classList.add('typing');

        for (let i = 0; i < 3; i++) {
            loading.appendChild(document.createElement('span'));
        }
    }

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                language: language,
                messages: history.slice(-8)
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || t('connectionError')
            );
        }

        if (!data.reply) {
            throw new Error(t('responseError'));
        }

        if (loading) {
            loading.classList.remove('typing');
            loading.textContent = data.reply;
            loading.dir = language === 'ar' ? 'rtl' : 'ltr';
        }

        history.push({
            role: 'assistant',
            content: data.reply
        });

    } catch (error) {
        if (loading) {
            loading.classList.remove('typing');
            loading.textContent = error.message;
        }

        history.pop();

    } finally {
        busy = false;

        if (sendBtn) sendBtn.disabled = false;
        if (chatInput) chatInput.focus();

        const messagesContainer = $('#messages');

        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }
}

// ==========================================
// CHAT FORM
// ==========================================

const chatForm = $('#chatForm');

if (chatForm) {
    chatForm.addEventListener('submit', e => {
        e.preventDefault();

        const chatInput = $('#chatInput');

        if (chatInput) {
            send(chatInput.value);
        }
    });
}

// ==========================================
// QUICK PROMPTS
// ==========================================

document.querySelectorAll('[data-prompt-ar]').forEach(btn => {
    btn.addEventListener('click', () => {
        const message = currentLanguage === 'ar'
            ? btn.dataset.promptAr
            : btn.dataset.promptEn;

        send(message);
    });
});

// ==========================================
// FLOATING CHAT WIDGET
// ==========================================

const chatLauncher = $('#chatLauncher');
const chatPanel = $('#chatPanel');
const chatTeaser = $('#chatTeaser');
const launcherDot = $('#launcherDot');

let chatOpen = false;
let teaserTimer;

function updateWidgetLabels() {
    const set = (sel, key) => {
        const el = $(sel);

        if (el) el.setAttribute('aria-label', t(key));
    };

    set('#chatLauncher', chatOpen ? 'chatClose' : 'chatOpen');
    set('#chatPanel', 'assistantName');
    set('#chatCloseBtn', 'chatClose');
    set('#teaserClose', 'chatClose');
    set('#sendBtn', 'chatSend');
    set('#languageSwitch', 'langLabel');
    set('#themeBtn', 'themeLabel');
}

function hideTeaser() {
    clearTimeout(teaserTimer);

    if (chatTeaser) chatTeaser.classList.remove('show');
}

function setChat(open) {
    if (!chatPanel || !chatLauncher) return;

    if (!open && chatPanel.contains(document.activeElement)) {
        chatLauncher.focus({ preventScroll: true });
    }

    chatOpen = open;

    chatPanel.classList.toggle('open', open);
    chatPanel.inert = !open;

    chatLauncher.classList.toggle('open', open);
    chatLauncher.setAttribute('aria-expanded', String(open));

    document.body.classList.toggle('chat-open', open);

    updateWidgetLabels();
    hideTeaser();

    if (open) {
        sessionStorage.setItem('raha-chat-seen', '1');

        if (launcherDot) launcherDot.classList.add('gone');

        const box = $('#messages');

        if (box) box.scrollTop = box.scrollHeight;

        setTimeout(() => {
            const input = $('#chatInput');

            if (input && chatOpen) {
                input.focus({ preventScroll: true });
            }
        }, 380);
    }
}

if (chatLauncher && chatPanel) {
    chatLauncher.addEventListener('click', () => setChat(!chatOpen));

    const closeBtn = $('#chatCloseBtn');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => setChat(false));
    }

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && chatOpen) {
            setChat(false);
        }
    });

    // Every "Start chat" link on the page opens the widget
    document.querySelectorAll('a[href="#assistant"]').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            setChat(true);
        });
    });

    // Greeting bubble, once per visit
    if (!sessionStorage.getItem('raha-chat-seen') && chatTeaser) {
        setTimeout(() => {
            if (chatOpen) return;

            chatTeaser.classList.add('show');
            teaserTimer = setTimeout(hideTeaser, 12000);

        }, 2500);

        chatTeaser.addEventListener('click', () => setChat(true));

        const teaserClose = $('#teaserClose');

        if (teaserClose) {
            teaserClose.addEventListener('click', e => {
                e.stopPropagation();
                hideTeaser();
            });
        }

    } else if (launcherDot) {
        launcherDot.classList.add('gone');
    }

    // Small wiggle every few seconds to catch the eye
    setInterval(() => {
        if (chatOpen) return;

        chatLauncher.classList.add('wiggle');

        setTimeout(() => {
            chatLauncher.classList.remove('wiggle');
        }, 1000);

    }, 9000);
}

// ==========================================
// INITIALIZE
// ==========================================

applyLanguage();
renderMoodJourney();
renderWeeklyMood();
