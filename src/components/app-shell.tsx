import {
  BookOpen,
  CheckSquare,
  CircleDollarSign,
  Crosshair,
  ExternalLink,
  Database,
  Inbox,
  LayoutDashboard,
  Layers3,
  Menu,
  MessageSquareText,
  Palette,
  Radar,
  Rocket,
  ScanSearch,
  ShieldAlert,
  Workflow,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Toaster } from "sonner";
import { type NavId, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  DashboardView,
  KimiView,
  KnowledgeView,
  PipelineView,
  PromptsView,
  QaView,
  TasksView,
} from "./views";
import { PricingView } from "./pricing-view";
import { MissionView } from "./mission-view";
import { ClusterView } from "./cluster-view";
import { DeployView } from "./deploy-view";
import { AuditView } from "./audit-view";
import { DesignLabView } from "./design-lab";
import { DemandView } from "./demand-view";
import { ServicesMenuView } from "./services-menu-view";
import { LeadsView } from "./leads-view";
import { DbMonitorView } from "./db-monitor-view";
import { Button } from "./ui";
import { initHoudini } from "@/lib/houdini";

type NavItem = {
  id: NavId;
  label: string;
  icon: typeof LayoutDashboard;
  tone?: "accent" | "danger";
};

const GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Product",
    items: [
      { id: "leads", label: "Leads", icon: Inbox, tone: "accent" },
      { id: "db", label: "Neon / DB", icon: Database },
      { id: "dashboard", label: "Overview", icon: LayoutDashboard },
      { id: "design", label: "Design Lab", icon: Palette, tone: "accent" },
      { id: "demand", label: "Demand 149", icon: BookOpen },
      { id: "services", label: "Services menu", icon: CircleDollarSign },
    ],
  },
  {
    title: "Launch",
    items: [
      { id: "mission", label: "Mission", icon: Crosshair },
      { id: "deploy", label: "Deploy", icon: Rocket },
      { id: "pipeline", label: "Pipeline", icon: Workflow },
      { id: "audit", label: "Prod audit", icon: ShieldAlert, tone: "danger" },
    ],
  },
  {
    title: "Kimi",
    items: [
      { id: "cluster", label: "Cluster pack", icon: Layers3 },
      { id: "kimi", label: "Kimi ops", icon: Radar },
      { id: "prompts", label: "Prompts", icon: MessageSquareText },
    ],
  },
  {
    title: "Ops",
    items: [
      { id: "pricing", label: "Pricing engine", icon: CircleDollarSign },
      { id: "tasks", label: "Tasks", icon: CheckSquare },
      { id: "qa", label: "Visual QA", icon: ScanSearch },
      { id: "knowledge", label: "Knowledge", icon: BookOpen },
    ],
  },
];

const TITLES: Record<NavId, { title: string; sub: string }> = {
  leads: {
    title: "Leads",
    sub: "Обращения с сайта · таблица · CSV",
  },
  db: {
    title: "Neon / DB",
    sub: "Health · latency · migrations · leads count",
  },
  dashboard: {
    title: "Command center",
    sub: "Primary bet · credits · launch readiness",
  },
  design: {
    title: "Design Lab",
    sub: "Tokens · Night Haifa · copy pack for Kimi",
  },
  demand: {
    title: "Demand 149",
    sub: "Israel locksmith situations · urgency map",
  },
  services: {
    title: "Services menu",
    sub: "Market mid × 1.25 · client ranges",
  },
  audit: {
    title: "Production audit",
    sub: "Vercel health · blank-screen guards",
  },
  mission: {
    title: "Mission control",
    sub: "One primary · north star · decisions",
  },
  cluster: {
    title: "Kimi cluster",
    sub: "Scoped packs · no project confusion",
  },
  deploy: {
    title: "Deploy",
    sub: "Slots · checklist · go-live",
  },
  pipeline: {
    title: "Pipeline",
    sub: "Stages · lifecycle discipline",
  },
  pricing: {
    title: "Pricing engine",
    sub: "Real IL market · +25% commission",
  },
  kimi: {
    title: "Kimi ops",
    sub: "Allegro burn · session log",
  },
  prompts: {
    title: "Prompts",
    sub: "Best-case packs · reusable",
  },
  qa: {
    title: "Visual QA",
    sub: "Pre-launch gate · mobile · console",
  },
  tasks: {
    title: "Tasks",
    sub: "Scoped by project · execution",
  },
  knowledge: {
    title: "Knowledge",
    sub: "Playbooks · Israel · ops truth",
  },
};

