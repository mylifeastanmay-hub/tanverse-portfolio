import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '../data/portfolioData';
import ProjectArtwork from './ProjectArtwork';
import { OutlineLabel, SmallCapsule } from './OffBrandPrimitives';

interface ProjectCaseDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectCaseDrawer({ project, onClose }: ProjectCaseDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center p-[var(--gutter)]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1d1d1d]/30 backdrop-blur-sm"
          />

          {/* Frosted Glass Ivory Study Modal */}
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, y: 28, rotateX: 4 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.42, ease: [0.165, 0.84, 0.44, 1] }}
            className="ob-glass-modal relative z-10 w-full max-w-[1060px] max-h-[88svh] overflow-y-auto rounded-[9.5px] p-4 sm:p-[30.5px]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 pb-4 sm:pb-5 border-b border-[rgba(111,111,111,0.2)]">
              <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap min-w-0">
                <span className="ob-micro text-[#1d1d1d]/60">{project.num}</span>
                <OutlineLabel>{project.category}</OutlineLabel>
                <span className="ob-micro text-[#1d1d1d]/60">{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="ob-focus ob-glass-canvas w-10 h-10 rounded-[9.5px] text-[#1d1d1d] flex items-center justify-center cursor-pointer transition-colors hover:bg-white shrink-0"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 3L13 13M13 3L3 13" stroke="#1d1d1d" strokeWidth="1.4" />
                </svg>
              </button>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-[30.5px] pt-5 sm:pt-[30.5px]">
              {/* Square Artwork */}
              <div className="lg:col-span-5">
                <div className="aspect-square w-full rounded-[9.5px] overflow-hidden border border-[rgba(111,111,111,0.2)]">
                  <ProjectArtwork artworkKey={project.artworkKey} />
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="ob-micro px-2.5 py-1.5 rounded-[6.5px] ob-glass-canvas text-[#1d1d1d]"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              {/* Case Study Prose */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div>
                  <h3 id="case-study-title" className="ob-manifesto text-[#1d1d1d]">
                    {project.name}
                  </h3>
                  <p className="ob-body-large text-[#1d1d1d] mt-4">{project.summary}</p>

                  <div className="mt-6 space-y-5 border-t border-[rgba(111,111,111,0.2)] pt-5">
                    <div>
                      <span className="ob-micro text-[#1d1d1d]/60 block mb-1.5">Problem</span>
                      <p className="ob-body-large text-[#1d1d1d]/85">{project.problem}</p>
                    </div>
                    <div>
                      <span className="ob-micro text-[#1d1d1d]/60 block mb-1.5">System</span>
                      <p className="ob-body-large text-[#1d1d1d]/85">{project.system}</p>
                    </div>
                    <div>
                      <span className="ob-micro text-[#1d1d1d]/60 block mb-1.5">Outcome</span>
                      <p className="ob-body-large text-[#1d1d1d]/85">{project.impact}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="ob-micro border border-[#1d1d1d]/80 rounded-[6.5px] px-[7px] py-[4px] text-[#1d1d1d] bg-white/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions (GitHub button strictly omitted for Tredmart) */}
                <div className="pt-5 border-t border-[rgba(111,111,111,0.2)] flex flex-wrap items-center gap-3">
                  <SmallCapsule label="Launch Live" href={project.liveUrl} external />
                  {project.githubUrl && (
                    <SmallCapsule label="View Source" href={project.githubUrl} external />
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
