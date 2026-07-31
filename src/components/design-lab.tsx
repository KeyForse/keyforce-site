import { useMemo, useState } from "react";
import {
  Check,
  ClipboardCopy,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { CLUSTER_DOCS } from "@/lib/kimi-cluster";
import { MENU_RULES } from "@/lib/locksmith-menu";
import { useStore } from "@/lib/store";
import { Badge, Button, Card, SectionTitle } from "./ui";
import { cn } from "@/lib/utils";

const TOKENS = [
  { name: "bg", value: "#070809", swatch: "bg-[#070809]" },
  { name: "elevated", value: "#0c0d0f", swatch: "bg-[#0c0d0f]" },
  { name: "fg", value: "#f4f5f6", swatch: "bg-[#f4f5f6]" },
  { name: "muted", value: "#8b919a", swatch: "bg-[#8b919a]" },
  { name: "accent", value: "#5eead4", swatch: "bg-[#5eead4]" },
  { name: "primary CTA", value: "#f4f5f6", swatch: "bg-[#f4f5f6]" },
];

const RULES = [
  "K3 craft: calm · editorial · one accent",
  "H1 solid · tracking −0.038em · weight 520",
  "No purple mesh · no neon breathe",
  "Concentric radii · soft shadow tokens",
  "НЕТ ₪350 · НЕТ founder",
  "Menu = market × 1.25 · soft cards",
  "Lucide only · 44px touch",
  "WebP LCP · subset fonts · lazy ops",
];

type Lang = "he" | "ru" | "en";

const COPY: Record<
  Lang,
  {
    chip: string;
    h1a: string;
    h1b: string;
    sub: string;
    call: string;
    wa: string;
    chip1: string;
    chip2: string;
    chip3: string;
    dir: "rtl" | "ltr";
  }
> = {
  he: {
    chip: "חיפה והקריות · 24/7",
    h1a: "מנעולן בחיפה.",
    h1b: "מחיר לפני העבודה.",
    sub: "שיחה אחת — דיספצ׳ר חי. מחיר מדויק בטלפון לפי תפריט השירותים (+שקיפות מול השוק).",
    call: "חייג עכשיו",
    wa: "וואטסאפ",
    chip1: "מחיר לפני העבודה",
    chip2: "~30 דק׳",
    chip3: "24/7",
    dir: "rtl",
  },
  ru: {
    chip: "Хайфа и Крайот · 24/7",
    h1a: "Слесарь в Хайфе.",
    h1b: "Цена — до работы.",
    sub: "Один звонок — живой диспетчер. Точная цена по меню услуг (рынок + 25%), до выезда.",
    call: "Позвонить",
    wa: "WhatsApp",
    chip1: "Цена до работы",
    chip2: "~30 мин",
    chip3: "24/7",
    dir: "ltr",
  },
  en: {
    chip: "Haifa & Krayot · 24/7",
    h1a: "Locksmith in Haifa.",
    h1b: "Price before work.",
    sub: "One call — live dispatch. Exact price from the service menu (market + 25%), before we drive.",
    call: "Call now",
    wa: "WhatsApp",
    chip1: "Price before work",
    chip2: "~30 min",
    chip3: "24/7",
    dir: "ltr",
  },
};

export function DesignLabView() {
  const setNav = useStore((s) => s.setNav);
  const [lang, setLang] = useState<Lang>("he");
  const [copied, setCopied] = useState(false);
  const t = COPY[lang];

  const designPack = useMemo(
    () =>
      CLUSTER_DOCS.find((d) => d.id === "design-xai")?.body ??
      "Design pack missing",
    [],
  );

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        title="Design Lab · xAI craft"
        subtitle="Без ₪350 · без founder · меню услуг +25%"
        action={
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => setNav("services")}>
              Services menu
            </Button>
            <Button
              onClick={() => {
                void navigator.clipboard.writeText(designPack).then(() => {
                  setCopied(true);
                  toast.success("Design pack → Kimi");
                  window.setTimeout(() => setCopied(false), 2000);
                });
              }}
            >
              {copied ? (
                <Check className="size-4" />
              ) : (
                <ClipboardCopy className="size-4" />
              )}
              Copy Design pack
            </Button>
          </div>
        }
      />

      <Card className="border-accent/25 bg-accent-dim/15 p-4">
        <div className="flex gap-3">
          <Sparkles className="mt-0.5 size-5 shrink-0 text-accent" />
          <div className="text-sm text-fg-muted">
            <p className="font-medium text-fg">Trust chips (замена ₪350)</p>
            <p className="mt-1">
              {MENU_RULES.heroTrustChips.join(" · ")} — цена только из меню
              услуг.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-sm font-medium">Tokens</h3>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {TOKENS.map((tok) => (
            <div key={tok.name} className="text-center">
              <div
                className={cn(
                  "mx-auto size-10 rounded-[var(--radius-sm)] border border-border",
                  tok.swatch,
                )}
              />
              <p className="mt-1.5 text-[11px] text-fg-muted">{tok.name}</p>
              <p className="text-[11px] font-medium tracking-[-0.01em] text-fg-subtle">{tok.value}</p>
            </div>
          ))}
        </div>
      </Card>

      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium tracking-[-0.01em] text-fg-subtle">
            Live quality bar · hero
          </p>
          <div className="flex gap-1 rounded-full border border-border bg-bg-elevated p-1">
            {(["he", "ru", "en"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium uppercase transition",
                  lang === l
                    ? "bg-primary text-primary-fg"
                    : "text-fg-muted hover:text-fg",
                )}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div
          dir={t.dir}
          className="overflow-hidden rounded-[var(--radius-xl)] border border-border bg-[#070708]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
            <span className="text-sm font-semibold tracking-tight text-zinc-100">
              KeyForce
            </span>
            <a
              href="tel:+972555691555"
              className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white"
            >
              <Phone className="size-3.5" />
              055-569-1555
            </a>
          </div>

          <div className="px-4 py-10 sm:px-8 sm:py-14">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-400">
              <MapPin className="size-3.5 text-teal-300" />
              {t.chip}
            </div>

            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-[1.12] tracking-tight text-zinc-50 sm:text-4xl md:text-5xl">
              <span className="block">{t.h1a}</span>
              <span className="mt-1 block text-zinc-100">{t.h1b}</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
              {t.sub}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="tel:+972555691555"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-zinc-100 px-5 text-sm font-semibold text-zinc-950 transition hover:bg-white active:scale-[0.98]"
              >
                <Phone className="size-4" />
                {t.call}
              </a>
              <a
                href="https://wa.me/972555691555"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-zinc-100 transition hover:bg-white/10 active:scale-[0.98]"
              >
                <MessageCircle className="size-4 text-teal-300" />
                {t.wa}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200">
                <Shield className="size-3.5 text-teal-300" />
                {t.chip1}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium tabular text-zinc-200">
                <Clock3 className="size-3.5 text-teal-300" />
                {t.chip2}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200">
                {t.chip3}
              </span>
            </div>
          </div>

          <div className="flex border-t border-white/10 sm:hidden">
            <a
              href="tel:+972555691555"
              className="flex h-12 flex-1 items-center justify-center gap-2 bg-zinc-100 text-sm font-semibold text-zinc-950"
            >
              <Phone className="size-4" />
              {t.call}
            </a>
            <a
              href="https://wa.me/972555691555"
              className="flex h-12 flex-1 items-center justify-center gap-2 bg-teal-950 text-sm font-semibold text-teal-100"
            >
              <MessageCircle className="size-4" />
              {t.wa}
            </a>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="font-medium">Hard rules</h3>
          <ul className="mt-3 space-y-2">
            {RULES.map((r) => (
              <li
                key={r}
                className="flex gap-2 rounded-[var(--radius-md)] border border-border bg-bg px-3 py-2 text-sm text-fg-muted"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                {r}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h3 className="font-medium">На сайте обязательно</h3>
          <ol className="mt-3 list-decimal space-y-2 ps-5 text-sm text-fg-muted">
            <li>Секция «תפריט שירותים / Меню» с диапазонами +25%</li>
            <li>Нет ₪350, нет founder story</li>
            <li>Точная цена — в звонке</li>
            <li>Авто + дверь первыми (demand)</li>
          </ol>
          <Badge tone="accent" className="mt-4">
            markup 25%
          </Badge>
        </Card>
      </div>
    </div>
  );
}
