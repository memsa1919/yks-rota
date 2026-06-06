import type { Subject, Topic, SubjectCode } from "../types";

// 2026 MEB YKS Müfredatı - TYT + AYT (SAY)
// Resmi kaynak: unirehberi.com / osymli.com (MEB 2026 Konu ve Kazanımlar)
// 15 ayrı ders: 10 TYT + 5 AYT (SAY)

export const SUBJECTS: Record<string, Subject> = {
  // ============== TYT (10 ders) ==============
  turkce: {
    code: "turkce",
    name: "Türkçe",
    exam: "TYT",
    group: "TYT",
    color: "#ef4444",
    icon: "BookOpen",
    totalTopics: 0,
    questionCount: 40,
  },
  "tyt-matematik": {
    code: "tyt-matematik",
    name: "Matematik",
    exam: "TYT",
    group: "TYT",
    color: "#3b82f6",
    icon: "Calculator",
    totalTopics: 0,
    questionCount: 30,
  },
  "tyt-geometri": {
    code: "tyt-geometri",
    name: "Geometri",
    exam: "TYT",
    group: "TYT",
    color: "#06b6d4",
    icon: "Triangle",
    totalTopics: 0,
    questionCount: 10,
  },
  "tyt-fizik": {
    code: "tyt-fizik",
    name: "Fizik",
    exam: "TYT",
    group: "TYT",
    color: "#0ea5e9",
    icon: "Atom",
    totalTopics: 0,
    questionCount: 7,
  },
  "tyt-kimya": {
    code: "tyt-kimya",
    name: "Kimya",
    exam: "TYT",
    group: "TYT",
    color: "#eab308",
    icon: "FlaskConical",
    totalTopics: 0,
    questionCount: 7,
  },
  "tyt-biyoloji": {
    code: "tyt-biyoloji",
    name: "Biyoloji",
    exam: "TYT",
    group: "TYT",
    color: "#22c55e",
    icon: "Leaf",
    totalTopics: 0,
    questionCount: 6,
  },
  "tyt-tarih": {
    code: "tyt-tarih",
    name: "Tarih",
    exam: "TYT",
    group: "TYT",
    color: "#f59e0b",
    icon: "Clock",
    totalTopics: 0,
    questionCount: 5,
  },
  "tyt-cografya": {
    code: "tyt-cografya",
    name: "Coğrafya",
    exam: "TYT",
    group: "TYT",
    color: "#10b981",
    icon: "Globe",
    totalTopics: 0,
    questionCount: 5,
  },
  "tyt-felsefe": {
    code: "tyt-felsefe",
    name: "Felsefe",
    exam: "TYT",
    group: "TYT",
    color: "#8b5cf6",
    icon: "Lightbulb",
    totalTopics: 0,
    questionCount: 5,
  },
  "tyt-din": {
    code: "tyt-din",
    name: "Din Kültürü",
    exam: "TYT",
    group: "TYT",
    color: "#a855f7",
    icon: "BookHeart",
    totalTopics: 0,
    questionCount: 5,
  },
  // ============== AYT SAY (5 ders) ==============
  "ayt-matematik": {
    code: "ayt-matematik",
    name: "Matematik",
    exam: "AYT",
    group: "AYT",
    color: "#6366f1",
    icon: "Sigma",
    totalTopics: 0,
    questionCount: 30,
  },
  "ayt-geometri": {
    code: "ayt-geometri",
    name: "Geometri",
    exam: "AYT",
    group: "AYT",
    color: "#14b8a6",
    icon: "Shapes",
    totalTopics: 0,
    questionCount: 10,
  },
  "ayt-fizik": {
    code: "ayt-fizik",
    name: "Fizik",
    exam: "AYT",
    group: "AYT",
    color: "#0ea5e9",
    icon: "Atom",
    totalTopics: 0,
    questionCount: 14,
  },
  "ayt-kimya": {
    code: "ayt-kimya",
    name: "Kimya",
    exam: "AYT",
    group: "AYT",
    color: "#eab308",
    icon: "FlaskConical",
    totalTopics: 0,
    questionCount: 13,
  },
  "ayt-biyoloji": {
    code: "ayt-biyoloji",
    name: "Biyoloji",
    exam: "AYT",
    group: "AYT",
    color: "#22c55e",
    icon: "Leaf",
    totalTopics: 0,
    questionCount: 13,
  },
};

