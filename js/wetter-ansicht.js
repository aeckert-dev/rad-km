// Rad-km · Wetter (Ansicht): Reiter Wetter, Kachel, Wetter-Einstellungen, Ampel-Grenzen, Kleidung, Rückmeldung
"use strict";

/* ---------- Wetter ---------- */

function ampelHtml(farbe) { return '<span class="ampel ' + farbe + '" aria-hidden="true"></span>'; }
// "● gelb: 70 % Regen ab 16:30, Böen 45 km/h"
function ampelText(b) {
  return ampelHtml(b.farbe) + '<strong>' + FARBWORT[b.farbe] + ':</strong> ' + esc(b.text.slice(FARBWORT[b.farbe].length + 2));
}
// "Heute, Di 27.10." bzw. "Mo 02.11."
function tagUeberschrift(datum, titel) { return titel === "Heute" || titel === "Morgen" ? titel + ", " + wochentag(datum) + " " + kurzDatum(datum) : titel; }
// Werte einer Fahrt (ohne Böen, die stehen in der Zeile zum Wind). Die Klammer
// „(im Stehen …)“ nur ohne Kleidungszeile mit „im Stehen“ daneben (B15, ab 5f;
// bis 5f „gefühlt“, ab 5g „im Stehen“, B19).
function werteText(w, mitGefuehlt = true) {
  return gradText(w.temperatur) + (mitGefuehlt ? " (im Stehen " + gradText(w.gefuehlt) + ")" : "") + " · Regen " +
    (w.regenWahrscheinlichkeit === null ? "" : w.regenWahrscheinlichkeit + " %, ") + zahl1.format(w.niederschlag) + " mm";
}
function tageswerteText(t) {
  return gradText(t.tmin) + " bis " + gradText(t.tmax) + (t.gefuehltMin === null ? "" : " (im Stehen " + gradText(t.gefuehltMin) + " bis " + gradText(t.gefuehltMax) + ")") +
    " · Regen " + (t.regenWahrscheinlichkeit === null ? "" : t.regenWahrscheinlichkeit + " %, ") + zahl1.format(t.niederschlag) + " mm · " +
    (t.wind === null ? "" : "Wind bis " + kmhText(t.wind) + ", ") + "Böen bis " + kmhText(t.boeen) + (t.gewitter ? " · Gewitter möglich" : "");
}
// "heute 10:00 – 18:00 Uhr", "heute 18:00 – morgen 03:00 Uhr"
function zeitraumText(wn, jetzt) {
  const h = isoAusDate(new Date(jetzt));
  const tag = ms => { const d = isoAusDate(new Date(ms)); return d === h ? "heute" : d === plusTage(h, 1) ? "morgen" : d === plusTage(h, -1) ? "gestern" : wochentag(d) + " " + kurzDatum(d); };
  if (wn.beginn === null && wn.ende === null) return "ohne Zeitangabe";
  const von = wn.beginn === null ? "bis jetzt" : tag(wn.beginn) + " " + uhrzeit(wn.beginn);
  if (wn.ende === null) return "ab " + von + " Uhr";
  const gleicherTag = wn.beginn !== null && tag(wn.beginn) === tag(wn.ende);
  return von + " – " + (gleicherTag ? "" : tag(wn.ende) + " ") + uhrzeit(wn.ende) + " Uhr";
}

function bildWetter(jetzt = Date.now()) {
  let a;
  try { a = wetterAnsicht(jetzt); }
  catch (e) { return '<div class="hinweis fehler" style="margin-top:8px">Das Wetter kann nicht angezeigt werden (' + esc(e.message) + ').</div>' + standKnopf(false); }
  if (a.leer) {
    return '<div class="hinweis info" style="margin-top:8px"><strong>Wetter für deinen Arbeitsweg</strong><br>' +
      'Lege Wohnort und Arbeitsort fest. Dann zeigt die App für deine Fahrtage Ampel, Kleidung, amtliche Warnungen, Wind und die beste Abfahrtszeit.' +
      '<div class="knopfreihe"><button type="button" class="primaer" data-action="ort-bearbeiten" data-rolle="wohnort">Wohnort festlegen</button>' +
      '<button type="button" data-action="ort-bearbeiten" data-rolle="arbeitsort">Arbeitsort festlegen</button></div></div>' +
      '<p class="klein">Orte und Fahrzeiten findest du auch unter Einstellungen → Wetter.</p>' + wegZuEinstellungen("Orte und Strecke", "orte");
  }
  const wahl = a.auswahl.wert, h = isoAusDate(new Date(jetzt));
  let html = wetterHinweise(a, jetzt);
  if (wahl !== "ort") html += rueckmeldungKarte(jetzt);
  html += auswahlUmschalter(a.auswahl);
  const alt = a.quellen.vorhersage.aktuell ? "" : " veraltet";
  let warnungen = [];
  if (wahl === "ort") {
    // Weiterer Ort: heute und morgen, ohne Hin- und Rückfahrt
    html += '<div class="karte" style="margin-top:8px"><div><strong>📍 ' + esc(a.ort.name) + '</strong> <span class="klein">(weiterer Ort)</span></div>' +
      '<div class="klein">Wetter an diesem Ort für heute und morgen, ohne Hin- und Rückfahrt.</div>' +
      '<div class="knopfreihe"><button type="button" data-action="weiterer-ort-aus">Nicht mehr zeigen</button></div></div>';
    a.ort.tage.forEach(t => {
      html += '<h2>' + tagUeberschrift(t.datum, t.titel) + '</h2><div class="karte' + alt + '">' +
        (t.werte ? tageswerteText(t.werte) : '<span class="klein">Für diesen Tag liegt noch keine Vorhersage vor.</span>') + '</div>';
    });
    warnungen = a.ort.warnungen;
  } else if (wahl === "heute") {
    html += fahrtagHtml(a.heute, "Heute, " + wochentag(h) + " " + kurzDatum(h) + (istZusatzFahrtag(h) ? " · zusätzlich" : ""), null, alt, jetzt);
    warnungen = a.heute.warnungen;
  } else if (a.fahrtageLeer) {
    html += '<div class="hinweis info" style="margin-top:8px"><strong>Keine Fahrtage eingestellt</strong><br>' +
      'Lege fest, an welchen Wochentagen du zur Arbeit fährst. Dann zeigen Übersicht und Reiter Wetter immer den nächsten Fahrtag. Einen einzelnen Tag kannst du auch direkt hier hinzufügen.</div>' +
      wegZuEinstellungen("Fahrtage festlegen", "fahrtage");
  } else if (!a.naechster) {
    html += '<div class="hinweis info" style="margin-top:8px">Kein Fahrtag in Sicht: Alle Fahrtage des nächsten Jahres sind als „Keine Fahrt“ eingetragen oder abwesend.</div>';
  } else if (!a.naechsterTag) {
    // Außerhalb der 8 Tage der Vorhersage
    html += '<h2 style="margin-top:8px">' + esc(fahrtagTitel(a.naechster)) + '</h2>' + abwesenheitHinweisHtml(a.naechster, jetzt) +
      tagesplanHtml(fahrtZeitenAm(a.naechster.datum)) + '<div class="hinweis info">🕔 ' + esc(vorhersageAbText(a.naechster)) + '</div>';
  } else {
    html += fahrtagHtml(a.naechsterTag, fahrtagTitel(a.naechster), a.naechster, alt, jetzt);
    warnungen = a.naechsterTag.warnungen;
  }
  if (wahl !== "ort") html += zusatzFahrtageHtml(jetzt);
  html += warnungenKarte(warnungen, a, jetzt, wahl === "ort");
  return html + standKarte(a, jetzt) + wegZuEinstellungen("Orte, Fahrzeiten, Kleidung", "", "e-wetter");
}

// Unter der Überschrift des nächsten Fahrtags (ab 5g): „🏖️ Urlaub bis So 03.01.“
function abwesenheitHinweisHtml(n, jetzt) {
  return n && n.abwesenheit ? '<div class="abwesend">' + abwesenheitSymbol(n.abwesenheit) + ' ' + esc(abwesenheitBisText(n.abwesenheit, isoAusDate(new Date(jetzt)))) + '</div>' : "";
}
// Ein Fahrtag im Reiter: Überschrift, ggf. „vorläufig“, „Geplant:“ (ab 6b, tagesplanHtml), Hin- und Rückfahrt, Hinweis zum Einpacken
function fahrtagHtml(t, titel, n, alt, jetzt) {
  let html = '<h2 style="margin-top:8px">' + esc(titel) + '</h2>' + abwesenheitHinweisHtml(n, jetzt);
  if (n && n.vorlaeufig) html += '<div class="klein">' + esc(endgueltigText(n, isoAusDate(new Date(jetzt)))) + '</div>';
  html += tagesplanHtml(t.zeiten);
  t.fahrten.forEach(f => { html += f.teile ? unterbrechungHtml(f, alt) : fahrtKarte(f, alt); });
  if (t.kleidungsHinweis) html += '<div class="hinweis info">👕 ' + esc(t.kleidungsHinweis) + '</div>';
  return html;
}

// Unter den Fahrt-Karten (ab 6a, N7): geplante zusätzliche Fahrtage („Zusätzlicher
// Fahrtag: Mi 23.12. · zurücknehmen“, mit Grund, wenn der Tag zurzeit nicht zählt)
// und die Angebote „Auch heute fahren“ und „Auch am Mi 23.12. fahren“
function zusatzFahrtageHtml(jetzt) {
  const h = isoAusDate(new Date(jetzt)), an = zusatzAngebote(jetzt);
  const zeilen = zusatzGeplant(h).map(z => { const tag = esc(tagKurz(z.datum, h));
    return '<div class="zusatz-zeile">Zusätzlicher Fahrtag: ' + tag + (z.grund ? ' (' + esc(z.grund) + ')' : "") +
      ' <span class="nowrap">· <button type="button" class="link" data-action="zusatz-zuruecknehmen" data-datum="' + z.datum + '" aria-label="zurücknehmen: zusätzlicher Fahrtag ' + tag + '">zurücknehmen</button></span></div>'; });
  const taste = (datum, text) => datum ? '<button type="button" class="voll" data-action="zusatz-hinzufuegen" data-datum="' + datum + '">' + text + '</button>' : "";
  const html = zeilen.join("") + taste(an.heute, "Auch heute fahren") + taste(an.naechster, an.naechster && "Auch am " + esc(tagKurz(an.naechster, h)) + " fahren");
  return html && '<div class="zusatz">' + html + '</div>';
}

// Umschalter oben im Reiter Wetter: „Heute · Sa 21.11. | Nächster · Mo 23.11. | 📍 Ort“
// (nur, wenn es mehr als eine Auswahl gibt; ein Tipp gilt nur im Arbeitsspeicher)
function auswahlUmschalter(aw) {
  if (aw.optionen.length < 2) return "";
  return '<div class="umschalter wetter-auswahl" role="group" aria-label="Tag oder Ort">' + aw.optionen.map(o =>
    '<button type="button" data-action="wetter-wahl" data-wert="' + o.wert + '" aria-pressed="' + (aw.wert === o.wert) + '"' + (aw.wert === o.wert ? ' class="aktiv"' : "") + '>' +
    '<span class="auswahl-titel">' + (o.wert === "ort" ? "📍 " : "") + esc(o.titel) + '</span>' +
    (o.datum ? '<span class="auswahl-datum">' + wochentag(o.datum) + " " + kurzDatum(o.datum) + '</span>' : "") + '</button>').join("") + '</div>';
}
// Auswahl im Umschalter (gilt, bis sich die Voreinstellung ändert)
function wetterWahlSetzen(wert, jetzt = Date.now()) {
  const a = wetterAnsicht(jetzt);
  if (!a.auswahl || !a.auswahl.optionen.some(o => o.wert === wert)) return;
  wetterWahl = { wert, schluessel: a.auswahl.schluessel };
  zeichnen();
  nachOben();
}

// Hinweise oben: Quelle nicht erreichbar, nicht aktuell, Ersatzquelle für die Warnungen
function wetterHinweise(a, jetzt) {
  const v = a.quellen.vorhersage, w = a.quellen.warnungen;
  const letzterStand = q => q.vorhanden ? " Angezeigt wird der letzte Stand von " + standText(q.stand, jetzt) + " – <strong>nicht aktuell</strong>." : "";
  let html = "";
  if (a.laeuft && !v.vorhanden) html += '<div class="hinweis info" style="margin-top:8px">Wetter wird geladen …</div>';
  if (v.fehler) {
    html += '<div class="hinweis fehler" style="margin-top:8px"><strong>Vorhersage nicht erreichbar</strong> (Open-Meteo: ' + esc(v.fehler) + ').' +
      (letzterStand(v) || " Es liegt noch keine Vorhersage vor.") + '</div>';
  } else if (v.vorhanden && !v.aktuell) {
    html += '<div class="hinweis warn" style="margin-top:8px"><strong>Nicht aktuell</strong> – Vorhersage Stand: ' + standText(v.stand, jetzt) + '.</div>';
  }
  if (w.fehler) {
    html += '<div class="hinweis fehler"><strong>Amtliche Warnungen nicht erreichbar</strong> (' + esc(w.fehler) + ').' +
      (letzterStand(w) || " Die Ampel berücksichtigt keine amtlichen Warnungen.") + '</div>';
  } else if (w.vorhanden && !w.aktuell) {
    html += '<div class="hinweis warn"><strong>Nicht aktuell</strong> – Warnungen Stand: ' + standText(w.stand, jetzt) + '.</div>';
  } else if (w.vorhanden && w.quelle === "brightsky") {
    html += '<div class="hinweis warn">Der GeoServer des DWD ist nicht erreichbar (' + esc(w.dwdFehler || "Fehler") + '). ' +
      'Die Warnungen kommen deshalb über <strong>Bright Sky</strong> (Ersatzquelle mit den Daten des DWD).</div>';
  }
  return html;
}

// Aufgeklappte vorbeigegangene Fahrten ("datum|art"), nur im Arbeitsspeicher
const fahrtAufgeklappt = new Set();
function fahrtKarte(f, alt) {
  const b = f.bewertung, schluessel = f.datum + "|" + f.art, zeit = f.fahrt.von + '–' + f.fahrt.bis;
  // Vorbei: eingeklappt als „vorbei ›“, ein Tipp klappt die ganze Karte auf
  if (f.vorbei && !fahrtAufgeklappt.has(schluessel)) {
    return '<button type="button" class="karte fahrt-vorbei veraltet" data-action="fahrt-aufklappen" data-schluessel="' + schluessel + '" aria-expanded="false">' +
      '<strong>' + f.name + '</strong> <span class="klein">' + zeit + ' · vorbei ›</span></button>';
  }
  const kopf = f.vorbei
    ? '<button type="button" class="leise fahrt-kopf" data-action="fahrt-aufklappen" data-schluessel="' + schluessel + '" aria-expanded="true">' +
      f.name + ' <span class="klein">' + zeit + ' · vorbei ⌄</span></button>'
    : f.name + ' <span class="klein">' + zeit + '</span>';
  let html = '<div class="karte' + (f.vorbei ? " veraltet" : alt) + '"><h3>' + kopf + '</h3>';
  // Verschobene Abfahrt direkt unter dem Titel (nicht mit dem Abfahrtsfenster zu verwechseln)
  if (f.zeit.verschoben) {
    html += '<div class="verschoben">⏰ Abfahrt ' + (f.heute ? "heute " : "") + f.zeit.abfahrt + ' statt ' + f.zeit.geplanteAbfahrt +
      ' · <button type="button" class="link" data-action="abfahrt-zuruecksetzen" data-art="' + f.art + '"' + datumAttribut(f) + '>zurücksetzen</button></div>';
  }
  if (f.weg) html += '<div class="klein teil-weg">' + esc(f.weg) + '</div>';
  if (f.fehlt) html += '<div class="klein">Für ' + esc(f.fehlt) + ' ist noch kein Wetter geladen. Ampel und Kleidung erscheinen nach dem nächsten „Aktualisieren“.</div>';
  else if (!b) html += '<div class="klein">Für diese Zeit liegt noch keine Vorhersage vor.</div>';
  else {
    html += '<div class="ampelzeile">' + ampelText(b) + '</div>' +
      '<div class="klein">' + werteText(b.werte, false) + '</div>' +
      (f.sonne ? '<div class="sonne">' + esc(f.sonne) + '</div>' : "") +
      // Teil einer Rückfahrt mit Unterbrechung: Die Kleidung steht nur einmal, unter beiden Teilen
      (f.teil ? '<div class="klein">' + gefuehltZeileHtml(f, b.werte.gefuehlt) + '</div>'
        : '<div style="margin-top:6px">👕 Kleidung</div><div class="klein">' + gefuehltZeileHtml(f, b.werte.gefuehlt) + '</div>' + kleidungBereicheHtml(f.kleidung) +
          fahrtHinweisHtml(f.kleidung)) +
      (f.wind ? windHtml(f.wind) : "") +
      (f.abfahrt && f.abfahrt.zeigen ? abfahrtHtml(f) : "");
  }
  return html + abfahrtKnopfHtml(f) + '</div>';
}
// Rückfahrt mit Unterbrechung (ab 6c, N9): Teil 1, Aufenthalt, Teil 2 und darunter
// einmal die gemeinsame Kleidung. Sie bleibt im Aufenthalt und in Teil 2 stehen, auch
// wenn Teil 1 schon als „vorbei“ eingeklappt ist; nach Teil 2 nur bei einem aufgeklappten Teil.
function unterbrechungHtml(f, alt) {
  const [t1, t2] = f.teile, offen = t => !t.vorbei || fahrtAufgeklappt.has(t.datum + "|" + t.art);
  return fahrtKarte(t1, alt) + (f.aufenthalt ? aufenthaltHtml(f.aufenthalt, t2.weg ? f.zeit.ziel.name : null) : "") + fahrtKarte(t2, alt) +
    (f.kleidung && (offen(t1) || offen(t2)) ? rueckfahrtKleidungHtml(f, alt) : "");
}
function aufenthaltHtml(text, ort) { return '<div class="aufenthalt">Aufenthalt ' + text + (ort ? ' · ' + esc(ort) : "") + '</div>'; }
function rueckfahrtKleidungHtml(f, alt) {
  const regen = f.teile.filter(t => f.massgeblich.regen.includes(t.teil))[0], stufe = f.teile.filter(t => f.massgeblich.stufe.includes(t.teil))[0];
  const wert = f.grundlage === "fahrt" ? "beim Fahren " + (stufe.beimFahren.ohneRichtung ? "ca. " : "") + gradText(stufe.beimFahren.beimFahren) : "im Stehen " + gradText(stufe.bewertung.werte.gefuehlt);
  return '<div class="karte rueck-kleidung' + (f.vorbei ? " veraltet" : alt) + '"><h3>👕 Kleidung für die Rückfahrt</h3>' +
    '<div class="klein">' + esc(massgeblichText(f.massgeblich, wert, regen ? regen.bewertung.werte.regenWahrscheinlichkeit + " %" : "")) + '</div>' +
    kleidungBereicheHtml(f.kleidung) + fahrtHinweisHtml(f.kleidung) + gespeichertesWetterKnopf(f, "Gespeichertes Wetter der Rückfahrt ›") + '</div>';
}
// "Stufe nach Teil 2 (beim Fahren −5 °C) · Regenzeug wegen Teil 1 (80 %)"; ohne
// Werte (Eintragsansicht) nur die Teile. "" ohne Angabe
function massgeblichText(m, wert = "", regen = "") {
  const mit = (text, x) => text + (x ? " (" + x + ")" : "");
  return [m.stufe.length ? mit("Stufe nach " + (m.stufe.length > 1 ? "beiden Teilen" : teileText(m.stufe)), wert) : "",
    m.regen.length ? mit("Regenzeug wegen " + (m.regen.length > 1 ? "beider Teile" : teileText(m.regen)), regen) : ""].filter(Boolean).join(" · ");
}
// Tasten nennen das Datum nur, wenn es nicht heute ist (ohne Angabe gilt heute)
function datumAttribut(f) { return f.heute ? "" : ' data-datum="' + f.datum + '"'; }
// Unten in den Karten: „Abfahrt heute ändern …“ bzw. (ab 6b) „Abfahrt am Mo 28.12.
// ändern …“, heute dazu der Weg zum gespeicherten Wetter dieser Fahrt
function abfahrtKnopfHtml(f) {
  const text = 'Abfahrt ' + (f.heute ? "heute" : "am " + esc(tagKurz(f.datum))) + ' ändern …';
  return '<div class="knopfreihe"><button type="button" data-action="abfahrt-aendern" data-art="' + f.art + '"' + datumAttribut(f) + (f.teil ? ' aria-label="' + f.name + ': ' + text + '"' : "") + '>' + text + '</button></div>' +
    (f.teil ? "" : gespeichertesWetterKnopf(f, "Gespeichertes Wetter dieser Fahrt ›"));
}
function gespeichertesWetterKnopf(f, text) {
  const e = f.heute && eintragAm(f.datum), fw = e && e.wetter && e.wetter[f.art === "hinfahrt" ? "hin" : "rueck"];
  return fw ? '<button type="button" class="leise weg" data-action="eintrag-ansehen" data-id="' + e.id + '">' + text + '</button>' : "";
}
// ---------- „Abfahrt heute ändern …“ (ab 5i, B21; 5e–5h „Heute später los …“, B14.2), ab 6b auch für den nächsten Fahrtag ----------

