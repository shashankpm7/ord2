import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export const Preloader: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0A0A0A] px-6"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-white/95 px-6 py-4 shadow-[0_0_40px_rgba(255,196,0,0.18)] ring-1 ring-white/20"
            >
              <img
                src="/ORDLogo.svg"
                alt="Oman Roads and Dams Engineering LLC"
                className="h-14 sm:h-16 w-auto object-contain"
                draggable={false}
              />
            </motion.div>

            {/* Yellow progress line */}
            <div className="mt-7 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#FFC400]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
