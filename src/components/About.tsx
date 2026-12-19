import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  ChapterHeader,
  DrawingRule,
  EDITORIAL_EASE,
  useIsCompactViewport,
} from './EditorialPrimitives';

/**
 * Chapter 02 — Foundation (About)
 * Sits beneath Hero in the shared scroll journey so the warm parchment layer
 * and Cutout B (looking left into the bio) align naturally across all widths.
 */
export function About() {
  const prefersReduced = useReducedMotion();
  const isCompact = useIsCompactViewport();
  const { about } = PORTFOLIO_DATA;

  const revealOffset = isCompact ? 10 : 16;

  return (
    <section
      id="foundation"
      aria-label="Chapter 02 — Foundation"
      className="about-section-shell lg:min-h-svh-full flex flex-col justify-center chapter-section-pad text-[#14201E]"
    >
      <ChapterHeader
        numeral="02"
        label="Foundation"
        headingStart={about.headingStart}
        headingEmphasis={about.headingEmphasis}
        headingEnd={about.headingEnd}
        tone="light"
        compact
      />

      {/* Editorial biography prose (>= 16px on mobile) */}
      <div className="max-w-xl space-y-5 sm:space-y-6 text-base sm:text-[17px] leading-[1.76] text-[#14201E]">
        {about.bio.map((paragraph, idx) => (
          <motion.p
            key={idx}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: revealOffset }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: isCompact ? 0.55 : 0.7,
              delay: idx * 0.06,
              ease: EDITORIAL_EASE,
            }}
          >
            {paragraph}
          </motion.p>
        ))}
      </div>

      {/* Mono key facts ledger — single column below 640px, clean hairline rules */}
      <div className="mt-10 sm:mt-12 max-w-xl">
        <DrawingRule tone="light" className="mb-1" />
        <dl className="divide-y divide-[#14201E]/14">
          {about.facts.map((fact, idx) => (
            <motion.div
              key={fact.label}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: isCompact ? 8 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: isCompact ? 0.55 : 0.7,
                delay: idx * 0.05,
                ease: EDITORIAL_EASE,
              }}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
            >
              <dt className="sm:col-span-4 font-mono text-xs tracking-[0.06em] text-[#465450]">
                {fact.label}
              </dt>
              <dd className="sm:col-span-8 text-base md:text-[15px] text-[#14201E] font-medium wrap-anywhere">
                {fact.value}
              </dd>
            </motion.div>
          ))}
        </dl>
        <DrawingRule tone="light" className="mt-1" />
      </div>
    </section>
  );
}
