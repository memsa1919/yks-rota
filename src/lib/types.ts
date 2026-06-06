// Tüm uygulama tipleri

export type ExamType = "TYT" | "AYT" | "YDT";
export type SubjectCode =
  | "turkce"
  | "tyt-matematik"
  | "tyt-geometri"
  | "tyt-fizik"
  | "tyt-kimya"
  | "tyt-biyoloji"
  | "tyt-tarih"
  | "tyt-cografya"
  | "tyt-felsefe"
  | "tyt-din"
  | "ayt-matematik"
  | "ayt-geometri"
  | "ayt-fizik"
  | "ayt-kimya"
  | "ayt-biyoloji";

export type Field = "SAY" | "EA" | "SOZ" | "DIL";

export type TopicStatus = "not_started" | "in_progress" | "completed" | "review";

export interface Topic {
  id: string;
  subject: SubjectCode;
  exam: ExamType;
  unit: string;
  name: string;
  status: TopicStatus;
  difficulty: 1 | 2 | 3 | 4 | 5;
  estimatedMinutes: number;
  questionsSolved: number;
  correctAnswers: number;
  notes: string;
  nextReviewDate?: string;
  completedAt?: string;
  createdAt: string;
}

export interface Subject {
  code: SubjectCode;
  name: string;
  shortName?: string;
  exam: ExamType;
  group: "TYT" | "AYT";
  color: string;
  icon: string;
  totalTopics: number;
  questionCount: number;
}

export interface ScheduleItem {
  id: string;
  date: string; // ISO date YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  subject: SubjectCode;
  topicIds: string[];
  type: "study" | "review" | "exam" | "break" | "video";
  note: string;
  completed: boolean;
}

export interface PomodoroSession {
  id: string;
  startedAt: string;
  endedAt: string;
  duration: number; // dakika
  subject: SubjectCode;
  topicId?: string;
  type: "work" | "short_break" | "long_break";
  completed: boolean;
}

export interface ExamResult {
  id: string;
  date: string;
  name: string; // deneme adı
  source: string; // Kafadengi, 3D, Apotemi vs.
  tytNet: number;
  tytTurkce: number;
  tytMatematik: number;
  tytSosyal: number;
  tytFen: number;
  aytMatematik: number;
  aytFizik: number;
  aytKimya: number;
  aytBiyoloji: number;
  estimatedScore: number;
  note: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: "streak" | "topic" | "pomodoro" | "exam" | "special";
  threshold: number;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
}

export interface ParentMessage {
  id: string;
  from: "parent" | "child";
  text: string;
  createdAt: string;
  read: boolean;
}

export interface UserSettings {
  name: string;
  field: Field;
  targetScore: number;
  targetUniversity: string;
  targetDepartment: string;
  examDate: string; // ISO date
  parentPin: string; // 4 haneli
  theme: "light" | "dark" | "system";
  pomodoroWork: number;
  pomodoroShortBreak: number;
  pomodoroLongBreak: number;
  pomodoroRounds: number;
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  reminderTimes: string[];
  installedAt: string;
  onboarded: boolean;
}

export interface AppState {
  topics: Topic[];
  schedule: ScheduleItem[];
  sessions: PomodoroSession[];
  exams: ExamResult[];
  achievements: Achievement[];
  messages: ParentMessage[];
  settings: UserSettings;
  streak: {
    current: number;
    longest: number;
    lastActiveDate: string;
  };
  xp: number;
  level: number;
}
