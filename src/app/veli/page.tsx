"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Lock, Shield, ArrowLeft, TrendingUp, Target, BookOpen, Clock, Calendar, MessageCircle, Send, Check, X as XIcon, Award, Activity, BarChart3 } from "lucide-react";
import { useStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SUBJECTS } from "@/lib/data/curriculum";
import { fmtShortDate, durationLabel, percent, daysUntil, EXAM_DATE } from "@/lib/utils";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function VeliPage() {
  const { settings, sessions, topics, exams, schedule, achievements, messages, addMessage, markMessageRead } = useStore();
  const [unlocked, setUnlocked] = React.useState(false);
  const [pin, setPin] = React.useState("");
  const [error, setError] = React.useState(false);
  const [shake, setShake] = React.useState(false);
  const [reply, setReply] = React.useState("");
  const [replyTarget, setReplyTarget] = React.useState<string | null>(null);

  // Auto-bypass if PIN not set
  React.useEffect(() => {
    if (!settings.parentPin) setUnlocked(true);
  }, [settings.parentPin]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === settings.parentPin) {
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setPin("");
    }
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <motion.div
          animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
          className="w-full max-w-md"
        >
          <Card variant="elevated">
            <CardContent className="p-8 text-center">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-xl"
              >
                <Shield className="h-10 w-10 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold">Veli Paneli</h2>
              <p className="mt-1 text-sm text-slate-500">Devam etmek için 4 haneli PIN kodunu girin</p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <Input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={pin}
                  onChange={(e) => {
                    setError(false);
                    setPin(e.target.value.replace(/\D/g, ""));
                  }}
                  placeholder="••••"
                  className="text-center text-2xl tracking-[0.5em]"
                  autoFocus
                />
                {error && (
                  <p className="text-sm font-medium text-red-500">Hatalı PIN. Tekrar deneyin.</p>
                )}
                <button
                  type="submit"
                  disabled={pin.length !== 4}
                  className="w-full rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg disabled:opacity-50"
                >
                  Giriş Yap
                </button>
              </form>
              <p className="mt-4 text-[11px] text-slate-400">
                Varsayılan PIN: 1234 (Ayarlar'dan değiştirilebilir)
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  // === Hesaplamalar ===
  const now = new Date();
  const last7 = new Date(); last7.setDate(last7.getDate() - 7);
  const recentSessions = sessions.filter((s) => new Date(s.endedAt) >= last7 && s.type === "work");
  const weekMinutes = recentSessions.reduce((sum, s) => sum + s.duration, 0);
  const dayMinutes: Record<string, number> = {};
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    dayMinutes[d.toISOString().slice(0, 10)] = 0;
  }
  for (const s of recentSessions) {
    const k = s.endedAt.slice(0, 10);
    if (dayMinutes[k] !== undefined) dayMinutes[k] += s.duration;
  }
  const chartData = Object.entries(dayMinutes).map(([d, m]) => ({ date: fmtShortDate(d), dk: m }));

  const completedTopics = topics.filter((t) => t.status === "completed").length;
  const inProgressTopics = topics.filter((t) => t.status === "in_progress").length;
  const totalTopics = topics.length;
  const completionRate = percent(completedTopics, totalTopics);

  const todayISO = new Date().toISOString().slice(0, 10);
  const todayItems = schedule.filter((i) => i.date === todayISO);
  const doneToday = todayItems.filter((i) => i.completed).length;
  const todoToday = todayItems.length - doneToday;

  const unlockedAch = achievements.filter((a) => a.unlocked);
  const lastExams = [...exams].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  // Subject-wise topic completion
  const subjectProgress = Object.values(SUBJECTS).map((s) => {
    const ts = topics.filter((t) => t.subject === s.code);
    const c = ts.filter((t) => t.status === "completed").length;
    return { name: s.shortName, code: s.code, color: s.color, total: ts.length, done: c, pct: percent(c, ts.length) };
  }).sort((a, b) => b.pct - a.pct);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold font-display md:text-3xl">
          <Shield className="h-7 w-7 text-amber-500" />
          Veli Paneli
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Hedefe <strong className="text-amber-600">{daysUntil(EXAM_DATE)}</strong> gün kaldı
        </p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Card variant="gradient">
          <CardContent className="p-5">
            <Clock className="h-5 w-5 text-blue-500" />
            <div className="mt-2 text-2xl font-bold tabular-nums">{durationLabel(weekMinutes)}</div>
            <div className="text-xs text-slate-500">Bu hafta çalışma</div>
          </CardContent>
        </Card>
        <Card variant="gradient">
          <CardContent className="p-5">
            <BookOpen className="h-5 w-5 text-emerald-500" />
            <div className="mt-2 text-2xl font-bold tabular-nums">%{completionRate}</div>
            <div className="text-xs text-slate-500">Konu tamamlanma</div>
          </CardContent>
        </Card>
        <Card variant="gradient">
          <CardContent className="p-5">
            <Calendar className="h-5 w-5 text-purple-500" />
            <div className="mt-2 text-2xl font-bold tabular-nums">
              {doneToday}<span className="text-base text-slate-400">/{todayItems.length}</span>
            </div>
            <div className="text-xs text-slate-500">Bugün program</div>
          </CardContent>
        </Card>
        <Card variant="gradient">
          <CardContent className="p-5">
            <Award className="h-5 w-5 text-yellow-500" />
            <div className="mt-2 text-2xl font-bold tabular-nums">{unlockedAch.length}</div>
            <div className="text-xs text-slate-500">Kazanılan rozet</div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly chart */}
      <Card>
        <CardContent className="p-5">
          <h3 className="mb-4 flex items-center gap-2 text-base font-bold">
            <Activity className="h-4 w-4 text-blue-500" />
            Son 7 Gün Çalışma Süresi
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.3} />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip
                contentStyle={{ background: "rgba(15,23,42,0.95)", border: "1px solid #334155", borderRadius: 8, color: "white" }}
                formatter={(v: any) => [`${v} dk`, "Çalışma"]}
              />
              <Line type="monotone" dataKey="dk" stroke="#3b82f6" strokeWidth={3} dot={{ r: 5, fill: "#3b82f6" }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Subject progress */}
        <Card>
          <CardContent className="p-5">
            <h3 className="mb-4 flex items-center gap-2 text-base font-bold">
              <BarChart3 className="h-4 w-4 text-indigo-500" />
              Ders Bazlı İlerleme
            </h3>
            <div className="space-y-3">
              {subjectProgress.map((s) => (
                <div key={s.code}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded" style={{ background: s.color }} />
                      <span className="font-medium">{s.name}</span>
                    </div>
                    <span className="tabular-nums text-xs text-slate-500">
                      {s.done}/{s.total} (%{s.pct})
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${s.pct}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full"
                      style={{ background: s.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent exams */}
        <Card>
          <CardContent className="p-5">
            <h3 className="mb-4 flex items-center gap-2 text-base font-bold">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              Son Denemeler
            </h3>
            {lastExams.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-400">
                Henüz deneme eklenmedi
              </div>
            ) : (
              <div className="space-y-2">
                {lastExams.map((e) => (
                  <div
                    key={e.id}
                    className="flex items-center justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50"
                  >
                    <div>
                      <div className="text-sm font-semibold">{e.name}</div>
                      <div className="text-xs text-slate-500">{fmtShortDate(e.date)}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                        {e.estimatedScore}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        TYT {e.tytNet} • AYT {e.aytMatematik + e.aytFizik + e.aytKimya + e.aytBiyoloji}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Messages */}
      <Card>
        <CardContent className="p-5">
          <h3 className="mb-4 flex items-center gap-2 text-base font-bold">
            <MessageCircle className="h-4 w-4 text-pink-500" />
            Veli → Öğrenci Mesajları
          </h3>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {messages.length === 0 ? (
              <div className="rounded-xl bg-pink-50 p-4 text-center text-sm text-pink-600 dark:bg-pink-950/30 dark:text-pink-300">
                Henüz mesaj göndermediniz. Aşağıdan ilk mesajı yazabilirsiniz.
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl border p-3 ${
                    m.read
                      ? "border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50"
                      : "border-pink-300 bg-pink-50 dark:border-pink-800 dark:bg-pink-950/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="flex-1 text-sm text-slate-700 dark:text-slate-200">{m.text}</p>
                    {!m.read && (
                      <button
                        onClick={() => markMessageRead(m.id)}
                        className="rounded-md p-1 text-slate-400 hover:bg-emerald-100 hover:text-emerald-600"
                        title="Okundu olarak işaretle"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400">
                    <span>{fmtShortDate(m.createdAt)}</span>
                    {m.read && <span className="text-emerald-500">✓ Okundu</span>}
                  </div>
                </div>
              ))
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (reply.trim()) {
                addMessage("parent", reply.trim());
                setReply("");
              }
            }}
            className="mt-3 flex gap-2"
          >
            <Input
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Motivasyon mesajı yaz..."
              maxLength={200}
            />
            <button
              type="submit"
              disabled={!reply.trim()}
              className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              Gönder
            </button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
