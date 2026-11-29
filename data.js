// data.js — zentrale Kalenderdaten. tagfüllung: content pro Türchen ersetzen.
// time: "day" = Sonne (tagsüber öffnen), "evening" = Mond (abends öffnen).
// content: HTML-string; <p>...</p> erlaubt. leer = Platzhalter "Hey, nicht schummeln!" (app.js)
// image: Pfad zu img/NN.jpg (Fenster-Hintergrund), leer = Winterbild.
// font: Google-Font-Familie (muss im @import von style.css stehen), leer = Chewy.
// color: CSS-Farbe des Textes, leer = #fff8ea.
const PLACEHOLDER = "";
const base = { content: PLACEHOLDER, image: "", font: "", color: "" };
const doors = [
  { day: 1,  time: "evening", title: "Türchen 1 – Stadt.Land.Fluss", ...base,
    image: "img/01.jpg", font: "Caveat", color: "#ffe9c9",
    content: `<p>Für diesen Advent habe ich dir etwas gebastelt, das kein Kalender sein sollte wie alle anderen: kein Glitzer im Papier, keine Socken in Schleifen — sondern Stunden. Kleine, große, gemeinsame. Vierundzwanzig Türen, hinter denen immer dasselbe steht: wir zwei.</p>
<p>Heute öffnen wir es mit einem Spiel. Stadt.Land.Fluss — aber weihnachtsgezupft: Bescherungssätze, die man besser nicht sagt, Lieder, Geschenke, die niemand braucht, Dinge, die in Santas Sack nicht hineingehören, und alles, was unser Fest crushen würde. Sechs Spalten, zwei Herzen, ein Buchstabe pro Runde.</p>
<p>Die Vorlage liegt zum Ausdrucken bereit: <a href="stadt-land-fluss.pdf">stadt-land-fluss.pdf</a> (A4, quer). Wer eine Zeile voll hat, bekommt pro Eintrag einen Kuss. Wer schummelt, spült den Abwasch.</p>
<p style="font-size:.72em;opacity:.7">Hintergrund: „Christmas bokeh“, Giuseppe Milo, CC BY 2.0, Wikimedia Commons</p>` },
  { day: 2,  time: "evening", title: "Türchen 2",  ...base },
  { day: 3,  time: "day",     title: "Türchen 3",  ...base },
  { day: 4,  time: "evening", title: "Türchen 4",  ...base },
  { day: 5,  time: "day",     title: "Türchen 5",  ...base },
  { day: 6,  time: "evening", title: "Türchen 6",  ...base },
  { day: 7,  time: "day",     title: "Türchen 7",  ...base },
  { day: 8,  time: "evening", title: "Türchen 8",  ...base },
  { day: 9,  time: "day",     title: "Türchen 9",  ...base },
  { day: 10, time: "evening", title: "Türchen 10", ...base },
  { day: 11, time: "day",     title: "Türchen 11", ...base },
  { day: 12, time: "evening", title: "Türchen 12", ...base },
  { day: 13, time: "day",     title: "Türchen 13", ...base },
  { day: 14, time: "evening", title: "Türchen 14", ...base },
  { day: 15, time: "day",     title: "Türchen 15", ...base },
  { day: 16, time: "evening", title: "Türchen 16", ...base },
  { day: 17, time: "day",     title: "Türchen 17", ...base },
  { day: 18, time: "evening", title: "Türchen 18", ...base },
  { day: 19, time: "day",     title: "Türchen 19", ...base },
  { day: 20, time: "evening", title: "Türchen 20", ...base },
  { day: 21, time: "day",     title: "Türchen 21", ...base },
  { day: 22, time: "evening", title: "Türchen 22", ...base },
  { day: 23, time: "day",     title: "Türchen 23", ...base },
  { day: 24, time: "evening", title: "Türchen 24 – Heiligabend", ...base },
];
if (typeof module !== "undefined") module.exports = { doors }; // für node check.js; Browser ignoriert das
