export type StageId =
  | "research"
  | "positioning"
  | "brief"
  | "design"
  | "build"
  | "visual_qa"
  | "deploy"
  | "iterate";

export type ProjectStatus = "idea" | "in_progress" | "review" | "live" | "paused";
export type Lifecycle = "active" | "parked" | "shipped" | "archived";
export type ProjectKind = "product" | "client" | "experiment" | "ops";

export type Decision = { id: string; at: string; text: string };
export type ChangeEntry = { id: string; at: string; text: string };

export type Project = {
  id: string;
  code: string;
  name: string;
  description: string;
  northStar: string;
  kind: ProjectKind;
  status: ProjectStatus;
  lifecycle: Lifecycle;
  isPrimary: boolean;
  stage: StageId;
  version: string;
  languages: string[];
  beautyScore: number;
  convenienceScore: number;
  creditsUsed: number;
  createdAt: string;
  updatedAt: string;
  liveUrl?: string;
  dod: string[];
  constraints: string[];
  decisions: Decision[];
  changelog: ChangeEntry[];
  kimiBrief: string;
};

export type Task = {
  id: string;
  projectId: string | null;
  title: string;
  section: string;
  done: boolean;
  priority: "high" | "medium" | "low";
};

export type PromptItem = {
  id: string;
  title: string;
  category: string;
  source: string;
  body: string;
  tags: string[];
};

export type CreditLog = {
  id: string;
  label: string;
  kind: "agent" | "swarm" | "code" | "claw" | "research";
  cost: number;
  at: string;
  projectId?: string | null;
};

export const STAGES: { id: StageId; title: string; titleRu: string; desc: string }[] = [
  { id: "research", title: "Research", titleRu: "Исследование", desc: "Demand base + gap" },
  { id: "positioning", title: "Positioning", titleRu: "Позиционирование", desc: "Одно место" },
  { id: "brief", title: "Brief", titleRu: "ТЗ / Brief", desc: "Outcome + DoD" },
  { id: "design", title: "Design system", titleRu: "Дизайн-система", desc: "xAI craft" },
  { id: "build", title: "Build", titleRu: "Сборка", desc: "Kimi Agent" },
  { id: "visual_qa", title: "Visual QA", titleRu: "Визуальный QA", desc: "Mobile + console" },
  { id: "deploy", title: "Deploy", titleRu: "Запуск", desc: "keyforce-israel" },
  { id: "iterate", title: "Iterate", titleRu: "Итерации", desc: "Не новый project" },
];

export const ALLEGRO = {
  plan: "Allegro",
  priceMonthly: 99,
  agentCredits: 360,
  concurrentAgents: 4,
  swarmUses: 120,
  swarmConcurrent: 4,
  codeMultiplier: 15,
  claw: true,
  proDbCalls: 12000,
  context: "1M (K3)",
};

export const ENG_RULES = [
  { title: "Demand-first", body: "149 real situations → SEO/pages/scripts, not guesswork" },
  { title: "Один Primary", body: "KF-CORE = locksmith Haifa. OS = ops only." },
  { title: "Vercel", body: "keyforce-israel + keyforce-os only" },
  { title: "Prices", body: "Open-source bands ₪; menu market×1.25; no ₪350; no founder" },
  { title: "Scoped Kimi", body: "Design + Fix packs; one chat = KF-CORE" },
  { title: "No fabricate", body: "Don't invent 10k reviews; scale via Maps + own call log" },
];

