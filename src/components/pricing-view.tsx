import { useMemo, useState } from "react";
import {
  Calculator,
  ClipboardCopy,
  Info,
  Percent,
  Scale,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import {
  MARKUP,
  PRICING_RULES,
  SAAS_TIERS,
  SERVICES,
  computeQuote,
  formatIls,
  formatIlsPlain,
  sellPrice,
} from "@/lib/pricing-data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Badge, Button, Card, Input, SectionTitle } from "./ui";

export function PricingView() {
  const quoteLines = useStore((s) => s.quoteLines);
  const setQuoteQty = useStore((s) => s.setQuoteQty);
  const clearQuote = useStore((s) => s.clearQuote);
  const [clientName, setClientName] = useState("לקוח / Client");
  const [filter, setFilter] = useState("All");
  const [showVat, setShowVat] = useState(true);

  const cats = ["All", ...Array.from(new Set(SERVICES.map((s) => s.category)))];
  const list =
    filter === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === filter);

  const quote = useMemo(() => computeQuote(quoteLines), [quoteLines]);

  const qtyOf = (id: string) =>
    quoteLines.find((l) => l.serviceId === id)?.qty ?? 0;

  const offerText = useMemo(() => {
    const lines = quote.items
      .map(
        (i) =>
          `• ${i.service.nameRu} (${i.service.nameHe}) ×${i.qty} — ${formatIlsPlain(i.sell)} ${i.service.billing === "monthly" ? "/חודש" : ""}`,
      )
      .join("\n");
    return [
      `KeyForce — הצעת מחיר / Quote`,
      `Client: ${clientName}`,
      `Date: ${new Date().toISOString().slice(0, 10)}`,
      ``,
      `Services (client price = cost + 25%):`,
      lines || "—",
      ``,
      `Subtotal (ex VAT): ${formatIlsPlain(quote.sell)}`,
      `Margin (25%): ${formatIlsPlain(quote.margin)}`,
      `Internal cost: ${formatIlsPlain(quote.cost)}`,
      `Market mid reference: ${formatIlsPlain(quote.marketMid)}`,
      showVat
        ? `מע״מ 17%: ${formatIlsPlain(quote.vat)}\nTotal incl. VAT: ${formatIlsPlain(quote.sellWithVat)}`
        : `VAT not included (add 17% for IL invoice)`,
      ``,
      PRICING_RULES.vatNote,
      `Valid 14 days · KeyForce Israel`,
    ].join("\n");
  }, [quote, clientName, showVat]);

  return (
    <div className="fade-in space-y-6">
      <SectionTitle
        title="Pricing Israel"
        subtitle="Реальные диапазоны IL 2026 · себестоимость KeyForce · клиенту ровно +25% · не «круглое 350»"
        action={
          <Badge tone="accent" className="h-8 px-3 text-sm">
            <Percent className="me-1 size-3.5" />
            Markup {(MARKUP * 100).toFixed(0)}%
          </Badge>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Формула",
            value: "cost × 1.25",
            sub: "наценка на услугу",
          },
          {
            label: "Валюта",
            value: "ILS ₪",
            sub: "якорные mid-market",
          },
          {
            label: "מע״מ",
            value: "17%",
            sub: "добавляется в счёт",
          },
          {
            label: "Allegro ops",
            value: formatIlsPlain(PRICING_RULES.allegroMonthlyIls),
            sub: `≈ $${PRICING_RULES.allegroMonthlyUsd}/mo × ${PRICING_RULES.usdIls}`,
          },
        ].map((k) => (
          <Card key={k.label} className="p-4">
            <p className="text-xs tracking-[-0.01em] text-fg-subtle">
              {k.label}
            </p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">
              {k.value}
            </p>
            <p className="mt-1 text-xs text-fg-muted">{k.sub}</p>
          </Card>
        ))}
      </div>

      <Card className="border-accent/20 bg-accent-dim/20">
        <div className="flex gap-3">
          <Scale className="mt-0.5 size-5 shrink-0 text-accent" />
          <div className="space-y-2 text-sm text-fg-muted">
            {PRICING_RULES.principles.map((p) => (
              <p key={p}>· {p}</p>
            ))}
          </div>
        </div>
      </Card>

      <div>
        <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
          <Sparkles className="size-4 text-accent" />
          SaaS продукт KeyForce (подписка)
        </h3>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {SAAS_TIERS.map((t) => (
            <Card
              key={t.id}
              className={cn(
                "flex flex-col p-4",
                t.highlight && "border-accent/40 ring-1 ring-accent/20",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-fg-subtle">{t.nameHe}</p>
                </div>
                {t.highlight ? <Badge tone="accent">Best</Badge> : null}
              </div>
              <p className="mt-4 text-3xl font-semibold tabular tracking-tight">
                {t.monthlyIls === 0 ? (
                  <span className="text-xl">Custom</span>
                ) : (
                  <>
                    {formatIls(t.monthlyIls)}
                    <span className="text-sm font-normal text-fg-subtle">
                      /mo
                    </span>
                  </>
                )}
              </p>
              {t.yearlyIls > 0 ? (
                <p className="mt-1 text-xs text-fg-muted">
                  Year: {formatIlsPlain(t.yearlyIls)} (≈2 mo free)
                </p>
              ) : null}
              <p className="mt-2 text-xs text-fg-subtle">{t.seats}</p>
              <ul className="mt-3 flex-1 space-y-1.5 text-xs text-fg-muted">
                {t.features.map((f) => (
                  <li key={f}>· {f}</li>
                ))}
              </ul>
              <p className="mt-3 border-t border-border pt-3 text-[11px] leading-relaxed text-fg-subtle">
                {t.marketNote}
              </p>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold">Услуги (project + recurring)</h3>
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <Button
                key={c}
                size="sm"
                variant={filter === c ? "primary" : "secondary"}
                onClick={() => setFilter(c)}
              >
                {c}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          {list.map((s) => {
            const sell = sellPrice(s.cost);
            const qty = qtyOf(s.id);
            const vsMarket = Math.round(
              ((s.marketMid - sell) / s.marketMid) * 100,
            );
            return (
              <Card key={s.id} className="p-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-medium">{s.nameRu}</h4>
                      <Badge>{s.category}</Badge>
                      <Badge tone="info">
                        {s.billing === "monthly" ? "monthly" : "one-time"}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-fg-subtle">{s.nameHe}</p>
                    <p className="mt-2 text-sm text-fg-muted">{s.whyBest}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {s.includes.map((inc) => (
                        <Badge key={inc} className="font-normal">
                          {inc}
                        </Badge>
                      ))}
                    </div>
                    <p className="mt-2 text-[11px] text-fg-subtle">
                      Source: {s.sources}
                    </p>
                  </div>

                  <div className="w-full shrink-0 space-y-2 lg:w-64">
                    <div className="rounded-[var(--radius-md)] border border-border bg-bg p-3 text-sm">
                      <div className="flex justify-between gap-2">
                        <span className="text-fg-subtle">Market</span>
                        <span className="tabular text-fg-muted">
                          {formatIlsPlain(s.marketLow)}–
                          {formatIlsPlain(s.marketHigh)}
                        </span>
                      </div>
                      <div className="mt-1 flex justify-between gap-2">
                        <span className="text-fg-subtle">Mid</span>
                        <span className="tabular">
                          {formatIlsPlain(s.marketMid)}
                        </span>
                      </div>
                      <div className="mt-1 flex justify-between gap-2">
                        <span className="text-fg-subtle">Себестоимость</span>
                        <span className="tabular">
                          {formatIlsPlain(s.cost)}
                        </span>
                      </div>
                      <div className="mt-1 flex justify-between gap-2 font-semibold text-accent">
                        <span>Клиенту (+25%)</span>
                        <span className="tabular">{formatIlsPlain(sell)}</span>
                      </div>
                      <p className="mt-2 text-[11px] text-success">
                        {vsMarket > 0
                          ? `${vsMarket}% ниже market mid`
                          : `${Math.abs(vsMarket)}% vs mid`}
                        {s.billing === "monthly" ? " /mo" : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="w-10"
                        onClick={() => setQuoteQty(s.id, Math.max(0, qty - 1))}
                      >
                        −
                      </Button>
                      <Input
                        type="number"
                        min={0}
                        max={99}
                        className="text-center tabular"
                        value={qty}
                        onChange={(e) =>
                          setQuoteQty(s.id, Number(e.target.value) || 0)
                        }
                      />
                      <Button
                        size="sm"
                        variant="secondary"
                        className="w-10"
                        onClick={() => setQuoteQty(s.id, qty + 1)}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <Card>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Calculator className="size-5 text-accent" />
            <h3 className="text-lg font-semibold">Калькулятор сметы</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={showVat ? "primary" : "secondary"}
              onClick={() => setShowVat((v) => !v)}
            >
              מע״מ {showVat ? "ON" : "OFF"}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => clearQuote()}>
              Clear
            </Button>
          </div>
        </div>

        <Input
          className="mb-4 max-w-md"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          placeholder="Имя клиента"
        />

        {quote.items.length === 0 ? (
          <p className="text-sm text-fg-subtle">
            Добавь услуги (+) из каталога выше
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="text-xs text-fg-subtle">
                <tr className="border-b border-border">
                  <th className="pb-2 font-medium">Услуга</th>
                  <th className="pb-2 font-medium">Qty</th>
                  <th className="pb-2 font-medium">Cost</th>
                  <th className="pb-2 font-medium">+25%</th>
                  <th className="pb-2 font-medium">Margin</th>
                </tr>
              </thead>
              <tbody>
                {quote.items.map((i) => (
                  <tr key={i.service.id} className="border-b border-border/70">
                    <td className="py-2.5 pe-2">
                      <p className="font-medium">{i.service.nameRu}</p>
                      <p className="text-xs text-fg-subtle">
                        {i.service.billing === "monthly" ? "monthly" : "once"}
                      </p>
                    </td>
                    <td className="py-2.5 tabular">{i.qty}</td>
                    <td className="py-2.5 tabular text-fg-muted">
                      {formatIlsPlain(i.cost)}
                    </td>
                    <td className="py-2.5 tabular font-medium text-accent">
                      {formatIlsPlain(i.sell)}
                    </td>
                    <td className="py-2.5 tabular text-success">
                      {formatIlsPlain(i.margin)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[var(--radius-md)] border border-border bg-bg p-3">
            <p className="text-xs text-fg-subtle">Себестоимость</p>
            <p className="mt-1 text-xl font-semibold tabular">
              {formatIlsPlain(quote.cost)}
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-border bg-bg p-3">
            <p className="text-xs text-fg-subtle">Клиенту (+25%)</p>
            <p className="mt-1 text-xl font-semibold tabular text-accent">
              {formatIlsPlain(quote.sell)}
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-border bg-bg p-3">
            <p className="text-xs text-fg-subtle">Маржа</p>
            <p className="mt-1 text-xl font-semibold tabular text-success">
              {formatIlsPlain(quote.margin)}
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-border bg-bg p-3">
            <p className="text-xs text-fg-subtle">Market mid ref</p>
            <p className="mt-1 text-xl font-semibold tabular text-fg-muted">
              {formatIlsPlain(quote.marketMid)}
            </p>
          </div>
        </div>

        {showVat ? (
          <div className="mt-3 rounded-[var(--radius-md)] border border-border-strong bg-bg-subtle p-3 text-sm">
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-fg-muted">
                + מע״מ 17% = {formatIlsPlain(quote.vat)}
              </span>
              <span className="font-semibold tabular">
                Итого: {formatIlsPlain(quote.sellWithVat)}
              </span>
            </div>
          </div>
        ) : (
          <p className="mt-3 flex items-start gap-2 text-xs text-fg-subtle">
            <Info className="mt-0.5 size-3.5 shrink-0" />
            {PRICING_RULES.vatNote}
          </p>
        )}

        <div className="mt-4">
          <pre className="max-h-56 overflow-auto whitespace-pre-wrap rounded-[var(--radius-md)] border border-border bg-bg p-3 font-mono text-xs text-fg-muted">
            {offerText}
          </pre>
          <Button
            className="mt-3"
            onClick={() => {
              void navigator.clipboard
                .writeText(offerText)
                .then(() => toast.success("Смета скопирована"));
            }}
          >
            <ClipboardCopy className="size-4" />
            Copy quote
          </Button>
        </div>
      </Card>
    </div>
  );
}
