/** KeyForce Israel pricing — market-anchored 2026 ILS, client price = cost × 1.25 */

export const MARKUP = 0.25;
export const USD_ILS = 3.7; // mid-2026 FX anchor for Allegro / global SaaS refs

export type Billing = "one_time" | "monthly";

export type ServiceItem = {
  id: string;
  nameRu: string;
  nameHe: string;
  category: string;
  billing: Billing;
  marketLow: number;
  marketHigh: number;
  marketMid: number;
  cost: number;
  unit: string;
  sources: string;
  whyBest: string;
  includes: string[];
};

export type SaaSTier = {
  id: string;
  name: string;
  nameHe: string;
  monthlyIls: number;
  yearlyIls: number;
  seats: string;
  highlight?: boolean;
  features: string[];
  marketNote: string;
};

export function sellPrice(cost: number): number {
  return Math.round(cost * (1 + MARKUP));
}

export function marginIls(cost: number): number {
  return sellPrice(cost) - cost;
}

export function formatIls(n: number): string {
  return new Intl.NumberFormat("he-IL", {
    style: "currency",
    currency: "ILS",
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatIlsPlain(n: number): string {
  return `₪${Math.round(n).toLocaleString("en-US")}`;
}

/**
 * Market anchors (Israel 2026):
 * Landing/identity/shop: CXM, mnemir, ymdigital, webitnow
 * AI bot mid ~₪6,500; LLM ops ~₪60/mo
 * SEO ₪2–5k/mo (Avinu)
 * Care from ~₪250/mo
 */
export const SERVICES: ServiceItem[] = [
  {
    id: "landing",
    nameRu: "Landing page (AI premium)",
    nameHe: "דף נחיתה פרימיום",
    category: "Сайты",
    billing: "one_time",
    marketLow: 4500,
    marketHigh: 7000,
    marketMid: 5500,
    cost: 2200,
    unit: "проект",
    sources: "CXM ₪4–7k agency landing; freelancers ₪1.5–3.5k (2026)",
    whyBest:
      "Ниже mid-agency, выше freelance: Kimi + Visual QA + HE/RU/EN",
    includes: [
      "Конверсионный лендинг",
      "HE primary + RU/EN",
      "Mobile 390 + deploy",
      "Visual QA checklist",
    ],
  },
  {
    id: "identity",
    nameRu: "Сайт-визитка / identity",
    nameHe: "אתר תדמית",
    category: "Сайты",
    billing: "one_time",
    marketLow: 6000,
    marketHigh: 25000,
    marketMid: 15000,
    cost: 6400,
    unit: "проект",
    sources: "mnemir ₪6–12k base / ₪12–50k advanced; mid ~₪12–18k",
    whyBest: "Цена у нижней mid-agency при polish верхней",
    includes: [
      "Дизайн-система",
      "CMS-lite",
      "i18n HE/RU/EN",
      "Deploy + export",
    ],
  },
  {
    id: "catalog",
    nameRu: "Каталог / portfolio",
    nameHe: "אתר קטלוג",
    category: "Сайты",
    billing: "one_time",
    marketLow: 8000,
    marketHigh: 20000,
    marketMid: 14000,
    cost: 7200,
    unit: "проект",
    sources: "ymdigital catalog ₪8–12k freelance / ₪15–20k company",
    whyBest: "Competitive vs companies + AI content option",
    includes: ["Каталог + фильтры", "SEO-база", "Admin light", "Perf pass"],
  },
  {
    id: "shop",
    nameRu: "E-commerce",
    nameHe: "חנות אונליין",
    category: "Сайты",
    billing: "one_time",
    marketLow: 10000,
    marketHigh: 45000,
    marketMid: 22000,
    cost: 12800,
    unit: "проект",
    sources: "CXM ₪15–45k custom; ymdigital ₪10–18k company basic",
    whyBest: "Mid-market Israel shop without enterprise bloat",
    includes: [
      "Каталог + checkout",
      "Оплата (provider client)",
      "HE RTL + RU/EN",
      "Ops handoff",
    ],
  },
  {
    id: "webapp",
    nameRu: "Web-app / MVP",
    nameHe: "אפליקציית ווב / MVP",
    category: "Продукт",
    billing: "one_time",
    marketLow: 35000,
    marketHigh: 90000,
    marketMid: 55000,
    cost: 24000,
    unit: "проект",
    sources: "IL mid web/mobile ~ILS 36–72k; AI web higher globally",
    whyBest: "AI-first MVP vs classic ₪55k+ mid builds",
    includes: ["Auth + core flows", "Dashboard", "Deploy", "Security check"],
  },
  {
    id: "aibot",
    nameRu: "AI-бот / agent",
    nameHe: "בוט AI / סוכן",
    category: "AI",
    billing: "one_time",
    marketLow: 6500,
    marketHigh: 12000,
    marketMid: 8000,
    cost: 3200,
    unit: "проект",
    sources: "ToI 2026: AI bot mid ~₪6.5k (was ₪12k+ enterprise)",
    whyBest: "Новый mid-tier, не устаревшие ₪12k+",
    includes: ["Hebrew chat", "API tools", "Memory basics", "Runbook"],
  },
  {
    id: "llm_ops",
    nameRu: "LLM / bot ops",
    nameHe: "תפעול LLM חודשי",
    category: "AI",
    billing: "monthly",
    marketLow: 60,
    marketHigh: 400,
    marketMid: 150,
    cost: 96,
    unit: "месяц",
    sources: "ToI: SMB ~200 msgs/day LLM ~₪60; buffer for growth",
    whyBest: "Прозрачный floor + buffer, не black-box",
    includes: ["Token monitor", "Cap alerts", "Routing lite", "Report"],
  },
  {
    id: "seo",
    nameRu: "SEO / AI content",
    nameHe: "קידום אתרים",
    category: "Growth",
    billing: "monthly",
    marketLow: 2000,
    marketHigh: 5000,
    marketMid: 3500,
    cost: 2400,
    unit: "месяц",
    sources: "Avinu SEO 2026: ₪2–5k/mo professional",
    whyBest: "Professional floor + AI content leverage",
    includes: ["Keywords + tech", "AI drafts HE/RU", "Report", "Competitors"],
  },
  {
    id: "care",
    nameRu: "Care / support site",
    nameHe: "תחזוקת אתר",
    category: "Ops",
    billing: "monthly",
    marketLow: 250,
    marketHigh: 1200,
    marketMid: 450,
    cost: 280,
    unit: "месяц",
    sources: "IL care from ~₪250; mid agency higher",
    whyBest: "Predictable care without lock-in",
    includes: ["Updates", "Content minor", "Backup", "Priority"],
  },
  {
    id: "brand_system",
    nameRu: "Brand + design system",
    nameHe: "מערכת מיתוג ועיצוב",
    category: "Design",
    billing: "one_time",
    marketLow: 4000,
    marketHigh: 18000,
    marketMid: 9000,
    cost: 4000,
    unit: "пакет",
    sources: "IL SMB brand systems mid ₪4–18k",
    whyBest: "Tokens shippable into Kimi builds",
    includes: ["Tokens", "Components", "Guidelines", "Handoff"],
  },
];

export const SAAS_TIERS: SaaSTier[] = [
  {
    id: "starter",
    name: "Starter",
    nameHe: "סטארטר",
    monthlyIls: 149,
    yearlyIls: 1490,
    seats: "1 user",
    features: [
      "Core product",
      "HE + RU + EN UI",
      "Email support",
      "Fair-use AI credits",
    ],
    marketNote: "Under $49–99 AI tools (~₪180–370); IL SMB entry",
  },
  {
    id: "growth",
    name: "Growth",
    nameHe: "צמיחה",
    monthlyIls: 389,
    yearlyIls: 3890,
    seats: "up to 5",
    highlight: true,
    features: [
      "Everything Starter",
      "Team seats",
      "Priority queue",
      "Higher AI credits",
      "Analytics",
    ],
    marketNote: "Between Copilot seats and mid AI tools · ~₪389",
  },
  {
    id: "pro",
    name: "Pro",
    nameHe: "פרו",
    monthlyIls: 889,
    yearlyIls: 8890,
    seats: "up to 20",
    features: [
      "Everything Growth",
      "API access",
      "SLA response",
      "Custom workflows",
    ],
    marketNote: "Below $800–2k agent FTE pricing; serious teams",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    nameHe: "ארגוני",
    monthlyIls: 0,
    yearlyIls: 0,
    seats: "custom",
    features: [
      "Custom contract",
      "Data residency path",
      "Security review",
      "Dedicated success",
    ],
    marketNote: "Quote only — IL enterprise RFPs",
  },
];

export const PRICING_RULES = {
  markup: MARKUP,
  usdIls: USD_ILS,
  vatNote:
    "Цены без מע״מ (VAT 17% в Израиле) — добавляется в счёт по закону",
  vatRate: 0.17,
  currency: "ILS",
  allegroMonthlyUsd: 99,
  allegroMonthlyIls: Math.round(99 * USD_ILS),
  principles: [
    "База = реальная себестоимость (Kimi + труд), не «круглое 350»",
    "Клиенту: себестоимость × 1.25 (ровно +25%)",
    "Якорь: публичные IL-диапазоны 2026",
    "Не ₪1.5k trash freelance — mid-agency quality",
    "SaaS отдельно от project services",
  ],
};

export type QuoteLine = {
  serviceId: string;
  qty: number;
};

export function computeQuote(lines: QuoteLine[]) {
  const items = lines
    .map((line) => {
      const s = SERVICES.find((x) => x.id === line.serviceId);
      if (!s || line.qty <= 0) return null;
      const cost = s.cost * line.qty;
      const sell = sellPrice(s.cost) * line.qty;
      return {
        service: s,
        qty: line.qty,
        cost,
        sell,
        margin: sell - cost,
        marketMidTotal: s.marketMid * line.qty,
      };
    })
    .filter(Boolean) as {
    service: ServiceItem;
    qty: number;
    cost: number;
    sell: number;
    margin: number;
    marketMidTotal: number;
  }[];

  const cost = items.reduce((a, b) => a + b.cost, 0);
  const sell = items.reduce((a, b) => a + b.sell, 0);
  const margin = sell - cost;
  const marketMid = items.reduce((a, b) => a + b.marketMidTotal, 0);
  const vat = Math.round(sell * PRICING_RULES.vatRate);
  const sellWithVat = sell + vat;

  return { items, cost, sell, margin, marketMid, vat, sellWithVat };
}
