import React, { useState } from 'react';
import { ArrowRight, CheckSquare } from 'lucide-react';
import { useRouter, usePageMeta } from '../context/RouterContext';
import {
  COMPANY_INFO,
  MEDIA,
  WHY_CHOOSE_PILLARS,
  WORKFLOW_STEPS,
  SAFETY_PRINCIPLES,
} from '../data/siteData';
import { LiftBlueprintDiagram, CraneRotationDial } from '../components/IndustrialGraphics';
import { ResilientImage } from '../components/ResilientImage';
import { FinalEnquirySection } from '../components/FinalEnquirySection';

export const AboutPage: React.FC = () => {
  const { navigate } = useRouter();

  usePageMeta(
    'About Us | Kestrel Crane & Lift',
    'Learn how Kestrel Crane & Lift supports construction contractors, industrial facilities, and civil infrastructure teams with practical crane rental and disciplined lift planning.'
  );

  return (
    <>
      <section className="relative bg-[#021202] text-[#EFF1ED] overflow-hidden border-b border-[#717744]/35">
        <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 w-[380px] h-[380px] opacity-25 pointer-events-none">
          <CraneRotationDial className="w-full h-full" />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">About {COMPANY_INFO.name}</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.03] tracking-tight max-w-4xl mb-6">
            INDUSTRIAL STRENGTH DELIVERED WITH METHODICAL DISCIPLINE.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#EFF1ED]/80 max-w-2xl">
            We exist to give construction contractors, plant engineers, and infrastructure managers a dependable heavy lifting partner—grounded in honest pre-lift review, capable equipment, and clear on-site coordination.
          </p>
        </div>
      </section>

      <section className="bg-[#EFF1ED] text-[#021202] py-20 border-b border-[#717744]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs text-[#717744]">Operational Philosophy</p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
              Built Around Real Jobsite Realities
            </h2>
            <p className="text-base leading-relaxed text-[#021202]/80">
              Heavy lifting rarely fails during the final five minutes of a hoist—it succeeds or stalls in the days before arrival. Access widths, ground bearing surfaces, delivery sequencing, and sling geometry determine whether a lift proceeds smoothly.
            </p>
            <p className="text-base leading-relaxed text-[#021202]/75">
              Our role is to review those practical details with your site team upfront, recommend equipment suited to the true working envelope, and execute the agreed lifting activity calmly alongside your crews.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#021202] hover:bg-[#99120B] text-[#EFF1ED] text-xs font-semibold transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/safety')}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#717744] hover:border-[#021202] text-[#021202] text-xs font-semibold transition-colors"
              >
                <span>Safety &amp; Operational Practices</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-5">
            <div className="col-span-7 aspect-[4/5] border border-[#717744]/30 overflow-hidden">
              <ResilientImage
                src={MEDIA.towerCrane}
                alt="Tower crane mast rising beside a multi-storey concrete construction project"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-5">
              <div className="aspect-square border border-[#717744]/30 overflow-hidden">
                <ResilientImage
                  src={MEDIA.heroCrane}
                  alt="Close-up of heavy crane boom head and rigging cables"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 bg-[#021202] text-[#EFF1ED] p-5 flex flex-col justify-between border border-[#717744]/35">
                <p className="font-mono text-[11px] text-[#BCBD8B]">Regional Coverage</p>
                <p className="text-xs leading-relaxed text-[#EFF1ED]/85">
                  {COMPANY_INFO.serviceRegion}. Direct project coordination from {COMPANY_INFO.address}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E3E6DE] text-[#021202] py-20 border-b border-[#717744]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#717744] mb-2">Why Teams Work With Us</p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
              Six Practical Commitments on Every Engagement
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_CHOOSE_PILLARS.map((item) => (
              <div key={item.index} className="bg-[#EFF1ED] border border-[#717744]/30 p-7">
                <span className="font-mono text-xs text-[#99120B] tabular-nums block mb-3">
                  {item.index}
                </span>
                <h3 className="font-display text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#021202]/75">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalEnquirySection />
    </>
  );
};

export const SafetyPage: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [checkedItems, setCheckedItems] = useState<string[]>([
    'Confirmed gross load weight and approximate dimensions',
    'Identified vehicle access gate and crane setup area',
  ]);

  usePageMeta(
    'Safety & Operational Practices | Kestrel Crane & Lift',
    'How Kestrel Crane & Lift approaches responsible lifting: load verification, site condition review, equipment selection, lift planning, and site team coordination.'
  );

  const readinessChecklist = [
    'Confirmed gross load weight and approximate dimensions',
    'Identified vehicle access gate and crane setup area',
    'Noted overhead cables, trees, parapets, or truss heights',
    'Reviewed ground bearing surface (asphalt, gravel, concrete slab)',
    'Assigned site contact for delivery arrival and receiving crew coordination',
    'Defined perimeter exclusion zone for pedestrian and vehicle clearance',
  ];

  const toggleCheck = (item: string) => {
    setCheckedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  return (
    <>
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark py-16 lg:py-24 border-b border-[#717744]/35">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">
            Safety &amp; Operational Responsibility
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.03] tracking-tight max-w-4xl mb-6">
            EVERY LIFT DESERVES CAREFUL CONSIDERATION.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#EFF1ED]/80 max-w-2xl">
            Safe, dependable lifting outcomes rely on practical preparation: accurate load information, clear site assessment, suitable equipment selection, and disciplined teamwork with on-site crews.
          </p>
        </div>
      </section>

      <section className="bg-[#EFF1ED] text-[#021202] py-20 border-b border-[#717744]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 bg-[#E3E6DE] border border-[#717744]/35 p-6 sm:p-8 blueprint-grid-light">
            <div className="flex items-center justify-between font-mono text-xs text-[#717744] mb-4">
              <span>Operational Planning Blueprint</span>
              <span className="tabular-nums text-[#99120B]">
                Stage {SAFETY_PRINCIPLES[activeStep].index} / 06
              </span>
            </div>
            <LiftBlueprintDiagram activeStep={activeStep} className="w-full h-auto" />
          </div>

          <div className="lg:col-span-5 divide-y divide-[#717744]/25 border-t border-b border-[#717744]/25">
            {SAFETY_PRINCIPLES.map((item, idx) => {
              const active = idx === activeStep;
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left py-4 px-4 transition-colors flex items-start gap-4 ${
                    active ? 'bg-[#021202] text-[#EFF1ED]' : 'hover:bg-[#E3E6DE] text-[#021202]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs pt-0.5 tabular-nums ${
                      active ? 'text-[#BCBD8B]' : 'text-[#717744]'
                    }`}
                  >
                    {item.index}
                  </span>
                  <div>
                    <h2 className="font-display text-base font-bold mb-1">{item.title}</h2>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        active ? 'text-[#EFF1ED]/80' : 'text-[#021202]/75'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Pre-Lift Site Readiness Checklist */}
      <section className="bg-[#E3E6DE] text-[#021202] py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#717744] mb-3">Site Team Preparation Tool</p>
            <h2 className="font-display text-3xl font-extrabold mb-4">
              Pre-Lift Readiness Checklist
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#021202]/75 mb-6">
              Use this interactive preparation list while coordinating with your project supervisor prior to crane arrival. Checking these points early helps avoid preventable delays on lift day.
            </p>
            <p className="font-mono text-xs text-[#021202] tabular-nums">
              Items reviewed: {checkedItems.length} / {readinessChecklist.length}
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#EFF1ED] border border-[#717744]/35 p-6 sm:p-8 space-y-3">
            {readinessChecklist.map((item) => {
              const checked = checkedItems.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleCheck(item)}
                  className={`w-full text-left p-4 border transition-colors flex items-start gap-3.5 ${
                    checked
                      ? 'border-[#021202] bg-[#021202] text-[#EFF1ED]'
                      : 'border-[#717744]/30 bg-transparent text-[#021202] hover:border-[#021202]'
                  }`}
                >
                  <CheckSquare
                    className={`w-5 h-5 mt-0.5 shrink-0 ${
                      checked ? 'text-[#BCBD8B]' : 'text-[#717744]'
                    }`}
                  />
                  <span className="text-sm leading-relaxed">{item}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow Recap Strip */}
      <section className="bg-[#EFF1ED] text-[#021202] py-16 border-t border-[#717744]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-xs text-[#717744] mb-6">Operational Sequence</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {WORKFLOW_STEPS.map((st) => (
              <div key={st.number} className="border-t border-[#717744]/40 pt-4">
                <span className="font-mono text-xs text-[#99120B] tabular-nums block mb-1.5">
                  Step {st.number}
                </span>
                <h3 className="font-display text-base font-bold mb-1">{st.title}</h3>
                <p className="text-xs leading-relaxed text-[#021202]/75">{st.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalEnquirySection />
    </>
  );
};
