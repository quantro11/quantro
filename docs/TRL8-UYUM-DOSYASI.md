# Quantro — TRL-8 Uyum, Güvenlik, SLA ve Felaket Kurtarma (DRP) Dosyası

**Sürüm:** `v1.8` (`main` dalı) · **Tarih:** 2026-12-25 · **Konum:** Kayseri, Türkiye  
**Canlı Üretim:** https://quantro-1.vercel.app · **Depo:** https://github.com/quantro11/quantro (MIT)

> **Durum Notu (Dürüst TRL Beyanı):** Bu dosya **TRL-8 yazılım kalifikasyonu** için gereken teknik güvenlik, KVKK, yedekleme, SLA ve test altyapısını belgeler. Resmî **TRL-8 kapanışı**; pilot kurumdan (örn. Erciyes Üniversitesi) gerçek öğrenci kohortu çıktıları, yük testi raporu ve imzalı Pilot Değerlendirme Tutanağı eklendiğinde tamamlanır.

---

## 1. Sistem Mimarisi ve Veri Akış Diyagramı

```mermaid
flowchart LR
    U["Öğrenci / Öğretmen Tarayıcısı (PWA v1.21)"]
    SIM["Yerel Simülatör (FastSV / 50Q Clifford / 32Q MPS)"]
    API["Vercel Serverless API (api/[...path].js)"]
    SB["Supabase Postgres 17 (RLS Aktif)"]
    ANU["ANU QRNG (Vakum Kaynağı)"]

    U -->|"Sıfır kurulum, istemci tarafı"| SIM
    U -->|"HTTPS + CSP + HSTS"| API
    API -->|"Service Role / RLS politikaları"| SB
    API -->|"Salt-okunur entropi akışı"| ANU
```

- **Çekirdek Hesaplama:** Tüm kuantum devreleri, 32-kübit MPS, 50-kübit Clifford, QEC ve ZNE hesaplamaları **kullanıcının kendi tarayıcısında** çalışır; öğrenci devre verisi sunucuya gönderilmek zorunda değildir.
- **API Katmanı:** Vercel Hobby 12 fonksiyon sınırını korumak için yardımcı uçlar `api/[...path].js` altında birleştirilmiştir (`/api/health`, `/api/stats`, `/api/newsletter`, `/api/zenai`, `/api/grid`, `/api/lab-archive`, `/api/classroom`).

---

## 2. KVKK (6698 Sayılı Kanun) & GDPR Veri Envanteri

| Tablo | Toplanan Alanlar | Amaç | Kişisel Veri Düzeyi | Saklama & Silme |
| --- | --- | --- | --- | --- |
| `public.classrooms` | `code`, `title`, `teacher_name`, `institution`, `modules` | Sınıf kodu üretme ve müfredat eşleştirme | Düşük (kurumsal ad) | Dönem sonu / talep üzerine silme |
| `public.classroom_submissions` | `class_code`, `student_name`, `student_ref`, `missions_done`, `minutes_spent`, `module_breakdown` | Öğretmen ödev takibi ve CSV not çizelgesi | Düşük–Orta (rumuz veya okul no kullanılabilir) | Sınıf silindiğinde `ON DELETE CASCADE` |
| `public.lab_experiments` | `author`, `title`, `module_id`, `payload`, `missions_done`, `minutes_spent` | İsteğe bağlı herkese açık deney paylaşımı | Düşük (takma ad önerilir) | Talep üzerine kayıt silme |

- **Zorunlu Hesap Yok:** Öğrenciden e-posta, şifre, telefon, T.C. kimlik veya ödeme bilgisi **toplanmaz**.
- **Çerez Onayı:** Google Analytics yalnızca kullanıcı açık onay verdiğinde (`qc_consent.a === true`) yüklenir.
- **Veri Sahibi Hakları:** İlgili kişi `iletisim.html` üzerinden kayıt silme veya dışa aktarma talebi oluşturabilir (hedef yanıt süresi: ≤ 48 saat).

---

## 3. Teknik Güvenlik Kontrolleri

