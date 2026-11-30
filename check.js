// check.js — Validierung von data.js; Aufruf: node check.js
// Exit-Code 0 = ok, 1 = Fehler; gibt jede Verletzung aus.
const fs = require("fs");
const { doors } = require("./data.js"); // Browser lädt data.js via <script>
const failures = [];
if (doors.length !== 24) failures.push(`Erwartet 24 Türchen, gefunden ${doors.length}`);
for (let d = 1; d <= 24; d++) {
  const door = doors.find((x) => x.day === d);
  if (!door) { failures.push(`Türchen ${d} fehlt`); continue; }
  if (!["day", "evening"].includes(door.time))
    failures.push(`Türchen ${d}: time muss "day" oder "evening" sein, ist "${door.time}"`);
  if (!door.title || !door.title.trim()) failures.push(`Türchen ${d}: title leer`);
  if (door.content && !door.image) failures.push(`Türchen ${d}: content gefüllt aber image leer`);
  if (door.image && !fs.existsSync(door.image)) failures.push(`Türchen ${d}: Bilddatei fehlt: ${door.image}`);
  if (door.content && /cc[- ]by|creative commons|wikimedia commons|bild:/i.test(door.content))
    failures.push(`Türchen ${d}: Bild-Credit im sichtbaren Content (gehört in CREDITS.md)`);
}
// Datum-Gating (app.js) — Türchen N erst am N. Dezember, tagsüber ab 6, abends ab 18 Uhr.
const { openState } = require("./app.js");
const D = (m, d, h) => new Date(2026, m - 1, d, h, 0, 0);
const gateCases = [
  [1, 11, 30, 12, false], // Nov: noch zu früh
  [1, 12, 1, 5, false],   // Türchen 1 (evening) erst ab 18 Uhr
  [1, 12, 1, 18, true],
  [4, 12, 4, 5, false, "day"],      // tagsüber-Türchen erst ab 6 Uhr
  [4, 12, 4, 6, true, "day"],
  [2, 12, 2, 17, false, "evening"], // abends-Türchen erst ab 18 Uhr
  [2, 12, 2, 18, true, "evening"],
  [5, 12, 4, 23, false],  // morgen, noch nicht dran
  [5, 12, 5, 6, true],
  [5, 12, 24, 9, true],   // vorbei -> nachholbar
  [5, 1, 3, 9, true],     // Januar bis 15. -> nachholbar
  [24, 2, 1, 9, false],   // Februar -> wieder zu früh
];
for (const [day, m, d, h, want, time] of gateCases) {
  const door = { day, time: time || doors.find((x) => x.day === day).time };
  const got = openState(door, D(m, d, h)).open;
  if (got !== want) failures.push(`Gating Türchen ${day} (${m}.${d}, ${h} Uhr): offen=${got}, erwartet ${want}`);
}
// Vorschau-Flag: offenes neues Türchen ist während der Arbeit ok, muss VOR dem push raus.
if (openState({ day: 9, time: "day", preview: true }, D(11, 30, 12)).open !== true)
  failures.push("preview:true muss das Türchen öffnen");
if (process.env.PUSH)
  for (const door of doors)
    if (door.preview) failures.push(`Türchen ${door.day}: preview:true ist noch gesetzt — vor dem push entfernen (sperren)`);
if (failures.length) { console.error("FAIL\n" + failures.join("\n")); process.exit(1); }
console.log(`OK: 24 Türchen, ${doors.filter((d) => d.time === "day").length} Tag / ${doors.filter((d) => d.time === "evening").length} Abend`);
