/* Kernwissen Anästhesie: Logik. Fachinhalte stehen in inhalte.js. */
(function () {
  "use strict";

  var I = window.INHALTE;
  var SCHLUESSEL = "kernwissen-anaesthesie-v1";
  var INTERVALL = [1, 3, 7, 14, 30]; // Tage bis zur nächsten Wiederholung, Fach 1 bis 5
  var PRUEF = {
    text: { kurz: "Am Originaltext geprüft", lang: "Kernzahlen am Originaltext der Quelle geprüft." },
    abstract: { kurz: "Am Abstract geprüft", lang: "Aussagen am Abstract oder an einer Zusammenfassung geprüft." },
    offen: { kurz: "Prüfung offen", lang: "Lehrwissen. Zahlen noch nicht am Original geprüft." }
  };
  var KURZNAMEN = ["Vorher", "Einleitung", "Medikamente", "Kreislauf, Lunge", "Regional", "Ausleitung"];

  var ansicht = document.getElementById("ansicht");
  var wurzel = document.documentElement;
  var hot = window.claude && window.claude.hot;

  var alle = I.karten.concat(I.krisen);
  var nachId = {};
  alle.forEach(function (k) { nachId[k.id] = k; });
  var modulNachId = {};
  I.module.forEach(function (m) { modulNachId[m.id] = m; });

  var zustand = { route: "", gruppe: "alle", suche: "", training: null, antworten: {}, resetBereit: false };
  var stand = lade();

  /* ---------- Speicher ---------- */
  function lade() {
    try {
      var roh = localStorage.getItem(SCHLUESSEL);
      if (roh) {
        var d = JSON.parse(roh);
        if (d && typeof d === "object") return { k: d.k && typeof d.k === "object" ? d.k : {}, th: d.th || "" };
      }
    } catch (e) { /* Speicher fehlt oder ist gesperrt */ }
    return { k: {}, th: "" };
  }
  function speichere() {
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify(stand)); } catch (e) { /* ohne Speicher weiter */ }
  }

  /* ---------- Hilfen ---------- */
  function h(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function datum(d) {
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function heute() { return datum(new Date()); }
  function inTagen(n) { var d = new Date(); d.setDate(d.getDate() + n); return datum(d); }
  function datumLesbar(iso) { var t = iso.split("-"); return t[2] + "." + t[1] + "." + t[0]; }
  function mische(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = b[i]; b[i] = b[j]; b[j] = x; }
    return b;
  }
  function mitPunkt(t) { return /\.$/.test(t) ? t : t + "."; }
  function routeVon(k) { return (k.modul ? "karte-" : "krise-") + k.id; }
  function eintrag(id) { return stand.k[id] || null; }
  function istFaellig(id) { var e = eintrag(id); return !!e && e.f <= heute(); }
  function faelligeIds() { return alle.filter(function (k) { return istFaellig(k.id); }).map(function (k) { return k.id; }); }
  function kartenVon(modulId) { return I.karten.filter(function (k) { return k.modul === modulId; }); }
  function moduleVon(teilId) { return I.module.filter(function (m) { return m.teil === teilId; }); }
  function kartenVonTeil(teilId) { return I.karten.filter(function (k) { return modulNachId[k.modul].teil === teilId; }); }
  function modulName(m) { return (m.teil === "grund" ? "Etappe " : "Modul ") + m.nr; }
  function naechsteNeue() { for (var i = 0; i < I.karten.length; i++) { if (!eintrag(I.karten[i].id)) return I.karten[i]; } return null; }

  function bewerte(id, richtig) {
    var e = eintrag(id) || { b: 0, n: 0 };
    e.b = richtig ? Math.min(5, e.b + 1) : 1;
    e.n = (e.n || 0) + 1;
    e.f = inTagen(INTERVALL[e.b - 1]);
    stand.k[id] = e;
    speichere();
  }

  function statusChip(id) {
    var e = eintrag(id);
    if (!e) return '<span class="chip">Neu</span>';
    if (e.f <= heute()) return '<span class="chip faellig">Fällig</span>';
    return '<span class="chip fest">Fach ' + e.b + "</span>";
  }

  /* ---------- Bausteine ---------- */
  function quellenKurz(ids) {
    return '<ul class="quellen-kurz">' + ids.map(function (id) {
      var q = I.quellen[id];
      return '<li><a href="' + h(q.url) + '">' + h(mitPunkt(q.autor)) + " " + h(q.titel) + "</a>. " + h(q.ort) + ".</li>";
    }).join("") + "</ul>";
  }
  function pruefZeile(k) {
    var p = PRUEF[k.pruef] || PRUEF.offen;
    return '<p class="pruef"><span class="chip p-' + h(k.pruef) + '">' + h(p.kurz) + "</span><span>" +
      h(k.pruefnote || p.lang) + "</span></p>";
  }
  function zahlenListe(z) {
    return '<ul class="zahlen">' + z.map(function (x) {
      return "<li><b>" + h(x.w) + "</b><span>" + h(x.t) + "</span></li>";
    }).join("") + "</ul>";
  }
  function liste(klasse, punkte) {
    var tag = klasse === "schritte" ? "ol" : "ul";
    return "<" + tag + ' class="' + klasse + '">' + punkte.map(function (p) { return "<li><span>" + h(p) + "</span></li>"; }).join("") + "</" + tag + ">";
  }

  function frageHtml(k, imTraining) {
    var a = zustand.antworten[k.id];
    if (!a) { a = zustand.antworten[k.id] = { reihe: mische([0, 1, 2, 3].slice(0, k.frage.opt.length)), wahl: null }; }
    var beantwortet = a.wahl !== null;
    var richtig = beantwortet && a.wahl === k.frage.korrekt;
    var out = '<section class="frage" id="frage-' + h(k.id) + '" aria-label="Frage">';
    out += '<p class="ueber">' + (imTraining ? h(k.modul ? modulNachId[k.modul].titel : "Krisenkarte") + ": " + h(k.titel) : "Prüf dich") + "</p>";
    out += '<p class="frage-text">' + h(k.frage.q) + "</p>";
    out += '<ol class="optionen">';
    a.reihe.forEach(function (idx, pos) {
      var kl = "option", urteil = "";
      if (beantwortet) {
        if (idx === k.frage.korrekt) { kl += " richtig"; urteil = '<span class="urteil">Richtig</span>'; }
        else if (idx === a.wahl) { kl += " falsch"; urteil = '<span class="urteil">Deine Wahl</span>'; }
      }
      out += '<li><button type="button" class="' + kl + '" data-akt="antwort" data-id="' + h(k.id) + '" data-i="' + idx + '"' +
        (beantwortet ? " disabled" : "") + '><span class="bst">' + "ABCD".charAt(pos) + "</span><span>" + h(k.frage.opt[idx]) + urteil + "</span></button></li>";
    });
    out += "</ol>";
    if (beantwortet) {
      var e = eintrag(k.id);
      out += '<div class="rueck" tabindex="-1" id="rueck-' + h(k.id) + '">';
      out += '<b class="' + (richtig ? "ja" : "nein") + '">' + (richtig ? "Richtig" : "Noch nicht") + "</b>";
      out += "<p>" + h(k.frage.erkl) + "</p>";
      if (e) out += '<p class="klein">Fach ' + e.b + " von 5. Nächste Wiederholung am " + datumLesbar(e.f) + ".</p>";
      if (imTraining) {
        var t = zustand.training;
        var letzte = t && t.pos >= t.ids.length - 1;
        out += '<div class="aktionen"><button type="button" class="knopf" data-akt="weiter">' + (letzte ? "Auswertung zeigen" : "Nächste Frage") + "</button>" +
          '<a class="knopf still" href="#' + routeVon(k) + '">Karte öffnen</a></div>';
      }
      out += "</div>";
    }
    out += "</section>";
    return out;
  }

  /* ---------- Ansicht: Start ---------- */
  function ansichtStart() {
    var neu = naechsteNeue();
    var faellig = faelligeIds().length;
    var gelernt = I.karten.filter(function (k) { return eintrag(k.id); }).length;
    var pz = { text: 0, abstract: 0, offen: 0 };
    alle.forEach(function (k) { pz[k.pruef] = (pz[k.pruef] || 0) + 1; });

    var out = '<section class="stapel" style="gap:1.5rem">';
    out += '<div class="auftakt"><div class="stapel">' +
      '<p class="ueber">Lernsystem. Stand der Quellen: ' + datumLesbar(I.stand) + "</p>" +
      '<h1 class="titel" tabindex="-1">Eine Narkose in 30&nbsp;Karten</h1></div>' +
      '<div class="stapel"><p class="lead">Du lernst entlang des Patientenwegs, von der Prämedikation bis zum Aufwachraum. Jede Karte: ein Kernsatz, die Schritte am Arbeitsplatz, Merkzahlen, eine Stolperfalle, die Quelle. Danach warten zwei Vertiefungen: Pharmakologie und spezielle Anästhesie.</p>' +
      '<div class="aktionen">';
    if (neu) {
      out += '<a class="knopf" href="#' + routeVon(neu) + '">' + (gelernt ? "Nächste Karte" : "Erste Karte") + ": " + h(neu.titel) + "</a>";
    } else {
      out += '<a class="knopf" href="#training">Alle ' + I.karten.length + ' Karten bearbeitet. Zum Training</a>';
    }
    if (faellig) out += '<a class="knopf zweit" href="#training"><span class="z">' + faellig + "</span> " + (faellig === 1 ? "Wiederholung fällig" : "Wiederholungen fällig") + "</a>";
    out += "</div></div></div>";

    out += '<figure class="streifen"><div id="streifen" role="img" aria-label="Beispielverlauf einer Narkose als Protokoll: Blutdruck, Puls und CO2-Kurve über die sechs Etappen. Der Blutdruck fällt nach der Einleitung und steigt bei der Ausleitung."></div>' +
      "<figcaption>" +
      '<span class="leg"><svg viewBox="0 0 22 12" aria-hidden="true"><path class="s-bd" d="M2 2 L6 6 L10 2 M12 10 L16 6 L20 10"/></svg>Blutdruck in mmHg</span>' +
      '<span class="leg"><svg viewBox="0 0 22 12" aria-hidden="true"><circle class="s-hf" cx="11" cy="6" r="3"/></svg>Puls pro Minute</span>' +
      '<span class="leg"><svg viewBox="0 0 22 12" aria-hidden="true"><path class="s-co2" d="M1 10 L3 3 L11 2 L13 10 L21 10"/></svg>CO2-Kurve</span>' +
      "<span>Beispielverlauf, keine Patientendaten. Der Druckabfall nach der Einleitung ist Thema der Karte «Blutdruck führen».</span>" +
      "</figcaption></figure>";
    out += "</section>";

    var rhythmus = '<section class="stapel"><h2 class="abschnitt-titel">Der Rhythmus</h2>' +
      '<ul class="zahlenreihe"><li><b>5</b><span>Karten pro Woche</span></li><li><b>10</b><span>Minuten pro Tag</span></li><li><b>6</b><span>Wochen bis zur letzten Karte</span></li></ul>' +
      '<p class="mass">Eine Karte lesen dauert drei Minuten. Die Frage am Ende legt die Karte in ein Fach. Richtig beantwortete Karten kommen nach 1, 3, 7, 14 und 30 Tagen wieder. Eine falsche Antwort legt die Karte zurück in Fach 1. Die Vertiefungen laufen im selben Takt: 2 Wochen Pharmakologie, 4 Wochen spezielle Anästhesie.</p></section>';
    I.teile.forEach(function (t) {
      var grund = t.id === "grund";
      out += '<section class="stapel" id="start-' + t.id + '"><div class="stapel-eng"><h2 class="abschnitt-titel">' + (grund ? "Sechs Etappen" : h(t.titel)) + "</h2>" +
        (grund ? "" : '<p class="mass">' + h(t.text) + " " + kartenVonTeil(t.id).length + " Karten.</p>") + '</div><ol class="weg">';
      moduleVon(t.id).forEach(function (m) {
        var ks = kartenVon(m.id);
        var n = ks.filter(function (k) { return eintrag(k.id); }).length;
        out += '<li><a class="etappe" href="#modul-' + m.id + '"><span class="etappe-nr" aria-hidden="true">' + h(m.nr) + "</span>" +
          '<span class="etappe-titel">' + h(m.titel) + "</span>" +
          '<span class="etappe-ziel">' + h(m.ziel) + "</span>" +
          '<span class="stand"><span class="kaestchen" aria-hidden="true">' + ks.map(function (k, i) { return '<i class="' + (i < n ? "voll" : "") + '"></i>'; }).join("") + "</span>" +
          n + " von " + ks.length + " Karten" + (grund ? ", Woche " + h(m.nr) : "") + "</span></a></li>";
      });
      out += "</ol></section>";
      if (grund) out += rhythmus;
    });


    out += '<aside class="hinweis"><strong>Fachliche Freigabe ausstehend</strong>' +
      "<p>Diese Fassung ist ein Entwurf zur Prüfung durch eine Fachärztin oder einen Facharzt für Anästhesiologie. Von " + alle.length + " Karten sind " + pz.text + " am Originaltext geprüft, " + pz.abstract + " am Abstract. Bei " + pz.offen + " ist die Prüfung offen. Der Status steht auf jeder Karte.</p>" +
      '<p>Fachinformation und Klinikstandard gehen vor. <a href="#quellen">Quellen und Methode</a></p></aside>';
    return out;
  }

  function zeichneStreifen() {
    var el = document.getElementById("streifen");
    if (!el) return;
    var W = Math.max(280, Math.round(el.clientWidth || 600));
    var H = 244, x0 = 34, x1 = W - 8, yOben = 34, yUnten = 170, basis = 216, hoehe = 24;
    var spalte = (x1 - x0) / 6;
    var dicht = spalte >= 84;
    var sys = [138, 136, 134, 135, 132, 128, 96, 92, 104, 110, 112, 114, 110, 108, 112, 116, 118, 114, 112, 115, 110, 108, 112, 114, 110, 116, 124, 136, 142, 138];
    var dia = [82, 80, 80, 81, 78, 74, 54, 50, 58, 62, 64, 66, 62, 60, 64, 68, 70, 66, 64, 66, 62, 60, 64, 66, 62, 68, 74, 82, 86, 84];
    var hf = [76, 78, 74, 76, 72, 70, 64, 60, 62, 64, 62, 60, 62, 64, 62, 66, 68, 64, 62, 64, 60, 62, 60, 62, 64, 68, 76, 84, 88, 82];
    function xBei(i) { return x0 + (i + 0.5) / 30 * (x1 - x0); }
    function yBei(v) { return yUnten - (v - 40) / 120 * (yUnten - yOben); }
    function r(n) { return Math.round(n * 10) / 10; }
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" aria-hidden="true" focusable="false">';
    [40, 80, 120, 160].forEach(function (v) {
      s += '<line class="s-hilf" x1="' + x0 + '" x2="' + x1 + '" y1="' + r(yBei(v)) + '" y2="' + r(yBei(v)) + '"/>';
      s += '<text class="s-achse" x="' + (x0 - 6) + '" y="' + r(yBei(v) + 3.5) + '" text-anchor="end">' + v + "</text>";
    });
    s += '<text class="s-achse" x="' + (x0 - 6) + '" y="' + (basis - 6) + '" text-anchor="end">CO2</text>';
    for (var c = 0; c <= 6; c++) {
      var x = r(x0 + c * spalte);
      s += '<line class="s-teil" x1="' + x + '" x2="' + x + '" y1="6" y2="' + (H - 6) + '"/>';
      if (c < 6) {
        s += '<text class="s-kopf" x="' + (x + 6) + '" y="21">' + (c + 1) + "</text>";
        if (spalte >= 104) s += '<text class="s-name" x="' + (x + 19) + '" y="20.5">' + h(KURZNAMEN[c]) + "</text>";
      }
    }
    var linie = "";
    for (var i = 0; i < 30; i++) {
      if (!dicht && i % 5 % 2 === 1) continue;
      var px = r(xBei(i)), ys = r(yBei(sys[i])), yd = r(yBei(dia[i])), yh = r(yBei(hf[i]));
      s += '<path class="s-bd" d="M' + (px - 4) + " " + (ys - 4) + " L" + px + " " + ys + " L" + (px + 4) + " " + (ys - 4) + " M" + (px - 4) + " " + (yd + 4) + " L" + px + " " + yd + " L" + (px + 4) + " " + (yd + 4) + '"/>';
      linie += (linie ? " L" : "M") + px + " " + yh;
      s += '<circle class="s-hf" cx="' + px + '" cy="' + yh + '" r="2.4"/>';
    }
    s = s.replace("<circle", '<path class="s-hf-linie" d="' + linie + '"/><circle');
    var a = xBei(7.6), b = xBei(27.4), breite = 15, d = "M" + r(a) + " " + basis;
    for (var p = a; p + breite <= b; p += breite) {
      d += " L" + r(p + 1.5) + " " + (basis - hoehe + 3) + " L" + r(p + 9) + " " + (basis - hoehe) + " L" + r(p + 10.5) + " " + basis + " L" + r(p + breite) + " " + basis;
    }
    s += '<path class="s-co2" d="' + d + '"/>';
    s += '<text class="s-marke" x="' + r(a) + '" y="' + (basis + 15) + '">Intubation</text>';
    s += '<text class="s-marke" x="' + r(b) + '" y="' + (basis + 15) + '" text-anchor="end">Extubation</text>';
    s += "</svg>";
    el.innerHTML = s;
  }

  /* ---------- Ansicht: Karten ---------- */
  function ansichtKarten() {
    var out = '<header class="stapel"><p class="ueber">' + I.karten.length + " Karten in " + I.teile.length + ' Teilen</p><h1 class="titel-2" tabindex="-1">Karten</h1>' +
      '<p class="lead">Der Grundkurs folgt einer Narkose. Die Vertiefungen bauen darauf auf. Fang oben an oder spring zum Thema, das du morgen brauchst.</p>' +
      '<nav class="sprung" aria-label="Teile">' + I.teile.map(function (t) {
        return '<a href="#teil-' + t.id + '">' + h(t.titel) + " <span>" + kartenVonTeil(t.id).length + "</span></a>";
      }).join("") + "</nav></header>";
    var teilDavor = "";
    I.module.forEach(function (m) {
      if (m.teil !== teilDavor) {
        var t = I.teile.filter(function (x) { return x.id === m.teil; })[0];
        teilDavor = m.teil;
        out += '<header class="teil-kopf" id="t-' + t.id + '"><h2 class="titel-3">' + h(t.titel) + '</h2><p class="klein">' + h(t.text) + "</p></header>";
      }
      out += '<section class="modul" id="m-' + m.id + '"><div class="modul-kopf"><span class="etappe-nr" aria-hidden="true">' + h(m.nr) + "</span>" +
        '<div class="stapel-eng"><h3 class="abschnitt-titel">' + h(m.titel) + '</h3><p class="klein">' + h(m.ziel) + "</p></div></div>" +
        '<ol class="zeilen">';
      kartenVon(m.id).forEach(function (k, i) {
        out += '<li><a class="zeile" href="#' + routeVon(k) + '"><span class="zeile-nr">' + h(m.nr) + "." + (i + 1) + "</span>" +
          '<span class="zeile-titel">' + h(k.titel) + "</span>" + statusChip(k.id) +
          '<span class="zeile-kern">' + h(k.kern) + "</span></a></li>";
      });
      out += "</ol></section>";
    });
    return out;
  }

  /* ---------- Ansicht: Karte ---------- */
  function ansichtKarte(k) {
    var m = modulNachId[k.modul];
    var reihe = kartenVon(k.modul);
    var pos = reihe.indexOf(k);
    var gesamt = I.karten.indexOf(k);
    var davor = I.karten[gesamt - 1], danach = I.karten[gesamt + 1];
    var out = '<header class="karte-kopf"><p class="ueber"><a href="#modul-' + m.id + '">' + h(modulName(m)) + ": " + h(m.titel) + "</a>. Karte " + (pos + 1) + " von " + reihe.length + "</p>" +
      '<h1 class="titel-2" tabindex="-1">' + h(k.titel) + "</h1>" +
      '<p class="kern">' + h(k.kern) + "</p></header>";
    out += '<div class="felder">' +
      '<section class="feld"><h2>Warum</h2><div><p>' + h(k.warum) + "</p></div></section>" +
      '<section class="feld"><h2>Praxis</h2><div>' + liste("schritte", k.praxis) + "</div></section>" +
      '<section class="feld"><h2>Merkzahlen</h2><div>' + zahlenListe(k.zahlen) + "</div></section>" +
      '<section class="feld falle"><h2>Stolperfalle</h2><div><p>' + h(k.falle) + "</p></div></section>" +
      '<section class="feld"><h2>Quellen</h2><div>' + quellenKurz(k.quellen) + pruefZeile(k) + "</div></section>" +
      "</div>";
    out += frageHtml(k, false);
    out += '<nav class="blaettern" aria-label="Blättern">' +
      (davor ? '<a class="knopf zweit" href="#' + routeVon(davor) + '">Zurück: ' + h(davor.titel) + "</a>" : "<span></span>") +
      (danach ? '<a class="knopf zweit" href="#' + routeVon(danach) + '">Weiter: ' + h(danach.titel) + "</a>" : '<a class="knopf zweit" href="#krisen">Weiter: Krisenkarten</a>') +
      "</nav>";
    return out;
  }

  /* ---------- Ansicht: Krisen ---------- */
  function ansichtKrisen() {
    var out = '<header class="stapel"><p class="ueber">6 Krisenkarten</p><h1 class="titel-2" tabindex="-1">Krisen</h1>' +
      '<p class="lead">Seltene Lagen, in denen die ersten Minuten zählen. Die Karten sind Lernhilfen. Im Ernstfall gilt die Checkliste deiner Klinik.</p></header>';
    out += '<ul class="krisen">';
    I.krisen.forEach(function (k) {
      out += '<li><a class="krise-link" href="#' + routeVon(k) + '"><b>' + h(k.titel) + "</b><span>" + h(k.erkennen) + "</span><span>" + statusChip(k.id) + "</span></a></li>";
    });
    out += "</ul>";
    return out;
  }
  function ansichtKrise(k) {
    var i = I.krisen.indexOf(k);
    var davor = I.krisen[i - 1], danach = I.krisen[i + 1];
    var out = '<header class="karte-kopf"><p class="ueber"><a href="#krisen">Krisenkarten</a>. Karte ' + (i + 1) + " von " + I.krisen.length + "</p>" +
      '<h1 class="titel-2" tabindex="-1">' + h(k.titel) + "</h1>" +
      '<p class="kern">' + h(k.erkennen) + "</p></header>";
    out += '<section class="sofort"><h2>Sofort</h2>' + liste("schritte", k.sofort) + "</section>";
    out += '<div class="felder">' +
      '<section class="feld"><h2>Danach</h2><div>' + liste("punkte", k.dann) + "</div></section>" +
      '<section class="feld"><h2>Merkzahlen</h2><div>' + zahlenListe(k.zahlen) + "</div></section>" +
      '<section class="feld"><h2>Quellen</h2><div>' + quellenKurz(k.quellen) + pruefZeile(k) + "</div></section>" +
      "</div>";
    out += frageHtml(k, false);
    out += '<nav class="blaettern" aria-label="Blättern">' +
      (davor ? '<a class="knopf zweit" href="#' + routeVon(davor) + '">Zurück: ' + h(davor.titel) + "</a>" : '<a class="knopf zweit" href="#krisen">Alle Krisenkarten</a>') +
      (danach ? '<a class="knopf zweit" href="#' + routeVon(danach) + '">Weiter: ' + h(danach.titel) + "</a>" : '<a class="knopf zweit" href="#medikamente">Weiter: Medikamente</a>') +
      "</nav>";
    return out;
  }

  /* ---------- Ansicht: Training ---------- */
  function starteTraining(modus) {
    var ids;
    if (modus === "faellig") ids = faelligeIds();
    else if (modus === "krisen") ids = I.krisen.map(function (k) { return k.id; });
    else if (modus.indexOf("teil-") === 0) ids = kartenVonTeil(modus.slice(5)).map(function (k) { return k.id; });
    else ids = alle.map(function (k) { return k.id; });
    ids = mische(ids);
    ids.forEach(function (id) { delete zustand.antworten[id]; });
    zustand.training = { ids: ids, pos: 0, richtig: 0, falsch: [], modus: modus };
  }
  function ansichtTraining() {
    var t = zustand.training;
    if (t && t.pos < t.ids.length) {
      var k = nachId[t.ids[t.pos]];
      return '<header class="stapel"><p class="ueber">Training</p><h1 class="titel-2" tabindex="-1">Frage ' + (t.pos + 1) + " von " + t.ids.length + "</h1>" +
        '<div class="balken" aria-hidden="true"><i style="width:' + Math.round(t.pos / t.ids.length * 100) + '%"></i></div></header>' +
        frageHtml(k, true) +
        '<p><button type="button" class="knopf still" data-akt="abbrechen">Training beenden</button></p>';
    }
    var out = '<header class="stapel"><p class="ueber">Wiederholung in Abständen</p><h1 class="titel-2" tabindex="-1">Training</h1>';
    if (t) {
      out += '<p class="lead">' + t.richtig + " von " + t.ids.length + " richtig.</p></header>";
      if (t.falsch.length) {
        out += '<section class="stapel"><h2 class="abschnitt-titel">Diese Karten lohnen einen zweiten Blick</h2><ul class="zeilen">';
        t.falsch.forEach(function (id) {
          var k = nachId[id];
          out += '<li><a class="zeile" href="#' + routeVon(k) + '"><span class="zeile-nr"></span><span class="zeile-titel">' + h(k.titel) + "</span>" + statusChip(id) + "</a></li>";
        });
        out += "</ul></section>";
      }
    } else {
      out += '<p class="lead">Fragen kommen wieder, kurz bevor du sie vergisst. Fünf Fächer, fünf Abstände: 1, 3, 7, 14 und 30 Tage.</p></header>';
    }
    var faellig = faelligeIds().length;
    var zaehler = [0, 0, 0, 0, 0, 0];
    alle.forEach(function (k) { var e = eintrag(k.id); zaehler[e ? e.b : 0]++; });
    out += '<section class="stapel"><ul class="faecher" aria-label="Verteilung der Karten auf die Fächer">' +
      "<li><b>" + zaehler[0] + "</b><span>Neu</span></li>" +
      [1, 2, 3, 4, 5].map(function (b) { return "<li><b>" + zaehler[b] + "</b><span>Fach " + b + ", " + INTERVALL[b - 1] + (INTERVALL[b - 1] === 1 ? " Tag" : " Tage") + "</span></li>"; }).join("") +
      "</ul>";
    out += '<div class="aktionen">';
    if (faellig) out += '<button type="button" class="knopf" data-akt="training" data-modus="faellig"><span class="z">' + faellig + "</span> fällige " + (faellig === 1 ? "Frage" : "Fragen") + " wiederholen</button>";
    out += '<button type="button" class="knopf' + (faellig ? " zweit" : "") + '" data-akt="training" data-modus="alle">Alle ' + alle.length + " Fragen mischen</button>";
    I.teile.forEach(function (t) {
      out += '<button type="button" class="knopf zweit" data-akt="training" data-modus="teil-' + t.id + '">' + h(t.titel) + ": " + kartenVonTeil(t.id).length + " Fragen</button>";
    });
    out += '<button type="button" class="knopf zweit" data-akt="training" data-modus="krisen">' + I.krisen.length + " Krisenfragen</button>";
    out += "</div>";
    if (!faellig) {
      var neu = naechsteNeue();
      out += '<p class="mass klein">Heute ist nichts fällig.' + (neu ? ' Lies die nächste Karte: <a href="#' + routeVon(neu) + '">' + h(neu.titel) + "</a>." : "") + "</p>";
    }
    out += "</section>";
    return out;
  }

  /* ---------- Ansicht: Medikamente ---------- */
  function ansichtMedikamente() {
    var M = I.medikamente;
    var gruppen = [];
    M.liste.forEach(function (x) { if (gruppen.indexOf(x.gruppe) < 0) gruppen.push(x.gruppe); });
    var out = '<header class="stapel"><p class="ueber">' + M.liste.length + ' Wirkstoffe</p><h1 class="titel-2" tabindex="-1">Medikamente</h1>' +
      '<p class="lead">' + h(M.hinweis) + "</p></header>";
    out += '<section class="stapel"><div class="filter">' +
      '<label for="med-suche">Wirkstoff suchen<input type="search" id="med-suche" autocomplete="off" value="' + h(zustand.suche) + '"></label>' +
      '<div class="gruppen" role="group" aria-label="Gruppe wählen">' +
      ["alle"].concat(gruppen).map(function (g) {
        return '<button type="button" data-akt="gruppe" data-g="' + h(g) + '" aria-pressed="' + (zustand.gruppe === g) + '">' + (g === "alle" ? "Alle" : h(g)) + "</button>";
      }).join("") + "</div></div>" +
      '<p class="klein" id="med-zahl" aria-live="polite"></p>';
    out += '<div class="tabelle-rahmen"><table class="med"><thead><tr><th scope="col">Wirkstoff</th><th scope="col">Dosis</th><th scope="col">Wirkbeginn</th><th scope="col">Wirkdauer</th><th scope="col">Merke</th></tr></thead>';
    gruppen.forEach(function (g) {
      out += '<tbody data-g="' + h(g) + '"><tr class="gruppe"><th colspan="5" scope="colgroup">' + h(g) + "</th></tr>";
      M.liste.filter(function (x) { return x.gruppe === g; }).forEach(function (x) {
        out += '<tr data-name="' + h(x.name.toLowerCase()) + '"><td class="name">' + h(x.name) + "</td>" +
          '<td class="dosis" data-f="Dosis"><span>' + h(x.dosis) + "</span></td>" +
          '<td class="zeit" data-f="Beginn"><span>' + h(x.beginn || "") + "</span></td>" +
          '<td class="zeit" data-f="Dauer"><span>' + h(x.dauer || "nicht anwendbar") + "</span></td>" +
          '<td class="merke" data-f="Merke"><span>' + h(x.merke) + "</span></td></tr>";
      });
      out += "</tbody>";
    });
    out += "</table></div></section>";
    out += '<section class="feld" style="border-top:0;padding-top:0"><h2>Quellen</h2><div>' + quellenKurz(M.quellen) + "</div></section>";
    return out;
  }
  function filtereMedikamente() {
    var tab = ansicht.querySelector("table.med");
    if (!tab) return;
    var such = zustand.suche.trim().toLowerCase(), sichtbar = 0;
    Array.prototype.forEach.call(tab.tBodies, function (tb) {
      var passtGruppe = zustand.gruppe === "alle" || tb.getAttribute("data-g") === zustand.gruppe, n = 0;
      Array.prototype.forEach.call(tb.rows, function (tr) {
        if (tr.className === "gruppe") return;
        var zeig = passtGruppe && (!such || tr.getAttribute("data-name").indexOf(such) >= 0);
        tr.hidden = !zeig;
        if (zeig) n++;
      });
      tb.hidden = n === 0;
      sichtbar += n;
    });
    var z = document.getElementById("med-zahl");
    if (z) z.textContent = sichtbar === 0 ? "Kein Wirkstoff passt. Ändere die Suche oder wähle «Alle»." : sichtbar + (sichtbar === 1 ? " Wirkstoff" : " Wirkstoffe") + " angezeigt.";
    Array.prototype.forEach.call(ansicht.querySelectorAll(".gruppen button"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-g") === zustand.gruppe));
    });
  }

  /* ---------- Ansicht: Quellen ---------- */
  function ansichtQuellen() {
    var ids = Object.keys(I.quellen);
    var genutzt = {};
    alle.forEach(function (k) { k.quellen.forEach(function (id) { (genutzt[id] = genutzt[id] || []).push(k); }); });
    var neu = ids.filter(function (id) { return I.quellen[id].jahr >= 2024; }).length;
    var pz = { text: 0, abstract: 0, offen: 0 };
    alle.forEach(function (k) { pz[k.pruef]++; });
    ids.sort(function (a, b) { return I.quellen[b].jahr - I.quellen[a].jahr || I.quellen[a].autor.localeCompare(I.quellen[b].autor); });

    var out = '<header class="stapel"><p class="ueber">Stand: ' + datumLesbar(I.stand) + '</p><h1 class="titel-2" tabindex="-1">Quellen und Methode</h1>' +
      '<p class="lead">' + ids.length + " Quellen. " + neu + " davon stammen aus den Jahren 2024 bis 2026. Jede Karte nennt ihre Quelle und ihren Prüfstatus.</p></header>";
    out += '<ul class="zahlenreihe"><li><b>' + pz.text + "</b><span>Karten am Originaltext geprüft</span></li><li><b>" + pz.abstract + "</b><span>Karten am Abstract geprüft</span></li><li><b>" + pz.offen + "</b><span>Karten mit offener Prüfung</span></li></ul>";
    out += '<section class="felder">' +
      '<section class="feld"><h2>Auswahl</h2><div class="stapel"><p>Vorrang haben Leitlinien und Konsensuspapiere der Fachgesellschaften, danach randomisierte Studien und Metaanalysen. Pro Thema zählt die jüngste gültige Fassung. Ältere Quellen stehen dort, wo keine neuere Fassung vorliegt, zum Beispiel NICE CG65 zur Wärme, die vierte Auflage der Leitlinie der Brain Trauma Foundation oder der Konsensus zur Sectio von 2018.</p>' +
      "<p>Pharmakologie und Physiologie stützen sich auf Miller's Anesthesia, 10. Auflage, und auf die Fachinformation.</p></div></section>" +
      '<section class="feld"><h2>Prüfstatus</h2><div><ul class="legende">' +
      ["text", "abstract", "offen"].map(function (p) { return '<li class="pruef" style="margin:0"><span class="chip p-' + p + '">' + PRUEF[p].kurz + "</span><span>" + PRUEF[p].lang + "</span></li>"; }).join("") +
      "</ul></div></section>" +
      '<section class="feld"><h2>Grenzen</h2><div class="stapel"><p>Die fachliche Freigabe durch eine Fachärztin oder einen Facharzt für Anästhesiologie steht aus. Dosierungen sind Richtwerte für Erwachsene. Fachinformation und Klinikstandard gehen vor.</p>' +
      "<p>OpenEvidence war für diese Fassung nicht zugänglich: Der Dienst verlangt eine Anmeldung und bietet keine offene Schnittstelle. Alle Aussagen verweisen direkt auf die Originalarbeit.</p></div></section>" +
      "</section>";
    out += '<section class="stapel"><h2 class="abschnitt-titel">Alle Quellen, jüngste zuerst</h2><ol class="quellen">';
    ids.forEach(function (id) {
      var q = I.quellen[id], nutz = genutzt[id] || [];
      out += '<li class="quelle"><span class="quelle-jahr">' + q.jahr + '</span><div class="quelle-body">' +
        '<a class="t" href="' + h(q.url) + '">' + h(q.titel) + "</a>" +
        '<p class="quelle-meta"><span class="chip">' + h(q.typ) + "</span><span>" + h(mitPunkt(q.autor)) + " " + h(q.ort) + "</span></p>";
      if (nutz.length) {
        out += '<p class="quelle-nutz">Genutzt in: ' + nutz.map(function (k) { return '<a href="#' + routeVon(k) + '">' + h(k.titel) + "</a>"; }).join(", ") + "</p>";
      }
      out += "</div></li>";
    });
    out += "</ol></section>";
    return out;
  }

  /* ---------- Steuerung ---------- */
  function zeige(route, ersterAufruf) {
    var html, navId = route, ziel = null;
    if (route.indexOf("karte-") === 0 && nachId[route.slice(6)] && nachId[route.slice(6)].modul) {
      if (zustand.route !== route) delete zustand.antworten[route.slice(6)];
      html = ansichtKarte(nachId[route.slice(6)]); navId = "karten";
    } else if (route.indexOf("krise-") === 0 && nachId[route.slice(6)] && !nachId[route.slice(6)].modul) {
      if (zustand.route !== route) delete zustand.antworten[route.slice(6)];
      html = ansichtKrise(nachId[route.slice(6)]); navId = "krisen";
    } else if (route.indexOf("modul-") === 0 && modulNachId[route.slice(6)]) {
      html = ansichtKarten(); navId = "karten"; ziel = "m-" + route.slice(6);
    } else if (route.indexOf("teil-") === 0 && I.teile.some(function (t) { return t.id === route.slice(5); })) {
      html = ansichtKarten(); navId = "karten"; ziel = "t-" + route.slice(5);
    } else if (route === "karten") { html = ansichtKarten(); }
    else if (route === "training") { html = ansichtTraining(); }
    else if (route === "krisen") { html = ansichtKrisen(); }
    else if (route === "medikamente") { html = ansichtMedikamente(); }
    else if (route === "quellen") { html = ansichtQuellen(); }
    else { route = "start"; navId = "start"; html = ansichtStart(); }

    zustand.route = route;
    ansicht.innerHTML = '<div class="ansicht">' + html + "</div>";
    Array.prototype.forEach.call(document.querySelectorAll("[data-nav]"), function (a) {
      if (a.getAttribute("data-nav") === navId) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (route === "start") zeichneStreifen();
    if (route === "medikamente") filtereMedikamente();
    if (!ersterAufruf) {
      var zielEl = ziel && document.getElementById(ziel);
      if (zielEl) { zielEl.scrollIntoView(); }
      else { try { window.scrollTo(0, 0); } catch (e) { /* ohne Scrollen weiter */ } }
      var kopf = ansicht.querySelector("h1");
      if (kopf && !zielEl) { try { kopf.focus({ preventScroll: true }); } catch (e) { /* ohne Fokus weiter */ } }
    }
  }
  function geh(route) {
    zeige(route, false);
    try { if (location.hash.slice(1) !== zustand.route) location.hash = zustand.route; } catch (e) { /* Adresse bleibt, Ansicht steht */ }
  }
  function erneuereFrage(id, imTraining) {
    var alt = document.getElementById("frage-" + id);
    if (!alt) return;
    var halter = document.createElement("div");
    halter.innerHTML = frageHtml(nachId[id], imTraining);
    alt.parentNode.replaceChild(halter.firstChild, alt);
    var rueck = document.getElementById("rueck-" + id);
    if (rueck) { try { rueck.focus({ preventScroll: true }); } catch (e) { /* ohne Fokus weiter */ } }
  }

  function aktuellesThema() {
    var gesetzt = wurzel.getAttribute("data-theme");
    if (gesetzt === "dark" || gesetzt === "light") return gesetzt;
    try { return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; } catch (e) { return "light"; }
  }
  function beschrifteThema() {
    var k = document.getElementById("thema-knopf");
    if (k) k.textContent = aktuellesThema() === "dark" ? "Hell anzeigen" : "Dunkel anzeigen";
  }
  function setzeFuss() {
    var f = document.getElementById("fuss-text");
    if (f) f.textContent = "Kernwissen Anästhesie. Stand der Quellen: " + datumLesbar(I.stand) + ". Fachliche Freigabe: " + I.freigabe + ". Fachinformation und Klinikstandard gehen vor. Dein Lernstand liegt in diesem Browser.";
  }

  document.addEventListener("click", function (ev) {
    var z = ev.target.closest ? ev.target.closest("[data-akt], a[href^='#']") : null;
    if (!z) return;
    var akt = z.getAttribute("data-akt");
    if (akt !== "reset" && zustand.resetBereit) {
      zustand.resetBereit = false;
      var rk = document.getElementById("reset-knopf");
      if (rk) rk.textContent = "Lernstand in diesem Browser löschen";
    }
    if (!akt) {
      ev.preventDefault();
      geh(z.getAttribute("href").slice(1) || "start");
      return;
    }
    if (akt === "antwort") {
      var id = z.getAttribute("data-id"), a = zustand.antworten[id], k = nachId[id];
      if (!a || a.wahl !== null || !k) return;
      a.wahl = Number(z.getAttribute("data-i"));
      var ok = a.wahl === k.frage.korrekt;
      bewerte(id, ok);
      var t = zustand.training, imTraining = zustand.route === "training" && !!t;
      if (imTraining) { if (ok) t.richtig++; else t.falsch.push(id); }
      erneuereFrage(id, imTraining);
    } else if (akt === "weiter") {
      if (zustand.training) zustand.training.pos++;
      zeige("training", false);
    } else if (akt === "training") {
      starteTraining(z.getAttribute("data-modus"));
      zeige("training", false);
    } else if (akt === "abbrechen") {
      zustand.training = null;
      zeige("training", false);
    } else if (akt === "gruppe") {
      zustand.gruppe = z.getAttribute("data-g");
      filtereMedikamente();
    } else if (akt === "thema") {
      var neu = aktuellesThema() === "dark" ? "light" : "dark";
      wurzel.setAttribute("data-theme", neu);
      stand.th = neu; speichere(); beschrifteThema();
    } else if (akt === "reset") {
      if (!zustand.resetBereit) {
        zustand.resetBereit = true;
        z.textContent = "Lernstand löschen? Zum Bestätigen nochmals klicken";
      } else {
        zustand.resetBereit = false;
        stand.k = {}; speichere();
        zustand.training = null; zustand.antworten = {};
        z.textContent = "Lernstand gelöscht";
        zeige(zustand.route, true);
      }
    }
  });
  document.addEventListener("input", function (ev) {
    if (ev.target && ev.target.id === "med-suche") { zustand.suche = ev.target.value; filtereMedikamente(); }
  });
  window.addEventListener("hashchange", function () {
    var r = location.hash.slice(1) || "start";
    if (r !== zustand.route) zeige(r, false);
  });
  var zeit = null;
  window.addEventListener("resize", function () {
    clearTimeout(zeit);
    zeit = setTimeout(function () { if (zustand.route === "start") zeichneStreifen(); }, 120);
  });

  function start(daten) {
    daten = daten || {};
    if (stand.th === "dark" || stand.th === "light") wurzel.setAttribute("data-theme", stand.th);
    if (typeof daten.gruppe === "string") zustand.gruppe = daten.gruppe;
    if (typeof daten.suche === "string") zustand.suche = daten.suche;
    var r = "";
    try { r = location.hash.slice(1); } catch (e) { r = ""; }
    beschrifteThema();
    setzeFuss();
    zeige(r || daten.route || "start", true);
    if (hot && hot.snapshot) {
      hot.snapshot(function () { return { route: zustand.route, gruppe: zustand.gruppe, suche: zustand.suche }; });
    }
  }
  if (hot && hot.ready) hot.ready(start); else start(hot && hot.data ? hot.data : {});
})();