- **HTTP Güvenlik Başlıkları (`vercel.json`):** Sıkı `Content-Security-Policy` (Playwright CI tarafından `'unsafe-eval'` olmadan doğrulanır), `HSTS`, `X-Frame-Options: DENY` (gömülebilir tek sayfa: `?embed=1` kontrollü LMS akışı).
- **Veritabanı Güvenliği:** Tüm 3 üretim tablosunda (`classrooms`, `classroom_submissions`, `lab_experiments`) **Row Level Security (RLS)** aktif ve doğrulandı; `CHECK` kısıtları ile alan uzunluğu ve sayısal aralıklar zorlanır.
- **API Korumaları:** IP bazlı `rateLimiter`, `honeypot` spam alanı, kapı/JSON beyaz listeleme (`sanitizePayload`, `sanitizeBreakdown`), XSS kaçışı (`esc()`), admin girişinde `scrypt` parola doğrulama ve HMAC imzalı süreli token.
- **Kod & Bağımlılık Denetimi:** Her `push` işleminde GitHub Actions üzerinde `ESLint`, `Prettier`, inline HTML script lint, `npm audit --omit=dev` ve `ruff` (Python SDK) zorunlu olarak geçer.

---

## 4. SLA Hedefleri ve Yedekleme / Felaket Kurtarma (DRP)

| Metrik | Hedef | Mevcut Mekanizma |
| --- | :---: | --- |
| **Erişilebilirlik (Uptime)** | **≥ %99.5 / ay** | Vercel CDN + Supabase yönetilen Postgres |
| **İstemci Çevrimdışı Süreklilik** | **%100 (13 Lab modülü)** | Service Worker PWA (`sw.js v1.21.0`, 18 HTML) |
| **Yedekleme (RPO)** | **≤ 7 gün** (pilot döneminde ≤ 24 saat) | Haftalık `pg_dump` / Supabase CSV + öğretmen JSON/CSV çıktısı |
| **Kurtarma Süresi (RTO)** | **≤ 2 saat** | Şema dosyaları idempotent (`supabase-classroom.sql`, `supabase-lab-archive.sql`) |
| **Veritabanı Kesintisi Davranışı** | **Graceful Degradation** | Supabase erişilemezse `/api/classroom` ve `/api/lab-archive` yerel/bellek moduna düşer; ders kesintiye uğramaz |

### Kurtarma Prosedürü (Runbook)
1. `GET /api/health` uç noktasını kontrol edin (`site`, `supabase`, `anu`).
2. `supabase` alanı bozulmuşsa yeni/sağlıklı Postgres örneğinde `supabase-classroom.sql` ve `supabase-lab-archive.sql` dosyalarını çalıştırın (idempotent).
3. En güncel CSV/JSON yedeğini `classrooms`, `classroom_submissions` ve `lab_experiments` sırasıyla içe aktarın.
4. `GET /api/lab-archive` çıktısında `"source":"supabase"` doğrulamasını yapın.

---

## 5. Yük Testi ve Kalifikasyon Doğrulama Kriterleri

- Yük testi betiği: `load/k6-quantro.js` (200 eşzamanlı sanal öğrenci senaryosu).
- Kabul eşikleri:
  - `http_req_failed < 0.01` (%1 altı hata)
  - `http_req_duration p(95) < 800 ms` (`/api/health`, `/api/lab-archive`, `/api/classroom`)
  - `npm run test:e2e` ve `97/97` birim testi %100 yeşil
- **TRL-8 Kapanış Kontrol Listesi:**
  - [x] Canlı Supabase RLS tabloları aktif (`"source":"supabase"` doğrulandı — 2026-12-25)
  - [x] CI/CD kalite kapıları %100 yeşil (Run `51770773731`)
  - [x] `k6` yük testi betiği hazır (`load/k6-quantro.js`)
  - [x] Pre/Post-Test ölçüm seti hazır (`docs/PRE-POST-TEST.md`)
  - [ ] Pilot kurumdan gerçek `k6` raporu ve **imzalı Pilot Değerlendirme Tutanağı**
  - [ ] En az 50+ gerçek öğrencinin ön-test / son-test (Hake kazanç `g`) verisi
