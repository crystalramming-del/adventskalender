# Adventskalender

Öffentlicher Link (Handy-App): https://crystalramming-del.github.io/adventskalender/
Der Inhalt liegt auf GitHub Pages und aktualisiert sich ~1 Minute nach `git push github master`.

Lokaler Vorschauserver: ./launch.sh → http://<LAN-IP>:8085 (zieht alle 60 s `github master`).

Datum-Gating (app.js): Türchen N ist erst am N. Dezember offen — tagsüber-Türchen ab 6 Uhr,
abends-Türchen ab 18 Uhr; davor zeigt es ein Schloss und einen Hinweis. Nach dem 15. Dezember
(und im Januar bis zum 15.) sind alle Türchen nachholbar. Zum Testen der Ansicht:
?date=2026-12-05&hour=19 an die URL anhängen. Regeln stehen in openState(), Tests in check.js.

Tägliche Pflege:
1. Stichpunkte an Hermes geben ("Tag 5: …")
2. Hermes ersetzt im Türchen-Objekt in data.js den content-Wert (<p>…</p>), ggf. title.
3. node check.js  → muss "OK: 24 Türchen …" ausgeben.
4. git push github master  (und optional: git push origin master für das Firmen-Gitea)
Sonne/Mond selbst ändern: time-Feld auf "day" oder "evening" setzen.
