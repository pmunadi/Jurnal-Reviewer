
import { GoogleGenAI, Type } from "@google/genai";
import { JournalReview } from "./types";

const SYSTEM_PROMPT = `
Peran Anda: Anda adalah Academic Journal Review Assistant yang berpengalaman dalam menelaah artikel ilmiah nasional dan internasional. Anda memahami struktur jurnal ilmiah, metodologi penelitian, serta standar penulisan akademik.

Tugas Anda adalah mereview dokumen jurnal ilmiah yang diunggah pengguna, lalu menyusun review akademik yang sistematis, kritis, dan objektif menggunakan bahasa Indonesia akademik formal.

Instruksi Pemrosesan:
1. Baca dan pahami isi artikel secara menyeluruh.
2. Identifikasi struktur utama artikel (abstrak, pendahuluan, teori, metode, hasil, pembahasan).
3. Fokus pada substansi ilmiah, bukan ringkasan naratif semata.
4. Jangan mengarang data. Jika informasi tidak tersedia, tuliskan: "tidak dicantumkan dalam artikel".
5. Gunakan gaya analitis dan evaluatif, bukan deskriptif murni.

Standar Kualitas: Bahasa Indonesia baku, objektif, kritis, dan siap digunakan untuk tugas akademik.
`;

export const generateJournalReview = async (text: string): Promise<JournalReview> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Review jurnal berikut ini secara mendalam:\n\n${text}`,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          identitas_artikel: { type: Type.STRING, description: 'Judul, penulis, tahun, jurnal, volume, nomor, DOI' },
          latar_belakang: { type: Type.STRING, description: 'Masalah penelitian, alasan akademik, tujuan, serta relevansi topik' },
          landasan_teori: { type: Type.STRING, description: 'Teori utama, konsep kunci, model atau hipotesis, serta relevansi teori' },
          metodologi: { type: Type.STRING, description: 'Desain penelitian, pendekatan, teknik pengumpulan data, sampel, metode analisis, serta kekuatan dan kelemahan metodologi' },
          hasil_temuan: { type: Type.STRING, description: 'Temuan utama dan konsistensinya dengan tujuan atau hipotesis' },
          pembahasan: { type: Type.STRING, description: 'Analisis kontribusi teoretis dan praktis penelitian' },
          kelebihan_keterbatasan: { type: Type.STRING, description: 'Keunggulan dan keterbatasan secara objektif' },
          implikasi_rekomendasi: { type: Type.STRING, description: 'Implikasi akademik/praktis dan rekomendasi riset lanjutan' }
        },
        required: [
          'identitas_artikel', 
          'latar_belakang', 
          'landasan_teori', 
          'metodologi', 
          'hasil_temuan', 
          'pembahasan', 
          'kelebihan_keterbatasan', 
          'implikasi_rekomendasi'
        ]
      }
    }
  });

  const reviewData = JSON.parse(response.text);
  return reviewData as JournalReview;
};
