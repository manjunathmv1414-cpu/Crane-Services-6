import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Upload,
  FileText,
  X,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { useRouter, usePageMeta } from '../context/RouterContext';
import { COMPANY_INFO, SERVICES, EQUIPMENT_CATEGORIES } from '../data/siteData';

interface QuoteFormState {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  projectLocation: string;
  liftingService: string;
  equipmentRequirement: string;
  projectDescription: string;
  expectedDate: string;
  additionalRequirements: string;
}

export const QuotePage: React.FC = () => {
  const { quotePrefillService, navigate } = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  usePageMeta(
    'Request a Crane Rental Quote | Kestrel Crane & Lift',
    'Submit your lifting requirements, project location, expected rental date, and optional site photos or drawings to request a tailored crane rental quote.'
  );

  const [form, setForm] = useState<QuoteFormState>({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    projectLocation: '',
    liftingService: quotePrefillService || '',
    equipmentRequirement: '',
    projectDescription: '',
    expectedDate: '',
    additionalRequirements: '',
  });
  const [attachedFiles, setAttachedFiles] = useState<{ name: string; sizeKb: number }[]>([]);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (quotePrefillService) {
      setForm((prev) => ({ ...prev, liftingService: quotePrefillService }));
    }
  }, [quotePrefillService]);

  const handleField = (key: keyof QuoteFormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const next = Array.from(files).map((f) => ({
      name: f.name,
      sizeKb: Math.max(1, Math.round(f.size / 1024)),
    }));
    setAttachedFiles((prev) => [...prev, ...next].slice(0, 5));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeFile = (name: string) => {
    setAttachedFiles((prev) => prev.filter((f) => f.name !== name));
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof QuoteFormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.projectLocation.trim()) {
      nextErrors.projectLocation = 'Please provide the project location or city.';
    }
    if (!form.liftingService.trim()) {
      nextErrors.liftingService = 'Please select the required lifting service.';
    }
    if (!form.projectDescription.trim() || form.projectDescription.trim().length < 10) {
      nextErrors.projectDescription =
        'Please briefly describe the load, access, or lifting scope.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refCode = `KCL-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark py-14 lg:py-20 border-b border-[#717744]/35">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-xs text-[#BCBD8B] mb-3">
            Project Enquiry · Crane Rental &amp; Heavy Lifting
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.04] tracking-tight max-w-3xl mb-4">
            REQUEST A PROJECT QUOTE.
          </h1>
          <p className="text-base leading-relaxed text-[#EFF1ED]/80 max-w-2xl">
            Share your load details, site location, and target lifting dates below. Our project desk reviews every enquiry carefully to discuss suitable equipment and scheduling.
          </p>
        </div>
      </section>

      <section className="bg-[#EFF1ED] text-[#021202] py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Enquiry Form Column */}
          <div className="lg:col-span-8">
            {submittedRef ? (
              <div className="bg-[#021202] text-[#EFF1ED] border border-[#717744]/40 p-8 sm:p-12 space-y-6">
                <div className="flex items-center gap-3 text-[#BCBD8B]">
                  <CheckCircle2 className="w-7 h-7" />
                  <span className="font-mono text-xs tabular-nums">
                    Enquiry Reference · {submittedRef}
                  </span>
                </div>
                <h2 className="font-display text-3xl font-extrabold">
                  Your Project Enquiry Has Been Received.
                </h2>
                <p className="text-base leading-relaxed text-[#EFF1ED]/80 max-w-xl">
                  Thank you, {form.fullName}. Our lifting coordination team has logged your request for{' '}
                  <strong className="text-[#BCBD8B]">{form.liftingService}</strong> in{' '}
                  <strong className="text-[#EFF1ED]">{form.projectLocation}</strong> and will reach out via {form.phone} or {form.email} to review project details.
                </p>

                <div className="border-t border-[#717744]/30 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="font-mono text-[#717744] mb-1">Expected Rental Date</p>
                    <p className="text-[#EFF1ED]">{form.expectedDate || 'To be confirmed'}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[#717744] mb-1">Attached Reference Files</p>
                    <p className="text-[#EFF1ED]">
                      {attachedFiles.length > 0
                        ? attachedFiles.map((f) => f.name).join(', ')
                        : 'None attached'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setForm({
                        fullName: '',
                        companyName: '',
                        phone: '',
                        email: '',
                        projectLocation: '',
                        liftingService: '',
                        equipmentRequirement: '',
                        projectDescription: '',
                        expectedDate: '',
                        additionalRequirements: '',
                      });
                      setAttachedFiles([]);
                    }}
                    className="px-6 py-3 bg-[#EFF1ED] text-[#021202] hover:bg-[#BCBD8B] text-xs font-semibold"
                  >
                    Submit Another Project Enquiry
                  </button>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-6 py-3 border border-[#717744] hover:border-[#BCBD8B] text-xs font-medium text-[#EFF1ED]"
                  >
                    <Phone className="w-4 h-4 text-[#BCBD8B]" />
                    <span>Need Urgent Dispatch? Call {COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#E3E6DE]/65 border border-[#717744]/30 p-6 sm:p-10 space-y-7"
              >
                <div>
                  <p className="font-mono text-xs text-[#717744] mb-1">01 · Contact Information</p>
                  <p className="text-xs text-[#021202]/65">
                    Fields marked with an asterisk (*) are required to review your enquiry.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="q-fullName"
                      className="block text-xs font-semibold text-[#021202] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="q-fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => handleField('fullName', e.target.value)}
                      placeholder="e.g. Jordan Mercer"
                      className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm text-[#021202] placeholder:text-[#717744]/75"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#99120B] font-medium">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="q-companyName"
                      className="block text-xs font-semibold text-[#021202] mb-2"
                    >
                      Company Name
                    </label>
                    <input
                      id="q-companyName"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => handleField('companyName', e.target.value)}
                      placeholder="Contractor, plant, or engineering firm"
                      className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm text-[#021202] placeholder:text-[#717744]/75"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="q-phone"
                      className="block text-xs font-semibold text-[#021202] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => handleField('phone', e.target.value)}
                      placeholder="+1 (503) 555-0100"
                      className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm text-[#021202] placeholder:text-[#717744]/75"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#99120B] font-medium">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="q-email"
                      className="block text-xs font-semibold text-[#021202] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="q-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => handleField('email', e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm text-[#021202] placeholder:text-[#717744]/75"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#99120B] font-medium">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#717744]/25">
                  <p className="font-mono text-xs text-[#717744] mb-5">02 · Project &amp; Lifting Scope</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="q-location"
                        className="block text-xs font-semibold text-[#021202] mb-2"
                      >
                        Project Location *
                      </label>
                      <input
                        id="q-location"
                        type="text"
                        required
                        value={form.projectLocation}
                        onChange={(e) => handleField('projectLocation', e.target.value)}
                        placeholder="Site address, industrial park, or city"
                        className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm text-[#021202] placeholder:text-[#717744]/75"
                      />
                      {errors.projectLocation && (
                        <p className="mt-1.5 text-xs text-[#99120B] font-medium">
                          {errors.projectLocation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="q-date"
                        className="block text-xs font-semibold text-[#021202] mb-2"
                      >
                        Expected Rental Date
                      </label>
                      <input
                        id="q-date"
                        type="date"
                        value={form.expectedDate}
                        onChange={(e) => handleField('expectedDate', e.target.value)}
                        className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm text-[#021202]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="q-service"
                        className="block text-xs font-semibold text-[#021202] mb-2"
                      >
                        Required Lifting Service *
                      </label>
                      <select
                        id="q-service"
                        required
                        value={form.liftingService}
                        onChange={(e) => handleField('liftingService', e.target.value)}
                        className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm text-[#021202]"
                      >
                        <option value="">Select a lifting service...</option>
                        {SERVICES.map((svc) => (
                          <option key={svc.slug} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                        <option value="Specialised or Multi-Phase Lifting Requirement">
                          Specialised or Multi-Phase Lifting Requirement
                        </option>
                      </select>
                      {errors.liftingService && (
                        <p className="mt-1.5 text-xs text-[#99120B] font-medium">
                          {errors.liftingService}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="q-equipment"
                        className="block text-xs font-semibold text-[#021202] mb-2"
                      >
                        Crane or Equipment Requirement
                      </label>
                      <select
                        id="q-equipment"
                        value={form.equipmentRequirement}
                        onChange={(e) => handleField('equipmentRequirement', e.target.value)}
                        className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm text-[#021202]"
                      >
                        <option value="">Not sure — please recommend</option>
                        {EQUIPMENT_CATEGORIES.map((eq) => (
                          <option key={eq.id} value={eq.name}>
                            {eq.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="q-description"
                      className="block text-xs font-semibold text-[#021202] mb-2"
                    >
                      Project Description *
                    </label>
                    <textarea
                      id="q-description"
                      rows={4}
                      required
                      value={form.projectDescription}
                      onChange={(e) => handleField('projectDescription', e.target.value)}
                      placeholder="Describe approximate load weight, dimensions, lift height/reach, and site access conditions..."
                      className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm text-[#021202] placeholder:text-[#717744]/75"
                    />
                    {errors.projectDescription && (
                      <p className="mt-1.5 text-xs text-[#99120B] font-medium">
                        {errors.projectDescription}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="q-additional"
                      className="block text-xs font-semibold text-[#021202] mb-2"
                    >
                      Additional Requirements
                    </label>
                    <textarea
                      id="q-additional"
                      rows={3}
                      value={form.additionalRequirements}
                      onChange={(e) => handleField('additionalRequirements', e.target.value)}
                      placeholder="Out-of-hours lift windows, indoor clearance notes, rigging accessories, or site induction requirements..."
                      className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm text-[#021202] placeholder:text-[#717744]/75"
                    />
                  </div>

                  {/* Optional File Upload for Site Photos or Project Drawings */}
                  <div>
                    <span className="block text-xs font-semibold text-[#021202] mb-2">
                      Optional File Upload for Site Photos or Project Drawings
                    </span>
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="cursor-pointer border border-dashed border-[#717744] bg-[#EFF1ED] hover:border-[#021202] p-6 text-center transition-colors"
                    >
                      <Upload className="w-5 h-5 text-[#717744] mx-auto mb-2" />
                      <p className="text-sm font-medium text-[#021202]">
                        Click to attach site photos, CAD drawings, or load sheets
                      </p>
                      <p className="font-mono text-[11px] text-[#717744] mt-1">
                        PDF, JPG, PNG, DWG · Up to 5 files
                      </p>
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png,.dwg,.dxf"
                        onChange={handleFileChange}
                        className="sr-only"
                        aria-label="Upload site photos or project drawings"
                      />
                    </div>

                    {attachedFiles.length > 0 && (
                      <ul className="mt-3 space-y-2">
                        {attachedFiles.map((file) => (
                          <li
                            key={file.name}
                            className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#EFF1ED] border border-[#717744]/30 text-xs"
                          >
                            <div className="flex items-center gap-2.5 truncate">
                              <FileText className="w-4 h-4 text-[#717744] shrink-0" />
                              <span className="truncate font-medium text-[#021202]">
                                {file.name}
                              </span>
                              <span className="font-mono text-[#717744] tabular-nums shrink-0">
                                ({file.sizeKb} KB)
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(file.name)}
                              aria-label={`Remove ${file.name}`}
                              className="text-[#717744] hover:text-[#99120B] p-1"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#717744]/25 space-y-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-bold tracking-wide transition-colors"
                  >
                    <span>SEND YOUR PROJECT ENQUIRY</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-xs leading-relaxed text-[#021202]/65">
                    Privacy Notice: Your contact details, project specifications, and uploaded drawings are kept confidential and used strictly to review your lifting enquiry in accordance with our{' '}
                    <button
                      type="button"
                      onClick={() => navigate('/privacy-policy')}
                      className="underline text-[#021202] hover:text-[#99120B]"
                    >
                      Privacy Policy
                    </button>
                    .
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right Direct Project Desk Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#021202] text-[#EFF1ED] p-7 sm:p-8 border border-[#717744]/35 space-y-6">
              <div>
                <p className="font-mono text-xs text-[#BCBD8B] mb-2">Direct Project Desk</p>
                <h2 className="font-display text-2xl font-bold">Prefer to Speak Directly?</h2>
                <p className="text-sm text-[#EFF1ED]/75 mt-2 leading-relaxed">
                  For urgent freight offloads, tight site clearances, or immediate scheduling enquiries, call our dispatch line.
                </p>
              </div>

              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="tabular-nums">Call {COMPANY_INFO.phoneDisplay}</span>
              </a>

              <div className="space-y-4 pt-4 border-t border-[#717744]/30 text-xs text-[#EFF1ED]/80">
                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-start gap-3 hover:text-[#BCBD8B]"
                >
                  <Mail className="w-4 h-4 text-[#717744] mt-0.5 shrink-0" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#717744] mt-0.5 shrink-0" />
                  <span>{COMPANY_INFO.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#717744] mt-0.5 shrink-0" />
                  <span>{COMPANY_INFO.hours}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#E3E6DE] border border-[#717744]/30 p-7 space-y-3">
              <p className="font-mono text-xs text-[#717744]">Helpful Quote Details</p>
              <ul className="space-y-2 text-xs leading-relaxed text-[#021202]/80">
                <li>· Approximate weight of the heaviest single lift</li>
                <li>· Horizontal distance from crane setup to set-down point</li>
                <li>· Building height, roofline, or indoor overhead clearance</li>
                <li>· Site surface type and preferred delivery date</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

export const ContactPage: React.FC = () => {
  const { navigate } = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  usePageMeta(
    'Contact Us | Kestrel Crane & Lift',
    'Get in touch with Kestrel Crane & Lift for crane rental enquiries, heavy lifting project coordination, equipment availability, and depot location details.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message.trim()) {
      setError('Please enter your name, a valid email address, and a brief message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <>
      <section className="bg-[#021202] text-[#EFF1ED] py-16 lg:py-24 border-b border-[#717744]/35">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">Contact Our Team</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.03] tracking-tight max-w-3xl mb-5">
            CONNECT WITH OUR LIFTING COORDINATION DESK.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#EFF1ED]/80 max-w-2xl">
            Reach out by telephone, email, or message to discuss project timelines, site visits, or crane rental scheduling.
          </p>
        </div>
      </section>

      <section className="bg-[#EFF1ED] text-[#021202] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <div className="border-t border-[#717744]/35 pt-5">
                <p className="font-mono text-xs text-[#717744] mb-1.5">Telephone Dispatch</p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-display text-2xl font-bold text-[#021202] hover:text-[#99120B] tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>

              <div className="border-t border-[#717744]/35 pt-5">
                <p className="font-mono text-xs text-[#717744] mb-1.5">Project Desk Email</p>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="font-display text-xl font-bold text-[#021202] hover:text-[#99120B] break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="border-t border-[#717744]/35 pt-5">
                <p className="font-mono text-xs text-[#717744] mb-1.5">Operations Yard &amp; Office</p>
                <p className="text-base text-[#021202]/85">{COMPANY_INFO.address}</p>
                <p className="text-xs text-[#717744] mt-2">{COMPANY_INFO.hours}</p>
              </div>
            </div>

            <div className="bg-[#021202] text-[#EFF1ED] p-7 border border-[#717744]/35">
              <p className="font-mono text-xs text-[#BCBD8B] mb-2">Detailed Lift Scope?</p>
              <p className="text-sm text-[#EFF1ED]/80 mb-5 leading-relaxed">
                If you already have load weights, site photos, or preferred rental dates, use our structured project quote form to share everything in one step.
              </p>
              <button
                type="button"
                onClick={() => navigate('/request-quote')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-xs font-semibold"
              >
                <span>Open Full Quote Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="bg-[#021202] text-[#EFF1ED] p-8 sm:p-10 border border-[#717744]/40 space-y-4">
                <CheckCircle2 className="w-7 h-7 text-[#BCBD8B]" />
                <h2 className="font-display text-2xl font-bold">Message Sent</h2>
                <p className="text-sm text-[#EFF1ED]/80 leading-relaxed">
                  Thank you, {name}. Our project office has received your note and will respond shortly via {email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="px-5 py-2.5 bg-[#EFF1ED] text-[#021202] text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#E3E6DE]/70 border border-[#717744]/30 p-7 sm:p-10 space-y-5"
              >
                <h2 className="font-display text-2xl font-bold text-[#021202] mb-2">
                  Send a General Enquiry
                </h2>

                {error && (
                  <p className="p-3 bg-[#99120B]/10 border border-[#99120B] text-xs text-[#99120B] font-medium">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold mb-2">
                      Phone Number
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold mb-2">
                    Email Address *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="c-message" className="block text-xs font-semibold mb-2">
                    How Can We Assist? *
                  </label>
                  <textarea
                    id="c-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick overview of your question or project timeline..."
                    className="w-full px-4 py-3 bg-[#EFF1ED] border border-[#717744]/40 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-[#99120B] hover:bg-[#7D0E08] text-[#EFF1ED] text-sm font-semibold transition-colors"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
