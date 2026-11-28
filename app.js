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
    dialogBody.innerHTML = door.content;
    dialog.showModal();
    if (!opened.has(door.day)) {
      opened.add(door.day);
      localStorage.setItem(KEY, JSON.stringify([...opened]));
      btn.classList.add("opened");
    }
  });
  grid.appendChild(btn);
}

document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
