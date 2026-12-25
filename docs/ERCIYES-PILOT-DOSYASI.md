# Quantro × Erciyes Üniversitesi — Kurumsal Pilot & TRL-8 Ortak Doğrulama Dosyası

**Geliştirici:** Quantro Ar-Ge (Kayseri) · **Lisans:** MIT Açık Kaynak  
**Canlı Platform:** https://quantro-1.vercel.app  
**Sınıf Paneli:** https://quantro-1.vercel.app/classroom.html  
**Öğretmen Merkezi:** https://quantro-1.vercel.app/ogretmen.html  
**Frontier Studio (QEC / ZNE / MPS):** https://quantro-1.vercel.app/qec.html

---

## 1. Erciyes Üniversitesi'ne Gönderime Hazır Davet E-postası

**Konu:** Kayseri Çıkışlı Açık Kaynak Kuantum Laboratuvarı — Erciyes Üniversitesi Pilot İş Birliği Teklifi

Sayın [Unvan Ad Soyad / Hocam],

Kayseri'de geliştirilen ve MIT lisansıyla açık kaynak olarak yayımlanan **Quantro** kuantum eğitim ve araştırma platformu için, Erciyes Üniversitesi [Bölüm Adı: Fizik / Bilgisayar Müh. / Elektrik-Elektronik Müh.] bünyesinde **4 veya 10 haftalık ücretsiz bir pilot uygulama** önermek istiyoruz.

Quantro, öğrencilerin hiçbir kurulum veya bulut hesabı gerektirmeden tarayıcılarında çalıştırabildiği bir platformdur:
- **13 etkileşimli deney modülü** (65 doğrulanabilir görev + **39 kavram doğrulama quizi**)
- **8-kübit Devre Bestecisi (Composer v2)** — canlı Bloch küreleri, genlik/faz diskleri, NISQ gürültü modeli, `OpenQASM 2.0`, `IBM Qiskit SamplerV2`, `Google Cirq` ve `Colab (.ipynb)` çıktısı
- **İleri seviye çekirdek:** 50-kübit Clifford (`StabilizerTableau`), 32-kübit 1D `MPS` tensör ağı, 3-kübit **QEC hata düzeltme**, **ZNE** ve **Auto-Transpiler** (`qec.html`)
- **Quantro Classroom & Öğretmen Merkezi:** Sınıf kodu (`QTR-XXXX`), canlı öğrenci ilerleme tablosu (Supabase bulut kalıcılığı aktif), CSV not çizelgesi ve Moodle/Canvas `<iframe>` gömme (`?embed=1`)
- **Otomatik kalite doğrulaması:** 97 birim testi, Playwright E2E/CSP/404 testleri ve canlı üretim izleme

**Erciyes Üniversitesi'nden beklediğimiz yalnızca (sıfır maliyet / sıfır bağlayıcı satın alma):**
1. Seçmeli bir ders, laboratuvar oturumu veya öğrenci kulübünde (ör. ~25–60 öğrenci) 4 haftalık pilot kullanım
2. Pilot başında ve sonunda ekteki **10 soruluk Ön-Test / Son-Test** uygulaması (`PRE-POST-TEST.md`)
3. Pilot sonunda aşağıda yer alan kısa **Pilot Değerlendirme Tutanağı**'nın imzalanması

Bu ortak çalışma, Kayseri'den çıkan yerli bir açık kaynak kuantum platformunun **TRL-8 akademik doğrulamasına** ve TÜBİTAK / uluslararası yayın çıktısına (ortak yazarlık/teşekkür opsiyonuyla) doğrudan katkı sağlayacaktır.

Uygun olduğunuzda 15 dakikalık kısa bir çevrim içi veya kampüs içi demo yapmaktan memnuniyet duyarız.

Saygılarımızla,  
**Faruk Hilmi Akpınar — Quantro Ar-Ge (Kayseri)**  
Web: https://quantro-1.vercel.app · GitHub: https://github.com/quantro11/quantro

---

## 2. Fakülte Bazlı Ders Eşleştirme Önerileri

| Bölüm / Birim | Uygun Ders / Kulüp | Önerilen Modüller | Beklenen Çıktı |
| --- | --- | --- | --- |
| **Fen Fak. · Fizik** | Modern Fizik / Kuantum Mekaniği I-II | MOD-05, 09, 10, 11, 12, 13 + `qec.html` | WKB tünelleme, `V²+D²≤1`, Bloch T₁/T₂ & QEC raporu |
| **Mühendislik · Bilgisayar** | Kuantum Bilişim / Algoritmalar | MOD-01, 02, 04, 08 + `arastirma.html` | 8Q Composer, Qiskit/Colab `.ipynb`, GHZ-50 Clifford benchmark |
| **Mühendislik · Elektrik-Elektronik** | Sinyaller / Haberleşme / Kriptografi | MOD-01 (QRNG), MOD-04 (BB84), `qec.html` (ZNE/QEC) | Ki-kare entropi testi, QBER analizi & sendrom çözümü |
| **Erciyes Teknopark / Kulüpler** | Kuantum Atölyesi (4 Hafta) | MOD-01, 02, 04, 09 | HD SVG Devre Kartı + Classroom sertifikası |

---

## 3. Pilot Değerlendirme & TRL-8 Kabul Tutanağı (Boş Şablon)

| Alan | Değer |
| --- | --- |
| **Kurum / Fakülte / Bölüm** | Erciyes Üniversitesi / [Bölüm] |
| **Ders / Kulüp Adı** | [Ders Kodu — Adı] |
| **Pilot Tarih Aralığı** | [GG.AA.YYYY] – [GG.AA.YYYY] |
| **Katılan Öğrenci Sayısı (N)** | [ ] |
| **Tamamlanan Toplam Görev** | [ ] |
| **Ön-Test Ortalaması / Son-Test Ortalaması** | [% ] → [% ] |
| **Hake Normalize Kazanç (`g`)** | `g = (son − ön) / (100 − ön) = [ ]` |
| **Eğitmen Değerlendirmesi (1–5)** | Kurulum kolaylığı: [ ] · Teknik doğruluk: [ ] · Öğrenci ilgisi: [ ] |
| **Öneri / Tespit Edilen Eksikler** | [ ] |

**Sorumlu Öğretim Üyesi:** [Unvan Ad Soyad] · **İmza / Tarih:** \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_  
**Quantro Temsilcisi:** Faruk Hilmi Akpınar · **İmza / Tarih:** \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
