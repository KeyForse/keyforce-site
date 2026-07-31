import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

/**
 * Ops is client-only:
 * - no SSR of charts / app-shell → smaller cold path for the function
 * - public `/` stays light; heavy OS code loads only after /ops navigation
 */
const AppShell = lazy(() =>
  import("@/components/app-shell").then((m) => ({ default: m.AppShell })),
);

export const Route = createFileRoute("/ops")({
  ssr: false,
  component: OpsPage,
});

function OpsFallback() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-bg text-fg">
      <div className="flex flex-col items-center gap-3">
        <div className="size-8 animate-pulse rounded-[10px] border border-white/10 bg-bg-elevated" />
        <p className="text-xs tracking-[-0.01em] text-fg-subtle">
          Loading KeyForce OS…
        </p>
      </div>
    </div>
  );
}

function OpsPage() {
  return (
    <Suspense fallback={<OpsFallback />}>
      <AppShell />
    </Suspense>
  );
}
