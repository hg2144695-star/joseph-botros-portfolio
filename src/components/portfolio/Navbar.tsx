import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Lock, MoreHorizontal, X } from 'lucide-react';

interface NavbarProps {
  brandName: string;
  onReplayIntro?: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#hero-section' },
  { label: 'About', href: '#bio-section' },
  { label: 'Projects', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ brandName, onReplayIntro }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="pointer-events-none fixed top-6 right-0 left-0 z-50 flex justify-center px-4">
      <div ref={wrapperRef} className="pointer-events-auto relative w-full max-w-[324px]">
        {/* Exact Whdan centered compact dark pill */}
        <div className="wh-pill-nav flex items-center justify-between gap-4 py-2.5 pr-2.5 pl-5">
          <a
            href="#hero-section"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero-section');
            }}
            className="font-display text-[17px] font-semibold tracking-tight text-[var(--wh-cream)] whitespace-nowrap"
          >
            {brandName}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-11 items-center justify-center rounded-[10px] bg-[var(--wh-cream)] text-[var(--wh-dark)] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Sleek dropdown menu matching Whdan .framer-eEh5D */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Primary navigation"
              className="wh-pill-dropdown absolute top-full right-0 left-0 mt-2.5 p-3"
            >
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--wh-cream-80)] transition-colors duration-150 hover:bg-white/10 hover:text-[var(--wh-cream)]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--wh-cream-50)]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>

              {onReplayIntro && (
                <div className="mt-2 border-t border-[var(--wh-cream-12)] pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onReplayIntro();
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--wh-cream-50)] transition-colors hover:bg-white/10 hover:text-[var(--wh-accent)]"
                  >
                    <span>Lock &amp; Replay Intro</span>
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
