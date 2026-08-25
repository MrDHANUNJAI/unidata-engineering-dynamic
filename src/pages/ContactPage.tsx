import React from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, Clock, ShieldCheck } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';

export const ContactPage: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const serviceFromQuery = searchParams.get('service') || '';

  return (
    <div className="bg-[#F8FAFC]">
      
      {/* Hero Header */}
      <section className="relative bg-white text-[#0A192F] pt-40 pb-16 lg:pt-48 lg:pb-24 border-b border-slate-200 -mt-28 overflow-hidden">
        {/* Background Image of CAD Engineering Station */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 pointer-events-none"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=1200&q=80')" 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-slate-50/90 to-slate-50" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl">
          <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-3">
            CONTACT UNIDATA PTE LTD
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 text-[#0A192F]">
            Let's Discuss Your Engineering Requirements
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Looking for reliable engineering support for your piping, process, hydraulic, structural, FEA or CFD project? Contact UNIDATA Pte Ltd to discuss your project requirements.
          </p>
        </div>
      </section>

      {/* Main Content & Form Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Contact Details & Info */}
            <div className="lg:col-span-4 space-y-8">
              
              <div className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-xl font-bold text-[#0A192F] border-b border-slate-100 pb-3">
                  Singapore Office
                </h3>

                <div className="space-y-5 text-xs text-slate-700">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 bg-slate-100 rounded-lg text-[#F97316] shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="block text-sm text-[#0A192F] font-bold">UNIDATA Pte Ltd</strong>
                      <span className="text-slate-600 leading-relaxed block">79C, Jalan Senang, Singapore 418422</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 bg-slate-100 rounded-lg text-[#F97316] shrink-0 mt-0.5">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="block text-xs uppercase text-slate-400 font-bold mb-0.5">Email Inquiry</strong>
                      <a href="mailto:info@unidataengineering.com" className="text-sm font-semibold text-[#0A192F] hover:text-[#F97316] transition-colors block">
                        info@unidataengineering.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 bg-slate-100 rounded-lg text-[#F97316] shrink-0 mt-0.5">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="block text-xs uppercase text-slate-400 font-bold mb-0.5">Telephone</strong>
                      <a href="tel:+6584298961" className="text-sm font-bold text-[#0A192F] hover:text-[#F97316] font-mono transition-colors block">
                        +65 84298961
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 bg-slate-100 rounded-lg text-[#F97316] shrink-0 mt-0.5">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="block text-xs uppercase text-slate-400 font-bold mb-0.5">Website</strong>
                      <a href="https://www.unidataengineering.com" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[#0A192F] hover:text-[#F97316] transition-colors block">
                        www.unidataengineering.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 bg-slate-100 rounded-lg text-[#F97316] shrink-0 mt-0.5">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="block text-xs uppercase text-slate-400 font-bold mb-0.5">Response Time</strong>
                      <span className="text-xs text-slate-600 leading-relaxed block">
                        Within 1 Business Day (Singapore Standard Time GMT+8)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inline Image 2: Engineering Drawings & Document Verification */}
              <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white p-4">
                <img 
                  src="https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=800&q=80" 
                  alt="Industrial engineering blueprints and planning document" 
                  className="w-full h-40 object-cover object-center rounded-lg mb-3"
                  referrerPolicy="no-referrer"
                />
                <h4 className="text-sm font-bold text-[#0A192F] mb-1">Engineering Document Transmittals</h4>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  We review client P&IDs, specifications, and data sheets to verify technical scopes and issue precise engineering design proposals.
                </p>
              </div>

              {/* Technical Notice */}
              <div className="bg-[#0A192F] text-white p-6 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-[#F97316] font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Confidentiality & Security</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  All design basis documents, P&IDs, CAD models, and project inquiries submitted to UNIDATA Engineering are handled under strict engineering confidentiality standards.
                </p>
              </div>

            </div>

            {/* Right Column: Interactive Form */}
            <div className="lg:col-span-8">
              <EnquiryForm
                initialService={serviceFromQuery}
                title="Engineering Project Enquiry Form"
                subtitle="Please complete the technical details below. All form submissions are transmitted securely to info@unidataengineering.com."
              />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
