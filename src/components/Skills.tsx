import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  ChapterHeader,
  DrawingRule,
  EDITORIAL_EASE,
  useIsCompactViewport,
} from './EditorialPrimitives';

/**
 * Chapter 04 — Craft (Skills)
 * Dedicated deep teal (#12302F) dark chapter.
 * Single column below 768px with descriptions stacked directly beneath each skill name;
 * hover shifts are gated behind @media (hover: hover) and (pointer: fine).
 */
export function Skills() {
  const prefersReduced = useReducedMotion();
  const isCompact = useIsCompactViewport();
  const { skills } = PORTFOLIO_DATA;

  return (
    <section
      id="craft"
      aria-label="Chapter 04 — Craft"
      className="bg-[#12302F] text-[#F7F1E6] chapter-section-pad"
    >
      <div className="monograph-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-end mb-12 md:mb-20">
          <div className="lg:col-span-8">
            <ChapterHeader
              numeral="04"
              label="Craft"
              headingStart={skills.headingStart}
              headingEmphasis={skills.headingEmphasis}
              headingEnd={skills.headingEnd}
              tone="dark"
              compact
            />
          </div>
          <motion.p
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: isCompact ? 10 : 16 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: isCompact ? 0.55 : 0.7, ease: EDITORIAL_EASE }}
            className="lg:col-span-4 text-base md:text-[15px] leading-[1.75] text-[#E4DAC8] lg:pb-10"
          >
            {skills.intro}
          </motion.p>
        </div>

        {/* Grouped typographic index: 1 column below 768px, 2 columns >= 768px */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-12 md:gap-y-14">
          {skills.groups.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: isCompact ? 10 : 18 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: isCompact ? 0.55 : 0.7,
                delay: groupIdx * 0.05,
                ease: EDITORIAL_EASE,
              }}
            >
              <div className="flex items-baseline justify-between gap-4 mb-4">
                <h3 className="font-mono text-xs tracking-[0.1em] text-[#E8895F]">
                  {group.index}. {group.category}
                </h3>
                <span className="font-mono text-[11px] text-[#C8BBA4] tabular-nums shrink-0">
                  {String(group.items.length).padStart(2, '0')} entries
                </span>
              </div>

              <DrawingRule tone="dark" className="mb-1" />

              <ul className="divide-y divide-[#CDBBA0]/18">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="skill-row py-4 min-h-[44px] flex flex-col md:flex-row md:items-baseline md:justify-between gap-1.5 md:gap-6 transition-colors duration-200"
                  >
                    <span className="skill-name-shift font-display text-[clamp(1.2rem,2.4vw,1.375rem)] font-light tracking-[-0.015em] text-[#F7F1E6] transition-transform duration-300 ease-out">
                      <span
                        aria-hidden="true"
                        className="skill-dash inline-block w-0 overflow-hidden text-[#E8895F] opacity-0 transition-all duration-300"
                      >
                        —
                      </span>
                      {item.name}
                    </span>
                    <span className="font-sans text-base md:text-[13px] md:text-right text-[#E4DAC8] leading-[1.55] wrap-anywhere">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
