import { useMemo, useState } from "react";
import {
  Archive,
  Check,
  ClipboardCopy,
  ExternalLink,
  Rocket,
  TriangleAlert,
} from "lucide-react";
import { toast } from "sonner";
import {
  DEFAULT_DEPLOYS,
  DEPLOY_CHECKLIST,
  VERCEL_ARCHIVE_PATTERNS,
  VERCEL_CANONICAL,
  type DeployRecord,
} from "@/lib/deploy-data";
import { useStore } from "@/lib/store";
import { Badge, Button, Card, Input, SectionTitle, Textarea } from "./ui";
import { cn } from "@/lib/utils";

export function DeployView() {
  const deploys = useStore((s) => s.deploys);
  const addDeploy = useStore((s) => s.addDeploy);
  const removeDeploy = useStore((s) => s.removeDeploy);
  const checklist = useStore((s) => s.deployChecklist);
  const toggleDeployCheck = useStore((s) => s.toggleDeployCheck);

  const [code, setCode] = useState("KF-CORE");
  const [vercelName, setVercelName] = useState("keyforce-israel");
  const [url, setUrl] = useState("");
  const [note, setNote] = useState("");
  const [env, setEnv] = useState<"production" | "preview">("production");

  const done = useMemo(
    () => DEPLOY_CHECKLIST.filter((_, i) => checklist[i]).length,
    [checklist],
  );
  const pct = Math.round((done / DEPLOY_CHECKLIST.length) * 100);

  const pasteDeploy = `DEPLOY CONTRACT — Vercel (KeyForce)

PROJECT_CODE: KF-CORE
VERCEL_PROJECT_NAME: keyforce-israel
PRODUCTION: https://keyforce-israel.vercel.app/
FULL REF: https://dnkfxowh5u75u.kimi.page/
НЕ ТРОГАЙ: keyforce-os

Не создавай keyforce-core дубль / untitled / kimi-app.
P0: Tag is not defined — чинить, не новый project.
Нет API keys в VITE_*.
Отвечай на русском.`;

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        title="Deploy · Vercel order"
        subtitle="Только 2 живых: keyforce-os + keyforce-israel. Full ref = kimi.page."
        action={
          <Button
            variant="secondary"
            onClick={() => {
              void navigator.clipboard.writeText(pasteDeploy).then(() =>
                toast.success("Deploy contract скопирован"),
              );
            }}
          >
            <ClipboardCopy className="size-4" />
            Copy deploy contract
          </Button>
        }
      />

      <Card className="border-warn/30 bg-warn/10 p-4">
        <div className="flex gap-3">
          <TriangleAlert className="mt-0.5 size-5 shrink-0 text-warn" />
          <div className="text-sm text-fg-muted">
            <p className="font-medium text-fg">Факт после аудита</p>
            <ol className="mt-2 list-decimal space-y-1 ps-4">
              <li>
                Prod project ={" "}
                <code className="text-accent">keyforce-israel</code> (не
                keyforce-core)
              </li>
              <li>Thin prod из‑за JS crash Tag — не «другой сайт»</li>
              <li>Порт full с kimi.page → тот же Vercel project</li>
              <li>Archive random apps; не плодить дубли</li>
            </ol>
          </div>
        </div>
      </Card>

      <div className="grid gap-3 lg:grid-cols-2">
        {VERCEL_CANONICAL.map((slot) => (
          <Card key={slot.code} className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-xs text-accent">{slot.code}</p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight">
                  {slot.vercelName}
                </h3>
                <p className="mt-1 text-sm text-fg-muted">{slot.roleRu}</p>
              </div>
              <Badge tone="success">{slot.status}</Badge>
            </div>
            <dl className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between gap-2 border-b border-border pb-2">
                <dt className="text-fg-subtle">Kimi</dt>
                <dd className="font-medium">{slot.kimiAllowed}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-border pb-2">
                <dt className="text-fg-subtle">Build</dt>
                <dd className="font-mono">{slot.build}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-fg-subtle">Output</dt>
                <dd className="text-right text-[11px] tracking-[-0.01em]">{slot.output}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-fg-subtle">{slot.notes}</p>
          </Card>
        ))}
      </div>

      <Card>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <h3 className="font-medium">Cleanup checklist</h3>
            <p className="text-xs text-fg-subtle">{pct}% done</p>
          </div>
          <Rocket className="size-4 text-accent" />
        </div>
        <div className="mb-3 h-2 overflow-hidden rounded-full bg-bg-subtle">
          <div
            className="h-full rounded-full bg-accent transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
        <ul className="space-y-2">
          {DEPLOY_CHECKLIST.map((item, i) => {
            const on = !!checklist[i];
            return (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => toggleDeployCheck(i)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-[var(--radius-md)] border px-3 py-3 text-left text-sm transition",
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
                  {item}
                </button>
              </li>
            );
          })}
        </ul>
      </Card>

      <Card>
        <h3 className="font-medium">Deploy Registry</h3>
        <div className="mt-4 grid gap-2 md:grid-cols-2">
          <Input value={code} onChange={(e) => setCode(e.target.value)} />
          <Input
            value={vercelName}
            onChange={(e) => setVercelName(e.target.value)}
          />
          <Input
            placeholder="https://…"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="md:col-span-2"
          />
          <Textarea
            placeholder="Note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="min-h-20 md:col-span-2"
          />
          <div className="flex flex-wrap gap-2 md:col-span-2">
            {(["production", "preview"] as const).map((e) => (
              <Button
                key={e}
                size="sm"
                variant={env === e ? "primary" : "secondary"}
                onClick={() => setEnv(e)}
              >
                {e}
              </Button>
            ))}
            <Button
              onClick={() => {
                if (!url.trim() || !vercelName.trim()) {
                  toast.error("Нужны URL и vercel name");
                  return;
                }
                addDeploy({
                  code: code.trim() || "KF-?",
                  vercelName: vercelName.trim().toLowerCase(),
                  url: url.trim(),
                  env,
                  note: note.trim(),
                });
                setUrl("");
                setNote("");
                toast.success("Записано");
              }}
            >
              + Register URL
            </Button>
          </div>
        </div>

        <div className="mt-4 divide-y divide-border">
          {[...deploys].map((d: DeployRecord) => (
            <div
              key={d.id}
              className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="accent">{d.code}</Badge>
                  <span className="font-mono text-sm">{d.vercelName}</span>
                  <Badge tone={d.env === "production" ? "success" : "info"}>
                    {d.env}
                  </Badge>
                </div>
                <a
                  href={d.url.startsWith("http") ? d.url : undefined}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 flex items-center gap-1 truncate text-sm text-accent hover:underline"
                >
                  {d.url}
                  {d.url.startsWith("http") ? (
                    <ExternalLink className="size-3.5 shrink-0" />
                  ) : null}
                </a>
                {d.note ? (
                  <p className="mt-0.5 text-xs text-fg-subtle">{d.note}</p>
                ) : null}
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => removeDeploy(d.id)}
              >
                <Archive className="size-3.5" />
                Remove
              </Button>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-fg-subtle">
          Seed: {DEFAULT_DEPLOYS.length} records (prod + kimi ref + os)
        </p>
      </Card>

      <Card>
        <h3 className="font-medium">Archive name patterns</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {VERCEL_ARCHIVE_PATTERNS.map((p) => (
            <Badge key={p}>{p}*</Badge>
          ))}
        </div>
      </Card>
    </div>
  );
}
