// Management Review, No. 142: Who answers the survey, the people missing from the result: a satisfaction survey that
// one patient in six answered, polls that count joiners twice, why the response rate is not the bias, more effort
// that changed little, how respondents are compared with those who did not answer, and a card for any survey score.
// Block: KPI. Facts and their sources: docs/revista/management-review-nr-142.md. Read in full: Tyser, Abtahi, McFadden
// & Presson (2016, BMC Health Services Research, PubMed Central), Pew Research Center's methodology reports of 15 May
// 2012 (the PDF) and 15 May 2017 (the web report), and Davern (2013, Health Services Research, PubMed Central). Groves
// (2006) and Groves & Peytcheva (2008), Public Opinion Quarterly, had no open copy; they enter only as Davern reports
// them, and the page says so. Survivorship is No. 138, who writes online ratings No. 108, NPS and CSAT No. 32,
// engagement surveys No. 9.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 142,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Who answers", "Kush i përgjigjet", "Wer die Umfrage"), x("the survey", "anketës", "beantwortet")],
  sub: x(
    "A survey one patient in six answered, polls that count joiners twice, a response rate that is not the bias, more effort that changed little, those who answered set beside those who did not, and a card for any survey score.",
    "Një anketë që iu përgjigj një pacient në gjashtë, sondazhe që i numërojnë dyfish njerëzit aktivë, një normë që nuk është paragjykimi, më shumë përpjekje që ndryshoi pak, të përgjigjurit pranë të tjerëve, dhe një kartë për çdo rezultat ankete.",
    "Eine Umfrage, die ein Patient von sechs beantwortete, Umfragen, die Engagierte doppelt zählen, eine Quote, die nicht die Verzerrung ist, mehr Aufwand mit wenig Wirkung, Antwortende neben den anderen, und eine Karte für jedes Ergebnis."),
  seo: x(
    "Who answers a survey and who is missing: patient and poll data on nonresponse bias, why the response rate misleads, and a card for any survey score.",
    "Kush i përgjigjet anketës dhe kush mungon: të dhëna nga pacientë dhe sondazhe, pse norma e përgjigjes mashtron, dhe një kartë për çdo rezultat ankete.",
    "Wer Umfragen beantwortet und wer fehlt: Daten von Patienten und Umfragen zur Verzerrung, warum die Rücklaufquote täuscht, und eine Karte für jedes Ergebnis."),
  feature: x(
    "A survey score speaks only for those who answered. In a US orthopaedic department, 16,779 patients were asked about their visit and 16.5% replied, with the old far more likely to answer than the young. Issue 142 shows who answers, why polls count joiners twice, why the response rate is not the bias, what more effort changed, how to compare those who answered with those who did not, and ends with a card for any survey score.",
    "Rezultati i një ankete flet vetëm për ata që u përgjigjën. Në një departament ortopedie në SHBA, 16.779 pacientë u pyetën për vizitën dhe u përgjigjën 16,5%, të moshuarit shumë më shpesh se të rinjtë. Numri 142 tregon kush përgjigjet, pse sondazhet i numërojnë dyfish njerëzit aktivë, pse norma e përgjigjes nuk është paragjykimi, çfarë ndryshoi më shumë përpjekje, si krahasohen ata që u përgjigjën me ata që jo, dhe mbyllet me një kartë për çdo rezultat ankete.",
    "Ein Umfrageergebnis spricht nur für die, die geantwortet haben. In einer US-Orthopädie wurden 16.779 Patienten zu ihrem Besuch befragt, 16,5 % antworteten, Ältere weit häufiger als Junge. Ausgabe 142 zeigt, wer antwortet, warum Umfragen Engagierte doppelt zählen, warum die Rücklaufquote nicht die Verzerrung ist, was mehr Aufwand änderte, wie man Antwortende mit den anderen vergleicht, und endet mit einer Karte."),
  figure: { n: pcd("16.5"), by: "Tyser et al., 2016", t: x(
    "of 16,779 orthopaedic outpatients answered the satisfaction survey emailed after their visit in 2013: the score spoke for about one in six.",
    "e 16.779 pacientëve ambulatorë të ortopedisë iu përgjigjën anketës së kënaqësisë që u erdhi me email pas vizitës në 2013: rezultati fliste për rreth një në gjashtë.",
    "von 16.779 ambulanten Orthopädie-Patienten beantworteten 2013 die nach dem Besuch gemailte Zufriedenheitsumfrage: Das Ergebnis sprach für etwa einen von sechs.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("One patient in six", "Një pacient në gjashtë", "Einer von sechs Patienten") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("More calls, the same gap", "Më shumë thirrje, e njëjta diferencë", "Mehr Anrufe, dieselbe Lücke") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Before you read the score", "Para se të lexosh rezultatin", "Bevor Sie das Ergebnis lesen") },
  ],
  sources: ["resp-tyser-2016", "resp-pew-2012", "resp-pew-2017", "resp-davern-2013"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Guest scores, patient ratings, staff surveys: much of what managers know about people comes from those who chose to answer. The rest are not in the number at all. This issue asks who answers, when the missing change the result, and how to tell.",
        "Vlerësimet e mysafirëve, notat e pacientëve, anketat e stafit: shumë nga ajo që dinë menaxherët për njerëzit vjen nga ata që zgjodhën të përgjigjen. Të tjerët nuk janë fare te shifra. Ky numër pyet kush përgjigjet, kur të munguarit e ndryshojnë rezultatin, dhe si e kuptojmë.",
        "Gästebewertungen, Patientennoten, Mitarbeiterbefragungen: Vieles, was Führungskräfte über Menschen wissen, stammt von denen, die antworten wollten. Die übrigen fehlen in der Zahl ganz. Diese Ausgabe fragt, wer antwortet, wann die Fehlenden das Ergebnis ändern und wie man es erkennt."),
      body: x(
        "The story is a patient survey that one in six answered, and not at random. The numbers set polls beside government surveys and find joiners counted twice. The model explains why the response rate is not the bias. The research shows what more calls changed. The measure compares those who answered with those who did not. A card before any survey score closes the issue.",
        "Historia është një anketë pacientësh që iu përgjigj një në gjashtë, dhe jo rastësisht. Shifrat i vënë sondazhet pranë anketave shtetërore dhe gjejnë njerëzit aktivë të numëruar dyfish. Modeli shpjegon pse norma e përgjigjes nuk është paragjykimi. Kërkimi tregon çfarë ndryshuan më shumë thirrje. Matja krahason ata që u përgjigjën me ata që jo. Një kartë para çdo rezultati ankete e mbyll numrin.",
        "Die Geschichte ist eine Patientenumfrage, die einer von sechs beantwortete, und nicht zufällig. Die Zahlen stellen Umfragen neben staatliche Erhebungen und finden Engagierte doppelt gezählt. Das Modell erklärt, warum die Rücklaufquote nicht die Verzerrung ist. Die Forschung zeigt, was mehr Anrufe änderten. Die Messung vergleicht Antwortende mit den anderen. Eine Karte vor jedem Umfrageergebnis schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("One patient", "Një pacient", "Einer von"), x("in six", "në gjashtë", "sechs Patienten")],
      lead: x(
        "At the University of Utah, every adult seen in orthopaedic outpatient clinics from January to October 2013 was emailed a satisfaction survey after the visit, with a reminder five days later. Andrew Tyser and colleagues linked the replies to the visits: 2,762 of 16,779 patients answered, 16.5%.",
        "Në Universitetin e Utah-ut, çdo i rritur i vizituar në klinikat ambulatore të ortopedisë nga janari në tetor 2013 mori me email një anketë kënaqësie pas vizitës, me një kujtesë pesë ditë më vonë. Andrew Tyser dhe kolegët i lidhën përgjigjet me vizitat: u përgjigjën 2.762 nga 16.779 pacientë, 16,5%.",
        "An der University of Utah bekam von Januar bis Oktober 2013 jeder Erwachsene nach dem Besuch der orthopädischen Ambulanz eine Zufriedenheitsumfrage per E-Mail, mit Erinnerung nach fünf Tagen. Andrew Tyser und Kollegen verknüpften die Antworten mit den Besuchen: 2.762 von 16.779 Patienten antworteten, 16,5 %."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("3.4"), t: x("times the odds of answering for patients aged 65 and over, against those aged 18 to 29", "herë më shumë shanse për t'u përgjigjur te pacientët 65 vjeç e lart, kundrejt atyre 18 deri 29", "fache Chance zu antworten bei Patienten ab 65, verglichen mit 18- bis 29-Jährigen") },
          { n: dec("0.31"), t: x("the odds for patients on public aid or paying themselves, against the privately insured", "shanset për pacientët me ndihmë publike ose që paguanin vetë, kundrejt të siguruarve privatë", "die Chance bei Patienten mit staatlicher Hilfe oder Selbstzahlern, verglichen mit Privatversicherten") },
        ] },
        { type: "p", text: x(
          "Men answered less than women, and trauma patients least of all clinics. The authors note that some of the same traits also go with how satisfied patients are. Such scores are used to compare clinics and, in the United States, enter payment models.",
          "Burrat u përgjigjën më pak se gratë, dhe pacientët e traumës më pak se në çdo klinikë tjetër. Autorët shënojnë se disa nga të njëjtat tipare lidhen edhe me sa të kënaqur janë pacientët. Rezultate të tilla përdoren për të krahasuar klinikat dhe, në SHBA, hyjnë në modelet e pagesës.",
          "Männer antworteten seltener als Frauen, Unfallpatienten am seltensten von allen Ambulanzen. Die Autoren merken an, dass einige derselben Merkmale auch damit zusammenhängen, wie zufrieden Patienten sind. Solche Werte dienen dem Vergleich von Kliniken und fließen in den USA in Vergütungsmodelle ein.") },
        { type: "callout", reading: true, text: x(
          "The score was not wrong for those who answered. It just spoke for a group older, more female and better insured than the clinic.",
          "Rezultati nuk ishte i gabuar për ata që u përgjigjën. Thjesht fliste për një grup më të moshuar, me më shumë gra dhe më mirë të siguruar se klinika.",
          "Das Ergebnis stimmte für die Antwortenden. Es sprach nur für eine Gruppe, älter, weiblicher und besser versichert als die Ambulanz.") },
      ],
      note: x(
        "Tyser et al. (2016), BMC Health Services Research, Table 2: odds ratios adjusted for sex, age, insurance, clinic and distance; odds are not shares. The survey was a commercial one (Press Ganey). The study shows who answered, not how far the score moved.",
        "Tyser et al. (2016), BMC Health Services Research, tabela 2: raporte shansesh të rregulluara për gjininë, moshën, sigurimin, klinikën dhe largësinë; shanset nuk janë përqindje. Anketa ishte tregtare (Press Ganey). Studimi tregon kush u përgjigj, jo sa lëvizi rezultati.",
        "Tyser et al. (2016), BMC Health Services Research, Tabelle 2: Chancenverhältnisse, bereinigt um Geschlecht, Alter, Versicherung, Ambulanz und Entfernung; Chancen sind keine Anteile. Die Umfrage war kommerziell (Press Ganey). Die Studie zeigt, wer antwortete, nicht wie weit sich der Wert verschob."),
      source: ["resp-tyser-2016"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Joiners", "Njerëzit aktivë", "Engagierte"), x("count twice", "numërohen dyfish", "zählen doppelt")],
      lead: x(
        "In January 2012 Pew Research Center ran its usual phone poll: 1,507 adults, a response rate of 9%. It then set the answers beside the same questions in US government surveys that reach 75% or more, and so are thought to have little nonresponse bias.",
        "Në janar 2012, Pew Research Center zhvilloi sondazhin e zakonshëm telefonik: 1.507 të rritur, një normë përgjigjeje 9%. Pastaj i vuri përgjigjet pranë të njëjtave pyetje në anketat e qeverisë amerikane që arrijnë 75% ose më shumë, dhe ndaj mendohet se kanë pak paragjykim nga mospërgjigjja.",
        "Im Januar 2012 führte das Pew Research Center seine übliche Telefonumfrage durch: 1.507 Erwachsene, eine Rücklaufquote von 9 %. Dann legte es die Antworten neben dieselben Fragen staatlicher US-Erhebungen mit 75 % Rücklauf oder mehr, die daher als kaum verzerrt gelten."),
      blocks: [
        { type: "dumbbell", from: x("Government survey", "Anketa shtetërore", "Staatliche Erhebung"), to: x("Phone poll", "Sondazhi telefonik", "Telefonumfrage"), min: 0, max: 100, rowH: 24, source: ["resp-pew-2012"],
          label: x("Share of US adults, phone poll with a 9% response rate against government surveys (%, 2012)", "Pjesa e të rriturve në SHBA, sondazh telefonik me normë përgjigjeje 9% kundrejt anketave shtetërore (%, 2012)", "Anteil der US-Erwachsenen, Telefonumfrage mit 9 % Rücklauf gegen staatliche Erhebungen (%, 2012)"),
          rows: [
            { k: x("Volunteered", "Vullnetarizëm", "Ehrenamt"), a: 27, an: pc(27), b: 55, bn: pc(55), alert: true },
            { k: x("Contacted an official", "Kontakt me zyrtar", "Amtsträger kontaktiert"), a: 10, an: pc(10), b: 31, bn: pc(31) },
            { k: x("Talked with neighbours", "Bisedë me fqinjët", "Mit Nachbarn geredet"), a: 41, an: pc(41), b: 58, bn: pc(58) },
            { k: x("Registered to vote", "I regjistruar për votim", "Als Wähler registriert"), a: 75, an: pc(75), b: 75, bn: pc(75) },
            { k: x("Unemployment benefit", "Pagesë papunësie", "Arbeitslosengeld"), a: 11, an: pc(11), b: 11, bn: pc(11) },
          ] },
        { type: "p", text: x(
          "On most demographic items the poll came close. On civic life it did not: 55% said they had volunteered in the past year, against 27%. Pew's reading: the same motive that leads people to volunteer leads them to agree to a survey.",
          "Te shumica e pyetjeve demografike sondazhi doli afër. Te jeta qytetare jo: 55% thanë se kishin bërë punë vullnetare vitin e kaluar, kundrejt 27%. Leximi i Pew-it: i njëjti motiv që i shtyn njerëzit të bëjnë vullnetarizëm, i shtyn të pranojnë një anketë.",
          "Bei den meisten demografischen Fragen lag die Umfrage nah dran. Beim Gemeinwesen nicht: 55 % gaben an, im Vorjahr ehrenamtlich tätig gewesen zu sein, gegenüber 27 %. Pew liest es so: Dasselbe Motiv, das Menschen zum Ehrenamt bringt, lässt sie einer Umfrage zustimmen.") },
      ],
      note: x(
        "Pew Research Center (2012), Assessing the Representativeness of Public Opinion Surveys; poll of 4–8 January 2012, weighted. Benchmarks from the Current Population Survey; registration among citizens. Pew notes that question context could not be copied exactly, so part of the gap may not be nonresponse.",
        "Pew Research Center (2012), Assessing the Representativeness of Public Opinion Surveys; sondazh i 4–8 janarit 2012, i peshuar. Pikat e krahasimit nga Current Population Survey; regjistrimi te shtetasit. Pew shënon se konteksti i pyetjeve nuk u kopjua dot saktësisht, ndaj një pjesë e diferencës mund të mos vijë nga mospërgjigjja.",
        "Pew Research Center (2012), Assessing the Representativeness of Public Opinion Surveys; Umfrage vom 4. bis 8. Januar 2012, gewichtet. Vergleichswerte aus dem Current Population Survey; Registrierung unter Staatsbürgern. Pew merkt an, dass der Fragekontext nicht genau nachzubilden war; ein Teil der Lücke muss nicht vom Ausfall stammen."),
      source: ["resp-pew-2012"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("The rate", "Norma", "Die Quote"), x("is not the bias", "nuk është paragjykimi", "ist nicht die Verzerrung")],
      lead: x(
        "A low response rate is easy to count and easy to blame. Michael Davern, a survey researcher at NORC in Chicago, argues that it is a poor stand-in for what matters: whether those who did not answer differ from those who did, on the very thing being measured.",
        "Një normë e ulët përgjigjeje numërohet lehtë dhe fajësohet lehtë. Michael Davern, studiues anketash në NORC në Çikago, argumenton se ajo e zëvendëson keq atë që ka rëndësi: nëse ata që nuk u përgjigjën ndryshojnë nga ata që u përgjigjën, pikërisht te ajo që matet.",
        "Eine niedrige Rücklaufquote ist leicht zu zählen und leicht zu beschuldigen. Michael Davern, Umfrageforscher am NORC in Chicago, hält sie für einen schlechten Ersatz für das Wesentliche: ob sich die Nicht-Antwortenden von den Antwortenden unterscheiden, und zwar genau in dem, was gemessen wird."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Two conditions", "Dy kushte", "Zwei Bedingungen"), p: x("some do not answer, and they differ on what the survey asks", "disa nuk përgjigjen, dhe ndryshojnë te ajo që pyet anketa", "manche antworten nicht, und sie unterscheiden sich im Gefragten") },
          { h: x("Per question", "Për çdo pyetje", "Je Frage"), p: x("the same survey can be biased on one figure and sound on the next", "e njëjta anketë mund të jetë e anuar te një shifër dhe e saktë te tjetra", "dieselbe Umfrage kann bei einer Zahl verzerrt sein, bei der nächsten nicht") },
          { h: x("A soft rate", "Një normë e butë", "Eine weiche Quote"), p: x("one survey's codes gave rates from 26.9% to 65.6%, by assumption", "kodet e një ankete dhanë norma nga 26,9% në 65,6%, sipas supozimit", "die Codes einer Umfrage ergaben 26,9 % bis 65,6 %, je nach Annahme") },
          { h: x("Money spent", "Paratë e harxhuara", "Ausgegebenes Geld"), p: x("on raising the rate, rather than on checking the bias", "për të ngritur normën, në vend që të kontrollohet paragjykimi", "für eine höhere Quote statt für die Prüfung der Verzerrung") },
        ] },
        { type: "p", text: x(
          "Davern cites Robert Groves' finding that response rates do not even moderately correlate with the bias of estimates. In three surveys he had studied, accepting a rate about 40% lower, from 45% to 26%, would have changed none of 33 estimates significantly.",
          "Davern citon gjetjen e Robert Groves-it se normat e përgjigjes nuk kanë as një lidhje mesatare me paragjykimin e vlerësimeve. Në tri anketa që kishte studiuar, pranimi i një norme rreth 40% më të ulët, nga 45% në 26%, nuk do të kishte ndryshuar dukshëm asnjë nga 33 vlerësime.",
          "Davern zitiert Robert Groves' Befund, dass Rücklaufquoten nicht einmal mäßig mit der Verzerrung von Schätzungen korrelieren. In drei von ihm untersuchten Erhebungen hätte eine rund 40 % niedrigere Quote, von 45 % auf 26 %, keine von 33 Schätzungen signifikant verändert.") },
      ],
      note: x(
        "Davern (2013), Health Services Research, an editorial. Groves (2006) and Davern et al. (2010) were not read by the editors; they are given as Davern reports them. The 26.9–65.6% range is Skalland's, for one US health survey of 2008. The two conditions are the definition in Tyser et al. (2016).",
        "Davern (2013), Health Services Research, editorial. Groves (2006) dhe Davern et al. (2010) nuk u lexuan nga redaksia; jepen siç i raporton Davern. Intervali 26,9–65,6% është i Skalland-it, për një anketë shëndetësore amerikane të 2008-ës. Dy kushtet janë përkufizimi te Tyser et al. (2016).",
        "Davern (2013), Health Services Research, ein Editorial. Groves (2006) und Davern et al. (2010) hat die Redaktion nicht gelesen; sie stehen hier so, wie Davern sie wiedergibt. Die Spanne 26,9–65,6 % stammt von Skalland, für eine US-Gesundheitserhebung von 2008. Die zwei Bedingungen sind die Definition bei Tyser et al. (2016)."),
      source: ["resp-davern-2013", "resp-tyser-2016"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("More calls,", "Më shumë thirrje,", "Mehr Anrufe,"), x("the same gap", "e njëjta diferencë", "dieselbe Lücke")],
      lead: x(
        "Alongside its usual poll, Pew ran a high-effort one in 2012: up to 25 calls over two and a half months, $10 to $20 for taking part, letters to those who had refused, and interviewers skilled at persuading. The response rate rose from 9% to 22%.",
        "Krahas sondazhit të zakonshëm, Pew zhvilloi në 2012 një tjetër me përpjekje të shtuar: deri në 25 thirrje gjatë dy muajsh e gjysmë, 10 deri 20 dollarë për pjesëmarrjen, letra për ata që kishin refuzuar, dhe intervistues të aftë për të bindur. Norma e përgjigjes u ngrit nga 9% në 22%.",
        "Neben der üblichen Umfrage führte Pew 2012 eine mit hohem Aufwand durch: bis zu 25 Anrufe über zweieinhalb Monate, 10 bis 20 Dollar fürs Mitmachen, Briefe an die, die abgelehnt hatten, und Interviewer, die gut überzeugen. Die Rücklaufquote stieg von 9 auf 22 %."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("28 / 40", "28 / 40", "28 / 40"), t: x("questions differed by two points or less between the two polls", "pyetje ndryshonin me dy pikë ose më pak mes dy sondazheve", "Fragen unterschieden sich zwischen beiden Umfragen um zwei Punkte oder weniger") },
          { n: pc(56), t: x("said they had volunteered in the high-effort poll, against 55% and a benchmark of 27%", "thanë se kishin bërë vullnetarizëm në sondazhin me përpjekje të shtuar, kundrejt 55% dhe pikës së krahasimit 27%", "nannten ein Ehrenamt in der Umfrage mit hohem Aufwand, gegenüber 55 % und einem Vergleichswert von 27 %") },
        ] },
        { type: "p", text: x(
          "More effort did not reach the people who were missing. Weighting the volunteers down to the government share moved little: registered voters went from 71% to 67%. In 2017 Pew found rates steady at about 9% and polls as accurate as in 2012 on 13 everyday items, but civic gaps as wide as 46% against 8%.",
          "Më shumë përpjekje nuk i arriti njerëzit që mungonin. Ulja e peshës së vullnetarëve deri te pjesa shtetërore lëvizi pak: votuesit e regjistruar shkuan nga 71% në 67%. Në 2017, Pew i gjeti normat të qëndrueshme rreth 9% dhe sondazhet po aq të sakta sa në 2012 te 13 pyetje të përditshme, por diferencat qytetare deri në 46% kundrejt 8%.",
          "Mehr Aufwand erreichte die Fehlenden nicht. Die Ehrenamtlichen auf den staatlichen Anteil herunterzugewichten, änderte wenig: Registrierte Wähler sanken von 71 auf 67 %. 2017 fand Pew stabile Quoten um 9 % und Umfragen bei 13 Alltagsfragen so genau wie 2012, doch beim Gemeinwesen Lücken bis 46 % gegen 8 %.") },
        { type: "callout", reading: true, text: x(
          "A higher rate brought in more of the same people. The gap sat in who agrees to answer at all, and calls do not change that.",
          "Një normë më e lartë solli më shumë nga të njëjtët njerëz. Diferenca ishte te kush pranon të përgjigjet fare, dhe thirrjet nuk e ndryshojnë këtë.",
          "Eine höhere Quote brachte mehr von denselben Menschen. Die Lücke lag darin, wer überhaupt antwortet, und Anrufe ändern das nicht.") },
      ],
      note: x(
        "Pew Research Center (2012), high-effort poll of 2,226 adults, 5 January to 15 March; Pew Research Center (2017), What Low Response Rates Mean for Telephone Surveys. The 46% against 8% is working with neighbours to fix a problem; the 13 items were off by 2.7 points on average in 2016.",
        "Pew Research Center (2012), sondazh me përpjekje të shtuar me 2.226 të rritur, 5 janar deri 15 mars; Pew Research Center (2017), What Low Response Rates Mean for Telephone Surveys. 46% kundrejt 8% është puna me fqinjët për të zgjidhur një problem; 13 pyetjet ishin mesatarisht 2,7 pikë larg në 2016.",
        "Pew Research Center (2012), Umfrage mit hohem Aufwand unter 2.226 Erwachsenen, 5. Januar bis 15. März; Pew Research Center (2017), What Low Response Rates Mean for Telephone Surveys. Die 46 % gegen 8 % betreffen das gemeinsame Lösen von Problemen mit Nachbarn; die 13 Fragen lagen 2016 im Schnitt 2,7 Punkte daneben."),
      source: ["resp-pew-2012", "resp-pew-2017"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Those who answered,", "Ata që u përgjigjën,", "Antwortende"), x("those who did not", "ata që jo", "und die anderen")],
      lead: x(
        "Nonrespondents leave no answers, but they often leave records. Pew matched the landline numbers it had called, answered or not, to a voter file and a consumer database. Then it compared the households that took part with those that did not.",
        "Ata që nuk përgjigjen nuk lënë përgjigje, por shpesh lënë të dhëna. Pew i lidhi numrat fiksë që kishte thirrur, të përgjigjur ose jo, me një regjistër votuesish dhe një bazë të dhënash konsumatorësh. Pastaj krahasoi familjet që morën pjesë me ato që jo.",
        "Wer nicht antwortet, hinterlässt keine Antworten, aber oft Daten. Pew glich die angerufenen Festnetznummern, ob beantwortet oder nicht, mit einer Wählerdatei und einer Verbraucherdatenbank ab. Dann verglich es die teilnehmenden Haushalte mit den übrigen."),
      blocks: [
        { type: "pairs", from: x("Did not answer", "Nuk u përgjigjën", "Nicht geantwortet"), to: x("Answered", "U përgjigjën", "Geantwortet"), max: 100, source: ["resp-pew-2012"],
          label: x("Landline households in the 2012 poll, by what the databases record (%)", "Familjet me telefon fiks në sondazhin e 2012-ës, sipas asaj që regjistrojnë bazat e të dhënave (%)", "Festnetzhaushalte der Umfrage 2012, nach den Angaben der Datenbanken (%)"),
          rows: [
            { k: x("Voted in 2010", "Votoi në 2010", "Wählte 2010"), a: 44, an: pc(44), b: 54, bn: pc(54), alert: true },
            { k: x("Community, charities", "Komuniteti, bamirësia", "Gemeinwesen, Wohltätigkeit"), a: 33, an: pc(33), b: 43, bn: pc(43) },
            { k: x("Net worth $500,000+", "Pasuri neto 500.000 $+", "Vermögen 500.000 $+"), a: 22, an: pc(22), b: 23, bn: pc(23) },
          ] },
        { type: "p", text: x(
          "Pew splits the rate in three. Contact: households where an adult was reached, 62%. Cooperation: of those, the share that gave an interview, 14%. Response: of all sampled, 9%. In 1997 the three were 90%, 43% and 36%.",
          "Pew e ndan normën në tri. Kontakti: familjet ku u arrit një i rritur, 62%. Bashkëpunimi: nga këto, pjesa që dha një intervistë, 14%. Përgjigjja: nga të gjitha të përzgjedhurat, 9%. Në 1997 të tria ishin 90%, 43% dhe 36%.",
          "Pew teilt die Quote in drei. Kontakt: Haushalte, in denen ein Erwachsener erreicht wurde, 62 %. Kooperation: davon der Anteil mit Interview, 14 %. Rücklauf: von allen Gezogenen 9 %. 1997 lagen die drei bei 90 %, 43 % und 36 %.") },
      ],
      note: x(
        "Pew Research Center (2012), standard poll, landline frame only: 593 to 718 respondents and 4,972 to 6,418 nonrespondents matched, by measure. Rates by the AAPOR definitions CON2, COOP3 and RR3. Party registration was the same in both groups (17% Republican).",
        "Pew Research Center (2012), sondazhi standard, vetëm numrat fiksë: 593 deri 718 të përgjigjur dhe 4.972 deri 6.418 të papërgjigjur të lidhur, sipas treguesit. Normat sipas përkufizimeve të AAPOR-it CON2, COOP3 dhe RR3. Regjistrimi partiak ishte i njëjtë në të dyja grupet (17% republikanë).",
        "Pew Research Center (2012), Standardumfrage, nur Festnetz: 593 bis 718 Antwortende und 4.972 bis 6.418 Nicht-Antwortende zugeordnet, je nach Merkmal. Quoten nach den AAPOR-Definitionen CON2, COOP3 und RR3. Die Parteiregistrierung war in beiden Gruppen gleich (17 % Republikaner)."),
      source: ["resp-pew-2012"],
    },
    {
      id: "tool", tool: "/tools/guest-complaints/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before you", "Para se të", "Bevor Sie das"), x("read the score", "lexosh rezultatin", "Ergebnis lesen")],
      lead: x(
        "Guest Complaints logs each complaint with its time, room, channel, category and severity, and counts complaints per 100 occupied room nights: against everyone who stayed, not only those who spoke. Before you read a survey score, of guests or of staff, run it through this card.",
        "Guest Complaints regjistron çdo ankesë me orën, dhomën, kanalin, kategorinë dhe rëndësinë, dhe numëron ankesat për 100 net dhome të zëna: kundrejt të gjithë atyre që qëndruan, jo vetëm atyre që folën. Para se të lexosh rezultatin e një ankete, mysafirësh ose stafi, kaloje nëpër këtë kartë.",
        "Guest Complaints erfasst jede Beschwerde mit Zeit, Zimmer, Kanal, Kategorie und Schwere und zählt Beschwerden je 100 belegte Zimmernächte: bezogen auf alle Gäste, nicht nur auf die, die sich meldeten. Prüfen Sie jedes Umfrageergebnis, von Gästen oder Personal, vorher mit dieser Karte."),
      blocks: [
        { type: "form", items: [
          { h: x("Asked", "Të pyeturit", "Gefragt"), hint: x("how many were asked, and how they were chosen", "sa veta u pyetën dhe si u zgjodhën", "wie viele gefragt wurden, und wie sie ausgewählt wurden") },
          { h: x("Answered", "Të përgjigjurit", "Geantwortet"), hint: x("how many answered, as a count and a share", "sa u përgjigjën, si numër dhe si pjesë", "wie viele antworteten, als Zahl und als Anteil") },
          { h: x("Known for all", "E njohur për të gjithë", "Für alle bekannt"), hint: x("what you know of everyone asked: age band, team, shift, length of stay", "çfarë di për të gjithë të pyeturit: grupmosha, ekipi, turni, kohëzgjatja e qëndrimit", "was über alle Gefragten bekannt ist: Altersgruppe, Team, Schicht, Aufenthaltsdauer") },
          { h: x("Who is missing", "Kush mungon", "Wer fehlt"), hint: x("compare those who answered with all asked on those facts", "krahaso të përgjigjurit me të gjithë të pyeturit te këto fakte", "Antwortende mit allen Gefragten in diesen Merkmalen vergleichen") },
          { h: x("Linked to the question", "E lidhur me pyetjen", "Mit der Frage verbunden"), hint: x("could what keeps people from answering also shape their answer?", "a mund ta formojë përgjigjen ajo që i mban njerëzit larg anketës?", "kann, was Menschen vom Antworten abhält, auch ihre Antwort prägen?") },
          { h: x("Said as it is", "E thënë siç është", "Ehrlich benannt"), hint: x("“of those who answered”, with the count beside the score", "“nga ata që u përgjigjën”, me numrin pranë rezultatit", "„von den Antwortenden“, mit der Zahl neben dem Ergebnis") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Tyser et al. (2016), Pew Research Center (2012) and Davern (2013). It has not been tested. Who writes online ratings is No. 108, NPS and CSAT No. 32, data from those still there No. 138, engagement surveys No. 9.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Tyser et al. (2016), Pew Research Center (2012) dhe Davern (2013). Nuk është provuar. Kush shkruan vlerësime online është te Nr. 108, NPS dhe CSAT te Nr. 32, të dhënat vetëm nga ata që mbetën te Nr. 138, anketat e angazhimit te Nr. 9.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Tyser et al. (2016), Pew Research Center (2012) und Davern (2013). Sie ist nicht geprüft. Wer Online-Bewertungen schreibt, steht in Nr. 108, NPS und CSAT in Nr. 32, Daten nur der Verbliebenen in Nr. 138, Engagement-Umfragen in Nr. 9."),
      source: ["resp-tyser-2016", "resp-pew-2012", "resp-davern-2013"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
