import { motion, useScroll } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface ScrollProgressProps {
  activeChapterId: string;
  isDarkSurface: boolean;
}

/**
 * Vertical journey path running down the left margin of the monograph.
 * - Desktop (>= 1024px): full vertical rail with chapter markers and hover labels.
 * - Tablet & Mobile (< 1024px): slim 2px progress hairline on the left edge plus a small
 *   fixed active-chapter numeral tucked into the bottom-left safe area.
 * Driven directly by useScroll (zero useSpring) with 200ms surface color switching.
 */
export function ScrollProgress({
  activeChapterId,
  isDarkSurface,
}: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();

  const activeChapter =
    PORTFOLIO_DATA.chapters.find((c) => c.id === activeChapterId) ??
    PORTFOLIO_DATA.chapters[0];

  const trackColor = isDarkSurface ? 'bg-[#CDBBA0]/28' : 'bg-[#14201E]/16';
  const fillColor = isDarkSurface ? 'bg-[#E8895F]' : 'bg-[#B5532F]';
  const numeralText = isDarkSurface ? 'text-[#E4DAC8]' : 'text-[#465450]';
  const activeText = isDarkSurface ? 'text-[#F7F1E6]' : 'text-[#14201E]';
  const numeralBackdrop = isDarkSurface
    ? 'bg-[#12302F]/92 border-[#CDBBA0]/25'
    : 'bg-[#EFE8DC]/92 border-[#14201E]/16';
  const activeDotBorder = isDarkSurface
    ? 'border-[#E8895F] bg-[#12302F]'
    : 'border-[#B5532F] bg-[#EFE8DC]';
  const idleDotBg = isDarkSurface ? 'bg-[#E4DAC8]' : 'bg-[#465450]';

  return (
    <>
      {/* Desktop (>= 1024px) vertical journey rail in left architectural gutter */}
      <aside
        aria-label="Reading progress"
        className="hidden lg:flex fixed left-[max(1rem,env(safe-area-inset-left))] xl:left-[max(1.5rem,env(safe-area-inset-left))] top-[calc(5.5rem+env(safe-area-inset-top))] bottom-[calc(2.5rem+env(safe-area-inset-bottom))] z-30 flex-col items-center pointer-events-none select-none"
      >
        {/* Active chapter numeral at top of rail (>= 11px) */}
        <span
          className={`font-mono text-[11px] tracking-[0.08em] tabular-nums mb-3 px-1.5 py-0.5 transition-colors duration-200 ${numeralBackdrop} ${activeText}`}
        >
          {activeChapter.numeral}
        </span>

        {/* Thin vertical track + filling terracotta path + chapter markers */}
        <div className="relative flex-1 w-6 flex justify-center">
          <div
            aria-hidden="true"
            className={`w-px h-full transition-colors duration-200 ${trackColor}`}
          />

          <motion.div
            aria-hidden="true"
            style={{ scaleY: scrollYProgress }}
            className={`absolute top-0 bottom-0 w-px origin-top transition-colors duration-200 ${fillColor}`}
          />

          {/* Interactive chapter nodes spaced evenly along the journey line */}
          <div className="absolute inset-y-0 flex flex-col justify-between py-1">
            {PORTFOLIO_DATA.chapters.map((chapter) => {
              const isActive = chapter.id === activeChapterId;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  aria-label={`Chapter ${chapter.numeral} — ${chapter.label}`}
                  aria-current={isActive ? 'true' : undefined}
                  title={`${chapter.numeral} — ${chapter.label}`}
                  className="group pointer-events-auto relative flex items-center justify-center w-6 h-6 focus-visible:outline-2 focus-visible:outline-[#E8895F]"
                >
                  <span
                    className={`block transition-all duration-200 ${
                      isActive
                        ? `w-2 h-2 rotate-45 border ${activeDotBorder}`
                        : `w-1 h-1 rounded-full ${idleDotBg} group-hover:scale-150`
                    }`}
                  />

                  {/* Subtle hover chapter label (>= 11px) */}
                  <span
                    className={`pointer-events-none absolute left-7 whitespace-nowrap font-mono text-[11px] tracking-[0.06em] px-1.5 py-0.5 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 ${numeralBackdrop} ${
                      isActive ? activeText : numeralText
                    }`}
                  >
                    {chapter.numeral} {chapter.label}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Final chapter numeral at foot of rail (>= 11px) */}
        <span
          className={`font-mono text-[11px] tracking-[0.08em] tabular-nums mt-3 px-1.5 py-0.5 transition-colors duration-200 ${numeralBackdrop} ${numeralText}`}
        >
          06
        </span>
      </aside>

      {/* Tablet & Mobile (< 1024px): slim left-edge progress hairline + non-intrusive bottom-left active chapter numeral */}
      <div
        aria-hidden="true"
        className={`lg:hidden fixed left-[env(safe-area-inset-left)] top-[calc(3.5rem+env(safe-area-inset-top))] bottom-0 w-[2px] z-30 pointer-events-none transition-colors duration-200 ${trackColor}`}
      >
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className={`w-full h-full origin-top transition-colors duration-200 ${fillColor}`}
        />
      </div>

      <div
        aria-hidden="true"
        className={`lg:hidden fixed left-[calc(0.625rem+env(safe-area-inset-left))] bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-30 pointer-events-none select-none border px-2 py-1 font-mono text-[11px] leading-none tracking-[0.08em] tabular-nums transition-colors duration-200 ${numeralBackdrop} ${activeText}`}
      >
        <span>{activeChapter.numeral}</span>
        <span className={`mx-1 ${numeralText}`}>/</span>
        <span className={numeralText}>06</span>
      </div>
    </>
  );
}
