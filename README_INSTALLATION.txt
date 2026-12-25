AUTOPLAN – PHASE 1 TESTVERSION
================================

WAS DU JETZT TESTEN KANNST
- Drei Profile auswählen (ohne PIN)
- Profilnamen ändern
- Profilfarben ändern
- Zwischen Auto 1 und Auto 2 wechseln
- Tages- und Wochenansicht umschalten
- Datum vor/zurück und Heute
- Profileinstellungen und Ansicht bleiben im Browser auf diesem Gerät gespeichert

NOCH NICHT ENTHALTEN
- Reservierungen (kommt Phase 2)
- Gemeinsame Synchronisierung zwischen mehreren Handys
- Konfliktprüfung
- Push-Nachrichten

INSTALLATION AUF ANDROID – EINFACHSTER WEG ÜBER GITHUB PAGES
1. Auf https://github.com ein kostenloses Konto erstellen oder anmelden.
2. Ein neues Repository mit dem Namen autoplan-test erstellen.
3. Die Dateien und den Ordner icons aus diesem ZIP in das Repository hochladen.
   Wichtig: index.html muss direkt im Hauptverzeichnis liegen, nicht in einem zusätzlichen Unterordner.
4. Im Repository Settings > Pages öffnen.
5. Bei Build and deployment "Deploy from a branch" auswählen.
6. Branch "main" und Ordner "/ (root)" wählen und speichern.
7. Warten, bis GitHub Pages eine HTTPS-Adresse anzeigt.
8. Diese Adresse auf dem Android-Handy in Chrome öffnen.
9. Chrome-Menü (drei Punkte) > "App installieren" oder "Zum Startbildschirm hinzufügen".

LOKALER TEST AM PC
- Mit Python 3 im Projektordner folgenden Befehl ausführen:
  python -m http.server 8000
- Am selben PC http://localhost:8000 öffnen.
- Für Service Worker / PWA muss localhost oder HTTPS verwendet werden.

HINWEIS
Dies ist ein PWA-Testpaket für Phase 1. Es braucht keinen npm-Installationsschritt.
Daten werden ausschließlich lokal auf dem jeweiligen Gerät gespeichert.
Die GitHub-Pages-Adresse ist öffentlich erreichbar; die App enthält in dieser Phase keine privaten Fahrtdaten.
