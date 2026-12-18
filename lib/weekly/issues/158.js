// Management Review, No. 158: The ratchet, when beating the target raises the next one: tree planters who slowed down
// when their rate was to be set from their own first days, what the two blocks showed, how a ratchet works and what
// weakens it, salespeople whose answer depended on their supervisor's history, how next year's target was set in 666
// entities, and a card for setting a target. Block: KPI. Facts and their sources: docs/revista/management-review-nr-158.md.
// Read in full: Bellemare & Shearer (IZA Discussion Paper 8214, May 2014, from the University of Bonn library's copy),
// Brahm & Poblete (Management Science, 2018, the accepted manuscript from the University of Cambridge repository) and
// Indjejikian, Matějka, Merchant & Van der Stede (working paper of 12 January 2012, published in The Accounting Review,
// 2014; the journal pages were not read). Weitzman (1980), Bouwens & Kroos (2011) and Charness, Kuhn & Villeval (2011)
// had no copy that opened in full; they are not cited. The ratchet first appears in passing in No. 43 (Goodhart),
// round-number targets are No. 122, pay by results No. 113.
import { x } from "../common.js";

const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 158,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The ratchet:", "Rrota me dhëmbë:", "Der Ratscheneffekt:"), x("when beating the target raises the next one", "kur tejkalimi i objektivit ngre të ardhshmin", "wenn das übertroffene Ziel das nächste hebt")],
  sub: x(
    "Tree planters who slowed down when their rate was to be set from their own first days, what two blocks of land showed, how a ratchet works, salespeople who read their supervisor, how next year's target was set, and a card for setting one.",
    "Mbjellës pemësh që u ngadalësuan kur tarifa do të caktohej nga ditët e tyre të para, çfarë treguan dy parcela toke, si punon rrota me dhëmbë, shitës që lexonin mbikëqyrësin, si u caktua objektivi i vitit tjetër, dhe një kartë për ta caktuar.",
    "Baumpflanzer, die langsamer wurden, als ihr Satz aus den eigenen ersten Tagen folgen sollte, was zwei Flächen zeigten, wie der Ratscheneffekt wirkt, Verkäufer, die ihren Vorgesetzten lasen, wie das Ziel des nächsten Jahres entstand, und eine Karte."),
  seo: x(
    "The ratchet effect in targets: when beating this year's number raises next year's, what field experiments show, how firms set targets, and a card.",
    "Rrota me dhëmbë te objektivat: kur tejkalimi i shifrës së sivjetme ngre atë të vitit tjetër, çfarë tregojnë eksperimentet dhe një kartë.",
    "Der Ratscheneffekt bei Zielen: wenn das übertroffene Ziel das nächste hebt, was Feldexperimente zeigen, wie Firmen Ziele setzen, und eine Karte."),
  feature: x(
    "If this year's result becomes next year's target, doing well today costs something tomorrow. When tree planters were told their rate would be raised only if their first days came in below normal, they planted up to 39.6% less a day. Issue 158 shows what the planters did, how a ratchet works and what weakens it, how salespeople answered goals that depended on their supervisor's habits, how 666 entities set next year's earnings target, and ends with a card.",
    "Nëse rezultati i sivjetëm bëhet objektivi i vitit tjetër, të bësh mirë sot kushton diçka nesër. Kur mbjellësve të pemëve iu tha se tarifa do t'u rritej vetëm nëse ditët e para dilnin nën normalen, ata mbollën deri në 39,6% më pak në ditë. Numri 158 tregon çfarë bënë mbjellësit, si punon rrota me dhëmbë dhe çfarë e dobëson, si iu përgjigjën shitësit objektivave që varreshin nga zakonet e mbikëqyrësit, si caktuan 666 njësi objektivin e fitimit për vitin tjetër, dhe mbyllet me një kartë.",
    "Wird das Ergebnis dieses Jahres zum Ziel des nächsten, kostet gute Arbeit heute morgen etwas. Als Baumpflanzern gesagt wurde, ihr Satz steige nur, wenn ihre ersten Tage unter dem Üblichen lägen, pflanzten sie bis zu 39,6 % weniger am Tag. Ausgabe 158 zeigt, was die Pflanzer taten, wie der Ratscheneffekt wirkt und was ihn schwächt, wie Verkäufer auf Ziele reagierten, die von ihrem Vorgesetzten abhingen, wie 666 Einheiten ihr Gewinnziel setzten, und endet mit einer Karte."),
  figure: { n: pcd("39.6"), by: "Bellemare & Shearer, 2014", t: x(
    "fewer trees a day were planted on a long block once planters were told their rate would be raised only if their first days came in low.",
    "më pak pemë në ditë u mbollën në një parcelë të gjatë, pasi mbjellësve iu tha se tarifa do të rritej vetëm nëse ditët e para dilnin të ulëta.",
    "weniger Bäume am Tag wurden auf einer langen Fläche gepflanzt, nachdem es hieß, der Satz steige nur bei schwachen ersten Tagen.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The rate not yet set", "Tarifa ende pa caktuar", "Der Satz, der noch offen war") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Reading the supervisor", "Leximi i mbikëqyrësit", "Den Vorgesetzten lesen") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Before next year's target", "Para objektivit të vitit tjetër", "Vor dem Ziel des nächsten Jahres") },
  ],
  sources: ["ratchet-bellemare-2014", "ratchet-brahm-2018", "ratchet-indjejikian-2014"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Many targets start from last year's result. That seems fair: the number is known and was reached once. But if a good year raises the bar for the next, people learn to be careful how good this year looks. This issue asks how much that costs, and how to set a target that does not punish the result.",
        "Shumë objektiva nisen nga rezultati i vitit të kaluar. Duket e drejtë: shifra dihet dhe u arrit një herë. Por nëse një vit i mirë e ngre shiritin për vitin tjetër, njerëzit mësojnë të kenë kujdes sa mirë duket ky vit. Ky numër pyet sa kushton kjo, dhe si caktohet një objektiv që nuk e ndëshkon rezultatin.",
        "Viele Ziele beginnen beim Ergebnis des Vorjahres. Das wirkt fair: Die Zahl ist bekannt und wurde schon einmal erreicht. Doch wenn ein gutes Jahr die Latte fürs nächste hebt, lernen Menschen, darauf zu achten, wie gut dieses Jahr aussieht. Diese Ausgabe fragt, was das kostet und wie man ein Ziel setzt, das das Ergebnis nicht bestraft."),
      body: x(
        "The story is a crew of tree planters whose rate was left open. The numbers set their output on two blocks against the same crews' output days before. The model sets out how a ratchet works and what weakens it. The research follows salespeople whose goals moved with their supervisor's habits. The measure shows how 666 entities set next year's earnings target. A card for setting a target closes the issue.",
        "Historia është një grup mbjellësish pemësh, tarifa e të cilëve u la e hapur. Shifrat vënë prodhimin e tyre në dy parcela kundrejt prodhimit të të njëjtëve pak ditë më parë. Modeli shpjegon si punon rrota me dhëmbë dhe çfarë e dobëson. Kërkimi ndjek shitës, objektivat e të cilëve lëviznin sipas zakoneve të mbikëqyrësit. Matja tregon si caktuan 666 njësi objektivin e fitimit për vitin tjetër. Një kartë e mbyll numrin.",
        "Die Geschichte ist eine Gruppe Baumpflanzer, deren Satz offen blieb. Die Zahlen stellen ihre Leistung auf zwei Flächen neben die derselben Gruppen wenige Tage zuvor. Das Modell zeigt, wie der Ratscheneffekt wirkt und was ihn schwächt. Die Forschung folgt Verkäufern, deren Ziele sich mit den Gewohnheiten ihres Vorgesetzten bewegten. Die Messung zeigt, wie 666 Einheiten ihr Gewinnziel setzten. Eine Karte schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The rate", "Tarifa ende", "Der Satz, der"), x("not yet set", "pa caktuar", "noch offen war")],
      lead: x(
        "Tree planters are paid by the tree, at a rate set from how hard the ground is. Usually the manager checks the block first and fixes the rate for the whole job. In June 2010 a firm's manager told two crews he had not yet checked two new blocks.",
        "Mbjellësit e pemëve paguhen për pemë, me një tarifë që caktohet sipas vështirësisë së tokës. Zakonisht menaxheri e kontrollon parcelën më parë dhe e fikson tarifën për gjithë punën. Në qershor 2010, menaxheri i një firme u tha dy grupeve se nuk i kishte kontrolluar ende dy parcela të reja.",
        "Baumpflanzer werden je Baum bezahlt, zu einem Satz, der sich nach dem Boden richtet. Meist prüft der Leiter die Fläche zuerst und legt den Satz für den ganzen Auftrag fest. Im Juni 2010 sagte der Leiter einer Firma zwei Gruppen, er habe zwei neue Flächen noch nicht geprüft."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pcd("19"), t: x("fewer trees a day across both blocks, with weather and each planter taken into account", "më pak pemë në ditë në të dyja parcelat, duke marrë parasysh motin dhe secilin mbjellës", "weniger Bäume am Tag auf beiden Flächen, Wetter und jeder Pflanzer berücksichtigt") },
          { n: pcd("39.6"), t: x("fewer on the block where a higher rate would have paid for longer", "më pak në parcelën ku një tarifë më e lartë do të paguante më gjatë", "weniger auf der Fläche, auf der ein höherer Satz länger gezahlt hätte") },
        ] },
        { type: "p", text: x(
          "They would start at the usual 16 cents a tree. After two or three days he would compare their output with a matched block planted before at a fixed rate, and raise the rate for the whole block if they were slower. In fact the ground was the same. The planters did not know it was an experiment.",
          "Do të nisnin me 16 centët e zakonshëm për pemë. Pas dy ose tre ditësh ai do ta krahasonte prodhimin me një parcelë të ngjashme të mbjellë më parë me tarifë fikse, dhe do ta rriste tarifën për gjithë parcelën nëse ishin më të ngadaltë. Në fakt toka ishte e njëjtë. Mbjellësit nuk e dinin se ishte eksperiment.",
          "Sie würden mit den üblichen 16 Cent je Baum beginnen. Nach zwei oder drei Tagen würde er ihre Leistung mit einer gleichwertigen, zuvor zu festem Satz bepflanzten Fläche vergleichen und den Satz für die ganze Fläche erhöhen, wenn sie langsamer wären. Der Boden war in Wahrheit gleich. Die Pflanzer wussten nicht, dass es ein Experiment war.") },
        { type: "callout", reading: true, text: x(
          "Nobody was told to slow down. The rule alone made a slow start worth more than a fast one.",
          "Askujt nuk iu tha të ngadalësohej. Vetëm rregulli e bëri një fillim të ngadaltë të vlente më shumë se një i shpejtë.",
          "Niemand wurde gebeten, langsamer zu werden. Die Regel allein machte einen langsamen Start mehr wert als einen schnellen.") },
      ],
      note: x(
        "Bellemare & Shearer, IZA Discussion Paper 8214 (2014). The 19% and 39.6% are from regressions with planter fixed effects, temperature and rainfall; the short block alone showed 15.25%. The ratchet was named in passing among the ways a measure bends in No. 43.",
        "Bellemare & Shearer, IZA Discussion Paper 8214 (2014). 19% dhe 39,6% vijnë nga regresione me efekte fikse për mbjellësin, temperaturën dhe reshjet; parcela e shkurtër vetëm tregoi 15,25%. Rrota me dhëmbë u përmend kalimthi mes mënyrave si shtrembërohet një matje te Nr. 43.",
        "Bellemare & Shearer, IZA Discussion Paper 8214 (2014). Die 19 % und 39,6 % stammen aus Regressionen mit festen Effekten je Pflanzer, Temperatur und Niederschlag; die kurze Fläche allein zeigte 15,25 %. Der Ratscheneffekt kam in Nr. 43 kurz unter den Arten vor, wie sich eine Kennzahl verbiegt."),
      source: ["ratchet-bellemare-2014"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Two blocks,", "Dy parcela,", "Zwei Flächen,"), x("two horizons", "dy horizonte", "zwei Horizonte")],
      lead: x(
        "The blocks differed in one thing that mattered: how long the planters expected to stay. Fifteen planters were told five days on the short block, eight were told ten days on the long one. A higher rate was worth more where they would plant longer.",
        "Parcelat ndryshonin në një gjë që kishte rëndësi: sa gjatë prisnin të qëndronin mbjellësit. Pesëmbëdhjetë mbjellësve iu tha pesë ditë në parcelën e shkurtër, tetë të tjerëve dhjetë ditë në të gjatën. Një tarifë më e lartë vlente më shumë aty ku do të mbillnin më gjatë.",
        "Die Flächen unterschieden sich in einem, das zählte: wie lange die Pflanzer zu bleiben erwarteten. Fünfzehn hieß es fünf Tage auf der kurzen Fläche, acht hieß es zehn Tage auf der langen. Ein höherer Satz war dort mehr wert, wo sie länger pflanzen würden."),
      blocks: [
        { type: "pairs", from: x("Rate fixed", "Tarifë fikse", "Satz fest"), to: x("Rate open", "Tarifë e hapur", "Satz offen"), max: 2000, source: ["ratchet-bellemare-2014"],
          label: x("Average trees planted per planter a day, matched block at a fixed rate and the block with the rate open", "Mesatarja e pemëve të mbjella nga një mbjellës në ditë, parcela e ngjashme me tarifë fikse dhe parcela me tarifë të hapur", "Durchschnittlich gepflanzte Bäume je Pflanzer und Tag, Vergleichsfläche zu festem Satz und Fläche mit offenem Satz"),
          rows: [
            { k: x("Short block, 15 planters", "Parcela e shkurtër, 15 mbjellës", "Kurze Fläche, 15 Pflanzer"), a: 1667, an: x("1,667", "1.667", "1.667"), b: 1566, bn: x("1,566", "1.566", "1.566") },
            { k: x("Long block, 8 planters", "Parcela e gjatë, 8 mbjellës", "Lange Fläche, 8 Pflanzer"), a: 1821, an: x("1,821", "1.821", "1.821"), b: 1246, bn: x("1,246", "1.246", "1.246"), alert: true },
          ] },
        { type: "p", text: x(
          "On the short block the raw drop was small and not significant; on the long block it was large from the first day. The rate was then raised to 20 cents for the whole block. Output rose again, but on the long block it stayed below the fixed-rate days, though the rate was now higher.",
          "Në parcelën e shkurtër rënia e papërpunuar ishte e vogël dhe jo e rëndësishme statistikisht; në të gjatën ishte e madhe që nga dita e parë. Pastaj tarifa u ngrit në 20 cent për gjithë parcelën. Prodhimi u rrit sërish, por në parcelën e gjatë mbeti nën ditët me tarifë fikse, ndonëse tarifa tani ishte më e lartë.",
          "Auf der kurzen Fläche war der rohe Rückgang klein und nicht signifikant; auf der langen war er vom ersten Tag an groß. Danach wurde der Satz für die ganze Fläche auf 20 Cent angehoben. Die Leistung stieg wieder, blieb auf der langen Fläche aber unter den Tagen mit festem Satz, obwohl der Satz nun höher war.") },
        { type: "callout", reading: true, text: x(
          "The longer a result would be used against them, the more the planters held back. Horizon, not ground, made the difference.",
          "Sa më gjatë do të përdorej rezultati kundër tyre, aq më shumë u përmbajtën mbjellësit. Ndryshimin e bëri horizonti, jo toka.",
          "Je länger ein Ergebnis gegen sie verwendet würde, desto mehr hielten die Pflanzer zurück. Den Unterschied machte der Horizont, nicht der Boden.") },
      ],
      note: x(
        "Bellemare & Shearer (2014), table 1: daily averages over 2 days on each short-block period, 5 fixed-rate and 3 open-rate days on the long block. Long block after the raise: 1,650 a day; short block: 1,910. The paper gives the short block as 5 and 6 days in two places.",
        "Bellemare & Shearer (2014), tabela 1: mesatare ditore gjatë 2 ditëve në çdo periudhë të parcelës së shkurtër, 5 ditë me tarifë fikse dhe 3 me tarifë të hapur në të gjatën. Parcela e gjatë pas rritjes: 1.650 në ditë; e shkurtra: 1.910. Studimi e jep parcelën e shkurtër me 5 dhe 6 ditë në dy vende.",
        "Bellemare & Shearer (2014), Tabelle 1: Tagesmittel über je 2 Tage auf der kurzen Fläche, 5 Tage fester und 3 Tage offener Satz auf der langen. Lange Fläche nach der Erhöhung: 1.650 am Tag; kurze: 1.910. Die Studie nennt für die kurze Fläche an zwei Stellen 5 und 6 Tage."),
      source: ["ratchet-bellemare-2014"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("How the", "Si punon", "Wie die"), x("ratchet works", "rrota me dhëmbë", "Ratsche greift")],
      lead: x(
        "A ratchet turns one way: a good result raises the next target, a weak one lowers it less or not at all. Anyone who expects that has a reason to hold back today. The studies point to what makes the reason stronger and what weakens it.",
        "Rrota me dhëmbë rrotullohet në një drejtim: një rezultat i mirë e ngre objektivin e ardhshëm, një i dobët e ul më pak ose aspak. Kush e pret këtë, ka arsye të përmbahet sot. Studimet tregojnë çfarë e forcon këtë arsye dhe çfarë e dobëson.",
        "Eine Ratsche dreht nur in eine Richtung: Ein gutes Ergebnis hebt das nächste Ziel, ein schwaches senkt es weniger oder gar nicht. Wer das erwartet, hat Grund, heute zurückzuhalten. Die Studien zeigen, was diesen Grund stärkt und was ihn schwächt."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("The rule", "Rregulli", "Die Regel"), p: x("next target built from this result: the more of it carried over, the stronger the pull", "objektivi i ardhshëm ndërtohet nga ky rezultat: sa më shumë bartet, aq më fort tërheq", "das nächste Ziel aus diesem Ergebnis: je mehr übernommen wird, desto stärker der Zug") },
          { h: x("The horizon", "Horizonti", "Der Horizont"), p: x("the longer the new target lasts, the more holding back is worth", "sa më gjatë zgjat objektivi i ri, aq më shumë vlen përmbajtja", "je länger das neue Ziel gilt, desto mehr lohnt das Zurückhalten") },
          { h: x("Learning it", "Mësimi", "Das Lernen"), p: x("newcomers play it straight; with time, people read the rule", "të rinjtë luajnë drejt; me kohën, njerëzit e lexojnë rregullin", "Neue spielen geradeaus; mit der Zeit lesen Menschen die Regel") },
          { h: x("Commitment", "Angazhimi", "Die Zusage"), p: x("a rate or target fixed in advance and kept removes the reason", "një tarifë ose objektiv i fiksuar më parë dhe i mbajtur e heq arsyen", "ein vorher festgelegter und gehaltener Satz nimmt den Grund") },
          { h: x("Rotation", "Rotacioni", "Die Rotation"), p: x("moving people on cuts the link between today's result and their own next target", "lëvizja e njerëzve e këput lidhjen mes rezultatit të sotëm dhe objektivit të tyre të ardhshëm", "Wechsel trennt das heutige Ergebnis vom eigenen nächsten Ziel") },
        ] },
      ],
      note: x(
        "Rows grouped by the editors from Bellemare & Shearer (2014), who test commitment and rotation, and Brahm & Poblete (2018), who measure how much of each result supervisors carried over and find newcomers ignore it. Targets set at round numbers are No. 122, pay by results No. 113.",
        "Rreshtat të grupuara nga redaksia nga Bellemare & Shearer (2014), që provojnë angazhimin dhe rotacionin, dhe Brahm & Poblete (2018), që masin sa nga çdo rezultat bartën mbikëqyrësit dhe gjejnë se të rinjtë nuk e marrin parasysh. Objektivat me numra të rrumbullakët janë te Nr. 122, paga sipas rezultatit te Nr. 113.",
        "Zeilen von der Redaktion gruppiert nach Bellemare & Shearer (2014), die Zusage und Rotation prüfen, und Brahm & Poblete (2018), die messen, wie viel jedes Ergebnisses Vorgesetzte übernahmen, und finden, dass Neue es übergehen. Runde Zahlen als Ziel stehen in Nr. 122, Leistungslohn in Nr. 113."),
      source: ["ratchet-bellemare-2014", "ratchet-brahm-2018"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Reading the", "Leximi i", "Den Vorgesetzten"), x("supervisor", "mbikëqyrësit", "lesen")],
      lead: x(
        "At a large Chilean beverage company, 53 salespeople in four regions were paid mostly on monthly sales against goals for each product. In August 2013 the researchers moved the goals for wine and spirits up or down by 15% at random, and reversed them in September. Nobody was told.",
        "Në një kompani të madhe pijesh në Kili, 53 shitës në katër rajone paguheshin kryesisht sipas shitjeve mujore kundrejt objektivave për çdo produkt. Në gusht 2013 studiuesit i lëvizën rastësisht objektivat e verës dhe pijeve alkoolike lart ose poshtë me 15%, dhe i kthyen së prapthi në shtator. Askujt nuk iu tha.",
        "Bei einem großen chilenischen Getränkehersteller wurden 53 Verkäufer in vier Regionen überwiegend nach Monatsumsatz gegen Ziele je Produkt bezahlt. Im August 2013 verschoben die Forscher die Ziele für Wein und Spirituosen zufällig um 15 % nach oben oder unten und kehrten es im September um. Niemand wurde informiert."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("−10.4%", "−10,4%", "−10,4 %"), t: x("sales ratio after a 10% higher goal ratio, under a supervisor who never carried results over", "raporti i shitjeve pas një raporti objektivash 10% më të lartë, nën një mbikëqyrës që nuk bartte kurrë rezultatet", "Umsatzverhältnis nach 10 % höherem Zielverhältnis, bei einem Vorgesetzten, der nie Ergebnisse übertrug") },
          { n: x("+7.3%", "+7,3%", "+7,3 %"), t: x("under one who carried all of a beat into the next goal", "nën një që e bartte gjithë tejkalimin në objektivin e ardhshëm", "bei einem, der jedes Übertreffen ganz ins nächste Ziel übertrug") },
        ] },
        { type: "p", text: x(
          "Over 25 months, supervisors had carried between 13% and 100% of a salesperson's beat or miss into the next goal, 60% on average. On average the moved goals changed nothing: the pull of the goal and the fear of the ratchet cancelled out. Salespeople in their first year acted as if there were no ratchet.",
          "Gjatë 25 muajve, mbikëqyrësit kishin bartur nga 13% deri në 100% të tejkalimit ose mungesës së një shitësi në objektivin e ardhshëm, mesatarisht 60%. Mesatarisht, objektivat e lëvizur nuk ndryshuan asgjë: tërheqja e objektivit dhe frika nga rrota me dhëmbë e anuluan njëra-tjetrën. Shitësit në vitin e parë vepruan sikur të mos kishte rrotë.",
          "Über 25 Monate hatten Vorgesetzte zwischen 13 % und 100 % des Über- oder Unterschreitens ins nächste Ziel übertragen, im Schnitt 60 %. Im Mittel änderten die verschobenen Ziele nichts: Der Zug des Ziels und die Furcht vor der Ratsche hoben sich auf. Verkäufer im ersten Jahr handelten, als gäbe es keine Ratsche.") },
        { type: "callout", reading: true, text: x(
          "The same goal sent sales opposite ways depending on who would set the next one. People answer the history of whoever sets the target.",
          "I njëjti objektiv i çoi shitjet në drejtime të kundërta, sipas asaj se kush do të caktonte të ardhshmin. Njerëzit i përgjigjen historisë së atij që cakton objektivat.",
          "Dasselbe Ziel lenkte den Umsatz in entgegengesetzte Richtungen, je nachdem, wer das nächste setzen würde. Menschen antworten auf die Geschichte dessen, der Ziele setzt.") },
      ],
      note: x(
        "Brahm & Poblete, Management Science (2018), accepted manuscript. Nine supervisors in the experiment months; on average 55% of monthly pay hung on goals. With corrected errors for few supervisors the key result holds one-sided (p = 0.07), not two-sided (p = 0.14). One firm, two products.",
        "Brahm & Poblete, Management Science (2018), dorëshkrimi i pranuar. Nëntë mbikëqyrës në muajt e eksperimentit; mesatarisht 55% e pagës mujore varej nga objektivat. Me gabime të korrigjuara për pak mbikëqyrës, rezultati kryesor qëndron në provën njëanëshe (p = 0,07), jo në atë dyanëshe (p = 0,14). Një firmë, dy produkte.",
        "Brahm & Poblete, Management Science (2018), angenommenes Manuskript. Neun Vorgesetzte in den Experimentmonaten; im Schnitt hingen 55 % des Monatslohns an Zielen. Mit korrigierten Fehlern für wenige Vorgesetzte hält das Hauptergebnis einseitig (p = 0,07), nicht zweiseitig (p = 0,14). Eine Firma, zwei Produkte."),
      source: ["ratchet-brahm-2018"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("How next year's", "Si caktohet objektivi", "Wie das Ziel des"), x("target is set", "i vitit tjetër", "nächsten Jahres entsteht")],
      lead: x(
        "In 2009 a confidential survey asked executives, most of them finance chiefs, of 666 entities, 73% of them private companies, about their 2008 and 2009 earnings targets for bonuses, and how likely they were to meet the 2009 one. 54% had missed the 2008 target.",
        "Në vitin 2009 një anketë konfidenciale pyeti drejtues, shumica drejtorë financiarë, të 666 njësive, 73% prej tyre kompani private, për objektivat e fitimit për bonuset në 2008 dhe 2009, dhe sa të mundshëm e shihnin arritjen e atij të 2009-ës. 54% e kishin humbur objektivin e 2008-ës.",
        "2009 befragte eine vertrauliche Umfrage Führungskräfte, meist Finanzchefs, von 666 Einheiten, 73 % davon private Firmen, zu ihren Gewinnzielen für Boni 2008 und 2009 und wie wahrscheinlich sie das Ziel 2009 erreichen würden. 54 % hatten das Ziel 2008 verfehlt."),
      blocks: [
        { type: "hbars", max: 100, source: ["ratchet-indjejikian-2014"],
          label: x("Median chance of meeting the 2009 earnings target, as reported, %, by 2008 profitability and target", "Mundësia mesatare (mediana) për të arritur objektivin e fitimit 2009, siç u raportua, %, sipas fitimit dhe objektivit 2008", "Median der angegebenen Chance, das Gewinnziel 2009 zu erreichen, %, nach Rentabilität und Ziel 2008"),
          items: [
            { k: x("More profitable, met 2008", "Më fitimprurës, e arriti 2008", "Rentabler, Ziel 2008 erreicht"), v: 70, n: x("70%", "70%", "70 %") },
            { k: x("More profitable, missed", "Më fitimprurës, e humbi", "Rentabler, verfehlt"), v: 50, n: x("50%", "50%", "50 %") },
            { k: x("Less profitable, met 2008", "Më pak fitimprurës, e arriti 2008", "Weniger rentabel, erreicht"), v: 62.5, n: pcd("62.5") },
            { k: x("Less profitable, missed", "Më pak fitimprurës, e humbi", "Weniger rentabel, verfehlt"), v: 40, n: x("40%", "40%", "40 %"), alert: true },
          ] },
        { type: "p", text: x(
          "The more profitable rarely raised a target after a beat and cut it after a miss; the less profitable did the opposite. 13% kept the 2008 target, 7% set 2008's result as 2009's target. Targets of exactly zero profit were seen as harder to meet than profit targets: 31% against 52%.",
          "Më fitimprurësit rrallë e ngritën objektivin pas një tejkalimi dhe e ulën pas një mungese; më pak fitimprurësit bënë të kundërtën. 13% e mbajtën objektivin e 2008-ës, 7% vunë rezultatin e 2008-ës si objektiv për 2009-ën. Objektivat me fitim saktësisht zero shiheshin më të vështirë se objektivat me fitim: 31% kundrejt 52%.",
          "Die Rentableren hoben ein Ziel nach dem Übertreffen selten und senkten es nach dem Verfehlen; die weniger Rentablen taten das Gegenteil. 13 % behielten das Ziel von 2008, 7 % machten das Ergebnis 2008 zum Ziel 2009. Ziele von genau null Gewinn galten als schwerer erreichbar als Gewinnziele: 31 % gegen 52 %.") },
      ],
      note: x(
        "Indjejikian, Matějka, Merchant & Van der Stede, The Accounting Review (2014); the editors read the 2012 working paper. Medians of 594 answers, split at the median return on sales. The chances are respondents' own estimates. Pooled, the sample showed little ratcheting (p = 0.15).",
        "Indjejikian, Matějka, Merchant & Van der Stede, The Accounting Review (2014); redaksia lexoi versionin e punës të 2012-ës. Mediana të 594 përgjigjeve, të ndara te mediana e fitimit ndaj shitjeve. Mundësitë janë vlerësime të vetë të anketuarve. I bashkuar, mostra tregoi pak rrotë me dhëmbë (p = 0,15).",
        "Indjejikian, Matějka, Merchant & Van der Stede, The Accounting Review (2014); die Redaktion las das Arbeitspapier von 2012. Mediane aus 594 Antworten, geteilt am Median der Umsatzrendite. Die Chancen sind Schätzungen der Befragten. Gepoolt zeigte die Stichprobe wenig Ratscheneffekt (p = 0,15)."),
      source: ["ratchet-indjejikian-2014"],
    },
    {
      id: "tool", tool: "/tools/hoshin-kanri/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before next", "Para objektivit", "Vor dem Ziel des"), x("year's target", "të vitit tjetër", "nächsten Jahres")],
      lead: x(
        "Hoshin Kanri sets each metric a baseline and a year-end target, spreads twelve monthly targets in equal steps between them, and asks the level below to propose before the level above answers. Before entering next year's numbers, go through this card.",
        "Hoshin Kanri i jep çdo metrike një pikë nisjeje dhe një objektiv për fund viti, shpërndan dymbëdhjetë objektiva mujorë me hapa të barabartë mes tyre, dhe kërkon që niveli poshtë të propozojë para se të përgjigjet niveli sipër. Para se të futësh shifrat e vitit tjetër, kaloje këtë kartë.",
        "Hoshin Kanri gibt jeder Kennzahl einen Ausgangswert und ein Jahresendziel, verteilt zwölf Monatsziele in gleichen Schritten dazwischen und lässt die Ebene darunter vorschlagen, bevor die darüber antwortet. Gehen Sie diese Karte durch, bevor Sie die Zahlen des nächsten Jahres eintragen."),
      blocks: [
        { type: "form", items: [
          { h: x("The baseline", "Pika e nisjes", "Der Ausgangswert"), hint: x("last result, last target or something else, and why, written down", "rezultati i fundit, objektivi i fundit apo tjetër, dhe pse, me shkrim", "letztes Ergebnis, letztes Ziel oder anderes, und warum, schriftlich") },
          { h: x("After a beat", "Pas tejkalimit", "Nach dem Übertreffen"), hint: x("how much of it goes into next year, said before the year starts", "sa prej tij shkon te viti tjetër, thënë para se të nisë viti", "wie viel davon ins nächste Jahr geht, gesagt vor Jahresbeginn") },
          { h: x("After a miss", "Pas mungesës", "Nach dem Verfehlen"), hint: x("the same rule the other way, so a weak year is not a cheap one", "i njëjti rregull në drejtimin tjetër, që një vit i dobët të mos jetë i lirë", "dieselbe Regel andersherum, damit ein schwaches Jahr nicht billig ist") },
          { h: x("Held for", "Mbahet për", "Gilt für"), hint: x("how long the target stays fixed, and who may reopen it", "sa gjatë mbetet i fiksuar objektivi, dhe kush mund ta rihapë", "wie lange das Ziel fest bleibt und wer es wieder öffnen darf") },
          { h: x("What moves it", "Çfarë e lëviz", "Was es verschiebt"), hint: x("changed conditions, named; not the result alone", "kushte të ndryshuara, me emër; jo vetëm rezultati", "geänderte Bedingungen, benannt; nicht das Ergebnis allein") },
          { h: x("Watch for", "Kujdes nga", "Achten auf"), hint: x("results that land just on target, a slow start, an easing at year end", "rezultate që bien tamam te objektivi, fillim i ngadaltë, lëshim në fund viti", "Ergebnisse knapp am Ziel, ein langsamer Start, Nachlassen zum Jahresende") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Bellemare & Shearer (2014), whose planters held back when the rate was open and held back more when it would last longer, and on Brahm & Poblete (2018), whose salespeople read their supervisor's past. It has not been tested.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Bellemare & Shearer (2014), mbjellësit e të cilëve u përmbajtën kur tarifa ishte e hapur dhe më shumë kur do të zgjaste më gjatë, dhe mbi Brahm & Poblete (2018), shitësit e të cilëve lexonin të kaluarën e mbikëqyrësit. Nuk është provuar.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Bellemare & Shearer (2014), deren Pflanzer bei offenem Satz zurückhielten, und mehr, wenn er länger gälte, und auf Brahm & Poblete (2018), deren Verkäufer die Vergangenheit ihres Vorgesetzten lasen. Sie ist nicht geprüft."),
      source: ["ratchet-bellemare-2014", "ratchet-brahm-2018"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
