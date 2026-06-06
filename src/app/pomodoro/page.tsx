"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, SkipForward, Volume2, VolumeX, Coffee, Target, BookOpen, Settings as SettingsIcon, Check, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge, Progress } from "@/components/ui/progress";
import { Input, Select, Label } from "@/components/ui/input";
import { SUBJECTS } from "@/lib/data/curriculum";
import type { SubjectCode } from "@/lib/types";
import { Sound, unlockAudio, playAmbient, stopAmbient, type AmbientId } from "@/lib/sound";

const AMBIENT_SOUNDS = [
  { id: "rain", label: "Yağmur", emoji: "🌧️" },
  { id: "forest", label: "Orman", emoji: "🌲" },
  { id: "cafe", label: "Kafe", emoji: "☕" },
  { id: "waves", label: "Dalga", emoji: "🌊" },
  { id: "whitenoise", label: "Beyaz Gürültü", emoji: "📻" },
  { id: "fire", label: "Şömine", emoji: "🔥" },
];

export default function PomodoroPage() {
  const { settings, addSession, sessions, updateSettings } = useStore();
  const [phase, setPhase] = React.useState<"work" | "short_break" | "long_break">("work");
  const [secondsLeft, setSecondsLeft] = React.useState(settings.pomodoroWork * 60);
  const [running, setRunning] = React.useState(false);
  const [round, setRound] = React.useState(1);
  const [selectedSubject, setSelectedSubject] = React.useState<SubjectCode>("tyt-matematik");
  const [ambient, setAmbient] = React.useState<AmbientId | null>(null);
  const [ambientVolume, setAmbientVolume] = React.useState(0.5);
  const [showSettings, setShowSettings] = React.useState(false);
  const sessionStartRef = React.useRef<number>(0);

  // Ambient ses değiştiğinde çal/durdur
  React.useEffect(() => {
    playAmbient(ambient, ambientVolume);
    return () => stopAmbient();
  }, [ambient, ambientVolume]);

  // Sayfa kapanırken ambient'i durdur
  React.useEffect(() => {
    return () => stopAmbient();
  }, []);

  const phaseMinutes = phase === "work" ? settings.pomodoroWork : phase === "short_break" ? settings.pomodoroShortBreak : settings.pomodoroLongBreak;

  React.useEffect(() => {
    setSecondsLeft(phaseMinutes * 60);
  }, [phaseMinutes, phase]);

  // Timer
  React.useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          handleComplete();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  // Audio
  const handleComplete = () => {
    setRunning(false);
    if (settings.soundEnabled) {
      unlockAudio();
      if (phase === "work") Sound.finish();
      else Sound.break();
    }

    // Save session
    addSession({
      startedAt: new Date(Date.now() - phaseMinutes * 60 * 1000).toISOString(),
      endedAt: new Date().toISOString(),
      duration: phaseMinutes,
      subject: selectedSubject,
      type: phase,
      completed: true,
    });

    // Switch phase
    if (phase === "work") {
      const isLongBreak = round % settings.pomodoroRounds === 0;
      setPhase(isLongBreak ? "long_break" : "short_break");
    } else {
      if (phase === "long_break") setRound(1);
      else if (phase === "short_break") setRound((r) => r + 1);
      setPhase("work");
    }
  };

  const reset = () => {
    setRunning(false);
    setSecondsLeft(phaseMinutes * 60);
  };

  const skip = () => {
    handleComplete();
  };

  const totalSeconds = phaseMinutes * 60;
  const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100;
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  const todaySessions = sessions.filter((s) => {
    const today = new Date().toDateString();
    return new Date(s.endedAt).toDateString() === today && s.type === "work" && s.completed;
  });
  const todayMinutes = todaySessions.reduce((sum, s) => sum + s.duration, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold font-display md:text-3xl">
          <Target className="h-7 w-7 text-red-500" />
          Pomodoro Zamanlayıcı
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Odaklan, çalış, mola ver. Verimliliğini katla.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card variant="elevated" className="lg:col-span-2">
          <CardContent className="p-8 text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
              <Badge variant={phase === "work" ? "primary" : phase === "short_break" ? "warning" : "success"}>
                {phase === "work" ? "🎯 Çalışma" : phase === "short_break" ? "☕ Kısa Mola" : "🌟 Uzun Mola"}
              </Badge>
              <Badge variant="outline">Tur {round}/{settings.pomodoroRounds}</Badge>
            </div>

            <motion.div
              key={phase}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative mx-auto my-8 h-64 w-64 md:h-72 md:w-72"
            >
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="6" className="text-slate-200 dark:text-slate-800" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  strokeDashoffset={`${(2 * Math.PI * 45) * (1 - progress / 100)}`}
                  transition={{ duration: 0.5 }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-6xl font-bold tabular-nums text-slate-900 dark:text-slate-50 md:text-7xl">
                  {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
                </div>
                <div className="mt-2 text-xs uppercase tracking-wider text-slate-500">
                  {running ? "Çalışılıyor..." : "Hazır"}
                </div>
              </div>
            </motion.div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button variant="primary" size="lg" onClick={() => setRunning(!running)}>
                {running ? <><Pause className="h-5 w-5" /> Duraklat</> : <><Play className="h-5 w-5" /> Başla</>}
              </Button>
              <Button variant="outline" size="lg" onClick={reset}>
                <RotateCcw className="h-4 w-4" /> Sıfırla
              </Button>
              <Button variant="ghost" size="lg" onClick={skip}>
                <SkipForward className="h-4 w-4" /> Atla
              </Button>
              <Button variant="ghost" size="icon" onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}>
                {settings.soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setShowSettings(true)}>
                <SettingsIcon className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-6">
              <Label className="mb-2 block">Hangi ders çalışıyorsun?</Label>
              <div className="flex flex-wrap justify-center gap-2">
                {Object.values(SUBJECTS).map((s) => (
                  <button
                    key={s.code}
                    onClick={() => setSelectedSubject(s.code)}
                    className={`flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-medium transition-all ${
                      selectedSubject === s.code
                        ? "border-transparent text-white shadow-md"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    }`}
                    style={selectedSubject === s.code ? { background: s.color } : {}}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: selectedSubject === s.code ? "white" : s.color }}
                    />
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardContent className="p-5">
              <h3 className="text-sm font-bold text-slate-500">Bugün</h3>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-gradient-to-br from-red-50 to-orange-50 p-3 dark:from-red-950/30 dark:to-orange-950/30">
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                    {todaySessions.length}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Pomodoro</div>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 p-3 dark:from-blue-950/30 dark:to-indigo-950/30">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {Math.floor(todayMinutes / 60)}s {todayMinutes % 60}dk
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Toplam Süre</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-500">Ortam Sesi</h3>
                {ambient && (
                  <button
                    onClick={() => setAmbient(null)}
                    className="text-[10px] font-semibold text-red-500 hover:text-red-600"
                  >
                    Kapat
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {AMBIENT_SOUNDS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      unlockAudio();
                      setAmbient(ambient === s.id ? null : (s.id as AmbientId));
                    }}
                    className={`rounded-lg border p-2 text-left text-xs transition-all ${
                      ambient === s.id
                        ? "border-blue-500 bg-blue-50 shadow-sm dark:bg-blue-950/30"
                        : "border-slate-200 hover:border-slate-300 dark:border-slate-700"
                    }`}
                  >
                    <div className="text-lg">{s.emoji}</div>
                    <div className="mt-0.5 font-medium">{s.label}</div>
                  </button>
                ))}
              </div>
              {ambient && (
                <div className="mt-3">
                  <div className="mb-1 flex items-center justify-between text-[10px] text-slate-500">
                    <span>Ses</span>
                    <span className="tabular-nums">{Math.round(ambientVolume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={ambientVolume}
                    onChange={(e) => setAmbientVolume(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-blue-500 dark:bg-slate-700"
                  />
                </div>
              )}
              <p className="mt-2 text-[10px] text-slate-400">
                {ambient ? "🎧 Ses açık • Web Audio API" : "Sessiz mod — bir ses seç"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <h3 className="mb-3 text-sm font-bold text-slate-500">Nasıl Çalışılır?</h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2">
                  <span>1.</span> Çalışmak istediğin dersi seç
                </li>
                <li className="flex items-start gap-2">
                  <span>2.</span> Başla'ya tıkla ve odaklan
                </li>
                <li className="flex items-start gap-2">
                  <span>3.</span> {settings.pomodoroWork} dk çalış, {settings.pomodoroShortBreak} dk mola ver
                </li>
                <li className="flex items-start gap-2">
                  <span>4.</span> Her {settings.pomodoroRounds} turda uzun mola
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {showSettings && (
        <PomodoroSettingsModal onClose={() => setShowSettings(false)} />
      )}
    </div>
  );
}

function PomodoroSettingsModal({ onClose }: { onClose: () => void }) {
  const { settings, updateSettings } = useStore();
  const s = settings as any;
  const [form, setForm] = React.useState({
    pomodoroWork: s.pomodoroWork,
    pomodoroShortBreak: s.pomodoroShortBreak,
    pomodoroLongBreak: s.pomodoroLongBreak,
    pomodoroRounds: s.pomodoroRounds,
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <Card variant="elevated">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Pomodoro Ayarları</h3>
              <button onClick={onClose}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <Label>Çalışma Süresi (dk)</Label>
                <Input type="number" value={form.pomodoroWork} onChange={(e) => setForm({ ...form, pomodoroWork: Number(e.target.value) })} />
              </div>
              <div>
                <Label>Kısa Mola (dk)</Label>
                <Input type="number" value={form.pomodoroShortBreak} onChange={(e) => setForm({ ...form, pomodoroShortBreak: Number(e.target.value) })} />
              </div>
              <div>
                <Label>Uzun Mola (dk)</Label>
                <Input type="number" value={form.pomodoroLongBreak} onChange={(e) => setForm({ ...form, pomodoroLongBreak: Number(e.target.value) })} />
              </div>
              <div>
                <Label>Tur Sayısı (uzun moladan önce)</Label>
                <Input type="number" value={form.pomodoroRounds} onChange={(e) => setForm({ ...form, pomodoroRounds: Number(e.target.value) })} />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={onClose}>İptal</Button>
              <Button
                variant="primary"
                onClick={() => {
                  updateSettings(form);
                  onClose();
                }}
              >
                <Check className="h-4 w-4" /> Kaydet
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
