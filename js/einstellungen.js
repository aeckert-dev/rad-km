// Rad-km · Reiter Einstellungen: Hauptseite und Unterseiten (Fahrrad, Datensicherung, Vorlagen, Fahrtage), Fahrrad-Formular
"use strict";

/* ---------- Vorlagen (Bereich in den Einstellungen) ---------- */
function vorlagenBereich() {
  let html = '<p class="klein" style="margin-top:8px">Vorlagen sind deine Standard-Strecken. Die Kilometer gelten für den ganzen Tag. ' +
    'Änderungen an Vorlagen verändern bereits erfasste Einträge nicht; nur beim Merkmal „Arbeitsweg“ fragt die App, ob sie bisherige Einträge anpassen soll.</p>' +
    '<div class="liste">';
  if (!daten.vorlagen.length) html += '<div class="leer">Noch keine Vorlagen.</div>';
  daten.vorlagen.forEach((v, i) => {
    html += '<div class="zeile">' +
      '<button type="button" class="inhalt" data-action="vorlage-bearbeiten" data-id="' + v.id + '">' +
      '<div class="text"><div>' + esc(v.name) + '</div>' + (v.arbeitsweg ? '<div class="klein umbrechen">Arbeitsweg' + vorlageZeitenText(v) + '</div>' : "") + '</div>' +
      '<span class="zahl">' + kmText(v.km) + ' km</span></button>' +
      '<div class="pfeile">' +
      '<button type="button" class="symbol" data-action="vorlage-hoch" data-id="' + v.id + '" aria-label="Nach oben"' + (i === 0 ? " disabled" : "") + '>▲</button>' +
      '<button type="button" class="symbol" data-action="vorlage-runter" data-id="' + v.id + '" aria-label="Nach unten"' + (i === daten.vorlagen.length - 1 ? " disabled" : "") + '>▼</button>' +
      '</div></div>';
  });
  html += '</div><div class="knopfreihe"><button type="button" class="primaer" data-action="vorlage-neu">+ Neue Vorlage</button></div>';
  return html;
}
// Eigene Zeiten einer Vorlage für die Liste (ab 6b): " · Rückfahrt 17:30–18:30", mit
// ⚠️ und Grund, wenn sie zurzeit nicht passen; leer für Arbeit und „wie Arbeit“
function vorlageZeitenText(v) {
  if (istArbeit(v) || !hatEigeneZeiten(v)) return "";
  const grund = vorlageZeiten(v).grund;
  const zeit = t => { const f = eigeneFahrzeit(t); return f.von + "–" + f.bis; };
  return FAHRTARTEN.filter(art => v.zeiten[art]).map(art => " · " + FAHRT_NAME[art] + " " + v.zeiten[art].map(zeit).join(" und ")).join("") +
    (mitUnterbrechung(v.zeiten) ? (v.zwischenziel ? ' über ' + esc(v.zwischenziel.name) : " mit Unterbrechung") : "") +
    (grund ? '<div class="status-orange">⚠️ ' + esc(grund) + ' Bis dahin gilt „' + esc(arbeitName()) + '“.</div>' : "");
}
// Zeiten im Formular (ab 6b, N8): Hin- und Rückfahrt je „wie Arbeit“ oder mit eigener
// Abfahrt und Dauer, die Rückfahrt ab 6c auch „mit Unterbrechung“ (zwei Teile, dazu das
// Zwischenziel). Für „Arbeit“ (die erste Vorlage mit Arbeitsweg) steht dort nur
// der Weg zu den Fahrzeiten der Einstellungen, ohne Arbeitsweg nichts.
function vorlageZeitenFelder(f) {
  const w = daten.einstellungen.wetter, v = f.id ? daten.vorlagen.find(x => x.id === f.id) : null, grund = v && v.zeiten ? vorlageZeiten(v).grund : null;
  const felder = (art, name) => '<div class="v-zeit"><div><label for="v-' + art + '-abfahrt"><span class="unsichtbar v-name-' + art + '">' + name + ': </span>Abfahrt</label><input type="time" id="v-' + art + '-abfahrt" data-change="vorlage-zeit" value="' + esc(f.zeit[art].abfahrt) + '"></div>' +
    '<div><label for="v-' + art + '-dauer"><span class="unsichtbar v-name-' + art + '">' + name + ': </span>Dauer (min)</label><input type="text" id="v-' + art + '-dauer" inputmode="numeric" autocomplete="off" data-change="vorlage-zeit" value="' + esc(f.zeit[art].dauer) + '"></div></div>';
  const wahl = (art, liste) => '<label for="v-' + art + '-art">' + FAHRT_NAME[art] + '</label><select id="v-' + art + '-art" data-change="vorlage-zeiten">' +
    liste.map(([wert, text]) => '<option value="' + wert + '"' + (f.wahl[art] === wert ? " selected" : "") + '>' + text + '</option>').join("") + '</select>';
  const arten = art => [["arbeit", "wie Arbeit (" + w[art].von + "–" + w[art].bis + ")"], ["eigen", "eigene Zeit"]];
  return '<div id="v-zeiten"><div id="v-zeiten-arbeit"><div class="feldhinweis">Zeiten für das Wetter: die Fahrzeiten der Einstellungen (Hinfahrt ' +
    w.hinfahrt.von + '–' + w.hinfahrt.bis + ', Rückfahrt ' + w.rueckfahrt.von + '–' + w.rueckfahrt.bis + ').</div>' +
    '<button type="button" class="leise weg" data-action="vorlage-zu-fahrzeiten">Fahrzeiten in den Einstellungen ›</button></div>' +
    '<div id="v-zeiten-eigene"><h3>Zeiten für das Wetter</h3>' + (grund ? '<div class="feldhinweis warn">⚠️ ' + esc(grund) + ' Bis dahin gelten die Zeiten von „' + esc(arbeitName()) + '“.</div>' : "") +
    wahl("hinfahrt", arten("hinfahrt")) + '<div id="v-hinfahrt-eigen">' + felder("hinfahrt", FAHRT_NAME.hinfahrt) + '</div>' +
    wahl("rueckfahrt", arten("rueckfahrt").concat([["unterbrechung", "mit Unterbrechung"]])) +
    '<div id="v-rueckfahrt-eigen"><div class="v-teil" id="v-teil1">Teil 1</div>' + felder("rueckfahrt", FAHRT_NAME.rueckfahrt) + '</div>' +
    '<div id="v-unterbrechung"><div class="v-aufenthalt" id="v-aufenthalt" aria-live="polite"></div><div class="v-teil">Teil 2</div>' + felder("rueckfahrt2", FAHRT_NAME.rueckfahrt2) +
    '<div id="v-ziel"></div></div>' +
    '<div class="feldhinweis">Fahrzeit von der Abfahrt bis Abfahrt + Dauer. „wie Arbeit“ folgt späteren Änderungen der Fahrzeiten.</div></div>' +
    '<div class="feldhinweis warn" id="v-ziel-weg" aria-live="polite"></div></div>';
}
// Zwischenziel im Formular (ab 6c): Ort (über das Ortsformular) und je Wegpunkt der
// Einstellungen, ob er vor oder nach dem Termin oder gar nicht auf dem Weg liegt
function vorlageZielHtml(f = formVorlage) {
  const w = daten.einstellungen.wetter, z = f.ziel, weg = (nr, ziel) => teilRoute(nr, ziel).orte.map(x => x.ort.name).reverse().join(" → ");
  let html = '<h3 style="margin-top:16px">Zwischenziel (freiwillig)</h3><div class="liste">' +
    '<div class="zeile"><button type="button" class="inhalt" data-action="vorlage-ziel"><div class="text"><div>' + (z ? esc(z.name) : "Ort festlegen") + '</div>' +
    '<div class="klein">' + (z ? koordinatenText(z) : "Ohne Ort gilt in beiden Teilen die normale Strecke.") + '</div></div><span class="klein" style="padding-right:16px">›</span></button></div></div>';
  if (z && !zielGilt(z)) html += '<div class="feldhinweis">Das Zwischenziel gilt, sobald Wohn- und Arbeitsort festgelegt sind.</div>';
  else if (z) {
    // In der Reihenfolge der Rückfahrt
    html += (w.wegpunkte.length ? '<div class="feldhinweis">Wo liegen deine Wegpunkte auf diesem Heimweg?</div>' : "") + [...w.wegpunkte].reverse().map(p => { const lage = wegpunktLage(z, p.id);
      return '<div class="v-wegpunkt"><div class="klein" aria-hidden="true">' + esc(p.name) + '</div><div class="umschalter" role="group" aria-label="' + esc(p.name) + '">' +
        [["vor", "vor dem Termin"], ["nach", "nach dem Termin"], ["nicht", "nicht"]].map(([wert, text]) =>
          '<button type="button" data-action="vorlage-wegpunkt" data-id="' + esc(p.id) + '" data-wert="' + wert + '" aria-pressed="' + (lage === wert) + '"' + (lage === wert ? ' class="aktiv"' : "") + '>' + text + '</button>').join("") + '</div></div>'; }).join("") +
      '<div class="feldhinweis">Teil 1: ' + esc(weg(0, z)) + '<br>Teil 2: ' + esc(weg(1, z)) + '</div>';
  }
  return html + '<div class="feldhinweis">Der Ort bleibt auf diesem Gerät und in der Sicherung. Sein Wetter lädt die App bei jeder Abfrage mit, auch wenn die Vorlage gerade nicht geplant ist; ' +
    'dafür gehen die gerundeten Koordinaten an die Wetterdienste.</div>';
}
// Die Vorlagen, wie sie nach dem Speichern des Formulars wären (für „ist sie dann Arbeit?“)
function vorlagenMit(id, aend) {
  return id ? daten.vorlagen.map(v => v.id === id ? Object.assign({}, v, aend) : v) : daten.vorlagen.concat([Object.assign({ id: "neu" }, aend)]);
}
// Nach jeder Änderung im Formular: Entwurf übernehmen, passende Felder zeigen, Aufenthalt und Hinweise
function vorlageZeitenZeigen() {
  const f = vorlageLesen(), id = f.id, el = x => document.getElementById(x);
  const liste = vorlagenMit(id, { arbeitsweg: f.arbeitsweg, km: kmLesen(f.km) || 1 });
  const arbeit = istArbeit({ id: id || "neu" }, liste), geteilt = f.wahl.rueckfahrt === "unterbrechung";
  el("v-zeiten").hidden = !f.arbeitsweg && !f.ziel;
  el("v-zeiten-arbeit").hidden = !f.arbeitsweg || !arbeit;
  el("v-zeiten-eigene").hidden = !f.arbeitsweg || arbeit;
  el("v-hinfahrt-eigen").hidden = f.wahl.hinfahrt !== "eigen";
  el("v-rueckfahrt-eigen").hidden = f.wahl.rueckfahrt === "arbeit";
  el("v-teil1").hidden = el("v-unterbrechung").hidden = !geteilt;
  document.querySelectorAll(".v-name-rueckfahrt").forEach(x => { x.textContent = abfahrtName("rueckfahrt", geteilt) + ": "; });
  const t1 = eigeneZeitLesen(f.zeit.rueckfahrt.abfahrt, f.zeit.rueckfahrt.dauer).zeit, t2 = eigeneZeitLesen(f.zeit.rueckfahrt2.abfahrt, f.zeit.rueckfahrt2.dauer).zeit;
  const konflikt = t1 && t2 && teileKonflikt([t1, t2]), ende = t1 && minutenAus(t1.abfahrt) + t1.dauer, luecke = t1 && t2 ? minutenAus(t2.abfahrt) - ende : 0;
  el("v-aufenthalt").innerHTML = !t1 || !t2 ? "Aufenthalt –" : konflikt ? '<span class="status-orange">⚠️ ' + esc(konflikt) + '</span>'
    : luecke ? "Aufenthalt " + uhrzeitAus(ende) + "–" + t2.abfahrt + " (" + minutenText(luecke) + ")" : "Kein Aufenthalt";
  el("v-ziel").innerHTML = vorlageZielHtml(f);
  el("v-ziel-weg").textContent = zielEntfaellt(f, arbeit) ? "Beim Speichern wird das Zwischenziel „" + f.ziel.name + "“ entfernt, weil die Rückfahrt keine Unterbrechung hat." : "";
}
// Das Zwischenziel gehört zur Unterbrechung: Ohne sie entfällt es beim Speichern (mit
// „Rückgängig“). Bei „Arbeit“ bleibt es wie die eigenen Zeiten gespeichert.
function zielEntfaellt(f, arbeit) { return !!f.ziel && !(f.arbeitsweg && (arbeit || f.wahl.rueckfahrt === "unterbrechung")); }
// "50 Minuten", "1 Stunde 10 Minuten"
function minutenText(min) {
  const h = Math.floor(min / 60), m = min % 60;
  return [h ? h + (h === 1 ? " Stunde" : " Stunden") : "", m ? m + (m === 1 ? " Minute" : " Minuten") : ""].filter(Boolean).join(" ");
}
// Wird eine andere Vorlage mit eigenen Zeiten zu „Arbeit“ (Reihenfolge, Löschen,
// Merkmal), gelten für sie die Fahrzeiten der Einstellungen: Text dazu, sonst ""
function neueArbeitText(vorher) {
  const a = arbeitswegVorlage();
  return a && (!vorher || vorher.id !== a.id) && hatEigeneZeiten(a) ? ". Für „" + a.name + "“ gelten jetzt die Fahrzeiten der Einstellungen" : "";
}
// Formular als Unterseite (‹ Vorlagen, ab 6c; bis 6b ein Fenster). Der Entwurf bleibt
// im Arbeitsspeicher, solange das Ortsformular des Zwischenziels offen ist; gespeichert
// wird erst mit „Speichern“.
let formVorlage = null; // { id, name, km (Text), arbeitsweg, wahl: { hinfahrt, rueckfahrt }, zeit: { hinfahrt, rueckfahrt, rueckfahrt2 }, ziel }
function vorlageFormular(id) {
  const v = id ? daten.vorlagen.find(v => v.id === id) : { name: "", km: null, arbeitsweg: false };
  const zeiten = v.zeiten || zeitenWieArbeit(), start = startZeiten(), t1 = (zeiten.rueckfahrt || start.rueckfahrt)[0];
  formVorlage = { id: id || null, name: v.name, km: kmFeld(v.km), arbeitsweg: v.arbeitsweg,
    wahl: { hinfahrt: zeiten.hinfahrt ? "eigen" : "arbeit", rueckfahrt: mitUnterbrechung(zeiten) ? "unterbrechung" : zeiten.rueckfahrt ? "eigen" : "arbeit" },
    zeit: { hinfahrt: Object.assign({}, (zeiten.hinfahrt || start.hinfahrt)[0]), rueckfahrt: Object.assign({}, t1),
      rueckfahrt2: Object.assign({}, mitUnterbrechung(zeiten) ? zeiten.rueckfahrt[1] : zweiterTeil(t1) || { abfahrt: "23:00", dauer: 30 }) },
    ziel: v.zwischenziel ? JSON.parse(JSON.stringify(v.zwischenziel)) : null };
  vorlageSeiteZeigen();
}
function vorlageSeiteZeigen() { unterseiteZeigen("vorlage"); }
// Die Felder in den Entwurf übernehmen (sie bleiben so beim Wechsel ins Ortsformular)
function vorlageLesen() {
  const f = formVorlage;
  if (!document.getElementById("v-name")) return f;
  Object.assign(f, { name: wert("v-name"), km: wert("v-km"), arbeitsweg: document.getElementById("v-arbeitsweg").checked });
  FAHRTARTEN.forEach(art => { f.wahl[art] = wert("v-" + art + "-art"); });
  ABFAHRTEN.forEach(art => { f.zeit[art] = { abfahrt: wert("v-" + art + "-abfahrt"), dauer: wert("v-" + art + "-dauer") }; });
  return f;
}
function vorlageSeite() {
  const f = formVorlage;
  if (!f) return vorlagenBereich();
  return '<label for="v-name">Name</label><input type="text" id="v-name" placeholder="z. B. Arbeit hin und zurück" value="' + esc(f.name) + '">' +
    '<label for="v-km">Kilometer (Gesamt für den Tag)</label>' +
    '<input type="text" id="v-km" inputmode="decimal" placeholder="z. B. 12,5" value="' + esc(f.km) + '">' +
    '<label class="haken"><input type="checkbox" id="v-arbeitsweg" data-change="vorlage-zeiten"' + (f.arbeitsweg ? " checked" : "") + '>' +
    '<span>Arbeitsweg<br><span class="klein">Fahrten mit dieser Vorlage zählen in der Statistik als Arbeitstage mit dem Rad.</span></span></label>' +
    vorlageZeitenFelder(f) +
    '<div class="knopfreihe"><button type="button" data-action="einstellungen-seite" data-seite="vorlagen">Abbrechen</button>' +
    '<button type="button" class="primaer" data-action="vorlage-speichern" data-id="' + (f.id || "") + '">Speichern</button></div>' +
    (f.id ? '<div class="knopfreihe"><button type="button" class="gefahr voll" data-action="vorlage-loeschen" data-id="' + f.id + '">Vorlage löschen</button></div>' : "");
}
// Zwischenziel festlegen bzw. ändern: Ortsformular, danach zurück zum Entwurf
function zwischenzielFormular() { vorlageLesen(); ortFormular("zwischenziel"); }
function zwischenzielUebernehmen(ort) {
  if (!formVorlage) return;
  ortssucheAbbrechen();
  formVorlage.ziel = ort && Object.assign(ort, { wegpunkte: Object.assign({}, (formVorlage.ziel || {}).wegpunkte) });
  vorlageSeiteZeigen();
  document.getElementById("v-ziel").scrollIntoView({ block: "center" });
  meldung(ort ? "Zwischenziel übernommen, gespeichert wird es mit der Vorlage" : "Zwischenziel aus dem Formular entfernt", { dauer: 3000 });
}
function wegpunktLageSetzen(id, lage) {
  const f = vorlageLesen();
  if (!f || !f.ziel || !WEGPUNKT_LAGEN.includes(lage)) return;
  f.ziel.wegpunkte[id] = lage;
  vorlageZeitenZeigen();
  const knopf = [...document.querySelectorAll('[data-action="vorlage-wegpunkt"]')].find(b => b.dataset.id === id && b.dataset.wert === lage);
  if (knopf) knopf.focus({ preventScroll: true });
}
async function vorlageSpeichern(id) {
  const name = wert("v-name").trim();
  const km = kmLesen(wert("v-km"));
  const arbeitsweg = document.getElementById("v-arbeitsweg").checked;
  if (!name) { alert("Bitte einen Namen eingeben."); return; }
  if (km === null) { alert("Bitte die Kilometer als Zahl eingeben, z. B. 12,5."); return; }
  // Zeiten (ab 6b): ohne Arbeitsweg keine; für „Arbeit“ bleiben früher eingegebene
  // eigene Zeiten gespeichert (sie gelten wieder, wenn eine andere Vorlage „Arbeit“ wird)
  let zeiten = zeitenWieArbeit();
  const f = vorlageLesen(), arbeit = arbeitsweg && istArbeit({ id: id || "neu" }, vorlagenMit(id, { arbeitsweg, km }));
  const zielWeg = zielEntfaellt(f, arbeit), geteilt = f.wahl.rueckfahrt === "unterbrechung";
  let zwischenziel = zielWeg ? null : f.ziel;
  if (arbeit) {
    if (id) ({ zeiten, zwischenziel } = daten.vorlagen.find(v => v.id === id));
  } else if (arbeitsweg) {
    for (const art of ABFAHRTEN) {
      if (art === "rueckfahrt2" ? !geteilt : f.wahl[art] === "arbeit") continue;
      const r = eigeneZeitLesen(f.zeit[art].abfahrt, f.zeit[art].dauer);
      if (r.fehler) { alert(abfahrtName(art, geteilt) + ": " + r.fehler); return; }
      if (art === "rueckfahrt2") zeiten.rueckfahrt.push(r.zeit); else zeiten[art] = [r.zeit];
    }
    // Zuordnung nur für die Wegpunkte, die es gibt (Kennungen gelöschter entfallen)
    if (zwischenziel) zwischenziel = Object.assign({}, zwischenziel, { wegpunkte: Object.fromEntries(daten.einstellungen.wetter.wegpunkte.map(p => [p.id, wegpunktLage(zwischenziel, p.id)])) });
    const grund = (geteilt ? teileKonflikt(zeiten.rueckfahrt) : null) || fahrzeitenAus(zeiten).grund;
    if (grund) { alert(grund); return; }
  }
  // Merkmal "Arbeitsweg" geändert: Auch bisherige Einträge mit dieser Vorlage
  // (gleicher Name wie bisher) anpassen? Ohne Zustimmung bleiben sie unverändert.
  const alt = id ? daten.vorlagen.find(v => v.id === id) : null;
  const bisherName = alt ? alt.name : name;
  const betroffen = (alt ? alt.arbeitsweg !== arbeitsweg : arbeitsweg)
    ? daten.eintraege.filter(e => e.vorlage === bisherName && e.arbeitsweg !== arbeitsweg) : [];
  let auchBisherige = false;
  if (betroffen.length) {
    const n = betroffen.length;
    auchBisherige = await frage((n === 1 ? "Den bisherigen Eintrag" : "Die " + n + " bisherigen Einträge") + " mit der Vorlage „" + esc(bisherName) + "“ " +
      (arbeitsweg ? "ebenfalls als Arbeitsweg zählen?" : "ebenfalls nicht mehr als Arbeitsweg zählen?"),
      n === 1 ? "Ja" : "Ja, alle " + n, "Nein, nur neue Einträge");
  }
  const vorherArbeit = arbeitswegVorlage(), zielName = zielWeg ? f.ziel.name : "";
  const aendern = () => {
    const felder = { name, km, arbeitsweg, zeiten, zwischenziel: zwischenziel || null }, v = id ? daten.vorlagen.find(x => x.id === id) : null;
    if (v) Object.assign(v, felder); else daten.vorlagen.push(Object.assign({ id: neueId() }, felder));
    if (auchBisherige) betroffen.forEach(e => { e.arbeitsweg = arbeitsweg; });
  };
  const text = () => (auchBisherige ? "Vorlage gespeichert, " + (betroffen.length === 1 ? "1 Eintrag" : betroffen.length + " Einträge") + " angepasst" : "Vorlage gespeichert") +
    (zielWeg ? ". Das Zwischenziel „" + zielName + "“ wurde entfernt" : "") + neueArbeitText(vorherArbeit);
  // Entfällt dabei ein Zwischenziel, lässt sich das Speichern zurücknehmen (ab 6c)
  if (zielWeg) mitRueckgaengig(aendern, text, vorlageFertig);
  else {
    aendern();
    if (!speichern()) return;
    vorlageFertig();
    meldung(text(), neueArbeitText(vorherArbeit) ? { dauer: 6000 } : {});
  }
  wetterBeiBedarf();
}
// Nach dem Speichern oder Löschen zurück zur Liste
function vorlageFertig() { formVorlage = null; unterseiteZeigen("vorlagen"); }
async function vorlageLoeschen(id) {
  const v = daten.vorlagen.find(v => v.id === id);
  if (!await frage("Vorlage „" + esc(v.name) + "“ wirklich löschen? Bereits erfasste Einträge bleiben unverändert.", "Löschen", "Abbrechen", true)) return;
  const vorherArbeit = arbeitswegVorlage();
  mitRueckgaengig(() => { daten.vorlagen = daten.vorlagen.filter(x => x.id !== id); }, () => "Vorlage gelöscht" + neueArbeitText(vorherArbeit), vorlageFertig);
}
function vorlageVerschieben(id, richtung) {
  const i = daten.vorlagen.findIndex(v => v.id === id);
  const j = i + richtung;
  if (j < 0 || j >= daten.vorlagen.length) return;
  const vorherArbeit = arbeitswegVorlage();
  [daten.vorlagen[i], daten.vorlagen[j]] = [daten.vorlagen[j], daten.vorlagen[i]];
  if (!speichern()) return;
  zeichnen();
  const neueArbeit = neueArbeitText(vorherArbeit);
  if (neueArbeit) meldung("Reihenfolge geändert" + neueArbeit, { dauer: 6000 });
}

