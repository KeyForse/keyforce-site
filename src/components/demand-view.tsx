import { Database, Moon, Phone } from "lucide-react";
import {
  DEMAND_CATEGORIES,
  DEMAND_INSIGHTS,
  DEMAND_META,
  KEY_CITIES_MENTIONED,
  MARKET_PRICES_ILS,
  SCALE_PLAN,
  URGENCY,
} from "@/lib/demand-data";
import { useStore } from "@/lib/store";
import { Badge, Button, Card, SectionTitle } from "./ui";

export function DemandView() {
  const setNav = useStore((s) => s.setNav);
  const addDecision = useStore((s) => s.addDecision);
  const primary = useStore((s) => s.projects.find((p) => p.isPrimary));

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        eyebrow="Product"
        title="Demand base · Israel"
        subtitle={`${DEMAND_META.totalSituations} situations · ${DEMAND_META.domains} domains · locked into OS`}
        action={
          <Button
            variant="secondary"
            onClick={() => {
              if (primary) {
                addDecision(
                  primary.id,
                  "Demand base locked: 149 situations, auto 44%, door+auto ~52%, night 24, prices from open IL sources; service menu = market×1.25, no flat ₪350, no founder",
                );
              }
              setNav("design");
            }}
          >
            Use in Design
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Ситуаций",
            value: String(DEMAND_META.totalSituations),
            icon: Database,
          },
          {
            label: "Авто-сегмент",
            value: DEMAND_META.autoShare,
            icon: Phone,
          },
          {
            label: "Ночь/праздник",
            value: String(DEMAND_META.nightOrHoliday),
            icon: Moon,
          },
          {
            label: "HE / RU",
            value: `${DEMAND_META.languages.he} / ${DEMAND_META.languages.ru}`,
            icon: Database,
          },
        ].map((k) => (
          <Card key={k.label} className="p-4">
            <k.icon className="size-4 text-accent" />
            <p className="mt-2 text-2xl font-semibold tabular tracking-tight">
              {k.value}
            </p>
            <p className="text-xs text-fg-subtle">{k.label}</p>
          </Card>
        ))}
      </div>

      <Card className="border-warn/25 bg-warn/10 p-4 text-sm text-fg-muted">
        <p className="font-medium text-fg">Честность данных</p>
        <p className="mt-1">{DEMAND_META.note}</p>
      </Card>

      <Card>
        <h3 className="font-medium">Категории спроса</h3>
        <div className="mt-4 space-y-2">
          {DEMAND_CATEGORIES.map((c) => (
            <div key={c.name}>
              <div className="mb-1 flex justify-between gap-2 text-sm">
                <span className="text-fg-muted">{c.name}</span>
                <span className="tabular text-fg">
                  {c.count} · {c.sharePct}%
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-bg-subtle">
                <div
                  className="h-full rounded-full bg-accent/80"
                  style={{ width: `${Math.min(100, c.sharePct * 2.5)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="font-medium">Срочность</h3>
          <ul className="mt-3 space-y-2 text-sm text-fg-muted">
            <li className="flex justify-between border-b border-border pb-2">
              <span>Ночь</span>
              <span className="tabular text-fg">{URGENCY.night}</span>
            </li>
            <li className="flex justify-between border-b border-border pb-2">
              <span>Выходные/праздники</span>
              <span className="tabular text-fg">{URGENCY.weekendHoliday}</span>
            </li>
            <li className="flex justify-between border-b border-border pb-2">
              <span>Срочный</span>
              <span className="tabular text-fg">{URGENCY.urgent}</span>
            </li>
            <li className="flex justify-between">
              <span>Не указано</span>
              <span className="tabular text-fg">{URGENCY.unspecified}</span>
            </li>
          </ul>
        </Card>
        <Card>
          <h3 className="font-medium">Инсайты → продукт</h3>
          <ul className="mt-3 space-y-2">
            {DEMAND_INSIGHTS.map((i) => (
              <li
                key={i}
                className="rounded-[var(--radius-md)] border border-border bg-bg px-3 py-2 text-sm text-fg-muted"
              >
                {i}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <h3 className="font-medium">Рыночные цены ₪ (открытые прайсы)</h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-fg-subtle">
                <th className="py-2 pe-3 font-medium">Услуга</th>
                <th className="py-2 pe-3 font-medium">От</th>
                <th className="py-2 pe-3 font-medium">До</th>
                <th className="py-2 font-medium">Источник</th>
              </tr>
            </thead>
            <tbody>
              {MARKET_PRICES_ILS.map((p) => (
                <tr key={p.service} className="border-b border-border/60">
                  <td className="py-2 pe-3 text-fg-muted">{p.service}</td>
                  <td className="py-2 pe-3 tabular text-fg">₪{p.from}</td>
                  <td className="py-2 pe-3 tabular text-fg">
                    {p.to != null ? `₪${p.to}` : "—"}
                  </td>
                  <td className="py-2 text-xs text-fg-subtle">{p.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-fg-subtle">
          Клиентская цена = mid рынка × 1.25. Меню в Services ₪. Без flat ₪350.
        </p>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="font-medium">Города в базе</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {KEY_CITIES_MENTIONED.map((c) => (
              <Badge key={c}>{c}</Badge>
            ))}
          </div>
          <p className="mt-3 text-xs text-fg-subtle">
            Focus KeyForce: Хайфа + Крайот (prod claim).
          </p>
        </Card>
        <Card>
          <h3 className="font-medium">Масштаб → 10k+</h3>
          <ol className="mt-3 list-decimal space-y-1 ps-5 text-sm text-fg-muted">
            {SCALE_PLAN.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </Card>
      </div>
    </div>
  );
}
