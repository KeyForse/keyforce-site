import { useState } from "react";
import { Check, Loader2, Phone } from "lucide-react";
import { submitLead } from "@/lib/leads";
import { PHONE_DISPLAY, PHONE_TEL, WA_BASE } from "@/lib/site-config";
import type { Lang } from "@/lib/site-i18n";
import { cn } from "@/lib/utils";

const COPY: Record<
  Lang,
  {
    title: string;
    sub: string;
    name: string;
    phone: string;
    message: string;
    send: string;
    ok: string;
    err: string;
    orCall: string;
  }
> = {
  he: {
    title: "השאירו טלפון — נחזור",
    sub: "נשמר אצלנו בטבלה. אפשר גם להתקשר עכשיו.",
    name: "שם (אופציונלי)",
    phone: "טלפון *",
    message: "מה קרה? (אופציונלי)",
    send: "שלחו",
    ok: "קיבלנו. נחזור בהקדם.",
    err: "בדקו את מספר הטלפון ונסו שוב.",
    orCall: "או התקשרו",
  },
  ru: {
    title: "Оставьте телефон — перезвоним",
    sub: "Заявка сразу попадает в таблицу. Можно и позвонить сейчас.",
    name: "Имя (необязательно)",
    phone: "Телефон *",
    message: "Что случилось? (необязательно)",
    send: "Отправить",
    ok: "Получили. Перезвоним.",
    err: "Проверьте номер и попробуйте снова.",
    orCall: "или позвоните",
  },
  en: {
    title: "Leave a number — we call back",
    sub: "Saved to our lead table. Or call now.",
    name: "Name (optional)",
    phone: "Phone *",
    message: "What happened? (optional)",
    send: "Send",
    ok: "Got it. We’ll call back.",
    err: "Check the phone number and try again.",
    orCall: "or call",
  },
};

export function LeadForm({
  lang,
  serviceId,
  className,
}: {
  lang: Lang;
  serviceId?: string | null;
  className?: string;
}) {
  const t = COPY[lang];
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(false);
    try {
      await submitLead({
        data: {
          name,
          phone,
          message,
          company,
          serviceId: serviceId || undefined,
          lang,
          source: "site-callback",
        },
      });
      setDone(true);
      setName("");
      setMessage("");
      // keep phone for success WA deep-link
    } catch {
      setErr(true);
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    const waText = encodeURIComponent(
      lang === "ru"
        ? `KeyForce: оставил заявку, телефон ${phone || ""}`
        : lang === "en"
          ? `KeyForce: I left a request, phone ${phone || ""}`
          : `KeyForce: השארתי פנייה, טלפון ${phone || ""}`,
    );
    return (
      <div
        className={cn(
          "flex items-start gap-3 rounded-lg border border-white/[0.08] bg-bg-elevated px-5 py-5",
          className,
        )}
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-accent/15 text-accent">
          <Check className="size-4" />
        </span>
        <div>
          <p className="text-sm font-medium text-fg">{t.ok}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-1.5 text-sm text-fg-muted hover:text-fg"
            >
              <Phone className="size-3.5" />
              {t.orCall} {PHONE_DISPLAY}
            </a>
            <a
              href={`${WA_BASE}?text=${waText}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-fg-muted hover:text-fg"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => void onSubmit(e)}
      className={cn(
        "rounded-lg border border-white/[0.08] bg-bg-elevated p-5 sm:p-6",
        className,
      )}
    >
      <p className="text-[15px] font-semibold tracking-[-0.02em] text-fg">
        {t.title}
      </p>
      <p className="mt-1 text-sm text-fg-muted">{t.sub}</p>

      {/* honeypot */}
      <input
        type="text"
        name="company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        aria-hidden
      />

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="block sm:col-span-1">
          <span className="mb-1.5 block text-xs text-fg-subtle">{t.phone}</span>
          <input
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="05X-XXX-XXXX"
            className="h-11 w-full rounded-md border border-white/10 bg-bg px-3 text-sm text-fg outline-none ring-0 transition placeholder:text-fg-subtle focus:border-white/20"
          />
        </label>
        <label className="block sm:col-span-1">
          <span className="mb-1.5 block text-xs text-fg-subtle">{t.name}</span>
          <input
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 w-full rounded-md border border-white/10 bg-bg px-3 text-sm text-fg outline-none focus:border-white/20"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-xs text-fg-subtle">{t.message}</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={2}
            className="w-full resize-none rounded-md border border-white/10 bg-bg px-3 py-2.5 text-sm text-fg outline-none focus:border-white/20"
          />
        </label>
      </div>

      {err ? (
        <p className="mt-3 text-xs text-danger">{t.err}</p>
      ) : null}

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={busy}
          className="kf-btn-primary w-full sm:w-auto disabled:opacity-60"
        >
          {busy ? <Loader2 className="size-4 animate-spin" /> : null}
          {t.send}
        </button>
        <a
          href={`tel:${PHONE_TEL}`}
          className="text-center text-sm text-fg-subtle hover:text-fg sm:text-start"
        >
          {t.orCall} {PHONE_DISPLAY}
        </a>
      </div>
    </form>
  );
}
