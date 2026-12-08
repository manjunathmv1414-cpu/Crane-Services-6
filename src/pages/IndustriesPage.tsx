import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { useRouter, usePageMeta } from '../context/RouterContext';
import { INDUSTRIES, SERVICES } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { FinalEnquirySection } from '../components/FinalEnquirySection';

export const IndustriesPage: React.FC = () => {
  const { navigate } = useRouter();

  usePageMeta(
    'Industries We Serve | Kestrel Crane & Lift',
    'Crane rental and heavy lifting support across construction, civil infrastructure, industrial manufacturing, warehousing, commercial developments, and machinery installation.'
  );

  return (
    <>
      <section className="bg-[#021202] text-[#EFF1ED] py-16 lg:py-24 border-b border-[#717744]/35">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">Industries &amp; Project Environments</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.03] tracking-tight max-w-4xl mb-6">
            SUPPORTING THE INDUSTRIES THAT BUILD TOMORROW.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#EFF1ED]/80 max-w-2xl">
            Each industry operates under different spatial constraints, scheduling pressures, and site safety protocols. Explore how our crane rental capabilities adapt across six demanding project environments.
          </p>
        </div>
      </section>

      <section className="bg-[#EFF1ED] text-[#021202] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
          {INDUSTRIES.map((industry, idx) => {
            const reverse = idx % 2 === 1;
            const relatedServices = SERVICES.filter((s) =>
              industry.relatedServiceSlugs.includes(s.slug)
            );
            return (
              <article
                key={industry.id}
                id={industry.id}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch border-b border-[#717744]/25 pb-20 last:border-b-0 last:pb-0"
              >
                <div
                  className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="h-full min-h-[320px] sm:min-h-[420px] border border-[#717744]/30 overflow-hidden">
                    <ResilientImage
                      src={industry.image}
                      alt={industry.imageAlt}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 flex flex-col justify-between ${
                    reverse ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <div>
                    <p className="font-mono text-xs text-[#717744] mb-3 tabular-nums">
                      Sector {industry.index} / 06
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#021202] mb-4">
                      {industry.name}
                    </h2>
                    <p className="text-base leading-relaxed text-[#021202]/80 mb-7">
                      {industry.intro}
                    </p>

                    <p className="font-mono text-xs text-[#717744] mb-3">
                      Key Lifting Applications
                    </p>
                    <ul className="space-y-2.5 mb-8">
                      {industry.applications.map((app) => (
                        <li key={app} className="flex items-start gap-3 text-sm text-[#021202]/90">
                          <span className="font-mono text-xs text-[#99120B] mt-0.5">+</span>
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-[#717744]/25 space-y-4">
                    <div className="flex flex-wrap gap-3">
                      {relatedServices.map((svc) => (
                        <button
                          key={svc.slug}
                          type="button"
                          onClick={() => navigate(`/services/${svc.slug}`)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#E3E6DE] hover:bg-[#021202] text-[#021202] hover:text-[#EFF1ED] text-xs font-semibold transition-colors border border-[#717744]/30"
                        >
                          <span>{svc.shortTitle}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/request-quote')}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#99120B] hover:text-[#021202] transition-colors"
                    >
                      <span>Discuss a project in this sector</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <FinalEnquirySection />
    </>
  );
};
