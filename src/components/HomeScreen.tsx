import React from 'react';
import { Play, Sparkles, BookOpen, Layers, Timer, Bot, ArrowRight, CheckCircle2 } from 'lucide-react';
import { StudentProfile, CourseSubject } from '../types';
import { TabType } from './BottomNav';

interface HomeScreenProps {
  profile: StudentProfile;
  subjects: CourseSubject[];
  onNavigate: (tab: TabType) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ profile, subjects, onNavigate }) => {
  const isHindi = profile.language === 'HINDI';

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-5 pb-12">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 p-5 border border-indigo-800/60 shadow-xl">
        <div className="relative z-10 space-y-2">
          <span className="text-[11px] font-bold text-indigo-400 bg-indigo-950/80 px-2.5 py-1 rounded-full border border-indigo-700/50 inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-indigo-400" />
            {profile.targetExam} • Stream: {profile.stream}
          </span>
          <h2 className="text-lg font-black text-white">
            {isHindi ? `नमस्ते, ${profile.name}! 👋` : `Welcome back, ${profile.name}! 👋`}
          </h2>
          <p className="text-xs text-slate-300 max-w-xs leading-relaxed">
            {isHindi
              ? 'आपकी आगामी SSC परीक्षा में सफलता के लिए आज का अध्ययन रूटीन तैयार है।'
              : 'Your daily study routine is ready for SSC exam preparation.'}
          </p>
          <div className="pt-2 flex items-center gap-2">
            <button
              onClick={() => onNavigate('timer')}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>{isHindi ? 'फोकस टाइमर शुरू करें' : 'Start Focus Session'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Action Hub */}
      <div className="grid grid-cols-2 gap-3">
        <div
          onClick={() => onNavigate('timer')}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-4 cursor-pointer hover:border-indigo-500/50 transition space-y-2 group"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Timer className="w-5 h-5" />
          </div>
          <h3 className="text-xs font-bold text-white group-hover:text-indigo-400 transition">
            {isHindi ? 'पोमोडोरो टाइमर' : 'Pomodoro Focus'}
          </h3>
          <p className="text-[10px] text-slate-400">25m study + ambient sounds</p>
        </div>

        <div
          onClick={() => onNavigate('flashcards')}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-4 cursor-pointer hover:border-indigo-500/50 transition space-y-2 group"
        >
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-xs font-bold text-white group-hover:text-indigo-400 transition">
            {isHindi ? 'रिवीजन कार्ड्स' : 'Revision Cards'}
          </h3>
          <p className="text-[10px] text-slate-400">Shortcuts & formulas deck</p>
        </div>
      </div>

      {/* Target Subject Progress */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <span>{isHindi ? 'विषय प्रगति' : 'Subject Progress'}</span>
          </h3>
          <button
            onClick={() => onNavigate('courses')}
            className="text-[11px] text-indigo-400 font-bold flex items-center gap-1 hover:underline"
          >
            <span>{isHindi ? 'सभी देखें' : 'View All'}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-2.5">
          {subjects.map((sub) => (
            <div
              key={sub.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-base">{sub.icon}</span>
                  <div>
                    <h4 className="text-xs font-bold text-white">
                      {isHindi ? sub.titleHi : sub.titleEn}
                    </h4>
                    <p className="text-[10px] text-slate-400">{sub.chaptersCount} Chapters</p>
                  </div>
                </div>
                <span className="text-xs font-black text-indigo-400">{sub.progress}%</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-500 h-full rounded-full"
                  style={{ width: `${sub.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
