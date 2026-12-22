// Rad-km · Fahrtag: Fahrtag oder nicht (Wochentag bzw. zusätzlicher Fahrtag, N7), nächster Fahrtag (B13), Auswahl im Reiter Wetter (B14) und „Abfahrt heute ändern“ (verschobene Abfahrt)
"use strict";

// Open-Meteo liefert die Vorhersage für 8 Tage (forecast_days): heute bis heute + 7
const VORHERSAGE_TAGE = 8;
// „Heute“ bleibt im Reiter Wetter Voreinstellung bis 2 Stunden nach dem Ende der Rückfahrt
const HEUTE_VORGABE_MIN = 120;
// Tasten „Abfahrt heute ändern“ (ab 5i, B21): um so viele Minuten verschiebt ein
// Druck die gewählte Abfahrt (die Schritte addieren sich)
const ABFAHRT_SCHRITTE = [-60, -15, 15, 60];
const FAHRTARTEN = ["hinfahrt", "rueckfahrt"];
const FAHRT_NAME = { hinfahrt: "Hinfahrt", rueckfahrt: "Rückfahrt" };
// Letzte Minute des Tages: eine Fahrt muss vor Mitternacht enden
const TAG_ENDE_MIN = 24 * 60 - 1;

// ---------- Verschobene Abfahrt („Abfahrt heute ändern“, bis 5h „Heute später los“) ----------

// Nur auf dem Gerät (Hilfsspeicher, nicht in den Daten und nicht in der Sicherung):
// { datum, hinfahrt: "HH:MM" | null, rueckfahrt: "HH:MM" | null }. Sie gilt nur am
// Tag "datum"; an jedem anderen Tag zählt sie nicht (und wird beim Start gelöscht).
function abweichungLesen(h = heute()) {
  const leer = { datum: h, hinfahrt: null, rueckfahrt: null };
  let a = null;
  try { a = JSON.parse(localStorage.getItem(ABWEICHUNG_SCHLUESSEL) || "null"); } catch (e) { a = null; }
  const gueltig = istObjekt(a) && a.datum === h && FAHRTARTEN.every(k => (a[k] ?? null) === null || istUhrzeit(a[k]));
  return gueltig ? { datum: h, hinfahrt: a.hinfahrt ?? null, rueckfahrt: a.rueckfahrt ?? null } : leer;
}
// Beim Start: eine Abweichung von einem anderen Tag (oder eine unlesbare) löschen
function abweichungAufraeumen(h = heute()) {
  let roh = null;
  try { roh = localStorage.getItem(ABWEICHUNG_SCHLUESSEL); } catch (e) { return; }
  if (roh === null) return;
  const a = abweichungLesen(h);
  if (!a.hinfahrt && !a.rueckfahrt) abweichungLoeschen();
}
function abweichungLoeschen() { try { localStorage.removeItem(ABWEICHUNG_SCHLUESSEL); } catch (e) { /* nicht verfügbar */ } }
// Speichert die Abweichung (ohne verschobene Fahrt wird der Speicher gelöscht); false, wenn das nicht geht
function abweichungSchreiben(a) {
  try {
    if (!a.hinfahrt && !a.rueckfahrt) localStorage.removeItem(ABWEICHUNG_SCHLUESSEL);
    else localStorage.setItem(ABWEICHUNG_SCHLUESSEL, JSON.stringify({ datum: a.datum, hinfahrt: a.hinfahrt || null, rueckfahrt: a.rueckfahrt || null }));
    return true;
  } catch (e) { return false; }
}

// Geplante Abfahrt einer Fahrt: die übliche Abfahrt, ohne sie der Beginn des Zeitraums
function geplanteAbfahrtVon(f) { return ueblicheAbfahrt(f) ?? f.von; }

