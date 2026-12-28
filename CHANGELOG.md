# Changelog

Tüm önemli değişiklikler bu dosyada not edilir. Format: [Keep a Changelog](https://keepachangelog.com/tr/1.1.0/),
sürüm: [SemVer](https://semver.org/).

## 1.8.0 — 2026-12-28

### Eklenen
- **Çoklu Simülatör Motoru (`quantro-backends.js`, `quantro-mps.js`):**
  - `FastStatevector` (`Float64Array`, ≤14 kübit, `GHZ-10` ~0.6 ms)
  - Aaronson–Gottesman CHP `StabilizerTableau` (50–256 kübit Clifford, `GHZ-50` canlı benchmark)
  - 1D `MPSState` tensör ağı simülatörü (`GHZ-32` bağ boyutu `χ=2`, `<8 KB` bellek)
  - Depolarizan + okuma NISQ gürültü kanalı ve Auto-Transpiler (`SWAP→3×CX`, `CCX→15-kapı`, derinlik/CX sayımı)
- **8-Kübit Composer v2 (`lab/tool-2.js`):** 13 kapı, canlı Bloch mini küreleri (`S(ρ)`), genlik/faz diskleri, adım inceleyici, NISQ gürültü kaydırıcısı, `Ctrl+Z/Y`, URL permalink, `OpenQASM 2.0` / `Qiskit SamplerV2` / `Google Cirq` / `Colab (.ipynb)` / `HD SVG` dışa aktarım.
- **Quantum Frontier Studio (`qec.html`):** Canlı 3-kübit Bit-Flip QEC sendrom çözücü, Richardson Zero-Noise Extrapolation (ZNE), 32Q+ MPS arayüzü ve çoklu sağlayıcı donanım modeli kıyası (IBM / IonQ / AWS Braket).
- **Eğitim & Kurumsallık:** Quantro Classroom MVP (`classroom.html`, `/api/classroom`), Öğretmen Merkezi (`ogretmen.html`, 10 haftalık müfredat + `?embed=1` LMS iframe + renk körü dostu mod), 39 kavram doğrulama quizi (`lab/quiz-data.js`), Canlı Rasathane (`index.html`).
- **TRL-8/9 Operasyon & Yönetişim:** Canlı sistem durumu sayfası (`status.html`), `CITATION.cff`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `docs/TRL8-UYUM-DOSYASI.md`, `docs/TRL9-ISLETME-VE-OLCEKLEME.md`, `docs/ERCIYES-PILOT-DOSYASI.md`, `docs/PRE-POST-TEST.md`, `load/k6-quantro.js`.
- **Canlı Supabase Kalıcılığı:** `classrooms`, `classroom_submissions` ve `lab_experiments` tabloları RLS aktif olarak üretim veritabanına alındı (`"source":"supabase"`).

### Düzeltilen
- `js/qtr-platform.js` `setLangDirect` / `app.js` `window.setLang` senkronizasyonu.
- `js/classroom.js` boş `localStorage` `TypeError` hatası ve mobil tablo/KPI düzeni.
- `js/qec-studio.js` `MPSState` kurucu operatör önceliği hatası.
- `scripts/verify-nebula.mjs` & `scripts/verify-no-white.mjs` tek sabit `hero-canvas` uyumu.

## 1.7.1 — 2026-09-20

### Eklenen
- **ESLint** (flat config): düğüm/test tarafında sıkı kurallar; HTML içindeki
  inline `<script>` gövdeleri için `npm run lint:html` (JSON-LD/importmap hariç).
  Gerçek ölü kod temizlendi (`pathToFileURL` importu, `dropFirstRule`,
  kullanılmayan döngü değişkeni). `no-unused-vars` düğüm/testte **hata**dır;
  tarayıcıda klasik-script global sınırı nedeniyle bilinçli kapalı.
- **Prettier 3** (`npm run format` / `format:check`) — tüm JS/CSS biçimlendi.
- **API referans dokümanı** `docs/api.md` (README'e bağlandı).
- **Elle üretim deploy** `.github/workflows/deploy.yml` (Actions'ta
  workflow_dispatch; push üretim zaten Vercel Git entegrasyonuyla otomatik).
- health/stats/newsletter için **10 birim test** (`test/api-extra.test.js`);
  coverage job'ı artık push'ta da çalışır.

### Değişen
- `eslint` 10 → **9** (Node 18 CI uyumu); `playwright` 1.63; `prettier` 3.9.

## 1.7.0 — 2026-09-20

### Notlar (canlı durum)
- **Supabase yeniden çevrimiçi** — proje DNS'i döndü, mevcut Vercel env
  (`SUPABASE_SERVICE_ROLE_KEY` vb.) ile backend tam aktif: `/api/health` → `ok`,
  RSS yazıları backend'den, yorum/beğeni/iletişim canlı.
- `GITHUB_TOKEN` env eklendi — `/api/stats` özel repoyu auth ile okuyor.
- **Repo artık public** (`Lennebraha38/quantro`) — yıldız/fork sayacı gerçek veri;
  `perf.yml` `PSI_API_KEY` yokken atlanacak şekilde dayanıklılaştırıldı.
- `blog-articles/` üretime dahil (lambda yedekleri + `X-Robots-Tag: noindex`).
- **npm paketi yayında** — `quantro-js@1.0.0` npm registry'de (`dist-tags.latest`),
  stats objesi gerçek paket verisini gösteriyor (indirme sayacı npm tarafından
  gecikmeli dolar; registry yedeği canlı sürümü gösterir).
- **Kalan (kullanıcı)**: `sql/supabase-newsletter.sql`'i sentinel dashboard SQL
  editor'de çalıştırıp `newsletters` tablosunu oluştur (şu an bellek kuyruğu +
  `persisted:false`).

### Eklendi
- **Blog statikleştirme** — `scripts/gen-blog.mjs` + üretilen `blog-static.js`
  (3 yazı × 8 dil, `window.blogStatic`). Blog içeriği artık Supabase olmadan
  kaynaktan; Supabase yalnızca yorum/beğeni/sayı geliştirmesi. `npm run blog:static`.
- **API degrade toleransı** — `api/_lib.js` (`supabaseAvailable`), `api/feed.js`
  (RSS, arka plan kapalıyken blog-articles'tan üretir, asla 500), yeni
  `api/health.js` (canlılık), `api/stats.js` (GH + npm + blog sayacı), `api/newsletter.js`
  (5/15 dk rate-limit, kalıcılıksız yuvalama). `sql/supabase-newsletter.sql`.
- **Ayrı iletişim sayfası** `iletisim.html` — ContactPage/Organization/Breadcrumb
  JSON-LD, 3 kanal (e-posta/GitHub/Instagram), label'li form, 48 saat yanıt notu;
  tüm sayfalardaki `İletişim` nav'ı ona bağlandı.
- **SEO/E-E-A-T/UX** — index: FAQPage JSON-LD + `#sss`, düzeltilmiş SearchAction
  (`/blog.html?q={search_term_string}`), `#basari` istatistik widget'ı, bülten
  formu (+`newsletter_subscribe` GA4), `c.resp` yanıt süresi, `ft.ai` AI ifşası,
  `EXT` çeviri bloğu (SSS/istatistik/bülten). Blog: tek H1, skip-link, breadcrumb,
  BlogPosting JSON-LD, kart/yanıt formunda label/aria, `?q=` arama + `blog_search`.
- **Küresel CSS** — `css/base.css`: `.vh,.skip-link,.crumbs,.faq-*, .stat-*`
  yardımcı sınıfları; alt sayfalara görünür breadcrumb + Organization/Breadcrumb
  JSON-LD (hakkimizda/arastirma/simulasyon/lab/iletisim).
- **Altyapı** — `robots.txt` AI botlarına açık, `llms.txt`, markalı `404.html`,
  `/favicon.ico` redirect, `scripts/gen-sitemap.mjs` (deterministik lastmod),
  `scripts/links.mjs` (kırık bağlantı denetimi; `npm run links`), CI adımları,
  `.github/workflows/uptime.yml` (6 saatte bir canlılık + otomatik arıza kaydı).

### Güvenlik
- **qtr-admin.html XSS** — `esc()` kaçışı `rowPost`/`rowMsg`/`rowCom` içindeki tüm
  kullanıcı içeriklerine + onclick id'lerine uygulandı; skip-link eklendi.

### Değişti
- `package.json` script'leri: `blog:static`, `sitemap`, `links`; `check` artık
  build + test + links. `.env.local`dan Vercel OIDC token kaldırıldı (yerel kimlik
  dışarıda tutulur).
- **Hobby 12 fonskiyon sınırı** — `health`/`stats`/`newsletter` uçları
  `apifns/` altına taşındı ve `api/[...path].js` catch-all yönlendirici üzerinden
  servis ediliyor (fonksiyon sayısı 12 altına indi); diğer API'ler değişmedi.
- `sw.js` shell: `/iletisim.html` + `/blog-static.js` eklendi, `quantro-v1.12.0`.

## 1.6.0 — 2026-09-19

### Eklendi
- **Başarılar bölümü** (`index.html#basari`) — 3 savunulabilir "ilk" iddiası:
  açık kaynak (MIT) çok araçlı set · canlı kuantum rastgelelik (ANU) · 8 dilli
  araç seti + blog. `app.js`'de 8 dile çevrildi.
- README'ye **"Savunulabilir ilk iddiaları"** bölümü (niş + kanıt zinciri).

### Değişti
- Riskli genel iddialar kaldırıldı (savunulamaz): "Türkiye'de İlk · 13 Araç",
  "Türkiye'nin ilk interaktif kuantum araç seti" → niş/savunulabilir ifadelere
  çevirildi (index, lab hero/badge/intro, tüm `lab/i18n-*.js` + fallback HTML).

## 1.5.0 — 2026-09-19

### Eklendi
- **İçerik çevirisi 8 dile tamamlandı** — `blog-articles/*.<lang>.md` artık
  tr/en/fr/es/it/ru/ko/ar (3 yazı × 8 dil = 24 dosya); arayüz + içerik aynı
  `qlang` ile hizalanıyor. Import: `node tools/import-blog.mjs` (24 satır i18n).

## 1.4.0 — 2026-09-19

### Eklendi
- **Blog içerik i18n (TR→EN)** — `blog-articles/*.<lang>.md` yapısı (TR kaynak +
  EN çeviri); `blog_posts_i18n` tablosu (`supabase-blog-i18n.sql`), import:
  `tools/import-blog.mjs`; istemcide `blog-localize.js` ile aktif dille birleştirme
  (çeviri yoksa TR fallback). Arama, tarih, okuma süresi ve tüm kart/buton
  metinleri dile bağlandı; dil değişince içerik yeniden render edilir.
- **PageSpeed metrikleri** — `scripts/metrics.mjs` Alan (CrUX/field) + Lab
  (Lighthouse) toplar, POOR alan metriğinde exit 1; `npm run metrics:field`.
- **Gece performans CI** — `.github/workflows/perf.yml` (cron + push + manual),
  secret `PSI_API_KEY`.
- **Kapsam yükseldi** — satır %87.56 · dal %81.91 · fonksiyon %91.24 (eşiklerin üstü).

### Değişti
- Birim testleri 39 → 44 (`test/localize.test.js`: pickLang, localizePost,
  formatDate, readTime).

## 1.3.0 — 2026-09-19

### Eklendi
- **Yönetim paneli i18n (TR/EN)** — `admin-i18n.js`; giriş, kenar çubuğu,
  istatistikler, form etiketleri/butonları ve dinamik liste butonları
  (Sil/Onayla) çevrilir, `qlang` ile senkron. Sistem güvenlik mesajları TR kalır.
- **CWV ölçümü** — E2E içinde `fcp/lcp/cls` hedefi: FCP/LCP < 4000 ms,
  CLS < 0.1 (index + blog). Sınır ihlalinde test kızar.
- Admin: `#langbtn` (üst çubuk) ile TR/EN geçişi; script `sw.js` SHELL'ine eklendi.

## 1.2.0 — 2026-09-19

### Eklendi
- **Kalan kalite açıkları**:
  - `test/api-handlers.test.js` → 15 API handler testi (auth/comments/blog, mock fetch); toplam 39 birim testi.
  - `scripts/coverage.mjs` → kapsam eşiği zorlaması (satır 80% · dal 75% · fonksiyon 85%); `npm run test:coverage` eşik altında exit 1.
  - **Blog arayüzü i18n** — `blog-i18n.js`, ana site ve lab ile aynı `qlang`/`#langbtn` üzerinden 8 dil + RTL (Arapça); blog yazılarının kendisi TR kalır.
  - **İstemci hata raporlama** — `api/report.js` + `app.js` global error hook + `supabase-errors.sql`; bağımlılıksız, fail-safe.

### Değişti
- E2E 9 → 10 senaryo (blog dil değişimi).

## 1.1.0 — 2026-09-19

### Eklendi
- **Kalite/Mühendislik paketi**:
  - `package.json` + `package-lock.json` → GitHub Actions (Node 18/20/22) artık
    `npm ci` → `npm run build` → `npm test` ile çalışır.
  - `scripts/build.mjs`: bağımlılıksız build/bütünlük kontrolü — tüm HTML
    referanslarını diske karşı doğrular (112 referans), `vercel.json`'u parser eder.
  - Birim testleri: `test/quantro.test.js` (kuantum simülatör: X/H/CX/Bell/GHZ, seeded PRNG)
    + `test/_lib.test.js` (JWT, tamper/expired, rate-limiter, auth, scrypt).
  - **E2E test** (`test/e2e.test.js`, Playwright + gerçek Chromium): sayfa render,
    lab 13 araç, QRNG sim akışı, tarayıcı içi QuantumCircuit API, admin giriş,
    PWA, i18n dil değişimi ve kalıcılık.
  - **Coverage**: `npm run test:coverage` (Node ≥20), CI'da PR bazlı job.
  - `README.md`, `LICENSE` (MIT), `.gitignore`, `CHANGELOG.md`, `CONTRIBUTING.md`.

### Değişti
- CSS çoğaltması kaldırıldı: blog/lab/admin sayfalarındaki inline `<style>`
  blokları `css/base.css` + sayfaya özel dosyalara taşındı (**−810 satır**).
- KVKK çerez onayı ve `prefers-reduced-motion` tek kaynakta (`css/base.css`).
- `insta/onizleme.html` kırık referansları düzeltildi (`insta/…` → `../insta/…`).
- Service Worker önbelleği `quantro-v1.11.0`; yeni CSS dosyaları shell'e eklendi.
- `quantro-lab.html` JSON-LD: "9 araç" → "13 araç" (tutarlılık).

### Güvenlik
- CSP'den `unsafe-eval` kaldırıldı (E2E: sıfır ihlal doğrulandı).
- Admin şifresi artık plaintext karşılaştırılmıyor; `scrypt` türevi anahtar
  üzerinden timing-safe karşılaştırılıyor (`verifyAdminPassword`).

### Notlar
- Blog sayfası ve yönetim paneli Türkçe'dir (bilinen kapsam). Ana site ve Lab
  8 dilde uluslararasıdır.

## 1.0.0 — ilk stabil sürüm

Statik site + Vercel Serverless: 13 lab aracı, kuantum simülatör, BB84,
blog CMS, admin panel, PWA, 8 dil i18n, Supabase/RLS, KVKK çerez onayı.