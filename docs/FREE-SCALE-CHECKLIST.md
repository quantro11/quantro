# Quantro — \$0 Ücretsiz Ölçeklendirme Kontrol Listesi

Bu rehber **hiçbir ücret ödemeden** Quantro'nun trafik, bot ve veritabanı dayanıklılığını maksimum seviyeye çıkarmak için sırayla uygulanacak adımları içerir.

## 1. Depo İçinde Uygulananlar (Tamamlandı — \$0)
- **Edge CDN Önbelleği (`s-maxage` + `stale-while-revalidate`):**
  - `/api/health`: `s-maxage=10, stale-while-revalidate=20`
  - `/api/lab-archive` (`GET`): `s-maxage=15, stale-while-revalidate=60`
  - `/api/classroom` (`GET`): `s-maxage=10, stale-while-revalidate=30`
  - `/api/anu`: `s-maxage=3, stale-while-revalidate=15` (`?fresh=1` hariç)
- **Veritabanı Sorgu Optimizasyonu:** Seçici kolon projeksiyonu (`select=...`), `limit`/`offset` sayfalama ve `module_id` filtresi.
- **İstek Boyut Koruması:** `lab_experiments.payload` için `8 KB` API sınırı (`HTTP 413`).
- **Service Worker Bant Genişliği Tasarrufu (`sw.js v1.23.0`):** JS/CSS statik dosyaları `stale-while-revalidate` stratejisiyle sunulur (tekrar eden ziyaretçilerde Vercel bant genişliğini **~%75** azaltır).
- **Veritabanı İndeks & Boyut Kısıt SQL'i:** [supabase-scale-indexes.sql](../supabase-scale-indexes.sql).

## 2. Dış Servislerde \$0 ile Açılacak 3 Büyük Çarpan (MEB Ağı Dışında)
1. **Cloudflare Free Plan (Özel Domain bağlandığında):**
   - Sınırsız DDoS koruması, ücretsiz WAF kuralları, ücretsiz CDN önbelleği (Vercel Hobby 100 GB sınırını büyük ölçüde hafifletir).
2. **Cloudflare Turnstile (Ücretsiz, Sınırsız):**
   - `classroom.html` (`POST /api/classroom`) ve `lab-archive` formlarına görünmez bot doğrulaması ekleyerek spam saldırılarını \$0'a engeller.
3. **Upstash Redis Free Tier (10.000 komut/gün):**
   - Birden fazla Vercel serverless container arasında **küresel IP rate limit** ve paylaşımlı **ANU entropi tamponu** sağlar.

## 3. İsteğe Bağlı Veritabanı Güçlendirme (10 Saniye)
Kişisel ağınızdan `mzlludkzkddxbbcrjmfu` SQL Editor'ünde [supabase-scale-indexes.sql](../supabase-scale-indexes.sql) dosyasını çalıştırarak kapsayıcı indeksleri ve JSON boyut sınırlarını aktif edin.
