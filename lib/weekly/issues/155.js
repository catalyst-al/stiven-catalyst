// Management Review, No. 155: Light to work by: why the right light depends on the task and not on the room, how much
// the German rule asks for each kind of work, the six things good light must do, what raising the light at a control
// desk changed for sixteen operators, and how lighting is measured and checked. Block: Operations. Facts and their
// sources: docs/revista/management-review-nr-155.md. Read in full: ASR A3.4 "Beleuchtung und Sichtverbindung" (BAuA,
// May 2023: sections 1–10 and Annex 3; Annex 4, outdoor work, only skimmed), HSE HSG38 "Lighting at work" (second
// edition, 1997; the main text, paragraphs 1–98 with the tables, and Appendix 2; the lamp tables of Appendix 1 only
// skimmed), Zakerian et al. (2018), Annals of Occupational and Environmental Medicine (the publisher's PDF), Ferreira et
// al. (2026), Frontiers in Public Health, and Bao et al. (2021), Scientific Reports (both at PubMed Central). Not used:
// Buchanan et al. (1991) on light and dispensing errors (only the abstract opened), Flynn et al. (2002) and an Auburn
// thesis on light and medication errors (the servers did not deliver the files). The Hawthorne lighting data are in
// No. 112, light for visual inspection in No. 125, slips and housekeeping in No. 100.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const lx = (n) => x(`${n} lx`, `${n.replace(",", ".")} lx`, `${n.replace(",", ".")} lx`);

