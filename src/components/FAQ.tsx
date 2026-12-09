import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '../data/content';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#0A0A0A] py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#FFC400] uppercase">
              Frequently Asked Questions
            </p>
            <h2
              className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Tender, Technical &amp; Delivery Answers.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              Key commercial and engineering details for government tender committees, development consultants, and private industrial clients in Oman.
            </p>
          </motion.div>

          <div className="space-y-3.5 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`glass-panel overflow-hidden rounded-[20px] transition-colors duration-200 ${
                    isOpen ? 'border-[#FFC400]/45' : 'hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-semibold text-white sm:text-lg">
                      {item.question}
                    </span>

                    {/* Plus icon smoothly morphing into minus */}
                    <span
                      aria-hidden="true"
                      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#FFC400] bg-[#FFC400] text-[#0A0A0A]'
                          : 'border-white/15 bg-white/[0.04] text-white'
                      }`}
                    >
                      <span className="h-[1.8px] w-3.5 rounded-full bg-current" />
                      <motion.span
                        animate={{
                          rotate: isOpen ? 90 : 0,
                          scaleY: isOpen ? 0 : 1,
                        }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute h-3.5 w-[1.8px] rounded-full bg-current"
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${idx}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/10 px-6 pt-4 pb-6 text-sm leading-relaxed text-white/70 sm:text-[15px]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
