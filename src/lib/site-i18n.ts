import {
  formatRangeRu,
  LOCKSMITH_MENU,
  type LocksmithService,
} from "./locksmith-menu";

export type Lang = "he" | "ru" | "en";

export const PHONE_DISPLAY = "055-569-1555";
export const PHONE_TEL = "+972555691555";
export const WA_BASE = "https://wa.me/972555691555";

export function waLink(lang: Lang): string {
  const msg =
    lang === "he"
      ? "שלום, צריך מנעולן בחיפה / הקריות. אפשר לקבל מחיר לפני היציאה?"
      : lang === "ru"
        ? "Здравствуйте. Нужен слесарь в Хайфе / Крайот. Можно цену до выезда?"
        : "Hello — I need a locksmith in Haifa / Krayot. Can I get a price before dispatch?";
  return `${WA_BASE}?text=${encodeURIComponent(msg)}`;
}

type Dict = {
  dir: "rtl" | "ltr";
  langAttr: string;
  brand: string;
  live: string;
  nav: {
    prices: string;
    how: string;
    area: string;
    services: string;
    faq: string;
  };
  chip: string;
  h1a: string;
  h1b: string;
  sub: string;
  call: string;
  wa: string;
  trust: [string, string, string];
  metaStrip: [string, string, string, string];
  cityLine: string;
  nightCaption: string;
  doorCaption: string;
  doorSub: string;
  privacy: string;
  privacyTitle: string;
  privacyBody: string;
  skipToContent: string;
  section: {
    signal: string;
    prices: string;
    how: string;
    area: string;
    faq: string;
  };
  emergencyTitle: string;
  emergencySub: string;
  carTitle: string;
  carBody: string;
  doorTitle: string;
  doorBody: string;
  menuTitle: string;
  menuSub: string;
  menuExact: string;
  marketNote: string;
  estimateLabel: string;
  estimateFormula: string;
  filterAll: string;
  howTitle: string;
  steps: { t: string; d: string }[];
  areaTitle: string;
  areaBody: string;
  areas: string[];
  nightTitle: string;
  nightBody: string;
  protocolTitle: string;
  protocolItems: string[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  finalTitle: string;
  finalSub: string;
  footerNote: string;
  cat: Record<"car" | "door" | "key" | "safe" | "install", string>;
  serviceName: (s: LocksmithService) => string;
  priceLabel: (s: LocksmithService) => string;
  pickService: string;
  estimateCta: string;
  proof: {
    google: string;
    googleCta: string;
    ratingLabel: string;
    reviews: string;
    eta: string;
    area: string;
    langs: string;
    price: string;
    hours: string;
  };
};

function priceHe(s: LocksmithService): string {
  if (s.clientTo == null) return `מ־₪${s.clientFrom.toLocaleString("en-US")}`;
  return `₪${s.clientFrom.toLocaleString("en-US")}–₪${s.clientTo.toLocaleString("en-US")}`;
}

function priceEn(s: LocksmithService): string {
  if (s.clientTo == null) return `from ₪${s.clientFrom.toLocaleString("en-US")}`;
  return `₪${s.clientFrom.toLocaleString("en-US")}–₪${s.clientTo.toLocaleString("en-US")}`;
}

export const I18N: Record<Lang, Dict> = {
  he: {
    dir: "rtl",
    langAttr: "he",
    brand: "KeyForce",
    live: "זמינים עכשיו",
    nav: {
      prices: "מחירים",
      how: "איך זה עובד",
      area: "אזור שירות",
      services: "שירותים",
      faq: "שאלות נפוצות",
    },
    chip: "חיפה · הקריות · 24/7",
    h1a: "מנעולן בחיפה",
    h1b: "המחיר — לפני שיוצאים",
    sub: "שיחה אחת. מחיר לפני יציאה — בלי הפתעות אחרי. חיפה והקריות, יום ולילה.",
    call: "להתקשר",
    wa: "WhatsApp",
    trust: ["מחיר לפני יציאה", "בדרך כלל עד ~30 דק׳", "24/7"],
    metaStrip: [
      "מפרץ חיפה · הכרמל",
      "24/7",
      "עברית · רוסית · אנגלית",
      "מחיר לפני יציאה",
    ],
    cityLine: "העיר לא נרדמת — ואנחנו גם לא",
    nightCaption: "חיפה · לילה · 32.8°N",
    doorCaption: "חיפה · לילה",
    doorSub: "32.8°N",
    privacy: "פרטיות",
    privacyTitle: "פרטיות",
    privacyBody:
      "אנחנו משתמשים בפרטי קשר שאתם שולחים (טלפון / WhatsApp) רק כדי לספק שירות מנעולנות. לא מוכרים נתונים לצד ג׳. פניות: 055-569-1555.",
    skipToContent: "דלג לתוכן",
    section: {
      signal: "חירום",
      prices: "מחירים",
      how: "איך זה עובד",
      area: "אזור שירות",
      faq: "שאלות",
    },
    emergencyTitle: "נעולים בחוץ?",
    emergencySub: "רכב או דירה — מתקשרים, מקבלים מחיר, טכנאי בדרך.",
    carTitle: "ננעלתי מחוץ לרכב",
    carBody:
      "פריצה זהירה, שמירה על המנגנון כשאפשר. הגעה מהירה בחיפה, הקריות והסביבה — גם בלילה.",
    doorTitle: "ננעלתי מחוץ לדלת",
    doorBody:
      "דירה, משרד או מחסן. פריצה מקצועית; החלפת צילינדר במקום — רק אחרי אישור המחיר.",
    menuTitle: "שירותים ומחירים",
    menuSub:
      "טווחי מחיר לפי סוג העבודה. הסכום המדויק נקבע בשיחה — לפני שהטכנאי בדרך.",
    menuExact: "מדויק בטלפון",
    marketNote: "הטווחים מעודכנים לשוק המקומי. המחיר הסופי — רק אחרי שיחה.",
    estimateLabel: "נבחר",
    estimateFormula: "לפני יציאה",
    filterAll: "הכל",
    howTitle: "איך זה עובד",
    steps: [
      {
        t: "שיחה",
        d: "מתארים מה קרה ואיפה. עברית, רוסית או אנגלית.",
      },
      {
        t: "מחיר",
        d: "אומרים טווח וסוגרים סכום לפני היציאה.",
      },
      {
        t: "הגעה",
        d: "טכנאי בדרך — לרוב עד כחצי שעה באזור.",
      },
    ],
    areaTitle: "אזור השירות",
    areaBody:
      "חיפה, הקריות והיישובים הסמוכים. מחוץ לאזור — נבדוק זמינות ומחיר בשיחה, בכנות.",
    areas: [
      "חיפה",
      "קריית ביאליק",
      "קריית מוצקין",
      "קריית ים",
      "קריית אתא",
      "נשר",
      "טירת כרמל",
    ],
    nightTitle: "לילה · שבת · חג",
    nightBody:
      "עובדים מסביב לשעון. המחיר נאמר לפני היציאה — גם ב־03:00, גם בחג. בלי הפתעות אחרי.",
    protocolTitle: "איך אנחנו עובדים",
    protocolItems: [
      "מחיר מוסכם לפני שהטכנאי יוצא",
      "שיחה שקופה — מה כלול ומה לא",
      "שמירה על המנגנון כשאפשר; נזק מכוון — לא",
      "חשבונית / קבלה לפי בקשה",
    ],
    faqTitle: "שאלות נפוצות",
    faqs: [
      {
        q: "כמה זה יעלה לי?",
        a: "בתפריט תראו טווחים לפי סוג העבודה. המחיר המדויק נקבע בטלפון — לפני היציאה. אין מחיר אחיד לכולם.",
      },
      {
        q: "תפגעו בדלת או ברכב?",
        a: "המטרה: לפתוח בלי נזק כשאפשר. אם נדרשת החלפת צילינדר או שיטה אחרת — מעדכנים ומקבלים אישור לפני.",
      },
      {
        q: "תוך כמה זמן מגיעים?",
        a: "בחיפה והקריות לרוב כ־30 דקות. תלוי בעומס, תנועה ומיקום מדויק — נעדכן בשיחה.",
      },
      {
        q: "יש עברית, רוסית ואנגלית?",
        a: "כן. בחרו שפה למעלה — ונמשיך באותה שפה בטלפון או בוואטסאפ.",
      },
      {
        q: "למה טווח ולא מחיר אחד באתר?",
        a: "כי כל מקרה שונה — סוג מנעול, שעה, גישה. בשיחה מדייקים סכום לפני יציאה, בלי הפתעות אחרי.",
      },
    ],
    finalTitle: "צריכים מנעולן עכשיו",
    finalSub: "שיחה קצרה. מחיר לפני יציאה. חיפה והקריות.",
    footerNote: "KeyForce · חיפה והקריות · מחיר לפני העבודה",
    cat: {
      car: "רכב",
      door: "דלתות",
      key: "מפתחות",
      safe: "כספות",
      install: "התקנה",
    },
    serviceName: (s) => s.nameHe,
    priceLabel: priceHe,
    pickService: "בחרו שירות מהרשימה",
    estimateCta: "להתקשר",
    proof: {
      google: "Google",
      googleCta: "לפרופיל ב-Google Maps",
      ratingLabel: "דירוג Google",
      reviews: "ביקורות",
      eta: "הגעה ~30 דק׳",
      area: "חיפה והקריות",
      langs: "עב׳ · רוס׳ · EN",
      price: "מחיר לפני יציאה",
      hours: "24/7",
    },
  },

  ru: {
    dir: "ltr",
    langAttr: "ru",
    brand: "KeyForce",
    live: "Сейчас на связи",
    nav: {
      prices: "Цены",
      how: "Как это работает",
      area: "Зона",
      services: "Услуги",
      faq: "Вопросы",
    },
    chip: "Хайфа · Крайот · 24/7",
    h1a: "Слесарь в Хайфе",
    h1b: "Цена — до выезда",
    sub: "Один звонок. Называем цену до выезда — без сюрпризов после вскрытия. Хайфа и Крайот, день и ночь.",
    call: "Позвонить",
    wa: "WhatsApp",
    trust: ["Цена до выезда", "Обычно ~30 мин", "24/7"],
    metaStrip: [
      "Haifa Bay · Carmel",
      "24/7",
      "Иврит · русский · English",
      "Цена до выезда",
    ],
    cityLine: "Город не спит — и мы тоже",
    nightCaption: "Хайфа · ночь · 32.8°N",
    doorCaption: "Хайфа · ночь",
    doorSub: "32.8°N",
    privacy: "Конфиденциальность",
    privacyTitle: "Конфиденциальность",
    privacyBody:
      "Контакты, которые вы отправляете (телефон / WhatsApp), используем только для оказания слесарных услуг. Не продаём данные. Связь: 055-569-1555.",
    skipToContent: "К содержимому",
    section: {
      signal: "Срочно",
      prices: "Цены",
      how: "Как это работает",
      area: "Зона",
      faq: "Вопросы",
    },
    emergencyTitle: "Заперли снаружи?",
    emergencySub:
      "Авто или дверь — звонок, цена, мастер в пути.",
    carTitle: "Не могу открыть автомобиль",
    carBody:
      "Аккуратное вскрытие, бережём механизм, когда это возможно. Быстрый выезд по Хайфе, Крайот и рядом — даже ночью.",
    doorTitle: "Захлопнулась дверь",
    doorBody:
      "Квартира, офис или кладовая. Профессиональное вскрытие; замена цилиндра на месте — только после согласования цены.",
    menuTitle: "Услуги и цены",
    menuSub:
      "Диапазоны по типу работы. Точная сумма — в разговоре, до выезда мастера.",
    menuExact: "точно по телефону",
    marketNote:
      "Диапазоны по местному рынку. Финал — только после звонка.",
    estimateLabel: "Выбрано",
    estimateFormula: "до выезда",
    filterAll: "Все",
    howTitle: "Как это работает",
    steps: [
      {
        t: "Звонок",
        d: "Что случилось и где. На русском, иврите или английском.",
      },
      {
        t: "Цена",
        d: "Называем диапазон и фиксируем сумму до выезда.",
      },
      {
        t: "Приезд",
        d: "Мастер в пути — обычно до получаса по зоне.",
      },
    ],
    areaTitle: "Зона сервиса",
    areaBody:
      "Хайфа, Крайот и ближайшие населённые пункты. Дальше — честно скажем про доступность и цену в звонке.",
    areas: [
      "Хайфа",
      "Кирьят-Бялик",
      "Кирьят-Моцкин",
      "Кирьят-Ям",
      "Кирьят-Ата",
      "Нешер",
      "Тират-Кармель",
    ],
    nightTitle: "Ночь · шаббат · праздник",
    nightBody:
      "Работаем круглосуточно. Цена называется до выезда — в 3 часа ночи и в праздник. Без сюрприза после.",
    protocolTitle: "Как мы работаем",
    protocolItems: [
      "Согласованная цена до выезда мастера",
      "Прозрачный разговор: что входит и что нет",
      "Бережём механизм, когда можно; намеренного ущерба нет",
      "Счёт / квитанция по запросу",
    ],
    faqTitle: "Частые вопросы",
    faqs: [
      {
        q: "Сколько это будет стоить?",
        a: "В меню — диапазоны по типу работы. Точную сумму фиксируем по телефону — до выезда. Нет одной цены «для всех».",
      },
      {
        q: "Повредите дверь или авто?",
        a: "Цель — открыть без повреждений, когда возможно. Если нужна замена цилиндра или другой метод — скажем и согласуем заранее.",
      },
      {
        q: "Как быстро приедете?",
        a: "В Хайфе и Крайот обычно ~30 минут. Зависит от загрузки, трафика и точного адреса — уточним в звонке.",
      },
      {
        q: "Есть русский, иврит и английский?",
        a: "Да. Выберите язык сверху — продолжим на нём по телефону или в WhatsApp.",
      },
      {
        q: "Почему диапазон, а не одна цена на сайте?",
        a: "Потому что случаи разные — тип замка, время, доступ. Сумму фиксируем с вами в звонке до выезда.",
      },
    ],
    finalTitle: "Нужен слесарь сейчас",
    finalSub:
      "Короткий звонок. Цена до выезда. Хайфа и Крайот.",
    footerNote: "KeyForce · слесарь Хайфа и Крайот · цена до выезда",
    cat: {
      car: "Авто",
      door: "Двери",
      key: "Ключи",
      safe: "Сейфы",
      install: "Установка",
    },
    serviceName: (s) => s.nameRu,
    priceLabel: formatRangeRu,
    pickService: "Выберите услугу — покажем диапазон",
    estimateCta: "Позвонить",
    proof: {
      google: "Google",
      googleCta: "Профиль в Google Maps",
      ratingLabel: "Рейтинг Google",
      reviews: "отзывов",
      eta: "Приезд ~30 мин",
      area: "Хайфа и Крайот",
      langs: "Иврит · RU · EN",
      price: "Цена до выезда",
      hours: "24/7",
    },
  },

  en: {
    dir: "ltr",
    langAttr: "en",
    brand: "KeyForce",
    live: "Available now",
    nav: {
      prices: "Pricing",
      how: "How it works",
      area: "Coverage",
      services: "Services",
      faq: "FAQ",
    },
    chip: "Haifa · Krayot · 24/7",
    h1a: "Locksmith in Haifa",
    h1b: "Price — before we leave",
    sub: "One call. We quote before dispatch — no surprises after the unlock. Haifa & Krayot, day and night.",
    call: "Call",
    wa: "WhatsApp",
    trust: ["Price before dispatch", "Usually ~30 min", "24/7"],
    metaStrip: [
      "Haifa Bay · Carmel",
      "24/7",
      "Hebrew · Russian · English",
      "Price before dispatch",
    ],
    cityLine: "The city doesn’t sleep — neither do we",
    nightCaption: "Haifa · night · 32.8°N",
    doorCaption: "Haifa · night",
    doorSub: "32.8°N",
    privacy: "Privacy",
    privacyTitle: "Privacy",
    privacyBody:
      "Contact details you send (phone / WhatsApp) are used only to deliver locksmith service. We don’t sell data. Reach us: 055-569-1555.",
    skipToContent: "Skip to content",
    section: {
      signal: "Emergency",
      prices: "Prices",
      how: "How it works",
      area: "Coverage",
      faq: "FAQ",
    },
    emergencyTitle: "Locked out?",
    emergencySub:
      "Car or door — call, get a price, tech on the way.",
    carTitle: "Locked out of the car",
    carBody:
      "Careful entry, protecting the mechanism when possible. Fast response across Haifa, the Krayot, and nearby — including nights.",
    doorTitle: "Locked out of the door",
    doorBody:
      "Home, office, or storage. Professional entry; on-site cylinder replacement only after the price is agreed.",
    menuTitle: "Services & prices",
    menuSub:
      "Ranges by job type. Exact amount on the call — before the tech is sent.",
    menuExact: "exact on phone",
    marketNote:
      "Ranges track the local market. Final price only after a call.",
    estimateLabel: "Selected",
    estimateFormula: "before dispatch",
    filterAll: "All",
    howTitle: "How it works",
    steps: [
      {
        t: "Call",
        d: "What happened and where. Hebrew, Russian, or English.",
      },
      {
        t: "Price",
        d: "We give a range and lock the amount before dispatch.",
      },
      {
        t: "Arrival",
        d: "Tech en route — usually within about 30 minutes in-area.",
      },
    ],
    areaTitle: "Service area",
    areaBody:
      "Haifa, the Krayot, and nearby towns. Outside the zone — we confirm availability and pricing honestly on the call.",
    areas: [
      "Haifa",
      "Kiryat Bialik",
      "Kiryat Motzkin",
      "Kiryat Yam",
      "Kiryat Ata",
      "Nesher",
      "Tirat Carmel",
    ],
    nightTitle: "Night · Shabbat · holidays",
    nightBody:
      "We work around the clock. Price is stated before dispatch — at 3 a.m. and on holidays. No post-job surprise.",
    protocolTitle: "How we work",
    protocolItems: [
      "Agreed price before a technician leaves",
      "Clear conversation: what’s included and what isn’t",
      "Protect the mechanism when we can; no deliberate damage",
      "Invoice / receipt on request",
    ],
    faqTitle: "Frequently asked",
    faqs: [
      {
        q: "How much will it cost?",
        a: "The menu shows ranges by job type. Exact figure is set on the phone — before dispatch. No one-size-fits-all website price.",
      },
      {
        q: "Will you damage the door or car?",
        a: "Goal: open without damage when possible. If a cylinder change or another method is needed, we tell you and get approval first.",
      },
      {
        q: "How fast can you arrive?",
        a: "In Haifa & Krayot usually about 30 minutes. Depends on load, traffic, and exact address — we’ll confirm on the call.",
      },
      {
        q: "Hebrew, Russian, and English?",
        a: "Yes. Switch language above — we’ll continue in that language by phone or WhatsApp.",
      },
      {
        q: "Why a range instead of one website price?",
        a: "Because cases differ — lock type, hour, access. We lock the amount with you on the call before dispatch.",
      },
    ],
    finalTitle: "Need a locksmith now",
    finalSub:
      "Short call. Price before dispatch. Haifa & Krayot.",
    footerNote: "KeyForce · Haifa & Krayot · price before work",
    cat: {
      car: "Car",
      door: "Doors",
      key: "Keys",
      safe: "Safes",
      install: "Install",
    },
    serviceName: (s) => s.nameEn,
    priceLabel: priceEn,
    pickService: "Select a service to see the range",
    estimateCta: "Call",
    proof: {
      google: "Google",
      googleCta: "Google Maps profile",
      ratingLabel: "Google rating",
      reviews: "reviews",
      eta: "ETA ~30 min",
      area: "Haifa & Krayot",
      langs: "HE · RU · EN",
      price: "Price before dispatch",
      hours: "24/7",
    },
  },
};

export { LOCKSMITH_MENU };
