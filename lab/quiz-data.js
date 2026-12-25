/* ═══════════════════════════════════════════════════════════════════
   QUANTRO LAB — 39 KAVRAM DOĞRULAMA SORUSU (13 MODÜL × 3 SORU)
   Brilliant.org / IBM Quantum Learning eşdeğeri anında türetmeli quiz.
   Sıfır emoji, tam Türkçe bilimsel terminoloji.
   ═══════════════════════════════════════════════════════════════════ */
(function (global) {
  "use strict";

  const QWB_QUIZZES = {
    1: [
      {
        q: "K = 16 kutulu tekdüze bir QRNG dağılımında ki-kare (χ²) serbestlik derecesi (df) kaçtır?",
        opts: ["16", "15", "14", "17"],
        ans: 1,
        exp: "Tekdüze hipotezde toplam örneklem sayısı sabit olduğu için df = K − 1 = 16 − 1 = 15 alınır (α = 0.05 için χ² kritik ≈ 25.00).",
      },
      {
        q: "ANU kuantum rastgele sayı üreteci entropiyi hangi fiziksel süreçten elde eder?",
        opts: [
          "CPU ısı dalgalanmaları",
          "Vakum durumunun elektromanyetik alan kuadratür gürültüsü",
          "Fare hareketleri ve sistem saati",
          "LCG sözde rastgelelik algoritması",
        ],
        ans: 1,
        exp: "Vakum durumu |0⟩ bile Heisenberg belirsizliği nedeniyle sıfır-nokta elektromanyetik dalgalanmaları içerir; bunlar homodin ölçümle sayısallaştırılır.",
      },
      {
        q: "8-bitlik bir rastgele bayt dizisinde ideal Shannon entropisi yaklaşık kaç bits/byte olmalıdır?",
        opts: ["1.0 bits/byte", "4.0 bits/byte", "8.0 bits/byte", "16.0 bits/byte"],
        ans: 2,
        exp: "256 olası değerin her biri p = 1/256 olasılıkla geldiğinde H = −∑ p log₂ p = log₂(256) = 8 bits/byte olur.",
      },
    ],
    2: [
      {
        q: "Bell durumu |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 için q0 kübitinin indirgenmiş yoğunluk matrisi entropisi S(ρ₀) nedir?",
        opts: ["0 bit (saf durum)", "0.5 bit", "1.0 bit (maksimum karışık)", "2.0 bit"],
        ans: 2,
        exp: "Maksimum dolanık Bell durumunda q0 tek başına incelendiğinde ρ₀ = I/2 olur; von Neumann entropisi S = −2·(1/2)log₂(1/2) = 1.0 bittir.",
      },
      {
        q: "2-kübitlik Grover algoritması |11⟩ hedef durumunu kaç iterasyonda %100 olasılıkla bulur?",
        opts: ["1 iterasyon", "2 iterasyon", "4 iterasyon", "8 iterasyon"],
        ans: 0,
        exp: "N = 4 için başlangıç açısı sin(θ/2) = 1/√4 = 1/2 ⇒ θ = 60°. Tek oracle + yayılım dönüşü (90°) hedefi tam %100 genliğe taşır.",
      },
      {
        q: "Clifford grubunda (H, S, CNOT) yer almayan ve evrensel kuantum hesaplama için gereken kapı hangisidir?",
        opts: ["Pauli-X", "Pauli-Z", "T (π/8 faz) kapısı", "SWAP"],
        ans: 2,
        exp: "Gottesman–Knill teoremine göre yalnızca Clifford kapıları klasik olarak polinom zamanda simüle edilir; T kapısı evrenselliği sağlar.",
      },
    ],
    3: [
      {
        q: "Düz (k = 0) ΛCDM evreninde Ωₘ + Ω_Λ toplamı yaklaşık kaçtır?",
        opts: ["0.3", "0.7", "1.0", "2.0"],
        ans: 2,
        exp: "Planck gözlemleri uzayın yüksek doğrulukla düz olduğunu gösterir: Ωₘ ≈ 0.315, Ω_Λ ≈ 0.685 ⇒ Ωₘ + Ω_Λ ≈ 1.0.",
      },
      {
        q: "Hubble sabiti H₀ büyüdüğünde (sabit Ωₘ ve Ω_Λ için) hesaplanan evren yaşı nasıl değişir?",
        opts: ["Artar", "Azalır", "Değişmez", "Negatif olur"],
        ans: 1,
        exp: "t₀ ∝ 1/H₀ olduğu için daha büyük genişleme hızı daha genç bir evren yaşı üretir.",
      },
      {
        q: "Karanlık enerji (Ω_Λ > 0) evrenin genişlemesine nasıl etki eder?",
        opts: [
          "Genişlemeyi ivmelenerek hızlandırır",
          "Genişlemeyi aniden durdurur",
          "Yalnızca karadelik kütlesini artırır",
          "Kozmik mikrodalga arka planını ısıtır",
        ],
        ans: 0,
        exp: "Durum denklemi w ≈ −1 olan karanlık enerji negatif basınç yaratarak geç dönem ivmeli genişlemeye yol açar.",
      },
    ],
    4: [
      {
        q: "BB84 protokolünde Alice ve Bob'un bazları rastgele seçildiğinde yaklaşık yüzde kaçı eşleşir?",
        opts: ["%10", "%25", "%50", "%100"],
        ans: 2,
        exp: "İki ortonormal baz (Z ve X) bağımsız olarak %50 olasılıkla seçildiğinden sifting sonrası bitlerin yarısı korunur.",
      },
      {
        q: "Eve tüm fotonlara yakala-yeniden-gönder (intercept-resend) saldırısı yaparsa beklenen QBER oranı nedir?",
        opts: ["%0", "%11", "%25", "%50"],
        ans: 2,
        exp: "Eve %50 ihtimalle yanlış bazda ölçer; bu durumda Bob %50 ihtimalle yanlış sonuç alır: 0.5 × 0.5 = %25 QBER.",
      },
      {
        q: "Shor–Preskill güvenlik eşiğine göre BB84'te tek yönlü anahtar çıkarımı için tipik üst QBER sınırı nedir?",
        opts: ["~%1.1", "~%11", "~%33", "~%50"],
        ans: 1,
        exp: "Bilgi-teorik gizlilik güçlendirme ve hata düzeltme toplamı QBER ≈ %11 civarında güvenli anahtar hızını sıfıra indirir.",
      },
    ],
    5: [
      {
        q: "Heisenberg konum-momentum belirsizlik bağıntısının alt sınırı nedir?",
        opts: ["Δx·Δp ≥ ħ", "Δx·Δp ≥ ħ/2", "Δx·Δp ≥ 2ħ", "Δx·Δp = 0"],
        ans: 1,
        exp: "Robertson–Schrödinger bağıntısı [x, p] = iħ komütatöründen σ_x σ_p ≥ ħ/2 alt sınırını verir.",
      },
      {
        q: "Sıkıştırılmış (squeezed) bir Gauss dalga paketinde Δx yarıya indirilirse minimum Δp nasıl değişir?",
        opts: ["Yarıya iner", "Aynı kalır", "İki katına çıkar", "Dört katına çıkar"],
        ans: 2,
        exp: "Minimum belirsizlik durumunda Δx·Δp = ħ/2 sabit kalır; dolayısıyla Δx → Δx/2 olduğunda Δp → 2Δp olur.",
      },
      {
        q: "Minimum belirsizlik bağıntısını tam olarak doyuran temel kuantum durumu hangisidir?",
        opts: [
          "Kutu içi n=3 durumu",
          "Gauss dalga paketi (koherent durum)",
          "İki yarık maskesi",
          "Fock |2⟩ durumu",
        ],
        ans: 1,
        exp: "Koherent (Gauss) durumların Fourier dönüşümü de Gauss olduğundan Δx·Δp = ħ/2 eşitliğini sağlar.",
      },
    ],
    6: [
      {
        q: "Bir Schwarzschild kara deliğinin kütlesi 2 katına çıkarılırsa olay ufku yarıçapı (r_s) nasıl değişir?",
        opts: ["Aynı kalır", "2 katına çıkar", "4 katına çıkar", "Yarıya iner"],
        ans: 1,
        exp: "r_s = 2GM/c² formülünde olay ufku yarıçapı kütle M ile doğru orantılıdır.",
      },
      {
        q: "Hawking sıcaklığı T_H ile kara delik kütlesi M arasındaki ilişki hangisidir?",
        opts: ["T_H ∝ M", "T_H ∝ M²", "T_H ∝ 1/M", "T_H sabit"],
        ans: 2,
        exp: "T_H = ħc³/(8πGMk_B) olduğundan küçük kara delikler daha sıcak ve daha hızlı buharlaşır.",
      },
      {
        q: "Dönmeyen Schwarzschild kara deliği için en iç kararlı dairesel yörünge (ISCO) yarıçapı nedir?",
        opts: ["1 r_s", "1.5 r_s", "3 r_s (6GM/c²)", "6 r_s"],
        ans: 2,
        exp: "Foton küresi 1.5 r_s'de, kararlı en iç madde yörüngesi ISCO ise 3 r_s = 6GM/c² değerindedir.",
      },
    ],
    7: [
      {
        q: "Bir galaksiden gelen H-α çizgisinin dalga boyu durgun 656.3 nm yerine 1312.6 nm ölçülürse kırmızıya kayma z nedir?",
        opts: ["z = 0.5", "z = 1.0", "z = 2.0", "z = 3.0"],
        ans: 1,
        exp: "z = (λ_göz − λ_0) / λ_0 = (1312.6 − 656.3) / 656.3 = 1.0.",
      },
      {
        q: "Kozmolojik kırmızıya kaymada dalga boyu uzaması temel olarak neyden kaynaklanır?",
        opts: [
          "Yıldızlararası toz soğurmasından",
          "Uzay-zaman metriğinin foton yolculuğu boyunca genişlemesinden",
          "Sadece özel görelilikteki hızlanmadan",
          "Karanlık maddenin yansımasından",
        ],
        ans: 1,
        exp: "1 + z = a(t₀)/a(t_em) ilişkisi doğrudan ölçek faktörü büyümesini yansıtır.",
      },
      {
        q: "JWST'nin yüksek kırmızıya kaymalı (z > 10) galaksileri kızılötesinde gözlemesinin nedeni nedir?",
        opts: [
          "Morötesi ışığın tamamen kaybolması",
          "Kısa dalga boylu ışığın (1+z) kat uzayarak kızılötesine kayması",
          "Aynaların sadece ısı ölçmesi",
          "Atmosferik bulutlardan kaçmak",
        ],
        ans: 1,
        exp: "z = 10 için Lyman-α (121.6 nm) ışığı 121.6 × 11 ≈ 1.34 µm değerine yani yakın kızılötesine kayar.",
      },
    ],
    8: [
      {
        q: "Kuantum ışınlanma protokolünde Bob'un Alice'ten alması gereken klasik bilgi miktarı kaç bittir?",
        opts: ["0 bit", "1 bit", "2 bit", "Sonsuz bit"],
        ans: 2,
        exp: "Alice'in 4 olası Bell ölçüm sonucunu (00, 01, 10, 11) bildirmek için tam 2 klasik bit gerekir.",
      },
      {
        q: "Kuantum ışınlanma ışıktan hızlı (FTL) iletişim sağlamayı mümkün kılar mı?",
        opts: [
          "Evet, dolanıklık anlık mesaj taşır",
          "Hayır, Bob'un X/Z düzeltmeleri için 2 klasik bit şarttır",
          "Yalnızca 4 kübitle mümkündür",
          "Yalnızca vakumda mümkündür",
        ],
        ans: 1,
        exp: "Klasik 2 bit ulaşmadan Bob'un kübiti tamamen karışık (I/2) durumdadır; bu nedenle nedensellik korunur.",
      },
      {
        q: "No-Cloning teoremine göre ışınlanma tamamlandığında Alice'teki özgün durum |ψ⟩ ne olur?",
        opts: [
          "Aynen kopyalanır",
          "Bell ölçümü nedeniyle çöker ve yok olur",
          "Sadece fazı ters döner",
          "Bob'la aynı anda iki kopya oluşur",
        ],
        ans: 1,
        exp: "Bilinmeyen bir kuantum durumu kopyalanamaz; durum Bob'da yeniden kurulurken Alice'teki orijinal bilgi yok edilir.",
      },
    ],
    9: [
      {
        q: "Bloch küresinde |+⟩ = (|0⟩ + |1⟩)/√2 durumu hangi eksenin üzerinde yer alır?",
        opts: ["+z ekseni", "−z ekseni", "+x ekseni", "+y ekseni"],
        ans: 2,
        exp: "|+⟩ durumu Pauli-X operatörünün +1 özvektörüdür; Bloch vektörü (1, 0, 0) noktasıdır.",
      },
      {
        q: "T₂ dekoherans süresi ile T₁ enerji gevşeme süresi arasındaki fiziksel üst sınır nedir?",
        opts: ["T₂ ≤ 2T₁", "T₂ ≥ 10T₁", "T₂ = T₁²", "Sınır yoktur"],
        ans: 0,
        exp: "Enerji kaybı faz kaybına da neden olduğundan 1/T₂ = 1/(2T₁) + 1/T_φ ⇒ T₂ ≤ 2T₁.",
      },
      {
        q: "Bloch vektörü uzunluğu |r| < 1 olduğunda bu tek kübit durumu nasıl sınıflandırılır?",
        opts: [
          "Saf durum",
          "Karışık durum (dolanıklık veya gürültü)",
          "Sıfır durumu",
          "Klasik olmayan kübit",
        ],
        ans: 1,
        exp: "Saflık Tr(ρ²) = (1 + |r|²)/2 olduğundan |r| < 1 ⇒ Tr(ρ²) < 1 (karışık durum).",
      },
    ],
    10: [
      {
        q: "Zurek dekoherans sürecinde çevreyle etkileşim yoğunluk matrisinin hangi elemanlarını söndürür?",
        opts: [
          "Köşegen (olasılık) elemanlarını",
          "Köşegen dışı (girişim/faz) elemanlarını",
          "Yalnızca izini (trace)",
          "Hiçbir elemanını",
        ],
        ans: 1,
        exp: "Köşegen dışı ρ₀₁, ρ₁₀ elemanları kuantum girişimini taşır; çevre dolanıklığı bunları hızla sıfıra bastırır.",
      },
      {
        q: "Makroskopik bir cismin süperpozisyonu neden oda sıcaklığında gözlemlenemez?",
        opts: [
          "Newton yasaları yasaklar",
          "Dekoherans süresi (τ_D) astronomik ölçüde kısadır",
          "Kütle çekimi fazı sıfırlar",
          "Işık hızından yavaştır",
        ],
        ans: 1,
        exp: "Foton ve hava molekülü saçılmaları mikroskobik kütlelerden çok büyük τ_D⁻¹ hızlarıyla faz bilgisini siler.",
      },
      {
        q: "Bir yoğunluk matrisi ρ'nun her zaman sağlaması gereken temel özellik hangisidir?",
        opts: ["Tr(ρ) = 0", "Tr(ρ) = 1", "det(ρ) = 2", "ρ anti-hermit"],
        ans: 1,
        exp: "Toplam olasılık korunumu nedeniyle yoğunluk matrisinin izi daima Tr(ρ) = 1 olmalıdır.",
      },
    ],
    11: [
      {
        q: "Enerji E < V₀ olan bir parçacık için bariyer kalınlığı L artarsa WKB tünelleme geçirgenliği T nasıl değişir?",
        opts: [
          "Doğrusal artar",
          "Üstel olarak azalır (e^(−2κL))",
          "Değişmez",
          "Salınım yaparak artar",
        ],
        ans: 1,
        exp: "Yasaklı bölgedeki dalga fonksiyonu e^(−κx) biçiminde söndüğünden T ≈ e^(−2κL) ile üstel düşer.",
      },
      {
        q: "Taramalı Tünelleme Mikroskobu (STM) atomik çözünürlüğü hangi özelliğe borçludur?",
        opts: [
          "Işığın kırınımına",
          "Tünelleme akımının mesafeye üstel duyarlılığına",
          "Manyetik rezonansa",
          "Klasik sürtünmeye",
        ],
        ans: 1,
        exp: "Uç-yüzey mesafesindeki ~0.1 nm'lik değişim tünelleme akımını bir büyüklük mertebesi değiştirir.",
      },
      {
        q: "Parçacık kütlesi m büyütüldüğünde (sabit E, V₀, L için) tünelleme olasılığı nasıl etkilenir?",
        opts: ["Hızla azalır", "Hızla artar", "Değişmez", "1 olur"],
        ans: 0,
        exp: "κ = √(2m(V₀ − E))/ħ olduğundan daha ağır parçacıklar daha hızlı sönümlenir ve çok daha zor tüneller.",
      },
    ],
    12: [
      {
        q: "Englert–Greenberger–Yasin ikili bağıntısında görünürlük V ve yol ayırt edilebilirliği D neyi sağlar?",
        opts: ["V + D = 10", "V² + D² ≤ 1", "V·D ≥ 1", "V − D = 0"],
        ans: 1,
        exp: "Tam yol bilgisi (D = 1) girişim saçaklarını tamamen yok eder (V = 0); ara durumlarda V² + D² ≤ 1 korunur.",
      },
      {
        q: "Çift yarık deneyinde dedektör hangi yarıktan geçildiğini öğrendiğinde ekrandaki desen nasıl değişir?",
        opts: [
          "Saçaklar iki kat parlaklaşır",
          "Girişim deseni kaybolur, iki tek yarık toplamı oluşur",
          "Desen sadece kırmızıya kayar",
          "Tüm fotonlar durur",
        ],
        ans: 1,
        exp: "Yol bilgisinin çevreyle dolanması çapraz girişim terimini 2Re(ψ₁*ψ₂) sıfırlar.",
      },
      {
        q: "Dalga boyu λ artırıldığında Fraunhofer saçak aralığı Δy nasıl değişir?",
        opts: ["Artar (Δy = λL/d)", "Azalır", "Değişmez", "Sıfır olur"],
        ans: 0,
        exp: "Δy = λL/d ilişkisi gereği daha uzun dalga boyu daha geniş girişim saçakları üretir.",
      },
    ],
    13: [
      {
        q: "t adım sonunda klasik rastgele yürüyüşün standart sapması σ ~ √t iken kuantum yürüyüşünün yayılımı nasıldır?",
        opts: ["σ ~ log(t)", "σ ~ √t", "σ ~ t (balistik)", "σ ~ t²"],
        ans: 2,
        exp: "Kuantum girişim merkeze yakın yolları sönümlendirip uçları güçlendirdiğinden yayılım doğrusal (balistik) olur.",
      },
      {
        q: "Ayrık zamanlı Hadamard kuantum yürüyüşünde asimetrik profilin temel sebebi nedir?",
        opts: [
          "Hadamard kapısının gürültüsü",
          "Başlangıç madeni para (coin) durumunun faz simetrisi",
          "Sadece yuvarlama hatası",
          "Sıcaklık farkı",
        ],
        ans: 1,
        exp: "|↑⟩ veya |↓⟩ başlangıcında girişim bir yönde yapıcıdır; (|↑⟩ + i|↓⟩)/√2 durumu simetrik dağılım verir.",
      },
      {
        q: "Kuantum yürüyüşünün Grover aramasıyla ortak üstünlüğü hangi ölçeklemeye dayanır?",
        opts: ["O(N)", "O(√N) karesel hızlanma", "O(N²)", "O(1)"],
        ans: 1,
        exp: "Uzamsal arama ve eleman ayırt etme algoritmaları yürüyüş tabanlı olarak O(√N) sorgu karmaşıklığına iner.",
      },
    ],
  };

  if (typeof module !== "undefined" && module.exports) module.exports = { QWB_QUIZZES };
  else global.QWB_QUIZZES = QWB_QUIZZES;
})(typeof window !== "undefined" ? window : this);