export default {
  number: 155,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Light", "Drita", "Licht"), x("to work by", "për të punuar", "zum Arbeiten")],
  sub: x(
    "Why the right light depends on the task and not on the room, what the German rule asks for each kind of work, the six things good light must do, what more light changed at a control desk, and how lighting is checked.",
    "Pse drita e duhur varet nga detyra dhe jo nga dhoma, çfarë kërkon rregulli gjerman për çdo lloj pune, gjashtë gjërat që duhet të bëjë drita e mirë, çfarë ndryshoi më shumë dritë te një tavolinë kontrolli, dhe si kontrollohet ndriçimi.",
    "Warum das richtige Licht von der Tätigkeit abhängt und nicht vom Raum, was die deutsche Regel für jede Art von Arbeit verlangt, die sechs Aufgaben guten Lichts, was mehr Licht an einem Leitstand änderte und wie Beleuchtung geprüft wird."),
  seo: x(
    "Lighting at work: how much light each task needs, evenness, glare and colour, a field study at a control desk, and how lighting is measured.",
    "Ndriçimi në punë: sa dritë do çdo detyrë, njëtrajtshmëria, verbimi dhe ngjyra, një studim në terren dhe si matet ndriçimi.",
    "Beleuchtung bei der Arbeit: wie viel Licht jede Tätigkeit braucht, Gleichmäßigkeit, Blendung und Farbe, eine Feldstudie und die Messung."),
  feature: x(
    "A corridor needs 50 lux, a colour check 1,000. Light at work is set by what the eye has to do, not by how bright the room looks. Issue 155 shows how much light the German rule asks for each kind of work, the six things good light must do besides being bright, what happened when the light at a power plant's control desk was raised from below the norm to above it, why more is not always better, and how a manager checks the lighting at night with a meter, a pen and a mirror.",
    "Një korridor do 50 lux, një kontroll ngjyre 1.000. Drita në punë caktohet nga ajo që duhet të bëjë syri, jo nga sa e ndritshme duket dhoma. Numri 155 tregon sa dritë kërkon rregulli gjerman për çdo lloj pune, gjashtë gjërat që duhet të bëjë drita e mirë përveç ndriçimit, çfarë ndodhi kur drita te tavolina e kontrollit të një centrali elektrik u ngrit nga nën normë në mbi të, pse më shumë nuk është gjithmonë më mirë, dhe si e kontrollon një menaxher ndriçimin natën me një matës, një stilolaps dhe një pasqyrë.",
    "Ein Flur braucht 50 Lux, eine Farbprüfung 1.000. Licht bei der Arbeit richtet sich danach, was das Auge leisten muss, nicht danach, wie hell der Raum wirkt. Ausgabe 155 zeigt, wie viel Licht die deutsche Regel für jede Art von Arbeit verlangt, die sechs Aufgaben guten Lichts neben der Helligkeit, was geschah, als das Licht am Leitstand eines Kraftwerks von unter der Norm auf darüber angehoben wurde, warum mehr nicht immer besser ist und wie eine Führungskraft die Beleuchtung nachts mit Messgerät, Stift und Spiegel prüft."),
  figure: { n: x("0.6×", "0,6×", "0,6×"), by: "ASR A3.4 (2023)", t: x(
    "The lowest light allowed at any point of a workplace, as a share of its average. The darkest spot may not fall on the main visual task.",
    "Drita më e ulët e lejuar në çdo pikë të një vendi pune, si pjesë e mesatares së tij. Pika më e errët nuk mund të bjerë mbi detyrën kryesore të syrit.",
    "Das geringste zulässige Licht an jeder Stelle eines Arbeitsplatzes, als Anteil seines Mittelwerts. Die dunkelste Stelle darf nicht auf der Hauptsehaufgabe liegen.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Light for the task, not for the room", "Dritë për detyrën, jo për dhomën", "Licht für die Aufgabe, nicht für den Raum") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Sixteen operators, two lamps more", "Gjashtëmbëdhjetë operatorë, dy llamba më shumë", "Sechzehn Bediener, zwei Leuchten mehr") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The lighting check for one area", "Kontrolli i ndriçimit për një zonë", "Der Lichtcheck für einen Bereich") },
  ],
  sources: ["light-asr-a34-2023", "light-hse-hsg38-1997", "light-zakerian-2018", "light-ferreira-2026", "light-bao-2021"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Light is the part of the workplace people stop noticing. A lamp fails and nobody replaces it, a rack is moved in front of a window, a new screen reflects the ceiling. Labels are misread, a step is missed, someone leans closer for hours. This issue asks how much light a task needs, what else good light must do, and how a manager finds out.",
        "Drita është pjesa e vendit të punës që njerëzit pushojnë së vëni re. Një llambë digjet dhe askush nuk e ndërron, një raft zhvendoset para dritares, një ekran i ri pasqyron tavanin. Etiketat lexohen gabim, një shkallë nuk shihet, dikush përkulet më afër për orë të tëra. Ky numër pyet sa dritë do një detyrë, çfarë tjetër duhet të bëjë drita e mirë, dhe si e merr vesh një menaxher.",
        "Licht ist der Teil des Arbeitsplatzes, den man nicht mehr bemerkt. Eine Lampe fällt aus und keiner ersetzt sie, ein Regal steht vor dem Fenster, ein neuer Bildschirm spiegelt die Decke. Etiketten werden falsch gelesen, eine Stufe übersehen, jemand beugt sich stundenlang vor. Diese Ausgabe fragt, wie viel Licht eine Tätigkeit braucht, was gutes Licht sonst leisten muss und wie eine Führungskraft das herausfindet."),
      body: x(
        "Rules set minimums by task: 50 lux to walk a corridor, 500 to read and write, 1,000 to judge colour. But light is more than an amount. It must be even, free of glare, true to colour, steady and without shadows over hazards. It is measured at the height of the work, at night, and it fades as lamps age and get dirty.",
        "Rregullat vendosin minimume sipas detyrës: 50 lux për të ecur në një korridor, 500 për të lexuar e shkruar, 1.000 për të gjykuar ngjyrën. Por drita është më shumë se një sasi. Duhet të jetë e njëtrajtshme, pa verbim, besnike ndaj ngjyrës, e qëndrueshme dhe pa hije mbi rreziqet. Matet në lartësinë e punës, natën, dhe dobësohet kur llambat vjetrohen e ndoten.",
        "Regeln setzen Mindestwerte nach Tätigkeit: 50 Lux, um einen Flur zu gehen, 500 zum Lesen und Schreiben, 1.000, um Farben zu beurteilen. Doch Licht ist mehr als eine Menge. Es muss gleichmäßig sein, blendfrei, farbtreu, ruhig und ohne Schatten über Gefahren. Gemessen wird in Arbeitshöhe, nachts, und es lässt nach, wenn Leuchten altern und verschmutzen."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Light for the task,", "Dritë për detyrën,", "Licht für die Aufgabe,"), x("not for the room", "jo për dhomën", "nicht für den Raum")],
      lead: x(
        "\u201cThe quicker and easier it is to see a hazard, the more easily it is avoided,\u201d British guidance says. The light needed depends on how much detail must be seen, on the age of the worker, and on how fast and how accurately the task must be done. German rules add that weaker eyes, with age for example, may need more light and less glare.",
        "\u201cSa më shpejt dhe më lehtë të shihet një rrezik, aq më lehtë shmanget\u201d, thotë udhëzimi britanik. Drita që duhet varet nga sa hollësi duhet parë, nga mosha e punonjësit, dhe nga sa shpejt e sa saktë duhet bërë detyra. Rregullat gjermane shtojnë se sytë më të dobët, për shembull me moshën, mund të duan më shumë dritë dhe më pak verbim.",
        "\u201eThe quicker and easier it is to see a hazard, the more easily it is avoided\u201c, heißt es in der britischen Anleitung. Wie viel Licht nötig ist, hängt davon ab, wie viel Detail zu sehen ist, vom Alter der Beschäftigten und davon, wie schnell und genau die Arbeit sein muss. Die deutsche Regel ergänzt, dass schwächere Augen, etwa im Alter, mehr Licht und weniger Blendung brauchen können."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: lx("500"), t: x("the German minimum for writing, reading and data processing", "minimumi gjerman për të shkruar, lexuar dhe përpunuar të dhëna", "der deutsche Mindestwert für Schreiben, Lesen und Datenverarbeitung") },
          { n: x("300 = 500", "300 = 500", "300 = 500"), t: x("for 48 screen workers in a lab test: no difference in strain measured at the pupil", "për 48 punonjës me ekran në një provë laboratori: asnjë ndryshim në lodhjen e matur te bebja e syrit", "für 48 Bildschirmbeschäftigte im Labortest: kein Unterschied in der an der Pupille gemessenen Belastung") },
        ] },
        { type: "p", text: x(
          "Poor light costs accidents, absence and lost efficiency, and it brings eyestrain and headaches. People who cannot see well lean closer, and the posture brings neck and back pain. Above the minimum, more is not always better: at the hardest task, 500 lux felt more demanding than 300. A lab study of 12 students found no change in errors between 300, 750 and 1,000 lux.",
          "Drita e dobët kushton aksidente, mungesa dhe efikasitet të humbur, dhe sjell lodhje të syve e dhimbje koke. Kush nuk sheh mirë përkulet më afër, dhe qëndrimi sjell dhimbje qafe e shpine. Mbi minimumin, më shumë nuk është gjithmonë më mirë: në detyrën më të vështirë, 500 lux u ndie më e rëndë se 300. Një studim laboratori me 12 studentë nuk gjeti ndryshim në gabime mes 300, 750 dhe 1.000 lux.",
          "Schlechtes Licht kostet Unfälle, Fehlzeiten und Leistung und bringt müde Augen und Kopfschmerzen. Wer schlecht sieht, beugt sich vor, und die Haltung bringt Nacken- und Rückenschmerzen. Über dem Mindestwert ist mehr nicht immer besser: bei der schwersten Aufgabe wirkten 500 Lux belastender als 300. Eine Laborstudie mit 12 Studenten fand bei 300, 750 und 1.000 Lux keine Änderung der Fehler.") },
        { type: "callout", reading: true, text: x(
          "The minimum is a floor for safety, not a target for comfort. Below it, the task suffers; above it, ask the people who do the work.",
          "Minimumi është dysheme për sigurinë, jo objektiv për rehatinë. Poshtë tij vuan detyra; mbi të, pyet njerëzit që e bëjnë punën.",
          "Der Mindestwert ist ein Boden für die Sicherheit, kein Ziel für den Komfort. Darunter leidet die Arbeit; darüber fragen Sie die, die sie tun.") },
      ],
      note: x(
        "HSE HSG38 (1997), paragraphs 4–6, 73 and 93; ASR A3.4 (2023), section 6.1 and Annex 3, row 4.2. Ferreira et al. (2026): 48 adults, mean age 24, in a room set up as an office; only the perceived workload of the hardest of three tasks differed. Bao et al. (2021): 12 male postgraduates. Both are short laboratory tests with young people, not workplaces.",
        "HSE HSG38 (1997), paragrafët 4–6, 73 dhe 93; ASR A3.4 (2023), seksioni 6.1 dhe Shtojca 3, rreshti 4.2. Ferreira et al. (2026): 48 të rritur, mosha mesatare 24 vjet, në një dhomë të ngritur si zyrë; ndryshoi vetëm ngarkesa e perceptuar në detyrën më të vështirë nga tri. Bao et al. (2021): 12 studentë meshkuj të studimeve pasuniversitare. Të dyja janë prova të shkurtra laboratori me të rinj, jo vende pune.",
        "HSE HSG38 (1997), Absätze 4–6, 73 und 93; ASR A3.4 (2023), Abschnitt 6.1 und Anhang 3, Zeile 4.2. Ferreira et al. (2026): 48 Erwachsene, im Mittel 24 Jahre, in einem als Büro eingerichteten Raum; nur die empfundene Belastung der schwersten von drei Aufgaben unterschied sich. Bao et al. (2021): 12 männliche Masterstudenten. Beides sind kurze Labortests mit jungen Menschen, keine Arbeitsplätze."),
      source: ["light-hse-hsg38-1997", "light-asr-a34-2023", "light-ferreira-2026", "light-bao-2021"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("From 50 lux", "Nga 50 lux", "Von 50 Lux"), x("to 1,000", "deri në 1.000", "bis 1.000")],
      lead: x(
        "The German rule for workplaces lists more than a hundred activities, each with a minimum average illuminance on the surface where the work is seen. The finer the detail and the shorter the look, the higher the value. A value above 500 lux may be met only on the part of the desk where the eye works, with a task lamp.",
        "Rregulli gjerman për vendet e punës rendit më shumë se njëqind veprimtari, secila me një ndriçim mesatar minimal mbi sipërfaqen ku shihet puna. Sa më e imët hollësia dhe sa më i shkurtër shikimi, aq më e lartë vlera. Një vlerë mbi 500 lux mund të arrihet vetëm në pjesën e tavolinës ku punon syri, me një llambë pune.",
        "Die deutsche Arbeitsstättenregel nennt über hundert Tätigkeiten, jede mit einem Mindestwert der mittleren Beleuchtungsstärke auf der Fläche, auf der gearbeitet wird. Je feiner das Detail und je kürzer der Blick, desto höher der Wert. Werte über 500 Lux dürfen nur auf der Teilfläche erreicht werden, auf der das Auge arbeitet, etwa mit einer Arbeitsplatzleuchte."),
      blocks: [
        { type: "hbars", max: 1000, source: ["light-asr-a34-2023"],
          label: x("Minimum illuminance by activity, lux, German workplace rule ASR A3.4 (2023)", "Ndriçimi minimal sipas veprimtarisë, lux, rregulli gjerman ASR A3.4 (2023)", "Mindestwert der Beleuchtungsstärke nach Tätigkeit, Lux, ASR A3.4 (2023)"),
          items: [
            { k: x("Corridors, no vehicles", "Korridore, pa automjete", "Flure ohne Fahrzeugverkehr"), v: 50, n: lx("50") },
            { k: x("Loading ramps and bays", "Rampa dhe zona ngarkimi", "Laderampen, Ladebereiche"), v: 150, n: lx("150") },
            { k: x("Dispatch and packing", "Dërgesa dhe paketimi", "Versand und Verpackung"), v: 300, n: lx("300") },
            { k: x("Writing, reading, screens", "Shkrim, lexim, ekrane", "Schreiben, Lesen, Bildschirm"), v: 500, n: lx("500") },
            { k: x("Marking out, inspection (metal)", "Shënimi, kontrolli (metal)", "Anreißen, Kontrolle (Metall)"), v: 750, n: lx("750") },
            { k: x("Colour inspection", "Kontrolli i ngjyrës", "Farbprüfung"), v: 1000, n: lx("1,000"), alert: true },
          ] },
        { type: "p", text: x(
          "British guidance of 1997 sets lower figures, 200 lux on average for offices and 500 for fine detail, because it covers only health and safety, not performance. It also gives a minimum for any single point, 100 and 200 lux, since an average can hide a dark spot.",
          "Udhëzimi britanik i 1997-s vendos shifra më të ulëta, mesatarisht 200 lux për zyrat dhe 500 për hollësi të imëta, sepse mbulon vetëm shëndetin dhe sigurinë, jo rendimentin. Ai jep edhe një minimum për çdo pikë më vete, 100 dhe 200 lux, sepse një mesatare mund të fshehë një cep të errët.",
          "Die britische Anleitung von 1997 nennt niedrigere Werte, im Mittel 200 Lux für Büros und 500 für feine Details, weil sie nur Sicherheit und Gesundheit abdeckt, nicht die Leistung. Sie gibt auch ein Minimum für jeden einzelnen Punkt an, 100 und 200 Lux, weil ein Mittelwert eine dunkle Stelle verbergen kann.") },
      ],
      note: x(
        "ASR A3.4 (2023), Annex 3, rows 1.1, 1.4, 2.1, 4.2, 16.9 and 3.8, and section 6.2(6): above 500 lux on partial areas, the average over the workplace may not fall below 500 and no point below 300. HSE HSG38 (1997), paragraphs 3 and 93 and the table of average and minimum measured illuminance. Old British figures.",
        "ASR A3.4 (2023), Shtojca 3, rreshtat 1.1, 1.4, 2.1, 4.2, 16.9 dhe 3.8, dhe seksioni 6.2(6): mbi 500 lux në pjesë të sipërfaqes, mesatarja e vendit të punës nuk bie nën 500 dhe asnjë pikë nën 300. HSE HSG38 (1997), paragrafët 3 dhe 93 dhe tabela e ndriçimit mesatar dhe minimal të matur. Shifra britanike të vjetra.",
        "ASR A3.4 (2023), Anhang 3, Zeilen 1.1, 1.4, 2.1, 4.2, 16.9 und 3.8, sowie Abschnitt 6.2 Abs. 6: bei Teilflächen über 500 Lux darf der Mittelwert am Arbeitsplatz 500 und kein Einzelwert 300 Lux unterschreiten. HSE HSG38 (1997), Absätze 3 und 93 und die Tabelle der mittleren und minimal gemessenen Beleuchtungsstärke. Alte britische Zahlen."),
      source: ["light-asr-a34-2023", "light-hse-hsg38-1997"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Six things", "Gjashtë gjëra", "Sechs Dinge,"), x("light must do", "që duhet të bëjë drita", "die Licht leisten muss")],
      lead: x(
        "A lux meter measures only the first. Both rules ask for five more: light that is even across the workplace, free of glare, true to colour, steady and without shadows that hide a danger. A room can meet the number and fail the rest.",
        "Një matës lux-i mat vetëm të parën. Të dy rregullat kërkojnë edhe pesë të tjera: dritë të njëtrajtshme në gjithë vendin e punës, pa verbim, besnike ndaj ngjyrës, të qëndrueshme dhe pa hije që fshehin një rrezik. Një dhomë mund ta plotësojë numrin dhe të dështojë në të tjerat.",
        "Ein Luxmeter misst nur das Erste. Beide Regeln verlangen fünf weitere Dinge: Licht, das am Arbeitsplatz gleichmäßig ist, blendfrei, farbtreu, ruhig und ohne Schatten, die eine Gefahr verdecken. Ein Raum kann die Zahl erfüllen und am Rest scheitern."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Enough", "Mjaftueshëm", "Genug"), p: x("the minimum for the task, on the surface where the work is seen", "minimumi për detyrën, mbi sipërfaqen ku shihet puna", "der Mindestwert der Tätigkeit, auf der Fläche, auf der gearbeitet wird") },
          { h: x("Even", "Njëtrajtshëm", "Gleichmäßig"), p: x("no point under 0.6 of the average; surroundings at least 200 or 300 lux", "asnjë pikë nën 0,6 të mesatares; rrethina të paktën 200 ose 300 lux", "kein Punkt unter dem 0,6-Fachen des Mittels; Umgebung mindestens 200 oder 300 Lux") },
          { h: x("No glare", "Pa verbim", "Blendfrei"), p: x("glare that can cause an accident must go; reflections on screens and metal are cut", "verbimi që mund të shkaktojë aksident hiqet; pasqyrimet në ekrane e metal ulen", "Blendung, die zu Unfällen führen kann, muss weg; Spiegelungen auf Bildschirm und Metall mindern") },
          { h: x("True colour", "Ngjyrë besnike", "Farbtreu"), p: x("the colour rendering of the task; safety colours always recognisable", "riprodhimi i ngjyrës sipas detyrës; ngjyrat e sigurisë gjithmonë të dallueshme", "Farbwiedergabe nach Tätigkeit; Sicherheitsfarben immer erkennbar") },
          { h: x("Steady, no hiding shadows", "E qëndrueshme, pa hije që fshehin", "Ruhig, ohne verdeckende Schatten"), p: x("no flicker that makes a machine look still; no shadow over a hazard", "pa dridhje drite që e bën makinën të duket e ndalur; pa hije mbi një rrezik", "kein Flimmern, das eine Maschine stillstehen lässt; kein Schatten über einer Gefahr") },
        ] },
        { type: "callout", reading: true, text: x(
          "The rule hides one more point: the darkest spot of a workplace may not be where the eye works.",
          "Rregulli fsheh edhe një pikë: cepi më i errët i vendit të punës nuk mund të jetë aty ku punon syri.",
          "Die Regel enthält noch einen Punkt: Die dunkelste Stelle eines Arbeitsplatzes darf nicht dort liegen, wo das Auge arbeitet.") },
      ],
      note: x(
        "ASR A3.4 (2023), sections 6.2(3) and (5), 6.3 to 6.6, and 8 for safety lighting: at least 15 lux within 0.5 seconds where a failure of the light is dangerous. HSE HSG38 (1997), paragraphs 25–30 on glare, colour, stroboscopic effects, flicker and veiling reflections, and paragraph 40 on shadows.",
        "ASR A3.4 (2023), seksionet 6.2(3) dhe (5), 6.3 deri 6.6, dhe 8 për ndriçimin e sigurisë: të paktën 15 lux brenda 0,5 sekondash aty ku fikja e dritës është e rrezikshme. HSE HSG38 (1997), paragrafët 25–30 për verbimin, ngjyrën, efektin stroboskopik, dridhjen e dritës dhe pasqyrimet mbuluese, dhe paragrafi 40 për hijet.",
        "ASR A3.4 (2023), Abschnitte 6.2 Abs. 3 und 5, 6.3 bis 6.6 sowie 8 zur Sicherheitsbeleuchtung: mindestens 15 Lux innerhalb von 0,5 Sekunden, wo ein Ausfall des Lichts gefährlich ist. HSE HSG38 (1997), Absätze 25–30 zu Blendung, Farbe, stroboskopischem Effekt, Flimmern und Schleierreflexen sowie Absatz 40 zu Schatten."),
      source: ["light-asr-a34-2023", "light-hse-hsg38-1997"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Sixteen operators,", "Gjashtëmbëdhjetë operatorë,", "Sechzehn Bediener,"), x("two lamps more", "dy llamba më shumë", "zwei Leuchten mehr")],
      lead: x(
        "In the summer of 2017, researchers measured the light at the main desk of a power plant's control room in Iran, where 16 operators on 12-hour shifts watched screens for 11 hours. It was below 300 lux, day and night. They added LED lamps of the same colour above the desk, waited 15 days and tested the operators' sight again at the same four hours.",
        "Në verën e 2017-s, studiuesit matën dritën te tavolina kryesore e sallës së kontrollit të një centrali elektrik në Iran, ku 16 operatorë me turne 12-orëshe ndiqnin ekranet për 11 orë. Ishte nën 300 lux, ditën dhe natën. Ata shtuan llamba LED me të njëjtën ngjyrë mbi tavolinë, pritën 15 ditë dhe e testuan sërish shikimin e operatorëve në të njëjtat katër orë.",
        "Im Sommer 2017 maßen Forschende das Licht am Hauptpult der Warte eines Kraftwerks im Iran, wo 16 Bediener in 12-Stunden-Schichten Bildschirme überwachten. Es lag unter 300 Lux, am Tag wie in der Nacht. Dann kamen LED-Leuchten gleicher Lichtfarbe über das Pult; 15 Tage später wurde die Sehleistung zu denselben Uhrzeiten erneut geprüft."),
      blocks: [
        { type: "pairs", from: x("Before", "Para", "Vorher"), to: x("After", "Pas", "Nachher"), max: 500, source: ["light-zakerian-2018"],
          label: x("Light on the work surface at the main desk, lux, two screens, 2017", "Drita mbi sipërfaqen e punës te tavolina kryesore, lux, dy ekrane, 2017", "Licht auf der Arbeitsfläche am Hauptpult, Lux, zwei Bildschirme, 2017"),
          rows: [
            { k: x("Screen 1, day", "Ekrani 1, ditën", "Bildschirm 1, Tag"), a: 230, an: lx("230"), b: 415, bn: lx("415") },
            { k: x("Screen 1, night", "Ekrani 1, natën", "Bildschirm 1, Nacht"), a: 153, an: lx("153"), b: 350, bn: lx("350"), alert: true },
            { k: x("Screen 2, day", "Ekrani 2, ditën", "Bildschirm 2, Tag"), a: 240, an: lx("240"), b: 426, bn: lx("426") },
            { k: x("Screen 2, night", "Ekrani 2, natën", "Bildschirm 2, Nacht"), a: 135, an: lx("135"), b: 332, bn: lx("332"), alert: true },
          ] },
        { type: "example", label: x("Correct answers per second in a sight test, median, before → after", "Përgjigje të sakta në sekondë në një test shikimi, mediana, para → pas", "Richtige Antworten pro Sekunde im Sehtest, Median, vorher → nachher"),
          rows: [
            { k: x("9:00", "9:00", "9:00"), v: x("0.33 → 0.50", "0,33 → 0,50", "0,33 → 0,50") },
            { k: x("21:00", "21:00", "21:00"), v: x("0.33 → 0.59", "0,33 → 0,59", "0,33 → 0,59") },
            { k: x("3:00", "3:00", "3:00"), v: x("0.25 → 0.34", "0,25 → 0,34", "0,25 → 0,34") },
          ],
          text: x(
            "Sharpness of sight and the faintest contrast seen also improved at every hour (p < 0.001). Before and after alike, the operators did worse at the end of a shift than at its start.",
            "Mprehtësia e shikimit dhe kontrasti më i zbehtë që shihej u përmirësuan gjithashtu në çdo orë (p < 0,001). Si para ashtu edhe pas, operatorët bënë më keq në fund të turnit se në fillim të tij.",
            "Sehschärfe und der schwächste erkannte Kontrast verbesserten sich ebenfalls zu jeder Uhrzeit (p < 0,001). Vorher wie nachher schnitten die Bediener am Ende einer Schicht schlechter ab als zu Beginn.") },
      ],
      note: x(
        "Zakerian et al. (2018), tables 1–4: 16 male operators, mean age 37, a computer sight test with letters of changing size and contrast. One group measured before and after, with no control group; in the editors' view, practice with the test may play a part. The room's general light, 302 lux by day and 180 by night, was not changed.",
        "Zakerian et al. (2018), tabelat 1–4: 16 operatorë meshkuj, mosha mesatare 37 vjet, një test shikimi në kompjuter me shkronja me madhësi dhe kontrast që ndryshojnë. Një grup i matur para dhe pas, pa grup kontrolli; sipas redaksisë, mësimi i testit mund të ketë ndikim. Drita e përgjithshme e sallës, 302 lux ditën dhe 180 natën, nuk u ndryshua.",
        "Zakerian et al. (2018), Tabellen 1–4: 16 männliche Bediener, im Mittel 37 Jahre, ein Sehtest am Computer. Eine Gruppe vorher und nachher gemessen, ohne Kontrollgruppe; nach Ansicht der Redaktion kann Übung mit dem Test mitwirken. Die Allgemeinbeleuchtung der Warte, 302 Lux am Tag und 180 in der Nacht, blieb unverändert."),
      source: ["light-zakerian-2018"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("At night,", "Natën,", "Nachts,"), x("at the height of the work", "në lartësinë e punës", "in Arbeitshöhe")],
      lead: x(
        "Light is checked when it changes: lamps age and collect dirt, desks move, the task changes. The German rule says how to measure so that daylight does not flatter the result. The British guidance adds checks that need no meter, only a pen, a mirror and a hand.",
        "Drita kontrollohet kur ndryshon: llambat vjetrohen e mbledhin pluhur, tavolinat lëvizin, detyra ndryshon. Rregulli gjerman thotë si të matet që drita e ditës të mos e zbukurojë rezultatin. Udhëzimi britanik shton kontrolle që nuk duan matës, vetëm një stilolaps, një pasqyrë dhe një dorë.",
        "Licht wird geprüft, wenn sich etwas ändert: Leuchten altern und verschmutzen, Tische werden umgestellt, die Tätigkeit wechselt. Die deutsche Regel sagt, wie man misst, damit das Tageslicht das Ergebnis nicht schönt. Die britische Anleitung ergänzt Prüfungen ohne Messgerät, nur mit Stift, Spiegel und Hand."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("When", "Kur", "Wann"), p: x("in darkness; with daylight, once with the lamps on and once off, and take the difference", "në errësirë; me dritë dite, një herë me llambat ndezur dhe një herë fikur, dhe merr diferencën", "bei Dunkelheit; bei Tageslicht einmal mit und einmal ohne Kunstlicht, die Differenz zählt") },
          { h: x("Where", "Ku", "Wo"), p: x("at 0.85 m standing, 0.75 m sitting, the floor in corridors; points spread evenly", "në 0,85 m në këmbë, 0,75 m ulur, në dysheme në korridore; pikat të shpërndara njëtrajtësisht", "in 0,85 m stehend, 0,75 m sitzend, am Boden in Fluren; Messpunkte gleichmäßig verteilt") },
          { h: x("With what", "Me çfarë", "Womit"), p: x("a meter of at least class C; new discharge lamps after 100 hours of use", "një matës të paktën i klasës C; llambat e reja me shkarkim pas 100 orësh përdorim", "Messgerät mindestens Klasse C; neue Entladungslampen erst nach 100 Betriebsstunden") },
          { h: x("Without a meter", "Pa matës", "Ohne Messgerät"), p: x("a pen on the desk shows shadows; a mirror on the task shows the lamp that glares", "një stilolaps mbi tavolinë tregon hijet; një pasqyrë mbi punë tregon llambën që verbon", "ein Stift auf dem Tisch zeigt Schatten; ein Spiegel auf der Arbeit zeigt die blendende Leuchte") },
          { h: x("Upkeep", "Mirëmbajtja", "Instandhaltung"), p: x("lamps out, loose parts, dirt and ageing are defects to remove without delay", "llambat e fikura, pjesët e lirshme, pluhuri dhe vjetërsia janë defekte që hiqen pa vonesë", "ausgefallene Lampen, lose Teile, Schmutz und Alterung sind unverzüglich zu beseitigen") },
        ] },
        { type: "callout", reading: true, text: x(
          "Measure on the night shift. That is when the windows stop helping and the lamps show what they really give.",
          "Mat në turnin e natës. Atëherë dritaret nuk ndihmojnë më dhe llambat tregojnë çfarë japin vërtet.",
          "Messen Sie in der Nachtschicht. Dann helfen die Fenster nicht mehr, und die Leuchten zeigen, was sie wirklich geben.") },
      ],
      note: x(
        "ASR A3.4 (2023), sections 9.1–9.3 with table 1: the meter class follows DIN 5035-6 (2006). HSE HSG38 (1997), the table of checks and solutions after paragraph 35, paragraphs 76 and 79–81 on maintenance and emergency lighting. A measurement once a year is the editors' suggestion; the rules ask for regular checks and a new look after every change.",
        "ASR A3.4 (2023), seksionet 9.1–9.3 me tabelën 1: klasa e matësit ndjek DIN 5035-6 (2006). HSE HSG38 (1997), tabela e kontrolleve dhe zgjidhjeve pas paragrafit 35, paragrafët 76 dhe 79–81 për mirëmbajtjen dhe ndriçimin emergjent. Një matje në vit është sugjerim i redaksisë; rregullat kërkojnë kontrolle të rregullta dhe një vështrim të ri pas çdo ndryshimi.",
        "ASR A3.4 (2023), Abschnitte 9.1–9.3 mit Tabelle 1: die Geräteklasse folgt DIN 5035-6 (2006). HSE HSG38 (1997), die Tabelle der Prüfungen und Lösungen nach Absatz 35, Absätze 76 und 79–81 zu Instandhaltung und Notbeleuchtung. Eine Messung pro Jahr ist ein Vorschlag der Redaktion; die Regeln verlangen regelmäßige Prüfungen und einen neuen Blick nach jeder Änderung."),
      source: ["light-asr-a34-2023", "light-hse-hsg38-1997"],
    },
    {
      id: "tool", tool: "/tools/risk-assessment/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The lighting check", "Kontrolli i ndriçimit", "Der Lichtcheck"), x("for one area", "për një zonë", "für einen Bereich")],
      lead: x(
        "Risk Assessment follows the eleven hazard groups of the German handbook; lighting sits in the working environment group, with ASR A3.4 as its reference. For each hazard it keeps measures in the STOP order, each with an owner, a due date and a check of whether it worked, and a date for the next review.",
        "Risk Assessment ndjek njëmbëdhjetë grupet e rreziqeve të manualit gjerman; ndriçimi është te grupi i mjedisit të punës, me ASR A3.4 si referencë. Për çdo rrezik mban masat sipas radhës STOP, secila me përgjegjës, afat dhe kontroll nëse funksionoi, dhe një datë për rishikimin e radhës.",
        "Risk Assessment folgt den elf Gefährdungsfaktoren des BAuA-Handbuchs; Beleuchtung gehört zur Gruppe Arbeitsumgebung, mit der ASR A3.4 als Verweis. Für jede Gefährdung hält es Maßnahmen in der STOP-Reihenfolge fest, jede mit Verantwortlichem, Termin und Wirksamkeitsprüfung, und ein Datum für die nächste Überprüfung."),
      blocks: [
        { type: "form", items: [
          { h: x("Area and task", "Zona dhe detyra", "Bereich und Tätigkeit"), hint: x("what the eye must do here, and the row of the table it matches", "çfarë duhet të bëjë syri këtu, dhe rreshti i tabelës që i përket", "was das Auge hier leisten muss, und die passende Zeile der Tabelle") },
          { h: x("Required and measured", "E kërkuara dhe e matura", "Soll und Ist"), hint: x("minimum lux; average and lowest point, at night, at work height", "lux minimal; mesatarja dhe pika më e ulët, natën, në lartësinë e punës", "Mindestwert; Mittel und tiefster Punkt, nachts, in Arbeitshöhe") },
          { h: x("Even and surroundings", "Njëtrajtshmëria dhe rrethina", "Gleichmäßigkeit und Umgebung"), hint: x("lowest point ÷ average; is the dark spot on the task?", "pika më e ulët ÷ mesatarja; a bie cepi i errët mbi punë?", "tiefster Punkt ÷ Mittel; liegt die dunkle Stelle auf der Aufgabe?") },
          { h: x("Glare, reflections, shadows", "Verbimi, pasqyrimet, hijet", "Blendung, Spiegelung, Schatten"), hint: x("pen and mirror test; screens, shiny parts, racks in front of lamps", "prova me stilolaps e pasqyrë; ekrane, pjesë që shkëlqejnë, rafte para llambave", "Stift- und Spiegeltest; Bildschirme, glänzende Teile, Regale vor Leuchten") },
          { h: x("Colour, flicker, safety lighting", "Ngjyra, dridhja, ndriçimi i sigurisë", "Farbe, Flimmern, Sicherheitsbeleuchtung"), hint: x("safety colours readable; no flicker at machines; works when power fails", "ngjyrat e sigurisë lexohen; pa dridhje te makinat; punon kur ikën rryma", "Sicherheitsfarben erkennbar; kein Flimmern an Maschinen; geht bei Stromausfall") },
          { h: x("Measure and owner", "Masa dhe përgjegjësi", "Maßnahme und Verantwortlich"), hint: x("clean, replace, add a task lamp; who, by when, checked on", "pastro, ndërro, shto llambë pune; kush, deri kur, kontrolluar më", "reinigen, tauschen, Arbeitsleuchte ergänzen; wer, bis wann, geprüft am") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, drawn from ASR A3.4 (2023), sections 6 and 9 and Annex 3, and HSE HSG38 (1997); it has not been tested. Risk Assessment does not measure light and holds no lux values; it records hazards, measures and checks. It is not legal advice.",
        "Formulari është propozim i redaksisë, i nxjerrë nga ASR A3.4 (2023), seksionet 6 dhe 9 dhe Shtojca 3, dhe HSE HSG38 (1997); nuk është provuar. Risk Assessment nuk mat dritën dhe nuk mban vlera lux; regjistron rreziqet, masat dhe kontrollet. Nuk është këshillë ligjore.",
        "Das Formular ist ein Vorschlag der Redaktion, abgeleitet aus ASR A3.4 (2023), Abschnitte 6 und 9 und Anhang 3, sowie HSE HSG38 (1997); es ist nicht geprüft. Risk Assessment misst kein Licht und enthält keine Luxwerte; es dokumentiert Gefährdungen, Maßnahmen und Prüfungen. Es ist keine Rechtsberatung."),
      source: ["light-asr-a34-2023", "light-hse-hsg38-1997"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
