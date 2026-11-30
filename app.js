// app.js — rendert Türchen aus data.js, öffnet Modal, markiert geöffnet in localStorage.
// Datum-Gating: Türchen N ist erst am N. Dezember offen — tagsüber ab 6 Uhr, abends ab 18 Uhr.
// Nach dem 15. Dezember (oder vor dem 1. Dezember, z. B. Test) sind alle Türchen offen.
const KEY = "adventkalender-opened";
const GATE = { day: 6, evening: 18 }; // Öffnungsuhrzeit pro Türchen-Typ
const ICONS = { day: "☀", evening: "☾" }; // Sonne/Mond als Textzeichen (kein Asset)

// Demo-/Testhilfe: ?date=2026-12-05&hour=19 setzt die angezeigte Zeit.
function now() {
  const q = new URLSearchParams(location.search);
  const d = q.get("date");
  if (!d) return new Date();
  const h = parseInt(q.get("hour") ?? String(GATE.day), 10);
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day, isNaN(h) ? GATE.day : h, 0, 0);
}

// openState: { open, reason } — reason: "heute" | "nachzuholen" | "noch-zu-frueh"
// door.preview: true => Türchen ist offen (neues Türchen ansehen/ändern), VOR dem push wieder entfernen.
function openState(door, t) {
  if (door.preview) return { open: true, reason: "heute" };
  const month = t.getMonth() + 1, date = t.getDate();
  if (month !== 12) {
    // Januar 1.–15.: nach Weihnachten, alles nachholbar. Februar–November: noch zu früh.
    if (month === 1 && date <= 15) return { open: true, reason: "nachzuholen" };
    return { open: false, reason: "noch-zu-frueh" };
  }
  if (date > door.day) return { open: true, reason: "nachzuholen" };
  if (date === door.day)
    return t.getHours() >= GATE[door.time] ? { open: true, reason: "heute" } : { open: false, reason: "noch-zu-frueh" };
  return { open: false, reason: "noch-zu-frueh" };
}

function lockText(door) {
  const zeit = door.time === "evening" ? "abends" : "tagsüber";
  return `Türchen ${door.day} öffnet am ${door.day}. Dezember ${zeit}.`;
}

if (typeof module !== "undefined") module.exports = { openState, lockText, GATE }; // für node check.js; Browser ignoriert das

if (typeof document !== "undefined") {
  const opened = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));
  const grid = document.getElementById("grid");
  const dialog = document.getElementById("door-dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogBody = document.getElementById("dialog-body");
  const t = now();

  for (const door of doors) {
    const state = openState(door, t);
    const btn = document.createElement("button");
    btn.className = "door" + (opened.has(door.day) ? " opened" : "") + (state.open ? "" : " locked");
    btn.dataset.day = door.day;
    btn.innerHTML = `<span class="chip ${door.time}">${ICONS[door.time]}</span><span class="num">${door.day}</span>`;
    btn.addEventListener("click", () => {
      dialogTitle.textContent = door.title;
      if (!state.open) {
        dialogBody.innerHTML = `<div class="tease">${lockText(door)}</div>`;
        dialog.classList.add("tease-mode");
        dialog.style.removeProperty("--door-bg");
        dialog.style.removeProperty("--door-font");
        dialog.style.removeProperty("--door-color");
        dialog.showModal();
        return;
      }
      dialogBody.innerHTML = door.content || '<div class="tease">Hey, nicht schummeln! ❄</div>';
      dialog.classList.toggle("tease-mode", !door.content);
      dialog.style.setProperty("--door-bg", door.image ? `url("${door.image}")` : "");
      dialog.style.setProperty("--door-font", door.font ? `"${door.font}", cursive` : "");
      dialog.style.setProperty("--door-color", door.color || "");
      dialog.showModal();
      if (!opened.has(door.day)) {
        opened.add(door.day);
        localStorage.setItem(KEY, JSON.stringify([...opened]));
        btn.classList.add("opened");
      }
    });
    grid.appendChild(btn);
  }

  // Schneefall: 40 Flocken mit zufälliger Position/Größe/Dauer (reduces motion: CSS blend aus)
  const snow = document.getElementById("snow");
  const FLAKES = ["❄", "❅", "❆", "•"];
  for (let i = 0; i < 40; i++) {
    const s = document.createElement("span");
    s.textContent = FLAKES[i % FLAKES.length];
    s.style.left = `${(i * 2.5 + Math.random() * 2).toFixed(1)}%`;
    s.style.fontSize = `${(8 + Math.random() * 14).toFixed(0)}px`;
    s.style.animationDuration = `${(7 + Math.random() * 12).toFixed(1)}s`;
    s.style.animationDelay = `${(-Math.random() * 15).toFixed(1)}s`;
    s.style.opacity = (0.4 + Math.random() * 0.6).toFixed(2);
    snow.appendChild(s);
  }

  document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
}
