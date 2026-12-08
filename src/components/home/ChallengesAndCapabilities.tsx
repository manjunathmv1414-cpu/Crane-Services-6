import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { PROJECT_CHALLENGES, SERVICES } from '../../data/siteData';
import { ServiceLineIcon } from '../IndustrialGraphics';
import { ResilientImage } from '../ResilientImage';

export const ChallengesAndCapabilities: React.FC = () => {
  const { navigate } = useRouter();
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const featuredService = SERVICES[activeServiceIdx];

  return (
    <>
      {/* SECTION 2 – PROJECT CHALLENGES WE HELP SOLVE */}
      <section className="bg-[#EFF1ED] text-[#021202] py-20 lg:py-28 border-b border-[#717744]/20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Editorial Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#717744] mb-3">
                01 · Project Challenges We Help Solve
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.06] tracking-tight text-[#021202]">
                WHEN THE LOAD IS HEAVY, THE RIGHT SUPPORT MATTERS.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-base leading-relaxed text-[#021202]/75 max-w-lg">
                Every demanding site presents distinct access, reach, and weight challenges. Identify your project requirement below to explore how our lifting solutions match real jobsite realities.
              </p>
            </div>
          </div>

          {/* Staggered Asymmetric Image-Led Editorial Composition (5 Challenges) */}
          <div className="space-y-10">
            {/* Row 1: Wide feature + vertical-ish industrial offset */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Challenge 01 */}
              <article
                onClick={() => navigate(`/services/${PROJECT_CHALLENGES[0].targetSlug}`)}
                className="lg:col-span-7 group cursor-pointer bg-[#E3E6DE]/60 border border-[#717744]/20 flex flex-col justify-between transition-colors hover:border-[#717744]/60"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ResilientImage
                    src={PROJECT_CHALLENGES[0].image}
                    alt={PROJECT_CHALLENGES[0].imageAlt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021202]/65 via-transparent to-transparent" />
                  <span className="absolute top-5 left-5 font-mono text-xs text-[#EFF1ED] bg-[#021202]/85 px-3 py-1 tabular-nums">
                    Requirement {PROJECT_CHALLENGES[0].index}
                  </span>
                </div>
                <div className="p-7 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                  <div className="sm:col-span-7">
                    <h3 className="font-display text-2xl font-bold text-[#021202] mb-2.5 group-hover:text-[#99120B] transition-colors">
                      {PROJECT_CHALLENGES[0].title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#021202]/75">
                      {PROJECT_CHALLENGES[0].problem}
                    </p>
                  </div>
                  <div className="sm:col-span-5 sm:border-l sm:border-[#717744]/25 sm:pl-6">
                    <p className="font-mono text-[11px] text-[#717744] mb-1.5">Operational Support</p>
                    <p className="text-sm leading-relaxed text-[#021202]/85 mb-4">
                      {PROJECT_CHALLENGES[0].solution}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#99120B]">
                      <span>Explore service details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>

              {/* Challenge 02 */}
              <article
                onClick={() => navigate(`/services/${PROJECT_CHALLENGES[1].targetSlug}`)}
                className="lg:col-span-5 group cursor-pointer bg-[#021202] text-[#EFF1ED] flex flex-col justify-between border border-[#717744]/30"
              >
                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between font-mono text-xs text-[#BCBD8B] mb-5">
                    <span>Requirement {PROJECT_CHALLENGES[1].index}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#BCBD8B] group-hover:text-[#99120B] transition-colors" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#EFF1ED] mb-3">
                    {PROJECT_CHALLENGES[1].title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#EFF1ED]/75 mb-4">
                    {PROJECT_CHALLENGES[1].problem}
                  </p>
                  <p className="text-sm leading-relaxed text-[#BCBD8B]">
                    {PROJECT_CHALLENGES[1].solution}
                  </p>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden border-t border-[#717744]/30">
                  <ResilientImage
                    src={PROJECT_CHALLENGES[1].image}
                    alt={PROJECT_CHALLENGES[1].imageAlt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </article>
            </div>

            {/* Row 2: 3 Asymmetric Proportions (4 / 3 / 5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Challenge 03 */}
              <article
                onClick={() => navigate(`/services/${PROJECT_CHALLENGES[2].targetSlug}`)}
                className="lg:col-span-4 group cursor-pointer bg-[#EFF1ED] border border-[#717744]/25 flex flex-col justify-between hover:border-[#717744]/70 transition-colors"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={PROJECT_CHALLENGES[2].image}
                    alt={PROJECT_CHALLENGES[2].imageAlt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#717744] mb-2">
                      Requirement {PROJECT_CHALLENGES[2].index}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#021202] mb-2.5 group-hover:text-[#99120B] transition-colors">
                      {PROJECT_CHALLENGES[2].title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#021202]/75 mb-3">
                      {PROJECT_CHALLENGES[2].problem}
                    </p>
                    <p className="text-sm leading-relaxed text-[#021202]/90">
                      {PROJECT_CHALLENGES[2].solution}
                    </p>
                  </div>
                  <div className="pt-5 mt-5 border-t border-[#717744]/20 flex items-center justify-between text-xs font-semibold text-[#021202]">
                    <span>Loading &amp; Unloading Support</span>
                    <ArrowUpRight className="w-4 h-4 text-[#99120B]" />
                  </div>
                </div>
              </article>

              {/* Challenge 04 (Vertical architectural tower portrait) */}
              <article
                onClick={() => navigate(`/services/${PROJECT_CHALLENGES[3].targetSlug}`)}
                className="lg:col-span-3 group cursor-pointer relative overflow-hidden min-h-[380px] flex flex-col justify-end border border-[#717744]/25"
              >
                <ResilientImage
                  src={PROJECT_CHALLENGES[3].image}
                  alt={PROJECT_CHALLENGES[3].imageAlt}
                  containerClassName="absolute inset-0 w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021202] via-[#021202]/60 to-transparent" />
                <div className="relative p-6 text-[#EFF1ED]">
                  <p className="font-mono text-xs text-[#BCBD8B] mb-2">
                    Requirement {PROJECT_CHALLENGES[3].index}
                  </p>
                  <h3 className="font-display text-xl font-bold mb-2">
                    {PROJECT_CHALLENGES[3].title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#EFF1ED]/85 mb-4">
                    {PROJECT_CHALLENGES[3].solution}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BCBD8B] group-hover:text-[#EFF1ED]">
                    <span>View structural support</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>

              {/* Challenge 05 (Wide civil corridor editorial card with overlapping caption bar) */}
              <article
                onClick={() => navigate(`/services/${PROJECT_CHALLENGES[4].targetSlug}`)}
                className="lg:col-span-5 group cursor-pointer bg-[#BCBD8B]/25 border border-[#717744]/30 flex flex-col justify-between hover:border-[#717744] transition-colors"
              >
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between font-mono text-xs text-[#717744] mb-3">
                    <span>Requirement {PROJECT_CHALLENGES[4].index}</span>
                    <span>Civil &amp; Public Works</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#021202] mb-2.5 group-hover:text-[#99120B] transition-colors">
                    {PROJECT_CHALLENGES[4].title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#021202]/80">
                    {PROJECT_CHALLENGES[4].problem} {PROJECT_CHALLENGES[4].solution}
                  </p>
                </div>
                <div className="relative aspect-[16/9] overflow-hidden border-t border-[#717744]/25">
                  <ResilientImage
                    src={PROJECT_CHALLENGES[4].image}
                    alt={PROJECT_CHALLENGES[4].imageAlt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-4 right-4 bg-[#021202]/90 text-[#EFF1ED] px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5">
                    <span>Infrastructure Lifting</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#BCBD8B]" />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 – OUR CORE LIFTING CAPABILITIES (Interactive Asymmetric Discovery) */}
      <section
        id="core-capabilities"
        className="bg-[#E3E6DE] text-[#021202] py-20 lg:py-28 border-b border-[#717744]/25"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#717744] mb-3">
                02 · Core Lifting Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.06] tracking-tight text-[#021202]">
                ONE PARTNER. MULTIPLE LIFTING SOLUTIONS.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#021202] hover:text-[#99120B] transition-colors self-start lg:self-end whitespace-nowrap pb-1 border-b border-[#021202]/40 hover:border-[#99120B]"
            >
              <span>View All Crane Rental Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Featured Service Preview Stage */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="bg-[#021202] text-[#EFF1ED] border border-[#717744]/40">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    key={featuredService.slug}
                    src={featuredService.image}
                    alt={featuredService.imageAlt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover transition-opacity duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021202] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-[#BCBD8B]">
                    <span className="tabular-nums">Capability {featuredService.index} / 08</span>
                    <span>Dedicated Service Page</span>
                  </div>
                </div>

                <div className="p-7 sm:p-8">
                  <div className="flex items-center gap-3.5 text-[#BCBD8B] mb-4">
                    <ServiceLineIcon iconKey={featuredService.iconKey} className="w-7 h-7" />
                    <span className="font-mono text-xs text-[#BCBD8B]">{featuredService.shortTitle}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#EFF1ED] mb-3">
                    {featuredService.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#EFF1ED]/80 mb-5">
                    {featuredService.intro}
                  </p>
                  <ul className="space-y-2 border-t border-[#717744]/30 pt-4 mb-6 text-xs text-[#EFF1ED]/75">
                    {featuredService.typicalApplications.slice(0, 2).map((app) => (
                      <li key={app} className="flex items-start gap-2.5">
                        <span className="text-[#BCBD8B] mt-0.5">—</span>
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigate(`/services/${featuredService.slug}`)}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Open Service Page</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/request-quote', { prefillService: featuredService.title })
                      }
                      className="inline-flex items-center gap-2 px-4 py-3 border border-[#717744] hover:border-[#BCBD8B] text-[#EFF1ED] text-xs font-medium transition-colors whitespace-nowrap"
                    >
                      <span>Enquire About This Lift</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Asymmetrical Interactive Service Index (All 8 Services) */}
            <div className="lg:col-span-7 divide-y divide-[#717744]/30 border-t border-b border-[#717744]/30">
              {SERVICES.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <div
                    key={service.slug}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onFocus={() => setActiveServiceIdx(idx)}
                    className={`group transition-colors duration-150 ${
                      isActive ? 'bg-[#EFF1ED]' : 'bg-transparent hover:bg-[#EFF1ED]/60'
                    }`}
                  >
                    <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveServiceIdx(idx)}
                        className="flex items-start gap-4 sm:gap-5 text-left flex-1"
                      >
                        <span
                          className={`font-mono text-xs pt-1 tabular-nums transition-colors ${
                            isActive ? 'text-[#99120B] font-medium' : 'text-[#717744]'
                          }`}
                        >
                          {service.index}
                        </span>
                        <span
                          className={`p-2 border transition-colors shrink-0 ${
                            isActive
                              ? 'border-[#021202] bg-[#021202] text-[#BCBD8B]'
                              : 'border-[#717744]/35 text-[#021202] group-hover:border-[#021202]'
                          }`}
                        >
                          <ServiceLineIcon iconKey={service.iconKey} className="w-5 h-5" />
                        </span>
                        <div>
                          <h3 className="font-display text-lg sm:text-xl font-bold text-[#021202] mb-1">
                            {service.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-[#021202]/75 max-w-xl">
                            {service.summary}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate(`/services/${service.slug}`)}
                        aria-label={`View details for ${service.title}`}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 shrink-0 self-start sm:self-center transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-[#021202] text-[#EFF1ED] hover:bg-[#99120B]'
                            : 'text-[#021202]/80 hover:text-[#99120B]'
                        }`}
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
