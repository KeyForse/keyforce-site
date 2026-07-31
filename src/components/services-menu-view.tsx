import { useMemo, useState } from "react";
import {
  Car,
  Check,
  ClipboardCopy,
  DoorOpen,
  KeyRound,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { toast } from "sonner";
import {
  CATEGORY_LABEL,
  formatRangeRu,
  LOCKSMITH_MENU,
  MENU_RULES,
  type LocksmithService,
} from "@/lib/locksmith-menu";
import { Badge, Button, SectionTitle } from "./ui";
import { cn } from "@/lib/utils";

const CATS = ["all", "car", "door", "key", "safe", "install"] as const;

const ICO = {
  car: Car,
  door: DoorOpen,
  key: KeyRound,
  safe: ShieldCheck,
  install: Wrench,
} as const;

export function ServicesMenuView() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("all");
  const [picked, setPicked] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (cat === "all") return LOCKSMITH_MENU;
    return LOCKSMITH_MENU.filter((s) => s.category === cat);
  }, [cat]);

  const active = useMemo(
    () => LOCKSMITH_MENU.find((s) => s.id === picked) ?? null,
    [picked],
  );

  const pasteForKimi = `МЕНЮ УСЛУГ KEYFORCE (реальные прайсы IL + 25%)
Правила:
- НЕТ бейджа ₪350
- НЕТ блока «основатель / founder»
- Trust chips: מחיר לפני העבודה · ~30 דק׳ · 24/7
- Цена клиенту = market × 1.25
- Показывать диапазон clientFrom–clientTo, «מחיר מדויק בשיחה»

${LOCKSMITH_MENU.map(
  (s) =>
    `• ${s.nameHe} / ${s.nameRu}: ${formatRangeRu(s)} (рынок ₪${s.marketFrom}${s.marketTo != null ? `–${s.marketTo}` : "+"} → +25%) [${s.source}]`,
).join("\n")}
`;

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        eyebrow="Product"
        title="Services menu · +25%"
        subtitle="Open IL market rates → mid × 1.25. No flat ₪350. No founder block."
        action={
          <Button
            onClick={() => {
              void navigator.clipboard.writeText(pasteForKimi).then(() =>
                toast.success("Menu copied for Kimi / site"),
              );
            }}
          >
            <ClipboardCopy className="size-4" />
            Copy menu
          </Button>
        }
      />

      <div className="kf-price-shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="kf-seg">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={cn("kf-seg-btn", cat === c && "is-on")}
              >
                {c === "all"
                  ? "All"
                  : CATEGORY_LABEL[c as LocksmithService["category"]]}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="accent">{MENU_RULES.formula}</Badge>
            <Badge tone="danger">no ₪350</Badge>
            <Badge tone="danger">no founder</Badge>
          </div>
        </div>

        <div className="kf-quote mt-5">
          {active ? (
            <>
              <p className="kf-quote__label">Selected estimate</p>
              <p className="kf-quote__name">
                {active.nameRu} · {active.nameHe}
              </p>
              <p className="kf-quote__price">{formatRangeRu(active)}</p>
              <p className="kf-quote__hint">
                Market ₪{active.marketFrom}
                {active.marketTo != null ? `–${active.marketTo}` : "+"} → +25% ·{" "}
                {active.source}
              </p>
            </>
          ) : (
            <>
              <p className="kf-quote__label">Estimate</p>
              <p className="mt-2 text-sm text-fg-muted">
                Tap a service card — soft quote panel, Kimi-style.
              </p>
            </>
          )}
        </div>

        <div className="kf-price-grid mt-5">
          {filtered.map((s) => {
            const Icon = ICO[s.category];
            const on = picked === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setPicked(on ? null : s.id)}
                className={cn("kf-price-card", on && "is-active")}
              >
                <div className="kf-price-card__top">
                  <span className="kf-price-card__ico">
                    <Icon className="size-4" />
                  </span>
                  <span className="kf-price-card__check">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                </div>
                <p className="kf-price-card__name">{s.nameRu}</p>
                <p className="text-xs text-fg-subtle">{s.nameHe}</p>
                <div className="kf-price-card__foot">
                  <div>
                    <p className="kf-price-card__price">{formatRangeRu(s)}</p>
                    <p className="kf-price-card__meta">
                      mid ₪{s.marketMid} → +25%
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
