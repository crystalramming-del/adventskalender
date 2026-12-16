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
  { day: 2,  time: "day",     title: "Türchen 2", ...base,
    image: "img/02.jpg", font: "Chewy", color: "#fff8ea",
    content: `<p>Heute bekommst du von mir eine Weihnachtsmission: Mitsch wird zum Santa-Helfer ausgebildet. Und dafür braucht er einen Trick, der was taugt.</p>
<p>Der Trick: Er muss eine Walnuss in einen Schuh legen. Bis Weihnachten soll er das können. Video-Beweis erwünscht :-)</p>` },
  { day: 3,  time: "evening", title: "Türchen 3", ...base,
    image: "img/03.jpg", font: "Caveat", color: "#ffe9c9",
    content: `<p>Heute Abend wird es warm: Glühwein im Topf, Kerzen ringsum, Räucherwerk in der Schale, und wir lesen Märchen.</p>
<p>Ich mache das alles fertig: Glühwein, Plätzchen, Kerzen, Märchenauswahl. Du musst nur nichts tun außer da sein und dich warm machen lassen.</p>
<p>Decke, Kissen, Handy aus. Kerzen an. Wir lassen es uns gut gehen.</p>` },
  // Türchen 4: Wald-Gassirunde, Räuchersachen sammeln, abends gemeinsam verräuchern
  { day: 4,  time: "day",     title: "Türchen 4", ...base,
    image: "img/04.jpg", font: "Nunito", color: "#fff8ea",
    content: `<p>Heute ist die Gassirunde gleichzeitig unsere Sammelrunde: Wir gehen durch den Wald und suchen Räuchersachen — Tannennadeln, Zapfen, Rinde, alles, was uns gefällt.</p>
<p>Mitsch darf zeigen, wo er am liebsten schnüffelt. Wir nehmen mit, was wir finden, und tragen es nach Hause.</p>
<p>Abends verräuchern wir die Sammlung zusammen: Schale an, Kerze drunter, und wir schauen, wie der Wald riecht, wenn er warm wird.</p>` },
  { day: 5,  time: "day",     title: "Türchen 5", ...base,
    image: "img/05.jpg", font: "Nunito", color: "#fff8ea",
    content: `<p>Endlich, nach zwei Jahren klappt es: Heute fahren wir auf den Töpfermarkt nach Thurnau. Zwischen allen Ständen suchen wir zwei Tassen aus — unsere Morgenkaffee-Tassen, für alle weiteren Morgen.</p>
<p>Und danach: Glühwein, während wir uns schon auf den ersten Kaffee freuen.</p>` },
  // Türchen 6: Islands verborgenes Volk (Huldufólk) — Elfenhaus basteln + Licht.
  // Bild: "Elf houses" (Fingalo), CC BY-SA 2.0 de, Wikimedia Commons — Credit unsichtbar (CREDITS.md)
  { day: 6,  time: "day",     title: "Türchen 6", ...base,
    image: "img/06.jpg", font: "Caveat", color: "#fff8ea",
    content: `<p>In Island ist der Glaube an das sogenannte „verborgene Volk“ (Huldufólk – Elfen und Feen) sowie an Trolle tief in der Kultur verankert und prägt die gesamte Weihnachtszeit (Jól).</p>
<p>• Besuche und Lichter für die Elfen. Der isländischen Folklore zufolge ziehen die Elfen an Heiligabend, Silvester und am Dreikönigstag (Þrettándinn) um oder feiern große Feste. Viele Isländer putzen daher vor Weihnachten das Haus besonders gründlich und lassen über Nacht Lichter brennen, damit die Huldufólk ihren Weg finden und sich willkommen fühlen.</p>
<p>wir wollen heute den Feen eine kleine Behausung zusammen basteln und ihnen ein Licht machen. Vielleicht besucht uns ja dann eine an Weihnachten.</p>` },
  // Türchen 7: kleiner Ausflug (Winterpicknick), Stiefel-Überraschung — von Türchen 6 hierher geschoben
  { day: 7,  time: "day",     title: "Türchen 7", ...base,
    image: "img/07.jpg", font: "Caveat", color: "#fff8ea",
    content: `<p>Heute machen wir einen kleinen Ausflug.</p>
<p>Zieh dich warm an :-)</p>
<p>PS: schau mal in deinen Stiefel!</p>` },
  // Türchen 8: Nisse hat einen Brief — Briefkasten.
  // Bild: "Tomte by sussi1" (zwei Weihnachtswichtel im Schnee), CC BY-SA 4.0, Wikimedia Commons — Credit unsichtbar (CREDITS.md)
  { day: 8,  time: "day",     title: "Türchen 8", ...base,
    image: "img/08.jpg", font: "Caveat", color: "#fff8ea",
    content: `<p>Heute hat Nisse einen Brief für dich. Schau doch mal in seinem Briefkasten nach.</p>` },
  // Türchen 9: Türchen-Tausch (Hamburg erst morgen) + Zwischendurch-Geschenk; Bild/TODO in CHECKLISTE.md
  // Bild: "Wrapped gift" (CC BY-SA 4.0, Wikimedia Commons) — Credit unsichtbar (CREDITS.md)
  { day: 9,  time: "day",     title: "Türchen 9",  ...base,
    image: "img/09.jpg", font: "Caveat", color: "#fff8ea",
    content: `<p>Da wir erst morgen nach Hamburg fahren, musste ich einmal wieder Türchen tauschen ;-) heute bekommst du ein kleines Zwischendurch-Geschenk von mir. Erwarte nicht zu viel, es ist nur was kleines :-)</p>` },
  // Türchen 10: Hamburg-Fahrt + Weihnachtsgeschichte "Kinky Christmas", abwechselnd 5 Dinge die schiefgelaufen sind.
  // Bild: "Santa Pauli 2018 01" (Hamburger Christmas & Streetfoodfestival, St. Pauli), CC BY-SA 4.0, Wikimedia Commons — Credit unsichtbar (CREDITS.md)
  { day: 10, time: "day", title: "Türchen 10", ...base,
    image: "img/10.jpg", font: "Caveat", color: "#ffe9c9",
    content: `<p>Heute geht es nach Hamburg - wir haben eine lange Fahrt vor uns, weshalb ich dachte, es wäre schön, sich ein bisschen die Zeit zu vertreiben. Ich möchte mit dir eine Weihnachtsgeschichte über ein Kinky Weihnachtsfest erfinden. Wir erzählen abwechselnd. Die Aufgabe: Jeder von uns muss sich 5 Dinge überlegen, was an Weihnachten deswegen schiefgelaufen ist. Gute Fahrt :-)</p>` },
  // Türchen 11: Aufgabe — Weihnachtsmarkt-Selfie zu dritt für die Pinnwand.
  // Bild: "Christmas market lights over the stalls at night in Salzburg (December 2026)" (Ludovic Delot), CC BY-SA 4.0, Wikimedia Commons — Credit unsichtbar (CREDITS.md)
  { day: 11, time: "day",     title: "Türchen 11", ...base,
    image: "img/11.jpg", font: "Caveat", color: "#ffe9c9",
    content: `<p>heute bekommst du eine kleine Aufgabe von mir: Für unsere Pinnwand wäre es doch schön, wenn wir ein neues Foto hätten - vielleicht eignet sich ja der Weihnachtsmarkt als perfekte Location für ein Selfie - diemal zu dritt ;-)</p>` },
  // Türchen 12: Kartenposter mit besonderen Orten (mapimage.de) — tagsüber.
  // Bild: Screenshot eines Kartenposter-Entwurfs aus dem mapimage.de-Editor (User-Screenshot)
  { day: 12, time: "day", title: "Türchen 12", ...base,
    image: "img/12.jpg", font: "Caveat", color: "#ffe9c9",
    content: `<p>Der Flur und das Treppenhaus unserer gemeinsamen Wohnung ist noch ein bisschen leer. Ich möchte heute gemeinsam mit dir etwas gestalten - keine Sorge, basteln musst du heute nicht ;-) heute wollen wir  Kartenposter erstellen, mit Orten, die für uns eine Bedeutung haben. Dazu können wir vielleicht dieses Programm verwenden: <a href="https://www.mapimage.de/editor/#9/49.3452/11.1258">https://www.mapimage.de/editor/#9/49.3452/11.1258</a></p>
<p>Ein paar besondere Orte fallen mir da schon ein - dir auch? ;-)</p>` },
  // Türchen 13: TPE-Kurs-Termin verpasst, Ersatz: gemeinsam TPE-Möglichkeiten im Internet suchen.
  // Bild: "Weihnachtskugeln (31280138675)" (Theo335), CC BY 2.0, Wikimedia Commons — Credit unsichtbar (CREDITS.md)
  { day: 13, time: "day",     title: "Türchen 13", ...base,
    image: "img/13.jpg", font: "Chewy", color: "#fff8ea",
    content: `<p>Heute habe ich eine schlechte Nachricht für dich: Eigentlich sollte hier heute ein Link zu einer Veranstaltung stehen, die ich für uns buchen wollte: Dem Power-Exchange kurs. Leider habe ich mich im Termin vertan - der Kurs war bereits am Donnerstag :-(</p>
<p>Als Ersatz habe ich mir überlegt, dass wir ja gemeinsam im Internet selbst nach Möglichkeiten von TPE suchen können, die uns ein bisschen die Weihnachtszeit versüßen könnten. Was meinst du?</p>` },
  // Türchen 14: lange Fahrt, Wein auf der Couch; Vor-/Nachspeise fürs Essen am Freitag aussuchen.
  // Bild: "Christmas dinner table (5299442229)" (Miia Ranta), CC BY-SA 2.0, Wikimedia Commons — Credit unsichtbar (CREDITS.md)
  { day: 14, time: "evening", title: "Türchen 14", ...base,
    image: "img/14.jpg", font: "Caveat", color: "#ffe9c9",
    content: `<p>Heute waren wir auf langer Fahrt - uns beiden steht es sicherlich nicht mehr nach langen Aktivitäten, sondern eher nach einem Gläschen Wein auf der Couch...deshalb habe ich heute nur eine ganz kleine Aktivität für uns. Am Freitag, wenn dein Bruder bei uns ankommt, wollten wir ja ein kleines Essen kredenzen - die Hauptspeise: Schnitzel mit Steinpilzrahm und Kroketten steht ja schon fest. Vielleicht wollen wir zusammen noch zwei, drei Hefte wälzen und eine Vor- und Nachspeise aussuchen?</p>` },
  // Türchen 15: Haus im Wald zu Papier bringen (Grafikboard), evtl. KI lässt es real werden
  // Bild: "Classic winter cabin (Unsplash)" (Ryan Graybill), CC0, Wikimedia Commons — Credit unsichtbar (CREDITS.md)
  { day: 15, time: "day",     title: "Türchen 15", ...base,
    image: "img/15.jpg", font: "Caveat", color: "#ffe9c9",
    content: `<p>Letztes Jahr haben wir zu dieser Zeit unser Haus im Wald erdacht. Heute möchte ich es mit dir zu Papier bringen.</p>\n<p>Lass es uns zusammen auf deinem Grafikboard malen - ob wir es beide genauso sehen?</p>\n<p>Vielleicht hilft uns die KI am ende, es "real werden" zu lassen. Nimm ein Bild einer Winterlandschaft.</p>` },
  // Türchen 16: Abendaufgabe — aus dem heutigen Abendessen einen Profikoch-Löffel kreieren (TheTaste Experience)
  // Bild: "Christmas food of Poland, Christmas Eve dinner, Brisbane, 2020, 05" (Kgbo), CC BY-SA 4.0, Wikimedia Commons — Credit unsichtbar (CREDITS.md)
  { day: 16, time: "evening", title: "Türchen 16", ...base,
    image: "img/16.jpg", font: "Caveat", color: "#ffe9c9",
    content: `<p>Da du heute abend kochst, möchte ich gerne auf unsere TheTaste Experience der verangenen Wochen zurückgreifen. "du würdest so gerne mal einen Löffel kochen", hast du gesagt. Für ein aufwändiges Menü hatten wir die letzten Tage aber leider keine Zeit.</p>\n<p>Deshalb deine heutige Abendaufgabe: Kreiere aus dem, was du heute abend kochst, gleichzeitig einen Löffel! Er soll aber nach Profikoch aussehen! Viel Spaß :-)</p>\n<p>Nimm ein Bild mit Weihnachtsmenü.</p>` },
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
