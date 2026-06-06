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
    name: "TYT Matematik",
    shortName: "Matematik",
    exam: "TYT",
    color: "#3b82f6",
    icon: "Calculator",
    totalTopics: 0,
    questionCount: 30,
  },
  geometri: {
    code: "geometri",
    name: "TYT Geometri",
    shortName: "Geometri",
    exam: "TYT",
    color: "#06b6d4",
    icon: "Triangle",
    totalTopics: 0,
    questionCount: 10,
  },
  "ayt-matematik": {
    code: "ayt-matematik",
    name: "AYT Matematik",
    shortName: "AYT Mat",
    exam: "AYT",
    color: "#6366f1",
    icon: "Sigma",
    totalTopics: 0,
    questionCount: 30,
  },
  "ayt-geometri": {
    code: "ayt-geometri",
    name: "AYT Geometri",
    shortName: "AYT Geo",
    exam: "AYT",
    color: "#14b8a6",
    icon: "Shapes",
    totalTopics: 0,
    questionCount: 10,
  },
  "tyt-fizik": {
    code: "tyt-fizik",
    name: "TYT Fizik",
    shortName: "Fizik",
    exam: "TYT",
    color: "#0ea5e9",
    icon: "Atom",
    totalTopics: 0,
    questionCount: 7,
  },
  "tyt-kimya": {
    code: "tyt-kimya",
    name: "TYT Kimya",
    shortName: "Kimya",
    exam: "TYT",
    color: "#eab308",
    icon: "FlaskConical",
    totalTopics: 0,
    questionCount: 7,
  },
  "tyt-biyoloji": {
    code: "tyt-biyoloji",
    name: "TYT Biyoloji",
    shortName: "Biyoloji",
    exam: "TYT",
    color: "#22c55e",
    icon: "Leaf",
    totalTopics: 0,
    questionCount: 6,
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
    name: "AYT Fizik",
    shortName: "Fizik",
    exam: "AYT",
    color: "#0ea5e9",
    icon: "Atom",
    totalTopics: 0,
    questionCount: 14,
  },
  kimya: {
    code: "kimya",
    name: "AYT Kimya",
    shortName: "Kimya",
    exam: "AYT",
    color: "#eab308",
    icon: "FlaskConical",
    totalTopics: 0,
    questionCount: 13,
  },
  biyoloji: {
    code: "biyoloji",
    name: "AYT Biyoloji",
    shortName: "Biyoloji",
    exam: "AYT",
    color: "#22c55e",
    icon: "Leaf",
    totalTopics: 0,
    questionCount: 13,
  },
};

// ============== TYT TÜRKÇE (40 Soru) ==============
const TYT_TURKCE: TopicDef[] = [
  { unit: "Sözcükte Anlam", name: "Sözcükte Anlam (Gerçek, Mecaz, Yan, Terim)" },
  { unit: "Sözcükte Anlam", name: "Sözcükte Anlam İlişkileri (Eş, Zıt, Yakın)" },
  { unit: "Sözcükte Anlam", name: "Sözcükte Anlam Olayları (Değişmece, Ad Aktarması)" },
  { unit: "Cümlede Anlam", name: "Cümlede Anlam (Doğrudan, Mecazlı, Deyim)" },
  { unit: "Cümlede Anlam", name: "Cümle Yorumu ve Kavram Çözümlemesi" },
  { unit: "Paragrafta Yapı", name: "Paragrafta Yapı (Giriş-Gelişme-Sonuç)" },
  { unit: "Paragrafta Anlam", name: "Paragrafta Konu ve Ana Düşünce" },
  { unit: "Paragrafta Anlam", name: "Paragrafta Yardımcı Düşünce" },
  { unit: "Paragrafta Anlam", name: "Paragrafta Anlatım Teknikleri" },
  { unit: "Paragrafta Anlam", name: "Paragrafta Düşünceyi Geliştirme Yolları" },
  { unit: "Paragrafta Anlam", name: "Paragrafta Bütünlük Oluşturma" },
  { unit: "Paragrafta Anlam", name: "Paragrafta Anlatım Bozukluğu" },
  { unit: "Ses Bilgisi", name: "Ses Bilgisi (Ünlü, Ünsüz, Hece)" },
  { unit: "Yazım-Noktalama", name: "Yazım Kuralları" },
  { unit: "Yazım-Noktalama", name: "Noktalama İşaretleri" },
  { unit: "Sözcükte Yapı", name: "Sözcükte Yapı (Kökler, Ekler)" },
  { unit: "Sözcük Türleri", name: "İsimler ve Zamirler" },
  { unit: "Sözcük Türleri", name: "Sıfatlar, Zarflar" },
  { unit: "Sözcük Türleri", name: "Edat, Bağlaç, Ünlem" },
  { unit: "Fiiller", name: "Fiiller (Kip ve Kişi Ekleri)" },
  { unit: "Fiiller", name: "Fiil Çatısı (Etken, Edilgen, Dönüşlü, İşteş)" },
  { unit: "Cümle Bilgisi", name: "Cümlenin Ögeleri" },
  { unit: "Cümle Bilgisi", name: "Cümle Türleri (Yapısına Göre)" },
  { unit: "Cümle Bilgisi", name: "Cümle Türleri (Yüklemin Yerine ve Anlamına Göre)" },
];

