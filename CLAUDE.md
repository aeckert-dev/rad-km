# Arbeitsregeln für Rad-km

Das Repository ist öffentlich: Keine persönlichen Daten, keine echten
Kilometer- oder Wartungsdaten, keine Zugangsdaten ins Repository. Testdaten
sind immer erfunden.

## Aufbau

- Die App besteht aus `index.html` (nur Grundgerüst), `css/app.css` und
  JavaScript-Dateien in `js/` – ohne externe Bibliotheken und ohne
  Build-Schritt, direkt über GitHub Pages lauffähig. Dazu kommen der Service
  Worker `sw.js` und ggf. ein Manifest.
- Die JS-Dateien sind normale Skripte (keine Module) mit gemeinsamem globalen
  Bereich und `"use strict"` in jeder Datei. Code, der beim Laden läuft, nur
  in `js/grundlagen.js`, `js/daten.js` und `js/start.js` (wird zuletzt
  geladen).
- **Neue Datei:** in `index.html` einbinden **und** in `DATEIEN` in `sw.js`
  eintragen (gleiche Reihenfolge; `tests/test.html` prüft das).
- Oberfläche, README, Code-Kommentare, Commit-Nachrichten und
  Pull-Request-Beschreibungen sind auf Deutsch. Bezeichner im Code ebenfalls
  deutsch, passend zum vorhandenen Code.
- Die Daten liegen nur im `localStorage` des Geräts. Nichts darf sie ungefragt
  verändern; Prüfungen und Datensicherung lesen nur. Die App ändert auch nie
  selbst Kleidungsstufen (Rückmeldungen ergeben nur Hinweise). Hilfsspeicher
  außerhalb der Daten (nicht in der Sicherung): `radkm-wetter`,
  `radkm-wartungsarten-pruefen`, `radkm-letzte-orte`. `radkm-heute-abfahrt` (5e bis
  6a) wird beim Start nur noch einmal in den Tagesplan übernommen und gelöscht
  (`verschiebungUebernehmen`).
- Die gefühlte Temperatur von Open-Meteo heißt in der Oberfläche „im Stehen“
  (seit 5g, B19; neben „beim Fahren“, in Wertezeile, Tageswerten, Umschalter,
  Protokoll); „gefühlt“ nur in der Erklärung zu anderen Wetter-Apps. Datenfelder
  (`gefuehlt`, `grundlage: "gefuehlt"`) bleiben.
- Sie steht nur einmal: Steht die Kleidungszeile mit „im Stehen …“ dabei,
  entfällt „(im Stehen …)“ in der Wertezeile (`werteText(w, false)`, B15, 5f).
- Rückmeldung je Körperbereich (B18, 5g): Felder und Kommentar werden still
  gespeichert (ohne Meldung, ohne Neuzeichnen: nur Feld, „Alles passte“ und
  Gesamtzeile ändern sich); eine Meldung mit „Rückgängig“ gibt es nur bei
  „✓ Alles passte“. Das Gesamturteil kommt immer aus `urteilAusBereiche`. In
  der Karte bleibt eine Fahrt mit Angabe bis „Fertig“ oder Reiterwechsel
  (`rueckmeldungOffen`, geleert in `zeichnen()`).
- Zählung der Rückmeldungen je Stufe ab ihrer letzten Änderung
  (`letzteAenderung`): nur Änderungen der Stufe und solche, die ihren Bereich
  verschieben (`auchBetroffen`). Der Umschalter „Stufe wählen nach“ setzt nicht
  zurück (B20, 5h); Fahrten mit anderer Grundlage fallen über `f.grundlage`
  heraus (`rueckmeldungenSeitAenderung`).
- Abwesenheiten (N3, 5g) gehören zu den Daten (`abwesenheiten`). Einträge
  gehen vor: Ein Tag mit Fahrt zählt trotz Abwesenheit als Fahrtag
  (`abwesendAm`, `zaehltAlsFahrtag`).
- Zusätzliche Fahrtage (N7, 6a): `zusatzFahrtage`, Liste von Daten ohne `id`,
  gehört zu den Daten; vergangene bleiben. Ob ein Tag Fahrtag ist, entscheidet nur
  `istFahrtag` (nie `fahrtage.includes(isoWochentag(…))` direkt); ob er zählt
  (ohne Abwesenheit und „Keine Fahrt“), `zaehltAlsFahrtag`. „zusätzlich“ nur über
  `istZusatzFahrtag` (Wochentag selbst kein Fahrtag). Serie: ein zusätzlicher
  Fahrtag verlängert sie mit Fahrt und beendet sie ohne Fahrt nicht.
