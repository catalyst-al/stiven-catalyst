// Management Review, No. 118: Percentages that mislead, relative and absolute change. Block: KPI.
// Facts and their sources: docs/revista/management-review-nr-118.md. Gigerenzer et al. (2007, Psychological Science in
// the Public Interest) and the Cochrane review by Akl et al. (2011, PubMed Central) were read in full. The studies they
// report (Furedi 1999, Sarfati et al. 1998, Fahey et al. 1995, Sedrakyan & Shih 2007) were not read and are given as
// these two sources report them. Injury rates are No. 87, regression to the mean No. 82, the sickness rate No. 92:
// not repeated. The base rate of an alert is in Volume 3 of the treatise.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 118,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Percentages", "Përqindjet", "Prozente,"), x("that mislead", "që mashtrojnë", "die täuschen")],
  sub: x(
    "A doubled risk that meant one case in 7,000, the same benefit told three ways, a screening test read through 1,000 people, what 35 studies found, and a card for reporting a KPI change honestly.",
    "Një rrezik i dyfishuar që do të thoshte një rast në 7.000, i njëjti përfitim i treguar në tri mënyra, një test depistimi i lexuar përmes 1.000 njerëzve, çfarë gjetën 35 studime, dhe një kartë për ta raportuar me ndershmëri ndryshimin e një KPI-je.",
    "Ein verdoppeltes Risiko, das einen Fall unter 7.000 bedeutete, derselbe Nutzen auf drei Arten erzählt, ein Suchtest durch 1.000 Menschen gelesen, was 35 Studien fanden, und eine Karte, um eine KPI-Änderung ehrlich zu berichten."),
  seo: x(
    "Relative and absolute change, base rates and natural frequencies: the 1995 pill scare, the evidence on risk formats, and how to report a KPI change without misleading.",
    "Ndryshimi relativ dhe absolut, normat bazë dhe frekuencat natyrore: paniku i pilulës më 1995, provat për format e paraqitjes së rrezikut, dhe si raportohet ndryshimi i një KPI-je pa mashtruar.",
    "Relative und absolute Änderung, Basisraten und natürliche Häufigkeiten: die Pillenpanik von 1995, die Befunde zu Risikoformaten und wie man eine KPI-Änderung berichtet, ohne zu täuschen."),
  feature: x(
    "In October 1995 British doctors were told that newer contraceptive pills doubled the risk of blood clots. True, and misleading: the risk went from about 1 in 7,000 women to 2. The fear that followed is linked to some 13,000 extra abortions. Issue 118 looks at why “twice as much” and “50% less” move people more than the numbers behind them, how a base rate changes what a result means, and closes with a card for reporting a KPI change.",
    "Në tetor 1995 mjekëve britanikë iu tha se pilulat më të reja kontraceptive e dyfishonin rrezikun e mpiksjes së gjakut. E vërtetë, dhe mashtruese: rreziku shkoi nga rreth 1 në 7.000 gra në 2. Frika që pasoi lidhet me rreth 13.000 aborte shtesë. Numri 118 shqyrton pse “dyfish” dhe “50% më pak” i lëvizin njerëzit më shumë se numrat pas tyre, si e ndryshon norma bazë kuptimin e një rezultati, dhe mbyllet me një kartë për raportimin e ndryshimit të një KPI-je.",
    "Im Oktober 1995 erfuhren britische Ärzte, neuere Antibabypillen verdoppelten das Thromboserisiko. Wahr und irreführend: Das Risiko stieg von etwa 1 unter 7.000 Frauen auf 2. Mit der folgenden Angst werden rund 13.000 zusätzliche Abtreibungen verbunden. Ausgabe 118 zeigt, warum „doppelt so viel“ und „50 % weniger“ stärker wirken als die Zahlen dahinter, wie eine Basisrate die Bedeutung eines Ergebnisses ändert, und endet mit einer Karte für den Bericht einer KPI-Änderung."),
  figure: { n: pc(100), by: "Gigerenzer et al., 2007", t: x(
    "was the rise in risk announced in Britain in 1995. In absolute terms it was one more case in every 7,000 women.",
    "ishte rritja e rrezikut e shpallur në Britani më 1995. Në terma absolutë ishte një rast më shumë në çdo 7.000 gra.",
    "betrug der 1995 in Großbritannien gemeldete Risikoanstieg. Absolut war es ein Fall mehr unter je 7.000 Frauen.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Twice the risk, one in 7,000", "Rrezik dyfish, një në 7.000", "Doppeltes Risiko, einer von 7.000") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("More persuasive, not clearer", "Më bindëse, jo më e qartë", "Überzeugender, nicht klarer") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The change report", "Raporti i ndryshimit", "Der Änderungsbericht") },
  ],
  sources: ["rr-gigerenzer-2007", "rr-akl-2011"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Every monthly review has a line like “damage down 30%” or “errors doubled”. Such a line can be accurate and still give the wrong picture, because it hides where the number started. This issue shows how that happens and what to report instead.",
        "Çdo rishikim mujor ka një rresht si “dëmtimet ranë 30%” ose “gabimet u dyfishuan”. Një rresht i tillë mund të jetë i saktë dhe prapë të japë pamje të gabuar, sepse fsheh nga nisi numri. Ky numër tregon si ndodh kjo dhe çfarë duhet raportuar në vend të tij.",
        "Jede Monatsbesprechung hat eine Zeile wie „Schäden minus 30 %“ oder „Fehler verdoppelt“. So eine Zeile kann stimmen und trotzdem ein falsches Bild geben, weil sie verschweigt, wo die Zahl begann. Diese Ausgabe zeigt, wie das passiert und was man stattdessen berichtet."),
      body: x(
        "The 1995 pill scare shows the cost of a relative number reported alone. A telephone survey and a room of gynecologists show how the format of a figure changes what people decide. A screening test, read through 1,000 people instead of percentages, shows what a base rate does. A Cochrane review of 35 studies sums up the evidence. The card at the end asks for the base, both values and the absolute change before any percentage.",
        "Paniku i pilulës më 1995 tregon koston e një numri relativ të raportuar vetëm. Një anketë me telefon dhe një sallë me gjinekologë tregojnë si forma e një shifre ndryshon atë që vendosin njerëzit. Një test depistimi, i lexuar përmes 1.000 njerëzve në vend të përqindjeve, tregon çfarë bën norma bazë. Një rishikim Cochrane i 35 studimeve i përmbledh provat. Karta në fund kërkon bazën, të dyja vlerat dhe ndryshimin absolut para çdo përqindjeje.",
        "Die Pillenpanik von 1995 zeigt, was eine allein berichtete relative Zahl kostet. Eine Telefonumfrage und ein Saal voller Gynäkologen zeigen, wie die Form einer Zahl Entscheidungen verändert. Ein Suchtest, durch 1.000 Menschen statt in Prozent gelesen, zeigt, was eine Basisrate bewirkt. Ein Cochrane-Review von 35 Studien fasst die Befunde zusammen. Die Karte am Ende verlangt Basis, beide Werte und die absolute Änderung vor jedem Prozentsatz."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Twice the risk,", "Rrezik dyfish,", "Doppeltes Risiko,"), x("one in 7,000", "një në 7.000", "einer von 7.000")],
      lead: x(
        "In October 1995 the UK Committee on Safety of Medicines warned that third-generation contraceptive pills doubled the risk of dangerous blood clots, “that is, by 100%”. Letters went to 190,000 doctors, pharmacists and public-health directors, and the warning went to the media as an emergency.",
        "Në tetor 1995 Komiteti britanik për Sigurinë e Barnave paralajmëroi se pilulat kontraceptive të gjeneratës së tretë e dyfishonin rrezikun e mpiksjeve të rrezikshme të gjakut, “pra me 100%”. Letrat shkuan te 190.000 mjekë, farmacistë dhe drejtues të shëndetit publik, dhe paralajmërimi u dha në media si emergjencë.",
        "Im Oktober 1995 warnte der britische Ausschuss für Arzneimittelsicherheit, Antibabypillen der dritten Generation verdoppelten das Risiko gefährlicher Blutgerinnsel, „also um 100 %“. Briefe gingen an 190.000 Ärzte, Apotheker und Leiter von Gesundheitsämtern, und die Warnung ging als Eilmeldung an die Medien."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pc(100), t: x("the relative increase that was announced", "rritja relative që u shpall", "der angekündigte relative Anstieg") },
          { n: x("1 in 7,000", "1 në 7.000", "1 von 7.000"), t: x("the absolute increase: from about 1 woman in 7,000 to 2", "rritja absolute: nga rreth 1 grua në 7.000 në 2", "der absolute Anstieg: von etwa 1 Frau unter 7.000 auf 2") },
        ] },
        { type: "p", text: x(
          "Many women stopped taking the pill. In England and Wales the following year saw an estimated 13,000 additional abortions, after years of decline, and some 800 additional conceptions among girls under 16. The extra cost to the health service was put at about £46 million.",
          "Shumë gra e ndërprenë pilulën. Në Angli dhe Uells vitin pasardhës u vlerësuan rreth 13.000 aborte shtesë, pas vitesh rënieje, dhe rreth 800 shtatzëni shtesë te vajzat nën 16 vjeç. Kostoja shtesë për shërbimin shëndetësor u vlerësua rreth 46 milionë paund.",
          "Viele Frauen setzten die Pille ab. In England und Wales gab es im Folgejahr nach Jahren des Rückgangs schätzungsweise 13.000 zusätzliche Abtreibungen und rund 800 zusätzliche Schwangerschaften bei Mädchen unter 16. Die Mehrkosten für das Gesundheitswesen wurden auf etwa 46 Millionen Pfund geschätzt.") },
        { type: "callout", reading: true, text: x(
          "The warning was true. What it left out was the starting point. When the base is small, a relative change looks large and the absolute one stays small.",
          "Paralajmërimi ishte i vërtetë. Ajo që la jashtë ishte pika e nisjes. Kur baza është e vogël, ndryshimi relativ duket i madh dhe ai absolut mbetet i vogël.",
          "Die Warnung stimmte. Was fehlte, war der Ausgangspunkt. Ist die Basis klein, wirkt eine relative Änderung groß, und die absolute bleibt klein.") },
      ],
      note: x(
        "Gigerenzer et al. (2007), read in full. The figures on abortions, conceptions and cost are estimates the authors take from Furedi (1999), which was not read; the authors also note that pregnancy itself carries a higher risk of thrombosis than the newer pill.",
        "Gigerenzer et al. (2007), lexuar i plotë. Shifrat për abortet, shtatzënitë dhe koston janë vlerësime që autorët i marrin nga Furedi (1999), i cili nuk u lexua; autorët shënojnë gjithashtu se vetë shtatzënia mbart rrezik më të lartë mpiksjeje se pilula e re.",
        "Gigerenzer et al. (2007), vollständig gelesen. Die Zahlen zu Abtreibungen, Schwangerschaften und Kosten sind Schätzungen, die die Autoren von Furedi (1999) übernehmen, das nicht gelesen wurde; sie merken zudem an, dass eine Schwangerschaft selbst ein höheres Thromboserisiko birgt als die neuere Pille."),
      source: ["rr-gigerenzer-2007"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("One benefit,", "Një përfitim,", "Ein Nutzen,"), x("three answers", "tri përgjigje", "drei Antworten")],
      lead: x(
        "In a telephone survey in New Zealand, 306 people heard about a cancer screening test. The benefit was the same for everyone, told one of three ways: a third fewer deaths; from about 3 in 1,000 to 2 in 1,000 over ten years; or one life saved for every 1,000 people tested.",
        "Në një anketë me telefon në Zelandën e Re, 306 veta dëgjuan për një test depistimi të kancerit. Përfitimi ishte i njëjti për të gjithë, i treguar në një nga tri mënyra: një e treta më pak vdekje; nga rreth 3 në 1.000 në 2 në 1.000 për dhjetë vjet; ose një jetë e shpëtuar për çdo 1.000 veta të testuar.",
        "In einer Telefonumfrage in Neuseeland hörten 306 Menschen von einem Krebssuchtest. Der Nutzen war für alle gleich, nur auf eine von drei Arten erzählt: ein Drittel weniger Todesfälle; von etwa 3 auf 2 von 1.000 in zehn Jahren; oder ein gerettetes Leben je 1.000 Getestete."),
      blocks: [
        { type: "hbars", max: 100, source: ["rr-gigerenzer-2007"],
          label: x("Share who would likely accept the test, by how the same benefit was told, 306 people, New Zealand (1998)", "Pjesa që ka gjasa ta pranonte testin, sipas mënyrës si u tregua i njëjti përfitim, 306 veta, Zelanda e Re (1998)", "Anteil, der den Test wahrscheinlich machen würde, nach Darstellung desselben Nutzens, 306 Personen, Neuseeland (1998)"),
          items: [
            { k: x("“A third fewer deaths”", "“Një e treta më pak vdekje”", "„Ein Drittel weniger Todesfälle“"), v: 80, n: pc(80), alert: true },
            { k: x("“From 3 in 1,000 to 2”", "“Nga 3 në 1.000 në 2”", "„Von 3 auf 2 von 1.000“"), v: 53, n: pc(53) },
            { k: x("“1 saved per 1,000 tested”", "“1 i shpëtuar për 1.000 të testuar”", "„1 gerettet je 1.000 Getestete“"), v: 43, n: pc(43) },
          ] },
        { type: "p", text: x(
          "Professionals are not immune. Asked what a 25% drop in breast-cancer deaths from screening means for 1,000 women, 150 gynecologists could choose 1, 25, 100 or 250 fewer deaths. Two thirds chose the right answer, 1. Sixteen per cent chose 25 and 15% chose 250.",
          "As profesionistët nuk janë të mbrojtur. Kur u pyetën çfarë do të thotë për 1.000 gra një rënie prej 25% e vdekjeve nga kanceri i gjirit falë depistimit, 150 gjinekologë mund të zgjidhnin 1, 25, 100 ose 250 vdekje më pak. Dy të tretat zgjodhën përgjigjen e saktë, 1. Gjashtëmbëdhjetë për qind zgjodhën 25 dhe 15% zgjodhën 250.",
          "Auch Fachleute sind nicht gefeit. Gefragt, was 25 % weniger Brustkrebstote durch Screening für 1.000 Frauen bedeuten, konnten 150 Gynäkologen 1, 25, 100 oder 250 Todesfälle weniger wählen. Zwei Drittel wählten die richtige Antwort, 1. Sechzehn Prozent wählten 25, 15 % wählten 250.") },
      ],
      note: x(
        "Survey by Sarfati et al. (1998) and the gynecologists' vote, both as reported by Gigerenzer et al. (2007); Sarfati et al. was not read. The 150 gynecologists answered at a training session, by electronic vote.",
        "Anketa e Sarfati et al. (1998) dhe votimi i gjinekologëve, të dyja siç i raporton Gigerenzer et al. (2007); Sarfati et al. nuk u lexua. 150 gjinekologët u përgjigjën në një seancë trajnimi, me votim elektronik.",
        "Umfrage von Sarfati et al. (1998) und die Abstimmung der Gynäkologen, beide nach Gigerenzer et al. (2007); Sarfati et al. wurde nicht gelesen. Die 150 Gynäkologen antworteten bei einer Fortbildung per elektronischer Abstimmung."),
      source: ["rr-gigerenzer-2007"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Read it", "Lexoje", "Lies es"), x("through 1,000 people", "përmes 1.000 njerëzve", "durch 1.000 Menschen")],
      lead: x(
        "A screening test catches 90% of those who are ill and wrongly flags 9% of those who are well; 1% of the women screened are ill. What share of positive results is a real case? Given those percentages, 160 gynecologists answered anywhere from 1% to 90%; only 21% found the best answer.",
        "Një test depistimi kap 90% të të sëmurëve dhe sinjalizon gabimisht 9% të të shëndoshëve; 1% e grave të testuara janë të sëmura. Çfarë pjese e rezultateve pozitive është rast i vërtetë? Me këto përqindje, 160 gjinekologë dhanë përgjigje nga 1% deri në 90%; vetëm 21% gjetën përgjigjen më të mirë.",
        "Ein Suchtest erkennt 90 % der Kranken und schlägt bei 9 % der Gesunden fälschlich an; 1 % der untersuchten Frauen ist krank. Welcher Anteil der positiven Befunde ist ein echter Fall? Mit diesen Prozentangaben antworteten 160 Gynäkologen alles zwischen 1 % und 90 %; nur 21 % fanden die beste Antwort."),
      blocks: [
        { type: "chain", items: [
          { h: x("1,000 women", "1.000 gra", "1.000 Frauen"), p: x("start from a group, not from a percentage", "nis nga një grup, jo nga një përqindje", "von einer Gruppe ausgehen, nicht von einem Prozentsatz") },
          { h: x("10 ill", "10 të sëmura", "10 krank"), p: x("the base rate: 1% of 1,000", "norma bazë: 1% e 1.000", "die Basisrate: 1 % von 1.000") },
          { h: x("9 flagged", "9 të sinjalizuara", "9 positiv"), p: x("of the 10 who are ill", "nga 10 të sëmurat", "von den 10 Kranken") },
          { h: x("89 flagged", "89 të sinjalizuara", "89 positiv"), p: x("of the 990 who are well", "nga 990 të shëndoshat", "von den 990 Gesunden") },
          { h: x("9 of 98", "9 nga 98", "9 von 98"), p: x("about 1 positive result in 10 is a real case", "rreth 1 rezultat pozitiv në 10 është rast i vërtetë", "etwa 1 von 10 positiven Befunden ist ein echter Fall") },
        ] },
        { type: "p", text: x(
          "Told in these natural frequencies, the same problem was solved by 87% of the gynecologists after training. The test did not change; only the way of counting did. With a low base rate, most alarms are false even when the test is good.",
          "E treguar me këto frekuenca natyrore, e njëjta detyrë u zgjidh nga 87% e gjinekologëve pas trajnimit. Testi nuk ndryshoi; ndryshoi vetëm mënyra e numërimit. Me normë bazë të ulët, shumica e alarmeve janë të rreme edhe kur testi është i mirë.",
          "In diesen natürlichen Häufigkeiten erzählt, lösten nach der Schulung 87 % der Gynäkologen dieselbe Aufgabe. Der Test änderte sich nicht, nur die Art zu zählen. Bei niedriger Basisrate sind die meisten Alarme falsch, auch wenn der Test gut ist.") },
      ],
      note: x(
        "Gigerenzer et al. (2007): 160 gynecologists at a continuing-education session in 2007, before and after training in natural frequencies. The base rate of an alert on the shop floor is treated in Volume 3 of the treatise.",
        "Gigerenzer et al. (2007): 160 gjinekologë në një seancë edukimi të vazhdueshëm më 2007, para dhe pas trajnimit me frekuenca natyrore. Norma bazë e një alarmi në punë trajtohet në Vëllimin 3 të traktatit.",
        "Gigerenzer et al. (2007): 160 Gynäkologen bei einer Fortbildung 2007, vor und nach einer Schulung in natürlichen Häufigkeiten. Die Basisrate eines Alarms im Betrieb behandelt Band 3 des Traktats."),
      source: ["rr-gigerenzer-2007"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("More persuasive,", "Më bindëse,", "Überzeugender,"), x("not clearer", "jo më e qartë", "nicht klarer")],
      lead: x(
        "Elie Akl and colleagues pooled 35 studies with 83 comparisons for the Cochrane Collaboration in 2011. Patients and health professionals saw the same risk in different formats. Relative figures did not help people understand, but they made the effect look larger and persuaded more.",
        "Elie Akl dhe kolegët bashkuan 35 studime me 83 krahasime për Cochrane Collaboration më 2011. Pacientët dhe profesionistët e shëndetit panë të njëjtin rrezik në forma të ndryshme. Shifrat relative nuk i ndihmuan njerëzit të kuptonin, por e bënë efektin të dukej më i madh dhe bindën më shumë.",
        "Elie Akl und Kollegen fassten 2011 für die Cochrane Collaboration 35 Studien mit 83 Vergleichen zusammen. Patienten und Fachleute sahen dasselbe Risiko in verschiedenen Formaten. Relative Angaben halfen nicht beim Verstehen, ließen den Effekt aber größer wirken und überzeugten mehr."),
      blocks: [
        { type: "hbars", max: 1, source: ["rr-akl-2011"],
          label: x("Effect sizes (SMD) of one format over another, 35 studies (2011)", "Madhësi efekti (SMD) e një forme kundrejt tjetrës, 35 studime (2011)", "Effektgrößen (SMD) eines Formats gegenüber einem anderen, 35 Studien (2011)"),
          items: [
            { k: x("Frequencies vs %: understood", "Frekuenca kundrejt %: kuptimi", "Häufigkeiten statt %: verstanden"), v: 0.69, n: dec("0.69") },
            { k: x("Relative vs absolute: understood", "Relative kundrejt absolute: kuptimi", "Relativ statt absolut: verstanden"), v: 0.02, n: dec("0.02") },
            { k: x("Relative vs absolute: looks larger", "Relative kundrejt absolute: duket më e madhe", "Relativ statt absolut: wirkt größer"), v: 0.41, n: dec("0.41") },
            { k: x("Relative vs absolute: persuades", "Relative kundrejt absolute: bind", "Relativ statt absolut: überzeugt"), v: 0.66, n: dec("0.66"), alert: true },
          ] },
        { type: "p", text: x(
          "Health professionals did no better than patients. In one British study, 140 health-authority members judged four funding proposals that differed only in how the benefit was written; three noticed they were the same. None of the 35 studies measured what people actually did afterwards.",
          "Profesionistët e shëndetit nuk dolën më mirë se pacientët. Në një studim britanik, 140 anëtarë të autoriteteve shëndetësore vlerësuan katër propozime financimi që ndryshonin vetëm në mënyrën si ishte shkruar përfitimi; tre vunë re se ishin të njëjta. Asnjë nga 35 studimet nuk mati çfarë bënë njerëzit në të vërtetë më pas.",
          "Fachleute schnitten nicht besser ab als Patienten. In einer britischen Studie bewerteten 140 Mitglieder von Gesundheitsbehörden vier Förderanträge, die sich nur in der Darstellung des Nutzens unterschieden; drei bemerkten, dass sie gleich waren. Keine der 35 Studien maß, was die Menschen danach tatsächlich taten.") },
        { type: "callout", reading: true, text: x(
          "A relative figure adds conviction without adding understanding. The reviewers' advice is plain: if you give the relative change, give the base or the absolute change with it.",
          "Një shifër relative shton bindje pa shtuar kuptim. Këshilla e autorëve të rishikimit është e qartë: nëse jep ndryshimin relativ, jep bashkë me të bazën ose ndryshimin absolut.",
          "Eine relative Zahl erhöht die Überzeugung, nicht das Verständnis. Der Rat des Reviews ist schlicht: Wer die relative Änderung nennt, nennt die Basis oder die absolute Änderung dazu.") },
      ],
      note: x(
        "Akl et al. (2011), Cochrane review read in full; standardized mean differences; 0.69 equals about 1.4 points on a 10-point scale. Evidence quality moderate, low for “looks larger”; the frequency result comes from diagnostic and screening tests only. The study of 140 reviewers (Fahey et al., 1995) as reported by Gigerenzer et al. (2007).",
        "Akl et al. (2011), rishikim Cochrane i lexuar i plotë; diferenca mesatare të standardizuara; 0,69 u përgjigjet rreth 1,4 pikëve në një shkallë me 10 pikë. Cilësia e provave mesatare, e ulët për “duket më e madhe”; rezultati për frekuencat vjen vetëm nga testet diagnostike dhe të depistimit. Studimi i 140 vlerësuesve (Fahey et al., 1995) siç e raporton Gigerenzer et al. (2007).",
        "Akl et al. (2011), Cochrane-Review vollständig gelesen; standardisierte Mittelwertdifferenzen; 0,69 entspricht etwa 1,4 Punkten auf einer 10-Punkte-Skala. Evidenzqualität mittel, niedrig für „wirkt größer“; der Befund zu Häufigkeiten stammt nur aus Diagnose- und Suchtests. Die Studie mit 140 Gutachtern (Fahey et al., 1995) nach Gigerenzer et al. (2007)."),
      source: ["rr-akl-2011", "rr-gigerenzer-2007"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Four translations", "Katër përkthime", "Vier Übersetzungen"), x("for a KPI", "për një KPI", "für eine KPI")],
      lead: x(
        "Gigerenzer and colleagues pair each confusing format with a clear one. A relative risk reduction of 50% fits a fall from 200 to 100 in 10,000 and a fall from 2 to 1 in 10,000. From the absolute values the relative one can be worked out; the reverse is impossible.",
        "Gigerenzer dhe kolegët e çiftojnë çdo formë të paqartë me një të qartë. Një ulje relative e rrezikut me 50% i përshtatet një rënieje nga 200 në 100 në 10.000 dhe një rënieje nga 2 në 1 në 10.000. Nga vlerat absolute mund të nxirret ajo relative; e kundërta është e pamundur.",
        "Gigerenzer und Kollegen stellen jedem verwirrenden Format ein klares gegenüber. Eine relative Risikosenkung um 50 % passt zu einem Rückgang von 200 auf 100 unter 10.000 und zu einem von 2 auf 1 unter 10.000. Aus den absoluten Werten lässt sich der relative errechnen, umgekehrt nicht."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Relative → absolute", "Relative → absolute", "Relativ → absolut"), p: x("“down 50%” becomes “from 4 to 2 per 10,000 units”", "“ra 50%” bëhet “nga 4 në 2 për 10.000 njësi”", "„minus 50 %“ wird zu „von 4 auf 2 je 10.000 Einheiten“") },
          { h: x("Percent → points", "Përqindje → pikë", "Prozent → Punkte"), p: x("from 1.0% to 0.8% is 0.2 percentage points, or 20% less", "nga 1,0% në 0,8% janë 0,2 pikë përqindjeje, ose 20% më pak", "von 1,0 % auf 0,8 % sind 0,2 Prozentpunkte oder 20 % weniger") },
          { h: x("Probability → count", "Probabilitet → numër", "Wahrscheinlichkeit → Anzahl"), p: x("say of what group: per shift, per 1,000 orders, per month", "thuaj për cilin grup: për turn, për 1.000 porosi, për muaj", "sagen, wovon: je Schicht, je 1.000 Aufträge, je Monat") },
          { h: x("Same currency", "E njëjta monedhë", "Dieselbe Währung"), p: x("gains and losses in one format; 1 in 3 journal studies mixed them", "fitimet dhe humbjet në një formë; 1 në 3 studime në revista i përzinte", "Gewinne und Verluste im selben Format; 1 von 3 Fachstudien mischte sie") },
        ] },
        { type: "example", label: x("Hypothetical example, invented by the editors", "Shembull hipotetik, i shpikur nga redaksia", "Hypothetisches Beispiel, von der Redaktion erfunden"), text: x(
          "“Damage halved” sounds like a turnaround. Written in full it reads: 8 damaged units out of 20,000 in October, 4 out of 20,000 in November. Four fewer cases in a month; worth noting, too few to call a trend.",
          "“Dëmtimet u përgjysmuan” tingëllon si kthesë. E shkruar e plotë, lexohet: 8 njësi të dëmtuara nga 20.000 në tetor, 4 nga 20.000 në nëntor. Katër raste më pak në një muaj; ia vlen të shënohet, por janë shumë pak për ta quajtur prirje.",
          "„Schäden halbiert“ klingt nach Wende. Ausgeschrieben heißt es: 8 beschädigte Einheiten von 20.000 im Oktober, 4 von 20.000 im November. Vier Fälle weniger in einem Monat; erwähnenswert, aber zu wenig für einen Trend.") },
      ],
      note: x(
        "The four pairs follow Table 11 and the text of Gigerenzer et al. (2007), carried over to KPIs by the editors; the mixed formats in 1 in 3 studies are from Sedrakyan & Shih (2007), as reported there. Injury rates are in No. 87, regression to the mean in No. 82, the sickness rate in No. 92.",
        "Katër çiftet ndjekin Tabelën 11 dhe tekstin e Gigerenzer et al. (2007), të bartura te KPI-të nga redaksia; format e përziera në 1 në 3 studime janë nga Sedrakyan & Shih (2007), siç raportohen aty. Normat e lëndimeve janë te Nr. 87, kthimi drejt mesatares te Nr. 82, norma e sëmundjes te Nr. 92.",
        "Die vier Paare folgen Tabelle 11 und dem Text von Gigerenzer et al. (2007), von der Redaktion auf KPIs übertragen; die gemischten Formate in 1 von 3 Studien stammen von Sedrakyan & Shih (2007), wie dort berichtet. Unfallquoten stehen in Nr. 87, die Regression zur Mitte in Nr. 82, die Krankenquote in Nr. 92."),
      source: ["rr-gigerenzer-2007"],
    },
    {
      id: "tool", tool: "/tools/damage-control/", more: "how-we-worked-with-damage",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The change", "Raporti", "Der Bericht"), x("report", "i ndryshimit", "zur Änderung")],
      lead: x(
        "A card to fill in before a KPI change goes into a report or onto the board. Damage Control helps with the base: add the units handled and it turns a count of damaged units into a rate, DPMO and a sigma level.",
        "Një kartë që plotësohet para se ndryshimi i një KPI-je të hyjë në raport ose në tabelë. Damage Control ndihmon me bazën: shto njësitë e trajtuara dhe ai e kthen numrin e njësive të dëmtuara në normë, DPMO dhe nivel sigma.",
        "Eine Karte, die man ausfüllt, bevor eine KPI-Änderung in einen Bericht oder an die Tafel kommt. Damage Control hilft bei der Basis: Gibt man die bearbeiteten Einheiten ein, wird aus der Zahl beschädigter Einheiten eine Quote, DPMO und ein Sigma-Niveau."),
      blocks: [
        { type: "form", items: [
          { h: x("KPI and period", "KPI-ja dhe periudha", "KPI und Zeitraum"), hint: x("what is counted, in which weeks or months", "çfarë numërohet, në cilat javë ose muaj", "was gezählt wird, in welchen Wochen oder Monaten") },
          { h: x("The base", "Baza", "Die Basis"), hint: x("units, orders or shifts in each period", "njësitë, porositë ose turnet në çdo periudhë", "Einheiten, Aufträge oder Schichten je Zeitraum") },
          { h: x("Before and after", "Para dhe pas", "Vorher und nachher"), hint: x("the count and the rate, both values", "numri dhe norma, të dyja vlerat", "Anzahl und Quote, beide Werte") },
          { h: x("Absolute change", "Ndryshimi absolut", "Absolute Änderung"), hint: x("in points or per 1,000, written first", "në pikë ose për 1.000, i shkruar i pari", "in Punkten oder je 1.000, zuerst genannt") },
          { h: x("Relative change", "Ndryshimi relativ", "Relative Änderung"), hint: x("only next to the absolute one, never alone", "vetëm pranë atij absolut, kurrë vetëm", "nur neben der absoluten, nie allein") },
          { h: x("What got worse", "Çfarë u përkeqësua", "Was schlechter wurde"), hint: x("in the same format as what got better", "në të njëjtën formë si ajo që u përmirësua", "im selben Format wie das, was besser wurde") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on the advice of Akl et al. (2011) and Gigerenzer et al. (2007). It has not been tested as a reporting format. Whether a change is real or noise is a separate question, taken up in No. 82.",
        "Karta është propozim i redaksisë, i ndërtuar mbi këshillën e Akl et al. (2011) dhe Gigerenzer et al. (2007). Nuk është provuar si formë raportimi. Nëse një ndryshim është i vërtetë apo zhurmë është pyetje më vete, e trajtuar te Nr. 82.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf den Rat von Akl et al. (2011) und Gigerenzer et al. (2007). Als Berichtsformat ist sie nicht geprüft. Ob eine Änderung echt ist oder Rauschen, ist eine eigene Frage, behandelt in Nr. 82."),
      source: ["rr-akl-2011", "rr-gigerenzer-2007"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
