import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

export const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(next, 6500);
    return () => window.clearInterval(id);
  }, [paused]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -50) next();
    else if (info.offset.x > 50) prev();
  };

  const active = TESTIMONIALS[index];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#0A0A0A] py-24 sm:py-32 topo-pattern"
    >
      <div
        aria-hidden="true"
        className="animate-orb pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFC400]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#FFC400] uppercase">
              Client Perspectives
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Endorsed by Programme Directors.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#FFC400] hover:bg-[#FFC400] hover:text-[#0A0A0A]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#FFC400] hover:bg-[#FFC400] hover:text-[#0A0A0A]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-12"
        >
          <div className="glass-panel relative overflow-hidden rounded-[24px] p-8 sm:p-12 lg:p-14">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFC400]/15 text-[#FFC400]">
                <Quote className="h-6 w-6" />
              </div>
              <span className="font-display text-sm font-semibold text-white/40 tabular-nums">
                0{index + 1} / 0{TESTIMONIALS.length}
              </span>
            </div>

            <div className="mt-8 min-h-[210px] sm:min-h-[180px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={handleDragEnd}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="cursor-grab active:cursor-grabbing"
                >
                  <blockquote className="font-display text-xl font-medium leading-relaxed tracking-tight text-white sm:text-2xl lg:text-[1.7rem]">
                    “{active.quote}”
                  </blockquote>

                  <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-display text-base font-semibold text-[#FFC400]">
                        {active.role}
                      </p>
                      <p className="mt-0.5 text-xs text-white/60">
                        {active.sector}
                      </p>
                    </div>
                    <p className="text-xs font-medium text-white/55">
                      Scope: <span className="text-white/85">{active.projectType}</span>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slide selection bars */}
            <div
              className="mt-8 flex items-center gap-2.5"
              role="tablist"
              aria-label="Testimonial slides"
            >
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`View testimonial ${idx + 1}`}
                  onClick={() => setIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === index
                      ? 'w-12 bg-[#FFC400]'
                      : 'w-4 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
