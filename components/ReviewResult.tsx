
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

  const toggleSection = (id: string) => setOpenSection(openSection === id ? null : id);

  return (
    <div className="max-w-6xl w-full px-4">
      {/* Header Area */}
      <div className="mb-10 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold mb-4 border border-emerald-100 uppercase tracking-wider">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zM9 13a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1zm.474-8.246a.75.75 0 00-.948.492L8.016 7.97a.75.75 0 101.422.474l.51-1.526 1.526.51a.75.75 0 10.474-1.422l-2.474-.826z" clipRule="evenodd" />
          </svg>
          Analisis Scopus Q1 Berhasil
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">Laporan Review Jurnal Ilmiah</h2>
        <p className="text-slate-600 text-base mb-8">Hasil ekstraksi struktur dan analisis kritis objektif berdasarkan standar akademik internasional.</p>
        
        <div className="flex flex-wrap justify-center gap-3">
          <div className="bg-white p-1 rounded-xl border border-slate-200 shadow-sm flex gap-1">
            <button 
              onClick={() => setViewMode('accordion')}
              className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'accordion' ? 'bg-indigo-600 text-white shadow-md' : 'bg-transparent text-slate-500 hover:text-slate-700'}`}
            >
              Mode List
            </button>
            <button 
              onClick={() => setViewMode('table')}
              className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'table' ? 'bg-indigo-600 text-white shadow-md' : 'bg-transparent text-slate-500 hover:text-slate-700'}`}
            >
              Mode Tabel
            </button>
          </div>
          <button 
            onClick={onExport}
            className="px-6 py-3 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 flex items-center gap-2 shadow-lg shadow-emerald-100 transition-all hover:scale-105"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export Hasil Review
          </button>
        </div>
      </div>

      {/* Main Review Content */}
      <div className="max-w-4xl mx-auto">
        {viewMode === 'accordion' ? (
          <div className="space-y-4">
            {sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all hover:border-indigo-200">
                <button 
                  onClick={() => toggleSection(section.id)}
                  className="w-full px-6 py-5 flex items-center justify-between hover:bg-slate-50 text-left transition-colors"
                >
                  <span className="font-bold text-slate-800 text-lg">{section.label}</span>
                  <div className={`p-1.5 rounded-full transition-all ${openSection === section.id ? 'bg-indigo-100 text-indigo-600 rotate-180' : 'bg-slate-100 text-slate-400'}`}>
                    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </button>
                {openSection === section.id && (
                  <div className="px-8 pb-8 pt-2 border-t border-slate-50 bg-white">
                    <p className="text-slate-600 leading-relaxed whitespace-pre-wrap text-base md:text-lg">{section.content}</p>
                  </div>
                )}
              </div>
            ))}
            
            {/* Novelty Detection Info (Inline) */}
            <div className="mt-8 bg-indigo-50 rounded-2xl border border-indigo-100 p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-indigo-900 text-xl flex items-center gap-3">
                  <div className="p-2 bg-indigo-200 text-indigo-700 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Analisis Kebaruan (Novelty)
                </h3>
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${
                  review.deteksi_novelty.tingkat === 'Tinggi' ? 'bg-emerald-200 text-emerald-800' : 
                  review.deteksi_novelty.tingkat === 'Sedang' ? 'bg-amber-200 text-amber-800' : 'bg-slate-200 text-slate-800'
                }`}>
                  Level: {review.deteksi_novelty.tingkat}
                </span>
              </div>
              <p className="text-indigo-800 leading-relaxed text-base font-medium bg-white/50 p-4 rounded-xl border border-indigo-100">
                {review.deteksi_novelty.analisis}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800">
                  <th className="px-8 py-5 text-xs font-bold text-slate-300 uppercase w-20 text-center">No</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-300 uppercase w-64">Aspek Analisis</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-300 uppercase">Deskripsi Review Akademik</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sections.map((section, idx) => (
                  <tr key={section.id} className="hover:bg-indigo-50/40 transition-colors group">
                    <td className="px-8 py-6 text-sm text-slate-400 font-medium text-center align-top">{idx + 1}</td>
                    <td className="px-8 py-6 text-base font-bold text-slate-800 align-top border-r border-slate-50">{section.label.split('. ')[1]}</td>
                    <td className="px-8 py-6 text-base text-slate-600 leading-relaxed whitespace-pre-wrap align-top">{section.content}</td>
                  </tr>
                ))}
                <tr className="bg-indigo-50/50">
                  <td className="px-8 py-6 text-sm text-indigo-400 font-bold text-center align-top">★</td>
                  <td className="px-8 py-6 text-base font-bold text-indigo-900 align-top border-r border-indigo-100">Novelty Detection</td>
                  <td className="px-8 py-6 text-base text-indigo-900 leading-relaxed align-top">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        review.deteksi_novelty.tingkat === 'Tinggi' ? 'bg-emerald-600 text-white' : 
                        review.deteksi_novelty.tingkat === 'Sedang' ? 'bg-amber-500 text-white' : 'bg-slate-500 text-white'
                      }`}>
                        {review.deteksi_novelty.tingkat}
                      </span>
                    </div>
                    {review.deteksi_novelty.analisis}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewResult;
