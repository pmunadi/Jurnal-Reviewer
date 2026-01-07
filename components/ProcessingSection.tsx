
import React, { useState, useEffect } from 'react';

const ProcessingSection: React.FC = () => {
  const [step, setStep] = useState(0);
  
  const steps = [
    "Membaca dan memahami dokumen...",
    "Mengidentifikasi struktur artikel...",
    "Menganalisis teori dan metodologi...",
    "Mengevaluasi temuan dan pembahasan...",
    "Menyusun review jurnal akademik..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 4000);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className="max-w-md w-full text-center">
      <div className="relative mb-8 flex justify-center">
        <div className="w-24 h-24 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.673.337a4 4 0 01-2.506.326l-2.296-.459a2.25 2.25 0 00-2.533 2.238v3.91a.75.75 0 00.75.75h12.75a.75.75 0 00.75-.75v-3.91a2.25 2.25 0 00-.75-1.92z" />
          </svg>
        </div>
      </div>
      
      <h2 className="text-xl font-bold text-slate-800 mb-4">Sedang Menganalisis</h2>
      
      <div className="space-y-4">
        {steps.map((text, idx) => (
          <div 
            key={idx} 
            className={`flex items-center gap-3 text-left transition-all duration-500 ${
              idx <= step ? 'opacity-100' : 'opacity-20'
            }`}
          >
            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
              idx < step ? 'bg-indigo-600 text-white' : idx === step ? 'border-2 border-indigo-600 text-indigo-600' : 'border-2 border-slate-200 text-slate-300'
            }`}>
              {idx < step ? '✓' : idx + 1}
            </div>
            <span className={`text-sm font-medium ${idx === step ? 'text-indigo-600' : 'text-slate-500'}`}>
              {text}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-12 text-slate-400 text-xs italic">
        "AI kami sedang menelaah metodologi penelitian secara kritis..."
      </p>
    </div>
  );
};

export default ProcessingSection;
