"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, X, Sparkles, Target, BookOpen, Calendar, Trophy } from "lucide-react";
import { useStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { CAMP_START } from "@/lib/utils";

export function OnboardingModal() {
  const { settings, updateSettings, completeOnboarding, loadSummerCamp } = useStore();
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState({
    name: settings.name,
    field: settings.field,
    targetScore: settings.targetScore,
    targetUniversity: settings.targetUniversity,
    targetDepartment: settings.targetDepartment,
    parentPin: settings.parentPin,
  });

  React.useEffect(() => {
    if (!settings.onboarded) {
      setOpen(true);
    }
  }, [settings.onboarded]);

  const next = () => setStep((s) => Math.min(s + 1, 3));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const finish = () => {
    updateSettings(form);
    completeOnboarding();
    setOpen(false);
  };

  const finishWithCamp = () => {
    updateSettings(form);
    loadSummerCamp();
    completeOnboarding();
    setOpen(false);
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="w-full max-w-lg"
        >
          <Card variant="elevated" className="overflow-hidden">
            <div className="gradient-blue-purple p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                    <GraduationCap className="h-7 w-7" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold font-display">Hoş Geldin!</h2>
                    <p className="text-sm text-white/80">YKS Rota'ya hazırsın</p>
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="rounded-lg p-1 hover:bg-white/20">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Progress */}
              <div className="mt-4 flex gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      i <= step ? "bg-white" : "bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </div>

            <CardContent className="p-6">
              {step === 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="text-center">
                    <Sparkles className="mx-auto h-10 w-10 text-yellow-500" />
                    <h3 className="mt-3 text-lg font-bold">Sana nasıl hitap edelim?</h3>
                    <p className="mt-1 text-sm text-slate-500">İsmini öğrenebilir miyiz?</p>
                  </div>
                  <div>
                    <Label htmlFor="name">Adın</Label>
                    <Input
                      id="name"
                      placeholder="Örn: Ahmet"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      autoFocus
                    />
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="text-center">
                    <Target className="mx-auto h-10 w-10 text-blue-500" />
                    <h3 className="mt-3 text-lg font-bold">Hedeflerin ne?</h3>
                    <p className="mt-1 text-sm text-slate-500">Hedef puan ve üniversiten</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Alan</Label>
                      <Select
                        value={form.field}
                        onChange={(e) => setForm({ ...form, field: e.target.value as any })}
                      >
                        <option value="SAY">SAY (Sayısal)</option>
                        <option value="EA">EA (Eşit Ağırlık)</option>
                        <option value="SOZ">SÖZ (Sözel)</option>
                        <option value="DIL">DİL (Yabancı Dil)</option>
                      </Select>
                    </div>
                    <div>
                      <Label>Hedef Puan</Label>
                      <Input
                        type="number"
                        value={form.targetScore}
                        onChange={(e) => setForm({ ...form, targetScore: Number(e.target.value) })}
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Hedef Üniversite (opsiyonel)</Label>
                    <Input
                      placeholder="Örn: İTÜ, Boğaziçi, Hacettepe Tıp"
                      value={form.targetUniversity}
                      onChange={(e) => setForm({ ...form, targetUniversity: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Hedef Bölüm (opsiyonel)</Label>
                    <Input
                      placeholder="Örn: Tıp, Bilgisayar Mühendisliği"
                      value={form.targetDepartment}
                      onChange={(e) => setForm({ ...form, targetDepartment: e.target.value })}
                    />
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="text-center">
                    <Calendar className="mx-auto h-10 w-10 text-emerald-500" />
                    <h3 className="mt-3 text-lg font-bold">Veli Paneli</h3>
                    <p className="mt-1 text-sm text-slate-500">Ailen ilerlemeni takip edebilsin</p>
                  </div>
                  <div>
                    <Label>4 Haneli PIN Belirle</Label>
                    <Input
                      type="password"
                      maxLength={4}
                      value={form.parentPin}
                      onChange={(e) => setForm({ ...form, parentPin: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                      placeholder="****"
                      className="text-center text-2xl tracking-widest"
                    />
                    <p className="mt-2 text-xs text-slate-500">
                      Veli paneli için gerekli. Veli bu PIN'i girerek senin ilerlemeni görebilir.
                    </p>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4 text-center"
                >
                  <Trophy className="mx-auto h-12 w-12 text-yellow-500" />
                  <h3 className="text-lg font-bold">Hazırsın! 🎉</h3>
                  <p className="text-sm text-slate-500">
                    12 haftalık yaz kampını hemen yükleyebilir veya kendi programını oluşturabilirsin.
                  </p>
                  <div className="grid gap-2">
                    <Button variant="primary" onClick={finishWithCamp} className="w-full">
                      <Sparkles className="h-4 w-4" />
                      12 Haftalık Yaz Kampını Yükle
                    </Button>
                    <Button variant="outline" onClick={finish} className="w-full">
                      <BookOpen className="h-4 w-4" />
                      Boş Başla
                    </Button>
                  </div>
                </motion.div>
              )}

              {step < 3 && (
                <div className="mt-6 flex items-center justify-between">
                  {step > 0 ? (
                    <Button variant="ghost" onClick={back}>
                      Geri
                    </Button>
                  ) : (
                    <span />
                  )}
                  <Button variant="primary" onClick={next} disabled={step === 0 && !form.name}>
                    İleri
                    <Sparkles className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