export function AppShell() {
  useEffect(() => {
    initHoudini();
  }, []);
  const nav = useStore((s) => s.nav);
  const setNav = useStore((s) => s.setNav);
  const credits = useStore((s) => s.credits);
  const creditBudget = useStore((s) => s.creditBudget);
  const projects = useStore((s) => s.projects);
  const [mobileOpen, setMobileOpen] = useState(false);

  const left = useMemo(() => {
    const used = credits.reduce((sum, c) => sum + c.cost, 0);
    return Math.max(0, creditBudget - used);
  }, [credits, creditBudget]);

  const usedPct = useMemo(() => {
    const used = credits.reduce((sum, c) => sum + c.cost, 0);
    return Math.round((used / Math.max(creditBudget, 1)) * 100);
  }, [credits, creditBudget]);

  const primary = useMemo(
    () => projects.find((p) => p.isPrimary),
    [projects],
  );

  const content = {
    leads: <LeadsView />,
    db: <DbMonitorView />,
    dashboard: <DashboardView />,
    design: <DesignLabView />,
    demand: <DemandView />,
    services: <ServicesMenuView />,
    audit: <AuditView />,
    mission: <MissionView />,
    cluster: <ClusterView />,
    deploy: <DeployView />,
    pipeline: <PipelineView />,
    pricing: <PricingView />,
    kimi: <KimiView />,
    prompts: <PromptsView />,
    qa: <QaView />,
    tasks: <TasksView />,
    knowledge: <KnowledgeView />,
  }[nav];

  const meta = TITLES[nav];

  const NavList = (
    <div className="flex flex-col gap-1 pb-4">
      {GROUPS.map((g) => (
        <div key={g.title} className="ops-nav-group">
          <p className="ops-nav-label">{g.title}</p>
          <div className="flex flex-col gap-0.5">
            {g.items.map((item) => {
              const Icon = item.icon;
              const active = nav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setNav(item.id);
                    setMobileOpen(false);
                  }}
                  className={cn(
                    "ops-nav-item",
                    active && "is-active",
                    !active && item.tone === "accent" && "text-accent/90",
                    !active && item.tone === "danger" && "text-danger/90",
                  )}
                >
                  <Icon className="ops-nav-ico size-4 shrink-0 opacity-85" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="ops-shell">
      <div className="mx-auto flex min-h-dvh max-w-[1440px]">
        <aside className="ops-sidebar sticky top-0 hidden h-dvh w-[15.5rem] shrink-0 flex-col md:flex">
          <div className="flex items-center gap-2.5 border-b border-white/[0.06] px-4 py-5">
            <div className="relative flex size-9 items-center justify-center overflow-hidden rounded-[10px] border border-white/10 bg-bg-elevated">
              <span className="text-[11px] font-bold tracking-[-0.05em]">KF</span>
              <span className="absolute inset-x-1 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-[-0.03em]">
                KeyForce OS
              </p>
              <p className="text-[11px] tracking-[-0.01em] text-fg-subtle">
                Engineering command
              </p>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto pt-3">{NavList}</div>

          <div className="space-y-3 border-t border-white/[0.06] p-4">
            <div>
              <p className="text-[11px] font-medium text-fg-subtle">Primary</p>
              <p className="mt-1 truncate text-sm font-medium tracking-[-0.02em] text-accent">
                {primary?.code ?? "—"} · {primary?.name ?? "not set"}
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-medium text-fg-subtle">
                  Allegro left
                </p>
                <span className="ops-pill">{usedPct}% used</span>
              </div>
              <p className="mt-1 text-xl font-semibold tabular tracking-[-0.03em]">
                {left}
              </p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className={cn(
                    "h-full rounded-full transition-[width] duration-300",
                    usedPct > 80
                      ? "bg-danger"
                      : usedPct > 55
                        ? "bg-warn"
                        : "bg-accent",
                  )}
                  style={{ width: `${Math.min(usedPct, 100)}%` }}
                />
              </div>
            </div>
            <a
              href="/"
              className="flex h-9 items-center justify-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] text-xs font-medium tracking-[-0.01em] text-fg-muted transition hover:border-white/15 hover:text-fg"
            >
              Public site
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/[0.06] bg-[#08090a]/88 px-4 py-3 backdrop-blur-xl md:px-7">
            <div className="flex min-w-0 items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Menu"
              >
                {mobileOpen ? (
                  <X className="size-5" />
                ) : (
                  <Menu className="size-5" />
                )}
              </Button>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold tracking-[-0.02em] md:hidden">
                  {meta.title}
                </p>
                <p className="hidden text-sm tracking-[-0.01em] text-fg-muted md:block">
                  {meta.sub}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="ops-pill hidden sm:inline-flex">
                <span className="size-1.5 rounded-full bg-accent" />
                Live OS
              </span>
              <button
                type="button"
                onClick={() => setNav("design")}
                className="max-w-[12rem] truncate rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-medium tracking-[-0.01em] text-accent transition hover:border-accent/50 sm:max-w-none"
              >
                Design · Night Haifa
              </button>
            </div>
          </header>

          {mobileOpen ? (
            <div className="max-h-[70dvh] overflow-y-auto border-b border-white/[0.06] bg-bg md:hidden">
              {NavList}
            </div>
          ) : null}

          <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{content}</main>
        </div>
      </div>
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          className:
            "!bg-bg-elevated !border-white/10 !text-fg !rounded-xl !shadow-lg",
        }}
      />
    </div>
  );
}
