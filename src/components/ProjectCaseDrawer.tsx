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
        <div className="fixed inset-0 z-[1100] flex items-center justify-center p-[19px]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1d1d1d]/35"
          />

          {/* Ivory Panel Study Modal */}
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.4, ease: [0.165, 0.84, 0.44, 1] }}
            className="relative z-10 w-full max-w-[1060px] max-h-[90vh] overflow-y-auto bg-[#f1f0ec] border border-[rgba(111,111,111,0.2)] rounded-[9.5px] p-5 sm:p-[30.5px]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[rgba(111,111,111,0.2)]">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="ob-micro text-[#1d1d1d]/60">{project.num}</span>
                <OutlineLabel>{project.category}</OutlineLabel>
                <span className="ob-micro text-[#1d1d1d]/60">{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="ob-focus w-10 h-10 rounded-[9.5px] border border-[rgba(111,111,111,0.2)] bg-[#e5e4e0] text-[#1d1d1d] flex items-center justify-center cursor-pointer transition-colors hover:bg-white"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 3L13 13M13 3L3 13" stroke="#1d1d1d" strokeWidth="1.4" />
                </svg>
              </button>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[30.5px] pt-[30.5px]">
              {/* Square Artwork */}
              <div className="lg:col-span-5">
                <div className="aspect-square w-full rounded-[9.5px] overflow-hidden border border-[rgba(111,111,111,0.2)]">
                  <ProjectArtwork artworkKey={project.artworkKey} />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="ob-micro px-2.5 py-1.5 border border-[rgba(111,111,111,0.2)] rounded-[6.5px] bg-[#e5e4e0] text-[#1d1d1d]"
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
                  <p className="ob-body-large text-[#1d1d1d] mt-5">{project.summary}</p>

                  <div className="mt-8 space-y-5 border-t border-[rgba(111,111,111,0.2)] pt-6">
                    <div>
                      <span className="ob-micro text-[#1d1d1d]/60 block mb-2">Problem</span>
                      <p className="ob-body-large text-[#1d1d1d]/85">{project.problem}</p>
                    </div>
                    <div>
                      <span className="ob-micro text-[#1d1d1d]/60 block mb-2">System</span>
                      <p className="ob-body-large text-[#1d1d1d]/85">{project.system}</p>
                    </div>
                    <div>
                      <span className="ob-micro text-[#1d1d1d]/60 block mb-2">Outcome</span>
                      <p className="ob-body-large text-[#1d1d1d]/85">{project.impact}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="ob-micro border border-[#1d1d1d] rounded-[6.5px] px-[7px] py-[4px] text-[#1d1d1d]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions (GitHub button strictly omitted for Tredmart) */}
                <div className="pt-6 border-t border-[rgba(111,111,111,0.2)] flex flex-wrap items-center gap-3">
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
