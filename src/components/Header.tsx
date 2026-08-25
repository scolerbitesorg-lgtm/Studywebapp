import React from 'react';
import { Flame, Globe, Bell, Sparkles } from 'lucide-react';
import { StudentProfile } from '../types';

interface HeaderProps {
  profile: StudentProfile;
  onToggleLanguage: () => void;
  onOpenOnboarding: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  onToggleLanguage,
  onOpenOnboarding,
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 px-4 py-3 sticky top-0 z-30 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div
          onClick={onOpenOnboarding}
          className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center font-black text-white cursor-pointer hover:bg-indigo-500 transition shadow-md shadow-indigo-600/30"
        >
          S
        </div>
        <div>
          <h1 className="text-sm font-bold text-white flex items-center gap-1.5">
            <span>StudySphere</span>
            <span className="text-[10px] bg-indigo-950 border border-indigo-700 text-indigo-400 px-1.5 py-0.5 rounded font-bold">
              {profile.stream}
            </span>
          </h1>
          <p className="text-[11px] text-slate-400">{profile.targetExam}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold">
          <Flame className="w-3.5 h-3.5 fill-amber-400" />
          <span>{profile.streakDays}d</span>
        </div>

        <button
          onClick={onToggleLanguage}
          className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition flex items-center gap-1 text-xs font-bold"
        >
          <Globe className="w-3.5 h-3.5 text-indigo-400" />
          <span>{profile.language === 'HINDI' ? 'HI' : 'EN'}</span>
        </button>

        <button className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition relative">
          <Bell className="w-3.5 h-3.5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full" />
        </button>
      </div>
    </header>
  );
};
