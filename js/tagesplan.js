// Rad-km · Tagesplan (N8, ab 6b): Zeiten je Vorlage, Plan je Datum, zentrale Funktion fahrtZeitenAm für die Zeiten eines Tages, verschobene Abfahrten, Auswahl „Geplant:“ mit „Andere“
"use strict";

/* ---------- Zeiten je Vorlage ---------- */

// Vorlagen, die sich planen lassen: Merkmal „Arbeitsweg“ und mehr als 0 km. Die erste
// ist „Arbeit“ (arbeitswegVorlage): Ihre Zeiten sind die Fahrzeiten der Einstellungen.
function planVorlagen(vorlagen = daten.vorlagen) { return vorlagen.filter(v => v.arbeitsweg && v.km > 0); }
function istArbeit(v, vorlagen = daten.vorlagen) { const a = arbeitswegVorlage(vorlagen); return !!a && !!v && a.id === v.id; }
function arbeitName() { const a = arbeitswegVorlage(); return a ? a.name : "Arbeit"; }
function hatEigeneZeiten(v) { return !!v.zeiten && FAHRTARTEN.some(art => v.zeiten[art]); }

// Eigene Zeit { abfahrt, dauer } im Format der Fahrzeiten aus den Einstellungen:
// Fahrzeit von der Abfahrt bis Abfahrt + Dauer
function eigeneFahrzeit(t) { return { von: t.abfahrt, bis: uhrzeitAus(minutenAus(t.abfahrt) + t.dauer), dauer: t.dauer, abfahrtAn: true, abfahrt: t.abfahrt }; }
// Fahrzeiten aus "zeiten" ({ hinfahrt, rueckfahrt }: Liste mit einem Teil oder null =
// wie Arbeit) und den Einstellungen. Passen Hin- und Rückfahrt nicht zueinander (z. B.
// nach einer Änderung der Einstellungen), gelten beide wie Arbeit, mit "grund"; die
// eigenen Zeiten bleiben gespeichert und gelten wieder, sobald sie passen.
function fahrzeitenAus(zeiten, w = daten.einstellungen.wetter) {
  const arbeit = { hinfahrt: w.hinfahrt, rueckfahrt: w.rueckfahrt };
  const eigen = art => zeiten && zeiten[art] && zeiten[art][0];
  if (!FAHRTARTEN.some(eigen)) return { fahrzeiten: arbeit, grund: null };
  const f = Object.fromEntries(FAHRTARTEN.map(art => [art, eigen(art) ? eigeneFahrzeit(eigen(art)) : w[art]]));
  const grund = minutenAus(f.hinfahrt.bis) > minutenAus(f.rueckfahrt.von)
    ? "Die Hinfahrt (bis " + f.hinfahrt.bis + ") muss vor der Rückfahrt (ab " + f.rueckfahrt.von + ") enden." : null;
  return { fahrzeiten: grund ? arbeit : f, grund };
}
function vorlageZeiten(v, w = daten.einstellungen.wetter, vorlagen = daten.vorlagen) {
  return fahrzeitenAus(istArbeit(v, vorlagen) ? null : v.zeiten, w);
}
// Eingaben „Abfahrt“ und „Dauer“ lesen: { zeit: { abfahrt, dauer } } oder { fehler }
function eigeneZeitLesen(abfahrt, dauerText) {
  const ab = String(abfahrt).slice(0, 5), text = String(dauerText).trim(), dauer = Number(text);
  if (!istUhrzeit(ab)) return { zeit: null, fehler: "Bitte die Abfahrt als Uhrzeit eingeben, z. B. 17:30." };
  if (!(/^\d+$/.test(text) && dauer >= FAHRTDAUER_MIN && dauer <= FAHRTDAUER_MAX)) {
    return { zeit: null, fehler: "Bitte die Dauer in Minuten von " + FAHRTDAUER_MIN + " bis " + FAHRTDAUER_MAX + " eingeben, z. B. 60." };
  }
  if (minutenAus(ab) + dauer > TAG_ENDE_MIN) return { zeit: null, fehler: "Die Fahrt muss vor Mitternacht enden." };
  return { zeit: { abfahrt: ab, dauer }, fehler: null };
}
// Startwerte für eigene Zeiten: wie Arbeit (übliche Abfahrt, sonst Beginn; Dauer),
// falls nötig so begrenzt, dass sie die Prüfung bestehen
function startZeiten(w = daten.einstellungen.wetter) {
  const teil = (f, fruehestens) => {
    const ab = Math.min(Math.max(minutenAus(geplanteAbfahrtVon(f)), fruehestens), TAG_ENDE_MIN - FAHRTDAUER_MIN);
    return { ab, dauer: Math.min(f.dauer, TAG_ENDE_MIN - ab) };
  };
  let hin = teil(w.hinfahrt, 0), rueck = teil(w.rueckfahrt, hin.ab + hin.dauer);
  if (hin.ab + hin.dauer > rueck.ab) { hin = { ab: 6 * 60, dauer: 60 }; rueck = { ab: 16 * 60, dauer: 60 }; }
  const liste = t => [{ abfahrt: uhrzeitAus(t.ab), dauer: t.dauer }];
  return { hinfahrt: liste(hin), rueckfahrt: liste(rueck) };
}

