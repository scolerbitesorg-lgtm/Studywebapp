import React from 'react';
import { FileQuestion, Clock, FileText } from 'lucide-react';
import { StudentProfile, PyqPaper } from '../types';

interface PyqScreenProps {
  profile: StudentProfile;
  papers: PyqPaper[];
  onStartTest: (paperName: string) => void;
}

export const PyqScreen: React.FC<PyqScreenProps> = ({ profile, papers, onStartTest }) => {
  const isHindi = profile.language === 'HINDI';

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-12">
      <div className="flex items-center justify-between">
        <h1 className="text-sm font-bold text-white flex items-center gap-2">
          <FileQuestion className="w-5 h-5 text-indigo-400" />
          <span>{isHindi ? 'विगत वर्ष प्रश्न पत्र (PYQ Bank)' : 'Previous Year Papers'}</span>
        </h1>
      </div>

      <div className="space-y-3">
        {papers.map((paper) => (
          <div key={paper.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-indigo-400 bg-indigo-950 border border-indigo-800 px-2 py-0.5 rounded-md">
                  {paper.year} • {paper.shift}
                </span>
                <h3 className="text-xs font-bold text-white mt-1.5">{paper.examName}</h3>
                <p className="text-[10px] text-slate-400">{paper.subject}</p>
              </div>

              <div className="flex items-center gap-1 text-[11px] text-slate-300 font-bold bg-slate-800 px-2.5 py-1 rounded-xl">
                <Clock className="w-3 h-3 text-indigo-400" />
                <span>{paper.durationMins} min</span>
              </div>
            </div>

            <button
              onClick={() => onStartTest(paper.examName)}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{isHindi ? 'टेस्ट शुरू करें' : 'Attempt Full Paper'}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
