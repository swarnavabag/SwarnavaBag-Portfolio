import {
  motion,
  type MotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { DrawingRule, EDITORIAL_EASE, MaskedReveal } from './EditorialPrimitives';

interface CutoutTransitionStageProps {
  /** Direct scroll progress across the opening Hero -> About stage */
  transitionProgress: MotionValue<number>;
  /** Desktop uses full scroll pacing; mobile completes cleanly within ~1 screen of scroll */
  variant?: 'desktop' | 'mobile';
  className?: string;
}

/**
 * Frameless editorial cutout stage anchored to the bottom edge.
 * Both the figure and the terracotta/sand circle + 1px ring scale from one shared CSS
 * variable (`--stage-unit` in `.cutout-stage`) so they never drift apart at any width.
 * Sequential scroll choreography (never both figures half-visible):
 *   1. Cutout A slides down and fades out while the terracotta circle shrinks to a point.
 *   2. Cutout B rises into place while the pale sand circle grows from that point.
 */
export function CutoutTransitionStage({
  transitionProgress,
  variant = 'desktop',
  className = '',
}: CutoutTransitionStageProps) {
  const prefersReduced = useReducedMotion();
  const { opening, foundation } = PORTFOLIO_DATA.photos;

  const isMobile = variant === 'mobile';
  const slideDistance = isMobile ? 54 : 92;

  // Non-overlapping sequential ranges: tuned tighter on touch/mobile (~1 screen of scrolling)
  const aStart = isMobile ? 0.06 : 0.16;
  const aEnd = isMobile ? 0.34 : 0.44;
  const bStart = isMobile ? 0.38 : 0.46;
  const bEnd = isMobile ? 0.66 : 0.72;

  // Phase A (Exit)
  const figureAOpacity = useTransform(
    transitionProgress,
    [0, aStart, aEnd, 1],
    [1, 1, 0, 0]
  );
  const figureAY = useTransform(transitionProgress, [aStart, aEnd], [0, slideDistance]);
  const circleAScale = useTransform(transitionProgress, [aStart, aEnd], [1, 0.04]);
  const circleAOpacity = useTransform(
    transitionProgress,
    [0, aEnd - 0.03, aEnd + 0.01, 1],
    [1, 1, 0, 0]
  );

  // Phase B (Enter) — strictly after A has exited
  const figureBOpacity = useTransform(
    transitionProgress,
    [0, bStart, bEnd, 1],
    [0, 0, 1, 1]
  );
  const figureBY = useTransform(transitionProgress, [bStart, bEnd], [slideDistance, 0]);
  const circleBScale = useTransform(transitionProgress, [bStart, bEnd], [0.04, 1]);
  const circleBOpacity = useTransform(
    transitionProgress,
    [0, bStart - 0.01, bStart + 0.03, 1],
    [0, 0, 1, 1]
  );

  return (
    <div
      className={`cutout-stage relative flex items-end justify-center shrink-0 ${className}`}
    >
      {/* Editorial Backdrop Circle A: solid terracotta (#B5532F) + 1px outer ring */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReduced
            ? { opacity: circleAOpacity }
            : { scale: circleAScale, opacity: circleAOpacity }
        }
        className="cutout-circle-box pointer-events-none absolute left-1/2 -translate-x-[52%] origin-center"
      >
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          className="relative w-full h-full"
        >
          <div className="w-full h-full rounded-full bg-[#B5532F]" />
          <div className="cutout-ring-offset absolute rounded-full border border-[#E8895F]" />
        </motion.div>
      </motion.div>

      {/* Editorial Backdrop Circle B: solid pale sand (#CDBBA0) + 1px outer ring */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReduced
            ? { opacity: circleBOpacity }
            : { scale: circleBScale, opacity: circleBOpacity }
        }
        className="cutout-circle-box pointer-events-none absolute left-1/2 -translate-x-[52%] origin-center"
      >
        <div className="relative w-full h-full">
          <div className="w-full h-full rounded-full bg-[#CDBBA0]" />
          <div className="cutout-ring-offset absolute rounded-full border border-[#B09B7D]" />
        </div>
      </motion.div>

      {/* Cutout A — Hero portrait (side-lit, looking up-right), bottom-anchored with soft lower mask */}
      <motion.div
        style={
          prefersReduced
            ? { opacity: figureAOpacity }
            : { opacity: figureAOpacity, y: figureAY }
        }
        className="pointer-events-none absolute inset-x-0 bottom-0 h-full flex items-end justify-center will-change-[transform,opacity]"
      >
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: isMobile ? 14 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: EDITORIAL_EASE }}
          className="cutout-bottom-fade w-full h-full flex items-end justify-center"
        >
          <img
            src={opening.src}
            alt={opening.alt}
            width={opening.width}
            height={opening.height}
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="h-[92%] w-auto max-w-full object-contain object-bottom cutout-figure-shadow select-none"
          />
        </motion.div>
      </motion.div>

      {/* Cutout B — Foundation portrait (open light, looking left), rising sequentially after A */}
      <motion.div
        style={
          prefersReduced
            ? { opacity: figureBOpacity }
            : { opacity: figureBOpacity, y: figureBY }
        }
        className="pointer-events-none absolute inset-x-0 bottom-0 h-full flex items-end justify-center will-change-[transform,opacity]"
      >
        <div className="cutout-bottom-fade w-full h-full flex items-end justify-center">
          <img
            src={foundation.src}
            alt={foundation.alt}
            width={foundation.width}
            height={foundation.height}
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-[92%] w-auto max-w-full object-contain object-bottom cutout-figure-shadow select-none"
          />
        </div>
      </motion.div>
    </div>
  );
}

