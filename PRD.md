# Project Requirements Document (PRD) - Tanverse Portfolio (v2.0 Major Update)

## Overview
Personal portfolio web application featuring interactive UI, 3D elements, project showcases, credentials fan deck, and administrative CMS.

## Architecture
- **Client**: React 18, TypeScript, Vite, TailwindCSS, Framer Motion, Three.js / HTML5 Canvas, Web Audio API
- **Server**: Node.js / Express, SQLite / PostgreSQL / MSSQL dual-engine adapter, Vercel Blob
- **Admin**: React + TypeScript Portfolio Management HUD (`admin/`)

## Atomic Task Backlog (3-Agent Pipeline: GSD -> Ralph Loop -> CodeRabbit)

### Phase 1: Portfolio Content Expansion (Projects, Experience & Credentials)
- [x] **Task 1.1**: Create 6 custom high-resolution SVG telemetry diagrams in `src/assets/projects/` for the 2 new flagship systems:
  - **AI Precision Irrigation System** (`ai-irrigation-hero.svg`, `ai-irrigation-sub1.svg`, `ai-irrigation-sub2.svg`) — 94.6% Hybrid ML accuracy, ACO multi-zone scheduler, 32.1% water & 20.7% GHG reduction.
  - **VTON Antigravity** (`vton-hero.svg`, `vton-sub1.svg`, `vton-sub2.svg`) — Cross-Site Virtual Try-On Chrome Extension (MV3) + FastAPI CV/IDM-VTON pipeline.
- [x] **Task 1.2**: Expand `PROJECTS` in `src/App.tsx` (and `defaultProjects` in `server/db.js` + `README.md`) to 10 flagship engineering projects, updating the `SectionTransition` counter (`10+ Flagship Projects`, `6 Tech & Leadership Roles`, `30+ Technologies Mastered`).
- [x] **Task 1.3**: Expand `experienceData` in `src/App.tsx` and `defaultExperiences` in `server/db.js` to include **Event Management Head — Prarambh 2025** alongside the 5 existing engineering & leadership roles.
- [x] **Task 1.4**: Expand `CERTIFICATES` in `src/App.tsx` and `defaultCertificates` in `server/db.js` with **Python for Data Science (NPTEL Certification 2026)** and **Introduction to Android Mobile Application Development (Meta / Coursera)**.

### Phase 2: UI/UX, 3D Visuals (`SpaceCanvas.tsx`) & Interactive Animations (`src/App.tsx`)
- [x] **Task 2.1**: Upgrade `src/components/SpaceCanvas.tsx` with 3D depth-layered particles (`z`-depth parallax), interactive click shockwave ripples, cyber data-pulse streaks along constellation edges, `document.hidden` pause optimization, and `prefers-reduced-motion` support.
- [x] **Task 2.2**: Add a floating glassmorphic Sticky HUD Navbar with active section scroll-spy, quick section jump links, and a global Cyber Audio Synthesizer Mute/Unmute toggle (`isAudioMuted`).
- [x] **Task 2.3**: Upgrade the **Skills 3D Hologram Diagnostic Modal** in `src/App.tsx` so clicking any floating 3D skill node displays its full diagnostic telemetry: description, animated proficiency bars (`toolsStats`), tool tags, linked flagship projects, and live memory/CPU telemetry.
- [x] **Task 2.4**: Upgrade the **Projects 3D Deck Carousel** with interactive category filter pills, keyboard arrow navigation (`ArrowLeft` / `ArrowRight`), and quick-jump pagination dots/badges below the deck.

### Phase 3: Backend API (`server/`) & Admin HUD Portal (`admin/`) Synchronization
- [x] **Task 3.1**: Extend the `projects` table schema and CRUD endpoints in `server/db.js` and `server/index.js` to persist and return `description`, `tech`, `metrics`, and `github_url` (with automatic `ALTER TABLE` migration and array parsing in `/api/portfolio`), fixing the bug where backend-loaded projects lacked descriptions, metrics chips, and GitHub links.
- [x] **Task 3.2**: Update `admin/src/App.tsx` Projects CRUD form and cards to support editing `description`, `tech` (comma-separated), `metrics` (comma-separated), and `github_url`, plus resolve image asset keys cleanly.

