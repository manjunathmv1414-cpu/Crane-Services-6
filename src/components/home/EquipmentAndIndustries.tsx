import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight, Crosshair } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { EQUIPMENT_CATEGORIES, INDUSTRIES, SERVICES } from '../../data/siteData';
import { EquipmentSilhouette } from '../IndustrialGraphics';
import { ResilientImage } from '../ResilientImage';

export const EquipmentAndIndustries: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedEquipmentIdx, setSelectedEquipmentIdx] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string>(
    EQUIPMENT_CATEGORIES[0].hotspots[0].id
  );
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);

  const currentEquipment = EQUIPMENT_CATEGORIES[selectedEquipmentIdx];
  const currentHotspot =
    currentEquipment.hotspots.find((h) => h.id === activeHotspotId) ||
    currentEquipment.hotspots[0];

  const handleSelectEquipment = (idx: number) => {
    setSelectedEquipmentIdx(idx);
    setActiveHotspotId(EQUIPMENT_CATEGORIES[idx].hotspots[0].id);
  };

  return (
    <>
      {/* SECTION 4 – EQUIPMENT AND CRANE CAPABILITIES */}
      <section className="bg-[#021202] text-[#EFF1ED] py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none" />

        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#BCBD8B] mb-3">
                03 · Equipment &amp; Crane Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.06] tracking-tight text-[#EFF1ED]">
                CAPABLE EQUIPMENT FOR DEMANDING PROJECTS.
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4">
              <p className="text-sm leading-relaxed text-[#EFF1ED]/75 lg:text-right max-w-md">
                Explore our equipment categories and inspect key operational zones. Final crane capacity and boom configuration are confirmed against your project load and site details.
              </p>
              <button
                type="button"
                onClick={() => navigate('/equipment')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#BCBD8B] hover:text-[#EFF1ED] border-b border-[#717744] pb-1 whitespace-nowrap"
              >
                <span>Open Full Equipment Overview</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Equipment Category Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Crane and Equipment Categories"
            className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-[#717744]/30"
          >
            {EQUIPMENT_CATEGORIES.map((cat, idx) => {
              const active = idx === selectedEquipmentIdx;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectEquipment(idx)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-[#EFF1ED] text-[#021202] border-[#EFF1ED] font-semibold'
                      : 'bg-[#0A1D0A] text-[#EFF1ED]/80 border-[#717744]/35 hover:border-[#BCBD8B] hover:text-[#EFF1ED]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Interactive Photographic Hotspot Workbench + Specification Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Interactive Photograph with Clickable Engineering Hotspots */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative aspect-[16/10] border border-[#717744]/40 bg-[#0A1D0A] overflow-hidden">
                <ResilientImage
                  key={currentEquipment.id}
                  src={currentEquipment.image}
                  alt={currentEquipment.imageAlt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021202]/70 via-transparent to-[#021202]/25 pointer-events-none" />

                {/* Measurement scale line top */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-[#BCBD8B] pointer-events-none">
                  <span>Interactive Inspection · Select markers</span>
                  <span className="tabular-nums">CAT 0{selectedEquipmentIdx + 1} / 06</span>
                </div>

                {/* Clickable Image Hotspots */}
                {currentEquipment.hotspots.map((spot, sIdx) => {
                  const isSpotActive = spot.id === currentHotspot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      aria-label={`Inspect ${spot.label}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center transition-transform duration-150 ${
                        isSpotActive
                          ? 'bg-[#99120B] text-[#EFF1ED] scale-110 ring-4 ring-[#99120B]/35'
                          : 'bg-[#021202]/90 text-[#BCBD8B] border border-[#BCBD8B] hover:scale-105'
                      }`}
                    >
                      <span className="font-mono text-xs font-semibold tabular-nums">
                        {sIdx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Hotspot Technical Callout Bar */}
              <div className="bg-[#0A1D0A] border-x border-b border-[#717744]/40 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <Crosshair className="w-5 h-5 text-[#99120B] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-xs text-[#BCBD8B] mb-1">
                      Inspection Point · {currentHotspot.label}
                    </p>
                    <p className="text-sm text-[#EFF1ED]/85 leading-relaxed">
                      {currentHotspot.note}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {currentEquipment.hotspots.map((spot, sIdx) => (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      className={`px-2.5 py-1.5 font-mono text-xs border transition-colors ${
                        spot.id === currentHotspot.id
                          ? 'border-[#99120B] bg-[#99120B] text-[#EFF1ED]'
                          : 'border-[#717744]/40 text-[#BCBD8B] hover:border-[#BCBD8B]'
                      }`}
                    >
                      0{sIdx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Technical Elevation Silhouette & Editable Specification Sheet */}
            <div className="lg:col-span-5 bg-[#0A1D0A] border border-[#717744]/40 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#717744]/30">
                  <div>
                    <p className="font-mono text-xs text-[#BCBD8B] mb-1">Equipment Category</p>
                    <h3 className="font-display text-2xl font-bold text-[#EFF1ED]">
                      {currentEquipment.name}
                    </h3>
                  </div>
                  <div className="w-28 sm:w-32 shrink-0">
                    <EquipmentSilhouette type={currentEquipment.silhouetteKey} className="w-full h-auto" />
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#EFF1ED]/80 mb-6">
                  {currentEquipment.summary}
                </p>

                {/* Specification Table with Tabular Alignment */}
                <div className="space-y-3.5 mb-7">
                  {currentEquipment.specs.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-12 gap-3 pb-3 border-b border-[#717744]/20 text-xs"
                    >
                      <span className="col-span-4 font-mono text-[#BCBD8B]">{row.label}</span>
                      <span className="col-span-8 text-[#EFF1ED]/90">{row.value}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-[#021202] border border-[#717744]/30 p-4 mb-6">
                  <p className="font-mono text-[11px] text-[#717744] mb-1">Typical Deployment</p>
                  <p className="text-xs leading-relaxed text-[#EFF1ED]/80">
                    {currentEquipment.idealFor}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    navigate('/request-quote', { prefillService: currentEquipment.name })
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Enquire About This Equipment</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <span className="font-mono text-[11px] text-[#717744]">
                  Specs confirmed per project review
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 – INDUSTRIES AND PROJECT ENVIRONMENTS (Editorial Horizontal Storytelling) */}
      <section className="bg-[#EFF1ED] text-[#021202] py-20 lg:py-28 border-b border-[#717744]/20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#717744] mb-3">
                04 · Industries &amp; Project Environments
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.06] tracking-tight text-[#021202]">
                SUPPORTING THE INDUSTRIES THAT BUILD TOMORROW.
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end">
              <button
                type="button"
                onClick={() => navigate('/industries')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#021202] hover:text-[#99120B] border-b border-[#021202]/40 hover:border-[#99120B] pb-1 whitespace-nowrap"
              >
                <span>Explore All 6 Industry Environments</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Chapter Switcher Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-[#717744]/25">
            {INDUSTRIES.map((ind, idx) => {
              const active = idx === activeIndustryIdx;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setActiveIndustryIdx(idx)}
                  className={`inline-flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-[#021202] text-[#EFF1ED] border-[#021202] font-semibold'
                      : 'bg-transparent text-[#021202]/75 border-[#717744]/30 hover:border-[#021202] hover:text-[#021202]'
                  }`}
                >
                  <span className={`font-mono text-xs tabular-nums ${active ? 'text-[#BCBD8B]' : 'text-[#717744]'}`}>
                    {ind.index}
                  </span>
                  <span>{ind.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Horizontal Storytelling Feature Panel (Alternating Proportion) */}
          {(() => {
            const activeIndustry = INDUSTRIES[activeIndustryIdx];
            const reverse = activeIndustryIdx % 2 === 1;
            const relatedServices = SERVICES.filter((s) =>
              activeIndustry.relatedServiceSlugs.includes(s.slug)
            );
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div
                  className={`lg:col-span-7 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="relative h-full min-h-[340px] sm:min-h-[440px] overflow-hidden border border-[#717744]/30">
                    <ResilientImage
                      key={activeIndustry.id}
                      src={activeIndustry.image}
                      alt={activeIndustry.imageAlt}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-5 left-5 bg-[#021202]/90 text-[#EFF1ED] px-4 py-2 font-mono text-xs">
                      Sector {activeIndustry.index} / 06 · {activeIndustry.name}
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 flex flex-col justify-between bg-[#E3E6DE]/75 border border-[#717744]/25 p-7 sm:p-10 ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <p className="font-mono text-xs text-[#717744] mb-3 tabular-nums">
                      Environment {activeIndustry.index}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#021202] mb-4">
                      {activeIndustry.name}
                    </h3>
                    <p className="text-base leading-relaxed text-[#021202]/80 mb-7">
                      {activeIndustry.intro}
                    </p>

                    <p className="font-mono text-xs text-[#717744] mb-3">
                      Relevant Lifting Applications
                    </p>
                    <ul className="space-y-2.5 mb-8">
                      {activeIndustry.applications.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-[#021202]/90"
                        >
                          <span className="font-mono text-xs text-[#99120B] mt-0.5">+</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-[#717744]/25">
                    <p className="font-mono text-xs text-[#717744] mb-3">Related Services</p>
                    <div className="flex flex-col gap-2">
                      {relatedServices.map((svc) => (
                        <button
                          key={svc.slug}
                          type="button"
                          onClick={() => navigate(`/services/${svc.slug}`)}
                          className="flex items-center justify-between py-2 px-3 bg-[#EFF1ED] hover:bg-[#021202] text-[#021202] hover:text-[#EFF1ED] text-xs font-semibold transition-colors border border-[#717744]/25"
                        >
                          <span>{svc.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>
    </>
  );
};