- Tagesplan (N8, 6b): Die Zeiten eines Datums liefert nur `fahrtZeitenAm`
  (eingetragene Vorlage, sonst `tagesplaene`, sonst Einstellungen, dazu die
  Verschiebung); nie direkt `einstellungen.wetter.hinfahrt/rueckfahrt` nehmen.
  Ausnahmen: „vorläufig“, „Auch heute fahren“ (`fahrtEndeEinstellungen`) und die
  Fahrgeschwindigkeit. „Arbeit“ = erste Vorlage mit Arbeitsweg
  (`arbeitswegVorlage`), ohne Verschiebung ohne gespeicherten Plan. Was von Vorlagen
  oder Einstellungen abhängt (Vorlage fehlt, Zeiten oder Verschiebung passen nicht),
  ist nie ein Fehler in `pruefen()`: Es bleibt gespeichert, gilt nicht, und der
  Tagesplan nennt den Grund. Zeiten je Fahrt sind eine Liste von Teilen (die
  Rückfahrt ab 6c einer oder zwei). Ohne Auswahl bleibt die Ausgabe wie in 6a
  (`tests/ausgabe-6a.json`), ohne Unterbrechung wie in 6b (`tests/ausgabe-6b.json`);
  ändert ein späteres Release sie bewusst, den Vergleich anpassen.
- Rückfahrt mit Unterbrechung (N9, 6c): Sie bleibt EINE Fahrt. `rueckfahrt` reicht
  von Teil 1 bis Teil 2 und hat dazu `teile` und `ziel`; im Eintrag steht
  `wetter.rueck.unterbrechung`. Auswertung, Zählung und Statistik lesen eine
  gespeicherte Fahrt immer über `mitTeilen` (Werte aus `gemeinsameWerte`). Abgeleitete
  Werte und ein Zwischenziel ohne zwei Teile sind nie ein Fehler in `pruefen()`. Die
  drei Abfahrten heißen `ABFAHRTEN` (`rueckfahrt2` = Teil 2), Name über `abfahrtName`.
  Die Kleidung steht einmal für beide Teile (`gemeinsameEmpfehlung`); „begonnen“ ab
  Teil 1, „Neu berechnen“ danach nur der verschobene Teil. Einträge speichern keine
  Ortsnamen; Strecke dazu nur, wenn sie noch passt (`gespeicherteRouten`).
- Orte in geladenem Wetter findet nur `ortSuche` über den gerundeten Schlüssel
  (`ortSchluessel`), nie über die Position (6c). Abgefragt wird `abfrageOrte`: Strecke,
  aktiver weiterer Ort, Zwischenziele aller Vorlagen mit Unterbrechung, jeder Ort
  einmal. Fehlt einem Teil sein Wetter: Hinweis statt Absturz, Speichern geht immer.
- Wegpunkte haben eine `id` (6c); die Zuordnung eines Zwischenziels hängt daran, nie
  an der Position. Kennungen nicht wieder vergeben.
- Eintragen bei anderem Plan (N8, 6b): Hat die Fahrt begonnen, kommen nur
  `WETTERWERTE_FAHRT` aus der eingetragenen Zeit, die Empfehlung aus dem Plan
  (`eintragWetterSetzen`, sinngemäß B22).
- Verschobene Abfahrt (B21, 5i; ab 6b im Tagesplan, auch für den nächsten
  Fahrtag, ein Mechanismus): „Abfahrt … ändern …“ nur über die Tasten
  `ABFAHRT_SCHRITTE` (kumulativ, keine freie Eingabe); Grenzen über
  `abfahrtMinutenPruefen`/`abweichungPruefen`, eine Taste über der Grenze ist
  `disabled` mit Grund per `aria-describedby`. „Neu berechnen“ eines
  gespeicherten Eintrags (B22): Hat die Fahrt begonnen (`jetzt` ≥ Beginn des
  neuen Zeitfensters), nur `WETTERWERTE_FAHRT`; Stufe, Empfehlung, Grundlage,
  `empfohlenAm` und Rückmeldung bleiben.
- Eintragsansicht (N6, 5i): jede gespeicherte Fahrt aus denselben Bausteinen
  wie die Fahrt-Karte (`werteText`, `gefuehltZeileHtml`, `kleidungBereicheHtml`,
  `windHtml`, `windPfeilHtml`), nur aus gespeicherten Werten; Ampel-Begründung
  über `ampelGespeichert` (Regeln in `ampelGruende`, gemeinsam mit
  `fahrtBewerten`), Wind über `windGespeichert`. Änderungen an der Karte
  betreffen beide.