// ============== TYT TÜRKÇE (40 Soru) - MEB 2026 ==============
const TYT_TURKCE: TopicDef[] = [
  { unit: "Sözcükte Anlam", name: "Sözcükte Anlam (Gerçek-Mecaz, Yan-Terim)" },
  { unit: "Cümlede Anlam", name: "Cümlede Anlam (Doğrudan, Mecazlı, Deyim, Atasözü)" },
  { unit: "Paragrafta Yapı", name: "Paragrafta Yapı (Giriş-Gelişme-Sonuç)" },
  { unit: "Paragrafta Anlam", name: "Paragrafta Konu ve Ana Düşünce" },
  { unit: "Paragrafta Anlam", name: "Paragrafta Yardımcı Düşünce" },
  { unit: "Paragrafta Anlam", name: "Paragrafta Anlatım Teknikleri" },
  { unit: "Paragrafta Anlam", name: "Paragrafta Düşünceyi Geliştirme Yolları" },
  { unit: "Paragrafta Anlam", name: "Paragrafta Bütünlük ve Anlam Akışı" },
  { unit: "Ses Bilgisi", name: "Ses Bilgisi (Ünlü, Ünsüz, Hece, Olaylar)" },
  { unit: "Yazım Kuralları", name: "Yazım Kuralları" },
  { unit: "Noktalama İşaretleri", name: "Noktalama İşaretleri" },
  { unit: "Sözcükte Yapı", name: "Sözcükte Yapı (Kökler, Ekler, Yapım-Çekim)" },
  { unit: "Sözcük Türleri", name: "İsimler, Zamirler" },
  { unit: "Sözcük Türleri", name: "Sıfatlar, Zarflar" },
  { unit: "Sözcük Türleri", name: "Edat, Bağlaç, Ünlem" },
  { unit: "Fiiller", name: "Fiiller (Kip ve Kişi Ekleri)" },
  { unit: "Fiiller", name: "Ek Fiil, Fiilimsi" },
  { unit: "Fiiller", name: "Fiil Çatısı (Etken, Edilgen, Dönüşlü, İşteş)" },
  { unit: "Cümle Bilgisi", name: "Cümlenin Ögeleri" },
  { unit: "Cümle Bilgisi", name: "Cümle Türleri (Yapısına Göre)" },
  { unit: "Cümle Bilgisi", name: "Cümle Türleri (Yüklemin Yerine ve Anlamına Göre)" },
  { unit: "Anlatım Bozukluğu", name: "Anlatım Bozukluğu (Anlamsal)" },
  { unit: "Anlatım Bozukluğu", name: "Anlatım Bozukluğu (Yapısal)" },
];

// ============== TYT MATEMATİK (30 Soru) - MEB 2026 ==============
const TYT_MAT: TopicDef[] = [
  { unit: "Temel Kavramlar", name: "Temel Kavramlar (Doğal-Tam-Rasyonel Sayılar)" },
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
  { unit: "2. Dereceden Denklemler", name: "İkinci Dereceden Denklemler" },
  { unit: "Sayma-Olasılık", name: "Permütasyon" },
  { unit: "Sayma-Olasılık", name: "Kombinasyon" },
  { unit: "Sayma-Olasılık", name: "Olasılık" },
  { unit: "Veri-İstatistik", name: "Veri, İstatistik, Grafik Yorumlama" },
];

