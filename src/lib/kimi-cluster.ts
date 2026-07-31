export type ClusterDoc = {
  id: string;
  title: string;
  titleRu: string;
  when: string;
  order: number;
  body: string;
};

export const CLUSTER_DOCS: ClusterDoc[] = [
  { id: 'design-xai', title: 'Design xAI', titleRu: 'Design + меню +25%', when: 'Без 350, без founder', order: 0, body: `DESIGN + INTERFACE · xAI-grade · KeyForce Israel
Отвечай на русском.

PROJECT: KF-CORE · Vercel keyforce-israel · НЕ keyforce-os
Phone +972-55-569-1555 · WA wa.me/972555691555

## ЖЁСТКИЕ ЗАПРЕТЫ
- НЕТ бейджа / текста «₪350» / «עבודה ממוצעת ₪350»
- НЕТ блока основателя / founder / «о нас — я основал»
- НЕТ purple, emoji chrome, mesh gradients
- НЕТ фейковых отзывов и «#1»

## Trust chips (вместо ₪350)
מחיר לפני העבודה · ~30 דק׳ · 24/7

## МЕНЮ УСЛУГ (реальные прайсы IL + 25%)
Формула: clientPrice = marketMid × 1.25; диапазон = marketFrom/To × 1.25
Точная цена — в звонке. На сайте — меню диапазонов.

1. פריצת רכב — рынок ₪300–500 → клиент ₪375–625
2. פריצת רכב פרימיום — ₪500–800 → ₪625–1000
3. פריצת דלת שננעלה — ₪150–250 → ₪188–313
4. דלת פלדה/משוריינת — ₪250–380 → ₪313–475
5. החלפת צילינדר — ₪400–620 → ₪500–775
6. שחזור מפתח בסיסי — ₪600–1000 → ₪750–1250
7. מפתח+שלט — ₪1000–1500 → ₪1250–1875
8. keyless — ₪1500–2200 → ₪1875–2750
9. קידוד שלט — ₪300–450 → ₪375–563
10. חילוץ מפתח שבור — ₪300–700 → ₪375–875
11. כספת ביתית — от ₪500 → от ₪625
12. מנעול חכם — ₪1200–2900 → ₪1500–3625

Источники рынка: keyforme, locksmith-chadik, procar, yakerson-m, manulanfix.

## UI
- Dark frontier, one teal accent, solid H1
- Sticky nav + sticky mobile Call|WA
- Section «תפריט שירותים» with full menu above
- Demand order: auto unlock + door first
- HE RTL + RU + EN
- No founder section anywhere

## DoD
Console clean · full page · menu visible · no ₪350 · no founder · build ok · deploy keyforce-israel
` },
  { id: 'fix-audit', title: 'FIX PROD', titleRu: 'Fix Prod Audit', when: 'P0 crash + full port', order: 1, body: `REPAIR / PORT — KeyForce Locksmith Israel (production audit 2026-07-31)
Отвечай оператору только на русском.

════════════════════════════════════
PROJECT_CODE: KF-CORE (locksmith public site)
PRODUCTION_URL: https://keyforce-israel.vercel.app/
FULL_REFERENCE_URL: https://dnkfxowh5u75u.kimi.page/
VERCEL_PROJECT: keyforce-israel  (фактический prod; НЕ keyforce-os)
НЕ ТРОГАЙ: keyforce-os
════════════════════════════════════

## Диагноз (проверено, честность 100%)

### P0 — прод = урезанный / крашащийся билд
- Prod bodyText ~200 символов, scrollHeight ≈ viewport (один экран).
- Full на kimi.page: ~2350+ символов текста, scrollHeight ~5800px, полный маркетинг.
- **Критичный runtime error на проде:** \`ReferenceError: Tag is not defined\`
  → React падает после hero → ниже hero «пропадает» контент.
- Это НЕ «просто не задеплоили». Это **сломанный bundle** / missing import компонента \`Tag\` (или опечатка JSX \`<Tag\`).

### P1 — заголовок «מנעולן בחיפה.» плохо читается
- Тёмный текст на тёмном / градиент без fallback color.
- Нужен solid \`color\` + optional gradient only if contrast holds.

### P2 — SEO / routing
- robots.txt → 404
- sitemap.xml → 404
- /price и любые deep paths → 404 (нужен SPA rewrite в vercel.json если client router)
- site: в Google пусто

### Что уже ОК
- Сайт не белый экран (hero жив)
- RTL ok
- WhatsApp → wa.me/972555691555
- Телефон +972-55-569-1555 / 055-569-1555
- title SEO-ориентированный

## Источник правды для контента
Открой FULL_REFERENCE_URL и **портируй 1:1 структуру** (не выдумывай заново):
- Nav: מחיר · איך זה עובד · אזור שירות · למנעולנים · מי אנחנו
- Lang switch: HE / RU / EN
- Badges: תפריט שירותים · ~30 דקות
- Все секции ниже fold (~5000px продающего контента)
- B2B блок למנעולנים
- CTA: חייג עכשיו + WhatsApp

## План фикса (минимальный diff, потом polish)

### Stage 1 — Stop the crash (P0)
1. Найди \`Tag\` без import / wrong name (Badge? Chip? span?).
2. Почини import или замени на существующий UI-компонент.
3. \`npm run build\` + preview: **console clean**, scrollHeight >> 900, все секции в DOM.
4. Не создавай новый Vercel project.

### Stage 2 — Port full page if code incomplete
Если в git только hero-stub:
- Перенеси разметку/стили/i18n с working kimi.page version (если есть в истории чата/артефактах).
- Сохрани телефон/WA/copy; не ломай conversion.

### Stage 3 — Contrast (P1)
- Hero H1: явный светлый цвет на тёмном (например #F5F5F4 / #FAFAFA).
- Проверь градиентный text: всегда \`color\` fallback.

### Stage 4 — Vercel contract (P2)
vercel.json для Vite SPA:
\`\`\`json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
\`\`\`
Добавь public/robots.txt + public/sitemap.xml (абсолютные URL на production domain).
Output: \`dist\`. Project: **keyforce-israel** only.

### Stage 5 — Ship
- Deploy → тот же project keyforce-israel
- Верни: production URL, commit/PR name, что починено
- Чеклист:
  - [ ] Console: 0 errors (нет Tag is not defined)
  - [ ] Scroll > 4000px, секции цена/שבת/B2B на месте
  - [ ] HE/RU/EN
  - [ ] Nav работает
  - [ ] robots.txt 200, sitemap 200
  - [ ] /price не 404 plain (SPA ok)
  - [ ] H1 читаем
  - [ ] WA + tel ok

## Запреты
- Не трогать keyforce-os
- Не создавать keyforce-core-2 / untitled
- Не фейковые отзывы/рейтинги
- Не secrets в VITE_*
- Не «переписать с нуля» если достаточно починить Tag + port sections

## Если GitHub недоступен
1. Выдай полный fixed codebase zip/files здесь.
2. Чёткий список файлов что заменить.
3. Команды: build → deploy Vercel CLI/dashboard на keyforce-israel.

Начни с поиска \`Tag is not defined\` и полного diff.
` },
  { id: 'map', title: 'MAP', titleRu: 'Карта', when: 'Names/URLs', order: 2, body: `# KEYFORCE — единая карта (post-audit 2026-07-31)

> **Одна правда.** Противоречит чату — прав этот файл.

## Продукты

| Код | Что | Vercel name | URL |
|-----|-----|-------------|-----|
| **KF-CORE** | מנעולן בחיפה 24/7 public site | **keyforce-israel** | https://keyforce-israel.vercel.app/ |
| **KF-OS** | Command center (этот app) | **keyforce-os** | builder / отдельный deploy |
| Full ref | Рабочая полная версия Core | (kimi.page, не Vercel) | https://dnkfxowh5u75u.kimi.page/ |

## Критично (аудит Kimi + re-verify)

1. **P0** prod: \`ReferenceError: Tag is not defined\` → hero-only
2. Full content жив на kimi.page (~5800px): nav, HE/RU/EN, ₪350, B2B
3. **Не создавать** второй project \`keyforce-core\` — prod уже **keyforce-israel**
4. OS никогда не перезаписывать locksmith-сайтом

## Kimi protocol

\`\`\`
PROJECT_CODE: KF-CORE
VERCEL_PROJECT: keyforce-israel
REF: https://dnkfxowh5u75u.kimi.page/
НЕ ТРОГАЙ: keyforce-os
\`\`\`

Fix pack: \`PASTE-FIX-PROD-AUDIT.txt\` (Cluster → Fix Prod Audit)

## Contacts
- +972-55-569-1555
- https://wa.me/972555691555
` },
  { id: 'master', title: 'Master', titleRu: 'Master', when: 'Scope', order: 3, body: `# KEYFORCE × KIMI — MASTER CLUSTER
## Engineering brief as a senior product + design + eng team would write it
### Honesty level: 100% · Scope: one public product site that can win clients in Israel

---

## 0. How to use this file (read first)

This is **not** a magic spell. It is a **controlled build packet**.

| Step | What you do in Kimi | Why |
|------|---------------------|-----|
| 1 | New **Agent** chat (not random chat if Agent available) | Long build needs Agent tools |
| 2 | Paste **§1–§10** (Master Spec) first | Scope lock |
| 3 | Then paste **PHASE A** only | Architecture before code |
| 4 | After A done → **PHASE B** | Implementation |
| 5 | After B done → **PHASE C** | Polish + QA + ship |
| 6 | If something breaks → **REPAIR** block only | Don't restart whole product |

**Hard rules for the human operator (you):**
1. This cluster builds **ONE** surface: the **KeyForce public product site** (marketing + working demo). Not a second product. Not KeyForce OS admin. Not a dashboard clone of this file.
2. Do **not** paste old archived landing drafts into the same chat.
3. Do **not** start Swarm until Phase A is accepted (structure clear).
4. Export / download code after every major phase (IP is yours; chat is not a vault).
5. If Kimi invents fake metrics, fake clients, or fake “#1 in Israel” claims — reject and repair.

**Honest limits (do not ignore):**
- Kimi can ship a **strong demo-quality site** fast. It is **not** a free senior full-stack team with security audit, legal review, or production ops.
- Real payments (Stripe/Cardcom/Meshulam), real CRM, real Hebrew legal pages, and real backend auth need **your** accounts + follow-up. This brief allows **honest demo modes**, not fake “connected” lies.
- “Best in Israel” is a **positioning target**, not a fact. UI must feel premium; copy must stay claim-safe.
- Hebrew RTL is easy to break. Prefer **solid bilingual (HE/RU) with EN** and working RTL layout over broken triple perfection.
- Beauty without working flows = marketing trash. Working flows without beauty = hard to sell in IL premium segment. You need **both**.

---

## 1. ROLE (who Kimi is in this run)

You are a **joint team**:
- Staff product engineer (ships)
- Principal product designer (taste, hierarchy, anti-slop)
- Growth-minded frontend lead (conversion, clarity)
- Bilingual (HE/RU/EN) UX writer for Israel

You are **not**:
- a hype agency
- a slide deck generator
- a “50-page plan, zero product” consultant

**Output language to the operator:** Russian only (explanations).  
**Product UI languages:** Hebrew primary, Russian secondary, English tertiary.

---

## 2. PRODUCT TRUTH (what KeyForce is in this build)

**Project code:** \`KF-CORE\` · **Primary Bet** · public website v1  
**One-sentence north star (use exactly unless operator updates):**

> KeyForce помогает малому и среднему бизнесу в Израиле делать работу с ИИ **быстрее и спокойнее** — через интерфейс, который **понятен с первого экрана** и выглядит на уровне сильных мировых продуктов.

**Audience (buyers):**
- SMB owners / ops leads in Israel
- Often Hebrew day-to-day; large RU-speaking segment; EN for international/tech
- Busy, skeptical of AI hype, sensitive to polish and trust

**Job-to-be-done of this site:**
1. In 10 seconds: understand what KeyForce does.
2. In 60 seconds: believe it is **useful**, not a toy.
3. In 2 minutes: try a **working mini-demo**.
4. Leave contact / waitlist / WhatsApp intent with low friction.

**Competitive honesty:**
- Nearby noise: generic AI agencies, chatbot builders, tools like marketplaces (e.g. vertical AI portals).
- Your wedge: **convenience density + visual seriousness**. Not “we have GPT too”.

---

## 3. DEFINITION OF DONE (ship only if all true)

### Product
- [ ] One clear value proposition above the fold (no buzzword salad)
- [ ] Working **interactive demo** (not a screenshot of a demo)
- [ ] Pricing section uses **Israel-realistic ₪** logic: show packages that a human could actually buy; no fake $9 global SaaS cosplay without context
- [ ] Lead capture works end-to-end in **demo mode** (validation + success state + stored locally or mailto) and labels itself honestly if not connected to a real backend
- [ ] Language switch HE / RU / EN works; **HE is RTL**
- [ ] Mobile 390px: no horizontal scroll, primary CTA always reachable
- [ ] Empty / loading / error states exist for demo + form
- [ ] Live deploy URL returned

### Design quality bar
- [ ] Looks like a deliberate premium product site (Linear / Vercel / Stripe-level restraint — **not** a clone)
- [ ] Anti-AI-slop pass (see §6)
- [ ] One accent color system, real icons (Lucide), real type hierarchy
- [ ] Micro-motion only where it helps (150–250ms, respect reduced-motion)

### Engineering honesty
- [ ] No fake “live users: 12,482” counters
- [ ] No “SOC2 certified” / “bank-grade” claims unless true
- [ ] No broken buttons
- [ ] Production build path clean if stack supports it
- [ ] README in repo: how to run, what is demo vs real, env vars list

---

## 4. SCOPE LOCK (build this / do not build that)

### BUILD (v1)
1. **Marketing shell:** Hero, problem, solution, how it works, demo, social proof **framework** (honest placeholders or operator-supplied quotes only), pricing, FAQ, footer
2. **Working mini-product demo:** 1 primary flow a client can click through (example: “опиши задачу бизнеса → получи 3 готовых AI-действия + черновик сообщения клиенту” with editable inputs and copy buttons)
3. **Lead system:** form (name, business type, phone/WhatsApp or email, language) + success UX
4. **i18n:** HE / RU / EN strings for all visible chrome
5. **Responsive:** 390 → 768 → 1200+

### DO NOT BUILD in v1
- Multi-tenant SaaS backend
- Real LLM API keys in client bundle
- Fake admin analytics empire
- Blog CMS
- Second product brand
- Crypto / token / “AI agents swarm” theater unless it is a **real** user benefit
- Dark patterns (forced signup to see price)

---

## 5. RECOMMENDED TECH (best practical choices — with honesty)

Pick **one** stack and finish. Prefer what you can ship cleanly in-browser.

### Preferred (default)
- **React 18/19 + TypeScript + Vite**
- **Tailwind CSS** (design tokens in one place)
- **lucide-react** icons
- Light state: React state or zustand (no Redux ceremony)
- Routing: React Router or simple section page if single-page marketing is enough
- i18n: small dictionary object + \`dir="rtl"\` for HE (don’t over-engineer i18next unless already natural)

### Acceptable alternatives
- Next.js App Router **only if** you truly need SSR/SEO and can deploy cleanly
- Astro + React islands for marketing-first (good performance) **if** demo still fully works

### Avoid for this v1
- Heavy CMS
- Unstyled MUI default look
- Random UI kits stacked together
- Purple gradient “AI startup” template aesthetic
- Embedding a real OpenAI/Moonshot key in frontend (security fail)

### Demo AI honesty
For the interactive demo, **simulate a high-quality deterministic assistant** with excellent UX (structured outputs, streaming-like progressive reveal, editable results).  
If you wire a real model API, it must be via env + server/proxy pattern — never expose secrets.  
Label UI: «Демо-режим» when results are local/simulated. Clients respect honesty more than fake magic.

---

## 6. DESIGN SYSTEM (non-negotiable)

### Brand feel
- Dark premium base **or** clean light editorial — choose **one** and commit
- KeyForce should feel: calm, precise, expensive-in-a-quiet-way, Israeli-practical
- Accent: one cool signal color (teal/cyan OR deep electric blue). **Not purple-by-default.**

### Tokens (define once)
- bg / surface / elevated
- fg / muted / subtle
- accent / accent-soft
- border / border-strong
- success / warn / danger
- radius scale: sm/md/lg
- spacing: 4/8 rhythm
- type: 1–2 families max (e.g. quality sans for UI; optional display for hero only)

### Anti-slop blacklist
- No giant mesh gradients as content substitute
- No emoji-as-icons
- No 3D floating robot heroes unless custom and tasteful (default: skip)
- No lorem ipsum in final
- No 5 CTAs fighting on one screen
- No glassmorphism everywhere
- No random blob backgrounds

### Layout
- max content width ~1120–1200px
- Hero: headline + sub + primary CTA + secondary CTA + product visual/demo entry
- Sections with breathing room; not a wall of cards

### Motion
- Hover/press opacity/transform only
- No layout thrash
- \`prefers-reduced-motion: reduce\` disables non-essential motion

---

## 7. INFORMATION ARCHITECTURE

Single page is OK if navigation anchors are crisp. Or multi-route:

| Route / Section | Purpose |
|-----------------|---------|
| \`/\` Hero + value | 10-second understanding |
| Problem | Pain of messy AI tools / no Hebrew-first UX |
| Solution | KeyForce convenience model |
| How it works | 3 steps max |
| Live demo | Trust through use |
| Pricing | Clear ₪ packages |
| FAQ | Objection handling |
| Contact / Waitlist | Conversion |
| Legal stub | Privacy note (honest short), not fake 40-page policy |

### Suggested pricing presentation (Israel-realistic, honest framing)
Use packages that map to real service reality (adjust numbers only if operator supplies final):

1. **Start** — landing + AI-assist setup for small business (one-time project range, ₪)
2. **Growth** — site + bot/automation + monthly care
3. **Pro** — full funnel + priority support

Show:
- price in **₪**
- what’s included / not included
- optional note: +מע״מ where relevant
- no fake “unlimited AGI”

(If operator has KeyForce OS pricing engine numbers, align packages to those — don’t invent $29/mo Silicon Valley defaults.)

---

## 8. COPY RULES (HE / RU / EN)

### Tone
- Clear, adult, confident, short sentences
- No “революционный прорыв нейросетей”
- Prefer: time saved, fewer mistakes, calmer ops, nicer client-facing output

### Claim safety
Allowed: “designed for Israeli SMB”, “Hebrew-first”, “focus on convenience and craft”
Not allowed without proof: “#1”, “best in Israel”, “used by 10,000 companies”, “guaranteed revenue”

### Microcopy that must exist
- Primary CTA (e.g. “נסו את הדמו” / “Попробовать демо” / “Try demo”)
- Secondary CTA (WhatsApp or “Get a quote”)
- Form errors in the active language
- Demo empty state
- Success state after lead submit

---

## 9. INTERACTIVE DEMO SPEC (must fully work)

**Name:** KeyForce Assist (demo)

**User flow:**
1. Choose business type (clinic / restaurant / real estate / services / other)
2. Enter a real pain in one sentence (placeholder examples per type)
3. Press generate
4. Show progressive result panels:
   - 3 recommended AI actions (titles + why)
   - 1 client-ready message draft (editable)
   - 1 checklist for this week
5. Buttons: Copy, Regenerate, “Send to KeyForce” (scrolls to lead form with fields prefilled)

**Quality bar for demo content:**
- Specific, not generic
- Business-flavored Hebrew/Russian depending on UI language
- Editable fields prove it’s a tool, not a video

---

## 10. QUALITY GATES BEFORE YOU SAY “DONE”

1. Click every button on mobile + desktop
2. Switch all 3 languages on hero, nav, demo, pricing, form
3. HE: verify RTL (text alignment, chevrons, margins)
4. Form: empty submit → errors; valid submit → success
5. Lighthouse-ish common sense: no huge uncompressed decoy assets
6. Console: no red errors
7. Return to operator:
   - live URL
   - what is demo vs real
   - how to export code
   - top 5 next steps for real backend (short)

---

# PHASE A — ARCHITECTURE & UX (run alone first)

\`\`\`
PHASE A — KeyForce public site (KF-CORE)

Соблюдай MASTER CLUSTER §1–§10. Отвечай оператору только на русском.

Задача этой фазы: НЕ писать весь сайт сразу. Сначала зафиксировать решение.

Выдай:
1) Короткий product brief (5–8 строк)
2) Sitemap / sections
3) Design tokens proposal (цвета, шрифты, radius) — anti-slop
4) Wireframe-описания hero + demo flow (текстом, чётко)
5) Tech choice (один стек) + почему
6) Список рисков (RTL, fake claims, demo honesty) + как закроем
7) Definition of Done checklist (галочки)

Спроси оператора только если без ответа нельзя собрать north star.
Если north star уже дан в master — не переспрашивай, строй от него.

Не генерируй полный код в Phase A.
\`\`\`

---

# PHASE B — BUILD (after A accepted)

\`\`\`
PHASE B — BUILD KeyForce public site (KF-CORE)

Соблюдай MASTER CLUSTER. Отвечай на русском. UI: HE primary + RU + EN, HE=RTL.

Сделай полностью работающий продукт-сайт:
- marketing sections
- working interactive demo (см. §9)
- lead form with honest success state
- pricing in ₪
- language switcher
- mobile-first polish
- deploy live

Всё actually usable. Никаких мёртвых кнопок.
Никаких фейковых метрик и “#1 in Israel”.
Если demo локальный — явно «Демо-режим».

В конце:
- live URL
- что сделано / что demo
- как скачать код
\`\`\`

---

# PHASE C — HARDEN (polish like a real team)

\`\`\`
PHASE C — HARDEN KeyForce site

Не добавляй новые большие фичи.
Сделай ещё красивее и спокойнее (human polish, anti-slop).
Почини UX-трение:
- spacing rhythm
- type hierarchy
- CTA contrast
- demo clarity
- form validation copy HE/RU/EN
- mobile 390 overflow
- reduced-motion
- empty/loading/error

Прогони quality gates §10.
Верни diff по смыслу (что улучшил) + URL.
\`\`\`

---

# REPAIR (when broken — paste only this + error)

\`\`\`
REPAIR MODE — KeyForce KF-CORE

Не переписывай весь проект с нуля.
1) Назови 1–3 корневые причины бага
2) Исправь минимальным diff
3) Проверь mobile + language switch + demo + form
4) Краткий отчёт на русском
Симптом: [ОПЕРАТОР ВСТАВЛЯЕТ]
\`\`\`

---

# SINGLE-SHOT (only if you must do one Agent message)

Use when you cannot run phases. Quality usually lower than A→B→C, but better than a vague prompt.

\`\`\`
Ты — joint team: staff eng + principal design + IL growth frontend.
Построй и задеплой LIVE полностью usable сайт KeyForce (KF-CORE).

NORTH STAR:
KeyForce помогает SMB в Израиле работать с ИИ быстрее и спокойнее — через интерфейс, понятный с первого экрана, с уровнем сильных мировых продуктов.

ТРЕБОВАНИЯ:
- React+TS+Vite+Tailwind (или сопоставимый чистый стек)
- HE primary (RTL) + RU + EN
- Hero, problem, solution, how it works, WORKING demo, pricing ₪, FAQ, lead form
- Demo: business type → pain → 3 actions + editable client message + checklist + copy
- Honest demo labeling; no fake metrics; no “#1 Israel”
- Anti-AI-slop, premium quiet design, one accent, Lucide icons
- Mobile 390 perfect; no dead buttons
- Deploy live; return URL + what is demo vs real + export instructions
Отвечай оператору только на русском.
\`\`\`

---

# OPERATOR CHECKLIST (you, not Kimi)

Before paste:
- [ ] Primary Bet is still KeyForce Core (not an old draft)
- [ ] You will not mix this chat with client-site #4
- [ ] You know your contact channel (WhatsApp number / email) to put in footer — insert real one when you have it

After ship:
- [ ] Click demo yourself on phone
- [ ] Send URL to 1 real person in Israel for 5-min reaction
- [ ] Export code to your drive
- [ ] Log credits used in KeyForce OS → Kimi Ops against \`KF-CORE\`

---

# APPENDIX — Optional real contact placeholders

Replace before final client-facing share:
- WhatsApp: \`+972-XX-XXX-XXXX\`
- Email: \`hello@keyforce.example\` → your real domain when ready
- Company legal name / city: operator-supplied

Until replaced, use neutral “Contact KeyForce” without inventing a fake Tel Aviv address or registration number.

---

*End of cluster. This file is the source of truth for Kimi runs on KF-CORE public site v1.*
` },
  { id: 'phase-a', title: 'A', titleRu: 'Phase A', when: 'Arch', order: 4, body: `PHASE A — KeyForce public site (KF-CORE)

Соблюдай полный KEYFORCE-KIMI-CLUSTER (Master Spec §1–§10). Отвечай оператору только на русском.

Задача этой фазы: НЕ писать весь сайт сразу. Сначала зафиксировать решение.

Выдай:
1) Короткий product brief (5–8 строк)
2) Sitemap / sections
3) Design tokens proposal (цвета, шрифты, radius) — anti-slop
4) Wireframe-описания hero + demo flow (текстом, чётко)
5) Tech choice (один стек) + почему
6) Список рисков (RTL, fake claims, demo honesty) + как закроем
7) Definition of Done checklist (галочки)

NORTH STAR (не переспрашивай):
KeyForce помогает малому и среднему бизнесу в Израиле делать работу с ИИ быстрее и спокойнее — через интерфейс, который понятен с первого экрана и выглядит на уровне сильных мировых продуктов.

Не генерируй полный код в Phase A.
` },
  { id: 'phase-b', title: 'B', titleRu: 'Phase B', when: 'Build', order: 5, body: `PHASE B — BUILD KeyForce public site (KF-CORE)

Соблюдай KEYFORCE-KIMI-CLUSTER Master Spec + KEYFORCE-MAP.
Отвечай на русском. UI: HE primary + RU + EN, HE=RTL.

PROJECT_CODE: KF-CORE
VERCEL_PROJECT_NAME: keyforce-core
НЕ ТРОГАЙ / НЕ ПЕРЕПИСЫВАЙ: keyforce-os

Сделай полностью работающий продукт-сайт:
- marketing sections (hero, problem, solution, how it works, demo, pricing ₪, FAQ, contact)
- working interactive demo:
  business type → pain sentence → generate → 3 AI actions + editable client message + weekly checklist + Copy/Regenerate + prefill lead form
- lead form with validation + honest success state
- language switcher HE/RU/EN, Hebrew RTL
- mobile-first (390px no overflow)
- deploy LIVE only to Vercel project name: keyforce-core

Стек: React + TypeScript + Vite + Tailwind + lucide-react.
Output: dist + vercel.json SPA rewrite to index.html
Всё actually usable. Никаких мёртвых кнопок.
Никаких фейковых метрик и "#1 in Israel".
Если demo локальный — явно «Демо-режим».
Не expose API keys в frontend.
Не создавай untitled / kimi-app / random Vercel projects.

В конце:
- production URL (keyforce-core)
- project name
- что сделано / что demo
- как скачать код
- top 5 next steps для реального backend (коротко)
` },
  { id: 'phase-c', title: 'C', titleRu: 'Phase C', when: 'Harden', order: 6, body: `PHASE C — HARDEN KeyForce site (KF-CORE)

Не добавляй новые большие фичи.
Сделай ещё красивее и спокойнее (human polish, anti-slop).
Почини UX-трение:
- spacing rhythm
- type hierarchy
- CTA contrast
- demo clarity
- form validation copy HE/RU/EN
- mobile 390 overflow
- reduced-motion
- empty/loading/error

Quality gates:
1) Click every button desktop+mobile
2) All 3 languages on hero/nav/demo/pricing/form
3) HE RTL correct
4) Form empty → errors; valid → success
5) Console clean
6) No fake claims

Верни: что улучшил + live URL. Ответ на русском.
` },
  { id: 'deploy', title: 'Deploy', titleRu: 'Deploy', when: 'Vercel', order: 7, body: `DEPLOY CONTRACT — Vercel (KeyForce) · post-audit

Ты деплоишь ТОЛЬКО:

PROJECT_CODE: KF-CORE
VERCEL_PROJECT_NAME: keyforce-israel
PRODUCTION_URL: https://keyforce-israel.vercel.app/
FULL_REFERENCE: https://dnkfxowh5u75u.kimi.page/
НЕ ТРОГАЙ: keyforce-os

ПРАВИЛА:
1. Не создавай keyforce-core / untitled / kimi-app — prod уже keyforce-israel.
2. P0 на проде: ReferenceError Tag is not defined → чини, не новый project.
3. Source of truth full UI = kimi.page reference.
4. Vite: output dist + SPA rewrites в vercel.json.
5. После deploy: production URL + console clean + scroll > 4000px.
6. Нет secrets в VITE_*.
7. Ответ на русском.
` },
  { id: 'single', title: 'Single', titleRu: 'Single', when: 'Emergency', order: 8, body: `Ты — joint team: staff eng + principal design + IL growth frontend.
Построй и задеплой LIVE полностью usable сайт KeyForce (KF-CORE).

NORTH STAR:
KeyForce помогает SMB в Израиле работать с ИИ быстрее и спокойнее — через интерфейс, понятный с первого экрана, с уровнем сильных мировых продуктов.

ТРЕБОВАНИЯ:
- React+TS+Vite+Tailwind (или сопоставимый чистый стек)
- HE primary (RTL) + RU + EN
- Hero, problem, solution, how it works, WORKING demo, pricing ₪, FAQ, lead form
- Demo: business type → pain → 3 actions + editable client message + checklist + copy
- Honest demo labeling; no fake metrics; no “#1 Israel”
- Anti-AI-slop, premium quiet design, one accent, Lucide icons
- Mobile 390 perfect; no dead buttons
- Deploy live; return URL + what is demo vs real + export instructions

Честность 100%: не ври про сертификаты, клиентов, SOC2, “bank-grade”.
Если нет реального backend — demo-режим + local/mailto lead, явно подписано.

Отвечай оператору только на русском.
` },
  { id: 'repair', title: 'Repair', titleRu: 'Repair', when: 'Bug', order: 9, body: `REPAIR MODE — KeyForce KF-CORE

Не переписывай весь проект с нуля.
1) Назови 1–3 корневые причины бага
2) Исправь минимальным diff
3) Проверь mobile + language switch + demo + form
4) Краткий отчёт на русском

Симптом:
[ВСТАВЬ СЮДА ЧТО СЛОМАНО]
` },
];
