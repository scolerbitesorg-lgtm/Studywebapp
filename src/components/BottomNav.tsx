import React from 'react';
import { Home, BookOpen, FileQuestion, GraduationCap, Bot, BarChart3, Timer, Layers } from 'lucide-react';

export type TabType = 'home' | 'courses' | 'pyq' | 'tests' | 'ai' | 'progress' | 'timer' | 'flashcards';

interface BottomNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'pyq', label: 'PYQ', icon: FileQuestion },
    { id: 'tests', label: 'Tests', icon: GraduationCap },
    { id: 'timer', label: 'Focus', icon: Timer },
    { id: 'flashcards', label: 'Cards', icon: Layers },
    { id: 'ai', label: 'AI', icon: Bot },
    { id: 'progress', label: 'Stats', icon: BarChart3 },
  ];

  return (
    <nav className="bg-slate-900 border-t border-slate-800 px-2 py-2 sticky bottom-0 z-30 flex items-center justify-around">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabType)}
            className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition ${
              isActive
                ? 'text-indigo-400 font-bold bg-indigo-950/60'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-[10px]">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