/* ---------- Plan eines Datums ---------- */

// Gespeicherter Plan { datum, art, vorlageId, zeiten, verschoben } oder null (= Arbeit)
function tagesplanAm(datum) { return daten.tagesplaene.find(p => p.datum === datum) || null; }
function leererPlan(datum) { return { datum, art: "arbeit", vorlageId: null, zeiten: null, verschoben: { hinfahrt: null, rueckfahrt: null } }; }
// Plan in die Daten übernehmen (ohne zu speichern). Arbeit ohne verschobene Abfahrt
// braucht keinen Plan. Andere Tage, auch vergangene, bleiben.
function tagesplanSetzen(plan) {
  const noetig = plan.art !== "arbeit" || FAHRTARTEN.some(art => plan.verschoben[art]);
  daten.tagesplaene = daten.tagesplaene.filter(p => p.datum !== plan.datum).concat(noetig ? [plan] : []).sort((a, b) => a.datum.localeCompare(b.datum));
}
// Was der Plan bedeutet: { art, vorlage, name, fahrzeiten, rueckfall, fehlt }.
// "rueckfall": Grund, warum statt des Plans die Zeiten von Arbeit gelten, sonst null;
// "fehlt": die geplante Vorlage ist gelöscht oder kein Arbeitsweg mehr (dann ist
// wieder Arbeit geplant).
function planWirksam(plan, w = daten.einstellungen.wetter) {
  const arbeit = { art: "arbeit", vorlage: arbeitswegVorlage(), name: arbeitName(), fahrzeiten: { hinfahrt: w.hinfahrt, rueckfahrt: w.rueckfahrt }, rueckfall: null, fehlt: false };
  if (!plan || plan.art === "arbeit") return arbeit;
  if (plan.art === "andere") {
    const z = fahrzeitenAus(plan.zeiten, w);
    return { art: "andere", vorlage: null, name: "Andere", fahrzeiten: z.fahrzeiten, rueckfall: z.grund, fehlt: false };
  }
  const v = daten.vorlagen.find(x => x.id === plan.vorlageId);
  if (!v || !planVorlagen().includes(v)) {
    return Object.assign(arbeit, { fehlt: true, rueckfall: !v ? "Die geplante Vorlage gibt es nicht mehr." :
      "„" + v.name + "“ " + (v.arbeitsweg ? "hat keine Kilometer mehr." : "ist kein Arbeitsweg mehr.") });
  }
  if (istArbeit(v)) return arbeit;
  const z = vorlageZeiten(v, w);
  return { art: "vorlage", vorlage: v, name: v.name, fahrzeiten: z.fahrzeiten, rueckfall: z.grund, fehlt: false };
}
// Anderer Plan als Arbeit, der zurzeit gilt (für „geplant“ in der Übersicht, die
// Kachel und die Vorauswahl im Formular), sonst null. Bei Abwesenheit, mit Eintrag
// (auch „Keine Fahrt“) und an einem Tag, der kein Fahrtag ist, ruht der Plan.
function andererPlan(datum) {
  if (!istFahrtag(datum) || eintragAm(datum) || abwesenheitAm(datum)) return null;
  const p = planWirksam(tagesplanAm(datum));
  return p.art === "arbeit" ? null : p;
}
// Die Vorlage einer eingetragenen Fahrt zur Arbeit (ein Eintrag speichert nur ihren
// Namen); null ohne Vorlage, ohne Arbeitsweg oder wenn es sie nicht mehr gibt
function eingetrageneVorlage(e) {
  return e && mitWetter(e) && e.vorlage ? planVorlagen().find(v => v.name === e.vorlage) || null : null;
}

