import React from 'react';
import { motion } from 'motion/react';
import {
  ClipboardCheck,
  Droplets,
  Landmark,
  Mountain,
  Route,
  Waves,
} from 'lucide-react';
import { SERVICES } from '../data/content';
import { TiltCard } from './TiltCard';

const serviceIcons = {
  route: Route,
  waves: Waves,
  droplets: Droplets,
  landmark: Landmark,
  mountain: Mountain,
  clipboard: ClipboardCheck,
};

export const Services: React.FC = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#111111] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="animate-orb-slow pointer-events-none absolute -bottom-24 -left-32 h-[460px] w-[460px] rounded-full bg-[#FFC400]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#FFC400] uppercase">
              Core Engineering Capabilities
            </p>
            <h2
              className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Six Integrated Civil Contracting Divisions.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/65 sm:text-[15px]">
            Multidisciplinary civil engineering divisions equipped for highways, water-retention dams, flood protection, bridges, and heavy earthworks across Oman.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = serviceIcons[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
              >
                <TiltCard className="group glass-panel flex h-full flex-col justify-between rounded-[22px] p-7 transition-colors duration-300 hover:border-[#FFC400]/50 hover:shadow-[0_0_38px_rgba(255,196,0,0.14)]">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFC400]/25 bg-[#FFC400]/10 text-[#FFC400] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#FFC400]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-white/65">
                      {service.shortDescription}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
