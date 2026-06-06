import type { Subject, Topic, SubjectCode } from "../types";

// 2026 MEB YKS Müfredatı - TYT + AYT (SAY)
// Kaynak: https://ttkb.meb.gov.tr - 2026 YKS Konu ve Kazanımlar

export const SUBJECTS: Record<string, Subject> = {
  turkce: {
    code: "turkce",
    name: "Türkçe",
    exam: "TYT",
    color: "#ef4444",
    icon: "BookOpen",
    totalTopics: 0,
    questionCount: 40,
  },
  matematik: {
    code: "matematik",
    name: "Temel Matematik",
    exam: "TYT",
    color: "#3b82f6",
    icon: "Calculator",
    totalTopics: 0,
    questionCount: 40,
  },
  geometri: {
    code: "geometri",
    name: "Geometri",
    exam: "TYT",
    color: "#06b6d4",
    icon: "Triangle",
    totalTopics: 0,
    questionCount: 0, // TYT matematik içinde
  },
  tarih: {
    code: "tarih",
    name: "Tarih",
    exam: "TYT",
    color: "#f59e0b",
    icon: "Clock",
    totalTopics: 0,
    questionCount: 5,
  },
  cografya: {
    code: "cografya",
    name: "Coğrafya",
    exam: "TYT",
    color: "#10b981",
    icon: "Globe",
    totalTopics: 0,
    questionCount: 5,
  },
  felsefe: {
    code: "felsefe",
    name: "Felsefe",
    exam: "TYT",
    color: "#8b5cf6",
    icon: "Lightbulb",
    totalTopics: 0,
    questionCount: 5,
  },
  din: {
    code: "din",
    name: "Din Kültürü",
    exam: "TYT",
    color: "#a855f7",
    icon: "BookHeart",
    totalTopics: 0,
    questionCount: 5,
  },
  fizik: {
    code: "fizik",
    name: "Fizik",
    exam: "AYT",
    color: "#0ea5e9",
    icon: "Atom",
    totalTopics: 0,
    questionCount: 14,
  },
  kimya: {
    code: "kimya",
    name: "Kimya",
    exam: "AYT",
    color: "#eab308",
    icon: "FlaskConical",
    totalTopics: 0,
    questionCount: 13,
  },
  biyoloji: {
    code: "biyoloji",
    name: "Biyoloji",
    exam: "AYT",
    color: "#22c55e",
    icon: "Leaf",
    totalTopics: 0,
    questionCount: 13,
  },
};

// TYT Türkçe Konuları (40 Soru)
const TYT_TURKCE = [
  "Sözcükte Anlam",
  "Cümlede Anlam",
  "Paragrafta Anlam",
  "Paragrafta Yapı",
  "Paragrafta Konu-Ana Düşünce",
  "Paragrafta Yardımcı Düşünce",
  "Paragrafta Anlatım Teknikleri",
  "Paragrafta Düşünceyi Geliştirme Yolları",
  "Paragrafta Yapı (Giriş-Gelişme-Sonuç)",
  "Paragrafta Bütünlük Oluşturma",
  "Ses Bilgisi",
  "Yazım Kuralları",
  "Noktalama İşaretleri",
  "Sözcükte Yapı (Ekler, Kökler)",
  "Sözcük Türleri (İsim, Sıfat, Zamir, Edat, Bağlaç)",
  "Sözcük Türleri (Zarf, Ünlem, Fiil)",
  "Fiiller (Kip ve Kişi)",
  "Fiil Çatısı",
  "Cümlenin Ögeleri",
  "Cümle Türleri (Yüklem, Özne, Nesne, Dolaylı Tümleç)",
  "Cümle Türleri (Yapısına ve Yüklemin Yerine Göre)",
  "Anlatım Bozukluğu (Anlamsal)",
  "Anlatım Bozukluğu (Yapısal)",
];

// TYT Matematik Konuları (40 Soru)
const TYT_MAT = [
  "Temel Kavramlar",
  "Sayı Basamakları",
  "Bölme - Bölünebilme",
  "EBOB - EKOK",
  "Rasyonel Sayılar",
  "Basit Eşitsizlikler",
  "Mutlak Değer",
  "Üslü Sayılar",
  "Köklü Sayılar",
  "Çarpanlara Ayırma",
  "Oran - Orantı",
  "Denklem Çözme",
  "Problemler (Sayı Problemleri)",
  "Problemler (Kesir Problemleri)",
  "Problemler (Yaş Problemleri)",
  "Problemler (İşçi-Havuz Problemleri)",
  "Problemler (Hareket Problemleri)",
  "Problemler (Yüzde-Kâr-Zarar Problemleri)",
  "Problemler (Karışım Problemleri)",
  "Kümeler",
  "Fonksiyonlar",
  "Polinomlar",
  "2. Dereceden Denklemler",
  "Permütasyon",
  "Kombinasyon",
  "Olasılık",
  "Veri - İstatistik",
];

