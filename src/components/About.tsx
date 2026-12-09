import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Compass, Shield } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/content';

const valueIcons = {
  shield: Shield,
  compass: Compass,
  award: Award,
};

export const About: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0A0A0A] py-24 sm:py-32 topo-pattern"
    >
      {/* Ambient blurred yellow orb */}
      <div
        aria-hidden="true"
        className="animate-orb pointer-events-none absolute -top-24 -right-32 h-[420px] w-[420px] rounded-full bg-[#FFC400]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Story, Vision & Mission */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#FFC400] uppercase">
                {ABOUT_CONTENT.eyebrow}
              </p>
              <h2
                className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {ABOUT_CONTENT.heading}
              </h2>

              <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-white/70 sm:text-base">
                {ABOUT_CONTENT.story.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Vision & Mission separated by subtle hairlines */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-sm font-semibold tracking-wider text-[#FFC400] uppercase">
                  Our Vision
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold tracking-wider text-[#FFC400] uppercase">
                  Our Mission
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                  {ABOUT_CONTENT.mission}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Full-height Engineering Site Photo */}
          <motion.div
            initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex lg:col-span-6"
          >
            <div className="group relative min-h-[340px] w-full flex-1 overflow-hidden rounded-[22px] border border-white/12 bg-[#141414]">
              {!imgError ? (
                <img
                  src={ABOUT_CONTENT.image}
                  alt={ABOUT_CONTENT.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover grayscale-[22%] contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="h-full min-h-[340px] w-full bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A]" />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/45 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>

        {/* 3 Core Values Glass Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ABOUT_CONTENT.values.map((val, idx) => {
            const Icon = valueIcons[val.icon];
            return (
              <motion.div
                key={val.id}
                initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group glass-panel rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC400]/45 hover:shadow-[0_0_32px_rgba(255,196,0,0.12)] sm:p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFC400]/25 bg-[#FFC400]/10 text-[#FFC400] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-white">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                  {val.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