/* ---------- Einstellungen ---------- */
// Hauptseite mit Abschnitten; jede Zeile mit „›“ öffnet eine Unterseite im
// Reiter (zurück mit „‹ Einstellungen“ oder erneutem Antippen des Reiters)
// oder ein Fenster. Welche Unterseite offen ist, merkt sich die App nur im
// Arbeitsspeicher (einstellungenSeite, bei Stufe und Regenzusatz dazu deren
// Nummer in einstellungenWert). "zurueck": übergeordnete Unterseite;
// (oder eine Funktion, die sie nennt); "nachher": läuft nach dem Zeichnen;
// "formular": Seite mit Eingaben, die nicht von selbst neu gezeichnet wird.
const EINSTELLUNGEN_SEITEN = {
  fahrrad: { titel: "Fahrrad", bild: () => fahrradSeite() },
  sicherung: { titel: "Datensicherung", bild: () => sicherungSeite() },
  vorlagen: { titel: "Vorlagen", bild: () => vorlagenBereich() },
  vorlage: { titel: () => formVorlage && formVorlage.id ? "Vorlage bearbeiten" : "Neue Vorlage", bild: () => vorlageSeite(), nachher: () => { if (formVorlage) vorlageZeitenZeigen(); }, zurueck: "vorlagen", formular: true },
  fahrtage: { titel: "Fahrtage", bild: () => fahrtageSeite() },
  orte: { titel: "Orte und Strecke", bild: () => wetterOrteSeite() },
  ort: { titel: v => ortTitel(v), bild: v => ortSeite(v), zurueck: v => v && v.rolle === "zwischenziel" ? "vorlage" : "orte", formular: true },
  kleidung: { titel: "Kleidung", bild: () => kleidungSeite() },
  "kleidung-stufe": { titel: i => kleidungStufeTitel(i), bild: i => kleidungStufeSeite(i), zurueck: "kleidung", formular: true },
  "kleidung-regen": { titel: i => kleidungRegenTitel(i), bild: i => kleidungRegenSeite(i), zurueck: "kleidung", formular: true },
  "kleidung-protokoll": { titel: "Änderungen der Kleidung", bild: () => kleidungProtokollSeite(), zurueck: "kleidung" },
  ampel: { titel: "Ampel-Grenzen", bild: () => ampelSeite(), formular: true },
  wartungsarten: { titel: "Wartungsarten", bild: () => wartungsartenBereich() }
};