// TYT Geometri Konuları (Matematik içinde)
const TYT_GEO = [
  "Doğruda Açılar",
  "Üçgende Açılar",
  "Özel Üçgenler (Dik-İkiz-Eşkenar)",
  "Dik Üçgende Trigonometri",
  "İkizkenar ve Eşkenar Üçgen",
  "Üçgende Alan",
  "Üçgende Benzerlik",
  "Açıortay ve Kenarortay",
  "Çokgenler",
  "Dörtgen ve Özellikleri",
  "Dörtgenlerde Alan ve Çevre",
  "Çember ve Daire",
  "Analitik Geometri (Doğrunun Analitiği)",
  "Katı Cisimler",
];

// TYT Tarih (5 Soru)
const TYT_TARIH = [
  "Tarih Bilimi ve İlk Çağ Uygarlıkları",
  "İlk Türk Devletleri (Asya Hun, Avrupa Hun, Göktürk)",
  "İslam Tarihi ve Medeniyeti",
  "Anadolu Selçuklu Devleti",
  "Beylikten Devlete (Osmanlı Kuruluş)",
  "Dünya Gücü Osmanlı (Yükselme)",
  "Arayış Yılları (17.yy)",
  "Avrupa ve Osmanlı (18.yy)",
  "En Uzun Yüzyıl (19.yy)",
  "20. Yüzyıl Başında Osmanlı",
  "I. Dünya Savaşı",
  "Mondros ve İşgaller",
  "Kuva-yı Milliye ve TBMM",
  "Kurtuluş Savaşı Cepheleri",
  "Lozan ve Sonrası",
  "Atatürk İlke ve İnkılapları",
  "Atatürk Dönemi Dış Politika",
  "II. Dünya Savaşı ve Sonrası",
  "Soğuk Savaş Dönemi",
  "Yumuşama Dönemi ve Sonrası",
  "Küreselleşen Dünya",
];

// TYT Coğrafya (5 Soru)
const TYT_COG = [
  "Doğa ve İnsan",
  "Dünyanın Şekli ve Hareketleri",
  "Coğrafi Konum",
  "Harita Bilgisi",
  "Atmosfer ve Sıcaklık",
  "İklim Elemanları",
  "Türkiye'nin İklimi",
  "Yer Şekilleri",
  "İç Kuvvetler",
  "Dış Kuvvetler",
  "Türkiye'nin Yer Şekilleri",
  "Nüfus",
  "Türkiye'nin Nüfusu",
  "Göç",
  "Yerleşme",
  "Ekonomik Faaliyetler",
  "Türkiye Tarım-Hayvancılık",
  "Türkiye Sanayi-Turizm",
  "Türkiye Ulaşım-Ticaret",
  "Bölgesel Kalkınma",
  "Çevre ve Toplum",
  "Doğal Afetler",
];

// TYT Felsefe (5 Soru)
const TYT_FEL = [
  "Felsefenin Konusu",
  "Bilgi Felsefesi",
  "Bilim Felsefesi",
  "Varlık Felsefesi",
  "Ahlak Felsefesi",
  "Sanat Felsefesi",
  "Din Felsefesi",
  "Siyaset Felsefesi",
  "MÖ 6.yy - MS 2.yy Felsefe",
  "MS 2.yy - 15.yy Felsefe",
  "15.yy - 17.yy Felsefe",
  "18.yy - 19.yy Felsefe",
  "20.yy Felsefe",
  "Psikoloji (Temel)",
  "Sosyoloji (Temel)",
  "Mantık (Temel)",
];

// TYT Din Kültürü (5 Soru)
const TYT_DIN = [
  "İnanç",
  "İbadet",
  "Hz. Muhammed",
  "Vahiy ve Akıl",
  "Ahlak ve Değerler",
  "Din ve Hayat",
  "Din ve Kültür",
  "İslam Düşüncesinde Yorumlar",
  "Güncel Dini Meseleler",
  "Dinler ve Mezhepler",
];

// AYT Matematik (40 Soru - 11-12. sınıf)
const AYT_MAT = [
  "Fonksiyonlar (İleri Düzey)",
  "Polinomlar (İleri)",
  "2. Dereceden Denklemler (İleri)",
  "Trigonometri",
  "Trigonometrik Denklemler",
  "Logaritma",
  "Diziler",
  "Limit ve Süreklilik",
  "Türev Alma Kuralları",
  "Türevin Uygulamaları",
  "İntegral",
  "İntegralin Uygulamaları",
  "Permütasyon-Kombinasyon-Olasılık (İleri)",
  "Veri-İstatistik (İleri)",
];

// AYT Fizik (14 Soru)
const AYT_FIZ = [
  "Vektörler",
  "Bağıl Hareket",
  "Newton'un Hareket Yasaları",
  "Bir Boyutta Hareket",
  "İki Boyutta Hareket",
  "Enerji ve Hareket",
  "İtme ve Çizgisel Momentum",
  "Tork ve Denge",
  "Basit Makineler",
  "Düzgün Çembersel Hareket",
  "Basit Harmonik Hareket",
  "Dalga Mekaniği",
  "Atom Fiziğine Giriş",
  "Modern Fizik",
  "Elektrostatik",
  "Elektrik Akımı ve Devreler",
  "Manyetizma",
  "Elektromanyetik İndüksiyon",
  "Basınç ve Kaldırma Kuvveti",
  "Termometre ve Isı",
  "Gazlar",
  "Termodinamik",
];