// ZENTRALE FUNKTION für die Zeiten eines Datums (ab 6b): Alle Stellen, die wissen
// müssen, wann an einem Tag gefahren wird, nehmen nur sie. Reihenfolge:
// 1. die Vorlage des Eintrags ("eintrag": null = ohne ihn, z. B. für den Plan),
// 2. der Tagesplan ("plan"), 3. die Fahrzeiten der Einstellungen (Arbeit).
// Eine verschobene Abfahrt gilt mit der Dauer der gewählten Zeiten; passt sie nicht
// dazu (Mitternacht, Hin- vor Rückfahrt) oder gilt der Plan nicht, bleibt sie
// gespeichert, ist aber unwirksam ("unwirksam": Grund je Fahrt).
// Liefert { datum, plan (planWirksam), eingetragen (Vorlage | null), fahrzeiten,
// verschoben, unwirksam, hinfahrt, rueckfahrt (Zeitfenster), endeMin, ende (ms) }.
// Nicht hierüber laufen: „vorläufig“, „Auch heute fahren“ und die Fahrgeschwindigkeit
// (immer nach den Einstellungen).
function fahrtZeitenAm(datum, { w = daten.einstellungen.wetter, eintrag = eintragAm(datum), plan = tagesplanAm(datum) } = {}) {
  const p = planWirksam(plan, w), v = eingetrageneVorlage(eintrag);
  const fahrzeiten = v ? vorlageZeiten(v, w).fahrzeiten : p.fahrzeiten;
  const gespeichert = plan ? plan.verschoben : { hinfahrt: null, rueckfahrt: null };
  const s = p.rueckfall
    ? { verschoben: { datum, hinfahrt: null, rueckfahrt: null }, gruende: Object.fromEntries(FAHRTARTEN.map(art => [art, gespeichert[art] ? p.rueckfall : null])) }
    : verschiebungenPruefen(gespeichert, datum, fahrzeiten);
  const erg = { datum, plan: p, eingetragen: v, fahrzeiten, verschoben: s.verschoben, unwirksam: s.gruende };
  FAHRTARTEN.forEach(art => {
    const zf = fahrtZeitfenster(art, datum, fahrzeiten, s.verschoben);
    // „statt …“ nennt die ursprünglich geplante Abfahrt, auch wenn eine andere Vorlage eingetragen ist
    if (zf.verschoben && v) { const ab = geplanteAbfahrtVon(p.fahrzeiten[art]); if (ab !== zf.abfahrt) zf.geplanteAbfahrt = ab; }
    erg[art] = zf;
  });
  erg.endeMin = Math.max(erg.hinfahrt.bisMin, erg.rueckfahrt.bisMin);
  erg.ende = Math.max(erg.hinfahrt.bisMs, erg.rueckfahrt.bisMs);
  return erg;
}
// Ende der Fahrten in Minuten nach Mitternacht, wenn nicht Arbeit geplant oder eine
// Abfahrt verschoben ist; sonst null (für den Hinweis „Fahrtag ohne Eintrag“)
function geplantesEndeMin(datum) {
  const z = fahrtZeitenAm(datum);
  return z.plan.art !== "arbeit" || FAHRTARTEN.some(art => z.verschoben[art]) ? z.endeMin : null;
}