// ============== TYT MATEMATİK (30 Soru) ==============
const TYT_MAT: TopicDef[] = [
  { unit: "Temel Kavramlar", name: "Temel Kavramlar (Doğal Sayılar, Tam Sayılar)" },
  { unit: "Sayılar", name: "Sayı Basamakları" },
  { unit: "Sayılar", name: "Bölme - Bölünebilme Kuralları" },
  { unit: "Sayılar", name: "EBOB - EKOK" },
  { unit: "Sayılar", name: "Rasyonel Sayılar" },
  { unit: "Sayılar", name: "Basit Eşitsizlikler" },
  { unit: "Sayılar", name: "Mutlak Değer" },
  { unit: "Sayılar", name: "Üslü Sayılar" },
  { unit: "Sayılar", name: "Köklü Sayılar" },
  { unit: "Çarpanlara Ayırma", name: "Çarpanlara Ayırma ve Özdeşlikler" },
  { unit: "Oran-Orantı", name: "Oran - Orantı" },
  { unit: "Denklemler", name: "Birinci Dereceden Denklemler ve Eşitsizlikler" },
  { unit: "Problemler", name: "Sayı Problemleri" },
  { unit: "Problemler", name: "Kesir Problemleri" },
  { unit: "Problemler", name: "Yaş Problemleri" },
  { unit: "Problemler", name: "İşçi-Havuz Problemleri" },
  { unit: "Problemler", name: "Hareket Problemleri" },
  { unit: "Problemler", name: "Yüzde, Kâr-Zarar Problemleri" },
  { unit: "Problemler", name: "Karışım Problemleri" },
  { unit: "Kümeler-Mantık", name: "Kümeler" },
  { unit: "Kümeler-Mantık", name: "Mantık (Önerme, Bileşik, Koşullu)" },
  { unit: "Fonksiyonlar", name: "Fonksiyonlar (Tanım, Görüntü, Bileşke, Ters)" },
  { unit: "Polinomlar", name: "Polinomlar" },
  { unit: "2. Dereceden Denklemler", name: "İkinci Dereceden Denklemler ve Eşitsizlikler" },
  { unit: "Sayma-Olasılık", name: "Permütasyon" },
  { unit: "Sayma-Olasılık", name: "Kombinasyon" },
  { unit: "Sayma-Olasılık", name: "Olasılık" },
  { unit: "Veri-İstatistik", name: "Veri, İstatistik, Grafik Yorumlama" },
];

// ============== TYT GEOMETRİ (10 Soru) ==============
const TYT_GEO: TopicDef[] = [
  { unit: "Doğruda Açılar", name: "Doğruda Açılar" },
  { unit: "Üçgende Açılar", name: "Üçgende Açılar" },
  { unit: "Özel Üçgenler", name: "Dik Üçgen ve Pisagor" },
  { unit: "Özel Üçgenler", name: "İkizkenar ve Eşkenar Üçgen" },
  { unit: "Üçgende Alan", name: "Üçgende Alan ve Yükseklik" },
  { unit: "Üçgende Benzerlik", name: "Üçgende Eşlik ve Benzerlik" },
  { unit: "Üçgende Yardımcı Elemanlar", name: "Açıortay ve Kenarortay" },
  { unit: "Dik Üçgende Trigonometri", name: "Dik Üçgende Trigonometrik Oranlar" },
  { unit: "Çokgenler-Dörtgenler", name: "Çokgenler ve Dörtgenler" },
  { unit: "Çember-Daire", name: "Çember ve Daire" },
  { unit: "Analitik Geometri", name: "Doğrunun Analitiği" },
  { unit: "Katı Cisimler", name: "Katı Cisimler (Prizma, Piramit, Küre, Silindir, Koni)" },
];

// ============== TYT FİZİK (7 Soru) ==============
const TYT_FIZ: TopicDef[] = [
  { unit: "Fizik Bilimine Giriş", name: "Fizik Bilimi ve Nicelikler (Birim, Skaler-Vektör)" },
  { unit: "Madde ve Özellikleri", name: "Madde ve Özellikleri (Kütle, Hacim, Yoğunluk)" },
  { unit: "Hareket ve Kuvvet", name: "Hareket (Konum, Hız, İvme)" },
  { unit: "Hareket ve Kuvvet", name: "Kuvvet, Newton Yasaları, Sürtünme Kuvveti" },
  { unit: "İş, Güç, Enerji", name: "İş, Güç, Enerji ve Verim" },
  { unit: "Enerji Kaynakları", name: "Enerji Kaynakları (Yenilenebilir, Fosil, Nükleer)" },
  { unit: "Isı ve Sıcaklık", name: "Isı, Sıcaklık, Öz Isı, Isı Alışverişi" },
  { unit: "Isı ve Sıcaklık", name: "Hal Değişimi ve Isıl Denge" },
  { unit: "Elektrostatik", name: "Elektrostatik (Yük, Coulomb, Elektrik Alan)" },
  { unit: "Elektrik Akımı", name: "Elektrik Akımı, Direnç, Ohm Yasası" },
  { unit: "Elektrik Akımı", name: "Elektrik Enerjisi ve Güç" },
  { unit: "Manyetizma", name: "Manyetizma (Mıknatıs, Manyetik Alan, Akımın Etkisi)" },
  { unit: "Manyetizma", name: "Elektromanyetik İndüksiyon ve Transformatör" },
  { unit: "Basınç", name: "Basınç, Katı-Sıvı-Gaz Basıncı" },
  { unit: "Basınç", name: "Sıvıların Kaldırma Kuvveti (Arşimet İlkesi)" },
  { unit: "Dalgalar", name: "Dalga Hareketi (Periyot, Frekans, Hız, Enerji)" },
  { unit: "Dalgalar", name: "Su Dalgaları (Yansıma, Kırılma, Girişim)" },
  { unit: "Ses ve Deprem", name: "Ses Dalgaları (Yankı, Rezonans, Müzik, Gürültü)" },
  { unit: "Ses ve Deprem", name: "Deprem Dalgaları (P, S, Yüzey Dalgaları)" },
  { unit: "Optik", name: "Işık ve Yansıma (Düzlem ve Küresel Aynalar)" },
  { unit: "Optik", name: "Işığın Kırılması (Snell Yasası, Tam Yansıma)" },
  { unit: "Optik", name: "Mercekler ve Optik Araçlar (Göz, Mikroskop, Teleskop)" },
  { unit: "Basit Makineler", name: "Basit Makineler (Kaldıraç, Çıkrık, Kasnak, Eğik Düzlem)" },
];

