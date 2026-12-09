import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  CheckCircle2,
  Compass,
  HardHat,
  Radar,
  Truck,
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';

const stepIcons = {
  radar: Radar,
  drafting: Compass,
  truck: Truck,
  hardHat: HardHat,
  checkCircle: CheckCircle2,
};

export const Process: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Translate 5 horizontal panels across the pinned desktop viewport
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-66%']);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section id="process" className="relative bg-[#111111]">
      {/* Desktop Horizontal Scroll-Pinned Track */}
      <div
        ref={containerRef}
        className="relative hidden lg:block h-[310vh]"
      >
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFC400]/8 blur-[140px]"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-8">
            <div className="flex items-end justify-between gap-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#FFC400] uppercase">
                  How We Deliver
                </p>
                <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-white xl:text-5xl">
                  Our Five-Stage Delivery Process.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-white/60">
                Scroll to advance through our structured engineering workflow from initial terrain survey to asset handover.
              </p>
            </div>

            {/* Horizontal progress track */}
            <div className="mt-8 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                style={{ scaleX: progressScale, transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#FFC400]"
              />
            </div>
          </div>

          {/* Sliding Panels */}
          <div className="relative z-10 mt-10 w-full overflow-visible pl-[max(2rem,calc((100vw-1280px)/2+2rem))]">
            <motion.div style={{ x }} className="flex w-max gap-6 pr-24">
              {PROCESS_STEPS.map((step) => {
                const Icon = stepIcons[step.icon];
                return (
                  <article
                    key={step.number}
                    className="glass-panel flex h-[370px] w-[430px] shrink-0 flex-col justify-between rounded-[24px] p-8 transition-colors hover:border-[#FFC400]/45"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFC400]/30 bg-[#FFC400]/10 text-[#FFC400]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-display text-4xl font-bold tracking-tight text-white/15 tabular-nums">
                          {step.number}
                        </span>
                      </div>

                      <p className="mt-6 text-xs font-medium tracking-wider text-[#FFC400] uppercase">
                        {step.subtitle}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/70">
                        {step.description}
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-4 text-xs text-white/55">
                      Key Output:{' '}
                      <span className="font-medium text-white/90">
                        {step.deliverable}
                      </span>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Layout */}
      <div className="px-5 py-24 sm:px-8 lg:hidden">
        <div className="mx-auto max-w-[1280px]">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#FFC400] uppercase">
            How We Deliver
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
            Our Five-Stage Delivery Process.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = stepIcons[step.icon];
              return (
                <motion.article
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="glass-panel flex flex-col justify-between rounded-[20px] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FFC400]/30 bg-[#FFC400]/10 text-[#FFC400]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-display text-3xl font-bold text-white/15 tabular-nums">
                        {step.number}
                      </span>
                    </div>
                    <p className="mt-5 text-xs font-medium tracking-wider text-[#FFC400] uppercase">
                      {step.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                      {step.description}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-white/10 pt-3.5 text-xs text-white/55">
                    Key Output:{' '}
                    <span className="font-medium text-white/90">
                      {step.deliverable}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
