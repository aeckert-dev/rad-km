// Rad-km · Rückfahrt mit Unterbrechung (N9, ab 6c): Zeitfenster der ganzen Rückfahrt, Strecke je Teil (Zwischenziel, Zuordnung der Wegpunkte), gemeinsame Werte und gemeinsame Empfehlung beider Teile
"use strict";

// Eine Rückfahrt mit Unterbrechung hat zwei Teile und einen Aufenthalt dazwischen. Sie
// bleibt EINE Fahrt: Kleidung, Rückmeldung, Auswertung und Statistik gelten für die
// ganze Rückfahrt mit den gemeinsamen Werten aus gemeinsameWerte. Zeiten und Teile
// eines Datums liefert fahrtZeitenAm (js/tagesplan.js).

/* ---------- Zeiten ---------- */

// Zeitfenster der ganzen Rückfahrt aus denen ihrer Teile (siehe fahrtZeitfenster): vom
// Beginn von Teil 1 bis zum Ende von Teil 2, Abfahrt von Teil 1, dazu "teile" und
// "ziel" (Zwischenziel der Vorlage oder null)
function rueckfahrtAusTeilen(teile, ziel) {
  const [t1, t2] = teile;
  return Object.assign({}, t1, { bisMin: t2.bisMin, bis: t2.bis, bisMs: t2.bisMs, dauer: t1.dauer + t2.dauer, teile, ziel: ziel || null });
}
// Zeitfenster der Abfahrt "art" (ABFAHRTEN) in den Zeiten "z" aus fahrtZeitenAm; ohne
// Unterbrechung hat "rueckfahrt2" keins (null)
function abfahrtFenster(z, art) {
  const teile = z.rueckfahrt.teile;
  return art === "hinfahrt" ? z.hinfahrt : teile ? teile[art === "rueckfahrt2" ? 1 : 0] : art === "rueckfahrt" ? z.rueckfahrt : null;
}
// Aufenthalt zwischen den Teilen: "16:40–17:30"; null, wenn es keinen gibt
function aufenthaltText([t1, t2]) { return t1.bis && t2.von && t1.bis < t2.von ? t1.bis + "–" + t2.von : null; }

/* ---------- Strecke je Teil ---------- */

