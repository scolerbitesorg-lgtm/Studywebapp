import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { StudentProfile, ExamStream, AppLanguage } from '../types';

interface OnboardingModalProps {
  profile: StudentProfile;
  onSave: (updated: Partial<StudentProfile>) => void;
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ profile, onSave, onClose }) => {
  const [name, setName] = useState(profile.name);
  const [stream, setStream] = useState<ExamStream>(profile.stream);
  const [targetExam, setTargetExam] = useState(profile.targetExam);
  const [language, setLanguage] = useState<AppLanguage>(profile.language);

  const streams: ExamStream[] = ['SSC', 'BANKING', 'RAILWAYS', 'TEACHING', 'DEFENCE'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, stream, targetExam, language });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white">Student Profile Setup</h2>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-slate-300 block mb-1">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 block mb-1">Exam Stream</label>
            <div className="grid grid-cols-2 gap-2">
              {streams.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStream(st)}
                  className={`py-2 text-xs font-bold rounded-xl border transition ${
                    stream === st
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 block mb-1">Target Exam Name</label>
            <input
              type="text"
              value={targetExam}
              onChange={(e) => setTargetExam(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition"
          >
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
};