// ============== TYT KİMYA (7 Soru) ==============
const TYT_KIM: TopicDef[] = [
  { unit: "Kimya Bilimi", name: "Kimya Bilimi, Sembol ve Formüller" },
  { unit: "Kimya Bilimi", name: "Laboratuvar Güvenliği ve Malzemeler" },
  { unit: "Atom-Periyodik Sistem", name: "Atomun Yapısı (Proton, Nötron, Elektron)" },
  { unit: "Atom-Periyodik Sistem", name: "Periyodik Sistem ve Özellikleri" },
  { unit: "Kimyasal Türler", name: "Kimyasal Türler Arası Etkileşimler (İyonik, Kovalent, Metalik)" },
  { unit: "Kimyasal Türler", name: "Zayıf Etkileşimler (Hidrojen Bağı, Van der Waals, Dipol-Dipol)" },
  { unit: "Maddenin Halleri", name: "Maddenin Halleri (Katı, Sıvı, Gaz, Plazma)" },
  { unit: "Maddenin Halleri", name: "Gaz Yasaları (Boyle, Charles, Avogadro)" },
  { unit: "Doğa ve Kimya", name: "Doğa ve Kimya (Su, Hava, Toprak)" },
  { unit: "Doğa ve Kimya", name: "Suyun Sertliği ve Arıtılması" },
  { unit: "Temel Kanunlar", name: "Kimyanın Temel Kanunları (Kütlenin Korunumu, Sabit Oranlar, Katlı Oranlar)" },
  { unit: "Mol Kavramı", name: "Mol Kavramı ve Kimyasal Hesaplamalar" },
  { unit: "Mol Kavramı", name: "Kimyasal Formüller ve Denklemler" },
  { unit: "Karışımlar", name: "Karışımlar (Homojen-Heterojen, Çözünme, Çökelme)" },
  { unit: "Çözeltiler", name: "Çözeltiler ve Derişim (Molarite, Molalite, Yüzde)" },
  { unit: "Çözeltiler", name: "Çözünürlük ve Sıcaklık İlişkisi" },
  { unit: "Asit-Baz-Tuz", name: "Asit, Baz, Tuz (Özellikleri, pH, pOH)" },
  { unit: "Asit-Baz-Tuz", name: "Asit-Baz Tepkimeleri (Nötrleşme)" },
  { unit: "Kimya Her Yerde", name: "Yaygın Günlük Kimyasallar (Deterjan, İlaç, Kozmetik)" },
  { unit: "Kimya Her Yerde", name: "Polimerler, Plastikler ve Endüstriyel Kimya" },
];

// ============== TYT BİYOLOJİ (6 Soru) ==============
const TYT_BIO: TopicDef[] = [
  { unit: "Canlıların Ortak Özellikleri", name: "Canlıların Ortak Özellikleri" },
  { unit: "Temel Bileşenler", name: "Canlıların Temel Bileşenleri (İnorganik - Su, Mineral, Tuz)" },
  { unit: "Temel Bileşenler", name: "Canlıların Temel Bileşenleri (Organik - Karbonhidrat, Yağ, Protein)" },
  { unit: "Temel Bileşenler", name: "Enzimler (Yapı, Çalışma, Aktivasyon, İnhibisyon)" },
  { unit: "Temel Bileşenler", name: "Vitaminler ve Hormonlar" },
  { unit: "Hücre", name: "Hücre ve Organeller (Prokaryot, Ökaryot)" },
  { unit: "Hücre", name: "Hücre Zarından Madde Geçişi (Diffüzyon, Osmoz, Aktif Taşıma)" },
  { unit: "Hücre", name: "Hücre Döngüsü ve Kontrolü" },
  { unit: "Sınıflandırma", name: "Canlıların Sınıflandırılması (Alemler, Filogenetik)" },
  { unit: "Üreme", name: "Mitoz ve Eşeysiz Üreme" },
  { unit: "Üreme", name: "Mayoz ve Eşeyli Üreme" },
  { unit: "Üreme", name: "İnsanda Üreme ve Embriyonik Gelişim" },
  { unit: "Kalıtım", name: "Kalıtım (Mendel Yasaları, Monohibrit, Dihibrit Çaprazlama)" },
  { unit: "Kalıtım", name: "Bağlı Kalıtım, Eş Baskınlık, Kan Grupları, Cinsiyete Bağlı Kalıtım" },
  { unit: "Moleküler Biyoloji", name: "Nükleik Asitler (DNA, RNA - Yapı, Çeşitleri)" },
  { unit: "Moleküler Biyoloji", name: "DNA Replikasyonu, Transkripsiyon, Translasyon" },
  { unit: "Moleküler Biyoloji", name: "Mutasyonlar ve Genetik Hastalıklar" },
  { unit: "Biyoteknoloji", name: "Genetik Mühendisliği (Klonlama, GMO, PCR, Elektroforez)" },
  { unit: "Biyoteknoloji", name: "Biyoteknoloji Uygulamaları (Aşı, İlaç, Tıp, Tarım)" },
  { unit: "Ekosistem", name: "Ekosistem Ekolojisi (Besin Ağı, Enerji Akışı, Madde Döngüleri)" },
  { unit: "Ekosistem", name: "Popülasyon ve Komünite Ekolojisi" },
  { unit: "Çevre", name: "Güncel Çevre Sorunları ve Sürdürülebilirlik" },
  { unit: "Çevre", name: "Biyoçeşitlilik, Nesli Tükenen Türler, Doğa Koruma" },
  { unit: "Bitki Biyolojisi", name: "Bitki Biyolojisi (Doku, Organ, Kök, Gövde, Yaprak)" },
  { unit: "Bitki Biyolojisi", name: "Bitkilerde Üreme (Çiçek, Meyve, Tohum, Çimlenme)" },
  { unit: "Bitki Biyolojisi", name: "Fotosentez ve Solunum (Genel Bakış)" },
  { unit: "Bağışıklık", name: "Bağışıklık Sistemi (Özgül-Özgül Olmayan Savunma)" },
];

