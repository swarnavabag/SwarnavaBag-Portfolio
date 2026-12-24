import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectEntry } from '../data/portfolio';
import {
  ChapterHeader,
  DrawingRule,
  EDITORIAL_EASE,
  useIsCompactViewport,
} from './EditorialPrimitives';

interface ProjectRowProps {
  project: ProjectEntry;
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
  isCompact: boolean;
}

function ProjectRow({
  project,
  isExpanded,
  onToggle,
  index,
  isCompact,
}: ProjectRowProps) {
  const prefersReduced = useReducedMotion();
  const hasPlate = Boolean(project.image || project.plateLabel?.trim());

  return (
    <motion.article
      initial={
        prefersReduced
          ? { opacity: 0 }
          : { opacity: 0, y: isCompact ? 10 : 18 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: isCompact ? 0.55 : 0.7,
        delay: index * 0.04,
        ease: EDITORIAL_EASE,
      }}
    >
      <DrawingRule tone="light" />

      <div
        className={`project-row-surface transition-colors duration-200 ${
          isExpanded ? 'bg-[#E5DCCD]/45' : ''
        }`}
      >
        {/* Interactive header row: stacked cleanly below 768px, 12-column ledger >= 768px */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isExpanded}
          aria-controls={`project-panel-${project.id}`}
          className="project-row-trigger w-full text-left py-6 sm:py-8 px-1 sm:px-3 md:px-4 active:bg-[#E5DCCD]/55 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B5532F] cursor-pointer"
        >
          {/* Mobile (< 768px) vertical stack */}
          <div className="md:hidden space-y-2.5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.06em]">
                <span className="text-[#B5532F] tabular-nums">{project.number}</span>
                <span aria-hidden="true" className="text-[#465450]">
                  ·
                </span>
                <span className="text-[#465450] tabular-nums">{project.year}</span>
              </div>

              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 -mr-1 items-center justify-center border border-[#14201E]/18 text-[#14201E] shrink-0"
              >
                {isExpanded ? (
                  <Minus className="w-4 h-4" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </span>
            </div>

            <h3 className="font-display text-[clamp(1.4rem,6vw,1.85rem)] font-light tracking-[-0.02em] leading-[1.18] text-[#14201E] wrap-anywhere pr-2">
              {project.title}
            </h3>

            <p className="font-mono text-xs tracking-[0.03em] text-[#465450] leading-relaxed wrap-anywhere">
              {project.stack.join('  ·  ')}
            </p>
          </div>

          {/* Desktop & Tablet (>= 768px) editorial 12-column row */}
          <div className="hidden md:grid grid-cols-12 gap-x-4 items-baseline">
            <span className="col-span-1 font-mono text-[13px] tracking-[0.06em] text-[#B5532F] tabular-nums">
              {project.number}
            </span>

            <div className="project-title-shift col-span-7 space-y-2 transition-transform duration-300 ease-out">
              <h3 className="font-display text-[clamp(1.6rem,2.4vw,2rem)] font-light tracking-[-0.02em] leading-[1.15] text-[#14201E] wrap-anywhere">
                {project.title}
              </h3>
              <p className="font-mono text-xs tracking-[0.04em] text-[#465450] wrap-anywhere">
                {project.stack.join('  ·  ')}
              </p>
            </div>

            <span className="col-span-2 font-mono text-xs tracking-[0.06em] text-[#465450] tabular-nums text-right">
              {project.year}
            </span>

            <div className="col-span-2 flex items-center justify-end gap-3">
              <span className="project-hover-arrow inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.05em] text-[#B5532F] opacity-0 -translate-x-2 transition-all duration-300 ease-out">
                <span>{isExpanded ? 'Close' : 'Inspect'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>

              <span
                aria-hidden="true"
                className="project-toggle-box inline-flex h-11 w-11 items-center justify-center border border-[#14201E]/18 text-[#14201E] transition-colors duration-200 shrink-0"
              >
                {isExpanded ? (
                  <Minus className="w-3.5 h-3.5" />
                ) : (
                  <Plus className="w-3.5 h-3.5" />
                )}
              </span>
            </div>
          </div>
        </button>

        {/* Expandable architectural plate preview & project notes */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={`project-panel-${project.id}`}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="overflow-hidden"
            >
              <div className="px-1 sm:px-3 md:px-4 pb-8 sm:pb-9 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
                <div className="hidden lg:block lg:col-span-1" />

                {/* Left: Description & direct links (>= 16px body, 44px tap targets) */}
                <div className={`${hasPlate ? 'lg:col-span-5' : 'lg:col-span-9'} space-y-5`}>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.06em] text-[#465450]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <p className="text-base leading-[1.75] text-[#14201E]">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-1">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link min-h-[44px] py-2 font-mono text-xs tracking-[0.05em] text-[#14201E] hover:text-[#B5532F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5532F]"
                    >
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>

                    {project.liveUrl?.trim() && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link min-h-[44px] py-2 font-mono text-xs tracking-[0.05em] text-[#B5532F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5532F]"
                    >
                      <span>Live Preview</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                  </div>
                </div>

                {/* Right: Editorial placeholder frame with locked 16:10 aspect-ratio */}
                {hasPlate && (
                  <div className="lg:col-span-6 w-full">
                    <div className="relative aspect-[16/10] w-full border border-[#14201E]/18 bg-[#EFE8DC] monograph-grain overflow-hidden">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="h-full w-full p-4 sm:p-7 flex flex-col justify-between">
                          <span
                            aria-hidden="true"
                            className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#14201E]/30"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#14201E]/30"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#14201E]/30"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#14201E]/30"
                          />

                          <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.05em] text-[#465450]">
                            <span>Plate {project.number}</span>
                            <span className="tabular-nums">{project.plateDimensions}</span>
                          </div>

                          <div className="my-auto py-3 text-center max-w-sm mx-auto space-y-1.5">
                            <p className="font-display italic text-[clamp(1.05rem,2.4vw,1.25rem)] text-[#14201E]">
                              {project.title.split('—')[0].trim()}
                            </p>
                            <p className="font-mono text-[11px] leading-relaxed text-[#465450] wrap-anywhere">
                              {project.plateLabel}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.04em] text-[#465450]">
                            <span className="shrink-0 tabular-nums">{project.year}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

/**
 * Chapter 05 — Work (Projects)
 */
export function Projects() {
  const prefersReduced = useReducedMotion();
  const isCompact = useIsCompactViewport();
  const { projects } = PORTFOLIO_DATA;
  const [expandedId, setExpandedId] = useState<string | null>(
    projects.items[0]?.id ?? null
  );

  return (
    <section
      id="work"
      aria-label="Chapter 05 — Work"
      className="bg-[#EFE8DC] text-[#14201E] chapter-section-pad"
    >
      <div className="monograph-container">
        <div className="mb-10 md:mb-16 space-y-6">
          <ChapterHeader
            numeral="05"
            label="Work"
            headingStart={projects.headingStart}
            headingEmphasis={projects.headingEmphasis}
            headingEnd={projects.headingEnd}
            tone="light"
          />

          <motion.p
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: isCompact ? 10 : 16 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: isCompact ? 0.55 : 0.7, ease: EDITORIAL_EASE }}
            className="max-w-2xl text-base md:text-[15px] leading-[1.75] text-[#465450]"
          >
            {projects.intro}
          </motion.p>
        </div>

        <div>
          {projects.items.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
              isCompact={isCompact}
              isExpanded={expandedId === project.id}
              onToggle={() =>
                setExpandedId((curr) => (curr === project.id ? null : project.id))
              }
            />
          ))}
          <DrawingRule tone="light" />
        </div>
      </div>
    </section>
  );
}