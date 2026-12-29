import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
} from '../data/services';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export type ServiceFilter = 'All' | ServiceCategory;

interface ServicesSectionProps {
  activeCategory: ServiceFilter;
  onCategoryChange: (category: ServiceFilter) => void;
}

export function ServicesSection({
  activeCategory,
  onCategoryChange,
}: ServicesSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((service) => {
      const matchesCategory =
        activeCategory === 'All' || service.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        service.name.toLowerCase().includes(q) ||
        service.shortDescription.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const filterOptions: { label: string; value: ServiceFilter; count: number }[] = [
    { label: 'All Services', value: 'All', count: SERVICES.length },
    ...SERVICE_CATEGORIES.map((category) => ({
      label: category,
      value: category,
      count: SERVICES.filter((item) => item.category === category).length,
    })),
  ];

  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-slate-100 bg-[#F5F8FD] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-[#1D4ED8]">Our Services</p>
          <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-[-0.025em] text-[#0B1530] sm:text-4xl">
            Complete Digital &amp; Creative Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Browse 23 specialized services across graphic design, video advertising, web
            development, and branding. Select any service to start an instant WhatsApp enquiry.
          </p>
        </div>

        {/* Interactive Filter Bar & Quick Search */}
        <div className="mt-10 flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-2"
          >
            {filterOptions.map((option) => {
              const isActive = activeCategory === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(option.value)}
                  className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#1D4ED8] to-[#4F46E5] text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.55)]'
                      : 'border border-slate-200/90 bg-white text-slate-700 hover:border-[#2563EB]/40 hover:text-[#1D4ED8]'
                  }`}
                >
                  <span>{option.label}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      isActive ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search services..."
              aria-label="Search services"
              className="min-h-[42px] w-full rounded-xl border border-slate-200/90 bg-white pl-10 pr-9 text-sm text-[#0B1530] placeholder:text-slate-400 shadow-xs transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Service Count Summary */}
        <p className="mt-6 text-sm text-slate-500">
          Showing{' '}
          <span className="font-semibold tabular-nums text-[#0B1530]">
            {filteredServices.length}
          </span>{' '}
          {filteredServices.length === 1 ? 'service' : 'services'}
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
        </p>

        {/* Service Cards Grid */}
        {filteredServices.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const whatsappUrl = buildWhatsAppUrl(service.whatsappMessage);
              return (
                <article
                  key={service.id}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_6px_24px_-14px_rgba(11,21,48,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-[0_18px_38px_-16px_rgba(37,99,235,0.18)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#EAF1FE] via-[#F2F5FC] to-[#ECE7FE]">
                    <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className={`h-full w-full object-cover ${
                          service.imageClassName ?? 'object-center'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-1 flex-col px-1 pb-1">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="tabular-nums text-[#1D4ED8]">{service.number}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span>{service.category}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold tracking-[-0.015em] text-[#0B1530] transition-colors group-hover:text-[#1D4ED8]">
                      {service.name}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {service.shortDescription}
                    </p>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire about ${service.name} on WhatsApp`}
                      className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Enquire Now
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
            <p className="font-display text-lg font-semibold text-[#0B1530]">
              No matching services found
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Try a different search keyword or browse all 23 services.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('All');
              }}
              className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Show All Services
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