// ============== TYT TARİH (5 Soru) ==============
const TYT_TARIH: TopicDef[] = [
  { unit: "Tarih Bilimi", name: "Tarih Bilimi ve Yöntemi" },
  { unit: "İlk Çağ", name: "İlk Çağ Uygarlıkları (Mezopotamya, Mısır, Anadolu)" },
  { unit: "İlk Türk Devletleri", name: "İlk Türk Devletleri (Asya Hun, Göktürk, Uygur)" },
  { unit: "İslam Tarihi", name: "İslam Tarihi ve Medeniyeti" },
  { unit: "Türk-İslam", name: "Anadolu Selçuklu Devleti ve Beylikten Devlete" },
  { unit: "Osmanlı Kuruluş", name: "Osmanlı Kuruluş ve Yükselme (14-16. yy)" },
  { unit: "Osmanlı Duraklama", name: "Osmanlı Duraklama ve Gerileme (17-18. yy)" },
  { unit: "Osmanlı 19. yy", name: "19. yy Osmanlı (En Uzun Yüzyıl)" },
  { unit: "Osmanlı 20. yy", name: "20. yy Başında Osmanlı ve I. Dünya Savaşı" },
  { unit: "Kurtuluş Savaşı", name: "Kurtuluş Savaşı Hazırlık Dönemi" },
  { unit: "Kurtuluş Savaşı", name: "Kurtuluş Savaşı Cepheleri ve Zafer" },
  { unit: "İnkılap Tarihi", name: "Atatürk İlke ve İnkılapları" },
  { unit: "Atatürk Dönemi", name: "Atatürk Dönemi Türk Dış Politikası" },
  { unit: "II. Dünya Savaşı", name: "II. Dünya Savaşı ve Sonuçları" },
  { unit: "Soğuk Savaş", name: "Soğuk Savaş Dönemi (1945-1990)" },
  { unit: "Küreselleşme", name: "Yumuşama Dönemi ve Küreselleşen Dünya" },
  { unit: "Türkiye-Cumhuriyet", name: "Türkiye'nin Jeopolitik Konumu" },
];

// ============== TYT COĞRAFYA (5 Soru) ==============
const TYT_COG: TopicDef[] = [
  { unit: "Doğa ve İnsan", name: "Doğa, İnsan ve Coğrafya" },
  { unit: "Dünya Şekli", name: "Dünyanın Şekli ve Hareketleri" },
  { unit: "Konum-Harita", name: "Coğrafi Konum ve Koordinat Sistemi" },
  { unit: "Konum-Harita", name: "Harita Bilgisi (Ölçek, Projeksiyon)" },
  { unit: "Atmosfer", name: "Atmosfer, Sıcaklık ve İklim Elemanları" },
  { unit: "İklim", name: "Türkiye'nin İklim Elemanları ve Özellikleri" },
  { unit: "Yer Şekilleri", name: "Yer Şekilleri (İç-Dış Kuvvetler)" },
  { unit: "Türkiye Yer Şekilleri", name: "Türkiye'nin Yer Şekilleri" },
  { unit: "Nüfus", name: "Dünyada ve Türkiye'de Nüfus" },
  { unit: "Göç", name: "Göç, Yerleşme ve Türleri" },
  { unit: "Ekonomik Faaliyetler", name: "Ekonomik Faaliyetler (Tarım, Hayvancılık, Sanayi)" },
  { unit: "Türkiye Ekonomisi", name: "Türkiye'de Tarım, Hayvancılık, Sanayi" },
  { unit: "Ulaşım-Ticaret", name: "Ulaşım, Turizm ve Ticaret" },
  { unit: "Bölgesel Kalkınma", name: "Bölgesel Kalkınma Projeleri" },
  { unit: "Çevre-Afet", name: "Çevre, Toplum ve Doğal Afetler" },
];

