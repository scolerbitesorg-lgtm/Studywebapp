import React from 'react';
import { ArrowLeft, BookOpen, Bookmark, Share2 } from 'lucide-react';
import { StudentProfile } from '../types';

interface NotesReaderProps {
  profile: StudentProfile;
  subjectTitle: string;
  onBack: () => void;
}

export const NotesReader: React.FC<NotesReaderProps> = ({ profile, subjectTitle, onBack }) => {
  const isHindi = profile.language === 'HINDI';

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-12 flex flex-col">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <button onClick={onBack} className="p-2 rounded-xl bg-slate-800 text-slate-300">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h2 className="text-xs font-bold text-white">{subjectTitle} Notes</h2>
        <button className="p-2 rounded-xl bg-slate-800 text-slate-300">
          <Bookmark className="w-4 h-4" />
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-indigo-400">
          {isHindi ? 'अध्याय 1: बुनियादी नियम एवं शॉर्टकट तकनीकें' : 'Chapter 1: Core Fundamentals & Shortcut Tricks'}
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          {isHindi
            ? 'इस अध्याय में प्रतियोगी परीक्षाओं के लिए आवश्यक सभी महत्वपूर्ण सूत्रों और त्वरित हल करने की तकनीकों का संकलन है।'
            : 'This module covers all high-yield concepts, fundamental properties, and shortcut rules designed for rapid problem solving in Tier-1 and Tier-2 exams.'}
        </p>
      </div>
    </div>
  );
};
