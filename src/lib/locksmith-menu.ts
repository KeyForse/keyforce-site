/**
 * KeyForce public services menu — real IL open-source price bands + 25% markup.
 * market* = what market lists (research)
 * costBase = market mid (baseline before KeyForce margin)
 * client* = costBase × 1.25 (and from/to × 1.25 for menu range)
 * NO ₪350 flat badge. NO founder block.
 */

export const MARKUP = 0.25;

export type LocksmithService = {
  id: string;
  sort: number;
  category: "door" | "car" | "key" | "safe" | "install";
  nameRu: string;
  nameHe: string;
  nameEn: string;
  marketFrom: number;
  marketTo: number | null;
  marketMid: number;
  costBase: number;
  clientFrom: number;
  clientTo: number | null;
  clientList: number;
  unitRu: string;
  source: string;
  noteRu?: string;
};

function mid(from: number, to: number | null): number {
  if (to == null) return from;
  return Math.round((from + to) / 2);
}

function up(n: number): number {
  // market × 1.25, then nearest ₪5 — clean menu, no ₪188
  const raw = Math.round(n * (1 + MARKUP));
  return Math.round(raw / 5) * 5;
}

function row(
  partial: Omit<
    LocksmithService,
    "marketMid" | "costBase" | "clientFrom" | "clientTo" | "clientList"
  >,
): LocksmithService {
  const marketMid = mid(partial.marketFrom, partial.marketTo);
  const costBase = marketMid;
  return {
    ...partial,
    marketMid,
    costBase,
    clientFrom: up(partial.marketFrom),
    clientTo: partial.marketTo != null ? up(partial.marketTo) : null,
    clientList: up(marketMid),
  };
}

/** Menu order = demand priority (auto + door first) */
export const LOCKSMITH_MENU: LocksmithService[] = [
  row({
    id: "car-open",
    sort: 1,
    category: "car",
    nameRu: "Вскрытие автомобиля",
    nameHe: "פריצת רכב",
    nameEn: "Car unlock",
    marketFrom: 300,
    marketTo: 500,
    unitRu: "выезд",
    source: "keyforme.co.il",
    noteRu: "Без повреждения · ETA ~30 мин",
  }),
  row({
    id: "car-open-premium",
    sort: 2,
    category: "car",
    nameRu: "Вскрытие авто (премиум / сложный)",
    nameHe: "פריצת רכב פרימיום",
    nameEn: "Premium car unlock",
    marketFrom: 500,
    marketTo: 800,
    unitRu: "выезд",
    source: "keyforme.co.il",
  }),
  row({
    id: "door-slam",
    sort: 3,
    category: "door",
    nameRu: "Вскрытие захлопнувшейся двери",
    nameHe: "פריצת דלת שננעלה",
    nameEn: "Locked-out door open",
    marketFrom: 150,
    marketTo: 250,
    unitRu: "выезд",
    source: "locksmith-chadik.co.il",
  }),
  row({
    id: "door-steel",
    sort: 4,
    category: "door",
    nameRu: "Вскрытие стальной / бронированной двери",
    nameHe: "פריצת דלת פלדה / משוריינת",
    nameEn: "Steel / armored door",
    marketFrom: 250,
    marketTo: 380,
    unitRu: "выезд",
    source: "locksmith-chadik.co.il",
  }),
  row({
    id: "cylinder",
    sort: 5,
    category: "door",
    nameRu: "Замена цилиндра / механизма",
    nameHe: "החלפת צילינדר / מנגנון",
    nameEn: "Cylinder / mechanism replace",
    marketFrom: 400,
    marketTo: 620,
    unitRu: "работа",
    source: "locksmith-chadik.co.il",
  }),
  row({
    id: "key-simple",
    sort: 6,
    category: "key",
    nameRu: "Восстановление автоключа (простой)",
    nameHe: "שחזור מפתח רכב בסיסי",
    nameEn: "Car key restore (basic)",
    marketFrom: 600,
    marketTo: 1000,
    unitRu: "ключ",
    source: "procar.co.il",
  }),
  row({
    id: "key-fob",
    sort: 7,
    category: "key",
    nameRu: "Автоключ с пультом",
    nameHe: "מפתח רכב עם שלט",
    nameEn: "Car key + fob",
    marketFrom: 1000,
    marketTo: 1500,
    unitRu: "ключ",
    source: "procar.co.il",
  }),
  row({
    id: "keyless",
    sort: 8,
    category: "key",
    nameRu: "Смарт-ключ (keyless)",
    nameHe: "מפתח חכם keyless",
    nameEn: "Smart keyless",
    marketFrom: 1500,
    marketTo: 2200,
    unitRu: "ключ",
    source: "procar.co.il",
  }),
  row({
    id: "code-fob",
    sort: 9,
    category: "key",
    nameRu: "Кодирование ключа / брелока",
    nameHe: "קידוד מפתח / שלט",
    nameEn: "Key / fob coding",
    marketFrom: 300,
    marketTo: 450,
    unitRu: "шт",
    source: "keyforme.co.il",
  }),
  row({
    id: "broken-key",
    sort: 10,
    category: "key",
    nameRu: "Извлечение сломанного ключа",
    nameHe: "חילוץ מפתח שבור",
    nameEn: "Broken key extraction",
    marketFrom: 300,
    marketTo: 700,
    unitRu: "работа",
    source: "keyforme.co.il",
  }),
  row({
    id: "safe",
    sort: 11,
    category: "safe",
    nameRu: "Вскрытие домашнего сейфа",
    nameHe: "פריצת כספת ביתית",
    nameEn: "Home safe open",
    marketFrom: 500,
    marketTo: null,
    unitRu: "от",
    source: "yakerson-m.co.il",
  }),
  row({
    id: "smart-lock",
    sort: 12,
    category: "install",
    nameRu: "Установка умного замка",
    nameHe: "התקנת מנעול חכם",
    nameEn: "Smart lock install",
    marketFrom: 1200,
    marketTo: 2900,
    unitRu: "установка",
    source: "manulanfix.co.il",
  }),
];

export const MENU_RULES = {
  markupPct: 25,
  formula: "client = marketMid × 1.25 (range: marketFrom/To × 1.25)",
  noFlat350: true,
  noFounderBlock: true,
  priceBeforeWork: true,
  nightNoteRu:
    "Ночь/праздник — цена называется до выезда (как дневная сетка + оговорённая доплата, если есть)",
  heroTrustChips: ["מחיר לפני העבודה", "~30 דק׳", "24/7"] as const,
};

export function formatIls(n: number): string {
  return `₪${n.toLocaleString("en-US")}`;
}

export function formatRange(s: LocksmithService): string {
  if (s.clientTo == null) return `מ־${formatIls(s.clientFrom)}`;
  return `${formatIls(s.clientFrom)}–${formatIls(s.clientTo)}`;
}

export function formatRangeRu(s: LocksmithService): string {
  if (s.clientTo == null) return `от ${formatIls(s.clientFrom)}`;
  return `${formatIls(s.clientFrom)}–${formatIls(s.clientTo)}`;
}

export const CATEGORY_LABEL: Record<LocksmithService["category"], string> = {
  car: "Авто",
  door: "Двери",
  key: "Ключи",
  safe: "Сейфы",
  install: "Установка",
};