// Zeile, die eine Unterseite öffnet
function seitenZeile(seite, titel, text) {
  return '<div class="zeile"><button type="button" class="inhalt" data-action="einstellungen-seite" data-seite="' + seite + '"><div class="text"><div>' + titel + '</div>' +
    (text ? '<div class="klein">' + esc(text) + '</div>' : "") + '</div><span class="klein" style="padding-right:16px">›</span></button></div>';
}

function bildEinstellungen() {
  const seite = einstellungenSeite && EINSTELLUNGEN_SEITEN[einstellungenSeite];
  if (seite) {
    const ueber = typeof seite.zurueck === "function" ? seite.zurueck(einstellungenWert) : seite.zurueck, t = ueber && EINSTELLUNGEN_SEITEN[ueber].titel;
    const zurueck = !ueber ? "Einstellungen" : typeof t === "function" ? t() : t;
    return '<button type="button" class="leise zurueck" data-action="einstellungen-seite" data-seite="' + (ueber || "") + '">‹ ' + zurueck + '</button>' +
      seite.bild(einstellungenWert);
  }
  const f = daten.fahrrad, es = daten.einstellungen;
  let html = '<h2 style="margin-top:8px">Fahrrad</h2>';
  html += f ? '<div class="liste">' + seitenZeile("fahrrad", esc(f.name), "seit " + datumText(f.startdatum) + " · Start-Kilometerstand " + kmText(f.startKm) + " km") + '</div>'
    : '<div class="karte"><p style="margin-top:0">Noch kein Fahrrad angelegt.</p>' +
      '<button type="button" class="primaer voll" data-action="fahrrad-aendern">Fahrrad anlegen</button></div>';

  // Datensicherung weit oben: Die Daten liegen nur auf diesem Gerät
  html += '<h2>Datensicherung</h2>' + sicherungsZeile(heute()) +
    '<div class="liste">' + seitenZeile("sicherung", "Sicherung prüfen, Daten importieren") + '</div>';

  html += '<h2>Fahrten</h2><div class="liste">' +
    seitenZeile("vorlagen", "Vorlagen", daten.vorlagen.length ? daten.vorlagen.map(v => v.name).join(", ") : "noch keine") +
    seitenZeile("fahrtage", "Fahrtage und Hinweis", (es.fahrtage.length ? es.fahrtage.map(t => WOCHENTAGE[t % 7]).join(", ") : "keine Fahrtage") +
      " · " + (es.hinweisHeuteAn ? "Hinweis am selben Tag ab " + es.hinweisHeuteAb : "Hinweis ab dem nächsten Tag")) + '</div>' +
    '<button type="button" class="leise weg" data-action="zu-fahrten" data-wert="statistik">Jahresziele (Fahrten → Statistik) ›</button>';

  html += wetterEinstellungen();

  const auftraege = daten.wartungsarten.filter(a => a.typ === "auftrag").length, aufgaben = daten.wartungsarten.length - auftraege;
  html += '<h2>Wartung</h2><div class="liste">' +
    seitenZeile("wartungsarten", "Wartungsarten", auftraege + (auftraege === 1 ? " Auftrag" : " Aufträge") + ", " + aufgaben + (aufgaben === 1 ? " Aufgabe" : " Aufgaben")) + '</div>';

  html += bedienungBereich();

  html += '<h2>Über Rad-km</h2><div class="karte">' +
    detailListe([["App-Version", APP_VERSION], ["Datenversion", String(DATEN_VERSION)]]) + '</div>';
  return html;
}