// Fenster von unten: oben groß die gewählte Abfahrt mit der Abweichung vom Plan
// (Live-Region für VoiceOver), vier Tasten −1 h, −15 min, +15 min, +1 h (die
// Schritte addieren sich), „Wie geplant (16:00)“ und die Vorschau der Ampel. Eine
// Taste, deren Druck über eine Grenze führen würde (00:00, Mitternacht, Hinfahrt
// vor Rückfahrt), ist ausgegraut, mit dem Grund darunter. Eine Abfahrt in der
// Vergangenheit ist erlaubt (Nachpflegen nach der Fahrt). Gilt nur für diesen Tag;
// die Einstellungen bleiben. Gespeichert wird sie im Tagesplan (ab 6b, bis 6a nur
// auf dem Gerät). Ausgangspunkt ist die Zeit der geplanten Vorlage; ist für den Tag
// schon eine andere Vorlage eingetragen, deren Zeit.
let formAbfahrt = null; // { art, name, datum, heute, geplant, abMin, jetzt }
const ABFAHRT_TASTE = { "-60": ["−1 h", "1 Stunde früher"], "-15": ["−15 min", "15 Minuten früher"], "15": ["+15 min", "15 Minuten später"], "60": ["+1 h", "1 Stunde später"] };
function abfahrtFormular(art, jetzt = Date.now(), datum = isoAusDate(new Date(jetzt))) {
  const h = isoAusDate(new Date(jetzt)), z = fahrtZeitenAm(datum);
  const zf = abfahrtFenster(z, art);
  if (!zf) { zeichnen(); meldung("Nicht mehr möglich – Ansicht aktualisiert"); return; }
  const plan = fahrtZeitfenster(art, datum, z.fahrzeiten, null), heuteIst = datum === h, tag = heuteIst ? "heute" : tagKurz(datum, h);
  const eingetragen = z.eingetragen && z.eingetragen.id !== (z.plan.vorlage || {}).id;
  const name = abfahrtName(art, !!z.rueckfahrt.teile);
  formAbfahrt = { art, name, datum, heute: heuteIst, geplant: zf.geplant, abMin: minutenAus(zf.abfahrt || zf.geplant), jetzt };
  fensterOeffnen('<h2>' + name + ': Abfahrt ' + (heuteIst ? "" : "am ") + esc(tag) + '</h2>' +
    '<div class="klein">' + (eingetragen ? "Eingetragen (" + esc(z.eingetragen.name) + ")" : "Geplant") + ': Abfahrt ' + plan.geplant + ', Fahrt ' + plan.von + '–' + plan.bis +
    '. Die Dauer bleibt. Gilt nur für ' + esc(tag) + '; die Einstellungen bleiben.</div>' +
    '<div id="ab-anzeige" class="abfahrt-anzeige" aria-live="polite" aria-atomic="true">' + abfahrtAnzeigeHtml() + '</div>' +
    '<div class="abfahrt-tasten" role="group" aria-label="Abfahrt verschieben">' + ABFAHRT_SCHRITTE.map(m =>
      '<button type="button" data-action="abfahrt-schritt" data-min="' + m + '" aria-label="' + ABFAHRT_TASTE[m][1] + '">' + ABFAHRT_TASTE[m][0] + '</button>').join("") + '</div>' +
    '<div id="ab-gruende" class="abfahrt-gruende"></div>' +
    '<button type="button" class="voll abfahrt-plan" data-action="abfahrt-wie-plan">Wie geplant (' + formAbfahrt.geplant + ')</button>' +
    '<div id="ab-vorschau" class="ab-vorschau"></div>' +
    '<div class="knopfreihe"><button type="button" data-action="fenster-zu">Abbrechen</button>' +
    '<button type="button" class="primaer" data-action="abfahrt-uebernehmen">Übernehmen</button></div>', { unten: true });
  abfahrtAktualisieren();
}
// Prüfung der gewählten Abfahrt (Fehlertext oder null) und Vorschau dafür
function abfahrtStand(f = formAbfahrt) {
  const z = fahrtZeitenAm(f.datum), w = z.fahrzeiten, abw = z.verschoben;
  const fehler = abfahrtMinutenPruefen(f.art, f.abMin, f.datum, w, abw);
  return { w, abw, fehler, vorschau: fehler ? null : abfahrtVorschau(f.art, uhrzeitAus(f.abMin), f.datum) };
}
// Inhalt der Anzeige oben: groß die Abfahrt, darunter die Abweichung; für VoiceOver
// als ein Satz mit der Farbe der Ampel ("Abfahrt 17:15, 1 Stunde 15 Minuten später
// als geplant. Ampel grün.")
function abfahrtAnzeigeHtml(f = formAbfahrt) {
  const st = abfahrtStand(f), diff = f.abMin - minutenAus(f.geplant), zeit = uhrzeitAus(Math.min(Math.max(f.abMin, 0), TAG_ENDE_MIN));
  const b = st.vorschau && st.vorschau.bewertung;
  const ansage = "Abfahrt " + zeit + ", " + abweichungText(diff, true) + "." + (st.fehler ? " " + st.fehler : b ? " Ampel " + FARBWORT[b.farbe] + "." : "");
  return '<div class="abfahrt-zeit" aria-hidden="true">' + zeit + '</div><div class="abfahrt-diff" aria-hidden="true">' + abweichungText(diff) + '</div>' +
    '<span class="unsichtbar">' + esc(ansage) + '</span>';
}
// Eine Taste: verschiebt die gewählte Abfahrt um "min" Minuten (die Schritte addieren sich)
function abfahrtSchritt(min) {
  const f = formAbfahrt;
  if (!f || !document.getElementById("ab-anzeige")) return;
  const z = fahrtZeitenAm(f.datum);
  if (abfahrtMinutenPruefen(f.art, f.abMin + min, f.datum, z.fahrzeiten, z.verschoben)) return;
  f.abMin += min;
  abfahrtAktualisieren();
}
// „Wie geplant (16:00)“: die Auswahl im Fenster zurück auf den Plan (gespeichert wird erst mit „Übernehmen“)
function abfahrtWiePlan() {
  const f = formAbfahrt;
  if (!f || !document.getElementById("ab-anzeige")) return;
  f.abMin = minutenAus(f.geplant);
  abfahrtAktualisieren();
}
// Anzeige, Tasten (ausgegraut mit Grund), „Wie geplant“ und Vorschau für die gewählte Abfahrt
function abfahrtAktualisieren() {
  const f = formAbfahrt, anzeige = document.getElementById("ab-anzeige");
  if (!f || !anzeige) return;
  const st = abfahrtStand(f), geplantMin = minutenAus(f.geplant);
  const inhalt = abfahrtAnzeigeHtml(f);
  if (anzeige.innerHTML !== inhalt) anzeige.innerHTML = inhalt;
  // Gründe je Richtung: der kleinste Schritt, der nicht geht, nennt die Grenze
  const gruende = {};
  ABFAHRT_SCHRITTE.forEach(m => {
    const richtung = m < 0 ? "frueher" : "spaeter";
    const fehler = abfahrtMinutenPruefen(f.art, f.abMin + m, f.datum, st.w, st.abw);
    if (fehler && !gruende[richtung]) gruende[richtung] = fehler;
  });
  const planFehler = f.abMin === geplantMin ? null : abfahrtMinutenPruefen(f.art, geplantMin, f.datum, st.w, st.abw);
  const zeilen = [["frueher", "Früher geht nicht: "], ["spaeter", "Später geht nicht: "]].filter(([r]) => gruende[r])
    .map(([r, vor]) => '<div class="feldhinweis warn" id="ab-grund-' + r + '">' + vor + esc(gruende[r]) + '</div>');
  // „Wie geplant“: derselbe Grund wie in seiner Richtung steht nur einmal da
  const planRichtung = geplantMin < f.abMin ? "frueher" : "spaeter";
  const planGrund = !planFehler ? null : gruende[planRichtung] === planFehler ? "ab-grund-" + planRichtung : "ab-grund-plan";
  if (planGrund === "ab-grund-plan") zeilen.push('<div class="feldhinweis warn" id="ab-grund-plan">Wie geplant geht nicht: ' + esc(planFehler) + '</div>');
  document.getElementById("ab-gruende").innerHTML = zeilen.join("");
  document.querySelectorAll('#fensterinhalt [data-action="abfahrt-schritt"]').forEach(b => {
    const m = Number(b.dataset.min), richtung = m < 0 ? "frueher" : "spaeter";
    const aus = !!abfahrtMinutenPruefen(f.art, f.abMin + m, f.datum, st.w, st.abw);
    b.disabled = aus;
    if (aus) b.setAttribute("aria-describedby", "ab-grund-" + richtung); else b.removeAttribute("aria-describedby");
  });
  const plan = document.querySelector('#fensterinhalt [data-action="abfahrt-wie-plan"]');
  plan.disabled = f.abMin === geplantMin || !!planFehler;
  if (planGrund) plan.setAttribute("aria-describedby", planGrund); else plan.removeAttribute("aria-describedby");
  const vorschau = document.getElementById("ab-vorschau"), v = st.vorschau;
  if (st.fehler) { vorschau.innerHTML = '<div class="hinweis warn">' + esc(st.fehler) + '</div>'; return; }
  vorschau.innerHTML = '<div class="klein">Vorschau ' + f.name + ' ' + v.zf.von + '–' + v.zf.bis + '</div>' +
    (v.bewertung ? '<div class="ampelzeile">' + ampelText(v.bewertung) + '</div>' : '<div class="klein">Für diese Zeit liegt noch keine Vorhersage vor.</div>');
}
// „Übernehmen“: Ampel, Kleidung, Wind, Sonne und Abfahrtsfenster rechnen dann mit
// dem neuen Zeitfenster. Die geplante Zeit gilt wie „zurücksetzen“.
async function abfahrtUebernehmen() {
  const f = formAbfahrt;
  if (!f || !document.getElementById("ab-anzeige")) return;
  const z = fahrtZeitenAm(f.datum), fehler = abfahrtMinutenPruefen(f.art, f.abMin, f.datum, z.fahrzeiten, z.verschoben);
  if (fehler) { alert(fehler); return; }
  const gewaehlt = uhrzeitAus(f.abMin), neu = gewaehlt === f.geplant ? null : gewaehlt;
  if (!verschiebungSpeichern(f.datum, f.art, neu)) return;
  fensterSchliessen();
  formAbfahrt = null;
  zeichnen();
  // Galt der Plan nicht mehr (Rückfall auf Arbeit), ist jetzt Arbeit geplant
  const wiederArbeit = neu && z.plan.rueckfall ? ". Geplant ist jetzt „" + arbeitName() + "“" : "";
  meldung(neu ? f.name + (f.heute ? " heute" : " am " + tagKurz(f.datum)) + " ab " + neu + " statt " + f.geplant + wiederArbeit : f.name + " wieder wie geplant",
    wiederArbeit ? { dauer: 5000 } : {});
  await eintragWetterNachVerschiebung(f.art, f.datum, f.jetzt);
}
// Verschobene Abfahrt ("HH:MM", null = wie geplant) im Tagesplan speichern; false,
// wenn das Speichern scheitert (dann bleibt der bisherige Plan)
function verschiebungSpeichern(datum, art, neu) {
  const vorher = daten.tagesplaene;
  tagesplanSetzen(planMitVerschiebung(datum, art, neu));
  if (speichern()) return true;
  daten.tagesplaene = vorher;
  return false;
}
// „zurücksetzen“ in der Karte bzw. am Hinweis zu einer Abfahrt, die nicht gilt: zurück zur Planung
async function abfahrtZuruecksetzen(art, jetzt = Date.now(), datum = isoAusDate(new Date(jetzt))) {
  const plan = tagesplanAm(datum);
  if (!plan || !plan.verschoben[art]) return;
  const name = abfahrtName(art, !!fahrtZeitenAm(datum).rueckfahrt.teile);
  if (!verschiebungSpeichern(datum, art, null)) return;
  zeichnen();
  meldung(name + " wieder wie geplant");
  await eintragWetterNachVerschiebung(art, datum, jetzt);
}
// Ist für den Tag schon ein Eintrag mit Wetter aus der Vorhersage gespeichert, fragt
// die App, ob das Wetter dieser Fahrt für das neue Zeitfenster neu berechnet wird.
// Ab 5i (B22) je Fahrt: Liegt der Beginn des neuen Zeitfensters noch in der
// Zukunft, wird alles neu berechnet, auch Stufe und Empfehlung. Sonst (die Abfahrt
// wird nach der Fahrt nachgepflegt) nur die Wetterwerte und das Zeitfenster
// (WETTERWERTE_FAHRT); Stufe, Empfehlung, Regenkleidung, Grundlage, empfohlenAm und
// Rückmeldung bleiben. Die Rückmeldung (mit Bereichen und Kommentar) bleibt immer;
// ohne Zustimmung bleibt alles, wie es ist. „Rückgängig“ nimmt den ganzen Eintrag
// zurück, die verschobene Abfahrt bleibt.
// Rückfahrt mit Unterbrechung (ab 6c): Begonnen hat sie mit Teil 1; dann ändern sich
// nur die Wetterwerte des verschobenen Teils (und die daraus abgeleiteten gemeinsamen).
// Hat der Eintrag nicht dieselben Teile wie heute die Vorlage, bleibt er unverändert.
async function eintragWetterNachVerschiebung(art, datum, jetzt = Date.now()) {
  const e = eintragAm(datum), k = art === "hinfahrt" ? "hin" : "rueck";
  if (!e || !mitWetter(e) || !e.wetter || e.wetter.quelle !== "vorhersage") return false;
  const neu = wetterAusVorhersage(datum, null, jetzt), z = neu && neu[k];
  if (!z) return false;
  const alt = mitTeilen(e.wetter[k]), nr = art === "rueckfahrt2" ? 1 : 0, teil = x => x.unterbrechung ? x.unterbrechung.teile[nr] : x, zt = teil(z);
  const zielDabei = x => x.unterbrechung ? x.unterbrechung.zwischenziel : null;
  if (alt && zielDabei(alt) !== zielDabei(z)) return false;
  if (alt && teil(alt).von === zt.von && teil(alt).bis === zt.bis && teil(alt).abfahrt === zt.abfahrt) return false;
  const name = z.unterbrechung ? abfahrtName(art, true) : FAHRT_NAME[art];
  const nachpflegen = !!alt && jetzt >= zeitpunktAm(datum, minutenAus(z.von));
  if (!await frage("Für " + esc(planTag(datum, isoAusDate(new Date(jetzt)))) + " ist schon ein Eintrag mit Wetter gespeichert. Das gespeicherte Wetter der " + name + " für die neue Zeit (" + zt.von + "–" + zt.bis +
    ") neu berechnen?<br><br>" + (nachpflegen ? "Deine Kleidungsempfehlung und Rückmeldung bleiben." : "Die Kleidungsempfehlung wird für die neue Zeit neu berechnet. Deine Rückmeldung bleibt."),
    "Neu berechnen", "Nein")) return false;
  mitRueckgaengig(() => {
    const x = daten.eintraege.find(y => y.id === e.id), a = x.wetter[k];
    const fahrt = nachpflegen && z.unterbrechung
      ? mitTeilen(Object.assign({}, a, { unterbrechung: Object.assign({}, a.unterbrechung, { teile: a.unterbrechung.teile.map((t, i) => i === nr ? zt : t) }) }))
      : nachpflegen ? Object.assign({}, a, Object.fromEntries(WETTERWERTE_FAHRT.map(f => [f, z[f]])))
      // Die Rückmeldung bleibt, ab 5f mit Bereichen und Kommentar
      : Object.assign({}, z, a ? { rueckmeldung: a.rueckmeldung, rueckmeldungBereiche: a.rueckmeldungBereiche, rueckmeldungKommentar: a.rueckmeldungKommentar } : {});
    x.wetter = Object.assign({}, x.wetter, { stand: neu.stand, [k]: fahrt });
  }, nachpflegen ? "Wetterwerte der " + name + " neu berechnet, Empfehlung bleibt" : "Gespeichertes Wetter der " + (z.unterbrechung ? FAHRT_NAME.rueckfahrt : name) + " neu berechnet", () => {});
  return true;
}

// Vorbeigegangene Fahrt auf- bzw. zuklappen
function fahrtAufklappen(schluessel) {
  if (fahrtAufgeklappt.has(schluessel)) fahrtAufgeklappt.delete(schluessel); else fahrtAufgeklappt.add(schluessel);
  zeichnen();
}

// Werte für die Kleidung: „gefühlt 2 °C · beim Fahren −1 °C (Gegenwind)“; fett der
// Wert, nach dem die Stufe gewählt ist. Ohne Fahrtrichtung (ohne Arbeitsort) das
// Mittel aller Richtungen mit der Spanne: „beim Fahren ca. −1 °C (−2 °C bei
// Gegen-, 2 °C bei Rückenwind)“. Ohne Luftfeuchte: „beim Fahren –“.
// Ab 5i für VoiceOver (liest Fettdruck nicht vor) dazu „Stufe nach beim Fahren“
// bzw. „im Stehen“; "kmh" (Eintragsansicht): Fahrgeschwindigkeit („bei 22 km/h“).
function gefuehltZeileHtml(f, gefuehlt, kmh = null) {
  const g = f.beimFahren, fett = (an, text) => an ? "<strong>" + text + "</strong>" : text;
  const fahren = !g ? "beim Fahren –"
    : g.ohneRichtung ? fett(f.grundlage === "fahrt", "beim Fahren ca. " + gradText(g.beimFahren)) + " (" + gradText(g.gegen) + " bei Gegen-, " + gradText(g.ruecken) + " bei Rückenwind)"
    : fett(f.grundlage === "fahrt", "beim Fahren " + gradText(g.beimFahren)) + (g.lage ? " (" + g.lage + ")" : "");
  const stufeNach = g && (f.grundlage === "fahrt" || f.grundlage === "gefuehlt")
    ? '<span class="unsichtbar">, Stufe nach ' + (f.grundlage === "fahrt" ? "beim Fahren" : "im Stehen") + '</span>' : "";
  return fett(f.grundlage === "gefuehlt" && !!g, "im Stehen " + gradText(gefuehlt)) + " · " + fahren + (g && kmh ? " bei " + zahl1.format(kmh) + " km/h" : "") + stufeNach;
}

