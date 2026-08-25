import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ShieldCheck, ArrowRight, Layers } from 'lucide-react';

interface CapabilitiesPageProps {
  onOpenConsultation: () => void;
}

export const CapabilitiesPage: React.FC<CapabilitiesPageProps> = ({ onOpenConsultation }) => {
  const capabilitiesMatrix = [
    {
      discipline: 'Piping Design & Engineering',
      slug: 'piping-design-engineering',
      capabilities: ['Layout development', '3D modelling', 'Isometrics extraction', 'Pipe supports', 'Material take-off (MTO)'],
      software: 'PDMS / E3D / CADWorx / Navisworks'
    },
    {
      discipline: 'Pipe Stress Analysis',
      slug: 'pipe-stress-analysis',
      capabilities: ['Static analysis', 'Thermal expansion', 'Nozzle loads evaluation', 'Support optimization', 'Spring hanger selection'],
      software: 'CAESAR II / Pipe Stress Engines'
    },
    {
      discipline: 'Hydraulic Calculations',
      slug: 'hydraulic-calculations',
      capabilities: ['Line sizing', 'Pressure drop', 'Pump head calculation', 'Flow verification', 'Utility network check'],
      software: 'AFT Fathom / AFT Arrow / Pipe Flow'
    },
    {
      discipline: 'Process & Surge Analysis',
      slug: 'process-surge-analysis',
      capabilities: ['Process calculations', 'Surge analysis (Water hammer)', 'Transient studies', 'P&ID review', 'ESD scenario evaluation'],
      software: 'AFT Impulse / Process Simulators'
    },
    {
      discipline: 'Structural Design & Engineering',
      slug: 'structural-design-engineering',
      capabilities: ['Skid 3D modelling', 'Base frame design', 'Lifting checks', 'Structural calculations', 'DfMA modules'],
      software: 'STAAD.Pro / Tekla / AutoCAD'
    },
    {
      discipline: 'Finite Element Analysis (FEA)',
      slug: 'finite-element-analysis',
      capabilities: ['Structural analysis', 'Thermal stress', 'Fatigue assessment', 'Buckling analysis', 'Modal/vibration', 'Contact simulation', 'Lifting/transportation', 'Optimization'],
      software: 'ANSYS FEA / Abaqus / SolidWorks FEA'
    },
    {
      discipline: 'Computational Fluid Dynamics (CFD)',
      slug: 'computational-fluid-dynamics',
      capabilities: ['Flow distribution', 'Pressure loss', 'Velocity vectors', 'Heat transfer', 'Multiphase flow', 'Mixing & dispersion', 'Erosion mapping', 'Ventilation & cooling'],
      software: 'ANSYS Fluent / CFD Solvers'
    }
  ];

  return (
    <div className="bg-[#F8FAFC]">
      
      {/* Hero Header */}
      <section className="relative bg-white text-[#0A192F] pt-40 pb-16 lg:pt-48 lg:pb-24 border-b border-slate-200 -mt-28 overflow-hidden">
        {/* Background Image of Refinery Plant */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 pointer-events-none"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80')" 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-slate-50/90 to-slate-50" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl">
          <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block mb-3">
            TECHNICAL CAPABILITY MATRIX
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 text-[#0A192F]">
            Integrated Multidiscipline Engineering Support
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            UNIDATA Engineering provides coordinated engineering solutions across piping, process, hydraulic, structural, FEA and CFD disciplines.
          </p>
        </div>
      </section>

      {/* Intro Feature Block with Image 1 */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-[#F97316] text-xs font-mono font-bold uppercase tracking-widest block">
                Integrated Capabilities
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F]">
                Streamlined Design-to-Simulation Execution
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                By integrating 3D CAD modeling with FEA structural calculation, ASME B31.3 pipe stress, and CFD flow analysis, we identify and resolve design interferences and stress concentration points before they reach the fabrication shop.
              </p>
              <p className="text-slate-500 text-xs">
                This unified workflow speeds up Class approval submissions and eliminates expensive field modifications or structural re-work during skid installation.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80" 
                alt="Piping and layout design assembly" 
                className="w-full h-56 object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Matrix Table */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden mb-12">
            <div className="bg-[#0A192F] text-white p-6 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Layers className="w-6 h-6 text-[#F97316]" />
                <h2 className="text-xl font-bold">Multidiscipline Engineering Matrix</h2>
              </div>
              <span className="text-xs font-mono text-[#F97316] bg-slate-800 px-3 py-1 rounded hidden sm:inline-block">
                SINGAPORE CONSULTANCY
              </span>
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 text-xs uppercase font-bold tracking-wider">
                    <th className="py-4 px-6">Engineering Discipline</th>
                    <th className="py-4 px-6">Core Capabilities & Scope</th>
                    <th className="py-4 px-6">Industry Tools / Standard</th>
                    <th className="py-4 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs text-slate-700 font-sans">
                  {capabilitiesMatrix.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-6 font-bold text-[#0A192F] text-sm">
                        <Link to={`/services/${item.slug}`} className="hover:text-[#F97316] transition-colors">
                          {item.discipline}
                        </Link>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex flex-wrap gap-1.5">
                          {item.capabilities.map((cap, cIdx) => (
                            <span key={cIdx} className="bg-slate-100 text-slate-800 px-2.5 py-1 rounded text-[11px] font-medium border border-slate-200">
                              {cap}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-6 font-mono text-slate-500 text-[11px]">
                        {item.software}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Link
                          to={`/services/${item.slug}`}
                          className="inline-flex items-center gap-1 text-[#F97316] hover:text-orange-600 font-bold"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile / Tablet Responsive Cards */}
            <div className="lg:hidden p-4 space-y-4 bg-slate-50">
              {capabilitiesMatrix.map((item, idx) => (
                <div key={idx} className="bg-white p-5 rounded-lg border border-slate-200 space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-[#0A192F] text-base">{item.discipline}</h3>
                    <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      {item.software}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      Capabilities:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {item.capabilities.map((cap, cIdx) => (
                        <span key={cIdx} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px]">
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-slate-100 text-right">
                    <Link
                      to={`/services/${item.slug}`}
                      className="text-xs font-bold text-[#F97316] uppercase tracking-wider inline-flex items-center gap-1"
                    >
                      <span>Explore Discipline →</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Section with Image 2: Engineering Design Verifications */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white p-8 rounded-xl border border-slate-200 shadow-sm mb-12">
            <div className="md:col-span-4 rounded-lg overflow-hidden border border-slate-100 shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=800&q=80" 
                alt="CAD model finite element simulation rendering and drafting" 
                className="w-full h-48 object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:col-span-8 space-y-3">
              <span className="text-[#F97316] text-[10px] font-mono font-bold uppercase tracking-widest block">
                Quality Assurance & Code Compliance
              </span>
              <h3 className="text-xl font-extrabold text-[#0A192F]">
                Rigorous Engineering Validation
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                We perform finite element analysis (FEA) on structural skid base frames, lifting lugs, and equipment anchorages. Operating loads are combined in static and dynamic analysis models following ASME, API, and AISC standards to confirm maximum stresses and deflections are well within permissible codes.
              </p>
            </div>
          </div>

          {/* Capabilities Summary Callout */}
          <div className="bg-[#0A192F] text-white p-8 sm:p-10 rounded-xl border border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-2">
              <h3 className="text-xl font-bold">Integrated Project Engineering Proposals</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Whether you need a standalone pipe stress calculation report or a full multi-disciplinary Skid package engineering bundle, UNIDATA adapts to your scope.
              </p>
            </div>
            <div className="md:col-span-4 text-left md:text-right">
              <button
                onClick={onOpenConsultation}
                className="px-6 py-3.5 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider rounded transition-colors shadow-md cursor-pointer"
              >
                REQUEST TECHNICAL PROPOSAL
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
