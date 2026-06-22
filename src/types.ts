export type SectionId =
  | "home"
  | "route"
  | "topic"
  | "practice"
  | "tickets"
  | "theory"
  | "quiz"
  | "toolkit"
  | "progress";

export type VariantMode = "full-ticket" | "sprint" | "oral";

export interface NavItem {
  id: SectionId;
  label: string;
  eyebrow: string;
}

export interface StudyTrack {
  id: string;
  title: string;
  duration: string;
  level: string;
  summary: string;
  topics: string[];
  outcomes: string[];
  drills: string[];
}

export interface PracticeTemplate {
  id: string;
  title: string;
  mode: VariantMode;
  difficulty: "base" | "exam" | "hard";
  focus: string[];
  promptA: string;
  promptB: string;
  followUps: string[];
  checklist: string[];
  tips: string[];
}

export interface TicketTask {
  id: string;
  title: string;
  prompt: string;
  result: string;
  hints: string[];
  plan: string[];
  pitfalls: string[];
  skeleton: string;
}

export interface Ticket {
  id: string;
  label: string;
  focus: string;
  note: string;
  oral: string[];
  tasks: TicketTask[];
}

export interface TheoryCard {
  id: string;
  category: string;
  question: string;
  shortAnswer: string;
  fullAnswer: string;
  memoryHook: string;
}

export interface QuizQuestion {
  id: string;
  category: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface ToolkitCard {
  id: string;
  title: string;
  goal: string;
  steps: string[];
  snippet: string;
  tips: string[];
}

export interface ExamChecklistItem {
  id: string;
  label: string;
}

export interface ProgressState {
  completedTracks: string[];
  masteredTheory: string[];
  reviewTheory: string[];
  solvedTickets: string[];
  solvedVariants: number;
  quizCorrect: number;
  quizTotal: number;
  notes: string;
  weakTopics: string[];
  checklist: Record<string, boolean>;
}
