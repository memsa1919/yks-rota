import type { ScheduleItem, SubjectCode } from "../types";

// 12 Haftalık Yaz Kampı Programı (20 Haziran - 12 Eylül 2026)
// SAY alanı için optimize edilmiş
// Her hafta Pazartesi başlangıç

export interface CampWeek {
  weekNumber: number;
  startDate: string; // YYYY-MM-DD
  endDate: string;
  title: string;
  theme: string;
  focus: string[];
  weeklyGoal: string;
  dailySchedule: DaySchedule[];
}

export interface DaySchedule {
  day: number; // 0=Pzt, 1=Sal, ...
  dayName: string;
  sessions: SessionDef[];
  dailyGoal: string;
  totalMinutes: number;
}

export interface SessionDef {
  startTime: string; // HH:mm
  endTime: string;
  subject: SubjectCode | "serbest" | "deneme" | "mola";
  type: "study" | "review" | "exam" | "break" | "video";
  note: string;
}

const STANDARD_DAY: SessionDef[] = [
  { startTime: "09:00", endTime: "10:30", subject: "tyt-matematik", type: "study", note: "Konu anlatımı" },
  { startTime: "10:45", endTime: "12:15", subject: "tyt-matematik", type: "study", note: "Soru çözümü (40 soru)" },
  { startTime: "12:15", endTime: "13:30", subject: "mola", type: "break", note: "Öğle molası" },
  { startTime: "13:30", endTime: "15:00", subject: "ayt-fizik", type: "study", note: "Konu anlatımı" },
  { startTime: "15:15", endTime: "16:45", subject: "ayt-fizik", type: "study", note: "Soru çözümü (30 soru)" },
  { startTime: "17:00", endTime: "18:00", subject: "turkce", type: "study", note: "Paragraf + dil bilgisi" },
  { startTime: "19:30", endTime: "21:00", subject: "serbest", type: "review", note: "Günlük tekrar + eksik konu" },
];

const STANDARD_DAY_WEEK2: SessionDef[] = [
  { startTime: "09:00", endTime: "10:30", subject: "tyt-geometri", type: "study", note: "Konu anlatımı" },
  { startTime: "10:45", endTime: "12:15", subject: "tyt-geometri", type: "study", note: "Soru çözümü (40 soru)" },
  { startTime: "12:15", endTime: "13:30", subject: "mola", type: "break", note: "Öğle molası" },
  { startTime: "13:30", endTime: "15:00", subject: "ayt-kimya", type: "study", note: "Konu anlatımı" },
  { startTime: "15:15", endTime: "16:45", subject: "ayt-kimya", type: "study", note: "Soru çözümü (30 soru)" },
  { startTime: "17:00", endTime: "18:00", subject: "ayt-biyoloji", type: "study", note: "Konu + soru" },
  { startTime: "19:30", endTime: "21:00", subject: "serbest", type: "review", note: "Günlük tekrar" },
];

const REVIEW_DAY: SessionDef[] = [
  { startTime: "09:00", endTime: "11:00", subject: "tyt-matematik", type: "review", note: "Haftalık tekrar" },
  { startTime: "11:15", endTime: "13:00", subject: "ayt-fizik", type: "review", note: "Haftalık tekrar" },
  { startTime: "13:00", endTime: "14:30", subject: "mola", type: "break", note: "Öğle molası" },
  { startTime: "14:30", endTime: "16:30", subject: "deneme", type: "exam", note: "TYT denemesi (Haftalık)" },
  { startTime: "16:45", endTime: "18:00", subject: "deneme", type: "review", note: "Deneme analizi" },
  { startTime: "19:30", endTime: "21:00", subject: "serbest", type: "review", note: "Zayıf konular" },
];

const STANDARD_DAY_AYT: SessionDef[] = [
  { startTime: "09:00", endTime: "10:30", subject: "ayt-matematik", type: "study", note: "Konu anlatımı" },
  { startTime: "10:45", endTime: "12:15", subject: "ayt-matematik", type: "study", note: "Soru çözümü (40 soru)" },
  { startTime: "12:15", endTime: "13:30", subject: "mola", type: "break", note: "Öğle molası" },
  { startTime: "13:30", endTime: "15:00", subject: "ayt-geometri", type: "study", note: "Konu anlatımı" },
  { startTime: "15:15", endTime: "16:45", subject: "ayt-geometri", type: "study", note: "Soru çözümü (30 soru)" },
  { startTime: "17:00", endTime: "18:00", subject: "turkce", type: "study", note: "Paragraf + dil bilgisi" },
  { startTime: "19:30", endTime: "21:00", subject: "serbest", type: "review", note: "Günlük tekrar + eksik konu" },
];

