import React, { useState } from 'react';
import { X, Download, FileText, CheckCircle2, ShieldCheck, Printer, ExternalLink } from 'lucide-react';
import { ResourceDocument } from '../../types';
import { COMPANY_DETAILS } from '../../data/companyData';

interface BrochureViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  document: ResourceDocument | null;
}

export const BrochureViewerModal: React.FC<BrochureViewerModalProps> = ({
  isOpen,
  onClose,
  document
}) => {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen || !document) return null;

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloaded(true);
      // Trigger native print or window view for document simulation
      window.print();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171A1D]/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-[10px] shadow-2xl border border-[#E5E7E9] my-8 overflow-hidden">
        {/* Header */}
        <div className="bg-[#171A1D] p-6 text-white flex items-center justify-between border-b border-[#2B3035] relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8102E] via-[#F57C00] to-[#D9A441]" />
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#2B3035] text-[#F57C00] rounded-[6px] border border-slate-700">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#F57C00] uppercase tracking-wider block">
                {document.category} Document • {document.fileSize}
              </span>
              <h3 className="text-lg font-bold text-white line-clamp-1">{document.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-[6px] bg-[#2B3035] hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preview Container */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="bg-[#F3F5F6] p-6 rounded-[8px] border border-[#E5E7E9] text-[#171A1D] space-y-4">
            <div className="border-b border-[#E5E7E9] pb-4 flex justify-between items-center">
              <div>
                <span className="text-xs text-[#4B535A] font-mono">GENIVERT DOC REF: {document.id.toUpperCase()}-2026</span>
                <h4 className="text-xl font-bold text-[#171A1D] mt-0.5">{COMPANY_DETAILS.name}</h4>
                <p className="text-xs text-[#C8102E] font-medium">{COMPANY_DETAILS.statement}</p>
              </div>
              <div className="text-right text-xs text-[#4B535A]">
                <span>Kampala, Uganda</span>
                <br />
                <span>{document.pages} Pages • Technical Brief</span>
              </div>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-[#171A1D] text-base">Executive Document Summary</h5>
              <p className="text-sm text-[#4B535A] leading-relaxed font-normal">
                {document.description}
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                <div className="bg-white p-3 rounded-[6px] border border-[#E5E7E9]">
                  <span className="text-[#4B535A] block">Target Audience:</span>
                  <strong className="text-[#171A1D]">Universities, Hospitals, Hotels & Industrial Clients</strong>
                </div>
                <div className="bg-white p-3 rounded-[6px] border border-[#E5E7E9]">
                  <span className="text-[#4B535A] block">Engineering Standards:</span>
                  <strong className="text-[#171A1D]">IEC, IEEE, ERA & UNBS Certified</strong>
                </div>
              </div>
            </div>

            <div className="pt-2 text-xs text-[#4B535A] border-t border-[#E5E7E9] flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span>Official Publication · www.{COMPANY_DETAILS.domain}</span>
              <span>General: {COMPANY_DETAILS.email} • Solar: {COMPANY_DETAILS.solarEmail}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2 text-xs text-[#4B535A]">
              <ShieldCheck className="w-4 h-4 text-[#2E7D32]" />
              <span>Verified PDF Engineering Document. Free for institutional download.</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="w-full sm:w-auto btn-primary py-3 px-6 rounded-[6px] transition-all shadow-sm flex items-center justify-center gap-2 text-xs uppercase tracking-wider cursor-pointer"
              >
                {downloading ? (
                  <span>Preparing Print PDF...</span>
                ) : downloaded ? (
                  <>
                    <Printer className="w-4 h-4" />
                    <span>Print / Save Copy</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download / Print PDF ({document.fileSize})</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
