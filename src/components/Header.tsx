import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Compass, Phone, Mail } from 'lucide-react';
import { SERVICES_LIST } from '../data/servicesData';
import logo from '../../logo.png';

interface HeaderProps {
  onOpenConsultation: (service?: string) => void;
  onOpenCadViewer?: (modelId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenConsultation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [standardsDropdownOpen, setStandardsDropdownOpen] = useState(false);
  const [mobileServicesAccordionOpen, setMobileServicesAccordionOpen] = useState(false);
  const [mobileStandardsAccordionOpen, setMobileStandardsAccordionOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setStandardsDropdownOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      {/* Main Floating Header in Pure Royal White Gradient */}
      <div className="w-full relative z-50">
        <header 
          className={`fixed left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ${
            scrolled 
              ? 'top-2 w-[calc(100%-1.5rem)] max-w-7xl py-2 px-6 shadow-xl bg-gradient-to-r from-white via-[#FAFBFD] to-[#F1F5F9]/95 border border-slate-200/80 rounded-full' 
              : 'top-6 w-[calc(100%-2rem)] max-w-7xl py-3.5 px-6 shadow-lg bg-gradient-to-r from-white via-[#F8FAFC]/95 to-[#EBF0F6]/95 border border-slate-100 rounded-full'
          } backdrop-blur-md text-slate-800`}
        >
          <div className="flex items-center justify-between">
            
            {/* Brand logo */}
            <Link to="/" className="flex items-center group" aria-label="Unidata home">
              <img
                src={logo}
                alt="Unidata Pte. Ltd."
                className="h-12 sm:h-14 w-auto object-contain transition-transform group-hover:scale-[1.02]"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1.5 text-xs xl:text-sm font-bold uppercase tracking-wider">
              <Link 
                to="/" 
                className={`px-3 py-2 rounded-full transition-all ${
                  isActive('/') && location.pathname === '/' 
                    ? 'text-[#F97316] bg-slate-100/90 shadow-sm' 
                    : 'text-[#0A192F]/85 hover:text-[#F97316] hover:bg-slate-50/70'
                }`}
              >
                Home
              </Link>

              <Link 
                to="/about-us" 
                className={`px-3 py-2 rounded-full transition-all ${
                  isActive('/about-us') 
                    ? 'text-[#F97316] bg-slate-100/90 shadow-sm' 
                    : 'text-[#0A192F]/85 hover:text-[#F97316] hover:bg-slate-50/70'
                }`}
              >
                About Us
              </Link>

              {/* Services Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setServicesDropdownOpen(true)}
                onMouseLeave={() => setServicesDropdownOpen(false)}
              >
                <Link 
                  to="/services" 
                  className={`px-3 py-2 rounded-full transition-all flex items-center gap-1 ${
                    isActive('/services') 
                      ? 'text-[#F97316] bg-slate-100/90 shadow-sm' 
                      : 'text-[#0A192F]/85 hover:text-[#F97316] hover:bg-slate-50/70'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesDropdownOpen ? 'rotate-180 text-[#F97316]' : ''}`} />
                </Link>

                {/* Dropdown Menu */}
                {servicesDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-[850px] max-w-[90vw] pt-2 z-50 animate-fadeIn text-left">
                    <div className="bg-white border border-slate-200 rounded-3xl shadow-2xl p-4">
                      <div className="px-3 pb-2 mb-3 text-[10px] font-bold text-[#F97316] tracking-widest uppercase border-b border-slate-100 flex justify-between items-center">
                        <span>ENGINEERING SERVICES</span>
                        <Link 
                          to="/services"
                          className="hover:text-orange-600 flex items-center gap-1 text-[9px]"
                        >
                          <span>VIEW ALL SERVICES</span>
                          <span>→</span>
                        </Link>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        {SERVICES_LIST.map((srv) => (
                          <Link
                            key={srv.slug}
                            to={`/services/${srv.slug}`}
                            className="px-4 py-2 rounded-full border border-slate-200/80 bg-slate-50 hover:bg-[#F97316] hover:text-white hover:border-[#F97316] text-xs font-bold text-[#0A192F]/90 transition-all duration-200 shadow-sm hover:shadow-md text-center"
                          >
                            {srv.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Deliverables & Standards Dropdown (Combining Capabilities, Sectors, and Our Approach) */}
              <div 
                className="relative"
                onMouseEnter={() => setStandardsDropdownOpen(true)}
                onMouseLeave={() => setStandardsDropdownOpen(false)}
              >
                <Link 
                  to="/deliverables-standards" 
                  className={`px-3 py-2 rounded-full transition-all flex items-center gap-1 ${
                    isActive('/deliverables-standards') || isActive('/capabilities') || isActive('/sectors') || isActive('/our-approach')
                      ? 'text-[#F97316] bg-slate-100/90 shadow-sm' 
                      : 'text-[#0A192F]/85 hover:text-[#F97316] hover:bg-slate-50/70'
                  }`}
                >
                  <span>Deliverables & Standards</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${standardsDropdownOpen ? 'rotate-180 text-[#F97316]' : ''}`} />
                </Link>

                {/* Dropdown Menu */}
                {standardsDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-[850px] max-w-[90vw] pt-2 z-50 animate-fadeIn text-left">
                    <div className="bg-white border border-slate-200 rounded-3xl shadow-2xl p-4">
                      <div className="px-3 pb-2 mb-3 text-[10px] font-bold text-[#F97316] tracking-widest uppercase border-b border-slate-100 flex justify-between items-center">
                        <span>QUALITY & ENGINEERING COMPLIANCE HUB</span>
                        <Link 
                          to="/deliverables-standards"
                          className="hover:text-orange-600 flex items-center gap-1 text-[9px]"
                        >
                          <span>VIEW STANDARDS</span>
                          <span>→</span>
                        </Link>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <Link
                          to="/deliverables-standards"
                          className="px-4 py-2 rounded-full border border-slate-200/80 bg-slate-50 hover:bg-[#F97316] hover:text-white hover:border-[#F97316] text-xs font-bold text-[#0A192F]/90 transition-all duration-200 shadow-sm hover:shadow-md text-center"
                        >
                          Deliverables & Standards
                        </Link>

                        <Link
                          to="/capabilities"
                          className="px-4 py-2 rounded-full border border-slate-200/80 bg-slate-50 hover:bg-[#F97316] hover:text-white hover:border-[#F97316] text-xs font-bold text-[#0A192F]/90 transition-all duration-200 shadow-sm hover:shadow-md text-center"
                        >
                          Capabilities
                        </Link>

                        <Link
                          to="/sectors"
                          className="px-4 py-2 rounded-full border border-slate-200/80 bg-slate-50 hover:bg-[#F97316] hover:text-white hover:border-[#F97316] text-xs font-bold text-[#0A192F]/90 transition-all duration-200 shadow-sm hover:shadow-md text-center"
                        >
                          Sectors & Applications
                        </Link>

                        <Link
                          to="/our-approach"
                          className="px-4 py-2 rounded-full border border-slate-200/80 bg-slate-50 hover:bg-[#F97316] hover:text-white hover:border-[#F97316] text-xs font-bold text-[#0A192F]/90 transition-all duration-200 shadow-sm hover:shadow-md text-center"
                        >
                          Our Approach
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link 
                to="/contact-us" 
                className={`px-3 py-2 rounded-full transition-all ${
                  isActive('/contact-us') 
                    ? 'text-[#F97316] bg-slate-100/90 shadow-sm' 
                    : 'text-[#0A192F]/85 hover:text-[#F97316] hover:bg-slate-50/70'
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Desktop Right CTA in Orange Pill format matching user reference */}
            <div className="hidden lg:flex items-center space-x-3">
              <button
                onClick={() => onOpenConsultation()}
                className="px-6 py-2.5 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-md hover:shadow-orange-500/20 flex items-center gap-2 cursor-pointer border border-[#F97316]"
              >
                <span>GET IN TOUCH</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={() => onOpenConsultation()}
                className="px-3.5 py-1.5 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-bold rounded-full uppercase tracking-wider shadow-sm transition-colors"
              >
                TOUCH
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-700 hover:text-[#F97316] bg-slate-100/80 rounded-full focus:outline-none border border-slate-200/60"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Drawer - beautiful overlay matching white style */}
          {mobileMenuOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 border border-slate-200 rounded-3xl p-5 shadow-2xl text-slate-800 space-y-2 animate-fadeIn max-h-[75vh] overflow-y-auto">
              <Link
                to="/"
                className="block px-4 py-2.5 text-sm font-bold text-[#0A192F] hover:bg-slate-50 rounded-xl"
              >
                Home
              </Link>

              <Link
                to="/about-us"
                className="block px-4 py-2.5 text-sm font-bold text-[#0A192F] hover:bg-slate-50 rounded-xl"
              >
                About Us
              </Link>

              {/* Mobile Accordion for Services */}
              <div>
                <button
                  onClick={() => setMobileServicesAccordionOpen(!mobileServicesAccordionOpen)}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-bold text-[#0A192F] hover:bg-slate-50 rounded-xl"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesAccordionOpen ? 'rotate-180 text-[#F97316]' : ''}`} />
                </button>

                {mobileServicesAccordionOpen && (
                  <div className="pl-4 pr-2 py-1.5 space-y-1 bg-slate-50/80 rounded-xl my-1 border-l-2 border-[#F97316]">
                    <Link
                      to="/services"
                      className="block px-3 py-1.5 text-[10px] font-bold text-[#F97316] uppercase tracking-wider"
                    >
                      View All Services Hub →
                    </Link>
                    {SERVICES_LIST.map((srv) => (
                      <Link
                        key={srv.slug}
                        to={`/services/${srv.slug}`}
                        className="block px-3 py-2 text-xs text-slate-700 hover:text-[#F97316] hover:bg-slate-100 rounded-lg"
                      >
                        <span className="text-[10px] font-mono text-[#F97316] font-bold mr-2">{srv.number}</span>
                        {srv.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Accordion for Deliverables & Standards (Combining Capabilities, Sectors, and Our Approach) */}
              <div>
                <button
                  onClick={() => setMobileStandardsAccordionOpen(!mobileStandardsAccordionOpen)}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-bold text-[#0A192F] hover:bg-slate-50 rounded-xl"
                >
                  <span>Deliverables & Standards</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileStandardsAccordionOpen ? 'rotate-180 text-[#F97316]' : ''}`} />
                </button>

                {mobileStandardsAccordionOpen && (
                  <div className="pl-4 pr-2 py-1.5 space-y-1 bg-slate-50/80 rounded-xl my-1 border-l-2 border-[#F97316]">
                    <Link
                      to="/deliverables-standards"
                      className="block px-3 py-2 text-xs text-slate-700 hover:text-[#F97316] hover:bg-slate-100 rounded-lg"
                    >
                      Deliverables & Standards
                    </Link>
                    <Link
                      to="/capabilities"
                      className="block px-3 py-2 text-xs text-slate-700 hover:text-[#F97316] hover:bg-slate-100 rounded-lg"
                    >
                      Capabilities
                    </Link>
                    <Link
                      to="/sectors"
                      className="block px-3 py-2 text-xs text-slate-700 hover:text-[#F97316] hover:bg-slate-100 rounded-lg"
                    >
                      Sectors
                    </Link>
                    <Link
                      to="/our-approach"
                      className="block px-3 py-2 text-xs text-slate-700 hover:text-[#F97316] hover:bg-slate-100 rounded-lg"
                    >
                      Our Approach
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/contact-us"
                className="block px-4 py-2.5 text-sm font-bold text-[#0A192F] hover:bg-slate-50 rounded-xl"
              >
                Contact Us
              </Link>

              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full py-3 bg-[#F97316] hover:bg-orange-600 text-white font-bold text-center rounded-2xl uppercase tracking-wider text-xs shadow-md"
                >
                  GET IN TOUCH WITH UNIDATA
                </button>
              </div>
            </div>
          )}
        </header>
      </div>
    </>
  );
};