const REST_DAY: SessionDef[] = [
  { startTime: "10:00", endTime: "11:30", subject: "serbest", type: "review", note: "Hafif tekrar (opsiyonel)" },
  { startTime: "16:00", endTime: "17:00", subject: "serbest", type: "review", note: "Yarın hazırlık" },
];

const dayNames = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];

function buildWeek(
  weekNumber: number,
  startDate: string,
  endDate: string,
  title: string,
  theme: string,
  focus: string[],
  weeklyGoal: string,
  pattern: "standard" | "week2" | "ayt" | "review" | "rest" = "standard"
): CampWeek {
  const dailySchedule: DaySchedule[] = [];
  const patterns: DaySchedule[] = [];

  // Pazartesi-Cuma: Standart gün
  for (let d = 0; d < 5; d++) {
    const sessions =
      pattern === "week2" ? STANDARD_DAY_WEEK2 :
      pattern === "ayt" ? STANDARD_DAY_AYT :
      pattern === "standard" ? STANDARD_DAY : [];
    const dailyGoal =
      pattern === "week2" ? "Fen ağırlıklı çalışma" :
      pattern === "ayt" ? "AYT Mat + AYT Geo ağırlıklı" :
      "Mat-Fiz ağırlıklı";
    patterns.push({
      day: d,
      dayName: dayNames[d],
      sessions,
      dailyGoal,
      totalMinutes: sessions.reduce((sum, s) => {
        const [sh, sm] = s.startTime.split(":").map(Number);
        const [eh, em] = s.endTime.split(":").map(Number);
        return sum + (eh * 60 + em - sh * 60 - sm);
      }, 0),
    });
  }

  // Cumartesi: Review
  patterns.push({
    day: 5,
    dayName: dayNames[5],
    sessions: pattern === "rest" ? REST_DAY : REVIEW_DAY,
    dailyGoal: pattern === "rest" ? "Dinlenme" : "Haftalık tekrar + deneme",
    totalMinutes: pattern === "rest" ? 150 : 480,
  });

  // Pazar: Tam dinlenme
  patterns.push({
    day: 6,
    dayName: dayNames[6],
    sessions: [],
    dailyGoal: "Tam dinlenme - spor, sosyal aktivite",
    totalMinutes: 0,
  });

  return {
    weekNumber,
    startDate,
    endDate,
    title,
    theme,
    focus,
    weeklyGoal,
    dailySchedule: patterns,
  };
}

