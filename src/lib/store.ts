import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  DEFAULT_CREDITS,
  DEFAULT_PROJECTS,
  DEFAULT_PROMPTS,
  DEFAULT_TASKS,
  STAGES,
  type CreditLog,
  type Lifecycle,
  type Project,
  type ProjectKind,
  type ProjectStatus,
  type PromptItem,
  type StageId,
  type Task,
  VISUAL_QA_CHECKS,
} from "./keyforce-data";
import {
  DEFAULT_DEPLOYS,
  DEPLOY_CHECKLIST,
  type DeployRecord,
} from "./deploy-data";
import type { QuoteLine } from "./pricing-data";

export type NavId =
  | "dashboard"
  | "audit"
  | "design"
  | "demand"
  | "services"
  | "mission"
  | "cluster"
  | "deploy"
  | "pipeline"
  | "pricing"
  | "kimi"
  | "prompts"
  | "qa"
  | "tasks"
  | "knowledge"
  | "leads"
  | "db";

export type ProjectFilter = "active" | "parked" | "archived" | "all";

type State = {
  nav: NavId;
  projects: Project[];
  tasks: Task[];
  prompts: PromptItem[];
  credits: CreditLog[];
  qaDone: Record<string, boolean>;
  selectedProjectId: string | null;
  projectFilter: ProjectFilter;
  creditBudget: number;
  quoteLines: QuoteLine[];
  deploys: DeployRecord[];
  deployChecklist: Record<number, boolean>;
  setNav: (nav: NavId) => void;
  setSelectedProject: (id: string | null) => void;
  setProjectFilter: (f: ProjectFilter) => void;
  toggleTask: (id: string) => void;
  addTask: (title: string, projectId?: string | null) => void;
  toggleQa: (id: string) => void;
  updateProjectStage: (id: string, stage: StageId) => void;
  updateProjectStatus: (id: string, status: ProjectStatus) => void;
  setLifecycle: (id: string, lifecycle: Lifecycle) => void;
  setPrimary: (id: string) => void;
  updateNorthStar: (id: string, northStar: string) => void;
  updateKimiBrief: (id: string, kimiBrief: string) => void;
  addDecision: (id: string, text: string) => void;
  addChangelog: (id: string, text: string) => void;
  addProject: (input: {
    name: string;
    description: string;
    kind: ProjectKind;
  }) => void;
  addCredit: (
    label: string,
    kind: CreditLog["kind"],
    cost: number,
    projectId?: string | null,
  ) => void;
  addPrompt: (title: string, body: string, category: string) => void;
  setQuoteQty: (serviceId: string, qty: number) => void;
  clearQuote: () => void;
  addDeploy: (input: Omit<DeployRecord, "id" | "at">) => void;
  removeDeploy: (id: string) => void;
  toggleDeployCheck: (index: number) => void;
  creditsUsed: () => number;
  creditsLeft: () => number;
  stageIndex: (stage: StageId) => number;
  primaryProject: () => Project | undefined;
  filteredProjects: () => Project[];
  tasksForSelected: () => Task[];
};

function today() {
  return new Date().toISOString().slice(0, 10);
}

