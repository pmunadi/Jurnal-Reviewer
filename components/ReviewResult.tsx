
import React, { useState } from 'react';
import { JournalReview } from '../types';

interface Props {
  review: JournalReview;
  onExport: () => void;
}

const ReviewResult: React.FC<Props> = ({ review, onExport }) => {
  const [viewMode, setViewMode] = useState<'accordion' | 'table'>('accordion');
  const [openSection, setOpenSection] = useState<string | null>('identitas_artikel');

  const sections = [
    { id: 'identitas_artikel', label: '1. Identitas Artikel', content: review.identitas_artikel },
    { id: 'latar_belakang', label: '2. Latar Belakang & Tujuan', content: review.latar_belakang },
    { id: 'landasan_teori', label: '3. Landasan Teori', content: review.landasan_teori },
    { id: 'metodologi', label: '4. Metodologi Penelitian', content: review.metodologi },
    { id: 'hasil_temuan', label: '5. Hasil dan Temuan', content: review.hasil_temuan },
    { id: 'pembahasan', label: '6. Pembahasan & Kontribusi', content: review.pembahasan },
    { id: 'kelebihan_keterbatasan', label: '7. Kelebihan & Keterbatasan', content: review.kelebihan_keterbatasan },
    { id: 'implikasi_rekomendasi', label: '8. Implikasi & Rekomendasi', content: review.implikasi_rekomendasi },
  ];

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Berhasil menyalin ke clipboard');
  };

  return (
    <div className="max-w-6xl w-full px-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Hasil Review Jurnal</h2>
          <p className="text-slate-500 text-sm">Analisis kritis bertenaga AI untuk artikel ilmiah Anda.</p>
        </div>
        
        <div className="flex items-center gap-3 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
          <button 
            onClick={() => setViewMode('accordion')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${viewMode === 'accordion' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            Accordion
          </button>
          <button 
            onClick={() => setViewMode('table')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${viewMode === 'table' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Tabel Review
          </button>
          <div className="w-px h-6 bg-slate-200 mx-1"></div>
          <button 
            onClick={onExport}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700 transition-all flex items-center gap-2 shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            Ekspor
          </button>
        </div>
      </div>

      {viewMode === 'accordion' ? (
        <div className="space-y-4 max-w-4xl mx-auto">
          {sections.map((section) => (
            <div 
              key={section.id} 
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all"
            >
              <button 
                onClick={() => toggleSection(section.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors text-left"
              >
                <span className="font-bold text-slate-700">{section.label}</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`h-5 w-5 text-slate-400 transition-transform ${openSection === section.id ? 'rotate-180' : ''}`} 
                  viewBox="0 0 20 20" fill="currentColor"
                >
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              
              {openSection === section.id && (
                <div className="px-6 pb-6 pt-2 border-t border-slate-100 bg-white">
                  <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap text-sm md:text-base">
                    {section.content}
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button 
                      onClick={() => copyToClipboard(section.content)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Salin Bagian
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider w-16">No</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider w-64">Aspek Review</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">Hasil Analisis & Deskripsi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sections.map((section, idx) => (
                <tr key={section.id} className="hover:bg-indigo-50/30 transition-colors group">
                  <td className="px-6 py-4 text-sm text-slate-400 font-medium align-top">{idx + 1}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-700 align-top bg-slate-50/50 group-hover:bg-transparent transition-colors">
                    {section.label.split('. ')[1]}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 leading-relaxed whitespace-pre-wrap align-top">
                    {section.content}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bg-indigo-50 p-4 border-t border-indigo-100">
            <p className="text-xs text-indigo-600 italic text-center">
              Tampilan tabel ini dirancang untuk memudahkan perbandingan antar bagian jurnal.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewResult;
