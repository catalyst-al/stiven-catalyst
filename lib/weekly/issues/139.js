// Management Review, No. 139: Older workers, what age does to performance: the truck plant where errors were counted for
// four years, what falls, holds and grows with age, why the method changes the answer, and more people working into
// their sixties. Block: People. Facts and their sources: docs/revista/management-review-nr-139.md. Read in full:
// Börsch-Supan & Weiss, "Productivity and age: Evidence from work teams at the assembly line" (the 2013 working paper,
// Maastricht GSBE RM/13/029, with its appendices; the 2016 journal version was not read), Skirbekk (2004), Vienna
// Yearbook of Population Research (the whole survey), Karanika-Murray et al. (2024), Work, Aging and Retirement (open
// access, the whole article), and Eurostat's employment rates by age (lfsa_ergan, data of 10 December 2026). Not used:
// Ng & Feldman (2008), closed; Pekkarinen & Uusitalo (IZA DP 6909), which did not open. The learning curve is in
// No. 103, onboarding in No. 24, working while sick in No. 129: not repeated.
import { x } from "../common.js";

const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);
// Thousands: "3,824" in English, "3.824" in Albanian and German.
const th = (n) => x(n, n.replace(",", "."), n.replace(",", "."));

export default {
  number: 139,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Older workers:", "Punonjësit më të moshuar:", "Ältere Beschäftigte:"), x("what age does to performance", "çfarë i bën mosha rendimentit", "was das Alter mit der Leistung macht")],
  sub: x(
    "A truck plant where errors were counted for four years, what falls, holds and grows with age, more slips but fewer serious errors, why the method changes the answer, more people working into their sixties, and questions for a mixed-age team.",
    "Një fabrikë kamionësh ku gabimet u numëruan katër vjet, çfarë bie, çfarë mbetet dhe çfarë rritet me moshën, më shumë gabime të vogla por më pak të rënda, pse metoda e ndryshon përgjigjen, më shumë njerëz në punë edhe pas të gjashtëdhjetave, dhe pyetje për një ekip me disa breza.",
    "Ein Lkw-Werk, in dem vier Jahre lang Fehler gezählt wurden, was mit dem Alter sinkt, bleibt und wächst, mehr kleine, aber weniger schwere Fehler, warum die Methode die Antwort ändert, mehr Menschen in Arbeit nach 60 und Fragen für ein altersgemischtes Team."),
  seo: x(
    "Older workers and performance: a truck plant with no decline up to 60, what falls and holds with age, why methods disagree, and work after 60.",
    "Punonjësit më të moshuar dhe rendimenti: pa rënie deri në 60 vjeç në një fabrikë, çfarë bie e çfarë mbetet, pse metodat ndryshojnë.",
    "Ältere Beschäftigte und Leistung: kein Rückgang bis 60 in einem Lkw-Werk, was sinkt und bleibt, warum Methoden sich widersprechen."),
  feature: x(
    "On a German truck assembly line, errors were counted for four years and linked to the age of the teams that made them. Up to at least 60, older workers were not less productive: they made slightly more small errors and far fewer serious ones. Issue 139 shows what falls, holds and grows with age, why ratings, output and firm data disagree, how many people now work into their sixties, and ends with questions for a mixed-age team.",
    "Në një linjë montimi kamionësh në Gjermani, gabimet u numëruan katër vjet dhe u lidhën me moshën e ekipeve që i bënë. Deri të paktën në 60 vjeç, të moshuarit nuk ishin më pak produktivë: bënë pak më shumë gabime të vogla dhe shumë më pak të rënda. Numri 139 tregon çfarë bie, çfarë mbetet dhe çfarë rritet me moshën, pse vlerësimet, prodhimi dhe të dhënat e firmave nuk pajtohen, sa njerëz punojnë sot edhe pas të gjashtëdhjetave, dhe mbyllet me pyetje për një ekip me disa breza.",
    "An einem deutschen Lkw-Montageband wurden vier Jahre lang Fehler gezählt und dem Alter der Teams zugeordnet, die sie machten. Bis mindestens 60 waren Ältere nicht weniger produktiv: Sie machten etwas mehr kleine und weit weniger schwere Fehler. Ausgabe 139 zeigt, was mit dem Alter sinkt, bleibt und wächst, warum Bewertungen, Output und Betriebsdaten sich widersprechen, wie viele heute nach 60 arbeiten, und endet mit Fragen für ein altersgemischtes Team."),
  figure: { n: x("60", "60", "60"), by: "Börsch-Supan & Weiss, 2013", t: x(
    "years: the age up to which productivity did not fall on a German truck assembly line, measured by the errors teams made over four years.",
    "vjeç: mosha deri në të cilën rendimenti nuk ra në një linjë montimi kamionësh në Gjermani, i matur me gabimet që bënë ekipet gjatë katër vjetëve.",
    "Jahre: das Alter, bis zu dem die Produktivität an einem deutschen Lkw-Montageband nicht sank, gemessen an den Fehlern der Teams über vier Jahre.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("A truck plant that counted errors", "Një fabrikë kamionësh që numëroi gabimet", "Ein Lkw-Werk, das Fehler zählte") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("More slips, fewer serious errors", "Më shumë gabime të vogla, më pak të rënda", "Mehr kleine, weniger schwere Fehler") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Questions for a mixed-age team", "Pyetje për një ekip me disa breza", "Fragen für ein altersgemischtes Team") },
  ],
  sources: ["older-boersch-supan-2013", "older-eurostat-2026", "older-skirbekk-2004", "older-karanika-murray-2024"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Many managers carry a picture of the older worker: slower, less keen to learn, counting the days to retirement. Europe is ageing and more people now work into their sixties, so the picture costs more each year. This issue asks what the data say about age and performance, and why studies of the same question disagree.",
        "Shumë menaxherë mbajnë në mendje një tablo të punonjësit të moshuar: më i ngadaltë, pa dëshirë për të mësuar, që numëron ditët deri në pension. Evropa po plaket dhe më shumë njerëz punojnë sot edhe pas të gjashtëdhjetave, ndaj kjo tablo kushton më shumë çdo vit. Ky numër pyet çfarë thonë të dhënat për moshën dhe rendimentin, dhe pse studimet për të njëjtën pyetje nuk pajtohen.",
        "Viele Führungskräfte tragen ein Bild des älteren Beschäftigten mit sich: langsamer, weniger lernwillig, zählt die Tage bis zur Rente. Europa altert, und mehr Menschen arbeiten heute über 60 hinaus, also kostet das Bild jedes Jahr mehr. Diese Ausgabe fragt, was die Daten über Alter und Leistung sagen und warum Studien zur selben Frage sich widersprechen."),
      body: x(
        "In a German truck plant, errors counted over four years did not rise with age up to at least 60; older workers made slightly more small errors and far fewer serious ones. Experience made up for what age took. Reviews of the research find that speed and reasoning fall from midlife while knowledge holds, and the method of measuring changes the answer. In the EU, 55% of people aged 60 to 64 were in work in 2025, against 28% in 2010.",
        "Në një fabrikë kamionësh në Gjermani, gabimet e numëruara gjatë katër vjetëve nuk u rritën me moshën deri të paktën në 60 vjeç; të moshuarit bënë pak më shumë gabime të vogla dhe shumë më pak të rënda. Përvoja e ktheu atë që mori mosha. Përmbledhjet e kërkimit gjejnë se shpejtësia dhe arsyetimi bien që nga mosha e mesme, ndërsa njohuritë mbeten, dhe mënyra e matjes e ndryshon përgjigjen. Në BE, 55% e njerëzve 60 deri 64 vjeç punonin më 2025, kundrejt 28% më 2010.",
        "In einem deutschen Lkw-Werk stiegen die über vier Jahre gezählten Fehler bis mindestens 60 nicht mit dem Alter; Ältere machten etwas mehr kleine und weit weniger schwere Fehler. Erfahrung glich aus, was das Alter nahm. Überblicksarbeiten finden, dass Tempo und schlussfolgerndes Denken ab der Lebensmitte sinken, Wissen aber bleibt, und die Messmethode ändert die Antwort. In der EU arbeiteten 2025 55 % der 60- bis 64-Jährigen, 2010 waren es 28 %."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("A truck plant", "Një fabrikë kamionësh", "Ein Lkw-Werk,"), x("that counted errors", "që numëroi gabimet", "das Fehler zählte")],
      lead: x(
        "Axel Börsch-Supan and Matthias Weiss chose a place where age should hurt: an assembly line in southern Germany, where trucks move at a fixed pace and the work asks for strength and agility. Output there cannot vary, so they measured what can: the errors found at the end of the line, weighted by the cost of fixing them.",
        "Axel Börsch-Supan dhe Matthias Weiss zgjodhën një vend ku mosha duhej të dëmtonte: një linjë montimi në jug të Gjermanisë, ku kamionët lëvizin me ritëm të caktuar dhe puna kërkon forcë dhe shkathtësi. Prodhimi atje nuk mund të ndryshojë, ndaj ata matën atë që ndryshon: gabimet e gjetura në fund të linjës, të peshuara me koston e ndreqjes.",
        "Axel Börsch-Supan und Matthias Weiss wählten einen Ort, an dem das Alter schaden müsste: ein Montageband in Süddeutschland, an dem die Lkw in festem Takt laufen und die Arbeit Kraft und Geschick verlangt. Der Output kann dort nicht schwanken, also maßen sie, was schwankt: die Fehler bei der Endkontrolle, gewichtet nach den Kosten ihrer Behebung."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: th("3,824"), t: x("workers in 100 teams, observed on 973 work days from 2003 to 2006", "punonjës në 100 ekipe, të ndjekur në 973 ditë pune nga 2003 deri 2006", "Beschäftigte in 100 Teams, beobachtet an 973 Arbeitstagen von 2003 bis 2006") },
          { n: x("60", "60", "60"), t: x("the age up to which they found no fall in productivity", "mosha deri në të cilën nuk gjetën rënie të rendimentit", "das Alter, bis zu dem sie keinen Rückgang der Produktivität fanden") },
        ] },
        { type: "p", text: x(
          "Teams changed from day to day as people were ill, on holiday or taking time off, and nobody planned these gaps. So the authors could compare the same team with older and younger members on different days, and the same worker over four years. On average, the weighted errors linked to a worker fell with age up to 65; the estimate is precise up to 60.",
          "Ekipet ndryshonin nga dita në ditë, sepse njerëzit ishin të sëmurë, me pushime ose merrnin ditë të lira, dhe askush nuk i planifikonte këto boshllëqe. Kështu autorët mund të krahasonin të njëjtin ekip me anëtarë më të moshuar e më të rinj në ditë të ndryshme, dhe të njëjtin punonjës gjatë katër vjetëve. Mesatarisht, gabimet e peshuara që lidheshin me një punonjës ranë me moshën deri në 65; vlerësimi është i saktë deri në 60.",
          "Die Teams wechselten von Tag zu Tag, weil Leute krank, im Urlaub oder im Freizeitausgleich waren, und niemand plante diese Lücken. So konnten die Autoren dasselbe Team an verschiedenen Tagen mit älteren und jüngeren Mitgliedern vergleichen und denselben Beschäftigten über vier Jahre. Im Schnitt sanken die einem Beschäftigten zugeordneten gewichteten Fehler mit dem Alter bis 65; genau ist die Schätzung bis 60.") },
        { type: "callout", reading: true, text: x(
          "The plant was picked to stack the cards against older workers. They did not lose.",
          "Fabrika u zgjodh që letrat të ishin kundër të moshuarve. Ata nuk humbën.",
          "Das Werk wurde gewählt, damit die Karten gegen die Älteren standen. Sie verloren nicht.") },
      ],
      note: x(
        "Börsch-Supan & Weiss (2013 working paper; journal version 2016), sections 2–4 and appendix B: 8,564 errors, weights from 5 to 95. About 5% of the workers were over 55. Errors are tied to teams, not persons: the works council allowed only an anonymised link. One plant; pay there did not depend on effort.",
        "Börsch-Supan & Weiss (punimi i 2013-s; versioni në revistë 2016), seksionet 2–4 dhe shtojca B: 8.564 gabime, pesha nga 5 deri 95. Rreth 5% e punonjësve ishin mbi 55 vjeç. Gabimet lidhen me ekipet, jo me personat: këshilli i punonjësve lejoi vetëm një lidhje anonime. Një fabrikë e vetme; paga atje nuk varej nga përpjekja.",
        "Börsch-Supan & Weiss (Arbeitspapier 2013; Zeitschriftenfassung 2016), Abschnitte 2–4 und Anhang B: 8.564 Fehler, Gewichte von 5 bis 95. Rund 5 % der Beschäftigten waren über 55. Fehler gehören zu Teams, nicht zu Personen: Der Betriebsrat erlaubte nur eine anonymisierte Verknüpfung. Ein Werk; der Lohn hing dort nicht von der Anstrengung ab."),
      source: ["older-boersch-supan-2013"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("More people work", "Më shumë njerëz punojnë", "Mehr Menschen arbeiten"), x("into their sixties", "edhe pas të 60-ave", "über 60 hinaus")],
      lead: x(
        "Across the EU, the share of people aged 60 to 64 in work almost doubled between 2010 and 2025, a far steeper rise than for working age as a whole. The question of age and performance now concerns more than half of that age group, and every team that works beside them.",
        "Në gjithë BE-në, pjesa e njerëzve 60 deri 64 vjeç që punojnë pothuajse u dyfishua mes 2010 dhe 2025, një rritje shumë më e fortë se për moshën e punës në tërësi. Pyetja e moshës dhe rendimentit prek sot më shumë se gjysmën e këtij grupmoshe, dhe çdo ekip që punon pranë tyre.",
        "In der EU hat sich der Anteil der 60- bis 64-Jährigen in Arbeit zwischen 2010 und 2025 fast verdoppelt, ein weit steilerer Anstieg als im Erwerbsalter insgesamt. Die Frage nach Alter und Leistung betrifft heute mehr als die Hälfte dieser Altersgruppe und jedes Team, das neben ihr arbeitet."),
      blocks: [
        { type: "dumbbell", from: "2010", to: "2025", min: 20, max: 90, rowH: 28, source: ["older-eurostat-2026"],
          label: x("Employment rate by age, % of the age group, EU-27 and Germany (Eurostat, 2026)", "Shkalla e punësimit sipas moshës, % e grupmoshës, BE-27 dhe Gjermania (Eurostat, 2026)", "Erwerbstätigenquote nach Alter, % der Altersgruppe, EU-27 und Deutschland (Eurostat, 2026)"),
          rows: [
            { k: x("EU, 20–64", "BE, 20–64", "EU, 20–64"), a: 67.8, an: pcd("67.8"), b: 76.1, bn: pcd("76.1") },
            { k: x("EU, 55–59", "BE, 55–59", "EU, 55–59"), a: 59.5, an: pcd("59.5"), b: 77.3, bn: pcd("77.3") },
            { k: x("EU, 60–64", "BE, 60–64", "EU, 60–64"), a: 28.4, an: pcd("28.4"), b: 55.0, bn: pcd("55.0"), alert: true },
            { k: x("Germany, 60–64", "Gjermania, 60–64", "Deutschland, 60–64"), a: 41.1, an: pcd("41.1"), b: 67.6, bn: pcd("67.6") },
          ] },
        { type: "p", text: x(
          "Germany is ahead: two in three people aged 60 to 64 were in work in 2025. Among those aged 55 to 59 the rate was 83%, above the 81% for all people aged 20 to 64.",
          "Gjermania është përpara: dy në tre njerëz 60 deri 64 vjeç punonin më 2025. Te ata 55 deri 59 vjeç shkalla ishte 83%, mbi 81% të të gjithë njerëzve 20 deri 64 vjeç.",
          "Deutschland liegt vorn: Zwei von drei 60- bis 64-Jährigen waren 2025 erwerbstätig. Bei den 55- bis 59-Jährigen lag die Quote bei 83 %, über den 81 % aller 20- bis 64-Jährigen.") },
        { type: "callout", reading: true, text: x(
          "The older worker is no longer the exception to be managed. On many teams, they are the experienced core.",
          "Punonjësi i moshuar nuk është më përjashtimi që duhet menaxhuar. Në shumë ekipe, ai është bërthama me përvojë.",
          "Der ältere Beschäftigte ist nicht mehr die Ausnahme, die man verwaltet. In vielen Teams ist er der erfahrene Kern.") },
      ],
      note: x(
        "Eurostat, Labour Force Survey, table lfsa_ergan: the share of people in work of all people in the age group, annual averages, data updated 10 December 2026. Breaks in series: EU 2021, Germany 2010–12 and 2020–21. The ages are those of the survey, not of retirement rules.",
        "Eurostat, Anketa e Forcave të Punës, tabela lfsa_ergan: pjesa e të punësuarve mbi të gjithë njerëzit e grupmoshës, mesatare vjetore, të dhëna të përditësuara më 10 dhjetor 2026. Ndërprerje në seri: BE 2021, Gjermania 2010–12 dhe 2020–21. Moshat janë ato të anketës, jo të rregullave të pensionit.",
        "Eurostat, Arbeitskräfteerhebung, Tabelle lfsa_ergan: Anteil der Erwerbstätigen an allen Menschen der Altersgruppe, Jahresdurchschnitte, Daten aktualisiert am 10. Dezember 2026. Zeitreihenbrüche: EU 2021, Deutschland 2010–12 und 2020–21. Die Altersgruppen sind die der Erhebung, nicht der Rentenregeln."),
      source: ["older-eurostat-2026"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("What falls,", "Çfarë bie,", "Was sinkt,"), x("what holds, what grows", "çfarë mbetet, çfarë rritet", "was bleibt, was wächst")],
      lead: x(
        "In 2004 Vegard Skirbekk surveyed the research on age and individual productivity. Abilities do not age together: those that handle new material fast decline from some point in adulthood, those built on knowledge stay high until late. Experience adds, but only for a while.",
        "Më 2004 Vegard Skirbekk përmblodhi kërkimin për moshën dhe rendimentin individual. Aftësitë nuk plaken njëherësh: ato që përpunojnë shpejt gjëra të reja bien nga një pikë e moshës së rritur, ato që mbështeten te njohuritë mbeten të larta deri vonë. Përvoja shton, por vetëm për një kohë.",
        "2004 fasste Vegard Skirbekk die Forschung zu Alter und individueller Produktivität zusammen. Fähigkeiten altern nicht gemeinsam: Was neuen Stoff schnell verarbeitet, sinkt ab einem Punkt im Erwachsenenalter, was auf Wissen beruht, bleibt lange hoch. Erfahrung hilft, aber nur eine Zeit lang."),
      blocks: [
        { type: "lists", cols: [
          { h: x("Falls", "Bie", "Sinkt"), items: [
            x("speed and reasoning, clearly by 50", "shpejtësia dhe arsyetimi, qartë deri në 50", "Tempo und Schlussfolgern, deutlich bis 50"),
            x("memory for recent events", "kujtesa e ngjarjeve të fundit", "Gedächtnis für Erlebtes"),
            x("solving problems of a new kind", "zgjidhja e problemeve të një lloji të ri", "Lösen neuartiger Probleme"),
          ] },
          { h: x("Holds", "Mbetet", "Bleibt"), accent: true, items: [
            x("vocabulary and verbal skills", "fjalori dhe aftësitë gjuhësore", "Wortschatz und Sprache"),
            x("practical know-how", "dija praktike e punës", "praktisches Können"),
            x("speed made up by method, as in older typists", "shpejtësia e kompensuar me metodë, si te daktilografistët e moshuar", "Tempo, durch Methode ausgeglichen, wie bei älteren Schreibkräften"),
          ] },
          { h: x("Grows, then levels", "Rritet, pastaj ndalet", "Wächst, dann flach"), items: [
            x("job experience: gains for 3.8 years in Finnish factories", "përvoja në punë: fitim për 3,8 vjet në fabrikat finlandeze", "Berufserfahrung: Zugewinn 3,8 Jahre lang in finnischen Fabriken"),
            x("expertise in strategic tasks: about 10 years", "mjeshtëria në detyra strategjike: rreth 10 vjet", "Expertise bei strategischen Aufgaben: etwa 10 Jahre"),
            x("handling problems that come rarely", "zgjidhja e problemeve që vijnë rrallë", "Umgang mit seltenen Problemen"),
          ] },
        ] },
        { type: "p", text: x(
          "So the same person can lose speed and gain judgement in the same years. Skirbekk expects the largest losses where problem solving, learning and speed count, and a fairly high level where experience and verbal skills matter more.",
          "Pra, i njëjti njeri mund të humbasë shpejtësi dhe të fitojë gjykim në të njëjtat vite. Skirbekk pret humbjet më të mëdha aty ku vlejnë zgjidhja e problemeve, të mësuarit dhe shpejtësia, dhe një nivel mjaft të lartë aty ku vlejnë më shumë përvoja dhe aftësitë gjuhësore.",
          "Derselbe Mensch kann also in denselben Jahren Tempo verlieren und Urteilskraft gewinnen. Skirbekk erwartet die größten Verluste, wo Problemlösen, Lernen und Tempo zählen, und ein recht hohes Niveau, wo Erfahrung und Sprache wichtiger sind.") },
      ],
      note: x(
        "Skirbekk (2004), sections 2, 3 and 8; the studies as he reports them: Verhaegen & Salthouse (1997, 91 studies), Salthouse (1984), Ilmakunnas et al. (1999), Ericsson & Lehmann (1996). Cross-sectional data put the peak younger than data that follow the same people. The learning curve is in No. 103.",
        "Skirbekk (2004), seksionet 2, 3 dhe 8; studimet siç i raporton ai: Verhaegen & Salthouse (1997, 91 studime), Salthouse (1984), Ilmakunnas et al. (1999), Ericsson & Lehmann (1996). Të dhënat e një çasti e vendosin kulmin më herët se të dhënat që ndjekin të njëjtët njerëz. Kurba e të mësuarit është te Nr. 103.",
        "Skirbekk (2004), Abschnitte 2, 3 und 8; die Studien so, wie er sie wiedergibt: Verhaegen & Salthouse (1997, 91 Studien), Salthouse (1984), Ilmakunnas et al. (1999), Ericsson & Lehmann (1996). Querschnittsdaten legen den Gipfel früher als Daten, die dieselben Menschen begleiten. Die Lernkurve steht in Nr. 103."),
      source: ["older-skirbekk-2004"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("More slips,", "Më shumë gabime të vogla,", "Mehr kleine,"), x("fewer serious errors", "më pak të rënda", "weniger schwere Fehler")],
      lead: x(
        "The truck plant study split errors into how often they happen and how bad they are. Older workers made slightly more errors, but much less severe ones. Severe errors cost most to fix, so on the weighted measure older workers came out ahead.",
        "Studimi i fabrikës së kamionëve i ndau gabimet sipas sa shpesh ndodhin dhe sa të rënda janë. Të moshuarit bënë pak më shumë gabime, por shumë më pak të rënda. Gabimet e rënda kushtojnë më shumë për t'u ndrequr, ndaj në masën e peshuar të moshuarit dolën përpara.",
        "Die Studie im Lkw-Werk teilte die Fehler danach, wie oft sie vorkommen und wie schwer sie sind. Ältere machten etwas mehr Fehler, aber viel weniger schwere. Schwere Fehler kosten am meisten, also lagen Ältere beim gewichteten Maß vorn."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("How often", "Sa shpesh", "Wie oft"), p: x("rises with age, but only three of nine age bands are significant", "rritet me moshën, por vetëm tre nga nëntë grupmoshat janë domethënëse", "steigt mit dem Alter, aber nur drei von neun Altersstufen sind signifikant") },
          { h: x("How severe", "Sa rëndë", "Wie schwer"), p: x("falls with age, explained mostly by age, hardly by the conditions of the day", "bie me moshën, e shpjeguar kryesisht nga mosha, pak nga kushtet e ditës", "sinkt mit dem Alter, erklärt vor allem durch das Alter, kaum durch die Bedingungen des Tages") },
          { h: x("Experience", "Përvoja", "Erfahrung"), p: x("at equal age, teams with longer tenure make fewer weighted errors; at equal tenure, older teams make more", "në moshë të njëjtë, ekipet me më shumë vjet në fabrikë bëjnë më pak gabime të peshuara; me të njëjtat vite, ekipet më të moshuara bëjnë më shumë", "bei gleichem Alter machen Teams mit längerer Betriebszugehörigkeit weniger gewichtete Fehler; bei gleicher Zugehörigkeit machen ältere mehr") },
          { h: x("Short cycles", "Ciklet e shkurtra", "Kurze Takte"), p: x("cycles of 2 to 12 minutes: older teams cope a little worse with short ones; the effect is tiny", "cikle nga 2 deri 12 minuta: ekipet më të moshuara përballojnë pak më keq ato të shkurtrat; efekti është shumë i vogël", "Takte von 2 bis 12 Minuten: Ältere kommen mit kurzen etwas schlechter zurecht; der Effekt ist winzig") },
          { h: x("Hot days", "Ditët e nxehta", "Heiße Tage"), p: x("above 30 °C and 70% humidity, older workers' productivity fell, younger workers' rose", "mbi 30 °C dhe 70% lagështi, rendimenti i të moshuarve ra, i të rinjve u rrit", "über 30 °C und 70 % Luftfeuchte sank die Produktivität der Älteren, die der Jüngeren stieg") },
        ] },
        { type: "callout", reading: true, text: x(
          "Age took something away. What the workers learned in the plant gave it back.",
          "Mosha mori diçka. Ajo që punonjësit mësuan në fabrikë e ktheu.",
          "Das Alter nahm etwas weg. Was die Beschäftigten im Werk lernten, gab es zurück.") },
      ],
      note: x(
        "Börsch-Supan & Weiss (2013), table 2 and section 4.2. In the authors' reading, older workers know which severe errors to avoid when things go wrong. Workers who could not build up experience in the plant lost productivity with age. The hall got air conditioning after 2006.",
        "Börsch-Supan & Weiss (2013), tabela 2 dhe seksioni 4.2. Sipas leximit të autorëve, të moshuarit dinë cilat gabime të rënda duhen shmangur kur gjërat shkojnë keq. Punonjësit që nuk arritën të mblidhnin përvojë në fabrikë humbën rendiment me moshën. Salla u pajis me ajër të kondicionuar pas 2006-s.",
        "Börsch-Supan & Weiss (2013), Tabelle 2 und Abschnitt 4.2. Nach Lesart der Autoren wissen Ältere, welche schweren Fehler sie vermeiden müssen, wenn etwas schiefläuft. Wer im Werk keine Erfahrung aufbauen konnte, verlor mit dem Alter an Produktivität. Die Halle bekam nach 2006 eine Klimaanlage."),
      source: ["older-boersch-supan-2013"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("The method", "Metoda", "Die Methode"), x("changes the answer", "e ndryshon përgjigjen", "ändert die Antwort")],
      lead: x(
        "Studies disagree partly because they measure different things: supervisors rate, piece rates count output, firm data estimate what each age group adds, surveys ask the worker. Each has its own bias, and the older people still at work are those who did not leave.",
        "Studimet nuk pajtohen pjesërisht sepse matin gjëra të ndryshme: eprorët vlerësojnë, puna me copë numëron prodhimin, të dhënat e firmave vlerësojnë sa shton çdo grupmoshë, anketat pyesin vetë punonjësin. Secila ka anshmërinë e vet, dhe të moshuarit që janë ende në punë janë ata që nuk u larguan.",
        "Studien widersprechen sich auch, weil sie Verschiedenes messen: Vorgesetzte bewerten, Akkord zählt Output, Betriebsdaten schätzen, was jede Altersgruppe beiträgt, Umfragen fragen die Beschäftigten selbst. Jede Methode hat ihre Verzerrung, und die Älteren, die noch arbeiten, sind die, die nicht gegangen sind."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Supervisor ratings", "Vlerësimi i eprorit", "Vorgesetztenurteil"), p: x("little or no link with age across 96 studies; ratings may reward loyalty", "pak ose aspak lidhje me moshën në 96 studime; vlerësimi mund të shpërblejë besnikërinë", "kaum oder kein Zusammenhang mit dem Alter in 96 Studien; Urteile belohnen womöglich Treue") },
          { h: x("Output, piece rates", "Prodhimi, puna me copë", "Output, Akkord"), p: x("often lower when older; a US study of 1957 found end-of-career falls of 14% in footwear and 17% in furniture", "shpesh më i ulët në moshë; një studim amerikan i 1957-s gjeti rënie në fund të karrierës 14% te këpucët dhe 17% te mobiljet", "oft niedriger im Alter; eine US-Studie von 1957 fand am Karriereende 14 % weniger bei Schuhen und 17 % bei Möbeln") },
          { h: x("Firm data", "Të dhënat e firmave", "Betriebsdaten"), p: x("mostly an inverted U: highest in the 30s and 40s, lower after 50, while pay is higher", "kryesisht një U e përmbysur: më e larta në të 30-at dhe 40-at, më e ulët pas 50, ndërsa paga është më e lartë", "meist ein umgekehrtes U: am höchsten in den 30ern und 40ern, niedriger nach 50, bei höherem Lohn") },
          { h: x("Errors in a team", "Gabimet në ekip", "Fehler im Team"), p: x("no decline up to 60 on the truck assembly line", "asnjë rënie deri në 60 vjeç në linjën e kamionëve", "kein Rückgang bis 60 am Lkw-Montageband") },
          { h: x("Self-report", "Vetëvlerësimi", "Selbstauskunft"), p: x("903 local government staff in Britain, 2014: no link between age and core task proficiency", "903 punonjës të një administrate vendore në Britani, 2014: asnjë lidhje mes moshës dhe zotësisë në detyrat kryesore", "903 Beschäftigte einer britischen Kommunalverwaltung, 2014: kein Zusammenhang zwischen Alter und Kernaufgaben") },
        ] },
        { type: "callout", reading: true, text: x(
          "Before believing a number about older workers, ask who was left out of it.",
          "Para se t'i besosh një shifre për punonjësit e moshuar, pyet kush mbeti jashtë saj.",
          "Bevor Sie einer Zahl über Ältere glauben, fragen Sie, wer nicht darin vorkommt.") },
      ],
      note: x(
        "Rows 1–3 as Skirbekk (2004) reports them: McEvoy & Cascio (1989), US Department of Labor (1957), matched employer-employee studies. Then Börsch-Supan & Weiss (2013) and Karanika-Murray et al. (2024); in the last, initiative fell until 40 and again from 55, but rose after 44 in complex jobs.",
        "Rreshtat 1–3 siç i raporton Skirbekk (2004): McEvoy & Cascio (1989), Departamenti i Punës i SHBA-së (1957), studime me të dhëna të lidhura punëdhënës-punonjës. Pastaj Börsch-Supan & Weiss (2013) dhe Karanika-Murray et al. (2024); te ky i fundit, nisma ra deri në 40 dhe sërish nga 55, por u rrit pas 44 në punët komplekse.",
        "Zeilen 1–3 so, wie Skirbekk (2004) sie wiedergibt: McEvoy & Cascio (1989), US-Arbeitsministerium (1957), verknüpfte Arbeitgeber-Arbeitnehmer-Daten. Dann Börsch-Supan & Weiss (2013) und Karanika-Murray et al. (2024); dort sank Eigeninitiative bis 40 und wieder ab 55, stieg aber nach 44 in komplexen Tätigkeiten."),
      source: ["older-skirbekk-2004", "older-boersch-supan-2013", "older-karanika-murray-2024"],
    },
    {
      id: "tool", tool: "/tools/skills-matrix/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Questions for", "Pyetje për", "Fragen für ein"), x("a mixed-age team", "një ekip me disa breza", "altersgemischtes Team")],
      lead: x(
        "Six questions about the work, not the birth year. Skills Matrix records who can do which task at five levels, from “not trained” to “can train”, the level at which a person teaches the task and signs off others. It holds no ages; the questions below fit beside it.",
        "Gjashtë pyetje për punën, jo për vitin e lindjes. Skills Matrix regjistron kush e bën cilën detyrë në pesë nivele, nga “i patrajnuar” te “mund të trajnojë”, niveli ku personi e mëson detyrën dhe miraton nivelin e të tjerëve. Nuk mban mosha; pyetjet më poshtë qëndrojnë pranë tij.",
        "Sechs Fragen zur Arbeit, nicht zum Geburtsjahr. Skills Matrix hält fest, wer welche Aufgabe auf fünf Stufen kann, von „nicht geschult“ bis „kann schulen“, der Stufe, auf der jemand die Aufgabe lehrt und andere freigibt. Sie speichert kein Alter; die Fragen unten gehören daneben."),
      blocks: [
        { type: "form", items: [
          { h: x("The tasks", "Detyrat", "Die Aufgaben"), hint: x("where speed counts, where experience counts, which errors are costly", "ku vlen shpejtësia, ku vlen përvoja, cilat gabime kushtojnë shtrenjtë", "wo Tempo zählt, wo Erfahrung zählt, welche Fehler teuer sind") },
          { h: x("Who can train", "Kush mund të trajnojë", "Wer schulen kann"), hint: x("the people at “can train”, and who learns from them this month", "njerëzit në nivelin “mund të trajnojë”, dhe kush mëson prej tyre këtë muaj", "die Leute auf „kann schulen“ und wer diesen Monat von ihnen lernt") },
          { h: x("The rare problem", "Problemi i rrallë", "Das seltene Problem"), hint: x("who knows what to do when things go wrong, and is it written down", "kush di çfarë të bëjë kur gjërat shkojnë keq, dhe a është shkruar", "wer weiß, was zu tun ist, wenn etwas schiefgeht, und steht es geschrieben") },
          { h: x("New methods", "Metodat e reja", "Neue Verfahren"), hint: x("time and support to learn a new product or system, at every age", "kohë dhe ndihmë për të mësuar një produkt a sistem të ri, në çdo moshë", "Zeit und Hilfe, ein neues Produkt oder System zu lernen, in jedem Alter") },
          { h: x("The conditions", "Kushtet", "Die Bedingungen"), hint: x("heat, short cycles, frequent changes in the team: where they weigh most", "nxehtësia, ciklet e shkurtra, ndryshimet e shpeshta në ekip: ku rëndojnë më shumë", "Hitze, kurze Takte, häufige Wechsel im Team: wo sie am schwersten wiegen") },
          { h: x("The record", "Regjistri", "Die Aufzeichnung"), hint: x("errors by task and team, and how severe, not by age group", "gabimet sipas detyrës dhe ekipit, dhe sa të rënda, jo sipas grupmoshës", "Fehler nach Aufgabe und Team und wie schwer, nicht nach Altersgruppe") },
        ] },
      ],
      note: x(
        "The questions are the editors' proposal, drawn from Börsch-Supan & Weiss (2013) and Skirbekk (2004). They have not been tested. Skills Matrix is a training record, not an appraisal of people, and it does not record age.",
        "Pyetjet janë propozim i redaksisë, të nxjerra nga Börsch-Supan & Weiss (2013) dhe Skirbekk (2004). Nuk janë provuar. Skills Matrix është regjistër trajnimi, jo vlerësim i njerëzve, dhe nuk regjistron moshën.",
        "Die Fragen sind ein Vorschlag der Redaktion, abgeleitet aus Börsch-Supan & Weiss (2013) und Skirbekk (2004). Sie sind nicht geprüft. Skills Matrix ist ein Schulungsnachweis, keine Beurteilung von Menschen, und erfasst kein Alter."),
      source: ["older-boersch-supan-2013", "older-skirbekk-2004"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
