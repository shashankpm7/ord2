import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [showTop, setShowTop] = useState(false);
  const [progressValue, setProgressValue] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setProgressValue(latest);
      setShowTop(window.scrollY > 420);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progressValue);

  return (
    <>
      {/* Fixed thin top yellow progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-[110] h-[2px] bg-[#FFC400]"
      />

      {/* Back-to-top button with circular SVG progress ring */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            data-cursor="magnetic"
            className="group fixed right-5 bottom-6 z-[90] flex h-12 w-12 items-center justify-center rounded-full bg-[#111111]/90 text-white shadow-[0_8px_28px_rgba(0,0,0,0.65)] transition-colors hover:text-[#FFC400]"
          >
            <svg
              className="absolute inset-0 h-12 w-12 -rotate-90"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2"
              />
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="#FFC400"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <ArrowUp className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
