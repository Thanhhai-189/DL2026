/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  BookOpen, 
  Award, 
  Search, 
  TrendingUp, 
  Star, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  HelpCircle,
  RefreshCw,
  Clock,
  Check,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Timer,
  AlertTriangle,
  X
} from 'lucide-react';
import { Question, UserProgress, QuizMode, ExamHistory } from './types';
import { questionsPart1 } from './questionsPart1';
import { questionsPart2 } from './questionsPart2';

// Combined 140 questions
const allQuestions: Question[] = [...questionsPart1, ...questionsPart2];

// Storage keys
const STORAGE_KEY = 'trac_nghiem_dieu_lenh_2026_progress';
const defaultProgress: UserProgress = {
  bookmarkedIds: [],
  answeredCorrectIds: [],
  answersHistory: {},
  examHistory: [],
};

// Main App Component
export default function App() {
  const [currentTab, setCurrentTab] = useState<'practice' | 'exam' | 'search' | 'stats'>('practice');
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);

  // Load progress from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setProgress({ ...defaultProgress, ...JSON.parse(stored) });
      }
    } catch (e) {
      console.error('Error loading progress', e);
    }
  }, []);

  // Update progress helper
  const handleUpdateProgress = (updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => {
      const updated = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Error saving progress', e);
      }
      return updated;
    });
  };

  const handleResetProgress = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setProgress(defaultProgress);
    } catch (e) {
      console.error('Error resetting progress', e);
    }
  };

  const getPageNum = () => {
    switch (currentTab) {
      case 'practice': return 1;
      case 'exam': return 2;
      case 'search': return 3;
      case 'stats': return 4;
      default: return 1;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex items-center justify-center font-sans select-none antialiased p-4">
      {/* Elegant Standard Application Card Container */}
      <div className="w-full max-w-md h-[780px] bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200/80 flex flex-col relative pb-24">
        
        {/* Header Component */}
        <Header currentTab={currentTab} />

        {/* Tab Switcher Body */}
        <main className="flex-1 overflow-y-auto">
          {currentTab === 'practice' && (
            <PracticeTab progress={progress} onUpdateProgress={handleUpdateProgress} />
          )}
          {currentTab === 'exam' && (
            <ExamTab progress={progress} onUpdateProgress={handleUpdateProgress} />
          )}
          {currentTab === 'search' && (
            <SearchTab progress={progress} onUpdateProgress={handleUpdateProgress} />
          )}
          {currentTab === 'stats' && (
            <StatsTab 
              progress={progress} 
              onUpdateProgress={handleUpdateProgress} 
              onResetProgress={handleResetProgress} 
            />
          )}
        </main>

        {/* Persistent Bottom Bar with Copyright, Tab Indicator, Page Number */}
        <div className="absolute bottom-11 inset-x-0 bg-slate-50 border-t border-slate-100 px-4 py-2 flex items-center justify-between z-40 select-none">
          <div className="text-slate-400 font-semibold text-[8px] tracking-wider font-mono">
            CHỦ ĐỀ ÔN TẬP ĐIỀU LỆNH 2026
          </div>
          <div className="text-[9px] font-bold text-slate-600 font-mono">
            Trang {getPageNum()} / 4
          </div>
        </div>

        {/* Mandatory Bottom Footer (Copyright) */}
        <footer className="absolute bottom-0 inset-x-0 bg-slate-950 text-slate-400 text-center py-2.5 z-40 border-t border-slate-800">
          <p className="text-[9px] font-mono leading-none tracking-wider text-center">
            BẢN QUYỀN © 2026 • TRẮC NGHIỆM ĐIỀU LỆNH QUÂN ĐỘI
          </p>
        </footer>

        {/* Main Tab Bottom Navigation Bar */}
        <nav className="absolute bottom-14 inset-x-0 bg-white border-t border-slate-200 shadow-lg px-2 py-1.5 flex justify-around items-center z-50 rounded-t-2xl">
          <button
            onClick={() => setCurrentTab('practice')}
            className={`flex flex-col items-center space-y-1.5 transition-all py-1.5 px-3 rounded-xl cursor-pointer ${
              currentTab === 'practice' ? 'text-blue-600 font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-wider">Luyện tập</span>
          </button>

          <button
            onClick={() => setCurrentTab('exam')}
            className={`flex flex-col items-center space-y-1.5 transition-all py-1.5 px-3 rounded-xl cursor-pointer ${
              currentTab === 'exam' ? 'text-blue-600 font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Award className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-wider">Thi thử</span>
          </button>

          <button
            onClick={() => setCurrentTab('search')}
            className={`flex flex-col items-center space-y-1.5 transition-all py-1.5 px-3 rounded-xl cursor-pointer ${
              currentTab === 'search' ? 'text-blue-600 font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Search className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-wider">Tra cứu</span>
          </button>

          <button
            onClick={() => setCurrentTab('stats')}
            className={`flex flex-col items-center space-y-1.5 transition-all py-1.5 px-3 rounded-xl cursor-pointer ${
              currentTab === 'stats' ? 'text-blue-600 font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-wider">Tiến độ</span>
          </button>
        </nav>
      </div>

      {/* Floating Copyright overlay in absolute view bottom center */}
      <div className="fixed bottom-2 left-1/2 transform -translate-x-1/2 z-[100] pointer-events-none select-none text-center">
        <p className="text-[8px] text-slate-400 font-mono tracking-wider">
          Copyright © 2026 True Data Inc. All Rights Reserved.
        </p>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// SUB-COMPONENT: Header
// -----------------------------------------------------------------------------
interface HeaderProps {
  currentTab: string;
}

function Header({ currentTab }: HeaderProps) {
  const getTabTitle = () => {
    switch (currentTab) {
      case 'practice': return 'Ôn luyện lý thuyết';
      case 'exam': return 'Khảo sát Thi thử';
      case 'search': return 'Tra cứu Điều luật';
      case 'stats': return 'Tiến độ học tập';
      default: return 'Ôn luyện Điều lệnh';
    }
  };

  return (
    <header className="bg-white border-b border-slate-100 py-4 px-4 flex items-center justify-between sticky top-0 z-40 select-none">
      <div className="flex items-center space-x-2.5">
        <div className="bg-blue-50 p-1.5 rounded-full flex items-center justify-center text-blue-600 border border-blue-100">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-[8px] uppercase tracking-widest text-slate-400 font-extrabold leading-none mb-0.5">
            Trắc nghiệm Điều lệnh 2026
          </span>
          <h1 className="font-extrabold text-xs text-slate-800 leading-tight">
            {getTabTitle()}
          </h1>
        </div>
      </div>
      <div className="bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full text-[9px] font-bold border border-blue-100 uppercase tracking-wide">
        BQP
      </div>
    </header>
  );
}

// -----------------------------------------------------------------------------
// SUB-COMPONENT: PracticeTab
// -----------------------------------------------------------------------------
interface PracticeTabProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
}

function PracticeTab({ progress, onUpdateProgress }: PracticeTabProps) {
  const categories = useMemo(() => {
    const counts: Record<string, number> = {};
    allQuestions.forEach((q) => {
      counts[q.category] = (counts[q.category] || 0) + 1;
    });
    return Object.keys(counts).map((name) => ({
      name,
      count: counts[name],
    }));
  }, []);
  
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [filterType, setFilterType] = useState<'all' | 'unanswered' | 'correct' | 'incorrect'>('all');
  const [viewMode, setViewMode] = useState<'single' | 'list'>('single');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});

  const filteredByCategory = useMemo(() => {
    if (selectedCategory === 'Tất cả') return allQuestions;
    return allQuestions.filter(q => q.category === selectedCategory);
  }, [selectedCategory]);

  const finalQuestions = useMemo(() => {
    return filteredByCategory.filter(q => {
      const isCorrect = progress.answeredCorrectIds.includes(q.id);
      const hasAnswered = q.id in progress.answersHistory || progress.answeredCorrectIds.includes(q.id);
      
      switch (filterType) {
        case 'unanswered': return !hasAnswered;
        case 'correct': return isCorrect;
        case 'incorrect': return hasAnswered && !isCorrect;
        case 'all':
        default: return true;
      }
    });
  }, [filteredByCategory, filterType, progress]);

  const activeIdx = Math.min(currentIdx, Math.max(0, finalQuestions.length - 1));
  const currentQuestion = finalQuestions[activeIdx];

  const handleSelectOption = (questionId: number, key: 'A' | 'B' | 'C' | 'D') => {
    if (questionId in revealedAnswers) return;

    setRevealedAnswers(prev => ({ ...prev, [questionId]: key }));
    const isCorrect = currentQuestion.correctAnswer === key;

    onUpdateProgress(prev => {
      const updatedAnswers = { ...prev.answersHistory, [questionId]: key };
      let updatedCorrect = [...prev.answeredCorrectIds];
      
      if (isCorrect) {
        if (!updatedCorrect.includes(questionId)) updatedCorrect.push(questionId);
      } else {
        updatedCorrect = updatedCorrect.filter(id => id !== questionId);
      }

      return {
        ...prev,
        answersHistory: updatedAnswers,
        answeredCorrectIds: updatedCorrect
      };
    });
  };

  const handleToggleBookmark = (questionId: number) => {
    onUpdateProgress(prev => {
      const isBookmarked = prev.bookmarkedIds.includes(questionId);
      const updatedBookmarks = isBookmarked
        ? prev.bookmarkedIds.filter(id => id !== questionId)
        : [...prev.bookmarkedIds, questionId];
      return { ...prev, bookmarkedIds: updatedBookmarks };
    });
  };

  return (
    <div className="px-4 py-4 select-none">
      {/* Subject Carousel Selector */}
      <div className="mb-4">
        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 font-mono flex items-center">
          <BookOpen className="w-3.5 h-3.5 mr-1 text-blue-600" />
          CHUYÊN ĐỀ ÔN TẬP
        </label>
        <div className="flex overflow-x-auto pb-1.5 gap-1.5 scrollbar-none snap-x">
          <button
            onClick={() => { setSelectedCategory('Tất cả'); setCurrentIdx(0); }}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold whitespace-nowrap transition-all border snap-start cursor-pointer ${
              selectedCategory === 'Tất cả'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-200'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Tất cả ({allQuestions.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => { setSelectedCategory(cat.name); setCurrentIdx(0); }}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold whitespace-nowrap transition-all border snap-start cursor-pointer ${
                selectedCategory === cat.name
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat.name} ({cat.count})
            </button>
          ))}
        </div>
      </div>

      {/* Control Tools Grid */}
      <div className="bg-slate-50 p-1.5 rounded-2xl border border-slate-100 mb-4 flex gap-2">
        <div className="flex items-center space-x-1 bg-slate-200/50 p-0.5 rounded-xl w-full">
          {(['all', 'unanswered', 'correct', 'incorrect'] as const).map((type) => (
            <button
              key={type}
              onClick={() => { setFilterType(type); setCurrentIdx(0); }}
              className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg uppercase tracking-wider transition-all cursor-pointer ${
                filterType === type ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {type === 'all' ? 'Tất cả' : type === 'unanswered' ? 'Chưa làm' : type === 'correct' ? 'Đúng' : 'Làm sai'}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Study Frame */}
      {finalQuestions.length === 0 ? (
        <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100 flex flex-col items-center py-10">
          <HelpCircle className="w-12 h-12 text-slate-300 mb-3" />
          <p className="text-slate-500 text-xs font-semibold max-w-xs mb-3">
            Đồng chí đã hoàn tất toàn bộ câu hỏi trong bộ lọc này!
          </p>
          <button
            onClick={() => { setFilterType('all'); setCurrentIdx(0); }}
            className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-md shadow-blue-100"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div>
          {/* Question Indicator Card Info */}
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2 px-1">
            <span className="font-extrabold text-slate-500 tracking-wider">HỌC TẬP • {selectedCategory}</span>
            <span className="font-bold">Câu {activeIdx + 1} / {finalQuestions.length}</span>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex flex-col">
            {/* Meta tags */}
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2.5">
              <span className="text-[10px] font-bold font-mono px-2 py-0.5 bg-slate-100 text-slate-500 rounded">
                ID: #{currentQuestion.id}
              </span>
              <div className="flex items-center space-x-1">
                {currentQuestion.clause && (
                  <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100/50">
                    {currentQuestion.clause} • {currentQuestion.document}
                  </span>
                )}
                <button
                  onClick={() => handleToggleBookmark(currentQuestion.id)}
                  className={`p-1 rounded-full transition-colors cursor-pointer ${
                    progress.bookmarkedIds.includes(currentQuestion.id) ? 'text-amber-500' : 'text-slate-300'
                  }`}
                >
                  <Star className="w-4 h-4 fill-current" />
                </button>
              </div>
            </div>

            {/* Question Text */}
            <h3 className="font-bold text-slate-800 text-xs leading-relaxed mb-4">
              {currentQuestion.question}
            </h3>

            {/* Choices list */}
            <div className="space-y-2">
              {currentQuestion.options.map((option) => {
                const isSelected = revealedAnswers[currentQuestion.id] === option.key || progress.answersHistory[currentQuestion.id] === option.key;
                const isCorrect = currentQuestion.correctAnswer === option.key;
                const showResults = currentQuestion.id in revealedAnswers;

                let optStyle = "border-slate-100 text-slate-700 bg-white hover:border-blue-500 hover:bg-slate-50/50";
                let keyStyle = "bg-slate-50 text-slate-400 border-slate-200";

                if (showResults) {
                  if (isCorrect) {
                    optStyle = "border-blue-600 bg-blue-50 text-blue-950 font-bold";
                    keyStyle = "bg-blue-600 text-white border-blue-700";
                  } else if (isSelected && !isCorrect) {
                    optStyle = "border-red-500 bg-red-50 text-red-950 font-semibold";
                    keyStyle = "bg-red-600 text-white border-red-700";
                  } else {
                    optStyle = "border-slate-50 bg-white text-slate-300 opacity-60";
                    keyStyle = "bg-slate-50 text-slate-300 border-slate-100";
                  }
                }

                return (
                  <button
                    key={option.key}
                    onClick={() => handleSelectOption(currentQuestion.id, option.key)}
                    disabled={showResults}
                    className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start space-x-2.5 text-xs cursor-pointer select-none active:scale-[0.99] ${optStyle}`}
                    style={{ minHeight: '44px' }}
                  >
                    <span className={`w-5.5 h-5.5 rounded-full font-mono flex items-center justify-center shrink-0 text-[10px] border font-bold ${keyStyle}`}>
                      {option.key}
                    </span>
                    <span className="pt-0.5 leading-snug">{option.text}</span>
                  </button>
                );
              })}
            </div>

            {/* Citations Box */}
            {(currentQuestion.id in revealedAnswers) && (
              <div className="mt-4 p-3 bg-blue-50 rounded-xl text-[10px] text-blue-900 border border-blue-100/50 flex items-start space-x-2 animate-fade-in leading-normal font-medium">
                <ShieldCheck className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <strong>Đáp án đúng là {currentQuestion.correctAnswer}.</strong> Căn cứ quy định tại{' '}
                  <strong>{currentQuestion.clause || 'Điều luật'}</strong> ({currentQuestion.document}).
                </div>
              </div>
            )}
          </div>

          {/* Nav arrows */}
          <div className="flex items-center justify-between mt-4 gap-3">
            <button
              onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
              disabled={activeIdx === 0}
              className="flex-1 py-3 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded-xl flex items-center justify-center space-x-1 hover:bg-slate-50 transition-colors disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Câu trước</span>
            </button>
            <button
              onClick={() => setCurrentIdx(prev => Math.min(finalQuestions.length - 1, prev + 1))}
              disabled={activeIdx === finalQuestions.length - 1}
              className="flex-1 py-3 bg-slate-900 text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-1 hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200 disabled:opacity-40 cursor-pointer"
            >
              <span>Câu tiếp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// SUB-COMPONENT: ExamTab
// -----------------------------------------------------------------------------
interface ExamTabProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
}

function ExamTab({ progress, onUpdateProgress }: ExamTabProps) {
  const [examStarted, setExamStarted] = useState<boolean>(false);
  const [examFinished, setExamFinished] = useState<boolean>(false);
  const [examSize, setExamSize] = useState<number>(30);
  
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [timeLeft, setTimeLeft] = useState<number>(1800);
  const [confirmSubmit, setConfirmSubmit] = useState<boolean>(false);
  const [timeSpent, setTimeSpent] = useState<number>(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startNewExam = (size: number) => {
    // Pick N random questions
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    const picked = shuffled.slice(0, size);
    
    setExamQuestions(picked);
    setExamSize(size);
    setUserAnswers({});
    setCurrentIdx(0);
    setTimeLeft(size * 60);
    setTimeSpent(0);
    setExamStarted(true);
    setExamFinished(false);
    setConfirmSubmit(false);
  };

  useEffect(() => {
    if (examStarted && !examFinished) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleFinalizeExam(true);
            return 0;
          }
          setTimeSpent((spent) => spent + 1);
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [examStarted, examFinished]);

  const handleFinalizeExam = (force: boolean = false) => {
    if (!force && !confirmSubmit) {
      setConfirmSubmit(true);
      return;
    }

    if (timerRef.current) clearInterval(timerRef.current);
    setExamFinished(true);
    setConfirmSubmit(false);

    let correctCount = 0;
    const correctIds: number[] = [];
    const incorrectIds: number[] = [];

    examQuestions.forEach((q) => {
      const ans = userAnswers[q.id];
      if (ans === q.correctAnswer) {
        correctCount++;
        correctIds.push(q.id);
      } else {
        incorrectIds.push(q.id);
      }
    });

    const newHistory: ExamHistory = {
      date: new Date().toLocaleDateString('vi-VN') + ' ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      score: correctCount,
      total: examQuestions.length,
      timeSpent,
      correctIds,
      incorrectIds,
    };

    onUpdateProgress((prev) => {
      const updatedCorrect = [...prev.answeredCorrectIds];
      correctIds.forEach(id => {
        if (!updatedCorrect.includes(id)) updatedCorrect.push(id);
      });

      return {
        ...prev,
        answeredCorrectIds: updatedCorrect,
        examHistory: [newHistory, ...prev.examHistory],
      };
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const scoreStats = useMemo(() => {
    if (!examFinished) return { score: 0, percent: 0, isPassed: false };
    let correct = 0;
    examQuestions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) correct++;
    });
    const percent = Math.round((correct / examQuestions.length) * 100);
    return { score: correct, percent, isPassed: percent >= 80 };
  }, [examFinished, examQuestions, userAnswers]);

  const activeQuestion = examQuestions[currentIdx];

  return (
    <div className="px-4 py-4 select-none">
      {/* EXAM PREPARATION SETUP PANEL */}
      {!examStarted && (
        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-200 text-center">
          <div className="w-14 h-14 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-3">
            <Timer className="w-7 h-7" />
          </div>
          <h2 className="text-base font-extrabold text-slate-800 mb-1">Khảo sát Thi thử 2026</h2>
          <p className="text-slate-500 text-[11px] leading-relaxed mb-5 max-w-xs mx-auto">
            Hệ thống tạo đề tự động từ 140 câu hỏi điều lệnh, quy chế kỷ luật quân đội và nồng độ cồn.
          </p>

          <div className="bg-slate-50 p-3.5 rounded-2xl mb-5 text-left border border-slate-100">
            <h4 className="font-bold text-slate-700 text-xs mb-2">Quy chế sát hạch điều lệnh:</h4>
            <ul className="text-[10px] text-slate-600 space-y-1.5 font-medium leading-normal">
              <li>• Thời lượng: 1 phút / 1 câu hỏi.</li>
              <li>• Điểm đạt yêu cầu: <strong className="text-blue-600">80% trở lên</strong>.</li>
              <li>• Không hiển thị đáp án trong lúc làm bài thi.</li>
              <li>• Hệ thống tự động thu bài khi đồng hồ đếm ngược hết giờ.</li>
            </ul>
          </div>

          {/* Exam size picker */}
          <div className="mb-6">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 font-mono">
              SỐ LƯỢNG CÂU HỎI ĐỀ THI
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[20, 30, 40].map((size) => (
                <button
                  key={size}
                  onClick={() => setExamSize(size)}
                  className={`py-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    examSize === size
                      ? 'border-blue-600 bg-blue-50 text-blue-700 font-extrabold shadow-sm'
                      : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {size} Câu
                  <span className="block text-[9px] font-normal text-slate-400 mt-0.5">{size} phút</span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => startNewExam(examSize)}
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-lg shadow-slate-200 transition-all cursor-pointer"
          >
            Bắt đầu làm bài thi
          </button>
        </div>
      )}

      {/* ONGOING EXAM INTERFACE */}
      {examStarted && !examFinished && (
        <div>
          {/* Header Panel */}
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 mb-4 flex items-center justify-between">
            <div className="flex items-center space-x-1.5 text-blue-600 font-mono">
              <Clock className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-bold">{formatTime(timeLeft)}</span>
            </div>

            <div className="text-[10px] text-slate-500 font-bold font-mono">
              ĐÃ LÀM: {Object.keys(userAnswers).length} / {examQuestions.length}
            </div>

            <button
              onClick={() => handleFinalizeExam()}
              className="py-1 px-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg text-[9px] uppercase tracking-wide cursor-pointer shadow-sm shadow-red-100"
            >
              Nộp bài
            </button>
          </div>

          {/* Palette Selector */}
          <div className="bg-white p-3 rounded-2xl border border-slate-100 mb-4">
            <div className="grid grid-cols-10 gap-1 overflow-y-auto max-h-16 pr-1">
              {examQuestions.map((q, idx) => {
                const isAnswered = q.id in userAnswers;
                const isActive = idx === currentIdx;

                let btnStyle = "bg-slate-50 text-slate-500 border-slate-100 hover:bg-slate-100";
                if (isAnswered) btnStyle = "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200";
                if (isActive) btnStyle = "bg-blue-600 text-white border-blue-600 font-bold shadow-sm shadow-blue-200";

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-6 rounded-md text-[9px] border flex items-center justify-center transition-all cursor-pointer ${btnStyle}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Question Card */}
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 mb-4 min-h-[220px]">
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2.5">
              <span className="text-[9px] font-bold font-mono px-2 py-0.5 bg-slate-100 text-slate-500 rounded">
                Câu hỏi {currentIdx + 1} / {examQuestions.length}
              </span>
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider truncate max-w-[50%]">
                {activeQuestion.category}
              </span>
            </div>

            <p className="font-bold text-slate-800 text-xs leading-relaxed mb-4">
              {activeQuestion.question}
            </p>

            <div className="space-y-2">
              {activeQuestion.options.map((option) => {
                const isChosen = userAnswers[activeQuestion.id] === option.key;

                return (
                  <button
                    key={option.key}
                    onClick={() => setUserAnswers(prev => ({ ...prev, [activeQuestion.id]: option.key }))}
                    className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start space-x-2.5 text-xs cursor-pointer select-none ${
                      isChosen
                        ? 'border-blue-600 bg-blue-50 text-blue-950 font-bold'
                        : 'border-slate-100 bg-white hover:border-blue-500 hover:bg-slate-50/50 text-slate-700'
                    }`}
                    style={{ minHeight: '44px' }}
                  >
                    <span className={`w-5.5 h-5.5 rounded-full font-mono flex items-center justify-center shrink-0 text-[10px] border ${
                      isChosen ? 'bg-blue-600 text-white border-blue-700' : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}>
                      {option.key}
                    </span>
                    <span className="pt-0.5 leading-snug">{option.text}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prev / Next Nav */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
              disabled={currentIdx === 0}
              className="flex-1 py-3 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded-xl flex items-center justify-center space-x-1 hover:bg-slate-50 transition-colors disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Câu trước</span>
            </button>
            <button
              onClick={() => setCurrentIdx(prev => Math.min(examQuestions.length - 1, prev + 1))}
              disabled={currentIdx === examQuestions.length - 1}
              className="flex-1 py-3 bg-slate-900 text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-1 hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200 disabled:opacity-40 cursor-pointer"
            >
              <span>Câu tiếp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Confirm submit Modal Overlay */}
          {confirmSubmit && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-[200]">
              <div className="bg-white rounded-[32px] p-6 w-full max-w-xs shadow-2xl border border-slate-200 text-center">
                <AlertTriangle className="w-10 h-10 text-red-500 mx-auto mb-2" />
                <h3 className="font-extrabold text-slate-800 text-sm mb-1">Nộp bài khảo sát?</h3>
                <p className="text-[10px] text-slate-500 mb-4 leading-normal">
                  Đồng chí mới làm <strong>{Object.keys(userAnswers).length} / {examQuestions.length} câu</strong>. Hãy kiểm tra kỹ trước khi chấm điểm.
                </p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setConfirmSubmit(false)}
                    className="flex-1 py-2.5 border border-slate-200 text-slate-600 text-[10px] font-bold rounded-xl"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    onClick={() => handleFinalizeExam(true)}
                    className="flex-1 py-2.5 bg-red-600 text-white text-[10px] font-bold rounded-xl shadow-sm shadow-red-100"
                  >
                    Nộp bài thi
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* EXAM RESULTS & QUESTION REVIEWS */}
      {examStarted && examFinished && (
        <div className="space-y-4">
          {/* Main Results Scorecard Card */}
          <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-200 text-center relative overflow-hidden">
            <div className={`absolute top-0 inset-x-0 h-1.5 ${scoreStats.isPassed ? 'bg-blue-600' : 'bg-red-500'}`}></div>

            <Award className="w-10 h-10 text-amber-500 mx-auto mb-2" />
            <h3 className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest font-mono">BÁO CÁO KẾT QUẢ THI</h3>

            <div className="my-3">
              <span className={`text-4xl font-extrabold font-mono tracking-tight ${scoreStats.isPassed ? 'text-blue-600' : 'text-red-500'}`}>
                {scoreStats.score}
              </span>
              <span className="text-slate-400 font-mono text-base"> / {examQuestions.length}</span>
              <p className="text-[10px] text-slate-400 mt-1">Đúng {scoreStats.percent}% tổng số câu hỏi</p>
            </div>

            <div className={`inline-flex px-3 py-1 rounded-full text-[10px] font-bold mb-4 border ${
              scoreStats.isPassed ? 'bg-blue-50 text-blue-800 border-blue-100' : 'bg-red-50 text-red-800 border-red-100'
            }`}>
              {scoreStats.isPassed ? '✓ ĐẠT CHỈ TIÊU' : '✗ CHƯA ĐẠT CHỈ TIÊU'}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => startNewExam(examQuestions.length)}
                className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold rounded-xl uppercase tracking-wider cursor-pointer shadow-lg shadow-slate-200 transition-all"
              >
                Làm đề khác
              </button>
              <button
                onClick={() => setExamStarted(false)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200 text-[10px] font-bold rounded-xl uppercase tracking-wider cursor-pointer transition-all"
              >
                Trang thi thử
              </button>
            </div>
          </div>

          {/* Explanatory subtitle */}
          <div className="text-center pb-1">
            <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest font-mono">CHI TIẾT ĐÁP ÁN BÀI THI</h4>
          </div>

          {/* List answers */}
          <div className="space-y-4">
            {examQuestions.map((q, idx) => {
              const uAns = userAnswers[q.id];
              const isCorrect = uAns === q.correctAnswer;

              return (
                <div key={q.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col relative overflow-hidden">
                  <div className={`absolute left-0 inset-y-0 w-1 ${isCorrect ? 'bg-blue-500' : 'bg-red-500'}`}></div>

                  <div className="flex items-center justify-between mb-2.5 border-b border-slate-100 pb-2 pl-1.5">
                    <span className="text-[9px] font-bold font-mono">
                      Câu {idx + 1} | <span className={isCorrect ? 'text-blue-700' : 'text-red-500'}>{isCorrect ? 'Đúng' : 'Sai'}</span>
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">
                      {q.clause}
                    </span>
                  </div>

                  <p className="font-semibold text-slate-800 text-xs leading-relaxed mb-3 pl-1.5">
                    {q.question}
                  </p>

                  <div className="space-y-1.5 pl-1.5">
                    {q.options.map((option) => {
                      const isOptionChosen = uAns === option.key;
                      const isOptionCorrect = q.correctAnswer === option.key;

                      let optStyle = "border-slate-100 text-slate-400";
                      let keyStyle = "bg-slate-100 text-slate-400 border-slate-200";

                      if (isOptionCorrect) {
                        optStyle = "border-blue-500 bg-blue-50 text-blue-950 font-bold";
                        keyStyle = "bg-blue-600 text-white border-blue-700";
                      } else if (isOptionChosen && !isCorrect) {
                        optStyle = "border-red-300 bg-red-50 text-red-950 font-semibold";
                        keyStyle = "bg-red-600 text-white border-red-700";
                      }

                      return (
                        <div key={option.key} className={`p-2 rounded-xl border text-[10px] leading-relaxed flex items-start space-x-2 ${optStyle}`}>
                          <span className={`w-4.5 h-4.5 rounded-full font-mono flex items-center justify-center shrink-0 text-[9px] border font-bold ${keyStyle}`}>
                            {option.key}
                          </span>
                          <span className="pt-0.5">{option.text}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-2.5 p-2 bg-blue-50 rounded-lg text-[9px] text-blue-900 leading-normal pl-2 ml-1.5 border border-blue-100/50">
                    Đáp án đúng: <strong>{q.correctAnswer}</strong>. Căn cứ: <strong>{q.clause || 'Quy định'}</strong> ({q.document}).
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// SUB-COMPONENT: SearchTab
// -----------------------------------------------------------------------------
interface SearchTabProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
}

function SearchTab({ progress, onUpdateProgress }: SearchTabProps) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedDocFilter, setSelectedDocFilter] = useState<string>('Tất cả');

  const documentFilters = [
    'Tất cả',
    'Thông tư 143/2023',
    'Thông tư 24/2026',
    'Nghị định 168',
    'Chỉ thị 79/2022',
    'Nghị định 22/2024'
  ];

  const matchesDocument = (q: Question, filter: string) => {
    if (filter === 'Tất cả') return true;
    if (filter === 'Thông tư 143/2023' && q.document?.includes('143/2023')) return true;
    if (filter === 'Thông tư 24/2026' && q.document?.includes('24/2026')) return true;
    if (filter === 'Nghị định 168' && q.document?.includes('168')) return true;
    if (filter === 'Chỉ thị 79/2022' && q.document?.includes('79/2022')) return true;
    if (filter === 'Nghị định 22/2024' && q.document?.includes('22/2024')) return true;
    return false;
  };

  const searchResults = useMemo(() => {
    const cleanedSearch = searchTerm.trim().toLowerCase();
    
    return allQuestions.filter((q) => {
      if (!matchesDocument(q, selectedDocFilter)) return false;
      if (!cleanedSearch) return true;

      const inQuestion = q.question.toLowerCase().includes(cleanedSearch);
      const inClause = q.clause?.toLowerCase().includes(cleanedSearch) || false;
      const inDoc = q.document?.toLowerCase().includes(cleanedSearch) || false;
      const inCategory = q.category.toLowerCase().includes(cleanedSearch);
      const inOptions = q.options.some((opt) => opt.text.toLowerCase().includes(cleanedSearch));

      return inQuestion || inClause || inDoc || inCategory || inOptions;
    });
  }, [searchTerm, selectedDocFilter]);

  const handleToggleBookmark = (id: number) => {
    onUpdateProgress(prev => {
      const isBookmarked = prev.bookmarkedIds.includes(id);
      const updatedBookmarks = isBookmarked
        ? prev.bookmarkedIds.filter(bId => bId !== id)
        : [...prev.bookmarkedIds, id];
      return { ...prev, bookmarkedIds: updatedBookmarks };
    });
  };

  return (
    <div className="px-4 py-4 select-none">
      {/* Input */}
      <div className="relative mb-3.5">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Nhập từ khóa tìm luật, điều, nghị định..."
          className="w-full pl-9 pr-9 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all shadow-sm"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Doc tags filters */}
      <div className="mb-4">
        <div className="flex overflow-x-auto pb-1 gap-1.5 scrollbar-none snap-x">
          {documentFilters.map((doc) => (
            <button
              key={doc}
              onClick={() => setSelectedDocFilter(doc)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold whitespace-nowrap border snap-start cursor-pointer transition-all ${
                selectedDocFilter === doc
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-200'
                  : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {doc}
            </button>
          ))}
        </div>
      </div>

      {/* Counter details */}
      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-3 px-1">
        <span className="font-extrabold tracking-wider text-slate-500">KẾT QUẢ TRA CỨU</span>
        <span>Có <strong>{searchResults.length}</strong> kết quả khớp</span>
      </div>

      {/* Results grid */}
      {searchResults.length === 0 ? (
        <div className="bg-slate-50 rounded-2xl p-8 text-center border border-slate-100 flex flex-col items-center">
          <AlertCircle className="w-10 h-10 text-slate-300 mb-2" />
          <p className="text-slate-500 text-xs font-medium">Không tìm thấy tài liệu điều lệnh phù hợp.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {searchResults.map((q) => {
            const isBookmarked = progress.bookmarkedIds.includes(q.id);

            return (
              <div key={q.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col">
                <div className="flex items-center justify-between mb-2.5 border-b border-slate-100 pb-2">
                  <span className="text-[10px] font-bold font-mono text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100/50">
                    ID: #{q.id}
                  </span>
                  <div className="flex items-center space-x-1.5">
                    {q.clause && (
                      <span className="text-[9px] text-slate-500 font-mono font-bold bg-slate-100 px-1.5 py-0.5 rounded">
                        {q.clause} • {q.document}
                      </span>
                    )}
                    <button
                      onClick={() => handleToggleBookmark(q.id)}
                      className={`p-1 rounded-full transition-colors cursor-pointer ${
                        isBookmarked ? 'text-amber-500' : 'text-slate-300'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                </div>

                <p className="font-semibold text-slate-800 text-xs leading-relaxed mb-3">
                  {q.question}
                </p>

                <div className="space-y-1.5">
                  {q.options.map((option) => {
                    const isCorrect = q.correctAnswer === option.key;

                    return (
                      <div
                        key={option.key}
                        className={`p-2 rounded-xl border text-[10px] leading-relaxed flex items-start space-x-2 ${
                          isCorrect
                            ? 'border-blue-500 bg-blue-50 text-blue-950 font-bold'
                            : 'border-slate-100 bg-white text-slate-400'
                        }`}
                      >
                        <span className={`w-4.5 h-4.5 rounded-full font-mono flex items-center justify-center shrink-0 text-[9px] border font-bold ${
                          isCorrect ? 'bg-blue-600 text-white border-blue-700' : 'bg-slate-100 text-slate-400 border-slate-200'
                        }`}>
                          {option.key}
                        </span>
                        <span className="pt-0.5 leading-snug">{option.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// SUB-COMPONENT: StatsTab
// -----------------------------------------------------------------------------
interface StatsTabProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onResetProgress: () => void;
}

function StatsTab({ progress, onUpdateProgress, onResetProgress }: StatsTabProps) {
  const [showConfirmReset, setConfirmReset] = useState<boolean>(false);
  const [activeSubTab, setActiveSubTab] = useState<'bookmarks' | 'history' | 'breakdown'>('bookmarks');
  const [answersBookmarked, setAnswersBookmarked] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});

  const totalQuestions = allQuestions.length;
  const masteredCount = progress.answeredCorrectIds.length;
  const masteredPercent = Math.round((masteredCount / totalQuestions) * 100) || 0;

  const categoryStats = useMemo(() => {
    // Generate unique list
    const counts: Record<string, number> = {};
    allQuestions.forEach((q) => { counts[q.category] = (counts[q.category] || 0) + 1; });
    const categories = Object.keys(counts).map(name => ({ name, count: counts[name] }));

    return categories.map((cat) => {
      const catQuestions = allQuestions.filter(q => q.category === cat.name);
      const catIds = catQuestions.map(q => q.id);
      const catMastered = progress.answeredCorrectIds.filter(id => catIds.includes(id)).length;
      const catPercent = Math.round((catMastered / catQuestions.length) * 100) || 0;

      return {
        name: cat.name,
        total: catQuestions.length,
        mastered: catMastered,
        percent: catPercent,
      };
    });
  }, [progress.answeredCorrectIds]);

  const bookmarkedQuestions = useMemo(() => {
    return allQuestions.filter(q => progress.bookmarkedIds.includes(q.id));
  }, [progress.bookmarkedIds]);

  const avgExamScore = useMemo(() => {
    if (progress.examHistory.length === 0) return null;
    const totalPercent = progress.examHistory.reduce((acc, exam) => {
      return acc + Math.round((exam.score / exam.total) * 100);
    }, 0);
    return Math.round(totalPercent / progress.examHistory.length);
  }, [progress.examHistory]);

  const handleToggleBookmark = (id: number) => {
    onUpdateProgress(prev => ({
      ...prev,
      bookmarkedIds: prev.bookmarkedIds.filter(bId => bId !== id),
    }));
  };

  const handleSelectBookmarkOption = (qId: number, key: 'A' | 'B' | 'C' | 'D', correctAnswer: 'A' | 'B' | 'C' | 'D') => {
    setAnswersBookmarked(prev => ({ ...prev, [qId]: key }));

    if (key === correctAnswer) {
      onUpdateProgress(prev => {
        const correct = [...prev.answeredCorrectIds];
        if (!correct.includes(qId)) correct.push(qId);
        return { ...prev, answeredCorrectIds: correct };
      });
    }
  };

  return (
    <div className="px-4 py-4 select-none">
      {/* Top dashboard panel */}
      <div className="bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 mb-5 relative overflow-hidden shadow-md shadow-slate-950/5">
        <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-blue-500/10 rounded-full blur-xl pointer-events-none"></div>

        <div className="flex items-center justify-between">
          <div className="space-y-1 max-w-[65%]">
            <span className="text-[9px] font-bold text-blue-400 tracking-widest font-mono uppercase">TIẾN ĐỘ THI CỬ</span>
            <h2 className="text-sm font-extrabold leading-tight">Làm chủ văn bản bộ luật</h2>
            <p className="text-[10px] text-slate-300/90 leading-normal mt-1">
              Đồng chí đã trả lời đúng <strong>{masteredCount}</strong> trên tổng số <strong>{totalQuestions}</strong> câu trắc nghiệm.
            </p>
          </div>

          {/* Simple Circular Ring */}
          <div className="relative w-16 h-16 shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="4"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-blue-500"
                strokeDasharray={`${masteredPercent}, 100`}
                strokeWidth="4"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center font-mono">
              <span className="text-xs font-bold text-blue-400 leading-none">{masteredPercent}%</span>
              <span className="text-[7px] text-slate-400 mt-0.5 uppercase tracking-wider font-semibold">Làm chủ</span>
            </div>
          </div>
        </div>

        {/* Dashboard metrics */}
        <div className="grid grid-cols-2 gap-4 mt-4 pt-3 border-t border-slate-850 text-center font-mono">
          <div>
            <span className="block text-sm font-bold text-blue-400 leading-none">
              {progress.examHistory.length}
            </span>
            <span className="text-[8px] text-slate-400 uppercase mt-1 inline-block font-semibold tracking-wider">Đã thi thử</span>
          </div>
          <div>
            <span className="block text-sm font-bold text-blue-400 leading-none">
              {avgExamScore !== null ? `${avgExamScore}%` : 'N/A'}
            </span>
            <span className="text-[8px] text-slate-400 uppercase mt-1 inline-block font-semibold tracking-wider">Điểm số TB</span>
          </div>
        </div>
      </div>

      {/* Sub tabs list controller */}
      <div className="flex bg-slate-100 p-1 rounded-2xl mb-4 border border-slate-200">
        <button
          onClick={() => setActiveSubTab('bookmarks')}
          className={`flex-1 py-1.5 text-[10px] font-bold rounded-xl uppercase tracking-wider transition-all cursor-pointer ${
            activeSubTab === 'bookmarks' ? 'bg-white text-blue-950 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Đã lưu ({bookmarkedQuestions.length})
        </button>
        <button
          onClick={() => setActiveSubTab('history')}
          className={`flex-1 py-1.5 text-[10px] font-bold rounded-xl uppercase tracking-wider transition-all cursor-pointer ${
            activeSubTab === 'history' ? 'bg-white text-blue-950 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Lịch sử ({progress.examHistory.length})
        </button>
        <button
          onClick={() => setActiveSubTab('breakdown')}
          className={`flex-1 py-1.5 text-[10px] font-bold rounded-xl uppercase tracking-wider transition-all cursor-pointer ${
            activeSubTab === 'breakdown' ? 'bg-white text-blue-950 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Mục lục luật
        </button>
      </div>

      {/* SUB TABS CONTENT VIEWER */}

      {/* 1. BOOKMARKS */}
      {activeSubTab === 'bookmarks' && (
        <div className="space-y-4">
          {bookmarkedQuestions.length === 0 ? (
            <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100 flex flex-col items-center">
              <Star className="w-8 h-8 text-slate-300 mb-2" />
              <h4 className="font-bold text-slate-700 text-xs mb-1">Chưa có câu hỏi đã lưu</h4>
              <p className="text-slate-500 text-[10px] max-w-xs leading-normal">
                Các câu hỏi khó được đánh dấu sao sẽ hiển thị ở đây để đồng chí ôn luyện riêng biệt.
              </p>
            </div>
          ) : (
            bookmarkedQuestions.map((q) => {
              const bAnswer = answersBookmarked[q.id];
              const isRevealed = q.id in answersBookmarked;

              return (
                <div key={q.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
                    <span className="text-[9px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded font-mono border border-blue-100/50">
                      ID: #{q.id} • {q.clause}
                    </span>
                    <button
                      onClick={() => handleToggleBookmark(q.id)}
                      className="text-amber-500 p-1 hover:text-slate-300 transition-colors cursor-pointer"
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  </div>

                  <p className="font-semibold text-slate-800 text-xs leading-relaxed mb-3">
                    {q.question}
                  </p>

                  <div className="space-y-1.5">
                    {q.options.map((option) => {
                      const isChosen = bAnswer === option.key;
                      const isCorrect = q.correctAnswer === option.key;

                      let btnStyle = "border-slate-100 bg-white text-slate-700 hover:bg-slate-50";
                      let keyStyle = "bg-slate-50 text-slate-400 border-slate-200 font-bold";

                      if (isRevealed) {
                        if (isCorrect) {
                          btnStyle = "border-blue-500 bg-blue-50 text-blue-950 font-bold";
                          keyStyle = "bg-blue-600 text-white border-blue-700";
                        } else if (isChosen && !isCorrect) {
                          btnStyle = "border-red-400 bg-red-50 text-red-950 font-semibold";
                          keyStyle = "bg-red-500 text-white border-red-600";
                        } else {
                          btnStyle = "border-slate-50 bg-white text-slate-300 opacity-60";
                          keyStyle = "bg-slate-50 text-slate-300 border-slate-100";
                        }
                      }

                      return (
                        <button
                          key={option.key}
                          onClick={() => handleSelectBookmarkOption(q.id, option.key, q.correctAnswer)}
                          disabled={isRevealed}
                          className={`w-full text-left p-2.5 rounded-2xl border text-[11px] leading-relaxed flex items-start space-x-2 transition-all cursor-pointer ${btnStyle}`}
                        >
                          <span className={`w-5 h-5 rounded-full font-mono flex items-center justify-center shrink-0 text-[10px] border ${keyStyle}`}>
                            {option.key}
                          </span>
                          <span className="pt-0.5 leading-snug">{option.text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isRevealed && (
                    <div className="mt-3 p-2 bg-blue-50 rounded-lg text-[9px] text-blue-900 border border-blue-100/50 leading-normal font-medium flex items-start space-x-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                      <span>Căn cứ: <strong>{q.clause || 'Điều luật'}</strong> ({q.document}).</span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* 2. HISTORY */}
      {activeSubTab === 'history' && (
        <div className="space-y-3">
          {progress.examHistory.length === 0 ? (
            <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100 flex flex-col items-center">
              <History className="w-8 h-8 text-slate-300 mb-2" />
              <h4 className="font-bold text-slate-700 text-xs mb-1">Chưa có lịch sử làm bài thi</h4>
              <p className="text-slate-500 text-[10px] max-w-xs">
                Hãy tiến hành làm bài thi tại tab "Thi thử" để đánh giá năng lực của mình.
              </p>
            </div>
          ) : (
            progress.examHistory.map((exam, idx) => {
              const pass = Math.round((exam.score / exam.total) * 100) >= 80;

              return (
                <div key={idx} className="bg-white rounded-2xl p-3 border border-slate-100 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-400 font-bold font-mono block">
                      {exam.date}
                    </span>
                    <h5 className="font-bold text-slate-800 text-xs">
                      Khảo sát ngẫu nhiên {exam.total} câu
                    </h5>
                    <p className="text-[9px] text-slate-400 font-mono">
                      Thời gian: {Math.floor(exam.timeSpent / 60)} phút {exam.timeSpent % 60} giây
                    </p>
                  </div>

                  <div className="text-right">
                    <span className={`text-sm font-extrabold font-mono ${pass ? 'text-blue-700' : 'text-red-600'}`}>
                      {exam.score}/{exam.total}
                    </span>
                    <span className={`block text-[8px] font-bold px-1.5 py-0.5 rounded-full mt-1 ${
                      pass ? 'bg-blue-50 text-blue-800 border border-blue-100' : 'bg-red-50 text-red-800 border border-red-100'
                    }`}>
                      {pass ? 'ĐẠT' : 'HỎNG'}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* 3. BREAKDOWN */}
      {activeSubTab === 'breakdown' && (
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 space-y-4">
          <h4 className="font-bold text-slate-800 text-xs mb-2">
            Mục lục tỉ lệ làm đúng theo chuyên đề
          </h4>
          
          <div className="space-y-4.5">
            {categoryStats.map((cat) => (
              <div key={cat.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-semibold text-slate-600">
                  <span className="truncate max-w-[70%]" title={cat.name}>{cat.name}</span>
                  <span className="font-mono text-slate-500">{cat.mastered}/{cat.total} câu ({cat.percent}%)</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 transition-all rounded-full"
                    style={{ width: `${cat.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reset progress */}
      <div className="mt-8 border-t border-slate-200 pt-5">
        {!showConfirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="w-full py-2.5 bg-red-50 hover:bg-red-100 border border-red-100 text-red-700 rounded-xl text-xs font-bold flex items-center justify-center space-x-1 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Xóa lịch sử & làm lại từ đầu</span>
          </button>
        ) : (
          <div className="bg-red-50 border border-red-100 p-3.5 rounded-2xl text-center">
            <h4 className="font-bold text-red-950 text-xs mb-1">Đồng chí chắc chắn muốn xóa?</h4>
            <p className="text-[9px] text-red-800/90 leading-relaxed mb-3">
              Toàn bộ dữ liệu luyện thi, các câu hỏi đã lưu, lịch sử thi thử sẽ bị xóa vĩnh viễn và không thể khôi phục.
            </p>
            <div className="flex space-x-2">
              <button
                onClick={() => setConfirmReset(false)}
                className="flex-1 py-1.5 bg-white border border-slate-200 text-slate-700 text-[10px] font-bold rounded-lg cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="flex-1 py-1.5 bg-red-600 hover:bg-red-500 text-white text-[10px] font-bold rounded-lg cursor-pointer shadow-sm shadow-red-100"
              >
                Xác nhận xóa
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