// Wind: erste Zeile mit Himmelsrichtung und Böen (nur Text), darunter je
// Teilstrecke, die zählt, eine Zeile mit ihrem Namen und einem farbigen Pfeil
// (B8): der Fahrer fährt nach oben, der Pfeil zeigt, wohin der Wind weht.
// Die Pfeile stehen untereinander hinter dem längsten Namen.
function windHtml(wind) {
  return '<div>🧭 ' + esc(wind.text) + '</div>' +
    (wind.teile.length ? '<div class="wind-teile">' + wind.teile.map(t =>
      '<span class="wind-name">' + esc(t.titel) + '</span>' + windPfeilHtml(t)).join("") + '</div>' : "");
}
// Pfeil im genauen Winkel als kleines SVG, mit Beschriftung für VoiceOver;
// windstill ohne Pfeil
function windPfeilHtml(t) {
  if (t.windstill) return '<span class="klein windstill">windstill</span>';
  return '<svg class="wind-pfeil ' + t.farbe + (t.schwach ? " schwach" : "") + '" viewBox="0 0 24 24" role="img" aria-label="' + esc(t.text) + '">' +
    '<g transform="rotate(' + t.drehung + ' 12 12)"><path d="M12 20.5V4M5.5 10.5L12 4l6.5 6.5"/></g></svg>';
}
// Kleidung je Körperbereich; leere Bereiche entfallen, wegen Regen angepasste sind markiert
function kleidungBereicheHtml(kl) {
  return '<dl class="bereiche">' + BEREICHE.filter(([b]) => kl.bereiche[b]).map(([b, name]) => '<dt>' + name + '</dt><dd>' + esc(kl.bereiche[b]) +
    (kl.regenBereiche.includes(b) ? ' <span title="wegen Regen angepasst">☔</span>' : "") + '</dd>').join("") + '</dl>' +
    (kl.regenBereiche.length ? '<div class="klein">☔ wegen Regen angepasst: Regenzeug dazu, bei mehreren Teilen eine Schicht weniger (Zwiebelprinzip)</div>' : "");
}
// Lage auf der Zeitleiste als CSS-Prozentwert (Anteil 0 … 1)
const prozent = x => Math.round(Math.min(Math.max(x, 0), 1) * 10000) / 100 + "%";
// Achse unter der Zeitleiste (ab 5j, B23): Striche an den Trennlinien, lange
// Striche an vollen und halben Stunden, Uhrzeiten nach zeitachse()
function zeitachseHtml(achse) {
  return '<div class="zeitachse" aria-hidden="true">' +
    achse.striche.map(s => '<span class="strich' + (s.lang ? " lang" : "") + (s.rand ? " " + s.rand : "") + '" style="left:' + prozent(s.lage) + '"></span>').join("") +
    achse.uhrzeiten.map(u => '<span class="uhrzeit ' + u.ausrichtung + '" style="left:' + prozent(u.lage) + '">' + uhrzeitAus(u.minuten) + '</span>').join("") + '</div>';
}
// Balken unter der Achse (ab 5j, B23) mit Beschriftung linksbündig am Balkenanfang
// bzw., wenn sie dort nicht bis zum Rand passt, rechtsbündig am Balkenende
// (zeitbalkenAusrichtung). Linksbündig steht davor ein Abstand bis zum
// Balkenanfang, der schrumpft, falls die Beschriftung doch breiter ist als
// geschätzt: Sie läuft so nie über den rechten Rand.
function zeitbalkenHtml(b) {
  const zeile = b.ausrichtung === "rechts"
    ? '<div class="balken-zeile rechts" style="width:' + prozent(b.lage + b.breite) + '">'
    : '<div class="balken-zeile"><span class="balken-abstand" style="flex-basis:' + prozent(b.lage) + '"></span>';
  return '<div class="zeitbalken ' + b.art + '"><div class="balken" aria-hidden="true" style="margin-left:' + prozent(b.lage) + ';width:' + prozent(b.breite) + '"></div>' +
    zeile + '<span class="balken-text">' + esc(b.text) + '</span></div></div>';
}
// Zeitleiste der Viertelstunden (Farbe der Ampel) mit Achse, darunter die Balken
// „geplant“ und „beste“, die Zeile zum angetippten Feld und der Satz zur Abfahrt.
// Ab 5j eine Gruppe mit einer Schaltfläche je Viertelstunde (VoiceOver liest
// Zeitraum, Farbe und Gründe); der Satz zur Abfahrt beschreibt die Gruppe.
function abfahrtHtml(f) {
  const ab = f.abfahrt, id = "abfahrt-" + f.datum + "-" + f.art;
  const erste = ab.felder[0].minuten, ende = ab.felder[ab.felder.length - 1].minuten + 15;
  return '<div class="abfahrt"><div class="zeitleiste" role="group" aria-label="Ampel je Viertelstunde von ' + uhrzeitAus(erste) + ' bis ' + uhrzeitAus(ende) +
    '"' + (ab.text ? ' aria-describedby="' + id + '"' : "") + '>' +
    ab.felder.map(x => { const d = feldDetail(x);
      return '<button type="button" class="slot ' + (x.farbe || "leer") + '" data-action="zeitleiste-feld" data-text="' + esc(d.text) +
        '" aria-pressed="false" aria-label="' + esc(d.vorlesen) + '"></button>'; }).join("") + '</div>' +
    zeitachseHtml(zeitachse(erste, ende)) +
    zeitleisteBalken(ab, f.fahrt, f.zeit, erste, ende, f.heute).map(zeitbalkenHtml).join("") +
    '<div class="feld-detail" aria-live="polite"></div>' +
    (ab.text ? '<div class="abfahrt-text" id="' + id + '">🕒 ' + esc(ab.text) + '</div>' : "") + '</div>';
}
// Antippen eines Felds der Zeitleiste: zeigt die Zeile zu dieser Viertelstunde
// unter Achse und Balken und hebt das Feld hervor; erneutes Tippen auf dasselbe
// Feld schließt sie, ein anderes wechselt sie. Nur im DOM, nichts wird gespeichert
// (beim Neuzeichnen ist die Zeile wieder zu).
function zeitleisteFeld(knopf) {
  const block = knopf.closest(".abfahrt"), zeile = block.querySelector(".feld-detail");
  const offen = knopf.getAttribute("aria-pressed") === "true";
  block.querySelectorAll(".zeitleiste .slot").forEach(b => { b.classList.remove("gewaehlt"); b.setAttribute("aria-pressed", "false"); });
  if (offen) { zeile.textContent = ""; return; }
  knopf.classList.add("gewaehlt");
  knopf.setAttribute("aria-pressed", "true");
  // Zahl und Einheit bleiben zusammen („8,4 mm/h“ wird nicht umbrochen)
  zeile.textContent = knopf.dataset.text.replace(/ (?=mm\/h|km\/h|%|°C)/g, "\u00a0");
}

// "nurOrt": Warnungen des weiteren Orts (heute und morgen), sonst die der Strecke am angezeigten Tag
function warnungenKarte(liste, a, jetzt, nurOrt = false) {
  const q = a.quellen.warnungen;
  let html = '<h2>Amtliche Warnungen</h2><div class="karte' + (q.aktuell ? "" : " veraltet") + '">';
  if (!q.vorhanden) return html + '<div class="klein">Zurzeit nicht verfügbar.</div></div>';
  const gebiete = q.gebiete || [];
  if (!liste.length) html += '<div>Keine amtlichen Warnungen' + (nurOrt ? " für heute und morgen" : "") + '.</div>';
  liste.forEach(wn => {
    html += '<div class="warnung stufe-' + wn.stufe + '"><div><strong>' + esc(wn.ereignis) + '</strong> <span class="klein">Stufe ' + wn.stufe +
      (wn.art === "gesundheit" ? " · nur zur Info" : "") + '</span></div>' +
      '<div class="klein">' + esc(zeitraumText(wn, jetzt)) + (a.orte.length > 1 && !nurOrt ? " · " + wn.orte.join(", ") : "") + '</div>' +
      (wn.text ? '<div class="klein">' + esc(wn.text) + '</div>' : "") + '</div>';
  });
  gebiete.filter(x => x.abgedeckt === false).forEach(x => {
    html += '<div class="klein" style="margin-top:6px">Für ' + esc(x.name) + ' gibt es keine Warnungen des DWD (außerhalb Deutschlands).</div>';
  });
  // Warngebiete (Gemeinden des DWD); liegen beide Orte im selben, steht es nur einmal da
  const namen = [...new Set(gebiete.filter(x => x.gebiet).map(x => x.gebiet))];
  const zellen = namen.map(n => esc(n) + (namen.length > 1 ? " (" + gebiete.filter(x => x.gebiet === n).map(x => x.titel).join(", ") + ")" : ""));
  return html + '<div class="klein" style="margin-top:8px">Quelle: ' + QUELLEN_NAME[q.quelle] + (zellen.length ? " · Warngebiet " + zellen.join(", ") : "") +
    ' · Stand: ' + standText(q.stand, jetzt) + '</div></div>';
}

function standKnopf(laeuft) {
  return '<button type="button" class="voll" data-action="wetter-aktualisieren"' + (laeuft ? " disabled" : "") + '>' + (laeuft ? "Wird geladen …" : "Aktualisieren") + '</button>';
}
function standKarte(a, jetzt) {
  const v = a.quellen.vorhersage, w = a.quellen.warnungen;
  const teil = (name, q) => name + " " + (q.vorhanden ? standText(q.stand, jetzt) + (q.aktuell ? "" : " (nicht aktuell)") : "–");
  return '<p class="klein" style="margin-top:16px">Stand: ' + teil("Vorhersage", v) + ' · ' + teil("Warnungen", w) + '</p>' + standKnopf(a.laeuft) +
    '<p class="klein">Vorhersage: Open-Meteo.com (Modell ICON des Deutschen Wetterdienstes, CC BY 4.0). Amtliche Warnungen: Deutscher Wetterdienst' +
    (w.quelle === "brightsky" ? ", zurzeit über Bright Sky" : "") + '.</p>';
}

// Kachel auf der Übersicht: der nächste Fahrtag knapp in einer Zeile, z. B.
// „Mo 23.11. (vorläufig) · Hin ● grün · Rück ● gelb“, darunter der wichtigste
// Grund; ist der weitere Ort aktiv, darunter eine Zeile zu ihm. Die Kachel wechselt
// direkt nach dem Ende der Fahrt zum nächsten Fahrtag. Antippen öffnet den Reiter Wetter.
function wetterKachel(jetzt) {
  let a, inhalt = "";
  try { a = wetterAnsicht(jetzt); }
  catch (e) { return '<button type="button" class="karte wetter-kachel" data-action="tab" data-tab="wetter"><strong>🌦️ Wetter</strong> <span class="klein">kann nicht angezeigt werden</span></button>'; }
  // Ab 6b: die geplante Vorlage, nur wenn es nicht Arbeit ist
  const geplant = a.naechster && andererPlan(a.naechster.datum), kachelPlan = geplant ? '<div class="klein">Geplant: ' + esc(geplant.name) + '</div>' : "";
  const laden = '<div class="klein">' + (a.laeuft ? "Wird geladen …" : "Noch keine Vorhersage") + '</div>';
  // Ab 5g: der nächste Fahrtag nach einer Abwesenheit („Urlaub bis So 03.01.“)
  const kachelAbwesend = a.naechster && a.naechster.abwesenheit ? '<div class="klein">' + abwesenheitSymbol(a.naechster.abwesenheit) + ' ' +
    esc(abwesenheitBisText(a.naechster.abwesenheit, isoAusDate(new Date(jetzt)))) + '</div>' : "";
  if (a.leer || !a.orte.length) {
    if (a.leer || !a.ort) inhalt = '<div><strong>🌦️ Wetter</strong></div><div class="klein">Wohn- und Arbeitsort festlegen, dann zeigt die App hier die Ampel für deine Fahrten.</div>';
  } else if (a.fahrtageLeer) {
    inhalt = '<div><strong>🌦️ Wetter</strong></div><div class="klein">Keine Fahrtage eingestellt – unter Einstellungen → Fahrtage festlegen.</div>';
  } else if (!a.naechster) {
    inhalt = '<div><strong>🌦️ Wetter</strong></div><div class="klein">Kein Fahrtag in Sicht.</div>';
  } else if (!a.naechsterTag) {
    inhalt = '<div><strong>🌦️ ' + esc(fahrtagKurz(a.naechster)) + '</strong></div>' + kachelPlan + '<div class="klein">' + esc(vorhersageAbText(a.naechster)) + '</div>' + kachelAbwesend;
  } else {
    const offen = a.naechsterTag.fahrten.filter(f => !f.vorbei);
    inhalt = '<div class="kachel-zeile"><strong>🌦️ ' + esc(fahrtagKurz(a.naechster)) + '</strong>' +
      offen.map(f => ' · <span class="kachel-ampel">' + (f.art === "hinfahrt" ? "Hin" : "Rück") + ' ' + (f.bewertung ? ampelHtml(f.bewertung.farbe) + FARBWORT[f.bewertung.farbe] : "–") + '</span>').join("") + '</div>' + kachelPlan;
    const problem = offen.filter(f => f.bewertung && f.bewertung.farbe !== "gruen").sort((x, y) => (y.bewertung.farbe === "rot") - (x.bewertung.farbe === "rot"))[0];
    if (problem) inhalt += '<div class="klein">' + (problem.bewertungVon || problem.name) + ' ' + FARBWORT[problem.bewertung.farbe] + ': ' + esc(grundText(problem.bewertung.gruende[0])) + '</div>';
    if (!offen.some(f => f.bewertung)) inhalt += laden;
    inhalt += kachelAbwesend;
  }
  if (a.ort) {
    // Weiterer Ort: eine Zeile für heute
    const t = a.ort.tage[0];
    inhalt += '<div class="klein">📍 ' + esc(a.ort.name) + ' heute: ' + (t.werte ? esc(tageswerteKurz(t.werte)) : a.laeuft ? "wird geladen …" : "noch keine Vorhersage") + '</div>';
  }
  if (!a.leer) {
    const q = a.quellenStrecke || a.quellenOrt, v = q.vorhersage;
    if (v.vorhanden && !v.aktuell) inhalt += '<div class="klein status-orange">Nicht aktuell – Stand: ' + standText(v.stand, jetzt) + '</div>';
    if (q.warnungen.fehler) inhalt += '<div class="klein status-orange">Amtliche Warnungen nicht erreichbar</div>';
  }
  return '<button type="button" class="karte wetter-kachel" data-action="tab" data-tab="wetter">' + inhalt + '</button>';
}
// "2 bis 7 °C · Regen 30 %" (Tageswerte knapp, für die Kachel)
function tageswerteKurz(t) {
  return gradText(t.tmin) + " bis " + gradText(t.tmax) + " · Regen " + (t.regenWahrscheinlichkeit === null ? zahl1.format(t.niederschlag) + " mm" : t.regenWahrscheinlichkeit + " %") +
    (t.gewitter ? " · Gewitter möglich" : "");
}

// ---------- Wetter in den Einstellungen: Orte und Fahrzeiten ----------

// Einstellungen → Wetter: Zeilen auf der Hauptseite (Orte, Kleidung und
// Ampel-Grenzen als Unterseiten, Fahrzeiten als Fenster)
function wetterEinstellungen() {
  const w = daten.einstellungen.wetter;
  const fahrtZeile = (art, titel) => {
    const f = w[art];
    return '<div class="zeile"><button type="button" class="inhalt" data-action="fahrt-bearbeiten" data-art="' + art + '"><div class="text"><div>' + titel + ' ' + f.von + '–' + f.bis + '</div>' +
      '<div class="klein">' + (ueblicheAbfahrt(f) ? "übliche Abfahrt " + f.abfahrt : "keine übliche Abfahrt") + " · Dauer " + f.dauer + " min</div></div>" +
      '<span class="klein" style="padding-right:16px">›</span></button></div>';
  };
  const orte = [w.wohnort ? "Wohnort " + w.wohnort.name : "Wohnort nicht festgelegt",
    w.wegpunkte.length ? (w.wegpunkte.length === 1 ? "1 Wegpunkt" : w.wegpunkte.length + " Wegpunkte") : "",
    w.arbeitsort ? "Arbeitsort " + w.arbeitsort.name : "Arbeitsort nicht festgelegt",
    w.weitererOrt && w.weitererOrt.aktiv ? "weiterer Ort aktiv" : ""].filter(Boolean).join(" · ");
  return '<h2 id="e-wetter">Wetter</h2><div class="liste">' +
    seitenZeile("orte", "Orte und Strecke", orte) +
    fahrtZeile("hinfahrt", "Hinfahrt") + fahrtZeile("rueckfahrt", "Rückfahrt") +
    regelZeile("kleidung-bearbeiten", "Kleidung", kleidungKurztext(w.kleidung)) +
    regelZeile("ampel-bearbeiten", "Ampel-Grenzen", ampelKurztext(w.ampel)) + '</div>' +
    '<p class="klein">Ampel, Kleidung und Wind gelten für die Fahrzeit. Übersicht und Reiter Wetter zeigen immer den nächsten Fahrtag; bis zum Ende der Rückfahrt am Vortag als „vorläufig“.</p>';
}