// Zeitfenster einer Fahrt am Tag "datum". Mit verschobener Abfahrt verschiebt sich
// der Zeitraum um denselben Betrag (16:00–17:00 mit Abfahrt 18:30 statt 16:00 →
// 18:30–19:30); die Dauer bleibt. Minuten nach Mitternacht, Uhrzeiten und ms.
function fahrtZeitfenster(art, datum, w = daten.einstellungen.wetter, abw = null) {
  const f = w[art], neu = abw && abw.datum === datum ? abw[art] : null;
  const geplant = geplanteAbfahrtVon(f), d = neu ? minutenAus(neu) - minutenAus(geplant) : 0;
  const vonMin = minutenAus(f.von) + d, bisMin = minutenAus(f.bis) + d;
  return { art, vonMin, bisMin, von: uhrzeitAus(vonMin), bis: uhrzeitAus(bisMin), dauer: f.dauer, geplant,
    abfahrt: neu || ueblicheAbfahrt(f), geplanteAbfahrt: neu ? geplant : null, verschoben: !!neu,
    vonMs: zeitpunktAm(datum, vonMin), bisMs: zeitpunktAm(datum, bisMin) };
}
// Fahrzeit (wie in den Einstellungen) für das Zeitfenster: für Abfahrtsfenster und Anzeige
function fahrzeitAus(zf) {
  return { von: zf.von, bis: zf.bis, dauer: zf.dauer, abfahrtAn: zf.abfahrt !== null, abfahrt: zf.abfahrt || zf.von };
}
// Passt eine Abfahrt "neu" für die Fahrt "art" am Tag "datum"? Fehlertext oder null.
// Die Fahrt muss vor Mitternacht enden, und die Hinfahrt muss vor der (ggf.
// verschobenen) Rückfahrt enden.
function abweichungPruefen(art, neu, datum, w = daten.einstellungen.wetter, abw = null) {
  if (!istUhrzeit(neu)) return "Bitte eine Uhrzeit eingeben, z. B. 18:30.";
  const probe = Object.assign({ hinfahrt: null, rueckfahrt: null }, abw, { datum, [art]: neu });
  const hin = fahrtZeitfenster("hinfahrt", datum, w, probe), rueck = fahrtZeitfenster("rueckfahrt", datum, w, probe);
  const z = art === "hinfahrt" ? hin : rueck;
  if (z.vonMin < 0) return "Die Fahrt kann frühestens um 00:00 beginnen.";
  if (z.bisMin > TAG_ENDE_MIN) return "Die Fahrt muss vor Mitternacht enden; späteste Abfahrt " + uhrzeitAus(minutenAus(neu) - (z.bisMin - TAG_ENDE_MIN)) + ".";
  if (hin.bisMin > rueck.vonMin) {
    return art === "hinfahrt" ? "Die Hinfahrt muss vor der Rückfahrt (ab " + rueck.von + ") enden." : "Die Rückfahrt kann erst nach dem Ende der Hinfahrt (" + hin.bis + ") beginnen.";
  }
  return null;
}
// Wie abweichungPruefen, aber für eine Abfahrt in Minuten nach Mitternacht (ab 5i,
// für die Tasten): Abfahrten vor 00:00 oder nach 23:59 sind keine Uhrzeit des Tages.
function abfahrtMinutenPruefen(art, abMin, datum, w = daten.einstellungen.wetter, abw = null) {
  if (abMin < 0) return "Die Fahrt kann frühestens um 00:00 beginnen.";
  if (abMin > TAG_ENDE_MIN) return "Die Fahrt muss vor Mitternacht enden.";
  return abweichungPruefen(art, uhrzeitAus(abMin), datum, w, abw);
}
// Abweichung vom Plan in Minuten als Text: "+1 h 15 min", "−30 min", "wie geplant";
// "vorlesen": für VoiceOver in Worten ("1 Stunde 15 Minuten später als geplant")
function abweichungText(min, vorlesen = false) {
  if (min === 0) return "wie geplant";
  const b = Math.abs(min), h = Math.floor(b / 60), m = b % 60;
  if (vorlesen) {
    const teile = [];
    if (h) teile.push(h + (h === 1 ? " Stunde" : " Stunden"));
    if (m) teile.push(m + (m === 1 ? " Minute" : " Minuten"));
    return teile.join(" ") + (min > 0 ? " später" : " früher") + " als geplant";
  }
  return (min > 0 ? "+" : "−") + [h ? h + " h" : "", m ? m + " min" : ""].filter(Boolean).join(" ");
}
// Die heute gültige Abweichung: nur Fahrten, deren verschobene Abfahrt zu den
// aktuellen Einstellungen passt (sonst gilt die Planung). Ab 5i zuerst beide
// gespeicherten Abfahrten zusammen (Rückfahrt 18:00 und Hinfahrt 16:30 passen
// zueinander, die Hinfahrt aber nicht zur geplanten Rückfahrt 16:00); passt das
// nicht, wie bisher nacheinander (die Hinfahrt gegen die geplante Rückfahrt).
function abweichungFuer(jetzt, w = daten.einstellungen.wetter) {
  const a = abweichungLesen(isoAusDate(new Date(jetzt)));
  const erg = { datum: a.datum, hinfahrt: null, rueckfahrt: null };
  const verschoben = FAHRTARTEN.filter(art => a[art]);
  if (verschoben.every(art => !abweichungPruefen(art, a[art], a.datum, w, a))) verschoben.forEach(art => { erg[art] = a[art]; });
  else FAHRTARTEN.forEach(art => { if (a[art] && !abweichungPruefen(art, a[art], a.datum, w, erg)) erg[art] = a[art]; });
  return erg;
}

