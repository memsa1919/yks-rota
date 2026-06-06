"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  AppState,
  Topic,
  ScheduleItem,
  PomodoroSession,
  ExamResult,
  ParentMessage,
  UserSettings,
  TopicStatus,
  SubjectCode,
} from "./types";
import { ALL_TOPICS } from "./data/curriculum";
import { SUMMER_CAMP, campToSchedule } from "./data/summer-camp";
import { ACHIEVEMENTS, MOTIVATION_QUOTES } from "./achievements";
import { todayISO, uid } from "./utils";

interface StoreActions {
  // Topics
  setTopicStatus: (id: string, status: TopicStatus) => void;
  updateTopic: (id: string, patch: Partial<Topic>) => void;
  addTopicNote: (id: string, note: string) => void;
  incrementTopicQuestions: (id: string, correct: boolean) => void;
  getTopicProgress: (subject?: SubjectCode) => { completed: number; total: number };

  // Schedule
  addScheduleItem: (item: Omit<ScheduleItem, "id">) => void;
  updateScheduleItem: (id: string, patch: Partial<ScheduleItem>) => void;
  deleteScheduleItem: (id: string) => void;
  toggleScheduleItem: (id: string) => void;
  loadSummerCamp: () => void;
  clearSchedule: () => void;

  // Pomodoro
  addSession: (session: Omit<PomodoroSession, "id">) => void;
  getTodaySessions: () => PomodoroSession[];

  // Exams
  addExam: (exam: Omit<ExamResult, "id">) => void;
  deleteExam: (id: string) => void;

  // Achievements
  checkAchievements: () => void;
  unlockAchievement: (id: string) => void;
  markAchievementSeen: (id: string) => void;

  // Streak
  updateStreak: () => void;
  addXP: (amount: number) => void;

  // Messages
  addMessage: (from: "parent" | "child", text: string) => void;
  markMessageRead: (id: string) => void;
  markMessagesRead: () => void;

  // Settings
  updateSettings: (patch: Partial<UserSettings>) => void;
  resetAll: () => void;
  completeOnboarding: () => void;

  // UI
  getMotivation: () => string;
}

type Store = AppState & StoreActions;

const defaultSettings: UserSettings = {
  name: "",
  field: "SAY",
  targetScore: 500,
  targetUniversity: "",
  targetDepartment: "",
  examDate: "2026-06-20",
  parentPin: "1234",
  theme: "system",
  pomodoroWork: 25,
  pomodoroShortBreak: 5,
  pomodoroLongBreak: 15,
  pomodoroRounds: 4,
  soundEnabled: true,
  notificationsEnabled: true,
  reminderTimes: ["09:00", "14:00", "19:30"],
  installedAt: new Date().toISOString(),
  onboarded: false,
};

