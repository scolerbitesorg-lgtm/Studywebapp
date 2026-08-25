import React, { useState } from 'react';
import { Layers, RotateCw, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { StudentProfile } from '../types';

interface FlashcardsScreenProps {
  profile: StudentProfile;
}

export const FlashcardsScreen: React.FC<FlashcardsScreenProps> = ({ profile }) => {
  const isHindi = profile.language === 'HINDI';

  const cards = [
    {
      id: '1',
      subject: 'Quantitative Aptitude',
      frontEn: 'What is the shortcut formula for Successive Percentage Change of x% and y%?',
      frontHi: 'x% और y% के क्रमिक प्रतिशत परिवर्तन का संक्षिप्त सूत्र क्या है?',
      backEn: 'Resultant Change = (x + y + xy/100)%\n\nExample: +10% and +20% => 10 + 20 + 2 = 32% increase.',
      backHi: 'परिणामी परिवर्तन = (x + y + xy/100)%\n\nउदाहरण: +10% और +20% => 10 + 20 + 2 = 32% वृद्धि।'
    },
    {
      id: '2',
      subject: 'General Intelligence',
      frontEn: 'What is the angle formula between Hour Hand & Minute Hand at time H:M?',
      frontHi: 'समय H:M पर घंटे की सुई और मिनट की सुई के बीच कोण का सूत्र क्या है?',
      backEn: 'Angle θ = | 30 × H - (11/2) × M |\n\nExample at 3:30 => |90 - 165| = 75°',
      backHi: 'कोण θ = | 30 × H - (11/2) × M |\n\n3:30 बजे => |90 - 165| = 75°'
    },
    {
      id: '3',
      subject: 'General Awareness',
      frontEn: 'Which Article of the Indian Constitution guarantees the Right to Constitutional Remedies?',
      frontHi: 'भारतीय संविधान का कौन सा अनुच्छेद संवैधानिक उपचारों के अधिकार की गारंटी देता है?',
      backEn: 'Article 32.\nDr. B.R. Ambedkar called Article 32 the "Heart and Soul of the Constitution".',
      backHi: 'अनुच्छेद 32।\nडॉ बी.आर. अंबेडकर ने अनुच्छेद 32 को "संविधान का हृदय और आत्मा" कहा था।'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredMap, setMasteredMap] = useState<Record<string, boolean>>({});

  const card = cards[currentIndex];

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-5 pb-12 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" />
          <h1 className="text-sm font-bold text-slate-100">
            {isHindi ? 'त्वरित पुनरीक्षण फ्लैशकार्ड्स' : 'Revision Flashcards'}
          </h1>
        </div>
        <span className="text-xs font-bold text-indigo-400 bg-indigo-950 border border-indigo-800 px-2.5 py-1 rounded-full">
          {currentIndex + 1} / {cards.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
        <div
          className="bg-indigo-500 h-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
        />
      </div>

      {/* Main Flashcard Card Container */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="flex-1 min-h-[280px] bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col items-center justify-center text-center cursor-pointer shadow-xl hover:border-indigo-500/50 transition relative group"
      >
        <span className="absolute top-4 left-4 bg-slate-800 text-slate-300 text-[10px] font-bold px-2.5 py-1 rounded-full">
          {card.subject}
        </span>

        <div className="space-y-4 max-w-xs">
          {!isFlipped ? (
            <div>
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block mb-2">
                Question / Concept
              </span>
              <h2 className="text-base font-bold text-white leading-snug">
                {isHindi ? card.frontHi : card.frontEn}
              </h2>
            </div>
          ) : (
            <div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mb-2">
                Solution & Trick
              </span>
              <p className="text-sm font-semibold text-slate-200 whitespace-pre-line leading-relaxed">
                {isHindi ? card.backHi : card.backEn}
              </p>
            </div>
          )}
        </div>

        <div className="absolute bottom-4 flex items-center gap-1.5 text-xs text-indigo-400 font-bold">
          <RotateCw className="w-3.5 h-3.5" />
          <span>{isHindi ? 'उलट-पुलट करने के लिए क्लिक करें' : 'Click to Flip'}</span>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => {
            if (currentIndex > 0) {
              setCurrentIndex(prev => prev - 1);
              setIsFlipped(false);
            }
          }}
          disabled={currentIndex === 0}
          className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 disabled:opacity-40 hover:bg-slate-800 transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => {
            setMasteredMap(prev => ({ ...prev, [card.id]: true }));
            if (currentIndex < cards.length - 1) {
              setCurrentIndex(prev => prev + 1);
              setIsFlipped(false);
            }
          }}
          className="flex-1 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-2 shadow-lg transition"
        >
          <CheckCircle className="w-4 h-4" />
          <span>{isHindi ? 'कंठस्थ कर लिया' : 'Mark Mastered'}</span>
        </button>

        <button
          onClick={() => {
            if (currentIndex < cards.length - 1) {
              setCurrentIndex(prev => prev + 1);
              setIsFlipped(false);
            }
          }}
          disabled={currentIndex === cards.length - 1}
          className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 disabled:opacity-40 hover:bg-slate-800 transition"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
