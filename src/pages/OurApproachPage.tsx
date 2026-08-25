import React from 'react';
import { 
  FileSearch, Code2, ShieldCheck, MessageSquare, 
  FileCheck2, CheckCircle2, ArrowRight 
} from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/servicesData';

interface OurApproachPageProps {
  onOpenConsultation: () => void;
}

export const OurApproachPage: React.FC<OurApproachPageProps> = ({ onOpenConsultation }) => {
  const getStepIcon = (num: string) => {
    switch (num) {
      case '01': return <FileSearch className="w-6 h-6 text-[#F97316]" />;
      case '02': return <Code2 className="w-6 h-6 text-[#F97316]" />;
      case '03': return <ShieldCheck className="w-6 h-6 text-[#F97316]" />;
      case '04': return <MessageSquare className="w-6 h-6 text-[#F97316]" />;
      case '05': return <FileCheck2 className="w-6 h-6 text-[#F97316]" />;
      default: return <FileCheck2 className="w-6 h-6 text-[#F97316]" />;
    }
  };

  return (
    <div className="bg-[#F8FAFC]">
      
      {/* Hero Header */}
      <section className="bg-white text-[#0A192F] py-16 lg:py-20 border-b border-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-50/50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl">
          <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-3">
            METHODOLOGY & QUALITY
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 text-[#0A192F]">
            Practical, Accurate, and Project-Focused Engineering
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            At UNIDATA Engineering, we follow a structured engineering workflow to ensure quality, constructability, code compliance, and schedule consistency.
          </p>
        </div>
      </section>

      {/* 5-Step Interactive Process Timeline */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-2">
              Step-By-Step Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F]">
              Our 5-Step Engineering Process
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Connector Line */}
            <div className="hidden sm:block absolute left-8 top-8 bottom-8 w-1 bg-slate-200" />

            <div className="space-y-12 relative z-10">
              {WORKFLOW_STEPS.map((step) => (
                <div 
                  key={step.number}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 hover:border-[#F97316] hover:shadow-lg transition-all flex flex-col sm:flex-row items-start gap-6 group"
                >
                  <div className="w-16 h-16 rounded-xl bg-[#0A192F] text-[#F97316] font-mono font-black text-2xl flex items-center justify-center shrink-0 shadow-md group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                    {step.number}
                  </div>

                  <div className="space-y-3 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-[#0A192F] group-hover:text-[#F97316] transition-colors">
                        {step.title}
                      </h3>
                      <div className="p-2 bg-white rounded-lg shadow-xs border border-slate-200">
                        {getStepIcon(step.number)}
                      </div>
                    </div>

                    <p className="text-slate-700 text-sm leading-relaxed">
                      {step.description}
                    </p>

                    <div className="p-3 bg-white rounded-lg border border-slate-200 text-slate-500 text-xs italic">
                      <strong className="text-slate-700 not-italic font-mono uppercase tracking-wider text-[11px] block mb-0.5">Focus:</strong>
                      {step.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quality Commitment Section */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-2">
              Quality Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F]">
              Committed to Engineering Quality and Client Satisfaction
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              UNIDATA Engineering is committed to delivering high-quality engineering services that meet client expectations, project specifications, and industry standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#F97316]" />
              <h3 className="text-lg font-bold text-[#0A192F]">Technical Accuracy</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                High-precision 3D CAD modeling, detailed FEA meshes, and thorough calculation reports verified by experienced engineering leads.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#F97316]" />
              <h3 className="text-lg font-bold text-[#0A192F]">Clear Documentation</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Structured drawing layouts, clear node markups, comprehensive BOM lists, and easy-to-read engineering calculation books.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#F97316]" />
              <h3 className="text-lg font-bold text-[#0A192F]">Timely Delivery</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Agile engineering execution ensuring project milestones, drawing issues, and calculation sign-offs are delivered strictly on schedule.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#F97316]" />
              <h3 className="text-lg font-bold text-[#0A192F]">Constructible Design</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Designing for practical shop fabrication, transportation dimensions, lifting lug safety, and site erection efficiency.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#F97316]" />
              <h3 className="text-lg font-bold text-[#0A192F]">Practical Engineering Solutions</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Focusing on realistic, cost-effective engineering remedies for field clashes, nozzle overstressing, or surge pressure spikes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#F97316]" />
              <h3 className="text-lg font-bold text-[#0A192F]">Responsive Client Communication</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Proactive coordination with EPC teams, fabricators, and client project managers to resolve technical queries rapidly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-14 bg-[#0A192F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h3 className="text-2xl font-extrabold">Ready to Experience Our Engineering Workflow?</h3>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Contact UNIDATA Pte Ltd in Singapore to initiate your project requirement review.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 bg-[#F97316] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded transition-colors shadow-md cursor-pointer"
            >
              START PROJECT REVIEW
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
