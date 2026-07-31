import { lazy, Suspense, useMemo, useState } from "react";
import {
  Check,
  ChevronRight,
  CircleDollarSign,
  ClipboardCopy,
  Crosshair,
  Plus,
  Rocket,
  Sparkles,
  Star,
  TriangleAlert,
} from "lucide-react";
import {
  ALLEGRO,
  KNOWLEDGE,
  STAGES,
  VISUAL_QA_CHECKS,
  kindLabel,
  lifecycleLabel,
  type ProjectStatus,
} from "@/lib/keyforce-data";
import { SERVICES, formatIlsPlain, sellPrice } from "@/lib/pricing-data";
import { useStore } from "@/lib/store";
import { Badge, Button, Card, Input, Progress, SectionTitle, StatCard, Textarea } from "./ui";
import { cn } from "@/lib/utils";

const CreditChart = lazy(() =>
  import("./credit-chart").then((m) => ({ default: m.CreditChart })),
);
import { toast } from "sonner";

const statusTone: Record<
  ProjectStatus,
  "neutral" | "accent" | "success" | "warn" | "info"
> = {
  idea: "neutral",
  in_progress: "info",
  review: "warn",
  live: "success",
  paused: "neutral",
};

const statusLabel: Record<ProjectStatus, string> = {
  idea: "Идея",
  in_progress: "В работе",
  review: "Ревью",
  live: "Live",
  paused: "Пауза",
};

function copyText(text: string, ok = "Скопировано") {
  void navigator.clipboard.writeText(text).then(() => toast.success(ok));
}

