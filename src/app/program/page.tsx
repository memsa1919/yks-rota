"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Calendar as CalIcon,
  Plus,
  Trash2,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Sparkles,
  BookOpen,
  Clock,
} from "lucide-react";
import { addDays, format, startOfWeek } from "date-fns";
import { tr } from "date-fns/locale";
import { useStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/progress";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { SUBJECTS } from "@/lib/data/curriculum";
import type { SubjectCode, ScheduleItem } from "@/lib/types";
import { todayISO, fmtDate, isToday, durationLabel } from "@/lib/utils";

const HOURS = Array.from({ length: 16 }, (_, i) => i + 7); // 07:00 - 22:00
const DAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

export default function ProgramPage() {
  const {
    schedule,
    addScheduleItem,
    updateScheduleItem,
    deleteScheduleItem,
    toggleScheduleItem,
    loadSummerCamp,
    clearSchedule,
  } = useStore();
  const [weekStart, setWeekStart] = React.useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const [showAdd, setShowAdd] = React.useState(false);
  const [addDate, setAddDate] = React.useState(todayISO());

  const weekDays = React.useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart]
  );

  const itemsByDay = React.useMemo(() => {
    const map: Record<string, ScheduleItem[]> = {};
    for (const day of weekDays) {
      const key = day.toISOString().slice(0, 10);
      map[key] = schedule
        .filter((s) => s.date === key)
        .sort((a, b) => a.startTime.localeCompare(b.startTime));
    }
    return map;
  }, [schedule, weekDays]);

  const weekStats = React.useMemo(() => {
    const items = weekDays.flatMap((d) => itemsByDay[d.toISOString().slice(0, 10)] || []);
    const completed = items.filter((i) => i.completed).length;
    return { total: items.length, completed };
  }, [itemsByDay, weekDays]);

  const exportJSON = () => {
    const data = JSON.stringify(schedule, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `yks-rota-program-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold font-display md:text-3xl">
            <CalIcon className="h-7 w-7 text-purple-500" />
            Çalışma Programı
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Haftalık planını yönet, yaz kampını yükle, özel ders ekle
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary" onClick={loadSummerCamp} size="sm">
            <Sparkles className="h-4 w-4" /> Yaz Kampı
          </Button>
          <Button variant="outline" onClick={exportJSON} size="sm" disabled={schedule.length === 0}>
            <Download className="h-4 w-4" /> Dışa Aktar
          </Button>
          {schedule.length > 0 && (
            <Button variant="ghost" onClick={clearSchedule} size="sm">
              <Trash2 className="h-4 w-4" /> Temizle
            </Button>
          )}
        </div>
      </div>

      {/* Week navigation */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={() => setWeekStart(addDays(weekStart, -7))}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="text-center">
              <div className="text-sm font-bold">
                {format(weekStart, "d MMM", { locale: tr })} - {format(addDays(weekStart, 6), "d MMM yyyy", { locale: tr })}
              </div>
              <div className="text-[11px] text-slate-500">
                {weekStats.completed}/{weekStats.total} tamamlandı
              </div>
            </div>
            <Button variant="outline" size="icon" onClick={() => setWeekStart(addDays(weekStart, 7))}>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setWeekStart(startOfWeek(new Date(), { weekStartsOn: 1 }))}>
              Bugün
            </Button>
          </div>
          <Button variant="primary" onClick={() => setShowAdd(true)}>
            <Plus className="h-4 w-4" /> Yeni Ders
          </Button>
        </CardContent>
      </Card>

      {schedule.length === 0 ? (
        <Card>
          <CardContent className="p-10 text-center">
            <BookOpen className="mx-auto h-12 w-12 text-slate-300" />
            <h3 className="mt-4 text-lg font-semibold">Henüz programın yok</h3>
            <p className="mt-2 text-sm text-slate-500">
              12 haftalık hazır yaz kampını yükle ya da kendi programını oluştur
            </p>
            <div className="mt-6 flex justify-center gap-2">
              <Button variant="primary" onClick={loadSummerCamp}>
                <Sparkles className="h-4 w-4" /> Yaz Kampını Yükle
              </Button>
              <Button variant="outline" onClick={() => setShowAdd(true)}>
                <Plus className="h-4 w-4" /> Boş Oluştur
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-7">
          {weekDays.map((day) => {
            const key = day.toISOString().slice(0, 10);
            const items = itemsByDay[key];
            const today = isToday(day);
            return (
              <div key={key} className="space-y-2">
                <div
                  className={`rounded-xl p-3 text-center ${
                    today
                      ? "bg-gradient-to-br from-blue-500 to-indigo-500 text-white shadow-lg"
                      : "bg-slate-100 dark:bg-slate-800/60"
                  }`}
                >
                  <div className="text-xs font-semibold uppercase tracking-wider opacity-80">
                    {DAYS[day.getDay() === 0 ? 6 : day.getDay() - 1]}
                  </div>
                  <div className="text-2xl font-bold">{format(day, "d")}</div>
                  <div className="text-[10px] opacity-80">
                    {format(day, "MMM", { locale: tr })}
                  </div>
                </div>
                <div className="space-y-1.5">
                  {items.length === 0 && (
                    <div className="rounded-lg border border-dashed border-slate-200 p-3 text-center text-[10px] text-slate-400 dark:border-slate-800">
                      Boş
                    </div>
                  )}
                  {items.map((item) => {
                    const sub = SUBJECTS[item.subject];
                    return (
                      <motion.button
                        key={item.id}
                        layout
                        onClick={() => toggleScheduleItem(item.id)}
                        className={`group relative w-full overflow-hidden rounded-lg border p-2 text-left text-xs transition-all ${
                          item.completed
                            ? "border-emerald-300 bg-emerald-50 dark:border-emerald-900/50 dark:bg-emerald-950/30"
                            : "border-slate-200 bg-white hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
                        }`}
                      >
                        <div
                          className="absolute inset-y-0 left-0 w-1"
                          style={{ background: sub?.color || "#64748b" }}
                        />
                        <div className="pl-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-slate-900 dark:text-slate-100">
                              {sub?.name?.slice(0, 6) || item.subject}
                            </span>
                            {item.completed && <Check className="h-3 w-3 text-emerald-500" />}
                          </div>
                          <div className="mt-0.5 text-[10px] tabular-nums text-slate-500">
                            {item.startTime}-{item.endTime}
                          </div>
                          {item.note && (
                            <div className="mt-0.5 truncate text-[10px] text-slate-400">
                              {item.note}
                            </div>
                          )}
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (confirm("Bu dersi silmek istediğine emin misin?")) {
                              deleteScheduleItem(item.id);
                            }
                          }}
                          className="absolute right-1 top-1 hidden rounded p-0.5 text-slate-400 hover:bg-red-50 hover:text-red-500 group-hover:block"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showAdd && (
        <AddScheduleModal
          defaultDate={addDate}
          onClose={() => setShowAdd(false)}
          onAdd={(item) => {
            addScheduleItem(item);
            setShowAdd(false);
          }}
        />
      )}
    </div>
  );
}

function AddScheduleModal({
  defaultDate,
  onClose,
  onAdd,
}: {
  defaultDate: string;
  onClose: () => void;
  onAdd: (item: Omit<ScheduleItem, "id">) => void;
}) {
  const [form, setForm] = React.useState({
    date: defaultDate,
    startTime: "09:00",
    endTime: "10:30",
    subject: "tyt-matematik" as SubjectCode,
    type: "study" as const,
    note: "",
  });

  const submit = () => {
    onAdd({
      ...form,
      topicIds: [],
      completed: false,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <Card variant="elevated">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold">Yeni Ders Ekle</h3>
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Tarih</Label>
                  <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </div>
                <div>
                  <Label>Ders</Label>
                  <Select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value as SubjectCode })}>
                    {Object.values(SUBJECTS).map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.name}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Başlangıç</Label>
                  <Input type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} />
                </div>
                <div>
                  <Label>Bitiş</Label>
                  <Input type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} />
                </div>
              </div>
              <div>
                <Label>Not</Label>
                <Textarea
                  placeholder="Konu, kitap, deneme..."
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={onClose}>
                İptal
              </Button>
              <Button variant="primary" onClick={submit}>
                <Plus className="h-4 w-4" /> Ekle
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
