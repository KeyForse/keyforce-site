import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  Car,
  Check,
  ChevronRight,
  DoorOpen,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from "lucide-react";
import {
  I18N,
  LOCKSMITH_MENU,
  PHONE_DISPLAY,
  PHONE_TEL,
  waLink,
  type Lang,
} from "@/lib/site-i18n";
import type { LocksmithService } from "@/lib/locksmith-menu";
import {
  GEO,
  MAPS_SHORT,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROOF,
} from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { initHoudini } from "@/lib/houdini";
import { LeadForm } from "./lead-form";

const LANGS: Lang[] = ["he", "ru", "en"];
const CATS = ["all", "car", "door", "key", "safe", "install"] as const;
type CatFilter = (typeof CATS)[number];

const HAIFA = {
  /** LCP hero / desktop — night Haifa v2 (detail) */
  w1920: "/brand/haifa-1920.webp?v=4",
  /** tablet / secondary */
  w1080: "/brand/haifa-1080.webp?v=4",
  /** cards / lazy */
  w800: "/brand/haifa-800.webp?v=4",
  /** jpg fallback */
  jpg: "/brand/haifa-night-1080.jpg?v=4",
} as const;

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["Locksmith", "LocalBusiness"],
  name: SITE_NAME,
  alternateName: "קייפורס מנעולן",
  description:
    "Locksmith Haifa & Krayot 24/7. Price before dispatch. Price before dispatch. Transparent service ranges.",
  telephone: "+972-55-569-1555",
  image: `${SITE_URL}/brand/haifa-1080.webp`,
  url: SITE_URL,
  sameAs: [MAPS_SHORT],
  hasMap: MAPS_SHORT,
  priceRange: "₪₪",
  currenciesAccepted: "ILS",
  paymentAccepted: "Cash, Bit, Credit Card",
  areaServed: [
    { "@type": "City", name: "Haifa" },
    { "@type": "City", name: "Kiryat Bialik" },
    { "@type": "City", name: "Kiryat Motzkin" },
    { "@type": "City", name: "Kiryat Yam" },
    { "@type": "City", name: "Kiryat Ata" },
    { "@type": "City", name: "Nesher" },
    { "@type": "City", name: "Tirat Carmel" },
  ],
  geo: {
    "@type": "GeoCoordinates",
    latitude: GEO.latitude,
    longitude: GEO.longitude,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Haifa",
    addressRegion: "Haifa District",
    addressCountry: "IL",
  },
  availableLanguage: ["he", "ru", "en"],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
};

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function KeyForceSite() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === "undefined") return "he";
    const s = window.localStorage.getItem("kf-lang") as Lang | null;
    return s === "he" || s === "ru" || s === "en" ? s : "he";
  });
  const [cat, setCat] = useState<CatFilter>("all");
  const [picked, setPicked] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [swapTick, setSwapTick] = useState(0);
  const langTrackRef = useRef<HTMLDivElement>(null);
  const langBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [thumb, setThumb] = useState({ x: 0, w: 32 });

  const t = I18N[lang];
  const wa = waLink(lang);

  const emergencyRef = useReveal<HTMLDivElement>();
  const menuRef = useReveal<HTMLElement>();
  const howRef = useReveal<HTMLDivElement>();
  const areaRef = useReveal<HTMLDivElement>();
  const faqRef = useReveal<HTMLDivElement>();

  useEffect(() => {
    document.documentElement.lang = t.langAttr;
    document.documentElement.dir = t.dir;
    window.localStorage.setItem("kf-lang", lang);
    setSwapTick((n) => n + 1);
  }, [lang, t.dir, t.langAttr]);

  useEffect(() => {
    initHoudini();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const updateThumb = useCallback(() => {
    const track = langTrackRef.current;
    const btn = langBtnRefs.current[lang];
    if (!track || !btn) return;
    const tr = track.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    setThumb({ x: br.left - tr.left, w: Math.max(br.width, 1) });
  }, [lang]);

  useLayoutEffect(() => {
    updateThumb();
  }, [updateThumb, lang, scrolled]);

  useEffect(() => {
    window.addEventListener("resize", updateThumb);
    return () => window.removeEventListener("resize", updateThumb);
  }, [updateThumb]);

  const filtered = useMemo(() => {
    if (cat === "all") return LOCKSMITH_MENU;
    return LOCKSMITH_MENU.filter((s) => s.category === cat);
  }, [cat]);

  const pickedService = useMemo(
    () => LOCKSMITH_MENU.find((s) => s.id === picked) ?? null,
    [picked],
  );

  useEffect(() => {
    if (picked && !filtered.some((s) => s.id === picked)) setPicked(null);
  }, [filtered, picked]);

  return (
    <div dir={t.dir} className="kf-shell antialiased">
      <a href="#top" className="kf-skip">
        {t.skipToContent}
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background,border,backdrop-filter] duration-200",
          scrolled
            ? "is-solid border-b border-white/[0.055] bg-[#070809]/88 shadow-[0_1px_0_0_rgba(255,255,255,0.025)]"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="kf-container flex h-14 items-center justify-between gap-3 sm:h-16">
          <a href="#top" className="text-[15px] font-semibold tracking-[-0.04em] text-fg">
            KeyForce
          </a>
          <nav className="hidden items-center gap-6 text-[13px] font-medium tracking-[-0.015em] text-fg-muted md:flex">
            <a href="#menu" className="transition hover:text-fg">
              {t.nav.prices}
            </a>
            <a href="#how" className="transition hover:text-fg">
              {t.nav.how}
            </a>
            <a href="#area" className="transition hover:text-fg">
              {t.nav.area}
            </a>
            <a href="#faq" className="transition hover:text-fg">
              {t.nav.faq}
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <div
              ref={langTrackRef}
              className="kf-lang-track"
              role="group"
              aria-label="Language"
            >
              <span
                className="kf-lang-thumb"
                style={
                  {
                    ["--kf-thumb-x" as string]: `${thumb.x}px`,
                    ["--kf-thumb-w" as string]: String(thumb.w),
                  } as CSSProperties
                }
                aria-hidden
              />
              {LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  ref={(el) => {
                    langBtnRefs.current[l] = el;
                  }}
                  onClick={() => setLang(l)}
                  className={cn("kf-lang-btn", lang === l && "is-on")}
                  aria-pressed={lang === l}
                >
                  {l}
                </button>
              ))}
            </div>
            <a
              href={`tel:${PHONE_TEL}`}
              className="hidden h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-xs font-semibold tracking-[-0.02em] text-primary-fg transition hover:bg-white sm:inline-flex"
            >
              <Phone className="size-3.5" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="pb-28 sm:pb-0">
        <section className="kf-haifa-hero">
          <div className="kf-haifa-hero__media" aria-hidden>
            <picture>
              <source
                type="image/webp"
                srcSet={`${HAIFA.w800} 800w, ${HAIFA.w1080} 1080w, ${HAIFA.w1920} 1920w`}
                sizes="(max-width: 640px) 100vw, (max-width: 1200px) 100vw, 1920px"
              />
              <img
                src={HAIFA.jpg}
                alt=""
                width={1920}
                height={1080}
                fetchPriority="high"
                decoding="async"
                sizes="(max-width: 640px) 100vw, (max-width: 1200px) 100vw, 1920px"
                style={{ aspectRatio: "16 / 9" }}
              />
            </picture>
          </div>
          <div className="kf-haifa-hero__grade" aria-hidden />
          <div className="kf-haifa-hero__glow" aria-hidden />
          <div className="kf-haifa-hero__veil" aria-hidden />
          <div className="kf-haifa-hero__frame" aria-hidden />
          <div className="kf-haifa-hero__noise" aria-hidden />

          <div className="kf-container relative z-10 flex min-h-[inherit] flex-col justify-end pb-14 pt-24 sm:pb-20 sm:pt-28 lg:justify-end lg:pb-24 lg:pt-32">
            <div key={swapTick} className="kf-hero-panel max-w-[34rem]">
              <div className="kf-hero-panel__sheen" aria-hidden />
              <div className="kf-hero-panel__inner">
                <p className="kf-hero-line kf-hero-line--chip">
                  <span className="kf-hero-chip">
                    <span className="kf-hero-chip__rule" aria-hidden />
                    {t.chip}
                  </span>
                </p>

                <h1 className="kf-hero-title mt-5 sm:mt-6">
                  <span className="kf-hero-line kf-hero-line--1 kf-hero-h1a block">
                    {t.h1a}
                  </span>
                  <span className="kf-hero-line kf-hero-line--2 kf-hero-h1b block">
                    {t.h1b}
                  </span>
                </h1>

                <p className="kf-hero-line kf-hero-line--3 kf-hero-sub mt-5 sm:mt-6">
                  {t.sub}
                </p>

                <div className="kf-hero-line kf-hero-line--4 mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:items-center">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="kf-btn-primary w-full sm:w-auto sm:min-w-[10.5rem]"
                  >
                    <Phone className="size-4" />
                    {t.call}
                  </a>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noreferrer"
                    className="kf-btn-secondary w-full sm:w-auto sm:min-w-[10.5rem]"
                  >
                    <MessageCircle className="size-4" />
                    {t.wa}
                  </a>
                </div>

                <div className="kf-hero-line kf-hero-line--5 mt-7 border-t border-white/[0.08] pt-5 sm:mt-8">
                  <div className="kf-proof" role="group" aria-label="Social proof">
                    <a
                      href={MAPS_SHORT}
                      target="_blank"
                      rel="noreferrer"
                      className="kf-proof__google"
                    >
                      <span className="kf-proof__stars" aria-hidden>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="size-3.5 fill-current"
                            strokeWidth={0}
                          />
                        ))}
                      </span>
                      <span className="kf-proof__google-text">
                        {SOCIAL_PROOF.rating ? (
                          <>
                            <strong className="tabular-nums text-fg">
                              {SOCIAL_PROOF.rating.score.toFixed(1)}
                            </strong>
                            <span className="text-fg-subtle">
                              {" "}
                              · {SOCIAL_PROOF.rating.count} {t.proof.reviews}
                            </span>
                          </>
                        ) : (
                          <span>{t.proof.googleCta}</span>
                        )}
                      </span>
                    </a>
                    <span className="kf-proof__sep" aria-hidden />
                    <ul className="kf-proof__signals">
                      <li>{t.proof.price}</li>
                      <li>{t.proof.eta}</li>
                      <li>{t.proof.hours}</li>
                      <li className="hidden sm:list-item">{t.proof.langs}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div
            ref={emergencyRef}
            className="kf-reveal kf-cv kf-container kf-section"
          >
            <p className="kf-section-label">{t.section.signal}</p>
            <h2 className="kf-display mt-4 text-[1.75rem] sm:text-4xl">
              {t.emergencyTitle}
            </h2>
            <p className="kf-body mt-3 max-w-md text-[15px]">{t.emergencySub}</p>
            <div className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4">
              <EmergencyCard
                icon={Car}
                title={t.carTitle}
                body={t.carBody}
                href={`tel:${PHONE_TEL}`}
                cta={t.call}
              />
              <EmergencyCard
                icon={DoorOpen}
                title={t.doorTitle}
                body={t.doorBody}
                href={wa}
                cta={t.wa}
                external
              />
            </div>
          </div>
        </section>

        <section
          id="menu"
          ref={menuRef}
          className="kf-reveal kf-cv kf-container kf-section scroll-mt-24"
        >
          <p className="kf-section-label">{t.section.prices}</p>
          <h2 className="kf-display mt-4 text-[1.75rem] sm:text-4xl">
            {t.menuTitle}
          </h2>
          <p className="kf-body mt-3 max-w-xl text-[15px]">{t.menuSub}</p>

          <div className="kf-price-shell mt-10">
            <div className="kf-menu-toolbar">
              <div className="kf-seg" role="tablist" aria-label={t.menuTitle}>
                {CATS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={cat === c}
                    onClick={() => setCat(c)}
                    className={cn("kf-seg-btn", cat === c && "is-on")}
                  >
                    {c === "all" ? t.filterAll : t.cat[c]}
                  </button>
                ))}
              </div>
              <p className="kf-menu-note">{t.marketNote}</p>
            </div>

            {pickedService ? (
              <div className="kf-quote">
                <div>
                  <p className="kf-quote__label">{t.estimateLabel}</p>
                  <p className="kf-quote__name">
                    {t.serviceName(pickedService)}
                  </p>
                  <p className="kf-quote__price">
                    {t.priceLabel(pickedService)}
                  </p>
                  <p className="kf-quote__hint">{t.menuExact}</p>
                </div>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="kf-btn-primary shrink-0 self-start sm:self-center"
                >
                  <Phone className="size-4" />
                  {t.estimateCta}
                </a>
              </div>
            ) : null}

            <div key={cat} className="kf-menu-list">
              {(cat === "all"
                ? (["car", "door", "key", "safe", "install"] as const)
                : [cat]
              ).map((group) => {
                const rows = filtered.filter((s) => s.category === group);
                if (!rows.length) return null;
                return (
                  <div key={group} className="kf-menu-group">
                    {cat === "all" ? (
                      <p className="kf-menu-group__title">{t.cat[group]}</p>
                    ) : null}
                    {rows.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() =>
                          setPicked(s.id === picked ? null : s.id)
                        }
                        className={cn(
                          "kf-menu-row",
                          picked === s.id && "is-active",
                        )}
                      >
                        <span className="kf-menu-row__name">
                          {t.serviceName(s)}
                        </span>
                        <span className="kf-menu-row__price">
                          {t.priceLabel(s)}
                        </span>
                        <span className="kf-menu-row__meta">{t.menuExact}</span>
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="kf-band">
          <div
            id="how"
            ref={howRef}
            className="kf-reveal kf-cv kf-container kf-section scroll-mt-24"
          >
            <p className="kf-section-label">{t.section.how}</p>
            <h2 className="kf-display mt-4 text-[1.75rem] sm:text-4xl">
              {t.howTitle}
            </h2>
            <ol className="mt-12 grid gap-4 sm:grid-cols-3">
              {t.steps.map((step, i) => (
                <li key={step.t} className="kf-panel p-6">
                  <p className="text-xs font-medium tabular-nums text-fg-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-3 text-[15px] font-semibold tracking-[-0.02em] text-fg">
                    {step.t}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                    {step.d}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section>
          <div
            id="area"
            ref={areaRef}
            className="kf-reveal kf-cv kf-container kf-section scroll-mt-24"
          >
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="kf-section-label">{t.section.area}</p>
                <h2 className="kf-display mt-4 text-[1.75rem] sm:text-4xl">
                  {t.areaTitle}
                </h2>
                <p className="kf-body mt-3 text-[15px]">{t.areaBody}</p>
                <ul className="mt-6 flex flex-wrap gap-x-1 gap-y-2">
                  {t.areas.map((a) => (
                    <li
                      key={a}
                      className="text-[13px] text-fg-muted before:me-2 before:text-white/20 before:content-['·'] first:before:content-none"
                    >
                      {a}
                    </li>
                  ))}
                </ul>
                <a
                  href={MAPS_SHORT}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition hover:text-fg"
                >
                  <MapPin className="size-4" />
                  Google Maps
                  <ChevronRight className="size-4 opacity-70" />
                </a>
              </div>
              <div className="kf-panel overflow-hidden">
                <img
                  src={HAIFA.w800}
                  alt={t.nightCaption}
                  className="h-full min-h-[220px] w-full object-cover object-[50%_58%] saturate-[0.88] contrast-[1.04]"
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="kf-band">
          <div
            id="faq"
            ref={faqRef}
            className="kf-reveal kf-cv kf-container kf-section scroll-mt-24"
          >
            <p className="kf-section-label">{t.section.faq}</p>
            <h2 className="kf-display mt-4 text-[1.75rem] sm:text-4xl">
              {t.faqTitle}
            </h2>
            <div className="mt-10 divide-y divide-white/[0.06] rounded-2xl border border-white/[0.07] bg-bg-elevated">
              {t.faqs.map((item, i) => {
                const open = openFaq === i;
                return (
                  <div key={item.q} className={cn("kf-faq", open && "is-open")}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start sm:px-6"
                    >
                      <span className="text-sm font-medium tracking-[-0.02em] text-fg">
                        {item.q}
                      </span>
                      <ChevronRight
                        className={cn(
                          "size-4 shrink-0 text-fg-subtle transition-transform",
                          open && "rotate-90",
                        )}
                      />
                    </button>
                    <div className="kf-faq__panel">
                      <p className="px-5 pb-4 text-sm leading-relaxed text-fg-muted sm:px-6">
                        {item.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="kf-container kf-section">
          <div className="mx-auto max-w-xl">
            <LeadForm lang={lang} serviceId={picked} />
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-white/[0.055]">
          <div className="absolute inset-0" aria-hidden>
            <img
              src={HAIFA.w800}
              alt=""
              className="h-full w-full object-cover object-[50%_58%] opacity-40 saturate-[0.75]"
              loading="lazy"
              decoding="async"
              width={800}
              height={450}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-bg/50" />
          </div>
          <div className="kf-container relative kf-section">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="kf-display text-[1.75rem] sm:text-4xl">
                {t.finalTitle}
              </h2>
              <p className="kf-body mt-3 text-[15px]">{t.finalSub}</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="kf-btn-primary w-full sm:w-auto"
                >
                  <Phone className="size-4" />
                  {PHONE_DISPLAY}
                </a>
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                  className="kf-btn-secondary w-full sm:w-auto"
                >
                  <MessageCircle className="size-4 text-accent" />
                  {t.wa}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.055] py-12 pb-28 sm:pb-14">
        <div className="kf-container flex flex-col items-center gap-4 text-center">
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-sm font-semibold tracking-[-0.04em] text-fg">
              KeyForce
            </span>
            <span className="text-xs text-fg-subtle">{t.footerNote}</span>
          </div>
          <p className="kf-meta">{PHONE_DISPLAY}</p>
          <nav className="flex flex-wrap items-center justify-center gap-4 text-xs text-fg-subtle">
            <a href="#privacy" className="transition hover:text-fg">
              {t.privacy}
            </a>
            <a
              href={MAPS_SHORT}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-fg"
            >
              Google Maps
            </a>
            <a href={`tel:${PHONE_TEL}`} className="transition hover:text-fg">
              {PHONE_DISPLAY}
            </a>
            <span className="text-fg-subtle/80">keyforce.co.il</span>
          </nav>
          <section
            id="privacy"
            className="mt-6 max-w-lg scroll-mt-24 rounded-2xl border border-white/[0.06] bg-bg-elevated/60 px-5 py-4 text-start"
          >
            <h2 className="text-sm font-semibold tracking-[-0.02em] text-fg">
              {t.privacyTitle}
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">
              {t.privacyBody}
            </p>
          </section>
        </div>
      </footer>

      <div className="kf-sticky-bar fixed inset-x-0 bottom-0 z-50 border-t border-white/[0.08] bg-[#070809]/94 sm:hidden pb-[env(safe-area-inset-bottom)]">
        <div className="flex gap-2 p-2.5">
          <a
            href={`tel:${PHONE_TEL}`}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-md bg-primary text-sm font-semibold tracking-[-0.02em] text-primary-fg transition active:opacity-90"
          >
            <Phone className="size-4" />
            {t.call}
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-md border border-white/12 bg-transparent text-sm font-semibold tracking-[-0.02em] text-fg transition active:opacity-90"
          >
            <MessageCircle className="size-4" />
            {t.wa}
          </a>
        </div>
      </div>
    </div>
  );
}

function EmergencyCard({
  icon: Icon,
  title,
  body,
  href,
  cta,
  external,
}: {
  icon: typeof Car;
  title: string;
  body: string;
  href: string;
  cta: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group border border-white/[0.07] bg-bg-elevated p-6 sm:p-7 rounded-lg transition hover:border-white/12"
    >
      <span className="flex size-9 items-center justify-center rounded-md border border-white/[0.08] text-fg-muted">
        <Icon className="size-4" />
      </span>
      <p className="mt-5 text-[15px] font-semibold tracking-[-0.02em] text-fg">
        {title}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-fg-muted">{body}</p>
      <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-fg">
        {cta}
        <ChevronRight className="size-4 text-fg-subtle" />
      </p>
    </a>
  );
}
