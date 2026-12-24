import { type ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export function useIsCompactViewport(): boolean {
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isCompact;
}

interface DrawingRuleProps {
  className?: string;
  tone?: 'light' | 'dark';
  delay?: number;
}

export function DrawingRule({
  className = '',
  tone = 'light',
  delay = 0,
}: DrawingRuleProps) {
  const prefersReduced = useReducedMotion();
  const colorClass =
    tone === 'dark' ? 'bg-[#CDBBA0]/30' : 'bg-[#14201E]/18';

  if (prefersReduced) {
    return <div aria-hidden="true" className={`h-px w-full ${colorClass} ${className}`} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay, ease: EDITORIAL_EASE }}
      className={`h-px w-full origin-left ${colorClass} ${className}`}
    />
  );
}

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Masks a line of text and slides it upward smoothly into view.
 */
export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.7,
  className = '',
  immediate = false,
}: MaskedRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isCompact = useIsCompactViewport();
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const shouldReveal = immediate || isInView;

  if (prefersReduced) {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={shouldReveal ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.45, delay }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: isCompact ? '65%' : '100%', opacity: 0 }}
        animate={
          shouldReveal
            ? { y: '0%', opacity: 1 }
            : { y: isCompact ? '65%' : '100%', opacity: 0 }
        }
        transition={{
          duration: isCompact ? 0.55 : duration,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ChapterHeaderProps {
  numeral: string;
  label: string;
  headingStart: string;
  headingEmphasis: string;
  headingEnd?: string;
  tone?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Editorial chapter heading with fluid oversized numeral (40% reduced parallax on mobile),
 * mono label, masked slide-up display title, and drawing rule.
 */
export function ChapterHeader({
  numeral,
  label,
  headingStart,
  headingEmphasis,
  headingEnd = '',
  tone = 'light',
  compact = false,
}: ChapterHeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isCompact = useIsCompactViewport();

  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ['start end', 'end start'],
  });

  // Direct scroll-driven drift for oversized editorial numeral (~40% reduced below 768px)
  const numeralY = useTransform(
    scrollYProgress,
    [0, 1],
    isCompact ? [8, -11] : [14, -18]
  );

  const isDark = tone === 'dark';
  const labelColor = isDark ? 'text-[#E4DAC8]' : 'text-[#465450]';
  const accentColor = isDark ? 'text-[#E8895F]' : 'text-[#B5532F]';
  const headingColor = tone === 'dark' ? 'text-[#F7F1E6]' : 'text-[#14201E]';
  const numeralColor = isDark ? 'text-[#B8A88F]' : 'text-[#B5532F]';

  return (
    <div
      ref={headerRef}
      className={compact ? 'mb-6 sm:mb-8' : 'mb-8 sm:mb-10 md:mb-14'}
    >
      <div className="flex items-end justify-between gap-4 mb-4 sm:mb-5">
        <div className="flex items-center gap-2.5 sm:gap-3 font-mono text-xs tracking-[0.08em] min-w-0">
          <span className={`${accentColor} tabular-nums shrink-0`}>{numeral}</span>
          <span aria-hidden="true" className={`${labelColor} shrink-0`}>
            —
          </span>
          <span className={`${labelColor} truncate`}>{label}</span>
        </div>

        <motion.span
          aria-hidden="true"
          style={prefersReduced ? undefined : { y: numeralY }}
          className={`font-display font-light leading-none tracking-[-0.04em] tabular-nums select-none shrink-0 text-[clamp(2.25rem,6vw,4.75rem)] ${numeralColor}`}
        >
          {numeral}
        </motion.span>
      </div>

      <DrawingRule
        tone={tone}
        className={compact ? 'mb-5 sm:mb-6' : 'mb-6 sm:mb-8 md:mb-10'}
      />

      <MaskedReveal duration={0.7}>
        <h2
          className={`font-display font-light tracking-[-0.025em] leading-[1.1] text-[clamp(1.85rem,4.3vw,3.35rem)] max-w-2xl wrap-anywhere ${headingColor}`}
        >
          {headingStart}{' '}
          <em className={`font-normal italic ${accentColor}`}>
            {headingEmphasis}
          </em>
          {headingEnd ? ` ${headingEnd}` : ''}
        </h2>
      </MaskedReveal>
    </div>
  );
}