// ============== TYT FELSEFE (5 Soru) ==============
const TYT_FEL: TopicDef[] = [
  { unit: "Felsefenin Konusu", name: "Felsefenin Konusu, Problemler ve Akımlar" },
  { unit: "Bilgi Felsefesi", name: "Bilgi Felsefesi (Epistemoloji)" },
  { unit: "Bilim Felsefesi", name: "Bilim Felsefesi ve Yöntemi" },
  { unit: "Varlık Felsefesi", name: "Varlık Felsefesi (Ontoloji)" },
  { unit: "Ahlak Felsefesi", name: "Ahlak Felsefesi (Etik)" },
  { unit: "Sanat Felsefesi", name: "Sanat Felsefesi (Estetik)" },
  { unit: "Din Felsefesi", name: "Din Felsefesi" },
  { unit: "Siyaset Felsefesi", name: "Siyaset Felsefesi" },
  { unit: "Antik Felsefe", name: "MÖ 6.yy - MS 2.yy Felsefe" },
  { unit: "Ortaçağ Felsefesi", name: "MS 2.yy - 15.yy Felsefe" },
  { unit: "Modern Felsefe", name: "15.yy - 19.yy Felsefe" },
  { unit: "Çağdaş Felsefe", name: "20.yy Felsefe" },
  { unit: "Psikoloji", name: "Psikoloji (Temel Kavramlar, Öğrenme, Kişilik)" },
  { unit: "Sosyoloji", name: "Sosyoloji (Toplumsal Yapı, Kurumlar)" },
  { unit: "Mantık", name: "Mantık (Akıl Yürütme, Doğru Düşünme)" },
];

// ============== TYT DİN KÜLTÜRÜ (5 Soru) ==============
const TYT_DIN: TopicDef[] = [
  { unit: "İnanç", name: "İnanç ve İman Esasları" },
  { unit: "İbadet", name: "İbadetler (Namaz, Oruç, Hac, Zekat)" },
  { unit: "Hz. Muhammed", name: "Hz. Muhammed'in Hayatı ve Örnekliği" },
  { unit: "Vahiy-Akıl", name: "Vahiy ve Akıl, Kur'an'ın Ana Konuları" },
  { unit: "Ahlak", name: "Ahlak ve Değerler" },
  { unit: "Din-Hayat", name: "Din ve Hayat (Aile, Ekonomi, Çevre)" },
  { unit: "Din-Kültür", name: "Din ve Kültür (Türk-İslam Kültürü)" },
  { unit: "Yorumlar", name: "İslam Düşüncesinde Yorumlar (Mezhepler)" },
  { unit: "Güncel Meseleler", name: "Güncel Dini Meseleler" },
  { unit: "Dinler-Mezhepler", name: "Dinler, Mezhepler ve Yeni Dini Hareketler" },
];

// ============== AYT MATEMATİK (30 Soru - 11+12. sınıf, pure math) ==============
const AYT_MAT: TopicDef[] = [
  // 11. sınıf
  { unit: "11 - Trigonometri", name: "Yönlü Açılar ve Birim Çember" },
  { unit: "11 - Trigonometri", name: "Trigonometrik Fonksiyonlar (Sinüs, Kosinüs, Tanjant, Kotanjant)" },
  { unit: "11 - Trigonometri", name: "Trigonometrik Oranlar ve Geniş Açılar" },
  { unit: "11 - Trigonometri", name: "Kosinüs Teoremi ve Sinüs Teoremi" },
  { unit: "11 - Trigonometri", name: "Trigonometrik Fonksiyonların Grafikleri ve Periyot" },
  { unit: "11 - Trigonometri", name: "Ters Trigonometrik Fonksiyonlar" },
  { unit: "11 - Trigonometri", name: "Toplam-Fark ve Çarpım-Toplam Formülleri" },
  { unit: "11 - Trigonometri", name: "Trigonometrik Denklemler" },
  { unit: "11 - Fonksiyonlar", name: "Fonksiyonlarda Uygulamalar (Bileşke, Ters, Parçalı Tanımlı)" },
  { unit: "11 - Fonksiyonlar", name: "İkinci Dereceden Fonksiyonlar ve Parabol" },
  { unit: "11 - Denklem-Eşitsizlik", name: "Denklem ve Eşitsizlik Sistemleri" },
  { unit: "11 - Sayma-Olasılık", name: "Permütasyon ve Kombinasyon (İleri)" },
  { unit: "11 - Sayma-Olasılık", name: "Olasılık (Koşullu Olasılık, Bağımsız Olaylar)" },
  { unit: "11 - Sayma-Olasılık", name: "Ağaç Diyagramı ve Bayes Teoremi" },
  { unit: "11 - İstatistik", name: "Veri, İstatistik ve Grafikler (İleri)" },
  { unit: "11 - İstatistik", name: "Korelasyon ve Regresyon" },
  // 12. sınıf
  { unit: "12 - Üstel-Logaritma", name: "Üstel Fonksiyonlar ve Logaritma" },
  { unit: "12 - Üstel-Logaritma", name: "Doğal Logaritma ve Üstel (e tabanı)" },
  { unit: "12 - Diziler", name: "Diziler (Aritmetik, Geometrik)" },
  { unit: "12 - Diziler", name: "Dizilerin Limiti ve Yakınsaklık" },
  { unit: "12 - Limit", name: "Limit ve Süreklilik" },
  { unit: "12 - Limit", name: "Sonsuz Limitler ve Belirsizlikler" },
  { unit: "12 - Türev", name: "Türev Tanımı ve Türev Alma Kuralları" },
  { unit: "12 - Türev", name: "Zincir Kuralı ve Bileşke Fonksiyonun Türevi" },
  { unit: "12 - Türev", name: "Türevin Geometrik Yorumu (Teğet, Normal)" },
  { unit: "12 - Türev Uygulamaları", name: "Türevin Uygulamaları (Max-Min, Eğri Çizimi, Optimizasyon)" },
  { unit: "12 - İntegral", name: "Belirsiz İntegral (Değişken Değiştirme, Kısmi)" },
  { unit: "12 - İntegral", name: "Belirli İntegral ve Alan Hesabı" },
  { unit: "12 - İntegral", name: "İntegralin Hacim ve Uygulamaları" },
];

