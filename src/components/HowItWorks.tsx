import { CheckSquare, Compass, Rocket } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

const STEPS = [
  {
    number: '01',
    title: 'Explore Services',
    description:
      'Browse our four categories covering graphic design, video ads, websites, and branding.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Choose Your Service',
    description:
      'Find the exact creative service or combination of deliverables that fits your goal.',
    icon: CheckSquare,
  },
  {
    number: '03',
    title: 'Enquire on WhatsApp',
    description:
      'Tap Enquire Now to open WhatsApp with a pre-filled draft tailored to your selected service.',
    icon: WhatsAppIcon,
  },
  {
    number: '04',
    title: 'Discuss & Start Your Project',
    description:
      'Share your brand details, review scope and pricing together, and kick off production.',
    icon: Rocket,
  },
];

export function HowItWorks() {
  return (
    <section className="border-t border-slate-100 bg-[#F6F8FC] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-[#1D4ED8]">How It Works</p>
          <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-[-0.025em] text-[#0B1530] sm:text-4xl">
            From Idea to Project Kickoff in 4 Simple Steps
          </h2>
        </div>

        <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Subtle horizontal connector line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-9 hidden h-px bg-gradient-to-r from-[#2563EB]/25 via-[#6D28D9]/30 to-[#2563EB]/25 lg:block"
          />

          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative flex flex-col items-start rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_22px_-16px_rgba(11,21,48,0.12)] lg:items-center lg:text-center"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D4ED8] to-[#5B21B6] text-white shadow-[0_10px_24px_-10px_rgba(37,99,235,0.6)]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <span className="mt-5 font-display text-xs font-bold tabular-nums text-[#1D4ED8]">
                  Step {step.number}
                </span>

                <h3 className="mt-1.5 font-display text-lg font-bold tracking-[-0.015em] text-[#0B1530]">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
