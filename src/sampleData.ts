import { CourseSubject, PyqPaper, QuizQuestion, StudentProfile } from './types';

export const initialProfile: StudentProfile = {
  name: 'Student',
  targetExam: 'SSC CGL 2026',
  stream: 'SSC',
  language: 'ENGLISH',
  streakDays: 7,
  studyTimeMinutes: 240,
  quizzesCompleted: 12,
};

export const sampleSubjects: CourseSubject[] = [
  {
    id: 's1',
    titleEn: 'Quantitative Aptitude',
    titleHi: 'मात्रात्मक अभिक्षमता',
    category: 'Maths',
    chaptersCount: 18,
    progress: 65,
    icon: '📊',
  },
  {
    id: 's2',
    titleEn: 'General Intelligence & Reasoning',
    titleHi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति',
    category: 'Reasoning',
    chaptersCount: 15,
    progress: 80,
    icon: '🧩',
  },
  {
    id: 's3',
    titleEn: 'General Awareness & Polity',
    titleHi: 'सामान्य जागरूकता एवं राजव्यवस्था',
    category: 'GK',
    chaptersCount: 22,
    progress: 45,
    icon: '🏛️',
  },
  {
    id: 's4',
    titleEn: 'English Comprehension',
    titleHi: 'अंग्रेजी भाषा',
    category: 'English',
    chaptersCount: 14,
    progress: 70,
    icon: '📚',
  },
];

export const samplePyqPapers: PyqPaper[] = [
  {
    id: 'p1',
    examName: 'SSC CGL Tier-1',
    year: '2025',
    shift: 'Shift 1',
    totalQuestions: 100,
    durationMins: 60,
    subject: 'All Subjects',
  },
  {
    id: 'p2',
    examName: 'SSC CHSL Tier-1',
    year: '2025',
    shift: 'Shift 2',
    totalQuestions: 100,
    durationMins: 60,
    subject: 'All Subjects',
  },
  {
    id: 'p3',
    examName: 'RRB NTPC CBT-1',
    year: '2024',
    shift: 'Shift 1',
    totalQuestions: 100,
    durationMins: 90,
    subject: 'Maths & Reasoning',
  },
];

export const sampleQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    questionEn: 'If x + 1/x = 5, what is the value of x² + 1/x²?',
    questionHi: 'यदि x + 1/x = 5 है, तो x² + 1/x² का मान क्या होगा?',
    optionsEn: ['23', '25', '27', '21'],
    optionsHi: ['23', '25', '27', '21'],
    correctOptionIndex: 0,
    explanationEn: 'Formula: (x + 1/x)² - 2 = 5² - 2 = 25 - 2 = 23.',
    explanationHi: 'सूत्र: (x + 1/x)² - 2 = 5² - 2 = 25 - 2 = 23।',
  },
  {
    id: 'q2',
    questionEn: 'Which Article of the Indian Constitution guarantees the Right to Constitutional Remedies?',
    questionHi: 'भारतीय संविधान का कौन सा अनुच्छेद संवैधानिक उपचारों के अधिकार की गारंटी देता है?',
    optionsEn: ['Article 14', 'Article 19', 'Article 32', 'Article 21'],
    optionsHi: ['अनुच्छेद 14', 'अनुच्छेद 19', 'अनुच्छेद 32', 'अनुच्छेद 21'],
    correctOptionIndex: 2,
    explanationEn: 'Article 32 gives citizens the right to move the Supreme Court for enforcement of rights.',
    explanationHi: 'अनुच्छेद 32 नागरिकों को अधिकारों के प्रवर्तन के लिए सर्वोच्च न्यायालय जाने का अधिकार देता है।',
  },
];