/* ---------- Verschobene Abfahrt (ein Mechanismus für heute und den nächsten Fahrtag) ---------- */

// Der Plan des Datums mit der Abfahrt "neu" ("HH:MM", null = wie geplant) für die
// Fahrt "art". Gilt der bisherige Plan nicht (Rückfall auf Arbeit), wird daraus
// ein Plan „Arbeit“, sonst wäre die neue Abfahrt gleich wieder unwirksam.
function planMitVerschiebung(datum, art, neu) {
  const alt = tagesplanAm(datum), p = !alt || (neu && planWirksam(alt).rueckfall) ? leererPlan(datum) : alt;
  return Object.assign({}, p, { verschoben: Object.assign({}, p.verschoben, { [art]: neu }) });
}
// Beim Start: die Verschiebung von heute aus 5e bis 6a (Hilfsspeicher auf dem Gerät)
// einmal in den Tagesplan übernehmen. Der Hilfsspeicher wird erst gelöscht, wenn das
// Speichern geklappt hat. Eine von einem anderen Tag und eine unlesbare werden nur
// gelöscht. Nicht, wenn die Daten nicht gelesen werden konnten (sie blieben sonst
// durch leere ersetzt) oder wenn es für heute schon einen Plan gibt.
function verschiebungUebernehmen(h = heute()) {
  let roh = null, a = null;
  if (ladeFehler) return;
  try { roh = localStorage.getItem(ABWEICHUNG_SCHLUESSEL); } catch (e) { return; }
  if (roh === null) return;
  try { a = JSON.parse(roh); } catch (e) { a = null; }
  const gueltig = istObjekt(a) && a.datum === h && FAHRTARTEN.every(k => (a[k] ?? null) === null || istUhrzeit(a[k])) && FAHRTARTEN.some(k => a[k]);
  if (gueltig && !tagesplanAm(h)) {
    tagesplanSetzen(Object.assign(leererPlan(h), { verschoben: { hinfahrt: a.hinfahrt ?? null, rueckfahrt: a.rueckfahrt ?? null } }));
    if (!speichern()) return;
  }
  try { localStorage.removeItem(ABWEICHUNG_SCHLUESSEL); } catch (e) { /* nicht verfügbar */ }
}

/* ---------- „Geplant:“ im Reiter Wetter ---------- */

// "Mo 28.12." bzw. "heute"
function planTag(datum, h = heute()) { return datum === h ? "heute" : tagKurz(datum, h); }

