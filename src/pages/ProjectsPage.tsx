import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useRouter, usePageMeta } from '../context/RouterContext';
import {
  PROJECT_CATEGORIES,
  PORTFOLIO_PROJECTS,
  SERVICES,
  type PortfolioProject,
} from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { FinalEnquirySection } from '../components/FinalEnquirySection';

export const ProjectsPage: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Projects');

  usePageMeta(
    'Project Portfolio | Kestrel Crane & Lift',
    'Review practical heavy lifting and crane rental projects across construction material lifting, industrial machinery movement, structural installation, and civil infrastructure.'
  );

  const visibleProjects =
    selectedCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <section className="bg-[#021202] text-[#EFF1ED] py-16 lg:py-24 border-b border-[#717744]/35">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">Project Portfolio</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.03] tracking-tight max-w-4xl mb-6">
            REAL PROJECTS. PRACTICAL LIFTING SOLUTIONS.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#EFF1ED]/80 max-w-2xl">
            Explore lifting scopes across commercial jobsites, enclosed manufacturing bays, logistics yards, and civil corridors. Select any project to read the operational brief.
          </p>
        </div>
      </section>

      <section className="bg-[#EFF1ED] text-[#021202] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 overflow-x-auto pb-5 mb-10 border-b border-[#717744]/25">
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
                      : 'bg-transparent text-[#021202]/80 border-[#717744]/30 hover:border-[#021202]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.slug}
                onClick={() => navigate(`/projects/${project.slug}`)}
                className={`${
                  selectedCategory === 'All Projects'
                    ? project.gridSpan
                    : idx % 2 === 0
                      ? 'lg:col-span-7'
                      : 'lg:col-span-5'
                } group cursor-pointer bg-[#E3E6DE]/65 border border-[#717744]/25 hover:border-[#021202] transition-colors flex flex-col justify-between`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021202]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-xs text-[#EFF1ED]">
                    <span>{project.category}</span>
                    <span className="inline-flex items-center gap-1 text-[#BCBD8B]">
                      <span>Read Project Brief</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-xs text-[#717744] mb-2">
                    {project.environment} · {project.equipmentFocus}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#021202] group-hover:text-[#99120B] transition-colors mb-2.5">
                    {project.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#021202]/75">{project.summary}</p>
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

export const ProjectDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { navigate } = useRouter();
  const project: PortfolioProject =
    PORTFOLIO_PROJECTS.find((p) => p.slug === slug) || PORTFOLIO_PROJECTS[0];
  const relatedService = SERVICES.find((s) => s.slug === project.relatedServiceSlug);
  const otherProjects = PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  usePageMeta(
    `${project.title} | Kestrel Crane & Lift`,
    project.summary
  );

  return (
    <>
      <section className="bg-[#021202] text-[#EFF1ED] py-14 lg:py-20 border-b border-[#717744]/35">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#BCBD8B] hover:text-[#EFF1ED] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Project Portfolio</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs text-[#BCBD8B] mb-3">
                {project.category} · {project.environment}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.04] tracking-tight">
                {project.title}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#EFF1ED]/80 mb-4">{project.summary}</p>
              <p className="font-mono text-xs text-[#BCBD8B]">{project.equipmentFocus}</p>
            </div>
          </div>

          <div className="aspect-[21/9] min-h-[300px] border border-[#717744]/40 overflow-hidden">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              loading="eager"
              containerClassName="w-full h-full"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#EFF1ED] text-[#021202] py-16 lg:py-24 border-b border-[#717744]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <p className="font-mono text-xs text-[#717744] mb-2">Site Context &amp; Challenge</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
                Project Requirement
              </h2>
              <p className="text-base leading-relaxed text-[#021202]/80">{project.challenge}</p>
            </div>

            <div>
              <p className="font-mono text-xs text-[#717744] mb-2">Execution Method</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
                Lifting Approach
              </h2>
              <p className="text-base leading-relaxed text-[#021202]/80">{project.approach}</p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#E3E6DE] border border-[#717744]/30 p-7">
              <p className="font-mono text-xs text-[#717744] mb-4">
                Key Operational Considerations
              </p>
              <ul className="space-y-3.5">
                {project.operationalConsiderations.map((note, idx) => (
                  <li key={note} className="flex items-start gap-3 text-sm text-[#021202]/90">
                    <span className="font-mono text-xs text-[#99120B] pt-0.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {relatedService && (
              <div className="bg-[#021202] text-[#EFF1ED] p-7 border border-[#717744]/35">
                <p className="font-mono text-xs text-[#BCBD8B] mb-2">Primary Service</p>
                <h3 className="font-display text-xl font-bold mb-2">{relatedService.title}</h3>
                <p className="text-xs leading-relaxed text-[#EFF1ED]/75 mb-5">
                  {relatedService.summary}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${relatedService.slug}`)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#EFF1ED] text-[#021202] hover:bg-[#BCBD8B] text-xs font-semibold"
                  >
                    <span>View Service Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/request-quote', { prefillService: relatedService.title })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-xs font-semibold"
                  >
                    <span>Plan a Similar Lift</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#E3E6DE] text-[#021202] py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-2xl font-extrabold mb-8">More Lifting Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {otherProjects.map((item) => (
              <article
                key={item.slug}
                onClick={() => navigate(`/projects/${item.slug}`)}
                className="group cursor-pointer bg-[#EFF1ED] border border-[#717744]/30 hover:border-[#021202] transition-colors grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[11px] text-[#717744] mb-1">{item.category}</p>
                    <h3 className="font-display text-lg font-bold group-hover:text-[#99120B] transition-colors mb-2">
                      {item.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#021202]">
                    <span>Read Brief</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#99120B]" />
                  </span>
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