function nextCode(projects: Project[], kind: ProjectKind) {
  const prefix =
    kind === "product"
      ? "KF"
      : kind === "client"
        ? "CL"
        : kind === "ops"
          ? "OPS"
          : "EXP";
  return `${prefix}-${String(projects.length + 1).padStart(3, "0")}`;
}

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      nav: "design",
      projects: DEFAULT_PROJECTS,
      tasks: DEFAULT_TASKS,
      prompts: DEFAULT_PROMPTS,
      credits: DEFAULT_CREDITS,
      qaDone: Object.fromEntries(VISUAL_QA_CHECKS.map((c) => [c.id, false])),
      selectedProjectId:
        DEFAULT_PROJECTS.find((p) => p.isPrimary)?.id ??
        DEFAULT_PROJECTS[0]?.id ??
        null,
      projectFilter: "active",
      creditBudget: 360,
      quoteLines: [
        { serviceId: "landing", qty: 1 },
        { serviceId: "care", qty: 1 },
      ],
      deploys: DEFAULT_DEPLOYS,
      deployChecklist: Object.fromEntries(
        DEPLOY_CHECKLIST.map((_, i) => [i, false]),
      ),
      setNav: (nav) => set({ nav }),
      setSelectedProject: (id) => set({ selectedProjectId: id }),
      setProjectFilter: (projectFilter) => set({ projectFilter }),
      toggleTask: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
        })),
      addTask: (title, projectId) =>
        set((s) => ({
          tasks: [
            {
              id: `t-${Date.now()}`,
              projectId:
                projectId === undefined ? s.selectedProjectId : projectId,
              title: title.trim(),
              section: "Custom",
              done: false,
              priority: "medium",
            },
            ...s.tasks,
          ],
        })),
      toggleQa: (id) =>
        set((s) => ({ qaDone: { ...s.qaDone, [id]: !s.qaDone[id] } })),
      updateProjectStage: (id, stage) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id
              ? {
                  ...p,
                  stage,
                  updatedAt: today(),
                  status:
                    stage === "deploy" || stage === "iterate"
                      ? p.status === "idea"
                        ? "in_progress"
                        : p.status
                      : p.status,
                  changelog: [
                    {
                      id: `ch-${Date.now()}`,
                      at: today(),
                      text: `Stage → ${stage}`,
                    },
                    ...p.changelog,
                  ],
                }
              : p,
          ),
        })),
      updateProjectStatus: (id, status) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id ? { ...p, status, updatedAt: today() } : p,
          ),
        })),
      setLifecycle: (id, lifecycle) =>
        set((s) => ({
          projects: s.projects.map((p) => {
            if (p.id !== id) return p;
            return {
              ...p,
              lifecycle,
              updatedAt: today(),
              isPrimary: lifecycle === "archived" ? false : p.isPrimary,
              changelog: [
                {
                  id: `ch-${Date.now()}`,
                  at: today(),
                  text: `Lifecycle → ${lifecycle}`,
                },
                ...p.changelog,
              ],
            };
          }),
        })),
      setPrimary: (id) =>
        set((s) => ({
          projects: s.projects.map((p) => ({
            ...p,
            isPrimary: p.id === id,
            updatedAt: p.id === id ? today() : p.updatedAt,
            lifecycle:
              p.id === id && p.lifecycle === "archived"
                ? "active"
                : p.lifecycle,
          })),
          selectedProjectId: id,
        })),
      updateNorthStar: (id, northStar) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id
              ? { ...p, northStar: northStar.trim(), updatedAt: today() }
              : p,
          ),
        })),
      updateKimiBrief: (id, kimiBrief) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id ? { ...p, kimiBrief, updatedAt: today() } : p,
          ),
        })),
      addDecision: (id, text) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id
              ? {
                  ...p,
                  updatedAt: today(),
                  decisions: [
                    {
                      id: `d-${Date.now()}`,
                      at: today(),
                      text: text.trim(),
                    },
                    ...p.decisions,
                  ],
                }
              : p,
          ),
        })),
      addChangelog: (id, text) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id
              ? {
                  ...p,
                  updatedAt: today(),
                  changelog: [
                    {
                      id: `ch-${Date.now()}`,
                      at: today(),
                      text: text.trim(),
                    },
                    ...p.changelog,
                  ],
                }
              : p,
          ),
        })),
      addProject: ({ name, description, kind }) =>
        set((s) => {
          const project: Project = {
            id: `p-${Date.now()}`,
            code: nextCode(s.projects, kind),
            name: name.trim() || "Untitled",
            description: description.trim() || "New workstream",
            northStar: "",
            kind,
            status: "idea",
            lifecycle: "active",
            isPrimary: false,
            stage: "research",
            version: "0.0.1",
            languages: ["HE", "RU", "EN"],
            beautyScore: 30,
            convenienceScore: 30,
            creditsUsed: 0,
            createdAt: today(),
            updatedAt: today(),
            dod: [
              "North star one-liner",
              "DoD list complete",
              "Scoped kimiBrief ready",
            ],
            constraints: ["Не перехватывать Primary без setPrimary"],
            decisions: [],
            changelog: [
              {
                id: `ch-${Date.now()}`,
                at: today(),
                text: "Project created",
              },
            ],
            kimiBrief: `ПРОЕКТ: ${name.trim()} (${kind}) v0.0.1
Не смешивать с другими проектами KeyForce.
Отвечай только на русском.`,
          };
          return {
            projects: [project, ...s.projects],
            selectedProjectId: project.id,
            projectFilter: "active" as const,
          };
        }),
      addCredit: (label, kind, cost, projectId) =>
        set((s) => ({
          credits: [
            {
              id: `c-${Date.now()}`,
              label,
              kind,
              cost,
              at: today(),
              projectId:
                projectId === undefined ? s.selectedProjectId : projectId,
            },
            ...s.credits,
          ],
        })),
      addPrompt: (title, body, category) =>
        set((s) => ({
          prompts: [
            {
              id: `pr-${Date.now()}`,
              title: title.trim() || "Custom prompt",
              body: body.trim(),
              category: category.trim() || "Custom",
              source: "User",
              tags: ["custom"],
            },
            ...s.prompts,
          ],
        })),
      setQuoteQty: (serviceId, qty) =>
        set((s) => {
          const q = Math.max(0, Math.min(99, Math.floor(qty)));
          const rest = s.quoteLines.filter((l) => l.serviceId !== serviceId);
          if (q === 0) return { quoteLines: rest };
          return { quoteLines: [...rest, { serviceId, qty: q }] };
        }),
      clearQuote: () => set({ quoteLines: [] }),
      addDeploy: (input) =>
        set((s) => ({
          deploys: [
            {
              id: `dep-${Date.now()}`,
              at: today(),
              ...input,
            },
            ...s.deploys,
          ],
        })),
      removeDeploy: (id) =>
        set((s) => ({ deploys: s.deploys.filter((d) => d.id !== id) })),
      toggleDeployCheck: (index) =>
        set((s) => ({
          deployChecklist: {
            ...s.deployChecklist,
            [index]: !s.deployChecklist[index],
          },
        })),
      creditsUsed: () => get().credits.reduce((sum, c) => sum + c.cost, 0),
      creditsLeft: () => Math.max(0, get().creditBudget - get().creditsUsed()),
      stageIndex: (stage) => STAGES.findIndex((s) => s.id === stage),
      primaryProject: () => get().projects.find((p) => p.isPrimary),
      filteredProjects: () => {
        const { projects, projectFilter } = get();
        if (projectFilter === "all") return projects;
        if (projectFilter === "active")
          return projects.filter((p) => p.lifecycle === "active");
        if (projectFilter === "parked")
          return projects.filter((p) => p.lifecycle === "parked");
        return projects.filter((p) => p.lifecycle === "archived");
      },
      tasksForSelected: () => {
        const { tasks, selectedProjectId } = get();
        return tasks.filter((t) => t.projectId === selectedProjectId);
      },
    }),
    { name: "keyforce-os-v6-design" },
  ),
);
