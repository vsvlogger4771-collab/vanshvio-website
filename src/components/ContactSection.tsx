import { useRef, useState, type FormEvent } from 'react';
import { ExternalLink, Phone, Send } from 'lucide-react';
import { SERVICES } from '../data/services';
import {
  buildContactWhatsAppUrl,
  DISPLAY_PHONE,
  GENERAL_PROJECT_URL,
  PHONE_TEL_URL,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactSection() {
  const [name, setName] = useState('');
  const [service, setService] = useState(SERVICES[0].name);
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<{ name?: string; service?: string }>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const launchLinkRef = useRef<HTMLAnchorElement | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: { name?: string; service?: string } = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!service.trim()) {
      nextErrors.service = 'Please select a service.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setPreparedUrl(null);
      return;
    }

    setErrors({});
    const whatsappUrl = buildContactWhatsAppUrl({
      name,
      service,
      details,
    });
    setPreparedUrl(whatsappUrl);

    // Programmatically activate a standard anchor to avoid window.open()
    requestAnimationFrame(() => {
      launchLinkRef.current?.click();
    });
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-100 bg-gradient-to-b from-white via-[#F6F9FF] to-[#EEF3FC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#1D4ED8]">Contact Us</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-[-0.025em] text-[#0B1530] sm:text-4xl">
              Start Your Project on WhatsApp
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Reach out directly to discuss your design, video, website, or branding goals. Share
              your requirements via the form to open a ready-to-send WhatsApp draft immediately.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={GENERAL_PROJECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#16A34A] px-6 py-3.5 text-base font-semibold text-white shadow-[0_12px_28px_-10px_rgba(22,163,74,0.5)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 sm:w-auto sm:justify-start sm:px-7"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>

              <div className="rounded-2xl border border-slate-200/85 bg-white p-5 shadow-[0_8px_24px_-16px_rgba(11,21,48,0.12)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#1D4ED8]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Phone &amp; WhatsApp</p>
                    <a
                      href={PHONE_TEL_URL}
                      className="font-display text-lg font-bold tabular-nums text-[#0B1530] transition-colors hover:text-[#1D4ED8]"
                    >
                      {DISPLAY_PHONE}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/85 bg-white p-6 shadow-[0_20px_50px_-24px_rgba(11,21,48,0.16)] sm:p-8 lg:p-10">
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0B1530]">
                Request a Project Quote
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Fill in your details below. Submitting opens WhatsApp with your complete enquiry
                pre-filled so you can review and send it directly.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#0B1530]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Enter your full name"
                    className={`mt-2 min-h-[46px] w-full rounded-xl border bg-[#F9FBFE] px-4 text-sm text-[#0B1530] placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${
                      errors.name
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-semibold text-[#0B1530]"
                  >
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(event) => {
                      setService(event.target.value);
                      if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                    }}
                    className={`mt-2 min-h-[46px] w-full rounded-xl border bg-[#F9FBFE] px-4 text-sm text-[#0B1530] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${
                      errors.service
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-[#2563EB]'
                    }`}
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name} ({item.category})
                      </option>
                    ))}
                    <option value="Multiple Services / Custom Requirement">
                      Multiple Services / Custom Requirement
                    </option>
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.service}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-sm font-semibold text-[#0B1530]"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-details"
                    rows={4}
                    value={details}
                    onChange={(event) => setDetails(event.target.value)}
                    placeholder="Share your business type, preferred style, timeline, or any specific references..."
                    className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm text-[#0B1530] placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#16A34A] to-[#15803D] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_-10px_rgba(22,163,74,0.55)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-10px_rgba(22,163,74,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Continue to WhatsApp
                </button>
              </form>

              {/* Anchor triggered on valid submission + transparent direct fallback link */}
              <a
                ref={launchLinkRef}
                href={preparedUrl ?? GENERAL_PROJECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
              >
                Open WhatsApp Draft
              </a>

              {preparedUrl && (
                <div className="mt-5 rounded-xl border border-[#16A34A]/25 bg-[#F0FDF4] p-4 text-sm text-slate-700">
                  <p className="font-semibold text-[#15803D]">
                    Your WhatsApp message draft is ready.
                  </p>
                  <p className="mt-1">
                    If WhatsApp did not open automatically in a new tab, use the link below to open
                    your pre-filled enquiry directly.
                  </p>
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-semibold text-[#15803D] underline underline-offset-4 hover:text-[#166534]"
                  >
                    Open WhatsApp Enquiry Draft
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
