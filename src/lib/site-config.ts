/**
 * Production site identity — single source of truth.
 * Domain: keyforce.co.il · Google Business: maps short link
 */

export const SITE_DOMAIN = "keyforce.co.il";
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const SITE_NAME = "KeyForce";

/** Google Maps / Business Profile */
export const MAPS_SHORT = "https://maps.app.goo.gl/gvcwALtPQ5ZQxLd98";
export const MAPS_PLACE =
  "https://www.google.com/maps/place/KeyForce/@31.9836999,34.9142565,17z/";

/** From Google place pin (listing KeyForce) */
export const GEO = {
  latitude: 31.9836999,
  longitude: 34.9142565,
} as const;

export const PHONE_DISPLAY = "055-569-1555";
export const PHONE_TEL = "+972555691555";
export const PHONE_E164 = "+972-55-569-1555";
export const WA_BASE = "https://wa.me/972555691555";

/**
 * Social proof — only put REAL numbers here.
 * rating: null until Google Business has public reviews worth showing.
 * When you have them: { score: 4.9, count: 47 }
 */
export const SOCIAL_PROOF = {
  rating: null as null | { score: number; count: number },
  /** Verified operational signals (not vanity metrics) */
  signals: {
    etaMin: 30,
    coverage: "Haifa · Krayot",
    languages: ["he", "ru", "en"] as const,
    hours: "24/7",
    priceBefore: true,
  },
} as const;
