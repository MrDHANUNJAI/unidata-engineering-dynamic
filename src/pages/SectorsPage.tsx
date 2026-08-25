import React from 'react';
import { 
  Flame, Factory, FlaskConical, Ship, Zap, Anchor, 
  Boxes, Building2, Building, Layers, CheckCircle2 
} from 'lucide-react';
import { INDUSTRY_SECTORS } from '../data/servicesData';

interface SectorsPageProps {
  onOpenConsultation: () => void;
}

export const SectorsPage: React.FC<SectorsPageProps> = ({ onOpenConsultation }) => {
  const specificApplications = [
    { title: 'Process Skid Packages', desc: 'Turnkey 3D piping layout, stress calculation, and structural base frame design.' },
    { title: 'Pump Skids', desc: 'Centrifugal and positive displacement pump piping, nozzle allowable checks, and spring supports.' },
    { title: 'Chemical Injection Skids', desc: 'High-pressure chemical dosing line sizing, valve layouts, and stainless/alloy skid frame steel.' },
    { title: 'Metering Skids', desc: 'Flow meter manifold layout, pressure drop hydraulics, and clash-free structural assembly.' },
    { title: 'Filtration Skids', desc: 'Separator and filter vessel tie-in piping, maintenance drop space, and vessel nozzle stress.' },
    { title: 'Fuel Gas Systems', desc: 'ASME B31.8 gas piping design, surge mitigation, and emergency shutdown valve layouts.' },
    { title: 'Cooling Water Systems', desc: 'Large diameter utility piping hydraulics, pump differential head, and pipe support loading.' },
    { title: 'Firewater Systems', desc: 'NFPA compliant firewater line sizing, transient water hammer protection, and header hydraulics.' },
    { title: 'Utility Piping Systems', desc: 'Plant compressed air, nitrogen, steam, and drain header arrangement drawings.' },
    { title: 'Offshore Modules', desc: 'FPSO topsides, compact module layouts, and DNV frame structural integrity analysis.' },
    { title: 'Marine Systems', desc: 'Shipboard piping, sea motion vector stress cases, and hull interface structural connections.' },
    { title: 'Industrial Plant Piping', desc: 'Manufacturing plant expansions, equipment tie-ins, and as-built drawing verification.' },
    { title: 'Pipeline Terminal Systems', desc: 'Storage tank manifolds, loading arm piping, and surge relief protection studies.' }
  ];

  const getSectorIcon = (name: string) => {
    switch (name) {
      case 'Flame': return <Flame className="w-6 h-6 text-[#F97316]" />;
      case 'Factory': return <Factory className="w-6 h-6 text-[#F97316]" />;
      case 'FlaskConical': return <FlaskConical className="w-6 h-6 text-[#F97316]" />;
      case 'Ship': return <Ship className="w-6 h-6 text-[#F97316]" />;
      case 'Zap': return <Zap className="w-6 h-6 text-[#F97316]" />;
      case 'Anchor': return <Anchor className="w-6 h-6 text-[#F97316]" />;
      case 'Boxes': return <Boxes className="w-6 h-6 text-[#F97316]" />;
      case 'Building2': return <Building2 className="w-6 h-6 text-[#F97316]" />;
      case 'Building': return <Building className="w-6 h-6 text-[#F97316]" />;
      default: return <Building2 className="w-6 h-6 text-[#F97316]" />;
    }
  };

  return (
    <div className="bg-[#F8FAFC]">
      
      {/* Hero Header */}
      <section className="relative bg-white text-[#0A192F] pt-40 pb-16 lg:pt-48 lg:pb-24 border-b border-slate-200 -mt-28 overflow-hidden">
        {/* Background Image of Industrial Plant refinery */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 pointer-events-none"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80')" 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-slate-50/90 to-slate-50" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl">
          <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-3">
            SECTORS & APPLICATIONS
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 text-[#0A192F]">
            Where Our Engineering Solutions Apply
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            UNIDATA Pte Ltd provides targeted engineering design, stress verification, hydraulic studies, and structural packages across diverse industrial sectors.
          </p>
        </div>
      </section>

      {/* Applications Visual Grid */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
            <div className="lg:col-span-8">
              <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-2">
                Modular & Plant Systems
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F]">
                Specific System & Skid Applications
              </h2>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                We design specialized mechanical systems from basic utility networks to high-pressure skid packages, ensuring stress containment, flow verification, and structural support.
              </p>
            </div>
            
            {/* Inline Image 1: Industrial Construction Fabrication */}
            <div className="lg:col-span-4 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80" 
                alt="Skid structural frame welding and steel construction" 
                className="w-full h-40 object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specificApplications.map((app, idx) => (
              <div 
                key={idx}
                className="p-6 bg-slate-50 border border-slate-200 rounded-xl hover:border-[#F97316] hover:shadow-md transition-all space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                  <h3 className="text-base font-bold text-[#0A192F]">{app.title}</h3>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {app.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Major Industries List */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-2">
              Industry Domains
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F]">
              Major Industrial Sectors
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_SECTORS.map((ind) => (
              <div key={ind.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#0A192F] rounded-lg">
                    {getSectorIcon(ind.iconName)}
                  </div>
                  <h3 className="text-lg font-bold text-[#0A192F]">{ind.title}</h3>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {ind.description}
                </p>
                <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1">
                  {ind.applications.map((item, i) => (
                    <span key={i} className="text-[10px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inline Image 2 Section: Special Marine & Offshore Sectors */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80" 
                alt="Offshore oil platform and marine structures" 
                className="w-full h-52 object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-4">
              <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block">
                Offshore & Marine Engineering
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0A192F]">
                Marine Motion & Environmental Loading Verification
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                For offshore platforms, FPSO topsides, and marine vessels, piping systems are designed to withstand hull deflection, acceleration forces from wave motion, and extreme environmental loading. Our stress models analyze these dynamic force vectors to protect piping layouts and nozzle connections from overstressing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-14 bg-[#0A192F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h3 className="text-2xl font-extrabold">Discuss Your Industry Application</h3>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Our engineering team understands the specific code standards and spatial constraints of your sector.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 bg-[#F97316] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded transition-colors shadow-md cursor-pointer"
            >
              REQUEST APPLICATION CONSULTATION
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
