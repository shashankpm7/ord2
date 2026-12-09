import React from 'react';
import { motion } from 'motion/react';
import {
  Anchor,
  Building2,
  Flame,
  Landmark,
  Route,
  Waves,
} from 'lucide-react';
import { SECTORS_SERVED } from '../data/content';

const sectorIcons = {
  route: Route,
  waves: Waves,
  flame: Flame,
  building: Building2,
  anchor: Anchor,
  landmark: Landmark,
};

export const Stats: React.FC = () => {
  return (
    <section
      id="sectors"
      aria-label="Infrastructure Sectors We Serve"
      className="relative overflow-hidden bg-[#FFC400] py-20 text-[#0A0A0A] sm:py-28"
    >
      {/* Subtle geometric engineering grid in dark ink */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(#0A0A0A 1px, transparent 1px), linear-gradient(90deg, #0A0A0A 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-[#0A0A0A]/75 uppercase">
              Sectors We Serve
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Partnering Across Oman’s Strategic Infrastructure Sectors.
            </h2>
          </div>
          <p className="max-w-md text-sm font-medium leading-relaxed text-[#0A0A0A]/75 sm:text-[15px]">
            Supporting public authorities, regional development programmes, and industrial operators with dependable civil engineering delivery.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {SECTORS_SERVED.map((item, idx) => {
            const Icon = sectorIcons[item.icon];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group border-t border-black/25 pt-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold tracking-[0.14em] text-[#0A0A0A]/70 uppercase">
                    {item.tag}
                  </p>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/15 bg-black/[0.06] text-[#0A0A0A] transition-transform duration-300 group-hover:scale-105">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A0A0A]">
                  {item.sector}
                </h3>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#0A0A0A]/75">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
