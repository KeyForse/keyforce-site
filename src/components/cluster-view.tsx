import { useMemo, useState } from "react";
import { Check, ClipboardCopy, Download, Layers3 } from "lucide-react";
import { toast } from "sonner";
import { CLUSTER_DOCS } from "@/lib/kimi-cluster";
import { useStore } from "@/lib/store";
import { Badge, Button, Card, SectionTitle } from "./ui";
import { cn } from "@/lib/utils";

const FILE_BY_ID: Record<string, string> = {
  "design-xai": "/kimi/PASTE-DESIGN-XAI.txt",
  "fix-audit": "/kimi/PASTE-FIX-PROD-AUDIT.txt",
  map: "/KEYFORCE-MAP.md",
  master: "/kimi/KEYFORCE-KIMI-CLUSTER.md",
  "phase-a": "/kimi/PASTE-PHASE-A.txt",
  "phase-b": "/kimi/PASTE-PHASE-B.txt",
  "phase-c": "/kimi/PASTE-PHASE-C.txt",
  deploy: "/kimi/PASTE-DEPLOY-VERCEL.txt",
  single: "/kimi/PASTE-SINGLE-SHOT.txt",
  repair: "/kimi/PASTE-REPAIR.txt",
};

export function ClusterView() {
  const setNav = useStore((s) => s.setNav);
  const [activeId, setActiveId] = useState("design-xai");
  const [copied, setCopied] = useState<string | null>(null);

  const docs = useMemo(
    () => [...CLUSTER_DOCS].sort((a, b) => a.order - b.order),
    [],
  );

  const doc = useMemo(
    () => docs.find((d) => d.id === activeId) ?? docs[0],
    [docs, activeId],
  );

  const copy = async (id: string, body: string) => {
    await navigator.clipboard.writeText(body);
    setCopied(id);
    toast.success("Скопировано — Kimi Agent");
    window.setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        title="Kimi Cluster"
        subtitle="Сейчас: Design xAI + Fix P0. Deploy → keyforce-israel only."
        action={
          <Button variant="secondary" onClick={() => setNav("design")}>
            Design Lab
          </Button>
        }
      />

      <Card className="border-accent/30 bg-accent-dim/20 p-4">
        <div className="flex items-start gap-3">
          <Layers3 className="mt-0.5 size-5 shrink-0 text-accent" />
          <div className="space-y-1 text-sm text-fg-muted">
            <p className="font-medium text-fg">Рекомендуемый порядок</p>
            <p>1. Design xAI pack (токены + grammar UI)</p>
            <p>2. Fix Prod Audit (Tag + full port)</p>
            <p>3. Deploy contract (keyforce-israel)</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card className="space-y-2 p-3">
          {docs.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setActiveId(d.id)}
              className={cn(
                "w-full rounded-[var(--radius-md)] border px-3 py-3 text-left transition",
                d.id === activeId
                  ? "border-accent/40 bg-accent-dim/40"
                  : "border-transparent bg-bg hover:border-border",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">{d.titleRu}</span>
                <Badge
                  tone={
                    d.id === "design-xai"
                      ? "accent"
                      : d.id === "fix-audit"
                        ? "danger"
                        : "neutral"
                  }
                >
                  {d.title}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-fg-subtle">{d.when}</p>
            </button>
          ))}
        </Card>

        <Card>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                {doc.titleRu}
              </h3>
              <p className="mt-1 text-sm text-fg-muted">{doc.when}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => void copy(doc.id, doc.body)}>
                {copied === doc.id ? (
                  <Check className="size-4" />
                ) : (
                  <ClipboardCopy className="size-4" />
                )}
                Copy for Kimi
              </Button>
              <a
                href={FILE_BY_ID[doc.id] ?? "/KEYFORCE-MAP.md"}
                download
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-border bg-bg-elevated px-4 text-sm font-medium text-fg transition hover:border-border-strong"
              >
                <Download className="size-4" />
                Download
              </a>
            </div>
          </div>
          <pre className="mt-4 max-h-[min(70vh,720px)] overflow-auto whitespace-pre-wrap rounded-[var(--radius-lg)] border border-border bg-bg p-4 font-mono text-xs leading-relaxed text-fg-muted">
            {doc.body}
          </pre>
        </Card>
      </div>
    </div>
  );
}