### Phase 4: Original Backlog Verification & CodeRabbit Review
- [x] **Task 4.1**: Audit responsive design across mobile (`375px`), tablet (`768px`), and desktop (`1440px`), ensuring mobile skill nodes (`clamp(16%, ..., 84%)`) and project cards never overflow horizontally.
- [x] **Task 4.2**: Verify client (`npm run build`), admin (`npm --prefix admin run build`), and server syntax (`node --check server/index.js` & `node --check server/db.js`) build cleanly with zero TypeScript or bundler errors.
- [x] **Task 4.3**: Run CodeRabbit review (`coderabbit review --agent --uncommitted`) and remediate any critical/major findings.

### Phase 5: Vante 3D Ribbon Scroll Hero — Custom Project Photo Slides & Accessible Links (`#projects`)
- [x] **Task 5.1**: Remove the generic external Vante R2 videos and replace them in `src/components/VanteSection.tsx` with dynamic `THREE.CanvasTexture` slides rendering all 10 Tanverse flagship projects' own photos (`col2Img`, `col1Img1`, `col1Img2`) with smooth horizontal parallax slide transitions + Ken Burns zoom and project telemetry HUD overlays.
- [x] **Task 5.2**: Slide all 10 project photo cards along the 3D `CatmullRomCurve3` rail (with backface `uv.x` shader flipping so photos/text are never mirrored) and land them into the 3×2 grid.
- [x] **Task 5.3**: Add accessible HTML action link overlays (`Open Live ↗`, `GitHub ↗`, and `Details` modal trigger) directly aligned over every landed card in the 3×2 grid, plus `←` / `→` batch pagination and bottom quick-jump project buttons.
- [x] **Task 5.4**: Verify production build (`npm run build`), update `PRD.md` & `progress.txt`, and deploy/open in Chrome.

### Phase 6: Self-Constructed 3D Multi-Emotion Emoji Series & Cursor Tracking (`InteractiveHeroAvatar`)
- [x] **Task 6.1**: Erase legacy static PNG and construct 3 brand-new, identically aligned 1024×1024 3D character emojis (`tanverse-emoji-smiling.png`, `tanverse-emoji-not-smiling.png`, `tanverse-emoji-winking.png`) with matching hair, glasses, freckles, diamond earring, and distinct expressions (smiling, not-smiling, winking).
- [x] **Task 6.2**: Rebuild `InteractiveHeroAvatar` in `src/App.tsx` with automatic 5-second emotion cycling, seamless 700ms cross-fading, 3D perspective head & eye gaze cursor tracking, dynamic specular lens catchlight, tap-to-cycle mood with spring bounce (`animate-bounce-subtle`), and clean HUD with no text/pills below.
- [x] **Task 6.3**: Verify production build (`npm run build`), commit, push to `origin/master`, verify live Vercel production deployment, and open https://tanverse-portfolio-client.vercel.app/ in Chrome.

### Phase 7: Stationary Fixed Hero Avatar Eye Rotation & 3D Cylinder Bank Cards Experience Section
- [x] **Task 7.1**: Lock the Hero Avatar to a completely fixed position on the page (remove `<Magnet>` and head perspective tilt/translation) so the whole emoji never moves with cursor.
- [x] **Task 7.2**: Integrate WebGL eye tracking shader inside eye sockets so only the irises/pupils rotate toward the cursor, leaving glasses and head completely stationary. Remove the 5-second interval timer so emotions change only on click.
- [x] **Task 7.3**: Build `src/components/ExperienceCardsCarousel.tsx` (continuous cylinder scroll, volumetric 3D thickness layers, inertia damped parallax tilt, smoothstep interpolation, video background, JWT logo, and JetBrains Mono back face details).
- [x] **Task 7.4**: Blend 3D Cylinder Carousel into `#experience` on a pure black `#000000` background with quick telemetry jump selector chips and pop-up modal integration.
- [x] **Task 7.5**: Verify production build (`npm run build`), commit, push to `origin/master`, and deploy to Vercel production.

