// Management Review, No. 130: Load securing, the cargo that moves: the forces on a load when a truck brakes and turns,
// friction, blocking and lashing, who answers for what, and the roadside check. Block: Operations. Facts and their
// sources: docs/revista/management-review-nr-130.md. Read in full: the European Commission's "Cargo securing for road
// transport, 2014 European best practices guidelines" (the whole 116-page PDF from the Publications Office), Directive
// 2014/47/EU on technical roadside inspection (EUR-Lex; the articles and Annex III in full, Annex II only for its cargo
// items), §§ 22 and 23 StVO and § 412 HGB (gesetze-im-internet.de, each section whole). Not used: the Commission's road
// safety page and its "up to 25% of truck accidents" (no primary source given; the guidelines hold no accident figure).
// Lifting and the back are No. 99, slips and falls No. 100, work with partners outside the company Volume 13 of the
// treatise: not repeated.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
// Tonnes with one decimal: "8.4 t", "8,4 t".
const t = (n) => x(`${n} t`, `${n.replace(".", ",")} t`, `${n.replace(".", ",")} t`);

export default {
  number: 130,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Load securing:", "Sigurimi i ngarkesës:", "Ladungssicherung:"), x("the cargo that moves", "malli që lëviz", "die Ladung, die sich bewegt")],
  sub: x(
    "The forces on a load when a truck brakes and turns, what friction and the headboard hold, four ways to secure a load, one calculation worked through, who answers for what in German law, the roadside check, and a departure check.",
    "Forcat mbi ngarkesën kur kamioni frenon dhe kthehet, çfarë mbajnë fërkimi dhe faqja e përparme, katër mënyra sigurimi, një llogaritje e plotë, kush përgjigjet për çfarë në ligjin gjerman, kontrolli rrugor dhe një kontroll para nisjes.",
    "Die Kräfte auf eine Ladung beim Bremsen und Lenken, was Reibung und Stirnwand halten, vier Wege der Sicherung, eine durchgerechnete Rechnung, wer nach deutschem Recht wofür einsteht, die Straßenkontrolle und eine Abfahrtskontrolle."),
  seo: x(
    "Load securing: forces of 0.8 g forward and 0.5 g sideways, friction, blocking and lashing, who is responsible, the roadside check and a departure check.",
    "Sigurimi i ngarkesës: forca 0,8 g përpara dhe 0,5 g anash, fërkimi, bllokimi dhe lidhja, kush përgjigjet, kontrolli rrugor dhe kontrolli para nisjes.",
    "Ladungssicherung: 0,8 g nach vorn und 0,5 g zur Seite, Reibung, Formschluss und Zurrung, Verantwortung, Straßenkontrolle und Abfahrtskontrolle."),
  feature: x(
    "A load that has not moved in a thousand trips has been lucky, not secure. When a truck brakes hard, the cargo pushes forward with up to 0.8 times its own weight; in a bend, half its weight sideways. Issue 130 shows what friction and a headboard hold, the four ways to secure a load, one calculation from the European guidelines, who answers for what in German law, what a roadside check looks for, and ends with a departure check.",
    "Një ngarkesë që s'ka lëvizur në një mijë udhëtime ka qenë me fat, jo e siguruar. Kur kamioni frenon fort, malli shtyn përpara deri në 0,8 herë peshën e vet; në kthesë, gjysmën e peshës anash. Numri 130 tregon çfarë mbajnë fërkimi dhe faqja e përparme, katër mënyrat e sigurimit, një llogaritje nga udhëzimet evropiane, kush përgjigjet për çfarë në ligjin gjerman, çfarë kërkon kontrolli rrugor, dhe mbyllet me një kontroll para nisjes.",
    "Eine Ladung, die sich in tausend Fahrten nicht bewegt hat, hatte Glück, nicht Sicherung. Bei einer Vollbremsung drückt sie mit bis zum 0,8-Fachen ihres Gewichts nach vorn, in der Kurve mit der Hälfte zur Seite. Ausgabe 130 zeigt, was Reibung und Stirnwand halten, die vier Wege der Sicherung, eine Rechnung aus den europäischen Leitlinien, wer nach deutschem Recht wofür einsteht, was eine Straßenkontrolle prüft, und endet mit einer Abfahrtskontrolle."),
  figure: { n: dec("0.8"), by: "European Commission, 2014", t: x(
    "times the cargo's weight: the force forward that load securing on a truck must withstand under the EU guidelines and the roadside inspection directive.",
    "herë pesha e mallit: forca përpara që sigurimi i ngarkesës në kamion duhet të durojë sipas udhëzimeve të BE-së dhe direktivës për kontrollin rrugor.",
    "mal das Gewicht der Ladung: die Kraft nach vorn, der die Ladungssicherung auf einem Lkw nach den EU-Leitlinien und der Kontrollrichtlinie standhalten muss.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("What braking does to a load", "Çfarë i bën frenimi ngarkesës", "Was Bremsen mit der Ladung macht") },
    { page: "research", kicker: x("The calculation", "Llogaritja", "Die Rechnung"),
      title: x("One crate, three straps", "Një arkë, tri rripa", "Eine Kiste, drei Gurte") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The departure check", "Kontrolli para nisjes", "Die Abfahrtskontrolle") },
  ],
  sources: ["cargo-guidelines-2014", "cargo-directive-2014-47", "cargo-stvo-22-23", "cargo-hgb-412"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A load that has not moved in a thousand trips has been lucky, not secure. Cargo on a truck is only as still as the forces holding it. This issue looks at those forces, at who in the chain from shipper to driver answers for them, and at what a manager can check before the doors close.",
        "Një ngarkesë që s'ka lëvizur në një mijë udhëtime ka qenë me fat, jo e siguruar. Malli në kamion rri i palëvizur vetëm sa e mbajnë forcat. Ky numër shikon këto forca, kush në zinxhirin nga dërguesi te shoferi përgjigjet për to, dhe çfarë mund të kontrollojë një menaxher para se të mbyllen dyert.",
        "Eine Ladung, die sich in tausend Fahrten nicht bewegt hat, hatte Glück, nicht Sicherung. Ladung auf einem Lkw steht nur so still, wie die Kräfte sie halten. Diese Ausgabe schaut auf diese Kräfte, darauf, wer in der Kette vom Absender bis zum Fahrer für sie einsteht, und was eine Führungskraft prüfen kann, bevor die Türen schließen."),
      body: x(
        "Securing must hold 0.8 times the cargo's weight forward and half of it sideways and to the rear. Friction helps but shakes loose on a rough road. A headboard alone holds 8.4 tonnes at a friction factor of 0.2 and 25.4 on a rubber mat. In one worked example, two straps over a crate hold 13.7 tonnes sideways but only 1.7 forward. German law splits the duty between shipper, carrier and driver; the EU sets the roadside check.",
        "Sigurimi duhet të mbajë 0,8 herë peshën e mallit përpara dhe gjysmën e saj anash e prapa. Fërkimi ndihmon, por dobësohet në rrugë me gropa. Vetëm faqja e përparme mban 8,4 tonë me fërkim 0,2 dhe 25,4 mbi një shtresë gome. Në një shembull të llogaritur, dy rripa mbi një arkë mbajnë 13,7 tonë anash, por vetëm 1,7 përpara. Ligji gjerman e ndan detyrën mes dërguesit, transportuesit dhe shoferit; BE-ja përcakton kontrollin rrugor.",
        "Die Sicherung muss das 0,8-Fache des Ladungsgewichts nach vorn halten und die Hälfte zur Seite und nach hinten. Reibung hilft, lässt aber auf schlechter Straße nach. Eine Stirnwand allein hält 8,4 Tonnen bei Reibung 0,2 und 25,4 auf einer Gummimatte. In einem Rechenbeispiel halten zwei Gurte über einer Kiste 13,7 Tonnen zur Seite, aber nur 1,7 nach vorn. Das deutsche Recht teilt die Pflicht zwischen Absender, Frachtführer und Fahrer; die EU regelt die Straßenkontrolle."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("What braking", "Çfarë i bën", "Was Bremsen"), x("does to a load", "frenimi ngarkesës", "mit der Ladung macht")],
      lead: x(
        "In 2014 an expert group of the European Commission set out the best practice for securing cargo on trucks over 3.5 tonnes, based on the standard EN 12195-1. The guidelines are not law, but the same forces stand in the EU directive on roadside inspections: the load must withstand them.",
        "Më 2014 një grup ekspertësh i Komisionit Evropian përmblodhi praktikën më të mirë për sigurimin e mallit në kamionë mbi 3,5 tonë, bazuar në standardin EN 12195-1. Udhëzimet nuk janë ligj, por të njëjtat forca qëndrojnë në direktivën e BE-së për kontrollet rrugore: ngarkesa duhet t'i durojë.",
        "2014 fasste eine Expertengruppe der Europäischen Kommission die beste Praxis zur Ladungssicherung auf Lkw über 3,5 Tonnen zusammen, gestützt auf die Norm EN 12195-1. Die Leitlinien sind kein Gesetz, doch dieselben Kräfte stehen in der EU-Richtlinie über Straßenkontrollen: Die Ladung muss ihnen standhalten."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("0.8"), t: x("times the cargo's weight forward, as in a full brake", "herë pesha e mallit përpara, si në një frenim të plotë", "mal das Ladungsgewicht nach vorn, wie bei einer Vollbremsung") },
          { n: dec("0.5"), t: x("sideways and to the rear; 0.6 sideways if the load can tip", "anash dhe prapa; 0,6 anash nëse ngarkesa mund të përmbyset", "zur Seite und nach hinten; 0,6 zur Seite, wenn die Ladung kippen kann") },
        ] },
        { type: "p", text: x(
          "Friction holds a part: the weight pressing down times the friction factor of the two surfaces. But it is not fixed. On a bumpy road the load lifts a little, the pressure drops and so does the grip. A load that stands by friction alone on a smooth floor will sooner or later travel.",
          "Fërkimi mban një pjesë: pesha që shtyp poshtë herë faktori i fërkimit të dy sipërfaqeve. Por ai nuk është i qëndrueshëm. Në rrugë me gropa ngarkesa ngrihet pak, shtypja bie dhe bashkë me të edhe kapja. Një ngarkesë që rri vetëm me fërkim mbi një dysheme të lëmuar herët a vonë do të udhëtojë.",
          "Reibung hält einen Teil: das Gewicht, das nach unten drückt, mal dem Reibbeiwert der beiden Flächen. Doch er ist nicht fest. Auf holpriger Straße hebt sich die Ladung leicht, der Druck sinkt und mit ihm der Halt. Eine Ladung, die nur durch Reibung auf glattem Boden steht, wandert früher oder später.") },
        { type: "callout", reading: true, text: x(
          "No accident is needed. An ordinary full brake is the test the load must pass every day.",
          "S'duhet aksident. Një frenim i plotë i zakonshëm është prova që ngarkesa duhet ta kalojë çdo ditë.",
          "Es braucht keinen Unfall. Eine gewöhnliche Vollbremsung ist die Prüfung, die die Ladung jeden Tag bestehen muss.") },
      ],
      note: x(
        "European Commission (2014), best practice guidelines, chapter 1; Directive 2014/47/EU, Annex III: forward 0.8, lateral 0.5, rearward 0.5 times the cargo's weight. The guidelines say vertical vibrations may reduce the force between cargo and platform. They hold no accident statistics.",
        "Komisioni Evropian (2014), udhëzimet e praktikës më të mirë, kapitulli 1; Direktiva 2014/47/BE, shtojca III: përpara 0,8, anash 0,5, prapa 0,5 herë pesha e mallit. Udhëzimet thonë se dridhjet vertikale mund ta ulin forcën mes mallit dhe platformës. Nuk kanë statistika aksidentesh.",
        "Europäische Kommission (2014), Leitlinien, Kapitel 1; Richtlinie 2014/47/EU, Anhang III: nach vorn 0,8, seitlich 0,5, nach hinten 0,5 mal das Ladungsgewicht. Laut Leitlinien können vertikale Schwingungen die Kraft zwischen Ladung und Fläche mindern. Unfallzahlen enthalten sie nicht."),
      source: ["cargo-guidelines-2014", "cargo-directive-2014-47"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("What the headboard", "Çfarë mban", "Was die Stirnwand"), x("holds", "faqja e përparme", "hält")],
      lead: x(
        "A load stowed tight against the headboard passes part of its forward push to the vehicle. A standard headboard (EN 12642 L) holds 40% of the payload, but never more than 5,000 daN. How much cargo that covers depends on the friction underneath, so the floor matters as much as the wall.",
        "Një ngarkesë e vendosur ngjitur me faqen e përparme ia kalon automjetit një pjesë të shtytjes përpara. Një faqe e zakonshme (EN 12642 L) mban 40% të ngarkesës së lejuar, por kurrë më shumë se 5.000 daN. Sa mall mbulon kjo varet nga fërkimi poshtë, ndaj dyshemeja vlen sa muri.",
        "Eine Ladung, die formschlüssig an der Stirnwand steht, gibt einen Teil ihres Schubs nach vorn an das Fahrzeug ab. Eine übliche Stirnwand (EN 12642 L) hält 40 % der Nutzlast, aber nie mehr als 5.000 daN. Wie viel Ladung das abdeckt, hängt von der Reibung darunter ab: Der Boden zählt so viel wie die Wand."),
      blocks: [
        { type: "columns", max: 30, height: 104, source: ["cargo-guidelines-2014"],
          label: x("Cargo a 5,000 daN headboard holds forward on its own, tonnes, by friction factor", "Malli që një faqe 5.000 daN mban vetë përpara, tonë, sipas faktorit të fërkimit", "Ladung, die eine Stirnwand mit 5.000 daN allein nach vorn hält, Tonnen, nach Reibbeiwert"),
          items: [
            { k: dec("0.20"), v: 8.4, n: t("8.4"), alert: true },
            { k: dec("0.30"), v: 10.1, n: t("10.1"), alert: true },
            { k: dec("0.40"), v: 12.7, n: t("12.7") },
            { k: dec("0.50"), v: 16.9, n: t("16.9") },
            { k: dec("0.60"), v: 25.4, n: t("25.4") },
          ] },
        { type: "p", text: x(
          "Sawn wood on plywood gives 0.45; a plastic pallet on plywood 0.2, on grooved aluminium 0.15; a rubber mat 0.6. A floor that is not swept clean, or has frost, ice or snow, may be counted at no more than 0.2, whatever the materials.",
          "Druri i sharruar mbi kompensatë jep 0,45; një paletë plastike mbi kompensatë 0,2, mbi alumin me brazda 0,15; një shtresë gome 0,6. Një dysheme që s'është fshirë, ose ka brymë, akull a borë, nuk mund të llogaritet mbi 0,2, cilatdo qofshin materialet.",
          "Sägeraues Holz auf Sperrholz ergibt 0,45; eine Kunststoffpalette auf Sperrholz 0,2, auf geriffeltem Aluminium 0,15; eine Gummimatte 0,6. Ein Boden, der nicht besenrein ist oder Reif, Eis oder Schnee trägt, darf mit höchstens 0,2 gerechnet werden, gleich welche Materialien.") },
        { type: "callout", reading: true, text: x(
          "A broom and a rubber mat can be worth more than another strap.",
          "Një fshesë dhe një shtresë gome mund të vlejnë më shumë se një rrip tjetër.",
          "Ein Besen und eine Gummimatte können mehr wert sein als ein weiterer Gurt.") },
      ],
      note: x(
        "European Commission (2014), table 1 and Appendix 3 (friction factors from EN 12195-1, Annex B), and section 4.2.2 on rubber mats. Table values are for the headboard alone; above them, more securing is needed. An XL headboard holds 50% of the payload without the cap.",
        "Komisioni Evropian (2014), tabela 1 dhe shtojca 3 (faktorët e fërkimit nga EN 12195-1, shtojca B), dhe pika 4.2.2 për shtresat e gomës. Vlerat e tabelës janë vetëm për faqen; mbi to duhet sigurim shtesë. Një faqe XL mban 50% të ngarkesës, pa kufi.",
        "Europäische Kommission (2014), Tabelle 1 und Anhang 3 (Reibbeiwerte aus EN 12195-1, Anhang B) sowie Abschnitt 4.2.2 zu Gummimatten. Die Tabellenwerte gelten für die Stirnwand allein; darüber braucht es mehr Sicherung. Eine XL-Stirnwand hält 50 % der Nutzlast ohne Obergrenze."),
      source: ["cargo-guidelines-2014"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Four ways", "Katër mënyra", "Vier Wege,"), x("to hold a load", "për ta mbajtur", "Ladung zu halten")],
      lead: x(
        "The guidelines name four methods, and they may be combined: what the vehicle holds by shape, what it holds by contact, and what lashings add. They differ in how much they rely on a strap being tight and on the cargo not giving way.",
        "Udhëzimet përmendin katër metoda, të cilat mund të kombinohen: çfarë mban automjeti me formën, çfarë mban me kontaktin, dhe çfarë shtojnë lidhjet. Ato ndryshojnë në sa mbështeten te një rrip i shtrënguar dhe te malli që nuk lëshon.",
        "Die Leitlinien nennen vier Methoden, die sich kombinieren lassen: was das Fahrzeug durch Form hält, was durch Anlage, und was Zurrmittel hinzufügen. Sie unterscheiden sich darin, wie sehr sie auf einen straffen Gurt und auf nachgebende Ladung angewiesen sind."),
      blocks: [
        { type: "steps", items: [
          { h: x("Locking", "Kyçja", "Verriegeln"), p: x("vehicle and load are shaped to fit, like twist locks: “by far the best method”", "automjeti dhe ngarkesa janë bërë të puthiten, si bravat e kontejnerit: “metoda më e mirë”", "Fahrzeug und Ladung passen formgenau ineinander, wie Twistlocks: „bei weitem die beste Methode“") },
          { h: x("Blocking", "Bllokimi", "Formschluss"), p: x("tight against headboard, walls or bars; blocked as a whole, gaps add up to no more than 15 cm each way", "ngjitur me faqen, muret ose shufrat; kur bllokohet e tëra, boshllëqet bashkë jo më shumë se 15 cm në çdo drejtim", "eng an Stirnwand, Wänden oder Sperrbalken; als Ganzes gesichert, Lücken zusammen höchstens 15 cm je Richtung") },
          { h: x("Direct lashing", "Lidhja e drejtpërdrejtë", "Direktzurren"), p: x("straps tied from the load to the vehicle; they stretch up to 7%, so tension at most half the lashing capacity", "rripa nga malli te automjeti; zgjaten deri 7%, ndaj tendosja të jetë sa gjysma e kapacitetit", "Gurte von der Ladung zum Fahrzeug; sie dehnen sich bis 7 %, also höchstens halbe Zurrkraft vorspannen") },
          { h: x("Top-over lashing", "Lidhja mbi ngarkesë", "Niederzurren"), p: x("straps press the load down for more friction; on soft loads the tension can fall to half on the road", "rripat e shtypin mallin poshtë për më shumë fërkim; mbi mall të butë tendosja mund të bjerë në gjysmë gjatë rrugës", "Gurte drücken die Ladung nach unten für mehr Reibung; bei nachgiebiger Ladung kann die Spannung unterwegs auf die Hälfte fallen") },
        ] },
      ],
      note: x(
        "European Commission (2014), chapter 5; quotes are from the guidelines. Top-over lashing works best with a high friction factor; on loads that give, it calls for re-tightening on the way. The labels of web lashings give LC (lashing capacity) and STF (standard tension force).",
        "Komisioni Evropian (2014), kapitulli 5; citimet janë nga udhëzimet. Lidhja mbi ngarkesë punon më mirë me fërkim të lartë; te malli që lëshon, rripat duhen shtrënguar sërish gjatë rrugës. Etiketat e rripave japin LC (kapacitetin e lidhjes) dhe STF (forcën standarde të tendosjes).",
        "Europäische Kommission (2014), Kapitel 5; Zitate aus den Leitlinien. Niederzurren wirkt am besten bei hoher Reibung; bei nachgiebiger Ladung muss unterwegs nachgespannt werden. Die Etiketten der Gurte nennen LC (Zurrkraft) und STF (Normspannkraft)."),
      source: ["cargo-guidelines-2014"],
    },
    {
      id: "research",
      kicker: x("The calculation", "Llogaritja", "Die Rechnung"),
      title: [x("One crate,", "Një arkë,", "Eine Kiste,"), x("three straps", "tri rripa", "drei Gurte")],
      lead: x(
        "The guidelines work through a case. A wooden crate, 7.8 by 1 by 1 metres, stands on a clean plywood floor of an XL trailer; the friction factor is 0.45. Two straps go over it, each pretensioned to 500 daN, and one spring lashing holds its front. How much cargo does that keep from sliding?",
        "Udhëzimet llogarisin një rast. Një arkë druri, 7,8 me 1 me 1 metër, qëndron mbi dyshemenë e pastër prej kompensate të një rimorkioje XL; faktori i fërkimit është 0,45. Dy rripa kalojnë mbi të, secili i tendosur 500 daN, dhe një lidhje në formë laku mban pjesën e përparme. Sa mall mbahet kështu pa rrëshqitur?",
        "Die Leitlinien rechnen einen Fall durch. Eine Holzkiste, 7,8 mal 1 mal 1 Meter, steht auf sauberem Sperrholzboden eines XL-Aufliegers; der Reibbeiwert ist 0,45. Zwei Gurte gehen darüber, je mit 500 daN vorgespannt, und eine Schlingenzurrung hält die Front. Wie viel Ladung bleibt so gegen Rutschen gesichert?"),
      blocks: [
        { type: "example", label: x("Worked example from the EU guidelines (example 1)", "Shembull i llogaritur nga udhëzimet e BE-së (shembulli 1)", "Rechenbeispiel aus den EU-Leitlinien (Beispiel 1)"),
          rows: [
            { k: x("Two straps over, sideways", "Dy rripa sipër, anash", "Zwei Gurte, seitlich"), v: x("13.7 t", "13,7 t", "13,7 t") },
            { k: x("Two straps over, forward", "Dy rripa sipër, përpara", "Zwei Gurte, nach vorn"), v: x("1.7 t", "1,7 t", "1,7 t") },
            { k: x("Spring lashing, forward", "Lidhja me lak, përpara", "Schlingenzurrung, nach vorn"), v: x("7.5 t", "7,5 t", "7,5 t") },
            { k: x("Together, forward", "Bashkë, përpara", "Zusammen, nach vorn"), v: x("1.7 + 7.5 = 9.2 t", "1,7 + 7,5 = 9,2 t", "1,7 + 7,5 = 9,2 t") },
          ],
          text: x(
            "The same two straps that hold 13.7 tonnes sideways hold only 1.7 forward, because the forward force is larger and the safety margin wider. The spring lashing at the front does most of the work there: the crate is secured up to 9.2 tonnes.",
            "Të njëjtët dy rripa që mbajnë 13,7 tonë anash mbajnë vetëm 1,7 përpara, sepse forca përpara është më e madhe dhe rezerva e sigurisë më e gjerë. Lidhja me lak përpara bën pjesën më të madhe të punës: arka është e siguruar deri në 9,2 tonë.",
            "Dieselben zwei Gurte, die 13,7 Tonnen seitlich halten, halten nach vorn nur 1,7, weil die Kraft nach vorn größer und der Sicherheitsfaktor höher ist. Die Schlingenzurrung vorn leistet dort die meiste Arbeit: Die Kiste ist bis 9,2 Tonnen gesichert.") },
        { type: "callout", reading: true, text: x(
          "Straps over the top hold a load against the bend, much less against the brake.",
          "Rripat sipër e mbajnë mallin në kthesë, shumë më pak në frenim.",
          "Gurte über die Ladung halten gegen die Kurve, viel weniger gegen das Bremsen.") },
      ],
      note: x(
        "European Commission (2014), section 6.1, after EN 12195-1:2010; lashings LC 2,000 daN, top-over angle about 55°, safety factor 1.25 forward and 1.1 sideways. The box is stable against tipping. A real load needs its own calculation; the figures hold only for this case.",
        "Komisioni Evropian (2014), pika 6.1, sipas EN 12195-1:2010; rripat LC 2.000 daN, këndi i rripave sipër rreth 55°, faktori i sigurisë 1,25 përpara dhe 1,1 anash. Arka është e qëndrueshme ndaj përmbysjes. Një ngarkesë e vërtetë do llogaritjen e vet; shifrat vlejnë vetëm për këtë rast.",
        "Europäische Kommission (2014), Abschnitt 6.1, nach EN 12195-1:2010; Zurrmittel LC 2.000 daN, Winkel der Niederzurrung etwa 55°, Sicherheitsfaktor 1,25 nach vorn und 1,1 seitlich. Die Kiste ist kippstabil. Eine echte Ladung braucht ihre eigene Rechnung; die Zahlen gelten nur für diesen Fall."),
      source: ["cargo-guidelines-2014"],
    },
    {
      id: "measure",
      kicker: x("Who answers and who checks", "Kush përgjigjet dhe kush kontrollon", "Wer einsteht und wer prüft"),
      title: [x("Duty", "Detyra", "Pflicht"), x("and inspection", "dhe kontrolli", "und Kontrolle")],
      lead: x(
        "In Germany the law shares the duty; the roadside check follows an EU directive. The guidelines add a chain of tasks: planning gives the cargo's mass and centre of gravity, loading follows a securing plan, the driver looks before leaving and checks on the way.",
        "Në Gjermani detyrën e ndan ligji; kontrolli rrugor ndjek një direktivë të BE-së. Udhëzimet shtojnë një zinxhir detyrash: planifikimi jep masën dhe qendrën e rëndesës së mallit, ngarkimi ndjek një plan sigurimi, shoferi shikon para nisjes dhe kontrollon gjatë rrugës.",
        "In Deutschland teilt das Gesetz die Pflicht; die Straßenkontrolle folgt einer EU-Richtlinie. Die Leitlinien ergänzen eine Aufgabenkette: Die Planung nennt Masse und Schwerpunkt, die Verladung folgt einem Sicherungsplan, der Fahrer sieht vor der Abfahrt nach und prüft unterwegs."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("The shipper", "Dërguesi", "Der Absender"), p: x("loads, stows and fastens the goods safe for transport, unless agreed or customary otherwise (§ 412 HGB)", "e ngarkon, e vendos dhe e fikson mallin të sigurt për transport, përveç kur është rënë dakord ndryshe (§ 412 HGB)", "lädt, staut und befestigt das Gut beförderungssicher, soweit nichts anderes vereinbart oder üblich ist (§ 412 HGB)") },
          { h: x("The carrier", "Transportuesi", "Der Frachtführer"), p: x("ensures the loading is safe for the vehicle's operation (§ 412 HGB)", "kujdeset që ngarkimi të jetë i sigurt për funksionimin e automjetit (§ 412 HGB)", "sorgt für die betriebssichere Verladung (§ 412 HGB)") },
          { h: x("The driver", "Shoferi", "Der Fahrer"), p: x("makes sure vehicle and load comply and the load does not impair safety (§ 23 StVO)", "siguron që automjeti dhe ngarkesa të jenë sipas rregullave dhe ngarkesa të mos cenojë sigurinë (§ 23 StVO)", "sorgt dafür, dass Fahrzeug und Ladung vorschriftsmäßig sind und die Sicherheit nicht leidet (§ 23 StVO)") },
          { h: x("The standard", "Standardi", "Der Maßstab"), p: x("the load must not slip, fall or roll even in a full brake or a sudden swerve; recognised technical rules apply (§ 22 StVO)", "ngarkesa nuk duhet të rrëshqasë, bjerë a rrokulliset as në frenim të plotë a shmangie të papritur; vlejnë rregullat e njohura teknike (§ 22 StVO)", "die Ladung darf selbst bei Vollbremsung oder plötzlicher Ausweichbewegung nicht verrutschen, umfallen oder rollen (§ 22 StVO)") },
          { h: x("The roadside check", "Kontrolli rrugor", "Die Straßenkontrolle"), p: x("at least 5% of vehicles covered, each year EU-wide; deficiencies minor, major or dangerous; major and dangerous fixed before driving on", "të paktën 5% e automjeteve të përfshira, çdo vit në BE; mangësi të lehta, të rënda ose të rrezikshme; të rëndat dhe të rrezikshmet ndreqen para se të vazhdohet", "mindestens 5 % der erfassten Fahrzeuge jährlich EU-weit; Mängel gering, erheblich oder gefährlich; erhebliche und gefährliche vor der Weiterfahrt behoben") },
        ] },
        { type: "callout", reading: true, text: x(
          "The law names three parties. The load does not care which one forgot.",
          "Ligji përmend tri palë. Ngarkesës nuk i intereson cila harroi.",
          "Das Gesetz nennt drei Beteiligte. Der Ladung ist egal, wer es vergaß.") },
      ],
      note: x(
        "§§ 22, 23 StVO, § 412 HGB, in the editors' summary; Directive 2014/47/EU, arts. 5, 13, 14 and Annex III; the 5% is of all registered buses, and trucks and trailers over 3.5 t. A totally unsecured load is a dangerous deficiency.",
        "§§ 22, 23 StVO, § 412 HGB, në përmbledhjen e redaksisë; Direktiva 2014/47/BE, nenet 5, 13, 14 dhe shtojca III; 5% llogaritet mbi autobusët, dhe kamionët e rimorkiot mbi 3,5 t, të regjistruar. Një ngarkesë krejt e pasiguruar është mangësi e rrezikshme.",
        "§§ 22, 23 StVO, § 412 HGB, in der Zusammenfassung der Redaktion; Richtlinie 2014/47/EU, Art. 5, 13, 14 und Anhang III; die 5 % beziehen sich auf alle zugelassenen Busse sowie Lkw und Anhänger über 3,5 t. Völlig ungesicherte Ladung ist ein gefährlicher Mangel."),
      source: ["cargo-hgb-412", "cargo-stvo-22-23", "cargo-directive-2014-47", "cargo-guidelines-2014"],
    },
    {
      id: "tool", tool: "/tools/damage-control/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The departure", "Kontrolli", "Die Abfahrts-"), x("check", "para nisjes", "kontrolle")],
      lead: x(
        "Six lines, signed before the doors close. Damage Control logs every damaged unit with the stage where it was found, from receiving to handover, and its cause; “Load securing” is one of the causes, with the advice to make securing the last step of loading, with a photo.",
        "Gjashtë rreshta, të nënshkruar para se të mbyllen dyert. Damage Control regjistron çdo njësi të dëmtuar me fazën ku u gjet, nga pranimi te dorëzimi, dhe shkakun; “Load securing” është një nga shkaqet, me këshillën që sigurimi të jetë hapi i fundit i ngarkimit, me foto.",
        "Sechs Zeilen, unterschrieben, bevor die Türen schließen. Damage Control erfasst jede beschädigte Einheit mit der Stufe, auf der sie gefunden wurde, vom Wareneingang bis zur Übergabe, und ihre Ursache; „Load securing“ ist eine davon, mit dem Rat, Sicherung zum letzten Schritt der Verladung zu machen, mit Foto."),
      blocks: [
        { type: "form", items: [
          { h: x("The cargo", "Malli", "Die Ladung"), hint: x("mass of each unit, centre of gravity if not in the middle, what may not be stacked", "masa e çdo njësie, qendra e rëndesës nëse s'është në mes, çfarë nuk mbivendoset", "Masse jeder Einheit, Schwerpunkt, wenn nicht mittig, was nicht gestapelt werden darf") },
          { h: x("The floor", "Dyshemeja", "Der Boden"), hint: x("swept clean, dry, no ice; mats where the plan says", "e fshirë, e thatë, pa akull; shtresa aty ku thotë plani", "besenrein, trocken, eisfrei; Matten, wo der Plan sie vorsieht") },
          { h: x("The gaps", "Boshllëqet", "Die Lücken"), hint: x("tight to the headboard; gaps filled, no more than 15 cm in total", "ngjitur me faqen; boshllëqet të mbushura, jo më shumë se 15 cm gjithsej", "eng an der Stirnwand; Lücken gefüllt, insgesamt höchstens 15 cm") },
          { h: x("The lashings", "Rripat", "Die Gurte"), hint: x("number as planned, label readable, no cuts, edges protected", "numri sipas planit, etiketa e lexueshme, pa prerje, qoshet të mbrojtura", "Anzahl wie geplant, Etikett lesbar, keine Schnitte, Kanten geschützt") },
          { h: x("The re-check", "Rikontrolli", "Die Nachkontrolle"), hint: x("when and where the driver checks again, soft loads first", "kur dhe ku kontrollon sërish shoferi, malli i butë i pari", "wann und wo der Fahrer wieder prüft, nachgiebige Ladung zuerst") },
          { h: x("Signatures", "Nënshkrimet", "Unterschriften"), hint: x("loader and driver, time, a photo of the secured load", "ngarkuesi dhe shoferi, ora, një foto e ngarkesës së siguruar", "Verlader und Fahrer, Uhrzeit, ein Foto der gesicherten Ladung") },
        ] },
      ],
      note: x(
        "The check is the editors' proposal, built on the chain of tasks and the figures of the EU guidelines (2014). It has not been tested and does not replace a securing plan or a calculation under EN 12195-1. Damage Control is a log, not a calculator.",
        "Kontrolli është propozim i redaksisë, i ndërtuar mbi zinxhirin e detyrave dhe shifrat e udhëzimeve të BE-së (2014). Nuk është provuar dhe nuk zëvendëson një plan sigurimi ose një llogaritje sipas EN 12195-1. Damage Control është regjistër, jo makinë llogaritëse.",
        "Die Kontrolle ist ein Vorschlag der Redaktion, gestützt auf die Aufgabenkette und die Zahlen der EU-Leitlinien (2014). Sie ist nicht geprüft und ersetzt weder Sicherungsplan noch Berechnung nach EN 12195-1. Damage Control ist ein Protokoll, kein Rechner."),
      source: ["cargo-guidelines-2014"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
