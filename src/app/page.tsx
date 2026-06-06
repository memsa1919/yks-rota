"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Timer,
  BookOpen,
  Calendar,
  Trophy,
  TrendingUp,
  Sparkles,
  Target,
  Flame,
  CheckCircle2,
  ArrowRight,
  Play,
  Star,
  ChevronRight,
  Activity,
  Zap,
  Brain,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge, Progress } from "@/components/ui/progress";
import { daysUntil, todayISO, fmtDate, isToday, percent, fmtTime, countdown, durationLabel } from "@/lib/utils";
import { SUBJECTS } from "@/lib/data/curriculum";
import { OnboardingModal } from "@/components/onboarding-modal";

function CountdownCard() {
  const { settings } = useStore();
  const [time, setTime] = React.useState(countdown(settings.examDate));

  React.useEffect(() => {
    const interval = setInterval(() => setTime(countdown(settings.examDate)), 1000);
    return () => clearInterval(interval);
  }, [settings.examDate]);

  return (
    <Card variant="gradient" className="overflow-hidden">
      <CardContent className="p-6 md:p-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
              <Target className="h-4 w-4" />
              YKS 2026 Sayacı
            </div>
            <h2 className="mt-2 text-3xl font-bold font-display text-slate-900 dark:text-slate-50 md:text-4xl">
              {time.days} gün kaldı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              20-21 Haziran 2026 • Hedef: {settings.targetScore ? `${settings.targetScore}+ puan` : "Belirlenmedi"}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { v: time.hours, l: "Saat" },
              { v: time.minutes, l: "Dakika" },
              { v: time.seconds, l: "Saniye" },
            ].map((u) => (
              <div key={u.l} className="rounded-xl bg-white/60 p-3 backdrop-blur dark:bg-slate-900/60">
                <div className="text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50 md:text-3xl">
                  {String(u.v).padStart(2, "0")}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-slate-500">{u.l}</div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  color,
  sub,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
  sub?: string;
}) {
  return (
    <Card className="group transition-all hover:shadow-lg hover:-translate-y-0.5">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</div>
            <div className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {value}
            </div>
            {sub && <div className="mt-0.5 text-[11px] text-slate-500">{sub}</div>}
          </div>
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white shadow-md`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TodaySchedule() {
  const { schedule, toggleScheduleItem, getTodaySessions } = useStore();
  const today = todayISO();
  const todayItems = schedule
    .filter((s) => s.date === today)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
  const sessions = getTodaySessions();
  const totalFocusMinutes = sessions.reduce((sum, s) => sum + s.duration, 0);

  return (
    <Card>
      <CardContent className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">Bugünkü Program</h3>
            <p className="text-xs text-slate-500">
              {fmtDate(new Date(), "EEEE, d MMMM")}
              {totalFocusMinutes > 0 && ` • ${durationLabel(totalFocusMinutes)} çalışıldı`}
            </p>
          </div>
          <Link href="/program">
            <Button variant="ghost" size="sm">
              Tümü <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        {todayItems.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-700">
            <Calendar className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-600" />
            <p className="mt-3 text-sm text-slate-500">Bugün için planlanmış ders yok</p>
            <Link href="/program" className="mt-3 inline-block">
              <Button variant="primary" size="sm">
                <Sparkles className="h-3.5 w-3.5" /> Yaz Kampını Yükle
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {todayItems.slice(0, 6).map((item) => {
              const sub = SUBJECTS[item.subject];
              return (
                <button
                  key={item.id}
                  onClick={() => toggleScheduleItem(item.id)}
                  className={`group flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                    item.completed
                      ? "border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/50 dark:bg-emerald-950/20"
                      : "border-slate-200 hover:border-blue-300 hover:bg-blue-50/30 dark:border-slate-800 dark:hover:border-blue-800 dark:hover:bg-blue-950/20"
                  }`}
                >
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white shadow-sm"
                    style={{ background: sub?.color || "#64748b" }}
                  >
                    {item.startTime.split(":")[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                      {sub?.name || item.subject}
                    </div>
                    <div className="truncate text-xs text-slate-500">{item.note}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs tabular-nums text-slate-500">
                      {item.startTime}–{item.endTime}
                    </div>
                    {item.completed && (
                      <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-500" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {[
        { href: "/pomodoro", label: "Pomodoro", icon: Timer, color: "from-red-500 to-orange-500" },
        { href: "/konular", label: "Konu Takibi", icon: BookOpen, color: "from-emerald-500 to-green-500" },
        { href: "/denemeler", label: "Deneme Ekle", icon: TrendingUp, color: "from-amber-500 to-yellow-500" },
        { href: "/rozetler", label: "Rozetlerim", icon: Trophy, color: "from-yellow-500 to-orange-500" },
      ].map((a) => {
        const Icon = a.icon;
        return (
          <Link key={a.href} href={a.href}>
            <Card className="group cursor-pointer transition-all hover:shadow-lg hover:-translate-y-0.5">
              <CardContent className="flex flex-col items-center gap-2 p-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${a.color} text-white shadow-md transition-transform group-hover:scale-110`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{a.label}</span>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}

function SubjectProgress() {
  const { getTopicProgress } = useStore();
  const tytSubjects = [
    "turkce",
    "tyt-matematik",
    "tyt-geometri",
    "tyt-fizik",
    "tyt-kimya",
    "tyt-biyoloji",
    "tyt-tarih",
    "tyt-cografya",
    "tyt-felsefe",
    "tyt-din",
  ] as const;
  const aytSubjects = [
    "ayt-matematik",
    "ayt-geometri",
    "ayt-fizik",
    "ayt-kimya",
    "ayt-biyoloji",
  ] as const;

  const renderRow = (code: string) => {
    const sub = SUBJECTS[code];
    const prog = getTopicProgress(code as any);
    const p = percent(prog.completed, prog.total);
    return (
      <div key={code}>
        <div className="mb-1.5 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: sub?.color }}
            />
            <span className="font-medium text-slate-700 dark:text-slate-300">{sub?.name}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                sub?.group === "AYT"
                  ? "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300"
                  : "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
              }`}
            >
              {sub?.group}
            </span>
          </div>
          <span className="tabular-nums text-xs text-slate-500">
            {prog.completed}/{prog.total}
          </span>
        </div>
        <Progress value={p} color={sub?.color} />
      </div>
    );
  };

  return (
    <Card>
      <CardContent className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">Ders İlerlemesi (SAY)</h3>
          <Link href="/konular">
            <Button variant="ghost" size="sm">
              Detay <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
        <div className="mb-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              TYT
            </span>
            <span className="text-xs text-slate-500">10 ders (120 soru)</span>
          </div>
          <div className="space-y-3">
            {tytSubjects.map(renderRow)}
          </div>
        </div>
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-md bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-700 dark:bg-orange-950 dark:text-orange-300">
              AYT
            </span>
            <span className="text-xs text-slate-500">SAY - 5 ders (80 soru)</span>
          </div>
          <div className="space-y-3">
            {aytSubjects.map(renderRow)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MotivationCard() {
  const quote = useStore((s) => s.getMotivation());
  return (
    <Card variant="gradient" className="overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-md">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
              Günün Motivasyonu
            </div>
            <p className="mt-1.5 text-sm font-medium italic text-slate-700 dark:text-slate-200">
              "{quote}"
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  const {
    settings,
    streak,
    xp,
    level,
    topics,
    exams,
    achievements,
    updateStreak,
  } = useStore();

  React.useEffect(() => {
    updateStreak();
  }, [updateStreak]);

  const completedTopics = topics.filter((t) => t.status === "completed").length;
  const totalTopics = topics.length;
  const overallProgress = percent(completedTopics, totalTopics);
  const unlockedAchievements = achievements.filter((a) => a.unlocked).length;
  const lastExam = exams[exams.length - 1];

  return (
    <div className="space-y-6">
      <OnboardingModal />

      {/* Hero */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Sparkles className="h-4 w-4 text-yellow-500" />
          Merhaba {settings.name || "savaşçı"}! Bugün {fmtDate(new Date(), "EEEE")}.
        </div>
        <h1 className="text-3xl font-bold font-display text-slate-900 dark:text-slate-50 md:text-4xl">
          Hedefe <span className="text-gradient">{daysUntil(settings.examDate)} gün</span> kaldı 🚀
        </h1>
      </div>

      <CountdownCard />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard
          label="Toplam İlerleme"
          value={`%${overallProgress}`}
          icon={Activity}
          color="from-blue-500 to-indigo-500"
          sub={`${completedTopics} konu tamamlandı`}
        />
        <StatCard
          label="Günlük Seri"
          value={streak.current}
          icon={Flame}
          color="from-orange-500 to-red-500"
          sub={`En uzun: ${streak.longest}`}
        />
        <StatCard
          label="Rozetler"
          value={`${unlockedAchievements}/${achievements.length}`}
          icon={Trophy}
          color="from-yellow-500 to-orange-500"
        />
        <StatCard
          label="Son Deneme"
          value={lastExam ? lastExam.tytNet.toFixed(2) : "—"}
          icon={TrendingUp}
          color="from-emerald-500 to-green-500"
          sub="TYT net"
        />
      </div>

      <QuickActions />

      <div className="grid gap-6 lg:grid-cols-2">
        <TodaySchedule />
        <SubjectProgress />
      </div>

      <MotivationCard />
    </div>
  );
}
