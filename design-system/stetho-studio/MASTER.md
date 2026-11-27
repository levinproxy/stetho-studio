# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Stetho Studio
**Generated:** 2026-11-27 (auto-generated, then hand-corrected to match the verified, shipped implementation)
**Category:** Premium creative media agency for healthcare professionals
**Design Dials:** Variance 6/10 (Balanced / Modern) | Motion 5/10 (Standard) | Density 3/10 (Spacious)

> ⚠️ Dataset note: the auto-matched style/palette rows (Brutalism, pink/cyan palettes,
> Inter/Playfair) were rejected during verification — they contradict the brand brief
> (CLAUDE.md) and the shipped site. The values below are the source of truth.

---

## Global Rules

### Color Palette — LOCKED to the brand logo

The logo (camera + stethoscope, blue on transparent) defines the palette. Do not
introduce new hues.

| Role | Hex | Token (`globals.css @theme`) |
|------|-----|------------------------------|
| Page background | `#FFFFFF` | body default |
| Alt section background | `#F7F8FD` | `--color-porcelain` |
| Headings / primary text (light) | `#0C0F1D` | `--color-ink-950` |
| Body text | `#3D4364` | `--color-ink-600` |
| Muted text | `#565D80` | `--color-ink-500` (≥4.5:1 on white) |
| Hint text | `#61688C` | `--color-ink-400` (≥4.5:1 on white) |
| Primary / CTA | `#1717F2` | `--color-brand-600` (white text, 7.7:1) |
| Brand core (logo blue) | `#0000E6` | `--color-brand-700` |
| Brand soft (dark-surface accents) | `#6E76FF` / `#9AA2FF` | `--color-brand-400` / `--color-brand-300` |
| REC dot / signal red | `#F70101` | `--color-signal-500` (graphics only) |
| Error / text-bearing red | `#DC2626` | `--color-signal-600` (4.8:1 on white) |
| WhatsApp channel | `#128C7E` | `--color-whatsapp` |
| Dark object surfaces | `#04050C` → `#10131F` | `--color-night-*` |
| Light-surface text on dark objects | `#B3BAD2` / `#8B93AF` | `--color-mist-300` / `--color-mist-400` |

**Usage rules:**
- Light-first: white ↔ porcelain alternating sections; ink typography.
- Brand blue is the accent voice: CTAs, icon chips, ECG pulse, underlines, focus rings.
- Red appears ONLY as the REC dot / recording metaphors (as in the logo). Errors use `signal-600`.
- Dark surfaces are reserved for *objects*, not sections: hero viewfinder card, reel preview,
  video posters, work-preview modal, dark OG card. Everything else is light.
- `mist-*` tokens are only for text on dark objects. `ink-*` tokens are for light surfaces.

### Typography

- **Heading:** TRT Groza (`--font-display`) — self-hosted family in
  `public/fonts/trt-groza-font-family/`, loaded via `next/font/local`
  (weights 400/500/600/700)
  ⚠️ **Demo cut** — glyphs cover only `A–Z a–z . ,`. Digits, apostrophes,
  ampersands, hyphens, and most punctuation render via the per-glyph
  Noto Sans fallback in the `--font-display` stack. **Acquire the full
  licensed family before launch** — swapping in the full files is a
  4-path change in `src/app/layout.tsx`.
- **Body:** Noto Sans (`--font-sans`) — neutral, highly legible companion
- Loaded with `display: swap`; scale: 16px base, display sizes
  3xl→7xl, eyebrow labels 11–12px uppercase tracking-[0.22–0.3em]
- Weight hierarchy: 600–700 headings, 400 body, 500–600 labels/buttons

### Spacing Variables

*Density: 3/10 — Spacious*

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `24px` / `1.5rem` | Standard padding |
| `--space-lg` | `32px` / `2rem` | Section padding |
| `--space-xl` | `48px` / `3rem` | Large gaps |
| `--space-2xl` | `64px` / `4rem` | Section margins |
| `--space-3xl` | `96px` / `6rem` | Section rhythm (py-24 → py-32) |