export function DashboardView() {
  const projects = useStore((s) => s.projects);
  const tasks = useStore((s) => s.tasks);
  const credits = useStore((s) => s.credits);
  const creditBudget = useStore((s) => s.creditBudget);
  const setNav = useStore((s) => s.setNav);
  const qaDone = useStore((s) => s.qaDone);
  const used = useMemo(
    () => credits.reduce((sum, c) => sum + c.cost, 0),
    [credits],
  );
  const left = Math.max(0, creditBudget - used);
  const primary = useMemo(
    () => projects.find((p) => p.isPrimary),
    [projects],
  );

  const active = projects.filter((p) => p.lifecycle === "active");
  const openTasks = tasks.filter((t) => !t.done).length;
  const qaPct = Math.round(
    (Object.values(qaDone).filter(Boolean).length / VISUAL_QA_CHECKS.length) *
      100,
  );
  const burnPct = Math.round((used / creditBudget) * 100);

  const chartData = useMemo(() => {
    const byDay: Record<string, number> = {};
    [...credits].reverse().forEach((c) => {
      byDay[c.at] = (byDay[c.at] ?? 0) + c.cost;
    });
    let acc = 0;
    return Object.entries(byDay).map(([day, cost]) => {
      acc += cost;
      return { day: day.slice(5), cost, cumulative: acc };
    });
  }, [credits]);

  const samplePricing = SERVICES.slice(0, 3).map((s) => ({
    name: s.nameRu,
    sell: sellPrice(s.cost),
    mid: s.marketMid,
  }));

  return (
    <div className="fade-in space-y-7">
      <SectionTitle
        eyebrow="KeyForce OS"
        title="Command center"
        subtitle="One Primary Bet. Transparent IL pricing (market × 1.25). Scoped Kimi packs. Ship discipline."
        action={
          <>
            <Button variant="secondary" onClick={() => setNav("mission")}>
              <Crosshair className="size-4" />
              Mission
            </Button>
            <Button onClick={() => setNav("pipeline")}>
              <Rocket className="size-4" />
              Pipeline
            </Button>
          </>
        }
      />

      <div className="ops-primary-banner">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium tracking-[-0.01em] text-accent">
              <Star className="size-3.5" />
              Primary bet
            </div>
            <p className="mt-1.5 truncate text-lg font-semibold tracking-[-0.03em]">
              {primary
                ? `${primary.code} · ${primary.name}`
                : "Not set — open Mission"}
            </p>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-fg-muted">
              {primary?.northStar ?? "Define the north star in Mission control"}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                if (!primary) {
                  setNav("mission");
                  return;
                }
                void navigator.clipboard
                  .writeText(primary.kimiBrief)
                  .then(() => toast.success("Primary brief → clipboard"));
              }}
            >
              <ClipboardCopy className="size-4" />
              Copy Kimi brief
            </Button>
            <Button variant="ghost" onClick={() => setNav("design")}>
              Design Lab
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Allegro credits left"
          value={`${left}`}
          sub={`Burn ${burnPct}% of budget`}
          footer={
            <Progress
              className="mt-3"
              value={burnPct}
              tone={
                burnPct > 80 ? "danger" : burnPct > 55 ? "warn" : "success"
              }
            />
          }
        />
        <StatCard
          label="Active workstreams"
          value={String(active.length)}
          sub={`${projects.filter((p) => p.lifecycle === "archived").length} archived`}
        />
        <StatCard
          label="Open tasks"
          value={String(openTasks)}
          sub="Scoped by project"
        />
        <StatCard
          label="Visual QA"
          value={`${qaPct}%`}
          sub="Pre-launch gate"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-medium">Credit burn</h3>
            <Badge tone="accent">Allegro</Badge>
          </div>
          <div className="h-56 w-full">
            <Suspense
            fallback={
              <div className="flex h-56 items-center justify-center text-xs text-fg-subtle">
                Chart…
              </div>
            }
          >
            <CreditChart data={chartData} />
          </Suspense>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="font-medium">IL pricing snapshot</h3>
          <p className="mt-1 text-xs text-fg-muted">cost × 1.25</p>
          <div className="mt-3 space-y-2">
            {samplePricing.map((p) => (
              <div
                key={p.name}
                className="flex items-center justify-between rounded-[var(--radius-md)] border border-border bg-bg px-3 py-2"
              >
                <span className="truncate text-xs text-fg-muted">{p.name}</span>
                <span className="tabular text-sm font-medium text-accent">
                  {formatIlsPlain(p.sell)}
                </span>
              </div>
            ))}
          </div>
          <Button
            variant="secondary"
            className="mt-4 w-full"
            onClick={() => setNav("pricing")}
          >
            <CircleDollarSign className="size-4" />
            Pricing
          </Button>
        </Card>
      </div>

      <Card>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-medium">Active only</h3>
          <Button variant="ghost" size="sm" onClick={() => setNav("mission")}>
            Mission
            <ChevronRight className="size-4" />
          </Button>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {active.map((p) => (
            <div
              key={p.id}
              className="rounded-[var(--radius-lg)] border border-border bg-bg p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] text-fg-subtle">{p.code}</p>
                  <p className="font-medium">
                    {p.isPrimary ? "★ " : ""}
                    {p.name}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-fg-muted">
                    {p.northStar || p.description}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  {p.isPrimary ? <Badge tone="accent">PRIMARY</Badge> : null}
                  <Badge tone={statusTone[p.status]}>
                    {statusLabel[p.status]}
                  </Badge>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <Badge>{kindLabel[p.kind]}</Badge>
                <Badge>{lifecycleLabel[p.lifecycle]}</Badge>
                <Badge>v{p.version}</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function PipelineView() {
  const projects = useStore((s) => s.projects);
  const selectedId = useStore((s) => s.selectedProjectId);
  const setSelected = useStore((s) => s.setSelectedProject);
  const updateStage = useStore((s) => s.updateProjectStage);
  const updateStatus = useStore((s) => s.updateProjectStatus);
  const stageIndex = useStore((s) => s.stageIndex);
  const setNav = useStore((s) => s.setNav);
  const primary = useMemo(
    () => projects.find((p) => p.isPrimary),
    [projects],
  );

  const active = projects.filter((p) => p.lifecycle === "active");
  const project =
    active.find((p) => p.id === selectedId) ??
    primary ??
    active[0] ??
    projects[0];

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        title="Пайплайн Primary"
        subtitle="Только Active workstreams. Новые/архив — в Mission. Stages двигают один выбранный проект."
        action={
          <Button variant="secondary" onClick={() => setNav("mission")}>
            <Crosshair className="size-4" />
            Mission Control
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card className="space-y-2 p-3">
          <p className="px-1 text-xs font-medium tracking-[-0.01em] text-fg-subtle">
            Active
          </p>
          {active.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p.id)}
              className={cn(
                "w-full rounded-[var(--radius-md)] border px-3 py-3 text-left transition",
                p.id === project?.id
                  ? "border-accent/40 bg-accent-dim/40"
                  : "border-transparent bg-bg hover:border-border",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-fg-subtle">
                  {p.code}
                </span>
                {p.isPrimary ? <Badge tone="accent">P</Badge> : null}
              </div>
              <span className="mt-1 block text-sm font-medium">{p.name}</span>
              <p className="mt-0.5 text-xs text-fg-subtle">
                {STAGES.find((s) => s.id === p.stage)?.titleRu}
              </p>
            </button>
          ))}
        </Card>

        {project ? (
          <Card>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-xs text-fg-subtle">{project.code}</p>
                <h3 className="text-xl font-semibold tracking-tight">
                  {project.isPrimary ? "★ " : ""}
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-fg-muted">
                  {project.northStar || project.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    "idea",
                    "in_progress",
                    "review",
                    "live",
                    "paused",
                  ] as ProjectStatus[]
                ).map((st) => (
                  <Button
                    key={st}
                    size="sm"
                    variant={project.status === st ? "primary" : "secondary"}
                    onClick={() => updateStatus(project.id, st)}
                  >
                    {statusLabel[st]}
                  </Button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  copyText(project.kimiBrief, "Scoped brief скопирован")
                }
              >
                <ClipboardCopy className="size-4" />
                Copy Kimi brief
              </Button>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-xs font-medium tracking-[-0.01em] text-fg-subtle">
                Stages
              </p>
              <ol className="space-y-2">
                {STAGES.map((stage, i) => {
                  const current = stageIndex(project.stage);
                  const done = i < current;
                  const activeStep = i === current;
                  return (
                    <li key={stage.id}>
                      <button
                        type="button"
                        onClick={() => updateStage(project.id, stage.id)}
                        className={cn(
                          "flex w-full items-start gap-3 rounded-[var(--radius-lg)] border p-3 text-left transition",
                          activeStep && "border-accent/50 bg-accent-dim/30",
                          done && !activeStep && "border-border bg-bg",
                          !done && !activeStep && "border-border/60 bg-bg/50",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular",
                            activeStep && "bg-accent text-primary-fg",
                            done && !activeStep && "bg-success/20 text-success",
                            !done &&
                              !activeStep &&
                              "bg-bg-subtle text-fg-subtle",
                          )}
                        >
                          {done ? <Check className="size-3.5" /> : i + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="font-medium">{stage.titleRu}</span>
                          <span className="mt-0.5 block text-xs text-fg-muted">
                            {stage.desc}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {project.dod.length ? (
              <div className="mt-6 rounded-[var(--radius-lg)] border border-border bg-bg p-4">
                <p className="text-xs font-medium tracking-[-0.01em] text-fg-subtle">
                  Definition of Done
                </p>
                <ul className="mt-2 space-y-1 text-sm text-fg-muted">
                  {project.dod.map((d) => (
                    <li key={d}>· {d}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </Card>
        ) : null}
      </div>
    </div>
  );
}

export function KimiView() {
  const budget = useStore((s) => s.creditBudget);
  const credits = useStore((s) => s.credits);
  const projects = useStore((s) => s.projects);
  const addCredit = useStore((s) => s.addCredit);
  const used = useMemo(
    () => credits.reduce((sum, c) => sum + c.cost, 0),
    [credits],
  );
  const left = Math.max(0, budget - used);
  const primary = useMemo(
    () => projects.find((p) => p.isPrimary),
    [projects],
  );
  const [label, setLabel] = useState("");
  const [cost, setCost] = useState("3");
  const [kind, setKind] = useState<
    "agent" | "swarm" | "code" | "claw" | "research"
  >("agent");

  const burn = Math.round((used / budget) * 100);
  const codeOf = (id?: string | null) =>
    projects.find((p) => p.id === id)?.code ?? "—";

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        title="Kimi Ops · Allegro"
        subtitle="Жги кредиты только на Primary / billable. Всегда scoped brief."
        action={
          primary ? (
            <Button
              variant="secondary"
              onClick={() =>
                copyText(primary.kimiBrief, "Primary brief скопирован")
              }
            >
              <ClipboardCopy className="size-4" />
              Primary brief
            </Button>
          ) : null
        }
      />

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {[
          ["План", ALLEGRO.plan],
          ["Agent credits", String(ALLEGRO.agentCredits)],
          ["Concurrent", String(ALLEGRO.concurrentAgents)],
          ["Swarm uses", String(ALLEGRO.swarmUses)],
          ["Kimi Code", `${ALLEGRO.codeMultiplier}×`],
          ["K3 context", ALLEGRO.context],
        ].map(([k, v]) => (
          <Card key={k} className="p-4">
            <p className="text-xs text-fg-subtle">{k}</p>
            <p className="mt-1 text-2xl font-semibold tabular">{v}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="font-medium">Баланс</h3>
          <p className="mt-2 text-4xl font-semibold tabular tracking-tight">
            {left}
            <span className="text-lg font-normal text-fg-subtle">
              {" "}
              / {budget}
            </span>
          </p>
          <Progress
            className="mt-4"
            value={burn}
            tone={burn > 80 ? "danger" : burn > 55 ? "warn" : "accent"}
          />
          <div className="mt-5 space-y-2">
            <Input
              placeholder="Что сожгло кредиты"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
            <div className="flex flex-wrap gap-2">
              {(["agent", "swarm", "code", "claw", "research"] as const).map(
                (k) => (
                  <Button
                    key={k}
                    size="sm"
                    variant={kind === k ? "primary" : "secondary"}
                    onClick={() => setKind(k)}
                  >
                    {k}
                  </Button>
                ),
              )}
            </div>
            <div className="flex gap-2">
              <Input
                type="number"
                min={1}
                className="w-24"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
              />
              <Button
                className="flex-1"
                onClick={() => {
                  const n = Number(cost);
                  if (!label.trim() || !n || n < 1) {
                    toast.error("Заполни label и cost");
                    return;
                  }
                  addCredit(label, kind, n);
                  setLabel("");
                  toast.success("Запись добавлена");
                }}
              >
                Записать (→ selected project)
              </Button>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="font-medium">Eng rules для Kimi</h3>
          <ul className="mt-3 space-y-2 text-sm text-fg-muted">
            <li>1. Copy Primary kimiBrief — ничего лишнего</li>
            <li>2. Outcome + usable + deploy, не «сделай сайт»</li>
            <li>3. Не interrupt Agent; async 5–20+ мин</li>
            <li>4. Concurrent max 4: UI / logic / i18n / QA</li>
            <li>5. Archived projects — never in prompt</li>
            <li>6. Export IP локально после major ship</li>
          </ul>
          <div className="mt-4 rounded-[var(--radius-md)] border border-warn/30 bg-warn/10 p-3 text-sm text-warn">
            <div className="flex gap-2">
              <TriangleAlert className="mt-0.5 size-4 shrink-0" />
              <p>Data sovereignty: не secrets, не чужой IP в промпты.</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="mb-3 font-medium">Журнал (с project code)</h3>
        <div className="divide-y divide-border">
          {credits.map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between gap-3 py-3 text-sm"
            >
              <div className="min-w-0">
                <p className="truncate font-medium">{c.label}</p>
                <p className="text-xs text-fg-subtle">
                  {c.at} · {c.kind} · {codeOf(c.projectId)}
                </p>
              </div>
              <Badge tone="warn">−{c.cost}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function PromptsView() {
  const prompts = useStore((s) => s.prompts);
  const addPrompt = useStore((s) => s.addPrompt);
  const projectsForPrimary = useStore((s) => s.projects);
  const primary = useMemo(
    () => projectsForPrimary.find((p) => p.isPrimary),
    [projectsForPrimary],
  );
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState("Custom");
  const [filter, setFilter] = useState("All");

  const cats = ["All", ...Array.from(new Set(prompts.map((p) => p.category)))];
  const list =
    filter === "All" ? prompts : prompts.filter((p) => p.category === filter);

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        title="Prompt Vault"
        subtitle="Сначала Primary brief, потом template. Scope > cleverness."
        action={
          primary ? (
            <Button
              variant="secondary"
              onClick={() =>
                copyText(primary.kimiBrief, "Primary brief скопирован")
              }
            >
              Primary brief
            </Button>
          ) : null
        }
      />

      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <Button
            key={c}
            size="sm"
            variant={filter === c ? "primary" : "secondary"}
            onClick={() => setFilter(c)}
          >
            {c}
          </Button>
        ))}
      </div>

      <div className="grid gap-3">
        {list.map((p) => (
          <Card key={p.id} className="p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-medium">{p.title}</h3>
                  <Badge tone="accent">{p.category}</Badge>
                </div>
                <p className="mt-1 text-xs text-fg-subtle">
                  {p.source} · {p.tags.join(" · ")}
                </p>
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => copyText(p.body, "Промпт скопирован")}
              >
                <ClipboardCopy className="size-4" />
                Copy
              </Button>
            </div>
            <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-[var(--radius-md)] border border-border bg-bg p-3 font-mono text-xs leading-relaxed text-fg-muted">
              {p.body}
            </pre>
          </Card>
        ))}
      </div>

      <Card>
        <h3 className="font-medium">Добавить промпт</h3>
        <div className="mt-3 grid gap-2">
          <Input
            placeholder="Название"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            placeholder="Категория"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <Textarea
            placeholder="Текст"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          <Button
            onClick={() => {
              if (!body.trim()) {
                toast.error("Нужен текст");
                return;
              }
              addPrompt(title, body, category);
              setTitle("");
              setBody("");
              toast.success("Сохранено");
            }}
          >
            <Plus className="size-4" />
            Save
          </Button>
        </div>
      </Card>
    </div>
  );
}

export function QaView() {
  const qaDone = useStore((s) => s.qaDone);
  const toggleQa = useStore((s) => s.toggleQa);
  const done = Object.values(qaDone).filter(Boolean).length;
  const pct = Math.round((done / VISUAL_QA_CHECKS.length) * 100);
  const groups = Array.from(new Set(VISUAL_QA_CHECKS.map((c) => c.group)));

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        title="Visual QA"
        subtitle="Gate перед ship Primary. Scope check обязателен."
      />
      <Card>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs text-fg-subtle">Готовность</p>
            <p className="text-3xl font-semibold tabular">{pct}%</p>
          </div>
          <p className="text-sm text-fg-muted">
            {done} / {VISUAL_QA_CHECKS.length}
          </p>
        </div>
        <Progress
          className="mt-3"
          value={pct}
          tone={pct === 100 ? "success" : "accent"}
        />
      </Card>
      {groups.map((g) => (
        <Card key={g}>
          <h3 className="mb-3 text-sm font-medium text-fg-muted">{g}</h3>
          <ul className="space-y-2">
            {VISUAL_QA_CHECKS.filter((c) => c.group === g).map((c) => {
              const on = !!qaDone[c.id];
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => toggleQa(c.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-[var(--radius-md)] border px-3 py-3 text-left transition",
                      on
                        ? "border-success/30 bg-success/10"
                        : "border-border bg-bg hover:border-border-strong",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center rounded-full border",
                        on
                          ? "border-success bg-success text-primary-fg"
                          : "border-border-strong",
                      )}
                    >
                      {on ? <Check className="size-3.5" /> : null}
                    </span>
                    <span className="text-sm">{c.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>
      ))}
    </div>
  );
}

export function TasksView() {
  const tasks = useStore((s) => s.tasks);
  const projects = useStore((s) => s.projects);
  const selectedId = useStore((s) => s.selectedProjectId);
  const setSelected = useStore((s) => s.setSelectedProject);
  const toggleTask = useStore((s) => s.toggleTask);
  const addTask = useStore((s) => s.addTask);
  const primary = useMemo(
    () => projects.find((p) => p.isPrimary),
    [projects],
  );
  const [title, setTitle] = useState("");
  const [scope, setScope] = useState<"selected" | "all">("selected");

  const active = projects.filter((p) => p.lifecycle === "active");
  const list =
    scope === "all"
      ? tasks
      : tasks.filter((t) => t.projectId === selectedId);

  const open = list.filter((t) => !t.done);
  const done = list.filter((t) => t.done);
  const code = (id: string | null) =>
    projects.find((p) => p.id === id)?.code ?? "GLOBAL";

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        title="Tasks"
        subtitle="По умолчанию — задачи selected project. Не смешивай Primary с archive."
      />

      <div className="flex flex-wrap gap-2">
        {active.map((p) => (
          <Button
            key={p.id}
            size="sm"
            variant={selectedId === p.id ? "primary" : "secondary"}
            onClick={() => setSelected(p.id)}
          >
            {p.isPrimary ? "★ " : ""}
            {p.code}
          </Button>
        ))}
        <Button
          size="sm"
          variant={scope === "all" ? "primary" : "ghost"}
          onClick={() => setScope(scope === "all" ? "selected" : "all")}
        >
          {scope === "all" ? "All tasks" : "Selected only"}
        </Button>
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            placeholder={`Задача для ${projects.find((p) => p.id === selectedId)?.code ?? primary?.code ?? "…"}`}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && title.trim()) {
                addTask(title);
                setTitle("");
              }
            }}
          />
          <Button
            onClick={() => {
              if (!title.trim()) return;
              addTask(title);
              setTitle("");
              toast.success("Добавлено");
            }}
          >
            <Plus className="size-4" />
            Add
          </Button>
        </div>
      </Card>

      {[
        ["Open", open],
        ["Done", done],
      ].map(([label, items]) => (
        <Card key={label as string}>
          <h3 className="mb-3 font-medium">{label as string}</h3>
          <ul className="space-y-2">
            {(items as typeof tasks).map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => toggleTask(t.id)}
                  className="flex w-full items-start gap-3 rounded-[var(--radius-md)] border border-border bg-bg px-3 py-3 text-left hover:border-border-strong"
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border",
                      t.done
                        ? "border-success bg-success text-primary-fg"
                        : "border-border-strong",
                    )}
                  >
                    {t.done ? <Check className="size-3" /> : null}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "text-sm",
                        t.done && "text-fg-subtle line-through",
                      )}
                    >
                      {t.title}
                    </span>
                    <span className="mt-1 flex flex-wrap gap-1.5">
                      <Badge>{code(t.projectId)}</Badge>
                      <Badge>{t.section}</Badge>
                      <Badge
                        tone={
                          t.priority === "high"
                            ? "danger"
                            : t.priority === "medium"
                              ? "warn"
                              : "neutral"
                        }
                      >
                        {t.priority}
                      </Badge>
                    </span>
                  </span>
                </button>
              </li>
            ))}
            {(items as typeof tasks).length === 0 ? (
              <p className="text-sm text-fg-subtle">Пусто</p>
            ) : null}
          </ul>
        </Card>
      ))}
    </div>
  );
}

export function KnowledgeView() {
  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        title="Knowledge"
        subtitle="KeyForce · Kimi · eng discipline · market"
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="mb-2 flex items-center gap-2">
            <Sparkles className="size-4 text-accent" />
            <h3 className="font-medium">KeyForce</h3>
          </div>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-xs text-fg-subtle">Статус</dt>
              <dd className="mt-1 text-fg-muted">{KNOWLEDGE.keyforce.status}</dd>
            </div>
            <div>
              <dt className="text-xs text-fg-subtle">Ближайший</dt>
              <dd className="mt-1 text-fg-muted">{KNOWLEDGE.keyforce.nearest}</dd>
            </div>
            <div>
              <dt className="text-xs text-fg-subtle">Позиционирование</dt>
              <dd className="mt-1 text-fg-muted">
                {KNOWLEDGE.keyforce.positioning}
              </dd>
            </div>
          </dl>
        </Card>
        <Card>
          <h3 className="font-medium">Риски</h3>
          <ul className="mt-3 space-y-2">
            {KNOWLEDGE.keyforce.risks.map((r) => (
              <li
                key={r}
                className="flex gap-2 rounded-[var(--radius-md)] border border-border bg-bg p-3 text-sm text-fg-muted"
              >
                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-warn" />
                {r}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h3 className="font-medium">Pipeline 0→Live</h3>
          <ol className="mt-3 space-y-2">
            {KNOWLEDGE.websitePipeline.map((line, i) => (
              <li key={line} className="flex gap-3 text-sm">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-bg-subtle text-xs tabular text-fg-muted">
                  {i + 1}
                </span>
                <span className="text-fg-muted">{line}</span>
              </li>
            ))}
          </ol>
        </Card>
        <Card>
          <h3 className="font-medium">Best Kimi cases</h3>
          <ul className="mt-3 space-y-2 text-sm text-fg-muted">
            {KNOWLEDGE.bestCases.map((c) => (
              <li
                key={c}
                className="rounded-[var(--radius-md)] border border-border bg-bg p-3"
              >
                {c}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
