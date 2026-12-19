import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  ChapterHeader,
  EDITORIAL_EASE,
  useIsCompactViewport,
} from './EditorialPrimitives';

/**
 * Chapter 03 — Education
 * Vertical editorial timeline whose hairline draws downward directly from useScroll.
 * Strictly single-column below 768px with the line pinned to the left edge and entries on the right.
 */
export function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isCompact = useIsCompactViewport();
  const { education } = PORTFOLIO_DATA;

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 70%'],
  });

  return (
    <section
      id="education"
      aria-label="Chapter 03 — Education"
      className="bg-[#EFE8DC] text-[#14201E] chapter-section-pad"
    >
      <div className="monograph-container">
        <ChapterHeader
          numeral="03"
          label="Education"
          headingStart={education.headingStart}
          headingEmphasis={education.headingEmphasis}
          headingEnd={education.headingEnd}
          tone="light"
        />

        {/* Scroll-drawing vertical timeline (track centered at 4.5px, diamond nodes at left-0) */}
        <div ref={timelineRef} className="relative w-full max-w-none">
          {/* Base subtle track */}
          <div
            aria-hidden="true"
            className="absolute left-[4px] top-2 bottom-2 w-px bg-[#14201E]/15"
          />

          {/* Terracotta path drawing downward directly from scroll progress */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: prefersReduced ? 1 : scrollYProgress }}
            className="absolute left-[4px] top-2 bottom-2 w-px origin-top bg-[#B5532F]"
          />

          <ol className="space-y-10 md:space-y-14">
            {education.entries.map((entry, idx) => (
              <motion.li
                key={entry.id}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: isCompact ? 12 : 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: isCompact ? 0.55 : 0.7,
                  delay: idx * 0.05,
                  ease: EDITORIAL_EASE,
                }}
                className="relative pl-7 sm:pl-10 md:pl-14"
              >
                {/* Architectural diamond node centered cleanly over the 1px vertical track */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[7px] h-[9px] w-[9px] rotate-45 border border-[#B5532F] bg-[#EFE8DC]"
                />

                {/* Single column below 768px; two-column editorial split from 768px upward */}
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                  {/* Years & location metadata */}
                  <div className="lg:col-span-3 space-y-1">
                    <p className="font-mono text-xs sm:text-[13px] tracking-[0.06em] text-[#B5532F] tabular-nums">
                      {entry.years}
                    </p>
                    <p className="font-mono text-[11px] tracking-[0.04em] text-[#465450]">
                      {entry.location}
                    </p>
                  </div>

                  {/* Institution, degree, editorial note (>= 16px body on mobile) */}
                  <div className="lg:col-span-6 space-y-2">
                    <h3 className="font-display text-[clamp(1.35rem,3vw,1.65rem)] font-normal tracking-[-0.02em] leading-[1.2] text-[#14201E] wrap-anywhere">
                      {entry.institution}
                    </h3>
                    <p className="text-base md:text-[15px] font-medium text-[#14201E]">
                      {entry.degree}
                    </p>
                    <p className="text-base md:text-[15px] leading-[1.72] text-[#465450] pt-1 max-w-xl">
                      {entry.note}
                    </p>
                  </div>
                  {/* Academic performance column */}
                  <div className="lg:col-span-3 pt-1">
                    <p className="font-mono text-[11px] tracking-[0.06em] text-[#465450] uppercase">
                      {entry.result.label}
                    </p>

                    <p className="font-display text-3xl md:text-4xl text-[#B5532F] mt-2">
                      {entry.result.value}
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