// ============== TYT GEOMETRİ (10 Soru) - MEB 2026 ==============
const TYT_GEO: TopicDef[] = [
  { unit: "Doğruda Açılar", name: "Doğruda Açılar" },
  { unit: "Üçgende Açılar", name: "Üçgende Açılar" },
  { unit: "Özel Üçgenler", name: "Dik Üçgen ve Pisagor Teoremi" },
  { unit: "Özel Üçgenler", name: "İkizkenar Üçgen" },
  { unit: "Özel Üçgenler", name: "Eşkenar Üçgen" },
  { unit: "Üçgende Yardımcı Elemanlar", name: "Açıortay" },
  { unit: "Üçgende Yardımcı Elemanlar", name: "Kenarortay" },
  { unit: "Üçgende Eşlik-Benzerlik", name: "Üçgende Eşlik ve Benzerlik" },
  { unit: "Açı-Kenar Bağıntıları", name: "Açı-Kenar Bağıntıları" },
  { unit: "Üçgende Alan", name: "Üçgende Alan" },
  { unit: "Üçgende Merkezler", name: "Üçgende Merkezler (Ağırlık, Çevrel, İç Teğet)" },
  { unit: "Çokgenler", name: "Çokgenler" },
  { unit: "Dörtgenler", name: "Dörtgenler ve Özellikleri" },
  { unit: "Özel Dörtgenler", name: "Paralelkenar" },
  { unit: "Özel Dörtgenler", name: "Eşkenar Dörtgen" },
  { unit: "Özel Dörtgenler", name: "Dikdörtgen, Kare, Yamuk" },
  { unit: "Özel Dörtgenler", name: "Deltoid" },
  { unit: "Çember-Daire", name: "Çember ve Daire (Açı, Uzunluk, Alan)" },
  { unit: "Analitik Geometri", name: "Noktanın ve Doğrunun Analitiği" },
  { unit: "Katı Cisimler", name: "Katı Cisimler (Prizma, Piramit, Silindir, Koni, Küre)" },
];

// ============== TYT FİZİK (7 Soru) - MEB 2026 ==============
const TYT_FIZ: TopicDef[] = [
  { unit: "Fizik Bilimine Giriş", name: "Fizik Bilimi ve Nicelikler (Birim, Skaler-Vektör)" },
  { unit: "Madde ve Özellikleri", name: "Madde ve Özellikleri (Kütle, Hacim, Yoğunluk)" },
  { unit: "Hareket ve Kuvvet", name: "Hareket ve Kuvvet (Konum, Hız, İvme, Newton Yasaları)" },
  { unit: "İş, Güç, Enerji", name: "İş, Güç, Enerji" },
  { unit: "Isı ve Sıcaklık", name: "Isı, Sıcaklık, Genleşme" },
  { unit: "Basınç-Kaldırma", name: "Basınç ve Kaldırma Kuvveti" },
  { unit: "Elektrostatik", name: "Elektrostatik (Yük, Coulomb, Elektrik Alan)" },
  { unit: "Elektrik-Manyetizma", name: "Elektrik ve Manyetizma (Akım, Direnç, Mıknatıs)" },
  { unit: "Dalgalar", name: "Dalgalar (Yay, Su, Ses, Deprem)" },
  { unit: "Optik", name: "Optik (Yansıma, Kırılma, Aynalar, Mercekler)" },
];

// ============== TYT KİMYA (7 Soru) - MEB 2026 ==============
const TYT_KIM: TopicDef[] = [
  { unit: "Kimya Bilimi", name: "Kimya Bilimi, Sembol ve Formüller" },
  { unit: "Atom-Periyodik Sistem", name: "Atom ve Periyodik Sistem" },
  { unit: "Kimyasal Türler", name: "Kimyasal Türler Arası Etkileşimler" },
  { unit: "Maddenin Halleri", name: "Maddenin Halleri (Katı, Sıvı, Gaz)" },
  { unit: "Doğa ve Kimya", name: "Doğa ve Kimya (Su, Hava, Toprak)" },
  { unit: "Temel Kanunlar", name: "Kimyanın Temel Kanunları" },
  { unit: "Kimyasal Hesaplamalar", name: "Kimyasal Hesaplamalar (Mol Kavramı)" },
  { unit: "Karışımlar", name: "Karışımlar" },
  { unit: "Asit-Baz-Tuz", name: "Asit, Baz, Tuz" },
  { unit: "Kimya Her Yerde", name: "Kimya Her Yerde" },
];

// ============== TYT BİYOLOJİ (6 Soru) - MEB 2026 ==============
const TYT_BIO: TopicDef[] = [
  { unit: "Canlıların Ortak Özellikleri", name: "Canlıların Ortak Özellikleri" },
  { unit: "Temel Bileşenler", name: "Canlıların Temel Bileşenleri" },
  { unit: "Hücre", name: "Hücre ve Organeller" },
  { unit: "Hücre Zarı", name: "Hücre Zarından Madde Geçişi" },
  { unit: "Sınıflandırma", name: "Canlıların Sınıflandırılması" },
  { unit: "Üreme", name: "Mitoz ve Eşeysiz Üreme" },
  { unit: "Üreme", name: "Mayoz ve Eşeyli Üreme" },
  { unit: "Kalıtım", name: "Kalıtım (Mendel Yasaları)" },
  { unit: "Ekosistem", name: "Ekosistem Ekolojisi" },
  { unit: "Çevre", name: "Güncel Çevre Sorunları" },
];

