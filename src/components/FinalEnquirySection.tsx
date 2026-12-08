import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { MEDIA, COMPANY_INFO } from '../data/siteData';
import { LiftingCableGraphic } from './IndustrialGraphics';
import { ResilientImage } from './ResilientImage';

interface FinalEnquirySectionProps {
  headline?: string;
  supportingText?: string;
  prefillService?: string;
}

export const FinalEnquirySection: React.FC<FinalEnquirySectionProps> = ({
  headline = "LET'S PLAN YOUR NEXT LIFTING PROJECT.",
  supportingText = 'Tell us about your lifting requirements and connect with our team to discuss a suitable crane rental solution.',
  prefillService,
}) => {
  const { navigate } = useRouter();

  return (
    <section className="relative bg-[#021202] text-[#EFF1ED] overflow-hidden border-t border-[#717744]/30">
      {/* Background atmospheric dusk crane photo with deep forest scrim */}
      <div className="absolute inset-0">
        <ResilientImage
          src={MEDIA.duskCta}
          alt="Heavy mobile crane illuminated on an active industrial project site at dusk"
          containerClassName="w-full h-full"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#021202] via-[#021202]/88 to-[#021202]/55" />
        <div className="absolute inset-0 blueprint-grid-dark opacity-45" />
      </div>

      {/* Subtle animated vertical hoisting cable graphic */}
      <div className="hidden lg:block absolute top-0 right-20 xl:right-32 w-20 opacity-85 pointer-events-none animate-cable-subtle">
        <LiftingCableGraphic className="w-full h-auto" />
      </div>

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#BCBD8B] tracking-wide mb-5">
            Project Consultation · Crane Hire &amp; Heavy Lifting
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.04] tracking-tight text-[#EFF1ED] mb-6">
            {headline}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#EFF1ED]/80 max-w-xl mb-10">
            {supportingText}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/request-quote', { prefillService })}
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2.5 px-7 py-4 border border-[#717744] hover:border-[#BCBD8B] bg-[#021202]/60 text-[#EFF1ED] text-sm font-medium transition-colors whitespace-nowrap"
            >
              <span>Contact Our Team</span>
            </button>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm text-[#BCBD8B] hover:text-[#EFF1ED] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
