import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, Minus, Phone } from 'lucide-react';
import { useRouter, usePageMeta } from '../context/RouterContext';
import { SERVICES, WORKFLOW_STEPS, COMPANY_INFO, type ServiceItem } from '../data/siteData';
import { ServiceLineIcon, CraneRotationDial, LiftBlueprintDiagram } from '../components/IndustrialGraphics';
import { ResilientImage } from '../components/ResilientImage';
import { FinalEnquirySection } from '../components/FinalEnquirySection';

interface ServiceDetailPageProps {
  slug: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug }) => {
  const { navigate } = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const service: ServiceItem = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const relatedServices = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  usePageMeta(service.metaTitle, service.metaDescription);

  const renderHeroByVariant = () => {
    switch (service.layoutVariant) {
      case 'blueprint-spec':
        return (
          <section className="relative bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/35">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2 font-mono text-xs text-[#BCBD8B] hover:text-[#EFF1ED] mb-8"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Crane Rental Services</span>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-3 text-xs font-mono text-[#BCBD8B] mb-4">
                    <span className="tabular-nums">Service {service.index}</span>
                    <span aria-hidden="true">/</span>
                    <span>{service.title}</span>
                  </div>
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.04] tracking-tight text-[#EFF1ED]">
                    {service.heroHeadline}
                  </h1>
                </div>
                <div className="lg:col-span-4 flex flex-col gap-5">
                  <p className="text-sm sm:text-base leading-relaxed text-[#EFF1ED]/80">
                    {service.heroSubheadline}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/request-quote', { prefillService: service.title })}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-semibold self-start whitespace-nowrap"
                  >
                    <span>Request a Quote for This Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-8 aspect-[16/9] border border-[#717744]/40 overflow-hidden">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    loading="eager"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-4 bg-[#0A1D0A] border border-[#717744]/40 p-6 sm:p-7 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[#BCBD8B] mb-6">
                    <ServiceLineIcon iconKey={service.iconKey} className="w-8 h-8" />
                    <span className="font-mono text-xs text-[#717744]">Technical Brief</span>
                  </div>
                  <div className="space-y-4">
                    {service.projectRequirements.slice(0, 3).map((req) => (
                      <div key={req.label} className="border-t border-[#717744]/25 pt-3">
                        <p className="font-mono text-xs text-[#BCBD8B] mb-1">{req.label}</p>
                        <p className="text-xs leading-relaxed text-[#EFF1ED]/75">{req.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'asymmetric-gallery':
        return (
          <section className="relative bg-[#021202] text-[#EFF1ED] overflow-hidden border-b border-[#717744]/35">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2 font-mono text-xs text-[#BCBD8B] hover:text-[#EFF1ED] mb-8"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Crane Rental Services</span>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-6">
                  <div className="flex items-center gap-3 font-mono text-xs text-[#BCBD8B]">
                    <ServiceLineIcon iconKey={service.iconKey} className="w-6 h-6" />
                    <span className="tabular-nums">Service {service.index} · {service.shortTitle}</span>
                  </div>
                  <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.04] tracking-tight">
                    {service.heroHeadline}
                  </h1>
                  <p className="text-base leading-relaxed text-[#EFF1ED]/80">
                    {service.heroSubheadline}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate('/request-quote', { prefillService: service.title })}
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-semibold whitespace-nowrap"
                    >
                      <span>Request Project Quote</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#717744] hover:border-[#BCBD8B] text-[#EFF1ED] text-sm whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 text-[#BCBD8B]" />
                      <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-12 gap-4 items-end">
                  <div className="col-span-8 aspect-[4/3] border border-[#717744]/40 overflow-hidden">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      loading="eager"
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="col-span-4 aspect-[3/4] border border-[#717744]/40 overflow-hidden">
                    <ResilientImage
                      src={service.secondaryImage}
                      alt={`${service.title} supporting view`}
                      loading="eager"
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'process-led':
        return (
          <section className="relative bg-[#021202] text-[#EFF1ED] overflow-hidden border-b border-[#717744]/35">
            <div className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 w-[380px] h-[380px] opacity-25 pointer-events-none">
              <CraneRotationDial className="w-full h-full" />
            </div>
            <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2 font-mono text-xs text-[#BCBD8B] hover:text-[#EFF1ED] mb-8"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Crane Rental Services</span>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs text-[#BCBD8B] mb-4">
                    Service {service.index} · {service.title}
                  </p>
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.04] tracking-tight mb-6">
                    {service.heroHeadline}
                  </h1>
                  <p className="text-base sm:text-lg leading-relaxed text-[#EFF1ED]/80 max-w-2xl mb-8">
                    {service.heroSubheadline}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/request-quote', { prefillService: service.title })}
                    className="inline-flex items-center gap-2 px-7 py-4 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-semibold whitespace-nowrap"
                  >
                    <span>Plan This Lifting Activity</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/5] max-h-[500px] w-full border border-[#717744]/40 overflow-hidden">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      loading="eager"
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'editorial-split':
      default:
        return (
          <section className="relative bg-[#021202] text-[#EFF1ED] border-b border-[#717744]/35">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 py-14 lg:py-22 lg:pr-12 flex flex-col justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => navigate('/services')}
                      className="inline-flex items-center gap-2 font-mono text-xs text-[#BCBD8B] hover:text-[#EFF1ED] mb-8"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>All Crane Rental Services</span>
                    </button>

                    <div className="flex items-center gap-3 text-xs font-mono text-[#BCBD8B] mb-4">
                      <ServiceLineIcon iconKey={service.iconKey} className="w-5 h-5" />
                      <span className="tabular-nums">Service {service.index} · {service.title}</span>
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.04] tracking-tight mb-6">
                      {service.heroHeadline}
                    </h1>
                    <p className="text-base sm:text-lg leading-relaxed text-[#EFF1ED]/80 mb-8 max-w-xl">
                      {service.heroSubheadline}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => navigate('/request-quote', { prefillService: service.title })}
                      className="inline-flex items-center gap-2 px-7 py-4 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-semibold whitespace-nowrap"
                    >
                      <span>Get a Quote for This Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="inline-flex items-center gap-2 px-5 py-4 border border-[#717744] hover:border-[#BCBD8B] text-sm text-[#EFF1ED] whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 text-[#BCBD8B]" />
                      <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 lg:-mr-12 min-h-[360px] lg:min-h-[540px] border-t lg:border-t-0 lg:border-l border-[#717744]/35">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    loading="eager"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        );
    }
  };

  return (
    <>
      {renderHeroByVariant()}

      {/* Service Introduction & Typical Applications */}
      <section className="bg-[#EFF1ED] text-[#021202] py-20 lg:py-24 border-b border-[#717744]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-xs text-[#717744]">Service Overview</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#021202]">
                {service.title}
              </h2>
              <p className="text-base leading-relaxed text-[#021202]/85">{service.intro}</p>
              <p className="text-base leading-relaxed text-[#021202]/75">
                {service.secondaryDetail}
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#E3E6DE] border border-[#717744]/30 p-7 sm:p-9">
              <p className="font-mono text-xs text-[#717744] mb-4">Typical Lifting Applications</p>
              <ul className="divide-y divide-[#717744]/25">
                {service.typicalApplications.map((app, i) => (
                  <li key={app} className="py-4 first:pt-1 last:pb-1 flex items-start gap-4">
                    <span className="font-mono text-xs text-[#99120B] pt-0.5 tabular-nums">
                      0{i + 1}
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed text-[#021202]/90">
                      {app}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Project Requirements & Blueprint Planning */}
      <section className="bg-[#E3E6DE] text-[#021202] py-20 lg:py-24 border-b border-[#717744]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-[#717744] mb-3">Pre-Lift Information</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#021202] mb-6">
                Project Requirements We Review Together
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {service.projectRequirements.map((req, idx) => (
                  <div
                    key={req.label}
                    className="bg-[#EFF1ED] border border-[#717744]/30 p-5"
                  >
                    <p className="font-mono text-xs text-[#717744] mb-2 tabular-nums">
                      Check 0{idx + 1}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#021202] mb-1.5">
                      {req.label}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#021202]/75">
                      {req.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              {service.layoutVariant === 'process-led' ? (
                <div className="bg-[#021202] text-[#EFF1ED] p-7 sm:p-9 border border-[#717744]/35">
                  <p className="font-mono text-xs text-[#BCBD8B] mb-5">
                    Execution Sequence
                  </p>
                  <div className="space-y-4">
                    {WORKFLOW_STEPS.map((st) => (
                      <div
                        key={st.number}
                        className="flex items-start gap-4 border-t border-[#717744]/25 pt-4 first:border-t-0 first:pt-0"
                      >
                        <span className="font-mono text-xs text-[#BCBD8B] tabular-nums pt-0.5">
                          {st.number}
                        </span>
                        <div>
                          <p className="font-display text-sm font-bold text-[#EFF1ED]">
                            {st.title}
                          </p>
                          <p className="text-xs text-[#EFF1ED]/70 mt-0.5">{st.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="bg-[#EFF1ED] border border-[#717744]/35 p-6 blueprint-grid-light">
                  <p className="font-mono text-xs text-[#717744] mb-3">
                    Lift Geometry &amp; Site Clearance Reference
                  </p>
                  <LiftBlueprintDiagram activeStep={2} className="w-full h-auto" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Service-Specific FAQs & Related Services */}
      <section className="bg-[#EFF1ED] text-[#021202] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* FAQs */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#717744] mb-3">Service Questions</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#021202] mb-6">
              Common Questions About {service.shortTitle}
            </h2>
            <div className="divide-y divide-[#717744]/30 border-t border-b border-[#717744]/30">
              {service.faqs.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display text-base sm:text-lg font-bold text-[#021202]">
                        {item.q}
                      </span>
                      <span className="w-8 h-8 flex items-center justify-center border border-[#717744]/40 shrink-0">
                        {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {open && (
                      <p className="pb-5 pr-10 text-sm sm:text-base leading-relaxed text-[#021202]/80">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Related Services */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#717744] mb-3">Related Capabilities</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#021202] mb-6">
              Explore Connected Lifting Services
            </h2>
            <div className="space-y-4">
              {relatedServices.map((rel) => (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => navigate(`/services/${rel.slug}`)}
                  className="w-full text-left p-5 bg-[#E3E6DE]/80 hover:bg-[#021202] text-[#021202] hover:text-[#EFF1ED] border border-[#717744]/30 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs text-[#717744] group-hover:text-[#BCBD8B] tabular-nums">
                      Service {rel.index}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#99120B] group-hover:text-[#BCBD8B]" />
                  </div>
                  <p className="font-display text-lg font-bold mb-1">{rel.title}</p>
                  <p className="text-xs leading-relaxed opacity-75">{rel.summary}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalEnquirySection
        headline={`PLAN YOUR ${service.shortTitle.toUpperCase()} PROJECT.`}
        supportingText="Share your load details, site location, and target lifting dates with our team to discuss a suitable crane rental arrangement."
        prefillService={service.title}
      />
    </>
  );
};