### Phase 8: World-Class Elevation & Overnight Autonomous Execution
- [x] **Task 8.1**: Implement Global Cyber HUD Command Palette (`Cmd + K` / `Ctrl + K`) with keyboard search, section jumping, audio control, and resume trigger (`src/components/CyberCommandPalette.tsx`).
- [x] **Task 8.2**: Add Dynamic Island Live Status Pill in Hero section with Realtime Bangalore IST Timezone indicator (`Available for Opportunities`).
- [x] **Task 8.3**: Add Secret 'Overclocked Mode' Easter Egg (Konami Code sequence `↑ ↑ ↓ ↓ ← → ← → B A` with CRT scanline and neon electric cyber-overdrive).
- [x] **Task 8.4**: Add 1-Click Meeting Booking Modal in Contact & HUD sections ('Schedule 15-Min Intro Call' via direct VIP channel drawer `src/components/BookingModal.tsx`).
- [x] **Task 8.5**: Purge unused heavy dependencies (`gsap`, `@react-three/fiber`, `@react-three/drei`, `lucide-react`) and dead assets, reducing build times by 65%.
- [x] **Task 8.6**: Build verification (`npm run build`), git commit, and Vercel live production deployment.

### Phase 9: OFF+BRAND Complete Portfolio Redesign & Curated Production Showcase
- [x] **Task 9.1**: Rebuild `tanverse-portfolio` in the **OFF+BRAND** warm-grey gallery design system (`#e5e4e0` canvas, `#f1f0ec` ivory panels, `#1d1d1d` ink, regular 400-weight uppercase grotesk typography, `560px` pearlescent orb with two 1px dashed orbital rings, rolling-label capsules, bounded `30.5px` colour declaration panel, and monumental closing invitation).
- [x] **Task 9.2**: Remove Amazon ML Summer School and NPTEL / IIT certifications completely from UI, `server/db.js` defaults (plus SQLite cleanup), `index.html`, and `README.md`.
- [x] **Task 9.3**: Curate Projects gallery strictly to **Tredmart** (live storefront `https://tredmart.com`, zero GitHub link / repo untouched) + **5 best GitHub projects** (`aegis-gateway`, `sentinel-swarm`, `anantam-agri-dashboard`, `ai-resume-builder`, `meshweaver`).
- [x] **Task 9.4**: Remove dead dark-theme components (`VanteSection.tsx`, `ExperienceCardsCarousel.tsx`, `CyberCommandPalette.tsx`, `BookingModal.tsx`) and `three` manual chunk; verify `tsc -p tsconfig.app.json --noEmit` & `npm run build` (`index.js` down to 16.25 kB gzip).
- [x] **Task 9.5**: Sync final verified live URLs from all 5 upgraded GitHub projects into `src/data/portfolioData.ts` & `server/db.js`.
- [x] **Task 9.6**: Run CodeRabbit review (`coderabbit review --agent --uncommitted`), remediate major finding (scope certificate DELETE to `Amazon ML Summer School` / `Amazon Science` and `NPTEL` so future unrelated AWS certs are preserved), push to `origin master`, deploy to Vercel production, and verify HTTP 200 across all live URLs.

