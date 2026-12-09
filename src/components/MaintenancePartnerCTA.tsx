import React from 'react';
import { Globe, Mail, MessageSquare, ArrowRight, Wrench } from 'lucide-react';
import { PageRoute } from '../types';

interface MaintenancePartnerCTAProps {
  onNavigate?: (route: PageRoute) => void;
  onRequestAssessment?: () => void;
}

export const MaintenancePartnerCTA: React.FC<MaintenancePartnerCTAProps> = ({
  onNavigate,
  onRequestAssessment
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="relative bg-[#171A1D] text-white rounded-[10px] border border-[#2B3035] p-6 sm:p-10 overflow-hidden shadow-lg">
        <div className="absolute top-0 left-0 right-0 genivert-signature-line-thick" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F57C00] uppercase">
              <Wrench className="w-4 h-4" />
              <span>Institutional Engineering &amp; Maintenance</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight [text-wrap:balance]">
              Need a dependable engineering maintenance partner?
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Contact Genivert Systems Limited for institutional engineering, preventive maintenance and infrastructure support.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              {onRequestAssessment && (
                <button
                  onClick={onRequestAssessment}
                  className="btn-primary text-xs uppercase tracking-wider cursor-pointer"
                >
                  <span>Request Engineering Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {onNavigate && (
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-5 py-3.5 rounded-[6px] bg-[#2B3035] hover:bg-slate-700 text-white border border-slate-600 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Contact Engineering Desk
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#2B3035] rounded-[8px] border border-slate-700 p-5 space-y-3.5 text-sm">
            <a
              href="https://www.genivertsystems.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 py-2 border-b border-slate-700/80 hover:text-[#F57C00] transition-colors"
            >
              <span className="flex items-center gap-2.5 text-slate-300 text-xs">
                <Globe className="w-4 h-4 text-[#D9A441] shrink-0" />
                <span>Website</span>
              </span>
              <span className="font-mono text-xs font-semibold text-white">www.genivertsystems.com</span>
            </a>

            <a
              href="mailto:solar@genivertsystems.com"
              className="flex items-center justify-between gap-3 py-2 border-b border-slate-700/80 hover:text-[#F57C00] transition-colors"
            >
              <span className="flex items-center gap-2.5 text-slate-300 text-xs">
                <Mail className="w-4 h-4 text-[#F57C00] shrink-0" />
                <span>Email</span>
              </span>
              <span className="font-mono text-xs font-semibold text-white">solar@genivertsystems.com</span>
            </a>

            <a
              href="https://wa.me/256788946795"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 py-2 hover:text-[#D9A441] transition-colors"
            >
              <span className="flex items-center gap-2.5 text-slate-300 text-xs">
                <MessageSquare className="w-4 h-4 text-[#C8102E] shrink-0" />
                <span>WhatsApp</span>
              </span>
              <span className="font-mono text-xs font-semibold text-white tabular-nums">+256 788 946795</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