- Zeitleiste der Viertelstunden (B23, 5j): Achse (`zeitachse`), Balken
  „geplant“/„beste“ (`zeitleisteBalken`, Ausrichtung der Beschriftung über
  `zeitbalkenAusrichtung`) und Zeile beim Antippen (`feldDetail`) richten sich
  nach der kleinsten Breite `ZEITLEISTE_BREITE` (311 px bei 375 pt), ohne
  Messen. Felder mit `margin: 0 1px`, damit jede Trennlinie bei i/n liegt.
  Antippen (`zeitleisteFeld`) ändert nur das DOM. Je Feld stehen alle Gründe in
  `gruende`; `grund` bleibt der erste (für `meiden` und die Texte).
- Meldungen mit „Rückgängig“ bleiben `einstellungen.rueckgaengigSekunden` lang
  (W17, 6a; `RUECKGAENGIG_STUFEN`), alle anderen 1,8 s bzw. `dauer`.
- Den Standort des iPhones fragt nur „📍 Aktueller Standort“ im Ortsformular ab
  (auf Tipp); das Wetter nie (seit 5e).
- Für das iPhone optimiert, Hell- und Dunkelmodus über die Farbvariablen in
  `:root` (`css/app.css`).
- Seitenaufbau: feste Seitenhöhe, nur `main` scrollt, die Reiterleiste ist
  nicht `position: fixed` (B3, 5c). Höhe der Reiter und freie Home-Zone über
  `--reiter-hoehe`, `--home-abzug`, `--home-frei` in `:root` (B11, 5d); was
  sich an der Leiste ausrichtet (z. B. `#toast`), nutzt diese Variablen. Zum Scrollen nach oben `nachOben()` statt
  `window.scrollTo`. Längere Formulare als Unterseite der Einstellungen
  (`EINSTELLUNGEN_SEITEN`, ggf. `formular: true`) statt als Fenster.

## Datei → Inhalt (nur die betroffenen Dateien lesen)

