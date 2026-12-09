import React from 'react';
import { MARQUEE_ITEMS } from '../data/content';

export const Marquee: React.FC = () => {
  const track = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      id="marquee"
      aria-label="Core Civil Engineering Disciplines"
      className="relative border-y border-white/10 bg-[#111111] py-6 overflow-hidden"
    >
      {/* Left/Right edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-16 bg-gradient-to-r from-[#111111] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-16 bg-gradient-to-l from-[#111111] to-transparent sm:w-28"
      />

      <div className="marquee-wrapper flex overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 pr-10">
          {track.map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center gap-10 whitespace-nowrap"
            >
              <span className="font-display text-lg font-semibold tracking-tight text-white/85 transition-colors hover:text-[#FFC400] sm:text-xl">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-[#FFC400]/75"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
