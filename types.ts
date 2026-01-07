
export interface JournalReview {
  identitas_artikel: string;
  latar_belakang: string;
  landasan_teori: string;
  metodologi: string;
  hasil_temuan: string;
  pembahasan: string;
  kelebihan_keterbatasan: string;
  implikasi_rekomendasi: string;
  penilaian_mutu: {
    kejelasan_masalah: number;
    ketepatan_teori: number;
    kekuatan_metodologi: number;
    konsistensi_analisis: number;
    kontribusi_ilmiah: number;
    alasan_singkat: string;
  };
  deteksi_novelty: {
    tingkat: 'Rendah' | 'Sedang' | 'Tinggi';
    analisis: string;
  };
}

export enum AppStep {
  LANDING = 'landing',
  UPLOAD = 'upload',
  PROCESSING = 'processing',
  REVIEW = 'review',
  EXPORT = 'export'
}

export interface FileData {
  name: string;
  size: number;
  type: string;
  text: string;
}
