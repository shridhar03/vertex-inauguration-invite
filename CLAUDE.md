# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Single-page inauguration invitation for Vertex Technologies (event: 19 December 2026, 10:00 IST). Static site, no backend: React 18, TypeScript, Vite 6, Tailwind CSS v4, Framer Motion.

## Commands

```bash
npm install
npm run dev        # Vite dev server
npm run typecheck  # tsc --noEmit
npm run build      # tsc -b && vite build -> ./dist
npm run preview    # serve ./dist
```

There is no linter and no test suite. `npm run build` is the only gate; `noUnusedLocals` and `noUnusedParameters` are on, so leftover imports fail it.

## README is out of date

README.md describes an earlier, larger version of the site. Trust `src/` instead. Specifically:

- `src/data/ecosystemData.ts` and the About, Technology, Training, Team, Gallery, RSVP, Share and similar components it lists do not exist. `App.tsx` renders only Hero, SaveTheDate, TechShowcase, ClassOverview, EventAndVenue and Footer.
- It says to set the Pages source to "GitHub Actions". The workflow actually pushes to a `gh-pages` branch (see Deployment).

## Content and config

`src/config/siteConfig.ts` is the intended source of truth for event, venue and contact data, but it is not complete in either direction.

**Config with no effect:** `rsvp`, `team`, `gallery`, `event.agenda` and `contact.whatsappNumber`/`socialLinks` are left over from removed sections. Editing them changes nothing on the page.

**Facts duplicated outside the structured fields.** When the date, time or venue changes, also update:

- `sharing.defaultMessage` in `siteConfig.ts` (date, time and address as prose; becomes the calendar event description)
- `event.displayDate`, `shortDate`, `dayOfWeek` and `displayTime`, which are not derived from `dateISO`/`startTime24h`
- `SaveTheDate.tsx` (short venue line on the scratch card)
- `EventAndVenue.tsx` (ceremony highlights)
- `utils/calendar.ts` (`.ics` download filename)
- `index.html` (title, description, Open Graph tags) and `public/og-invitation.png`

`event.dateISO`, `startTime24h`, `endTime24h` and `timezoneOffset` drive the countdown, Google Calendar link and `.ics` file through `utils/calendar.ts`. A null `startTime24h` switches calendar entries to all-day.

`TechShowcase.tsx` holds the gliding logo rows and the plain-language cards; their looping illustrations are in `techScenes.tsx`, drawn so the static state is a complete picture when motion is off. The everyday examples must stay generic: never imply Vertex built a product, or say which tools a named product uses.

Course cards live in `CORE_COURSES` in `ClassOverview.tsx`; nav links in `Navbar.tsx` must match the section `id`s.

## Opening sequence

`App.tsx` owns this flow across three components:

1. `InvitationGate` covers the page until opened. The result is stored in `sessionStorage` under `vertex_inauguration_gate_opened_v2`, so a reload in the same tab skips both the gate and the intro. Clear that key to see them again; bump the suffix to show the gate again to everyone.
2. `LogoIntro` then plays once (about 3.4 s, skippable).
3. When it ends, `heroKey` is incremented to remount `HeroSection`, so its entrance animation plays in view rather than behind the overlay.

The gate and intro both lock scrolling through `document.body.style.overflow`.

## Animation conventions

- Reuse the primitives in `components/motion/MotionKit.tsx` (`Reveal`, `ClipReveal`, `SplitText`, `TiltCard`, `Magnetic`, `DrawDivider`, `MeshGradient`) and `ParticleNetwork` before writing new motion code.
- Every animation has a `useReducedMotion()` fallback, usually `initial={reduce ? false : {...}}`. Keep this for new ones.
- `ClipReveal` deliberately observes an outer element and clips an inner one: a fully clipped element never reports as visible, so `whileInView` would never fire.
- Framer Motion 11 silently ignores `x`/`y`/`scale`/`rotate` keyframes on SVG children that mount without a transform. Give them resting values through `initial` (see `REST` in `techScenes.tsx`).
- Line-drawing effects use `pathLength={1}` with `strokeDasharray="1 1"` and animate `strokeDashoffset`.

## Logo and styling

- `components/logoGeometry.ts` holds the emblem shape traced from the official artwork, used by both `VertexLogo` and `LogoIntro`. Do not redraw or approximate it. `public/favicon.svg` and `public/vertex-logo.svg` are separate files that do not follow changes there.
- Tailwind v4 is configured through the Vite plugin and `src/index.css`; there is no `tailwind.config`. Brand colours are mostly written as arbitrary values (`#182458` navy, `#C8962E` gold, `#FAF8F4` ivory), so changing the CSS variables in `index.css` does not recolour components.
- Fonts come from Google Fonts in `index.html` and are applied with `font-display`, `font-logo` and `font-editorial`.

## Asset paths

The site is served from a repository subpath, so `vite.config.ts` sets `base: './'`. Reference files in `public/` as `./tech-icons/x.svg`, never `/tech-icons/x.svg`, which works in dev but breaks on GitHub Pages.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and force-pushes `dist` to the `gh-pages` branch. Pages must be set to "Deploy from a branch", `gh-pages`, `/ (root)`. This replaced artifact-based deployment because the account's Actions artifact quota was full, so do not switch it back to `upload-pages-artifact`.

The live site, https://shridhar03.github.io/vertex-inauguration-invite/, is published from the upstream repository `shridhar03/vertex-inauguration-invite`. A clone whose `origin` is a fork does not update it: changes must reach upstream `main`.

`.gitignore` excludes `*.pdf` and `WhatsApp Image*.jpeg` because the business's registration documents contain PAN and bank details. The repository is public; never force-add them.
