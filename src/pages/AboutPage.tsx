import React from 'react';
import { ShieldCheck, Target, Eye, Wrench, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onOpenConsultation: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenConsultation }) => {
  return (
    <div className="bg-[#F8FAFC]">
      
      {/* Hero Header */}
      <section className="relative bg-white text-[#0A192F] pt-40 pb-16 lg:pt-48 lg:pb-24 border-b border-slate-200 -mt-28 overflow-hidden">
        {/* Background Image of Blueprints & Helmet */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 pointer-events-none"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=1200&q=80')" 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-slate-50/90 to-slate-50" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl">
          <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-3">
            ABOUT UNIDATA PTE LTD
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 text-[#0A192F]">
            Engineering Solutions Built Around Safety, Reliability and Performance
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Delivering high-precision design and analysis services for piping networks, process facilities, hydraulic systems, and structural skid packages.
          </p>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block">
                Company Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F]">
                Who We Are
              </h2>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                UNIDATA Pte Ltd is an engineering services company providing specialized design and analysis solutions for industrial piping, skid-mounted systems, process facilities, and structural platforms.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                We work closely with EPC contractors, fabricators, system integrators, equipment suppliers, and plant owners to deliver engineering packages that are accurate, constructible, and aligned with project requirements.
              </p>

              {/* Added Real Relevant Image 1: Industrial Refinery Layout */}
              <div className="my-6 rounded-xl overflow-hidden border border-slate-200 shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80" 
                  alt="Industrial Plant and Piping Engineering layout" 
                  className="w-full h-56 object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-center">
                  <ShieldCheck className="w-6 h-6 text-[#F97316] mx-auto mb-2" />
                  <span className="text-xs font-bold text-[#0A192F] block">Safety</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-center">
                  <CheckCircle2 className="w-6 h-6 text-[#F97316] mx-auto mb-2" />
                  <span className="text-xs font-bold text-[#0A192F] block">Reliability</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-center">
                  <Wrench className="w-6 h-6 text-[#F97316] mx-auto mb-2" />
                  <span className="text-xs font-bold text-[#0A192F] block">Functionality</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-center">
                  <Target className="w-6 h-6 text-[#F97316] mx-auto mb-2" />
                  <span className="text-xs font-bold text-[#0A192F] block">Cost Efficiency</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white text-[#0A192F] p-8 rounded-xl border border-slate-200 shadow-xl space-y-6">
              {/* Added Real Relevant Image 2: High precision CAD pipeline simulation */}
              <div className="rounded-lg overflow-hidden border border-slate-200 shadow">
                <img 
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80" 
                  alt="High precision CAD pipeline stress analysis simulation" 
                  className="w-full h-44 object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              <h3 className="text-xl font-bold text-[#0A192F] border-b border-slate-200 pb-4">
                Core Engineering Capabilities
              </h3>
              <ul className="space-y-3 text-xs text-slate-700">
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                  <span>3D Skid Piping & Layout Optimization</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                  <span>ASME Pipe Stress Analysis & Nozzle Load Checks</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                  <span>Hydraulic Pressure Drop & Line Sizing</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                  <span>Transient Surge & Water Hammer Mitigation</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                  <span>Structural Skid Frame & Lifting Lug Design</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                  <span>FEA Structural Stress & CFD Flow Simulations</span>
                </li>
              </ul>
              <div className="pt-4 border-t border-slate-200">
                <button
                  onClick={onOpenConsultation}
                  className="w-full py-3 bg-[#F97316] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded transition-colors"
                >
                  DISCUSS YOUR PROJECT SCOPE
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Mission & Vision Split Cards */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Mission Card */}
            <div className="bg-white p-8 rounded-xl border-t-4 border-t-[#F97316] border-x border-b border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 bg-orange-50 text-[#F97316] rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0A192F]">Our Mission</h3>
              <p className="text-slate-700 text-sm leading-relaxed">
                To deliver high-quality engineering and design services that help our clients execute projects safely, efficiently, and successfully.
              </p>
            </div>

            {/* Vision Card */}
            <div className="bg-white p-8 rounded-xl border-t-4 border-t-[#0A192F] border-x border-b border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 bg-slate-100 text-[#0A192F] rounded-lg flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0A192F]">Our Vision</h3>
              <p className="text-slate-700 text-sm leading-relaxed">
                To be a trusted engineering partner for piping, process, hydraulic, and structural design solutions across industrial sectors.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-2">
              Our Core Principles
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F]">
              Our Engineering Philosophy
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              Every drawing, calculation model, and simulation issued by UNIDATA is grounded in seven fundamental principles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
              <h4 className="text-base font-bold text-[#0A192F] mb-2 text-[#F97316]">1. Safety First</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                Design and calculation choices always prioritize operator safety, pressure containment, and environmental protection under all operating scenarios.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
              <h4 className="text-base font-bold text-[#0A192F] mb-2 text-[#F97316]">2. Design Reliability</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                Rigorous code compliance checks ensure structural integrity, vibration resistance, and long-term operating life without premature failures.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
              <h4 className="text-base font-bold text-[#0A192F] mb-2 text-[#F97316]">3. Constructability</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                We design with practical shop fabrication, transportation constraints, lifting stability, and field erection efficiency in mind.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
              <h4 className="text-base font-bold text-[#0A192F] mb-2 text-[#F97316]">4. Maintainability</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                Clear clearance for valve operations, instrument calibration, pump maintenance, and equipment drop zones.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
              <h4 className="text-base font-bold text-[#0A192F] mb-2 text-[#F97316]">5. Technical Accuracy</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                High-precision 3D CAD modeling, detailed FEA meshes, and thorough calculation reports verified by experienced engineering leads.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
              <h4 className="text-base font-bold text-[#0A192F] mb-2 text-[#F97316]">6. Cost Efficiency & Coordination</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                Optimizing material selection and member sizing to control fabrication costs while maintaining seamless multidiscipline coordination.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 bg-[#0A192F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Partner with UNIDATA Engineering</h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Get reliable, cost-effective engineering solutions for your next project in Singapore or internationally.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 bg-[#F97316] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded shadow-md transition-all cursor-pointer"
            >
              GET IN TOUCH WITH OUR TEAM
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