// ============== TYT TARİH (5 Soru) - MEB 2026 ==============
const TYT_TARIH: TopicDef[] = [
  { unit: "Tarih Bilimi", name: "Tarih ve Zaman" },
  { unit: "İlk Çağ", name: "İnsanlığın İlk Dönemleri" },
  { unit: "İlk Türk Devletleri", name: "İlk ve Orta Çağlarda Türk Dünyası" },
  { unit: "İslam Tarihi", name: "İslam Medeniyetinin Doğuşu ve İlk İslam Devletleri" },
  { unit: "Türk-İslam", name: "Türklerin İslamiyet'i Kabulü ve İlk Türk-İslam Devletleri" },
  { unit: "Orta Çağ", name: "Orta Çağ'da Dünya" },
  { unit: "Selçuklu", name: "Yerleşme ve Devletleşme Sürecinde Selçuklu Türkiyesi" },
  { unit: "Osmanlı Kuruluş", name: "Beylikten Devlete Osmanlı Siyaseti" },
  { unit: "Osmanlı Medeniyet", name: "Beylikten Devlete Osmanlı Medeniyeti" },
  { unit: "Osmanlı Yükselme", name: "Dünya Gücü Osmanlı" },
  { unit: "Osmanlı Teşkilat", name: "Sultan ve Osmanlı Merkez Teşkilatı" },
  { unit: "Osmanlı Toplum", name: "Klasik Çağda Osmanlı Toplum Düzeni" },
  { unit: "Osmanlı 17-18. yy", name: "Değişen Dünya Dengeleri Karşısında Osmanlı" },
  { unit: "Osmanlu 18-19. yy", name: "Değişim Çağında Avrupa ve Osmanlı" },
  { unit: "Osmanlı 19. yy", name: "Uluslararası İlişkilerde Denge Stratejisi (1774-1914)" },
  { unit: "Osmanlı 19-20. yy", name: "Devrimler Çağında Değişen Devlet-Toplum İlişkileri" },
  { unit: "Osmanlı 20. yy", name: "XX. Yüzyıl Başlarında Osmanlı Devleti ve Dünya" },
  { unit: "Kurtuluş Savaşı", name: "Milli Mücadele" },
  { unit: "Atatürk", name: "Atatürkçülük ve Türk İnkılabı" },
  { unit: "Çağdaş Türk", name: "İki Savaş Arasındaki Dönemde Türkiye ve Dünya" },
  { unit: "II. Dünya Savaşı", name: "II. Dünya Savaşı Sürecinde Türkiye ve Dünya" },
];

// ============== TYT COĞRAFYA (5 Soru) - MEB 2026 ==============
const TYT_COG: TopicDef[] = [
  { unit: "Doğa ve İnsan", name: "Doğa ve İnsan" },
  { unit: "Dünya Şekli", name: "Dünya'nın Şekli ve Hareketleri" },
  { unit: "Konum-Harita", name: "Coğrafi Konum ve Harita Bilgisi" },
  { unit: "İklim", name: "İklim Bilgisi (Atmosfer, Sıcaklık, Elemanlar)" },
  { unit: "Tektonik", name: "Dünya'nın Tektonik Oluşumu ve Jeolojik Zamanlar" },
  { unit: "İç-Dış Kuvvetler", name: "İç Kuvvetler ve Dış Kuvvetler" },
  { unit: "Kayaçlar", name: "Kayaçlar" },
  { unit: "Türkiye Yer Şekilleri", name: "Türkiye'nin Yer Şekilleri" },
  { unit: "Su-Toprak-Bitki", name: "Su, Toprak ve Bitkiler" },
  { unit: "Nüfus", name: "Nüfus (Dünya ve Türkiye)" },
  { unit: "Göç", name: "Göç" },
  { unit: "Ekonomik Faaliyetler", name: "Ekonomik Faaliyetler" },
  { unit: "Bölgeler", name: "Bölgeler (Türkiye)" },
  { unit: "Ulaşım", name: "Uluslararası Ulaşım Hatları" },
  { unit: "Çevre-Afet", name: "Çevre, Toplum ve Doğal Afetler" },
];