// Abschnitt „Bedienung“ (ab 6a, W17): wie lange eine Meldung mit „Rückgängig“ stehen bleibt
function bedienungBereich() {
  const s = daten.einstellungen.rueckgaengigSekunden;
  return '<h2>Bedienung</h2><div class="karte"><div>Meldung mit „Rückgängig“ zeigen</div>' +
    '<div class="umschalter dauer-umschalter" role="group" aria-label="Meldung mit „Rückgängig“ zeigen">' + RUECKGAENGIG_STUFEN.map(n =>
      '<button type="button" data-action="rueckgaengig-dauer" data-sekunden="' + n + '" aria-label="' + n + ' Sekunden" aria-pressed="' + (n === s) + '"' + (n === s ? ' class="aktiv"' : "") + '>' + n + ' s</button>').join("") +
    '</div><div class="feldhinweis">So lange kannst du z. B. ein Löschen zurücknehmen. Gilt ab der nächsten Meldung.</div></div>';
}
// Stufe angetippt: sofort speichern
function rueckgaengigDauerSetzen(sekunden) {
  if (!RUECKGAENGIG_STUFEN.includes(sekunden) || sekunden === daten.einstellungen.rueckgaengigSekunden) return;
  daten.einstellungen.rueckgaengigSekunden = sekunden;
  if (speichern()) { zeichnen(); meldung("„Rückgängig“ bleibt " + sekunden + " Sekunden"); }
}

