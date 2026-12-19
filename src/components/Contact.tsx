import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  ChapterHeader,
  DrawingRule,
  EDITORIAL_EASE,
  useIsCompactViewport,
} from './EditorialPrimitives';

/**
 * Chapter 06 — Next (Contact) & Quiet Editorial Colophon Footer
 * Fluid invitation typography, single-column mobile stack with 44px tap targets,
 * safe-area bottom clearance, and overflow-wrap: anywhere on email and handles.
 */
export function Contact() {
  const prefersReduced = useReducedMotion();
  const isCompact = useIsCompactViewport();
  const { contact } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email1);
      await navigator.clipboard.writeText(contact.email2);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleResumeClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === '#resume-placeholder') {
      e.preventDefault();
      setResumeNotice(true);
      window.setTimeout(() => setResumeNotice(false), 4000);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Chapter 06 — Contact"
      className="bg-[#E8DFD0] text-[#14201E] pt-[var(--section-py)] pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-[calc(3rem+env(safe-area-inset-bottom))]"
    >
      <div className="monograph-container">
        <ChapterHeader
          numeral="06"
          label="contact"
          headingStart={contact.invitationStart}
          headingEmphasis={contact.invitationEmphasis}
          tone="light"
          compact
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Invitation note & direct email */}
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: isCompact ? 10 : 18 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: isCompact ? 0.55 : 0.7, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 space-y-7 min-w-0"
          >
            <p className="text-base sm:text-[17px] leading-[1.75] text-[#465450] max-w-lg">
              {contact.subnote}
            </p>

            <div className="space-y-3 pt-1">
              <p className="font-mono text-xs tracking-[0.06em] text-[#465450]">
                Direct Electronic Mail
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center items-start gap-3 sm:gap-4">
                <a
                  href={`mailto:${contact.email1}`}
                  className="editorial-link min-h-[44px] py-1 font-display text-[clamp(1.3rem,4.6vw,2rem)] font-light tracking-[-0.02em] text-[#14201E] hover:text-[#B5532F] transition-colors wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5532F]"
                >
                  {contact.email1}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] min-w-[44px] border border-[#14201E]/22 font-mono text-xs tracking-[0.04em] text-[#14201E] hover:border-[#B5532F] hover:text-[#B5532F] active:bg-[#14201E]/5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5532F]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#B5532F]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                
                <a
                  href={`mailto:${contact.email2}`}
                  className="editorial-link min-h-[44px] py-1 font-display text-[clamp(1.3rem,4.6vw,2rem)] font-light tracking-[-0.02em] text-[#14201E] hover:text-[#B5532F] transition-colors wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5532F]"
                >
                  {contact.email2}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] min-w-[44px] border border-[#14201E]/22 font-mono text-xs tracking-[0.04em] text-[#14201E] hover:border-[#B5532F] hover:text-[#B5532F] active:bg-[#14201E]/5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5532F]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#B5532F]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial links ledger (GitHub, LinkedIn, Resume) */}
          <div className="lg:col-span-6 min-w-0">
            <DrawingRule tone="light" />
            <ul className="divide-y divide-[#14201E]/15">
              {contact.socials.map((item, idx) => (
                <motion.li
                  key={item.label}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: isCompact ? 8 : 14 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: isCompact ? 0.55 : 0.7,
                    delay: idx * 0.05,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    onClick={(e) => handleResumeClick(e, item.href)}
                    className="group py-4 sm:py-5 min-h-[56px] flex items-center justify-between gap-4 active:bg-[#14201E]/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5532F]"
                  >
                    <div className="space-y-1 min-w-0">
                      <span className="block font-display text-[clamp(1.25rem,3.5vw,1.5rem)] font-normal text-[#14201E] group-hover:text-[#B5532F] transition-colors">
                        {item.label}
                      </span>
                      <span className="block font-mono text-xs text-[#465450] wrap-anywhere">
                        {item.handle}
                      </span>
                    </div>

                    <ArrowUpRight
                      aria-hidden="true"
                      className="w-5 h-5 text-[#465450] transition-all duration-200 group-hover:text-[#B5532F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none shrink-0"
                    />
                  </a>
                </motion.li>
              ))}
            </ul>
            <DrawingRule tone="light" />

            {resumeNotice && (
              <p
                role="status"
                className="mt-4 font-mono text-xs text-[#B5532F] wrap-anywhere"
              >
                Replace `resumeUrl` in src/data/portfolio.ts with your PDF link to enable direct download.
              </p>
            )}
          </div>
        </div>

        {/* Minimal editorial colophon footer */}
        <footer className="mt-20 md:mt-32 pt-8 border-t border-[#14201E]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#465450]">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
            <span className="font-display text-base text-[#14201E]">
              {PORTFOLIO_DATA.initials}
            </span>
            <span aria-hidden="true" className="text-[#14201E]/25">
              /
            </span>
            <span className="font-mono text-xs tracking-[0.03em]">
              © {contact.year} {PORTFOLIO_DATA.fullName}
            </span>
            <span aria-hidden="true" className="hidden md:inline text-[#14201E]/25">
              ·
            </span>
            <span className="hidden md:inline font-mono text-[11px] text-[#465450]">
              {contact.colophon}
            </span>
          </div>

          <a
            href="#beginning"
            className="editorial-link min-h-[44px] py-2 font-mono text-xs tracking-[0.05em] text-[#14201E] hover:text-[#B5532F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5532F]"
          >
            <span>Return to Chapter 01</span>
            <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </section>
  );
}
