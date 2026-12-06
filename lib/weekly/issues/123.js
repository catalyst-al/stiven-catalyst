// Management Review, No. 123: Too many choices, when fewer options work better: the jam study and its two sister
// experiments, what two meta-analyses later found, and when a long list of options holds people back. Block: Strategy.
// Facts and their sources: docs/revista/management-review-nr-123.md. Read in full: Iyengar & Lepper (2000, JPSP, all three
// studies), Scheibehenne, Greifeneder & Todd (2010, Journal of Consumer Research), Chernev, Böckenholt & Goodman (2015,
// Journal of Consumer Psychology; the 2016 corrigendum was not read) and Sethi-Iyengar, Huberman & Jiang (2004, the book
// chapter on 401(k) plans). The unpublished German replication of the jam study (Scheibehenne 2008) was not read; it is
// given as the 2010 meta-analysis reports it. Defaults are No. 93: not repeated.
import { x, pc } from "../common.js";

// "0.02" in English, "0,02" in Albanian and German.
const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 123,
  block: "strategy",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Too many choices:", "Shumë zgjedhje:", "Zu viel Auswahl:"), x("when fewer options work better", "kur më pak opsione funksionojnë më mirë", "wann weniger Optionen besser wirken")],
  sub: x(
    "A tasting table with 6 or 24 jams, essays and chocolates that told the same story, two meta-analyses that read the evidence differently, the four conditions under which a long list holds people back, retirement plans with too many funds, and a card for reviewing a range.",
    "Një tavolinë shijimi me 6 ose 24 lloje reçeli, ese dhe çokollata që treguan të njëjtën gjë, dy meta-analiza që i lexuan provat ndryshe, katër kushtet kur një listë e gjatë i frenon njerëzit, plane pensioni me shumë fonde, dhe një kartë për rishikimin e gamës.",
    "Ein Probiertisch mit 6 oder 24 Marmeladen, Aufsätze und Pralinen mit demselben Ergebnis, zwei Metaanalysen, die die Belege verschieden lesen, die vier Bedingungen, unter denen eine lange Liste Menschen bremst, Rentenpläne mit zu vielen Fonds und eine Karte für die Sortimentsprüfung."),
  seo: x(
    "Choice overload: the jam study, two meta-analyses that disagree, four conditions where too many options hold people back, 401(k) funds, and a range review card.",
    "Shumë zgjedhje: studimi i reçelit, dy meta-analiza që nuk pajtohen, katër kushtet kur opsionet e shumta frenojnë, fondet e pensionit, një kartë për gamën.",
    "Zu viel Auswahl: die Marmeladenstudie, zwei uneinige Metaanalysen, vier Bedingungen, unter denen viele Optionen bremsen, Rentenfonds, eine Sortimentskarte."),
  feature: x(
    "At a tasting table with 24 jams, 3% of those who stopped later bought a jar; with 6 jams, 30% did. Issue 123 shows the two experiments that repeated the result, why a meta-analysis of 50 experiments then found an average effect of almost zero, what a second one found once it asked under which conditions, how participation in retirement plans fell as funds were added, and ends with a card for reviewing a range of options.",
    "Në një tavolinë shijimi me 24 lloje reçeli, 3% e atyre që u ndalën blenë më pas një kavanoz; me 6 lloje, e bënë 30%. Numri 123 tregon dy eksperimentet që e përsëritën rezultatin, pse një meta-analizë e 50 eksperimenteve gjeti më pas një efekt mesatar pothuajse zero, çfarë gjeti një e dytë kur pyeti në cilat kushte, si ra pjesëmarrja në planet e pensionit kur shtoheshin fonde, dhe mbyllet me një kartë për rishikimin e një game opsionesh.",
    "An einem Probiertisch mit 24 Marmeladen kauften später 3 % derer, die stehen blieben, ein Glas; bei 6 Sorten waren es 30 %. Ausgabe 123 zeigt die zwei Experimente, die das Ergebnis wiederholten, warum eine Metaanalyse von 50 Experimenten danach einen mittleren Effekt von fast null fand, was eine zweite fand, als sie nach den Bedingungen fragte, wie die Teilnahme an Rentenplänen mit jedem weiteren Fonds sank, und endet mit einer Karte für die Prüfung eines Angebots."),
  figure: { n: x("30% → 3%", "30% → 3%", "30 % → 3 %"), by: "Iyengar & Lepper, 2000", t: x(
    "of shoppers who stopped at a tasting table later bought a jar: with 6 jams on the table, and with 24.",
    "e blerësve që u ndalën te një tavolinë shijimi blenë më pas një kavanoz: me 6 lloje reçeli në tavolinë, dhe me 24.",
    "der Kunden, die an einem Probiertisch stehen blieben, kauften später ein Glas: mit 6 Marmeladen auf dem Tisch und mit 24.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Six jams or twenty-four", "Gjashtë reçelra apo njëzet e katër", "Sechs Marmeladen oder vierundzwanzig") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("An average of almost zero", "Një mesatare pothuajse zero", "Ein Mittel von fast null") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The range review card", "Karta e rishikimit të gamës", "Die Karte zur Sortimentsprüfung") },
  ],
  sources: ["choice-iyengar-2000", "choice-scheibehenne-2010", "choice-chernev-2015", "choice-iyengar-2004"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A wider range looks like better service: more products on the shelf, more options in the menu, more forms of contract for staff. Sometimes it is. Sometimes the list itself becomes the reason nobody chooses. This issue is about telling the two apart.",
        "Një gamë më e gjerë duket si shërbim më i mirë: më shumë produkte në raft, më shumë opsione në menu, më shumë forma kontrate për punonjësit. Ndonjëherë është. Ndonjëherë vetë lista bëhet arsyeja pse askush nuk zgjedh. Ky numër flet për si dallohen të dyja.",
        "Ein breiteres Angebot wirkt wie besserer Service: mehr Produkte im Regal, mehr Optionen im Menü, mehr Vertragsformen für Beschäftigte. Manchmal stimmt das. Manchmal wird die Liste selbst zum Grund, warum niemand wählt. Diese Ausgabe handelt davon, beides zu unterscheiden."),
      body: x(
        "A table of 24 jams drew more shoppers and sold far fewer jars than a table of 6. Essays and chocolates showed the same pattern. Ten years later, a meta-analysis found the average effect to be almost zero; a second showed when it appears. In retirement plans, more funds went with fewer savers. A card for reviewing a range closes the issue.",
        "Një tavolinë me 24 lloje reçeli tërhoqi më shumë blerës dhe shiti shumë më pak kavanoza se një me 6. Esetë dhe çokollatat treguan të njëjtin model. Dhjetë vjet më vonë, një meta-analizë gjeti se efekti mesatar ishte pothuajse zero; një e dytë tregoi kur shfaqet. Në planet e pensionit, më shumë fonde shkuan bashkë me më pak kursimtarë. Numri mbyllet me një kartë për rishikimin e gamës.",
        "Ein Tisch mit 24 Marmeladen zog mehr Kunden an und verkaufte weit weniger Gläser als einer mit 6. Aufsätze und Pralinen zeigten dasselbe Muster. Zehn Jahre später fand eine Metaanalyse einen mittleren Effekt von fast null; eine zweite zeigte, wann er auftritt. In Rentenplänen gingen mehr Fonds mit weniger Sparern einher. Eine Karte für die Sortimentsprüfung schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Six jams", "Gjashtë reçelra", "Sechs Marmeladen"), x("or twenty-four", "apo njëzet e katër", "oder vierundzwanzig")],
      lead: x(
        "On two Saturdays, Sheena Iyengar and Mark Lepper set up a tasting table in an upscale supermarket in Menlo Park, California. Every hour it switched between 6 and 24 exotic jams of one brand. Everyone who tasted got a $1 coupon, valid for a week; to buy, they went to the shelf that held every flavour.",
        "Në dy të shtuna, Sheena Iyengar dhe Mark Lepper ngritën një tavolinë shijimi në një supermarket të shtrenjtë në Menlo Park, Kaliforni. Çdo orë ajo ndërronte mes 6 dhe 24 llojesh ekzotike reçeli të një marke. Kushdo që shijonte merrte një kupon 1 dollar, të vlefshëm për një javë; për të blerë, shkonte te rafti me të gjitha shijet.",
        "An zwei Samstagen stellten Sheena Iyengar und Mark Lepper in einem gehobenen Supermarkt in Menlo Park, Kalifornien, einen Probiertisch auf. Stündlich wechselte er zwischen 6 und 24 exotischen Marmeladen einer Marke. Wer probierte, bekam einen 1-Dollar-Gutschein für eine Woche; zum Kaufen ging man zum Regal mit allen Sorten."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("40% → 60%", "40% → 60%", "40 % → 60 %"), t: x("of passers-by stopped at the table: with 6 jams, and with 24", "e kalimtarëve u ndalën te tavolina: me 6 lloje, dhe me 24", "der Vorbeigehenden blieben am Tisch stehen: bei 6 Sorten und bei 24") },
          { n: x("30% → 3%", "30% → 3%", "30 % → 3 %"), t: x("of those who stopped later bought a jar: 31 people against 4", "e atyre që u ndalën blenë më pas një kavanoz: 31 vetë kundrejt 4", "derer, die stehen blieben, kauften später ein Glas: 31 Personen gegen 4") },
        ] },
        { type: "p", text: x(
          "The large table drew more people, but they did not taste more: one or two jams at either table, 1.5 on average against 1.4. The common flavours had been left out, so that nobody could simply reach for strawberry. Both tables were staffed the same way, and raters found them equally friendly.",
          "Tavolina e madhe tërhoqi më shumë njerëz, por ata nuk shijuan më shumë: një ose dy reçelra në secilën tavolinë, mesatarisht 1,5 kundrejt 1,4. Shijet e zakonshme ishin lënë jashtë, që askush të mos merrte thjesht luleshtrydhen. Të dyja tavolinat i mbanin të njëjtët njerëz, dhe vlerësuesit i gjetën njësoj të përzemërta.",
          "Der große Tisch zog mehr Menschen an, doch sie probierten nicht mehr: ein bis zwei Sorten an beiden Tischen, im Schnitt 1,5 gegen 1,4. Die gängigen Sorten waren weggelassen, damit niemand einfach zur Erdbeere griff. Beide Tische waren gleich besetzt, und Beurteiler fanden sie gleich freundlich.") },
        { type: "callout", reading: true, text: x(
          "The large table won the attention. The small one won the sale.",
          "Tavolina e madhe fitoi vëmendjen. E vogla fitoi shitjen.",
          "Der große Tisch gewann die Aufmerksamkeit. Der kleine den Verkauf.") },
      ],
      note: x(
        "Iyengar & Lepper (2000), Journal of Personality and Social Psychology, Study 1: 242 and 260 passers-by, 145 and 104 who stopped. The authors note that the two tables may have drawn different shoppers; their second study was built to rule that out.",
        "Iyengar & Lepper (2000), Journal of Personality and Social Psychology, studimi 1: 242 dhe 260 kalimtarë, 145 dhe 104 që u ndalën. Autorët shënojnë se dy tavolinat mund të kenë tërhequr blerës të ndryshëm; studimi i tyre i dytë u ndërtua për ta përjashtuar këtë.",
        "Iyengar & Lepper (2000), Journal of Personality and Social Psychology, Studie 1: 242 und 260 Vorbeigehende, 145 und 104, die stehen blieben. Die Autoren merken an, dass die zwei Tische verschiedene Kunden angezogen haben könnten; ihre zweite Studie sollte das ausschließen."),
      source: ["choice-iyengar-2000"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Three studies,", "Tri studime,", "Drei Studien,"), x("one pattern", "një model", "ein Muster")],
      lead: x(
        "The same authors repeated the test twice. 193 Stanford students were offered extra credit for an essay, with a list of 6 topics or of 30. 134 Columbia students chose a chocolate from 6 or 30, and were later paid with $5 or a $5 box of chocolates, as they liked.",
        "Të njëjtët autorë e përsëritën provën dy herë. 193 studentëve të Stanford-it iu ofruan pikë shtesë për një ese, me një listë 6 ose 30 temash. 134 studentë të Columbia-s zgjodhën një çokollatë nga 6 ose 30, dhe më pas u paguan me 5 dollarë ose me një kuti çokollatash 5-dollarëshe, si të donin.",
        "Dieselben Autoren wiederholten den Test zweimal. 193 Studierende in Stanford bekamen Zusatzpunkte für einen Aufsatz angeboten, mit einer Liste von 6 oder 30 Themen. 134 Studierende in Columbia wählten eine Praline aus 6 oder 30 und bekamen danach nach Wahl 5 Dollar oder eine Pralinenschachtel für 5 Dollar."),
      blocks: [
        { type: "pairs", from: x("6 options", "6 opsione", "6 Optionen"), to: x("24 or 30 options", "24 ose 30 opsione", "24 oder 30 Optionen"), max: 80, source: ["choice-iyengar-2000"],
          label: x("Share of people who acted, small against large set, three studies (2000)", "Pjesa e njerëzve që vepruan, grup i vogël kundrejt të madhit, tri studime (2000)", "Anteil der Menschen, die handelten, kleine gegen große Auswahl, drei Studien (2000)"),
          rows: [
            { k: x("Jams: stopped at the table", "Reçeli: u ndalën te tavolina", "Marmelade: am Tisch stehen geblieben"), a: 40, an: pc(40), b: 60, bn: pc(60) },
            { k: x("Jams: bought, of those who stopped", "Reçeli: blenë, nga ata që u ndalën", "Marmelade: gekauft, von denen am Tisch"), a: 30, an: pc(30), b: 3, bn: pc(3), alert: true },
            { k: x("Essays: handed in", "Esetë: u dorëzuan", "Aufsätze: abgegeben"), a: 74, an: pc(74), b: 60, bn: pc(60) },
            { k: x("Chocolates: taken instead of $5", "Çokollatat: u morën në vend të 5 dollarëve", "Pralinen: statt 5 Dollar genommen"), a: 48, an: pc(48), b: 12, bn: pc(12) },
          ] },
        { type: "p", text: x(
          "Essays written from the short list were also graded a little higher, 8.1 against 7.7 out of 10, by graders who did not know the list. Choosing among 30 chocolates was more enjoyable, but also harder and more frustrating, and the chosen chocolate pleased less: 5.5 against 6.3 on a 7-point scale.",
          "Esetë e shkruara nga lista e shkurtër u vlerësuan edhe pak më lart, 8,1 kundrejt 7,7 nga 10, nga vlerësues që nuk e dinin listën. Zgjedhja mes 30 çokollatave ishte më e këndshme, por edhe më e vështirë dhe më frustruese, dhe çokollata e zgjedhur pëlqeu më pak: 5,5 kundrejt 6,3 në një shkallë 7-pikëshe.",
          "Aufsätze nach der kurzen Liste wurden zudem etwas besser benotet, 8,1 gegen 7,7 von 10, von Beurteilern, die die Liste nicht kannten. Die Wahl unter 30 Pralinen machte mehr Spaß, war aber auch schwerer und frustrierender, und die gewählte Praline gefiel weniger: 5,5 gegen 6,3 auf einer 7-Punkte-Skala.") },
        { type: "callout", reading: true, text: x(
          "The long list made choosing more pleasant and the choice itself less so.",
          "Lista e gjatë e bëri zgjedhjen më të këndshme, dhe vetë atë që u zgjodh më pak.",
          "Die lange Liste machte das Wählen angenehmer und das Gewählte weniger.") },
      ],
      note: x(
        "Iyengar & Lepper (2000), Studies 1 to 3. A third group, handed a chocolate they had not chosen, took the box 10% of the time, no more than the group with 30. Students, not customers; the essays earned two points whatever their quality.",
        "Iyengar & Lepper (2000), studimet 1 deri në 3. Një grup i tretë, që mori një çokollatë pa e zgjedhur, e mori kutinë në 10% të rasteve, jo më shumë se grupi me 30. Studentë, jo klientë; esetë sillnin dy pikë pavarësisht cilësisë.",
        "Iyengar & Lepper (2000), Studien 1 bis 3. Eine dritte Gruppe, der eine nicht selbst gewählte Praline gereicht wurde, nahm die Schachtel in 10 % der Fälle, nicht öfter als die Gruppe mit 30. Studierende, keine Kunden; die Aufsätze brachten zwei Punkte, unabhängig von der Qualität."),
      source: ["choice-iyengar-2000"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("An average", "Një mesatare", "Ein Mittel"), x("of almost zero", "pothuajse zero", "von fast null")],
      lead: x(
        "In 2010, Benjamin Scheibehenne, Rainer Greifeneder and Peter Todd pooled every experiment they could find that varied the number of options: 50 experiments with 5,036 people, published or not. Small sets held 7 options on average, large ones 34.",
        "Më 2010, Benjamin Scheibehenne, Rainer Greifeneder dhe Peter Todd bashkuan çdo eksperiment që gjetën ku ndryshohej numri i opsioneve: 50 eksperimente me 5.036 vetë, të botuara ose jo. Grupet e vogla kishin mesatarisht 7 opsione, të mëdhatë 34.",
        "2010 fassten Benjamin Scheibehenne, Rainer Greifeneder und Peter Todd jedes Experiment zusammen, das sie fanden und in dem die Zahl der Optionen variierte: 50 Experimente mit 5.036 Personen, veröffentlicht oder nicht. Kleine Auswahlen hatten im Schnitt 7 Optionen, große 34."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("0.02"), t: x("the average effect of a large set across 63 conditions, as d; zero would mean no effect", "efekti mesatar i një grupi të madh në 63 kushte, si d; zero do të thotë asnjë efekt", "der mittlere Effekt einer großen Auswahl über 63 Bedingungen, als d; null hieße kein Effekt") },
          { n: x("−0.09 to 0.12", "−0,09 deri 0,12", "−0,09 bis 0,12"), t: x("the 95% confidence interval around it", "intervali i besimit 95% rreth tij", "das 95-%-Konfidenzintervall darum") },
        ] },
        { type: "p", text: x(
          "A replication of the jam table in a German supermarket found no effect. Studies split both ways, and people who knew what they wanted did better with more options. Published studies found the effect slightly more often, later ones less often. In 2015, Alexander Chernev and colleagues agreed the plain average is not significant, but argued it mixes opposite effects.",
          "Një përsëritje e tavolinës së reçelit në një supermarket gjerman nuk gjeti asnjë efekt. Studimet ndaheshin në të dyja anët, dhe njerëzit që e dinin çfarë donin ia dilnin më mirë me më shumë opsione. Studimet e botuara e gjenin efektin pak më shpesh, ato më të vonat më rrallë. Më 2015, Alexander Chernev dhe kolegët pranuan se mesatarja e thjeshtë nuk është e rëndësishme, por argumentuan se ajo përzien efekte të kundërta.",
          "Eine Wiederholung des Marmeladentischs in einem deutschen Supermarkt fand keinen Effekt. Die Studien gingen in beide Richtungen, und wer wusste, was er wollte, fuhr mit mehr Optionen besser. Veröffentlichte Studien fanden den Effekt etwas öfter, spätere seltener. 2015 stimmten Alexander Chernev und Kollegen zu, dass das bloße Mittel nicht signifikant ist, hielten aber dagegen, dass es gegensätzliche Effekte vermischt.") },
        { type: "callout", reading: true, text: x(
          "The two reviews agree on the average. They disagree on what an average can tell.",
          "Dy rishikimet pajtohen për mesataren. Nuk pajtohen për atë që mund të tregojë një mesatare.",
          "Die zwei Übersichten sind sich über das Mittel einig. Nicht darüber, was ein Mittel sagen kann.") },
      ],
      note: x(
        "Scheibehenne, Greifeneder & Todd (2010), Journal of Consumer Research: random-effects model, 63 data points; the German replication (Scheibehenne 2008) is unpublished and given as they report it. Chernev, Böckenholt & Goodman (2015), Journal of Consumer Psychology.",
        "Scheibehenne, Greifeneder & Todd (2010), Journal of Consumer Research: model me efekte të rastësishme, 63 pika të dhënash; përsëritja gjermane (Scheibehenne 2008) është e pabotuar dhe jepet siç e raportojnë ata. Chernev, Böckenholt & Goodman (2015), Journal of Consumer Psychology.",
        "Scheibehenne, Greifeneder & Todd (2010), Journal of Consumer Research: Modell mit zufälligen Effekten, 63 Datenpunkte; die deutsche Wiederholung (Scheibehenne 2008) ist unveröffentlicht und so wiedergegeben, wie sie sie berichten. Chernev, Böckenholt & Goodman (2015), Journal of Consumer Psychology."),
      source: ["choice-scheibehenne-2010", "choice-chernev-2015"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("When more", "Kur më shumë", "Wann mehr"), x("becomes too many", "bëhet tepër", "zu viel wird")],
      lead: x(
        "Chernev, Böckenholt and Goodman sorted 99 results from 53 studies, with 7,202 people, by what else was going on when the set grew. Four conditions each made a long list significantly more likely to hold people back:",
        "Chernev, Böckenholt dhe Goodman renditën 99 rezultate nga 53 studime, me 7.202 vetë, sipas asaj që ndodhte tjetër kur grupi rritej. Katër kushte, secili veç e veç, e bënin dukshëm më të mundshme që një listë e gjatë t'i frenonte njerëzit:",
        "Chernev, Böckenholt und Goodman ordneten 99 Ergebnisse aus 53 Studien mit 7.202 Personen danach, was sonst geschah, als die Auswahl wuchs. Vier Bedingungen machten es jeweils deutlich wahrscheinlicher, dass eine lange Liste Menschen bremst:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("A hard task", "Një detyrë e vështirë", "Eine schwere Aufgabe"), p: x("little time, a choice to justify to others, many attributes per option, a complex display", "pak kohë, një zgjedhje që duhet justifikuar para të tjerëve, shumë veti për opsion, një paraqitje e ndërlikuar", "wenig Zeit, eine Wahl, die man begründen muss, viele Merkmale je Option, eine komplexe Darstellung") },
          { h: x("A hard set", "Një grup i vështirë", "Eine schwere Auswahl"), p: x("no clear best option, many equally good ones, features that cannot be set side by side", "asnjë opsion qartë më i mirë, shumë njësoj të mirë, veti që nuk vihen dot krah për krah", "keine klar beste Option, viele gleich gute, Merkmale, die sich nicht nebeneinanderstellen lassen") },
          { h: x("An unsure chooser", "Një zgjedhës i pasigurt", "Unsichere Wählende"), p: x("no expertise, no picture of the ideal option; experts often do better with more", "pa përvojë, pa një ide për opsionin ideal; ekspertët shpesh ia dalin më mirë me më shumë", "ohne Fachkenntnis, ohne Bild der idealen Option; Fachleute fahren mit mehr oft besser") },
          { h: x("A goal of just getting it done", "Qëllimi: thjesht ta mbarosh", "Das Ziel, es nur zu erledigen"), p: x("picking one item to buy, not browsing or choosing between whole ranges", "zgjedhja e një artikulli për ta blerë, jo shfletimi ose zgjedhja mes gamave të tëra", "einen Artikel zum Kauf wählen, nicht stöbern oder zwischen ganzen Sortimenten wählen") },
        ] },
        { type: "callout", reading: true, text: x(
          "The number of options is rarely the problem alone. It becomes one when people cannot tell the options apart and do not know what they want.",
          "Numri i opsioneve rrallë është problem më vete. Bëhet i tillë kur njerëzit nuk i dallojnë opsionet nga njëri-tjetri dhe nuk e dinë çfarë duan.",
          "Die Zahl der Optionen ist selten allein das Problem. Sie wird es, wenn Menschen die Optionen nicht auseinanderhalten und nicht wissen, was sie wollen.") },
      ],
      note: x(
        "Chernev, Böckenholt & Goodman (2015), Table 2: all four factors p < .001; the decision goal and the hard set had the strongest effects, the unsure chooser the weakest. The row names are the editors' short forms. The 2016 corrigendum was not read.",
        "Chernev, Böckenholt & Goodman (2015), tabela 2: të katër faktorët p < 0,001; qëllimi i vendimit dhe grupi i vështirë kishin efektet më të forta, zgjedhësi i pasigurt më të dobëtin. Emrat e rreshtave janë forma të shkurtra të redaksisë. Korrigjimi i 2016-s nuk u lexua.",
        "Chernev, Böckenholt & Goodman (2015), Tabelle 2: alle vier Faktoren p < 0,001; das Entscheidungsziel und die schwere Auswahl wirkten am stärksten, unsichere Wählende am schwächsten. Die Zeilennamen sind Kurzformen der Redaktion. Die Berichtigung von 2016 wurde nicht gelesen."),
      source: ["choice-chernev-2015"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("The choice", "Zgjedhja", "Die Wahl,"), x("nobody makes", "që nuk bëhet", "die keiner trifft")],
      lead: x(
        "Sheena Iyengar, Gur Huberman and Wei Jiang took the 2001 records of 793,794 employees in 647 company retirement plans in the United States. Plans offered from 2 to 59 funds. The measure was the plainest one: did the employee put any money in at all?",
        "Sheena Iyengar, Gur Huberman dhe Wei Jiang morën të dhënat e 2001-shit për 793.794 punonjës në 647 plane pensioni të kompanive në Shtetet e Bashkuara. Planet ofronin nga 2 deri në 59 fonde. Matja ishte më e thjeshta: a futi punonjësi ndonjë para, sado pak?",
        "Sheena Iyengar, Gur Huberman und Wei Jiang nahmen die Daten von 2001 zu 793.794 Beschäftigten in 647 betrieblichen Rentenplänen in den USA. Die Pläne boten 2 bis 59 Fonds. Gemessen wurde das Einfachste: Zahlte die Person überhaupt etwas ein?"),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("−1.5 to −2%", "−1,5 deri −2%", "−1,5 bis −2 %"), t: x("participation for every ten funds added, other things equal", "pjesëmarrje për çdo dhjetë fonde të shtuara, me të tjerat të njëjta", "Teilnahme je zehn zusätzliche Fonds, bei sonst Gleichem") },
          { n: x("75% → 60%", "75% → 60%", "75 % → 60 %"), t: x("estimated participation with 2 funds, and with 59 (about)", "pjesëmarrja e vlerësuar me 2 fonde, dhe me 59 (afërsisht)", "geschätzte Teilnahme bei 2 Fonds und bei 59 (etwa)") },
        ] },
        { type: "p", text: x(
          "This is a comparison of plans, not an experiment, with controls for pay, age, tenure, wealth and the employer's match. In experiments, satisfaction with the choice, regret, putting the choice off and switching later all measured overload equally well, the 2015 review found.",
          "Ky është krahasim planesh, jo eksperiment, me kontrolle për pagën, moshën, vjetërsinë, pasurinë dhe kontributin e punëdhënësit. Në eksperimente, kënaqësia me zgjedhjen, pendimi, shtyrja e zgjedhjes dhe ndërrimi më pas e matën mbingarkesën njësoj mirë, gjeti rishikimi i 2015-s.",
          "Das ist ein Vergleich von Plänen, kein Experiment, mit Kontrollen für Lohn, Alter, Betriebszugehörigkeit, Vermögen und Arbeitgeberzuschuss. In Experimenten maßen Zufriedenheit mit der Wahl, Reue, Aufschieben und späteres Wechseln die Überlastung gleich gut, fand die Übersicht von 2015.") },
        { type: "callout", reading: true, text: x(
          "Not choosing leaves no complaint behind. It has to be counted on purpose.",
          "Mosvendosja nuk lë pas asnjë ankesë. Duhet numëruar me qëllim.",
          "Nicht zu wählen hinterlässt keine Beschwerde. Man muss es eigens zählen.") },
      ],
      note: x(
        "Sethi-Iyengar, Huberman & Jiang (2004), in Pension Design and Structure: funds counted as those used by at least one member; figures from 2001. Chernev et al. (2015) for the four measures. The authors also suggest a default plan; defaults are in No. 93.",
        "Sethi-Iyengar, Huberman & Jiang (2004), te Pension Design and Structure: fondet u numëruan si ato që i përdorte të paktën një anëtar; shifrat janë të 2001-shit. Chernev et al. (2015) për katër matjet. Autorët sugjerojnë edhe një plan të paracaktuar; opsioni i paracaktuar është te Nr. 93.",
        "Sethi-Iyengar, Huberman & Jiang (2004), in Pension Design and Structure: gezählt wurden Fonds, die mindestens ein Mitglied nutzte; Zahlen von 2001. Chernev et al. (2015) zu den vier Maßen. Die Autoren schlagen auch einen Standardplan vor; Voreinstellungen stehen in Nr. 93."),
      source: ["choice-iyengar-2004", "choice-chernev-2015"],
    },
    {
      id: "tool", tool: "/tools/inventory-abc/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The range", "Karta e rishikimit", "Die Karte zur"), x("review card", "të gamës", "Sortimentsprüfung")],
      lead: x(
        "One card per range: a shelf, a service menu, a list of options given to customers or staff. The ABC/XYZ Inventory tool sorts items by the value they turn over in a year, A up to 80% of the total, B to 95%, C the rest, and by how steady their demand is. It shows what the range lives on; what to cut stays a decision.",
        "Një kartë për çdo gamë: një raft, një menu shërbimesh, një listë opsionesh që u jepet klientëve ose punonjësve. Mjeti ABC/XYZ Inventory i rendit artikujt sipas vlerës që qarkullojnë në një vit, A deri në 80% të totalit, B deri në 95%, C pjesa tjetër, dhe sipas sa e qëndrueshme është kërkesa. Tregon nga se jeton gama; çfarë hiqet mbetet vendim.",
        "Eine Karte je Angebot: ein Regal, ein Leistungsmenü, eine Liste von Optionen für Kunden oder Beschäftigte. Das Werkzeug ABC/XYZ Inventory ordnet Artikel nach dem Wert, den sie im Jahr umsetzen, A bis 80 % der Summe, B bis 95 %, C der Rest, und danach, wie stetig ihre Nachfrage ist. Es zeigt, wovon das Angebot lebt; was wegfällt, bleibt eine Entscheidung."),
      blocks: [
        { type: "form", items: [
          { h: x("The list", "Lista", "Die Liste"), hint: x("every option on offer today, with its demand over twelve months", "çdo opsion që ofrohet sot, me kërkesën e tij në dymbëdhjetë muaj", "jede heute angebotene Option mit ihrer Nachfrage über zwölf Monate") },
          { h: x("The class", "Klasa", "Die Klasse"), hint: x("A, B or C from the tool; C items that nobody would miss", "A, B ose C nga mjeti; artikujt C që nuk do t'i mungonin askujt", "A, B oder C aus dem Werkzeug; C-Artikel, die niemand vermissen würde") },
          { h: x("The look-alikes", "Të ngjashmit", "Die Doppelgänger"), hint: x("options a customer cannot tell apart without help", "opsione që një klient nuk i dallon dot pa ndihmë", "Optionen, die Kunden ohne Hilfe nicht unterscheiden können") },
          { h: x("The chooser", "Kush zgjedh", "Wer wählt"), hint: x("an expert who knows what they want, or a first-timer", "një ekspert që e di çfarë do, apo dikush për herë të parë", "jemand mit Fachwissen, der weiß, was er will, oder ein Neuling") },
          { h: x("The guide", "Udhërrëfyesi", "Die Führung"), hint: x("groups, a short core list, a few attributes to compare", "grupe, një listë e shkurtër bazë, pak veti për t'u krahasuar", "Gruppen, eine kurze Kernliste, wenige Merkmale zum Vergleich") },
          { h: x("The test", "Prova", "Der Test"), hint: x("a change for a set period, judged on choices made, not on interest", "një ndryshim për një periudhë të caktuar, i gjykuar nga zgjedhjet e bëra, jo nga interesi", "eine Änderung für eine feste Zeit, gemessen an getroffenen Wahlen, nicht am Interesse") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Chernev et al. (2015) and on the “core list plus many more choices” suggested by Sethi-Iyengar et al. (2004). It has not been tested. The tool was made for stock; the classes work for any list with a yearly demand.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Chernev et al. (2015) dhe mbi “listën bazë plus shumë zgjedhje të tjera” që sugjerojnë Sethi-Iyengar et al. (2004). Nuk është provuar. Mjeti u bë për stokun; klasat vlejnë për çdo listë me një kërkesë vjetore.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Chernev et al. (2015) und auf die „Kernliste plus viele weitere Optionen“, die Sethi-Iyengar et al. (2004) vorschlagen. Sie ist nicht geprüft. Das Werkzeug ist für Bestände gemacht; die Klassen taugen für jede Liste mit Jahresnachfrage."),
      source: ["choice-chernev-2015", "choice-iyengar-2004"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
