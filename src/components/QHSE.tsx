import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';
import { QHSE_CONTENT } from '../data/content';

export const QHSE: React.FC = () => {
  return (
    <section
      id="qhse"
      className="relative overflow-hidden bg-[#0A0A0A] py-24 sm:py-32 border-t border-white/8"
    >
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Narrative & 3 Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#FFC400] uppercase">
              {QHSE_CONTENT.eyebrow}
            </p>
            <h2
              className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {QHSE_CONTENT.heading}
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-white/70 sm:text-base">
              {QHSE_CONTENT.intro}
            </p>

            <div className="mt-9 space-y-6 border-t border-white/10 pt-8">
              {QHSE_CONTENT.pillars.map((pillar, idx) => (
                <div key={pillar.title} className="flex items-start gap-4">
                  <span className="mt-0.5 font-display text-sm font-bold text-[#FFC400] tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: ISO 9001, ISO 14001, ISO 45001 Badges */}
          <div className="space-y-5 lg:col-span-6">
            {QHSE_CONTENT.certifications.map((cert, idx) => (
              <motion.div
                key={cert.code}
                initial={{ opacity: 0, x: 24, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group glass-panel flex flex-col justify-between gap-5 rounded-[22px] p-6 transition-all duration-300 hover:border-[#FFC400]/50 hover:shadow-[0_0_32px_rgba(255,196,0,0.12)] sm:flex-row sm:items-center sm:p-7"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border border-[#FFC400]/40 bg-[#FFC400]/10 text-[#FFC400] transition-transform duration-300 group-hover:scale-105">
                    <ShieldCheck className="h-5 w-5" />
                    <span className="mt-1 font-display text-[10px] font-bold tracking-wider uppercase">
                      ISO
                    </span>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold tracking-tight text-white group-hover:text-[#FFC400] transition-colors">
                      {cert.code}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white/85">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/55">
                      {cert.scope}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 self-start text-[11px] font-semibold tracking-[0.16em] text-[#FFC400]/90 uppercase sm:self-center">
                  Certified System
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
