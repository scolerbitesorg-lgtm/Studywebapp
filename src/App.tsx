// StudySphere Main Application Component
import React, { useState } from 'react';
import { Header } from './components/Header';
import { BottomNav, TabType } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { CoursesScreen } from './components/CoursesScreen';
import { PyqScreen } from './components/PyqScreen';
import { MockTestEngine } from './components/MockTestEngine';
import { AiTutor } from './components/AiTutor';
import { ProgressScreen } from './components/ProgressScreen';
import { PomodoroTimer } from './components/PomodoroTimer';
import { FlashcardsScreen } from './components/FlashcardsScreen';
import { NotesReader } from './components/NotesReader';
import { OnboardingModal } from './components/OnboardingModal';

import {
  StudentProfile,
  CourseSubject,
  PyqPaper,
  QuizQuestion,
} from './types';

import {
  initialProfile,
  sampleSubjects,
  samplePyqPapers,
  sampleQuestions,
} from './sampleData';

export function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [profile, setProfile] = useState<StudentProfile>(initialProfile);
  const [subjects] = useState<CourseSubject[]>(sampleSubjects);
  const [papers] = useState<PyqPaper[]>(samplePyqPapers);
  const [questions] = useState<QuizQuestion[]>(sampleQuestions);

  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [activeNotesSubject, setActiveNotesSubject] = useState<string | null>(null);
  const [activeMockTestTitle, setActiveMockTestTitle] = useState<string | null>(null);

  const toggleLanguage = () => {
    setProfile((prev) => ({
      ...prev,
      language: prev.language === 'ENGLISH' ? 'HINDI' : 'ENGLISH',
    }));
  };

  const handleUpdateProfile = (updated: Partial<StudentProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans max-w-md mx-auto shadow-2xl relative border-x border-slate-800">
      <Header
        profile={profile}
        onToggleLanguage={toggleLanguage}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        {activeNotesSubject ? (
          <NotesReader
            profile={profile}
            subjectTitle={activeNotesSubject}
            onBack={() => setActiveNotesSubject(null)}
          />
        ) : activeMockTestTitle ? (
          <MockTestEngine
            profile={profile}
            questions={questions}
            paperTitle={activeMockTestTitle}
            onFinish={() => setActiveMockTestTitle(null)}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeScreen
                profile={profile}
                subjects={subjects}
                onNavigate={setActiveTab}
              />
            )}

            {activeTab === 'courses' && (
              <CoursesScreen
                profile={profile}
                subjects={subjects}
                onOpenNotes={(title) => setActiveNotesSubject(title)}
              />
            )}

            {activeTab === 'pyq' && (
              <PyqScreen
                profile={profile}
                papers={papers}
                onStartTest={(paperName) => setActiveMockTestTitle(paperName)}
              />
            )}

            {activeTab === 'tests' && (
              <MockTestEngine
                profile={profile}
                questions={questions}
                paperTitle="Full Mock Speed Test"
                onFinish={() => setActiveTab('home')}
              />
            )}

            {activeTab === 'timer' && (
              <PomodoroTimer
                profile={profile}
                onRecordFocusTime={(mins) => {
                  setProfile((prev) => ({
                    ...prev,
                    studyTimeMinutes: prev.studyTimeMinutes + mins,
                  }));
                }}
              />
            )}

            {activeTab === 'flashcards' && (
              <FlashcardsScreen profile={profile} />
            )}

            {activeTab === 'ai' && (
              <AiTutor profile={profile} />
            )}

            {activeTab === 'progress' && (
              <ProgressScreen profile={profile} />
            )}
          </>
        )}
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {isOnboardingOpen && (
        <OnboardingModal
          profile={profile}
          onSave={handleUpdateProfile}
          onClose={() => setIsOnboardingOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
