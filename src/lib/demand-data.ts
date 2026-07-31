/**
 * KeyForce Israel — locksmith demand base (open sources)
 * 149 unique first-person situations · 21 domains · 11 service categories
 * Source: user workbook "База ситуаций KeyForce (Израиль)"
 * Honesty: company sites bias positive; auto segment may be over-represented.
 */

export const DEMAND_META = {
  totalSituations: 149,
  domains: 21,
  categories: 11,
  topCategory: "Вскрытие автомобиля",
  autoShare: "66/149 (44%)",
  nightOrHoliday: 34,
  languages: { he: 139, ru: 10 },
  note:
    "Структура видимого спроса, не доля рынка. midrag/easy закрыты. Не фабриковать 10k.",
};

export type DemandCategory = {
  name: string;
  count: number;
  sharePct: number;
};

export const DEMAND_CATEGORIES: DemandCategory[] = [
  { name: "Вскрытие автомобиля", count: 41, sharePct: 27.5 },
  { name: "Вскрытие двери дома/квартиры", count: 37, sharePct: 24.8 },
  { name: "Замена цилиндра / замка", count: 19, sharePct: 12.8 },
  { name: "Ремонт двери / замка", count: 12, sharePct: 8.1 },
  { name: "Дублирование автоключа / брелока", count: 11, sharePct: 7.4 },
  { name: "Восстановление утерянного автоключа", count: 8, sharePct: 5.4 },
  { name: "Вскрытие сейфа", count: 6, sharePct: 4.0 },
  { name: "Ремонт/замена брелока / пульта", count: 4, sharePct: 2.7 },
  { name: "Установка замков / умных замков", count: 4, sharePct: 2.7 },
  { name: "Ремонт/замена замка зажигания", count: 3, sharePct: 2.0 },
  { name: "Извлечение сломанного ключа", count: 3, sharePct: 2.0 },
  { name: "Прочее", count: 1, sharePct: 0.7 },
];

export const URGENCY = {
  night: 24,
  weekendHoliday: 9,
  urgent: 3,
  unspecified: 115,
};

/** Market price bands ₪ from same open sources (not invented) */
export type MarketPrice = {
  service: string;
  from: number;
  to: number | null;
  source: string;
};

export const MARKET_PRICES_ILS: MarketPrice[] = [
  {
    service: "Вскрытие захлопнувшейся двери",
    from: 150,
    to: 250,
    source: "locksmith-chadik.co.il",
  },
  {
    service: "Вскрытие стальной/бронированной двери",
    from: 250,
    to: 380,
    source: "locksmith-chadik.co.il",
  },
  {
    service: "Вскрытие автомобиля",
    from: 300,
    to: 500,
    source: "keyforme.co.il",
  },
  {
    service: "Вскрытие авто премиум",
    from: 500,
    to: 800,
    source: "keyforme.co.il",
  },
  {
    service: "Восстановление автоключа (простой)",
    from: 600,
    to: 1000,
    source: "procar.co.il",
  },
  {
    service: "Восстановление автоключа с пультом",
    from: 1000,
    to: 1500,
    source: "procar.co.il",
  },
  {
    service: "Смарт-ключ (keyless)",
    from: 1500,
    to: 2200,
    source: "procar.co.il",
  },
  {
    service: "Кодирование ключа/брелока",
    from: 300,
    to: 450,
    source: "keyforme.co.il",
  },
  {
    service: "Извлечение сломанного ключа",
    from: 300,
    to: 700,
    source: "keyforme.co.il",
  },
  {
    service: "Замена цилиндра/механизма",
    from: 400,
    to: 620,
    source: "locksmith-chadik.co.il",
  },
  {
    service: "Вскрытие домашнего сейфа",
    from: 500,
    to: null,
    source: "yakerson-m.co.il",
  },
  {
    service: "Установка умного замка",
    from: 1200,
    to: 2900,
    source: "manulanfix.co.il",
  },
];

/** Customer language patterns (for copy / SEO / scripts) */
export const DEMAND_INSIGHTS = [
  "Ядро: авто + дверь ≈ 52% видимого спроса — лендинги и ads сюда",
  "Ночь/праздник ~1/5 отзывов — 24/7 и тарифная сетка не маркетинг, а спрос",
  "Клиентский язык: «נתקעתי», «איבדתי», «מחוץ לדלת/לרכב», «בלילה», «מחיר הוגן»",
  "Русский сегмент ~7% в базе, но критичен для KeyForce (RU UI + WA)",
  "Доверие: скорость (10–30 мин), без повреждений, цена заранее, תעודת יושר",
  "Цены: меню услуг market×1.25, без flat ₪350",
  "Масштаб 10k: Maps API + midrag/easy + свой call-log KeyForce — не генерация",
];

export const KEY_CITIES_MENTIONED = [
  "Хайфа / Кирьят-Бялик",
  "Тель-Авив",
  "Герцлия",
  "Иерусалим",
  "Беэр-Шева",
  "Рамат-Ган",
  "Холон",
  "Бат-Ям",
];

export const SCALE_PLAN = [
  "Google Maps / GBP отзывы (главный резервуар)",
  "midrag / easy — партнёрка или browser automation",
  "FB-группы + RU городские чаты",
  "Свой лог звонков/WA KeyForce (самый ценный слой)",
  "Классификатор на 149 labels → model later",
];
