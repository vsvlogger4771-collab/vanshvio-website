import { ArrowRight, Film, Globe, Palette } from 'lucide-react';
import heroCreativeAgency from '../assets/images/hero_creative_agency_1798458584664.jpg';
import { GENERAL_PROJECT_URL } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Subtle light-theme atmospheric blue-purple wash */}
      <div
        aria-hidden="true"
        className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[440px] w-[440px] rounded-full bg-gradient-to-br from-[#2563EB]/12 via-[#6366F1]/10 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-gradient-to-tr from-[#7C3AED]/10 via-[#3B82F6]/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Proposition */}
          <div className="max-w-2xl lg:col-span-6">
            <p className="mb-4 text-sm font-semibold tracking-wide text-[#1D4ED8]">
              Vanshvio <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span> Digital Creative Agency
            </p>

            <h1 className="text-balance font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B1530]">
              VANSHVIO Digital Marketing &amp;{' '}
              <span className="bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#6D28D9] bg-clip-text text-transparent">
                Digital Solutions.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              We transform your ideas into powerful digital experiences with creative design,
              professional videos and smart online solutions.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#4F46E5] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(37,99,235,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(37,99,235,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={GENERAL_PROJECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white/90 px-7 py-3 text-sm font-semibold text-[#0B1530] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:bg-[#F5F8FD] hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#16A34A]" />
                Start a Project
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/80 pt-6 text-sm text-slate-600">
              <span>23 Digital Services</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Direct WhatsApp Support</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Tailored for Brands &amp; Startups</span>
            </div>
          </div>

          {/* Right Column: Animated Creative Agency Studio Visual */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Soft gradient aura behind studio frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#2563EB]/15 via-[#6366F1]/12 to-[#7C3AED]/10 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-2.5 shadow-[0_24px_60px_-20px_rgba(11,21,48,0.16)] sm:p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EEF3FC]">
                  <img
                    src={heroCreativeAgency}
                    alt="Modern digital creative studio workspace featuring web design, brand stationery, and video editing tools"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1530]/18 via-transparent to-transparent"
                  />
                </div>
              </div>

              {/* Subtle animated discipline highlights */}
              <div className="animate-float-slow absolute -left-3 top-6 hidden rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-[0_14px_30px_-10px_rgba(11,21,48,0.16)] backdrop-blur-md sm:flex sm:items-center sm:gap-3 lg:-left-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#1D4ED8]">
                  <Palette className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xs font-bold text-[#0B1530]">Graphic &amp; Brand</p>
                  <p className="text-xs text-slate-500">Logos, Print &amp; Packaging</p>
                </div>
              </div>

              <div className="animate-float-slower absolute -bottom-5 right-4 hidden rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-[0_14px_30px_-10px_rgba(11,21,48,0.16)] backdrop-blur-md sm:flex sm:items-center sm:gap-3 lg:-right-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3EEFF] text-[#6D28D9]">
                  <Film className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xs font-bold text-[#0B1530]">Video &amp; Ads</p>
                  <p className="text-xs text-slate-500">Reels, Promos &amp; AI Ads</p>
                </div>
              </div>

              <div className="animate-float-slow absolute -right-2 top-1/3 hidden rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-[0_14px_30px_-10px_rgba(11,21,48,0.16)] backdrop-blur-md xl:flex xl:items-center xl:gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#16A34A]">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xs font-bold text-[#0B1530]">Web &amp; Apps</p>
                  <p className="text-xs text-slate-500">Sites, Stores &amp; UI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
