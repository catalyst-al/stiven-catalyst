// Management Review, No. 135: Forklifts and people on foot: why being struck by a vehicle is rare among injuries and
// common among deaths, how to keep trucks and people apart, a pilot with warning lights, how wide a shared route must
// be, and a walk of the floor. Block: Operations. Facts and their sources: docs/revista/management-review-nr-135.md.
// Read in full: HSE, "Work-related fatal injuries in Great Britain, 2026" and "Kind of accident statistics in Great
// Britain, 2026" (both PDFs, with the RIDKIND table they draw on), HSE's guide HSG136 "A guide to workplace transport
// safety" (3rd edition, 2014) and the Approved Code of Practice L117 "Rider-operated lift trucks" (3rd edition, 2013),
// the German technical rule ASR A1.8 "Verkehrswege" (BAuA PDF, 2022, amended 2024), and Bobick et al. (2020),
// Professional Safety, the NIOSH pilot with retrofit lights (author manuscript at PubMed Central). Not used: the NIOSH
// Alert 2001-109 (403), DGUV Vorschrift 68 (the DGUV publication server did not answer), a UK case series on
// forklift leg injuries (only the abstract at PubMed Central). Slips and falls are No. 100, the ordinary injury Volume 19
// of the treatise, load securing No. 130, the near miss No. 63: not repeated.
import { x, pc } from "../common.js";