// Einstellungen → Orte und Strecke: Wohn- und Arbeitsort, Wegpunkte, Teilstrecken, weiterer Ort
function wetterOrteSeite() {
  const w = daten.einstellungen.wetter;
  const ortZeile = rolle => {
    const o = w[rolle];
    return '<div class="zeile"><button type="button" class="inhalt" data-action="ort-bearbeiten" data-rolle="' + rolle + '"><div class="text"><div>' + ORT_TITEL[rolle] +
      (rolle === "weitererOrt" && o && o.aktiv ? '<span class="abzeichen">aktiv</span>' : "") + '</div>' +
      '<div class="klein">' + (o ? esc(o.name) + " · " + koordinatenText(o) : "nicht festgelegt") + '</div></div>' +
      '<span class="klein" style="padding-right:16px">›</span></button></div>';
  };
  // Wegpunkte zwischen Wohn- und Arbeitsort, mit ▲/▼ für die Reihenfolge
  const wegpunktZeile = (o, i) => '<div class="zeile"><button type="button" class="inhalt" data-action="ort-bearbeiten" data-rolle="wegpunkt" data-i="' + i + '">' +
    '<div class="text"><div>' + wegpunktTitel(i) + '</div><div class="klein">' + esc(o.name) + " · " + koordinatenText(o) + '</div></div></button>' +
    '<div class="pfeile"><button type="button" class="symbol" data-action="wegpunkt-hoch" data-i="' + i + '" aria-label="Nach oben"' + (i === 0 ? " disabled" : "") + '>▲</button>' +
    '<button type="button" class="symbol" data-action="wegpunkt-runter" data-i="' + i + '" aria-label="Nach unten"' + (i === w.wegpunkte.length - 1 ? " disabled" : "") + '>▼</button></div></div>';
  const strecken = teilstrecken(w);
  const teilstreckenHtml = strecken.length ? '<h3 style="margin-top:16px">Teilstrecken für den Wind</h3><div class="karte">' + strecken.map((t, i) =>
    '<label class="haken"><input type="checkbox" data-change="teilstrecke-wind" data-i="' + i + '"' + (t.wind ? " checked" : "") + '>' +
    '<span>' + esc(teilstreckeTitel(t, false)) + '<br><span class="klein">' + zahl1.format(Math.round(t.laenge * 10) / 10) + ' km Luftlinie nach ' +
    HIMMELSRICHTUNGEN[Math.round(t.kursHin / 45) % 8] + ' · ' + (t.wind ? "zählt für den Wind" : "zählt nicht für den Wind") + '</span></span></label>').join("") +
    '<div class="feldhinweis">Der Reiter Wetter zeigt je Teilstrecke, die zählt, eine Zeile mit dem Wind relativ zu ihrer Fahrtrichtung (z. B. Gegenwind); ' +
    'die Rückfahrt in umgekehrter Reihenfolge und Richtung. ' +
    'Nimm z. B. eine Strecke durch ein Wohngebiet heraus.</div></div>' : "";
  return '<div class="liste" style="margin-top:8px">' + ortZeile("wohnort") + w.wegpunkte.map(wegpunktZeile).join("") + ortZeile("arbeitsort") + '</div>' +
    '<div class="knopfreihe"><button type="button" data-action="wegpunkt-neu"' + (w.wegpunkte.length >= MAX_WEGPUNKTE ? " disabled" : "") + '>+ Wegpunkt</button></div>' +
    '<div class="feldhinweis">Bis zu ' + MAX_WEGPUNKTE + ' Wegpunkte zwischen Wohn- und Arbeitsort, in Fahrtrichtung der Hinfahrt. Sie zählen für Wind, Temperatur, Regen und Warnungen, ' +
    'sobald Wohn- und Arbeitsort festgelegt sind.</div>' + teilstreckenHtml +
    '<div class="liste" style="margin-top:12px">' + ortZeile("weitererOrt") + '</div>' +
    (w.weitererOrt ? '<label class="haken"><input type="checkbox" data-change="weiterer-ort-aktiv"' + (w.weitererOrt.aktiv ? " checked" : "") + '>' +
      '<span>Weiteren Ort zeigen (aktiv)<br><span class="klein">Der Reiter Wetter zeigt das Wetter dort dann als weitere Auswahl (heute und morgen, ohne Hin- und Rückfahrt), die Übersicht in einer Zeile.</span></span></label>' : "") +
    '<p class="klein">Zwischenziele einer Rückfahrt mit Unterbrechung stehen in der Vorlage (Einstellungen → Vorlagen); ihr Wetter lädt die App immer mit.</p>' +
    '<p class="klein">Koordinaten (auch die der Wegpunkte und Zwischenziele) werden mit 4 Nachkommastellen gespeichert (ca. 10 m); an Open-Meteo (Vorhersage, Rückblick) und an den Deutschen Wetterdienst bzw. Bright Sky (Warnungen) ' +
    'gehen sie nur auf 3 Nachkommastellen gerundet (ca. 100 m). ' +
    'Für die Ortssuche geht nur der eingegebene Name an Open-Meteo.</p>';
}

function regelZeile(aktion, titel, text) {
  return '<div class="zeile"><button type="button" class="inhalt" data-action="' + aktion + '"><div class="text"><div>' + titel + '</div>' +
    '<div class="klein">' + esc(text) + '</div></div><span class="klein" style="padding-right:16px">›</span></button></div>';
}
function kleidungKurztext(k) {
  const std = standardKleidung();
  return k.stufen.length + " Stufen nach " + (k.grundlage === "fahrt" ? "„beim Fahren“" : "„im Stehen“") +
    " · Regenzusatz " + (k.regen.length ? "ab " + k.regen.map(r => r.ab + " %").join(" / ") : "keiner") +
    " · Rückmeldung " + (k.rueckmeldung ? "an" : "aus") + (gleicherInhalt([k.stufen, k.regen], [std.stufen, std.regen]) ? " · Standard" : "");
}
function ampelKurztext(g) {
  return "Böen " + zahlFeld(g.gelbBoeen) + " / " + zahlFeld(g.rotBoeen) + " km/h · Niederschlag " + zahlFeld(g.gelbNiederschlag) + " / " + zahlFeld(g.rotStarkregen) +
    " mm/h · Regen ab " + zahlFeld(g.gelbRegenWahrscheinlichkeit) + " %" + (gleicherInhalt(g, standardAmpel()) ? " · Standard" : "");
}

// Zustand des Ort-Formulars (Unterseite „ort“, ab 5d statt eines Fensters); die
// Koordinaten stehen in den Feldern "Breite" und "Länge"
// Auch für das Zwischenziel einer Vorlage (ab 6c, Rolle „zwischenziel“): Es kommt aus
// dem Entwurf des Vorlagenformulars (formVorlage) und geht dorthin zurück.
let formOrt = null; // { rolle, index (nur Wegpunkt; null = neu), treffer, titel, vorschlag }

// Ort des Formulars: Wohnort, Arbeitsort, weiterer Ort oder ein Wegpunkt
function ortVon(rolle, index) {
  const w = daten.einstellungen.wetter;
  if (rolle === "zwischenziel") return formVorlage && formVorlage.ziel;
  return rolle === "wegpunkt" ? (index === null ? null : w.wegpunkte[index] || null) : w[rolle];
}
function ortTitel(v) {
  return !v ? "Ort" : v.rolle === "zwischenziel" ? "Zwischenziel" : v.rolle === "wegpunkt" ? (v.index === null ? "Neuer Wegpunkt" : wegpunktTitel(v.index)) : ORT_TITEL[v.rolle];
}
function ortFormular(rolle, index = null) { unterseiteZeigen("ort", { rolle, index }); }
// Formular als Unterseite (‹ Orte und Strecke): Suche „Ort oder PLZ“ mit Vorschlägen
// beim Tippen, Koordinaten oder Kartenlinks einfügen, zuletzt gewählte Orte,
// aktueller Standort, Koordinaten direkt, Name (mit Vorschlag), Apple Karten
function ortSeite(v) {
  const { rolle, index } = v;
  const o = ortVon(rolle, index);
  formOrt = { rolle, index, treffer: [], titel: ortTitel(v), vorschlag: null };
  const lat = o ? koordinateFeld(o.lat) : "", lon = o ? koordinateFeld(o.lon) : "";
  return (
    (rolle === "wegpunkt" ? '<p class="klein" style="margin-top:0">Ein Punkt auf deinem Weg zwischen Wohn- und Arbeitsort. Ein neuer Wegpunkt kommt ans Ende, direkt vor den Arbeitsort; ' +
      'die Reihenfolge änderst du unter „Orte und Strecke“ mit ▲/▼.</p>' : "") +
    (rolle === "zwischenziel" ? '<p class="klein" style="margin-top:0">Der Ort, an dem du die Rückfahrt unterbrichst. Er gilt nur für diese Vorlage und wird erst mit „Speichern“ im Vorlagenformular gespeichert.</p>' : "") +
    '<label for="o-suche">Ort oder PLZ</label>' +
    '<input type="search" id="o-suche" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="z. B. Musterdorf oder 12345" ' +
      'data-input="ort-eingabe" data-enter="ort-suchen">' +
    '<div class="feldhinweis">Anfang des Namens genügt (Umlaute und Groß/klein egal, PLZ möglich). Vorschläge erscheinen ab ' + ORTSSUCHE_MIN + ' Buchstaben. ' +
      'Du kannst auch Koordinaten oder einen Link aus Apple Karten oder Google Maps einfügen; die liest die App selbst, ohne Netz.</div>' +
    '<div id="o-treffer"></div>' +
    '<div id="o-letzte">' + letzteOrteHtml() + '</div>' +
    '<div class="knopfreihe"><button type="button" class="voll" data-action="ort-standort">📍 Aktueller Standort</button></div>' +
    '<label for="o-lat">Koordinaten (Breite und Länge in Grad)</label>' +
    // Ohne Zifferntastatur: auf dem iPhone fehlt dort das Minus (Süd und West)
    '<div class="suchzeile"><input type="text" id="o-lat" autocomplete="off" placeholder="Breite, z. B. 51,1234" aria-label="Breite" data-input="ort-karte" value="' + lat + '">' +
    '<input type="text" id="o-lon" autocomplete="off" placeholder="Länge, z. B. 10,4567" aria-label="Länge" data-input="ort-karte" value="' + lon + '"></div>' +
    '<div class="feldhinweis" id="o-gewaehlt">Aus der Suche, vom Standort, eingefügt oder direkt eingeben (Komma oder Punkt, Süd und West mit Minus).</div>' +
    // Öffnet Apple Karten mit den Werten in den Feldern (auch vor dem Speichern); vorher geht nichts an Apple
    '<div class="knopfreihe"><a class="knopf voll" id="o-karte" target="_blank" rel="noopener noreferrer"' +
      (o ? ' href="' + esc(kartenUrl(o)) + '"' : ' aria-disabled="true"') + '>🗺️ In Karten zeigen</a></div>' +
    '<label for="o-name">Name (zur Anzeige)</label><input type="text" id="o-name" data-input="ort-karte" value="' + esc(o ? o.name : "") + '">' +
    '<div id="o-namenvorschlag"></div>' +
    (rolle === "weitererOrt" ? '<label class="haken"><input type="checkbox" id="o-aktiv"' + (o && o.aktiv ? " checked" : "") + '>' +
      '<span>Aktiv<br><span class="klein">Der Reiter Wetter zeigt dann das Wetter an diesem Ort (ohne Hin- und Rückfahrt).</span></span></label>' : "") +
    '<div class="feldhinweis">Gespeichert werden die Koordinaten mit 4 Nachkommastellen (ca. 10 m); an die Wetterdienste gehen sie nur auf 3 Nachkommastellen gerundet (ca. 100 m). ' +
    'Für die Suche geht nur der eingegebene Text an Open-Meteo, schon beim Tippen. Für den Namensvorschlag gehen die gerundeten Koordinaten an den Deutschen Wetterdienst. ' +
    '„In Karten zeigen“ öffnet Apple Karten an dieser Stelle; erst dann gehen Koordinaten und Name an Apple.</div>' +
    '<div class="knopfreihe"><button type="button" data-action="einstellungen-seite" data-seite="' + (rolle === "zwischenziel" ? "vorlage" : "orte") + '">Abbrechen</button>' +
    '<button type="button" class="primaer" data-action="ort-speichern">' + (rolle === "zwischenziel" ? "Übernehmen" : "Speichern") + '</button></div>' +
    (o ? '<div class="knopfreihe"><button type="button" class="gefahr voll" data-action="ort-entfernen">' + (rolle === "wegpunkt" ? "Wegpunkt entfernen" : "Ort entfernen") + '</button></div>' : "")
  );
}
// Die zuletzt gewählten Orte zum Antippen (nur auf dem Gerät)
function letzteOrteHtml() {
  const l = letzteOrte();
  if (!l.length) return "";
  return '<div class="klein" style="margin-top:8px">Zuletzt gewählt</div><div class="liste">' + l.map((o, i) =>
    '<div class="zeile"><button type="button" class="inhalt" data-action="ort-letzter" data-i="' + i + '"><div class="text"><div>' + esc(o.name) + '</div>' +
    '<div class="klein">' + koordinatenText(o) + '</div></div></button></div>').join("") + '</div>' +
    '<button type="button" class="leise weg" data-action="ort-letzte-leeren">Liste leeren</button>';
}
// "In Karten zeigen" folgt den Feldern; ohne gültige Koordinaten ist der Knopf gesperrt.
// Ohne Namen trägt die Markierung die Bezeichnung des Orts (z. B. "Wohnort").
function ortKarteAktualisieren() {
  const a = document.getElementById("o-karte");
  if (!a || !formOrt) return;
  const lat = zahlLesen(wert("o-lat")), lon = zahlLesen(wert("o-lon"));
  if (lat !== null && lon !== null && Math.abs(lat) <= 90 && Math.abs(lon) <= 180) {
    a.href = kartenUrl({ name: wert("o-name").trim() || formOrt.titel, lat, lon });
    a.removeAttribute("aria-disabled");
  } else {
    a.removeAttribute("href");
    a.setAttribute("aria-disabled", "true");
  }
}
function ortGewaehltAnzeigen(text) {
  const el = document.getElementById("o-gewaehlt");
  if (el) el.textContent = text;
}
function ortTrefferAnzeigen(html) {
  const el = document.getElementById("o-treffer");
  if (el) el.innerHTML = html;
  const letzte = document.getElementById("o-letzte");
  // Die zuletzt gewählten Orte nur bei leerem Suchfeld
  if (letzte) letzte.hidden = !!(document.getElementById("o-suche") || {}).value;
}
// Koordinaten in die Felder übernehmen (auf 4 Nachkommastellen gerundet)
function ortKoordinatenSetzen(lat, lon, text) {
  document.getElementById("o-lat").value = koordinateFeld(lat);
  document.getElementById("o-lon").value = koordinateFeld(lon);
  ortGewaehltAnzeigen(text);
  ortKarteAktualisieren();
}
const KEIN_TREFFER = "Kein Ort gefunden. Tipps: kürzer eingeben (der Anfang des Namens genügt, z. B. nur „Muster“), die Postleitzahl versuchen " +
  "oder Koordinaten bzw. einen Link einfügen – in Apple Karten eine Stelle lange drücken und bei der Markierung die Koordinaten kopieren.";