// Ende der Fahrten am Tag "datum" in Minuten nach Mitternacht, wenn eine Abfahrt
// verschoben ist; sonst null (für den Hinweis „Fahrtag ohne Eintrag“)
function verschobenesEndeMin(datum, w = daten.einstellungen.wetter) {
  const abw = abweichungFuer(zeitpunktAm(datum, 0), w);
  if (!abw.hinfahrt && !abw.rueckfahrt) return null;
  return Math.max(...FAHRTARTEN.map(art => fahrtZeitfenster(art, datum, w, abw).bisMin));
}
// Ende der Fahrten am Tag "datum" (ms): das spätere Ende von Hin- und Rückfahrt
function fahrtEnde(datum, w = daten.einstellungen.wetter, abw = null) {
  return Math.max(...FAHRTARTEN.map(art => fahrtZeitfenster(art, datum, w, abw).bisMs));
}

// ---------- Nächster Fahrtag ----------

// Zentrale Regel, ob ein Tag ein Fahrtag ist (ab 6a, N7): der Wochentag ist in den
// Einstellungen ein Fahrtag oder das Datum steht in daten.zusatzFahrtage. Einträge
// und Abwesenheiten zählen hier nicht (dafür zaehltAlsFahrtag).
function istFahrtag(datum, fahrtage = daten.einstellungen.fahrtage, zusatz = daten.zusatzFahrtage) {
  return fahrtage.includes(isoWochentag(datum)) || zusatz.includes(datum);
}
// Nur durch daten.zusatzFahrtage ein Fahrtag (der Wochentag selbst ist keiner)
function istZusatzFahrtag(datum, fahrtage = daten.einstellungen.fahrtage, zusatz = daten.zusatzFahrtage) {
  return zusatz.includes(datum) && !fahrtage.includes(isoWochentag(datum));
}
// Ein Tag mit Eintrag „Keine Fahrt“ (0 km) zählt nicht als Fahrtag, ab 5g auch
// kein Tag einer Abwesenheit (außer mit Fahrt: Einträge gehen vor)
function keineFahrtAm(datum, eintraege = daten.eintraege) { return eintraege.some(e => e.datum === datum && e.typ === "tag" && e.km === 0); }
function zaehltAlsFahrtag(datum, fahrtage = daten.einstellungen.fahrtage, eintraege = daten.eintraege, abwesenheiten = daten.abwesenheiten, zusatz = daten.zusatzFahrtage) {
  return istFahrtag(datum, fahrtage, zusatz) && !keineFahrtAm(datum, eintraege) && !abwesendAm(datum, abwesenheiten, eintraege);
}

