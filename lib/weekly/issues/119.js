// Management Review, No. 119: Sitting all day, what workplace measures against sitting achieve, what standing all
// shift costs, and what the employer must provide. Block: People. Facts and their sources:
// docs/revista/management-review-nr-119.md. The Cochrane review of Shrestha et al. (2018, CD010912.pub5, PubMed Central)
// and the NIOSH review of Waters & Dick (2015, PubMed Central) were read in full; of EU-OSHA's report on prolonged
// constrained standing (2021, 91 pages) the executive summary (pp. 6–11), section 2.1 and sections 8.14–8.15 were read
// in full; the Arbeitsstättenverordnung (gesetze-im-internet.de, as amended 27 March 2024) was read at §§ 1–6 and
// Annex points 3 and 6. Lifting and the back are No. 99, slips and floors No. 100, heat No. 84: not repeated.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 119,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Sitting all day:", "Ulur gjithë ditën:", "Den ganzen Tag sitzen:"), x("desks, standing, moving", "tavolina, këmbë, lëvizje", "Tische, Stehen, Bewegung")],
  sub: x(
    "A desk that goes up, 34 studies of measures against sitting, why standing is not the opposite of sitting, what a shift on one spot costs the legs and back, what the law asks, and a check for one workstation.",
    "Një tavolinë që ngrihet, 34 studime për masat kundër ndenjjes, pse qëndrimi në këmbë nuk është e kundërta e ndenjjes, çfarë u kushton këmbëve dhe shpinës një turn në një vend, çfarë kërkon ligji, dhe një kontroll për një vend pune.",
    "Ein Tisch, der hochfährt, 34 Studien zu Maßnahmen gegen das Sitzen, warum Stehen nicht das Gegenteil von Sitzen ist, was eine Schicht auf einer Stelle Beine und Rücken kostet, was das Recht verlangt, und ein Check für einen Arbeitsplatz."),
  seo: x(
    "Sitting and standing at work: what the Cochrane review found on sit-stand desks, EU-OSHA's limits for standing, the costs of a shift on one spot, and a check.",
    "Ulur dhe në këmbë në punë: çfarë gjeti rishikimi Cochrane për tavolinat që ngrihen, kufijtë e EU-OSHA-s, kostot e një turni në një vend dhe një kontroll.",
    "Sitzen und Stehen bei der Arbeit: Cochrane-Review zu Sitz-Steh-Tischen, die Grenzen der EU-OSHA, was eine Schicht auf einer Stelle kostet, und ein Check."),
  feature: x(
    "Offices buy desks that go up; warehouses and front desks keep people standing all shift. Issue 119 reads the Cochrane review of 34 studies: sit-stand desks cut sitting by about 100 minutes a day at first, on low-quality evidence, mostly by adding standing. It sets out EU-OSHA's limits for standing on one spot, what a shift on one spot costs the legs and back, what German law asks, and ends with a check for one workstation.",
    "Zyrat blejnë tavolina që ngrihen; magazinat dhe recepsionet i mbajnë njerëzit në këmbë gjithë turnin. Numri 119 lexon rishikimin Cochrane të 34 studimeve: tavolinat që ngrihen e ulin ndenjjen rreth 100 minuta në ditë në fillim, me prova të cilësisë së ulët, kryesisht duke shtuar qëndrimin në këmbë. Jep kufijtë e EU-OSHA-s për qëndrimin në një vend, çfarë u kushton këmbëve dhe shpinës një turn në një vend, çfarë kërkon ligji gjerman, dhe mbyllet me një kontroll për një vend pune.",
    "Büros kaufen Tische, die hochfahren; Lager und Rezeptionen lassen Menschen die ganze Schicht stehen. Ausgabe 119 liest den Cochrane-Review von 34 Studien: Sitz-Steh-Tische senkten das Sitzen anfangs um rund 100 Minuten am Tag, bei geringer Evidenzqualität und vor allem durch mehr Stehen. Es folgen die Grenzen der EU-OSHA für Stehen auf einer Stelle, was eine Schicht auf einer Stelle Beine und Rücken kostet, was das deutsche Recht verlangt, und ein Check für einen Arbeitsplatz."),
  figure: { n: x("100", "100", "100"), by: "Shrestha et al., 2018", t: x(
    "fewer minutes of sitting per eight-hour workday with a sit-stand desk in the first three months, across ten studies; the evidence is of low quality.",
    "minuta më pak ulur në një ditë pune tetëorëshe me një tavolinë që ngrihet e ulet, në tre muajt e parë, në dhjetë studime; provat janë të cilësisë së ulët.",
    "Minuten weniger Sitzen pro Achtstundentag mit einem Sitz-Steh-Tisch in den ersten drei Monaten, über zehn Studien; die Evidenz ist von geringer Qualität.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("A desk that goes up", "Një tavolinë që ngrihet", "Ein Tisch, der hochfährt") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("A shift on one spot", "Një turn në një vend", "Eine Schicht auf einer Stelle") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The posture check for one workstation", "Kontrolli i qëndrimit për një vend pune", "Der Haltungs-Check für einen Arbeitsplatz") },
  ],
  sources: ["sitting-shrestha-2018", "sitting-euosha-2021", "sitting-waters-2015", "sitting-arbstaettv"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Some of a team sit at a screen all day, others stand at a counter or a conveyor all shift. Both are told to change posture, and both are offered equipment: a desk that goes up, a mat. This issue asks what such measures achieve, and what the employer must provide.",
        "Një pjesë e ekipit rri ulur para ekranit gjithë ditën, një tjetër qëndron në këmbë te një banak ose te një rrip gjithë turnin. Të dyve u thuhet ta ndryshojnë qëndrimin, dhe të dyve u ofrohen pajisje: një tavolinë që ngrihet, një tapet. Ky numër pyet çfarë arrijnë këto masa, dhe çfarë duhet të sigurojë punëdhënësi.",
        "Ein Teil des Teams sitzt den ganzen Tag am Bildschirm, ein anderer steht die ganze Schicht an einem Tresen oder einem Band. Beiden wird geraten, die Haltung zu wechseln, und beiden wird Ausstattung angeboten: ein Tisch, der hochfährt, eine Matte. Diese Ausgabe fragt, was solche Maßnahmen erreichen und was der Arbeitgeber bereitstellen muss."),
      body: x(
        "In 34 studies with office workers, sit-stand desks cut sitting by about 100 minutes a day at first and 57 later, mostly replaced by standing; other measures did less or were unclear. EU-OSHA warns that standing is not the opposite of sitting and gives limits for standing on one spot. A NIOSH review links a shift of standing to back and leg pain and varicose veins. German law asks for seats where the work allows. A check for one workstation closes the issue.",
        "Në 34 studime me punonjës zyre, tavolinat që ngrihen e ulën ndenjjen rreth 100 minuta në ditë në fillim dhe 57 më vonë, kryesisht me qëndrim në këmbë në vend të saj; masat e tjera bënë më pak ose mbetën të paqarta. EU-OSHA paralajmëron se qëndrimi në këmbë nuk është e kundërta e ndenjjes dhe jep kufij për qëndrimin në një vend. Një rishikim i NIOSH-it e lidh një turn në këmbë me dhimbje shpine e këmbësh dhe me variçe. Ligji gjerman kërkon ndenjëse aty ku puna e lejon. Një kontroll për një vend pune e mbyll numrin.",
        "In 34 Studien mit Büroangestellten senkten Sitz-Steh-Tische das Sitzen zunächst um rund 100 Minuten am Tag, später um 57, meist ersetzt durch Stehen; andere Maßnahmen bewirkten weniger oder blieben unklar. Die EU-OSHA warnt, dass Stehen nicht das Gegenteil von Sitzen ist, und nennt Grenzen für Stehen auf einer Stelle. Ein NIOSH-Review verbindet Schichten im Stehen mit Rücken- und Beinschmerzen und Krampfadern. Das deutsche Recht verlangt Sitzgelegenheiten, wo die Arbeit es zulässt. Ein Check für einen Arbeitsplatz schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("A desk", "Një tavolinë", "Ein Tisch,"), x("that goes up", "që ngrihet", "der hochfährt")],
      lead: x(
        "Nipun Shrestha and colleagues gathered for Cochrane every controlled study of measures against sitting at work: 34 studies with 3,397 employees, all in high-income countries. Most tested the sit-stand desk, a desk that lets a worker switch between sitting and standing.",
        "Nipun Shrestha dhe kolegët mblodhën për Cochrane çdo studim të kontrolluar për masat kundër ndenjjes në punë: 34 studime me 3.397 punonjës, të gjitha në vende me të ardhura të larta. Shumica provuan tavolinën që ngrihet e ulet, që i lejon punonjësit të kalojë nga ulur në këmbë.",
        "Nipun Shrestha und Kollegen sammelten für Cochrane alle kontrollierten Studien zu Maßnahmen gegen das Sitzen bei der Arbeit: 34 Studien mit 3.397 Beschäftigten, alle in Ländern mit hohem Einkommen. Die meisten prüften den Sitz-Steh-Tisch, an dem man zwischen Sitzen und Stehen wechseln kann."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("−100", "−100", "−100"), t: x("minutes of sitting per workday in the first three months, against an ordinary desk; ten studies", "minuta ndenjjeje në ditë pune në tre muajt e parë, kundrejt një tavoline të zakonshme; dhjetë studime", "Minuten Sitzen je Arbeitstag in den ersten drei Monaten, gegenüber einem normalen Tisch; zehn Studien") },
          { n: x("+89", "+89", "+89"), t: x("minutes of standing in the same period: the sitting went mostly to standing", "minuta në këmbë në të njëjtën periudhë: ndenjja u zëvendësua kryesisht me qëndrim në këmbë", "Minuten Stehen im selben Zeitraum: Das Sitzen wich vor allem dem Stehen") },
        ] },
        { type: "p", text: x(
          "In the two studies that ran from three to twelve months, the gain was 57 minutes. No study lasted longer than a year. Most were small, with a median of 44 people, and most carried a high risk of bias, so the authors rate the evidence low. Work performance did not change; effects on aches were unclear.",
          "Në dy studimet që zgjatën nga tre deri në dymbëdhjetë muaj, fitimi ishte 57 minuta. Asnjë studim nuk zgjati më shumë se një vit. Shumica ishin të vogla, me mesoren 44 veta, dhe shumica kishin rrezik të lartë anshmërie, prandaj autorët i vlerësojnë provat të cilësisë së ulët. Performanca në punë nuk ndryshoi; efektet te dhimbjet mbetën të paqarta.",
          "In den zwei Studien über drei bis zwölf Monate betrug der Gewinn 57 Minuten. Keine Studie lief länger als ein Jahr. Die meisten waren klein, im Median 44 Personen, und die meisten hatten ein hohes Verzerrungsrisiko, deshalb bewerten die Autoren die Evidenz als gering. Die Arbeitsleistung änderte sich nicht; die Wirkung auf Beschwerden blieb unklar.") },
        { type: "callout", reading: true, text: x(
          "The desk changes the posture, not the amount of movement. An hour less sitting is mostly an hour more standing still.",
          "Tavolina ndryshon qëndrimin, jo sasinë e lëvizjes. Një orë më pak ulur është kryesisht një orë më shumë në këmbë pa lëvizur.",
          "Der Tisch ändert die Haltung, nicht die Menge an Bewegung. Eine Stunde weniger Sitzen ist meist eine Stunde mehr Stillstehen.") },
      ],
      note: x(
        "Shrestha et al. (2018), Cochrane review CD010912.pub5, searches to August 2017; mean differences per eight-hour workday, 95% CI −116 to −84 for the 100 minutes. All workers were in offices. The authors suspect publication bias: the studies were small and all positive.",
        "Shrestha et al. (2018), rishikimi Cochrane CD010912.pub5, kërkimet deri në gusht 2017; diferenca mesatare për ditë pune tetëorëshe, 95% CI −116 deri −84 për 100 minutat. Të gjithë punonjësit ishin në zyra. Autorët dyshojnë për anshmëri botimi: studimet ishin të vogla dhe të gjitha pozitive.",
        "Shrestha et al. (2018), Cochrane-Review CD010912.pub5, Suche bis August 2017; mittlere Differenzen je Achtstundentag, 95-%-KI −116 bis −84 für die 100 Minuten. Alle Beschäftigten arbeiteten im Büro. Die Autoren vermuten Publikationsbias: Die Studien waren klein und alle positiv."),
      source: ["sitting-shrestha-2018"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("What else", "Çfarë tjetër", "Was sonst"), x("was tried", "u provua", "versucht wurde")],
      lead: x(
        "The same review compared measures that cost less than a new desk: prompts on the screen, planned breaks, walking, information and counselling. Most were tested in one or two studies, so each bar is a single estimate with a wide margin.",
        "I njëjti rishikim krahasoi masa që kushtojnë më pak se një tavolinë e re: njoftime në ekran, pushime të planifikuara, ecje, informim dhe këshillim. Shumica u provuan në një ose dy studime, prandaj çdo shirit është një vlerësim i vetëm me diferencë të gjerë.",
        "Derselbe Review verglich Maßnahmen, die weniger kosten als ein neuer Tisch: Hinweise am Bildschirm, geplante Pausen, Gehen, Information und Beratung. Die meisten wurden in ein oder zwei Studien geprüft, jeder Balken ist also eine einzelne Schätzung mit großer Spanne."),
      blocks: [
        { type: "hbars", max: 110, source: ["sitting-shrestha-2018"],
          label: x("Minutes less sitting at work per day, by measure, against the comparison (Cochrane, 2018)", "Minuta më pak ulur në punë në ditë, sipas masës, kundrejt krahasimit (Cochrane, 2018)", "Minuten weniger Sitzen bei der Arbeit pro Tag, nach Maßnahme, gegenüber dem Vergleich (Cochrane, 2018)"),
          items: [
            { k: x("Sit-stand desk, first 3 months", "Tavolina që ngrihet, 3 muajt e parë", "Sitz-Steh-Tisch, erste 3 Monate"), v: 100, n: "100", alert: true },
            { k: x("Sit-stand desk, 3–12 months", "Tavolina që ngrihet, 3–12 muaj", "Sitz-Steh-Tisch, 3–12 Monate"), v: 57, n: "57" },
            { k: x("Screen prompts, 3–12 months", "Njoftime në ekran, 3–12 muaj", "Hinweise am Bildschirm, 3–12 Monate"), v: 55, n: "55" },
            { k: x("Short breaks, not two long ones", "Pushime të shkurtra, jo dy të gjata", "Kurze Pausen statt zwei langer"), v: 40, n: "40" },
            { k: x("Counselling, 3–12 months", "Këshillimi, 3–12 muaj", "Beratung, 3–12 Monate"), v: 28, n: "28" },
            { k: x("Walking strategies", "Strategjitë e ecjes", "Geh-Strategien"), v: 15, n: "15" },
          ] },
        { type: "p", text: x(
          "Short breaks meant one to two minutes every half hour, against two breaks of fifteen minutes; the totals were not equal. Walking strategies and, in the first months, information and prompts made no significant difference. No study tested standing or walking meetings.",
          "Pushimet e shkurtra ishin një deri dy minuta çdo gjysmë ore, kundrejt dy pushimeve nga pesëmbëdhjetë minuta; shumat nuk ishin të barabarta. Strategjitë e ecjes dhe, në muajt e parë, informimi dhe njoftimet nuk bënë ndryshim të rëndësishëm. Asnjë studim nuk provoi mbledhjet në këmbë ose duke ecur.",
          "Kurze Pausen hieß ein bis zwei Minuten jede halbe Stunde, gegen zwei Pausen zu fünfzehn Minuten; die Summen waren nicht gleich. Geh-Strategien und in den ersten Monaten Information und Hinweise machten keinen signifikanten Unterschied. Keine Studie prüfte Besprechungen im Stehen oder Gehen.") },
        { type: "callout", reading: true, text: x(
          "Cheap measures are the least tested, not the least effective. The evidence says little either way.",
          "Masat e lira janë më pak të provuarat, jo më pak efektivet. Provat thonë pak në njërin ose tjetrin drejtim.",
          "Billige Maßnahmen sind am wenigsten geprüft, nicht am wenigsten wirksam. Die Evidenz sagt wenig, in beide Richtungen.") },
      ],
      note: x(
        "Shrestha et al. (2018): mean differences per day; desks 10 and 2 studies, prompts, breaks and walking one study each, counselling two. Walking (−15 minutes, CI −50 to 19) was not significant. Low-quality evidence where rated. Office workers only; lifting is in No. 99.",
        "Shrestha et al. (2018): diferenca mesatare në ditë; tavolinat 10 dhe 2 studime, njoftimet, pushimet dhe ecja nga një studim, këshillimi dy. Ecja (−15 minuta, CI −50 deri 19) nuk ishte e rëndësishme. Prova të cilësisë së ulët aty ku u vlerësuan. Vetëm punonjës zyre; ngritja e peshave është te Nr. 99.",
        "Shrestha et al. (2018): mittlere Differenzen pro Tag; Tische 10 und 2 Studien, Hinweise, Pausen und Gehen je eine Studie, Beratung zwei. Gehen (−15 Minuten, KI −50 bis 19) war nicht signifikant. Geringe Evidenzqualität, wo bewertet. Nur Büroangestellte; Heben steht in Nr. 99."),
      source: ["sitting-shrestha-2018"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("The opposite of sitting", "E kundërta e ndenjjes", "Das Gegenteil von Sitzen"), x("is moving", "është lëvizja", "ist Bewegung")],
      lead: x(
        "EU-OSHA's report on standing work starts where the desks stop: a sit-stand desk only alternates between two static postures. Its advice, drawn from the guidelines it reviewed, sets limits for standing on one spot and a mix of postures.",
        "Raporti i EU-OSHA-s për punën në këmbë nis aty ku ndalen tavolinat: një tavolinë që ngrihet vetëm alternon mes dy qëndrimeve statike. Këshilla e tij, e nxjerrë nga udhëzimet që shqyrtoi, vendos kufij për qëndrimin në një vend dhe një përzierje qëndrimesh.",
        "Der Bericht der EU-OSHA über Steharbeit beginnt, wo die Tische aufhören: Ein Sitz-Steh-Tisch wechselt nur zwischen zwei statischen Haltungen. Sein Rat, abgeleitet aus den geprüften Leitlinien, setzt Grenzen für das Stehen auf einer Stelle und einen Mix der Haltungen."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("On one spot", "Në një vend", "Auf einer Stelle"), p: x("constrained standing: within about one square metre, no walking or sitting for relief", "qëndrim i kufizuar: brenda rreth një metri katror, pa ecje ose ndenjje për çlodhje", "eingeschränktes Stehen: auf etwa einem Quadratmeter, ohne Entlastung durch Gehen oder Sitzen") },
          { h: x("One hour, four hours", "Një orë, katër orë", "Eine Stunde, vier Stunden"), p: x("avoid more than 1 hour at a stretch and more than 4 hours a day", "shmang më shumë se 1 orë pa ndërprerje dhe më shumë se 4 orë në ditë", "mehr als 1 Stunde am Stück und mehr als 4 Stunden am Tag vermeiden") },
          { h: x("A mix", "Një përzierje", "Ein Mix"), p: x("about 60% sitting, 30% standing, 10% walking or moving", "rreth 60% ulur, 30% në këmbë, 10% duke ecur ose lëvizur", "etwa 60 % Sitzen, 30 % Stehen, 10 % Gehen oder Bewegung") },
          { h: x("Every 30 minutes", "Çdo 30 minuta", "Alle 30 Minuten"), p: x("a short break to move around", "një pushim i shkurtër për të lëvizur", "eine kurze Pause, um sich zu bewegen") },
          { h: x("When it cannot be avoided", "Kur nuk shmanget dot", "Wenn es sich nicht vermeiden lässt"), p: x("a seat or perch, an elastic floor or mat, cushioned shoes, a footrest", "një ndenjëse ose stol i lartë, dysheme elastike ose tapet, këpucë me shtresë, një mbështetëse këmbe", "Sitz oder Stehhilfe, elastischer Boden oder Matte, gepolsterte Schuhe, eine Fußstütze") },
        ] },
        { type: "p", text: x(
          "German law is shorter. Where work can be done sitting, wholly or in part, or the flow allows sitting at times, seats must be provided at the workplace or, if that is not possible, nearby. Screen work must be broken up by other tasks or regular recovery time, with room to change posture.",
          "Ligji gjerman është më i shkurtër. Aty ku puna mund të bëhet ulur, plotësisht ose pjesërisht, ose rrjedha e punës lejon të ulesh herë pas here, ndenjëset duhet të jenë te vendi i punës ose, nëse kjo nuk është e mundur, afër tij. Puna para ekranit duhet të ndërpritet nga punë të tjera ose kohë të rregullta çlodhjeje, me hapësirë për të ndryshuar qëndrimin.",
          "Das deutsche Recht ist kürzer. Kann die Arbeit ganz oder teilweise im Sitzen verrichtet werden oder lässt der Ablauf zeitweises Sitzen zu, sind Sitzgelegenheiten am Arbeitsplatz bereitzustellen, sonst in der Nähe. Bildschirmarbeit ist durch andere Tätigkeiten oder regelmäßige Erholungszeiten zu unterbrechen, mit Raum für wechselnde Haltungen.") },
      ],
      note: x(
        "EU-OSHA (2021), executive summary and section 8.14; the limits come from guidelines, not trials, and the report notes no specific EU policy on standing work. Arbeitsstättenverordnung, § 3 and Annex 3.3(2), 6.1(2)–(3), in our words; not legal advice.",
        "EU-OSHA (2021), përmbledhja ekzekutive dhe pjesa 8.14; kufijtë vijnë nga udhëzime, jo nga studime, dhe raporti shënon se BE-ja nuk ka politikë të veçantë për punën në këmbë. Arbeitsstättenverordnung, § 3 dhe shtojca 3.3(2), 6.1(2)–(3), me fjalët tona; nuk është këshillë ligjore.",
        "EU-OSHA (2021), Zusammenfassung und Abschnitt 8.14; die Grenzen stammen aus Leitlinien, nicht aus Studien, und der Bericht nennt keine eigene EU-Politik für Steharbeit. Arbeitsstättenverordnung, § 3 und Anhang 3.3 Abs. 2, 6.1 Abs. 2–3, in unseren Worten; keine Rechtsberatung."),
      source: ["sitting-euosha-2021", "sitting-arbstaettv"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("A shift", "Një turn", "Eine Schicht"), x("on one spot", "në një vend", "auf einer Stelle")],
      lead: x(
        "Thomas Waters and Robert Dick of NIOSH reviewed the studies since 1990 on standing at work. They found ample evidence that long standing, mainly in one place, is linked to low back pain, leg pain and swelling, vein disorders, fatigue and problems in pregnancy.",
        "Thomas Waters dhe Robert Dick nga NIOSH shqyrtuan studimet që nga viti 1990 për qëndrimin në këmbë në punë. Gjetën prova të shumta se qëndrimi i gjatë, kryesisht në një vend, lidhet me dhimbje të shpinës, dhimbje dhe ënjtje të këmbëve, sëmundje të venave, lodhje dhe probleme në shtatzëni.",
        "Thomas Waters und Robert Dick vom NIOSH sichteten die Studien seit 1990 zum Stehen bei der Arbeit. Sie fanden reichlich Belege, dass langes Stehen, vor allem an einer Stelle, mit Kreuzschmerzen, Beinschmerzen und Schwellungen, Venenleiden, Ermüdung und Problemen in der Schwangerschaft verbunden ist."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("2.1"), t: x("times the odds of low back pain among 5,604 Danish workers who stood more than 30 minutes per hour, over two years", "herë më shumë shanse për dhimbje shpine te 5.604 punonjës danezë që qëndronin në këmbë më shumë se 30 minuta në orë, në dy vjet", "fache Chance auf Kreuzschmerzen bei 5.604 dänischen Beschäftigten, die mehr als 30 Minuten pro Stunde standen, über zwei Jahre") },
          { n: dec("2.63"), t: x("times the risk of varicose veins for Danish women working mostly standing; 1.85 for men", "herë më shumë rrezik për variçe te gratë daneze që punonin kryesisht në këmbë; 1,85 për burrat", "faches Risiko für Krampfadern bei dänischen Frauen, die meist im Stehen arbeiteten; 1,85 bei Männern") },
        ] },
        { type: "p", text: x(
          "Mats, insoles, shoes and support stockings reduced complaints of fatigue and pain, more clearly than the physical measures. The best answer, the authors conclude, is movement: walking around, or shifting easily between standing, sitting and leaning. Workplaces should not be static.",
          "Tapetët, shtresat e këpucëve, këpucët dhe çorapet mbështetëse i ulën ankesat për lodhje dhe dhimbje, më qartë se matjet fizike. Përgjigjja më e mirë, përfundojnë autorët, është lëvizja: të ecësh përreth, ose të kalosh lehtë nga në këmbë, në ulur dhe i mbështetur. Vendet e punës nuk duhet të jenë statike.",
          "Matten, Einlagen, Schuhe und Stützstrümpfe verringerten Klagen über Ermüdung und Schmerz, deutlicher als die körperlichen Messwerte. Die beste Antwort, folgern die Autoren, ist Bewegung: umhergehen oder leicht zwischen Stehen, Sitzen und Anlehnen wechseln. Arbeitsplätze sollten nicht statisch sein.") },
        { type: "callout", reading: true, text: x(
          "The workers who stand all shift are rarely in the sit-stand trials. The office got the studies; the counter and the line got the mats.",
          "Punonjësit që qëndrojnë në këmbë gjithë turnin rrallë janë në studimet e tavolinave. Zyra mori studimet; banaku dhe linja morën tapetët.",
          "Wer die ganze Schicht steht, kommt in den Tischstudien kaum vor. Das Büro bekam die Studien, Tresen und Band bekamen die Matten.") },
      ],
      note: x(
        "Waters & Dick (2015), Rehabilitation Nursing, a narrative review; the figures are Andersen et al. (2007, odds ratio) and Tüchsen et al. (2000, risk ratio) as the review reports them. A 2010 review found it unlikely that standing alone causes low back pain. Mostly associations, not trials.",
        "Waters & Dick (2015), Rehabilitation Nursing, një rishikim përshkrues; shifrat janë të Andersen et al. (2007, raport shansesh) dhe Tüchsen et al. (2000, raport rreziku) siç i jep rishikimi. Një rishikim i 2010-s e gjeti të pagjasë që vetë qëndrimi në këmbë të shkaktojë dhimbje shpine. Kryesisht lidhje, jo eksperimente.",
        "Waters & Dick (2015), Rehabilitation Nursing, ein narrativer Review; die Zahlen sind Andersen et al. (2007, Chancenverhältnis) und Tüchsen et al. (2000, relatives Risiko), wie der Review sie berichtet. Ein Review von 2010 hielt es für unwahrscheinlich, dass Stehen allein Kreuzschmerzen verursacht. Meist Zusammenhänge, keine Experimente."),
      source: ["sitting-waters-2015"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Who stands,", "Kush qëndron në këmbë,", "Wer steht,"), x("and for how long", "dhe sa gjatë", "und wie lange")],
      lead: x(
        "Eurostat asked workers in 2017 how they spend most of their working time. One in five in the EU said standing. The share differs widely between countries, and the question does not separate standing on one spot from walking.",
        "Eurostat-i i pyeti punonjësit më 2017 si e kalojnë pjesën më të madhe të kohës së punës. Një në pesë në BE tha në këmbë. Pjesa ndryshon shumë mes vendeve, dhe pyetja nuk e ndan qëndrimin në një vend nga ecja.",
        "Eurostat fragte 2017, womit Beschäftigte den größten Teil ihrer Arbeitszeit verbringen. Jede fünfte Person in der EU sagte: im Stehen. Der Anteil schwankt stark zwischen Ländern, und die Frage trennt Stehen auf einer Stelle nicht vom Gehen."),
      blocks: [
        { type: "hbars", max: 50, source: ["sitting-euosha-2021"],
          label: x("Share of workers who spend most of their working time standing, selected countries (Eurostat, 2017)", "Pjesa e punonjësve që e kalojnë pjesën më të madhe të kohës së punës në këmbë, disa vende (Eurostat, 2017)", "Anteil der Beschäftigten, die den Großteil ihrer Arbeitszeit stehen, ausgewählte Länder (Eurostat, 2017)"),
          items: [
            { k: x("Spain", "Spanja", "Spanien"), v: 43.1, n: x("43.1%", "43,1%", "43,1 %") },
            { k: x("Italy", "Italia", "Italien"), v: 28.5, n: x("28.5%", "28,5%", "28,5 %") },
            { k: x("EU-28", "BE-28", "EU-28"), v: 19.9, n: x("19.9%", "19,9%", "19,9 %"), alert: true },
            { k: x("Germany", "Gjermania", "Deutschland"), v: 11.3, n: x("11.3%", "11,3%", "11,3 %") },
            { k: x("Netherlands", "Holanda", "Niederlande"), v: 9.8, n: x("9.8%", "9,8%", "9,8 %") },
          ] },
        { type: "rows", compact: true, items: [
          { h: x("Green", "E gjelbër", "Grün"), p: x("at most 1 hour at a stretch and 4 hours a day on one spot", "jo më shumë se 1 orë pa ndërprerje dhe 4 orë në ditë në një vend", "höchstens 1 Stunde am Stück und 4 Stunden am Tag auf einer Stelle") },
          { h: x("Amber", "E verdhë", "Gelb"), p: x("one of the two exceeded: action recommended", "njëri nga të dy kalohet: rekomandohet veprim", "eine der beiden Grenzen überschritten: Maßnahmen empfohlen") },
          { h: x("Red", "E kuqe", "Rot"), p: x("both exceeded: direct action required", "të dy kalohen: kërkohet veprim i menjëhershëm", "beide überschritten: sofortiges Handeln nötig") },
        ] },
      ],
      note: x(
        "Eurostat 2017 as reported by EU-OSHA (2021), table 1; the EU figure is an estimate. The zones are the Dutch ergonomic guideline as Waters & Dick (2015) describe it. For sitting, the Cochrane authors advise thigh-worn sensors over self-reports. Heat at work is in No. 84.",
        "Eurostat 2017 siç e jep EU-OSHA (2021), tabela 1; shifra e BE-së është vlerësim. Zonat janë udhëzimi ergonomik holandez siç e përshkruajnë Waters & Dick (2015). Për ndenjjen, autorët e Cochrane këshillojnë sensorë në kofshë në vend të vetëdeklarimeve. Nxehtësia në punë është te Nr. 84.",
        "Eurostat 2017 nach EU-OSHA (2021), Tabelle 1; der EU-Wert ist eine Schätzung. Die Zonen sind die niederländische Ergonomie-Leitlinie, wie Waters & Dick (2015) sie beschreiben. Für das Sitzen raten die Cochrane-Autoren zu Sensoren am Oberschenkel statt Selbstauskünften. Hitze bei der Arbeit steht in Nr. 84."),
      source: ["sitting-euosha-2021", "sitting-waters-2015", "sitting-shrestha-2018"],
    },
    {
      id: "tool", tool: "/tools/risk-assessment/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The posture check", "Kontrolli i qëndrimit", "Der Haltungs-Check"), x("for one workstation", "për një vend pune", "für einen Arbeitsplatz")],
      lead: x(
        "One card per workstation, filled in with the person who works there. The Risk Assessment tool lists static work and forced postures under physical load, with standing for hours at the front desk as an example; each finding goes there, rated, with an owner.",
        "Një kartë për çdo vend pune, e plotësuar me personin që punon aty. Mjeti Risk Assessment e rendit punën statike dhe qëndrimet e detyruara te ngarkesa fizike, me qëndrimin për orë në recepsion si shembull; çdo gjetje futet aty, e vlerësuar, me një përgjegjës.",
        "Eine Karte je Arbeitsplatz, ausgefüllt mit der Person, die dort arbeitet. Das Werkzeug Risk Assessment führt statische Arbeit und Zwangshaltungen unter körperlicher Belastung, mit stundenlangem Stehen an der Rezeption als Beispiel; jeder Befund kommt dorthin, bewertet, mit einer verantwortlichen Person."),
      blocks: [
        { type: "form", items: [
          { h: x("The longest stretch", "Pjesa më e gjatë", "Der längste Block"), hint: x("minutes on one spot without walking or sitting; over 60?", "minuta në një vend pa ecur ose pa u ulur; mbi 60?", "Minuten auf einer Stelle ohne Gehen oder Sitzen; über 60?") },
          { h: x("The day's total", "Shuma e ditës", "Die Tagessumme"), hint: x("hours standing, and hours sitting at a screen; over 4?", "orë në këmbë, dhe orë ulur para ekranit; mbi 4?", "Stunden im Stehen und Stunden am Bildschirm im Sitzen; über 4?") },
          { h: x("A seat", "Një ndenjëse", "Eine Sitzgelegenheit"), hint: x("does the work allow sitting at times? then a seat or perch here or nearby", "a lejon puna të ulesh herë pas here? atëherë një ndenjëse ose stol këtu ose afër", "lässt die Arbeit zeitweise Sitzen zu? dann Sitz oder Stehhilfe hier oder nah") },
          { h: x("Feet and floor", "Këmbët dhe dyshemeja", "Füße und Boden"), hint: x("hard floor or mat with slanted edges, footrest or rail, shoes", "dysheme e fortë apo tapet me buzë të pjerrëta, mbështetëse ose shufër, këpucët", "harter Boden oder Matte mit schrägen Kanten, Fußstütze oder Stange, Schuhe") },
          { h: x("A reason to move", "Një arsye për të lëvizur", "Ein Grund, sich zu bewegen"), hint: x("a task away from the spot or screen at least every 30 minutes", "një detyrë larg vendit ose ekranit të paktën çdo 30 minuta", "eine Aufgabe weg von Platz oder Bildschirm mindestens alle 30 Minuten") },
          { h: x("Who needs more", "Kush ka nevojë për më shumë", "Wer mehr braucht"), hint: x("pregnancy, back or knee problems, older workers: asked, adjusted, dated", "shtatzënia, probleme shpine ose gjuri, punonjës më të moshuar: pyetur, përshtatur, me datë", "Schwangerschaft, Rücken- oder Knieprobleme, Ältere: gefragt, angepasst, datiert") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, not legal advice, built on the limits in EU-OSHA (2021), the seat rule in Annex 3.3(2) of the Arbeitsstättenverordnung and Waters & Dick (2015). It has not been tested. Standing only for appearance, which EU-OSHA names, deserves its own line.",
        "Karta është propozim i redaksisë, jo këshillë ligjore, e ndërtuar mbi kufijtë e EU-OSHA-s (2021), rregullin për ndenjëset në shtojcën 3.3(2) të Arbeitsstättenverordnung dhe Waters & Dick (2015). Nuk është provuar. Qëndrimi në këmbë vetëm për pamje, që e përmend EU-OSHA, meriton një rresht më vete.",
        "Die Karte ist ein Vorschlag der Redaktion, keine Rechtsberatung, gestützt auf die Grenzen der EU-OSHA (2021), die Sitzregel in Anhang 3.3 Abs. 2 der Arbeitsstättenverordnung und Waters & Dick (2015). Sie ist nicht geprüft. Stehen nur des Eindrucks wegen, das die EU-OSHA nennt, verdient eine eigene Zeile."),
      source: ["sitting-euosha-2021", "sitting-arbstaettv", "sitting-waters-2015"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
