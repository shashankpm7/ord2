import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LEGAL_DOCS, SERVICES, SITE_META } from '../data/content';
import { Logo } from './Logo';
import { Modal } from './Modal';

interface FooterProps {
  onNotify: (title: string, description: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNotify }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      onNotify(
        'Invalid Email Address',
        'Please enter a valid business email to receive ORD Engineering updates.',
      );
      return;
    }
    setNewsletterEmail('');
    onNotify(
      'Subscribed to Engineering Briefings',
      'You will receive quarterly project milestones and technical insights from Muscat.',
    );
  };

  const activeDoc = legalDoc ? LEGAL_DOCS[legalDoc] : null;

  return (
    <footer className="border-t border-white/10 bg-[#0A0A0A] pt-20 pb-10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-4">
            <Logo showFullName size="md" />
            <div className="mt-4 space-y-0.5 text-sm font-medium tracking-wide text-[#FFC400]">
              <p>P.O. Box 2583, PC 211</p>
              <p>Salalah, Sultanate Of Oman</p>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
              Civil engineering and heavy infrastructure contractor delivering highways, arch dams, wadi flood protection, and bridges across the Sultanate since 2017.
            </p>

            {/* Newsletter Subscription */}
            <form onSubmit={handleNewsletterSubmit} className="mt-7 max-w-sm">
              <label
                htmlFor="footer-newsletter"
                className="block text-xs font-semibold tracking-wider text-white/80 uppercase"
              >
                Technical Briefings
              </label>
              <div className="mt-2.5 flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] p-1.5 focus-within:border-[#FFC400]">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 bg-transparent px-3.5 py-1.5 text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFC400] text-[#0A0A0A] transition-transform hover:scale-105 hover:bg-[#FFD84D]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-[#FFC400] uppercase">
                Company
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-white/65">
                <li>
                  <a href="#about" className="transition-colors hover:text-white">
                    About ORD
                  </a>
                </li>
                <li>
                  <a href="#sectors" className="transition-colors hover:text-white">
                    Sectors We Serve
                  </a>
                </li>
                <li>
                  <a href="#process" className="transition-colors hover:text-white">
                    Delivery Process
                  </a>
                </li>
                <li>
                  <a href="#why-us" className="transition-colors hover:text-white">
                    The ORD Advantage
                  </a>
                </li>
                <li>
                  <a href="#qhse" className="transition-colors hover:text-white">
                    QHSE &amp; ISO
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-[#FFC400] uppercase">
                Services
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-white/65">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <a
                      href="#services"
                      className="transition-colors hover:text-white"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-[#FFC400] uppercase">
                Resources
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-white/65">
                <li>
                  <a href="#why-us" className="transition-colors hover:text-white">
                    Plant &amp; Materials Lab
                  </a>
                </li>
                <li>
                  <a href="#qhse" className="transition-colors hover:text-white">
                    ISO Certifications
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>
            © 2026 {SITE_META.companyFullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="transition-colors hover:text-[#FFC400]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="transition-colors hover:text-[#FFC400]"
            >
              Terms of Use
            </button>
          </div>
        </div>
      </div>

      {/* Legal Modal */}
      <Modal
        isOpen={Boolean(activeDoc)}
        onClose={() => setLegalDoc(null)}
        title={activeDoc?.title ?? ''}
        subtitle={activeDoc?.updated ?? ''}
      >
        {activeDoc && (
          <div className="space-y-5">
            {activeDoc.sections.map((sec) => (
              <div key={sec.heading}>
                <h4 className="font-display text-sm font-semibold text-[#FFC400]">
                  {sec.heading}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </footer>
  );
};