// ============== AYT GEOMETRİ (10 Soru - 11+12. sınıf) ==============
const AYT_GEO: TopicDef[] = [
  { unit: "11 - Doğru Analitiği", name: "Doğrunun Analitiği (Eğim, Denklem, Paralel-Dik Doğrular)" },
  { unit: "11 - Doğru Analitiği", name: "İki Doğrunun Açısı ve Eğim İlişkisi" },
  { unit: "11 - Doğru Analitiği", name: "Bir Doğru Parçasını Bölen Noktalar" },
  { unit: "11 - Dik İzdüşüm", name: "Dik İzdüşüm ve Uzaklık Hesapları" },
  { unit: "11 - Çember", name: "Çember ve Daire (Teğet, Kiriş, Yay)" },
  { unit: "11 - Çember Analitiği", name: "Çemberin Analitiği (Denklem, Teğet, Kuvvet)" },
  { unit: "12 - Konikler", name: "Parabol (Tanım, Denklem, Tepe Noktası)" },
  { unit: "12 - Konikler", name: "Elips (Tanım, Denklem, Odak, Doğrultman)" },
  { unit: "12 - Konikler", name: "Hiperbol (Tanım, Denklem, Odak, Asimptot)" },
  { unit: "12 - Dönüşüm", name: "Dönüşüm Geometrisi (Öteleme, Dönme, Yansıma, Simetri)" },
  { unit: "12 - Vektörler", name: "Vektörler (Toplama, Çıkarma, Skaler-Çapraz Çarpım)" },
  { unit: "12 - Vektörler", name: "Vektörlerin Geometrik Uygulamaları" },
  { unit: "12 - Uzay Geometri", name: "Uzayda Doğru ve Düzlem" },
  { unit: "12 - Uzay Geometri", name: "Düzlemler Arası Açı ve İzdüşüm" },
  { unit: "12 - Uzay Geometri", name: "Katı Cisimler (Prizma, Piramit - Hacim ve Yüzey Alanı)" },
  { unit: "12 - Uzay Geometri", name: "Silindir, Koni ve Küre (Hacim, Yüzey Alanı)" },
  { unit: "12 - Uzay Geometri", name: "Küresel Koordinatlar ve Küresel Yüzeyler" },
];

// ============== AYT FİZİK (14 Soru) ==============
const AYT_FIZ: TopicDef[] = [
  { unit: "Vektörler", name: "Vektörler (Toplama, Çıkarma, Skaler-Çapraz Çarpım)" },
  { unit: "Bağıl Hareket", name: "Bağıl Hareket" },
  { unit: "Newton Yasaları", name: "Newton'un Hareket Yasaları" },
  { unit: "Bir Boyutta Hareket", name: "Doğrusal Hareket (Konum, Hız, İvme, Serbest Düşme)" },
  { unit: "İki Boyutta Hareket", name: "İki Boyutta Hareket (Eğik Atış, Dairesel Hareket)" },
  { unit: "Enerji-Hareket", name: "İş, Enerji, Güç ve Enerjinin Korunumu" },
  { unit: "İtme-Momentum", name: "İtme, Çizgisel Momentum, Çarpışmalar" },
  { unit: "Tork-Denge", name: "Tork ve Denge (Statik)" },
  { unit: "Basit Makineler", name: "Basit Makineler (Kaldıraç, Kasnak, Eğik Düzlem)" },
  { unit: "Düzgün Çembersel Hareket", name: "Düzgün Çembersel Hareket" },
  { unit: "Basit Harmonik Hareket", name: "Basit Harmonik Hareket (Sarkaç, Yay)" },
  { unit: "Dalga Mekaniği", name: "Dalga Mekaniği (Yay, Ses, Deprem, Su Dalgaları)" },
  { unit: "Elektrostatik", name: "Elektrostatik (Alan, Potansiyel, Kondansatör)" },
  { unit: "Elektrik Akımı", name: "Elektrik Akımı, Devreler, Kirchhoff" },
  { unit: "Manyetizma", name: "Manyetizma (Akım Taşıyan Tel, Solenoid, Hall Olayı)" },
  { unit: "Elektromanyetik İndüksiyon", name: "Elektromanyetik İndüksiyon, Öz-indüksiyon" },
  { unit: "Basınç-Kaldırma", name: "Basınç, Akışkanlar, Kaldırma Kuvveti (İleri)" },
  { unit: "Isı-Sıcaklık", name: "Termometre, Isı, Isıl Genleşme, Geçiş Isıları" },
  { unit: "Gazlar", name: "Gazlar (İdeal Gaz Denklemi, Kinetik Teori)" },
  { unit: "Termodinamik", name: "Termodinamik (İç Enerji, Entalpi, Entropi, Isı Makinesi)" },
  { unit: "Modern Fizik", name: "Özel Görelilik, Fotoelektrik Olay, Compton Saçılması" },
  { unit: "Atom Fiziği", name: "Atom Fiziği (Bohr, Kuantum, De Broglie)" },
  { unit: "Radyoaktivite", name: "Radyoaktivite, Yarı Ömür, Nükleer Enerji" },
];