// Einstellungen → Fahrrad
function fahrradSeite() {
  const f = daten.fahrrad;
  if (!f) return '<div class="karte"><p style="margin-top:0">Noch kein Fahrrad angelegt.</p>' +
    '<button type="button" class="primaer voll" data-action="fahrrad-aendern">Fahrrad anlegen</button></div>';
  return '<div class="karte">' + detailListe([
    ["Name", esc(f.name)],
    ["Rahmennummer", esc(f.rahmennummer)],
    ["Beschreibung", f.beschreibung ? '<span class="umbrueche">' + esc(f.beschreibung) + '</span>' : ""],
    ["Startdatum", datumText(f.startdatum)],
    ["Start-Kilometerstand", kmText(f.startKm) + " km"]
  ]) +
    '<div class="feldhinweis">Der Start-Kilometerstand gilt zu Beginn des Startdatums. Einträge ab diesem Tag (einschließlich) werden dazugezählt.</div>' +
    '<div class="knopfreihe"><button type="button" class="primaer" data-action="fahrrad-aendern">Ändern</button></div></div>';
}

// Einstellungen → Datensicherung: sichern, prüfen, importieren
function sicherungSeite() {
  const le = letzterExport();
  return '<div class="karte">' +
    '<p style="margin-top:0">Deine Daten liegen nur auf diesem Gerät im Speicher des Browsers. Sichere sie regelmäßig als Datei, z. B. in „Dateien“ oder iCloud. ' +
    'Vor dem Teilen prüft die App die Datei.</p>' +
    '<p class="klein">Letzte Sicherung: ' + (le ? datumText(le) : "noch nie") + '</p>' +
    '<button type="button" class="primaer voll" data-action="sichern">Jetzt sichern</button>' +
    sicherungsErgebnisHtml() +
    '<div style="height:10px"></div>' +
    '<button type="button" class="voll" data-action="sicherung-pruefen">Sicherung prüfen …</button>' +
    '<p class="klein">Liest eine gespeicherte Sicherung und vergleicht sie mit dem aktuellen Stand. Dabei wird nichts verändert.</p>' +
    '<button type="button" class="voll" data-action="import">Daten importieren …</button>' +
    '<p class="klein">Beim Import werden alle vorhandenen Daten ersetzt. Vorher wird nachgefragt.</p></div>';
}

