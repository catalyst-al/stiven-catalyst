// Management Review, No. 134: The way to work, what the commute costs: the commuting paradox in German panel data,
// how employees in Germany get to work in 2024, why people accept the long way, sleep, energy and sick days in a
// Swedish survey, distance and days absent, and a way-to-work check for the shift plan. Block: People.
// Facts and their sources: docs/revista/management-review-nr-134.md. Read in full: Stutzer & Frey (the accepted
// manuscript of 3 January 2008 for the Scandinavian Journal of Economics, from the University of Basel repository; the
// tables were not extracted), the Destatis press release N027 of 26 May 2025 and the Destatis indicator page on time
// spent getting to work (23 July 2026), Hansson et al. (2011, BMC Public Health, PubMed Central) and van Ommeren &
// Gutiérrez-i-Puigarnau (Tinbergen Institute Discussion Paper 2009-014/3; the 2011 journal version was not read).
// Remote work is No. 67, sickness absence No. 92, presenteeism No. 129, tired driving after shifts No. 89 and Volume 14,
// predictable schedules No. 81: not repeated.
import { x, pc } from "../common.js";

// "7.23" in English, "7,23" in Albanian and German.
const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 134,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The way to work:", "Rruga për në punë:", "Der Weg zur Arbeit:"), x("what the commute costs", "çfarë kushton udhëtimi", "was das Pendeln kostet")],
  sub: x(
    "The commuting paradox in German panel data, how employees in Germany got to work in 2024, why people accept the long way, sleep, energy and sick days in a Swedish survey, distance and days absent, and a way-to-work check for the shift plan.",
    "Paradoksi i udhëtimit në të dhënat panel gjermane, si shkuan në punë të punësuarit në Gjermani më 2024, pse njerëzit e pranojnë rrugën e gjatë, gjumi, energjia dhe ditët e sëmundjes në një anketë suedeze, distanca dhe ditët e mungesës, dhe një kontroll i rrugës për në punë për planin e turneve.",
    "Das Pendelparadox in deutschen Paneldaten, wie Beschäftigte in Deutschland 2024 zur Arbeit kamen, warum Menschen den langen Weg hinnehmen, Schlaf, Energie und Krankheitstage in einer schwedischen Befragung, Entfernung und Fehltage, und ein Arbeitsweg-Check für den Schichtplan."),
  seo: x(
    "The commute: the commuting paradox, how Germans got to work in 2024, sleep and energy in a Swedish survey, distance and sick days, and a check for shifts.",
    "Udhëtimi për në punë: paradoksi, si shkuan gjermanët në punë më 2024, gjumi në një anketë suedeze, distanca e mungesat, dhe një kontroll për turnet.",
    "Der Arbeitsweg: das Pendelparadox, wie Deutsche 2024 zur Arbeit kamen, Schlaf in einer schwedischen Studie, Entfernung und Fehltage, ein Schicht-Check."),
  feature: x(
    "Commuting is unpaid time that comes before and after every shift. Issue 134 shows how much life satisfaction an hour on the road cost in German panel data and how little of it pay or rent made up, how long employees in Germany travelled in 2024, why people still accept the long way, what a Swedish survey found on sleep and energy, how distance relates to days absent, and ends with a check for the shift plan.",
    "Udhëtimi për në punë është kohë e papaguar që vjen para dhe pas çdo turni. Numri 134 tregon sa kënaqësi nga jeta i kushtoi një orë rrugë njerëzve në të dhënat panel gjermane dhe sa pak e mbuluan paga ose qiraja, sa udhëtuan të punësuarit në Gjermani më 2024, pse njerëzit e pranojnë ende rrugën e gjatë, çfarë gjeti një anketë suedeze për gjumin dhe energjinë, si lidhet distanca me ditët e mungesës, dhe mbyllet me një kontroll për planin e turneve.",
    "Pendeln ist unbezahlte Zeit vor und nach jeder Schicht. Ausgabe 134 zeigt, wie viel Lebenszufriedenheit eine Stunde Weg in deutschen Paneldaten kostete und wie wenig Lohn oder Miete davon ausglichen, wie lange Beschäftigte in Deutschland 2024 unterwegs waren, warum Menschen den langen Weg trotzdem hinnehmen, was eine schwedische Befragung zu Schlaf und Energie fand, wie Entfernung mit Fehltagen zusammenhängt, und endet mit einem Check für den Schichtplan."),
  figure: { n: x("29%", "29%", "29 %"), by: "Destatis, 2025", t: x(
    "of employees in Germany needed 30 minutes or more to get to work in 2024, one way; 6% needed an hour or more.",
    "e të punësuarve në Gjermani kishin nevojë për 30 minuta ose më shumë për të shkuar në punë më 2024, vetëm vajtja; 6% kishin nevojë për një orë ose më shumë.",
    "der Beschäftigten in Deutschland brauchten 2024 für den einfachen Weg zur Arbeit 30 Minuten oder länger; 6 % eine Stunde oder länger.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The hour nobody pays for", "Ora që nuk e paguan askush", "Die Stunde, die keiner bezahlt") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Sleep, energy, sick days", "Gjumi, energjia, ditët e sëmundjes", "Schlaf, Energie, Krankheitstage") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The way-to-work check", "Kontrolli i rrugës për në punë", "Der Arbeitsweg-Check") },
  ],
  sources: ["commute-stutzer-2008", "commute-destatis-2025", "commute-destatis-2026", "commute-hansson-2011", "commute-ommeren-2009"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "The shift plan counts the hours at work. It does not count the bus before the early shift, or the drive home after the night. For many people that time is long, unpaid and the same every day. This issue is about what it costs them, and what it costs the workplace.",
        "Plani i turneve numëron orët në punë. Nuk numëron autobusin para turnit të mëngjesit, as rrugën për në shtëpi pas natës. Për shumë njerëz kjo kohë është e gjatë, e papaguar dhe e njëjtë çdo ditë. Ky numër flet për atë që u kushton atyre, dhe atë që i kushton vendit të punës.",
        "Der Schichtplan zählt die Stunden bei der Arbeit. Er zählt nicht den Bus vor der Frühschicht und nicht die Heimfahrt nach der Nacht. Für viele ist diese Zeit lang, unbezahlt und jeden Tag gleich. Diese Ausgabe handelt davon, was sie die Menschen kostet und was sie den Betrieb kostet."),
      body: x(
        "German panel data show people with longer commutes less satisfied with life, without pay or rent making up for it. In 2024 nearly three in ten employees in Germany needed half an hour or more. Five explanations were tested. A Swedish survey links long commutes with poor sleep and low energy, and German data link distance with more days absent. A check for the shift plan closes the issue.",
        "Të dhënat panel gjermane tregojnë se njerëzit me udhëtim më të gjatë janë më pak të kënaqur me jetën, pa i kompensuar paga apo qiraja. Më 2024 gati tre në dhjetë të punësuar në Gjermani kishin nevojë për gjysmë ore ose më shumë. U provuan pesë shpjegime. Një anketë suedeze e lidh udhëtimin e gjatë me gjumë të keq dhe energji të ulët, dhe të dhëna gjermane e lidhin distancën me më shumë ditë mungese. Një kontroll për planin e turneve e mbyll numrin.",
        "Deutsche Paneldaten zeigen: Wer länger pendelt, ist weniger zufrieden mit dem Leben, ohne dass Lohn oder Miete es ausgleichen. 2024 brauchten fast drei von zehn Beschäftigten in Deutschland eine halbe Stunde oder mehr. Fünf Erklärungen wurden geprüft. Eine schwedische Befragung verbindet lange Wege mit schlechtem Schlaf und wenig Energie, deutsche Daten verbinden Entfernung mit mehr Fehltagen. Ein Check für den Schichtplan schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The hour", "Ora", "Die Stunde,"), x("nobody pays for", "që nuk e paguan askush", "die keiner bezahlt")],
      lead: x(
        "Economic theory says a long commute should be paid back, through higher pay or cheaper housing; otherwise people would move. Alois Stutzer and Bruno Frey tested this in the German Socio-Economic Panel, 1985 to 2003. Those who commuted longer were less satisfied with life, and nothing evened it out.",
        "Teoria ekonomike thotë se një udhëtim i gjatë duhet të shpaguhet, me pagë më të lartë ose banesë më të lirë; përndryshe njerëzit do të shpërnguleshin. Alois Stutzer dhe Bruno Frey e provuan këtë në Panelin Socio-Ekonomik Gjerman, 1985 deri 2003. Ata që udhëtonin më gjatë ishin më pak të kënaqur me jetën, dhe asgjë nuk e barazonte.",
        "Die ökonomische Theorie sagt, ein langer Arbeitsweg müsse ausgeglichen werden, durch höheren Lohn oder billigeres Wohnen; sonst würden Menschen umziehen. Alois Stutzer und Bruno Frey prüften das im Sozio-oekonomischen Panel, 1985 bis 2003. Wer länger pendelte, war weniger zufrieden, und nichts glich es aus."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("7.23 → 6.99", "7,23 → 6,99", "7,23 → 6,99"), t: x("life satisfaction, 0 to 10: commute up to 10 minutes, and over 30", "kënaqësia nga jeta, 0 deri 10: udhëtim deri në 10 minuta, dhe mbi 30", "Lebenszufriedenheit, 0 bis 10: Weg bis 10 Minuten und über 30") },
          { n: x("€470", "470 €", "470 €"), t: x("a month to make up for the average 22 minutes one way, the authors estimate", "në muaj për të kompensuar 22 minutat mesatare të vajtjes, sipas autorëve", "im Monat als Ausgleich für die mittleren 22 Minuten einfach, nach den Autoren") },
        ] },
        { type: "p", text: x(
          "Following the same people over time, an hour each way meant 0.20 points less on the 0 to 10 scale; 18 minutes weighed half as much as finding or losing a partner. The €470 is 35.4% of average monthly earnings. The authors do not insist on the number, only that the gap is not paid back.",
          "Duke ndjekur të njëjtët njerëz në kohë, një orë në çdo drejtim sillte 0,20 pikë më pak në shkallën 0 deri 10; 18 minuta peshonin gjysmën e gjetjes ose humbjes së partnerit. 470 eurot janë 35,4% e të ardhurave mesatare mujore. Autorët nuk ngulin këmbë te shifra, vetëm se hendeku nuk shpaguhet.",
          "Bei denselben Menschen über die Zeit brachte eine Stunde pro Richtung 0,20 Punkte weniger auf der Skala von 0 bis 10; 18 Minuten wogen halb so viel wie einen Partner zu finden oder zu verlieren. Die 470 € sind 35,4 % des mittleren Monatseinkommens. Die Autoren bestehen nicht auf der Zahl, nur darauf, dass die Lücke bleibt.") },
        { type: "callout", reading: true, text: x(
          "The commute is part of the job, but it appears in no contract. People pay for it themselves, in satisfaction.",
          "Udhëtimi është pjesë e punës, por nuk del në asnjë kontratë. Njerëzit e paguajnë vetë, me kënaqësinë e tyre.",
          "Der Arbeitsweg gehört zur Arbeit, steht aber in keinem Vertrag. Die Menschen zahlen ihn selbst, mit Zufriedenheit.") },
      ],
      note: x(
        "Stutzer & Frey (2008), Scandinavian Journal of Economics, accepted manuscript: German Socio-Economic Panel 1985–2003, self-reported minutes one way. The 0.20 points per hour are a fixed-effects estimate; the €470 is the authors' estimate for the mean commute of 22 minutes, in data that end in 2003.",
        "Stutzer & Frey (2008), Scandinavian Journal of Economics, dorëshkrimi i pranuar: Paneli Socio-Ekonomik Gjerman 1985–2003, minuta të deklaruara për vajtjen. 0,20 pikët për orë janë vlerësim me efekte fikse; 470 eurot janë vlerësim i autorëve për udhëtimin mesatar 22 minuta, me të dhëna që mbarojnë më 2003.",
        "Stutzer & Frey (2008), Scandinavian Journal of Economics, angenommenes Manuskript: Sozio-oekonomisches Panel 1985–2003, selbst angegebene Minuten einfache Strecke. Die 0,20 Punkte je Stunde sind eine Fixed-Effects-Schätzung; die 470 € sind die Schätzung der Autoren für den mittleren Weg von 22 Minuten, mit Daten bis 2003."),
      source: ["commute-stutzer-2008"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("How Germany", "Si shkon Gjermania", "Wie Deutschland"), x("gets to work", "në punë", "zur Arbeit kommt")],
      lead: x(
        "Every four years the Microcensus, which surveys about one per cent of the population, asks employees how long and how far their way to work is, and how they travel. The first results for 2024 cover employees only. Half needed between 10 and 30 minutes one way; nearly three in ten needed half an hour or more.",
        "Çdo katër vjet Mikrocensusi, që anketon rreth një për qind të popullsisë, i pyet të punësuarit sa i gjatë në kohë dhe në distancë është udhëtimi për në punë, dhe me çfarë udhëtojnë. Rezultatet e para për 2024 përfshijnë vetëm të punësuarit me pagë. Gjysma kishin nevojë për 10 deri 30 minuta vetëm vajtje; gati tre në dhjetë për gjysmë ore ose më shumë.",
        "Alle vier Jahre fragt der Mikrozensus, der rund ein Prozent der Bevölkerung erfasst, Beschäftigte, wie lang und wie weit ihr Arbeitsweg ist und womit sie fahren. Die ersten Ergebnisse für 2024 betreffen nur abhängig Beschäftigte. Die Hälfte brauchte 10 bis 30 Minuten für den einfachen Weg; fast drei von zehn eine halbe Stunde oder mehr."),
      blocks: [
        { type: "hbars", max: 60, source: ["commute-destatis-2025"],
          label: x("Employees in Germany by time to work, one way, % (Microcensus 2024, first results)", "Të punësuarit në Gjermani sipas kohës për në punë, vetëm vajtja, % (Mikrocensusi 2024, rezultatet e para)", "Beschäftigte in Deutschland nach Zeit für den einfachen Arbeitsweg, % (Mikrozensus 2024, Erstergebnisse)"),
          items: [
            { k: x("Under 10 minutes", "Nën 10 minuta", "Unter 10 Minuten"), v: 19, n: pc(19) },
            { k: x("10 to under 30 minutes", "10 deri nën 30 minuta", "10 bis unter 30 Minuten"), v: 50, n: pc(50) },
            { k: x("30 minutes to under an hour", "30 minuta deri nën një orë", "30 Minuten bis unter 1 Stunde"), v: 23, n: pc(23), alert: true },
            { k: x("An hour or more", "Një orë ose më shumë", "1 Stunde und mehr"), v: 6, n: pc(6), alert: true },
          ] },
        { type: "p", text: x(
          "Most drive: 65% went by car, down from 68% in 2020; 16% took buses and trains, 10% cycled and 7% walked. One in five lived 25 km or more away. Among everyone in work, men were more often on the road for half an hour or more than women, 31.3% against 25.2%; Destatis notes that women more often work part time, with shorter journeys.",
          "Shumica ngasin makinën: 65% shkuan me makinë, nga 68% më 2020; 16% morën autobus dhe tren, 10% shkuan me biçikletë dhe 7% në këmbë. Një në pesë jetonte 25 km ose më larg. Mes të gjithë atyre që punojnë, burrat ishin më shpesh se gratë në rrugë për gjysmë ore ose më shumë, 31,3% kundrejt 25,2%; Destatis shënon se gratë punojnë më shpesh me kohë të pjesshme, me rrugë më të shkurtra.",
          "Die meisten fahren Auto: 65 % nahmen das Auto, nach 68 % im Jahr 2020; 16 % Bus und Bahn, 10 % das Rad und 7 % gingen zu Fuß. Jede und jeder Fünfte wohnte 25 km oder weiter entfernt. Unter allen Erwerbstätigen waren Männer häufiger als Frauen eine halbe Stunde oder länger unterwegs, 31,3 % gegenüber 25,2 %; Destatis verweist darauf, dass Frauen häufiger in Teilzeit mit kürzeren Wegen arbeiten.") },
      ],
      note: x(
        "Destatis, press release N027 of 26 May 2025: Microcensus 2024, first results, employees only, self-reported; shares may not add to 100 because of rounding. The figures for men and women are from the Destatis indicator page of July 2026 and cover all people in work.",
        "Destatis, njoftimi për shtyp N027 i 26 majit 2025: Mikrocensusi 2024, rezultatet e para, vetëm të punësuarit me pagë, të deklaruara vetë; pjesët mund të mos japin 100 për shkak të rrumbullakimit. Shifrat për burrat dhe gratë janë nga faqja e treguesit të Destatis e korrikut 2026 dhe përfshijnë të gjithë ata që punojnë.",
        "Destatis, Pressemitteilung N027 vom 26. Mai 2025: Mikrozensus 2024, Erstergebnisse, nur abhängig Beschäftigte, Selbstangaben; Anteile ergeben wegen Rundung nicht immer 100. Die Zahlen für Männer und Frauen stammen von der Indikatorseite von Destatis vom Juli 2026 und betreffen alle Erwerbstätigen."),
      source: ["commute-destatis-2025", "commute-destatis-2026"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Why people accept", "Pse njerëzit e pranojnë", "Warum Menschen"), x("the long way", "rrugën e gjatë", "den langen Weg hinnehmen")],
      lead: x(
        "If the long way is not paid back, why do people take it? Stutzer and Frey checked the explanations one by one in the same data. Some point to compensation that the satisfaction scores miss; the last two point to the decision itself:",
        "Nëse rruga e gjatë nuk shpaguhet, pse njerëzit e marrin? Stutzer dhe Frey i kontrolluan shpjegimet një nga një në të njëjtat të dhëna. Disa tregojnë një kompensim që pikët e kënaqësisë nuk e kapin; dy të fundit tregojnë vetë vendimin:",
        "Wenn der lange Weg nicht ausgeglichen wird, warum nehmen Menschen ihn? Stutzer und Frey prüften die Erklärungen eine nach der anderen in denselben Daten. Einige verweisen auf einen Ausgleich, den die Zufriedenheitswerte übersehen; die letzten zwei auf die Entscheidung selbst:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("A better job or flat", "Punë ose banesë më e mirë", "Bessere Stelle oder Wohnung"), p: x("not found: long commuters were not happier with their homes, and less happy with their jobs", "nuk u gjet: ata me udhëtim të gjatë nuk ishin më të kënaqur me shtëpinë, dhe ishin më pak me punën", "nicht gefunden: Langpendler waren mit der Wohnung nicht zufriedener, mit der Arbeit weniger") },
          { h: x("The household", "Familja", "Der Haushalt"), p: x("not found: a partner's commute hardly changed the other partner's satisfaction", "nuk u gjet: udhëtimi i partnerit pothuajse nuk ndryshonte kënaqësinë e tjetrit", "nicht gefunden: der Weg des Partners änderte die Zufriedenheit des anderen kaum") },
          { h: x("Stuck for now", "I bllokuar për tani", "Vorerst festgesitzt"), p: x("not enough: among people who had moved, the loss was about half as large, but still there", "nuk mjafton: mes atyre që ishin shpërngulur, humbja ishte rreth gjysma, por mbetej", "reicht nicht: bei Menschen, die umgezogen waren, war der Verlust etwa halb so groß, aber da") },
          { h: x("Wrong forecast", "Parashikim i gabuar", "Falsche Prognose"), p: x("people expect to get used to the commute, and do not; the authors favour this", "njerëzit presin të mësohen me udhëtimin, dhe nuk mësohen; autorët anojnë nga ky", "Menschen erwarten, sich an den Weg zu gewöhnen, und tun es nicht; die Autoren favorisieren das") },
          { h: x("Willpower", "Vullneti", "Willenskraft"), p: x("the search for a job or flat nearer home is put off week after week; a partial answer at most", "kërkimi i një pune ose banese më afër shtyhet javë pas jave; shpjegim i pjesshëm, në rastin më të mirë", "die Suche nach Stelle oder Wohnung näher dran wird Woche für Woche vertagt; höchstens eine Teilerklärung") },
        ] },
      ],
      note: x(
        "Stutzer & Frey (2008), sections on compensation and on explanations; the short wording is the editors'. The willpower line is one of the explanations they discuss, not a tested result. Data from the German Socio-Economic Panel, 1985–2003.",
        "Stutzer & Frey (2008), seksionet për kompensimin dhe për shpjegimet; formulimi i shkurtër është i redaksisë. Rreshti për vullnetin është një nga shpjegimet që diskutojnë, jo rezultat i provuar. Të dhëna nga Paneli Socio-Ekonomik Gjerman, 1985–2003.",
        "Stutzer & Frey (2008), Abschnitte zu Ausgleich und Erklärungen; die Kurzfassung stammt von der Redaktion. Die Zeile zur Willenskraft ist eine der diskutierten Erklärungen, kein geprüftes Ergebnis. Daten des Sozio-oekonomischen Panels, 1985–2003."),
      source: ["commute-stutzer-2008"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Sleep, energy,", "Gjumi, energjia,", "Schlaf, Energie,"), x("sick days", "ditët e sëmundjes", "Krankheitstage")],
      lead: x(
        "Erik Hansson and colleagues used two health surveys from Scania in southern Sweden, 2004 and 2008: 21,088 people aged 18 to 65 working over 30 hours a week. Each way of commuting was compared with walking or cycling under 30 minutes, allowing for job strain, overtime, education and family.",
        "Erik Hansson dhe kolegët përdorën dy anketa shëndetësore nga Skania në jug të Suedisë, 2004 dhe 2008: 21.088 njerëz 18 deri 65 vjeç që punonin mbi 30 orë në javë. Çdo mënyrë udhëtimi u krahasua me ecjen ose biçikletën nën 30 minuta, duke marrë parasysh ngarkesën në punë, orët shtesë, arsimin dhe familjen.",
        "Erik Hansson und Kollegen nutzten zwei Gesundheitsbefragungen aus Schonen in Südschweden, 2004 und 2008: 21.088 Menschen von 18 bis 65 mit über 30 Wochenstunden. Jede Art zu pendeln wurde mit Gehen oder Radeln unter 30 Minuten verglichen, bereinigt um Arbeitsbelastung, Überstunden, Bildung und Familie."),
      blocks: [
        { type: "hbars", max: 2, source: ["commute-hansson-2011"],
          label: x("Odds ratio against walking or cycling under 30 minutes (= 1.00), fully adjusted, Scania 2004 and 2008", "Raporti i shanseve kundrejt ecjes ose biçikletës nën 30 minuta (= 1,00), plotësisht i rregulluar, Skania 2004 dhe 2008", "Odds Ratio gegenüber Gehen oder Radeln unter 30 Minuten (= 1,00), voll adjustiert, Schonen 2004 und 2008"),
          items: [
            { k: x("Low energy, bus or train over 60 min", "Energji e ulët, autobus ose tren mbi 60 min", "Wenig Energie, Bus oder Bahn über 60 Min."), v: 1.55, n: dec("1.55"), alert: true },
            { k: x("Low energy, car 30–60 min", "Energji e ulët, makinë 30–60 min", "Wenig Energie, Auto 30–60 Min."), v: 1.42, n: dec("1.42") },
            { k: x("Poor sleep, bus or train over 60 min", "Gjumë i keq, autobus ose tren mbi 60 min", "Schlechter Schlaf, Bus oder Bahn über 60 Min."), v: 1.41, n: dec("1.41"), alert: true },
            { k: x("Poor sleep, car 30–60 min", "Gjumë i keq, makinë 30–60 min", "Schlechter Schlaf, Auto 30–60 Min."), v: 1.37, n: dec("1.37") },
            { k: x("Over 5 sick days a year, car 30–60 min", "Mbi 5 ditë sëmundje në vit, makinë 30–60 min", "Über 5 Krankheitstage im Jahr, Auto 30–60 Min."), v: 1.27, n: dec("1.27") },
          ] },
        { type: "p", text: x(
          "For bus and train users, the longer the journey, the worse the outcomes. For drivers the curve rose and fell: those driving 30 to 60 minutes did worse than those driving more than an hour. Mental health on a standard 12-question scale showed no link to commuting.",
          "Për ata me autobus dhe tren, sa më e gjatë rruga, aq më të këqija rezultatet. Për shoferët kurba u ngrit dhe ra: ata që ngisnin 30 deri 60 minuta dolën më keq se ata që ngisnin mbi një orë. Shëndeti mendor, i matur me një shkallë standarde me 12 pyetje, nuk tregoi lidhje me udhëtimin.",
          "Bei Bus- und Bahnpendlern gilt: je länger der Weg, desto schlechter die Werte. Bei Autofahrern stieg die Kurve und fiel wieder: Wer 30 bis 60 Minuten fuhr, stand schlechter da als wer über eine Stunde fuhr. Die psychische Gesundheit auf einer Standardskala mit 12 Fragen zeigte keinen Zusammenhang mit dem Pendeln.") },
      ],
      note: x(
        "Hansson et al. (2011), BMC Public Health: a cross-sectional survey, 56% response, so the odds ratios show links, not causes. Ratios above 1 mean the outcome is more likely than for short walking or cycling. The sick-day result changed with the cut-off chosen.",
        "Hansson et al. (2011), BMC Public Health: anketë në një moment të vetëm, 56% përgjigje, prandaj raportet e shanseve tregojnë lidhje, jo shkaqe. Raportet mbi 1 do të thonë se rezultati është më i mundshëm se te ecja ose biçikleta e shkurtër. Rezultati për ditët e sëmundjes ndryshonte me pragun e zgjedhur.",
        "Hansson et al. (2011), BMC Public Health: eine Querschnittsbefragung, 56 % Rücklauf, die Odds Ratios zeigen also Zusammenhänge, keine Ursachen. Werte über 1 heißen: das Ergebnis ist wahrscheinlicher als bei kurzem Gehen oder Radeln. Das Ergebnis zu Krankheitstagen hing von der gewählten Schwelle ab."),
      source: ["commute-hansson-2011"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Distance", "Distanca", "Entfernung"), x("and days absent", "dhe ditët e mungesës", "und Fehltage")],
      lead: x(
        "People who live far away may differ in many ways. Jos van Ommeren and Eva Gutiérrez-i-Puigarnau therefore followed the same 7,104 employees in the German panel, 1999 to 2007, and also looked at moves of the workplace, which the employee did not choose. The result held in both.",
        "Ata që jetojnë larg mund të ndryshojnë në shumë mënyra. Prandaj Jos van Ommeren dhe Eva Gutiérrez-i-Puigarnau ndoqën të njëjtët 7.104 të punësuar në panelin gjerman, 1999 deri 2007, dhe panë edhe zhvendosjet e vendit të punës, që i punësuari nuk i zgjodhi. Rezultati qëndroi në të dyja.",
        "Wer weit weg wohnt, kann sich in vielem unterscheiden. Jos van Ommeren und Eva Gutiérrez-i-Puigarnau verfolgten deshalb dieselben 7.104 Beschäftigten im deutschen Panel, 1999 bis 2007, und betrachteten auch Umzüge des Betriebs, die die Beschäftigten nicht gewählt hatten. Das Ergebnis hielt in beiden Fällen."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("+12%", "+12%", "+12 %"), t: x("more expected days absent at 40 km one way than at 10 km", "më shumë ditë mungese të pritura me 40 km vajtje se me 10 km", "mehr erwartete Fehltage bei 40 km einfachem Weg als bei 10 km") },
          { n: x("−16%", "−16%", "−16 %"), t: x("fewer days absent, about one a year, if everyone lived next to work", "më pak ditë mungese, rreth një në vit, nëse të gjithë jetonin pranë punës", "weniger Fehltage, etwa einer im Jahr, wenn alle neben der Arbeit wohnten") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("Same people over time", "Të njëjtët njerëz në kohë", "Dieselben Menschen über die Zeit"), p: x("a single snapshot found no clear effect; the authors show why it underestimates", "një fotografi e vetme nuk gjeti efekt të qartë; autorët tregojnë pse e nënvlerëson", "eine einzelne Momentaufnahme fand keinen klaren Effekt; die Autoren zeigen, warum sie unterschätzt") },
          { h: x("Not through illness", "Jo përmes sëmundjes", "Nicht über Krankheit"), p: x("distance showed no clear link with the health measures in the panel", "distanca nuk tregoi lidhje të qartë me matjet e shëndetit në panel", "die Entfernung zeigte keinen klaren Zusammenhang mit den Gesundheitsmaßen im Panel") },
          { h: x("Men and women", "Burra dhe gra", "Männer und Frauen"), p: x("the effect was about the same for both", "efekti ishte pothuajse i njëjtë për të dy", "der Effekt war bei beiden etwa gleich") },
        ] },
      ],
      note: x(
        "Van Ommeren & Gutiérrez-i-Puigarnau (2009), Tinbergen Institute discussion paper, published in 2011: 16,762 yearly observations, average 7.85 days absent a year; an elasticity of about 0.07. Germany pays full wages for short absences, which the authors note.",
        "Van Ommeren & Gutiérrez-i-Puigarnau (2009), punim diskutimi i Institutit Tinbergen, botuar më 2011: 16.762 vëzhgime vjetore, mesatarisht 7,85 ditë mungese në vit; elasticitet rreth 0,07. Gjermania paguan pagë të plotë për mungesat e shkurtra, siç shënojnë autorët.",
        "Van Ommeren & Gutiérrez-i-Puigarnau (2009), Diskussionspapier des Tinbergen-Instituts, erschienen 2011: 16.762 Jahresbeobachtungen, im Durchschnitt 7,85 Fehltage im Jahr; Elastizität etwa 0,07. Deutschland zahlt bei kurzen Fehlzeiten den vollen Lohn, wie die Autoren anmerken."),
      source: ["commute-ommeren-2009"],
    },
    {
      id: "tool", tool: "/tools/shift-capacity/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The way-to-work check", "Kontrolli i rrugës", "Der Arbeitsweg-Check"), x("for the shift plan", "për planin e turneve", "für den Schichtplan")],
      lead: x(
        "The Shift Capacity tool plans the early, late and night shifts and adds an absence allowance, 8% by default: about one in twelve rostered people will not come. This card is filled in once a year with the team, to see which shifts the way to work makes harder than the plan shows.",
        "Mjeti Shift Capacity planifikon turnet e mëngjesit, pasditës dhe natës dhe shton një rezervë për mungesat, 8% si parazgjedhje: rreth një në dymbëdhjetë të planifikuar nuk do të vijë. Kjo kartë plotësohet një herë në vit me ekipin, për të parë cilat turne i vështirëson rruga për në punë më shumë se sa tregon plani.",
        "Das Werkzeug Shift Capacity plant Früh-, Spät- und Nachtschicht und rechnet einen Abwesenheitszuschlag ein, standardmäßig 8 %: etwa eine von zwölf eingeplanten Personen kommt nicht. Diese Karte wird einmal im Jahr mit dem Team ausgefüllt, um zu sehen, welche Schichten der Arbeitsweg schwerer macht, als der Plan zeigt."),
      blocks: [
        { type: "form", items: [
          { h: x("Route and minutes", "Rruga dhe minutat", "Weg und Minuten"), hint: x("how each person comes, and how long it takes door to door, one way", "si vjen secili, dhe sa zgjat nga dera në derë, vetëm vajtja", "wie jede Person kommt und wie lange es von Tür zu Tür dauert, einfach") },
          { h: x("First and last connection", "Lidhja e parë dhe e fundit", "Erste und letzte Verbindung"), hint: x("the first bus or train before the early shift, the last one after the late shift", "autobusi ose treni i parë para turnit të mëngjesit, i fundit pas turnit të pasdites", "erster Bus oder Zug vor der Frühschicht, letzter nach der Spätschicht") },
          { h: x("Home after the night", "Në shtëpi pas natës", "Heimweg nach der Nacht"), hint: x("who drives home tired, and for how long (No. 89)", "kush ngas makinën i lodhur për në shtëpi, dhe për sa kohë (Nr. 89)", "wer müde heimfährt und wie lange (Nr. 89)") },
          { h: x("Absence allowance", "Rezerva për mungesat", "Abwesenheitszuschlag"), hint: x("compare the 8% with the absences of the team's long-distance commuters", "krahaso 8%-shin me mungesat e atyre në ekip që udhëtojnë larg", "vergleiche die 8 % mit den Fehlzeiten der Langpendler im Team") },
          { h: x("Before a site moves", "Para zhvendosjes së vendit", "Vor einem Standortwechsel"), hint: x("count the new distances for everyone before the decision", "numëro distancat e reja për të gjithë para vendimit", "die neuen Wege aller vor der Entscheidung berechnen") },
          { h: x("Shift times", "Oraret e turneve", "Schichtzeiten"), hint: x("changes announced early enough to rearrange the journey (No. 81)", "ndryshimet njoftohen aq herët sa të riorganizohet rruga (Nr. 81)", "Änderungen so früh ankündigen, dass der Weg neu geplant werden kann (Nr. 81)") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on van Ommeren & Gutiérrez-i-Puigarnau (2009) and Hansson et al. (2011); it has not been tested. The 8% is the tool's default, not a research finding. Remote work is in No. 67, sickness absence in No. 92.",
        "Karta është propozim i redaksisë, i ndërtuar mbi van Ommeren & Gutiérrez-i-Puigarnau (2009) dhe Hansson et al. (2011); nuk është provuar. 8%-shi është parazgjedhja e mjetit, jo gjetje kërkimi. Puna nga larg është te Nr. 67, mungesat për sëmundje te Nr. 92.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf van Ommeren & Gutiérrez-i-Puigarnau (2009) und Hansson et al. (2011); sie ist nicht geprüft. Die 8 % sind die Voreinstellung des Werkzeugs, kein Forschungsergebnis. Homeoffice steht in Nr. 67, Krankheitsabwesenheit in Nr. 92."),
      source: ["commute-ommeren-2009", "commute-hansson-2011"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