// ============== AYT KİMYA (13 Soru) ==============
const AYT_KIM: TopicDef[] = [
  { unit: "Modern Atom", name: "Modern Atom Teorisi (Dalga-Parçacık, Orbitaller)" },
  { unit: "Periyodik Sistem", name: "Periyodik Sistem ve Periyodik Özellikler (İleri)" },
  { unit: "Kimyasal Türler", name: "Kimyasal Türler Arası Etkileşim (İleri)" },
  { unit: "Maddenin Halleri", name: "Maddenin Halleri (Katı, Sıvı, Gaz, Plazma - İleri)" },
  { unit: "Doğa ve Kimya", name: "Doğa ve Kimya (Su Sertliği, Hava Kirliliği, Toprak)" },
  { unit: "Temel Kanunlar", name: "Kimyanın Temel Kanunları ve Mol Hesaplama" },
  { unit: "Kimyasal Tepkimeler", name: "Kimyasal Tepkimeler (Denkleştirme, Türleri)" },
  { unit: "Kimyasal Hesaplamalar", name: "Kimyasal Hesaplamalar (Sınırlayıcı Bileşen, Verim)" },
  { unit: "Karışımlar", name: "Karışımlar (Çözünürlük, Derişim, Çökelti)" },
  { unit: "Asit-Baz-Tuz", name: "Asit, Baz, Tuz (Arrhenius, Brønsted-Lowry)" },
  { unit: "Kimya Her Yerde", name: "Kimya Her Yerde (Yaygın Kimyasallar, Polimerler)" },
  { unit: "Sıvı Çözeltiler", name: "Sıvı Çözeltiler ve Çözünürlük" },
  { unit: "Tepkime Isıları", name: "Kimyasal Tepkimelerde Enerji (Termokimya)" },
  { unit: "Tepkime Hızı", name: "Tepkime Hızı (Hız Denklemi, Katalizör)" },
  { unit: "Kimyasal Denge", name: "Kimyasal Denge (Kc, Kp, Le Chatelier)" },
  { unit: "Asit-Baz Dengesi", name: "Asit-Baz Dengesi (pH, pOH, Tampon Çözeltiler)" },
  { unit: "Çözünürlük Dengesi", name: "Çözünürlük Dengesi (Kçç, Çökelme)" },
  { unit: "Elektrokimya", name: "Elektrokimya (Piller, Elektroliz, Korozyon)" },
  { unit: "Karbon Kimyası", name: "Karbon Kimyası (Organik Kimyaya Giriş, Hibritleşme)" },
  { unit: "Organik Kimya", name: "Organik Bileşikler (Fonksiyonel Gruplar, IUPAC)" },
  { unit: "Organik Kimya", name: "Hidrokarbonlar (Alkan, Alken, Alkin, Aromatik)" },
  { unit: "Organik Kimya", name: "Alkoller ve Eterler" },
  { unit: "Organik Kimya", name: "Aldehit ve Ketonlar" },
  { unit: "Organik Kimya", name: "Karboksilli Asitler ve Esterler" },
  { unit: "Organik Kimya", name: "Aminler, Amitler, Amino Asitler" },
  { unit: "Organik Kimya", name: "Karbonhidratlar" },
  { unit: "Organik Kimya", name: "Lipitler (Yağlar, Mumlar, Steroidler)" },
  { unit: "Organik Kimya", name: "Proteinler ve Enzimler" },
  { unit: "Organik Kimya", name: "Nükleik Asitler, Vitaminler, Hormonlar" },
];

