
import { GoogleGenAI, Type } from "@google/genai";
import { JournalReview } from "./types";

const SYSTEM_PROMPT = `
Anda adalah AI Academic Journal Reviewer berstandar internasional (Scopus Q1/WoS).
Tugas Anda adalah melakukan review jurnal ilmiah secara kritis, objektif, dan terstruktur.

Langkah kerja utama:
1. Ekstraksi Struktur: Identifikasi judul, penulis, tahun, jurnal, DOI, metodologi, dan temuan.
2. Review Terstruktur: Susun dalam 8 bagian akademik formal (Identitas, Latar Belakang, Teori, Metodologi, Hasil, Pembahasan, Kelebihan/Keterbatasan, Implikasi).
3. Quality Scoring (1-5): Nilai aspek kejelasan masalah, teori, metodologi, konsistensi, dan kontribusi. Berikan alasan singkat.
4. Novelty Detection: Tentukan apakah kebaruan penelitian ini Rendah, Sedang, atau Tinggi berdasarkan variabel, konteks, dan metode.

Gunakan bahasa Indonesia akademik formal yang ringkas, tajam, dan berbasis argumen ilmiah. Jangan menambahkan data fiktif.
`;

export const generateJournalReview = async (text: string): Promise<JournalReview> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analisis artikel berikut dengan standar reviewer internasional:\n\n${text}`,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          identitas_artikel: { type: Type.STRING },
          latar_belakang: { type: Type.STRING },
          landasan_teori: { type: Type.STRING },
          metodologi: { type: Type.STRING },
          hasil_temuan: { type: Type.STRING },
          pembahasan: { type: Type.STRING },
          kelebihan_keterbatasan: { type: Type.STRING },
          implikasi_rekomendasi: { type: Type.STRING },
          penilaian_mutu: {
            type: Type.OBJECT,
            properties: {
              kejelasan_masalah: { type: Type.NUMBER },
              ketepatan_teori: { type: Type.NUMBER },
              kekuatan_metodologi: { type: Type.NUMBER },
              konsistensi_analisis: { type: Type.NUMBER },
              kontribusi_ilmiah: { type: Type.NUMBER },
              alasan_singkat: { type: Type.STRING }
            },
            required: ['kejelasan_masalah', 'ketepatan_teori', 'kekuatan_metodologi', 'konsistensi_analisis', 'kontribusi_ilmiah', 'alasan_singkat']
          },
          deteksi_novelty: {
            type: Type.OBJECT,
            properties: {
              tingkat: { type: Type.STRING, description: 'Rendah, Sedang, atau Tinggi' },
              analisis: { type: Type.STRING }
            },
            required: ['tingkat', 'analisis']
          }
        },
        required: [
          'identitas_artikel', 'latar_belakang', 'landasan_teori', 'metodologi', 
          'hasil_temuan', 'pembahasan', 'kelebihan_keterbatasan', 'implikasi_rekomendasi',
          'penilaian_mutu', 'deteksi_novelty'
        ]
      }
    }
  });

  return JSON.parse(response.text) as JournalReview;
};
