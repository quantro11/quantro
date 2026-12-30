"""
Quantro Physics Simulation Engine
Mathematical models for Heisenberg uncertainty, Quantum Tunneling,
Double Slit interference, Schrödinger's Cat decoherence, Quantum Walk, and Quantum Teleportation.
"""

from __future__ import annotations
import math
import cmath
import random
from typing import List, Dict, Any

# Physical constants (SI units)
H_BAR = 1.054571817e-34  # J*s (Planck constant / 2pi)
M_ELECTRON = 9.1093837e-31  # kg
EV_TO_JOULE = 1.602176634e-19  # J / eV


def heisenberg_uncertainty(
    delta_x: float | None = None, delta_p: float | None = None
) -> Dict[str, Any]:
    """
    Computes minimum quantum uncertainty based on Kennard-Weyl:
    Delta x * Delta p >= hbar / 2
    """
    min_product = H_BAR / 2.0
    if delta_x is not None and delta_x > 0:
        calculated_dp = min_product / delta_x
        return {
            "input_delta_x_m": delta_x,
            "min_delta_p_kg_m_s": calculated_dp,
            "min_product_J_s": min_product,
            "formula": "Δx · Δp ≥ ℏ/2",
        }
    elif delta_p is not None and delta_p > 0:
        calculated_dx = min_product / delta_p
        return {
            "input_delta_p_kg_m_s": delta_p,
            "min_delta_x_m": calculated_dx,
            "min_product_J_s": min_product,
            "formula": "Δx · Δp ≥ ℏ/2",
        }
    else:
        return {"min_product_J_s": min_product, "formula": "Δx · Δp ≥ ℏ/2"}


def quantum_tunneling(
    barrier_width_nm: float = 0.5,
    barrier_height_ev: float = 10.0,
    particle_energy_ev: float = 8.0,
    particle_mass_kg: float = M_ELECTRON,
) -> Dict[str, Any]:
    """
    Computes transmission coefficient T through a finite rectangular barrier:
    When E < V0: T = 1 / [1 + (V0^2 sinh^2(k2 * a)) / (4 * E * (V0 - E))]
    """
    E, V, a = particle_energy_ev, barrier_height_ev, barrier_width_nm
    if not all(math.isfinite(x) for x in (E,V,a,particle_mass_kg)) or min(E,V,a) < 0 or particle_mass_kg <= 0:
        raise ValueError("E, V, width must be nonnegative; mass positive and finite")
    k = math.sqrt(2*particle_mass_kg*EV_TO_JOULE)/H_BAR*1e-9
    if not math.isfinite(k) or k <= 0:
        raise ValueError("mass outside numerical domain")
    delta = V-E
    if E == 0:
        t = 0.0  # no incident propagating flux
        regime = "no_incident_flux"
    elif V == 0 or a == 0:
        t = 1.0
        regime = "no_barrier"
    else:
        z = k*a*math.sqrt(abs(delta))
        regime = "tunneling" if delta > 0 else "threshold" if delta == 0 else "over_barrier"
        if delta > 0 and z > 30:
            t = 16*(E/V)*(1-E/V)*math.exp(-2*z)
        else:
            # Analytic limit at E=V: sin(z)/z and sinh(z)/z both -> 1.
            f = (1+z*z/6 if delta >= 0 else 1-z*z/6) if z < 1e-5 else (
                math.sinh(z)/z if delta > 0 else math.sin(z)/z
            )
            t = 1/(1+V*V*k*k*a*a*f*f/(4*E))

    t_clamped = max(0.0, min(1.0, t))
    r_clamped = 1.0 - t_clamped

    return {
        "barrier_width_nm": barrier_width_nm,
        "barrier_height_ev": barrier_height_ev,
        "particle_energy_ev": particle_energy_ev,
        "transmission_coefficient_T": t_clamped,
        "reflection_coefficient_R": r_clamped,
        "regime": regime,
        "formula": "Exact rectangular barrier; threshold T = 1/[1 + k²a²V₀/4] at E=V₀ (k per sqrt(eV))",
    }