// AYT Kimya (13 Soru)
const AYT_KIM = [
  "Modern Atom Teorisi",
  "Periyodik Sistem",
  "Kimyasal Türler Arası Etkileşim",
  "Maddenin Halleri",
  "Doğa ve Kimya (Su, Hava, Toprak)",
  "Kimyanın Temel Kanunları",
  "Mol Kavramı",
  "Kimyasal Tepkimeler",
  "Kimyasal Hesaplamalar",
  "Karışımlar",
  "Asit-Baz-Tuz",
  "Kimya Her Yerde",
  "Sıvı Çözeltiler",
  "Kimyasal Tepkimelerde Enerji",
  "Tepkime Hızı",
  "Kimyasal Denge",
  "Asit-Baz Dengesi",
  "Çözünürlük Dengesi",
  "Elektrokimya",
  "Karbon Kimyası",
  "Organik Kimya",
  "Hayatımızdaki Kimya",
];

// AYT Biyoloji (13 Soru)
const AYT_BIO = [
  "Canlıların Ortak Özellikleri",
  "Canlıların Temel Bileşenleri",
  "Hücre ve Organeller",
  "Hücre Zarından Madde Geçişi",
  "Canlıların Sınıflandırılması",
  "Mitoz ve Eşeysiz Üreme",
  "Mayoz ve Eşeyli Üreme",
  "Kalıtım",
  "Ekosistem Ekolojisi",
  "Güncel Çevre Sorunları",
  "Sinir Sistemi",
  "Endokrin Sistem",
  "Duyu Organları",
  "Destek ve Hareket Sistemi",
  "Sindirim Sistemi",
  "Dolaşım Sistemi",
  "Solunum Sistemi",
  "Boşaltım Sistemi",
  "Üreme Sistemi",
  "Bağışıklık Sistemi",
  "Bitki Biyolojisi",
  "Fotosentez",
  "Solunum (Bitki)",
];

interface TopicDef {
  name: string;
  unit?: string;
}

function buildTopics(
  subject: keyof typeof SUBJECTS,
  exam: "TYT" | "AYT",
  items: string[] | TopicDef[]
): Topic[] {
  const now = new Date().toISOString();
  return items.map((item, i) => {
    const name = typeof item === "string" ? item : item.name;
    const unit = typeof item === "string" ? "Genel" : item.unit || "Genel";
    return {
      id: `${subject}-${exam}-${i + 1}`,
      subject: subject as SubjectCode,
      exam,
      unit,
      name,
      status: "not_started" as const,
      difficulty: 3 as const,
      estimatedMinutes: 60,
      questionsSolved: 0,
      correctAnswers: 0,
      notes: "",
      createdAt: now,
    };
  });
}

export const TYT_TOPICS: Topic[] = [
  ...buildTopics("turkce", "TYT", TYT_TURKCE),
  ...buildTopics("matematik", "TYT", TYT_MAT),
  ...buildTopics("geometri", "TYT", TYT_GEO),
  ...buildTopics("tarih", "TYT", TYT_TARIH),
  ...buildTopics("cografya", "TYT", TYT_COG),
  ...buildTopics("felsefe", "TYT", TYT_FEL),
  ...buildTopics("din", "TYT", TYT_DIN),
];

export const AYT_TOPICS: Topic[] = [
  ...buildTopics("matematik", "AYT", AYT_MAT),
  ...buildTopics("fizik", "AYT", AYT_FIZ),
  ...buildTopics("kimya", "AYT", AYT_KIM),
  ...buildTopics("biyoloji", "AYT", AYT_BIO),
];

// Subject topic counts güncelle
SUBJECTS.turkce.totalTopics = TYT_TURKCE.length;
SUBJECTS.matematik.totalTopics = TYT_MAT.length;
SUBJECTS.geometri.totalTopics = TYT_GEO.length;
SUBJECTS.tarih.totalTopics = TYT_TARIH.length;
SUBJECTS.cografya.totalTopics = TYT_COG.length;
SUBJECTS.felsefe.totalTopics = TYT_FEL.length;
SUBJECTS.din.totalTopics = TYT_DIN.length;
SUBJECTS.fizik.totalTopics = AYT_FIZ.length;
SUBJECTS.kimya.totalTopics = AYT_KIM.length;
SUBJECTS.biyoloji.totalTopics = AYT_BIO.length;

export const ALL_TOPICS: Topic[] = [...TYT_TOPICS, ...AYT_TOPICS];

// TYT SAY için zorunlu olanlar (SAY alanı için kritik dersler)
export const SAY_CRITICAL_SUBJECTS: string[] = [
  "matematik",
  "geometri",
  "fizik",
  "kimya",
  "biyoloji",
  "turkce",
];

export const SAY_DISTRIBUTION = {
  // Haftalık ders dağılımı yüzdesi (yaz kampı için)
  matematik: 25,
  geometri: 15,
  fizik: 20,
  kimya: 15,
  biyoloji: 10,
  turkce: 10,
  sosyal: 5,
};
