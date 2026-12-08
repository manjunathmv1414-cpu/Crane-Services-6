import React, { useState } from 'react';
import { ArrowRight, Crosshair } from 'lucide-react';
import { useRouter, usePageMeta } from '../context/RouterContext';
import { EQUIPMENT_CATEGORIES } from '../data/siteData';
import { EquipmentSilhouette } from '../components/IndustrialGraphics';
import { ResilientImage } from '../components/ResilientImage';
import { FinalEnquirySection } from '../components/FinalEnquirySection';

export const EquipmentPage: React.FC = () => {
  const { navigate } = useRouter();
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeSpotId, setActiveSpotId] = useState(EQUIPMENT_CATEGORIES[0].hotspots[0].id);

  usePageMeta(
    'Equipment & Crane Capabilities | Kestrel Crane & Lift',
    'Inspect mobile crane rental, crawler crane solutions, tower crane support, heavy lifting gear, and industrial lifting capabilities tailored to project requirements.'
  );

  const selected = EQUIPMENT_CATEGORIES[activeIdx];
  const currentSpot =
    selected.hotspots.find((h) => h.id === activeSpotId) || selected.hotspots[0];

  return (
    <>
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark py-16 lg:py-24 border-b border-[#717744]/35">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-xs text-[#BCBD8B] mb-4">
              Equipment &amp; Crane Capabilities
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.03] tracking-tight mb-5">
              CAPABLE EQUIPMENT MATCHED TO REAL SITE CONDITIONS.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#EFF1ED]/80">
              Every project demands the right balance of capacity, boom reach, footprint, and rigging hardware. Specifications are verified directly against your project load weights and working radius before dispatch.
            </p>
          </div>

          {/* Interactive Equipment Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              {EQUIPMENT_CATEGORIES.map((cat, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      setActiveSpotId(cat.hotspots[0].id);
                    }}
                    className={`w-full text-left p-5 border transition-colors flex items-center justify-between gap-4 ${
                      active
                        ? 'bg-[#EFF1ED] text-[#021202] border-[#EFF1ED]'
                        : 'bg-[#0A1D0A] text-[#EFF1ED]/85 border-[#717744]/35 hover:border-[#BCBD8B]'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono text-[11px] block mb-1 tabular-nums ${
                          active ? 'text-[#99120B]' : 'text-[#BCBD8B]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-display text-base font-bold">{cat.name}</span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${active ? 'text-[#99120B]' : 'text-[#717744]'}`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 bg-[#0A1D0A] border border-[#717744]/40">
              <div className="relative aspect-[16/9] overflow-hidden border-b border-[#717744]/35">
                <ResilientImage
                  key={selected.id}
                  src={selected.image}
                  alt={selected.imageAlt}
                  loading="eager"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021202]/70 via-transparent to-transparent pointer-events-none" />
                {selected.hotspots.map((spot, sIdx) => (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveSpotId(spot.id)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-label={`Inspect ${spot.label}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center font-mono text-xs font-semibold transition-transform ${
                      spot.id === currentSpot.id
                        ? 'bg-[#99120B] text-[#EFF1ED] scale-110 ring-4 ring-[#99120B]/35'
                        : 'bg-[#021202]/90 text-[#BCBD8B] border border-[#BCBD8B]'
                    }`}
                  >
                    {sIdx + 1}
                  </button>
                ))}
              </div>

              <div className="p-7 sm:p-9 space-y-8">
                <div className="bg-[#021202] border border-[#717744]/35 p-5 flex items-start gap-3.5">
                  <Crosshair className="w-5 h-5 text-[#99120B] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-xs text-[#BCBD8B] mb-1">
                      Hotspot Focus · {currentSpot.label}
                    </p>
                    <p className="text-sm text-[#EFF1ED]/85">{currentSpot.note}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-7 space-y-4">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#EFF1ED]">
                      {selected.name}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#EFF1ED]/80">
                      {selected.summary}
                    </p>
                    <p className="text-xs text-[#BCBD8B]">
                      Ideal Applications: {selected.idealFor}
                    </p>
                  </div>
                  <div className="md:col-span-5 bg-[#021202] border border-[#717744]/30 p-5">
                    <EquipmentSilhouette type={selected.silhouetteKey} className="w-full h-auto" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#717744]/30">
                  {selected.specs.map((sp) => (
                    <div key={sp.label} className="bg-[#021202]/70 border border-[#717744]/25 p-4">
                      <p className="font-mono text-[11px] text-[#BCBD8B] mb-1">{sp.label}</p>
                      <p className="text-xs sm:text-sm text-[#EFF1ED]/90">{sp.value}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/request-quote', { prefillService: selected.name })}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-semibold whitespace-nowrap"
                  >
                    <span>Confirm Equipment Availability</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="font-mono text-xs text-[#717744]">
                    Exact capacities &amp; load charts verified per project
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Category Summary Index on Soft Ivory */}
      <section className="bg-[#EFF1ED] text-[#021202] py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#717744] mb-2">Fleet &amp; Rigging Readiness</p>
            <h2 className="font-display text-3xl font-extrabold text-[#021202]">
              How Equipment Is Matched to Your Lift
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: '01',
                title: 'Load-Radius Evaluation',
                body: 'Rather than oversizing or undersizing equipment, we evaluate total rigged weight alongside the exact horizontal distance from outrigger setup to placement.',
              },
              {
                num: '02',
                title: 'Rigging & Spreader Hardware',
                body: 'Appropriate multi-leg slings, spreader beams, shackles, and surface cribbing mats are discussed alongside crane selection so lift day runs smoothly.',
              },
              {
                num: '03',
                title: 'Access & Ground Compatibility',
                body: 'Urban lane widths, overhead power lines, factory doorways, and unpaved civil approaches directly shape whether mobile, compact, or crawler configurations suit best.',
              },
            ].map((item) => (
              <div key={item.num} className="border-t border-[#717744]/40 pt-6">
                <span className="font-mono text-xs text-[#99120B] tabular-nums block mb-3">
                  {item.num}
                </span>
                <h3 className="font-display text-xl font-bold mb-2.5">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#021202]/75">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalEnquirySection />
    </>
  );
};
