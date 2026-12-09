import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/content';
import { Logo } from './Logo';
import { MagneticButton } from './MagneticButton';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 80);

      if (currentY > 140 && currentY > lastScrollY.current + 6 && !mobileOpen) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6 || currentY <= 80) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-black/10 shadow-[0_6px_24px_rgba(0,0,0,0.08)] py-2'
            : 'bg-white border-b border-black/8 py-2.5'
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
          <a
            href="#hero"
            aria-label="ORD Engineering Home"
            className="shrink-0 focus-visible:rounded-lg"
          >
            <Logo size={scrolled ? 'sm' : 'md'} plain />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 text-sm font-medium text-[#0A0A0A]/80 transition-colors hover:text-[#0A0A0A] whitespace-nowrap shrink-0"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 left-0 h-[2px] origin-center scale-x-0 bg-[#FFC400] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <MagneticButton href="#contact" variant="primary" size="sm">
                Get in Touch
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-black/[0.04] text-[#0A0A0A] transition-colors hover:border-[#E0A800] hover:bg-[#FFC400]/15 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen glass mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0A0A]/95 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ delay: 0.04 * idx, duration: 0.24 }}
                  className="flex items-center justify-between border-b border-white/10 py-3.5 font-display text-2xl font-semibold text-white transition-colors hover:text-[#FFC400]"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-normal text-white/40 tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="pt-6"
            >
              <MagneticButton
                href="#contact"
                variant="primary"
                size="lg"
                showArrow
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Get in Touch
              </MagneticButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
