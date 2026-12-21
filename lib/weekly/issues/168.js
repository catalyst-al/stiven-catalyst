// Management Review, No. 168: The chart that misleads: a tax chart where a ratio of 1.13 looked like six, five studies
// of bar charts cut above zero, what bars, lines and areas ask of the axis, whether a warning or graph literacy helps,
// an index for the distortion, and a card for the charts in a KPI review. Block: KPI. Facts and their sources:
// docs/revista/management-review-nr-168.md. Read in full: Yang, Vargas-Restrepo, Stanley & Marsh (2021, the accepted
// manuscript on PsyArXiv with its Supplemental Information), Correll, Bertini & Franconeri (2020, the arXiv version of
// the CHI paper), Witt (2019, Meta-Psychology), Driessen, Vos, Smeets & Albers (2022, PLOS ONE) and Heer & Bostock
// (2010, CHI). Pandey et al. (2015) and a meta-analysis on misleading graphs did not open in full and are not used.
// Dashboards are No. 37, relative and absolute change No. 118: not repeated.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 168,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The chart", "Grafiku", "Das Diagramm,"), x("that misleads", "që mashtron", "das täuscht")],
  sub: x(
    "A tax chart where 1.13 looked like six, five studies of bars cut above zero, what bars, lines and areas ask of the axis, whether a warning helps, an index for the distortion, and a card for charts.",
    "Një grafik tatimesh ku 1,13 dukej si gjashtë, pesë studime me shtylla të prera mbi zero, çfarë kërkojnë shtyllat, vijat dhe sipërfaqet nga boshti, nëse ndihmon një paralajmërim, një indeks për shtrembërimin, dhe një kartë.",
    "Ein Steuerdiagramm, in dem 1,13 wie sechs aussah, fünf Studien zu Balken über null abgeschnitten, was Balken, Linien und Flächen von der Achse verlangen, ob eine Warnung hilft, ein Index für die Verzerrung und eine Karte."),
  seo: x(
    "Misleading charts: truncated y-axes, lines and areas, what a warning fixes and what it does not, the graph discrepancy index, and a card for KPI charts.",
    "Grafikët që mashtrojnë: boshti i prerë, vijat dhe sipërfaqet, çfarë rregullon një paralajmërim, indeksi i shtrembërimit dhe një kartë për grafikët e KPI-ve.",
    "Irreführende Diagramme: abgeschnittene y-Achsen, Linien und Flächen, was eine Warnung bewirkt, der Verzerrungsindex und eine Karte für KPI-Diagramme."),
  feature: x(
    "A bar chart can be right in every number and still mislead. In five studies, 83.5% of participants judged a difference larger when the bars started above zero, and a warning only shrank the effect. Issue 168 shows a tax chart where a ratio of 1.13 looked like six, what bars, lines and areas ask of the axis, whether warnings and graph literacy help, how to put a number on the distortion, and ends with a card for the charts in a KPI review.",
    "Një grafik me shtylla mund të jetë i saktë në çdo numër dhe prapë të mashtrojë. Në pesë studime, 83,5% e pjesëmarrësve e gjykuan një ndryshim më të madh kur shtyllat nisnin mbi zero, dhe një paralajmërim vetëm e zvogëloi efektin. Numri 168 tregon një grafik tatimesh ku një raport 1,13 dukej si gjashtë, çfarë kërkojnë shtyllat, vijat dhe sipërfaqet nga boshti, nëse ndihmojnë paralajmërimet dhe njohja e grafikëve, si matet shtrembërimi, dhe mbyllet me një kartë për grafikët e rishikimit të KPI-ve.",
    "Ein Balkendiagramm kann in jeder Zahl stimmen und trotzdem täuschen. In fünf Studien hielten 83,5 % der Teilnehmenden einen Unterschied für größer, wenn die Balken über null begannen, und eine Warnung verkleinerte den Effekt nur. Ausgabe 168 zeigt ein Steuerdiagramm, in dem ein Verhältnis von 1,13 wie sechs aussah, was Balken, Linien und Flächen von der Achse verlangen, ob Warnungen und Diagrammkompetenz helfen, wie man die Verzerrung misst, und endet mit einer Karte für die Diagramme im KPI-Review."),
  figure: { n: pcd("83.5"), by: "Yang, Vargas-Restrepo, Stanley & Marsh, 2021", t: x(
    "of participants in five studies judged a difference larger when the bars of a chart started above zero.",
    "e pjesëmarrësve në pesë studime e gjykuan një ndryshim më të madh kur shtyllat e grafikut nisnin mbi zero.",
    "der Teilnehmenden in fünf Studien hielten einen Unterschied für größer, wenn die Balken über null begannen.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Six times taller", "Gjashtë herë më e lartë", "Sechsmal so hoch") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("A warning helps, a little", "Paralajmërimi ndihmon, pak", "Eine Warnung hilft, ein wenig") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The chart check before the review", "Kontrolli i grafikut para rishikimit", "Der Diagramm-Check vor dem Review") },
  ],
  sources: ["chart-yang-2021", "chart-correll-2020", "chart-witt-2019", "chart-driessen-2022", "chart-heer-2010"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Most management reviews are read in charts, and most charts are made with default settings. The eye reads a bar by its length and a line by its slope, whatever the axis says. This issue asks when a chart's shape says more than its data, and what readers and makers can do.",
        "Shumica e rishikimeve të menaxhimit lexohen në grafikë, dhe shumica e grafikëve bëhen me cilësimet e paracaktuara. Syri e lexon shtyllën nga gjatësia dhe vijën nga pjerrësia, çfarëdo që të thotë boshti. Ky numër pyet kur forma e grafikut thotë më shumë se të dhënat, dhe çfarë mund të bëjnë lexuesit dhe hartuesit.",
        "Management-Reviews werden meist in Diagrammen gelesen, und Diagramme entstehen meist mit Standardeinstellungen. Das Auge liest Balken an der Länge und Linien an der Steigung, egal was die Achse sagt. Diese Ausgabe fragt, wann die Form mehr sagt als die Daten, und was Leser und Ersteller tun können."),
      body: x(
        "The story is a tax chart where a small rise looked six times bigger. The numbers show five studies of bars that start above zero. The model sets out what bars, lines and areas ask of the axis. The research tests warnings and graph literacy. The measure puts a number on the distortion. A chart check for the KPI review closes the issue.",
        "Historia është një grafik tatimesh ku një rritje e vogël dukej gjashtë herë më e madhe. Shifrat tregojnë pesë studime me shtylla që nisin mbi zero. Modeli shpjegon çfarë kërkojnë shtyllat, vijat dhe sipërfaqet nga boshti. Kërkimi provon paralajmërimet dhe njohjen e grafikëve. Matja i jep shtrembërimit një numër. Një kontroll i grafikëve për rishikimin e KPI-ve e mbyll numrin.",
        "Die Geschichte ist ein Steuerdiagramm, in dem ein kleiner Anstieg sechsmal größer aussah. Die Zahlen zeigen fünf Studien mit Balken, die über null beginnen. Das Modell sagt, was Balken, Linien und Flächen von der Achse verlangen. Die Forschung prüft Warnungen und Diagrammkompetenz. Die Messung gibt der Verzerrung eine Zahl. Ein Diagramm-Check für das KPI-Review schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Six times", "Gjashtë herë", "Sechsmal"), x("taller", "më e lartë", "so hoch")],
      lead: x(
        "A US news channel once showed the top tax rate as two bars: 35% now and 39.6% from January 2013 if tax cuts expired. The axis started at 34%, so the second bar stood six times taller than the first. The rate itself would rise by 4.6 points, a ratio of 1.13 to 1.",
        "Një kanal lajmesh amerikan e tregoi dikur shkallën më të lartë të tatimit me dy shtylla: 35% tani dhe 39,6% nga janari 2013 nëse skadonin uljet e tatimeve. Boshti nisej nga 34%, ndaj shtylla e dytë dilte gjashtë herë më e lartë se e para. Vetë shkalla do të rritej me 4,6 pikë, një raport 1,13 me 1.",
        "Ein US-Nachrichtensender zeigte den Spitzensteuersatz einmal als zwei Balken: 35 % heute und 39,6 % ab Januar 2013, falls Steuersenkungen ausliefen. Die Achse begann bei 34 %, also war der zweite Balken sechsmal so hoch wie der erste. Der Satz selbst stieg um 4,6 Punkte, ein Verhältnis von 1,13 zu 1."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("6×", "6×", "6×"), t: x("the height of the second bar against the first, as drawn", "lartësia e shtyllës së dytë kundrejt së parës, siç u vizatua", "Höhe des zweiten Balkens gegenüber dem ersten, wie gezeichnet") },
          { n: dec("1.13"), t: x("the real ratio of the two rates, 39.6% to 35%", "raporti i vërtetë i dy shkallëve, 39,6% me 35%", "das echte Verhältnis der beiden Sätze, 39,6 % zu 35 %") },
        ] },
        { type: "p", text: x(
          "Every number on the chart was right. What was wrong was the picture: a bar is read by its length, and here the length no longer stood for the value. Darrell Huff described the move in 1954: nothing has been falsified, except the impression that it gives.",
          "Çdo numër në grafik ishte i saktë. I gabuar ishte imazhi: shtylla lexohet nga gjatësia, dhe këtu gjatësia nuk përfaqësonte më vlerën. Darrell Huff e përshkroi lëvizjen më 1954: asgjë nuk është falsifikuar, përveç përshtypjes që jep.",
          "Jede Zahl im Diagramm stimmte. Falsch war das Bild: Ein Balken wird an seiner Länge gelesen, und hier stand die Länge nicht mehr für den Wert. Darrell Huff beschrieb den Kniff 1954: Nichts ist gefälscht, außer dem Eindruck, den es erweckt.") },
        { type: "callout", reading: true, text: x(
          "A cut axis does not change a number. It changes the question the reader answers, from how much more to how many times more.",
          "Një bosht i prerë nuk ndryshon asnjë numër. Ndryshon pyetjen që i përgjigjet lexuesi, nga sa më shumë te sa herë më shumë.",
          "Eine abgeschnittene Achse ändert keine Zahl. Sie ändert die Frage, die der Leser beantwortet, von wie viel mehr zu wie viel Mal mehr.") },
      ],
      note: x(
        "Correll, Bertini & Franconeri (2020) reproduce the chart as an example of a misleading axis beside a version with the axis from zero; the bar heights and the ratio are theirs. Huff's book is quoted as Correll et al. and Witt (2019) quote it. Percentage points against percent are in No. 118.",
        "Correll, Bertini & Franconeri (2020) e riprodhojnë grafikun si shembull boshti mashtrues pranë një versioni me boshtin nga zero; lartësitë dhe raporti janë të tyret. Libri i Huff-it citohet siç e citojnë Correll et al. dhe Witt (2019). Pikët e përqindjes kundrejt përqindjes janë te Nr. 118.",
        "Correll, Bertini & Franconeri (2020) bilden das Diagramm als Beispiel einer irreführenden Achse nach neben einer Fassung mit Achse ab null; Balkenhöhen und Verhältnis stammen von ihnen. Huffs Buch wird zitiert, wie Correll et al. und Witt (2019) es zitieren. Prozentpunkte gegen Prozent stehen in Nr. 118."),
      source: ["chart-correll-2020", "chart-witt-2019"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Five studies,", "Pesë studime,", "Fünf Studien,"), x("one effect", "një efekt", "ein Effekt")],
      lead: x(
        "Brenda Yang and colleagues showed people 40 bar charts on topics such as health, geography and technology, half with the axis at zero and half cut so that the gap looked six times as large. People rated each difference from 1, not at all different, to 7, extremely different.",
        "Brenda Yang dhe kolegët u treguan njerëzve 40 grafikë me shtylla për tema si shëndeti, gjeografia dhe teknologjia, gjysmën me boshtin nga zero dhe gjysmën të prerë që hendeku të dukej gjashtë herë më i madh. Njerëzit e vlerësuan çdo ndryshim nga 1, aspak i ndryshëm, deri në 7, jashtëzakonisht i ndryshëm.",
        "Brenda Yang und Kollegen zeigten 40 Balkendiagramme zu Themen wie Gesundheit, Geografie und Technik, die Hälfte mit der Achse bei null, die Hälfte so abgeschnitten, dass die Lücke sechsmal so groß wirkte. Bewertet wurde jeder Unterschied von 1, gar nicht verschieden, bis 7, extrem verschieden."),
      blocks: [
        { type: "dumbbell", from: x("Axis at zero", "Boshti nga zero", "Achse bei null"), to: x("Axis cut", "Boshti i prerë", "Achse gekappt"), min: 1, max: 7, rowH: 26, source: ["chart-yang-2021"],
          label: x("Average rating of how different two bars looked, on the full 1 to 7 scale, by study", "Vlerësimi mesatar i sa të ndryshme dukeshin dy shtylla, në gjithë shkallën 1 deri 7, sipas studimit", "Durchschnittliche Bewertung, wie verschieden zwei Balken wirkten, auf der ganzen Skala 1 bis 7, nach Studie"),
          rows: [
            { k: x("Study 1, 24 people", "Studimi 1, 24 vetë", "Studie 1, 24 Personen"), a: 3.7, an: dec("3.70"), b: 4.78, bn: dec("4.78"), alert: true },
            { k: x("Study 2, 109, all warned", "Studimi 2, 109, të gjithë të paralajmëruar", "Studie 2, 109, alle gewarnt"), a: 3.64, an: dec("3.64"), b: 4.28, bn: dec("4.28") },
            { k: x("Study 3, 119 people", "Studimi 3, 119 vetë", "Studie 3, 119 Personen"), a: 3.86, an: dec("3.86"), b: 4.56, bn: dec("4.56") },
            { k: x("Study 4, 157, two sessions", "Studimi 4, 157, dy seanca", "Studie 4, 157, zwei Sitzungen"), a: 3.78, an: dec("3.78"), b: 4.59, bn: dec("4.59") },
            { k: x("Study 5, 330 PhD students", "Studimi 5, 330 doktorantë", "Studie 5, 330 Doktoranden"), a: 3.73, an: dec("3.73"), b: 4.17, bn: dec("4.17") },
          ] },
        { type: "p", text: x(
          "The effect showed in every study and in most people: all 24 in the first study, 84% in the third, 88.5% in the first session of the fourth. Across the five, 83.5% rated the cut charts as showing larger differences. Self-rated graph literacy did not predict who was misled.",
          "Efekti u pa në çdo studim dhe te shumica e njerëzve: të 24 në studimin e parë, 84% në të tretin, 88,5% në seancën e parë të të katërtit. Në të pesë bashkë, 83,5% i panë grafikët e prerë si ndryshime më të mëdha. Njohja e grafikëve, e vlerësuar nga vetë njerëzit, nuk parashikoi kush do të mashtrohej.",
          "Der Effekt zeigte sich in jeder Studie und bei den meisten: bei allen 24 in der ersten, 84 % in der dritten, 88,5 % in der ersten Sitzung der vierten. Über alle fünf sahen 83,5 % in gekappten Diagrammen größere Unterschiede. Die selbst eingeschätzte Diagrammkompetenz sagte nicht voraus, wer getäuscht wurde.") },
        { type: "callout", reading: true, text: x(
          "On a scale of seven, a jump of half a point to one point looks small. It came from the axis alone; the data on both charts were the same.",
          "Në një shkallë prej shtatë, një kërcim nga gjysmë pike deri në një pikë duket i vogël. Erdhi vetëm nga boshti; të dhënat në të dy grafikët ishin të njëjta.",
          "Auf einer Siebenerskala wirkt ein Sprung von einem halben bis einem Punkt klein. Er kam allein von der Achse; die Daten beider Diagramme waren gleich.") },
      ],
      note: x(
        "Yang et al. (2021): online workers in Studies 1–4, PhD students in Study 5; each person rated both kinds of chart. Study 3 and 4 averages pool warned and unwarned people. This chart's axis runs over the whole 1–7 scale. Dashboards are in No. 37.",
        "Yang et al. (2021): punëtorë në internet në studimet 1–4, doktorantë në studimin 5; çdo person vlerësoi të dy llojet e grafikëve. Mesataret e studimeve 3 dhe 4 bashkojnë të paralajmëruarit dhe të tjerët. Boshti i këtij grafiku shtrihet në gjithë shkallën 1–7. Panelet e treguesve janë te Nr. 37.",
        "Yang et al. (2021): Online-Arbeitskräfte in Studien 1–4, Doktoranden in Studie 5; jede Person bewertete beide Diagrammarten. Die Mittelwerte der Studien 3 und 4 fassen Gewarnte und Ungewarnte zusammen. Die Achse dieses Diagramms umfasst die ganze Skala 1–7. Dashboards stehen in Nr. 37."),
      source: ["chart-yang-2021"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("What the eye", "Çfarë lexon", "Was das Auge"), x("reads first", "syri i pari", "zuerst liest")],
      lead: x(
        "A chart turns a number into a length, a position, an angle or an area, and the eye judges each one differently. The rule about zero follows from that: it binds where length carries the value and loosens where position does. Five cases cover most charts in a review.",
        "Një grafik e kthen numrin në gjatësi, pozicion, kënd ose sipërfaqe, dhe syri e gjykon secilin ndryshe. Rregulli për zeron vjen prej kësaj: vlen fort ku vlerën e mbart gjatësia dhe lirohet ku e mbart pozicioni. Pesë raste mbulojnë shumicën e grafikëve në një rishikim.",
        "Ein Diagramm macht aus einer Zahl eine Länge, eine Lage, einen Winkel oder eine Fläche, und das Auge beurteilt jedes anders. Daraus folgt die Null-Regel: Sie gilt streng, wo die Länge den Wert trägt, und lockert sich, wo die Lage ihn trägt. Fünf Fälle decken die meisten Diagramme ab."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Bars", "Shtyllat", "Balken"), p: x("read by length: the axis starts at zero, or the length lies", "lexohen nga gjatësia: boshti nis nga zero, ose gjatësia gënjen", "an der Länge gelesen: Die Achse beginnt bei null, sonst lügt die Länge") },
          { h: x("Lines and dots", "Vijat dhe pikat", "Linien und Punkte"), p: x("read by position and slope; a zero baseline may not be needed", "lexohen nga pozicioni dhe pjerrësia; zeroja mund të mos duhet", "an Lage und Steigung gelesen; eine Nulllinie ist nicht immer nötig") },
          { h: x("Areas and bubbles", "Sipërfaqet dhe flluskat", "Flächen und Blasen"), p: x("judged less accurately than angles, and both less than position", "gjykohen më pak saktë se këndet, dhe të dyja më pak se pozicioni", "ungenauer beurteilt als Winkel, beide ungenauer als die Lage") },
          { h: x("Too narrow a range", "Shtrirje shumë e ngushtë", "Zu enger Bereich"), p: x("small effects look big: on the narrowest axis, half were called big", "efektet e vogla duken të mëdha: në boshtin më të ngushtë, gjysma u quajtën të mëdha", "kleine Effekte wirken groß: bei engster Achse galt die Hälfte als groß") },
          { h: x("Too wide a range", "Shtrirje shumë e gjerë", "Zu weiter Bereich"), p: x("big effects look small: on a full axis, 86% were called null or small", "efektet e mëdha duken të vogla: në boshtin e plotë, 86% u quajtën zero ose të vogla", "große Effekte wirken klein: bei voller Achse galten 86 % als null oder klein") },
        ] },
        { type: "p", text: x(
          "For lines the evidence is mixed. Correll and colleagues found that a cut axis raised the felt size of a change as much for lines as for bars. Jannetje Driessen and colleagues showed 247 Americans a line chart about a made-up bird; the story around it moved their judgement far more than the axis did.",
          "Për vijat provat janë të përziera. Correll dhe kolegët gjetën se boshti i prerë e rriti madhësinë e ndier të ndryshimit po aq për vijat sa për shtyllat. Jannetje Driessen dhe kolegët u treguan 247 amerikanëve një grafik me vijë për numrin e një zogu të trilluar; historia rreth tij e lëvizi gjykimin shumë më tepër se boshti.",
          "Bei Linien ist die Lage gemischt. Correll und Kollegen fanden, dass eine gekappte Achse den gefühlten Umfang einer Änderung bei Linien so stark hob wie bei Balken. Driessen und Kollegen zeigten 247 Amerikanern ein Liniendiagramm zu einem erfundenen Vogel; die Geschichte dazu bewegte das Urteil weit mehr als die Achse.") },
      ],
      note: x(
        "Rows grouped by the editors from Yang et al. (2021), Heer & Bostock (2010), who repeated classic tests with 50 people per chart, and Witt (2019), 57 students in five experiments. Driessen et al. (2022): judgement on a 1–5 scale, 1.86 points for the story; the axis mattered only with literacy left out.",
        "Rreshtat të grupuara nga redaksia nga Yang et al. (2021), Heer & Bostock (2010), që përsëritën provat klasike me 50 vetë për grafik, dhe Witt (2019), 57 studentë në pesë eksperimente. Driessen et al. (2022): gjykimi në shkallën 1–5, 1,86 pikë nga historia; boshti peshoi vetëm kur njohja e grafikëve mbetej jashtë.",
        "Zeilen von der Redaktion gruppiert nach Yang et al. (2021), Heer & Bostock (2010), die klassische Tests mit 50 Personen je Diagramm wiederholten, und Witt (2019), 57 Studierende in fünf Experimenten. Driessen et al. (2022): Urteil auf einer Skala 1–5, 1,86 Punkte durch die Geschichte; die Achse zählte nur ohne Kompetenzmaß."),
      source: ["chart-yang-2021", "chart-heer-2010", "chart-witt-2019", "chart-correll-2020", "chart-driessen-2022"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("A warning helps,", "Paralajmërimi", "Eine Warnung hilft,"), x("a little", "ndihmon, pak", "ein wenig")],
      lead: x(
        "In three of Yang's studies, some people first read a short explanation of how a cut axis makes differences look larger. The truncation effect, the extra rating that cut charts got over full ones, shrank with the warning in each study. It did not go away.",
        "Në tri nga studimet e Yang-ut, disa njerëz lexuan më parë një shpjegim të shkurtër se si boshti i prerë i bën ndryshimet të duken më të mëdha. Efekti i prerjes, vlerësimi shtesë që morën grafikët e prerë kundrejt të plotëve, u zvogëlua me paralajmërimin në çdo studim. Nuk u zhduk.",
        "In drei von Yangs Studien lasen manche vorher eine kurze Erklärung, wie eine gekappte Achse Unterschiede größer wirken lässt. Der Kappungseffekt, also die zusätzliche Bewertung gekappter gegenüber vollen Diagrammen, schrumpfte mit der Warnung in jeder Studie. Er verschwand nicht."),
      blocks: [
        { type: "pairs", from: x("No warning", "Pa paralajmërim", "Ohne Warnung"), to: x("Warning", "Me paralajmërim", "Mit Warnung"), max: 1.2, source: ["chart-yang-2021"],
          label: x("Truncation effect: extra rating for cut charts, points on the 1 to 7 scale, by study", "Efekti i prerjes: vlerësimi shtesë për grafikët e prerë, pikë në shkallën 1 deri 7, sipas studimit", "Kappungseffekt: Mehrbewertung gekappter Diagramme, Punkte auf der Skala 1 bis 7, nach Studie"),
          rows: [
            { k: x("Study 3, online", "Studimi 3, në internet", "Studie 3, online"), a: 0.79, an: dec("0.79"), b: 0.63, bn: dec("0.63") },
            { k: x("Study 4, online, two days", "Studimi 4, në internet, dy ditë", "Studie 4, online, zwei Tage"), a: 1.08, an: dec("1.08"), b: 0.55, bn: dec("0.55") },
            { k: x("Study 5, PhD students", "Studimi 5, doktorantë", "Studie 5, Doktoranden"), a: 0.62, an: dec("0.62"), b: 0.25, bn: dec("0.25"), alert: true },
          ] },
        { type: "p", text: x(
          "Training helped little more. Unwarned, PhD students in statistics, psychology and economics were misled less than those in history and English; warned, both ended level, and warned quantitative students still showed the effect. Correll and colleagues marked the cut with a broken axis or a fading bar: no significant difference.",
          "Formimi ndihmoi pak më shumë. Pa paralajmërim, doktorantët e statistikës, psikologjisë dhe ekonomisë u mashtruan më pak se ata të historisë dhe anglishtes; me paralajmërim, të dy grupet u barazuan, dhe studentët e fushave sasiore të paralajmëruar e treguan prapë efektin. Correll dhe kolegët e shënuan prerjen me bosht të thyer ose me shtyllë që zbehet: asnjë ndryshim i rëndësishëm.",
          "Ausbildung half kaum mehr. Ungewarnt ließen sich Doktoranden aus Statistik, Psychologie und Ökonomie weniger täuschen als aus Geschichte und Anglistik; gewarnt lagen beide gleich, und auch gewarnte Quantitative zeigten den Effekt. Correll und Kollegen markierten den Schnitt mit gebrochener Achse oder auslaufendem Balken: kein signifikanter Unterschied.") },
        { type: "callout", reading: true, text: x(
          "The eye reads the picture before the reader reads the axis. A label explains a distortion; only drawing the chart differently removes it.",
          "Syri e lexon imazhin para se lexuesi të lexojë boshtin. Një shënim e shpjegon shtrembërimin; vetëm vizatimi ndryshe i grafikut e heq.",
          "Das Auge liest das Bild, bevor der Leser die Achse liest. Ein Hinweis erklärt eine Verzerrung; nur eine andere Zeichnung beseitigt sie.") },
      ],
      note: x(
        "Yang et al. (2021), Journal of Applied Research in Memory and Cognition; the editors read the accepted manuscript. Study 4 repeated the ratings a day later and the warning still held. Correll et al. (2020): three experiments with 40, 32 and 25 people; those who read values correctly still saw the gap larger.",
        "Yang et al. (2021), Journal of Applied Research in Memory and Cognition; redaksia lexoi dorëshkrimin e pranuar. Studimi 4 i përsëriti vlerësimet një ditë më vonë dhe paralajmërimi vazhdonte të vepronte. Correll et al. (2020): tri eksperimente me 40, 32 dhe 25 vetë; ata që i lexuan saktë vlerat e panë prapë hendekun më të madh.",
        "Yang et al. (2021), Journal of Applied Research in Memory and Cognition; die Redaktion las das angenommene Manuskript. Studie 4 wiederholte die Bewertung einen Tag später, die Warnung wirkte noch. Correll et al. (2020): drei Experimente mit 40, 32 und 25 Personen; wer die Werte richtig las, sah die Lücke trotzdem größer."),
      source: ["chart-yang-2021", "chart-correll-2020"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("A number for", "Një numër për", "Eine Zahl für"), x("the distortion", "shtrembërimin", "die Verzerrung")],
      lead: x(
        "Edward Tufte called it the lie factor; researchers since have used the graph discrepancy index. It sets the change the eye sees against the change in the data: the percentage change in bar length over the percentage change in the data, minus one, times 100. A faithful chart scores zero.",
        "Edward Tufte e quajti faktori i gënjeshtrës; studiuesit më pas kanë përdorur indeksin e mospërputhjes së grafikut. Ai e vë ndryshimin që sheh syri përballë ndryshimit në të dhëna: ndryshimi në përqindje i gjatësisë së shtyllës mbi ndryshimin në përqindje të të dhënave, minus një, herë 100. Një grafik besnik merr zero.",
        "Edward Tufte nannte es den Lügenfaktor; Forschende nutzen seither den Graph Discrepancy Index. Er stellt die Änderung, die das Auge sieht, der Änderung der Daten gegenüber: prozentuale Änderung der Balkenlänge durch prozentuale Änderung der Daten, minus eins, mal 100. Ein treues Diagramm hat null."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("500", "500", "500"), t: x("the index of every cut chart in Yang's studies: bars showed the gap six times its size", "indeksi i çdo grafiku të prerë në studimet e Yang-ut: shtyllat e treguan hendekun gjashtë herë më të madh", "Index jedes gekappten Diagramms bei Yang: Die Balken zeigten die Lücke sechsfach") },
          { n: x("86%", "86%", "86 %"), t: x("of effects called null or small on an axis over the full range; on the narrowest, 49% of trials called big", "e efekteve u quajtën zero ose të vogla në boshtin e plotë; në më të ngushtin, 49% e provave u quajtën të mëdha", "der Effekte galten bei voller Achse als null oder klein; bei engster Achse 49 % der Versuche als groß") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("Change in the data", "Ndryshimi në të dhëna", "Änderung der Daten"), p: x("between two bars, the change in the values, in percent", "mes dy shtyllave, ndryshimi i vlerave, në përqindje", "zwischen zwei Balken die Änderung der Werte in Prozent") },
          { h: x("Change in the ink", "Ndryshimi në bojë", "Änderung der Tinte"), p: x("the change in the visible length of the bars, in percent", "ndryshimi i gjatësisë së dukshme të shtyllave, në përqindje", "die Änderung der sichtbaren Balkenlänge in Prozent") },
          { h: x("The index", "Indeksi", "Der Index"), p: x("(ink ÷ data − 1) × 100: zero is faithful, 500 is six times", "(bojë ÷ të dhëna − 1) × 100: zero është besnik, 500 është gjashtë herë", "(Tinte ÷ Daten − 1) × 100: null ist treu, 500 ist sechsfach") },
        ] },
      ],
      note: x(
        "Yang et al. (2021), Supplemental Information, call the index an operationalisation of Tufte's lie factor. Witt (2019), Meta-Psychology, advises a range of about 1.5 standard deviations centred on the mean, the same for all charts that are compared. The rows are the editors' summary.",
        "Yang et al. (2021), Informacioni shtesë, e quajnë indeksin një operacionalizim të faktorit të gënjeshtrës të Tufte-s. Witt (2019), Meta-Psychology, këshillon një shtrirje rreth 1,5 devijime standarde rreth mesatares, të njëjtën për të gjithë grafikët që krahasohen. Rreshtat janë përmbledhje e redaksisë.",
        "Yang et al. (2021), Zusatzmaterial, nennen den Index eine Operationalisierung von Tuftes Lügenfaktor. Witt (2019), Meta-Psychology, rät zu einem Bereich von etwa 1,5 Standardabweichungen um den Mittelwert, gleich für alle verglichenen Diagramme. Die Zeilen fasst die Redaktion zusammen."),
      source: ["chart-yang-2021", "chart-witt-2019"],
    },
    {
      id: "tool", tool: "/tools/sigma-control-chart/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The chart check", "Kontrolli i grafikut", "Der Diagramm-Check"), x("before the review", "para rishikimit", "vor dem Review")],
      lead: x(
        "Sigma & Control Chart draws the daily rate on an axis from zero, with a centre line and control limits, and flags a point beyond a limit, eight in a row on one side, or six rising or falling. Judge a line by those limits, not by its slope, and run this card over every chart before the review.",
        "Sigma & Control Chart e vizaton normën ditore në një bosht nga zero, me një vijë qendrore dhe kufij kontrolli, dhe shënon një pikë jashtë kufirit, tetë radhazi në njërën anë, ose gjashtë që rriten a bien. Gjykoje vijën nga këta kufij, jo nga pjerrësia, dhe kaloje këtë kartë mbi çdo grafik para rishikimit.",
        "Sigma & Control Chart zeichnet die Tagesrate ab null, mit Mittellinie und Eingriffsgrenzen, und markiert Punkte jenseits einer Grenze, acht in Folge auf einer Seite oder sechs steigend oder fallend. Beurteilen Sie Linien an diesen Grenzen, nicht an der Steilheit, und prüfen Sie jedes Diagramm vor dem Review mit dieser Karte."),
      blocks: [
        { type: "form", items: [
          { h: x("Where the axis starts", "Ku nis boshti", "Wo die Achse beginnt"), hint: x("bars from zero; if not, say so on the chart and say why", "shtyllat nga zero; nëse jo, thuaje në grafik dhe thuaj pse", "Balken ab null; sonst im Diagramm sagen, dass und warum nicht") },
          { h: x("Bars or a line", "Shtylla apo vijë", "Balken oder Linie"), hint: x("a cut axis only for lines and dots, never for bars", "bosht i prerë vetëm për vija dhe pika, kurrë për shtylla", "gekappte Achse nur für Linien und Punkte, nie für Balken") },
          { h: x("Ink against data", "Boja kundrejt të dhënave", "Tinte gegen Daten"), hint: x("the change in the bars against the change in the numbers", "ndryshimi te shtyllat kundrejt ndryshimit te numrat", "die Änderung der Balken gegen die Änderung der Zahlen") },
          { h: x("One scale", "Një shkallë", "Eine Skala"), hint: x("charts that are compared share the same axis", "grafikët që krahasohen ndajnë të njëjtin bosht", "verglichene Diagramme teilen dieselbe Achse") },
          { h: x("No areas for values", "Pa sipërfaqe për vlera", "Keine Flächen für Werte"), hint: x("bubbles and squares only where precision does not matter", "flluska dhe katrorë vetëm ku saktësia nuk ka rëndësi", "Blasen und Quadrate nur, wo Genauigkeit nicht zählt") },
          { h: x("Limits, not looks", "Kufijtë, jo pamja", "Grenzen, nicht Optik"), hint: x("a jump is a signal only when it breaks a control rule", "një kërcim është sinjal vetëm kur shkel një rregull kontrolli", "ein Sprung ist nur ein Signal, wenn er eine Regel verletzt") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Yang et al. (2021), who advise against cutting the axis of bar charts, Witt (2019), who advises one range for compared charts, Heer & Bostock (2010) on areas, and Correll et al. (2020), who note that control charts are read against expected values. It has not been tested.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Yang et al. (2021), që këshillojnë të mos pritet boshti i grafikëve me shtylla, Witt (2019), që këshillon një shtrirje për grafikët që krahasohen, Heer & Bostock (2010) për sipërfaqet, dhe Correll et al. (2020), që vërejnë se grafikët e kontrollit lexohen kundrejt vlerave të pritura. Nuk është provuar.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Yang et al. (2021), die raten, die Achse von Balkendiagrammen nicht zu kappen, Witt (2019), der einen Bereich für verglichene Diagramme rät, Heer & Bostock (2010) zu Flächen und Correll et al. (2020), wonach Regelkarten an Erwartungswerten gelesen werden. Sie ist nicht geprüft."),
      source: ["chart-yang-2021", "chart-witt-2019", "chart-heer-2010", "chart-correll-2020"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
