"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Plus,
  Trash2,
  TrendingUp,
  TrendingDown,
  Target,
  Award,
  BarChart3,
  X,
  Calendar,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from "recharts";
import { useStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Badge, Progress } from "@/components/ui/progress";
import type { ExamResult } from "@/lib/types";
import { fmtShortDate } from "@/lib/utils";

const SOURCES = ["Kafadengi", "3D", "Apotemi", "Hız ve Renk", "Karekök", "Limit", "Bilfen", "Sınav Dergisi", "Diğer"];

export default function DenemelerPage() {
  const { exams, addExam, deleteExam } = useStore();
  const [showAdd, setShowAdd] = React.useState(false);
  const [selected, setSelected] = React.useState<ExamResult | null>(null);

  const sorted = [...exams].sort((a, b) => a.date.localeCompare(b.date));

  const lineData = sorted.map((e) => ({
    date: fmtShortDate(e.date),
    TYT: e.tytNet,
    AYT: e.aytMatematik + e.aytFizik + e.aytKimya + e.aytBiyoloji,
    Puan: e.estimatedScore,
  }));

  const lastExam = sorted[sorted.length - 1];
  const previousExam = sorted[sorted.length - 2];
  const tytTrend = lastExam && previousExam ? lastExam.tytNet - previousExam.tytNet : 0;
  const aytTrend =
    lastExam && previousExam
      ? lastExam.aytMatematik + lastExam.aytFizik + lastExam.aytKimya + lastExam.aytBiyoloji -
        (previousExam.aytMatematik + previousExam.aytFizik + previousExam.aytKimya + previousExam.aytBiyoloji)
      : 0;

  const radarData = lastExam
    ? [
        { name: "Türkçe", value: lastExam.tytTurkce, fullMark: 40 },
        { name: "Mat", value: lastExam.tytMatematik, fullMark: 40 },
        { name: "Sosyal", value: lastExam.tytSosyal, fullMark: 20 },
        { name: "Fen", value: lastExam.tytFen, fullMark: 20 },
        { name: "AYT Mat", value: lastExam.aytMatematik, fullMark: 40 },
        { name: "AYT Fen", value: lastExam.aytFizik + lastExam.aytKimya + lastExam.aytBiyoloji, fullMark: 40 },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold font-display md:text-3xl">
            <FileText className="h-7 w-7 text-amber-500" />
            Deneme Analizi
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            TYT ve AYT deneme sonuçlarını kaydet, gelişimini takip et
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowAdd(true)}>
          <Plus className="h-4 w-4" /> Yeni Deneme
        </Button>
      </div>

      {exams.length === 0 ? (
        <Card>
          <CardContent className="p-10 text-center">
            <BarChart3 className="mx-auto h-12 w-12 text-slate-300" />
            <h3 className="mt-4 text-lg font-semibold">Henüz deneme eklemedin</h3>
            <p className="mt-2 text-sm text-slate-500">
              Deneme sonuçlarını kaydederek gelişimini takip et
            </p>
            <Button variant="primary" className="mt-6" onClick={() => setShowAdd(true)}>
              <Plus className="h-4 w-4" /> İlk Denemeni Ekle
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          {lastExam && (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <Card>
                <CardContent className="p-5">
                  <div className="text-xs text-slate-500">Son TYT Net</div>
                  <div className="mt-1 flex items-end justify-between">
                    <div className="text-2xl font-bold tabular-nums text-blue-600 dark:text-blue-400">
                      {lastExam.tytNet.toFixed(2)}
                    </div>
                    {tytTrend !== 0 && (
                      <Badge variant={tytTrend > 0 ? "success" : "danger"}>
                        {tytTrend > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {Math.abs(tytTrend).toFixed(2)}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <div className="text-xs text-slate-500">Son AYT Net</div>
                  <div className="mt-1 flex items-end justify-between">
                    <div className="text-2xl font-bold tabular-nums text-purple-600 dark:text-purple-400">
                      {(lastExam.aytMatematik + lastExam.aytFizik + lastExam.aytKimya + lastExam.aytBiyoloji).toFixed(2)}
                    </div>
                    {aytTrend !== 0 && (
                      <Badge variant={aytTrend > 0 ? "success" : "danger"}>
                        {aytTrend > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {Math.abs(aytTrend).toFixed(2)}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <div className="text-xs text-slate-500">Tahmini Puan</div>
                  <div className="mt-1 text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                    {lastExam.estimatedScore.toFixed(2)}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <div className="text-xs text-slate-500">Toplam Deneme</div>
                  <div className="mt-1 text-2xl font-bold text-slate-700 dark:text-slate-200">
                    {exams.length}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {lineData.length >= 2 && (
            <Card>
              <CardContent className="p-5">
                <h3 className="mb-4 text-base font-bold">Net Trend Grafiği</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={lineData}>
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
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}

          {radarData.length > 0 && (
            <Card>
              <CardContent className="p-5">
                <h3 className="mb-4 text-base font-bold">Son Deneme - Ders Bazlı Analiz</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#cbd5e1" />
                    <PolarAngleAxis dataKey="name" stroke="#64748b" fontSize={12} />
                    <PolarRadiusAxis stroke="#94a3b8" fontSize={10} />
                    <Radar name="Net" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardContent className="p-5">
              <h3 className="mb-4 text-base font-bold">Tüm Denemeler</h3>
              <div className="space-y-2">
                {sorted.reverse().map((e) => (
                  <div
                    key={e.id}
                    className="group flex flex-col gap-2 rounded-xl border border-slate-200 p-3 transition-all hover:border-blue-300 hover:shadow-md md:flex-row md:items-center dark:border-slate-800 dark:hover:border-blue-700"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-sm">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                          {e.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {e.source} • {fmtShortDate(e.date)}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-wrap items-center justify-end gap-3 text-xs">
                      <div className="text-center">
                        <div className="text-slate-400">TYT</div>
                        <div className="font-bold tabular-nums text-blue-600 dark:text-blue-400">
                          {e.tytNet.toFixed(2)}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-slate-400">AYT</div>
                        <div className="font-bold tabular-nums text-purple-600 dark:text-purple-400">
                          {(e.aytMatematik + e.aytFizik + e.aytKimya + e.aytBiyoloji).toFixed(2)}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-slate-400">Puan</div>
                        <div className="font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                          {e.estimatedScore.toFixed(2)}
                        </div>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => {
                          if (confirm("Bu denemeyi sil?")) deleteExam(e.id);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {showAdd && (
        <AddExamModal
          onClose={() => setShowAdd(false)}
          onAdd={(exam) => {
            addExam(exam);
            setShowAdd(false);
          }}
        />
      )}
    </div>
  );
}

function AddExamModal({ onClose, onAdd }: { onClose: () => void; onAdd: (e: Omit<ExamResult, "id">) => void }) {
  const [form, setForm] = React.useState({
    date: new Date().toISOString().slice(0, 10),
    name: "",
    source: "Kafadengi",
    tytTurkce: 0,
    tytMatematik: 0,
    tytSosyal: 0,
    tytFen: 0,
    aytMatematik: 0,
    aytFizik: 0,
    aytKimya: 0,
    aytBiyoloji: 0,
    note: "",
  });

  const tytNet = form.tytTurkce + form.tytMatematik + form.tytSosyal + form.tytFen;
  const aytNet = form.aytMatematik + form.aytFizik + form.aytKimya + form.aytBiyoloji;
  // SAY için basit puan tahmini (ham formül)
  const estimatedScore = 100 + tytNet * 3.3 + aytNet * 3.3;

  const submit = () => {
    if (!form.name) {
      alert("Deneme adı gir");
      return;
    }
    onAdd({
      ...form,
      tytNet,
      estimatedScore,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl"
      >
        <Card variant="elevated">
          <CardContent className="max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Yeni Deneme Ekle</h3>
              <button onClick={onClose}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 grid gap-3">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <Label>Tarih</Label>
                  <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </div>
                <div>
                  <Label>Deneme Adı</Label>
                  <Input placeholder="Genel Deneme 1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <Label>Kaynak</Label>
                  <Select value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })}>
                    {SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </Select>
                </div>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-bold text-blue-600">TYT Netleri</h4>
                <div className="grid grid-cols-4 gap-2">
                  <div>
                    <Label className="text-xs">Türkçe (40)</Label>
                    <Input type="number" step="0.25" min="0" max="40" value={form.tytTurkce} onChange={(e) => setForm({ ...form, tytTurkce: Number(e.target.value) })} />
                  </div>
                  <div>
                    <Label className="text-xs">Mat (40)</Label>
                    <Input type="number" step="0.25" min="0" max="40" value={form.tytMatematik} onChange={(e) => setForm({ ...form, tytMatematik: Number(e.target.value) })} />
                  </div>
                  <div>
                    <Label className="text-xs">Sosyal (20)</Label>
                    <Input type="number" step="0.25" min="0" max="20" value={form.tytSosyal} onChange={(e) => setForm({ ...form, tytSosyal: Number(e.target.value) })} />
                  </div>
                  <div>
                    <Label className="text-xs">Fen (20)</Label>
                    <Input type="number" step="0.25" min="0" max="20" value={form.tytFen} onChange={(e) => setForm({ ...form, tytFen: Number(e.target.value) })} />
                  </div>
                </div>
                <div className="mt-2 text-xs text-slate-500">Toplam TYT: <strong className="text-blue-600">{tytNet.toFixed(2)}</strong></div>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-bold text-purple-600">AYT (SAY) Netleri</h4>
                <div className="grid grid-cols-4 gap-2">
                  <div>
                    <Label className="text-xs">Mat (40)</Label>
                    <Input type="number" step="0.25" min="0" max="40" value={form.aytMatematik} onChange={(e) => setForm({ ...form, aytMatematik: Number(e.target.value) })} />
                  </div>
                  <div>
                    <Label className="text-xs">Fizik (14)</Label>
                    <Input type="number" step="0.25" min="0" max="14" value={form.aytFizik} onChange={(e) => setForm({ ...form, aytFizik: Number(e.target.value) })} />
                  </div>
                  <div>
                    <Label className="text-xs">Kimya (13)</Label>
                    <Input type="number" step="0.25" min="0" max="13" value={form.aytKimya} onChange={(e) => setForm({ ...form, aytKimya: Number(e.target.value) })} />
                  </div>
                  <div>
                    <Label className="text-xs">Biyoloji (13)</Label>
                    <Input type="number" step="0.25" min="0" max="13" value={form.aytBiyoloji} onChange={(e) => setForm({ ...form, aytBiyoloji: Number(e.target.value) })} />
                  </div>
                </div>
                <div className="mt-2 text-xs text-slate-500">Toplam AYT: <strong className="text-purple-600">{aytNet.toFixed(2)}</strong></div>
              </div>

              <Card variant="gradient" className="p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Tahmini SAY Puanı</span>
                  <span className="text-2xl font-bold text-gradient">{estimatedScore.toFixed(2)}</span>
                </div>
              </Card>

              <div>
                <Label>Notlar</Label>
                <Textarea rows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Zorlandığın konular, ipuçları..." />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={onClose}>İptal</Button>
              <Button variant="primary" onClick={submit}>
                <Plus className="h-4 w-4" /> Kaydet
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
