import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useRouter, usePageMeta } from '../context/RouterContext';
import { SERVICES, MEDIA } from '../data/siteData';
import { ServiceLineIcon } from '../components/IndustrialGraphics';
import { ResilientImage } from '../components/ResilientImage';
import { FinalEnquirySection } from '../components/FinalEnquirySection';

interface ServicesOverviewPageProps {
  mode?: 'services' | 'rental-solutions';
}

export const ServicesOverviewPage: React.FC<ServicesOverviewPageProps> = ({
  mode = 'services',
}) => {
  const { navigate } = useRouter();
  const isRentalSolutions = mode === 'rental-solutions';

  usePageMeta(
    isRentalSolutions
      ? 'Crane Rental Solutions | Kestrel Crane & Lift'
      : 'Our Lifting Services | Kestrel Crane & Lift',
    'Explore all eight core crane rental and heavy lifting services for construction materials, industrial machinery, structural erection, warehouses, and civil infrastructure.'
  );

  const rentalArrangements = [
    {
      code: '01',
      title: 'Single-Lift & Short-Term Crane Hire',
      desc: 'Ideal for truck offloading, rooftop HVAC replacements, single machinery transfers, and scheduled one-day commercial lifts.',
      bestFor: 'Transport offloads, generator pads & targeted commercial placements',
    },
    {
      code: '02',
      title: 'Multi-Phase Project Crane Rental',
      desc: 'Structured crane scheduling aligned with structural steel erection, precast panel deliveries, and evolving jobsite milestones.',
      bestFor: 'General contractors, developers & structural fabricators',
    },
    {
      code: '03',
      title: 'Industrial Shutdown & Plant Support',
      desc: 'Coordinated lifting arrangements for factory retooling, machinery relocation, and off-shift warehouse handling windows.',
      bestFor: 'Manufacturing plants, OEM installers & logistics hubs',
    },
  ];

  return (
    <>
      {/* Editorial Header */}
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/35">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#BCBD8B] mb-4">
                {isRentalSolutions
                  ? 'Crane Rental Solutions · Flexible Hire Arrangements'
                  : 'Our Services · 08 Core Lifting Capabilities'}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold leading-[1.02] tracking-tight">
                {isRentalSolutions
                  ? 'CRANE RENTAL ARRANGEMENTS STRUCTURED AROUND YOUR SITE.'
                  : 'COMPLETE HEAVY LIFTING & CRANE RENTAL SERVICES.'}
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-6">
              <p className="text-base leading-relaxed text-[#EFF1ED]/80">
                {isRentalSolutions
                  ? 'Whether your project calls for a punctual half-day mobile crane offload or multi-week lifting coordination across a civil corridor, our rental arrangements match real site schedules.'
                  : 'Every lifting requirement carries its own geometry, clearance, and site rhythm. Select any of our eight core services below to examine typical applications and pre-lift requirements.'}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/request-quote')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-semibold whitespace-nowrap"
                >
                  <span>Request a Project Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate(isRentalSolutions ? '/services' : '/crane-rental-solutions')
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#717744] hover:border-[#BCBD8B] text-[#EFF1ED] text-sm font-medium whitespace-nowrap"
                >
                  <span>
                    {isRentalSolutions ? 'View 8 Core Services' : 'Rental Arrangements'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crane Rental Solutions Model Strip */}
      <section className="bg-[#E3E6DE] text-[#021202] py-16 lg:py-20 border-b border-[#717744]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#717744] mb-2">Rental Formats</p>
              <h2 className="font-display text-3xl font-extrabold text-[#021202]">
                Flexible Support From Single Offloads to Multi-Phase Works
              </h2>
            </div>
            <div className="lg:col-span-7 aspect-[21/7] border border-[#717744]/30 overflow-hidden">
              <ResilientImage
                src={isRentalSolutions ? MEDIA.equipmentLoading : MEDIA.constructionLift}
                alt="Crane rental operations supporting industrial and construction projects"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rentalArrangements.map((arr) => (
              <div
                key={arr.code}
                className="bg-[#EFF1ED] border border-[#717744]/30 p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-[#99120B] block mb-4 tabular-nums">
                    Format {arr.code}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#021202] mb-3">
                    {arr.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#021202]/75 mb-5">{arr.desc}</p>
                </div>
                <p className="font-mono text-[11px] text-[#717744] pt-4 border-t border-[#717744]/20">
                  {arr.bestFor}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Editorial Showcase of All 8 Services */}
      <section className="bg-[#EFF1ED] text-[#021202] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-14">
            <p className="font-mono text-xs text-[#717744] mb-2">Dedicated Service Directory</p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#021202]">
              Eight Specialised Heavy Lifting Services
            </h2>
          </div>

          <div className="divide-y divide-[#717744]/30 border-t border-b border-[#717744]/30">
            {SERVICES.map((svc, idx) => (
              <article
                key={svc.slug}
                className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div
                  className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div
                    onClick={() => navigate(`/services/${svc.slug}`)}
                    className="cursor-pointer aspect-[16/10] overflow-hidden border border-[#717744]/30 group"
                  >
                    <ResilientImage
                      src={svc.image}
                      alt={svc.imageAlt}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    idx % 2 === 1 ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                  }`}
                >
                  <div className="flex items-center gap-3 text-[#717744] mb-3">
                    <span className="font-mono text-xs tabular-nums">{svc.index}</span>
                    <ServiceLineIcon iconKey={svc.iconKey} className="w-5 h-5 text-[#021202]" />
                    <span className="font-mono text-xs">{svc.shortTitle}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#021202] mb-3">
                    {svc.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[#021202]/80 mb-5 max-w-2xl">
                    {svc.intro}
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => navigate(`/services/${svc.slug}`)}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#021202] hover:bg-[#99120B] text-[#EFF1ED] text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Explore Service Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/request-quote', { prefillService: svc.title })}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#021202] hover:text-[#99120B] border-b border-[#717744] pb-0.5 whitespace-nowrap"
                    >
                      <span>Request a Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalEnquirySection />
    </>
  );
};
