# Quantro 13 Modül Bilimsel Doğrulama Kaydı

Bu kayıt, modüllerin eğitim amaçlı modellerini açıklar. “Doğru çalışıyor” kararı ancak test, kaynak ve alan uzmanı incelemesi tamamlandıktan sonra verilir.

## Ortak doğrulama standardı

Her modül için:

1. Kullanılan formül veya algoritma açıkça yazılır.
2. Birim sistemi ve normalizasyon belirtilir.
3. En az bir bilinen referans değerle karşılaştırılır.
4. Sınır durumları ve hatalı girdiler test edilir.
5. “Eğitim modeli” ile “gerçek fiziksel deney/ölçüm” ayrılır.
6. Kaynak, sürüm ve inceleyen kişi/tarih kaydedilir.

## Modül matrisi

| # | Modül | Mevcut model/algoritma | Doğrulama ihtiyacı | Durum |
|---:|---|---|---|---|
| 1 | ANU kuantum rastgelelik | ANU proxy, doğrudan kaynak ve fallback zinciri; aralık üretimi | ANU yanıtı, fallback etiketi, modulo bias ve API kesintisi testi | İnceleme gerekli |
| 2 | Kübit devre simülatörü | Durum vektörü, H/X/Y/Z/RY, CX/CZ, Bell/GHZ, örnekleme | Matris referansları, norm korunumu, Bell/GHZ olasılıkları, seed tekrarlanabilirliği | Çekirdek testli |
| 3 | Evren yaşı/genişleme | Friedmann integrali; Ωr, Ωm, ΩΛ ve H₀ girdileri | Planck referans değerleri, birim dönüşümleri, açık/kapalı/düz evren sınırları | İnceleme gerekli |
| 4 | BB84 | Alice/Bob baz seçimi, sift edilmiş anahtar, Eve dalı ve hata oranı | QBER beklenen değeri, yeterli örneklem, rastgelelik kaynağı ve saldırı modeli | İnceleme gerekli |
| 5 | Heisenberg belirsizliği | Normalize edilmiş Δx·Δp ≈ ħ/2 modeli | Normalizasyonun ekranda açıklanması, Gaussian varsayımı ve birim testi | Eğitim modeli |
| 6 | Kara delik termodinamiği | Schwarzschild yarıçapı, Hawking sıcaklığı, entropi formülleri | SI birimleri, kB kullanımı, Güneş kütlesi referansı ve aşırı değerler | Alan incelemesi gerekli |
| 7 | Doppler/kızıla kayma | λobs = λ₀(1+z), relativistik hız ve H₀ tabanlı yaklaşık uzaklık | Kozmolojik uzaklık ile düşük-z yaklaşımının ayrılması | Eğitim modeli |
| 8 | Kuantum ışınlanma | Dolaşıklık devresi, Pauli düzeltmesi, örnekleme | Bilgi aktarımı ile madde aktarımının ayrımı; klasik kanal varsayımı | İnceleme gerekli |
| 9 | Bloch küresi | θ/φ → α|0⟩ + eⁱᵠβ|1⟩ ve küre koordinatları | Normalizasyon, kutup/ekvator durumları ve faz gösterimi | Çekirdek testli |
| 10 | Schrödinger kedisi/dekoherens | Olasılık p, ANU/fallback rastgeleliği ve gözlem sonrası durum | Düşünce deneyi ile fiziksel decoherence ayrımı; olasılık testi | Eğitim modeli |
| 11 | Kuantum tünelleme | Dikdörtgen bariyer için aktarım olasılığı; E<V ve E>V dalları | Formülün normalize birimleri, klasik limit, E≈V sürekliliği | Alan incelemesi gerekli |
| 12 | Çift yarık | Tek-parçacık örnekleme, sinc² zarfı ve cos² girişim terimi | Yoğunluk normalizasyonu, slit parametreleri, gözlem/sampling ayrımı | İnceleme gerekli |
| 13 | Kuantum yürüyüşü | İki yönlü genlik güncellemesi ve konum olasılık dağılımı | Uniterlik, toplam olasılık=1, bias sınırları ve klasik karşılaştırma | İnceleme gerekli |

## Özellikle düzeltilmesi gereken noktalar

- ANU verisi alınamadığında kullanılan kaynak ekranda “gerçek kuantum veri” gibi gösterilmemelidir.
- `Math.random()` kullanılan eğitim dalları ile kuantum/fiziksel kaynak kullanılan dallar kullanıcıya ayrılmalıdır.
- Fizik formüllerinde kullanılan normalize birimler, yaklaşık modeller ve geçerlilik aralıkları her modülde görünür olmalıdır.
- BB84, teleportasyon ve kuantum yürüyüşü için “gerçek donanım deneyi” değil “klasik yazılım simülasyonu” ifadesi kullanılmalıdır.
- Kara delik entropisi ve kozmolojik uzaklık gibi sonuçlar alan uzmanı tarafından gözden geçirilmeden araştırma sonucu olarak sunulmamalıdır.

## Kabul kriteri

Bir modül 95+ bilimsel güven puanı alabilmek için: kaynak bağlantısı, birim/formül açıklaması, en az üç otomatik test, bir bilinen referans sonuç ve alan uzmanı inceleme kaydı içermelidir.
