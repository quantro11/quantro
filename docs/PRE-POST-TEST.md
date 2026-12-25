# Quantro Pilot — Ön-Test / Son-Test Ölçüm Seti (Hake Kazanç `g`)

TRL-8 akademik etki doğrulaması için pilotun **1. haftasında (ön-test)** ve **son haftasında (son-test)** aynı 10 soru uygulanır. Öğrenme kazanımı fizik eğitimi standardı olan **Hake normalize kazanç katsayısı** ile raporlanır:

$$g = \frac{\text{Son Test (\%)} - \text{Ön Test (\%)}}{100 - \text{Ön Test (\%)}}$$

- `g < 0.30`: Düşük kazanç · `0.30 ≤ g < 0.70`: Orta kazanç · `g ≥ 0.70`: Yüksek kazanç (aktif öğrenme standardı).

---

## Sorular (10 × 10 = 100 Puan)

1. **(MOD-01 · QRNG)** K = 16 kutulu tekdüze bir dağılımda ki-kare (χ²) serbestlik derecesi kaçtır?  
   A) 14  B) **15**  C) 16  D) 17
2. **(MOD-09 · Bloch)** `|+⟩ = (|0⟩ + |1⟩)/√2` durumu Bloch küresinde hangi eksen üzerindedir?  
   A) +z  B) −z  C) **+x**  D) +y
3. **(MOD-02 · Dolanıklık)** Bell durumu `|Φ⁺⟩` içinde tek bir kübitin indirgenmiş yoğunluk matrisi entropisi `S(ρ₀)` kaç bittir?  
   A) 0  B) 0.5  C) **1.0**  D) 2.0
4. **(MOD-02 · Clifford)** Gottesman–Knill teoremine göre polinom zamanda klasik olarak simüle edilemeyen, evrensellik sağlayan kapı hangisidir?  
   A) H  B) S  C) CNOT  D) **T**
5. **(MOD-04 · BB84)** Eve tüm fotonlarda yakala-yeniden-gönder saldırısı yaparsa beklenen QBER oranı nedir?  
   A) %0  B) %11  C) **%25**  D) %50
6. **(MOD-08 · Işınlanma)** Kuantum ışınlamada Alice'in Bob'a göndermesi gereken klasik bit sayısı kaçtır?  
   A) 0  B) 1  C) **2**  D) Sonsuz
7. **(MOD-11 · Tünelleme)** Bariyer kalınlığı `L` arttığında WKB geçirim katsayısı nasıl değişir?  
   A) Doğrusal artar  B) **Üstel azalır (`e^(-2κL)`)**  C) Değişmez  D) Karesel artar
8. **(MOD-12 · Çift Yarık)** Girişim görünürlüğü `V` ve yol ayırt edilebilirliği `D` arasındaki bağıntı nedir?  
   A) `V + D = 10`  B) **`V² + D² ≤ 1`**  C) `V·D ≥ 1`  D) `V = D`
9. **(MOD-13 · Yürüyüş)** `t` adım sonunda kuantum yürüyüşünün yayılım ölçeği (`σ`) nedir?  
   A) `log(t)`  B) `√t`  C) **`t` (balistik)**  D) `t²`
10. **(QEC · Hata Düzeltme)** 3-kübit Bit-Flip kodunda `Z₀Z₁ = −1, Z₁Z₂ = −1` (sendrom `11`) ölçümü hangi kübitte `X` hatası olduğunu gösterir?  
    A) `q0`  B) **`q1`**  C) `q2`  D) Hata yoktur

---

## Cevap Anahtarı
`1-B · 2-C · 3-C · 4-D · 5-C · 6-C · 7-B · 8-B · 9-C · 10-B`

## Anonim CSV Kayıt Başlığı
```csv
rumuz,bolum,on_test_yuzde,son_test_yuzde,gorev_tamamlanan,sure_dk
```
