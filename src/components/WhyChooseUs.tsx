import {
  Compass,
  Layers,
  MessageCircle,
  Palette,
  SlidersHorizontal,
  Users,
} from 'lucide-react';

const BENEFITS = [
  {
    icon: Palette,
    title: 'Creative & Professional Work',
    description:
      'Every graphic, video edit, and interface is crafted with sharp attention to hierarchy, clarity, and polish.',
    tint: 'bg-[#EEF4FF] text-[#1D4ED8]',
  },
  {
    icon: Layers,
    title: 'Multiple Digital Services',
    description:
      'Access 23 complementary services from logo design and reels to websites and branding under one roof.',
    tint: 'bg-[#F3EEFF] text-[#6D28D9]',
  },
  {
    icon: Compass,
    title: 'Modern Design Approach',
    description:
      'Clean contemporary layouts, balanced color systems, and mobile-first structures built for today’s audiences.',
    tint: 'bg-[#EEF4FF] text-[#2563EB]',
  },
  {
    icon: Users,
    title: 'Customer-Focused Solutions',
    description:
      'We listen closely to your goals and audience so every deliverable serves a clear business purpose.',
    tint: 'bg-[#F3EEFF] text-[#6D28D9]',
  },
  {
    icon: MessageCircle,
    title: 'Easy WhatsApp Communication',
    description:
      'Skip lengthy forms and email threads. Discuss requirements, previews, and pricing directly on WhatsApp.',
    tint: 'bg-[#ECFDF5] text-[#16A34A]',
  },
  {
    icon: SlidersHorizontal,
    title: 'Customized Solutions',
    description:
      'Tailored deliverables sized for individual creators, emerging startups, and growing local or online businesses.',
    tint: 'bg-[#EEF4FF] text-[#1D4ED8]',
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-t border-slate-100 bg-[#F2F6FE] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-[#1D4ED8]">Why Choose Vanshvio</p>
          <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-[-0.025em] text-[#0B1530] sm:text-4xl">
            Built Around Quality, Clarity &amp; Direct Collaboration
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            A straightforward creative partnership focused on dependable digital work and quick
            communication from first message to final delivery.
          </p>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="flex flex-col rounded-2xl border border-slate-200/75 bg-white p-7 shadow-[0_6px_22px_-16px_rgba(11,21,48,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/25"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${benefit.tint}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.015em] text-[#0B1530]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
