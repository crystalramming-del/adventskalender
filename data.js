// data.js — zentrale Kalenderdaten. tagfüllung: content pro Türchen ersetzen.
// time: "day" = Sonne (tagsüber öffnen), "evening" = Mond (abends öffnen).
// content: HTML-string; <p>...</p> erlaubt. Platzhalter bleibt bis zur Stichpunkt-Füllung.
const PLACEHOLDER = "<p>Noch offen – hier erscheint der Text, sobald er eingetragen ist.</p>";
const doors = [
  { day: 1,  time: "day",     title: "Türchen 1",  content: PLACEHOLDER },
  { day: 2,  time: "evening", title: "Türchen 2",  content: PLACEHOLDER },
  { day: 3,  time: "day",     title: "Türchen 3",  content: PLACEHOLDER },
  { day: 4,  time: "evening", title: "Türchen 4",  content: PLACEHOLDER },
  { day: 5,  time: "day",     title: "Türchen 5",  content: PLACEHOLDER },
  { day: 6,  time: "evening", title: "Türchen 6",  content: PLACEHOLDER },
  { day: 7,  time: "day",     title: "Türchen 7",  content: PLACEHOLDER },
  { day: 8,  time: "evening", title: "Türchen 8",  content: PLACEHOLDER },
  { day: 9,  time: "day",     title: "Türchen 9",  content: PLACEHOLDER },
  { day: 10, time: "evening", title: "Türchen 10", content: PLACEHOLDER },
  { day: 11, time: "day",     title: "Türchen 11", content: PLACEHOLDER },
  { day: 12, time: "evening", title: "Türchen 12", content: PLACEHOLDER },
  { day: 13, time: "day",     title: "Türchen 13", content: PLACEHOLDER },
  { day: 14, time: "evening", title: "Türchen 14", content: PLACEHOLDER },
  { day: 15, time: "day",     title: "Türchen 15", content: PLACEHOLDER },
  { day: 16, time: "evening", title: "Türchen 16", content: PLACEHOLDER },
  { day: 17, time: "day",     title: "Türchen 17", content: PLACEHOLDER },
  { day: 18, time: "evening", title: "Türchen 18", content: PLACEHOLDER },
  { day: 19, time: "day",     title: "Türchen 19", content: PLACEHOLDER },
  { day: 20, time: "evening", title: "Türchen 20", content: PLACEHOLDER },
  { day: 21, time: "day",     title: "Türchen 21", content: PLACEHOLDER },
  { day: 22, time: "evening", title: "Türchen 22", content: PLACEHOLDER },
  { day: 23, time: "day",     title: "Türchen 23", content: PLACEHOLDER },
  { day: 24, time: "evening", title: "Türchen 24 – Heiligabend", content: PLACEHOLDER },
];
if (typeof module !== "undefined") module.exports = { doors }; // für node check.js; Browser ignoriert das
