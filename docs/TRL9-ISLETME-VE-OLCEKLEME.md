# Quantro — TRL-9 İşletme, Çoklu Kurum Ölçekleme ve Sürdürülebilirlik El Kitabı

**Sürüm:** `1.8.0` · **Tarih:** 2026-12-28 · **Lisans:** MIT Açık Kaynak

> **Dürüst TRL Beyanı:** TRL-9 yalnızca kod ve dokümanla *ilan edilmez*; birden fazla bağımsız kurumda tekrarlı dönemler boyunca kesintisiz kullanım, ölçülebilir gelir/proje sürdürülebilirliği ve bağımsız akademik/dış doğrulamayla *kanıtlanır*. Bu dosya, TRL-9 operasyonuna hazır olmak için gereken tüm iş modeli, yönetişim, ölçüm ve yayın altyapısını tanımlar.

---

## 1. Open-Core Sürdürülebilirlik ve Fiyatlandırma Modeli

| Katman | Hedef Kitle | Fiyat Modeli | Kapsam |
| --- | --- | --- | --- |
| **Topluluk (MIT)** | Öğrenciler, bağımsız araştırmacılar | **0 TL / sonsuza kadar açık** | 13 Lab modülü, 65 görev, 39 quiz, 8Q Composer v2, 50Q Clifford, 32Q MPS, QEC/ZNE Studio, Python & JS SDK |
| **Kampüs / Classroom** | Liseler, üniversite bölümleri, kulüpler | **Pilot ücretsiz** · sonrası yıllık kurum lisansı *(bütçeleme kurum büyüklüğüne göre teklif)* | Çoklu sınıf yönetimi, özel ödev setleri, LMS (`?embed=1`) entegrasyon desteği, dönem sonu Hake etki raporu ve öncelikli destek |
| **Kurumsal Ar-Ge** | Ar-Ge merkezleri, teknopark firmaları | **Proje / SLA bazlı** | Adanmış bulut kurulumu, özel QRNG/PQC entegrasyonu, kurumsal eğitim atölyesi, ortak TÜBİTAK/AB projeleri |

---

## 2. Çoklu Kurum Self-Servis Kurulum Akışı (10–25+ Üniversite)

Kurucu darboğazı olmadan yeni bir kurumun **15 dakikada** devreye alınması:
1. Eğitmen `ogretmen.html` üzerinden 10 haftalık ders akışını inceler ve isterse Moodle/Canvas `<iframe>` kodunu (`?embed=1`) kopyalar.
2. Eğitmen `classroom.html` üzerinden sınıf kodunu (`QTR-XXXX`) oluşturur; veri doğrudan canlı Supabase (`public.classrooms`) tablosuna yazılır.
3. Öğrenciler **hesap açmadan** Lab görevlerini ve 39 quizi çözer, rumuz veya öğrenci numarasıyla teslim eder.
4. Dönem başında ve sonunda `docs/PRE-POST-TEST.md` uygulanır; Hake kazanç katsayısı `g` hesaplanır.
5. Dönem sonunda eğitmen **tek tıkla CSV not çizelgesi** ve **PDF rapor** alır.

---

## 3. Gerçek TRL-9 Kanıt SQL Sorguları (Supabase Dashboard)

Yatırımcı, TÜBİTAK veya kurum raporlarında **sıfır şişirme, gerçek veri** göstermek için doğrudan Supabase SQL Editor'de çalıştırılacak sorgular:

```sql
-- 1) Aktif sınıf ve benzersiz kurum sayısı
SELECT
  COUNT(*) AS toplam_sinif,
  COUNT(DISTINCT NULLIF(TRIM(institution), '')) AS benzersiz_kurum
FROM public.classrooms;

-- 2) Toplam öğrenci teslimi, ortalama görev ve aktif süre
SELECT
  COUNT(*) AS toplam_teslim,
  COUNT(DISTINCT (class_code, student_name)) AS benzersiz_ogrenci,
  ROUND(AVG(missions_done)::numeric, 2) AS ort_gorev,
  SUM(minutes_spent) AS toplam_dakika
FROM public.classroom_submissions;

-- 3) Aylık büyüme ve tekrarlı kullanım kohortu
SELECT
  date_trunc('month', submitted_at) AS ay,
  COUNT(DISTINCT class_code) AS aktif_sinif,
  COUNT(*) AS teslim_sayisi
FROM public.classroom_submissions
GROUP BY 1
ORDER BY 1 DESC;
```