const initialState: AppState = {
  topics: ALL_TOPICS,
  schedule: [],
  sessions: [],
  exams: [],
  achievements: ACHIEVEMENTS.map((a) => ({ ...a })),
  messages: [],
  settings: defaultSettings,
  streak: { current: 0, longest: 0, lastActiveDate: "" },
  xp: 0,
  level: 1,
};

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      ...initialState,

      // ===== TOPICS =====
      setTopicStatus: (id, status) => {
        set((s) => ({
          topics: s.topics.map((t) =>
            t.id === id
              ? {
                  ...t,
                  status,
                  completedAt: status === "completed" ? new Date().toISOString() : t.completedAt,
                }
              : t
          ),
        }));
        get().updateStreak();
        get().checkAchievements();
        if (status === "completed") {
          get().addXP(10);
        }
      },

      updateTopic: (id, patch) => {
        set((s) => ({
          topics: s.topics.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        }));
      },

      addTopicNote: (id, note) => {
        set((s) => ({
          topics: s.topics.map((t) => (t.id === id ? { ...t, notes: note } : t)),
        }));
      },

      incrementTopicQuestions: (id, correct) => {
        set((s) => ({
          topics: s.topics.map((t) =>
            t.id === id
              ? {
                  ...t,
                  questionsSolved: t.questionsSolved + 1,
                  correctAnswers: correct ? t.correctAnswers + 1 : t.correctAnswers,
                }
              : t
          ),
        }));
      },

      getTopicProgress: (subject) => {
        const { topics } = get();
        const filtered = subject ? topics.filter((t) => t.subject === subject) : topics;
        const completed = filtered.filter((t) => t.status === "completed").length;
        return { completed, total: filtered.length };
      },

      // ===== SCHEDULE =====
      addScheduleItem: (item) => {
        set((s) => ({ schedule: [...s.schedule, { ...item, id: uid() }] }));
      },

      updateScheduleItem: (id, patch) => {
        set((s) => ({
          schedule: s.schedule.map((i) => (i.id === id ? { ...i, ...patch } : i)),
        }));
      },

      deleteScheduleItem: (id) => {
        set((s) => ({ schedule: s.schedule.filter((i) => i.id !== id) }));
      },

      toggleScheduleItem: (id) => {
        set((s) => ({
          schedule: s.schedule.map((i) =>
            i.id === id ? { ...i, completed: !i.completed } : i
          ),
        }));
        get().updateStreak();
      },

      loadSummerCamp: () => {
        const items = campToSchedule(SUMMER_CAMP);
        set({ schedule: items });
      },

      clearSchedule: () => {
        set({ schedule: [] });
      },

      // ===== POMODORO =====
      addSession: (session) => {
        const newSession = { ...session, id: uid() };
        set((s) => ({ sessions: [...s.sessions, newSession] }));
        if (session.type === "work" && session.completed) {
          get().addXP(5);
          get().updateStreak();
        }
        get().checkAchievements();
      },

      getTodaySessions: () => {
        const today = todayISO();
        return get().sessions.filter((s) => s.endedAt?.startsWith(today));
      },

      // ===== EXAMS =====
      addExam: (exam) => {
        set((s) => ({ exams: [...s.exams, { ...exam, id: uid() }] }));
        get().addXP(20);
        get().checkAchievements();
      },

      deleteExam: (id) => {
        set((s) => ({ exams: s.exams.filter((e) => e.id !== id) }));
      },

      // ===== ACHIEVEMENTS =====
      checkAchievements: () => {
        const s = get();
        const completedTopics = s.topics.filter((t) => t.status === "completed").length;
        const completedPomodoros = s.sessions.filter((sess) => sess.type === "work" && sess.completed).length;
        const examCount = s.exams.length;
        const streak = s.streak.current;

        const updates: typeof ACHIEVEMENTS = s.achievements.map((a) => {
          if (a.unlocked) return a;
          let progress = 0;
          if (a.category === "streak") progress = streak;
          else if (a.category === "topic") progress = completedTopics;
          else if (a.category === "pomodoro") progress = completedPomodoros;
          else if (a.category === "exam") progress = examCount;
          const shouldUnlock = progress >= a.threshold;
          return {
            ...a,
            progress,
            unlocked: a.unlocked || shouldUnlock,
            unlockedAt: shouldUnlock && !a.unlocked ? new Date().toISOString() : a.unlockedAt,
          };
        });

        const newUnlocks = updates.filter(
          (u, i) => u.unlocked && !s.achievements[i].unlocked
        );
        if (newUnlocks.length > 0) {
          // Play sound and notify
          if (typeof window !== "undefined" && s.settings.soundEnabled) {
            try {
              const audio = new AudioContext();
              const osc = audio.createOscillator();
              const gain = audio.createGain();
              osc.connect(gain);
              gain.connect(audio.destination);
              osc.frequency.value = 880;
              gain.gain.setValueAtTime(0.2, audio.currentTime);
              gain.gain.exponentialRampToValueAtTime(0.01, audio.currentTime + 0.5);
              osc.start();
              osc.stop(audio.currentTime + 0.5);
            } catch (e) {}
          }
        }
        set({ achievements: updates });
      },

      unlockAchievement: (id) => {
        set((s) => ({
          achievements: s.achievements.map((a) =>
            a.id === id
              ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() }
              : a
          ),
        }));
      },

      markAchievementSeen: (id) => {
        // no-op for now
      },

      // ===== STREAK =====
      updateStreak: () => {
        const today = todayISO();
        set((s) => {
          if (s.streak.lastActiveDate === today) return s;
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().slice(0, 10);
          let newCurrent = 1;
          if (s.streak.lastActiveDate === yesterdayStr) {
            newCurrent = s.streak.current + 1;
          }
          return {
            streak: {
              current: newCurrent,
              longest: Math.max(s.streak.longest, newCurrent),
              lastActiveDate: today,
            },
          };
        });
      },

      addXP: (amount) => {
        set((s) => {
          const newXP = s.xp + amount;
          const newLevel = Math.floor(newXP / 100) + 1;
          return { xp: newXP, level: newLevel };
        });
      },

      // ===== MESSAGES =====
      addMessage: (from, text) => {
        set((s) => ({
          messages: [
            ...s.messages,
            { id: uid(), from, text, createdAt: new Date().toISOString(), read: false },
          ],
        }));
      },

      markMessageRead: (id) => {
        set((s) => ({
          messages: s.messages.map((m) => (m.id === id ? { ...m, read: true } : m)),
        }));
      },

      markMessagesRead: () => {
        set((s) => ({ messages: s.messages.map((m) => ({ ...m, read: true })) }));
      },

      // ===== SETTINGS =====
      updateSettings: (patch) => {
        set((s) => ({ settings: { ...s.settings, ...patch } }));
      },

      completeOnboarding: () => {
        set((s) => ({ settings: { ...s.settings, onboarded: true } }));
        get().updateStreak();
      },

      resetAll: () => {
        if (typeof window !== "undefined") {
          window.localStorage.removeItem("yks-rota-storage");
        }
        set({ ...initialState, topics: ALL_TOPICS });
      },

      // ===== UI =====
      getMotivation: () => {
        const dayOfYear = Math.floor(
          (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
        );
        return MOTIVATION_QUOTES[dayOfYear % MOTIVATION_QUOTES.length];
      },
    }),
    {
      name: "yks-rota-storage",
      storage: createJSONStorage(() => localStorage),
      version: 2,
      migrate: (persistedState: any, version: number) => {
        if (!persistedState) return persistedState;
        // v1 -> v2: SubjectCode rename migration
        // Eski kodlar -> yeni kodlar (TYT/AYT standardı)
        const renameMap: Record<string, string> = {
          "turkce": "turkce",
          "matematik": "tyt-matematik",
          "geometri": "tyt-geometri",
          "fizik": "ayt-fizik",
          "kimya": "ayt-kimya",
          "biyoloji": "ayt-biyoloji",
          "tarih": "tyt-tarih",
          "cografya": "tyt-cografya",
          "felsefe": "tyt-felsefe",
          "din": "tyt-din",
        };
        const migrateSubject = (s: string | undefined) =>
          s && renameMap[s] ? renameMap[s] : s;
        // topics: id ve subject alanlarını güncelle
        if (Array.isArray(persistedState.topics)) {
          persistedState.topics = persistedState.topics.map((t: any) => {
            const newCode = migrateSubject(t.subject);
            if (!newCode) return t;
            const newId = t.id
              .replace(/^matematik-/, "tyt-matematik-")
              .replace(/^geometri-/, "tyt-geometri-")
              .replace(/^fizik-/, "ayt-fizik-")
              .replace(/^kimya-/, "ayt-kimya-")
              .replace(/^biyoloji-/, "ayt-biyoloji-")
              .replace(/^tarih-/, "tyt-tarih-")
              .replace(/^cografya-/, "tyt-cografya-")
              .replace(/^felsefe-/, "tyt-felsefe-")
              .replace(/^din-/, "tyt-din-");
            return { ...t, subject: newCode, id: newId };
          });
        }
        // schedule, sessions, exams içindeki subject alanları
        for (const key of ["schedule", "sessions", "exams"]) {
          if (Array.isArray(persistedState[key])) {
            persistedState[key] = persistedState[key].map((item: any) => ({
              ...item,
              subject: item.subject ? migrateSubject(item.subject) : item.subject,
            }));
          }
        }
        return persistedState;
      },
    }
  )
);
