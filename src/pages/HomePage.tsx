import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle2, ShieldCheck, Cpu, Activity, 
  Workflow, Droplets, ShieldAlert, Boxes, Wind, Flame, 
  Factory, FlaskConical, Ship, Zap, Anchor, Building2, Building, Layers, Check
} from 'lucide-react';
import { SERVICES_LIST, INDUSTRY_SECTORS, WORKFLOW_STEPS } from '../data/servicesData';
import pipingHeroImage from '../../ChatGPT Image Aug 25, 2026, 03_17_52 PM.png';
import img from '../../ChatGPT Image Aug 25, 2026, 05_58_47 PM.png'
interface HomePageProps {
  onOpenConsultation: (service?: string) => void;
  onOpenCadViewer?: (modelId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenConsultation, onOpenCadViewer }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Workflow': return <Workflow className="w-6 h-6 text-[#F97316]" />;
      case 'Activity': return <Activity className="w-6 h-6 text-[#F97316]" />;
      case 'Droplets': return <Droplets className="w-6 h-6 text-[#F97316]" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-[#F97316]" />;
      case 'Boxes': return <Boxes className="w-6 h-6 text-[#F97316]" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-[#F97316]" />;
      case 'Wind': return <Wind className="w-6 h-6 text-[#F97316]" />;
      default: return <Workflow className="w-6 h-6 text-[#F97316]" />;
    }
  };

