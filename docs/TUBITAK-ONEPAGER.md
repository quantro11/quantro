# Quantro — Open-Core Kuantum Eğitim & Deney Platformu (Tek Sayfa Özet)

> **Hazırlık:** TÜBİTAK 1512 (BiGG) / 2209-A / Teknopark Ön Kuluçka / Üniversite Pilot Görüşmeleri  
> **Kurucu:** Faruk Hilmi AKPINAR · Kayseri, Türkiye  
> **Canlı Platform:** https://quantro-1.vercel.app  
> **Açık Kaynak Depo:** https://github.com/quantro11/quantro (`MIT`)  
> **Paket:** `quantro-js` (npm) · `quantro` (Python)

---

## 1. Problem
Türkiye'de lise ve üniversite düzeyinde kuantum bilişim ve kriptografi öğretimi büyük ölçüde **kurulum zorluğu, yabancı dil bariyeri ve teorik PDF sunumlarına** sıkışmış durumda. Mevcut global araçlar (Qiskit, PennyLane, Cirq) araştırmacı odaklıdır; öğretmenlerin tek linkle sınıf yönetebileceği, ödev atayabileceği ve ilerleme ölçebileceği **Türkçe, kurulumsuz, doğrulanabilir** bir laboratuvar altyapısı bulunmamaktadır.

## 2. Çözüm (Mevcut, Çalışan Ürün)
Quantro, tarayıcıda **sıfır kurulumla** çalışan **Open-Core** bir kuantum eğitim ve deney platformudur:
- **Quantro Lab (13 Derin Enstrüman · 65 Doğrulanabilir Görev):** Her modül 30+ dakikalık senaryo, 250 noktalı parametre tarayıcı (CSV), teori hesaplayıcı, canlı Python SDK kodu ve Markdown rapor üretir.
- **4-Kübit Quantum Composer (`MOD-02`):** Sürükle-bırak + tıklamalı `H, X, Y, Z, S, T, Ry, CNOT, CZ` kapıları, hazır `Bell`, `GHZ-3/4`, `Deutsch-Jozsa`, `Grover |11⟩` algoritmaları, kesin indirgenmiş yoğunluk matrisi entropisi $S(\rho_0)$, **OpenQASM 2.0** ve **HD SVG Devre Kartı** dışa aktarımı.
- **Quantro Classroom (`classroom.html`):** Eğitmen sınıf kodu açar (`QTR-XXXX`), 13 modülden ödev atar, öğrenci ilerlemelerini canlı tabloda görür ve **CSV Not Çizelgesi / PDF Rapor** alır.
- **Canlı Rasathane & Doğrulama Kültürü:** `/api/anu` canlı vakum osiloskobu (dürüst Web Crypto yedeğiyle), tarayıcı içi canlı benchmark (`arastirma.html`), `verify-claims.mjs` ile kendi iddialarını makineyle denetleme ve **82+ otomatik test**.

## 3. Neden Şimdi & Savunulabilir Hendek (Moat)
*"İlk Türkçe açık kaynak paket"* olmak bir **başlangıç avantajıdır**, tek başına hendek değildir. Kalıcı hendek üç katmanda kurulacaktır:
1. **Müfredat & Sınıf Ağı (Switching Cost):** Öğretmenlerin `Quantro Classroom` üzerinden kurdukları sınıf, ödev ve değerlendirme geçmişi.
2. **Türkçe & 8 Dilli Açık Kaynak Topluluk:** `TR/EN/FR/ES/IT/RU/KO/AR` tam çeviri + `MIT` çekirdek ile düşük müşteri edinme maliyeti (PLG).
3. **Kurumsal Uzantı (QRNG & PQC Yol Haritası):** Üçüncü taraf ANU proxy bağımlılığını aşarak NIST SP 800-90B doğrulamalı yerli entropi/kriptografi API hattı.

## 4. Open-Core Gelir Modeli
| Katman | Hedef Kitle | Fiyat / Model | Kapsam |
| :--- | :--- | :--- | :--- |
| **Topluluk (MIT)** | Öğrenci, geliştirici | Ücretsiz | 13 Lab modülü, 4-kübit Composer, SDK, HD devre kartı |
| **Classroom (Pilot → Pro)** | Lise, üniversite, kulüp | Kurum başı yıllık lisans | Sınıf/ödev yönetimi, CSV/PDF rapor, müfredat rehberi |
| **Kurumsal Ar-Ge / API** | Siber güvenlik, Ar-Ge | SLA / proje bazlı | Doğrulanabilir QRNG/PQC entegrasyonu, atölye & danışmanlık |

## 5. 90 Günlük Ölçülebilir Hedefler (KPI)
- **Gün 1–30:** `supabase-classroom.sql` ve `supabase-lab-archive.sql` canlıya alınması; 3 pilot okul / üniversite kulübü görüşmesi.
- **Gün 31–60:** İlk 100 aktif öğrencinin `Quantro Classroom` üzerinden gerçek görev göndermesi; öğretmen geri bildirimleriyle sınav/ödev modu iyileştirmesi.
- **Gün 61–90:** En az 3 kurumdan pilot/niyet mektubu (LOI) + TÜBİTAK 1512 (BiGG) / Teknopark Ön Kuluçka resmi başvurusu.

## 6. Doğrulanabilir Kanıt Bağlantıları
- **Makine Doğrulama Çıktısı:** `data/claims-evidence.json` (`node scripts/verify-claims.mjs`)
- **Rakip / Öncül Sanat Taraması:** `data/prior-art.json` (`node scripts/prior-art-scan.mjs --check`)
- **npm Yayını:** https://www.npmjs.com/package/quantro-js
- **Test & GRID Doğrulama:** `npm test` · `npm run test:grid` · `npm run test:glsl`