// Ein Zwischenziel zählt nur, wenn Wohn- und Arbeitsort festgelegt sind
function zielGilt(ziel, w = daten.einstellungen.wetter) { return !!ziel && !!w.wohnort && !!w.arbeitsort; }
// Zwischenziele aller Vorlagen mit Unterbrechung (Format wie in wetterOrte): Sie kommen
// immer in die Wetterabfrage, damit ein anderer Plan sofort und offline sein Wetter hat
function zwischenzielOrte(w = daten.einstellungen.wetter) {
  return planVorlagen().filter(v => !istArbeit(v) && mitUnterbrechung(v.zeiten) && zielGilt(v.zwischenziel, w)).map(v => zielOrt(v.zwischenziel));
}
function zielOrt(ziel) { return { rolle: "zwischenziel", titel: "Zwischenziel", ort: ziel }; }
// Liegt der Wegpunkt mit der Kennung "id" vor oder nach dem Termin oder gar nicht auf
// der Strecke? Ohne Angabe (z. B. später ergänzt) nach dem Termin
function wegpunktLage(ziel, id) { const l = (ziel.wegpunkte || {})[id]; return WEGPUNKT_LAGEN.includes(l) ? l : "nach"; }
// Strecke von Teil 1 bzw. 2 (nr = 0, 1): { orte, strecken, mitZiel }. Ohne Zwischenziel
// die normale Strecke. Orte und Teilstrecken stehen wie in streckenOrte und
// teilstrecken in der Richtung der Hinfahrt (Teil 1: Zwischenziel → Arbeitsort,
// Teil 2: Wohnort → Zwischenziel); gefahren wird umgekehrt ("rueck"). Ob eine
// Teilstrecke für den Wind zählt, gilt wie in den Einstellungen, neue zählen immer.
// Benachbarte Orte, die gerundet gleich sind, stehen nur einmal da.
function teilRoute(nr, ziel, w = daten.einstellungen.wetter) {
  const alle = streckenOrte(w);
  if (!zielGilt(ziel, w)) return { orte: alle, strecken: teilstrecken(w), mitZiel: false };
  const lage = nr === 0 ? "vor" : "nach", mitte = alle.filter(x => x.rolle === "wegpunkt" && wegpunktLage(ziel, x.ort.id) === lage);
  const reihe = nr === 0 ? [zielOrt(ziel), ...mitte, alle[alle.length - 1]] : [alle[0], ...mitte, zielOrt(ziel)];
  const orte = [];
  reihe.forEach((x, i) => {
    const vor = orte[orte.length - 1];
    if (!vor || ortSchluessel(vor.ort) !== ortSchluessel(x.ort)) orte.push(x);
    else if (i === reihe.length - 1 && orte.length > 1) orte[orte.length - 1] = x; // Anfang und Ende bleiben
  });
  return { orte, mitZiel: true, strecken: streckenAus(orte, (a, b) => { const i = alle.indexOf(a); return i < 0 || alle[i + 1] !== b || w.windTeilstrecken[i] !== false; }) };
}
// "Beispielstadt → Terminort"
function teilWeg(nr, ziel, w = daten.einstellungen.wetter) {
  return !zielGilt(ziel, w) ? null : nr === 0 ? w.arbeitsort.name + " → " + ziel.name : ziel.name + " → " + w.wohnort.name;
}
// Das Zwischenziel für einen Eintrag: das der eingetragenen Vorlage, sonst der
// geplanten (ein Eintrag speichert keine Orte); null, wenn es keins (mehr) gibt
function zielFuerEintrag(e) {
  const plan = tagesplanAm(e.datum), v = eingetrageneVorlage(e) || (plan && plan.art === "vorlage" ? daten.vorlagen.find(x => x.id === plan.vorlageId) : null);
  return v && zielGilt(v.zwischenziel) ? v.zwischenziel : null;
}
// Sind die gespeicherten Teilstrecken (Länge, Kurs) noch die der Strecke "strecken"?
function streckePasst(gespeichert, strecken) {
  const jetzt = strecken.filter(t => t.laenge > 0);
  return Array.isArray(gespeichert) && gespeichert.length === jetzt.length &&
    gespeichert.every((t, i) => t.laenge === Math.round(jetzt[i].laenge * 10) / 10 && t.kurs === Math.round(jetzt[i].kursRueck) % 360);
}
// Strecken beider Teile einer gespeicherten Rückfahrt mit Zwischenziel, wenn sie noch
// zum heutigen Zwischenziel und den Wegpunkten passen, sonst null (dann stehen in der
// Eintragsansicht keine Ortsnamen, und „Wetter nachtragen“ lässt die Rückfahrt, wie sie ist)
function gespeicherteRouten(e) {
  const u = e.wetter && e.wetter.rueck && e.wetter.rueck.unterbrechung, ziel = u && u.zwischenziel ? zielFuerEintrag(e) : null;
  if (!ziel) return null;
  const routen = u.teile.map((t, i) => Object.assign(teilRoute(i, ziel), { ziel, weg: teilWeg(i, ziel) }));
  // Ein Teil ohne gespeicherte Teilstrecken passt nur zu einer Strecke ohne Länge oder ohne Werte „beim Fahren“
  return routen.every((r, i) => streckePasst(u.teile[i].teilstrecken || (u.teile[i].beimFahren === null ? null : []), r.strecken) ||
    (u.teile[i].beimFahren === null && u.teile[i].teilstrecken === null)) ? routen : null;
}

/* ---------- Gemeinsame Werte und Empfehlung ---------- */

