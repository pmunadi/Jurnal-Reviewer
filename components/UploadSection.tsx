
import React, { useState, useRef } from 'react';
import { FileData } from '../types';

interface Props {
  onUpload: (data: FileData) => void;
}

const UploadSection: React.FC<Props> = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessingLocal, setIsProcessingLocal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = async (file: File) => {
    if (!file) return;
    
    setIsProcessingLocal(true);
    const fileName = file.name;
    const fileType = file.type;
    const fileSize = file.size;

    try {
      let extractedText = "";

      if (fileType === "application/pdf") {
        const arrayBuffer = await file.arrayBuffer();
        // @ts-ignore
        const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let text = "";
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          text += content.items.map((item: any) => item.str).join(" ");
        }
        extractedText = text;
      } else if (fileType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        const arrayBuffer = await file.arrayBuffer();
        // @ts-ignore
        const result = await window.mammoth.extractRawText({ arrayBuffer });
        extractedText = result.value;
      } else {
        // Fallback to basic text
        extractedText = await file.text();
      }

      if (extractedText.trim().length < 100) {
        throw new Error("File terlalu pendek atau tidak terbaca.");
      }

      onUpload({
        name: fileName,
        size: fileSize,
        type: fileType,
        text: extractedText
      });
    } catch (err) {
      alert("Terjadi kesalahan saat membaca file. Pastikan file PDF/Word tidak terkunci.");
      console.error(err);
    } finally {
      setIsProcessingLocal(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="max-w-2xl w-full">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Unggah Jurnal</h2>
        <p className="text-slate-500">Unggah artikel jurnal ilmiah dalam format PDF atau Word untuk mulai review.</p>
      </div>

      <div
        className={`relative border-2 border-dashed rounded-3xl p-12 text-center transition-all ${
          isDragging ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 bg-white hover:border-indigo-300'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.docx"
          className="hidden" 
        />
        
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-6">
            {isProcessingLocal ? (
              <svg className="animate-spin h-8 w-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            )}
          </div>
          
          <button 
            disabled={isProcessingLocal}
            onClick={() => fileInputRef.current?.click()}
            className="text-indigo-600 font-bold hover:text-indigo-700 mb-2 disabled:opacity-50"
          >
            {isProcessingLocal ? 'Membaca File...' : 'Pilih File'}
          </button>
          <p className="text-slate-400 text-sm">atau seret dan lepaskan file di sini</p>
          <p className="mt-4 text-slate-400 text-xs">PDF, Word (Maks. 10MB)</p>
        </div>
      </div>

      <div className="mt-8 flex items-start gap-4 p-4 bg-amber-50 rounded-xl border border-amber-100">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
        <div className="text-sm text-amber-800">
          <p className="font-semibold mb-1">Tips Unggah</p>
          <p>Gunakan file asli untuk hasil terbaik. File yang dipindai (scanned images) tanpa OCR mungkin sulit diproses oleh AI.</p>
        </div>
      </div>
    </div>
  );
};

export default UploadSection;