| Datei | Inhalt |
|---|---|
| `index.html` | Grundgerüst, Reiterleiste, Fenster, Einbindung von CSS und JS |
| `css/app.css` | Aussehen, Farbvariablen, Dunkelmodus |
| `js/grundlagen.js` | `APP_VERSION`, `DATEN_VERSION`, Speicherschlüssel, Konstanten; Hilfsfunktionen Datum/Zahlen/Text |
| `js/daten.js` | Datenmodell: Standardwerte, Laden, Prüfen, `MIGRATIONEN`, Speichern |
| `js/berechnungen.js` | km-Stand, Summen, Prognosen, Jahresziel, Zusammenfassung der Einträge |
| `js/statistik.js` | Reiter Fahrten (Einträge \| Statistik, darunter die Abwesenheiten), Fahrtage/Kennzahlen (Fahrtage ohne Eintrag ohne Abwesenheiten, Serie mit zusätzlichen Fahrtagen), Diagramm, Jahresziele, Wetter-Statistik, „Wetter nachtragen“ |
| `js/wartung.js` | Werkstatt-Berechnung: Fälligkeit (`intervallStatus`, `saisonStatus`), `werkstattLage`, Standard-Zuordnung, Vorschläge |
| `js/kalender.js` | Kalenderdatei (.ics) zum Termin eines geplanten Auftrags (UTC aus Europe/Berlin, Vorlaufzeit), Stand im Kalender (`imKalender`) |
| `js/wartung-ansicht.js` | Reiter Wartung (Aktuell \| Verlauf), Wartungsarten-Liste, Aufträge, Termin mit Vorlaufzeit, Kalender (Knopf in der Karte, Fenster, veralteter Eintrag), Abschluss, Aufgaben, Mängel, Wartungsarten, Prüfbildschirm |
| `js/wetter.js` | Wetter-Logik: Abruf (Strecke + aktiver weiterer Ort in einer Abfrage), Zwischenspeicher, Ampel (`fahrtBewerten`, `ampelGruende`, `ampelErgebnis`, `ampelGespeichert`), Zeitleiste (`zeitachse`, `zeitleisteBalken`, `feldDetail`), Kleidung (`stufenGrundlage`), Wind (Pfeilrichtung/-farbe, `windZeile`, `windGespeichert`), Sonnenauf-/untergang, Abfahrt, `wetterAnsicht` (nächster Fahrtag, heute, weiterer Ort), Wetter je Eintrag mit Zeitfenster (`WETTERWERTE_FAHRT`), Rückblick (`rueckblickUebernehmen`, `gespeicherteZeiten`) |
| `js/abwesenheit.js` | Abwesenheit: `abwesenheitAm`, `abwesendAm` (Einträge gehen vor), Hinweis „Urlaub bis …“ (`abwesenheitVorFahrtag`), Abschnitt in Fahrten → Einträge, Formular (Überschneidung), Löschen, `abwesendeFahrtage` (Statistik) |
| `js/fahrtag.js` | Zentrale Regel `istFahrtag`/`istZusatzFahrtag`, zusätzliche Fahrtage (`zusatzAngebote`, `zusatzGeplant`, `zusatzHinzufuegen`, `zusatzZuruecknehmen`), nächster Fahrtag (`naechsterFahrtag`, „vorläufig“, Vorlauf, außerhalb der Vorhersage, „Keine Fahrt“, Abwesenheit), Auswahl im Reiter Wetter (`wetterAuswahl`, 2-Stunden-Regel), Grenzen einer Verschiebung (`fahrtZeitfenster`, `abweichungPruefen`, `abfahrtMinutenPruefen`, `verschiebungenPruefen`, `abweichungText`, `ABFAHRT_SCHRITTE`), `fahrtEndeEinstellungen` |
| `js/tagesplan.js` | Tagesplan (N8): Zeiten je Vorlage (`vorlageZeiten`, `fahrzeitenAus`, `eigeneZeitLesen`), Plan je Datum (`tagesplanAm`, `tagesplanSetzen`, `planWirksam`, `andererPlan`), zentrale Funktion `fahrtZeitenAm`, `geplantesEndeMin`, `planMitVerschiebung`, `verschiebungUebernehmen`, Auswahl „Geplant:“ (`tagesplanHtml`, `planWaehlen`, „Andere“ `planZeitGeaendert`, `planFelderBehalten`) |
| `js/unterbrechung.js` | Rückfahrt mit Unterbrechung (N9): `rueckfahrtAusTeilen`, `abfahrtFenster`, Strecke je Teil (`teilRoute`, `teilWeg`, `wegpunktLage`, `zwischenzielOrte`, `gespeicherteRouten`), `gemeinsameEmpfehlung`, `gemeinsameWerte`, `mitTeilen` |
| `js/gefuehlt.js` | Gefühlt beim Fahren: Formel wie Open-Meteo, Luftstrom, Wind auf 1,5 m, Fahrgeschwindigkeit, `fahrtGefuehlt` (Teilstrecken, kältester Schritt, ohne Richtung), Windlage, Plausibilität |
| `js/orte.js` | Ortseingabe: Koordinaten/Kartenlinks lesen (`ortAusText`), Ortssuche beim Tippen (Verzögerung, Abbruch, Umlaute), zuletzt gewählte Orte, Namensvorschlag (DWD-Gemeinde) |
| `js/wetter-ansicht.js` | Reiter Wetter (Umschalter, eingeklappt „vorbei ›“, „Abfahrt … ändern …“ als Fenster von unten mit vier Tasten, `eintragWetterNachVerschiebung`, Link zum gespeicherten Wetter, zusätzliche Fahrtage `zusatzFahrtageHtml`), Zeitleiste (`abfahrtHtml`, `zeitachseHtml`, `zeitbalkenHtml`, `zeitleisteFeld`), Kachel, Windpfeile, „gefühlt · beim Fahren“, Wetter-Einstellungen (Hauptseite; Unterseiten Orte und Strecke, Ort-Formular, Kleidung mit Umschalter/Fahrgeschwindigkeit/Plausibilität im Testmodus, Stufe/Regenzusatz, Änderungen, Ampel-Grenzen), Rückmeldung je Körperbereich („✓ Alles passte“, Felder zyklisch, `gesamtText`, Kommentar, `rueckmeldungOffen` bis „Fertig“/Reiterwechsel), Änderungsprotokoll, Zählung ab der letzten Änderung (`seitTitel`/`seitText`, mit „gemischt“), Hinweise zur Stufe und je Bereich (`kleidungHinweise`), „Wo“ je Stufe mit „passte“, letzte Kommentare, „im Stehen · beim Fahren“ |
| `js/uebersicht.js` | Reiter Übersicht, Eintragsliste (Fahrten → Einträge), Eintragsansicht (`eintragWetterHtml`, `eintragFahrtHtml` wie die Fahrt-Karte), Eintragsformular, Prognosefenster |
| `js/einstellungen.js` | Reiter Einstellungen: Hauptseite, Unterseiten (`EINSTELLUNGEN_SEITEN`), Fahrrad, Vorlagen (Formular als Unterseite „vorlage“ mit Entwurf `formVorlage`, Zeiten, Unterbrechung, Zwischenziel), Fahrtage, Bedienung (`bedienungBereich`) |
| `js/sicherung.js` | Export, Prüfung, Vergleich, Import |
| `js/oberflaeche.js` | Fenster, Rückfrage, Meldung, Rückgängig, `zeichnen()`, Reiter, Unterseiten (`unterseiteZeigen`), Umschalter, Wege, Verankern der Reiterleiste |
| `js/bedienung.js` | `AKTIONEN`: Zuordnung von `data-action`/`data-change` zu Funktionen |
| `js/start.js` | Service Worker anmelden, „Neue Version verfügbar“, Start |
| `sw.js` | Service Worker: vollständiger Satz aller Dateien offline, Update erst nach „Neu laden“ |
| `tests/test.html` | Testseite (lädt `index.html?test` unsichtbar); Testdateien `tests/daten-v*.json`, `tests/wetter-*.json` (u. a. `wetter-gefuehlt.json`, stimmig nach der Formel von Open-Meteo; Zeitstempel aus Europe/Berlin, außerhalb Berlins per `aufGeraetezeit` auf dieselbe Uhrzeit in Gerätezeit gesetzt, `fxRoh` unverändert). Zeitabhängiges immer mit eingespeistem `jetzt` testen |
| `tests/ausgabe-szenarien.js`, `tests/ausgabe-6a.json` | Szenarien und aufgezeichnete Ausgabe von 6a für „ohne Auswahl wie bisher“; neu erzeugen mit `tests/ausgabe-6a-erzeugen.js` (nur bei geänderten Szenarien); ebenso `tests/ausgabe-6b.json` mit `tests/ausgabe-6b-erzeugen.js` für „ohne Unterbrechung wie 6b“ |
| `tests/zeitzonen-test.js` | Testseite headless in Europe/Berlin, UTC, America/New_York, Asia/Tokyo, je hell und dunkel |
| `tests/offline-update-test.js` | Offline-Start, neue Versionen, Update von 5a.1 und 6b mit Playwright |