export const SUMMER_CAMP: CampWeek[] = [
  buildWeek(
    1,
    "2026-06-20",
    "2026-06-26",
    "Temel Mat - Sayılar",
    "TYT Matematik temelleri",
    ["Temel Kavramlar", "Sayı Basamakları", "Bölme-Bölünebilme", "EBOB-EKOK", "Rasyonel Sayılar"],
    "TYT Matematik 1. üniteyi tamamlamak. Günde 60-80 soru çözmek.",
    "standard"
  ),
  buildWeek(
    2,
    "2026-06-27",
    "2026-07-03",
    "Mat Devam + Geometri Başlangıç",
    "TYT Matematik + TYT Geometri",
    ["Üslü Sayılar", "Köklü Sayılar", "Çarpanlara Ayırma", "Doğruda Açılar", "Üçgende Açılar"],
    "TYT Mat 2-3. ünite + Geo 1-2. ünite. 80+ soru/gün.",
    "standard"
  ),
  buildWeek(
    3,
    "2026-07-04",
    "2026-07-10",
    "TYT Türkçe Ağırlık",
    "Paragraf + Dil Bilgisi",
    ["Paragraf (30 konu)", "Sözcükte Anlam", "Cümlede Anlam", "Ses Bilgisi", "Yazım-Noktalama"],
    "TYT Türkçe tüm paragraf + dil bilgisi konuları. Günde 80 paragraf.",
    "week2"
  ),
  buildWeek(
    4,
    "2026-07-11",
    "2026-07-17",
    "AYT Mat 11 - Başlangıç",
    "AYT Matematik 11. sınıf",
    ["Fonksiyonlar (İleri)", "Trigonometri", "Doğrunun Analitiği", "AYT Geo: Çember-Daire"],
    "AYT Mat + AYT Geo ilk üniteler. Yeni konseptlere alışmak.",
    "ayt"
  ),
  buildWeek(
    5,
    "2026-07-18",
    "2026-07-24",
    "AYT Mat 11 - Devam",
    "AYT Matematik 11-12",
    ["Trigonometrik Denklemler", "Logaritma", "Diziler", "AYT Geo: Dönüşüm Geometrisi"],
    "AYT Mat 5-8. ünite + AYT Geo. Konu + soru çözümü.",
    "ayt"
  ),
  buildWeek(
    6,
    "2026-07-25",
    "2026-07-31",
    "AYT Fizik 11",
    "Fizik 11. sınıf",
    ["Vektörler", "Bağıl Hareket", "Newton Yasaları", "İş-Güç-Enerji", "İtme-Momentum"],
    "AYT Fizik ilk 5 ünite. Formül + soru çözümü dengeli.",
    "week2"
  ),
  buildWeek(
    7,
    "2026-08-01",
    "2026-08-07",
    "AYT Fizik 11-12",
    "Fizik devam",
    ["Tork-Denge", "Çembersel Hareket", "Basit Harmonik Hareket", "Atom Fiziği", "Modern Fizik"],
    "AYT Fizik 6-10. ünite. Örnek sorular üzerinden pratik.",
    "week2"
  ),
  buildWeek(
    8,
    "2026-08-08",
    "2026-08-14",
    "AYT Kimya 11",
    "Kimya 11. sınıf",
    ["Modern Atom Teorisi", "Periyodik Sistem", "Kimyasal Türler Arası Etkileşim", "Maddenin Halleri", "Mol Kavramı"],
    "AYT Kimya ilk 5 ünite. Konu + mol hesaplamaları.",
    "week2"
  ),
  buildWeek(
    9,
    "2026-08-15",
    "2026-08-21",
    "AYT Kimya + Biyoloji",
    "Kimya-Biyoloji karışık",
    ["Kimyasal Tepkimeler", "Asit-Baz-Tuz", "Hücre", "Mitoz-Mayoz", "Kalıtım"],
    "AYT Kimya + Biyoloji paralel ilerleme.",
    "week2"
  ),
  buildWeek(
    10,
    "2026-08-22",
    "2026-08-28",
    "AYT Biyoloji Ağırlık",
    "Biyoloji 11-12",
    ["Sinir Sistemi", "Endokrin", "Dolaşım-Solunum", "Sindirim", "Boşaltım", "Üreme"],
    "AYT Biyoloji sistemler. Şema çizerek öğrenme.",
    "week2"
  ),
  buildWeek(
    11,
    "2026-08-29",
    "2026-09-04",
    "TYT Genel Tekrar",
    "TYT konularını pekiştirme",
    ["TYT Mat tüm konular", "TYT Türkçe eksikler", "TYT Fen tekrar", "TYT Sosyal"],
    "TYT eksik konuları kapatma. Haftalık 2 TYT denemesi.",
    "standard"
  ),
  buildWeek(
    12,
    "2026-09-05",
    "2026-09-11",
    "Final: TYT + AYT Deneme Haftası",
    "Yaz finali",
    ["3 TYT denemesi", "2 AYT denemesi", "Tüm eksik konular", "YKS hazırlık planı"],
    "Hafta sonu YKS stratejisi. 12. sınıf planlaması.",
    "review"
  ),
];

// Tüm kampı ScheduleItem[] formatına dönüştür
export function campToSchedule(camp: CampWeek[] = SUMMER_CAMP): ScheduleItem[] {
  const items: ScheduleItem[] = [];
  for (const week of camp) {
    for (const day of week.dailySchedule) {
      const date = new Date(week.startDate);
      date.setDate(date.getDate() + day.day);
      const dateStr = date.toISOString().slice(0, 10);
      for (const session of day.sessions) {
        if (session.subject === "mola" || session.subject === "serbest") continue;
        items.push({
          id: `${dateStr}-${session.startTime}-${session.subject}`,
          date: dateStr,
          startTime: session.startTime,
          endTime: session.endTime,
          subject: session.subject as SubjectCode,
          topicIds: [],
          type: session.type,
          note: `${week.title} - ${session.note}`,
          completed: false,
        });
      }
    }
  }
  return items;
}
