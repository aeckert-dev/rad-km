# Rad-km

Eine kleine Web-App zum Erfassen der gefahrenen Fahrrad-Kilometer und zum
Überblick über Inspektionen und Reparaturen. Sie ersetzt eine Excel-Liste und
ist für das iPhone optimiert.

- Kilometer pro Tag erfassen, mit Vorlagen in zwei Klicks
- Wetter für den Arbeitsweg: Ampel, Kleidung je Körperbereich, amtliche Warnungen
  des DWD, beste Abfahrtszeit, Sonnenauf- bzw. -untergang mit Hinweis auf
  Dunkelheit und Wind je Hin- und Rückfahrt (mit Himmelsrichtung und Böen, je
  Teilstrecke als farbiger Pfeil relativ zur Fahrtrichtung), immer für den
  **nächsten Fahrtag** (bis zum Vortag 17:00 als „vorläufig“); nach der Fahrt
  bleibt „Heute“ bis Mitternacht abrufbar, und mit „Abfahrt heute ändern …“
  rechnet die App für eine frühere oder spätere Abfahrt (auch nachträglich,
  seit 6b auch schon für den nächsten Fahrtag)
- **Tagesplan** (seit 6b): vor der Fahrt wählen, welche Vorlage du an diesem
  Fahrtag fährst; Ampel, Kleidung, Wind und beste Abfahrt richten sich nach
  deren Zeiten
- **Rückfahrt mit Unterbrechung** (seit 6c): von der Arbeit erst zu einem Termin,
  dann nach Hause – zwei Teile mit eigener Zeit, Strecke und Ampel, eine
  gemeinsame Kleidungsempfehlung
- Bis zu 3 Wegpunkte: Wind je Teilstrecke, Temperatur, Regen und Warnungen auch
  unterwegs; Orte mit 4 Nachkommastellen (ca. 10 m), auf Wunsch in Apple Karten
  gezeigt; Ortssuche mit Vorschlägen beim Tippen, Koordinaten und Links aus
  Apple Karten oder Google Maps lassen sich einfügen
- Kleidung (Kopf, Hals, Hände, Oberkörper, Beine, Füße) nach der gefühlten
  Temperatur **beim Fahren** (mit Fahrtwind, Windrichtung und Windstärke je
  Teilstrecke; seit 5g daneben „im Stehen“ statt „gefühlt“) und Ampel-Grenzen
  selbst einstellen; bei Regen nach dem Zwiebelprinzip; die Rückmeldung nach
  der Fahrt je Körperbereich (seit 5g: „✓ Alles passte“ und je Bereich passte /
  zu kalt / zu warm, mit Kommentar) zählt je Stufe und Bereich ab der letzten
  Änderung der Stufe (mit Änderungsprotokoll und Hinweis „Stufe bearbeiten“)
- Wetter jeder Fahrt zur Arbeit beim Eintrag gespeichert, auf Wunsch auch
  nachträglich, und im Eintrag dargestellt wie die Fahrt-Karte (seit 5i); Statistik „km bei Regen“, „Tage unter 0 °C“ und Ampelverteilung
- Aktueller Kilometerstand und Summen für heute, diese Woche, diesen Monat, dieses Jahr
- Jahresprognose, Jahresziel und Kilometerstand-Prognose für ein beliebiges Datum
- Statistik: km pro Monat im Vergleich zum Vorjahr, Radtage, Arbeitstage mit
  dem Rad und längste Serie
- Hinweis auf übliche Fahrtage ohne Eintrag (auf Wunsch schon am selben Tag ab 18:00), mit „Nachtragen“ und „Keine Fahrt“
- Abwesenheit (seit 5g): Urlaub, Dienstreise oder krank als Zeitraum auf
  einmal eintragen, auch im Voraus – ohne Hinweis „Fahrtag ohne Eintrag“, der
  Reiter Wetter zeigt den nächsten Fahrtag danach
- Einen einzelnen Tag zusätzlich zum Fahrtag machen (seit 6a): „Auch heute
  fahren“ oder „Auch am Mi 23.12. fahren“ im Reiter Wetter
- Einträge übersichtlich zusammengefasst nach Woche, Monat und Jahr
- Werkstatt wie in der Instandhaltung (Auftrag – Position – Mangel):
  Inspektionen und Reparaturen sind **Aufträge** mit Termin, Wartungsaufgaben
  (z. B. Bremsbeläge, Ölwechsel) und Mängel hängen als **Positionen** daran;
  Fälligkeit nach Intervall (Monate und/oder km), jährlichem Zeitfenster oder
  einmalig, Vorschläge „zu diesem Auftrag nehmen?“
- Termin eines Auftrags (auf Wunsch mit Uhrzeit und Vorlaufzeit für die
  Anfahrt) mit einem Tipper in den Kalender des iPhones übernehmen, mit
  Positionen und Erinnerung am Vortag; nach einer Terminänderung erinnert die
  App daran, den alten Eintrag im Kalender zu löschen
- Mängelliste; Mängel werden einem Auftrag zugeordnet oder als Reparatur angelegt
- Löschen mit „Rückgängig“
- Datensicherung als JSON-Datei, die vor dem Teilen geprüft wird; gespeicherte
  Sicherungen lassen sich prüfen, ohne etwas zu überschreiben
- Startet auch ohne Netz (dann mit dem zuletzt geladenen Wetter); neue Versionen werden angekündigt
- Hell- und Dunkelmodus nach Systemeinstellung

Die App besteht aus `index.html`, dem Aussehen in `css/app.css` und dem
Programmcode in einigen Dateien unter `js/` (siehe „Dateistruktur“). Dazu
kommt der Service Worker `sw.js`, der die App für den Start ohne Netz
bereithält. Es gibt keine externen Bibliotheken und keinen Build-Schritt;
GitHub Pages liefert die Dateien direkt aus.

## Wo liegen meine Daten?

**Nur auf deinem Gerät**, im Speicher des Browsers (`localStorage`, Schlüssel
`radkm-daten`). Es gibt keinen Server und keine Cloud, und im Repository liegen
keine Daten.

Das bedeutet:

- Die App auf dem **Home-Bildschirm** hat ihren eigenen Speicher, getrennt von
  Safari. Erfasse deine Daten deshalb immer in derselben App. Zum Übertragen
  dienen Sicherung und Import.
- Löschst du die Website-Daten, oder wechselst du das iPhone, sind die Daten
  weg, wenn du keine Sicherung hast. **Sichere deshalb regelmäßig** („Jetzt
  sichern“ auf der Übersicht oder in den Einstellungen). Die App erinnert dich, wenn die letzte
  Sicherung mehr als 30 Tage zurückliegt.
- Der Service Worker speichert nur die App selbst (`index.html`, `css/` und
  `js/`), damit sie auch ohne Netz startet. Auf die Daten im `localStorage` hat er keinen
  Zugriff.
- Nach dem Update auf Datenversion 8 merkt sich die App unter
  `radkm-wartungsarten-pruefen`, dass der Hinweis „Bitte Wartungsarten prüfen“
  noch angezeigt werden soll. Das gehört nicht zu deinen Daten und nicht zur
  Sicherung.
- Die zuletzt gewählten Orte (höchstens 5, zum Antippen im Formular eines
  Orts) liegen unter `radkm-letzte-orte`. Sie gehören nicht zu deinen Daten und
  nicht zur Sicherung; die Orte selbst stehen in den Einstellungen und damit in
  der Sicherung.
- Eine verschobene Abfahrt steht seit 6b im Tagesplan und damit in deinen Daten
  und in der Sicherung. Von 5e bis 6a lag die von heute unter
  `radkm-heute-abfahrt` nur auf dem Gerät. Beim ersten Start von 6b übernimmt die
  App eine Verschiebung von heute in den Tagesplan und löscht diesen
  Speicherplatz; eine von einem anderen Tag wird nur gelöscht.

### Was geht beim Wetter ins Netz?

Nur für das Wetter fragt die App Wetterdienste ab, und nur, wenn du Orte
festgelegt hast:

