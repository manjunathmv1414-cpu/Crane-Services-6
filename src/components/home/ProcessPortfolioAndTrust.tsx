import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import {
  WORKFLOW_STEPS,
  PROJECT_CATEGORIES,
  PORTFOLIO_PROJECTS,
  WHY_CHOOSE_PILLARS,
  SAFETY_PRINCIPLES,
  TESTIMONIALS,
  FAQS,
  MEDIA,
} from '../../data/siteData';
import { LiftBlueprintDiagram } from '../IndustrialGraphics';
import { ResilientImage } from '../ResilientImage';

export const ProcessPortfolioAndTrust: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Projects');
  const [activeSafetyIdx, setActiveSafetyIdx] = useState<number>(0);
  const [testimonialIdx, setTestimonialIdx] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <>
      {/* SECTION 6 – HOW WE APPROACH A LIFTING PROJECT (Blueprint Workflow) */}
      <section className="bg-[#EFF1ED] text-[#021202] py-20 lg:py-28 blueprint-grid-light border-b border-[#717744]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#717744] mb-3">
                05 · Engineering Workflow
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.06] tracking-tight text-[#021202]">
                A STRUCTURED APPROACH TO EVERY PROJECT.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed text-[#021202]/75">
                Clear sequence from initial project brief to controlled on-site lifting—keeping equipment suitability, ground readiness, and site coordination aligned at every stage.
              </p>
            </div>
          </div>

          {/* Connected Industrial Blueprint Pipeline */}
          <div className="relative">
            {/* Horizontal connecting engineering rail on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-7 left-6 right-6 h-[1px] bg-[#717744]/45"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {WORKFLOW_STEPS.map((step, idx) => (
                <div
                  key={step.number}
                  className="relative bg-[#EFF1ED] border border-[#717744]/35 p-6 flex flex-col justify-between hover:border-[#021202] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="inline-flex items-center justify-center w-10 h-10 bg-[#021202] text-[#BCBD8B] font-mono text-xs font-semibold tabular-nums">
                        {step.number}
                      </span>
                      <span className="font-mono text-[11px] text-[#717744] tabular-nums">
                        Stage {idx + 1}/5
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#021202] mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#021202]/75 mb-5">
                      {step.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#717744]/20">
                    <p className="font-mono text-[11px] text-[#717744]">{step.deliverable}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 – PROJECT GALLERY: SEE OUR WORK IN ACTION */}
      <section className="bg-[#E3E6DE] text-[#021202] py-20 lg:py-28 border-b border-[#717744]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#717744] mb-3">
                06 · Project Portfolio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.06] tracking-tight text-[#021202]">
                REAL PROJECTS. PRACTICAL LIFTING SOLUTIONS.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#021202] hover:text-[#99120B] border-b border-[#021202]/40 hover:border-[#99120B] pb-1 whitespace-nowrap self-start lg:self-end"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Category Filter Controls */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-[#021202] text-[#EFF1ED] border-[#021202]'
                      : 'bg-[#EFF1ED] text-[#021202]/80 border-[#717744]/30 hover:border-[#021202]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Asymmetrical Masonry-Style Portfolio Arrangement */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {filteredProjects.map((project, idx) => {
              const spanClass =
                selectedCategory === 'All Projects'
                  ? project.gridSpan
                  : idx % 2 === 0
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5';
              return (
                <article
                  key={project.slug}
                  onClick={() => navigate(`/projects/${project.slug}`)}
                  className={`${spanClass} group cursor-pointer bg-[#EFF1ED] border border-[#717744]/25 overflow-hidden flex flex-col justify-between hover:border-[#021202] transition-colors`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021202]/70 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-[#EFF1ED]">
                      <span>{project.category}</span>
                      <span className="inline-flex items-center gap-1 text-[#BCBD8B]">
                        <span>Project Brief</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#717744] mb-1.5">
                        {project.environment} · {project.equipmentFocus}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#021202] group-hover:text-[#99120B] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8 – WHY PROFESSIONAL PROJECT TEAMS CHOOSE US */}
      <section className="bg-[#021202] text-[#EFF1ED] py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Dominant Editorial Column + Documentary Photograph */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="font-mono text-xs text-[#BCBD8B] mb-3">
                  07 · Operational Standards
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.06] tracking-tight text-[#EFF1ED] mb-5">
                  BUILT AROUND YOUR PROJECT REQUIREMENTS.
                </h2>
                <p className="text-base leading-relaxed text-[#EFF1ED]/75">
                  Project managers and site contractors rely on consistent preparation, honest equipment guidance, and steady on-site execution—not inflated promises.
                </p>
              </div>

              <div className="relative aspect-[4/3] border border-[#717744]/35 overflow-hidden">
                <ResilientImage
                  src={MEDIA.warehouseHandling}
                  alt="Coordinated lifting crew handling heavy industrial crated equipment in a modern facility"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021202]/70 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-5 right-5 font-mono text-xs text-[#BCBD8B]">
                  Coordinated execution across construction, factory &amp; civil sites
                </p>
              </div>
            </div>

            {/* Right Clean Typographic 2-Column Editorial Pillars (No boxed card clutter) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 pt-2">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="border-t border-[#717744]/40 pt-6"
                >
                  <span className="font-mono text-xs text-[#BCBD8B] tabular-nums block mb-3">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#EFF1ED] mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#EFF1ED]/75">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 – SAFETY AND OPERATIONAL RESPONSIBILITY */}
      <section className="bg-[#EFF1ED] text-[#021202] py-20 lg:py-28 border-b border-[#717744]/20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#717744] mb-3">
                08 · Safety &amp; Operational Responsibility
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.06] tracking-tight text-[#021202]">
                EVERY LIFT DESERVES CAREFUL CONSIDERATION.
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-3">
              <p className="text-sm leading-relaxed text-[#021202]/75 lg:text-right max-w-md">
                Responsible lifting begins before the crane reaches the gate. Select each consideration below to highlight its role in our operational blueprint.
              </p>
              <button
                type="button"
                onClick={() => navigate('/safety')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#021202] hover:text-[#99120B] border-b border-[#021202]/40 pb-1 whitespace-nowrap"
              >
                <span>Read Our Safety &amp; Practices Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Interactive Blueprint Diagram */}
            <div className="lg:col-span-7 bg-[#E3E6DE]/80 border border-[#717744]/35 p-5 sm:p-8 blueprint-grid-light">
              <div className="flex items-center justify-between font-mono text-xs text-[#717744] mb-4">
                <span>Lift Geometry &amp; Site Readiness Schematic</span>
                <span className="tabular-nums text-[#99120B] font-medium">
                  Focus {SAFETY_PRINCIPLES[activeSafetyIdx].index} / 06
                </span>
              </div>
              <LiftBlueprintDiagram activeStep={activeSafetyIdx} className="w-full h-auto" />
              <div className="mt-4 pt-4 border-t border-[#717744]/25 flex flex-wrap items-center justify-between gap-3 text-xs text-[#021202]/80">
                <span className="font-semibold">
                  {SAFETY_PRINCIPLES[activeSafetyIdx].title}
                </span>
                <span className="font-mono text-[11px] text-[#717744]">
                  Reviewed in coordination with on-site leadership
                </span>
              </div>
            </div>

            {/* Right Interactive 6 Operational Responsibility Points */}
            <div className="lg:col-span-5 divide-y divide-[#717744]/25 border-t border-b border-[#717744]/25">
              {SAFETY_PRINCIPLES.map((item, idx) => {
                const active = idx === activeSafetyIdx;
                return (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => setActiveSafetyIdx(idx)}
                    onMouseEnter={() => setActiveSafetyIdx(idx)}
                    className={`w-full text-left py-4 px-4 transition-colors flex items-start gap-4 ${
                      active ? 'bg-[#021202] text-[#EFF1ED]' : 'hover:bg-[#E3E6DE]/70 text-[#021202]'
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
                      <h3 className="font-display text-base font-bold mb-1">
                        {item.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          active ? 'text-[#EFF1ED]/80' : 'text-[#021202]/70'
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
        </div>
      </section>

      {/* SECTION 10 – CUSTOMER EXPERIENCE AND TESTIMONIALS */}
      <section className="relative bg-[#0A1D0A] text-[#EFF1ED] py-20 lg:py-28 overflow-hidden border-b border-[#717744]/30">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <ResilientImage
            src={MEDIA.constructionLift}
            alt=""
            containerClassName="w-full h-full"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-[#021202]/80 pointer-events-none" />

        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-xs text-[#BCBD8B] mb-3">
                09 · Client Working Relationships
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#EFF1ED]">
                PROFESSIONAL SERVICE. STRONG WORKING RELATIONSHIPS.
              </h2>
            </div>

            {/* Minimal Slider Navigation */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-xs text-[#BCBD8B] tabular-nums mr-2">
                0{testimonialIdx + 1} / 0{TESTIMONIALS.length}
              </span>
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="w-11 h-11 flex items-center justify-center border border-[#717744] hover:border-[#BCBD8B] text-[#EFF1ED] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="w-11 h-11 flex items-center justify-center border border-[#717744] hover:border-[#BCBD8B] text-[#EFF1ED] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-t border-[#717744]/35 pt-12">
            <div className="lg:col-span-9">
              <blockquote className="font-display text-2xl sm:text-3xl lg:text-[34px] font-medium leading-[1.32] text-[#EFF1ED] mb-8">
                “{activeTestimonial.quote}”
              </blockquote>
            </div>
            <div className="lg:col-span-3 lg:text-right space-y-1.5">
              <p className="font-display text-lg font-bold text-[#BCBD8B]">
                {activeTestimonial.author}
              </p>
              <p className="text-sm text-[#EFF1ED]/85">{activeTestimonial.role}</p>
              <p className="text-xs text-[#EFF1ED]/65">{activeTestimonial.company}</p>
              <p className="font-mono text-[11px] text-[#717744] pt-2">
                {activeTestimonial.projectType}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 – FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-[#EFF1ED] text-[#021202] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Sticky Editorial Summary */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <p className="font-mono text-xs text-[#717744] mb-3">
                10 · Frequently Asked Questions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-[1.08] tracking-tight text-[#021202] mb-5">
                NEED HELP PLANNING YOUR NEXT LIFT?
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#021202]/75 mb-7">
                Clear answers to common questions from project managers, site superintendents, and facility engineers preparing for heavy lifting work.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/request-quote')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Discuss Your Lift</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/faqs')}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#717744] hover:border-[#021202] text-[#021202] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>All FAQs</span>
                </button>
              </div>
            </div>

            {/* Right Interactive 10-Question Accordion */}
            <div className="lg:col-span-8 divide-y divide-[#717744]/30 border-t border-b border-[#717744]/30">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left group"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#717744] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-base sm:text-lg font-bold text-[#021202] group-hover:text-[#99120B] transition-colors">
                          {faq.question}
                        </span>
                      </div>
                      <span className="w-8 h-8 flex items-center justify-center border border-[#717744]/40 text-[#021202] shrink-0 group-hover:border-[#021202]">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-6 pl-9 pr-12 text-sm sm:text-base leading-relaxed text-[#021202]/80">
                        {faq.answer}
                      </div>
                    )}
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
