
import React, { useState } from 'react';
import { AppStep, FileData, JournalReview } from './types';
import LandingPage from './components/LandingPage';
import UploadSection from './components/UploadSection';
import ProcessingSection from './components/ProcessingSection';
import ReviewResult from './components/ReviewResult';
import ExportSection from './components/ExportSection';
import { generateJournalReview } from './geminiService';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.LANDING);
  const [fileData, setFileData] = useState<FileData | null>(null);
  const [review, setReview] = useState<JournalReview | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStart = () => setCurrentStep(AppStep.UPLOAD);

  const handleFileUpload = async (data: FileData) => {
    setFileData(data);
    setCurrentStep(AppStep.PROCESSING);
    
    try {
      const result = await generateJournalReview(data.text);
      setReview(result);
      setCurrentStep(AppStep.REVIEW);
    } catch (err: any) {
      console.error(err);
      setError('Gagal memproses jurnal. Pastikan file berisi teks yang dapat dibaca.');
      setCurrentStep(AppStep.UPLOAD);
    }
  };

  const handleGoToExport = () => setCurrentStep(AppStep.EXPORT);
  const handleBackToReview = () => setCurrentStep(AppStep.REVIEW);
  const handleReset = () => {
    setFileData(null);
    setReview(null);
    setCurrentStep(AppStep.LANDING);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={handleReset}
          >
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">J</div>
            <h1 className="font-bold text-xl text-slate-800">ReviewerAI</h1>
          </div>
          {/* Navigasi dihilangkan sesuai permintaan user */}
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center p-4">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg max-w-2xl w-full flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="font-bold">×</button>
          </div>
        )}

        {currentStep === AppStep.LANDING && (
          <LandingPage onStart={handleStart} />
        )}

        {currentStep === AppStep.UPLOAD && (
          <UploadSection onUpload={handleFileUpload} />
        )}

        {currentStep === AppStep.PROCESSING && (
          <ProcessingSection />
        )}

        {currentStep === AppStep.REVIEW && review && (
          <ReviewResult review={review} onExport={handleGoToExport} />
        )}

        {currentStep === AppStep.EXPORT && review && (
          <ExportSection 
            review={review} 
            onBack={handleBackToReview} 
            onReset={handleReset} 
          />
        )}
      </main>

      <footer className="bg-slate-50 border-t py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2025 AI Journal Review Assistant. Dibuat oleh Pramudya Munadi untuk Kemajuan Akademik.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
