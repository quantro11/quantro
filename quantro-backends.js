/* ═══════════════════════════════════════════════════════════════════
   QUANTRO BACKENDS v1.0 — ÇOKLU SİMÜLATÖR MOTORU (MIT)
   Quirk / ONMARTECH quanta-sdk / IBM Composer eşdeğeri:
     1. FastStatevector (Float64Array · O(2^n) yerinde kapı · ≤14 kübit)
     2. StabilizerTableau (Aaronson–Gottesman CHP · Clifford · 50–200+ kübit)
     3. NoisyChannel (Monte-Carlo depolarizan kapı + okuma gürültüsü)
     4. Exporters: OpenQASM 2.0, Qiskit SamplerV2, Cirq, Colab (.ipynb)
     5. Permalink Circuit Codec (URL-safe encode/decode + sıkı doğrulama)
   Kübit sıralaması: |q0 q1 ... q_{n-1}> (q0 en anlamlı bit — quantro.js uyumlu).
   ═══════════════════════════════════════════════════════════════════ */
(function (global) {
  "use strict";

  const INV_SQRT2 = 1 / Math.SQRT2;
  const ALLOWED_GATES = new Set([
    "H",
    "X",
    "Y",
    "Z",
    "S",
    "T",
    "RX",
    "RY",
    "RZ",
    "CNOT",
    "CZ",
    "SWAP",
    "CCX",
  ]);
  const CLIFFORD_GATES = new Set(["H", "X", "Y", "Z", "S", "CNOT", "CZ", "SWAP"]);

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ═════════════════════════════════════════════════════════════════
     1. FAST STATEVECTOR (Float64Array, O(2^n) yerinde kapılar)
     ═════════════════════════════════════════════════════════════════ */
  function FastStatevector(n) {
    if (!Number.isInteger(n) || n < 1 || n > 14) {
      throw new Error("FastStatevector kübit sayısı 1..14 aralığında olmalıdır.");
    }
    this.n = n;
    this.size = 1 << n;
    this.re = new Float64Array(this.size);
    this.im = new Float64Array(this.size);
    this.re[0] = 1;
  }

  FastStatevector.prototype.clone = function () {
    const out = new FastStatevector(this.n);
    out.re.set(this.re);
    out.im.set(this.im);
    return out;
  };

  FastStatevector.prototype.applySingle = function (
    q,
    m00r,
    m00i,
    m01r,
    m01i,
    m10r,
    m10i,
    m11r,
    m11i,
  ) {
    const bit = 1 << (this.n - 1 - q);
    const step = bit << 1;
    const re = this.re;
    const im = this.im;
    const size = this.size;
    for (let base = 0; base < size; base += step) {
      for (let off = 0; off < bit; off++) {
        const i0 = base + off;
        const i1 = i0 + bit;
        const a0r = re[i0];
        const a0i = im[i0];
        const a1r = re[i1];
        const a1i = im[i1];
        re[i0] = m00r * a0r - m00i * a0i + m01r * a1r - m01i * a1i;
        im[i0] = m00r * a0i + m00i * a0r + m01r * a1i + m01i * a1r;
        re[i1] = m10r * a0r - m10i * a0i + m11r * a1r - m11i * a1i;
        im[i1] = m10r * a0i + m10i * a0r + m11r * a1i + m11i * a1r;
      }
    }
    return this;
  };

  FastStatevector.prototype.h = function (q) {
    return this.applySingle(q, INV_SQRT2, 0, INV_SQRT2, 0, INV_SQRT2, 0, -INV_SQRT2, 0);
  };
  FastStatevector.prototype.x = function (q) {
    const bit = 1 << (this.n - 1 - q);
    const step = bit << 1;
    const re = this.re;
    const im = this.im;
    for (let base = 0; base < this.size; base += step) {
      for (let off = 0; off < bit; off++) {
        const i0 = base + off;
        const i1 = i0 + bit;
        const tr = re[i0];
        const ti = im[i0];
        re[i0] = re[i1];
        im[i0] = im[i1];
        re[i1] = tr;
        im[i1] = ti;
      }
    }
    return this;
  };
  FastStatevector.prototype.y = function (q) {
    return this.applySingle(q, 0, 0, 0, -1, 0, 1, 0, 0);
  };
  FastStatevector.prototype.z = function (q) {
    const bit = 1 << (this.n - 1 - q);
    const step = bit << 1;
    const re = this.re;
    const im = this.im;
    for (let base = 0; base < this.size; base += step) {
      for (let off = 0; off < bit; off++) {
        const i1 = base + off + bit;
        re[i1] = -re[i1];
        im[i1] = -im[i1];
      }
    }
    return this;
  };
  FastStatevector.prototype.s = function (q) {
    const bit = 1 << (this.n - 1 - q);
    const step = bit << 1;
    const re = this.re;
    const im = this.im;
    for (let base = 0; base < this.size; base += step) {
      for (let off = 0; off < bit; off++) {
        const i1 = base + off + bit;
        const r = re[i1];
        re[i1] = -im[i1];
        im[i1] = r;
      }
    }
    return this;
  };
  FastStatevector.prototype.t = function (q) {
    const bit = 1 << (this.n - 1 - q);
    const step = bit << 1;
    const re = this.re;
    const im = this.im;
    for (let base = 0; base < this.size; base += step) {
      for (let off = 0; off < bit; off++) {
        const i1 = base + off + bit;
        const r = re[i1];
        const m = im[i1];
        re[i1] = INV_SQRT2 * (r - m);
        im[i1] = INV_SQRT2 * (r + m);
      }
    }
    return this;
  };
  FastStatevector.prototype.rx = function (theta, q) {
    const c = Math.cos(theta / 2);
    const s = Math.sin(theta / 2);
    return this.applySingle(q, c, 0, 0, -s, 0, -s, c, 0);
  };
  FastStatevector.prototype.ry = function (theta, q) {
    const c = Math.cos(theta / 2);
    const s = Math.sin(theta / 2);
    return this.applySingle(q, c, 0, -s, 0, s, 0, c, 0);
  };
  FastStatevector.prototype.rz = function (theta, q) {
    const c = Math.cos(theta / 2);
    const s = Math.sin(theta / 2);
    return this.applySingle(q, c, -s, 0, 0, 0, 0, c, s);
  };
  FastStatevector.prototype.cx = function (control, target) {
    if (control === target) throw new Error("Kontrol ve hedef aynı olamaz.");
    const cMask = 1 << (this.n - 1 - control);
    const tMask = 1 << (this.n - 1 - target);
    const re = this.re;
    const im = this.im;
    const size = this.size;
    for (let i = 0; i < size; i++) {
      if ((i & cMask) !== 0 && (i & tMask) === 0) {
        const j = i | tMask;
        const tr = re[i];
        const ti = im[i];
        re[i] = re[j];
        im[i] = im[j];
        re[j] = tr;
        im[j] = ti;
      }
    }
    return this;
  };
  FastStatevector.prototype.cz = function (control, target) {
    if (control === target) throw new Error("Kontrol ve hedef aynı olamaz.");
    const both = (1 << (this.n - 1 - control)) | (1 << (this.n - 1 - target));
    const re = this.re;
    const im = this.im;
    const size = this.size;
    for (let i = 0; i < size; i++) {
      if ((i & both) === both) {
        re[i] = -re[i];
        im[i] = -im[i];
      }
    }
    return this;
  };
  FastStatevector.prototype.swap = function (a, b) {
    if (a === b) return this;
    const mA = 1 << (this.n - 1 - a);
    const mB = 1 << (this.n - 1 - b);
    const re = this.re;
    const im = this.im;
    const size = this.size;
    for (let i = 0; i < size; i++) {
      const bitA = (i & mA) !== 0;
      const bitB = (i & mB) !== 0;
      if (bitA && !bitB) {
        const j = (i & ~mA) | mB;
        const tr = re[i];
        const ti = im[i];
        re[i] = re[j];
        im[i] = im[j];
        re[j] = tr;
        im[j] = ti;
      }
    }
    return this;
  };
  FastStatevector.prototype.ccx = function (c1, c2, target) {
    if (c1 === c2 || c1 === target || c2 === target) {
      throw new Error("Toffoli kübitleri birbirinden farklı olmalıdır.");
    }
    const ctrlMask = (1 << (this.n - 1 - c1)) | (1 << (this.n - 1 - c2));
    const tMask = 1 << (this.n - 1 - target);
    const re = this.re;
    const im = this.im;
    const size = this.size;
    for (let i = 0; i < size; i++) {
      if ((i & ctrlMask) === ctrlMask && (i & tMask) === 0) {
        const j = i | tMask;
        const tr = re[i];
        const ti = im[i];
        re[i] = re[j];
        im[i] = im[j];
        re[j] = tr;
        im[j] = ti;
      }
    }
    return this;
  };

  FastStatevector.prototype.applyOp = function (op) {
    const g = String(op.g || "").toUpperCase();
    if (g === "H") return this.h(op.q);
    if (g === "X") return this.x(op.q);
    if (g === "Y") return this.y(op.q);
    if (g === "Z") return this.z(op.q);
    if (g === "S") return this.s(op.q);
    if (g === "T") return this.t(op.q);
    if (g === "RX") return this.rx(op.theta == null ? Math.PI / 4 : op.theta, op.q);
    if (g === "RY") return this.ry(op.theta == null ? Math.PI / 4 : op.theta, op.q);
    if (g === "RZ") return this.rz(op.theta == null ? Math.PI / 4 : op.theta, op.q);
    if (g === "CNOT" || g === "CX") return this.cx(op.q, op.t);
    if (g === "CZ") return this.cz(op.q, op.t);
    if (g === "SWAP") return this.swap(op.q, op.t);
    if (g === "CCX") return this.ccx(op.q, op.t, op.t2);
    return this;
  };

  FastStatevector.prototype.probabilities = function () {
    const out = new Float64Array(this.size);
    for (let i = 0; i < this.size; i++) {
      out[i] = this.re[i] * this.re[i] + this.im[i] * this.im[i];
    }
    return out;
  };

  // Exact single-qubit reduced density matrix ρ_q = Tr_{\q}(|ψ⟩⟨ψ|)
  FastStatevector.prototype.blochVector = function (q) {
    const bit = 1 << (this.n - 1 - q);
    const step = bit << 1;
    let p0 = 0;
    let p1 = 0;
    let offRe = 0;
    let offIm = 0;
    for (let base = 0; base < this.size; base += step) {
      for (let off = 0; off < bit; off++) {
        const i0 = base + off;
        const i1 = i0 + bit;
        const a0r = this.re[i0];
        const a0i = this.im[i0];
        const a1r = this.re[i1];
        const a1i = this.im[i1];
        p0 += a0r * a0r + a0i * a0i;
        p1 += a1r * a1r + a1i * a1i;
        // rho_{01} = sum a0 * conj(a1)
        offRe += a0r * a1r + a0i * a1i;
        offIm += a0i * a1r - a0r * a1i;
      }
    }
    const x = 2 * offRe;
    const y = -2 * offIm;
    const z = p0 - p1;
    const r = Math.min(1, Math.sqrt(x * x + y * y + z * z));
    const l1 = Math.max(0, Math.min(1, 0.5 * (1 + r)));
    const l2 = Math.max(0, 1 - l1);
    let entropy = 0;
    if (l1 > 1e-12) entropy -= l1 * Math.log2(l1);
    if (l2 > 1e-12) entropy -= l2 * Math.log2(l2);
    const purity = 0.5 * (1 + r * r);
    return { x, y, z, r, p0, p1, purity, entropy };
  };

  FastStatevector.prototype.fidelity = function (other) {
    if (this.size !== other.size) return 0;
    let sr = 0;
    let si = 0;
    for (let i = 0; i < this.size; i++) {
      sr += this.re[i] * other.re[i] + this.im[i] * other.im[i];
      si += this.re[i] * other.im[i] - this.im[i] * other.re[i];
    }
    return sr * sr + si * si;
  };

  FastStatevector.prototype.sample = function (shots, seed) {
    shots = shots || 1024;
    const probs = this.probabilities();
    const cdf = new Float64Array(this.size);
    let acc = 0;
    for (let i = 0; i < this.size; i++) {
      acc += probs[i];
      cdf[i] = acc;
    }
    const rng = mulberry32(seed === undefined ? 42 : seed);
    const counts = {};
    for (let s = 0; s < shots; s++) {
      const r = rng() * acc;
      let lo = 0;
      let hi = this.size - 1;
      while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (cdf[mid] < r) lo = mid + 1;
        else hi = mid;
      }
      counts[lo] = (counts[lo] || 0) + 1;
    }
    return counts;
  };

  /* ═════════════════════════════════════════════════════════════════
     2. STABILIZER / CLIFFORD TABLEAU (Aaronson–Gottesman CHP)
     50–200+ kübitlik Clifford devrelerini (H, S, X, Y, Z, CNOT, CZ, SWAP)
     polinom zamanda O(n^2)/kapı ile tarayıcıda gerçek olarak simüle eder.
     ═════════════════════════════════════════════════════════════════ */
  function StabilizerTableau(n) {
    if (!Number.isInteger(n) || n < 1 || n > 256) {
      throw new Error("StabilizerTableau kübit sayısı 1..256 aralığında olmalıdır.");
    }
    this.n = n;
    const rows = 2 * n + 1; // 0..n-1 destabilizers, n..2n-1 stabilizers, 2n scratch
    this.x = Array.from({ length: rows }, () => new Uint8Array(n));
    this.z = Array.from({ length: rows }, () => new Uint8Array(n));
    this.r = new Uint8Array(rows);
    for (let i = 0; i < n; i++) {
      this.x[i][i] = 1; // destabilizer i = X_i
      this.z[n + i][i] = 1; // stabilizer i = Z_i
    }
  }

  function chpPhase(x1, z1, x2, z2) {
    if (x1 === 0 && z1 === 0) return 0;
    if (x1 === 1 && z1 === 1) return z2 - x2;
    if (x1 === 1 && z1 === 0) return z2 * (2 * x2 - 1);
    return x2 * (1 - 2 * z2);
  }

  StabilizerTableau.prototype._rowsum = function (h, i) {
    const n = this.n;
    const xh = this.x[h];
    const zh = this.z[h];
    const xi = this.x[i];
    const zi = this.z[i];
    let sum = 2 * this.r[h] + 2 * this.r[i];
    for (let j = 0; j < n; j++) {
      sum += chpPhase(xi[j], zi[j], xh[j], zh[j]);
      xh[j] ^= xi[j];
      zh[j] ^= zi[j];
    }
    const mod = ((sum % 4) + 4) % 4;
    this.r[h] = mod === 2 ? 1 : 0;
  };

  StabilizerTableau.prototype.h = function (a) {
    const rows = 2 * this.n;
    for (let i = 0; i < rows; i++) {
      const x = this.x[i][a];
      const z = this.z[i][a];
      this.r[i] ^= x & z;
      this.x[i][a] = z;
      this.z[i][a] = x;
    }
    return this;
  };

  StabilizerTableau.prototype.s = function (a) {
    const rows = 2 * this.n;
    for (let i = 0; i < rows; i++) {
      const x = this.x[i][a];
      const z = this.z[i][a];
      this.r[i] ^= x & z;
      this.z[i][a] = z ^ x;
    }
    return this;
  };

  StabilizerTableau.prototype.z = function (a) {
    return this.s(a).s(a);
  };
  StabilizerTableau.prototype.x = function (a) {
    return this.h(a).z(a).h(a);
  };
  StabilizerTableau.prototype.y = function (a) {
    return this.z(a).x(a);
  };

  StabilizerTableau.prototype.cx = function (a, b) {
    if (a === b) throw new Error("Kontrol ve hedef aynı olamaz.");
    const rows = 2 * this.n;
    for (let i = 0; i < rows; i++) {
      const xa = this.x[i][a];
      const za = this.z[i][a];
      const xb = this.x[i][b];
      const zb = this.z[i][b];
      this.r[i] ^= xa & zb & (xb ^ za ^ 1);
      this.x[i][b] = xb ^ xa;
      this.z[i][a] = za ^ zb;
    }
    return this;
  };

  StabilizerTableau.prototype.cz = function (a, b) {
    return this.h(b).cx(a, b).h(b);
  };

  StabilizerTableau.prototype.swap = function (a, b) {
    if (a === b) return this;
    return this.cx(a, b).cx(b, a).cx(a, b);
  };

  StabilizerTableau.prototype.applyOp = function (op) {
    const g = String(op.g || "").toUpperCase();
    if (g === "H") return this.h(op.q);
    if (g === "S") return this.s(op.q);
    if (g === "X") return this.x(op.q);
    if (g === "Y") return this.y(op.q);
    if (g === "Z") return this.z(op.q);
    if (g === "CNOT" || g === "CX") return this.cx(op.q, op.t);
    if (g === "CZ") return this.cz(op.q, op.t);
    if (g === "SWAP") return this.swap(op.q, op.t);
    throw new Error(`Clifford olmayan kapı: ${g}`);
  };

  StabilizerTableau.prototype.clone = function () {
    const out = new StabilizerTableau(this.n);
    const rows = 2 * this.n + 1;
    for (let i = 0; i < rows; i++) {
      out.x[i].set(this.x[i]);
      out.z[i].set(this.z[i]);
    }
    out.r.set(this.r);
    return out;
  };

  StabilizerTableau.prototype.measure = function (a, rng) {
    const n = this.n;
    const rand = rng || Math.random;
    let p = -1;
    for (let i = n; i < 2 * n; i++) {
      if (this.x[i][a] === 1) {
        p = i;
        break;
      }
    }
    if (p !== -1) {
      // Rastgele (süperpozisyon/dolanıklık) sonuç
      for (let i = 0; i < 2 * n; i++) {
        if (i !== p && this.x[i][a] === 1) this._rowsum(i, p);
      }
      this.x[p - n].set(this.x[p]);
      this.z[p - n].set(this.z[p]);
      this.r[p - n] = this.r[p];
      this.x[p].fill(0);
      this.z[p].fill(0);
      this.z[p][a] = 1;
      const outcome = rand() < 0.5 ? 0 : 1;
      this.r[p] = outcome;
      return outcome;
    }
    // Deterministik sonuç
    const scr = 2 * n;
    this.x[scr].fill(0);
    this.z[scr].fill(0);
    this.r[scr] = 0;
    for (let i = 0; i < n; i++) {
      if (this.x[i][a] === 1) this._rowsum(scr, n + i);
    }
    return this.r[scr];
  };

  StabilizerTableau.prototype.measureAll = function (rng) {
    let bits = "";
    for (let q = 0; q < this.n; q++) bits += String(this.measure(q, rng));
    return bits;
  };

  StabilizerTableau.prototype.sample = function (shots, seed) {
    shots = shots || 64;
    const rng = mulberry32(seed === undefined ? 42 : seed);
    const counts = {};
    for (let s = 0; s < shots; s++) {
      const snap = this.clone();
      const key = snap.measureAll(rng);
      counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  };

  function isCliffordCircuit(ops) {
    if (!Array.isArray(ops)) return false;
    return ops.every((op) => CLIFFORD_GATES.has(String(op.g || "").toUpperCase()));
  }

  /* ═════════════════════════════════════════════════════════════════
     3. GÜRÜLTÜLÜ NISQ SİMÜLASYON (Depolarizan + Okuma Hatası)
     ═════════════════════════════════════════════════════════════════ */
  function runNoisyCircuit(n, ops, shots, opts) {
    shots = Math.max(16, Math.min(2048, Number(shots) || 512));
    const pGate = Math.max(0, Math.min(0.25, Number(opts && opts.pGate) || 0));
    const pReadout = Math.max(0, Math.min(0.2, Number(opts && opts.pReadout) || 0));
    const seed = opts && opts.seed !== undefined ? opts.seed : 42;
    const rng = mulberry32(seed);

    const ideal = new FastStatevector(n);
    ops.forEach((op) => ideal.applyOp(op));
    const idealProbs = ideal.probabilities();

    if (pGate === 0 && pReadout === 0) {
      return {
        counts: ideal.sample(shots, seed),
        fidelity: 1,
        idealProbs,
        shots,
        pGate,
        pReadout,
      };
    }

    const counts = {};
    let fidSum = 0;
    const trajSamples = Math.min(shots, 128);
    const shotsPerTraj = Math.ceil(shots / trajSamples);
    let totalShots = 0;

    for (let t = 0; t < trajSamples; t++) {
      const sv = new FastStatevector(n);
      for (let i = 0; i < ops.length; i++) {
        const op = ops[i];
        sv.applyOp(op);
        if (pGate > 0) {
          const r = rng();
          if (r < pGate) {
            const p = Math.floor(rng() * 3);
            if (p === 0) sv.x(op.q);
            else if (p === 1) sv.y(op.q);
            else sv.z(op.q);
          }
          if (op.t != null && op.g !== "RY" && op.g !== "RX" && op.g !== "RZ") {
            const r2 = rng();
            if (r2 < pGate) {
              const p2 = Math.floor(rng() * 3);
              if (p2 === 0) sv.x(op.t);
              else if (p2 === 1) sv.y(op.t);
              else sv.z(op.t);
            }
          }
        }
      }
      fidSum += ideal.fidelity(sv);
      const trajCounts = sv.sample(shotsPerTraj, (seed + t * 97) >>> 0);
      for (const k in trajCounts) {
        const baseIdx = Number(k);
        const cnt = trajCounts[k];
        if (pReadout === 0) {
          counts[baseIdx] = (counts[baseIdx] || 0) + cnt;
          totalShots += cnt;
        } else {
          for (let c = 0; c < cnt; c++) {
            let flipped = baseIdx;
            for (let q = 0; q < n; q++) {
              if (rng() < pReadout) flipped ^= 1 << (n - 1 - q);
            }
            counts[flipped] = (counts[flipped] || 0) + 1;
            totalShots++;
          }
        }
      }
    }

    return {
      counts,
      fidelity: Math.max(0, Math.min(1, fidSum / trajSamples)),
      idealProbs,
      shots: totalShots,
      pGate,
      pReadout,
    };
  }

  /* ═════════════════════════════════════════════════════════════════
     4. DIŞA AKTARICILAR: OpenQASM 2.0, Qiskit SamplerV2, Cirq, Colab
     ═════════════════════════════════════════════════════════════════ */
  function toOpenQasm2(n, ops) {
    const lines = ["OPENQASM 2.0;", 'include "qelib1.inc";', `qreg q[${n}];`, `creg c[${n}];`];
    ops.forEach((op) => {
      const g = String(op.g || "").toUpperCase();
      if (g === "H") lines.push(`h q[${op.q}];`);
      else if (g === "X") lines.push(`x q[${op.q}];`);
      else if (g === "Y") lines.push(`y q[${op.q}];`);
      else if (g === "Z") lines.push(`z q[${op.q}];`);
      else if (g === "S") lines.push(`s q[${op.q}];`);
      else if (g === "T") lines.push(`t q[${op.q}];`);
      else if (g === "RX") lines.push(`rx(pi/4) q[${op.q}];`);
      else if (g === "RY") lines.push(`ry(pi/4) q[${op.q}];`);
      else if (g === "RZ") lines.push(`rz(pi/4) q[${op.q}];`);
      else if (g === "CNOT" || g === "CX") lines.push(`cx q[${op.q}],q[${op.t}];`);
      else if (g === "CZ") lines.push(`cz q[${op.q}],q[${op.t}];`);
      else if (g === "SWAP") lines.push(`swap q[${op.q}],q[${op.t}];`);
      else if (g === "CCX") lines.push(`ccx q[${op.q}],q[${op.t}],q[${op.t2}];`);
    });
    lines.push("measure q -> c;");
    return lines.join("\n");
  }

  function toQiskitSamplerV2(n, ops) {
    const lines = [
      "# Quantro Lab -> IBM Quantum Runtime (Qiskit 1.x SamplerV2)",
      "# Kurulum: pip install qiskit qiskit-ibm-runtime",
      "import math",
      "from qiskit import QuantumCircuit, transpile",
      "from qiskit.primitives import StatevectorSampler",
      "",
      `qc = QuantumCircuit(${n}, ${n})`,
    ];
    ops.forEach((op) => {
      const g = String(op.g || "").toUpperCase();
      if (g === "H") lines.push(`qc.h(${op.q})`);
      else if (g === "X") lines.push(`qc.x(${op.q})`);
      else if (g === "Y") lines.push(`qc.y(${op.q})`);
      else if (g === "Z") lines.push(`qc.z(${op.q})`);
      else if (g === "S") lines.push(`qc.s(${op.q})`);
      else if (g === "T") lines.push(`qc.t(${op.q})`);
      else if (g === "RX") lines.push(`qc.rx(math.pi / 4, ${op.q})`);
      else if (g === "RY") lines.push(`qc.ry(math.pi / 4, ${op.q})`);
      else if (g === "RZ") lines.push(`qc.rz(math.pi / 4, ${op.q})`);
      else if (g === "CNOT" || g === "CX") lines.push(`qc.cx(${op.q}, ${op.t})`);
      else if (g === "CZ") lines.push(`qc.cz(${op.q}, ${op.t})`);
      else if (g === "SWAP") lines.push(`qc.swap(${op.q}, ${op.t})`);
      else if (g === "CCX") lines.push(`qc.ccx(${op.q}, ${op.t}, ${op.t2})`);
    });
    lines.push(
      `qc.measure(range(${n}), range(${n}))`,
      "",
      "# Yerel simülasyon (QPU anahtarı gerekmez)",
      "sampler = StatevectorSampler()",
      "job = sampler.run([qc], shots=1024)",
      "print(job.result()[0].data.c.get_counts())",
      "",
      "# Gerçek IBM QPU'da çalıştırmak için yorum satırlarını açın:",
      "# from qiskit_ibm_runtime import QiskitRuntimeService, SamplerV2",
      '# service = QiskitRuntimeService(channel="ibm_quantum", token="IBM_API_TOKEN")',
      "# backend = service.least_busy(operational=True, simulator=False)",
      "# isa_qc = transpile(qc, backend=backend)",
      "# print(SamplerV2(mode=backend).run([isa_qc], shots=1024).result())",
    );
    return lines.join("\n");
  }

  function toCirq(n, ops) {
    const lines = [
      "# Quantro Lab -> Google Cirq",
      "# Kurulum: pip install cirq",
      "import math, cirq",
      "",
      `q = cirq.LineQubit.range(${n})`,
      "circuit = cirq.Circuit(",
    ];
    ops.forEach((op) => {
      const g = String(op.g || "").toUpperCase();
      if (g === "H") lines.push(`    cirq.H(q[${op.q}]),`);
      else if (g === "X") lines.push(`    cirq.X(q[${op.q}]),`);
      else if (g === "Y") lines.push(`    cirq.Y(q[${op.q}]),`);
      else if (g === "Z") lines.push(`    cirq.Z(q[${op.q}]),`);
      else if (g === "S") lines.push(`    cirq.S(q[${op.q}]),`);
      else if (g === "T") lines.push(`    cirq.T(q[${op.q}]),`);
      else if (g === "RX") lines.push(`    cirq.rx(math.pi / 4)(q[${op.q}]),`);
      else if (g === "RY") lines.push(`    cirq.ry(math.pi / 4)(q[${op.q}]),`);
      else if (g === "RZ") lines.push(`    cirq.rz(math.pi / 4)(q[${op.q}]),`);
      else if (g === "CNOT" || g === "CX") lines.push(`    cirq.CNOT(q[${op.q}], q[${op.t}]),`);
      else if (g === "CZ") lines.push(`    cirq.CZ(q[${op.q}], q[${op.t}]),`);
      else if (g === "SWAP") lines.push(`    cirq.SWAP(q[${op.q}], q[${op.t}]),`);
      else if (g === "CCX") lines.push(`    cirq.CCX(q[${op.q}], q[${op.t}], q[${op.t2}]),`);
    });
    lines.push(
      "    cirq.measure(*q, key='m')",
      ")",
      "res = cirq.Simulator().run(circuit, repetitions=1024)",
      "print(res.histogram(key='m'))",
    );
    return lines.join("\n");
  }

  function toLines(str) {
    return String(str || "")
      .split("\n")
      .map((l, i, arr) => (i < arr.length - 1 ? l + "\n" : l));
  }

  function toColabNotebook(meta) {
    const title = (meta && meta.title) || "Quantro Lab Deneyi";
    const desc =
      (meta && meta.description) || "Quantro Lab üzerinden dışa aktarılan deney defteri.";
    const code = (meta && meta.code) || "import quantro\nprint('Quantro hazır')";
    const qiskit = (meta && meta.qiskitCode) || "";
    const cells = [
      {
        cell_type: "markdown",
        metadata: {},
        source: toLines(
          `# ${title}\n\n${desc}\n\n> Kaynak: [Quantro Lab](https://quantro-1.vercel.app/quantro-lab.html) · MIT Açık Kaynak`,
        ),
      },
      {
        cell_type: "code",
        execution_count: null,
        metadata: {},
        outputs: [],
        source: toLines("# Quantro Python SDK (opsiyonel)\n!pip install -q quantro"),
      },
      {
        cell_type: "code",
        execution_count: null,
        metadata: {},
        outputs: [],
        source: toLines(code),
      },
    ];
    if (qiskit) {
      cells.push({
        cell_type: "markdown",
        metadata: {},
        source: toLines(
          "## IBM Quantum Runtime (Qiskit SamplerV2)\nAşağıdaki hücreyi çalıştırarak aynı devreyi Qiskit veya gerçek IBM QPU üzerinde koşturabilirsiniz.",
        ),
      });
      cells.push({
        cell_type: "code",
        execution_count: null,
        metadata: {},
        outputs: [],
        source: toLines(`!pip install -q qiskit qiskit-ibm-runtime\n\n${qiskit}`),
      });
    }
    return {
      nbformat: 4,
      nbformat_minor: 5,
      metadata: {
        kernelspec: { display_name: "Python 3", language: "python", name: "python3" },
        language_info: { name: "python", version: "3.11" },
        colab: { name: title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".ipynb" },
      },
      cells,
    };
  }

  /* ═════════════════════════════════════════════════════════════════
     5. PERMALINK DEVRE KODLAYICI (URL'de paylaşılabilir devreler)
     ═════════════════════════════════════════════════════════════════ */
  function encodeCircuitUrl(n, ops) {
    const cleanN = Math.max(2, Math.min(8, Math.floor(Number(n) || 2)));
    const tokens = (ops || []).slice(0, 64).map((op) => {
      const g = String(op.g || "").toUpperCase();
      if (g === "CCX") return `CCX_${op.q}_${op.t}_${op.t2}`;
      if (g === "CNOT" || g === "CX" || g === "CZ" || g === "SWAP") {
        return `${g === "CX" ? "CNOT" : g}_${op.q}_${op.t}`;
      }
      return `${g}_${op.q}`;
    });
    return `${cleanN}.${tokens.join("-")}`;
  }

  function decodeCircuitUrl(str) {
    if (typeof str !== "string" || !str.length || str.length > 1024) return null;
    const dot = str.indexOf(".");
    if (dot < 1) return null;
    const n = Math.floor(Number(str.slice(0, dot)));
    if (!Number.isInteger(n) || n < 2 || n > 8) return null;
    const body = str.slice(dot + 1);
    if (!body) return { n, ops: [] };
    const ops = [];
    for (const tok of body.split("-").slice(0, 64)) {
      const parts = tok.split("_");
      const g = String(parts[0] || "").toUpperCase();
      if (!ALLOWED_GATES.has(g)) continue;
      const q = Math.floor(Number(parts[1]));
      if (!Number.isInteger(q) || q < 0 || q >= n) continue;
      if (g === "CCX") {
        if (n < 3) continue;
        const t = Math.floor(Number(parts[2]));
        const t2 = Math.floor(Number(parts[3]));
        if (
          !Number.isInteger(t) ||
          !Number.isInteger(t2) ||
          t < 0 ||
          t >= n ||
          t2 < 0 ||
          t2 >= n ||
          new Set([q, t, t2]).size !== 3
        ) {
          continue;
        }
        ops.push({ g, q, t, t2 });
      } else if (g === "CNOT" || g === "CZ" || g === "SWAP") {
        let t = Math.floor(Number(parts[2]));
        if (!Number.isInteger(t) || t < 0 || t >= n || t === q) t = (q + 1) % n;
        ops.push({ g, q, t });
      } else {
        ops.push({ g, q });
      }
    }
    return { n, ops };
  }

  const QuantroBackends = {
    FastStatevector,
    StabilizerTableau,
    isCliffordCircuit,
    runNoisyCircuit,
    toOpenQasm2,
    toQiskitSamplerV2,
    toCirq,
    toColabNotebook,
    encodeCircuitUrl,
    decodeCircuitUrl,
    ALLOWED_GATES,
    CLIFFORD_GATES,
  };

  if (typeof module !== "undefined" && module.exports) module.exports = QuantroBackends;
  else global.QuantroBackends = QuantroBackends;
})(typeof window !== "undefined" ? window : this);
