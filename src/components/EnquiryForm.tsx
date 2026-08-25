import React, { useEffect, useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Lock,
} from 'lucide-react';
import { ProjectEnquiryData } from '../types';

interface EnquiryFormProps {
  initialService?: string;
  onSuccessClose?: () => void;
  title?: string;
  subtitle?: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  initialService = '',
  onSuccessClose,
  title = 'Project Enquiry Form',
  subtitle = 'Fill in your engineering project details below. Our technical team will review your requirements and respond promptly.',
}) => {
  const [formData, setFormData] = useState<ProjectEnquiryData>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    projectType: 'New Project',
    serviceRequired:
      initialService || 'Piping Design & Engineering',
    projectDescription: '',
    expectedTimeline: '1-3 Months',
    additionalInfo: '',
  });

  const [loading, setLoading] = useState(false);

  const [successResponse, setSuccessResponse] = useState<{
    message: string;
    enquiryId?: string;
  } | null>(null);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({
        ...prev,
        serviceRequired: initialService,
      }));
    }
  }, [initialService]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrorMessage(null);
    setSuccessResponse(null);

    if (
      !formData.fullName.trim() ||
      !formData.companyName.trim() ||
      !formData.email.trim() ||
      !formData.projectDescription.trim()
    ) {
      setErrorMessage(
        'Please fill in all required fields before submitting the enquiry.'
      );
      return;
    }

    setLoading(true);

    try {
      /*
       * FormSubmit sends the complete form directly
       * to info@unidataengineering.com.
       *
       * No SMTP host
       * No SMTP port
       * No email password
       * No backend server
       */

      const response = await fetch(
        'https://formsubmit.co/ajax/info@unidataengineering.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `New UNIDATA Project Enquiry - ${
              formData.serviceRequired || 'General Enquiry'
            }`,

            _template: 'table',

            _captcha: 'true',

            _replyto: formData.email,

            fullName: formData.fullName,

            companyName: formData.companyName,

            email: formData.email,

            phone: formData.phone || 'N/A',

            country: formData.country || 'N/A',

            projectType: formData.projectType,

            serviceRequired:
              formData.serviceRequired || 'General Engineering Enquiry',

            expectedTimeline:
              formData.expectedTimeline || 'N/A',

            projectDescription: formData.projectDescription,

            additionalInfo:
              formData.additionalInfo || 'N/A',

            /*
             * Complete enquiry copy
             */
            completeEnquiry: `
UNIDATA ENGINEERING PROJECT ENQUIRY

----------------------------------------
CONTACT DETAILS
----------------------------------------

Full Name:
${formData.fullName}

Company:
${formData.companyName}

Email:
${formData.email}

Phone:
${formData.phone || 'N/A'}

Country / Region:
${formData.country || 'N/A'}


----------------------------------------
PROJECT DETAILS
----------------------------------------

Project Type:
${formData.projectType}

Service Required:
${formData.serviceRequired}

Expected Project Timeline:
${formData.expectedTimeline}


----------------------------------------
PROJECT DESCRIPTION & SCOPE
----------------------------------------

${formData.projectDescription}


----------------------------------------
ADDITIONAL INFORMATION
----------------------------------------

${formData.additionalInfo || 'N/A'}


----------------------------------------
END OF ENQUIRY
----------------------------------------
            `.trim(),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || result.success !== 'true') {
        throw new Error(
          result.message || 'Unable to submit the enquiry.'
        );
      }

      setSuccessResponse({
        message:
          'Thank you! Your enquiry has been submitted successfully. Our engineering team will review your requirements and respond promptly.',
        enquiryId: `UNI-${Date.now()
          .toString(36)
          .toUpperCase()}`,
      });

      /*
       * Reset form after successful submission
       */
      setFormData({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        country: '',
        projectType: 'New Project',
        serviceRequired:
          initialService || 'Piping Design & Engineering',
        projectDescription: '',
        expectedTimeline: '1-3 Months',
        additionalInfo: '',
      });
    } catch (error: any) {
      console.error('Enquiry submission error:', error);

      setErrorMessage(
        error?.message ||
          'Unable to send your enquiry. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden">

      {/* HEADER */}
      <div className="bg-[#0A192F] text-white p-6 sm:p-8 border-b border-slate-800">

        <span className="inline-block text-[#F97316] text-xs font-bold tracking-widest uppercase mb-2">
          UNIDATA Engineering Inquiry
        </span>

        <h3 className="text-2xl font-bold tracking-tight text-white mb-2">
          {title}
        </h3>

        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          {subtitle}
        </p>

      </div>

      {/* CONTENT */}
      <div className="p-6 sm:p-8">

        {successResponse ? (

          /* SUCCESS */
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 text-center space-y-4 my-4">

            <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />

            <div>

              <h4 className="text-xl font-bold text-emerald-900 mb-1">
                Enquiry Submitted Successfully
              </h4>

              {successResponse.enquiryId && (
                <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-mono px-3 py-1 rounded-full mb-3">
                  Reference ID: {successResponse.enquiryId}
                </span>
              )}

              <p className="text-emerald-800 text-sm max-w-lg mx-auto leading-relaxed">
                {successResponse.message}
              </p>

            </div>

            <div className="pt-2 flex justify-center gap-3">

              <button
                type="button"
                onClick={() => setSuccessResponse(null)}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm"
              >
                Submit Another Enquiry
              </button>

              {onSuccessClose && (
                <button
                  type="button"
                  onClick={onSuccessClose}
                  className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 text-sm font-semibold rounded-lg transition-colors"
                >
                  Close
                </button>
              )}

            </div>

          </div>

        ) : (

          /* FORM */
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* ERROR */}
            {errorMessage && (
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg flex items-start gap-3">

                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />

                <p className="text-amber-800 text-sm">
                  {errorMessage}
                </p>

              </div>
            )}

            {/* BASIC DETAILS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* FULL NAME */}
              <div>

                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Full Name{' '}
                  <span className="text-amber-600">*</span>
                </label>

                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. David Tan"
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:bg-white transition"
                />

              </div>

              {/* COMPANY */}
              <div>

                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Company Name{' '}
                  <span className="text-amber-600">*</span>
                </label>

                <input
                  type="text"
                  name="companyName"
                  required
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g. Apex Engineering Pte Ltd"
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:bg-white transition"
                />

              </div>

              {/* EMAIL */}
              <div>

                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Email Address{' '}
                  <span className="text-amber-600">*</span>
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. david.tan@apex.com"
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:bg-white transition"
                />

              </div>

              {/* PHONE */}
              <div>

                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +65 9123 4567"
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:bg-white transition"
                />

              </div>

              {/* COUNTRY */}
              <div>

                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Country / Region
                </label>

                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="e.g. Singapore"
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:bg-white transition"
                />

              </div>

              {/* PROJECT TYPE */}
              <div>

                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Project Type{' '}
                  <span className="text-amber-600">*</span>
                </label>

                <select
                  name="projectType"
                  required
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:bg-white transition"
                >
                  <option value="New Project">
                    New Project
                  </option>

                  <option value="Existing Facility">
                    Existing Facility
                  </option>

                  <option value="Brownfield Modification">
                    Brownfield Modification
                  </option>

                  <option value="Greenfield Project">
                    Greenfield Project
                  </option>

                  <option value="Skid Package">
                    Skid Package
                  </option>

                  <option value="Offshore / Marine">
                    Offshore / Marine
                  </option>

                  <option value="Industrial Plant">
                    Industrial Plant
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>

              </div>

            </div>

            {/* SERVICE + TIMELINE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* SERVICE */}
              <div>

                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Service Required{' '}
                  <span className="text-amber-600">*</span>
                </label>

                <select
                  name="serviceRequired"
                  required
                  value={formData.serviceRequired}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:bg-white font-semibold text-[#0A192F] transition"
                >
                  <option value="Piping Design & Engineering">
                    Piping Design & Engineering
                  </option>

                  <option value="Pipe Stress Analysis">
                    Pipe Stress Analysis
                  </option>

                  <option value="Hydraulic Calculations">
                    Hydraulic Calculations
                  </option>

                  <option value="Process & Surge Analysis">
                    Process & Surge Analysis
                  </option>

                  <option value="Structural Design & Engineering">
                    Structural Design & Engineering
                  </option>

                  <option value="Finite Element Analysis (FEA)">
                    Finite Element Analysis (FEA)
                  </option>

                  <option value="Computational Fluid Dynamics (CFD)">
                    Computational Fluid Dynamics (CFD)
                  </option>

                  <option value="Multiple Services / Integrated Engineering">
                    Multiple Services / Integrated Engineering
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>

              {/* TIMELINE */}
              <div>

                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Expected Project Timeline
                </label>

                <select
                  name="expectedTimeline"
                  value={formData.expectedTimeline}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:bg-white transition"
                >
                  <option value="Immediate (< 1 Month)">
                    Immediate (&lt; 1 Month)
                  </option>

                  <option value="1-3 Months">
                    1-3 Months
                  </option>

                  <option value="3-6 Months">
                    3-6 Months
                  </option>

                  <option value="6+ Months / Planning Phase">
                    6+ Months / Planning Phase
                  </option>

                </select>

              </div>

            </div>

            {/* PROJECT DESCRIPTION */}
            <div>

              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Project Description & Scope{' '}
                <span className="text-amber-600">*</span>
              </label>

              <textarea
                name="projectDescription"
                required
                rows={5}
                value={formData.projectDescription}
                onChange={handleChange}
                placeholder="Please summarize your engineering requirements, system fluid/pressures, line numbers, skid envelope, software format preferences, or design basis specifications..."
                className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:bg-white transition resize-y"
              />

            </div>

            {/* ADDITIONAL INFORMATION */}
            <div>

              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Additional Information or Specifications
              </label>

              <input
                type="text"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
                placeholder="e.g. ASME B31.3 compliance required, DNV class review, PE endorsement required..."
                className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:bg-white transition"
              />

            </div>

            {/* SUBMIT */}
            <div className="pt-4 flex flex-col space-y-4 border-t border-slate-100">

              <div className="flex items-center gap-2 text-xs text-slate-500">

                <Lock className="w-3.5 h-3.5 text-slate-400" />

                <span>
                  Your enquiry will be securely submitted to our
                  engineering team.
                </span>

              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >

                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>SUBMITTING...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>SUBMIT ENQUIRY</span>
                  </>
                )}

              </button>

              <p className="text-[11px] text-slate-500 text-center italic">
                All enquiry details will be sent directly to
                info@unidataengineering.com.
              </p>

            </div>

          </form>
        )}

      </div>
    </div>
  );
};