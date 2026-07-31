export type AuditFinding = {
  id: string;
  severity: "P0" | "P1" | "P2" | "OK";
  title: string;
  detail: string;
};

export const PROD_AUDIT = {
  date: "2026-07-31",
  product: "KeyForce — מנעולן בחיפה 24/7 (locksmith, not AI SaaS marketing)",
  productionUrl: "https://keyforce.co.il/",
  fullReferenceUrl: "https://dnkfxowh5u75u.kimi.page/",
  vercelProjectActual: "keyforce-israel",
  vercelProjectOs: "keyforce-os",
  phone: "+972-55-569-1555",
  whatsapp: "https://wa.me/972555691555",
  findings: [
    {
      id: "p0-crash",
      severity: "P0" as const,
      title: "JS crash: Tag is not defined",
      detail:
        "На проде ReferenceError: Tag is not defined → React обрывает рендер после hero. Full version на kimi.page без ошибки, ~5800px контента.",
    },
    {
      id: "p0-stub",
      severity: "P0" as const,
      title: "Prod = один экран vs full ~5000px",
      detail:
        "Нет nav, нет HE/RU/EN, нет полного меню услуг / ~30 мин, нет B2B למנעולנים, нет секций ниже fold.",
    },
    {
      id: "p1-contrast",
      severity: "P1" as const,
      title: "H1 «מנעולן בחיפה.» плохо читается",
      detail: "Тёмный/gradient text без fallback на тёмном фоне.",
    },
    {
      id: "p2-seo",
      severity: "P2" as const,
      title: "robots.txt / sitemap 404, site: пусто",
      detail: "Конкуренты в выдаче, KeyForce — нет индекса.",
    },
    {
      id: "p2-routes",
      severity: "P2" as const,
      title: "Deep paths 404",
      detail: "/price → 404. Нужен SPA rewrite в vercel.json.",
    },
    {
      id: "ok-live",
      severity: "OK" as const,
      title: "Живой hero + RTL + tel/WA",
      detail: "Не белый экран. Контакты консистентны. Title нормальный.",
    },
  ] satisfies AuditFinding[],
  missingOnProd: [
    "Nav: מחיר · איך זה עובד · אזור שירות · למנעולנים · מי אנחנו",
    "Lang: HE / RU / EN",
    "Service menu +25% · ~30m · no founder",
    "Full scroll sections (~5k px)",
    "B2B למנעולנים",
  ],
  nextActions: [
    "Починить Tag is not defined (P0)",
    "Портировать full page с kimi.page в git → keyforce-israel",
    "Contrast H1 (P1)",
    "robots + sitemap + SPA rewrites (P2)",
    "Записать production URL в Deploy Registry",
    "Не трогать keyforce-os",
  ],
};
