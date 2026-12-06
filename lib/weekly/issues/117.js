// Management Review, No. 117: The magic ratio that wasn't, praise and criticism without a number. Block: Role.
// Facts and their sources: docs/revista/management-review-nr-117.md. Fredrickson & Losada (2005, PubMed Central),
// Brown, Sokal & Friedman (2013, arXiv version of the American Psychologist article), their response of 2014 (arXiv)
// and Fishbach, Eyal & Finkelstein (2010, the journal pages) were read in full. Not read in full and not cited as a
// source: the correction of 2013 and Fredrickson's reply "Updated thinking on positivity ratios" (2013), described
// only as Brown et al. (2014) describe them; Losada (1999) and Losada & Heaphy (2004), given as Brown et al. quote them.
// Feedback that changes behaviour is No. 19, recognition No. 34: not repeated.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 117,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The magic ratio", "Raporti magjik", "Das magische Verhältnis,"), x("that wasn't", "që nuk ishte", "das keines war")],
  sub: x(
    "A ratio with four decimals, two groups of students, a derivation borrowed from fluid dynamics, a withdrawn model, what beginners and experienced people need to hear, and a feedback card by skill level.",
    "Një raport me katër shifra pas presjes, dy grupe studentësh, një derivim i huazuar nga dinamika e lëngjeve, një model i tërhequr, çfarë kanë nevojë të dëgjojnë fillestarët dhe të sprovuarit, dhe një kartë feedback-u sipas nivelit.",
    "Ein Verhältnis mit vier Nachkommastellen, zwei Gruppen von Studierenden, eine aus der Strömungslehre geliehene Herleitung, ein zurückgezogenes Modell, was Neue und Erfahrene hören müssen, und eine Feedback-Karte nach Könnensstufe."),
  seo: x(
    "The 2.9013 positivity ratio of Fredrickson and Losada, its debunking by Brown, Sokal and Friedman, the 2013 withdrawal, and what feedback research still tells managers.",
    "Raporti 2,9013 i Fredrickson-it dhe Losada-s, rrëzimi i tij nga Brown, Sokal dhe Friedman, tërheqja e 2013-s, dhe çfarë u thotë ende menaxherëve kërkimi për feedback-un.",
    "Das Positivitätsverhältnis 2,9013 von Fredrickson und Losada, seine Widerlegung durch Brown, Sokal und Friedman, der Rückzug 2013 und was die Feedback-Forschung Führungskräften noch sagt."),
  feature: x(
    "For years a number travelled through management training: 2.9013, the ratio of positive to negative said to divide flourishing teams from languishing ones. In 2013 three critics showed that it came from equations for moving fluids and from constants chosen in 1962 for convenience; the model was withdrawn. Issue 117 follows the number from 60 teams behind one-way mirrors to its withdrawal, looks at what the evidence still supports, and closes with a feedback card by skill level.",
    "Për vite me radhë një numër qarkulloi nëpër trajnimet për menaxherë: 2,9013, raporti i pozitives me negativen që thuhej se i ndan ekipet që lulëzojnë nga ato që vyshken. Më 2013 tre kritikë treguan se ai vinte nga ekuacione për lëngjet në lëvizje dhe nga konstante të zgjedhura më 1962 për lehtësi; modeli u tërhoq. Numri 117 e ndjek numrin nga 60 ekipe pas pasqyrave të njëanshme deri te tërheqja, sheh çfarë mbështesin ende të dhënat, dhe mbyllet me një kartë feedback-u sipas nivelit.",
    "Jahrelang wanderte eine Zahl durch Führungstrainings: 2,9013, das Verhältnis von Positivem zu Negativem, das aufblühende von welkenden Teams trennen sollte. 2013 zeigten drei Kritiker, dass sie aus Gleichungen für strömende Flüssigkeiten und aus 1962 der Bequemlichkeit halber gewählten Konstanten stammte; das Modell wurde zurückgezogen. Ausgabe 117 verfolgt die Zahl von 60 Teams hinter Einwegspiegeln bis zum Rückzug, prüft, was die Daten noch tragen, und endet mit einer Feedback-Karte nach Könnensstufe."),
  figure: { n: dec("2.9013"), by: "Fredrickson & Losada, 2005", t: x(
    "was the “critical” ratio of positive to negative feelings said to divide flourishing from languishing. It turned out to be 441/152, a product of arbitrary constants.",
    "ishte raporti “kritik” i ndjenjave pozitive me ato negative që thuhej se e ndan lulëzimin nga vyshkja. Doli se ishte 441/152, prodhim i konstanteve të zgjedhura rastësisht.",
    "war das „kritische“ Verhältnis positiver zu negativen Gefühlen, das Aufblühen von Welken trennen sollte. Es erwies sich als 441/152, ein Produkt willkürlicher Konstanten.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("A number with four decimals", "Një numër me katër shifra pas presjes", "Eine Zahl mit vier Nachkommastellen") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Withdrawn, and what remained", "E tërhequr, dhe çfarë mbeti", "Zurückgezogen, und was blieb") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Feedback by skill level", "Feedback-u sipas nivelit", "Feedback nach Könnensstufe") },
  ],
  sources: ["positivity-fredrickson-2005", "positivity-brown-2013", "positivity-brown-2014", "positivity-fishbach-2010"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Many managers have heard that a team needs about three positive remarks for every negative one, and that a precise ratio divides teams that flourish from teams that fade. This issue follows that number to its source, to its debunking, and to what is left once it is gone.",
        "Shumë menaxherë kanë dëgjuar se një ekip ka nevojë për rreth tri vërejtje pozitive për çdo një negative, dhe se një raport i saktë i ndan ekipet që lulëzojnë nga ato që shuhen. Ky numër e ndjek atë shifër te burimi, te rrëzimi i saj, dhe te ajo që mbetet pasi ajo ikën.",
        "Viele Führungskräfte haben gehört, ein Team brauche etwa drei positive Bemerkungen auf jede negative, und ein genaues Verhältnis trenne aufblühende von welkenden Teams. Diese Ausgabe verfolgt die Zahl bis zu ihrer Quelle, ihrer Widerlegung und dem, was ohne sie bleibt."),
      body: x(
        "Fredrickson and Losada gave the ratio four decimals in 2005 and rested it on equations from fluid dynamics. Their own student data show two averages, not a line. Brown, Sokal and Friedman traced the number to arbitrary constants; the model was withdrawn in 2013. What remains is modest, and research on feedback offers a better question than a ratio: what does this person need to hear now? A card by skill level closes the issue.",
        "Fredrickson dhe Losada i dhanë raportit katër shifra pas presjes më 2005 dhe e mbështetën te ekuacione nga dinamika e lëngjeve. Të dhënat e tyre për studentët tregojnë dy mesatare, jo një vijë. Brown, Sokal dhe Friedman e gjurmuan numrin deri te konstante të zgjedhura rastësisht; modeli u tërhoq më 2013. Ajo që mbetet është e kufizuar, dhe kërkimi për feedback-un jep një pyetje më të mirë se një raport: çfarë ka nevojë të dëgjojë ky njeri tani? Një kartë sipas nivelit e mbyll numrin.",
        "Fredrickson und Losada gaben dem Verhältnis 2005 vier Nachkommastellen und stützten es auf Gleichungen aus der Strömungslehre. Ihre eigenen Daten zu Studierenden zeigen zwei Mittelwerte, keine Linie. Brown, Sokal und Friedman führten die Zahl auf willkürliche Konstanten zurück; 2013 wurde das Modell zurückgezogen. Was bleibt, ist bescheiden, und die Feedback-Forschung bietet eine bessere Frage als ein Verhältnis: Was muss diese Person jetzt hören? Eine Karte nach Könnensstufe schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("A number", "Një numër", "Eine Zahl"), x("with four decimals", "me katër shifra pas presjes", "mit vier Nachkommastellen")],
      lead: x(
        "In 2005 Barbara Fredrickson and Marcial Losada wrote in American Psychologist that people, couples and teams flourish when positive feelings and remarks outnumber negative ones by at least 2.9013 to 1. Above 11.6346, they added, flourishing begins to break down.",
        "Më 2005 Barbara Fredrickson dhe Marcial Losada shkruan në American Psychologist se njerëzit, çiftet dhe ekipet lulëzojnë kur ndjenjat dhe vërejtjet pozitive i kalojnë ato negative të paktën me 2,9013 me 1. Mbi 11,6346, shtuan ata, lulëzimi nis të shpërbëhet.",
        "2005 schrieben Barbara Fredrickson und Marcial Losada im American Psychologist, Menschen, Paare und Teams blühten auf, wenn positive Gefühle und Äußerungen die negativen mindestens im Verhältnis 2,9013 zu 1 überwiegen. Über 11,6346, fügten sie hinzu, beginne das Aufblühen zu zerfallen."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("2.9013"), t: x("the lower line: below it, the authors said, people and teams languish", "vija e poshtme: nën të, thanë autorët, njerëzit dhe ekipet vyshken", "die untere Linie: darunter, so die Autoren, welken Menschen und Teams") },
          { n: dec("11.6346"), t: x("the upper line, where too much positivity was to break the pattern", "vija e sipërme, ku pozitiviteti i tepërt do ta prishte modelin", "die obere Linie, ab der zu viel Positivität das Muster zerbrechen sollte") },
        ] },
        { type: "p", text: x(
          "The ratio rested on Losada's study of 60 business teams of eight, whose speech in meetings was coded from behind one-way mirrors. By April 2013 the article had 322 citations, and the paperback of Fredrickson's book promised “the 3-to-1 ratio that will change your life”.",
          "Raporti mbështetej te studimi i Losada-s për 60 ekipe biznesi me nga tetë veta, fjalët e të cilëve në mbledhje u koduan pas pasqyrave të njëanshme. Deri në prill 2013 artikulli kishte 322 citime, dhe botimi xhepi i librit të Fredrickson-it premtonte “raportin 3 me 1 që do të ta ndryshojë jetën”.",
          "Das Verhältnis stützte sich auf Losadas Studie mit 60 Businessteams zu je acht Personen, deren Äußerungen in Besprechungen hinter Einwegspiegeln codiert wurden. Bis April 2013 war der Artikel 322-mal zitiert, und die Taschenbuchausgabe von Fredricksons Buch versprach „das 3-zu-1-Verhältnis, das Ihr Leben verändert“.") },
        { type: "callout", reading: true, text: x(
          "No rule of human behaviour is known to five significant digits. The precision should have been the warning, not the proof.",
          "Asnjë rregull i sjelljes njerëzore nuk njihet me pesë shifra domethënëse. Saktësia duhej të ishte paralajmërimi, jo prova.",
          "Keine Regel menschlichen Verhaltens ist auf fünf signifikante Stellen bekannt. Die Genauigkeit hätte die Warnung sein müssen, nicht der Beweis.") },
      ],
      note: x(
        "Fredrickson & Losada (2005), read on PubMed Central; the authors granted that the ratio “may seem absurdly precise” and called it a mathematically derived ideal. The team study, the citations and the book's subtitle as reported by Brown, Sokal & Friedman (2013).",
        "Fredrickson & Losada (2005), lexuar në PubMed Central; autorët e pranuan se raporti “mund të duket absurdisht i saktë” dhe e quajtën ideal të nxjerrë matematikisht. Studimi i ekipeve, citimet dhe nëntitulli i librit siç i raportojnë Brown, Sokal & Friedman (2013).",
        "Fredrickson & Losada (2005), gelesen in PubMed Central; die Autoren räumten ein, das Verhältnis „mag absurd genau erscheinen“, und nannten es ein mathematisch hergeleitetes Ideal. Teamstudie, Zitationen und Untertitel des Buchs nach Brown, Sokal & Friedman (2013)."),
      source: ["positivity-fredrickson-2005", "positivity-brown-2013"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Two groups,", "Dy grupe,", "Zwei Gruppen,"), x("not a line", "jo një vijë", "keine Linie")],
      lead: x(
        "The test was two samples of students at one Midwestern university, 87 and 101 people. Each evening for 28 days they rated 20 emotions. The ratio set positive emotions felt at least moderately against negative ones felt at least a little; those classed as flourishing were compared with the rest.",
        "Prova u bë me dy grupe studentësh në një universitet të Midwest-it amerikan, 87 dhe 101 veta. Çdo mbrëmje për 28 ditë ata vlerësuan 20 emocione. Raporti vinte përballë emocionet pozitive të ndiera të paktën mesatarisht me ato negative të ndiera të paktën pak; ata që u klasifikuan si në lulëzim u krahasuan me të tjerët.",
        "Geprüft wurde an zwei Gruppen von Studierenden einer Universität im Mittleren Westen, 87 und 101 Personen. 28 Abende lang bewerteten sie 20 Emotionen. Das Verhältnis stellte positive Emotionen, die mindestens mäßig, negativen gegenüber, die mindestens ein wenig empfunden wurden; wer als aufblühend galt, wurde mit den Übrigen verglichen."),
      blocks: [
        { type: "pairs", from: x("The rest", "Të tjerët", "Die Übrigen"), to: x("Flourishing", "Në lulëzim", "Aufblühend"), max: 4, source: ["positivity-fredrickson-2005"],
          label: x("Average positivity ratio over 28 days, by group, two student samples (2005)", "Raporti mesatar i pozitivitetit në 28 ditë, sipas grupit, dy grupe studentësh (2005)", "Mittleres Positivitätsverhältnis über 28 Tage, nach Gruppe, zwei Stichproben Studierender (2005)"),
          rows: [
            { k: x("Sample 1: 36 of 87 flourishing", "Grupi 1: 36 nga 87 në lulëzim", "Gruppe 1: 36 von 87 aufblühend"), a: 2.3, an: dec("2.3"), b: 3.2, bn: dec("3.2") },
            { k: x("Sample 2: 9 of 101 flourishing", "Grupi 2: 9 nga 101 në lulëzim", "Gruppe 2: 9 von 101 aufblühend"), a: 2.1, an: dec("2.1"), b: 3.4, bn: dec("3.4"), alert: true },
          ] },
        { type: "p", text: x(
          "The averages fell on either side of 2.9, which the authors called critical to their hypothesis. Brown and colleagues later showed that the second difference had p = 0.054, not 0.05, and estimated from the published figures that about 36% of the “non-flourishing” had ratios above 2.9013. The raw data, Fredrickson told them, no longer exist.",
          "Mesataret ranë në të dy anët e 2,9-s, gjë që autorët e quajtën vendimtare për hipotezën e tyre. Brown dhe kolegët treguan më vonë se dallimi i dytë kishte p = 0,054, jo 0,05, dhe vlerësuan nga shifrat e botuara se rreth 36% e atyre “jo në lulëzim” kishin raport mbi 2,9013. Të dhënat e papërpunuara, u tha Fredrickson, nuk ekzistojnë më.",
          "Die Mittelwerte lagen beiderseits von 2,9, was die Autoren für ihre Hypothese entscheidend nannten. Brown und Kollegen zeigten später, dass der zweite Unterschied p = 0,054 hatte, nicht 0,05, und schätzten aus den veröffentlichten Zahlen, dass etwa 36 % der „Nicht-Aufblühenden“ über 2,9013 lagen. Die Rohdaten, so Fredrickson, gibt es nicht mehr.") },
        { type: "callout", reading: true, text: x(
          "Two group averages on either side of a number do not draw a line between people. And another counting rule would give another ratio.",
          "Dy mesatare grupesh në të dy anët e një numri nuk heqin një vijë mes njerëzve. Dhe një rregull tjetër numërimi do të jepte një raport tjetër.",
          "Zwei Gruppenmittel beiderseits einer Zahl ziehen keine Linie zwischen Menschen. Und eine andere Zählregel ergäbe ein anderes Verhältnis.") },
      ],
      note: x(
        "Fredrickson & Losada (2005); one-tailed tests; Sample 1 screened out students with signs of depression. Positive emotions counted from 2 of 4, negative from 1 of 4, by design. The 36% is an estimate by Brown, Sokal & Friedman (2014), assuming equal spread and a normal distribution.",
        "Fredrickson & Losada (2005); prova të njëanshme; grupi 1 përjashtoi studentët me shenja depresioni. Emocionet pozitive u numëruan nga 2 në 4, ato negative nga 1 në 4, me qëllim. 36% është vlerësim i Brown, Sokal & Friedman (2014), duke supozuar shpërndarje të njëjtë dhe normale.",
        "Fredrickson & Losada (2005); einseitige Tests; Gruppe 1 schloss Studierende mit Anzeichen einer Depression aus. Positive Emotionen zählten ab 2 von 4, negative ab 1 von 4, mit Absicht. Die 36 % sind eine Schätzung von Brown, Sokal & Friedman (2014) unter Annahme gleicher Streuung und Normalverteilung."),
      source: ["positivity-fredrickson-2005", "positivity-brown-2014"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Where 2.9013", "Nga erdhi", "Woher die 2,9013"), x("came from", "2,9013", "kam")],
      lead: x(
        "Nicholas Brown, the physicist Alan Sokal and the psychologist Harris Friedman rebuilt the derivation step by step. Each step rests on the one before, and none is justified, they write: nobody had shown that the equations describe emotions at all.",
        "Nicholas Brown, fizikani Alan Sokal dhe psikologu Harris Friedman e rindërtuan derivimin hap pas hapi. Çdo hap mbështetet te i mëparshmi, dhe asnjëri nuk justifikohet, shkruajnë ata: askush nuk kishte treguar se ekuacionet i përshkruajnë fare emocionet.",
        "Nicholas Brown, der Physiker Alan Sokal und der Psychologe Harris Friedman bauten die Herleitung Schritt für Schritt nach. Jeder Schritt baut auf dem vorigen auf, und keiner ist begründet, schreiben sie: Niemand hatte gezeigt, dass die Gleichungen Emotionen überhaupt beschreiben."),
      blocks: [
        { type: "chain", items: [
          { h: x("60 teams", "60 ekipe", "60 Teams"), p: x("speech coded; ties between members counted as “nexi”: 32, 22, 18 by performance", "fjalët të koduara; lidhjet mes anëtarëve të numëruara si “nexi”: 32, 22, 18 sipas performancës", "Äußerungen codiert; Verbindungen zwischen Mitgliedern als „Nexi“ gezählt: 32, 22, 18 nach Leistung") },
          { h: x("Fluid equations", "Ekuacionet e lëngjeve", "Strömungsgleichungen"), p: x("Lorenz's 1963 model of convection, constants 10 and 8/3 picked in 1962 to illustrate", "modeli i Lorenz-it i vitit 1963 për konveksionin, konstantet 10 dhe 8/3 të zgjedhura më 1962 për ilustrim", "Lorenz' Konvektionsmodell von 1963, Konstanten 10 und 8/3, 1962 zur Veranschaulichung gewählt") },
          { h: x("Nexi = r", "Nexi = r", "Nexi = r"), p: x("the number of nexi set equal to Lorenz's control parameter, by decree", "numri i nexi-ve u barazua me parametrin e kontrollit të Lorenz-it, me dekret", "die Zahl der Nexi per Dekret dem Kontrollparameter von Lorenz gleichgesetzt") },
          { h: x("A formula", "Një formulë", "Eine Formel"), p: x("ratio = (r − 16 − 1) × 3/8, where 16 is a starting value (2004)", "raporti = (r − 16 − 1) × 3/8, ku 16 është një vlerë fillestare (2004)", "Verhältnis = (r − 16 − 1) × 3/8, wobei 16 ein Startwert ist (2004)") },
          { h: x("The line", "Vija", "Die Linie"), p: x("chaos begins at r = 24.7368; the formula gives 441/152 = 2.9013…", "kaosi nis te r = 24,7368; formula jep 441/152 = 2,9013…", "Chaos beginnt bei r = 24,7368; die Formel ergibt 441/152 = 2,9013 …") },
        ] },
        { type: "p", text: x(
          "Change the illustrative constant from 10 to 16, the critics show, and the same algebra gives a “critical” ratio of 4.1655. The upper line of 11.6346 rested on a further error: chaos in the Lorenz system does not end there.",
          "Ndrysho konstanten ilustruese nga 10 në 16, tregojnë kritikët, dhe e njëjta algjebër jep një raport “kritik” prej 4,1655. Vija e sipërme 11,6346 mbështetej te një gabim tjetër: kaosi në sistemin e Lorenz-it nuk mbaron aty.",
          "Ändert man die Beispielkonstante von 10 auf 16, zeigen die Kritiker, ergibt dieselbe Algebra ein „kritisches“ Verhältnis von 4,1655. Die obere Linie von 11,6346 beruhte auf einem weiteren Fehler: Das Chaos im Lorenz-System endet dort nicht.") },
      ],
      note: x(
        "Brown, Sokal & Friedman (2013), American Psychologist, read in full on arXiv. Losada (1999) and Losada & Heaphy (2004) were not read; their steps are given as the critics quote them. The team meetings were one-hour sessions in a laboratory, held in the 1990s.",
        "Brown, Sokal & Friedman (2013), American Psychologist, lexuar i plotë në arXiv. Losada (1999) dhe Losada & Heaphy (2004) nuk u lexuan; hapat e tyre jepen siç i citojnë kritikët. Mbledhjet e ekipeve ishin seanca njëorëshe në një laborator, në vitet 1990.",
        "Brown, Sokal & Friedman (2013), American Psychologist, vollständig auf arXiv gelesen. Losada (1999) und Losada & Heaphy (2004) wurden nicht gelesen; ihre Schritte stehen hier so, wie die Kritiker sie zitieren. Die Teamsitzungen waren einstündige Sitzungen in einem Labor, in den 1990er-Jahren."),
      source: ["positivity-brown-2013"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Withdrawn,", "E tërhequr,", "Zurückgezogen,"), x("and what remained", "dhe çfarë mbeti", "und was blieb")],
      lead: x(
        "In 2013 the same journal printed the critique, a reply by Fredrickson and a correction by Fredrickson and Losada that formally withdrew the model and the predictions drawn from it. The reply kept the case for positivity ratios, now on the strength of other studies.",
        "Më 2013 e njëjta revistë botoi kritikën, një përgjigje të Fredrickson-it dhe një korrigjim të Fredrickson-it e Losada-s që e tërhoqi zyrtarisht modelin dhe parashikimet e nxjerra prej tij. Përgjigjja e mbrojti ende raportin e pozitivitetit, tani mbi bazën e studimeve të tjera.",
        "2013 druckte dieselbe Zeitschrift die Kritik, eine Antwort Fredricksons und eine Korrektur von Fredrickson und Losada, die das Modell und die daraus abgeleiteten Vorhersagen formell zurückzog. Die Antwort hielt am Positivitätsverhältnis fest, nun gestützt auf andere Studien."),
      blocks: [
        { type: "timeline", items: [
          { k: x("1999", "1999", "1999"), t: x("Losada: the teams and the Lorenz equations", "Losada: ekipet dhe ekuacionet e Lorenz-it", "Losada: die Teams und die Lorenz-Gleichungen") },
          { k: x("2004", "2004", "2004"), t: x("Losada & Heaphy: the formula for the ratio", "Losada & Heaphy: formula e raportit", "Losada & Heaphy: die Formel für das Verhältnis") },
          { k: x("2005", "2005", "2005"), t: x("Fredrickson & Losada: 2.9013 and 11.6346", "Fredrickson & Losada: 2,9013 dhe 11,6346", "Fredrickson & Losada: 2,9013 und 11,6346") },
          { k: x("2009", "2009", "2009"), t: x("Fredrickson's book; in paperback, “the 3-to-1 ratio”", "libri i Fredrickson-it; në botimin xhepi, “raporti 3 me 1”", "Fredricksons Buch; als Taschenbuch: „das 3-zu-1-Verhältnis“") },
          { k: x("2013", "2013", "2013"), t: x("the critique; the model withdrawn", "kritika; modeli i tërhequr", "die Kritik; das Modell zurückgezogen") },
        ] },
        { type: "p", text: x(
          "In a second response in 2014, Brown and colleagues found no evidence of any tipping point and only weak evidence of a curve. Two studies found weak signs that flourishing stops rising around a ratio of 3; a third saw mental health rise up to average ratios of 26.7 in older adults. Counted as the share of positive in all feelings, the curve becomes slight.",
          "Në një përgjigje të dytë më 2014, Brown dhe kolegët nuk gjetën asnjë provë për ndonjë pikë kthese dhe vetëm prova të dobëta për një lakore. Dy studime gjetën shenja të dobëta se lulëzimi pushon së rrituri rreth raportit 3; një i tretë pa shëndetin mendor të rritej deri te raporte mesatare prej 26,7 te të moshuarit. Kur numërohet si pjesa e pozitives në të gjitha ndjenjat, lakorja bëhet e lehtë.",
          "In einer zweiten Antwort 2014 fanden Brown und Kollegen keinen Beleg für einen Kipppunkt und nur schwache Belege für eine Kurve. Zwei Studien fanden schwache Hinweise, dass das Aufblühen um ein Verhältnis von 3 nicht mehr steigt; eine dritte sah die psychische Gesundheit bis zu mittleren Verhältnissen von 26,7 bei Älteren steigen. Als Anteil des Positiven an allen Gefühlen gezählt, wird die Kurve schwach.") },
        { type: "callout", reading: true, text: x(
          "What survives is ordinary: more positive than negative tends to go with better outcomes, as even the critics accept. There is no line to cross and no ratio to manage by.",
          "Ajo që mbijeton është e zakonshme: më shumë pozitive se negative zakonisht shkon me rezultate më të mira, siç e pranojnë edhe kritikët. Nuk ka vijë për t'u kaluar dhe as raport për të drejtuar me të.",
          "Was übrig bleibt, ist gewöhnlich: Mehr Positives als Negatives geht meist mit besseren Ergebnissen einher, das bestreiten auch die Kritiker nicht. Es gibt keine Linie zu überschreiten und kein Verhältnis, nach dem man führt.") },
      ],
      note: x(
        "Brown, Sokal & Friedman (2014), arXiv version of their response in American Psychologist. The correction and Fredrickson's reply (both 2013) were not read in full; they are described as that response describes them. Rego et al. (2012), Shrira et al. (2011) and Diehl et al. (2011) as the critics report them.",
        "Brown, Sokal & Friedman (2014), versioni në arXiv i përgjigjes së tyre në American Psychologist. Korrigjimi dhe përgjigjja e Fredrickson-it (të dyja 2013) nuk u lexuan të plota; përshkruhen siç i përshkruan kjo përgjigje. Rego et al. (2012), Shrira et al. (2011) dhe Diehl et al. (2011) siç i raportojnë kritikët.",
        "Brown, Sokal & Friedman (2014), arXiv-Fassung ihrer Antwort im American Psychologist. Korrektur und Fredricksons Antwort (beide 2013) wurden nicht vollständig gelesen; sie stehen hier so, wie diese Antwort sie beschreibt. Rego et al. (2012), Shrira et al. (2011) und Diehl et al. (2011) nach den Angaben der Kritiker."),
      source: ["positivity-brown-2013", "positivity-brown-2014"],
    },
    {
      id: "measure",
      kicker: x("Developing the role", "Zhvillimi i rolit", "Die Rolle entwickeln"),
      title: [x("The question", "Pyetja", "Die Frage"), x("instead of the ratio", "në vend të raportit", "statt des Verhältnisses")],
      lead: x(
        "Ayelet Fishbach, Tal Eyal and Stacey Finkelstein reviewed when praise and criticism move people. Their answer is not a proportion. Positive feedback motivates when it tells people they are committed; negative feedback when it tells them they are not yet moving fast enough.",
        "Ayelet Fishbach, Tal Eyal dhe Stacey Finkelstein shqyrtuan kur lëvdata dhe kritika i vënë njerëzit në lëvizje. Përgjigjja e tyre nuk është një përpjesëtim. Feedback-u pozitiv motivon kur i thotë njeriut se është i përkushtuar; ai negativ kur i thotë se ende nuk po ecën aq shpejt sa duhet.",
        "Ayelet Fishbach, Tal Eyal und Stacey Finkelstein untersuchten, wann Lob und Kritik Menschen bewegen. Ihre Antwort ist kein Verhältnis. Positives Feedback motiviert, wenn es zeigt, dass man engagiert ist; negatives, wenn es zeigt, dass man noch nicht schnell genug vorankommt."),
      blocks: [
        { type: "cards", cols: 2, items: [
          { h: x("New to the task", "I ri në detyrë", "Neu in der Aufgabe"), p: x("asks “is this for me?” and responds more to what went well", "pyet “a është kjo për mua?” dhe reagon më shumë ndaj asaj që shkoi mirë", "fragt „ist das etwas für mich?“ und reagiert stärker auf das, was gut lief") },
          { h: x("Experienced", "I sprovuar", "Erfahren"), p: x("asks “am I moving fast enough?” and responds more to what is still missing", "pyet “a po eci aq shpejt sa duhet?” dhe reagon më shumë ndaj asaj që ende mungon", "fragt „komme ich schnell genug voran?“ und reagiert stärker auf das, was noch fehlt") },
        ] },
        { type: "p", text: x(
          "Beginners in French preferred a teacher who stressed their strengths, advanced students one who stressed how to improve. Over six rounds of typing in German, more and more people chose feedback on their mistakes. Evaluators gave a presenter they believed two years in more criticism, but not less praise, though they rated the talk no lower.",
          "Fillestarët në frëngjisht preferuan një mësues që theksonte pikat e tyre të forta, studentët e avancuar një që theksonte si të përmirësoheshin. Gjatë gjashtë raundeve shkrimi në gjermanisht, gjithnjë e më shumë njerëz zgjodhën feedback për gabimet. Vlerësuesit i dhanë një prezantuesi që e besonin dy vjet në ekip më shumë kritikë, por jo më pak lëvdata, ndonëse prezantimin nuk e vlerësuan më keq.",
          "Anfänger in Französisch wollten eine Lehrkraft, die ihre Stärken betont, Fortgeschrittene eine, die zeigt, wie sie besser werden. Über sechs Runden Tippen auf Deutsch wählten immer mehr Leute Feedback zu ihren Fehlern. Einem Vortragenden, den sie zwei Jahre im Team glaubten, gaben Bewertende mehr Kritik, aber nicht weniger Lob, obwohl sie den Vortrag nicht schlechter fanden.") },
        { type: "callout", reading: true, text: x(
          "The same remark lands differently on someone's second day and in their second year. The level is worth noting, not the count of remarks.",
          "E njëjta vërejtje bie ndryshe në ditën e dytë të dikujt dhe në vitin e tij të dytë. Ia vlen të shënohet niveli, jo numri i vërejtjeve.",
          "Dieselbe Bemerkung wirkt am zweiten Tag anders als im zweiten Jahr. Festhalten sollte man die Stufe, nicht die Zahl der Bemerkungen.") },
      ],
      note: x(
        "Fishbach, Eyal & Finkelstein (2010), Social and Personality Psychology Compass: a review of the authors' own experiments, mostly with students and in the laboratory, not of workplaces. Feedback that changes behaviour is in No. 19, recognition in No. 34.",
        "Fishbach, Eyal & Finkelstein (2010), Social and Personality Psychology Compass: shqyrtim i eksperimenteve të vetë autorëve, kryesisht me studentë dhe në laborator, jo në vende pune. Feedback-u që ndryshon sjelljen është te Nr. 19, mirënjohja te Nr. 34.",
        "Fishbach, Eyal & Finkelstein (2010), Social and Personality Psychology Compass: ein Überblick über die eigenen Experimente der Autoren, meist mit Studierenden und im Labor, nicht am Arbeitsplatz. Feedback, das Verhalten ändert, steht in Nr. 19, Anerkennung in Nr. 34."),
      source: ["positivity-fishbach-2010"],
    },
    {
      id: "tool", tool: "/tools/skills-matrix/", more: "talking-to-someone-who-made-a-mistake",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Feedback", "Feedback-u", "Feedback"), x("by skill level", "sipas nivelit", "nach Könnensstufe")],
      lead: x(
        "A card for the next feedback conversation, filled in by the team leader. The Skills Matrix records five levels for each task, from not trained to can train; the person's level on that task decides what the feedback should carry.",
        "Një kartë për bisedën e radhës së feedback-ut, që e plotëson drejtuesi i ekipit. Mjeti Skills Matrix regjistron pesë nivele për çdo detyrë, nga i patrajnuar deri te ai që mund të trajnojë të tjerët; niveli i njeriut në atë detyrë vendos çfarë duhet të mbajë feedback-u.",
        "Eine Karte für das nächste Feedbackgespräch, ausgefüllt von der Teamleitung. Die Skills Matrix erfasst für jede Aufgabe fünf Stufen, von nicht eingearbeitet bis kann anlernen; die Stufe der Person in dieser Aufgabe bestimmt, was das Feedback tragen soll."),
      blocks: [
        { type: "form", items: [
          { h: x("The person, the task", "Njeriu, detyra", "Person, Aufgabe"), hint: x("one task at a time, never the whole person", "një detyrë njëherësh, kurrë i gjithë njeriu", "eine Aufgabe auf einmal, nie die ganze Person") },
          { h: x("Level on the matrix", "Niveli në matricë", "Stufe in der Matrix"), hint: x("not trained, in training, with support, independent, can train", "i patrajnuar, në trajnim, me mbështetje, i pavarur, mund të trajnojë", "nicht eingearbeitet, in Einarbeitung, mit Unterstützung, selbstständig, kann anlernen") },
          { h: x("What the work showed", "Çfarë tregoi puna", "Was die Arbeit zeigte"), hint: x("one thing seen, with the time and the place", "një gjë e parë, me orën dhe vendin", "eine gesehene Sache, mit Zeit und Ort") },
          { h: x("For someone new", "Për të riun", "Für Neue"), hint: x("what went well and why it counts for the goal", "çfarë shkoi mirë dhe pse ka rëndësi për qëllimin", "was gut lief und warum es für das Ziel zählt") },
          { h: x("For someone experienced", "Për të sprovuarin", "Für Erfahrene"), hint: x("the gap to the standard and the next step, with a date", "largësia nga standardi dhe hapi tjetër, me datë", "der Abstand zum Standard und der nächste Schritt, mit Datum") },
          { h: x("Asked", "E pyetur", "Gefragt"), hint: x("which they would rather hear about now: strengths or improvements", "për çfarë do të donte të dëgjonte tani: pikat e forta apo përmirësimet", "wovon die Person jetzt lieber hört: Stärken oder Verbesserungen") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Fishbach et al. (2010) and on what Fredrickson & Losada (2005) themselves call appropriate negativity: time-limited feedback tied to specific circumstances. It has not been tested. On purpose, it counts no praise against criticism.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Fishbach et al. (2010) dhe mbi atë që vetë Fredrickson & Losada (2005) e quajnë negativitet i përshtatshëm: feedback i kufizuar në kohë dhe i lidhur me rrethana të caktuara. Nuk është provuar. Me qëllim, nuk numëron lëvdata kundrejt kritikave.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Fishbach et al. (2010) und auf das, was Fredrickson & Losada (2005) selbst angemessene Negativität nennen: zeitlich begrenztes Feedback zu konkreten Umständen. Sie ist nicht geprüft. Mit Absicht zählt sie kein Lob gegen Kritik."),
      source: ["positivity-fishbach-2010", "positivity-fredrickson-2005"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