function d(id: string, at: string, text: string): Decision {
  return { id, at, text };
}
function c(id: string, at: string, text: string): ChangeEntry {
  return { id, at, text };
}

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "p-primary",
    code: "KF-CORE",
    name: "KeyForce Israel · מנעולן",
    description:
      "Locksmith Haifa 24/7. Demand base 149 situations locked. Prod: keyforce-israel.",
    northStar:
      "KeyForce — מנעולן בחיפה 24/7: מחיר לפני העבודה, ~30 דק׳, HE/RU/EN. Спрос: авто+дверь + ночь.",
    kind: "product",
    status: "live",
    lifecycle: "active",
    isPrimary: true,
    stage: "research",
    version: "0.9.1-demand",
    languages: ["HE", "RU", "EN"],
    beautyScore: 55,
    convenienceScore: 70,
    creditsUsed: 45,
    createdAt: "2026-07-20",
    updatedAt: "2026-07-31",
    liveUrl: "https://keyforce-israel.vercel.app/",
    dod: [
      "Demand-informed pages: auto open, door open, night",
      "Prices honest vs MARKET_PRICES_ILS",
      "P0 Tag fix + full port",
      "HE/RU/EN + sticky CTA",
    ],
    constraints: [
      "НЕ трогать keyforce-os",
      "НЕ фейковые отзывы",
      "Меню услуг market×1.25; no ₪350; no founder",
      "Тел +972-55-569-1555",
    ],
    decisions: [
      d("d1", "2026-07-31", "Demand base 149 locked into OS"),
      d("d2", "2026-07-31", "Top: car open 41, door open 37; night 24"),
      d("d3", "2026-07-31", "Prod Vercel = keyforce-israel"),
    ],
    changelog: [
      c("ch1", "2026-07-31", "Ingested demand workbook 149 situations"),
    ],
    kimiBrief: `KF-CORE locksmith. Demand: auto+door ~52%, night 24/149.
PROD keyforce-israel. Design xAI pack + Fix audit.
Отвечай на русском.`,
  },
  {
    id: "p-os",
    code: "KF-OS",
    name: "KeyForce OS",
    description: "Command center + demand registry",
    northStar: "Order: demand, design, deploy, audit",
    kind: "ops",
    status: "live",
    lifecycle: "active",
    isPrimary: false,
    stage: "iterate",
    version: "0.6.0",
    languages: ["RU", "EN"],
    beautyScore: 88,
    convenienceScore: 92,
    creditsUsed: 28,
    createdAt: "2026-07-31",
    updatedAt: "2026-07-31",
    dod: ["Demand view", "Design lab", "Audit"],
    constraints: ["Не locksmith public"],
    decisions: [d("d-os1", "2026-07-31", "Demand module")],
    changelog: [c("ch-os1", "2026-07-31", "Demand 149")],
    kimiBrief: `KF-OS only`,
  },
  {
    id: "p-research",
    code: "KF-RSH",
    name: "Demand Research Pack",
    description: "149 situations workbook — parked as data source",
    northStar: "Truth for SEO and scripts",
    kind: "experiment",
    status: "review",
    lifecycle: "parked",
    isPrimary: false,
    stage: "research",
    version: "1.0.0",
    languages: ["RU", "HE"],
    beautyScore: 50,
    convenienceScore: 80,
    creditsUsed: 15,
    createdAt: "2026-07-29",
    updatedAt: "2026-07-31",
    dod: ["Categories", "Prices", "Scale plan"],
    constraints: [],
    decisions: [],
    changelog: [c("ch-r1", "2026-07-31", "Merged into OS Demand view")],
    kimiBrief: `PARKED data`,
  },
  {
    id: "p-landing-old",
    code: "KF-LDG-A",
    name: "Landing draft archived",
    description: "Archived",
    northStar: "—",
    kind: "experiment",
    status: "paused",
    lifecycle: "archived",
    isPrimary: false,
    stage: "build",
    version: "0.0.3",
    languages: ["HE", "RU", "EN"],
    beautyScore: 40,
    convenienceScore: 40,
    creditsUsed: 9,
    createdAt: "2026-07-28",
    updatedAt: "2026-07-30",
    dod: [],
    constraints: ["Ignore"],
    decisions: [],
    changelog: [],
    kimiBrief: `ARCHIVED`,
  },
];

export const DEFAULT_TASKS: Task[] = [
  {
    id: "t1",
    projectId: "p-primary",
    title: "SEO pages: вскрытие авто + дверь (top demand)",
    section: "Demand",
    done: false,
    priority: "high",
  },
  {
    id: "t2",
    projectId: "p-primary",
    title: "Night/holiday messaging from urgency stats",
    section: "Demand",
    done: false,
    priority: "high",
  },
  {
    id: "t3",
    projectId: "p-primary",
    title: "P0 Tag fix + full port design",
    section: "P0",
    done: false,
    priority: "high",
  },
  {
    id: "t4",
    projectId: "p-primary",
    title: "Price table honest vs MARKET_PRICES_ILS",
    section: "Pricing",
    done: false,
    priority: "medium",
  },
  {
    id: "t5",
    projectId: "p-os",
    title: "Demand base ingested",
    section: "Ops",
    done: true,
    priority: "high",
  },
];

export const DEFAULT_PROMPTS: PromptItem[] = [
  {
    id: "pr-demand",
    title: "Copy from Demand insights",
    category: "Research",
    source: "149 base",
    tags: ["seo", "scripts"],
    body: "Use top categories car open + door open; night 24/7; HE primary; RU secondary; ₪ bands from open prices; no fake reviews.",
  },
];

export const DEFAULT_CREDITS: CreditLog[] = [
  {
    id: "c1",
    label: "Demand workbook ingest",
    kind: "research",
    cost: 2,
    at: "2026-07-31",
    projectId: "p-primary",
  },
];

export const VISUAL_QA_CHECKS = [
  { id: "v1", label: "Console clean", group: "P0" },
  { id: "v2", label: "Full scroll content", group: "P0" },
  { id: "v3", label: "Auto + door service blocks", group: "Demand" },
  { id: "v4", label: "Night 24/7 visible", group: "Demand" },
  { id: "v5", label: "Price story honest", group: "Demand" },
  { id: "v6", label: "HE/RU/EN", group: "i18n" },
  { id: "v7", label: "Mobile sticky CTA", group: "Conversion" },
];

export const KNOWLEDGE = {
  keyforce: {
    status: "Live locksmith + demand base 149 locked",
    nearest: "keyforme, eyalock, locksmith-chadik, manulan*, quickey",
    positioning:
      "מחיר לפני · ~30m · 24/7 · Haifa+Krayot · HE/RU — demand: car+door emergency",
    risks: [
      "Prod Tag crash",
      "Company-site review bias",
      "No ₪350 badge; no founder block; menu +25%",
      "Scale without fabricating",
    ],
  },
  demand: {
    n: 149,
    top: ["car open 27.5%", "door open 24.8%", "cylinder 12.8%"],
    night: 24,
    autoShare: "44%",
  },
  websitePipeline: [
    "Demand-informed IA",
    "Design xAI",
    "Fix crash",
    "Deploy keyforce-israel",
  ],
  bestCases: ["Real situations language → scripts & SEO"],
};

export const lifecycleLabel: Record<Lifecycle, string> = {
  active: "Active",
  parked: "Parked",
  shipped: "Shipped",
  archived: "Archived",
};

export const kindLabel: Record<ProjectKind, string> = {
  product: "Product",
  client: "Client",
  experiment: "Experiment",
  ops: "Ops",
};
