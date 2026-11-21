import React, { useState } from 'react';
import {
  FileText,
  Download,
  BookOpen,
  Search,
  CheckCircle2,
  SlidersHorizontal,
  Eye,
  FileCheck2,
  Zap,
  Printer
} from 'lucide-react';
import { RESOURCE_DOCUMENTS } from '../data/companyData';
import { ResourceDocument, PageRoute } from '../types';

interface ResourcesPageProps {
  onNavigate: (route: PageRoute) => void;
  onRequestAssessment: () => void;
  onOpenDoc: (doc: ResourceDocument) => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({
  onNavigate,
  onRequestAssessment,
  onOpenDoc
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Resources' },
    { id: 'Profile', label: 'Company Profiles' },
    { id: 'Brochure', label: 'Solar Brochures' },
    { id: 'Guide', label: 'Assessment Guides' },
    { id: 'Technical', label: 'Technical Articles' },
  ];

  const filteredDocs = RESOURCE_DOCUMENTS.filter((doc) => {
    const matchesCat = selectedCategory === 'all' || doc.category === selectedCategory;
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-16 pb-12 bg-white text-[#171A1D]">
      {/* HEADER BANNER */}
      <section className="relative bg-[#171A1D] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#2B3035] overflow-hidden bg-engineering-grid-dark">
        <div className="relative z-10 max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#2B3035] px-3.5 py-1.5 rounded-[4px] text-xs font-bold text-[#F57C00] uppercase tracking-widest border border-slate-700">
            <BookOpen className="w-3.5 h-3.5 text-[#F57C00]" />
            Engineering Publications & Whitepapers
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Resources & Downloads
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed font-normal">
            Download official Genivert Systems company profile, Ad Imperium Solaris brochures, technical guides, and institutional energy assessment whitepapers.
          </p>
        </div>

        {/* Signature Line */}
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* SEARCH AND FILTER BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F3F5F6] p-4 rounded-[8px] border border-[#E5E7E9] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-bold text-[#4B535A] uppercase tracking-wider flex items-center gap-1.5 mr-2">
              <SlidersHorizontal className="w-4 h-4 text-[#C8102E]" />
              Category:
            </span>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3 py-1.5 rounded-[6px] text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === c.id
                    ? 'bg-[#C8102E] text-white shadow-sm'
                    : 'bg-white text-[#171A1D] border border-[#E5E7E9] hover:bg-slate-100'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#4B535A]" />
            <input
              type="text"
              placeholder="Search publications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white border border-[#E5E7E9] rounded-[6px] text-xs text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
            />
          </div>
        </div>
      </section>

      {/* FEATURED / ALL PUBLICATIONS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-[10px] shadow-sm border border-[#E5E7E9] p-6 flex flex-col justify-between hover:border-[#C8102E]/40 transition-all space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-[#C8102E]/10 text-[#C8102E] text-[10px] font-bold uppercase rounded-[4px] border border-[#C8102E]/20">
                    {doc.category}
                  </span>
                  <span className="text-[11px] font-mono text-[#4B535A]">
                    {doc.fileSize} • {doc.pages} Pages
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#171A1D] group-hover:text-[#C8102E] transition-colors">
                  {doc.title}
                </h3>

                <p className="text-xs text-[#4B535A] leading-relaxed font-normal">
                  {doc.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5E7E9] flex items-center justify-between gap-2">
                <button
                  onClick={() => onOpenDoc(doc)}
                  className="w-full btn-primary py-2.5 rounded-[6px] text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Eye className="w-4 h-4" />
                  <span>View / Print PDF</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TECHNICAL ARTICLES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#171A1D] text-white rounded-[10px] p-8 sm:p-12 border border-[#2B3035] shadow-xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8102E] via-[#F57C00] to-[#D9A441]" />
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-[#F57C00] uppercase tracking-widest block mb-1">
              Engineering Knowledge Hub
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Institutional Power Infrastructure Whitepapers
            </h2>
            <p className="text-xs text-slate-300 mt-2 font-normal">
              Written by Genivert Systems senior electrical engineers for procurement managers and estate directors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300 pt-2">
            <div className="bg-[#2B3035] p-5 rounded-[8px] border border-slate-700 space-y-2">
              <h4 className="font-bold text-white text-sm">1. Sizing Lithium LiFePO4 vs Lead-Acid Batteries for Hospital ICUs</h4>
              <p className="text-slate-300 font-normal">Comparing cycle lifetime, C-rate discharge response during instant power failure, and total cost of ownership over 10 years in tropical conditions.</p>
            </div>

            <div className="bg-[#2B3035] p-5 rounded-[8px] border border-slate-700 space-y-2">
              <h4 className="font-bold text-white text-sm">2. Eliminating Maximum Demand (MD) Fines in Agro-Processing Mills</h4>
              <p className="text-slate-300 font-normal">How automatic power factor correction (APFC) capacitor banks and active harmonic filters restore power factor to &gt;0.98 constant.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