// Unter der Überschrift des Fahrtags: die Auswahl (nur ohne Eintrag für den Tag), bei
// „Andere“ die Felder für Abfahrt und Dauer und die Hinweise, warum ein Plan oder eine
// verschobene Abfahrt zurzeit nicht gilt (auch mit Eintrag)
function tagesplanHtml(z) {
  const hinweise = planHinweiseHtml(z);
  if (eintragAm(z.datum)) return hinweise && '<div class="plan">' + hinweise + '</div>';
  const p = z.plan, wert = p.art === "vorlage" ? p.vorlage.id : p.art;
  const option = (w, text) => '<option value="' + esc(w) + '"' + (w === wert ? " selected" : "") + '>' + esc(text) + '</option>';
  const weitere = planVorlagen().filter(v => !istArbeit(v));
  return '<div class="plan" id="tagesplan" data-datum="' + z.datum + '" data-art="' + p.art + '">' +
    '<div class="plan-zeile"><label for="plan-wahl">Geplant:</label><select id="plan-wahl" data-change="plan-wahl">' + option("arbeit", arbeitName()) +
    weitere.map(v => option(v.id, (vorlageZeiten(v).grund ? "⚠️ " : "") + v.name)).join("") + option("andere", "Andere") + '</select></div>' +
    (p.art === "andere" ? planAndereHtml(tagesplanAm(z.datum).zeiten) : "") + '<div class="plan-hinweise">' + hinweise + '</div></div>';
}
function planAndereHtml(zeiten) {
  return FAHRTARTEN.map(art => { const t = zeiten[art][0], name = FAHRT_NAME[art], id = "plan-" + art;
    const feld = (teil, titel, attribute) => '<div><label for="' + id + "-" + teil + '"><span class="unsichtbar">' + name + ': </span>' + titel + '</label>' +
      '<input id="' + id + "-" + teil + '" ' + attribute + ' data-change="plan-zeit" data-art="' + art + '" aria-describedby="' + id + '-fehler"></div>';
    return '<div class="plan-fahrt"><div class="plan-name" aria-hidden="true">' + name + '</div>' +
      feld("abfahrt", "Abfahrt", 'type="time" value="' + t.abfahrt + '"') +
      feld("dauer", "Dauer (min)", 'type="text" inputmode="numeric" autocomplete="off" value="' + t.dauer + '"') + '</div>' +
      '<div class="feldhinweis warn" id="' + id + '-fehler" aria-live="polite"></div>'; }).join("");
}
function planHinweiseHtml(z) {
  const p = z.plan, zeile = (text, wert, vorlesen) => '<div class="plan-hinweis status-orange">⚠️ ' + esc(text) +
    (wert ? ' <span class="nowrap">· <button type="button" class="link" data-action="' + (wert === "plan" ? "plan-zuruecksetzen" : "abfahrt-zuruecksetzen") + '" data-art="' + wert +
      '" data-datum="' + z.datum + '" aria-label="zurücksetzen: ' + esc(vorlesen) + '">zurücksetzen</button></span>' : "") + '</div>';
  const teile = [];
  if (p.rueckfall && !z.eingetragen) {
    teile.push(p.fehlt ? zeile(p.rueckfall + " Es gilt „" + p.name + "“.", "plan", "geplante Vorlage")
      : zeile((p.art === "andere" ? "" : "„" + p.name + "“ gilt zurzeit nicht: ") + p.rueckfall + " Es gelten die Zeiten von „" + arbeitName() + "“.", null));
  }
  FAHRTARTEN.filter(art => z.unwirksam[art]).forEach(art => teile.push(zeile("Verschobene Abfahrt der " + FAHRT_NAME[art] + " (" +
    tagesplanAm(z.datum).verschoben[art] + ") gilt nicht" + (p.rueckfall && !z.eingetragen ? "." : ": " + z.unwirksam[art]), art, "verschobene Abfahrt der " + FAHRT_NAME[art])));
  return teile.join("");
}

