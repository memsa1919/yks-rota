"use client";

import * as React from "react";
import { Settings as SettingsIcon, User, Target, Shield, Clock, Bell, Download, Upload, Trash2, Sun, Moon, Monitor, Sparkles, Save, X as XIcon } from "lucide-react";
import { useStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";

export default function AyarlarPage() {
  const { settings, updateSettings, resetAll, topics, schedule, sessions, exams, achievements, messages, streak, xp, level } = useStore();
  const { theme, setTheme } = useTheme();
  const [pinInput, setPinInput] = React.useState("");
  const [saved, setSaved] = React.useState(false);

  const handleSave = (key: keyof typeof settings, value: any) => {
    updateSettings({ [key]: value });
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const handleExport = () => {
    const data = {
      settings,
      topics,
      schedule,
      sessions,
      exams,
      achievements,
      messages,
      streak,
      xp,
      level,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `yks-rota-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!confirm("Mevcut veriler silinecek ve yedek yüklenecek. Devam edilsin mi?")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        if (data.settings) updateSettings(data.settings);
        alert("Yedek ayarları yüklendi. Sayfa yenileniyor.");
        window.location.reload();
      } catch {
        alert("Geçersiz yedek dosyası.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold font-display md:text-3xl">
            <SettingsIcon className="h-7 w-7 text-slate-500" />
            Ayarlar
          </h1>
          <p className="mt-1 text-sm text-slate-500">Profil, hedef ve uygulama ayarları</p>
        </div>
        {saved && (
          <div className="flex items-center gap-1 rounded-lg bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
            <Save className="h-3.5 w-3.5" />
            Kaydedildi
          </div>
        )}
      </div>

      {/* Profile */}
      <Card>
        <CardContent className="p-5">
          <h3 className="mb-4 flex items-center gap-2 text-base font-bold">
            <User className="h-4 w-4 text-blue-500" />
            Profil
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">İsim</label>
              <Input
                value={settings.name}
                onChange={(e) => updateSettings({ name: e.target.value })}
                placeholder="İsmin"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Target */}
      <Card>
        <CardContent className="p-5">
          <h3 className="mb-4 flex items-center gap-2 text-base font-bold">
            <Target className="h-4 w-4 text-red-500" />
            Hedef
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">Alan</label>
              <select
                value={settings.field}
                onChange={(e) => updateSettings({ field: e.target.value as any })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="SAY">SAY (Sayısal)</option>
                <option value="EA">EA (Eşit Ağırlık)</option>
                <option value="SOZ">SÖZ (Sözel)</option>
                <option value="DIL">DİL</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">Hedef Puan</label>
              <Input
                type="number"
                value={settings.targetScore}
                onChange={(e) => updateSettings({ targetScore: Number(e.target.value) })}
                min={100}
                max={500}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">Hedef Bölüm</label>
              <Input
                value={settings.targetDepartment}
                onChange={(e) => updateSettings({ targetDepartment: e.target.value })}
                placeholder="Örn: Tıp, Bilgisayar Müh."
              />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">Hedef Üniversite</label>
              <Input
                value={settings.targetUniversity}
                onChange={(e) => updateSettings({ targetUniversity: e.target.value })}
                placeholder="Örn: Hacettepe, ODTÜ"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Parent PIN */}
      <Card>
        <CardContent className="p-5">
          <h3 className="mb-4 flex items-center gap-2 text-base font-bold">
            <Shield className="h-4 w-4 text-amber-500" />
            Veli PIN
          </h3>
          <p className="mb-3 text-xs text-slate-500">Veli paneli için 4 haneli PIN. Boş bırakırsan PIN koruması devre dışı kalır.</p>
          <div className="flex gap-2">
            <Input
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
              placeholder="Yeni PIN (4 hane)"
              className="max-w-[200px]"
            />
            <button
              onClick={() => {
                handleSave("parentPin", pinInput);
                setPinInput("");
              }}
              disabled={pinInput.length > 0 && pinInput.length !== 4}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-50 dark:bg-white dark:text-slate-900"
            >
              Kaydet
            </button>
            {settings.parentPin && (
              <button
                onClick={() => handleSave("parentPin", "")}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
              >
                PIN'i Kaldır
              </button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Pomodoro */}
      <Card>
        <CardContent className="p-5">
          <h3 className="mb-4 flex items-center gap-2 text-base font-bold">
            <Clock className="h-4 w-4 text-red-500" />
            Pomodoro
          </h3>
          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">Çalışma (dk)</label>
              <Input
                type="number"
                value={settings.pomodoroWork}
                onChange={(e) => handleSave("pomodoroWork", Number(e.target.value))}
                min={5}
                max={90}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">Kısa Mola (dk)</label>
              <Input
                type="number"
                value={settings.pomodoroShortBreak}
                onChange={(e) => handleSave("pomodoroShortBreak", Number(e.target.value))}
                min={1}
                max={30}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">Uzun Mola (dk)</label>
              <Input
                type="number"
                value={settings.pomodoroLongBreak}
                onChange={(e) => handleSave("pomodoroLongBreak", Number(e.target.value))}
                min={5}
                max={60}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appearance & Sound */}
      <Card>
        <CardContent className="p-5">
          <h3 className="mb-4 flex items-center gap-2 text-base font-bold">
            <Sparkles className="h-4 w-4 text-purple-500" />
            Görünüm & Ses
          </h3>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">Tema</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { v: "light", l: "Açık", icon: Sun },
                  { v: "dark", l: "Koyu", icon: Moon },
                  { v: "system", l: "Sistem", icon: Monitor },
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.v}
                      onClick={() => setTheme(t.v as any)}
                      className={`flex items-center justify-center gap-2 rounded-lg border-2 px-3 py-2 text-sm font-medium transition-all ${
                        theme === t.v
                          ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"
                          : "border-slate-200 text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:text-slate-300"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {t.l}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">Ses Efektleri</div>
                <div className="text-xs text-slate-500">Pomodoro bitiş, rozet kazanma sesleri</div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    import("@/lib/sound").then(({ Sound, unlockAudio }) => {
                      unlockAudio();
                      Sound.success();
                    });
                  }}
                >
                  Test Et
                </Button>
                <button
                  onClick={() => handleSave("soundEnabled", !settings.soundEnabled)}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    settings.soundEnabled ? "bg-blue-500" : "bg-slate-300 dark:bg-slate-700"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      settings.soundEnabled ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">Bildirimler</div>
                <div className="text-xs text-slate-500">Tarayıcı bildirimleri (yaklaşan görevler)</div>
              </div>
              <button
                onClick={() => handleSave("notificationsEnabled", !settings.notificationsEnabled)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  settings.notificationsEnabled ? "bg-blue-500" : "bg-slate-300 dark:bg-slate-700"
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    settings.notificationsEnabled ? "translate-x-5" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data */}
      <Card>
        <CardContent className="p-5">
          <h3 className="mb-4 flex items-center gap-2 text-base font-bold">
            <Download className="h-4 w-4 text-emerald-500" />
            Veri Yönetimi
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            <button
              onClick={handleExport}
              className="flex items-center justify-center gap-2 rounded-lg border-2 border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              <Download className="h-4 w-4" />
              JSON İndir
            </button>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-blue-300 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300">
              <Upload className="h-4 w-4" />
              Yedek Yükle
              <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </label>
            <button
              onClick={() => {
                if (confirm("TÜM veriler silinecek. Bu işlem geri alınamaz. Devam edilsin mi?")) {
                  resetAll();
                  window.location.reload();
                }
              }}
              className="flex items-center justify-center gap-2 rounded-lg border-2 border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300"
            >
              <Trash2 className="h-4 w-4" />
              Sıfırla
            </button>
          </div>
        </CardContent>
      </Card>

      <div className="text-center text-xs text-slate-400">
        YKS Rota v1.0.0 • LocalStorage ile çalışır • Veriler tarayıcından silinirse kaybolur
      </div>
    </div>
  );
}
