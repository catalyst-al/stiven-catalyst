// Management Review, No. 138: Survivorship bias, the data that is missing: funds that merged away and took their record
// with them, how the error grows with the length of the window, how it changes the lessons drawn, the right denominator
// for survival, and a card for any number built only from those still there. Block: KPI. Facts and their sources:
// docs/revista/management-review-nr-138.md. Read in full: Elton, Gruber & Blake (NYU Stern working paper FD-94-27,
// revised March 1995, a scan read with text recognition; the 1996 Review of Financial Studies version was not read),
// Carhart, Carpenter, Lynch & Musto (2002, the published Review of Financial Studies article), Eurostat's Statistics
// Explained page "Business demography statistics" (data from October 2026) and the bd_size table (EU, 2024).
// Wald's 1943 memorandum on aircraft (DTIC, 403), Brown et al. (1992) and Denrell (2003) could not be opened in full;
// they are not used and the bomber story is not retold. Small numbers are No. 128, regression to the mean No. 82,
// who writes online ratings No. 108, why people leave No. 14.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 138,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Survivorship bias:", "Paragjykimi i mbijetuesve:", "Survivorship Bias:"), x("the data that is missing", "të dhënat që mungojnë", "die fehlenden Daten")],
  sub: x(
    "Funds that merged away with their record, an error that grows with the window, lessons that turn around once the missing are back, the right denominator for survival, and a card for any number built from those still there.",
    "Fonde që u shkrinë bashkë me historinë e tyre, një gabim që rritet me dritaren, mësime që përmbysen kur të munguarit kthehen, emëruesi i duhur për mbijetesën, dhe një kartë për çdo shifër të ndërtuar nga ata që kanë mbetur.",
    "Fonds, die samt ihrer Bilanz verschwanden, ein Fehler, der mit dem Zeitfenster wächst, Lehren, die kippen, wenn die Fehlenden zurück sind, der richtige Nenner für das Überleben, und eine Karte für jede Zahl aus den Verbliebenen."),
  seo: x(
    "Survivorship bias in management numbers: funds that vanished, how the error grows with time, the right denominator, and a card to find who is missing.",
    "Paragjykimi i mbijetuesve në shifrat e menaxhimit: fonde që u zhdukën, si rritet gabimi, emëruesi i duhur dhe një kartë për të gjetur kush mungon.",
    "Survivorship Bias in Managementzahlen: verschwundene Fonds, wie der Fehler wächst, der richtige Nenner und eine Karte, um die Fehlenden zu finden."),
  feature: x(
    "A number built only from those still there looks better than the truth. Of 2,071 US equity funds tracked from 1962 to 1995, 725 had vanished by the end, and the vanished had done worse by about 4% a year. Issue 138 shows how such records disappear, how the error grows with the window, how it turns lessons around, how to count survival with the right denominator, and ends with a card for any number built from survivors.",
    "Një shifër e ndërtuar vetëm nga ata që kanë mbetur duket më e mirë se e vërteta. Nga 2.071 fonde aksionesh në SHBA, të ndjekura nga 1962 deri në 1995, 725 ishin zhdukur në fund, dhe të zhdukurit kishin dalë rreth 4% në vit më keq. Numri 138 tregon si zhduken këto histori, si rritet gabimi me dritaren, si i përmbys mësimet, si numërohet mbijetesa me emëruesin e duhur, dhe mbyllet me një kartë për çdo shifër nga mbijetuesit.",
    "Eine Zahl nur aus den Verbliebenen sieht besser aus als die Wahrheit. Von 2.071 US-Aktienfonds, verfolgt von 1962 bis 1995, waren am Ende 725 verschwunden, und sie hatten rund 4 % im Jahr schlechter abgeschnitten. Ausgabe 138 zeigt, wie solche Bilanzen verschwinden, wie der Fehler mit dem Zeitfenster wächst, wie er Lehren umkehrt, wie man Überleben richtig zählt, und endet mit einer Karte."),
  figure: { n: "725", by: "Carhart et al., 2002", t: x(
    "of 2,071 US equity funds tracked from 1962 had disappeared by the end of 1995, most of them merged into other funds or closed.",
    "nga 2.071 fonde aksionesh në SHBA, të ndjekura që nga 1962, ishin zhdukur deri në fund të 1995-ës, shumica të shkrira në fonde të tjera ose të mbyllura.",
    "von 2.071 seit 1962 verfolgten US-Aktienfonds waren bis Ende 1995 verschwunden, die meisten in andere Fonds verschmolzen oder geschlossen.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Funds that merged away", "Fondet që u shkrinë", "Fonds, die verschwanden") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Follow every fund", "Ndiq çdo fond", "Jedem Fonds folgen") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Who is missing from the number", "Kush mungon te shifra", "Wer in der Zahl fehlt") },
  ],
  sources: ["surv-elton-1995", "surv-carhart-2002", "surv-eurostat-2026", "surv-eurostat-bd"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Many management numbers count only who is still there: today's customers, current staff, the sites still open, the projects that finished. Those who left took their figures with them. This issue asks how much that flatters the number, and how to put the missing back.",
        "Shumë shifra menaxhimi numërojnë vetëm ata që janë ende aty: klientët e sotëm, stafi aktual, njësitë ende të hapura, projektet që përfunduan. Ata që ikën i morën shifrat me vete. Ky numër pyet sa e zbukuron kjo shifrën dhe si i kthejmë të munguarit.",
        "Viele Managementzahlen zählen nur, wer noch da ist: heutige Kunden, aktuelles Personal, noch offene Standorte, abgeschlossene Projekte. Wer ging, nahm seine Zahlen mit. Diese Ausgabe fragt, wie sehr das die Zahl schönt und wie man die Fehlenden zurückholt."),
      body: x(
        "The story is about mutual funds whose poor records vanished through mergers. The numbers show how the error grows with the length of the window. The model separates two ways of losing the missing and shows how a lesson changes. The research follows every fund and finds the ranking turned around. The measure counts business survival with the right denominator. A card for any number built from survivors closes the issue.",
        "Historia flet për fonde investimi, historia e dobët e të cilëve u zhduk përmes shkrirjeve. Shifrat tregojnë si rritet gabimi me gjatësinë e dritares. Modeli ndan dy mënyra si humbasin të munguarit dhe tregon si ndryshon një mësim. Kërkimi ndjek çdo fond dhe e gjen renditjen të përmbysur. Matja numëron mbijetesën e ndërmarrjeve me emëruesin e duhur. Një kartë për çdo shifër nga mbijetuesit e mbyll numrin.",
        "Die Geschichte handelt von Investmentfonds, deren schwache Bilanz durch Fusionen verschwand. Die Zahlen zeigen, wie der Fehler mit dem Zeitfenster wächst. Das Modell trennt zwei Arten, die Fehlenden zu verlieren, und zeigt, wie eine Lehre kippt. Die Forschung folgt jedem Fonds und findet die Rangfolge umgedreht. Die Messung zählt Unternehmensüberleben mit dem richtigen Nenner. Eine Karte schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Funds that", "Fondet që", "Fonds, die"), x("merged away", "u shkrinë", "verschwanden")],
      lead: x(
        "Edwin Elton, Martin Gruber and Christopher Blake took the US stock funds listed in a 1977 directory and followed the 207 larger ones to the end of 1993. They found every one: none simply dissolved. The ones that left the lists had been merged into other funds, often of the same company.",
        "Edwin Elton, Martin Gruber dhe Christopher Blake morën fondet amerikane të aksioneve të listuara në një katalog të 1977-ës dhe ndoqën 207 më të mëdhatë deri në fund të 1993-shit. I gjetën të gjitha: asnjë nuk u shpërbë thjesht. Ato që dolën nga listat ishin shkrirë në fonde të tjera, shpesh të së njëjtës kompani.",
        "Edwin Elton, Martin Gruber und Christopher Blake nahmen die US-Aktienfonds aus einem Verzeichnis von 1977 und verfolgten die 207 größeren bis Ende 1993. Sie fanden alle: Keiner löste sich einfach auf. Wer aus den Listen fiel, war in einen anderen Fonds verschmolzen worden, oft derselben Gesellschaft."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pcd("-3.6"), t: x("a year: the merged funds' excess return in the three years before the merger", "në vit: kthimi shtesë i fondeve të shkrira në tre vitet para shkrirjes", "pro Jahr: Überrendite der verschmolzenen Fonds in den drei Jahren davor") },
          { n: pcd("+1.7"), t: x("a year: the funds they were merged into, over the same years", "në vit: fondet ku u shkrinë, në të njëjtat vite", "pro Jahr: die aufnehmenden Fonds im selben Zeitraum") },
        ] },
        { type: "p", text: x(
          "About 2.3% of the funds merged each year; 42 of the 207 had merged by 1993. The authors note the effect: the company keeps earning fees on the money, while the weak record is deleted from most printed and computer databases.",
          "Rreth 2,3% e fondeve shkriheshin çdo vit; 42 nga 207 ishin shkrirë deri në 1993. Autorët e shënojnë efektin: kompania vazhdon të fitojë tarifa mbi paratë, ndërsa historia e dobët fshihet nga shumica e bazave të të dhënave, të shtypura e kompjuterike.",
          "Rund 2,3 % der Fonds wurden jedes Jahr verschmolzen; von den 207 waren es bis 1993 42. Die Autoren benennen die Wirkung: Die Gesellschaft verdient weiter Gebühren auf das Geld, während die schwache Bilanz aus den meisten gedruckten und digitalen Datenbanken verschwindet.") },
        { type: "callout", reading: true, text: x(
          "Nobody had to hide anything. The list was simply made of those still standing, and the record left with the rest.",
          "Askush nuk kishte nevojë të fshihte gjë. Lista thjesht përbëhej nga ata që ishin ende në këmbë, dhe historia iku me të tjerët.",
          "Niemand musste etwas verbergen. Die Liste bestand einfach aus denen, die noch standen, und die Bilanz ging mit den anderen.") },
      ],
      note: x(
        "Elton, Gruber & Blake, NYU Stern working paper FD-94-27 (revised March 1995), published in the Review of Financial Studies in 1996. Excess return is alpha from the authors' three-index model, annualised; the 207 funds had at least $15 million in 1976.",
        "Elton, Gruber & Blake, NYU Stern, punim pune FD-94-27 (rishikuar në mars 1995), botuar në Review of Financial Studies në 1996. Kthimi shtesë është alfa nga modeli me tre indekse i autorëve, në vit; 207 fondet kishin të paktën 15 milionë dollarë në 1976.",
        "Elton, Gruber & Blake, NYU Stern, Working Paper FD-94-27 (überarbeitet März 1995), erschienen 1996 in der Review of Financial Studies. Überrendite ist das Alpha aus dem Drei-Index-Modell der Autoren, pro Jahr; die 207 Fonds hatten 1976 mindestens 15 Mio. Dollar."),
      source: ["surv-elton-1995"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The longer the window,", "Sa më e gjatë dritarja,", "Je länger das Fenster,"), x("the bigger the error", "aq më i madh gabimi", "desto größer der Fehler")],
      lead: x(
        "Mark Carhart, Jennifer Carpenter, Anthony Lynch and David Musto built a list of every known US diversified equity fund from 1962 to 1995: 2,071 funds. Then they asked what a researcher would get from the survivors only, for every possible window.",
        "Mark Carhart, Jennifer Carpenter, Anthony Lynch dhe David Musto ndërtuan një listë të çdo fondi të njohur amerikan të aksioneve të diversifikuara nga 1962 deri në 1995: 2.071 fonde. Pastaj pyetën çfarë do të merrte një studiues vetëm nga mbijetuesit, për çdo dritare të mundshme.",
        "Mark Carhart, Jennifer Carpenter, Anthony Lynch und David Musto erfassten jeden bekannten diversifizierten US-Aktienfonds von 1962 bis 1995: 2.071 Fonds. Dann fragten sie, was ein Forscher nur aus den Überlebenden erhielte, für jedes mögliche Zeitfenster."),
      blocks: [
        { type: "columns", max: 1.2, height: 120, source: ["surv-carhart-2002"],
          label: x("Overstatement of the average yearly return when only survivors are kept, in percentage points, by window length (1962–1995)", "Mbivlerësimi i kthimit mesatar vjetor kur mbahen vetëm mbijetuesit, në pikë përqindjeje, sipas gjatësisë së dritares (1962–1995)", "Überschätzung der mittleren Jahresrendite, wenn nur Überlebende bleiben, in Prozentpunkten, nach Fensterlänge (1962–1995)"),
          items: [
            { k: x("1 year", "1 vit", "1 Jahr"), v: 0.07, n: dec("0.07") },
            { k: x("5 years", "5 vite", "5 Jahre"), v: 0.37, n: dec("0.37") },
            { k: x("10 years", "10 vite", "10 Jahre"), v: 0.66, n: dec("0.66") },
            { k: x("15 years", "15 vite", "15 Jahre"), v: 0.85, n: dec("0.85") },
            { k: x("20 years", "20 vite", "20 Jahre"), v: 0.94, n: dec("0.94"), alert: true },
          ] },
        { type: "p", text: x(
          "On average 3.6% of the funds disappeared each year: 2.2% through mergers, 1.0% through closure. Those that disappeared had done worse than survivors by about 4% a year, and the closed ones worst of all. Over 15 years or more, the authors put the error at about one point a year.",
          "Mesatarisht 3,6% e fondeve zhdukeshin çdo vit: 2,2% përmes shkrirjeve, 1,0% përmes mbylljes. Ato që u zhdukën kishin dalë rreth 4% në vit më keq se mbijetuesit, dhe të mbyllurat më keq nga të gjitha. Për 15 vite e më shumë, autorët e vlerësojnë gabimin rreth një pikë në vit.",
          "Im Schnitt verschwanden jedes Jahr 3,6 % der Fonds: 2,2 % durch Fusion, 1,0 % durch Schließung. Die Verschwundenen hatten rund 4 % im Jahr schlechter abgeschnitten als die Überlebenden, die geschlossenen am schlechtesten. Ab 15 Jahren veranschlagen die Autoren den Fehler auf etwa einen Punkt pro Jahr.") },
        { type: "callout", reading: true, text: x(
          "One year of survivors barely lies. Twenty years of survivors tells a different story, because twenty years of losers have left.",
          "Një vit mbijetuesish mezi gënjen. Njëzet vite mbijetuesish tregojnë tjetër histori, sepse kanë ikur njëzet vite humbësish.",
          "Ein Jahr Überlebende lügt kaum. Zwanzig Jahre Überlebende erzählen etwas anderes, weil zwanzig Jahre Verlierer gegangen sind.") },
      ],
      note: x(
        "Carhart, Carpenter, Lynch & Musto (2002), Review of Financial Studies, Tables 1 and 3: averages of all possible windows in the data, returns compared with funds of the same objective. The 1.0 point holds for 15 years or more.",
        "Carhart, Carpenter, Lynch & Musto (2002), Review of Financial Studies, tabelat 1 dhe 3: mesatare e të gjitha dritareve të mundshme në të dhëna, kthimet krahasuar me fondet me të njëjtin objektiv. Pika 1,0 vlen për 15 vite e më shumë.",
        "Carhart, Carpenter, Lynch & Musto (2002), Review of Financial Studies, Tabellen 1 und 3: Mittel aller möglichen Fenster in den Daten, Renditen im Vergleich zu Fonds mit gleichem Anlageziel. Der eine Punkt gilt ab 15 Jahren."),
      source: ["surv-carhart-2002"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Two ways", "Dy mënyra", "Zwei Wege,"), x("to lose the missing", "për të humbur të munguarit", "die Fehlenden zu verlieren")],
      lead: x(
        "The same paper names two ways the missing drop out. Both keep only the units that lasted, and both tilt every comparison drawn from the data, not only the average.",
        "I njëjti punim emërton dy mënyra si bien jashtë të munguarit. Të dyja mbajnë vetëm njësitë që zgjatën, dhe të dyja e anojnë çdo krahasim të nxjerrë nga të dhënat, jo vetëm mesataren.",
        "Dieselbe Studie nennt zwei Wege, auf denen die Fehlenden herausfallen. Beide behalten nur die Einheiten, die durchhielten, und beide verzerren jeden Vergleich aus den Daten, nicht nur den Durchschnitt."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("End of the window", "Fundi i dritares", "Ende des Fensters"), p: x("only those still there on the last day count: today's list, read backwards", "numërohen vetëm ata që janë aty ditën e fundit: lista e sotme, e lexuar mbrapsht", "nur wer am letzten Tag noch da ist, zählt: die heutige Liste, rückwärts gelesen") },
          { h: x("A period after", "Një periudhë më pas", "Eine Frist danach"), p: x("a unit counts only if it lasts some years after the date studied", "një njësi numërohet vetëm nëse zgjat disa vite pas datës së studiuar", "eine Einheit zählt nur, wenn sie Jahre nach dem Stichtag noch besteht") },
          { h: x("Grows with time", "Rritet me kohën", "Wächst mit der Zeit"), p: x("the longer the history kept, the more losers are left out", "sa më e gjatë historia e ruajtur, aq më shumë humbës lihen jashtë", "je länger die Historie, desto mehr Verlierer fehlen") },
          { h: x("Wrong lessons", "Mësime të gabuara", "Falsche Lehren"), p: x("whatever made units fail looks harmless among the survivors", "çfarëdo që i bëri njësitë të dështonin duket e padëmshme te mbijetuesit", "was Einheiten scheitern ließ, wirkt bei den Überlebenden harmlos") },
        ] },
        { type: "p", text: x(
          "An example: across all funds, each extra point of yearly costs went with about 1.15 points less return. Among funds that lasted five more years, the link fell to 0.44, less than half. High-cost funds that did badly had already left.",
          "Një shembull: te të gjitha fondet, çdo pikë shtesë kostoje vjetore shoqërohej me rreth 1,15 pikë më pak kthim. Te fondet që zgjatën edhe pesë vite, lidhja ra në 0,44, më pak se gjysma. Fondet me kosto të lartë që shkuan keq kishin ikur tashmë.",
          "Ein Beispiel: Über alle Fonds ging jeder zusätzliche Punkt Jahreskosten mit rund 1,15 Punkten weniger Rendite einher. Bei Fonds, die noch fünf Jahre bestanden, fiel der Zusammenhang auf 0,44, weniger als die Hälfte. Teure Fonds mit schwachen Ergebnissen waren schon weg.") },
      ],
      note: x(
        "Carhart et al. (2002), Table 5, multiple regression. The editors could not open Abraham Wald's 1943 memorandum on aircraft damage and do not retell the bomber story. Small numbers are No. 128, regression to the mean No. 82, who writes online ratings No. 108.",
        "Carhart et al. (2002), tabela 5, regresion i shumëfishtë. Redaksia nuk arriti ta hapë memorandumin e Abraham Wald-it të 1943-shit për dëmtimet e avionëve dhe nuk e ritregon historinë e bombarduesve. Numrat e vegjël janë te Nr. 128, kthimi drejt mesatares te Nr. 82, kush shkruan vlerësime online te Nr. 108.",
        "Carhart et al. (2002), Tabelle 5, multiple Regression. Die Redaktion konnte Abraham Walds Memorandum von 1943 zu Flugzeugschäden nicht öffnen und erzählt die Bomber-Geschichte nicht nach. Kleine Zahlen stehen in Nr. 128, Regression zur Mitte in Nr. 82, wer Online-Bewertungen schreibt, in Nr. 108."),
      source: ["surv-carhart-2002"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Follow", "Ndiq", "Jedem Fonds"), x("every fund", "çdo fond", "folgen")],
      lead: x(
        "Elton, Gruber and Blake compared the funds that lasted with all the funds, the merged ones included. Among survivors only, the average fund roughly matched its benchmark; counting the merged too, it lost about one point a year. The rankings moved as well.",
        "Elton, Gruber dhe Blake krahasuan fondet që zgjatën me të gjitha fondet, përfshirë ato të shkrira. Vetëm te mbijetuesit, fondi mesatar pothuajse barazonte pikën e krahasimit; duke numëruar edhe të shkrirat, humbiste rreth një pikë në vit. U lëvizën edhe renditjet.",
        "Elton, Gruber und Blake verglichen die verbliebenen Fonds mit allen Fonds, die verschmolzenen eingeschlossen. Nur unter Überlebenden lag der Durchschnittsfonds etwa gleichauf mit seiner Benchmark; mit den verschmolzenen verlor er rund einen Punkt im Jahr. Auch die Rangfolgen verschoben sich."),
      blocks: [
        { type: "dumbbell", from: x("Survivors only", "Vetëm mbijetuesit", "Nur Überlebende"), to: x("All funds", "Të gjitha fondet", "Alle Fonds"), min: -1.2, max: 0.8, rowH: 24, source: ["surv-elton-1995"],
          label: x("Yearly excess return by group of funds, in percentage points, survivors only and all funds (1977–1993)", "Kthimi shtesë vjetor sipas grupit të fondeve, në pikë përqindjeje, vetëm mbijetuesit dhe të gjitha fondet (1977–1993)", "Jährliche Überrendite nach Fondsgruppe, in Prozentpunkten, nur Überlebende und alle Fonds (1977–1993)"),
          rows: [
            { k: x("Max. capital gain", "Fitim maksimal", "Max. Kapitalgewinn"), a: 0.720, an: dec("0.72"), b: -0.341, bn: dec("-0.34") },
            { k: x("Growth", "Rritje", "Wachstum"), a: 0.680, an: dec("0.68"), b: -0.655, bn: dec("-0.66"), alert: true },
            { k: x("Growth & income", "Rritje e të ardhura", "Wachstum & Ertrag"), a: -0.649, an: dec("-0.65"), b: -1.049, bn: dec("-1.05") },
            { k: x("Smallest tenth", "Dhjeta më e vogël", "Kleinstes Zehntel"), a: -0.342, an: dec("-0.34"), b: -0.718, bn: dec("-0.72") },
            { k: x("Largest tenth", "Dhjeta më e madhe", "Größtes Zehntel"), a: -0.394, an: dec("-0.39"), b: -0.308, bn: dec("-0.31") },
          ] },
        { type: "p", text: x(
          "Among survivors, growth funds seemed to beat the market and small funds matched large ones. With every fund counted, all groups fell below zero, growth took the biggest cut, and small funds did more than twice as badly as large ones. Following the money into the merged funds gave a gap of 0.77 points a year.",
          "Te mbijetuesit, fondet e rritjes dukej se e mundnin tregun dhe të voglat barazonin të mëdhatë. Me çdo fond të numëruar, të gjitha grupet ranë nën zero, rritja pësoi korrigjimin më të madh, dhe fondet e vogla dolën më shumë se dyfish më keq se të mëdhatë. Ndjekja e parave në fondet pritëse dha një diferencë prej 0,77 pikësh në vit.",
          "Unter Überlebenden schienen Wachstumsfonds den Markt zu schlagen, kleine so gut wie große. Mit allen Fonds fielen alle Gruppen unter null, Wachstum verlor am meisten, und kleine Fonds schnitten mehr als doppelt so schlecht ab wie große. Folgt man dem Geld in die aufnehmenden Fonds, bleiben 0,77 Punkte im Jahr.") },
        { type: "callout", reading: true, text: x(
          "The missing do not only lower the average. They decide which group looks best.",
          "Të munguarit nuk e ulin vetëm mesataren. Ata vendosin cili grup duket më i miri.",
          "Die Fehlenden senken nicht nur den Durchschnitt. Sie entscheiden, welche Gruppe am besten aussieht.") },
      ],
      note: x(
        "Elton, Gruber & Blake (1995), Tables 2, 9 and 10: alphas from the three-index model, funds with at least $15 million at the end of 1976, groups as of that date. Over the whole sample the gap was 0.91 points a year.",
        "Elton, Gruber & Blake (1995), tabelat 2, 9 dhe 10: alfa nga modeli me tre indekse, fonde me të paktën 15 milionë dollarë në fund të 1976-ës, grupet sipas asaj date. Për gjithë kampionin diferenca ishte 0,91 pikë në vit.",
        "Elton, Gruber & Blake (1995), Tabellen 2, 9 und 10: Alphas aus dem Drei-Index-Modell, Fonds mit mindestens 15 Mio. Dollar Ende 1976, Gruppen nach diesem Stichtag. Über die ganze Stichprobe lag die Lücke bei 0,91 Punkten im Jahr."),
      source: ["surv-elton-1995"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Count from", "Numëro nga", "Ab der Geburt"), x("the start", "fillimi", "zählen")],
      lead: x(
        "Eurostat follows every enterprise born in a year through national business registers. The survival rate divides those still active after one, two or three years by all the births of that year, not by those still around today.",
        "Eurostat ndjek çdo ndërmarrje të lindur në një vit përmes regjistrave kombëtarë të biznesit. Shkalla e mbijetesës pjesëton ato ende aktive pas një, dy ose tre vitesh me të gjitha lindjet e atij viti, jo me ato që janë ende sot.",
        "Eurostat verfolgt jedes in einem Jahr gegründete Unternehmen über die nationalen Unternehmensregister. Die Überlebensrate teilt die nach ein, zwei oder drei Jahren noch Aktiven durch alle Gründungen jenes Jahres, nicht durch die heute noch Bestehenden."),
      blocks: [
        { type: "columns", max: 100, height: 120, source: ["surv-eurostat-bd"],
          label: x("Share of EU enterprises still active in 2024, by years since birth (%)", "Pjesa e ndërmarrjeve të BE-së ende aktive në 2024, sipas viteve nga lindja (%)", "Anteil der 2024 noch aktiven EU-Unternehmen, nach Jahren seit Gründung (%)"),
          items: [
            { k: x("1 year", "1 vit", "1 Jahr"), v: 80.52, n: pcd("80.5") },
            { k: x("2 years", "2 vite", "2 Jahre"), v: 66.95, n: pcd("67.0") },
            { k: x("3 years", "3 vite", "3 Jahre"), v: 57.18, n: pcd("57.2"), alert: true },
          ] },
        { type: "p", text: x(
          "The firms that lived grew: in 2024, those born three years earlier employed 64% more people than at birth, those born five years earlier 72% more. Eurostat's reading is plain: a business that succeeds survives and hires. Growth measured on survivors alone describes the winners, not founding.",
          "Firmat që jetuan u rritën: në 2024, ato të lindura tre vite më parë punësonin 64% më shumë njerëz se në lindje, ato të lindura pesë vite më parë 72% më shumë. Leximi i Eurostat-it është i thjeshtë: një biznes që ia del mbijeton dhe punëson. Rritja e matur vetëm te mbijetuesit përshkruan fituesit, jo themelimin.",
          "Die Überlebenden wuchsen: 2024 beschäftigten drei Jahre zuvor gegründete Firmen 64 % mehr Menschen als bei der Gründung, fünf Jahre zuvor gegründete 72 % mehr. Eurostat liest das schlicht: Wer Erfolg hat, überlebt und stellt ein. Wachstum nur der Überlebenden beschreibt die Gewinner, nicht das Gründen.") },
      ],
      note: x(
        "Eurostat, table bd_size (updated October 2026), EU, all sizes, business economy; Statistics Explained, Business demography statistics. EU rates for four and five years are not published in this table. Same cohort, same window, all births in the denominator.",
        "Eurostat, tabela bd_size (përditësuar në tetor 2026), BE, të gjitha madhësitë, ekonomia e biznesit; Statistics Explained, Business demography statistics. Shkallët e BE-së për katër e pesë vite nuk botohen në këtë tabelë. I njëjti brez, e njëjta dritare, të gjitha lindjet në emërues.",
        "Eurostat, Tabelle bd_size (aktualisiert Oktober 2026), EU, alle Größen, gewerbliche Wirtschaft; Statistics Explained, Business demography statistics. EU-Raten für vier und fünf Jahre veröffentlicht diese Tabelle nicht. Gleiche Kohorte, gleiches Fenster, alle Gründungen im Nenner."),
      source: ["surv-eurostat-bd", "surv-eurostat-2026"],
    },
    {
      id: "tool", tool: "/tools/kpi-diagnostic/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Who is missing", "Kush mungon", "Wer in der Zahl"), x("from the number", "te shifra", "fehlt")],
      lead: x(
        "The KPI diagnostic takes two minutes when a number turns red: you rate ten statements about the work behind it to see whether the cause is clarity, skill, capacity, process design or ownership. Before you run it, check with this card that the number still counts everyone it should.",
        "Diagnostikimi i KPI-së merr dy minuta kur një shifër bëhet e kuqe: vlerëson dhjetë pohime për punën pas saj për të parë nëse shkaku është qartësia, aftësia, kapaciteti, dizajni i procesit apo pronësia. Para se ta përdorësh, kontrollo me këtë kartë që shifra numëron ende të gjithë ata që duhet.",
        "Die KPI-Diagnose dauert zwei Minuten, wenn eine Zahl rot wird: Sie bewerten zehn Aussagen über die Arbeit dahinter, um zu sehen, ob Klarheit, Können, Kapazität, Prozess oder Verantwortung die Ursache ist. Prüfen Sie vorher mit dieser Karte, ob die Zahl noch alle zählt, die sie zählen soll."),
      blocks: [
        { type: "form", items: [
          { h: x("Who was in at the start", "Kush ishte në fillim", "Wer am Anfang dabei war"), hint: x("the full list on day one: customers, staff, projects, sites", "lista e plotë ditën e parë: klientë, staf, projekte, njësi", "die volle Liste am ersten Tag: Kunden, Personal, Projekte, Standorte") },
          { h: x("Who left, and how", "Kush iku dhe si", "Wer ging, und wie"), hint: x("closed, merged, moved, cancelled: each counted", "mbyllur, shkrirë, zhvendosur, anuluar: secili i numëruar", "geschlossen, verschmolzen, verlegt, storniert: jedes gezählt") },
          { h: x("Their figures until they left", "Shifrat e tyre deri sa ikën", "Ihre Zahlen bis zum Weggang"), hint: x("kept in the history, not deleted with the record", "të mbajtura në histori, jo të fshira me regjistrin", "in der Historie behalten, nicht mit dem Datensatz gelöscht") },
          { h: x("The denominator", "Emëruesi", "Der Nenner"), hint: x("all who started, not those still here", "të gjithë ata që nisën, jo ata që janë ende këtu", "alle, die anfingen, nicht die, die noch da sind") },
          { h: x("The same window", "E njëjta dritare", "Dasselbe Fenster"), hint: x("compare groups over the same period and from the same date", "krahaso grupet në të njëjtën periudhë dhe nga e njëjta datë", "Gruppen im selben Zeitraum und ab demselben Datum vergleichen") },
          { h: x("The success story", "Historia e suksesit", "Die Erfolgsgeschichte"), hint: x("how many did the same thing and are no longer here?", "sa bënë të njëjtën gjë dhe nuk janë më këtu?", "wie viele taten dasselbe und sind nicht mehr da?") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Carhart et al. (2002) and Eurostat's survival rate. It has not been tested. Why people leave is No. 14; a number that turns red because a few units left is also a matter of small numbers, No. 128.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Carhart et al. (2002) dhe shkallën e mbijetesës së Eurostat-it. Nuk është provuar. Pse ikin njerëzit është te Nr. 14; një shifër që bëhet e kuqe sepse ikën disa njësi është edhe çështje numrash të vegjël, Nr. 128.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Carhart et al. (2002) und die Überlebensrate von Eurostat. Sie ist nicht geprüft. Warum Menschen gehen, steht in Nr. 14; eine Zahl, die rot wird, weil einige Einheiten gingen, ist auch eine Frage kleiner Zahlen, Nr. 128."),
      source: ["surv-carhart-2002", "surv-eurostat-bd"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