// Der nächste Fahrtag: heute bis zum Ende der (ggf. verschobenen) Rückfahrt, danach
// der folgende (Fahrtage Mo, Di, Fr: Freitag nach der Rückfahrt schon Montag).
// "vorlaeufig" bis zum geplanten Ende der Rückfahrt am Vortag (Standard 17:00);
// "inVorhersage": der Tag liegt in den 8 Tagen der Vorhersage, sonst gibt es sie
// ab "vorhersageAb". null ohne Fahrtage (auch ohne anstehenden zusätzlichen).
// "zusaetzlich" (ab 6a): nur als zusätzlicher Fahrtag. "abwesenheit" (ab 5g): die zuletzt endende
// Abwesenheit, die bis dahin Fahrtage überspringt (für „Urlaub bis So 03.01.“), sonst null.
function naechsterFahrtag(jetzt, w = daten.einstellungen.wetter, fahrtage = daten.einstellungen.fahrtage, abw = abweichungFuer(jetzt, w), eintraege = daten.eintraege, zusatz = daten.zusatzFahrtage) {
  const h = isoAusDate(new Date(jetzt));
  if (!fahrtage.length && !zusatz.some(d => d >= h)) return null;
  const zaehlt = d => zaehltAlsFahrtag(d, fahrtage, eintraege, daten.abwesenheiten, zusatz);
  let datum = zaehlt(h) && jetzt < fahrtEnde(h, w, abw) ? h : plusTage(h, 1);
  // Höchstens ein Jahr voraus (sonst sind alle Fahrtage als „Keine Fahrt“ eingetragen
  // oder abwesend); danach sucht die App nicht weiter
  for (let i = 0; i < 366 && !zaehlt(datum); i++) datum = plusTage(datum, 1);
  if (!zaehlt(datum)) return null;
  const abwesenheit = abwesenheitVorFahrtag(h, datum, fahrtage, daten.abwesenheiten, zusatz);
  const tage = tageZwischen(h, datum), vortag = plusTage(datum, -1);
  const endgueltigAb = zeitpunktAm(vortag, minutenAus(w.rueckfahrt.bis));
  return { datum, zusaetzlich: istZusatzFahrtag(datum, fahrtage, zusatz), heute: tage === 0, morgen: tage === 1, tage, vorlaeufig: jetzt < endgueltigAb, endgueltigAb, vortag,
    inVorhersage: tage < VORHERSAGE_TAGE, vorhersageAb: plusTage(datum, 1 - VORHERSAGE_TAGE), abwesenheit };
}
// "Heute, Mo 23.11.", "Morgen, Mo 23.11. · vorläufig", "Mo 23.11. · in 3 Tagen · vorläufig";
// ein zusätzlicher Fahrtag (ab 6a) dazu mit "· zusätzlich": "Morgen, Mi 25.11. · zusätzlich · vorläufig"
function fahrtagTitel(n) {
  const tag = wochentag(n.datum) + " " + kurzDatum(n.datum), extra = n.zusaetzlich ? " · zusätzlich" : "", zusatz = extra + (n.vorlaeufig ? " · vorläufig" : "");
  if (n.heute) return "Heute, " + tag + extra;
  if (n.morgen) return "Morgen, " + tag + zusatz;
  return tag + " · in " + tageText(n.tage) + zusatz;
}
// Für die Kachel: "Heute, Mo 23.11.", "Morgen, Mo 23.11. (vorläufig)", "Mo 23.11. (vorläufig)"
function fahrtagKurz(n) {
  const tag = wochentag(n.datum) + " " + kurzDatum(n.datum);
  return (n.heute ? "Heute, " : n.morgen ? "Morgen, " : "") + tag + (n.vorlaeufig ? " (vorläufig)" : "");
}
// "Endgültig ab So 22.11., 17:00" bzw. "… ab heute 17:00"
function endgueltigText(n, h, w = daten.einstellungen.wetter) {
  return "Vorläufige Empfehlung: Die Vorhersage für mehrere Tage im Voraus ist unsicherer. Endgültig ab " +
    (n.vortag === h ? "heute" : wochentag(n.vortag) + " " + kurzDatum(n.vortag) + ",") + " " + w.rueckfahrt.bis + ".";
}
// "Vorhersage für Mo 30.11. gibt es ab Mo 23.11."
function vorhersageAbText(n) {
  return "Die Vorhersage für " + wochentag(n.datum) + " " + kurzDatum(n.datum) + " gibt es ab " + wochentag(n.vorhersageAb) + " " + kurzDatum(n.vorhersageAb);
}

// ---------- Zusätzliche Fahrtage (ab 6a, N7) ----------