### Radii & Shadows

- Rounded corners used selectively: buttons/chips `rounded-full`, cards `rounded-3xl`,
  panels `rounded-[2.5rem]`, inputs `rounded-xl`. Section containers stay square.
- Shadows soft and ink-tinted: `shadow-sm/lg/xl shadow-ink-950/5–10` on light surfaces;
  `shadow-2xl shadow-black/40` on dark objects.

---

## Component Specs

### Buttons (`src/components/ui/Button.tsx`)

- `primary`: `bg-brand-600` white text, hover `brand-500`, `shadow-brand-700/25`
- `ghost-light`: ink border/text for light surfaces · `ghost-dark`: white border/text for dark/blue surfaces
- `inverse`: white bg + brand text (for the blue CTA panel)
- Sizes: min-h-11 (md) / min-h-12 (lg) — WCAG touch targets; `active:scale-[0.98]`; 200ms transitions

### Cards

White cards on porcelain sections; porcelain cards on white sections.
Border `ink-950/8`; hover: `border-brand-600/35` + lift (`-translate-y-1`) + soft shadow. 200ms.

### Inputs (`ContactForm`)

White bg, `ink-950/15` border → focus `brand-500` + `ring-brand-500/25`; error state
`signal-600` border + inline error + focusable error summary (`role="alert"`).

### Modals (Work preview)

Deliberately dark (`night-900` dialog, blurred `night-950/85` backdrop) — cinema-room object.
Esc/backdrop close, focus trap, focus returns to trigger.

---

## Page Pattern

**Pattern Name:** Scroll-Triggered Storytelling

- **Conversion Strategy:** Keep the narrative understandable without scroll-driven effects. Mobile: simplify animations. Keep DOM reading order complete; disable parallax and scroll-scrub under reduced motion. Pause scroll animation when offscreen or hidden and render each chapter in its final readable state under reduced motion.
- **CTA Placement:** End of each chapter (mini) + Final climax CTA
- **Section Order (home):** Hero hook → What We Do → Why → Process → Featured Work → Climax CTA

---

## Motion

Shared rhythm (Framer Motion, not GSAP): reveal duration 0.45s, ease `[0.22, 1, 0.36, 1]`
(decelerate), stagger 0.06s/grid item, hover/press transitions 200ms, `active:scale-[0.98]`.

- Use `transform`/`opacity` only — never animate layout properties.
- Every animated component checks `useReducedMotion()` and renders static when true;
  a global CSS media query is the safety net (`globals.css`).
- Hero parallax is subtle (≤60px drift) and disabled under reduced motion.
- Keyframes in `@theme`: `marquee` (pauses on hover), `rec-pulse`, `float-slow`, `ecg-dash`.

---

## Anti-Patterns (Do NOT Use)

- ❌ Pink/cyan/teal medical palettes — palette is locked to the logo (blue/red/white/ink)
- ❌ Dark full-page sections (dark is for objects only; site is light-first)
- ❌ Hospital/clinic-booking aesthetics — premium creative-agency feel
- ❌ Fabricated stats, testimonials, or client claims (portfolio = labeled concept previews)
- ❌ Emojis as icons — SVG only (lucide-react; brand marks via `SocialIcon` inline SVG — lucide 1.x dropped brand icons)
- ❌ Missing `cursor-pointer` · ❌ Layout-shifting hovers · ❌ Instant state changes
- ❌ Low contrast text (<4.5:1) · ❌ Invisible focus states

---

## Pre-Delivery Checklist

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent set (lucide + SocialIcon for brands)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150–300ms)
- [ ] Text contrast ≥4.5:1 (light: ink scale; dark objects: mist scale)
- [ ] Focus states visible (`:focus-visible` brand ring, never removed)
- [ ] `prefers-reduced-motion` respected (JS + CSS)
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars (scroll-padding-top set)
- [ ] No horizontal scroll on mobile
