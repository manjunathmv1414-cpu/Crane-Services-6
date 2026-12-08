import React from 'react';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { COMPANY_INFO, SERVICES, INDUSTRIES } from '../data/siteData';

export const Footer: React.FC = () => {
  const { navigate } = useRouter();

  const go = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="bg-[#021202] text-[#EFF1ED] border-t border-[#717744]/30">
      {/* Prominent Project Enquiry Band */}
      <div className="border-b border-[#717744]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs text-[#BCBD8B] mb-2">Project Desk &amp; Dispatch</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#EFF1ED]">
              Ready to review load weights, reach, or crane availability?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="/request-quote"
              onClick={(e) => go(e, '/request-quote')}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#717744] hover:border-[#BCBD8B] text-[#EFF1ED] text-sm font-medium transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#BCBD8B]" />
              <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
        {/* Brand & Contact */}
        <div className="lg:col-span-4 space-y-5">
          <a
            href="/"
            onClick={(e) => go(e, '/')}
            className="inline-block font-display text-xl font-bold tracking-tight text-[#EFF1ED]"
          >
            {COMPANY_INFO.name}
          </a>
          <p className="text-sm leading-relaxed text-[#EFF1ED]/75 max-w-sm">
            Professional crane rental and heavy lifting solutions supporting construction contractors, industrial plants, warehouse facilities, and civil infrastructure project teams.
          </p>
          <div className="space-y-3 pt-2 text-sm text-[#EFF1ED]/85">
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex items-start gap-3 hover:text-[#BCBD8B] transition-colors"
            >
              <Phone className="w-4 h-4 mt-0.5 text-[#717744] shrink-0" />
              <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={COMPANY_INFO.emailHref}
              className="flex items-start gap-3 hover:text-[#BCBD8B] transition-colors"
            >
              <Mail className="w-4 h-4 mt-0.5 text-[#717744] shrink-0" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <div className="flex items-start gap-3 text-[#EFF1ED]/75">
              <MapPin className="w-4 h-4 mt-0.5 text-[#717744] shrink-0" />
              <span>{COMPANY_INFO.address}</span>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="lg:col-span-2">
          <h3 className="font-mono text-xs text-[#BCBD8B] mb-5">Company &amp; Pages</h3>
          <ul className="space-y-2.5 text-sm text-[#EFF1ED]/80">
            {[
              { label: 'Home', to: '/' },
              { label: 'About Us', to: '/about' },
              { label: 'Our Services', to: '/services' },
              { label: 'Crane Rental Solutions', to: '/crane-rental-solutions' },
              { label: 'Equipment & Capabilities', to: '/equipment' },
              { label: 'Project Portfolio', to: '/projects' },
              { label: 'Safety & Practices', to: '/safety' },
              { label: 'FAQs', to: '/faqs' },
              { label: 'Industry Insights', to: '/insights' },
              { label: 'Contact Us', to: '/contact' },
            ].map((item) => (
              <li key={item.to}>
                <a
                  href={item.to}
                  onClick={(e) => go(e, item.to)}
                  className="hover:text-[#BCBD8B] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Crane Rental Services */}
        <div className="lg:col-span-3">
          <h3 className="font-mono text-xs text-[#BCBD8B] mb-5">Crane Rental Services</h3>
          <ul className="space-y-2.5 text-sm text-[#EFF1ED]/80">
            {SERVICES.map((svc) => (
              <li key={svc.slug}>
                <a
                  href={`/services/${svc.slug}`}
                  onClick={(e) => go(e, `/services/${svc.slug}`)}
                  className="hover:text-[#BCBD8B] transition-colors"
                >
                  {svc.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Industries & Social */}
        <div className="lg:col-span-3">
          <h3 className="font-mono text-xs text-[#BCBD8B] mb-5">Industries We Serve</h3>
          <ul className="space-y-2.5 text-sm text-[#EFF1ED]/80 mb-8">
            {INDUSTRIES.map((ind) => (
              <li key={ind.id}>
                <a
                  href="/industries"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/industries', { scrollToId: ind.id });
                  }}
                  className="hover:text-[#BCBD8B] transition-colors"
                >
                  {ind.name}
                </a>
              </li>
            ))}
          </ul>

          <h3 className="font-mono text-xs text-[#BCBD8B] mb-3">Connect</h3>
          <div className="flex items-center gap-4 text-sm text-[#EFF1ED]/75">
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className="hover:text-[#BCBD8B] transition-colors"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-[#717744]">/</span>
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className="hover:text-[#BCBD8B] transition-colors"
            >
              Instagram
            </a>
            <span aria-hidden="true" className="text-[#717744]">/</span>
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className="hover:text-[#BCBD8B] transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#717744]/20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EFF1ED]/60">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved. · {COMPANY_INFO.serviceRegion}
          </p>
          <div className="flex items-center gap-5">
            <a
              href="/privacy-policy"
              onClick={(e) => go(e, '/privacy-policy')}
              className="hover:text-[#BCBD8B] transition-colors"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true" className="text-[#717744]">·</span>
            <a
              href="/terms-and-conditions"
              onClick={(e) => go(e, '/terms-and-conditions')}
              className="hover:text-[#BCBD8B] transition-colors"
            >
              Terms and Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
