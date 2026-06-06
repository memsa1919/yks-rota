"use client";

import * as React from "react";
import { BarChart3, Clock, BookOpen, Target, TrendingUp, Award, Calendar, Activity } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SUBJECTS } from "@/lib/data/curriculum";
import { fmtShortDate, durationLabel, percent } from "@/lib/utils";

export default function IstatistikPage() {
  const { sessions, topics, exams } = useStore();
  const [period, setPeriod] = React.useState<"7" | "30" | "all">("7");

  const days = period === "7" ? 7 : period === "30" ? 30 : 90;
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);

  const recentSessions = sessions.filter((s) => new Date(s.endedAt) >= cutoff && s.type === "work");

  // Daily study minutes
  const dailyData = React.useMemo(() => {
    const map: Record<string, number> = {};
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      map[d.toISOString().slice(0, 10)] = 0;
    }
    for (const s of recentSessions) {
      const day = s.endedAt.slice(0, 10);
      if (map[day] !== undefined) map[day] += s.duration;
    }
    return Object.entries(map).map(([date, minutes]) => ({
      date: fmtShortDate(date),
      dakika: minutes,
    }));
  }, [recentSessions, days]);

  // Subject distribution
  const subjectData = React.useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of recentSessions) {
      map[s.subject] = (map[s.subject] || 0) + s.duration;
    }
    return Object.entries(map)
      .map(([code, minutes]) => ({
        name: SUBJECTS[code as keyof typeof SUBJECTS]?.name || code,
        value: minutes,
        color: SUBJECTS[code as keyof typeof SUBJECTS]?.color || "#64748b",
      }))
      .sort((a, b) => b.value - a.value);
  }, [recentSessions]);

  // Topic progress
  const topicStats = React.useMemo(() => {
    const completed = topics.filter((t) => t.status === "completed").length;
    const inProgress = topics.filter((t) => t.status === "in_progress").length;
    const review = topics.filter((t) => t.status === "review").length;
    const notStarted = topics.length - completed - inProgress - review;
    return { completed, inProgress, review, notStarted, total: topics.length };
  }, [topics]);

  // Total stats
  const totalMinutes = recentSessions.reduce((sum, s) => sum + s.duration, 0);
  const totalPomodoros = recentSessions.length;
  const avgPerDay = Math.round(totalMinutes / days);

  // Productivity score
  const planned = recentSessions.length; // basit
  const productivity = percent(totalPomodoros, days * 4); // günde 4 pomodoro hedefi

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold font-display md:text-3xl">
            <BarChart3 className="h-7 w-7 text-cyan-500" />
            İstatistikler
          </h1>
          <p className="mt-1 text-sm text-slate-500">Çalışma performansını analiz et</p>
        </div>
        <div className="flex gap-1 rounded-lg border border-slate-200 p-1 dark:border-slate-700">
          {[
            { v: "7", l: "7 Gün" },
            { v: "30", l: "30 Gün" },
            { v: "all", l: "Tümü" },
          ].map((p) => (
            <button
              key={p.v}
              onClick={() => setPeriod(p.v as any)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                period === p.v ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {p.l}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <Clock className="h-5 w-5 text-blue-500" />
            <div className="mt-2 text-2xl font-bold tabular-nums">{durationLabel(totalMinutes)}</div>
            <div className="text-xs text-slate-500">Toplam Çalışma</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <Target className="h-5 w-5 text-red-500" />
            <div className="mt-2 text-2xl font-bold tabular-nums">{totalPomodoros}</div>
            <div className="text-xs text-slate-500">Pomodoro</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <Activity className="h-5 w-5 text-emerald-500" />
            <div className="mt-2 text-2xl font-bold tabular-nums">{durationLabel(avgPerDay)}</div>
            <div className="text-xs text-slate-500">Günlük Ortalama</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <TrendingUp className="h-5 w-5 text-purple-500" />
            <div className="mt-2 text-2xl font-bold tabular-nums">%{productivity}</div>
            <div className="text-xs text-slate-500">Verimlilik</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-5">
          <h3 className="mb-4 text-base font-bold">Günlük Çalışma Süresi</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.3} />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip
                contentStyle={{
                  background: "rgba(15, 23, 42, 0.95)",
                  border: "1px solid #334155",
                  borderRadius: 8,
                  color: "white",
                }}
                formatter={(value: any) => [`${value} dakika`, "Çalışma"]}
              />
              <Bar dataKey="dakika" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.7} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {subjectData.length > 0 && (
          <Card>
            <CardContent className="p-5">
              <h3 className="mb-4 text-base font-bold">Ders Dağılımı</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={subjectData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    innerRadius={50}
                    paddingAngle={2}
                  >
                    {subjectData.map((d, i) => (
                      <Cell key={i} fill={d.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "rgba(15, 23, 42, 0.95)",
                      border: "1px solid #334155",
                      borderRadius: 8,
                      color: "white",
                    }}
                    formatter={(value: any) => [`${value} dk`, ""]}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardContent className="p-5">
            <h3 className="mb-4 text-base font-bold">Konu Durum Dağılımı</h3>
            <div className="space-y-3">
              {[
                { l: "Tamamlandı", v: topicStats.completed, color: "bg-emerald-500" },
                { l: "Devam Ediyor", v: topicStats.inProgress, color: "bg-blue-500" },
                { l: "Tekrar", v: topicStats.review, color: "bg-amber-500" },
                { l: "Başlanmadı", v: topicStats.notStarted, color: "bg-slate-300" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700 dark:text-slate-300">{s.l}</span>
                    <span className="tabular-nums text-xs text-slate-500">
                      {s.v} ({percent(s.v, topicStats.total)})
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full ${s.color} transition-all duration-500`}
                      style={{ width: `${percent(s.v, topicStats.total)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 p-3 dark:from-blue-950/30 dark:to-indigo-950/30">
              <div className="text-xs text-slate-500">Toplam İlerleme</div>
              <div className="text-2xl font-bold tabular-nums text-blue-600 dark:text-blue-400">
                {percent(topicStats.completed, topicStats.total)}%
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {exams.length > 0 && (
        <Card>
          <CardContent className="p-5">
            <h3 className="mb-4 text-base font-bold">Deneme Performansı</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={[...exams].sort((a, b) => a.date.localeCompare(b.date)).map((e) => ({
                date: fmtShortDate(e.date),
                TYT: e.tytNet,
                AYT: e.aytMatematik + e.aytFizik + e.aytKimya + e.aytBiyoloji,
                Puan: e.estimatedScore,
              }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.3} />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(15, 23, 42, 0.95)",
                    border: "1px solid #334155",
                    borderRadius: 8,
                    color: "white",
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="TYT" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="AYT" stroke="#8b5cf6" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="Puan" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
