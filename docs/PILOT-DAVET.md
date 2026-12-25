# Quantro Classroom — Pilot Davet Paketi, Niyet Mektubu (LOI) ve 4 Haftalık Müfredat

Bu doküman; lise (Fen / Teknoloji), üniversite (Fizik / Bilgisayar / Elektrik-Elektronik) ve bilim merkezi eğitmenlerine doğrudan gönderilmeye hazır pilot davet e-postası, kurumsal niyet mektubu taslağı ve 4 haftalık ders eşleştirmesini içerir.

> **İlke:** Quantro'nun çekirdek simülatörü ve `quantro` SDK'sı **MIT lisanslı açık kaynaktır**. Pilot süresince Classroom paneli ücretsizdir; kurum veya öğrencilerden kurulum ya da bulut hesabı talep edilmez (tarayıcıda doğrudan çalışır).

---

## 1. Öğretmen / Öğretim Üyesi Pilot Davet E-postası

**Konu:** Ücretsiz 4 Haftalık Kuantum Laboratuvarı Pilot Daveti — Quantro Classroom

Sayın [Ad Soyad / Hocam],

[Kurum Adı]'nda yürüttüğünüz [Ders / Kulüp Adı] çalışmaları kapsamında, öğrencilerinizin **tarayıcı üzerinden kurulumsuz** gerçek kuantum devreleri kurup ölçebileceği, **Quantro Classroom** pilotuna sizi davet etmek istiyoruz.

Quantro, MIT lisanslı açık kaynak Python/JavaScript kuantum çekirdeği üzerine kurulu bir **Open-Core eğitim platformudur**. Öğrenciler 13 etkileşimli deney modülünde (toplam 65 doğrulanabilir araştırma görevi) çalışır; ilerleme raporlarını tek kodla size iletir. Siz de sınıf tablosundan ödev tamamlama oranlarını, toplam çalışma süresini ve CSV çıktısını anında alırsınız.

**Pilot kapsamında sunduklarımız (4 hafta · tamamen ücretsiz):**
- 1 sınıf kodu ve sınırsız öğrenci katılımı (`quantro-1.vercel.app/classroom.html`)
- Aşağıda özeti yer alan 4 haftalık hazır müfredat (MOD-01 → MOD-13)
- Her modül için Python / OpenQASM 2.0 kod çıktısı ve doğrulanabilir SVG devre/oturum kartları
- Pilot sonunda 30 dakikalık geri bildirim görüşmesi ve kurumunuza özel teşekkür/katılım özeti

İlginizi çekerse bu e-postaya *"Pilot için uygundur"* şeklinde kısa bir yanıt vermeniz yeterli; sınıf kodunuzu aynı gün içinde oluşturup paylaşabiliriz.

Canlı önizleme: https://quantro-1.vercel.app/quantro-lab.html  
Sınıf paneli: https://quantro-1.vercel.app/classroom.html  
Açık kaynak depo: https://github.com/quantro11/quantro

Saygılarımızla,  
**Quantro Ar-Ge Ekibi**  
İletişim: https://quantro-1.vercel.app/iletisim.html

---

## 2. Kurumsal Niyet Mektubu (LOI) Taslağı — TÜBİTAK / Hibe Başvuruları İçin

> *[Kurum Antetli Kâğıdı veya Resmî E-posta Metni]*

**Tarih:** [GG.AA.YYYY]  
**Konu:** Quantro Classroom Pilot İş Birliği Niyet Mektubu

İlgili Makama,

[Kurum / Bölüm / Fakülte Adı] olarak, Quantro Ar-Ge tarafından geliştirilen açık kaynak kuantum eğitim ve laboratuvar platformu (**Quantro Lab & Classroom**) ile yürütülecek **4 haftalık pilot eğitim uygulamasına** gönüllü olarak katılma niyetimizi beyan ederiz.

Pilot kapsamında yaklaşık **[Örn: 25–40]** öğrencinin; süperpozisyon, dolanıklık (Bell/GHZ durumları), kuantum anahtar dağıtımı (BB84) ve kuantum rastgelelik doğrulama konularında tarayıcı tabanlı uygulamalı ödevler yapması planlanmaktadır.

Bu mektup herhangi bir mali yükümlülük veya bağlayıcı satın alma taahhüdü doğurmaz; yalnızca eğitim içeriğinin saha doğrulaması ve geri bildirim paylaşımı amacıyla düzenlenmiştir.

**İlgili Eğitmen / Yönetici:** [Ad Soyad, Ünvan]  
**Kurum / Bölüm:** [Kurum Adı]  
**E-posta:** [kurumsal@eposta.edu.tr]  
**İmza:** \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

---

## 3. 4 Haftalık Uygulamalı Müfredat Eşleştirmesi (MOD-01 .. MOD-13)

| Hafta | Tema | Önerilen Modüller | Laboratuvar Çıktısı | Classroom Teslim Kriteri |
| --- | --- | --- | --- | --- |
| **Hafta 1** | Kuantum Rastgelelik ve Süperpozisyon | **MOD-01** (QRNG), **MOD-09** (Bloch Küresi) | K=16 ki-kare uyum testi (df=15), Rabi salınımı ve T₁/T₂ gözlemi | En az 6/10 görev + oturum süresi ≥ 30 dk |
| **Hafta 2** | Dolanıklık ve Kuantum Devreler | **MOD-02** (2–4 Kübit Composer), **MOD-08** (Kuantum Işınlanma) | Bell `\|Φ⁺⟩` / GHZ-3 / Grover devresi, OpenQASM 2.0 + HD SVG devre kartı | En az 7/10 görev + 1 adet SVG devre kartı |
| **Hafta 3** | Kuantum Kripto ve Dalga Mekaniği | **MOD-04** (BB84 QKD), **MOD-11** (Tünelleme), **MOD-12** (Çift Yarık) | Eve dinleme tespiti (QBER), WKB geçirim katsayısı, `V² + D² ≤ 1` deneyi | En az 8/15 görev + QBER yorumu |
| **Hafta 4** | İleri Konular & Araştırma Projesi | **MOD-05** (Heisenberg), **MOD-10** (Dekolerans), **MOD-13** (Kuantum Yürüyüşü), **MOD-03 / 06 / 07** (Astrofizik) | Seçmeli mini araştırma raporu ve `arastirma.html` tarayıcı benchmark kıyası | Toplam ≥ 25/65 görev + CSV sınıf raporu |

---

## 4. Hızlı Pilot Başlangıç Kontrol Listesi

1. **Veritabanı (İsteğe Bağlı Kalıcılık):** Supabase SQL Editor'de `supabase-classroom.sql` ve `supabase-lab-archive.sql` dosyalarını bir kez çalıştırın (çalıştırılana kadar sistem güvenli yerel/bellek modunda da çalışır).
2. **İlk 3 Hedef Kurum:** 1 Fen/Anadolu Lisesi fizik zümresi, 1 üniversite kuantum/fizik öğrenci kulübü, 1 mühendislik seçmeli ders öğretim üyesi seçin.
3. **Ölçüm Metrikleri:** İlk 4 haftada yalnızca gerçek kullanım verisi kaydedin — (a) katılan benzersiz öğrenci sayısı, (b) öğrenci başına tamamlanan görev sayısı, (c) ortanca oturum süresi, (d) öğretmen NPS / geri bildirimi.
