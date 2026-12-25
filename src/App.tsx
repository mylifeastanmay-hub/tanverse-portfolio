import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CAPABILITIES,
  CONTACT_DETAILS,
  CURATED_PROJECTS,
  PROOF_LEDGER,
  type ProjectItem,
} from './data/portfolioData';
import PearlescentOrb from './components/PearlescentOrb';
import FixedNav from './components/FixedNav';
import ProjectArtwork from './components/ProjectArtwork';
import ProjectCaseDrawer from './components/ProjectCaseDrawer';
import ContactDrawer from './components/ContactDrawer';
import {
  ArrowTextLink,
  ClosingCapsule,
  OutlineLabel,
  PlusMark,
  SmallCapsule,
} from './components/OffBrandPrimitives';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [expandedCapability, setExpandedCapability] = useState<string>('01');

  const leftStream = CURATED_PROJECTS.filter((p) => p.column === 'left');
  const rightStream = CURATED_PROJECTS.filter((p) => p.column === 'right');

  return (
    <div id="top" className="min-h-screen bg-[#e5e4e0] text-[#1d1d1d] overflow-x-clip relative">
      {/* Persistent OFF+BRAND Corner Frame */}
      <FixedNav onOpenContact={() => setContactOpen(true)} />

      <main className="w-full overflow-x-clip">
        {/* =====================================================
            1. FIRST SCREEN — ORBITAL STAGGERED OPENING (~900px)
            ===================================================== */}
        <section
          aria-label="Opening statement"
          className="relative min-h-[100svh] lg:min-h-[900px] w-full flex flex-col justify-between overflow-x-clip px-[19px] pt-[96px] pb-[78px] lg:pt-[118px] lg:pb-[64px]"
        >
          {/* Central Pearlescent Orb + Two Offset Dashed Orbital Circles */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <PearlescentOrb variant="hero" />
          </div>

          {/* Staggered Display Phrases inside 12-column page grid */}
          <div className="relative z-10 max-w-[1402px] w-full mx-auto flex-1 flex flex-col justify-between gap-10 sm:gap-12">
            {/* Phrase 1 — Upper Left */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.165, 0.84, 0.44, 1] }}
              className="w-full grid grid-cols-12 gap-[19px]"
            >
              <h1 className="col-span-12 lg:col-span-8 ob-display text-[#1d1d1d]">
                A different
              </h1>
            </motion.div>

            {/* Phrase 2 — Middle Right */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.165, 0.84, 0.44, 1] }}
              className="w-full grid grid-cols-12 gap-[19px]"
            >
              <div className="col-span-12 lg:col-start-5 lg:col-span-8 lg:text-right">
                <p className="ob-display text-[#1d1d1d]">Engineering</p>
              </div>
            </motion.div>

            {/* Phrase 3 — Lower Left + Small Scroll Cue Right */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: [0.165, 0.84, 0.44, 1] }}
              className="w-full grid grid-cols-12 gap-[19px] items-end"
            >
              <div className="col-span-12 sm:col-span-9">
                <p className="ob-display text-[#1d1d1d]">Approach</p>
              </div>
              <div className="hidden sm:flex sm:col-span-3 justify-end pb-2 pr-14 lg:pr-16">
                <a
                  href="#about"
                  className="ob-focus ob-micro text-[#1d1d1d]/70 hover:text-[#1d1d1d] transition-colors flex items-center gap-2"
                >
                  <span>Scroll</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================
            2. INSET MANIFESTO + TWIN SUPPORT COLUMNS (#about)
            ===================================================== */}
        <section
          id="about"
          className="relative px-[19px] py-20 sm:py-28 lg:py-[152px] overflow-x-clip"
        >
          {/* Orb drifts gently toward right edge */}
          <div className="pointer-events-none hidden lg:flex absolute -right-[240px] top-1/2 -translate-y-1/2 opacity-80">
            <PearlescentOrb variant="manifesto" />
          </div>

          <div className="relative z-10 max-w-[1402px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-[19px]">
            {/* Left Rail Eyebrow */}
            <div className="lg:col-span-2 flex flex-col items-start gap-[8px] mb-6 lg:mb-0">
              <span className="ob-eyebrow text-[#1d1d1d]">About</span>
              <OutlineLabel>Tanmay Dhoot</OutlineLabel>
            </div>

            {/* Broad Central-Right Manifesto */}
            <div className="lg:col-start-3 lg:col-span-10">
              <h2 className="ob-manifesto text-[#1d1d1d] max-w-[1165px]">
                With intelligence <span className="text-[#1d1d1d]/55">+</span> craft, we build products that hold a place in the market.
              </h2>

              {/* Two Unequal Support Columns */}
              <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-12 gap-[30.5px] max-w-[1165px]">
                <div className="md:col-span-4">
                  <p className="ob-label text-[#1d1d1d] leading-relaxed">
                    AIML engineer &amp; systems architect at SVKM&apos;s NMIMS Shirpur. Shipping production systems across Edge AI, security, commerce &amp; distributed compute.
                  </p>
                </div>

                <div className="md:col-start-6 md:col-span-6 space-y-[15.2px]">
                  <p className="ob-body-tracked text-[#1d1d1d]/85">
                    Every line of code should earn its place. Instead of stopping at lab prototypes, I turn AI fundamentals, low-latency backends, and clean frontend engineering into reliable software people can actually deploy, audit, and trust across desktop and mobile.
                  </p>
                  <p className="ob-body-tracked text-[#1d1d1d]/85">
                    From live commercial electronics storefronts like Tredmart to zero-trust LLM proxies and quantized on-device scam guardians, the work balances technical rigor with calm, legible product design.
                  </p>
                  <div className="pt-2">
                    <ArrowTextLink label="Download resume" href={CONTACT_DETAILS.resumeUrl} external />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            3. STAGGERED 2-COLUMN WORK GALLERY (#work / #projects)
            ===================================================== */}
        <section
          id="work"
          className="relative px-[19px] py-20 sm:py-28 lg:py-[152px] overflow-x-clip"
        >
          {/* Anchor alias for #projects */}
          <span id="projects" className="sr-only" aria-hidden="true" />

          <div className="relative z-10 max-w-[1402px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-[19px] items-start">
            {/* Broad Left Rail (Sticky on desktop) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-[110px] pb-10 lg:pb-0 flex flex-col items-start gap-[15.2px]">
              <div className="flex flex-col items-start gap-[8px]">
                <span className="ob-eyebrow text-[#1d1d1d] flex items-start gap-1.5">
                  Selected Work
                  <sup className="ob-micro text-[#1d1d1d]/65 mt-0.5">06</sup>
                </span>
                <OutlineLabel>Curated Production</OutlineLabel>
              </div>

              <p className="ob-body-tracked text-[#1d1d1d]/80 max-w-[290px] mt-2">
                Six production systems chosen for real-world utility: live commerce alongside the five strongest engineering builds from GitHub.
              </p>

              <div className="pt-2">
                <SmallCapsule
                  label="GitHub Index"
                  href={CONTACT_DETAILS.githubUrl}
                  external
                />
              </div>
            </aside>

            {/* Right 8-Column Staggered Square Gallery (max 928px) */}
            <div className="lg:col-span-8 w-full max-w-[928px] lg:ml-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[19px] items-start">
                {/* Left Stream */}
                <div className="flex flex-col gap-[19px]">
                  {leftStream.map((proj) => (
                    <ProjectTile
                      key={proj.id}
                      project={proj}
                      onOpen={() => setSelectedProject(proj)}
                    />
                  ))}
                </div>

                {/* Right Stream — vertically staggered lower */}
                <div className="flex flex-col gap-[19px] sm:mt-[92px]">
                  {rightStream.map((proj) => (
                    <ProjectTile
                      key={proj.id}
                      project={proj}
                      onOpen={() => setSelectedProject(proj)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            4. OVERLAPPING CAPABILITY STACK (#capabilities)
            ===================================================== */}
        <section
          id="capabilities"
          className="relative px-[19px] py-20 sm:py-28 lg:py-[152px] overflow-x-clip"
        >
          <div className="max-w-[1165px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[19px] mb-12 sm:mb-16">
              <div className="lg:col-span-3 flex flex-col items-start gap-[8px]">
                <span className="ob-eyebrow text-[#1d1d1d]">Capabilities</span>
                <OutlineLabel>Five disciplines</OutlineLabel>
              </div>
              <div className="lg:col-span-9">
                <h2 className="ob-scroll-statement text-[#1d1d1d]">
                  Engineered across the full stack — from quantized edge binaries to shipped web products.
                </h2>
              </div>
            </div>

            {/* Overlapping Ivory Sheets (-15.2px offset) */}
            <div className="flex flex-col pb-[15.2px]">
              {CAPABILITIES.map((cap) => {
                const isOpen = expandedCapability === cap.num;
                return (
                  <div
                    key={cap.num}
                    className={`relative bg-[#f1f0ec] border border-[rgba(111,111,111,0.2)] rounded-t-[9.5px] px-[19px] sm:px-[30.5px] pt-[19px] pb-[34px] mb-[-15.2px] transition-colors duration-200 ${
                      isOpen ? 'bg-[#ffffff] z-10' : 'hover:bg-[#f7f6f2]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedCapability(isOpen ? '' : cap.num)}
                      aria-expanded={isOpen}
                      className="ob-focus w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-7 min-w-0">
                        <span className="ob-micro text-[#1d1d1d]/60 shrink-0">{cap.num}</span>
                        <span className="ob-capability-title text-[#1d1d1d]">{cap.title}</span>
                      </div>
                      <span
                        className="transition-transform duration-300 shrink-0"
                        style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                      >
                        <PlusMark light={false} size={24} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.165, 0.84, 0.44, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-5 sm:pl-[46px] max-w-[780px] space-y-4">
                            <p className="ob-body-large text-[#1d1d1d]/85">{cap.summary}</p>
                            <ul className="space-y-2 border-t border-[rgba(111,111,111,0.2)] pt-4">
                              {cap.details.map((line) => (
                                <li key={line} className="ob-body text-[#1d1d1d]/75 flex items-start gap-2.5">
                                  <span className="ob-micro mt-[5px] text-[#1d1d1d]/50">+</span>
                                  <span>{line}</span>
                                </li>
                              ))}
                            </ul>
                            <p className="ob-micro text-[#1d1d1d]/60 pt-1">{cap.stack}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            5. PROOF LEDGER ROWS (#proof / #experience)
            ===================================================== */}
        <section
          id="proof"
          className="relative px-[19px] py-20 sm:py-28 lg:py-[152px] overflow-x-clip"
        >
          <span id="experience" className="sr-only" aria-hidden="true" />

          {/* Subtle orbital circle behind ledger */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-220px] top-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full border border-dashed border-[#bfbebe]"
          />

          <div className="relative z-10 max-w-[1402px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-[19px]">
            {/* Left Rail */}
            <div className="lg:col-span-3 flex flex-col items-start gap-[8px] mb-8 lg:mb-0">
              <span className="ob-eyebrow text-[#1d1d1d] flex items-start gap-1.5">
                Experience &amp; Proof
                <sup className="ob-micro text-[#1d1d1d]/65 mt-0.5">09</sup>
              </span>
              <OutlineLabel>Verified Record</OutlineLabel>
              <p className="ob-body-tracked text-[#1d1d1d]/75 max-w-[260px] mt-3">
                Internships, technical leadership, and verified credentials — kept strictly concise.
              </p>
            </div>

            {/* Wide Ledger Rows */}
            <div className="lg:col-span-9">
              <div className="border-t border-[rgba(111,111,111,0.2)]">
                {PROOF_LEDGER.map((row) => (
                  <div
                    key={row.index}
                    className="grid grid-cols-12 gap-3 sm:gap-[19px] py-[22px] sm:py-[28px] border-b border-[rgba(111,111,111,0.2)] items-baseline"
                  >
                    <span className="col-span-2 sm:col-span-1 ob-micro text-[#1d1d1d]/60">
                      {row.index}
                    </span>
                    <div className="col-span-10 sm:col-span-6">
                      {row.verifyUrl ? (
                        <a
                          href={row.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="ob-focus text-[20px] sm:text-[26px] leading-tight font-normal text-[#1d1d1d] hover:opacity-65 transition-opacity inline-flex items-baseline gap-2"
                        >
                          <span>{row.organization}</span>
                          <span className="ob-micro text-[#1d1d1d]/55" aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <p className="text-[20px] sm:text-[26px] leading-tight font-normal text-[#1d1d1d]">
                          {row.organization}
                        </p>
                      )}
                      <p className="ob-body text-[#1d1d1d]/75 mt-1">{row.role}</p>
                    </div>
                    <div className="col-start-3 col-span-10 sm:col-start-8 sm:col-span-5 sm:text-right flex sm:flex-col items-baseline sm:items-end justify-between gap-1">
                      <span className="ob-micro text-[#1d1d1d]/70">
                        {row.category}
                        <sup className="ml-1 text-[#1d1d1d]/45">{row.count}</sup>
                      </span>
                      <span className="ob-micro text-[#1d1d1d]/50">{row.period}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            6. BOUNDED IMMERSIVE COLOUR DECLARATION (30.5px radius)
            ===================================================== */}
        <section className="px-[19px] py-10 sm:py-16">
          <div
            className="max-w-[1402px] mx-auto rounded-[30.5px] overflow-hidden ob-immersive-bg px-[24px] sm:px-[45.7px] py-[68px] sm:py-[112px] lg:py-[136px] flex flex-col justify-between gap-10"
            style={{
              boxShadow: '0px 0px 0px 0.4px rgba(111, 111, 111, 0.2)',
            }}
          >
            <span className="ob-eyebrow text-[#1d1d1d]/80">Engineering Standard</span>
            <p className="ob-scroll-statement text-[#1d1d1d] max-w-[920px]">
              Built to run in production, stay fast on mobile, and solve problems that actually matter in today&apos;s market.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="ob-micro text-[#1d1d1d]/75">
                6 Curated Systems · Zero Filler · Open To Work
              </span>
              <PlusMark light={false} size={28} />
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================
          7. MONUMENTAL CLOSING INVITATION (#contact)
          ===================================================== */}
      <footer
        id="contact"
        className="relative px-[19px] pt-[76px] pb-[30.5px] min-h-[666px] flex flex-col justify-between overflow-hidden"
      >
        {/* Orbital lines continuing behind footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[260px] right-[-180px] opacity-65"
        >
          <PearlescentOrb variant="footer" />
        </div>

        <div className="relative z-10 max-w-[1402px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-[45.7px] lg:gap-[19px]">
          {/* Left 7-column 4-line monumental invitation with embedded capsule */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <h2 className="ob-display text-[#1d1d1d]">How about we</h2>
            <p className="ob-display text-[#1d1d1d]">build a thing</p>
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 my-1">
              <span className="ob-display text-[#1d1d1d]">or two,</span>
              <ClosingCapsule
                label="Get in touch"
                onClick={() => setContactOpen(true)}
                className="w-[240px] sm:w-[305px]"
              />
            </div>
            <p className="ob-display text-[#1d1d1d]">
              to<span className="text-[#1d1d1d]/50">+</span>gether
            </p>
          </div>

          {/* Right 3 Compact Navigation Columns (max 573px) */}
          <div className="lg:col-start-8 lg:col-span-5 flex flex-col justify-start lg:px-[45.7px] max-w-[573px] w-full">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-[19px]">
              {/* Col 1: Navigate */}
              <div className="flex flex-col gap-[15.2px]">
                <span className="ob-micro text-[#1d1d1d]/55 mb-1">Index</span>
                <ArrowTextLink label="Work" href="#work" />
                <ArrowTextLink label="About" href="#about" />
                <ArrowTextLink label="Proof" href="#proof" />
              </div>

              {/* Col 2: Flagships */}
              <div className="flex flex-col gap-[15.2px]">
                <span className="ob-micro text-[#1d1d1d]/55 mb-1">Live</span>
                <ArrowTextLink label="Tredmart" href="https://tredmart.com" external />
                <ArrowTextLink label="Aegis" href={CURATED_PROJECTS[1].liveUrl} external />
                <ArrowTextLink label="Sentinel" href={CURATED_PROJECTS[2].liveUrl} external />
              </div>

              {/* Col 3: Connect */}
              <div className="flex flex-col gap-[15.2px]">
                <span className="ob-micro text-[#1d1d1d]/55 mb-1">Connect</span>
                <ArrowTextLink label="GitHub" href={CONTACT_DETAILS.githubUrl} external />
                <ArrowTextLink label="LinkedIn" href={CONTACT_DETAILS.linkedinUrl} external />
                <ArrowTextLink label="Email" href={`mailto:${CONTACT_DETAILS.directEmail}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Lower Baseline: Utility links low-left + Large Identity lower-right */}
        <div className="relative z-10 max-w-[1402px] w-full mx-auto mt-20 pt-8 border-t border-[rgba(111,111,111,0.2)] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="ob-micro text-[#1d1d1d]/65">
              {CONTACT_DETAILS.name} · {CONTACT_DETAILS.education}
            </span>
            <span className="ob-micro text-[#1d1d1d]/50">
              © 2026 Tanverse · {CONTACT_DETAILS.directEmail}
            </span>
          </div>

          <a
            href="#top"
            className="ob-focus ob-closing-identity text-[#1d1d1d] uppercase tracking-normal pr-0 sm:pr-[58px]"
          >
            Tanverse
          </a>
        </div>
      </footer>

      {/* Case-Study Modal Drawer */}
      <ProjectCaseDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Contact Drawer */}
      <ContactDrawer
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}

/* =========================================================
   OFF+BRAND Square Work Gallery Tile (9.5px corners, 30.5px inset caption, 30px +)
   ========================================================= */
function ProjectTile({
  project,
  onOpen,
}: {
  project: ProjectItem;
  onOpen: () => void;
}) {
  const isLight = project.themeMode === 'light';

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Inspect project ${project.name}`}
      className="ob-tile ob-focus group relative w-full aspect-square rounded-[9.5px] overflow-hidden border border-[rgba(111,111,111,0.2)] text-left flex flex-col justify-end p-[24px] sm:p-[30.5px] cursor-pointer bg-[#f1f0ec]"
    >
      {/* Full-bleed Square Artwork (scaled 1.05 at rest -> 1.0 on hover) */}
      <div className="ob-tile-media absolute inset-0 w-full h-full">
        <ProjectArtwork artworkKey={project.artworkKey} />
      </div>

      {/* Subtle Bottom Scrim for caption readability */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[44%] pointer-events-none"
        style={{
          background: isLight
            ? 'linear-gradient(to top, rgba(241, 240, 236, 0.94) 0%, rgba(241, 240, 236, 0.6) 45%, transparent 100%)'
            : 'linear-gradient(to top, rgba(13, 13, 15, 0.88) 0%, rgba(13, 13, 15, 0.35) 50%, transparent 100%)',
        }}
      />

      {/* Inset Caption (bottom-left) + 30px Plus Mark (bottom-right) */}
      <div className="relative z-10 w-full flex items-end justify-between gap-4">
        <div className="min-w-0">
          <span
            className={`ob-micro block mb-1.5 ${
              isLight ? 'text-[#1d1d1d]/65' : 'text-white/70'
            }`}
          >
            {project.num} · {project.category}
          </span>
          <span
            className={`ob-caption block truncate ${
              isLight ? 'text-[#1d1d1d]' : 'text-white'
            }`}
          >
            {project.name}
          </span>
        </div>

        <span className="transition-transform duration-300 group-hover:rotate-90">
          <PlusMark light={!isLight} size={30} />
        </span>
      </div>
    </button>
  );
}
