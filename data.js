// data.js — zentrale Kalenderdaten. tagfüllung: content pro Türchen ersetzen.
// time: "day" = Sonne (tagsüber öffnen), "evening" = Mond (abends öffnen).
// content: HTML-string; <p>...</p> erlaubt. leer = Platzhalter "Hey, nicht schummeln!" (app.js)
// image: Pfad zu img/NN.jpg (Fenster-Hintergrund), leer = Winterbild.
// font: Google-Font-Familie (muss im @import von style.css stehen), leer = Chewy.
// color: CSS-Farbe des Textes, leer = #fff8ea.
const PLACEHOLDER = "";
const base = { content: PLACEHOLDER, image: "", font: "", color: "" };
const doors = [
  // Türchen 1 Bild: "Christmas bokeh" (Giuseppe Milo), CC BY 2.0, Wikimedia Commons — Credit unsichtbar (CREDITS.md)
  { day: 1,  time: "evening", title: "Türchen 1", ...base,
    image: "img/01.jpg", font: "Caveat", color: "#ffe9c9",
    content: `<p>Auch für diesen Advent habe ich einen kleinen besonderen Kalender für dich: kein Glitzer im Papier, keine Socken in Schleifen — sondern Stunden. Kleine, große, gemeinsame. Vierundzwanzig Türen, hinter denen immer dasselbe steht: wir zwei.</p>
<p>Heute öffnen wir es mit einem Spiel. Stadt.Land.Fluss — aber weihnachtsgezupft: Bescherungssätze, die man besser nicht sagt, Lieder, Geschenke, die niemand braucht, Dinge, die in Santas Sack nicht hineingehören, und alles, was unser Fest crushen würde.</p>
<p>Die Vorlage liegt zum Ausdrucken bereit: <a href="stadt-land-fluss.pdf">stadt-land-fluss.pdf</a>. Wer verliert, macht heute den Abwasch.</p>` },
  { day: 2,  time: "evening", title: "Türchen 2",  ...base,
    image: "img/02.jpg", font: "Caveat", color: "#ffe9c9",
    content: `<p>Heute Abend wird es warm: Glühwein im Topf, Kerzen ringsum, Räucherwerk in der Schale, und wir lesen Märchen. Nicht die von früher — neue, alte, egal. Hauptsache, jemand liest vor.</p>
<p>Der Glühwein kommt von dir, die Märchen suche ich raus. Damit am Abend nichts fehlt, liegt die Vorbereitung als Liste zum Abhaken bereit: <a href="gluehwein-vorbereitung.pdf">gluehwein-vorbereitung.pdf</a>.</p>
<p>Decke, Kissen, Handy aus. Kerzen an. Wir lassen es uns gut gehen.</p>` },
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
  { day: 24, time: "evening", title: "Türchen 24", ...base },
];
if (typeof module !== "undefined") module.exports = { doors }; // für node check.js; Browser ignoriert das
