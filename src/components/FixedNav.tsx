import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowTextLink, SmallCapsule } from './OffBrandPrimitives';
import { CONTACT_DETAILS, CURATED_PROJECTS } from '../data/portfolioData';

interface FixedNavProps {
  onOpenContact: () => void;
}

/**
 * OFF+BRAND persistent corner frame aligned strictly to .ob-shell (max-w-1440px, var(--gutter))
 * Frosted glass pills prevent text collision when scrolling over artwork or headings.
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

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const navItems = [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Proof Ledger', href: '#proof' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Corners (aligned strictly to the page .ob-shell rail) */}
      <header className="fixed top-0 left-0 right-0 z-[1000] pointer-events-none pt-[var(--gutter)]">
        <div className="ob-shell flex items-center justify-between gap-3">
          <a
            href="#top"
            className="pointer-events-auto ob-focus ob-glass-canvas inline-flex items-center h-[38px] sm:h-[42px] px-4 rounded-[95.2px] ob-identity text-[#1d1d1d] uppercase"
          >
            Tanverse
          </a>

          <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-6 ob-glass-canvas h-[42px] px-5 rounded-[95.2px]"
            >
              <ArrowTextLink label="Work" href="#work" className="pb-[3px]" />
              <ArrowTextLink label="About" href="#about" className="pb-[3px]" />
              <ArrowTextLink label="Capabilities" href="#capabilities" className="pb-[3px]" />
            </nav>

            <SmallCapsule
              label="Contact"
              onClick={onOpenContact}
              className="min-w-[116px] sm:min-w-[152px] h-[38px] sm:h-[42px] px-4 sm:px-5"
            />
          </div>
        </div>
      </header>

      {/* Bottom Corners (anchored cleanly inside safe viewport edges) */}
      <div className="fixed bottom-0 left-0 right-0 z-[1001] pointer-events-none pb-[var(--gutter)]">
        <div className="ob-shell flex items-center justify-between">
          {/* Bottom-left solid anchor dot */}
          <div
            aria-hidden="true"
            className="w-[7px] h-[7px] rounded-full bg-[#1d1d1d] ml-1 mb-1 hidden sm:block"
          />
          <span className="sm:hidden" />

          {/* Bottom-right 46x46 Frosted Glass Menu Control */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="pointer-events-auto ob-focus ob-glass-canvas w-[46px] h-[46px] rounded-[9.5px] flex flex-col items-center justify-center gap-[4.5px] cursor-pointer transition-colors duration-200 hover:bg-[#f1f0ec]/90"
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
        </div>
      </div>

      {/* Full-viewport Frosted Glass Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.165, 0.84, 0.44, 1] }}
            className="fixed inset-0 z-[999] bg-[#e5e4e0]/82 backdrop-blur-2xl overflow-y-auto flex flex-col justify-between pt-[88px] pb-[88px]"
          >
            <div className="ob-shell relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-[19px] my-auto">
              <div className="md:col-span-7 flex flex-col gap-3 sm:gap-4">
                <span className="ob-eyebrow text-[#1d1d1d]/60 mb-1">Index</span>
                {navItems.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="ob-focus group flex items-baseline gap-3 sm:gap-4 text-[#1d1d1d] transition-opacity duration-200 hover:opacity-60"
                  >
                    <span className="ob-micro text-[#1d1d1d]/60 shrink-0">0{idx + 1}</span>
                    <span className="ob-manifesto">{item.label}</span>
                  </a>
                ))}
              </div>

              <div className="md:col-span-5 flex flex-col justify-end gap-6 ob-glass rounded-[9.5px] p-5 sm:p-7">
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

                <div className="flex flex-col gap-3 pt-4 border-t border-[rgba(111,111,111,0.2)]">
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