// Einstellungen → Fahrtage (1 = Montag … 7 = Sonntag) und Hinweis am selben Tag
function fahrtageSeite() {
  const es = daten.einstellungen;
  return '<div class="karte" style="margin-top:8px"><div class="fahrtage">' +
    [1, 2, 3, 4, 5, 6, 7].map(t => '<label class="fahrtag"><input type="checkbox" value="' + t + '" data-change="fahrtag"' +
      (es.fahrtage.includes(t) ? " checked" : "") + '><span>' + WOCHENTAGE[t % 7] + '</span></label>').join("") +
    '</div><div class="feldhinweis">Deine üblichen Fahrtage. Die Übersicht weist auf Fahrtage der letzten 14 Tage ohne Eintrag hin, ' +
    'die Statistik zählt damit die längste Serie, und der Reiter Wetter zeigt dafür Hin- und Rückfahrt. Einen einzelnen weiteren Tag fügst du im Reiter Wetter hinzu.</div>' +
    // Schalter und Uhrzeit (das Uhrzeitfeld lässt sich auf dem iPhone nicht leeren)
    '<label class="haken"><input type="checkbox" id="e-hinweis-an" data-change="hinweis-heute-an"' + (es.hinweisHeuteAn ? " checked" : "") + '>' +
    '<span>Hinweis schon am selben Tag</span></label>' +
    '<label for="e-hinweis-ab">ab Uhrzeit</label>' +
    '<input type="time" id="e-hinweis-ab" value="' + es.hinweisHeuteAb + '" data-change="hinweis-heute-ab"' + (es.hinweisHeuteAn ? "" : " disabled") + '>' +
    '<div class="feldhinweis">An: Fehlt an einem Fahrtag der Eintrag, weist die Übersicht ab dieser Uhrzeit schon am selben Tag darauf hin. Aus: erst ab dem nächsten Tag.</div></div>';
}