interface HeroProps {
  openingProgress: MotionValue<number>;
}

/**
 * Chapter 01 — Beginning (Hero)
 * Desktop (>= 1024px): left typography column paired with the 100svh sticky cutout rail.
 * Mobile / Tablet (< 1024px): stacked with name/intro first and in-flow cutout anchored to bottom.
 * Landscape phones (max-height: 500px): compact two-column layout with smaller cutout.
 */
export function Hero({ openingProgress }: HeroProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="beginning"
      aria-label="Chapter 01 — Beginning"
      className="hero-section-shell hero-adaptive-grid text-[#F7F1E6]"
    >
      <div className="flex flex-col justify-between min-w-0 lg:flex-1">
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="flex items-center gap-3 font-mono text-xs tracking-[0.08em] mb-5 sm:mb-6"
          >
            <span className="text-[#E8895F] tabular-nums">01</span>
            <span aria-hidden="true" className="text-[#E4DAC8]">
              —
            </span>
            <span className="text-[#E4DAC8]">Beginning</span>
          </motion.div>

          <DrawingRule tone="dark" className="mb-7 sm:mb-10 lg:mb-14 max-w-xl" />

          {/* Monumental line-by-line name reveal in pure warm white (#F7F1E6) */}
          <h1 className="font-display font-light tracking-[-0.03em] leading-[0.98] text-[clamp(2.65rem,8.4vw,6.15rem)] text-[#F7F1E6] mb-5 sm:mb-7 wrap-anywhere">
            <MaskedReveal immediate delay={0.08} duration={0.75}>
              <span className="block">{PORTFOLIO_DATA.nameLines[0]}</span>
            </MaskedReveal>
            <MaskedReveal immediate delay={0.2} duration={0.75}>
              <span className="block italic font-light text-[#F7F1E6] pl-0 sm:pl-10">
                {PORTFOLIO_DATA.nameLines[1]}
              </span>
            </MaskedReveal>
          </h1>

          {/* Role & opening introduction at full opacity (>= 16px body on mobile) */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: EDITORIAL_EASE }}
            className="max-w-lg space-y-4 sm:space-y-5 mt-5 sm:mt-8 lg:mt-10"
          >
            <p className="font-mono text-xs sm:text-[13px] tracking-[0.06em] text-[#E8895F]">
              {PORTFOLIO_DATA.role}
            </p>
            <p className="text-base sm:text-[17px] leading-[1.7] text-[#E4DAC8] font-normal">
              {PORTFOLIO_DATA.heroIntro}
            </p>
          </motion.div>
        </div>

        {/* Quiet downward reading invitation (44px min tap height) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5, ease: EDITORIAL_EASE }}
          className="pt-6 sm:pt-10 lg:pt-16 flex items-center"
        >
          <a
            href="#foundation"
            className="editorial-link min-h-[44px] py-2 font-mono text-xs tracking-[0.05em] text-[#E4DAC8] hover:text-[#F7F1E6] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8895F]"
          >
            <span>{PORTFOLIO_DATA.scrollCue}</span>
            <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* In-flow cutout portrait for < 1024px (no sticky jitter on mobile/tablet),
          anchored directly to the bottom of the Hero section */}
      <div className="lg:hidden flex items-end justify-center pt-2">
        <CutoutTransitionStage
          transitionProgress={openingProgress}
          variant="mobile"
        />
      </div>
    </section>
  );
}
