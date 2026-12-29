import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

type PortfolioFilter = 'All' | PortfolioCategory;

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<PortfolioFilter>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const visibleProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const filterTabs: PortfolioFilter[] = ['All', ...PORTFOLIO_CATEGORIES];

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-t border-slate-100 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8]">Portfolio Showcase</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-[-0.025em] text-[#0B1530] sm:text-4xl">
              Visual Directions &amp; Sample Work
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Preview the style, presentation quality, and creative formats we deliver across
              design, video, web, and branding. All items below are illustrative sample concepts
              ready to be replaced with live project work.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#F3F6FC] p-1.5"
          >
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-xl px-4 py-1.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isActive
                      ? 'bg-white text-[#1D4ED8] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1530]'
                  }`}
                >
                  {tab === 'All' ? 'All Work' : tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Showcase Grid */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_-18px_rgba(11,21,48,0.14)] transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-[0_20px_44px_-20px_rgba(37,99,235,0.2)] ${
                activeCategory === 'All' && index === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative block w-full overflow-hidden bg-[#EEF3FC] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                aria-label={`Preview ${project.title}`}
              >
                <div
                  className={
                    activeCategory === 'All' && index === 0
                      ? 'aspect-[16/9] w-full overflow-hidden'
                      : 'aspect-[4/3] w-full overflow-hidden'
                  }
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </button>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="text-[#1D4ED8]">{project.category}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span>{project.label}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.015em] text-[#0B1530]">
                  {project.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {project.summary}
                </p>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-500">{project.deliverables}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#1D4ED8] transition-colors hover:text-[#6D28D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                  >
                    Preview
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightweight Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1530]/45 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#0B1530] shadow-sm transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF3FC]">
              <img
                src={selectedProject.image}
                alt={selectedProject.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-slate-500">
                <span className="text-[#1D4ED8]">{selectedProject.category}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                <span>{selectedProject.label}</span>
              </p>

              <h3
                id="portfolio-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#0B1530]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {selectedProject.summary}
              </p>

              <p className="mt-4 text-sm font-medium text-slate-500">
                Deliverables: <span className="text-[#0B1530]">{selectedProject.deliverables}</span>
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(selectedProject.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#16A34A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Request Similar Work on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
