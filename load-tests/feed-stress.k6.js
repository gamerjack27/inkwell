// load-tests/feed-stress.k6.js
// Stress test: same request as the load test, but the number of users keeps
// climbing past expected traffic to find where it starts to break.

import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export const options = {
  stages: [
    { duration: "30s", target: 20 },   // the load test baseline
    { duration: "30s", target: 100 },  // well past expected
    { duration: "30s", target: 300 },  // keep going until something gives
    { duration: "30s", target: 0 },    // ramp back down
  ],
};

export default function () {
  const res = http.get(`${BASE_URL}/api/posts`);
  check(res, { "status is 200": (r) => r.status === 200 });
  sleep(1);
}
