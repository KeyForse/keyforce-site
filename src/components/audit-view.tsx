import { useState } from "react";
import {
  Check,
  ClipboardCopy,
  ExternalLink,
  ShieldAlert,
  TriangleAlert,
} from "lucide-react";
import { toast } from "sonner";
import { PROD_AUDIT } from "@/lib/audit-data";
import { useStore } from "@/lib/store";
import { Badge, Button, Card, SectionTitle } from "./ui";
import { cn } from "@/lib/utils";
import { CLUSTER_DOCS } from "@/lib/kimi-cluster";

const severityTone = {
  P0: "danger" as const,
  P1: "warn" as const,
  P2: "info" as const,
  OK: "success" as const,
};

export function AuditView() {
  const setNav = useStore((s) => s.setNav);
  const addDeploy = useStore((s) => s.addDeploy);
  const addDecision = useStore((s) => s.addDecision);
  const projects = useStore((s) => s.projects);
  const [copied, setCopied] = useState(false);

  const fixDoc =
    CLUSTER_DOCS.find((d) => d.id === "fix-audit")?.body ??
    `См. Kimi Cluster → Fix Prod Audit`;

  const primary = projects.find((p) => p.isPrimary);

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        title="Prod Audit · Kimi"
        subtitle={`${PROD_AUDIT.date} · ${PROD_AUDIT.product}`}
        action={
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => {
                void navigator.clipboard.writeText(fixDoc).then(() => {
                  setCopied(true);
                  toast.success("Fix-пакет скопирован → Kimi Agent");
                  window.setTimeout(() => setCopied(false), 2000);
                });
              }}
            >
              {copied ? (
                <Check className="size-4" />
              ) : (
                <ClipboardCopy className="size-4" />
              )}
              Copy FIX for Kimi
            </Button>
            <Button variant="secondary" onClick={() => setNav("deploy")}>
              Deploy
            </Button>
          </div>
        }
      />

      <Card className="border-danger/30 bg-danger/10 p-4">
        <div className="flex gap-3">
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-danger" />
          <div className="text-sm">
            <p className="font-medium text-fg">
              P0 подтверждён: на проде краш + урезанный UI
            </p>
            <p className="mt-1 text-fg-muted">
              Console: <code className="text-danger">Tag is not defined</code> →
              после hero страница мертва. Full живёт на kimi.page (~5800px).
            </p>
          </div>
        </div>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        <Card className="p-4">
          <p className="text-xs tracking-[-0.01em] text-fg-subtle">
            Production (broken-thin)
          </p>
          <a
            href={PROD_AUDIT.productionUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-1 flex items-center gap-1 text-sm font-medium text-accent hover:underline"
          >
            {PROD_AUDIT.productionUrl}
            <ExternalLink className="size-3.5" />
          </a>
          <p className="mt-2 text-xs text-fg-muted">
            Vercel project:{" "}
            <code className="text-fg">{PROD_AUDIT.vercelProjectActual}</code>
          </p>
          <p className="mt-1 text-xs text-fg-subtle">
            ~1 screen · no nav · crash
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs tracking-[-0.01em] text-fg-subtle">
            Reference (full)
          </p>
          <a
            href={PROD_AUDIT.fullReferenceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-1 flex items-center gap-1 break-all text-sm font-medium text-accent hover:underline"
          >
            kimi.page full build
            <ExternalLink className="size-3.5" />
          </a>
          <p className="mt-2 text-xs text-fg-muted">
            Nav · HE/RU/EN · ₪350 · ~30m · B2B · ~5k px
          </p>
        </Card>
      </div>

      <div className="space-y-2">
        {PROD_AUDIT.findings.map((f) => (
          <Card
            key={f.id}
            className={cn(
              "p-4",
              f.severity === "P0" && "border-danger/25",
              f.severity === "OK" && "border-success/25",
            )}
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={severityTone[f.severity]}>{f.severity}</Badge>
              <h3 className="text-sm font-medium">{f.title}</h3>
            </div>
            <p className="mt-2 text-sm text-fg-muted">{f.detail}</p>
          </Card>
        ))}
      </div>

      <Card>
        <h3 className="font-medium">Нет на проде (есть на kimi.page)</h3>
        <ul className="mt-3 space-y-2">
          {PROD_AUDIT.missingOnProd.map((m) => (
            <li
              key={m}
              className="flex gap-2 rounded-[var(--radius-md)] border border-border bg-bg px-3 py-2 text-sm text-fg-muted"
            >
              <TriangleAlert className="mt-0.5 size-4 shrink-0 text-warn" />
              {m}
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h3 className="font-medium">Next actions</h3>
        <ol className="mt-3 list-decimal space-y-2 ps-5 text-sm text-fg-muted">
          {PROD_AUDIT.nextActions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={() => {
              addDeploy({
                code: "KF-CORE",
                vercelName: "keyforce-israel",
                url: PROD_AUDIT.productionUrl,
                env: "production",
                note: "AUDIT: thin/crash Tag is not defined — needs port from kimi.page",
              });
              addDeploy({
                code: "KF-CORE",
                vercelName: "kimi.page-ref",
                url: PROD_AUDIT.fullReferenceUrl,
                env: "preview",
                note: "FULL reference build — source of truth for port",
              });
              toast.success("URLs записаны в Deploy Registry");
              setNav("deploy");
            }}
          >
            Save URLs → Deploy Registry
          </Button>
          {primary ? (
            <Button
              variant="ghost"
              onClick={() => {
                addDecision(
                  primary.id,
                  "Prod audit 2026-07-31: keyforce-israel thin due to Tag crash; full on kimi.page; fix via PASTE-FIX-PROD-AUDIT; vercel name actual=keyforce-israel",
                );
                toast.success("Decision logged on Primary");
              }}
            >
              Log decision on Primary
            </Button>
          ) : null}
        </div>
      </Card>

      <Card className="p-4 text-xs text-fg-subtle">
        Контакты: {PROD_AUDIT.phone} · WA {PROD_AUDIT.whatsapp} · OS never
        touch: {PROD_AUDIT.vercelProjectOs}
      </Card>
    </div>
  );
}
