// Management Review, No. 114: The short break, what a pause in the shift does: micro-breaks and rest breaks, wellbeing
// and performance, accident risk between breaks, and what the law requires. Block: People. Facts and their sources:
// docs/revista/management-review-nr-114.md. Read in full: Albulescu et al. (2022, PLOS ONE), O'Neill et al. (2022, BMJ
// Open, PubMed Central), Folkard, Lombardi & Tucker (2005, Industrial Health), Directive 2003/88/EC (the Official Journal
// text) and §§ 2, 4, 7 and 18 of the Arbeitszeitgesetz. The Lancet letter of Tucker, Folkard & Macdonald (2003) was not read:
// its result is given as its authors report it in Folkard et al. (2005). HSE research report RR446 no longer opens.
// Hours awake are No. 89, shift and night work No. 45, overtime and daily rest No. 102: not repeated.
import { x } from "../common.js";

// "0.36" in English, "0,36" in Albanian and German.
const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 114,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The short break:", "Pushimi i shkurtër:", "Die kurze Pause:"), x("what a pause in the shift does", "çfarë bën një pauzë në turn", "was sie in der Schicht bewirkt")],
  sub: x(
    "Injury risk that climbed between breaks in one plant, 22 experiments on breaks of ten minutes or less, which work a break helps, surgeons who paused every half hour, what the law counts as a break, and a break plan for the shift.",
    "Rreziku i lëndimeve që u rrit mes pushimeve në një fabrikë, 22 eksperimente me pushime deri në dhjetë minuta, cilës punë i bën mirë një pushim, kirurgë që ndalnin çdo gjysmë ore, çfarë quan ligji pushim, dhe një plan pushimesh për turnin.",
    "Ein Verletzungsrisiko, das in einem Werk zwischen den Pausen stieg, 22 Experimente mit Pausen bis zehn Minuten, welcher Arbeit eine Pause hilft, Chirurgen, die jede halbe Stunde innehielten, was das Gesetz als Pause zählt, und ein Pausenplan für die Schicht."),
  seo: x(
    "Short breaks at work: injury risk between breaks, a meta-analysis of micro-breaks, doctors' breaks, EU and German break rules, and a break plan for the shift.",
    "Pushimet e shkurtra në punë: rreziku mes pushimeve, një meta-analizë e mikropushimeve, pushimet e mjekëve, rregullat e BE-së dhe të Gjermanisë, një plan.",
    "Kurze Pausen bei der Arbeit: Unfallrisiko zwischen Pausen, eine Metaanalyse zu Kurzpausen, Pausen von Ärzten, EU- und deutsches Pausenrecht, ein Pausenplan."),
  feature: x(
    "In one engineering plant, the risk of an injury doubled between the first half hour after a break and the last half hour before the next. Issue 114 shows what 22 experiments found breaks of ten minutes or less do for energy, fatigue and performance, for which kind of work a break pays, what surgeons gained from pausing every half hour, what EU and German law count as a break, and ends with a break plan for the shift.",
    "Në një fabrikë inxhinierike, rreziku i një lëndimi u dyfishua nga gjysmë ora e parë pas një pushimi te gjysmë ora e fundit para tjetrit. Numri 114 tregon çfarë gjetën 22 eksperimente se bëjnë pushimet deri në dhjetë minuta për energjinë, lodhjen dhe rezultatin, për çfarë pune ia vlen një pushim, çfarë fituan kirurgët që ndalnin çdo gjysmë ore, çfarë quajnë pushim ligji i BE-së dhe ai gjerman, dhe mbyllet me një plan pushimesh për turnin.",
    "In einem Maschinenbaubetrieb verdoppelte sich das Verletzungsrisiko von der ersten halben Stunde nach einer Pause bis zur letzten vor der nächsten. Ausgabe 114 zeigt, was 22 Experimente über Pausen bis zehn Minuten für Energie, Müdigkeit und Leistung fanden, bei welcher Arbeit sich eine Pause lohnt, was Chirurgen von einer Pause jede halbe Stunde hatten, was EU- und deutsches Recht als Pause zählen, und endet mit einem Pausenplan für die Schicht."),
  figure: { n: "2×", by: "Folkard et al., 2005", t: x(
    "the risk of an injury in the last half hour before a break, against the first half hour after the previous one, in one engineering plant.",
    "rreziku i një lëndimi në gjysmë orën e fundit para një pushimi, kundrejt gjysmë orës së parë pas pushimit të mëparshëm, në një fabrikë inxhinierike.",
    "das Verletzungsrisiko in der letzten halben Stunde vor einer Pause, gegenüber der ersten halben Stunde nach der vorigen, in einem Maschinenbaubetrieb.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The risk between two breaks", "Rreziku mes dy pushimeve", "Das Risiko zwischen zwei Pausen") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Five minutes every half hour", "Pesë minuta çdo gjysmë ore", "Fünf Minuten jede halbe Stunde") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The break plan of a shift", "Plani i pushimeve të turnit", "Der Pausenplan einer Schicht") },
  ],
  sources: ["nightwork-folkard-2005", "break-albulescu-2022", "break-oneill-2022", "nightwork-wtd-2003", "break-arbzg"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A break is often the first thing to go on a busy shift and the last thing anyone measures. Yet it is written into law, and it changes how tired people feel and, on some work, how well they do it. This issue is about what a short pause buys and how to plan it.",
        "Pushimi shpesh është gjëja e parë që humbet në një turn të ngarkuar dhe e fundit që mat dikush. Megjithatë është i shkruar në ligj, dhe ndryshon sa të lodhur ndihen njerëzit dhe, në disa punë, sa mirë e bëjnë atë. Ky numër flet për atë që blen një pauzë e shkurtër dhe si planifikohet.",
        "Die Pause fällt in einer vollen Schicht oft als Erstes weg und wird als Letztes gemessen. Dabei steht sie im Gesetz, und sie verändert, wie müde sich Menschen fühlen und bei mancher Arbeit, wie gut sie sie machen. Diese Ausgabe handelt davon, was eine kurze Unterbrechung bringt und wie man sie plant."),
      body: x(
        "In one plant, injury risk climbed steadily from one break to the next. Across 22 experiments, breaks of ten minutes or less raised energy and eased fatigue; performance gained only on some work and with longer breaks. Surgeons who paused briefly every half hour felt less strain without longer operations. The law sets a floor. A break plan for the shift closes the issue.",
        "Në një fabrikë, rreziku i lëndimeve u rrit vazhdimisht nga një pushim te tjetri. Në 22 eksperimente, pushimet deri në dhjetë minuta e ngritën energjinë dhe e lehtësuan lodhjen; rezultati u përmirësua vetëm në disa punë dhe me pushime më të gjata. Kirurgët që ndalnin shkurt çdo gjysmë ore ndien më pak tendosje, pa operacione më të gjata. Ligji vendos një minimum. Një plan pushimesh për turnin e mbyll numrin.",
        "In einem Werk stieg das Verletzungsrisiko von Pause zu Pause stetig an. In 22 Experimenten hoben Pausen bis zehn Minuten die Energie und linderten die Müdigkeit; die Leistung gewann nur bei mancher Arbeit und mit längeren Pausen. Chirurgen mit kurzer Pause jede halbe Stunde spürten weniger Belastung, ohne längere Operationen. Das Gesetz setzt eine Untergrenze. Ein Pausenplan für die Schicht schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The risk between", "Rreziku mes", "Das Risiko zwischen"), x("two breaks", "dy pushimeve", "zwei Pausen")],
      lead: x(
        "The researchers Tucker, Folkard and Macdonald looked at injuries in an engineering plant where every two hours of continuous work were followed by a break: 15 minutes, then 45, then 10. They split each two-hour stretch into four half hours and counted the injuries in each.",
        "Studiuesit Tucker, Folkard dhe Macdonald studiuan lëndimet në një fabrikë inxhinierike ku pas çdo dy orësh pune pa ndërprerje vinte një pushim: 15 minuta, pastaj 45, pastaj 10. E ndanë çdo pjesë dyorëshe në katër gjysmë ora dhe numëruan lëndimet në secilën.",
        "Die Forscher Tucker, Folkard und Macdonald untersuchten Verletzungen in einem Maschinenbaubetrieb, in dem auf je zwei Stunden ununterbrochener Arbeit eine Pause folgte: 15 Minuten, dann 45, dann 10. Sie teilten jeden Zwei-Stunden-Block in vier halbe Stunden und zählten die Verletzungen in jeder."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("2×", "2×", "2×"), t: x("the risk in the last half hour before a break, against the first half hour after the previous one", "rreziku në gjysmë orën e fundit para një pushimi, kundrejt gjysmë orës së parë pas atij të mëparshëm", "das Risiko in der letzten halben Stunde vor einer Pause, gegenüber der ersten nach der vorigen") },
          { n: x("15 · 45 · 10", "15 · 45 · 10", "15 · 45 · 10"), t: x("minutes of break after each two hours of work", "minuta pushim pas çdo dy orësh pune", "Minuten Pause nach je zwei Stunden Arbeit") },
        ] },
        { type: "p", text: x(
          "Risk rose roughly in a straight line from one break to the next. The pattern was the same on day and night shifts, and in each of the three two-hour stretches of the shift. The authors conclude that frequent short breaks may cut risk substantially.",
          "Rreziku u rrit afërsisht në vijë të drejtë nga një pushim te tjetri. Modeli ishte i njëjtë në turnet e ditës dhe të natës, dhe në secilën nga tri pjesët dyorëshe të turnit. Autorët përfundojnë se pushimet e shkurtra dhe të shpeshta mund ta ulin rrezikun ndjeshëm.",
          "Das Risiko stieg von Pause zu Pause annähernd linear. Das Muster war in Tag- und Nachtschichten gleich und in jedem der drei Zwei-Stunden-Blöcke der Schicht. Die Autoren folgern, dass häufige kurze Pausen das Risiko erheblich senken könnten.") },
        { type: "callout", reading: true, text: x(
          "A break does not just rest the person. It resets a risk that rebuilds through every stretch of work.",
          "Pushimi nuk e çlodh vetëm njeriun. E kthen në fillim një rrezik që rritet sërish gjatë çdo pjese pune.",
          "Eine Pause erholt nicht nur den Menschen. Sie setzt ein Risiko zurück, das sich in jedem Arbeitsblock neu aufbaut.") },
      ],
      note: x(
        "Tucker, Folkard & Macdonald (2003), a letter in The Lancet that the editors did not read; the result is as its authors report it in Folkard, Lombardi & Tucker (2005), Industrial Health. One plant, relative risk by half hour. Nights in a row and shift length are in No. 45.",
        "Tucker, Folkard & Macdonald (2003), një letër në The Lancet që redaksia nuk e lexoi; rezultati jepet siç e raportojnë vetë autorët te Folkard, Lombardi & Tucker (2005), Industrial Health. Një fabrikë, rrezik relativ sipas gjysmë orës. Netët radhazi dhe gjatësia e turnit janë te Nr. 45.",
        "Tucker, Folkard & Macdonald (2003), ein Leserbrief in The Lancet, den die Redaktion nicht gelesen hat; das Ergebnis so, wie die Autoren es in Folkard, Lombardi & Tucker (2005), Industrial Health, berichten. Ein Werk, relatives Risiko je halbe Stunde. Nächte in Folge und Schichtlänge stehen in Nr. 45."),
      source: ["nightwork-folkard-2005"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Ten minutes", "Dhjetë minuta", "Zehn Minuten"), x("or less", "ose më pak", "oder weniger")],
      lead: x(
        "Patricia Albulescu and colleagues in Timișoara pooled 22 experiments with 2,335 people, published between 1990 and 2021, each comparing a group given breaks of up to ten minutes between tasks with a group that was not. The breaks ran from 8 seconds to 10 minutes.",
        "Patricia Albulescu dhe kolegët në Timișoara bashkuan 22 eksperimente me 2.335 vetë, të botuara mes 1990 dhe 2021, ku secili krahasonte një grup me pushime deri në dhjetë minuta mes detyrave me një grup pa to. Pushimet zgjatnin nga 8 sekonda deri në 10 minuta.",
        "Patricia Albulescu und Kollegen in Timișoara fassten 22 Experimente mit 2.335 Personen aus den Jahren 1990 bis 2021 zusammen, die jeweils eine Gruppe mit Pausen bis zehn Minuten zwischen Aufgaben mit einer ohne verglichen. Die Pausen dauerten 8 Sekunden bis 10 Minuten."),
      blocks: [
        { type: "columns", max: 0.5, height: 104, source: ["break-albulescu-2022"],
          label: x("Effect of breaks of up to ten minutes, standardised difference d (2022)", "Efekti i pushimeve deri në dhjetë minuta, dallimi i standardizuar d (2022)", "Wirkung von Pausen bis zehn Minuten, standardisierte Differenz d (2022)"),
          items: [
            { k: x("More energy", "Më shumë energji", "Mehr Energie"), v: 0.36, n: dec("0.36"), alert: true },
            { k: x("Less fatigue", "Më pak lodhje", "Weniger Müdigkeit"), v: 0.35, n: dec("0.35") },
            { k: x("Performance", "Rezultati", "Leistung"), v: 0.16, n: dec("0.16") },
          ] },
        { type: "p", text: x(
          "The gains in energy and fatigue were small but clear, and they varied little from study to study. The gain in performance was not significant. About half the samples were students, most studies ran in a laboratory, and only 4 of the 22 were at low risk of bias.",
          "Fitimet në energji dhe lodhje ishin të vogla, por të qarta, dhe ndryshuan pak nga një studim te tjetri. Fitimi në rezultat nuk ishte i rëndësishëm statistikisht. Rreth gjysma e kampioneve ishin studentë, shumica e studimeve u bënë në laborator, dhe vetëm 4 nga 22 kishin rrezik të ulët paragjykimi.",
          "Die Zuwächse bei Energie und Müdigkeit waren klein, aber deutlich, und schwankten kaum von Studie zu Studie. Der Zuwachs bei der Leistung war nicht signifikant. Etwa die Hälfte der Stichproben waren Studierende, die meisten Studien liefen im Labor, und nur 4 der 22 hatten ein geringes Verzerrungsrisiko.") },
        { type: "callout", reading: true, text: x(
          "A short break is reliably good for the person. For the work, it depends on the work.",
          "Një pushim i shkurtër i bën mirë njeriut me siguri. Punës, varet nga puna.",
          "Eine kurze Pause tut dem Menschen verlässlich gut. Der Arbeit, je nach Arbeit.") },
      ],
      note: x(
        "Albulescu et al. (2022), PLOS ONE: random-effects meta-analysis; energy (vigour) and fatigue self-reported in 9 samples each, performance in 15. A d of 0.2 is usually read as small. Hours awake are in No. 89.",
        "Albulescu et al. (2022), PLOS ONE: meta-analizë me efekte të rastësishme; energjia (gjallëria) dhe lodhja të vetëraportuara në nga 9 kampione, rezultati në 15. Një d prej 0,2 zakonisht lexohet si i vogël. Orët pa gjumë janë te Nr. 89.",
        "Albulescu et al. (2022), PLOS ONE: Metaanalyse mit zufälligen Effekten; Energie (Vitalität) und Müdigkeit selbst berichtet in je 9 Stichproben, Leistung in 15. Ein d von 0,2 gilt meist als klein. Stunden ohne Schlaf stehen in Nr. 89."),
      source: ["break-albulescu-2022"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("What makes", "Çfarë e bën", "Was eine Pause"), x("a break work", "pushimin të vlejë", "wirksam macht")],
      lead: x(
        "The same review looked for what made a break pay off in performance. With few studies per group it could test little, and it could not say which activity works best. Two things stood out, and the plant and the hospitals add three more:",
        "I njëjti rishikim kërkoi çfarë e bënte një pushim të jepte fryt në rezultat. Me pak studime për grup mundi të provonte pak, dhe nuk mundi të thoshte cila veprimtari funksionon më mirë. Dy gjëra u dalluan, dhe fabrika e spitalet shtojnë edhe tri:",
        "Dieselbe Übersicht suchte, was eine Pause für die Leistung wirksam macht. Mit wenigen Studien je Gruppe ließ sich wenig prüfen, und welche Tätigkeit am besten wirkt, blieb offen. Zwei Dinge fielen auf, Werk und Kliniken fügen drei hinzu:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Long enough", "Mjaft i gjatë", "Lang genug"), p: x("the longer the break, up to ten minutes, the larger the gain in performance", "sa më i gjatë pushimi, deri në dhjetë minuta, aq më i madh fitimi në rezultat", "je länger die Pause bis zehn Minuten, desto größer der Leistungszuwachs") },
          { h: x("The work before it", "Puna para tij", "Die Arbeit davor"), p: x("creative work d = 0.38; routine office work 0.56 in two studies; demanding mental work none", "punë krijuese d = 0,38; punë rutinë zyre 0,56 në dy studime; punë mendore e rëndë asnjë", "kreative Arbeit d = 0,38; Routine-Büroarbeit 0,56 in zwei Studien; fordernde Denkarbeit keiner") },
          { h: x("Before the risk builds", "Para se të rritet rreziku", "Bevor das Risiko wächst"), p: x("the plant's risk had doubled two hours after a break", "në fabrikë rreziku ishte dyfishuar dy orë pas pushimit", "im Werk hatte sich das Risiko zwei Stunden nach der Pause verdoppelt") },
          { h: x("Short and often", "Të shkurtra dhe të shpeshta", "Kurz und häufig"), p: x("surgeons' five-minute pauses every half hour did not make operations longer", "pauzat pesëminutëshe të kirurgëve çdo gjysmë ore nuk i zgjatën operacionet", "Fünf-Minuten-Pausen von Chirurgen jede halbe Stunde verlängerten die Operationen nicht") },
          { h: x("Taken, not only planned", "I marrë, jo vetëm i planifikuar", "Genommen, nicht nur geplant"), p: x("doctors said fatigue grew worse with the hunger and discomfort of missed breaks", "mjekët thanë se lodhja rëndohej nga uria dhe shqetësimi i pushimeve të humbura", "Ärzte sagten, Müdigkeit werde durch Hunger und Unbehagen ausgefallener Pausen schlimmer") },
        ] },
        { type: "callout", reading: true, text: x(
          "No study in the review found performance worse after a break, even though less time went to the task.",
          "Asnjë studim në rishikim nuk gjeti rezultat më të dobët pas pushimit, ndonëse detyrës iu kushtua më pak kohë.",
          "Keine Studie der Übersicht fand nach einer Pause schlechtere Leistung, obwohl weniger Zeit in die Aufgabe ging.") },
      ],
      note: x(
        "Albulescu et al. (2022): meta-regression b = 0.07 for break length; the authors think demanding tasks may need more than ten minutes. Folkard et al. (2005) for the plant; O'Neill et al. (2022), BMJ Open, for the focus groups. The five rows are the editors' grouping.",
        "Albulescu et al. (2022): meta-regresion b = 0,07 për gjatësinë e pushimit; autorët mendojnë se detyrat e rënda mund të kërkojnë më shumë se dhjetë minuta. Folkard et al. (2005) për fabrikën; O'Neill et al. (2022), BMJ Open, për grupet e fokusit. Pesë rreshtat janë grupim i redaksisë.",
        "Albulescu et al. (2022): Metaregression b = 0,07 für die Pausenlänge; fordernde Aufgaben brauchen laut den Autoren womöglich mehr als zehn Minuten. Folkard et al. (2005) zum Werk; O'Neill et al. (2022), BMJ Open, zu den Fokusgruppen. Die fünf Zeilen sind eine Gliederung der Redaktion."),
      source: ["break-albulescu-2022", "nightwork-folkard-2005", "break-oneill-2022"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Five minutes", "Pesë minuta", "Fünf Minuten"), x("every half hour", "çdo gjysmë ore", "jede halbe Stunde")],
      lead: x(
        "Aimee O'Neill and colleagues in Southampton searched for every study of breaks within doctors' shifts and found 32 papers, from 2002 to 2021. They were too different to pool, so the review describes them one by one. The clearest results came from the operating theatre.",
        "Aimee O'Neill dhe kolegët në Southampton kërkuan çdo studim për pushimet brenda turneve të mjekëve dhe gjetën 32 punime, nga 2002 deri në 2021. Ishin shumë të ndryshme për t'u bashkuar, ndaj rishikimi i përshkruan një nga një. Rezultatet më të qarta erdhën nga salla e operacionit.",
        "Aimee O'Neill und Kollegen in Southampton suchten jede Studie zu Pausen innerhalb ärztlicher Dienste und fanden 32 Arbeiten von 2002 bis 2021. Sie waren zu verschieden, um sie zusammenzufassen, daher beschreibt die Übersicht sie einzeln. Die klarsten Ergebnisse kamen aus dem OP."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("5 min / 30", "5 min / 30", "5 Min. / 30"), t: x("surgeons' breaks every 30 minutes: less strain, better attention, operations no longer", "pushime të kirurgëve çdo 30 minuta: më pak tendosje, vëmendje më e mirë, operacione jo më të gjata", "Pausen von Chirurgen alle 30 Minuten: weniger Belastung, bessere Aufmerksamkeit, keine längeren Operationen") },
          { n: x("20 s / 20", "20 s / 20", "20 s / 20"), t: x("pauses every 20 minutes: less discomfort and muscle fatigue, more accuracy", "pauza çdo 20 minuta: më pak shqetësim dhe lodhje muskulore, më shumë saktësi", "Pausen alle 20 Minuten: weniger Beschwerden und Muskelermüdung, mehr Genauigkeit") },
        ] },
        { type: "p", text: x(
          "Outside surgery the picture was thinner. In a survey of German doctors, shorter breaks predicted accidents at work, though not on the road. In Switzerland, reporting errors fell after breaks, less so as the week went on. Only two studies tested the ordinary 30-minute break, with mixed results.",
          "Jashtë kirurgjisë tabloja ishte më e hollë. Në një anketë me mjekë gjermanë, pushimet më të shkurtra parashikonin aksidentet në punë, por jo ato në rrugë. Në Zvicër, gabimet në raporte ranë pas pushimeve, më pak ndërsa ecte java. Vetëm dy studime provuan pushimin e zakonshëm 30-minutësh, me rezultate të përziera.",
          "Außerhalb der Chirurgie war das Bild dünner. In einer Umfrage unter deutschen Ärzten sagten kürzere Pausen Arbeitsunfälle voraus, nicht aber Verkehrsunfälle. In der Schweiz sanken Befundfehler nach Pausen, im Lauf der Woche weniger. Nur zwei Studien prüften die übliche 30-Minuten-Pause, mit gemischtem Ergebnis.") },
        { type: "callout", reading: true, text: x(
          "The best evidence is for short, frequent, planned pauses built into the work, not for one long break that may never come.",
          "Provat më të mira janë për pauza të shkurtra, të shpeshta, të planifikuara brenda punës, jo për një pushim të gjatë që mund të mos vijë kurrë.",
          "Die besten Belege gibt es für kurze, häufige, eingeplante Pausen in der Arbeit, nicht für eine lange Pause, die vielleicht nie kommt.") },
      ],
      note: x(
        "O'Neill et al. (2022), BMJ Open, a systematic review without meta-analysis: small samples, most studies at high or critical risk of bias. The authors cannot say with confidence whether breaks help doctors, though the trend is positive.",
        "O'Neill et al. (2022), BMJ Open, rishikim sistematik pa meta-analizë: kampione të vogla, shumica e studimeve me rrezik të lartë ose kritik paragjykimi. Autorët nuk mund të thonë me siguri nëse pushimet i ndihmojnë mjekët, ndonëse prirja është pozitive.",
        "O'Neill et al. (2022), BMJ Open, systematische Übersicht ohne Metaanalyse: kleine Stichproben, die meisten Studien mit hohem oder kritischem Verzerrungsrisiko. Ob Pausen Ärzten helfen, können die Autoren nicht sicher sagen, der Trend ist aber positiv."),
      source: ["break-oneill-2022"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("What the law", "Çfarë quan", "Was das Gesetz"), x("counts as a break", "ligji pushim", "als Pause zählt")],
      lead: x(
        "EU law sets only the principle: anyone working more than six hours a day is entitled to a rest break, its length and terms left to collective agreements or national law. German law fills it in, and a break does not count as working time.",
        "Ligji i BE-së vendos vetëm parimin: kushdo që punon më shumë se gjashtë orë në ditë ka të drejtë për një pushim, gjatësia dhe kushtet e të cilit u lihen kontratave kolektive ose ligjit kombëtar. Ligji gjerman e plotëson, dhe pushimi nuk llogaritet si kohë pune.",
        "Das EU-Recht setzt nur den Grundsatz: Wer mehr als sechs Stunden am Tag arbeitet, hat Anspruch auf eine Ruhepause; Dauer und Bedingungen regeln Tarifverträge oder nationales Recht. Das deutsche Recht füllt das aus, und die Pause zählt nicht zur Arbeitszeit."),
      blocks: [
        { type: "steps", items: [
          { h: x("More than 6 hours: 30 minutes", "Mbi 6 orë: 30 minuta", "Mehr als 6 Stunden: 30 Minuten"), p: x("fixed in advance; nobody works more than six hours in a row without one", "të caktuara më parë; askush nuk punon më shumë se gjashtë orë radhazi pa pushim", "im Voraus feststehend; niemand arbeitet länger als sechs Stunden am Stück ohne Pause") },
          { h: x("More than 9 hours: 45 minutes", "Mbi 9 orë: 45 minuta", "Mehr als 9 Stunden: 45 Minuten"), p: x("in total, across the working day", "gjithsej, gjatë ditës së punës", "insgesamt über den Arbeitstag") },
          { h: x("Not working time", "Jo kohë pune", "Keine Arbeitszeit"), p: x("the working day is counted without its breaks", "dita e punës llogaritet pa pushimet", "die Arbeitszeit zählt ohne die Ruhepausen") },
          { h: x("Blocks of at least 15 minutes", "Pjesë të paktën 15-minutëshe", "Abschnitte von mindestens 15 Minuten"), p: x("shorter pauses count only where a collective agreement allows them, in shift and transport work", "pauzat më të shkurtra numërohen vetëm aty ku i lejon një kontratë kolektive, në punën me turne dhe në transport", "kürzere Pausen zählen nur, wo ein Tarifvertrag sie zulässt, in Schicht- und Verkehrsbetrieben") },
          { h: x("Other rules by agreement", "Rregulla të tjera me marrëveshje", "Abweichungen per Vertrag"), p: x("the directive allows exceptions by law or collective agreement", "direktiva lejon përjashtime me ligj ose kontratë kolektive", "die Richtlinie erlaubt Abweichungen per Gesetz oder Tarifvertrag") },
        ] },
        { type: "p", text: x(
          "The directive also asks employers who set a pattern of work to ease monotonous work and work at a fixed pace, especially through breaks. Short pauses that do not reach 15 minutes are not rest breaks under German law, whatever else they do.",
          "Direktiva u kërkon edhe punëdhënësve që caktojnë një model pune ta lehtësojnë punën monotone dhe punën me ritëm të caktuar, sidomos me pushime. Pauzat e shkurtra nën 15 minuta nuk janë pushime sipas ligjit gjerman, çfarëdo tjetër që bëjnë.",
          "Die Richtlinie verlangt zudem, dass Arbeitgeber beim Arbeitsrhythmus eintönige Arbeit und Arbeit im vorgegebenen Takt erleichtern, besonders durch Pausen. Kurzpausen unter 15 Minuten sind nach deutschem Recht keine Ruhepausen, was immer sie sonst bewirken.") },
        { type: "callout", reading: true, text: x(
          "The law sets the minimum. The research suggests short pauses on top of it.",
          "Ligji vendos minimumin. Kërkimi sugjeron pauza të shkurtra mbi të.",
          "Das Gesetz setzt das Minimum. Die Forschung legt kurze Pausen zusätzlich nahe.") },
      ],
      note: x(
        "Directive 2003/88/EC, Articles 4 and 13; Articles 17 and 18 allow derogations. Arbeitszeitgesetz §§ 2, 4 and 7(1) no. 2, as amended in 2024; under-18s fall under the Youth Employment Act (§ 18). A summary of the law, not legal advice. Daily rest of eleven hours is in No. 102.",
        "Direktiva 2003/88/KE, nenet 4 dhe 13; nenet 17 dhe 18 lejojnë përjashtime. Arbeitszeitgesetz §§ 2, 4 dhe 7(1) nr. 2, sipas ndryshimit të 2024-s; për të miturit vlen ligji për mbrojtjen e të rinjve në punë (§ 18). Përmbledhje e ligjit, jo këshillë ligjore. Pushimi ditor prej njëmbëdhjetë orësh është te Nr. 102.",
        "Richtlinie 2003/88/EG, Artikel 4 und 13; Artikel 17 und 18 erlauben Abweichungen. Arbeitszeitgesetz §§ 2, 4 und 7 Abs. 1 Nr. 2, Stand 2024; für Minderjährige gilt das Jugendarbeitsschutzgesetz (§ 18). Eine Zusammenfassung, keine Rechtsberatung. Die elfstündige Ruhezeit steht in Nr. 102."),
      source: ["nightwork-wtd-2003", "break-arbzg"],
    },
    {
      id: "tool", tool: "/tools/shift-capacity/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The break plan", "Plani i pushimeve", "Der Pausenplan"), x("of a shift", "të turnit", "einer Schicht")],
      lead: x(
        "One card per shift, filled in when the roster is made. Shift Capacity takes each shift's length, unpaid breaks, paid breaks and briefing, and an allowance for personal needs, fatigue and delay, and turns them into productive hours per person: breaks planned there are in the headcount.",
        "Një kartë për turn, e plotësuar kur bëhet orari. Shift Capacity merr për çdo turn gjatësinë, pushimet e papaguara, pushimet e paguara me briefing-un, dhe një shtesë për nevojat personale, lodhjen dhe vonesat, dhe i kthen në orë produktive për person: pushimet e planifikuara aty janë brenda numrit të njerëzve.",
        "Eine Karte je Schicht, ausgefüllt beim Erstellen des Plans. Shift Capacity nimmt je Schicht Länge, unbezahlte Pausen, bezahlte Pausen samt Briefing und einen Zuschlag für persönliche Bedürfnisse, Ermüdung und Verzögerung und macht daraus produktive Stunden je Person: Dort geplante Pausen stecken in der Personalzahl."),
      blocks: [
        { type: "form", items: [
          { h: x("The times", "Oraret", "Die Uhrzeiten"), hint: x("clock time of each break; no stretch over six hours, better two", "ora e çdo pushimi; asnjë pjesë mbi gjashtë orë, më mirë dy", "Uhrzeit jeder Pause; kein Block über sechs Stunden, besser zwei") },
          { h: x("The length", "Gjatësia", "Die Länge"), hint: x("30 minutes over six hours, 45 over nine; blocks of 15 or more", "30 minuta mbi gjashtë orë, 45 mbi nëntë; pjesë 15-minutëshe ose më shumë", "30 Minuten über sechs Stunden, 45 über neun; Blöcke ab 15") },
          { h: x("The cover", "Zëvendësimi", "Die Vertretung"), hint: x("who takes each post, so nobody skips a break to keep it open", "kush e merr çdo vend, që askush të mos e humbasë pushimin për ta mbajtur hapur", "wer jeden Posten übernimmt, damit niemand die Pause ausfallen lässt") },
          { h: x("The place", "Vendi", "Der Ort"), hint: x("somewhere to sit, eat and drink, away from the task", "një vend për t'u ulur, për të ngrënë e pirë, larg detyrës", "ein Platz zum Sitzen, Essen und Trinken, weg von der Aufgabe") },
          { h: x("Short pauses", "Pauzat e shkurtra", "Kurzpausen"), hint: x("a minute or two on repetitive or tiring work, on top of the legal break", "një a dy minuta në punë përsëritëse ose të lodhshme, mbi pushimin ligjor", "ein, zwei Minuten bei eintöniger oder belastender Arbeit, zusätzlich zur gesetzlichen Pause") },
          { h: x("Taken or missed", "I marrë apo i humbur", "Genommen oder ausgefallen"), hint: x("breaks actually taken, per shift; a missed one noted with its reason", "pushimet e marra vërtet, për turn; një i humbur shënohet me arsyen", "tatsächlich genommene Pausen je Schicht; eine ausgefallene mit Grund notiert") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on § 4 ArbZG, Folkard et al. (2005), Albulescu et al. (2022) and O'Neill et al. (2022). It has not been tested. “Better two” follows the plant, where risk doubled within two hours; it is not a legal limit.",
        "Karta është propozim i redaksisë, i ndërtuar mbi § 4 ArbZG, Folkard et al. (2005), Albulescu et al. (2022) dhe O'Neill et al. (2022). Nuk është provuar. “Më mirë dy” ndjek fabrikën, ku rreziku u dyfishua brenda dy orëve; nuk është kufi ligjor.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf § 4 ArbZG, Folkard et al. (2005), Albulescu et al. (2022) und O'Neill et al. (2022). Sie ist nicht geprüft. „Besser zwei“ folgt dem Werk, in dem sich das Risiko binnen zwei Stunden verdoppelte; eine gesetzliche Grenze ist es nicht."),
      source: ["break-arbzg", "nightwork-folkard-2005", "break-albulescu-2022", "break-oneill-2022"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
