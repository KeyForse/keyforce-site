/**
 * KeyForce · CSS Paint Worklet (Houdini)
 * Soft ambient: sparse noise + faint radial glow blobs.
 * Progressive enhancement — only used where paint() is supported.
 */
/* global registerPaint */

class SoftAmbientPainter {
  static get inputProperties() {
    return [
      "--kf-paint-seed",
      "--kf-paint-opacity",
      "--kf-paint-accent",
      "--kf-paint-density",
    ];
  }

  paint(ctx, geom, props) {
    const w = geom.width;
    const h = geom.height;
    if (w < 2 || h < 2) return;

    const seed = Number(props.get("--kf-paint-seed")) || 1;
    const opacity = clamp(Number(props.get("--kf-paint-opacity")) || 0.12, 0, 1);
    const density = clamp(Number(props.get("--kf-paint-density")) || 0.45, 0.1, 1);
    let accent = String(props.get("--kf-paint-accent") || "#5eead4").trim();
    if (!accent) accent = "#5eead4";

    // Soft teal wash (top-start)
    const g1 = ctx.createRadialGradient(
      w * 0.12,
      h * -0.05,
      0,
      w * 0.12,
      h * -0.05,
      Math.max(w, h) * 0.72,
    );
    g1.addColorStop(0, withAlpha(accent, opacity * 0.55));
    g1.addColorStop(0.45, withAlpha(accent, opacity * 0.12));
    g1.addColorStop(1, withAlpha(accent, 0));
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);

    // Cool highlight (top-end)
    const g2 = ctx.createRadialGradient(
      w * 0.92,
      h * 0.08,
      0,
      w * 0.92,
      h * 0.08,
      Math.max(w, h) * 0.55,
    );
    g2.addColorStop(0, `rgba(255,255,255,${opacity * 0.14})`);
    g2.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h);

    // Sparse film grain (cheap PRNG, no ImageData cost explosion)
    const rng = mulberry32(seed * 9973 + Math.floor(w) * 13 + Math.floor(h));
    const count = Math.floor(w * h * 0.00035 * density);
    ctx.fillStyle = `rgba(255,255,255,${opacity * 0.35})`;
    for (let i = 0; i < count; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const s = rng() > 0.85 ? 1.25 : 0.7;
      ctx.globalAlpha = 0.15 + rng() * 0.55;
      ctx.fillRect(x, y, s, s);
    }
    ctx.globalAlpha = 1;

    // Dark grain flecks
    ctx.fillStyle = `rgba(0,0,0,${opacity * 0.4})`;
    const count2 = Math.floor(count * 0.55);
    for (let i = 0; i < count2; i++) {
      const x = rng() * w;
      const y = rng() * h;
      ctx.globalAlpha = 0.1 + rng() * 0.4;
      ctx.fillRect(x, y, 0.8, 0.8);
    }
    ctx.globalAlpha = 1;
  }
}

function clamp(n, a, b) {
  return Math.min(b, Math.max(a, n));
}

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function withAlpha(color, alpha) {
  // Accept hex #rgb / #rrggbb or already-rgba
  const a = clamp(alpha, 0, 1);
  if (color.startsWith("rgba") || color.startsWith("rgb")) {
    return color;
  }
  let hex = color.replace("#", "");
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((c) => c + c)
      .join("");
  }
  if (hex.length !== 6) return `rgba(94,234,212,${a})`;
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

registerPaint("soft-ambient", SoftAmbientPainter);
