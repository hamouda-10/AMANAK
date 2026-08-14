export type Language = 'ar' | 'en';
export type Theme = 'dark' | 'light' | 'system';

export interface CategoryScore {
  categoryId: string;
  score: number;
  maxScore: number;
}

export interface AssessmentResult {
  id: string;
  date: number;
  overallScore: number;
  categories: Record<string, number>;
}

export interface AppState {
  language: Language;
  theme: Theme;
  history: AssessmentResult[];
  checklist: Record<string, boolean>;
}

export interface Question {
  id: string;
  categoryId: string;
  type: 'boolean' | 'choice' | 'phishing';
  question: { ar: string; en: string };
  options?: { id: string; label: { ar: string; en: string }; points: number }[];
  points?: number; // for boolean, yes = points, no = 0
  explanation?: { ar: string; en: string };
}
