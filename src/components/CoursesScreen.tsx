import React from 'react';
import { BookOpen, CheckCircle, Play, FileText } from 'lucide-react';
import { StudentProfile, CourseSubject } from '../types';

interface CoursesScreenProps {
  profile: StudentProfile;
  subjects: CourseSubject[];
  onOpenNotes: (subjectTitle: string) => void;
}

export const CoursesScreen: React.FC<CoursesScreenProps> = ({ profile, subjects, onOpenNotes }) => {
  const isHindi = profile.language === 'HINDI';

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-12">
      <div className="flex items-center justify-between">
        <h1 className="text-sm font-bold text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-400" />
          <span>{isHindi ? 'पाठ्यक्रम एवं विषय-वार नोट्स' : 'Courses & Subject Notes'}</span>
        </h1>
      </div>

      <div className="space-y-3">
        {subjects.map((sub) => (
          <div key={sub.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl p-2 bg-slate-800 rounded-xl">{sub.icon}</span>
                <div>
                  <h3 className="text-xs font-bold text-white">
                    {isHindi ? sub.titleHi : sub.titleEn}
                  </h3>
                  <p className="text-[10px] text-slate-400">Category: {sub.category} • {sub.chaptersCount} Modules</p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2 py-0.5 rounded-full">
                {sub.progress}% Done
              </span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => onOpenNotes(isHindi ? sub.titleHi : sub.titleEn)}
                className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{isHindi ? 'नोट्स पढ़ें' : 'Read Notes'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