// ============== TYT FELSEFE (5 Soru) - MEB 2026 ==============
const TYT_FEL: TopicDef[] = [
  { unit: "Felsefenin Konusu", name: "Felsefe'nin Konusu" },
  { unit: "Bilgi Felsefesi", name: "Bilgi Felsefesi" },
  { unit: "Varlık Felsefesi", name: "Varlık Felsefesi" },
  { unit: "Ahlak Felsefesi", name: "Ahlak Felsefesi" },
  { unit: "Sanat Felsefesi", name: "Sanat Felsefesi" },
  { unit: "Din Felsefesi", name: "Din Felsefesi" },
  { unit: "Siyaset Felsefesi", name: "Siyaset Felsefesi" },
  { unit: "Bilim Felsefesi", name: "Bilim Felsefesi" },
  { unit: "Antik Felsefe", name: "İlk Çağ Felsefesi" },
  { unit: "Ortaçağ Felsefesi", name: "2. Yüzyıl - 15. Yüzyıl Felsefeleri" },
  { unit: "Modern Felsefe", name: "15-17. Yüzyıl Felsefeleri" },
  { unit: "18-19. yy Felsefe", name: "18-19. Yüzyıl Felsefeleri" },
  { unit: "20. yy Felsefe", name: "20. Yüzyıl Felsefesi" },
];

// ============== TYT DİN KÜLTÜRÜ (5 Soru) - MEB 2026 ==============
const TYT_DIN: TopicDef[] = [
  { unit: "İnanç", name: "Bilgi ve İnanç" },
  { unit: "İslam", name: "Din ve İslam" },
  { unit: "İbadet", name: "İslam ve İbadet" },
  { unit: "Değerler", name: "Gençlik ve Değerler" },
  { unit: "İslam Medeniyeti", name: "İslam Medeniyeti ve Özellikleri" },
  { unit: "Allah İnancı", name: "Allah İnancı ve İnsan" },
  { unit: "Allah'ın Varlığı", name: "Allah'ın Varlığı ve Birliği" },
  { unit: "Allah'ın İsimleri", name: "Allah'ın İsim ve Sıfatları" },
  { unit: "Kur'an ve İnsan", name: "Kur'an-ı Kerim'de İnsan ve Özellikleri" },
  { unit: "İnsan-Allah", name: "İnsanın Allah ile İrtibatı" },
  { unit: "Kur'an ve Gençler", name: "Kur'an-ı Kerim'de Gençler" },
  { unit: "Hz. Muhammed Genç", name: "Bir Genç Olarak Hz. Muhammed" },
  { unit: "Hz. Muhammed-Genç", name: "Hz. Muhammed ve Gençler" },
  { unit: "Genç Sahabiler", name: "Bazı Genç Sahabiler" },
  { unit: "Din ve Aile", name: "Din ve Aile" },
  { unit: "Din-Kültür-Sanat", name: "Din, Kültür ve Sanat" },
  { unit: "Din ve Çevre", name: "Din ve Çevre" },
  { unit: "Din-Sosyal Değişim", name: "Din ve Sosyal Değişim" },
  { unit: "Din-Ekonomi", name: "Din ve Ekonomi" },
  { unit: "Din-Sosyal Adalet", name: "Din ve Sosyal Adalet" },
  { unit: "Ahlak", name: "Ahlaki Tutum ve Davranışlar" },
  { unit: "İslam Yorumları", name: "İslam Düşüncesinde İtikadi, Siyasi ve Fıkhi Yorumlar" },
];