const OHNE_NETZ = "Ohne Netz keine Ortssuche. Koordinaten oder einen Kartenlink einfügen geht auch ohne Netz.";
function trefferHtml(erg) {
  if (erg.fehler) return '<div class="feldhinweis warn">' + (erg.fehler === "keine Verbindung" ? OHNE_NETZ : "Ortssuche nicht möglich (" + esc(erg.fehler) + ").") + '</div>';
  if (!formOrt) return "";
  formOrt.treffer = erg.treffer;
  const plz = /^\d/.test(erg.text);
  return erg.treffer.length
    ? '<div class="liste" style="margin-top:8px">' + erg.treffer.map((t, i) => '<div class="zeile"><button type="button" class="inhalt" data-action="ort-waehlen" data-i="' + i + '">' +
        '<div class="text"><div>' + esc(t.name) + '</div><div class="klein">' + esc((plz && t.plz ? t.plz + " · " : "") + t.zusatz) + '</div></div></button></div>').join("") + '</div>'
    : '<div class="feldhinweis warn">' + KEIN_TREFFER + '</div>';
}
// Eingabe im Suchfeld: Koordinaten und Kartenlinks sofort (ohne Netz), sonst Vorschläge ab 3 Zeichen
function ortEingabe() {
  const el = document.getElementById("o-suche");
  if (!el || !formOrt) return;
  const text = el.value.trim();
  if (ortEingefuegt(text)) return;
  ortssucheAbbrechen();
  if (text.length < ORTSSUCHE_MIN) { ortTrefferAnzeigen(""); return; }
  if (ohneNetz()) { ortTrefferAnzeigen('<div class="feldhinweis warn">' + OHNE_NETZ + '</div>'); return; }
  ortTrefferAnzeigen('<div class="feldhinweis">Suche …</div>');
  ortssucheVormerken(text, erg => { if (formOrt && document.getElementById("o-treffer")) ortTrefferAnzeigen(trefferHtml(erg)); });
}
// Koordinaten oder Kartenlink im Suchfeld übernehmen; true, wenn es welche waren (auch ein Kurzlink)
function ortEingefuegt(text) {
  const c = ortAusText(text);
  if (!c) return false;
  ortssucheAbbrechen();
  if (c.kurzlink) {
    ortTrefferAnzeigen('<div class="feldhinweis warn">Kurzlinks (maps.apple/p/…, maps.app.goo.gl/…) lassen sich ohne Netz nicht lesen. Bitte in der Karten-App ' +
      '„Koordinaten kopieren“ bzw. den vollständigen Link verwenden.</div>');
    return true;
  }
  ortTrefferAnzeigen("");
  ortKoordinatenSetzen(c.lat, c.lon, "Erkannt (" + c.quelle + "): " + koordinatenText({ lat: c.lat, lon: c.lon }) + ".");
  ortNamenVorschlagen(c, c.name);
  return true;
}
// Name vorschlagen (zum Antippen, nie automatisch): aus dem Kartenlink, sonst mit
// Netz die Gemeinde des DWD an diesen Koordinaten
async function ortNamenVorschlagen(o, ausLink = null) {
  const ziel = () => document.getElementById("o-namenvorschlag");
  if (!ziel() || !formOrt) return;
  const zeigen = name => {
    formOrt.vorschlag = name;
    ziel().innerHTML = name ? '<button type="button" class="leise weg" data-action="ort-name-uebernehmen">Name übernehmen: ' + esc(name) + '</button>' : "";
  };
  zeigen(ausLink);
  if (ausLink || ohneNetz()) return;
  const schluessel = koordinateFeld(o.lat) + "/" + koordinateFeld(o.lon);
  let name = null;
  try { name = await gemeindeName(o); } catch (e) { return; }
  // Formular inzwischen verlassen oder andere Koordinaten
  if (!ziel() || !formOrt || wert("o-lat") + "/" + wert("o-lon") !== schluessel) return;
  zeigen(name);
}
function ortNameUebernehmen() {
  if (!formOrt || !formOrt.vorschlag) return;
  document.getElementById("o-name").value = formOrt.vorschlag;
  document.getElementById("o-namenvorschlag").innerHTML = "";
  ortKarteAktualisieren();
}
// Eingabetaste: sofort suchen (ab 2 Zeichen; Koordinaten und Links ohne Netz)
async function ortSuchen() {
  const text = wert("o-suche").trim();
  if (ortEingefuegt(text)) return;
  ortssucheAbbrechen();
  if (text.length < 2) { ortTrefferAnzeigen('<div class="feldhinweis warn">Bitte mindestens 2 Buchstaben eingeben.</div>'); return; }
  ortTrefferAnzeigen('<div class="feldhinweis">Suche …</div>');
  let erg;
  try { erg = await ortssucheAusfuehren(text); } catch (e) { erg = { fehler: e.message }; }
  // Neuere Suche begonnen, Formular inzwischen verlassen
  if (!erg || !formOrt || !document.getElementById("o-treffer")) return;
  ortTrefferAnzeigen(trefferHtml(erg));
}
function ortWaehlen(i) {
  const t = formOrt && formOrt.treffer[i];
  if (!t) return;
  document.getElementById("o-name").value = t.name;
  ortTrefferAnzeigen("");
  ortKoordinatenSetzen(t.lat, t.lon, "Übernommen aus der Suche: " + t.name + (t.zusatz ? ", " + t.zusatz : "") + ".");
}
function ortLetzterWaehlen(i) {
  const o = letzteOrte()[i];
  if (!o || !formOrt) return;
  document.getElementById("o-name").value = o.name;
  ortKoordinatenSetzen(o.lat, o.lon, "Übernommen aus „Zuletzt gewählt“: " + o.name + ".");
}
function ortLetzteLeeren() {
  letzteOrteLeeren();
  const el = document.getElementById("o-letzte");
  if (el) el.innerHTML = "";
  meldung("Liste „Zuletzt gewählt“ geleert");
}
function ortStandort() {
  if (!navigator.geolocation) { ortGewaehltAnzeigen("Der Standort ist auf diesem Gerät nicht verfügbar."); return; }
  ortGewaehltAnzeigen("Standort wird bestimmt …");
  navigator.geolocation.getCurrentPosition(pos => {
    if (!formOrt || !document.getElementById("o-name")) return;
    const name = document.getElementById("o-name");
    if (!name.value.trim()) name.value = "Aktueller Standort";
    ortKoordinatenSetzen(pos.coords.latitude, pos.coords.longitude, "Übernommen vom aktuellen Standort (auf 4 Nachkommastellen gerundet).");
    ortNamenVorschlagen({ lat: koordinateSpeichern(pos.coords.latitude), lon: koordinateSpeichern(pos.coords.longitude) });
  }, err => {
    ortGewaehltAnzeigen("Standort nicht verfügbar" + (err && err.code === 1 ? " (Zugriff nicht erlaubt)." : "."));
  }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 10 * 60 * 1000 });
}
// Nach dem Speichern oder Entfernen zurück zu „Orte und Strecke“
function ortFertig(text, optionen = {}) {
  ortssucheAbbrechen();
  unterseiteZeigen("orte");
  meldung(text, optionen);
  wetterBeiBedarf();
}
function ortSpeichern() {
  const name = wert("o-name").trim();
  const lat = zahlLesen(wert("o-lat")), lon = zahlLesen(wert("o-lon"));
  if (lat === null || lon === null) { alert("Bitte einen Ort suchen und auswählen, Koordinaten oder einen Kartenlink einfügen, den aktuellen Standort verwenden oder Breite und Länge eingeben, z. B. 51,1234 und 10,4567."); return; }
  if (Math.abs(lat) > 90 || Math.abs(lon) > 180) { alert("Die Breite muss zwischen −90 und 90 liegen, die Länge zwischen −180 und 180."); return; }
  if (!name) { alert("Bitte einen Namen für den Ort eingeben."); return; }
  const ort = { name, lat: koordinateSpeichern(lat), lon: koordinateSpeichern(lon) };
  const w = daten.einstellungen.wetter;
  if (formOrt.rolle === "zwischenziel") {
    letzteOrteMerken(ort);
    zwischenzielUebernehmen(ort);
    return;
  }
  let zuordnung = "";
  if (formOrt.rolle === "wegpunkt") {
    // Kennung (ab 6c): bleibt beim Ändern; ein neuer Wegpunkt bekommt eine neue
    if (formOrt.index !== null) w.wegpunkte[formOrt.index] = Object.assign(ort, { id: w.wegpunkte[formOrt.index].id });
    else {
      if (w.wegpunkte.length >= MAX_WEGPUNKTE) { alert("Es sind höchstens " + MAX_WEGPUNKTE + " Wegpunkte möglich."); return; }
      // Neuer Wegpunkt vor dem Arbeitsort: Die letzte Teilstrecke wird geteilt, beide Teile zählen wie bisher
      w.wegpunkte.push(Object.assign(ort, { id: neueId() }));
      const mitZiel = planVorlagen().filter(v => !istArbeit(v) && mitUnterbrechung(v.zeiten) && v.zwischenziel);
      if (mitZiel.length) zuordnung = ". In " + mitZiel.map(v => "„" + v.name + "“").join(", ") + " liegt er nach dem Termin (in der Vorlage änderbar)";
      w.windTeilstrecken.splice(w.windTeilstrecken.length - 1, 0, w.windTeilstrecken[w.windTeilstrecken.length - 1]);
    }
  } else {
    if (formOrt.rolle === "weitererOrt") ort.aktiv = document.getElementById("o-aktiv").checked;
    w[formOrt.rolle] = ort;
  }
  if (speichern()) { letzteOrteMerken(ort); ortFertig(formOrt.rolle === "wegpunkt" ? "Wegpunkt gespeichert" + zuordnung : "Ort gespeichert", zuordnung ? { dauer: 7000 } : {}); }
}
async function ortEntfernen() {
  const { rolle, index } = formOrt;
  const w = daten.einstellungen.wetter, o = ortVon(rolle, index);
  if (!o) return;
  if (rolle === "zwischenziel") { zwischenzielUebernehmen(null); return; }
  const titel = rolle === "wegpunkt" ? wegpunktTitel(index) : ORT_TITEL[rolle];
  if (!await frage(titel + " „" + esc(o.name) + "“ wirklich entfernen?", "Entfernen", "Abbrechen", true)) return;
  if (rolle === "wegpunkt") {
    // Die beiden Teilstrecken am Wegpunkt werden eine; sie zählt, wenn eine der beiden zählte
    w.wegpunkte.splice(index, 1);
    w.windTeilstrecken.splice(index, 2, w.windTeilstrecken[index] || w.windTeilstrecken[index + 1]);
  } else w[rolle] = null;
  if (speichern()) ortFertig(rolle === "wegpunkt" ? "Wegpunkt entfernt" : "Ort entfernt");
}
// Reihenfolge der Wegpunkte; die Schalter der Teilstrecken bleiben an ihrer Stelle
function wegpunktVerschieben(i, richtung) {
  const wp = daten.einstellungen.wetter.wegpunkte, j = i + richtung;
  if (j < 0 || j >= wp.length) return;
  [wp[i], wp[j]] = [wp[j], wp[i]];
  if (speichern()) { zeichnen(); wetterBeiBedarf(); }
}
// Teilstrecke zählt für den Wind (Schalter in den Einstellungen, sofort gespeichert)
function teilstreckeWind(i, an) {
  const t = daten.einstellungen.wetter.windTeilstrecken;
  if (!(i >= 0 && i < t.length)) return;
  t[i] = an;
  if (speichern()) { zeichnen(); meldung(an ? "Teilstrecke zählt für den Wind" : "Teilstrecke zählt nicht für den Wind"); }
}
// Weiterer Ort an/aus (Einstellungen und Reiter Wetter)
function weitererOrtAktiv(aktiv) {
  const o = daten.einstellungen.wetter.weitererOrt;
  if (!o) return;
  o.aktiv = aktiv;
  if (speichern()) { zeichnen(); meldung(aktiv ? "Weiterer Ort aktiv" : "Weiterer Ort ausgeblendet"); wetterBeiBedarf(); }
}

// Fahrzeit (Hin- oder Rückfahrt): Zeitraum, übliche Abfahrt, Dauer
let formFahrt = null; // "hinfahrt" | "rueckfahrt"
function fahrtFormular(art) {
  const f = daten.einstellungen.wetter[art];
  formFahrt = art;
  fensterOeffnen(
    '<h2>' + (art === "hinfahrt" ? "Hinfahrt" : "Rückfahrt") + '</h2>' +
    '<label for="fz-von">Fahrzeit von</label><input type="time" id="fz-von" value="' + f.von + '">' +
    '<label for="fz-bis">bis</label><input type="time" id="fz-bis" value="' + f.bis + '">' +
    '<div class="feldhinweis">Für diesen Zeitraum gelten Ampel, Kleidung und Wind.' +
    (art === "rueckfahrt" ? " Nach seinem Ende zeigt der Reiter Wetter den nächsten Fahrtag." : "") + '</div>' +
    // Schalter und Uhrzeit (das Uhrzeitfeld lässt sich auf dem iPhone nicht leeren)
    '<label class="haken"><input type="checkbox" id="fz-abfahrt-an" data-change="fahrt-abfahrt-an"' + (f.abfahrtAn ? " checked" : "") + '><span>Übliche Abfahrt</span></label>' +
    '<label for="fz-abfahrt">Uhrzeit der üblichen Abfahrt</label><input type="time" id="fz-abfahrt" value="' + f.abfahrt + '"' + (f.abfahrtAn ? "" : " disabled") + '>' +
    '<label for="fz-dauer">Dauer der Fahrt (Minuten)</label><input type="text" id="fz-dauer" inputmode="numeric" value="' + f.dauer + '">' +
    '<div class="feldhinweis">Für das beste Abfahrtsfenster prüft die App Abfahrten im 15-Minuten-Raster von 30 Minuten vor bis 30 Minuten nach der Fahrzeit. ' +
    'Mit üblicher Abfahrt (Schalter an) heißt es z. B. „Abfahrt 15:45 statt 16:00“; aus: Die App nennt die beste Abfahrt und die Zeit, die du meiden solltest.</div>' +
    '<div class="knopfreihe"><button type="button" data-action="fenster-zu">Abbrechen</button>' +
    '<button type="button" class="primaer" data-action="fahrt-speichern">Speichern</button></div>'
  );
}
function fahrtSpeichern() {
  const alt = daten.einstellungen.wetter[formFahrt];
  const von = wert("fz-von").slice(0, 5), bis = wert("fz-bis").slice(0, 5), abfahrtAn = document.getElementById("fz-abfahrt-an").checked;
  // Leeres Uhrzeitfeld (z. B. "Zurücksetzen" auf dem iPhone): die bisherige Uhrzeit bleibt
  const abfahrt = wert("fz-abfahrt").slice(0, 5) || alt.abfahrt;
  const dauerText = wert("fz-dauer").trim(), dauer = Number(dauerText);
  if (!istUhrzeit(von) || !istUhrzeit(bis)) { alert("Bitte Beginn und Ende der Fahrzeit als Uhrzeit eingeben, z. B. 06:00."); return; }
  if (von >= bis) { alert("Der Beginn der Fahrzeit muss vor ihrem Ende liegen."); return; }
  if (!istUhrzeit(abfahrt)) { alert("Die übliche Abfahrt muss eine Uhrzeit sein, z. B. 16:00."); return; }
  if (!(/^\d+$/.test(dauerText) && dauer >= FAHRTDAUER_MIN && dauer <= FAHRTDAUER_MAX)) { alert("Bitte die Dauer in Minuten von " + FAHRTDAUER_MIN + " bis " + FAHRTDAUER_MAX + " eingeben, z. B. 60."); return; }
  // Ab 6b: Vorlagen mit eigenen Zeiten für nur eine Fahrt können dadurch unpassend
  // werden. Gespeichert wird trotzdem; sie gelten bis dahin wie Arbeit (vorlageZeiten).
  const passten = planVorlagen().filter(v => !vorlageZeiten(v).grund);
  daten.einstellungen.wetter[formFahrt] = { von, bis, abfahrtAn, abfahrt, dauer };
  const unpassend = passten.filter(v => vorlageZeiten(v).grund);
  if (speichern()) {
    fensterSchliessen(); zeichnen();
    if (unpassend.length) meldung("Fahrzeit gespeichert. Die Zeiten von " + unpassend.map(v => "„" + v.name + "“").join(", ") + " passen nicht mehr dazu; bis zur Änderung gilt „" + arbeitName() + "“", { dauer: 7000 });
    else meldung("Fahrzeit gespeichert");
  }
}

// ---------- Ampel-Grenzen (Einstellungen → Wetter) ----------

// [Feld, Gruppe, Bezeichnung, Einheit, Tastatur]; Temperaturen dürfen negativ sein (iPhone: keine Zifferntastatur)
const AMPEL_FELDER = [
  ["gelbRegenWahrscheinlichkeit", "Regen", "Gelb ab Regenwahrscheinlichkeit", "%", "decimal"],
  ["gelbNiederschlag", "Regen", "Gelb ab Niederschlag", "mm/h", "decimal"],
  ["rotStarkregen", "Regen", "Rot ab Niederschlag (Starkregen)", "mm/h", "decimal"],
  ["gelbBoeen", "Böen", "Gelb ab Böen", "km/h", "decimal"],
  ["rotBoeen", "Böen", "Rot ab Böen", "km/h", "decimal"],
  ["gelbTemperatur", "Temperatur und Glätte", "Gelb bei Temperatur unter", "°C", ""],
  ["glaetteTemperatur", "Temperatur und Glätte", "Glätte möglich bis Lufttemperatur", "°C", ""]
];
// Einstellungen → Ampel-Grenzen (Unterseite): Jedes Feld wird beim Verlassen
// gespeichert und mit allen anderen geprüft (gelb unter rot); ungültig: Hinweis,
// das Feld zeigt wieder den gespeicherten Wert.
function ampelFormular() { unterseiteZeigen("ampel"); }
function ampelSeite() {
  const g = daten.einstellungen.wetter.ampel;
  let gruppe = "";
  const felder = AMPEL_FELDER.map(([feld, gr, text, einheit, tastatur]) =>
    (gr !== gruppe ? (gruppe = gr, '<h3 style="margin-top:16px">' + gr + '</h3>') : "") +
    '<label for="ag-' + feld + '">' + text + ' (' + einheit + ')</label>' +
    '<input type="text" id="ag-' + feld + '" data-change="ampel-feld"' + (tastatur ? ' inputmode="' + tastatur + '"' : "") + ' autocomplete="off" value="' + zahlFeld(g[feld]) + '">').join("");
  return '<p class="klein">Gelten für die Ampel jeder Fahrt; gelb unter rot. Jede Änderung wird beim Verlassen des Felds gespeichert. ' +
    'Das schon in Einträgen gespeicherte Wetter bleibt, wie es ist.</p>' + felder +
    '<div class="feldhinweis">Glätte: kalt (Luft bis zu dieser Temperatur oder Boden höchstens 0 °C) und nass.</div>' +
    '<h3 style="margin-top:16px">Amtliche Warnungen</h3><label for="ag-rotWarnstufe">Rot ab</label><select id="ag-rotWarnstufe" data-change="ampel-feld">' +
    [1, 2, 3, 4].map(n => '<option value="' + n + '"' + (g.rotWarnstufe === n ? " selected" : "") + '>Stufe ' + n + '</option>').join("") + '</select>' +
    '<div class="feldhinweis">Niedrigere Stufen sind gelb. Warnungen vor Gewitter und Glätte sind bei jeder Stufe rot, Hitze und UV nur zur Info.</div>' +
    '<div class="knopfreihe"><button type="button" class="voll" data-action="ampel-standard">Auf Standard zurücksetzen</button></div>';
}
// Alle Felder der Seite lesen und prüfen; gültig: speichern. "geaendert" ist das
// verlassene Feld (bei einem Fehler zeigt es wieder den gespeicherten Wert).
function ampelSpeichern(geaendert = null) {
  const alt = daten.einstellungen.wetter.ampel;
  const zurueck = text => {
    alert(text);
    if (geaendert) geaendert.value = geaendert.id === "ag-rotWarnstufe" ? String(alt.rotWarnstufe) : zahlFeld(alt[geaendert.id.slice(3)]);
  };
  const g = standardAmpel();
  for (const [feld, , text] of AMPEL_FELDER) {
    const v = zahlLesen(wert("ag-" + feld));
    if (v === null) { zurueck("Bitte bei „" + text + "“ eine Zahl eingeben."); return; }
    g[feld] = v;
  }
  g.rotWarnstufe = Number(wert("ag-rotWarnstufe"));
  if (!(g.gelbRegenWahrscheinlichkeit >= 0 && g.gelbRegenWahrscheinlichkeit <= 100)) { zurueck("Die Regenwahrscheinlichkeit muss zwischen 0 und 100 % liegen."); return; }
  if (!(g.gelbNiederschlag > 0 && g.gelbNiederschlag < g.rotStarkregen)) { zurueck("Beim Niederschlag muss die Grenze für Gelb größer als 0 und kleiner als die für Rot sein."); return; }
  if (!(g.gelbBoeen > 0 && g.gelbBoeen < g.rotBoeen)) { zurueck("Bei den Böen muss die Grenze für Gelb größer als 0 und kleiner als die für Rot sein."); return; }
  if (gleicherInhalt(g, alt)) { if (geaendert && geaendert.tagName === "INPUT") geaendert.value = zahlFeld(alt[geaendert.id.slice(3)]); return; }
  daten.einstellungen.wetter.ampel = g;
  if (speichern()) { if (geaendert && geaendert.tagName === "INPUT") geaendert.value = zahlFeld(g[geaendert.id.slice(3)]); meldung("Ampel-Grenzen gespeichert"); }
}
async function ampelStandard() {
  if (!await frage("Ampel-Grenzen auf die Standardwerte zurücksetzen?", "Zurücksetzen", "Abbrechen")) return;
  mitRueckgaengig(() => { daten.einstellungen.wetter.ampel = standardAmpel(); }, "Ampel-Grenzen zurückgesetzt", () => {});
}

// ---------- Kleidungsregeln (Einstellungen → Wetter) ----------

// Bereich einer Stufe: "ab 20 °C", "7 bis 11 °C", "−6 bis −1 °C", "unter −6 °C"
// ("bis" statt Strich, damit negative Grenzen lesbar bleiben)
function stufeBereich(k, i) {
  const s = k.stufen[i], oben = k.stufen[i - 1];
  const grenze = x => minus(zahlFeld(x.ab));
  if (s.ab === null) return "unter " + grenze(oben) + " °C";
  return oben ? grenze(s) + " bis " + grenze(oben) + " °C" : "ab " + grenze(s) + " °C";
}
// Kurztext je Bereich für die Liste: "Oberkörper T-Shirt · Beine kurze Hose"
function bereicheKurz(bereiche) {
  return BEREICHE.filter(([b]) => bereiche[b]).map(([b, name]) => name + " " + bereiche[b]).join(" · ");
}
// Eingabefelder der sechs Bereiche (in den Einstellungen immer alle)
function bereichFelder(praefix, bereiche) {
  return BEREICHE.map(([b, name]) => '<label for="' + praefix + '-' + b + '">' + name + '</label>' +
    '<input type="text" id="' + praefix + '-' + b + '" autocomplete="off" placeholder="leer = nichts" value="' + esc(bereiche[b]) + '">').join("");
}
function bereicheLesen(praefix) {
  return Object.fromEntries(BEREICH_SCHLUESSEL.map(b => [b, teileVon(wert(praefix + "-" + b)).join(", ")]));
}

