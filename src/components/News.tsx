import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { NEWS_ARTICLES, NewsArticle } from '../data/content';
import { Modal } from './Modal';

/* Bespoke SVG technical blueprint illustrations for editorial cards */
const ArticleGraphic: React.FC<{ variant: NewsArticle['graphicVariant'] }> = ({
  variant,
}) => (
  <svg
    viewBox="0 0 420 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-full w-full"
    aria-hidden="true"
  >
    <rect width="420" height="200" fill="#121212" />
    {/* Fine grid */}
    <path
      d="M0 40 H420 M0 80 H420 M0 120 H420 M0 160 H420 M70 0 V200 M140 0 V200 M210 0 V200 M280 0 V200 M350 0 V200"
      stroke="rgba(255,255,255,0.045)"
      strokeWidth="1"
    />

    {variant === 'hydrology' && (
      <>
        <path
          d="M20 150 C90 140, 145 55, 210 55 C275 55, 330 140, 400 150"
          stroke="#FFC400"
          strokeWidth="2.5"
        />
        <path
          d="M20 165 C100 155, 155 95, 210 95 C265 95, 320 155, 400 165"
          stroke="rgba(255,196,0,0.4)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <path d="M165 55 V165 M210 40 V165 M255 55 V165" stroke="rgba(255,255,255,0.18)" />
        <circle cx="210" cy="55" r="5" fill="#FFC400" />
      </>
    )}

    {variant === 'asphalt' && (
      <>
        <path d="M24 148 L396 148" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
        <path d="M40 124 L380 124" stroke="rgba(255,196,0,0.35)" strokeWidth="6" />
        <path d="M56 102 L364 102" stroke="rgba(255,196,0,0.65)" strokeWidth="6" />
        <path d="M72 80 L348 80" stroke="#FFC400" strokeWidth="4" />
        <path d="M110 80 L210 38 L310 80" stroke="rgba(255,255,255,0.25)" strokeDasharray="4 4" />
        <circle cx="210" cy="38" r="4" fill="#FFC400" />
      </>
    )}

    {variant === 'geotech' && (
      <>
        <path
          d="M16 145 L95 100 L165 112 L245 58 L325 90 L404 42"
          stroke="#FFC400"
          strokeWidth="2.5"
        />
        <path
          d="M16 168 L95 128 L165 136 L245 92 L325 118 L404 78"
          stroke="rgba(255,196,0,0.35)"
          strokeWidth="1.5"
        />
        <circle cx="95" cy="100" r="4" fill="#FFC400" />
        <circle cx="245" cy="58" r="4" fill="#FFC400" />
        <circle cx="325" cy="90" r="4" fill="#FFC400" />
      </>
    )}
  </svg>
);

export const News: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  return (
    <section
      id="news"
      className="relative overflow-hidden bg-[#111111] py-24 sm:py-32"
    >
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
              News &amp; Technical Insights
            </p>
            <h2
              className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Field Perspectives from Our Engineering Teams.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/65">
            Technical briefs on wadi hydrology, Gulf asphalt durability, and Omani civil engineering talent development.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {NEWS_ARTICLES.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 22, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => setActiveArticle(article)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveArticle(article);
                }
              }}
              role="button"
              tabIndex={0}
              data-cursor="magnetic"
              className="group glass-panel flex flex-col overflow-hidden rounded-[22px] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FFC400]/50 hover:shadow-[0_0_32px_rgba(255,196,0,0.12)]"
            >
              <div className="h-44 w-full overflow-hidden border-b border-white/10">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <ArticleGraphic variant={article.graphicVariant} />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-white/55">
                    <span className="font-semibold text-[#FFC400]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-[#FFC400]">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/65">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 border-t border-white/10 pt-4 text-xs font-semibold text-[#FFC400]">
                  <span>Read Technical Brief</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <Modal
        isOpen={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title ?? ''}
        subtitle={
          activeArticle
            ? `${activeArticle.category} · ${activeArticle.date} · ${activeArticle.readTime}`
            : ''
        }
      >
        {activeArticle && (
          <div className="space-y-6">
            <div className="h-44 overflow-hidden rounded-2xl border border-white/10">
              <ArticleGraphic variant={activeArticle.graphicVariant} />
            </div>
            <div className="space-y-4 text-[15px] leading-relaxed text-white/80">
              {activeArticle.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
