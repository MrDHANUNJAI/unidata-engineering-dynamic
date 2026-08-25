import React from 'react';
import { FileCheck, ShieldAlert, CheckCircle2, ArrowRight } from 'lucide-react';
import standardsImage from '../../ChatGPT Image Aug 25, 2026, 03_17_52 PM.png';
import image from '../../ChatGPT Image Aug 25, 2026, 03_17_52 PM.png'
interface DeliverablesStandardsPageProps {
  onOpenConsultation: () => void;
}

export const DeliverablesStandardsPage: React.FC<DeliverablesStandardsPageProps> = ({ onOpenConsultation }) => {
  const deliverablesList = [
    'Design basis documents & design criteria reports',
    'Engineering calculation reports',
    'FEA (Finite Element Analysis) simulation reports',
    'Piping 3D models (Navisworks / STEP / CAD format)',
    'Structural 3D models & steel assemblies',
    'Piping general arrangement (GA) drawings',
    'Piping isometric drawings with material take-off (MTO)',
    'Pipe support detail drawings & support schedules',
    'Pipe stress analysis reports (CAESAR II output summaries)',
    'Hydraulic calculation reports & line sizing summaries',
    'Surge analysis reports & transient pressure profiles',
    'Structural calculation reports for skid frames & modules',
    'Skid shop fabrication drawings & erection drawings',
    'Structural calculations for DfMA (Design for Manufacture and Assembly) modules',
    'Material take-off (MTO) & bill of materials (BOM)',
    'Site modification & as-built drawings',
    'Technical review comments & optimization recommendations',
    'Professional Engineer (PE) / Qualified Person (QP) approvals'
  ];

  const standardsList = [
    {
      category: 'ASME Piping Codes',
      codes: ['ASME B31.3 (Process Piping)', 'ASME B31.1 (Power Piping)', 'ASME B31.4 (Pipeline Transportation Systems for Liquids)', 'ASME B31.8 (Gas Transmission and Distribution Piping Systems)']
    },
    {
      category: 'API Standards',
      codes: ['API 610 (Centrifugal Pumps Nozzle Loads)', 'API 617 / 618 (Compressors)', 'API 520 / 521 (Pressure Relieving Systems & Surge)', 'API 650 / 620 (Welded Tanks for Oil Storage)', 'API 14E (Design of Offshore Piping Systems)']
    },
    {
      category: 'AISC & Structural Standards',
      codes: ['AISC 360 (Specification for Structural Steel Buildings)', 'AWS D1.1 (Structural Welding Code - Steel)', 'DNV 2.7-1 / DNV 2.7-3 (Offshore Frames & Lifting)']
    },
    {
      category: 'Eurocodes & Regional Regulations',
      codes: ['Eurocode 3 (EN 1993 - Design of Steel Structures)', 'Singapore Local Building & Utility Requirements (BCA / PUB where applicable)', 'Client-Specific Engineering Specifications & Project Datasheets']
    }
  ];

  return (
    <div className="bg-[#F8FAFC]">
      
      {/* Hero Header */}
      <section className="relative bg-white text-[#0A192F] pt-40 pb-16 lg:pt-48 lg:pb-24 border-b border-slate-200 -mt-28 overflow-hidden">
        {/* Engineering identity artwork */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 pointer-events-none"
          style={{ 
            backgroundImage: `url(${standardsImage})` 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-slate-50/90 to-slate-50" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl">
          <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-3">
            QUALITY & COMPLIANCE
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 text-[#0A192F]">
            Engineering Documents & Recognized Standards
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            UNIDATA Engineering delivers fully documented engineering packages prepared in strict compliance with international codes, client specifications, and statutory standards.
          </p>
        </div>
      </section>

      {/* Deliverables Section */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-orange-50 rounded-lg text-[#F97316]">
                  <FileCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-[#F97316] uppercase tracking-wider block">
                    Scope Documentation
                  </span>
                  <h2 className="text-2xl font-bold text-[#0A192F]">Project Deliverables</h2>
                </div>
              </div>
              <p className="text-slate-600 text-sm">
                Depending on project scope, UNIDATA Engineering provides comprehensive engineering documents, 3D assets, and calculation records:
              </p>
            </div>

            {/* Inline Image 1: Industrial Pipes and instrumentation */}
            <div className="lg:col-span-4 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
              <img 
                src={image} 
                alt="Piping fabrication and instrumentation valves" 
                className="w-full h-40 object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {deliverablesList.map((item, idx) => (
              <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-3 hover:border-[#F97316] transition-colors">
                <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                <span className="text-xs font-semibold text-slate-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Codes and Standards Section */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#0A192F] rounded-lg text-white">
                  <ShieldAlert className="w-6 h-6 text-[#F97316]" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-[#F97316] uppercase tracking-wider block">
                    Code Compliance
                  </span>
                  <h2 className="text-2xl font-bold text-[#0A192F]">Codes and Standards</h2>
                </div>
              </div>
              <p className="text-slate-600 text-sm mt-4">
                UNIDATA Engineering performs design and analysis with reference to applicable project specifications and international standards, such as:
              </p>
            </div>

            {/* Inline Image 2: Rigorous construction and fabrication inspections */}
            <div className="lg:col-span-4 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80" 
                alt="Construction site testing and code inspection" 
                className="w-full h-40 object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <p className="text-slate-600 text-sm mb-8">
            UNIDATA Engineering performs design and analysis with reference to applicable project specifications and international standards, such as:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {standardsList.map((cat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-lg font-bold text-[#0A192F] border-b border-slate-100 pb-2">
                  {cat.category}
                </h3>
                <ul className="space-y-2 text-xs text-slate-700">
                  {cat.codes.map((cd, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-2">
                      <span className="text-[#F97316] font-mono font-bold">•</span>
                      <span>{cd}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Code Selection Disclaimer */}
          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-xl text-amber-900 text-xs sm:text-sm leading-relaxed">
            <h4 className="font-bold text-amber-950 uppercase tracking-wider mb-1">
              Important Code Application Note:
            </h4>
            <p>
              Final applicable codes and standards will be selected based on project requirements, geographic location, client specifications, and system type.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Action Strip */}
      <section className="py-14 bg-[#0A192F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h3 className="text-2xl font-extrabold">Require Code Verification or PE Endorsement?</h3>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Speak with our engineering team in Singapore regarding your project standards and calculation documentation requirements.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 bg-[#F97316] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded transition-colors shadow-md cursor-pointer"
            >
              DISCUSS DELIVERABLES SCOPE
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
