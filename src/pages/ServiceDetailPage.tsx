import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  CheckCircle2, ArrowRight, ShieldCheck, FileText, 
  Layers, ChevronRight, HelpCircle, Activity, Boxes, Cpu, Wind 
} from 'lucide-react';
import { SERVICES_DETAILS } from '../data/servicesData';
import feaImg from '../assets/images/fea_stress_analysis_1787647294783.jpg';
import cfdImg from '../assets/images/cfd_flow_streamlines_1787647309048.jpg';
import heroImg from '../assets/images/unidata_hero_piping_1787647278746.jpg';

interface ServiceDetailPageProps {
  onOpenConsultation: (serviceTitle?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ onOpenConsultation }) => {
  const { slug } = useParams<{ slug: string }>();

  if (!slug || !SERVICES_DETAILS[slug]) {
    return <Navigate to="/services" replace />;
  }

  const service = SERVICES_DETAILS[slug];

  const getServiceGraphic = () => {
    switch (slug) {
      case 'finite-element-analysis':
        return "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80";
      case 'computational-fluid-dynamics':
        return "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=800&q=80";
      case 'piping-design-engineering':
        return "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80";
      case 'pipe-stress-analysis':
        return "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80";
      case 'hydraulic-calculations':
        return "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=800&q=80";
      case 'process-surge-analysis':
        return "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=800&q=80";
      case 'structural-design-engineering':
        return "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80";
      default:
        return "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80";
    }
  };

  return (
    <div className="bg-[#F8FAFC]">
      
      {/* Breadcrumb Bar */}
      <div className="bg-slate-100 text-slate-600 text-xs py-3 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <Link to="/" className="hover:text-[#0A192F] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to="/services" className="hover:text-[#0A192F] transition-colors">Services</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#F97316] font-semibold">{service.title}</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-white text-[#0A192F] py-14 lg:py-20 border-b border-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-50/50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-100 border border-slate-200 font-mono text-xs text-[#F97316] font-bold">
                <span>SERVICE {service.number}</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0A192F] leading-tight">
                {service.heroHeadline}
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl">
                {service.heroDescription}
              </p>

              <div className="pt-4 flex flex-wrap gap-4 items-center">
                <button
                  onClick={() => onOpenConsultation(service.title)}
                  className="px-8 py-3.5 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider rounded shadow-md hover:shadow-orange-500/20 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>DISCUSS YOUR {service.title.toUpperCase()} PROJECT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 hidden lg:block">
              <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl overflow-hidden">
                <img
                  src={getServiceGraphic()}
                  alt={service.title}
                  className="w-full h-64 object-cover rounded-lg"
                  referrerPolicy="no-referrer"
                />
                <div className="p-3 text-center font-mono text-xs text-slate-500">
                  UNIDATA ENGINEERING SIMULATION & CAD
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Main Content */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Overview */}
              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <h2 className="text-2xl font-bold text-[#0A192F] border-b border-slate-100 pb-3">
                  Service Overview
                </h2>
                {service.overview.map((paragraph, i) => (
                  <p key={i} className="text-slate-700 text-sm leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Scope & Capabilities */}
              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
                <h2 className="text-2xl font-bold text-[#0A192F] border-b border-slate-100 pb-3">
                  Scope of Services & Capabilities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.capabilities.map((cap, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                      <span className="text-xs font-semibold text-slate-800">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applicable Systems (if exists) */}
              {service.applicableSystems && service.applicableSystems.length > 0 && (
                <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-4">
                  <h2 className="text-2xl font-bold text-[#0A192F] border-b border-slate-100 pb-3">
                    Applicable Piping & Industrial Systems
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {service.applicableSystems.map((sys, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded text-center text-xs font-mono font-bold text-[#0A192F]">
                        {sys}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Specific Sections (e.g., Skid Piping 3D, Pipe Support, FEA capabilities, etc.) */}
              {service.sections && service.sections.map((sec, idx) => (
                <div key={idx} className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-4">
                  <h2 className="text-2xl font-bold text-[#0A192F] border-b border-slate-100 pb-3">
                    {sec.title}
                  </h2>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {sec.description}
                  </p>

                  {sec.items && sec.items.length > 0 && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                      {sec.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-slate-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.deliverables && sec.deliverables.length > 0 && (
                    <div className="pt-4 border-t border-slate-100">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Section Deliverables:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {sec.deliverables.map((del, dIdx) => (
                          <span key={dIdx} className="text-xs font-mono bg-orange-50 text-orange-900 border border-orange-200 px-2.5 py-1 rounded">
                            {del}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Typical Deliverables */}
              <div className="bg-[#0A192F] text-white p-8 rounded-xl border border-slate-800 shadow-xl space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                  <FileText className="w-6 h-6 text-[#F97316]" />
                  <h2 className="text-xl font-bold">Typical Deliverables</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.deliverables.map((del, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-200">
                      <span className="text-[#F97316] font-mono font-bold">✓</span>
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Consultation Box */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <span className="text-xs font-mono font-bold text-[#F97316] uppercase tracking-wider block">
                  Project Consultation
                </span>
                <h3 className="text-lg font-bold text-[#0A192F]">
                  Need Engineering Support for {service.title}?
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Our Singapore engineering team will evaluate your scope, design basis, and code compliance requirements.
                </p>
                <button
                  onClick={() => onOpenConsultation(service.title)}
                  className="w-full py-3 bg-[#F97316] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded shadow-sm transition-colors cursor-pointer"
                >
                  REQUEST A CONSULTATION
                </button>
              </div>

              {/* Applicable Codes & Standards */}
              {service.codes && service.codes.length > 0 && (
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
                  <h4 className="text-sm font-bold text-[#0A192F] border-b border-slate-100 pb-2">
                    Applicable Codes & Standards
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {service.codes.map((cd, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                        <span>{cd}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Other Services Navigation */}
              <div className="bg-[#0A192F] text-white p-6 rounded-xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                  Other Engineering Services
                </h4>
                <div className="space-y-2 text-xs">
                  {Object.values(SERVICES_DETAILS)
                    .filter(s => s.slug !== service.slug)
                    .map(s => (
                      <Link
                        key={s.slug}
                        to={`/services/${s.slug}`}
                        className="block py-1.5 px-2 hover:bg-slate-800 rounded text-slate-300 hover:text-white transition-colors flex items-center justify-between"
                      >
                        <span className="truncate">{s.title}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      </Link>
                    ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Bottom CTA Bar */}
      <section className="py-12 bg-[#0A192F] text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">Ready to Start Your {service.title} Project?</h3>
            <p className="text-slate-400 text-xs mt-1">
              Contact UNIDATA Engineering in Singapore for a technical review and quotation.
            </p>
          </div>
          <button
            onClick={() => onOpenConsultation(service.title)}
            className="px-8 py-3.5 bg-[#F97316] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded shadow-md transition-all cursor-pointer shrink-0"
          >
            CONTACT OUR ENGINEERS
          </button>
        </div>
      </section>

    </div>
  );
};
