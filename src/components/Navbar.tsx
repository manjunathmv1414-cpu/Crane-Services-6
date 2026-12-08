import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { COMPANY_INFO, SERVICES } from '../data/siteData';

const PRIMARY_NAV = [
  { label: 'Services', to: '/services' },
  { label: 'Equipment', to: '/equipment' },
  { label: 'Industries', to: '/industries' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
];

const DIRECTORY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Crane Rental Solutions', to: '/crane-rental-solutions' },
  { label: 'Equipment & Capabilities', to: '/equipment' },
  { label: 'Industries We Serve', to: '/industries' },
  { label: 'Project Portfolio', to: '/projects' },
  { label: 'Safety & Practices', to: '/safety' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Industry Insights', to: '/insights' },
  { label: 'Contact Us', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const { path, navigate } = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [path]);

  const isDarkHeroRoute =
    path === '/' ||
    path === '/equipment' ||
    path === '/crane-rental-solutions' ||
    path.startsWith('/services/');

  const headerBg = scrolled
    ? 'bg-[#021202]/95 backdrop-blur-md border-b border-[#717744]/30'
    : isDarkHeroRoute
      ? 'bg-[#021202] border-b border-[#717744]/20'
      : 'bg-[#021202] border-b border-[#717744]/25';

  const handleLink = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <>
      <header className={`sticky top-0 z-40 transition-colors duration-200 ${headerBg}`}>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="font-display text-lg md:text-[19px] font-bold tracking-tight text-[#EFF1ED] whitespace-nowrap shrink-0 hover:text-[#BCBD8B] transition-colors duration-150"
          >
            {COMPANY_INFO.name}
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#EFF1ED]/85"
          >
            {PRIMARY_NAV.map((item) => {
              const active =
                path === item.to ||
                (item.to === '/services' &&
                  (path.startsWith('/services/') || path === '/crane-rental-solutions')) ||
                (item.to === '/projects' && path.startsWith('/projects/'));
              return (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={(e) => handleLink(e, item.to)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'text-[#BCBD8B] after:scale-x-100'
                      : 'text-[#EFF1ED]/85 hover:text-[#EFF1ED] after:scale-x-0 hover:after:scale-x-100'
                  } after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#BCBD8B] after:origin-left after:transition-transform after:duration-200`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/request-quote"
              onClick={(e) => handleLink(e, '/request-quote')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#EFF1ED] bg-[#99120B] hover:bg-[#7D0E08] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Get a Quote
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#EFF1ED] border border-[#717744]/50 hover:border-[#BCBD8B] transition-colors duration-150 shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Floating Project Enquiry Trigger (omitted on quote page & small mobile to preserve 15% sticky budget) */}
      {path !== '/request-quote' && (
        <button
          type="button"
          onClick={() => navigate('/request-quote')}
          className="hidden md:inline-flex fixed bottom-6 right-6 z-30 items-center gap-2.5 px-5 py-3 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-semibold shadow-lg transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
          aria-label="Open project enquiry form"
        >
          <span>Project Enquiry</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      )}

      {/* Full Responsive Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#021202] text-[#EFF1ED] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation directory"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-5 flex items-center justify-between border-b border-[#717744]/30">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-display text-lg font-bold tracking-tight text-[#EFF1ED]"
            >
              {COMPANY_INFO.name}
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#717744]/50 text-[#EFF1ED] hover:border-[#BCBD8B]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-8 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <p className="font-mono text-xs text-[#BCBD8B] mb-4">Navigation</p>
              <ul className="space-y-3">
                {DIRECTORY_LINKS.map((item) => (
                  <li key={item.to}>
                    <a
                      href={item.to}
                      onClick={(e) => handleLink(e, item.to)}
                      className={`block py-1 text-xl font-display font-semibold transition-colors ${
                        path === item.to ? 'text-[#BCBD8B]' : 'text-[#EFF1ED] hover:text-[#BCBD8B]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs text-[#BCBD8B] mb-4">Core Lifting Services</p>
              <ul className="space-y-2.5 border-b border-[#717744]/25 pb-6 mb-6">
                {SERVICES.map((svc) => (
                  <li key={svc.slug}>
                    <a
                      href={`/services/${svc.slug}`}
                      onClick={(e) => handleLink(e, `/services/${svc.slug}`)}
                      className="flex items-baseline gap-3 py-1 text-sm text-[#EFF1ED]/85 hover:text-[#BCBD8B]"
                    >
                      <span className="font-mono text-xs text-[#717744] tabular-nums">{svc.index}</span>
                      <span>{svc.title}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="/request-quote"
                  onClick={(e) => handleLink(e, '/request-quote')}
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7D0E08]"
                >
                  Request a Project Quote
                </a>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#717744] text-[#EFF1ED] text-sm font-medium hover:border-[#BCBD8B]"
                >
                  <Phone className="w-4 h-4 text-[#BCBD8B]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
