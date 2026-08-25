import React from 'react';
import { FileText } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <div className="bg-[#F8FAFC] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
            <FileText className="w-8 h-8 text-[#F97316]" />
            <div>
              <h1 className="text-2xl font-extrabold text-[#0A192F]">Terms & Conditions</h1>
              <p className="text-xs text-slate-500 font-mono">UNIDATA Pte Ltd • Singapore</p>
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <p>
              Welcome to the corporate website of UNIDATA Pte Ltd (&quot;UNIDATA&quot;). By accessing or using our website (www.unidataengineering.com), you agree to comply with and be bound by the following Terms &amp; Conditions.
            </p>

            <h3 className="text-base font-bold text-[#0A192F] pt-2">1. Scope of Website Content</h3>
            <p>
              The content provided on this website is for informational purposes regarding UNIDATA&apos;s piping design, pipe stress analysis, hydraulic calculations, surge studies, structural engineering, FEA, and CFD capabilities. It does not constitute a formal engineering opinion or binding contract until an official engineering agreement or purchase order is executed.
            </p>

            <h3 className="text-base font-bold text-[#0A192F] pt-2">2. Intellectual Property Rights</h3>
            <p>
              All trademarks, logos, engineering text, 3D renderings, graphics, and technical content displayed on this website are the property of UNIDATA Pte Ltd or its licensors. Unauthorized reproduction, modification, or distribution is prohibited without prior written consent.
            </p>

            <h3 className="text-base font-bold text-[#0A192F] pt-2">3. Codes & Engineering Specifications</h3>
            <p>
              Final applicable design codes (such as ASME, API, AISC, Eurocode) and engineering specifications are determined based on specific project contracts, client requirements, and location guidelines agreed upon during official project engagement.
            </p>

            <h3 className="text-base font-bold text-[#0A192F] pt-2">4. Governing Law</h3>
            <p>
              These Terms &amp; Conditions are governed by and construed in accordance with the laws of Singapore.
            </p>

            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs font-mono text-[#0A192F]">
              UNIDATA Pte Ltd<br />
              Singapore<br />
              Email: info@unidataengineering.com<br />
              Phone: +65 84298961
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
