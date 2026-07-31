import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Inbox,
  Loader2,
  Phone,
  RefreshCw,
  Download,
} from "lucide-react";
import {
  listLeads,
  updateLeadStatus,
  type Lead,
  type LeadStatus,
} from "@/lib/leads";
import { Button } from "./ui";
import { cn } from "@/lib/utils";

const STATUS: { id: LeadStatus; label: string }[] = [
  { id: "new", label: "New" },
  { id: "called", label: "Called" },
  { id: "done", label: "Done" },
  { id: "spam", label: "Spam" },
];

function fmtWhen(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function LeadsView() {
  const [rows, setRows] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [filter, setFilter] = useState<LeadStatus | "all">("all");

  const load = useCallback(async () => {
    setLoading(true);
    setErr(null);
    try {
      const data = await listLeads();
      setRows(data);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Load failed");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
    const id = window.setInterval(() => void load(), 20000);
    return () => window.clearInterval(id);
  }, [load]);

  // Free browser ping when new leads appear while tab is open
  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (Notification.permission === "default") {
      void Notification.permission;
    }
  }, []);

  const prevNew = useRef(0);
  useEffect(() => {
    const n = rows.filter((r) => r.status === "new").length;
    if (
      prevNew.current > 0 &&
      n > prevNew.current &&
      typeof Notification !== "undefined" &&
      Notification.permission === "granted"
    ) {
      try {
        new Notification("KeyForce · new lead", {
          body: "Open /ops → Leads",
          tag: "kf-lead",
        });
      } catch {
        /* ignore */
      }
    }
    prevNew.current = n;
  }, [rows]);

  const filtered = useMemo(() => {
    if (filter === "all") return rows;
    return rows.filter((r) => r.status === filter);
  }, [rows, filter]);

  const newCount = rows.filter((r) => r.status === "new").length;

  async function setStatus(id: string, status: LeadStatus) {
    try {
      await updateLeadStatus({ data: { id, status } });
      setRows((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r)),
      );
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Update failed");
    }
  }

  function exportCsv() {
    const header = [
      "created_at",
      "name",
      "phone",
      "message",
      "service_id",
      "lang",
      "source",
      "status",
    ];
    const lines = [
      header.join(","),
      ...filtered.map((r) =>
        [
          r.createdAt,
          r.name ?? "",
          r.phone,
          (r.message ?? "").replace(/"/g, '""'),
          r.serviceId ?? "",
          r.lang,
          r.source,
          r.status,
        ]
          .map((c) => `"${String(c)}"`)
          .join(","),
      ),
    ];
    const blob = new Blob([lines.join("\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `keyforce-leads-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-fg">
            Обращения с сайта
            {newCount > 0 ? (
              <span className="ms-2 rounded-md bg-accent/15 px-1.5 py-0.5 text-xs text-accent">
                {newCount} new
              </span>
            ) : null}
          </p>
          <p className="mt-0.5 text-xs text-fg-subtle">
            Автосохранение из формы «Перезвоните» · до 200 последних
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              if (typeof Notification !== "undefined" && Notification.permission !== "granted") {
                void Notification.requestPermission();
              }
              void load();
            }}
          >
            <RefreshCw className="size-3.5" />
            Refresh
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={exportCsv}
            disabled={!filtered.length}
          >
            <Download className="size-3.5" />
            CSV
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={cn(
            "rounded-md px-2.5 py-1 text-xs font-medium",
            filter === "all"
              ? "bg-white/10 text-fg"
              : "text-fg-subtle hover:text-fg",
          )}
        >
          All ({rows.length})
        </button>
        {STATUS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setFilter(s.id)}
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-medium",
              filter === s.id
                ? "bg-white/10 text-fg"
                : "text-fg-subtle hover:text-fg",
            )}
          >
            {s.label} ({rows.filter((r) => r.status === s.id).length})
          </button>
        ))}
      </div>

      {err ? (
        <p className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
          {err}
        </p>
      ) : null}

      {loading ? (
        <div className="flex items-center gap-2 py-12 text-sm text-fg-subtle">
          <Loader2 className="size-4 animate-spin" />
          Loading…
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-white/[0.06] py-16 text-center">
          <Inbox className="size-8 text-fg-subtle" />
          <p className="text-sm text-fg-muted">Пока пусто</p>
          <p className="max-w-xs text-xs text-fg-subtle">
            Когда клиент отправит форму на сайте — строка появится здесь
            автоматически.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-white/[0.07]">
          <table className="w-full min-w-[720px] text-start text-sm">
            <thead className="border-b border-white/[0.06] bg-white/[0.02] text-xs text-fg-subtle">
              <tr>
                <th className="px-3 py-2.5 font-medium">When</th>
                <th className="px-3 py-2.5 font-medium">Phone</th>
                <th className="px-3 py-2.5 font-medium">Name</th>
                <th className="px-3 py-2.5 font-medium">Message</th>
                <th className="px-3 py-2.5 font-medium">Lang</th>
                <th className="px-3 py-2.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr
                  key={r.id}
                  className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]"
                >
                  <td className="whitespace-nowrap px-3 py-2.5 tabular-nums text-fg-subtle">
                    {fmtWhen(r.createdAt)}
                  </td>
                  <td className="px-3 py-2.5">
                    <a
                      href={`tel:${r.phone}`}
                      className="inline-flex items-center gap-1.5 font-medium text-fg hover:underline"
                    >
                      <Phone className="size-3.5 text-fg-subtle" />
                      {r.phone}
                    </a>
                  </td>
                  <td className="px-3 py-2.5 text-fg-muted">{r.name || "—"}</td>
                  <td className="max-w-[240px] truncate px-3 py-2.5 text-fg-muted">
                    {r.message || "—"}
                    {r.serviceId ? (
                      <span className="ms-1 text-xs text-fg-subtle">
                        [{r.serviceId}]
                      </span>
                    ) : null}
                  </td>
                  <td className="px-3 py-2.5 uppercase text-fg-subtle">
                    {r.lang}
                  </td>
                  <td className="px-3 py-2.5">
                    <select
                      value={r.status}
                      onChange={(e) =>
                        void setStatus(r.id, e.target.value as LeadStatus)
                      }
                      className="rounded-md border border-white/10 bg-bg px-2 py-1 text-xs text-fg"
                    >
                      {STATUS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
