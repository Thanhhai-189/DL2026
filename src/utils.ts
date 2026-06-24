import { Question, UserProgress, ExamHistory } from './types';
import { questionsPart1 } from './questionsPart1';
import { questionsPart2 } from './questionsPart2';

// Combine both parts
export const allQuestions: Question[] = [...questionsPart1, ...questionsPart2];

// Get unique categories with their question count
export interface CategoryMeta {
  name: string;
  count: number;
}

export function getCategories(): CategoryMeta[] {
  const counts: Record<string, number> = {};
  allQuestions.forEach((q) => {
    counts[q.category] = (counts[q.category] || 0) + 1;
  });
  return Object.keys(counts).map((name) => ({
    name,
    count: counts[name],
  }));
}

// Fisher-Yates shuffle
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Generate random mock exam of given length (default 30 questions)
export function generateMockExam(count: number = 30): Question[] {
  const shuffled = shuffleArray(allQuestions);
  return shuffled.slice(0, count);
}

// LocalStorage helpers
const STORAGE_KEY = 'trac_nghiem_dieu_lenh_2026_progress';

export const defaultProgress: UserProgress = {
  bookmarkedIds: [],
  answeredCorrectIds: [],
  answersHistory: {},
  examHistory: [],
};

export function loadUserProgress(): UserProgress {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return defaultProgress;
    const parsed = JSON.parse(data);
    return {
      ...defaultProgress,
      ...parsed,
    };
  } catch (e) {
    console.error('Error loading progress from localStorage', e);
    return defaultProgress;
  }
}

export function saveUserProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Error saving progress to localStorage', e);
  }
}

export function resetUserProgress(): UserProgress {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return defaultProgress;
  } catch (e) {
    console.error('Error resetting progress', e);
    return defaultProgress;
  }
}
