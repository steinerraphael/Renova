# RENOVA — Sanierungsmanager

Statische, responsive Web-App ohne Build-Schritt. Nutzt die vorhandene Supabase-REST-API und Auth (Publishable Key, kein Secret Key). Keine persönlichen Projektdaten im Code; sämtliche Fachdatensätze werden nach dem Login aus Supabase geladen.

## GitHub Pages
1. `index.html`, `manifest.webmanifest`, `icon.svg` und optional `.nojekyll` aus diesem Ordner in den Root des Repositorys laden.
2. GitHub → Settings → Pages → Deploy from a branch → `main` / `(root)` → Save. Falls der Default-Branch anders heißt, diesen auswählen.
3. Supabase → Authentication → URL Configuration: Site URL und zulässige Redirect URL auf die tatsächliche GitHub-Pages-Adresse setzen, z. B. `https://steinerraphael.github.io/Renova/`. Vorhandene Redirects nicht unnötig löschen.
4. Konto über die Web-App registrieren, E-Mail bestätigen und anmelden. Ein Supabase-Administrator muss die bestätigte Benutzer-ID ausdrücklich dem bereits importierten Projekt als `owner` zuordnen. Kein automatischer Zugriff für den ersten registrierten Benutzer. Ohne Zuordnung erscheint absichtlich keine private Planung. Anschließend Team-Mitglieder über ihre bestätigte E-Mail einladen. Die Anwendung versendet selbst keine Einladungsemails.

## Funktionen
Dashboard, Tickets (Saga → Epic → Story → Sub-Task) mit Kanban/Listendarstellung, Filter, Räume, Gewerke, Phasen, Meilensteine, Sprints, Terminabhängigkeiten, Gantt-Darstellung für terminierte Maßnahmen, Materialien, Kostenbuch und CSV, Handwerker, Angebote, Bestellungen, Bestellpositionen, Dokumente, Fotos, Entscheidungen, Förderungen, Kommentare, Korrespondenz (neueste zuerst, auch in der Zeitplanung), Team, Projektwechsel, Hell/Dunkel. Schreibzugriff wird durch RLS durchgesetzt; Kosten werden nur aus dem kanonischen Kostenbuch aggregiert. Materialpreise/Angebotssummen werden nicht noch einmal zum Kostenbuch addiert. Daten werden nach Änderungen neu geladen und können manuell aktualisiert werden. Keine Offline-Datenspeicherung und keine Live-Push-Synchronisierung implementiert. Die Anmeldesitzung wird nur pro Browser-Tab gespeichert. Datei-Upload bis 20 MB; signierte kurzlebige Downloadlinks. Vor produktivem Einsatz Anmeldung, Bestätigungsmail und Datei-Uploads mit echten Konten verifizieren. PWA-Manifest vorhanden, keine Offline-Funktion.
