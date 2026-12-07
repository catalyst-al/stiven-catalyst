// Management Review, No. 122: Round-number targets: why results bunch just past the line. Block: KPIs.
// Facts and their sources: docs/revista/management-review-nr-122.md. Read in full: Allen, Dechow, Pope & Wu, NBER
// Working Paper 20343 (July 2014; the Management Science 2017 version was not read); Pope & Simonsohn (2011), the
// authors' manuscript in the University of Pennsylvania repository (the printed article in Psychological Science was
// not read, so figures may differ slightly from print); Dee, Dobbie, Jacob & Rockoff, NBER Working Paper 22165 (April
// 2016), Sections I–III, V and VI in full; Section IV (graduation) only through the introduction, and no figure from it
// is used. Goodhart's law and the four-hour target are No. 43, goals No. 7, the KPI trap Volume 6 of the treatise,
// variation No. 25, regression to the mean No. 82: not repeated.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 122,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Round-number", "Objektivat me numra", "Runde Zahlen"), x("targets", "të rrumbullakët", "als Ziel")],
  sub: x(
    "Nine and a half million marathon times that crowd just under four hours, the runners who speed up and the ones who ease off, baseball players at .299, teachers who lifted exams over 65, and how to look at a KPI around its target.",
    "Nëntë milionë e gjysmë kohë maratonash që grumbullohen pak nën katër orë, vrapuesit që shpejtojnë dhe ata që ngadalësojnë, lojtarët e bejsbollit te .299, mësuesit që i ngritën provimet mbi 65, dhe si shihet një KPI rreth objektivit.",
    "Neuneinhalb Millionen Marathonzeiten, die sich knapp unter vier Stunden drängen, Läufer, die zulegen, und solche, die nachlassen, Baseballspieler bei .299, Lehrkräfte, die Prüfungen über 65 hoben, und wie man eine Kennzahl um ihr Ziel betrachtet."),
  seo: x(
    "Why results bunch just past a round target: 9.5 million marathon times, baseball at .300, exams pushed over 65, and how to read a KPI around its target.",
    "Pse rezultatet grumbullohen pak përtej objektivit: 9,5 milionë kohë maratonash, bejsbolli te .300, provime të ngritura mbi 65 dhe si lexohet një KPI.",
    "Warum Ergebnisse knapp hinter runden Zielen liegen: 9,5 Mio. Marathonzeiten, Baseball bei .300, Prüfungen über 65 gehoben, und wie man eine Kennzahl liest."),
  feature: x(
    "Draw a histogram of 9.5 million marathon finishing times and it is not smooth: it jumps in the minute before 3:00, 3:30 and 4:00, where, for most runners, nothing is at stake. A round number works as a goal nobody set, and a target at work is usually the roundest number in sight. Issue 122 shows where the runners come from, why some speed up and some ease off, how baseball players and exam markers do the same at .300 and at 65, and how to check whether a KPI at work is bunching at its target.",
    "Vizato histogramin e 9,5 milionë kohëve të mbërritjes në maratonë dhe ai nuk është i lëmuar: kërcen në minutën para 3:00, 3:30 dhe 4:00, aty ku, për shumicën e vrapuesve, nuk ka asgjë në lojë. Një numër i rrumbullakët punon si objektiv që nuk e vuri askush, dhe objektivi në punë zakonisht është numri më i rrumbullakët që shihet. Numri 122 tregon nga vijnë vrapuesit, pse disa shpejtojnë e disa ngadalësojnë, si bëjnë njësoj lojtarët e bejsbollit dhe vlerësuesit e provimeve te .300 dhe te 65, dhe si kontrollohet nëse një KPI në punë grumbullohet te objektivi.",
    "Zeichnet man 9,5 Millionen Marathon-Zielzeiten als Histogramm, ist es nicht glatt: Es springt in der Minute vor 3:00, 3:30 und 4:00, wo für die meisten Läufer nichts auf dem Spiel steht. Eine runde Zahl wirkt wie ein Ziel, das niemand gesetzt hat, und ein Ziel bei der Arbeit ist meist die rundeste Zahl in Sicht. Ausgabe 122 zeigt, woher die Läufer kommen, warum manche zulegen und manche nachlassen, wie Baseballspieler und Prüfer bei .300 und 65 dasselbe tun, und wie man prüft, ob sich eine Kennzahl am Ziel staut."),
  figure: { n: pc(51.4), by: "Allen, Dechow, Pope & Wu, 2014", t: x(
    "more marathon runners finished in the minute just before 3:00 than in the minute just after, in 9.5 million finishing times from 1970 to 2013.",
    "më shumë vrapues maratone mbërritën në minutën menjëherë para 3:00 se në minutën menjëherë pas, në 9,5 milionë kohë mbërritjeje nga 1970 deri 2013.",
    "mehr Marathonläufer kamen in der Minute direkt vor 3:00 ins Ziel als in der Minute direkt danach, in 9,5 Millionen Zielzeiten von 1970 bis 2013.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Just under four hours", "Pak nën katër orë", "Knapp unter vier Stunden") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Batting .299", "Mesatarja .299", "Bei .299") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Limits from the data", "Kufijtë nga të dhënat", "Grenzen aus den Daten") },
  ],
  sources: ["roundgoal-allen-2014", "roundgoal-pope-2011", "roundgoal-dee-2016"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Most KPIs at work have a line: 98%, 30 minutes, zero. When people see the line, results do not spread evenly around it; they crowd just on the right side of it. This issue looks at that crowd: who is in it, what pulled them there, and what it means for the number on the board.",
        "Shumica e KPI-ve në punë kanë një vijë: 98%, 30 minuta, zero. Kur njerëzit e shohin vijën, rezultatet nuk shpërndahen njësoj rreth saj; grumbullohen pak në anën e duhur. Ky numër e shikon këtë grumbull: kush është brenda, çfarë i tërhoqi aty dhe çfarë do të thotë për numrin në tabelë.",
        "Die meisten Kennzahlen bei der Arbeit haben eine Linie: 98 %, 30 Minuten, null. Sehen Menschen die Linie, verteilen sich Ergebnisse nicht gleichmäßig um sie; sie drängen sich knapp auf die richtige Seite. Diese Ausgabe betrachtet dieses Gedränge: wer darin ist, was sie dorthin zog und was es für die Zahl an der Tafel bedeutet."),
      body: x(
        "Marathon runners bunch just under 3:00, 3:30 and 4:00, and they get there by effort at the end. Baseball players near .300 change how they play the last game, and students just under a round SAT score sit the test again. In New York, teachers lifted exams just over the pass mark, until grading moved out of the school. A way to read a KPI around its target closes the issue.",
        "Vrapuesit e maratonës grumbullohen pak nën 3:00, 3:30 dhe 4:00, dhe arrijnë aty me përpjekje në fund. Lojtarët e bejsbollit afër .300 ndryshojnë si luajnë ndeshjen e fundit, dhe nxënësit pak nën një notë të rrumbullakët në SAT e japin provimin sërish. Në Nju Jork, mësuesit i ngritën provimet pak mbi notën kaluese, derisa vlerësimi doli nga shkolla. Një mënyrë për të lexuar një KPI rreth objektivit e mbyll numrin.",
        "Marathonläufer drängen sich knapp unter 3:00, 3:30 und 4:00, und sie kommen durch Einsatz am Ende dorthin. Baseballspieler nahe .300 spielen das letzte Spiel anders, und Schüler knapp unter einem runden SAT-Wert treten erneut an. In New York hoben Lehrkräfte Prüfungen knapp über die Bestehensgrenze, bis die Korrektur die Schule verließ. Ein Weg, eine Kennzahl um ihr Ziel zu lesen, schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Just under", "Pak nën", "Knapp unter"), x("four hours", "katër orë", "vier Stunden")],
      lead: x(
        "Eric Allen, Patricia Dechow, Devin Pope and George Wu collected 9,524,071 marathon finishing times from 6,831 races between 1970 and 2013, most of them from 2000 or later. No prize waits at 3:59 for an ordinary runner, yet the times are not smooth.",
        "Eric Allen, Patricia Dechow, Devin Pope dhe George Wu mblodhën 9.524.071 kohë mbërritjeje maratone nga 6.831 gara mes 1970-s dhe 2013-s, shumica nga viti 2000 e këtej. Asnjë çmim nuk e pret një vrapues të zakonshëm te 3:59, e megjithatë kohët nuk janë të lëmuara.",
        "Eric Allen, Patricia Dechow, Devin Pope und George Wu sammelten 9.524.071 Marathon-Zielzeiten aus 6.831 Rennen zwischen 1970 und 2013, die meisten ab 2000. Für gewöhnliche Läufer wartet bei 3:59 kein Preis, und doch sind die Zeiten nicht glatt."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("92,970", "92.970", "92.970"), t: x("runners finished between 3:59:00 and 3:59:59; 71,682 in the minute after 4:00", "vrapues mbërritën mes 3:59:00 dhe 3:59:59; 71.682 në minutën pas 4:00", "Läufer kamen zwischen 3:59:00 und 3:59:59 an; 71.682 in der Minute nach 4:00") },
          { n: x("47,363", "47.363", "47.363"), t: x("runners pulled into the minutes just under 4:00, more than at any other mark", "vrapues të tërhequr në minutat pak nën 4:00, më shumë se te çdo shenjë tjetër", "Läufer in die Minuten knapp unter 4:00 gezogen, mehr als an jeder anderen Marke") },
        ] },
        { type: "p", text: x(
          "On average runners ran the last 2.195 kilometres 7.9% slower than their pace up to 40 km. Only about a quarter sped up at the end; among those right on course for a round number, about 35% did. Those on pace for 3:55 or faster slowed more, as if playing safe.",
          "Mesatarisht vrapuesit i bënë 2,195 kilometrat e fundit 7,9% më ngadalë se ritmi i tyre deri në 40 km. Vetëm rreth një e katërta shpejtoi në fund; te ata që ishin pikërisht në rrugë për një numër të rrumbullakët, rreth 35%. Ata me ritëm për 3:55 ose më shpejt ngadalësuan më shumë, sikur të luanin pa rrezik.",
          "Im Schnitt liefen die Läufer die letzten 2,195 Kilometer 7,9 % langsamer als ihr Tempo bis Kilometer 40. Nur etwa ein Viertel legte am Ende zu; bei denen, die genau auf Kurs zu einer runden Zahl lagen, etwa 35 %. Wer auf 3:55 oder schneller lag, ließ stärker nach, als wolle er auf Nummer sicher gehen.") },
        { type: "callout", reading: true, text: x(
          "Nobody set these goals. The clock offered a round number, and people worked for it, and stopped working once it was safe.",
          "Këto objektiva nuk i vuri askush. Ora ofroi një numër të rrumbullakët, njerëzit punuan për të, dhe pushuan së punuari sapo ishte i sigurt.",
          "Niemand hat diese Ziele gesetzt. Die Uhr bot eine runde Zahl, Menschen arbeiteten dafür und hörten auf, sobald sie sicher war.") },
      ],
      note: x(
        "Allen et al. (2014), NBER Working Paper 20343, Sections 3–5 and Table 2; the 47,363 are the paper's estimate of runners moved, not a count. The data are mostly US races. Goals in general are in No. 7.",
        "Allen et al. (2014), NBER Working Paper 20343, seksionet 3–5 dhe tabela 2; 47.363 janë vlerësimi i punimit për vrapuesit e zhvendosur, jo një numërim. Të dhënat janë kryesisht gara amerikane. Objektivat në përgjithësi janë te Nr. 7.",
        "Allen et al. (2014), NBER Working Paper 20343, Abschnitte 3–5 und Tabelle 2; die 47.363 sind eine Schätzung der verschobenen Läufer, keine Zählung. Die Daten stammen meist aus US-Rennen. Ziele allgemein stehen in Nr. 7."),
      source: ["roundgoal-allen-2014"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Where the crowd", "Ku mblidhet", "Wo sich"), x("gathers", "turma", "die Menge sammelt")],
      lead: x(
        "The authors estimated how many runners each half-hour and hour mark should have had if the times were smooth, and set the actual count next to it. The gap is the excess: runners who, without the round number, would have finished a little later.",
        "Autorët vlerësuan sa vrapues duhej të kishte çdo shenjë gjysmëore dhe e plotë nëse kohët do të ishin të lëmuara, dhe vunë pranë numrin e vërtetë. Diferenca është teprica: vrapues që, pa numrin e rrumbullakët, do të kishin mbërritur pak më vonë.",
        "Die Autoren schätzten, wie viele Läufer jede Halbstunden- und Stundenmarke bei glatten Zeiten gehabt hätte, und stellten die tatsächliche Zahl daneben. Die Lücke ist der Überschuss: Läufer, die ohne die runde Zahl etwas später angekommen wären."),
      blocks: [
        { type: "hbars", max: 30, source: ["roundgoal-allen-2014"],
          label: x("Excess finishers just under each mark, % above the smooth estimate, 1970–2013", "Tepricë mbërritjesh pak nën çdo shenjë, % mbi vlerësimin e lëmuar, 1970–2013", "Überschuss an Zieleinläufen knapp unter jeder Marke, % über der glatten Schätzung, 1970–2013"),
          items: [
            { k: x("3:00", "3:00", "3:00"), v: 24.6, n: pc(24.6), alert: true },
            { k: x("3:30", "3:30", "3:30"), v: 11.1, n: pc(11.1) },
            { k: x("4:00", "4:00", "4:00"), v: 13.1, n: pc(13.1) },
            { k: x("4:30", "4:30", "4:30"), v: 4.6, n: pc(4.6) },
            { k: x("5:00", "5:00", "5:00"), v: 5.4, n: pc(5.4) },
          ] },
        { type: "p", text: x(
          "Ten-minute marks pull less: 3:20 only 1.0%. Two easy explanations were checked. The Boston qualifying time does not explain 3:00, which has not been a standard since 1989. Pacers do not explain it either: races with fewer than 200 finishers still bunch.",
          "Shenjat e dhjetë minutave tërheqin më pak: 3:20 vetëm 1,0%. U kontrolluan dy shpjegime të lehta. Koha kualifikuese për Bostonin nuk e shpjegon 3:00, që nuk është normë që nga viti 1989. As vrapuesit ritmues nuk e shpjegojnë: edhe garat me më pak se 200 vrapues grumbullohen.",
          "Zehn-Minuten-Marken ziehen weniger: 3:20 nur 1,0 %. Zwei einfache Erklärungen wurden geprüft. Die Boston-Qualifikationszeit erklärt 3:00 nicht, das seit 1989 keine Norm mehr ist. Auch Tempomacher erklären es nicht: Rennen mit weniger als 200 Teilnehmern zeigen den Stau ebenso.") },
        { type: "callout", reading: true, text: x(
          "The rounder the number, the stronger the pull. At work, the target is usually the roundest number in sight.",
          "Sa më i rrumbullakët numri, aq më e fortë tërheqja. Në punë, objektivi zakonisht është numri më i rrumbullakët që shihet.",
          "Je runder die Zahl, desto stärker der Sog. Bei der Arbeit ist das Ziel meist die rundeste Zahl in Sicht.") },
      ],
      note: x(
        "Allen et al. (2014), Table 2, full sample; the excess is the share of actual finishers above an estimated smooth count in the minutes before each mark. The 3:00 mark: 86,770 finishers against an estimated 69,661.",
        "Allen et al. (2014), tabela 2, mostra e plotë; teprica është pjesa e mbërritjeve të vërteta mbi një numërim të lëmuar të vlerësuar në minutat para çdo shenje. Shenja 3:00: 86.770 mbërritje kundrejt 69.661 të vlerësuara.",
        "Allen et al. (2014), Tabelle 2, volle Stichprobe; der Überschuss ist der Anteil tatsächlicher Zieleinläufe über einer geschätzten glatten Zahl in den Minuten vor jeder Marke. Marke 3:00: 86.770 Einläufe gegenüber geschätzten 69.661."),
      source: ["roundgoal-allen-2014"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Pulled from below,", "E tërhequr nga poshtë,", "Von unten gezogen,"), x("eased from above", "e lëshuar nga lart", "von oben gebremst")],
      lead: x(
        "The authors read the round number as a reference point: falling short of it feels like a loss, beating it like a gain. That pull works on both sides. People below the line push harder; people comfortably above it ease off, because extra minutes buy them little.",
        "Autorët e lexojnë numrin e rrumbullakët si pikë referimi: të mbetesh pas tij duket si humbje, ta kalosh si fitim. Kjo tërheqje punon nga të dy anët. Ata nën vijë shtyjnë më fort; ata që e kanë kaluar rehat ngadalësojnë, sepse minutat shtesë u sjellin pak.",
        "Die Autoren lesen die runde Zahl als Referenzpunkt: sie zu verfehlen fühlt sich wie ein Verlust an, sie zu schlagen wie ein Gewinn. Der Sog wirkt von beiden Seiten. Wer unter der Linie liegt, drückt stärker; wer bequem darüber liegt, lässt nach, weil zusätzliche Minuten wenig bringen."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Just short", "Pak mangët", "Knapp darunter"), p: x("extra effort to cross; most of the bunch comes from here", "përpjekje shtesë për ta kaluar; pjesa më e madhe e grumbullit vjen nga këtu", "zusätzlicher Einsatz, um zu kommen; der Großteil des Staus stammt von hier") },
          { h: x("Safely past", "Përtej, pa rrezik", "Sicher darüber"), p: x("less effort, so as not to risk the line; results drift back towards it", "më pak përpjekje, për të mos e rrezikuar vijën; rezultatet rrëshqasin drejt saj", "weniger Einsatz, um die Linie nicht zu gefährden; Ergebnisse rücken an sie heran") },
          { h: x("Far away", "Larg", "Weit entfernt"), p: x("little pull; the line is out of reach or not in doubt", "pak tërheqje; vija është jashtë mundësisë ose jashtë dyshimit", "wenig Sog; die Linie ist außer Reichweite oder sicher") },
        ] },
        { type: "p", text: x(
          "In the hot 2007 Chicago marathon, 98.7% of runners slowed in the second half against 81.0% in other years, and many must have dropped their plans. The times still jumped at 4:00, 4:30 and 5:00: when the old goal was gone, the next round number took its place.",
          "Në maratonën e nxehtë të Çikagos në 2007, 98,7% e vrapuesve ngadalësuan në gjysmën e dytë, kundrejt 81,0% në vitet e tjera, dhe shumë duhet t'i kenë hequr dorë planeve. Kohët prapë kërcyen te 4:00, 4:30 dhe 5:00: kur objektivi i vjetër iku, numri tjetër i rrumbullakët zuri vendin e tij.",
          "Beim heißen Chicago-Marathon 2007 wurden 98,7 % der Läufer in der zweiten Hälfte langsamer, gegenüber 81,0 % in anderen Jahren, und viele dürften ihre Pläne aufgegeben haben. Die Zeiten sprangen trotzdem bei 4:00, 4:30 und 5:00: Als das alte Ziel weg war, trat die nächste runde Zahl an seine Stelle.") },
      ],
      note: x(
        "Allen et al. (2014), Sections 2 and 6–7; the reading as loss and gain (prospect theory) is the authors' model, the three rows are the editors' summary. When a measure becomes a target is No. 43; the KPI trap is Volume 6 of the treatise.",
        "Allen et al. (2014), seksionet 2 dhe 6–7; leximi si humbje dhe fitim (teoria e perspektivës) është modeli i autorëve, tri rreshtat janë përmbledhje e redaksisë. Kur matja bëhet objektiv është te Nr. 43; kurthi i KPI-ve te vëllimi 6 i traktatit.",
        "Allen et al. (2014), Abschnitte 2 und 6–7; die Deutung als Verlust und Gewinn (Prospect Theory) ist das Modell der Autoren, die drei Zeilen fasst die Redaktion zusammen. Wenn die Kennzahl zum Ziel wird: Nr. 43; die Kennzahlenfalle: Band 6 des Traktats."),
      source: ["roundgoal-allen-2014"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Batting", "Mesatarja", "Bei"), x(".299", ".299", ".299")],
      lead: x(
        "Devin Pope and Uri Simonsohn looked at Major League Baseball from 1975 to 2008: 8,817 player-seasons with at least 200 at-bats. A batting average of .300 is the round line. Players at .298 or .299 before their last at-bat of the season played it differently from players at .300 or .301.",
        "Devin Pope dhe Uri Simonsohn shqyrtuan bejsbollin e ligës së madhe amerikane nga 1975 deri 2008: 8.817 sezone lojtarësh me të paktën 200 goditje. Mesatarja .300 është vija e rrumbullakët. Lojtarët te .298 ose .299 para goditjes së fundit të sezonit e luajtën ndryshe nga ata te .300 ose .301.",
        "Devin Pope und Uri Simonsohn untersuchten die Major League Baseball von 1975 bis 2008: 8.817 Spielersaisons mit mindestens 200 At-Bats. Ein Schlagdurchschnitt von .300 ist die runde Linie. Spieler bei .298 oder .299 vor ihrem letzten At-Bat der Saison spielten ihn anders als Spieler bei .300 oder .301."),
      blocks: [
        { type: "pairs", from: x("At .298–.299", "Te .298–.299", "Bei .298–.299"), to: x("At .300–.301", "Te .300–.301", "Bei .300–.301"), max: 40, source: ["roundgoal-pope-2011"],
          label: x("What players did on their last at-bat of the season, % of players, 1975–2008", "Çfarë bënë lojtarët në goditjen e fundit të sezonit, % e lojtarëve, 1975–2008", "Was Spieler beim letzten At-Bat der Saison taten, % der Spieler, 1975–2008"),
          rows: [
            { k: x("Got a hit", "Goditën topin me sukses", "Erzielten einen Hit"), a: 35.2, an: pc(35.2), b: 22.4, bn: pc(22.4), alert: true },
            { k: x("Took a walk", "Morën kalim pa goditje", "Nahmen einen Walk"), a: 2.5, an: pc(2.5), b: 8.6, bn: pc(8.6) },
            { k: x("Were replaced by a pinch hitter", "U zëvendësuan nga një goditës tjetër", "Wurden durch Pinch Hitter ersetzt"), a: 4.1, an: pc(4.1), b: 19.7, bn: pc(19.7) },
          ] },
        { type: "p", text: x(
          "A walk does not raise the average, and none of 61 players at .299 took one. In the SAT, students whose score ended in 90 were about 20% more likely to sit the test again. In a lab study, people said they would be most driven to improve just below a round number.",
          "Kalimi pa goditje nuk e ngre mesataren, dhe asnjë nga 61 lojtarët te .299 nuk e mori. Në SAT, nxënësit me notë që mbaronte me 90 kishin rreth 20% më shumë gjasa ta jepnin provimin sërish. Në një studim laboratorik, njerëzit thanë se do të ishin më të motivuar të përmirësoheshin pak nën një numër të rrumbullakët.",
          "Ein Walk hebt den Schnitt nicht, und keiner der 61 Spieler bei .299 nahm einen. Beim SAT traten Schüler, deren Ergebnis auf 90 endete, rund 20 % häufiger erneut an. In einer Laborstudie gaben Menschen an, knapp unter einer runden Zahl am stärksten zur Verbesserung motiviert zu sein.") },
      ],
      note: x(
        "Pope & Simonsohn (2011), Psychological Science, read in the authors' manuscript; print figures may differ slightly. SAT: a 25% sample of takers graduating 1994–2001. The lab study asked 172 people about scenarios, not real effort.",
        "Pope & Simonsohn (2011), Psychological Science, lexuar në dorëshkrimin e autorëve; shifrat e botimit mund të ndryshojnë pak. SAT: një mostër 25% e kandidatëve që mbaruan 1994–2001. Studimi laboratorik pyeti 172 veta për skenarë, jo për përpjekje të vërtetë.",
        "Pope & Simonsohn (2011), Psychological Science, gelesen im Manuskript der Autoren; die Druckfassung kann leicht abweichen. SAT: eine 25-%-Stichprobe der Abschlussjahrgänge 1994–2001. Die Laborstudie befragte 172 Personen zu Szenarien, nicht zu echtem Einsatz."),
      source: ["roundgoal-pope-2011"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Who writes", "Kush e shkruan", "Wer die Zahl"), x("the number", "numrin", "schreibt")],
      lead: x(
        "New York's Regents exams had pass marks at 55 and 65, and for years teachers marked the papers of their own school. Thomas Dee and colleagues studied 1,630,259 exams from 2004 to 2010: of those that landed within reach of a mark, an estimated 44.5% had been pushed over it.",
        "Provimet Regents të Nju Jorkut kishin nota kaluese te 55 dhe 65, dhe për vite mësuesit i vlerësonin vetë provimet e shkollës së tyre. Thomas Dee dhe kolegët studiuan 1.630.259 provime nga 2004 deri 2010: nga ato që ranë afër një vije, rreth 44,5% sipas vlerësimit ishin shtyrë mbi të.",
        "New Yorks Regents-Prüfungen hatten Bestehensgrenzen bei 55 und 65, und jahrelang korrigierten Lehrkräfte die Arbeiten ihrer eigenen Schule. Thomas Dee und Kollegen untersuchten 1.630.259 Prüfungen von 2004 bis 2010: Von denen in Reichweite einer Grenze waren geschätzt 44,5 % darüber geschoben."),
      blocks: [
        { type: "hbars", max: 70, source: ["roundgoal-dee-2016"],
          label: x("Exams near the 65 mark pushed over it, % of exams in range, June sittings", "Provime afër shenjës 65 të shtyra mbi të, % e provimeve në zonë, sesionet e qershorit", "Prüfungen nahe der 65, darüber geschoben, % der Prüfungen im Bereich, Junitermine"),
          items: [
            { k: x("2009–10, marked in the school", "2009–10, vlerësuar në shkollë", "2009–10, in der Schule korrigiert"), v: 63.3, n: pc(63.3) },
            { k: x("2011, re-marking just below 65 banned", "2011, rivlerësimi nën 65 i ndaluar", "2011, Nachkorrektur unter 65 verboten"), v: 13.1, n: pc(13.1) },
            { k: x("2012, still marked in the school", "2012, ende vlerësuar në shkollë", "2012, weiter in der Schule korrigiert"), v: 12.8, n: pc(12.8) },
            { k: x("2012, marked centrally (pilot)", "2012, vlerësuar në qendër (pilot)", "2012, zentral korrigiert (Pilot)"), v: 0, n: x("−0.8%", "−0,8%", "−0,8 %"), alert: true },
          ] },
        { type: "p", text: x(
          "The pressure was not mainly from targets: before school accountability, the in-range share was 60.7%, after it 44.6%, and a teacher bonus trial did not raise it. The authors call it a cultural norm. Banning re-marking cut it by about 80%; marking outside the school ended it.",
          "Presioni nuk vinte kryesisht nga objektivat: para llogaridhënies së shkollave, pjesa në zonë ishte 60,7%, pas saj 44,6%, dhe një provë me shpërblime për mësuesit nuk e ngriti. Autorët e quajnë normë kulturore. Ndalimi i rivlerësimit e uli rreth 80%; vlerësimi jashtë shkollës e mbylli.",
          "Der Druck kam nicht vor allem von Zielen: vor der Schulrechenschaft lag der Anteil im Bereich bei 60,7 %, danach bei 44,6 %, und ein Bonusversuch für Lehrkräfte hob ihn nicht. Die Autoren sprechen von einer kulturellen Norm. Das Verbot der Nachkorrektur senkte es um rund 80 %; Korrektur außerhalb der Schule beendete es.") },
      ],
      note: x(
        "Dee, Dobbie, Jacob & Rockoff (2016), NBER Working Paper 22165, Sections II, III and V; non-pilot schools except the last bar, which is the pilot schools in June 2012 (not significant). Pilot schools had 72.9% in 2009–10 and 17.2% in 2011.",
        "Dee, Dobbie, Jacob & Rockoff (2016), NBER Working Paper 22165, seksionet II, III dhe V; shkolla jo-pilot, përveç shiritit të fundit, që janë shkollat pilot në qershor 2012 (jo i rëndësishëm). Shkollat pilot kishin 72,9% në 2009–10 dhe 17,2% në 2011.",
        "Dee, Dobbie, Jacob & Rockoff (2016), NBER Working Paper 22165, Abschnitte II, III und V; Nicht-Pilotschulen außer dem letzten Balken, der die Pilotschulen im Juni 2012 zeigt (nicht signifikant). Pilotschulen hatten 72,9 % 2009–10 und 17,2 % 2011."),
      source: ["roundgoal-dee-2016"],
    },
    {
      id: "tool", tool: "/tools/sigma-control-chart/", more: "kpis-the-team-trusts",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Limits", "Kufijtë", "Grenzen"), x("from the data", "nga të dhënat", "aus den Daten")],
      lead: x(
        "The Sigma & Control Chart tool plots a daily or weekly rate with limits computed from the data itself, or from the first days you choose, and flags points outside the limits, runs of eight on one side and trends of six. It draws no target line, and that helps here.",
        "Mjeti Sigma & Control Chart vizaton një normë ditore ose javore me kufij të llogaritur nga vetë të dhënat, ose nga ditët e para që zgjedh ti, dhe shënon pikat jashtë kufijve, radhët me tetë në një anë dhe tendencat me gjashtë. Nuk vizaton vijë objektivi, dhe kjo ndihmon këtu.",
        "Das Werkzeug Sigma & Control Chart zeigt eine tägliche oder wöchentliche Quote mit Grenzen, die aus den Daten selbst oder aus den ersten gewählten Tagen berechnet werden, und markiert Punkte außerhalb, Läufe von acht auf einer Seite und Trends von sechs. Eine Ziellinie zeichnet es nicht, und das hilft hier."),
      blocks: [
        { type: "form", items: [
          { h: x("Just below, just above", "Pak nën, pak mbi", "Knapp darunter, knapp darüber"), hint: x("count days in the band just under the target and just over it", "numëro ditët në brezin pak nën objektiv dhe pak mbi të", "Tage im Band knapp unter und knapp über dem Ziel zählen") },
          { h: x("A cliff at the line", "Një shkëmb te vija", "Eine Kante an der Linie"), hint: x("many days just over, few just under: ask why", "shumë ditë pak mbi, pak ditë pak nën: pyet pse", "viele Tage knapp darüber, wenige knapp darunter: nachfragen") },
          { h: x("Who writes the number", "Kush e shkruan numrin", "Wer die Zahl schreibt"), hint: x("the person judged by it, or someone else", "personi që gjykohet prej tij, apo dikush tjetër", "die Person, die danach beurteilt wird, oder jemand anderes") },
          { h: x("The last hour", "Ora e fundit", "Die letzte Stunde"), hint: x("what changes near the end of the shift, week or month", "çfarë ndryshon afër fundit të turnit, javës ose muajit", "was sich gegen Ende von Schicht, Woche oder Monat ändert") },
          { h: x("Days well past", "Ditët larg përtej", "Tage weit darüber"), hint: x("does effort fall once the target is safe", "a bie përpjekja sapo objektivi është i sigurt", "lässt der Einsatz nach, sobald das Ziel sicher ist") },
          { h: x("A second count", "Një numërim i dytë", "Eine zweite Zählung"), hint: x("a small sample checked by someone outside the team", "një mostër e vogël e kontrolluar nga dikush jashtë ekipit", "eine kleine Stichprobe, von jemandem außerhalb des Teams geprüft") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Allen et al. (2014) and Dee et al. (2016); it has not been tested. A bunch at the line is a question, not proof of gaming: real effort makes one too. Variation and control charts are in No. 25, regression to the mean in No. 82.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Allen et al. (2014) dhe Dee et al. (2016); nuk është provuar. Një grumbull te vija është pyetje, jo provë manipulimi: edhe përpjekja e vërtetë e krijon. Variacioni dhe kartat e kontrollit janë te Nr. 25, kthimi drejt mesatares te Nr. 82.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Allen et al. (2014) und Dee et al. (2016); sie ist nicht geprüft. Ein Stau an der Linie ist eine Frage, kein Beweis für Manipulation: echter Einsatz erzeugt ihn auch. Streuung und Regelkarten stehen in Nr. 25, Regression zur Mitte in Nr. 82."),
      source: ["roundgoal-allen-2014", "roundgoal-dee-2016"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
