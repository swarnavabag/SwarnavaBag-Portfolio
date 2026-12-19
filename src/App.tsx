/**
 * ============================================================================
 * PERSONAL PORTFOLIO MONOGRAPH — "A JOURNEY, TOLD IN CHAPTERS"
 * ============================================================================
 * To edit your name, bio, education, skills, projects, email, or links,
 * open `src/data/portfolio.ts` and search for `[FILL LATER]`.
 * Every editable string lives inside `PORTFOLIO_DATA` in that single file.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { PORTFOLIO_DATA } from './data/portfolio';
import { TopBar } from './components/TopBar';
import { ScrollProgress } from './components/ScrollProgress';
import { CutoutTransitionStage, Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';

export { PORTFOLIO_DATA };

export default function App() {
  const prefersReduced = useReducedMotion();
  const openingRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const activeChapterRef = useRef<string>('beginning');
  const [activeChapterId, setActiveChapterId] = useState<string>('beginning');

  // Direct scroll progress across Hero (01) -> About (02) — zero useSpring
  const { scrollYProgress: openingProgress } = useScroll({
    target: openingRef,
    offset: ['start start', 'end end'],
  });

  // Two stacked full-bleed layers: fade the parchment layer opacity over deep teal
  // Aligned cleanly with both mobile (0.34..0.38) and desktop (0.44..0.46) A->B handoff
  const parchmentLayerOpacity = useTransform(
    openingProgress,
    [0.34, 0.5],
    [0, 1]
  );

  // Unified anchor navigation working seamlessly with both Lenis (desktop pointer) and native scroll (touch)
  const handleNavigate = useCallback(
    (href: string) => {
      if (!href || href === '#' || href === '#resume-placeholder') return;
      const destination = document.querySelector<HTMLElement>(href);
      if (!destination) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(destination, { offset: 0 });
      } else {
        destination.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      window.history.replaceState(null, '', href);
    },
    [prefersReduced]
  );

  const handleOverlayChange = useCallback((open: boolean) => {
    if (!lenisRef.current) return;
    if (open) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, []);

  // Single global Lenis smooth-scroll instance: disabled on touch devices and under prefers-reduced-motion
  useEffect(() => {
    const isTouchDevice =
      window.matchMedia('(hover: none), (pointer: coarse)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0;

    if (prefersReduced || isTouchDevice) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#' || href === '#resume-placeholder') return;

      const destination = document.querySelector<HTMLElement>(href);
      if (!destination) return;

      event.preventDefault();
      lenis.scrollTo(destination, { offset: 0 });
      window.history.replaceState(null, '', href);
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduced]);

  // Active chapter detection via direct scroll-position check against viewport 50%.
  // Ref-guarded so React state only updates when crossing a chapter boundary, never per frame.
  useEffect(() => {
    const sections = PORTFOLIO_DATA.chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    let ticking = false;
    const evaluateActiveChapter = () => {
      ticking = false;
      const thresholdY = window.innerHeight * 0.5;
      let nextId = PORTFOLIO_DATA.chapters[0].id;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= thresholdY) {
          nextId = section.id;
        }
      }

      if (nextId !== activeChapterRef.current) {
        activeChapterRef.current = nextId;
        setActiveChapterId(nextId);
      }
    };

    const onScrollOrResize = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(evaluateActiveChapter);
      }
    };

    evaluateActiveChapter();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  const activeChapter =
    PORTFOLIO_DATA.chapters.find((c) => c.id === activeChapterId) ??
    PORTFOLIO_DATA.chapters[0];
  const isDarkSurface = activeChapter.theme === 'dark';

  return (
    <MotionConfig reducedMotion="user">
      {/* Use overflow-x-clip exclusively on root so position: sticky never breaks */}
      <div className="relative min-h-svh-full overflow-x-clip">
        <a
          href="#beginning"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:bg-[#12302F] focus:text-[#F7F1E6] focus:px-4 focus:py-2 focus:font-mono focus:text-xs"
        >
          Skip to content
        </a>

        <TopBar
          activeChapterId={activeChapterId}
          isDarkSurface={isDarkSurface}
          onNavigate={handleNavigate}
          onOverlayChange={handleOverlayChange}
        />

        <ScrollProgress
          activeChapterId={activeChapterId}
          isDarkSurface={isDarkSurface}
        />

        <main>
          {/* Chapters 01 & 02 share a unified full-bleed scroll stage with two stacked
              background layers (deep teal + warm radial light beneath, parchment fading in on top). */}
          <div ref={openingRef} className="relative">
            {/* Layer 1: Deep teal #12302F with faint warm radial light behind the hero figure */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hero-teal-backdrop"
            />

            {/* Layer 2: Warm parchment #EFE8DC fading in purely via GPU opacity */}
            {prefersReduced ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 top-1/2 bg-[#EFE8DC]"
              />
            ) : (
              <motion.div
                aria-hidden="true"
                style={{ opacity: parchmentLayerOpacity }}
                className="pointer-events-none absolute inset-0 bg-[#EFE8DC]"
              />
            )}

            <div className="relative z-10 monograph-container">
              <div className="lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16">
                {/* Left editorial story column: Chapter 01 (Hero + mobile in-flow cutout) -> Chapter 02 (About) */}
                <div className="lg:col-span-7 min-w-0">
                  <Hero openingProgress={openingProgress} />
                  <About />
                </div>

                {/* Desktop sticky cutout column (>= 1024px): fixed height 100svh (with vh fallback), bottom-anchored */}
                <div className="hidden lg:block lg:col-span-5 relative">
                  <div className="sticky top-0 h-svh-full flex items-end justify-end">
                    <CutoutTransitionStage
                      transitionProgress={openingProgress}
                      variant="desktop"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chapter 03 — Education */}
          <Education />

          {/* Chapter 04 — Craft (Deep Teal Contrast Chapter) */}
          <Skills />

          {/* Chapter 05 — Work */}
          <Projects />

          {/* Chapter 06 — Next & Colophon Footer */}
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
}