def double_slit_interference(
    wavelength_nm: float = 500.0,
    slit_distance_um: float = 20.0,
    screen_distance_m: float = 1.0,
    num_points: int = 100,
    slit_width_um: float = 0.0,
    visibility: float = 1.0,
    screen_half_width_m: float = 0.05,
) -> Dict[str, Any]:
    """Fraunhofer pattern with finite slit envelope and prescribed visibility.

    Zero width is the legacy ideal point-slit limit. Visibility zero models
    fully distinguishable paths; this is not a detector dynamics simulation.
    """
    if (not all(math.isfinite(v) for v in (wavelength_nm, slit_distance_um,
            screen_distance_m, slit_width_um, visibility, screen_half_width_m))
            or min(wavelength_nm, slit_distance_um, screen_distance_m, screen_half_width_m) <= 0
            or not 0 <= slit_width_um <= slit_distance_um
            or not 0 <= visibility <= 1 or not isinstance(num_points, int)
            or not 2 <= num_points <= 10000):
        raise ValueError("Invalid Fraunhofer parameters")
    lam = wavelength_nm * 1e-9
    d = slit_distance_um * 1e-6
    a = slit_width_um * 1e-6
    curve = []
    for i in range(num_points):
        x = screen_half_width_m * (2 * i / (num_points - 1) - 1)
        theta = math.atan2(x, screen_distance_m)
        alpha = math.pi * a * math.sin(theta) / lam
        beta = math.pi * d * math.sin(theta) / lam
        envelope = 1.0 if alpha == 0 else (math.sin(alpha) / alpha) ** 2
        intensity = envelope * (0.5 + 0.5 * visibility * math.cos(2 * beta))
        curve.append({"x_mm": x * 1000, "intensity": intensity})
    return {
        "wavelength_nm": wavelength_nm,
        "slit_distance_um": slit_distance_um,
        "slit_width_um": slit_width_um,
        "screen_distance_m": screen_distance_m,
        "screen_half_width_m": screen_half_width_m,
        "visibility": visibility,
        "pattern": curve,
        "formula": "I/I₀ = sinc²(πa sin θ/λ)[1+V cos(2πd sin θ/λ)]/2",
    }


def schrodinger_cat(decay_probability: float = 0.5, observe: bool = False) -> Dict[str, Any]:
    """
    Schrödinger's Cat thought experiment:
    Superposition state |psi> = sqrt(1-p)|alive> + sqrt(p)|dead>
    Observation forces wavefunction collapse.
    """
    decay_p = max(0.0, min(1.0, decay_probability))
    alive_prob = 1.0 - decay_p
    dead_prob = decay_p

    if not observe:
        return {
            "state": "superposition",
            "alive_amplitude": round(math.sqrt(alive_prob), 4),
            "dead_amplitude": round(math.sqrt(dead_prob), 4),
            "alive_probability": round(alive_prob, 4),
            "dead_probability": round(dead_prob, 4),
            "ket": f"|ψ⟩ = {math.sqrt(alive_prob):.2f}|Alive⟩ + {math.sqrt(dead_prob):.2f}|Dead⟩",
            "collapsed": False,
        }
    else:
        roll = random.random()
        outcome = "dead" if roll < decay_p else "alive"
        return {
            "state": "collapsed",
            "outcome": outcome,
            "ket": f"|{outcome.capitalize()}⟩",
            "collapsed": True,
            "observation": f"Wavefunction collapsed into definite classical state: {outcome.upper()}",
        }


