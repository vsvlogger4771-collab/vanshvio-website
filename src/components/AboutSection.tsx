import { ArrowRight } from 'lucide-react';

const DISCIPLINES = [
  {
    index: '01',
    title: 'Graphic Design',
    detail: 'Logos, business cards, posters, social media posts, brochures, and packaging.',
  },
  {
    index: '02',
    title: 'Video & Advertising',
    detail: 'Commercial ads, Reels, Shorts, promos, product showcases, and AI video concepts.',
  },
  {
    index: '03',
    title: 'Digital & Web',
    detail: 'Business websites, e-commerce stores, landing pages, Android UI, and apps.',
  },
  {
    index: '04',
    title: 'Branding & Marketing',
    detail: 'Social branding, YouTube assets, campaign creatives, and AI creative content.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-slate-100 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#1D4ED8]">About Us</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-[-0.025em] text-[#0B1530] sm:text-4xl">
              Creativity Meets Technology
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              We are a digital creative service provider helping individuals, startups and
              businesses build their identity through professional designs, engaging videos and
              modern digital solutions.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Whether you are launching your very first brand identity, promoting products with
              short-form video, or creating a responsive website for customer enquiries, we bring
              design craft and practical online thinking together in one simple workflow.
            </p>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#2563EB]/25 bg-[#F4F8FF] px-6 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-all duration-150 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                Discuss Your Idea
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Structured Discipline Breakdown */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200/80 bg-gradient-to-br from-[#F7FAFF] via-white to-[#F4F1FF] p-6 shadow-[0_18px_46px_-26px_rgba(11,21,48,0.16)] sm:p-8">
              <p className="text-xs font-semibold text-slate-500">Core Capabilities</p>
              <div className="mt-4 divide-y divide-slate-200/75">
                {DISCIPLINES.map((discipline) => (
                  <div
                    key={discipline.index}
                    className="flex items-start gap-5 py-5 first:pt-2 last:pb-2"
                  >
                    <span className="font-display text-sm font-bold tabular-nums text-[#1D4ED8]">
                      {discipline.index}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0B1530]">
                        {discipline.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {discipline.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
