import React from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { MEDIA, COMPANY_INFO } from '../../data/siteData';
import { CraneRotationDial, LiftingCableGraphic } from '../IndustrialGraphics';
import { ResilientImage } from '../ResilientImage';

export const HeroSection: React.FC = () => {
  const { navigate } = useRouter();

  const scrollToCapabilities = () => {
    const el = document.getElementById('core-capabilities');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/services');
    }
  };

  return (
    <section className="relative bg-[#021202] text-[#EFF1ED] overflow-hidden">
      {/* Subtle architectural drafting grid */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-70 pointer-events-none" />

      {/* Large circular rotation graphic inspired by crane slewing geometry */}
      <div className="hidden md:block absolute -right-28 lg:right-[36%] top-1/2 -translate-y-1/2 w-[460px] h-[460px] lg:w-[540px] lg:h-[540px] opacity-40 pointer-events-none">
        <CraneRotationDial className="w-full h-full animate-crane-dial" />
      </div>

      {/* Subtle lifting cable technical illustration along the left gutter */}
      <div className="hidden xl:block absolute top-0 left-6 w-14 opacity-55 pointer-events-none animate-cable-subtle">
        <LiftingCableGraphic className="w-full h-auto" />
      </div>

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[640px] lg:min-h-[760px]">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-between py-14 sm:py-20 lg:py-24 lg:pr-12 z-10">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#BCBD8B] mb-8">
                <span>Crane Rental &amp; Heavy Lifting</span>
                <span aria-hidden="true" className="text-[#717744]">/</span>
                <span className="text-[#EFF1ED]/70">{COMPANY_INFO.serviceRegion}</span>
              </div>

              <h1 className="font-display text-[42px] sm:text-[56px] xl:text-[68px] font-extrabold leading-[0.98] tracking-[-0.025em] text-[#EFF1ED] mb-7">
                HEAVY LIFTING.{' '}
                <span className="block mt-1 text-[#BCBD8B]">
                  PRECISE{' '}
                  <span className="relative inline-block text-[#EFF1ED]">
                    EXECUTION
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-1 h-[4px] bg-[#99120B]"
                    />
                  </span>
                  .
                </span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#EFF1ED]/80 max-w-xl mb-10">
                Professional crane rental and heavy lifting solutions for construction, industrial, infrastructure and equipment handling projects.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/request-quote')}
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-semibold transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Get a Project Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={scrollToCapabilities}
                  className="inline-flex items-center gap-2.5 px-7 py-4 border border-[#717744] hover:border-[#BCBD8B] text-[#EFF1ED] hover:text-[#BCBD8B] text-sm font-medium transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Discover Our Capabilities</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Grounded operational scope rail (no fabricated stats) */}
            <div className="mt-14 pt-8 border-t border-[#717744]/35 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-mono text-xs text-[#BCBD8B] mb-1">01 · Sectors</p>
                <p className="text-sm text-[#EFF1ED]/85">Construction, Industrial &amp; Civil</p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#BCBD8B] mb-1">02 · Equipment</p>
                <p className="text-sm text-[#EFF1ED]/85">Mobile, Crawler &amp; Site Cranes</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-xs text-[#BCBD8B] mb-1">03 · Direct Desk</p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-sm text-[#EFF1ED] hover:text-[#BCBD8B] transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right Split-Screen Photographic Composition with Diagonal Structural Framing */}
          <div className="lg:col-span-6 xl:col-span-6 relative pb-12 lg:pb-0 flex items-stretch">
            <div className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-full lg:-mr-12 overflow-hidden border-t lg:border-t-0 lg:border-l border-[#717744]/35">
              <ResilientImage
                src={MEDIA.heroCrane}
                alt="Dramatic close-up of a heavy mobile crane telescopic boom and steel hook block angled diagonally against dusk sky"
                loading="eager"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover object-center scale-[1.03]"
              />
              {/* Measured contrast scrim & diagonal architectural linework */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#021202]/75 via-transparent to-[#021202]/25 pointer-events-none" />

              {/* Subtle technical measurement frame overlay */}
              <svg
                viewBox="0 0 600 600"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
                preserveAspectRatio="none"
              >
                <line x1="0" y1="540" x2="540" y2="0" stroke="#BCBD8B" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="6 6" />
                <line x1="48" y1="48" x2="48" y2="552" stroke="#EFF1ED" strokeOpacity="0.14" strokeWidth="1" />
                <line x1="48" y1="552" x2="552" y2="552" stroke="#EFF1ED" strokeOpacity="0.14" strokeWidth="1" />
              </svg>

              {/* Quiet editorial image caption anchored bottom-left */}
              <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:max-w-sm bg-[#021202]/90 border border-[#717744]/40 px-5 py-4 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-4 text-[11px] font-mono text-[#BCBD8B] mb-1.5">
                  <span>Boom Elevation · Heavy Hook Assembly</span>
                  <span className="text-[#99120B] font-medium">360°</span>
                </div>
                <p className="text-xs leading-relaxed text-[#EFF1ED]/85">
                  Structured lift planning, clear site coordination, and capable crane configurations aligned to project requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
