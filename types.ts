
export interface BibleBook {
  name: string;
  chapters: number;
  testament: 'Old' | 'New';
}

export interface BibleVerse {
  verse: number;
  text: string;
}

export interface BibleChapterData {
  book: string;
  chapter: number;
  verses: BibleVerse[];
}

export interface BibleSearchResult {
  book: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface DailyDevotional {
  title: string;
  verseReference: string;
  verseText: string;
  content: string; 
  prayer: string;
  date?: string; 
  imageUrl?: string;
  isAI?: boolean; // Indica se foi gerado via fallback direto
}

export interface NotificationSettings {
  enabled: boolean;
  time: string; 
  lastNotifiedDate: string | null; 
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface QuizStats {
  lastAnsweredDate: string | null;
  weeklyScore: number;
  weekNumber: number;
}

export interface ReadingProgress {
  completedChapters: Record<string, number[]>;
}

export interface FavoriteVerse {
  book: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface BibleBookmark {
  bookName: string;
  chapter: number;
  timestamp: number;
}

export interface MoodResult {
  mood: string;
  verseReference: string;
  verseText: string;
  encouragement: string;
}

export enum AppView {
  DAILY = 'DAILY',
  BIBLE = 'BIBLE',
  PRAYERS = 'PRAYERS',
  QUIZ = 'QUIZ',
  PLAN = 'PLAN',
  SETTINGS = 'SETTINGS'
}
