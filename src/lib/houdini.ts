/**
 * CSS Houdini bootstrap (Paint Worklet).
 * Idle + save-data aware; safe no-op when unsupported.
 */

let attempted = false;

function canRunHoudini(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    if (window.matchMedia("(prefers-reduced-data: reduce)").matches) {
      return false;
    }
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
      deviceMemory?: number;
      hardwareConcurrency?: number;
    };
    if (nav.connection?.saveData) return false;
    if (nav.connection?.effectiveType === "2g") return false;
    if (typeof nav.deviceMemory === "number" && nav.deviceMemory < 2) return false;
    if (
      typeof nav.hardwareConcurrency === "number" &&
      nav.hardwareConcurrency <= 2
    ) {
      return false;
    }
  } catch {
    /* ignore */
  }
  return true;
}

function register(): void {
  const paint = (
    CSS as typeof CSS & {
      paintWorklet?: { addModule: (url: string) => Promise<void> };
    }
  ).paintWorklet;

  if (!paint?.addModule) {
    document.documentElement.classList.add("kf-houdini-off");
    return;
  }

  void paint
    .addModule("/worklets/soft-ambient.js")
    .then(() => {
      document.documentElement.classList.add("kf-houdini-on");
    })
    .catch(() => {
      document.documentElement.classList.add("kf-houdini-off");
    });
}

export function initHoudini(): void {
  if (attempted || typeof window === "undefined") return;
  attempted = true;

  if (!canRunHoudini()) {
    document.documentElement.classList.add("kf-houdini-off");
    return;
  }

  const ric = (
    window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
    }
  ).requestIdleCallback;

  if (typeof ric === "function") {
    ric(() => register(), { timeout: 2200 });
  } else {
    window.setTimeout(register, 1);
  }
}
