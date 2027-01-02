// Nga terreni (From the Floor, Aus der Praxis), issue 8, January 2027: The KPIs the team trusts. Written in the format
// of the Management Review (lib/weekly/issues), drawn by the same pages under the name of the magazine
// (src/_data/magazine.js). The trend and the research are the editors', from the sources below, all of them checked
// already for the Management Review (Nos. 7, 19, 30, 37, 43, 87); the Qlik release was opened again for this issue.
// "From the floor" is passages from Stiven Janaqi's essays, shortened by whole sentences, not rewritten. The Albanian
// draft and its fact check: docs/revista/numri-08.md.
import { x, pc } from "../weekly/common.js";

// "0.42" in English, "0,42" in Albanian and German.
const dec = (n) => x(n, n.replaceAll(".", ","), n.replaceAll(".", ","));

export default {
  number: 8,
  slug: "nga-terreni-08",
  block: "kpi",
  date: x("January 2027", "Janar 2027", "Januar 2027"),
  theme: [x("The KPIs", "KPI-të që", "Die KPIs, denen"), x("the team trusts", "ekipi u beson", "das Team vertraut")],
  sub: x(
    "A measure changes the work only when the team believes it: data people doubt, the target that stops measuring, goals and feedback that backfire in the research, answers from the floor, and a daily board.",
    "Një tregues e ndryshon punën vetëm kur ekipi i beson: të dhënat për të cilat njerëzit dyshojnë, objektivi që pushon së maturi, qëllimet dhe feedback-u që kthehen kundër sipas kërkimeve, përgjigje nga terreni, dhe një tabelë e ditës.",
    "Eine Kennzahl verändert die Arbeit nur, wenn das Team ihr glaubt: Daten, an denen Menschen zweifeln, das Ziel, das nicht mehr misst, Ziele und Feedback, die nach hinten losgehen, Antworten aus der Praxis und ein Tagesboard."),
  // For Publications and the lists of issues.
  lead: x(
    "A measure changes the work only when the team understands it, can influence it and believes it. Otherwise it is gamed or ignored.",
    "Një tregues e ndryshon punën vetëm kur ekipi e kupton, mund të ndikojë te ai dhe i beson. Përndryshe manipulohet ose shpërfillet.",
    "Eine Kennzahl ändert die Arbeit nur, wenn das Team sie versteht, beeinflussen kann und ihr glaubt. Sonst wird sie ausgetrickst oder ignoriert."),
  seo: x(
    "KPIs the team trusts: trust in data, Goodhart's law, goal setting and feedback that backfire, answers from the floor and a daily SQDCP board.",
    "KPI-të që ekipi u beson: besimi te të dhënat, ligji i Goodhart-it, qëllimet dhe feedback-u që kthehen kundër, përgjigje nga terreni dhe një tabelë SQDCP.",
    "Kennzahlen, denen das Team vertraut: Vertrauen in Daten, Goodharts Gesetz, Ziele und Feedback, die schaden, Antworten aus der Praxis, ein SQDCP-Board."),
  feature: x(
    "Most employees see data as an asset, yet only about a third trust their decisions more when they rest on it. Issue 8 asks why: data with errors, a measure that turns into a target, goals and feedback that can lower the work they were meant to raise. Stiven Janaqi answers from the floor, and a daily board for a ten-minute huddle closes the issue.",
    "Shumica e punonjësve i shohin të dhënat si pasuri, por vetëm rreth një e treta u besojnë më shumë vendimeve të tyre kur mbështeten te to. Numri 8 pyet pse: të dhëna me gabime, një tregues që kthehet në objektiv, qëllime dhe feedback që mund ta ulin punën që duhej ta ngrinin. Stiven Janaqi përgjigjet nga terreni, dhe numri mbyllet me një tabelë të ditës për një takim prej dhjetë minutash.",
    "Die meisten Beschäftigten sehen Daten als Wert, aber nur etwa ein Drittel vertraut den eigenen Entscheidungen mehr, wenn sie auf Daten beruhen. Ausgabe 8 fragt, warum: fehlerhafte Daten, eine Kennzahl, die zum Ziel wird, Ziele und Feedback, die die Arbeit senken können, die sie heben sollten. Stiven Janaqi antwortet aus der Praxis; ein Tagesboard für ein Huddle von zehn Minuten schließt die Ausgabe ab."),
  figure: { n: pc(37), by: "Accenture & Qlik, 2020", t: x(
    "of employees in nine countries said in 2019 that they trust their decisions more when they are based on data.",
    "e punonjësve në nëntë vende thanë më 2019 se u besojnë më shumë vendimeve të tyre kur mbështeten te të dhënat.",
    "der Beschäftigten in neun Ländern sagten 2019, dass sie ihren Entscheidungen mehr vertrauen, wenn sie auf Daten beruhen.") },
  teasers: [
    { page: "trend", kicker: x("Trend of the month", "Trendi i muajit", "Trend des Monats"),
      title: x("An asset, not yet a habit", "Një pasuri, jo ende zakon", "Ein Wert, noch keine Gewohnheit") },
    { page: "target", kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: x("When a measure becomes a target", "Kur masa bëhet objektiv", "Wenn die Kennzahl zum Ziel wird") },
    { page: "floor", kicker: x("From the floor", "Si e shoh nga terreni", "Aus der Praxis"),
      title: x("Read fairly", "Lexuar drejt", "Fair gelesen") },
  ],
  sources: [
    { id: "accenture-qlik-2020", by: "Accenture & Qlik for The Data Literacy Project, survey by Opinium", year: 2020, title: "The Human Impact of Data Literacy", url: "https://www.qlik.com/us/news/company/press-room/press-releases/data-skills-gap-is-costing-organizations-billions-in-lost-productivity" },
    { id: "nagle-redman-sammon-2017", by: "Tadhg Nagle, Thomas C. Redman & David Sammon, Harvard Business Review", year: 2017, title: "Only 3% of Companies’ Data Meets Basic Quality Standards", url: "https://hbr.org/2017/09/only-3-of-companies-data-meets-basic-quality-standards" },
    { id: "goodhart-1975", by: "Charles Goodhart", year: 1975, title: "Problems of Monetary Management: The U.K. Experience",
      via: x("Bevan & Hood (2006), quoting the 1984 reprint", "Bevan & Hood (2006), që citojnë ribotimin e 1984", "Bevan & Hood (2006), die den Nachdruck von 1984 zitieren") },
    { id: "strathern-1997", by: "Marilyn Strathern, European Review", year: 1997, title: "‘Improving ratings’: audit in the British University system", url: "https://www.cambridge.org/core/journals/european-review/article/improving-ratings-audit-in-the-british-university-system/FC2EE640C0C44E3DB87C29FB666E9AAB" },
    { id: "gl-campbell-1979", by: "Donald T. Campbell, Evaluation and Program Planning", year: 1979, title: "Assessing the impact of planned social change", url: "https://doi.org/10.1016/0149-7189(79)90048-X",
      via: x("Dartmouth occasional paper (1976), reprinted in the Journal of MultiDisciplinary Evaluation (2011)", "punimit të Dartmouth (1976), ribotuar në Journal of MultiDisciplinary Evaluation (2011)", "ein Dartmouth Occasional Paper (1976), nachgedruckt im Journal of MultiDisciplinary Evaluation (2011)") },
    { id: "gl-bevan-hood-2006", by: "Gwyn Bevan & Christopher Hood, Public Administration", year: 2006, title: "What’s measured is what matters: targets and gaming in the English public health care system", url: "https://doi.org/10.1111/j.1467-9299.2006.00600.x" },
    { id: "locke-latham-2002", by: "Edwin A. Locke & Gary P. Latham, American Psychologist", year: 2002, title: "Building a Practically Useful Theory of Goal Setting and Task Motivation", url: "https://doi.org/10.1037/0003-066X.57.9.705" },
    { id: "ordonez-2009", by: "Lisa D. Ordóñez, Maurice E. Schweitzer, Adam D. Galinsky & Max H. Bazerman", year: 2009, title: "Goals Gone Wild: The Systematic Side Effects of Overprescribing Goal Setting", url: "https://repository.upenn.edu/mgmt_papers/325",
      via: x("The authors' manuscript (Penn repository)", "dorëshkrimit të autorëve (arkivi i Penn)", "das Autorenmanuskript (Penn-Repositorium)") },
    { id: "locke-latham-2009", by: "Edwin A. Locke & Gary P. Latham, Academy of Management Perspectives", year: 2009, title: "Has Goal Setting Gone Wild, or Have Its Attackers Abandoned Good Scholarship?",
      via: x("Bibliographic record (Crossref)", "regjistrimit bibliografik (Crossref)", "den bibliografischen Eintrag (Crossref)") },
    { id: "kluger-denisi-1996", by: "Avraham N. Kluger & Angelo DeNisi, Psychological Bulletin", year: 1996, title: "The effects of feedback interventions on performance", url: "https://doi.org/10.1037/0033-2909.119.2.254" },
    { id: "injury-gao-2009", by: "US Government Accountability Office", year: 2009, title: "Workplace Safety and Health: Enhancing OSHA's Records Audit Process Could Improve the Accuracy of Worker Injury and Illness Data (GAO-10-10)", url: "https://www.gao.gov/assets/gao-10-10.pdf" },
  ],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Every team has numbers on a screen or a board. Some change the work; others are gamed, doubted or no longer read. This issue asks what makes the difference: a measure changes behaviour only when the team understands it, can influence it and believes it.",
        "Çdo ekip ka numra në një ekran ose në një tabelë. Disa e ndryshojnë punën; të tjerët manipulohen, vihen në dyshim ose nuk lexohen më. Ky numër pyet ku qëndron dallimi: një tregues e ndryshon sjelljen vetëm kur ekipi e kupton, mund të ndikojë te ai dhe i beson.",
        "Jedes Team hat Zahlen auf einem Bildschirm oder an einer Tafel. Manche verändern die Arbeit; andere werden ausgetrickst, angezweifelt oder nicht mehr gelesen. Diese Ausgabe fragt, woran das liegt: Eine Kennzahl verändert Verhalten nur, wenn das Team sie versteht, beeinflussen kann und ihr glaubt."),
      body: x(
        "In a survey of 9,000 employees, 87% saw data as an asset, but only 37% trusted their decisions more when they were based on it. Once a measure becomes a target, it can stop measuring: English hospitals reported 96% of patients seen within four hours, patients said 77%. Specific goals raise performance and can also invite cheating, and over a third of feedback interventions lowered it. Stiven Janaqi answers from the floor, and a daily board closes the issue.",
        "Në një anketë me 9.000 punonjës, 87% i shihnin të dhënat si pasuri, por vetëm 37% u besonin më shumë vendimeve kur mbështeteshin te to. Kur një tregues bëhet objektiv, mund të pushojë së maturi: spitalet angleze raportuan se 96% e pacientëve u panë brenda katër orëve, pacientët thanë 77%. Qëllimet specifike e rritin performancën, por mund të nxitin edhe mashtrimin, dhe mbi një e treta e ndërhyrjeve me feedback e ulën atë. Stiven Janaqi përgjigjet nga terreni, dhe numri mbyllet me një tabelë të ditës.",
        "In einer Umfrage unter 9.000 Beschäftigten sahen 87 % Daten als Wert, aber nur 37 % vertrauten ihren Entscheidungen mehr, wenn sie auf Daten beruhten. Wird eine Kennzahl zum Ziel, misst sie womöglich nicht mehr: Englische Kliniken meldeten 96 % der Patienten binnen vier Stunden behandelt, Patienten sagten 77 %. Konkrete Ziele steigern die Leistung und können auch zum Schummeln verleiten, und über ein Drittel der Feedback-Interventionen senkte sie. Stiven Janaqi antwortet aus der Praxis, und ein Tagesboard schließt die Ausgabe."),
    },
    {
      id: "trend",
      kicker: x("Trend of the month", "Trendi i muajit", "Trend des Monats"),
      title: [x("An asset,", "Një pasuri,", "Ein Wert,"), x("not yet a habit", "jo ende zakon", "noch keine Gewohnheit")],
      lead: x(
        "In September 2019 Opinium surveyed 9,000 full-time employees in nine countries, Germany among them, for Accenture and Qlik. Nearly all saw data as an asset; far fewer relied on it.",
        "Në shtator 2019, Opinium anketoi për Accenture dhe Qlik 9.000 punonjës me kohë të plotë në nëntë vende, mes tyre Gjermania. Pothuajse të gjithë i shihnin të dhënat si pasuri; shumë më pak mbështeteshin te to.",
        "Im September 2019 befragte Opinium für Accenture und Qlik 9.000 Vollzeitbeschäftigte in neun Ländern, darunter Deutschland. Fast alle sahen Daten als Wert; weit weniger verließen sich darauf."),
      blocks: [
        { type: "hbars", max: 100, source: ["accenture-qlik-2020"],
          label: x("Employees in nine countries, September 2019 (self-reported)", "Punonjës në nëntë vende, shtator 2019 (vetëdeklarim)", "Beschäftigte in neun Ländern, September 2019 (Selbstauskunft)"),
          items: [
            { k: x("See data as an asset", "I shohin të dhënat si pasuri", "Sehen Daten als Wert"), v: 87, n: pc(87) },
            { k: x("Often trust a gut feeling instead of data", "Shpesh i besojnë ndjesisë në vend të të dhënave", "Folgen oft dem Bauchgefühl statt Daten"), v: 48, n: pc(48) },
            { k: x("Trust their decisions more when based on data", "U besojnë më shumë vendimeve kur mbështeten te të dhënat", "Vertrauen Entscheidungen mehr, wenn sie auf Daten beruhen"), v: 37, n: pc(37), alert: true },
            { k: x("Would find another way to do a task without data", "Do të gjenin një mënyrë tjetër pa të dhëna", "Würden einen Weg ohne Daten suchen"), v: 36, n: pc(36) },
          ] },
        { type: "p", text: x(
          "The doubt has a basis. Nagle, Redman and Sammon had 75 managers check the last 100 records of their own units: on average, 47% of newly created records had at least one critical error, and fewer than 3% of the scores met the level the managers themselves called acceptable.",
          "Dyshimi ka bazë. Nagle, Redman dhe Sammon u kërkuan 75 drejtuesve të kontrollonin 100 regjistrimet e fundit të njësive të tyre: mesatarisht, 47% e regjistrimeve të reja kishin të paktën një gabim kritik, dhe më pak se 3% e rezultateve arritën nivelin që vetë drejtuesit e quanin të pranueshëm.",
          "Der Zweifel hat einen Grund. Nagle, Redman und Sammon ließen 75 Führungskräfte die letzten 100 Datensätze ihrer eigenen Einheiten prüfen: Im Schnitt hatten 47 % der neu angelegten Datensätze mindestens einen kritischen Fehler, und weniger als 3 % der Werte erreichten das Niveau, das die Führungskräfte selbst annehmbar nannten.") },
        { type: "callout", reading: true, text: x(
          "A number reaches the screen in seconds. The team's trust in it takes longer, and wrong data loses it fast.",
          "Një numër arrin në ekran për pak sekonda. Besimi i ekipit te ai kërkon më shumë kohë, dhe të dhënat e gabuara e humbin shpejt.",
          "Eine Zahl ist in Sekunden auf dem Bildschirm. Das Vertrauen des Teams braucht länger, und falsche Daten verspielen es schnell.") },
      ],
      note: x(
        "Accenture & Qlik: self-reports, commissioned by a firm that sells analytics software. Data quality: 75 measurements over two years, managers in executive courses in Ireland. More in Management Review Nos. 30 and 37.",
        "Accenture & Qlik: vetëdeklarime, me porosi të një firme që shet programe analitike. Cilësia e të dhënave: 75 matje gjatë dy vjetëve, drejtues në kurse ekzekutive në Irlandë. Më shumë te Management Review Nr. 30 dhe 37.",
        "Accenture & Qlik: Selbstauskünfte, beauftragt von einer Firma, die Analysesoftware verkauft. Datenqualität: 75 Messungen über zwei Jahre, Führungskräfte in Weiterbildungskursen in Irland. Mehr in Management Review Nr. 30 und 37."),
      source: ["accenture-qlik-2020", "nagle-redman-sammon-2017"],
    },
    {
      id: "target",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("When a measure", "Kur masa", "Wenn die Kennzahl"), x("becomes a target", "bëhet objektiv", "zum Ziel wird")],
      lead: x(
        "“When a measure becomes a target, it ceases to be a good measure”: Marilyn Strathern gave Goodhart's law its short form in 1997. In English emergency departments, four hours was a key target, and the official figures can be set next to what patients said.",
        "“Kur një masë bëhet objektiv, ajo pushon së qeni një masë e mirë”: Marilyn Strathern i dha ligjit të Goodhart-it formën e shkurtër më 1997. Në urgjencat angleze, katër orët ishin një objektiv kyç, dhe shifrat zyrtare mund të vihen pranë asaj që thanë pacientët.",
        "„Wenn eine Kennzahl zum Ziel wird, hört sie auf, eine gute Kennzahl zu sein“: Marilyn Strathern gab Goodharts Gesetz 1997 seine kurze Form. In englischen Notaufnahmen waren vier Stunden ein Schlüsselziel, und die amtlichen Zahlen lassen sich neben das stellen, was Patienten sagten."),
      blocks: [
        { type: "hbars", max: 100, source: ["gl-bevan-hood-2006"],
          label: x("Patients in English A&E seen within four hours", "Pacientë në urgjencat angleze të parë brenda katër orëve", "Patienten in englischen Notaufnahmen, binnen vier Stunden behandelt"),
          items: [
            { k: x("Official figure, 2004/05", "Shifra zyrtare, 2004/05", "Amtliche Zahl, 2004/05"), v: 96, n: pc(96) },
            { k: x("Patient survey, 2004/05", "Anketa e pacientëve, 2004/05", "Patientenumfrage, 2004/05"), v: 77, n: pc(77), alert: true },
            { k: x("Patient survey, 2002/03", "Anketa e pacientëve, 2002/03", "Patientenumfrage, 2002/03"), v: 69, n: pc(69) },
          ] },
        { type: "p", text: x(
          "Ambulances had to reach 75% of life-threatening calls within eight minutes; in a third of ambulance trusts, inspectors found times “corrected” to under eight. In an employment office Campbell cites, staff counted by placements took the easiest cases.",
          "Ambulancat duhej të arrinin 75% të thirrjeve për raste që rrezikojnë jetën brenda tetë minutave; në një të tretën e shërbimeve të ambulancës, inspektorët gjetën kohë të “korrigjuara” nën tetë minuta. Në një zyrë punësimi që citon Campbell-i, punonjësit e matur me numrin e punësimeve merrnin rastet më të lehta.",
          "Rettungswagen mussten 75 % der lebensbedrohlichen Notrufe in acht Minuten erreichen; in einem Drittel der Rettungsdienste fanden Prüfer auf unter acht Minuten „korrigierte“ Zeiten. In einem Arbeitsamt, das Campbell nennt, nahmen Beschäftigte, die nach Vermittlungen gezählt wurden, die leichtesten Fälle.") },
        { type: "callout", reading: true, text: x(
          "When pressure rests on the number, people steer the number. A second source shows whether the work moved too.",
          "Kur presioni bie mbi numrin, njerëzit drejtojnë numrin. Një burim i dytë tregon nëse lëvizi edhe puna.",
          "Lastet der Druck auf der Zahl, steuern Menschen die Zahl. Eine zweite Quelle zeigt, ob sich auch die Arbeit bewegt hat.") },
      ],
      note: x(
        "Hospitals reported the official figures, patients answered the surveys: the gap is a warning sign, not a measure of gaming. Goodhart's paper (1975) is quoted as Bevan & Hood give it. More in Management Review No. 43.",
        "Shifrat zyrtare i raportuan spitalet, anketat i plotësuan pacientët: dallimi është shenjë paralajmëruese, jo matje e lojës me numrat. Punimi i Goodhart-it (1975) citohet siç e japin Bevan & Hood. Më shumë te Management Review Nr. 43.",
        "Die amtlichen Zahlen meldeten die Kliniken, die Umfragen beantworteten Patienten: Die Lücke ist ein Warnsignal, kein Maß für Manipulation. Goodharts Aufsatz (1975) wird zitiert, wie Bevan & Hood ihn wiedergeben. Mehr in Management Review Nr. 43."),
      source: ["gl-bevan-hood-2006", "strathern-1997", "goodhart-1975", "gl-campbell-1979"],
    },
    {
      id: "goals",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Goals", "Qëllimet", "Ziele"), x("cut both ways", "presin nga dy anët", "wirken in beide Richtungen")],
      lead: x(
        "Locke and Latham summed up decades of research: specific, difficult goals consistently led to higher performance than urging people to do their best. The effect depends on commitment, on feedback and on how complex the task is.",
        "Locke dhe Latham përmblodhën dekada kërkimesh: qëllimet specifike dhe të vështira çuan vazhdimisht në performancë më të lartë se nxitja “bëj më të mirën”. Efekti varet nga angazhimi, nga feedback-u dhe nga sa e ndërlikuar është detyra.",
        "Locke und Latham fassten Jahrzehnte der Forschung zusammen: Konkrete, schwere Ziele führten durchweg zu höherer Leistung als die Aufforderung, sein Bestes zu geben. Die Wirkung hängt von Bindung, Feedback und der Komplexität der Aufgabe ab."),
      blocks: [
        { type: "figures", compact: true, source: ["locke-latham-2002", "ordonez-2009"], items: [
          { n: dec("0.42–0.80"), t: x("effect sizes of specific, difficult goals over “do your best” in meta-analyses (2002)", "madhësitë e efektit të qëllimeve specifike e të vështira kundrejt “bëj më të mirën” në meta-analiza (2002)", "Effektstärken konkreter, schwerer Ziele gegenüber „Gib dein Bestes“ in Meta-Analysen (2002)") },
          { n: x("$147", "147 $", "147 $"), t: x("an hour: the sales goal a US car-repair chain set its staff in the early 1990s", "në orë: objektivi i shitjeve që një zinxhir riparimesh makinash në SHBA u vuri punonjësve në fillim të viteve 1990", "pro Stunde: das Verkaufsziel, das eine US-Werkstattkette Anfang der 1990er-Jahre ihren Beschäftigten vorgab") },
        ] },
        { type: "p", text: x(
          "In that chain, staff overcharged and did repairs no one needed. Ordóñez and colleagues call goals a prescription-strength medication with side effects: a narrow focus, more unethical behaviour, distorted risk-taking. In a laboratory study, people with a specific, challenging goal overstated their results more often than people without one, above all when they had just fallen short.",
          "Në atë zinxhir, punonjësit faturuan më shumë dhe bënë riparime që s'i duheshin askujt. Ordóñez dhe kolegët i quajnë qëllimet ilaç me recetë, me efekte anësore: fokus i ngushtë, më shumë sjellje joetike, rrezik i shtrembëruar. Në një studim laboratorik, njerëzit me një qëllim specifik e sfidues i fryjnë rezultatet më shpesh se ata pa qëllim, sidomos kur sapo kanë mbetur pak poshtë tij.",
          "In dieser Kette berechneten die Beschäftigten zu viel und machten unnötige Reparaturen. Ordóñez und Kollegen nennen Ziele ein verschreibungspflichtiges Medikament mit Nebenwirkungen: enger Fokus, mehr unethisches Verhalten, verzerrte Risikobereitschaft. In einer Laborstudie übertrieben Menschen mit einem konkreten, schweren Ziel ihre Ergebnisse öfter als Menschen ohne Ziel, vor allem wenn sie es knapp verfehlt hatten.") },
        { type: "callout", reading: true, text: x(
          "A goal the team can reach by honest work pulls it forward. A goal it can reach only on paper teaches it to write.",
          "Një qëllim që ekipi e arrin me punë të ndershme e tërheq përpara. Një qëllim që arrihet vetëm në letër e mëson të shkruajë.",
          "Ein Ziel, das das Team mit ehrlicher Arbeit erreicht, bringt es voran. Ein Ziel, das nur auf dem Papier erreichbar ist, lehrt es, zu schreiben.") },
      ],
      note: x(
        "The car-repair case and the laboratory study as cited by Ordóñez et al. (2009); Locke and Latham replied the same year. Read in full: Locke & Latham (2002) and the authors' manuscript of Ordóñez et al. More in Management Review Nos. 7 and 43.",
        "Rasti i riparimeve të makinave dhe studimi laboratorik sipas Ordóñez et al. (2009); Locke dhe Latham u përgjigjën po atë vit. Të lexuara të plota: Locke & Latham (2002) dhe dorëshkrimi i autorëve i Ordóñez et al. Më shumë te Management Review Nr. 7 dhe 43.",
        "Der Werkstattfall und die Laborstudie nach Ordóñez et al. (2009); Locke und Latham antworteten im selben Jahr. Im Volltext gelesen: Locke & Latham (2002) und das Autorenmanuskript von Ordóñez et al. Mehr in Management Review Nr. 7 und 43."),
      source: ["locke-latham-2002", "ordonez-2009", "locke-latham-2009"],
    },
    {
      id: "feedback",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The task,", "Puna,", "Die Aufgabe,"), x("not the person", "jo personi", "nicht die Person")],
      lead: x(
        "Kluger and DeNisi pooled 607 effects of feedback on performance, with 23,663 observations. On average feedback helped, but over a third of the interventions lowered performance.",
        "Kluger dhe DeNisi bashkuan 607 efekte të feedback-ut te performanca, me 23.663 vëzhgime. Mesatarisht feedback-u ndihmoi, por mbi një e treta e ndërhyrjeve e ulën performancën.",
        "Kluger und DeNisi fassten 607 Effekte von Feedback auf Leistung zusammen, mit 23.663 Beobachtungen. Im Schnitt half Feedback, aber über ein Drittel der Interventionen senkte die Leistung."),
      blocks: [
        { type: "donut", v: 38, n: x(">38%", ">38%", ">38 %"), source: ["kluger-denisi-1996"], t: x(
          "of the feedback effects were negative (1996). Effectiveness fell as attention moved from the task to the self.",
          "e efekteve të feedback-ut ishin negative (1996). Efektiviteti binte sa më shumë që vëmendja kalonte nga detyra te vetja.",
          "der Feedback-Effekte waren negativ (1996). Die Wirkung sank, je mehr sich die Aufmerksamkeit von der Aufgabe zur eigenen Person verlagerte.") },
        { type: "p", text: x(
          "When a number brings blame, the report changes too. In 2009 the US GAO surveyed occupational health practitioners: 67% had seen workers fear discipline for reporting an injury, and over a third had been asked for treatment that kept a case off the log but was not enough to treat it.",
          "Kur një numër sjell faj, ndryshon edhe raportimi. Më 2009, GAO e SHBA-së anketoi mjekë dhe profesionistë të tjerë të shëndetit në punë: 67% kishin parë punonjës që kishin frikë nga ndëshkimi po të raportonin një lëndim, dhe mbi një e treta ishin pyetur për trajtim që e mbante rastin jashtë regjistrit, por nuk mjaftonte për ta kuruar.",
          "Bringt eine Zahl Schuld, ändert sich auch die Meldung. 2009 befragte der US-Rechnungshof GAO Fachleute der Arbeitsmedizin: 67 % hatten erlebt, dass Beschäftigte Strafen für die Meldung einer Verletzung fürchteten, und über ein Drittel war um eine Behandlung gebeten worden, die den Fall aus dem Verzeichnis hielt, aber zur Heilung nicht reichte.") },
        { type: "callout", reading: true, text: x(
          "Feedback about the work helps the work. A number used to blame the person teaches people to hide the number.",
          "Feedback-u për punën e ndihmon punën. Një numër i përdorur për të fajësuar personin i mëson njerëzit ta fshehin numrin.",
          "Feedback zur Arbeit hilft der Arbeit. Eine Zahl, mit der man die Person beschuldigt, lehrt Menschen, die Zahl zu verbergen.") },
      ],
      note: x(
        "Meta-analysis of 131 papers, average effect d = 0.41; read in full. GAO: 504 of 1,131 practitioners answered (45%), about worksites in 2008. More in Management Review Nos. 19 and 87.",
        "Meta-analizë me 131 punime, efekti mesatar d = 0,41; e lexuar e plotë. GAO: u përgjigjën 504 nga 1.131 profesionistë (45%), për vendet e punës më 2008. Më shumë te Management Review Nr. 19 dhe 87.",
        "Meta-Analyse von 131 Arbeiten, mittlerer Effekt d = 0,41; im Volltext gelesen. GAO: 504 von 1.131 Fachleuten antworteten (45 %), zu Arbeitsstätten im Jahr 2008. Mehr in Management Review Nr. 19 und 87."),
      source: ["kluger-denisi-1996", "injury-gao-2009"],
    },
    {
      id: "floor",
      kicker: x("From the floor", "Si e shoh nga terreni", "Aus der Praxis"),
      title: [x("Read", "Lexuar", "Fair"), x("fairly", "drejt", "gelesen")],
      lead: x(
        "Stiven Janaqi has been a Team Leader and an Area Manager in last-mile logistics and works today as a Night Auditor in hospitality.",
        "Stiven Janaqi ka qenë Team Leader dhe Area Manager në logjistikën e miljes së fundit, dhe sot punon si Night Auditor në hoteleri.",
        "Stiven Janaqi war Team Leader und Area Manager in der Last-Mile-Logistik und arbeitet heute als Night Auditor in der Hotellerie."),
      blocks: [
        { type: "qa", sign: "Stiven Janaqi", items: [
          { q: x("When does a team trust a KPI?", "Kur i beson ekipi një KPI-je?", "Wann vertraut ein Team einer Kennzahl?"), a: [
            x("A KPI the team trusts is not necessarily the one that always shows green. It is the one that measures clearly, is read fairly and helps people understand what they can do better.", "Një KPI që ekipi i beson nuk është domosdoshmërisht ajo që del gjithmonë e gjelbër, por ajo që mat qartë, lexohet drejt dhe i ndihmon njerëzit të kuptojnë çfarë mund të bëjnë më mirë.", "Eine Kennzahl, der das Team vertraut, ist nicht unbedingt die, die immer grün ist, sondern die, die klar misst, fair gelesen wird und den Menschen hilft zu verstehen, was sie besser machen können."),
            x("The practical meaning of an indicator and the official formula a company uses are two different things, and the difference matters. If the team understands a KPI one way and the report calculates it another, trust is lost before the first result is even seen.", "Kuptimi praktik i një treguesi dhe formula zyrtare që përdor një kompani janë dy gjëra të ndryshme, dhe dallimi ka rëndësi. Nëse ekipi e kupton një KPI në një mënyrë dhe raporti e llogarit në një tjetër, besimi humbet që para se të shihet rezultati i parë.", "Die praktische Bedeutung eines Werts und die offizielle Formel, die ein Unternehmen verwendet, sind zwei verschiedene Dinge, und der Unterschied zählt. Wenn das Team eine Kennzahl auf die eine Weise versteht und der Bericht sie auf eine andere berechnet, geht Vertrauen verloren, bevor das erste Ergebnis überhaupt zu sehen ist."),
          ] },
          { q: x("What does the number in the report not show?", "Çfarë nuk tregon numri në raport?", "Was zeigt die Zahl im Bericht nicht?"), a: [
            x("In Excel, a mistake is a number. On the ramp, it has an address, and that address does not always make it onto the dashboard.", "Në Excel, gabimi është një numër. Në rampë, ka një adresë, dhe kjo adresë nuk del gjithmonë në panel.", "In Excel ist ein Fehler eine Zahl. An der Rampe hat er eine Adresse, und die taucht im Dashboard nicht immer auf."),
            x("The table still has its value: without it you would not even know you had to go to the ramp. But the table is the starting point, not the answer. Treat the number as the answer, and you punish the driver for a bag that was never in his trolley.", "Tabela gjithsesi ka vlerën e saj: pa të nuk do ta dije as që duhet të shkosh në rampë. Por tabela është pika e nisjes, jo përgjigjja. Po ta trajtosh numrin si përgjigje, e ndëshkon shoferin për një çantë që nuk ka qenë kurrë në karrocën e tij.", "Wertlos ist die Tabelle trotzdem nicht: Ohne sie wüssten Sie nicht einmal, dass Sie an die Rampe gehen müssen. Aber die Tabelle ist der Ausgangspunkt, nicht die Antwort. Wer die Zahl für die Antwort hält, bestraft den Fahrer für eine Tasche, die nie in seinem Wagen war."),
          ] },
          { q: x("And when the dashboard turns red?", "Po kur paneli skuqet?", "Und wenn das Dashboard rot wird?"), a: [
            x("A red number is not the floor. It is a report about the floor, and a report has an age.", "Një numër i kuq nuk është terreni. Është një raport për terrenin, dhe çdo raport ka vjetërsinë e vet.", "Eine rote Zahl ist nicht das, was vor Ort passiert. Sie ist ein Bericht darüber, und ein Bericht hat ein Alter."),
            x("Look at the reds that led to no action because, when you checked them, they had already been solved or were not problems. If they are the majority, the alarm is training everyone to ignore it.", "Shiko të kuqet që nuk çuan në asnjë veprim, sepse kur i kontrollove ishin zgjidhur tashmë ose nuk ishin fare probleme. Nëse janë shumica, alarmi po i mëson të gjithë ta shpërfillin.", "Schauen Sie sich die roten Werte an, die zu keiner Handlung geführt haben, weil das Problem bei der Prüfung schon gelöst war oder gar keines vorlag. Sind sie in der Mehrheit, erzieht der Alarm alle dazu, ihn zu ignorieren."),
          ] },
        ] },
        { type: "callout", label: x("A question for you", "Pyetja për ty", "Eine Frage an Sie"), text: x(
          "Which number on your board would your team explain the way your report calculates it?",
          "Cilin numër në tabelën tënde do ta shpjegonte ekipi yt njësoj si e llogarit raporti?",
          "Welche Zahl auf Ihrem Board würde Ihr Team so erklären, wie Ihr Bericht sie berechnet?") },
      ],
      note: x(
        "Passages from the essays “KPIs the team trusts”, “KPIs do not improve in Excel” and “When the dashboard turns red before you”, shortened, not rewritten.",
        "Pjesë nga esetë “KPI-të që ekipi u beson”, “KPI-të nuk përmirësohen në Excel” dhe “Kur paneli skuqet para teje”, të shkurtuara, jo të rishkruara.",
        "Passagen aus den Essays „Kennzahlen, denen das Team vertraut“, „Kennzahlen werden nicht in Excel besser“ und „Wenn das Dashboard vor Ihnen rot wird“, gekürzt, nicht umgeschrieben."),
    },
    {
      id: "tool", tool: "/tools/daily-board/", more: "kpis-the-team-trusts",
      kicker: x("Tool of the month", "Mjeti i muajit", "Werkzeug der Ausgabe"),
      title: [x("Ten minutes", "Dhjetë minuta", "Zehn Minuten"), x("at the board", "para tabelës", "am Board")],
      lead: x(
        "A number the team never discusses is soon a number it no longer reads. The Daily Board shows Safety, Quality, Delivery, Cost and People as five month calendars of green, amber and red days, with the open actions and a ten-minute huddle agenda.",
        "Një numër që ekipi nuk e diskuton kurrë, shpejt bëhet numër që nuk e lexon më. Tabela e ditës i tregon Sigurinë, Cilësinë, Dorëzimin, Koston dhe Njerëzit si pesë kalendarë mujorë me ditë të gjelbra, të verdha dhe të kuqe, me veprimet e hapura dhe rendin e ditës për një takim prej dhjetë minutash.",
        "Eine Zahl, über die das Team nie spricht, liest es bald nicht mehr. Das Tagesboard zeigt Sicherheit, Qualität, Lieferung, Kosten und Menschen als fünf Monatskalender mit grünen, gelben und roten Tagen, dazu die offenen Maßnahmen und eine Tagesordnung für ein Huddle von zehn Minuten."),
      blocks: [
        { type: "rows", compact: true, label: x("Five letters and where their colour comes from", "Pesë shkronja dhe nga vjen ngjyra e tyre", "Fünf Buchstaben und woher ihre Farbe kommt"), items: [
          { h: x("S · Safety", "S · Siguria", "S · Sicherheit"), p: x("the Safety Cross, the 5S audit, or by hand", "Kryqi i sigurisë, auditi 5S, ose me dorë", "Sicherheitskreuz, 5S-Audit oder von Hand") },
          { h: x("Q · Quality", "Q · Cilësia", "Q · Qualität"), p: x("damage, incomplete orders, audit exceptions, room inspections", "dëmet, porositë e paplota, përjashtimet e auditit, inspektimi i dhomave", "Schäden, unvollständige Aufträge, Audit-Ausnahmen, Zimmerkontrollen") },
          { h: x("D · Delivery", "D · Dorëzimi", "D · Lieferung"), p: x("on-time routes against the target, breakdown downtime", "itineraret në kohë kundrejt objektivit, ndalesat nga defektet", "pünktliche Touren gegenüber dem Ziel, Ausfallzeiten") },
          { h: x("C · Cost", "C · Kostoja", "C · Kosten"), p: x("by hand: overtime or extra cost against the plan", "me dorë: orët shtesë ose kosto shtesë kundrejt planit", "von Hand: Überstunden oder Mehrkosten gegenüber dem Plan") },
          { h: x("P · People", "P · Njerëzit", "P · Menschen"), p: x("by hand: absences, new starters, training gaps", "me dorë: mungesat, të ardhurit e rinj, boshllëqet në trajnim", "von Hand: Abwesenheiten, neue Leute, Schulungslücken") },
        ] },
        { type: "callout", reading: true, text: x(
          "A red day asks what happened and who owns the next step, never whose fault it was. Without an action, the board only decorates the wall.",
          "Një ditë e kuqe pyet çfarë ndodhi dhe kush e merr hapin tjetër, kurrë kush e kishte fajin. Pa një veprim, tabela vetëm zbukuron murin.",
          "Ein roter Tag fragt, was passiert ist und wer den nächsten Schritt übernimmt, nie, wer schuld war. Ohne Maßnahme dekoriert das Board nur die Wand.") },
      ],
      note: x(
        "The five rows follow the letters and sources of the Daily Board; the reading draws on the tool's own tips. The six-line KPI card is in Stiven Janaqi's essay “KPIs the team trusts”.",
        "Pesë rreshtat ndjekin shkronjat dhe burimet e Tabelës së ditës; leximi mbështetet te këshillat e vetë mjetit. Karta e KPI-së me gjashtë rreshta është te eseja e Stiven Janaqit “KPI-të që ekipi u beson”.",
        "Die fünf Zeilen folgen den Buchstaben und Quellen des Tagesboards; die Lesart stützt sich auf die Hinweise des Werkzeugs selbst. Die Kennzahlenkarte mit sechs Zeilen steht in Stiven Janaqis Essay „Kennzahlen, denen das Team vertraut“."),
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
