# YKS Rota - 2026 YKS Hazırlık Asistanı

Oğlunuz için kişisel YKS çalışma asistanı. SAY alanına özel, 12. sınıf öğrencileri için tasarlandı.

## Özellikler

- **Canlı Geri Sayım** — YKS 2026 sınavına kalan süre (20-21 Haziran 2026)
- **Hedef Takibi** — SAY puanı, sıralama, üniversite, bölüm
- **Konu Takibi** — 2026 MEB müfredatına göre 233 konu (TYT + AYT SAY)
- **Yaz Kampı** — 12 haftalık önceden yüklenmiş program (Haziran-Eylül 2026)
- **Haftalık Program** — Ders, konu, tekrar, deneme, video kategorili
- **Pomodoro Timer** — 25 dk çalışma + 5 dk mola, sesli uyarı, ortam sesleri
- **Deneme Analizi** — TYT+AYT netleri, puan tahmini, trend grafikleri, radar chart
- **İstatistikler** — Günlük/haftalık çalışma süresi, ders dağılımı, verimlilik skoru
- **Rozet Sistemi** — 18 rozet (seri, konu, pomodoro, deneme, özel)
- **Veli Paneli** — 4 haneli PIN korumalı, haftalık özet, motivasyon mesajları
- **PWA** — Telefona uygulama gibi yüklenebilir, offline çalışır
- **LocalStorage** — Tüm veriler tarayıcıda, hesap gerekmez

## Teknoloji

- **Next.js 16** (App Router, Turbopack, Server/Client Components)
- **React 19.2**
- **TypeScript 5** (strict)
- **Tailwind CSS v4**
- **Zustand** (state + localStorage persist)
- **Recharts** (grafikler)
- **Framer Motion** (animasyonlar)
- **Lucide React** (ikonlar)
- **date-fns** (tarih yardımcıları, Türkçe locale)

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # production server
```

## Deploy

[Vercel](https://vercel.com) için optimize edildi. Repo'yu bağlayın, otomatik deploy olur.

## Veri Yedekleme

Ayarlar → JSON İndir ile tüm veriler yedeklenebilir. Tarayıcı verilerini silersen yedek olmadan kaybolur.

## Lisans

Kişisel kullanım için.
