
import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Question } from '../types';

const renderMathContent = (text: string, options?: { ignoreUnits?: boolean }): React.ReactNode => {
  if (typeof text !== 'string') return text;

  // Protect URLs
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const urls: string[] = [];
  let processedText = text.replace(urlRegex, (match) => {
    urls.push(match);
    return `__URL_${urls.length - 1}__`;
  });

  // Handle exponents first so units can be matched uniformly
  processedText = processedText.replace(/\^-1\b/g, '⁻¹');
  processedText = processedText.replace(/\^-2\b/g, '⁻²');
  processedText = processedText.replace(/\^2\b/g, '²');
  processedText = processedText.replace(/\^3\b/g, '³');
  processedText = processedText.replace(/\^y\b/g, 'ʸ');
  processedText = processedText.replace(/\^x\b/g, 'ˣ');

  // Protect units
  const units: string[] = [];
  if (!options?.ignoreUnits) {
    const unitRegex = /\b(M\/s|M\/detik|M\/det|mol\/L|mol\/dm³|M⁻² s⁻¹|M⁻¹ s⁻¹|M s⁻¹|M⁻¹det⁻¹|M⁻²det⁻¹|s⁻¹|det⁻¹)(?![a-zA-Z0-9_₂₁₃₄₅⁻⁺·/³²¹])/gi;
    processedText = processedText.replace(unitRegex, (match) => {
      units.push(match);
      return `__UNIT_${units.length - 1}__`;
    });
  }

  // Handle t1/2
  processedText = processedText.replace(/\bt1\/2\b/gi, '__T_HALF__');

  // Parentheses fraction expressions like (0,2/0,1)^x or (1/2)^2
  const parenFracRegex = /\(([^/()]+)\/([^/()]+)\)([\^x²³ʸˣx]*)/g;
  const parenFracs: Array<{ num: string; den: string; exp: string }> = [];
  processedText = processedText.replace(parenFracRegex, (match, num, den, exp) => {
    parenFracs.push({ num: num.trim(), den: den.trim(), exp: exp || '' });
    return `__PAREN_FRAC_${parenFracs.length - 1}__`;
  });

  // Simple fractions like 1/2, 1/4, 3/10 or v₂/v₁
  const simpleFracRegex = /(?<![a-zA-Z0-9_₂₁₃₄₅])([a-zA-Z0-9_₂₁₃₄₅]{1,3})\/([a-zA-Z0-9_₂₁₃₄₅]{1,3})(?![a-zA-Z0-9_₂₁₃₄₅])/g;
  const simpleFracs: Array<{ num: string; den: string }> = [];
  processedText = processedText.replace(simpleFracRegex, (match, num, den) => {
    simpleFracs.push({ num, den });
    return `__SIMPLE_FRAC_${simpleFracs.length - 1}__`;
  });

  // Standalone numeric/variable division operations (including parentheses or numbers)
  processedText = processedText.replace(/(\)|[0-9_₂₁₃₄₅])\s*\/\s*([0-9_₂₁₃₄₅a-zA-Z])/g, '$1 ÷ $2');

  // Also replace any general standalone `/` surrounded by spaces with `÷`
  processedText = processedText.replace(/\s+\/\s+/g, ' ÷ ');

  // Split the processed text by our token patterns
  const tokenPattern = /(__URL_\d+__|__UNIT_\d+__|__T_HALF__|__PAREN_FRAC_\d+__|__SIMPLE_FRAC_\d+__)/g;
  const parts = processedText.split(tokenPattern);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('__URL_')) {
          const match = part.match(/\d+/);
          if (match) {
            const idx = parseInt(match[0]);
            return (
              <span key={index} className="break-all text-blue-500 underline">
                {urls[idx]}
              </span>
            );
          }
        }
        if (part.startsWith('__UNIT_')) {
          const match = part.match(/\d+/);
          if (match) {
            const idx = parseInt(match[0]);
            return (
              <span key={index} className="font-mono text-xs font-bold bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-amber-600">
                {units[idx]}
              </span>
            );
          }
        }
        if (part === '__T_HALF__') {
          return (
            <span key={index} className="inline-flex items-center font-bold font-mono">
              t<sub className="text-[10px] ml-0.5 font-bold">½</sub>
            </span>
          );
        }
        if (part.startsWith('__PAREN_FRAC_')) {
          const match = part.match(/\d+/);
          if (match) {
            const idx = parseInt(match[0]);
            const { num, den, exp } = parenFracs[idx];
            return (
              <span key={index} className="inline-flex items-center mx-1 align-middle">
                <span className="text-xl md:text-2xl font-light text-slate-800 dark:text-slate-200 leading-none mr-0.5">(</span>
                <span className="inline-flex flex-col items-center text-center justify-center leading-none text-xs md:text-sm px-0.5 align-middle">
                  <span className="border-b-2 border-slate-900 dark:border-slate-100 pb-0.5 px-1 font-extrabold">{num}</span>
                  <span className="pt-0.5 px-1 font-extrabold">{den}</span>
                </span>
                <span className="text-xl md:text-2xl font-light text-slate-800 dark:text-slate-200 leading-none ml-0.5">)</span>
                {exp && <sup className="font-black text-xs md:text-sm -mt-2 ml-0.5 text-amber-600">{exp}</sup>}
              </span>
            );
          }
        }
        if (part.startsWith('__SIMPLE_FRAC_')) {
          const match = part.match(/\d+/);
          if (match) {
            const idx = parseInt(match[0]);
            const { num, den } = simpleFracs[idx];
            return (
              <span key={index} className="inline-flex flex-col items-center text-center justify-center leading-none text-xs md:text-sm mx-1 align-middle">
                <span className="border-b border-slate-900 dark:border-slate-100 pb-0.5 px-1 font-extrabold">{num}</span>
                <span className="pt-0.5 px-1 font-extrabold">{den}</span>
              </span>
            );
          }
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
};

