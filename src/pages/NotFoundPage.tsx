import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] bg-[#0A192F] text-white flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid-dark opacity-30 pointer-events-none" />

      <div className="max-w-md w-full text-center space-y-6 relative z-10 bg-slate-900/90 border border-slate-800 p-8 sm:p-10 rounded-2xl shadow-2xl">
        <div className="w-16 h-16 bg-slate-800 text-[#F97316] rounded-xl flex items-center justify-center mx-auto border border-slate-700">
          <Compass className="w-8 h-8 animate-spin-slow" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-[#F97316] uppercase tracking-widest">
            ERROR 404
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Engineering Path Not Found
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
            The page or engineering document you&apos;re looking for could not be found. It may have been relocated or updated.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row gap-3">
          <Link
            to="/"
            className="flex-1 py-3 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>BACK TO HOME</span>
          </Link>
          <Link
            to="/services"
            className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2"
          >
            <span>VIEW SERVICES</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
