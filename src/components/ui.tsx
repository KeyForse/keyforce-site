import * as React from "react";
import { cn } from "@/lib/utils";

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium tracking-[-0.02em] transition duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98]",
        size === "sm" && "h-9 rounded-full px-3.5 text-xs",
        size === "md" && "h-10 rounded-full px-4 text-sm",
        size === "lg" && "h-11 rounded-full px-5 text-sm",
        variant === "primary" &&
          "bg-primary text-primary-fg shadow-[0_1px_0_0_rgba(255,255,255,0.12)] hover:bg-white",
        variant === "secondary" &&
          "border border-white/[0.1] bg-white/[0.03] text-fg hover:border-white/15 hover:bg-white/[0.06]",
        variant === "ghost" &&
          "rounded-lg text-fg-muted hover:bg-white/[0.04] hover:text-fg",
        variant === "danger" &&
          "bg-danger/15 text-danger hover:bg-danger/25",
        className,
      )}
      {...props}
    />
  );
}

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "ops-panel rounded-[1.1rem] border border-white/[0.07] bg-bg-elevated p-5",
        className,
      )}
      {...props}
    />
  );
}

export function Badge({
  className,
  tone = "neutral",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "accent" | "success" | "warn" | "danger" | "info";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-[-0.01em] tabular",
        tone === "neutral" &&
          "border border-white/[0.08] bg-white/[0.03] text-fg-muted",
        tone === "accent" && "bg-accent/15 text-accent ring-1 ring-accent/20",
        tone === "success" && "bg-success/15 text-success",
        tone === "warn" && "bg-warn/15 text-warn",
        tone === "danger" && "bg-danger/15 text-danger",
        tone === "info" && "bg-info/15 text-info",
        className,
      )}
      {...props}
    />
  );
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-10 w-full rounded-xl border border-white/[0.08] bg-bg px-3 text-sm tracking-[-0.01em] text-fg placeholder:text-fg-subtle outline-none transition focus:border-accent/35 focus:ring-2 focus:ring-accent/15",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full rounded-xl border border-white/[0.08] bg-bg px-3 py-2.5 text-sm leading-relaxed tracking-[-0.01em] text-fg placeholder:text-fg-subtle outline-none transition focus:border-accent/35 focus:ring-2 focus:ring-accent/15",
        className,
      )}
      {...props}
    />
  );
}

export function Progress({
  value,
  className,
  tone = "accent",
}: {
  value: number;
  className?: string;
  tone?: "accent" | "warn" | "danger" | "success";
}) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn(
        "h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]",
        className,
      )}
    >
      <div
        className={cn(
          "h-full rounded-full transition-[width] duration-300 ease-out",
          tone === "accent" && "bg-accent",
          tone === "warn" && "bg-warn",
          tone === "danger" && "bg-danger",
          tone === "success" && "bg-success",
        )}
        style={{ width: `${v}%` }}
      />
    </div>
  );
}

export function SectionTitle({
  title,
  subtitle,
  action,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="mb-2 text-[12px] font-medium tracking-[-0.01em] text-fg-subtle">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-[1.35rem] font-semibold tracking-[-0.03em] text-fg sm:text-[1.65rem]">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-fg-muted">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="flex shrink-0 flex-wrap gap-2">{action}</div> : null}
    </div>
  );
}

export function StatCard({
  label,
  value,
  sub,
  footer,
}: {
  label: string;
  value: string;
  sub?: string;
  footer?: React.ReactNode;
}) {
  return (
    <div className="ops-stat">
      <p className="ops-stat-label">{label}</p>
      <p className="ops-stat-value">{value}</p>
      {sub ? <p className="mt-1 text-xs text-fg-muted">{sub}</p> : null}
      {footer}
    </div>
  );
}