// Auswahl geändert. Gilt nur für dieses Datum; eine verschobene Abfahrt bezieht sich
// auf den bisherigen Plan und wird zurückgesetzt (die Meldung sagt es). „Andere“
// beginnt mit den Zeiten von Arbeit. Immer mit „Rückgängig“.
function planWaehlen(wert, datum, jetzt = Date.now()) {
  const h = isoAusDate(new Date(jetzt)), v = planVorlagen().find(x => x.id === wert);
  // Die Ansicht kann älter sein als die Daten (Mitternacht, inzwischen eingetragen)
  if (datum < h || eintragAm(datum) || !(v || wert === "arbeit" || wert === "andere")) { zeichnen(); meldung("Nicht mehr möglich – Ansicht aktualisiert"); return; }
  const alt = tagesplanAm(datum), plan = leererPlan(datum);
  if (wert === "andere") Object.assign(plan, { art: "andere", zeiten: startZeiten() });
  else if (v && !istArbeit(v)) Object.assign(plan, { art: "vorlage", vorlageId: v.id });
  const weg = alt ? FAHRTARTEN.filter(art => alt.verschoben[art]) : [];
  const name = plan.art === "andere" ? "Andere" : v ? v.name : arbeitName();
  mitRueckgaengig(() => tagesplanSetzen(plan), "Geplant für " + planTag(datum, h) + ": " + name +
    (weg.length ? ". Verschobene Abfahrt (" + weg.map(art => FAHRT_NAME[art]).join(", ") + ") zurückgesetzt" : ""));
}
// „zurücksetzen“ am Hinweis, dass die geplante Vorlage fehlt: wieder Arbeit planen
function planZuruecksetzen(datum) {
  mitRueckgaengig(() => tagesplanSetzen(leererPlan(datum)), "Geplant für " + planTag(datum) + ": " + arbeitName());
}
// Feld bei „Andere“ geändert: Ist alles gültig, wird es sofort gespeichert und nur die
// Karten werden neu gezeichnet (die Felder bleiben, siehe inhaltSetzen). Sonst steht
// der Grund am Feld und der letzte gültige Wert gilt weiter. Eine neue Abfahrt setzt
// die Verschiebung dieser Fahrt zurück.
function planZeitGeaendert(el) {
  const block = document.getElementById("tagesplan"), datum = block.dataset.datum, plan = tagesplanAm(datum);
  if (!plan || plan.art !== "andere" || eintragAm(datum)) { zeichnen(); return; }
  const fehler = {}, neu = {};
  FAHRTARTEN.forEach(art => {
    const r = eigeneZeitLesen(wert("plan-" + art + "-abfahrt"), wert("plan-" + art + "-dauer"));
    fehler[art] = r.fehler;
    neu[art] = [r.zeit || plan.zeiten[art][0]];
  });
  const konflikt = fahrzeitenAus(neu).grund;
  if (konflikt && !fehler[el.dataset.art]) fehler[el.dataset.art] = konflikt;
  FAHRTARTEN.forEach(art => {
    document.getElementById("plan-" + art + "-fehler").textContent = fehler[art] ? fehler[art] + " Bis dahin gilt " + plan.zeiten[art][0].abfahrt + ", " + plan.zeiten[art][0].dauer + " min." : "";
    ["abfahrt", "dauer"].forEach(teil => document.getElementById("plan-" + art + "-" + teil).setAttribute("aria-invalid", String(!!fehler[art])));
  });
  if (konflikt || gleicherInhalt(neu, plan.zeiten)) return;
  const weg = FAHRTARTEN.filter(art => plan.verschoben[art] && neu[art][0].abfahrt !== plan.zeiten[art][0].abfahrt);
  const verschoben = Object.assign({}, plan.verschoben, Object.fromEntries(weg.map(art => [art, null])));
  const setzen = () => tagesplanSetzen(Object.assign({}, plan, { zeiten: neu, verschoben }));
  if (weg.length) mitRueckgaengig(setzen, "Verschobene Abfahrt der " + weg.map(art => FAHRT_NAME[art]).join(" und ") + " zurückgesetzt");
  else { setzen(); if (speichern()) zeichnen(); }
}
// Sind die Felder bei „Andere“ gerade in Benutzung (Cursor bzw. Uhrzeit-Auswahl des
// iPhones offen) oder steht dort ein ungültiger Wert? Dann bleiben sie beim Neuzeichnen.
function planFelderBehalten() {
  const block = document.getElementById("tagesplan"), aktiv = document.activeElement;
  return !!block && ((!!aktiv && aktiv.tagName === "INPUT" && block.contains(aktiv)) || !!block.querySelector('[aria-invalid="true"]')) ? block : null;
}
