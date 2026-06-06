"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Calendar,
  BookOpen,
  Timer,
  FileText,
  BarChart3,
  Trophy,
  Users,
  Settings,
  GraduationCap,
  Flame,
  Star,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { ThemeToggle } from "./theme-toggle";

const NAV_ITEMS = [
  { href: "/", label: "Ana Sayfa", icon: Home, color: "from-blue-500 to-indigo-500" },
  { href: "/program", label: "Çalışma Programı", icon: Calendar, color: "from-purple-500 to-pink-500" },
  { href: "/konular", label: "Konu Takibi", icon: BookOpen, color: "from-emerald-500 to-green-500" },
  { href: "/pomodoro", label: "Pomodoro", icon: Timer, color: "from-red-500 to-orange-500" },
  { href: "/denemeler", label: "Deneme Analizi", icon: FileText, color: "from-amber-500 to-yellow-500" },
  { href: "/istatistik", label: "İstatistikler", icon: BarChart3, color: "from-cyan-500 to-blue-500" },
  { href: "/rozetler", label: "Rozetler", icon: Trophy, color: "from-yellow-500 to-orange-500" },
  { href: "/veli", label: "Veli Paneli", icon: Users, color: "from-pink-500 to-rose-500" },
  { href: "/ayarlar", label: "Ayarlar", icon: Settings, color: "from-slate-500 to-slate-600" },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { streak, xp, level, settings } = useStore();
  const xpInLevel = xp % 100;

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-dvh w-72 flex-col border-r border-slate-200/60 bg-white/80 backdrop-blur-xl transition-transform dark:border-slate-800/60 dark:bg-slate-950/80",
          "md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between border-b border-slate-200/60 p-5 dark:border-slate-800/60">
          <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 shadow-lg shadow-blue-500/30">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="text-lg font-bold leading-none text-gradient font-display">YKS Rota</div>
              <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">2026 SAY Hazırlık</div>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden"
            aria-label="Kapat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Level + Streak */}
        <div className="border-b border-slate-200/60 p-4 dark:border-slate-800/60">
          <div className="rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 p-3 dark:from-blue-950/50 dark:to-indigo-950/50">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-blue-700 dark:text-blue-300">
                <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-500" />
                Seviye {level}
              </div>
              <div className="flex items-center gap-1 font-semibold text-orange-600 dark:text-orange-400">
                <Flame className="h-3.5 w-3.5" />
                {streak.current} gün
              </div>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white dark:bg-slate-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${xpInLevel}%` }}
                transition={{ duration: 0.8 }}
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"
              />
            </div>
            <div className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
              {xpInLevel}/100 XP
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-3">
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                    active
                      ? "bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-900"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100"
                  )}
                >
                  {active && (
                    <motion.div
                      layoutId="active-nav"
                      className={cn("absolute inset-0 -z-10 rounded-xl bg-gradient-to-r opacity-100", item.color)}
                      style={{ filter: "brightness(0.9)" }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <div
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-lg",
                      active ? "bg-white/20" : `bg-gradient-to-br ${item.color} text-white shadow-sm`
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="flex-1">{item.label}</span>
                  {active && <Sparkles className="h-3.5 w-3.5 opacity-80" />}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-200/60 p-3 dark:border-slate-800/60">
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">Tema</span>
            <ThemeToggle />
          </div>
          <div className="rounded-lg bg-slate-50 p-2.5 text-center text-[10px] text-slate-500 dark:bg-slate-900 dark:text-slate-400">
            <Sparkles className="mx-auto mb-1 h-3.5 w-3.5 text-purple-500" />
            YKS 2026: 20-21 Haziran
          </div>
        </div>
      </aside>
    </>
  );
}