export default {
  number: 135,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Forklifts", "Pirunjakët", "Gabelstapler"), x("and people on foot", "dhe këmbësorët", "und Fußgänger")],
  sub: x(
    "Why being struck by a vehicle is rare in the injury log and common in the death count, five ways to keep trucks and people apart, a pilot with warning lights, how wide a shared route must be, and a walk of the floor.",
    "Pse goditja nga një mjet është e rrallë në regjistrin e lëndimeve dhe e shpeshtë te vdekjet, pesë mënyra për t'i mbajtur larg mjetet dhe njerëzit, një provë me drita paralajmëruese, sa e gjerë duhet të jetë një rrugë e përbashkët, dhe një shëtitje në terren.",
    "Warum das Angefahrenwerden im Unfallbuch selten und bei den Todesfällen häufig ist, fünf Wege, Stapler und Menschen zu trennen, ein Versuch mit Warnleuchten, wie breit ein gemeinsamer Weg sein muss, und ein Rundgang."),
  seo: x(
    "Forklifts and pedestrians: 17% of work deaths in Britain from moving vehicles, segregation, reversing, warning lights, route widths under ASR A1.8.",
    "Pirunjakët dhe këmbësorët: 17% e vdekjeve në punë në Britani nga mjete në lëvizje, ndarja, lëvizja mbrapsht, dritat, gjerësia e rrugëve sipas ASR A1.8.",
    "Stapler und Fußgänger: 17 % der Arbeitstoten in Großbritannien durch Fahrzeuge, Trennung, Rückwärtsfahren, Warnleuchten, Wegbreiten nach ASR A1.8."),
  feature: x(
    "In the injury log, being struck by a moving vehicle is a rare line: 2% of the injuries British employers reported in 2025/26. Among the dead it is one in six. Issue 135 looks at the trucks and the people who walk where they drive: what the statistics show, five ways to keep them apart, a pilot with blue and red lights, how wide a route shared by both must be, and a walk of the floor.",
    "Në regjistrin e lëndimeve, goditja nga një mjet në lëvizje është një rresht i rrallë: 2% e lëndimeve që punëdhënësit britanikë raportuan më 2025/26. Te të vdekurit është një në gjashtë. Numri 135 shikon mjetet dhe njerëzit që ecin aty ku ato lëvizin: çfarë tregojnë statistikat, pesë mënyra për t'i ndarë, një provë me drita blu dhe të kuqe, sa e gjerë duhet të jetë një rrugë e përbashkët, dhe një shëtitje në terren.",
    "Im Unfallbuch ist das Angefahrenwerden eine seltene Zeile: 2 % der Verletzungen, die britische Arbeitgeber 2025/26 meldeten. Bei den Toten ist es jeder sechste Fall. Ausgabe 135 schaut auf die Fahrzeuge und die Menschen, die dort gehen, wo sie fahren: was die Statistik zeigt, fünf Wege der Trennung, ein Versuch mit blauen und roten Leuchten, wie breit ein gemeinsamer Weg sein muss, und ein Rundgang."),
  figure: { n: pc(17), by: "HSE, 2026", t: x(
    "of the workers killed at work in Great Britain from 2021/22 to 2025/26 were struck by a moving vehicle: 22 deaths a year on average.",
    "e punonjësve që vdiqën në punë në Britaninë e Madhe nga 2021/22 deri më 2025/26 u goditën nga një mjet në lëvizje: mesatarisht 22 vdekje në vit.",
    "der Beschäftigten, die 2021/22 bis 2025/26 in Großbritannien bei der Arbeit starben, wurden von einem fahrenden Fahrzeug erfasst: im Schnitt 22 Tote im Jahr.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Rare in the log, frequent among the dead", "E rrallë në regjistër, e shpeshtë te vdekjet", "Selten im Unfallbuch, häufig bei den Toten") },
    { page: "research", kicker: x("The pilot", "Prova", "Der Versuch"),
      title: x("Blue light, red light", "Dritë blu, dritë e kuqe", "Blaues Licht, rotes Licht") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Where trucks and people meet", "Ku takohen mjetet dhe njerëzit", "Wo Stapler und Menschen sich treffen") },
  ],
  sources: ["forklift-hse-kinds-2026", "forklift-hse-fatal-2026", "forklift-hse-hsg136", "forklift-hse-l117", "forklift-bobick-2020", "forklift-asr-a18"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A forklift moves heavy loads, often with the load blocking the driver's view, in the same aisles where people pick, count and walk to the break room. Most days nothing happens. This issue is about the day something does, and about what a manager can arrange so that a truck and a person are rarely in the same square metre.",
        "Një pirunjak lëviz ngarkesa të rënda, shpesh me ngarkesën që i zë pamjen shoferit, në të njëjtat korsi ku njerëzit mbledhin porosi, numërojnë dhe ecin drejt pushimit. Shumicën e ditëve s'ndodh asgjë. Ky numër flet për ditën kur ndodh, dhe për atë që mund të rregullojë një menaxher që një mjet dhe një njeri rrallë të jenë në të njëjtin metër katror.",
        "Ein Gabelstapler bewegt schwere Lasten, oft mit der Last vor dem Blick des Fahrers, in denselben Gängen, in denen Menschen kommissionieren, zählen und zur Pause gehen. An den meisten Tagen passiert nichts. Diese Ausgabe handelt von dem Tag, an dem etwas passiert, und davon, was eine Führungskraft einrichten kann, damit Fahrzeug und Mensch selten auf demselben Quadratmeter sind."),
      body: x(
        "In Britain being struck by a moving vehicle caused 17% of worker deaths over five years but 2% of the injuries employers reported. Lift trucks are involved in about a quarter of workplace transport accidents. British guidance puts separation first and a banksman last. A US pilot with warning lights won over nine staff; German rules turn separation into metres.",
        "Në Britani goditja nga një mjet në lëvizje shkaktoi 17% të vdekjeve të punonjësve në pesë vjet, por 2% të lëndimeve që raportuan punëdhënësit. Pirunjakët janë të përfshirë në rreth një të katërtën e aksidenteve me mjete në punë. Udhëzimet britanike vënë të parën ndarjen dhe të fundit udhëzuesin e manovrës. Një provë amerikane me drita paralajmëruese bindi nëntë punonjës; rregullat gjermane e kthejnë ndarjen në metra.",
        "In Großbritannien verursachte das Angefahrenwerden in fünf Jahren 17 % der Arbeitstoten, aber 2 % der gemeldeten Verletzungen. Stapler sind an etwa einem Viertel der innerbetrieblichen Transportunfälle beteiligt. Britische Leitfäden setzen die Trennung an den Anfang und den Einweiser ans Ende. Ein US-Versuch mit Warnleuchten überzeugte neun Beschäftigte; deutsche Regeln machen aus Trennung Meter."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Rare in the log,", "E rrallë në regjistër,", "Selten im Unfallbuch,"), x("frequent among the dead", "e shpeshtë te vdekjet", "häufig bei den Toten")],
      lead: x(
        "British employers must report deaths and serious injuries at work. The Health and Safety Executive's figures for 2026 show a gap: being struck by a moving vehicle is a small share of the injuries and a large share of the deaths. The forklift is one of these vehicles, not the only one.",
        "Punëdhënësit britanikë duhet të raportojnë vdekjet dhe lëndimet e rënda në punë. Shifrat e Ekzekutivit për Shëndetin dhe Sigurinë (HSE) për vitin 2026 tregojnë një hendek: goditja nga një mjet në lëvizje është pjesë e vogël e lëndimeve dhe pjesë e madhe e vdekjeve. Pirunjaku është një nga këto mjete, jo i vetmi.",
        "Britische Arbeitgeber müssen Todesfälle und schwere Verletzungen bei der Arbeit melden. Die Zahlen der Arbeitsschutzbehörde HSE für 2026 zeigen eine Lücke: Das Angefahrenwerden ist ein kleiner Teil der Verletzungen und ein großer Teil der Todesfälle. Der Stapler ist eines dieser Fahrzeuge, nicht das einzige."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pc(17), t: x("of worker deaths, 2021/22 to 2025/26: struck by a moving vehicle, 22 a year", "e vdekjeve të punonjësve, 2021/22 deri 2025/26: të goditur nga një mjet, 22 në vit", "der Arbeitstoten 2021/22 bis 2025/26: von einem Fahrzeug erfasst, 22 im Jahr") },
          { n: pc(2), t: x("of the 58,298 injuries employers reported in 2025/26 had the same cause", "e 58.298 lëndimeve që raportuan punëdhënësit më 2025/26 kishin të njëjtin shkak", "der 58.298 gemeldeten Verletzungen 2025/26 hatten dieselbe Ursache") },
        ] },
        { type: "p", text: x(
          "In transport and storage the share rises to 30% of deaths. HSE's code for lift trucks says they are involved in about a quarter of workplace transport accidents (2013); its transport guide counted some 50 deaths and over 5,000 injuries a year in such accidents (2014).",
          "Në transport dhe magazinim pjesa ngjitet në 30% të vdekjeve. Kodi i HSE-së për pirunjakët thotë se ata janë në rreth një të katërtën e aksidenteve me mjete në punë (2013); udhëzuesi i saj për transportin numëronte rreth 50 vdekje dhe mbi 5.000 lëndime në vit në aksidente të tilla (2014).",
          "In Verkehr und Lagerei steigt der Anteil auf 30 % der Toten. Laut HSE-Kodex für Stapler sind sie an etwa einem Viertel der innerbetrieblichen Transportunfälle beteiligt (2013); ihr Transportleitfaden zählte rund 50 Tote und über 5.000 Verletzte im Jahr bei solchen Unfällen (2014).") },
        { type: "callout", reading: true, text: x(
          "A log full of slips and strains can hide the risk that kills. The rare line deserves the larger response.",
          "Një regjistër plot me rrëshqitje dhe tendosje mund ta fshehë rrezikun që vret. Rreshti i rrallë meriton përgjigjen më të madhe.",
          "Ein Unfallbuch voller Stolperer und Zerrungen kann das Risiko verbergen, das tötet. Die seltene Zeile verdient die größere Antwort.") },
      ],
      note: x(
        "HSE, Kind of accident statistics 2026 (RIDDOR; 651 worker deaths in five years; injuries to employees 2025/26, provisional). The category covers all vehicles, not only lift trucks. By HSE's estimate employers report about half of the injuries they should.",
        "HSE, statistikat sipas llojit të aksidentit 2026 (RIDDOR; 651 vdekje punonjësish në pesë vjet; lëndimet e të punësuarve 2025/26, paraprake). Kategoria përfshin të gjitha mjetet, jo vetëm pirunjakët. Sipas HSE-së, punëdhënësit raportojnë rreth gjysmën e lëndimeve që duhet.",
        "HSE, Unfallarten-Statistik 2026 (RIDDOR; 651 Arbeitstote in fünf Jahren; Verletzungen Angestellter 2025/26, vorläufig). Die Kategorie umfasst alle Fahrzeuge, nicht nur Stapler. Laut HSE melden Arbeitgeber etwa die Hälfte der meldepflichtigen Verletzungen."),
      source: ["forklift-hse-kinds-2026", "forklift-hse-l117", "forklift-hse-hsg136"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("What kills is not", "Çfarë vret nuk është", "Was tötet, ist nicht"), x("what is reported most", "ajo që raportohet më shumë", "was am häufigsten gemeldet wird")],
      lead: x(
        "Set the share of deaths beside the share of reported injuries, kind by kind, and the order turns. Slips and handling fill the injury log and almost never kill; falls and vehicles kill with a fraction of the reports.",
        "Vendos pjesën e vdekjeve pranë pjesës së lëndimeve të raportuara, lloj pas lloji, dhe radha përmbyset. Rrëshqitjet dhe peshat mbushin regjistrin dhe pothuaj kurrë nuk vrasin; rëniet dhe mjetet vrasin me një pjesë të vogël të raportimeve.",
        "Stellt man den Anteil an den Toten neben den an den gemeldeten Verletzungen, Art für Art, kehrt sich die Reihenfolge um. Stolpern und Heben füllen das Unfallbuch und töten fast nie; Abstürze und Fahrzeuge töten mit einem Bruchteil der Meldungen."),
      blocks: [
        { type: "pairs", from: x("Deaths", "Vdekjet", "Todesfälle"), to: x("Reported injuries", "Lëndimet e raportuara", "Gemeldete Verletzungen"), max: 50, source: ["forklift-hse-kinds-2026"],
          label: x("Share by kind of accident, %, Great Britain: worker deaths 2021/22–2025/26, reported injuries 2025/26", "Pjesa sipas llojit të aksidentit, %, Britania e Madhe: vdekjet 2021/22–2025/26, lëndimet e raportuara 2025/26", "Anteil nach Unfallart, %, Großbritannien: Todesfälle 2021/22–2025/26, gemeldete Verletzungen 2025/26"),
          rows: [
            { k: x("Fall from height", "Rënie nga lartësia", "Absturz"), a: 28, an: pc(28), b: 8, bn: pc(8) },
            { k: x("Struck by a moving vehicle", "Goditje nga një mjet", "Von Fahrzeug erfasst"), a: 17, an: pc(17), b: 2, bn: pc(2), alert: true },
            { k: x("Struck by a moving object", "Goditje nga një send", "Von Gegenstand getroffen"), a: 17, an: pc(17), b: 11, bn: pc(11) },
            { k: x("Slips, trips, handling", "Rrëshqitje, pengim, peshë", "Stolpern, Heben, Tragen"), a: 2, an: pc(2), b: 47, bn: pc(47) },
          ] },
        { type: "p", text: x(
          "In 2025/26, provisionally, 24 workers died struck by a moving vehicle and 31 in falls from height; employers reported 1,181 non-fatal injuries of the first kind.",
          "Më 2025/26, sipas shifrave paraprake, 24 punonjës vdiqën të goditur nga një mjet dhe 31 nga rëniet nga lartësia; punëdhënësit raportuan 1.181 lëndime jo vdekjeprurëse të llojit të parë.",
          "2025/26 starben vorläufig 24 Beschäftigte, von einem Fahrzeug erfasst, und 31 durch Absturz; Arbeitgeber meldeten 1.181 nicht tödliche Verletzungen der ersten Art.") },
        { type: "callout", reading: true, text: x(
          "Count near misses with vehicles on their own line. They are the only warning the death count gives in advance.",
          "Numëroji më vete rastet afër aksidentit me mjete. Janë paralajmërimi i vetëm që numri i vdekjeve jep përpara.",
          "Beinaheunfälle mit Fahrzeugen gehören in eine eigene Zeile. Sie sind die einzige Vorwarnung, die die Totenzahl gibt.") },
      ],
      note: x(
        "HSE (2026), Kind of accident statistics and RIDKIND table: shares of five years of worker deaths and of injuries to employees reported in 2025/26. The last row joins slips, trips or falls on the same level (29%) and handling (18%); HSE gives both together as 2% of deaths.",
        "HSE (2026), statistikat sipas llojit të aksidentit dhe tabela RIDKIND: pjesët e vdekjeve të punonjësve në pesë vjet dhe të lëndimeve të raportuara më 2025/26. Rreshti i fundit bashkon rrëshqitjet në të njëjtin nivel (29%) dhe peshat (18%); HSE i jep të dyja bashkë si 2% të vdekjeve.",
        "HSE (2026), Unfallarten-Statistik und Tabelle RIDKIND: Anteile an fünf Jahren Arbeitstoten und an den 2025/26 gemeldeten Verletzungen Angestellter. Die letzte Zeile fasst Stolpern auf gleicher Ebene (29 %) und Heben (18 %) zusammen; die HSE nennt beide zusammen mit 2 % der Toten."),
      source: ["forklift-hse-kinds-2026", "forklift-hse-fatal-2026"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Keep them apart,", "Mbaji larg,", "Trennen,"), x("then make them seen", "pastaj bëji të dukshëm", "dann sichtbar machen")],
      lead: x(
        "HSE's guidance for workplace transport and for lift trucks gives an order of measures. Separation comes first, because it does not depend on anyone paying attention; the person who guides a reversing truck comes last, because they must stand close to it.",
        "Udhëzimet e HSE-së për transportin në vendin e punës dhe për pirunjakët japin një radhë masash. Ndarja vjen e para, sepse nuk varet nga vëmendja e askujt; personi që udhëzon një mjet që lëviz mbrapsht vjen i fundit, sepse duhet të qëndrojë pranë tij.",
        "Die HSE-Leitfäden zum innerbetrieblichen Transport und zu Staplern geben eine Reihenfolge vor. Die Trennung kommt zuerst, weil sie von niemandes Aufmerksamkeit abhängt; der Einweiser beim Rückwärtsfahren kommt zuletzt, weil er nah am Fahrzeug stehen muss."),
      blocks: [
        { type: "steps", items: [
          { h: x("Keep out", "Mbaji jashtë", "Fernhalten"), p: x("no one on foot where trucks work unless they must be there; the public never in lift-truck areas", "askush në këmbë aty ku punojnë mjetet, përveç kur duhet; publiku kurrë në zonat e pirunjakëve", "niemand zu Fuß, wo Stapler arbeiten, außer es muss sein; Publikum nie in Staplerbereichen") },
          { h: x("Separate", "Ndaji", "Trennen"), p: x("own walkways, kerbs or barriers, above all at doors and corners; separate doors for people", "rrugë më vete për këmbësorët, bordura ose barriera, sidomos te dyert dhe qoshet; dyer të veçanta për njerëzit", "eigene Gehwege, Bordsteine oder Geländer, vor allem an Türen und Ecken; eigene Türen für Menschen") },
          { h: x("Stop reversing", "Hiq lëvizjen mbrapsht", "Rückwärtsfahren vermeiden"), p: x("one-way routes, clockwise; drive-through loading; turning areas", "rrugë me një drejtim, në drejtim të akrepave; ngarkim me kalim tejpërtej; vende për t'u kthyer", "Einbahnverkehr im Uhrzeigersinn; Durchfahrt beim Laden; Wendeflächen") },
          { h: x("Make seen", "Bëji të dukshëm", "Sichtbar machen"), p: x("light, mirrors at blind corners, beacons and horns; sensors that slow the truck when someone is near", "dritë, pasqyra në qoshet e verbëra, fenerë dhe bori; sensorë që e ngadalësojnë mjetin kur dikush është afër", "Licht, Spiegel an toten Ecken, Rundumleuchten und Hupe; Sensoren, die bremsen, wenn jemand nah ist") },
          { h: x("Banksman last", "Udhëzuesi i fundit", "Einweiser zuletzt"), p: x("only when nothing else controls reversing; trained, visible at all times, the driver stops when they vanish", "vetëm kur asgjë tjetër s'e kontrollon lëvizjen mbrapsht; i trajnuar, i dukshëm gjithmonë, shoferi ndalon kur s'e sheh", "nur, wenn sonst nichts das Rückwärtsfahren beherrscht; geschult, stets sichtbar, der Fahrer hält, wenn er ihn nicht sieht") },
        ] },
      ],
      note: x(
        "HSE, HSG136 (2014), paragraphs 44–50, 58, 90–97 and 222–228; L117 (2013), paragraphs 121–124, in the editors' order. HSG136 notes that CCTV and alarms have limits: drivers may rely on them, and alarms can be drowned out or ignored on a busy site.",
        "HSE, HSG136 (2014), paragrafët 44–50, 58, 90–97 dhe 222–228; L117 (2013), paragrafët 121–124, në radhën e redaksisë. HSG136 vëren se kamerat dhe alarmet kanë kufij: shoferët mund të mbështeten tek ato, dhe alarmet mund të mbyten nga zhurma ose të injorohen në një vend të ngarkuar.",
        "HSE, HSG136 (2014), Absätze 44–50, 58, 90–97 und 222–228; L117 (2013), Absätze 121–124, in der Reihenfolge der Redaktion. HSG136 merkt an, dass Kameras und Warnsignale Grenzen haben: Fahrer verlassen sich darauf, und Signale gehen im Lärm unter oder werden überhört."),
      source: ["forklift-hse-hsg136", "forklift-hse-l117"],
    },
    {
      id: "research",
      kicker: x("The pilot", "Prova", "Der Versuch"),
      title: [x("Blue light,", "Dritë blu,", "Blaues Licht,"), x("red light", "dritë e kuqe", "rotes Licht")],
      lead: x(
        "In 2017 and 2018 researchers of the US safety institute NIOSH had three electric stand-up forklifts in a Pennsylvania plant fitted with blue lights front and rear, which throw a spot on the floor, and red lights on the sides that mark the swing of the rear. The trucks ran 1,259 hours in 14 months.",
        "Më 2017 dhe 2018 studiuesit e institutit amerikan të sigurisë NIOSH pajisën tre pirunjakë elektrikë me drejtues në këmbë, në një fabrikë në Pensilvani, me drita blu përpara e prapa, që hedhin një njollë drite në dysheme, dhe drita të kuqe anash që shënojnë sa kthehet pjesa e pasme. Mjetet punuan 1.259 orë në 14 muaj.",
        "2017 und 2018 ließen Forscher des US-Arbeitsschutzinstituts NIOSH drei elektrische Stand-Stapler in einem Werk in Pennsylvania mit blauen Leuchten vorn und hinten ausrüsten, die einen Lichtfleck auf den Boden werfen, und mit roten Leuchten an den Seiten, die den Schwenkbereich des Hecks zeigen. Die Stapler liefen 1.259 Stunden in 14 Monaten."),
      blocks: [
        { type: "example", label: x("What nine employees said at the end (four drivers, three on foot, two supervisors)", "Çfarë thanë nëntë punonjës në fund (katër shoferë, tre këmbësorë, dy mbikëqyrës)", "Was neun Beschäftigte am Ende sagten (vier Fahrer, drei zu Fuß, zwei Vorgesetzte)"),
          rows: [
            { k: x("Trucks more visible, work safer", "Mjetet më të dukshme, puna më e sigurt", "Stapler sichtbarer, Arbeit sicherer"), v: x("9 of 9", "9 nga 9", "9 von 9") },
            { k: x("Glare off racks and film", "Shkëlqim nga raftet dhe filmi", "Blendung an Regal und Folie"), v: x("2 of 4 drivers", "2 nga 4 shoferë", "2 von 4 Fahrern") },
            { k: x("Lights, parts and labour", "Dritat, pjesët dhe puna", "Leuchten, Teile, Arbeit"), v: x("$1,400 a truck", "1.400 $ për mjet", "1.400 $ je Stapler") },
          ],
          text: x(
            "One supervisor said the lights made the trucks stand out at first and later became “part of the norm”. In the same article, US figures for 2013–2017: on average 7,118 forklift injuries a year with days away from work, 38% of them with a month or more off.",
            "Një mbikëqyrës tha se dritat në fillim i bënë mjetet të dalloheshin, e më vonë u bënë “pjesë e normës”. Në të njëjtin artikull, shifrat amerikane për 2013–2017: mesatarisht 7.118 lëndime me pirunjakë në vit me ditë mungese, 38% prej tyre me një muaj e më shumë larg punës.",
            "Ein Vorgesetzter sagte, die Leuchten hätten die Stapler anfangs hervorgehoben und seien später „Teil der Norm“ geworden. Im selben Artikel US-Zahlen für 2013–2017: im Schnitt 7.118 Staplerverletzungen im Jahr mit Ausfalltagen, 38 % davon mit einem Monat oder mehr.") },
        { type: "callout", reading: true, text: x(
          "Nine opinions are not proof. A light helps people see the truck; it does not keep them out of its path.",
          "Nëntë mendime nuk janë provë. Drita i ndihmon njerëzit ta shohin mjetin; nuk i mban larg rrugës së tij.",
          "Neun Meinungen sind kein Beweis. Licht hilft, den Stapler zu sehen; es hält niemanden aus seinem Weg.") },
      ],
      note: x(
        "Bobick, Hause, Socias-Morales, Gwilliam & Decker (2020), Professional Safety, a pilot without a control group or injury counts; the lights cost 4.0–4.5% of a new truck. The injury figures are the Bureau of Labor Statistics' as given in the article; we did not read the BLS tables.",
        "Bobick, Hause, Socias-Morales, Gwilliam & Decker (2020), Professional Safety, provë pa grup krahasimi dhe pa numërim lëndimesh; dritat kushtuan 4,0–4,5% të një mjeti të ri. Shifrat e lëndimeve janë të Byrosë amerikane të Statistikave të Punës siç i jep artikulli; tabelat e BLS-së nuk i lexuam.",
        "Bobick, Hause, Socias-Morales, Gwilliam & Decker (2020), Professional Safety, ein Versuch ohne Vergleichsgruppe und ohne Unfallzählung; die Leuchten kosteten 4,0–4,5 % eines neuen Staplers. Die Verletzungszahlen sind die des US-Arbeitsstatistikamts BLS, wie der Artikel sie nennt; die BLS-Tabellen haben wir nicht gelesen."),
      source: ["forklift-bobick-2020"],
    },
    {
      id: "measure",
      kicker: x("Measured in metres", "E matur në metra", "In Metern gemessen"),
      title: [x("How wide", "Sa e gjerë", "Wie breit"), x("a shared route must be", "duhet një rrugë e përbashkët", "ein gemeinsamer Weg sein muss")],
      lead: x(
        "Germany's technical rule for traffic routes, ASR A1.8, turns separation into a sum: the widest vehicle or load, plus a margin at each edge, plus an allowance where two meet. The margins grow when people on foot share the route.",
        "Rregulla teknike gjermane për rrugët e qarkullimit, ASR A1.8, e kthen ndarjen në një shumë: mjeti ose ngarkesa më e gjerë, plus një hapësirë në secilën anë, plus një shtesë aty ku takohen dy. Hapësirat rriten kur rrugën e ndajnë edhe njerëz në këmbë.",
        "Die Technische Regel für Verkehrswege, ASR A1.8, macht aus Trennung eine Summe: das breiteste Fahrzeug oder Ladegut, dazu ein Randzuschlag auf jeder Seite und ein Begegnungszuschlag, wo zwei sich treffen. Die Zuschläge wachsen, wenn Fußgänger den Weg mitbenutzen."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Vehicles only", "Vetëm mjete", "Nur Fahrzeuge"), p: x("0.50 m at each edge, 0.40 m where two meet, below 20 km/h", "0,50 m në secilën anë, 0,40 m ku takohen dy, nën 20 km/h", "0,50 m Randzuschlag je Seite, 0,40 m Begegnungszuschlag, unter 20 km/h") },
          { h: x("Vehicles and people", "Mjete dhe njerëz", "Fahrzeuge und Fußgänger"), p: x("0.75 m at each edge, 0.40 m where two meet", "0,75 m në secilën anë, 0,40 m ku takohen dy", "0,75 m Randzuschlag je Seite, 0,40 m Begegnungszuschlag") },
          { h: x("Doors and stairs", "Dyert dhe shkallët", "Türen und Treppen"), p: x("vehicle routes pass at least 1.00 m from doors, gates and stair exits", "rrugët e mjeteve kalojnë të paktën 1,00 m larg dyerve, portave dhe daljeve të shkallëve", "Fahrwege führen mindestens 1,00 m an Türen, Toren und Treppenaustritten vorbei") },
          { h: x("Narrow aisles", "Korsitë e ngushta", "Schmalgänge"), p: x("trucks and people together only with technical protection, such as person detection", "mjete dhe njerëz bashkë vetëm me mbrojtje teknike, si zbulimi i personave", "Stapler und Fußgänger zugleich nur mit technischem Schutz, etwa Personenerkennung") },
          { h: x("In daily use", "Në përdorimin e përditshëm", "Im Betrieb"), p: x("the width kept clear at all times; a transport only with a clear view of the route", "gjerësia e lirë në çdo kohë; transport vetëm me pamje të qartë të rrugës", "die Mindestbreite ständig frei; Transport nur bei ausreichender Sicht") },
        ] },
        { type: "callout", reading: true, text: x(
          "A pallet 1.20 m wide on a route shared with people needs 2.70 m before anyone passes. A stack of returns in the aisle takes that margin away.",
          "Një paletë 1,20 m e gjerë në një rrugë të përbashkët me njerëzit do 2,70 m para se të kalojë kush. Një pirg kthimesh në korsi ia heq këtë hapësirë.",
          "Eine 1,20 m breite Palette auf einem Weg mit Fußgängern braucht 2,70 m, bevor jemand begegnet. Ein Stapel Retouren im Gang nimmt diesen Rand weg.") },
      ],
      note: x(
        "ASR A1.8 (2022, amended 2024), sections 4.3 and 5; table 3 for speeds below 20 km/h. With about ten encounters an hour, edge and passing allowances together may drop to 1.10 m, not on single-lane routes. The 2.70 m is the editors' example: 1.20 + 2 × 0.75.",
        "ASR A1.8 (2022, ndryshuar 2024), pikat 4.3 dhe 5; tabela 3 për shpejtësi nën 20 km/h. Me rreth dhjetë takime në orë, hapësirat anësore dhe shtesa e takimit bashkë mund të ulen deri në 1,10 m, jo në rrugë me një korsi. 2,70 m është shembull i redaksisë: 1,20 + 2 × 0,75.",
        "ASR A1.8 (2022, geändert 2024), Abschnitte 4.3 und 5; Tabelle 3 für Geschwindigkeiten unter 20 km/h. Bei etwa zehn Begegnungen pro Stunde dürfen Rand- und Begegnungszuschlag zusammen auf 1,10 m sinken, nicht bei einspuriger Führung. Die 2,70 m sind ein Beispiel der Redaktion: 1,20 + 2 × 0,75."),
      source: ["forklift-asr-a18"],
    },
    {
      id: "tool", tool: "/tools/safety-cross/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Where trucks", "Ku takohen", "Wo Stapler und"), x("and people meet", "mjetet dhe njerëzit", "Menschen sich treffen")],
      lead: x(
        "Six lines for one walk of the floor. Safety Cross logs every safety event by day, shift, area and cause, near misses included. “Forklift / vehicle” is one of its causes, with the question: where do people and trucks share the same square metre, and why?",
        "Gjashtë rreshta për një shëtitje në terren. Safety Cross regjistron çdo ngjarje sigurie sipas ditës, turnit, zonës dhe shkakut, edhe rastet afër aksidentit. “Forklift / vehicle” është një nga shkaqet e tij, me pyetjen: ku e ndajnë njerëzit dhe mjetet të njëjtin metër katror, dhe pse?",
        "Sechs Zeilen für einen Rundgang. Safety Cross erfasst jedes Sicherheitsereignis nach Tag, Schicht, Bereich und Ursache, Beinaheunfälle eingeschlossen. „Forklift / vehicle“ ist eine der Ursachen, mit der Frage: Wo teilen sich Menschen und Stapler denselben Quadratmeter, und warum?"),
      blocks: [
        { type: "form", items: [
          { h: x("The crossings", "Kryqëzimet", "Die Kreuzungen"), hint: x("where walkways cross truck routes; marked, lit, a clear view both ways", "ku rrugët e këmbësorëve presin rrugët e mjeteve; të shënuara, të ndriçuara, pamje e qartë nga të dyja anët", "wo Gehwege Fahrwege kreuzen; markiert, beleuchtet, freie Sicht in beide Richtungen") },
          { h: x("The doors", "Dyert", "Die Türen"), hint: x("a door for people; the truck route at least 1 m away; a rail at the exit", "një derë për njerëzit; rruga e mjeteve të paktën 1 m larg; parmak te dalja", "eine Tür für Menschen; der Fahrweg mindestens 1 m entfernt; ein Geländer am Ausgang") },
          { h: x("The reversing", "Lëvizja mbrapsht", "Das Rückwärtsfahren"), hint: x("where trucks reverse, how far, and whether a one-way route could end it", "ku lëvizin mjetet mbrapsht, sa larg, dhe nëse një rrugë me një drejtim do ta hiqte", "wo Stapler rückwärts fahren, wie weit, und ob Einbahnverkehr es beenden könnte") },
          { h: x("The aisles", "Korsitë", "Die Gänge"), hint: x("width kept clear; nothing parked or stacked in the margin", "gjerësia e lirë; asgjë e parkuar ose e grumbulluar në hapësirën anësore", "Breite frei; nichts im Randzuschlag geparkt oder gestapelt") },
          { h: x("The near misses", "Rastet afër aksidentit", "Die Beinaheunfälle"), hint: x("logged this month with a vehicle cause; what changed after each", "të regjistruara këtë muaj me shkak mjetin; çfarë ndryshoi pas secilit", "diesen Monat mit Ursache Fahrzeug erfasst; was sich danach jeweils änderte") },
          { h: x("The drivers", "Shoferët", "Die Fahrer"), hint: x("training on record, refresher due, keys not left in parked trucks", "trajnimi i regjistruar, rifreskimi në afat, çelësat jo në mjetet e parkuara", "Ausbildung dokumentiert, Auffrischung fällig, kein Schlüssel im abgestellten Stapler") },
        ] },
      ],
      note: x(
        "The walk is the editors' proposal, built on HSE's HSG136 and L117 and on ASR A1.8. It has not been tested and does not replace a risk assessment. Safety Cross is a log, not a plan of the site. Near misses in general are in No. 63.",
        "Shëtitja është propozim i redaksisë, i ndërtuar mbi HSG136 dhe L117 të HSE-së dhe mbi ASR A1.8. Nuk është provuar dhe nuk zëvendëson vlerësimin e rrezikut. Safety Cross është regjistër, jo plan i vendit. Rastet afër aksidentit në përgjithësi janë te Nr. 63.",
        "Der Rundgang ist ein Vorschlag der Redaktion, gestützt auf HSG136 und L117 der HSE und auf ASR A1.8. Er ist nicht geprüft und ersetzt keine Gefährdungsbeurteilung. Safety Cross ist ein Protokoll, kein Lageplan. Beinaheunfälle allgemein stehen in Nr. 63."),
      source: ["forklift-hse-hsg136", "forklift-hse-l117", "forklift-asr-a18"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
