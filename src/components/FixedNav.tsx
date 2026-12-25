import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowTextLink, SmallCapsule } from './OffBrandPrimitives';
import { CONTACT_DETAILS, CURATED_PROJECTS } from '../data/portfolioData';

interface FixedNavProps {
  onOpenContact: () => void;
}

/**
 * OFF+BRAND persistent corner frame (padding: 19px, z-index: 1000)
 * - Top-left: identity wordmark
 * - Top-right: two slim arrow links + Contact capsule
 * - Bottom-left: tiny solid #1d1d1d anchor dot
 * - Bottom-right: 46x46 Menu control (9.5px radius, #e5e4e0, 3 fine strokes)
 */
export default function FixedNav({ onOpenContact }: FixedNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Proof Ledger', href: '#proof' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Corners */}
      <header className="fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between p-[19px] pointer-events-none">
        <a
          href="#top"
          className="pointer-events-auto ob-focus ob-identity text-[#1d1d1d] tracking-normal uppercase"
          style={{ fontSize: 'clamp(19px, 1.8vw, 30.5px)', lineHeight: 1 }}
        >
          Tanverse
        </a>

        <div className="pointer-events-auto flex items-center gap-4 sm:gap-7">
          <div className="hidden md:flex items-center gap-7">
            <ArrowTextLink label="Work" href="#work" />
            <ArrowTextLink label="About" href="#about" />
          </div>
          <SmallCapsule
            label="Contact"
            onClick={onOpenContact}
            className="min-w-[128px] sm:min-w-[171px] h-[38px] sm:h-[42px] px-4 sm:px-5"
          />
        </div>
      </header>

      {/* Bottom-left anchor dot */}
      <div
        aria-hidden="true"
        className="fixed bottom-[34px] left-[19px] z-[1000] hidden sm:block w-[7px] h-[7px] rounded-full bg-[#1d1d1d] pointer-events-none"
      />

      {/* Bottom-right Menu Control (46x46, 9.5px radius, 3 fine horizontal strokes) */}
      <button
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
        className="fixed bottom-[19px] right-[19px] z-[1001] ob-focus w-[46px] h-[46px] rounded-[9.5px] bg-[#e5e4e0] border border-[rgba(111,111,111,0.2)] flex flex-col items-center justify-center gap-[4.5px] cursor-pointer transition-colors duration-200 hover:bg-[#f1f0ec]"
      >
        <span
          className="block w-[18px] h-[1px] bg-[#1d1d1d] transition-transform duration-300"
          style={menuOpen ? { transform: 'translateY(5.5px) rotate(45deg)' } : undefined}
        />
        <span
          className="block w-[18px] h-[1px] bg-[#1d1d1d] transition-opacity duration-200"
          style={menuOpen ? { opacity: 0 } : undefined}
        />
        <span
          className="block w-[18px] h-[1px] bg-[#1d1d1d] transition-transform duration-300"
          style={menuOpen ? { transform: 'translateY(-5.5px) rotate(-45deg)' } : undefined}
        />
      </button>

      {/* Full-viewport Warm Canvas Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.165, 0.84, 0.44, 1] }}
            className="fixed inset-0 z-[999] bg-[#e5e4e0] overflow-y-auto flex flex-col justify-between p-[19px] pt-[96px] pb-[84px]"
          >
            {/* Subtle orbital lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-dashed border-[#bfbebe]"
            />

            <div className="relative z-10 max-w-[1402px] w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-[19px] my-auto">
              <div className="md:col-span-7 flex flex-col gap-3 sm:gap-4">
                <span className="ob-eyebrow text-[#1d1d1d]/60 mb-2">Index</span>
                {navItems.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="ob-focus group flex items-baseline gap-4 text-[#1d1d1d] transition-opacity duration-200 hover:opacity-60"
                  >
                    <span className="ob-micro text-[#1d1d1d]/60">0{idx + 1}</span>
                    <span className="ob-manifesto">{item.label}</span>
                  </a>
                ))}
              </div>

              <div className="md:col-span-5 flex flex-col justify-end gap-8 mt-10 md:mt-0 border-t md:border-t-0 md:border-l border-[rgba(111,111,111,0.2)] pt-8 md:pt-0 md:pl-8">
                <div>
                  <span className="ob-eyebrow text-[#1d1d1d]/60 block mb-4">Selected Work</span>
                  <div className="flex flex-col gap-3">
                    {CURATED_PROJECTS.map((proj) => (
                      <ArrowTextLink
                        key={proj.id}
                        label={`${proj.num} · ${proj.name}`}
                        href={proj.liveUrl}
                        external
                        className="w-full"
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="ob-eyebrow text-[#1d1d1d]/60 block mb-1">Elsewhere</span>
                  <ArrowTextLink label="GitHub" href={CONTACT_DETAILS.githubUrl} external className="w-full" />
                  <ArrowTextLink label="LinkedIn" href={CONTACT_DETAILS.linkedinUrl} external className="w-full" />
                  <ArrowTextLink label="Resume PDF" href={CONTACT_DETAILS.resumeUrl} external className="w-full" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
