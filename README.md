# Vertex Technologies — Grand Inauguration Invitation Website

Interactive digital inauguration invitation and institutional showcase for **Vertex Technologies** (*Saturday, 19 December 2026*), built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, and official **Devicon** technology SVGs.

---

## 1. Quick Start (Local Development)

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type-check and generate production static build in ./dist
npm run build

# Preview the production static build locally
npm run preview
```

---

## 2. Deploying to GitHub Pages

This project is pre-configured for **GitHub Pages** under any repository subpath (`base: './'` in `vite.config.ts`) and includes an automated GitHub Actions workflow at `.github/workflows/deploy.yml`.

### Steps to Publish on GitHub Pages
1. Create a new GitHub repository (for example, `vertex-technologies-inauguration`).
2. Initialize Git (if not already initialized), commit, and push to `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Vertex Technologies Grand Inauguration invitation"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
   > **Security Note:** `.gitignore` excludes `*.pdf` and `WhatsApp Image*.jpeg` so private registration documents containing PAN / bank details are never pushed to a public GitHub repository.
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. The `Deploy to GitHub Pages` workflow runs automatically on every push to `main` and publishes `./dist` to `https://<your-username>.github.io/<your-repo>/`.

The static `dist/` output also deploys with zero configuration on **Vercel**, **Netlify**, and **Cloudflare Pages**.

---

## 3. Centralized Configuration Guide (`src/config/siteConfig.ts` & `src/data/ecosystemData.ts`)

All business, event, venue, RSVP, and milestone settings live in **`src/config/siteConfig.ts`** so updates never require editing UI components:

| What to Update | File & Key | Notes |
| --- | --- | --- |
| **Ceremony Date & Time** | `src/config/siteConfig.ts` → `SITE_CONFIG.event` | Set `startTime24h` (e.g. `'10:30'`), `endTime24h` (e.g. `'13:30'`), and `displayTime` (e.g. `'10:30 AM IST Onwards'`). Once `startTime24h` is non-null, the IST countdown targets that exact time and Google Calendar / `.ics` downloads automatically switch from all-day to timed events. |
| **Event Agenda** | `src/config/siteConfig.ts` → `SITE_CONFIG.event.agenda` | Add `time` strings per agenda item and set `agendaIsTentative: false` when finalized. |
| **Venue Address & Google Maps** | `src/config/siteConfig.ts` → `SITE_CONFIG.venue` | Replace `addressLine` with the confirmed public address, set `isAddressConfirmed: true`, add `googleMapsUrl` (for the **Get Directions** button), and optionally `googleMapsEmbedUrl` (for the embedded map iframe). |
| **Phone, WhatsApp & Email** | `src/config/siteConfig.ts` → `SITE_CONFIG.contact` | Update `phoneDisplay`, `phoneHref`, `whatsappNumber` (country code without `+`, e.g. `'917057262648'`), `email`, and `socialLinks`. |
| **Achievements / Counters** | `src/config/siteConfig.ts` → `SITE_CONFIG.achievements` | Update numerical `value`, `label`, or `caption` (currently `03 Clients` and `02 Projects Deployed`). |
| **Live RSVP Backend Endpoint** | `src/config/siteConfig.ts` → `SITE_CONFIG.rsvp.endpointUrl` | Paste a Formspree endpoint (`https://formspree.io/f/xxxx`), Google Apps Script Web App URL, or custom JSON POST API URL. Once set, the RSVP form automatically switches from **Preview Mode** to live cloud submissions. |
| **Founders, Faculty & Team** | `src/config/siteConfig.ts` → `SITE_CONFIG.team` | Add verified profiles (authentic photos in `public/team/`, names, designations, qualifications, bios) to `members` and set `showTeamSection: true`. |
| **Gallery Photographs** | `src/config/siteConfig.ts` → `SITE_CONFIG.gallery` | Place authentic classroom/facility/ceremony images in `public/gallery/` and register them in `gallery.items`. |
| **Technologies, Programs & Services** | `src/data/ecosystemData.ts` | Edit `TECH_CATEGORIES`, `TRAINING_PROGRAMS`, `SERVICE_OFFERINGS`, or `WHY_VERTEX_PILLARS`. |

---

## 4. Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD deployment
├── public/
│   ├── favicon.svg                # Vertex V-emblem favicon
│   ├── vertex-logo.svg            # Full horizontal brand logo SVG
│   ├── og-invitation.png          # 1200x630 Open Graph / WhatsApp social preview card
│   ├── gallery/                   # Authentic brand showcase visuals
│   └── tech-icons/                # Local official Devicon technology SVGs
├── src/
│   ├── components/
│   │   ├── InvitationGate.tsx     # Full-screen digital gateway opening reveal + Skip option
│   │   ├── Navbar.tsx             # Sticky responsive navigation + mobile drawer
│   │   ├── HeroSection.tsx        # Inauguration hero with Python & Java orbital hub
│   │   ├── CountdownTimer.tsx     # Real-time Asia/Kolkata (IST) countdown + post-launch state
│   │   ├── SaveTheDate.tsx        # Interactive scratch-to-reveal digital seal + calendar invites
│   │   ├── AboutSection.tsx       # Mission, Vision, Approach, Practical Learning & Innovation
│   │   ├── TechnologyEcosystem.tsx# Filterable 7-domain ecosystem grid
│   │   ├── TrainingPrograms.tsx   # 8 structured career program tracks
│   │   ├── WhyVertex.tsx          # 8 learning philosophy pillars
│   │   ├── AchievementsSection.tsx# Scroll-animated counters (03 Clients, 02 Projects Deployed)
│   │   ├── ServicesSection.tsx    # Software development & engineering capabilities
│   │   ├── TeamSection.tsx        # Auto-hidden until authentic team bios/photos are configured
│   │   ├── EventDetails.tsx       # Formal invitation card + tentative ceremony agenda
│   │   ├── GallerySection.tsx     # Lazy-loaded gallery + accessible keyboard lightbox
│   │   ├── VenueSection.tsx       # Copy address + honest map/directions placeholder guard
│   │   ├── RSVPSection.tsx        # Validated RSVP form with honest Preview Mode + WhatsApp handoff
│   │   ├── ShareInvitation.tsx    # WhatsApp, Copy Link, Web Share API & Calendar sharing
│   │   └── Footer.tsx             # Closing message, quick links, contact & copyright
│   ├── config/siteConfig.ts       # Single source of truth for event & business config
│   ├── data/ecosystemData.ts      # Structured technologies, programs & services data
│   └── utils/calendar.ts          # IST countdown timestamp, Google Calendar URL & .ICS generator
└── vite.config.ts                 # Relative './' base path for GitHub Pages compatibility
```
