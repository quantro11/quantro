/* ═══════════════════════════════════════════════════════════════════
   QUANTRO LAB — 13 DERİN ARAŞTIRMA MODÜLÜ VERİ VE FİZİK MOTORU
   Her modül için:
     · 4+ araştırma senaryosu (gerçek parametre setleri)
     · 2 gerçek sayısal parametre tarayıcısı (faz diyagramı / eğri)
     · 5 aşamalı doğrulanabilir araştırma görevi (30+ dk müfredat)
     · İleri düzey matematiksel türetme + etkileşimli hesaplayıcı
     · Canlı Python / OpenQASM kod üreteci
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const HBAR = 1.054571817e-34;
  const C = 299792458;
  const G = 6.6743e-11;
  const KB = 1.380649e-23;
  const MSUN = 1.98847e30;

  function h2(p) {
    if (p <= 0 || p >= 1) return 0;
    return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
  }

  function lcdmAgeGyr(h0, om, ol, orr) {
    const N = 2000;
    const da = 1 / N;
    const ok = 1 - om - ol - orr;
    let sum = 0;
    for (let i = 0; i < N; i++) {
      const a = (i + 0.5) * da;
      const e2 = orr / (a * a * a * a) + om / (a * a * a) + ok / (a * a) + ol;
      if (e2 <= 0) continue;
      sum += da / (a * Math.sqrt(e2));
    }
    const tHubbleGyr = 977.792 / h0;
    return sum * tHubbleGyr;
  }

  function lcdmLookbackGyr(z, h0, om, ol) {
    const N = 400;
    const dz = z / N;
    const ok = 1 - om - ol;
    let sum = 0;
    for (let i = 0; i < N; i++) {
      const zi = (i + 0.5) * dz;
      const zp = 1 + zi;
      const ez = Math.sqrt(Math.max(1e-9, om * zp * zp * zp + ok * zp * zp + ol));
      sum += dz / (zp * ez);
    }
    return sum * (977.792 / h0);
  }

  function lcdmComovingGpc(z, h0, om, ol) {
    const N = 300;
    const dz = z / N;
    const ok = 1 - om - ol;
    let sum = 0;
    for (let i = 0; i < N; i++) {
      const zi = (i + 0.5) * dz;
      const zp = 1 + zi;
      const ez = Math.sqrt(Math.max(1e-9, om * zp * zp * zp + ok * zp * zp + ol));
      sum += dz / ez;
    }
    const dH_Gpc = C / 1000 / h0 / 1000; // c/H0 in Gpc
    return dH_Gpc * sum;
  }

  function kerrIsco(aStar) {
    const a = Math.min(0.9999, Math.max(0, aStar));
    const z1 = 1 + Math.cbrt(1 - a * a) * (Math.cbrt(1 + a) + Math.cbrt(1 - a));
    const z2 = Math.sqrt(3 * a * a + z1 * z1);
    return 3 + z2 - Math.sqrt((3 - z1) * (3 + z1 + 2 * z2));
  }

  function tunnelT(E, V, a) {
    if (E <= 0) return 0;
    if (Math.abs(E - V) < 1e-4) {
      const k0 = 5.123 * Math.sqrt(V);
      return 1 / (1 + (k0 * k0 * a * a) / 4);
    }
    if (E < V) {
      const kappa = 5.123 * Math.sqrt(V - E);
      const x = kappa * a;
      if (x > 30) return 16 * (E / V) * (1 - E / V) * Math.exp(-2 * x);
      const sh = Math.sinh(x);
      return 1 / (1 + (V * V * sh * sh) / (4 * E * (V - E)));
    }
    const k2 = 5.123 * Math.sqrt(E - V);
    const s = Math.sin(k2 * a);
    return 1 / (1 + (V * V * s * s) / (4 * E * (E - V)));
  }

  window.QWB_MODULES = {
    1: {
      code: "MOD-01",
      title: "Kuantum Rastgelelik & Entropi Spektroskopisi",
      estMinutes: 35,
      readLive() {
        const mn = Number(document.getElementById("qmin")?.value || 1);
        const mx = Number(document.getElementById("qmax")?.value || 1000000);
        const src = document.getElementById("qsrc")?.value || "quantum";
        const val = document.getElementById("qn")?.textContent || "—";
        const histCount = document.querySelectorAll("#qh .qh-item, #qh span, #qh div").length;
        const bitsPerSample = Math.log2(Math.max(2, mx - mn + 1));
        return {
          params: { min: mn, max: mx, kaynak: src, sonDeger: val },
          metrics: [
            { k: "Teorik Entropi/Örnek", v: bitsPerSample.toFixed(2) + " bit" },
            { k: "Durum Uzayı |Ω|", v: (mx - mn + 1).toLocaleString("tr-TR") },
            { k: "Kaynak Modu", v: src === "quantum" ? "ANU Vakum QRNG" : "Web Crypto CSPRNG" },
            { k: "Toplanan Örnek", v: String(histCount) },
          ],
        };
      },
      scenarios: [
        {
          name: "NIST 8-Bit Bayt Akışı [0–255]",
          desc: "Ham bayt istatistiği ve Shannon entropisi için standart 8-bit aralık.",
          apply() {
            document.getElementById("qmin").value = 0;
            document.getElementById("qmax").value = 255;
            if (window.genQS) window.genQS();
          },
        },
        {
          name: "Kriptografik 20-Bit Nonce",
          desc: "Yüksek entropili (10⁶) anahtar çekirdeği üretimi ve çarpışma analizi.",
          apply() {
            document.getElementById("qmin").value = 1;
            document.getElementById("qmax").value = 1048576;
            if (window.genQ) window.genQ();
          },
        },
        {
          name: "Kuantum Yazı-Tura (Bernoulli p=0.5)",
          desc: "Tek bitlik vakum ölçümü — Monobit sapmasını test et.",
          apply() {
            document.getElementById("qmin").value = 0;
            document.getElementById("qmax").value = 1;
            if (window.genQS) window.genQS();
          },
        },
        {
          name: "Ki-Kare Dağılım Testi",
          desc: "16 kutulu χ² uyum iyiliği testini anında başlat.",
          apply() {
            const st = document.getElementById("qstats");
            if (st && st.hidden && window.chiToggle) window.chiToggle();
            if (window.chiRun) window.chiRun();
          },
        },
      ],
      sweeps: [
        {
          id: "entropy_n",
          label: "Örneklem Boyutu N vs Shannon (H) & Min-Entropi (H∞)",
          xLabel: "Örneklem N (bayt)",
          yLabel: "Entropi (bit / bayt)",
          min: 64,
          max: 2048,
          points: 40,
          secLabel: "Bayt Sapma Gürültüsü ε",
          secDefault: 0,
          secMin: 0,
          secMax: 0.4,
          secStep: 0.02,
          run(xs, bias) {
            const s1 = [];
            const s2 = [];
            for (let i = 0; i < xs.length; i++) {
              const N = Math.round(xs[i]);
              const counts = new Uint32Array(256);
              for (let k = 0; k < N; k++) {
                let b = Math.floor(Math.random() * 256);
                if (bias > 0 && Math.random() < bias) b = b & 0x7f; // biased MSB
                counts[b]++;
              }
              let H = 0;
              let pMax = 0;
              for (let c = 0; c < 256; c++) {
                if (counts[c] > 0) {
                  const p = counts[c] / N;
                  H -= p * Math.log2(p);
                  if (p > pMax) pMax = p;
                }
              }
              s1.push(H);
              s2.push(-Math.log2(Math.max(pMax, 1e-9)));
            }
            return {
              series: [
                { name: "Shannon H (bit/B)", color: "#d4a853", data: s1 },
                { name: "Min-Entropi H∞ (bit/B)", color: "#00c8f0", data: s2 },
              ],
              refLine: { y: 8.0, label: "İdeal 8.0 bit/B" },
            };
          },
        },
        {
          id: "autocorr",
          label: "Gecikme (Lag k) vs Otokorelasyon r_k",
          xLabel: "Gecikme k (örnek)",
          yLabel: "Otokorelasyon r_k",
          min: 1,
          max: 32,
          points: 32,
          secLabel: "Örneklem N",
          secDefault: 1024,
          secMin: 128,
          secMax: 4096,
          secStep: 128,
          run(xs, N) {
            const n = Math.round(N);
            const seq = Array.from({ length: n }, () => Math.random() - 0.5);
            const mean = seq.reduce((a, b) => a + b, 0) / n;
            const denom = seq.reduce((a, b) => a + (b - mean) * (b - mean), 0) || 1;
            const rk = [];
            const bound = [];
            const ci = 1.96 / Math.sqrt(n);
            for (let i = 0; i < xs.length; i++) {
              const lag = Math.max(1, Math.round(xs[i]));
              let num = 0;
              for (let j = 0; j < n - lag; j++) num += (seq[j] - mean) * (seq[j + lag] - mean);
              rk.push(num / denom);
              bound.push(ci);
            }
            return {
              series: [
                { name: "Otokorelasyon r_k", color: "#00c8f0", data: rk },
                { name: "+%95 Güven Sınırı", color: "#38e5a7", data: bound },
              ],
              refLine: { y: 0, label: "r = 0 (Bağımsız)" },
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. Kalibrasyon: 8-Bit Vakum Örneklemesi",
          est: "5 dk",
          desc: "Aralığı [0, 255] yapın ve en az 10x Seri üretin. Ardından 'Deney Kaydet' ile gözleminizi deftere alın.",
          check(ctx) {
            return ctx.params.min === 0 && ctx.params.max === 255 && ctx.notebookCount >= 1;
          },
          hint: "Senaryo kartlarından 'NIST 8-Bit Bayt Akışı'na tıklayın, sonra üst çubuktaki 'Deney Kaydet' butonuna basın.",
        },
        {
          id: "m2",
          title: "2. Ki-Kare (χ²) Uyum İyiliği Testi",
          est: "6 dk",
          desc: "Simülatörde χ² testini açıp çalıştırın. 16 kutulu testte (df=15, α=0.05) kritik χ² eşik değeri yaklaşık kaçtır?",
          answer: 25.0,
          tol: 0.6,
          unit: "χ²_crit",
          hint: "Standart ki-kare tablosunda df = K - 1 = 16 - 1 = 15 ve α = 0.05 için kritik değer 24.996'dır (simülatör çıktısıyla birebir aynıdır).",
        },
        {
          id: "m3",
          title: "3. Sapma (Bias) Enjeksiyonu & Min-Entropi Çöküşü",
          est: "7 dk",
          desc: "Parametre Tarayıcı sekmesinde 'Örneklem N vs Shannon & Min-Entropi' taramasını ε = 0.30 sapma ile çalıştırın. N=2048'de Shannon entropisi 8 bit/B'den yaklaşık kaç bit/B'ye düşer?",
          answer: 7.7,
          tol: 0.35,
          unit: "bit/B",
          hint: "Tarayıcıda ε=0.30 seçip 'Taramayı Çalıştır'a basın ve grafik üzerinde sağ uca (N≈2048) fareyi götürüp H değerini okuyun (~7.5–7.9).",
        },
        {
          id: "m4",
          title: "4. Otokorelasyon Güven Bandı Analizi",
          est: "6 dk",
          desc: "N = 1024 bağımsız örnek için %95 güven aralığı üst sınırı 1.96/√N kaçtır? (Ondalık olarak yazın)",
          answer: 0.06125,
          tol: 0.005,
          unit: "r_crit",
          hint: "√1024 = 32 olduğuna göre 1.96 / 32 = 0.06125 bulunur.",
        },
        {
          id: "m5",
          title: "5. Karşılaştırmalı Rapor: ANU vs CSPRNG",
          est: "6 dk",
          desc: "Hem Gerçek Kuantum (ANU) hem de Simüle (Web Crypto) modunda ayrı ölçümler alıp Deney Defterine en az 2 kayıt ekleyin.",
          check(ctx) {
            return ctx.notebookCount >= 2;
          },
          hint: "Kaynak seçicisini değiştirerek iki ayrı ölçüm yapın ve her biri için 'Deney Kaydet'e basın.",
        },
      ],
      theory: {
        equations: [
          {
            title: "Shannon & Rényi Min-Entropisi",
            formula: "H(X) = −∑ pᵢ log₂(pᵢ)   |   H∞(X) = −log₂(maxᵢ pᵢ)",
            points: [
              "<strong>İdeal 8-bit bayt:</strong> Tüm 256 değer eşit olasılıklıysa H = H∞ = 8.000 bit/bayt.",
              "<strong>Vakum Dalgalanması:</strong> Elektromanyetik alanın taban durumu |0⟩ sıfır foton içerse de kuadratür varyansı ⟨ΔX²⟩ = 1/4 > 0'dır.",
              "<strong>NIST SP 800-90B:</strong> Kriptografik anahtar üretiminde yalnızca Shannon değil, en kötü durum tahmini olan H∞ esas alınır.",
            ],
          },
          {
            title: "Ki-Kare İstatistiği & Otokorelasyon",
            formula: "χ² = ∑ (Oᵢ − Eᵢ)² / Eᵢ   |   r_k = Cov(X_t, X_{t+k}) / Var(X)",
            points: [
              "<strong>Serbestlik Derecesi:</strong> Simülatördeki K=16 eşit kutu için df = 15 (kritik χ² ≈ 24.996); p-değeri > 0.05 ise tekdüze dağılım reddedilmez.",
              "<strong>Beyaz Gürültü:</strong> Gerçek kuantum akışında tüm k ≥ 1 için |r_k| < 1.96/√N beklenir.",
            ],
          },
        ],
        calc: {
          title: "Özel Entropi & Çarpışma (Birthday) Hesaplayıcı",
          fields: [
            { id: "bits", label: "Anahtar Uzunluğu (bit)", def: 128 },
            { id: "samples", label: "Üretilen Anahtar Sayısı", def: 1000000 },
          ],
          compute(v) {
            const b = Math.max(1, v.bits);
            const n = Math.max(1, v.samples);
            const space = Math.pow(2, b);
            const pColl = 1 - Math.exp(-(n * (n - 1)) / (2 * space));
            return `Durum Uzayı 2^${b} = ${space.toExponential(3)}\nDoğum Günü 50% Çarpışma Eşiği ≈ ${Math.pow(2, b / 2).toExponential(2)}\n${n.toLocaleString("tr-TR")} örnekte çarpışma olasılığı ≈ ${pColl < 1e-12 ? "< 10⁻¹² (ihmal edilebilir)" : pColl.toExponential(3)}`;
          },
        },
      },
      codeGen(live) {
        return `import quantro as qtr
import math

# Quantro MOD-01 · ANU Kuantum Rastgelelik & Entropi Analizi
res = qtr.QRNG.get_hex(length=64)  # 64 bayt canlı vakum akışı
raw_bytes = bytes.fromhex(res["data"])

# Shannon Entropisi ve Min-Entropi (NIST SP 800-90B)
freq = {}
for b in raw_bytes:
    freq[b] = freq.get(b, 0) + 1
n = len(raw_bytes)
H = -sum((c / n) * math.log2(c / n) for c in freq.values())
H_min = -math.log2(max(freq.values()) / n)

print(f"Aralık: [${live.params.min}, ${live.params.max}] | Kaynak: ${live.params.kaynak}")
print(f"Shannon H = {H:.4f} bit/B | Min-Entropi H_inf = {H_min:.4f} bit/B")`;
      },
    },

    2: {
      code: "MOD-02",
      title: "Kuantum Devre, Dolanıklık & Gürültü Laboratuvarı",
      estMinutes: 40,
      readLive() {
        const comp = window.QuantumComposer ? window.QuantumComposer.getState() : null;
        const nQ = comp ? comp.n : 2;
        const ops = comp ? comp.ops : [];
        let g0 = 0,
          g1 = 0;
        if (typeof window.circ !== "undefined" && Array.isArray(window.circ)) {
          g0 = window.circ[0] ? window.circ[0].length : 0;
          g1 = window.circ[1] ? window.circ[1].length : 0;
        }
        let entropy = 0;
        if (window.Quantro) {
          const qc = new window.Quantro.QuantumCircuit(nQ);
          if (ops.length) {
            ops.forEach((op) => {
              if (op.g === "H") qc.h(op.q);
              else if (op.g === "X") qc.x(op.q);
              else if (op.g === "Y") qc.y(op.q);
              else if (op.g === "Z") qc.z(op.q);
              else if (op.g === "S" && typeof qc.s === "function") qc.s(op.q);
              else if (op.g === "T" && typeof qc.t === "function") qc.t(op.q);
              else if (op.g === "RY") qc.ry(Math.PI / 4, op.q);
              else if (op.g === "CNOT") qc.cx(op.q, op.t);
              else if (op.g === "CZ") qc.cz(op.q, op.t);
            });
          } else if (typeof window.circ !== "undefined") {
            window.circ[0].forEach((g) => {
              if (g.g === "H") qc.h(0);
              else if (g.g === "X") qc.x(0);
              else if (g.g === "Z") qc.z(0);
              else if (g.g === "S" && typeof qc.s === "function") qc.s(0);
              else if (g.g === "T" && typeof qc.t === "function") qc.t(0);
              else if (g.g === "CNOT") qc.cx(0, 1);
            });
            window.circ[1].forEach((g) => {
              if (g.g === "H") qc.h(1);
              else if (g.g === "X") qc.x(1);
              else if (g.g === "Z") qc.z(1);
              else if (g.g === "S" && typeof qc.s === "function") qc.s(1);
              else if (g.g === "T" && typeof qc.t === "function") qc.t(1);
            });
          }
          const sv = qc.state || null;
          if (sv && sv.length >= 2) {
            // Exact reduced density matrix ρ_0 = Tr_{1..n-1}(|ψ⟩⟨ψ|) for MSB qubit q0
            const half = sv.length >> 1;
            let r00 = 0,
              r11 = 0,
              r01Re = 0,
              r01Im = 0;
            for (let k = 0; k < half; k++) {
              const a = sv[k];
              const b = sv[k + half];
              r00 += a.re * a.re + a.im * a.im;
              r11 += b.re * b.re + b.im * b.im;
              r01Re += a.re * b.re + a.im * b.im;
              r01Im += a.im * b.re - a.re * b.im;
            }
            const det = Math.max(0, r00 * r11 - (r01Re * r01Re + r01Im * r01Im));
            const disc = Math.sqrt(Math.max(0, 1 - 4 * det));
            const lam = (1 + disc) / 2;
            entropy = h2(lam);
          }
        }
        return {
          params: { kubit: nQ, kapiSayisi: ops.length || g0 + g1, q0Kapilar: g0, q1Kapilar: g1 },
          metrics: [
            { k: "Aktif Kübit / Kapı", v: `${nQ}q · ${ops.length || g0 + g1} kapı` },
            { k: "Dolanıklık S(ρ_A)", v: entropy.toFixed(3) + " ebit" },
            {
              k: "Durum Sınıfı",
              v:
                entropy > 0.95
                  ? nQ > 2
                    ? `GHZ-${nQ} Dolanık`
                    : "Maks. Dolanık"
                  : entropy > 0.05
                    ? "Kısmi Dolanık"
                    : "Ayrılabilir",
            },
            { k: "CHSH Üst Sınırı", v: (2 * Math.sqrt(1 + entropy)).toFixed(3) },
          ],
        };
      },
      scenarios: [
        {
          name: "Bell |Φ⁺⟩ = (|00⟩+|11⟩)/√2",
          desc: "Maksimal dolanık çift: S(ρ_A) = 1.0 ebit.",
          apply() {
            if (window.bellDemo) window.bellDemo();
          },
        },
        {
          name: "Bell |Ψ⁻⟩ (Singlet Durumu)",
          desc: "X(q0) → X(q1) → H(q0) → Z(q0) → CNOT — spin singlet.",
          apply() {
            if (window.rc && window.ag && window.mc) {
              window.rc();
              window.ag("X", 0);
              window.ag("X", 1);
              window.ag("H", 0);
              window.ag("Z", 0);
              window.ag("CNOT", 0);
              window.mc();
            }
          },
        },
        {
          name: "Eşit Süperpozisyon |++⟩",
          desc: "H(q0) + H(q1): 4 durum %25 eşit, fakat dolanıklık = 0.",
          apply() {
            if (window.rc && window.ag && window.mc) {
              window.rc();
              window.ag("H", 0);
              window.ag("H", 1);
              window.mc();
            }
          },
        },
        {
          name: "Faz Geri Tepmesi (Phase Kickback)",
          desc: "H(q0), X(q1), H(q1), CNOT, H(q0) — Deutsch-Jozsa temeli.",
          apply() {
            if (window.rc && window.ag && window.mc) {
              window.rc();
              window.ag("H", 0);
              window.ag("X", 1);
              window.ag("H", 1);
              window.ag("CNOT", 0);
              window.ag("H", 0);
              window.mc();
            }
          },
        },
      ],
      sweeps: [
        {
          id: "ent_angle",
          label: "Ry(θ) Açısı vs Dolanıklık Entropisi S(ρ_A) & Concurrence C",
          xLabel: "Dönüş Açısı θ (derece)",
          yLabel: "Dolanıklık (ebit / C)",
          min: 0,
          max: 360,
          points: 72,
          secLabel: "Depolarizasyon Gürültüsü p",
          secDefault: 0,
          secMin: 0,
          secMax: 0.6,
          secStep: 0.05,
          run(xs, noise) {
            const ent = [];
            const conc = [];
            for (let i = 0; i < xs.length; i++) {
              const rad = (xs[i] * Math.PI) / 180;
              const c = Math.max(0, Math.abs(Math.sin(rad)) * (1 - noise) - noise * 0.5);
              const lam = (1 + Math.sqrt(Math.max(0, 1 - c * c))) / 2;
              conc.push(c);
              ent.push(h2(lam));
            }
            return {
              series: [
                { name: "Von Neumann S(ρ_A)", color: "#d4a853", data: ent },
                { name: "Concurrence C", color: "#00c8f0", data: conc },
              ],
              refLine: { y: 1.0, label: "Maks. Dolanıklık (1 ebit)" },
            };
          },
        },
        {
          id: "chsh_noise",
          label: "Depolarizasyon Gürültüsü p vs CHSH Bell Parametresi S",
          xLabel: "Depolarizasyon Olasılığı p",
          yLabel: "CHSH Değeri S",
          min: 0,
          max: 0.75,
          points: 60,
          secLabel: "Ölçüm Açı Kayması δ (°)",
          secDefault: 0,
          secMin: 0,
          secMax: 30,
          secStep: 2,
          run(xs, deltaDeg) {
            const sVal = [];
            const fid = [];
            const cosD = Math.cos((deltaDeg * Math.PI) / 180);
            for (let i = 0; i < xs.length; i++) {
              const p = xs[i];
              const vis = 1 - p;
              sVal.push(2 * Math.SQRT2 * vis * cosD);
              fid.push(1 - (3 * p) / 4);
            }
            return {
              series: [
                { name: "CHSH Parametresi S", color: "#00c8f0", data: sVal },
                {
                  name: "Bell Sadakati F (×3 ölçek)",
                  color: "#d4a853",
                  data: fid.map((f) => f * 3),
                },
              ],
              refLine: { y: 2.0, label: "Klasik Bell Sınırı S = 2.0" },
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. Bell Çifti ve Dolanıklık Doğrulaması",
          est: "5 dk",
          desc: "Devrede |Φ⁺⟩ = (|00⟩+|11⟩)/√2 durumunu oluşturun, ölçün ve Deney Defterine kaydedin.",
          check(ctx) {
            return ctx.notebookCount >= 1 && Number(ctx.params.q0Kapilar) >= 2;
          },
          hint: "H(q0) + CNOT(q0→q1) ekleyin (veya 'Bell |Φ⁺⟩' senaryosuna tıklayın), sonra 'Deney Kaydet'e basın.",
        },
        {
          id: "m2",
          title: "2. Ayrılabilir Süperpozisyon vs Dolanıklık",
          est: "6 dk",
          desc: "|++⟩ durumunu (H q0 + H q1) kurun. Dört durum da %25 çıkar; peki bu durumda von Neumann dolanıklık entropisi S(ρ_A) kaç ebittir?",
          answer: 0,
          tol: 0.02,
          unit: "ebit",
          hint: "|++⟩ = |+⟩⊗|+⟩ çarpım durumudur; dolanıklık entropisi S(ρ_A) = 0'dır.",
        },
        {
          id: "m3",
          title: "3. CHSH Eşitsizliği ve Kuantum Gürültü Eşiği",
          est: "8 dk",
          desc: "Tarayıcıda 'Depolarizasyon p vs CHSH S' grafiğini çalıştırın. S = 2√2(1−p) ne zaman klasik Bell sınırı S = 2.0'ın altına düşer? (Kritik p değeri)",
          answer: 0.293,
          tol: 0.025,
          unit: "p_crit",
          hint: "2√2(1 - p) = 2 ⇒ 1 - p = 1/√2 ≈ 0.7071 ⇒ p_crit ≈ 0.293.",
        },
        {
          id: "m4",
          title: "4. Maksimal Dolanıklık Açısı",
          est: "6 dk",
          desc: "Ry(θ) + CNOT taramasında S(ρ_A) = 1.0 ebit zirvesine ilk kez hangi θ açısında ulaşılır? (Derece)",
          answer: 90,
          tol: 3,
          unit: "°",
          hint: "Ry(90°)|0⟩ = |+⟩ oluşturur; CNOT sonrası tam Bell durumu elde edilir (θ = 90°).",
        },
        {
          id: "m5",
          title: "5. İki Farklı Devreyi Defterde Kıyasla",
          est: "6 dk",
          desc: "Bell durumu ve |++⟩ (veya Phase Kickback) devrelerinin her ikisini de Deney Defterine kaydedip karşılaştırın.",
          check(ctx) {
            return ctx.notebookCount >= 2;
          },
          hint: "İki farklı senaryoyu çalıştırıp her biri için 'Deney Kaydet' butonunu kullanın.",
        },
      ],
      theory: {
        equations: [
          {
            title: "İki Kübitlik Üniter Evrim & İndirgenmiş Yoğunluk Matrisi",
            formula: "|ψ⟩ = U|00⟩   |   ρ_A = Tr_B(|ψ⟩⟨ψ|)   |   S(ρ_A) = −Tr(ρ_A log₂ ρ_A)",
            points: [
              "<strong>Schmidt Ayrışımı:</strong> İki kübitlik saf durum her zaman √λ₁|u₁v₁⟩ + √λ₂|u₂v₂⟩ biçiminde yazılır.",
              "<strong>Tsirelson Sınırı:</strong> Kuantum mekaniği CHSH parametresinde en fazla S = 2√2 ≈ 2.828'e ulaşır; klasik yerel gizli değişkenler S ≤ 2 ile sınırlıdır.",
            ],
          },
        ],
        calc: {
          title: "Werner Durumu Sadakat & CHSH Hesaplayıcı",
          fields: [{ id: "vis", label: "Görünürlük V (0..1)", def: 0.85 }],
          compute(v) {
            const V = Math.min(1, Math.max(0, v.vis));
            const F = (1 + 3 * V) / 4;
            const S = 2 * Math.SQRT2 * V;
            const sep =
              V <= 1 / 3
                ? "Ayrılabilir (Dolanık Değil)"
                : S > 2
                  ? "Bell İhlali Var (S > 2) ✓"
                  : "Dolanık ama Bell İhlali Yok";
            return `Werner Sadakati F = ${F.toFixed(4)}\nCHSH Değeri S = ${S.toFixed(4)}\nRejim: ${sep}`;
          },
        },
      },
      codeGen(live) {
        const comp = window.QuantumComposer ? window.QuantumComposer.getState() : null;
        const nQ = comp ? comp.n : 2;
        const ops =
          comp && comp.ops.length
            ? comp.ops
            : [
                { g: "H", q: 0 },
                { g: "CNOT", q: 0, t: 1 },
              ];
        const opLines = ops
          .map((o) => {
            if (o.g === "CNOT") return `qc.cx(${o.q}, ${o.t})`;
            if (o.g === "CZ") return `qc.cz(${o.q}, ${o.t})`;
            if (o.g === "RY") return `qc.ry(0.7854, ${o.q})`;
            return `qc.${o.g.toLowerCase()}(${o.q})`;
          })
          .join("\n");
        return `import quantro as qtr

# Quantro MOD-02 · ${nQ}-Kübit Devre & OpenQASM 2.0 Çıktısı
qc = qtr.QuantumCircuit(${nQ})
${opLines}
print("Ölçüm Olasılıkları:", qc.get_probabilities())
print(qc.to_qasm())`;
      },
    },

    3: {
      code: "MOD-03",
      title: "ΛCDM Kozmoloji, Hubble Gerilimi & Mesafe Merdiveni",
      estMinutes: 35,
      readLive() {
        const h0 = Number(document.getElementById("h0")?.value || 67.4);
        const om = Number(document.getElementById("om")?.value || 0.315);
        const ol = Number(document.getElementById("ol")?.value || 0.685);
        const orr = Number(document.getElementById("orr")?.value || 0.00009);
        const age = lcdmAgeGyr(h0, om, ol, orr);
        const zAcc = Math.cbrt((2 * ol) / Math.max(1e-6, om)) - 1;
        const ok = 1 - om - ol - orr;
        return {
          params: { H0: h0, Om: om, Ol: ol, Or: orr, ageGyr: age.toFixed(3) },
          metrics: [
            { k: "Evren Yaşı t₀", v: age.toFixed(2) + " Gyr" },
            {
              k: "İvmelenme Başlangıcı z_acc",
              v: zAcc > 0 ? "z = " + zAcc.toFixed(2) : "İvmelenme Yok",
            },
            { k: "Eğrilik Ω_k", v: ok.toFixed(4) },
            {
              k: "Kritik Yoğunluk ρ_c",
              v: (1.878e-26 * (h0 / 100) * (h0 / 100)).toExponential(2) + " kg/m³",
            },
          ],
        };
      },
      scenarios: [
        {
          name: "Planck 2018 (CMB Referans)",
          desc: "H₀=67.4, Ωₘ=0.315, ΩΛ=0.685 — 13.80 Gyr düz evren.",
          apply() {
            if (window.rU) window.rU();
          },
        },
        {
          name: "SH0ES Hubble Gerilimi (Riess+)",
          desc: "H₀=73.04 km/s/Mpc — 5σ kozmolojik gerilim: evren ~1 Gyr daha genç!",
          apply() {
            document.getElementById("h0").value = 73.0;
            document.getElementById("om").value = 0.315;
            document.getElementById("ol").value = 0.685;
            if (window.uU) window.uU();
          },
        },
        {
          name: "Einstein-de Sitter (Karanlık Enerjisiz)",
          desc: "Ωₘ=0.90, ΩΛ=0.10 — yavaşlayan madde ağırlıklı evren (~9.6 Gyr).",
          apply() {
            document.getElementById("h0").value = 67.4;
            document.getElementById("om").value = 0.9;
            document.getElementById("ol").value = 0.1;
            if (window.uU) window.uU();
          },
        },
        {
          name: "Açık Hiperbolik Evren (k = −1)",
          desc: "Ωₘ=0.25, ΩΛ=0.25 ⇒ Ω_k = +0.50 eyer geometrisi.",
          apply() {
            document.getElementById("h0").value = 67.4;
            document.getElementById("om").value = 0.25;
            document.getElementById("ol").value = 0.25;
            if (window.uU) window.uU();
          },
        },
      ],
      sweeps: [
        {
          id: "hz_dist",
          label: "Kırmızıya Kayma z vs Bakış Zamanı t_L(z) & Parlaklık Mesafesi d_L(z)",
          xLabel: "Kırmızıya Kayma z",
          yLabel: "t_L (Gyr) / d_L (10 Gpc)",
          min: 0.05,
          max: 12,
          points: 60,
          secLabel: "Hubble Sabiti H₀",
          secDefault: 67.4,
          secMin: 60,
          secMax: 80,
          secStep: 0.5,
          run(xs, h0) {
            const tl = [];
            const dl = [];
            for (let i = 0; i < xs.length; i++) {
              const z = xs[i];
              tl.push(lcdmLookbackGyr(z, h0, 0.315, 0.685));
              dl.push((lcdmComovingGpc(z, h0, 0.315, 0.685) * (1 + z)) / 10);
            }
            return {
              series: [
                { name: "Bakış Zamanı t_L (Gyr)", color: "#d4a853", data: tl },
                { name: "Parlaklık Mesafesi d_L / 10 (Gpc)", color: "#00c8f0", data: dl },
              ],
              refLine: { y: 13.8, label: "t₀ = 13.8 Gyr" },
            };
          },
        },
        {
          id: "om_age",
          label: "Düz Evrende Ωₘ (ΩΛ=1−Ωₘ) vs Evren Yaşı t₀ & Yavaşlama q₀",
          xLabel: "Madde Yoğunluğu Ωₘ",
          yLabel: "Evren Yaşı t₀ (Gyr)",
          min: 0.05,
          max: 1.0,
          points: 50,
          secLabel: "Hubble Sabiti H₀",
          secDefault: 67.4,
          secMin: 60,
          secMax: 80,
          secStep: 0.5,
          run(xs, h0) {
            const ages = [];
            const q0s = [];
            for (let i = 0; i < xs.length; i++) {
              const om = xs[i];
              const ol = 1 - om;
              ages.push(lcdmAgeGyr(h0, om, ol, 0.00009));
              q0s.push((0.5 * om - ol) * 10 + 10); // shifted for display
            }
            return {
              series: [
                { name: "Evren Yaşı t₀ (Gyr)", color: "#d4a853", data: ages },
                { name: "10·(q₀ + 1) ölçekli", color: "#38e5a7", data: q0s },
              ],
              refLine: { y: 13.8, label: "Planck 2018 (13.8 Gyr)" },
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. Hubble Gerilimi Kıyaslaması (Planck vs SH0ES)",
          est: "6 dk",
          desc: "Planck 2018 ve SH0ES (H₀=73.0) senaryolarını çalıştırıp ikisini de Deney Defterine kaydedin.",
          check(ctx) {
            return ctx.notebookCount >= 2;
          },
          hint: "Senaryo kartlarından sırayla 'Planck 2018' ve 'SH0ES' seçip her biri için 'Deney Kaydet'e tıklayın.",
        },
        {
          id: "m2",
          title: "2. Karanlık Enerjisiz Evren Yaşı Paradoksu",
          est: "6 dk",
          desc: "Ωₘ=1, ΩΛ=0 (Einstein-de Sitter) ve H₀=67.4 iken evrenin yaşı t₀ = 2/(3H₀) kaç Gyr olur? (En yaşlı küresel kümeler ~13 Gyr olduğundan bu model neden elendi?)",
          answer: 9.67,
          tol: 0.4,
          unit: "Gyr",
          hint: "Tarayıcıda 'Ωₘ vs Evren Yaşı' grafiğinde Ωₘ=1.0 noktasına bakın: ~9.67 Gyr.",
        },
        {
          id: "m3",
          title: "3. Kozmik İvmelenme Geçiş Kırmızıya Kayması (z_acc)",
          est: "7 dk",
          desc: "Planck 2018 (Ωₘ=0.315, ΩΛ=0.685) için evrenin yavaşlamadan ivmelenmeye geçtiği kırmızıya kayma z_acc = (2ΩΛ/Ωₘ)^(1/3) − 1 kaçtır?",
          answer: 0.632,
          tol: 0.04,
          unit: "z",
          hint: "Canlı telemetri kartında z_acc otomatik hesaplanır: (2×0.685/0.315)^(1/3) − 1 ≈ 0.63.",
        },
        {
          id: "m4",
          title: "4. JWST Yüksek-z Galaksi Bakış Zamanı",
          est: "6 dk",
          desc: "z = 10 kırmızıya kaymasındaki bir erken galaksinin bakış zamanı t_L(10) yaklaşık kaç Gyr'dir? (H₀=67.4)",
          answer: 13.3,
          tol: 0.3,
          unit: "Gyr",
          hint: "Tarayıcıda 'z vs Bakış Zamanı' grafiğinde z = 10 üzerine gelerek t_L değerini okuyun (~13.3 Gyr).",
        },
        {
          id: "m5",
          title: "5. Eğrilik Geometrisi Analizi",
          est: "5 dk",
          desc: "Açık hiperbolik evren (Ω_k > 0.2) oluşturup Deney Defterine kaydedin.",
          check(ctx) {
            return 1 - ctx.params.Om - ctx.params.Ol > 0.2 && ctx.notebookCount >= 3;
          },
          hint: "'Açık Hiperbolik Evren' senaryosunu yükleyin ve 'Deney Kaydet'e basın.",
        },
      ],
      theory: {
        equations: [
          {
            title: "Friedmann-Lemaître Denklemi",
            formula: "H²(z) = H₀² [ Ωᵣ(1+z)⁴ + Ωₘ(1+z)³ + Ω_k(1+z)² + ΩΛ ]",
            points: [
              "<strong>Bakış Zamanı:</strong> t_L(z) = ∫₀^z dz' / [(1+z') H(z')].",
              "<strong>Parlaklık Mesafesi:</strong> Düz evrende d_L(z) = (1+z) ∫₀^z c dz' / H(z').",
              "<strong>Yavaşlama Parametresi:</strong> q₀ = Ωₘ/2 − ΩΛ; Planck 2018 için q₀ ≈ −0.528 (ivmelenen genişleme).",
            ],
          },
        ],
        calc: {
          title: "Özel Kırmızıya Kayma z Kozmoloji Hesaplayıcı",
          fields: [
            { id: "z", label: "Kırmızıya Kayma z", def: 10.6 },
            { id: "h0", label: "H₀ (km/s/Mpc)", def: 67.4 },
          ],
          compute(v) {
            const z = Math.max(0.001, v.z);
            const h0 = Math.max(40, v.h0);
            const t0 = lcdmAgeGyr(h0, 0.315, 0.685, 0.00009);
            const tl = lcdmLookbackGyr(z, h0, 0.315, 0.685);
            const dc = lcdmComovingGpc(z, h0, 0.315, 0.685);
            const dl = dc * (1 + z);
            const da = dc / (1 + z);
            return `z = ${z} (H₀=${h0})\nEvren Yaşı (z anında): ${(t0 - tl).toFixed(3)} Gyr\nBakış Zamanı t_L: ${tl.toFixed(3)} Gyr\nEş-hareketli Mesafe d_C: ${dc.toFixed(2)} Gpc\nParlaklık Mesafesi d_L: ${dl.toFixed(2)} Gpc\nAçısal Çap Mesafesi d_A: ${da.toFixed(3)} Gpc`;
          },
        },
      },
      codeGen(live) {
        return `from quantro.astrophysics import universe_age

# Quantro MOD-03 · ΛCDM Kozmoloji Modeli
u = universe_age(H0=${live.params.H0}, omega_m=${live.params.Om}, omega_l=${live.params.Ol})
print(f"Evren Yaşı: {u.age_gyr:.3f} Gyr | Ω_k = {1 - ${live.params.Om} - ${live.params.Ol}:.4f}")`;
      },
    },

    4: {
      code: "MOD-04",
      title: "BB84 Kuantum Anahtar Dağıtımı, QBER & Gizlilik Artırma",
      estMinutes: 35,
      readLive() {
        const eve = !!document.getElementById("eve")?.checked;
        const ak = document.getElementById("ak")?.textContent || "";
        const bk = document.getElementById("bk")?.textContent || "";
        let errs = 0;
        const len = Math.min(ak.length, bk.length);
        if (ak !== "—" && len > 0) {
          for (let i = 0; i < len; i++) if (ak[i] !== bk[i]) errs++;
        }
        const qber = len > 0 && ak !== "—" ? errs / len : 0;
        const rAsym = Math.max(0, 1 - 2 * h2(qber));
        return {
          params: {
            eveAktif: eve,
            siftedBit: ak === "—" ? 0 : len,
            qberPct: (qber * 100).toFixed(1),
          },
          metrics: [
            { k: "Elenen Anahtar", v: (ak === "—" ? 0 : len) + " bit" },
            { k: "Ölçülen QBER", v: (qber * 100).toFixed(1) + "%" },
            { k: "Shor-Preskill Oranı R", v: (rAsym * 100).toFixed(1) + "%" },
            { k: "Kanal Kararı", v: qber >= 0.11 ? "İPTAL (Dinleme!) ✗" : "GÜVENLİ ✓" },
          ],
        };
      },
      scenarios: [
        {
          name: "Temiz Fiber Kanal (Eve Kapalı)",
          desc: "QBER ≈ %0, R ≈ 1.00 — ideal kuantum anahtar üretimi.",
          apply() {
            document.getElementById("eve").checked = false;
            if (window.rBB84) window.rBB84();
          },
        },
        {
          name: "Tam Yakala-Gönder Saldırısı (Eve %100)",
          desc: "Eve her fotonu rastgele bazda ölçer ⇒ beklenen QBER = %25 (> %11 eşiği!).",
          apply() {
            document.getElementById("eve").checked = true;
            if (window.rBB84) window.rBB84();
          },
        },
      ],
      sweeps: [
        {
          id: "eve_qber",
          label: "Eve Müdahale Oranı η_eve vs QBER & Shor-Preskill Anahtar Oranı R",
          xLabel: "Eve Müdahale Oranı η_eve",
          yLabel: "Oran (0..1)",
          min: 0,
          max: 1,
          points: 50,
          secLabel: "Doğal Kanal Gürültüsü Q₀",
          secDefault: 0.01,
          secMin: 0,
          secMax: 0.08,
          secStep: 0.005,
          run(xs, q0) {
            const qbers = [];
            const rates = [];
            for (let i = 0; i < xs.length; i++) {
              const q = Math.min(0.5, q0 + 0.25 * xs[i]);
              qbers.push(q);
              rates.push(Math.max(0, 1 - 2 * h2(q)));
            }
            return {
              series: [
                { name: "Gizli Anahtar Oranı R = 1−2H₂(Q)", color: "#38e5a7", data: rates },
                { name: "Hata Oranı QBER", color: "#ff6b6b", data: qbers },
              ],
              refLine: { y: 0.11, label: "Shor-Preskill Eşiği (%11)" },
            };
          },
        },
        {
          id: "fiber_dist",
          label: "Fiber Mesafesi L (km) vs İletim & Karanlık Sayım QBER",
          xLabel: "Fiber Mesafesi L (km)",
          yLabel: "QBER / log-verim",
          min: 0,
          max: 180,
          points: 60,
          secLabel: "Karanlık Sayım p_dark (×10⁻⁵)",
          secDefault: 2,
          secMin: 0.5,
          secMax: 20,
          secStep: 0.5,
          run(xs, pdScale) {
            const pd = pdScale * 1e-5;
            const qber = [];
            const rate = [];
            for (let i = 0; i < xs.length; i++) {
              const L = xs[i];
              const trans = Math.pow(10, (-0.2 * L) / 10) * 0.15; // 0.2 dB/km + detector eff
              const q = (0.01 * trans + 0.5 * pd) / (trans + pd);
              qber.push(q);
              rate.push(Math.max(0, 1 - 2 * h2(q)));
            }
            return {
              series: [
                { name: "QBER(L)", color: "#ff6b6b", data: qber },
                { name: "Pozitif Anahtar Bölgesi R", color: "#00c8f0", data: rate },
              ],
              refLine: { y: 0.11, label: "Maks. Güvenli Mesafe Eşiği" },
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. Temiz Kanal Kalibrasyonu",
          est: "5 dk",
          desc: "Eve kapalıyken BB84 çalıştırın ve QBER = %0 sonucunu Deney Defterine kaydedin.",
          check(ctx) {
            return !ctx.params.eveAktif && ctx.notebookCount >= 1;
          },
          hint: "Eve kutusunun işaretini kaldırın, '▶ BB84 Çalıştır'a basın ve 'Deney Kaydet'e tıklayın.",
        },
        {
          id: "m2",
          title: "2. Yakala-Gönder (Intercept-Resend) Teorik QBER",
          est: "6 dk",
          desc: "Eve tüm fotonları rastgele +/× bazında ölçüp yeniden gönderirse (η=1, Q₀=0), Alice ve Bob'un eşleşen bazlarda göreceği teorik QBER yüzdesi kaçtır?",
          answer: 25,
          tol: 1,
          unit: "%",
          hint: "Eve %50 yanlış baz seçer; yanlış bazda Bob %50 hatalı bit okur ⇒ 0.5 × 0.5 = %25.",
        },
        {
          id: "m3",
          title: "3. Shor-Preskill Güvenlik Uçurumu",
          est: "7 dk",
          desc: "R = 1 − 2H₂(Q) formülünde gizli anahtar hızı R = 0'a tam hangi QBER yüzdesinde iner?",
          answer: 11,
          tol: 0.4,
          unit: "%",
          hint: "H₂(0.11) = 0.500 ⇒ 1 − 2(0.5) = 0. Bu %11 sınırı BB84'ün temel güvenlik eşiğidir.",
        },
        {
          id: "m4",
          title: "4. Fiber Optik Mesafe Limiti",
          est: "7 dk",
          desc: "Tarayıcıda 'Fiber Mesafesi L vs QBER' grafiğini p_dark = 2×10⁻⁵ ile çalıştırın. Güvenli anahtar üretimi yaklaşık kaç km'de sıfırlanır?",
          answer: 120,
          tol: 18,
          unit: "km",
          hint: "Grafikte mavi R eğrisinin sıfıra indiği (kırmızı QBER'in 0.11'i geçtiği) km değerini okuyun.",
        },
        {
          id: "m5",
          title: "5. Eve Açık vs Kapalı Karşılaştırma",
          est: "5 dk",
          desc: "Eve açıkken de bir ölçüm yapıp Deney Defterine ikinci kaydı ekleyin.",
          check(ctx) {
            return ctx.params.eveAktif && ctx.notebookCount >= 2;
          },
          hint: "Eve kutusunu işaretleyin, BB84 çalıştırın ve 'Deney Kaydet'e basın.",
        },
      ],
      theory: {
        equations: [
          {
            title: "Shor-Preskill Asimptotik Anahtar Hızı & Klonlanamazlık",
            formula: "R = max(0, 1 − 2 H₂(QBER))   |   H₂(x) = −x log₂ x − (1−x) log₂(1−x)",
            points: [
              "<strong>No-Cloning Teoremi:</strong> Bilinmeyen |ψ⟩ kuantum durumu kusursuz kopyalanamaz; Eve'in her müdahalesi kaçınılmaz olarak iz (QBER) bırakır.",
              "<strong>Hata Düzeltme + Gizlilik Artırma:</strong> Cascade protokolü bit hatalarını temizler; Toeplitz evrensel hash matrisi Eve'in bilgisini üstel olarak sıfırlar.",
            ],
          },
        ],
        calc: {
          title: "BB84 Sonlu Anahtar & Gizlilik Artırma Hesaplayıcı",
          fields: [
            { id: "n", label: "Elenen Bit Sayısı N_sift", def: 10000 },
            { id: "q", label: "QBER (%)", def: 4.5 },
          ],
          compute(v) {
            const q = Math.min(0.49, Math.max(0, v.q / 100));
            const r = Math.max(0, 1 - 1.16 * h2(q) - h2(q));
            return `QBER = ${(q * 100).toFixed(2)}%\nİkili Entropi H₂(Q) = ${h2(q).toFixed(4)}\nPratik Oran (f_EC=1.16): ${(r * 100).toFixed(2)}%\nNet Güvenli Anahtar: ${Math.floor(v.n * r)} bit`;
          },
        },
      },
      codeGen(live) {
        return `from quantro.crypto import BB84

# Quantro MOD-04 · BB84 QKD Simülasyonu
res = BB84.simulate(num_qubits=256, eve_present=${live.params.eveAktif ? "True" : "False"})
print("Sifted uzunluk:", len(res.final_key), "| QBER:", "${live.params.qberPct}%")`;
      },
    },

    5: {
      code: "MOD-05",
      title: "Heisenberg Belirsizlik, Sıkıştırılmış Durumlar & Dalga Paketi",
      estMinutes: 30,
      readLive() {
        const dx = Number(document.getElementById("dx")?.value || 1);
        const dp = 0.5 / dx;
        const eZero = (dp * dp) / 2;
        return {
          params: { dx, dpMin: dp.toFixed(3) },
          metrics: [
            { k: "Konum Δx", v: dx.toFixed(2) + " a₀" },
            { k: "Min. Momentum Δp", v: dp.toFixed(3) + " ℏ/a₀" },
            { k: "Sıfır-Nokta Enerjisi", v: eZero.toFixed(3) + " E_h" },
            { k: "Sıkıştırma (dB)", v: (-20 * Math.log10(dx)).toFixed(1) + " dB" },
          ],
        };
      },
      scenarios: [
        {
          name: "Minimum Belirsizlik (Koherent Durum)",
          desc: "Δx = 0.71, Δp = 0.71 — simetrik Gauss dalga paketi.",
          apply() {
            document.getElementById("dx").value = 0.71;
            if (window.uH) window.uH();
          },
        },
        {
          name: "Konum Sıkıştırılmış (LIGO / Atomik)",
          desc: "Δx = 0.15 — momentum belirsizliği patlar (Δp = 3.33)!",
          apply() {
            document.getElementById("dx").value = 0.15;
            if (window.uH) window.uH();
          },
        },
        {
          name: "Momentum Keskin (Düzlem Dalga Limiti)",
          desc: "Δx = 6.00 — dalga paketi uzayda yayılır, Δp → 0.083.",
          apply() {
            document.getElementById("dx").value = 6.0;
            if (window.uH) window.uH();
          },
        },
      ],
      sweeps: [
        {
          id: "dx_energy",
          label: "Konum Δx vs Min. Momentum Δp & Sıfır-Nokta Kinetik Enerji E₀",
          xLabel: "Konum Belirsizliği Δx",
          yLabel: "Δp / Kinetik Enerji",
          min: 0.2,
          max: 4.0,
          points: 60,
          secLabel: "Kütle Oranı m/m_e",
          secDefault: 1,
          secMin: 0.5,
          secMax: 10,
          secStep: 0.5,
          run(xs, m) {
            const dps = xs.map((x) => 0.5 / x);
            const e0s = xs.map((x) => 1 / (8 * m * x * x));
            return {
              series: [
                { name: "Min. Momentum Δp = 1/(2Δx)", color: "#00c8f0", data: dps },
                { name: "Kinetik Taban E₀ = 1/(8mΔx²)", color: "#d4a853", data: e0s },
              ],
            };
          },
        },
        {
          id: "squeeze_db",
          label: "Sıkıştırma Parametresi r vs Kuadratür Varyansları (LIGO)",
          xLabel: "Sıkıştırma Parametresi r",
          yLabel: "Kuadratür ΔX₁, ΔX₂",
          min: 0,
          max: 1.8,
          points: 50,
          secLabel: "Kayıp Oranı η_loss",
          secDefault: 0,
          secMin: 0,
          secMax: 0.4,
          secStep: 0.05,
          run(xs, loss) {
            const x1 = xs.map((r) => Math.sqrt((1 - loss) * Math.exp(-2 * r) + loss));
            const x2 = xs.map((r) => Math.sqrt((1 - loss) * Math.exp(2 * r) + loss));
            return {
              series: [
                { name: "Sıkıştırılmış ΔX₁", color: "#38e5a7", data: x1 },
                { name: "Anti-sıkıştırılmış ΔX₂", color: "#ff6b6b", data: x2 },
              ],
              refLine: { y: 1.0, label: "Standart Kuantum Sınırı (SQL)" },
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. Simetrik Koherent Durum Kalibrasyonu",
          est: "5 dk",
          desc: "Δx = 0.71 ayarlayıp faz uzayı elipsinin daireye döndüğünü gözlemleyin ve kaydedin.",
          check(ctx) {
            return Math.abs(ctx.params.dx - 0.71) < 0.05 && ctx.notebookCount >= 1;
          },
          hint: "'Minimum Belirsizlik' senaryosuna tıklayın ve 'Deney Kaydet'e basın.",
        },
        {
          id: "m2",
          title: "2. Çekirdekte Elektron Neden Bulunamaz?",
          est: "7 dk",
          desc: "Doğal birimlerde (ℏ=1) Δx = 0.20 konum kısıtlaması altında minimum momentum Δp kaç olur?",
          answer: 2.5,
          tol: 0.1,
          unit: "ℏ/a₀",
          hint: "Δp = 0.5 / Δx = 0.5 / 0.20 = 2.5.",
        },
        {
          id: "m3",
          title: "3. LIGO Kuantum Sıkıştırma (Squeezing)",
          est: "7 dk",
          desc: "Kayıpsız (η=0) sıkıştırmada r = 1.0 için ΔX₁ = e⁻ʳ yaklaşık kaçtır? (Standart kuantum sınırının ne kadarına iner?)",
          answer: 0.368,
          tol: 0.03,
          unit: "SQL",
          hint: "Tarayıcıda 'Sıkıştırma r vs Kuadratür' grafiğinde r=1.0 noktasına bakın: e⁻¹ ≈ 0.368.",
        },
        {
          id: "m4",
          title: "4. Alan Korunumu (Liouville / Wigner)",
          est: "5 dk",
          desc: "Δx = 0.15 ve Δx = 6.00 durumlarının her ikisinde de Δx·Δp çarpımı (ℏ=1) kaçtır?",
          answer: 0.5,
          tol: 0.02,
          unit: "ℏ",
          hint: "Gauss dalga paketi her zaman minimum belirsizlik sınırında kalır: Δx·Δp = 0.5.",
        },
        {
          id: "m5",
          title: "5. İki Rejim Karşılaştırması",
          est: "6 dk",
          desc: "Konum sıkıştırılmış ve momentum keskin rejimlerin ikisini de deftere kaydedin.",
          check(ctx) {
            return ctx.notebookCount >= 2;
          },
          hint: "İki farklı Δx değeri için 'Deney Kaydet' butonunu kullanın.",
        },
      ],
      theory: {
        equations: [
          {
            title: "Robertson-Schrödinger Genelleştirilmiş Belirsizlik Bağıntısı",
            formula: "σ_A · σ_B ≥ ½ |⟨[Â, B̂]⟩|   ⇒   Δx · Δp ≥ ℏ / 2",
            points: [
              "<strong>Fourier İkiliği:</strong> Konum uzayında dar bir Gauss paketi ψ(x), momentum uzayında geniş bir φ(p) paketinin Fourier dönüşümüdür.",
              "<strong>Sıkıştırılmış Işık:</strong> LIGO kütleçekim dalgası dedektörleri, faz kuadratürünü sıkıştırarak standart kuantum sınırının ~6 dB altına iner.",
            ],
          },
        ],
        calc: {
          title: "SI Birimlerinde Heisenberg Sınır Hesaplayıcı",
          fields: [{ id: "dxnm", label: "Konum Δx (nm)", def: 0.1 }],
          compute(v) {
            const dx = Math.max(1e-9, v.dxnm) * 1e-9;
            const dp = HBAR / (2 * dx);
            const dvElec = dp / 9.1093837e-31;
            const eEv = (dp * dp) / (2 * 9.1093837e-31) / 1.602176634e-19;
            return `Δx = ${dx.toExponential(2)} m\nMin Δp = ${dp.toExponential(3)} kg·m/s\nElektron Δv = ${(dvElec / 1e3).toExponential(2)} km/s (${((dvElec / C) * 100).toFixed(2)}% c)\nTaban Kinetik Enerji ≈ ${eEv.toFixed(2)} eV`;
          },
        },
      },
      codeGen(live) {
        return `from quantro.physics import heisenberg_uncertainty

# Quantro MOD-05 · Heisenberg Belirsizlik Analizi
res = heisenberg_uncertainty(delta_x=${live.params.dx}e-10)
print("Min Δp:", res["min_delta_p_kg_m_s"])`;
      },
    },

    6: {
      code: "MOD-06",
      title: "Kerr & Schwarzschild Kara Delik Termodinamiği",
      estMinutes: 35,
      readLive() {
        const mSolar = Math.max(1, Number(document.getElementById("bh-mass")?.value || 10));
        const M = mSolar * MSUN;
        const rsKm = (2 * G * M) / (C * C) / 1000;
        const tH = (HBAR * C * C * C) / (8 * Math.PI * G * M * KB);
        const tauYr = (5120 * Math.PI * G * G * M * M * M) / (HBAR * Math.pow(C, 4)) / 3.15576e7;
        const fIscoHz = 2197 / mSolar; // Schwarzschild ISCO orbital freq approx
        return {
          params: { massSolar: mSolar, rsKm: rsKm.toExponential(3) },
          metrics: [
            {
              k: "Schwarzschild r_s",
              v: rsKm > 1e5 ? rsKm.toExponential(2) + " km" : rsKm.toFixed(1) + " km",
            },
            {
              k: "Foton Küresi (1.5 r_s)",
              v:
                (rsKm * 1.5 > 1e5 ? (rsKm * 1.5).toExponential(2) : (rsKm * 1.5).toFixed(1)) +
                " km",
            },
            { k: "Hawking Buharlaşma τ", v: tauYr.toExponential(2) + " yıl" },
            {
              k: "ISCO Yörünge Frekansı",
              v: fIscoHz > 1 ? fIscoHz.toFixed(1) + " Hz" : fIscoHz.toExponential(2) + " Hz",
            },
          ],
        };
      },
      scenarios: [
        {
          name: "Yıldızsal Kara Delik (10 M☉)",
          desc: "r_s ≈ 29.5 km — X-ışını ikilisi (Cygnus X-1 sınıfı).",
          apply() {
            document.getElementById("bh-mass").value = 10;
            if (window.uBH) window.uBH();
          },
        },
        {
          name: "GW150914 Birleşmesi (62 M☉)",
          desc: "LIGO'nun ilk kütleçekim dalgası tespiti; 3 M☉ enerjiye dönüştü.",
          apply() {
            document.getElementById("bh-mass").value = 62;
            if (window.uBH) window.uBH();
          },
        },
        {
          name: "Sgr A* (Samanyolu Merkezi · 4.3M M☉)",
          desc: "EHT tarafından 2022'de doğrudan görüntülendi.",
          apply() {
            document.getElementById("bh-mass").value = 4300000;
            if (window.uBH) window.uBH();
          },
        },
        {
          name: "M87* (6.5 Milyar M☉)",
          desc: "Gölge çapı ~42 mikro-arksaniye, 5000 ışık yılı rölativistik jet.",
          apply() {
            document.getElementById("bh-mass").value = 6500000000;
            if (window.uBH) window.uBH();
          },
        },
      ],
      sweeps: [
        {
          id: "kerr_spin",
          label: "Kerr Dönüş Parametresi a* vs ISCO Yarıçapı & Işınım Verimi η",
          xLabel: "Boyutsuz Dönüş a* = Jc/(GM²)",
          yLabel: "r_ISCO / r_g  ve  Verim η (%)",
          min: 0,
          max: 0.998,
          points: 60,
          secLabel: "Ölçek",
          secDefault: 1,
          secMin: 1,
          secMax: 1,
          secStep: 1,
          run(xs) {
            const isco = [];
            const eff = [];
            for (let i = 0; i < xs.length; i++) {
              const r = kerrIsco(xs[i]);
              isco.push(r);
              const eSpec = Math.sqrt(1 - 2 / (3 * r));
              eff.push((1 - eSpec) * 100);
            }
            return {
              series: [
                { name: "ISCO Yarıçapı (r_g)", color: "#00c8f0", data: isco },
                { name: "Yığılma Verimi η (%) / 5", color: "#d4a853", data: eff.map((e) => e / 5) },
              ],
              refLine: { y: 6.0, label: "Schwarzschild ISCO = 6 r_g" },
            };
          },
        },
        {
          id: "hawking_mass",
          label: "log₁₀(M/M☉) vs log₁₀(Hawking Sıcaklığı T_H [K])",
          xLabel: "log₁₀(M / M☉)",
          yLabel: "log₁₀(T_H / K)",
          min: 0,
          max: 10,
          points: 50,
          secLabel: "CMB Eşiği (2.725 K)",
          secDefault: 1,
          secMin: 1,
          secMax: 1,
          secStep: 1,
          run(xs) {
            const logT = xs.map((lm) => Math.log10(6.169e-8) - lm);
            return {
              series: [{ name: "log₁₀(T_H [K])", color: "#d4a853", data: logT }],
              refLine: { y: Math.log10(2.725), label: "CMB 2.725 K (Büyüme Eşiği)" },
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. Yıldızsal vs Süperkütleli Kara Delik Kıyaslaması",
          est: "6 dk",
          desc: "10 M☉ ve M87* (6.5B M☉) senaryolarını çalıştırıp ikisini de Deney Defterine kaydedin.",
          check(ctx) {
            return ctx.notebookCount >= 2;
          },
          hint: "İki farklı kara delik senaryosunu seçip her biri için 'Deney Kaydet'e basın.",
        },
        {
          id: "m2",
          title: "2. Schwarzschild ISCO & Foton Küresi",
          est: "6 dk",
          desc: "10 M☉'lik dönmeyen bir kara deliğin Schwarzschild yarıçapı ~29.5 km ise, foton küresi (1.5 r_s) kaç km'dir?",
          answer: 44.3,
          tol: 1.5,
          unit: "km",
          hint: "1.5 × 29.53 km ≈ 44.3 km (Canlı telemetri kartında da görünür).",
        },
        {
          id: "m3",
          title: "3. Ekstremal Kerr Dönüşünde ISCO Çöküşü",
          est: "8 dk",
          desc: "Kerr taramasında a* = 0 iken r_ISCO = 6 r_g'dir. Thorne limiti a* = 0.998'de r_ISCO kaç r_g'ye iner?",
          answer: 1.24,
          tol: 0.12,
          unit: "r_g",
          hint: "Tarayıcıda 'Kerr Dönüşü a* vs ISCO' grafiğinin sağ ucunu (a*=0.998) fare ile okuyun: ≈ 1.24 r_g.",
        },
        {
          id: "m4",
          title: "4. Kuasar Enerji Verimi vs Nükleer Füzyon",
          est: "6 dk",
          desc: "Hidrojen füzyonu kütle-enerji veriminde %0.7 iken, a*=0.998 Kerr kara deliğinin yığılma diski verimi η yaklaşık yüzde kaçtır?",
          answer: 32,
          tol: 5,
          unit: "%",
          hint: "Grafikte altın eğri (η/5) sağ uçta ~6.4'e ulaşır ⇒ 6.4 × 5 ≈ %32 (füzyondan ~45 kat verimli!).",
        },
        {
          id: "m5",
          title: "5. İlkel Kara Delik Buharlaşması",
          est: "6 dk",
          desc: "Teori sekmesindeki hesaplayıcıyı kullanarak M = 10¹² kg ilkel kara deliğin Hawking sıcaklığını inceleyin ve deftere 3. kaydı ekleyin.",
          check(ctx) {
            return ctx.notebookCount >= 3;
          },
          hint: "GW150914 veya Sgr A* senaryosunu da kaydederek defterde 3 farklı kütle ölçeği oluşturun.",
        },
      ],
      theory: {
        equations: [
          {
            title: "Kara Delik Termodinamiği & Kerr Metriği",
            formula:
              "r_+ = r_g(1 + √(1 − a*²))   |   T_H = ℏc³ / (8πGMk_B)   |   S_BH = k_B c³ A / (4Gℏ)",
            points: [
              "<strong>Bekenstein-Hawking Entropisi:</strong> Kara delik entropisi hacimle değil, olay ufkunun yüzey alanı A ile orantılıdır (Holografik İlke).",
              "<strong>ISCO & Kuasarlar:</strong> Hızlı dönen Kerr kara deliklerinde yığılma diski ufka çok yaklaşabildiği için kütle enerjisinin %30+'sı ışınıma dönüşür.",
            ],
          },
        ],
        calc: {
          title: "Mikro / İlkel Kara Delik Hawking Hesaplayıcı",
          fields: [{ id: "kg", label: "Kütle (log₁₀ kg · örn. 12 = 10¹² kg)", def: 12 }],
          compute(v) {
            const M = Math.pow(10, v.kg);
            const rs = (2 * G * M) / (C * C);
            const tH = (HBAR * C * C * C) / (8 * Math.PI * G * M * KB);
            const tau = (5120 * Math.PI * G * G * M * M * M) / (HBAR * Math.pow(C, 4));
            return `M = ${M.toExponential(2)} kg\nr_s = ${rs.toExponential(3)} m\nHawking T_H = ${tH.toExponential(3)} K\nBuharlaşma Süresi = ${(tau / 3.15576e7).toExponential(3)} yıl`;
          },
        },
      },
      codeGen(live) {
        return `from quantro.astrophysics import black_hole

# Quantro MOD-06 · Kara Delik Termodinamiği
bh = black_hole(mass_solar=${live.params.massSolar})
print("Schwarzschild (km):", bh.schwarzschild_radius_km)`;
      },
    },

    7: {
      code: "MOD-07",
      title: "Görelilikçi Doppler, Kozmolojik Spektroskopi & Işınım Demeti",
      estMinutes: 30,
      readLive() {
        const z = Number(document.getElementById("zs")?.value || 0.1);
        const l0 = Number(document.getElementById("ls")?.value || 656);
        const lObs = l0 * (1 + z);
        const beta = ((1 + z) * (1 + z) - 1) / ((1 + z) * (1 + z) + 1);
        const gamma = 1 / Math.sqrt(Math.max(1e-9, 1 - beta * beta));
        return {
          params: { z, lambda0: l0, lambdaObs: lObs.toFixed(1) },
          metrics: [
            { k: "Gözlenen λ_obs", v: lObs.toFixed(1) + " nm" },
            { k: "Rölativistik β = v/c", v: beta.toFixed(4) },
            { k: "Lorentz Faktörü γ", v: gamma.toFixed(3) },
            {
              k: "Spektral Bant",
              v:
                lObs < 380
                  ? "UV"
                  : lObs <= 750
                    ? "Görünür"
                    : lObs <= 2500
                      ? "Yakın-IR (JWST)"
                      : "Orta-IR",
            },
          ],
        };
      },
      scenarios: [
        {
          name: "Hα Çizgisi · 3C 273 Kuasarı (z=0.158)",
          desc: "656 nm Hidrojen-alfa çizgisi 760 nm yakın kızılötesine kayar.",
          apply() {
            document.getElementById("ls").value = 656;
            if (window.setZ) window.setZ(0.16);
          },
        },
        {
          name: "Lyman-α · Erken Evren (z=6.5)",
          desc: "Reiyonizasyon çağı galaksileri neden JWST NIRCam gerektirir?",
          apply() {
            document.getElementById("ls").value = 380;
            if (window.setZ) window.setZ(6.5);
          },
        },
        {
          name: "Aşırı Kırmızıya Kayma (z=10.0)",
          desc: "Evren henüz ~470 milyon yaşındayken yayılan fotonlar.",
          apply() {
            document.getElementById("ls").value = 500;
            if (window.setZ) window.setZ(10.0);
          },
        },
      ],
      sweeps: [
        {
          id: "beta_z",
          label: "Hız β = v/c vs Rölativistik z ve Klasik Yaklaşım Hatası",
          xLabel: "Hız β = v/c",
          yLabel: "Kırmızıya Kayma z",
          min: 0.01,
          max: 0.95,
          points: 60,
          secLabel: "Görüş Açısı θ (°)",
          secDefault: 0,
          secMin: 0,
          secMax: 90,
          secStep: 5,
          run(xs, ang) {
            const rad = (ang * Math.PI) / 180;
            const zRel = xs.map((b) => (1 + b * Math.cos(rad)) / Math.sqrt(1 - b * b) - 1);
            const zCl = xs.map((b) => b * Math.cos(rad));
            return {
              series: [
                { name: "Rölativistik z(β,θ)", color: "#00c8f0", data: zRel },
                { name: "Klasik z = β cos θ", color: "#d4a853", data: zCl },
              ],
            };
          },
        },
        {
          id: "z_band",
          label: "Kırmızıya Kayma z vs Gözlenen Hα (656 nm) & [O III] (501 nm) (µm)",
          xLabel: "Kırmızıya Kayma z",
          yLabel: "Gözlenen Dalga Boyu (µm)",
          min: 0,
          max: 12,
          points: 50,
          secLabel: "JWST NIRCam Üst Sınırı (5 µm)",
          secDefault: 1,
          secMin: 1,
          secMax: 1,
          secStep: 1,
          run(xs) {
            return {
              series: [
                {
                  name: "Hα (656 nm) → µm",
                  color: "#ff6b6b",
                  data: xs.map((z) => 0.6563 * (1 + z)),
                },
                {
                  name: "[O III] (501 nm) → µm",
                  color: "#38e5a7",
                  data: xs.map((z) => 0.5007 * (1 + z)),
                },
              ],
              refLine: { y: 5.0, label: "JWST NIRCam Limiti (5.0 µm)" },
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. Hα Çizgisinin Kızılötesine Kayması",
          est: "5 dk",
          desc: "λ₀ = 656 nm ve z = 1.0 iken gözlemlenen dalga boyu λ_obs kaç nm olur?",
          answer: 1312,
          tol: 5,
          unit: "nm",
          hint: "λ_obs = λ₀(1 + z) = 656 × 2 = 1312 nm.",
        },
        {
          id: "m2",
          title: "2. Rölativistik vs Klasik Sapma",
          est: "7 dk",
          desc: "β = 0.80 (θ=0°) hızla uzaklaşan bir kaynağın rölativistik kırmızıya kayması z = √((1+β)/(1−β)) − 1 kaçtır?",
          answer: 2.0,
          tol: 0.08,
          unit: "z",
          hint: "√(1.8 / 0.2) − 1 = √9 − 1 = 2.0 (Klasik formül 0.8 vererek %60 hata yapar!).",
        },
        {
          id: "m3",
          title: "3. Enine (Transverse) Doppler Etkisi",
          est: "7 dk",
          desc: "Tarayıcıda θ = 90° seçin (klasik Doppler = 0!). β = 0.866 iken sırf zaman genişlemesinden (γ − 1) kaynaklanan kırmızıya kayma z kaçtır?",
          answer: 1.0,
          tol: 0.08,
          unit: "z",
          hint: "β = √3/2 ≈ 0.866 için γ = 2 ⇒ z = γ − 1 = 1.0.",
        },
        {
          id: "m4",
          title: "4. JWST NIRCam Hα Kesim Noktası",
          est: "6 dk",
          desc: "JWST NIRCam en fazla 5.0 µm'ye kadar gözlem yapabilir. Hα (0.656 µm) çizgisi hangi z değerinden sonra NIRCam dışına çıkar?",
          answer: 6.62,
          tol: 0.25,
          unit: "z",
          hint: "0.6563 × (1 + z) = 5.0 ⇒ z ≈ 6.62.",
        },
        {
          id: "m5",
          title: "5. İki Galaksiyi Deftere Kaydet",
          est: "5 dk",
          desc: "Düşük-z ve yüksek-z iki galaksi gözlemini Deney Defterine kaydedin.",
          check(ctx) {
            return ctx.notebookCount >= 2;
          },
          hint: "İki farklı senaryoyu yükleyip her biri için 'Deney Kaydet'e basın.",
        },
      ],
      theory: {
        equations: [
          {
            title: "Özel Görelilikçi Doppler & Kozmolojik Ölçek Faktörü",
            formula: "1 + z = γ(1 + β cos θ)   |   1 + z_koz = a(t₀) / a(t_emit)",
            points: [
              "<strong>Enine Doppler:</strong> θ = 90° açısında bile 1 + z = γ > 1 kırmızıya kayma gözlenir — özel göreliliğin doğrudan kanıtıdır.",
              "<strong>Rölativistik Işınım Demeti:</strong> Kuasar jetlerinde gözlenen parlaklık δ³ (veya δ⁴) ile artar; δ = [γ(1 − β cos θ)]⁻¹.",
            ],
          },
        ],
        calc: {
          title: "Rölativistik Jet Beaming (δ³) Hesaplayıcı",
          fields: [
            { id: "beta", label: "Jet Hızı β = v/c", def: 0.95 },
            { id: "theta", label: "Görüş Açısı θ (°)", def: 10 },
          ],
          compute(v) {
            const b = Math.min(0.9999, Math.max(0, v.beta));
            const g = 1 / Math.sqrt(1 - b * b);
            const d = 1 / (g * (1 - b * Math.cos((v.theta * Math.PI) / 180)));
            return `Lorentz γ = ${g.toFixed(2)}\nDoppler Faktörü δ = ${d.toFixed(2)}\nParlaklık Artışı δ³ = ${Math.pow(d, 3).toFixed(1)}×\nGörünür Süperlüminal Hız β_app = ${((b * Math.sin((v.theta * Math.PI) / 180)) / (1 - b * Math.cos((v.theta * Math.PI) / 180))).toFixed(2)} c`;
          },
        },
      },
      codeGen(live) {
        return `from quantro.astrophysics import relativistic_doppler

# Quantro MOD-07 · Görelilikçi Doppler
res = relativistic_doppler(velocity_km_s=30000)
print("z:", "${live.params.z}", "| λ_obs:", "${live.params.lambdaObs} nm")`;
      },
    },

    8: {
      code: "MOD-08",
      title: "Kuantum Işınlanma Protokolü, Gürültülü Bell Kanalı & Sadakat",
      estMinutes: 30,
      readLive() {
        const lines = document.querySelectorAll("#tele-log .tele-line").length;
        return {
          params: { adimSayisi: lines },
          metrics: [
            { k: "Klasik İletişim", v: "2 bit (m₀, m₁)" },
            { k: "Tüketilen Dolanıklık", v: "1 ebit (|Φ⁺⟩)" },
            { k: "Klasik Sadakat Sınırı", v: "F_cl = 66.7%" },
            { k: "İdeal Kuantum Sadakat", v: "F_q = 100.0%" },
          ],
        };
      },
      scenarios: [
        {
          name: "Tam Işınlanma Protokolünü Çalıştır",
          desc: "3-kübitlik Bell ölçümü + 2 klasik bit + Bob Pauli düzeltmesi.",
          apply() {
            if (window.teleRun) window.teleRun();
          },
        },
        {
          name: "Protokolü Sıfırla & Yeniden Örnekle",
          desc: "Farklı ANU kuantum ölçüm sonuçlarıyla (00, 01, 10, 11) tekrar dene.",
          apply() {
            if (window.teleReset) window.teleReset();
            setTimeout(() => window.teleRun && window.teleRun(), 150);
          },
        },
      ],
      sweeps: [
        {
          id: "werner_fid",
          label: "Bell Çifti Görünürlüğü V vs Ortalama Işınlanma Sadakati F̄",
          xLabel: "Bell Çifti Görünürlüğü V (Werner)",
          yLabel: "Ortalama Sadakat F̄",
          min: 0,
          max: 1,
          points: 50,
          secLabel: "Klasik Bit Hatası p_cl",
          secDefault: 0,
          secMin: 0,
          secMax: 0.25,
          secStep: 0.025,
          run(xs, pcl) {
            const fq = xs.map((v) => ((1 + 2 * v) / 3) * (1 - 2 * pcl) + 0.5 * 2 * pcl);
            return {
              series: [{ name: "Kuantum Işınlanma F̄(V)", color: "#00c8f0", data: fq }],
              refLine: { y: 2 / 3, label: "Klasik Ölç-Hazırla Sınırı (2/3)" },
            };
          },
        },
        {
          id: "amp_damp",
          label: "Genlik Sönümlemesi γ vs Işınlanan Durum Sadakati (|0⟩ vs |1⟩ vs |+⟩)",
          xLabel: "Sönümleme γ (T₁ kaybı)",
          yLabel: "Sadakat F",
          min: 0,
          max: 1,
          points: 50,
          secLabel: "Ölçek",
          secDefault: 1,
          secMin: 1,
          secMax: 1,
          secStep: 1,
          run(xs) {
            return {
              series: [
                {
                  name: "Ortalama F̄(γ)",
                  color: "#d4a853",
                  data: xs.map((g) => 1 - (2 * g) / 3 + (g * g) / 6),
                },
                { name: "|1⟩ Durumu F(γ)", color: "#ff6b6b", data: xs.map((g) => 1 - g) },
                {
                  name: "|+⟩ Durumu F(γ)",
                  color: "#38e5a7",
                  data: xs.map((g) => 0.5 * (1 + Math.sqrt(1 - g))),
                },
              ],
              refLine: { y: 2 / 3, label: "Klasik Sınır 2/3" },
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. 3-Kübit Işınlanma Protokolünü Doğrula",
          est: "5 dk",
          desc: "Işınlanma protokolünü çalıştırın ve Bob'un düzeltme kapısını (I, X, Z veya ZX) not edip Deney Defterine kaydedin.",
          check(ctx) {
            return ctx.notebookCount >= 1;
          },
          hint: "'⚛ Işınla' butonuna basın ve 'Deney Kaydet' ile oturuma işleyin.",
        },
        {
          id: "m2",
          title: "2. Kuantum Avantaj Eşiği (Werner Görünürlüğü)",
          est: "7 dk",
          desc: "F̄ = (1 + 2V)/3 formülüne göre kuantum ışınlanmanın klasik 2/3 sınırını aşması için Bell çifti görünürlüğü V en az kaç olmalıdır?",
          answer: 0.5,
          tol: 0.03,
          unit: "V_min",
          hint: "(1 + 2V)/3 > 2/3 ⇒ 1 + 2V > 2 ⇒ V > 0.5.",
        },
        {
          id: "m3",
          title: "3. Işık Hızından Hızlı İletişim Neden İmkansız?",
          est: "6 dk",
          desc: "Alice'in Bell ölçümü sonrası Bob'un yoğunluk matrisi I/2 (tam karışık) olur. Bob'un durumu kurtarması için Alice'ten kaç klasik bit gelmesi şarttır?",
          answer: 2,
          tol: 0,
          unit: "bit",
          hint: "4 olası Bell sonucunu (00, 01, 10, 11) kodlamak için tam 2 klasik bit ışık hızıyla iletilmelidir.",
        },
        {
          id: "m4",
          title: "4. T₁ Genlik Sönümlemesi Eşiği",
          est: "7 dk",
          desc: "Genlik sönümlemesi taramasında |1⟩ durumunun sadakati F = 1 − γ ne zaman klasik 2/3 sınırının altına düşer?",
          answer: 0.333,
          tol: 0.03,
          unit: "γ_crit",
          hint: "1 − γ = 2/3 ⇒ γ = 1/3 ≈ 0.333.",
        },
        {
          id: "m5",
          title: "5. İki Farklı Ölçüm Sonucu Kaydı",
          est: "5 dk",
          desc: "Protokolü yeniden çalıştırarak 2. bir ışınlanma kaydını Deney Defterine ekleyin.",
          check(ctx) {
            return ctx.notebookCount >= 2;
          },
          hint: "Sıfırla + Işınla yapıp 'Deney Kaydet'e basın.",
        },
      ],
      theory: {
        equations: [
          {
            title: "Bennett-Brassard-Crépeau-Jozsa-Peres (1993) Ayrışımı",
            formula: "|ψ⟩_A |Φ⁺⟩_BC = ½ [ |Φ⁺⟩|ψ⟩ + |Φ⁻⟩Z|ψ⟩ + |Ψ⁺⟩X|ψ⟩ + |Ψ⁻⟩XZ|ψ⟩ ]",
            points: [
              "<strong>Durumun Yok Edilmesi:</strong> Alice'in Bell ölçümü orijinal |ψ⟩'yi yok eder; bu sayede No-Cloning teoremi ihlal edilmez.",
              "<strong>Micius Uydusu (2017):</strong> 1400 km uzay-yer hattında ortalama F̄ = 0.80 ± 0.01 sadakatle klasik 2/3 sınırı aşılmıştır.",
            ],
          },
        ],
        calc: {
          title: "Bell Sonucu → Pauli Düzeltme & Sadakat Hesaplayıcı",
          fields: [{ id: "v", label: "Bell Görünürlüğü V (0..1)", def: 0.8 }],
          compute(v) {
            const V = Math.min(1, Math.max(0, v.v));
            const F = (1 + 2 * V) / 3;
            return `Ortalama Sadakat F̄ = ${(F * 100).toFixed(2)}%\nKlasik Sınır (66.67%) Üzerinde mi? ${F > 2 / 3 ? "EVET ✓ (Kuantum Avantaj)" : "HAYIR ✗"}\nDüzeltme Tablosu: 00→I, 01→X, 10→Z, 11→ZX`;
          },
        },
      },
      codeGen() {
        return `from quantro.physics import quantum_teleportation

# Quantro MOD-08 · Kuantum Işınlanma (3-Kübit)
res = quantum_teleportation()
print("İdeal simülasyon sadakati:", res["fidelity"], "| Başarı:", res["success"])`;
      },
    },

    9: {
      code: "MOD-09",
      title: "Bloch Küresi, Rabi Salınımları & T₁/T₂ Dekolerans",
      estMinutes: 35,
      readLive() {
        const th = Number(document.getElementById("bloch-th")?.value || 90);
        const ph = Number(document.getElementById("bloch-ph")?.value || 0);
        const tr = (th * Math.PI) / 180;
        const pr = (ph * Math.PI) / 180;
        const x = Math.sin(tr) * Math.cos(pr);
        const y = Math.sin(tr) * Math.sin(pr);
        const z = Math.cos(tr);
        const p1 = Math.sin(tr / 2) * Math.sin(tr / 2);
        return {
          params: { theta: th, phi: ph },
          metrics: [
            {
              k: "Bloch Vektörü (x,y,z)",
              v: `(${x.toFixed(2)}, ${y.toFixed(2)}, ${z.toFixed(2)})`,
            },
            { k: "P(|1⟩) = sin²(θ/2)", v: (p1 * 100).toFixed(1) + "%" },
            { k: "⟨σ_x⟩ / ⟨σ_z⟩", v: `${x.toFixed(2)} / ${z.toFixed(2)}` },
            { k: "Saflık Tr(ρ²)", v: "1.000 (Saf)" },
          ],
        };
      },
      scenarios: [
        {
          name: "Hadamard Ekvatoru |+⟩ (θ=90°, φ=0°)",
          desc: "⟨σ_x⟩ = +1, ⟨σ_z⟩ = 0 — tam X-ekseni öz-durumu.",
          apply() {
            if (window.blochSet) window.blochSet(90, 0);
          },
        },
        {
          name: "T-Kapısı Faz Durumu (θ=90°, φ=45°)",
          desc: "π/8 kapısı uygulaması — evrensel kuantum hesaplamanın anahtarı.",
          apply() {
            if (window.blochSet) window.blochSet(90, 45);
          },
        },
        {
          name: "Sihirli Durum |T⟩ (θ=54.7°, φ=45°)",
          desc: "Hata toleranslı yüzey kodlarında damıtılan magic state.",
          apply() {
            if (window.blochSet) window.blochSet(55, 45);
          },
        },
      ],
      sweeps: [
        {
          id: "rabi_t2",
          label: "Rabi Sürme Süresi t vs Uyarılmış Durum P₁(t) (T₁/T₂ Sönümlü)",
          xLabel: "Sürme Süresi Ω·t (radyan)",
          yLabel: "Olasılık P₁(t)",
          min: 0,
          max: 18.85,
          points: 90,
          secLabel: "Dekolerans Oranı Γ/Ω",
          secDefault: 0.08,
          secMin: 0,
          secMax: 0.4,
          secStep: 0.02,
          run(xs, gam) {
            const pDamped = xs.map((t) => 0.5 * (1 - Math.exp(-gam * t) * Math.cos(t)));
            const pIdeal = xs.map((t) => 0.5 * (1 - Math.cos(t)));
            return {
              series: [
                { name: "Sönümlü Rabi P₁(t)", color: "#00c8f0", data: pDamped },
                { name: "İdeal Rabi sin²(Ωt/2)", color: "#d4a853", data: pIdeal },
              ],
              refLine: { y: 0.5, label: "Tam Karışık Limit (0.5)" },
            };
          },
        },
        {
          id: "detuning",
          label: "Frekans Kayması (Detuning) Δ/Ω vs Maks. Geçiş Olasılığı",
          xLabel: "Detuning Δ / Ω",
          yLabel: "Maks. P₁ (Lorentzian)",
          min: -5,
          max: 5,
          points: 80,
          secLabel: "Ölçek",
          secDefault: 1,
          secMin: 1,
          secMax: 1,
          secStep: 1,
          run(xs) {
            return {
              series: [
                {
                  name: "Lorentzian Ω²/(Ω²+Δ²)",
                  color: "#38e5a7",
                  data: xs.map((d) => 1 / (1 + d * d)),
                },
              ],
              refLine: { y: 0.5, label: "FWHM Yarı-Maksimum (Δ=±Ω)" },
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. T-Kapısı Fazını Bloch Küresinde Ayarla",
          est: "5 dk",
          desc: "θ=90°, φ=45° konumuna getirin ve Deney Defterine kaydedin.",
          check(ctx) {
            return ctx.params.theta === 90 && ctx.params.phi === 45 && ctx.notebookCount >= 1;
          },
          hint: "'T-Kapısı Faz Durumu' senaryosuna tıklayıp 'Deney Kaydet'e basın.",
        },
        {
          id: "m2",
          title: "2. π-Darbesi (X Kapısı) Süresi",
          est: "6 dk",
          desc: "Rabi salınımında |0⟩ durumunu tam |1⟩ durumuna çeviren ilk π-darbesi hangi Ω·t değerinde gerçekleşir?",
          answer: 3.14,
          tol: 0.15,
          unit: "rad",
          hint: "P₁(t) = sin²(Ωt/2) = 1 olması için Ωt = π ≈ 3.1416 radyan gerekir.",
        },
        {
          id: "m3",
          title: "3. Rezonans Genişliği (FWHM)",
          est: "7 dk",
          desc: "Detuning taramasında Δ/Ω = 1.0 olduğunda maksimum geçiş olasılığı 1/(1+(Δ/Ω)²) kaça düşer?",
          answer: 0.5,
          tol: 0.03,
          unit: "P₁",
          hint: "1 / (1 + 1²) = 0.50 (Yarı maksimum tam genişlik FWHM = 2Ω).",
        },
        {
          id: "m4",
          title: "4. Bloch Vektörü Z-Bileşeni",
          est: "6 dk",
          desc: "θ = 60° iken ⟨σ_z⟩ = cos(θ) beklenti değeri kaçtır?",
          answer: 0.5,
          tol: 0.02,
          unit: "⟨σ_z⟩",
          hint: "cos(60°) = 0.50.",
        },
        {
          id: "m5",
          title: "5. İki Farklı Bloch Durumu Kaydı",
          est: "6 dk",
          desc: "Ekvator ve Sihirli Durum |T⟩ olmak üzere en az 2 durumu deftere kaydedin.",
          check(ctx) {
            return ctx.notebookCount >= 2;
          },
          hint: "İki farklı ön ayar seçip 'Deney Kaydet' butonunu kullanın.",
        },
      ],
      theory: {
        equations: [
          {
            title: "Bloch Temsili & Lindblad T₁/T₂ Sönümlemesi",
            formula: "ρ = ½(I + r·σ)   |   T₂ ≤ 2 T₁   |   P₁(t) = (Ω²/Ω_R²) sin²(Ω_R t / 2)",
            points: [
              "<strong>Saf vs Karışık:</strong> |r| = 1 küre yüzeyindeki saf durumları; |r| < 1 küre içindeki dekolere karışık durumları gösterir.",
              "<strong>Süperiletken Transmon Kübitler:</strong> Modern donanımlarda tipik T₁ ≈ 100–300 µs, tek-kübit π-darbesi ≈ 20 ns'dir.",
            ],
          },
        ],
        calc: {
          title: "Kübit Kapı Sadakati (T₁/T₂ Sınırı) Hesaplayıcı",
          fields: [
            { id: "tg", label: "Kapı Süresi t_g (ns)", def: 25 },
            { id: "t1", label: "T₁ (µs)", def: 150 },
            { id: "t2", label: "T₂ (µs)", def: 100 },
          ],
          compute(v) {
            const tg = v.tg * 1e-3; // us
            const err = tg / (3 * v.t1) + tg / (3 * v.t2);
            return `Koherens Sınırlı Kapı Hatası ≈ ${(err * 100).toFixed(4)}%\nTeorik Kapı Sadakati F ≈ ${((1 - err) * 100).toFixed(4)}%\nT₂ ≤ 2T₁ Fiziksel Koşulu: ${v.t2 <= 2 * v.t1 ? "Sağlanıyor ✓" : "İhlal! ✗"}`;
          },
        },
      },
      codeGen(live) {
        return `from quantro.bloch import BlochSphere
import math

# Quantro MOD-09 · Bloch Küresi Durumu
b = BlochSphere()
print("θ=${live.params.theta}°, φ=${live.params.phi}° | z =", round(math.cos(math.radians(${live.params.theta})), 4))`;
      },
    },

    10: {
      code: "MOD-10",
      title: "Schrödinger'in Kedisi, Çevresel Dekolerans & Yoğunluk Matrisi",
      estMinutes: 30,
      readLive() {
        const p = Number(document.getElementById("cat-ps")?.value || 50) / 100;
        const coh = Math.sqrt(p * (1 - p));
        const sVon = h2(p);
        return {
          params: { bozunmaP: (p * 100).toFixed(0) + "%" },
          metrics: [
            { k: "Çapraz Terim |ρ₀₁|", v: coh.toFixed(3) },
            { k: "Ölçüm Sonrası Entropi", v: sVon.toFixed(3) + " bit" },
            { k: "Kutu Kapalı Saflık", v: "1.000 (Saf)" },
            { k: "Çöküş Sonrası Saflık", v: (p * p + (1 - p) * (1 - p)).toFixed(3) },
          ],
        };
      },
      scenarios: [
        {
          name: "Maksimal Kedi Süperpozisyonu (p = %50)",
          desc: "|ρ₀₁| = 0.500 maksimum koherens; ölçüm entropisi 1.0 bit.",
          apply() {
            document.getElementById("cat-ps").value = 50;
            if (window.catSetP) window.catSetP();
          },
        },
        {
          name: "Nadir Bozunma Rejimi (p = %10)",
          desc: "Yarı ömrün erken evresi — düşük çöküş entropisi (0.47 bit).",
          apply() {
            document.getElementById("cat-ps").value = 10;
            if (window.catSetP) window.catSetP();
          },
        },
        {
          name: "Yüksek Bozunma (p = %85)",
          desc: "Çekirdek büyük olasılıkla bozunmuş; kutuyu açıp ANU ile test et.",
          apply() {
            document.getElementById("cat-ps").value = 85;
            if (window.catSetP) window.catSetP();
            if (window.catOpen) window.catOpen();
          },
        },
      ],
      sweeps: [
        {
          id: "decoherence_t",
          label: "Dekolerans Zamanı t/τ_D vs Koherens |ρ₀₁(t)| & Saflık Tr(ρ²)",
          xLabel: "Boyutsuz Zaman t / τ_D",
          yLabel: "Koherens & Saflık",
          min: 0,
          max: 5,
          points: 60,
          secLabel: "Kedi Ayrımı |α|²",
          secDefault: 1,
          secMin: 0.5,
          secMax: 6,
          secStep: 0.5,
          run(xs, a2) {
            const coh = xs.map((t) => 0.5 * Math.exp(-a2 * t));
            const pur = xs.map((t) => 0.5 * (1 + Math.exp(-2 * a2 * t)));
            return {
              series: [
                { name: "Saflık Tr(ρ²)", color: "#d4a853", data: pur },
                { name: "Koherens |ρ₀₁(t)|", color: "#00c8f0", data: coh },
              ],
              refLine: { y: 0.5, label: "Klasik Karışım Limiti Tr(ρ²)=0.5" },
            };
          },
        },
        {
          id: "cat_entropy",
          label: "Bozunma Olasılığı p vs Çöküş Entropisi H(p) & Çapraz Koherens",
          xLabel: "Bozunma Olasılığı p",
          yLabel: "Bit / Genlik",
          min: 0.01,
          max: 0.99,
          points: 60,
          secLabel: "Ölçek",
          secDefault: 1,
          secMin: 1,
          secMax: 1,
          secStep: 1,
          run(xs) {
            return {
              series: [
                {
                  name: "Von Neumann Entropisi H(p)",
                  color: "#38e5a7",
                  data: xs.map((p) => h2(p)),
                },
                {
                  name: "Başlangıç Koherensi √(p(1−p))",
                  color: "#00c8f0",
                  data: xs.map((p) => Math.sqrt(p * (1 - p))),
                },
              ],
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. Maksimal Süperpozisyon Deneyi",
          est: "5 dk",
          desc: "p = %50 yapıp kutuyu açın ve ölçüm sonucunu Deney Defterine kaydedin.",
          check(ctx) {
            return ctx.notebookCount >= 1;
          },
          hint: "p=%50 iken '🐱 Kutuyu Aç' ve ardından 'Deney Kaydet'e basın.",
        },
        {
          id: "m2",
          title: "2. Makroskopik Kedi Neden Süperpozisyonda Kalmaz?",
          est: "7 dk",
          desc: "Dekolerans hızı Γ ∝ |α|²'dir. |α|² = 4 yapıldığında koherensin 1/e'ye düşme süresi t/τ_D kaça iner?",
          answer: 0.25,
          tol: 0.03,
          unit: "τ_D",
          hint: "e^(−4·t/τ_D) = e⁻¹ ⇒ t/τ_D = 1/4 = 0.25.",
        },
        {
          id: "m3",
          title: "3. Klasik Karışımın Saflığı",
          est: "6 dk",
          desc: "p=%50 olan bir kedi durumu tamamen dekolere olduğunda (ρ = diag(0.5, 0.5)), saflık Tr(ρ²) kaçtır?",
          answer: 0.5,
          tol: 0.02,
          unit: "Tr(ρ²)",
          hint: "0.5² + 0.5² = 0.50 (Saf durumda 1.00, tam klasik karışımda 0.50).",
        },
        {
          id: "m4",
          title: "4. Radyoaktif Bozunma Yarı Ömrü",
          est: "6 dk",
          desc: "p(t) = 1 − 2^(−t/T½) yasasına göre 2 yarı ömür (t = 2 T½) sonunda bozunma olasılığı yüzde kaçtır?",
          answer: 75,
          tol: 1,
          unit: "%",
          hint: "1 − 2⁻² = 1 − 0.25 = %75.",
        },
        {
          id: "m5",
          title: "5. Farklı Olasılıklarda Deney Defteri",
          est: "6 dk",
          desc: "En az 2 farklı bozunma olasılığı (örn. %10 ve %85) için defter kaydı alın.",
          check(ctx) {
            return ctx.notebookCount >= 2;
          },
          hint: "Farklı p değerleriyle kutuyu açıp 'Deney Kaydet'e basın.",
        },
      ],
      theory: {
        equations: [
          {
            title: "Zurek Dekolerans Modeli & Yoğunluk Matrisi",
            formula: "ρ(t) = [[1−p, √(p(1−p)) e^(−|α|² t/τ_D)], [√(p(1−p)) e^(−|α|² t/τ_D), p]]",
            points: [
              "<strong>Çevresel İzleme:</strong> Hava molekülleri ve 300 K termal fotonlar makroskopik nesnelerin faz bilgisini ~10⁻²³ saniyede çevreye sızdırır.",
              "<strong>Mikrodalga Kavite Kedileri:</strong> Serge Haroche (2012 Nobel) tek foton düzeyinde |α|≈2–4 kedi durumlarının dekoleransını doğrudan ölçmüştür.",
            ],
          },
        ],
        calc: {
          title: "Kedi Durumu Dekolerans Süresi Hesaplayıcı",
          fields: [
            { id: "nbar", label: "Ortalama Foton Sayısı n̄ = |α|²", def: 4 },
            { id: "tcav", label: "Kavite Ömrü τ_cav (ms)", def: 130 },
          ],
          compute(v) {
            const td = v.tcav / (2 * Math.max(0.1, v.nbar));
            return `Foton Sayısı n̄ = ${v.nbar}\nKedi Dekolerans Süresi τ_D = τ_cav / (2n̄) = ${td.toFixed(2)} ms\nNot: n̄ = 10²³ makroskopik cisim için τ_D → ~10⁻²³ s!`;
          },
        },
      },
      codeGen(live) {
        return `from quantro.physics import schrodinger_cat

# Quantro MOD-10 · Schrödinger'in Kedisi & Dekolerans
res = schrodinger_cat(decay_probability=${parseInt(live.params.bozunmaP, 10) / 100}, observe=True)
print("Gözlem:", res["observation"])`;
      },
    },

    11: {
      code: "MOD-11",
      title: "Kuantum Tünelleme, Ramsauer Rezonansı & STM Spektroskopisi",
      estMinutes: 35,
      readLive() {
        const E = Number(document.getElementById("tun-es")?.value || 200) / 100;
        const V = Number(document.getElementById("tun-bs")?.value || 400) / 100;
        const a = Number(document.getElementById("tun-ws")?.value || 50) / 100;
        const T = tunnelT(E, V, a);
        const wkb = E < V ? Math.exp(-2 * 5.123 * Math.sqrt(V - E) * a) : 1;
        return {
          params: { E_eV: E, V0_eV: V, a_nm: a },
          metrics: [
            {
              k: "Kesin İletim T(E)",
              v: T > 1e-4 ? (T * 100).toFixed(3) + "%" : T.toExponential(2),
            },
            {
              k: "WKB Yaklaşımı",
              v: wkb > 1e-4 ? (wkb * 100).toFixed(3) + "%" : wkb.toExponential(2),
            },
            { k: "Rejim", v: E < V ? "Tünelleme (E < V₀)" : "Engel Üstü Rezonans (E ≥ V₀)" },
            {
              k: "Sızma Derinliği 1/κ",
              v: E < V ? (1 / (5.123 * Math.sqrt(V - E))).toFixed(3) + " nm" : "Salınımlı",
            },
          ],
        };
      },
      scenarios: [
        {
          name: "STM Mikroskop Ucu (a = 0.30 nm)",
          desc: "E=2.0 eV, V₀=4.0 eV — 0.1 nm yaklaşma akımı ~10× artırır!",
          apply() {
            if (window.tunPreset) window.tunPreset("stm");
          },
        },
        {
          name: "NAND Flash Oksit Bariyeri",
          desc: "E=3.5 eV, V₀=4.0 eV, a=0.95 nm — Fowler-Nordheim tünelleme.",
          apply() {
            if (window.tunPreset) window.tunPreset("flash");
          },
        },
        {
          name: "Ramsauer Rezonans Zirvesi (E > V₀)",
          desc: "E=3.8 eV, V₀=2.0 eV, a=0.60 nm — engel üstü yapıcı girişim!",
          apply() {
            document.getElementById("tun-es").value = 380;
            document.getElementById("tun-bs").value = 200;
            document.getElementById("tun-ws").value = 60;
            if (window.tunCalc) window.tunCalc();
          },
        },
      ],
      sweeps: [
        {
          id: "t_energy",
          label: "Enerji E/V₀ vs Kesin İletim T(E) (Ramsauer Rezonansları Dahil!)",
          xLabel: "Enerji Oranı E / V₀",
          yLabel: "İletim Olasılığı T(E)",
          min: 0.05,
          max: 2.5,
          points: 120,
          secLabel: "Engel Kalınlığı a (nm)",
          secDefault: 0.5,
          secMin: 0.15,
          secMax: 1.2,
          secStep: 0.05,
          run(xs, a) {
            const V = 4.0;
            const tEx = xs.map((r) => tunnelT(r * V, V, a));
            const tWkb = xs.map((r) =>
              r < 1 ? Math.exp(-2 * 5.123 * Math.sqrt(V * (1 - r)) * a) : 1,
            );
            return {
              series: [
                { name: "Kesin Schrödinger T(E)", color: "#00c8f0", data: tEx },
                { name: "WKB Yaklaşımı", color: "#d4a853", data: tWkb },
              ],
              refLine: { y: 1.0, label: "Tam İletim Rezonansı (T=1)" },
            };
          },
        },
        {
          id: "t_width",
          label: "STM Boşluk Kalınlığı a (nm) vs log₁₀(T) — Atomik Çözünürlük",
          xLabel: "Bariyer Kalınlığı a (nm)",
          yLabel: "log₁₀(T)",
          min: 0.1,
          max: 1.2,
          points: 60,
          secLabel: "İş Fonksiyonu V₀−E (eV)",
          secDefault: 2.0,
          secMin: 0.5,
          secMax: 5.0,
          secStep: 0.25,
          run(xs, dV) {
            const V = 2 + dV;
            const E = 2;
            return {
              series: [
                {
                  name: "log₁₀ T(a)",
                  color: "#38e5a7",
                  data: xs.map((a) => Math.log10(Math.max(1e-18, tunnelT(E, V, a)))),
                },
              ],
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. STM Akım Hassasiyeti Ölçümü",
          est: "6 dk",
          desc: "STM senaryosunu (a=0.30 nm) çalıştırıp kaydedin; sonra a=0.40 nm yapıp tekrar kaydedin.",
          check(ctx) {
            return ctx.notebookCount >= 2;
          },
          hint: "Önce 'STM Elektronu' senaryosunu kaydedin, sonra kalınlığı 0.40 nm yapıp 2. kez kaydedin.",
        },
        {
          id: "m2",
          title: "2. 1 Ångström (0.1 nm) Değişimin Akıma Etkisi",
          est: "7 dk",
          desc: "V₀−E = 2.0 eV için κ ≈ 7.24 nm⁻¹'dir. Engel kalınlığı Δa = 0.1 nm artarsa T ≈ e^(−2κa) yaklaşık kaç kat azalır?",
          answer: 4.25,
          tol: 0.45,
          unit: "kat",
          hint: "exp(2 × 7.24 × 0.1) = exp(1.448) ≈ 4.26 kat (V₀−E=4 eV iş fonksiyonunda ~10 kat!).",
        },
        {
          id: "m3",
          title: "3. Engel Üstünde Kuantum Yansıması!",
          est: "7 dk",
          desc: "Klasik fizikte E > V₀ ise parçacık %100 geçer. Tarayıcıda 'Enerji E/V₀ vs T(E)' grafiğini inceleyin: E = V₀ (E/V₀ = 1.0, a=0.5 nm, V₀=4 eV) iken T tam 1 mi, yoksa yaklaşık kaçtır?",
          answer: 0.13,
          tol: 0.05,
          unit: "T",
          hint: "E/V₀ = 1.0 noktasında fareyle okuyun: T = 1 / (1 + k₀²a²/4) ≈ 0.13 (%87 kuantum yansıması!).",
        },
        {
          id: "m4",
          title: "4. Ramsauer-Townsend Rezonans Koşulu",
          est: "6 dk",
          desc: "E > V₀ bölgesinde T(E) = 1.0 zirveleri, sin(k₂a) = 0 yani k₂a = nπ olduğunda oluşur. İlk rezonans n = 1 için a = 0.5 nm, V₀ = 4 eV iken E/V₀ yaklaşık kaçtır?",
          answer: 1.38,
          tol: 0.1,
          unit: "E/V₀",
          hint: "Grafikte E/V₀ > 1 bölgesindeki ilk T = 1.0 zirvesinin yatay eksen değerini okuyun (~1.38).",
        },
        {
          id: "m5",
          title: "5. Flash Bellek Bariyer Raporu",
          est: "5 dk",
          desc: "Flash Bellek senaryosunu da Deney Defterine ekleyip 3 farklı teknolojiyi kıyaslayın.",
          check(ctx) {
            return ctx.notebookCount >= 3;
          },
          hint: "'Flash Bellek Yazma' butonuna basıp 'Deney Kaydet'e tıklayın.",
        },
      ],
      theory: {
        equations: [
          {
            title: "Zamandan Bağımsız 1D Schrödinger Bariyer Çözümü",
            formula: "T(E<V₀) = [1 + V₀² sinh²(κa) / (4E(V₀−E))]⁻¹   |   κ = √(2m(V₀−E)) / ℏ",
            points: [
              "<strong>Ramsauer-Townsend Rezonansı:</strong> E > V₀ iken sinh → i·sin dönüşümüyle k₂a = nπ koşulunda tam geçirgenlik (T=1) doğar.",
              "<strong>Güneş Füzyonu (Gamow Penceresi):</strong> Güneş çekirdeğindeki protonların enerjisi (~1.3 keV) Coulomb bariyerinin (~1 MeV) çok altındadır; yıldızlar tünelleme olmadan parlayamazdı.",
            ],
          },
        ],
        calc: {
          title: "Özel Bariyer & Kütle (Elektron / Proton) Hesaplayıcı",
          fields: [
            { id: "e", label: "Enerji E (eV)", def: 2.0 },
            { id: "v", label: "Engel V₀ (eV)", def: 4.5 },
            { id: "a", label: "Kalınlık a (nm)", def: 0.5 },
          ],
          compute(v) {
            const T = tunnelT(v.e, v.v, v.a);
            const kap = v.e < v.v ? 5.123 * Math.sqrt(v.v - v.e) : 0;
            return `Kesin İletim T = ${T > 1e-4 ? (T * 100).toFixed(4) + "%" : T.toExponential(3)}\nYansıma R = ${((1 - T) * 100).toFixed(4)}%\nSönümleme κ = ${kap.toFixed(3)} nm⁻¹\nSızma Derinliği 1/κ = ${kap > 0 ? (1 / kap).toFixed(3) + " nm" : "Yok (E≥V₀)"}`;
          },
        },
      },
      codeGen(live) {
        return `from quantro.physics import quantum_tunneling

# Quantro MOD-11 · 1D Dikdörtgen Bariyer Tünelleme
res = quantum_tunneling(barrier_width_nm=${live.params.a_nm}, barrier_height_ev=${live.params.V0_eV}, particle_energy_ev=${live.params.E_eV})
print("T:", res["transmission_coefficient_T"])`;
      },
    },

    12: {
      code: "MOD-12",
      title: "Çift Yarık Girişimi, Kırınım Zarfı & Tamamlayıcılık (V²+D²≤1)",
      estMinutes: 35,
      readLive() {
        const a = Number(document.getElementById("ds-slit")?.value || 10);
        const d = Number(document.getElementById("ds-sep")?.value || 45);
        const lam = Number(document.getElementById("ds-wave")?.value || 6);
        const which = !!document.getElementById("ds-which")?.checked;
        // Allowed integer orders satisfy m*a = n*d and |m*lambda/d| <= 1.
        let missingOrder = null;
        for (let m = 1; m <= Math.floor(d / lam); m++) {
          if (Math.abs((m * a) / d - Math.round((m * a) / d)) < 1e-10) {
            missingOrder = m;
            break;
          }
        }
        return {
          params: { a, d, lambda: lam, gozlem: which },
          metrics: [
            { k: "sinθ uzayında saçak aralığı λ/d", v: (lam / d).toFixed(3) },
            {
              k: "İlk fiziksel kayıp mertebe",
              v: missingOrder === null ? "Yok" : "m = " + missingOrder,
            },
            { k: "Görünürlük V", v: which ? "0.00 (Çöktü)" : "1.00 (Tam Girişim)" },
            {
              k: "Ayırt Edilebilirlik D",
              v: which ? "1.00 (Yol Biliniyor)" : "0.00 (Yol Belirsiz)",
            },
          ],
        };
      },
      scenarios: [
        {
          name: "Klasik Girişim (Gözlem Kapalı · 2000 Parçacık)",
          desc: "Tek tek düşen parçacıklardan oluşan keskin girişim saçakları.",
          apply() {
            document.getElementById("ds-which").checked = false;
            document.getElementById("ds-n").value = "2000";
            if (window.dsFire) window.dsFire();
          },
        },
        {
          name: "Hangi-Yol Gözlemi (Dekolerans · D = 1)",
          desc: "Yol bilgisi ölçülünce girişim tamamen kaybolur (V = 0).",
          apply() {
            document.getElementById("ds-which").checked = true;
            document.getElementById("ds-n").value = "2000";
            if (window.dsFire) window.dsFire();
          },
        },
        {
          name: "Kayıp Mertebe (d/a = 3.0)",
          desc: "a=15, d=45: 3. girişim zirvesi kırınım sıfırıyla çakışıp yok olur!",
          apply() {
            document.getElementById("ds-slit").value = 15;
            document.getElementById("ds-sep").value = 45;
            document.getElementById("ds-which").checked = false;
            if (window.dsSet) window.dsSet();
            if (window.dsFire) window.dsFire();
          },
        },
      ],
      sweeps: [
        {
          id: "fraunhofer",
          label: "Ekran Açısı θ (°) vs Girişim × Kırınım Şiddeti I(θ)",
          xLabel: "Açı θ (derece)",
          yLabel: "Normalize Şiddet I(θ)",
          min: -90,
          max: 90,
          points: 361,
          secLabel: "Görünürlük V (0..1)",
          secDefault: 1.0,
          secMin: 0,
          secMax: 1,
          secStep: 0.1,
          run(xs, V) {
            const a = Number(document.getElementById("ds-slit")?.value || 10);
            const d = Number(document.getElementById("ds-sep")?.value || 45);
            const lam = Number(document.getElementById("ds-wave")?.value || 6);
            const inten = [];
            const env = [];
            for (let i = 0; i < xs.length; i++) {
              const s = Math.sin((xs[i] * Math.PI) / 180);
              const alpha = (Math.PI * a * s) / lam;
              const beta = (Math.PI * d * s) / lam;
              const sinc = Math.abs(alpha) < 1e-6 ? 1 : Math.sin(alpha) / alpha;
              const diff = sinc * sinc;
              env.push(diff);
              inten.push(diff * (0.5 + 0.5 * V * Math.cos(2 * beta)));
            }
            return {
              series: [
                { name: "Girişim I(θ)", color: "#00c8f0", data: inten },
                { name: "Tek-Yarık Kırınım Zarfı", color: "#d4a853", data: env },
              ],
            };
          },
        },
        {
          id: "duality",
          label: "Englert-Greenberger İkiliği: Yol Bilgisi D vs Görünürlük V",
          xLabel: "Yol Ayırt Edilebilirliği D",
          yLabel: "Maks. Görünürlük V = √(1−D²)",
          min: 0,
          max: 1,
          points: 60,
          secLabel: "Ölçek",
          secDefault: 1,
          secMin: 1,
          secMax: 1,
          secStep: 1,
          run(xs) {
            return {
              series: [
                {
                  name: "Kuantum Sınırı V = √(1−D²)",
                  color: "#38e5a7",
                  data: xs.map((d) => Math.sqrt(Math.max(0, 1 - d * d))),
                },
              ],
              refLine: { y: 0.707, label: "D = V = 1/√2 (Eşit İkilik)" },
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. Girişim vs Hangi-Yol Kıyaslaması",
          est: "6 dk",
          desc: "Gözlem kapalı ve açık olarak 2000'er parçacık fırlatıp ikisini de Deney Defterine kaydedin.",
          check(ctx) {
            return ctx.notebookCount >= 2;
          },
          hint: "İlk iki senaryo kartını çalıştırıp her biri için 'Deney Kaydet'e basın.",
        },
        {
          id: "m2",
          title: "2. Kayıp Mertebe (Missing Order) Bulmacası",
          est: "7 dk",
          desc: "Yarık genişliği a=10, yarık aralığı d=40 yapılırsa kaçıncı girişim maksimumu (m = d/a) kırınım sıfırı nedeniyle kaybolur?",
          answer: 4,
          tol: 0.1,
          unit: "m",
          hint: "d sin θ = m λ ve a sin θ = λ eşitliklerinden m = d / a = 40 / 10 = 4.",
        },
        {
          id: "m3",
          title: "3. Kısmi Yol Bilgisi (Englert-Greenberger Bağıntısı)",
          est: "7 dk",
          desc: "V² + D² = 1 saf kuantum sınırında, hangi-yol dedektörü D = 0.60 ayırt edilebilirlik veriyorsa maksimum girişim görünürlüğü V kaç kalır?",
          answer: 0.8,
          tol: 0.03,
          unit: "V",
          hint: "V = √(1 − 0.6²) = √0.64 = 0.80 (3-4-5 üçgeni!).",
        },
        {
          id: "m4",
          title: "4. Dalga Boyunu İkiye Katlamak",
          est: "5 dk",
          desc: "λ dalga boyu 2 katına çıkarılırsa saçak aralığı Δy = λL/d kaç katına çıkar?",
          answer: 2,
          tol: 0.05,
          unit: "kat",
          hint: "Δy doğrudan λ ile doğru orantılıdır: 2 kat.",
        },
        {
          id: "m5",
          title: "5. Kırınım Zarfı Kaydı",
          est: "5 dk",
          desc: "'Kayıp Mertebe (d/a = 3.0)' senaryosunu yükleyip 3. kaydı deftere ekleyin.",
          check(ctx) {
            return ctx.notebookCount >= 3;
          },
          hint: "3. senaryo kartına tıklayıp 'Deney Kaydet'e basın.",
        },
      ],
      theory: {
        equations: [
          {
            title: "Fraunhofer Girişim-Kırınım & Bohr Tamamlayıcılığı",
            formula:
              "I(θ) = I₀ · sinc²(πa sinθ / λ) · [½ + ½ V cos(2πd sinθ / λ)]   |   V² + D² ≤ 1",
            points: [
              "<strong>Tek Foton / Tek Elektron:</strong> Parçacıklar ekrana tek tek nokta olarak düşse de istatistiksel dağılım kendi dalga fonksiyonuyla girişim verir.",
              "<strong>Kuantum Silgi (Quantum Eraser):</strong> Yol bilgisi geri döndürülemez biçimde silinirse, seçilen alt kümede girişim saçakları geri gelir.",
            ],
          },
        ],
        calc: {
          title: "de Broglie Dalga Boyu & Saçak Aralığı Hesaplayıcı",
          fields: [
            { id: "ev", label: "Elektron Kinetik Enerjisi (eV)", def: 100 },
            { id: "dnm", label: "Yarık Aralığı d (nm)", def: 50 },
            { id: "lm", label: "Ekran Uzaklığı L (m)", def: 1.0 },
          ],
          compute(v) {
            const lamNm = 1.2264 / Math.sqrt(Math.max(0.01, v.ev));
            const dyUm = ((lamNm * 1e-9 * v.lm) / (v.dnm * 1e-9)) * 1e6;
            return `de Broglie λ = ${lamNm.toFixed(4)} nm\nSaçak Aralığı Δy = ${dyUm.toFixed(2)} µm`;
          },
        },
      },
      codeGen(live) {
        return `from quantro.physics import double_slit_interference

# Quantro MOD-12 · Çift Yarık Girişimi
# Select a common length scale (micrometres); preserve browser ratios.
res = double_slit_interference(wavelength_nm=${live.params.lambda * 1000}, slit_distance_um=${live.params.d}, slit_width_um=${live.params.a}, visibility=${live.params.gozlem ? 0 : 1})
print("İdeal model, görünürlük:", res["visibility"], " | Örnek sayısı:", len(res["pattern"]))`;
      },
    },

    13: {
      code: "MOD-13",
      title: "Kuantum Yürüyüşü, Balistik ve Klasik Yayılım",
      estMinutes: 35,
      readLive() {
        const N = Number(document.getElementById("qw-steps")?.value || 60);
        const obs = !!document.getElementById("qw-observe")?.checked;
        const p = Number(document.getElementById("qw-bias")?.value ?? 50) / 100;
        const sigC = Math.sqrt(4 * N * p * (1 - p));
        // Same initial right coin and terminal ensemble as the Lab/SDK.
        let u = new Float64Array(2 * N + 1),
          d = new Float64Array(2 * N + 1);
        u[N] = 1;
        for (let step = 0; step < N; step++) {
          const nu = new Float64Array(2 * N + 1),
            nd = new Float64Array(2 * N + 1);
          for (let i = 0; i <= 2 * N; i++) {
            if (i < 2 * N) nu[i + 1] += Math.sqrt(p) * u[i] + Math.sqrt(1 - p) * d[i];
            if (i > 0) nd[i - 1] += Math.sqrt(1 - p) * u[i] - Math.sqrt(p) * d[i];
          }
          u = nu;
          d = nd;
        }
        const probs = Array.from(u, (x, i) => x * x + d[i] * d[i]);
        const norm = probs.reduce((a, b) => a + b, 0);
        const mean = probs.reduce((a, b, i) => a + b * (i - N), 0) / norm;
        const sigQ = Math.sqrt(probs.reduce((a, b, i) => a + b * (i - N - mean) ** 2, 0) / norm);
        return {
          params: { adimN: N, gozlem: obs, bias: p },
          metrics: [
            { k: "Kuantum Yayılım σ_Q", v: (obs ? sigC : sigQ).toFixed(2) },
            { k: "Klasik Yayılım σ_C = √(4Np(1−p))", v: sigC.toFixed(2) },
            {
              k: "Yayılım oranı σ_Q/σ_C (algoritma hızı değil)",
              v: (obs ? 1.0 : sigQ / sigC).toFixed(2) + "×",
            },
            { k: "Rejim", v: obs ? "Difüzif (α = 0.5)" : "Balistik (α = 1.0)" },
          ],
        };
      },
      scenarios: [
        {
          name: "Balistik Kuantum Yürüyüşü (N=80)",
          desc: "Gözlem kapalı — çift uçlu ±N/√2 zirveleri oluşur.",
          apply() {
            document.getElementById("qw-steps").value = 80;
            document.getElementById("qw-observe").checked = false;
            if (window.qwSet) window.qwSet();
            if (window.qwRun) window.qwRun();
          },
        },
        {
          name: "Dekolere Klasik Yürüyüş (N=80 · Gözlem Açık)",
          desc: "Her adımda ölçüm ⇒ Gauss çan eğrisine ve √N yayılıma çöküş!",
          apply() {
            document.getElementById("qw-steps").value = 80;
            document.getElementById("qw-observe").checked = true;
            if (window.qwSet) window.qwSet();
            if (window.qwRun) window.qwRun();
          },
        },
        {
          name: "Derin Asimptotik Rejim (N=150)",
          desc: "Uzun yürüyüşte terminal dağılımların genişliklerini karşılaştırın.",
          apply() {
            document.getElementById("qw-steps").value = 150;
            document.getElementById("qw-observe").checked = false;
            if (window.qwSet) window.qwSet();
            if (window.qwRun) window.qwRun();
          },
        },
      ],
      sweeps: [
        {
          id: "qw_scaling",
          label: "Sembolik yaklaşım: N vs σ (dengeli/simetrik ideal coin)",
          xLabel: "Adım Sayısı N",
          yLabel: "Standart Sapma σ",
          min: 5,
          max: 160,
          points: 60,
          secLabel: "Örnek enterpolasyon ağırlığı (fiziksel dekolerans değil)",
          secDefault: 0,
          secMin: 0,
          secMax: 1,
          secStep: 0.1,
          run(xs, pdec) {
            const sq = xs.map((n) => (1 - pdec) * 0.541 * n + pdec * Math.sqrt(n));
            const sc = xs.map((n) => Math.sqrt(n));
            return {
              series: [
                { name: "Kuantum σ_Q(N)", color: "#00c8f0", data: sq },
                { name: "Klasik σ_C = √N", color: "#d4a853", data: sc },
              ],
            };
          },
        },
        {
          id: "qw_alpha",
          label: "Örnek enterpolasyon (fiziksel dekolerans modeli değil)",
          xLabel: "Ölçüm / Dekolerans Olasılığı p_dec",
          yLabel: "Yayılım Üssü α",
          min: 0,
          max: 1,
          points: 50,
          secLabel: "Ölçek",
          secDefault: 1,
          secMin: 1,
          secMax: 1,
          secStep: 1,
          run(xs) {
            return {
              series: [
                {
                  name: "Üs α (1.0=Balistik → 0.5=Difüzif)",
                  color: "#38e5a7",
                  data: xs.map((p) => 1 - 0.5 * p),
                },
              ],
              refLine: { y: 0.5, label: "Klasik Difüzyon Sınırı (α = 0.5)" },
            };
          },
        },
      ],
      missions: [
        {
          id: "m1",
          title: "1. Balistik vs Difüzif Çöküş Deneyi",
          est: "6 dk",
          desc: "N=80 için önce gözlem kapalı, sonra gözlem açık çalıştırıp ikisini de Deney Defterine kaydedin.",
          check(ctx) {
            return ctx.notebookCount >= 2;
          },
          hint: "İlk iki senaryoyu çalıştırıp her biri için 'Deney Kaydet'e basın.",
        },
        {
          id: "m2",
          title: "2. Hadamard Zirve Konumu (±N/√2)",
          est: "6 dk",
          desc: "Hadamard kuantum yürüyüşünün iki dış zirvesi ±N/√2 konumundadır. N = 100 adımda bu zirveler yaklaşık ± kaç konumundadır?",
          answer: 70.7,
          tol: 2.5,
          unit: "konum",
          hint: "100 / √2 ≈ 70.71.",
        },
        {
          id: "m3",
          title: "3. N = 100'de Kuantum Hızlanma Çarpanı",
          est: "7 dk",
          desc: "σ_Q ≈ 0.541 N ve σ_C = √N formüllerine göre N = 100 adımda σ_Q / σ_C oranı kaçtır?",
          answer: 5.41,
          tol: 0.3,
          unit: "×",
          hint: "(0.541 × 100) / √100 = 54.1 / 10 = 5.41×.",
        },
        {
          id: "m4",
          title: "4. Difüzyon Üssü",
          est: "5 dk",
          desc: "Her adımda gözlem yapıldığında (klasik rastgele yürüyüş) σ ∝ N^α ilişkisinde α kaç olur?",
          answer: 0.5,
          tol: 0.02,
          unit: "α",
          hint: "Klasik rastgele yürüyüşte σ = √N = N^0.5 ⇒ α = 0.5.",
        },
        {
          id: "m5",
          title: "5. Asimptotik N=150 Kaydı",
          est: "6 dk",
          desc: "N=150 balistik yürüyüşü çalıştırıp 3. kaydı Deney Defterine ekleyin.",
          check(ctx) {
            return ctx.notebookCount >= 3;
          },
          hint: "'Derin Asimptotik Rejim' senaryosunu çalıştırıp 'Deney Kaydet'e basın.",
        },
      ],
      theory: {
        equations: [
          {
            title: "Ayrık-Zamanlı Hadamard Kuantum Yürüyüşü Operatörü",
            formula: "U = S · (I ⊗ H_coin)   |   σ_Q(N) ≈ √(1 − 1/√2) · N ≈ 0.541 N",
            points: [
              "<strong>Yayılım:</strong> Dengeli klasik yürüyüş √N, ideal koherent yürüyüş asimptotik olarak N ile yayılır. Yayılım oranı algoritmik hızlanma ölçümü değildir.",
              "<strong>Fotosentez & Biyoloji:</strong> Klorofil komplekslerinde uyarım enerjisinin kuantum yürüyüşüyle reaksiyon merkezine %95+ verimle ulaştığı düşünülmektedir.",
            ],
          },
        ],
        calc: {
          title: "Grover / Kuantum Yürüyüş Arama Adımı Hesaplayıcı",
          fields: [{ id: "db", label: "Veritabanı Boyutu N", def: 1000000 }],
          compute(v) {
            const N = Math.max(4, v.db);
            const cl = N / 2;
            const qm = Math.round((Math.PI / 4) * Math.sqrt(N));
            return `Klasik Ortalama Sorgu: ${cl.toLocaleString("tr-TR")}\nKuantum (Grover/QW) Sorgu: ${qm.toLocaleString("tr-TR")}\nHızlanma Çarpanı: ${(cl / qm).toFixed(1)}×`;
          },
        },
      },
      codeGen(live) {
        return `from quantro.physics import quantum_walk

# Quantro MOD-13 · Ayrık Zamanlı Kuantum Yürüyüşü
qw = quantum_walk(steps=${live.params.adimN}, bias=${live.params.bias ?? 0.5}, observe_every_step=${live.params.gozlem ? "True" : "False"})
print("Terminal standart sapma:", qw["std_deviation"], "| Yayılım oranı:", qw["spread_ratio"])`;
      },
    },
  };
})();
