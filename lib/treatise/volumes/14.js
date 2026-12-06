// Operational treatise, Volume 14: The night debt, why tired operations look normal until they fail.
// Block: Operations. Facts and their sources: docs/revista/traktati-operacional.md. The research is the literature on
// fatigue, sleep loss and shift work: Dawson & Reid 1997, Williamson & Feyer 2000, Van Dongen et al. 2003, Landrigan et
// al. and Lockley et al. 2004, Folkard, Lombardi & Tucker 2005, Dawson & McCulloch 2005, Barger et al. 2006, Lim &
// Dinges 2010, Gander et al. 2011, Tefft 2016 and the Cochrane review of 2023, with the HSE's guidance on shiftwork,
// the EU Working Time Directive and Eurofound's survey of 2024 as the frame. Several of these were checked for earlier
// issues of the Management Review (No. 45, night work; No. 89, hours awake) and keep their notes on what was read; the
// four new ones were checked at their DOI and their abstracts. There is no PDF of the author for this volume: it was
// written for the site in the three languages, on the plan of the volumes before it. Six chapters in the three layers;
// four charts, all sourced. Every scene is constructed and says so; nothing is measured at any employer.
import { x } from "../common.js";

export default {
  number: 14,
  numeral: "XIV",
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The night debt:", "Borxhi i natës:", "Die Nachtschuld:"), x("why tired operations look normal until they fail", "pse operacionet e lodhura duken normale derisa dështojnë", "warum müde Betriebe normal wirken, bis sie versagen")],
  sub: x(
    "Six chapters on fatigue, sleep debt, long shifts, self-assessment, rosters and fatigue risk management.",
    "Gjashtë kapituj për lodhjen, borxhin e gjumit, turnet e gjata, vetëvlerësimin, planifikimin e turneve dhe menaxhimin e rrezikut nga lodhja.",
    "Sechs Kapitel über Ermüdung, Schlafschuld, lange Schichten, Selbsteinschätzung, Dienstpläne und Ermüdungsrisikomanagement."),
  seo: x(
    "The night debt, an operational treatise: fatigue in shift work, from Dawson, Van Dongen and Folkard to the Night Readiness Card.",
    "Borxhi i natës, traktat operacional: lodhja në punën me turne, nga Dawson, Van Dongen e Folkard te Karta e gatishmërisë për natën.",
    "Die Nachtschuld, operativer Traktat: Ermüdung in der Schichtarbeit, von Dawson, Van Dongen und Folkard zur Nacht-Bereitschaftskarte."),
  feature: x(
    "Volume 14 asks why a tired operation can look normal on every report until the moment it fails. Its six chapters move from a front desk at 04:10, a fourth night in a row, a shift extended once more, a driver who feels fine and a roster that looked fair, to Dawson and Reid, Williamson and Feyer, Van Dongen, Folkard, Barger, Landrigan and Lockley, Lim and Dinges, Tefft, the HSE and the Cochrane review, and end with fatigue managed as a system, the Night Readiness Card and a 30-day review.",
    "Vëllimi 14 pyet pse një operacion i lodhur mund të duket normal në çdo raport deri në çastin kur dështon. Gjashtë kapitujt e tij shkojnë nga një recepsion në 04:10, nata e katërt radhazi, një turn i zgjatur edhe një herë, një shofer që ndihet mirë dhe një plan turnesh që dukej i drejtë, te Dawson e Reid, Williamson e Feyer, Van Dongen, Folkard, Barger, Landrigan e Lockley, Lim e Dinges, Tefft, HSE-ja dhe rishikimi Cochrane, dhe mbyllen me lodhjen të menaxhuar si sistem, Kartën e gatishmërisë për natën dhe një rishikim 30-ditor.",
    "Band 14 fragt, warum ein müder Betrieb in jedem Bericht normal aussehen kann, bis zu dem Moment, in dem er versagt. Seine sechs Kapitel führen von einer Rezeption um 04:10, der vierten Nacht in Folge, einer noch einmal verlängerten Schicht, einem Fahrer, der sich fit fühlt, und einem Dienstplan, der gerecht aussah, zu Dawson und Reid, Williamson und Feyer, Van Dongen, Folkard, Barger, Landrigan und Lockley, Lim und Dinges, Tefft, der HSE und dem Cochrane-Review und enden mit Ermüdung als gesteuertem System, der Nacht-Bereitschaftskarte und einer 30-Tage-Überprüfung."),
  figure: { n: "17 h", by: x("Dawson and Reid 1997, as cited by Tefft 2016", "Dawson e Reid 1997, sipas Tefft-it 2016", "Dawson und Reid 1997, zitiert nach Tefft 2016"), t: x(
    "of continuous wakefulness gave performance on a hand-eye coordination test similar to a blood alcohol concentration of 0.05%; after 24 hours, similar to 0.10%.",
    "zgjuar pa ndërprerje dhanë në një provë koordinimi dorë-sy rezultat të ngjashëm me një përqendrim alkooli në gjak 0,05%; pas 24 orësh, të ngjashëm me 0,10%.",
    "ununterbrochenen Wachseins ergaben in einem Test der Hand-Auge-Koordination eine Leistung wie bei 0,05 % Blutalkohol (0,5 Promille); nach 24 Stunden wie bei 0,10 % (1,0 Promille).") },
  teasers: [
    { page: "i-scene", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("04:10 at the front desk", "04:10 në recepsion", "04:10 an der Rezeption") },
    { page: "ii-chart", kicker: x("The evidence", "Prova", "Der Beleg"),
      title: x("The fourth night carries the most risk", "Nata e katërt mbart rrezikun më të madh", "Die vierte Nacht trägt das größte Risiko") },
    { page: "tool", kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: x("The Night Readiness Card", "Karta e gatishmërisë për natën", "Die Nacht-Bereitschaftskarte") },
  ],
  contract: [
    { h: x("Sleep", "Gjumi", "Schlaf"), p: x("Plan the opportunity to rest, not only the hours of work.", "Planifiko mundësinë për pushim, jo vetëm orët e punës.", "Die Gelegenheit zur Erholung planen, nicht nur die Arbeitsstunden.") },
    { h: x("Honesty", "Sinqeriteti", "Offenheit"), p: x("A fatigue report is information, not weakness.", "Një raport lodhjeje është informacion, jo dobësi.", "Eine Ermüdungsmeldung ist Information, keine Schwäche.") },
    { h: x("Design", "Dizajni", "Gestaltung"), p: x("Put critical checks where people can still see.", "Vendosi kontrollet kritike aty ku njerëzit ende shohin.", "Kritische Prüfungen dorthin legen, wo Menschen noch sehen.") },
  ],
  sources: ["fatigue-dawson-reid-1997", "fatigue-williamson-2000", "fatigue-van-dongen-2003", "fatigue-landrigan-2004", "fatigue-lockley-2004", "nightwork-folkard-2005", "fatigue-dawson-mcculloch-2005", "fatigue-barger-2006", "fatigue-lim-dinges-2010", "fatigue-gander-2011", "fatigue-tefft-2016", "nightwork-cochrane-2023", "nightwork-hse-hsg256", "nightwork-wtd-2003", "nightwork-ewcs-2024"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      title: [x("The work that", "Puna që", "Die Arbeit, die"), x("happens at night", "ndodh natën", "nachts geschieht")],
      why: x(
        "Fatigue rarely appears on a report as the cause. It appears as a missed check, a slow answer or a wrong number.",
        "Lodhja rrallë del në raport si shkak. Del si një kontroll i harruar, një përgjigje e ngadaltë ose një numër i gabuar.",
        "Ermüdung erscheint selten als Ursache in einem Bericht. Sie erscheint als vergessene Prüfung, langsame Antwort oder falsche Zahl."),
      body: x(
        "Hotels close the day at night, warehouses load before dawn and delivery stations sort while the city sleeps. The people who do this work are often competent, conscientious and proud of holding the operation together. That is exactly why fatigue is hard to see: a tired professional still completes the shift, still answers the guest and still signs the checklist. What changes first is not willingness but the quality of attention, the speed of noticing and the ability to judge one's own state. The author's experience includes night-audit work in a hotel and last-mile operations with early starts and peak days. Those are confirmed settings; this volume does not claim that any error at a named employer was caused by fatigue, and every scene is constructed and labelled. The research is clear on the mechanism and careful on its limits. Hours awake, sleep in the last day, consecutive nights and the time of day each change risk, and people are poor judges of how impaired they are. The managerial question is therefore not whether staff are tough enough. It is whether the schedule, the placement of critical tasks and the culture of reporting allow a tired operation to stay safe, accurate and honest about its condition.",
        "Hotelet e mbyllin ditën natën, magazinat ngarkojnë para agimit dhe stacionet e dorëzimit rendisin pakot ndërsa qyteti fle. Njerëzit që e bëjnë këtë punë janë shpesh të aftë, të ndërgjegjshëm dhe krenarë që e mbajnë operacionin në këmbë. Pikërisht për këtë lodhja shihet me vështirësi: një profesionist i lodhur e mbaron turnin, i përgjigjet mysafirit dhe e firmos listën e kontrollit. Ajo që ndryshon e para nuk është vullneti, por cilësia e vëmendjes, shpejtësia e vënies re dhe aftësia për ta gjykuar gjendjen e vet. Përvoja e autorit përfshin auditin e natës në një hotel dhe operacione last-mile me fillime herët dhe ditë pik. Këto janë mjedise të konfirmuara; ky vëllim nuk pohon se ndonjë gabim te një punëdhënës i caktuar u shkaktua nga lodhja, dhe çdo skenë është e ndërtuar dhe e shënuar si e tillë. Kërkimi është i qartë për mekanizmin dhe i kujdesshëm për kufijtë e tij. Orët zgjuar, gjumi i ditës së fundit, netët radhazi dhe ora e ditës e ndryshojnë secila rrezikun, dhe njerëzit e gjykojnë keq sa të dëmtuar janë. Pyetja drejtuese nuk është, pra, nëse stafi është mjaft i fortë. Është nëse plani i turneve, vendi i detyrave kritike dhe kultura e raportimit i lejojnë një operacioni të lodhur të mbetet i sigurt, i saktë dhe i sinqertë për gjendjen e vet.",
        "Hotels schließen den Tag in der Nacht ab, Lager verladen vor dem Morgengrauen, und Zustellstationen sortieren, während die Stadt schläft. Die Menschen, die diese Arbeit tun, sind oft fähig, gewissenhaft und stolz darauf, den Betrieb zusammenzuhalten. Gerade deshalb ist Ermüdung schwer zu sehen: Eine müde Fachkraft beendet die Schicht, antwortet dem Gast und unterschreibt die Checkliste. Was sich zuerst verändert, ist nicht die Bereitschaft, sondern die Qualität der Aufmerksamkeit, die Geschwindigkeit des Bemerkens und die Fähigkeit, den eigenen Zustand zu beurteilen. Die Erfahrung des Autors umfasst Night Audit in einem Hotel und Last-Mile-Betrieb mit frühen Starts und Spitzentagen. Das sind bestätigte Umfelder; dieser Band behauptet nicht, dass ein Fehler bei einem bestimmten Arbeitgeber durch Ermüdung verursacht wurde, und jede Szene ist konstruiert und gekennzeichnet. Die Forschung ist klar im Mechanismus und vorsichtig in ihren Grenzen. Wachstunden, Schlaf am letzten Tag, aufeinanderfolgende Nächte und die Tageszeit verändern jeweils das Risiko, und Menschen beurteilen schlecht, wie beeinträchtigt sie sind. Die Führungsfrage lautet daher nicht, ob das Personal hart genug ist, sondern ob Dienstplan, Platzierung kritischer Aufgaben und Meldekultur einem müden Betrieb erlauben, sicher, genau und ehrlich über seinen Zustand zu bleiben."),
    },
    { id: "contents", type: "contents" },
    {
      id: "note",
      kicker: x("Editorial method", "Metoda editoriale", "Redaktionelle Methode"),
      title: [x("Narrative, science,", "Rrëfim, shkencë,", "Erzählung, Wissenschaft,"), x("operational protocol", "protokoll operativ", "operatives Protokoll")],
      lead: x(
        "A scene can show how fatigue enters the work. Only evidence can say how much it matters.",
        "Një skenë mund të tregojë si hyn lodhja në punë. Vetëm prova mund të thotë sa peshon.",
        "Eine Szene kann zeigen, wie Ermüdung in die Arbeit eindringt. Nur Belege können sagen, wie viel sie wiegt."),
      blocks: [
        { type: "p", text: x(
          "Three kinds of evidence are kept apart in this volume. First, the author's confirmed background in hotel night audit and last-mile operations gives realistic settings; it does not supply incident rates, sleep data or a measured effect of any roster. Second, the research runs from laboratory experiments with a few dozen volunteers to field studies of thousands of junior doctors and drivers, a pooled analysis of incident studies and a Cochrane review. Every figure belongs to its study, its population and its method: a sample of American interns does not report the error rate of a European front desk. Eurofound's survey of 2024 sets the scale: 21% of workers in its 35 countries worked shifts, and 17% worked at least two hours between 22:00 and 05:00 at least once a month. Third, every scene is constructed and labelled, and the protocols and the Night Readiness Card are editorial proposals. They need local review, working-time law, consultation with employee representatives where required and medical advice for individual health questions. This volume is not medical guidance.",
          "Në këtë vëllim mbahen të ndara tri lloje provash. E para, sfondi i konfirmuar i autorit në auditin e natës në hotel dhe në operacionet last-mile jep mjedise të besueshme; nuk jep norma incidentesh, të dhëna gjumi ose efekt të matur të ndonjë plani turnesh. E dyta, kërkimi shkon nga eksperimente laboratori me disa dhjetëra vullnetarë te studime në terren me mijëra mjekë të rinj dhe shoferë, një analizë e bashkuar e studimeve të incidenteve dhe një rishikim Cochrane. Çdo shifër i përket studimit, popullatës dhe metodës së vet: një mostër mjekësh praktikantë amerikanë nuk tregon normën e gabimeve të një recepsioni evropian. Anketa e Eurofound-it e 2024 jep shkallën: 21% e punonjësve në 35 vendet e saj punonin me turne dhe 17% punonin të paktën dy orë mes 22:00 dhe 05:00 të paktën një herë në muaj. E treta, çdo skenë është e ndërtuar dhe e shënuar, ndërsa protokollet dhe Karta e gatishmërisë për natën janë propozime të redaksisë. Ato kërkojnë rishikim vendor, ligjin për kohën e punës, konsultim me përfaqësuesit e punonjësve kur kërkohet dhe këshillë mjekësore për pyetjet shëndetësore të secilit. Ky vëllim nuk është udhëzim mjekësor.",
          "In diesem Band werden drei Arten von Belegen getrennt. Erstens liefert der bestätigte Hintergrund des Autors im Hotel-Night-Audit und im Last-Mile-Betrieb realistische Umfelder; er liefert keine Vorfallraten, keine Schlafdaten und keinen gemessenen Effekt eines Dienstplans. Zweitens reicht die Forschung von Laborexperimenten mit einigen Dutzend Freiwilligen über Feldstudien mit Tausenden junger Ärzte und Fahrer bis zu einer gepoolten Analyse von Unfallstudien und einem Cochrane-Review. Jede Zahl gehört zu ihrer Studie, ihrer Population und ihrer Methode: Eine Stichprobe amerikanischer Assistenzärzte beschreibt nicht die Fehlerquote einer europäischen Rezeption. Die Eurofound-Erhebung von 2024 zeigt die Größenordnung: 21 % der Beschäftigten in ihren 35 Ländern arbeiteten in Schichten, 17 % mindestens einmal im Monat mindestens zwei Stunden zwischen 22:00 und 05:00. Drittens ist jede Szene konstruiert und gekennzeichnet, und die Protokolle und die Nacht-Bereitschaftskarte sind redaktionelle Vorschläge. Sie brauchen lokale Prüfung, das Arbeitszeitrecht, wo vorgeschrieben die Beteiligung der Arbeitnehmervertretung und ärztlichen Rat für individuelle Gesundheitsfragen. Dieser Band ist keine medizinische Anleitung.") },
        { type: "cards", cols: 3, items: [
          { h: x("Fact · career context", "Fakt · sfondi i punës", "Fakt · beruflicher Hintergrund"), p: x("Hotel night audit; last-mile early starts and peaks.", "Auditi i natës në hotel; fillime herët dhe pika në last-mile.", "Hotel-Night-Audit; frühe Starts und Spitzen im Last-Mile.") },
          { h: x("Research · published study", "Kërkim · studim i botuar", "Forschung · veröffentlichte Studie"), p: x("Population, year, method and limits noted.", "Popullata, viti, metoda dhe kufijtë të shënuar.", "Population, Jahr, Methode und Grenzen benannt.") },
          { h: x("Proposal · field design", "Propozim · dizajn në terren", "Vorschlag · Feldgestaltung"), p: x("Test locally; never a medical or legal rule.", "Provoje në vend; kurrë rregull mjekësor ose ligjor.", "Lokal testen; nie eine medizinische oder rechtliche Regel.") },
        ] },
        { type: "callout", reading: true, text: x(
          "Fatigue is a condition of the system before it is a failing of the person.",
          "Lodhja është gjendje e sistemit para se të jetë dështim i personit.",
          "Ermüdung ist ein Zustand des Systems, bevor sie ein Versagen der Person ist.") },
      ],
      note: x(
        "Eurofound (2026), European Working Conditions Survey 2024, highlights: 36,644 interviews in 35 countries. Research orientation: Van Dongen et al. (2003); Folkard et al. (2005); Gander et al. (2011).",
        "Eurofound (2026), Anketa Evropiane e Kushteve të Punës 2024, pikat kryesore: 36.644 intervista në 35 vende. Orientimi i kërkimit: Van Dongen et al. (2003); Folkard et al. (2005); Gander et al. (2011).",
        "Eurofound (2026), Europäische Erhebung über die Arbeitsbedingungen 2024, Highlights: 36.644 Interviews in 35 Ländern. Forschungsorientierung: Van Dongen et al. (2003); Folkard et al. (2005); Gander et al. (2011)."),
      source: ["nightwork-ewcs-2024", "fatigue-van-dongen-2003", "nightwork-folkard-2005", "fatigue-gander-2011"],
    },
    {
      id: "ch-i", type: "chapter", numeral: "I",
      title: x("The hour that does not forgive", "Ora që nuk fal", "Die Stunde, die nicht verzeiht"),
      pages: [
        {
          id: "i-scene", layer: "scene", more: "what-a-night-auditor-learns",
          title: [x("04:10 at", "04:10 në", "04:10 an"), x("the front desk", "recepsion", "der Rezeption")],
          lead: x(
            "Nothing dramatic happens. A routine check is done a little less carefully than at 22:00.",
            "Nuk ndodh asgjë dramatike. Një kontroll rutinë bëhet pak më pa kujdes se në 22:00.",
            "Nichts Dramatisches geschieht. Eine Routineprüfung wird etwas weniger sorgfältig gemacht als um 22:00."),
          blocks: [
            { type: "flag", text: x("Composite night-audit scene, hypothetical, not a documented incident", "Skenë e përbërë auditi nate, hipotetike, jo incident i dokumentuar", "Zusammengesetzte Night-Audit-Szene, hypothetisch, kein dokumentierter Vorfall") },
            { type: "p", text: x(
              "The night auditor started at 22:30 after a day with too little sleep. By 04:10 the guests are quiet, the end-of-day run is nearly complete and one list of charges remains to be checked. A late arrival's breakfast package appears on the neighbouring room. The auditor reads the line, recognises the guest name, and moves on: the numbers look plausible and the report balances. Nobody is careless in the ordinary sense. The same person caught a similar mismatch at 23:00 without effort. What has changed is the cost of noticing. At the circadian low, with many hours awake behind them, the brain still performs the task but checks less, compares less and accepts the first plausible reading more readily. In the morning a guest disputes the bill and the day team spends half an hour on a correction that took one second to miss.",
              "Auditori i natës nisi në 22:30 pas një dite me pak gjumë. Në 04:10 mysafirët janë qetësuar, mbyllja e ditës pothuajse ka mbaruar dhe mbetet për t'u kontrolluar një listë pagesash. Paketa e mëngjesit e një mysafiri të ardhur vonë del te dhoma fqinje. Auditori e lexon rreshtin, e njeh emrin e mysafirit dhe vazhdon: numrat duken të arsyeshëm dhe raporti përputhet. Askush nuk është i pakujdesshëm në kuptimin e zakonshëm. I njëjti person e kapi pa mundim një mospërputhje të ngjashme në 23:00. Ajo që ka ndryshuar është kostoja e vënies re. Në pikën më të ulët të ritmit cirkadian, me shumë orë zgjuar pas shpine, truri e kryen ende detyrën, por kontrollon më pak, krahason më pak dhe e pranon më lehtë leximin e parë të arsyeshëm. Në mëngjes një mysafir e kundërshton faturën dhe ekipi i ditës harxhon gjysmë ore për një korrigjim që u humb në një sekondë.",
              "Der Night Auditor begann um 22:30 nach einem Tag mit zu wenig Schlaf. Um 04:10 sind die Gäste ruhig, der Tagesabschluss ist fast fertig, und eine Liste von Buchungen ist noch zu prüfen. Das Frühstückspaket eines späten Gastes erscheint auf dem Nachbarzimmer. Der Auditor liest die Zeile, erkennt den Namen und geht weiter: Die Zahlen wirken plausibel, der Bericht geht auf. Niemand ist im gewöhnlichen Sinn nachlässig. Dieselbe Person hat um 23:00 eine ähnliche Abweichung mühelos bemerkt. Verändert haben sich die Kosten des Bemerkens. Im zirkadianen Tief, mit vielen Wachstunden hinter sich, erledigt das Gehirn die Aufgabe noch, prüft aber weniger, vergleicht weniger und nimmt die erste plausible Lesart bereitwilliger an. Am Morgen beanstandet ein Gast die Rechnung, und das Tagesteam braucht eine halbe Stunde für eine Korrektur, die in einer Sekunde übersehen wurde.") },
            { type: "p", text: x(
              "The scene is constructed. The author's night-audit experience is confirmed; this mistake, its timing and its consequence are not. Its purpose is to move the question away from the individual. Asking the auditor to be more careful at 04:10 is reasonable and almost useless, because the impairment that caused the miss also weakens the self-monitoring that would catch it. A stronger design asks where the critical comparisons sit in the night, whether a second check exists for the few lines that matter most, and whether the person had a realistic opportunity to sleep before the shift. Fatigue is not an excuse for errors. It is a predictable operating condition that the work design either respects or ignores.",
              "Skena është e ndërtuar. Përvoja e autorit në auditin e natës është e konfirmuar; ky gabim, ora dhe pasoja e tij jo. Qëllimi i saj është ta largojë pyetjen nga individi. T'i kërkosh auditorit të jetë më i kujdesshëm në 04:10 është e arsyeshme dhe pothuajse e kotë, sepse dëmtimi që shkaktoi humbjen e dobëson edhe vetëkontrollin që do ta kapte. Një dizajn më i fortë pyet ku ndodhen krahasimet kritike gjatë natës, nëse ka një kontroll të dytë për ato pak rreshta që kanë më shumë rëndësi dhe nëse personi pati mundësi reale të flinte para turnit. Lodhja nuk është justifikim për gabimet. Është një gjendje operacionale e parashikueshme që dizajni i punës ose e respekton, ose e injoron.",
              "Die Szene ist konstruiert. Die Night-Audit-Erfahrung des Autors ist bestätigt; dieser Fehler, sein Zeitpunkt und seine Folge sind es nicht. Sie soll die Frage vom Einzelnen wegführen. Den Auditor um 04:10 zu mehr Sorgfalt aufzufordern, ist vernünftig und fast nutzlos, denn dieselbe Beeinträchtigung, die den Fehler verursacht, schwächt auch die Selbstkontrolle, die ihn finden würde. Eine stärkere Gestaltung fragt, wo die kritischen Abgleiche in der Nacht liegen, ob es für die wenigen wichtigsten Zeilen eine zweite Prüfung gibt und ob die Person vor der Schicht eine realistische Gelegenheit zum Schlafen hatte. Ermüdung ist keine Entschuldigung für Fehler. Sie ist ein vorhersehbarer Betriebszustand, den die Arbeitsgestaltung respektiert oder ignoriert.") },
            { type: "callout", reading: true, text: x(
              "The same check is not the same check at 23:00 and at 04:00.",
              "I njëjti kontroll nuk është i njëjti kontroll në 23:00 dhe në 04:00.",
              "Dieselbe Prüfung ist um 23:00 und um 04:00 nicht dieselbe Prüfung.") },
          ],
          note: x(
            "Constructed illustration. On wakefulness and performance, see Williamson and Feyer (2000). The essay named below is about what the night audit teaches.",
            "Ilustrim i ndërtuar. Për orët zgjuar dhe performancën, shih Williamson dhe Feyer (2000). Eseja e përmendur më poshtë flet për atë që mëson auditi i natës.",
            "Konstruierte Illustration. Zu Wachzeit und Leistung siehe Williamson und Feyer (2000). Der unten genannte Essay handelt davon, was das Night Audit lehrt."),
          source: ["fatigue-williamson-2000"],
        },
        {
          id: "i-concept", layer: "concept",
          title: [x("Two clocks,", "Dy orë,", "Zwei Uhren,"), x("one shift", "një turn", "eine Schicht")],
          lead: x(
            "Hours awake and the time of day add up. At night both point in the same direction.",
            "Orët zgjuar dhe ora e ditës mblidhen. Natën të dyja tregojnë në të njëjtin drejtim.",
            "Wachstunden und Tageszeit addieren sich. Nachts zeigen beide in dieselbe Richtung."),
          blocks: [
            { type: "p", text: x(
              "Sleep science describes alertness with two interacting processes: a pressure for sleep that builds the longer a person is awake, and a body clock that lowers alertness in the early morning hours whatever the person has slept. A night shift places the longest wakefulness on top of the lowest point of the clock. Dawson and Reid (1997) gave the effect a familiar scale. On a computerised test of hand-eye coordination, performance after 17 hours of continuous wakefulness was similar to performance at a blood alcohol concentration of 0.05%, and after 24 hours similar to 0.10%, as later reviews summarise the study. Williamson and Feyer (2000) tested 39 people, 30 from the transport industry and 9 from the army, over 28 hours without sleep and after measured doses of alcohol.",
              "Shkenca e gjumit e përshkruan vigjilencën me dy procese që ndikojnë njëri-tjetrin: një shtytje për gjumë që rritet sa më gjatë qëndron njeriu zgjuar, dhe një orë biologjike që e ul vigjilencën në orët e para të mëngjesit, sido që të ketë fjetur njeriu. Turni i natës e vendos zgjimin më të gjatë mbi pikën më të ulët të orës. Dawson dhe Reid (1997) i dhanë efektit një shkallë të njohur. Në një provë kompjuterike koordinimi dorë-sy, performanca pas 17 orësh zgjuar pa ndërprerje ishte e ngjashme me atë me përqendrim alkooli në gjak 0,05%, dhe pas 24 orësh e ngjashme me 0,10%, siç e përmbledhin rishikimet e mëvonshme. Williamson dhe Feyer (2000) testuan 39 veta, 30 nga industria e transportit dhe 9 nga ushtria, gjatë 28 orëve pa gjumë dhe pas dozave të matura alkooli.",
              "Die Schlafforschung beschreibt Wachheit mit zwei zusammenwirkenden Prozessen: einem Schlafdruck, der wächst, je länger ein Mensch wach ist, und einer inneren Uhr, die die Wachheit in den frühen Morgenstunden senkt, gleich wie viel geschlafen wurde. Eine Nachtschicht legt das längste Wachsein auf den tiefsten Punkt der Uhr. Dawson und Reid (1997) gaben dem Effekt einen vertrauten Maßstab. In einem computergestützten Test der Hand-Auge-Koordination glich die Leistung nach 17 Stunden ununterbrochenen Wachseins der bei 0,05 % Blutalkohol, nach 24 Stunden der bei 0,10 %, wie spätere Übersichten die Studie zusammenfassen. Williamson und Feyer (2000) testeten 39 Personen, 30 aus dem Transportgewerbe und 9 aus der Armee, über 28 Stunden ohne Schlaf und nach gemessenen Alkoholdosen.") },
            { type: "p", text: x(
              "After 17 to 19 hours without sleep, which in their design fell between 22:30 and 01:00, performance on some tests was equivalent to or worse than at 0.05%, and response speed was up to 50% slower on some tests; with longer wakefulness it reached the level of the highest dose. The comparison with alcohol is a scale, not a legal or medical equivalence, and both studies were small laboratory tests, not field measurements of hotel or warehouse errors. Their operational lesson is simple arithmetic: someone who woke at 06:00 reaches the seventeenth hour at 23:00, before the hardest part of a night shift has begun.",
              "Pas 17 deri në 19 orësh pa gjumë, që në dizajnin e tyre binin mes 22:30 dhe 01:00, performanca në disa prova ishte njësoj ose më keq se me 0,05%, dhe shpejtësia e reagimit deri në 50% më e ngadaltë në disa prova; me zgjim më të gjatë arriti nivelin e dozës më të lartë. Krahasimi me alkoolin është shkallë, jo barazvlerë ligjore ose mjekësore, dhe të dy studimet ishin prova të vogla laboratori, jo matje në terren të gabimeve në hotel ose magazinë. Mësimi i tyre operacional është aritmetikë e thjeshtë: kush zgjohet në 06:00 e arrin orën e shtatëmbëdhjetë në 23:00, para se të nisë pjesa më e vështirë e turnit të natës.",
              "Nach 17 bis 19 Stunden ohne Schlaf, in ihrem Design zwischen 22:30 und 01:00, war die Leistung in einigen Tests gleich oder schlechter als bei 0,05 %, und die Reaktionsgeschwindigkeit war in einigen Tests bis zu 50 % langsamer; bei längerem Wachsein erreichte sie das Niveau der höchsten Dosis. Der Vergleich mit Alkohol ist ein Maßstab, keine rechtliche oder medizinische Gleichsetzung, und beide Studien waren kleine Labortests, keine Feldmessungen von Fehlern in Hotel oder Lager. Ihre betriebliche Lehre ist einfache Arithmetik: Wer um 06:00 aufwacht, erreicht die siebzehnte Stunde um 23:00, bevor der schwerste Teil der Nachtschicht begonnen hat.") },
            { type: "rows", compact: true, items: [
              { h: x("Hours awake", "Orët zgjuar", "Wachstunden"), p: x("When did this person last wake up?", "Kur u zgjua për herë të fundit ky person?", "Wann ist diese Person zuletzt aufgewacht?") },
              { h: x("Time of day", "Ora e ditës", "Tageszeit"), p: x("Does the critical task fall between about 02:00 and 06:00?", "A bie detyra kritike mes rreth 02:00 dhe 06:00?", "Fällt die kritische Aufgabe etwa zwischen 02:00 und 06:00?") },
              { h: x("Task demand", "Kërkesa e detyrës", "Aufgabenanforderung"), p: x("Is it monotonous checking, or work that keeps people engaged?", "A është kontroll monoton, apo punë që i mban njerëzit të angazhuar?", "Ist es monotones Prüfen oder Arbeit, die Menschen aktiv hält?") },
            ] },
          ],
          note: x(
            "Dawson and Reid (1997), Nature 388, as cited by Tefft (2016) and Barger et al. (2006); Williamson and Feyer (2000), Occupational and Environmental Medicine 57(10), abstract. The 02:00–06:00 window and the three questions are editorial.",
            "Dawson dhe Reid (1997), Nature 388, sipas Tefft-it (2016) dhe Barger-it et al. (2006); Williamson dhe Feyer (2000), Occupational and Environmental Medicine 57(10), abstrakti. Dritarja 02:00–06:00 dhe tri pyetjet janë të redaksisë.",
            "Dawson und Reid (1997), Nature 388, zitiert nach Tefft (2016) und Barger et al. (2006); Williamson und Feyer (2000), Occupational and Environmental Medicine 57(10), Abstract. Das Fenster 02:00–06:00 und die drei Fragen sind redaktionell."),
          source: ["fatigue-dawson-reid-1997", "fatigue-williamson-2000", "fatigue-tefft-2016", "fatigue-barger-2006"],
        },
        {
          id: "i-protocol", layer: "protocol",
          title: [x("Put the critical check", "Vendose kontrollin kritik", "Die kritische Prüfung"), x("where the mind is", "aty ku është mendja", "dorthin, wo der Kopf ist")],
          lead: x(
            "The aim is not to ban night work. It is to stop placing the most demanding judgement at the weakest hour by default.",
            "Qëllimi nuk është ta ndalosh punën e natës. Është të mos e vendosësh më gjykimin më të vështirë në orën më të dobët vetëm nga zakoni.",
            "Ziel ist nicht, Nachtarbeit zu verbieten, sondern das anspruchsvollste Urteil nicht mehr gewohnheitsmäßig in die schwächste Stunde zu legen."),
          blocks: [
            { type: "p", text: x(
              "Most night routines grew around system deadlines, not around human alertness. A shift lead can review them with a simple question: which steps, if done wrongly, cost the most to discover later, and when in the night do they happen? Some can move earlier; some need a second pair of eyes or a system check; some cannot move and need to be made easier. Test the design on one routine for a few weeks before changing others.",
              "Shumica e rutinave të natës u rritën rreth afateve të sistemit, jo rreth vigjilencës njerëzore. Një drejtues turni mund t'i rishikojë me një pyetje të thjeshtë: cilat hapa, po të bëhen gabim, kushtojnë më shumë për t'u zbuluar më vonë, dhe kur gjatë natës ndodhin? Disa mund të zhvendosen më herët; disa kanë nevojë për një palë sy të dytë ose për një kontroll të sistemit; disa nuk zhvendosen dot dhe duhen bërë më të lehta. Provoje dizajnin te një rutinë për disa javë para se të ndryshosh të tjerat.",
              "Die meisten Nachtroutinen sind um Systemfristen gewachsen, nicht um menschliche Wachheit. Eine Schichtleitung kann sie mit einer einfachen Frage prüfen: Welche Schritte kosten, falsch erledigt, später am meisten, und wann in der Nacht finden sie statt? Manche lassen sich vorziehen, manche brauchen ein zweites Augenpaar oder eine Systemprüfung, manche lassen sich nicht verschieben und müssen einfacher werden. Die Gestaltung erst einige Wochen an einer Routine testen, bevor andere geändert werden.") },
            { type: "steps", items: [
              { h: x("List the critical steps", "Rendit hapat kritikë", "Kritische Schritte auflisten"), p: x("Postings, cash, keys, safety checks: what is costly if missed?", "Regjistrimet, paratë, çelësat, kontrollet e sigurisë: çfarë kushton shtrenjtë po u humb?", "Buchungen, Kasse, Schlüssel, Sicherheitsprüfungen: Was ist teuer, wenn es übersehen wird?") },
              { h: x("Mark the hour", "Shëno orën", "Die Uhrzeit markieren"), p: x("Note when each one is usually done.", "Shëno kur bëhet zakonisht secili.", "Notieren, wann jeder Schritt üblicherweise erledigt wird.") },
              { h: x("Move what can move", "Zhvendos atë që zhvendoset", "Verschieben, was geht"), p: x("Bring demanding comparisons earlier in the shift.", "Sill krahasimet e vështira më herët në turn.", "Anspruchsvolle Abgleiche früher in die Schicht legen.") },
              { h: x("Add a second check", "Shto një kontroll të dytë", "Zweite Prüfung ergänzen"), p: x("For the few lines that matter most, not for everything.", "Për ato pak rreshta që kanë më shumë rëndësi, jo për gjithçka.", "Für die wenigen wichtigsten Zeilen, nicht für alles.") },
              { h: x("Review the misses", "Rishiko humbjet", "Übersehenes auswerten"), p: x("Record when errors were found, without blame.", "Shëno kur u gjetën gabimet, pa fajësim.", "Festhalten, wann Fehler gefunden wurden, ohne Schuldzuweisung.") },
            ] },
            { type: "callout", reading: true, text: x(
              "Design the night for the alertness people will have, not the alertness you would like them to have.",
              "Projektoje natën për vigjilencën që njerëzit do të kenë, jo për atë që do të doje të kishin.",
              "Die Nacht für die Wachheit gestalten, die Menschen haben werden, nicht für die, die man sich wünscht.") },
          ],
          note: x(
            "Editorial protocol informed by Williamson and Feyer (2000) and Folkard et al. (2005); not an employer procedure.",
            "Protokoll i redaksisë, i mbështetur te Williamson dhe Feyer (2000) dhe Folkard et al. (2005); nuk është procedurë e ndonjë punëdhënësi.",
            "Redaktionelles Protokoll, gestützt auf Williamson und Feyer (2000) und Folkard et al. (2005); kein Verfahren eines Arbeitgebers."),
          source: ["fatigue-williamson-2000", "nightwork-folkard-2005"],
        },
      ],
    },
    {
      id: "ch-ii", type: "chapter", numeral: "II",
      title: x("The debt that accumulates", "Borxhi që grumbullohet", "Die Schuld, die sich anhäuft"),
      pages: [
        {
          id: "ii-scene", layer: "scene", more: "a-bad-day-or-a-problem",
          title: [x("The fourth night", "Nata e katërt", "Die vierte Nacht"), x("in a row", "radhazi", "in Folge")],
          lead: x(
            "Each night feels manageable. The total is what nobody planned.",
            "Çdo natë duket e përballueshme. Shuma është ajo që askush nuk e planifikoi.",
            "Jede Nacht fühlt sich machbar an. Die Summe hat niemand geplant."),
          blocks: [
            { type: "flag", text: x("Constructed sorting-station scene, hypothetical, no employer or person identified", "Skenë e ndërtuar në një stacion renditjeje, hipotetike, pa punëdhënës ose person të identifikuar", "Konstruierte Szene in einer Sortierstation, hypothetisch, ohne Arbeitgeber oder Person") },
            { type: "p", text: x(
              "A team lead at a parcel station covers four night shifts in a row because two colleagues are absent. The first night goes well. The second is slower but fine. On the third the lead sleeps five hours during the day, between deliveries to the flat and a phone call from the station. On the fourth night the scanning area is busy and a cage of parcels is loaded onto the wrong route. The lead says honestly that they feel no worse than on Monday. The planning sheet shows four permitted shifts, each within its hours. What it does not show is the sum: the shortened day sleeps, the growing debt and the fact that the error came on the night with the highest accumulated load.",
              "Një drejtues ekipi në një stacion pakosh mbulon katër turne nate radhazi, sepse mungojnë dy kolegë. Nata e parë shkon mirë. E dyta është më e ngadaltë, por në rregull. Të tretën drejtuesi fle pesë orë gjatë ditës, mes dorëzimeve në banesë dhe një telefonate nga stacioni. Natën e katërt zona e skanimit është e ngarkuar dhe një kafaz me pako ngarkohet në rrugën e gabuar. Drejtuesi thotë me sinqeritet se nuk ndihet më keq se të hënën. Fleta e planifikimit tregon katër turne të lejuara, secili brenda orëve. Ajo që nuk tregon është shuma: gjumi i shkurtuar i ditës, borxhi që rritet dhe fakti që gabimi erdhi natën me ngarkesën më të madhe të grumbulluar.",
              "Eine Teamleitung in einer Paketstation übernimmt vier Nachtschichten in Folge, weil zwei Kollegen fehlen. Die erste Nacht läuft gut, die zweite langsamer, aber ordentlich. In der dritten schläft die Teamleitung tagsüber fünf Stunden, zwischen Lieferungen an die Wohnung und einem Anruf aus der Station. In der vierten Nacht ist der Scanbereich voll, und ein Rollcontainer mit Paketen wird auf die falsche Tour geladen. Die Teamleitung sagt ehrlich, sie fühle sich nicht schlechter als am Montag. Der Planungsbogen zeigt vier zulässige Schichten, jede innerhalb ihrer Stunden. Er zeigt nicht die Summe: den verkürzten Tagschlaf, die wachsende Schuld und dass der Fehler in der Nacht mit der höchsten angesammelten Last kam.") },
            { type: "p", text: x(
              "The scene is invented; the author's last-mile background is confirmed, but no such shift sequence or loading error is documented. It shows why a roster checked shift by shift can be compliant and still risky. Rules that count hours per shift and rest per day are necessary, yet they treat each night as if it began from a full night of sleep. Day sleep after night work is often shorter and more broken, so the debt can grow across a run of nights while each individual shift looks acceptable. The lead's own sense of being fine is not reassurance either, for reasons the next pages explain.",
              "Skena është e shpikur; sfondi i autorit në last-mile është i konfirmuar, por asnjë varg i tillë turnesh ose gabim ngarkimi nuk është i dokumentuar. Ajo tregon pse një plan turnesh i kontrolluar turn pas turni mund të jetë në rregull me ligjin dhe prapë i rrezikshëm. Rregullat që numërojnë orët për turn dhe pushimin për ditë janë të domosdoshme, por e trajtojnë çdo natë sikur të nisë pas një nate të plotë gjumi. Gjumi i ditës pas punës së natës është shpesh më i shkurtër dhe më i ndërprerë, kështu që borxhi mund të rritet gjatë një vargu netësh ndërsa çdo turn më vete duket i pranueshëm. As ndjesia e drejtuesit se është mirë nuk është siguri, për arsye që i shpjegojnë faqet në vijim.",
              "Die Szene ist erfunden; der Last-Mile-Hintergrund des Autors ist bestätigt, eine solche Schichtfolge oder ein solcher Ladefehler ist es nicht. Sie zeigt, warum ein Dienstplan, der Schicht für Schicht geprüft wird, regelkonform und trotzdem riskant sein kann. Regeln, die Stunden pro Schicht und Ruhe pro Tag zählen, sind notwendig, behandeln aber jede Nacht, als begänne sie nach einer vollen Nacht Schlaf. Tagschlaf nach Nachtarbeit ist oft kürzer und unterbrochener, sodass die Schuld über eine Folge von Nächten wachsen kann, während jede einzelne Schicht vertretbar aussieht. Auch das eigene Gefühl der Teamleitung, fit zu sein, beruhigt nicht, aus Gründen, die die nächsten Seiten erklären.") },
            { type: "callout", reading: true, text: x(
              "A roster can be legal night by night and unsafe as a sequence.",
              "Një plan turnesh mund të jetë i ligjshëm natë pas nate dhe i pasigurt si varg.",
              "Ein Dienstplan kann Nacht für Nacht zulässig und als Folge unsicher sein.") },
          ],
          note: x(
            "Constructed illustration. On consecutive nights, see Folkard et al. (2005). The essay named below asks whether a bad day is a person's problem or a system's.",
            "Ilustrim i ndërtuar. Për netët radhazi, shih Folkard et al. (2005). Eseja e përmendur më poshtë pyet nëse një ditë e keqe është problem i personit apo i sistemit.",
            "Konstruierte Illustration. Zu aufeinanderfolgenden Nächten siehe Folkard et al. (2005). Der unten genannte Essay fragt, ob ein schlechter Tag ein Problem der Person oder des Systems ist."),
          source: ["nightwork-folkard-2005"],
        },
        {
          id: "ii-concept", layer: "concept",
          title: [x("Six hours is not", "Gjashtë orë nuk janë", "Sechs Stunden sind"), x("a small cut", "një shkurtim i vogël", "keine kleine Kürzung")],
          lead: x(
            "Moderate sleep restriction, repeated, can impair as much as nights without sleep, while people barely notice.",
            "Kufizimi i moderuar i gjumit, i përsëritur, mund të dëmtojë sa netët pa gjumë, ndërsa njerëzit mezi e vënë re.",
            "Mäßige Schlafeinschränkung kann, wiederholt, so stark beeinträchtigen wie Nächte ohne Schlaf, während Menschen es kaum merken."),
          blocks: [
            { type: "p", text: x(
              "Van Dongen, Maislin, Mullington and Dinges (2003) ran one of the clearest experiments on the question. Forty-eight healthy adults aged 21 to 38 were randomised to 4, 6 or 8 hours in bed per night for 14 consecutive days, or to 3 nights without sleep, under continuous laboratory monitoring. Restriction to 4 or 6 hours produced cumulative, dose-dependent deficits on all cognitive tasks. The authors concluded that chronic restriction to 6 hours or less produced deficits equivalent to up to two nights of total sleep deprivation. Lapses of attention rose almost linearly with the cumulative time spent awake beyond about 15.8 hours a day, whatever the pattern of sleep loss.",
              "Van Dongen, Maislin, Mullington dhe Dinges (2003) bënë një nga eksperimentet më të qarta për këtë pyetje. Dyzet e tetë të rritur të shëndetshëm, 21 deri në 38 vjeç, u caktuan rastësisht në 4, 6 ose 8 orë në shtrat për natë për 14 ditë radhazi, ose në 3 net pa gjumë, nën monitorim të vazhdueshëm laboratorik. Kufizimi në 4 ose 6 orë solli mangësi kumulative, sipas dozës, në të gjitha detyrat njohëse. Autorët arritën në përfundimin se kufizimi kronik në 6 orë ose më pak solli mangësi të barasvlershme me deri në dy net pa gjumë fare. Rëniet e vëmendjes u rritën pothuajse në vijë të drejtë me kohën e grumbulluar zgjuar përtej rreth 15,8 orëve në ditë, cilado qoftë mënyra e humbjes së gjumit.",
              "Van Dongen, Maislin, Mullington und Dinges (2003) führten eines der klarsten Experimente zu dieser Frage durch. 48 gesunde Erwachsene zwischen 21 und 38 Jahren wurden zufällig 4, 6 oder 8 Stunden Bettzeit pro Nacht für 14 aufeinanderfolgende Tage oder 3 Nächten ohne Schlaf zugeteilt, unter durchgehender Laborüberwachung. Die Einschränkung auf 4 oder 6 Stunden führte bei allen kognitiven Aufgaben zu kumulativen, dosisabhängigen Defiziten. Die Autoren folgerten, dass eine chronische Einschränkung auf 6 Stunden oder weniger Defizite wie bis zu zwei Nächte vollständigen Schlafentzugs erzeugte. Aufmerksamkeitsaussetzer stiegen fast linear mit der angesammelten Wachzeit über etwa 15,8 Stunden pro Tag, gleich in welchem Muster der Schlaf verloren ging.") },
            { type: "p", text: x(
              "The second finding matters as much for managers. Subjective sleepiness rose at first and then barely increased, and it did not distinguish the 6-hour from the 4-hour group: the authors write that the participants seemed largely unaware of their growing deficits. The sample was small and the setting a laboratory, not a station at 03:00, so the numbers are not an estimate for any workforce. The mechanism is the useful part: a person sleeping six hours between shifts can feel adapted while performing worse each day.",
              "Gjetja e dytë ka po aq rëndësi për drejtuesit. Përgjumja subjektive u rrit në fillim dhe pastaj mezi u shtua, dhe nuk e dalloi grupin e 6 orëve nga ai i 4 orëve: autorët shkruajnë se pjesëmarrësit dukeshin kryesisht të pavetëdijshëm për mangësitë që po rriteshin. Mostra ishte e vogël dhe mjedisi një laborator, jo një stacion në 03:00, kështu që numrat nuk janë vlerësim për ndonjë fuqi punëtore. Pjesa e dobishme është mekanizmi: një person që fle gjashtë orë mes turneve mund të ndihet i përshtatur ndërsa punon më keq çdo ditë.",
              "Der zweite Befund ist für Führungskräfte ebenso wichtig. Die subjektive Schläfrigkeit stieg zunächst und nahm dann kaum noch zu, und sie unterschied die 6-Stunden- nicht von der 4-Stunden-Gruppe: Die Autoren schreiben, die Teilnehmenden seien sich ihrer wachsenden Defizite weitgehend nicht bewusst gewesen. Die Stichprobe war klein, der Rahmen ein Labor, keine Station um 03:00, die Zahlen sind also keine Schätzung für eine Belegschaft. Nützlich ist der Mechanismus: Wer zwischen Schichten sechs Stunden schläft, kann sich angepasst fühlen und doch jeden Tag schlechter arbeiten.") },
            { type: "stat", n: "48", t: x(
              "healthy adults in the experiment of Van Dongen et al. (Sleep, 2003): 14 days at 4, 6 or 8 hours in bed, or 3 nights without sleep.",
              "të rritur të shëndetshëm në eksperimentin e Van Dongen-it et al. (Sleep, 2003): 14 ditë me 4, 6 ose 8 orë në shtrat, ose 3 net pa gjumë.",
              "gesunde Erwachsene im Experiment von Van Dongen et al. (Sleep, 2003): 14 Tage mit 4, 6 oder 8 Stunden Bettzeit oder 3 Nächte ohne Schlaf.") },
          ],
          note: x(
            "Van Dongen, Maislin, Mullington and Dinges (2003), Sleep 26(2), 117–126, abstract. A laboratory experiment; the figures describe its participants.",
            "Van Dongen, Maislin, Mullington dhe Dinges (2003), Sleep 26(2), 117–126, abstrakti. Eksperiment laboratori; shifrat përshkruajnë pjesëmarrësit e tij.",
            "Van Dongen, Maislin, Mullington und Dinges (2003), Sleep 26(2), 117–126, Abstract. Ein Laborexperiment; die Zahlen beschreiben seine Teilnehmenden."),
          source: ["fatigue-van-dongen-2003"],
        },
        {
          id: "ii-evidence", layer: "concept",
          title: [x("What night after night", "Çfarë bën nata", "Was Nacht für Nacht"), x("does to risk", "pas nate me rrezikun", "mit dem Risiko macht")],
          lead: x(
            "Field data on incidents show the same pattern as the laboratory: risk rises across a run of nights.",
            "Të dhënat nga terreni për incidentet tregojnë të njëjtin model si laboratori: rreziku rritet gjatë një vargu netësh.",
            "Felddaten zu Vorfällen zeigen dasselbe Muster wie das Labor: Das Risiko steigt über eine Folge von Nächten."),
          blocks: [
            { type: "p", text: x(
              "Folkard, Lombardi and Tucker (2005) pooled published studies that reported injuries or accidents by shift. In eight-hour systems, risk was about 18% higher on the afternoon shift and 30% higher on the night shift than on the morning shift. Seven studies reported incidents for each night of a run of at least four. Compared with the first night, risk was about 6% higher on the second, 17% on the third and 36% on the fourth. Five of these studies also reported morning or day shifts, where the rise was smaller: about 2%, 7% and 17%. The authors advise considering shift length, the number of successive shifts and breaks in combination, not in isolation.",
              "Folkard, Lombardi dhe Tucker (2005) bashkuan studime të botuara që raportonin lëndimet ose aksidentet sipas turnit. Në sistemet me turne tetëorëshe, rreziku ishte rreth 18% më i lartë në turnin e pasdites dhe 30% më i lartë në turnin e natës se në atë të mëngjesit. Shtatë studime raportuan incidentet për çdo natë të një vargu prej të paktën katër. Krahasuar me natën e parë, rreziku ishte rreth 6% më i lartë natën e dytë, 17% të tretën dhe 36% të katërtën. Pesë nga këto studime raportuan edhe turnet e mëngjesit ose të ditës, ku rritja ishte më e vogël: rreth 2%, 7% dhe 17%. Autorët këshillojnë që gjatësia e turnit, numri i turneve radhazi dhe pushimet të shihen së bashku, jo veçmas.",
              "Folkard, Lombardi und Tucker (2005) fassten veröffentlichte Studien zusammen, die Verletzungen oder Unfälle nach Schicht berichteten. In Achtstundensystemen lag das Risiko in der Spätschicht etwa 18 % und in der Nachtschicht 30 % über der Frühschicht. Sieben Studien berichteten Vorfälle für jede Nacht einer Folge von mindestens vier. Verglichen mit der ersten Nacht lag das Risiko in der zweiten etwa 6 %, in der dritten 17 % und in der vierten 36 % höher. Fünf dieser Studien berichteten auch Früh- oder Tagschichten, wo der Anstieg kleiner war: etwa 2 %, 7 % und 17 %. Die Autoren raten, Schichtlänge, Zahl aufeinanderfolgender Schichten und Pausen zusammen zu betrachten, nicht einzeln.") },
            { type: "p", text: x(
              "These are averages across different industries, years and definitions of an incident, and they come from studies that counted reported events. They do not tell a hotel or a parcel station its own risk. They do tell a planner which question to ask first: not only how long each shift is, but where it sits in a sequence, and whether the fourth night is being used as routinely as the first.",
              "Këto janë mesatare nga industri, vite dhe përkufizime të ndryshme të incidentit, dhe vijnë nga studime që numëronin ngjarje të raportuara. Ato nuk i tregojnë një hoteli ose një stacioni pakosh rrezikun e vet. I tregojnë planifikuesit cilën pyetje të bëjë së pari: jo vetëm sa i gjatë është çdo turn, por ku qëndron në një varg, dhe nëse nata e katërt po përdoret aq rutinë sa e para.",
              "Das sind Durchschnitte über verschiedene Branchen, Jahre und Definitionen eines Vorfalls, aus Studien, die gemeldete Ereignisse zählten. Sie nennen einem Hotel oder einer Paketstation nicht das eigene Risiko. Sie sagen der Planung, welche Frage zuerst zu stellen ist: nicht nur, wie lang jede Schicht ist, sondern wo sie in einer Folge steht und ob die vierte Nacht so selbstverständlich genutzt wird wie die erste.") },
            { type: "stat", n: "+36%", t: x(
              "incident risk on the fourth consecutive night compared with the first, pooled from seven studies (Folkard, Lombardi and Tucker, Industrial Health, 2005).",
              "rrezik incidenti natën e katërt radhazi krahasuar me të parën, nga shtatë studime të bashkuara (Folkard, Lombardi dhe Tucker, Industrial Health, 2005).",
              "Vorfallrisiko in der vierten Nacht in Folge gegenüber der ersten, gepoolt aus sieben Studien (Folkard, Lombardi und Tucker, Industrial Health, 2005).") },
            { type: "callout", reading: true, text: x(
              "Count the position of a shift in its sequence, not only its length.",
              "Numëro vendin e turnit në vargun e tij, jo vetëm gjatësinë.",
              "Die Position einer Schicht in ihrer Folge zählen, nicht nur ihre Länge.") },
          ],
          note: x(
            "Folkard, Lombardi and Tucker (2005), Industrial Health 43, 20–23, full text: pooled relative risks from published incident studies.",
            "Folkard, Lombardi dhe Tucker (2005), Industrial Health 43, 20–23, teksti i plotë: rreziqe relative të bashkuara nga studime të botuara për incidentet.",
            "Folkard, Lombardi und Tucker (2005), Industrial Health 43, 20–23, Volltext: gepoolte relative Risiken aus veröffentlichten Vorfallstudien."),
          source: ["nightwork-folkard-2005"],
        },
        {
          id: "ii-chart", layer: "concept",
          title: [x("The sequence,", "Vargu,", "Die Folge,"), x("drawn", "i vizatuar", "gezeichnet")],
          lead: x(
            "Two views of the same pooled data: the shift of the day, and the night in a run.",
            "Dy pamje të të njëjtave të dhëna të bashkuara: turni i ditës dhe nata në varg.",
            "Zwei Ansichten derselben gepoolten Daten: die Schicht des Tages und die Nacht in einer Folge."),
          blocks: [
            { type: "hbars", max: 1.4, label: x("Relative incident risk by shift, eight-hour systems, morning = 1.00", "Rreziku relativ i incidenteve sipas turnit, sisteme tetëorëshe, mëngjesi = 1,00", "Relatives Vorfallrisiko nach Schicht, Achtstundensysteme, Frühschicht = 1,00"), items: [
              { k: x("Morning", "Mëngjesi", "Frühschicht"), v: 1, n: x("1.00", "1,00", "1,00") },
              { k: x("Afternoon", "Pasditja", "Spätschicht"), v: 1.18, n: x("1.18", "1,18", "1,18") },
              { k: x("Night", "Nata", "Nachtschicht"), v: 1.3, n: x("1.30", "1,30", "1,30"), alert: true },
            ] },
            { type: "hbars", max: 1.4, label: x("Relative incident risk by night in a run, first night = 1.00", "Rreziku relativ i incidenteve sipas natës në varg, nata e parë = 1,00", "Relatives Vorfallrisiko nach Nacht in der Folge, erste Nacht = 1,00"), items: [
              { k: x("First night", "Nata e parë", "Erste Nacht"), v: 1, n: x("1.00", "1,00", "1,00") },
              { k: x("Second night", "Nata e dytë", "Zweite Nacht"), v: 1.06, n: x("1.06", "1,06", "1,06") },
              { k: x("Third night", "Nata e tretë", "Dritte Nacht"), v: 1.17, n: x("1.17", "1,17", "1,17") },
              { k: x("Fourth night", "Nata e katërt", "Vierte Nacht"), v: 1.36, n: x("1.36", "1,36", "1,36"), alert: true },
            ] },
            { type: "p", text: x(
              "Every figure is the authors' pooled estimate, rounded as they report it. The bars start at zero, so the differences look modest; in an operation running many nights a year, a third more risk on the fourth night is not modest. The data are reported incidents in the industries studied, not errors at a front desk or a sorting belt.",
              "Çdo shifër është vlerësimi i bashkuar i autorëve, i rrumbullakosur siç e japin ata. Shiritat nisin nga zero, kështu që dallimet duken të vogla; në një operacion që punon shumë net në vit, një e treta më shumë rrezik natën e katërt nuk është e vogël. Të dhënat janë incidente të raportuara në industritë e studiuara, jo gabime në një recepsion ose në një rrip renditjeje.",
              "Jede Zahl ist die gepoolte Schätzung der Autoren, gerundet wie berichtet. Die Balken beginnen bei null, die Unterschiede wirken daher gering; in einem Betrieb mit vielen Nächten im Jahr ist ein Drittel mehr Risiko in der vierten Nacht nicht gering. Die Daten sind gemeldete Vorfälle in den untersuchten Branchen, keine Fehler an einer Rezeption oder einem Sortierband.") },
          ],
          note: x(
            "Folkard, Lombardi and Tucker (2005), Industrial Health 43, 21: afternoon +18%, night +30% against the morning; second, third and fourth nights +6%, +17% and +36% against the first.",
            "Folkard, Lombardi dhe Tucker (2005), Industrial Health 43, 21: pasditja +18%, nata +30% kundrejt mëngjesit; nata e dytë, e tretë dhe e katërt +6%, +17% dhe +36% kundrejt së parës.",
            "Folkard, Lombardi und Tucker (2005), Industrial Health 43, 21: Spätschicht +18 %, Nacht +30 % gegenüber der Frühschicht; zweite, dritte und vierte Nacht +6 %, +17 % und +36 % gegenüber der ersten."),
          source: ["nightwork-folkard-2005"],
        },
        {
          id: "ii-protocol", layer: "protocol",
          title: [x("Count the nights,", "Numëro netët,", "Die Nächte zählen,"), x("not only the hours", "jo vetëm orët", "nicht nur die Stunden")],
          lead: x(
            "A run of nights is a planning decision. It should be made on purpose, with its cost in view.",
            "Një varg netësh është vendim planifikimi. Duhet marrë me qëllim, me koston e tij para syve.",
            "Eine Folge von Nächten ist eine Planungsentscheidung. Sie sollte bewusst getroffen werden, mit ihren Kosten im Blick."),
          blocks: [
            { type: "p", text: x(
              "Most rostering tools check each shift against working-time limits. Few show the planner how many nights in a row a person is working, how short the gaps between them are, or who covered extra nights last month. A simple review can add that view without new software: list the runs of nights for the past four weeks and look at the longest ones and the reasons for them. Apply national law and any collective agreement first; this protocol only adds questions.",
              "Shumica e mjeteve të planifikimit e kontrollojnë çdo turn kundrejt kufijve të kohës së punës. Pak prej tyre i tregojnë planifikuesit sa net radhazi punon një person, sa të shkurtra janë boshllëqet mes tyre ose kush mbuloi net shtesë muajin e kaluar. Një rishikim i thjeshtë mund ta shtojë këtë pamje pa softuer të ri: rendit vargjet e netëve të katër javëve të fundit dhe shiko më të gjatat dhe arsyet e tyre. Zbato së pari ligjin kombëtar dhe çdo marrëveshje kolektive; ky protokoll shton vetëm pyetje.",
              "Die meisten Planungswerkzeuge prüfen jede Schicht gegen Arbeitszeitgrenzen. Wenige zeigen, wie viele Nächte in Folge jemand arbeitet, wie kurz die Lücken dazwischen sind oder wer im letzten Monat zusätzliche Nächte übernommen hat. Eine einfache Überprüfung ergänzt diese Sicht ohne neue Software: die Nachtfolgen der letzten vier Wochen auflisten und die längsten samt Gründen ansehen. Zuerst gelten nationales Recht und Tarifverträge; dieses Protokoll fügt nur Fragen hinzu.") },
            { type: "steps", items: [
              { h: x("Map the runs", "Harto vargjet", "Folgen abbilden"), p: x("For each person, the longest sequence of nights in four weeks.", "Për çdo person, vargu më i gjatë i netëve në katër javë.", "Für jede Person die längste Nachtfolge in vier Wochen.") },
              { h: x("Flag the fourth night", "Shëno natën e katërt", "Die vierte Nacht markieren"), p: x("Treat it as an exception that needs a reason.", "Trajtoje si përjashtim që kërkon arsye.", "Als Ausnahme behandeln, die eine Begründung braucht.") },
              { h: x("Check the gaps", "Kontrollo boshllëqet", "Lücken prüfen"), p: x("Rest after the run long enough to recover, not only to comply.", "Pushimi pas vargut mjaft i gjatë për t'u rikuperuar, jo vetëm për ligjin.", "Ruhe nach der Folge lang genug zur Erholung, nicht nur zur Regelkonformität.") },
              { h: x("Spread the cover", "Shpërnda mbulimin", "Vertretung verteilen"), p: x("Avoid the same willing person absorbing every gap.", "Shmang që i njëjti person i gatshëm t'i mbulojë të gjitha boshllëqet.", "Vermeiden, dass dieselbe hilfsbereite Person jede Lücke schließt.") },
              { h: x("Protect the last night", "Mbro natën e fundit", "Die letzte Nacht schützen"), p: x("Plan lighter critical work late in a long run where possible.", "Planifiko punë kritike më të lehtë në fund të një vargu të gjatë kur është e mundur.", "Am Ende einer langen Folge möglichst leichtere kritische Arbeit planen.") },
            ] },
            { type: "callout", reading: true, text: x(
              "The person who always says yes to another night is the first one the roster should protect.",
              "Personi që i thotë gjithmonë po një nate tjetër është i pari që plani duhet ta mbrojë.",
              "Wer immer Ja zu einer weiteren Nacht sagt, ist der Erste, den der Dienstplan schützen sollte.") },
          ],
          note: x(
            "Editorial protocol informed by Folkard et al. (2005) and Van Dongen et al. (2003); it does not replace working-time law or agreements.",
            "Protokoll i redaksisë, i mbështetur te Folkard et al. (2005) dhe Van Dongen et al. (2003); nuk zëvendëson ligjin ose marrëveshjet për kohën e punës.",
            "Redaktionelles Protokoll, gestützt auf Folkard et al. (2005) und Van Dongen et al. (2003); es ersetzt weder Arbeitszeitrecht noch Vereinbarungen."),
          source: ["nightwork-folkard-2005", "fatigue-van-dongen-2003"],
        },
      ],
    },
    {
      id: "ch-iii", type: "chapter", numeral: "III",
      title: x("The shift that gets longer", "Turni që zgjatet", "Die Schicht, die länger wird"),
      pages: [
        {
          id: "iii-scene", layer: "scene", more: "high-volume-days",
          title: [x("Twelve hours", "Dymbëdhjetë orë", "Zwölf Stunden"), x("and one more", "dhe një më shumë", "und eine mehr")],
          lead: x(
            "Extending a shift solves today's gap. Its price is paid later, by someone tired.",
            "Zgjatja e turnit e mbyll boshllëkun e sotëm. Çmimin e paguan më vonë dikush i lodhur.",
            "Eine Schichtverlängerung schließt die heutige Lücke. Den Preis zahlt später jemand Müdes."),
          blocks: [
            { type: "flag", text: x("Hypothetical peak-day scene, not a documented event", "Skenë hipotetike e një dite pik, jo ngjarje e dokumentuar", "Hypothetische Szene eines Spitzentags, kein dokumentiertes Ereignis") },
            { type: "p", text: x(
              "On the busiest day of the season a warehouse shift starts at 06:00 and is planned for ten hours. By 15:00 the volume is still rising and the evening team is short. The supervisor asks the experienced staff to stay two more hours, then, at 18:00, one more. Everyone agrees: the work matters, the overtime is welcome and nobody wants to leave colleagues behind. At 19:30 a forklift driver misjudges a turn and damages a rack upright. No one is hurt. The report records the immediate cause as a driving error and recommends a refresher course. It does not record that the driver had been awake since 05:00 and was in the fourteenth hour of a shift extended three times in one afternoon.",
              "Në ditën më të ngarkuar të sezonit, një turn magazine nis në 06:00 dhe është planifikuar për dhjetë orë. Në 15:00 vëllimi ende rritet dhe ekipi i mbrëmjes është i mangët. Mbikëqyrësi u kërkon punonjësve me përvojë të qëndrojnë edhe dy orë, pastaj, në 18:00, edhe një. Të gjithë pranojnë: puna ka rëndësi, orët shtesë janë të mirëpritura dhe askush nuk do t'i lërë kolegët. Në 19:30 një drejtues pirunsjellësi e gjykon gabim një kthesë dhe dëmton një shtyllë rafti. Nuk lëndohet askush. Raporti e shënon shkakun e drejtpërdrejtë si gabim drejtimi dhe rekomandon një kurs rifreskimi. Nuk shënon që drejtuesi ishte zgjuar që nga 05:00 dhe ishte në orën e katërmbëdhjetë të një turni të zgjatur tri herë brenda një pasditeje.",
              "Am verkehrsreichsten Tag der Saison beginnt eine Lagerschicht um 06:00 und ist für zehn Stunden geplant. Um 15:00 steigt das Volumen weiter, und dem Spätteam fehlen Leute. Die Schichtleitung bittet die Erfahrenen, zwei Stunden länger zu bleiben, um 18:00 noch eine. Alle sagen zu: Die Arbeit ist wichtig, die Überstunden sind willkommen, und niemand will die Kollegen hängen lassen. Um 19:30 schätzt ein Staplerfahrer eine Kurve falsch ein und beschädigt eine Regalstütze. Niemand wird verletzt. Der Bericht nennt als unmittelbare Ursache einen Fahrfehler und empfiehlt eine Auffrischungsschulung. Er vermerkt nicht, dass der Fahrer seit 05:00 wach war und in der vierzehnten Stunde einer Schicht stand, die an einem Nachmittag dreimal verlängert wurde.") },
            { type: "p", text: x(
              "The scene is constructed; the author has worked through peak days in logistics, but this extension and this damage are not documented. Each decision in it was reasonable on its own. Together they produced exactly the conditions the research associates with more errors: long continuous wakefulness, long hours and the evening decline of alertness. Extensions are often decided in minutes by the person under the most pressure to fill the gap. The investigation that follows tends to look at the last action, not at the sequence of approvals that placed a tired person in front of it.",
              "Skena është e ndërtuar; autori ka punuar në ditë pik në logjistikë, por kjo zgjatje dhe ky dëm nuk janë të dokumentuar. Çdo vendim në të ishte i arsyeshëm më vete. Së bashku krijuan pikërisht kushtet që kërkimi i lidh me më shumë gabime: zgjim të gjatë pa ndërprerje, orë të gjata dhe rënien e vigjilencës në mbrëmje. Zgjatjet vendosen shpesh brenda pak minutash nga personi që ka më shumë presion për ta mbushur boshllëkun. Hetimi që pason zakonisht shikon veprimin e fundit, jo vargun e miratimeve që e vendosën një njeri të lodhur përballë tij.",
              "Die Szene ist konstruiert; der Autor hat Spitzentage in der Logistik erlebt, diese Verlängerung und dieser Schaden sind jedoch nicht dokumentiert. Jede Entscheidung darin war für sich vernünftig. Zusammen schufen sie genau die Bedingungen, die die Forschung mit mehr Fehlern verbindet: langes ununterbrochenes Wachsein, lange Arbeitszeit und das abendliche Nachlassen der Wachheit. Verlängerungen werden oft in Minuten von der Person entschieden, die den größten Druck hat, die Lücke zu füllen. Die anschließende Untersuchung betrachtet meist die letzte Handlung, nicht die Folge von Zustimmungen, die einen müden Menschen vor sie gestellt hat.") },
            { type: "callout", reading: true, text: x(
              "An investigation that stops at the last action will keep recommending training for a scheduling problem.",
              "Një hetim që ndalet te veprimi i fundit do të vazhdojë të rekomandojë trajnim për një problem planifikimi.",
              "Eine Untersuchung, die bei der letzten Handlung stehen bleibt, wird für ein Planungsproblem weiter Schulungen empfehlen.") },
          ],
          note: x(
            "Constructed illustration. On long shifts and errors, see Barger et al. (2006). The essay named below is about running high-volume days.",
            "Ilustrim i ndërtuar. Për turnet e gjata dhe gabimet, shih Barger et al. (2006). Eseja e përmendur më poshtë flet për ditët me vëllim të lartë.",
            "Konstruierte Illustration. Zu langen Schichten und Fehlern siehe Barger et al. (2006). Der unten genannte Essay handelt von Tagen mit hohem Volumen."),
          source: ["fatigue-barger-2006"],
        },
        {
          id: "iii-concept", layer: "concept",
          title: [x("What extended shifts", "Çfarë bënë turnet", "Was verlängerte Schichten"), x("did in a hospital", "e zgjatura në spital", "im Krankenhaus bewirkten")],
          lead: x(
            "The largest study of its kind compared each doctor with themselves, month by month.",
            "Studimi më i madh i këtij lloji e krahasoi çdo mjek me veten, muaj pas muaji.",
            "Die größte Studie ihrer Art verglich jeden Arzt mit sich selbst, Monat für Monat."),
          blocks: [
            { type: "p", text: x(
              "Barger and colleagues (2006) collected 17,003 monthly reports from 2,737 first-year doctors in the United States between July 2002 and May 2003. Each intern served as their own control, so the comparison was between months with and without shifts of 24 hours or more. At least one fatigue-related significant medical error was reported in 3.8% of months without such shifts, 9.8% of months with one to four and 16% of months with five or more. Errors attributed to other causes rose far less. The limits are the authors' own: the errors were self-reported and not independently verified, and the question named fatigue, which may have inflated the association.",
              "Barger dhe kolegët (2006) mblodhën 17.003 raporte mujore nga 2.737 mjekë të vitit të parë në Shtetet e Bashkuara, mes korrikut 2002 dhe majit 2003. Çdo praktikant shërbeu si kontroll i vetvetes, kështu që krahasimi ishte mes muajve me dhe pa turne 24-orëshe ose më të gjata. Të paktën një gabim mjekësor i rëndësishëm i lidhur me lodhjen u raportua në 3,8% të muajve pa turne të tilla, në 9,8% të muajve me një deri në katër dhe në 16% të muajve me pesë ose më shumë. Gabimet që iu atribuuan shkaqeve të tjera u rritën shumë më pak. Kufijtë janë të vetë autorëve: gabimet u vetëraportuan dhe nuk u verifikuan në mënyrë të pavarur, dhe pyetja e përmendte lodhjen, gjë që mund ta ketë fryrë lidhjen.",
              "Barger und Kollegen (2006) sammelten 17.003 Monatsberichte von 2.737 Ärztinnen und Ärzten im ersten Berufsjahr in den USA, zwischen Juli 2002 und Mai 2003. Jede Person diente als eigene Kontrolle, verglichen wurden also Monate mit und ohne Schichten von 24 Stunden oder mehr. Mindestens ein ermüdungsbedingter bedeutender Behandlungsfehler wurde in 3,8 % der Monate ohne solche Schichten berichtet, in 9,8 % der Monate mit einer bis vier und in 16 % der Monate mit fünf oder mehr. Fehler aus anderen Ursachen stiegen weit weniger. Die Grenzen nennen die Autoren selbst: Die Fehler waren selbst berichtet und nicht unabhängig geprüft, und die Frage nannte Ermüdung, was den Zusammenhang verstärkt haben kann.") },
            { type: "hbars", max: 20, label: x("Months with at least one fatigue-related significant error, by extended shifts that month", "Muajt me të paktën një gabim të rëndësishëm nga lodhja, sipas turneve të zgjatura në muaj", "Monate mit mindestens einem ermüdungsbedingten bedeutenden Fehler, nach verlängerten Schichten im Monat"), items: [
              { k: x("No shift of 24 h or more", "Asnjë turn 24 orë ose më shumë", "Keine Schicht ab 24 h"), v: 3.8, n: x("3.8%", "3,8%", "3,8 %") },
              { k: x("One to four", "Një deri në katër", "Eine bis vier"), v: 9.8, n: x("9.8%", "9,8%", "9,8 %") },
              { k: x("Five or more", "Pesë ose më shumë", "Fünf oder mehr"), v: 16, n: x("16%", "16%", "16 %"), alert: true },
            ] },
            { type: "p", text: x(
              "Junior doctors are not night auditors or forklift drivers, and 24-hour shifts are rare outside medicine. The study is useful because its design isolates the schedule: the same people, in different months, reported very different error rates.",
              "Mjekët e rinj nuk janë auditorë nate ose drejtues pirunsjellësi, dhe turnet 24-orëshe janë të rralla jashtë mjekësisë. Studimi vlen sepse dizajni i tij e veçon planin e turneve: të njëjtët njerëz, në muaj të ndryshëm, raportuan norma shumë të ndryshme gabimesh.",
              "Junge Ärzte sind keine Night Auditors oder Staplerfahrer, und 24-Stunden-Schichten sind außerhalb der Medizin selten. Nützlich ist die Studie, weil ihr Design den Dienstplan isoliert: dieselben Menschen berichteten in verschiedenen Monaten sehr unterschiedliche Fehlerraten.") },
          ],
          note: x(
            "Barger et al. (2006), PLoS Medicine 3(12), full text: results and table 1; odds ratios 3.5 and 7.5 for one to four and five or more extended shifts.",
            "Barger et al. (2006), PLoS Medicine 3(12), teksti i plotë: rezultatet dhe tabela 1; raportet e gjasave 3,5 dhe 7,5 për një deri në katër dhe pesë ose më shumë turne të zgjatura.",
            "Barger et al. (2006), PLoS Medicine 3(12), Volltext: Ergebnisse und Tabelle 1; Odds Ratios 3,5 und 7,5 für eine bis vier und fünf oder mehr verlängerte Schichten."),
          source: ["fatigue-barger-2006"],
        },
        {
          id: "iii-evidence", layer: "concept",
          title: [x("When the schedule", "Kur ndryshoi", "Als der Dienstplan"), x("was changed", "plani i turneve", "geändert wurde")],
          lead: x(
            "A randomised comparison asked what happens when the long shifts are removed.",
            "Një krahasim i rastësishëm pyeti çfarë ndodh kur hiqen turnet e gjata.",
            "Ein randomisierter Vergleich fragte, was geschieht, wenn die langen Schichten wegfallen."),
          blocks: [
            { type: "p", text: x(
              "Two companion papers of 2004 reported one programme in intensive care. Under the traditional schedule, interns worked shifts of 24 hours or more every other shift; under the intervention schedule, continuous work was limited to 16 hours. Landrigan and colleagues found that interns made 35.9% more serious medical errors on the traditional schedule, 136.0 against 100.1 per 1,000 patient-days, with incidents rated by two physicians unaware of the schedule. Serious diagnostic errors were 5.6 times as frequent. Lockley and colleagues, studying 20 interns over two three-week rotations, found that the intervention cut work by 19.5 hours a week, added 5.8 hours of sleep and more than halved attentional failures on night duty.",
              "Dy artikuj shoqërues të 2004 raportuan një program në terapinë intensive. Me planin tradicional, praktikantët punonin turne 24-orëshe ose më të gjata çdo dy turne; me planin e ndërhyrjes, puna pa ndërprerje u kufizua në 16 orë. Landrigan dhe kolegët gjetën se praktikantët bënë 35,9% më shumë gabime mjekësore serioze me planin tradicional, 136,0 kundrejt 100,1 për 1.000 ditë-pacient, me incidentet të vlerësuara nga dy mjekë që nuk e dinin planin. Gabimet serioze të diagnozës ishin 5,6 herë më të shpeshta. Lockley dhe kolegët, që studiuan 20 praktikantë gjatë dy rotacioneve tri-javore, gjetën se ndërhyrja e uli punën me 19,5 orë në javë, shtoi 5,8 orë gjumë dhe i përgjysmoi e më shumë rëniet e vëmendjes gjatë kujdestarisë së natës.",
              "Zwei begleitende Arbeiten von 2004 berichteten über ein Programm auf Intensivstationen. Im traditionellen Plan arbeiteten Assistenzärzte jede zweite Schicht 24 Stunden oder länger, im Interventionsplan war durchgehende Arbeit auf 16 Stunden begrenzt. Landrigan und Kollegen fanden im traditionellen Plan 35,9 % mehr schwere Behandlungsfehler, 136,0 gegenüber 100,1 je 1.000 Patiententage, bewertet von zwei Ärzten, die den Plan nicht kannten. Schwere Diagnosefehler waren 5,6-mal so häufig. Lockley und Kollegen untersuchten 20 Assistenzärzte über zwei dreiwöchige Rotationen: Die Intervention senkte die Arbeit um 19,5 Stunden pro Woche, brachte 5,8 Stunden mehr Schlaf und halbierte die Aufmerksamkeitsaussetzer im Nachtdienst mehr als.") },
            { type: "stats", cols: 2, items: [
              { n: x("35.9%", "35,9%", "35,9 %"), t: x("more serious medical errors on the schedule with shifts of 24 hours or more", "më shumë gabime mjekësore serioze me planin me turne 24-orëshe ose më të gjata", "mehr schwere Behandlungsfehler im Plan mit Schichten ab 24 Stunden"), by: x("Landrigan et al., 2004, intensive care", "Landrigan et al., 2004, terapi intensive", "Landrigan et al., 2004, Intensivstation") },
              { n: x("+27%", "+27%", "+27 %"), t: x("estimated incident risk of 12-hour shifts against 8-hour shifts; 10-hour shifts +13%", "rrezik i vlerësuar incidenti i turneve 12-orëshe kundrejt atyre 8-orëshe; turnet 10-orëshe +13%", "geschätztes Vorfallrisiko von 12-Stunden- gegenüber 8-Stunden-Schichten; 10 Stunden +13 %"), by: x("Folkard et al., 2005, from four studies", "Folkard et al., 2005, nga katër studime", "Folkard et al., 2005, aus vier Studien") },
            ] },
            { type: "callout", reading: true, text: x(
              "Shortening the longest shifts changed outcomes that training alone had not.",
              "Shkurtimi i turneve më të gjata ndryshoi rezultate që trajnimi vetëm nuk i kishte ndryshuar.",
              "Das Kürzen der längsten Schichten veränderte Ergebnisse, die Schulung allein nicht verändert hatte.") },
          ],
          note: x(
            "Landrigan et al. (2004) and Lockley et al. (2004), New England Journal of Medicine 351(18), abstracts; Folkard et al. (2005), estimated from hour-by-hour trends, not a direct comparison of shift systems.",
            "Landrigan et al. (2004) dhe Lockley et al. (2004), New England Journal of Medicine 351(18), abstraktet; Folkard et al. (2005), vlerësim nga trendet orë pas ore, jo krahasim i drejtpërdrejtë i sistemeve të turneve.",
            "Landrigan et al. (2004) und Lockley et al. (2004), New England Journal of Medicine 351(18), Abstracts; Folkard et al. (2005), geschätzt aus stündlichen Verläufen, kein direkter Vergleich von Schichtsystemen."),
          source: ["fatigue-landrigan-2004", "fatigue-lockley-2004", "nightwork-folkard-2005"],
        },
        {
          id: "iii-protocol", layer: "protocol",
          title: [x("Treat an extension", "Trajtoje zgjatjen", "Eine Verlängerung"), x("as a decision", "si vendim", "als Entscheidung behandeln")],
          lead: x(
            "An extra hour should be approved with the same seriousness as any other risk.",
            "Një orë shtesë duhet miratuar me të njëjtën seriozitet si çdo rrezik tjetër.",
            "Eine zusätzliche Stunde sollte mit demselben Ernst genehmigt werden wie jedes andere Risiko."),
          blocks: [
            { type: "p", text: x(
              "Extensions will not disappear: peaks, absences and late arrivals are real. What can change is how the decision is made. A short rule, agreed in advance, takes the pressure off the supervisor in the moment and protects the people most willing to stay. It must respect working-time law, which in the EU and in Germany sets limits on daily hours and rest; where those limits are already close, the answer is not another hour.",
              "Zgjatjet nuk do të zhduken: pikat, mungesat dhe mbërritjet e vonuara janë reale. Ajo që mund të ndryshojë është mënyra si merret vendimi. Një rregull i shkurtër, i rënë dakord paraprakisht, ia heq presionin mbikëqyrësit në atë çast dhe mbron njerëzit më të gatshëm për të qëndruar. Duhet të respektojë ligjin për kohën e punës, që në BE dhe në Gjermani vendos kufij për orët ditore dhe për pushimin; kur këta kufij janë afër, përgjigjja nuk është edhe një orë.",
              "Verlängerungen werden nicht verschwinden: Spitzen, Ausfälle und Verspätungen sind real. Ändern kann sich, wie entschieden wird. Eine kurze, vorab vereinbarte Regel nimmt der Schichtleitung den Druck im Moment und schützt die Menschen, die am ehesten bleiben. Sie muss das Arbeitszeitrecht achten, das in der EU und in Deutschland Grenzen für tägliche Arbeitszeit und Ruhe setzt; liegen diese Grenzen schon nahe, ist die Antwort nicht noch eine Stunde.") },
            { type: "steps", items: [
              { h: x("Ask the wake time", "Pyet orën e zgjimit", "Aufwachzeit erfragen"), p: x("Hours awake at the end of the extension, not hours of the shift.", "Orët zgjuar në fund të zgjatjes, jo orët e turnit.", "Wachstunden am Ende der Verlängerung, nicht Schichtstunden.") },
              { h: x("Check the task", "Kontrollo detyrën", "Aufgabe prüfen"), p: x("Move tired staff away from driving, heights and critical checks.", "Largoji punonjësit e lodhur nga drejtimi, lartësitë dhe kontrollet kritike.", "Müde Beschäftigte von Fahren, Höhenarbeit und kritischen Prüfungen abziehen.") },
              { h: x("Limit repeats", "Kufizo përsëritjet", "Wiederholungen begrenzen"), p: x("One extension per shift; a second needs a named approver.", "Një zgjatje për turn; e dyta kërkon një miratues me emër.", "Eine Verlängerung pro Schicht; eine zweite braucht eine benannte Freigabe.") },
              { h: x("Plan the journey home", "Planifiko rrugën për në shtëpi", "Heimweg planen"), p: x("Ask how the person gets home after a long shift.", "Pyet si shkon personi në shtëpi pas një turni të gjatë.", "Fragen, wie die Person nach einer langen Schicht nach Hause kommt.") },
              { h: x("Record the reason", "Shëno arsyen", "Grund festhalten"), p: x("So that recurring gaps reach the staffing plan.", "Që boshllëqet e përsëritura të arrijnë te plani i stafit.", "Damit wiederkehrende Lücken in der Personalplanung ankommen.") },
            ] },
            { type: "callout", reading: true, text: x(
              "If extensions are needed every week, they are not an exception. They are the staffing plan.",
              "Nëse zgjatjet duhen çdo javë, nuk janë përjashtim. Janë plani i stafit.",
              "Wenn Verlängerungen jede Woche nötig sind, sind sie keine Ausnahme. Sie sind der Personalplan.") },
          ],
          note: x(
            "Editorial protocol informed by Barger et al. (2006), Landrigan et al. (2004) and the EU Working Time Directive (2003/88/EC); not legal advice.",
            "Protokoll i redaksisë, i mbështetur te Barger et al. (2006), Landrigan et al. (2004) dhe Direktiva e BE-së për kohën e punës (2003/88/KE); nuk është këshillë ligjore.",
            "Redaktionelles Protokoll, gestützt auf Barger et al. (2006), Landrigan et al. (2004) und die EU-Arbeitszeitrichtlinie (2003/88/EG); keine Rechtsberatung."),
          source: ["fatigue-barger-2006", "fatigue-landrigan-2004", "nightwork-wtd-2003"],
        },
      ],
    },
    {
      id: "ch-iv", type: "chapter", numeral: "IV",
      title: x("Feeling fine is not a measurement", "Të ndihesh mirë nuk është matje", "Sich fit fühlen ist keine Messung"),
      pages: [
        {
          id: "iv-scene", layer: "scene", more: "what-last-mile-taught-me",
          title: [x("“I'm fine", "\"Jam mirë", "„Ich kann"), x("to drive”", "për të ngarë\"", "fahren“")],
          lead: x(
            "The question sounds caring. The answer it invites is almost always yes.",
            "Pyetja tingëllon e kujdesshme. Përgjigjja që nxit është pothuajse gjithmonë po.",
            "Die Frage klingt fürsorglich. Die Antwort, die sie nahelegt, ist fast immer Ja."),
          blocks: [
            { type: "flag", text: x("Constructed dispatch scene, hypothetical, no driver or company identified", "Skenë e ndërtuar dispeçerie, hipotetike, pa shofer ose kompani të identifikuar", "Konstruierte Disposzene, hypothetisch, ohne Fahrer oder Unternehmen") },
            { type: "p", text: x(
              "At 06:15 a driver arrives for an early tour. A dispatcher notices that he looks pale and asks whether he is fit to drive. He says he is fine: the baby woke several times, he slept perhaps four hours, but he has driven tired before and coffee will do. The tour is long and the station has no spare driver. The dispatcher accepts the answer, partly from respect and partly because there is no alternative on the screen. Neither of them is acting irresponsibly by the standards of the morning. Both are relying on a self-assessment that research shows to be unreliable at exactly this point, and on a question that offers no safe way to say no.",
              "Në 06:15 një shofer mbërrin për një turë të hershme. Një dispeçer vëren se duket i zbehtë dhe e pyet nëse është në gjendje të ngasë. Ai thotë se është mirë: fëmija u zgjua disa herë, ndoshta fjeti katër orë, por ka ngarë i lodhur edhe më parë dhe kafeja do të mjaftojë. Tura është e gjatë dhe stacioni nuk ka shofer rezervë. Dispeçeri e pranon përgjigjen, pjesërisht nga respekti dhe pjesërisht sepse në ekran nuk ka alternativë. Asnjëri prej tyre nuk vepron papërgjegjshëm sipas standardeve të asaj mëngjesi. Të dy mbështeten te një vetëvlerësim që kërkimi e tregon të pabesueshëm pikërisht në këtë pikë, dhe te një pyetje që nuk jep asnjë mënyrë të sigurt për të thënë jo.",
              "Um 06:15 kommt ein Fahrer zu einer frühen Tour. Ein Disponent bemerkt, dass er blass aussieht, und fragt, ob er fahrtüchtig ist. Er sagt, alles sei gut: Das Baby sei mehrmals aufgewacht, er habe vielleicht vier Stunden geschlafen, aber er sei schon müde gefahren, und Kaffee reiche. Die Tour ist lang, die Station hat keinen Ersatzfahrer. Der Disponent akzeptiert die Antwort, teils aus Respekt, teils weil der Bildschirm keine Alternative zeigt. Keiner von beiden handelt nach den Maßstäben dieses Morgens verantwortungslos. Beide verlassen sich auf eine Selbsteinschätzung, die laut Forschung genau an diesem Punkt unzuverlässig ist, und auf eine Frage, die keinen sicheren Weg zum Nein bietet.") },
            { type: "p", text: x(
              "The scene is invented, although early tours, short-notice cover and remote dispatch are part of the author's confirmed last-mile background. Its lesson is not that drivers should be distrusted. It is that 'are you fit?' asks a tired person to judge their own impairment while their job, their pride and their colleagues all point towards yes. A better question asks for facts the person can report accurately, such as when they last slept and for how long, and comes with a real alternative: a shorter tour, a later start or another task.",
              "Skena është e shpikur, edhe pse turat e hershme, mbulimi në çast dhe dispeçeria në distancë janë pjesë e sfondit të konfirmuar të autorit në last-mile. Mësimi i saj nuk është që shoferëve nuk duhet t'u besohet. Është që \"a je në gjendje?\" i kërkon një njeriu të lodhur ta gjykojë vetë dëmtimin e vet, ndërsa puna, krenaria dhe kolegët i tregojnë të gjithë drejt po-së. Një pyetje më e mirë kërkon fakte që personi mund t'i raportojë saktë, si kur fjeti për herë të fundit dhe sa gjatë, dhe vjen me një alternativë të vërtetë: një turë më të shkurtër, një nisje më vonë ose një detyrë tjetër.",
              "Die Szene ist erfunden, auch wenn frühe Touren, kurzfristige Vertretung und Fern-Disposition zum bestätigten Last-Mile-Hintergrund des Autors gehören. Ihre Lehre ist nicht, Fahrern zu misstrauen. Sie lautet, dass „Bist du fit?“ einen müden Menschen bittet, die eigene Beeinträchtigung zu beurteilen, während Job, Stolz und Kollegen alle in Richtung Ja zeigen. Eine bessere Frage bittet um Fakten, die die Person genau angeben kann, etwa wann und wie lange sie zuletzt geschlafen hat, und kommt mit einer echten Alternative: einer kürzeren Tour, einem späteren Start oder einer anderen Aufgabe.") },
            { type: "callout", reading: true, text: x(
              "Ask about sleep, which people can report, not about fitness, which they cannot judge.",
              "Pyet për gjumin, që njerëzit mund ta raportojnë, jo për gjendjen, që nuk mund ta gjykojnë.",
              "Nach Schlaf fragen, den Menschen angeben können, nicht nach Fitness, die sie nicht beurteilen können.") },
          ],
          note: x(
            "Constructed illustration. On self-assessment of sleepiness, see Van Dongen et al. (2003). The essay named below is about what last-mile work taught the author.",
            "Ilustrim i ndërtuar. Për vetëvlerësimin e përgjumjes, shih Van Dongen et al. (2003). Eseja e përmendur më poshtë flet për atë që e mësoi autorin puna në last-mile.",
            "Konstruierte Illustration. Zur Selbsteinschätzung der Schläfrigkeit siehe Van Dongen et al. (2003). Der unten genannte Essay handelt davon, was die Last-Mile-Arbeit den Autor gelehrt hat."),
          source: ["fatigue-van-dongen-2003"],
        },
        {
          id: "iv-concept", layer: "concept",
          title: [x("What sleep loss", "Çfarë godet", "Was Schlafverlust"), x("hits first", "e para humbja e gjumit", "zuerst trifft")],
          lead: x(
            "Simple attention suffers most. Reasoning can look almost intact, which is why people feel fine.",
            "Vëmendja e thjeshtë vuan më shumë. Arsyetimi mund të duket pothuajse i paprekur, prandaj njerëzit ndihen mirë.",
            "Einfache Aufmerksamkeit leidet am meisten. Das Denken kann fast intakt wirken, deshalb fühlen sich Menschen fit."),
          blocks: [
            { type: "p", text: x(
              "Lim and Dinges (2010) combined 70 articles with 147 cognitive tests to compare the effect of short-term total sleep deprivation, under 48 hours, across six domains. The effects ranged from small and not statistically significant for reasoning accuracy to large for lapses in simple attention. Of the moderators they tested, only time awake predicted differences between studies, and only for accuracy. The pattern matters in operations. The tasks that fail first are the dull ones: watching a screen, checking a list, noticing a figure that does not belong. A tired person can still hold a reasonable conversation, solve a problem when prompted and explain a procedure, and may conclude from this that they are alert.",
              "Lim dhe Dinges (2010) bashkuan 70 artikuj me 147 prova njohëse për ta krahasuar efektin e mosgjumit të plotë afatshkurtër, nën 48 orë, në gjashtë fusha. Efektet shkonin nga të vogla dhe statistikisht jo të rëndësishme për saktësinë e arsyetimit, deri te të mëdha për rëniet e vëmendjes së thjeshtë. Nga faktorët ndërmjetës që provuan, vetëm orët zgjuar i parashikuan dallimet mes studimeve, dhe vetëm për saktësinë. Ky model ka rëndësi në operacione. Detyrat që dështojnë të parat janë ato të mërzitshmet: të ndjekësh një ekran, të kontrollosh një listë, të vësh re një shifër që nuk përket aty. Një njeri i lodhur mund të bëjë ende një bisedë të arsyeshme, ta zgjidhë një problem kur i kërkohet dhe ta shpjegojë një procedurë, dhe mund të nxjerrë prej kësaj përfundimin se është vigjilent.",
              "Lim und Dinges (2010) fassten 70 Artikel mit 147 kognitiven Tests zusammen, um die Wirkung kurzfristigen vollständigen Schlafentzugs unter 48 Stunden in sechs Bereichen zu vergleichen. Die Effekte reichten von klein und statistisch nicht signifikant bei der Genauigkeit des Schlussfolgerns bis groß bei Aussetzern der einfachen Aufmerksamkeit. Von den geprüften Moderatoren sagte nur die Wachzeit Unterschiede zwischen Studien voraus, und nur für die Genauigkeit. Das Muster zählt im Betrieb. Zuerst versagen die eintönigen Aufgaben: einen Bildschirm beobachten, eine Liste prüfen, eine Zahl bemerken, die nicht passt. Ein müder Mensch kann noch ein vernünftiges Gespräch führen, auf Nachfrage ein Problem lösen und ein Verfahren erklären und daraus schließen, er sei wach.") },
            { type: "p", text: x(
              "The laboratory tests are not workplace tasks, and the meta-analysis concerns total deprivation, not the partial loss most shift workers face. Combined with the unawareness reported by Van Dongen, it explains why asking people how they feel is weak evidence of how they will perform on a monotonous check at 04:00.",
              "Provat e laboratorit nuk janë detyra pune, dhe meta-analiza flet për mosgjumin e plotë, jo për humbjen e pjesshme që përjetojnë shumica e punonjësve me turne. E bashkuar me mosvetëdijen që raportoi Van Dongen, ajo shpjegon pse pyetja se si ndihen njerëzit është provë e dobët për mënyrën si do ta kryejnë një kontroll monoton në 04:00.",
              "Die Labortests sind keine Arbeitsaufgaben, und die Metaanalyse betrifft vollständigen Entzug, nicht den teilweisen Verlust, den die meisten Schichtarbeitenden erleben. Zusammen mit der von Van Dongen berichteten Unbewusstheit erklärt sie, warum die Frage nach dem Befinden ein schwacher Beleg dafür ist, wie jemand eine eintönige Prüfung um 04:00 erledigt.") },
            { type: "cards", cols: 3, items: [
              { h: x("Vigilance · most affected", "Vigjilenca · më e prekura", "Daueraufmerksamkeit · am stärksten"), p: x("Lapses on simple, monotonous tasks.", "Rënie në detyra të thjeshta e monotone.", "Aussetzer bei einfachen, eintönigen Aufgaben.") },
              { h: x("Working memory · affected", "Kujtesa e punës · e prekur", "Arbeitsgedächtnis · betroffen"), p: x("Holding several items while checking.", "Mbajtja e disa elementeve gjatë kontrollit.", "Mehrere Dinge beim Prüfen im Kopf halten.") },
              { h: x("Reasoning · least affected", "Arsyetimi · më pak i prekuri", "Schlussfolgern · am wenigsten"), p: x("Can mislead people into feeling fine.", "Mund t'i mashtrojë njerëzit se janë mirë.", "Kann Menschen glauben lassen, sie seien fit.") },
            ] },
          ],
          note: x(
            "Lim and Dinges (2010), Psychological Bulletin 136(3), 375–389, abstract; Van Dongen et al. (2003). The three cards simplify the domains of the meta-analysis.",
            "Lim dhe Dinges (2010), Psychological Bulletin 136(3), 375–389, abstrakti; Van Dongen et al. (2003). Tri kartat i thjeshtojnë fushat e meta-analizës.",
            "Lim und Dinges (2010), Psychological Bulletin 136(3), 375–389, Abstract; Van Dongen et al. (2003). Die drei Karten vereinfachen die Bereiche der Metaanalyse."),
          source: ["fatigue-lim-dinges-2010", "fatigue-van-dongen-2003"],
        },
        {
          id: "iv-evidence", layer: "concept",
          title: [x("Sleep in the", "Gjumi në", "Schlaf in den"), x("last 24 hours", "24 orët e fundit", "letzten 24 Stunden")],
          lead: x(
            "One simple fact about the previous day was strongly associated with crash risk.",
            "Një fakt i thjeshtë për ditën e mëparshme lidhej fort me rrezikun e aksidentit.",
            "Eine einfache Tatsache über den Vortag hing stark mit dem Unfallrisiko zusammen."),
          blocks: [
            { type: "p", text: x(
              "Tefft (2016) analysed 7,234 drivers involved in 4,571 crashes investigated in the United States between July 2005 and December 2007, comparing drivers judged to have caused the crash with the other drivers. Adjusted for age, location, time of day and recent changes in sleep schedule, drivers who had slept less than four hours in the past 24 had an estimated 11.5 times the crash rate of those who had slept seven hours or more; four to five hours, 4.3 times; five to six, 1.9; six to seven, 1.3. The estimate for under four hours is very imprecise, because only 80 drivers reported so little sleep. Crashes between midnight and 06:00 were not in the data, although other research finds the effects of sleep loss greatest in the early morning.",
              "Tefft (2016) analizoi 7.234 shoferë të përfshirë në 4.571 aksidente të hetuara në Shtetet e Bashkuara mes korrikut 2005 dhe dhjetorit 2007, duke krahasuar shoferët që u gjykuan si shkaktarë të aksidentit me shoferët e tjerë. Pas rregullimit për moshën, vendin, orën e ditës dhe ndryshimet e fundit në orarin e gjumit, shoferët që kishin fjetur më pak se katër orë në 24 orët e fundit kishin sipas vlerësimit 11,5 herë normën e aksidenteve të atyre që kishin fjetur shtatë orë ose më shumë; katër deri në pesë orë, 4,3 herë; pesë deri në gjashtë, 1,9; gjashtë deri në shtatë, 1,3. Vlerësimi për nën katër orë është shumë i pasaktë, sepse vetëm 80 shoferë raportuan aq pak gjumë. Aksidentet mes mesnatës dhe 06:00 nuk ishin në të dhëna, edhe pse kërkime të tjera i gjejnë efektet e humbjes së gjumit më të mëdha në orët e para të mëngjesit.",
              "Tefft (2016) analysierte 7.234 Fahrer aus 4.571 Unfällen, die in den USA zwischen Juli 2005 und Dezember 2007 untersucht wurden, und verglich Fahrer, die als Verursacher galten, mit den übrigen. Bereinigt um Alter, Ort, Tageszeit und jüngste Änderungen des Schlafrhythmus hatten Fahrer mit weniger als vier Stunden Schlaf in den letzten 24 Stunden geschätzt die 11,5-fache Unfallrate derer mit sieben Stunden oder mehr; vier bis fünf Stunden das 4,3-Fache, fünf bis sechs das 1,9-Fache, sechs bis sieben das 1,3-Fache. Die Schätzung für unter vier Stunden ist sehr unsicher, weil nur 80 Fahrer so wenig Schlaf angaben. Unfälle zwischen Mitternacht und 06:00 fehlten in den Daten, obwohl andere Forschung die Wirkung von Schlafverlust am frühen Morgen am größten findet.") },
            { type: "hbars", max: 12, label: x("Estimated crash rate by sleep in the past 24 hours, 7 hours or more = 1", "Norma e vlerësuar e aksidenteve sipas gjumit në 24 orët e fundit, 7 orë ose më shumë = 1", "Geschätzte Unfallrate nach Schlaf in den letzten 24 Stunden, 7 Stunden oder mehr = 1"), items: [
              { k: x("7 h or more", "7 orë ose më shumë", "7 h oder mehr"), v: 1, n: "1" },
              { k: x("6–7 h", "6–7 orë", "6–7 h"), v: 1.3, n: x("1.3×", "1,3×", "1,3×") },
              { k: x("5–6 h", "5–6 orë", "5–6 h"), v: 1.9, n: x("1.9×", "1,9×", "1,9×") },
              { k: x("4–5 h", "4–5 orë", "4–5 h"), v: 4.3, n: x("4.3×", "4,3×", "4,3×") },
              { k: x("Under 4 h", "Nën 4 orë", "Unter 4 h"), v: 11.5, n: x("11.5×", "11,5×", "11,5×"), alert: true },
            ] },
          ],
          note: x(
            "Tefft (2016), AAA Foundation for Traffic Safety, full text: adjusted estimates; under 4 hours, 95% confidence interval 2.9–45.7. Drivers on public roads, not workplace vehicles.",
            "Tefft (2016), AAA Foundation for Traffic Safety, teksti i plotë: vlerësime të rregulluara; nën 4 orë, intervali i besimit 95% 2,9–45,7. Shoferë në rrugë publike, jo automjete pune.",
            "Tefft (2016), AAA Foundation for Traffic Safety, Volltext: bereinigte Schätzungen; unter 4 Stunden 95-%-Konfidenzintervall 2,9–45,7. Fahrer im öffentlichen Verkehr, nicht Betriebsfahrzeuge."),
          source: ["fatigue-tefft-2016"],
        },
        {
          id: "iv-protocol", layer: "protocol",
          title: [x("Ask about sleep,", "Pyet për gjumin,", "Nach Schlaf fragen,"), x("not about courage", "jo për guximin", "nicht nach Mut")],
          lead: x(
            "A fatigue check works only if an honest answer has a safe consequence.",
            "Një kontroll lodhjeje funksionon vetëm nëse një përgjigje e sinqertë ka pasojë të sigurt.",
            "Eine Ermüdungsprüfung wirkt nur, wenn eine ehrliche Antwort eine sichere Folge hat."),
          blocks: [
            { type: "p", text: x(
              "Dawson and McCulloch (2005) proposed judging fatigue risk by the sleep a person has had in the previous 24 and 48 hours, and making individuals responsible for checking their own prior sleep and wake as one layer of defence. The idea fits operations because the questions are factual and quick. Their review is conceptual and suggested thresholds only provisionally; any local rule needs testing and agreement. The steps below describe the conversation, not a medical assessment.",
              "Dawson dhe McCulloch (2005) propozuan që rreziku i lodhjes të gjykohet nga gjumi që ka bërë personi në 24 dhe 48 orët e mëparshme, dhe që individët të jenë përgjegjës për ta kontrolluar gjumin dhe zgjimin e tyre si një shtresë mbrojtjeje. Ideja i përshtatet operacioneve sepse pyetjet janë faktike dhe të shpejta. Rishikimi i tyre është konceptual dhe i sugjeroi pragjet vetëm përkohësisht; çdo rregull vendor ka nevojë për provë dhe marrëveshje. Hapat më poshtë përshkruajnë bisedën, jo një vlerësim mjekësor.",
              "Dawson und McCulloch (2005) schlugen vor, das Ermüdungsrisiko am Schlaf der vorangegangenen 24 und 48 Stunden zu beurteilen und die Einzelnen als eine Verteidigungsebene für die Prüfung ihres eigenen Schlafs und Wachseins verantwortlich zu machen. Die Idee passt zum Betrieb, weil die Fragen sachlich und schnell sind. Ihre Übersicht ist konzeptionell und nannte Schwellen nur vorläufig; jede lokale Regel braucht Erprobung und Vereinbarung. Die Schritte unten beschreiben das Gespräch, keine medizinische Beurteilung.") },
            { type: "steps", items: [
              { h: x("Ask two facts", "Pyet dy fakte", "Zwei Fakten erfragen"), p: x("Sleep in the last 24 hours; hours awake at the end of the shift.", "Gjumi në 24 orët e fundit; orët zgjuar në fund të turnit.", "Schlaf in den letzten 24 Stunden; Wachstunden am Schichtende.") },
              { h: x("Offer real options", "Ofro mundësi të vërteta", "Echte Optionen anbieten"), p: x("Another task, a shorter tour, a later start, a break.", "Një detyrë tjetër, një turë më e shkurtër, nisje më vonë, një pushim.", "Andere Aufgabe, kürzere Tour, späterer Start, eine Pause.") },
              { h: x("Remove the penalty", "Hiq ndëshkimin", "Strafe abschaffen"), p: x("No loss of pay or reputation for an honest report.", "Pa humbje page ose reputacioni për një raport të sinqertë.", "Kein Lohn- oder Ansehensverlust für eine ehrliche Meldung.") },
              { h: x("Record without names", "Shëno pa emra", "Ohne Namen festhalten"), p: x("Count reports by shift pattern to see the system.", "Numëro raportet sipas modelit të turneve për ta parë sistemin.", "Meldungen nach Schichtmuster zählen, um das System zu sehen.") },
              { h: x("Refer health questions", "Drejto pyetjet shëndetësore", "Gesundheitsfragen weiterleiten"), p: x("Recurring sleep problems go to a doctor, not the dispatcher.", "Problemet e përsëritura të gjumit shkojnë te mjeku, jo te dispeçeri.", "Wiederkehrende Schlafprobleme gehören zum Arzt, nicht zur Disposition.") },
            ] },
            { type: "callout", reading: true, text: x(
              "A fatigue report that costs the reporter is a report you will never receive again.",
              "Një raport lodhjeje që i kushton raportuesit është një raport që nuk do ta marrësh më kurrë.",
              "Eine Ermüdungsmeldung, die den Meldenden etwas kostet, ist eine Meldung, die man nie wieder bekommt.") },
          ],
          note: x(
            "Dawson and McCulloch (2005), Sleep Medicine Reviews 9(5), 365–380, abstract: the prior sleep and wake model; Tefft (2016). The steps are editorial, not a medical or legal standard.",
            "Dawson dhe McCulloch (2005), Sleep Medicine Reviews 9(5), 365–380, abstrakti: modeli i gjumit dhe zgjimit të mëparshëm; Tefft (2016). Hapat janë të redaksisë, jo standard mjekësor ose ligjor.",
            "Dawson und McCulloch (2005), Sleep Medicine Reviews 9(5), 365–380, Abstract: das Modell des vorangegangenen Schlafs und Wachseins; Tefft (2016). Die Schritte sind redaktionell, kein medizinischer oder rechtlicher Standard."),
          source: ["fatigue-dawson-mcculloch-2005", "fatigue-tefft-2016"],
        },
      ],
    },
    {
      id: "ch-v", type: "chapter", numeral: "V",
      title: x("The roster is a safety control", "Plani i turneve është kontroll sigurie", "Der Dienstplan ist eine Sicherheitsmaßnahme"),
      pages: [
        {
          id: "v-scene", layer: "scene", more: "ten-minutes-before-the-shift",
          title: [x("The plan that", "Plani që", "Der Plan, der"), x("looked fair", "dukej i drejtë", "gerecht aussah")],
          lead: x(
            "Everyone gets the same number of nights. Nobody looked at the order in which they come.",
            "Të gjithë marrin të njëjtin numër netësh. Askush nuk e pa radhën në të cilën vijnë.",
            "Alle bekommen gleich viele Nächte. Niemand hat auf die Reihenfolge geschaut."),
          blocks: [
            { type: "flag", text: x("Hypothetical rostering scene, no employer or roster identified", "Skenë hipotetike planifikimi turnesh, pa punëdhënës ose plan të identifikuar", "Hypothetische Dienstplanszene, ohne Arbeitgeber oder Plan") },
            { type: "p", text: x(
              "A front-office manager builds the monthly plan with care for fairness. Each person receives a similar share of early, late and night shifts, and requests for days off are honoured where possible. To fit the requests, the plan often moves people backwards: a late shift ending at 23:00 followed by an early one at 06:30, or a night run that ends on Friday morning and an early shift on Sunday. Every gap meets the minimum rest. The team appreciates the fairness, and complaints about the plan are rare. What the manager does not see is the pattern inside the fairness. Quick returns and backward changes leave little time for real sleep, and the people with the most requests honoured are not always the ones who rest best.",
              "Një menaxher i front office-it e ndërton planin mujor me kujdes për drejtësinë. Çdo person merr një pjesë të ngjashme turnesh të hershme, të vona dhe nate, dhe kërkesat për ditë pushimi respektohen kur është e mundur. Për t'i përshtatur kërkesat, plani shpesh i zhvendos njerëzit prapa: një turn i vonë që mbaron në 23:00 i ndjekur nga një i hershëm në 06:30, ose një varg netësh që mbaron të premten në mëngjes dhe një turn i hershëm të dielën. Çdo boshllëk e plotëson pushimin minimal. Ekipi e vlerëson drejtësinë dhe ankesat për planin janë të rralla. Ajo që menaxheri nuk e sheh është modeli brenda drejtësisë. Kthimet e shpejta dhe ndryshimet prapa lënë pak kohë për gjumë të vërtetë, dhe ata me më shumë kërkesa të plotësuara nuk janë gjithmonë ata që pushojnë më mirë.",
              "Eine Front-Office-Leitung erstellt den Monatsplan mit Sorgfalt für Gerechtigkeit. Alle erhalten einen ähnlichen Anteil an Früh-, Spät- und Nachtschichten, und Wünsche für freie Tage werden möglichst erfüllt. Um die Wünsche unterzubringen, dreht der Plan oft rückwärts: eine Spätschicht bis 23:00, danach eine Frühschicht um 06:30, oder eine Nachtfolge, die Freitagmorgen endet, und eine Frühschicht am Sonntag. Jede Lücke erfüllt die Mindestruhe. Das Team schätzt die Gerechtigkeit, Beschwerden über den Plan sind selten. Was die Leitung nicht sieht, ist das Muster in der Gerechtigkeit. Kurze Wechsel und Rückwärtsrotation lassen wenig Zeit für echten Schlaf, und wer die meisten Wünsche erfüllt bekommt, erholt sich nicht immer am besten.") },
            { type: "p", text: x(
              "The scene is constructed; the author knows front-office rostering from hotel work, but this plan is invented. It shows a real tension. Fairness, preferences and minimum rest are legitimate goals, and a manager who ignores them loses trust. Yet a roster also distributes sleep opportunity, and that is a safety property, not only a matter of convenience. Planning guidance and research give a few clear principles, with evidence of different strength. The next pages separate what is well supported from what is only plausible.",
              "Skena është e ndërtuar; autori e njeh planifikimin e turneve në front office nga puna në hotel, por ky plan është i shpikur. Ajo tregon një tension të vërtetë. Drejtësia, preferencat dhe pushimi minimal janë qëllime të ligjshme, dhe një menaxher që i injoron e humbet besimin. Megjithatë, një plan turnesh shpërndan edhe mundësinë për gjumë, dhe kjo është cilësi sigurie, jo vetëm çështje komoditeti. Udhëzimet dhe kërkimi japin disa parime të qarta, me prova me forcë të ndryshme. Faqet në vijim e ndajnë atë që mbështetet mirë nga ajo që është vetëm e besueshme.",
              "Die Szene ist konstruiert; der Autor kennt die Front-Office-Planung aus der Hotelarbeit, dieser Plan ist aber erfunden. Sie zeigt eine echte Spannung. Gerechtigkeit, Wünsche und Mindestruhe sind berechtigte Ziele, und wer sie ignoriert, verliert Vertrauen. Ein Dienstplan verteilt aber auch Schlafgelegenheit, und das ist eine Sicherheitseigenschaft, nicht nur eine Frage der Bequemlichkeit. Leitlinien und Forschung geben einige klare Grundsätze mit unterschiedlich starken Belegen. Die nächsten Seiten trennen gut Belegtes von bloß Plausiblem.") },
            { type: "callout", reading: true, text: x(
              "A fair roster shares the shifts. A safe roster also protects the sleep between them.",
              "Një plan i drejtë i ndan turnet. Një plan i sigurt mbron edhe gjumin mes tyre.",
              "Ein gerechter Plan verteilt die Schichten. Ein sicherer Plan schützt auch den Schlaf dazwischen.") },
          ],
          note: x(
            "Constructed illustration. On rotation and rest, see HSE (2006). The essay named below is about the minutes before a shift begins.",
            "Ilustrim i ndërtuar. Për rotacionin dhe pushimin, shih HSE (2006). Eseja e përmendur më poshtë flet për minutat para se të nisë turni.",
            "Konstruierte Illustration. Zu Rotation und Ruhe siehe HSE (2006). Der unten genannte Essay handelt von den Minuten vor Schichtbeginn."),
          source: ["nightwork-hse-hsg256"],
        },
        {
          id: "v-concept", layer: "concept",
          title: [x("What the guidance", "Çfarë thonë", "Was die Leitlinien"), x("recommends", "udhëzimet", "empfehlen")],
          lead: x(
            "A national regulator's guidance turns the research into planning principles.",
            "Udhëzimet e një rregullatori kombëtar e kthejnë kërkimin në parime planifikimi.",
            "Die Leitlinien einer nationalen Behörde übersetzen die Forschung in Planungsgrundsätze."),
          blocks: [
            { type: "p", text: x(
              "The British Health and Safety Executive's guidance on shiftwork (HSG256, 2006) is one of the most practical summaries. It notes limited evidence that the body clock adapts more quickly to forward-rotating schedules, from mornings to afternoons to nights, and advises adopting them rather than backward rotation. It recommends rotating either quickly, every two to three days, or slowly, every three to four weeks, and avoiding weekly or fortnightly rotation. For long shifts, nights and early starts it suggests limiting runs to two or three consecutive shifts followed by two to three days off, allowing 11 hours between shifts and at least two full nights of sleep when switching between day and night work.",
              "Udhëzimi i Health and Safety Executive-it britanik për punën me turne (HSG256, 2006) është një nga përmbledhjet më praktike. Ai vëren prova të kufizuara se ora biologjike përshtatet më shpejt me rotacionin përpara, nga mëngjesi te pasditja te nata, dhe këshillon që të përdoret ky në vend të rotacionit prapa. Rekomandon rotacion ose të shpejtë, çdo dy deri në tri ditë, ose të ngadaltë, çdo tri deri në katër javë, dhe shmangien e rotacionit javor ose dyjavor. Për turnet e gjata, netët dhe fillimet herët sugjeron kufizimin e vargjeve në dy ose tri turne radhazi, të ndjekura nga dy deri në tri ditë pushim, 11 orë mes turneve dhe të paktën dy net gjumë të plotë kur kalohet nga puna e ditës te ajo e natës.",
              "Die Leitlinie der britischen Health and Safety Executive zur Schichtarbeit (HSG256, 2006) ist eine der praktischsten Zusammenfassungen. Sie verweist auf begrenzte Belege, dass sich die innere Uhr schneller an vorwärts rotierende Pläne anpasst, von früh über spät zu nachts, und rät zu diesen statt zur Rückwärtsrotation. Sie empfiehlt, entweder schnell, alle zwei bis drei Tage, oder langsam, alle drei bis vier Wochen, zu rotieren und wöchentliche oder zweiwöchentliche Rotation zu vermeiden. Für lange Schichten, Nächte und frühe Starts schlägt sie Folgen von zwei bis drei Schichten mit anschließend zwei bis drei freien Tagen vor, 11 Stunden zwischen Schichten und mindestens zwei volle Nächte Schlaf beim Wechsel zwischen Tag- und Nachtarbeit.") },
            { type: "rows", compact: true, items: [
              { h: x("Direction", "Drejtimi", "Richtung"), p: x("Forward: morning, afternoon, night.", "Përpara: mëngjes, pasdite, natë.", "Vorwärts: früh, spät, nachts.") },
              { h: x("Speed", "Shpejtësia", "Tempo"), p: x("Every 2–3 days or every 3–4 weeks; not weekly.", "Çdo 2–3 ditë ose çdo 3–4 javë; jo çdo javë.", "Alle 2–3 Tage oder alle 3–4 Wochen; nicht wöchentlich.") },
              { h: x("Runs", "Vargjet", "Folgen"), p: x("2–3 long, night or early shifts, then 2–3 days off.", "2–3 turne të gjata, nate ose herët, pastaj 2–3 ditë pushim.", "2–3 lange, Nacht- oder Frühschichten, dann 2–3 freie Tage.") },
              { h: x("Recovery", "Rikuperimi", "Erholung"), p: x("11 hours between shifts; 2 nights' sleep when switching.", "11 orë mes turneve; 2 net gjumë kur ndërrohet.", "11 Stunden zwischen Schichten; 2 Nächte Schlaf beim Wechsel.") },
            ] },
          ],
          note: x(
            "Health and Safety Executive (2006), Managing shiftwork, HSG256, full text. British guidance; in Germany the Arbeitszeitgesetz and agreements apply.",
            "Health and Safety Executive (2006), Managing shiftwork, HSG256, teksti i plotë. Udhëzim britanik; në Gjermani zbatohen Arbeitszeitgesetz dhe marrëveshjet.",
            "Health and Safety Executive (2006), Managing shiftwork, HSG256, Volltext. Britische Leitlinie; in Deutschland gelten das Arbeitszeitgesetz und Vereinbarungen."),
          source: ["nightwork-hse-hsg256"],
        },
        {
          id: "v-evidence", layer: "concept",
          title: [x("How strong", "Sa e fortë", "Wie stark"), x("the evidence is", "është prova", "die Belege sind")],
          lead: x(
            "Some roster principles rest on thin trials. That is a reason for local testing, not for ignoring them.",
            "Disa parime të planit mbështeten në prova të holla. Kjo është arsye për provë vendore, jo për t'i injoruar.",
            "Manche Planungsgrundsätze stehen auf dünnen Studien. Das ist ein Grund für lokale Erprobung, nicht fürs Ignorieren."),
          blocks: [
            { type: "p", text: x(
              "A Cochrane review (Hulsegge et al., 2023) examined interventions that adapt shift schedules, in 11 studies with 2,125 participants. For forward against backward rotation it found three controlled before-and-after studies, only one with enough data, covering 62 participants. Its conclusion is carefully worded: forward and faster rotation may reduce sleepiness during shifts and may make no difference to sleep quality, but the evidence is very uncertain. This does not mean rotation does not matter. It means the trials are few and small, and that a manager should treat a new roster as a test with a clear measure, such as reported sleep, fatigue reports or errors found, rather than as a proven fix.",
              "Një rishikim Cochrane (Hulsegge et al., 2023) shqyrtoi ndërhyrjet që e përshtatin planin e turneve, në 11 studime me 2.125 pjesëmarrës. Për rotacionin përpara kundrejt atij prapa gjeti tri studime të kontrolluara para-dhe-pas, vetëm një me të dhëna të mjaftueshme, me 62 pjesëmarrës. Përfundimi i tij është i formuluar me kujdes: rotacioni përpara dhe më i shpejtë mund ta ulë përgjumjen gjatë turnit dhe mund të mos ndryshojë asgjë në cilësinë e gjumit, por prova është shumë e pasigurt. Kjo nuk do të thotë se rotacioni nuk ka rëndësi. Do të thotë se provat janë pak e të vogla, dhe se një menaxher duhet ta trajtojë një plan të ri si provë me një masë të qartë, si gjumi i raportuar, raportet e lodhjes ose gabimet e gjetura, jo si zgjidhje të provuar.",
              "Ein Cochrane-Review (Hulsegge et al., 2023) untersuchte Interventionen zur Anpassung von Schichtplänen in 11 Studien mit 2.125 Teilnehmenden. Zum Vergleich Vorwärts- gegen Rückwärtsrotation fand er drei kontrollierte Vorher-nachher-Studien, nur eine mit ausreichenden Daten, mit 62 Teilnehmenden. Das Fazit ist vorsichtig formuliert: Vorwärts- und schnellere Rotation könnte die Schläfrigkeit in der Schicht senken und die Schlafqualität möglicherweise nicht verändern, doch die Evidenz ist sehr unsicher. Das heißt nicht, dass Rotation egal ist. Es heißt, dass die Studien wenige und klein sind und dass eine Führungskraft einen neuen Plan als Test mit klarer Messgröße behandeln sollte, etwa berichteter Schlaf, Ermüdungsmeldungen oder gefundene Fehler, nicht als erwiesene Lösung.") },
            { type: "p", text: x(
              "The legal frame is firmer. The EU Working Time Directive defines night time as a period of at least seven hours that includes midnight to 05:00, limits the normal hours of night workers to an average of eight in any 24, and gives them a free health assessment before assignment and at regular intervals.",
              "Korniza ligjore është më e fortë. Direktiva e BE-së për kohën e punës e përkufizon kohën e natës si një periudhë prej të paktën shtatë orësh që përfshin orët nga mesnata deri në 05:00, i kufizon orët normale të punonjësve të natës në një mesatare prej tetë në çdo 24 orë dhe u jep atyre një kontroll shëndetësor falas para caktimit dhe në intervale të rregullta.",
              "Der rechtliche Rahmen ist fester. Die EU-Arbeitszeitrichtlinie definiert Nachtzeit als Zeitraum von mindestens sieben Stunden, der Mitternacht bis 05:00 einschließt, begrenzt die normale Arbeitszeit von Nachtarbeitenden auf durchschnittlich acht Stunden je 24 Stunden und gibt ihnen vor der Zuweisung und danach regelmäßig eine kostenlose Gesundheitsuntersuchung.") },
            { type: "stat", n: "62", t: x(
              "participants in the only study with usable data on forward against backward rotation in the Cochrane review of 2023: evidence rated very uncertain.",
              "pjesëmarrës në të vetmin studim me të dhëna të përdorshme për rotacionin përpara kundrejt atij prapa në rishikimin Cochrane të 2023: prova e vlerësuar shumë e pasigurt.",
              "Teilnehmende in der einzigen Studie mit verwertbaren Daten zu Vorwärts- gegen Rückwärtsrotation im Cochrane-Review von 2023: Evidenz als sehr unsicher bewertet.") },
          ],
          note: x(
            "Hulsegge et al. (2023), Cochrane Database of Systematic Reviews, abstract; Directive 2003/88/EC, articles 2, 8 and 9.",
            "Hulsegge et al. (2023), Cochrane Database of Systematic Reviews, abstrakti; Direktiva 2003/88/KE, nenet 2, 8 dhe 9.",
            "Hulsegge et al. (2023), Cochrane Database of Systematic Reviews, Abstract; Richtlinie 2003/88/EG, Artikel 2, 8 und 9."),
          source: ["nightwork-cochrane-2023", "nightwork-wtd-2003"],
        },
        {
          id: "v-protocol", layer: "protocol",
          title: [x("Review the roster", "Rishikoje planin", "Den Dienstplan"), x("like a risk", "si rrezik", "wie ein Risiko prüfen")],
          lead: x(
            "Before the plan is published, read it once for sleep, not only for cover.",
            "Para se të publikohet plani, lexoje një herë për gjumin, jo vetëm për mbulimin.",
            "Bevor der Plan veröffentlicht wird, ihn einmal auf Schlaf lesen, nicht nur auf Besetzung."),
          blocks: [
            { type: "p", text: x(
              "A roster review adds ten minutes to planning and does not require new rules. The planner reads the draft with a short set of questions, marks the few patterns that concentrate fatigue and changes what can be changed without breaking fairness. Where a change touches working time or pay, involve employee representatives as the law and agreements require. Track one simple measure for the next month to see whether anything improved.",
              "Rishikimi i planit i shton dhjetë minuta planifikimit dhe nuk kërkon rregulla të reja. Planifikuesi e lexon draftin me një grup të shkurtër pyetjesh, shënon ato pak modele që e përqendrojnë lodhjen dhe ndryshon atë që mund të ndryshohet pa e prishur drejtësinë. Kur një ndryshim prek kohën e punës ose pagën, përfshi përfaqësuesit e punonjësve siç e kërkojnë ligji dhe marrëveshjet. Ndiq një masë të thjeshtë për muajin e ardhshëm për të parë nëse u përmirësua diçka.",
              "Eine Planprüfung kostet zehn Minuten und braucht keine neuen Regeln. Die Planung liest den Entwurf mit wenigen Fragen, markiert die Muster, die Ermüdung bündeln, und ändert, was sich ohne Verlust an Gerechtigkeit ändern lässt. Berührt eine Änderung Arbeitszeit oder Vergütung, die Arbeitnehmervertretung beteiligen, wie Gesetz und Vereinbarungen es verlangen. Im nächsten Monat eine einfache Messgröße verfolgen, um zu sehen, ob sich etwas verbessert hat.") },
            { type: "steps", items: [
              { h: x("Find quick returns", "Gjej kthimet e shpejta", "Kurze Wechsel finden"), p: x("Late followed by early; mark every gap near the minimum.", "I vonë i ndjekur nga i hershëm; shëno çdo boshllëk afër minimumit.", "Spät gefolgt von früh; jede Lücke nahe am Minimum markieren.") },
              { h: x("Check the direction", "Kontrollo drejtimin", "Richtung prüfen"), p: x("Prefer forward changes where preferences allow.", "Parapëlqe ndryshimet përpara kur e lejojnë preferencat.", "Vorwärtswechsel bevorzugen, wo Wünsche es erlauben.") },
              { h: x("Limit the runs", "Kufizo vargjet", "Folgen begrenzen"), p: x("Long runs of nights or early starts need a reason.", "Vargjet e gjata të netëve ose fillimeve herët kërkojnë arsye.", "Lange Folgen von Nächten oder Frühstarts brauchen einen Grund.") },
              { h: x("Protect the switch", "Mbro ndërrimin", "Wechsel schützen"), p: x("Leave real sleep time between day and night work.", "Lër kohë të vërtetë gjumi mes punës së ditës dhe asaj të natës.", "Zwischen Tag- und Nachtarbeit echte Schlafzeit lassen.") },
              { h: x("Measure one thing", "Mat një gjë", "Eine Sache messen"), p: x("Fatigue reports or errors found, before and after.", "Raportet e lodhjes ose gabimet e gjetura, para dhe pas.", "Ermüdungsmeldungen oder gefundene Fehler, vorher und nachher.") },
            ] },
            { type: "callout", reading: true, text: x(
              "If the evidence is uncertain, test the roster. Do not assume it is harmless.",
              "Nëse prova është e pasigurt, provoje planin. Mos supozo se është i padëmshëm.",
              "Ist die Evidenz unsicher, den Plan testen. Nicht annehmen, er sei harmlos.") },
          ],
          note: x(
            "Editorial protocol informed by HSE (2006) and Hulsegge et al. (2023); it does not replace the Arbeitszeitgesetz, the Directive or works agreements.",
            "Protokoll i redaksisë, i mbështetur te HSE (2006) dhe Hulsegge et al. (2023); nuk zëvendëson Arbeitszeitgesetz-in, Direktivën ose marrëveshjet në ndërmarrje.",
            "Redaktionelles Protokoll, gestützt auf HSE (2006) und Hulsegge et al. (2023); es ersetzt weder Arbeitszeitgesetz noch Richtlinie oder Betriebsvereinbarungen."),
          source: ["nightwork-hse-hsg256", "nightwork-cochrane-2023"],
        },
      ],
    },
    {
      id: "ch-vi", type: "chapter", numeral: "VI",
      title: x("Managing fatigue as a system", "Lodhja e menaxhuar si sistem", "Ermüdung als System steuern"),
      pages: [
        {
          id: "vi-scene", layer: "scene", more: "leading-people-without-losing-the-person",
          title: [x("The report nobody", "Raporti që askush", "Die Meldung, die"), x("wanted to write", "nuk donte ta shkruante", "niemand schreiben wollte")],
          lead: x(
            "The first honest fatigue report tests the manager more than the employee.",
            "Raporti i parë i sinqertë për lodhjen e provon më shumë menaxherin se punonjësin.",
            "Die erste ehrliche Ermüdungsmeldung prüft die Führungskraft mehr als den Beschäftigten."),
          blocks: [
            { type: "flag", text: x("Composite scene, hypothetical, not a transcript", "Skenë e përbërë, hipotetike, jo transkript", "Zusammengesetzte Szene, hypothetisch, kein Protokoll") },
            { type: "p", text: x(
              "After a month of covering absences, a night receptionist writes a short message to the manager: she is sleeping badly between shifts, made two small mistakes last week and does not want to make a bigger one. She asks whether the next run of nights could be shorter. Writing it was harder than any guest complaint. She worries that it will be read as weakness or as unwillingness, and that the extra nights will simply go to a colleague who never says no. The manager now holds a piece of information that no report would otherwise show. What happens next will decide whether anyone on the team ever sends such a message again.",
              "Pas një muaji duke mbuluar mungesat, një recepsioniste nate i shkruan menaxherit një mesazh të shkurtër: fle keq mes turneve, bëri dy gabime të vogla javën e kaluar dhe nuk do të bëjë një më të madh. Pyet nëse vargu i ardhshëm i netëve mund të jetë më i shkurtër. Ta shkruante ishte më e vështirë se çdo ankesë mysafiri. Ka frikë se do të lexohet si dobësi ose si mungesë gatishmërie, dhe se netët shtesë thjesht do t'i shkojnë një kolegu që nuk thotë kurrë jo. Menaxheri tani mban një informacion që asnjë raport nuk do ta tregonte ndryshe. Ajo që ndodh më pas do të vendosë nëse dikush në ekip do ta dërgojë ndonjëherë sërish një mesazh të tillë.",
              "Nach einem Monat voller Vertretungen schreibt eine Nachtrezeptionistin ihrer Leitung eine kurze Nachricht: Sie schlafe schlecht zwischen den Schichten, habe letzte Woche zwei kleine Fehler gemacht und wolle keinen größeren machen. Sie fragt, ob die nächste Nachtfolge kürzer sein könne. Das zu schreiben war schwerer als jede Gästebeschwerde. Sie fürchtet, es werde als Schwäche oder Unwilligkeit gelesen und die zusätzlichen Nächte gingen einfach an eine Kollegin, die nie Nein sagt. Die Leitung hält nun eine Information, die kein Bericht sonst zeigen würde. Was als Nächstes geschieht, entscheidet, ob im Team je wieder jemand eine solche Nachricht schickt.") },
            { type: "p", text: x(
              "The scene is constructed and attributes nothing to any hotel. It places fatigue where management can act. The receptionist has done her part: she noticed, reported and proposed a change. A manager can thank her, adjust the run and look at why the absences fell on so few people, or can cover the gap quietly and leave the pattern as it was. The research on fatigue management describes the first response as one layer in a system of defences. Without the other layers, it is only kindness, and kindness does not survive the next staffing crisis.",
              "Skena është e ndërtuar dhe nuk i atribuon asgjë ndonjë hoteli. Ajo e vendos lodhjen aty ku drejtimi mund të veprojë. Recepsionistja e ka bërë pjesën e saj: vuri re, raportoi dhe propozoi një ndryshim. Një menaxher mund ta falënderojë, ta rregullojë vargun dhe të shohë pse mungesat ranë mbi kaq pak njerëz, ose mund ta mbulojë boshllëkun në heshtje dhe ta lërë modelin siç ishte. Kërkimi për menaxhimin e lodhjes e përshkruan përgjigjen e parë si një shtresë në një sistem mbrojtjesh. Pa shtresat e tjera, është vetëm mirësjellje, dhe mirësjellja nuk i mbijeton krizës së ardhshme të stafit.",
              "Die Szene ist konstruiert und schreibt keinem Hotel etwas zu. Sie verortet Ermüdung dort, wo Führung handeln kann. Die Rezeptionistin hat ihren Teil getan: bemerkt, gemeldet, eine Änderung vorgeschlagen. Eine Leitung kann danken, die Folge anpassen und prüfen, warum die Ausfälle auf so wenige Menschen fielen, oder die Lücke still schließen und das Muster lassen, wie es war. Die Forschung zum Ermüdungsmanagement beschreibt die erste Reaktion als eine Ebene in einem System von Abwehrschichten. Ohne die anderen Ebenen ist sie nur Freundlichkeit, und Freundlichkeit überlebt die nächste Personalkrise nicht.") },
            { type: "callout", reading: true, text: x(
              "The value of a fatigue report is decided by the answer to the first one.",
              "Vlera e një raporti lodhjeje vendoset nga përgjigjja ndaj të parit.",
              "Der Wert einer Ermüdungsmeldung entscheidet sich an der Antwort auf die erste.") },
          ],
          note: x(
            "Constructed illustration. On fatigue reporting within a management system, see Gander et al. (2011). The essay named below is about leading people without losing the person.",
            "Ilustrim i ndërtuar. Për raportimin e lodhjes brenda një sistemi menaxhimi, shih Gander et al. (2011). Eseja e përmendur më poshtë flet për drejtimin e njerëzve pa e humbur njeriun.",
            "Konstruierte Illustration. Zur Ermüdungsmeldung in einem Managementsystem siehe Gander et al. (2011). Der unten genannte Essay handelt davon, Menschen zu führen, ohne den Menschen zu verlieren."),
          source: ["fatigue-gander-2011"],
        },
        {
          id: "vi-concept", layer: "concept",
          title: [x("Layers of", "Shtresat e", "Schichten der"), x("defence", "mbrojtjes", "Abwehr")],
          lead: x(
            "Hours-of-work rules are one layer. A fatigue risk management system adds the others.",
            "Rregullat e orëve të punës janë një shtresë. Një sistem menaxhimi i rrezikut nga lodhja shton të tjerat.",
            "Arbeitszeitregeln sind eine Ebene. Ein Ermüdungsrisikomanagement fügt die anderen hinzu."),
          blocks: [
            { type: "p", text: x(
              "Dawson and McCulloch (2005) argued that prescriptive hours-of-service rules are, on their own, a weak control: poorly defensible scientifically and inflexible in operation. They proposed managing fatigue like other hazards, with several layers of defence along an error trajectory in which a fatigue-related incident is only the last layer of many. The first layer is the sleep opportunity a roster provides; the second is the sleep people actually obtain, checked by the individuals themselves. Gander and colleagues (2011) traced how transport regulators moved from single-rule limits towards fatigue risk management systems. Such systems shift responsibility towards companies and individuals, require changes in traditional roles and can be weakened by precarious employment and shortages of skilled labour.",
              "Dawson dhe McCulloch (2005) argumentuan se rregullat normative të orëve të shërbimit janë, vetëm, një kontroll i dobët: pak të mbrojtshme shkencërisht dhe jo fleksibël në punë. Ata propozuan që lodhja të menaxhohet si rreziqet e tjera, me disa shtresa mbrojtjeje përgjatë një trajektoreje gabimi, ku një incident i lidhur me lodhjen është vetëm shtresa e fundit nga shumë. Shtresa e parë është mundësia për gjumë që jep plani i turneve; e dyta është gjumi që njerëzit bëjnë vërtet, i kontrolluar nga vetë individët. Gander dhe kolegët (2011) ndoqën si kaluan rregullatorët e transportit nga kufijtë me një rregull te sistemet e menaxhimit të rrezikut nga lodhja. Këto sisteme e zhvendosin përgjegjësinë drejt kompanive dhe individëve, kërkojnë ndryshime në rolet tradicionale dhe mund të dobësohen nga punësimi i pasigurt dhe mungesa e fuqisë punëtore të kualifikuar.",
              "Dawson und McCulloch (2005) argumentierten, dass vorschreibende Arbeitszeitregeln für sich allein eine schwache Maßnahme seien: wissenschaftlich schlecht begründbar und betrieblich unflexibel. Sie schlugen vor, Ermüdung wie andere Gefährdungen zu steuern, mit mehreren Abwehrschichten entlang einer Fehlerkette, in der ein ermüdungsbedingter Vorfall nur die letzte von vielen ist. Die erste Ebene ist die Schlafgelegenheit, die der Plan bietet; die zweite der Schlaf, den Menschen tatsächlich bekommen, von ihnen selbst geprüft. Gander und Kollegen (2011) zeichneten nach, wie Verkehrsbehörden von Einzelregeln zu Ermüdungsrisikomanagementsystemen übergingen. Solche Systeme verlagern Verantwortung auf Unternehmen und Einzelne, verlangen veränderte Rollen und können durch prekäre Beschäftigung und Fachkräftemangel geschwächt werden.") },
            { type: "chain", items: [
              { h: x("Opportunity", "Mundësia", "Gelegenheit"), p: x("Roster allows sleep.", "Plani lejon gjumë.", "Plan erlaubt Schlaf.") },
              { h: x("Sleep", "Gjumi", "Schlaf"), p: x("Person reports it.", "Personi e raporton.", "Person meldet ihn.") },
              { h: x("Signs", "Shenjat", "Anzeichen"), p: x("Team notices.", "Ekipi i vë re.", "Team bemerkt sie.") },
              { h: x("Errors", "Gabimet", "Fehler"), p: x("Caught and learned.", "Kapen dhe mësohen.", "Erkannt, gelernt.") },
              { h: x("Incident", "Incidenti", "Vorfall"), p: x("Investigated fully.", "Hetohet plotësisht.", "Ganz untersucht.") },
            ] },
            { type: "callout", reading: true, text: x(
              "The authors stress that the principles are well supported, while experience of implementation is still limited.",
              "Autorët theksojnë se parimet mbështeten mirë, ndërsa përvoja e zbatimit është ende e kufizuar.",
              "Die Autoren betonen, dass die Grundsätze gut belegt sind, die Erfahrung mit der Umsetzung aber noch begrenzt ist.") },
          ],
          note: x(
            "Dawson and McCulloch (2005), Sleep Medicine Reviews 9(5), abstract; Gander et al. (2011), Accident Analysis and Prevention 43(2), 573–590, abstract. The five links simplify the error trajectory; only the first two are described in the 2005 review.",
            "Dawson dhe McCulloch (2005), Sleep Medicine Reviews 9(5), abstrakti; Gander et al. (2011), Accident Analysis and Prevention 43(2), 573–590, abstrakti. Pesë hallkat e thjeshtojnë trajektoren e gabimit; vetëm dy të parat përshkruhen në rishikimin e 2005.",
            "Dawson und McCulloch (2005), Sleep Medicine Reviews 9(5), Abstract; Gander et al. (2011), Accident Analysis and Prevention 43(2), 573–590, Abstract. Die fünf Glieder vereinfachen die Fehlerkette; nur die ersten beiden beschreibt die Übersicht von 2005."),
          source: ["fatigue-dawson-mcculloch-2005", "fatigue-gander-2011"],
        },
        {
          id: "vi-protocol", layer: "protocol",
          title: [x("A 30-day", "Një rishikim", "Eine 30-Tage-"), x("fatigue review", "30-ditor i lodhjes", "Ermüdungsprüfung")],
          lead: x(
            "Start small: one team, one month, a few measures and a decision at the end.",
            "Nis me pak: një ekip, një muaj, disa masa dhe një vendim në fund.",
            "Klein anfangen: ein Team, ein Monat, wenige Messgrößen und am Ende eine Entscheidung."),
          blocks: [
            { type: "p", text: x(
              "A full fatigue risk management system belongs to regulated industries with specialist support. Most hotels, warehouses and stations can still build its core in a month. The review below borrows the layers of defence and keeps every step within ordinary management authority. It collects no medical data and names no individual in its results; its output is a decision about the roster and the placement of critical work, owned by a named manager and checked again after a second month.",
              "Një sistem i plotë menaxhimi i rrezikut nga lodhja u përket industrive të rregulluara me mbështetje specialistësh. Shumica e hoteleve, magazinave dhe stacioneve mund ta ndërtojnë prapë thelbin e tij brenda një muaji. Rishikimi më poshtë i huazon shtresat e mbrojtjes dhe e mban çdo hap brenda autoritetit të zakonshëm të drejtimit. Nuk mbledh të dhëna mjekësore dhe nuk emërton asnjë individ në rezultate; prodhimi i tij është një vendim për planin e turneve dhe për vendin e punës kritike, me pronar një menaxher me emër, i kontrolluar sërish pas muajit të dytë.",
              "Ein vollständiges Ermüdungsrisikomanagementsystem gehört in regulierte Branchen mit fachlicher Unterstützung. Die meisten Hotels, Lager und Stationen können seinen Kern dennoch in einem Monat aufbauen. Die Prüfung unten übernimmt die Abwehrschichten und hält jeden Schritt innerhalb gewöhnlicher Führungsbefugnis. Sie erhebt keine medizinischen Daten und nennt in ihren Ergebnissen keine Einzelpersonen; ihr Ergebnis ist eine Entscheidung über Dienstplan und Platzierung kritischer Arbeit, verantwortet von einer benannten Führungskraft und nach einem zweiten Monat erneut geprüft.") },
            { type: "steps", items: [
              { h: x("Week 1 · map", "Java 1 · harto", "Woche 1 · abbilden"), p: x("Runs of nights, quick returns, extensions, critical tasks by hour.", "Vargjet e netëve, kthimet e shpejta, zgjatjet, detyrat kritike sipas orës.", "Nachtfolgen, kurze Wechsel, Verlängerungen, kritische Aufgaben nach Uhrzeit.") },
              { h: x("Week 2 · listen", "Java 2 · dëgjo", "Woche 2 · zuhören"), p: x("Open a safe fatigue report route; explain what happens to reports.", "Hap një rrugë të sigurt raportimi; shpjego çfarë ndodh me raportet.", "Sicheren Meldeweg öffnen; erklären, was mit Meldungen geschieht.") },
              { h: x("Week 3 · change", "Java 3 · ndrysho", "Woche 3 · ändern"), p: x("One roster change and one task moved, agreed with the team.", "Një ndryshim plani dhe një detyrë e zhvendosur, të rëna dakord me ekipin.", "Eine Planänderung und eine verlegte Aufgabe, mit dem Team vereinbart.") },
              { h: x("Week 4 · decide", "Java 4 · vendos", "Woche 4 · entscheiden"), p: x("Keep, adjust or stop; name the owner and the next check.", "Mbaje, rregulloje ose ndale; emërto pronarin dhe kontrollin e radhës.", "Beibehalten, anpassen oder beenden; Verantwortung und nächste Prüfung benennen.") },
            ] },
            { type: "p", text: x(
              "Report the result to the team, including what did not change and why. A review that ends in silence teaches people that reporting fatigue was pointless.",
              "Raportoja rezultatin ekipit, përfshirë atë që nuk ndryshoi dhe pse. Një rishikim që mbaron në heshtje i mëson njerëzit se raportimi i lodhjes nuk vlente.",
              "Das Ergebnis dem Team berichten, auch was sich nicht geändert hat und warum. Eine Prüfung, die im Schweigen endet, lehrt, dass Ermüdungsmeldungen sinnlos waren.") },
            { type: "callout", reading: true, text: x(
              "Fatigue is managed when it changes a decision, not when it appears in a training slide.",
              "Lodhja menaxhohet kur ndryshon një vendim, jo kur del në një slajd trajnimi.",
              "Ermüdung ist gesteuert, wenn sie eine Entscheidung ändert, nicht wenn sie auf einer Schulungsfolie steht.") },
          ],
          note: x(
            "Editorial protocol informed by Dawson and McCulloch (2005), Gander et al. (2011) and HSE (2006); not a certified fatigue risk management system.",
            "Protokoll i redaksisë, i mbështetur te Dawson dhe McCulloch (2005), Gander et al. (2011) dhe HSE (2006); nuk është sistem i certifikuar menaxhimi i rrezikut nga lodhja.",
            "Redaktionelles Protokoll, gestützt auf Dawson und McCulloch (2005), Gander et al. (2011) und HSE (2006); kein zertifiziertes Ermüdungsrisikomanagementsystem."),
          source: ["fatigue-dawson-mcculloch-2005", "fatigue-gander-2011", "nightwork-hse-hsg256"],
        },
      ],
    },
    {
      id: "tool", tool: "/tools/shift-capacity/",
      kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: [x("One card.", "Një kartë.", "Eine Karte."), x("One night.", "Një natë.", "Eine Nacht.")],
      lead: x(
        "The Night Readiness Card: a planning aid for one shift or one run of nights. Not a medical test, a fitness-for-duty certificate or a substitute for working-time law; it records no health data and names no individual in any summary.",
        "Karta e gatishmërisë për natën: një ndihmë planifikimi për një turn ose një varg netësh. Nuk është test mjekësor, certifikatë aftësie për punë ose zëvendësim i ligjit për kohën e punës; nuk regjistron të dhëna shëndetësore dhe nuk emërton asnjë individ në asnjë përmbledhje.",
        "Die Nacht-Bereitschaftskarte: eine Planungshilfe für eine Schicht oder eine Nachtfolge. Kein medizinischer Test, kein Tauglichkeitsnachweis und kein Ersatz für das Arbeitszeitrecht; sie erfasst keine Gesundheitsdaten und nennt in keiner Zusammenfassung Einzelpersonen."),
      blocks: [
        { type: "form", items: [
          { h: x("Window", "Dritarja", "Zeitfenster"), hint: x("which hours, and which critical tasks fall between about 02:00 and 06:00?", "cilat orë, dhe cilat detyra kritike bien mes rreth 02:00 dhe 06:00?", "welche Stunden, und welche kritischen Aufgaben fallen etwa zwischen 02:00 und 06:00?") },
          { h: x("Sequence", "Vargu", "Folge"), hint: x("which night of the run is this, and when was the last full rest?", "cila natë e vargut është kjo, dhe kur ishte pushimi i fundit i plotë?", "die wievielte Nacht der Folge ist es, und wann war die letzte volle Ruhe?") },
          { h: x("Sleep opportunity", "Mundësia për gjumë", "Schlafgelegenheit"), hint: x("did the roster leave real time to sleep before this shift?", "a la plani kohë të vërtetë për gjumë para këtij turni?", "ließ der Plan vor dieser Schicht echte Zeit zum Schlafen?") },
          { h: x("Extensions", "Zgjatjet", "Verlängerungen"), hint: x("is any extension planned or likely, and who approves it?", "a është planifikuar ose e mundshme ndonjë zgjatje, dhe kush e miraton?", "ist eine Verlängerung geplant oder wahrscheinlich, und wer gibt sie frei?") },
          { h: x("Report route", "Rruga e raportimit", "Meldeweg"), hint: x("how can someone say they are too tired, and what will happen then?", "si mund të thotë dikush se është shumë i lodhur, dhe çfarë ndodh atëherë?", "wie kann jemand sagen, dass er zu müde ist, und was geschieht dann?") },
          { h: x("Countermeasure", "Kundërmasa", "Gegenmaßnahme"), hint: x("second check, task moved, break, shorter tour or another person?", "kontroll i dytë, detyrë e zhvendosur, pushim, turë më e shkurtër apo person tjetër?", "zweite Prüfung, verlegte Aufgabe, Pause, kürzere Tour oder andere Person?") },
          { h: x("Review", "Rishikimi", "Überprüfung"), hint: x("who looks at this card after the run, and what will they change?", "kush e shikon këtë kartë pas vargut, dhe çfarë do të ndryshojë?", "wer sieht sich die Karte nach der Folge an, und was wird geändert?") },
        ] },
      ],
      note: x(
        "Decision gate: if a person reports being unfit, or law, safety or health is uncertain, follow the authorised process and do not negotiate fitness on the spot. The card is an editorial proposal; the Shift Capacity tool on this site can hold the cover plan that the review changes.",
        "Pika e vendimit: nëse një person raporton se nuk është në gjendje, ose nëse ligji, siguria ose shëndeti janë të pasigurta, ndiq procesin e autorizuar dhe mos e negocio gjendjen në vend. Karta është propozim i redaksisë; mjeti Shift Capacity në këtë faqe mund ta mbajë planin e mbulimit që ndryshon rishikimi.",
        "Entscheidungspunkt: Meldet jemand, nicht einsatzfähig zu sein, oder sind Recht, Sicherheit oder Gesundheit unklar, den freigegebenen Prozess befolgen und die Einsatzfähigkeit nicht vor Ort verhandeln. Die Karte ist ein redaktioneller Vorschlag; das Werkzeug Shift Capacity auf dieser Seite kann den Besetzungsplan halten, den die Prüfung ändert."),
      source: ["fatigue-dawson-mcculloch-2005", "nightwork-hse-hsg256"],
    },
    {
      id: "closing",
      kicker: x("Closing essay", "Eseja e mbylljes", "Schlussessay"),
      title: [x("Tiredness belongs", "Lodhja i përket", "Müdigkeit gehört"), x("to the schedule", "planit të turneve", "zum Dienstplan")],
      lead: x(
        "The tired person is the last place fatigue shows, not the first place it starts.",
        "Njeriu i lodhur është vendi i fundit ku shfaqet lodhja, jo i pari ku nis.",
        "Der müde Mensch ist der letzte Ort, an dem Ermüdung sichtbar wird, nicht der erste, an dem sie beginnt."),
      blocks: [
        { type: "p", text: x(
          "The first thirteen volumes of this treatise followed the work itself: how it is seen, measured, handed over, protected from silence and interruption, and coordinated across company lines. The fourteenth turns to the condition of the people who do it, at the hours when operations are thinnest. The evidence does not ask managers to become sleep doctors. It asks them to stop treating fatigue as a private matter of willpower. Hours awake, the time of night, the run of shifts, the extension approved at 18:00 and the roster that looked fair all shape the alertness a person brings to a check at 04:00. People cannot be relied on to notice their own decline, and they will rarely report it if the report costs them. None of this excuses errors. It relocates the most useful questions to where decisions are made: the planning sheet, the placement of critical tasks, the rule for extensions and the answer to the first honest report. A tired operation can look normal for a long time, because competent people keep it running. The aim of fatigue management is not to make them heroic. It is to make the night safe enough that heroism is not required.",
          "Trembëdhjetë vëllimet e para të këtij traktati ndoqën vetë punën: si shihet, si matet, si dorëzohet, si mbrohet nga heshtja dhe ndërprerjet dhe si koordinohet përtej kufijve të kompanisë. I katërmbëdhjeti kthehet te gjendja e njerëzve që e bëjnë, në orët kur operacionet janë më të holla. Prova nuk u kërkon drejtuesve të bëhen mjekë gjumi. U kërkon të mos e trajtojnë më lodhjen si çështje private vullneti. Orët zgjuar, ora e natës, vargu i turneve, zgjatja e miratuar në 18:00 dhe plani që dukej i drejtë e formësojnë të gjitha vigjilencën që një njeri sjell te një kontroll në 04:00. Nuk mund të mbështetemi te njerëzit që ta vënë re vetë rënien e tyre, dhe ata rrallë do ta raportojnë nëse raporti u kushton. Asgjë nga këto nuk i justifikon gabimet. I zhvendos pyetjet më të dobishme aty ku merren vendimet: te fleta e planifikimit, te vendi i detyrave kritike, te rregulli për zgjatjet dhe te përgjigjja ndaj raportit të parë të sinqertë. Një operacion i lodhur mund të duket normal për një kohë të gjatë, sepse njerëzit e aftë e mbajnë në këmbë. Qëllimi i menaxhimit të lodhjes nuk është t'i bëjë ata heronj. Është ta bëjë natën mjaft të sigurt sa heroizmi të mos nevojitet.",
          "Die ersten dreizehn Bände dieses Traktats folgten der Arbeit selbst: wie sie gesehen, gemessen und übergeben wird, wie sie vor Schweigen und Unterbrechung geschützt und über Firmengrenzen koordiniert wird. Der vierzehnte wendet sich dem Zustand der Menschen zu, die sie tun, in den Stunden, in denen der Betrieb am dünnsten besetzt ist. Die Belege verlangen nicht, dass Führungskräfte Schlafmediziner werden. Sie verlangen, Ermüdung nicht länger als private Frage der Willenskraft zu behandeln. Wachstunden, Nachtzeit, Schichtfolge, die um 18:00 genehmigte Verlängerung und der gerecht wirkende Plan prägen alle die Wachheit, die jemand um 04:00 in eine Prüfung mitbringt. Auf das Bemerken des eigenen Nachlassens kann man sich nicht verlassen, und gemeldet wird es selten, wenn die Meldung etwas kostet. Nichts davon entschuldigt Fehler. Es verlegt die nützlichsten Fragen dorthin, wo entschieden wird: auf den Planungsbogen, zur Platzierung kritischer Aufgaben, zur Regel für Verlängerungen und zur Antwort auf die erste ehrliche Meldung. Ein müder Betrieb kann lange normal aussehen, weil fähige Menschen ihn am Laufen halten. Ziel des Ermüdungsmanagements ist nicht, sie zu Helden zu machen, sondern die Nacht so sicher zu machen, dass Heldentum nicht nötig ist.") },
        { type: "callout", reading: true, text: x(
          "You cannot order people to be alert at 04:00. You can design the night so that they have a chance to be.",
          "Nuk mund t'u urdhërosh njerëzve të jenë vigjilentë në 04:00. Mund ta projektosh natën që të kenë mundësi të jenë.",
          "Man kann Menschen nicht befehlen, um 04:00 wach zu sein. Man kann die Nacht so gestalten, dass sie eine Chance dazu haben.") },
      ],
      note: x(
        "Editorial essay. No error, incident or improvement is attributed to any named employer or person.",
        "Ese e redaksisë. Asnjë gabim, incident ose përmirësim nuk i atribuohet ndonjë punëdhënësi ose personi me emër.",
        "Redaktioneller Essay. Kein Fehler, Vorfall oder keine Verbesserung wird einem benannten Arbeitgeber oder einer Person zugeschrieben."),
    },
    {
      id: "method",
      kicker: x("Method", "Metoda", "Methode"),
      title: [x("Where the evidence", "Nga vjen", "Woher die Belege"), x("comes from", "prova", "kommen")],
      lead: x(
        "An evidence-informed editorial synthesis, not original field research: fifteen sources, from laboratory experiments and field studies to pooled analyses, reviews, guidance and law, each with its limits. Scenes, protocols and the card are editorial.",
        "Një sintezë editoriale e mbështetur në prova, jo kërkim origjinal në terren: pesëmbëdhjetë burime, nga eksperimente laboratori dhe studime në terren te analiza të bashkuara, rishikime, udhëzime dhe ligj, secili me kufijtë e vet. Skenat, protokollet dhe karta janë të redaksisë.",
        "Eine evidenzgestützte redaktionelle Synthese, keine eigene Feldforschung: fünfzehn Quellen, von Laborexperimenten und Feldstudien bis zu gepoolten Analysen, Übersichten, Leitlinien und Recht, jede mit ihren Grenzen. Szenen, Protokolle und die Karte sind redaktionell."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Laboratory", "Laborator", "Labor"), p: x("Dawson and Reid (1997), as cited; Williamson and Feyer (2000), 39 people; Van Dongen et al. (2003), 48 adults. Small, controlled, not workplaces.", "Dawson dhe Reid (1997), sipas citimeve; Williamson dhe Feyer (2000), 39 veta; Van Dongen et al. (2003), 48 të rritur. Të vogla, të kontrolluara, jo vende pune.", "Dawson und Reid (1997), zitiert; Williamson und Feyer (2000), 39 Personen; Van Dongen et al. (2003), 48 Erwachsene. Klein, kontrolliert, keine Arbeitsplätze.") },
          { h: x("Field studies", "Studime në terren", "Feldstudien"), p: x("2,737 interns (Barger et al. 2006); intensive-care interns (Landrigan et al. and Lockley et al. 2004); 7,234 drivers (Tefft 2016).", "2.737 praktikantë (Barger et al. 2006); praktikantë në terapi intensive (Landrigan et al. dhe Lockley et al. 2004); 7.234 shoferë (Tefft 2016).", "2.737 Assistenzärzte (Barger et al. 2006); Intensivmedizin (Landrigan et al. und Lockley et al. 2004); 7.234 Fahrer (Tefft 2016).") },
          { h: x("Syntheses", "Sinteza", "Synthesen"), p: x("Pooled incident studies (Folkard et al. 2005); 70 articles (Lim and Dinges 2010); 11 studies (Cochrane 2023); conceptual reviews (Dawson and McCulloch 2005; Gander et al. 2011).", "Studime të bashkuara incidentesh (Folkard et al. 2005); 70 artikuj (Lim dhe Dinges 2010); 11 studime (Cochrane 2023); rishikime konceptuale (Dawson dhe McCulloch 2005; Gander et al. 2011).", "Gepoolte Vorfallstudien (Folkard et al. 2005); 70 Artikel (Lim und Dinges 2010); 11 Studien (Cochrane 2023); konzeptionelle Übersichten (Dawson und McCulloch 2005; Gander et al. 2011).") },
          { h: x("Guidance and law", "Udhëzime dhe ligj", "Leitlinien und Recht"), p: x("HSE HSG256 (2006); Directive 2003/88/EC; Eurofound survey 2024. Frames, not effect sizes.", "HSE HSG256 (2006); Direktiva 2003/88/KE; anketa e Eurofound-it 2024. Korniza, jo madhësi efekti.", "HSE HSG256 (2006); Richtlinie 2003/88/EG; Eurofound-Erhebung 2024. Rahmen, keine Effektgrößen.") },
        ] },
        { type: "p", text: x(
          "The two-clock questions, the run review, the extension rule, the sleep questions, the roster review, the 30-day review and the Night Readiness Card are editorial proposals for local testing, not validated controls or employer procedures. Several sources were read in full for earlier issues of the Management Review; where only an abstract or a citing study was read, the source list says so.",
          "Pyetjet e dy orëve, rishikimi i vargjeve, rregulli i zgjatjeve, pyetjet për gjumin, rishikimi i planit, rishikimi 30-ditor dhe Karta e gatishmërisë për natën janë propozime të redaksisë për provë vendore, jo kontrolle të vërtetuara ose procedura të punëdhënësve. Disa burime u lexuan të plota për numra të mëparshëm të Management Review; kur u lexua vetëm abstrakti ose një studim që i citon, lista e burimeve e thotë.",
          "Die Fragen der zwei Uhren, die Folgenprüfung, die Verlängerungsregel, die Schlaffragen, die Planprüfung, die 30-Tage-Prüfung und die Nacht-Bereitschaftskarte sind redaktionelle Vorschläge zur lokalen Erprobung, keine validierten Maßnahmen oder Verfahren eines Arbeitgebers. Mehrere Quellen wurden für frühere Ausgaben des Management Review vollständig gelesen; wo nur ein Abstract oder eine zitierende Studie gelesen wurde, sagt es die Quellenliste.") },
      ],
      note: x(
        "Every source is cited on the next page; the four new records were checked against the publishers' metadata and their abstracts.",
        "Çdo burim citohet në faqen tjetër; katër regjistrimet e reja u kontrolluan kundrejt të dhënave të botuesve dhe abstrakteve të tyre.",
        "Jede Quelle wird auf der nächsten Seite genannt; die vier neuen Einträge wurden mit den Verlagsdaten und ihren Abstracts abgeglichen."),
      source: ["fatigue-dawson-reid-1997", "fatigue-williamson-2000", "fatigue-van-dongen-2003", "fatigue-landrigan-2004", "fatigue-lockley-2004", "nightwork-folkard-2005", "fatigue-dawson-mcculloch-2005", "fatigue-barger-2006", "fatigue-lim-dinges-2010", "fatigue-gander-2011", "fatigue-tefft-2016", "nightwork-cochrane-2023", "nightwork-hse-hsg256", "nightwork-wtd-2003", "nightwork-ewcs-2024"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
