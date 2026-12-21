// Operational treatise, Volume 20: The noisy number, why operational figures move when nothing has changed.
// Block: Operations. Facts and their sources: docs/revista/traktati-operacional.md. The research is the statistics of
// chance in reported figures: Kahneman's Nobel autobiography (2002), Galton (1886), Morton & Torgerson (2003) and Linden
// (2013) (read in full for the Management Review No. 82), Kane & Staiger (2002), Wainer (2007), Tversky & Kahneman (1974)
// and Gelman & Price (1999) (read in full for No. 128), the ESS guidelines on seasonal adjustment (2024), Eurostat's
// construction series, Rudebusch et al. (2015) and Wright (2013) (No. 148), von Kügelgen et al. (2021), Pearl (2014) and
// Eurostat's European standard population (2013) (No. 132), with Barnett et al. (2005) and Spiegelhalter (2005), checked
// at their DOI and read in their abstracts. There is no PDF of the author for this volume: it was written for the site in
// the three languages, on the plan of the volumes before it. Six chapters in the three layers; three charts, all sourced.
// Every scene is constructed and says so; no figures of any employer are used.
import { x } from "../common.js";

export default {
  number: 20,
  numeral: "XX",
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The noisy number:", "Numri me zhurmë:", "Die verrauschte Zahl:"), x("why operational figures move when nothing has changed", "pse shifrat operative lëvizin kur nuk ka ndryshuar asgjë", "warum sich Betriebszahlen bewegen, wenn sich nichts geändert hat")],
  sub: x(
    "Six chapters on the best and worst weeks, regression to the mean, small sites, seasons, totals that flip and comparing sites fairly.",
    "Gjashtë kapituj për javët më të mira dhe më të këqija, kthimin drejt mesatares, vendet e vogla, stinët, totalet që përmbysen dhe krahasimin e drejtë të vendeve.",
    "Sechs Kapitel über beste und schlechteste Wochen, Regression zur Mitte, kleine Standorte, Saisonmuster, kippende Summen und faire Standortvergleiche."),
  seo: x(
    "The noisy number, an operational treatise: regression to the mean, small sites, seasons and Simpson's paradox in the figures operations act on.",
    "Numri me zhurmë, traktat operacional: kthimi drejt mesatares, vendet e vogla, stinët dhe paradoksi i Simpsonit te shifrat që drejtojnë operacionet.",
    "Die verrauschte Zahl, operativer Traktat: Regression zur Mitte, kleine Standorte, Saisonmuster und Simpsons Paradox in Betriebszahlen."),
  feature: x(
    "Volume 20 asks why the figures that operations praise and punish so often move by themselves. Its six chapters move from a depot's best week, a list of the five worst hotels, the smallest station at the top of the ranking, a January that looked like a collapse, two totals that disagreed and a league table nobody trusted, to Kahneman, Galton, Morton and Torgerson, Barnett, Linden, Kane and Staiger, Wainer, Tversky, Gelman, Eurostat, the Federal Reserve, Wright, von Kügelgen, Pearl and Spiegelhalter, and end with the Number Check Card and a 30-day review.",
    "Vëllimi 20 pyet pse shifrat që operacionet i lavdërojnë dhe i ndëshkojnë lëvizin kaq shpesh vetë. Gjashtë kapitujt e tij shkojnë nga java më e mirë e një depoje, një listë e pesë hoteleve më të dobëta, stacioni më i vogël në krye të renditjes, një janar që dukej si shembje, dy totale që nuk pajtoheshin dhe një renditje që nuk e besonte askush, te Kahneman, Galton, Morton dhe Torgerson, Barnett, Linden, Kane dhe Staiger, Wainer, Tversky, Gelman, Eurostat, Rezerva Federale, Wright, von Kügelgen, Pearl dhe Spiegelhalter, dhe mbyllen me Kartën e kontrollit të numrit dhe një rishikim 30-ditor.",
    "Band 20 fragt, warum sich die Zahlen, die Betriebe loben und bestrafen, so oft von selbst bewegen. Seine sechs Kapitel führen von der besten Woche eines Depots, einer Liste der fünf schwächsten Hotels, der kleinsten Station an der Spitze des Rankings, einem Januar, der wie ein Einbruch aussah, zwei Summen, die sich widersprachen, und einer Rangliste, der niemand traute, zu Kahneman, Galton, Morton und Torgerson, Barnett, Linden, Kane und Staiger, Wainer, Tversky, Gelman, Eurostat, der Federal Reserve, Wright, von Kügelgen, Pearl und Spiegelhalter und enden mit der Karte der Zahlenprüfung und einer 30-Tage-Prüfung."),
  figure: { n: "23×", by: x("Kane & Staiger 2002, North Carolina, 1997–2000", "Kane & Staiger 2002, Karolina e Veriut, 1997–2000", "Kane & Staiger 2002, North Carolina, 1997–2000"), t: x(
    "more likely: the smallest schools won a \"Top 25\" award 23 times as often as the largest, with no better average gain.",
    "më shumë gjasa: shkollat më të vogla fituan çmimin \"Top 25\" 23 herë më shpesh se më të mëdhatë, pa rritje mesatare më të mirë.",
    "wahrscheinlicher: Die kleinsten Schulen gewannen den „Top 25“-Preis 23-mal so oft wie die größten, ohne besseren Durchschnittszuwachs.") },
  teasers: [
    { page: "i-scene", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The week after the record", "Java pas rekordit", "Die Woche nach dem Rekord") },
    { page: "iii-concept", kicker: x("The evidence", "Prova", "Der Beleg"),
      title: x("Why the smallest sites top the ranking", "Pse vendet më të vogla dalin në krye", "Warum die kleinsten Standorte vorn liegen") },
    { page: "tool", kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: x("The Number Check Card", "Karta e kontrollit të numrit", "Die Karte der Zahlenprüfung") },
  ],
  contract: [
    { h: x("Attention", "Vëmendja", "Aufmerksamkeit"), p: x("Ask how much the number moves when nothing changes.", "Pyet sa lëviz numri kur nuk ndryshon asgjë.", "Fragen, wie stark die Zahl schwankt, wenn sich nichts ändert.") },
    { h: x("Readiness", "Gatishmëria", "Bereitschaft"), p: x("Compare like with like before praise or blame.", "Krahaso të njëjtën me të njëjtën para lavdërimit ose fajit.", "Gleiches mit Gleichem vergleichen, vor Lob oder Tadel.") },
    { h: x("Resilience", "Qëndrueshmëria", "Widerstandskraft"), p: x("Act on patterns, not on single points.", "Vepro mbi modele, jo mbi pika të vetme.", "Auf Muster handeln, nicht auf Einzelpunkte.") },
  ],
  sources: ["rtm-kahneman-2002", "rtm-galton-1886", "rtm-morton-torgerson-2003", "noise-barnett-2005", "rtm-linden-2013", "small-kane-2002", "small-wainer-2007", "small-tversky-1974", "small-gelman-1999", "season-ess-2024", "season-eurostat-copr-2026", "season-rudebusch-2015", "season-wright-2013", "simpson-vonkugelgen-2021", "simpson-pearl-2014", "simpson-eurostat-2013", "noise-spiegelhalter-2005"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      title: [x("The number", "Numri", "Die Zahl,"), x("that moved by itself", "që lëvizi vetë", "die sich von selbst bewegte")],
      why: x(
        "Operations react to every rise and fall in their figures. Many of those movements would have happened anyway.",
        "Operacionet reagojnë ndaj çdo ngritjeje dhe rënieje të shifrave të tyre. Shumë nga këto lëvizje do të kishin ndodhur gjithsesi.",
        "Betriebe reagieren auf jedes Steigen und Fallen ihrer Zahlen. Viele dieser Bewegungen wären ohnehin geschehen."),
      body: x(
        "Every operation now has its figures: damage rates, complaint rates, on-time delivery, revenue per room, picks per hour. They are reviewed every week, ranked, coloured and discussed. A good week is praised and a bad one is explained. This volume does not argue against figures. It argues that most of them contain chance, and that chance follows rules that are older than any dashboard. Extreme weeks tend to be followed by ordinary ones. Small sites swing more than large ones. A month can look worse than the last simply because of the season. A total can point one way while every part points the other. None of this needs anyone to lie. It only needs a reader who forgets what a number can do on its own.",
        "Çdo operacion tani ka shifrat e veta: normat e dëmtimeve, normat e ankesave, dorëzimin në kohë, të ardhurat për dhomë, artikujt për orë. Rishikohen çdo javë, renditen, ngjyrosen dhe diskutohen. Një javë e mirë lavdërohet dhe një e keqe shpjegohet. Ky vëllim nuk flet kundër shifrave. Thotë se shumica e tyre përmbajnë rastësi, dhe se rastësia ndjek rregulla më të vjetra se çdo panel. Javët ekstreme zakonisht ndiqen nga java të zakonshme. Vendet e vogla lëkunden më shumë se të mëdhatë. Një muaj mund të duket më keq se i kaluari thjesht për shkak të stinës. Një total mund të tregojë në një drejtim ndërsa çdo pjesë e tij tregon në tjetrin. Asgjë nga këto nuk kërkon që dikush të gënjejë. Mjafton një lexues që harron çfarë mund të bëjë një numër vetë.",
        "Jeder Betrieb hat heute seine Zahlen: Schadensquoten, Beschwerdequoten, Pünktlichkeit, Umsatz pro Zimmer, Picks pro Stunde. Sie werden jede Woche geprüft, gerankt, eingefärbt und besprochen. Eine gute Woche wird gelobt, eine schlechte erklärt. Dieser Band argumentiert nicht gegen Zahlen. Er sagt, dass die meisten Zufall enthalten und dass der Zufall Regeln folgt, die älter sind als jedes Dashboard. Auf extreme Wochen folgen meist gewöhnliche. Kleine Standorte schwanken stärker als große. Ein Monat kann schlechter aussehen als der vorige, nur wegen der Jahreszeit. Eine Summe kann in die eine Richtung zeigen, während jeder Teil in die andere zeigt. Nichts davon braucht eine Lüge. Es braucht nur einen Leser, der vergisst, was eine Zahl von selbst tun kann."),
    },
    { id: "contents", type: "contents" },
    {
      id: "note",
      kicker: x("Editorial method", "Metoda editoriale", "Redaktionelle Methode"),
      title: [x("Narrative, science,", "Rrëfim, shkencë,", "Erzählung, Wissenschaft,"), x("operational protocol", "protokoll operativ", "operatives Protokoll")],
      lead: x(
        "One week can show that a number moved. It cannot show why.",
        "Një javë mund të tregojë se një numër lëvizi. Nuk mund të tregojë pse.",
        "Eine Woche kann zeigen, dass sich eine Zahl bewegt hat, nicht aber, warum."),
      blocks: [
        { type: "p", text: x(
          "Three kinds of evidence are kept apart in this volume. First, the author's confirmed work at hotel front desks, in night audit and in last-mile delivery gives realistic settings; it provides no figures of any employer. Second, the evidence comes from statistics and its history: an autobiography, a nineteenth-century study of heights, methodological papers, studies of school rankings, official guidelines and series from Eurostat, and analyses of real data. Most examples come from health, education and economics, not from operations; the volume says so where it borrows them. Third, every scene is constructed and labelled, and the protocols and the Number Check Card are editorial proposals for local testing.",
          "Në këtë vëllim mbahen të ndara tri lloje provash. E para, puna e konfirmuar e autorit në recepsione hotelesh, në auditimin e natës dhe në miljen e fundit jep mjedise të besueshme; nuk jep shifra të asnjë punëdhënësi. E dyta, provat vijnë nga statistika dhe historia e saj: një autobiografi, një studim i shekullit të nëntëmbëdhjetë për gjatësitë, punime metodologjike, studime për renditjet e shkollave, udhëzime zyrtare dhe seri të Eurostat-it, dhe analiza të të dhënave reale. Shumica e shembujve vijnë nga shëndetësia, arsimi dhe ekonomia, jo nga operacionet; vëllimi e thotë kur i huazon. E treta, çdo skenë është e ndërtuar dhe e shënuar, dhe protokollet dhe Karta e kontrollit të numrit janë propozime të redaksisë për provë vendore.",
          "In diesem Band werden drei Arten von Belegen getrennt. Erstens liefert die bestätigte Arbeit des Autors an Hotelrezeptionen, im Night Audit und in der letzten Meile realistische Umfelder; sie liefert keine Zahlen eines Arbeitgebers. Zweitens stammen die Belege aus der Statistik und ihrer Geschichte: eine Autobiografie, eine Studie über Körpergrößen aus dem 19. Jahrhundert, methodische Arbeiten, Studien zu Schulrankings, amtliche Leitlinien und Reihen von Eurostat sowie Analysen realer Daten. Die meisten Beispiele stammen aus Gesundheit, Bildung und Wirtschaft, nicht aus dem Betrieb; der Band sagt es, wo er sie entlehnt. Drittens ist jede Szene konstruiert und gekennzeichnet, und die Protokolle und die Karte der Zahlenprüfung sind redaktionelle Vorschläge zur lokalen Erprobung.") },
        { type: "cards", cols: 3, items: [
          { h: x("Fact · career context", "Fakt · sfondi i punës", "Fakt · beruflicher Hintergrund"), p: x("Front desk; night audit; last-mile delivery.", "Recepsion; auditimi i natës; milja e fundit.", "Rezeption; Night Audit; letzte Meile.") },
          { h: x("Research · statistics", "Kërkim · statistika", "Forschung · Statistik"), p: x("How chance, size, season and mix move a figure.", "Si e lëvizin një shifër rastësia, madhësia, stina dhe përzierja.", "Wie Zufall, Größe, Saison und Mischung eine Zahl bewegen.") },
          { h: x("Proposal · field design", "Propozim · dizajn në terren", "Vorschlag · Feldgestaltung"), p: x("Test locally, before the next review meeting.", "Provoje në vend, para mbledhjes së ardhshme të rishikimit.", "Lokal testen, vor der nächsten Besprechung.") },
        ] },
        { type: "callout", reading: true, text: x(
          "A figure is a measurement and some luck. The review meeting usually sees only the measurement.",
          "Një shifër është një matje plus pak fat. Mbledhja e rishikimit zakonisht sheh vetëm matjen.",
          "Eine Zahl ist eine Messung plus etwas Glück. Die Besprechung sieht meist nur die Messung.") },
      ],
      note: x(
        "Research orientation: Morton and Torgerson (2003); Kane and Staiger (2002); Eurostat ESS guidelines (2024). No employer data are used.",
        "Orientimi i kërkimit: Morton dhe Torgerson (2003); Kane dhe Staiger (2002); udhëzimet ESS të Eurostat-it (2024). Nuk përdoren të dhëna të ndonjë punëdhënësi.",
        "Forschungsorientierung: Morton und Torgerson (2003); Kane und Staiger (2002); ESS-Leitlinien von Eurostat (2024). Es werden keine Arbeitgeberdaten verwendet."),
      source: ["rtm-morton-torgerson-2003", "small-kane-2002", "season-ess-2024"],
    },
    {
      id: "ch-i", type: "chapter", numeral: "I",
      title: x("The best week", "Java më e mirë", "Die beste Woche"),
      pages: [
        {
          id: "i-scene", layer: "scene", more: "a-bad-day-or-a-problem",
          title: [x("The week after", "Java pas", "Die Woche nach"), x("the record", "rekordit", "dem Rekord")],
          lead: x(
            "The team was praised on Monday for its best week. By Friday the number was back where it usually was.",
            "Ekipi u lavdërua të hënën për javën e tij më të mirë. Deri të premten numri ishte kthyer aty ku ishte zakonisht.",
            "Das Team wurde am Montag für seine beste Woche gelobt. Bis Freitag stand die Zahl wieder dort, wo sie meistens stand."),
          blocks: [
            { type: "flag", text: x("Composite last-mile scene, hypothetical, not a documented case", "Skenë e përbërë e miljes së fundit, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Szene der letzten Meile, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A delivery station tracks its damage rate every week. For months it moves between about 0.6 and 1.1 per cent. Then one week it falls to 0.3, the best figure the station has ever had. The site lead thanks the morning shift in front of everyone and asks them to keep it up. The following week the rate is 0.9. Nothing in the work has changed: the same vans, the same routes, the same people. In the review meeting someone suggests the team relaxed after the praise. Two months later a bad week, 1.4 per cent, earns a hard talk. The next week is 0.8, and the hard talk is credited with the recovery.",
              "Një stacion dorëzimi e ndjek normën e dëmtimeve çdo javë. Për muaj të tërë ajo lëviz mes rreth 0,6 dhe 1,1 për qind. Pastaj një javë bie në 0,3, shifra më e mirë që ka pasur ndonjëherë stacioni. Drejtuesi i vendit e falënderon turnin e mëngjesit para të gjithëve dhe u kërkon ta mbajnë kështu. Java tjetër norma është 0,9. Asgjë në punë nuk ka ndryshuar: të njëjtët furgonë, të njëjtat rrugë, të njëjtët njerëz. Në mbledhjen e rishikimit dikush sugjeron se ekipi u qetësua pas lavdërimit. Dy muaj më vonë një javë e keqe, 1,4 për qind, sjell një bisedë të ashpër. Java tjetër është 0,8, dhe rimëkëmbja i atribuohet bisedës së ashpër.",
              "Eine Zustellstation verfolgt ihre Schadensquote jede Woche. Monatelang liegt sie zwischen etwa 0,6 und 1,1 Prozent. Dann fällt sie in einer Woche auf 0,3, den besten Wert, den die Station je hatte. Die Standortleitung dankt der Frühschicht vor allen und bittet, es so zu halten. In der Woche darauf liegt die Quote bei 0,9. An der Arbeit hat sich nichts geändert: dieselben Transporter, dieselben Touren, dieselben Menschen. In der Besprechung meint jemand, das Team habe nach dem Lob nachgelassen. Zwei Monate später bringt eine schlechte Woche, 1,4 Prozent, ein hartes Gespräch. Die nächste Woche liegt bei 0,8, und die Erholung wird dem harten Gespräch zugeschrieben.") },
            { type: "p", text: x(
              "The scene is constructed; the author's last-mile work gives the setting, not the figures. Praise seemed to make things worse and criticism seemed to make them better. A pattern described more than half a century ago explains why that impression is so common.",
              "Skena është e ndërtuar; puna e autorit në miljen e fundit jep mjedisin, jo shifrat. Lavdërimi dukej se i përkeqësonte gjërat dhe kritika dukej se i përmirësonte. Një model i përshkruar më shumë se gjysmë shekulli më parë shpjegon pse kjo përshtypje është kaq e zakonshme.",
              "Die Szene ist konstruiert; die Arbeit des Autors in der letzten Meile liefert das Umfeld, nicht die Zahlen. Lob schien die Lage zu verschlechtern und Kritik sie zu verbessern. Ein vor mehr als einem halben Jahrhundert beschriebenes Muster erklärt, warum dieser Eindruck so verbreitet ist.") },
            { type: "callout", reading: true, text: x(
              "After an extreme week, the next one is usually closer to normal, whatever the manager said.",
              "Pas një jave ekstreme, tjetra zakonisht është më afër normales, çfarëdo që të ketë thënë drejtuesi.",
              "Nach einer extremen Woche liegt die nächste meist näher am Normalen, was die Leitung auch gesagt hat.") },
          ],
          note: x(
            "Constructed illustration; all rates are invented. The essay named below is about telling a bad day from a problem.",
            "Ilustrim i ndërtuar; të gjitha normat janë të shpikura. Eseja e përmendur më poshtë flet si dallohet një ditë e keqe nga një problem.",
            "Konstruierte Illustration; alle Quoten sind erfunden. Der unten genannte Essay handelt davon, einen schlechten Tag von einem Problem zu unterscheiden."),
        },
        {
          id: "i-concept", layer: "concept",
          title: [x("Praise, blame", "Lavdërimi, faji", "Lob, Tadel"), x("and the coin", "dhe monedha", "und die Münze")],
          lead: x(
            "A flight instructor was sure that shouting worked better than praise. His evidence was real; his conclusion was not.",
            "Një instruktor fluturimi ishte i sigurt se të bërtiturat funksiononin më mirë se lavdërimi. Prova e tij ishte e vërtetë; përfundimi jo.",
            "Ein Fluglehrer war sicher, dass Anschreien besser wirkt als Lob. Seine Beobachtung war echt, sein Schluss nicht."),
          blocks: [
            { type: "p", text: x(
              "In his Nobel autobiography, Daniel Kahneman describes teaching flight instructors in the Israeli Air Force that praise works better than punishment. One of the most experienced instructors objected: when he praised cadets for a clean manoeuvre, they generally did worse the next time; when he shouted at them for a bad one, they generally did better. Kahneman saw that the instructor was watching regression to the mean. He set up a demonstration in which each participant threw two coins at a target behind his back, without feedback; those who did best the first time mostly did worse the second time, and the other way round. Kahneman wrote that \"we are statistically punished for rewarding others and rewarded for punishing them\". The idea goes back to Francis Galton, who in 1886 compared the heights of 930 adult children with those of their parents and found that the children of very tall or very short parents were, on average, closer to the middle.",
              "Në autobiografinë e tij për çmimin Nobel, Daniel Kahneman tregon se si u mësonte instruktorëve të fluturimit në Forcat Ajrore izraelite se lavdërimi funksionon më mirë se ndëshkimi. Një nga instruktorët më me përvojë kundërshtoi: kur i lavdëronte kadetët për një manovër të pastër, ata zakonisht bënin më keq herën tjetër; kur u bërtiste për një të keqe, zakonisht bënin më mirë. Kahneman pa se instruktori po vëzhgonte kthimin drejt mesatares. Ai organizoi një demonstrim ku secili pjesëmarrës hidhte dy monedha drejt një objektivi pas shpine, pa reagim; ata që bënë më mirë herën e parë kryesisht bënë më keq herën e dytë, dhe anasjelltas. Kahneman shkroi se \"we are statistically punished for rewarding others and rewarded for punishing them\", statistikisht ndëshkohemi kur shpërblejmë dhe shpërblehemi kur ndëshkojmë. Ideja shkon te Francis Galton, i cili më 1886 krahasoi gjatësitë e 930 fëmijëve të rritur me ato të prindërve dhe gjeti se fëmijët e prindërve shumë të gjatë ose shumë të shkurtër ishin, mesatarisht, më afër mesit.",
              "In seiner Nobel-Autobiografie beschreibt Daniel Kahneman, wie er Fluglehrern der israelischen Luftwaffe beibringen wollte, dass Lob besser wirkt als Strafe. Einer der erfahrensten Ausbilder widersprach: Wenn er Kadetten für ein sauberes Manöver lobte, machten sie es beim nächsten Mal meist schlechter; wenn er sie für ein schlechtes anschrie, meist besser. Kahneman erkannte, dass der Ausbilder Regression zur Mitte beobachtete. Er ließ jeden Teilnehmer zwei Münzen ohne Rückmeldung rückwärts auf ein Ziel werfen; wer beim ersten Mal am besten war, wurde beim zweiten Mal meist schlechter, und umgekehrt. Kahneman schrieb, „we are statistically punished for rewarding others and rewarded for punishing them“, statistisch würden wir für Belohnen bestraft und für Bestrafen belohnt. Die Idee geht auf Francis Galton zurück, der 1886 die Größe von 930 erwachsenen Kindern mit der ihrer Eltern verglich und fand, dass Kinder sehr großer oder sehr kleiner Eltern im Durchschnitt näher an der Mitte lagen.") },
            { type: "stats", cols: 2, items: [
              { n: "930", t: x("adult children compared with their parents", "fëmijë të rritur të krahasuar me prindërit", "erwachsene Kinder mit ihren Eltern verglichen"), by: x("Galton 1886", "Galton 1886", "Galton 1886") },
              { n: x("two thirds", "dy të tretat", "zwei Drittel"), t: x("of the parents' distance from average, on average, reappeared in the children", "e largësisë së prindërve nga mesatarja, mesatarisht, u shfaq te fëmijët", "des Abstands der Eltern vom Durchschnitt fand sich im Mittel bei den Kindern"), by: x("Galton 1886", "Galton 1886", "Galton 1886") },
            ] },
          ],
          note: x(
            "Kahneman (2002), Nobel autobiography, and Galton (1886), Journal of the Anthropological Institute 15, pages 247 and 252, both read in full for the Management Review No. 82. The quotation is shortened at its start. Galton explained the effect by heredity; that it appears between any two imperfectly related measures is said by Morton and Torgerson (2003).",
            "Kahneman (2002), autobiografia për Nobel, dhe Galton (1886), Journal of the Anthropological Institute 15, faqet 247 dhe 252, të dy lexuar të plotë për Management Review nr. 82. Citimi është shkurtuar në fillim. Galton-i e shpjegoi efektin me trashëgiminë; që ai shfaqet mes çdo dy matjeve jo plotësisht të lidhura e thonë Morton dhe Torgerson (2003).",
            "Kahneman (2002), Nobel-Autobiografie, und Galton (1886), Journal of the Anthropological Institute 15, Seiten 247 und 252, beide für die Management Review Nr. 82 vollständig gelesen. Das Zitat ist am Anfang gekürzt. Galton erklärte den Effekt mit Vererbung; dass er zwischen zwei beliebigen, nicht vollständig zusammenhängenden Messungen auftritt, sagen Morton und Torgerson (2003)."),
          source: ["rtm-kahneman-2002", "rtm-galton-1886", "rtm-morton-torgerson-2003"],
        },
        {
          id: "i-protocol", layer: "protocol",
          title: [x("Look back eight weeks", "Shiko tetë javë pas", "Acht Wochen zurückschauen"), x("before reacting", "para se të reagosh", "vor der Reaktion")],
          lead: x(
            "Before praising or blaming a team for one week, place that week among the weeks before it.",
            "Para se të lavdërosh ose të fajësosh një ekip për një javë, vendose atë javë mes javëve para saj.",
            "Bevor ein Team für eine Woche gelobt oder getadelt wird, diese Woche zwischen die Wochen davor stellen."),
          blocks: [
            { type: "steps", items: [
              { h: x("Draw the range", "Vizato shtrirjen", "Die Spanne zeichnen"), p: x("plot the last eight to twelve weeks; mark the usual highest and lowest values.", "vizato tetë deri dymbëdhjetë javët e fundit; shëno vlerat më të larta dhe më të ulëta të zakonshme.", "die letzten acht bis zwölf Wochen auftragen; die üblichen Höchst- und Tiefstwerte markieren.") },
              { h: x("Ask what changed", "Pyet çfarë ndryshoi", "Fragen, was sich änderte"), p: x("people, routes, volume, process; if nothing, treat the week as part of the range.", "njerëzit, rrugët, vëllimi, procesi; nëse asgjë, trajtoje javën si pjesë të shtrirjes.", "Menschen, Touren, Menge, Prozess; wenn nichts, die Woche als Teil der Spanne behandeln.") },
              { h: x("Thank the work, not the number", "Falënderoje punën, jo numrin", "Der Arbeit danken, nicht der Zahl"), p: x("recognise a practice you saw, not a single figure.", "njih një praktikë që e pe, jo një shifër të vetme.", "eine beobachtete Praxis anerkennen, nicht eine Einzelzahl.") },
              { h: x("Wait for the pattern", "Prit modelin", "Auf das Muster warten"), p: x("act on a run of weeks in one direction, not on one point.", "vepro mbi një varg javësh në një drejtim, jo mbi një pikë.", "auf eine Folge von Wochen in eine Richtung handeln, nicht auf einen Punkt.") },
            ] },
          ],
          note: x(
            "Editorial protocol based on Morton and Torgerson (2003), who recommend serial measurements and the average change. The eight to twelve weeks are an editorial choice, not a statistical rule.",
            "Protokoll i redaksisë i bazuar te Morton dhe Torgerson (2003), që rekomandojnë matje të njëpasnjëshme dhe mesataren e ndryshimit. Tetë deri dymbëdhjetë javët janë zgjedhje e redaksisë, jo rregull statistikor.",
            "Redaktionelles Protokoll auf Grundlage von Morton und Torgerson (2003), die wiederholte Messungen und die durchschnittliche Veränderung empfehlen. Die acht bis zwölf Wochen sind eine redaktionelle Wahl, keine statistische Regel."),
          source: ["rtm-morton-torgerson-2003"],
        },
      ],
    },
    {
      id: "ch-ii", type: "chapter", numeral: "II",
      title: x("Why extremes come back", "Pse ekstremet kthehen", "Warum Extreme zurückkehren"),
      pages: [
        {
          id: "ii-scene", layer: "scene", more: "when-the-dashboard-turns-red-before-you",
          title: [x("The five", "Pesë", "Die fünf"), x("worst hotels", "hotelet më të dobëta", "schwächsten Hotels")],
          lead: x(
            "The programme for the weakest sites worked at once. So, it later turned out, did doing nothing.",
            "Programi për vendet më të dobëta funksionoi menjëherë. Siç doli më vonë, ashtu funksionoi edhe mosbërja e asgjëje.",
            "Das Programm für die schwächsten Standorte wirkte sofort. Wie sich später zeigte, wirkte auch Nichtstun."),
          blocks: [
            { type: "flag", text: x("Composite hotel scene, hypothetical, not a documented case", "Skenë e përbërë hoteli, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Hotelszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A hotel group ranks its properties every quarter by guest complaints per hundred stays. The five worst are put on a recovery programme: an area manager visits, the front office runs extra training, a weekly call follows. After one quarter, four of the five have improved, some sharply. The programme is presented as a success and extended to the whole group. A year later an analyst notices something awkward. Five other hotels had been just as bad in an earlier quarter but were missed because the list was drawn up late. They received no programme. They improved almost as much.",
              "Një grup hotelesh i rendit pronat e veta çdo tremujor sipas ankesave të mysafirëve për njëqind qëndrime. Pesë më të dobëtat futen në një program rimëkëmbjeje: i bën vizitë një drejtues zone, recepsioni zhvillon trajnime shtesë, pason një telefonatë javore. Pas një tremujori, katër nga pesë janë përmirësuar, disa ndjeshëm. Programi paraqitet si sukses dhe shtrihet në të gjithë grupin. Një vit më vonë një analist vë re diçka të pakëndshme. Pesë hotele të tjera kishin qenë po aq të dobëta në një tremujor të mëparshëm, por u anashkaluan sepse lista u hartua me vonesë. Nuk morën asnjë program. U përmirësuan pothuajse po aq.",
              "Eine Hotelgruppe rankt ihre Häuser jedes Quartal nach Gästebeschwerden pro hundert Aufenthalte. Die fünf schwächsten kommen in ein Erholungsprogramm: Besuch der Regionalleitung, zusätzliche Schulung am Empfang, ein wöchentlicher Anruf. Nach einem Quartal haben sich vier der fünf verbessert, einige deutlich. Das Programm wird als Erfolg präsentiert und auf die ganze Gruppe ausgeweitet. Ein Jahr später bemerkt ein Analyst etwas Unangenehmes. Fünf andere Hotels waren in einem früheren Quartal ebenso schwach gewesen, wurden aber übersehen, weil die Liste zu spät erstellt wurde. Sie bekamen kein Programm. Sie verbesserten sich fast genauso.") },
            { type: "p", text: x(
              "The scene is constructed; the author's hotel work gives the setting, not the figures. The programme may have helped. The comparison shows that most of the improvement would have come anyway.",
              "Skena është e ndërtuar; puna e autorit në hotele jep mjedisin, jo shifrat. Programi mund të ketë ndihmuar. Krahasimi tregon se pjesa më e madhe e përmirësimit do të kishte ardhur gjithsesi.",
              "Die Szene ist konstruiert; die Hotelarbeit des Autors liefert das Umfeld, nicht die Zahlen. Das Programm mag geholfen haben. Der Vergleich zeigt, dass der größte Teil der Verbesserung ohnehin gekommen wäre.") },
            { type: "callout", reading: true, text: x(
              "Choose the worst, and they will improve. The question is how much of it you caused.",
              "Zgjidh më të dobëtit, dhe do të përmirësohen. Pyetja është sa nga kjo e shkaktove ti.",
              "Wer die Schwächsten auswählt, sieht sie besser werden. Die Frage ist, wie viel davon man selbst bewirkt hat.") },
          ],
          note: x(
            "Constructed illustration; all figures are invented. The pattern follows Morton and Torgerson (2003) on league tables. The essay named below is about the dashboard that turns red before you do.",
            "Ilustrim i ndërtuar; të gjitha shifrat janë të shpikura. Modeli ndjek Morton dhe Torgerson (2003) për tabelat e renditjes. Eseja e përmendur më poshtë flet për panelin që skuqet para teje.",
            "Konstruierte Illustration; alle Zahlen sind erfunden. Das Muster folgt Morton und Torgerson (2003) zu Ranglisten. Der unten genannte Essay handelt vom Dashboard, das vor einem selbst rot wird."),
          source: ["rtm-morton-torgerson-2003"],
        },
        {
          id: "ii-concept", layer: "concept",
          title: [x("When regression", "Kur ndodh", "Wann Regression"), x("to the mean happens", "kthimi drejt mesatares", "zur Mitte auftritt")],
          lead: x(
            "Two conditions are enough: a group chosen because it was extreme, and a measure that is not perfectly repeatable.",
            "Mjaftojnë dy kushte: një grup i zgjedhur sepse ishte ekstrem, dhe një matje që nuk përsëritet në mënyrë të përsosur.",
            "Zwei Bedingungen genügen: eine Gruppe, die ausgewählt wurde, weil sie extrem war, und ein Maß, das sich nicht perfekt wiederholt."),
          blocks: [
            { type: "p", text: x(
              "Morton and Torgerson (2003) state the rule plainly: regression to the mean occurs whenever a non-random sample is selected from a population and two imperfectly correlated measures are taken. The weaker the link between the two measures, the larger the effect; the more extreme the starting value, the more room there is to move back. They give the example of league tables: when poor hospitals receive extra resources, most will climb, and hospitals rewarded for being at the top will mostly fall. The effect belongs to the group, so some members will still move the other way. Barnett and colleagues (2005) add that the effect becomes more noticeable as measurement error grows, and when follow-up is examined only in a sub-group selected on its first value. They conclude that it should always be considered as a possible cause of an observed change.",
              "Morton dhe Torgerson (2003) e thonë rregullin qartë: kthimi drejt mesatares ndodh sa herë që nga një popullsi zgjidhet një mostër jo e rastësishme dhe merren dy matje jo plotësisht të lidhura. Sa më e dobët lidhja mes dy matjeve, aq më i madh efekti; sa më ekstreme vlera fillestare, aq më shumë hapësirë për t'u kthyer. Ata japin shembullin e tabelave të renditjes: kur spitalet e dobëta marrin burime shtesë, shumica do të ngjiten, dhe spitalet e shpërblyera sepse janë në krye kryesisht do të bien. Efekti i përket grupit, ndaj disa anëtarë do të lëvizin prapë në drejtimin tjetër. Barnett dhe kolegët (2005) shtojnë se efekti bëhet më i dukshëm kur rritet gabimi i matjes, dhe kur ndjekja shihet vetëm te një nëngrup i zgjedhur sipas vlerës së parë. Ata përfundojnë se duhet marrë gjithmonë parasysh si shkak i mundshëm i një ndryshimi të vëzhguar.",
              "Morton und Torgerson (2003) nennen die Regel klar: Regression zur Mitte tritt auf, wann immer aus einer Population eine nicht zufällige Stichprobe gezogen und zwei nicht perfekt korrelierte Messungen vorgenommen werden. Je schwächer der Zusammenhang, desto größer der Effekt; je extremer der Ausgangswert, desto mehr Raum für die Rückkehr. Ihr Beispiel sind Ranglisten: Bekommen schwache Krankenhäuser zusätzliche Mittel, steigen die meisten auf, und die an der Spitze belohnten fallen meist zurück. Der Effekt gilt für die Gruppe, einzelne Mitglieder bewegen sich trotzdem in die andere Richtung. Barnett und Kollegen (2005) ergänzen, dass der Effekt mit wachsendem Messfehler deutlicher wird und wenn die Nachbeobachtung nur in einer nach ihrem ersten Wert ausgewählten Untergruppe betrachtet wird. Sie folgern, dass er bei jeder beobachteten Veränderung als mögliche Ursache bedacht werden sollte.") },
            { type: "cards", cols: 3, items: [
              { h: x("Chosen for being extreme", "I zgjedhur sepse ishte ekstrem", "Ausgewählt, weil extrem"), p: x("worst five, top ten, red sites.", "pesë më të dobëtit, dhjetë më të mirët, vendet e kuqe.", "schwächste fünf, beste zehn, rote Standorte.") },
              { h: x("Measured with noise", "Matur me zhurmë", "Mit Rauschen gemessen"), p: x("small samples, rare events, changing mix.", "mostra të vogla, ngjarje të rralla, përzierje që ndryshon.", "kleine Stichproben, seltene Ereignisse, wechselnder Mix.") },
              { h: x("Measured again", "Matur sërish", "Erneut gemessen"), p: x("the second value drifts back towards the middle.", "vlera e dytë rrëshqet drejt mesit.", "der zweite Wert driftet zur Mitte zurück.") },
            ] },
          ],
          note: x(
            "Morton and Torgerson (2003), BMJ 326, read in full for the Management Review No. 82; Barnett et al. (2005), International Journal of Epidemiology 34(1), read in its abstract. The cards are an editorial summary.",
            "Morton dhe Torgerson (2003), BMJ 326, lexuar i plotë për Management Review nr. 82; Barnett et al. (2005), International Journal of Epidemiology 34(1), lexuar në abstraktin e tij. Kartat janë përmbledhje e redaksisë.",
            "Morton und Torgerson (2003), BMJ 326, für die Management Review Nr. 82 vollständig gelesen; Barnett et al. (2005), International Journal of Epidemiology 34(1), im Abstract gelesen. Die Karten sind eine redaktionelle Zusammenfassung."),
          source: ["rtm-morton-torgerson-2003", "noise-barnett-2005"],
        },
        {
          id: "ii-evidence", layer: "concept",
          title: [x("Improvement", "Përmirësim", "Verbesserung"), x("without an intervention", "pa ndërhyrje", "ohne Maßnahme")],
          lead: x(
            "In real data, a group selected for poor health improved by eight points without any treatment.",
            "Në të dhëna reale, një grup i zgjedhur për shëndet të dobët u përmirësua me tetë pikë pa asnjë trajtim.",
            "In realen Daten verbesserte sich eine wegen schlechter Gesundheit ausgewählte Gruppe ohne jede Behandlung um acht Punkte."),
          blocks: [
            { type: "p", text: x(
              "Linden (2013) used the control group of a health coaching study: 118 people at a large organisation who received no intervention and were surveyed twice, three months apart, on a standard scale of physical health. The 34 who scored in the high-risk range at the start improved from an average of 36.65 to 44.93, more than eight points, while the rest stayed where they were. Nobody had coached them. Linden then simulated a population of 10,000 with an average annual cost of 5,000 dollars and selected the most expensive fifth. Without any intervention, that group's average cost fell the next year by about 1,417 dollars when the two years were weakly correlated, 945 dollars at moderate correlation and 472 dollars at strong correlation. A programme aimed at that group would have claimed the fall as savings.",
              "Linden (2013) përdori grupin e kontrollit të një studimi për këshillim shëndetësor: 118 persona në një organizatë të madhe që nuk morën asnjë ndërhyrje dhe u anketuan dy herë, me tre muaj diferencë, në një shkallë standarde të shëndetit fizik. 34 që ishin në zonën e rrezikut të lartë në fillim u përmirësuan nga mesatarisht 36,65 në 44,93, mbi tetë pikë, ndërsa të tjerët mbetën aty ku ishin. Askush nuk i kishte këshilluar. Pastaj Linden simuloi një popullsi prej 10.000 me kosto mesatare vjetore 5.000 dollarë dhe zgjodhi të pestën më të kushtueshme. Pa asnjë ndërhyrje, kostoja mesatare e këtij grupi ra vitin tjetër me rreth 1.417 dollarë kur dy vitet ishin dobët të lidhur, 945 dollarë me lidhje mesatare dhe 472 dollarë me lidhje të fortë. Një program që synonte këtë grup do ta kishte paraqitur rënien si kursim.",
              "Linden (2013) nutzte die Kontrollgruppe einer Studie zu Gesundheitscoaching: 118 Menschen in einer großen Organisation, die keine Maßnahme erhielten und im Abstand von drei Monaten zweimal auf einer Standardskala körperlicher Gesundheit befragt wurden. Die 34, die anfangs im Hochrisikobereich lagen, verbesserten sich im Mittel von 36,65 auf 44,93, mehr als acht Punkte, während die übrigen blieben, wo sie waren. Niemand hatte sie gecoacht. Dann simulierte Linden eine Population von 10.000 mit durchschnittlichen Jahreskosten von 5.000 Dollar und wählte das teuerste Fünftel. Ohne jede Maßnahme fielen dessen Durchschnittskosten im Folgejahr um etwa 1.417 Dollar bei schwacher Korrelation der beiden Jahre, 945 Dollar bei mittlerer und 472 Dollar bei starker. Ein Programm für diese Gruppe hätte den Rückgang als Einsparung verbucht.") },
            { type: "stats", cols: 3, items: [
              { n: x("+8.28", "+8,28", "+8,28"), t: x("points, high-risk group, no intervention", "pikë, grupi me rrezik të lartë, pa ndërhyrje", "Punkte, Hochrisikogruppe, ohne Maßnahme"), by: x("Linden 2013", "Linden 2013", "Linden 2013") },
              { n: x("$1,417", "1.417 $", "1.417 $"), t: x("fall in cost, top fifth, correlation 0.25", "rënie e kostos, e pesta e sipërme, lidhje 0,25", "Kostenrückgang, oberstes Fünftel, Korrelation 0,25"), by: x("Linden 2013", "Linden 2013", "Linden 2013") },
              { n: x("$472", "472 $", "472 $"), t: x("the same fall at correlation 0.75", "e njëjta rënie me lidhje 0,75", "derselbe Rückgang bei Korrelation 0,75"), by: x("Linden 2013", "Linden 2013", "Linden 2013") },
            ] },
          ],
          note: x(
            "Linden (2013), BMC Medical Research Methodology 13, table 1, table 2 and the simulation section, read in full for the Management Review No. 82. The dollar figures are simulated, not observed.",
            "Linden (2013), BMC Medical Research Methodology 13, tabela 1, tabela 2 dhe seksioni i simulimit, lexuar i plotë për Management Review nr. 82. Shifrat në dollarë janë të simuluara, jo të vëzhguara.",
            "Linden (2013), BMC Medical Research Methodology 13, Tabelle 1, Tabelle 2 und der Simulationsabschnitt, für die Management Review Nr. 82 vollständig gelesen. Die Dollarbeträge sind simuliert, nicht beobachtet."),
          source: ["rtm-linden-2013"],
        },
        {
          id: "ii-chart", layer: "concept",
          title: [x("Tall parents,", "Prindër të gjatë,", "Große Eltern,"), x("less tall children", "fëmijë më pak të gjatë", "weniger große Kinder")],
          lead: x(
            "Galton's own table: at both ends, the children sat closer to the middle than their parents.",
            "Tabela e vetë Galton-it: në të dy skajet, fëmijët qëndronin më afër mesit se prindërit.",
            "Galtons eigene Tabelle: An beiden Enden lagen die Kinder näher an der Mitte als ihre Eltern."),
          blocks: [
            { type: "pairs", from: x("Mid-parent", "Prindi mesatar", "Elternmittel"), to: x("Children (median)", "Fëmijët (mediana)", "Kinder (Median)"), max: 73, label: x("Height in inches, Galton's table I, selected rows", "Gjatësia në inç, tabela I e Galton-it, rreshta të zgjedhur", "Größe in Zoll, Galtons Tabelle I, ausgewählte Zeilen"), rows: [
              { k: x("Tallest group", "Grupi më i gjatë", "Größte Gruppe"), a: 72.5, an: x("72.5", "72,5", "72,5"), b: 72.2, bn: x("72.2", "72,2", "72,2") },
              { k: x("Tall", "I gjatë", "Groß"), a: 70.5, an: x("70.5", "70,5", "70,5"), b: 69.5, bn: x("69.5", "69,5", "69,5") },
              { k: x("Middle", "Mesi", "Mitte"), a: 68.5, an: x("68.5", "68,5", "68,5"), b: 68.2, bn: x("68.2", "68,2", "68,2") },
              { k: x("Short", "I shkurtër", "Klein"), a: 66.5, an: x("66.5", "66,5", "66,5"), b: 67.2, bn: x("67.2", "67,2", "67,2") },
              { k: x("Shortest group", "Grupi më i shkurtër", "Kleinste Gruppe"), a: 64.5, an: x("64.5", "64,5", "64,5"), b: 65.8, bn: x("65.8", "65,8", "65,8"), alert: true },
            ] },
            { type: "p", text: x(
              "The same rule runs backwards. Galton noted that the most probable mid-parent of a tall man deviates only a third as much as the man does. Regression to the mean is not a force that pulls people towards the average; it is what happens when a group is selected on one imperfect measure and looked at again on another. In operations, the first measure is the week that put a team on a list.",
              "I njëjti rregull vlen edhe së prapthi. Galton-i vuri re se prindi mesatar më i mundshëm i një burri të gjatë largohet nga mesatarja vetëm një të tretën e asaj që largohet burri. Kthimi drejt mesatares nuk është një forcë që i tërheq njerëzit drejt mesatares; është ajo që ndodh kur një grup zgjidhet sipas një matjeje të papërsosur dhe shihet sërish sipas një tjetre. Në operacione, matja e parë është java që e futi një ekip në një listë.",
              "Dieselbe Regel gilt rückwärts. Galton bemerkte, dass das wahrscheinlichste Elternmittel eines großen Mannes nur ein Drittel so weit vom Durchschnitt abweicht wie der Mann selbst. Regression zur Mitte ist keine Kraft, die Menschen zum Durchschnitt zieht; sie ist das, was geschieht, wenn eine Gruppe nach einer unvollkommenen Messung ausgewählt und nach einer anderen erneut betrachtet wird. Im Betrieb ist die erste Messung die Woche, die ein Team auf eine Liste brachte.") },
          ],
          note: x(
            "Galton (1886), table I, page 248, checked against the page image, and pages 252–254; read in full for the Management Review No. 82. Women's heights were multiplied by 1.08 in the source. The last two sentences are an editorial reading.",
            "Galton (1886), tabela I, faqja 248, e kontrolluar te imazhi i faqes, dhe faqet 252–254; lexuar i plotë për Management Review nr. 82. Gjatësitë e grave u shumëzuan me 1,08 në burim. Dy fjalitë e fundit janë lexim i redaksisë.",
            "Galton (1886), Tabelle I, Seite 248, am Seitenbild geprüft, und Seiten 252–254; für die Management Review Nr. 82 vollständig gelesen. Die Größen der Frauen wurden in der Quelle mit 1,08 multipliziert. Die letzten zwei Sätze sind eine redaktionelle Lesart."),
          source: ["rtm-galton-1886"],
        },
        {
          id: "ii-protocol", layer: "protocol",
          title: [x("Before you claim", "Para se ta quash", "Bevor eine Maßnahme"), x("the programme worked", "programin të suksesshëm", "als Erfolg gilt")],
          lead: x(
            "Three checks for any action aimed at the worst or the best performers.",
            "Tri kontrolle për çdo veprim që synon më të dobëtit ose më të mirët.",
            "Drei Prüfungen für jede Maßnahme, die sich an die Schwächsten oder Besten richtet."),
          blocks: [
            { type: "rows", items: [
              { h: x("Select on more than one period", "Zgjidh mbi më shumë se një periudhë", "Über mehr als einen Zeitraum auswählen"), p: x("average two or three periods before deciding who is \"worst\"; one bad quarter is weak evidence.", "nxirr mesataren e dy ose tri periudhave para se të vendosësh kush është \"më i dobëti\"; një tremujor i keq është provë e dobët.", "zwei oder drei Zeiträume mitteln, bevor jemand als „schwächster“ gilt; ein schlechtes Quartal ist ein schwacher Beleg.") },
              { h: x("Keep a comparison", "Mbaj një krahasim", "Einen Vergleich behalten"), p: x("leave similar sites without the programme for a period, ideally chosen at random, and compare.", "lër disa vende të ngjashme pa programin për një periudhë, mundësisht të zgjedhura rastësisht, dhe krahaso.", "ähnliche Standorte eine Zeit lang ohne Programm lassen, möglichst zufällig gewählt, und vergleichen.") },
              { h: x("Measure the change, not the rank", "Mat ndryshimin, jo renditjen", "Die Veränderung messen, nicht den Rang"), p: x("report how much the selected sites moved compared with the others, not that they left the list.", "raporto sa lëvizën vendet e zgjedhura krahasuar me të tjerët, jo që dolën nga lista.", "berichten, wie stark sich die ausgewählten Standorte gegenüber den anderen bewegten, nicht, dass sie die Liste verließen.") },
            ] },
          ],
          note: x(
            "Editorial protocol based on Linden (2013), who names randomised comparison and selection on the average of several earlier measurements among the remedies, and on Morton and Torgerson (2003).",
            "Protokoll i redaksisë i bazuar te Linden (2013), që ndër zgjidhjet përmend krahasimin e rastësishëm dhe zgjedhjen sipas mesatares së disa matjeve të mëparshme, dhe te Morton dhe Torgerson (2003).",
            "Redaktionelles Protokoll auf Grundlage von Linden (2013), der unter den Abhilfen den zufälligen Vergleich und die Auswahl nach dem Mittel mehrerer früherer Messungen nennt, und von Morton und Torgerson (2003)."),
          source: ["rtm-linden-2013", "rtm-morton-torgerson-2003"],
        },
      ],
    },
    {
      id: "ch-iii", type: "chapter", numeral: "III",
      title: x("Small sites, big swings", "Vende të vogla, lëkundje të mëdha", "Kleine Standorte, große Ausschläge"),
      pages: [
        {
          id: "iii-scene", layer: "scene", more: "kpis-do-not-improve-in-excel",
          title: [x("First and last,", "I pari dhe i fundit,", "Erster und Letzter,"), x("the same station", "i njëjti stacion", "dieselbe Station")],
          lead: x(
            "The smallest station topped the region in spring and finished last in autumn. Its work had not changed.",
            "Stacioni më i vogël doli i pari në rajon në pranverë dhe i fundit në vjeshtë. Puna e tij nuk kishte ndryshuar.",
            "Die kleinste Station lag im Frühjahr an der Spitze der Region und im Herbst am Ende. Ihre Arbeit hatte sich nicht geändert."),
          blocks: [
            { type: "flag", text: x("Composite last-mile scene, hypothetical, not a documented case", "Skenë e përbërë e miljes së fundit, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Szene der letzten Meile, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A region compares twelve delivery stations every month on the share of parcels reported as damaged. Most stations handle tens of thousands of parcels a month; one rural station handles a few thousand. In April the rural station has the lowest damage rate in the region and its lead is invited to explain the method to the others. In October it has the highest, and a visit is arranged to find out what went wrong. Between April and October the large stations have barely moved in the table. The rural station has jumped from one end to the other twice, with the same team, the same vans and the same habits.",
              "Një rajon krahason çdo muaj dymbëdhjetë stacione dorëzimi sipas pjesës së pakove të raportuara si të dëmtuara. Shumica e stacioneve trajtojnë dhjetëra mijë pako në muaj; një stacion rural trajton disa mijë. Në prill stacioni rural ka normën më të ulët të dëmtimeve në rajon dhe drejtuesi i tij ftohet t'ua shpjegojë metodën të tjerëve. Në tetor ka më të lartën, dhe organizohet një vizitë për të gjetur çfarë shkoi keq. Mes prillit dhe tetorit stacionet e mëdha mezi kanë lëvizur në tabelë. Stacioni rural ka kërcyer nga njëri skaj në tjetrin dy herë, me të njëjtin ekip, të njëjtët furgonë dhe të njëjtat zakone.",
              "Eine Region vergleicht jeden Monat zwölf Zustellstationen nach dem Anteil als beschädigt gemeldeter Pakete. Die meisten Stationen bearbeiten Zehntausende Pakete im Monat, eine ländliche Station einige Tausend. Im April hat die ländliche Station die niedrigste Schadensquote der Region, und ihre Leitung soll den anderen die Methode erklären. Im Oktober hat sie die höchste, und ein Besuch wird angesetzt, um herauszufinden, was schiefging. Zwischen April und Oktober haben sich die großen Stationen in der Tabelle kaum bewegt. Die ländliche Station ist zweimal von einem Ende zum anderen gesprungen, mit demselben Team, denselben Transportern und denselben Gewohnheiten.") },
            { type: "p", text: x(
              "The scene is constructed; the author's last-mile work gives the setting, not the figures. With few parcels, a handful of damaged ones moves the rate a long way. The ranking measured size as much as performance.",
              "Skena është e ndërtuar; puna e autorit në miljen e fundit jep mjedisin, jo shifrat. Me pak pako, një grusht pakosh të dëmtuara e lëvizin normën shumë. Renditja mati madhësinë po aq sa performancën.",
              "Die Szene ist konstruiert; die Arbeit des Autors in der letzten Meile liefert das Umfeld, nicht die Zahlen. Bei wenigen Paketen verschieben eine Handvoll beschädigter die Quote stark. Das Ranking maß die Größe ebenso wie die Leistung.") },
            { type: "callout", reading: true, text: x(
              "The top and the bottom of a ranking are where the small sites live.",
              "Kreu dhe fundi i një renditjeje janë aty ku jetojnë vendet e vogla.",
              "Spitze und Ende einer Rangliste sind der Platz der kleinen Standorte.") },
          ],
          note: x(
            "Constructed illustration; all figures are invented. The essay named below is about why KPIs do not improve in a spreadsheet.",
            "Ilustrim i ndërtuar; të gjitha shifrat janë të shpikura. Eseja e përmendur më poshtë flet pse KPI-të nuk përmirësohen në Excel.",
            "Konstruierte Illustration; alle Zahlen sind erfunden. Der unten genannte Essay handelt davon, warum sich Kennzahlen nicht in Excel verbessern."),
        },
        {
          id: "iii-concept", layer: "concept",
          title: [x("Why the smallest", "Pse më të voglat", "Warum die Kleinsten"), x("win the prize", "fitojnë çmimin", "den Preis gewinnen")],
          lead: x(
            "North Carolina rewarded its 25 best-improving schools. A quarter of the smallest schools won; almost none of the largest did.",
            "Karolina e Veriut shpërbleu 25 shkollat me rritjen më të mirë. Një e katërta e shkollave më të vogla fitoi; pothuajse asnjë nga më të mëdhatë.",
            "North Carolina belohnte seine 25 Schulen mit dem größten Zuwachs. Ein Viertel der kleinsten Schulen gewann, fast keine der größten."),
          blocks: [
            { type: "columns", max: 30, height: 130, label: x("Share of elementary schools ever in the \"Top 25\", 1997–2000, by size decile, per cent (smallest to largest)", "Pjesa e shkollave fillore që ishin ndonjëherë në \"Top 25\", 1997–2000, sipas të dhjetës së madhësisë, në përqind (nga më e vogla te më e madhja)", "Anteil der Grundschulen, die je in den „Top 25“ waren, 1997–2000, nach Größenzehntel, in Prozent (kleinste bis größte)"), items: [
              { k: "1", v: 27.7, n: x("27.7", "27,7", "27,7"), alert: true },
              { k: "2", v: 11.8, n: x("11.8", "11,8", "11,8") },
              { k: "3", v: 8.2, n: x("8.2", "8,2", "8,2") },
              { k: "4", v: 3.6, n: x("3.6", "3,6", "3,6") },
              { k: "5", v: 2.4, n: x("2.4", "2,4", "2,4") },
              { k: "6", v: 3.6, n: x("3.6", "3,6", "3,6") },
              { k: "7", v: 4.8, n: x("4.8", "4,8", "4,8") },
              { k: "8", v: 7.1, n: x("7.1", "7,1", "7,1") },
              { k: "9", v: 0, n: "0" },
              { k: "10", v: 1.2, n: x("1.2", "1,2", "1,2") },
            ] },
            { type: "p", text: x(
              "Kane and Staiger (2002) studied 840 elementary schools. Since 1997 the state had given a banner and a banquet to the 25 schools with the largest gains, and sent assistance teams to the weakest. Average gains did not differ by size, but the variance among the smallest schools was more than four times that among the largest. All but one school that received an assistance team were in the four smallest deciles. The authors estimated that about 74 per cent of the variance in the yearly change of maths scores was transitory.",
              "Kane dhe Staiger (2002) studiuan 840 shkolla fillore. Që nga 1997 shteti u jepte një flamur dhe një darkë nderi 25 shkollave me rritjen më të madhe, dhe dërgonte ekipe ndihme te më të dobëtat. Rritja mesatare nuk ndryshonte sipas madhësisë, por varianca mes shkollave më të vogla ishte më shumë se katër herë ajo mes më të mëdhave. Të gjitha përveç njërës nga shkollat që morën ekip ndihme ishin te katër të dhjetat më të vogla. Autorët vlerësuan se rreth 74 për qind e variancës së ndryshimit vjetor të rezultateve në matematikë ishte kalimtare.",
              "Kane und Staiger (2002) untersuchten 840 Grundschulen. Seit 1997 gab der Staat den 25 Schulen mit dem größten Zuwachs ein Banner und ein Festessen und schickte Hilfsteams zu den schwächsten. Der durchschnittliche Zuwachs unterschied sich nicht nach Größe, aber die Varianz unter den kleinsten Schulen war mehr als viermal so groß wie unter den größten. Alle Schulen bis auf eine, die ein Hilfsteam bekamen, gehörten zu den vier kleinsten Zehnteln. Die Autoren schätzten, dass etwa 74 Prozent der Varianz der jährlichen Veränderung der Mathematikergebnisse vorübergehend war.") },
          ],
          note: x(
            "Kane and Staiger (2002), Journal of Economic Perspectives 16(4), table 1 and text, read in full for the Management Review No. 128. Deciles by school size; the ninth decile had no school in the Top 25.",
            "Kane dhe Staiger (2002), Journal of Economic Perspectives 16(4), tabela 1 dhe teksti, lexuar i plotë për Management Review nr. 128. Të dhjetat sipas madhësisë së shkollës; e dhjeta e nëntë nuk kishte asnjë shkollë në Top 25.",
            "Kane und Staiger (2002), Journal of Economic Perspectives 16(4), Tabelle 1 und Text, für die Management Review Nr. 128 vollständig gelesen. Zehntel nach Schulgröße; das neunte Zehntel hatte keine Schule in den Top 25."),
          source: ["small-kane-2002"],
        },
        {
          id: "iii-evidence", layer: "concept",
          title: [x("The most", "Ekuacioni", "Die gefährlichste"), x("dangerous equation", "më i rrezikshëm", "Gleichung")],
          lead: x(
            "The spread of an average shrinks with the square root of the sample. People forget it, and so do maps and rankings.",
            "Shpërndarja e një mesatareje zvogëlohet me rrënjën katrore të mostrës. Njerëzit e harrojnë, dhe po ashtu hartat dhe renditjet.",
            "Die Streuung eines Mittelwerts schrumpft mit der Wurzel der Stichprobengröße. Menschen vergessen das, Karten und Rankings auch."),
          blocks: [
            { type: "p", text: x(
              "Wainer (2007) calls de Moivre's result of 1730 the most dangerous equation: the variability of an average is inversely proportional to the square root of the sample size, so a site four times as large has half the spread. Among 1,662 Pennsylvania schools, six of the 50 best scorers were among the smallest 3 per cent, four times their share; but nine of the 50 worst were also among the 50 smallest. In US counties, those with the lowest and the highest kidney-cancer rates were both mostly rural and small. Tversky and Kahneman (1974) asked students about two hospitals with about 45 and 15 births a day: which records more days on which over 60 per cent of babies are boys? Of the students, 53 answered \"about the same\"; the correct answer is the smaller hospital. Gelman and Price (1999) showed that maps of the most extreme rates mostly highlight small places, and wrote that they knew of no fully satisfactory way to draw such maps.",
              "Wainer (2007) e quan rezultatin e de Moivre-it të vitit 1730 ekuacionin më të rrezikshëm: luhatshmëria e një mesatareje është në përpjesëtim të zhdrejtë me rrënjën katrore të madhësisë së mostrës, ndaj një vend katër herë më i madh ka gjysmën e shpërndarjes. Mes 1.662 shkollave të Pensilvanisë, gjashtë nga 50 më të mirat ishin ndër 3 për qindshin më të vogël, katër herë më shumë se pjesa e tyre; por edhe nëntë nga 50 më të dobëtat ishin ndër 50 më të voglat. Në qarqet e SHBA-së, ato me normat më të ulëta dhe më të larta të kancerit të veshkave ishin të dyja kryesisht rurale dhe të vogla. Tversky dhe Kahneman (1974) i pyetën studentët për dy spitale me rreth 45 dhe 15 lindje në ditë: cili regjistron më shumë ditë ku mbi 60 për qind e foshnjave janë djem? Nga studentët, 53 u përgjigjën \"afërsisht njësoj\"; përgjigjja e saktë është spitali më i vogël. Gelman dhe Price (1999) treguan se hartat e normave më ekstreme nxjerrin në pah kryesisht vende të vogla, dhe shkruan se nuk dinin ndonjë mënyrë plotësisht të kënaqshme për t'i vizatuar.",
              "Wainer (2007) nennt de Moivres Ergebnis von 1730 die gefährlichste Gleichung: Die Streuung eines Mittelwerts ist umgekehrt proportional zur Wurzel der Stichprobengröße, ein viermal so großer Standort hat also die halbe Streuung. Unter 1.662 Schulen in Pennsylvania gehörten sechs der 50 besten zu den kleinsten 3 Prozent, das Vierfache ihres Anteils; aber auch neun der 50 schwächsten gehörten zu den 50 kleinsten. In US-Counties waren die mit den niedrigsten und die mit den höchsten Nierenkrebsraten beide überwiegend ländlich und klein. Tversky und Kahneman (1974) fragten Studierende nach zwei Krankenhäusern mit etwa 45 und 15 Geburten am Tag: Welches verzeichnet mehr Tage, an denen über 60 Prozent der Babys Jungen sind? 53 antworteten „etwa gleich“; richtig ist das kleinere Krankenhaus. Gelman und Price (1999) zeigten, dass Karten der extremsten Raten vor allem kleine Orte hervorheben, und schrieben, sie kennten keine völlig befriedigende Darstellung.") },
            { type: "stats", cols: 3, items: [
              { n: x("÷2", "÷2", "÷2"), t: x("spread of the average at four times the size", "shpërndarja e mesatares në madhësi katërfish", "Streuung des Mittels bei vierfacher Größe"), by: x("Wainer 2007", "Wainer 2007", "Wainer 2007") },
              { n: x("9 of 50", "9 nga 50", "9 von 50"), t: x("worst schools among the 50 smallest", "shkollat më të dobëta ndër 50 më të voglat", "schwächste Schulen unter den 50 kleinsten"), by: x("Wainer 2007", "Wainer 2007", "Wainer 2007") },
              { n: "53", t: x("students who said \"about the same\"", "studentë që thanë \"afërsisht njësoj\"", "Studierende, die „etwa gleich“ sagten"), by: x("Tversky & Kahneman 1974", "Tversky & Kahneman 1974", "Tversky & Kahneman 1974") },
            ] },
          ],
          note: x(
            "Wainer (2007), American Scientist 95(3); Tversky and Kahneman (1974), Science 185, with 21, 21 and 53 students choosing the three answers; Gelman and Price (1999), Statistics in Medicine 18; all read in full for the Management Review No. 128. The halving follows from the formula.",
            "Wainer (2007), American Scientist 95(3); Tversky dhe Kahneman (1974), Science 185, me 21, 21 dhe 53 studentë që zgjodhën tri përgjigjet; Gelman dhe Price (1999), Statistics in Medicine 18; të gjitha lexuar të plota për Management Review nr. 128. Përgjysmimi rrjedh nga formula.",
            "Wainer (2007), American Scientist 95(3); Tversky und Kahneman (1974), Science 185, mit 21, 21 und 53 Studierenden für die drei Antworten; Gelman und Price (1999), Statistics in Medicine 18; alle für die Management Review Nr. 128 vollständig gelesen. Die Halbierung folgt aus der Formel."),
          source: ["small-wainer-2007", "small-tversky-1974", "small-gelman-1999"],
        },
        {
          id: "iii-protocol", layer: "protocol",
          title: [x("Rank only", "Rendit vetëm", "Nur reihen, was"), x("what can be ranked", "atë që mund të renditet", "sich reihen lässt")],
          lead: x(
            "Before a site is praised or visited for its rate, check how much of the rate is volume.",
            "Para se një vend të lavdërohet ose të vizitohet për normën e tij, kontrollo sa nga norma është vëllim.",
            "Bevor ein Standort für seine Quote gelobt oder besucht wird, prüfen, wie viel davon Menge ist."),
          blocks: [
            { type: "steps", items: [
              { h: x("Show the volume", "Trego vëllimin", "Die Menge zeigen"), p: x("put the number of cases beside every rate: parcels, stays, shifts.", "vendos numrin e rasteve pranë çdo norme: pako, qëndrime, turne.", "neben jede Quote die Fallzahl setzen: Pakete, Aufenthalte, Schichten.") },
              { h: x("Set a minimum", "Vendos një minimum", "Ein Minimum festlegen"), p: x("below an agreed volume, report the rate but do not rank it.", "nën një vëllim të rënë dakord, raporto normën, por mos e rendit.", "unter einer vereinbarten Menge die Quote zeigen, aber nicht reihen.") },
              { h: x("Pool the small ones", "Bashko të vegjlit", "Kleine zusammenfassen"), p: x("combine several months, or compare small sites only with small sites.", "bashko disa muaj, ose krahaso vendet e vogla vetëm me vende të vogla.", "mehrere Monate zusammenfassen oder kleine nur mit kleinen vergleichen.") },
              { h: x("Look for repeats", "Kërko përsëritjet", "Nach Wiederholung suchen"), p: x("a site at the extreme twice in a row deserves a visit more than once.", "një vend në skaj dy herë rresht meriton vizitë më shumë se një herë.", "ein Standort zweimal hintereinander am Rand verdient eher einen Besuch als einmal.") },
            ] },
          ],
          note: x(
            "Editorial protocol based on Kane and Staiger (2002), who propose size classes and averaging several years. The site's Site Compare tool already ranks a rate only with enough data behind it, for example 30 routes or 1,000 units handled.",
            "Protokoll i redaksisë i bazuar te Kane dhe Staiger (2002), që propozojnë klasa madhësie dhe mesataren e disa viteve. Mjeti Site Compare në këtë faqe e rendit një normë vetëm kur ka mjaft të dhëna pas saj, për shembull 30 rrugë ose 1.000 njësi të trajtuara.",
            "Redaktionelles Protokoll auf Grundlage von Kane und Staiger (2002), die Größenklassen und das Mitteln mehrerer Jahre vorschlagen. Das Werkzeug Site Compare auf dieser Seite reiht eine Quote nur mit genügend Daten dahinter, etwa 30 Touren oder 1.000 bearbeitete Einheiten."),
          source: ["small-kane-2002"],
        },
      ],
    },
    {
      id: "ch-iv", type: "chapter", numeral: "IV",
      title: x("Like with like", "E njëjta me të njëjtën", "Gleiches mit Gleichem"),
      pages: [
        {
          id: "iv-scene", layer: "scene", more: "when-the-data-is-not-enough",
          title: [x("The January", "Janari", "Der Januar,"), x("that looked like a collapse", "që dukej si shembje", "der wie ein Einbruch aussah")],
          lead: x(
            "Revenue fell by a third from December to January. The general manager called it a crisis; the calendar called it winter.",
            "Të ardhurat ranë me një të tretën nga dhjetori në janar. Drejtori i përgjithshëm e quajti krizë; kalendari e quajti dimër.",
            "Der Umsatz fiel von Dezember auf Januar um ein Drittel. Die Direktion nannte es eine Krise, der Kalender nannte es Winter."),
          blocks: [
            { type: "flag", text: x("Composite hotel scene, hypothetical, not a documented case", "Skenë e përbërë hoteli, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Hotelszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "An airport hotel closes December with full rooms: Christmas markets, trade fairs, people flying home. In the first week of January the monthly report arrives. Occupancy and revenue are far below December. A new general manager, who joined in the autumn, calls the department heads together, asks for a cost-cutting plan and freezes two open positions. In February a long-serving night auditor quietly pulls out the January figures of the last three years. Each January was just as far below its December. Against the previous January, this one was slightly better.",
              "Një hotel pranë aeroportit e mbyll dhjetorin me dhoma plot: tregjet e Krishtlindjeve, panaire, njerëz që fluturojnë në shtëpi. Në javën e parë të janarit mbërrin raporti mujor. Zënia dhe të ardhurat janë shumë poshtë dhjetorit. Një drejtor i ri i përgjithshëm, që erdhi në vjeshtë, i mbledh drejtuesit e departamenteve, kërkon një plan shkurtimi kostosh dhe ngrin dy vende të lira pune. Në shkurt një auditor nate me shumë vite punë nxjerr në heshtje shifrat e janarit të tri viteve të fundit. Çdo janar kishte qenë po aq poshtë dhjetorit të vet. Kundrejt janarit të kaluar, ky ishte pak më i mirë.",
              "Ein Flughafenhotel schließt den Dezember mit vollen Zimmern: Weihnachtsmärkte, Messen, Menschen, die nach Hause fliegen. In der ersten Januarwoche kommt der Monatsbericht. Auslastung und Umsatz liegen weit unter Dezember. Ein neuer Direktor, seit dem Herbst im Haus, ruft die Abteilungsleitungen zusammen, verlangt einen Sparplan und friert zwei offene Stellen ein. Im Februar zieht ein langjähriger Night Auditor still die Januarzahlen der letzten drei Jahre heraus. Jeder Januar lag ebenso weit unter seinem Dezember. Gegenüber dem Vorjahresjanuar war dieser etwas besser.") },
            { type: "p", text: x(
              "The scene is constructed; the author's night audits give the setting, not the figures. The month was compared with the wrong month.",
              "Skena është e ndërtuar; auditimet e natës të autorit japin mjedisin, jo shifrat. Muaji u krahasua me muajin e gabuar.",
              "Die Szene ist konstruiert; die Night Audits des Autors liefern das Umfeld, nicht die Zahlen. Der Monat wurde mit dem falschen Monat verglichen.") },
            { type: "callout", reading: true, text: x(
              "Month on month, the season speaks first. Year on year, it is quieter.",
              "Muaj me muaj, stina flet e para. Vit me vit, ajo flet më ulët.",
              "Von Monat zu Monat spricht zuerst die Saison. Von Jahr zu Jahr ist sie leiser.") },
          ],
          note: x(
            "Constructed illustration; all figures are invented. The essay named below is about when the data are not enough.",
            "Ilustrim i ndërtuar; të gjitha shifrat janë të shpikura. Eseja e përmendur më poshtë flet për rastet kur të dhënat nuk mjaftojnë.",
            "Konstruierte Illustration; alle Zahlen sind erfunden. Der unten genannte Essay handelt davon, wann Daten nicht genügen."),
        },
        {
          id: "iv-concept", layer: "concept",
          title: [x("Season, calendar", "Stina, kalendari", "Saison, Kalender"), x("and the news", "dhe lajmi", "und die Nachricht")],
          lead: x(
            "Official statisticians separate what repeats every year from what is new. Operations rarely do.",
            "Statisticienët zyrtarë e ndajnë atë që përsëritet çdo vit nga ajo që është e re. Operacionet rrallë e bëjnë.",
            "Amtliche Statistiker trennen, was sich jedes Jahr wiederholt, von dem, was neu ist. Betriebe tun es selten."),
          blocks: [
            { type: "p", text: x(
              "The European Statistical System's guidelines (2024) define seasonal fluctuations as movements that recur with similar intensity in the same season each year, and calendar effects as differences in the number of working or trading days, the dates of holidays and Easter. Removing both leaves what the guidelines call the \"news\". They recommend computing month-on-month changes on seasonally adjusted data and year-on-year changes on calendar-adjusted data, and they list growth rates computed on raw data as a practice to avoid. Some things stay in adjusted data: unusual weather, bridge days and school holidays. Series shorter than three years cannot be adjusted, and series shorter than seven may be unstable. The latest month is always the least certain.",
              "Udhëzimet e Sistemit Statistikor Evropian (2024) i përkufizojnë luhatjet sezonale si lëvizje që përsëriten me forcë të ngjashme në të njëjtën stinë çdo vit, dhe efektet e kalendarit si dallime në numrin e ditëve të punës ose të tregtisë, datat e festave dhe Pashkët. Heqja e të dyjave lë atë që udhëzimet e quajnë \"lajmi\". Ato rekomandojnë që ndryshimet muaj me muaj të llogariten mbi të dhëna të rregulluara sezonalisht dhe ndryshimet vit me vit mbi të dhëna të rregulluara për kalendarin, dhe e rendisin rritjen e llogaritur mbi të dhëna të papërpunuara si praktikë për t'u shmangur. Disa gjëra mbeten në të dhënat e rregulluara: moti i pazakontë, ditët urë dhe pushimet shkollore. Seritë më të shkurtra se tre vjet nuk mund të rregullohen, dhe ato më të shkurtra se shtatë mund të jenë të paqëndrueshme. Muaji i fundit është gjithmonë më i pasigurti.",
              "Die Leitlinien des Europäischen Statistischen Systems (2024) definieren saisonale Schwankungen als Bewegungen, die jedes Jahr zur selben Zeit in ähnlicher Stärke wiederkehren, und Kalendereffekte als Unterschiede in der Zahl der Arbeits- oder Handelstage, der Lage der Feiertage und Ostern. Werden beide entfernt, bleibt, was die Leitlinien die „Nachricht“ nennen. Sie empfehlen, Veränderungen zum Vormonat auf saisonbereinigten und Veränderungen zum Vorjahr auf kalenderbereinigten Daten zu berechnen, und führen Wachstumsraten auf Rohdaten als zu vermeidende Praxis. Manches bleibt in bereinigten Daten: ungewöhnliches Wetter, Brückentage und Schulferien. Reihen unter drei Jahren lassen sich nicht bereinigen, unter sieben können sie instabil sein. Der jüngste Monat ist immer der unsicherste.") },
            { type: "cards", cols: 3, items: [
              { h: x("Month on month", "Muaj me muaj", "Zum Vormonat"), p: x("on seasonally adjusted data.", "mbi të dhëna të rregulluara sezonalisht.", "auf saisonbereinigten Daten.") },
              { h: x("Year on year", "Vit me vit", "Zum Vorjahr"), p: x("on calendar-adjusted data.", "mbi të dhëna të rregulluara për kalendarin.", "auf kalenderbereinigten Daten.") },
              { h: x("Raw month on month", "Muaj me muaj i papërpunuar", "Roh zum Vormonat"), p: x("to be avoided.", "për t'u shmangur.", "zu vermeiden.") },
            ] },
          ],
          note: x(
            "Eurostat, ESS Guidelines on Seasonal Adjustment, 2024 edition, chapters 2, 4.5, 8.3 and 10.2, read in full for the Management Review No. 148.",
            "Eurostat, ESS Guidelines on Seasonal Adjustment, botimi 2024, kapitujt 2, 4.5, 8.3 dhe 10.2, lexuar i plotë për Management Review nr. 148.",
            "Eurostat, ESS Guidelines on Seasonal Adjustment, Ausgabe 2024, Kapitel 2, 4.5, 8.3 und 10.2, für die Management Review Nr. 148 vollständig gelesen."),
          source: ["season-ess-2024"],
        },
        {
          id: "iv-evidence", layer: "concept",
          title: [x("Minus 41 per cent,", "Minus 41 për qind,", "Minus 41 Prozent,"), x("or minus one", "ose minus një", "oder minus eins")],
          lead: x(
            "German construction output from December to January: a collapse in the raw series, almost nothing once the season is removed.",
            "Prodhimi në ndërtim në Gjermani nga dhjetori në janar: shembje te seria e papërpunuar, pothuajse asgjë pasi hiqet stina.",
            "Deutsche Bauproduktion von Dezember auf Januar: ein Einbruch in der Rohreihe, fast nichts nach Saisonbereinigung."),
          blocks: [
            { type: "pairs", from: x("Raw", "I papërpunuar", "Roh"), to: x("Adjusted", "I rregulluar", "Bereinigt"), max: 105, label: x("Production in construction, Germany, index 2021 = 100, 2026, raw and seasonally and calendar adjusted", "Prodhimi në ndërtim, Gjermani, indeks 2021 = 100, 2026, i papërpunuar dhe i rregulluar për sezonin dhe kalendarin", "Produktion im Baugewerbe, Deutschland, Index 2021 = 100, 2026, roh sowie saison- und kalenderbereinigt"), rows: [
              { k: x("January", "Janar", "Januar"), a: 59.8, an: x("59.8", "59,8", "59,8"), b: 90.9, bn: x("90.9", "90,9", "90,9"), alert: true },
              { k: x("March", "Mars", "März"), a: 98.0, an: x("98.0", "98,0", "98,0"), b: 93.0, bn: x("93.0", "93,0", "93,0") },
              { k: x("August", "Gusht", "August"), a: 88.3, an: x("88.3", "88,3", "88,3"), b: 92.3, bn: x("92.3", "92,3", "92,3") },
              { k: x("October", "Tetor", "Oktober"), a: 100.4, an: x("100.4", "100,4", "100,4"), b: 90.9, bn: x("90.9", "90,9", "90,9") },
            ] },
            { type: "p", text: x(
              "From December 2025 to January 2026 the raw index fell from 100.9 to 59.8, minus 40.7 per cent; the adjusted index fell from 92.1 to 90.9, minus 1.3 per cent. Seasonal adjustment has its own errors. In the United States, first-quarter growth in 2015 was first published as 0.2 per cent and revised to 1.8 per cent after a second adjustment (Rudebusch and colleagues, 2015). Wright (2013) showed that job losses concentrated between November 2008 and March 2009 were partly read as winter, which pushed adjusted payrolls up in the first half of the year and down in the second, by slightly more than 100,000 each time; the effect faded in later years.",
              "Nga dhjetori 2025 në janar 2026 indeksi i papërpunuar ra nga 100,9 në 59,8, minus 40,7 për qind; indeksi i rregulluar ra nga 92,1 në 90,9, minus 1,3 për qind. Rregullimi sezonal ka gabimet e veta. Në SHBA, rritja e tremujorit të parë të 2015-ës u botua së pari si 0,2 për qind dhe u rishikua në 1,8 për qind pas një rregullimi të dytë (Rudebusch dhe kolegët, 2015). Wright (2013) tregoi se humbjet e vendeve të punës të përqendruara mes nëntorit 2008 dhe marsit 2009 u lexuan pjesërisht si dimër, gjë që i shtyu numrat e rregulluar të punësimit lart në gjysmën e parë të vitit dhe poshtë në të dytën, me pak më shumë se 100.000 secilën herë; efekti u zbeh në vitet pasuese.",
              "Von Dezember 2025 auf Januar 2026 fiel der Rohindex von 100,9 auf 59,8, minus 40,7 Prozent; der bereinigte Index von 92,1 auf 90,9, minus 1,3 Prozent. Auch die Saisonbereinigung hat Fehler. In den USA wurde das Wachstum im ersten Quartal 2015 zunächst mit 0,2 Prozent veröffentlicht und nach einer zweiten Bereinigung auf 1,8 Prozent revidiert (Rudebusch und Kollegen, 2015). Wright (2013) zeigte, dass die zwischen November 2008 und März 2009 gehäuften Stellenverluste teils als Winter gelesen wurden, was die bereinigten Beschäftigtenzahlen in der ersten Jahreshälfte nach oben und in der zweiten nach unten verschob, jeweils um etwas mehr als 100.000; in späteren Jahren ließ der Effekt nach.") },
          ],
          note: x(
            "Eurostat, sts_copr_m, read through the API on 17 December 2026 for the Management Review No. 148; percentages are the editors' calculations, and recent months are revised. Rudebusch et al. (2015), FRBSF Economic Letter, read in full; Wright (2013), Brookings Papers, abstract, introduction and section I.",
            "Eurostat, sts_copr_m, lexuar përmes API-së më 17 dhjetor 2026 për Management Review nr. 148; përqindjet janë llogari të redaksisë, dhe muajt e fundit rishikohen. Rudebusch et al. (2015), FRBSF Economic Letter, lexuar i plotë; Wright (2013), Brookings Papers, abstrakti, hyrja dhe seksioni I.",
            "Eurostat, sts_copr_m, am 17. Dezember 2026 über die API für die Management Review Nr. 148 gelesen; die Prozentwerte sind redaktionelle Berechnungen, jüngste Monate werden revidiert. Rudebusch et al. (2015), FRBSF Economic Letter, vollständig gelesen; Wright (2013), Brookings Papers, Abstract, Einleitung und Abschnitt I."),
          source: ["season-eurostat-copr-2026", "season-rudebusch-2015", "season-wright-2013"],
        },
        {
          id: "iv-protocol", layer: "protocol",
          title: [x("Choose the", "Zgjidh", "Den richtigen"), x("right comparison", "krahasimin e duhur", "Vergleich wählen")],
          lead: x(
            "A small set of rules for monthly reports in seasonal operations, without a statistics department.",
            "Një grup i vogël rregullash për raportet mujore në operacione sezonale, pa departament statistikash.",
            "Ein kleiner Regelsatz für Monatsberichte in saisonalen Betrieben, ohne Statistikabteilung."),
          blocks: [
            { type: "rows", compact: true, items: [
              { h: x("Same month last year", "I njëjti muaj vitin e kaluar", "Gleicher Monat im Vorjahr"), p: x("the first comparison for any monthly figure.", "krahasimi i parë për çdo shifër mujore.", "der erste Vergleich für jede Monatszahl.") },
              { h: x("Same working days", "Të njëjtat ditë pune", "Gleiche Arbeitstage"), p: x("note holidays, Easter and the number of weekdays in each month.", "shëno festat, Pashkët dhe numrin e ditëve të punës në çdo muaj.", "Feiertage, Ostern und die Zahl der Werktage je Monat vermerken.") },
              { h: x("Three years back", "Tre vjet pas", "Drei Jahre zurück"), p: x("show the same month for three years before calling a change.", "trego të njëjtin muaj për tre vjet para se ta quash ndryshim.", "den Monat über drei Jahre zeigen, bevor man von Veränderung spricht.") },
              { h: x("Name the unusual", "Emërto të pazakontën", "Das Ungewöhnliche benennen"), p: x("weather, events, closures: write them beside the figure.", "moti, ngjarjet, mbylljet: shkruaji pranë shifrës.", "Wetter, Ereignisse, Schließungen neben die Zahl schreiben.") },
              { h: x("Distrust the latest", "Mos i beso shumë të fundit", "Dem Jüngsten misstrauen"), p: x("treat the newest month as provisional.", "trajtoje muajin më të ri si të përkohshëm.", "den neuesten Monat als vorläufig behandeln.") },
            ] },
          ],
          note: x(
            "Editorial protocol based on the ESS guidelines (2024): year-on-year comparison on calendar-adjusted data, calendar effects, effects that remain after adjustment and the end-point problem. Not an official method.",
            "Protokoll i redaksisë i bazuar te udhëzimet ESS (2024): krahasimi vit me vit mbi të dhëna të rregulluara për kalendarin, efektet e kalendarit, efektet që mbeten pas rregullimit dhe problemi i pikës fundore. Nuk është metodë zyrtare.",
            "Redaktionelles Protokoll auf Grundlage der ESS-Leitlinien (2024): Vorjahresvergleich auf kalenderbereinigten Daten, Kalendereffekte, nach der Bereinigung verbleibende Effekte und das Randwertproblem. Keine amtliche Methode."),
          source: ["season-ess-2024"],
        },
      ],
    },
    {
      id: "ch-v", type: "chapter", numeral: "V",
      title: x("The total that flips", "Totali që përmbyset", "Die Summe, die kippt"),
      pages: [
        {
          id: "v-scene", layer: "scene", more: "instinct-and-the-number",
          title: [x("Better in every", "Më mirë në çdo", "Besser in jeder"), x("group, worse overall", "grup, më keq në total", "Gruppe, schlechter insgesamt")],
          lead: x(
            "One front office had fewer complaints for every type of stay. Its total was still the higher one.",
            "Një recepsion kishte më pak ankesa për çdo lloj qëndrimi. Totali i tij ishte prapë më i larti.",
            "Ein Empfang hatte bei jeder Aufenthaltsart weniger Beschwerden. Seine Summe war trotzdem die höhere."),
          blocks: [
            { type: "flag", text: x("Composite hotel scene, hypothetical, not a documented case", "Skenë e përbërë hoteli, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Hotelszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "Two hotels of the same brand are compared on complaints per hundred check-ins. The city hotel has the higher total and is asked to learn from the airport hotel. Its front office manager splits the figures by type of guest: business travellers, families and groups. In each of the three, the city hotel has fewer complaints. The difference in the total comes from the mix: the city hotel receives far more groups, and group check-ins produce more complaints everywhere. The meeting is not sure which figure to believe. Both are arithmetically correct.",
              "Dy hotele të së njëjtës markë krahasohen sipas ankesave për njëqind regjistrime. Hoteli i qytetit ka totalin më të lartë dhe i kërkohet të mësojë nga hoteli i aeroportit. Drejtuesja e recepsionit të tij i ndan shifrat sipas llojit të mysafirit: udhëtarë biznesi, familje dhe grupe. Në secilin nga të tre, hoteli i qytetit ka më pak ankesa. Dallimi te totali vjen nga përzierja: hoteli i qytetit pret shumë më tepër grupe, dhe regjistrimet e grupeve sjellin më shumë ankesa kudo. Mbledhja nuk është e sigurt cilës shifër t'i besojë. Të dyja janë aritmetikisht të sakta.",
              "Zwei Hotels derselben Marke werden nach Beschwerden pro hundert Check-ins verglichen. Das Stadthotel hat die höhere Summe und soll vom Flughafenhotel lernen. Seine Empfangsleiterin teilt die Zahlen nach Gästeart: Geschäftsreisende, Familien und Gruppen. In jeder der drei hat das Stadthotel weniger Beschwerden. Der Unterschied in der Summe kommt aus der Mischung: Das Stadthotel empfängt weit mehr Gruppen, und Gruppen-Check-ins bringen überall mehr Beschwerden. Die Runde weiß nicht, welcher Zahl sie glauben soll. Beide sind rechnerisch richtig.") },
            { type: "p", text: x(
              "The scene is constructed; the author's hotel work gives the setting, not the figures. Volume 6 showed the same reversal with invented numbers. This chapter shows it in real data, and asks which table should decide.",
              "Skena është e ndërtuar; puna e autorit në hotele jep mjedisin, jo shifrat. Vëllimi 6 e tregoi të njëjtën përmbysje me numra të shpikur. Ky kapitull e tregon në të dhëna reale, dhe pyet cila tabelë duhet të vendosë.",
              "Die Szene ist konstruiert; die Hotelarbeit des Autors liefert das Umfeld, nicht die Zahlen. Band 6 zeigte dieselbe Umkehr mit erfundenen Zahlen. Dieses Kapitel zeigt sie in realen Daten und fragt, welche Tabelle entscheiden soll.") },
            { type: "callout", reading: true, text: x(
              "When the mix differs, the total compares the mix as much as the work.",
              "Kur përzierja ndryshon, totali krahason përzierjen po aq sa punën.",
              "Wenn die Mischung sich unterscheidet, vergleicht die Summe die Mischung ebenso wie die Arbeit.") },
          ],
          note: x(
            "Constructed illustration; no figures are given. The essay named below is about instinct and the number.",
            "Ilustrim i ndërtuar; nuk jepen shifra. Eseja e përmendur më poshtë flet për instinktin dhe numrin.",
            "Konstruierte Illustration; es werden keine Zahlen genannt. Der unten genannte Essay handelt von Instinkt und Zahl."),
        },
        {
          id: "v-concept", layer: "concept",
          title: [x("Lower in every age group,", "Më e ulët në çdo grupmoshë,", "In jeder Altersgruppe niedriger,"), x("higher in total", "më e lartë në total", "insgesamt höher")],
          lead: x(
            "Early in 2020, Italy's case fatality rate was lower than China's in every age group and higher overall.",
            "Në fillim të 2020-ës, norma e vdekshmërisë së rasteve në Itali ishte më e ulët se në Kinë në çdo grupmoshë dhe më e lartë në total.",
            "Anfang 2020 war die Fallsterblichkeit in Italien in jeder Altersgruppe niedriger als in China und insgesamt höher."),
          blocks: [
            { type: "p", text: x(
              "Von Kügelgen and colleagues (2021) compared a large Chinese study of February 2020 with early Italian reports of March. In total, 4.4 per cent of confirmed cases had died in Italy (357 of 8,026) against 2.3 per cent in China (1,023 of 44,672). Yet in each age group the Italian rate was lower: 2.5 against 3.6 per cent at 60 to 69, 6.4 against 8.0 at 70 to 79, 13.2 against 14.8 at 80 and over. The explanation was the mix of cases: people aged 80 and over were 18.4 per cent of Italy's cases and 3.2 per cent of China's. The authors add that confirmed cases also depend on testing, so the comparison carries other differences too.",
              "Von Kügelgen dhe kolegët (2021) krahasuan një studim të madh kinez të shkurtit 2020 me raportet e para italiane të marsit. Në total, në Itali kishin vdekur 4,4 për qind e rasteve të konfirmuara (357 nga 8.026) kundrejt 2,3 për qind në Kinë (1.023 nga 44.672). Megjithatë, në çdo grupmoshë norma italiane ishte më e ulët: 2,5 kundrejt 3,6 për qind te 60 deri 69 vjeç, 6,4 kundrejt 8,0 te 70 deri 79, 13,2 kundrejt 14,8 te 80 e lart. Shpjegimi ishte përzierja e rasteve: njerëzit 80 vjeç e lart ishin 18,4 për qind e rasteve në Itali dhe 3,2 për qind në Kinë. Autorët shtojnë se rastet e konfirmuara varen edhe nga testimi, ndaj krahasimi mbart edhe dallime të tjera.",
              "Von Kügelgen und Kollegen (2021) verglichen eine große chinesische Studie vom Februar 2020 mit frühen italienischen Berichten vom März. Insgesamt waren in Italien 4,4 Prozent der bestätigten Fälle gestorben (357 von 8.026), in China 2,3 Prozent (1.023 von 44.672). Doch in jeder Altersgruppe lag die italienische Rate niedriger: 2,5 gegen 3,6 Prozent bei 60 bis 69, 6,4 gegen 8,0 bei 70 bis 79, 13,2 gegen 14,8 bei 80 und älter. Die Erklärung war die Mischung der Fälle: Menschen ab 80 machten 18,4 Prozent der Fälle in Italien und 3,2 Prozent in China aus. Die Autoren fügen hinzu, dass bestätigte Fälle auch vom Testen abhängen, der Vergleich also weitere Unterschiede trägt.") },
            { type: "stats", cols: 3, items: [
              { n: x("4.4% vs 2.3%", "4,4% / 2,3%", "4,4 % / 2,3 %"), t: x("total, Italy and China", "totali, Italia dhe Kina", "gesamt, Italien und China"), by: x("von Kügelgen et al. 2021", "von Kügelgen et al. 2021", "von Kügelgen et al. 2021") },
              { n: x("13.2% vs 14.8%", "13,2% / 14,8%", "13,2 % / 14,8 %"), t: x("aged 80 and over", "80 vjeç e lart", "80 Jahre und älter"), by: x("von Kügelgen et al. 2021", "von Kügelgen et al. 2021", "von Kügelgen et al. 2021") },
              { n: x("18.4% vs 3.2%", "18,4% / 3,2%", "18,4 % / 3,2 %"), t: x("share of cases aged 80 and over", "pjesa e rasteve 80 vjeç e lart", "Anteil der Fälle ab 80"), by: x("von Kügelgen et al. 2021", "von Kügelgen et al. 2021", "von Kügelgen et al. 2021") },
            ] },
          ],
          note: x(
            "Von Kügelgen et al. (2021), IEEE Transactions on Artificial Intelligence 2(1), tables III and IV, read in full for the Management Review No. 132. Data as reported in early 2020; a health example, not an operational one.",
            "Von Kügelgen et al. (2021), IEEE Transactions on Artificial Intelligence 2(1), tabelat III dhe IV, lexuar i plotë për Management Review nr. 132. Të dhëna siç u raportuan në fillim të 2020-ës; shembull shëndetësor, jo operativ.",
            "Von Kügelgen et al. (2021), IEEE Transactions on Artificial Intelligence 2(1), Tabellen III und IV, für die Management Review Nr. 132 vollständig gelesen. Daten wie Anfang 2020 berichtet; ein Gesundheitsbeispiel, kein betriebliches."),
          source: ["simpson-vonkugelgen-2021"],
        },
        {
          id: "v-evidence", layer: "concept",
          title: [x("Which table", "Cila tabelë", "Welche Tabelle"), x("should decide", "duhet të vendosë", "entscheiden soll")],
          lead: x(
            "The arithmetic cannot tell you whether to trust the total or the parts. The question you are asking can.",
            "Aritmetika nuk mund të të tregojë nëse t'i besosh totalit apo pjesëve. Pyetja që po bën mundet.",
            "Die Arithmetik kann nicht sagen, ob der Summe oder den Teilen zu trauen ist. Die gestellte Frage kann es."),
          blocks: [
            { type: "p", text: x(
              "Pearl (2014) separates Simpson's reversal, an arithmetic fact about proportions, from Simpson's paradox, the surprise people feel when they see it. Which table to use depends on how the third factor relates to what is being compared. If the factor exists before the comparison and affects both, such as the age of patients or the type of guest, the split table answers the question of performance. If the factor is itself a result of what is being compared, the total may be the right one. Timing alone does not settle it, Pearl adds; a graphical rule, the back-door criterion, does, and in some models neither table gives the answer. Official statistics handle mix with standardisation: Eurostat (2013) calls age standardisation one of the key methods to control for different age distributions, and fixes a European standard population of 100,000. Changing that standard raised rates by about 79 per cent on average, while the rank order of countries did not change significantly.",
              "Pearl (2014) e ndan përmbysjen e Simpsonit, një fakt aritmetik për përpjesëtimet, nga paradoksi i Simpsonit, befasia që ndiejnë njerëzit kur e shohin. Cila tabelë duhet përdorur varet nga si lidhet faktori i tretë me atë që krahasohet. Nëse faktori ekziston para krahasimit dhe ndikon te të dyja, si mosha e pacientëve ose lloji i mysafirit, tabela e ndarë i përgjigjet pyetjes për performancën. Nëse faktori është vetë pasojë e asaj që krahasohet, totali mund të jetë i duhuri. Vetëm koha nuk e zgjidh çështjen, shton Pearl; e zgjidh një rregull grafik, kriteri back-door, dhe në disa modele asnjëra tabelë nuk jep përgjigjen. Statistikat zyrtare e trajtojnë përzierjen me standardizim: Eurostat (2013) e quan standardizimin sipas moshës një nga metodat kryesore për të kontrolluar shpërndarjet e ndryshme të moshës, dhe cakton një popullsi standarde evropiane prej 100.000. Ndryshimi i këtij standardi i rriti normat mesatarisht me rreth 79 për qind, ndërsa renditja e vendeve nuk ndryshoi ndjeshëm.",
              "Pearl (2014) trennt Simpsons Umkehr, eine arithmetische Tatsache über Anteile, von Simpsons Paradox, der Überraschung, die Menschen dabei empfinden. Welche Tabelle gilt, hängt davon ab, wie der dritte Faktor mit dem Verglichenen zusammenhängt. Besteht der Faktor vor dem Vergleich und wirkt auf beide, etwa das Alter der Patienten oder die Gästeart, beantwortet die geteilte Tabelle die Frage nach der Leistung. Ist der Faktor selbst Folge des Verglichenen, kann die Summe die richtige sein. Der Zeitpunkt allein entscheidet es nicht, fügt Pearl hinzu; eine grafische Regel, das Back-door-Kriterium, entscheidet, und in manchen Modellen gibt keine der beiden Tabellen die Antwort. Die amtliche Statistik behandelt die Mischung mit Standardisierung: Eurostat (2013) nennt die Altersstandardisierung eine der zentralen Methoden für unterschiedliche Altersverteilungen und legt eine europäische Standardbevölkerung von 100.000 fest. Ein neuer Standard hob die Raten im Mittel um etwa 79 Prozent, die Rangfolge der Länder änderte sich aber nicht wesentlich.") },
            { type: "callout", reading: true, text: x(
              "Before reading the total, ask whether the mix differs. Before trusting the parts, ask what made the mix.",
              "Para se të lexosh totalin, pyet nëse përzierja ndryshon. Para se t'u besosh pjesëve, pyet çfarë e krijoi përzierjen.",
              "Vor dem Lesen der Summe fragen, ob die Mischung sich unterscheidet. Vor dem Vertrauen in die Teile fragen, was die Mischung erzeugte.") },
          ],
          note: x(
            "Pearl (2014), The American Statistician 68(1), read as UCLA report R-414; Eurostat (2013), revision of the European standard population, main text and annexes A and F; both read in full for the Management Review No. 132. The examples of guests and patients are editorial; the callout is an editorial reading.",
            "Pearl (2014), The American Statistician 68(1), lexuar si raporti R-414 i UCLA-s; Eurostat (2013), rishikimi i popullsisë standarde evropiane, teksti kryesor dhe shtojcat A dhe F; të dy lexuar të plotë për Management Review nr. 132. Shembujt e mysafirëve dhe pacientëve janë të redaksisë; thirrja është lexim i redaksisë.",
            "Pearl (2014), The American Statistician 68(1), gelesen als UCLA-Bericht R-414; Eurostat (2013), Revision der europäischen Standardbevölkerung, Haupttext und Anhänge A und F; beide für die Management Review Nr. 132 vollständig gelesen. Die Beispiele mit Gästen und Patienten sind redaktionell; der Hinweis ist eine redaktionelle Lesart."),
          source: ["simpson-pearl-2014", "simpson-eurostat-2013"],
        },
        {
          id: "v-protocol", layer: "protocol",
          title: [x("Split, weigh,", "Ndaj, peshoji,", "Teilen, gewichten,"), x("then compare", "pastaj krahaso", "dann vergleichen")],
          lead: x(
            "When two sites or two periods are compared on one rate, check the mix before the verdict.",
            "Kur dy vende ose dy periudha krahasohen sipas një norme, kontrollo përzierjen para vendimit.",
            "Wenn zwei Standorte oder Zeiträume an einer Quote verglichen werden, vor dem Urteil die Mischung prüfen."),
          blocks: [
            { type: "steps", items: [
              { h: x("Name the groups", "Emërto grupet", "Gruppen benennen"), p: x("type of guest, route, product, shift: what drives the rate on its own?", "lloji i mysafirit, rruga, produkti, turni: çfarë e drejton normën vetë?", "Gästeart, Tour, Produkt, Schicht: was treibt die Quote für sich?") },
              { h: x("Show the shares", "Trego pjesët", "Anteile zeigen"), p: x("how much of each site's work falls in each group.", "sa nga puna e çdo vendi bie në çdo grup.", "wie viel der Arbeit jedes Standorts in jede Gruppe fällt.") },
              { h: x("Compare within groups", "Krahaso brenda grupeve", "Innerhalb der Gruppen vergleichen"), p: x("the rate for business guests against business guests, and so on.", "normën për mysafirët e biznesit kundrejt mysafirëve të biznesit, e kështu me radhë.", "die Quote der Geschäftsgäste mit Geschäftsgästen, und so fort.") },
              { h: x("Use one standard mix", "Përdor një përzierje standarde", "Eine Standardmischung nutzen"), p: x("if a single figure is needed, weight both sites with the same mix.", "nëse duhet një shifër e vetme, peshoji të dy vendet me të njëjtën përzierje.", "wenn eine Zahl nötig ist, beide Standorte mit derselben Mischung gewichten.") },
            ] },
          ],
          note: x(
            "Editorial protocol, adapted from age standardisation (Eurostat, 2013) and Pearl (2014). The last step works only when the groups exist before the comparison.",
            "Protokoll i redaksisë, i përshtatur nga standardizimi sipas moshës (Eurostat, 2013) dhe Pearl (2014). Hapi i fundit funksionon vetëm kur grupet ekzistojnë para krahasimit.",
            "Redaktionelles Protokoll, übertragen aus der Altersstandardisierung (Eurostat, 2013) und Pearl (2014). Der letzte Schritt funktioniert nur, wenn die Gruppen vor dem Vergleich bestehen."),
          source: ["simpson-eurostat-2013", "simpson-pearl-2014"],
        },
      ],
    },
    {
      id: "ch-vi", type: "chapter", numeral: "VI",
      title: x("Comparing sites fairly", "Krahasimi i drejtë i vendeve", "Standorte fair vergleichen"),
      pages: [
        {
          id: "vi-scene", layer: "scene", more: "the-report-that-gets-read",
          title: [x("The league table", "Renditja", "Die Rangliste,"), x("nobody trusted", "që nuk e besonte askush", "der niemand traute")],
          lead: x(
            "Every month somebody was last. Every month the reasons were different, and nobody believed the table any more.",
            "Çdo muaj dikush ishte i fundit. Çdo muaj arsyet ishin të ndryshme, dhe askush nuk i besonte më tabelës.",
            "Jeden Monat war jemand Letzter. Jeden Monat waren die Gründe andere, und niemand glaubte der Tabelle mehr."),
          blocks: [
            { type: "flag", text: x("Composite last-mile scene, hypothetical, not a documented case", "Skenë e përbërë e miljes së fundit, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Szene der letzten Meile, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A regional report ranks delivery stations from first to last on five figures, in green, amber and red. Station leads open it to find their place, not to learn anything. Those at the bottom prepare explanations; those at the top keep quiet and hope. Over a year almost every station has been red at least once. When a new regional manager asks which stations actually need help, nobody can answer from the report. The ranking shows an order every month. It never shows whether the gaps between the places are bigger than chance.",
              "Një raport rajonal i rendit stacionet e dorëzimit nga i pari te i fundit sipas pesë shifrave, me jeshile, portokalli dhe të kuqe. Drejtuesit e stacioneve e hapin për të gjetur vendin e tyre, jo për të mësuar diçka. Ata në fund përgatitin shpjegime; ata në krye heshtin dhe shpresojnë. Gjatë një viti pothuajse çdo stacion ka qenë i kuq të paktën një herë. Kur një drejtues i ri rajonal pyet cilat stacione kanë vërtet nevojë për ndihmë, askush nuk mund të përgjigjet nga raporti. Renditja tregon një rend çdo muaj. Nuk tregon kurrë nëse hapësirat mes vendeve janë më të mëdha se rastësia.",
              "Ein Regionalbericht reiht Zustellstationen nach fünf Kennzahlen vom ersten bis zum letzten Platz, in Grün, Gelb und Rot. Die Stationsleitungen öffnen ihn, um ihren Platz zu finden, nicht um etwas zu lernen. Die Letzten bereiten Erklärungen vor, die Ersten schweigen und hoffen. Im Laufe eines Jahres war fast jede Station mindestens einmal rot. Als eine neue Regionalleitung fragt, welche Stationen wirklich Hilfe brauchen, kann niemand es aus dem Bericht beantworten. Das Ranking zeigt jeden Monat eine Reihenfolge. Es zeigt nie, ob die Abstände zwischen den Plätzen größer sind als der Zufall.") },
            { type: "callout", reading: true, text: x(
              "A ranking always has a last place. That alone says nothing about who needs help.",
              "Një renditje ka gjithmonë një vend të fundit. Vetëm kjo nuk thotë asgjë se kush ka nevojë për ndihmë.",
              "Eine Rangliste hat immer einen letzten Platz. Das allein sagt nichts darüber, wer Hilfe braucht.") },
          ],
          note: x(
            "Constructed illustration. The essay named below is about the report that gets read.",
            "Ilustrim i ndërtuar. Eseja e përmendur më poshtë flet për raportin që lexohet.",
            "Konstruierte Illustration. Der unten genannte Essay handelt vom Bericht, der gelesen wird."),
        },
        {
          id: "vi-concept", layer: "concept",
          title: [x("A funnel instead", "Një hinkë në vend", "Ein Trichter statt"), x("of a league table", "të renditjes", "einer Rangliste")],
          lead: x(
            "Plot each site's rate against its size and draw the range chance would allow. Only the sites outside it need a closer look.",
            "Vendos normën e çdo vendi kundrejt madhësisë së tij dhe vizato shtrirjen që do të lejonte rastësia. Vetëm vendet jashtë saj kanë nevojë për një vështrim më të afërt.",
            "Die Quote jedes Standorts gegen seine Größe auftragen und die Spanne zeichnen, die der Zufall erlaubt. Nur Standorte außerhalb brauchen einen genaueren Blick."),
          blocks: [
            { type: "p", text: x(
              "Spiegelhalter (2005) recommends the funnel plot for comparing institutions: each one's rate is plotted against a measure of its precision, usually its volume, and control limits form a funnel around the target, in close analogy to the control charts of industry. Small units sit in the wide mouth of the funnel, where chance alone allows large deviations; large units sit in the narrow neck. He concludes that funnel plots are flexible and simple, and avoid spurious ranking of institutions into league tables. Kane and Staiger (2002) reached similar conclusions for schools: averages of several years gave more than half of the gain in forecasting future performance, and they suggested comparing schools within size classes, setting thresholds closer to the middle, and giving smaller rewards to a larger group.",
              "Spiegelhalter (2005) rekomandon grafikun hinkë për krahasimin e institucioneve: norma e secilit vendoset kundrejt një mase të saktësisë së tij, zakonisht vëllimit, dhe kufijtë e kontrollit formojnë një hinkë rreth objektivit, në analogji të ngushtë me grafikët e kontrollit të industrisë. Njësitë e vogla qëndrojnë në grykën e gjerë të hinkës, ku vetëm rastësia lejon devijime të mëdha; njësitë e mëdha qëndrojnë në qafën e ngushtë. Ai përfundon se grafikët hinkë janë fleksibël dhe të thjeshtë, dhe shmangin renditjen e rreme të institucioneve në tabela renditjeje. Kane dhe Staiger (2002) arritën në përfundime të ngjashme për shkollat: mesataret e disa viteve dhanë më shumë se gjysmën e fitimit në parashikimin e performancës së ardhshme, dhe ata sugjeruan krahasimin e shkollave brenda klasave të madhësisë, vendosjen e pragjeve më afër mesit, dhe shpërblime më të vogla për një grup më të madh.",
              "Spiegelhalter (2005) empfiehlt den Trichterplot für Vergleiche von Einrichtungen: Die Rate jeder Einrichtung wird gegen ein Maß ihrer Genauigkeit aufgetragen, meist die Fallzahl, und Kontrollgrenzen bilden einen Trichter um den Zielwert, in enger Analogie zu den Kontrollkarten der Industrie. Kleine Einheiten liegen in der weiten Öffnung, wo schon der Zufall große Abweichungen erlaubt, große im engen Hals. Er folgert, Trichterplots seien flexibel und einfach und vermieden scheinbare Rangordnungen in Ranglisten. Kane und Staiger (2002) kamen für Schulen zu ähnlichen Schlüssen: Mittelwerte mehrerer Jahre brachten mehr als die Hälfte des Gewinns bei der Vorhersage künftiger Leistung, und sie schlugen vor, Schulen innerhalb von Größenklassen zu vergleichen, Schwellen näher an der Mitte zu setzen und kleinere Belohnungen an eine größere Gruppe zu geben.") },
            { type: "cards", cols: 3, items: [
              { h: x("Inside the funnel", "Brenda hinkës", "Im Trichter"), p: x("no evidence of a difference; leave the ranking aside.", "asnjë provë dallimi; lëre renditjen mënjanë.", "kein Beleg für einen Unterschied; Rangfolge beiseitelassen.") },
              { h: x("Outside, once", "Jashtë, një herë", "Draußen, einmal"), p: x("watch; check the data and the volume.", "vëzhgo; kontrollo të dhënat dhe vëllimin.", "beobachten; Daten und Menge prüfen.") },
              { h: x("Outside, repeatedly", "Jashtë, në mënyrë të përsëritur", "Wiederholt draußen"), p: x("visit, ask, help or learn.", "vizito, pyet, ndihmo ose mëso.", "besuchen, fragen, helfen oder lernen.") },
            ] },
          ],
          note: x(
            "Spiegelhalter (2005), Statistics in Medicine 24(8), read in its abstract; Kane and Staiger (2002), read in full for the Management Review No. 128. The cards are an editorial reading, not Spiegelhalter's rules.",
            "Spiegelhalter (2005), Statistics in Medicine 24(8), lexuar në abstraktin e tij; Kane dhe Staiger (2002), lexuar i plotë për Management Review nr. 128. Kartat janë lexim i redaksisë, jo rregullat e Spiegelhalter-it.",
            "Spiegelhalter (2005), Statistics in Medicine 24(8), im Abstract gelesen; Kane und Staiger (2002), für die Management Review Nr. 128 vollständig gelesen. Die Karten sind eine redaktionelle Lesart, nicht Spiegelhalters Regeln."),
          source: ["noise-spiegelhalter-2005", "small-kane-2002"],
        },
        {
          id: "vi-protocol", layer: "protocol",
          title: [x("Thirty days", "Tridhjetë ditë", "Dreißig Tage"), x("with one number", "me një numër", "mit einer Zahl")],
          lead: x(
            "A month to find out how much one of your key figures moves when nothing changes.",
            "Një muaj për të zbuluar sa lëviz një nga shifrat tuaja kryesore kur nuk ndryshon asgjë.",
            "Ein Monat, um herauszufinden, wie stark eine Ihrer Kernzahlen schwankt, wenn sich nichts ändert."),
          blocks: [
            { type: "rows", compact: true, items: [
              { h: x("Week 1", "Java 1", "Woche 1"), p: x("Pick one figure that is praised or blamed often. Collect two years of it, with the volume behind each value.", "Zgjidh një shifër që lavdërohet ose fajësohet shpesh. Mblidh dy vite të saj, me vëllimin pas çdo vlere.", "Eine oft gelobte oder getadelte Zahl wählen. Zwei Jahre davon sammeln, mit der Menge hinter jedem Wert.") },
              { h: x("Week 2", "Java 2", "Woche 2"), p: x("Mark the usual range, the season and the same period last year; note where the mix changed.", "Shëno shtrirjen e zakonshme, stinën dhe të njëjtën periudhë të vitit të kaluar; shëno ku ndryshoi përzierja.", "Übliche Spanne, Saison und Vorjahreszeitraum markieren; vermerken, wo sich die Mischung änderte.") },
              { h: x("Week 3", "Java 3", "Woche 3"), p: x("List the last five reactions to this figure: praise, blame, visits. Which followed a value inside the usual range?", "Listo pesë reagimet e fundit ndaj kësaj shifre: lavdërime, faje, vizita. Cilat erdhën pas një vlere brenda shtrirjes së zakonshme?", "Die letzten fünf Reaktionen auf diese Zahl auflisten: Lob, Tadel, Besuche. Welche folgten einem Wert innerhalb der üblichen Spanne?") },
              { h: x("Week 4", "Java 4", "Woche 4"), p: x("Agree with the team what will count as a signal next time, and write it on the report.", "Bini dakord me ekipin çfarë do të llogaritet si sinjal herën tjetër, dhe shkruajeni në raport.", "Mit dem Team vereinbaren, was künftig als Signal gilt, und es auf den Bericht schreiben.") },
            ] },
          ],
          note: x(
            "Editorial protocol, built on Morton and Torgerson (2003), the ESS guidelines (2024) and Spiegelhalter (2005). A proposal for local testing; it records no names.",
            "Protokoll i redaksisë, i ndërtuar mbi Morton dhe Torgerson (2003), udhëzimet ESS (2024) dhe Spiegelhalter (2005). Propozim për provë vendore; nuk regjistron emra.",
            "Redaktionelles Protokoll auf Grundlage von Morton und Torgerson (2003), den ESS-Leitlinien (2024) und Spiegelhalter (2005). Ein Vorschlag zur lokalen Erprobung; es erfasst keine Namen."),
          source: ["rtm-morton-torgerson-2003", "season-ess-2024", "noise-spiegelhalter-2005"],
        },
      ],
    },
    {
      id: "tool", tool: "/tools/site-compare/",
      kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: [x("One card.", "Një kartë.", "Eine Karte."), x("One number.", "Një numër.", "Eine Zahl.")],
      lead: x(
        "The Number Check Card: seven questions before a figure is praised, blamed or ranked. It records no names and judges no person.",
        "Karta e kontrollit të numrit: shtatë pyetje para se një shifër të lavdërohet, të fajësohet ose të renditet. Nuk regjistron emra dhe nuk gjykon asnjë person.",
        "Die Karte der Zahlenprüfung: sieben Fragen, bevor eine Zahl gelobt, getadelt oder gereiht wird. Sie erfasst keine Namen und beurteilt keine Person."),
      blocks: [
        { type: "form", items: [
          { h: x("The figure", "Shifra", "Die Zahl"), hint: x("which rate, for which site and period, and what reaction is planned?", "cila normë, për cilin vend dhe periudhë, dhe çfarë reagimi planifikohet?", "welche Quote, für welchen Standort und Zeitraum, und welche Reaktion ist geplant?") },
          { h: x("The volume", "Vëllimi", "Die Menge"), hint: x("how many cases stand behind it: deliveries, check-ins, shifts?", "sa raste qëndrojnë pas saj: dorëzime, regjistrime, turne?", "wie viele Fälle stehen dahinter: Zustellungen, Check-ins, Schichten?") },
          { h: x("The usual range", "Shtrirja e zakonshme", "Die übliche Spanne"), hint: x("where did it lie in the last eight to twelve periods?", "ku qëndroi në tetë deri dymbëdhjetë periudhat e fundit?", "wo lag sie in den letzten acht bis zwölf Perioden?") },
          { h: x("Chosen for being extreme?", "E zgjedhur sepse ishte ekstreme?", "Wegen Extremwert gewählt?"), hint: x("if so, expect part of it to come back without any action.", "nëse po, prit që një pjesë të kthehet pa asnjë veprim.", "wenn ja, ist zu erwarten, dass ein Teil ohne jede Maßnahme zurückgeht.") },
          { h: x("The season", "Stina", "Die Saison"), hint: x("compared with the same period last year, not only with last month?", "krahasuar me të njëjtën periudhë të vitit të kaluar, jo vetëm me muajin e kaluar?", "mit dem Vorjahreszeitraum verglichen, nicht nur mit dem Vormonat?") },
          { h: x("The mix", "Përzierja", "Die Mischung"), hint: x("did the share of guests, routes or products change? Compare within groups.", "a ndryshoi pjesa e mysafirëve, rrugëve ose produkteve? Krahaso brenda grupeve.", "hat sich der Anteil von Gästen, Touren oder Produkten geändert? Innerhalb der Gruppen vergleichen.") },
          { h: x("Decision", "Vendimi", "Entscheidung"), hint: x("signal, watch or no action; and when the figure is looked at again.", "sinjal, vëzhgim ose asnjë veprim; dhe kur shikohet sërish shifra.", "Signal, beobachten oder keine Maßnahme; und wann die Zahl erneut angesehen wird.") },
        ] },
      ],
      note: x(
        "Decision gate: the card does not replace a statistician or a proper analysis where much is at stake. It is an editorial proposal; the Site Compare tool on this site compares sites on the same figures and counts a rate only when there is enough data behind it, such as 30 routes, 1,000 units handled, five shifts or two audits.",
        "Pika e vendimit: karta nuk zëvendëson një statisticien ose një analizë të mirëfilltë kur rrezikohet shumë. Është propozim i redaksisë; mjeti Site Compare në këtë faqe krahason vendet sipas të njëjtave shifra dhe e llogarit një normë vetëm kur ka mjaft të dhëna pas saj, si 30 rrugë, 1.000 njësi të trajtuara, pesë turne ose dy auditime.",
        "Entscheidungspunkt: Die Karte ersetzt keine Statistikerin und keine gründliche Analyse, wo viel auf dem Spiel steht. Sie ist ein redaktioneller Vorschlag; das Werkzeug Site Compare auf dieser Seite vergleicht Standorte an denselben Kennzahlen und wertet eine Quote nur, wenn genug Daten dahinterstehen, etwa 30 Touren, 1.000 bearbeitete Einheiten, fünf Schichten oder zwei Audits."),
      source: ["rtm-morton-torgerson-2003", "noise-spiegelhalter-2005"],
    },
    {
      id: "closing",
      kicker: x("Closing essay", "Eseja e mbylljes", "Schlussessay"),
      title: [x("The number", "Numri", "Die Zahl,"), x("that was only noise", "që ishte vetëm zhurmë", "die nur Rauschen war")],
      lead: x(
        "Every figure carries a signal and some noise. Management begins with knowing which part you are reacting to.",
        "Çdo shifër mbart një sinjal dhe pak zhurmë. Drejtimi fillon me të ditur se cilës pjesë po i reagon.",
        "Jede Zahl trägt ein Signal und etwas Rauschen. Führung beginnt damit, zu wissen, auf welchen Teil man reagiert."),
      blocks: [
        { type: "p", text: x(
          "The first nineteen volumes of this treatise followed the work and the people who do it. The twentieth looks at the numbers that describe the work, and at the reactions they cause. A record week is followed by an ordinary one, and the praise seems to have spoiled it. The worst hotels improve after a visit that changed little. The smallest station is both best and worst. January looks like a collapse that happens every year. A total says one thing and its parts say the opposite. None of this needs bad data or bad intentions; it comes from chance, size, season and mix. A manager who knows this does not react less, but to fewer things, later and with more effect.",
          "Nëntëmbëdhjetë vëllimet e para të këtij traktati ndoqën punën dhe njerëzit që e bëjnë. I njëzeti shikon numrat që e përshkruajnë punën, dhe reagimet që shkaktojnë. Pas një jave rekord vjen një e zakonshme, dhe duket sikur lavdërimi e prishi. Hotelet më të këqija përmirësohen pas një vizite që ndryshoi pak. Stacioni më i vogël është njëkohësisht më i miri dhe më i keqi. Janari duket si një rënie që ndodh çdo vit. Një total thotë një gjë dhe pjesët e tij të kundërtën. Asgjë nga këto nuk kërkon të dhëna të këqija ose qëllime të këqija; vjen nga rastësia, madhësia, stina dhe përzierja. Një drejtues që e di këtë nuk reagon më pak, por ndaj më pak gjërave, më vonë dhe me më shumë efekt.",
          "Die ersten neunzehn Bände dieses Traktats folgten der Arbeit und den Menschen, die sie tun. Der zwanzigste betrachtet die Zahlen, die die Arbeit beschreiben, und die Reaktionen, die sie auslösen. Auf eine Rekordwoche folgt eine gewöhnliche, und das Lob scheint sie verdorben zu haben. Die schlechtesten Hotels verbessern sich nach einem Besuch, der wenig änderte. Die kleinste Station ist zugleich beste und schlechteste. Der Januar sieht aus wie ein Einbruch, der jedes Jahr kommt. Eine Summe sagt das eine, ihre Teile das Gegenteil. Nichts davon braucht schlechte Daten oder schlechte Absichten; es kommt aus Zufall, Größe, Saison und Mischung. Wer das weiß, reagiert nicht weniger, sondern auf weniger Dinge, später und mit mehr Wirkung.") },
        { type: "callout", reading: true, text: x(
          "Before asking why the number moved, ask whether it moved more than usual.",
          "Para se të pyesësh pse lëvizi numri, pyet nëse lëvizi më shumë se zakonisht.",
          "Bevor man fragt, warum sich die Zahl bewegt hat, fragen, ob sie sich mehr als üblich bewegt hat.") },
      ],
      note: x(
        "Editorial essay. No figure, site or decision is attributed to any named employer or person.",
        "Ese e redaksisë. Asnjë shifër, vend ose vendim nuk i atribuohet ndonjë punëdhënësi ose personi me emër.",
        "Redaktioneller Essay. Keine Zahl, kein Standort und keine Entscheidung wird einem benannten Arbeitgeber oder einer Person zugeschrieben."),
    },
    {
      id: "method",
      kicker: x("Method", "Metoda", "Methode"),
      title: [x("Where the evidence", "Nga vjen", "Woher die Belege"), x("comes from", "prova", "kommen")],
      lead: x(
        "An evidence-informed editorial synthesis, not original field research: seventeen sources, from classic studies and official statistics to methods papers and data analyses, each with its limits. Scenes, protocols and the card are editorial.",
        "Një sintezë editoriale e mbështetur në prova, jo kërkim origjinal në terren: shtatëmbëdhjetë burime, nga studimet klasike dhe statistikat zyrtare te punimet metodologjike dhe analizat e të dhënave, secili me kufijtë e vet. Skenat, protokollet dhe karta janë të redaksisë.",
        "Eine evidenzgestützte redaktionelle Synthese, keine eigene Feldforschung: siebzehn Quellen, von klassischen Studien und amtlichen Statistiken bis zu Methodenarbeiten und Datenanalysen, jede mit ihren Grenzen. Szenen, Protokolle und die Karte sind redaktionell."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Classic studies", "Studime klasike", "Klassische Studien"), p: x("Galton (1886); Tversky and Kahneman (1974); Kahneman (2002).", "Galton (1886); Tversky dhe Kahneman (1974); Kahneman (2002).", "Galton (1886); Tversky und Kahneman (1974); Kahneman (2002).") },
          { h: x("Methods", "Metoda", "Methoden"), p: x("Morton and Torgerson (2003); Barnett et al. (2005); Linden (2013); Spiegelhalter (2005); Pearl (2014); Gelman and Price (1999); Wainer (2007).", "Morton dhe Torgerson (2003); Barnett et al. (2005); Linden (2013); Spiegelhalter (2005); Pearl (2014); Gelman dhe Price (1999); Wainer (2007).", "Morton und Torgerson (2003); Barnett et al. (2005); Linden (2013); Spiegelhalter (2005); Pearl (2014); Gelman und Price (1999); Wainer (2007).") },
          { h: x("Data analyses", "Analiza të dhënash", "Datenanalysen"), p: x("Kane and Staiger (2002), schools in North Carolina; von Kügelgen et al. (2021); Rudebusch et al. (2015); Wright (2013).", "Kane dhe Staiger (2002), shkollat në Karolinën e Veriut; von Kügelgen et al. (2021); Rudebusch et al. (2015); Wright (2013).", "Kane und Staiger (2002), Schulen in North Carolina; von Kügelgen et al. (2021); Rudebusch et al. (2015); Wright (2013).") },
          { h: x("Official statistics", "Statistika zyrtare", "Amtliche Statistik"), p: x("ESS guidelines on seasonal adjustment (2024); Eurostat, production in construction (2026); Eurostat, European standard population (2013).", "Udhëzimet ESS për rregullimin sezonal (2024); Eurostat, prodhimi në ndërtim (2026); Eurostat, popullsia standarde evropiane (2013).", "ESS-Leitlinien zur Saisonbereinigung (2024); Eurostat, Produktion im Baugewerbe (2026); Eurostat, Europäische Standardbevölkerung (2013).") },
        ] },
        { type: "p", text: x(
          "The protocols and the Number Check Card are editorial proposals for local testing, not validated instruments or employer procedures. Fifteen sources were read in full for the Management Review Nos. 82, 128, 132 and 148; Barnett et al. (2005) and Spiegelhalter (2005) were read in their abstracts, and the source list says so. The health examples are used to show a statistical pattern, not as medical evidence.",
          "Protokollet dhe Karta e kontrollit të numrit janë propozime të redaksisë për provë vendore, jo instrumente të vërtetuara ose procedura të punëdhënësve. Pesëmbëdhjetë burime u lexuan të plota për Management Review nr. 82, 128, 132 dhe 148; Barnett et al. (2005) dhe Spiegelhalter (2005) u lexuan në abstraktet e tyre, dhe lista e burimeve e thotë. Shembujt shëndetësorë përdoren për të treguar një model statistikor, jo si prova mjekësore.",
          "Die Protokolle und die Karte der Zahlenprüfung sind redaktionelle Vorschläge zur lokalen Erprobung, keine validierten Instrumente oder Verfahren eines Arbeitgebers. Fünfzehn Quellen wurden für die Management Review Nr. 82, 128, 132 und 148 vollständig gelesen; Barnett et al. (2005) und Spiegelhalter (2005) in ihren Abstracts, und die Quellenliste sagt es. Die Gesundheitsbeispiele zeigen ein statistisches Muster, keine medizinischen Belege.") },
      ],
      note: x(
        "Every source is cited on the next page; the two new records were checked against the publishers' metadata and their abstracts.",
        "Çdo burim citohet në faqen tjetër; dy regjistrimet e reja u kontrolluan kundrejt të dhënave të botuesve dhe abstrakteve të tyre.",
        "Jede Quelle wird auf der nächsten Seite genannt; die zwei neuen Einträge wurden mit den Verlagsdaten und ihren Abstracts abgeglichen."),
      source: ["rtm-kahneman-2002", "rtm-galton-1886", "rtm-morton-torgerson-2003", "noise-barnett-2005", "rtm-linden-2013", "small-kane-2002", "small-wainer-2007", "small-tversky-1974", "small-gelman-1999", "season-ess-2024", "season-eurostat-copr-2026", "season-rudebusch-2015", "season-wright-2013", "simpson-vonkugelgen-2021", "simpson-pearl-2014", "simpson-eurostat-2013", "noise-spiegelhalter-2005"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