## Datenmodell

- Jede Änderung am Aufbau der Daten erhöht `DATEN_VERSION` und bekommt eine
  Umwandlung in `MIGRATIONEN`, die alle vorhandenen Daten vollständig erhält.
- README aktualisieren: Abschnitt „JSON-Format“ (Tabellen, Beispiel) und
  „Versionen“.

## Releases

- `APP_VERSION` in `js/grundlagen.js` für jedes Release anpassen. Zählweise
  ab 5c: fortlaufende Buchstaben (5c, 5d …), eine neue Zahl für ein neues
  Thema (6, 6a …); keine „.1“-Korrekturen mehr.
- **Tests:** Jedes Release erweitert `tests/test.html` um Tests für alle neuen
  Funktionen (bei neuer Datenversion auch die Umwandlung aus allen älteren
  Versionen, mit einer erfundenen Testdatei in `tests/`). Die Ergebnisse
  stehen im Pull Request.
- Tests ausführen: `python3 -m http.server 8000` im Repository starten und
  `http://localhost:8000/tests/test.html` öffnen (oder dieselbe Seite headless,
  z. B. mit Playwright). Oben steht „Alle … Tests bestanden“; der Seitentitel
  beginnt mit `OK` bzw. `FEHLER`. Vor dem Pull Request
  `node tests/zeitzonen-test.js` (vier Zeitzonen, hell und dunkel; alle grün).
- Bei Änderungen an `sw.js`, an der Dateiliste oder am Start der App
  zusätzlich `node tests/offline-update-test.js` ausführen (Offline-Start,
  neue Version, „Neu laden“, Übergang von 5a.1, Daten unverändert).
- Was sich nur am iPhone prüfen lässt (Scrollen, Tastatur, Kalender-App,
  Farben), steht im Pull Request ausdrücklich unter „Am iPhone prüfen“.
- README (Bedienung, JSON-Format und ggf. Dateistruktur) mit jedem Release
  aktualisieren.
