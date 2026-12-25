import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  CAPABILITIES,
  CONTACT_DETAILS,
  CURATED_PROJECTS,
  PROOF_LEDGER,
  type ProjectItem,
} from './data/portfolioData';
import OrbitalGlidingStage from './components/OrbitalGlidingStage';
import Gliding3DCard from './components/Gliding3DCard';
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

const CONSTELLATION_ROW_A = [
  { metric: '2.84 MS', label: 'ExecuTorch INT8 Inference' },
  { metric: '< 5 MS', label: 'Zero-Trust Semantic Cache' },
  { metric: '160-BIT', label: 'Kademlia DHT XOR Routing' },
];

const CONSTELLATION_ROW_B = [
  { metric: '0 KB', label: 'Cloud Audio Egress' },
  { metric: 'EXG / GRVI', label: 'Canvas Leaf Pathology' },
  { metric: 'LIVE', label: 'Tredmart Commerce' },
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [expandedCapability, setExpandedCapability] = useState<string>('01');

  // Scroll-linked 3D counter-gliding hero phrases
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const phrase1X = useTransform(heroProgress, [0, 1], ['0vw', '-6vw']);
  const phrase2X = useTransform(heroProgress, [0, 1], ['0vw', '6vw']);
  const phrase3X = useTransform(heroProgress, [0, 1], ['0vw', '-4vw']);
  const heroOpacity = useTransform(heroProgress, [0, 0.85], [1, 0.25]);

  // Scroll-linked gliding Capability Constellation
  const constellationRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: constProgress } = useScroll({
    target: constellationRef,
    offset: ['start end', 'end start'],
  });
  const rowAX = useTransform(constProgress, [0, 1], ['-3vw', '3vw']);
  const rowBX = useTransform(constProgress, [0, 1], ['3vw', '-3vw']);

  // Scroll-linked 3D glide scale for Immersive Colour Declaration
  const declRef = useRef<HTMLElement>(null);
  const { scrollYProgress: declProgress } = useScroll({
    target: declRef,
    offset: ['start end', 'end start'],
  });
  const declScale = useTransform(declProgress, [0, 0.45, 1], [0.955, 1, 0.985]);
  const declRotX = useTransform(declProgress, [0, 0.45, 1], [4, 0, -2]);

  return (
    <div id="top" className="min-h-screen bg-[#e5e4e0] text-[#1d1d1d] overflow-x-clip relative">
      {/* Persistent Continuous 3D Gliding Pearlescent Orb & Tilted Orbital Rings */}
      <OrbitalGlidingStage />

      {/* Persistent OFF+BRAND Glassmorphic Corner Navigation */}
      <FixedNav onOpenContact={() => setContactOpen(true)} />

      <main className="relative z-10 w-full overflow-x-clip">
        {/* =====================================================
            1. FIRST SCREEN — ORBITAL STAGGERED 3D GLIDING OPENING
            Fits cleanly in one laptop (1280×720–1440×900) and mobile (375×812) viewport
            ===================================================== */}
        <section
          ref={heroRef}
          aria-label="Opening statement"
          className="relative min-h-[100svh] lg:h-[100svh] lg:max-h-[920px] w-full flex flex-col overflow-x-clip pt-[86px] sm:pt-[102px] pb-[78px] sm:pb-[46px]"
        >
          <motion.div
            style={{ opacity: heroOpacity }}
            className="ob-shell flex-1 flex flex-col justify-between gap-6 sm:gap-8"
          >
            {/* Phrase 1 — Upper Left */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: [0.165, 0.84, 0.44, 1] }}
              style={{ x: phrase1X }}
              className="w-full grid grid-cols-12 gap-[var(--gutter)] items-start will-change-transform"
            >
              <div className="col-span-12 lg:col-span-9 flex flex-col items-start gap-3 sm:gap-4">
                <span className="ob-glass-canvas rounded-[95.2px] px-3.5 py-1.5 ob-micro text-[#1d1d1d]/80">
                  Tanmay Dhoot · AIML + Systems
                </span>
                <h1 className="ob-display text-[#1d1d1d]">A different</h1>
              </div>
            </motion.div>

            {/* Phrase 2 — Middle Right */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.76, delay: 0.12, ease: [0.165, 0.84, 0.44, 1] }}
              style={{ x: phrase2X }}
              className="w-full grid grid-cols-12 gap-[var(--gutter)] will-change-transform"
            >
              <div className="col-span-12 text-right">
                <p className="ob-display text-[#1d1d1d]">Engineering</p>
              </div>
            </motion.div>

            {/* Phrase 3 — Lower Left + Scroll Cue */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.76, delay: 0.24, ease: [0.165, 0.84, 0.44, 1] }}
              style={{ x: phrase3X }}
              className="w-full grid grid-cols-12 gap-[var(--gutter)] items-end will-change-transform"
            >
              <div className="col-span-12 sm:col-span-9">
                <p className="ob-display text-[#1d1d1d]">Approach</p>
              </div>
              <div className="col-span-12 sm:col-span-3 flex sm:justify-end sm:pr-[58px] pt-1">
                <a
                  href="#about"
                  className="ob-focus ob-glass-canvas rounded-[95.2px] px-4 py-2 ob-micro text-[#1d1d1d]/80 hover:text-[#1d1d1d] transition-colors inline-flex items-center gap-2"
                >
                  <span>Scroll to glide</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* =====================================================
            2. INSET MANIFESTO + FROSTED GLASS SUPPORT COLUMNS (#about)
            ===================================================== */}
        <section id="about" className="relative py-20 sm:py-28 lg:py-[144px] overflow-x-clip">
          <div className="ob-shell grid grid-cols-1 lg:grid-cols-12 gap-[var(--gutter)]">
            {/* Left Rail Eyebrow */}
            <div className="lg:col-span-2 flex flex-col items-start gap-[8px] mb-4 lg:mb-0">
              <span className="ob-eyebrow text-[#1d1d1d]">About</span>
              <OutlineLabel>Tanmay Dhoot</OutlineLabel>
            </div>

            {/* Broad Central-Right Manifesto */}
            <div className="lg:col-start-3 lg:col-span-10">
              <motion.h2
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.72, ease: [0.165, 0.84, 0.44, 1] }}
                className="ob-manifesto text-[#1d1d1d] max-w-[1165px]"
              >
                With intelligence <span className="text-[#1d1d1d]/50">+</span> craft, we build products that hold a place in the market.
              </motion.h2>

              {/* Frosted Glass Support Block */}
              <Gliding3DCard maxTilt={3.5} delay={0.08} className="mt-10 sm:mt-14 lg:mt-16 max-w-[1165px]">
                <div className="ob-glass rounded-[9.5px] p-5 sm:p-[30.5px] grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-[30.5px]">
                  <div className="md:col-span-5">
                    <p className="ob-label text-[#1d1d1d] leading-relaxed">
                      AIML engineer &amp; systems architect at SVKM&apos;s NMIMS Shirpur. Shipping production systems across Edge AI, security, commerce &amp; distributed compute.
                    </p>
                  </div>

                  <div className="md:col-span-7 space-y-[15.2px] md:border-l md:border-[rgba(111,111,111,0.18)] md:pl-[30.5px]">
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
              </Gliding3DCard>
            </div>
          </div>
        </section>

        {/* =====================================================
            3. STAGGERED 3D GLIDING WORK GALLERY (#work / #projects)
            Single sequential grid guarantees 01 -> 06 order on mobile
            and staggered 2-column gallery offset on tablet/laptop/desktop
            ===================================================== */}
        <section id="work" className="relative py-20 sm:py-28 lg:py-[144px] overflow-x-clip">
          <span id="projects" className="sr-only" aria-hidden="true" />

          <div className="ob-shell grid grid-cols-1 lg:grid-cols-12 gap-[var(--gutter)] items-start">
            {/* Broad Left Rail (Sticky on desktop) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-[104px] pb-8 lg:pb-0 flex flex-col items-start gap-[15.2px]">
              <div className="flex flex-col items-start gap-[8px]">
                <span className="ob-eyebrow text-[#1d1d1d] flex items-start gap-1.5">
                  Selected Work
                  <sup className="ob-micro text-[#1d1d1d]/65 mt-0.5">09</sup>
                </span>
                <OutlineLabel>Curated Production</OutlineLabel>
              </div>

              <div className="ob-glass rounded-[9.5px] p-5 max-w-[320px] w-full">
                <p className="ob-body-tracked text-[#1d1d1d]/85">
                  Nine production systems chosen for real-world market utility: live commerce alongside eight flagship GitHub builds — including three research-backed direct-revenue platforms.
                </p>
                <div className="pt-4">
                  <SmallCapsule label="GitHub Index" href={CONTACT_DETAILS.githubUrl} external />
                </div>
              </div>
            </aside>

            {/* Right 8-Column Sequential Staggered 3D Square Gallery */}
            <div className="lg:col-span-8 w-full max-w-[928px] lg:ml-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--gutter)] items-start sm:[&>*:nth-child(even)]:mt-[76px]">
                {CURATED_PROJECTS.map((proj, index) => (
                  <Gliding3DCard
                    key={proj.id}
                    delay={(index % 2) * 0.08}
                    maxTilt={7}
                    className="w-full"
                  >
                    <ProjectTile project={proj} onOpen={() => setSelectedProject(proj)} />
                  </Gliding3DCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            4. FLOATING GLASS CAPABILITY CONSTELLATION + STACK (#capabilities)
            ===================================================== */}
        <section id="capabilities" className="relative py-20 sm:py-28 lg:py-[144px] overflow-x-clip">
          {/* Scroll-Gliding Spatial Glass Constellation */}
          <div ref={constellationRef} className="w-full mb-16 sm:mb-24 space-y-3 sm:space-y-4 overflow-x-clip">
            <motion.div
              style={{ x: rowAX }}
              className="ob-shell grid grid-cols-1 sm:grid-cols-3 gap-[var(--gutter)] will-change-transform"
            >
              {CONSTELLATION_ROW_A.map((item) => (
                <div
                  key={item.label}
                  className="ob-glass rounded-[9.5px] px-5 py-5 flex items-baseline justify-between gap-4"
                >
                  <span className="ob-micro text-[#1d1d1d]/65 truncate">{item.label}</span>
                  <span className="ob-label text-[#1d1d1d] shrink-0">{item.metric}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              style={{ x: rowBX }}
              className="ob-shell grid grid-cols-1 sm:grid-cols-3 gap-[var(--gutter)] will-change-transform"
            >
              {CONSTELLATION_ROW_B.map((item) => (
                <div
                  key={item.label}
                  className="ob-glass rounded-[9.5px] px-5 py-5 flex items-baseline justify-between gap-4"
                >
                  <span className="ob-micro text-[#1d1d1d]/65 truncate">{item.label}</span>
                  <span className="ob-label text-[#1d1d1d] shrink-0">{item.metric}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="ob-shell">
            <div className="max-w-[1165px] mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--gutter)] mb-10 sm:mb-14">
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

              {/* Overlapping Frosted Glass Capability Sheets (-15.2px offset) */}
              <div className="flex flex-col pb-[15.2px]">
                {CAPABILITIES.map((cap) => {
                  const isOpen = expandedCapability === cap.num;
                  return (
                    <div
                      key={cap.num}
                      className={`relative rounded-t-[9.5px] px-5 sm:px-[30.5px] pt-[19px] pb-[34px] mb-[-15.2px] transition-colors duration-200 ${
                        isOpen
                          ? 'ob-glass bg-[#ffffff]/72 z-10'
                          : 'ob-glass hover:bg-[#f1f0ec]/78'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedCapability(isOpen ? '' : cap.num)}
                        aria-expanded={isOpen}
                        className="ob-focus w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <div className="flex items-baseline gap-3 sm:gap-7 min-w-0">
                          <span className="ob-micro text-[#1d1d1d]/60 shrink-0">{cap.num}</span>
                          <span className="ob-capability-title text-[#1d1d1d]">{cap.title}</span>
                        </div>
                        <span
                          className="transition-transform duration-300 shrink-0"
                          style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                        >
                          <PlusMark light={false} size={22} />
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
                                  <li key={line} className="ob-body text-[#1d1d1d]/80 flex items-start gap-2.5">
                                    <span className="ob-micro mt-[5px] text-[#1d1d1d]/50">+</span>
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                              <p className="ob-micro text-[#1d1d1d]/65 pt-1">{cap.stack}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            5. GLASSMORPHIC PROOF LEDGER ROWS (#proof / #experience)
            ===================================================== */}
        <section id="proof" className="relative py-20 sm:py-28 lg:py-[144px] overflow-x-clip">
          <span id="experience" className="sr-only" aria-hidden="true" />

          <div className="ob-shell grid grid-cols-1 lg:grid-cols-12 gap-[var(--gutter)]">
            {/* Left Rail */}
            <div className="lg:col-span-3 flex flex-col items-start gap-[8px] mb-6 lg:mb-0">
              <span className="ob-eyebrow text-[#1d1d1d] flex items-start gap-1.5">
                Experience &amp; Proof
                <sup className="ob-micro text-[#1d1d1d]/65 mt-0.5">09</sup>
              </span>
              <OutlineLabel>Verified Record</OutlineLabel>
              <p className="ob-body-tracked text-[#1d1d1d]/75 max-w-[260px] mt-2">
                Internships, technical leadership, and verified credentials — kept strictly concise.
              </p>
            </div>

            {/* Wide Frosted Glass Ledger */}
            <div className="lg:col-span-9">
              <div className="ob-glass rounded-[9.5px] px-4 sm:px-[30.5px] py-2">
                {PROOF_LEDGER.map((row, idx) => (
                  <div
                    key={row.index}
                    className={`grid grid-cols-12 gap-3 sm:gap-[19px] py-[20px] sm:py-[26px] items-baseline transition-colors duration-200 hover:bg-white/35 -mx-2 px-2 rounded-[6.5px] ${
                      idx !== 0 ? 'border-t border-[rgba(111,111,111,0.18)]' : ''
                    }`}
                  >
                    <span className="col-span-2 sm:col-span-1 ob-micro text-[#1d1d1d]/60">
                      {row.index}
                    </span>
                    <div className="col-span-10 sm:col-span-6 min-w-0">
                      {row.verifyUrl ? (
                        <a
                          href={row.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="ob-focus text-[19px] sm:text-[24px] leading-tight font-normal text-[#1d1d1d] hover:opacity-65 transition-opacity inline-flex items-baseline gap-2"
                        >
                          <span>{row.organization}</span>
                          <span className="ob-micro text-[#1d1d1d]/55" aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <p className="text-[19px] sm:text-[24px] leading-tight font-normal text-[#1d1d1d]">
                          {row.organization}
                        </p>
                      )}
                      <p className="ob-body text-[#1d1d1d]/75 mt-1">{row.role}</p>
                    </div>
                    <div className="col-start-3 col-span-10 sm:col-start-8 sm:col-span-5 sm:text-right flex sm:flex-col items-baseline sm:items-end justify-between gap-1">
                      <span className="ob-micro text-[#1d1d1d]/72">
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
            6. BOUNDED IMMERSIVE COLOUR DECLARATION (3D scroll-glide scale)
            ===================================================== */}
        <section ref={declRef} className="py-10 sm:py-16" style={{ perspective: '1200px' }}>
          <div className="ob-shell">
            <motion.div
              style={{ scale: declScale, rotateX: declRotX }}
              className="rounded-[30.5px] overflow-hidden ob-immersive-bg px-[22px] sm:px-[45.7px] py-[60px] sm:py-[104px] lg:py-[128px] flex flex-col justify-between gap-8 sm:gap-10 will-change-transform relative"
            >
              {/* Inner frosted sheen edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[30.5px]"
                style={{
                  boxShadow:
                    'inset 0 1px 0 rgba(255, 255, 255, 0.7), inset 0 0 0 1px rgba(255, 255, 255, 0.36)',
                }}
              />

              <span className="relative z-10 ob-eyebrow text-[#1d1d1d]/85">Engineering Standard</span>
              <p className="relative z-10 ob-scroll-statement text-[#1d1d1d] max-w-[920px]">
                Built to run in production, stay fast on mobile, and solve problems that actually matter in today&apos;s market.
              </p>
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                <span className="ob-glass-canvas rounded-[95.2px] px-3.5 py-1.5 ob-micro text-[#1d1d1d]/80">
                  9 Curated Systems · 33 Papers Cited · Open To Work
                </span>
                <PlusMark light={false} size={26} />
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* =====================================================
          7. MONUMENTAL CLOSING INVITATION (#contact)
          Safe bottom clearance prevents fixed Menu button overlap
          ===================================================== */}
      <footer
        id="contact"
        className="relative z-10 pt-[72px] pb-[92px] sm:pb-[38px] min-h-[600px] lg:min-h-[666px] flex flex-col justify-between overflow-x-clip"
      >
        <div className="ob-shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[19px]">
          {/* Left 7-column 4-line monumental invitation with embedded glass capsule */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <h2 className="ob-display text-[#1d1d1d]">How about we</h2>
            <p className="ob-display text-[#1d1d1d]">build a thing</p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-5 my-1.5">
              <span className="ob-display text-[#1d1d1d]">or two,</span>
              <ClosingCapsule
                label="Get in touch"
                onClick={() => setContactOpen(true)}
                className="w-[216px] sm:w-[305px]"
              />
            </div>
            <p className="ob-display text-[#1d1d1d]">
              to<span className="text-[#1d1d1d]/50">+</span>gether
            </p>
          </div>

          {/* Right 3 Compact Navigation Columns inside Frosted Glass Frame */}
          <div className="lg:col-start-8 lg:col-span-5 flex flex-col justify-start w-full">
            <div className="ob-glass rounded-[9.5px] p-5 sm:p-[30.5px] grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-[19px]">
              {/* Col 1: Navigate */}
              <div className="flex flex-col gap-[15.2px]">
                <span className="ob-micro text-[#1d1d1d]/55">Index</span>
                <ArrowTextLink label="Work" href="#work" />
                <ArrowTextLink label="About" href="#about" />
                <ArrowTextLink label="Proof" href="#proof" />
              </div>

              {/* Col 2: Flagships */}
              <div className="flex flex-col gap-[15.2px]">
                <span className="ob-micro text-[#1d1d1d]/55">Live</span>
                <ArrowTextLink label="Tredmart" href="https://tredmart.com" external />
                <ArrowTextLink label="LumenWall" href={CURATED_PROJECTS[6].liveUrl} external />
                <ArrowTextLink label="ClauseShield" href={CURATED_PROJECTS[7].liveUrl} external />
              </div>

              {/* Col 3: Connect */}
              <div className="flex flex-col gap-[15.2px] col-span-2 sm:col-span-1">
                <span className="ob-micro text-[#1d1d1d]/55">Connect</span>
                <ArrowTextLink label="GitHub" href={CONTACT_DETAILS.githubUrl} external />
                <ArrowTextLink label="LinkedIn" href={CONTACT_DETAILS.linkedinUrl} external />
                <ArrowTextLink label="Email" href={`mailto:${CONTACT_DETAILS.directEmail}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Lower Baseline aligned strictly to .ob-shell with clear space for Menu control */}
        <div className="ob-shell mt-16 sm:mt-20">
          <div className="pt-7 border-t border-[rgba(111,111,111,0.2)] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="flex flex-col gap-1.5 min-w-0">
              <span className="ob-micro text-[#1d1d1d]/65">
                {CONTACT_DETAILS.name} · {CONTACT_DETAILS.education}
              </span>
              <span className="ob-micro text-[#1d1d1d]/50 break-all">
                © 2026 Tanverse · {CONTACT_DETAILS.directEmail}
              </span>
            </div>

            <a
              href="#top"
              className="ob-focus ob-closing-identity text-[#1d1d1d] uppercase sm:pr-[62px] self-start sm:self-end"
            >
              Tanverse
            </a>
          </div>
        </div>
      </footer>

      {/* Frosted Glass Case-Study Modal Drawer */}
      <ProjectCaseDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Frosted Glass Contact Drawer */}
      <ContactDrawer
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}

/* =========================================================
   OFF+BRAND Square Work Gallery Tile with Frosted Glass Caption Pill
   (9.5px corners, 20–30.5px inset, 28–30px + mark)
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
      className="ob-tile ob-focus group relative w-full aspect-square rounded-[9.5px] overflow-hidden border border-white/60 text-left flex flex-col justify-end p-[16px] sm:p-[24px] cursor-pointer bg-[#f1f0ec]"
      style={{
        boxShadow:
          '0 0 0 1px rgba(111, 111, 111, 0.18), 0 14px 36px rgba(29, 29, 29, 0.08)',
      }}
    >
      {/* Full-bleed Square Artwork */}
      <div className="ob-tile-media absolute inset-0 w-full h-full">
        <ProjectArtwork artworkKey={project.artworkKey} />
      </div>

      {/* Inset Frosted Glass Caption Bar + Plus Mark */}
      <div
        className={`relative z-10 w-full flex items-center justify-between gap-3 rounded-[9.5px] px-4 py-3 ${
          isLight ? 'ob-glass' : 'ob-glass-dark'
        }`}
      >
        <div className="min-w-0">
          <span
            className={`ob-micro block mb-1 ${
              isLight ? 'text-[#1d1d1d]/68' : 'text-white/75'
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

        <span className="transition-transform duration-300 group-hover:rotate-90 shrink-0">
          <PlusMark light={!isLight} size={24} />
        </span>
      </div>
    </button>
  );
}
