import { http, HttpResponse } from "msw";

/** Weekly download counts for every package, from both registries. */
export const downloadCountHandlers = [
  http.get("https://api.npmjs.org/downloads/point/last-week/:name", () =>
    HttpResponse.json({ downloads: 1_234_567 }),
  ),
  http.get("https://api.jsr.io/scopes/:scope/packages/:name/downloads", () =>
    HttpResponse.json({ total: [{ timeBucket: new Date().toISOString(), count: 1_234 }] }),
  ),
];
