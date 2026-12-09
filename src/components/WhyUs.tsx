import React from 'react';
import { motion } from 'motion/react';
import {
  Clock,
  FlaskConical,
  Leaf,
  MapPin,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { WHY_US_TILES } from '../data/content';

const whyIcons = {
  shieldCheck: ShieldCheck,
  truck: Truck,
  flask: FlaskConical,
  mapPin: MapPin,
  clock: Clock,
  leaf: Leaf,
};

export const WhyUs: React.FC = () => {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-[#161616] py-24 sm:py-32 topo-pattern"
    >
      <div
        aria-hidden="true"
        className="animate-orb-slow pointer-events-none absolute -top-20 left-1/4 h-[380px] w-[380px] rounded-full bg-[#FFC400]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#FFC400] uppercase">
            The ORD Advantage
          </p>
          <h2
            className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Why Infrastructure Authorities Trust ORD Engineering.
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {WHY_US_TILES.map((tile, idx) => {
            const Icon = whyIcons[tile.icon];
            return (
              <motion.div
                key={tile.id}
                initial={{ opacity: 0, y: 22, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`group glass-panel flex flex-col justify-between rounded-[22px] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC400]/45 hover:shadow-[0_0_32px_rgba(255,196,0,0.12)] ${tile.spanClass}`}
              >
                <div className="flex items-start">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFC400]/25 bg-[#FFC400]/10 text-[#FFC400] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                    {tile.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                    {tile.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
