// load-tests/feed.k6.js
// Basic load test for the feed. BASE_URL comes from the environment so the
// same script works against staging or the local compose stack.

import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export const options = {
  vus: 20,          // 20 virtual users for 30 seconds is our "expected traffic"
  duration: "30s",
  thresholds: {
    http_req_duration: ["p(95)<500"], // fail the run if p95 is over 500ms
  },
};

export function setup() {
  // wake the free Render instance first so the cold start doesn't
  // count against the p95 number (it can take about a minute)
  http.get(`${BASE_URL}/api/health`, { timeout: "120s" });
}

export default function () {
  const res = http.get(`${BASE_URL}/api/posts`);
  check(res, { "status is 200": (r) => r.status === 200 });
  sleep(1); // a real reader pauses between page loads
}
