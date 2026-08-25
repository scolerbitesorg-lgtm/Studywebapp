export type ExamStream = 'SSC' | 'BANKING' | 'RAILWAYS' | 'TEACHING' | 'DEFENCE';
export type AppLanguage = 'ENGLISH' | 'HINDI';

export interface StudentProfile {
  name: string;
  targetExam: string;
  stream: ExamStream;
  language: AppLanguage;
  streakDays: number;
  studyTimeMinutes: number;
  quizzesCompleted: number;
}

export interface CourseSubject {
  id: string;
  titleEn: string;
  titleHi: string;
  category: string;
  chaptersCount: number;
  progress: number;
  icon: string;
}

export interface PyqPaper {
  id: string;
  examName: string;
  year: string;
  shift: string;
  totalQuestions: number;
  durationMins: number;
  subject: string;
}

export interface QuizQuestion {
  id: string;
  questionEn: string;
  questionHi: string;
  optionsEn: string[];
  optionsHi: string[];
  correctOptionIndex: number;
  explanationEn: string;
  explanationHi: string;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
