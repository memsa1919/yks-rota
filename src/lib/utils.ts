import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow, differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds, startOfWeek, endOfWeek, isWithinInterval } from "date-fns";
import { tr } from "date-fns/locale";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function fmtDate(date: string | Date, pattern = "dd MMMM yyyy"): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return format(d, pattern, { locale: tr });
}

export function fmtShortDate(date: string | Date): string {
  return fmtDate(date, "d MMM");
}

export function fmtTime(date: string | Date): string {
  return fmtDate(date, "HH:mm");
}

export function timeAgo(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return formatDistanceToNow(d, { addSuffix: true, locale: tr });
}

export function daysUntil(target: string | Date): number {
  const t = typeof target === "string" ? new Date(target) : target;
  return differenceInDays(t, new Date());
}

export function countdown(target: string | Date) {
  const t = typeof target === "string" ? new Date(target) : target;
  const now = new Date();
  return {
    days: differenceInDays(t, now),
    hours: differenceInHours(t, now) % 24,
    minutes: differenceInMinutes(t, now) % 60,
    seconds: differenceInSeconds(t, now) % 60,
  };
}

export function weekRange(date: Date = new Date()): { start: Date; end: Date } {
  return { start: startOfWeek(date, { weekStartsOn: 1 }), end: endOfWeek(date, { weekStartsOn: 1 }) };
}

export function isThisWeek(date: string | Date): boolean {
  const d = typeof date === "string" ? new Date(date) : date;
  const { start, end } = weekRange();
  return isWithinInterval(d, { start, end });
}

export function isToday(date: string | Date): boolean {
  const d = typeof date === "string" ? new Date(date) : date;
  const today = new Date();
  return d.toDateString() === today.toDateString();
}

export function percent(value: number, total: number): number {
  if (total === 0) return 0;
  return Math.min(100, Math.max(0, Math.round((value / total) * 100)));
}

export function durationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} dk`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h} sa` : `${h} sa ${m} dk`;
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function pluralize(n: number, singular: string, plural?: string): string {
  return n === 1 ? singular : plural || `${singular}ler`;
}

export const EXAM_DATE = "2026-06-20T10:15:00";
export const CAMP_START = "2026-06-20";
export const CAMP_END = "2026-09-12";
