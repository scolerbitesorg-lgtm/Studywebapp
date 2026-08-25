import React from 'react';
import { BarChart3, Flame, Clock, Award, Target } from 'lucide-react';
import { StudentProfile } from '../types';

interface ProgressScreenProps {
  profile: StudentProfile;
}

export const ProgressScreen: React.FC<ProgressScreenProps> = ({ profile }) => {
  const isHindi = profile.language === 'HINDI';

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-12">
      <div className="flex items-center justify-between">
        <h1 className="text-sm font-bold text-white flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-indigo-400" />
          <span>{isHindi ? 'प्रगति और आँकड़े' : 'Study Progress Analytics'}</span>
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="flex items-center gap-2 text-amber-400">
            <Flame className="w-4 h-4 fill-amber-400" />
            <span className="text-[11px] font-bold">Study Streak</span>
          </div>
          <p className="text-xl font-black text-white">{profile.streakDays} Days</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="flex items-center gap-2 text-emerald-400">
            <Clock className="w-4 h-4" />
            <span className="text-[11px] font-bold">Focus Time</span>
          </div>
          <p className="text-xl font-black text-white">{profile.studyTimeMinutes} Mins</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <h3 className="text-xs font-bold text-white flex items-center gap-2">
          <Target className="w-4 h-4 text-indigo-400" />
          <span>{isHindi ? 'साप्ताहिक अध्ययन लक्ष्य' : 'Weekly Goal Progress'}</span>
        </h3>
        <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
          <div className="bg-indigo-500 h-full rounded-full w-[70%]" />
        </div>
        <p className="text-[11px] text-slate-400 font-semibold">14 / 20 Hours Completed This Week</p>
      </div>
    </div>
  );
};
