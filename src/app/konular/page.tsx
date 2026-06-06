"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Search,
  Filter,
  Sparkles,
  Target,
  ChevronDown,
  ChevronRight,
  X,
  Edit3,
  TrendingUp,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea, Label } from "@/components/ui/input";
import { Progress, Badge } from "@/components/ui/progress";
import { SUBJECTS } from "@/lib/data/curriculum";
import type { Topic, TopicStatus, SubjectCode, ExamType } from "@/lib/types";
import { percent } from "@/lib/utils";

const STATUS_META: Record<TopicStatus, { label: string; color: string; icon: React.ElementType }> = {
  not_started: { label: "Başlanmadı", color: "bg-slate-200 dark:bg-slate-700", icon: Circle },
  in_progress: { label: "Devam Ediyor", color: "bg-blue-500", icon: Circle },
  completed: { label: "Tamamlandı", color: "bg-emerald-500", icon: CheckCircle2 },
  review: { label: "Tekrar", color: "bg-amber-500", icon: TrendingUp },
};

export default function KonularPage() {
  const { topics, setTopicStatus, updateTopic, getTopicProgress } = useStore();
  const [examFilter, setExamFilter] = React.useState<"all" | ExamType>("all");
  const [subjectFilter, setSubjectFilter] = React.useState<"all" | SubjectCode>("all");
  const [statusFilter, setStatusFilter] = React.useState<"all" | TopicStatus>("all");
  const [search, setSearch] = React.useState("");
  const [selectedTopic, setSelectedTopic] = React.useState<Topic | null>(null);
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});

  const filtered = React.useMemo(() => {
    return topics.filter((t) => {
      if (examFilter !== "all" && t.exam !== examFilter) return false;
      if (subjectFilter !== "all" && t.subject !== subjectFilter) return false;
      if (statusFilter !== "all" && t.status !== statusFilter) return false;
      if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [topics, examFilter, subjectFilter, statusFilter, search]);

  // Group by subject then by unit
  const grouped = React.useMemo(() => {
    const map: Record<string, Record<string, Topic[]>> = {};
    for (const t of filtered) {
      if (!map[t.subject]) map[t.subject] = {};
      if (!map[t.subject][t.unit]) map[t.subject][t.unit] = [];
      map[t.subject][t.unit].push(t);
    }
    return map;
  }, [filtered]);

  const cycleStatus = (topic: Topic) => {
    const order: TopicStatus[] = ["not_started", "in_progress", "completed", "review"];
    const next = order[(order.indexOf(topic.status) + 1) % order.length];
    setTopicStatus(topic.id, next);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold font-display md:text-3xl">
          <BookOpen className="h-7 w-7 text-emerald-500" />
          Konu Takibi
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          2026 MEB müfredatına göre tüm konuları takip et
        </p>
      </div>

      {/* Subject cards - TYT + AYT grouped */}
      <div className="space-y-6">
        {([
          {
            label: "TYT",
            color: "blue",
            description: "Temel Yeterlilik Testi - 10 ders (120 soru)",
            codes: [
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
            ] as SubjectCode[],
          },
          {
            label: "AYT",
            color: "orange",
            description: "Alan Yeterlilik Testi - SAY (80 soru)",
            codes: [
              "ayt-matematik",
              "ayt-geometri",
              "ayt-fizik",
              "ayt-kimya",
              "ayt-biyoloji",
            ] as SubjectCode[],
          },
        ]).map((section) => (
          <div key={section.label}>
            <div className="mb-3 flex items-center gap-2">
              <span
                className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                  section.color === "blue"
                    ? "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                    : "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300"
                }`}
              >
                {section.label}
              </span>
              <span className="text-xs text-slate-500">{section.description}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-5">
              {section.codes.map((code) => {
                const sub = SUBJECTS[code];
                const prog = getTopicProgress(code);
                const p = percent(prog.completed, prog.total);
                const active = subjectFilter === code;
                return (
                  <button
                    key={code}
                    onClick={() => setSubjectFilter(active ? "all" : code)}
                    className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? "border-transparent shadow-lg"
                        : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                    }`}
                    style={active ? { background: `${sub?.color}15`, borderColor: sub?.color } : {}}
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-1"
                      style={{ background: sub?.color }}
                    />
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {sub?.exam} • {sub?.questionCount} soru
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-50">
                      {sub?.name}
                    </div>
                    <div className="mt-3">
                      <Progress value={p} color={sub?.color} size="sm" />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[10px]">
                      <span className="text-slate-500">{prog.completed}/{prog.total}</span>
                      <span className="font-semibold tabular-nums" style={{ color: sub?.color }}>%{p}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="grid gap-3 p-4 md:grid-cols-4">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Konu ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={examFilter} onChange={(e) => setExamFilter(e.target.value as any)}>
            <option value="all">Tüm Sınavlar</option>
            <option value="TYT">TYT</option>
            <option value="AYT">AYT</option>
          </Select>
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)}>
            <option value="all">Tüm Durumlar</option>
            <option value="not_started">Başlanmadı</option>
            <option value="in_progress">Devam Ediyor</option>
            <option value="completed">Tamamlandı</option>
            <option value="review">Tekrar</option>
          </Select>
        </CardContent>
      </Card>

      {/* Topics list */}
      <div className="space-y-3">
        {Object.entries(grouped).map(([subjectCode, units]) => {
          const sub = SUBJECTS[subjectCode];
          if (!sub) return null;
          const allTopics = Object.values(units).flat();
          const completedCount = allTopics.filter((t) => t.status === "completed").length;
          return (
            <Card key={subjectCode}>
              <CardContent className="p-0">
                <button
                  onClick={() => setExpanded((e) => ({ ...e, [subjectCode]: !e[subjectCode] }))}
                  className="flex w-full items-center gap-3 p-4 text-left"
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white shadow-sm"
                    style={{ background: sub.color }}
                  >
                    {sub.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-slate-50">
                        {sub.name}
                      </span>
                      <Badge variant="primary">{sub.exam}</Badge>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      {completedCount}/{allTopics.length} tamamlandı
                    </div>
                  </div>
                  <Progress
                    value={percent(completedCount, allTopics.length)}
                    color={sub.color}
                    className="hidden w-32 md:block"
                  />
                  {expanded[subjectCode] ? (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  )}
                </button>

                {expanded[subjectCode] && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="border-t border-slate-200 dark:border-slate-800"
                  >
                    {Object.entries(units).map(([unit, items]) => (
                      <div key={unit} className="border-b border-slate-100 last:border-b-0 dark:border-slate-800/50">
                        <div className="bg-slate-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/30">
                          {unit}
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-slate-800/50">
                          {items.map((topic) => {
                            const meta = STATUS_META[topic.status];
                            const Icon = meta.icon;
                            return (
                              <div
                                key={topic.id}
                                className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/30"
                              >
                                <button
                                  onClick={() => cycleStatus(topic)}
                                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${meta.color}`}
                                  title={meta.label}
                                >
                                  {topic.status === "completed" ? (
                                    <CheckCircle2 className="h-4 w-4 text-white" />
                                  ) : topic.status === "in_progress" ? (
                                    <Circle className="h-3 w-3 fill-white text-white" />
                                  ) : null}
                                </button>
                                <button
                                  onClick={() => setSelectedTopic(topic)}
                                  className="flex-1 text-left text-sm text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                                >
                                  {topic.name}
                                </button>
                                <div className="hidden items-center gap-2 text-[10px] text-slate-400 sm:flex">
                                  <span>S:{topic.questionsSolved}</span>
                                  <span>D:{topic.difficulty}</span>
                                </div>
                                <Badge variant="outline" className="text-[10px]">
                                  {meta.label}
                                </Badge>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selectedTopic && (
        <TopicDetailModal
          topic={selectedTopic}
          onClose={() => setSelectedTopic(null)}
          onSave={(patch) => {
            updateTopic(selectedTopic.id, patch);
            setSelectedTopic(null);
          }}
          onStatusChange={(status) => {
            setTopicStatus(selectedTopic.id, status);
            setSelectedTopic(null);
          }}
        />
      )}
    </div>
  );
}

function TopicDetailModal({
  topic,
  onClose,
  onSave,
  onStatusChange,
}: {
  topic: Topic;
  onClose: () => void;
  onSave: (patch: Partial<Topic>) => void;
  onStatusChange: (s: TopicStatus) => void;
}) {
  const sub = SUBJECTS[topic.subject];
  const [form, setForm] = React.useState({
    notes: topic.notes,
    difficulty: topic.difficulty,
    questionsSolved: topic.questionsSolved,
    correctAnswers: topic.correctAnswers,
    estimatedMinutes: topic.estimatedMinutes,
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg"
      >
        <Card variant="elevated">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <Badge variant="primary">{topic.exam}</Badge>
                <h3 className="mt-2 text-lg font-bold">{topic.name}</h3>
                <p className="text-sm text-slate-500">
                  {sub?.name} • {topic.unit}
                </p>
              </div>
              <button onClick={onClose} className="rounded-lg p-1 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Zorluk</Label>
                  <Select
                    value={form.difficulty.toString()}
                    onChange={(e) => setForm({ ...form, difficulty: Number(e.target.value) as 1 | 2 | 3 | 4 | 5 })}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n.toString()}>
                        {"⭐".repeat(n)}
                      </option>
                    ))}
                  </Select>
                </div>
                <div>
                  <Label>Tahmini Süre (dk)</Label>
                  <Input
                    type="number"
                    value={form.estimatedMinutes}
                    onChange={(e) => setForm({ ...form, estimatedMinutes: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Çözülen Soru</Label>
                  <Input
                    type="number"
                    value={form.questionsSolved}
                    onChange={(e) => setForm({ ...form, questionsSolved: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <Label>Doğru Sayısı</Label>
                  <Input
                    type="number"
                    value={form.correctAnswers}
                    onChange={(e) => setForm({ ...form, correctAnswers: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div>
                <Label>Notlar</Label>
                <Textarea
                  rows={4}
                  placeholder="Bu konuyla ilgili notların..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <div className="grid grid-cols-4 gap-2">
                {(["not_started", "in_progress", "completed", "review"] as TopicStatus[]).map((s) => {
                  const meta = STATUS_META[s];
                  const active = topic.status === s;
                  return (
                    <Button
                      key={s}
                      size="sm"
                      variant={active ? "primary" : "outline"}
                      onClick={() => onStatusChange(s)}
                    >
                      {meta.label}
                    </Button>
                  );
                })}
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={onClose}>
                  İptal
                </Button>
                <Button variant="primary" onClick={() => onSave(form)}>
                  Kaydet
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
