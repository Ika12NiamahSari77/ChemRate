
export enum View {
  LANDING = 'LANDING',
  INTRO = 'INTRO',
  DASHBOARD = 'DASHBOARD',
  GUIDE = 'GUIDE',
  CHAPTER_MAP = 'CHAPTER_MAP',
  QUIZ_SELECTION = 'QUIZ_SELECTION',
  QUESTION_GRID = 'QUESTION_GRID',
  QUIZ = 'QUIZ',
  RESULT = 'RESULT',
  GLOSSARY = 'GLOSSARY',
  PROFILE = 'PROFILE'
}

export interface Question {
  id: number;
  text: string;
  options: {
    key: string;
    text: string;
  }[];
  correctAnswer: string;
  explanation: string;
  supportingMaterial: string;
}

export interface GlossaryItem {
  term: string;
  definition: string;
}

export interface UserAnswer {
  questionId: number;
  selectedOption: string;
}