// ============== AYT MATEMATİK (30 Soru) - MEB 2026 11+12 ==============
const AYT_MAT: TopicDef[] = [
  // 11. sınıf
  { unit: "11 - Trigonometri", name: "Yönlü Açılar ve Birim Çember" },
  { unit: "11 - Trigonometri", name: "Trigonometrik Fonksiyonlar (Sin, Cos, Tan, Cot)" },
  { unit: "11 - Trigonometri", name: "Trigonometrik Oranlar ve Geniş Açılar" },
  { unit: "11 - Trigonometri", name: "Kosinüs Teoremi ve Sinüs Teoremi" },
  { unit: "11 - Trigonometri", name: "Trigonometrik Fonksiyonların Grafikleri" },
  { unit: "11 - Trigonometri", name: "Ters Trigonometrik Fonksiyonlar" },
  { unit: "11 - Trigonometri", name: "Toplam-Fark ve Çarpım-Toplam Formülleri" },
  { unit: "11 - Trigonometri", name: "Trigonometrik Denklemler" },
  { unit: "11 - Fonksiyonlar", name: "Fonksiyonlarda Uygulamalar (Bileşke, Ters)" },
  { unit: "11 - Fonksiyonlar", name: "İkinci Dereceden Fonksiyonlar ve Parabol" },
  { unit: "11 - Denklem-Eşitsizlik", name: "Denklem ve Eşitsizlik Sistemleri" },
  { unit: "11 - Sayma-Olasılık", name: "Permütasyon, Kombinasyon, Binom" },
  { unit: "11 - Sayma-Olasılık", name: "Olasılık (Koşullu, Bayes, Ağaç Diyagramı)" },
  { unit: "11 - İstatistik", name: "Veri, İstatistik, Korelasyon, Regresyon" },
  // 12. sınıf
  { unit: "12 - Üstel-Logaritma", name: "Üstel Fonksiyonlar ve Logaritma" },
  { unit: "12 - Diziler", name: "Diziler (Aritmetik, Geometrik, Limitleri)" },
  { unit: "12 - Limit", name: "Limit ve Süreklilik" },
  { unit: "12 - Limit", name: "Sonsuz Limitler ve Belirsizlikler" },
  { unit: "12 - Türev", name: "Türev Tanımı ve Türev Alma Kuralları" },
  { unit: "12 - Türev", name: "Zincir Kuralı ve Bileşke Fonksiyonun Türevi" },
  { unit: "12 - Türev", name: "Türevin Geometrik Yorumu (Teğet, Normal)" },
  { unit: "12 - Türev Uygulamaları", name: "Türevin Uygulamaları (Max-Min, Eğri Çizimi)" },
  { unit: "12 - İntegral", name: "Belirsiz İntegral" },
  { unit: "12 - İntegral", name: "Belirli İntegral ve Alan Hesabı" },
  { unit: "12 - İntegral", name: "İntegralin Hacim ve Diğer Uygulamaları" },
];

// ============== AYT GEOMETRİ (10 Soru) - MEB 2026 11+12 ==============
const AYT_GEO: TopicDef[] = [
  { unit: "11 - Doğru Analitiği", name: "Doğrunun Analitiği (Eğim, Denklem)" },
  { unit: "11 - Doğru Analitiği", name: "İki Doğrunun Açısı ve Eğim İlişkisi" },
  { unit: "11 - Doğru Analitiği", name: "Bir Doğru Parçasını Bölen Noktalar" },
  { unit: "11 - Dik İzdüşüm", name: "Dik İzdüşüm ve Uzaklık Hesapları" },
  { unit: "11 - Çember", name: "Çember ve Daire (Teğet, Kiriş, Yay)" },
  { unit: "11 - Çember Analitiği", name: "Çemberin Analitiği (Denklem, Teğet, Kuvvet)" },
  { unit: "12 - Konikler", name: "Parabol (Tanım, Denklem, Tepe)" },
  { unit: "12 - Konikler", name: "Elips (Tanım, Denklem, Odak)" },
  { unit: "12 - Konikler", name: "Hiperbol (Tanım, Denklem, Asimptot)" },
  { unit: "12 - Dönüşüm", name: "Dönüşüm Geometrisi (Öteleme, Dönme, Yansıma)" },
  { unit: "12 - Vektörler", name: "Vektörler (Toplama, Skaler-Çapraz Çarpım)" },
  { unit: "12 - Vektörler", name: "Vektörlerin Geometrik Uygulamaları" },
  { unit: "12 - Uzay Geometri", name: "Uzayda Doğru ve Düzlem" },
  { unit: "12 - Uzay Geometri", name: "Düzlemler Arası Açı ve İzdüşüm" },
  { unit: "12 - Uzay Geometri", name: "Prizmalar (Hacim, Yüzey Alanı)" },
  { unit: "12 - Uzay Geometri", name: "Piramitler (Hacim, Yüzey Alanı)" },
  { unit: "12 - Uzay Geometri", name: "Silindir, Koni ve Küre" },
  { unit: "12 - Uzay Geometri", name: "Küresel Yüzeyler ve Koordinatlar" },
];