// ============== AYT BİYOLOJİ (13 Soru) ==============
const AYT_BIO: TopicDef[] = [
  { unit: "Ortak Özellikler", name: "Canlıların Ortak Özellikleri" },
  { unit: "Temel Bileşenler", name: "Canlıların Temel Bileşenleri (İnorganik + Organik)" },
  { unit: "Hücre", name: "Hücre ve Organeller (Prokaryot, Ökaryot, Bitki-Hayvan)" },
  { unit: "Hücre Zarı", name: "Hücre Zarından Madde Geçişi (Diffüzyon, Osmoz, Aktif Taşıma, Endositoz)" },
  { unit: "Sınıflandırma", name: "Canlıların Sınıflandırılması (Alem, Şube, Filum)" },
  { unit: "Üreme", name: "Mitoz, Eşeysiz Üreme ve Üreme Çeşitleri" },
  { unit: "Üreme", name: "Mayoz ve Eşeyli Üreme" },
  { unit: "Kalıtım", name: "Kalıtım (Mendel Genetiği, Bağlı Kalıtım, Eş Baskınlık)" },
  { unit: "Kalıtım", name: "Modern Genetik (DNA, RNA, Protein Sentezi, Mutasyon)" },
  { unit: "Ekosistem", name: "Ekosistem Ekolojisi (Madde Döngüleri, Besin Ağı, Süksesyon)" },
  { unit: "Çevre", name: "Güncel Çevre Sorunları ve Biyoçeşitlilik" },
  { unit: "Sinir Sistemi", name: "Sinir Sistemi (Nöron, Sinaps, Merkezi-Çevresel)" },
  { unit: "Endokrin Sistem", name: "Endokrin Sistem ve Hormonlar" },
  { unit: "Duyu Organları", name: "Duyu Organları (Göz, Kulak, Deri, Burun, Dil)" },
  { unit: "Destek-Hareket", name: "Destek ve Hareket Sistemi (Kemik, Kas, Eklem)" },
  { unit: "Sindirim", name: "Sindirim Sistemi (Mekanik-Kimyasal Sindirim, Emilim)" },
  { unit: "Dolaşım", name: "Dolaşım Sistemi (Kalp, Damarlar, Kan, Lenf)" },
  { unit: "Solunum", name: "Solunum Sistemi (Akciğer, Alveol, Gaz Değişimi)" },
  { unit: "Boşaltım", name: "Boşaltım Sistemi (Böbrek, Nefron, İdrar Oluşumu)" },
  { unit: "Üreme Sistemi", name: "Üreme Sistemi ve Embriyonik Gelişim" },
  { unit: "Bağışıklık", name: "Bağışıklık Sistemi (Özgül-Özgül Olmayan, Aşı, Antikor)" },
  { unit: "Bitki Biyolojisi", name: "Bitki Biyolojisi (Doku, Organ, Kök, Gövde, Yaprak, Çiçek)" },
  { unit: "Fotosentez", name: "Fotosentez (Işıklı-Karanlık Reaksiyonlar, C3-C4 Bitkileri)" },
  { unit: "Solunum (Bitki-Hayvan)", name: "Oksijenli ve Oksijensiz Solunum (Glikoliz, Krebs, ETS)" },
  { unit: "Biyoteknoloji", name: "Genetik Mühendisliği ve Biyoteknoloji (Klonlama, GMO, PCR)" },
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
  ...buildTopics("tyt-fizik", "TYT", TYT_FIZ),
  ...buildTopics("tyt-kimya", "TYT", TYT_KIM),
  ...buildTopics("tyt-biyoloji", "TYT", TYT_BIO),
  ...buildTopics("tarih", "TYT", TYT_TARIH),
  ...buildTopics("cografya", "TYT", TYT_COG),
  ...buildTopics("felsefe", "TYT", TYT_FEL),
  ...buildTopics("din", "TYT", TYT_DIN),
];

export const AYT_TOPICS: Topic[] = [
  ...buildTopics("ayt-matematik", "AYT", AYT_MAT),
  ...buildTopics("ayt-geometri", "AYT", AYT_GEO),
  ...buildTopics("fizik", "AYT", AYT_FIZ),
  ...buildTopics("kimya", "AYT", AYT_KIM),
  ...buildTopics("biyoloji", "AYT", AYT_BIO),
];

// Subject topic counts güncelle
SUBJECTS.turkce.totalTopics = TYT_TURKCE.length;
SUBJECTS.matematik.totalTopics = TYT_MAT.length;
SUBJECTS.geometri.totalTopics = TYT_GEO.length;
SUBJECTS["tyt-fizik"].totalTopics = TYT_FIZ.length;
SUBJECTS["tyt-kimya"].totalTopics = TYT_KIM.length;
SUBJECTS["tyt-biyoloji"].totalTopics = TYT_BIO.length;
SUBJECTS.tarih.totalTopics = TYT_TARIH.length;
SUBJECTS.cografya.totalTopics = TYT_COG.length;
SUBJECTS.felsefe.totalTopics = TYT_FEL.length;
SUBJECTS.din.totalTopics = TYT_DIN.length;
SUBJECTS["ayt-matematik"].totalTopics = AYT_MAT.length;
SUBJECTS["ayt-geometri"].totalTopics = AYT_GEO.length;
SUBJECTS.fizik.totalTopics = AYT_FIZ.length;
SUBJECTS.kimya.totalTopics = AYT_KIM.length;
SUBJECTS.biyoloji.totalTopics = AYT_BIO.length;

export const ALL_TOPICS: Topic[] = [...TYT_TOPICS, ...AYT_TOPICS];

// SAY alanı için kritik dersler (TYT + AYT SAY) — 14 ayrı ders
export const SAY_CRITICAL_SUBJECTS: string[] = [
  "matematik",
  "geometri",
  "ayt-matematik",
  "ayt-geometri",
  "tyt-fizik",
  "fizik",
  "tyt-kimya",
  "kimya",
  "tyt-biyoloji",
  "biyoloji",
  "turkce",
  "tarih",
  "cografya",
  "felsefe",
  "din",
];

// Haftalık ders dağılımı yüzdesi (yaz kampı için, SAY ağırlıklı)
export const SAY_DISTRIBUTION: Record<string, number> = {
  "matematik": 18,        // TYT Mat
  "geometri": 4,          // TYT Geo
  "ayt-matematik": 22,    // AYT Mat
  "ayt-geometri": 6,      // AYT Geo
  "tyt-fizik": 4,
  "fizik": 14,
  "tyt-kimya": 4,
  "kimya": 12,
  "tyt-biyoloji": 3,
  "biyoloji": 9,
  "turkce": 7,
  "tarih": 1,
  "cografya": 1,
  "felsefe": 1,
  "din": 0,
};
