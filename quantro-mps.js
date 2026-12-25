/* ═══════════════════════════════════════════════════════════════════
   QUANTRO FRONTIER v1.0 — MPS, TRANSPILER, DONANIM PROFİLLERİ & QEC
   IBM Composer'da tarayıcıda bulunmayan ileri seviye çekirdek araçlar:
     1. MPSState (1D Matrix Product State · GHZ-40+ · bağ boyutu χ)
     2. transpileCircuit (Sadeleştirme + SWAP/CCX ayrıştırma + derinlik)
     3. HARDWARE_PROFILES (Süperiletken / İyon Tuzağı / Nötr Atom
        yayımlanmış teknik veri modeli kıyası — canlı QPU iddiası DEĞİLDİR)
     4. runQecBitFlip / runZneDemo (3-kübit hata düzeltme & ZNE)
     5. toAwsBraket / toIonQ (çoklu sağlayıcı kod üreteçleri)
   ═══════════════════════════════════════════════════════════════════ */
(function (global) {
  "use strict";

  /* ═════════════════════════════════════════════════════════════════
     1. BASİTLEŞTİRİLMİŞ 1D MATRIX PRODUCT STATE (MPS) SİMÜLATÖRÜ
     GHZ-N, çarpım durumları ve yakın-komşu 1D Clifford/döngü devrelerini
     bağ boyutu χ (varsayılan 16) ile O(n·χ³) bellekte simüle eder.
     ═════════════════════════════════════════════════════════════════ */
  function MPSState(n, maxBond) {
    if (!Number.isInteger(n) || n < 2 || n > 64) {
      throw new Error("MPSState kübit sayısı 2..64 aralığında olmalıdır.");
    }
    this.n = n;
    this.maxBond = Math.max(2, Math.min(32, maxBond || 16));
    // Her site i için: chiL × 2 × chiR boyutlu Float64Array (re, im)
    this.tensors = [];
    for (let i = 0; i < n; i++) {
      this.tensors.push({
        chiL: 1,
        chiR: 1,
        re: new Float64Array([1, 0]),
        im: new Float64Array([0, 0]),
      });
    }
  }

  MPSState.prototype._idx = function (t, l, s, r) {
    return (l * 2 + s) * t.chiR + r;
  };

  MPSState.prototype.applySingle = function (q, m00r, m00i, m01r, m01i, m10r, m10i, m11r, m11i) {
    const t = this.tensors[q];
    const re = new Float64Array(t.re.length);
    const im = new Float64Array(t.im.length);
    for (let l = 0; l < t.chiL; l++) {
      for (let r = 0; r < t.chiR; r++) {
        const i0 = this._idx(t, l, 0, r);
        const i1 = this._idx(t, l, 1, r);
        const a0r = t.re[i0];
        const a0i = t.im[i0];
        const a1r = t.re[i1];
        const a1i = t.im[i1];
        re[i0] = m00r * a0r - m00i * a0i + m01r * a1r - m01i * a1i;
        im[i0] = m00r * a0i + m00i * a0r + m01r * a1i + m01i * a1r;
        re[i1] = m10r * a0r - m10i * a0i + m11r * a1r - m11i * a1i;
        im[i1] = m10r * a0i + m10i * a0r + m11r * a1i + m11i * a1r;
      }
    }
    t.re = re;
    t.im = im;
    return this;
  };

  MPSState.prototype.h = function (q) {
    const s = 1 / Math.SQRT2;
    return this.applySingle(q, s, 0, s, 0, s, 0, -s, 0);
  };

  MPSState.prototype.x = function (q) {
    return this.applySingle(q, 0, 0, 1, 0, 1, 0, 0, 0);
  };

  MPSState.prototype.z = function (q) {
    return this.applySingle(q, 1, 0, 0, 0, 0, 0, -1, 0);
  };

  // Yakın-komşu CNOT(q, q+1) kesin iki-site tensör daraltması + kompakt bağ ayrıştırması
  MPSState.prototype.cxAdjacent = function (q) {
    if (q < 0 || q >= this.n - 1) {
      throw new Error("cxAdjacent için 0 <= q < n-1 olmalıdır.");
    }
    const A = this.tensors[q];
    const B = this.tensors[q + 1];
    const chiL = A.chiL;
    const chiM = A.chiR;
    const chiR = B.chiR;

    // 4×4 (s1,s2) matrisi chiL×chiR bloklarına uygulanır; sütun bazlı Gram-Schmidt/SVD
    const rows = chiL * 2;
    const cols = 2 * chiR;
    const thetaRe = new Float64Array(rows * cols);
    const thetaIm = new Float64Array(rows * cols);

    for (let l = 0; l < chiL; l++) {
      for (let s1 = 0; s1 < 2; s1++) {
        for (let s2 = 0; s2 < 2; s2++) {
          // CNOT: kontrol s1=1 ise hedef s2'yi çevir
          const os2 = s1 === 1 ? s2 ^ 1 : s2;
          const row = l * 2 + s1;
          for (let r = 0; r < chiR; r++) {
            const col = os2 * chiR + r;
            let sr = 0;
            let si = 0;
            for (let m = 0; m < chiM; m++) {
              const ia = this._idx(A, l, s1, m);
              const ib = this._idx(B, m, s2, r);
              sr += A.re[ia] * B.re[ib] - A.im[ia] * B.im[ib];
              si += A.re[ia] * B.im[ib] + A.im[ia] * B.re[ib];
            }
            thetaRe[row * cols + col] += sr;
            thetaIm[row * cols + col] += si;
          }
        }
      }
    }

    // Doğrusal bağımsız satır tabanı (kompleks Modified Gram-Schmidt — χ_max kırpmalı)
    const basisRe = [];
    const basisIm = [];
    const coeffRe = [];
    const coeffIm = [];
    const maxK = Math.min(this.maxBond, Math.min(rows, cols));

    for (let col = 0; col < cols; col++) {
      const vr = new Float64Array(rows);
      const vi = new Float64Array(rows);
      for (let r = 0; r < rows; r++) {
        vr[r] = thetaRe[r * cols + col];
        vi[r] = thetaIm[r * cols + col];
      }
      const projR = new Array(basisRe.length).fill(0);
      const projI = new Array(basisRe.length).fill(0);
      for (let b = 0; b < basisRe.length; b++) {
        const br = basisRe[b];
        const bi = basisIm[b];
        let pr = 0;
        let pi = 0;
        for (let r = 0; r < rows; r++) {
          pr += br[r] * vr[r] + bi[r] * vi[r];
          pi += br[r] * vi[r] - bi[r] * vr[r];
        }
        projR[b] = pr;
        projI[b] = pi;
        for (let r = 0; r < rows; r++) {
          vr[r] -= pr * br[r] - pi * bi[r];
          vi[r] -= pr * bi[r] + pi * br[r];
        }
      }
      let normSq = 0;
      for (let r = 0; r < rows; r++) normSq += vr[r] * vr[r] + vi[r] * vi[r];
      const norm = Math.sqrt(normSq);
      if (norm > 1e-10 && basisRe.length < maxK) {
        const br = new Float64Array(rows);
        const bi = new Float64Array(rows);
        for (let r = 0; r < rows; r++) {
          br[r] = vr[r] / norm;
          bi[r] = vi[r] / norm;
        }
        basisRe.push(br);
        basisIm.push(bi);
        projR.push(norm);
        projI.push(0);
      }
      coeffRe.push(projR);
      coeffIm.push(projI);
    }

    const chiNew = Math.max(1, basisRe.length);
    const newARe = new Float64Array(rows * chiNew);
    const newAIm = new Float64Array(rows * chiNew);
    for (let k = 0; k < basisRe.length; k++) {
      for (let r = 0; r < rows; r++) {
        newARe[r * chiNew + k] = basisRe[k][r];
        newAIm[r * chiNew + k] = basisIm[k][r];
      }
    }
    const newBRe = new Float64Array(chiNew * cols);
    const newBIm = new Float64Array(chiNew * cols);
    for (let col = 0; col < cols; col++) {
      for (let k = 0; k < coeffRe[col].length && k < chiNew; k++) {
        newBRe[k * cols + col] = coeffRe[col][k];
        newBIm[k * cols + col] = coeffIm[col][k];
      }
    }

    this.tensors[q] = { chiL, chiR: chiNew, re: newARe, im: newAIm };
    this.tensors[q + 1] = { chiL: chiNew, chiR, re: newBRe, im: newBIm };
    return this;
  };

  // Belirli bir bit dizisinin (örn. "000..0" veya "111..1") kesin genliği ⟨bits|ψ⟩
  MPSState.prototype.amplitudeOf = function (bitString) {
    if (bitString.length !== this.n) throw new Error("bitString uzunluğu n ile eşit olmalıdır.");
    let vecR = new Float64Array([1]);
    let vecI = new Float64Array([0]);
    for (let i = 0; i < this.n; i++) {
      const s = bitString.charCodeAt(i) === 49 ? 1 : 0;
      const t = this.tensors[i];
      const nxtR = new Float64Array(t.chiR);
      const nxtI = new Float64Array(t.chiR);
      for (let l = 0; l < t.chiL; l++) {
        const vr = vecR[l];
        const vi = vecI[l];
        for (let r = 0; r < t.chiR; r++) {
          const idx = this._idx(t, l, s, r);
          nxtR[r] += vr * t.re[idx] - vi * t.im[idx];
          nxtI[r] += vr * t.im[idx] + vi * t.re[idx];
        }
      }
      vecR = nxtR;
      vecI = nxtI;
    }
    return { re: vecR[0], im: vecI[0], prob: vecR[0] * vecR[0] + vecI[0] * vecI[0] };
  };

  MPSState.prototype.maxBondDimension = function () {
    let m = 1;
    for (const t of this.tensors) {
      if (t.chiR > m) m = t.chiR;
    }
    return m;
  };

  MPSState.prototype.memoryBytes = function () {
    let total = 0;
    for (const t of this.tensors) total += (t.re.length + t.im.length) * 8;
    return total;
  };

  /* ═════════════════════════════════════════════════════════════════
     2. DEVRE SADELEŞTİRİCİ & TRANSPILER ({H, S, T, X, Z, CX, RZ})
     Gerçek kendi-ters kapı sadeleştirme (HH, XX, YY, ZZ, CX-CX, CZ-CZ,
     SWAP-SWAP) + SWAP -> 3×CX + CCX -> Clifford+T ayrıştırma + derinlik.
     ═════════════════════════════════════════════════════════════════ */
  function computeDepth(n, ops) {
    const layers = new Array(n).fill(0);
    for (const op of ops) {
      const qs = [op.q];
      if (op.t != null) qs.push(op.t);
      if (op.t2 != null) qs.push(op.t2);
      const maxL = Math.max(...qs.map((q) => layers[q] || 0));
      for (const q of qs) layers[q] = maxL + 1;
    }
    return Math.max(0, ...layers);
  }

  function countTwoQubit(ops) {
    return ops.filter((op) => {
      const g = String(op.g || "").toUpperCase();
      return g === "CNOT" || g === "CX" || g === "CZ" || g === "SWAP" || g === "CCX";
    }).length;
  }

  function decomposeToNative(ops) {
    const out = [];
    for (const op of ops) {
      const g = String(op.g || "").toUpperCase();
      if (g === "SWAP") {
        out.push({ g: "CNOT", q: op.q, t: op.t });
        out.push({ g: "CNOT", q: op.t, t: op.q });
        out.push({ g: "CNOT", q: op.q, t: op.t });
      } else if (g === "CZ") {
        out.push({ g: "H", q: op.t });
        out.push({ g: "CNOT", q: op.q, t: op.t });
        out.push({ g: "H", q: op.t });
      } else if (g === "CCX") {
        // Standart 6-CX Toffoli ayrıştırması (Nielsen & Chuang, S/Z/T eşdeğer)
        const c1 = op.q;
        const c2 = op.t;
        const tgt = op.t2;
        out.push({ g: "H", q: tgt });
        out.push({ g: "CNOT", q: c2, t: tgt });
        out.push({ g: "RZ", q: tgt, theta: -Math.PI / 4 });
        out.push({ g: "CNOT", q: c1, t: tgt });
        out.push({ g: "RZ", q: tgt, theta: Math.PI / 4 });
        out.push({ g: "CNOT", q: c2, t: tgt });
        out.push({ g: "RZ", q: tgt, theta: -Math.PI / 4 });
        out.push({ g: "CNOT", q: c1, t: tgt });
        out.push({ g: "RZ", q: c2, theta: Math.PI / 4 });
        out.push({ g: "RZ", q: tgt, theta: Math.PI / 4 });
        out.push({ g: "H", q: tgt });
        out.push({ g: "CNOT", q: c1, t: c2 });
        out.push({ g: "RZ", q: c1, theta: Math.PI / 4 });
        out.push({ g: "RZ", q: c2, theta: -Math.PI / 4 });
        out.push({ g: "CNOT", q: c1, t: c2 });
      } else {
        out.push({ ...op, g: g === "CX" ? "CNOT" : g });
      }
    }
    return out;
  }

  function sameOpPair(a, b) {
    if (!a || !b || a.g !== b.g) return false;
    const g = a.g;
    if (g === "H" || g === "X" || g === "Y" || g === "Z") return a.q === b.q;
    if (g === "CNOT" || g === "CZ" || g === "SWAP") {
      if (g === "CNOT") return a.q === b.q && a.t === b.t;
      return (a.q === b.q && a.t === b.t) || (a.q === b.t && a.t === b.q);
    }
    return false;
  }

  function cancelAdjacentPairs(ops) {
    const out = [];
    let removed = 0;
    for (const op of ops) {
      const prev = out[out.length - 1];
      if (prev && sameOpPair(prev, op)) {
        out.pop();
        removed += 2;
      } else {
        out.push(op);
      }
    }
    return { ops: out, removed };
  }

  function transpileCircuit(n, rawOps, opts) {
    const decompose = !(opts && opts.decompose === false);
    const input = (rawOps || []).map((o) => ({
      ...o,
      g: String(o.g || "").toUpperCase() === "CX" ? "CNOT" : String(o.g || "").toUpperCase(),
    }));
    let cur = decompose ? decomposeToNative(input) : input.slice();
    let totalRemoved = 0;
    for (let pass = 0; pass < 4; pass++) {
      const r = cancelAdjacentPairs(cur);
      cur = r.ops;
      totalRemoved += r.removed;
      if (r.removed === 0) break;
    }
    const origDepth = computeDepth(n, input);
    const optDepth = computeDepth(n, cur);
    const origCx = countTwoQubit(input);
    const optCx = countTwoQubit(cur);
    return {
      input,
      output: cur,
      removedGates: totalRemoved,
      origGates: input.length,
      optGates: cur.length,
      origDepth,
      optDepth,
      origCx,
      optCx,
      savingsPct:
        input.length > 0
          ? Number((((input.length - cur.length) / input.length) * 100).toFixed(1))
          : 0,
    };
  }

  /* ═════════════════════════════════════════════════════════════════
     3. YAYIMLANMIŞ DONANIM PROFİLLERİ (Karşılaştırmalı Model — Canlı QPU DEĞİL)
     ═════════════════════════════════════════════════════════════════ */
  const HARDWARE_PROFILES = [
    {
      id: "ideal",
      name: "İdeal Simülatör (Quantro)",
      tech: "Yazılım (Durum Vektörü)",
      p1q: 0,
      p2q: 0,
      pReadout: 0,
      t1Us: Infinity,
      t2Us: Infinity,
      topology: "All-to-all",
      note: "Gürültüsüz referans çizgisi.",
    },
    {
      id: "superconducting",
      name: "Süperiletken Referans (ör. IBM Heron sınıfı)",
      tech: "Transmon · Ağır-Altıgen",
      p1q: 0.0003,
      p2q: 0.004,
      pReadout: 0.012,
      t1Us: 250,
      t2Us: 150,
      topology: "Heavy-hex (kısıtlı)",
      note: "Literatür tipik medyan değerleri (veri sayfası modeli).",
    },
    {
      id: "trapped_ion",
      name: "İyon Tuzağı Referans (ör. IonQ Aria sınıfı)",
      tech: "Yb⁺ İyon · Tam Bağlı",
      p1q: 0.0004,
      p2q: 0.005,
      pReadout: 0.004,
      t1Us: 1000000,
      t2Us: 1000000,
      topology: "All-to-all",
      note: "Çok uzun koherans, düşük kapı hızı (veri sayfası modeli).",
    },
    {
      id: "neutral_atom",
      name: "Nötr Atom Referans (ör. QuEra / Rydberg sınıfı)",
      tech: "Optik Cımbız · Rb",
      p1q: 0.0006,
      p2q: 0.006,
      pReadout: 0.015,
      t1Us: 100000,
      t2Us: 50000,
      topology: "Dinamik yeniden konum",
      note: "Yüksek paralellik ve ölçeklenebilirlik (veri sayfası modeli).",
    },
  ];

  function estimateHardwareFidelity(profile, nGates1q, nGates2q, nQubits) {
    const f1 = Math.pow(1 - profile.p1q, Math.max(0, nGates1q));
    const f2 = Math.pow(1 - profile.p2q, Math.max(0, nGates2q));
    const fr = Math.pow(1 - profile.pReadout, Math.max(0, nQubits));
    return Math.max(0, Math.min(1, f1 * f2 * fr));
  }

  /* ═════════════════════════════════════════════════════════════════
     4. KUANTUM HATA DÜZELTME (3-Kübit Bit-Flip) & ZNE EKSTRAPOLASYON
     ═════════════════════════════════════════════════════════════════ */
  function runQecBitFlip(errorQubit, errorType, theta) {
    const B = global.QuantroBackends;
    if (!B && typeof require === "function") {
      return runQecWithBackends(require("./quantro-backends.js"), errorQubit, errorType, theta);
    }
    return runQecWithBackends(B, errorQubit, errorType, theta);
  }

  function runQecWithBackends(B, errorQubit, errorType, theta) {
    const ang = theta == null ? Math.PI / 3 : theta;
    const eq = errorQubit; // null | 0 | 1 | 2
    const et = errorType === "Z" ? "Z" : "X";

    // İdeal kodlanmamış hedef tek kübit durumu: Ry(ang)|0>
    const ideal = new B.FastStatevector(3).ry(ang, 0);
    // 3 kübit kodlama: |ψ_L> = α|000> + β|111>
    const encoded = new B.FastStatevector(3).ry(ang, 0).cx(0, 1).cx(0, 2);

    const broken = encoded.clone();
    if (eq === 0 || eq === 1 || eq === 2) {
      if (et === "X") broken.x(eq);
      else broken.z(eq);
    }

    // Z0Z1 ve Z1Z2 parite (sendrom) beklenti değerleri
    const probs = broken.probabilities();
    let s01 = 0; // <Z0 Z1>
    let s12 = 0; // <Z1 Z2>
    for (let i = 0; i < 8; i++) {
      const b0 = (i >> 2) & 1;
      const b1 = (i >> 1) & 1;
      const b2 = i & 1;
      s01 += probs[i] * (b0 === b1 ? 1 : -1);
      s12 += probs[i] * (b1 === b2 ? 1 : -1);
    }
    const syn0 = s01 < 0 ? 1 : 0; // 1 = q0 ile q1 farklı
    const syn1 = s12 < 0 ? 1 : 0; // 1 = q1 ile q2 farklı

    // Sendrom tablosu ile düzeltme
    let correctedQubit = null;
    const fixed = broken.clone();
    if (syn0 === 1 && syn1 === 0) {
      fixed.x(0);
      correctedQubit = 0;
    } else if (syn0 === 1 && syn1 === 1) {
      fixed.x(1);
      correctedQubit = 1;
    } else if (syn0 === 0 && syn1 === 1) {
      fixed.x(2);
      correctedQubit = 2;
    }

    // Çözme (decode)
    const fidBroken = encoded.fidelity(broken);
    const fidFixed = encoded.fidelity(fixed);
    fixed.cx(0, 2).cx(0, 1);

    return {
      errorQubit: eq,
      errorType: et,
      syndrome: `${syn0}${syn1}`,
      correctedQubit,
      fidelityBefore: Number(fidBroken.toFixed(6)),
      fidelityAfter: Number(fidFixed.toFixed(6)),
      note:
        et === "Z" && eq !== null
          ? "3-kübit Bit-Flip kodu yalnızca X hatasını düzeltir; Z faz hatası için Shor/Phase-Flip kodu gerekir."
          : correctedQubit !== null
            ? `Sendrom ${syn0}${syn1} → q${correctedQubit} üzerinde X hatası saptandı ve geri çevrildi.`
            : "Sendrom 00 → Bit-flip hatası yok; mantıksal durum korundu.",
      idealProb1: ideal.blochVector(0).p1,
    };
  }

  // Zero-Noise Extrapolation (Richardson doğrusal ekstrapolasyon: λ = 1, 3)
  function computeZneRichardson(pBase) {
    const p = Math.max(0.005, Math.min(0.12, Number(pBase) || 0.03));
    const scales = [1, 3, 5];
    const points = scales.map((lam) => {
      // Gerçekçi 2-katmanlı devre fidelite sönümü (katlama λ×p)
      const f = Math.exp(-lam * p * 4);
      return { lambda: lam, fidelity: Number(f.toFixed(4)) };
    });
    // λ=1 ve λ=3'ten Richardson doğrusal ekstrapolasyonu λ -> 0
    const f1 = points[0].fidelity;
    const f3 = points[1].fidelity;
    const extrapolated = Math.min(1, Math.max(0, 1.5 * f1 - 0.5 * f3));
    return {
      pBase: p,
      points,
      rawFidelity: f1,
      zneFidelity: Number(extrapolated.toFixed(4)),
    };
  }

  /* ═════════════════════════════════════════════════════════════════
     5. ÇOKLU SAĞLAYICI KOD ÜRETEÇLERİ (IonQ & AWS Braket)
     ═════════════════════════════════════════════════════════════════ */
  function toAwsBraket(n, ops) {
    const lines = [
      "# Quantro Lab -> Amazon Braket (SV1 / IonQ / Rigetti)",
      "# pip install amazon-braket-sdk",
      "from braket.circuits import Circuit",
      "from braket.devices import LocalSimulator",
      "",
      "circ = Circuit()",
    ];
    for (const op of ops) {
      const g = String(op.g || "").toUpperCase();
      if (g === "CNOT" || g === "CX") lines.push(`circ.cnot(${op.q}, ${op.t})`);
      else if (g === "CZ") lines.push(`circ.cz(${op.q}, ${op.t})`);
      else if (g === "SWAP") lines.push(`circ.swap(${op.q}, ${op.t})`);
      else if (g === "CCX") lines.push(`circ.ccnot(${op.q}, ${op.t}, ${op.t2})`);
      else if (g === "H") lines.push(`circ.h(${op.q})`);
      else if (g === "X") lines.push(`circ.x(${op.q})`);
      else if (g === "Y") lines.push(`circ.y(${op.q})`);
      else if (g === "Z") lines.push(`circ.z(${op.q})`);
      else if (g === "S") lines.push(`circ.s(${op.q})`);
      else if (g === "T") lines.push(`circ.t(${op.q})`);
      else if (g === "RY") lines.push(`circ.ry(${op.q}, 0.785398)`);
      else if (g === "RX") lines.push(`circ.rx(${op.q}, 0.785398)`);
      else if (g === "RZ") lines.push(`circ.rz(${op.q}, 0.785398)`);
    }
    lines.push(
      `# ${n} kübit yerel doğrulama:`,
      "device = LocalSimulator()",
      "print(device.run(circ, shots=1024).result().measurement_counts)",
    );
    return lines.join("\n");
  }

  function toIonQ(n, ops) {
    const body = (ops || []).map((op) => {
      const g = String(op.g || "").toUpperCase();
      if (g === "CNOT" || g === "CX") return { gate: "cnot", control: op.q, target: op.t };
      if (g === "SWAP") return { gate: "swap", targets: [op.q, op.t] };
      if (g === "CCX") return { gate: "cnot", controls: [op.q, op.t], target: op.t2 };
      if (g === "RX" || g === "RY" || g === "RZ") {
        return { gate: g.toLowerCase(), target: op.q, rotation: 0.785398 };
      }
      return { gate: g.toLowerCase(), target: op.q };
    });
    return JSON.stringify(
      { target: "simulator", qubits: n, shots: 1024, body: { circuit: body } },
      null,
      2,
    );
  }

  const QuantroFrontier = {
    MPSState,
    transpileCircuit,
    computeDepth,
    countTwoQubit,
    HARDWARE_PROFILES,
    estimateHardwareFidelity,
    runQecBitFlip,
    computeZneRichardson,
    toAwsBraket,
    toIonQ,
  };

  if (typeof module !== "undefined" && module.exports) module.exports = QuantroFrontier;
  else global.QuantroFrontier = QuantroFrontier;
})(typeof window !== "undefined" ? window : this);
