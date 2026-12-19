import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface TopBarProps {
  activeChapterId: string;
  isDarkSurface: boolean;
  onNavigate?: (href: string) => void;
  onOverlayChange?: (open: boolean) => void;
}

/**
 * Minimal single-row 3-zone editorial top bar:
 * - >= 768px: [Wordmark] — [Chapter links] — [Write to me]
 * - < 768px: [Wordmark] — ["Menu" mono button] opening a full-screen editorial overlay
 * Respects safe-area insets, >= 44px tap targets, Escape close, and body scroll lock.
 */
export function TopBar({
  activeChapterId,
  isDarkSurface,
  onNavigate,
  onOverlayChange,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navChapters = PORTFOLIO_DATA.chapters.slice(1, -1); // 02 through 06

  // Lock body scroll and listen for Escape while full-screen mobile overlay is open
  useEffect(() => {
    onOverlayChange?.(menuOpen);
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, onOverlayChange]);

  const surfaceClasses = isDarkSurface
    ? 'bg-[#12302F]/95 text-[#F7F1E6] border-[#CDBBA0]/20'
    : 'bg-[#EFE8DC]/95 text-[#14201E] border-[#14201E]/14';

  const navLinkIdle = isDarkSurface
    ? 'text-[#E4DAC8] hover:text-[#F7F1E6]'
    : 'text-[#465450] hover:text-[#14201E]';
  const navLinkActive = isDarkSurface ? 'text-[#F7F1E6]' : 'text-[#14201E]';
  const numeralIdle = isDarkSurface ? 'text-[#E4DAC8]' : 'text-[#465450]';
  const accentText = isDarkSurface ? 'text-[#E8895F]' : 'text-[#B5532F]';

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMenuOpen(false);
    if (onNavigate) {
      event.preventDefault();
      // Delay scroll until body overflow lock releases on the next frame
      window.requestAnimationFrame(() => onNavigate(href));
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 border-b backdrop-blur-md transition-colors duration-200 pt-[env(safe-area-inset-top)] ${surfaceClasses}`}
      >
        <div className="monograph-container h-14 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Small wordmark (44px min tap target) */}
          <a
            href="#beginning"
            onClick={(e) => handleLinkClick(e, '#beginning')}
            className="inline-flex items-center min-h-[44px] min-w-[44px] font-display text-lg font-normal tracking-[-0.02em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8895F]"
            aria-label={`${PORTFOLIO_DATA.fullName} — back to top`}
          >
            {PORTFOLIO_DATA.initials}
          </a>

          {/* Zone 2: Clean single-line chapter anchor links (>= 768px) */}
          <nav
            aria-label="Chapters"
            className="hidden md:flex items-center gap-4 lg:gap-7 xl:gap-9"
          >
            {navChapters.map((chapter) => {
              const isActive = activeChapterId === chapter.id;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={(e) => handleLinkClick(e, `#${chapter.id}`)}
                  className={`editorial-link min-h-[44px] text-[13px] lg:text-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8895F] ${
                    isActive ? navLinkActive : navLinkIdle
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums transition-colors duration-200 ${
                      isActive ? accentText : numeralIdle
                    }`}
                  >
                    {chapter.numeral}
                  </span>
                  <span>{chapter.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single quiet action (>= 768px) or compact mono "Menu" button (< 768px) */}
          <div className="flex items-center shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className={`hidden md:inline-flex items-center min-h-[44px] editorial-link font-mono text-xs tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8895F] ${accentText}`}
            >
              Write to me
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-editorial-overlay"
              className={`md:hidden inline-flex items-center justify-end min-h-[44px] min-w-[44px] px-2 -mr-2 font-mono text-xs tracking-[0.08em] cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#E8895F] ${
                isDarkSurface ? 'text-[#E4DAC8]' : 'text-[#14201E]'
              }`}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen editorial chapter overlay (< 768px) */}
      {menuOpen && (
        <div
          id="mobile-editorial-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Chapter navigation"
          className="md:hidden fixed inset-0 z-50 h-dvh-full bg-[#12302F] text-[#F7F1E6] flex flex-col justify-between overflow-y-auto pt-[env(safe-area-inset-top)] pb-[calc(1.75rem+env(safe-area-inset-bottom))]"
        >
          {/* Overlay header */}
          <div className="monograph-container h-14 flex items-center justify-between border-b border-[#CDBBA0]/20 shrink-0">
            <a
              href="#beginning"
              onClick={(e) => handleLinkClick(e, '#beginning')}
              className="inline-flex items-center min-h-[44px] min-w-[44px] font-display text-lg text-[#F7F1E6]"
            >
              {PORTFOLIO_DATA.initials}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              autoFocus
              className="inline-flex items-center justify-end min-h-[44px] min-w-[44px] px-2 -mr-2 font-mono text-xs tracking-[0.08em] text-[#E8895F] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E8895F]"
            >
              Close
            </button>
          </div>

          {/* Chapter index with large display numerals */}
          <nav
            aria-label="Chapters"
            className="monograph-container flex-1 flex flex-col justify-center py-6"
          >
            <p className="font-mono text-[11px] tracking-[0.08em] text-[#E4DAC8] mb-5">
              Table of Chapters
            </p>
            <ol className="divide-y divide-[#CDBBA0]/20 border-y border-[#CDBBA0]/20">
              {navChapters.map((chapter) => {
                const isActive = activeChapterId === chapter.id;
                return (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      onClick={(e) => handleLinkClick(e, `#${chapter.id}`)}
                      className="flex items-baseline justify-between gap-4 py-4 min-h-[56px] active:bg-[#1B3E3D] transition-colors"
                    >
                      <span className="flex items-baseline gap-5 min-w-0">
                        <span
                          className={`font-display font-light text-[clamp(1.65rem,7vw,2.25rem)] leading-none tabular-nums shrink-0 ${
                            isActive ? 'text-[#E8895F]' : 'text-[#C8BBA4]'
                          }`}
                        >
                          {chapter.numeral}
                        </span>
                        <span
                          className={`font-display font-light text-[clamp(1.5rem,6.5vw,2rem)] leading-tight ${
                            isActive ? 'italic text-[#F7F1E6]' : 'text-[#E4DAC8]'
                          }`}
                        >
                          {chapter.label}
                        </span>
                      </span>

                      {isActive && (
                        <span className="font-mono text-[11px] tracking-[0.06em] text-[#E8895F] shrink-0">
                          Current
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Quiet direct contact footer inside overlay */}
          <div className="monograph-container pt-4 shrink-0 flex items-center justify-between gap-4 font-mono text-[11px] text-[#E4DAC8]">
            <span className="wrap-anywhere">{PORTFOLIO_DATA.contact.email1}</span>
            <span className="wrap-anywhere">{PORTFOLIO_DATA.contact.email2}</span>
            <span className="shrink-0 text-[#E8895F]">Esc to close</span>
          </div>
        </div>
      )}
    </>
  );
}
