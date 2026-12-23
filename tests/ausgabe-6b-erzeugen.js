// Rad-km · Erzeugt tests/ausgabe-6b.json aus dem Stand von Release 6b (Git)
//
// Nur nötig, wenn sich tests/ausgabe-szenarien.js ändert. Lädt die App von
// Release 6b aus dem Git-Verlauf und schreibt je Szenario die Ausgabe von Reiter
// Wetter, Übersicht und Eintragsansicht und das Wetter für einen Eintrag. Prüft
// dabei, dass sie in vier Zeitzonen gleich ist.
// Aufruf (benötigt Node.js, Git und Playwright):  node tests/ausgabe-6b-erzeugen.js
"use strict";
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const http = require("http");
const fs = require("fs");
const path = require("path");
const REPO = path.join(__dirname, ".."), COMMIT = "2aefb00";
const TYPEN = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };
const server = http.createServer((req, res) => {
  const pfad = new URL(req.url, "http://x").pathname.slice(1);
  try {
    const inhalt = execFileSync("git", ["-C", REPO, "show", COMMIT + ":" + pfad], { stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1e8 });
    res.writeHead(200, { "Content-Type": TYPEN[path.extname(pfad)] || "application/octet-stream" }); res.end(inhalt);
  } catch (e) { res.writeHead(404); res.end(); }
});
(async () => {
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const browser = await chromium.launch();
  const ausgaben = await Promise.all(["Europe/Berlin", "UTC", "America/New_York", "Asia/Tokyo"].map(async timezoneId => {
    const seite = await (await browser.newContext({ timezoneId, locale: "de-DE" })).newPage();
    await seite.goto("http://127.0.0.1:" + server.address().port + "/index.html?test");
    await seite.addScriptTag({ path: path.join(__dirname, "ausgabe-szenarien.js") });
    return JSON.stringify({ appVersion: await seite.evaluate("APP_VERSION"), ausgabe: await seite.evaluate("ausgabeSzenarien(window, '6b')") }, null, 1);
  }));
  await browser.close(); server.close();
  if (new Set(ausgaben).size !== 1) { console.error("Die Ausgabe hängt von der Zeitzone ab."); process.exit(1); }
  fs.writeFileSync(path.join(__dirname, "ausgabe-6b.json"), ausgaben[0] + "\n");
  console.log(Object.keys(JSON.parse(ausgaben[0]).ausgabe).length + " Szenarien, " + ausgaben[0].length + " Zeichen, App-Version " + JSON.parse(ausgaben[0]).appVersion);
})().catch(e => { console.error(e); process.exit(1); });
