// Management Review, No. 137: Control that backfires, the hidden costs of a minimum requirement: what a check says to
// the person checked, how much it costs, when it does not, and a card before a new check. Block: Role. Facts and their
// sources: docs/revista/management-review-nr-137.md. Read in full: Falk & Kosfeld (2006, the published American
// Economic Review article, pp. 1611–1630, from a copy of the journal pages), Schnedler & Vadovic (University of
// Heidelberg Discussion Paper 450, August 2007; the version published in the Journal of Economics & Management
// Strategy in 2011 was not read) and Ziegelmeyer, Schmelz & Ploner (2012, the published Experimental Economics article
// from the Konstanz repository, KOPS). The IZA and NBER copies (Falk & Kosfeld's IZA paper, Nagin et al.'s call-centre
// field experiment) returned 403; Dickinson & Villeval (2008) opened only behind a bot check. None of them is used.
// Motivation is No. 60, monitoring and personal data No. 71, organisational justice No. 70, pay by results No. 113.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 137,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Control", "Kontrolli", "Kontrolle,"), x("that backfires", "që kthehet kundër", "die nach hinten losgeht")],
  sub: x(
    "A minimum of ten points in a Zurich lab, three floors and what each one cost, what people heard in a check, four repetitions that found less, the same check made legitimate, and a card before a new check.",
    "Një minimum prej dhjetë pikësh në një laborator në Zyrih, tre nivele minimumi dhe çfarë kushtoi secili, çfarë dëgjuan njerëzit te një kontroll, katër përsëritje që gjetën më pak, i njëjti kontroll i bërë i ligjshëm, dhe një kartë para një kontrolli të ri.",
    "Ein Minimum von zehn Punkten in einem Zürcher Labor, drei Untergrenzen und was jede kostete, was Menschen aus einer Kontrolle hörten, vier Wiederholungen mit weniger Befund, dieselbe Kontrolle als legitim, und eine Karte vor jeder neuen Kontrolle."),
  seo: x(
    "When control lowers effort: the Falk & Kosfeld experiment, what a check signals, four repetitions, legitimate control, and a card before a new check.",
    "Kur kontrolli ul përpjekjen: eksperimenti i Falk & Kosfeld, çfarë sinjalizon kontrolli, katër përsëritje, kontrolli i ligjshëm dhe një kartë.",
    "Wenn Kontrolle die Leistung senkt: das Experiment von Falk & Kosfeld, was eine Kontrolle signalisiert, vier Wiederholungen und eine Karte."),
  feature: x(
    "A minimum requirement stops people from giving less than the floor. It also tells everyone else what the boss expects. In a Zurich experiment, 57% of players gave less when the other side imposed a minimum of 10 than when it trusted them. Issue 137 shows what that cost, what people heard in the check, why later repetitions found less, and ends with a card to use before a new check.",
    "Një minimum i detyrueshëm i ndalon njerëzit të japin më pak se pragu. Por u thotë edhe të gjithë të tjerëve çfarë pret shefi. Në një eksperiment në Zyrih, 57% e lojtarëve dhanë më pak kur pala tjetër vendosi një minimum prej 10 sesa kur u besoi. Numri 137 tregon sa kushtoi kjo, çfarë dëgjuan njerëzit te kontrolli, pse përsëritjet e mëvonshme gjetën më pak, dhe mbyllet me një kartë para një kontrolli të ri.",
    "Eine Mindestvorgabe verhindert, dass jemand weniger als die Untergrenze gibt. Sie sagt aber auch allen anderen, was der Chef erwartet. In einem Zürcher Experiment gaben 57 % der Spieler weniger, wenn die Gegenseite ein Minimum von 10 vorschrieb, als wenn sie ihnen vertraute. Ausgabe 137 zeigt, was das kostete, was Menschen aus der Kontrolle hörten, warum spätere Wiederholungen weniger fanden, und endet mit einer Karte vor jeder neuen Kontrolle."),
  figure: { n: pc(57), by: "Falk & Kosfeld, 2006", t: x(
    "of players gave less when the other side required at least 10 points than when it left the choice to them, in a Zurich laboratory experiment.",
    "e lojtarëve dhanë më pak kur pala tjetër kërkoi të paktën 10 pikë sesa kur ua la zgjedhjen atyre, në një eksperiment laboratori në Zyrih.",
    "der Spieler gaben weniger, wenn die Gegenseite mindestens 10 Punkte verlangte, als wenn sie ihnen die Wahl ließ, in einem Zürcher Laborexperiment.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("A minimum of ten points", "Një minimum prej dhjetë pikësh", "Ein Minimum von zehn Punkten") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Four repetitions", "Katër përsëritje", "Vier Wiederholungen") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Before you add a check", "Para se të shtosh një kontroll", "Bevor Sie eine Kontrolle einführen") },
  ],
  sources: ["control-falk-2006", "control-ziegelmeyer-2012", "control-schnedler-2007"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Every manager adds checks: a minimum, a sign-off, a lock, a report. Each one is meant to stop the few who would cut corners. This issue asks what the same check does to the many who never would, and when it costs more than it saves.",
        "Çdo menaxher shton kontrolle: një minimum, një firmë miratimi, një kyç, një raport. Secili synon të ndalë të paktët që do t'i bënin punët përgjysmë. Ky numër pyet çfarë u bën i njëjti kontroll të shumtëve që nuk do ta bënin kurrë, dhe kur kushton më shumë se sa kursen.",
        "Jede Führungskraft führt Kontrollen ein: ein Minimum, eine Freigabe, ein Schloss, einen Bericht. Jede soll die wenigen bremsen, die abkürzen würden. Diese Ausgabe fragt, was dieselbe Kontrolle mit den vielen macht, die das nie täten, und wann sie mehr kostet, als sie spart."),
      body: x(
        "A laboratory game shows players giving less once a minimum is imposed. The numbers show the cost at three levels of control. The model is what people heard in the check. The research is four repetitions that found the cost smaller. The measure separates the direct effect from the hidden one, and shows when the hidden one fades. A card before a new check closes the issue.",
        "Një lojë laboratori tregon lojtarë që japin më pak sapo vendoset një minimum. Shifrat tregojnë koston në tri nivele kontrolli. Modeli është ajo që dëgjuan njerëzit te kontrolli. Kërkimi janë katër përsëritje që e gjetën koston më të vogël. Matja e ndan efektin e drejtpërdrejtë nga ai i fshehti dhe tregon kur i fshehti zbehet. Një kartë para një kontrolli të ri e mbyll numrin.",
        "Ein Laborspiel zeigt Spieler, die weniger geben, sobald ein Minimum gilt. Die Zahlen zeigen die Kosten bei drei Kontrollstufen. Das Modell ist, was Menschen aus der Kontrolle hörten. Die Forschung sind vier Wiederholungen, die kleinere Kosten fanden. Die Messung trennt den direkten vom verdeckten Effekt und zeigt, wann der verdeckte schwindet. Eine Karte vor jeder neuen Kontrolle schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("A minimum", "Një minimum", "Ein Minimum"), x("of ten points", "prej dhjetë pikësh", "von zehn Punkten")],
      lead: x(
        "In Zurich, Armin Falk and Michael Kosfeld gave one player 120 points. Each point passed to a partner cost the giver one point and gave the partner two. Before the choice, the partner could leave it free or require at least 10. The game was played once, for real money.",
        "Në Zyrih, Armin Falk dhe Michael Kosfeld i dhanë një lojtari 120 pikë. Çdo pikë që i kalonte partnerit i kushtonte dhënësit një pikë dhe partnerit i jepte dy. Para zgjedhjes, partneri mund ta linte të lirë ose të kërkonte të paktën 10. Loja u luajt një herë, me para të vërteta.",
        "In Zürich gaben Armin Falk und Michael Kosfeld einem Spieler 120 Punkte. Jeder an den Partner weitergegebene Punkt kostete den Geber einen Punkt und brachte dem Partner zwei. Vor der Wahl konnte der Partner sie freilassen oder mindestens 10 verlangen. Gespielt wurde einmal, um echtes Geld."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("23.0"), t: x("points on average when the partner left the choice free", "pikë mesatarisht kur partneri e la zgjedhjen të lirë", "Punkte im Schnitt, wenn der Partner die Wahl freiließ") },
          { n: dec("17.5"), t: x("points on average when the partner required at least 10", "pikë mesatarisht kur partneri kërkoi të paktën 10", "Punkte im Schnitt, wenn der Partner mindestens 10 verlangte") },
        ] },
        { type: "p", text: x(
          "Under the minimum, more than half of the players gave exactly 10. Left free, their median was 20. Most partners seemed to expect this: 71% left the choice free, giving up a guaranteed 20 points for themselves.",
          "Nën minimum, më shumë se gjysma e lojtarëve dhanë saktësisht 10. Kur u lanë të lirë, mediana e tyre ishte 20. Shumica e partnerëve dukej se e prisnin: 71% e lanë zgjedhjen të lirë, duke hequr dorë nga 20 pikë të garantuara për veten.",
          "Unter dem Minimum gab mehr als die Hälfte der Spieler genau 10. Frei gelassen, lag ihr Median bei 20. Die meisten Partner schienen das zu ahnen: 71 % ließen die Wahl frei und verzichteten auf 20 sichere Punkte für sich.") },
        { type: "callout", reading: true, text: x(
          "The floor lifted the few who would have given less. Everyone else read it as a message, and the minimum became the target.",
          "Pragu ngriti të paktët që do të jepnin më pak. Të gjithë të tjerët e lexuan si mesazh, dhe minimumi u bë objektiv.",
          "Die Untergrenze hob die wenigen, die weniger gegeben hätten. Alle anderen lasen sie als Botschaft, und das Minimum wurde zum Ziel.") },
      ],
      note: x(
        "Falk & Kosfeld (2006), American Economic Review, Tables 1 and 3; 144 students of the University of Zurich and ETH in this version, 804 in all. Each player decided for both cases in advance; a version where players first learned the partner's choice gave similar averages. Motivation is in No. 60.",
        "Falk & Kosfeld (2006), American Economic Review, tabelat 1 dhe 3; 144 studentë të Universitetit të Zyrihut dhe ETH-së në këtë version, 804 gjithsej. Çdo lojtar vendosi paraprakisht për të dyja rastet; një version ku lojtarët mësonin më parë zgjedhjen e partnerit dha mesatare të ngjashme. Motivimi është te Nr. 60.",
        "Falk & Kosfeld (2006), American Economic Review, Tabellen 1 und 3; 144 Studierende der Universität Zürich und der ETH in dieser Variante, 804 insgesamt. Jeder Spieler entschied vorab für beide Fälle; eine Variante, in der die Spieler zuerst die Wahl des Partners erfuhren, ergab ähnliche Mittelwerte. Motivation steht in Nr. 60."),
      source: ["control-falk-2006"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Three floors,", "Tre nivele,", "Drei Untergrenzen,"), x("three bills", "tri fatura", "drei Rechnungen")],
      lead: x(
        "The same game was played with a minimum of 5, 10 or 20 points. Left free, players gave about the same whatever minimum their partner had waived. Controlled, they gave little above the floor. So the weaker the floor, the more control cost the partner who set it.",
        "E njëjta lojë u luajt me një minimum prej 5, 10 ose 20 pikësh. Kur u lanë të lirë, lojtarët dhanë afërsisht njësoj, cilido qoftë minimumi që partneri kishte hequr. Nën kontroll, dhanë pak mbi prag. Pra, sa më i dobët pragu, aq më shumë i kushtoi kontrolli partnerit që e vendosi.",
        "Dasselbe Spiel lief mit einem Minimum von 5, 10 oder 20 Punkten. Frei gelassen, gaben die Spieler etwa gleich viel, egal auf welches Minimum der Partner verzichtet hatte. Kontrolliert gaben sie wenig über der Untergrenze. Je schwächer die Untergrenze, desto mehr kostete die Kontrolle den Partner, der sie setzte."),
      blocks: [
        { type: "dumbbell", from: x("Controlled", "Nën kontroll", "Kontrolliert"), to: x("Left free", "Të lirë", "Frei gelassen"), min: 0, max: 30, rowH: 26, source: ["control-falk-2006"],
          label: x("Average points given, by the minimum the partner could require (2006)", "Pikët mesatare të dhëna, sipas minimumit që mund të kërkonte partneri (2006)", "Durchschnittlich gegebene Punkte, nach dem Minimum, das der Partner verlangen konnte (2006)"),
          rows: [
            { k: x("Minimum 5", "Minimumi 5", "Minimum 5"), a: 12.2, an: dec("12.2"), b: 25.1, bn: dec("25.1"), alert: true },
            { k: x("Minimum 10", "Minimumi 10", "Minimum 10"), a: 17.5, an: dec("17.5"), b: 23.0, bn: dec("23.0") },
            { k: x("Minimum 20", "Minimumi 20", "Minimum 20"), a: 25.4, an: dec("25.4"), b: 26.7, bn: dec("26.7") },
          ] },
        { type: "p", text: x(
          "The share of players who gave less under control was 64%, 57% and 42%. For the partner, controlling instead of trusting meant 25.8 fewer points on average at a floor of 5, 11.0 at 10 and 2.6 at 20, the last not a significant difference.",
          "Pjesa e lojtarëve që dhanë më pak nën kontroll ishte 64%, 57% dhe 42%. Për partnerin, kontrolli në vend të besimit solli mesatarisht 25,8 pikë më pak me pragun 5, 11,0 me 10 dhe 2,6 me 20, kjo e fundit pa dallim të rëndësishëm statistikisht.",
          "Der Anteil der Spieler, die unter Kontrolle weniger gaben, lag bei 64 %, 57 % und 42 %. Für den Partner hieß Kontrolle statt Vertrauen im Schnitt 25,8 Punkte weniger bei einer Untergrenze von 5, 11,0 bei 10 und 2,6 bei 20, Letzteres ohne signifikanten Unterschied.") },
        { type: "callout", reading: true, text: x(
          "A weak check costs the most: it lifts the few by a little and lowers the many by a lot. A firm floor nearly pays for itself.",
          "Kontrolli i dobët kushton më shumë: i ngre të paktët pak dhe i ul të shumtët shumë. Një prag i fortë pothuajse e paguan veten.",
          "Eine schwache Kontrolle kostet am meisten: Sie hebt die wenigen ein wenig und senkt die vielen stark. Eine feste Untergrenze trägt sich fast selbst.") },
      ],
      note: x(
        "Falk & Kosfeld (2006), Tables 1 and 2: 70, 72 and 67 players; points given are worth twice as much to the partner. The authors expect control to win at higher floors and stress that trust is not always better.",
        "Falk & Kosfeld (2006), tabelat 1 dhe 2: 70, 72 dhe 67 lojtarë; pikët e dhëna vlejnë dyfish për partnerin. Autorët presin që kontrolli të fitojë me prag më të lartë dhe theksojnë se besimi nuk është gjithmonë më i mirë.",
        "Falk & Kosfeld (2006), Tabellen 1 und 2: 70, 72 und 67 Spieler; gegebene Punkte sind für den Partner doppelt so viel wert. Die Autoren erwarten, dass Kontrolle bei höheren Untergrenzen gewinnt, und betonen, dass Vertrauen nicht immer besser ist."),
      source: ["control-falk-2006"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("What the check", "Çfarë tha", "Was die Kontrolle"), x("said", "kontrolli", "sagte")],
      lead: x(
        "A check has two effects. The direct one lifts those who would have stayed below the floor. The other is everything else people do once they are checked. Asked afterwards what they felt, the players who gave less named four things.",
        "Një kontroll ka dy efekte. I drejtpërdrejti ngre ata që do të kishin mbetur nën prag. Tjetri është gjithçka tjetër që bëjnë njerëzit sapo kontrollohen. Kur u pyetën më pas çfarë ndien, lojtarët që dhanë më pak përmendën katër gjëra.",
        "Eine Kontrolle hat zwei Effekte. Der direkte hebt jene, die unter der Untergrenze geblieben wären. Der andere ist alles, was Menschen sonst tun, sobald sie kontrolliert werden. Danach gefragt, was sie fühlten, nannten die Spieler, die weniger gaben, vier Dinge."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Distrust", "Mosbesim", "Misstrauen"), p: x("49%: felt they were not trusted to give enough", "49%: ndien se nuk u besohej se do të jepnin mjaftueshëm", "49 %: glaubten, man traue ihnen nicht genug zu") },
          { h: x("Less autonomy", "Më pak autonomi", "Weniger Autonomie"), p: x("48%: the choice was no longer their own", "48%: zgjedhja nuk ishte më e tyre", "48 %: Die Wahl war nicht mehr ihre eigene") },
          { h: x("A petty partner", "Një partner koprrac", "Ein kleinlicher Partner"), p: x("18% saw greed; only 6% said they understood", "18% panë lakmi; vetëm 6% thanë se e kuptonin", "18 % sahen Gier; nur 6 % zeigten Verständnis") },
          { h: x("Low expectations", "Pritshmëri të ulëta", "Niedrige Erwartungen"), p: x("the controlled thought the partner expected 26 points, the free 36", "të kontrolluarit menduan se partneri priste 26 pikë, të lirët 36", "Kontrollierte glaubten, der Partner erwarte 26 Punkte, Freie 36") },
        ] },
        { type: "p", text: x(
          "The floor itself was not the problem. When the same minimum of 10 came from the rules of the game, not from the partner, players gave 28.7 points on average; set by the partner, 17.5. They punished the decision to control.",
          "Problemi nuk ishte vetë pragu. Kur i njëjti minimum prej 10 vinte nga rregullat e lojës, jo nga partneri, lojtarët dhanë mesatarisht 28,7 pikë; kur e vendoste partneri, 17,5. Ata ndëshkuan vendimin për të kontrolluar.",
          "Nicht die Untergrenze selbst war das Problem. Kam dasselbe Minimum von 10 aus den Spielregeln statt vom Partner, gaben die Spieler im Schnitt 28,7 Punkte; vom Partner gesetzt, 17,5. Sie bestraften die Entscheidung zu kontrollieren.") },
        { type: "callout", reading: true, text: x(
          "A check is also a sentence about the person checked. People answer the sentence, not the rule.",
          "Një kontroll është edhe një fjali për personin e kontrolluar. Njerëzit i përgjigjen fjalisë, jo rregullit.",
          "Eine Kontrolle ist auch ein Satz über die kontrollierte Person. Menschen antworten auf den Satz, nicht auf die Regel.") },
      ],
      note: x(
        "Falk & Kosfeld (2006): free answers of 114 players who gave less, sorted into categories by the authors, more than one possible. The question on expectations was put to 52 players (p = 0.075). The terms direct and indirect effect are Schnedler & Vadovic's (2007). Fairness at work is No. 70.",
        "Falk & Kosfeld (2006): përgjigje të lira të 114 lojtarëve që dhanë më pak, të ndara në kategori nga autorët, më shumë se një e mundur. Pyetja për pritshmëritë iu bë 52 lojtarëve (p = 0,075). Termat efekt i drejtpërdrejtë dhe i tërthortë janë të Schnedler & Vadovic (2007). Drejtësia në punë është te Nr. 70.",
        "Falk & Kosfeld (2006): freie Antworten von 114 Spielern, die weniger gaben, von den Autoren Kategorien zugeordnet, mehrere möglich. Die Frage nach den Erwartungen ging an 52 Spieler (p = 0,075). Die Begriffe direkter und indirekter Effekt stammen von Schnedler & Vadovic (2007). Fairness bei der Arbeit steht in Nr. 70."),
      source: ["control-falk-2006", "control-schnedler-2007"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Four", "Katër", "Vier"), x("repetitions", "përsëritje", "Wiederholungen")],
      lead: x(
        "Anthony Ziegelmeyer, Katrin Schmelz and Matteo Ploner ran the games with a floor of 5 and 10 again, with Falk and Kosfeld's own software and instructions: three times in Jena, once in Trento, 476 students. They found hidden costs in three samples, but rarely large enough to make control a loss.",
        "Anthony Ziegelmeyer, Katrin Schmelz dhe Matteo Ploner i luajtën sërish lojërat me prag 5 dhe 10, me programin dhe udhëzimet e vetë Falk-ut dhe Kosfeld-it: tri herë në Jena, një herë në Trento, 476 studentë. Gjetën kosto të fshehura në tre kampione, por rrallë aq të mëdha sa kontrolli të dilte me humbje.",
        "Anthony Ziegelmeyer, Katrin Schmelz und Matteo Ploner wiederholten die Spiele mit Untergrenze 5 und 10, mit Falk und Kosfelds eigener Software: dreimal in Jena, einmal in Trient, 476 Studierende. Verdeckte Kosten fanden sie in drei Stichproben, aber selten groß genug, dass Kontrolle zum Verlust wurde."),
      blocks: [
        { type: "dumbbell", from: x("Controlled", "Nën kontroll", "Kontrolliert"), to: x("Left free", "Të lirë", "Frei gelassen"), min: 0, max: 30, rowH: 24, source: ["control-ziegelmeyer-2012"],
          label: x("Average points given with a minimum of 5, by sample (2006–2012)", "Pikët mesatare të dhëna me minimum 5, sipas kampionit (2006–2012)", "Durchschnittlich gegebene Punkte bei Minimum 5, nach Stichprobe (2006–2012)"),
          rows: [
            { k: x("Zurich, original", "Zyrih, origjinali", "Zürich, Original"), a: 12.19, an: dec("12.2"), b: 25.11, bn: dec("25.1"), alert: true },
            { k: x("Jena, first", "Jena, i pari", "Jena, erste"), a: 13.83, an: dec("13.8"), b: 16.67, bn: dec("16.7") },
            { k: x("Trento", "Trento", "Trient"), a: 12.07, an: dec("12.1"), b: 11.21, bn: dec("11.2") },
            { k: x("Jena, third", "Jena, i treti", "Jena, dritte"), a: 15.53, an: dec("15.5"), b: 20.50, bn: dec("20.5") },
            { k: x("Jena, fifth", "Jena, i pesti", "Jena, fünfte"), a: 15.14, an: dec("15.1"), b: 18.04, bn: dec("18.0") },
          ] },
        { type: "p", text: x(
          "At most 41% of players gave less under control, against 64% in Zurich. In a fourth Jena session everyone got a flat fee and the choices were only hypothetical; then the gap was back. Asked about control in five workplace stories, the students objected as strongly as in Zurich.",
          "Më së shumti 41% e lojtarëve dhanë më pak nën kontroll, kundrejt 64% në Zyrih. Në një seancë të katërt në Jena të gjithë morën një pagesë fikse dhe zgjedhjet ishin vetëm hipotetike; atëherë dallimi u kthye. Të pyetur për kontrollin në pesë histori pune, studentët kundërshtuan po aq fort sa në Zyrih.",
          "Höchstens 41 % der Spieler gaben unter Kontrolle weniger, gegenüber 64 % in Zürich. In einer vierten Jenaer Runde gab es ein festes Honorar und nur hypothetische Entscheidungen; da war die Lücke wieder da. Zu Kontrolle in fünf Arbeitsszenen befragt, lehnten die Studierenden sie so deutlich ab wie in Zürich.") },
        { type: "callout", reading: true, text: x(
          "Ask people about a check and they object. Let it cost them money and the objection shrinks. Both are real, and neither is the size of the effect at work.",
          "Pyeti njerëzit për një kontroll dhe ata kundërshtojnë. Lëre t'u kushtojë para dhe kundërshtimi tkurret. Të dyja janë reale, dhe asnjëra nuk është madhësia e efektit në punë.",
          "Fragen Sie Menschen nach einer Kontrolle, widersprechen sie. Kostet es sie Geld, schrumpft der Widerspruch. Beides ist echt, und keines ist die Größe des Effekts im Betrieb.") },
      ],
      note: x(
        "Ziegelmeyer, Schmelz & Ploner (2012), Experimental Economics, Tables 2 and 3; the hypothetical session (Experiment 4) is not in the chart. With a floor of 10 in Trento, control paid significantly. One-shot laboratory games with students; the authors call for field experiments.",
        "Ziegelmeyer, Schmelz & Ploner (2012), Experimental Economics, tabelat 2 dhe 3; seanca hipotetike (eksperimenti 4) nuk është në grafik. Me prag 10 në Trento, kontrolli doli fitimprurës në mënyrë të rëndësishme. Lojëra laboratori me studentë, të luajtura një herë; autorët kërkojnë eksperimente në terren.",
        "Ziegelmeyer, Schmelz & Ploner (2012), Experimental Economics, Tabellen 2 und 3; die hypothetische Runde (Experiment 4) fehlt in der Grafik. Mit Untergrenze 10 zahlte sich Kontrolle in Trient signifikant aus. Einmalige Laborspiele mit Studierenden; die Autoren fordern Feldexperimente."),
      source: ["control-ziegelmeyer-2012"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Personal", "Personal", "Persönlich"), x("or legitimate", "apo i ligjshëm", "oder legitim")],
      lead: x(
        "Wendelin Schnedler and Radovan Vadovic asked each player what they would give if free and if controlled, and split the difference: the direct effect of the floor, and the rest. In Mannheim the hidden cost was 6.9 points, the direct gain 8.3: no clear balance.",
        "Wendelin Schnedler dhe Radovan Vadovic e pyetën çdo lojtar sa do të jepte i lirë dhe sa i kontrolluar, dhe e ndanë dallimin: efekti i drejtpërdrejtë i pragut, dhe pjesa tjetër. Në Mannheim kostoja e fshehur ishte 6,9 pikë, fitimi i drejtpërdrejtë 8,3: pa bilanc të qartë.",
        "Wendelin Schnedler und Radovan Vadovic fragten jeden Spieler, was er frei und was er kontrolliert geben würde, und zerlegten den Unterschied in den direkten Effekt der Untergrenze und den Rest. In Mannheim lagen die verdeckten Kosten bei 6,9 Punkten, der direkte Gewinn bei 8,3: keine klare Bilanz."),
      blocks: [
        { type: "hbars", max: 40, source: ["control-schnedler-2007"],
          label: x("Share of players who gave less when controlled, by version of the game (2007)", "Pjesa e lojtarëve që dhanë më pak nën kontroll, sipas versionit të lojës (2007)", "Anteil der Spieler, die unter Kontrolle weniger gaben, nach Spielvariante (2007)"),
          items: [
            { k: x("Aimed at the player", "E drejtuar te lojtari", "Auf den Spieler gerichtet"), v: 37, n: x("37%", "37%", "37 %"), alert: true },
            { k: x("Also binds a computer player", "Lidh edhe një lojtar kompjuter", "Bindet auch einen Computerspieler"), v: 9, n: x("9%", "9%", "9 %") },
            { k: x("Protects the partner's points", "Mbron pikët e partnerit", "Schützt die Punkte des Partners"), v: 11, n: x("11%", "11%", "11 %") },
          ] },
        { type: "p", text: x(
          "In the second version the partner could not tell a person from a program that always gave the minimum. In the third, the floor stopped the player from taking the partner's points. Partners noticed: they controlled in 23 of 33 cases in the baseline, 32 of 33 and 32 of 36 in the other two.",
          "Në versionin e dytë partneri nuk e dallonte dot një njeri nga një program që jepte gjithmonë minimumin. Në të tretin, pragu e ndalonte lojtarin të merrte pikët e partnerit. Partnerët e kuptuan: kontrolluan në 23 nga 33 raste në versionin bazë, 32 nga 33 dhe 32 nga 36 në dy të tjerët.",
          "In der zweiten Variante konnte der Partner einen Menschen nicht von einem Programm unterscheiden, das stets das Minimum gab. In der dritten hinderte die Untergrenze den Spieler daran, Punkte des Partners zu nehmen. Die Partner merkten es: Sie kontrollierten in 23 von 33 Fällen in der Basis, in 32 von 33 und 32 von 36 in den anderen.") },
      ],
      note: x(
        "Schnedler & Vadovic (2007), University of Heidelberg Discussion Paper 450, later in the Journal of Economics & Management Strategy (2011); four sessions per version, about €10 per person. The hidden effect is the controlled choice minus the higher of the floor and the free choice, averaged.",
        "Schnedler & Vadovic (2007), Universiteti i Heidelbergut, Discussion Paper 450, më vonë te Journal of Economics & Management Strategy (2011); katër seanca për çdo version, rreth 10 € për person. Efekti i fshehur është zgjedhja nën kontroll minus më i madhi nga pragu dhe zgjedhja e lirë, mesatarisht.",
        "Schnedler & Vadovic (2007), Universität Heidelberg, Discussion Paper 450, später im Journal of Economics & Management Strategy (2011); vier Sitzungen je Variante, rund 10 € pro Person. Der verdeckte Effekt ist die kontrollierte Wahl minus das Höhere aus Untergrenze und freier Wahl, gemittelt."),
      source: ["control-schnedler-2007"],
    },
    {
      id: "tool", tool: "/tools/leader-standard-work/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before you", "Para se të", "Bevor Sie eine"), x("add a check", "shtosh një kontroll", "Kontrolle einführen")],
      lead: x(
        "Leader Standard Work writes each leader's routine as a standard: what, when, how long and what done looks like, checked off every day and reviewed every week. Before a new check goes into anyone's routine, run it through this card, and write what it protects beside the task.",
        "Leader Standard Work e shkruan rutinën e çdo drejtuesi si standard: çfarë, kur, sa gjatë dhe si duket e kryera, e shënuar çdo ditë dhe e rishikuar çdo javë. Para se një kontroll i ri të hyjë në rutinën e dikujt, kaloje nëpër këtë kartë dhe shkruaj pranë detyrës çfarë mbron.",
        "Leader Standard Work schreibt die Routine jeder Führungskraft als Standard: was, wann, wie lange und woran man „erledigt“ erkennt, täglich abgehakt und wöchentlich geprüft. Bevor eine neue Kontrolle in eine Routine kommt, prüfen Sie sie mit dieser Karte und notieren Sie neben der Aufgabe, was sie schützt."),
      blocks: [
        { type: "form", items: [
          { h: x("What it protects", "Çfarë mbron", "Was sie schützt"), hint: x("a person's safety, a customer, cash or goods: named, not “control”", "sigurinë e dikujt, një klient, para ose mallra: të emërtuara, jo “kontroll”", "Sicherheit, Kunde, Geld oder Ware: benannt, nicht „Kontrolle“") },
          { h: x("Who it covers", "Kë mbulon", "Wen sie betrifft"), hint: x("everyone in the role, never one person singled out", "të gjithë në atë rol, kurrë një person i veçuar", "alle in der Rolle, nie eine einzelne Person") },
          { h: x("Where it comes from", "Nga vjen", "Woher sie kommt"), hint: x("a law, an audit, a customer: say so, not “I want”", "një ligj, një auditim, një klient: thuaje, jo “dua unë”", "Gesetz, Audit, Kunde: sagen, nicht „ich will“") },
          { h: x("Floor and expectation", "Pragu dhe pritshmëria", "Untergrenze und Erwartung"), hint: x("what good looks like above the minimum, said aloud", "si duket puna e mirë mbi minimumin, e thënë me zë", "wie gute Arbeit über dem Minimum aussieht, laut gesagt") },
          { h: x("Strong or none", "I fortë ose aspak", "Wirksam oder gar nicht"), hint: x("a check that barely binds may cost more than it saves", "një kontroll që mezi detyron mund të kushtojë më shumë se sa kursen", "eine kaum bindende Kontrolle kostet womöglich mehr, als sie spart") },
          { h: x("After a month", "Pas një muaji", "Nach einem Monat"), hint: x("did those already above the floor drop to it?", "a ranë te pragu ata që ishin tashmë mbi të?", "sind die, die schon darüber lagen, auf sie gefallen?") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Falk & Kosfeld (2006) and Schnedler & Vadovic (2007). It has not been tested, and the evidence comes from one-shot games with students. Monitoring and employees' data are in No. 71, pay by results in No. 113.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Falk & Kosfeld (2006) dhe Schnedler & Vadovic (2007). Nuk është provuar, dhe provat vijnë nga lojëra me studentë të luajtura një herë. Monitorimi dhe të dhënat e punonjësve janë te Nr. 71, paga sipas rezultatit te Nr. 113.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Falk & Kosfeld (2006) und Schnedler & Vadovic (2007). Sie ist nicht geprüft, und die Belege stammen aus einmaligen Spielen mit Studierenden. Überwachung und Beschäftigtendaten stehen in Nr. 71, Bezahlung nach Ergebnis in Nr. 113."),
      source: ["control-falk-2006", "control-schnedler-2007"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
