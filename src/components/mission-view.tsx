import { useEffect, useMemo, useState } from "react";
import {
  Archive,
  ClipboardCopy,
  Crosshair,
  GitBranch,
  PauseCircle,
  Shield,
  Star,
  TriangleAlert,
} from "lucide-react";
import { toast } from "sonner";
import {
  ENG_RULES,
  kindLabel,
  lifecycleLabel,
  type Lifecycle,
  type ProjectKind,
} from "@/lib/keyforce-data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Badge, Button, Card, Input, SectionTitle, Textarea } from "./ui";

export function MissionView() {
  const projects = useStore((s) => s.projects);
  const filter = useStore((s) => s.projectFilter);
  const setFilter = useStore((s) => s.setProjectFilter);
  const selectedId = useStore((s) => s.selectedProjectId);
  const setSelected = useStore((s) => s.setSelectedProject);
  const setPrimary = useStore((s) => s.setPrimary);
  const setLifecycle = useStore((s) => s.setLifecycle);
  const updateNorthStar = useStore((s) => s.updateNorthStar);
  const updateKimiBrief = useStore((s) => s.updateKimiBrief);
  const addDecision = useStore((s) => s.addDecision);
  const addChangelog = useStore((s) => s.addChangelog);
  const addProject = useStore((s) => s.addProject);

  const primary = useMemo(
    () => projects.find((p) => p.isPrimary),
    [projects],
  );

  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    if (filter === "active")
      return projects.filter((p) => p.lifecycle === "active");
    if (filter === "parked")
      return projects.filter((p) => p.lifecycle === "parked");
    return projects.filter((p) => p.lifecycle === "archived");
  }, [projects, filter]);

  const project =
    projects.find((p) => p.id === selectedId) ?? primary ?? projects[0];

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [kind, setKind] = useState<ProjectKind>("experiment");
  const [decision, setDecision] = useState("");
  const [change, setChange] = useState("");
  const [starDraft, setStarDraft] = useState("");
  const [briefDraft, setBriefDraft] = useState("");

  useEffect(() => {
    if (!project) return;
    setStarDraft(project.northStar);
    setBriefDraft(project.kimiBrief);
  }, [project?.id]);

  const counts = useMemo(
    () => ({
      active: projects.filter((p) => p.lifecycle === "active").length,
      parked: projects.filter((p) => p.lifecycle === "parked").length,
      archived: projects.filter((p) => p.lifecycle === "archived").length,
    }),
    [projects],
  );

  const applyLifecycle = (lc: Lifecycle) => {
    if (!project) return;
    setLifecycle(project.id, lc);
    toast.success(`Lifecycle → ${lc}`);
  };

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        title="Mission Control"
        subtitle="Один Primary Bet · Active / Park / Archive · scoped Kimi · DoD · decisions — eng discipline"
      />

      <Card className="border-accent/30 bg-accent-dim/25 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Star className="size-4 text-accent" />
              <p className="text-xs font-medium tracking-[-0.01em] text-accent">
                Primary Bet
              </p>
              {primary ? (
                <Badge tone="accent">{primary.code}</Badge>
              ) : (
                <Badge tone="danger">NOT SET</Badge>
              )}
            </div>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              {primary?.name ?? "Нет primary — назначь product"}
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-fg-muted">
              {primary?.northStar ||
                "Задай north star: одно предложение, зачем существует продукт."}
            </p>
            {primary ? (
              <p className="mt-2 text-xs text-fg-subtle">
                v{primary.version} · {kindLabel[primary.kind]} · stage{" "}
                {primary.stage} · {lifecycleLabel[primary.lifecycle]}
              </p>
            ) : null}
          </div>
          {primary ? (
            <Button
              variant="secondary"
              onClick={() => {
                setSelected(primary.id);
                void navigator.clipboard
                  .writeText(primary.kimiBrief)
                  .then(() => toast.success("Primary kimiBrief скопирован"));
              }}
            >
              <ClipboardCopy className="size-4" />
              Copy Kimi brief
            </Button>
          ) : null}
        </div>
      </Card>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {ENG_RULES.map((r) => (
          <Card key={r.title} className="p-4">
            <div className="flex items-start gap-2">
              <Shield className="mt-0.5 size-4 shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium">{r.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                  {r.body}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["active", `Active (${counts.active})`],
                ["parked", `Parked (${counts.parked})`],
                ["archived", `Archived (${counts.archived})`],
                ["all", `All (${projects.length})`],
              ] as const
            ).map(([id, label]) => (
              <Button
                key={id}
                size="sm"
                variant={filter === id ? "primary" : "secondary"}
                onClick={() => setFilter(id)}
              >
                {label}
              </Button>
            ))}
          </div>
          <div className="grid w-full gap-2 md:grid-cols-[1fr_1fr_auto] lg:max-w-3xl">
            <Input
              placeholder="Имя workstream"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              placeholder="Описание"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
            <div className="flex flex-wrap gap-1">
              {(
                ["experiment", "client", "product", "ops"] as ProjectKind[]
              ).map((k) => (
                <Button
                  key={k}
                  size="sm"
                  variant={kind === k ? "primary" : "ghost"}
                  onClick={() => setKind(k)}
                >
                  {k}
                </Button>
              ))}
              <Button
                size="sm"
                onClick={() => {
                  if (!name.trim()) {
                    toast.error("Имя обязательно");
                    return;
                  }
                  addProject({ name, description: desc, kind });
                  setName("");
                  setDesc("");
                  toast.success("Workstream создан в Active");
                }}
              >
                + New
              </Button>
            </div>
          </div>
        </div>
        <p className="mt-3 flex items-start gap-2 text-xs text-fg-subtle">
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0 text-warn" />
          Не плоди второй product. Experiment → Park. Старое → Archive. Кредиты
          — на Primary.
        </p>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        <Card className="max-h-[70vh] space-y-2 overflow-y-auto p-3">
          {filtered.length === 0 ? (
            <p className="p-3 text-sm text-fg-subtle">Пусто в этом фильтре</p>
          ) : (
            filtered.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelected(p.id)}
                className={cn(
                  "w-full rounded-[var(--radius-md)] border px-3 py-3 text-left transition",
                  p.id === project?.id
                    ? "border-accent/40 bg-accent-dim/40"
                    : "border-transparent bg-bg hover:border-border",
                  p.lifecycle === "archived" && "opacity-70",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] tracking-[-0.01em] text-fg-subtle">
                    {p.code}
                  </span>
                  {p.isPrimary ? (
                    <Badge tone="accent">PRIMARY</Badge>
                  ) : (
                    <Badge>{lifecycleLabel[p.lifecycle]}</Badge>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium">{p.name}</p>
                <p className="mt-0.5 text-xs text-fg-subtle">
                  {kindLabel[p.kind]} · v{p.version}
                </p>
              </button>
            ))
          )}
        </Card>

        {project ? (
          <div className="space-y-4">
            <Card>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-semibold tracking-tight">
                      {project.name}
                    </h3>
                    <Badge tone="info">{project.code}</Badge>
                    <Badge>{kindLabel[project.kind]}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-fg-muted">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant={project.isPrimary ? "primary" : "secondary"}
                    onClick={() => {
                      setPrimary(project.id);
                      toast.success("Primary Bet обновлён");
                    }}
                  >
                    <Crosshair className="size-3.5" />
                    Set Primary
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => applyLifecycle("parked")}
                  >
                    <PauseCircle className="size-3.5" />
                    Park
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => applyLifecycle("shipped")}
                  >
                    <GitBranch className="size-3.5" />
                    Ship
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => applyLifecycle("archived")}
                  >
                    <Archive className="size-3.5" />
                    Archive
                  </Button>
                  {project.lifecycle !== "active" ? (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => applyLifecycle("active")}
                    >
                      Reactivate
                    </Button>
                  ) : null}
                </div>
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <div>
                  <p className="text-xs font-medium tracking-[-0.01em] text-fg-subtle">
                    North star
                  </p>
                  <Textarea
                    className="mt-2 min-h-24"
                    value={starDraft}
                    onChange={(e) => setStarDraft(e.target.value)}
                  />
                  <Button
                    size="sm"
                    className="mt-2"
                    onClick={() => {
                      updateNorthStar(project.id, starDraft);
                      toast.success("North star saved");
                    }}
                  >
                    Save north star
                  </Button>
                </div>
                <div>
                  <p className="text-xs font-medium tracking-[-0.01em] text-fg-subtle">
                    Definition of Done
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {project.dod.map((item) => (
                      <li
                        key={item}
                        className="rounded-[var(--radius-sm)] border border-border bg-bg px-3 py-2 text-xs text-fg-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs font-medium tracking-[-0.01em] text-fg-subtle">
                    Constraints
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {project.constraints.map((item) => (
                      <li key={item} className="text-xs text-warn/90">
                        · {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h4 className="font-medium">Scoped Kimi brief</h4>
                  <p className="text-xs text-fg-muted">
                    Только этот проект. Копируй в Agent.
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    void navigator.clipboard
                      .writeText(briefDraft)
                      .then(() => toast.success("Brief скопирован"));
                  }}
                >
                  <ClipboardCopy className="size-4" />
                  Copy
                </Button>
              </div>
              <Textarea
                className="mt-3 min-h-40 font-mono text-xs"
                value={briefDraft}
                onChange={(e) => setBriefDraft(e.target.value)}
              />
              <Button
                size="sm"
                className="mt-2"
                onClick={() => {
                  updateKimiBrief(project.id, briefDraft);
                  toast.success("Kimi brief saved");
                }}
              >
                Save brief
              </Button>
            </Card>

            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <h4 className="font-medium">Decisions</h4>
                <div className="mt-3 flex gap-2">
                  <Input
                    placeholder="Почему…"
                    value={decision}
                    onChange={(e) => setDecision(e.target.value)}
                  />
                  <Button
                    size="sm"
                    onClick={() => {
                      if (!decision.trim()) return;
                      addDecision(project.id, decision);
                      setDecision("");
                    }}
                  >
                    Add
                  </Button>
                </div>
                <ul className="mt-3 max-h-48 space-y-2 overflow-y-auto">
                  {project.decisions.map((d) => (
                    <li
                      key={d.id}
                      className="rounded-[var(--radius-sm)] border border-border bg-bg p-2 text-xs"
                    >
                      <span className="text-fg-subtle">{d.at}</span>
                      <p className="mt-0.5 text-fg-muted">{d.text}</p>
                    </li>
                  ))}
                </ul>
              </Card>
              <Card>
                <h4 className="font-medium">Changelog</h4>
                <div className="mt-3 flex gap-2">
                  <Input
                    placeholder="Что поставили…"
                    value={change}
                    onChange={(e) => setChange(e.target.value)}
                  />
                  <Button
                    size="sm"
                    onClick={() => {
                      if (!change.trim()) return;
                      addChangelog(project.id, change);
                      setChange("");
                    }}
                  >
                    Add
                  </Button>
                </div>
                <ul className="mt-3 max-h-48 space-y-2 overflow-y-auto">
                  {project.changelog.map((d) => (
                    <li
                      key={d.id}
                      className="rounded-[var(--radius-sm)] border border-border bg-bg p-2 text-xs"
                    >
                      <span className="text-fg-subtle">{d.at}</span>
                      <p className="mt-0.5 text-fg-muted">{d.text}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
