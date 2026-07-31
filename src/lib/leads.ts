import { createServerFn } from "@tanstack/react-start";
import { getSql, type Sql } from "@/lib/db";
import { PHONE_DISPLAY, SITE_URL } from "@/lib/site-config";

export type LeadStatus = "new" | "called" | "done" | "spam";

export type Lead = {
  id: string;
  createdAt: string;
  name: string | null;
  phone: string;
  message: string | null;
  serviceId: string | null;
  lang: string;
  source: string;
  status: LeadStatus;
};

export type LeadInput = {
  name?: string;
  phone: string;
  message?: string;
  serviceId?: string;
  lang?: string;
  source?: string;
  /** honeypot — must stay empty */
  company?: string;
};

function cleanPhone(raw: string): string {
  return raw.replace(/[^\d+]/g, "").slice(0, 20);
}

function rowToLead(r: Record<string, unknown>): Lead {
  return {
    id: String(r.id),
    createdAt: String(r.created_at ?? r.createdAt ?? ""),
    name: r.name == null ? null : String(r.name),
    phone: String(r.phone),
    message: r.message == null ? null : String(r.message),
    serviceId: r.service_id == null ? null : String(r.service_id),
    lang: String(r.lang ?? "he"),
    source: String(r.source ?? "site"),
    status: (String(r.status ?? "new") as LeadStatus) || "new",
  };
}

/** Idempotent schema guard (covers HMR before migration re-glob). */
async function ensureLeadsTable(sql: Sql): Promise<void> {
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
  await sql.query(
    `create index if not exists leads_created_at_idx on leads (created_at desc)`,
  );
}

/**
 * Free notifications — no paid SaaS.
 * Supports:
 *  1) LEAD_WEBHOOK_URL = Discord webhook OR any POST JSON endpoint
 *  2) TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID = classic free Telegram bot
 * Missing env = silent skip (site never breaks).
 */
async function notifyLead(lead: {
  id: string;
  phone: string;
  name: string | null;
  message: string | null;
  lang: string;
  source: string;
  serviceId: string | null;
}): Promise<void> {
  const text = [
    `🔑 KeyForce · new lead`,
    `☎ ${lead.phone}`,
    lead.name ? `👤 ${lead.name}` : null,
    lead.message ? `💬 ${lead.message}` : null,
    lead.serviceId ? `🔧 ${lead.serviceId}` : null,
    `🌐 ${lead.lang} · ${lead.source}`,
    `🔗 ${SITE_URL}/ops`,
    `☎ call ${PHONE_DISPLAY}`,
  ]
    .filter(Boolean)
    .join("\n");

  const tasks: Promise<unknown>[] = [];

  const webhook = process.env.LEAD_WEBHOOK_URL?.trim();
  if (webhook) {
    // Discord expects { content }; generic hooks often accept { text } too
    tasks.push(
      fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: text,
          text,
          username: "KeyForce Leads",
        }),
      }).catch(() => undefined),
    );
  }

  const tgToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const tgChat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (tgToken && tgChat) {
    const url = `https://api.telegram.org/bot${tgToken}/sendMessage`;
    tasks.push(
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: tgChat,
          text,
          disable_web_page_preview: true,
        }),
      }).catch(() => undefined),
    );
  }

  if (tasks.length) await Promise.allSettled(tasks);
}

/** Public: save a lead from the website form */
export const submitLead = createServerFn({ method: "POST" })
  .validator((data: LeadInput) => data)
  .handler(async ({ data }) => {
    if (data.company && data.company.trim()) {
      return { ok: true as const, id: "ignored" };
    }

    const phone = cleanPhone(data.phone || "");
    if (phone.length < 8) {
      throw new Error("INVALID_PHONE");
    }

    const name = (data.name || "").trim().slice(0, 80) || null;
    const message = (data.message || "").trim().slice(0, 1000) || null;
    const serviceId = (data.serviceId || "").trim().slice(0, 64) || null;
    const lang = ["he", "ru", "en"].includes(data.lang || "")
      ? (data.lang as string)
      : "he";
    const source = (data.source || "site").slice(0, 40);
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `lead_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;

    const sql = await getSql();
    await ensureLeadsTable(sql);
    await sql`
      insert into leads (id, name, phone, message, service_id, lang, source, status)
      values (
        ${id},
        ${name},
        ${phone},
        ${message},
        ${serviceId},
        ${lang},
        ${source},
        ${"new"}
      )
    `;

    // fire-and-forget notify (await briefly so serverless can flush)
    await notifyLead({
      id,
      phone,
      name,
      message,
      lang,
      source,
      serviceId,
    });

    return { ok: true as const, id };
  });

/** Ops: list recent leads */
export const listLeads = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  await ensureLeadsTable(sql);
  const rows = await sql`
    select id, created_at, name, phone, message, service_id, lang, source, status
    from leads
    order by created_at desc
    limit 200
  `;
  return rows.map((r) => rowToLead(r as Record<string, unknown>));
});

/** Ops: count new leads (for badge / live poll) */
export const countNewLeads = createServerFn({ method: "GET" }).handler(
  async () => {
    const sql = await getSql();
    await ensureLeadsTable(sql);
    const rows = await sql`select count(*)::int as n from leads where status = ${"new"}`;
    const n = Number((rows[0] as { n?: number })?.n ?? 0);
    return { n };
  },
);

/** Ops: update status */
export const updateLeadStatus = createServerFn({ method: "POST" })
  .validator((data: { id: string; status: LeadStatus }) => data)
  .handler(async ({ data }) => {
    const allowed: LeadStatus[] = ["new", "called", "done", "spam"];
    if (!allowed.includes(data.status)) throw new Error("BAD_STATUS");
    const sql = await getSql();
    await ensureLeadsTable(sql);
    await sql`
      update leads set status = ${data.status} where id = ${data.id}
    `;
    return { ok: true as const };
  });
