/*
  Kernwissen Anästhesie: Inhalte.
  Diese Datei enthält alle Fachinhalte. Code steht in app.js.
  Wer Inhalte pflegt, ändert allein diese Datei.

  Prüfstatus je Karte (Feld pruef):
    "text"     Kernzahlen am Originaltext der Quelle geprüft
    "abstract" Aussagen am Abstract oder an einer Zusammenfassung geprüft
    "offen"    Lehrwissen, Zahlen noch nicht am Original geprüft
*/
window.INHALTE = {
  stand: "2026-12-26",
  freigabe: "ausstehend",

  module: [
    { id: "vor", nr: 1, titel: "Vor der Narkose", phase: "Prämedikation", ziel: "Risiko erkennen, Nüchternheit und Dauermedikation richtig steuern." },
    { id: "atemweg", nr: 2, titel: "Einleitung und Atemweg", phase: "Einleitung", ziel: "Sauerstoffreserve aufbauen, Atemweg sichern, Fehllage ausschliessen." },
    { id: "pharma", nr: 3, titel: "Medikamente", phase: "Narkose führen", ziel: "Wirkstoffe nach Wirkung, Kinetik und Kreislaufprofil wählen." },
    { id: "fuehrung", nr: 4, titel: "Kreislauf, Lunge, Wärme", phase: "Narkose führen", ziel: "Organe während der Operation schützen." },
    { id: "regional", nr: 5, titel: "Regionalanästhesie und Schmerz", phase: "Narkose führen", ziel: "Blockaden sicher anlegen, Schmerz mehrgleisig behandeln." },
    { id: "aufwach", nr: 6, titel: "Ausleitung und Aufwachraum", phase: "Ausleitung", ziel: "Sicher extubieren, Übelkeit, Delir und Atemdepression verhindern." }
  ],

  quellen: {
    fasting2026: { autor: "Rüggeberg A et al.", titel: "Peri-operative fasting in adults: an international, multidisciplinary consensus statement", ort: "Anaesthesia 2026;81:840-851", jahr: 2026, typ: "Konsens", url: "https://doi.org/10.1111/anae.70130" },
    glp1_2024: { autor: "Kindel TL et al.", titel: "Multisociety clinical practice guidance for the safe use of GLP-1 receptor agonists in the perioperative period", ort: "Clin Gastroenterol Hepatol 2025 (online 2024)", jahr: 2024, typ: "Konsens", url: "https://doi.org/10.1016/j.cgh.2024.10.003" },
    glp1_spaqi2025: { autor: "Oprea AD et al.", titel: "Perioperative management of patients taking GLP-1 receptor agonists: SPAQI multidisciplinary consensus statement", ort: "Br J Anaesth 2025", jahr: 2025, typ: "Konsens", url: "https://doi.org/10.1016/j.bja.2025.04.001" },
    aha2026: { autor: "AHA/ACC Joint Committee", titel: "2026 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM Guideline for Perioperative Cardiovascular Management for Noncardiac Surgery (bestätigt die Fassung 2024 unverändert)", ort: "J Am Coll Cardiol 2026", jahr: 2026, typ: "Leitlinie", url: "https://doi.org/10.1016/j.jacc.2026.06.017" },
    stopornot2024: { autor: "Legrand M et al.", titel: "Continuation vs discontinuation of renin-angiotensin system inhibitors before major noncardiac surgery: the Stop-or-Not randomized clinical trial", ort: "JAMA 2024", jahr: 2024, typ: "RCT", url: "https://doi.org/10.1001/jama.2024.17123" },
    asa_older2025: { autor: "Sieber F et al.", titel: "2025 ASA Practice Advisory for Perioperative Care of Older Adults Scheduled for Inpatient Surgery", ort: "Anesthesiology 2025", jahr: 2025, typ: "Leitlinie", url: "https://doi.org/10.1097/ALN.0000000000005172" },
    esaic_delir2023: { autor: "Aldecoa C et al.", titel: "Update of the ESAIC evidence-based and consensus-based guideline on postoperative delirium in adult patients", ort: "Eur J Anaesthesiol 2024;41:81-108", jahr: 2024, typ: "Leitlinie", url: "https://doi.org/10.1097/EJA.0000000000001876" },
    das2025: { autor: "Ahmad I et al.", titel: "Difficult Airway Society 2025 guidelines for management of unanticipated difficult tracheal intubation in adults", ort: "Br J Anaesth 2025", jahr: 2025, typ: "Leitlinie", url: "https://doi.org/10.1016/j.bja.2025.10.006" },
    preox2024: { autor: "de Carvalho CC et al.", titel: "Effectiveness of preoxygenation strategies: a systematic review and network meta-analysis", ort: "Br J Anaesth 2024", jahr: 2024, typ: "Metaanalyse", url: "https://doi.org/10.1016/j.bja.2024.02.028" },
    vl2024: { autor: "Ruetzler K et al.", titel: "Video laryngoscopy vs direct laryngoscopy for endotracheal intubation in the operating room: a cluster randomized clinical trial", ort: "JAMA 2024", jahr: 2024, typ: "RCT", url: "https://doi.org/10.1001/jama.2024.0762" },
    puma2022: { autor: "Chrimes N et al.", titel: "Preventing unrecognised oesophageal intubation: a consensus guideline from the Project for Universal Management of Airways and international airway societies", ort: "Anaesthesia 2022", jahr: 2022, typ: "Konsens", url: "https://doi.org/10.1111/anae.15817" },
    asa_nmb2023: { autor: "Thilen SR et al.", titel: "2023 ASA Practice Guidelines for Monitoring and Antagonism of Neuromuscular Blockade", ort: "Anesthesiology 2023", jahr: 2023, typ: "Leitlinie", url: "https://doi.org/10.1097/ALN.0000000000004379" },
    esaic_nmb2023: { autor: "Fuchs-Buder T et al.", titel: "Peri-operative management of neuromuscular blockade: a guideline from the ESAIC", ort: "Eur J Anaesthesiol 2023", jahr: 2023, typ: "Leitlinie", url: "https://doi.org/10.1097/EJA.0000000000001769" },
    vital2026: { autor: "VITAL Trial Team", titel: "Total intravenous vs volatile inhalational anesthesia for major noncardiac surgery: a randomized clinical trial", ort: "JAMA 2026;336:1039-1049", jahr: 2026, typ: "RCT", url: "https://doi.org/10.1001/jama.2026.11065" },
    ponv2025: { autor: "Gan TJ et al.", titel: "Fifth Consensus Guidelines for the Management of Postoperative Nausea and Vomiting: Executive Summary", ort: "Anesth Analg 2025", jahr: 2025, typ: "Leitlinie", url: "https://doi.org/10.1213/ANE.0000000000007816" },
    miller2025: { autor: "Gropper MA et al. (Hrsg.)", titel: "Miller's Anesthesia, 10. Auflage", ort: "Elsevier 2024, ISBN 978-0-323-93592-0", jahr: 2024, typ: "Lehrbuch", url: "https://shop.elsevier.com/books/millers-anesthesia-2-volume-set/gropper/978-0-323-93592-0" },
    fachinfo: { autor: "Swissmedic", titel: "Arzneimittelinformation (Fachinformation der einzelnen Präparate)", ort: "swissmedicinfo.ch, laufend aktualisiert", jahr: 2026, typ: "Fachinformation", url: "https://www.swissmedicinfo.ch" },
    poqi2024: { autor: "Saugel B et al.", titel: "PeriOperative Quality Initiative (POQI) international consensus statement on perioperative arterial pressure management", ort: "Br J Anaesth 2024", jahr: 2024, typ: "Konsens", url: "https://doi.org/10.1016/j.bja.2024.04.046" },
    esaic_haemo2025: { autor: "Saugel B et al.", titel: "Intra-operative haemodynamic monitoring and management of adults having noncardiac surgery: a statement from the ESAIC", ort: "Eur J Anaesthesiol 2025", jahr: 2025, typ: "Leitlinie", url: "https://doi.org/10.1097/EJA.0000000000002174" },
    aoa_bp2026: { autor: "McCormack T et al.", titel: "Measurement and management of adult blood pressure in the peri-operative period: updated guidelines from the Association of Anaesthetists and the British and Irish Hypertension Society", ort: "Anaesthesia 2026", jahr: 2026, typ: "Leitlinie", url: "https://doi.org/10.1111/anae.70082" },
    vent_sba2026: { autor: "Brazilian Society of Anesthesiology", titel: "Consensus recommendations on perioperative mechanical ventilation strategies: an evidence-based guideline by the Brazilian Society of Anesthesiology", ort: "Braz J Anesthesiol 2026", jahr: 2026, typ: "Leitlinie", url: "https://doi.org/10.1016/j.bjane.2026.844814" },
    vent_wakwin2026: { autor: "Hellenthal K, Scharffenberg M", titel: "WAKWiN-Minireview: Intraoperative Beatmung und postoperative pulmonale Komplikationen. Aktuelle Evidenz und Konzepte zur Lungenprotektion", ort: "Die Anaesthesiologie 2026", jahr: 2026, typ: "Übersicht", url: "https://doi.org/10.1007/s00101-026-01687-x" },
    monitoring2021: { autor: "Klein AA et al.", titel: "Recommendations for standards of monitoring during anaesthesia and recovery 2021 (Association of Anaesthetists, in Überarbeitung)", ort: "Anaesthesia 2021", jahr: 2021, typ: "Leitlinie", url: "https://doi.org/10.1111/anae.15501" },
    nice_cg65: { autor: "NICE", titel: "Hypothermia: prevention and management in adults having surgery (CG65)", ort: "NICE 2008, aktualisiert 2016", jahr: 2016, typ: "Leitlinie", url: "https://www.nice.org.uk/guidance/cg65" },
    hypo2023: { autor: "Munday J et al.", titel: "Perioperative hypothermia prevention: development of simple principles and practice recommendations using a multidisciplinary consensus-based approach", ort: "BMJ Open 2023", jahr: 2023, typ: "Konsens", url: "https://doi.org/10.1136/bmjopen-2023-077472" },
    asra2025: { autor: "Kopp SL et al.", titel: "Regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy: ASRA Evidence-Based Guidelines (fifth edition)", ort: "Reg Anesth Pain Med 2025", jahr: 2025, typ: "Leitlinie", url: "https://doi.org/10.1136/rapm-2024-105766" },
    esaic_esra2022: { autor: "Kietaibl S et al.", titel: "Regional anaesthesia in patients on antithrombotic drugs: Joint ESAIC/ESRA guidelines", ort: "Eur J Anaesthesiol 2022", jahr: 2022, typ: "Leitlinie", url: "https://doi.org/10.1097/EJA.0000000000001600" },
    asra_last2020: { autor: "Neal JM, Neal EJ, Weinberg GL", titel: "ASRA Local Anesthetic Systemic Toxicity checklist: 2020 version", ort: "Reg Anesth Pain Med 2021;46:81-82", jahr: 2021, typ: "Checkliste", url: "https://doi.org/10.1136/rapm-2020-101986" },
    last2026: { autor: "Nolte S et al.", titel: "Lokalanästhetika-Intoxikation, Teil 2: Akutmanagement mit Lipid Rescue und Prävention", ort: "Die Anaesthesiologie 2026", jahr: 2026, typ: "Übersicht", url: "https://doi.org/10.1007/s00101-026-01744-5" },
    siaarti2025: { autor: "SIAARTI", titel: "Enhancing safety in regional anesthesia: guidelines from the Italian Society of Anesthesia, Analgesia, Resuscitation and Intensive Care (SIAARTI)", ort: "J Anesth Analg Crit Care 2025", jahr: 2025, typ: "Leitlinie", url: "https://doi.org/10.1186/s44158-025-00245-y" },
    prospect: { autor: "ESRA PROSPECT Working Group", titel: "PROSPECT: eingriffsspezifische Empfehlungen zur postoperativen Schmerztherapie", ort: "esraeurope.org, laufend aktualisiert", jahr: 2026, typ: "Leitlinie", url: "https://esraeurope.org/prospect/" },
    aidaa_ext2025: { autor: "All India Difficult Airway Association", titel: "All India Difficult Airway Association 2025 guidelines for extubation of the «at-risk» airway", ort: "Indian J Anaesth 2025", jahr: 2025, typ: "Leitlinie", url: "https://doi.org/10.4103/ija.ija_766_25" },
    emhg2024: { autor: "Glahn KPE et al.", titel: "Recognition and management of a malignant hyperthermia crisis: updated 2024 guideline from the European Malignant Hyperthermia Group", ort: "Br J Anaesth 2025 (online 2024)", jahr: 2024, typ: "Leitlinie", url: "https://doi.org/10.1016/j.bja.2024.09.022" },
    rcuk2024: { autor: "Dodd A et al.", titel: "Emergency treatment of peri-operative anaphylaxis: Resuscitation Council UK algorithm for anaesthetists", ort: "Anaesthesia 2024", jahr: 2024, typ: "Leitlinie", url: "https://doi.org/10.1111/anae.16206" },
    qrh: { autor: "Association of Anaesthetists", titel: "Quick Reference Handbook: Leitfäden für Narkosezwischenfälle", ort: "anaesthetists.org, laufend aktualisiert", jahr: 2026, typ: "Checkliste", url: "https://anaesthetists.org/Home/Resources-publications/Safety-alerts/Anaesthesia-emergencies/Quick-Reference-Handbook" }
  },

  karten: [
    /* ---------- Modul 1: Vor der Narkose ---------- */
    {
      id: "vor-1", modul: "vor", titel: "Nüchternheit", pruef: "text",
      kern: "Feste Nahrung bis 6 Stunden, klare Flüssigkeit bis 2 Stunden vor Narkosebeginn. Langes Dursten schadet.",
      warum: "Klare Flüssigkeit verlässt den Magen rasch. Langes Fasten verschlechtert Wohlbefinden, Glukosestoffwechsel und Darmfunktion, ohne die Aspirationsgefahr zu senken.",
      praxis: [
        "Feste Nahrung, Milch und Trinknahrung: 6 Stunden Abstand.",
        "Grosse, fettreiche Mahlzeit: 8 Stunden oder länger.",
        "Klare Flüssigkeit aktiv anbieten bis 2 Stunden vorher: Wasser, Tee, Kaffee, klarer Saft.",
        "Kaffee oder Tee mit Milch zählt als klar, solange die Milch höchstens ein Fünftel ausmacht.",
        "Kaugummi und Lutscher sind bis zum Transport in den OP erlaubt."
      ],
      zahlen: [
        { w: "6 h", t: "feste Nahrung, Milch" },
        { w: "2 h", t: "klare Flüssigkeit" },
        { w: "1/5", t: "maximaler Milchanteil im Kaffee" }
      ],
      falle: "«Nüchtern ab Mitternacht» führt bei einem Eingriff am Nachmittag zu 14 Stunden Durst. Verschiebt sich der OP-Plan, lass nachtrinken.",
      quellen: ["fasting2026"],
      frage: {
        q: "Eine Patientin trinkt 2.5 Stunden vor der geplanten Einleitung einen Kaffee mit einem Schuss Milch. Was gilt?",
        opt: [
          "Der Eingriff findet statt. Kaffee mit wenig Milch zählt als klare Flüssigkeit.",
          "Der Eingriff verschiebt sich um 6 Stunden, weil Milch im Spiel ist.",
          "Der Eingriff findet statt, aber zwingend mit Blitzeinleitung.",
          "Der Eingriff verschiebt sich um 4 Stunden."
        ],
        korrekt: 0,
        erkl: "Der Konsens 2026 zählt Kaffee oder Tee mit bis zu einem Fünftel Milch zu den klaren Flüssigkeiten. Die Grenze liegt bei 2 Stunden."
      }
    },
    {
      id: "vor-2", modul: "vor", titel: "GLP-1-Agonisten", pruef: "abstract",
      kern: "GLP-1-Agonisten verzögern die Magenentleerung. Die meisten Personen nehmen sie weiter. Du suchst gezielt nach erhöhtem Aspirationsrisiko.",
      warum: "Die Wirkung auf den Magen ist in der Aufdosierung und bei hoher Dosis am stärksten. Übliche Nüchternzeiten garantieren dann keinen leeren Magen.",
      praxis: [
        "Frag jede Person nach Semaglutid, Liraglutid, Tirzepatid und verwandten Präparaten, auch zur Gewichtsreduktion.",
        "Risiko erhöht bei: Aufdosierung, hoher Dosis, Wochenpräparat, Übelkeit, Erbrechen, Völlegefühl, Gastroparese.",
        "Bei erhöhtem Risiko: mindestens 24 Stunden Flüssigkost vor dem Eingriff. Eine Pause mit den Verordnenden abwägen.",
        "Am OP-Tag Symptome erfragen. Bei Zweifel Magensonografie durch eine geübte Person.",
        "Voller Magen: Eingriff verschieben oder Blitzeinleitung mit Intubation."
      ],
      zahlen: [
        { w: "24 h", t: "Flüssigkost bei erhöhtem Risiko" }
      ],
      falle: "Pauschales Absetzen eine Woche vorher. Die Fachgesellschaften entscheiden nach individuellem Risiko. Bei Diabetes droht sonst eine Blutzuckerentgleisung.",
      quellen: ["glp1_2024", "glp1_spaqi2025", "fasting2026"],
      frage: {
        q: "Ein Patient steigert seit drei Wochen die Dosis von Semaglutid und klagt über Übelkeit. Elektiver Eingriff in vier Tagen. Welches Vorgehen passt?",
        opt: [
          "24 Stunden Flüssigkost vor dem Eingriff, am OP-Tag Symptome prüfen und bei Zweifel Magensonografie.",
          "Normale Nüchternzeiten reichen. Larynxmaske wie geplant.",
          "Eingriff um acht Wochen verschieben.",
          "Semaglutid am OP-Morgen doppelt dosieren, um die Pause auszugleichen."
        ],
        korrekt: 0,
        erkl: "Aufdosierung plus Magen-Darm-Symptome bedeuten erhöhtes Risiko. Die Multisociety-Empfehlung 2024 nennt Flüssigkost für mindestens 24 Stunden und eine Beurteilung am OP-Tag."
      }
    },
    {
      id: "vor-3", modul: "vor", titel: "Herzrisiko abschätzen", pruef: "offen",
      pruefnote: "Schwellenwert DASI 34 bitte am Leitlinientext gegenprüfen.",
      kern: "Drei Fragen steuern die kardiale Abklärung: Wie dringend ist der Eingriff, wie gross ist sein Risiko, wie belastbar ist die Person.",
      warum: "Ein Zusatztest lohnt sich, wenn sein Ergebnis das Vorgehen ändert. Gute Belastbarkeit spricht für ein tiefes Risiko.",
      praxis: [
        "Dringlichkeit klären. Ein Notfall läuft ohne Zusatzabklärung.",
        "Risiko mit einem Rechner schätzen, zum Beispiel RCRI oder NSQIP.",
        "Belastbarkeit strukturiert erfragen, zum Beispiel mit dem DASI-Fragebogen.",
        "Tiefe Belastbarkeit plus erhöhtes Eingriffsrisiko: NT-proBNP und Troponin erwägen.",
        "Stresstest allein dann, wenn das Ergebnis die Behandlung ändert."
      ],
      zahlen: [
        { w: "4 MET", t: "zwei Stockwerke Treppen ohne Pause" },
        { w: "DASI ≤ 34", t: "eingeschränkte Belastbarkeit" }
      ],
      falle: "Routine-EKG und Echokardiografie bei beschwerdefreien Personen vor Eingriffen mit tiefem Risiko. Das verzögert die Operation ohne Nutzen.",
      quellen: ["aha2026"],
      frage: {
        q: "Wann ist ein kardialer Stresstest vor einer elektiven Operation sinnvoll?",
        opt: [
          "Wenn das Ergebnis das Vorgehen ändern würde.",
          "Bei jeder Person über 65 Jahren.",
          "Vor jedem Eingriff mit Vollnarkose.",
          "Immer bei Bluthochdruck."
        ],
        korrekt: 0,
        erkl: "Die AHA/ACC-Leitlinie bindet Zusatztests an die Konsequenz. Ein Test ohne Folgen für die Behandlung verzögert den Eingriff."
      }
    },
    {
      id: "vor-4", modul: "vor", titel: "Dauermedikation", pruef: "text",
      pruefnote: "SGLT2-Intervalle am Leitlinientext geprüft. Stop-or-Not am Abstract geprüft.",
      kern: "Betablocker und Statine laufen weiter. SGLT2-Hemmer pausierst du 3 bis 4 Tage vorher. Bei ACE-Hemmern und Sartanen sind beide Wege vertretbar.",
      warum: "SGLT2-Hemmer lösen unter Fasten und Operationsstress eine Ketoazidose bei normalem Blutzucker aus. Die Studie Stop-or-Not fand bei ACE-Hemmern und Sartanen mehr Blutdruckabfälle unter Weitergabe, aber gleich viele schwere Komplikationen nach 28 Tagen.",
      praxis: [
        "Betablocker am OP-Morgen geben. Am OP-Tag keinen neu ansetzen.",
        "Statine weitergeben.",
        "Canagliflozin, Dapagliflozin, Empagliflozin: mindestens 3 Tage Pause. Ertugliflozin: mindestens 4 Tage.",
        "ACE-Hemmer und Sartane: Klinikstandard folgen. Bei Weitergabe Vasopressor zur Einleitung bereithalten.",
        "Gerinnungshemmer separat planen, siehe Karte Antikoagulation."
      ],
      zahlen: [
        { w: "3 d", t: "Cana-, Dapa-, Empagliflozin" },
        { w: "4 d", t: "Ertugliflozin" }
      ],
      falle: "SGLT2-Hemmer laufen oft unter der Diagnose Herzinsuffizienz oder Nierenschutz und fehlen in der Diabetes-Anamnese.",
      quellen: ["aha2026", "stopornot2024"],
      frage: {
        q: "Eine Patientin mit Herzinsuffizienz nimmt Empagliflozin. Elektive Hüftprothese am Montag. Wann nimmt sie die letzte Tablette?",
        opt: [
          "Spätestens am Freitag.",
          "Am Montagmorgen mit einem Schluck Wasser.",
          "Am Sonntagabend.",
          "Zwei Wochen vorher."
        ],
        korrekt: 0,
        erkl: "Die AHA/ACC-Leitlinie nennt für Empagliflozin mindestens 3 Tage Pause. Letzte Einnahme am Freitag ergibt drei freie Tage bis Montag."
      }
    },
    {
      id: "vor-5", modul: "vor", titel: "Alter und Gebrechlichkeit", pruef: "abstract",
      kern: "Ab 65 Jahren gehört ein kurzes Screening auf Gebrechlichkeit und Kognition zur Prämedikation. Es zeigt, wer ein hohes Delir-Risiko trägt.",
      warum: "Das Lebensalter allein sagt wenig. Gebrechlichkeit und kognitive Einschränkung sagen Delir, Komplikationen und Pflegebedarf nach der Operation voraus.",
      praxis: [
        "Ein kurzes Instrument fest einplanen, zum Beispiel Clinical Frailty Scale und Mini-Cog.",
        "Delir-Risiko im Team ansagen und im Protokoll markieren.",
        "Benzodiazepine zur Prämedikation bei Risikopersonen meiden.",
        "Brille, Hörgerät und Zahnprothese so lange wie möglich belassen.",
        "Regional- oder Allgemeinanästhesie nach Eingriff und Wunsch wählen. Für das Delir-Risiko ist keine Technik klar überlegen."
      ],
      zahlen: [
        { w: "≥ 65 J", t: "erweitertes Screening" }
      ],
      falle: "Die Anästhesieform als Delir-Prophylaxe verkaufen. Wirksamer sind Screening, Orientierungshilfen und das Meiden von Risikomedikamenten.",
      quellen: ["asa_older2025", "esaic_delir2023"],
      frage: {
        q: "Was senkt das Delir-Risiko einer 82-jährigen Patientin vor Hüftoperation am zuverlässigsten?",
        opt: [
          "Risiko-Screening, Hörgerät und Brille belassen, Benzodiazepine meiden.",
          "Grundsätzlich Spinalanästhesie statt Vollnarkose.",
          "Midazolam zur Beruhigung am Vorabend.",
          "Eine möglichst tiefe Narkose."
        ],
        korrekt: 0,
        erkl: "ASA 2025 und ESAIC empfehlen Screening und mehrteilige, nicht medikamentöse Massnahmen. Die Wahl zwischen Regional- und Allgemeinanästhesie verändert das Delir-Risiko nicht verlässlich."
      }
    },

    /* ---------- Modul 2: Einleitung und Atemweg ---------- */
    {
      id: "atem-1", modul: "atemweg", titel: "Präoxygenierung", pruef: "offen",
      pruefnote: "Apnoezeiten sind Lehrbuchwerte.",
      kern: "Präoxygenierung füllt den Sauerstoffspeicher der Lunge. Sie verlängert die sichere Apnoezeit von 1 bis 2 Minuten auf mehrere Minuten.",
      warum: "Der Speicher ist die funktionelle Residualkapazität. Du ersetzt dort Stickstoff durch Sauerstoff. Bei Adipositas, Schwangerschaft und Kindern ist der Speicher klein und der Verbrauch hoch.",
      praxis: [
        "Maske dicht aufsetzen, 100 % Sauerstoff, hoher Frischgasfluss.",
        "3 Minuten ruhig atmen lassen oder 8 tiefe Atemzüge in 60 Sekunden.",
        "Ziel am Monitor: endtidaler Sauerstoff von 90 % oder mehr.",
        "Oberkörper 20 bis 30 Grad hoch lagern.",
        "Bei Risiko High-Flow-Sauerstoff über die Nase einsetzen und während der Apnoe weiterlaufen lassen."
      ],
      zahlen: [
        { w: "≥ 90 %", t: "endtidaler Sauerstoff" },
        { w: "3 min", t: "ruhige Atmung" },
        { w: "20-30°", t: "Oberkörper hoch" }
      ],
      falle: "Eine undichte Maske. Du erkennst sie an einer flachen CO2-Kurve und einem endtidalen Sauerstoff, der nicht steigt.",
      quellen: ["preox2024", "das2025", "miller2025"],
      frage: {
        q: "Woran erkennst du am Monitor, dass die Präoxygenierung ausreicht?",
        opt: [
          "Der endtidale Sauerstoff liegt bei 90 % oder höher.",
          "Die Sättigung zeigt 100 %.",
          "Es sind 60 Sekunden vergangen.",
          "Die CO2-Kurve ist flach."
        ],
        korrekt: 0,
        erkl: "Die Sättigung erreicht 100 % lange bevor der Stickstoff ausgewaschen ist. Der endtidale Sauerstoff zeigt den Füllstand des Speichers."
      }
    },
    {
      id: "atem-2", modul: "atemweg", titel: "Intubation: Plan A", pruef: "text",
      kern: "Der erste Versuch ist der beste Versuch. Videolaryngoskop als erstes Instrument, volle Relaxierung, höchstens 3 plus 1 Versuche.",
      warum: "Jeder weitere Versuch erhöht das Risiko für Schwellung, Blutung und Hypoxie. Die DAS-Leitlinie 2025 setzt den Schwerpunkt auf Erfolg beim ersten Versuch.",
      praxis: [
        "Atemweg vor der Einleitung beurteilen und den Plan laut ansagen.",
        "Lagerung optimieren. Bei Adipositas Oberkörper auf eine Rampe.",
        "Voll relaxieren. Videolaryngoskop einsetzen, Führungsstab oder Bougie bereitlegen.",
        "Zwischen den Versuchen oxygenieren und etwas ändern: Lagerung, Spatel, Hilfsmittel, Person.",
        "Nach 3 Versuchen plus 1 Versuch einer erfahreneren Person: «Intubation gescheitert» laut erklären und zu Plan B wechseln."
      ],
      zahlen: [
        { w: "3 + 1", t: "Versuche, dann Plan B" },
        { w: "1.", t: "Versuch ist der beste" }
      ],
      falle: "Derselbe Versuch zum vierten Mal, mit demselben Spatel und derselben Lagerung. Ohne Änderung ändert sich das Ergebnis nicht.",
      quellen: ["das2025", "vl2024"],
      frage: {
        q: "Der dritte Intubationsversuch misslingt. Die Sättigung liegt bei 96 %. Was folgt nach DAS 2025?",
        opt: [
          "Ein letzter Versuch durch eine erfahrenere Person, danach Plan B.",
          "So viele Versuche, wie die Sättigung erlaubt.",
          "Sofort Koniotomie.",
          "Patient aufwachen lassen, ohne weitere Oxygenierung."
        ],
        korrekt: 0,
        erkl: "Die Leitlinie begrenzt auf 3 Versuche plus 1 Versuch durch eine erfahrenere Person. Danach erklärst du die Intubation für gescheitert und legst eine Larynxmaske ein."
      }
    },
    {
      id: "atem-3", modul: "atemweg", titel: "Gescheiterte Intubation: Plan B bis D", pruef: "text",
      pruefnote: "Abfolge A bis D am Leitlinientext geprüft. Details der Koniotomie-Technik bitte am Original prüfen.",
      kern: "Ziel ist Sauerstoff, nicht der Tubus. Die Abfolge ist fest: Larynxmaske, Maskenbeatmung, Zugang durch den Hals.",
      warum: "Unter Stress hält das Team am Tubus fest. Eine feste, laut angesagte Abfolge verhindert das.",
      praxis: [
        "Plan B: Larynxmaske der zweiten Generation einlegen. Gelingt die Oxygenierung, in Ruhe entscheiden: aufwachen lassen, durch die Maske intubieren oder weiterfahren.",
        "Plan C: Maskenbeatmung mit zwei Händen, zwei Personen, Guedel-Tubus und voller Relaxierung.",
        "Plan D: Bei «Intubation unmöglich, Oxygenierung unmöglich» sofort Koniotomie mit Skalpell.",
        "Jeden Planwechsel laut ansagen. Hilfe früh rufen.",
        "Nach dem Ereignis: Dokumentation und Atemwegspass für die Person."
      ],
      zahlen: [
        { w: "A-B-C-D", t: "feste Abfolge, kein Zurück" }
      ],
      falle: "Zögern vor Plan D. Hypoxie tötet, die Koniotomie rettet.",
      quellen: ["das2025"],
      frage: {
        q: "Intubation gescheitert, Larynxmaske gescheitert, Maskenbeatmung trotz Relaxierung unmöglich, Sättigung fällt. Was tust du?",
        opt: [
          "Koniotomie mit Skalpell, ohne Verzögerung.",
          "Einen weiteren Intubationsversuch mit anderem Spatel.",
          "Sugammadex geben und abwarten.",
          "Fiberoptik holen lassen."
        ],
        korrekt: 0,
        erkl: "Das ist Plan D der DAS-Leitlinie. Jede Verzögerung verlängert die Hypoxie."
      }
    },
    {
      id: "atem-4", modul: "atemweg", titel: "Tubuslage sichern", pruef: "offen",
      pruefnote: "Die vier Kriterien bitte am PUMA-Original gegenprüfen.",
      kern: "Die Tubuslage beweist allein anhaltend ausgeatmetes CO2. Keine Kurve heisst: Der Tubus liegt falsch, bis das Gegenteil bewiesen ist.",
      warum: "Unerkannte Fehllagen in der Speiseröhre führen zu Hirnschäden und Tod. Sie passieren auch erfahrenen Personen. Auskultation und Thoraxhebung täuschen.",
      praxis: [
        "Kapnografie vor der Einleitung prüfen.",
        "Nach der Intubation die Kurve über mindestens 7 Atemzüge beobachten.",
        "Vier Kriterien: Die Kurve steigt in der Ausatmung und fällt in der Einatmung. Die Höhe bleibt gleich oder wächst. Die Spitze liegt mehr als 1 kPa über der Grundlinie. Der Wert passt zur Situation.",
        "Fehlt ein Kriterium: Tubus entfernen, oxygenieren, neu beginnen."
      ],
      zahlen: [
        { w: "7", t: "Atemzüge beobachten" },
        { w: "> 1 kPa", t: "Spitze über Grundlinie (7.5 mmHg)" }
      ],
      falle: "Im Kreislaufstillstand eine flache Linie dem Stillstand zuschreiben. Unter Herzdruckmassage zeigt ein richtig liegender Tubus eine Kurve.",
      quellen: ["puma2022", "monitoring2021", "das2025"],
      frage: {
        q: "Nach der Intubation hebt sich der Thorax, du hörst Atemgeräusche, die Kapnografie zeigt eine flache Linie. Was gilt?",
        opt: [
          "Der Tubus gilt als falsch platziert. Entfernen und oxygenieren.",
          "Die Lage ist klinisch gesichert, das Gerät ist defekt.",
          "Zuerst Röntgen-Thorax anfordern.",
          "Drei Minuten abwarten, ob die Kurve erscheint."
        ],
        korrekt: 0,
        erkl: "Der PUMA-Konsens verlangt anhaltend ausgeatmetes CO2. Klinische Zeichen sind unzuverlässig. Keine Kurve bedeutet Fehllage."
      }
    },
    {
      id: "atem-5", modul: "atemweg", titel: "Blitzeinleitung", pruef: "offen",
      pruefnote: "Dosierungen sind Lehrbuch- und Fachinformationswerte.",
      kern: "Bei Aspirationsrisiko verkürzt du die ungeschützte Zeit zwischen Bewusstseinsverlust und geblocktem Tubus auf rund eine Minute.",
      warum: "Mit dem Bewusstsein gehen die Schutzreflexe verloren. Ein voller Magen entleert sich dann passiv in den Rachen.",
      praxis: [
        "Absaugung laufend am Kopf, Oberkörper hoch, sorgfältig präoxygenieren.",
        "Bei Ileus den Magen vor der Einleitung über eine Sonde entlasten.",
        "Hypnotikum und Relaxans direkt nacheinander: Rocuronium 1.0 bis 1.2 mg/kg oder Succinylcholin 1 bis 1.5 mg/kg.",
        "Nach 60 Sekunden intubieren, blocken, Kapnografie prüfen.",
        "Sugammadex 16 mg/kg griffbereit für die sofortige Aufhebung von Rocuronium."
      ],
      zahlen: [
        { w: "1.0-1.2 mg/kg", t: "Rocuronium" },
        { w: "60 s", t: "bis Intubation" },
        { w: "16 mg/kg", t: "Sugammadex sofort" }
      ],
      falle: "Bei fallender Sättigung auf Beatmung verzichten. Sanfte Maskenbeatmung mit tiefem Druck ist dann richtig. Hypoxie ist gefährlicher als das Aspirationsrisiko.",
      quellen: ["miller2025", "fachinfo", "das2025"],
      frage: {
        q: "Welche Rocuronium-Dosis ergibt nach rund 60 Sekunden Intubationsbedingungen wie Succinylcholin?",
        opt: [
          "1.0 bis 1.2 mg/kg",
          "0.3 mg/kg",
          "0.6 mg/kg",
          "0.1 mg/kg"
        ],
        korrekt: 0,
        erkl: "0.6 mg/kg ist die Standarddosis mit Wirkbeginn nach 60 bis 90 Sekunden. Für die Blitzeinleitung verdoppelst du auf 1.0 bis 1.2 mg/kg. Die Wirkdauer verlängert sich deutlich."
      }
    },

    /* ---------- Modul 3: Medikamente ---------- */
    {
      id: "ph-1", modul: "pharma", titel: "Hypnotika wählen", pruef: "offen",
      pruefnote: "Dosierungen sind Lehrbuch- und Fachinformationswerte.",
      kern: "Du wählst das Hypnotikum nach dem Kreislauf. Propofol senkt den Druck am stärksten, Etomidat und Ketamin halten ihn.",
      warum: "Propofol erweitert die Gefässe und dämpft das Herz. Etomidat lässt den Kreislauf fast unberührt, hemmt aber die Nebennierenrinde. Ketamin stimuliert den Sympathikus.",
      praxis: [
        "Stabiler Kreislauf: Propofol 1.5 bis 2.5 mg/kg. Dämpft Atemwegsreflexe, wenig Übelkeit.",
        "Instabiler Kreislauf: Dosis reduzieren, langsam titrieren, Vasopressor aufgezogen.",
        "Etomidat 0.2 bis 0.3 mg/kg: kreislaufstabil, Muskelzuckungen, eine Dosis hemmt die Kortisolbildung für Stunden.",
        "Esketamin 0.5 bis 1 mg/kg: erhält Druck und Atmung, wirkt schmerzlindernd, erweitert die Bronchien.",
        "Alter und Schock senken den Bedarf deutlich."
      ],
      zahlen: [
        { w: "1.5-2.5 mg/kg", t: "Propofol" },
        { w: "0.2-0.3 mg/kg", t: "Etomidat" },
        { w: "0.5-1 mg/kg", t: "Esketamin" }
      ],
      falle: "Die volle Propofol-Dosis nach Gewicht bei einer 85-jährigen Person im Volumenmangel. Die Folge ist ein Druckabfall in der ersten Minute.",
      quellen: ["miller2025", "fachinfo"],
      frage: {
        q: "Welche Nebenwirkung ist typisch für Etomidat?",
        opt: [
          "Hemmung der Kortisolbildung in der Nebennierenrinde.",
          "Starker Blutdruckabfall.",
          "Histaminfreisetzung mit Bronchospasmus.",
          "Maligne Hyperthermie."
        ],
        korrekt: 0,
        erkl: "Etomidat hemmt ein Enzym der Kortisolsynthese. Der Kreislauf bleibt stabil. Daraus ergibt sich sein Platz bei instabilen Personen und die Zurückhaltung bei Sepsis."
      }
    },
    {
      id: "ph-2", modul: "pharma", titel: "Opioide und Infusionsdauer", pruef: "offen",
      kern: "Wie lange ein Opioid nachwirkt, hängt von der Infusionsdauer ab. Remifentanil ist die Ausnahme: Es endet nach wenigen Minuten, egal wie lange es lief.",
      warum: "Die kontextsensitive Halbwertszeit beschreibt, wie lange der Spiegel nach Infusionsstopp braucht, um sich zu halbieren. Fentanyl sammelt sich im Gewebe. Remifentanil wird im Blut durch Esterasen abgebaut.",
      praxis: [
        "Kurzer Eingriff mit Einzeldosen: Fentanyl oder Sufentanil.",
        "Lange Infusion: Remifentanil oder Sufentanil. Fentanyl als Dauerinfusion meiden.",
        "Remifentanil endet abrupt. Plane die Schmerztherapie für danach, bevor du es stoppst.",
        "Alle Opioide: Atemdepression, Bradykardie, Übelkeit, Thoraxrigidität bei schneller Gabe.",
        "Bei Nierenschwäche auf Morphin verzichten."
      ],
      zahlen: [
        { w: "3-5 min", t: "Remifentanil, unabhängig von der Dauer" },
        { w: "> 2 h", t: "Fentanyl-Infusion: Nachwirkung steigt steil" }
      ],
      falle: "Remifentanil stoppen ohne Anschlussanalgesie. Die Person erwacht mit starkem Schmerz.",
      quellen: ["miller2025", "fachinfo"],
      frage: {
        q: "Warum eignet sich Remifentanil für lange Eingriffe mit schnellem Erwachen?",
        opt: [
          "Esterasen im Blut bauen es ab. Die Nachwirkung bleibt kurz, unabhängig von der Infusionsdauer.",
          "Es wirkt am Rezeptor schwächer als Fentanyl.",
          "Es wird unverändert über die Niere ausgeschieden.",
          "Es verursacht keine Atemdepression."
        ],
        korrekt: 0,
        erkl: "Der Abbau durch unspezifische Esterasen ist unabhängig von Leber, Niere und Infusionsdauer. Die Atemdepression ist unter laufender Infusion ausgeprägt."
      }
    },
    {
      id: "ph-3", modul: "pharma", titel: "Relaxieren und aufheben", pruef: "text",
      pruefnote: "Empfehlungen an der ASA-Zusammenfassung geprüft. Sugammadex-Dosen nach Fachinformation.",
      kern: "Wer relaxiert, misst. Extubiert wird ab einem gemessenen TOF-Quotienten von 0.9.",
      warum: "Restblockaden sind ohne Messung unsichtbar. Sie stören Schlucken und Atmung und führen zu Komplikationen im Aufwachraum. Fühlen und Schauen erkennen einen Quotienten unter 0.9 nicht.",
      praxis: [
        "Quantitativ messen, am Daumen (Musculus adductor pollicis).",
        "Nach Rocuronium bei tiefer, mittlerer und flacher Blockade: Sugammadex.",
        "Neostigmin allein bei minimaler Blockade, TOF-Quotient 0.4 bis 0.9.",
        "Ohne quantitative Messung nach Neostigmin mindestens 10 Minuten bis zur Extubation warten.",
        "Sugammadex: 2 mg/kg ab 2 TOF-Antworten, 4 mg/kg bei tiefer Blockade, 16 mg/kg zur sofortigen Aufhebung."
      ],
      zahlen: [
        { w: "≥ 0.9", t: "TOF-Quotient vor Extubation" },
        { w: "2 / 4 / 16", t: "mg/kg Sugammadex" },
        { w: "10 min", t: "Wartezeit nach Neostigmin" }
      ],
      falle: "Vier sichtbare Zuckungen als Erholung werten. Vier Antworten ohne spürbares Nachlassen sind mit einem Quotienten von 0.4 vereinbar.",
      quellen: ["asa_nmb2023", "esaic_nmb2023", "fachinfo"],
      frage: {
        q: "Ab welchem Messwert ist die neuromuskuläre Erholung für die Extubation ausreichend?",
        opt: [
          "TOF-Quotient 0.9 oder höher, quantitativ gemessen.",
          "Vier sichtbare Zuckungen.",
          "Kopfheben über 5 Sekunden.",
          "TOF-Quotient 0.7."
        ],
        korrekt: 0,
        erkl: "ASA 2023 und ESAIC 2023 empfehlen die quantitative Messung am Daumen und einen Quotienten von mindestens 0.9. Klinische Tests sind unzuverlässig."
      }
    },
    {
      id: "ph-4", modul: "pharma", titel: "TIVA oder Gas", pruef: "text",
      pruefnote: "VITAL-Ergebnis an Studienzusammenfassung geprüft.",
      kern: "Für die Erholung nach grossen Eingriffen ist keine der beiden Techniken überlegen. Du entscheidest nach Übelkeitsrisiko, Kontraindikationen und Ausstattung.",
      warum: "Die VITAL-Studie verglich 2026 bei 2508 Personen ab 50 Jahren Propofol-TIVA mit Narkosegas. Die Tage zu Hause und am Leben nach 30 Tagen waren gleich: 22.5 gegen 22.4.",
      praxis: [
        "Hohes Übelkeitsrisiko: TIVA mit Propofol senkt es.",
        "Disposition zur malignen Hyperthermie: TIVA ist Pflicht, Gas ist kontraindiziert.",
        "TIVA mit Relaxierung: Narkosetiefe mit prozessiertem EEG überwachen.",
        "Gas: Die endtidale Konzentration zeigt die Narkosetiefe direkt.",
        "Venenzugang bei TIVA sichtbar lassen und regelmässig prüfen."
      ],
      zahlen: [
        { w: "22.5 vs 22.4", t: "Tage zu Hause nach 30 Tagen (VITAL)" },
        { w: "2508", t: "Personen randomisiert" }
      ],
      falle: "Ein paravenös laufender Zugang unter dem Abdecktuch. Bei TIVA bedeutet das Wachheit unter Relaxierung.",
      quellen: ["vital2026", "ponv2025", "monitoring2021"],
      frage: {
        q: "Was zeigte die VITAL-Studie 2026 zum Vergleich TIVA gegen Narkosegas?",
        opt: [
          "Keinen Unterschied bei den Tagen zu Hause und am Leben nach 30 Tagen.",
          "Eine halbierte Sterblichkeit unter TIVA.",
          "Mehr Delir unter TIVA.",
          "Eine um drei Tage kürzere Hospitalisation unter Narkosegas."
        ],
        korrekt: 0,
        erkl: "Der Hauptendpunkt war identisch: 22.5 gegen 22.4 Tage. Die Wahl richtet sich nach anderen Kriterien wie Übelkeitsrisiko und Kontraindikationen."
      }
    },
    {
      id: "ph-5", modul: "pharma", titel: "MAC verstehen", pruef: "offen",
      pruefnote: "MAC-Werte sind Lehrbuchwerte für 40-Jährige.",
      kern: "1 MAC ist die Gaskonzentration, bei der die Hälfte der Personen auf den Hautschnitt nicht mehr reagiert. Der Bedarf sinkt mit dem Alter.",
      warum: "MAC macht Narkosegase vergleichbar und am Monitor steuerbar. Der Wert gilt für die Reaktion des Rückenmarks auf Schmerz. Das Bewusstsein erlischt früher.",
      praxis: [
        "Am Monitor den altersangepassten MAC-Wert lesen, nicht die Konzentration am Verdampfer.",
        "Erinnerung ist ab rund 0.7 MAC unwahrscheinlich.",
        "Opioide, Alter, Hypothermie und Schwangerschaft senken den Bedarf.",
        "Chronischer Alkoholkonsum und Fieber erhöhen ihn.",
        "Tiefe Löslichkeit im Blut bedeutet schnelles An- und Abfluten: Desfluran vor Sevofluran vor Isofluran."
      ],
      zahlen: [
        { w: "2.0 %", t: "Sevofluran, 1 MAC mit 40 Jahren" },
        { w: "6.0 %", t: "Desfluran, 1 MAC mit 40 Jahren" },
        { w: "-6 %", t: "pro Lebensjahrzehnt ab 40" }
      ],
      falle: "Den Wert am Verdampfer mit der Konzentration in der Person gleichsetzen. Bei tiefem Frischgasfluss hinkt die Lunge dem Verdampfer lange hinterher.",
      quellen: ["miller2025"],
      frage: {
        q: "Was beschreibt 1 MAC?",
        opt: [
          "Die Konzentration, bei der 50 % der Personen auf den Hautschnitt nicht mit Bewegung reagieren.",
          "Die Konzentration, bei der alle Personen bewusstlos sind.",
          "Die höchste zugelassene Dosis eines Narkosegases.",
          "Die Konzentration, bei der die Atmung stoppt."
        ],
        korrekt: 0,
        erkl: "MAC ist ein Mittelwert für die Bewegungsantwort auf einen Schmerzreiz. Die Hälfte der Personen bewegt sich bei 1 MAC noch."
      }
    },

    /* ---------- Modul 4: Kreislauf, Lunge, Wärme ---------- */
    {
      id: "fu-1", modul: "fuehrung", titel: "Blutdruck führen", pruef: "abstract",
      kern: "Halte den mittleren arteriellen Druck während der Operation über 60 mmHg. Behandle die Ursache, nicht die Zahl.",
      warum: "Tiefer Druck geht mit Herzmuskelschaden, Nierenversagen und Tod einher. Die Schwelle stammt aus Beobachtungsdaten. Kontinuierliche Messung verkürzt Dauer und Schwere der Druckabfälle.",
      praxis: [
        "Ziel am mittleren Druck ausrichten, nicht am systolischen Wert.",
        "Ursache suchen: zu tiefe Narkose, Volumenmangel, Gefässweite, Herzleistung, Rhythmus, Chirurgie.",
        "Bei erhöhtem Venen- oder Kompartmentdruck das Ziel anheben, zum Beispiel bei Kopftieflage und Pneumoperitoneum.",
        "Bluthochdruck vorsichtig behandeln, um keinen Abfall auszulösen.",
        "Schlagvolumen und Herzzeitvolumen nicht routinemässig maximieren.",
        "Den Druck auch im Aufwachraum und auf der Station ernst nehmen."
      ],
      zahlen: [
        { w: "> 60 mmHg", t: "mittlerer arterieller Druck" }
      ],
      falle: "Nach der Einleitung und vor dem Hautschnitt fällt der Druck am häufigsten. In dieser Phase fehlt der Schmerzreiz, die Medikamente wirken voll.",
      quellen: ["poqi2024", "esaic_haemo2025", "aoa_bp2026"],
      frage: {
        q: "Welches Druckziel nennen POQI 2024 und ESAIC 2025 für die Operation?",
        opt: [
          "Mittlerer arterieller Druck über 60 mmHg.",
          "Systolischer Druck über 140 mmHg.",
          "Mittlerer arterieller Druck über 90 mmHg bei allen.",
          "Diastolischer Druck über 40 mmHg."
        ],
        korrekt: 0,
        erkl: "Beide Papiere richten das Ziel am mittleren Druck aus und nennen 60 mmHg als untere Grenze. Bei erhöhtem Venen- oder Kompartmentdruck liegt das Ziel höher."
      }
    },
    {
      id: "fu-2", modul: "fuehrung", titel: "Lungenschonend beatmen", pruef: "abstract",
      kern: "Kleine Atemzüge nach Idealgewicht, PEEP nach Bedarf, Driving Pressure tief. Das schützt die Lunge.",
      warum: "Rund 5 % der Personen entwickeln nach einer Vollnarkose eine Lungenkomplikation. Grosse Atemzüge und hohe Drücke überdehnen das Gewebe. Weder ein pauschal hoher PEEP noch eine individuelle Einstellung zeigte bisher einen sicheren Vorteil für alle.",
      praxis: [
        "Tidalvolumen 6 bis 8 ml pro kg Idealgewicht. Das Idealgewicht hängt von Grösse und Geschlecht ab, nicht vom Körpergewicht.",
        "Driving Pressure (Plateaudruck minus PEEP) bei 15 cmH2O oder tiefer halten.",
        "Plateaudruck bei 30 cmH2O oder tiefer halten.",
        "PEEP an Körperbau und Eingriff anpassen. Rekrutierung gezielt, nicht routinemässig.",
        "Sauerstoff so hoch wie nötig, nicht so hoch wie möglich."
      ],
      zahlen: [
        { w: "6-8 ml/kg", t: "Tidalvolumen, Idealgewicht" },
        { w: "≤ 15 cmH2O", t: "Driving Pressure" },
        { w: "≤ 30 cmH2O", t: "Plateaudruck" }
      ],
      falle: "Tidalvolumen nach Körpergewicht bei Adipositas. Eine Person mit 160 cm und 110 kg erhält sonst das Doppelte ihres Bedarfs.",
      quellen: ["vent_sba2026", "vent_wakwin2026"],
      frage: {
        q: "Eine Frau, 160 cm, 110 kg. Welches Tidalvolumen stellst du zu Beginn ein?",
        opt: [
          "Rund 310 bis 420 ml, berechnet am Idealgewicht von rund 52 kg.",
          "Rund 660 bis 880 ml, berechnet am Körpergewicht.",
          "1000 ml, damit die Lunge offen bleibt.",
          "200 ml, um jede Dehnung zu vermeiden."
        ],
        korrekt: 0,
        erkl: "Die Lunge wächst mit der Körpergrösse, nicht mit dem Gewicht. Idealgewicht Frau: 45.5 + 0.91 × (Grösse in cm − 152.4), hier rund 52 kg."
      }
    },
    {
      id: "fu-3", modul: "fuehrung", titel: "Oxygenierung ist nicht Ventilation", pruef: "offen",
      kern: "Die Sättigung zeigt, ob Sauerstoff ankommt. Das CO2 zeigt, ob die Person atmet. Unter Sauerstoffgabe bleibt die Sättigung trotz Atemstillstand lange normal.",
      warum: "Zusätzlicher Sauerstoff füllt den Speicher der Lunge. Die Sättigung fällt dann erst Minuten nach einem Atemstillstand. Die Kapnografie zeigt ihn beim nächsten fehlenden Atemzug.",
      praxis: [
        "Kapnografie bei jeder Person mit Tubus oder Larynxmaske.",
        "Kapnografie auch bei tiefer Sedation ohne Reaktion auf Ansprache.",
        "Steigendes CO2 bedeutet zu wenig Ventilation: Atemfrequenz, Atemzugvolumen, Rückatmung prüfen.",
        "Fallende Sättigung bei normalem CO2 bedeutet ein Problem beim Gasaustausch: Atelektase, einseitige Intubation, Sekret.",
        "Plötzlicher CO2-Abfall bei laufender Beatmung: Kreislauf prüfen, an Embolie denken."
      ],
      zahlen: [
        { w: "35-45 mmHg", t: "endtidales CO2 im Normbereich" }
      ],
      falle: "Sedation mit Sauerstoffbrille und Pulsoxymeter als einziger Überwachung. Der Alarm kommt Minuten zu spät.",
      quellen: ["monitoring2021", "miller2025"],
      frage: {
        q: "Eine sedierte Person erhält 4 Liter Sauerstoff über die Nasenbrille. Welches Signal zeigt einen Atemstillstand zuerst?",
        opt: [
          "Die Kapnografie.",
          "Die Sättigung.",
          "Der Blutdruck.",
          "Das EKG."
        ],
        korrekt: 0,
        erkl: "Unter Sauerstoffgabe hält der Speicher der Lunge die Sättigung für Minuten hoch. Die Kapnografie zeigt den fehlenden Atemzug sofort."
      }
    },
    {
      id: "fu-4", modul: "fuehrung", titel: "Wärme erhalten", pruef: "offen",
      pruefnote: "Schwellen nach NICE CG65. Bitte am Original gegenprüfen.",
      kern: "Miss die Kerntemperatur und halte sie bei 36 Grad oder höher. Wärmen beginnt vor der Einleitung.",
      warum: "Narkose weitet die Gefässe. Wärme fliesst vom Körperkern in die Peripherie, die Kerntemperatur fällt in der ersten Stunde am stärksten. Auskühlung fördert Blutung, Wundinfekt und Herzbelastung beim Zittern.",
      praxis: [
        "Temperatur vor der Einleitung messen. Unter 36 Grad zuerst wärmen, ausser der Eingriff ist dringend.",
        "Vorwärmen mit Warmluft vor der Einleitung.",
        "Ab einer Narkosedauer von 30 Minuten aktiv wärmen.",
        "Temperatur alle 30 Minuten dokumentieren.",
        "Infusionen ab 500 ml und Blutprodukte anwärmen."
      ],
      zahlen: [
        { w: "≥ 36 °C", t: "Kerntemperatur" },
        { w: "30 min", t: "ab dieser Dauer aktiv wärmen" }
      ],
      falle: "Wärmen erst, wenn die Temperatur gefallen ist. Aufwärmen dauert länger als Warmhalten.",
      quellen: ["nice_cg65", "hypo2023"],
      frage: {
        q: "Warum fällt die Kerntemperatur in der ersten Stunde der Narkose am stärksten?",
        opt: [
          "Die Gefässe weiten sich, Wärme verteilt sich vom Kern in die Peripherie.",
          "Der OP-Saal ist zu Beginn am kältesten.",
          "Narkosegase kühlen die Lunge.",
          "Die Infusionen sind kalt."
        ],
        korrekt: 0,
        erkl: "Die Umverteilung ist der Hauptgrund in der ersten Stunde. Vorwärmen der Peripherie verkleinert das Gefälle und damit den Abfall."
      }
    },
    {
      id: "fu-5", modul: "fuehrung", titel: "Narkosetiefe und Wachheit", pruef: "text",
      kern: "Relaxierte Personen unter TIVA brauchen ein prozessiertes EEG. Sie zeigen Wachheit weder durch Bewegung noch durch einen Gaswert.",
      warum: "Bei Narkosegas zeigt die endtidale Konzentration die Dosis im Körper. Bei TIVA fehlt diese Messung. Relaxierung nimmt der Person die Möglichkeit, sich bemerkbar zu machen.",
      praxis: [
        "TIVA plus Relaxierung: prozessiertes EEG ab Einleitung anschliessen.",
        "Zugang, Leitung und Pumpe bei jeder Unklarheit zuerst prüfen.",
        "Narkosegas: Alarm für tiefen MAC-Wert aktivieren.",
        "Zeichen flacher Narkose: Puls- und Druckanstieg, Tränen, Schwitzen, Bewegung.",
        "Verdacht auf Wachheit: Narkose vertiefen, später offen ansprechen und dokumentieren."
      ],
      zahlen: [
        { w: "TIVA + Relaxans", t: "prozessiertes EEG empfohlen" }
      ],
      falle: "Den EEG-Index als Zahl behandeln, ohne die Kurve anzusehen. Muskelaktivität und Artefakte verfälschen den Wert.",
      quellen: ["monitoring2021", "asa_older2025"],
      frage: {
        q: "In welcher Situation empfiehlt die Association of Anaesthetists ausdrücklich ein prozessiertes EEG?",
        opt: [
          "TIVA mit Muskelrelaxierung.",
          "Jede Spinalanästhesie.",
          "Narkosegas ohne Relaxierung.",
          "Jede Sedation mit Midazolam."
        ],
        korrekt: 0,
        erkl: "Die Monitoring-Standards 2021 empfehlen das prozessierte EEG bei TIVA mit Relaxierung. In anderen Situationen ist es eine Option."
      }
    },

    /* ---------- Modul 5: Regionalanästhesie und Schmerz ---------- */
    {
      id: "re-1", modul: "regional", titel: "Spinalanästhesie verstehen", pruef: "offen",
      kern: "Die Spinalanästhesie blockiert zuerst den Sympathikus. Gefässe weiten sich, der Druck fällt. Je höher die Blockade, desto stärker.",
      warum: "Sympathische Fasern sind dünn und reagieren am empfindlichsten. Ihre Blockade reicht rund zwei Segmente höher als die Sensibilität. Ab der oberen Brustwirbelsäule sind die herzbeschleunigenden Fasern betroffen.",
      praxis: [
        "Vor der Punktion: Zugang, Monitoring, Vasopressor aufgezogen.",
        "Ausbreitung mit Kälte prüfen und dokumentieren.",
        "Druckabfall: Vasopressor früh, Volumen ergänzend.",
        "Bradykardie mit Druckabfall: an eine hohe Blockade denken, sofort behandeln.",
        "Übelkeit kurz nach der Punktion ist häufig das erste Zeichen eines tiefen Drucks."
      ],
      zahlen: [
        { w: "Th1-Th4", t: "herzbeschleunigende Fasern" },
        { w: "+2 Segmente", t: "Sympathikusblock über Sensibilität" }
      ],
      falle: "Übelkeit mit einem Antiemetikum behandeln, ohne den Druck zu messen.",
      quellen: ["miller2025"],
      frage: {
        q: "Fünf Minuten nach der Spinalanästhesie klagt die Patientin über Übelkeit. Was prüfst du zuerst?",
        opt: [
          "Den Blutdruck.",
          "Den Blutzucker.",
          "Die Körpertemperatur.",
          "Die Pupillen."
        ],
        korrekt: 0,
        erkl: "Übelkeit ist in dieser Phase meist Folge des Druckabfalls durch die Sympathikusblockade. Der Vasopressor behandelt die Ursache."
      }
    },
    {
      id: "re-2", modul: "regional", titel: "Antikoagulation und rückenmarksnahe Punktion", pruef: "text",
      pruefnote: "DOAK-Intervalle am Leitlinientext geprüft. Intervalle für Heparine bitte am Original gegenprüfen.",
      kern: "Vor jeder rückenmarksnahen Punktion zählt der Abstand zur letzten Dosis. Hohe DOAK-Dosis: 72 Stunden.",
      warum: "Ein Bluterguss im Spinalkanal drückt auf das Rückenmark und führt ohne rasche Operation zur bleibenden Lähmung. Das Risiko steigt mit der Restwirkung des Gerinnungshemmers.",
      praxis: [
        "Präparat, Dosis, letzte Einnahme und Nierenfunktion erfragen.",
        "DOAK in hoher Dosis: mindestens 72 Stunden Pause.",
        "Apixaban in tiefer Dosis: 36 Stunden. Rivaroxaban in tiefer Dosis: 24 Stunden, bei Kreatinin-Clearance unter 30 ml/min 30 Stunden. Dabigatran in tiefer Dosis: 48 Stunden.",
        "Niedermolekulares Heparin: 12 Stunden nach tiefer Dosis, 24 Stunden nach hoher Dosis.",
        "Bei kürzerem Abstand hilft ein Spiegel: unter 30 ng/ml gilt als vertretbar.",
        "Dieselben Abstände gelten für das Entfernen eines Katheters."
      ],
      zahlen: [
        { w: "72 h", t: "DOAK, hohe Dosis" },
        { w: "36 h / 24 h", t: "Apixaban / Rivaroxaban, tiefe Dosis" },
        { w: "12 h / 24 h", t: "NMH tiefe / hohe Dosis" },
        { w: "< 30 ng/ml", t: "DOAK-Spiegel vertretbar" }
      ],
      falle: "Die Nierenfunktion übersehen. Bei eingeschränkter Clearance wirken DOAK und Heparine länger.",
      quellen: ["asra2025", "esaic_esra2022"],
      frage: {
        q: "Ein Patient nimmt Apixaban 2 × 5 mg bei Vorhofflimmern. Wie lange liegt die letzte Dosis vor einer Spinalanästhesie mindestens zurück?",
        opt: [
          "72 Stunden",
          "12 Stunden",
          "24 Stunden",
          "36 Stunden"
        ],
        korrekt: 0,
        erkl: "2 × 5 mg ist eine hohe Dosis. ASRA 2025 und ESAIC/ESRA 2022 nennen dafür 72 Stunden. 36 Stunden gelten für die tiefe Dosis von 2 × 2.5 mg."
      }
    },
    {
      id: "re-3", modul: "regional", titel: "Lokalanästhetika sicher dosieren", pruef: "offen",
      pruefnote: "Höchstdosen sind Richtwerte aus Lehrbuch und Fachinformation.",
      kern: "Die Vergiftung mit Lokalanästhetika verhinderst du mit vier Gewohnheiten: Ultraschall, Aspiration, Gabe in Portionen, tiefste wirksame Dosis.",
      warum: "Lokalanästhetika blockieren Natriumkanäle auch in Gehirn und Herz. Gelangt eine grosse Menge rasch ins Blut, folgen Krampfanfall und Herzstillstand.",
      praxis: [
        "Höchstdosis vor dem Aufziehen ausrechnen, nach Körpergewicht.",
        "Ultraschall einsetzen, wo das Verfahren es erlaubt.",
        "Vor jeder Portion aspirieren. In Portionen von 3 bis 5 ml spritzen.",
        "Während der Gabe mit der Person sprechen. Frühzeichen: Kribbeln um den Mund, Metallgeschmack, Ohrensausen.",
        "Lipidemulsion 20 % in Reichweite. Standort kennen."
      ],
      zahlen: [
        { w: "2 mg/kg", t: "Bupivacain, Richtwert" },
        { w: "3 mg/kg", t: "Ropivacain, Richtwert" },
        { w: "3-5 ml", t: "pro Portion, dann aspirieren" }
      ],
      falle: "Mehrere Blockaden und eine Wundinfiltration durch die Chirurgie zusammenzählen vergessen. Die Summe zählt.",
      quellen: ["last2026", "asra_last2020", "fachinfo"],
      frage: {
        q: "Welches Zeichen spricht während einer Blockade früh für eine beginnende Vergiftung?",
        opt: [
          "Kribbeln um den Mund und Metallgeschmack.",
          "Juckreiz an der Einstichstelle.",
          "Warmes Gefühl im blockierten Arm.",
          "Trockener Mund."
        ],
        korrekt: 0,
        erkl: "Zentralnervöse Frühzeichen gehen dem Krampfanfall voraus. Stopp der Injektion, Sauerstoff, Hilfe rufen, Lipidemulsion bereitmachen."
      }
    },
    {
      id: "re-4", modul: "regional", titel: "Schmerz mehrgleisig behandeln", pruef: "abstract",
      kern: "Basis sind zwei Nichtopioide plus ein regionales Verfahren. Opioide sind die Reserve, nicht das Fundament.",
      warum: "Verschiedene Wirkorte ergänzen sich. Weniger Opioid bedeutet weniger Übelkeit, weniger Atemdepression und schnellere Mobilisation.",
      praxis: [
        "Paracetamol plus ein nichtsteroidales Antirheumatikum, sofern nichts dagegen spricht.",
        "Regionale Technik oder Wundinfiltration passend zum Eingriff. PROSPECT gibt Empfehlungen pro Eingriff.",
        "Dexamethason zur Einleitung senkt Übelkeit und Schmerz.",
        "Opioid nach Bedarf, in kleinen Schritten, mit Messung von Schmerz und Sedation.",
        "Den Plan für die ersten 24 Stunden vor der Ausleitung festlegen."
      ],
      zahlen: [
        { w: "2 + 1", t: "zwei Nichtopioide plus Regionalverfahren" }
      ],
      falle: "Nichtsteroidale Antirheumatika bei eingeschränkter Nierenfunktion oder Blutungsrisiko ungeprüft geben.",
      quellen: ["ponv2025", "prospect"],
      frage: {
        q: "Welcher Effekt einer opioidsparenden Schmerztherapie ist am besten belegt?",
        opt: [
          "Weniger Übelkeit und Erbrechen nach der Operation.",
          "Vollständige Schmerzfreiheit ohne Opioide bei allen Eingriffen.",
          "Kürzere Operationsdauer.",
          "Weniger Wundinfekte."
        ],
        korrekt: 0,
        erkl: "Die PONV-Leitlinie 2025 nennt Paracetamol, nichtsteroidale Antirheumatika und Regionalverfahren als wirksame Wege, das Übelkeitsrisiko zu senken."
      }
    },
    {
      id: "re-5", modul: "regional", titel: "Blockaden sicher anlegen", pruef: "abstract",
      kern: "Vor jeder Blockade ein kurzer Stopp: richtige Person, richtige Seite, richtige Dosis. Danach Ultraschall mit sichtbarer Nadelspitze.",
      warum: "Blockaden auf der falschen Seite sind vermeidbare Ereignisse. Ultraschall senkt die nötige Dosis und macht Gefässe sichtbar. Die Kombination mit Nervenstimulation senkt bei Blockaden mit motorischem Anteil das Risiko für Nervenschäden.",
      praxis: [
        "Unmittelbar vor dem Stich: Seite mit Markierung und Einwilligung abgleichen.",
        "Monitoring und Zugang wie bei einer Narkose.",
        "Nadelspitze im Bild halten. Bei Schmerz oder hohem Spritzwiderstand stoppen.",
        "Bei motorischen Nerven Ultraschall mit Nervenstimulation kombinieren.",
        "Nach der Blockade 30 Minuten überwachen."
      ],
      zahlen: [
        { w: "30 min", t: "Überwachung nach der Blockade" }
      ],
      falle: "Die Seitenkontrolle beim Team-Time-out als erledigt betrachten. Zwischen Time-out und Stich liegen oft Minuten und ein Lagewechsel.",
      quellen: ["siaarti2025", "last2026"],
      frage: {
        q: "Wann erfolgt die Seitenkontrolle vor einer Nervenblockade?",
        opt: [
          "Unmittelbar vor dem Einstich, am Abgleich mit Markierung und Einwilligung.",
          "Am Vortag bei der Prämedikation, das reicht.",
          "Nach der Blockade, zur Dokumentation.",
          "Einmal beim Betreten des Vorbereitungsraums."
        ],
        korrekt: 0,
        erkl: "Die Kontrolle direkt vor dem Stich schliesst die Lücke zwischen Time-out und Punktion."
      }
    },

    /* ---------- Modul 6: Ausleitung und Aufwachraum ---------- */
    {
      id: "au-1", modul: "aufwach", titel: "Sicher extubieren", pruef: "text",
      pruefnote: "TOF-Schwelle an der ASA-Zusammenfassung geprüft.",
      kern: "Extubation ist ein geplanter Schritt mit eigenen Kriterien: wach, kräftig, ausreichend atmend, gemessen erholt.",
      warum: "Viele Atemwegskomplikationen ereignen sich bei der Ausleitung. Restrelaxierung, Laryngospasmus und Verlegung treffen auf eine Person ohne gesicherten Atemweg.",
      praxis: [
        "TOF-Quotient 0.9 oder höher, quantitativ gemessen.",
        "Person öffnet die Augen und befolgt Aufforderungen.",
        "Spontanatmung mit ausreichendem Atemzugvolumen und normalem CO2.",
        "Rachen absaugen, 100 % Sauerstoff, Beissschutz.",
        "Risiko-Atemweg: Plan für das Scheitern ansagen, Material und Hilfe bereit, Sauerstoff nach der Extubation weitergeben."
      ],
      zahlen: [
        { w: "≥ 0.9", t: "TOF-Quotient" },
        { w: "100 %", t: "Sauerstoff vor Extubation" }
      ],
      falle: "Extubation im Zwischenstadium: nicht mehr tief, noch nicht wach. In dieser Phase droht der Laryngospasmus.",
      quellen: ["asa_nmb2023", "aidaa_ext2025"],
      frage: {
        q: "Welche Kombination erlaubt die Extubation?",
        opt: [
          "TOF-Quotient 0.92, Augen offen, befolgt Aufforderungen, atmet ruhig.",
          "Vier Zuckungen sichtbar, hustet am Tubus, Augen geschlossen.",
          "TOF-Quotient 0.6, atmet spontan.",
          "Keine Messung, die Operation ist beendet."
        ],
        korrekt: 0,
        erkl: "Alle Kriterien zusammen zählen. Husten am Tubus ohne Wachheit zeigt das Zwischenstadium mit Risiko für Laryngospasmus."
      }
    },
    {
      id: "au-2", modul: "aufwach", titel: "Übelkeit verhindern", pruef: "abstract",
      pruefnote: "An einer Zusammenfassung der Leitlinie geprüft.",
      kern: "Erwachsene mit mindestens einem Risikofaktor erhalten zwei Prophylaxen aus verschiedenen Klassen. Ab drei Faktoren drei bis vier.",
      warum: "Die meisten Operierten tragen mindestens einen Risikofaktor. Die fünfte Konsensus-Leitlinie setzt deshalb auf Vorbeugung in Kombination statt auf Abwarten.",
      praxis: [
        "Apfel-Score erheben: Frau, Nichtraucherin, frühere Übelkeit oder Reisekrankheit, Opioide nach der Operation.",
        "Grundrisiko senken: Propofol-TIVA, Opioide sparen, Regionalverfahren, ausreichend Flüssigkeit.",
        "1 bis 2 Faktoren: zwei Wirkstoffe, zum Beispiel Dexamethason plus Ondansetron.",
        "3 bis 4 Faktoren: drei bis vier Wirkstoffe und alle Massnahmen zur Senkung des Grundrisikos.",
        "Übelkeit trotz Prophylaxe: Wirkstoff aus einer anderen Klasse geben."
      ],
      zahlen: [
        { w: "10-20-40-60-80 %", t: "Risiko bei 0 bis 4 Faktoren" },
        { w: "2", t: "Prophylaxen ab einem Faktor" }
      ],
      falle: "Bei Übelkeit im Aufwachraum Ondansetron wiederholen, obwohl es zur Prophylaxe lief. Eine zweite Dosis derselben Klasse bringt wenig.",
      quellen: ["ponv2025"],
      frage: {
        q: "Nichtraucherin, 34 Jahre, laparoskopische Operation, Opioide nach der Operation geplant. Wie viele Risikofaktoren nach Apfel, und was folgt?",
        opt: [
          "Drei Faktoren: drei bis vier Prophylaxen plus Senkung des Grundrisikos.",
          "Ein Faktor: keine Prophylaxe nötig.",
          "Zwei Faktoren: ein Wirkstoff reicht.",
          "Vier Faktoren: Operation verschieben."
        ],
        korrekt: 0,
        erkl: "Frau, Nichtraucherin und Opioide nach der Operation ergeben drei Faktoren und rund 60 % Risiko. Die Leitlinie 2025 empfiehlt drei bis vier Wirkstoffe."
      }
    },
    {
      id: "au-3", modul: "aufwach", titel: "Aufwachraum: überwachen und übergeben", pruef: "abstract",
      kern: "Die Überwachung endet nicht mit der Operation. Druckabfälle nach dem Eingriff bleiben oft unbemerkt und dauern lang.",
      warum: "Im Aufwachraum wirken Opioide, Relaxanzien und Narkosemittel nach. Auf der Station sinkt die Messdichte. POQI 2024 hält tiefen Druck nach der Operation für mindestens so bedeutsam wie während der Operation.",
      praxis: [
        "Transport mit Sauerstoff und Überwachung nach Risiko.",
        "Übergabe strukturiert und ohne parallele Tätigkeiten: Person, Eingriff, Narkose, Besonderheiten, Plan.",
        "Im Aufwachraum mindestens Sättigung, Blutdruck, EKG, Atemfrequenz, Bewusstsein, Schmerz, Temperatur.",
        "Verlegungskriterien schriftlich festlegen und prüfen.",
        "Ziele und Grenzwerte für die Station mitgeben."
      ],
      zahlen: [
        { w: "> 60 mmHg", t: "mittlerer Druck gilt auch nach der Operation" }
      ],
      falle: "Übergabe, während die Pflege den Monitor anschliesst. Die Hälfte der Information geht verloren.",
      quellen: ["monitoring2021", "poqi2024"],
      frage: {
        q: "Was sagt POQI 2024 über tiefen Blutdruck nach der Operation?",
        opt: [
          "Er bleibt oft unbemerkt, dauert lang und ist mindestens so bedeutsam wie der Druckabfall im OP.",
          "Er ist harmlos, solange die Person wach ist.",
          "Er tritt nach Spinalanästhesie nie auf.",
          "Er braucht keine Behandlung unter 50 mmHg."
        ],
        korrekt: 0,
        erkl: "Auf der Station wird seltener gemessen. Druckabfälle bleiben dadurch länger unbehandelt."
      }
    },
    {
      id: "au-4", modul: "aufwach", titel: "Delir erkennen", pruef: "text",
      kern: "Delir findest du mit einem geprüften Test, nicht mit dem Eindruck. Beginne im Aufwachraum und teste mindestens drei Tage lang täglich.",
      warum: "Die stille Form mit Rückzug und Schläfrigkeit ist häufig und wird ohne Test übersehen. Delir verlängert den Aufenthalt und geht mit bleibendem kognitivem Abbau einher.",
      praxis: [
        "Geprüften Test verwenden, zum Beispiel 4AT, CAM-ICU oder Nu-DESC.",
        "Erster Test im Aufwachraum, danach mindestens einmal täglich über drei Tage.",
        "Ursachen suchen: Schmerz, Harnverhalt, Infekt, Hypoxie, Medikamente, Entzug.",
        "Nicht medikamentös behandeln: Brille, Hörgerät, Tageslicht, Schlaf, Angehörige, Mobilisation.",
        "Dexmedetomidin: Nutzen gegen Bradykardie und Druckabfall abwägen."
      ],
      zahlen: [
        { w: "≥ 3 Tage", t: "täglich testen" }
      ],
      falle: "Eine ruhige, schläfrige Person als «angenehm» einstufen. Das stille Delir ist häufiger als das unruhige.",
      quellen: ["esaic_delir2023", "asa_older2025"],
      frage: {
        q: "Wie lange und wie oft testest du nach der ESAIC-Leitlinie auf Delir?",
        opt: [
          "Ab dem Aufwachraum mindestens einmal täglich über mindestens drei Tage.",
          "Einmal vor der Verlegung aus dem Aufwachraum.",
          "Bei Auffälligkeiten nach Einschätzung der Pflege.",
          "Am Tag der Entlassung."
        ],
        korrekt: 0,
        erkl: "Die ESAIC-Leitlinie verlangt einen geprüften Test, Beginn im Aufwachraum oder spätestens am ersten Tag, mindestens einmal täglich über drei Tage."
      }
    },
    {
      id: "au-5", modul: "aufwach", titel: "Atemdepression im Aufwachraum", pruef: "offen",
      kern: "Schläfrigkeit kommt vor der Atemdepression. Miss Sedation und Atemfrequenz, nicht allein die Sättigung.",
      warum: "Opioide dämpfen den Atemantrieb und das Bewusstsein. Restrelaxierung schwächt die Rachenmuskulatur. Unter Sauerstoff bleibt die Sättigung lange normal, während das CO2 steigt.",
      praxis: [
        "Sedationsgrad und Atemfrequenz bei jeder Kontrolle erheben.",
        "Risiko erhöht bei: Schlafapnoe, Adipositas, hohem Alter, Niereninsuffizienz, Kombination mit Beruhigungsmitteln.",
        "Schnarchen und paradoxe Atmung sind Zeichen einer Verlegung: Kopf überstrecken, Esmarch-Handgriff.",
        "Opioidwirkung: ansprechen, stimulieren, Sauerstoff, Naloxon in kleinen Schritten titrieren.",
        "Verdacht auf Restrelaxierung: TOF messen, Sugammadex oder Neostigmin nach Messwert."
      ],
      zahlen: [
        { w: "< 10 /min", t: "Atemfrequenz: handeln" },
        { w: "40 µg", t: "Naloxon pro Schritt (Erwachsene)" }
      ],
      falle: "Naloxon als Bolus von 0.4 mg. Die Analgesie bricht zusammen, Druck und Puls schnellen hoch.",
      quellen: ["monitoring2021", "asa_nmb2023", "fachinfo"],
      frage: {
        q: "Welches Zeichen warnt am frühesten vor einer opioidbedingten Atemdepression?",
        opt: [
          "Zunehmende Schläfrigkeit.",
          "Sättigung unter 90 % bei Sauerstoffgabe.",
          "Blaue Lippen.",
          "Bluthochdruck."
        ],
        korrekt: 0,
        erkl: "Sedation geht der Atemdepression voraus. Unter Sauerstoff fällt die Sättigung spät."
      }
    }
  ],

  krisen: [
    {
      id: "kr-ana", titel: "Anaphylaxie", pruef: "text",
      erkennen: "Unerklärter Druckabfall, Tachykardie oder Bradykardie, Bronchospasmus. Hautzeichen fehlen oft.",
      sofort: [
        "Hilfe rufen. Auslöser stoppen: Antibiotikum, Relaxans, Farbstoff, Kolloid, Chlorhexidin, Latex.",
        "Adrenalin 50 µg i.v. (0.5 ml der Lösung 1 mg/10 ml). Wiederholen nach Wirkung.",
        "Ohne Venenzugang: 0.5 mg i.m.",
        "100 % Sauerstoff. Kapnografie-Kurve sichern.",
        "Kristalloid 500 bis 1000 ml rasch, wiederholen. Bis 3 bis 5 Liter sind möglich. Kein Kolloid.",
        "Systolischer Druck unter 50 mmHg oder Kreislaufstillstand: Herzdruckmassage beginnen."
      ],
      dann: [
        "Schlechte Antwort auf Boli: Adrenalin-Infusion starten.",
        "Weiter refraktär: Noradrenalin oder Vasopressin zusätzlich. Unter Betablocker Glucagon 1 mg i.v.",
        "Bronchospasmus: Fehllage ausschliessen, Salbutamol vernebeln.",
        "Tryptase abnehmen: sobald stabil, nach 1 bis 4 Stunden, nach mindestens 24 Stunden.",
        "Allergologische Abklärung anmelden. Person schriftlich informieren."
      ],
      zahlen: [
        { w: "50 µg", t: "Adrenalin i.v., Erwachsene" },
        { w: "< 50 mmHg", t: "systolisch: Herzdruckmassage" },
        { w: "1-4 h", t: "zweite Tryptase" }
      ],
      quellen: ["rcuk2024"],
      frage: {
        q: "Perioperative Anaphylaxie beim Erwachsenen mit liegendem Venenzugang. Welche erste Adrenalin-Dosis nennt der RCUK-Algorithmus?",
        opt: ["50 µg i.v.", "1 mg i.v.", "0.5 mg i.v.", "5 µg i.v."],
        korrekt: 0,
        erkl: "50 µg i.v., titriert nach Wirkung. 1 mg i.v. ist die Dosis im Kreislaufstillstand. 0.5 mg ist die Dosis i.m. ohne Venenzugang."
      }
    },
    {
      id: "kr-mh", titel: "Maligne Hyperthermie", pruef: "text",
      pruefnote: "Dantrolen-Dosierung am Leitlinientext geprüft. Begleitmassnahmen bitte am Original gegenprüfen.",
      erkennen: "Unerklärt steigendes CO2 trotz höherer Beatmung, Tachykardie, Muskelrigidität, später Temperaturanstieg.",
      sofort: [
        "Narkosegas und Succinylcholin stoppen. Verdampfer entfernen. Hilfe rufen, Notfall erklären.",
        "100 % Sauerstoff mit hohem Fluss, Atemminutenvolumen auf das Zwei- bis Dreifache.",
        "Auf TIVA wechseln. Aktivkohlefilter in beide Schenkel, falls vorhanden.",
        "Dantrolen 2 bis 2.5 mg/kg i.v., höchstens 300 mg pro Dosis.",
        "Alle 10 Minuten wiederholen, bis CO2, Puls und Temperatur fallen.",
        "Mehr Dantrolen beschaffen. Für eine erwachsene Person sind bis 1200 mg nötig."
      ],
      dann: [
        "Aktiv kühlen bei Temperatur über 38.5 Grad.",
        "Hyperkaliämie, Azidose und Rhythmusstörungen behandeln. Keine Kalziumantagonisten.",
        "Urinfluss hoch halten, Kreatinkinase und Myoglobin kontrollieren.",
        "Gesamtdosis über 10 mg/kg: Diagnose überdenken.",
        "Intensivstation für mindestens 24 Stunden. Abklärung im MH-Zentrum anmelden."
      ],
      zahlen: [
        { w: "2-2.5 mg/kg", t: "Dantrolen pro Dosis" },
        { w: "10 min", t: "Wiederholung" },
        { w: "1200 mg", t: "Vorrat für eine erwachsene Person" }
      ],
      quellen: ["emhg2024"],
      frage: {
        q: "Welche Dantrolen-Dosis nennt die EMHG-Leitlinie 2024 für den Beginn?",
        opt: ["2 bis 2.5 mg/kg i.v., Wiederholung alle 10 Minuten", "0.1 mg/kg i.v. einmalig", "10 mg/kg als Kurzinfusion über 2 Stunden", "20 mg absolut, unabhängig vom Gewicht"],
        korrekt: 0,
        erkl: "2 bis 2.5 mg/kg nach tatsächlichem Körpergewicht, höchstens 300 mg pro Dosis, Wiederholung alle 10 Minuten."
      }
    },
    {
      id: "kr-last", titel: "Lokalanästhetika-Vergiftung", pruef: "text",
      pruefnote: "Lipid-Dosierung an der ASRA-Checkliste geprüft. Reanimationsdetails bitte am Original gegenprüfen.",
      erkennen: "Kribbeln um den Mund, Metallgeschmack, Unruhe, Krampfanfall, Rhythmusstörung, Kreislaufstillstand nach einer Blockade.",
      sofort: [
        "Injektion stoppen. Hilfe rufen. Lipidemulsion 20 % holen lassen.",
        "Atemweg sichern, 100 % Sauerstoff.",
        "Krampfanfall mit einem Benzodiazepin behandeln.",
        "Lipid 20 %: über 70 kg Bolus 100 ml in 2 bis 3 Minuten, danach 250 ml in 15 bis 20 Minuten.",
        "Unter 70 kg: Bolus 1.5 ml/kg, danach Infusion.",
        "Bei Instabilität Bolus wiederholen oder Infusion verdoppeln. Höchstdosis 12 ml/kg."
      ],
      dann: [
        "Reanimation mit kleinen Adrenalin-Dosen, höchstens 1 µg/kg.",
        "Meiden: Vasopressin, Kalziumantagonisten, Betablocker, Lidocain.",
        "Früh an extrakorporale Unterstützung denken.",
        "Lipid nach Stabilisierung mindestens 15 Minuten weitergeben.",
        "Überwachen: 2 Stunden nach Krampfanfall, 4 bis 6 Stunden nach Kreislaufinstabilität."
      ],
      zahlen: [
        { w: "100 ml", t: "Lipid 20 % als Bolus über 70 kg" },
        { w: "1.5 ml/kg", t: "Bolus unter 70 kg" },
        { w: "12 ml/kg", t: "Höchstdosis" }
      ],
      quellen: ["asra_last2020", "last2026"],
      frage: {
        q: "Krampfanfall nach Plexusblockade bei einem Mann mit 80 kg. Welcher Lipid-Bolus?",
        opt: ["100 ml Lipidemulsion 20 % über 2 bis 3 Minuten", "10 ml Lipidemulsion 20 %", "500 ml Lipidemulsion 10 % als Dauerinfusion über 6 Stunden", "Kein Lipid ohne Kreislaufstillstand"],
        korrekt: 0,
        erkl: "Die ASRA-Checkliste nennt über 70 kg einen Bolus von rund 100 ml, danach rund 250 ml über 15 bis 20 Minuten. Lipid ist schon bei schweren zentralnervösen Zeichen angezeigt."
      }
    },
    {
      id: "kr-cico", titel: "Intubation unmöglich, Oxygenierung unmöglich", pruef: "text",
      pruefnote: "Abfolge am Leitlinientext geprüft. Technikschritte der Koniotomie bitte am Original gegenprüfen.",
      erkennen: "Intubation, Larynxmaske und Maskenbeatmung gescheitert. Keine CO2-Kurve. Sättigung fällt.",
      sofort: [
        "Laut erklären: «Intubation unmöglich, Oxygenierung unmöglich.» Hilfe rufen.",
        "100 % Sauerstoff über Maske oder Nase weiter anbieten.",
        "Volle Relaxierung sicherstellen.",
        "Hals überstrecken, Ringknorpelmembran tasten.",
        "Koniotomie mit Skalpell: Schnitt, Bougie in die Luftröhre, Tubus 6.0 darüber.",
        "Blocken, beatmen, CO2-Kurve prüfen."
      ],
      dann: [
        "Tubus fixieren, Lage mit Kapnografie bestätigen.",
        "Chirurgische Versorgung des Zugangs planen.",
        "Team-Nachbesprechung, Dokumentation, Atemwegspass für die Person."
      ],
      zahlen: [
        { w: "Plan D", t: "nach A, B und C" },
        { w: "6.0", t: "Tubusgrösse über den Bougie" }
      ],
      quellen: ["das2025"],
      frage: {
        q: "Was ist der häufigste Fehler in dieser Lage?",
        opt: ["Zögern vor der Koniotomie.", "Zu frühe Koniotomie.", "Zu viel Relaxans.", "Zu viel Sauerstoff."],
        korrekt: 0,
        erkl: "Die DAS-Leitlinie betont den raschen Wechsel durch die Pläne. Hypoxie verursacht den Schaden, nicht der Zugang durch den Hals."
      }
    },
    {
      id: "kr-hypot", titel: "Schwerer Druckabfall", pruef: "offen",
      pruefnote: "Strukturhilfe nach QRH und POQI. Kein wörtlicher Algorithmus einer Leitlinie.",
      erkennen: "Mittlerer Druck unter 60 mmHg, der auf die üblichen Massnahmen nicht anspricht.",
      sofort: [
        "Messung prüfen: Manschette, Druckaufnehmer, Puls tasten, CO2-Kurve ansehen.",
        "Narkosetiefe reduzieren. 100 % Sauerstoff.",
        "Vasopressor geben, Volumenbolus, Beine hoch.",
        "Chirurgie fragen: Blutung, Zug am Bauchfell, Kompression der Hohlvene, Zement, Gasinsufflation.",
        "Rhythmus ansehen und behandeln.",
        "Fällt das CO2 mit: Herzzeitvolumen ist tief. Hilfe rufen."
      ],
      dann: [
        "Vier Ursachen durchgehen: Vorlast, Herzleistung, Gefässweite, Rhythmus.",
        "Gezielt denken an: Blutung, Anaphylaxie, Spannungspneumothorax, Embolie, Herzinfarkt, hohe Spinalanästhesie, Medikamentenfehler.",
        "Arterielle Druckmessung und Echokardiografie einsetzen.",
        "Kein Puls: Reanimation beginnen."
      ],
      zahlen: [
        { w: "< 60 mmHg", t: "mittlerer Druck: handeln" }
      ],
      quellen: ["qrh", "poqi2024"],
      frage: {
        q: "Der Druck fällt plötzlich, gleichzeitig halbiert sich das endtidale CO2 bei unveränderter Beatmung. Was bedeutet das?",
        opt: ["Das Herzzeitvolumen ist stark gefallen.", "Die Beatmung ist zu hoch eingestellt.", "Die Narkose ist zu flach.", "Der CO2-Sensor ist verstopft, sonst nichts."],
        korrekt: 0,
        erkl: "Weniger Blutfluss durch die Lunge bringt weniger CO2 in die Ausatemluft. Die Kombination aus Druck- und CO2-Abfall zeigt einen kritischen Kreislauf."
      }
    },
    {
      id: "kr-hypox", titel: "Sättigungsabfall unter Narkose", pruef: "offen",
      pruefnote: "Strukturhilfe nach QRH. Kein wörtlicher Algorithmus einer Leitlinie.",
      erkennen: "Fallende Sättigung bei beatmeter Person.",
      sofort: [
        "100 % Sauerstoff, hoher Frischgasfluss.",
        "Von Hand beatmen: Widerstand und Dehnbarkeit fühlen.",
        "CO2-Kurve ansehen. Keine Kurve: Fehllage, Diskonnektion oder Kreislaufstillstand.",
        "Vom Gerät zur Person prüfen: Sauerstoffquelle, Schläuche, Filter, Tubus.",
        "Beide Lungen abhören, Tubustiefe prüfen, absaugen.",
        "Im Zweifel mit Beatmungsbeutel und eigener Sauerstoffquelle weiterbeatmen."
      ],
      dann: [
        "Hoher Widerstand: Bronchospasmus, Tubusknick, Sekret, Biss.",
        "Einseitiges Atemgeräusch: einseitige Intubation oder Pneumothorax.",
        "Normale Beatmung, tiefe Sättigung: Atelektase, Aspiration, Lungenödem, Embolie.",
        "Rekrutierung und PEEP bei Atelektase.",
        "Blutgasanalyse zur Bestätigung."
      ],
      zahlen: [
        { w: "100 %", t: "Sauerstoff als erster Schritt" }
      ],
      quellen: ["qrh", "puma2022"],
      frage: {
        q: "Sättigung fällt, du übernimmst die Beatmung von Hand. Warum?",
        opt: ["Du fühlst Widerstand und Dehnbarkeit und trennst Gerät und Person als Ursache.", "Handbeatmung liefert mehr Sauerstoff als das Gerät.", "Das Gerät ist bei Sättigungsabfall immer defekt.", "Damit die Alarme verstummen."],
        korrekt: 0,
        erkl: "Die Hand liefert sofort Information über Atemweg und Lunge. Zusammen mit der CO2-Kurve grenzt das die Ursache in Sekunden ein."
      }
    }
  ],

  medikamente: {
    hinweis: "Richtwerte für Erwachsene aus Lehrbuch und Fachinformation. Fachinformation und Klinikstandard gehen vor.",
    quellen: ["miller2025", "fachinfo", "asa_nmb2023", "ponv2025", "rcuk2024", "emhg2024", "asra_last2020"],
    liste: [
      { name: "Propofol", gruppe: "Hypnotika", dosis: "1.5-2.5 mg/kg zur Einleitung", beginn: "30-40 s", dauer: "5-10 min", merke: "Senkt den Druck. Wenig Übelkeit. Bei Alter und Schock Dosis reduzieren." },
      { name: "Etomidat", gruppe: "Hypnotika", dosis: "0.2-0.3 mg/kg", beginn: "30-60 s", dauer: "3-5 min", merke: "Kreislaufstabil. Hemmt die Kortisolbildung. Muskelzuckungen." },
      { name: "Esketamin", gruppe: "Hypnotika", dosis: "0.5-1 mg/kg zur Einleitung", beginn: "30-60 s", dauer: "10-15 min", merke: "Erhält Druck und Atmung. Schmerzlindernd. Träume beim Erwachen." },
      { name: "Thiopental", gruppe: "Hypnotika", dosis: "3-5 mg/kg", beginn: "30 s", dauer: "5-10 min", merke: "Senkt den Hirndruck. Gewebeschaden bei Paravasat." },
      { name: "Midazolam", gruppe: "Hypnotika", dosis: "1-2.5 mg titriert", beginn: "2-3 min", dauer: "30-60 min", merke: "Angstlösend, Erinnerungslücke. Bei alten Personen meiden." },
      { name: "Fentanyl", gruppe: "Opioide", dosis: "1-3 µg/kg", beginn: "2-3 min", dauer: "30-60 min", merke: "Sammelt sich bei wiederholter Gabe und Infusion an." },
      { name: "Sufentanil", gruppe: "Opioide", dosis: "0.1-0.3 µg/kg", beginn: "2-3 min", dauer: "30-45 min", merke: "Stärkstes Opioid im Alltag. Gut steuerbar als Infusion." },
      { name: "Remifentanil", gruppe: "Opioide", dosis: "0.1-0.5 µg/kg/min", beginn: "1-2 min", dauer: "3-5 min", merke: "Endet abrupt. Anschlussanalgesie vorher planen." },
      { name: "Rocuronium", gruppe: "Relaxanzien", dosis: "0.6 mg/kg, Blitzeinleitung 1.0-1.2 mg/kg", beginn: "60-90 s", dauer: "30-40 min, hohe Dosis über 60 min", merke: "Mit Sugammadex in jeder Tiefe aufhebbar." },
      { name: "Succinylcholin", gruppe: "Relaxanzien", dosis: "1-1.5 mg/kg", beginn: "45-60 s", dauer: "5-10 min", merke: "Auslöser der malignen Hyperthermie. Kaliumanstieg. Nicht bei Verbrennung, Lähmung, langer Bettruhe." },
      { name: "Cisatracurium", gruppe: "Relaxanzien", dosis: "0.1-0.15 mg/kg", beginn: "2-3 min", dauer: "40-60 min", merke: "Abbau unabhängig von Leber und Niere. Sugammadex wirkt nicht." },
      { name: "Sugammadex", gruppe: "Aufhebung", dosis: "2 / 4 / 16 mg/kg nach Blockadetiefe", beginn: "1-3 min", dauer: "", merke: "Bindet Rocuronium und Vecuronium. Messung bleibt Pflicht." },
      { name: "Neostigmin", gruppe: "Aufhebung", dosis: "0.03-0.05 mg/kg, höchstens 5 mg", beginn: "Maximum nach 10 min", dauer: "", merke: "Allein bei minimaler Blockade. Mit Glycopyrronium oder Atropin kombinieren." },
      { name: "Ephedrin", gruppe: "Kreislauf", dosis: "5-10 mg als Bolus", beginn: "1 min", dauer: "10-15 min", merke: "Hebt Druck und Puls. Wirkung lässt bei Wiederholung nach." },
      { name: "Phenylephrin", gruppe: "Kreislauf", dosis: "50-100 µg als Bolus", beginn: "unter 1 min", dauer: "5-10 min", merke: "Reine Gefässverengung. Puls sinkt reflektorisch." },
      { name: "Noradrenalin", gruppe: "Kreislauf", dosis: "5-10 µg als Bolus, Infusion 0.02-0.2 µg/kg/min", beginn: "unter 1 min", dauer: "1-2 min", merke: "Standard bei anhaltend tiefem Druck. Verdünnung nach Klinikstandard." },
      { name: "Atropin", gruppe: "Kreislauf", dosis: "0.5 mg", beginn: "1 min", dauer: "30-60 min", merke: "Bei Bradykardie mit Druckabfall." },
      { name: "Adrenalin", gruppe: "Notfall", dosis: "Anaphylaxie 50 µg i.v., Reanimation 1 mg i.v.", beginn: "sofort", dauer: "Minuten", merke: "Verdünnung laut ansagen. 1 mg/10 ml für Boli." },
      { name: "Dantrolen", gruppe: "Notfall", dosis: "2-2.5 mg/kg, alle 10 min wiederholen", beginn: "Minuten", dauer: "", merke: "Standort und Vorrat kennen. Auflösen braucht mehrere Personen." },
      { name: "Lipidemulsion 20 %", gruppe: "Notfall", dosis: "Bolus 100 ml über 70 kg, sonst 1.5 ml/kg", beginn: "Minuten", dauer: "", merke: "Bei Vergiftung mit Lokalanästhetika. Höchstdosis 12 ml/kg." },
      { name: "Naloxon", gruppe: "Notfall", dosis: "40 µg pro Schritt, titrieren", beginn: "1-2 min", dauer: "30-45 min", merke: "Wirkt kürzer als viele Opioide. Nachüberwachen." },
      { name: "Dexamethason", gruppe: "Übelkeit", dosis: "4-8 mg zur Einleitung", beginn: "Stunden", dauer: "bis 24 h", merke: "Nach dem Einschlafen geben. Brennen im Dammbereich bei wacher Person." },
      { name: "Ondansetron", gruppe: "Übelkeit", dosis: "4 mg gegen Ende der Operation", beginn: "Minuten", dauer: "4-8 h", merke: "Verlängert die QT-Zeit. Kopfschmerz, Verstopfung." },
      { name: "Droperidol", gruppe: "Übelkeit", dosis: "0.625-1.25 mg gegen Ende der Operation", beginn: "Minuten", dauer: "bis 12 h", merke: "Verlängert die QT-Zeit. Nicht bei Parkinson." }
    ]
  }
};
