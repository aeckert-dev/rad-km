// Rad-km · Szenarien für den Vergleich der Ausgabe mit Release 6a (ab 6b)
//
// Ohne Auswahl im Tagesplan und ohne Verschiebung müssen Reiter Wetter und
// Übersicht aussehen wie in 6a. Diese Datei stellt dafür die App (Fenster "w",
// geladen mit „?test“) auf erfundene Daten der Version 15 und festes, erfundenes
// Wetter und liefert je Szenario den HTML-Text beider Reiter. Sie benutzt nur, was
// es schon in 6a gibt: tests/ausgabe-6a-erzeugen.js hat damit aus dem Stand von 6a
// die Datei tests/ausgabe-6a.json erzeugt, tests/test.html vergleicht damit.
"use strict";

function ausgabeSzenarien(w) {
  const kopie = x => JSON.parse(JSON.stringify(x));
  const zeit = (datum, uhr) => { const [j, m, t] = datum.split("-").map(Number), [hh, mm] = uhr.split(":").map(Number); return new Date(j, m - 1, t, hh, mm).getTime(); };
  const WOHN = { name: "Musterdorf", lat: 51, lon: 10 }, ARBEIT = { name: "Beispielstadt", lat: 51.1, lon: 10.2 }, FERIEN = { name: "Ferienort", lat: 50.5, lon: 9.5 };
  // Vorhersage ab Mo 09.11.2026 für 10 Tage in der Ortszeit des Geräts: am Di 10.11. nachmittags Regen, am Fr 13.11. morgens Sturm und Frost
  const antwort = nr => {
    const m15 = [], stunde = [], tage = [];
    for (let i = 0; i < 960; i++) m15.push(new Date(2026, 10, 9, 0, i * 15).getTime() / 1000);
    for (let i = 0; i < 240; i++) stunde.push(new Date(2026, 10, 9, i).getTime() / 1000);
    for (let i = 0; i < 10; i++) tage.push(new Date(2026, 10, 9 + i).getTime() / 1000);
    const regen = i => i >= 96 + 62 && i <= 96 + 67, sturm = i => i >= 384 + 20 && i <= 384 + 32;
    const t = i => sturm(i) ? -2 : 6 + nr + Math.round(4 * Math.sin((i % 96) / 96 * Math.PI) * 10) / 10;
    return { minutely_15: { time: m15, temperature_2m: m15.map((_, i) => t(i)), apparent_temperature: m15.map((_, i) => t(i) - 3),
      precipitation: m15.map((_, i) => regen(i) ? 0.4 : 0), weather_code: m15.map((_, i) => regen(i) ? 61 : 3), wind_speed_10m: m15.map((_, i) => sturm(i) ? 35 : 12),
      wind_direction_10m: m15.map(() => 230 + 10 * nr), wind_gusts_10m: m15.map((_, i) => sturm(i) ? 65 : 24), relative_humidity_2m: m15.map(() => 80), shortwave_radiation: m15.map(() => 0) },
      hourly: { time: stunde, precipitation_probability: stunde.map((_, i) => i >= 24 + 16 && i <= 24 + 18 ? 80 : 5), soil_temperature_0cm: stunde.map((_, i) => i >= 100 && i <= 105 ? -1 : 6) },
      daily: { time: tage, sunrise: tage.map((_, i) => new Date(2026, 10, 9 + i, 7, 40 + i).getTime() / 1000), sunset: tage.map((_, i) => new Date(2026, 10, 9 + i, 16, 40 - i).getTime() / 1000) } };
  };
  const wetterSetzen = (jetzt, orte, warnung) => {
    const schluessel = orte.map(w.ortSchluessel).join(";"), stand = jetzt - 10 * 60000;
    const wn = warnung ? [{ id: "wn1", ereignis: "WINDBÖEN", stufe: 1, art: "wetter", beginn: zeit("2026-11-10", "12:00"), ende: zeit("2026-11-10", "20:00"), text: "Erfundene Warnung", orte: [] }] : [];
    w.__wetter = { vorhersage: { schluessel, stand, orte: w.vorhersageLesen(orte.map((_, i) => antwort(i)), orte.length) },
      warnungen: { schluessel, stand, quelle: "dwd", orte: orte.map(o => ({ abgedeckt: true, gebiet: "Gemeinde " + o.name, warnungen: kopie(wn) })) }, gebiete: {} };
    w.eval("wetter = window.__wetter; Object.assign(wetterStatus, { laeuft: false, fehlerVorhersage: null, fehlerWarnungen: null })");
  };
  const wetterEinst = aend => Object.assign(kopie(w.standardWetter()), { wohnort: WOHN, arbeitsort: ARBEIT }, aend);
  const vorlagen = [{ id: "v1", name: "Arbeit", km: 12, arbeitsweg: true }, { id: "v2", name: "Arbeit + Termin", km: 15, arbeitsweg: true }];
  const daten = (aend = {}, wetter = {}, einst = {}) => Object.assign({ version: 15, fahrrad: { name: "Test-Rad", startdatum: "2026-11-02", startKm: 100, rahmennummer: "", beschreibung: "" },
    einstellungen: Object.assign({ fahrtage: [1, 2, 5], jahresziele: [], hinweisHeuteAn: true, hinweisHeuteAb: "18:00", rueckgaengigSekunden: 12, wetter: wetterEinst(wetter) }, einst),
    vorlagen, eintraege: [], abwesenheiten: [], zusatzFahrtage: [] }, aend);
  const e = (datum, km, felder) => Object.assign({ id: "e-" + datum, datum, km, vorlage: "Arbeit", notiz: "", typ: "tag", arbeitsweg: true, wetter: null }, felder);
  const fahrt = (von, bis, f) => Object.assign({ temperatur: 7, gefuehlt: 4, niederschlag: 0, regenWahrscheinlichkeit: 5, wind: 12, boeen: 24, ampel: "gruen", kleidung: "stufe5",
    empfehlung: { kopf: "Mütze", hals: "", haende: "Handschuhe", oberkoerper: "Pullover", beine: "Hose", fuesse: "Socken" }, regenkleidung: false, rueckmeldung: null, beimFahren: 2, luftfeuchte: 80,
    windRichtung: 230, windAnteil: { gegen: 1, seite: 0, ruecken: 0 }, teilstrecken: null, geschwindigkeit: 12, grundlage: "fahrt", empfohlenAm: "2026-11-10T04:00:00.000Z", von, bis, abfahrt: von,
    geplanteAbfahrt: null, rueckmeldungBereiche: {}, rueckmeldungKommentar: "" }, f);
  const gespeichert = { quelle: "vorhersage", stand: "2026-11-10T04:00:00.000Z", hin: fahrt("06:00", "07:00"), rueck: fahrt("16:00", "17:00", { ampel: "gelb", regenWahrscheinlichkeit: 80 }) };
  const DI = "2026-11-10", MO = "2026-11-09", MI = "2026-11-11", FR = "2026-11-13";
  const beide = [WOHN, ARBEIT];
  // [Name, Datum, Uhrzeit, Daten, Orte des Wetters (null = keins), Warnung]
  const liste = [
    ["Vorabend, endgültig", MO, "18:30", daten({ eintraege: [e(MO, 12)] }), beide],
    ["Vortag, vorläufig", MO, "12:00", daten({ eintraege: [e(MO, 12)] }), beide],
    ["Fahrtag früh mit Warnung", DI, "05:30", daten(), beide, true],
    ["Fahrtag zwischen den Fahrten", DI, "10:00", daten(), beide],
    ["Fahrtag nach der Rückfahrt", DI, "17:30", daten(), beide],
    ["Fahrtag abends, Hinweis ohne Eintrag", DI, "19:30", daten(), beide],
    ["Hinweis vor dem Ende der Rückfahrt", DI, "15:30", daten({}, {}, { hinweisHeuteAb: "15:00" }), beide],
    ["Fahrtag mit Eintrag und gespeichertem Wetter", DI, "15:00", daten({ eintraege: [e(DI, 12, { wetter: gespeichert })] }), beide],
    ["Eintrag „Arbeit + Termin“, abends", DI, "18:30", daten({ eintraege: [e(DI, 15, { vorlage: "Arbeit + Termin", wetter: gespeichert })] }), beide],
    ["Keine Fahrt", DI, "08:00", daten({ eintraege: [e(DI, 0, { vorlage: null, arbeitsweg: false })] }), beide],
    ["Urlaub, außerhalb der Vorhersage", DI, "18:30", daten({ abwesenheiten: [{ id: "a1", von: DI, bis: "2026-11-24", grund: "urlaub" }] }), beide],
    ["Zusätzlicher Fahrtag heute", MI, "09:00", daten({ zusatzFahrtage: [MI] }), beide],
    ["Kein Fahrtag heute", MI, "09:00", daten(), beide],
    ["Ohne Fahrtage", MI, "09:00", daten({}, {}, { fahrtage: [] }), beide],
    ["Ohne Vorlagen, ohne übliche Abfahrt, Fahrzeit länger als die Dauer", FR, "05:00", daten({ vorlagen: [] }, { hinfahrt: { von: "06:15", bis: "07:45", abfahrtAn: false, abfahrt: "06:30", dauer: 45 },
      rueckfahrt: { von: "15:30", bis: "17:30", abfahrtAn: false, abfahrt: "16:00", dauer: 50 } }), beide],
    ["Übliche Abfahrt später als der Beginn", MO, "20:00", daten({}, { hinfahrt: { von: "06:15", bis: "07:15", abfahrtAn: true, abfahrt: "06:30", dauer: 50 },
      rueckfahrt: { von: "16:00", bis: "17:00", abfahrtAn: true, abfahrt: "16:10", dauer: 45 } }), beide],
    ["Weiterer Ort", DI, "06:10", daten({}, { weitererOrt: Object.assign({ aktiv: true }, FERIEN) }), [WOHN, ARBEIT, FERIEN]],
    ["Ohne Vorhersage", DI, "05:30", daten(), null],
    ["Ohne Orte", DI, "05:30", daten({}, { wohnort: null, arbeitsort: null }), null]
  ];
  const echt = { jetzt: w.Date.now, heute: w.heute, minuten: w.minutenJetzt, export: w.letzterExport };
  const erg = {};
  try {
    w.letzterExport = () => null;
    w.eval("sicherungsErgebnis = null");
    liste.forEach(([name, datum, uhr, d, orte, warnung]) => {
      const jetzt = zeit(datum, uhr);
      w.Date.now = () => jetzt; w.heute = () => datum; w.minutenJetzt = () => w.minutenAus(uhr);
      w.eval("wetterWahl = null; fahrtAufgeklappt.clear(); rueckmeldungOffen.clear(); wetter = { vorhersage: null, warnungen: null, gebiete: {} }");
      w.eval("daten = datenEinlesen(" + JSON.stringify(JSON.stringify(d)) + ")");
      if (orte) wetterSetzen(jetzt, orte, warnung);
      erg[name] = { wetter: w.bildWetter(jetzt), uebersicht: w.bildUebersicht() };
    });
  } finally { w.Date.now = echt.jetzt; w.heute = echt.heute; w.minutenJetzt = echt.minuten; w.letzterExport = echt.export; }
  return erg;
}
if (typeof module !== "undefined") module.exports = { ausgabeSzenarien };
