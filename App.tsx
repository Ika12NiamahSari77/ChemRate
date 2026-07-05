
import React, { useState, useEffect } from 'react';
import { View, UserAnswer } from './types';
import { QUESTIONS } from './constants';
import LandingPage from './components/LandingPage';
import IntroPage from './components/IntroPage';
import Dashboard from './components/Dashboard';
import Guide from './components/Guide';
import ChapterMap from './components/ChapterMap';
import QuizSelection from './components/QuizSelection';
import QuestionGrid from './components/QuestionGrid';
import Quiz from './components/Quiz';
import Results from './components/Results';
import Glossary from './components/Glossary';
import Profile from './components/Profile';

export interface QuizTopic {
  id: number;
  title: string;
  questions: number[];
}

const TOPICS: QuizTopic[] = [
  { id: 1, title: 'Konsep Laju Reaksi & Teori Tumbukan', questions: [1, 2, 3, 4, 5, 6] },
  { id: 2, title: 'Faktor - faktor yang mempengaruhi Laju Reaksi', questions: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20] },
  { id: 3, title: 'Persamaan Laju Reaksi & Orde Reaksi', questions: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40] },
];

const InteractiveComicBG: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMousePos({ 
        x: (e.clientX / window.innerWidth - 0.5) * 60, 
        y: (e.clientY / window.innerHeight - 0.5) * 60 
      });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Radiant Sunburst Layer */}
      <div className="absolute inset-0 sunburst animate-spin-slow origin-center scale-[2.5] opacity-25"></div>
      
      {/* Soft Comic Halftone Overlay */}
      <div className="absolute inset-0 halftone-bg opacity-40"></div>

      {/* Floating Kinetic Elements */}
      <div 
        className="absolute top-[5%] left-[2%] animate-float transition-transform duration-500 ease-out z-10"
        style={{ transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` }}
      >
         <div className="text-[12rem] opacity-[0.35] drop-shadow-[8px_8px_0px_#000] rotate-[-10deg]">🔬</div>
      </div>

      <div 
        className="absolute top-[5%] right-[2%] animate-float transition-transform duration-700 ease-out z-10"
        style={{ transform: `translate(${mousePos.x * -0.5}px, ${mousePos.y * 0.5}px)`, animationDelay: '1s' }}
      >
         <div className="text-[11rem] opacity-[0.35] drop-shadow-[8px_8px_0px_#000] rotate-[15deg]">⚛️</div>
      </div>

      <div 
        className="absolute bottom-[5%] left-[2%] animate-float transition-transform duration-1000 ease-out z-10"
        style={{ transform: `translate(${mousePos.x * 0.8}px, ${mousePos.y * -0.8}px)`, animationDelay: '0.5s' }}
      >
         <div className="text-[13rem] opacity-[0.4] drop-shadow-[8px_8px_0px_#000] rotate-[10deg]">⚗️</div>
      </div>

      <div 
        className="absolute bottom-[5%] right-[2%] animate-float transition-transform duration-400 ease-out z-10"
        style={{ transform: `translate(${mousePos.x * -0.8}px, ${mousePos.y * -0.8}px)`, animationDelay: '2s' }}
      >
         <div className="text-[12rem] opacity-[0.4] drop-shadow-[8px_8px_0px_#000] rotate-[-20deg]">🧪</div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/40"></div>
    </div>
  );
};

const ThemeToggle: React.FC<{ darkMode: boolean, toggle: () => void }> = ({ darkMode, toggle }) => (
  <button 
    onClick={toggle}
    className="w-14 h-14 bg-white dark:bg-slate-800 border-4 border-black rounded-2xl flex items-center justify-center transition-all shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none hover:rotate-6 pointer-events-auto"
  >
    {darkMode ? <span className="text-2xl">☀️</span> : <span className="text-2xl">🌙</span>}
  </button>
);

const GlobalHeader: React.FC<{ darkMode: boolean, toggleTheme: () => void }> = ({ darkMode, toggleTheme }) => (
  <header className="absolute top-0 left-0 right-0 z-[10000] pointer-events-none p-6 md:p-8 flex justify-between items-center">
    <div className="pointer-events-auto">
      <ThemeToggle darkMode={darkMode} toggle={toggleTheme} />
    </div>
    <div className="pointer-events-auto group">
      <img 
        src="https://logodix.com/logo/680746.png" 
        alt="Logo UM" 
        className="h-16 md:h-24 object-contain transition-all group-hover:scale-110 group-hover:rotate-3 drop-shadow-[4px_4px_0px_rgba(0,0,0,0.5)]" 
      />
    </div>
  </header>
);

const DeveloperWatermark: React.FC = () => (
  <footer className="w-full py-8 flex flex-col items-center justify-center gap-3 opacity-70 hover:opacity-100 transition-all">
    <div className="flex items-center gap-4">
      <div className="h-[2px] w-12 bg-gradient-to-r from-transparent to-amber-500/50"></div>
      <p className="font-black text-[9px] uppercase tracking-[0.5em] text-amber-500/80">
        Intellectual Property Dossier
      </p>
      <div className="h-[2px] w-12 bg-gradient-to-l from-transparent to-amber-500/50"></div>
    </div>
    <div className="group relative">
      <div className="absolute -inset-1 bg-yellow-400 rounded-full blur opacity-25 group-hover:opacity-50 transition-opacity"></div>
      <div className="relative bg-slate-950/80 backdrop-blur-md px-8 py-3 border-2 border-black rounded-full flex items-center gap-4 shadow-[5px_5px_0px_#000] transform transition-transform group-hover:-translate-y-1">
        <div className="flex items-center gap-2">
          <span className="text-yellow-400 font-black text-sm comic-font italic">ChemRate</span>
          <span className="text-white/20 text-xs">|</span>
          <span className="text-white font-black text-xs uppercase tracking-tighter">Ika Ni'amah Sari</span>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2 mt-1">
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">© 2026</p>
      <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">UM Chemistry Education</p>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.LANDING);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState<QuizTopic | null>(null);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [score, setScore] = useState<number | null>(null);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('chemrate_theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('chemrate_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const navigateTo = (view: View) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleAnswer = (questionId: number, selectedOption: string) => {
    setAnswers(prev => {
      const existing = prev.find(a => a.questionId === questionId);
      if (existing) return prev.map(a => a.questionId === questionId ? { ...a, selectedOption } : a);
      return [...prev, { questionId, selectedOption }];
    });
  };

  const calculateScore = () => {
    let correctCount = 0;
    const relevantQuestions = selectedTopic ? selectedTopic.questions : QUESTIONS.map(q => q.id);
    
    answers.forEach(ans => {
      if (relevantQuestions.includes(ans.questionId)) {
        const q = QUESTIONS.find(q => q.id === ans.questionId);
        if (q && q.correctAnswer === ans.selectedOption) correctCount++;
      }
    });
    
    setScore(Math.round((correctCount / relevantQuestions.length) * 100));
    navigateTo(View.RESULT);
  };

  const nextQuiz = () => {
    if (selectedTopic) {
      const currentId = QUESTIONS[currentQuizIndex].id;
      const topicQuestions = selectedTopic.questions;
      const currentIdxInTopic = topicQuestions.indexOf(currentId);
      
      if (currentIdxInTopic !== -1 && currentIdxInTopic < topicQuestions.length - 1) {
        const nextId = topicQuestions[currentIdxInTopic + 1];
        setCurrentQuizIndex(nextId - 1);
        return;
      } else {
        calculateScore();
        return;
      }
    }

    if (currentQuizIndex < QUESTIONS.length - 1) {
      setCurrentQuizIndex(currentQuizIndex + 1);
    } else {
      calculateScore();
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case View.LANDING: return <LandingPage onStart={() => navigateTo(View.INTRO)} />;
      case View.INTRO: return <IntroPage onBack={() => navigateTo(View.LANDING)} onHome={() => navigateTo(View.LANDING)} onNext={() => navigateTo(View.DASHBOARD)} />;
      case View.DASHBOARD: return <Dashboard onNavigate={(v) => navigateTo(v)} onStartQuiz={() => navigateTo(View.QUIZ_SELECTION)} onBack={() => navigateTo(View.INTRO)} onHome={() => navigateTo(View.LANDING)} onNext={() => navigateTo(View.GUIDE)} />;
      case View.GUIDE: return <Guide onBack={() => navigateTo(View.DASHBOARD)} onHome={() => navigateTo(View.LANDING)} onNext={() => navigateTo(View.CHAPTER_MAP)} />;
      case View.CHAPTER_MAP: return <ChapterMap onBack={() => navigateTo(View.GUIDE)} onHome={() => navigateTo(View.LANDING)} onNext={() => navigateTo(View.QUIZ_SELECTION)} />;
      case View.QUIZ_SELECTION: return <QuizSelection topics={TOPICS} onSelectTopic={(t) => { setSelectedTopic(t); navigateTo(View.QUESTION_GRID); }} onBack={() => navigateTo(View.DASHBOARD)} onHome={() => navigateTo(View.LANDING)} onNext={() => { setSelectedTopic(TOPICS[0]); navigateTo(View.QUESTION_GRID); }} />;
      case View.QUESTION_GRID: return <QuestionGrid topic={selectedTopic || TOPICS[0]} onSelectQuestion={(id) => { setCurrentQuizIndex(id - 1); navigateTo(View.QUIZ); }} onBack={() => navigateTo(View.QUIZ_SELECTION)} onHome={() => navigateTo(View.LANDING)} onNext={() => { setCurrentQuizIndex((selectedTopic ? selectedTopic.questions[0] : TOPICS[0].questions[0]) - 1); navigateTo(View.QUIZ); }} answers={answers} />;
      case View.QUIZ: {
        const isLast = selectedTopic 
          ? selectedTopic.questions.indexOf(QUESTIONS[currentQuizIndex].id) === selectedTopic.questions.length - 1
          : currentQuizIndex === QUESTIONS.length - 1;
        return <Quiz question={QUESTIONS[currentQuizIndex]} selectedAnswer={answers.find(a => a.questionId === QUESTIONS[currentQuizIndex].id)?.selectedOption} onAnswer={handleAnswer} onNext={nextQuiz} onBack={() => navigateTo(View.QUESTION_GRID)} onHome={() => navigateTo(View.LANDING)} isLast={isLast} />;
      }
      case View.RESULT: return <Results score={score || 0} onBack={() => navigateTo(View.QUIZ_SELECTION)} onHome={() => navigateTo(View.LANDING)} onNext={() => navigateTo(View.GLOSSARY)} />;
      case View.GLOSSARY: return <Glossary onBack={() => navigateTo(View.DASHBOARD)} onHome={() => navigateTo(View.LANDING)} onNext={() => navigateTo(View.PROFILE)} />;
      case View.PROFILE: return <Profile onBack={() => navigateTo(View.GLOSSARY)} onHome={() => navigateTo(View.LANDING)} />;
      default: return <LandingPage onStart={() => navigateTo(View.INTRO)} />;
    }
  };

  return (
    <div className={`min-h-screen relative transition-all duration-700 ${darkMode ? 'bg-gradient-to-br from-yellow-900 via-amber-900 to-yellow-950 text-amber-50' : 'bg-gradient-to-br from-yellow-300 via-amber-200 to-yellow-100 text-slate-900'}`}>
      <InteractiveComicBG />
      <GlobalHeader darkMode={darkMode} toggleTheme={() => setDarkMode(!darkMode)} />
      <main className="relative z-10 pt-4 pb-6 px-4">
        <div className="animate-comic-pop max-w-[1750px] w-full mx-auto min-h-[auto]">
          {renderContent()}
        </div>
      </main>
      <DeveloperWatermark />
    </div>
  );
};

export default App;
