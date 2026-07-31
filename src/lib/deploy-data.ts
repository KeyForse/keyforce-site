export type DeploySlot = {
  code: string;
  vercelName: string;
  role: string;
  roleRu: string;
  stack: string;
  build: string;
  output: string;
  frameworkPreset: string;
  kimiAllowed: "yes" | "ops-only" | "never";
  status: "canonical" | "create" | "archive";
  notes: string;
};

/** Canonical Vercel names — matches REALITY after audit */
export const VERCEL_CANONICAL: DeploySlot[] = [
  {
    code: "KF-OS",
    vercelName: "keyforce-os",
    role: "Internal command center",
    roleRu: "Внутренний command center (KeyForce OS)",
    stack: "TanStack Start + Vite + Nitro vercel preset",
    build: "npm run build",
    output: "(empty) → .vercel/output Build Output API",
    frameworkPreset: "Other",
    kimiAllowed: "ops-only",
    status: "canonical",
    notes: "Kimi НЕ превращает в лендинг locksmith. Только ops.",
  },
  {
    code: "KF-CORE",
    vercelName: "keyforce-israel",
    role: "Public locksmith site Haifa 24/7",
    roleRu: "Публичный מנעולן בחיפה — production",
    stack: "Vite + React + TS (static dist)",
    build: "npm run build",
    output: "dist + SPA rewrites",
    frameworkPreset: "Vite",
    kimiAllowed: "yes",
    status: "canonical",
    notes:
      "Фактический prod: keyforce.co.il. Full ref: kimi.page. Имя keyforce-core НЕ использовать если project уже keyforce-israel — не плодить второй.",
  },
];

export const VERCEL_ARCHIVE_PATTERNS = [
  "untitled",
  "vite-project",
  "my-app",
  "kimi-app",
  "test-",
  "landing-draft",
  "kf-ldg",
  "keyforce-landing",
  "keyforce-v0",
  "keyforce-old",
  "keyforce-core",
];

export type DeployRecord = {
  id: string;
  code: string;
  vercelName: string;
  url: string;
  env: "production" | "preview";
  note: string;
  at: string;
};

export const DEFAULT_DEPLOYS: DeployRecord[] = [
  {
    id: "dep-prod-israel",
    code: "KF-CORE",
    vercelName: "keyforce-israel",
    url: "https://keyforce.co.il/",
    env: "production",
    note: "P0: Tag is not defined — thin hero only. Port full from kimi.page",
    at: "2026-07-31",
  },
  {
    id: "dep-ref-kimi",
    code: "KF-CORE",
    vercelName: "kimi.page-ref",
    url: "https://dnkfxowh5u75u.kimi.page/",
    env: "preview",
    note: "FULL working reference (~5800px) — source of truth for port",
    at: "2026-07-31",
  },
  {
    id: "dep-os-local",
    code: "KF-OS",
    vercelName: "keyforce-os",
    url: "(builder preview / local)",
    env: "preview",
    note: "Command center — never overwrite with locksmith site",
    at: "2026-07-31",
  },
];

export const DEPLOY_CHECKLIST = [
  "Активны только keyforce-os + keyforce-israel (не плодить keyforce-core дубль)",
  "Archive: untitled / kimi-app / test / old landings",
  "Prod console: нет Tag is not defined",
  "Prod scroll > 4000px + nav + HE/RU/EN + service menu +25%",
  "robots.txt + sitemap.xml = 200",
  "SPA rewrite: /price не plain 404",
  "H1 читаем (contrast)",
  "URLs записаны в Deploy Registry",
];
