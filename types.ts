
export interface JournalReview {
  identitas_artikel: string;
  latar_belakang: string;
  landasan_teori: string;
  metodologi: string;
  hasil_temuan: string;
  pembahasan: string;
  kelebihan_keterbatasan: string;
  implikasi_rekomendasi: string;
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
