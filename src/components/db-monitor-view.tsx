import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Database,
  Loader2,
  RefreshCw,
  Server,
} from "lucide-react";
import { getDbHealth, type DbHealth } from "@/lib/db-health";
import { Button } from "./ui";
import { cn } from "@/lib/utils";

const STATUS_UI: Record<
  DbHealth["status"],
  { label: string; tone: string; icon: typeof CheckCircle2 }
> = {
  healthy: {
    label: "Healthy",
    tone: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: CheckCircle2,
  },
  preview: {
    label: "Preview (PGLite)",
    tone: "text-sky-400 bg-sky-400/10 border-sky-400/20",
    icon: Server,
  },
  degraded: {
    label: "Degraded",
    tone: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    icon: AlertTriangle,
  },
  down: {
    label: "Down",
    tone: "text-red-400 bg-red-400/10 border-red-400/20",
    icon: AlertTriangle,
  },
};

export function DbMonitorView() {
  const [h, setH] = useState<DbHealth | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setErr(null);
    try {
      const data = await getDbHealth();
      setH(data);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Health check failed");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
    const id = window.setInterval(() => void load(), 30000);
    return () => window.clearInterval(id);
  }, [load]);

  const ui = h ? STATUS_UI[h.status] : null;
  const Icon = ui?.icon ?? Database;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-fg">Neon / DB monitoring</p>
          <p className="mt-0.5 text-xs text-fg-subtle">
            Ping · latency · leads · migrations · auto every 30s
          </p>
        </div>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => void load()}
          disabled={loading}
        >
          {loading ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <RefreshCw className="size-3.5" />
          )}
          Check now
        </Button>
      </div>

      {err ? (
        <p className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
          {err}
        </p>
      ) : null}

      {h ? (
        <>
          <div
            className={cn(
              "flex flex-wrap items-center gap-3 rounded-lg border px-4 py-3",
              ui?.tone,
            )}
          >
            <Icon className="size-5 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{ui?.label}</p>
              <p className="text-xs opacity-90">{h.statusDetail}</p>
            </div>
            <div className="text-end">
              <p className="text-lg font-semibold tabular-nums tracking-tight">
                {h.latencyMs}
                <span className="ms-0.5 text-xs font-medium opacity-70">ms</span>
              </p>
              <p className="text-[10px] uppercase tracking-wider opacity-70">
                latency
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Metric
              label="Backend"
              value={h.source === "neon" ? "Neon" : "PGLite"}
              sub={h.endpoint ?? "—"}
            />
            <Metric label="Host" value={h.host ?? "—"} sub="no secrets" />
            <Metric
              label="Leads"
              value={String(h.leads.total)}
              sub={`${h.leads.newCount} new`}
            />
            <Metric
              label="Checked"
              value={new Date(h.checkedAt).toLocaleTimeString()}
              sub={h.serverTime ? `db ${h.serverTime.slice(11, 19)}` : "—"}
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-lg border border-white/[0.07] bg-bg-elevated p-4">
              <p className="flex items-center gap-2 text-xs font-medium text-fg-subtle">
                <Activity className="size-3.5" />
                Migrations applied
              </p>
              {h.migrations.length ? (
                <ul className="mt-3 space-y-1.5">
                  {h.migrations.map((m) => (
                    <li
                      key={m}
                      className="font-mono text-xs text-fg-muted before:me-2 before:text-emerald-500/80 before:content-['✓']"
                    >
                      {m}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-xs text-fg-subtle">None recorded yet</p>
              )}
            </div>

            <div className="rounded-lg border border-white/[0.07] bg-bg-elevated p-4">
              <p className="flex items-center gap-2 text-xs font-medium text-fg-subtle">
                <Database className="size-3.5" />
                Public tables
              </p>
              {h.tables.length ? (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {h.tables.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-fg-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs text-fg-subtle">—</p>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-white/[0.07] bg-bg-elevated p-4">
            <p className="text-xs font-medium text-fg-subtle">Neon ops tips</p>
            <ul className="mt-3 space-y-2">
              {h.tips.map((tip) => (
                <li
                  key={tip}
                  className="text-sm leading-relaxed text-fg-muted before:me-2 before:text-white/25 before:content-['·']"
                >
                  {tip}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <a
                href="https://console.neon.tech"
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-white/10 px-2.5 py-1.5 text-fg-muted transition hover:border-white/20 hover:text-fg"
              >
                Neon Console →
              </a>
              <a
                href="https://console.neon.tech"
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-white/10 px-2.5 py-1.5 text-fg-muted transition hover:border-white/20 hover:text-fg"
              >
                Monitoring (connections / storage)
              </a>
            </div>
          </div>
        </>
      ) : loading ? (
        <div className="flex items-center gap-2 py-16 text-sm text-fg-subtle">
          <Loader2 className="size-4 animate-spin" />
          Checking database…
        </div>
      ) : null}
    </div>
  );
}

function Metric({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-lg border border-white/[0.07] bg-bg-elevated px-3.5 py-3">
      <p className="text-[10px] font-medium uppercase tracking-wider text-fg-subtle">
        {label}
      </p>
      <p className="mt-1 truncate text-sm font-semibold tracking-[-0.02em] text-fg">
        {value}
      </p>
      <p className="mt-0.5 truncate text-xs text-fg-subtle">{sub}</p>
    </div>
  );
}