def quantum_walk(
    steps: int = 30, coin_type: str = "hadamard", observe_every_step: bool = False,
    bias: float = 0.5,
) -> Dict[str, Any]:
    """Ideal 1D terminal ensemble. Observed mode resets the coin at each step.

    The initial coin is right-moving, as in the browser. Observed mode is an
    independent biased classical step model, not arbitrary partial decoherence.
    """
    if (not isinstance(steps, int) or not 1 <= steps <= 160
            or coin_type != "hadamard" or not math.isfinite(bias)
            or not 0 <= bias <= 1):
        raise ValueError("Invalid quantum walk parameters")
    state = {0: [1.0, 0.0]}
    classical = {0: 1.0}
    up, dn = math.sqrt(bias), math.sqrt(1 - bias)
    for _ in range(steps):
        nxt_cl = {}
        for pos, prob in classical.items():
            for shift, weight in ((1, bias), (-1, 1-bias)):
                nxt_cl[pos + shift] = nxt_cl.get(pos + shift, 0.0) + weight * prob
        classical = nxt_cl
        if observe_every_step:
            continue
        nxt = {}
        for pos, (u, d) in state.items():
            nxt.setdefault(pos + 1, [0.0, 0.0])[0] += up*u + dn*d
            nxt.setdefault(pos - 1, [0.0, 0.0])[1] += dn*u - up*d
        state = nxt
    distribution = classical if observe_every_step else {
        pos: u*u + d*d for pos, (u, d) in state.items()
    }
    total = sum(distribution.values())
    distribution = {pos: prob/total for pos, prob in distribution.items()}
    mean = sum(pos*prob for pos, prob in distribution.items())
    variance = sum((pos-mean)**2*prob for pos, prob in distribution.items())
    std_dev = math.sqrt(variance)
    classical_std = math.sqrt(4*steps*bias*(1-bias))
    ratio = std_dev/classical_std if classical_std > 0 else None
    return {
        "steps": steps, "bias": bias,
        "observe_every_step": observe_every_step,
        "model": "classical_coin_reset" if observe_every_step else "coherent",
        "mean": mean, "std_deviation": std_dev,
        "classical_expected_std": classical_std,
        "spread_ratio": ratio,
        "quantum_speedup": ratio,  # legacy field; spread ratio, not algorithmic speedup
        "distribution": distribution,
    }


def quantum_teleportation(alpha: complex = complex(0.6, 0), beta: complex = complex(0.8, 0)) -> Dict[str, Any]:
    """
    Standard 3-qubit Quantum Teleportation Protocol:
    Teleports state |psi> = alpha|0> + beta|1> from Alice (q0) to Bob (q2)
    using Bell pair shared on (q1, q2).
    """
    from quantro.circuit import QuantumCircuit

    # Normalize state
    norm = math.hypot(abs(alpha), abs(beta))
    if not math.isfinite(norm) or norm == 0:
        raise ValueError("State must be finite and nonzero")
    alpha = alpha / norm
    beta = beta / norm

    qc = QuantumCircuit(3)
    # 1. Prepare initial state on q0: rotation around Y
    theta = 2.0 * math.atan2(abs(beta), abs(alpha))
    phi = cmath.phase(beta) - cmath.phase(alpha)
    qc.ry(0, theta)
    qc.rz(0, phi)

    # 2. Create EPR pair between Alice (q1) and Bob (q2)
    qc.h(1)
    qc.cx(1, 2)

    # 3. Alice applies CNOT(q0, q1) and H(q0)
    qc.cx(0, 1)
    qc.h(0)

    # 4. Bob applies correction based on Alice's measurement outcomes
    qc.cx(1, 2)
    qc.cz(0, 2)

    probs = qc.get_probabilities()
    state = qc.get_statevector()
    # q2 is the least-significant bit; trace out the two Alice qubits.
    fidelity = sum(abs(alpha.conjugate()*state[i] + beta.conjugate()*state[i+1])**2
                   for i in range(0, len(state), 2))
    fidelity = min(1.0, max(0.0, fidelity))
    return {
        "initial_alpha": round(alpha.real, 4),
        "initial_beta": round(beta.real, 4),
        "protocol": "Bennett et al. (1993)",
        "circuit_qasm": qc.to_qasm(),
        "final_probabilities": probs,
        "input_amplitudes": [[alpha.real, alpha.imag], [beta.real, beta.imag]],
        "fidelity": fidelity,
        "simulation": "ideal_coherent_deferred_measurement",
        "success": fidelity >= 1 - 1e-10,
    }
