import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="bg-[#F8FAFC] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
            <ShieldCheck className="w-8 h-8 text-[#F97316]" />
            <div>
              <h1 className="text-2xl font-extrabold text-[#0A192F]">Privacy Policy</h1>
              <p className="text-xs text-slate-500 font-mono">UNIDATA Pte Ltd • Singapore</p>
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <p>
              UNIDATA Pte Ltd (&quot;UNIDATA&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects the privacy of our clients, EPC partners, and website visitors. This Privacy Policy outlines how we collect, use, process, and protect information submitted to our engineering website (www.unidataengineering.com).
            </p>

            <h3 className="text-base font-bold text-[#0A192F] pt-2">1. Information We Collect</h3>
            <p>
              When you submit a project enquiry or contact us via our website, we collect information including your full name, company name, email address, telephone number, country of operation, project type, required engineering service, and project scope details.
            </p>

            <h3 className="text-base font-bold text-[#0A192F] pt-2">2. How We Use Your Information</h3>
            <p>
              We use the information provided solely for:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Reviewing your project requirements and issuing engineering proposals.</li>
              <li>Communicating with you regarding technical queries and calculation scopes.</li>
              <li>Fulfilling engineering deliverables and contractual obligations.</li>
              <li>Maintaining administrative and project records in Singapore.</li>
            </ul>

            <h3 className="text-base font-bold text-[#0A192F] pt-2">3. Technical Confidentiality & Non-Disclosure</h3>
            <p>
              All engineering design basis specifications, 3D CAD models, P&amp;ID drawings, calculation books, and project communications shared with UNIDATA are treated with strict professional confidentiality. We do not sell, trade, or rent personal or project data to third parties.
            </p>

            <h3 className="text-base font-bold text-[#0A192F] pt-2">4. Data Security</h3>
            <p>
              We implement technical and organizational measures to safeguard your information against unauthorized access, loss, or misuse. Form submissions are transmitted over encrypted protocols directly to our secure engineering mail server at info@unidataengineering.com.
            </p>

            <h3 className="text-base font-bold text-[#0A192F] pt-2">5. Contact Information</h3>
            <p>
              If you have any questions regarding this Privacy Policy or wish to request data updates, please contact us at:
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