const formatMathChildren = (children: React.ReactNode): React.ReactNode => {
  return React.Children.map(children, (child) => {
    if (typeof child === 'string') {
      return renderMathContent(child);
    }
    if (React.isValidElement(child)) {
      const element = child as React.ReactElement<any>;
      if (element.props && element.props.children) {
        return React.cloneElement(element, {
          ...element.props,
          children: formatMathChildren(element.props.children)
        });
      }
    }
    return child;
  });
};

interface QuizProps {
  question: Question;
  selectedAnswer?: string;
  onAnswer: (id: number, key: string) => void;
  onNext: () => void;
  onBack: () => void;
  onHome: () => void;
  isLast: boolean;
}

const Quiz: React.FC<QuizProps> = ({ question, selectedAnswer, onAnswer, onNext, onBack, onHome, isLast }) => {
  const [showExplanation, setShowExplanation] = useState(false);
  const [showMaterial, setShowMaterial] = useState(false);
  const [showKey, setShowKey] = useState(false);

  const progressPercentage = (question.id / 40) * 100;
  const hasAnswered = !!selectedAnswer;

  const handleNext = () => {
    if (!selectedAnswer) return;
    setShowExplanation(false);
    setShowMaterial(false);
    setShowKey(false);
    onNext();
  };

  const renderQuestionText = (text: string) => {
    return (
      <div className="markdown-body">
        <ReactMarkdown 
          remarkPlugins={[remarkGfm]}
          components={{
            table: ({ children }) => (
              <div className="my-6 overflow-x-auto">
                <table className="w-full border-collapse border-4 border-black bg-white/60 text-sm md:text-base">
                  {children}
                </table>
              </div>
            ),
            thead:({ children }) => (
              <thead className="bg-yellow-400 border-b-4 border-black">
                {children}
              </thead>
            ),
            th: ({ children }) => (
              <th className="p-3 border-r-4 border-black font-black italic tracking-tighter text-slate-900 text-center">
                {formatMathChildren(children)}
              </th>
            ),
            td: ({ children }) => (
              <td className="p-3 border-r-2 border-black/30 text-center text-slate-800 font-bold">
                {formatMathChildren(children)}
              </td>
            ),
            tr: ({ children }) => (
              <tr className="border-b-2 border-black/30 hover:bg-slate-900/5 transition-colors">
                {children}
              </tr>
            ),
            img: ({ src, alt }) => (
              <div className="my-8 flex justify-center w-full">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-yellow-400 rounded-[2rem] blur-xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                  <img 
                    src={src} 
                    alt={alt || "Chemistry Diagram"} 
                    referrerPolicy="no-referrer"
                    className="relative border-4 border-black rounded-[2rem] shadow-[10px_10px_0px_#000] bg-white p-6 max-h-[300px] w-auto object-contain"
                  />
                </div>
              </div>
            ),
            p: ({ children }) => <div className="mb-2 last:mb-0 leading-relaxed whitespace-pre-wrap">{formatMathChildren(children)}</div>,
            li: ({ children }) => <li className="mb-1">{formatMathChildren(children)}</li>,
            ol: ({ children }) => <ol className="list-decimal pl-5 mb-2">{children}</ol>,
            ul: ({ children }) => <ul className="list-disc pl-5 mb-2">{children}</ul>,
          }}
        >
          {text}
        </ReactMarkdown>
      </div>
    );
  };

  const getHelperBtnClass = (activeColor: string) => {
    const base = "flex-1 min-w-[140px] py-2.5 border-4 border-black text-white font-black uppercase text-xs md:text-sm transition-all flex items-center justify-center gap-2 ";
    if (!hasAnswered) {
      return base + "bg-slate-800 text-slate-500 opacity-60 cursor-not-allowed grayscale shadow-none";
    }
    return base + activeColor + " shadow-[4px_4px_0px_#000] impact-btn active:translate-x-1 active:translate-y-1 active:shadow-none";
  };

  return (
    <div className="max-w-[1700px] xl:max-w-[96%] w-full mx-auto py-2 md:py-4 px-2 md:px-4">
      {/* Header Stat Bar */}
      <div className="mb-4 bg-white/80 backdrop-blur-xl border-4 border-black p-3 rounded-2xl shadow-[5px_5px_0px_#000] flex flex-col md:flex-row items-center gap-3">
        <div className="flex-shrink-0 flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-400 border-4 border-black rounded-xl flex items-center justify-center font-black text-lg text-black shadow-[2px_2px_0px_#000]">
            {question.id}
          </div>
          <div>
            <div className="game-font text-[9px] uppercase text-amber-600 font-black">Current Objective</div>
            <div className="font-black text-base uppercase tracking-tighter text-slate-900 leading-none">Mission {question.id}</div>
          </div>
        </div>
        
        <div className="flex-grow w-full flex flex-col justify-center">
          <div className="flex justify-between items-center mb-1 text-[9px] font-black uppercase text-slate-800">
            <span>Energy Bar</span>
            <span>{Math.round(progressPercentage)}% Complete</span>
          </div>
          <div className="health-bar-container h-2">
            <div className="health-bar-fill !bg-yellow-400" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="relative border-4 border-black bg-white/60 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-[8px_8px_0px_#000]">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent animate-pulse"></div>

        <div className="p-3 md:p-5 lg:p-6 relative z-10">
          {/* Question & Table Container - Expanded to the sides and beautifully spacious */}
          <div className="mb-4 bg-white/75 p-4 md:p-6 lg:p-8 rounded-2xl border-4 border-black/10 shadow-inner">
            <div className="inline-block px-3 py-0.5 bg-yellow-400 text-black border-2 border-black font-black text-[10px] uppercase -rotate-1 shadow-[2px_2px_0px_#000] mb-3">
              MISI TERDETEKSI!
            </div>
            <div className="text-base md:text-lg lg:text-xl xl:text-2xl text-slate-900 font-black leading-tight tracking-tight">
              {renderQuestionText(question.text)}
            </div>
          </div>

          {/* Options Section - Placed Below the Question and arranged with A, B, C on the left, and D, E on the right */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left Column (A, B, C) */}
            <div className="flex flex-col gap-2.5">
              {question.options
                .filter((opt) => ["A", "B", "C"].includes(opt.key.toUpperCase()))
                .map((opt) => {
                  const isSelected = selectedAnswer === opt.key;
                  const isCorrect = opt.key === question.correctAnswer;
                  
                  let buttonStyles = "border-black bg-white/40 hover:bg-yellow-50 shadow-[3px_3px_0px_#000]";
                  let badgeStyles = "bg-white text-slate-900";
                  let textStyles = "text-slate-800";

                  if (hasAnswered) {
                    if (isCorrect) {
                      buttonStyles = "border-emerald-600 bg-emerald-400 shadow-[3px_3px_0px_rgba(5,150,105,0.5)] -translate-y-0.5";
                      badgeStyles = "bg-white text-emerald-600 font-black rotate-12";
                      textStyles = "text-emerald-900 font-black";
                    } else if (isSelected && !isCorrect) {
                      buttonStyles = "border-red-700 bg-red-500 shadow-[3px_3px_0px_rgba(185,28,28,0.5)] -translate-y-0.5 text-white";
                      badgeStyles = "bg-white text-red-600 font-black -rotate-12";
                      textStyles = "text-white font-black";
                    } else {
                      buttonStyles = "border-black bg-slate-200 opacity-40 shadow-none";
                      badgeStyles = "bg-slate-400 text-slate-500";
                      textStyles = "text-slate-500";
                    }
                  }

                  return (
                    <button
                      key={opt.key}
                      disabled={hasAnswered}
                      onClick={() => onAnswer(question.id, opt.key)}
                      className={`w-full text-left p-2.5 md:p-3 border-4 transition-all duration-150 flex items-center gap-2.5 md:gap-3.5 group rounded-xl ${buttonStyles}`}
                    >
                      <span className={`w-7 h-7 md:w-8.5 md:h-8.5 border-4 border-black flex items-center justify-center font-black text-xs md:text-sm rounded-lg transition-all flex-shrink-0 ${badgeStyles}`}>
                        {opt.key}
                      </span>
                      <span className={`text-xs md:text-sm lg:text-base font-bold tracking-tight leading-tight ${textStyles}`}>
                        {renderMathContent(opt.text)}
                      </span>
                    </button>
                  );
                })}
            </div>

            {/* Right Column (D, E) */}
            <div className="flex flex-col gap-2.5">
              {question.options
                .filter((opt) => !["A", "B", "C"].includes(opt.key.toUpperCase()))
                .map((opt) => {
                  const isSelected = selectedAnswer === opt.key;
                  const isCorrect = opt.key === question.correctAnswer;
                  
                  let buttonStyles = "border-black bg-white/40 hover:bg-yellow-50 shadow-[3px_3px_0px_#000]";
                  let badgeStyles = "bg-white text-slate-900";
                  let textStyles = "text-slate-800";

                  if (hasAnswered) {
                    if (isCorrect) {
                      buttonStyles = "border-emerald-600 bg-emerald-400 shadow-[3px_3px_0px_rgba(5,150,105,0.5)] -translate-y-0.5";
                      badgeStyles = "bg-white text-emerald-600 font-black rotate-12";
                      textStyles = "text-emerald-900 font-black";
                    } else if (isSelected && !isCorrect) {
                      buttonStyles = "border-red-700 bg-red-500 shadow-[3px_3px_0px_rgba(185,28,28,0.5)] -translate-y-0.5 text-white";
                      badgeStyles = "bg-white text-red-600 font-black -rotate-12";
                      textStyles = "text-white font-black";
                    } else {
                      buttonStyles = "border-black bg-slate-200 opacity-40 shadow-none";
                      badgeStyles = "bg-slate-400 text-slate-500";
                      textStyles = "text-slate-500";
                    }
                  }

                  return (
                    <button
                      key={opt.key}
                      disabled={hasAnswered}
                      onClick={() => onAnswer(question.id, opt.key)}
                      className={`w-full text-left p-2.5 md:p-3 border-4 transition-all duration-150 flex items-center gap-2.5 md:gap-3.5 group rounded-xl ${buttonStyles}`}
                    >
                      <span className={`w-7 h-7 md:w-8.5 md:h-8.5 border-4 border-black flex items-center justify-center font-black text-xs md:text-sm rounded-lg transition-all flex-shrink-0 ${badgeStyles}`}>
                        {opt.key}
                      </span>
                      <span className={`text-xs md:text-sm lg:text-base font-bold tracking-tight leading-tight ${textStyles}`}>
                        {renderMathContent(opt.text)}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t-2 border-white/10">
            {!hasAnswered && (
              <div className="mb-3 text-center">
                <span className="text-[10px] font-black uppercase text-yellow-600 animate-pulse bg-black/5 px-4 py-0.5 rounded-full border border-yellow-400/30">
                  ⚠️ PILIHAN JAWABAN TERKUNCI • JAWAB TERLEBIH DAHULU UNTUK MEMBUKA INTEL
                </span>
              </div>
            )}
            <div className="flex flex-wrap gap-3">
              <button 
                disabled={!hasAnswered}
                onClick={() => setShowExplanation(!showExplanation)}
                className={getHelperBtnClass("bg-rose-400 text-white")}
              >
                {!hasAnswered ? '🔒' : '📜'} INTEL/STRATEGI
              </button>
              <button 
                onClick={() => setShowMaterial(!showMaterial)}
                className={`flex-1 min-w-[140px] py-2.5 border-4 border-black text-slate-900 font-black uppercase text-xs md:text-sm transition-all flex items-center justify-center gap-2 bg-yellow-100 shadow-[4px_4px_0px_#000] impact-btn active:translate-x-1 active:translate-y-1 active:shadow-none ${showMaterial ? 'ring-2 ring-rose-400' : ''}`}
              >
                🧪 ENCYCLOPEDIA
              </button>
              <button 
                disabled={!hasAnswered}
                onClick={() => setShowKey(!showKey)}
                className={getHelperBtnClass("bg-amber-400 text-black")}
              >
                {!hasAnswered ? '🔒' : '🔑'} CODE
              </button>
            </div>
          </div>

          {(showExplanation || showMaterial || showKey) && (
            <div className="mt-4 p-4 md:p-6 bg-white/80 border-4 border-black rounded-[2rem] animate-comic-pop shadow-[6px_6px_0px_#000] backdrop-blur-md">
              {showExplanation && (
                <div className="mb-4">
                  <h4 className="font-black text-rose-500 uppercase text-[10px] tracking-widest mb-1.5 flex items-center gap-2">
                    <span className="w-2 h-2 bg-rose-500 rounded-full animate-ping"></span> INTEL/STRATEGI
                  </h4>
                  <div 
                    className="text-slate-800 font-bold text-sm md:text-base lg:text-lg leading-relaxed whitespace-pre-line"
                    style={{ fontFamily: '"Times New Roman", Times, serif' }}
                  >
                    {renderMathContent(question.explanation.replace(/[#*]/g, ''))}
                  </div>
                </div>
              )}
              {showMaterial && (
                <div className="p-4 bg-yellow-50 border-4 border-black rounded-xl text-slate-900 font-bold">
                  <h4 className="font-black text-amber-600 uppercase text-xs tracking-widest mb-1">ENCYCLOPEDIA</h4>
                  <p className="text-sm md:text-base">{renderMathContent(question.supportingMaterial)}</p>
                </div>
              )}
              {showKey && (
                <div className="p-4 bg-amber-500 border-4 border-black text-black text-center rounded-xl shadow-[4px_4px_0px_rgba(245,158,11,0.5)]">
                  <div className="text-3xl md:text-4xl font-black comic-font uppercase italic">Option {question.correctAnswer}</div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="p-3 md:p-4 bg-black/20 flex flex-row gap-4 justify-between items-center border-t-4 border-black">
          <div className="flex gap-2.5">
            <button onClick={onBack} className="px-4 md:px-8 py-2.5 bg-white text-black border-4 border-black font-black uppercase text-xs md:text-sm shadow-[4px_4px_0px_#000] impact-btn">
              BACK
            </button>
            <button onClick={onHome} className="px-4 md:px-8 py-2.5 bg-amber-400 text-black border-4 border-black font-black uppercase text-xs md:text-sm shadow-[4px_4px_0px_#000] impact-btn">
              HOME
            </button>
          </div>
          <button 
            onClick={handleNext}
            disabled={!selectedAnswer}
            className={`px-8 md:px-12 py-2.5 border-4 border-black font-black uppercase text-xs md:text-base shadow-[6px_6px_0px_#000] impact-btn transition-all ${
              !selectedAnswer 
              ? 'bg-slate-200 text-slate-400 opacity-50 cursor-not-allowed shadow-none translate-x-1 translate-y-1 border-slate-300' 
              : 'bg-yellow-400 text-black'
            }`}
          >
            {isLast ? 'COMPLETE MISSION!' : 'NEXT ATTACK! →'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
