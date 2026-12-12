import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Send,
  Github,
  Linkedin,
  Briefcase
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailPattern.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a short subject line.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData(values);
    setValues(INITIAL_VALUES);
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-xl border bg-[#070609] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 transition-all duration-150 focus:outline-none focus:ring-2';

  return (
    <section id="contact" className="bg-[#0A0910]/45 py-20 backdrop-blur-[2px] lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 cols: Direct Info */}
          <motion.div
            className="lg:col-span-5"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm font-semibold tracking-wide text-amber-400">
              Send a Message
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Open to internship roles, web development collaborations, and software projects. Send a message using the form or reach out directly.
            </p>

            <div className="mt-8 space-y-5 border-t border-zinc-800/90 pt-7">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-zinc-400">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block text-sm font-semibold text-zinc-100 transition-colors hover:text-amber-300"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-zinc-400">Location</p>
                  <p className="mt-0.5 text-sm font-semibold text-zinc-100">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {PROFILE.socials
                  .filter((social) => social.label !== 'Email')
                  .map((social) => {
                    const Icon =
                      social.label === 'GitHub'
                        ? Github
                        : social.label === 'LinkedIn'
                          ? Linkedin
                          : Briefcase;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-zinc-800 bg-[#100F15] px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/70 hover:text-amber-300"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{social.label}</span>
                      </a>
                    );
                  })}
              </div>
            </div>
          </motion.div>

          {/* Right 7 cols: Form */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="rounded-2xl border border-zinc-800/90 bg-[#100F15]/95 p-6 sm:p-8">
              {submittedData ? (
                <div role="status" className="flex flex-col items-start gap-4 py-4">
                  <div className="inline-flex items-center gap-2 text-amber-300">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold text-zinc-50">
                      Message Ready to Send
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    Thank you, <span className="font-semibold text-zinc-100">{submittedData.name}</span>. Your message regarding{' '}
                    <span className="font-semibold text-amber-300">&ldquo;{submittedData.subject}&rdquo;</span> has been validated.
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        submittedData.subject
                      )}&body=${encodeURIComponent(
                        `From: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`
                      )}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-300"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-amber-400/60 hover:text-amber-300 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-zinc-300">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        className={`${inputBaseClass} ${
                          errors.name
                            ? 'border-red-400 focus:border-red-400 focus:ring-red-400/25'
                            : 'border-zinc-800 focus:border-amber-400 focus:ring-amber-400/25 focus:shadow-[0_0_20px_rgba(250,204,21,0.12)]'
                        }`}
                      />
                      {errors.name && (
                        <p id="error-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-zinc-300">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        className={`${inputBaseClass} ${
                          errors.email
                            ? 'border-red-400 focus:border-red-400 focus:ring-red-400/25'
                            : 'border-zinc-800 focus:border-amber-400 focus:ring-amber-400/25 focus:shadow-[0_0_20px_rgba(250,204,21,0.12)]'
                        }`}
                      />
                      {errors.email && (
                        <p id="error-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold text-zinc-300">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="Project inquiry, internship, or collaboration"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'error-subject' : undefined}
                      className={`${inputBaseClass} ${
                        errors.subject
                          ? 'border-red-400 focus:border-red-400 focus:ring-red-400/25'
                          : 'border-zinc-800 focus:border-amber-400 focus:ring-amber-400/25 focus:shadow-[0_0_20px_rgba(250,204,21,0.12)]'
                      }`}
                    />
                    {errors.subject && (
                      <p id="error-subject" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-zinc-300">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      className={`${inputBaseClass} resize-y ${
                        errors.message
                          ? 'border-red-400 focus:border-red-400 focus:ring-red-400/25'
                          : 'border-zinc-800 focus:border-amber-400 focus:ring-amber-400/25 focus:shadow-[0_0_20px_rgba(250,204,21,0.12)]'
                      }`}
                    />
                    {errors.message && (
                      <p id="error-message" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(250,204,21,0.2)] transition-all duration-150 hover:bg-amber-300 hover:shadow-[0_0_32px_rgba(250,204,21,0.35)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
