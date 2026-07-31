import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import appCss from "../styles.css?url";

/**
 * LCP + CDN strategy (Vercel Edge):
 * - Preload ONLY the true LCP candidates (hero WebP by breakpoint + 1 HE font).
 * - Too many preloads compete for bandwidth and can HURT LCP.
 * - Static files under /brand /fonts already get immutable CDN cache via vercel.json.
 */
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover",
      },
      {
        title: "KeyForce — מנעולן בחיפה 24/7 | מחיר לפני היציאה",
      },
      {
        name: "description",
        content:
          "KeyForce · מנעולן חיפה והקריות 24/7. מחיר לפני היציאה. תפריט שירותים שקוף. עברית / רוסית / English. 055-569-1555",
      },
      { name: "theme-color", content: "#070809" },
      { name: "robots", content: "index,follow" },
      { name: "color-scheme", content: "dark" },
      { property: "og:type", content: "website" },
      {
        property: "og:title",
        content: "KeyForce — מנעולן בחיפה 24/7",
      },
      {
        property: "og:description",
        content:
          "מחיר לפני היציאה · תפריט שירותים שקוף · חיפה והקריות · 24/7",
      },
      { property: "og:url", content: "https://keyforce.co.il/" },
      { property: "og:image", content: "https://keyforce.co.il/brand/haifa-1080.webp" },
      { property: "og:locale", content: "he_IL" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "canonical", href: "https://keyforce.co.il/" },
      /* LCP font — Hebrew H1 (one weight only) */
      {
        rel: "preload",
        href: "/fonts/heebo-hebrew-500.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      /* LCP image — mobile (CDN edge, immutable cache) */
      {
        rel: "preload",
        href: "/brand/haifa-800.webp",
        as: "image",
        type: "image/webp",
        media: "(max-width: 640px)",
      },
      /* LCP image — tablet */
      {
        rel: "preload",
        href: "/brand/haifa-1080.webp",
        as: "image",
        type: "image/webp",
        media: "(min-width: 641px) and (max-width: 1200px)",
      },
      /* LCP image — desktop */
      {
        rel: "preload",
        href: "/brand/haifa-1920.webp",
        as: "image",
        type: "image/webp",
        media: "(min-width: 1201px)",
      },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="he" dir="rtl" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="min-h-dvh bg-bg text-fg antialiased">
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