// Einstellungen → Kleidung (Unterseite): Schalter für die Rückmeldung, Stufen
// mit Auswertung der Rückmeldungen, Regenzusatz. Jede Stufe und jeder
// Regenzusatz hat eine eigene Unterseite („‹ Kleidung“) mit „Speichern“.
function kleidungFormular() { unterseiteZeigen("kleidung"); }
function kleidungSeite() {
  const k = daten.einstellungen.wetter.kleidung, aus = rueckmeldungenAuswerten(), seit = rueckmeldungenSeitAenderung();
  const hinweise = k.stufen.map((st, i) => ({ i, h: kleidungHinweise(st.id, seit) })).filter(x => x.h.length);
  const frueher = Object.keys(aus).filter(id => !k.stufen.some(s => s.id === id)).reduce((x, id) => x + aus[id].anzahl, 0);
  const zeile = (aktion, i, titel, unten) => '<div class="zeile"><button type="button" class="inhalt" data-action="' + aktion + '" data-i="' + i + '">' +
    '<div class="text"><div>' + titel + '</div>' + unten.map(u => '<div class="klein umbrechen">' + u + '</div>').join("") + '</div>' +
    '<span class="klein" style="padding-right:16px">›</span></button></div>';
  return (
    hinweise.map(x => kleidungHinweisHtml(x.h, x.i)).join("") +
    '<h3 style="margin-top:8px">Stufe wählen nach</h3>' +
    umschalterHtml("kleidung-grundlage", k.grundlage, [["fahrt", "beim Fahren"], ["gefuehlt", "im Stehen"]], "Stufe wählen nach") +
    '<div class="feldhinweis">Beide Werte rechnen mit derselben Formel wie Open-Meteo (gefühlte Temperatur nach Steadman): „im Stehen“ ohne, „beim Fahren“ mit Fahrtwind ' +
    '(Fahrgeschwindigkeit, Windrichtung und Windstärke je Teilstrecke, die für den Wind zählt). „Beim Fahren“ liegt meist 1–3 °C unter „im Stehen“; die Empfehlung fällt dadurch ' +
    'oft eine Stufe wärmer aus. Andere Wetter-Apps (z. B. Apple Wetter) rechnen ihr „gefühlt“ oft anders (eher als Windchill) und weichen deshalb um 2–3 °C ab. ' +
    'Ohne Luftfeuchte in der Vorhersage gilt „im Stehen“. Umschalten setzt die Zählung nicht zurück.</div>' +
    geschwindigkeitHtml() + plausibilitaetHtml() +
    '<label class="haken"><input type="checkbox" id="k-rueckmeldung" data-change="kleidung-rueckmeldung"' + (k.rueckmeldung ? " checked" : "") + '>' +
    '<span>Rückmeldung zur Kleidung<br><span class="klein">Karte „Wie war die Kleidung?“ im Reiter Wetter und die Knöpfe in den Einträgen. ' +
    'Ausgeschaltet bleiben gegebene Rückmeldungen und die Auswertung erhalten.</span></span></label>' +
    '<h3 style="margin-top:16px">Stufen</h3><p class="klein" style="margin-top:0">Nach dem kältesten Wert der Fahrt (' + (k.grundlage === "fahrt" ? "beim Fahren" : "im Stehen") +
    '), von warm nach kalt. ' +
    'Eine Stufe gilt ab ihrer Grenze, die letzte darunter. Antippen zum Ändern.</p>' +
    '<div class="liste">' + k.stufen.map((s, i) => zeile("kleidung-stufe", i, stufeBereich(k, i),
      [esc(bereicheKurz(s.bereiche)) + (s.haendeBeiRegen ? " · bei Regen Hände " + esc(s.haendeBeiRegen) : ""), "Rückmeldungen " + seitText(s.id, seit[s.id])]
        .concat(bereicheUebersicht(seit[s.id]) ? ["Wo: " + bereicheUebersicht(seit[s.id])] : []))).join("") + '</div>' +
    (frueher ? '<p class="klein">' + (frueher === 1 ? "1 Rückmeldung" : frueher + " Rückmeldungen") + ' zu früheren Stufen (gibt es nicht mehr, werden nicht zugeordnet).</p>' : "") +
    '<div class="knopfreihe"><button type="button" data-action="kleidung-stufe-neu">+ Stufe</button></div>' +
    '<h3 style="margin-top:16px">Regenzusatz</h3><p class="klein" style="margin-top:0">Ab dieser Regenwahrscheinlichkeit kommt das Regenzeug in seinem Bereich dazu. ' +
    'Zwiebelprinzip: In Oberkörper, Beinen und Füßen gilt dann bei mehreren Teilen die Kleidung der nächstwärmeren Stufe (eine Schicht weniger); ' +
    'steht das Regenzeug schon in der Stufe, bleibt der Bereich, wie er ist. Kopf, Hals und Hände bleiben wie in der Stufe („Hände bei Regen“ je Stufe).</p>' +
    (k.regen.length ? '<div class="liste">' + k.regen.map((r, i) => zeile("kleidung-regen", i, "ab " + zahlFeld(r.ab) + " %", [esc(bereicheKurz(r.bereiche))])).join("") + '</div>'
      : '<div class="liste"><div class="leer">Kein Regenzusatz.</div></div>') +
    '<div class="knopfreihe"><button type="button" data-action="kleidung-regen-neu">+ Regenzusatz</button></div>' +
    '<div class="knopfreihe"><button type="button" class="voll" data-action="kleidung-standard">Auf Standard zurücksetzen</button></div>' +
    '<div class="liste" style="margin-top:16px">' + seitenZeile("kleidung-protokoll", "Änderungen",
      k.protokoll.length ? (k.protokoll.length === 1 ? "1 Änderung" : k.protokoll.length + " Änderungen") + ", zuletzt am " +
        datumText(isoAusDate(new Date(k.protokoll[k.protokoll.length - 1].zeitpunkt))) : "noch keine") + '</div>' +
    '<p class="klein">Die App protokolliert jede Änderung an einer Stufe, am Regenzusatz und am Umschalter „Stufe wählen nach“. Die Rückmeldungen zählen je Stufe ab ihrer ' +
    'letzten Änderung (auch einer Grenze, die ihren Bereich verschiebt), darunter „Wo“ nach Körperbereichen. ' +
    'Der Umschalter setzt die Zählung nicht zurück; gezählt werden die Fahrten, deren Stufe nach der aktuellen Einstellung gewählt wurde. ' +
    'Rückmeldungen von vor 5d stehen getrennt („vor 5d“, Stufe damals nach „im Stehen“).</p>'
  );
}
// Fahrgeschwindigkeit für „beim Fahren“: automatisch (Vorlage und Dauer) oder ein eigener Wert
function geschwindigkeitHtml() {
  const w = daten.einstellungen.wetter, hin = fahrgeschwindigkeit("hinfahrt", w);
  const kmh = x => zahl1.format(x) + " km/h";
  const auto = fahrgeschwindigkeit("hinfahrt", Object.assign({}, w, { geschwindigkeit: null }));
  const autoR = fahrgeschwindigkeit("rueckfahrt", Object.assign({}, w, { geschwindigkeit: null }));
  const autoText = auto.quelle === "annahme" ? "angenommen " + kmh(auto.kmh) + " (keine Vorlage mit Arbeitsweg)"
    : (auto.kmh === autoR.kmh ? kmh(auto.kmh) : "Hinfahrt " + kmh(auto.kmh) + ", Rückfahrt " + kmh(autoR.kmh)) + " aus der Vorlage „" + esc(auto.vorlage.name) + "“ (" +
      zahl1.format(auto.vorlage.km) + " km, je Richtung die Hälfte in " + (w.hinfahrt.dauer === w.rueckfahrt.dauer ? w.hinfahrt.dauer : w.hinfahrt.dauer + " bzw. " + w.rueckfahrt.dauer) + " min)";
  return '<label for="k-geschwindigkeit">Eigene Fahrgeschwindigkeit (km/h, optional)</label>' +
    '<input type="text" id="k-geschwindigkeit" class="kurzfeld" inputmode="decimal" autocomplete="off" placeholder="automatisch" data-change="kleidung-geschwindigkeit" value="' +
    (w.geschwindigkeit === null ? "" : zahlFeld(w.geschwindigkeit)) + '">' +
    '<div class="feldhinweis">' + (hin.quelle === "eigen" ? "Es gilt " + kmh(hin.kmh) + " (automatisch wären es " + autoText + ")."
      : "Leer = automatisch: " + autoText + ".") + ' Die Dauer enthält Ampelstopps; der Fahrtwind wirkt nur in Bewegung, die eigene Angabe darf deshalb höher sein. ' +
    GESCHWINDIGKEIT_MIN + " bis " + GESCHWINDIGKEIT_MAX + ' km/h.</div>';
}
function geschwindigkeitGeaendert(el) {
  const text = el.value.trim(), w = daten.einstellungen.wetter;
  const v = text === "" ? null : zahlLesen(text);
  if (text !== "" && (v === null || v < GESCHWINDIGKEIT_MIN || v > GESCHWINDIGKEIT_MAX)) {
    alert("Bitte eine Fahrgeschwindigkeit von " + GESCHWINDIGKEIT_MIN + " bis " + GESCHWINDIGKEIT_MAX + " km/h eingeben oder das Feld leeren (automatisch).");
    el.value = w.geschwindigkeit === null ? "" : zahlFeld(w.geschwindigkeit);
    return;
  }
  if (v === w.geschwindigkeit) return;
  w.geschwindigkeit = v === null ? null : Math.round(v * 10) / 10;
  if (speichern()) { zeichnen(); meldung(v === null ? "Fahrgeschwindigkeit: automatisch" : "Fahrgeschwindigkeit " + zahl1.format(w.geschwindigkeit) + " km/h gespeichert"); }
}
// Plausibilität (nur im Testmodus „?test“): eigene Rechnung mit dem Wind, wie
// Open-Meteo ihn einsetzt (0,75 · w10), gegen apparent_temperature der zuletzt
// geladenen Vorhersage, größte Abweichung über alle Orte und Schritte
const PLAUSIBEL_TOLERANZ = 0.3;
function plausibilitaetHtml(jetzt = Date.now()) {
  if (!TESTMODUS) return "";
  const v = wetter.vorhersage, p = v ? plausibilitaet(v.orte) : null;
  const zahl2 = new Intl.NumberFormat("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  let text;
  if (!v) text = "Keine Vorhersage geladen. Im Testmodus lädt die App das Wetter nur mit „Aktualisieren“ im Reiter Wetter.";
  else if (!p) text = "Die geladene Vorhersage enthält keine Luftfeuchte (älterer Stand). Bitte im Reiter Wetter „Aktualisieren“.";
  else {
    const treffer = wetterOrte().find(x => ortSchluessel(x.ort) === v.schluessel.split(";")[p.ort]), ort = treffer ? treffer.titel : "Ort " + (p.ort + 1);
    const ok = p.abweichung <= PLAUSIBEL_TOLERANZ;
    text = '<span class="' + (ok ? "status-gruen" : "status-rot") + '">Größte Abweichung ' + zahl2.format(p.abweichung) + " °C</span> über " + p.schritte + " Schritte (" +
      (v.orte.length === 1 ? "1 Ort" : v.orte.length + " Orte") + "), am " + esc(ort) + " " + wochentag(isoAusDate(new Date(p.zeit))) + " " + kurzDatum(isoAusDate(new Date(p.zeit))) +
      " " + uhrzeit(p.zeit) + ": eigene Rechnung " + zahl2.format(p.eigen).replace("-", "−") + " °C, Open-Meteo " + zahl1.format(p.openMeteo).replace("-", "−") + " °C. Toleranz " +
      zahl1.format(PLAUSIBEL_TOLERANZ) + " °C: " + (ok ? "eingehalten" : "überschritten") + ". Stand: " + standText(v.stand, jetzt) + ".";
  }
  return '<div class="hinweis info" id="k-plausibel"><strong>Plausibilität (Testmodus)</strong><br>' + text + '</div>';
}
// Umschalter "Stufe wählen nach" (sofort gespeichert)
function kleidungGrundlageSetzen(wert) {
  const k = daten.einstellungen.wetter.kleidung;
  if (!GRUNDLAGEN.includes(wert) || k.grundlage === wert) return;
  k.protokoll.push(protokollEintrag("grundlage", null, k.grundlage, wert));
  k.grundlage = wert;
  if (speichern()) { zeichnen(); meldung(wert === "fahrt" ? "Stufe nach „beim Fahren“" : "Stufe nach „im Stehen“"); }
}

// Schalter "Rückmeldung zur Kleidung" (sofort gespeichert; Rückmeldungen und Auswertung bleiben)
function kleidungRueckmeldungSchalten(an) {
  daten.einstellungen.wetter.kleidung.rueckmeldung = an;
  if (speichern()) { zeichnen(); meldung(an ? "Rückmeldung zur Kleidung an" : "Rückmeldung zur Kleidung aus – deine Rückmeldungen bleiben gespeichert"); }
}
function rueckmeldungAn() { return daten.einstellungen.wetter.kleidung.rueckmeldung; }

// Formular einer Stufe als Unterseite (i = Nummer in der Liste; null = neue Stufe)
function kleidungStufeFormular(i) { unterseiteZeigen("kleidung-stufe", i); }
function kleidungStufeTitel(i) {
  const k = daten.einstellungen.wetter.kleidung;
  return i === null || !k.stufen[i] ? "Neue Stufe" : "Stufe " + stufeBereich(k, i);
}
function kleidungStufeSeite(i) {
  const k = daten.einstellungen.wetter.kleidung, n = k.stufen.length;
  if (i !== null && !k.stufen[i]) return kleidungSeite();
  const neu = i === null, letzte = !neu && i === n - 1;
  const vorschlag = k.stufen[n - 2].ab - 3;
  const s = neu ? { ab: vorschlag, bereiche: bereicheAus(), haendeBeiRegen: null } : k.stufen[i];
  const z = neu ? null : rueckmeldungenSeitAenderung()[s.id];
  return (
    (letzte ? '<p class="klein">Die letzte Stufe gilt unterhalb der vorigen (' + stufeBereich(k, i) + ').</p>'
      : '<label for="ks-ab">Ab ' + (k.grundlage === "fahrt" ? "„beim Fahren“" : "„im Stehen“") + ' (°C)</label><input type="text" id="ks-ab" class="kurzfeld" autocomplete="off" value="' + zahlFeld(s.ab) + '">' +
        '<div class="feldhinweis">Ein Grenzwert gehört zu dieser Stufe; die Stufen werden nach ihrer Grenze sortiert.</div>') +
    bereichFelder("ks", s.bereiche) +
    '<label for="ks-haende-regen">Hände bei Regen (optional)</label>' +
    '<input type="text" id="ks-haende-regen" autocomplete="off" placeholder="leer = wie bei Hände" value="' + esc(s.haendeBeiRegen || "") + '">' +
    '<div class="feldhinweis">Gilt statt „Hände“, sobald ein Regenzusatz greift, z. B. regenfeste Handschuhe. Mehrere Teile mit Komma trennen.</div>' +
    (neu ? "" : '<p class="klein">Rückmeldungen ' + seitText(s.id, z) + '</p>' + (bereicheUebersicht(z) ? '<p class="klein">Wo: ' + bereicheUebersicht(z) + '</p>' : "") +
      (kommentareDerStufe(z).length ? '<h3 style="margin-top:12px">Letzte Kommentare</h3><ul class="kommentare klein">' +
        kommentareDerStufe(z).map(k => '<li>' + esc(k) + '</li>').join("") + '</ul>' : "")) +
    '<div class="knopfreihe"><button type="button" data-action="kleidung-bearbeiten">Abbrechen</button>' +
    '<button type="button" class="primaer" data-action="kleidung-stufe-speichern" data-i="' + (neu ? "" : i) + '">Speichern</button></div>' +
    (!neu && n > 2 ? '<div class="knopfreihe"><button type="button" class="gefahr voll" data-action="kleidung-stufe-weg" data-i="' + i + '">Stufe entfernen</button></div>' : "")
  );
}
function kleidungStufeSpeichern(iText) {
  const k = daten.einstellungen.wetter.kleidung, n = k.stufen.length;
  const i = iText === "" ? null : Number(iText), letzte = i !== null && i === n - 1;
  const ab = letzte ? null : zahlLesen(wert("ks-ab"));
  if (!letzte && ab === null) { alert("Bitte die Temperatur (" + (k.grundlage === "fahrt" ? "„beim Fahren“" : "„im Stehen“") + ") eingeben, ab der die Stufe gilt, z. B. 7 oder −2."); return; }
  const bereiche = bereicheLesen("ks");
  if (!BEREICH_SCHLUESSEL.some(b => bereiche[b])) { alert("Bitte mindestens einen Bereich ausfüllen (Kopf, Hals, Hände, Oberkörper, Beine oder Füße)."); return; }
  const andere = k.stufen.filter((s, j) => j !== i);
  if (!letzte && andere.some(s => s.ab === ab)) { alert("Es gibt schon eine Stufe ab " + minus(zahlFeld(ab)) + " °C."); return; }
  const stufe = { id: i === null ? "s" + neueId() : k.stufen[i].id, ab, bereiche, haendeBeiRegen: teileVon(wert("ks-haende-regen")).join(", ") || null };
  // Nach der Grenze sortieren; die Stufe "darunter" bleibt die letzte
  const darunter = letzte ? stufe : andere.find(s => s.ab === null);
  const stufen = andere.filter(s => s.ab !== null).concat(letzte ? [] : [stufe]).sort((a, b) => b.ab - a.ab).concat(darunter);
  if (!kleidungPruefen({ stufen, regen: k.regen, rueckmeldung: k.rueckmeldung })) return;
  k.protokoll.push(...stufenProtokoll(k.stufen, stufen));
  k.stufen = stufen;
  if (speichern()) { kleidungFormular(); zeichnen(); meldung(i === null ? "Stufe hinzugefügt" : "Stufe gespeichert"); }
}
async function kleidungStufeWeg(i) {
  const k = daten.einstellungen.wetter.kleidung;
  if (k.stufen.length <= 2 || !k.stufen[i]) return;
  const letzte = i === k.stufen.length - 1;
  const text = "Stufe „" + esc(stufeBereich(k, i)) + "“ entfernen?" +
    (letzte ? " Die Stufe " + esc(stufeBereich(k, i - 1)) + " gilt dann darunter." : "");
  if (!await frage(text, "Entfernen", "Abbrechen", true)) return;
  mitRueckgaengig(() => {
    const kl = daten.einstellungen.wetter.kleidung, vorher = JSON.parse(JSON.stringify(kl.stufen)), st = kl.stufen;
    st.splice(i, 1);
    st[st.length - 1].ab = null;
    kl.protokoll.push(...stufenProtokoll(vorher, st));
  }, "Stufe entfernt", () => kleidungFormular());
}

// Formular eines Regenzusatzes als Unterseite (i = Nummer; null = neu)
function kleidungRegenFormular(i) { unterseiteZeigen("kleidung-regen", i); }
function kleidungRegenTitel(i) {
  const k = daten.einstellungen.wetter.kleidung;
  return i === null || !k.regen[i] ? "Neuer Regenzusatz" : "Regenzusatz ab " + zahlFeld(k.regen[i].ab) + " %";
}
function kleidungRegenSeite(i) {
  const k = daten.einstellungen.wetter.kleidung, neu = i === null;
  if (!neu && !k.regen[i]) return kleidungSeite();
  const r = neu ? { ab: k.regen.length ? Math.min(100, k.regen[k.regen.length - 1].ab + 10) : 40, bereiche: bereicheAus() } : k.regen[i];
  return (
    '<label for="kr-ab">Ab Regenwahrscheinlichkeit (%)</label><input type="text" id="kr-ab" class="kurzfeld" inputmode="numeric" autocomplete="off" value="' + zahlFeld(r.ab) + '">' +
    '<div class="feldhinweis">Das Regenzeug kommt in seinem Bereich dazu (siehe Zwiebelprinzip auf der Seite Kleidung).</div>' +
    bereichFelder("kr", r.bereiche) +
    '<div class="knopfreihe"><button type="button" data-action="kleidung-bearbeiten">Abbrechen</button>' +
    '<button type="button" class="primaer" data-action="kleidung-regen-speichern" data-i="' + (neu ? "" : i) + '">Speichern</button></div>' +
    (neu ? "" : '<div class="knopfreihe"><button type="button" class="gefahr voll" data-action="kleidung-regen-weg" data-i="' + i + '">Regenzusatz entfernen</button></div>')
  );
}
function kleidungRegenSpeichern(iText) {
  const k = daten.einstellungen.wetter.kleidung, i = iText === "" ? null : Number(iText);
  const ab = zahlLesen(wert("kr-ab"));
  if (ab === null || ab < 0 || ab > 100) { alert("Bitte eine Regenwahrscheinlichkeit von 0 bis 100 % eingeben."); return; }
  const bereiche = bereicheLesen("kr");
  if (!BEREICH_SCHLUESSEL.some(b => bereiche[b])) { alert("Bitte das Regenzeug in mindestens einem Bereich eintragen, z. B. Oberkörper „Regenjacke“."); return; }
  const andere = k.regen.filter((r, j) => j !== i);
  if (andere.some(r => r.ab === ab)) { alert("Es gibt schon einen Regenzusatz ab " + zahlFeld(ab) + " %. Trage das Regenzeug dort ein."); return; }
  const regen = andere.concat({ ab, bereiche }).sort((a, b) => a.ab - b.ab);
  if (!kleidungPruefen({ stufen: k.stufen, regen, rueckmeldung: k.rueckmeldung })) return;
  const alt = i === null ? null : k.regen[i];
  if (!alt || !gleicherInhalt(alt, { ab, bereiche })) k.protokoll.push(protokollEintrag("regen", null, alt, { ab, bereiche }));
  k.regen = regen;
  if (speichern()) { kleidungFormular(); zeichnen(); meldung(i === null ? "Regenzusatz hinzugefügt" : "Regenzusatz gespeichert"); }
}
async function kleidungRegenWeg(i) {
  const k = daten.einstellungen.wetter.kleidung;
  if (!k.regen[i]) return;
  if (!await frage("Regenzusatz ab " + zahlFeld(k.regen[i].ab) + " % entfernen?", "Entfernen", "Abbrechen", true)) return;
  mitRueckgaengig(() => {
    const kl = daten.einstellungen.wetter.kleidung;
    kl.protokoll.push(protokollEintrag("regen", null, kl.regen[i], null));
    kl.regen.splice(i, 1);
  }, "Regenzusatz entfernt", () => kleidungFormular());
}
// Dieselben Regeln wie beim Einlesen einer Sicherung
function kleidungPruefen(neu) {
  try { wetterPruefen(Object.assign({}, daten.einstellungen.wetter, { kleidung: neu }), msg => { throw new Error(msg); }); return true; }
  catch (e) { alert("Bitte prüfen: " + e.message.replace(/^Wetter, Kleidung(: |, )/, "")); return false; }
}
async function kleidungStandard() {
  if (!await frage("Kleidungsregeln (Stufen und Regenzusatz) auf die Standardwerte zurücksetzen? Deine Rückmeldungen bleiben gespeichert.", "Zurücksetzen", "Abbrechen")) return;
  mitRueckgaengig(() => {
    const k = daten.einstellungen.wetter.kleidung, std = standardKleidung();
    k.protokoll.push(...stufenProtokoll(k.stufen, std.stufen), ...regenProtokoll(k.regen, std.regen));
    Object.assign(k, { stufen: std.stufen, regen: std.regen });
  }, "Kleidungsregeln zurückgesetzt", () => kleidungFormular());
}

// ---------- Rückmeldung nach einer Fahrt ----------

const RUECKMELDUNG_TEXT = { "zu-warm": "zu warm", "passte": "passte", "zu-kalt": "zu kalt", "gemischt": "gemischt" };
// Zählung je Urteil (ab 5g mit „gemischt“)
const zaehlungLeer = () => ({ anzahl: 0, "zu-warm": 0, passte: 0, "zu-kalt": 0, gemischt: 0 });
// Rückmeldungen aus allen Einträgen je Kleidungsstufe (id), getrennt auch die
// Fahrten mit Regenkleidung: { id: { anzahl, "zu-warm", passte, "zu-kalt", gemischt, regen: { … } } }
function rueckmeldungenAuswerten() {
  const erg = {};
  daten.eintraege.forEach(e => e.wetter && ["hin", "rueck"].forEach(art => {
    const f = e.wetter[art];
    if (!f || !f.kleidung || !f.rueckmeldung) return;
    const z = erg[f.kleidung] || (erg[f.kleidung] = Object.assign(zaehlungLeer(), { regen: zaehlungLeer() }));
    z.anzahl++; z[f.rueckmeldung]++;
    if (f.regenkleidung) { z.regen.anzahl++; z.regen[f.rueckmeldung]++; }
  }));
  return erg;
}
// "3× zu kalt, 1× passte, 1× gemischt (bei Regen: 1× zu kalt)"
function auswertungText(z) {
  if (!z || !z.anzahl) return "noch keine";
  const teil = x => ["zu-kalt", "passte", "zu-warm", "gemischt"].filter(u => x[u]).map(u => x[u] + "× " + RUECKMELDUNG_TEXT[u]).join(", ");
  return teil(z) + (z.regen.anzahl ? " (bei Regen: " + teil(z.regen) + ")" : "");
}
// Eintragsansicht neu zeichnen, an derselben Stelle
function eintragNeuZeigen(id) { const y = fenster.scrollTop; eintragAnsicht(id); fenster.scrollTop = y; }

// ---------- Rückmeldung je Körperbereich (B18, ab 5g) ----------
// Sechs Felder (Kopf … Füße); jeder Tipp wechselt zyklisch: keine Angabe (grau) →
// passte ✓ → zu kalt ❄︎ → zu warm ☀︎ → keine Angabe. „✓ Alles passte“ setzt alle
// sechs auf „passte“ (Meldung mit „Rückgängig“). Das Gesamturteil (rueckmeldung)
// ergibt sich aus den Feldern (urteilAusBereiche). Felder und Kommentar werden still
// gespeichert; in der Karte im Reiter Wetter bleibt die Fahrt bis „Fertig“ bzw. bis
// zum Wechsel des Reiters stehen.

const FELD_SYMBOL = { passte: "✓", "zu-kalt": "❄︎", "zu-warm": "☀︎" };
const FELD_NAECHSTER = { leer: "passte", passte: "zu-kalt", "zu-kalt": "zu-warm", "zu-warm": null };
const FELD_ERKLAERUNG = "Tippen wechselt: ✓ passte · ❄︎ zu kalt · ☀︎ zu warm · grau = keine Angabe";
// Fahrten, die nach einer Angabe in der Karte stehen bleiben ("id|hin"), nur im Arbeitsspeicher
const rueckmeldungOffen = new Set();
function rueckmeldungFahrt(id, fahrt) {
  const e = daten.eintraege.find(x => x.id === id);
  return e && e.wetter && e.wetter[fahrt] || null;
}
const fahrtBereiche = fw => fw && fw.rueckmeldungBereiche && typeof fw.rueckmeldungBereiche === "object" ? fw.rueckmeldungBereiche : {};
// Abweichende Bereiche: "Füße zu kalt · Oberkörper zu warm" (erst „zu kalt“, dann „zu warm“, je in der Reihenfolge der Bereiche)
function abweichungenText(rb) {
  return ["zu-kalt", "zu-warm"].flatMap(u => BEREICHE.filter(([b]) => rb[b] === u).map(([, name]) => name + " " + RUECKMELDUNG_TEXT[u])).join(" · ");
}
// "Gesamt: gemischt – Füße zu kalt · Oberkörper zu warm"; vor 5g ohne Bereiche "Gesamt: zu kalt (ohne Bereiche)"
function gesamtText(fw) {
  const rb = fahrtBereiche(fw), ab = abweichungenText(rb);
  if (!Object.keys(rb).length) return fw.rueckmeldung ? "Gesamt: " + RUECKMELDUNG_TEXT[fw.rueckmeldung] + " (ohne Bereiche)" : "Gesamt: noch keine Angabe";
  return "Gesamt: " + RUECKMELDUNG_TEXT[fw.rueckmeldung] + (ab ? " – " + ab : "");
}
// Inhalt und Beschriftung eines Felds
const feldZustand = u => u ? RUECKMELDUNG_TEXT[u] : "keine Angabe";
function feldInnen(name, u) {
  return '<span class="rm-symbol" aria-hidden="true">' + (u ? FELD_SYMBOL[u] : "") + '</span><span class="rm-name">' + name + '</span>' +
    '<span class="rm-zustand" aria-hidden="true">' + (u ? RUECKMELDUNG_TEXT[u] : "–") + '</span>';
}
const allesPasste = rb => BEREICH_SCHLUESSEL.every(b => rb[b] === "passte");
// Karte bzw. Eintragsansicht: „✓ Alles passte“, sechs Felder, Erklärzeile, Gesamtzeile, Kommentar, (Karte:) „Fertig“
function rueckmeldungKnoepfe(e, fahrt, fw, ausDetail) {
  const name = fahrt === "hin" ? "Hinfahrt" : "Rückfahrt", rb = fahrtBereiche(fw);
  const daten_ = ' data-id="' + esc(e.id) + '" data-fahrt="' + fahrt + '"' + (ausDetail ? ' data-detail="1"' : "");
  const feld = "rk-" + (ausDetail ? "d" : "w") + "-" + esc(e.id) + "-" + fahrt;
  return '<div class="rueckmeldung">' +
    '<button type="button" class="rm-alle" data-action="rueckmeldung-alle"' + daten_ + ' aria-pressed="' + allesPasste(rb) + '">✓ Alles passte</button>' +
    '<div class="rm-felder" role="group" aria-label="Kleidung bei der ' + name + ' je Körperbereich">' + BEREICHE.map(([b, n]) =>
      '<button type="button" class="rm-feld" data-action="rueckmeldung-feld" data-bereich="' + b + '"' + daten_ + ' data-zustand="' + (rb[b] || "leer") + '"' +
        ' aria-label="' + n + ': ' + feldZustand(rb[b]) + '" aria-describedby="' + feld + '-erkl">' + feldInnen(n, rb[b]) + '</button>').join("") + '</div>' +
    '<div class="feldhinweis" id="' + feld + '-erkl">' + FELD_ERKLAERUNG + '</div>' +
    '<div class="rm-gesamt">' + esc(gesamtText(fw)) + '</div>' +
    '<span class="unsichtbar rm-ansage" aria-live="polite"></span>' +
    '<label for="' + feld + '" class="klein">Kommentar (optional)</label>' +
    '<input type="text" id="' + feld + '" maxlength="' + KOMMENTAR_MAX + '" autocomplete="off" enterkeyhint="done" placeholder="z. B. Unterziehhandschuhe unterwegs angezogen"' +
      daten_ + ' data-input="rueckmeldung-kommentar" data-change="rueckmeldung-kommentar" data-enter="rueckmeldung-kommentar-fertig" value="' + esc(fw.rueckmeldungKommentar || "") + '">' +
    (ausDetail ? "" : '<div class="knopfreihe"><button type="button" data-action="rueckmeldung-fertig"' + daten_ + '>Fertig</button></div>') + '</div>';
}
// Stand der Stufe nach einer Rückmeldung (für die Meldung)
function stufenStandText(fw) {
  const k = daten.einstellungen.wetter.kleidung, i = k.stufen.findIndex(s => s.id === fw.kleidung);
  const z = rueckmeldungenSeitAenderung()[fw.kleidung];
  const stand = !z ? "" : fw.empfohlenAm === null ? "vor 5d: " + auswertungText(z.vor5d) : seitText(fw.kleidung, z, false);
  return i < 0 || !stand ? "" : " · Stufe " + stufeBereich(k, i) + " " + stand;
}
// „✓ Alles passte“: alle sechs Bereiche „passte“ (mit „Rückgängig“). Die Fahrt
// bleibt in der Karte stehen, damit z. B. ein Tipp auf „Füße“ direkt „zu kalt“ ergibt.
function rueckmeldungAllesPasste(id, fahrt, ausDetail) {
  const fw = rueckmeldungFahrt(id, fahrt);
  if (!fw || !fw.kleidung || allesPasste(fahrtBereiche(fw))) return;
  mitRueckgaengig(() => {
    fw.rueckmeldungBereiche = Object.fromEntries(BEREICH_SCHLUESSEL.map(b => [b, "passte"]));
    fw.rueckmeldung = "passte";
    if (!ausDetail) rueckmeldungOffen.add(id + "|" + fahrt);
  }, () => "Rückmeldung „passte“ (alle Bereiche) gespeichert" + stufenStandText(fw), ausDetail ? () => eintragNeuZeigen(id) : null);
}
// Ein Feld weiterschalten (still gespeichert). Die Seite wird nicht neu gezeichnet:
// Nur das Feld, „Alles passte“ und die Gesamtzeile ändern sich (VoiceOver-Fokus und
// Scrollstand bleiben); die Ansage nennt den neuen Zustand.
function rueckmeldungFeldSchalten(el) {
  const { id, fahrt, bereich } = el.dataset, ausDetail = !!el.dataset.detail;
  const fw = rueckmeldungFahrt(id, fahrt);
  if (!fw || !fw.kleidung || !BEREICH_SCHLUESSEL.includes(bereich)) return;
  const vorher = { rb: fw.rueckmeldungBereiche, rm: fw.rueckmeldung };
  const rb = Object.assign({}, fahrtBereiche(fw)), neu = FELD_NAECHSTER[rb[bereich] || "leer"];
  if (neu) rb[bereich] = neu; else delete rb[bereich];
  fw.rueckmeldungBereiche = Object.fromEntries(BEREICH_SCHLUESSEL.filter(b => rb[b]).map(b => [b, rb[b]]));
  fw.rueckmeldung = urteilAusBereiche(fw.rueckmeldungBereiche);
  if (!speichern()) { fw.rueckmeldungBereiche = vorher.rb; fw.rueckmeldung = vorher.rm; return; }
  if (!ausDetail) rueckmeldungOffen.add(id + "|" + fahrt);
  const box = el.closest(".rueckmeldung");
  if (!box) { zeichnen(); return; }
  el.dataset.zustand = neu || "leer";
  el.setAttribute("aria-label", BEREICH_NAME[bereich] + ": " + feldZustand(neu));
  el.innerHTML = feldInnen(BEREICH_NAME[bereich], neu);
  box.querySelector(".rm-alle").setAttribute("aria-pressed", String(allesPasste(fw.rueckmeldungBereiche)));
  box.querySelector(".rm-gesamt").textContent = gesamtText(fw);
  box.querySelector(".rm-ansage").textContent = BEREICH_NAME[bereich] + ": " + feldZustand(neu);
}
// Kommentar still speichern: schon beim Tippen (falls die Seite neu gezeichnet
// wird), einzeilig und höchstens KOMMENTAR_MAX Zeichen; am Ende ohne Leerzeichen am Rand.
// Ab 5g bei jedem Urteil (auch ohne).
function rueckmeldungKommentarSetzen(el, fertig) {
  const fw = rueckmeldungFahrt(el.dataset.id, el.dataset.fahrt);
  if (!fw || !fw.kleidung) return;
  let text = Array.from(el.value.replace(/[\r\n]+/g, " ")).slice(0, KOMMENTAR_MAX).join("");
  if (fertig) text = text.trim();
  if (fertig && el.value !== text) el.value = text;
  if ((fw.rueckmeldungKommentar || "") === text) return;
  fw.rueckmeldungKommentar = text;
  if (!el.dataset.detail && fw.rueckmeldung) rueckmeldungOffen.add(el.dataset.id + "|" + el.dataset.fahrt);
  speichern();
}
// „Fertig“ in der Karte: die Fahrt verschwindet aus „Wie war die Kleidung?“; mit
// Rückmeldung eine kurze Meldung mit dem Stand der Stufe (ohne „Rückgängig“)
function rueckmeldungFertig(id, fahrt) {
  rueckmeldungOffen.delete(id + "|" + fahrt);
  zeichnen();
  const fw = rueckmeldungFahrt(id, fahrt);
  if (fw && fw.rueckmeldung) meldung("Rückmeldung „" + RUECKMELDUNG_TEXT[fw.rueckmeldung] + "“ gespeichert" + stufenStandText(fw));
}
// Ohne eingeschaltete Rückmeldung zeigt die Eintragsansicht nur den Text:
// „Rückmeldung: gemischt – Füße zu kalt · Oberkörper zu warm“ und den Kommentar
function rueckmeldungText(fw) {
  const ab = abweichungenText(fahrtBereiche(fw));
  return (fw.rueckmeldung ? '<div class="klein">Rückmeldung: ' + RUECKMELDUNG_TEXT[fw.rueckmeldung] + (ab ? " – " + esc(ab) : "") + '</div>' : "") +
    (fw.rueckmeldungKommentar ? '<div class="klein">💬 „' + esc(fw.rueckmeldungKommentar) + '“</div>' : "");
}
// Kleidung einer Stufe in einer Zeile (für Fahrten ohne festgehaltene Empfehlung)
function stufeText(id, k = daten.einstellungen.wetter.kleidung) {
  const s = k.stufen.find(x => x.id === id);
  return s ? empfehlungText(s.bereiche) : "(Kleidungsstufe gibt es nicht mehr)";
}
// Die bei einer Fahrt empfohlene Kleidung, wie sie damals empfohlen wurde
function fahrtKleidungText(fw) {
  return fw.empfehlung && empfehlungText(fw.empfehlung) ? empfehlungText(fw.empfehlung) : stufeText(fw.kleidung);
}
// Fahrten von heute und den zwei Tagen davor, die vorbei sind und noch keine
// Rückmeldung haben (nur, wenn die Rückmeldung eingeschaltet ist), dazu die nach
// einer Angabe stehen gebliebenen (bis „Fertig“ bzw. zum Wechsel des Reiters).
// Vorbei ist eine Fahrt am Ende ihres gespeicherten Zeitfensters (ab 5e), heute mit
// verschobener Abfahrt an deren Ende, sonst am Ende der Fahrzeit aus den Einstellungen.
function offeneRueckmeldungen(jetzt) {
  if (!rueckmeldungAn()) return [];
  const h = isoAusDate(new Date(jetzt)), zeiten = fahrtZeitenAm(h);
  const liste = [];
  daten.eintraege.filter(e => e.wetter && e.datum <= h && e.datum >= plusTage(h, -2))
    .sort((a, b) => b.datum.localeCompare(a.datum)).forEach(e => {
      [["hin", "hinfahrt"], ["rueck", "rueckfahrt"]].forEach(([art, fahrt]) => {
        const fw = e.wetter[art], offen = rueckmeldungOffen.has(e.id + "|" + art);
        if (!fw || !fw.kleidung || (fw.rueckmeldung && !offen)) return;
        // Mit Unterbrechung (ab 6c) nach dem Ende von Teil 2
        const bis = mitTeilen(fw).bis, verschoben = (zeiten[fahrt].teile || [zeiten[fahrt]]).some(t => t.verschoben);
        const ende = e.datum === h && verschoben ? zeiten[fahrt].bisMs
          : bis ? zeitpunktAm(e.datum, minutenAus(bis)) : fahrtZeitfenster(fahrt, e.datum).bisMs;
        if (ende <= jetzt) liste.push({ e, art, name: FAHRT_NAME[fahrt], fw, h, offen });
      });
    });
  // Höchstens zwei ohne Angabe, dazu alle stehen gebliebenen
  let ohne = 0;
  return liste.filter(x => x.offen || ohne++ < 2);
}
function rueckmeldungKarte(jetzt) {
  const liste = offeneRueckmeldungen(jetzt);
  if (!liste.length) return "";
  return '<div class="karte" style="margin-top:8px"><h3>Wie war die Kleidung?</h3>' + liste.map(x =>
    '<div class="klein" style="margin-top:8px">' + tagTitel(x.e.datum, x.h) + ', ' + x.name + ': ' + esc(fahrtKleidungText(x.fw)) + '</div>' +
    rueckmeldungKnoepfe(x.e, x.art, x.fw, false)).join("") +
    '<div class="feldhinweis">Gib je Körperbereich an, wie es war, und schreib bei Bedarf einen Kommentar; alles wird sofort gespeichert und lässt sich im Eintrag ändern. ' +
    'Die Auswertung je Stufe steht unter Einstellungen → Wetter → Kleidung. Die Grenzen ändern sich dadurch nicht.</div></div>';
}

// ---------- Änderungsprotokoll der Kleidung und Zählung ab der letzten Änderung (N4) ----------

function protokollEintrag(art, stufe, vorher, nachher, auchBetroffen = []) {
  const kopie = x => x === null || x === undefined ? null : JSON.parse(JSON.stringify(x));
  return { zeitpunkt: new Date(Date.now()).toISOString(), art, stufe, vorher: kopie(vorher), nachher: kopie(nachher), auchBetroffen };
}
// Inhalt einer Stufe im Protokoll
const stufeInhalt = s => s ? { ab: s.ab, bereiche: Object.assign({}, s.bereiche), haendeBeiRegen: s.haendeBeiRegen } : null;
// Protokolleinträge für eine Änderung der Stufen: je geänderte, neue oder
// entfernte Stufe einer; dazu die Stufen, deren Temperaturbereich sich dadurch
// mit verschoben hat (auchBetroffen, z. B. die nächstwärmere bei einer neuen Grenze)
function stufenProtokoll(vorher, nachher) {
  const bereich = (liste, id) => { const i = liste.findIndex(s => s.id === id); return i < 0 ? null : stufeBereich({ stufen: liste }, i); };
  const ids = [...new Set(vorher.map(s => s.id).concat(nachher.map(s => s.id)))];
  const finde = (liste, id) => liste.find(s => s.id === id) || null;
  const geaendert = ids.filter(id => !gleicherInhalt(stufeInhalt(finde(vorher, id)), stufeInhalt(finde(nachher, id))));
  if (!geaendert.length) return [];
  const auch = nachher.map(s => s.id).filter(id => !geaendert.includes(id) && finde(vorher, id) && bereich(vorher, id) !== bereich(nachher, id));
  return geaendert.map(id => protokollEintrag("stufe", id, stufeInhalt(finde(vorher, id)), stufeInhalt(finde(nachher, id)), auch));
}
// Protokolleinträge für den Regenzusatz (Zuordnung über die Schwelle)
function regenProtokoll(vorher, nachher) {
  const finde = (liste, ab) => liste.find(r => r.ab === ab) || null;
  const abs = [...new Set(vorher.map(r => r.ab).concat(nachher.map(r => r.ab)))].sort((a, b) => a - b);
  return abs.filter(ab => !gleicherInhalt(finde(vorher, ab), finde(nachher, ab))).map(ab => protokollEintrag("regen", null, finde(vorher, ab), finde(nachher, ab)));
}
// Letzte Änderung (ms), ab der die Rückmeldungen einer Stufe zählen: Änderungen der
// Stufe selbst und Änderungen, die ihren Bereich verschieben; null = keine. Der
// Umschalter „Stufe wählen nach“ zählt nicht (ab 5h, B20): Fahrten mit der anderen
// Grundlage sortiert rueckmeldungenSeitAenderung() über f.grundlage aus.
function letzteAenderung(id, k = daten.einstellungen.wetter.kleidung) {
  return k.protokoll.filter(p => p.art === "stufe" && (p.stufe === id || p.auchBetroffen.includes(id)))
    .reduce((m, p) => { const t = Date.parse(p.zeitpunkt); return m === null || t > m ? t : m; }, null);
}
// Rückmeldungen je Stufe ab ihrer letzten Änderung: gezählt werden Fahrten, deren
// Empfehlung nach der aktuellen Grundlage und nach der Änderung berechnet wurde
// und die nach der Änderung lagen (ab 6b nach ihrem gespeicherten Ende, ohne eines
// nach der Fahrzeit aus den Einstellungen). Nach dem Umschalten und Zurückstellen zählen
// die früheren Fahrten mit dieser Grundlage also wieder (B20, 5h). Rückmeldungen von vor 5d (empfohlenAm null)
// stehen getrennt in "vor5d". { id: { seit, anzahl, "zu-warm", passte, "zu-kalt", gemischt,
// regen: {…}, fahrten: [{ urteil, lage, regen, datum, art, bereiche: { bereich: Urteil }, kommentar }], vor5d: {…} } }
function rueckmeldungenSeitAenderung(k = daten.einstellungen.wetter.kleidung, w = daten.einstellungen.wetter) {
  const leer = zaehlungLeer;
  const erg = {};
  const fuer = id => erg[id] || (erg[id] = Object.assign(leer(), { seit: letzteAenderung(id, k), regen: leer(), fahrten: [], vor5d: Object.assign(leer(), { regen: leer() }) }));
  daten.eintraege.forEach(e => e.wetter && [["hin", "hinfahrt"], ["rueck", "rueckfahrt"]].forEach(([art, fahrt]) => {
    const f = mitTeilen(e.wetter[art]); // Rückfahrt mit Unterbrechung: eine Fahrt
    if (!f || !f.kleidung || !f.rueckmeldung) return;
    const z = fuer(f.kleidung);
    const zaehle = x => { x.anzahl++; x[f.rueckmeldung]++; if (f.regenkleidung) { x.regen.anzahl++; x.regen[f.rueckmeldung]++; } };
    if (f.empfohlenAm === null) { zaehle(z.vor5d); return; }
    if (f.grundlage !== k.grundlage) return;
    if (z.seit !== null && (Date.parse(f.empfohlenAm) < z.seit || zeitpunktAm(e.datum, minutenAus(f.bis || w[fahrt].bis)) < z.seit)) return;
    zaehle(z);
    z.fahrten.push({ urteil: f.rueckmeldung, lage: windLageGespeichert(f), regen: !!f.regenkleidung, datum: e.datum, art,
      bereiche: Object.assign({}, fahrtBereiche(f)), kommentar: f.rueckmeldungKommentar || "" });
  }));
  return erg;
}
// "seit 5d" (Stufe nie geändert) bzw. "seit deiner Änderung am 08.11." (seit = ms der letzten Änderung)
function seitTitel(seit) { return seit === null ? "seit 5d" : "seit deiner Änderung am " + kurzDatum(isoAusDate(new Date(seit))); }
// "seit deiner Änderung am 08.11.: 2× zu kalt · vor 5d: 1× passte". Ohne Rückmeldung
// (z fehlt) zählt die letzte Änderung der Stufe "id" trotzdem (B16, ab 5f).
function seitText(id, z, mitVor5d = true) {
  return seitTitel(z ? z.seit : letzteAenderung(id)) + ": " + auswertungText(z) +
    (mitVor5d && z && z.vor5d.anzahl ? " · vor 5d: " + auswertungText(z.vor5d) : "");
}
const LAGE_BEI = { Gegenwind: "bei Gegenwind", Seitenwind: "bei Seitenwind", Rückenwind: "bei Rückenwind", wechselnd: "bei wechselndem Wind", "kaum Wind": "bei wenig Wind" };
// Wind und Regen der abweichenden Fahrten: "beide bei Gegenwind", "1× bei Gegenwind, 1× bei Seitenwind", "alle bei Regen"
function lageTeile(fahrten) {
  const n = fahrten.length, lagen = fahrten.map(f => f.lage).filter(Boolean);
  const zaehl = [...new Set(lagen)].map(l => [l, lagen.filter(x => x === l).length]);
  const alle = n === 2 ? "beide " : "alle ";
  const teile = [];
  if (lagen.length === n && zaehl.length === 1) teile.push(alle + LAGE_BEI[zaehl[0][0]]);
  else if (zaehl.length) teile.push(zaehl.map(([l, c]) => c + "× " + LAGE_BEI[l]).join(", "));
  const regen = fahrten.filter(f => f.regen).length;
  if (regen === n) teile.push(teile.length ? "bei Regen" : alle + "bei Regen");
  else if (regen) teile.push("davon " + regen + "× bei Regen");
  return teile;
}
// Richtung eines Hinweises nach der Regel: ab 2 gleichen Abweichungen, häufiger als
// „passte“; beide gleich oft: null mit uneinheitlich = true; keine: undefined
function hinweisRichtung(z) {
  const richtungen = ["zu-kalt", "zu-warm"].filter(u => z[u] >= 2 && z[u] > z.passte);
  if (!richtungen.length) return undefined;
  if (richtungen.length === 2 && z["zu-kalt"] === z["zu-warm"]) return null;
  return richtungen.length === 2 ? (z["zu-kalt"] > z["zu-warm"] ? "zu-kalt" : "zu-warm") : richtungen[0];
}
// Hinweis zu einer Stufe: ab 2 gleichen Abweichungen seit der letzten Änderung,
// wenn sie häufiger sind als „passte“ (2× zu kalt, 5× passte: kein Hinweis). Gibt
// es beide Richtungen gleich oft, heißt der Hinweis „uneinheitlich“. „gemischt“
// (ab 5g) zählt weder als „passte“ noch als Abweichung. null = keiner.
function kleidungHinweis(id, seit = rueckmeldungenSeitAenderung(), k = daten.einstellungen.wetter.kleidung) {
  const z = seit[id], i = k.stufen.findIndex(s => s.id === id);
  if (!z || i < 0) return null;
  const u = hinweisRichtung(z);
  if (u === undefined) return null;
  const titel = "Stufe " + stufeBereich(k, i) + ": " + seitTitel(z.seit) + " ";
  if (u === null) return { id, richtung: null, text: titel + z["zu-kalt"] + "× zu kalt und " + z["zu-warm"] + "× zu warm – uneinheitlich" };
  const fahrten = z.fahrten.filter(f => f.urteil === u);
  // Ab 5f vorneweg die Bereiche: "beide Male Hände; beide bei Gegenwind"
  const klammer = [bereicheHinweis(fahrten, u), lageTeile(fahrten).join(", ")].filter(Boolean).join("; ");
  return { id, richtung: u, text: titel + z[u] + "× " + RUECKMELDUNG_TEXT[u] + (klammer ? " (" + klammer + ")" : "") };
}
// Hinweise je Körperbereich (ab 5g, B18), nach derselben Regel wie für die ganze Stufe,
// gezählt aus den Feldern ab der letzten Änderung der Stufe (ohne Angabe zählt nicht,
// auch nicht die Rückmeldungen vor 5g ohne Bereiche): "Stufe −10 bis −5 °C: Füße 2× zu
// kalt (1× bei Gegenwind, 1× bei wenig Wind)". Bereiche in der Richtung des Hinweises
// zur ganzen Stufe stehen schon dort und entfallen hier.
function bereichHinweise(id, seit = rueckmeldungenSeitAenderung(), k = daten.einstellungen.wetter.kleidung) {
  const z = seit[id], i = k.stufen.findIndex(s => s.id === id);
  if (!z || i < 0) return [];
  const stufe = kleidungHinweis(id, seit, k), titel = "Stufe " + stufeBereich(k, i) + ": ";
  return BEREICHE.map(([b, name]) => {
    const zb = Object.assign(zaehlungLeer(), ...BEREICH_URTEILE.map(u => ({ [u]: z.fahrten.filter(f => f.bereiche[b] === u).length })));
    const u = hinweisRichtung(zb);
    if (u === undefined || (stufe && stufe.richtung && stufe.richtung === u)) return null;
    if (u === null) return { id, bereich: b, richtung: null, text: titel + name + " " + zb["zu-kalt"] + "× zu kalt und " + zb["zu-warm"] + "× zu warm – uneinheitlich" };
    const teile = lageTeile(z.fahrten.filter(f => f.bereiche[b] === u));
    return { id, bereich: b, richtung: u, text: titel + name + " " + zb[u] + "× " + RUECKMELDUNG_TEXT[u] + (teile.length ? " (" + teile.join(", ") + ")" : "") };
  }).filter(Boolean);
}
// Alle Hinweise einer Stufe: zur ganzen Stufe und je Bereich
function kleidungHinweise(id, seit = rueckmeldungenSeitAenderung(), k = daten.einstellungen.wetter.kleidung) {
  const h = kleidungHinweis(id, seit, k);
  return (h ? [h] : []).concat(bereichHinweise(id, seit, k));
}
// "Hände und Füße", "Kopf, Hände und Füße"
function bereicheUnd(liste) {
  const namen = BEREICHE.filter(([b]) => liste.includes(b)).map(([, name]) => name);
  return namen.length < 2 ? namen.join("") : namen.slice(0, -1).join(", ") + " und " + namen[namen.length - 1];
}
// Bereiche der abweichenden Fahrten (Urteil u) im Hinweis: bei allen dieselben „beide
// Male Hände“ bzw. „alle 3 Male Hände und Füße“, sonst gezählt „2× Hände, 1× Füße“.
// Gezählt werden die Bereiche mit demselben Urteil; Fahrten ohne zählen nicht; ohne jeden Bereich "".
function bereicheHinweis(fahrten, u) {
  const zahl = b => fahrten.filter(f => f.bereiche[b] === u).length;
  const genannt = BEREICH_SCHLUESSEL.filter(b => zahl(b));
  if (!genannt.length) return "";
  if (genannt.every(b => zahl(b) === fahrten.length)) return (fahrten.length === 2 ? "beide Male " : "alle " + fahrten.length + " Male ") + bereicheUnd(genannt);
  return genannt.map(b => zahl(b) + "× " + BEREICH_NAME[b]).join(", ");
}
// Übersicht je Stufe nach Bereichen (ab der letzten Änderung, ab 5g mit „passte“):
// "Füße 2× zu kalt, 1× passte · Oberkörper 1× zu warm"; "" ohne Angaben je Bereich
function bereicheUebersicht(z) {
  if (!z) return "";
  return BEREICHE.map(([b, name]) => {
    const teile = ["zu-kalt", "passte", "zu-warm"].map(u => [u, z.fahrten.filter(f => f.bereiche[b] === u).length]).filter(([, c]) => c);
    return teile.length ? name + " " + teile.map(([u, c]) => c + "× " + RUECKMELDUNG_TEXT[u]).join(", ") : "";
  }).filter(Boolean).join(" · ");
}
// Die letzten (höchstens 5) Kommentare zu einer Stufe ab ihrer letzten Änderung, neueste zuerst:
// "21.11. Hinfahrt, zu kalt: „Unterziehhandschuhe unterwegs angezogen“"
function kommentareDerStufe(z, max = 5) {
  if (!z) return [];
  return z.fahrten.filter(f => f.kommentar).sort((a, b) => b.datum.localeCompare(a.datum) || (b.art === "rueck") - (a.art === "rueck"))
    .slice(0, max).map(f => kurzDatum(f.datum) + " " + (f.art === "hin" ? "Hinfahrt" : "Rückfahrt") + ", " + RUECKMELDUNG_TEXT[f.urteil] + ": „" + f.kommentar + "“");
}
// Seite Kleidung: die Hinweise einer Stufe in einem Kasten, je Hinweis eine Zeile
function kleidungHinweisHtml(liste, i) {
  return '<div class="hinweis warn">' + liste.map(h => '<div>💡 ' + esc(h.text) + '</div>').join("") +
    '<button type="button" data-action="kleidung-stufe" data-i="' + i + '">Stufe bearbeiten</button></div>';
}
// In der Fahrt-Karte: Hinweise zur empfohlenen Stufe (nur, wenn die Rückmeldung eingeschaltet ist),
// je Hinweis eine Zeile, „Stufe bearbeiten ›“ am Ende
function fahrtHinweisHtml(kl) {
  if (!kl || !rueckmeldungAn()) return "";
  const liste = kleidungHinweise(kl.stufe.id);
  return liste.map((h, j) => '<div class="klein">💡 ' + esc(h.text) + (j === liste.length - 1
    ? ' <button type="button" class="leise" data-action="kleidung-stufe" data-i="' + kl.index + '">Stufe bearbeiten ›</button>' : "") + '</div>').join("");
}

// Unterseite „Änderungen der Kleidung“: das Protokoll, neueste zuerst
function kleidungProtokollSeite() {
  const k = daten.einstellungen.wetter.kleidung;
  if (!k.protokoll.length) return '<div class="liste"><div class="leer">Noch keine Änderungen seit 5d.</div></div>';
  const leerText = t => t ? esc(t) : "–";
  const name = p => {
    const i = k.stufen.findIndex(s => s.id === p.stufe), x = p.nachher || p.vorher;
    return i >= 0 ? "Stufe " + stufeBereich(k, i) : "frühere Stufe" + (x && x.ab !== null ? " (ab " + minus(zahlFeld(x.ab)) + " °C)" : "");
  };
  const grenze = x => x === null ? "darunter" : minus(zahlFeld(x)) + " °C";
  const bereichsTeile = (a, b) => BEREICHE.filter(([bb]) => (a[bb] || "") !== (b[bb] || "")).map(([bb, n]) => n + ": " + leerText(a[bb]) + " → " + leerText(b[bb]));
  const unterschiede = (a, b) => (a.ab !== b.ab ? ["Grenze " + grenze(a.ab) + " → " + grenze(b.ab)] : []).concat(bereichsTeile(a.bereiche, b.bereiche),
    (a.haendeBeiRegen || null) !== (b.haendeBeiRegen || null) ? ["Hände bei Regen: " + leerText(a.haendeBeiRegen) + " → " + leerText(b.haendeBeiRegen)] : []);
  const GRUNDLAGE_TEXT = { fahrt: "beim Fahren", gefuehlt: "im Stehen" };
  const zeilen = k.protokoll.slice().reverse().map(p => {
    const wann = datumText(isoAusDate(new Date(p.zeitpunkt))) + " " + uhrzeit(Date.parse(p.zeitpunkt));
    let titel, details = [];
    if (p.art === "grundlage") { titel = "Stufe wählen nach"; details = [GRUNDLAGE_TEXT[p.vorher] + " → " + GRUNDLAGE_TEXT[p.nachher]]; }
    else if (p.art === "regen") {
      const x = p.nachher || p.vorher;
      titel = "Regenzusatz ab " + zahlFeld(x.ab) + " %" + (!p.vorher ? " neu" : !p.nachher ? " entfernt" : "");
      details = p.vorher && p.nachher ? (p.vorher.ab !== p.nachher.ab ? ["Schwelle " + zahlFeld(p.vorher.ab) + " → " + zahlFeld(p.nachher.ab) + " %"] : [])
        .concat(bereichsTeile(p.vorher.bereiche, p.nachher.bereiche)) : [bereicheKurz(x.bereiche)];
    } else {
      titel = name(p) + (!p.vorher ? " neu" : !p.nachher ? " entfernt" : "");
      details = p.vorher && p.nachher ? unterschiede(p.vorher, p.nachher) : [bereicheKurz((p.nachher || p.vorher).bereiche)];
    }
    return '<div class="zeile"><div class="text" style="padding:10px 16px"><div>' + esc(titel) + '</div><div class="klein">' + esc(wann) + '</div>' +
      details.map(d => '<div class="klein umbrechen">' + esc(d) + '</div>').join("") + '</div></div>';
  });
  return '<div class="liste">' + zeilen.join("") + '</div>' +
    '<p class="klein">Neueste zuerst. Das Protokoll gehört zu deinen Daten und steht in der Sicherung.</p>';
}
