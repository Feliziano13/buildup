# Build Up – Hosting und Installation

## 1. Kostenlos online stellen (GitHub Pages)
1. Auf github.com ein Konto anlegen und ein neues, öffentliches Repository erstellen (z. B. `buildup`).
2. Im Repository „Add file → Upload files“ wählen und den **gesamten Inhalt** dieses Ordners hochladen (index.html, manifest.json, sw.js sowie die Ordner css, js, fonts, icons, art). Mit „Commit changes“ bestätigen.
3. „Settings → Pages“: Source = „Deploy from a branch“, Branch `main`, Ordner `/ (root)`. Speichern.
4. Nach ein bis zwei Minuten ist die App unter `https://DEINNAME.github.io/buildup/` erreichbar.
Alternativen mit gleichem Ablauf: Netlify Drop (Ordner ins Browserfenster ziehen) oder Cloudflare Pages.

## 2. Auf dem iPhone installieren
1. Die Adresse in **Safari** öffnen (nicht in Chrome).
2. Teilen-Symbol → „Zum Home-Bildschirm“ → „Hinzufügen“.
3. Die App startet jetzt im Vollbild und funktioniert nach dem ersten Laden auch offline.

## 3. Eigenes Artwork einbauen
Die Datei `ART_PROMPTS.md` enthält zu jedem Bild einen Prompt. Lege die fertigen JPGs unter den dort genannten Pfaden in den Ordner `art/` (z. B. `art/builds/krieger.jpg`). Fehlt ein Bild, bleibt das generierte Platzhalter-Artwork. Nach Änderungen in `sw.js` die Zahl bei `VERSION` erhöhen, damit das iPhone die neuen Dateien lädt.

## 4. Updates veröffentlichen (1.1, 1.2 ...)
Die App prüft bei jedem Start selbst, ob es eine neue Version gibt. Unter Profil → Einstellungen → Updates kannst du auch von Hand suchen.
1. Lass dir von Claude die geänderten Dateien geben (oder den neuen ZIP-Ordner).
2. Im Ordner `tools` liegt das Skript `release.py`. Mit Python am Computer: `python3 tools/release.py 1.1.0 "Neue Klasse und neue Workouts"`. Es setzt Versionsnummer, Changelog, Cache-Namen und `version.json`. Ohne Python bittest du Claude, das für dich zu erledigen: Claude liefert dir den fertigen Ordner mit neuer Version.
3. Im GitHub-Repository: „Add file → Upload files“, alle Dateien des Ordners hochladen (gleiche Namen überschreiben die alten), „Commit changes“.
4. Nach ein bis zwei Minuten sieht dein iPhone das Update. Beim nächsten Öffnen erscheint „Update verfügbar“. Ein Tipp auf „Aktualisieren“ lädt neu. Deine Daten bleiben erhalten, sie liegen getrennt vom Programmcode auf dem Gerät.
Wichtig: Ein laufendes Training wird nie unterbrochen. Das Update wartet, bis du es abgeschlossen hast.

## 5. Erweiterungen (Addons)
Erweiterungen sind kleine Pakete (JSON-Dateien) mit zusätzlichen Workouts, die du in der App installieren und wieder entfernen kannst.
- Ablage: Ordner `addons/` im Repository. `addons/index.json` listet alle verfügbaren Pakete, jedes Paket ist eine eigene Datei (Beispiel: `kettlebell-pack.json`).
- Neues Paket: Datei in `addons/` hochladen und in `index.json` eintragen (Version erhöhen, wenn du ein bestehendes Paket änderst).
- In der App: Einstellungen → Erweiterungen → „Verfügbare Erweiterungen laden“ → Installieren. Installierte Pakete mit neuer Version zeigen „Update“.
- Die Workouts erscheinen im Training-Tab unter „Erweiterungen“. Übungen müssen in der App bereits existieren, unbekannte werden beim Installieren ignoriert.
Neue Funktionen, Klassen oder Übungen sind keine Addons. Dafür veröffentlichst du ein normales Update (Punkt 4).

## 6. Daten und Backup
Alle Daten liegen lokal auf dem Gerät (IndexedDB mit localStorage als Reserve). Unter Profil → Einstellungen → Backup kannst du sie als Text oder Datei sichern und wieder laden. Safari kann Daten von Webseiten löschen, die lange nicht geöffnet wurden. Sichere deshalb regelmäßig.

## 7. Grenzen
- Push-Erinnerungen sind ohne eigenen Server nicht möglich. Die App arbeitet bewusst ohne Hintergrundprozesse.
- Die Trainings- und Recovery-Empfehlungen folgen gängigen Trainingsprinzipien und sind keine medizinische Beratung.