| Dienst | Wofür | Was gesendet wird |
|---|---|---|
| [Open-Meteo](https://open-meteo.com/) (`api.open-meteo.com`) | Vorhersage, Modell ICON des Deutschen Wetterdienstes, mit Sonnenauf- und -untergang (in derselben Abfrage); ab 5d auch Luftfeuchte und Globalstrahlung für „gefühlt beim Fahren“ (dieselbe Abfrage, keine weiteren Daten) | die auf 3 Nachkommastellen gerundeten Koordinaten (ca. 100 m) von Wohn- und Arbeitsort und den Wegpunkten; ist der weitere Ort aktiv, seit 5e zusätzlich (in derselben Abfrage) auch seine; seit 6c ebenso die der Zwischenziele aller Vorlagen mit Unterbrechung |
| [Deutscher Wetterdienst](https://www.dwd.de/) (GeoServer `maps.dwd.de`) | amtliche Warnungen für die Gemeinde jedes Orts (auch der Wegpunkte und des aktiven weiteren Orts). Ab 5d auch der Namensvorschlag im Formular eines Orts, wenn du Koordinaten einfügst oder den Standort übernimmst | dieselben gerundeten Koordinaten |
| [Bright Sky](https://brightsky.dev/) (`api.brightsky.dev`) | nur wenn der DWD nicht erreichbar ist: dieselben amtlichen Warnungen des DWD | dieselben gerundeten Koordinaten |
| Ortssuche von Open-Meteo (`geocoding-api.open-meteo.com`) | Ort beim Festlegen suchen; ab 5d schon beim Tippen (ab 3 Zeichen, 400 ms nach der letzten Eingabe; ohne Treffer ein zweites Mal mit der anderen Schreibweise der Umlaute) | nur der eingegebene Text (Name oder PLZ) |
| Rückblick von Open-Meteo (`historical-forecast-api.open-meteo.com`) | nur nach „Wetter nachtragen …“ und deiner Bestätigung: das Wetter vergangener Fahrten zur Arbeit (ab 5d mit Luftfeuchte und Globalstrahlung, auch zum Ergänzen der Werte „beim Fahren“) | die gerundeten Koordinaten von Wohn- und Arbeitsort, den Wegpunkten und (seit 6c) den Zwischenzielen der betroffenen Fahrten und der Zeitraum (Datum von–bis) |
| [Apple Karten](https://maps.apple.com/) (`maps.apple.com`) | nur beim Antippen von „In Karten zeigen“ im Formular eines Orts: die Stelle in Apple Karten | die Koordinaten mit 4 Nachkommastellen und der Name des Orts |

- Gespeichert werden Orte mit 4 Nachkommastellen (ca. 10 m); genauere Werte (aus
  der Ortssuche, vom aktuellen Standort im Formular, von Hand eingegeben oder aus
  einer importierten Datei) rundet die App sofort. An die Wetterdienste gehen sie
  nur auf 3 Nachkommastellen gerundet.
- **Standort des iPhones:** Für das Wetter fragt die App den Standort seit 5e
  **nie** ab (die Ansicht „Jetzt“ und die Einstellung „Wetter außerhalb der
  Fahrten“ sind entfallen). Nur im Formular eines Orts fragt **📍 Aktueller
  Standort** auf deinen Tipp einmal den Standort ab, um ihn als Ort zu
  übernehmen; dafür geht nichts ins Netz außer dem Namensvorschlag des DWD (siehe
  oben).
- **Koordinaten und Kartenlinks**, die du ins Suchfeld einfügst, liest die App
  selbst; dafür geht nichts ins Netz. Kurzlinks (`maps.apple/p/…`,
  `maps.app.goo.gl/…`) liest sie deshalb nicht.
- Wie bei jedem Abruf im Internet sehen die Dienste deine IP-Adresse. Es gibt
  keine Anmeldung, keinen Schlüssel und keine Cookies.
- Die Orte und Wegpunkte gehören zu den Einstellungen, bleiben auf dem Gerät und
  stehen deshalb auch in der Sicherungsdatei.
- **Zwischenziele** (seit 6c) stehen an ihrer Vorlage, ebenso auf dem Gerät und in
  der Sicherung. Ihre gerundeten Koordinaten gehen bei jeder Wetterabfrage mit an
  die Wetterdienste, auch wenn die Vorlage gerade nicht geplant ist: So hat ein
  Wechsel des Plans sofort und auch ohne Netz sein Wetter. Orte, die gerundet
  gleich sind, werden nur einmal abgefragt. Einträge speichern keine Orte.
- Die zuletzt geladenen Wetterdaten liegen in einem eigenen Zwischenspeicher
  (`localStorage`, Schlüssel `radkm-wetter`). Er gehört nicht zu deinen Daten,
  steht nicht in der Sicherung und darf jederzeit gelöscht werden. Das Laden des
  Wetters verändert deine Daten nie. In deine Daten kommt Wetter nur beim
  Speichern eines Eintrags mit Arbeitsweg und mit „Wetter nachtragen …“ (nach
  Rückfrage).

## Installation auf dem iPhone (über GitHub Pages)

Einmalig auf GitHub einrichten:

1. Das Repository auf **öffentlich** stellen: *Settings → General → Danger
   Zone → Change visibility*.
2. *Settings → Pages* öffnen und bei *Build and deployment* einstellen:
   - Source: **Deploy from a branch**
   - Branch: **main**, Ordner **/ (root)**, dann **Save**
3. Nach ein bis zwei Minuten ist die App erreichbar unter
   `https://aeckert-dev.github.io/rad-km/`.

Veröffentlicht wird dabei nur der Programmcode, deine Kilometer bleiben auf
dem iPhone.

Auf dem iPhone:

1. Die Adresse oben in **Safari** öffnen.
2. Auf das Teilen-Symbol tippen (Quadrat mit Pfeil nach oben) und
   **„Zum Home-Bildschirm“** wählen.
3. Ab jetzt die App immer über das Symbol auf dem Home-Bildschirm starten.

### Ohne Netz und neue Versionen

- Nach dem ersten Start ist die App auf dem iPhone gespeichert und startet
  auch **ohne Netz** (Flugmodus, Funkloch) sofort.
- Liegt eine neue Version auf `main`, startet die App zunächst weiter in der
  bisherigen Version und zeigt oben **„Neue Version verfügbar“**. Ein Tipper
  auf **Neu laden** übernimmt sie. Bis dahin bleibt alles wie gewohnt; der
  Hinweis erscheint bei jedem Start wieder.
- Die App fragt beim Start und beim Zurückkehren in die App nach (höchstens
  alle 10 Minuten).
- Deine Daten im `localStorage` bleiben bei Updates unverändert. Alles ist
  schon gespeichert, bevor neu geladen wird.
- **Wetter ohne Netz:** Der Reiter Wetter und die Kachel auf der Übersicht
  zeigen die zuletzt geladenen Daten mit Zeitstempel, z. B. „Angezeigt wird der
  letzte Stand von 20:15 Uhr – nicht aktuell“, und nehmen Ampeln und Werte
  sichtbar zurück.

## Bedienung

### Aufbau: die fünf Reiter

Unten stehen fünf Reiter. Oben in jedem Reiter steht, was du am häufigsten
brauchst; Verlauf und Einstellungen kommen weiter unten bzw. auf eigene Seiten.

| Reiter | Inhalt (von oben nach unten) |
|---|---|
| 🚲 **Übersicht** | Hinweise (z. B. „Datensicherung fällig“), Wetter-Kachel mit der Ampel, **Heute erfassen** mit den Fahrtagen ohne Eintrag, Kilometerstand mit nächster Wartung und offenen Mängeln, Summen, Jahr (Jahresziel, Prognose), Einträge dieser Woche, Datensicherung in einer Zeile |
| 🌦️ **Wetter** | nach der Fahrt der Umschalter „Heute \| Nächster“ (mit aktivem weiterem Ort dazu der Ort); Ampel, Kleidung, Wind und Abfahrtszeit für Hin- und Rückfahrt des nächsten Fahrtags, „Geplant:“ (Tagesplan, seit 6b), „Abfahrt … ändern …“, zusätzliche Fahrtage (seit 6a), amtliche Warnungen; unten der Weg zu den Wetter-Einstellungen |
| 🔧 **Wartung** | oben „+ Mangel“, „+ Reparatur“, „+ Eigenleistung“; darunter umschaltbar **Aktuell** (Mängel ohne Auftrag, offene Aufträge, Aufgaben) und **Verlauf** (erledigte Aufträge und Mängel) |
| 📊 **Fahrten** (bis 5a.1 „Statistik“) | umschaltbar **Einträge** (alle Einträge, zusammengefasst; darunter seit 5g die **Abwesenheiten**) und **Statistik** (Diagramm, Kennzahlen, Jahresziele, Wetter auf dem Arbeitsweg) |
| ⚙️ **Einstellungen** | Hauptseite mit Abschnitten; die Zeilen mit „›“ öffnen eine eigene Seite (zurück mit „‹ Einstellungen“ oder erneutem Antippen des Reiters) |

Die Reiterleiste steht immer unten; nur der Inhalt darüber scrollt (seit 5c,
siehe „Versionen“). Ein Tipp auf den Reiter, der schon offen ist, scrollt den
Inhalt nach oben (ein Tipp auf die Statusleiste erreicht ihn nicht); in den
Einstellungen führt er von einer Unterseite zur Hauptseite.

Die Hauptseite der Einstellungen:

- **Fahrrad** → Seite mit allen Angaben und „Ändern“
- **Datensicherung:** letzte Sicherung und „Jetzt sichern“ direkt; „Sicherung
  prüfen, Daten importieren“ → eigene Seite
- **Fahrten:** Vorlagen → Seite; Fahrtage und Hinweis → Seite; Weg zu den
  Jahreszielen (Fahrten → Statistik)
- **Wetter:** Orte und Strecke → Seite (Wohn- und Arbeitsort, Wegpunkte,
  Teilstrecken, weiterer Ort); Kleidung
  → Seite (Stufe und Regenzusatz je eine weitere Seite mit „‹ Kleidung“);
  Ampel-Grenzen → Seite (seit 5c); Hinfahrt und Rückfahrt öffnen ihr Formular
- **Wartung:** Wartungsarten → Seite
- **Bedienung** (seit 6a): wie lange „Rückgängig“ angeboten wird
- **Über Rad-km:** App-Version und Datenversion

Was sich mit Release 5b geändert hat (keine Funktion ist weggefallen, die
Daten sind unverändert):

| Inhalt | bis 5a.1 | ab 5b |
|---|---|---|
| Heute erfassen | Übersicht, nach Kilometerstand und Wetter | Übersicht, direkt unter der Wetter-Kachel |
| Eintragsliste | Übersicht, ganz unten | Fahrten → Einträge; auf der Übersicht die laufende Woche |
| Datensicherung | Karte auf der Übersicht und unten in den Einstellungen | Zeile auf der Übersicht; Einstellungen an 2. Stelle |
| Erledigte Aufträge und Mängel | Wartung, Mitte (Mängel einklappbar) | Wartung → Verlauf |
| Wartungsarten | Wartung, unten | Einstellungen → Wartungsarten (Weg aus der Wartung) |
| „+ Mangel / Reparatur / Eigenleistung“ | an verschiedenen Stellen | Wartung, oben |
| Jahresziele | Einstellungen | Fahrten → Statistik |
| Wetter-Einstellungen | Einstellungen, ein langer Abschnitt | Einstellungen → Wetter mit eigenen Seiten |
| Vorlagen, Fahrtage | Einstellungen, oben | Einstellungen → Fahrten |

### Erster Start

1. Unter **Einstellungen → Fahrrad anlegen** Namen, Startdatum und
   Start-Kilometerstand eintragen, optional auch Rahmennummer und eine
   Beschreibung (z. B. Farbe, Modell). Der Start-Kilometerstand gilt **zu
   Beginn** des Startdatums.
2. Unter **Einstellungen → Vorlagen** die Standard-Strecken anlegen, z. B.
   „Arbeit hin und zurück – 14,2 km“. Die km gelten jeweils für den ganzen Tag.
3. Für das Wetter unter **Einstellungen → Orte und Strecke** Wohnort und
   Arbeitsort festlegen und unter **Einstellungen → Wetter** die Fahrzeiten
   prüfen (siehe „Wetter“).
4. Wenn du schon Daten hast, kannst du sie unter **Einstellungen →
   Datensicherung → Daten importieren** einlesen (Format siehe unten).

### Kilometer erfassen

- **Mit Vorlage (2 Klicks):** Auf der Übersicht unter „Heute erfassen“ die
  Vorlage antippen. Das Formular öffnet sich mit den km der Vorlage, die du
  noch ändern kannst. Dann **Speichern** tippen.
- **Frei:** „Andere km“ antippen und die Kilometer eingeben.
- Für ein **anderes Datum** im Formular einfach das Datum ändern.
- Pro Datum gibt es genau einen Eintrag. Ist ein Datum schon erfasst, zeigt
  die App den vorhandenen Eintrag an; mit **Ändern** kannst du ihn bearbeiten.
- **Arbeitsweg:** Das Häkchen im Formular übernimmt die App aus der Vorlage
  (siehe „Vorlagen“). Du kannst es für den einzelnen Eintrag ändern. Bei einem
  Eintrag mit Arbeitsweg und mehr als 0 km speichert die App das Wetter der
  Hin- und Rückfahrt mit (siehe „Wetter je Eintrag“).
- **Keine Fahrt:** Ein Eintrag mit 0 km bedeutet „an diesem Tag nicht
  gefahren“. Er erscheint in der Liste dezent als „keine Fahrt“ und zählt in
  der Statistik nicht als Radtag.
- **Abwesend** (Urlaub, Dienstreise, krank): statt jeden Tag einzeln mit
  „Keine Fahrt“ einmal den Zeitraum eintragen (siehe „Abwesenheit“).
- Kilometer mit Komma eingeben, z. B. `12,5`.
- Gibt es in derselben Woche (Montag bis Sonntag) bereits einen
  **Wochen-Eintrag**, warnt die App vor dem Speichern, denn die km würden
  sonst doppelt zählen.

### Abwesenheit (seit 5g)

Für Urlaub, Dienstreise oder Krankheit trägst du den Zeitraum einmal ein,
statt jeden Tag einzeln mit „Keine Fahrt“ (0 km) zu erfassen – auch im Voraus.

- **Anlegen:** Reiter Fahrten → Einträge, unter der Liste **Abwesenheiten →
  + Abwesenheit**. Das Formular (Fenster) hat **Von**, **Bis
  (einschließlich)** und optional einen **Grund**: Urlaub 🏖️, Dienstreise 💼,
  krank 🤒, sonstiges 📌 (ohne Angabe „Abwesend“). Darunter steht, wie viele
  Tage und Fahrtage der Zeitraum hat und wie viele davon schon einen Eintrag
  haben (sie bleiben erhalten). Höchstens 366 Tage.
- **Abkürzung:** Stehen auf der Übersicht mindestens zwei „Fahrtage ohne
  Eintrag“, öffnet **Als Abwesenheit …** das Formular vom ersten bis zum
  letzten dieser Tage.
- **Überschneidungen** sind nicht möglich: Das Formular nennt die andere
  Abwesenheit schon beim Ändern der Daten und speichert nicht. Aneinander
  angrenzende Zeiträume (z. B. Urlaub bis So 03.01., krank ab Mo 04.01.) gehen.
- **Liste:** laufende und kommende Abwesenheiten mit Zeitraum, Stand („läuft ·
  noch 9 Tage“, „in 30 Tagen“), Zahl der Fahrtage und der Einträge im
  Zeitraum; frühere eingeklappt unter **Frühere (n) ›**. Antippen öffnet das
  Formular: als **ein Block** ändern oder **Abwesenheit löschen** (mit
  Rückfrage und „Rückgängig“; Einträge im Zeitraum bleiben).
- **Wirkung im Zeitraum:**
  - kein Hinweis „Fahrtag ohne Eintrag“ (auch nachträglich, z. B. nach
    Krankheit);
  - kein Fahrtag als „nächster Fahrtag“: Reiter Wetter und Kachel der
    Übersicht zeigen den nächsten Fahrtag danach, darunter z. B. „🏖️ Urlaub bis
    So 03.01.“; während der Abwesenheit gibt es keine Auswahl „Heute“, und
    „Heute erfassen“ zeigt „🏖️ Heute: Urlaub (bis So 03.01.)“;
  - **Einträge gehen vor:** Vorhandene Einträge bleiben, und ein Tag mit Fahrt
    (mehr als 0 km) zählt trotzdem als Fahrtag;
  - **Statistik:** Die Tage zählen als Tage ohne Fahrt (wie ein Fahrtag ohne
    Eintrag; die Serie endet, außer bei zusätzlichen Fahrtagen). Unter den Kennzahlen steht je Jahr z. B. „2026:
    18 Fahrtage abwesend (Urlaub 15, krank 3) – zählen als Tage ohne Fahrt.“
- Abwesenheiten gehören zu deinen Daten und stehen in der Sicherung.

### Übersicht

Reihenfolge: Hinweise, Wetter-Kachel, Heute erfassen (mit Fahrtagen ohne
Eintrag), Kilometerstand, Summen, Jahr, Einträge dieser Woche,
Datensicherung. So sind Ampel und Erfassen auch auf einem kleinen iPhone
(z. B. 13 mini) ohne Scrollen sichtbar.

- **Kilometerstand** = Start-Kilometerstand + alle Einträge ab dem Startdatum.
  Antippen der Karte öffnet den Reiter Wartung.
- **Wetter-Kachel** (seit 5e): immer der **nächste Fahrtag** knapp in einer
  Zeile, z. B. „🌦️ Mo 23.11. (vorläufig) · Hin ● grün · Rück ● gelb“ bzw.
  „Heute, Mo 23.11. · …“ und „Morgen, Mo 23.11. · …“ (nach der Hinfahrt nur noch
  die Rückfahrt), darunter der wichtigste Grund, z. B. „Rückfahrt gelb: Böen 45
  km/h ab 16:15“. Direkt nach dem Ende der (ggf. verschobenen) Rückfahrt zeigt
  sie den folgenden Fahrtag. Ist der weitere Ort aktiv, steht darunter eine
  Zeile zu ihm, z. B. „📍 Ferienort heute: 2 bis 7 °C · Regen 30 %“. Ist nicht
  Arbeit geplant (seit 6b), steht z. B. „Geplant: Arbeit + Termin“ darunter. Ohne
  Fahrtage steht dort ein Hinweis. Antippen öffnet den Reiter Wetter.
- **Heute erfassen:** Ist für heute nicht Arbeit geplant (seit 6b, siehe
  „Tagesplan“), steht an der Taste der geplanten Vorlage „geplant“, bei „Andere“
  an „Andere km“. Die Reihenfolge bleibt.
- **Fahrtage ohne Eintrag:** Fehlt für einen deiner üblichen Fahrtage (siehe
  „Einstellungen“) oder einen zusätzlichen Fahrtag (seit 6a) der letzten 14 Tage (bis gestern, ab dem Startdatum) ein
  Eintrag, erscheint z. B. „2 Fahrtage ohne Eintrag“ und darunter je Tag eine
  Zeile, z. B. „Di 20.10.“ und „Fr 23.10.“. Der heutige Fahrtag kommt ab 18:00
  dazu (Zeile „heute“), solange der Schalter „Hinweis schon am selben Tag“ an
  ist; Schalter und Uhrzeit stehen unter Einstellungen → Fahrtage und Hinweis.
  Ist die Abfahrt heute verschoben („Abfahrt heute ändern …“, seit 5e), kommt der
  Hinweis frühestens nach dem Ende der verschobenen Fahrt (zur späteren der
  beiden Uhrzeiten; eingestellt 17:00, Rückfahrt bis 19:30 → ab 19:30), ebenso bei
  einem anderen Tagesplan als Arbeit (seit 6b) nach dem geplanten Ende. Jeder Tag
  steht nur einmal da. Je Tag gibt es zwei Schaltflächen:
  - **Nachtragen** öffnet die Erfassung für diesen Tag, seit 6b mit der
    geplanten Vorlage (siehe „Tagesplan“).
  - **Keine Fahrt** legt mit einem Tipper einen Eintrag mit 0 km an (mit
    „Rückgängig“).
  - Eine Woche mit einer importierten Wochensumme gilt als erfasst.
- **Nächster fälliger Auftrag:** der erste überfällige bzw. anstehende offene
  Auftrag (siehe „Wartung“) mit Termin oder Fälligkeit und der Zahl seiner
  Positionen, z. B. „🔧 Kleine Inspektion: fällig bis 30.11. (ca. 4.350 km) · 3
  Positionen“. Liegt das Datum in der Zukunft, steht der erwartete
  Kilometerstand dabei. Eine überfällige Aufgabe ohne Auftrag steht als Hinweis
  darunter, z. B. „⚠️ Licht prüfen überfällig – keinem Auftrag zugeordnet“.
- **Summen:**
  - Heute.
  - Woche: Montag bis Sonntag.
  - Monat und Jahr.
  - Ein Wochen-Eintrag zählt dabei vollständig zu seinem Datum.
- **Jahr:** Jahresziel mit Fortschritt und Jahresprognose (siehe
  „Prognosen und Jahresziel“) sowie „Kilometerstand für ein Datum …“.
- **Diese Woche:** die Einträge der laufenden Woche (Montag bis Sonntag), die
  neuesten zuerst. **Alle Einträge (N) ›** öffnet Fahrten → Einträge.
- **Datensicherung:** eine Zeile mit dem Datum der letzten Sicherung und
  „Jetzt sichern“ (siehe „Datensicherung“). Liegt die letzte Sicherung mehr als
  30 Tage zurück, steht zusätzlich oben der Hinweis „Datensicherung fällig“.
- **Liste aller Einträge** (Reiter Fahrten → Einträge): die neuesten zuerst,
  abgeschlossene Zeiträume zusammengefasst (siehe unten), darunter
  „+ Eintrag“. Antippen eines Eintrags öffnet die Detailansicht (seit 5i mit
  dem gespeicherten Wetter wie die Fahrt-Karte, siehe „Wetter“).
- **Markierungen in der Liste:**
  - Importierte Wochensummen tragen das Abzeichen **Woche**.
  - Einträge mit 0 km erscheinen grau als **keine Fahrt**.
  - Einträge vor dem Startdatum werden angezeigt, zählen aber nicht zum
    Kilometerstand.

### Zusammenfassung der Einträge

Gespeichert wird weiterhin jeder Eintrag einzeln, nur die Anzeige fasst
zusammen:

- **Woche** (Montag bis Sonntag): wird erst nach ihrem Ende, also ab Montag
  0:00 Uhr, zu einer Zeile zusammengefasst. Bis dahin erscheinen die
  einzelnen Einträge.
- **Monat:** wird zusammengefasst, wenn auch seine letzte Woche abgeschlossen
  ist. Beispiel: Oktober 2026 (letzte Woche 26.10.–01.11.) ab Montag,
  02.11.2026. Bis dahin erscheint er als Wochenzeilen.
- **Jahr:** ebenso, wenn seine letzte Woche abgeschlossen ist. Beispiel:
  2026 ab Montag, 04.01.2027. Bis dahin erscheint es als Monats- bzw.
  Wochenzeilen.
- **Summen nach Kalenderdatum:** Jeder Eintrag zählt zu Monat und Jahr seines
  Datums. Eine Woche über einen Monats- oder Jahreswechsel erscheint in
  beiden Monaten als **Teilwoche**, z. B. „KW 44 (Teil)“ mit 26.10.–31.10.
  im Oktober und 01.11.–01.11. im November. Die Kalenderwoche wird nach ISO
  8601 gezählt.
- **Antippen** einer Zeile (irgendwo in der Zeile) klappt die nächste Ebene
  auf: Jahr → Monate → Wochen → Einträge. Der Pfeil zeigt › (zugeklappt) bzw.
  ⌄ (aufgeklappt). Importierte Wochensummen erscheinen in ihrer Woche als ein
  Eintrag.

### Erst lesen, dann ändern

Antippen eines Eintrags, eines erledigten Auftrags oder eines Mangels
zeigt ihn zunächst nur an. Erst **Ändern** öffnet das Formular. **Löschen**
gibt es nur im Formular, immer mit Rückfrage. Das Erfassen über eine Vorlage
bleibt bei zwei Klicks (Vorlage antippen, Speichern).

### Rückgängig

Nach dem Löschen eines Eintrags, eines Auftrags, eines
Mangels oder einer Vorlage, nach „Keine Fahrt“, einer Rückmeldung zur Kleidung,
„Wetter nachtragen …“, dem Speichern eines geänderten erledigten Auftrags
(„Auftrag bearbeiten“), dem Entfernen einer Kleidungsstufe oder eines
Regenzusatzes, „Auf Standard zurücksetzen“ (Kleidung, Ampel-Grenzen) und dem
Hinzufügen oder Zurücknehmen eines zusätzlichen Fahrtags oder einem Wechsel im
Tagesplan erscheint unten eine Meldung mit **Rückgängig**, voreingestellt 12 Sekunden
lang. Seit 6a wählst du unter **Einstellungen → Bedienung** 5, 8, 12, 20 oder
30 Sekunden; das gilt ab der nächsten Meldung (andere Meldungen bleiben kurz). Damit kommt der alte Stand vollständig zurück, auch die
Verknüpfungen (z. B. die Mängel eines gelöschten Auftrags). Jede
weitere Änderung beendet das Angebot, damit sie nicht überschrieben wird.

### Vorlagen

Die Vorlagen sind ein Bereich in den **Einstellungen**. Dort kannst du sie
anlegen, bearbeiten, löschen, und mit ▲/▼ die Reihenfolge ändern. Auf der
Übersicht stehen sie weiterhin als Schaltflächen unter „Heute erfassen“.
Jeder Eintrag speichert seine Kilometer und den Namen der Vorlage selbst. Das
Ändern oder Löschen einer Vorlage verändert also keine bestehenden Einträge.

**Arbeitsweg:** Vorlagen für den Weg zur Arbeit bekommen das Häkchen
„Arbeitsweg“. Beim Erfassen übernimmt der Eintrag das Merkmal (wie die km).
Setzt oder entfernst du das Häkchen an einer Vorlage, fragt die App, ob die
bisherigen Einträge mit dieser Vorlage (gleicher Name) ebenfalls angepasst
werden sollen. Ohne deine Zustimmung bleiben sie unverändert.

**Zeiten für das Wetter** (seit 6b, nur mit „Arbeitsweg“):

- **Arbeit** ist die erste Vorlage mit Arbeitsweg. Ihre Zeiten sind die
  Fahrzeiten aus den Einstellungen; im Formular steht nur der Weg dorthin.
- Jede weitere Vorlage hat für Hin- und Rückfahrt getrennt **wie Arbeit**
  (Vorgabe; folgt späteren Änderungen der Fahrzeiten) oder **eigene Zeit** mit
  Abfahrt und Dauer (5 bis 240 Minuten). Die Fahrzeit reicht von der Abfahrt bis
  Abfahrt + Dauer, z. B. 17:30 und 60 Minuten → 17:30–18:30.
- Die Fahrt muss vor Mitternacht enden und die Hinfahrt vor dem Beginn der
  Rückfahrt; sonst lässt sich die Vorlage nicht speichern.
- Passt eine Vorlage erst durch eine spätere Änderung der Fahrzeiten nicht mehr
  (z. B. Hinfahrt „wie Arbeit“, Rückfahrt eigen), gelten für beide Fahrten die
  Zeiten von Arbeit, bis es wieder passt. Die eigenen Zeiten bleiben gespeichert;
  die Meldung beim Speichern der Fahrzeit, die Liste der Vorlagen und der
  Tagesplan weisen darauf hin (⚠️).
- Wird eine andere Vorlage zu „Arbeit“ (Reihenfolge, Löschen), gelten für sie die
  Fahrzeiten der Einstellungen; die App sagt es, wenn sie eigene Zeiten hatte.

Die Kilometer einer geplanten Vorlage ändern die Fahrgeschwindigkeit für „beim
Fahren“ nicht; sie kommt immer aus Arbeit bzw. dem eigenen Wert.

**Rückfahrt mit Unterbrechung** (seit 6c, nur mit „Arbeitsweg“, nicht bei
„Arbeit“): für Tage, an denen du von der Arbeit erst zu einem Termin und danach
nach Hause fährst.

- Bei „Rückfahrt“ gibt es neben „wie Arbeit“ und „eigene Zeit“ die Wahl **mit
  Unterbrechung**: Abfahrt und Dauer für Teil 1 und für Teil 2. Der **Aufenthalt**
  ergibt sich aus der Lücke und steht dazwischen, z. B. „Aufenthalt 16:40–17:30
  (50 Minuten)“.
- **Zwischenziel (freiwillig):** der Ort des Termins, mit dem Formular wie bei den
  anderen Orten. Ohne Ort gilt in beiden Teilen die normale Strecke.
- **Wegpunkte:** Mit Zwischenziel wählst du je Wegpunkt „vor dem Termin“, „nach
  dem Termin“ (Vorgabe) oder „nicht“. Darunter steht der Weg beider Teile. Die
  Wahl gehört fest zum Wegpunkt: Umsortieren, Ändern oder Löschen in den
  Einstellungen verschiebt sie nicht; ein neuer Wegpunkt liegt nach dem Termin.
- Die Hinfahrt muss vor Teil 1 enden, Teil 1 spätestens mit Beginn von Teil 2 und
  Teil 2 vor Mitternacht.
- Die Kilometer gelten weiter für den ganzen Tag.
- Wählst du später wieder „wie Arbeit“ oder „eigene Zeit“, entfernt das Speichern
  das Zwischenziel. Das Formular weist vorher darauf hin, die Meldung danach hat
  „Rückgängig“.

Das Formular ist seit 6c eine eigene Seite („‹ Vorlagen“ führt zurück).

### Tagesplan

Seit 6b steht im Reiter **Wetter** unter der Überschrift des Fahrtags
**„Geplant:“** mit einer Auswahl: alle Vorlagen mit Arbeitsweg und „Andere“.
Vorgabe ist Arbeit; dann ist alles wie bisher.

- **Für welchen Tag:** für den nächsten Fahrtag (auch einen zusätzlichen) und für
  heute, solange heute kein Eintrag vorhanden ist. Der Plan gilt nur für dieses
  Datum.
- **Wirkung:** Fahrt-Karten, Ampel, Kleidung, „einpacken“, Wind, Sonne, Zeitleiste
  und beste Abfahrt rechnen mit den Zeiten der Vorlage, ebenso das Ende des
  Fahrtags, „vorbei“, die 2-Stunden-Regel und der Hinweis „Fahrtag ohne
  Eintrag“. Beispiel: Rückfahrt 17:30–18:30 → heute bleibt bis 18:30 der nächste
  Fahrtag und „Heute“ bis 20:30 voreingestellt. „Vorläufig“ und „Auch heute
  fahren“ richten sich weiter nach den Einstellungen.
- **Andere:** Abfahrt und Dauer für Hin- und Rückfahrt stehen direkt darunter,
  zuerst wie Arbeit, ohne Kilometer. Gültige Werte gelten sofort; bei einem
  ungültigen steht der Grund am Feld und der letzte gültige gilt weiter.
- **Wechsel der Vorlage:** Meldung mit „Rückgängig“. Eine verschobene Abfahrt
  dieses Tages wird dabei zurückgesetzt; die Meldung sagt es.
- **Vorrang:** Abwesenheit und „Keine Fahrt“ gehen vor. Der Plan bleibt
  gespeichert und gilt wieder, wenn sie entfallen.
- **Hinweise:** Ist die geplante Vorlage gelöscht oder kein Arbeitsweg mehr, gilt
  wieder Arbeit. Passt eine verschobene Abfahrt nicht mehr (Mitternacht, Hin- und
  Rückfahrt überschneiden sich, Plan gilt nicht), gilt sie nicht. Beides bleibt
  gespeichert; der Grund steht unter der Auswahl, mit „zurücksetzen“.
- **Eintragen:** „+ Eintrag“ und „Nachtragen“ wählen die geplante Vorlage des
  Datums aus, bei „Andere“ keine Vorlage, aber „Arbeitsweg“, mit leeren
  Kilometern. Tippst du eine bestimmte Vorlage an, gilt diese; „Andere km“
  bleibt leer (nur bei Plan „Andere“ mit „Arbeitsweg“).
  - Trägst du eine andere Vorlage ein als geplant, gelten für das gespeicherte
    Wetter und die Karten von heute deren Zeiten; ohne Vorlage (oder wenn es sie
    nicht mehr gibt) die des Plans. Eine verschobene Abfahrt bleibt gültig.
    Passt sie nicht zur eingetragenen Vorlage, gelten deren Zeiten ohne sie; die
    Meldung beim Speichern sagt es.
  - Hat die Fahrt schon begonnen, bleiben Stufe und Empfehlung die des Plans,
    nach denen du dich angezogen hast; nur die Wetterwerte kommen aus der
    eingetragenen Zeit. Die Empfehlung des Plans berechnet die App dabei aus der
    zuletzt geladenen Vorhersage.
  - Bestehende Einträge und ihr Wetter ändern sich nie.
- Pläne stehen in der Sicherung; der Import ersetzt sie wie alles andere.
  Vergangene Pläne bleiben gespeichert.

### Rückfahrt mit Unterbrechung

Seit 6c. Ist eine Vorlage mit Unterbrechung geplant (siehe „Vorlagen“), zeigt der
Reiter **Wetter** Hinfahrt, „Rückfahrt Teil 1“, die Zeile „Aufenthalt
16:40–17:30“ und „Rückfahrt Teil 2“; mit Zwischenziel steht dabei, von wo nach wo.

- **Je Teil:** Ampel, Regen, Wind mit Pfeilen, Sonne, amtliche Warnungen und „beim
  Fahren“, für Zeit und Strecke dieses Teils. Eine Zeitleiste hat jeder Teil, die
  beste Abfahrt nur Teil 2, denn Teil 1 richtet sich nach dem Termin.
- **Gemeinsam:** eine Karte „Kleidung für die Rückfahrt“. Die Stufe richtet sich
  nach dem kälteren Teil, Regenzeug gibt es, sobald ein Teil es braucht; es steht
  dabei, welcher Teil maßgeblich ist, z. B. „Stufe nach Teil 2 · Regenzeug wegen
  Teil 2“. Auch „Für die Rückfahrt einpacken“ vergleicht damit. Die Karte bleibt
  im Aufenthalt und in Teil 2 sichtbar, wenn Teil 1 schon „vorbei“ ist.
- **Kachel in der Übersicht:** die schlechtere Ampel der noch offenen Teile.
- **Andere:** Der Haken „Rückfahrt mit Unterbrechung“ teilt die Rückfahrt in zwei
  Teile mit Abfahrt und Dauer, ohne Ort.
- **Abfahrt ändern** gibt es für jeden Teil getrennt; der andere bleibt, wie er ist.
  Eine Taste über der Grenze ist ausgegraut, mit Grund. Teil 2 lässt sich auch nach
  Beginn von Teil 1 noch ändern.
- **Ende des Fahrtags**, 2-Stunden-Regel, „Fahrtag ohne Eintrag“ und „Wie war die
  Kleidung?“ richten sich nach dem Ende von Teil 2.
- **Eintrag:** Er speichert Zeiten und Werte je Teil und die gemeinsame Empfehlung
  und Rückmeldung. Als begonnen gilt die Rückfahrt mit Teil 1: Ab dann bleiben
  Stufe und Empfehlung die des Plans, auch wenn du eine Vorlage mit statt ohne
  Unterbrechung einträgst (oder umgekehrt), und „Neu berechnen“ ändert nur die
  Wetterwerte des verschobenen Teils.
- **Auswertung und Statistik:** Die Rückfahrt zählt als **eine** Fahrt, mit der
  niedrigsten Temperatur, der Regensumme, der höchsten Regenwahrscheinlichkeit und
  Böe, dem Wind im Mittel nach Dauer und der schlechteren Ampel beider Teile.
  Windlage und Teilstrecken kommen vom kälteren Teil.
- **Zwischenziel noch nicht geladen** (gerade angelegt, ohne Netz): Die Karten
  sagen es, die Hinfahrt hat ihr Wetter. Eintragen geht trotzdem; das Wetter der
  Rückfahrt ergänzt ab dem nächsten Tag „Wetter nachtragen“.
- **Später geänderte Vorlage:** Gespeicherte Einträge bleiben, wie sie sind.
  Ortsnamen zeigt die Eintragsansicht nur, solange die Strecke noch passt, sonst
  Kurs und Länge. „Wetter nachtragen“ lässt eine Rückfahrt über ein inzwischen
  geändertes Zwischenziel unverändert und sagt es.

### Wetter

Der Reiter **Wetter** zeigt für deine Fahrten zur Arbeit, wie das Wetter wird,
was du anziehen sollst und ob amtliche Warnungen bestehen.

- **Orte** (Einstellungen → Orte und Strecke): Wohnort, Arbeitsort und optional ein
  weiterer Ort (z. B. Urlaub). Antippen öffnet das Formular, seit 5d als
  Unterseite („‹ Orte und Strecke“, mit „Abbrechen“ und „Speichern“):
  - **Ort oder PLZ:** Der Anfang des Namens genügt (Umlaute und Groß/klein sind
    egal, eine PLZ geht auch). Ab 3 Zeichen erscheinen beim Tippen Vorschläge
    (kurz nach der letzten Eingabe; eine ältere Suche wird abgebrochen), die
    Eingabetaste sucht sofort (ab 2 Zeichen). Treffer antippen übernimmt Name
    und Koordinaten. Findet die Suche nichts, versucht sie es mit der anderen
    Schreibweise der Umlaute (z. B. „ue“ statt „ü“) und nennt dann Tipps:
    kürzer eingeben, die PLZ versuchen, Koordinaten oder einen Link einfügen.
    Ohne Netz steht gleich ein Hinweis da.
  - **Koordinaten oder Kartenlink einfügen** (ins selbe Feld, ohne Netz):
    Dezimalgrad wie `51.5000, 9.9000`, `51,5000; 9,9000` oder `51,5000 / 9,9000`,
    das Format von Apple Karten (eine Stelle lange drücken, bei der Markierung
    die Koordinaten kopieren: `51.50000° N, 9.90000° E`, auch mit Komma, `S`,
    `W` und `O`), Grad/Minuten/Sekunden (`51° 30′ 0″ N, 9° 54′ 0″ E`) sowie
    Links von Apple Karten (`ll=`, `q=`, `coordinate=`), Google Maps (Markierung
    `!3d…!4d…`, sonst `@Breite,Länge`, `q=`, `query=`) und `geo:`. Kurzlinks
    (`maps.apple/p/…`, `maps.app.goo.gl/…`) lassen sich ohne Netz nicht lesen;
    dann hilft „Koordinaten kopieren“.
  - **Namensvorschlag:** Steht im Link ein Name, schlägt die App ihn vor; sonst
    (mit Netz) die Gemeinde des DWD an diesen Koordinaten, z. B. „Name
    übernehmen: Stadt Beispielbad“. Übernommen wird er erst beim Antippen; den
    Namen vergibst du selbst.
  - **Zuletzt gewählt:** Bei leerem Suchfeld stehen die letzten 5 gespeicherten
    Orte zum Antippen da („Liste leeren“ löscht sie). Sie bleiben nur auf dem
    Gerät und stehen nicht in der Sicherung.
  - **📍 Aktueller Standort:** übernimmt den Standort des iPhones (es fragt
    einmal nach der Erlaubnis), mit Namensvorschlag wie oben.
  - **Koordinaten direkt:** Breite und Länge in Grad eingeben, z. B. `51,1234`
    und `10,4567` (Komma oder Punkt, Süd und West mit Minus). Suche, Einfügen und
    Standort tragen ihre Koordinaten in dieselben Felder ein.
  - Die Koordinaten werden mit 4 Nachkommastellen gespeichert (ca. 10 m); an die
    Wetterdienste gehen sie auf 3 Nachkommastellen gerundet (ca. 100 m), siehe
    „Was geht beim Wetter ins Netz?“.
  - **🗺️ In Karten zeigen:** öffnet Apple Karten an dieser Stelle, mit dem Namen
    als Beschriftung der Markierung. Der Knopf nimmt die Werte aus den Feldern,
    so lässt sich z. B. ein Suchtreffer vor dem Speichern prüfen; ohne gültige
    Koordinaten ist er gesperrt. Es gibt keine eingebettete Karte; erst das
    Antippen schickt Koordinaten und Name an Apple.
  - **Weiterer Ort „aktiv“:** Dann zeigt der Reiter das Wetter dort für heute
    und morgen, ohne Hin- und Rückfahrt – seit 5e als weitere Auswahl im
    Umschalter (z. B. „Heute | Nächster | 📍 Ferienort“); voreingestellt bleibt
    der Fahrtag. Die Übersicht zeigt darunter eine Zeile zum Ort. Das Wetter dort
    wird mit dem der Strecke in einer Abfrage geladen. Ausschalten mit dem
    Schalter in den Einstellungen oder mit „Nicht mehr zeigen“ im Reiter.
- **Wegpunkte** (Einstellungen → Orte und Strecke, zwischen Wohn- und Arbeitsort): bis zu
  3 Punkte auf deinem Weg, in Fahrtrichtung der Hinfahrt. **+ Wegpunkt** öffnet
  dasselbe Formular wie bei den Orten (Suche, Einfügen, Standort oder Koordinaten mit 4
  Nachkommastellen, „In Karten zeigen“); ein neuer Wegpunkt kommt direkt vor den
  Arbeitsort, mit ▲/▼ änderst du die Reihenfolge, im Formular entfernst du ihn.
  - Aus Wohnort, Wegpunkten und Arbeitsort ergeben sich bis zu 4
    **Teilstrecken** (berechnet mit den genauen gespeicherten Koordinaten).
    Darunter stehen sie mit Länge (Luftlinie) und Richtung,
    z. B. „Musterdorf → Ecke · 14 km Luftlinie nach Ost“, je mit dem Haken
    **zählt für den Wind** (sofort gespeichert). Nimm z. B. eine Strecke durch
    ein Wohngebiet heraus.
  - Ein neuer Wegpunkt teilt die letzte Teilstrecke; beide Teile zählen wie
    bisher. Wird ein Wegpunkt entfernt, werden seine beiden Teilstrecken eine,
    die zählt, wenn eine der beiden zählte. Beim Verschieben bleiben die Haken
    an ihrer Stelle.
  - Wegpunkte zählen erst, wenn Wohn- und Arbeitsort festgelegt sind. Sie
    bleiben wie alle Orte nur auf dem Gerät (und in der Sicherung).
- **Fahrzeiten** (Einstellungen → Wetter), je Hin- und Rückfahrt:
  - **Zeitraum**, Standard 06:00–07:00 und 16:00–17:00: Dafür gelten Ampel,
    Kleidung und Wind.
  - **Übliche Abfahrt**: Schalter (Standard an) und darunter die Uhrzeit
    (Standard 06:00 bzw. 16:00, nur bei „an“ bedienbar), dazu die **Dauer** der
    Fahrt (Standard 60 Minuten): für das beste Abfahrtsfenster. Aus = keine
    übliche Abfahrt; die Uhrzeit bleibt für das nächste Einschalten. (Das
    Uhrzeitfeld lässt sich auf dem iPhone nicht leeren; ein „Zurücksetzen“ ändert
    die Uhrzeit nicht.)
- **Nächster Fahrtag** (seit 5e statt der Ansicht „Jetzt“): Übersicht und Reiter
  Wetter zeigen immer den nächsten Fahrtag (siehe „Fahrtage“): heute bis zum Ende
  der (ggf. verschobenen) Rückfahrt, danach den folgenden. Beispiel mit den
  Fahrtagen Mo, Di, Fr: Freitag bis 17:00 der Freitag, ab Freitag 17:00 schon
  der Montag.
  - **Überschrift:** „Heute, Mo 23.11.“, „Morgen, Mo 23.11.“ bzw. mit Vorlauf
    „Mo 23.11. · in 3 Tagen · vorläufig“.
  - **Vorläufig** bis zum Ende der Rückfahrt am Vortag (Einstellung, Standard
    17:00; wie bisher die Grenze, ab der es die Empfehlung gab), z. B.
    „Morgen, Mo 23.11. · vorläufig“ am Sonntag um 16:59, ab 17:00 ohne Zusatz.
    Darunter: „Vorläufige Empfehlung: Die Vorhersage für mehrere Tage im Voraus
    ist unsicherer. Endgültig ab So 22.11., 17:00.“ Die Karten sind trotzdem
    vollständig (Ampel mit Begründung, Werte, Kleidung, Wind mit Pfeilen, Sonne,
    Abfahrtsfenster, Warnungen).
  - **Keine Fahrt:** Ein Tag mit einem Eintrag „Keine Fahrt“ (0 km) zählt nicht
    als Fahrtag; trägst du heute „Keine Fahrt“ ein, zeigt die App gleich den
    folgenden.
  - **Außerhalb der Vorhersage:** Die Vorhersage reicht 8 Tage (heute bis heute
    + 7). Liegt der nächste Fahrtag später (z. B. weil der nächste als „Keine
    Fahrt“ eingetragen ist), steht dort „Die Vorhersage für Di 10.11. gibt es ab
    Di 03.11.“ Mit wöchentlichen Fahrtagen kommt das sonst nicht vor; deckt der
    Zwischenspeicher (ohne Netz) den Tag nicht ab, steht in den Karten „Für diese
    Zeit liegt noch keine Vorhersage vor.“
  - **Ohne Fahrtage:** „Keine Fahrtage eingestellt“ mit **Fahrtage festlegen ›**
    (Einstellungen → Fahrtage); ein zusätzlicher Fahrtag gilt trotzdem.
  - Eine vorbeigegangene Fahrt steht eingeklappt als **„Hinfahrt 06:00–07:00 ·
    vorbei ›“**; ein Tipp klappt die vollständige Karte auf (oben „vorbei ⌄“
    klappt sie wieder ein). Das merkt sich die App nur bis zum nächsten Start.
- **Zusätzlicher Fahrtag** (seit 6a, N7): Unter den Fahrt-Karten machst du einen
  einzelnen Tag, der kein Fahrtag ist, einmalig zum Fahrtag. Es gelten deine
  normalen Fahrzeiten, bis du etwas anderes planst (siehe „Tagesplan“).
  - **Auch heute fahren:** wenn heute kein Fahrtag ist, bis zum geplanten Ende
    der Rückfahrt. Der Reiter zeigt danach sofort den heutigen Tag; eine schon
    vergangene Hinfahrt ist eingeklappt („vorbei ›“).
  - **Auch am Mi 23.12. fahren:** ab morgen der nächste Tag, der noch kein
    Fahrtag ist. Nach dem Tippen rückt das Angebot weiter, mehrere zusätzliche
    Tage sind möglich. Ein anderes Datum lässt sich nicht wählen.
  - Tage mit Abwesenheit oder einem Eintrag (auch „Keine Fahrt“) werden nicht
    angeboten. Die Angebote gibt es auch ohne eingestellte Fahrtage, ohne
    Fahrtag in Sicht und wenn der nächste außerhalb der Vorhersage liegt, aber
    nicht beim weiteren Ort.
  - Der Tag ist dann ein vollwertiger Fahrtag: nächster Fahrtag, Kachel,
    Wetter, Kleidung, Rückmeldung, „Abfahrt heute ändern …“ und Hinweis
    „Fahrtag ohne Eintrag“. In der Überschrift steht „· zusätzlich“, z. B.
    „Morgen, Mi 23.12. · zusätzlich“. Zur Serie siehe „Statistik“.
  - **Zurücknehmen:** Heutige und kommende stehen unter den Karten, z. B.
    „Zusätzlicher Fahrtag: Mi 23.12. · zurücknehmen“ (mit „Rückgängig“), auch
    wenn vorher noch ein anderer Fahrtag kommt. Ist für heute eine Fahrt
    eingetragen, entfällt die Zeile; vergangene Tage lassen sich nicht
    zurücknehmen.
  - **Vorrang:** Abwesenheit und „Keine Fahrt“ gehen vor. Der Tag bleibt dann mit
    dem Grund in der Liste, z. B. „Mi 23.12. (Urlaub) · zurücknehmen“, und gilt
    wieder, wenn du die Abwesenheit löschst.
  - Wird der Wochentag später selbst Fahrtag, zählt der Tag einmal, als normaler
    Fahrtag (ohne „zusätzlich“ und ohne „zurücknehmen“).
- **Umschalter „Heute | Nächster“** (seit 5e, oben im Reiter Wetter): An einem
  Fahrtag nach dem Ende der Rückfahrt z. B. „Heute · Sa 21.11. | Nächster · Mo
  23.11.“, mit aktivem weiterem Ort dazu „📍 Ferienort“ (sonst erscheint er
  nicht). Vor dem Ende der Fahrt gibt es „Heute“ nur als nächsten Fahrtag (bei
  aktivem weiterem Ort „Heute · Mo 23.11. | 📍 Ferienort“).
  - **Voreinstellung** „Heute“ bis 2 Stunden nach dem Ende der Rückfahrt,
    danach „Nächster“. „Heute“ bleibt per Tipp bis 24:00 erreichbar, mit
    vollständiger Karte (die Fahrten eingeklappt, die Warnungen, die noch
    gelten).
  - Ein Tipp gilt, bis sich die Voreinstellung ändert (2 Stunden nach der
    Rückfahrt, um 00:00) oder die App neu startet.
  - Die Übersicht wechselt direkt nach dem Ende der Fahrt zum nächsten Fahrtag.
- **Abfahrt heute ändern …** (seit 5i, B21; 5e–5h „Heute später los …“): Knopf
  in den Karten von Hin- und Rückfahrt von heute, solange die Fahrt nicht vorbei
  ist, und in der aufgeklappten Karte auch danach (zum Nachpflegen, wenn du
  früher oder später gefahren bist). Seit 6b gibt es ihn auch in den Karten des
  nächsten Fahrtags, z. B. **„Abfahrt am Mo 28.12. ändern …“**, mit demselben
  Fenster, denselben Tasten und Grenzen. „Wie geplant“ meint die Zeit der
  geplanten Vorlage (siehe „Tagesplan“).
  - Es öffnet sich ein Fenster von unten, „Rückfahrt: Abfahrt heute“. Oben
    steht groß die gewählte Abfahrt und darunter die Abweichung vom Plan, z. B.
    **17:15** und „+1 h 15 min“, „−30 min“ oder „wie geplant“. VoiceOver sagt
    jede Änderung an („Abfahrt 17:15, 1 Stunde 15 Minuten später als geplant.
    Ampel grün.“).
  - Darunter vier Tasten **−1 h, −15 min, +15 min, +1 h**. Jeder Druck
    verschiebt die gewählte Abfahrt um diesen Betrag; die Schritte addieren
    sich (+1 h, +15 min → 17:15; dann −15 min → 17:00). Eine freie Zeiteingabe
    gibt es nicht mehr. **Wie geplant (16:00)** setzt die Auswahl im Fenster auf
    die geplante Abfahrt zurück (übliche Abfahrt, ohne sie der Beginn des
    Zeitraums); ausgegraut, solange die Auswahl dem Plan entspricht.
  - Darunter die **Vorschau** von Zeitfenster und Ampel; sie folgt jedem Tipp.
  - Die Dauer bleibt: Der Zeitraum verschiebt sich um denselben Betrag
    (16:00–17:00, Abfahrt 18:30 statt 16:00 → 18:30–19:30).
  - **Grenzen:** Die Fahrt beginnt frühestens um 00:00 und endet spätestens um
    23:59 (bei 16:00–17:00 ist 22:45 die späteste Abfahrt mit den Tasten), und
    die Hinfahrt endet vor dem Beginn der (ggf. verschobenen) Rückfahrt. Eine
    Taste, deren Druck über eine Grenze führen würde, ist ausgegraut; der Grund
    steht darunter (z. B. „Früher geht nicht: Die Rückfahrt kann erst nach dem
    Ende der Hinfahrt (07:00) beginnen.“) und wird von VoiceOver zur Taste
    vorgelesen. Ebenso „Wie geplant“, wenn die andere Fahrt so verschoben ist,
    dass der Plan nicht mehr passt. Eine Abfahrt in der Vergangenheit ist
    erlaubt (Nachpflegen nach der Fahrt).
  - **Übernehmen:** Meldung z. B. „Rückfahrt heute ab 17:15 statt 16:00“ (früher
    ebenso: „… ab 15:30 statt 16:00“). Ampel, Kleidung, Wind, Sonne und
    Abfahrtsfenster rechnen für das neue Zeitfenster. In der Karte steht unter
    dem Titel **„⏰ Abfahrt heute 17:15 statt 16:00 · zurücksetzen“**. Zurück
    zur Planung geht es über „zurücksetzen“ oder im Fenster mit „Wie geplant“
    und „Übernehmen“. **Abbrechen** lässt alles, wie es war.
  - Das verschobene Ende gilt überall, wo das Ende der Fahrt zählt: Übersicht,
    nächster Fahrtag, Umschalter, 2-Stunden-Regel, „Wie war die Kleidung?“ und
    der Hinweis auf einen fehlenden Eintrag.
  - Gilt nur für diesen Tag; die Einstellungen bleiben. Gespeichert wird die
    Verschiebung seit 6b im Tagesplan des Datums (vorher nur auf dem Gerät), sie
    steht also in der Sicherung. In der Karte eines anderen Tages heißt es
    „⏰ Abfahrt 17:45 statt 17:30 · zurücksetzen“, in der Zeitleiste
    „geändert 17:45–18:45“.
  - Beim Speichern des Eintrags wird das Wetter für das tatsächliche Zeitfenster
    gespeichert, mit der tatsächlichen und der geplanten Abfahrt. Ist der
    Eintrag schon gespeichert, fragt die App nach dem Übernehmen (und nach
    „zurücksetzen“), ob das gespeicherte Wetter dieser Fahrt für die neue Zeit
    neu berechnet werden soll (seit 5i, B22, je Fahrt):
    - **Vor der Fahrt** (der Beginn des neuen Zeitfensters liegt noch in der
      Zukunft): „… Die Kleidungsempfehlung wird für die neue Zeit neu
      berechnet. Deine Rückmeldung bleibt.“ – alles wird neu berechnet, auch
      Stufe und Empfehlung.
    - **Nachpflegen** (die Fahrt hat schon begonnen): „… Deine
      Kleidungsempfehlung und Rückmeldung bleiben.“ – neu sind nur die
      Wetterwerte (Temperatur, im Stehen, Regen, Wind, Böen, Ampel, beim
      Fahren, Luftfeuchte, Windrichtung, Windanteil, Teilstrecken,
      Geschwindigkeit) und das Zeitfenster mit Abfahrt. Stufe, Empfehlung,
      Regenkleidung, Grundlage, Zeitpunkt der Empfehlung und Rückmeldung
      bleiben, so steht die Rückmeldung weiter bei der Stufe, nach der du
      angezogen warst, und die Zählung je Stufe ändert sich nicht.
    - Danach gibt es „Rückgängig“; es nimmt die Änderung am Eintrag vollständig
      zurück, die verschobene Abfahrt bleibt. Ohne Zustimmung bleibt der
      Eintrag, wie er ist. Frühere Einträge lassen sich so nicht ändern.
- **Gespeichertes Wetter dieser Fahrt ›** (seit 5e): steht in den Karten von
  heute, sobald der Eintrag von heute mit Wetter gespeichert ist, und öffnet ihn
  mit seinem Wetter.
- **Je Fahrt:** Ampel mit kurzer Begründung, die Werte (niedrigste Temperatur
  und gefühlte Temperatur, Regenwahrscheinlichkeit und Niederschlag),
  Sonnenauf- bzw. -untergang, Kleidung, Wind mit Böen und, wenn nötig, das
  beste Abfahrtsfenster.
- **Ampel:** Geprüft wird die Fahrzeit an Wohnort, Wegpunkten und Arbeitsort;
  es zählt der ungünstigste Wert. Die Grenzen (Standardwerte in der Tabelle) lassen sich
  unter **Einstellungen → Wetter → Ampel-Grenzen** ändern (eine Unterseite; jedes
  Feld wird beim Verlassen gespeichert und mit den anderen geprüft, z. B. Gelb
  unter Rot – ein ungültiger Wert wird abgelehnt und das Feld zeigt wieder den
  gespeicherten).

  | Farbe | Wann |
  |---|---|
  | rot | amtliche Warnung vor Gewitter oder Glätte (jede Stufe) oder eine andere Warnung ab Stufe 2 · Gewitter vorhergesagt (Wettercode 95–99) · Glätte (siehe unten) · Böen ab 60 km/h · Niederschlag ab 5 mm/h |
  | gelb | amtliche Warnung der Stufe 1 · Regenwahrscheinlichkeit ab 50 % · Niederschlag ab 0,5 mm/h · Böen ab 40 km/h · Temperatur unter 0 °C |
  | grün | sonst |

  - Die Begründung nennt höchstens drei Gründe mit Uhrzeit, rote zuerst, z. B.
    „gelb: 70 % Regen ab 16:30, Böen 45 km/h“. Amtliche Warnungen stehen vor
    den Gründen aus der Vorhersage.
  - Bei Grün steht nur „trocken“ bzw. „kaum Regen“. Böen erscheinen in der
    Ampelzeile nur, wenn sie die Ampel gelb oder rot machen; sonst stehen sie
    nur in der Zeile zum Wind.
  - Niederschlag in mm/h ist die Menge einer Viertelstunde mal 4.
  - Eine Wahrscheinlichkeit für Gewitter liefert das Vorhersagemodell nicht;
    „hohe Wahrscheinlichkeit“ heißt hier: Das Modell sagt Gewitter vorher.
  - Hitze- und UV-Warnungen erscheinen nur in der Liste der Warnungen („nur
    zur Info“), nicht in der Ampel.
- **Glätte aus der Vorhersage:** gefrierender Regen oder Sprühregen
  (Wettercode 56, 57, 66, 67), oder kalt und nass: Luft höchstens 1 °C oder
  Boden höchstens 0 °C, dazu Niederschlag während der Fahrt oder in den 6
  Stunden davor („nasse Straße“).
- **Kleidung** nach dem kältesten Wert der Fahrt, je Körperbereich. Seit 5d
  gilt die gefühlte Temperatur **beim Fahren** (siehe unten); auf der Seite
  Kleidung lässt sich stattdessen die gefühlte Temperatur **im Stehen** wählen
  (Open-Meteo, für einen stehenden Menschen). Im Reiter steht die Kleidung Zeile
  für Zeile (Kopf, Hals, Hände, Oberkörper, Beine, Füße); leere Bereiche (nichts
  anzuziehen) entfallen dort, damit die Karte kompakt bleibt. Darüber stehen
  beide Werte, fett der für die Stufe, z. B. „im Stehen 2 °C · **beim Fahren
  −1 °C** (Gegenwind)“. Die Wertezeile darüber nennt deshalb seit 5f nur die
  Temperatur, z. B. „−2 °C · Regen 0 %, 0 mm“ (vorher stand die gefühlte
  Temperatur doppelt da); beim weiteren Ort (ohne Kleidung) bleibt „(im Stehen
  … bis …)“.
- **„im Stehen“ statt „gefühlt“** (seit 5g, B19): Die gefühlte Temperatur von
  Open-Meteo (nach Steadman) weicht vom „gefühlt“ anderer Apps (z. B. Apple
  Wetter, Wetterseiten; meist eher ein Windchill) oft um 2–3 °C ab und wurde
  deshalb verwechselt. Die App nennt sie überall „im Stehen“ – neben „beim
  Fahren“, in der Wertezeile, bei den Tageswerten des weiteren Orts, im
  Umschalter, im Stufenformular („Ab „im Stehen“ (°C)“ bzw. „Ab „beim Fahren“
  (°C)“) und im Änderungsprotokoll (auch für ältere Einträge). Die Werte und
  die Felder in den Daten (`gefuehlt`, `grundlage: "gefuehlt"`) bleiben gleich.
  Standardstufen (– = nichts):

  | Temperatur (beim Fahren bzw. im Stehen) | Kopf | Hals | Hände | Oberkörper | Beine | Füße |
  |---|---|---|---|---|---|---|
  | ab 20 °C | – | – | – | T-Shirt | kurze Hose | Sneakersocken |
  | 15–20 °C | – | – | – | T-Shirt, leichter Pullover | Hose | Sneakersocken |
  | 11–15 °C | – | – | – | T-Shirt, warmer Pullover | Hose | Socken |
  | 7–11 °C | leichte Mütze | – | Unterziehhandschuhe (bei Regen: Übergangshandschuhe) | 2 T-Shirts, warmer Pullover | Hose | Socken |
  | 3–7 °C | mittlere Mütze | Schal | Übergangshandschuhe | T-Shirt, leichter Pullover, warmer Pullover | Hose | Socken |
  | −1–3 °C | warme Mütze | Schal | Unterziehhandschuhe, Übergangshandschuhe | T-Shirt, leichter Pullover, Regenjacke als Windschutz | Hose | Socken |
  | −6–−1 °C | warme Mütze, leichte Mütze | Schal, Tuch | Winterhandschuhe | 2 T-Shirts, warmer Pullover, Regenjacke als Windschutz | Hose, Regenhose als Windschutz | Socken, Gamaschen |
  | unter −6 °C | warme Mütze, mittlere Mütze | Schal, Tuch | Unterziehhandschuhe, Winterhandschuhe | 2 T-Shirts, leichter Pullover, warmer Pullover, Regenjacke als Windschutz | lange Unterhose, Hose, Regenhose als Windschutz | 2 Paar Socken, Gamaschen |

  - Ein Grenzwert gehört zum Bereich darüber: genau 20 °C ergibt die Stufe
    „ab 20 °C“, 19,9 °C die nächste Stufe.
  - **Regenzusatz** (Standard): ab 40 % Regenwahrscheinlichkeit Regenjacke
    (Oberkörper); ab 60 % zusätzlich Regenhose (Beine) und Gamaschen (Füße).
  - **Zwiebelprinzip bei Regen**, je Bereich:
    - Kopf und Hals: immer wie in der Stufe.
    - Hände: wie in der Stufe (Übergangs- und Winterhandschuhe sind
      regenfest). Hat die Stufe **Hände bei Regen** (Standard: ab 7 °C
      Übergangshandschuhe), gilt das, sobald ein Regenzusatz greift.
    - Oberkörper, Beine, Füße: Kommt Regenzeug dazu, das noch nicht in der
      Stufe steht, wird es angehängt. Besteht der Bereich der Stufe aus
      mehreren Teilen (durch Komma getrennt), gilt darunter die Kleidung der
      nächstwärmeren Stufe (eine Schicht weniger); bei einem Teil (z. B.
      „Hose“, „Socken“) bleibt er. Steht das Regenzeug schon in der Stufe
      (z. B. „Regenjacke als Windschutz“), bleibt der Bereich unverändert. In
      der wärmsten Stufe kommt nur das Regenzeug dazu.
    - Regenzeug für Kopf, Hals oder Hände (falls du welches einträgst) wird nur
      angehängt.
    - Beispiele: 8 °C, 45 %: Hände Übergangshandschuhe, Oberkörper „T-Shirt,
      warmer Pullover, Regenjacke“. 8 °C, 70 %: dazu Beine „Hose, Regenhose“,
      Füße „Socken, Gamaschen“. 16 °C, 70 %: Oberkörper „T-Shirt, Regenjacke“,
      Beine „Hose, Regenhose“, Füße „Sneakersocken, Gamaschen“. 0 °C, 70 %:
      Oberkörper unverändert, Beine „Hose, Regenhose“, Füße „Socken,
      Gamaschen“.
    - Im Reiter sind die wegen Regen angepassten Bereiche mit ☔ markiert.
  - Braucht die Rückfahrt andere Kleidung, steht ein Hinweis darunter, z. B.
    „Für die Rückfahrt einpacken: Regenhose, Gamaschen; nicht mehr nötig:
    Schal.“
- **Gefühlt beim Fahren** (seit 5d): Open-Meteo liefert die gefühlte
  Temperatur für einen stehenden Menschen („im Stehen“); Fahrtwind und
  Windrichtung fehlen darin. Die App rechnet deshalb mit derselben Formel wie Open-Meteo (nach
  Steadman 1994, mit Luftfeuchte und Sonne), setzt aber statt des Winds den
  Luftstrom am Körper ein:
  - Formel (Open-Meteo, `Meteorology.swift`): Dampfdruck
    e = RH/100 · 6,105 · exp(17,27·T/(237,7 + T)) hPa, aufgenommene Strahlung
    Q = max(0; 0,1 · (Globalstrahlung − 550)), gefühlte Temperatur
    T + 0,348·e − 0,70·w + 0,70·Q/(w + 10) − 4,25 (w in m/s). Open-Meteo setzt
    für w den 10-m-Wind mal 0,75 ein (Umrechnung auf 2 m nach FAO-56).
  - **Luftstrom am Körper:** Betrag der Relativgeschwindigkeit aus Fahrt und
    Wind, L = √(u² + v² + 2·u·v·cos φ) mit der Fahrgeschwindigkeit v, dem Wind
    auf Körperhöhe u und dem Winkel φ zwischen der Richtung, aus der der Wind
    kommt, und der Fahrtrichtung der Teilstrecke: Gegenwind u + v, Rückenwind
    |u − v|, Seitenwind √(u² + v²) – auch Seitenwind kühlt.
  - **Wind auf Körperhöhe (1,5 m):** 0,67 × Wind in 10 m Höhe
    (logarithmisches Windprofil ln(1,5/z₀)/ln(10/z₀) mit der Rauigkeit
    z₀ = 0,03 m für offenes Gelände; in Siedlungen wäre es weniger – nimm solche
    Teilstrecken unter „Orte und Strecke“ aus dem Wind heraus).
  - **Fahrgeschwindigkeit:** je Richtung die halbe Strecke der ersten Vorlage
    mit Arbeitsweg in der Dauer der Hin- bzw. Rückfahrt (z. B. 34 km in je
    60 min → 17 km/h; begrenzt auf 5–40 km/h), ohne solche Vorlage 15 km/h.
    Auf der Seite Kleidung lässt sich eine eigene Geschwindigkeit eintragen
    (die Dauer enthält Ampelstopps, der Fahrtwind wirkt nur in Bewegung).
  - **Je Fahrt:** je 15-Minuten-Schritt je Teilstrecke die Werte ihrer beiden
    Enden (Temperatur, Luftfeuchte, Sonne, Wind gemittelt); Teilstrecken, die
    nicht für den Wind zählen, nur mit Fahrtwind. Der Wert eines Schritts ist
    das nach der Länge (Luftlinie) gewichtete Mittel; für die Stufe gilt der
    kälteste Schritt der Fahrt.
  - Die **Windlage** in Klammern stammt aus diesem Schritt: Gegenwind (bis
    67,5° von vorn), Seitenwind, Rückenwind (ab 112,5°), „wechselnd“ (keine
    Lage über die Hälfte der Länge) oder „kaum Wind“ (unter 10 km/h).
  - **Ohne Fahrtrichtung** (nur ein Ort, z. B. ohne Arbeitsort): das Mittel über
    alle Richtungen für die Stufe, dazu die Spanne, z. B. „beim Fahren ca. −1 °C
    (−2 °C bei Gegen-, 2 °C bei Rückenwind)“. Der weitere Ort zeigt keine
    Kleidung.
  - Beispiel: 5 °C, 80 % Luftfeuchte, 15 km/h Wind, 17 km/h, keine Sonne:
    im Stehen (Open-Meteo) 1 °C, beim Fahren −2,1 °C bei Gegenwind, −0,7 °C bei
    Seitenwind, 1,8 °C bei Rückenwind.
  - „Beim Fahren“ liegt meist 1–3 °C unter „im Stehen“; bei gleichen Grenzen
    fällt die Empfehlung oft eine Stufe wärmer aus. Fehlt die Luftfeuchte (z. B.
    im Wetter-Zwischenspeicher von vor 5d), gilt „im Stehen“, bis das Wetter neu
    geladen ist.
- **Kleidung anpassen** (Einstellungen → Wetter → Kleidung, eine Unterseite mit
  „‹ Einstellungen“): Oben gegebenenfalls die Hinweise aus den Rückmeldungen
  (siehe unten), dann der Umschalter **Stufe wählen nach: beim Fahren
  (Standard) / im Stehen** (bis 5f „gefühlt beim Fahren / gefühlt (Open-Meteo)“)
  mit kurzer Erklärung (dieselbe Formel wie Open-Meteo, einmal ohne, einmal mit
  Fahrtwind; andere Wetter-Apps rechnen oft anders; seit 5h dazu „Umschalten
  setzt die Zählung nicht zurück.“), das Feld **Eigene
  Fahrgeschwindigkeit** (leer = automatisch, mit Angabe, woher der Wert kommt),
  der Schalter **Rückmeldung zur Kleidung**, die Stufen von warm nach kalt mit
  ihrer Kleidung und den Rückmeldungen, der Regenzusatz und die Zeile
  **Änderungen**. Bereiche stehen mit „bis“, z. B. „−6 bis −1 °C“ (seit 5c statt
  „−6––1 °C“).
  - **Änderungen** (Unterseite „Änderungen der Kleidung“, neueste zuerst): Die
    App protokolliert jede Änderung an einer Stufe (Speichern, neue Stufe,
    entfernen, „Auf Standard zurücksetzen“), am Regenzusatz und am Umschalter
    mit Datum, Uhrzeit und den Unterschieden, z. B. „Hände:
    Übergangshandschuhe → Winterhandschuhe“. „Rückgängig“ nimmt den Eintrag mit
    zurück. Das Protokoll gehört zu deinen Daten und steht in der Sicherung.
  - **Plausibilität (nur im Testmodus):** Ruft man die App mit `?test` auf
    (`…/rad-km/index.html?test`, eigener Speicherplatz, das Wetter lädt dort nur
    mit „Aktualisieren“ im Reiter Wetter), zeigt die Seite Kleidung die größte
    Abweichung der eigenen Rechnung (mit dem Wind, wie Open-Meteo ihn einsetzt)
    von Open-Meteos gefühlter Temperatur über alle Orte und 15-Minuten-Schritte
    der geladenen Vorhersage, mit der Toleranz 0,3 °C.
  - Antippen einer Stufe öffnet ihr Formular als eigene Unterseite (z. B.
    „Stufe 7 bis 11 °C“, zurück mit „‹ Kleidung“): Grenze („ab … °C“; die letzte
    Stufe gilt darunter), die sechs Bereiche (leer = nichts; mehrere Teile mit
    Komma) und optional **Hände bei Regen**. **Speichern** übernimmt sie sofort
    und führt zurück zur Liste. Die Stufen werden nach ihrer Grenze sortiert;
    eine Grenze darf es nur einmal geben, mindestens ein Bereich muss
    ausgefüllt sein.
  - **+ Stufe** legt eine neue Stufe an (vorgeschlagen 3 °C unter der
    kältesten Grenze), **Stufe entfernen** im Formular entfernt sie (mit
    Rückfrage und „Rückgängig“; mindestens zwei bleiben). Wird die letzte
    entfernt, gilt die Stufe davor darunter.
  - Der Regenzusatz ebenso (eigene Unterseite): Schwelle in % und das Regenzeug
    je Bereich; eine Schwelle gibt es nur einmal.
  - Seit 5c sind Kleidung, Stufe, Regenzusatz und Ampel-Grenzen Unterseiten
    statt Fenster: Lange Listen in einem Fenster blieben auf dem iPhone beim
    Scrollen hängen. Eine Unterseite mit Formular wird beim Zurückkehren in die
    App nicht neu gezeichnet; deine Eingaben bleiben stehen.
  - **Auf Standard zurücksetzen** stellt Stufen und Regenzusatz aus der Tabelle
    oben wieder her (mit Rückfrage und „Rückgängig“); der Schalter und deine
    Rückmeldungen bleiben.
- **Rückmeldung nach der Fahrt:** „Wie war die Kleidung?“ – im Reiter Wetter
  für die vorbeigegangenen Fahrten von heute und den zwei Tagen davor
  (höchstens zwei ohne Angabe auf einmal) und in der Detailansicht jedes
  Eintrags mit gespeichertem Wetter. Sie bezieht sich auf die tatsächlich
  empfohlene Kleidung (mit Zwiebelprinzip). Vorbei ist eine Fahrt am Ende ihres
  gespeicherten Zeitfensters (nach „Abfahrt heute ändern …“ also ggf. später).
  - **Je Körperbereich** (seit 5g, B18; vorher drei Knöpfe zu warm / passte /
    zu kalt und danach „Wo?“): oben **✓ Alles passte**, darunter sechs Felder
    **Kopf · Hals · Hände · Oberkörper · Beine · Füße** (Reihenfolge wie in den
    Stufen, 3×2). Jeder Tipp wechselt: grau (keine Angabe, „–“) → grün **✓
    passte** → blau **❄︎ zu kalt** → orange **☀︎ zu warm** → grau. Nach „Alles
    passte“ führt also 1 Tipp zu „zu kalt“, 2 Tipps zu „zu warm“, 3 Tipps zurück
    auf grau. Grau zählt als keine Angabe, nicht als „passte“. Der Zustand steht
    als Symbol und Text im Feld, die Farbe kommt dazu; darunter die Zeile
    „Tippen wechselt: ✓ passte · ❄︎ zu kalt · ☀︎ zu warm · grau = keine
    Angabe“.
  - **Gesamturteil** aus den Feldern: nur blau → „zu kalt“, nur orange → „zu
    warm“, blau und orange → **„gemischt“**, sonst (mindestens ein grün) →
    „passte“, alles grau → keine Rückmeldung. Darunter z. B. „Gesamt: gemischt –
    Füße zu kalt · Oberkörper zu warm“.
  - **„Alles passte“** speichert sofort, mit Meldung, „Rückgängig“ und dem
    Stand der Stufe (z. B. „Rückmeldung „passte“ (alle Bereiche) gespeichert ·
    Stufe 7 bis 11 °C seit 5d: 3× passte“). Die Felder speichern **still**
    (ohne Meldung; die Seite wird dabei nicht neu gezeichnet, Fokus und
    Scrollstand bleiben).
  - Im Reiter Wetter bleibt eine Fahrt nach der ersten Angabe in der Karte
    stehen, bis du **Fertig** tippst oder den Reiter wechselst – so geht „Alles
    passte, dann 1 Tipp auf Füße = zu kalt“ direkt in der Karte. „Fertig“ zeigt
    kurz den Stand der Stufe (ohne „Rückgängig“).
  - **Kommentar** (optional, einzeilig, höchstens 200 Zeichen, z. B.
    „Unterziehhandschuhe unterwegs angezogen“): seit 5g immer sichtbar, bei
    jedem Urteil, still gespeichert (schon beim Tippen).
  - In der Detailansicht des Eintrags stehen Felder, Gesamtzeile und Kommentar
    bei der jeweiligen Fahrt (Hin und Rück getrennt) und lassen sich jederzeit
    ändern (ohne „Fertig“).
  - Rückmeldungen von vor 5g ohne Bereiche zeigen graue Felder und z. B.
    „Gesamt: zu kalt (ohne Bereiche)“; ein Tipp setzt das Urteil aus den
    Feldern.
  - **VoiceOver:** jedes Feld ist ein Schalter mit Zustand, z. B. „Füße: zu
    kalt“, in der Gruppe „Kleidung bei der Hinfahrt je Körperbereich“, mit der
    Erklärzeile als Beschreibung; nach einem Tipp sagt die App den neuen
    Zustand an. Das Kommentarfeld hat eine Beschriftung.
  - Die Rückmeldung **verschiebt keine Grenzen**; die App ändert nie selbst
    etwas an den Stufen.
  - **Auswertung** je Stufe ab ihrer **letzten Änderung** (seit 5d), z. B.
    „Rückmeldungen seit deiner Änderung am 08.11.: 3× zu kalt, 1× passte (bei
    Regen: 1× zu kalt)“, ohne Änderung „seit 5d“. Seit 5f gilt das auch für
    Stufen ganz ohne Rückmeldung: „seit deiner Änderung am 21.11.: noch keine“
    (vorher stand dort immer „seit 5d: noch keine“). Gezählt werden Fahrten nach
    der Änderung, deren Empfehlung nach der Änderung und nach der aktuellen
    Grundlage (Umschalter) berechnet wurde. Als Änderung einer Stufe zählt auch
    eine Grenze einer anderen Stufe, die ihren Bereich verschiebt (z. B. wird
    „3 bis 7 °C“ zu „3 bis 8 °C“); der Regenzusatz nicht. Die Meldung nach
    „Alles passte“ bzw. „Fertig“ nennt den neuen Stand.
  - **Umschalter und Zählung** (seit 5h, B20): Der Umschalter setzt die Zählung
    nicht zurück; gezählt werden die Fahrten, deren Stufe nach der aktuellen
    Einstellung gewählt wurde. „seit deiner Änderung am …“ nennt deshalb immer
    das Datum der letzten Änderung der Stufe (ohne Änderung „seit 5d“), auch in
    den Hinweisen und in der Meldung nach einer Rückmeldung. Wer für einige
    Tage auf „im Stehen“ und dann zurück auf „beim Fahren“ stellt, sieht die
    früheren Fahrten mit „beim Fahren“ wieder in der Zählung, sofern die Stufe
    seitdem nicht geändert wurde; Fahrten mit „im Stehen“ zählen nur, solange
    „im Stehen“ eingestellt ist. Unter „Änderungen“ steht der Umschalter
    weiterhin. Bis 5g begann nach jedem Umschalten die Zählung aller Stufen neu,
    auch nach Umschalten und sofortigem Zurückstellen; das gilt ab 5h auch
    rückwirkend nicht mehr (ohne Umwandlung der Daten). Seit 5g kommt **„gemischt“** dazu, z. B. „2× zu kalt, 1×
    passte, 1× gemischt“.
  - **Wo** (seit 5f, seit 5g mit „passte“): Unter der Zählung steht je Stufe
    eine Zeile nach Körperbereichen, z. B. „Wo: Füße 2× zu kalt, 1× passte ·
    Oberkörper 1× zu warm“ (ab der letzten Änderung, nur Bereiche mit Angabe). Die
    Unterseite der Stufe zeigt dazu die **letzten 5 Kommentare** ab der letzten
    Änderung, neueste zuerst, z. B. „21.11. Hinfahrt, zu kalt:
    „Unterziehhandschuhe unterwegs angezogen““.
  - **Vor 5d** gegebene Rückmeldungen (Stufe damals nach „im Stehen“, bis 5f „gefühlt“) bleiben
    erhalten und stehen getrennt, z. B. „· vor 5d: 2× zu kalt“; sie lösen keinen
    Hinweis aus. Rückmeldungen zu Stufen, die es nicht mehr gibt (z. B. die
    Stufen von 4b), stehen gesammelt als „… Rückmeldungen zu früheren Stufen“.
  - **Hinweis:** ab 2 gleichen Abweichungen seit der letzten Änderung, wenn sie
    häufiger sind als „passte“ (2× zu kalt und 5× passte: kein Hinweis), z. B.
    „Stufe 3 bis 7 °C: seit deiner Änderung am 08.11. 2× zu kalt (beide bei
    Gegenwind)“ mit dem Knopf **Stufe bearbeiten**. In der Klammer stehen seit
    5f zuerst die genannten Bereiche der abweichenden Fahrten („beide Male
    Hände“, „alle 3 Male Hände und Füße“, sonst gezählt „2× Hände, 1× Füße“;
    Fahrten ohne Bereich zählen dafür nicht), nach einem Semikolon Wind und
    Regen der Fahrten („1× bei Gegenwind, 1× bei Seitenwind“, „bei Regen“),
    z. B. „2× zu kalt (beide Male Hände; 1× bei Gegenwind, 1× bei
    Seitenwind)“. Gibt es beide Richtungen gleich oft, heißt es
    „uneinheitlich“. „gemischt“ (seit 5g) zählt dafür weder als „passte“ noch
    als Abweichung.
  - **Hinweis je Bereich** (seit 5g): nach derselben Regel je Körperbereich,
    gezählt aus den Feldern ab der letzten Änderung der Stufe (grau zählt
    nicht, auch nicht Rückmeldungen von vor 5g ohne Bereiche), z. B. „Stufe −10
    bis −5 °C: Füße 2× zu kalt (1× bei Gegenwind, 1× bei wenig Wind)“. Ein
    Bereich in derselben Richtung wie der Hinweis zur ganzen Stufe steht schon
    dort und entfällt hier.
  - Die Hinweise stehen oben auf der Seite Kleidung (je Stufe ein Kasten mit
    einer Zeile je Hinweis und **Stufe bearbeiten**) und – bei eingeschalteter
    Rückmeldung – in der Fahrt-Karte unter der Kleidung, wenn sie diese Stufe
    empfiehlt (je Hinweis eine Zeile, „Stufe bearbeiten ›“ am Ende).
  - **Schalter „Rückmeldung zur Kleidung“** aus: Die Karte „Wie war die
    Kleidung?“ und die Knöpfe in der Detailansicht verschwinden; eine schon
    gegebene Rückmeldung steht dort nur noch als Text (seit 5g z. B.
    „Rückmeldung: gemischt – Füße zu kalt · Oberkörper zu warm“, dazu der
    Kommentar). Rückmeldungen und
    Auswertung bleiben erhalten; nach dem Wiedereinschalten ist alles wieder da.
- **Wetter je Eintrag:** Speicherst du einen Eintrag mit Arbeitsweg und mehr
  als 0 km, übernimmt die App aus der geladenen Vorhersage je Hin- und
  Rückfahrt die Werte (Temperatur, im Stehen, Regen, Wind, Böen), die Ampel und
  die empfohlene Kleidung – sofern die Vorhersage den Tag abdeckt und für die
  aktuellen Wohn- und Arbeitsorte geladen ist. Die gespeicherte Ampel kommt nur
  aus den Wetterwerten, ohne amtliche Warnungen (die gibt es im Rückblick
  nicht). Gespeichert wird die tatsächlich empfohlene Kleidung (je Bereich, mit
  Zwiebelprinzip), auch wenn du die Regeln später änderst. Seit 5d kommen dazu
  „beim Fahren“, Luftfeuchte, Windrichtung, die Anteile von Gegen-, Seiten- und
  Rückenwind, die Werte je Teilstrecke, die Fahrgeschwindigkeit, wonach die
  Stufe gewählt wurde und wann. Sind
  Wegpunkte festgelegt, zählen deren Werte mit. Seit 5e gilt das tatsächliche
  Zeitfenster (nach „Abfahrt heute ändern …“ das verschobene), und der Eintrag
  speichert es mit der Abfahrt. Ist der weitere Ort aktiv, zählen
  nur die Orte der Strecke.
  - **Eintragsansicht** (seit 5i, N6): Jede gespeicherte Fahrt sieht aus wie
    die Fahrt-Karte im Reiter Wetter, aus denselben Bausteinen, aber nur aus
    den gespeicherten Werten (ohne Netz):
    - Kopf mit Fahrt und Zeitfenster, ggf. „⏰ Abfahrt 17:15 statt 16:00“.
    - **Ampel mit Begründung**, aus den gespeicherten Werten mit den
      aktuellen Ampel-Grenzen nach denselben Regeln wie in der Karte, soweit
      die Werte gespeichert sind (Böen, Regenwahrscheinlichkeit, Niederschlag,
      Frost), z. B. „gelb: 70 % Regen“. Warnungen, Gewitter, Glätte und die
      Regenintensität sind nicht gespeichert; passt die so abgeleitete Farbe
      nicht zur gespeicherten (z. B. rot wegen Gewitter, oder die Grenzen
      haben sich geändert), steht nur die Farbe da. Stimmt die Farbe, kann
      ein nicht gespeicherter Grund in der Begründung fehlen.
    - Werte (Temperatur, Regen) und „👕 Kleidung“ mit „im Stehen 0 °C ·
      beim Fahren −4 °C (Gegenwind) bei 22 km/h“; fett ist die Grundlage, nach
      der die Stufe gewählt wurde (VoiceOver liest „Stufe nach beim Fahren“
      bzw. „im Stehen“ vor, seit 5i auch in der Karte). Ohne „beim Fahren“
      (vor 5d): „beim Fahren –“.
    - Die Kleidung je Körperbereich wie in der Karte (leere Bereiche
      entfallen), mit „☔ + Regenzeug“, wenn ein Regenzusatz galt; welche
      Bereiche wegen Regen angepasst waren, ist nicht gespeichert. Bei
      Einträgen von vor 5d, bei denen alles in einem Feld steht, eine Zeile.
    - **Wind:** „🧭 Wind 8 km/h aus Südost (schwach), Böen bis 22 km/h“ (ohne
      gespeicherte Windrichtung ohne „aus …“), darunter je gespeicherter
      Teilstrecke, die zählt, Name und farbiger Pfeil wie in der Karte. Der
      Pfeil kommt aus Kurs und Wind der Teilstrecke im kältesten Schritt der
      Fahrt (so ist es gespeichert), die Karte mittelt über die ganze Fahrt;
      er kann also leicht abweichen. Die Rückfahrt steht in umgekehrter
      Reihenfolge. Die Namen kommen aus den aktuellen Wegpunkten, wenn die
      Zahl der Teilstrecken noch passt, sonst „Teilstrecke 1“, „Teilstrecke
      2“ … (die Rückfahrt mit den Nummern der Hinfahrt, z. B. „Teilstrecke 3,
      2, 1“). Fahrten ohne gespeicherte Teilstrecken: nur die erste Zeile.
    - Darunter „Wie war die Kleidung?“ wie bisher, unten Quelle und Stand.
      Zeitleiste, beste Abfahrt und amtliche Warnungen gibt es hier nicht.
  - Beim Ändern eines Eintrags bleibt das Wetter bei gleichem Datum; bei
    neuem Datum holt die App es neu aus der Vorhersage, ohne Arbeitsweg
    entfällt es.
  - Andere Einträge (ohne Arbeitsweg, 0 km, Wochensummen) bekommen kein
    Wetter.
- **Wetter nachtragen …** (Statistik): holt für vergangene Fahrten zur Arbeit
  ohne Wetter oder mit dem Wetter aus der Vorhersage das Wetter aus dem
  **Rückblick** von Open-Meteo (archivierte Vorhersagen desselben Modells, ab
  2022). Seit 5d auch für Fahrten, die schon Wetter aus dem Rückblick haben,
  aber noch nicht die Werte „beim Fahren“: Bei ihnen kommen nur diese dazu;
  alle vorhandenen Werte, die empfohlene Kleidung und die Rückmeldung bleiben
  unverändert. Wetter aus der Vorhersage wird wie bisher durch den Rückblick
  ersetzt (Kleidung, Empfehlung und Rückmeldung bleiben). Die App fragt vorher nach (Anzahl, Zeitraum, was gesendet wird) und
  fragt je bis zu 31 Tage auf einmal ab, mit den aktuellen Wohn- und
  Arbeitsorten und Wegpunkten. Empfohlene Kleidung und Rückmeldungen bleiben,
  damit die Auswertung stimmt. Danach gibt es „Rückgängig“. Ohne Netz oder bei einem
  Fehler bleiben deine Daten unverändert; bricht der Abruf mittendrin ab, wird
  das schon Geholte übernommen und die Meldung sagt es.
- **Amtliche Warnungen:** alle Warnungen des DWD für den angezeigten Tag mit
  Stufe (1 Wetterwarnung bis 4 extremes Unwetter), Zeitraum, betroffenen Orten
  (auch Wegpunkten, z. B. „Wohnort, Wegpunkt 1“) und Text; bei „Heute“ nach der
  Fahrt nur die, die noch gelten, beim weiteren Ort die für heute und morgen
  dort. Dieselbe Warnung an
  mehreren Orten steht nur einmal da. Darunter steht, woher sie gerade kommen („Quelle: Deutscher
  Wetterdienst“ bzw. „Bright Sky (Ersatz, Daten des DWD)“), das Warngebiet
  (Gemeinde) und der Stand. Liegt ein Ort außerhalb Deutschlands, steht das
  dabei.
- **Bestes Abfahrtsfenster:** Ist die Fahrzeit nicht durchgehend grün, prüft
  die App Abfahrten im 15-Minuten-Raster von 30 Minuten vor bis 30 Minuten
  nach der Fahrzeit, jeweils mit der Dauer der Fahrt. Eine Zeitleiste zeigt die
  Ampel jeder Viertelstunde (seit 5j, B23, so aufgebaut):
  - **Achse:** An jeder Trennlinie zwischen zwei Feldern und an beiden Rändern
    ein kurzer Strich, an jeder vollen und halben Stunde ein längerer mit der
    Uhrzeit mittig darunter (am linken Rand linksbündig, am rechten
    rechtsbündig). Liegt ein Rand nicht auf einer halben Stunde (z. B. 15:45),
    steht dort nur der Strich. Damit sich die Uhrzeiten auch auf dem iPhone 13
    mini (375 pt) nicht überlappen, stehen bei längeren Fahrzeiten (mehr als
    16 Felder) nur volle Stunden da, über etwa 8 h alle 2 h; eine Uhrzeit, die
    zu nah am Rand stünde, entfällt.
  - **Balken:** Darunter zeigt ein grauer Balken die heute gültige Fahrt,
    „geplant 16:00–17:00“ (übliche Abfahrt bis Abfahrt + Dauer; ist die Abfahrt
    heute verschoben, „heute 16:15–17:15“; ohne übliche Abfahrt die Fahrzeit,
    „Fahrzeit 16:00–17:00“). Ein Balken in der Textfarbe (dunkel bzw. im
    Dunkelmodus weiß) zeigt die beste Fahrt, „beste 16:15–17:15“, wenn sie
    abweicht; sonst steht beim grauen „· beste“. Die Beschriftung steht
    linksbündig am Balkenanfang, passt sie dort nicht bis zum Rand, rechtsbündig
    am Balkenende.
  - **Feld antippen:** zeigt unter den Balken eine Zeile zu dieser
    Viertelstunde, z. B. „16:00–16:15: rot · Starkregen 8,4 mm/h, Böen 52 km/h“
    oder „16:30–16:45: grün · trocken“ (höchstens zwei Gründe). Das Feld ist
    umrahmt; nochmal tippen schließt die Zeile, ein anderes Feld wechselt sie.
    Gespeichert wird nichts. Die Felder sind nur etwa 37 × 16 pt groß, die
    Tippfläche reicht unsichtbar darüber und darunter (44 pt hoch).
  - **VoiceOver:** Die Zeitleiste ist eine Gruppe mit einer Schaltfläche je
    Viertelstunde („16:00 bis 16:15, rot: Starkregen 8,4 Millimeter pro
    Stunde, Böen 52 Kilometer pro Stunde“), beschrieben durch den Satz zur
    Abfahrt; die Zeile beim Antippen wird angesagt.
  - Mit üblicher Abfahrt: „Abfahrt 15:45 statt 16:00: trocken, Gewitter erst
    ab 16:45“, oder „Keine bessere Abfahrt zwischen 15:30 und 16:30.“
  - Ohne übliche Abfahrt: „Beste Abfahrt 15:45: trocken · meiden: 16:45–17:30
    (Gewitter)“.
  - Am selben Tag zählen nur Abfahrten, die noch kommen.
  - Nach „Abfahrt heute ändern …“ gilt das Fenster um die neue Zeit, z. B.
    „Abfahrt 18:15 statt 18:30“.
- **Wind:** In jeder Fahrt-Karte (Hin- und Rückfahrt) steht zuerst
  eine Zeile mit dem mittleren Wind der Fahrzeit, der Himmelsrichtung, aus der er
  kommt, und den Böen (Höchstwert), z. B. **„🧭 Wind 15 km/h aus Südwest, Böen
  bis 36 km/h“**. Sie gilt für alle Orte der Strecke (Wohnort, Wegpunkte,
  Arbeitsort).
  - **Je Teilstrecke** steht am Fahrtag darunter (nicht eingerückt) eine Zeile
    mit dem Namen der Teilstrecke, z. B. „Musterdorf → Ecke“, und dahinter nur
    ein **farbiger Pfeil** (seit 5c, vorher Text). Die Pfeile stehen
    untereinander hinter dem längsten Namen.
    - Der Fahrer fährt immer „nach oben“; der Pfeil zeigt, **wohin der Wind
      weht**: Gegenwind = Pfeil nach unten, Rückenwind = nach oben, Wind von
      rechts = nach links. Der Pfeil steht im genauen Winkel (nicht auf acht
      Richtungen gerundet).
    - Farbe nach dem Abschnitt (siehe unten): **rot** Gegenwind, **orange**
      schräg von vorn und von links/rechts, **grün** schräg von hinten und
      Rückenwind; bei schwachem Wind blass. In Hell- und Dunkelmodus mit einem
      Kontrast von mindestens 3:1 zur Karte.
    - VoiceOver liest je Pfeil die Richtung und Stärke vor, z. B. „Gegenwind
      14 km/h“ oder „von schräg hinten rechts 4 km/h, schwach“ („von“ immer
      vorne, Gegen- und Rückenwind ohne „von“).
    - Grundlage sind die Richtung der Teilstrecke (Luftlinie, ohne Wegpunkte von
      Wohn- zu Arbeitsort) und der mittlere Wind der Fahrzeit an ihren beiden
      Enden; die Stärke ist die volle mittlere Windgeschwindigkeit dort (nicht
      nur der Anteil in Fahrtrichtung). Auch ohne Wegpunkte gibt es eine solche
      Zeile.
  - **Acht Abschnitte** zu je 45° (für Farbe und Beschriftung): Gegenwind, von
    schräg vorn links, von schräg vorn rechts, von links, von rechts, von
    schräg hinten links, von schräg hinten rechts, Rückenwind. Gegenwind reicht bis 22,5° beiderseits der
    Fahrtrichtung, schräg von vorn bis 67,5°, von links/rechts bis 112,5°,
    schräg von hinten bis 157,5°, darüber Rückenwind. Ein Wind genau auf einer
    Grenze zählt zum Abschnitt weiter vorn (dem ungünstigeren), z. B. 22,5° als
    Gegenwind.
  - Teilstrecken, die nicht für den Wind zählen, werden nicht erwähnt. Zählt
    keine oder fehlt der Arbeitsort (Richtung der Fahrt unbekannt), steht nur
    die erste Zeile.
  - Die Rückfahrt zeigt die Teilstrecken in umgekehrter Reihenfolge und
    Richtung (die Pfeile also gedreht).
  - **Schwacher Wind** (unter 10 km/h): erste Zeile mit dem Zusatz
    „(schwach)“, z. B. „🧭 Wind 4 km/h aus Südwest (schwach), Böen bis 12 km/h“;
    je Teilstrecke ein blasser Pfeil (VoiceOver: „Gegenwind 4 km/h, schwach“).
    Es entscheidet der angezeigte, gerundete Wert (9 km/h ist schwach, 10 km/h
    nicht). Bei gerundet 0 km/h steht **„Windstill“** ohne Richtung, je
    Teilstrecke statt des Pfeils „windstill“ klein in Grau.
  - Beispiel mit dem Wegpunkt „Ecke“ (erst nach Ost, dann nach Nord) bei
    Südwestwind:

    ```
    Hinfahrt:  🧭 Wind 15 km/h aus Südwest, Böen bis 36 km/h
               Musterdorf → Ecke     ↖ grün   (von schräg hinten rechts 16 km/h)
               Ecke → Beispielstadt  ↗ grün   (von schräg hinten links 14 km/h)
    Rückfahrt: 🧭 Wind 15 km/h aus Südwest, Böen bis 36 km/h
               Beispielstadt → Ecke  ↙ orange (von schräg vorn rechts 14 km/h)
               Ecke → Musterdorf     ↘ orange (von schräg vorn links 16 km/h)
    ```

    (In Klammern, was VoiceOver vorliest; angezeigt wird nur der Pfeil.)
  - Nur zur Info, nicht in der Ampel. Die Kachel in der Übersicht zeigt keinen
    Wind (nur Ampeln und den wichtigsten Grund, z. B. Böen). Bei vergangenen
    Fahrten steht nur die Ampel.
- **Sonnenauf- und -untergang** (seit 5c): Die Karte der Hinfahrt zeigt den
  Sonnenaufgang am Wohnort, die der Rückfahrt den Sonnenuntergang am
  Arbeitsort, mit Hinweis, wenn die Fahrt ganz oder teilweise im Dunkeln liegt:
  - „🌅 Sonnenaufgang 07:24 · Fahrt im Dunkeln“ (die Fahrt endet spätestens
    beim Sonnenaufgang), „🌅 Sonnenaufgang 07:24 · bis 07:24 dunkel“ (die Sonne
    geht während der Fahrt auf), ohne Zusatz ganz im Hellen.
  - „🌇 Sonnenuntergang 16:49 · ab 16:49 dunkel“ bzw. „· Fahrt im Dunkeln“.
  - Geprüft wird immer gegen Auf- und Untergang, auch bei ungewöhnlichen
    Fahrzeiten. Es zählen Sonnenauf- und -untergang, keine Dämmerung.
  - Nach „Abfahrt heute ändern …“ für das neue Zeitfenster.
  - Die Zeiten kommen mit der Vorhersage von Open-Meteo (Tageswerte
    `sunrise`/`sunset`) und liegen im Zwischenspeicher, also auch ohne Netz.
    Ein Zwischenspeicher aus 5b hat sie noch nicht; dann fehlt die Zeile bis
    zum nächsten Abruf.
- **Laden und Stand:** Die App lädt beim Start, beim Wechsel in Übersicht oder
  Wetter und beim Zurückkehren in die App neu, wenn die Vorhersage älter als 15
  Minuten oder die Warnungen älter als 10 Minuten sind; sonst mit
  „Aktualisieren“. Unten steht der Stand, z. B. „Stand: Vorhersage 20:15 Uhr ·
  Warnungen 20:15 Uhr“.
- **Wenn eine Quelle ausfällt:**
  - DWD nicht erreichbar: Die Warnungen kommen über Bright Sky; ein Hinweis
    sagt das.
  - Keine Warnungen erreichbar: Hinweis „Amtliche Warnungen nicht erreichbar“;
    die Ampel berücksichtigt dann nur die Vorhersage.
  - Vorhersage nicht erreichbar: Hinweis; die Warnungen werden weiter
    angezeigt.
  - Ohne Netz oder älter als 2 Stunden: der letzte Stand mit Zeitstempel,
    deutlich als „nicht aktuell“ gekennzeichnet.
- **Quellen:** Vorhersage von Open-Meteo.com (Modell ICON des Deutschen
  Wetterdienstes, in Deutschland im 15-Minuten-Raster), amtliche Warnungen vom
  GeoServer des Deutschen Wetterdienstes, bei dessen Ausfall über Bright Sky.

### Wartung

Seit Release 5a arbeitet der Reiter Wartung wie eine kleine Werkstatt (angelehnt
an die Instandhaltung: Auftrag – Vorgang – Meldung).

- **Aufbau des Reiters** (seit Release 5b): oben „+ Mangel“, „+ Reparatur“ und
  „+ Eigenleistung“, darunter der Umschalter **Aktuell | Verlauf**. „Aktuell“
  zeigt, was zu tun ist, „Verlauf“ die erledigten Aufträge und Mängel. Ganz
  unten führt **Wartungsarten verwalten ›** zu Einstellungen → Wartungsarten.

- **Wartungsarten** gibt es in zwei Arten:
  - **Auftrag**, z. B. Erstinspektion (einmalig), Kleine und Große Inspektion
    (mit Intervall bzw. jährlichem Zeitfenster), Reparatur und Eigenleistung
    (ohne Intervall, werden bei Bedarf angelegt). Nur Aufträge haben einen
    Termin.
  - **Aufgabe**, z. B. „Ölwechsel Nabe“, „Bremsbeläge wechseln“, „Reifen und
    Schlauch wechseln vorn“. Mit eigenem Intervall (km und/oder Monate), einem
    **Bauteil** (Textfeld mit Auswahlliste aus den bisher verwendeten Bauteilen,
    z. B. „Bremse vorn“) und einer **Standard-Zuordnung**: ein bestimmter Auftrag
    (z. B. „Große Inspektion“) oder „nächste Inspektion“. Eine Aufgabe hat
    keinen eigenen Termin; erledigt wird sie als Position eines Auftrags.
  - Bei einer Neuinstallation voreingestellt: Erstinspektion (einmalig, 3 Monate
    oder 300 km), Kleine Inspektion (Zeitfenster März–April), Große Inspektion
    (Zeitfenster Oktober–November), Reparatur und Eigenleistung; keine Aufgaben.
  - Die Art (Auftrag oder Aufgabe) lässt sich nur ändern, solange die
    Wartungsart in keinem Auftrag und keiner Position verwendet wird; sonst
    erklärt das Formular, warum nicht. Ein Auftrag, der Standard-Zuordnung einer
    Aufgabe ist, wird nicht zur Aufgabe. Verwendete Wartungsarten lassen sich
    nicht löschen (Umbenennen geht jederzeit); wird ein Auftrag gelöscht, der
    Standard-Zuordnung war, bekommen diese Aufgaben „nächste Inspektion“.
- **Fälligkeit:**
  - Bei km und Monaten gilt, was zuerst eintritt. Grundlage ist die letzte
    Erledigung (Datum und Kilometerstand des Auftrags), ohne Erledigung das
    Startdatum mit dem Start-Kilometerstand.
  - Bei Aufträgen mit Zeitfenster gilt immer das Zeitfenster; die Monate
    werden nicht ausgewertet. Ein km-Intervall gibt dann nur einen **Hinweis**,
    wenn die km-Grenze vor dem Ende des Fensters erreicht wird, z. B. „Hinweis:
    km-Grenze (ca. 4.000 km) voraussichtlich schon im Februar 2027 erreicht“.
  - Große und Kleine Inspektion (wie alle Aufträge) laufen unabhängig
    voneinander: Es zählen nur die erledigten Aufträge derselben Art.
  - Die Texte sind dieselben wie bisher (siehe unten „Fälligkeit mit
    Zeitfenster“ und „Fälligkeit mit Intervall“).
- **Offene Aufträge:** Status „geplant“, optional mit Termin (Datum, auf
  Wunsch mit Uhrzeit und Vorlaufzeit), Werkstatt und Notiz.
  - **Uhrzeit:** Im Formular „Termin planen“ bzw. „Termin ändern“ den Schalter
    **„Mit Uhrzeit“** einschalten und die Uhrzeit wählen. Ohne Uhrzeit gilt der
    Termin ganztägig. Angezeigt wird z. B. „Termin am 20.11.2026 um 09:30 Uhr
    bei Beispiel-Werkstatt“. „Termin entfernen“ und „Erledigt eintragen“
    entfernen auch die Uhrzeit.
  - **Vorlaufzeit** (seit 5c, optional): Minuten für die Anfahrt (1–240, z. B.
    30), nur bei einem Termin mit Uhrzeit; leer = keine. Darunter steht gleich,
    wann du losfahren musst. Angezeigt wird sie in Karte, Übersicht und
    Kalenderfenster, z. B. „Termin am 06.11.2026 um 10:00 Uhr bei Werkstatt
    Muster, losfahren 09:30 (in 1 Tag)“. Beim Ausschalten von „Mit Uhrzeit“
    entfällt sie.
  - **In Kalender übernehmen:**
    - In der **Karte** im Reiter Wartung steht bei jedem Termin (mit oder ohne
      Uhrzeit) **„📅 In Kalender übernehmen“**; ein Tipper öffnet direkt die
      Kalenderdatei (`.ics`), iOS zeigt den Termin, ein Tipper auf
      **„Hinzufügen“** übernimmt ihn.
    - In der **Ansicht des Auftrags** („Positionen“) führt derselbe Knopf zu
      einem Fenster mit Zusammenfassung (Titel, Tag, Uhrzeit, Losfahren,
      Erinnerung, Positionen) und **„📅 Im Kalender öffnen“**.
    - Nach dem **Speichern eines neuen oder geänderten Termins** (Datum,
      Uhrzeit oder Vorlauf) bleibt das Fenster offen als **„Termin gespeichert“**
      (bzw. „… angelegt“ mit „Positionen“) mit „Im Kalender öffnen“ und „Fertig“.
      Ändern sich nur Werkstatt oder Notiz, schließt es wie bisher.
    - „Als Datei teilen …“ gibt es seit 5c nicht mehr; „Im Kalender öffnen“ hat
      sich auf dem iPhone bewährt.
    - Inhalt: Titel „Kleine Inspektion – Werkstatt“ (ohne Werkstatt nur der
      Name), Termin ganztägig bzw. 1 Stunde ab der Uhrzeit; **mit Vorlaufzeit
      beginnt der Eintrag mit dem Losfahren** (z. B. 09:30–11:00 für einen
      Termin um 10:00 mit 30 min Vorlauf), der Titel nennt dann die Terminzeit
      („… (Termin 10:00)“) und die Beschreibung beginnt mit „Termin 10:00 Uhr,
      losfahren 09:30 (30 min Vorlauf)“. Dazu die Positionen (Aufgaben mit
      Bauteil, Mängel mit Datum), die Notiz und der erwartete Kilometerstand,
      Erinnerung **am Vortag um 18:00**. Die Kennung (UID) ist je Auftrag fest.
    - **Zeiten in UTC** (seit 5c): Beginn und Ende mit Uhrzeit stehen in UTC
      mit „Z“, umgerechnet aus der deutschen Zeit (Europe/Berlin, Sommer- und
      Winterzeit). Ohne Zeitzone deutete ein Exchange-/Outlook-Kalender sie als
      UTC, der Termin stand dann nach dem Abgleich 1 Stunde später. Eine
      Uhrzeit, die es am Tag der Zeitumstellung nicht gibt (29.03. 02:30), gilt
      als 03:30 Sommerzeit, eine doppelte (25.10. 02:30) beim ersten Mal. Die
      Erinnerung bleibt relativ zum Beginn und wird aus echten Zeitpunkten
      berechnet, liegt also auch am Wochenende der Zeitumstellung am Vortag um
      18:00. Ganztägige Termine bleiben ohne Uhrzeit (`VALUE=DATE`).
    - **Veralteter Eintrag im Kalender:** iOS legt bei einer erneuten Übernahme
      einen zweiten Eintrag an, statt den alten zu ersetzen. Deshalb merkt sich
      die App beim Antippen von „Im Kalender öffnen“, welcher Termin (Datum,
      Uhrzeit, Vorlauf) übernommen wurde (ob du in iOS wirklich „Hinzufügen“
      tippst, sieht sie nicht). Weicht der Termin später davon ab, steht in
      Karte und Auftragsfenster z. B. „Im Kalender steht noch der alte Termin
      (Fr 06.11., 09:00). Erst dort den alten Eintrag löschen, dann den neuen
      übernehmen.“ mit „In Kalender übernehmen“. Nach dem Übernehmen erinnert
      die Bestätigung noch einmal: „Alten Eintrag (Fr 06.11., 09:00) im Kalender
      löschen nicht vergessen.“ Steht der Termin so im Kalender, zeigt die Karte
      „📅 In den Kalender übernommen“.
    - **Termin entfernt:** Die Karte zeigt „Im Kalender steht noch der Termin
      (…) – bitte dort löschen.“ mit **„Im Kalender gelöscht“**, das den Hinweis
      ausblendet. Auch die Rückfragen „Termin entfernen“ und „Auftrag löschen“
      nennen den Eintrag im Kalender. Nach „Erledigt eintragen“ entfällt der
      Hinweis.
    - Die Kalenderdatei entsteht nur auf dem Gerät; es geht nichts ins Netz.
  - Hat ein Auftrag mit Fälligkeit (Intervall, Zeitfenster oder einmalig) noch
    keinen geplanten Auftrag, zeigt die App trotzdem den nächsten (vorgemerkt,
    ohne Termin). Gespeichert wird er erst, wenn du etwas daran änderst (Termin,
    Position, Mangel). Nach „Erledigt eintragen“ erscheint so automatisch der
    nächste. Je Auftrag mit Fälligkeit gibt es höchstens einen geplanten;
    Reparaturen und Eigenleistungen können mehrere haben.
  - **„+ Reparatur“ / „+ Eigenleistung“** legen einen solchen Auftrag an
    (Termin optional).
  - **Zieldatum** eines offenen Auftrags: der Termin, sonst das Ende des
    Zeitfensters bzw. das Fälligkeitsdatum; liegt es vor heute oder fehlt es
    (Reparatur ohne Termin), gilt heute.
- **Positionen** eines Auftrags sind Aufgaben und Mängel.
  - **Standard-Zuordnung (nur berechnet):** Eine Aufgabe, die in keinem
    geplanten Auftrag steht, erscheint automatisch im Auftrag ihrer Zuordnung,
    wenn sie bis zu dessen Zieldatum fällig wird; „nächste Inspektion“ ist der
    früheste offene Auftrag mit Intervall, Zeitfenster oder einmalig (nicht die
    Reparatur). Die Zuordnung wird nicht gespeichert, sondern bei jeder Anzeige
    angewendet: Die App verändert deine Daten nicht von selbst, und eine
    geänderte Zuordnung oder ein geändertes Intervall wirkt sofort. In der
    Karte steht dann „nach Standard“.
  - Aufgaben, die erst nach dem Zieldatum aller passenden Aufträge fällig
    werden, stehen vorerst ohne Auftrag in der Liste der Aufgaben („noch kein
    Auftrag · Standard: …“), mit ihrer Fälligkeit.
  - Im Auftrag (Knopf **„Positionen“**) kannst du Aufgaben und Mängel
    **hinzufügen**, **entfernen** oder **zu einem anderen offenen Auftrag
    verschieben**. Eine entfernte Aufgabe nimmt die Standard-Zuordnung dort
    nicht wieder auf. Eine Aufgabe und ein Mangel stehen in höchstens einem
    geplanten Auftrag.
  - **Vorschläge:** Aufgaben, die bis zum Zieldatum fällig werden und noch
    keinem offenen Auftrag zugeordnet sind (oder nur nach Standard einem
    späteren), bietet die Karte an, z. B. „💡 Bremsbeläge wechseln bei ca. 5.000
    km fällig – zu diesem Auftrag nehmen? (sonst Große Inspektion)“ mit
    **„Mitnehmen“**.
- **Mängel:** einem offenen Auftrag zuordnen („Zu Auftrag …“); passt keiner,
  legt **„Reparatur anlegen“** eine geplante Reparatur mit diesem Mangel an
  (im Auswahlfenster wahlweise auch eine Eigenleistung).
- **Erledigt eintragen** (Abschluss):
  - Datum (der Termin, wenn er heute oder früher liegt, sonst heute),
    Werkstatt, Kilometerstand (aus den Einträgen berechnet, überschreibbar; mit
    „Berechneten Wert verwenden“ zurück) und Notiz.
  - Je Position „erledigt“ (abgehakt) oder „nicht gemacht“. Mit **„+ Aufgabe“**
    kommt eine weitere Aufgabe dazu (als „erledigt“ abgehakt), mit **×** fällt
    eine Position weg. Dazu lassen sich weitere offene Mängel abhaken, die
    dabei erledigt wurden.
  - Gespeichert wird **genau der angezeigte Stand der Positionen**, auch die
    nur nach Standard berechneten. Spätere Änderungen an Intervallen oder
    Zuordnungen verändern erledigte Aufträge nicht.
  - Erledigte Aufgaben beginnen ihr Intervall neu (Datum und Kilometerstand des
    Auftrags), erledigte Mängel werden geschlossen (mit dem Datum des Auftrags).
    Nicht gemachte Aufgaben tauchen wieder als Position bzw. Vorschlag auf,
    nicht gemachte Mängel bleiben offen und stehen wieder oben ohne Auftrag.
  - Eine erledigte Aufgabe verschwindet aus einem geplanten Auftrag nur, wenn
    dieser Auftrag ihre neueste Erledigung ist.
  - **„Erledigt eintragen“ in der Ansicht einer Aufgabe** fragt, wohin sie
    gehört:
    - **Neuer Auftrag** (z. B. Reifen in der Garage gewechselt): Auftragsart
      wählen – Eigenleistung ist vorgewählt, ebenso möglich sind Reparatur und
      andere Auftragsarten ohne Intervall. Danach das Formular „Erledigt“ mit
      dieser Position.
    - **Zu erledigtem Auftrag …**: Liste der erledigten Aufträge (neueste
      zuerst, mit Datum, Art und km). Es öffnet sich „Auftrag bearbeiten“ mit
      der Aufgabe als erledigter Position; gespeichert wird erst mit
      „Speichern“. Aufträge, in denen die Aufgabe schon erledigt ist, sind
      ausgegraut; steht sie dort als „nicht gemacht“, wird sie „erledigt“.
  - Ein erledigter Auftrag lässt sich ansehen, ändern und löschen (mit
    Rückfrage und „Rückgängig“; Mängel, die mit ihm erledigt wurden, sind dann
    wieder offen).
  - **Auftrag bearbeiten** (erledigter Auftrag, z. B. wenn die durchgeführten
    Arbeiten bisher nur in der Notiz stehen):
    - Je Position „erledigt“ oder „nicht gemacht“ und **×** zum Entfernen.
    - **„+ Aufgabe“**: alle Aufgaben, die noch nicht in diesem Auftrag stehen;
      die neue Position ist „erledigt“ (Haken weg = „nicht gemacht“). Eine
      Aufgabe steht höchstens einmal im Auftrag.
    - **„+ Mangel“**: offene Mängel ohne Auftrag, die bis zum Datum des
      Auftrags erfasst wurden. Beim Speichern wird der Mangel mit dem Datum
      des Auftrags geschlossen. Wird eine Mangel-Position entfernt oder
      abgewählt, ist der Mangel wieder offen (wie beim Löschen des Auftrags).
    - Nach dem Speichern gilt die Fälligkeit der betroffenen Aufgaben ab Datum
      und Kilometerstand dieses Auftrags (bzw. wieder ohne ihn), sofern es keine
      spätere Erledigung gibt. Die Meldung „Auftrag gespeichert“ hat
      **„Rückgängig“**; „Abbrechen“ verwirft alle Änderungen im Formular.
- **Reihenfolge im Reiter Wartung:**
  1. „Bitte Wartungsarten prüfen“ (nur nach der Umwandlung, siehe unten).
  2. „+ Mangel“, „+ Reparatur“, „+ Eigenleistung“ und der Umschalter
     „Aktuell | Verlauf“. In „Aktuell“:
  3. Offene Mängel ohne Auftrag (nur wenn vorhanden).
  4. Offene Aufträge mit ihren Positionen und Vorschlägen: überfällige zuerst
     (am längsten überfällige; auch ein verstrichener Termin), dann
     anstehende nach Termin bzw. Fälligkeit (vor dem Zeitfenster dessen Beginn,
     im Zeitfenster dessen Ende, bei Intervall das (prognostizierte) Datum),
     dann Aufträge mit km-Intervall ohne Prognose, zuletzt solche ohne Datum
     (Reparatur ohne Termin, „Gültig ab Jahr“ noch nicht erreicht).
  5. Aufgaben mit Fälligkeit (überfällige zuerst) und Hinweis auf ihren Auftrag.
  6. In „Verlauf“: erledigte Aufträge (neueste zuerst), darunter die erledigten
     Mängel (zuletzt erledigte zuerst).
  7. Die Wartungsarten (getrennt nach Aufträgen und Aufgaben) stehen unter
     Einstellungen → Wartungsarten.
- **Bitte Wartungsarten prüfen:** Nach der Umwandlung auf Datenversion 8
  steht oben im Reiter Wartung dieser Hinweis (kein Fenster beim Start).
  Antippen öffnet den Prüfbildschirm mit allen Wartungsarten (Art, Intervall
  bzw. Zeitfenster, Bauteil, Standard-Zuordnung); Antippen einer Art öffnet ihr
  Formular. Der Hinweis bleibt, bis du **„Alles geprüft“** tippst. Gemerkt wird
  das unter einem eigenen Schlüssel im Speicher des Browsers, nicht in den
  Daten und nicht in der Sicherung.
- **Einmalig (optional, nur Aufträge):** z. B. die Erstinspektion. Vor der
  Erledigung normale Fälligkeit; danach steht sie nur noch in der Historie und
  bekommt keinen neuen offenen Auftrag. Nicht mit einem Zeitfenster
  kombinierbar.
- **Jährliches Zeitfenster (optional, nur Aufträge):**
  - Monat von und Monat bis, z. B. Oktober bis November. Das Fenster darf
    nicht über den Jahreswechsel gehen.
  - **Gültig ab Jahr (optional):** Vor diesem Jahr zeigt die App keine
    Fälligkeit („noch nicht fällig“). Praktisch beim Umstellen auf den
    saisonalen Rhythmus. Leer = sofort gültig.
- **Fälligkeit mit Zeitfenster:**
  - Vor dem Fenster: „fällig ab 01.10.“
  - Im Fenster ohne Erledigung: „fällig bis 30.11.“
  - Im Fenster erledigt: „erledigt, nächste ab 01.10.2027“. Es zählt nur
    eine Erledigung **innerhalb** des Fensters.
  - Nach dem Fenster ohne Erledigung: „überfällig seit 30.11.2026“. Das
    bleibt auch über den Jahreswechsel und im nächsten Fenster bestehen, bis
    der Auftrag erledigt wird.
  - Eine Erledigung nach dem Ende des Fensters gilt als **Nachholung** für
    das versäumte Jahr: „erledigt (nachgeholt), nächste ab 01.10.2027“. Für
    das Fenster des nächsten Jahres zählt sie nicht.
  - Gezählt werden Fenster ab „Gültig ab Jahr“ und nur, wenn sie nicht vor
    dem Startdatum des Fahrrads enden.
  - Ein Termin hat Vorrang in der Anzeige; die Fälligkeit steht dann klein
    darunter („Ohne Termin: …“).
  - Vor und im Fenster steht der erwartete Kilometerstand zu Beginn bzw. am
    Ende des Fensters dabei.
- **Fälligkeit mit Intervall (ohne Zeitfenster):**
  - Nach Monaten: „fällig in X Tagen“, „heute fällig“ oder „überfällig seit X
    Tagen“, bei einem Auftrag mit dem erwarteten Kilometerstand.
  - Nach km: Den Tag, an dem die km-Grenze erreicht wird, schätzt die App mit
    der Prognose (siehe unten), z. B. „fällig ca. im Mai 2027 bei ca. 7.500
    km“, darunter „Noch ca. 800 km bis zur km-Grenze“. Ist keine Schätzung
    möglich (zu wenige Daten oder keine Fahrten), steht dort nur „fällig bei
    ca. 7.500 km“. Ist die Grenze überschritten: „überfällig: km-Grenze
    (7.500 km) um 120 km überschritten“.
  - Dazu „Seit letzter Wartung gefahren: X km“.
  - Ohne Fahrrad und ohne Erledigung steht dort „noch nicht durchgeführt“.

### Mängel

- **Mangel erfassen** („+ Mangel“ oben im Reiter Wartung): Datum (Standard heute),
  Beschreibung und Status „offen“ oder „erledigt“.
- Offene Mängel ohne Auftrag stehen ganz oben im Reiter Wartung, mit „Zu
  Auftrag …“ und „Reparatur anlegen“; Mängel in einem Auftrag stehen bei
  dessen Positionen. Erledigte Mängel stehen unter Wartung → Verlauf.
- Auf der Übersicht steht die Anzahl offener Mängel, z. B. „3 offene Mängel“.
- Die Ansicht eines Mangels zeigt seinen Auftrag bzw. den Auftrag, mit dem er
  erledigt wurde.
- Wird ein Mangel von Hand auf „erledigt“ gesetzt, verschwindet er aus einem
  geplanten Auftrag. Wird ein mit einem Auftrag erledigter Mangel wieder
  geöffnet, steht er dort als „nicht gemacht“.
- Wird ein Mangel gelöscht, verschwindet er auch aus den Aufträgen (mit
  „Rückgängig“).

### Prognosen und Jahresziel

- **Grundlage aller Prognosen:** die durchschnittlichen km pro Kalendertag der
  letzten 365 Tage bis gestern. Liegt das Startdatum kürzer zurück, zählt die
  Zeit ab dem Startdatum. Einträge vor dem Startdatum zählen nicht mit.
- Prognosen gibt es erst, wenn seit dem Startdatum mindestens 7 Tage vergangen
  sind. Sie werden immer als „ca.“ angezeigt und auf 10 km gerundet.
- **Jahresprognose** (Übersicht): km des laufenden Jahres bis heute +
  Durchschnitt × restliche Tage des Jahres.
- **Kilometerstand für ein Datum** (Übersicht): erwarteter Kilometerstand am
  Ende eines frei wählbaren Tages. Für heute und vergangene Tage zeigt die App
  den tatsächlichen Stand.
- **Jahresziel:** unter **Fahrten → Statistik → Jahresziele** je Kalenderjahr
  ein Ziel in km (bis 5a.1 unter Einstellungen; von dort führt ein Weg
  hierher, ebenso „Jahresziel festlegen“ auf der Übersicht). Die Übersicht zeigt
  für das laufende Jahr:
  - den Fortschritt, z. B. „2.340 von 5.000 km · 47 %“, als Balken; der
    Strich im Balken markiert das zeitanteilige Soll,
  - den Vergleich mit dem zeitanteiligen Soll bis heute (Ziel × vergangene
    Tage ÷ Tage des Jahres), z. B. „ca. 120 km voraus“ oder „ca. 80 km im
    Rückstand“,
  - die Jahresprognose im Vergleich zum Ziel, z. B. „ca. 130 km unter dem
    Ziel“.

### Statistik

Der Reiter **Fahrten** (bis 5a.1 „Statistik“) zeigt unter **Statistik**:

- **km pro Monat** als Säulendiagramm: das laufende Jahr (grün) neben dem
  Vorjahr (grau). Antippen eines Monats zeigt seine Werte und den
  Unterschied zum Vorjahr; „Werte als Tabelle“ zeigt alle Monate als Zahlen.
  Importierte Wochensummen zählen hier mit.
- **Kennzahlen** je Kalenderjahr und gesamt:
  - **km:** alle Einträge des Jahres.
  - **Radtage:** Tage mit mehr als 0 km.
  - **Ø km:** Durchschnitt pro Radtag.
  - **Arbeitstage:** Radtage mit dem Merkmal „Arbeitsweg“.
  - **Serie:** längste Folge aufeinanderfolgender Fahrtage (siehe
    „Einstellungen“), an denen gefahren wurde. Andere Wochentage unterbrechen
    die Serie nicht und verlängern sie nicht; ein Fahrtag ohne Fahrt beendet
    sie. Ein zusätzlicher Fahrtag (seit 6a) verlängert sie mit Fahrt; ohne Fahrt
    (kein Eintrag oder „Keine Fahrt“) beendet er sie nicht, außer sein
    Wochentag ist selbst als Fahrtag eingestellt. Die Gesamt-Serie kann über den Jahreswechsel gehen.
  - Radtage, Ø km, Arbeitstage und Serie zählen **ohne Wochensummen**, weil
    bei ihnen die einzelnen Tage unbekannt sind. Die App nennt Anzahl und km
    der Wochensummen je Jahr.
  - **Abwesend** (seit 5g): je Jahr die Fahrtage in Abwesenheiten ohne Fahrt,
    nach Grund, z. B. „2026: 18 Fahrtage abwesend (Urlaub 15, krank 3) – zählen
    als Tage ohne Fahrt.“
- **Wetter auf dem Arbeitsweg** je Jahr und gesamt, nur Einträge mit
  Arbeitsweg und mehr als 0 km:
  - **mit Wetter:** wie viele dieser Tage gespeichertes Wetter haben, z. B.
    „38 von 41“.
  - **km bei Regen:** km der Tage, an denen auf einer der Fahrten mindestens
    0,1 mm Niederschlag fiel.
  - **Tage unter 0 °C:** Tage, an denen auf einer der Fahrten die Temperatur
    unter 0 °C lag.
  - **Ampel der Fahrten:** Verteilung grün / gelb / rot über alle Fahrten als
    Balken mit Zahlen (aus den Wetterwerten, ohne amtliche Warnungen).
  - Darunter **Wetter nachtragen …** mit der Anzahl der Tage, für die es
    möglich ist (siehe „Wetter“).
- **Jahresziele:** Liste der Ziele je Jahr und „+ Jahresziel“ (siehe
  „Prognosen und Jahresziel“).

### Datensicherung

- **Jetzt sichern** (Übersicht, Einstellungen und Einstellungen → Datensicherung):
  1. Die App erzeugt die Sicherungsdatei `rad-km-JJJJ-MM-TT-HHMM.json` (mit
     Uhrzeit, damit mehrere Sicherungen am selben Tag eindeutig sind), liest sie
     sofort wieder ein, prüft sie mit denselben Regeln wie beim Import und
     vergleicht sie mit dem aktuellen Stand.
  2. Nur wenn das stimmt, öffnet sich auf dem iPhone das **Teilen-Menü**.
     Dort z. B. „In Dateien sichern“ wählen, um die Datei in iCloud Drive
     abzulegen. Übergeben wird nur die Datei, ohne Titel oder Text. Wo Teilen
     nicht möglich ist (z. B. am Computer), wird die Datei heruntergeladen.
  3. Ist das Teilen abgeschlossen, erscheint „Sicherung übergeben – Inhalt
     geprüft: N Einträge, X km“ (X = Summe aller Einträge), und das Datum der
     letzten Sicherung wird gesetzt. Bei Abbruch bleibt es unverändert.
  - Schlägt die Prüfung fehl, öffnet sich das Teilen-Menü nicht, und eine
    Meldung nennt den Grund. Eine fehlgeschlagene Prüfung oder ein Problem
    beim Teilen verändert nie die Daten in der App.
  - Verlangt das iPhone für das Teilen-Menü einen frischen Tipper, zeigt die
    App „Sicherung geprüft“ mit der Schaltfläche **Teilen …**.
- **Gespeicherte Sicherung jetzt prüfen:** erscheint direkt nach dem Sichern.
  Wähle die eben gespeicherte Datei aus. Die App liest und prüft sie, **ohne
  etwas zu überschreiben**, und vergleicht sie mit dem aktuellen Stand.
- **Sicherung prüfen …** (Einstellungen → Datensicherung): dasselbe für eine beliebige, auch
  ältere Sicherung. Mögliche Ergebnisse:
  - „Identisch mit dem aktuellen Stand“
  - „Sicherung ist älter: 3 Einträge fehlen (25.–27.10.)“, wenn seitdem nur
    Neues dazugekommen ist
  - „Sicherung weicht vom aktuellen Stand ab“ mit Einzelheiten, z. B. „1
    Eintrag geändert (20.10.)“
  - „Datei beschädigt bzw. keine Rad-km-Sicherung“ mit dem Grund
  - Dazu Zeitpunkt und Inhalt der Sicherung und ein Hinweis, falls die
    Kurzinfo nicht zum Inhalt passt (Datei nachträglich verändert).
- **Daten importieren** (Einstellungen → Datensicherung):
  - Eine Sicherungsdatei auswählen.
  - Die App prüft die Datei und zeigt eine Zusammenfassung.
  - Nach deiner Bestätigung **ersetzt** sie alle vorhandenen Daten.
  - Fehlerhafte Dateien werden mit einer Meldung abgelehnt, z. B. bei einem
    doppelten Datum.

### Einstellungen

- Hauptseite mit den Abschnitten Fahrrad, Datensicherung, Fahrten (Vorlagen,
  Fahrtage und Hinweis), Wetter (Orte und Strecke, Wetter außerhalb der
  Fahrten, Hinfahrt, Rückfahrt, Kleidung und Ampel-Grenzen als Unterseiten),
  Wartung
  (Wartungsarten), Bedienung und Über Rad-km; siehe „Aufbau: die fünf Reiter“. Welche
  Seite offen ist, merkt sich die App nur, solange sie geöffnet ist.
- **Fahrtage** (Einstellungen → Fahrtage und Hinweis): deine üblichen Fahrtage zum Ankreuzen (Voreinstellung
  Montag, Dienstag, Freitag). Sie gelten für den Hinweis auf fehlende
  Einträge, die längste Serie und den Reiter Wetter. Änderungen werden sofort
  gespeichert. Einen einzelnen weiteren Tag fügst du im Reiter Wetter hinzu
  (siehe „Zusätzlicher Fahrtag“).
- **Hinweis schon am selben Tag** (unter den Fahrtagen): Schalter (Standard an)
  und darunter die Uhrzeit (Standard 18:00, nur bei „an“ bedienbar). An: Ab
  dieser Uhrzeit weist die Übersicht schon am selben Tag auf einen fehlenden
  Eintrag hin. Aus: erst ab dem nächsten Tag; die Uhrzeit bleibt für das nächste
  Einschalten. Beides wird sofort gespeichert. (Das Uhrzeitfeld lässt sich auf
  dem iPhone nicht leeren; ein „Zurücksetzen“ ändert die Uhrzeit nicht.)
- **Bedienung** (seit 6a): Meldung mit „Rückgängig“ zeigen – 5, 8, 12
  (Standard), 20 oder 30 Sekunden. Wird sofort gespeichert und gilt ab der
  nächsten Meldung.
- **Über Rad-km:** App-Version und Datenversion.

## JSON-Format für Sicherung und Import

Die Datei ist ein JSON-Objekt mit folgenden Teilen:

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `version` | Zahl | ja | Version des Datenmodells, aktuell `16` |
| `kurzinfo` | Objekt | nein | Kurzinfo der Sicherung (ab Version 3, siehe unten); wird beim Import nicht übernommen |
| `exportiertAm` | Text | nein | Nur in Sicherungen bis Version 2: Zeitpunkt des Exports; wird beim Import ignoriert |
| `fahrrad` | Objekt oder `null` | nein | Das Fahrrad (siehe unten) |
| `einstellungen` | Objekt | nein | Fahrtage und Jahresziele (ab Version 3), Wetter (ab Version 4), Hinweis für heute (ab Version 5, Schalter ab Version 7), Anzeigedauer von „Rückgängig“ (ab Version 15); fehlt das Feld, gelten die Standardwerte |
| `vorlagen` | Liste | nein | Vorlagen in Anzeigereihenfolge |
| `eintraege` | Liste | nein | Kilometer-Einträge |
| `abwesenheiten` | Liste | nein | Abwesenheiten (ab Version 14, siehe unten) |
| `zusatzFahrtage` | Liste von Daten | nein | Zusätzliche Fahrtage (ab Version 15, siehe unten); fehlt das Feld, gilt `[]` |
| `tagesplaene` | Liste | nein | Tagespläne (ab Version 16, siehe unten); fehlt das Feld, gilt `[]` |
| `wartungsarten` | Liste | nein | Aufträge und Aufgaben; fehlt das Feld, werden die Standard-Wartungsarten angelegt |
| `auftraege` | Liste | nein | Geplante und erledigte Aufträge mit ihren Positionen (ab Version 8) |
| `maengel` | Liste | nein | Mängelliste (ab Version 2) |
| `wartungsprotokoll`, `termine` | Liste | nein | Nur bis Version 7: durchgeführte Wartungen und geplante Termine; werden beim Einlesen zu `auftraege` (siehe „Versionen“) |

Allgemeine Regeln:

- **Datum** immer als Text im Format `"JJJJ-MM-TT"`, z. B. `"2025-03-17"`.
- **Kilometer** als Zahl mit **Punkt** (JSON-Regel), z. B. `12.5`, nicht
  `"12,5"`. Alle km-Werte müssen ≥ 0 sein.
- **Texte** in Anführungszeichen. Optionale Texte dürfen fehlen, `""` oder
  `null` sein.
- **`id`-Felder** sind beliebige eindeutige Texte. Bei Vorlagen, Einträgen,
  Abwesenheiten, Aufträgen, Positionen und Mängeln dürfen sie fehlen, die App
  vergibt dann eigene.
- **Ja/Nein-Merkmale** (`arbeitsweg`, `einmalig`, `aktiv`) als `true` oder
  `false`; fehlt das Feld, gilt `false`. Ausnahme sind die Schalter
  `hinweisHeuteAn` und `abfahrtAn` (ab Version 7): Fehlen sie, gilt `true`.
- **Optionale Felder ohne Wert** (`terminZeit`, `vorlauf`, `imKalender` …)
  dürfen fehlen oder `null` sein.
- **Uhrzeiten** als Text im Format `"HH:MM"`, z. B. `"06:00"`.

### `kurzinfo` (nur in der Sicherungsdatei)

Steht am Anfang der Datei, damit man den Inhalt auch ohne App erkennt. „Sicherung
prüfen“ vergleicht sie mit dem Inhalt der Datei.

| Feld | Typ | Bedeutung |
|---|---|---|
| `zeitpunkt` | Text | Zeitpunkt der Sicherung (ISO 8601, UTC), z. B. `"2026-10-25T14:03:00.000Z"` |
| `appVersion` | Text | App-Version, mit der gesichert wurde, z. B. `"4b"` |
| `eintraege` | Zahl | Anzahl der Einträge |
| `kmSumme` | Zahl | Summe der km aller Einträge |
| `kmStand` | Zahl oder `null` | Kilometerstand (Start-Kilometerstand + Einträge ab dem Startdatum) |
| `wartungen` | Zahl | Anzahl der erledigten Aufträge (bis Version 7: der Einträge im Wartungsprotokoll; „Sicherung prüfen“ vergleicht bei älteren Dateien damit) |
| `maengel` | Zahl | Anzahl der Mängel |

### `einstellungen` (ab Version 3)

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `fahrtage` | Liste von Zahlen | nein | Übliche Fahrtage, 1 = Montag … 7 = Sonntag; Standard `[1, 2, 5]` (Mo, Di, Fr). Für den Hinweis auf Fahrtage ohne Eintrag und die längste Serie; `[]` = keine |
| `jahresziele` | Liste | nein | Jahresziele, je Jahr höchstens eines: `{ "jahr": 2026, "km": 5000 }` (km > 0) |
| `hinweisHeuteAn` | `true`/`false` | nein | Schalter „Hinweis schon am selben Tag“ (ab Version 7); Standard `true`. `false` = der heutige Fahrtag zählt erst ab dem nächsten Tag als „ohne Eintrag“ |
| `hinweisHeuteAb` | Uhrzeit | nein | Ab dieser Uhrzeit zählt der heutige Fahrtag schon als „ohne Eintrag“, wenn `hinweisHeuteAn` `true` ist (ab Version 5); Standard `"18:00"`. Ab Version 7 immer eine Uhrzeit (bis Version 6: `null` = erst ab dem nächsten Tag) |
| `rueckgaengigSekunden` | Zahl | nein | So lange steht eine Meldung mit „Rückgängig“ da (ab Version 15): `5`, `8`, `12`, `20` oder `30`; Standard `12`. Andere Werte werden abgelehnt |
| `wetter` | Objekt | nein | Orte, Wegpunkte, Fahrzeiten und Regeln für den Reiter Wetter (ab Version 4, siehe unten); fehlende Teile bekommen die Standardwerte |

### `einstellungen.wetter` (ab Version 4)

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `wohnort` | Ort oder `null` | nein | Wohnort; Beginn der Hinfahrt |
| `arbeitsort` | Ort oder `null` | nein | Arbeitsort; aus Wohnort, Wegpunkten und Arbeitsort ergeben sich die Teilstrecken für den Wind |
| `weitererOrt` | Ort mit `aktiv` oder `null` | nein | z. B. Urlaub; `aktiv: true` = der Reiter Wetter zeigt das Wetter dort als weitere Auswahl (heute und morgen, ohne Hin- und Rückfahrt), die Übersicht in einer Zeile |
| `wegpunkte` | Liste von Orten | nein | Ab Version 6: höchstens 3 Wegpunkte in Fahrtrichtung der Hinfahrt (Wohnort → Arbeitsort); Standard `[]`. Sie zählen nur, wenn Wohn- und Arbeitsort festgelegt sind |
| `windTeilstrecken` | Liste von `true`/`false` | nein | Ab Version 6: je Teilstrecke (Wohnort → Wegpunkt 1 → … → Arbeitsort, also eine mehr als Wegpunkte), ob sie für den Wind zählt; Standard `[true]`. Fehlt das Feld, zählen alle |
| `ortAusserhalb` | – | – | Nur Version 7 bis 11: Wetter außerhalb der Fahrten (Ansicht „Jetzt“) am Wohnort oder am aktuellen Standort. Ab Version 12 entfallen; die Umwandlung entfernt das Feld (eine ältere Datei mit beliebigem Wert lässt sich weiter importieren) |
| `hinfahrt` | Fahrzeit | nein | Standard `{ "von": "06:00", "bis": "07:00", "abfahrtAn": true, "abfahrt": "06:00", "dauer": 60 }` |
| `rueckfahrt` | Fahrzeit | nein | Standard `{ "von": "16:00", "bis": "17:00", "abfahrtAn": true, "abfahrt": "16:00", "dauer": 60 }`; nach `bis` (ggf. verschoben) zeigt der Reiter Wetter den nächsten Fahrtag; `bis` am Vortag ist zugleich die Grenze für „vorläufig“ |
| `geschwindigkeit` | Zahl 5–40 oder `null` | nein | Ab Version 11: eigene Fahrgeschwindigkeit in km/h für „gefühlt beim Fahren“; `null` (Standard) = automatisch aus der ersten Vorlage mit Arbeitsweg (je Richtung die Hälfte) und der `dauer` der Fahrt, ohne solche Vorlage 15 km/h |
| `ampel` | Objekt | nein | Grenzen der Ampel (siehe unten) |
| `kleidung` | Objekt | nein | Kleidungsregeln (siehe unten) |

**Ort:** `{ "name": "Musterdorf", "lat": 51.0, "lon": 10.0 }`. `name` ist ein
Text zur Anzeige, `lat` (−90 bis 90) und `lon` (−180 bis 180) sind Grad und
werden beim Einlesen auf 4 Nachkommastellen gerundet (ca. 10 m; bis Version 4: 2,
Version 5 und 6: 3). Beim weiteren Ort kommt `"aktiv": true` oder `false` dazu.
Wegpunkte sind Orte ohne `aktiv`, ab Version 17 mit `id` (Text, eindeutig; fehlt
sie, vergibt die App `"wp1"` …). Daran hängt die Zuordnung in
`vorlagen[].zwischenziel.wegpunkte`; die Kennung eines gelöschten Wegpunkts wird
nicht wieder vergeben.

**Fahrzeit:**

| Feld | Typ | Bedeutung |
|---|---|---|
| `von`, `bis` | Uhrzeit | Zeitraum der Fahrt (`von` vor `bis`); dafür gelten Ampel, Kleidung und Wind |
| `abfahrtAn` | `true`/`false` | ab Version 7: Schalter „Übliche Abfahrt“; fehlt das Feld, gilt `true`. `false` = keine übliche Abfahrt, dann nennt die App die beste Abfahrt und die zu meidende Zeit |
| `abfahrt` | Uhrzeit | übliche Abfahrt für „Abfahrt 15:45 statt 16:00“, wenn `abfahrtAn` `true` ist. Ab Version 7 immer eine Uhrzeit (bis Version 6: `null` = keine) |
| `dauer` | ganze Zahl 5–240 | Dauer der Fahrt in Minuten, für das beste Abfahrtsfenster |

**`ampel`** (Vorschlagswerte; jedes fehlende Feld bekommt den Standardwert;
ab Version 5 muss `gelbBoeen` kleiner als `rotBoeen` und `gelbNiederschlag`
kleiner als `rotStarkregen` sein):

| Feld | Standard | Bedeutung |
|---|---|---|
| `rotBoeen` | `60` | rot ab Böen in km/h |
| `rotStarkregen` | `5` | rot ab Niederschlag in mm/h |
| `rotWarnstufe` | `2` | rot ab dieser Stufe einer amtlichen Warnung (1–4); Gewitter und Glätte sind immer rot |
| `gelbRegenWahrscheinlichkeit` | `50` | gelb ab Regenwahrscheinlichkeit in % |
| `gelbNiederschlag` | `0.5` | gelb ab Niederschlag in mm/h |
| `gelbBoeen` | `40` | gelb ab Böen in km/h |
| `gelbTemperatur` | `0` | gelb unter dieser Temperatur in °C |
| `glaetteTemperatur` | `1` | Glätte möglich bis zu dieser Lufttemperatur in °C (dazu nass) |

**`kleidung`** (ab Version 6):

| Feld | Typ | Bedeutung |
|---|---|---|
| `stufen` | Liste | von warm nach kalt, mindestens zwei (siehe unten). Die letzte Stufe hat `"ab": null` und gilt darunter; die Untergrenzen müssen abnehmen |
| `regen` | Liste | Regenzusatz ab einer Regenwahrscheinlichkeit, aufsteigend (jede Schwelle nur einmal): `{ "ab": 60, "bereiche": { "beine": "Regenhose", "fuesse": "Gamaschen" } }`; mindestens ein Bereich ausgefüllt |
| `rueckmeldung` | `true`/`false` | Schalter „Rückmeldung zur Kleidung“: Karte „Wie war die Kleidung?“ und Knöpfe in den Einträgen; Standard `true`. Gespeicherte Rückmeldungen bleiben auch bei `false` |
| `grundlage` | `"fahrt"` oder `"gefuehlt"` | Ab Version 11: Umschalter „Stufe wählen nach“: `"fahrt"` (Standard) = gefühlt beim Fahren, `"gefuehlt"` = gefühlte Temperatur von Open-Meteo |
| `protokoll` | Liste | Ab Version 11: Änderungsprotokoll der Kleidung in zeitlicher Reihenfolge (siehe unten); Standard `[]` |

**Stufe:**

| Feld | Typ | Bedeutung |
|---|---|---|
| `id` | Text | eindeutige Kennung; neue Stufen bekommen eine eigene. Gespeichertes Wetter und Rückmeldungen verweisen darauf |
| `ab` | Zahl oder `null` | die Stufe gilt ab dieser Temperatur (°C; ab Version 11 je nach `grundlage` gefühlt beim Fahren bzw. gefühlt); `null` bei der letzten Stufe |
| `bereiche` | Objekt | Kleidung je Körperbereich: `kopf`, `hals`, `haende`, `oberkoerper`, `beine`, `fuesse`, je ein Text (mehrere Teile mit Komma); fehlend oder `""` = nichts; mindestens ein Bereich ausgefüllt |
| `haendeBeiRegen` | Text oder `null` | gilt statt `haende`, sobald ein Regenzusatz greift; `null` = wie `haende` |

**Eintrag im Protokoll** (ab Version 11):

| Feld | Typ | Bedeutung |
|---|---|---|
| `zeitpunkt` | Text | Zeitpunkt der Änderung (ISO 8601) |
| `art` | `"stufe"`, `"grundlage"` oder `"regen"` | geändert wurde eine Stufe, der Umschalter bzw. ein Regenzusatz |
| `stufe` | Text oder `null` | bei `"stufe"`: `id` der Stufe (darf eine inzwischen entfernte sein), sonst `null` |
| `vorher`, `nachher` | Objekt, Text oder `null` | Inhalt vor und nach der Änderung: bei einer Stufe `{ "ab", "bereiche", "haendeBeiRegen" }`, beim Regenzusatz `{ "ab", "bereiche" }`, `null` = neu bzw. entfernt (nicht beide); beim Umschalter `"fahrt"` bzw. `"gefuehlt"` |
| `auchBetroffen` | Liste von Texten | bei `"stufe"`: `id`s der Stufen, deren Temperaturbereich sich dadurch mit verschoben hat (z. B. die Stufe unter einer geänderten Grenze); fehlt das Feld, gilt `[]` |

Die Rückmeldungen einer Stufe zählen ab ihrer letzten Änderung: Einträge
mit `"stufe"` für diese Stufe oder mit ihr in `auchBetroffen` und jeder
Eintrag `"grundlage"`; Änderungen am Regenzusatz zählen nicht.

Standard-Stufen (ab Version 6): `stufe1` ab 20, `stufe2` ab 15, `stufe3` ab 11,
`stufe4` ab 7 (mit `haendeBeiRegen` „Übergangshandschuhe“), `stufe5` ab 3,
`stufe6` ab −1, `stufe7` ab −6, `stufe8` darunter, Kleidung wie in der Tabelle
unter „Wetter“; Regenzusatz: ab 40 % Regenjacke (Oberkörper), ab 60 % Regenhose
(Beine) und Gamaschen (Füße).

Bis Version 5 hatte jede Stufe statt `bereiche` und `haendeBeiRegen` einen
`text` und eine `korrektur` (Verschiebung durch Rückmeldungen, ganze Zahl −5 bis
5; die Stufe galt ab `ab` + `korrektur`), der Regenzusatz einen `text` und es
gab keinen Schalter `rueckmeldung`. Standard in Version 5: `kurz` ab 20, `duenn`
ab 15, `jacke` ab 11, `kuehl` ab 7, `kalt` ab 3, `frost` ab −2, `eis` darunter;
Regenjacke ab 40 %, Regenhose ab 60 %. (Bis Version 4: `kurz` ab 18, `duenn` ab
12, `jacke` ab 6, `kalt` ab 0, `frost` darunter.)

### `fahrrad`

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `name` | Text | ja | Name des Fahrrads |
| `startdatum` | Datum | ja | Ab diesem Tag (einschließlich) werden Einträge gezählt |
| `startKm` | Zahl | ja | Kilometerstand zu Beginn des Startdatums |
| `rahmennummer` | Text | nein | Rahmennummer (ab Version 2) |
| `beschreibung` | Text | nein | Beschreibung, mehrzeilig, z. B. Farbe, Modell (ab Version 2) |

### `vorlagen[]`

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `id` | Text | nein | Eindeutige Kennung |
| `name` | Text | ja | Name der Strecke |
| `km` | Zahl | ja | Gesamt-km für den Tag |
| `arbeitsweg` | `true`/`false` | nein | Strecke zur Arbeit (ab Version 3); wird beim Erfassen in den Eintrag übernommen |
| `zeiten` | Objekt | nein | Ab Version 16: Zeiten für das Wetter, `{ "hinfahrt": …, "rueckfahrt": … }`; je Fahrt `null` (wie Arbeit, Standard) oder eine Liste mit einem Teil `{ "abfahrt": "HH:MM", "dauer": Minuten }` (5 bis 240, Ende vor Mitternacht); die Rückfahrt ab Version 17 auch mit zwei Teilen (mit Unterbrechung), Teil 1 endet spätestens mit Beginn von Teil 2. Ohne `arbeitsweg` werden sie beim Einlesen auf `null` gesetzt; bei der ersten Vorlage mit Arbeitsweg gelten sie nicht |
| `zwischenziel` | Objekt oder `null` | nein | Ab Version 17: Ort des Termins bei einer Rückfahrt mit zwei Teilen, `{ "name", "lat", "lon", "wegpunkte" }`; `wegpunkte` ordnet der `id` eines Wegpunkts `"vor"`, `"nach"` (dem Termin) oder `"nicht"` zu, ohne Angabe gilt `"nach"`, unbekannte Kennungen bleiben ohne Wirkung. Standard `null`. Ohne zwei Teile ist es kein Fehler, es wird nur nicht verwendet |

Ob Hin- und Rückfahrt zueinander passen, hängt auch von den Einstellungen ab und
ist kein Fehler der Datei (dann gelten die Zeiten von Arbeit).

### `eintraege[]`

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `id` | Text | nein | Eindeutige Kennung |
| `datum` | Datum | ja | **Pro Datum nur ein Eintrag** |
| `km` | Zahl | ja | Gefahrene Kilometer; `0` = keine Fahrt |
| `vorlage` | Text | nein | Name der verwendeten Vorlage (nur zur Anzeige) |
| `notiz` | Text | nein | Notiz |
| `typ` | `"tag"` oder `"woche"` | nein | Standard `"tag"`. `"woche"` = importierte Wochensumme, Datum = Montag der Woche bzw. erster Fahrtag |
| `arbeitsweg` | `true`/`false` | nein | Fahrt zur Arbeit (ab Version 3); beim Erfassen aus der Vorlage übernommen. Zählt für die Arbeitstage in der Statistik |
| `wetter` | Objekt oder `null` | nein | Wetter der Hin- und Rückfahrt an diesem Tag (ab Version 4, siehe unten); `null` = keins. Nur bei `"typ": "tag"`. Ändert sich das Datum des Eintrags, gilt es nicht mehr und wird für das neue Datum neu bestimmt |

### `eintraege[].wetter` (ab Version 4)

Seit Release 4b gefüllt, nur bei Einträgen mit `"arbeitsweg": true` und mehr
als 0 km: beim Speichern aus der Vorhersage, mit „Wetter nachtragen …“ aus dem
Rückblick. `ampel` kommt nur aus den Wetterwerten, ohne amtliche Warnungen. Die
Werte sind die ungünstigsten an Wohnort, Wegpunkten und Arbeitsort.

| Feld | Typ | Bedeutung |
|---|---|---|
| `quelle` | `"vorhersage"` oder `"rueckblick"` | aus der Vorhersage übernommen bzw. nachträglich für einen vergangenen Tag geholt |
| `stand` | Text | Zeitpunkt der Daten (ISO 8601) |
| `hin`, `rueck` | Objekt oder `null` | je Fahrt: `temperatur` (niedrigste, °C), `gefuehlt` (niedrigste gefühlte, °C), `niederschlag` (Summe, mm, ≥ 0), `regenWahrscheinlichkeit` (höchste, 0–100 oder `null`), `wind` (Mittel, km/h), `boeen` (höchste, km/h), `ampel` (`"gruen"`, `"gelb"`, `"rot"`), `kleidung` (`id` der empfohlenen Kleidungsstufe oder `null`), `empfehlung` (ab Version 6: die tatsächlich empfohlene Kleidung je Bereich wie bei `bereiche` einer Stufe, mit Zwiebelprinzip, oder `null`), `regenkleidung` (ab Version 6: `true`, wenn ein Regenzusatz galt; fehlt das Feld, gilt `false`), `rueckmeldung` (`"zu-warm"`, `"passte"`, `"zu-kalt"`, ab Version 14 auch `"gemischt"`, oder `null`; wird je Stufe ausgewertet); ab Version 11 dazu die Werte „beim Fahren“, ab Version 12 Zeitfenster und Abfahrt, ab Version 13 Bereiche und Kommentar zur Rückmeldung (siehe unten) |

**Werte „beim Fahren“ je Fahrt** (ab Version 11; jedes Feld darf fehlen oder
`null` sein, z. B. bei Wetter von vor 5d):

| Feld | Typ | Bedeutung |
|---|---|---|
| `beimFahren` | Zahl | gefühlt beim Fahren im kältesten 15-Minuten-Schritt (°C); `gefuehlt` daneben ist der Wert „im Stehen“ (Name in der Oberfläche seit 5g) |
| `luftfeuchte` | Zahl 0–100 | relative Luftfeuchte, Mittel der Fahrt (%) |
| `windRichtung` | Zahl 0–360 | Richtung, aus der der Wind kommt, Mittel der Fahrt (Grad) |
| `windAnteil` | Objekt | `{ "gegen", "seite", "ruecken" }`: Anteile der Länge der Teilstrecken, die für den Wind zählen, mit Gegen-, Seiten- und Rückenwind im kältesten Schritt (je 0–1, zusammen 1); `null` ohne Strecke oder ohne zählende Teilstrecke |
| `teilstrecken` | Liste | je Teilstrecke im kältesten Schritt `{ "laenge" (km Luftlinie), "kurs" (Fahrtrichtung, Grad), "zaehlt" (für den Wind), "wind" (km/h in 10 m), "richtung" (Grad oder null), "luftstrom" (km/h am Körper), "beimFahren" (°C) }`; `null` ohne Strecke |
| `geschwindigkeit` | Zahl 5–40 | Fahrgeschwindigkeit (km/h) |
| `grundlage` | `"fahrt"` oder `"gefuehlt"` | wonach die Stufe tatsächlich gewählt wurde; bei Wetter von vor 5d `"gefuehlt"` |
| `empfohlenAm` | Text | Zeitpunkt der Empfehlung (ISO 8601); `null` = vor 5d (zählt als „vor 5d“) |

„Wetter nachtragen“ ergänzt bei Rückblick-Wetter von vor 5d nur `beimFahren`
bis `geschwindigkeit`; `grundlage` und `empfohlenAm` bleiben.

**Zeitfenster und Abfahrt je Fahrt** (ab Version 12; jedes Feld darf fehlen
oder `null` sein, z. B. bei Wetter von vor 5e – dann galt die Fahrzeit aus den
damaligen Einstellungen):

| Feld | Typ | Bedeutung |
|---|---|---|
| `von`, `bis` | Uhrzeit `"HH:MM"` | Zeitfenster, für das das Wetter berechnet wurde (nach „Abfahrt heute ändern …“ das verschobene); nur beide oder keins, `von` vor `bis` |
| `abfahrt` | Uhrzeit | tatsächliche Abfahrt; `null` ohne übliche Abfahrt und ohne Verschiebung |
| `geplanteAbfahrt` | Uhrzeit | nur nach „Abfahrt heute ändern …“ (bis 5h „Heute später los …“): die geplante Abfahrt (übliche Abfahrt, ohne sie der Beginn der Fahrzeit); sonst `null`. Nur zusammen mit `abfahrt` |

„Wetter nachtragen“ rechnet mit dem gespeicherten Zeitfenster; ohne es (vor 5e)
mit der Fahrzeit aus den Einstellungen.

**Bereiche und Kommentar zur Rückmeldung je Fahrt** (ab Version 13, die
Bereiche ab Version 14 als Objekt; fehlt ein Feld, gilt es als leer):

| Feld | Typ | Bedeutung |
|---|---|---|
| `rueckmeldungBereiche` | Objekt | ab Version 14: je Körperbereich das Urteil, `{ "fuesse": "zu-kalt", "oberkoerper": "zu-warm", "kopf": "passte" }`; Schlüssel `"kopf"`, `"hals"`, `"haende"`, `"oberkoerper"`, `"beine"`, `"fuesse"`, Werte `"passte"`, `"zu-kalt"`, `"zu-warm"`; ein fehlender Bereich = keine Angabe; beim Einlesen in dieser Reihenfolge; leer `{}`. In Version 13 eine Liste der Bereiche, an denen es zu warm bzw. zu kalt war |
| `rueckmeldungKommentar` | Text | freier Kommentar, einzeilig, höchstens 200 Zeichen (ohne Leerzeichen am Rand); leer `""` |

Mit Angaben in `rueckmeldungBereiche` muss `rueckmeldung` das daraus
abgeleitete Urteil sein: nur `"zu-kalt"` → `"zu-kalt"`, nur `"zu-warm"` →
`"zu-warm"`, beides → `"gemischt"`, sonst (mindestens ein `"passte"`) →
`"passte"`. Ohne Angaben (Rückmeldungen von vor 5g) ist jedes Urteil außer
`"gemischt"` möglich. Den Kommentar gibt es ab Version 14 bei jedem Urteil, auch
ohne (in Version 13 nur bei `"zu-warm"` oder `"zu-kalt"`). „Neu berechnen“ nach
„Abfahrt heute ändern …“ und „Wetter nachtragen“ behalten beides wie die
Rückmeldung. Seit 5i behält „Neu berechnen“ beim Nachpflegen nach Beginn der
Fahrt außerdem `kleidung`, `empfehlung`, `regenkleidung`, `grundlage` und
`empfohlenAm`; neu sind dann nur die Wetterwerte, die Werte „beim Fahren“,
`geschwindigkeit` und Zeitfenster und Abfahrt.

**Rückfahrt mit Unterbrechung** (ab Version 17): Bei `rueck` steht
`unterbrechung`, sonst `null` (Standard; bei `hin` gibt es das Feld nicht).

| Feld | Typ | Bedeutung |
|---|---|---|
| `zwischenziel` | `true`/`false` | ob die Strecke über ein Zwischenziel führte (Ortsnamen und Koordinaten speichert der Eintrag nicht) |
| `massgeblich` | Objekt | `{ "stufe": [2], "regen": [2] }`: Nummern der Teile, nach denen sich Stufe und Regenzeug richteten (`[1, 2]` = beide, `[]` = keine Angabe) |
| `teile` | Liste | genau zwei Teile mit den Wetterwerten, den Werten „beim Fahren“, `geschwindigkeit`, `von`, `bis` (beide Pflicht), `abfahrt` und `geplanteAbfahrt` wie oben |

Kleidung, Empfehlung und Rückmeldung stehen nur an `rueck` selbst. Die Werte dort
sind aus den Teilen abgeleitet (Temperaturen: niedrigste, Niederschlag: Summe,
Regenwahrscheinlichkeit und Böen: höchste, Wind: Mittel nach Dauer, Ampel:
schlechtere, Windlage und Teilstrecken: kälterer Teil, `von` von Teil 1, `bis` von
Teil 2). Passen sie nicht zu den Teilen, ist das **kein Fehler**: Die Daten bleiben
unverändert, Anzeige und Statistik richten sich nach den Teilen. Gekürztes Beispiel
(je Teil fehlen hier die Werte „beim Fahren“):

```json
"rueck": { "temperatur": 1, "gefuehlt": -3, "niederschlag": 1.2, "regenWahrscheinlichkeit": 80, "wind": 14,
  "boeen": 42, "ampel": "gelb", "kleidung": "stufe4", "regenkleidung": true, "rueckmeldung": "passte",
  "von": "16:00", "bis": "18:10", "abfahrt": "16:00", "geplanteAbfahrt": null,
  "unterbrechung": { "zwischenziel": true, "massgeblich": { "stufe": [2], "regen": [2] }, "teile": [
    { "temperatur": 9, "gefuehlt": 6, "niederschlag": 0, "regenWahrscheinlichkeit": 10, "wind": 12, "boeen": 24,
      "ampel": "gruen", "von": "16:00", "bis": "16:40", "abfahrt": "16:00", "geplanteAbfahrt": null },
    { "temperatur": 1, "gefuehlt": -3, "niederschlag": 1.2, "regenWahrscheinlichkeit": 80, "wind": 16, "boeen": 42,
      "ampel": "gelb", "von": "17:30", "bis": "18:10", "abfahrt": "17:30", "geplanteAbfahrt": null }] } }
```

### `abwesenheiten[]` (ab Version 14)

Zeiträume ohne Fahrt (Urlaub, Dienstreise, krank …), nach dem Beginn sortiert.

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `id` | Text | nein | Eindeutige Kennung |
| `von` | Datum | ja | erster Tag |
| `bis` | Datum | ja | letzter Tag (einschließlich), nicht vor `von`; höchstens 366 Tage |
| `grund` | `"urlaub"`, `"dienstreise"`, `"krank"`, `"sonstiges"` oder `null` | nein | `null` (Standard) = ohne Angabe |

Zwei Abwesenheiten dürfen sich nicht überschneiden (auch nicht an einem Tag);
aneinander angrenzende sind erlaubt.

### `zusatzFahrtage` (ab Version 15)

Einzelne Tage, die einmalig Fahrtag sind, als Liste von Daten (Texte ohne
`id`), z. B. `["2026-12-23"]`. Die App speichert sie aufsteigend sortiert; beim
Einlesen darf die Reihenfolge beliebig sein. Ein ungültiges oder doppeltes
Datum wird abgelehnt. Vergangene Tage bleiben erhalten, damit die Serie stimmt.

### `tagesplaene[]` (ab Version 16)

Was an einem Datum geplant ist, nach Datum sortiert, je Datum höchstens ein Plan.
„Arbeit“ ohne verschobene Abfahrt braucht keinen. Vergangene Pläne bleiben.

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `datum` | Datum | ja | Tag, für den der Plan gilt; doppelt wird abgelehnt |
| `art` | `"arbeit"`, `"vorlage"` oder `"andere"` | ja | `"arbeit"` speichert die App nur mit verschobener Abfahrt |
| `vorlageId` | Text oder `null` | bei `"vorlage"` | `id` der geplanten Vorlage. Eine unbekannte ist kein Fehler: Dann gilt Arbeit |
| `zeiten` | Objekt oder `null` | bei `"andere"` | wie bei den Vorlagen, für beide Fahrten je ein Teil, für die Rückfahrt ab Version 17 auch zwei (ohne Ort) |
| `verschoben` | Objekt | nein | `{ "hinfahrt": …, "rueckfahrt": …, "rueckfahrt2": … }`: verschobene Abfahrt als Uhrzeit oder `null` (wie geplant); `rueckfahrt` ist bei zwei Teilen Teil 1, `rueckfahrt2` (ab Version 17) Teil 2. Passt sie nicht zu den Zeiten, bleibt sie gespeichert, gilt aber nicht |

### `wartungsarten[]`

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `id` | Text | ja | Eindeutige Kennung, wird von Aufträgen, Positionen und Zuordnungen verwendet |
| `name` | Text | ja | z. B. `"Große Inspektion"`, `"Bremsbeläge wechseln"` |
| `typ` | `"auftrag"` oder `"aufgabe"` | ja | Ab Version 8: Auftrag (mit Termin, z. B. Inspektion, Reparatur) oder Aufgabe (Position in einem Auftrag) |
| `intervallMonate` | ganze Zahl ≥ 1 oder `null` | nein | Intervall in Monaten |
| `intervallKm` | Zahl > 0 oder `null` | nein | Intervall in km (ausgewertet ab Version 3); mit `intervallMonate` gilt, was zuerst erreicht wird. Bei einem Auftrag mit Zeitfenster nur ein Hinweis |
| `fensterVon` | Monat 1–12 oder `null` | nein | Beginn des jährlichen Zeitfensters (ab Version 2); nur bei Aufträgen |
| `fensterBis` | Monat 1–12 oder `null` | nein | Ende des Zeitfensters; nur zusammen mit `fensterVon`, `fensterVon` ≤ `fensterBis` |
| `gueltigAbJahr` | Jahreszahl oder `null` | nein | Nur mit Zeitfenster: vor diesem Jahr keine Fälligkeit; `null` = sofort gültig |
| `einmalig` | `true`/`false` | nein | Einmaliger Auftrag (ab Version 3); nach der ersten Erledigung erledigt. Nicht mit Zeitfenster, nicht bei Aufgaben |
| `bauteil` | Text oder `null` | nein | Ab Version 8, nur bei Aufgaben: Bauteil, z. B. `"Bremse vorn"`; `""` wird zu `null` |
| `zuordnung` | Text oder `null` | bei Aufgaben | Ab Version 8: Standard-Zuordnung einer Aufgabe, `"naechste-inspektion"` oder die `id` einer Wartungsart mit `"typ": "auftrag"`; bei Aufträgen `null` |

Auftrag mit Fälligkeit = Intervall, Zeitfenster oder `einmalig`; sonst (z. B.
Reparatur) wird er bei Bedarf angelegt. Die Standard-Wartungsarten (ab Version
8) haben die IDs `erstinspektion`, `kleine-inspektion`, `grosse-inspektion`,
`reparatur` und `eigenleistung`.

### `auftraege[]` (ab Version 8)

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `id` | Text | nein | Eindeutige Kennung |
| `wartungsartId` | Text | ja | `id` einer Wartungsart mit `"typ": "auftrag"`. Je Auftrag mit Fälligkeit höchstens ein geplanter Auftrag |
| `status` | `"geplant"` oder `"erledigt"` | ja | |
| `termin` | Datum oder `null` | nein | Nur bei geplanten Aufträgen: Termin |
| `terminZeit` | Uhrzeit `"HH:MM"` oder `null` | nein | Ab Version 9, nur zusammen mit einem Termin: Uhrzeit des Termins; `null` = ganztägig |
| `vorlauf` | ganze Zahl 1–240 oder `null` | nein | Ab Version 10, nur zusammen mit `terminZeit`: Vorlaufzeit für die Anfahrt in Minuten; der Kalendereintrag beginnt so viel früher |
| `imKalender` | Objekt oder `null` | nein | Ab Version 10, nur bei geplanten Aufträgen: der zuletzt mit „Im Kalender öffnen“ übernommene Termin `{ "termin": Datum, "terminZeit": Uhrzeit oder null, "vorlauf": Zahl oder null }` (`vorlauf` nur mit `terminZeit`). Weicht der Termin davon ab, weist die App auf den alten Eintrag im Kalender hin. Darf auch stehen, wenn der Termin inzwischen entfernt ist |
| `werkstatt` | Text | nein | Werkstatt |
| `datum` | Datum oder `null` | bei erledigten | Datum der Erledigung; bei geplanten `null` |
| `kmStand` | Zahl oder `null` | nein | Nur bei erledigten: Kilometerstand bei der Erledigung |
| `kmManuell` | `true`/`false` | nein | `true` = Wert von Hand eingetragen; `false` = App berechnet ihn selbst. Fehlt das Feld, gilt ein vorhandener `kmStand` als von Hand eingetragen |
| `notiz` | Text | nein | Durchgeführte Arbeiten / Notiz |
| `positionen` | Liste | nein | Positionen (siehe unten); bei geplanten nur die ausdrücklich zugeordneten, bei erledigten der beim Abschluss angezeigte Stand |
| `ausgeschlossen` | Liste von Texten | nein | Nur bei geplanten: `id`s von Aufgaben, die aus diesem Auftrag entfernt wurden (die Standard-Zuordnung nimmt sie dort nicht auf) |

**Position:**

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `id` | Text | nein | Eindeutige Kennung |
| `art` | `"aufgabe"` oder `"mangel"` | ja | |
| `wartungsartId` | Text | bei Aufgaben | `id` einer Wartungsart mit `"typ": "aufgabe"`; je Auftrag einmal, in höchstens einem geplanten Auftrag |
| `mangelId` | Text | bei Mängeln | `id` eines Mangels; je Auftrag einmal, in höchstens einem geplanten Auftrag (nur offene Mängel) und mit höchstens einem Auftrag erledigt |
| `status` | `"offen"`, `"erledigt"` oder `"nicht-gemacht"` | ja | Im geplanten Auftrag `"offen"`, im erledigten `"erledigt"` oder `"nicht-gemacht"`. Ein Mangel mit `"erledigt"` muss selbst erledigt sein |
| `notiz` | Text | nein | Notiz zur Position |

Die Aufgaben, die nur nach der Standard-Zuordnung zu einem geplanten Auftrag
gehören, stehen nicht in den Daten; die App berechnet sie bei jeder Anzeige.
Für Kosten und Belege kommen in einem späteren Release Felder an Auftrag und
Position dazu.

### `maengel[]`

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `id` | Text | nein | Eindeutige Kennung |
| `datum` | Datum | ja | Festgestellt am |
| `beschreibung` | Text | ja | Beschreibung des Mangels |
| `status` | `"offen"` oder `"erledigt"` | nein | Standard `"offen"` |
| `erledigtAm` | Datum oder `null` | nein | Nur bei `"erledigt"` |

Bis Version 7 gab es außerdem `protokollId` (der Protokolleintrag, mit dem der
Mangel erledigt wurde); ab Version 8 steht diese Verknüpfung als Position im
Auftrag.

**Bis Version 7** (wird beim Import umgewandelt): `wartungsprotokoll[]` mit
`id`, `datum`, `wartungsartId`, `werkstatt`, `kmStand`, `kmManuell`, `notiz` je
durchgeführter Wartung und `termine[]` mit `wartungsartId`, `datum`,
`werkstatt` (je Wartungsart höchstens ein Termin); die Wartungsarten hatten
noch keine Felder `typ`, `bauteil` und `zuordnung`.

### Beispiel (erfundene Werte)

```json
{
  "version": 17,
  "kurzinfo": { "zeitpunkt": "2025-03-01T18:00:00.000Z", "appVersion": "6c", "eintraege": 4,
                "kmSumme": 98, "kmStand": 198, "wartungen": 1, "maengel": 2 },
  "fahrrad": { "name": "Mein Rad", "startdatum": "2025-01-01", "startKm": 100,
               "rahmennummer": "AB 12345", "beschreibung": "Blau, 28 Zoll" },
  "einstellungen": {
    "fahrtage": [1, 2, 5],
    "jahresziele": [{ "jahr": 2025, "km": 3000 }],
    "hinweisHeuteAn": true,
    "hinweisHeuteAb": "18:00",
    "rueckgaengigSekunden": 12,
    "wetter": {
      "wohnort": { "name": "Musterdorf", "lat": 51.0004, "lon": 10.0012 },
      "arbeitsort": { "name": "Beispielstadt", "lat": 51.1, "lon": 10.2 },
      "weitererOrt": { "name": "Ferienort", "lat": 54.0, "lon": 9.0, "aktiv": false },
      "wegpunkte": [{ "id": "wp1", "name": "Brücke", "lat": 51.0305, "lon": 10.0705 }, { "id": "wp2", "name": "Ortsmitte", "lat": 51.06, "lon": 10.13 }],
      "windTeilstrecken": [true, false, true],
      "hinfahrt": { "von": "06:00", "bis": "07:00", "abfahrtAn": true, "abfahrt": "06:00", "dauer": 60 },
      "rueckfahrt": { "von": "16:00", "bis": "17:00", "abfahrtAn": false, "abfahrt": "16:00", "dauer": 60 },
      "geschwindigkeit": null,
      "ampel": { "rotBoeen": 60, "rotStarkregen": 5, "rotWarnstufe": 2, "gelbRegenWahrscheinlichkeit": 50,
                 "gelbNiederschlag": 0.5, "gelbBoeen": 40, "gelbTemperatur": 0, "glaetteTemperatur": 1 },
      "kleidung": {
        "stufen": [
          { "id": "stufe1", "ab": 20, "bereiche": { "oberkoerper": "T-Shirt", "beine": "kurze Hose", "fuesse": "Sneakersocken" },
            "haendeBeiRegen": null },
          { "id": "stufe2", "ab": 15, "bereiche": { "oberkoerper": "T-Shirt, leichter Pullover", "beine": "Hose", "fuesse": "Sneakersocken" },
            "haendeBeiRegen": null },
          { "id": "stufe4", "ab": 7, "bereiche": { "kopf": "leichte Mütze", "hals": "", "haende": "Unterziehhandschuhe",
            "oberkoerper": "2 T-Shirts, warmer Pullover", "beine": "Hose", "fuesse": "Socken" }, "haendeBeiRegen": "Übergangshandschuhe" },
          { "id": "s1a2b3c", "ab": null, "bereiche": { "kopf": "warme Mütze", "hals": "Schal", "haende": "Winterhandschuhe",
            "oberkoerper": "2 T-Shirts, warmer Pullover, Regenjacke als Windschutz", "beine": "Hose, Regenhose als Windschutz",
            "fuesse": "Socken, Gamaschen" }, "haendeBeiRegen": null }
        ],
        "regen": [{ "ab": 40, "bereiche": { "oberkoerper": "Regenjacke" } },
                  { "ab": 60, "bereiche": { "beine": "Regenhose", "fuesse": "Gamaschen" } }],
        "rueckmeldung": true,
        "grundlage": "fahrt",
        "protokoll": [
          { "zeitpunkt": "2025-01-18T19:30:00.000Z", "art": "stufe", "stufe": "s1a2b3c",
            "vorher": { "ab": null, "bereiche": { "kopf": "warme Mütze", "hals": "Schal", "haende": "Übergangshandschuhe",
              "oberkoerper": "2 T-Shirts, warmer Pullover, Regenjacke als Windschutz", "beine": "Hose, Regenhose als Windschutz",
              "fuesse": "Socken, Gamaschen" }, "haendeBeiRegen": null },
            "nachher": { "ab": null, "bereiche": { "kopf": "warme Mütze", "hals": "Schal", "haende": "Winterhandschuhe",
              "oberkoerper": "2 T-Shirts, warmer Pullover, Regenjacke als Windschutz", "beine": "Hose, Regenhose als Windschutz",
              "fuesse": "Socken, Gamaschen" }, "haendeBeiRegen": null }, "auchBetroffen": [] }
        ]
      }
    }
  },
  "vorlagen": [
    { "name": "Arbeit hin und zurück", "km": 10, "arbeitsweg": true },
    { "id": "v-termin", "name": "Arbeit + Termin", "km": 12, "arbeitsweg": true,
      "zeiten": { "hinfahrt": null, "rueckfahrt": [{ "abfahrt": "16:00", "dauer": 40 }, { "abfahrt": "17:30", "dauer": 40 }] },
      "zwischenziel": { "name": "Terminort", "lat": 51.09, "lon": 10.12, "wegpunkte": { "wp1": "nach", "wp2": "vor" } } },
    { "name": "Einkauf", "km": 3.5, "arbeitsweg": false }
  ],
  "eintraege": [
    { "datum": "2025-01-06", "km": 40, "typ": "woche", "notiz": "aus Excel" },
    { "datum": "2025-01-13", "km": 35.5, "typ": "woche" },
    { "datum": "2025-01-20", "km": 10, "vorlage": "Arbeit hin und zurück", "arbeitsweg": true,
      "wetter": { "quelle": "vorhersage", "stand": "2025-01-20T04:50:00.000Z",
        "hin": { "temperatur": 0.5, "gefuehlt": -2.5, "niederschlag": 0, "regenWahrscheinlichkeit": 10, "wind": 12,
                 "boeen": 25, "ampel": "gruen", "kleidung": "s1a2b3c",
                 "empfehlung": { "kopf": "warme Mütze", "hals": "Schal", "haende": "Winterhandschuhe",
                   "oberkoerper": "2 T-Shirts, warmer Pullover, Regenjacke als Windschutz", "beine": "Hose, Regenhose als Windschutz",
                   "fuesse": "Socken, Gamaschen" }, "regenkleidung": false, "rueckmeldung": "passte",
                 "beimFahren": -5.8, "luftfeuchte": 85, "windRichtung": 250,
                 "windAnteil": { "gegen": 0.6, "seite": 0.4, "ruecken": 0 },
                 "teilstrecken": [
                   { "laenge": 2.1, "kurs": 54, "zaehlt": true, "wind": 12, "richtung": 250, "luftstrom": 11.2, "beimFahren": -5.4 },
                   { "laenge": 2.5, "kurs": 80, "zaehlt": false, "wind": 12, "richtung": 251, "luftstrom": 10, "beimFahren": -4.9 },
                   { "laenge": 1.6, "kurs": 250, "zaehlt": true, "wind": 13, "richtung": 249, "luftstrom": 18.7, "beimFahren": -7.6 }],
                 "geschwindigkeit": 10, "grundlage": "fahrt", "empfohlenAm": "2025-01-20T04:50:12.000Z",
                 "von": "06:00", "bis": "07:00", "abfahrt": "06:00", "geplanteAbfahrt": null,
                 "rueckmeldungBereiche": { "kopf": "passte", "hals": "passte", "haende": "passte", "oberkoerper": "passte",
                   "beine": "passte", "fuesse": "passte" }, "rueckmeldungKommentar": "" },
        "rueck": { "temperatur": 9, "gefuehlt": 8.5, "niederschlag": 0.8, "regenWahrscheinlichkeit": 65, "wind": 18,
                   "boeen": 42, "ampel": "gelb", "kleidung": "stufe4",
                   "empfehlung": { "kopf": "leichte Mütze", "hals": "", "haende": "Übergangshandschuhe",
                     "oberkoerper": "T-Shirt, leichter Pullover, Regenjacke", "beine": "Hose, Regenhose", "fuesse": "Socken, Gamaschen" },
                   "regenkleidung": true, "rueckmeldung": "gemischt",
                   "beimFahren": null, "luftfeuchte": null, "windRichtung": null, "windAnteil": null, "teilstrecken": null,
                   "geschwindigkeit": null, "grundlage": "gefuehlt", "empfohlenAm": null,
                   "von": "17:30", "bis": "18:30", "abfahrt": "17:30", "geplanteAbfahrt": "16:00",
                   "rueckmeldungBereiche": { "kopf": "passte", "haende": "zu-kalt", "oberkoerper": "zu-warm", "fuesse": "zu-kalt" },
                   "rueckmeldungKommentar": "Unterziehhandschuhe unterwegs angezogen" } } },
    { "datum": "2025-01-21", "km": 12.5, "notiz": "Umweg" }
  ],
  "abwesenheiten": [
    { "id": "ab1", "von": "2025-02-10", "bis": "2025-02-21", "grund": "urlaub" },
    { "id": "ab2", "von": "2025-03-03", "bis": "2025-03-04", "grund": null }
  ],
  "zusatzFahrtage": ["2025-02-26"],
  "tagesplaene": [
    { "datum": "2025-02-28", "art": "vorlage", "vorlageId": "v-termin", "zeiten": null,
      "verschoben": { "hinfahrt": null, "rueckfahrt": "17:45" } },
    { "datum": "2025-03-03", "art": "andere", "vorlageId": null,
      "zeiten": { "hinfahrt": [{ "abfahrt": "07:00", "dauer": 50 }], "rueckfahrt": [{ "abfahrt": "15:00", "dauer": 50 }] },
      "verschoben": { "hinfahrt": null, "rueckfahrt": null } }
  ],
  "wartungsarten": [
    { "id": "grosse-inspektion", "name": "Große Inspektion", "typ": "auftrag", "intervallMonate": 12, "intervallKm": null,
      "fensterVon": 10, "fensterBis": 11, "gueltigAbJahr": null, "einmalig": false, "bauteil": null, "zuordnung": null },
    { "id": "kleine-inspektion", "name": "Kleine Inspektion", "typ": "auftrag", "intervallMonate": null, "intervallKm": 3000,
      "fensterVon": 3, "fensterBis": 4, "gueltigAbJahr": 2027, "einmalig": false, "bauteil": null, "zuordnung": null },
    { "id": "reparatur", "name": "Reparatur", "typ": "auftrag", "intervallMonate": null, "intervallKm": null,
      "fensterVon": null, "fensterBis": null, "gueltigAbJahr": null, "einmalig": false, "bauteil": null, "zuordnung": null },
    { "id": "eigenleistung", "name": "Eigenleistung", "typ": "auftrag", "intervallMonate": null, "intervallKm": null,
      "fensterVon": null, "fensterBis": null, "gueltigAbJahr": null, "einmalig": false, "bauteil": null, "zuordnung": null },
    { "id": "erstinspektion", "name": "Erstinspektion", "typ": "auftrag", "intervallMonate": 3, "intervallKm": 300,
      "fensterVon": null, "fensterBis": null, "gueltigAbJahr": null, "einmalig": true, "bauteil": null, "zuordnung": null },
    { "id": "kette", "name": "Kette wechseln", "typ": "aufgabe", "intervallMonate": 24, "intervallKm": 3000,
      "fensterVon": null, "fensterBis": null, "gueltigAbJahr": null, "einmalig": false, "bauteil": "Kette", "zuordnung": "naechste-inspektion" },
    { "id": "bremse-vorn", "name": "Bremsbeläge wechseln vorn", "typ": "aufgabe", "intervallMonate": null, "intervallKm": 2500,
      "fensterVon": null, "fensterBis": null, "gueltigAbJahr": null, "einmalig": false, "bauteil": "Bremse vorn", "zuordnung": "grosse-inspektion" }
  ],
  "auftraege": [
    { "id": "p1", "wartungsartId": "grosse-inspektion", "status": "erledigt", "termin": null, "terminZeit": null, "vorlauf": null, "imKalender": null,
      "werkstatt": "Beispiel-Werkstatt",
      "datum": "2025-01-15", "kmStand": 175.5, "kmManuell": true, "notiz": "Bremsen eingestellt",
      "positionen": [
        { "id": "pos1", "art": "aufgabe", "wartungsartId": "kette", "status": "erledigt", "notiz": "" },
        { "id": "pos2", "art": "aufgabe", "wartungsartId": "bremse-vorn", "status": "nicht-gemacht", "notiz": "noch 2 mm" },
        { "id": "pos3", "art": "mangel", "mangelId": "m1", "status": "erledigt", "notiz": "" }
      ], "ausgeschlossen": [] },
    { "id": "a2", "wartungsartId": "kleine-inspektion", "status": "geplant", "termin": "2025-06-02", "terminZeit": "09:30", "vorlauf": 30,
      "imKalender": { "termin": "2025-05-30", "terminZeit": "10:00", "vorlauf": null }, "werkstatt": "Beispiel-Werkstatt",
      "datum": null, "kmStand": null, "kmManuell": false, "notiz": "",
      "positionen": [
        { "id": "pos4", "art": "aufgabe", "wartungsartId": "bremse-vorn", "status": "offen", "notiz": "" },
        { "id": "pos5", "art": "mangel", "mangelId": "m2", "status": "offen", "notiz": "" }
      ], "ausgeschlossen": ["kette"] }
  ],
  "maengel": [
    { "id": "m1", "datum": "2025-01-10", "beschreibung": "Bremse quietscht", "status": "erledigt", "erledigtAm": "2025-01-15" },
    { "id": "m2", "datum": "2025-02-01", "beschreibung": "Licht hinten wackelt", "status": "offen", "erledigtAm": null }
  ]
}
```

### Versionen

Die Zahl `version` beschreibt den Aufbau der Daten. Ändert eine spätere
App-Version den Aufbau, wandelt sie ältere Daten beim Laden oder Importieren
automatisch um. Daten aus einer *neueren* Version lehnt eine ältere App ab,
damit nichts verloren geht.

- **Version 1 → 2:** Alle Einträge, Vorlagen, Wartungsarten, das
  Wartungsprotokoll und die Termine bleiben unverändert. Ergänzt werden
  `rahmennummer` und `beschreibung` (leer) beim Fahrrad, `fensterVon`,
  `fensterBis` und `gueltigAbJahr` (`null`) bei jeder Wartungsart sowie die
  leere Liste `maengel`. Bestehende Wartungsarten bekommen also kein
  Zeitfenster. Die umgewandelten Daten werden beim nächsten Speichern als
  Version 2 abgelegt.
- **Version 2 → 3:** Alle vorhandenen Angaben bleiben unverändert. Ergänzt
  werden `einstellungen` mit den Standardwerten (Fahrtage Mo, Di, Fr; keine
  Jahresziele), `arbeitsweg: false` bei jeder Vorlage und jedem Eintrag und
  `einmalig: false` bei jeder Wartungsart. `exportiertAm` entfällt; neue
  Sicherungen enthalten stattdessen die `kurzinfo`. Ein vorhandenes
  `intervallKm` wird ab jetzt ausgewertet. Die umgewandelten Daten werden
  beim nächsten Speichern als Version 3 abgelegt.
- **Version 3 → 4:** Alle vorhandenen Angaben bleiben unverändert. Ergänzt
  werden `einstellungen.wetter` mit den Standardwerten (keine Orte; Hinfahrt
  06:00–07:00, Rückfahrt 16:00–17:00, übliche Abfahrt 06:00 bzw. 16:00, Dauer
  60 Minuten; Ampel- und Kleidungsregeln mit den Vorschlagswerten, ohne
  Korrektur) und `wetter: null` bei jedem Eintrag. Die umgewandelten Daten
  werden beim nächsten Speichern als Version 4 abgelegt.
- **Version 4 → 5:** Alle vorhandenen Angaben bleiben unverändert. Ergänzt
  wird `einstellungen.hinweisHeuteAb` mit `"18:00"`. Sind die Kleidungsstufen
  noch genau die alten Standardwerte (in Version 4 ließen sie sich nicht
  ändern), ersetzt die App sie durch die neuen Standardstufen; jede Abweichung
  bleibt erhalten. Koordinaten werden ab jetzt auf 3 statt 2 Nachkommastellen
  gerundet; vorhandene Werte ändern sich dadurch nicht. Die umgewandelten Daten
  werden beim nächsten Speichern als Version 5 abgelegt.
- **Version 5 → 6:** Alle Einträge, Rückmeldungen, Orte, Fahrzeiten,
  Ampel-Grenzen und alle übrigen Angaben bleiben erhalten. Ergänzt werden
  `wegpunkte` (keine) und `windTeilstrecken` (`[true]`) in
  `einstellungen.wetter`.
  - **Kleidungsstufen:** Sind sie (abgesehen von den Verschiebungen aus
    Rückmeldungen) noch die Standardwerte aus 4b, ersetzt die App sie durch die
    neuen Standardstufen nach Körperbereichen; die Verschiebungen gehörten zur
    alten Kleidung und entfallen. Sonst bleibt jede Stufe mit ihrer `id`, ihr
    Text kommt in das Feld Oberkörper (die übrigen Bereiche bleiben leer, zum
    selbst Anpassen) und die Verschiebung wird in die Grenze übernommen
    (`ab` + `korrektur`), die wirksamen Grenzen bleiben also gleich.
  - **Regenzusatz:** ebenso; der Standard (Regenjacke ab 40 %, Regenhose ab
    60 %) wird durch den neuen ersetzt, eigene Texte kommen nach Oberkörper.
  - Der Schalter **Rückmeldung zur Kleidung** ist an.
  - **Gespeichertes Wetter:** Bei jeder Fahrt hält die App in `empfehlung`
    fest, was 4b empfohlen hat (Text der Stufe und gegebenenfalls des
    Regenzusatzes, z. B. „Jacke, lange Hose, leichter Pullover + Regenjacke“,
    im Feld Oberkörper; nach den Regeln zum Zeitpunkt der Umwandlung), und in
    `regenkleidung`, ob ein Regenzusatz galt. Ohne Stufe (oder wenn es sie
    nicht gibt) bleibt `empfehlung` `null`. Rückmeldungen bleiben; die zu
    ersetzten Stufen zählt die Auswertung als „frühere Stufen“.
  - Die umgewandelten Daten werden beim nächsten Speichern als Version 6
    abgelegt.
- **Version 6 → 7:** Alle Einträge, Orte, Wegpunkte, Fahrzeiten, Regeln und
  übrigen Angaben bleiben erhalten; vorhandene Koordinaten bleiben unverändert
  (neue werden mit 4 statt 3 Nachkommastellen gespeichert).
  - **Hinweis für heute:** Eine Uhrzeit in `hinweisHeuteAb` wird zu
    `hinweisHeuteAn: true` mit dieser Uhrzeit; `null` (nie am selben Tag) wird
    zu `hinweisHeuteAn: false` mit `"18:00"` für das spätere Einschalten. Fehlt
    das Feld, gilt an ab 18:00.
  - **Übliche Abfahrt:** ebenso je Hin- und Rückfahrt: eine Uhrzeit wird zu
    `abfahrtAn: true`; `null` wird zu `abfahrtAn: false` mit dem Beginn der
    Fahrzeit (`von`) als Uhrzeit.
  - Ergänzt wird `ortAusserhalb: "wohnort"` in `einstellungen.wetter`.
  - Die umgewandelten Daten werden beim nächsten Speichern als Version 7
    abgelegt.
- **Version 7 → 8 (Werkstatt):** Einträge, Einstellungen, Vorlagen, Fahrrad
  und alle Angaben der Wartungsarten (Intervalle, Zeitfenster, gültig ab,
  einmalig) bleiben erhalten; `wartungsprotokoll` und `termine` werden zu
  `auftraege`. Alle neuen Kennungen werden aus den alten abgeleitet, so dass
  „Sicherung prüfen“ eine alte Sicherung desselben Stands weiter als
  „identisch“ erkennt.
  - **Wartungsarten:** mit Zeitfenster, `einmalig` oder „Inspektion“,
    „Reparatur“ bzw. „Eigenleistung“ im Namen → Auftrag; sonst → Aufgabe
    (`bauteil: null`, `zuordnung: "naechste-inspektion"`). Fehlen eine
    „Reparatur“ bzw. „Eigenleistung“ (Auftrag ohne Fälligkeit), werden sie
    ergänzt (`id` `reparatur` bzw. `eigenleistung`, ist sie belegt, mit „-2“
    usw.). Fehlt `wartungsarten` ganz, gelten die Standardarten bis Version 7
    (Große und Kleine Inspektion mit Zeitfenster, Reparatur).
  - **Protokoll eines Auftrags** → erledigter Auftrag (`id` des
    Protokolleintrags; Datum, Werkstatt, Kilometerstand, Notiz).
  - **Protokoll einer Aufgabe** → erledigte Position (`id` „pos-“ + `id` des
    Eintrags, Notiz übernommen) im erledigten Auftrag vom selben Datum, sonst
    in einer erledigten Reparatur dieses Datums (`id` des ersten Eintrags).
    Damit die Fälligkeit gleich bleibt, nur bei gleichem Kilometerstand (beide
    berechnet oder beide gleich von Hand eingetragen); sonst eine eigene
    Reparatur. Eine abweichende Werkstatt steht in der Notiz der Position
    („Werkstatt: …“).
  - **Mängel mit `protokollId`** → erledigte Position („pos-“ + `id` des
    Mangels) in dem daraus entstandenen Auftrag; `protokollId` entfällt. Offene
    Mängel bleiben ohne Auftrag.
  - **Termin eines Auftrags** → geplanter Auftrag (`id` „termin-“ + `id` der
    Wartungsart). **Termin einer Aufgabe** → offene Position im geplanten
    Inspektions-Auftrag mit demselben Termin, sonst in einem neuen geplanten
    Auftrag der Inspektion, in deren Zeitfenster der Termin liegt, sonst in
    einer geplanten Reparatur mit diesem Termin und dieser Werkstatt.
  - Danach steht im Reiter Wartung „Bitte Wartungsarten prüfen“ (siehe
    „Wartung“).
  - Die umgewandelten Daten werden beim nächsten Speichern als Version 8
    abgelegt.
- **Version 8 → 9** (Release 5b): Alle Daten bleiben unverändert. Ergänzt wird
  `terminZeit` (`null`, also ganztägig) bei jedem Auftrag. Die umgewandelten
  Daten werden beim nächsten Speichern als Version 9 abgelegt; ein Hinweis
  erscheint nicht.
- **Version 9 → 10** (Release 5c): Alle Daten bleiben unverändert (auch Termin
  und Uhrzeit). Ergänzt werden `vorlauf: null` (keine Vorlaufzeit) und
  `imKalender: null` bei jedem Auftrag. Ob ein Termin schon im Kalender steht,
  weiß die App bei vorhandenen Aufträgen nicht; ein Hinweis auf einen alten
  Eintrag erscheint erst nach der nächsten Übernahme in den Kalender. Die
  umgewandelten Daten werden beim nächsten Speichern als Version 10 abgelegt.
- **Version 10 → 11** (Release 5d): Alle Daten bleiben erhalten (Einträge mit
  Wetter, empfohlener Kleidung und Rückmeldungen, Kleidungsstufen, Regenzusatz,
  Orte, Aufträge …); es kommen nur fehlende Felder dazu. Ergänzt werden
  `geschwindigkeit: null` (automatisch) in `einstellungen.wetter`,
  `grundlage: "fahrt"` (Stufe nach „gefühlt beim Fahren“) und ein leeres
  `protokoll` in der Kleidung sowie bei jeder gespeicherten Fahrt die Werte
  „beim Fahren“ als `null`, `grundlage: "gefuehlt"` (die Stufe war damals nach
  der gefühlten Temperatur von Open-Meteo gewählt; ohne Stufe `null`) und
  `empfohlenAm: null`. Bisherige Rückmeldungen zählen damit als „vor 5d“. Die
  umgewandelten Daten werden beim nächsten Speichern als Version 11 abgelegt.
- **Version 11 → 12** (Release 5e): Die Ansicht „Jetzt“ und die Einstellung
  „Wetter außerhalb der Fahrten“ entfallen; die Umwandlung entfernt deshalb
  `ortAusserhalb` aus `einstellungen.wetter` (auch eine ältere Datei mit einem
  unbekannten Wert lässt sich so importieren). Jede gespeicherte Fahrt bekommt
  `von`, `bis`, `abfahrt` und `geplanteAbfahrt` als `null` (Wetter von vor 5e,
  berechnet nach den damaligen Fahrzeiten). Alles andere bleibt unverändert
  (Einträge mit Wetter, Werten „beim Fahren“, Empfehlung und Rückmeldung,
  Kleidung mit Protokoll, Orte, weiterer Ort, Aufträge …). Die umgewandelten
  Daten werden beim nächsten Speichern als Version 12 abgelegt.
- **Version 12 → 13** (Release 5f): Jede gespeicherte Fahrt bekommt
  `rueckmeldungBereiche` als `[]` und `rueckmeldungKommentar` als `""`
  (Rückmeldungen von vor 5f ohne Bereiche und Kommentar). Alles andere bleibt
  unverändert (Einträge mit Wetter, Werten „beim Fahren“, Zeitfenstern,
  Empfehlung und Rückmeldung, Kleidung mit Protokoll, Orte, Aufträge …). Die
  umgewandelten Daten werden beim nächsten Speichern als Version 13 abgelegt.
- **Version 13 → 14** (Release 5g): Rückmeldung je Körperbereich und
  Abwesenheiten. `rueckmeldungBereiche` wird je Fahrt ein Objekt: Jeder
  Bereich aus der bisherigen Liste bekommt das bisherige Urteil (`"zu-kalt"`
  bzw. `"zu-warm"`), z. B. `["haende", "fuesse"]` bei „zu kalt“ →
  `{ "haende": "zu-kalt", "fuesse": "zu-kalt" }`; ohne Bereiche (auch bei
  „passte“) bleibt das Objekt leer `{}`. Urteil und Kommentar bleiben
  unverändert. Dazu kommt die leere Liste `abwesenheiten`. Alles andere bleibt
  (Einträge mit Wetter, Kleidung mit Protokoll, Orte, Aufträge …). Die
  umgewandelten Daten werden beim nächsten Speichern als Version 14 abgelegt.
- **Version 14 → 15** (Release 6a): Dazu kommen die leere Liste
  `zusatzFahrtage` und `einstellungen.rueckgaengigSekunden` mit `12` (so lange
  wie bisher). Alles andere bleibt unverändert. Die umgewandelten Daten werden
  beim nächsten Speichern als Version 15 abgelegt.
- **Version 15 → 16** (Release 6b): Jede Vorlage bekommt `zeiten` mit
  `{ "hinfahrt": null, "rueckfahrt": null }` (wie Arbeit), dazu kommt die leere
  Liste `tagesplaene`. Alles andere bleibt unverändert. Die umgewandelten Daten
  werden beim nächsten Speichern als Version 16 abgelegt. Eine in 6a verschobene
  Abfahrt von heute übernimmt der erste Start in den Tagesplan (dann wird sofort
  gespeichert).
- **Version 16 → 17** (Release 6c): Jede Vorlage bekommt `zwischenziel: null`,
  jeder Tagesplan `verschoben.rueckfahrt2: null`, jede gespeicherte Rückfahrt
  `unterbrechung: null` und jeder Wegpunkt eine `id` (`"wp1"` …). Alles andere
  bleibt unverändert, auch verschobene Abfahrten für heute und den nächsten
  Fahrtag. Die umgewandelten Daten werden beim nächsten Speichern als Version 17
  abgelegt.
- Daten aus Version 1 bis 15 werden in einem Schritt über die
  Zwischenversionen auf Version 17 gebracht.

**App-Versionen:** Die Zahl `version` oben gilt für die Daten. Die App selbst
zählt ab Release 5c so: fortlaufende Buchstaben für jedes Release (5c, 5d …)
und eine neue Zahl für ein neues Thema (6, 6a …). Korrekturen wie „5a.1“ gibt
es nicht mehr; sie bekommen den nächsten Buchstaben.

**Release 5c** (Datenversion 10): Kalender in UTC (richtige Uhrzeit nach dem
Abgleich mit Exchange/Outlook), Vorlaufzeit am Termin, „In Kalender
übernehmen“ in der Karte und nach dem Speichern, Hinweis auf einen veralteten
Kalendereintrag (ohne „Als Datei teilen …“), Kleidung und Ampel-Grenzen als
Unterseiten, Temperaturbereiche mit „bis“, Windpfeile je Teilstrecke,
Sonnenauf- und -untergang und eine Reiterleiste, die unten bleibt (feste
Seitenhöhe, nur der Inhalt scrollt).

**Release 5d** (Datenversion 11): Kleidungsstufe nach der gefühlten
Temperatur beim Fahren (Formel wie Open-Meteo mit dem Luftstrom am Körper aus
Fahrgeschwindigkeit, Windrichtung und Windstärke je Teilstrecke), Umschalter
und eigene Fahrgeschwindigkeit auf der Seite Kleidung, Werte „beim Fahren“ je
Eintrag (auch nachträglich aus dem Rückblick), Änderungsprotokoll der Kleidung
mit Rückmeldungen ab der letzten Änderung und Hinweis „Stufe bearbeiten“,
eine flachere Reiterleiste und ein kleinerer Seitentitel (Inhalt am iPhone 13
mini rund 650 statt 610 pt hoch) und die Ortssuche mit Vorschlägen beim
Tippen, eingefügten Koordinaten und Kartenlinks, Namensvorschlag und den
zuletzt gewählten Orten (Formular als Unterseite).

**Release 5e** (Datenversion 12): Übersicht und Reiter Wetter drehen sich um
die Fahrtage – immer der nächste Fahrtag (bis zum Vortag 17:00 „vorläufig“, mit
Vorlauf), nach der Fahrt der Umschalter „Heute | Nächster“ (mit aktivem
weiterem Ort als dritte Auswahl), vorbeigegangene Fahrten eingeklappt, „Heute
später los …“ mit Schnellwahl, Vorschau und Neuberechnung für das verschobene
Zeitfenster (nur auf dem Gerät gespeichert), Eintragswetter für das
tatsächliche Zeitfenster und der Weg „Gespeichertes Wetter dieser Fahrt ›“.
Die Ansicht „Jetzt“, die Einstellung „Wetter außerhalb der Fahrten“ und die
Standortabfrage für das Wetter sind entfallen.

**Release 5f** (Datenversion 13): Korrekturen und Optimierungen – die gefühlte
Temperatur steht in den Fahrt-Karten und der Eintragsansicht nur noch einmal
(B15), Stufen ohne Rückmeldung zählen ab ihrer letzten Änderung („seit deiner
Änderung am …: noch keine“, B16), und die Rückmeldung zur Kleidung bekommt
„Wo war es zu kalt?“ bzw. „… zu warm?“ nach Körperbereichen und einen
Kommentar je Fahrt; Hinweis und Übersicht je Stufe nennen die Bereiche, die
Unterseite der Stufe die letzten Kommentare (B17).

**Release 5g** (Datenversion 14): Rückmeldung zur Kleidung je Körperbereich
mit „✓ Alles passte“, Feldern passte / zu kalt / zu warm, Gesamturteil (neu
„gemischt“) und Hinweisen je Bereich (B18); die gefühlte Temperatur von
Open-Meteo heißt „im Stehen“ (B19); Abwesenheiten (Urlaub, Dienstreise, krank,
sonstiges) als Zeitraum (N3); die Tests laufen in jeder Zeitzone (T2).

**Release 5h** (Datenversion 14, keine Umwandlung): Der Umschalter „Stufe
wählen nach“ setzt die Zählung der Rückmeldungen nicht mehr zurück (B20).
Gezählt werden die Fahrten, deren Stufe nach der aktuellen Einstellung gewählt
wurde, ab der letzten Änderung der Stufe; das gilt auch rückwirkend.

**Release 5i** (Datenversion 14, keine Umwandlung): „Abfahrt heute ändern …“
mit vier Tasten (−1 h, −15 min, +15 min, +1 h, die Schritte addieren sich),
großer Anzeige der Abfahrt mit Abweichung, „Wie geplant“ und ausgegrauten
Tasten mit Grund an den Grenzen (B21); beim Nachpflegen der Abfahrt nach der
Fahrt bleiben Kleidungsempfehlung und Rückmeldung, nur die Wetterwerte werden
neu berechnet (B22); die Eintragsansicht zeigt jede gespeicherte Fahrt wie die
Fahrt-Karte, mit Ampel-Begründung, Kleidung je Bereich und Windpfeilen je
Teilstrecke (N6). Dazu ein Fehler aus 5e: Waren Hin- und Rückfahrt so
verschoben, dass die Hinfahrt nur zur verschobenen Rückfahrt passte (z. B.
Rückfahrt 18:00, Hinfahrt 16:30), galt die Verschiebung der Hinfahrt nicht.

**Release 5j** (Datenversion 14, keine Umwandlung): Die Zeitleiste der
Viertelstunden ist besser ablesbar (B23): Achse mit Strichen an allen
Trennlinien und Uhrzeiten an vollen und halben Stunden, die geplante (grau) und
die beste Fahrt (Textfarbe) als beschriftete Balken statt der Umrandung, und
Antippen eines Felds zeigt Zeitraum, Farbe und Gründe dieser Viertelstunde (für
VoiceOver je Feld eine Schaltfläche).

**Release 6a** (Datenversion 15, Umwandlung 14 → 15): Heute oder der nächste
Tag, der kein Fahrtag ist, lässt sich im Reiter Wetter einmalig zum Fahrtag
machen und wieder zurücknehmen (N7); die Anzeigedauer von „Rückgängig“ ist in
den Einstellungen wählbar (W17). Ohne eingestellte Fahrtage bleibt „Heute“ nach
der Rückfahrt eines zusätzlichen Fahrtags bis 24:00 erreichbar.

**Release 6b** (Datenversion 16, Umwandlung 15 → 16): Tagesplan (N8) – Zeiten je
Vorlage, „Geplant:“ im Reiter Wetter mit „Andere“, Abfahrt auch für den nächsten
Fahrtag ändern, Vorauswahl und „geplant“ beim Eintragen. Verschobene Abfahrten
stehen jetzt in den Daten statt nur auf dem Gerät. Bei der Zählung der
Rückmeldungen ab der letzten Änderung einer Stufe zählt das gespeicherte Ende der
Fahrt; Fahrten ohne gespeichertes Ende zählen wie bisher.

**Release 6c** (Datenversion 17, Umwandlung 16 → 17): Rückfahrt mit Unterbrechung
(N9) – zwei Teile mit Aufenthalt an der Vorlage und bei „Andere“, freiwilliges
Zwischenziel mit Zuordnung der Wegpunkte, Wetter und Abfahrt je Teil, gemeinsame
Kleidung und Rückmeldung. Das Vorlagenformular ist eine eigene Seite. Das geladene
Wetter findet seine Orte jetzt über die Koordinaten statt über die Position: Nach
dem Umsortieren oder Löschen eines Wegpunkts bleibt es deshalb sichtbar.

## Tests

`tests/test.html` prüft unter anderem:

- die Umwandlung von Version 1 bis 15 auf Version 16 (`tests/daten-v1.json`
  bis `tests/daten-v15.json`, erfundene Werte; auch dass geänderte
  Kleidungsregeln erhalten bleiben und Protokoll und Termine zu Aufträgen
  werden) und die Ablehnung fehlerhafter Daten,
- die Zusammenfassung der Einträge an den Wochen-, Monats- und Jahresgrenzen,
- die saisonale Fälligkeit, Verschleißteile als Aufgaben (km zuerst / Zeit
  zuerst), einmalige Aufträge und die Reihenfolge im Reiter Wartung,
- Prognosen und Jahresziel mit festen Testdaten und Stichtagen,
- Löschen mit „Rückgängig“,
- die Prüfung der Sicherungsdatei vor dem Teilen (das Teilen-Menü wird dabei
  durch einen Platzhalter ersetzt), den Dateinamen mit Uhrzeit und „Sicherung
  prüfen“ (identisch, älter, abweichend, beschädigt),
- Fahrtage ohne Eintrag, „Nachtragen“ und „Keine Fahrt“, das Merkmal
  „Arbeitsweg“, die Kennzahlen (Radtage, Ø, Arbeitstage, längste Serie) und
  das Diagramm,
- den Hinweis „Neue Version verfügbar“,
- das Wetter: Lesen der Antworten von Open-Meteo, DWD, Bright Sky und der
  Ortssuche, Ampel-Grenzfälle, Glätte-Erkennung, Kleidung, bestes
  Abfahrtsfenster, Wind relativ zur Strecke, Umschalten „heute/morgen“ um
  17 Uhr (auch am Tag der Zeitumstellung), Ausfall einer Quelle,
  Offline-Anzeige, Rundung der Koordinaten, die fünf Reiter und die Vorlagen in
  den Einstellungen,
- Release 4b: Formular für die Ampel-Grenzen (Ändern, Prüfung, „Auf Standard
  zurücksetzen“, Wirkung), Wetter je Eintrag beim
  Speichern, „Wetter nachtragen …“ mit dem aufgezeichneten Rückblick
  (Abschnitte, Rückfrage, Ausfall, „Rückgängig“), die Wetter-Statistik mit
  festen Testdaten, Koordinaten direkt eingeben, die Reiterleiste (Farben,
  Kontrast, keine Fläche), Böen in der Ampelzeile und den Hinweis für heute ab
  18:00,
- Release 4c: Kleidung je Körperbereich (Standardstufen, Grenzfälle, Anzeige
  ohne leere Bereiche), das Zwiebelprinzip mit einer Beispieltabelle (u. a.
  8 °C, 16 °C, 0 °C bei 45 % und 70 %, „Hände bei Regen“, Regenzeug schon in
  der Stufe), den Hinweis für die Rückfahrt, die Formulare je Stufe und
  Regenzusatz (Sortieren, Prüfen, Entfernen, Standard, „Rückgängig“), die
  Rückmeldung ohne Verschiebung mit Auswertung je Stufe und dem Schalter, die
  Umwandlung 5 → 6, die Empfehlung erst am Vorabend (auch am Tag der
  Zeitumstellung; der Tagesverlauf von 4c entfällt seit 4d), Wegpunkte (Formular, Reihenfolge, Teilstrecken, Wind
  je Teilstrecke (seit 4e eine Zeile je Teilstrecke statt nach Länge gewichtet), Werte und Warnungen am Wegpunkt, Rückblick), den
  Hinweis auf fehlende Einträge ohne doppelte Tage und die 12 Sekunden für
  „Rückgängig“,
- Release 4d: Datenversion 7 (Umwandlung 6 → 7 mit `tests/daten-v6.json`,
  Prüfung der neuen Felder), die Schalter „Hinweis schon am selben Tag“ und
  „Übliche Abfahrt“ (an/aus, gesperrte Uhrzeit, leeres Uhrzeitfeld ändert
  nichts), Koordinaten mit 4 Nachkommastellen (Formular, Suche, Standort,
  Import; an alle Wetterdienste weiter 3 Stellen; Teilstrecken mit den genauen
  Werten), „In Karten zeigen“ (Adresse, folgt den Feldern, gesperrt ohne
  Koordinaten, kein Abruf), die Ansicht „Jetzt“ (wann sie gilt, Überschrift,
  Viertelstunde und Dauer, über Mitternacht, Kleidung, Wind mit
  Himmelsrichtung, Abfahrtsfenster ab jetzt, Warnungen nur des angezeigten
  Orts, Kachel ohne weitere Werte) und den aktuellen Standort (Ortung durch
  Platzhalter ersetzt: Name aus der DWD-Gemeinde, Ausland, keine Freigabe,
  Zeitüberschreitung, kein Netz, gerundete Koordinaten, nichts gespeichert,
  Ortung nur in der angezeigten Ansicht, Umschalten im Reiter und in den
  Einstellungen),
- Release 4e: die Windrichtung im Reiter Wetter (erste Zeile mit
  Himmelsrichtung und Böen, darunter je Teilstrecke): die acht Abschnitte an
  allen Grenzen (knapp davor, genau darauf, knapp dahinter, beide Seiten, über
  Nord hinweg, mit einer echten Fahrtrichtung), das Mittel mehrerer Werte,
  schwacher Wind mit Richtung, die Rundung 9/10 km/h, „Windstill“, die Karten
  mit und ohne Wegpunkte, eine ausgeschlossene Teilstrecke, die Rückfahrt, die
  vergangene Fahrt, die Karte „Jetzt“ (nur die erste Zeile), Böen nicht doppelt,
  die Kachel und die Hinweise unverändert (dieselben Texte wie in 4d), Daten
  unverändert und den Hinweis in den Einstellungen,
- Release 5a (Werkstatt, Datenversion 8): die Umwandlung 7 → 8 mit
  `tests/daten-v7.json` beim Laden und beim Import (Einordnung in Aufträge und
  Aufgaben, Eigenleistung ergänzt, Aufgaben vom selben Tag mit gleichem bzw.
  abweichendem km-Stand, Reparatur je Tag, Mängel mit protokollId auch zu einer
  Aufgabe, Termine von Aufträgen und Aufgaben, feste Kennungen, „Sicherung
  prüfen“ identisch, Kurzinfo alt und neu, gespeicherte Daten erst beim
  Speichern geändert), den Hinweis „Bitte Wartungsarten prüfen“ (kein Fenster
  beim Start, Prüfbildschirm, Formular und zurück, „Später“, „Alles geprüft“,
  nicht bei „Sicherung prüfen“, beim Import), die Prüfung der Datenversion 8
  (Art, Bauteil, Zuordnung, Status, Termin und Datum, Positionen, höchstens ein
  geplanter Auftrag je Inspektion, Aufgaben und Mängel in höchstens einem
  geplanten Auftrag, Mängel nur einmal erledigt, „ausgeschlossen“), die
  Fälligkeit (Zeitfenster mit km-Hinweis, km oder Monate), die nur berechnete
  Standard-Zuordnung („nächste Inspektion“, bestimmter Auftrag, Zieldatum mit
  und ohne Termin, entfernt, ausdrücklich zugeordnet, sofortige Wirkung,
  Daten unverändert), die Vorschläge („zu diesem Auftrag nehmen?“, „sonst …“),
  Karten, Aufgabenliste und Übersicht, das Bearbeiten (Mitnehmen, Entfernen,
  Verschieben, Hinzufügen, Termin planen, ändern und entfernen, Mangel
  zuordnen, Reparatur und Eigenleistung anlegen, Löschen mit „Rückgängig“),
  „Erledigt eintragen“ (angezeigte Positionen fest gespeichert, auch die
  berechneten; nicht gemacht; Intervall neu ab Datum und km des Auftrags;
  Mängel; spätere Änderungen an Intervallen und Zuordnungen ändern erledigte
  Aufträge nicht; Ändern und Löschen; Eigenleistung an einer Aufgabe), Mängel
  von Hand erledigen bzw. öffnen, das Formular der Wartungsarten (Art, Bauteil
  mit Auswahlliste, Zuordnung, Wechsel nur unbenutzt, Löschen) und den Wind je
  Teilstrecke zweizeilig (W15: Name klein, darunter eingerückt der Wind in
  normaler Schrift),
- Release 5a.1 (Positionen in erledigten Aufträgen, W16): Aufgabe zu einem
  erledigten Auftrag hinzufügen (Fälligkeit ab dessen Datum und km; abgewählt
  = „nicht gemacht“; zu einem älteren Auftrag ohne Wirkung auf die
  Fälligkeit), Position entfernen (Fälligkeit wie vorher), „Abbrechen“, Mangel
  hinzufügen (geschlossen mit dem Auftragsdatum, Auswahl nach Datum) und
  entfernen (wieder offen), „Rückgängig“, geplante Position nur bei neuester
  Erledigung entfernt, „+ Aufgabe“ und × beim Abschluss eines geplanten
  Auftrags, „Erledigt eintragen“ an einer Aufgabe (neue Eigenleistung, neue
  Reparatur, zu erledigtem Auftrag, schon erledigt ausgegraut, „nicht
  gemacht“ wird „erledigt“, nicht doppelt), Export/Import und „Sicherung
  prüfen“ unverändert,
- Release 5b, Dateistruktur: `index.html` bindet CSS und JS ein und enthält
  selbst keinen Code mehr, die Liste `DATEIEN` in `sw.js` stimmt mit den
  eingebundenen Dateien überein, jede Datei ist vorhanden, gültig und
  geladen, das CSS gilt,
- Release 5b, Datenversion 9 und Kalender (D4): die Umwandlung 8 → 9 mit
  `tests/daten-v8.json` beim Laden und beim Import (alle Daten erhalten,
  `terminZeit` = `null`, gespeicherte Daten erst beim Speichern geändert, kein
  Hinweis, „Sicherung prüfen“ identisch, Export → Import), die Prüfung von
  `terminZeit` (Format, nur mit Termin, nicht bei erledigten), das
  Termin-Formular (Schalter „Mit Uhrzeit“, gesperrtes Feld, Anzeige mit
  Uhrzeit, ungültige Uhrzeit, Uhrzeit ohne Datum, „Termin entfernen“,
  „Erledigt eintragen“) und die Kalenderdatei (Aufbau, ganztägig, mit Uhrzeit
  auch über Mitternacht, Erinnerung am Vortag um 18:00, Titel mit und ohne
  Werkstatt, Maskierung, Beschreibung, feste UID, Falten nach 75 Bytes ohne
  geteilte Zeichen, Dateiname, Knopf nur bei geplanten Aufträgen mit Termin,
  Fenster, „Im Kalender öffnen“ (seit 5c in UTC und ohne „Als Datei teilen …“;
  merkt sich den übernommenen Termin)),
- Release 5b, Aufteilung der Reiter (IA): Reihenfolge der Übersicht (Wetter,
  Erfassen mit Fahrtagen ohne Eintrag, Kilometerstand, Summen, Jahr, diese
  Woche, Sicherungszeile), Ampel und Erfassen ohne Scrollen in der Größe eines
  iPhone 13 mini (375 × 812), Kilometerstand → Wartung, „Alle Einträge ›“,
  Fahrten mit „Einträge | Statistik“ und Jahresziele, Wartung mit Knöpfen oben
  und „Aktuell | Verlauf“, „Wartungsarten verwalten ›“, Einstellungen mit
  Hauptseite und allen Unterseiten (Titel, „‹ Einstellungen“, Reiter erneut
  antippen, Unterseite bleibt beim Reiterwechsel), Wege aus Wetter und
  Übersicht, alle bisherigen Bedienelemente weiter erreichbar, Daten
  unverändert; die bestehenden Tests gehen die neuen Wege,
- Release 5c, Datenversion 10: die Umwandlung 9 → 10 mit `tests/daten-v9.json`
  beim Laden und beim Import (alle Daten erhalten, `vorlauf` und `imKalender`
  = `null`, Speicher erst beim Speichern geändert, „Sicherung prüfen“
  identisch, Export → Import) und die Prüfung von `vorlauf` (1–240, ganze
  Zahl, nur mit Uhrzeit) und `imKalender` (nur bei geplanten Aufträgen, Datum,
  Uhrzeit, Vorlauf nur mit Uhrzeit),
- Release 5c, Kalender und Termin: Umrechnung aus Europe/Berlin nach UTC im
  Winter, im Sommer und an beiden Tagen der Zeitumstellung (auch 02:30, das es
  einmal nicht und einmal doppelt gibt), die Kalenderdatei mit „Z“ und der
  Erinnerung als echte Dauer (14 bzw. 16 Stunden am Wochenende der
  Umstellung), ganztägig unverändert; die Vorlaufzeit (Beginn mit dem
  Losfahren, Titel mit Terminzeit, Beschreibung, Formular mit Hinweis,
  gesperrt ohne Uhrzeit, ungültige Werte, Anzeige in Karte und Übersicht);
  der Knopf in der Karte (öffnet direkt die Datei, merkt sich den Termin), das
  Fenster „Termin gespeichert“ bzw. „… angelegt“, nur Werkstatt geändert, der
  Hinweis auf einen veralteten Eintrag in Karte und Fenster mit der
  Reihenfolge „erst löschen, dann übernehmen“, die Bestätigung „Alten Eintrag
  … löschen nicht vergessen“, „Termin entfernen“ mit „Im Kalender gelöscht“,
  „Erledigt eintragen“ und „Auftrag löschen“; „Als Datei teilen …“ entfernt,
- Release 5c, Unterseiten: Kleidung, Stufe, Regenzusatz und Ampel-Grenzen ohne
  Fenster, „‹ Kleidung“, Titel, Eingaben bleiben beim Zurückkehren in die App
  und bei „Neue Version“, Ampel-Grenzen je Feld gespeichert und geprüft;
  Bereiche mit „bis“ (z. B. „−6 bis −1 °C“),
- Release 5c, Windpfeile: Drehung im genauen Winkel, Farbe je Abschnitt an den
  Grenzen, Beschriftung für VoiceOver, schwach (50 %), windstill als Text,
  nicht eingerückt, Pfeile untereinander, Kontrast mindestens 3:1 in Hell- und
  Dunkelmodus (aus `css/app.css` gelesen),
- Release 5c, Sonne: Abruf mit `daily=sunrise,sunset` (nur Vorhersage),
  Hinfahrt am Wohnort, Rückfahrt am Arbeitsort (auch mit Wegpunkt), ganz,
  teilweise und nicht im Dunkeln mit den Grenzen, „Jetzt“ vor, während und nach
  dem Tag, ohne Netz aus dem Zwischenspeicher und ein Zwischenspeicher aus 5b
  ohne Sonnenzeiten,
- Release 5c, Reiterleiste: feste Seitenhöhe, nur der Inhalt scrollt, keine
  fest positionierte Leiste, `overscroll-behavior: none`, Leiste unten bündig
  auch ganz unten im Inhalt (375 × 812), Tipp auf den aktiven Reiter, ein Feld
  unten auf der Seite wird beim Antippen sichtbar, Zurücksetzen nur bei
  geschlossener Tastatur und ohne Zoom (nach dem Verlassen eines Felds und
  beim Zurückkehren in die App),
- Release 5d, Reiterleiste und Seitentitel (B11): Reiter 50 px, Symbol 21 px,
  Beschriftung 11 px, Innenabstand 4 px, die Variablen `--reiter-hoehe`,
  `--home-abzug` und `--home-frei` (Formel mit 34 pt Home-Zone: 20 bzw. 26 pt,
  ohne Home-Zone 8 px), Titel 22 px mit Abstand 4 px (auch auf Unterseiten),
  Inhalt am iPhone 13 mini mindestens 650 pt, Meldung 16 px über der Leiste,
- Release 5d, Datenversion 11: die Umwandlung 10 → 11 mit
  `tests/daten-v10.json` beim Laden und beim Import (alle Daten erhalten,
  neue Felder ergänzt, Rückmeldungen „vor 5d“, „Sicherung prüfen“ identisch,
  Export → Import) und die Prüfung von Fahrgeschwindigkeit, Grundlage,
  Protokoll (alle Arten, ungültige Einträge) und der Werte „beim Fahren“ je
  Fahrt,
- Release 5d, gefühlt beim Fahren (N5): die Formel von Open-Meteo mit
  Beispielwerten (mit und ohne Sonne), Faktor und Windprofil, Luftstrom bei
  Gegen-, Rücken- und Seitenwind, die Werte je Richtung, das Mittel ohne
  Richtung, die Fahrgeschwindigkeit (Vorlage, Dauer, eigene, Annahme,
  Grenzen), die Plausibilität mit `tests/wetter-gefuehlt.json` (nach der
  Formel von Open-Meteo gerechnet und gerundet, höchstens 0,3 °C), die
  Rechnung je Fahrt nachgerechnet (Mittel der Enden, kältester Schritt,
  Gewichtung nach Länge, Teilstrecke ohne Wind, Anteile, Windlage), fehlende
  Luftfeuchte, die Grundlage, die Fahrt- und „Jetzt“-Karte, die Seite Kleidung
  (Umschalter, Erklärung, Fahrgeschwindigkeit, Plausibilitätsanzeige), das
  Speichern im Eintrag mit Detailansicht und „Wetter nachtragen“ (Rückblick:
  nur die neuen Werte; Vorhersage: ersetzt, Kleidung und Rückmeldung bleiben),
- Release 5d, Änderungsprotokoll (N4): Einträge beim Speichern, ohne Änderung
  keiner, neue und entfernte Stufe, verschobene Grenze mit betroffener
  Nachbarstufe, Umschalter und Regenzusatz (setzen die Zählung nicht zurück),
  „Rückgängig“, die Unterseite „Änderungen der Kleidung“; die Zählung ab der
  letzten Änderung (Fahrt und Empfehlung danach, gleiche Grundlage, vor 5d
  getrennt), der Hinweis (2× zu kalt bei 1× passte ja, bei 3× passte nicht,
  Windlage und Regen, „uneinheitlich“, „seit 5d“) auf der Seite Kleidung, in
  der Fahrt-Karte und in der Meldung,
- Release 5d, Ortssuche (B12): Koordinaten in allen Formaten (Dezimalgrad,
  Apple Karten mit N/S/E/O/W, Grad/Minuten/Sekunden), Links von Apple Karten,
  Google Maps und `geo:`, Kurzlinks, keine Koordinaten bei Namen und PLZ, die
  Umlaut-Varianten, das Formular als Unterseite, Einfügen ohne Abfrage,
  Namensvorschlag aus dem Link und vom DWD (nur zum Antippen), Vorschläge ab
  3 Zeichen erst 400 ms nach der letzten Eingabe, Abbruch der älteren
  Abfrage, PLZ, der zweite Versuch mit Umlaut, ohne Netz, die zuletzt
  gewählten Orte (höchstens 5, ohne Doppelte, nicht in Daten und Sicherung,
  „Liste leeren“),
- Release 5e, Datenversion 12: die Umwandlung 11 → 12 mit
  `tests/daten-v11.json` beim Laden und beim Import (`ortAusserhalb` entfällt,
  auch mit einem unbekannten Wert; alles andere unverändert; Zeitfenster und
  Abfahrt je Fahrt leer), die Kette aus allen älteren Testdateien, „Sicherung
  prüfen“ identisch, Export → Import und die Prüfung der neuen Felder,
- Release 5e, nächster Fahrtag (B13): heute bis zum Ende der Rückfahrt, danach
  der folgende (Fr 16:59/17:00, Wochenende, Zeitumstellung, 23:59/00:00),
  „vorläufig“ am Vortag 16:59/17:00 (auch mit anderem Ende der Rückfahrt),
  Vorlauf „in 3 Tagen“, vollständige Karte, Kachel in einer Zeile, nur dienstags
  (7 Tage, noch in der Vorhersage), außerhalb der Vorhersage mit Datum,
  „Keine Fahrt“ heute und an einem kommenden Fahrtag, ohne Fahrtage mit Link,
- Release 5e, Umschalter (B14.1): erst nach dem Ende der Rückfahrt, „Heute“ bis
  2 h danach (18:59/19:00) voreingestellt, bis 23:59 erreichbar, ab 00:00 nicht
  mehr, ein Tipp bis zum Wechsel der Voreinstellung, Wochenende, weiterer Ort
  aktiv/inaktiv (Beschriftung, Ansicht, Zeile auf der Übersicht, Eintragswetter
  nur aus der Strecke), „vorbei ›“ auf- und zuklappen, Warnungen bei „Heute“,
- Release 5e, „Heute später los …“ (B14.2, seit 5i mit den Tasten aus B21): Fenster von unten, Schnellwahl ab
  der geplanten Abfahrt ohne Aufaddieren (erneuter Tipp, Hervorhebung), Uhrzeit
  von Hand, Vorschau, Grenzen (Ende vor Mitternacht, 22:59; Hinfahrt vor der
  Rückfahrt), „Abbrechen“, „Übernehmen“ nur im Hilfsspeicher, Neuberechnung von
  Ampel, Kleidung, Wind, Sonne und Abfahrtsfenster, Ende über die geplante
  Endzeit hinaus (19:29/19:30, 21:29/21:30), Hinweis „Fahrtag ohne Eintrag“
  erst nach dem verschobenen Ende (ohne Verschiebung wie bisher), Eintragswetter
  mit Zeitfenster und Abfahrt, „Wie war die Kleidung?“, „Wetter nachtragen“ mit
  dem gespeicherten Zeitfenster, Rückfrage bei gespeichertem Eintrag (Nein /
  Neu berechnen, Rückmeldung bleibt, „Rückgängig“), „zurücksetzen“, der Knopf
  nach der Fahrt, Verfall am nächsten Tag und beim Start,
- Release 5e, Link (B14.3): „Gespeichertes Wetter dieser Fahrt ›“ nur mit
  gespeichertem Eintrag von heute; er öffnet den Eintrag mit Zeitfenster und
  Abfahrt.
- Release 5f, Datenversion 13: die Umwandlung 12 → 13 mit
  `tests/daten-v12.json` (alle Werte erhalten, Bereiche und Kommentar leer,
  „Sicherung prüfen“ identisch, Export → Import verlustfrei), die Kette aus
  allen älteren Testdateien und die Prüfung beim Import (unbekannter oder
  doppelter Bereich, kein Text, Zeilenumbruch, mehr als 200 Zeichen, Bereiche
  oder Kommentar bei „passte“ bzw. ohne Rückmeldung; fehlende Felder leer).
- Release 5f, gefühlte Temperatur (B15): Fahrt-Karten „Heute“ und „Nächster“
  ohne „(gefühlt …)“, die Kleidungszeile mit „gefühlt“; weiterer Ort und alte
  Fahrten ohne „beim Fahren“ mit Klammer; Eintragsansicht wie die Karte.
- Release 5f, Zählertext (B16): geänderte Stufe und verschobene Nachbarstufe
  ohne Rückmeldung „seit deiner Änderung am …: noch keine“, sonst „seit 5d“
  (seit 5h auch nach dem Umschalter); Unterseite der Stufe und Hinweistext.
- Release 5f, „Wo?“ und Kommentar (B17): Aufklappen nach „zu kalt“/„zu warm“,
  die Fahrt in der Karte bis „Fertig“, Schalter an/aus (still gespeichert, in
  der Reihenfolge der Stufen), Kommentar (beim Tippen gespeichert, ohne
  Leerzeichen am Rand, einzeilig, gekürzt), Hin und Rück getrennt, Wechsel auf
  „passte“ (geleert, „Rückgängig“) und in die Gegenrichtung (bleibt),
  Eintragsansicht mit Rückmeldung an und aus, Beschriftungen für VoiceOver,
  „Neu berechnen“ und „Wetter nachtragen“ behalten beides.
- Release 5f, Auswertung (B17): Hinweis mit „beide Male Hände“, „alle 3 Male
  Hände und Füße“ bzw. „2× Hände, 1× Füße“ vor Wind und Regen, Regel
  unverändert, „Wo“ je Stufe ab der letzten Änderung (ohne vor 5d), die letzten
  5 Kommentare neueste zuerst und als Text.
- Release 5g, Datenversion 14: die Umwandlung 13 → 14 mit
  `tests/daten-v13.json` (Bereiche mit dem bisherigen Urteil, ohne Bereiche
  leer, Urteil und Kommentar erhalten, keine Abwesenheiten), aus allen älteren
  Testdateien, Dateien von 5f (Version 13) beim Import, die Prüfung der Version
  14 (Liste statt Objekt, unbekannter Bereich oder Zustand, Urteil passt nicht
  zu den Bereichen, „gemischt“ ohne Bereiche).
- Release 5g, Rückmeldung je Körperbereich (B18): „Alles passte“ (Meldung mit
  „Rückgängig“, die Fahrt bleibt), danach 1 Tipp auf Füße = zu kalt, 2 Tipps =
  zu warm, Zyklus ab grau, still gespeichert ohne Neuzeichnen (Fokus bleibt),
  Gesamturteil und Gesamtzeile, Kommentar immer sichtbar, „Fertig“ und
  Reiterwechsel, Eintragsansicht, Text bei ausgeschalteter Rückmeldung,
  Rückmeldungen von vor 5g, VoiceOver (Schalter mit Zustand, Erklärzeile,
  Ansage); Auswertung mit „gemischt“, „Wo“ mit „passte“, Hinweise je Bereich
  (2:1, 2:2, 2:3, ohne Angabe, ab der letzten Änderung, uneinheitlich, nicht
  doppelt zum Hinweis der Stufe), 3×2 auf 375 pt und Kontrast der Felder hell
  und dunkel.
- Release 5g, „im Stehen“ (B19): Fahrt-Karte, Eintragsansicht, Wertezeile,
  Tageswerte, Umschalter, Erklärtext, Stufenformular, Meldung und Protokoll;
  „gefühlt“ steht nur noch in der Erklärung.
- Release 5g, Abwesenheit (N3): Prüfung (Überschneidung, angrenzend, Daten,
  Länge, Grund, doppelte Kennung), kein Hinweis „Fahrtag ohne Eintrag“,
  nächster Fahrtag danach mit „Urlaub bis So 03.01.“ (Reiter, Kachel), kein
  „Heute“, Einträge gehen vor, „Heute: Urlaub“, Liste mit „Frühere“, Formular
  (Überschneidung, angrenzend, bearbeiten, löschen mit Rückfrage und
  „Rückgängig“), „Als Abwesenheit …“, Statistik-Zeile und Serie, Sicherung
  (Export, Import, „Sicherung prüfen“).
- Release 5g, Zeitzonen (T2): die Aufzeichnungen in Gerätezeit.
- Release 5h, Umschalter und Zählung (B20): Stufe am 02.11. geändert,
  Rückmeldungen am 03. und 04.11., am 05.11. viermal umgeschaltet (Ende „beim
  Fahren“): beide zählen, der Text nennt den 02.11. (Zeile der Stufe, Hinweis
  oben und in der Fahrt-Karte), vier Einträge unter „Änderungen“; „im Stehen“:
  die alten zählen nicht, eine neue Fahrt mit „im Stehen“ schon, zurück auf
  „beim Fahren“ umgekehrt; Änderung der Stufe und der Nachbarstufe
  (`auchBetroffen`) setzen weiter zurück; Hinweis zur Stufe und Hinweise je
  Bereich bleiben nach dem Umschalten; Meldung nach „Alles passte“ mit dem
  Datum der Änderung der Stufe bzw. „seit 5d“; Feldhinweis und Erklärtext.
- Release 5i, „Abfahrt heute ändern …“ (B21): Titel, Anzeige „wie geplant“,
  Tasten kumulativ (+1 h, +15 min → „+1 h 15 min“, dann −15 min), „Wie geplant
  (16:00)“ aktiv bzw. ausgegraut, früher (15:30, „−30 min“, Meldung), Ansage
  für VoiceOver in Worten mit Ampel (Live-Region), Beschriftung der Tasten, kein
  Zeitfeld; Ausgrauen mit Grund (`aria-describedby`) an 00:00 (Hinfahrt 00:15
  und 00:00, Abfahrt in der Vergangenheit übernommen), 24:00 (22:00 und 22:45)
  und Hinfahrt vor Rückfahrt in beiden Richtungen; „Wie geplant“ ausgegraut,
  wenn die andere Fahrt es nicht zulässt (Grund einmal bzw. eigene Zeile);
  beide Verschiebungen zusammen gültig; „Abbrechen“; 375 pt (vier Tasten in
  einer Zeile, mind. 44 pt).
- Release 5i, Nachpflegen (B22): vor der Fahrt (15:30 → 18:00) alles neu
  (Stufe, Empfehlung, Regenkleidung, `empfohlenAm`), Rückmeldung bleibt;
  nachgepflegt (19:30 → 18:00) bleiben Stufe, Empfehlung, Regenkleidung,
  Grundlage, `empfohlenAm` und Rückmeldung mit Bereichen und Kommentar, neu
  sind nur Wetterwerte und Zeitfenster; beide Rückfragen; „Rückgängig“ in
  beiden Fällen (Daten gleich wie vorher); Zählung je Stufe unverändert;
  Grenze 17:59/18:00; „Nein“.
- Release 5i, Eintragsansicht (N6): Hin- und Rückfahrt mit vier Teilstrecken
  (Reihenfolge, Namen, Pfeildrehung und Farbe bei Gegen-, Seiten-, Rückenwind,
  schwach, windstill, Teilstrecke, die nicht zählt), gleiche Logik wie
  `windRelativ`, ohne Teilstrecken, vor 5d (eine Zeile, ohne Windrichtung),
  Ampel-Begründung passend (Frost, „kaum Regen“, Böen rot) und nicht passend
  (rot gespeichert, geänderte Grenzen), geänderte Zahl der Wegpunkte und ohne
  Arbeitsort („Teilstrecke n“), Kopf mit „⏰ Abfahrt … statt …“, Kleidung je
  Bereich mit „☔ + Regenzeug“, Rückmeldung, Quelle, keine Zeitleiste und
  Warnungen, 375 pt hell und dunkel ohne waagerechtes Scrollen.
- Release 5j, Zeitleiste (B23): Achse (Striche an allen Trennlinien und
  Rändern, lange Striche und Uhrzeiten genau an vollen und halben Stunden, auch
  wenn die Fahrzeit nicht auf einer Viertelstunde beginnt; Ränder links- bzw.
  rechtsbündig; Rand auf :15/:45 ohne Uhrzeit; 16, 20 und 24 Felder, über 8 h
  alle 2 h; keine Überlappung bei 375 pt über die Begrenzungsrechtecke);
  Balken (geplant und beste verschieden, gleich mit „· beste“, verschobene
  Abfahrt „heute …“, ohne übliche Abfahrt „Fahrzeit …“, Anfang und Ende auf
  den Trennlinien, Beschriftung rechtsbündig am Balkenende, wenn sie
  linksbündig nicht passt, nichts läuft rechts über, geschätzte Breite der
  Beschriftung nicht zu knapp, Kontrast zur Karte hell und dunkel); Antippen
  (Zeile mit Zeitraum, Farbe und höchstens zwei Gründen, „trocken“ bzw. „kaum
  Regen“, zweites Tippen schließt, anderes Feld wechselt, Hervorhebung,
  Gruppe, `aria-label`, `aria-pressed`, `aria-live`, Tippfläche 44 pt auch über
  der Achse, nach dem Neuzeichnen zu); je Feld alle Gründe, `grund` bleibt der
  erste (meiden und Texte unverändert).
- Release 6a, Datenversion 15: die Umwandlung 14 → 15 mit
  `tests/daten-v14.json` (Import und Laden) und aus allen älteren Testdateien,
  Prüfung von `zusatzFahrtage` (ungültig, doppelt, falscher Typ, unsortiert)
  und `rueckgaengigSekunden`, Export und Import, Vergleich mit einer Sicherung
  und Zusammenfassung vor dem Import.
- Release 6a, zusätzlicher Fahrtag (N7): „Auch heute fahren“ vor der Hinfahrt,
  zwischen den Fahrten und bis 16:59, nicht danach, an Fahrtagen, bei
  Abwesenheit, „Keine Fahrt“ oder Fahrt; nach dem Tippen „Heute“ mit
  eingeklappter Hinfahrt und „Abfahrt heute ändern …“; Zurücknehmen und
  „Rückgängig“, abgelaufenes Angebot; Angebot ab morgen je Wochentag, über
  Monats- und Jahreswechsel, Abwesenheit und „Keine Fahrt“ übersprungen;
  mehrere Tage, Überschrift, Kachel, Umschalter, Gründe in der Liste, gelöschte
  Abwesenheit, fehlender Eintrag, Serie (mit und ohne Fahrt, Wochentag selbst
  Fahrtag, ohne eingestellte Fahrtage), Wochentag nachträglich Fahrtag, ohne
  Fahrtage, kein Fahrtag in Sicht, außerhalb der Vorhersage, weiterer Ort,
  375 pt.
- Release 6a, „Rückgängig“ (W17): Vorgabe 12 s, jede Stufe wirkt ab der nächsten
  Meldung, Meldungen ohne Knopf unverändert, Ablauf, 375 pt.
- Release 6b, Datenversion 16: die Umwandlung 15 → 16 mit
  `tests/daten-v15.json` (Import und Laden) und aus allen älteren Testdateien,
  Prüfung von `zeiten` und `tagesplaene` (auch was ausdrücklich kein Fehler ist),
  Export und Import, Vergleich und Zusammenfassung vor dem Import.
- Release 6b, ohne Auswahl wie in 6a: Reiter Wetter und Übersicht in 19
  Szenarien (`tests/ausgabe-szenarien.js`) gegen die aufgezeichnete Ausgabe von
  6a (`tests/ausgabe-6a.json`), abgesehen von „Geplant:“ und der Taste „Abfahrt am
  … ändern …“. Die Aufzeichnung erzeugt `node tests/ausgabe-6a-erzeugen.js` aus
  dem Git-Stand von 6a; nötig ist das nur, wenn sich die Szenarien ändern.
- Release 6b, Tagesplan (N8): Auswahl, Karte, Ampel und Kleidung für 17:30–18:30,
  Fahrtagsende, 2-Stunden-Regel, Hinweis, Verschieben am Vorabend mit Neustart,
  Vorlagenwechsel, „Rückgängig“, gelöschte Vorlage, Abwesenheit, „Keine Fahrt“,
  zusätzlicher Fahrtag, unpassende Verschiebung (auch nach Neustart), geänderte
  Fahrzeiten, „Andere“ mit Grenzen, Vorlagenformular, Eintragen vor und nach
  Fahrtbeginn mit und ohne Verschiebung, Zählung der Rückmeldungen, Übernahme der
  Verschiebung von heute aus 6a, 375 pt, Tippflächen, VoiceOver.
- Release 6c, ohne Unterbrechung wie in 6b: Reiter Wetter, Übersicht,
  Eintragsansicht und das Wetter für einen Eintrag in 20 Szenarien mit Tagesplan,
  verschobener Abfahrt und Wegpunkten gegen `tests/ausgabe-6b.json` (erzeugt mit
  `node tests/ausgabe-6b-erzeugen.js` aus dem Git-Stand von 6b).
- Release 6c, Datenversion 17: die Umwandlung 16 → 17 mit `tests/daten-v16.json`
  und aus allen älteren Testdateien, fehlerhafte Dateien, je Fall ein Neustart mit
  nicht passenden abgeleiteten Werten bzw. Zwischenziel ohne zwei Teile.
- Release 6c, Rückfahrt mit Unterbrechung (N9): Orte über den gerundeten Schlüssel
  (auch gerundet gleiche), Strecke je Teil, Wegpunkte umsortieren und löschen,
  Teil 1 bzw. Teil 2 kalt und nass, Warnungen je Teil, Kachel, „vorbei“ und
  Aufenthalt, Verschieben je Teil mit Grenzen, „Andere“, Eintragen nach Plan und
  abweichend, „Neu berechnen“, geänderte und gelöschte Vorlage, Rückmeldung und
  Statistik zählen einmal, Zwischenziel nicht geladen, „Wetter nachtragen“,
  Vorlagenformular, 375 pt, Tippflächen, Kontrast, Zeitumstellung.

Die Tests zur Ansicht „Jetzt“ und zum aktuellen Standort für das Wetter (oben
unter 4d, 4e, 5c und 5d genannt) sind mit 5e entfallen.

Die Seite lädt die App unsichtbar mit eigenem Speicherplatz; echte Daten werden
nicht berührt.

**Wetter in den Tests:** Die Wetterdienste werden nicht abgefragt. Die Tests
ersetzen `fetch` durch einen Platzhalter, der mit aufgezeichneten Antworten
antwortet (`tests/wetter-*.json`, aufgezeichnet am 25.10.2026 für erfundene
Koordinaten; Ortsnamen, Warngebiete und Kennungen sind durch erfundene ersetzt;
`tests/wetter-rueckblick.json` ist der Rückblick für den 12.–23.10.2026; die
Sonnenauf- und -untergangszeiten in `tests/wetter-open-meteo*.json` sind
erfunden und werden in den Tests in der Ortszeit des Testgeräts gesetzt; seit
5d enthalten die Dateien erfundene Werte für Luftfeuchte und Globalstrahlung).
`tests/wetter-gefuehlt.json` ist ganz erfunden: eine Woche an zwei erfundenen
Orten (Fahrt nach Osten) mit Wind aus Ost (Gegen- bzw. Rückenwind), aus Nord
(Seitenwind) und einem sonnigen Tag; ihre gefühlte Temperatur ist mit der
Formel von Open-Meteo gerechnet und wie die API gerundet.
Für die einzelnen Fälle setzen die Tests die aufgezeichnete Vorhersage auf
ruhiges Wetter und ändern dann gezielt einzelne Werte; für Wegpunkte setzen sie
die Vorhersage eines weiteren Orts aus den Aufzeichnungen zusammen. Die Tests laufen in jeder
Zeitzone; zwei Prüfungen zur Zeitumstellung laufen nur in der Zeitzone
Europe/Berlin. Seit 5g bekommen die Zeitstempel der Aufzeichnungen (aus
Europe/Berlin) außerhalb Berlins die Uhrzeit, die sie in Berlin hatten, in der
Gerätezeit (06:00 in Berlin → 06:00 in Tokyo; in der Nacht der Zeitumstellung
entfällt die doppelte Stunde); die Prüfungen zum Lesen der Aufzeichnungen nutzen
sie unverändert. Vorher lagen östlich von Berlin (z. B. Asia/Tokyo) die Fahrten
vor bzw. hinter der Aufzeichnung.

**In mehreren Zeitzonen:** `tests/zeitzonen-test.js` öffnet die Testseite
headless in Europe/Berlin, UTC, America/New_York und Asia/Tokyo, je hell und
dunkel (benötigt Node.js und Playwright):

```sh
node tests/zeitzonen-test.js
```

**Regel:** Jedes Release erweitert `tests/test.html` um Tests für alle neuen
Funktionen, und der Pull Request beschreibt die Ergebnisse.

Aufruf im Browser, z. B. nach der Veröffentlichung unter
`https://aeckert-dev.github.io/rad-km/tests/test.html`, oder lokal über einen
kleinen Webserver (direkt als Datei geöffnet blockiert der Browser den
Zugriff):

```sh
python3 -m http.server 8000
# dann http://localhost:8000/tests/test.html öffnen
```

Oben steht „Alle … Tests bestanden“ oder die Anzahl der Fehler.

**Offline und Updates:** `tests/offline-update-test.js` spielt in einem echten
Browser durch, was der Service Worker tut: erster Start, Start ohne Netz,
Veröffentlichung einer neuen Version, Hinweis „Neue Version verfügbar“, „Neu
laden“, alle Dateien aus dem Zwischenspeicher, nur eine JS-Datei bzw. nur das
CSS geändert, vor „Neu laden“ der bisherige und danach der neue Satz
vollständig, eine auf dem Server fehlende Datei (kein halber Satz), der
Übergang von 5a.1 (eine Datei) auf die aufgeteilte App (5a.1 holt der Test
mit Git aus dem Commit `52cd779`; ohne Git wird dieser Teil übersprungen),
geänderter Service Worker, Wetter beim Start und ohne Netz, seit 5e der nächste
Fahrtag mit einer Datei aus 5d („aktueller Standort“ gewählt, heute kein
Fahrtag) mit und ohne Netz, ohne jede Standortabfrage (die Erlaubnis ist
erteilt, jede Abfrage würde gezählt), die Übernahme einer in 6a verschobenen
Abfahrt von heute und das Löschen einer von gestern beim Start (die Wetterdienste
antworten dabei mit den Aufzeichnungen aus `tests/`), seit 6c das Update von 6b
(aus dem Commit `2aefb00`) mit Tagesplänen und dem von 6b gespeicherten Wetter. Dabei prüft
er jedes Mal, dass die Daten im `localStorage` unverändert bleiben, und lässt
die Testseite unter dem aktiven Service Worker laufen. Er arbeitet mit einer Kopie der App und einem
eigenen Webserver, der sich wie GitHub Pages verhält. Aufruf (benötigt
Node.js und Playwright):

```sh
node tests/offline-update-test.js
```

## Dateistruktur

Die App ist auf mehrere Dateien verteilt, damit man für eine Änderung nur die
betroffenen Dateien lesen muss. Alle JavaScript-Dateien sind normale Skripte
(keine Module) und teilen sich einen gemeinsamen Bereich: Eine Funktion aus
`js/daten.js` ist in jeder anderen Datei aufrufbar. `index.html` lädt sie in
fester Reihenfolge; Code, der schon beim Laden läuft, steht nur in
`js/grundlagen.js`, `js/daten.js` und `js/start.js` (diese zuletzt).

| Datei | Inhalt |
|---|---|
| `index.html` | Grundgerüst: Überschrift, Inhaltsbereich, untere Reiterleiste, zwei Fenster (Formulare, Rückfragen), Einbindung von CSS und JS |
| `css/app.css` | Aussehen; die Farben stehen als Variablen in `:root`, für den Dunkelmodus werden nur diese ausgetauscht |
| `js/grundlagen.js` | Grundeinstellungen (`APP_VERSION`, `DATEN_VERSION`, Speicherschlüssel, Konstanten) und Hilfsfunktionen für Datum, Zahlen, Text |
| `js/daten.js` | Datenmodell: Standardwerte, Laden, Prüfen, Umwandeln (`MIGRATIONEN`), Speichern |
| `js/berechnungen.js` | Kilometerstand, Summen, Prognosen, Jahresziel, Zusammenfassung der Einträge |
| `js/statistik.js` | Reiter Fahrten (Einträge \| Statistik): Fahrtage und Kennzahlen, Diagramm (SVG, ohne Bibliothek), Jahresziele mit Formular, Wetter-Statistik und „Wetter nachtragen …“ |
| `js/wartung.js` | Werkstatt (Berechnung): Fälligkeit (Zeitfenster, Intervall), offene Aufträge, berechnete Standard-Zuordnung, Vorschläge |
| `js/kalender.js` | Kalenderdatei (`.ics`) zum Termin eines geplanten Auftrags (Zeiten in UTC aus Europe/Berlin, Vorlaufzeit), Stand im Kalender (`imKalender`) |
| `js/wartung-ansicht.js` | Reiter Wartung (Aktuell \| Verlauf), Wartungsarten (für Einstellungen → Wartungsarten): Aufträge, Termin mit Vorlaufzeit, „In Kalender übernehmen“ (Karte, Fenster, Hinweis auf veralteten Eintrag), Erledigt eintragen, Aufgaben, Mängel, Wartungsarten, Prüfbildschirm nach der Umwandlung auf Version 8 |
| `js/wetter.js` | Wetter (Logik): Abruf von Open-Meteo, DWD und Bright Sky (Strecke und aktiver weiterer Ort in einer Abfrage), Zwischenspeicher, Ampel, Glätte, Kleidung (Grundlage der Stufe), Wind (Pfeilrichtung und -farbe), Sonnenauf- und -untergang, bestes Abfahrtsfenster, Ansicht für Reiter und Kachel (nächster Fahrtag, heute, weiterer Ort), Vorschau „Abfahrt … ändern“, Wetter je Eintrag mit Zeitfenster, Rückblick (auch Ergänzen der Werte „beim Fahren“), Ampel und Wind einer gespeicherten Fahrt (seit 5i), Zeitleiste: Achse, Balken „geplant“ und „beste“, Zeile je Viertelstunde (seit 5j) |
| `js/abwesenheit.js` | Abwesenheit (seit 5g): Tage im Zeitraum, Einträge gehen vor, Hinweis „Urlaub bis …“, Abschnitt „Abwesenheiten“ in Fahrten → Einträge, Formular (Überschneidung), Löschen, abwesende Fahrtage für die Statistik |
| `js/fahrtag.js` | Fahrtag (seit 5e): Fahrtag oder nicht (`istFahrtag`: Wochentag oder zusätzlich, seit 6a), zusätzliche Fahrtage (Angebote, Hinzufügen, Zurücknehmen), nächster Fahrtag („vorläufig“, Vorlauf, außerhalb der Vorhersage, „Keine Fahrt“, seit 5g Abwesenheit), Auswahl im Reiter Wetter (Heute \| Nächster \| Ort, 2-Stunden-Regel), verschobene Abfahrt (Zeitfenster, Grenzen, Abweichung als Text) |
| `js/tagesplan.js` | Tagesplan (seit 6b): Zeiten je Vorlage, Plan je Datum, zentrale Funktion `fahrtZeitenAm` für die Zeiten eines Tages, Übernahme der Verschiebung aus 6a, Auswahl „Geplant:“ mit „Andere“ und Hinweisen |
| `js/unterbrechung.js` | Rückfahrt mit Unterbrechung (seit 6c): Zeitfenster der ganzen Rückfahrt, Strecke je Teil mit Zwischenziel und Zuordnung der Wegpunkte, gemeinsame Werte und gemeinsame Empfehlung beider Teile |
| `js/gefuehlt.js` | Gefühlt beim Fahren: Formel wie Open-Meteo, Luftstrom am Körper, Wind auf Körperhöhe, Fahrgeschwindigkeit, Rechnung je Fahrt (Teilstrecken, kältester Schritt, ohne Richtung), Windlage, Plausibilität |
| `js/orte.js` | Ortseingabe: Koordinaten und Kartenlinks lesen, Ortssuche beim Tippen (Verzögerung, Abbruch, Umlaute), zuletzt gewählte Orte, Namensvorschlag über die Gemeinde des DWD |
| `js/wetter-ansicht.js` | Reiter Wetter (Umschalter, eingeklappte vorbeigegangene Fahrten, „Abfahrt … ändern …“ als Fenster von unten mit vier Tasten, Neuberechnung des Eintrags, Weg zum gespeicherten Wetter, Zeitleiste mit Achse, Balken und Antippen eines Felds) und Kachel (mit Windpfeilen, Sonnenzeile und „im Stehen · beim Fahren“), Wetter-Einstellungen (Zeilen der Hauptseite, Seiten „Orte und Strecke“ mit dem Formular eines Orts, „Kleidung“ mit Umschalter, Fahrgeschwindigkeit, Plausibilität im Testmodus, Stufe, Regenzusatz und „Änderungen“, „Ampel-Grenzen“, Fahrzeiten), Rückmeldung nach der Fahrt (seit 5g je Körperbereich mit „Alles passte“, Gesamturteil und Kommentar), Änderungsprotokoll, Zählung ab der letzten Änderung, Hinweise zur Stufe und je Bereich, Übersicht „Wo“ je Stufe und letzte Kommentare |
| `js/uebersicht.js` | Reiter Übersicht, Eintragsliste (für Fahrten → Einträge), Eintragsansicht (seit 5i jede gespeicherte Fahrt wie die Fahrt-Karte), Eintragsformular, Kilometerstand für ein Datum |
| `js/einstellungen.js` | Reiter Einstellungen: Hauptseite, Unterseiten (`EINSTELLUNGEN_SEITEN`), Fahrrad, Vorlagen (seit 6b mit Zeiten, seit 6c Formular als Seite mit Unterbrechung und Zwischenziel), Fahrtage, Bedienung (Anzeigedauer von „Rückgängig“) |
| `js/sicherung.js` | Datensicherung: Export, Prüfung vor dem Teilen, Vergleich mit einer Sicherung, Import |
| `js/oberflaeche.js` | Bausteine der Oberfläche: Fenster, Rückfrage, Meldung, Rückgängig; `zeichnen()`, Reiter, Unterseiten, Umschalter, Wege zu den Einstellungen, Verankern der Reiterleiste |
| `js/bedienung.js` | Zuordnung der Klicks und Eingaben (`data-action`, `data-change`, `data-input`, `data-enter`) zu den Funktionen |
| `js/start.js` | Anmeldung des Service Workers, Hinweis „Neue Version verfügbar“, Start der App |
| `sw.js` | Service Worker (siehe unten) |
| `tests/` | Testseite, Offline-Test, Test in mehreren Zeitzonen (`zeitzonen-test.js`) und erfundene Testdateien (siehe „Tests“) |

Neue Dateien müssen in `index.html` **und** in der Liste `DATEIEN` in `sw.js`
eingetragen werden; `tests/test.html` prüft, dass beide übereinstimmen.

`sw.js` ist der Service Worker. Er speichert alle Dateien der App als
vollständigen Satz für den Start ohne Netz, vergleicht sie nach dem Start mit
den Dateien auf dem Server und übernimmt eine neue Version erst nach „Neu
laden“ – immer alle Dateien gemeinsam, alte und neue werden nie gemischt.
Eine neue Version erkennt er am Inhalt der Dateien, eine Versionsnummer muss
dafür nicht gepflegt werden. Abrufe der Wetterdienste gehen an ihm vorbei
direkt ins Netz; ohne Netz nimmt die App den eigenen Zwischenspeicher
`radkm-wetter`.