// Schalter "Hinweis schon am selben Tag": sofort speichern; die Uhrzeit ist nur bei "an" bedienbar
function hinweisHeuteAnGeaendert(an) {
  const es = daten.einstellungen;
  es.hinweisHeuteAn = an;
  const feld = document.getElementById("e-hinweis-ab");
  if (feld) feld.disabled = !an;
  if (speichern()) meldung(an ? "Hinweis schon am selben Tag ab " + es.hinweisHeuteAb + " Uhr" : "Hinweis erst ab dem nächsten Tag");
}
// Uhrzeit für den Hinweis am selben Tag geändert: sofort speichern. Ein leeres
// Feld (z. B. "Zurücksetzen" auf dem iPhone) ändert nichts, die Uhrzeit bleibt.
function hinweisHeuteAbGeaendert(wertText) {
  const es = daten.einstellungen, t = String(wertText || "").slice(0, 5);
  const feld = document.getElementById("e-hinweis-ab");
  if (!istUhrzeit(t)) { if (feld) feld.value = es.hinweisHeuteAb; return; }
  es.hinweisHeuteAb = t;
  if (speichern()) meldung("Hinweis für heute ab " + t + " Uhr");
}

// Fahrtage geändert: sofort speichern (aufsteigend sortiert)
function fahrtageGeaendert() {
  daten.einstellungen.fahrtage = [...document.querySelectorAll('input[data-change="fahrtag"]:checked')].map(el => Number(el.value)).sort((a, b) => a - b);
  if (speichern()) meldung("Fahrtage gespeichert");
}

