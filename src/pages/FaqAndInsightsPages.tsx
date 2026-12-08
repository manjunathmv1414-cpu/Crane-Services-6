import React, { useState } from 'react';
import { Plus, Minus, ArrowRight, ArrowLeft, ArrowUpRight, Search } from 'lucide-react';
import { useRouter, usePageMeta } from '../context/RouterContext';
import { FAQS, INSIGHT_ARTICLES, COMPANY_INFO, SERVICES } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { FinalEnquirySection } from '../components/FinalEnquirySection';

export const FaqPage: React.FC = () => {
  const { navigate } = useRouter();
  const [category, setCategory] = useState<'All' | 'Services' | 'Planning & Quotes' | 'Industrial & Site'>('All');
  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  usePageMeta(
    'Frequently Asked Questions | Kestrel Crane & Lift',
    'Answers to common questions about crane rental services, heavy construction lifting, industrial machinery moving, quote details, and equipment availability.'
  );

  const filtered = FAQS.filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    const matchesQuery =
      !query.trim() ||
      item.question.toLowerCase().includes(query.toLowerCase()) ||
      item.answer.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <section className="bg-[#021202] text-[#EFF1ED] py-16 lg:py-24 border-b border-[#717744]/35">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">Frequently Asked Questions</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.03] tracking-tight max-w-3xl mb-6">
            NEED HELP PLANNING YOUR NEXT LIFT?
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#EFF1ED]/80 max-w-2xl">
            Clear guidance on our crane rental scope, machinery moving services, quote preparation, and equipment scheduling.
          </p>
        </div>
      </section>

      <section className="bg-[#EFF1ED] text-[#021202] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-10 border-b border-[#717744]/25">
            <div className="flex items-center gap-2 overflow-x-auto">
              {(['All', 'Services', 'Planning & Quotes', 'Industrial & Site'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      setOpenIdx(0);
                    }}
                    className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                      category === cat
                        ? 'bg-[#021202] text-[#EFF1ED] border-[#021202]'
                        : 'bg-transparent text-[#021202]/80 border-[#717744]/30 hover:border-[#021202]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#717744] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search lifting questions..."
                aria-label="Search frequently asked questions"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#E3E6DE]/60 border border-[#717744]/35 text-[#021202] placeholder:text-[#717744]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-12 text-center border border-[#717744]/25 bg-[#E3E6DE]/40">
              <p className="text-base font-medium text-[#021202] mb-3">
                No questions matched “{query}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="text-xs font-semibold text-[#99120B] underline"
              >
                Reset search filters
              </button>
            </div>
          ) : (
            <div className="max-w-4xl divide-y divide-[#717744]/30 border-t border-b border-[#717744]/30">
              {filtered.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="w-full py-6 flex items-center justify-between gap-6 text-left group"
                    >
                      <div>
                        <span className="font-mono text-[11px] text-[#717744] block mb-1">
                          {faq.category}
                        </span>
                        <span className="font-display text-lg font-bold text-[#021202] group-hover:text-[#99120B] transition-colors">
                          {faq.question}
                        </span>
                      </div>
                      <span className="w-8 h-8 flex items-center justify-center border border-[#717744]/40 shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="pb-6 pr-12 text-sm sm:text-base leading-relaxed text-[#021202]/80">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-12 p-7 bg-[#E3E6DE] border border-[#717744]/30 max-w-4xl flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="font-display text-lg font-bold text-[#021202]">
                Have a specialised lifting requirement not covered above?
              </p>
              <p className="text-sm text-[#021202]/75">
                Speak directly with our project desk to review drawings, site access, or custom rigging needs.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/request-quote')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-xs font-semibold shrink-0 whitespace-nowrap"
            >
              <span>Request a Project Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <FinalEnquirySection />
    </>
  );
};

export const InsightsPage: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  usePageMeta(
    'Industry Insights & Lift Planning Guides | Kestrel Crane & Lift',
    'Practical field guides on crane rental selection, factory machinery installation readiness, structural steel coordination, and civil infrastructure lifting.'
  );

  const selectedArticle = INSIGHT_ARTICLES.find((a) => a.slug === selectedSlug) || null;

  if (selectedArticle) {
    const relatedSvc = SERVICES.find((s) => s.slug === selectedArticle.relatedServiceSlug);
    return (
      <>
        <section className="bg-[#021202] text-[#EFF1ED] py-14 lg:py-20 border-b border-[#717744]/35">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
            <button
              type="button"
              onClick={() => {
                setSelectedSlug(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 font-mono text-xs text-[#BCBD8B] hover:text-[#EFF1ED] mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Industry Insights</span>
            </button>
            <div className="flex items-center gap-3 text-xs font-mono text-[#BCBD8B] mb-4">
              <span>{selectedArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.publishedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.readTime}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.08] tracking-tight mb-6">
              {selectedArticle.title}
            </h1>
            <p className="text-base sm:text-lg text-[#EFF1ED]/80 leading-relaxed">
              {selectedArticle.excerpt}
            </p>
          </div>
        </section>

        <article className="bg-[#EFF1ED] text-[#021202] py-14 lg:py-20">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
            <div className="aspect-[16/9] border border-[#717744]/30 overflow-hidden mb-12">
              <ResilientImage
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                loading="eager"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-9 max-w-3xl">
              {selectedArticle.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 className="font-display text-2xl font-bold text-[#021202] mb-3">
                    {sec.heading}
                  </h2>
                  <p className="text-base leading-relaxed text-[#021202]/80">{sec.body}</p>
                </div>
              ))}
            </div>

            {relatedSvc && (
              <div className="mt-14 pt-8 border-t border-[#717744]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <p className="font-mono text-xs text-[#717744] mb-1">Related Lifting Service</p>
                  <p className="font-display text-xl font-bold text-[#021202]">
                    {relatedSvc.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/services/${relatedSvc.slug}`)}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#021202] hover:bg-[#99120B] text-[#EFF1ED] text-xs font-semibold whitespace-nowrap"
                >
                  <span>Explore Service Details</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </article>

        <FinalEnquirySection />
      </>
    );
  }

  return (
    <>
      <section className="bg-[#021202] text-[#EFF1ED] py-16 lg:py-24 border-b border-[#717744]/35">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">Blog &amp; Industry Insights</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.03] tracking-tight max-w-4xl mb-6">
            PRACTICAL LIFT PLANNING &amp; SITE COORDINATION NOTES.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#EFF1ED]/80 max-w-2xl">
            Technical briefings written for contractors, plant engineers, and project managers preparing for heavy lifts and crane hire.
          </p>
        </div>
      </section>

      <section className="bg-[#EFF1ED] text-[#021202] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {INSIGHT_ARTICLES.map((article) => (
            <article
              key={article.slug}
              onClick={() => {
                setSelectedSlug(article.slug);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group cursor-pointer bg-[#E3E6DE]/65 border border-[#717744]/30 hover:border-[#021202] transition-colors flex flex-col justify-between"
            >
              <div className="aspect-[16/10] overflow-hidden border-b border-[#717744]/25">
                <ResilientImage
                  src={article.image}
                  alt={article.imageAlt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#717744] mb-3">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#021202] group-hover:text-[#99120B] transition-colors mb-3">
                    {article.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#021202]/75 mb-6">
                    {article.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#021202] group-hover:text-[#99120B]">
                  <span>Read Technical Guide</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalEnquirySection />
    </>
  );
};

export const LegalPage: React.FC<{ type: 'privacy' | 'terms' }> = ({ type }) => {
  const isPrivacy = type === 'privacy';
  usePageMeta(
    isPrivacy
      ? `Privacy Policy | ${COMPANY_INFO.name}`
      : `Terms and Conditions | ${COMPANY_INFO.name}`,
    isPrivacy
      ? `Privacy policy governing project enquiries, contact requests, and site drawings shared with ${COMPANY_INFO.name}.`
      : `Website terms and project enquiry conditions for ${COMPANY_INFO.name}.`
  );

  return (
    <section className="bg-[#EFF1ED] text-[#021202] py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
        <div>
          <p className="font-mono text-xs text-[#717744] mb-3">Legal Information</p>
          <h1 className="font-display text-4xl font-extrabold text-[#021202]">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>
        </div>

        {isPrivacy ? (
          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#021202]/80">
            <p>
              {COMPANY_INFO.name} respects the confidentiality of every project enquiry, contact submission, site photograph, and engineering drawing shared through this website.
            </p>
            <div>
              <h2 className="font-display text-xl font-bold text-[#021202] mb-2">
                1. Information Collected
              </h2>
              <p>
                When you submit a project quote request or contact message, we collect only the details you provide—such as your name, company name, telephone number, email address, project location, lifting description, and optional uploaded site files.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#021202] mb-2">
                2. How Project Information Is Used
              </h2>
              <p>
                Submitted information is used solely to review your lifting requirements, discuss equipment suitability, prepare a project quotation, and coordinate operational communication with your designated site team. We do not sell or trade client enquiry data.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#021202] mb-2">
                3. Contact for Privacy Requests
              </h2>
              <p>
                To update or request deletion of your enquiry records, contact our office at{' '}
                <a href={COMPANY_INFO.emailHref} className="underline text-[#99120B]">
                  {COMPANY_INFO.email}
                </a>
                .
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#021202]/80">
            <p>
              These terms outline general conditions governing use of the {COMPANY_INFO.name} website and initial crane rental project enquiries.
            </p>
            <div>
              <h2 className="font-display text-xl font-bold text-[#021202] mb-2">
                1. Indicative Website Information
              </h2>
              <p>
                Equipment descriptions and service outlines presented on this website are for general project guidance. Specific crane selection, load capacity at radius, rigging configuration, and scheduling are confirmed strictly through formal project review and written hire agreement.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#021202] mb-2">
                2. Project Review &amp; Site Conditions
              </h2>
              <p>
                Final quotations and mobilisation schedules depend on verified load weights, ground bearing conditions, access clearances, and adherence to applicable site operational and safety procedures.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#021202] mb-2">
                3. Direct Project Agreements
              </h2>
              <p>
                Submitting a quote enquiry does not bind either party to a rental contract until written terms, scheduling confirmation, and site requirements are mutually approved.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
