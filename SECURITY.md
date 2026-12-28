# Güvenlik Politikası (SECURITY.md)

Quantro projesi olarak akademik kurumların, öğrencilerin ve geliştiricilerin güvenliğini ciddiye alıyoruz.

## Desteklenen Sürümler

| Sürüm | Durum |
| --- | --- |
| `1.8.x` (`main` canlı üretim) | Aktif destek ve güvenlik yamaları |
| `< 1.8.0` | Desteklenmiyor — lütfen en güncel sürüme geçin |

## Güvenlik Açığı Bildirimi

**Lütfen güvenlik açıklarını herkese açık GitHub Issue olarak paylaşmayın.**

Bunun yerine:
1. GitHub **Security → Advisories → Report a vulnerability** üzerinden özel bildirim açın, **veya**
2. [iletisim.html](https://quantro-1.vercel.app/iletisim.html) üzerinden `[GÜVENLİK]` başlığıyla iletin.

### Yanıt Süresi Hedefleri (SLA)
- **İlk geri dönüş:** En geç **48 saat**
- **Kritik açık değerlendirmesi ve geçici önlem:** En geç **72 saat**
- **Yama yayını:** Kritik için ≤ **7 gün**, orta/düşük için ≤ **30 gün**

## Kapsam ve Güvenli Liman (Safe Harbor)
- **Kapsam içi:** `https://quantro-1.vercel.app`, `/api/*`, `quantro.js`, `quantro-backends.js`, `quantro-mps.js`, `python/quantro/`, Supabase RLS politikaları.
- **Kapsam dışı:** Üçüncü taraf servisler (ANU QRNG, Google Analytics), hizmet reddi (DoS/DDoS) testleri, canlı öğrenci/sınıf verilerine yetkisiz erişim veya veri değiştirme.
- İyi niyetli ve orantılı güvenlik araştırmalarına karşı yasal işlem başlatılmaz.

## Üretim Güvenlik Özeti
- Tüm veritabanı tablolarında (`classrooms`, `classroom_submissions`, `lab_experiments`) **RLS aktiftir**.
- Sıkı `Content-Security-Policy` (Playwright CI tarafından `'unsafe-eval'` olmadan doğrulanır), `HSTS`, `X-Frame-Options: DENY`.
- Yönetici oturumlarında `scrypt` parola doğrulama ve HMAC imzalı süreli token kullanılır.
- Öğrencilerden e-posta, şifre, telefon veya T.C. kimlik numarası toplanmaz.