function fahrradFormular() {
  const f = daten.fahrrad || { name: "", startdatum: heute(), startKm: null, rahmennummer: "", beschreibung: "" };
  fensterOeffnen(
    '<h2>' + (daten.fahrrad ? "Fahrrad bearbeiten" : "Fahrrad anlegen") + '</h2>' +
    '<label for="r-name">Name</label><input type="text" id="r-name" placeholder="z. B. Mein Stadtrad" value="' + esc(f.name) + '">' +
    '<label for="r-rahmen">Rahmennummer (optional)</label><input type="text" id="r-rahmen" autocomplete="off" value="' + esc(f.rahmennummer) + '">' +
    '<label for="r-beschreibung">Beschreibung (optional)</label>' +
    '<textarea id="r-beschreibung" placeholder="z. B. Farbe, Modell, Ausstattung">' + esc(f.beschreibung) + '</textarea>' +
    '<label for="r-datum">Startdatum</label><input type="date" id="r-datum" value="' + f.startdatum + '">' +
    '<label for="r-km">Start-Kilometerstand</label>' +
    '<input type="text" id="r-km" inputmode="decimal" placeholder="z. B. 1234,5" value="' + kmFeld(f.startKm) + '">' +
    '<div class="feldhinweis">Der Start-Kilometerstand gilt zu Beginn des Startdatums. Einträge ab diesem Tag (einschließlich) werden dazugezählt.</div>' +
    '<div class="knopfreihe"><button type="button" data-action="fenster-zu">Abbrechen</button>' +
    '<button type="button" class="primaer" data-action="fahrrad-speichern">Speichern</button></div>'
  );
}
function fahrradSpeichern() {
  const name = wert("r-name").trim();
  const startdatum = wert("r-datum");
  const startKm = kmLesen(wert("r-km"));
  if (!name) { alert("Bitte einen Namen für das Fahrrad eingeben."); return; }
  if (!istGueltigesDatum(startdatum)) { alert("Bitte ein gültiges Startdatum wählen."); return; }
  if (startKm === null) { alert("Bitte den Start-Kilometerstand als Zahl eingeben, z. B. 1234,5."); return; }
  daten.fahrrad = { name, startdatum, startKm, rahmennummer: wert("r-rahmen").trim(), beschreibung: wert("r-beschreibung").trim() };
  if (speichern()) { fensterSchliessen(); zeichnen(); meldung("Fahrrad gespeichert"); }
}
