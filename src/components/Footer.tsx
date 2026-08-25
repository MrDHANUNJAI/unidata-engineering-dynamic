import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, ShieldCheck, ArrowRight } from 'lucide-react';
import { SERVICES_LIST } from '../data/servicesData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#071120] text-slate-300 border-t border-slate-800">
      {/* Upper Footer CTA Strip */}
      <div className="bg-[#0A192F] border-b border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Have an Engineering Project in Mind?
            </h4>
            <p className="text-slate-400 text-sm max-w-xl">
              Looking for reliable engineering support for your piping, process, hydraulic, structural, FEA, or CFD project?
            </p>
          </div>
          <Link
            to="/contact-us"
            className="px-6 py-3.5 bg-[#F97316] hover:bg-orange-600 text-white font-bold text-xs tracking-wider uppercase rounded shadow-lg transition-all flex items-center gap-2 shrink-0"
          >
            <span>DISCUSS YOUR PROJECT</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Company Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-[#0A192F] border-2 border-[#F97316] flex items-center justify-center font-black text-white text-base">
              <span className="text-[#F97316]">UNI</span>
            </div>
            <span className="font-extrabold text-xl tracking-wider text-white font-mono">
              UNIDATA<span className="text-[#F97316]">.</span>
            </span>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Reliable Engineering Solutions for Piping, Process, Hydraulic, and Structural Systems.
          </p>
          <p className="text-slate-400 text-xs leading-relaxed">
            Specialized engineering consultancy serving EPC contractors, plant owners, equipment suppliers, and fabricators across Singapore and international industrial sectors.
          </p>
          <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-[#F97316]" />
            <span>Industrial Code & Technical Compliance</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h5 className="text-xs font-bold uppercase tracking-widest text-[#F97316] mb-4">
            Navigation
          </h5>
          <ul className="space-y-2.5 text-xs">
            <li>
              <Link to="/" className="hover:text-[#F97316] transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/about-us" className="hover:text-[#F97316] transition-colors">About Us</Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-[#F97316] transition-colors">Engineering Services</Link>
            </li>
            <li>
              <Link to="/capabilities" className="hover:text-[#F97316] transition-colors">Engineering Capabilities</Link>
            </li>
            <li>
              <Link to="/deliverables-standards" className="hover:text-[#F97316] transition-colors">Deliverables & Standards</Link>
            </li>
            <li>
              <Link to="/sectors" className="hover:text-[#F97316] transition-colors">Sectors & Applications</Link>
            </li>
            <li>
              <Link to="/our-approach" className="hover:text-[#F97316] transition-colors">Our Engineering Approach</Link>
            </li>
            <li>
              <Link to="/contact-us" className="hover:text-[#F97316] transition-colors">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Services Links */}
        <div>
          <h5 className="text-xs font-bold uppercase tracking-widest text-[#F97316] mb-4">
            Specialized Services
          </h5>
          <ul className="space-y-2.5 text-xs">
            {SERVICES_LIST.map((srv) => (
              <li key={srv.slug}>
                <Link to={`/services/${srv.slug}`} className="hover:text-[#F97316] transition-colors flex items-center gap-1.5">
                  <span className="text-[#F97316] font-mono text-[10px]">{srv.number}</span>
                  <span>{srv.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info Column */}
        <div>
          <h5 className="text-xs font-bold uppercase tracking-widest text-[#F97316] mb-4">
            Contact Information
          </h5>
          <div className="space-y-3 text-xs text-slate-300">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">UNIDATA Pte Ltd</strong>
                <span className="text-slate-400">79C, Jalan Senang, Singapore 418422</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#F97316] shrink-0" />
              <a href="mailto:info@unidataengineering.com" className="hover:text-white transition-colors">
                info@unidataengineering.com
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
              <a href="tel:+6584298961" className="hover:text-white transition-colors font-mono">
                +65 84298961
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-[#F97316] shrink-0" />
              <a href="https://www.unidataengineering.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                www.unidataengineering.com
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="bg-[#050B14] py-6 border-t border-slate-900 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} UNIDATA Pte Ltd. All rights reserved. Registered in Singapore.
          </div>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
