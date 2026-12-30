import math
import unittest
from quantro.physics import quantum_teleportation, double_slit_interference, quantum_walk


class ScientificRegression(unittest.TestCase):
    def test_phase_fidelity(self):
        for a,b in [(1,0),(0,1),(1,1),(1,-1),(1,1j),(1,-1j),(1j,1),(0.3+0.2j,0.4-0.8j)]:
            with self.subTest(a=a,b=b):
                r = quantum_teleportation(a,b)
                self.assertGreaterEqual(r["fidelity"],1-1e-10)
                self.assertTrue(r["success"])
                self.assertAlmostEqual(sum(r["final_probabilities"].values()),1)
        with self.assertRaises(ValueError):
            quantum_teleportation(0,0)

    def test_finite_slit_missing_order_and_visibility(self):
        # d/a=3, lambda/a=0.4 => theta=asin(.4), y=tan(theta) metres.
        y = math.tan(math.asin(.4))
        r = double_slit_interference(6000,45,1,3,15,1,y)
        self.assertAlmostEqual(r["pattern"][0]["intensity"],0,places=12)
        self.assertAlmostEqual(r["pattern"][1]["intensity"],1,places=12)
        self.assertAlmostEqual(r["pattern"][2]["intensity"],0,places=12)
        incoherent = double_slit_interference(6000,45,1,3,15,0,y)
        self.assertAlmostEqual(incoherent["pattern"][1]["intensity"],.5)
        with self.assertRaises(ValueError):
            double_slit_interference(num_points=1)

    def test_terminal_ensemble(self):
        r = quantum_walk(1, observe_every_step=True, bias=.9)
        self.assertAlmostEqual(r["distribution"][1],.9)
        self.assertAlmostEqual(r["std_deviation"],.6)
        r = quantum_walk(100, observe_every_step=True, bias=.9)
        self.assertAlmostEqual(r["mean"],80)
        self.assertAlmostEqual(r["std_deviation"],6)
        self.assertAlmostEqual(sum(r["distribution"].values()),1)
        r = quantum_walk(160,bias=.5)
        self.assertEqual(r["steps"],160)
        self.assertAlmostEqual(sum(r["distribution"].values()),1)
        self.assertAlmostEqual(r["std_deviation"]**2,sum((x-r["mean"])**2*p for x,p in r["distribution"].items()))
