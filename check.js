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
if (failures.length) { console.error("FAIL\n" + failures.join("\n")); process.exit(1); }
console.log(`OK: 24 Türchen, ${doors.filter((d) => d.time === "day").length} Tag / ${doors.filter((d) => d.time === "evening").length} Abend`);