// ============== AYT FİZİK (14 Soru) - MEB 2026 ==============
const AYT_FIZ: TopicDef[] = [
  { unit: "Vektörler-Kuvvet", name: "Vektörler ve Kuvvet" },
  { unit: "Tork-Denge", name: "Tork, Denge ve Kütle Merkezi" },
  { unit: "Basit Makineler", name: "Basit Makineler" },
  { unit: "Hareket", name: "Doğrusal Hareket (Konum, Hız, İvme)" },
  { unit: "Newton Yasaları", name: "Newton'un Hareket Yasaları" },
  { unit: "Atışlar", name: "Atışlar (Eğik, Yatay, Düşey)" },
  { unit: "İş-Güç-Enerji", name: "İş, Güç, Enerji" },
  { unit: "İtme-Momentum", name: "İtme ve Momentum" },
  { unit: "Elektrik Alan", name: "Elektrik Alan ve Potansiyel" },
  { unit: "Paralel Levhalar", name: "Paralel Levhalar ve Sığa (Kondansatör)" },
  { unit: "Manyetik Alan", name: "Manyetik Alan ve Manyetik Kuvvet" },
  { unit: "İndüksiyon", name: "İndüksiyon, Alternatif Akım, Transformatörler" },
  { unit: "Çembersel Hareket", name: "Düzgün Çembersel Hareket" },
  { unit: "Dönme-Açısal", name: "Dönme, Yuvarlanma ve Açısal Momentum" },
  { unit: "Kütle Çekim", name: "Kütle Çekim ve Kepler Yasaları" },
  { unit: "Basit Harmonik", name: "Basit Harmonik Hareket" },
  { unit: "Dalga Mekaniği", name: "Dalga Mekaniği" },
  { unit: "Atom Fiziği", name: "Atom Fiziğine Giriş ve Radyoaktivite" },
  { unit: "Modern Fizik", name: "Modern Fizik" },
  { unit: "Modern Fizik Uyg.", name: "Modern Fiziğin Teknolojideki Uygulamaları" },
];

// ============== AYT KİMYA (13 Soru) - MEB 2026 ==============
const AYT_KIM: TopicDef[] = [
  { unit: "Modern Atom", name: "Modern Atom Teorisi" },
  { unit: "Gazlar", name: "Gazlar" },
  { unit: "Sıvı Çözeltiler", name: "Sıvı Çözeltiler ve Çözünürlük" },
  { unit: "Kimyasal Tepkimelerde Enerji", name: "Kimyasal Tepkimelerde Enerji" },
  { unit: "Tepkime Hızı", name: "Kimyasal Tepkimelerde Hız" },
  { unit: "Kimyasal Denge", name: "Kimyasal Tepkimelerde Denge" },
  { unit: "Asit-Baz Dengesi", name: "Asit-Baz Dengesi" },
  { unit: "Çözünürlük Dengesi", name: "Çözünürlük Dengesi" },
  { unit: "Elektrokimya", name: "Kimya ve Elektrik (Elektrokimya)" },
  { unit: "Karbon Kimyası", name: "Karbon Kimyasına Giriş (Organik Kimya)" },
  { unit: "Organik Kimya", name: "Organik Kimya (Fonksiyonel Gruplar, Bileşikler)" },
  { unit: "Organik Tepkimeler", name: "Organik Kimya Tepkimeleri" },
  { unit: "Enerji Kaynakları", name: "Enerji Kaynakları ve Bilimsel Gelişmeler" },
];

