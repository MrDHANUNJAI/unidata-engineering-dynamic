import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Workflow, Activity, Droplets, ShieldAlert, Boxes, Cpu, Wind } from 'lucide-react';
import { SERVICES_LIST } from '../data/servicesData';

interface ServicesHubPageProps {
  onOpenConsultation: (service?: string) => void;
}

export const ServicesHubPage: React.FC<ServicesHubPageProps> = ({ onOpenConsultation }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Workflow': return <Workflow className="w-7 h-7 text-[#F97316]" />;
      case 'Activity': return <Activity className="w-7 h-7 text-[#F97316]" />;
      case 'Droplets': return <Droplets className="w-7 h-7 text-[#F97316]" />;
      case 'ShieldAlert': return <ShieldAlert className="w-7 h-7 text-[#F97316]" />;
      case 'Boxes': return <Boxes className="w-7 h-7 text-[#F97316]" />;
      case 'Cpu': return <Cpu className="w-7 h-7 text-[#F97316]" />;
      case 'Wind': return <Wind className="w-7 h-7 text-[#F97316]" />;
      default: return <Workflow className="w-7 h-7 text-[#F97316]" />;
    }
  };

  return (
    <div className="bg-[#F8FAFC]">
      
      {/* Hero Header */}
      <section className="bg-[#0A192F] text-white py-16 lg:py-20 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-25 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl">
          <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-3">
            ENGINEERING SERVICES HUB
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Specialized Engineering & Technical Analysis Services
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            UNIDATA Pte Ltd provides comprehensive multidiscipline design, 3D modelling, stress analysis, fluid hydraulics, structural engineering, FEA, and CFD simulation.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="space-y-12">
            {SERVICES_LIST.map((srv, index) => (
              <div 
                key={srv.slug}
                className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#F97316] transition-all p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono font-bold text-[#F97316] bg-orange-50 px-3 py-1 rounded border border-orange-200">
                      SERVICE {srv.number}
                    </span>
                    <div className="p-2 bg-slate-50 rounded-lg">
                      {getIcon(srv.iconName)}
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-[#0A192F]">
                    {srv.title}
                  </h2>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {srv.shortDescription}
                  </p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {srv.keyCapabilities.map((cap, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 bg-slate-50 p-6 rounded-xl border border-slate-200 flex flex-col justify-between gap-6">
                  <div>
                    <span className="text-xs font-mono font-bold text-slate-500 uppercase block mb-1">
                      Deliverable Focus
                    </span>
                    <p className="text-xs text-slate-700 leading-relaxed font-mono">
                      Full engineering calculation report, 3D CAD assets, GA drawings & PE/QP endorsement support.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Link
                      to={`/services/${srv.slug}`}
                      className="w-full py-3 bg-[#0A192F] hover:bg-[#F97316] text-white text-xs font-bold uppercase tracking-wider rounded text-center transition-colors flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span>VIEW FULL SERVICE DETAILS</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => onOpenConsultation(srv.title)}
                      className="w-full py-2.5 bg-white border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-bold uppercase tracking-wider rounded text-center transition-colors cursor-pointer"
                    >
                      Enquire For This Service
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Bottom Consultation Banner */}
      <section className="py-16 bg-[#0A192F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h3 className="text-2xl font-extrabold">Require a Multi-Disciplinary Engineering Package?</h3>
          <p className="text-slate-300 text-sm max-w-2xl mx-auto">
            UNIDATA integrates piping, stress analysis, hydraulic calculations, and structural skid frame design into a single synchronized engineering project.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onOpenConsultation("Multiple Services / Integrated Engineering")}
              className="px-8 py-3.5 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider rounded shadow-md transition-all cursor-pointer"
            >
              REQUEST INTEGRATED PROPOSAL
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
