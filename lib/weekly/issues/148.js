// Management Review, No. 148: Seasonality, comparing like with like: why a raw month against the month before misleads,
// what season and calendar do to a number, what the European rules say about which comparison to use, how adjustment
// itself can go wrong, and a card before reading a month. Block: KPI. Facts and their sources:
// docs/revista/management-review-nr-148.md. Read in full: Eurostat's ESS Guidelines on Seasonal Adjustment (2024
// edition, 48 pages) and Rudebusch, Wilson & Mahedy (FRBSF Economic Letter 2015-16). Wright (2013, Brookings Papers on
// Economic Activity): abstract, introduction, section I and conclusions read, sections II–III and the appendix
// skimmed, the discussants' comments not read; only figures from the parts read are used. The German construction
// figures are Eurostat's table sts_copr_m as published on 17 December 2026: raw, calendar adjusted, and seasonally
// and calendar adjusted. Forecasting and the seasonal naive forecast are No. 77, small numbers No. 128, the control
// chart No. 25, the season in the Hawthorne data No. 112.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
// "−40.7%" in English, "−40,7%" in Albanian, "−40,7 %" in German.
const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 148,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Seasonality:", "Sezonaliteti:", "Saisonalität:"), x("comparing like with like", "krahaso të njëjtën me të njëjtën", "Gleiches mit Gleichem vergleichen")],
  sub: x(
    "A January that fell by two fifths and did not, five months raw and adjusted, three parts of every monthly number, the rule for each comparison, an adjustment that left a season behind, and a card before reading a month.",
    "Një janar që ra me dy të pestat dhe nuk ra, pesë muaj të papërpunuar dhe të rregulluar, tri pjesët e çdo shifre mujore, rregulli për çdo krahasim, një rregullim që la pas një stinë, dhe një kartë para se të lexosh një muaj.",
    "Ein Januar, der um zwei Fünftel fiel und doch nicht, fünf Monate roh und bereinigt, drei Teile jeder Monatszahl, die Regel für jeden Vergleich, eine Bereinigung, die eine Saison übrig ließ, und eine Karte vor dem Lesen eines Monats."),
  seo: x(
    "Seasonality in KPIs: raw versus adjusted months, calendar effects, the ESS rules for month-on-month and year-on-year, residual seasonality, and a card.",
    "Sezonaliteti te KPI-të: muaj të papërpunuar dhe të rregulluar, efektet e kalendarit, rregullat e ESS-së, sezonaliteti i mbetur dhe një kartë.",
    "Saisonalität in Kennzahlen: rohe und bereinigte Monate, Kalendereffekte, die ESS-Regeln für Vormonat und Vorjahr, Restsaisonalität und eine Karte."),
  feature: x(
    "Some numbers fall every January and rise every spring, and no one did anything. In German construction, output fell 40.7% from December 2025 to January 2026; adjusted for season and calendar, it fell 1.3%. Issue 148 shows what season and calendar do to a monthly number, which comparison the European statisticians recommend for which question, how adjustment itself can leave a season behind, and ends with a card to use before reading a month against the one before.",
    "Disa shifra bien çdo janar dhe rriten çdo pranverë, pa bërë njeri asgjë. Në ndërtimin gjerman, prodhimi ra 40,7% nga dhjetori 2025 në janarin 2026; i rregulluar për stinën dhe kalendarin, ra 1,3%. Numri 148 tregon çfarë i bëjnë stina dhe kalendari një shifre mujore, cilin krahasim rekomandojnë statisticienët evropianë për cilën pyetje, si mund të lërë pas një stinë vetë rregullimi, dhe mbyllet me një kartë para se të krahasosh një muaj me të mëparshmin.",
    "Manche Zahlen fallen jeden Januar und steigen jeden Frühling, ohne dass jemand etwas getan hat. Im deutschen Bau fiel die Produktion von Dezember 2025 auf Januar 2026 um 40,7 %; saison- und kalenderbereinigt um 1,3 %. Ausgabe 148 zeigt, was Saison und Kalender mit einer Monatszahl machen, welchen Vergleich Europas Statistiker für welche Frage empfehlen, wie die Bereinigung selbst eine Saison übrig lassen kann, und endet mit einer Karte, bevor man einen Monat mit dem Vormonat vergleicht."),
  figure: { n: dpc("−40.7"), by: "Eurostat, 2026", t: x(
    "change in German construction output from December 2025 to January 2026, raw. Adjusted for season and calendar: −1.3%.",
    "ndryshimi i prodhimit në ndërtimin gjerman nga dhjetori 2025 në janarin 2026, i papërpunuar. I rregulluar për stinën dhe kalendarin: −1,3%.",
    "Veränderung der Bauproduktion in Deutschland von Dezember 2025 auf Januar 2026, roh. Saison- und kalenderbereinigt: −1,3 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The January that did not fall", "Janari që nuk ra", "Der Januar, der nicht fiel") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("A season left behind", "Një stinë që mbeti", "Eine Saison, die blieb") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Before you read a month", "Para se të lexosh një muaj", "Bevor Sie einen Monat lesen") },
  ],
  sources: ["season-eurostat-copr-2026", "season-ess-2024", "season-rudebusch-2015", "season-wright-2013"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Every monthly report puts this month beside the last one. For many numbers that is a comparison of winter with autumn, or of a month with three holidays with one that had none. This issue asks what part of a change the calendar made, and how to see the part that is news.",
        "Çdo raport mujor e vë këtë muaj pranë të kaluarit. Për shumë shifra, ky është krahasim i dimrit me vjeshtën, ose i një muaji me tri festa me një muaj pa asnjë. Ky numër pyet sa nga një ndryshim e bëri kalendari, dhe si shihet pjesa që është lajm.",
        "Jeder Monatsbericht stellt diesen Monat neben den letzten. Bei vielen Zahlen vergleicht das Winter mit Herbst oder einen Monat mit drei Feiertagen mit einem ohne. Diese Ausgabe fragt, welchen Teil einer Veränderung der Kalender gemacht hat und wie man den Teil sieht, der Neuigkeit ist."),
      body: x(
        "German construction shows a January that fell by two fifths, and did not. The numbers set five months raw beside adjusted. The model is the three parts of a monthly number and the rule for each comparison. The research is an adjustment that left a season behind. The measure is how to compare when your own data are short. A card before reading a month closes the issue.",
        "Ndërtimi gjerman tregon një janar që ra me dy të pestat, dhe nuk ra. Shifrat vënë pesë muaj të papërpunuar pranë të rregulluarve. Modeli janë tri pjesët e një shifre mujore dhe rregulli për çdo krahasim. Kërkimi është një rregullim që la pas një stinë. Matja është si krahasohet kur të dhënat e tua janë të shkurtra. Një kartë para se të lexosh një muaj e mbyll numrin.",
        "Der deutsche Bau zeigt einen Januar, der um zwei Fünftel fiel und doch nicht. Die Zahlen stellen fünf Monate roh neben bereinigt. Das Modell sind die drei Teile einer Monatszahl und die Regel für jeden Vergleich. Die Forschung ist eine Bereinigung, die eine Saison übrig ließ. Die Messung zeigt, wie man vergleicht, wenn die eigenen Daten kurz sind. Eine Karte vor dem Lesen eines Monats schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The January", "Janari", "Der Januar,"), x("that did not fall", "që nuk ra", "der nicht fiel")],
      lead: x(
        "Eurostat publishes German construction output each month three ways: raw, adjusted for the calendar, and adjusted for season and calendar. From December 2025 to January 2026 the raw index fell from 100.9 to 59.8. The adjusted one moved from 92.1 to 90.9.",
        "Eurostat e publikon çdo muaj prodhimin e ndërtimit gjerman në tri mënyra: të papërpunuar, të rregulluar për kalendarin, dhe të rregulluar për stinën dhe kalendarin. Nga dhjetori 2025 në janarin 2026, indeksi i papërpunuar ra nga 100,9 në 59,8. I rregulluari lëvizi nga 92,1 në 90,9.",
        "Eurostat veröffentlicht die deutsche Bauproduktion jeden Monat dreifach: roh, kalenderbereinigt sowie saison- und kalenderbereinigt. Von Dezember 2025 auf Januar 2026 fiel der Rohindex von 100,9 auf 59,8. Der bereinigte ging von 92,1 auf 90,9."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dpc("−40.7"), t: x("December to January, raw", "dhjetor–janar, i papërpunuar", "Dezember auf Januar, roh") },
          { n: dpc("−1.3"), t: x("December to January, adjusted for season and calendar", "dhjetor–janar, i rregulluar për stinën dhe kalendarin", "Dezember auf Januar, saison- und kalenderbereinigt") },
        ] },
        { type: "p", text: x(
          "The latest month runs the other way. From September to October 2026 the raw index rose 1.4%; adjusted, it fell 1.2%. A report that reads only the raw line calls a crisis in January and a recovery in October, and gets both wrong.",
          "Muaji i fundit shkon në drejtim të kundërt. Nga shtatori në tetorin 2026, indeksi i papërpunuar u rrit 1,4%; i rregulluar, ra 1,2%. Një raport që lexon vetëm vijën e papërpunuar shpall krizë në janar dhe rimëkëmbje në tetor, dhe i gabon të dyja.",
          "Der letzte Monat läuft umgekehrt. Von September auf Oktober 2026 stieg der Rohindex um 1,4 %; bereinigt fiel er um 1,2 %. Ein Bericht, der nur die Rohzahl liest, ruft im Januar eine Krise und im Oktober eine Erholung aus, und liegt beide Male falsch.") },
        { type: "callout", reading: true, text: x(
          "Winter on a building site is not news. The news is what is left once winter is taken out.",
          "Dimri në kantier nuk është lajm. Lajm është ajo që mbetet pasi dimri hiqet.",
          "Der Winter auf der Baustelle ist keine Nachricht. Nachricht ist, was übrig bleibt, wenn man den Winter herausrechnet.") },
      ],
      note: x(
        "Eurostat, table sts_copr_m, production in construction, Germany, index 2021 = 100, as published on 17 December 2026; the latest months are revised as data come in. Changes are the editors' calculation from the index. Forecasting with seasons is in No. 77.",
        "Eurostat, tabela sts_copr_m, prodhimi në ndërtim, Gjermani, indeksi 2021 = 100, siç u publikua më 17 dhjetor 2026; muajt e fundit rishikohen kur vijnë të dhëna të reja. Ndryshimet janë llogaritje e redaksisë nga indeksi. Parashikimi me stinë është te Nr. 77.",
        "Eurostat, Tabelle sts_copr_m, Produktion im Baugewerbe, Deutschland, Index 2021 = 100, Stand 17. Dezember 2026; die letzten Monate werden mit neuen Daten revidiert. Veränderungen sind von der Redaktion aus dem Index berechnet. Prognosen mit Saison stehen in Nr. 77."),
      source: ["season-eurostat-copr-2026"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Five months,", "Pesë muaj,", "Fünf Monate,"), x("two lines", "dy vija", "zwei Linien")],
      lead: x(
        "Raw, the year 2026 swings between 60 in January and 102 in July. Adjusted, it hardly moves: between 89.6 and 93.5 all year. The swing is the season; the flat line is the business.",
        "I papërpunuar, viti 2026 lëkundet nga 60 në janar në 102 në korrik. I rregulluar, mezi lëviz: midis 89,6 dhe 93,5 gjatë gjithë vitit. Lëkundja është stina; vija e rrafshët është aktiviteti.",
        "Roh schwankt 2026 zwischen 60 im Januar und 102 im Juli. Bereinigt bewegt es sich kaum: zwischen 89,6 und 93,5 das ganze Jahr. Die Schwankung ist die Saison; die flache Linie ist das Geschäft."),
      blocks: [
        { type: "dumbbell", from: x("Adjusted", "I rregulluar", "Bereinigt"), to: x("Raw", "I papërpunuar", "Roh"), min: 50, max: 110, rowH: 24, source: ["season-eurostat-copr-2026"],
          label: x("Construction output, Germany, index 2021 = 100, raw and adjusted for season and calendar (2026)", "Prodhimi në ndërtim, Gjermani, indeksi 2021 = 100, i papërpunuar dhe i rregulluar për stinën dhe kalendarin (2026)", "Bauproduktion, Deutschland, Index 2021 = 100, roh und saison- und kalenderbereinigt (2026)"),
          rows: [
            { k: x("January", "Janar", "Januar"), a: 90.9, an: dec("90.9"), b: 59.8, bn: dec("59.8"), alert: true },
            { k: x("March", "Mars", "März"), a: 93.0, an: dec("93.0"), b: 98.0, bn: dec("98.0") },
            { k: x("May", "Maj", "Mai"), a: 92.6, an: dec("92.6"), b: 86.9, bn: dec("86.9") },
            { k: x("August", "Gusht", "August"), a: 92.3, an: dec("92.3"), b: 88.3, bn: dec("88.3") },
            { k: x("October", "Tetor", "Oktober"), a: 90.9, an: dec("90.9"), b: 100.4, bn: dec("100.4") },
          ] },
        { type: "p", text: x(
          "The calendar alone can turn a sign. Against May 2025, raw output in May 2026 was down 5.2%; adjusted for the calendar only, it was up 2.5%. In March, raw +6.4% against March 2025 shrinks to +0.7%.",
          "Vetëm kalendari mund ta kthejë shenjën. Kundrejt majit 2025, prodhimi i papërpunuar në maj 2026 ishte 5,2% më poshtë; i rregulluar vetëm për kalendarin, ishte 2,5% më lart. Në mars, +6,4% e papërpunuar kundrejt marsit 2025 tkurret në +0,7%.",
          "Der Kalender allein kann das Vorzeichen drehen. Gegenüber Mai 2025 lag die Rohproduktion im Mai 2026 um 5,2 % tiefer; nur kalenderbereinigt um 2,5 % höher. Im März schrumpft roh +6,4 % gegenüber März 2025 auf +0,7 %.") },
        { type: "callout", reading: true, text: x(
          "By the editors' count, May 2026 had 18 working days in Germany, May 2025 had 20: one weekday fewer, and Whit Monday fell in May, not in June.",
          "Sipas numërimit të redaksisë, maji 2026 pati 18 ditë pune në Gjermani, maji 2025 pati 20: një ditë jave më pak, dhe e Hëna e Rrëshajëve ra në maj, jo në qershor.",
          "Nach Zählung der Redaktion hatte der Mai 2026 in Deutschland 18 Arbeitstage, der Mai 2025 20: ein Wochentag weniger, und Pfingstmontag fiel in den Mai statt in den Juni.") },
      ],
      note: x(
        "Eurostat, sts_copr_m (2026): seasonally and calendar adjusted index against the raw index; the year-on-year changes use the calendar adjusted series. Working days are Monday to Friday minus nationwide public holidays, the editors' count; regional holidays are left out.",
        "Eurostat, sts_copr_m (2026): indeksi i rregulluar për stinën dhe kalendarin kundrejt atij të papërpunuar; ndryshimet vjetore përdorin serinë e rregulluar për kalendarin. Ditët e punës janë e hëna deri të premten pa festat kombëtare, numërim i redaksisë; festat rajonale nuk janë llogaritur.",
        "Eurostat, sts_copr_m (2026): saison- und kalenderbereinigter Index gegenüber dem Rohindex; die Vorjahresvergleiche nutzen die kalenderbereinigte Reihe. Arbeitstage sind Montag bis Freitag ohne bundesweite Feiertage, von der Redaktion gezählt; regionale Feiertage sind nicht berücksichtigt."),
      source: ["season-eurostat-copr-2026"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Three parts", "Tri pjesët", "Drei Teile"), x("of a monthly number", "e një shifre mujore", "einer Monatszahl")],
      lead: x(
        "The European Statistical System's guidelines split a monthly figure into what recurs every year, what the calendar does, and the rest. Adjustment removes the first two. What stays visible, they write, is the “news”.",
        "Udhëzimet e Sistemit Statistikor Evropian e ndajnë një shifër mujore në atë që përsëritet çdo vit, atë që bën kalendari, dhe pjesën tjetër. Rregullimi i heq dy të parat. Ajo që mbetet e dukshme, shkruajnë ata, është “lajmi”.",
        "Die Leitlinien des Europäischen Statistischen Systems zerlegen eine Monatszahl in das, was jedes Jahr wiederkehrt, das, was der Kalender macht, und den Rest. Die Bereinigung entfernt die ersten beiden. Was sichtbar bleibt, nennen sie die „Nachricht“."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Season", "Stina", "Saison"), p: x("movements that recur with similar strength at the same time each year", "lëvizje që përsëriten me forcë të ngjashme në të njëjtën kohë çdo vit", "Bewegungen, die jedes Jahr zur selben Zeit ähnlich stark wiederkehren") },
          { h: x("Calendar", "Kalendari", "Kalender"), p: x("working or trading days in the month, the dates of holidays, Easter", "ditët e punës ose të tregtisë në muaj, datat e festave, Pashkët", "Arbeits- oder Handelstage im Monat, Lage der Feiertage, Ostern") },
          { h: x("The news", "Lajmi", "Die Nachricht"), p: x("trend, cycle, turning points, and the unusual: strikes, big orders, a harsh winter", "trendi, cikli, pikat e kthesës, dhe e pazakonta: greva, porosi të mëdha, një dimër i ashpër", "Trend, Zyklus, Wendepunkte und das Ungewöhnliche: Streiks, Großaufträge, ein harter Winter") },
        ] },
        { type: "p", text: x(
          "From this follows the rule for press releases. Compare a month with the month before only on seasonally adjusted data. Compare it with the same month a year earlier on calendar adjusted data. Growth from one month to the next on raw data is listed as the practice to avoid.",
          "Nga kjo del rregulli për njoftimet për shtyp. Krahasoje një muaj me të mëparshmin vetëm me të dhëna të rregulluara për stinën. Krahasoje me të njëjtin muaj të një viti më parë me të dhëna të rregulluara për kalendarin. Rritja nga një muaj te tjetri me të dhëna të papërpunuara renditet si praktikë për t'u shmangur.",
          "Daraus folgt die Regel für Pressemitteilungen. Einen Monat mit dem Vormonat nur saisonbereinigt vergleichen. Mit demselben Monat des Vorjahres kalenderbereinigt. Wachstum von Monat zu Monat auf Rohdaten steht unter dem, was zu vermeiden ist.") },
        { type: "callout", reading: true, text: x(
          "Two questions, two comparisons. “Is it getting better now?” needs the adjusted month. “Are we ahead of last year?” needs the same month, calendar adjusted.",
          "Dy pyetje, dy krahasime. “A po përmirësohet tani?” do muajin e rregulluar. “A jemi para vitit të kaluar?” do të njëjtin muaj, të rregulluar për kalendarin.",
          "Zwei Fragen, zwei Vergleiche. „Wird es gerade besser?“ braucht den bereinigten Monat. „Liegen wir vor dem Vorjahr?“ braucht denselben Monat, kalenderbereinigt.") },
      ],
      note: x(
        "Eurostat, ESS Guidelines on Seasonal Adjustment (2024 edition), chapter 2 and item 10.2, in our words. Weather beyond the usual season, bridging days and school holidays stay in the adjusted data under the guidelines' preferred option.",
        "Eurostat, ESS Guidelines on Seasonal Adjustment (botimi 2024), kapitulli 2 dhe pika 10.2, me fjalët tona. Moti përtej stinës së zakonshme, ditët ura dhe pushimet shkollore mbeten në të dhënat e rregulluara sipas opsionit që udhëzimet preferojnë.",
        "Eurostat, ESS Guidelines on Seasonal Adjustment (Ausgabe 2024), Kapitel 2 und Punkt 10.2, in unseren Worten. Wetter jenseits der üblichen Saison, Brückentage und Schulferien bleiben nach der bevorzugten Option der Leitlinien in den bereinigten Daten."),
      source: ["season-ess-2024"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("A season", "Një stinë", "Eine Saison,"), x("left behind", "që mbeti", "die blieb")],
      lead: x(
        "Adjustment is an estimate, and it can miss. US first-quarter GDP growth, already seasonally adjusted, kept coming in weaker than the rest of the year: 2.6% against 3.6% in the 1990s. Economists at the San Francisco Fed adjusted the published series a second time in 2015.",
        "Rregullimi është vlerësim, dhe mund të gabojë. Rritja e PBB-së amerikane në tremujorin e parë, tashmë e rregulluar për stinën, vazhdonte të dilte më e dobët se pjesa tjetër e vitit: 2,6% kundrejt 3,6% në vitet '90. Ekonomistë të Fed-it të San Franciskos e rregulluan serinë e publikuar për herë të dytë në 2015.",
        "Bereinigung ist eine Schätzung und kann danebenliegen. Das US-BIP-Wachstum im ersten Quartal, bereits saisonbereinigt, fiel immer wieder schwächer aus als im Rest des Jahres: 2,6 % gegenüber 3,6 % in den 1990ern. Ökonomen der Fed San Francisco bereinigten die veröffentlichte Reihe 2015 ein zweites Mal."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dpc("0.2"), t: x("US growth in the first quarter of 2015, annual rate, as first published", "rritja në SHBA në tremujorin e parë 2015, normë vjetore, siç u publikua fillimisht", "US-Wachstum im ersten Quartal 2015, auf Jahresrate, wie zuerst veröffentlicht") },
          { n: dpc("1.8"), t: x("the same quarter after a second seasonal adjustment", "i njëjti tremujor pas një rregullimi të dytë sezonal", "dasselbe Quartal nach einer zweiten Saisonbereinigung") },
        ] },
        { type: "p", text: x(
          "The opposite also happens. Jonathan Wright found that the sharp job losses of November 2008 to March 2009 were partly read as a harsher winter. For a while, that pushed reported US payrolls up by slightly more than 100,000 in the first half of the year and down in the second.",
          "Ndodh edhe e kundërta. Jonathan Wright gjeti se humbjet e mëdha të vendeve të punës nga nëntori 2008 deri në mars 2009 u lexuan pjesërisht si një dimër më i ashpër. Për një kohë, kjo i ngriti punësimet e raportuara në SHBA me pak më shumë se 100.000 në gjysmën e parë të vitit dhe i uli në të dytën.",
          "Es geht auch umgekehrt. Jonathan Wright fand, dass die starken Jobverluste von November 2008 bis März 2009 teils als härterer Winter gelesen wurden. Eine Zeit lang hob das die gemeldete US-Beschäftigung in der ersten Jahreshälfte um gut 100.000 und senkte sie in der zweiten.") },
        { type: "callout", reading: true, text: x(
          "A crisis that hits in winter teaches the filter that winters are worse. Next winter, the adjusted figure looks better than it is.",
          "Një krizë që godet në dimër e mëson filtrin se dimrat janë më të këqij. Dimrin tjetër, shifra e rregulluar duket më e mirë se ç'është.",
          "Eine Krise, die im Winter zuschlägt, bringt dem Filter bei, dass Winter schlechter sind. Im nächsten Winter sieht die bereinigte Zahl besser aus, als sie ist.") },
      ],
      note: x(
        "Rudebusch, Wilson & Mahedy (2015), FRBSF Economic Letter 2015-16; the authors say their result could be too high or too low. Wright (2013), Brookings Papers on Economic Activity: nonfarm payrolls, an effect that faded in later years. In monthly changes, raw and adjusted US payrolls differed by 660,000 on average.",
        "Rudebusch, Wilson & Mahedy (2015), FRBSF Economic Letter 2015-16; autorët thonë se rezultati mund të jetë shumë i lartë ose shumë i ulët. Wright (2013), Brookings Papers on Economic Activity: punësimet jashtë bujqësisë, një efekt që u zbeh në vitet pas. Në ndryshimet mujore, punësimet e papërpunuara dhe të rregulluara në SHBA ndryshonin mesatarisht me 660.000.",
        "Rudebusch, Wilson & Mahedy (2015), FRBSF Economic Letter 2015-16; laut den Autoren kann ihr Ergebnis zu hoch oder zu niedrig sein. Wright (2013), Brookings Papers on Economic Activity: Beschäftigung außerhalb der Landwirtschaft, ein Effekt, der später abklang. In den Monatsveränderungen wichen rohe und bereinigte US-Beschäftigung im Schnitt um 660.000 ab."),
      source: ["season-rudebusch-2015", "season-wright-2013"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("When your data", "Kur të dhënat", "Wenn die eigenen"), x("are short", "janë të shkurtra", "Daten kurz sind")],
      lead: x(
        "A team's own KPI rarely has an official adjusted series. The guidelines say a series shorter than three years cannot be seasonally adjusted by the standard methods, and one under seven years can be unstable. Until then, compare in ways that hold the calendar fixed.",
        "KPI-ja e një ekipi rrallë ka seri zyrtare të rregulluar. Udhëzimet thonë se një seri më e shkurtër se tre vjet nuk mund të rregullohet për stinën me metodat standarde, dhe një nën shtatë vjet mund të jetë e paqëndrueshme. Deri atëherë, krahaso në mënyra që e mbajnë kalendarin të njëjtë.",
        "Die eigene Kennzahl eines Teams hat selten eine amtlich bereinigte Reihe. Laut den Leitlinien lässt sich eine Reihe unter drei Jahren mit Standardmethoden nicht saisonbereinigen, und unter sieben Jahren kann sie instabil sein. Bis dahin vergleichen Sie so, dass der Kalender gleich bleibt."),
      blocks: [
        { type: "steps", items: [
          { h: x("Same month, last year", "I njëjti muaj, vitin e kaluar", "Gleicher Monat, Vorjahr"), p: x("the season cancels out; the calendar does not", "stina anulohet; kalendari jo", "die Saison hebt sich auf; der Kalender nicht") },
          { h: x("Per working day", "Për ditë pune", "Je Arbeitstag"), p: x("divide by the days the site was open", "pjesëto me ditët kur vendi ishte i hapur", "durch die Tage teilen, an denen geöffnet war") },
          { h: x("Per unit of volume", "Për njësi volumi", "Je Mengeneinheit"), p: x("errors per 1,000 orders, not errors", "gabime për 1.000 porosi, jo gabime", "Fehler je 1.000 Aufträge, nicht Fehler") },
          { h: x("Last point with care", "Pika e fundit me kujdes", "Letzter Punkt mit Vorsicht"), p: x("the newest month is the least certain", "muaji më i ri është më i pasiguri", "der neueste Monat ist der unsicherste") },
        ] },
        { type: "p", text: x(
          "Even year-on-year, calendar adjusted, January 2026 was 7.1% below January 2025: what the calendar does not explain stays visible, as it should. Only the cause is not in the number.",
          "Edhe vit me vit, i rregulluar për kalendarin, janari 2026 ishte 7,1% nën janarin 2025: ajo që kalendari nuk e shpjegon mbetet e dukshme, siç duhet. Vetëm shkaku nuk është te shifra.",
          "Selbst im Vorjahresvergleich, kalenderbereinigt, lag der Januar 2026 um 7,1 % unter Januar 2025: Was der Kalender nicht erklärt, bleibt sichtbar, wie es soll. Nur die Ursache steht nicht in der Zahl.") },
      ],
      note: x(
        "ESS Guidelines (2024), items 8.3 and 10.2; the steps are the editors' reading of them. Eurostat, sts_copr_m (2026): calendar adjusted index, January 61.1 against 65.8. The newest figures are revised: the guidelines warn of the end-point problem.",
        "ESS Guidelines (2024), pikat 8.3 dhe 10.2; hapat janë leximi i redaksisë. Eurostat, sts_copr_m (2026): indeksi i rregulluar për kalendarin, janar 61,1 kundrejt 65,8. Shifrat më të reja rishikohen: udhëzimet paralajmërojnë për problemin e pikës së fundit.",
        "ESS-Leitlinien (2024), Punkte 8.3 und 10.2; die Schritte sind die Lesart der Redaktion. Eurostat, sts_copr_m (2026): kalenderbereinigter Index, Januar 61,1 gegenüber 65,8. Die neuesten Zahlen werden revidiert: Die Leitlinien warnen vor dem Randwertproblem."),
      source: ["season-ess-2024", "season-eurostat-copr-2026"],
    },
    {
      id: "tool", tool: "/tools/sigma-control-chart/", more: "a-bad-day-or-a-problem",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before you", "Para se të", "Bevor Sie einen"), x("read a month", "lexosh një muaj", "Monat lesen")],
      lead: x(
        "The Sigma & Control Chart tool plots a daily or weekly rate with limits computed from the data, or from the first days you choose, and flags points outside them, runs of eight and trends of six. A season in the data can show up as a run. Check it with this card before you call it a change.",
        "Mjeti Sigma & Control Chart vizaton një normë ditore ose javore me kufij të llogaritur nga të dhënat, ose nga ditët e para që zgjedh ti, dhe shënon pikat jashtë tyre, radhët me tetë dhe tendencat me gjashtë. Një stinë në të dhëna mund të shfaqet si radhë. Kontrolloje me këtë kartë para se ta quash ndryshim.",
        "Das Werkzeug Sigma & Control Chart zeigt eine tägliche oder wöchentliche Quote mit Grenzen aus den Daten oder aus den ersten gewählten Tagen und markiert Punkte außerhalb, Läufe von acht und Trends von sechs. Eine Saison kann als Lauf erscheinen. Prüfen Sie sie mit dieser Karte, bevor Sie von Veränderung sprechen."),
      blocks: [
        { type: "form", items: [
          { h: x("Which question?", "Cila pyetje?", "Welche Frage?"), hint: x("“better now?” or “ahead of last year?”: each has its comparison", "“më mirë tani?” apo “para vitit të kaluar?”: secila ka krahasimin e vet", "„jetzt besser?“ oder „vor dem Vorjahr?“: jede hat ihren Vergleich") },
          { h: x("Same month last year", "I njëjti muaj vitin e kaluar", "Gleicher Monat im Vorjahr"), hint: x("the figure, and the change against it", "shifra, dhe ndryshimi kundrejt saj", "die Zahl und die Veränderung dazu") },
          { h: x("Working days", "Ditët e punës", "Arbeitstage"), hint: x("this month and that month: holidays, bridging days", "ky muaj dhe ai muaj: festa, ditë ura", "dieser und jener Monat: Feiertage, Brückentage") },
          { h: x("Per unit", "Për njësi", "Je Einheit"), hint: x("the rate per order, room night or pallet, not the count", "norma për porosi, natë dhome ose paletë, jo numri", "die Quote je Auftrag, Zimmernacht oder Palette, nicht die Anzahl") },
          { h: x("Known season", "Stina e njohur", "Bekannte Saison"), hint: x("what happened in this month in each of the last three years", "çfarë ndodhi në këtë muaj në secilin nga tre vitet e fundit", "was in diesem Monat in jedem der letzten drei Jahre geschah") },
          { h: x("What is left", "Çfarë mbetet", "Was bleibt"), hint: x("the change no calendar explains: that is the news to act on", "ndryshimi që s'e shpjegon asnjë kalendar: ai është lajmi për të vepruar", "die Veränderung, die kein Kalender erklärt: das ist die Nachricht") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, drawn from the ESS Guidelines (2024); it has not been tested. Sigma & Control Chart does not adjust for season or calendar. The essay linked below gives the author's four questions before acting on one bad day.",
        "Karta është propozim i redaksisë, i nxjerrë nga ESS Guidelines (2024); nuk është provuar. Sigma & Control Chart nuk rregullon për stinën ose kalendarin. Eseja e lidhur më poshtë jep katër pyetjet e autorit para se të veprosh për një ditë të keqe.",
        "Die Karte ist ein Vorschlag der Redaktion, abgeleitet aus den ESS-Leitlinien (2024); sie ist nicht geprüft. Sigma & Control Chart bereinigt weder Saison noch Kalender. Der verlinkte Essay nennt die vier Fragen des Autors, bevor man auf einen schlechten Tag reagiert."),
      source: ["season-ess-2024"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