// Gemeinsame Kleidung für beide Teile: Stufe nach dem kälteren Teil (nach der
// eingestellten Grundlage; fehlt einem Teil „beim Fahren“, für beide „im Stehen“),
// Regenzeug nach der höheren Regenwahrscheinlichkeit. "teile": je Teil { gefuehlt,
// beimFahren (Ergebnis von fahrtGefuehlt oder null), regen (% oder null) }. Liefert
// { grundlage, kleidung, massgeblich: { stufe, regen } } mit den Nummern (1, 2) der
// Teile, nach denen sich Stufe und Regenzeug richten (gleich = beide).
function gemeinsameEmpfehlung(teile, k = daten.einstellungen.wetter.kleidung) {
  const r1 = x => Math.round(x * 10) / 10, alleFahrt = teile.every(t => t.beimFahren);
  const je = teile.map(t => stufenGrundlage(t.gefuehlt, alleFahrt ? t.beimFahren : null, k)), wert = Math.min(...je.map(x => x.wert));
  const regenWerte = teile.map(t => t.regen).filter(x => x !== null), regen = regenWerte.length ? Math.max(...regenWerte) : null;
  const kleidung = kleidungFuer(wert, regen, k), nummern = passt => teile.map((t, i) => passt(t, i) ? i + 1 : 0).filter(Boolean);
  return { grundlage: je[0].grundlage, kleidung, massgeblich: { stufe: nummern((t, i) => r1(je[i].wert) === r1(wert)), regen: kleidung.mitRegen ? nummern(t => t.regen === regen) : [] } };
}
// "Teil 1", "Teil 2" bzw. "beide Teile"; "" ohne Angabe
function teileText(nummern) { return nummern.length > 1 ? "beide Teile" : nummern.length ? "Teil " + nummern[0] : ""; }

// Die Werte der ganzen Rückfahrt aus den gespeicherten Werten ihrer Teile (Felder
// WETTERWERTE_FAHRT), für Eintrag, Auswertung und Statistik:
// - Temperatur, „im Stehen“ und „beim Fahren“: das Kleinste ("beimFahren" null, wenn
//   es einem Teil fehlt); Niederschlag: Summe; Regenwahrscheinlichkeit und Böen: das
//   Größte; Wind: Mittel nach der Dauer; Ampel: die schlechtere;
// - Windrichtung, Windlage, Teilstrecken, Luftfeuchte und Geschwindigkeit: vom Teil,
//   der für die Stufe maßgeblich ist (der kältere nach "grundlage");
// - von und Abfahrt von Teil 1, bis von Teil 2.
function gemeinsameWerte(teile, grundlage) {
  const r1 = x => Math.round(x * 10) / 10, [t1, t2] = teile, alle = k => teile.map(t => t[k]);
  const fahrt = alle("beimFahren").every(x => x !== null), k = grundlage !== "gefuehlt" && fahrt ? "beimFahren" : "gefuehlt";
  const kalt = t2[k] < t1[k] ? t2 : t1, dauer = teile.map(t => Math.max(1, minutenAus(t.bis) - minutenAus(t.von))), regen = alle("regenWahrscheinlichkeit").filter(x => x !== null);
  return {
    temperatur: Math.min(...alle("temperatur")), gefuehlt: Math.min(...alle("gefuehlt")), niederschlag: r1(t1.niederschlag + t2.niederschlag),
    regenWahrscheinlichkeit: regen.length ? Math.max(...regen) : null,
    wind: r1((t1.wind * dauer[0] + t2.wind * dauer[1]) / (dauer[0] + dauer[1])), boeen: Math.max(...alle("boeen")),
    ampel: AMPELFARBEN[Math.max(...alle("ampel").map(f => AMPELFARBEN.indexOf(f)))],
    beimFahren: fahrt ? Math.min(...alle("beimFahren")) : null, luftfeuchte: kalt.luftfeuchte, windRichtung: kalt.windRichtung, windAnteil: kalt.windAnteil,
    teilstrecken: kalt.teilstrecken, geschwindigkeit: kalt.geschwindigkeit,
    von: t1.von, bis: t2.bis, abfahrt: t1.abfahrt, geplanteAbfahrt: t1.geplanteAbfahrt
  };
}
// Gespeicherte Fahrt für Anzeige, Auswertung und Statistik: Mit Unterbrechung gelten
// immer die Werte der Teile, auch wenn die gespeicherten gemeinsamen nicht dazu passen
// (nie ein Fehler der Daten). Die Daten bleiben unverändert.
function mitTeilen(f) { return f && f.unterbrechung ? Object.assign({}, f, gemeinsameWerte(f.unterbrechung.teile, f.grundlage)) : f; }
