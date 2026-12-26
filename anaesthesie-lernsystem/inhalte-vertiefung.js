/*
  Kernwissen Anästhesie: Vertiefungen.
  Diese Datei ergänzt inhalte.js um zwei Teile:
    "pharma"  Vertiefung Pharmakologie (Module P1, P2)
    "spezial" Spezielle Anästhesie (Module S1 bis S5)
  Format und Prüfstatus wie in inhalte.js.
*/
(function () {
  var I = window.INHALTE;

  I.teile = [
    { id: "grund", titel: "Grundkurs", text: "Sechs Etappen entlang einer Narkose. 30 Karten in 6 Wochen." },
    { id: "pharma", titel: "Vertiefung Pharmakologie", text: "Kinetik, Dynamik und Dosierung. Baut auf Etappe 3 auf." },
    { id: "spezial", titel: "Spezielle Anästhesie", text: "Fünf Felder mit eigenen Regeln. Der Grundkurs ist die Voraussetzung." }
  ];
  I.module.forEach(function (m) { m.teil = "grund"; });

  I.module.push(
    { id: "prinzip", nr: "P1", teil: "pharma", titel: "Pharmakologie: Prinzipien", phase: "Vertiefung", ziel: "Verstehen, warum ein Stoff wirkt, wie stark und wie lange." },
    { id: "dosis", nr: "P2", teil: "pharma", titel: "Pharmakologie: Dosieren", phase: "Vertiefung", ziel: "Die Dosis an Körperbau, Alter, Organe und Begleitstoffe anpassen." },
    { id: "herz", nr: "S1", teil: "spezial", titel: "Herzanästhesie", phase: "Spezial", ziel: "Herz-Lungen-Maschine, Gerinnung und Klappenfehler führen." },
    { id: "neuro", nr: "S2", teil: "spezial", titel: "Neuroanästhesie", phase: "Spezial", ziel: "Hirndruck und Hirndurchblutung steuern." },
    { id: "geburt", nr: "S3", teil: "spezial", titel: "Geburtshilfe", phase: "Spezial", ziel: "Zwei Leben schützen: Sectio, Blutung, Präeklampsie." },
    { id: "schock", nr: "S4", teil: "spezial", titel: "Schockraum", phase: "Spezial", ziel: "Reihenfolge halten, Atemweg sichern, Kreislauf nicht verlieren." },
    { id: "trauma", nr: "S5", teil: "spezial", titel: "Polytrauma", phase: "Spezial", ziel: "Blutung stoppen, Gerinnung stützen, Wärme halten." }
  );

  var Q = I.quellen;
  Q.eleveld2018 = { autor: "Eleveld DJ et al.", titel: "Pharmacokinetic-pharmacodynamic model for propofol for broad application in anaesthesia and sedation", ort: "Br J Anaesth 2018;120:942-959", jahr: 2018, typ: "Studie", url: "https://doi.org/10.1016/j.bja.2018.01.018" };
  Q.tiva2019 = { autor: "Nimmo AF et al.", titel: "Guidelines for the safe practice of total intravenous anaesthesia (TIVA)", ort: "Anaesthesia 2019;74:211-224", jahr: 2019, typ: "Leitlinie", url: "https://doi.org/10.1111/anae.14428" };
  Q.remimazolam2025 = { autor: "Xing Y et al.", titel: "Anesthetic efficacy with remimazolam compared with propofol: a systematic review and meta-analysis of randomized controlled trials", ort: "Int J Surg 2025", jahr: 2025, typ: "Metaanalyse", url: "https://doi.org/10.1097/JS9.0000000000002737" };
  Q.obesity_dosing2026 = { autor: "Gouel-Chéron A et al.", titel: "Scoping review on dosing of anaesthetic and perioperative drugs in patients with obesity: which body weight for which molecule", ort: "Anaesth Crit Care Pain Med 2026", jahr: 2026, typ: "Übersicht", url: "https://doi.org/10.1016/j.accpm.2026.102002" };
  Q.eu_fgas2024 = { autor: "Europäische Union", titel: "Verordnung (EU) 2024/573 über fluorierte Treibhausgase", ort: "Amtsblatt der EU, 2024", jahr: 2024, typ: "Verordnung", url: "https://eur-lex.europa.eu/eli/reg/2024/573/oj" };
  Q.eacts_cpb2024 = { autor: "Wahba A et al.", titel: "2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery", ort: "Br J Anaesth 2025", jahr: 2025, typ: "Leitlinie", url: "https://doi.org/10.1016/j.bja.2025.01.015" };
  Q.sts_antikoag2018 = { autor: "Shore-Lesserson L et al.", titel: "STS/SCA/AmSECT Clinical Practice Guidelines: Anticoagulation during Cardiopulmonary Bypass", ort: "Ann Thorac Surg 2018", jahr: 2018, typ: "Leitlinie", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5850589/" };
  Q.eacts_pbm2024 = { autor: "Casselman FPA et al.", titel: "2024 EACTS/EACTAIC Guidelines on patient blood management in adult cardiac surgery in collaboration with EBCP", ort: "Eur J Cardiothorac Surg 2025 (online 2024)", jahr: 2024, typ: "Leitlinie", url: "https://doi.org/10.1093/ejcts/ezae352" };
  Q.eras_cardiac2024 = { autor: "Salenger R et al.", titel: "Cardiac Surgical Bleeding, Transfusion, and Quality Metrics: Joint Consensus Statement by the ERAS Cardiac Society and Society for the Advancement of Patient Blood Management", ort: "Ann Thorac Surg 2025 (online 2024)", jahr: 2024, typ: "Konsens", url: "https://doi.org/10.1016/j.athoracsur.2024.06.039" };
  Q.btf2016 = { autor: "Carney N et al.", titel: "Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition (Brain Trauma Foundation)", ort: "Neurosurgery 2017;80:6-15", jahr: 2017, typ: "Leitlinie", url: "https://doi.org/10.1227/NEU.0000000000001432" };
  Q.aha_sah2023 = { autor: "Hoh BL et al.", titel: "2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage: A Guideline From the American Heart Association/American Stroke Association", ort: "Stroke 2023", jahr: 2023, typ: "Leitlinie", url: "https://doi.org/10.1161/STR.0000000000000436" };
  Q.eso_sah2026 = { autor: "Vergouwen MDI et al.", titel: "European Stroke Organisation (ESO), EANS and ESMINT guideline on aneurysmal subarachnoid haemorrhage", ort: "Eur Stroke J 2026", jahr: 2026, typ: "Leitlinie", url: "https://doi.org/10.1093/esj/aakag043" };
  Q.sega2025 = { autor: "Chen PR et al.", titel: "Sedation vs General Anesthesia for Endovascular Therapy in Acute Ischemic Stroke: The SEGA Randomized Clinical Trial", ort: "JAMA Neurol 2025;82(12)", jahr: 2025, typ: "RCT", url: "https://doi.org/10.1001/jamaneurol.2025.3775" };
  Q.erc2025 = { autor: "Lott C et al.", titel: "European Resuscitation Council Guidelines 2025: Special Circumstances in Resuscitation", ort: "Resuscitation 2025", jahr: 2025, typ: "Leitlinie", url: "https://www.resuscitationjournal.com/article/S0300-9572(25)00265-5/fulltext" };
  Q.kinsella2018 = { autor: "Kinsella SM et al.", titel: "International consensus statement on the management of hypotension with vasopressors during caesarean section under spinal anaesthesia", ort: "Anaesthesia 2018;73:71-92", jahr: 2018, typ: "Konsens", url: "https://doi.org/10.1111/anae.14080" };
  Q.cs_vasopressor2026 = { autor: "Singh NP et al.", titel: "Efficacy and safety of different vasopressor infusions on feto-maternal outcomes in normotensive patients undergoing caesarean delivery: a systematic review and network meta-analysis", ort: "Anaesthesia 2026", jahr: 2026, typ: "Metaanalyse", url: "https://doi.org/10.1111/anae.70204" };
  Q.who_pph2025 = { autor: "Papageorghiou AT et al., WHO-FIGO-ICM Guideline Development Group", titel: "New guidelines for the prevention, diagnosis, and treatment of postpartum haemorrhage: ending the geography of risk", ort: "Lancet Glob Health 2025", jahr: 2025, typ: "Leitlinie", url: "https://doi.org/10.1016/S2214-109X(25)00404-8" };
  Q.pph_pbm2026 = { autor: "Van de Velde M et al.", titel: "Patient Blood Management in postpartum haemorrhage: a narrative review and expert opinion", ort: "Br J Anaesth 2026", jahr: 2026, typ: "Übersicht", url: "https://doi.org/10.1016/j.bja.2026.03.070" };
  Q.atls11 = { autor: "Übersicht zur 11. ATLS-Auflage des American College of Surgeons", titel: "Advanced trauma life support 2025: A brief review of updates", ort: "PubMed 41671886, 2026", jahr: 2026, typ: "Übersicht", url: "https://pubmed.ncbi.nlm.nih.gov/41671886/" };
  Q.trauma_eu2023 = { autor: "Rossaint R et al.", titel: "The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition", ort: "Crit Care 2023;27:80", jahr: 2023, typ: "Leitlinie", url: "https://doi.org/10.1186/s13054-023-04327-7" };
  Q.sccm_rsi2023 = { autor: "Acquisto NM et al.", titel: "Society of Critical Care Medicine Clinical Practice Guidelines for Rapid Sequence Intubation in the Critically Ill Adult Patient", ort: "Crit Care Med 2023", jahr: 2023, typ: "Leitlinie", url: "https://doi.org/10.1097/CCM.0000000000005999" };
  Q.preoxi2024 = { autor: "Gibbs KW et al.", titel: "Noninvasive Ventilation for Preoxygenation during Emergency Intubation", ort: "N Engl J Med 2024", jahr: 2024, typ: "RCT", url: "https://doi.org/10.1056/NEJMoa2313680" };
  Q.rsi2025 = { autor: "Casey JD et al.", titel: "Ketamine or Etomidate for Tracheal Intubation of Critically Ill Adults", ort: "N Engl J Med 2025", jahr: 2025, typ: "RCT", url: "https://doi.org/10.1056/NEJMoa2511420" };
  Q.induction_nma2026 = { autor: "Zampieri FG et al.", titel: "Induction agents for emergency tracheal intubation in critically ill adults: a systematic review and network meta-analysis", ort: "Crit Care 2026", jahr: 2026, typ: "Metaanalyse", url: "https://doi.org/10.1186/s13054-026-06067-w" };
  Q.device2023 = { autor: "Prekker ME et al.", titel: "Video versus Direct Laryngoscopy for Tracheal Intubation of Critically Ill Adults", ort: "N Engl J Med 2023", jahr: 2023, typ: "RCT", url: "https://doi.org/10.1056/NEJMoa2301601" };

  /* Ergänzung einer Grundkurs-Karte um eine Rechtsänderung von 2026 */
  I.karten.forEach(function (k) {
    if (k.id === "ph-5") {
      k.praxis.push("Desfluran ist in der EU seit dem 1. Januar 2026 als Narkosegas verboten, ausser es ist medizinisch zwingend. Grund ist die Klimawirkung.");
      k.quellen.push("eu_fgas2024");
    }
  });

  I.karten.push(
    /* ---------- P1: Pharmakologie, Prinzipien ---------- */
    {
      id: "pd-1", modul: "prinzip", titel: "Kinetik: Verteilung und Clearance", pruef: "offen",
      kern: "Eine Einzeldosis endet durch Umverteilung, eine lange Infusion durch Clearance. Propofol lässt nach einem Bolus in Minuten nach, nach Stunden Infusion langsamer.",
      warum: "Nach der Injektion flutet der Stoff ins stark durchblutete Gehirn. Danach wandert er in Muskel und Fett, der Spiegel im Gehirn fällt. Der Abbau in Leber und Niere läuft im Hintergrund und bestimmt das Ende erst, wenn die Speicher gefüllt sind.",
      praxis: [
        "Das Verteilungsvolumen bestimmt die Ladedosis: Zielkonzentration mal Verteilungsvolumen.",
        "Die Clearance bestimmt die Erhaltungsrate: Zielkonzentration mal Clearance.",
        "Halbwertszeit = 0.693 mal Verteilungsvolumen geteilt durch Clearance.",
        "Nach 4 bis 5 Halbwertszeiten steht bei konstanter Rate ein Gleichgewicht.",
        "Tiefes Herzzeitvolumen im Schock und im Alter: Die Spitze im Gehirn fällt höher aus. Dosis senken, langsam spritzen."
      ],
      zahlen: [
        { w: "0.693", t: "Faktor der Halbwertszeit (ln 2)" },
        { w: "4-5 HWZ", t: "bis zum Gleichgewicht" },
        { w: "5-10 min", t: "Erwachen nach Propofol-Bolus" }
      ],
      falle: "Die terminale Halbwertszeit mit der Wirkdauer gleichsetzen. Propofol hat eine Halbwertszeit von Stunden und wirkt nach einem Bolus Minuten.",
      quellen: ["miller2025"],
      frage: {
        q: "Warum erwacht eine Person wenige Minuten nach einem Propofol-Bolus?",
        opt: [
          "Der Stoff verteilt sich vom Gehirn in Muskel und Fett um.",
          "Die Leber hat den Stoff vollständig abgebaut.",
          "Die Niere hat den Stoff ausgeschieden.",
          "Der Rezeptor wird unempfindlich."
        ],
        korrekt: 0,
        erkl: "Umverteilung beendet die Wirkung einer Einzeldosis. Der Abbau dauert viel länger."
      }
    },
    {
      id: "pd-2", modul: "prinzip", titel: "Dynamik: Dosis und Wirkung", pruef: "offen",
      kern: "Potenz sagt, wie viel Stoff du brauchst. Wirksamkeit sagt, wie viel Wirkung maximal möglich ist. Am Bett zählen Wirksamkeit und therapeutische Breite.",
      warum: "Die Dosis-Wirkungs-Kurve ist S-förmig. Ihre Lage zeigt die Potenz, ihre Höhe die Wirksamkeit, ihre Steilheit den Spielraum. Bei einer steilen Kurve trennt ein kleiner Dosisschritt keine Wirkung von voller Wirkung.",
      praxis: [
        "ED50: Dosis, bei der die Hälfte der Personen reagiert. MAC ist die ED50 der Narkosegase.",
        "ED95 ist das Mass der Relaxanzien. Die Intubationsdosis beträgt das Doppelte.",
        "Volle Agonisten wie Fentanyl erreichen die Maximalwirkung. Partielle Agonisten wie Buprenorphin haben eine Decke.",
        "Kompetitive Antagonisten wie Naloxon verschieben die Kurve nach rechts. Mehr Agonist überwindet sie.",
        "Der Bedarf streut zwischen Personen um das Zwei- bis Fünffache. Titriere nach Wirkung."
      ],
      zahlen: [
        { w: "0.3 mg/kg", t: "ED95 von Rocuronium" },
        { w: "2 × ED95", t: "Intubationsdosis" },
        { w: "1 MAC", t: "ED50 der Gase" }
      ],
      falle: "Potenz mit Stärke verwechseln. Sufentanil ist rund 5- bis 10-mal potenter als Fentanyl. In gleichwertiger Dosis wirken beide gleich stark.",
      quellen: ["miller2025"],
      frage: {
        q: "Rocuronium hat eine ED95 von 0.3 mg/kg. Was bedeutet das?",
        opt: [
          "Diese Dosis dämpft die Zuckungsantwort im Mittel um 95 %.",
          "95 % der Dosis werden über die Niere ausgeschieden.",
          "Die Wirkung hält 95 Minuten an.",
          "Die Dosis ist bei 95 % der Personen tödlich."
        ],
        korrekt: 0,
        erkl: "Die ED95 beschreibt die Dosis für 95 % Dämpfung der Muskelantwort. Für die Intubation gibst du das Doppelte."
      }
    },
    {
      id: "pd-3", modul: "prinzip", titel: "Rezeptoren der Narkose", pruef: "offen",
      pruefnote: "Lehrwissen. Die Aussage zu Remimazolam bitte am Volltext der Metaanalyse prüfen.",
      kern: "Vier Rezeptoren erklären fast alle Narkosemittel: GABA-A, NMDA, µ-Opioid und α2.",
      warum: "Narkose besteht aus Bewusstlosigkeit, Schmerzfreiheit und Reflexdämpfung. Kein Stoff leistet alles. Der Rezeptor bestimmt Wirkung und Nebenwirkung.",
      praxis: [
        "GABA-A verstärken: Propofol, Etomidat, Benzodiazepine, Remimazolam, Narkosegase. Schlaf und Amnesie. Preis: Atmung und Kreislauf sinken.",
        "NMDA blockieren: Ketamin, Lachgas. Analgesie und Dissoziation. Atmung und Kreislauf bleiben erhalten.",
        "µ-Rezeptor aktivieren: Opioide. Analgesie, Atemdepression, Bradykardie, Übelkeit.",
        "α2 aktivieren: Dexmedetomidin, Clonidin. Sedation mit Weckbarkeit, Bradykardie, kaum Atemdepression.",
        "Remimazolam: Esterasen im Gewebe bauen es rasch ab. In Studien fällt der Druck seltener als unter Propofol.",
        "Antagonisten: Flumazenil für Benzodiazepine und Remimazolam, Naloxon für Opioide. Für Propofol und Ketamin gibt es keinen."
      ],
      zahlen: [
        { w: "4", t: "Rezeptoren: GABA-A, NMDA, µ, α2" },
        { w: "0.2-1.4 µg/kg/h", t: "Dexmedetomidin laut Fachinformation" }
      ],
      falle: "Flumazenil wirkt kürzer als Midazolam. Die Sedation kehrt zurück, wenn niemand mehr hinschaut.",
      quellen: ["miller2025", "remimazolam2025", "fachinfo"],
      frage: {
        q: "Welches Mittel dämpft das Bewusstsein, ohne am GABA-A-Rezeptor zu wirken?",
        opt: ["Ketamin", "Propofol", "Etomidat", "Midazolam"],
        korrekt: 0,
        erkl: "Ketamin blockiert den NMDA-Rezeptor. Daraus folgen Analgesie, erhaltene Atmung und ein stabiler Kreislauf beim Gesunden."
      }
    },
    {
      id: "pd-4", modul: "prinzip", titel: "Wirkort und Zielsteuerung", pruef: "offen",
      pruefnote: "Zeiten bis zum Wirkmaximum und Zielbereiche sind Lehrbuchwerte.",
      kern: "Die Wirkung folgt der Konzentration am Wirkort, nicht der im Blut. Dazwischen liegt eine Verzögerung. TCI-Pumpen rechnen sie für dich.",
      warum: "Der Stoff braucht Zeit vom Blut ins Gehirn. Wer vor dem Wirkmaximum nachspritzt, stapelt Dosen. Ein TCI-Modell schätzt aus Alter, Gewicht und Grösse, welche Rate eine Zielkonzentration ergibt.",
      praxis: [
        "Nach einem Bolus das Wirkmaximum abwarten, bevor du nachdosierst oder intubierst.",
        "TCI: Du wählst die Zielkonzentration. Die Pumpe berechnet Bolus und Rate.",
        "Kenne das Modell deiner Pumpe: Marsh, Schnider oder Eleveld für Propofol, Minto für Remifentanil.",
        "Das Eleveld-Modell deckt Kinder, Erwachsene, alte und adipöse Personen in einem Modell ab.",
        "Die angezeigte Konzentration ist eine Schätzung. Steuere nach Klinik und EEG.",
        "TIVA-Regeln: Zugang sichtbar, Rückschlagventil, kleiner Totraum, Alarme aktiv."
      ],
      zahlen: [
        { w: "1.5 min", t: "Wirkmaximum Remifentanil und Propofol" },
        { w: "3-4 min", t: "Wirkmaximum Fentanyl" },
        { w: "5-6 min", t: "Wirkmaximum Sufentanil" }
      ],
      falle: "Das Modell wechseln, ohne es zu merken. Dasselbe Ziel ergibt bei Marsh und Schnider verschiedene Dosen.",
      quellen: ["eleveld2018", "tiva2019", "miller2025"],
      frage: {
        q: "Du gibst Fentanyl. Nach 60 Sekunden wirkt es schwach. Was tust du?",
        opt: [
          "Abwarten. Das Wirkmaximum folgt nach 3 bis 4 Minuten.",
          "Sofort dieselbe Dosis nachspritzen.",
          "Auf Morphin wechseln, das wirkt schneller.",
          "Naloxon geben und neu starten."
        ],
        korrekt: 0,
        erkl: "Fentanyl erreicht den Wirkort verzögert. Eine zweite Dosis nach 60 Sekunden addiert sich zur ersten und führt zur Atemdepression."
      }
    },
    {
      id: "pd-5", modul: "prinzip", titel: "Synergie: Hypnotikum plus Opioid", pruef: "offen",
      kern: "Opioid und Hypnotikum verstärken sich mehr, als die Summe erwarten lässt. Wenig Opioid spart viel Hypnotikum. Viel Opioid spart kaum mehr.",
      warum: "Das Opioid dämpft den Schmerzreiz, das Hypnotikum das Bewusstsein. Eine mittlere Opioiddosis halbiert den Gasbedarf. Darüber flacht der Effekt ab. Opioide allein garantieren keine Bewusstlosigkeit.",
      praxis: [
        "Reizstarke Phasen wie Intubation und Hautschnitt: Opioid erhöhen, nicht das Hypnotikum.",
        "Reizarme Phasen: Opioid senken, Hypnotikum halten.",
        "Die Synergie gilt auch für Nebenwirkungen: Atemstillstand und Druckabfall kommen früher.",
        "Schnelles Erwachen: zwei Stoffe wählen, die beide rasch abfallen, zum Beispiel Propofol und Remifentanil.",
        "Hohe Opioiddosis plus Relaxierung: EEG anschliessen. Das Opioid schützt nicht vor Wachheit."
      ],
      zahlen: [
        { w: "-50 %", t: "MAC durch eine mittlere Opioiddosis" },
        { w: "Decke", t: "mehr Opioid bringt wenig zusätzliche Ersparnis" }
      ],
      falle: "Sedation mit kleinen Dosen Midazolam und Fentanyl. Jede Dosis für sich ist harmlos, zusammen stoppen sie die Atmung.",
      quellen: ["miller2025"],
      frage: {
        q: "Beim Hautschnitt steigen Druck und Puls. Das EEG zeigt tiefen Schlaf. Was passt?",
        opt: [
          "Opioid erhöhen.",
          "Propofol verdoppeln.",
          "Relaxans nachgeben.",
          "Betablocker als erste Massnahme."
        ],
        korrekt: 0,
        erkl: "Der Schlaf ist tief genug. Die Kreislaufantwort zeigt einen ungedämpften Schmerzreiz. Das Opioid behandelt die Ursache."
      }
    },

    /* ---------- P2: Pharmakologie, Dosieren ---------- */
    {
      id: "do-1", modul: "dosis", titel: "Adipositas: welches Gewicht für welchen Stoff", pruef: "offen",
      pruefnote: "Die Übersicht 2026 ist am Abstract geprüft. Die Zuordnung der Gewichte ist Lehrwissen und am Volltext zu prüfen.",
      kern: "Bei Adipositas gilt kein einheitliches Bezugsgewicht. Jeder Stoff hat sein eigenes.",
      warum: "Die Fettmasse wächst stärker als die fettfreie Masse. Herzzeitvolumen und Clearance folgen der fettfreien Masse. Eine Dosis nach tatsächlichem Gewicht überdosiert viele Stoffe.",
      praxis: [
        "Propofol zur Einleitung: fettfreies Gewicht, titriert.",
        "Propofol zur Erhaltung: angepasstes Gewicht oder ein TCI-Modell, das Adipositas abbildet.",
        "Fentanyl, Sufentanil, Remifentanil: fettfreies Gewicht.",
        "Rocuronium und Cisatracurium: Idealgewicht.",
        "Succinylcholin: tatsächliches Gewicht.",
        "Sugammadex: tatsächliches Gewicht laut Fachinformation. Höchstdosis der Lokalanästhetika: Idealgewicht."
      ],
      zahlen: [
        { w: "IBW + 0.4 × (TBW − IBW)", t: "angepasstes Gewicht" },
        { w: "TBW", t: "Succinylcholin, Sugammadex" },
        { w: "IBW", t: "Rocuronium, Lokalanästhetika" }
      ],
      falle: "Remifentanil nach tatsächlichem Gewicht. Die Folge sind Bradykardie und Druckabfall.",
      quellen: ["obesity_dosing2026", "eleveld2018", "fachinfo"],
      frage: {
        q: "Frau, 160 cm, 120 kg, Blitzeinleitung. Nach welchem Gewicht dosierst du Succinylcholin?",
        opt: ["Tatsächliches Körpergewicht", "Idealgewicht", "Fettfreies Gewicht", "Halbes Körpergewicht"],
        korrekt: 0,
        erkl: "Die Aktivität der Plasmacholinesterase und das Verteilungsvolumen steigen mit dem Körpergewicht. Succinylcholin folgt dem tatsächlichen Gewicht."
      }
    },
    {
      id: "do-2", modul: "dosis", titel: "Alter, Niere, Leber", pruef: "offen",
      kern: "Im Alter sinkt der Bedarf an Narkosemitteln um ein Drittel bis die Hälfte. Bei Nieren- und Leberschwäche wählst du Stoffe mit organunabhängigem Abbau.",
      warum: "Im Alter schrumpft das zentrale Verteilungsvolumen, die Clearance sinkt, das Gehirn reagiert empfindlicher. Bei Nierenschwäche sammeln sich aktive Abbauprodukte. Bei Leberschwäche verlängert sich die Wirkung von Stoffen mit hepatischem Abbau.",
      praxis: [
        "Alter: Propofol 1 bis 1.5 mg/kg zur Einleitung, langsam. Opioiddosis halbieren. Länger auf die Wirkung warten.",
        "Niere: Morphin meiden. Cisatracurium und Remifentanil bevorzugen. Rocuronium wirkt länger.",
        "Sugammadex ist bei einer Clearance unter 30 ml/min laut Fachinformation nicht empfohlen.",
        "Leber: Remifentanil und Cisatracurium bevorzugen. Midazolam meiden.",
        "Tiefes Albumin erhöht den freien Anteil. Die Wirkung fällt stärker aus.",
        "In jedem Fall messen statt rechnen: TOF und EEG."
      ],
      zahlen: [
        { w: "-30 bis -50 %", t: "Hypnotikum im hohen Alter" },
        { w: "< 30 ml/min", t: "Clearance: Sugammadex nicht empfohlen" }
      ],
      falle: "Bei alten Personen nach 30 Sekunden nachspritzen. Der Kreislauf ist langsam, die erste Dosis ist noch unterwegs.",
      quellen: ["miller2025", "fachinfo", "asa_older2025"],
      frage: {
        q: "Welches Relaxans wird unabhängig von Niere und Leber abgebaut?",
        opt: ["Cisatracurium", "Rocuronium", "Vecuronium", "Pancuronium"],
        korrekt: 0,
        erkl: "Cisatracurium zerfällt spontan bei Körpertemperatur und normalem pH (Hofmann-Elimination)."
      }
    },
    {
      id: "do-3", modul: "dosis", titel: "Vasopressoren und Inotropika", pruef: "offen",
      pruefnote: "Rezeptorprofile und Dosen sind Lehrbuch- und Fachinformationswerte.",
      kern: "Wähle den Kreislaufstoff nach dem Problem: Gefässe zu weit, Herz zu schwach oder Puls zu langsam.",
      warum: "α1 verengt Gefässe. β1 steigert Herzkraft und Frequenz. β2 erweitert Gefässe und Bronchien. V1 verengt Gefässe unabhängig von Katecholaminen.",
      praxis: [
        "Phenylephrin: reines α1. Druck steigt, Puls sinkt reflektorisch.",
        "Ephedrin: wirkt indirekt auf α und β. Druck und Puls steigen. Die Wirkung erschöpft sich bei Wiederholung.",
        "Noradrenalin: α1 plus etwas β1. Standard bei anhaltend tiefem Druck.",
        "Adrenalin: β und α je nach Dosis. Reanimation, Anaphylaxie, schweres Pumpversagen.",
        "Dobutamin: β1. Mehr Auswurf, weitere Gefässe. Milrinon wirkt ähnlich und unabhängig vom Betarezeptor.",
        "Vasopressin: V1. Reserve bei Gefässweite trotz Noradrenalin."
      ],
      zahlen: [
        { w: "50-100 µg", t: "Phenylephrin-Bolus" },
        { w: "5-10 mg", t: "Ephedrin-Bolus" },
        { w: "5-10 µg", t: "Noradrenalin-Bolus" }
      ],
      falle: "Den Druck mit einem Vasopressor anheben, während das Herzzeitvolumen fällt. Der Monitor zeigt eine gute Zahl, die Organe erhalten weniger Blut.",
      quellen: ["miller2025", "esaic_haemo2025", "fachinfo"],
      frage: {
        q: "Druckabfall mit Puls 46 pro Minute nach Spinalanästhesie bei einem Mann von 70 Jahren. Welcher Stoff passt am besten?",
        opt: ["Ephedrin", "Phenylephrin", "Vasopressin", "Milrinon"],
        korrekt: 0,
        erkl: "Ephedrin hebt Druck und Puls. Phenylephrin würde den Puls reflektorisch weiter senken."
      }
    },
    {
      id: "do-4", modul: "dosis", titel: "Lokalanästhetika: drei Eigenschaften", pruef: "offen",
      pruefnote: "pKa-Werte und Proteinbindung sind Lehrbuchwerte.",
      kern: "Der pKa bestimmt den Wirkbeginn, die Fettlöslichkeit die Potenz, die Proteinbindung die Dauer.",
      warum: "Lokalanästhetika sind schwache Basen. Die ungeladene Form durchdringt die Nervenhülle. Die geladene Form blockiert den Natriumkanal von innen. Je näher der pKa am pH des Gewebes liegt, desto schneller setzt die Wirkung ein.",
      praxis: [
        "Lidocain: schneller Beginn, mittlere Dauer. Bupivacain und Ropivacain: langsamer Beginn, lange Dauer.",
        "Entzündetes Gewebe ist sauer. Der geladene Anteil steigt, die Blockade wirkt schlecht.",
        "Dünne Fasern fallen zuerst aus: Sympathikus, Temperatur, Schmerz, Berührung, Motorik.",
        "Die Aufnahme ins Blut hängt vom Ort ab: interkostal am stärksten, dann kaudal, epidural, Plexus, subkutan.",
        "Amide baut die Leber ab. Ester bauen Esterasen im Plasma ab."
      ],
      zahlen: [
        { w: "7.9", t: "pKa Lidocain" },
        { w: "8.1", t: "pKa Bupivacain" },
        { w: "95 %", t: "Proteinbindung Bupivacain" }
      ],
      falle: "In einen Abszess infiltrieren und nachspritzen, weil die Wirkung ausbleibt. Die Dosis steigt, die Wirkung nicht.",
      quellen: ["miller2025", "last2026"],
      frage: {
        q: "Warum wirkt ein Lokalanästhetikum im entzündeten Gewebe schlecht?",
        opt: [
          "Das saure Gewebe erhöht den geladenen Anteil. Dieser dringt schlecht in den Nerv.",
          "Die Entzündung zerstört das Medikament.",
          "Die Nerven sind im entzündeten Gewebe dicker.",
          "Das Medikament bindet an Bakterien."
        ],
        korrekt: 0,
        erkl: "Im sauren Milieu liegt mehr Stoff geladen vor. Die geladene Form passiert die Nervenmembran kaum."
      }
    },
    {
      id: "do-5", modul: "dosis", titel: "Die motorische Endplatte", pruef: "offen",
      kern: "Succinylcholin erregt die Endplatte, bis sie verstummt. Alle anderen Relaxanzien besetzen den Rezeptor, ohne ihn zu erregen.",
      warum: "Der nichtdepolarisierende Block ist kompetitiv und zeigt Ermüdung im TOF. Der depolarisierende Block zeigt Faszikulationen und keine Ermüdung. Die Endplatte hat eine grosse Reserve: Die Zuckung nimmt erst ab, wenn rund drei Viertel der Rezeptoren besetzt sind.",
      praxis: [
        "Ermüdung im TOF ist das Zeichen des nichtdepolarisierenden Blocks. Der TOF-Quotient misst sie.",
        "Vier sichtbare Antworten schliessen eine relevante Restblockade nicht aus.",
        "Neostigmin hemmt die Cholinesterase. Mehr Acetylcholin verdrängt das Relaxans. Bei tiefem Block reicht das nicht.",
        "Sugammadex umhüllt Rocuronium und Vecuronium im Blut. Es wirkt in jeder Blocktiefe und nicht bei Cisatracurium.",
        "Succinylcholin hebt das Kalium um rund 0.5 mmol/l. Nach Verbrennung, Lähmung und langer Bettruhe droht ein gefährlicher Anstieg.",
        "Verstärker des Blocks: Narkosegase, Magnesium, Unterkühlung, Azidose."
      ],
      zahlen: [
        { w: "75 %", t: "Rezeptoren besetzt, bevor die Zuckung abnimmt" },
        { w: "+0.5 mmol/l", t: "Kalium nach Succinylcholin" }
      ],
      falle: "Magnesium bei Präeklampsie plus Relaxans in Standarddosis. Der Block hält deutlich länger.",
      quellen: ["miller2025", "asa_nmb2023", "fachinfo"],
      frage: {
        q: "Warum hebt Sugammadex einen Block mit Cisatracurium nicht auf?",
        opt: [
          "Es bindet allein Steroid-Relaxanzien wie Rocuronium und Vecuronium.",
          "Cisatracurium wirkt am Gehirn.",
          "Sugammadex wirkt allein bei flachem Block.",
          "Cisatracurium ist ein depolarisierendes Relaxans."
        ],
        korrekt: 0,
        erkl: "Sugammadex ist ein Ringmolekül, das zu Steroid-Relaxanzien passt. Cisatracurium gehört zu einer anderen Stoffklasse und braucht Neostigmin."
      }
    },

    /* ---------- S1: Herzanästhesie ---------- */
    {
      id: "hz-1", modul: "herz", titel: "Antikoagulation für die Herz-Lungen-Maschine", pruef: "abstract",
      pruefnote: "ACT-Ziel an der STS-Zusammenfassung geprüft, Protamin-Verhältnis an einer Sekundärquelle zur EACTS-Leitlinie. Die Heparindosis ist Lehrwissen.",
      kern: "Ohne volle Heparinwirkung gerinnt das Blut in der Maschine. Du gibst Heparin, misst die ACT und gibst den Start erst bei ausreichendem Wert frei.",
      warum: "Die Fremdoberfläche des Kreislaufs aktiviert die Gerinnung. Heparin verstärkt Antithrombin. Die ACT zeigt die Wirkung in Minuten am Bett.",
      praxis: [
        "Heparin 300 bis 400 IE/kg über einen sicher liegenden Zugang. Vor der Gabe Blut aspirieren.",
        "ACT 3 bis 5 Minuten nach der Gabe messen. Ziel: über 480 Sekunden.",
        "Ziel verfehlt: Heparin nachgeben. Bleibt die ACT tief, an Antithrombinmangel denken.",
        "Während der Maschine die ACT regelmässig wiederholen.",
        "Nach der Maschine Protamin langsam geben. Verhältnis zur Heparindosis unter 1 zu 1.",
        "Protamin löst Druckabfall, Lungenhochdruck und Anaphylaxie aus. Gabe laut ansagen."
      ],
      zahlen: [
        { w: "300-400 IE/kg", t: "Heparin" },
        { w: "> 480 s", t: "ACT vor dem Start" },
        { w: "< 1 : 1", t: "Protamin zu Heparin" }
      ],
      falle: "Protamin geben, solange die Sauger der Maschine laufen. Im Reservoir entstehen Gerinnsel.",
      quellen: ["sts_antikoag2018", "eacts_cpb2024", "eacts_pbm2024"],
      frage: {
        q: "Welcher ACT-Wert erlaubt den Start der Herz-Lungen-Maschine?",
        opt: ["Über 480 Sekunden", "Über 120 Sekunden", "Über 200 Sekunden", "Unter 100 Sekunden"],
        korrekt: 0,
        erkl: "Die STS/SCA/AmSECT-Leitlinie hält eine ACT über 480 Sekunden während der Maschine für angemessen."
      }
    },
    {
      id: "hz-2", modul: "herz", titel: "Abgang von der Herz-Lungen-Maschine", pruef: "offen",
      pruefnote: "Checkliste aus Lehrwissen. Einzelziele bitte an der EACTS-Leitlinie 2024 prüfen.",
      kern: "Der Abgang gelingt mit einer festen Liste: warm, beatmet, rhythmisch, gefüllt, gestützt.",
      warum: "Das Herz übernimmt nach einer Phase ohne Durchblutung wieder die volle Arbeit. Gefässweite und Pumpschwäche sind in dieser Phase häufig.",
      praxis: [
        "Temperatur im Ziel, Kalium, Kalzium, Hämoglobin und pH kontrolliert.",
        "Beatmung gestartet, Lunge entfaltet, Alarme aktiv.",
        "Sinusrhythmus oder Schrittmacher, Frequenz 70 bis 90.",
        "Echokardiografie: Füllung, Pumpfunktion, Klappen, Luft.",
        "Noradrenalin für Gefässweite und ein Inotropikum für Pumpschwäche vorbereitet.",
        "Fluss der Maschine schrittweise senken, Herz füllen, beobachten."
      ],
      zahlen: [
        { w: "≥ 36 °C", t: "Kerntemperatur" },
        { w: "70-90 /min", t: "Herzfrequenz" }
      ],
      falle: "Die Beatmung nach der Maschine nicht wieder starten. Die Sättigung fällt erst Minuten später.",
      quellen: ["eacts_cpb2024", "miller2025"],
      frage: {
        q: "Drei Minuten nach dem Abgang fällt die Sättigung. Das Herz pumpt gut. Was prüfst du zuerst?",
        opt: [
          "Ob die Beatmung läuft.",
          "Den Heparinspiegel.",
          "Die Körpertemperatur.",
          "Den Blutzucker."
        ],
        korrekt: 0,
        erkl: "Während der Maschine ruht die Beatmung. Der vergessene Neustart ist eine bekannte, vermeidbare Ursache."
      }
    },
    {
      id: "hz-3", modul: "herz", titel: "Blut sparen in der Herzchirurgie", pruef: "offen",
      pruefnote: "Leitlinien am Abstract gefunden. Einzelempfehlungen und die Transfusionsschwelle bitte am Volltext prüfen.",
      kern: "Drei Hebel senken den Bedarf an Fremdblut: Anämie vorher behandeln, Tranexamsäure geben, Gerinnung nach Messung ersetzen.",
      warum: "Blutung und Transfusion gehen in der Herzchirurgie mit mehr Komplikationen einher. Die Maschine verdünnt das Blut, verbraucht Gerinnungsfaktoren und aktiviert die Fibrinolyse.",
      praxis: [
        "Vor dem Eingriff Anämie und Eisenmangel suchen und behandeln.",
        "Tranexamsäure zur Operation geben. Dosis nach Klinikstandard. Hohe Dosen lösen Krampfanfälle aus.",
        "Maschinelle Autotransfusion einsetzen.",
        "Protamin knapp dosieren. Ein Überschuss hemmt die Gerinnung.",
        "Blutung nach Protamin: viskoelastischen Test durchführen und gezielt ersetzen.",
        "Erythrozyten restriktiv geben. Die Schwelle legt die Klinik fest."
      ],
      zahlen: [
        { w: "3", t: "Hebel: vorher, Antifibrinolyse, gezielter Ersatz" },
        { w: "70-80 g/l", t: "übliche restriktive Hb-Schwelle" }
      ],
      falle: "Plasma und Thrombozyten ohne Messung geben. Häufig behandelst du den falschen Mangel.",
      quellen: ["eacts_pbm2024", "eras_cardiac2024"],
      frage: {
        q: "Diffuse Blutung zehn Minuten nach Protamin. Was folgt?",
        opt: [
          "Viskoelastischer Test und gezielter Ersatz.",
          "Sofort die doppelte Protamindosis.",
          "Vier Einheiten Plasma ohne Messung.",
          "Abwarten für 30 Minuten."
        ],
        korrekt: 0,
        erkl: "Die Messung trennt Heparinrest, Fibrinogenmangel, Faktorenmangel und Plättchenstörung. Mehr Protamin verschlechtert die Gerinnung."
      }
    },
    {
      id: "hz-4", modul: "herz", titel: "Klappenfehler: Ziele für den Kreislauf", pruef: "offen",
      kern: "Stenosen brauchen Zeit und Druck: langsam, voll, eng. Insuffizienzen brauchen Vorwärtsfluss: schnell, voll, weit.",
      warum: "Bei der Aortenstenose lebt der verdickte Herzmuskel vom diastolischen Druck und von der Vorhofkontraktion. Bei Insuffizienzen wächst der Rückfluss mit hoher Nachlast und langer Diastole.",
      praxis: [
        "Aortenstenose: Sinusrhythmus halten, Frequenz 60 bis 80, Nachlast halten, Vorlast erhalten. Druckabfall sofort mit Phenylephrin oder Noradrenalin behandeln.",
        "Mitralstenose: Frequenz tief halten, Lungenhochdruck vermeiden. Hypoxie und Hyperkapnie meiden.",
        "Aorteninsuffizienz: Frequenz 80 bis 100, Nachlast senken, Bradykardie meiden.",
        "Mitralinsuffizienz: Frequenz normal bis hoch, Nachlast tief, Vorlast erhalten.",
        "Hypertrophe obstruktive Kardiomyopathie: wie Aortenstenose. Kein Inotropikum."
      ],
      zahlen: [
        { w: "60-80 /min", t: "Aortenstenose" },
        { w: "80-100 /min", t: "Aorteninsuffizienz" }
      ],
      falle: "Den Druckabfall bei Aortenstenose mit Ephedrin behandeln. Die Tachykardie verkürzt die Diastole, der Herzmuskel erhält weniger Blut.",
      quellen: ["miller2025", "aha2026"],
      frage: {
        q: "Schwere Aortenstenose, Druckabfall nach der Einleitung, Puls 64. Was gibst du?",
        opt: ["Phenylephrin", "Ephedrin", "Dobutamin", "Nitroglycerin"],
        korrekt: 0,
        erkl: "Phenylephrin hebt die Nachlast und damit den diastolischen Druck, ohne den Puls zu beschleunigen."
      }
    },

    /* ---------- S2: Neuroanästhesie ---------- */
    {
      id: "ne-1", modul: "neuro", titel: "Hirndruck und Durchblutung", pruef: "offen",
      pruefnote: "Schwellen der Brain Trauma Foundation aus dem Gedächtnis. Bitte am Original prüfen.",
      kern: "Der Schädel ist starr. Du steuerst den Hirndruck über das Blutvolumen im Kopf: CO2, venöser Abfluss, Narkosetiefe, Osmotherapie.",
      warum: "Der Perfusionsdruck des Gehirns ist der mittlere arterielle Druck minus Hirndruck. CO2 erweitert die Hirngefässe: Pro mmHg ändert sich die Durchblutung um rund 3 %.",
      praxis: [
        "Oberkörper 30 Grad hoch, Kopf gerade, Tubusband locker.",
        "CO2 im Normbereich halten. Hyperventilation allein kurz bei drohender Einklemmung.",
        "Tief genug führen. Husten und Pressen vermeiden.",
        "Propofol senkt die Hirndurchblutung. Narkosegase über 1 MAC steigern sie.",
        "Osmotherapie: Mannitol 0.25 bis 1 g/kg oder hypertones Kochsalz.",
        "Perfusionsdruck 60 bis 70 mmHg halten. Druckabfall und Hypoxie vermeiden."
      ],
      zahlen: [
        { w: "CPP = MAP − ICP", t: "Perfusionsdruck" },
        { w: "60-70 mmHg", t: "Ziel Perfusionsdruck" },
        { w: "22 mmHg", t: "Hirndruck: Schwelle zur Behandlung" }
      ],
      falle: "Lange Hyperventilation. Die Gefässe verengen sich, das Gehirn erhält zu wenig Blut.",
      quellen: ["btf2016", "miller2025"],
      frage: {
        q: "Hirndruck 25 mmHg, mittlerer arterieller Druck 75 mmHg. Wie hoch ist der Perfusionsdruck?",
        opt: ["50 mmHg, zu tief", "100 mmHg, zu hoch", "75 mmHg, im Ziel", "25 mmHg, im Ziel"],
        korrekt: 0,
        erkl: "75 minus 25 ergibt 50 mmHg. Das Ziel liegt bei 60 bis 70 mmHg. Du senkst den Hirndruck und hebst den arteriellen Druck."
      }
    },
    {
      id: "ne-2", modul: "neuro", titel: "Narkose zur Kraniotomie", pruef: "offen",
      kern: "Drei Ziele: ein entspanntes Gehirn für die Operation, ein stabiler Druck und ein rasches, ruhiges Erwachen für die neurologische Kontrolle.",
      warum: "Druckspitzen steigern Blutung und Schwellung. Druckabfälle gefährden die Durchblutung. Nach dem Eingriff zeigt allein die wache Person, ob eine Nachblutung vorliegt.",
      praxis: [
        "Einleitung ohne Druckspitze. Den Schmerzreiz der Kopfklemme mit Opioid oder Lokalanästhesie abfangen.",
        "Erhaltung mit Propofol und Remifentanil oder mit Gas unter 1 MAC.",
        "Arterielle Druckmessung. Nullpunkt auf Höhe des äusseren Gehörgangs.",
        "Sitzende Lagerung: Luftembolie überwachen. Ein plötzlicher CO2-Abfall ist das Warnzeichen.",
        "Ausleitung ohne Husten und ohne Druckspitze.",
        "Bleibt die Person schläfrig oder zeigt sie einen neuen Ausfall: Computertomografie."
      ],
      zahlen: [
        { w: "< 1 MAC", t: "Gas bei erhöhtem Hirndruck" },
        { w: "Gehörgang", t: "Nullpunkt der Druckmessung" }
      ],
      falle: "Verzögertes Erwachen den Narkosemitteln zuschreiben. Eine Nachblutung gehört zuerst ausgeschlossen.",
      quellen: ["miller2025"],
      frage: {
        q: "Sitzende Kraniotomie. Das endtidale CO2 fällt plötzlich, der Druck sinkt. Woran denkst du zuerst?",
        opt: ["Venöse Luftembolie", "Zu tiefe Narkose", "Hyperventilation durch das Gerät", "Unterkühlung"],
        korrekt: 0,
        erkl: "Luft in der Lungenstrombahn senkt den CO2-Transport in die Ausatemluft. Chirurgie informieren, Operationsfeld fluten, 100 % Sauerstoff, Kreislauf stützen."
      }
    },
    {
      id: "ne-3", modul: "neuro", titel: "Subarachnoidalblutung", pruef: "abstract",
      pruefnote: "Nimodipin-Empfehlung am Abstract der ESO-Leitlinie 2026 geprüft. Dosis und Blutdruckvorgehen sind Lehrwissen.",
      kern: "Bis das Aneurysma versorgt ist, verhinderst du die Nachblutung: keine Druckspitzen, keine Unterversorgung des Gehirns.",
      warum: "Die Wand des Aneurysmas trägt die Differenz aus arteriellem Druck und Hirndruck. Eine Druckspitze oder ein rascher Abfall des Hirndrucks führt zur Ruptur. Ab dem vierten Tag droht die verzögerte Ischämie.",
      praxis: [
        "Arterielle Druckmessung vor der Einleitung. Druckspitzen bei Laryngoskopie und Kopfklemme abfangen.",
        "Starke Hypertonie schrittweise senken. Hypotonie vermeiden.",
        "Nimodipin oral geben. Beide Leitlinien empfehlen es.",
        "Normales Blutvolumen anstreben, keine Überwässerung.",
        "Ruptur während des Eingriffs: Blut bereit, Druck nach Absprache kurz senken.",
        "Nach der Versorgung den Zieldruck mit dem Team neu festlegen."
      ],
      zahlen: [
        { w: "60 mg / 4 h", t: "Nimodipin oral" },
        { w: "21 Tage", t: "Dauer der Gabe" },
        { w: "Tag 4-14", t: "Zeitfenster der verzögerten Ischämie" }
      ],
      falle: "Nimodipin geben und den Druckabfall übersehen. Der Nutzen geht verloren, wenn die Hirndurchblutung sinkt.",
      quellen: ["eso_sah2026", "aha_sah2023"],
      frage: {
        q: "Welche Massnahme empfehlen die Leitlinien mit hoher Evidenz nach einer aneurysmatischen Subarachnoidalblutung?",
        opt: ["Nimodipin oral", "Hypervolämie als Prophylaxe", "Dauerhafte Hyperventilation", "Kortison in hoher Dosis"],
        korrekt: 0,
        erkl: "Die ESO-Leitlinie 2026 empfiehlt orales Nimodipin auf Basis hoher Evidenz. Hypervolämie zur Vorbeugung gilt als überholt."
      }
    },
    {
      id: "ne-4", modul: "neuro", titel: "Thrombektomie beim Hirnschlag", pruef: "abstract",
      pruefnote: "SEGA-Ergebnis am Abstract geprüft. Das Blutdruckziel ist Lehrwissen und klinikabhängig.",
      kern: "Die Narkoseform darf nichts verzögern. Vollnarkose ist der Sedation nicht unterlegen, solange der Blutdruck hält.",
      warum: "Die SEGA-Studie verglich 2025 an 260 Personen Vollnarkose und Sedation. Das funktionelle Ergebnis nach 90 Tagen fiel unter Vollnarkose eher besser aus: Odds Ratio 1.22, Wahrscheinlichkeit der Überlegenheit 81 %.",
      praxis: [
        "Entscheid in Sekunden. Unruhe, Erbrechen, tiefes Bewusstsein: Vollnarkose.",
        "Einleitung auf dem Angiografietisch. Das Team steht bei Ankunft bereit.",
        "Blutdruck bis zur Wiedereröffnung halten. Jeder Abfall wird sofort behandelt.",
        "CO2 und Sauerstoff im Normbereich.",
        "Nach der Wiedereröffnung das Druckziel mit der Neuroradiologie neu festlegen.",
        "Rasches Erwachen für die neurologische Kontrolle planen."
      ],
      zahlen: [
        { w: "81 %", t: "Wahrscheinlichkeit: Vollnarkose überlegen (SEGA)" },
        { w: "260", t: "Personen randomisiert" },
        { w: "140-180 mmHg", t: "üblicher systolischer Zielbereich vor Wiedereröffnung" }
      ],
      falle: "Druckabfall bei der Einleitung. Das Gewebe hinter dem Verschluss lebt vom Druck in den Umgehungsgefässen.",
      quellen: ["sega2025"],
      frage: {
        q: "Was zeigte die SEGA-Studie 2025?",
        opt: [
          "Unter Vollnarkose war das Ergebnis nach 90 Tagen eher besser als unter Sedation.",
          "Vollnarkose verdoppelte die Sterblichkeit.",
          "Sedation führte zu doppelt so vielen Wiedereröffnungen.",
          "Die Narkoseform bestimmte die Zeit bis zur Leistenpunktion."
        ],
        korrekt: 0,
        erkl: "Die Verteilung der Rankin-Skala verschob sich zugunsten der Vollnarkose: Odds Ratio 1.22 mit breitem Unsicherheitsbereich, Wahrscheinlichkeit der Überlegenheit 81 %."
      }
    },

    /* ---------- S3: Geburtshilfe ---------- */
    {
      id: "gb-1", modul: "geburt", titel: "Die Schwangere: Hohlvene und Atemweg", pruef: "abstract",
      pruefnote: "Manuelle Verlagerung der Gebärmutter am ERC-Text geprüft. Zeitfenster der Entbindung an einer Sekundärquelle. Physiologische Werte sind Lehrwissen.",
      kern: "Ab der 20. Woche drückt die Gebärmutter in Rückenlage auf die Hohlvene. Der Atemweg ist enger, die Sauerstoffreserve kleiner. Beides planst du ein.",
      warum: "Der Druck auf die Hohlvene senkt den Rückstrom zum Herzen. Die Sauerstoffreserve der Lunge sinkt um rund ein Fünftel, der Verbrauch steigt. Die Schleimhäute sind geschwollen, der Magen entleert sich unter der Geburt verzögert.",
      praxis: [
        "Gebärmutter nach links verlagern: Keil unter die rechte Hüfte oder von Hand.",
        "Regionalanästhesie bevorzugen.",
        "Vollnarkose: sorgfältig präoxygenieren, Blitzeinleitung, Videolaryngoskop, kleinerer Tubus.",
        "Dosis der Spinalanästhesie und Gasbedarf liegen tiefer als ausserhalb der Schwangerschaft.",
        "Kreislaufstillstand: Gebärmutter von Hand nach links schieben. Die Entbindung früh einleiten, Ziel innert 5 Minuten."
      ],
      zahlen: [
        { w: "20. Woche", t: "ab hier Hohlvenenkompression" },
        { w: "-20 %", t: "Sauerstoffreserve der Lunge" },
        { w: "5 min", t: "Ziel bis zur Entbindung im Stillstand" }
      ],
      falle: "Herzdruckmassage in Rückenlage ohne Verlagerung der Gebärmutter. Es fliesst kaum Blut zum Herzen zurück.",
      quellen: ["erc2025", "miller2025"],
      frage: {
        q: "Kreislaufstillstand in der 32. Schwangerschaftswoche. Was kommt zur üblichen Reanimation hinzu?",
        opt: [
          "Gebärmutter von Hand nach links verlagern und die Notsectio vorbereiten.",
          "Die Frau auf den Bauch drehen.",
          "Auf Adrenalin verzichten.",
          "Die Herzdruckmassage am Oberbauch ausführen."
        ],
        korrekt: 0,
        erkl: "Die ERC-Leitlinie 2025 empfiehlt die manuelle Verlagerung der Gebärmutter nach links. Die frühe Entbindung verbessert den Rückstrom und die Chance für Mutter und Kind."
      }
    },
    {
      id: "gb-2", modul: "geburt", titel: "Sectio in Spinalanästhesie", pruef: "abstract",
      pruefnote: "Stellung von Phenylephrin am Abstract der Netzwerk-Metaanalyse 2026 geprüft. Zahlen des Konsensus 2018 aus dem Gedächtnis.",
      kern: "Der Druckabfall nach der Spinalanästhesie ist die Regel. Du beugst mit einer Phenylephrin-Infusion ab der Injektion vor.",
      warum: "Der Sympathikusblock weitet die Gefässe, die Gebärmutter drückt auf die Hohlvene. Tiefer Druck führt zu Übelkeit bei der Mutter und senkt die Durchblutung der Plazenta. Leitlinien nennen die Phenylephrin-Infusion als Mittel der Wahl.",
      praxis: [
        "Phenylephrin als Infusion mit der Spinalanästhesie starten und nach Druck anpassen.",
        "Ziel: systolischer Druck bei mindestens 90 % des Ausgangswerts.",
        "Infusion parallel zur Spinalanästhesie rasch einlaufen lassen.",
        "Gebärmutter nach links verlagern.",
        "Bradykardie mit Druckabfall: Ephedrin oder ein Anticholinergikum.",
        "Blockhöhe vor dem Schnitt prüfen und dokumentieren."
      ],
      zahlen: [
        { w: "≥ 90 %", t: "des systolischen Ausgangsdrucks" },
        { w: "25-50 µg/min", t: "Startbereich Phenylephrin" },
        { w: "Th4", t: "Blockhöhe für die Sectio" }
      ],
      falle: "Schmerzangaben während der Sectio als Druckgefühl abtun. Nimm sie ernst: nachdosieren, Analgesie ergänzen, Vollnarkose anbieten.",
      quellen: ["cs_vasopressor2026", "kinsella2018"],
      frage: {
        q: "Wie beugst du dem Druckabfall bei einer geplanten Sectio in Spinalanästhesie vor?",
        opt: [
          "Phenylephrin-Infusion ab der Spinalanästhesie.",
          "Zwei Liter Infusion eine Stunde vorher, ohne Vasopressor.",
          "Kopftieflage ohne weitere Massnahme.",
          "Abwarten und erst bei Übelkeit handeln."
        ],
        korrekt: 0,
        erkl: "Die vorbeugende Phenylephrin-Infusion ist in Leitlinien das Mittel der Wahl. Flüssigkeit allein verhindert den Abfall nicht."
      }
    },
    {
      id: "gb-3", modul: "geburt", titel: "Blutung nach der Geburt", pruef: "text",
      pruefnote: "Definition, Bündel und Zeitfenster der Tranexamsäure am Text geprüft. Fibrinogen-Schwelle bitte am Original gegenprüfen.",
      kern: "Blutverlust messen, nicht schätzen. Ab 500 ml startet ein festes Bündel, alle Schritte ohne Verzögerung.",
      warum: "Das Auge unterschätzt den Blutverlust. Jede Verzögerung verschlimmert die Blutung. WHO, FIGO und ICM definieren die Blutung seit 2025 ab 500 ml oder ab 300 ml mit auffälligen Kreislaufzeichen.",
      praxis: [
        "Blutverlust objektiv messen: Auffangbeutel und Waage.",
        "Bündel starten: Uterusmassage, Uterotonikum, Tranexamsäure, Infusion, Untersuchung der Ursache, Eskalation.",
        "Tranexamsäure 1 g i.v. innert 3 Stunden nach Diagnose.",
        "Ursachen prüfen: Tonus, Verletzung, Plazentareste, Gerinnung.",
        "Fibrinogen früh messen und bei tiefem Wert ersetzen.",
        "Zwei grosse Zugänge, Wärme, Kalzium, Blutprodukte bestellen."
      ],
      zahlen: [
        { w: "≥ 500 ml", t: "Diagnose" },
        { w: "≥ 300 ml", t: "mit auffälligen Kreislaufzeichen" },
        { w: "3 h", t: "Zeitfenster Tranexamsäure" },
        { w: "< 2 g/l", t: "Fibrinogen: früh ersetzen" }
      ],
      falle: "Auf den Hämoglobinwert warten. Er hinkt dem Blutverlust hinterher.",
      quellen: ["who_pph2025", "pph_pbm2026"],
      frage: {
        q: "Ab wann gilt nach WHO, FIGO und ICM 2025 eine Blutung nach der Geburt als behandlungspflichtig?",
        opt: [
          "Ab 500 ml oder ab 300 ml mit auffälligen Kreislaufzeichen.",
          "Ab 1500 ml.",
          "Erst bei einem Hämoglobin unter 70 g/l.",
          "Erst bei Bewusstseinstrübung."
        ],
        korrekt: 0,
        erkl: "Die tiefere Schwelle soll die Behandlung früher auslösen. Das Bündel läuft ab Diagnose ohne Verzögerung."
      }
    },
    {
      id: "gb-4", modul: "geburt", titel: "Präeklampsie und Eklampsie", pruef: "offen",
      pruefnote: "Dosierungen und Schwellen sind Lehrbuch- und Fachinformationswerte.",
      kern: "Magnesium verhindert und beendet den eklamptischen Krampf. Schwere Hypertonie senkst du innert Minuten. Die Thrombozyten bestimmen das Regionalverfahren.",
      warum: "Die Präeklampsie schädigt Gefässe in allen Organen. Hirnblutung und Krampf sind die tödlichen Folgen. Der Atemweg ist stärker geschwollen als in der normalen Schwangerschaft.",
      praxis: [
        "Magnesiumsulfat 4 g i.v. über 15 bis 20 Minuten, danach 1 g pro Stunde.",
        "Überwachen: Kniesehnenreflex, Atemfrequenz, Urinmenge. Gegenmittel ist Kalzium.",
        "Blutdruck ab 160/110 mmHg rasch senken, zum Beispiel mit Labetalol oder Urapidil.",
        "Thrombozyten und ihren Verlauf vor einer rückenmarksnahen Punktion prüfen.",
        "Vollnarkose: Druckspitze bei der Laryngoskopie abfangen, kleineren Tubus wählen.",
        "Magnesium verlängert die Wirkung der Relaxanzien. TOF messen."
      ],
      zahlen: [
        { w: "4 g", t: "Magnesium als Startdosis" },
        { w: "1 g/h", t: "Magnesium als Erhaltung" },
        { w: "≥ 160/110", t: "mmHg: rasch senken" }
      ],
      falle: "Den eklamptischen Krampf mit einem Benzodiazepin behandeln und das Magnesium weglassen.",
      quellen: ["miller2025", "fachinfo"],
      frage: {
        q: "Unter Magnesium fehlt der Kniesehnenreflex, die Atemfrequenz beträgt 9 pro Minute. Was tust du?",
        opt: [
          "Magnesium stoppen und Kalzium geben.",
          "Die Magnesiumrate verdoppeln.",
          "Ein Benzodiazepin geben.",
          "Abwarten bis zur nächsten Kontrolle."
        ],
        korrekt: 0,
        erkl: "Reflexverlust und Atemdepression zeigen eine Überdosierung. Kalzium hebt die Wirkung von Magnesium an der Endplatte auf."
      }
    },

    /* ---------- S4: Schockraum ---------- */
    {
      id: "sr-1", modul: "schock", titel: "Reihenfolge im Schockraum: xABCDE", pruef: "abstract",
      pruefnote: "Änderung der 11. ATLS-Auflage an Abstract und Zusammenfassung geprüft.",
      kern: "Zuerst stoppst du die Blutung, die in Minuten tötet. Danach folgen Atemweg, Atmung, Kreislauf, Neurologie, Entkleiden.",
      warum: "Die 11. ATLS-Auflage von 2025 stellt die Kontrolle der lebensbedrohlichen äusseren Blutung vor den Atemweg. Unkontrollierte Blutung ist eine führende vermeidbare Todesursache nach Trauma.",
      praxis: [
        "x: Tourniquet, Wundtamponade, Beckengurt.",
        "A: Atemweg mit Schutz der Halswirbelsäule. B: Spannungspneumothorax entlasten.",
        "C: zwei grosse Zugänge, Blutprodukte vor Kristalloid, Ultraschall von Bauch und Brust.",
        "D: Bewusstsein und Pupillen vor jeder Narkose dokumentieren.",
        "E: entkleiden, untersuchen, wärmen.",
        "Rollen vor der Ankunft verteilen. Anweisungen laut bestätigen."
      ],
      zahlen: [
        { w: "x vor A", t: "Blutung vor Atemweg" },
        { w: "GCS", t: "vor der Narkose erheben" }
      ],
      falle: "Intubieren, bevor Bewusstsein und Pupillen dokumentiert sind. Der neurologische Ausgangsbefund ist verloren.",
      quellen: ["atls11", "trauma_eu2023"],
      frage: {
        q: "Wofür steht das x in xABCDE?",
        opt: [
          "Für die Kontrolle der lebensbedrohlichen äusseren Blutung vor dem Atemweg.",
          "Für das Röntgen des Thorax.",
          "Für die Kreuzprobe.",
          "Für die Extubation."
        ],
        korrekt: 0,
        erkl: "Das x steht für «exsanguinating haemorrhage». Die Blutstillung mit Tourniquet, Tamponade und Beckengurt kommt zuerst."
      }
    },
    {
      id: "sr-2", modul: "schock", titel: "Notfallnarkose beim instabilen Menschen", pruef: "abstract",
      pruefnote: "Studienzahlen an Abstract und Zusammenfassung geprüft.",
      kern: "Die Einleitung ist beim kritisch kranken Menschen der gefährlichste Moment. Du stützt zuerst den Kreislauf und senkst die Dosis.",
      warum: "Die Narkose nimmt den Sympathikusantrieb, die Überdruckbeatmung senkt den Rückstrom. Eine Studie von 2025 fand zwischen Ketamin und Etomidat keinen Unterschied bei der Sterblichkeit: 28.1 gegen 29.1 %. Unter Ketamin trat häufiger ein Kreislaufkollaps auf.",
      praxis: [
        "Vor der Einleitung: Volumen oder Blut läuft, Vasopressor ist angeschlossen.",
        "Hypnotikum: Etomidat oder Ketamin in reduzierter Dosis.",
        "Relaxans in voller Dosis geben und bei langsamem Kreislauf länger warten.",
        "Präoxygenierung mit nichtinvasiver Beatmung, sofern nichts dagegen spricht.",
        "Nach der Intubation kleine Atemzüge und tiefer PEEP bei Volumenmangel.",
        "Plan für den gescheiterten Atemweg laut ansagen."
      ],
      zahlen: [
        { w: "28.1 vs 29.1 %", t: "Sterblichkeit Ketamin gegen Etomidat" },
        { w: "+5.1 Punkte", t: "Kreislaufkollaps unter Ketamin" },
        { w: "9.1 vs 18.5 %", t: "Hypoxämie: NIV gegen Maske" }
      ],
      falle: "Ketamin für kreislaufneutral halten. Im erschöpften Schock fällt der Druck auch unter Ketamin.",
      quellen: ["rsi2025", "induction_nma2026", "preoxi2024", "sccm_rsi2023"],
      frage: {
        q: "Was zeigte der Vergleich von Ketamin und Etomidat bei kritisch kranken Erwachsenen 2025?",
        opt: [
          "Gleiche Sterblichkeit, mehr Kreislaufkollaps unter Ketamin.",
          "Halbierte Sterblichkeit unter Ketamin.",
          "Doppelte Sterblichkeit unter Etomidat.",
          "Mehr gescheiterte Intubationen unter Etomidat."
        ],
        korrekt: 0,
        erkl: "Tod bis Tag 28: 28.1 % unter Ketamin, 29.1 % unter Etomidat. Der Kreislaufkollaps war unter Ketamin um 5.1 Prozentpunkte häufiger."
      }
    },
    {
      id: "sr-3", modul: "schock", titel: "Atemweg im Schockraum", pruef: "offen",
      pruefnote: "Erfolgsraten der DEVICE-Studie aus dem Gedächtnis. Bitte am Original prüfen.",
      kern: "Erster Versuch, bestes Gerät, erfahrenste Person. Videolaryngoskop und Bougie liegen bereit, die Halswirbelsäule bleibt von Hand stabilisiert.",
      warum: "Hypoxie, tiefer Druck und Azidose lassen keine Reserve für einen zweiten Versuch. Bei kritisch kranken Erwachsenen gelang die Intubation im ersten Versuch mit dem Videolaryngoskop häufiger.",
      praxis: [
        "Gründe für die Intubation: tiefes Bewusstsein, verlegter Atemweg, Hypoxie trotz Sauerstoff, erschöpfter Schock.",
        "Halskrause vorn öffnen. Eine zweite Person stabilisiert den Kopf von Hand.",
        "Videolaryngoskop als erstes Gerät, Bougie in der Hand.",
        "Zwei Absaugungen bei Blut und Erbrochenem.",
        "Kapnografie zur Lagekontrolle, auch im Kreislaufstillstand.",
        "Thoraxtrauma: Nach dem Start der Überdruckbeatmung auf Spannungspneumothorax achten."
      ],
      zahlen: [
        { w: "GCS ≤ 8", t: "Schutzreflexe unsicher" },
        { w: "85 vs 71 %", t: "Erfolg im ersten Versuch: Video gegen direkt (DEVICE)" }
      ],
      falle: "Den Druckabfall nach der Intubation beim Thoraxtrauma der Narkose zuschreiben. Zuerst den Spannungspneumothorax ausschliessen.",
      quellen: ["device2023", "sccm_rsi2023", "das2025"],
      frage: {
        q: "Thoraxtrauma. Nach der Intubation fällt der Druck, der Beatmungsdruck steigt, rechts fehlt das Atemgeräusch. Was tust du?",
        opt: [
          "Den Spannungspneumothorax sofort entlasten.",
          "Die Narkose vertiefen.",
          "Den PEEP erhöhen.",
          "Ein Röntgenbild abwarten."
        ],
        korrekt: 0,
        erkl: "Überdruckbeatmung macht aus einem Pneumothorax einen Spannungspneumothorax. Die Entlastung ist die Therapie und duldet keinen Aufschub."
      }
    },
    {
      id: "sr-4", modul: "schock", titel: "Schädel-Hirn-Trauma: die ersten Stunden", pruef: "offen",
      pruefnote: "Thrombozytenziel am Text der europäischen Leitlinie geprüft. Druckschwellen aus dem Gedächtnis, bitte am Original prüfen.",
      kern: "Ein einziger Druckabfall oder Sättigungsabfall verschlechtert die Prognose. Du hältst Druck, Sauerstoff und CO2 im Ziel bis zur Operation.",
      warum: "Das verletzte Gehirn verliert die Fähigkeit, seine Durchblutung selbst zu regeln. Sie folgt dann direkt dem Blutdruck.",
      praxis: [
        "Systolischen Druck über 100 bis 110 mmHg halten.",
        "Polytrauma mit schwerem Schädel-Hirn-Trauma: mittlerer Druck von mindestens 80 mmHg. Keine permissive Hypotonie.",
        "Sättigung und CO2 im Normbereich halten.",
        "Zeichen der Einklemmung: Osmotherapie, kurze Hyperventilation, sofortige Bildgebung und Operation.",
        "Thrombozyten über 100 G/l halten. Gerinnungshemmer aufheben.",
        "Oberkörper hoch lagern. Bei unklarer Wirbelsäule das ganze Bett kippen."
      ],
      zahlen: [
        { w: "≥ 110 mmHg", t: "systolisch, je nach Alter ab 100" },
        { w: "MAP ≥ 80", t: "mmHg bei Polytrauma mit schwerem Schädel-Hirn-Trauma" },
        { w: "> 100 G/l", t: "Thrombozyten" }
      ],
      falle: "Permissive Hypotonie bei Polytrauma mit Schädel-Hirn-Trauma. Das Konzept gilt für diese Gruppe nicht.",
      quellen: ["btf2016", "trauma_eu2023"],
      frage: {
        q: "Polytrauma mit Beckenblutung und schwerem Schädel-Hirn-Trauma. Welches Druckziel gilt?",
        opt: [
          "Mittlerer arterieller Druck von mindestens 80 mmHg.",
          "Systolisch 80 bis 90 mmHg bis zur Blutstillung.",
          "Systolisch unter 70 mmHg.",
          "Kein Ziel, allein die Blutstillung zählt."
        ],
        korrekt: 0,
        erkl: "Das Gehirn braucht Perfusionsdruck. Die permissive Hypotonie gilt für Personen ohne Schädel-Hirn-Trauma und ohne Rückenmarkverletzung."
      }
    },

    /* ---------- S5: Polytrauma ---------- */
    {
      id: "tr-1", modul: "trauma", titel: "Blutung: Druck tief halten, bis sie steht", pruef: "text",
      pruefnote: "Druckziel und Kriterien der Damage-Control-Chirurgie am Leitlinientext geprüft. Das Ziel bei Schädel-Hirn-Trauma bitte am Original gegenprüfen.",
      kern: "Bis zur Blutstillung reicht ein systolischer Druck von 80 bis 90 mmHg. Mehr Druck und mehr Kristalloid spülen Gerinnsel weg.",
      warum: "Jeder Liter Kristalloid verdünnt Gerinnungsfaktoren und kühlt aus. Die europäische Leitlinie stützt eine zurückhaltende Volumengabe mit reduziertem Druckziel bei Personen ohne Schädel-Hirn-Trauma und ohne Rückenmarkverletzung.",
      praxis: [
        "Ziel systolisch 80 bis 90 mmHg bis zur Blutstillung.",
        "Ausnahme: Schädel-Hirn-Trauma und Rückenmarkverletzung brauchen höheren Druck.",
        "Vorsicht bei alten Menschen und bei chronischer Hypertonie.",
        "Blutprodukte vor Kristalloid.",
        "Zeit bis zur Blutstillung verkürzen: Operation oder Angiografie.",
        "Damage-Control-Chirurgie bei Schock, anhaltender Blutung, Gerinnungsstörung, Unterkühlung, Azidose."
      ],
      zahlen: [
        { w: "80-90 mmHg", t: "systolisch bis zur Blutstillung" },
        { w: "MAP ≥ 80", t: "mmHg bei schwerem Schädel-Hirn-Trauma" }
      ],
      falle: "Den Druck vor der Blutstillung normalisieren. Die Blutung nimmt zu.",
      quellen: ["trauma_eu2023", "atls11"],
      frage: {
        q: "Beckenfraktur, wach, kein Schädel-Hirn-Trauma, systolisch 85 mmHg. Was tust du?",
        opt: [
          "Den Druck akzeptieren, Blutprodukte geben, die Blutstillung beschleunigen.",
          "Zwei Liter Kristalloid im Schuss bis systolisch 130 mmHg.",
          "Noradrenalin bis zu einem Normaldruck.",
          "Abwarten ohne Massnahme."
        ],
        korrekt: 0,
        erkl: "80 bis 90 mmHg reichen bis zur Blutstillung, solange Gehirn und Rückenmark unverletzt sind."
      }
    },
    {
      id: "tr-2", modul: "trauma", titel: "Gerinnung im Trauma", pruef: "text",
      pruefnote: "Tranexamsäure, Fibrinogen, Thrombozyten und Kalzium am Leitlinientext geprüft. Plasma-Verhältnis, zweite Gabe der Tranexamsäure und Häufigkeit der Gerinnungsstörung bitte am Original gegenprüfen.",
      kern: "Jede dritte schwer verletzte Person erreicht die Klinik mit gestörter Gerinnung. Du behandelst ab der ersten Minute.",
      warum: "Gewebeschaden und Schock lösen eine eigene Gerinnungsstörung aus. Fibrinogen fällt als erster Faktor kritisch ab. Ein systematisches Vorgehen senkt die Zahl vermeidbarer Todesfälle.",
      praxis: [
        "Tranexamsäure 1 g über 10 Minuten, so früh wie möglich und innert 3 Stunden. Danach 1 g über 8 Stunden.",
        "Gerinnung früh und wiederholt messen: Labor, viskoelastischer Test oder beides.",
        "Fibrinogen von 1.5 g/l oder tiefer: 3 bis 4 g Fibrinogen.",
        "Zu Beginn Plasma und Erythrozyten mindestens im Verhältnis 1 zu 2 oder Fibrinogen plus Erythrozyten.",
        "Thrombozyten über 50 G/l, bei Schädel-Hirn-Trauma über 100 G/l.",
        "Ionisiertes Kalzium im Normbereich halten und mit Kalziumchlorid ersetzen."
      ],
      zahlen: [
        { w: "1 g / 10 min", t: "Tranexamsäure innert 3 h" },
        { w: "≤ 1.5 g/l", t: "Fibrinogen: 3 bis 4 g geben" },
        { w: "> 50 G/l", t: "Thrombozyten" },
        { w: "1.1-1.3 mmol/l", t: "ionisiertes Kalzium" }
      ],
      falle: "Tranexamsäure später als drei Stunden nach dem Unfall starten. Der Nutzen ist dann nicht mehr belegt.",
      quellen: ["trauma_eu2023"],
      frage: {
        q: "Massivblutung, Fibrinogen 1.2 g/l. Was gibst du?",
        opt: ["3 bis 4 g Fibrinogen", "0.5 g Fibrinogen", "Vitamin K", "Nichts, der Wert ist normal"],
        korrekt: 0,
        erkl: "Die europäische Leitlinie empfiehlt den Ersatz ab 1.5 g/l und schlägt eine Startdosis von 3 bis 4 g vor."
      }
    },
    {
      id: "tr-3", modul: "trauma", titel: "Kälte, Säure, Gerinnung und das Kalzium", pruef: "text",
      pruefnote: "Wärmemassnahmen und Kalziumbereich am Leitlinientext geprüft. Der Messtakt ist Lehrwissen.",
      kern: "Kälte, Säure und gestörte Gerinnung verstärken sich gegenseitig. Tiefes Kalzium ist der vierte Faktor.",
      warum: "Gerinnungsenzyme arbeiten bei tiefer Temperatur und tiefem pH langsamer. Zitrat in den Blutprodukten bindet Kalzium. Ohne Kalzium arbeitet weder die Gerinnung noch der Herzmuskel.",
      praxis: [
        "Temperatur ab der Ankunft messen.",
        "Nasse Kleider entfernen, Raum heizen, Warmluft einsetzen.",
        "Infusionen und Blutprodukte über einen Wärmer geben.",
        "Azidose über ihre Ursache behandeln: Blutung stoppen, Durchblutung herstellen.",
        "Ionisiertes Kalzium bei jeder Blutgasanalyse prüfen und ersetzen.",
        "Laktat und Basendefizit zeigen den Verlauf."
      ],
      zahlen: [
        { w: "1.1-1.3 mmol/l", t: "ionisiertes Kalzium" },
        { w: "≥ 36 °C", t: "Kerntemperatur als Ziel" }
      ],
      falle: "Kalte Erythrozyten unter Druck ohne Wärmer geben. Die Kerntemperatur fällt mit jeder Einheit.",
      quellen: ["trauma_eu2023"],
      frage: {
        q: "Warum fällt das ionisierte Kalzium bei einer Massivtransfusion?",
        opt: [
          "Zitrat in den Blutprodukten bindet Kalzium.",
          "Die Niere scheidet mehr Kalzium aus.",
          "Erythrozyten nehmen Kalzium auf.",
          "Tranexamsäure verbraucht Kalzium."
        ],
        korrekt: 0,
        erkl: "Zitrat hält Blutprodukte ungerinnbar, indem es Kalzium bindet. Bei rascher Transfusion kommt die Leber mit dem Abbau nicht nach."
      }
    },
    {
      id: "tr-4", modul: "trauma", titel: "Narkose beim Polytrauma", pruef: "offen",
      kern: "Die Narkose dient der Blutstillung. Du hältst sie flach genug für den Kreislauf, tief genug gegen Wachheit und führst parallel die Transfusion.",
      warum: "Im Schock sinkt der Bedarf an Narkosemitteln stark. Zugleich ist das Risiko für Wachheit bei Traumanarkosen erhöht, weil Dosen aus Sorge um den Kreislauf zu klein ausfallen.",
      praxis: [
        "Erhaltung in kleinen Schritten: Ketamin, Opioid titriert, Gas tief dosiert. EEG anschliessen, wenn es ohne Verzögerung geht.",
        "Beatmung mit kleinen Atemzügen und tiefem PEEP, solange Volumen fehlt.",
        "Zugänge oberhalb des Zwerchfells bei Blutung in Bauch oder Becken.",
        "Arterielle Druckmessung früh legen, ohne die Blutstillung zu verzögern.",
        "Eine Person führt allein Blutprodukte und Dokumentation.",
        "Blutgasanalyse im festen Takt: Hämoglobin, Laktat, Kalzium, Kalium."
      ],
      zahlen: [
        { w: "15-30 min", t: "Takt der Blutgasanalyse" },
        { w: "1 Person", t: "allein für Blutprodukte" }
      ],
      falle: "Zugänge am Bein bei Becken- oder Bauchblutung. Das Volumen fliesst in das Blutungsgebiet.",
      quellen: ["trauma_eu2023", "miller2025"],
      frage: {
        q: "Blutung im Becken. Wo legst du die grossen Zugänge?",
        opt: ["Oberhalb des Zwerchfells: Arm oder Hals", "In die Leistenvene", "Am Fussrücken", "Der Ort spielt keine Rolle"],
        korrekt: 0,
        erkl: "Volumen aus einem Zugang unterhalb der Blutung erreicht das Herz nicht sicher. Arm und obere Hohlvene liegen stromabwärts der Verletzung."
      }
    }
  );

  /* ---------- Medikamente: Ergänzungen ---------- */
  var M = I.medikamente;
  M.liste.push(
    { name: "Remimazolam", gruppe: "Hypnotika", dosis: "Sedation 5 mg, Nachdosis 2.5 mg. Narkose nach Fachinformation", beginn: "1-2 min", dauer: "10-20 min", merke: "Abbau durch Esterasen. Mit Flumazenil aufhebbar." },
    { name: "Dexmedetomidin", gruppe: "Hypnotika", dosis: "0.2-1.4 µg/kg/h", beginn: "10-15 min", dauer: "", merke: "Sedation mit Weckbarkeit. Bradykardie und Druckabfall." },
    { name: "Dobutamin", gruppe: "Kreislauf", dosis: "2-10 µg/kg/min", beginn: "1-2 min", dauer: "Minuten", merke: "Mehr Auswurf, weitere Gefässe. Tachykardie." },
    { name: "Vasopressin", gruppe: "Kreislauf", dosis: "0.01-0.04 IE/min", beginn: "Minuten", dauer: "", merke: "Reserve bei Gefässweite trotz Noradrenalin." },
    { name: "Tranexamsäure", gruppe: "Gerinnung", dosis: "1 g über 10 min", beginn: "Minuten", dauer: "", merke: "Trauma und Blutung nach der Geburt: innert 3 Stunden." },
    { name: "Heparin", gruppe: "Gerinnung", dosis: "300-400 IE/kg vor der Herz-Lungen-Maschine", beginn: "3-5 min", dauer: "", merke: "ACT über 480 Sekunden vor dem Start." },
    { name: "Protamin", gruppe: "Gerinnung", dosis: "unter 1 mg pro 100 IE Heparin, langsam", beginn: "Minuten", dauer: "", merke: "Druckabfall und Anaphylaxie. Überschuss hemmt die Gerinnung." },
    { name: "Fibrinogen", gruppe: "Gerinnung", dosis: "3-4 g bei Blutung und tiefem Wert", beginn: "sofort", dauer: "", merke: "Fällt bei Blutung als erster Faktor kritisch ab." },
    { name: "Kalziumchlorid", gruppe: "Gerinnung", dosis: "1 g langsam i.v., nach Messwert", beginn: "sofort", dauer: "", merke: "Bei Massivtransfusion. Ziel 1.1 bis 1.3 mmol/l." },
    { name: "Magnesiumsulfat", gruppe: "Spezial", dosis: "4 g über 15-20 min, danach 1 g/h", beginn: "Minuten", dauer: "", merke: "Eklampsie. Verlängert Relaxanzien. Gegenmittel Kalzium." },
    { name: "Oxytocin", gruppe: "Spezial", dosis: "3-5 IE langsam i.v., danach Infusion", beginn: "1 min", dauer: "kurz", merke: "Rasche Gabe senkt den Druck." },
    { name: "Mannitol", gruppe: "Spezial", dosis: "0.25-1 g/kg über 15-20 min", beginn: "15-30 min", dauer: "Stunden", merke: "Senkt den Hirndruck. Urinmenge und Elektrolyte verfolgen." },
    { name: "Nimodipin", gruppe: "Spezial", dosis: "60 mg oral alle 4 h", beginn: "", dauer: "", merke: "Nach Subarachnoidalblutung. Druckabfall beachten." }
  );
  M.quellen.push("trauma_eu2023", "eacts_pbm2024", "who_pph2025");
})();
