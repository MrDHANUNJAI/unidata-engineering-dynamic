import React from 'react';
import { X } from 'lucide-react';
import { EnquiryForm } from './EnquiryForm';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  servicePreselect?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  servicePreselect = ''
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl my-8 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <EnquiryForm
          initialService={servicePreselect}
          onSuccessClose={onClose}
          title={servicePreselect ? `Consultation: ${servicePreselect}` : "Request an Engineering Consultation"}
          subtitle="Submit your project details or technical scope. Our Singapore engineering team will contact you within 1 business day."
        />
      </div>
    </div>
  );
};
