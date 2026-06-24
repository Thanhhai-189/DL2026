/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Option {
  key: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface Question {
  id: number;
  question: string;
  options: Option[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  category: string;
  clause?: string; // e.g. "Điều 38", "Điều 20" for context
  document?: string; // e.g. "Thông tư 143/2023/TT-BQP"
}

export type QuizMode = 'practice' | 'exam';

export interface ExamHistory {
  date: string;
  score: number;
  total: number;
  timeSpent: number; // in seconds
  correctIds: number[];
  incorrectIds: number[];
}

export interface UserProgress {
  bookmarkedIds: number[];
  answeredCorrectIds: number[]; // uniquely answered correct
  answersHistory: Record<number, 'A' | 'B' | 'C' | 'D'>; // latest answer in practice mode
  examHistory: ExamHistory[];
}
