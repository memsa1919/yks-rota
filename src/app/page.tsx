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
              YKS 2027 Sayacı
            </div>
            <h2 className="mt-2 text-3xl font-bold font-display text-slate-900 dark:text-slate-50 md:text-4xl">
              {time.days} gün kaldı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              19-20 Haziran 2027 • Hedef: {settings.targetScore ? `${settings.targetScore}+ puan` : "Belirlenmedi"}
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
  const tytSubjects = (Object.values(SUBJECTS) as any[]).filter((s) => s.group === "TYT");
  const aytSubjects = (Object.values(SUBJECTS) as any[]).filter((s) => s.group === "AYT");

  const renderRow = (sub: any) => {
    const prog = getTopicProgress(sub.code);
    const p = percent(prog.completed, prog.total);
    return (
      <div key={sub.code} className="rounded-lg bg-white/70 p-2.5 dark:bg-slate-900/40">
        <div className="mb-1.5 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ background: sub.color }}
            />
            <span className="truncate font-semibold text-slate-800 dark:text-slate-100">{sub.name}</span>
            <span className="shrink-0 rounded-md bg-slate-200/60 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {prog.total} konu
            </span>
          </div>
          <span className="shrink-0 tabular-nums text-xs font-semibold text-slate-600 dark:text-slate-300">
            {prog.completed}/{prog.total}
          </span>
        </div>
        <Progress value={p} color={sub.color} />
      </div>
    );
  };

  const SectionBlock = ({ group, label, full, sub, subjects, colorClasses, iconColor }: any) => {
    const totalTopics = subjects.reduce((s: number, x: any) => s + (x.totalTopics || 0), 0);
    const totalQ = subjects.reduce((s: number, x: number) => s + x, 0);
    const totalCompleted = subjects.reduce((s: number, x: any) => s + getTopicProgress(x.code).completed, 0);
    const totalAvail = subjects.reduce((s: number, x: any) => s + getTopicProgress(x.code).total, 0);
    const sectionPct = percent(totalCompleted, totalAvail);
    return (
      <div className={`rounded-2xl border-2 p-4 ${colorClasses}`}>
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${iconColor} text-sm font-bold text-white shadow-md`}>
              {label}
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-slate-50">{full}</div>
              <div className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                {sub}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-wider text-slate-500">{label} İlerleme</div>
            <div className="text-lg font-bold tabular-nums text-slate-900 dark:text-slate-50">%{sectionPct}</div>
          </div>
        </div>
        <div className="space-y-2">
          {subjects.map(renderRow)}
        </div>
      </div>
    );
  };

  return (
    <Card>
      <CardContent className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">Ders İlerlemesi (SAY)</h3>
            <p className="text-xs text-slate-500">MEB 2026 resmi konu listesi (10 TYT + 5 AYT dersi)</p>
          </div>
          <Link href="/konular">
            <Button variant="ghost" size="sm">
              Detay <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
        <div className="space-y-4">
          <SectionBlock
            group="TYT"
            label="TYT"
            full="TYT - Temel Yeterlilik Testi"
            sub={`10 ders • 120 soru • ${tytSubjects.reduce((s: number, x: any) => s + x.totalTopics, 0)} konu`}
            subjects={tytSubjects}
            colorClasses="border-blue-200 bg-gradient-to-br from-blue-50 via-sky-50 to-blue-50 dark:border-blue-900/60 dark:from-blue-950/40 dark:via-sky-950/30 dark:to-blue-950/40"
            iconColor="from-blue-500 to-sky-600"
          />
          <SectionBlock
            group="AYT"
            label="AYT"
            full="AYT - Alan Yeterlilik Testi"
            sub={`SAY - 5 ders • 80 soru • ${aytSubjects.reduce((s: number, x: any) => s + x.totalTopics, 0)} konu`}
            subjects={aytSubjects}
            colorClasses="border-orange-200 bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50 dark:border-orange-900/60 dark:from-orange-950/40 dark:via-amber-950/30 dark:to-orange-950/40"
            iconColor="from-orange-500 to-amber-600"
          />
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
