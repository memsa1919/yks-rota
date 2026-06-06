"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Lock, Sparkles, X, Star, Flame, Target, BookOpen, Clock, TrendingUp, Award } from "lucide-react";
import { useStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Badge, Progress } from "@/components/ui/progress";
import type { Achievement } from "@/lib/types";
import { fmtDate, percent } from "@/lib/utils";

const CATEGORY_META: Record<Achievement["category"], { label: string; color: string; icon: React.ElementType }> = {
  streak: { label: "Seri", color: "from-orange-500 to-red-500", icon: Flame },
  topic: { label: "Konu", color: "from-blue-500 to-indigo-500", icon: BookOpen },
  pomodoro: { label: "Pomodoro", color: "from-red-500 to-pink-500", icon: Target },
  exam: { label: "Deneme", color: "from-amber-500 to-yellow-500", icon: TrendingUp },
  special: { label: "Özel", color: "from-purple-500 to-pink-500", icon: Sparkles },
};

export default function RozetlerPage() {
  const { achievements, level, xp } = useStore();
  const [filter, setFilter] = React.useState<"all" | Achievement["category"]>("all");
  const [selected, setSelected] = React.useState<Achievement | null>(null);

  const filtered = achievements.filter((a) => filter === "all" || a.category === filter);
  const unlocked = achievements.filter((a) => a.unlocked);
  const xpInLevel = xp % 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold font-display md:text-3xl">
          <Trophy className="h-7 w-7 text-yellow-500" />
          Rozetler & Başarılar
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Çalışarak rozet kazan, seviye atla
        </p>
      </div>

      {/* Level & Stats */}
      <Card variant="gradient">
        <CardContent className="p-6">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 text-3xl font-bold text-white shadow-xl"
              >
                {level}
              </motion.div>
              <div>
                <div className="text-sm font-semibold text-slate-500">Seviye</div>
                <div className="text-3xl font-bold">Savaşçı</div>
                <div className="mt-0.5 text-xs text-slate-500">
                  {xp} XP • {xpInLevel}/100 sonraki seviye
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-white/60 p-3 backdrop-blur dark:bg-slate-900/60">
                <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{unlocked.length}</div>
                <div className="text-[10px] text-slate-500">Açık Rozet</div>
              </div>
              <div className="rounded-xl bg-white/60 p-3 backdrop-blur dark:bg-slate-900/60">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{achievements.length}</div>
                <div className="text-[10px] text-slate-500">Toplam</div>
              </div>
              <div className="rounded-xl bg-white/60 p-3 backdrop-blur dark:bg-slate-900/60">
                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  %{percent(unlocked.length, achievements.length)}
                </div>
                <div className="text-[10px] text-slate-500">Tamamlanma</div>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-xs text-slate-500">
              <span>Seviye {level}</span>
              <span>Seviye {level + 1}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/40 dark:bg-slate-800/40">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${xpInLevel}%` }}
                transition={{ duration: 1 }}
                className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-orange-500"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filter */}
      <div className="flex gap-1 overflow-x-auto rounded-lg border border-slate-200 p-1 dark:border-slate-700 no-scrollbar">
        {[
          { v: "all", l: "Tümü", icon: Sparkles },
          ...Object.entries(CATEGORY_META).map(([k, v]) => ({ v: k, l: v.label, icon: v.icon })),
        ].map((f: any) => {
          const Icon = f.icon;
          return (
            <button
              key={f.v}
              onClick={() => setFilter(f.v)}
              className={`flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === f.v ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-600 dark:text-slate-300"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {f.l}
            </button>
          );
        })}
      </div>

      {/* Achievements grid */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((a, i) => {
          const cat = CATEGORY_META[a.category];
          const Icon = cat.icon;
          const p = Math.min(100, percent(a.progress, a.threshold));
          return (
            <motion.button
              key={a.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setSelected(a)}
              className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all ${
                a.unlocked
                  ? "border-yellow-300 bg-gradient-to-br from-yellow-50 to-amber-50 shadow-md dark:border-yellow-800 dark:from-yellow-950/30 dark:to-amber-950/30"
                  : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              {a.unlocked && (
                <motion.div
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-yellow-300/30 blur-2xl"
                />
              )}
              <div className="relative">
                <div className="mb-2 flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl shadow-sm ${
                      a.unlocked ? `bg-gradient-to-br ${cat.color}` : "bg-slate-100 dark:bg-slate-800"
                    }`}
                  >
                    {a.unlocked ? a.icon : <Lock className="h-5 w-5 text-slate-400" />}
                  </div>
                  {a.unlocked && <Sparkles className="h-4 w-4 text-yellow-500" />}
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-slate-50">{a.name}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">{a.description}</div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[10px] text-slate-500">
                    <span>{a.progress}/{a.threshold}</span>
                    <span>%{p}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className={`h-full bg-gradient-to-r ${cat.color}`}
                      style={{ width: `${p}%` }}
                    />
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {selected && (
        <AchievementModal a={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

function AchievementModal({ a, onClose }: { a: Achievement; onClose: () => void }) {
  const cat = CATEGORY_META[a.category];
  const p = percent(a.progress, a.threshold);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm"
      >
        <Card variant="elevated">
          <CardContent className="p-6 text-center">
            <div className="relative mx-auto mb-4">
              {a.unlocked && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full bg-gradient-to-tr from-yellow-300/30 via-amber-300/30 to-orange-300/30 blur-2xl"
                />
              )}
              <div
                className={`relative mx-auto flex h-24 w-24 items-center justify-center rounded-2xl text-5xl shadow-xl ${
                  a.unlocked ? `bg-gradient-to-br ${cat.color}` : "bg-slate-200 dark:bg-slate-800"
                }`}
              >
                {a.unlocked ? a.icon : <Lock className="h-10 w-10 text-slate-400" />}
              </div>
            </div>
            <h3 className="text-xl font-bold">{a.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{a.description}</p>
            {a.unlocked && a.unlockedAt && (
              <p className="mt-2 text-xs text-slate-400">
                🎉 {fmtDate(a.unlockedAt, "d MMMM yyyy")} tarihinde kazanıldı
              </p>
            )}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>İlerleme</span>
                <span className="font-semibold">
                  {a.progress} / {a.threshold}
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full bg-gradient-to-r ${cat.color} transition-all`}
                  style={{ width: `${p}%` }}
                />
              </div>
            </div>
            <Button className="mt-6 w-full" onClick={onClose}>
              Kapat
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function Button({ children, className, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 ${className}`}
    >
      {children}
    </button>
  );
}
