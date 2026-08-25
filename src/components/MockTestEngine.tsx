import React, { useState } from 'react';
import { Clock, CheckCircle2, AlertCircle, Award, RotateCcw } from 'lucide-react';
import { StudentProfile, QuizQuestion } from '../types';

interface MockTestEngineProps {
  profile: StudentProfile;
  questions: QuizQuestion[];
  paperTitle: string;
  onFinish: () => void;
}

export const MockTestEngine: React.FC<MockTestEngineProps> = ({
  profile,
  questions,
  paperTitle,
  onFinish,
}) => {
  const isHindi = profile.language === 'HINDI';
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const question = questions[currentIndex];

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedOptions((prev) => ({
      ...prev,
      [currentIndex]: optionIndex,
    }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (selectedOptions[idx] === q.correctOptionIndex) {
        score += 2;
      } else if (selectedOptions[idx] !== undefined) {
        score -= 0.5;
      }
    });
    return score;
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-12 flex flex-col">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-3">
        <div>
          <h2 className="text-xs font-bold text-white">{paperTitle}</h2>
          <span className="text-[10px] text-slate-400">
            Question {currentIndex + 1} of {questions.length}
          </span>
        </div>

        <button
          onClick={() => {
            if (isSubmitted) {
              onFinish();
            } else {
              setIsSubmitted(true);
            }
          }}
          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow"
        >
          {isSubmitted ? (isHindi ? 'वापस जाएँ' : 'Done') : (isHindi ? 'जमा करें' : 'Submit Test')}
        </button>
      </div>

      {/* Main Question Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-white leading-relaxed">
          {isHindi ? question.questionHi : question.questionEn}
        </h3>

        <div className="space-y-2">
          {(isHindi ? question.optionsHi : question.optionsEn).map((opt, idx) => {
            const isSelected = selectedOptions[currentIndex] === idx;
            const isCorrect = question.correctOptionIndex === idx;

            let btnStyle = 'bg-slate-800/80 border-slate-700/60 text-slate-200';
            if (isSubmitted) {
              if (isCorrect) btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-300 font-bold';
              else if (isSelected) btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-300';
            } else if (isSelected) {
              btnStyle = 'bg-indigo-600 border-indigo-500 text-white font-bold';
            }

            return (
              <div
                key={idx}
                onClick={() => handleSelectOption(idx)}
                className={`p-3.5 rounded-2xl border text-xs cursor-pointer transition flex items-center justify-between ${btnStyle}`}
              >
                <span>{opt}</span>
                {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
              </div>
            );
          })}
        </div>

        {isSubmitted && (
          <div className="mt-4 p-3.5 rounded-2xl bg-indigo-950/60 border border-indigo-800 text-xs text-indigo-300 space-y-1">
            <span className="font-bold block">Explanation:</span>
            <p>{isHindi ? question.explanationHi : question.explanationEn}</p>
          </div>
        )}
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          disabled={currentIndex === 0}
          className="px-4 py-2 bg-slate-800 text-slate-300 font-bold text-xs rounded-xl disabled:opacity-40"
        >
          Previous
        </button>

        <button
          onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
          disabled={currentIndex === questions.length - 1}
          className="px-4 py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
};
