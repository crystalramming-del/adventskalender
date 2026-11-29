// app.js — rendert Türchen aus data.js, öffnet Modal, markiert geöffnet in localStorage.
const KEY = "adventkalender-opened";
const opened = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));

const ICONS = { day: "☀", evening: "☾" }; // Sonne/Mond als Textzeichen (kein Asset)
const grid = document.getElementById("grid");
const dialog = document.getElementById("door-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogBody = document.getElementById("dialog-body");

for (const door of doors) {
  const btn = document.createElement("button");
  btn.className = "door" + (opened.has(door.day) ? " opened" : "");
  btn.dataset.day = door.day;
  btn.innerHTML =
    `<span class="chip ${door.time}">${ICONS[door.time]}</span>` +
    `<span class="num">${door.day}</span>`;
  btn.addEventListener("click", () => {
    dialogTitle.textContent = door.title;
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