// Ein Tag, der einmalig zum Fahrtag werden kann: noch kein Fahrtag, ohne Eintrag
// (Fahrt oder „Keine Fahrt“) und ohne Abwesenheit
function zusatzMoeglich(datum) { return !istFahrtag(datum) && !eintragAm(datum) && !abwesenheitAm(datum); }
// Die beiden Angebote im Reiter Wetter: "heute" (bis zum geplanten Ende der
// Rückfahrt, ohne Verschiebung) und "naechster" (ab morgen der erste mögliche Tag,
// höchstens ein Jahr voraus); je ein Datum oder null
function zusatzAngebote(jetzt, w = daten.einstellungen.wetter) {
  const h = isoAusDate(new Date(jetzt));
  let naechster = null;
  for (let i = 1; i <= 366 && !naechster; i++) if (zusatzMoeglich(plusTage(h, i))) naechster = plusTage(h, i);
  return { heute: zusatzMoeglich(h) && jetzt < fahrtEnde(h, w) ? h : null, naechster };
}
// Zusätzliche Fahrtage ab heute (h), die sich zurücknehmen lassen: [{ datum, grund }].
// "grund": warum der Tag zurzeit nicht zählt („Urlaub“, „krank“, „keine Fahrt“ …),
// sonst null. Ohne Tage, deren Wochentag selbst Fahrtag ist, und ohne Tage mit Fahrt
// (sonst fiele eine gefahrene Fahrt aus der Serie).
function zusatzGeplant(h) {
  const grund = d => {
    if (keineFahrtAm(d)) return "keine Fahrt";
    const a = abwesenheitAm(d);
    return !a ? null : a.grund === "krank" ? "krank" : a.grund === "urlaub" || a.grund === "dienstreise" ? abwesenheitName(a) : "abwesend";
  };
  return daten.zusatzFahrtage.filter(d => d >= h && istZusatzFahrtag(d) && !radtagAm(d)).map(datum => ({ datum, grund: grund(datum) }));
}
// Tipp auf „Auch heute fahren“ bzw. „Auch am Mi 23.12. fahren“ (mit „Rückgängig“).
// Die Ansicht kann älter sein als das Angebot (Ende der Rückfahrt, Mitternacht):
// dann nur neu zeichnen. Nach „Auch heute fahren“ zeigt der Reiter den heutigen Tag.
function zusatzHinzufuegen(datum, jetzt = Date.now()) {
  const an = zusatzAngebote(jetzt), h = isoAusDate(new Date(jetzt));
  if (!datum || (datum !== an.heute && datum !== an.naechster)) { zeichnen(); meldung("Nicht mehr möglich – Ansicht aktualisiert"); return; }
  if (datum === h) wetterWahl = null;
  mitRueckgaengig(() => { daten.zusatzFahrtage = daten.zusatzFahrtage.concat([datum]).sort(); },
    (datum === h ? "Heute, " : "") + tagKurz(datum, h) + " ist zusätzlicher Fahrtag");
  if (datum === h) nachOben();
}
function zusatzZuruecknehmen(datum, jetzt = Date.now()) {
  if (!daten.zusatzFahrtage.includes(datum)) { zeichnen(); return; }
  mitRueckgaengig(() => { daten.zusatzFahrtage = daten.zusatzFahrtage.filter(d => d !== datum); },
    "Zusätzlicher Fahrtag " + tagKurz(datum, isoAusDate(new Date(jetzt))) + " zurückgenommen");
}

// ---------- Auswahl im Reiter Wetter (Umschalter) ----------

// Ein Tipp im Umschalter gilt nur im Arbeitsspeicher und nur, bis sich die
// Voreinstellung ändert (2 Stunden nach dem Ende der Rückfahrt, um 00:00) oder die App neu startet.
let wetterWahl = null; // { wert, schluessel }

// Auswahl im Reiter Wetter: „Heute“ (an einem Fahrtag nach dem Ende der Fahrt bis
// 24:00), „Nächster“ (der nächste Fahrtag; vor dem Ende der Fahrt ist das heute)
// und der weitere Ort, wenn er aktiv ist. Voreinstellung „Heute“ bis 2 Stunden
// nach dem Ende der Rückfahrt, danach „Nächster“. „Heute“ gibt es (ab 6a) auch ohne
// nächsten Fahrtag: ein zusätzlicher Fahrtag ohne eingestellte Fahrtage.
function wetterAuswahl(jetzt, n, w = daten.einstellungen.wetter, abw = null, mitStrecke = true) {
  const h = isoAusDate(new Date(jetzt)), optionen = [];
  let vorgabe = null;
  if (mitStrecke) {
    if (!(n && n.heute) && zaehltAlsFahrtag(h)) {
      optionen.push({ wert: "heute", titel: "Heute", datum: h });
      if (jetzt < fahrtEnde(h, w, abw) + HEUTE_VORGABE_MIN * MINUTE_MS) vorgabe = "heute";
    }
    optionen.push({ wert: "naechster", titel: n && n.heute ? "Heute" : "Nächster", datum: n ? n.datum : null });
    if (!vorgabe) vorgabe = "naechster";
  }
  if (w.weitererOrt && w.weitererOrt.aktiv) {
    optionen.push({ wert: "ort", titel: w.weitererOrt.name, datum: null });
    if (!vorgabe) vorgabe = "ort";
  }
  const schluessel = h + "|" + vorgabe;
  const wert = wetterWahl && wetterWahl.schluessel === schluessel && optionen.some(o => o.wert === wetterWahl.wert) ? wetterWahl.wert : vorgabe;
  return { optionen, vorgabe, wert, schluessel };
}
