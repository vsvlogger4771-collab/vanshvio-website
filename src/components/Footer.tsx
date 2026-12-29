import { Phone } from 'lucide-react';
import { SERVICE_CATEGORIES, type ServiceCategory } from '../data/services';
import { DISPLAY_PHONE, GENERAL_PROJECT_URL, PHONE_TEL_URL } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onSelectCategory: (category: ServiceCategory) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ onSelectCategory }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1530] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Vanshvio Home" className="inline-block">
              <BrandLogo variant="footer" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              Vanshvio provides creative design, promotional videos, websites, and branding
              solutions that help individuals, startups, and businesses grow digitally.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">Service Categories</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category}>
                  <a
                    href="#services"
                    onClick={() => onSelectCategory(category)}
                    className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">Direct Contact</h3>
            <div className="mt-4 space-y-3">
              <a
                href={PHONE_TEL_URL}
                className="flex items-center gap-2.5 text-sm text-slate-200 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span className="tabular-nums">{DISPLAY_PHONE}</span>
              </a>

              <a
                href={GENERAL_PROJECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {currentYear} Vanshvio — Digital Marketing &amp; Digital Solutions. All rights reserved.</p>
          <p>WhatsApp Enquiries: {DISPLAY_PHONE}</p>
        </div>
      </div>
    </footer>
  );
}
