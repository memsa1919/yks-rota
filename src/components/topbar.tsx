"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Bell, Target, Flame } from "lucide-react";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { daysUntil } from "@/lib/utils";

interface TopbarProps {
  onMenuClick: () => void;
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const { streak, settings, messages } = useStore();
  const daysToExam = daysUntil(settings.examDate);
  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/60 bg-white/70 backdrop-blur-xl dark:border-slate-800/60 dark:bg-slate-950/70">
      <div className="flex h-16 items-center gap-3 px-4 md:px-6">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden"
          aria-label="Menü"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex-1" />

        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-blue-500/10 to-indigo-500/10 px-3 py-1.5 text-sm sm:flex"
        >
          <Target className="h-4 w-4 text-blue-500" />
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {daysToExam > 0 ? `${daysToExam} gün kaldı` : "Sınav zamanı!"}
          </span>
        </motion.div>

        <div className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500/10 to-red-500/10 px-3 py-1.5 text-sm sm:flex">
          <Flame className="h-4 w-4 text-orange-500" />
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {streak.current} gün
          </span>
        </div>

        <Link
          href="/ayarlar"
          className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white shadow-md"
        >
          {settings.name ? settings.name.charAt(0).toUpperCase() : "Y"}
        </Link>
      </div>
    </header>
  );
}
