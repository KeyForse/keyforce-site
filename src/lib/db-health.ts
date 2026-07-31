import { createServerFn } from "@tanstack/react-start";
import { dbSource, getSql, type DbSource } from "@/lib/db";

export type DbHealth = {
  ok: boolean;
  source: DbSource;
  /** Wall-clock latency of SELECT 1 (ms) */
  latencyMs: number;
  /** Server timestamp from DB */
  serverTime: string | null;
  /** Hostname only — never password */
  host: string | null;
  /** Neon pooled / direct heuristic */
  endpoint: "neon-pooler" | "neon-direct" | "other" | "pglite" | null;
  leads: {
    total: number;
    newCount: number;
  };
  migrations: string[];
  tables: string[];
  /** Human status for ops UI */
  status: "healthy" | "degraded" | "down" | "preview";
  statusDetail: string;
  checkedAt: string;
  /** Neon free tier tips */
  tips: string[];
};

function parseDbMeta(url: string | undefined): {
  host: string | null;
  endpoint: DbHealth["endpoint"];
} {
  if (!url?.trim()) return { host: null, endpoint: null };
  try {
    // postgresql://user:pass@host:port/db
    const u = new URL(url.replace(/^postgresql:/i, "http:"));
    const host = u.hostname || null;
    let endpoint: DbHealth["endpoint"] = "other";
    if (host?.includes("neon.tech")) {
      endpoint = host.includes("-pooler") || host.startsWith("ep-") && url.includes("pooler")
        ? "neon-pooler"
        : host.includes("pooler")
          ? "neon-pooler"
          : "neon-direct";
      if (host.includes("pooler")) endpoint = "neon-pooler";
    }
    return { host, endpoint };
  } catch {
    return { host: null, endpoint: "other" };
  }
}

/**
 * Neon / Postgres health for ops monitoring.
 * Safe to call from /ops — no secrets returned.
 */
export const getDbHealth = createServerFn({ method: "GET" }).handler(
  async (): Promise<DbHealth> => {
    const checkedAt = new Date().toISOString();
    const rawUrl =
      typeof process !== "undefined" ? process.env.DATABASE_URL : undefined;
    const meta = parseDbMeta(rawUrl);
    const tips: string[] = [];

    if (dbSource === "pglite") {
      tips.push(
        "Preview mode: PGLite (in-memory). Set DATABASE_URL=Neon on Vercel for production leads.",
      );
      tips.push(
        "Neon Console → free project → Connection string (pooled) → Vercel env DATABASE_URL.",
      );
    } else {
      tips.push("Neon free: enable autosuspend; first query after idle may be ~1–3s cold start.");
      tips.push("Prefer pooled connection string (-pooler) on Vercel serverless.");
      tips.push("Neon Console → Monitoring: connections, storage, compute time.");
    }

    const t0 = performance.now();
    try {
      const sql = await getSql();

      // ping
      const ping = await sql<{ now: string }>`select now()::text as now`;
      const latencyMs = Math.round(performance.now() - t0);
      const serverTime = ping[0]?.now ?? null;

      // ensure leads exists for counts (idempotent)
      await sql.query(`
        create table if not exists leads (
          id text primary key,
          created_at timestamptz not null default now(),
          name text,
          phone text not null,
          message text,
          service_id text,
          lang text not null default 'he',
          source text not null default 'site',
          status text not null default 'new',
          meta text
        )
      `);

      const totals = await sql<{ total: number; new_count: number }>`
        select
          count(*)::int as total,
          count(*) filter (where status = 'new')::int as new_count
        from leads
      `;

      let migrations: string[] = [];
      try {
        const mig = await sql<{ name: string }>`
          select name from _migrations order by name
        `;
        migrations = mig.map((m) => m.name);
      } catch {
        migrations = [];
      }

      let tables: string[] = [];
      try {
        const tbl = await sql<{ t: string }>`
          select tablename as t
          from pg_catalog.pg_tables
          where schemaname = 'public'
          order by tablename
        `;
        tables = tbl.map((r) => r.t);
      } catch {
        tables = [];
      }

      let status: DbHealth["status"] = "healthy";
      let statusDetail = "SELECT 1 / now() ok";

      if (dbSource === "pglite") {
        status = "preview";
        statusDetail = "PGLite preview — not Neon. Data resets on server restart.";
      } else if (latencyMs > 2500) {
        status = "degraded";
        statusDetail = `High latency ${latencyMs}ms — likely Neon cold start or network.`;
      } else if (latencyMs > 800) {
        status = "degraded";
        statusDetail = `Elevated latency ${latencyMs}ms — watch Neon compute.`;
      } else {
        statusDetail = `Neon connected · ${latencyMs}ms`;
      }

      return {
        ok: true,
        source: dbSource,
        latencyMs,
        serverTime,
        host: dbSource === "neon" ? meta.host : "pglite-local",
        endpoint: dbSource === "pglite" ? "pglite" : meta.endpoint,
        leads: {
          total: Number(totals[0]?.total ?? 0),
          newCount: Number(totals[0]?.new_count ?? 0),
        },
        migrations,
        tables,
        status,
        statusDetail,
        checkedAt,
        tips,
      };
    } catch (err) {
      const latencyMs = Math.round(performance.now() - t0);
      const message = err instanceof Error ? err.message : "Unknown DB error";
      return {
        ok: false,
        source: dbSource,
        latencyMs,
        serverTime: null,
        host: meta.host,
        endpoint: dbSource === "pglite" ? "pglite" : meta.endpoint,
        leads: { total: 0, newCount: 0 },
        migrations: [],
        tables: [],
        status: "down",
        statusDetail: message.slice(0, 240),
        checkedAt,
        tips: [
          "Check DATABASE_URL on Vercel (pooled neon.tech).",
          "Neon Console → project running / not deleted.",
          "IP allowlist: Neon allows serverless by default.",
          ...tips,
        ],
      };
    }
  },
);
