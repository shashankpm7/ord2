import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Send, RotateCcw } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface ContactUsProps {
  onNotify: (title: string, description?: string, tone?: 'success' | 'info') => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export const ContactUs: React.FC<ContactUsProps> = ({ onNotify }) => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please enter a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitted(true);
    setForm(INITIAL_FORM);
    setErrors({});
    onNotify(
      'Response Recorded',
      'Your message has been delivered to our team. We will get back to you shortly.',
      'success',
    );
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/8 bg-[#111111] py-24 sm:py-32"
    >
      {/* Subtle architectural contour backdrop & ambient yellow orb */}
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="yellow-orb pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[#FFC400]/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#FFC400] uppercase">
            Contact Us
          </p>
          <h2
            className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Get in Touch with Our Engineering Team
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-white/65 sm:text-base">
            Share your project requirements, tender inquiries, or general questions using the form below.
          </p>
        </motion.div>

        {/* Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="glass-panel mx-auto mt-12 max-w-2xl rounded-[24px] p-6 sm:p-10"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="submitted"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col items-center py-8 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FFC400]/35 bg-[#FFC400]/12 text-[#FFC400] shadow-[0_0_40px_rgba(255,196,0,0.2)]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-white">
                  Response Recorded
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
                  Thank you for reaching out. Your message has been delivered to the ORD Engineering team, and a representative will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 font-display text-xs font-semibold tracking-wide text-white transition-colors hover:border-[#FFC400] hover:text-[#FFC400]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wider text-white/80 uppercase"
                    >
                      Full Name <span className="text-[#FFC400]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`mt-2 w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#FFC400] focus:outline-none ${
                        errors.name ? 'border-[#FFC400]/70' : 'border-white/15'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#FFC400]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-wider text-white/80 uppercase"
                    >
                      Email Address <span className="text-[#FFC400]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="Your email address"
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-2 w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#FFC400] focus:outline-none ${
                        errors.email ? 'border-[#FFC400]/70' : 'border-white/15'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#FFC400]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold tracking-wider text-white/80 uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Project inquiry, consultation, or general question"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#FFC400] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-wider text-white/80 uppercase"
                  >
                    Message <span className="text-[#FFC400]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us about your project or inquiry..."
                    aria-invalid={Boolean(errors.message)}
                    className={`mt-2 w-full resize-none rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#FFC400] focus:outline-none ${
                      errors.message ? 'border-[#FFC400]/70' : 'border-white/15'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#FFC400]">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2">
                  <MagneticButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Submit Message
                  </MagneticButton>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