  const getIndustryIcon = (name: string) => {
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
    <div className="bg-white">
      
      {/* 1. HERO SECTION - CUSTOM BACKGROUND DESIGN */}
      <section 
        className="relative min-h-[75vh] flex items-center text-white pt-36 pb-20 md:pt-40 md:pb-24 overflow-hidden -mt-28 border-b border-slate-800 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${pipingHeroImage})` }}
      >
        {/* Semi-transparent dark overlay for perfect text contrast */}
        <div className="absolute inset-0 bg-slate-950/85 pointer-events-none" />
        
        {/* Subtle Tech Linework Overlay */}
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.3))] pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-mono font-bold text-[#F97316] tracking-wider uppercase shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                UNIDATA Pte Ltd • Singapore
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white font-sans">
                High-Precision <span className="text-[#F97316] drop-shadow-[0_2px_8px_rgba(249,115,22,0.4)]">Engineering</span> & <span className="text-orange-400">Piping Solutions</span>
              </h1>

              <p className="text-slate-100 text-base sm:text-lg leading-relaxed max-w-xl font-medium drop-shadow-sm">
                Professional, cost-effective engineering and design services for piping networks, process systems, modular skids, and advanced stress analysis.
              </p>

              {/* CTAs */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <Link
                  to="/services"
                  className="px-8 py-4 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider rounded shadow-lg hover:shadow-orange-500/20 transition-all text-center flex items-center justify-center gap-2"
                >
                  <span>OUR SERVICES</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => onOpenConsultation()}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white text-xs font-bold uppercase tracking-wider rounded transition-all text-center flex items-center justify-center cursor-pointer shadow-sm"
                >
                  <span>GET IN TOUCH</span>
                </button>
              </div>

              {/* Engineering Standard Tags */}
              <div className="pt-6 border-t border-slate-700/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-slate-300 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>ASME Codes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>API Standards</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>AISC Steel</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>FEA & CFD</span>
                </div>
              </div>
            </div>

            {/* Right Visual Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl border border-slate-700/80 bg-slate-900/95 p-2.5 shadow-2xl overflow-hidden group">
                <img
                  src={img}
                  alt="UNIDATA Advanced Piping Engineering Simulation & CAD Model"
                  className="w-full h-80 sm:h-[420px] object-cover object-center rounded-xl group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 to-transparent pointer-events-none" />
              </div>
            </div>

          </div>

          {/* 5-Feature Icon Bar matching Reference UI */}
          <div className="mt-16 pt-8 border-t border-slate-200 grid grid-cols-2 md:grid-cols-5 gap-4">
            <Link to="/services/piping-design-engineering" className="bg-white hover:bg-slate-50 border border-slate-200 hover:border-[#F97316] p-4 rounded-xl text-center flex flex-col items-center justify-center space-y-2 transition-all group shadow-sm">
              <Workflow className="w-6 h-6 text-[#F97316] group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-mono font-bold text-[#0A192F] tracking-wider uppercase">PIPING DESIGN & ENGINEERING</span>
            </Link>

            <Link to="/services/pipe-stress-analysis" className="bg-white hover:bg-slate-50 border border-slate-200 hover:border-[#F97316] p-4 rounded-xl text-center flex flex-col items-center justify-center space-y-2 transition-all group shadow-sm">
              <ShieldCheck className="w-6 h-6 text-[#F97316] group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-mono font-bold text-[#0A192F] tracking-wider uppercase">STRESS ANALYSIS</span>
            </Link>

            <Link to="/services/hydraulic-calculations" className="bg-white hover:bg-slate-50 border border-slate-200 hover:border-[#F97316] p-4 rounded-xl text-center flex flex-col items-center justify-center space-y-2 transition-all group shadow-sm">
              <Droplets className="w-6 h-6 text-[#F97316] group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-mono font-bold text-[#0A192F] tracking-wider uppercase">HYDRAULIC CALCULATIONS</span>
            </Link>

            <Link to="/services/process-surge-analysis" className="bg-white hover:bg-slate-50 border border-slate-200 hover:border-[#F97316] p-4 rounded-xl text-center flex flex-col items-center justify-center space-y-2 transition-all group shadow-sm">
              <Anchor className="w-6 h-6 text-[#F97316] group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-mono font-bold text-[#0A192F] tracking-wider uppercase">PROCESS & SURGE ANALYSIS</span>
            </Link>

            <Link to="/services/structural-design-engineering" className="bg-white hover:bg-slate-50 border border-slate-200 hover:border-[#F97316] p-4 rounded-xl text-center flex flex-col items-center justify-center space-y-2 transition-all group shadow-sm">
              <Boxes className="w-6 h-6 text-[#F97316] group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-mono font-bold text-[#0A192F] tracking-wider uppercase">STRUCTURAL SKID DESIGN</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. ENGINEERING EXCELLENCE SECTION */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-2">
              End-to-End Project Execution
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F]">
              Engineering Excellence for Industrial Projects
            </h2>
            <p className="text-slate-600 text-sm mt-3 leading-relaxed">
              UNIDATA Pte Ltd provides professional engineering and design services across oil and gas, petrochemical, marine, offshore, power, building and industrial sectors. With strong engineering capability and industry experience, we support projects from concept design through detailed engineering, construction support, and final documentation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl hover:border-[#F97316] transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-[#0A192F] text-[#F97316] flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                01
              </div>
              <h3 className="text-lg font-bold text-[#0A192F] mb-2">Concept Design</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Initial sizing, design basis establishment, feasibility evaluation, and preliminary routing and layout planning.
              </p>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl hover:border-[#F97316] transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-[#0A192F] text-[#F97316] flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                02
              </div>
              <h3 className="text-lg font-bold text-[#0A192F] mb-2">Detailed Engineering</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Complete 3D modelling, pipe stress calculation, hydraulics, structural frame design, FEA/CFD, and drawing extraction.
              </p>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl hover:border-[#F97316] transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-[#0A192F] text-[#F97316] flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                03
              </div>
              <h3 className="text-lg font-bold text-[#0A192F] mb-2">Construction Support</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Technical queries resolution, tie-in interface coordination, shop fabrication drawing support, and site clash fixes.
              </p>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl hover:border-[#F97316] transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-[#0A192F] text-[#F97316] flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                04
              </div>
              <h3 className="text-lg font-bold text-[#0A192F] mb-2">Final Documentation</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                As-built drawings, comprehensive calculation books, class submission reports, and material take-offs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE EXPERTISE SECTION (7 Cards) */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-2">
                Specialized Disciplines
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F]">
                Our Core Engineering Expertise
              </h2>
            </div>
            <Link 
              to="/services" 
              className="text-xs font-bold text-[#F97316] hover:text-orange-600 uppercase tracking-wider flex items-center gap-1 shrink-0"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_LIST.map((srv) => (
              <div 
                key={srv.slug}
                className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm hover:shadow-xl hover:border-[#F97316] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-mono font-black text-slate-300 group-hover:text-[#F97316] transition-colors">
                      {srv.number}
                    </span>
                    <div className="p-3 bg-slate-50 rounded-lg group-hover:bg-orange-50 transition-colors">
                      {getIcon(srv.iconName)}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#0A192F] mb-3 group-hover:text-[#F97316] transition-colors">
                    {srv.title}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed mb-6">
                    {srv.shortDescription}
                  </p>

                  <div className="space-y-1.5 mb-6">
                    {srv.keyCapabilities.slice(0, 3).map((cap, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-500">
                        <Check className="w-3.5 h-3.5 text-[#F97316]" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/services/${srv.slug}`}
                  className="w-full py-3 px-4 bg-slate-50 group-hover:bg-[#0A192F] group-hover:text-white text-[#0A192F] text-xs font-bold uppercase tracking-wider rounded text-center transition-all flex items-center justify-center gap-2"
                >
                  <span>View Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE UNIDATA (6 Feature Cards) */}
      <section className="py-20 bg-[#0A192F] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-20 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-2">
              Engineering Value
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Why Choose UNIDATA Engineering?
            </h2>
            <p className="text-slate-300 text-sm mt-3">
              We deliver practical design solutions focused on constructability, safety, and strict international code compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-xl hover:border-[#F97316] transition-all">
              <ShieldCheck className="w-8 h-8 text-[#F97316] mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Experienced Engineering Team</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Qualified piping, process, hydraulic, and structural engineers with extensive multi-industry project track records in Singapore and region.
              </p>
            </div>

            <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-xl hover:border-[#F97316] transition-all">
              <Boxes className="w-8 h-8 text-[#F97316] mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Practical Solutions for Fabrication</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Our designs prioritize constructability, maintenance access, transportability, and shop assembly efficiency to eliminate site rework.
              </p>
            </div>

            <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-xl hover:border-[#F97316] transition-all">
              <Workflow className="w-8 h-8 text-[#F97316] mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">International Codes Compliance</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Strict adherence to ASME (B31.3, B31.1), API, AISC, Eurocodes, and project specific design guidelines.
              </p>
            </div>

            <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-xl hover:border-[#F97316] transition-all">
              <Activity className="w-8 h-8 text-[#F97316] mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Efficient Delivery Timelines</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Agile engineering team structure ensuring rapid response times, timely drawing issues, and schedule compliance.
              </p>
            </div>

            <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-xl hover:border-[#F97316] transition-all">
              <Layers className="w-8 h-8 text-[#F97316] mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Greenfield & Brownfield Support</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Proven capability in new skid package design as well as complex brownfield modification and tie-in engineering.
              </p>
            </div>

            <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-xl hover:border-[#F97316] transition-all">
              <Cpu className="w-8 h-8 text-[#F97316] mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Integrated Multidiscipline Engineering</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Seamless coordination across piping layout, stress analysis, hydraulics, structural steel, FEA, and CFD simulations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-2">
              Sectors & Sectors
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F]">
              Industries We Serve
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              Delivering customized engineering packages tailored to specific industrial environments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_SECTORS.map((ind) => (
              <div 
                key={ind.id}
                className="p-6 bg-slate-50 border border-slate-200 rounded-xl hover:shadow-md hover:border-[#F97316] transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 bg-[#0A192F] rounded-lg">
                    {getIndustryIcon(ind.iconName)}
                  </div>
                  <h3 className="text-lg font-bold text-[#0A192F]">{ind.title}</h3>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  {ind.description}
                </p>
                <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-1.5">
                  {ind.applications.slice(0, 3).map((app, i) => (
                    <span key={i} className="text-[11px] font-mono bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ENGINEERING WORKFLOW */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-2">
              Structured Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F]">
              From Requirements to Final Deliverables
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              Our 5-step engineering process ensures accuracy, constructability, code compliance, and smooth coordination.
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {WORKFLOW_STEPS.map((step, idx) => (
              <div 
                key={step.number}
                className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-6 items-start hover:border-[#F97316] transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-[#0A192F] text-[#F97316] font-mono font-black text-xl flex items-center justify-center shrink-0">
                  {step.number}
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-[#0A192F]">{step.title}</h3>
                  <p className="text-slate-700 text-xs leading-relaxed">{step.description}</p>
                  <p className="text-slate-500 text-xs italic bg-slate-50 p-2.5 rounded border border-slate-100">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. COMMITMENT TO QUALITY */}
      <section className="py-16 bg-[#0A192F] text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block">
                Quality Assurance
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Committed to Engineering Quality and Client Satisfaction
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                UNIDATA Engineering is committed to delivering high-quality engineering services that meet client expectations, project specifications, and industry standards.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
                <div className="p-3 bg-slate-900 rounded border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-[#F97316] mb-1" />
                  <span className="text-xs font-bold text-white block">Technical Accuracy</span>
                </div>
                <div className="p-3 bg-slate-900 rounded border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-[#F97316] mb-1" />
                  <span className="text-xs font-bold text-white block">Clear Documentation</span>
                </div>
                <div className="p-3 bg-slate-900 rounded border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-[#F97316] mb-1" />
                  <span className="text-xs font-bold text-white block">Timely Delivery</span>
                </div>
                <div className="p-3 bg-slate-900 rounded border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-[#F97316] mb-1" />
                  <span className="text-xs font-bold text-white block">Constructible Design</span>
                </div>
                <div className="p-3 bg-slate-900 rounded border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-[#F97316] mb-1" />
                  <span className="text-xs font-bold text-white block">Practical Solutions</span>
                </div>
                <div className="p-3 bg-slate-900 rounded border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-[#F97316] mb-1" />
                  <span className="text-xs font-bold text-white block">Responsive Support</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-900/90 p-8 rounded-xl border border-slate-800 text-center space-y-6">
              <h3 className="text-xl font-bold text-white">Have an Engineering Project in Mind?</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Looking for reliable engineering support for your piping, process, hydraulic, structural, or analysis project? Let's discuss your requirements.
              </p>
              <div className="space-y-3 pt-2">
                <button
                  onClick={() => onOpenConsultation()}
                  className="w-full py-3.5 bg-[#F97316] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded transition-all shadow-md cursor-pointer"
                >
                  REQUEST A CONSULTATION
                </button>
                <Link
                  to="/contact-us"
                  className="w-full py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs uppercase tracking-wider rounded transition-all block text-center border border-slate-700"
                >
                  CONTACT UNIDATA
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