// ============== AYT BİYOLOJİ (13 Soru) - MEB 2026 ==============
const AYT_BIO: TopicDef[] = [
  { unit: "Sinir Sistemi", name: "Sinir Sistemi" },
  { unit: "Endokrin Sistem", name: "Endokrin Sistem" },
  { unit: "Duyu Organları", name: "Duyu Organları" },
  { unit: "Destek-Hareket", name: "Destek ve Hareket Sistemi" },
  { unit: "Sindirim", name: "Sindirim Sistemi" },
  { unit: "Dolaşım-Bağışıklık", name: "Dolaşım ve Bağışıklık Sistemi" },
  { unit: "Solunum", name: "Solunum Sistemi" },
  { unit: "Boşaltım", name: "Üriner Sistem (Boşaltım)" },
  { unit: "Üreme-Embriyonik", name: "Üreme Sistemi ve Embriyonik Gelişim" },
  { unit: "Komünite Eko.", name: "Komünite Ekolojisi" },
  { unit: "Popülasyon Eko.", name: "Popülasyon Ekolojisi" },
  { unit: "Genden Proteine", name: "Genden Proteine (Nükleik Asitler, Protein Sentezi)" },
  { unit: "Enerji Dönüşümü", name: "Canlılarda Enerji Dönüşümleri (Fotosentez, Solunum, Kemosentez)" },
  { unit: "Bitki Biyolojisi", name: "Bitki Biyolojisi" },
  { unit: "Canlılar-Çevre", name: "Canlılar ve Çevre" },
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
  ...buildTopics("tyt-matematik", "TYT", TYT_MAT),
  ...buildTopics("tyt-geometri", "TYT", TYT_GEO),
  ...buildTopics("tyt-fizik", "TYT", TYT_FIZ),
  ...buildTopics("tyt-kimya", "TYT", TYT_KIM),
  ...buildTopics("tyt-biyoloji", "TYT", TYT_BIO),
  ...buildTopics("tyt-tarih", "TYT", TYT_TARIH),
  ...buildTopics("tyt-cografya", "TYT", TYT_COG),
  ...buildTopics("tyt-felsefe", "TYT", TYT_FEL),
  ...buildTopics("tyt-din", "TYT", TYT_DIN),
];

export const AYT_TOPICS: Topic[] = [
  ...buildTopics("ayt-matematik", "AYT", AYT_MAT),
  ...buildTopics("ayt-geometri", "AYT", AYT_GEO),
  ...buildTopics("ayt-fizik", "AYT", AYT_FIZ),
  ...buildTopics("ayt-kimya", "AYT", AYT_KIM),
  ...buildTopics("ayt-biyoloji", "AYT", AYT_BIO),
];

// Subject topic counts güncelle
SUBJECTS.turkce.totalTopics = TYT_TURKCE.length;
SUBJECTS["tyt-matematik"].totalTopics = TYT_MAT.length;
SUBJECTS["tyt-geometri"].totalTopics = TYT_GEO.length;
SUBJECTS["tyt-fizik"].totalTopics = TYT_FIZ.length;
SUBJECTS["tyt-kimya"].totalTopics = TYT_KIM.length;
SUBJECTS["tyt-biyoloji"].totalTopics = TYT_BIO.length;
SUBJECTS["tyt-tarih"].totalTopics = TYT_TARIH.length;
SUBJECTS["tyt-cografya"].totalTopics = TYT_COG.length;
SUBJECTS["tyt-felsefe"].totalTopics = TYT_FEL.length;
SUBJECTS["tyt-din"].totalTopics = TYT_DIN.length;
SUBJECTS["ayt-matematik"].totalTopics = AYT_MAT.length;
SUBJECTS["ayt-geometri"].totalTopics = AYT_GEO.length;
SUBJECTS["ayt-fizik"].totalTopics = AYT_FIZ.length;
SUBJECTS["ayt-kimya"].totalTopics = AYT_KIM.length;
SUBJECTS["ayt-biyoloji"].totalTopics = AYT_BIO.length;

export const ALL_TOPICS: Topic[] = [...TYT_TOPICS, ...AYT_TOPICS];

// SAY alanı için 15 kritik ders
export const SAY_CRITICAL_SUBJECTS: string[] = [
  "turkce",
  "tyt-matematik",
  "tyt-geometri",
  "ayt-matematik",
  "ayt-geometri",
  "tyt-fizik",
  "ayt-fizik",
  "tyt-kimya",
  "ayt-kimya",
  "tyt-biyoloji",
  "ayt-biyoloji",
  "tyt-tarih",
  "tyt-cografya",
  "tyt-felsefe",
  "tyt-din",
];

// Haftalık ders dağılımı yüzdesi (yaz kampı için, SAY ağırlıklı)
export const SAY_DISTRIBUTION: Record<string, number> = {
  "turkce": 7,
  "tyt-matematik": 18,
  "tyt-geometri": 4,
  "ayt-matematik": 22,
  "ayt-geometri": 6,
  "tyt-fizik": 4,
  "ayt-fizik": 14,
  "tyt-kimya": 4,
  "ayt-kimya": 12,
  "tyt-biyoloji": 3,
  "ayt-biyoloji": 9,
  "tyt-tarih": 1,
  "tyt-cografya": 1,
  "tyt-felsefe": 1,
  "tyt-din": 0,
};
