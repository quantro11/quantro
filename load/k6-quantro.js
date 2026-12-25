/* ═══════════════════════════════════════════════════════════════════
   Quantro · TRL-8 Yük & Dayanıklılık Testi (k6)
   Çalıştırma (kısıtlamasız ağda):
     k6 run load/k6-quantro.js
   Üretim veritabanına SAHTE YAZMA YAPMAZ (salt-okunur GET uçları).
   ═══════════════════════════════════════════════════════════════════ */
import http from "k6/http";
import { check, sleep } from "k6";

const BASE = __ENV.BASE_URL || "https://quantro-1.vercel.app";

export const options = {
  stages: [
    { duration: "20s", target: 25 },
    { duration: "40s", target: 100 },
    { duration: "40s", target: 200 },
    { duration: "20s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<800"],
  },
};

export default function () {
  const r1 = http.get(`${BASE}/api/health`);
  check(r1, {
    "health 200": (r) => r.status === 200,
    "supabase ok": (r) => r.body.includes('"supabase":"ok"'),
  });

  const r2 = http.get(`${BASE}/api/lab-archive`);
  check(r2, {
    "lab-archive 200": (r) => r.status === 200,
    "supabase kaynak": (r) => r.body.includes('"source":"supabase"'),
  });

  const r3 = http.get(`${BASE}/api/classroom?code=QTR-LOAD`, {
    responseCallback: http.expectedStatuses(200, 404),
  });
  check(r3, {
    "classroom 200/404": (r) => r.status === 200 || r.status === 404,
  });

  sleep(0.5);
}
