import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

type CursorVariant = 'default' | 'magnetic' | 'view';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  const ringX = useSpring(dotX, { stiffness: 260, damping: 26, mass: 0.45 });
  const ringY = useSpring(dotY, { stiffness: 260, damping: 26, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const viewTarget = target?.closest('[data-cursor="view"]');
      const magTarget = target?.closest(
        '[data-cursor="magnetic"], a, button, [role="button"]',
      );

      if (viewTarget) {
        setVariant('view');
      } else if (magTarget) {
        setVariant('magnetic');
      } else {
        setVariant('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [dotX, dotY, visible]);

  if (!enabled) return null;

  return (
    <>
      {/* Inner yellow dot */}
      <motion.div
        aria-hidden="true"
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && variant !== 'view' ? 1 : 0,
          scale: variant === 'magnetic' ? 0.5 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="pointer-events-none fixed top-0 left-0 z-[190] -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#FFC400]"
      />

      {/* Trailing ring / View badge */}
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: variant === 'view' ? 68 : variant === 'magnetic' ? 46 : 34,
          height: variant === 'view' ? 68 : variant === 'magnetic' ? 46 : 34,
          marginLeft: variant === 'view' ? -34 : variant === 'magnetic' ? -23 : -17,
          marginTop: variant === 'view' ? -34 : variant === 'magnetic' ? -23 : -17,
          backgroundColor:
            variant === 'view'
              ? 'rgba(255, 196, 0, 0.96)'
              : variant === 'magnetic'
                ? 'rgba(255, 196, 0, 0.12)'
                : 'rgba(255, 196, 0, 0)',
          borderColor:
            variant === 'view'
              ? '#FFC400'
              : variant === 'magnetic'
                ? '#FFC400'
                : 'rgba(255, 196, 0, 0.55)',
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed top-0 left-0 z-[189] flex items-center justify-center rounded-full border"
      >
        {variant === 'view' && (
          <span className="font-display text-[11px] font-bold tracking-wider text-[#0A0A0A] uppercase">
            View
          </span>
        )}
      </motion.div>
    </>
  );
};