---

## 4. Yönetişim, Sürdürülebilirlik ve Bus-Factor Planı

- **Sürümleme:** SemVer (`MAJOR.MINOR.PATCH`). Her sürüm `CHANGELOG.md` dosyasında kayıtlanır ve GitHub Actions CI (`Node 18/20/22`, `Python 3.11`, `Playwright E2E/CSP/404/Nebula/Soak`) kapılarından geçmeden `main` dalına alınmaz.
- **Güvenlik ve Kesinti İzleme:** Herkese açık [status.html](https://quantro-1.vercel.app/status.html) sayfası + `.github/workflows/uptime.yml` otomatik sağlık kontrolleri + `SECURITY.md` sorumlu bildirim süreci.
- **Tek Kişilik Riski Azaltma:**
  1. Tüm mimari, kurulum ve kurtarma adımları depoda yazılı (`README.md`, `docs/api.md`, `docs/TRL8-UYUM-DOSYASI.md`).
  2. Pilot sürecinde Erciyes Üniversitesi veya topluluktan en az **1 yardımcı geliştirici / maintainer** yetkilendirilmesi hedeflenir.
  3. Kurumsal süreklilik için MIT lisansı sayesinde herhangi bir kurum sistemi kendi altyapısında (Vercel + Supabase veya statik sunucu) bağımsız olarak barındırabilir.
- **Üç Aylık Bakım Takvimi:**
  - Her ay: `status.html` + `npm audit` + `claims.yml` kanıt doğrulaması
  - Her çeyrek: Supabase yedek geri yükleme (DR) tatbikatı + `load/k6-quantro.js` yük testi + bağımlılık güncellemesi

---

## 5. Akademik Yayın Taslağı (`physics.ed-ph` / TFD / IEEE EDUCON)

İlk pilot verisi toplandıktan sonra **gerçek sayılarla** doldurulmak üzere makale iskeleti:
1. **Başlık:** *Quantro: Zero-Install, Open-Core Browser Platform for Quantum Computing, Error Correction, and Astrophysics Education*
2. **Özet:** Kurulum maliyeti ve tek-satıcı kilitlenmesi problemleri; çoklu motor mimarisi (`FastSV`, 50Q Clifford, 32Q MPS, QEC/ZNE).
3. **Yöntem:** Erciyes Üniversitesi / pilot kurum kohortunda `N` öğrenci, 4–10 haftalık uygulama, `PRE-POST-TEST.md` ön/son test.
4. **Bulgular:** Hake normalize kazanç `g`, görev tamamlama oranı, tarayıcı benchmark sonuçları (`GHZ-10`, `GHZ-50`, `GHZ-32 MPS`).
5. **Tekrarlanabilirlik:** MIT GitHub deposu, `CITATION.cff` ve Zenodo DOI arşivi.

---

## 6. TRL-9 Kapanış Kapısı Kontrol Listesi

- [x] Çoklu simülatör çekirdeği (`FastStatevector`, `50Q Clifford`, `32Q MPS`, QEC, ZNE, Transpiler)
- [x] Open-Core Classroom + 10 haftalık öğretmen müfredatı + `?embed=1` LMS gömme
- [x] Canlı üretim veritabanı (`"source":"supabase"` + RLS aktif)
- [x] Herkese açık canlı durum sayfası (`status.html`) & `uptime.yml`
- [x] Açık kaynak yönetişim & atıf (`LICENSE`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `CITATION.cff`)
- [x] Kurumsal uyum dosyası (`TRL8-UYUM-DOSYASI.md`) ve yük testi (`load/k6-quantro.js`)
- [ ] **Saha Kanıtı 1:** En az 3 → 10 bağımsız kurumda aktif dönem içi kullanım (gerçek SQL raporu)
- [ ] **Saha Kanıtı 2:** En az 1 yayımlanmış pilot etki raporu / hakemli bildiri (gerçek Hake `g`)
- [ ] **Saha Kanıtı 3:** En az 3 tekrarlı gelir / lisans veya resmî kamu/üniversite proje sözleşmesi
- [ ] **Saha Kanıtı 4:** Çekirdek ekipte ≥ 2 aktif maintainer ve Zenodo DOI arşivi
