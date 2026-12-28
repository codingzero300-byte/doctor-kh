import React, { createContext, useContext, useEffect, useState } from "react";

export const LS_KEY = "dr_khadija_lang";
export const WHATSAPP_NUMBER = "9665XXXXXXXX"; // TODO: replace with Dr. Khadija's real WhatsApp number

export const IMAGES = {
  hero: "https://images.pexels.com/photos/20002955/pexels-photo-20002955.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1000&w=760",
  about: "https://images.unsplash.com/photo-1675270970983-37a3889e8d29?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwzfHxmZW1hbGUlMjBkb2N0b3IlMjBudXRyaXRpb25pc3QlMjBwb3J0cmFpdCUyMGVsZWdhbnR8ZW58MHx8fHwxNzk4Mzg5NDQzfDA&ixlib=rb-4.1.0&q=85&w=900",
  bentoTherapeutic: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  bentoWeight: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  bentoKids: "https://images.unsplash.com/photo-1610415958681-7aabb05711f5?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  bentoMeals: "https://images.unsplash.com/photo-1505498753650-ac9cb50b158d?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  clinic: "https://images.unsplash.com/photo-1773895314453-5da2901061f6?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
};

const dict = {
  ar: {
    dir: "rtl",
    brand: "د. خديجة",
    brandSub: "تغذية علاجية وإكلينيكية",
    nav_about: "عن الدكتورة",
    nav_specialties: "التخصصات",
    nav_programs: "البرامج",
    nav_stories: "تجارب النجاح",
    nav_faq: "الأسئلة",
    nav_book: "احجز موعدك",
    nav_cta: "احجز استشارتك",
    hero_badge: "خبرة سريرية · سنتان",
    hero_title1: "غذاءٌ يُعيد لجسمك",
    hero_title2: "توازنه الطبيعي",
    hero_sub: "استشارات فردية مع د. خديجة، مبنية على تحاليلك ونمط حياتك — بعلمٍ دقيق وحُبٍّ حقيقي.",
    hero_cta1: "احجز جلستك التقييمية",
    hero_cta2: "تعرّف على منهجها",
    hero_chip1: "سنتان من الخبرة السريرية",
    hero_chip2: "خطط مخصصة 100%",
    hero_float: "استشارة أونلاين متاحة",
    marquee: ["تغذية علاجية", "نزول وزن مستدام", "تغذية الأطفال والمراهقين", "خطط وجبات مرنة", "متابعة أسبوعية عبر واتساب", "توازن بلا حرمان"],
    exp_label: "عن الدكتورة",
    exp_title: "سنتان من أحدث البروتوكولات السريرية، بلا أساليب تقليدية بالية.",
    exp_body: "تؤمن د. خديجة أن التغذية العلاجية ليست حمية مؤقتة، بل منهج علمي يُعيد للجسم توازنه. تصمّم كل خطة اعتمادًا على تحاليلك المخبرية وأسلوب حياتك وتفضيلاتك، لتصل إلى نتيجةٍ تدوم.",
    exp_credentials: ["بكالوريوس التغذية السريرية والحميات", "تغذية علاجية لمقاومة الأنسولين وتكيس المبايض", "إدارة الوزن وتغذية الأطفال"],
    counters: [
      { to: 2, suffix: "", label: "سنتان خبرة سريرية" },
      { to: 4, suffix: "", label: "تخصصات رئيسية" },
      { to: 100, suffix: "%", label: "خطط مخصصة بالكامل" },
    ],
    bento_label: "التخصصات",
    bento_title: "أربعة تخصصات، ومنهجٌ واحد: أنت أولًا.",
    bento: [
      { tag: "تغذية علاجية", title: "التغذية العلاجية للأمراض المزمنة", sub: "بروتوكولات غذائية مبنية على الأدلة لمقاومة الأنسولين وتكيس المبايض والغدة الدرقية والقولون العصبي.", tags: ["مقاومة الأنسولين", "تكيس المبايض", "الغدة الدرقية", "القولون العصبي"], img: "bentoTherapeutic" },
      { tag: "تنسيق القوام", title: "نزول وزن مستدام بلا حرمان", sub: "خسارة الدهون مع الحفاظ على الكتلة العضلية وسرعة الأيض — بلا وجع جوع.", tags: ["خسارة الدهون", "حفظ العضلات"], img: "bentoWeight" },
      { tag: "تغذية الأطفال", title: "تغذية الأطفال والمراهقين", sub: "بناء عادات صحية مبكرة، والتعامل مع الانتقائية في الأكل ودعم المناعة والنمو.", tags: ["الانتقائية في الأكل", "المناعة والنمو"], img: "bentoKids" },
      { tag: "خطط الوجبات", title: "خطط وجبات تناسب حياتك", sub: "وصفات سريعة، بدائل للمطاعم، وقائمة تسوق ذكية تتجدد أسبوعيًا.", tags: ["وصفات سريعة", "قائمة تسوق ذكية"], img: "bentoMeals" },
    ],
    programs_label: "البرامج",
    programs_title: "باقات مصممة لكل مرحلة من رحلتك",
    programs_sub: "كل باقة تبدأ بجلسة تقييم فردية مع د. خديجة.",
    programs: [
      { name: "استشارة تقييمية", tagline: "بداية واضحة", features: ["قراءة شاملة لتحاليلك المخبرية", "تقييم تكوين الجسم والقياسات", "خطة أسبوع أول قابل للتنفيذ", "تقرير مكتوب بعد الجلسة"], featured: false },
      { name: "برنامج المتابعة المتكاملة", tagline: "3 أشهر من المرافقة", badge: "الأكثر طلبًا", features: ["كل ما في الاستشارة التقييمية", "جدول أسبوعي متجدد حسب تقدمك", "متابعة مباشرة عبر واتساب", "تقييم قياسات كل أسبوعين", "مرونة مع السفر والمناسبات"], featured: true },
      { name: "باقة التغذية العلاجية الخاصة", tagline: "للحالات المزمنة", features: ["ملف علاجي متكامل بالتنسيق مع طبيبك", "خطة غذائية علاجية مرحلية", "مراجعات دورية للتحاليل", "دعم مستمر طوال الباقة"], featured: false },
    ],
    program_cta: "احجزي الآن",
    journey_label: "رحلتك",
    journey_title: "أربع خطوات حتى نتيجة تدوم",
    journey: [
      { n: "01", t: "الفحص والتحليل", d: "نقرأ تحاليلك ونفهم تاريخك الغذائي ونحدد نقطة البداية." },
      { n: "02", t: "بناء الخطة", d: "خطة من واقع حياتك: أكلٌ تحب، بلا حرمان قاسٍ." },
      { n: "03", t: "المتابعة والتعديل", d: "متابعة أسبوعية وتعديلٌ ذكي حسب استجابة جسمك." },
      { n: "04", t: "التثبيت", d: "نثبّت النتيجة ونبني عاداتك الجديدة لتدوم." },
    ],
    stories_label: "تجارب النجاح",
    stories_title: "قالوا عن رحلتهم",
    stories: [
      { quote: "أول مرة أنزل وزني بلا إحساس بالحرمان. الخطة كانت واقعية وتناسب دوامي ودواويني.", name: "سارة م.", chip: "نزول 14 كغ خلال البرنامج" },
      { quote: "تحسن واضح في طاقتي ونومي بعد متابعة تكيس المبايض غذائيًا.", name: "نورة ع.", chip: "طاقة أعلى ودورة منتظمة" },
      { quote: "ابني أصبح يختار فطوره بنفسه. أجدّد لكم كل الشكر.", name: "أم عبدالله", chip: "تغذية طفل انتقائي" },
    ],
    booking_label: "احجز موعدك",
    booking_title: "ابدئي رحلتك مع د. خديجة",
    booking_sub: "املئي النموذج وسنتواصل معك عبر واتساب لتأكيد موعدك.",
    form_name: "الاسم الكامل",
    form_phone: "رقم الواتساب مع رمز الدولة",
    form_age: "العمر (اختياري)",
    form_goal: "هدفك الأساسي",
    form_mode: "نوع الاستشارة",
    form_notes: "ملاحظات إضافية (اختياري)",
    form_notes_ph: "أخبرينا باختصار عن حالتك…",
    goals: ["نزول الوزن", "تغذية علاجية (مقاومة أنسولين / تكيس / غدة)", "تغذية الأطفال", "خطط وجبات عامة", "زيادة الوزن والعضلات"],
    modes: ["أونلاين فيديو", "في العيادة"],
    form_submit: "إرسال طلب الحجز",
    form_sending: "جارٍ الإرسال…",
    toast_success: "تم استلام طلبك بنجاح! سنتواصل معك قريبًا.",
    toast_error: "حدث خطأ، حاولي مرة أخرى أو راسلينا عبر واتساب.",
    success_title: "طلبك في الطريق",
    success_body: "سنتواصل معك عبر واتساب خلال 24 ساعة لتأكيد موعدك.",
    success_again: "حجز موعد آخر",
    whatsapp_cta: "حجز فوري عبر واتساب",
    booking_clinic_note: "الاستشارات أونلاين متاحة لجميع الدول.",
    faq_label: "الأسئلة الشائعة",
    faq_title: "أسئلة تدور في ذهنك",
    faq: [
      { q: "هل البرامج تحتوي على حرمان أو أدوية تنحيف؟", a: "لا نهائيًا. نعتمد على غذاءٍ حقيقي متوازن مع تعديلات سلوكية تدريجية، ولا نصف أدوية تنحيف إطلاقًا." },
      { q: "كيف تتم المتابعة عن بُعد؟", a: "عبر مكالمة فيديو في مواعيد مرنة، مع متابعة يومية عمليًا عبر واتساب وتقييم قياساتك دوريًا — أينما كنتِ." },
      { q: "هل أحتاج لإجراء تحاليل دم قبل الجلسة الأولى؟", a: "إن توفرت تحاليل حديثة فممتاز، وإن لم تتوفر نحدد بدقة التحاليل اللازمة لحالتك في الجلسة الأولى." },
      { q: "ما الفرق بين استشارة الطبيبة وأخصائي التغذية العام؟", a: "التغذية العلاجية عندنا تُبنى على قراءة سريرية لتحاليلك وتاريخك المرضي وربطها بخطة غذائية دقيقة، وليس مجرد جدول سعرات عام." },
    ],
    footer_quote: "صحتك ليست حمية مؤقتة، بل علاقةُ سلامٍ تدوم.",
    footer_links_title: "روابط سريعة",
    footer_contact_title: "تواصلي معنا",
    footer_location: "الرياض · وأونلاين لجميع الدول",
    footer_disclaimer: "محتوى هذا الموقع للتوعية فقط ولا يُغني عن استشارة طبية.",
    footer_rights: "جميع الحقوق محفوظة",
    lang_toggle: "EN",
  },
  en: {
    dir: "ltr",
    brand: "Dr. Khadija",
    brandSub: "Clinical & Therapeutic Nutrition",
    nav_about: "About",
    nav_specialties: "Specialties",
    nav_programs: "Programs",
    nav_stories: "Stories",
    nav_faq: "FAQ",
    nav_book: "Book Now",
    nav_cta: "Book a Consultation",
    hero_badge: "Clinical experience · 2 years",
    hero_title1: "Precision nutrition to restore",
    hero_title2: "your natural balance",
    hero_sub: "One-on-one consultations with Dr. Khadija — built on your labs, your lifestyle, and genuine care.",
    hero_cta1: "Book Assessment Session",
    hero_cta2: "Discover her method",
    hero_chip1: "2 years of clinical experience",
    hero_chip2: "100% personalized plans",
    hero_float: "Online consultation available",
    marquee: ["Therapeutic Nutrition", "Sustainable Weight Loss", "Kids & Teens Nutrition", "Flexible Meal Plans", "Weekly WhatsApp Follow-up", "Balance Without Starvation"],
    exp_label: "About the Doctor",
    exp_title: "Two years of modern clinical protocols. Zero outdated dogma.",
    exp_body: "Dr. Khadija believes therapeutic nutrition is not a temporary diet, but a scientific method that restores the body's balance. Every plan is designed around your labs, your lifestyle and your preferences — for results that last.",
    exp_credentials: ["BSc in Clinical Nutrition & Dietetics", "Therapeutic nutrition for insulin resistance & PCOS", "Weight management & pediatric nutrition"],
    counters: [
      { to: 2, suffix: "", label: "years of clinical experience" },
      { to: 4, suffix: "", label: "core specialties" },
      { to: 100, suffix: "%", label: "fully personalized plans" },
    ],
    bento_label: "Specialties",
    bento_title: "Four specialties. One method: you come first.",
    bento: [
      { tag: "Therapeutic", title: "Therapeutic Nutrition for Chronic Conditions", sub: "Evidence-based protocols for insulin resistance, PCOS, thyroid issues and IBS.", tags: ["Insulin Resistance", "PCOS", "Thyroid", "IBS"], img: "bentoTherapeutic" },
      { tag: "Body Composition", title: "Sustainable Fat Loss Without Starvation", sub: "Lose fat while preserving muscle mass and metabolic rate.", tags: ["Fat loss", "Muscle preservation"], img: "bentoWeight" },
      { tag: "Pediatric", title: "Kids & Teens Nutrition", sub: "Building healthy habits early, managing picky eating, supporting immunity and growth.", tags: ["Picky eating", "Immunity & growth"], img: "bentoKids" },
      { tag: "Meal Plans", title: "Meal Plans That Fit Your Life", sub: "Quick recipes, restaurant swaps and a smart weekly grocery list.", tags: ["Quick recipes", "Smart grocery list"], img: "bentoMeals" },
    ],
    programs_label: "Programs",
    programs_title: "Packages designed for every stage of your journey",
    programs_sub: "Every package starts with a one-on-one assessment session with Dr. Khadija.",
    programs: [
      { name: "Assessment Consultation", tagline: "A clear start", features: ["Full review of your lab results", "Body composition & measurements", "Executable first-week plan", "Written report after the session"], featured: false },
      { name: "Integrated Follow-up Program", tagline: "3 months of guidance", badge: "Most Popular", features: ["Everything in the assessment", "Weekly plan renewed by your progress", "Direct WhatsApp support", "Measurements every two weeks", "Flexibility for travel & occasions"], featured: true },
      { name: "Special Therapeutic Package", tagline: "For chronic conditions", features: ["Complete medical file with your physician", "Staged therapeutic meal plan", "Regular lab reviews", "Continuous support throughout"], featured: false },
    ],
    program_cta: "Book Now",
    journey_label: "Your Journey",
    journey_title: "Four steps to a lasting result",
    journey: [
      { n: "01", t: "Discovery & Labs", d: "We read your labs, understand your history and set the starting point." },
      { n: "02", t: "Plan Design", d: "A plan built from your real life: food you love, no harsh restrictions." },
      { n: "03", t: "Follow-up & Tuning", d: "Weekly follow-up and smart adjustments as your body responds." },
      { n: "04", t: "Consolidation", d: "We lock in the result and build habits that last." },
    ],
    stories_label: "Success Stories",
    stories_title: "They said it best",
    stories: [
      { quote: "The first time I lost weight without feeling deprived. The plan fit my work and my kitchen.", name: "Sara M.", chip: "-14 kg during the program" },
      { quote: "A clear improvement in my energy and sleep after managing PCOS nutritionally.", name: "Noura A.", chip: "Higher energy, regular cycle" },
      { quote: "My son now picks his own breakfast. Thank you from the heart.", name: "Umm Abdullah", chip: "Picky eater transformed" },
    ],
    booking_label: "Book Now",
    booking_title: "Start your journey with Dr. Khadija",
    booking_sub: "Fill in the form and we will reach out on WhatsApp to confirm your appointment.",
    form_name: "Full name",
    form_phone: "WhatsApp number with country code",
    form_age: "Age (optional)",
    form_goal: "Your primary goal",
    form_mode: "Consultation mode",
    form_notes: "Additional notes (optional)",
    form_notes_ph: "Tell us briefly about your case…",
    goals: ["Weight loss", "Therapeutic nutrition (insulin resistance / PCOS / thyroid)", "Kids nutrition", "General meal plans", "Weight & muscle gain"],
    modes: ["Online video", "In clinic"],
    form_submit: "Send booking request",
    form_sending: "Sending…",
    toast_success: "Your request was received! We will contact you soon.",
    toast_error: "Something went wrong — please try again or reach us on WhatsApp.",
    success_title: "Your request is on its way",
    success_body: "We will contact you on WhatsApp within 24 hours to confirm your appointment.",
    success_again: "Book another appointment",
    whatsapp_cta: "Instant booking via WhatsApp",
    booking_clinic_note: "Online consultations available worldwide.",
    faq_label: "FAQ",
    faq_title: "Questions on your mind",
    faq: [
      { q: "Do the programs include starvation or diet pills?", a: "Absolutely not. We rely on real, balanced food with gradual behavioral adjustments — and never prescribe diet pills." },
      { q: "How does remote follow-up work?", a: "Through flexible video calls, plus practical daily follow-up on WhatsApp and periodic measurement reviews — wherever you are." },
      { q: "Do I need blood tests before the first session?", a: "If you have recent labs, excellent. If not, we will precisely define the tests your case needs in the first session." },
      { q: "How is this different from a general nutritionist?", a: "Our therapeutic nutrition is built on a clinical reading of your labs and medical history, linked to a precise plan — not a generic calorie sheet." },
    ],
    footer_quote: "Your health is not a temporary diet, but a lasting relationship of ease.",
    footer_links_title: "Quick links",
    footer_contact_title: "Contact",
    footer_location: "Riyadh · Online worldwide",
    footer_disclaimer: "This website is for educational purposes and does not replace medical advice.",
    footer_rights: "All rights reserved",
    lang_toggle: "ع",
  },
};

const LangContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem(LS_KEY) === "en" ? "en" : "ar");

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    localStorage.setItem(LS_KEY, lang);
  }, [lang]);

  const t = (key) => dict[lang][key] ?? dict.ar[key];

  return (
    <LangContext.Provider value={{ lang, setLang, t, isRTL: lang === "ar" }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);

export const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
