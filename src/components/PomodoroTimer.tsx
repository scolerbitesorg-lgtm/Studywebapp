import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Flame, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { StudentProfile } from '../types';

interface PomodoroTimerProps {
  profile: StudentProfile;
  onRecordFocusTime: (minutes: number) => void;
}

export const PomodoroTimer: React.FC<PomodoroTimerProps> = ({ profile, onRecordFocusTime }) => {
  const isHindi = profile.language === 'HINDI';
  const [mode, setMode] = useState<'study' | 'short_break' | 'long_break'>('study');

  const getInitialSeconds = (m: 'study' | 'short_break' | 'long_break') => {
    if (m === 'study') return 25 * 60;
    if (m === 'short_break') return 5 * 60;
    return 15 * 60;
  };

  const [totalSeconds, setTotalSeconds] = useState(25 * 60);
  const [remainingSeconds, setRemainingSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  useEffect(() => {
    let interval: any = null;
    if (isRunning && remainingSeconds > 0) {
      interval = setInterval(() => {
        setRemainingSeconds((prev) => prev - 1);
      }, 1000);
    } else if (isRunning && remainingSeconds === 0) {
      setIsRunning(false);
      if (mode === 'study') {
        setSessionsCompleted((prev) => prev + 1);
        onRecordFocusTime(25);
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, remainingSeconds, mode]);

  const handleModeChange = (newMode: 'study' | 'short_break' | 'long_break') => {
    setMode(newMode);
    const sec = getInitialSeconds(newMode);
    setTotalSeconds(sec);
    setRemainingSeconds(sec);
    setIsRunning(false);
  };

  const minutesStr = Math.floor(remainingSeconds / 60).toString().padStart(2, '0');
  const secondsStr = (remainingSeconds % 60).toString().padStart(2, '0');
  const progressPercent = ((totalSeconds - remainingSeconds) / totalSeconds) * 100;

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-12 flex flex-col items-center">
      {/* Top Banner */}
      <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Flame className="w-5 h-5 fill-amber-400" />
          </div>
          <div>
            <h2 className="text-xs font-bold text-slate-100">
              {isHindi ? 'आज के पूर्ण फोकस सत्र' : 'Sessions Done Today'}
            </h2>
            <p className="text-[11px] text-amber-400 font-bold">
              {sessionsCompleted} Sessions • {profile.studyTimeMinutes} Total Focus Mins
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-white"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
        </button>
      </div>

      {/* Mode Buttons */}
      <div className="flex bg-slate-900 p-1.5 rounded-2xl border border-slate-800 gap-1.5 w-full max-w-xs">
        <button
          onClick={() => handleModeChange('study')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
            mode === 'study' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          25m Focus
        </button>
        <button
          onClick={() => handleModeChange('short_break')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
            mode === 'short_break' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          5m Break
        </button>
        <button
          onClick={() => handleModeChange('long_break')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
            mode === 'long_break' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          15m Break
        </button>
      </div>

      {/* Circle Timer Gauge */}
      <div className="relative w-56 h-56 flex items-center justify-center my-4">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="42"
            className="stroke-slate-800 fill-none"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r="42"
            className="stroke-indigo-500 fill-none transition-all duration-1000"
            strokeWidth="8"
            strokeDasharray="264"
            strokeDashoffset={264 - (264 * progressPercent) / 100}
            strokeLinecap="round"
          />
        </svg>

        <div className="absolute flex flex-col items-center">
          <span className="text-4xl font-black text-white tracking-widest font-mono">
            {minutesStr}:{secondsStr}
          </span>
          <span className="text-[11px] font-bold text-indigo-400 mt-1 uppercase tracking-wider">
            {isRunning ? (isHindi ? 'गहन अध्ययन जारी 🔥' : 'Focus Mode Active') : (isHindi ? 'तैयार' : 'Ready')}
          </span>
        </div>
      </div>

      {/* Timer Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => {
            setIsRunning(false);
            setRemainingSeconds(totalSeconds);
          }}
          className="p-3.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition shadow"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        <button
          onClick={() => setIsRunning(!isRunning)}
          className={`px-8 py-3.5 rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg transition transform active:scale-95 ${
            isRunning
              ? 'bg-rose-600 hover:bg-rose-500 text-white'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white'
          }`}
        >
          {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
          <span>{isRunning ? (isHindi ? 'रोकें' : 'Pause') : (isHindi ? 'शुरू करें' : 'Start Focus')}</span>
        </button>
      </div>

      {/* Ambient Sound presets */}
      <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <h3 className="text-xs font-bold text-slate-200 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>{isHindi ? 'परिवेश ध्वनियाँ' : 'Ambient Focus Sounds'}</span>
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {['🎧 Lofi Beats', '🌧️ Gentle Rain', '🌊 Ocean Waves', '⚡ White Noise'].map((sound, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 text-slate-300 flex items-center justify-between cursor-pointer hover:border-indigo-500/50 transition"
            >
              <span className="font-semibold text-[11px]">{sound}</span>
              <span className="text-[10px] text-emerald-400 font-bold">Active</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