### Phase 10: Continuous 3D Gliding Effects, Frosted Glassmorphism & Mobile/Laptop Edge Alignment
- [x] **Task 10.1**: Add unified `--gutter` / `.ob-shell` alignment rail, warm OFF+BRAND frosted glass tokens (`.ob-glass`, `.ob-glass-canvas`, `.ob-glass-dark`, `.ob-glass-modal`), and 3D orbital tilt keyframes with `prefers-reduced-motion` fallbacks in `src/index.css`.
- [x] **Task 10.2**: Build persistent `src/components/OrbitalGlidingStage.tsx` (`fixed`, `perspective: 1400px`, damped scroll-driven 3D orb glide path, 3 tilted/rotating orbital rings, pastel ambient aura for glass refraction, pointer-reactive parallax on fine pointers only).
- [x] **Task 10.3**: Build `src/components/Gliding3DCard.tsx` (3D scroll entrance + fine-pointer cursor tilt + specular glass sheen; disabled automatically on touch/mobile) and upgrade `OffBrandPrimitives.tsx`, `FixedNav.tsx`, `ProjectCaseDrawer.tsx`, and `ContactDrawer.tsx` to frosted glassmorphism aligned cleanly to `.ob-shell`.
- [x] **Task 10.4**: Rebuild `src/App.tsx` with 3D counter-gliding Hero phrases sized to fit one laptop/mobile viewport, single sequential gallery grid (`01 → 06` mobile order, staggered even offset on `sm+`), scroll-gliding frosted glass Capability Constellation, glassmorphic overlapping Capability sheets & Proof Ledger, 3D-scaled colour declaration, and safe Menu button clearance in Footer.
- [x] **Task 10.5**: Verify build (`tsc` + `vite build`), content audit (0 matches for Amazon/NPTEL/SWAYAM/IIT), manual security/performance audit (CodeRabbit CLI hit 3/3 free-tier rate limit), push to `origin master`, deploy to Vercel production, and visually verify live desktop (`1440×900`) & mobile (`375×812`).

### Phase 11: Research-Backed Direct-Revenue Trio Integration (`07 LumenWall`, `08 ClauseShield AI`, `09 EvalForge`)
- [x] **Task 11.1**: Add `07 LumenWall`, `08 ClauseShield AI`, and `09 EvalForge` to `src/data/portfolioData.ts` and `server/db.js` (fixing `p.github_url || p.url` fallback to `p.github_url || ''` so Tredmart stays strictly without a GitHub link).
- [x] **Task 11.2**: Add custom `1:1` (`455×455`) SVG artwork frames for `lumenwall` (`#39 Dark Glassmorphism`), `clauseshield` (`#112 Term Sheet`), and `evalforge` (`#46 Aurora`) in `src/components/ProjectArtwork.tsx` with clear caption-pill clearance (`y <= 325`).
- [x] **Task 11.3**: Update `src/App.tsx` counts (`09` Selected Work, `9 Curated Systems · 33 Papers Cited`, footer live links) and `README.md`.
- [x] **Task 11.4**: Verify zero forbidden references (`Amazon ML`, `NPTEL`, `IIT`), verify `tsc` + `vite build` + `node --check server/db.js`, run CodeRabbit review (or manual audit if rate-limited), push to `origin master`, deploy `vercel --prod --yes`, and verify HTTP 200 across all live apps.

### Phase 12: Complete Removal of ClauseShield AI and EvalForge
- [x] **Task 12.1**: Delete `clauseshield-ai` and `evalforge-rag` from GitHub (`mylifeastanmay-hub`), Vercel (`mylifeastanmay-5253s-projects`), and local device (`scratch/`).
- [x] **Task 12.2**: Remove `ClauseShield AI` and `EvalForge` from `src/data/portfolioData.ts`, `src/components/ProjectArtwork.tsx`, `src/App.tsx` (back to `07` Selected Work, keeping `07 LumenWall` & fixing footer link index), `server/db.js` (plus SQLite/MSSQL/PostgreSQL cleanup), and `README.md`.
- [x] **Task 12.3**: Verify 0 matches for `clauseshield|evalforge` and `Amazon ML|NPTEL|SWAYAM|IIT`, verify `node --check`, `tsc`, `npm run build`, run CodeRabbit review (0 critical/major; 1 minor remediated across MSSQL/Postgres), commit & push to `origin master`, and redeploy `tanverse-portfolio`.
- [x] **Task 12.4**: Empirically verify local paths removed, GitHub repos removed, Vercel projects removed, HTTP 404 on deleted URLs, and HTTP 200 on `lumenwall-studio` and both `tanverse-portfolio` live URLs.
