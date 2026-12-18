// Management Review, No. 154: Social loafing, when the team does less than its members: students who clapped and shouted
// less in groups, how much of the loss is coordination and how much is effort, why effort follows what it buys, what 78
// studies found and what removes the effect, why people do not report it, inspectors who missed more after a robot, and
// one name per task. Block: People.
// Facts and their sources: docs/revista/management-review-nr-154.md. Read in full: Latané, Williams & Harkins (1979,
// Journal of Personality and Social Psychology, read in a university course copy), Karau & Williams (1993, Journal of
// Personality and Social Psychology, read in a copy of the journal pages), Cymek, Truckenbrodt & Onnasch (2023, Frontiers
// in Robotics and AI, PubMed Central PMC10623551) and Gavala-González et al. (2026, Applied Sciences, open access). Not
// used: Forsyth et al. (2002), off the point; Alnuaimi et al. (2010) and Liden et al. (2004), no open copy could be read;
// Ringelmann's rope pulls and Ingham et al. (1974) appear only as reported by Latané, Williams & Harkins.
// Visual inspection is in No. 125, the second check in No. 95, leading by example in No. 141, feedback in No. 19,
// psychological safety in No. 4. Not repeated.
import { x, pc } from "../common.js";

// "0.44" in English, "0,44" in Albanian and German.
const dec = (n) => x(n, n.replace(/\./g, ","), n.replace(/\./g, ","));

export default {
  number: 154,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Social loafing:", "Përtacia shoqërore:", "Soziales Faulenzen:"), x("when the team does less than its members", "kur ekipi bën më pak se anëtarët e vet", "wenn das Team weniger leistet als seine Mitglieder")],
  sub: x(
    "Students who clapped and shouted less in groups, how much of the loss is coordination and how much is effort, what 78 studies found and what removes the effect, why people do not report it, inspectors who missed more after a robot, and one name per task.",
    "Studentë që duartrokitën dhe bërtitën më pak në grup, sa nga humbja vjen nga koordinimi dhe sa nga përpjekja, çfarë gjetën 78 studime dhe çfarë e heq efektin, pse njerëzit nuk e raportojnë, kontrollues që humbën më shumë defekte pas një roboti, dhe një emër për çdo detyrë.",
    "Studierende, die in Gruppen leiser klatschten und riefen, wie viel des Verlusts Koordination ist und wie viel Anstrengung, was 78 Studien fanden und was den Effekt beseitigt, warum Menschen ihn nicht berichten, Prüfende, die nach einem Roboter mehr übersahen, und ein Name pro Aufgabe."),
  seo: x(
    "Social loafing: why people try less in groups, how much is effort and how much coordination, what 78 studies found, and one name for every task.",
    "Përtacia shoqërore: pse njerëzit përpiqen më pak në grup, sa është përpjekje e sa koordinim, çfarë gjetën 78 studime, dhe një emër për çdo detyrë.",
    "Soziales Faulenzen: warum Menschen sich in Gruppen weniger anstrengen, was Anstrengung und was Koordination ist, was 78 Studien fanden, ein Name pro Aufgabe."),
  feature: x(
    "Work done together is often less than the sum of the same people working alone. Issue 154 shows how much quieter students clapped and shouted in groups, how much of the loss was coordination and how much was effort, why effort follows what it buys, what 78 studies found about the conditions that remove the effect, why people do not notice it in themselves, how inspectors missed more after a robot had checked first, and ends with one name per task.",
    "Puna e bërë bashkë shpesh është më pak se shuma e të njëjtëve njerëz kur punojnë vetëm. Numri 154 tregon sa më ulët duartrokitën dhe bërtitën studentët në grup, sa nga humbja ishte koordinim dhe sa përpjekje, pse përpjekja ndjek atë që sjell, çfarë gjetën 78 studime për kushtet që e heqin efektin, pse njerëzit nuk e vënë re te vetja, si humbën më shumë defekte kontrolluesit pasi një robot kishte kontrolluar i pari, dhe mbyllet me një emër për çdo detyrë.",
    "Gemeinsame Arbeit ist oft weniger als die Summe derselben Menschen, wenn sie allein arbeiten. Ausgabe 154 zeigt, wie viel leiser Studierende in Gruppen klatschten und riefen, wie viel des Verlusts Koordination war und wie viel Anstrengung, warum Anstrengung dem folgt, was sie bringt, was 78 Studien über die Bedingungen fanden, die den Effekt beseitigen, warum Menschen ihn an sich selbst nicht bemerken, wie Prüfende mehr übersahen, nachdem ein Roboter zuerst geprüft hatte, und endet mit einem Namen pro Aufgabe."),
  figure: { n: pc(74), by: "Latané, Williams & Harkins, 1979", t: x(
    "as loud as alone: how hard students shouted when they believed five others were shouting with them. In fact they shouted alone.",
    "aq fort sa vetëm: kaq fort bërtitën studentët kur besonin se pesë të tjerë po bërtisnin me ta. Në fakt bërtitën vetëm.",
    "so laut wie allein: so kräftig riefen Studierende, wenn sie glaubten, fünf andere riefen mit. Tatsächlich riefen sie allein.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Many hands, less noise", "Shumë duar, më pak zhurmë", "Viele Hände, weniger Lärm") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("What 78 studies found", "Çfarë gjetën 78 studime", "Was 78 Studien fanden") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("One name per task", "Një emër për çdo detyrë", "Ein Name pro Aufgabe") },
  ],
  sources: ["loafing-latane-1979", "loafing-karau-williams-1993", "loafing-cymek-2023", "loafing-gavala-2026"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Most work in organisations is done in groups, and the result is usually counted for the group. A manager who adds a person to a team expects more output. Before that, it helps to know when people quietly do less in a group, and what keeps them from it.",
        "Shumica e punës në organizata bëhet në grup, dhe rezultati zakonisht numërohet për grupin. Një menaxher që shton një person në ekip pret më shumë rezultat. Para kësaj, ndihmon të dish kur njerëzit bëjnë në heshtje më pak në grup, dhe çfarë i ndalon.",
        "Die meiste Arbeit in Organisationen geschieht in Gruppen, und das Ergebnis wird meist für die Gruppe gezählt. Wer einem Team eine Person hinzufügt, erwartet mehr Leistung. Vorher hilft es zu wissen, wann Menschen in der Gruppe still weniger tun und was sie davon abhält."),
      body: x(
        "In 1979, six students in a group made 40% of the noise of six alone; half of the loss was effort, not coordination. A review of 78 studies found the effect robust, and found it almost gone when each person's part could be seen, was unique or mattered. People rarely report it. Inspectors missed more after a robot. A card with one name per task closes the issue.",
        "Më 1979, gjashtë studentë në grup bënë 40% të zhurmës së gjashtë vetëve kur ishin vetëm; gjysma e humbjes ishte përpjekje, jo koordinim. Një rishikim i 78 studimeve e gjeti efektin të qëndrueshëm, dhe pothuajse të zhdukur kur pjesa e secilit shihej, ishte e vetme ose kishte rëndësi. Njerëzit rrallë e raportojnë. Kontrolluesit humbën më shumë defekte pas një roboti. Një kartë me një emër për çdo detyrë e mbyll numrin.",
        "1979 machten sechs Studierende in der Gruppe 40 % des Lärms von sechs Einzelnen; die Hälfte des Verlusts war Anstrengung, nicht Koordination. Eine Übersicht über 78 Studien fand den Effekt robust und fast verschwunden, wenn der Beitrag jedes Einzelnen sichtbar, einzigartig oder bedeutsam war. Menschen berichten ihn selten. Prüfende übersahen nach einem Roboter mehr. Eine Karte mit einem Namen pro Aufgabe schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Many hands,", "Shumë duar,", "Viele Hände,"), x("less noise", "më pak zhurmë", "weniger Lärm")],
      lead: x(
        "Bibb Latané, Kipling Williams and Stephen Harkins asked groups of six male students at Ohio State University to clap or cheer for five seconds as loud as they could, alone, in pairs, in fours and all six together, and measured the sound pressure. The more people, the more noise. But not in proportion.",
        "Bibb Latané, Kipling Williams dhe Stephen Harkins u kërkuan grupeve prej gjashtë studentësh meshkuj në Universitetin Shtetëror të Ohajos të duartrokisnin ose të brohoritnin për pesë sekonda sa më fort, vetëm, në çifte, në katërshe dhe të gjashtë bashkë, dhe matën presionin e zërit. Sa më shumë njerëz, aq më shumë zhurmë. Por jo në përpjesëtim.",
        "Bibb Latané, Kipling Williams und Stephen Harkins baten Gruppen von sechs männlichen Studierenden der Ohio State University, fünf Sekunden so laut wie möglich zu klatschen oder zu jubeln, allein, zu zweit, zu viert und alle sechs zusammen, und maßen den Schalldruck. Je mehr Menschen, desto mehr Lärm. Aber nicht im Verhältnis."),
      blocks: [
        { type: "hbars", max: 100, source: ["loafing-latane-1979"],
          label: x("Sound a group produced, as a share of the sum of its members alone, clapping and cheering (1979)", "Zhurma që bëri një grup, si pjesë e shumës së anëtarëve kur ishin vetëm, duartrokitje dhe brohoritje (1979)", "Schall einer Gruppe als Anteil an der Summe ihrer Mitglieder allein, Klatschen und Jubeln (1979)"),
          items: [
            { k: x("Alone", "Vetëm", "Allein"), v: 100, n: pc(100) },
            { k: x("Two", "Dy", "Zwei"), v: 71, n: pc(71) },
            { k: x("Four", "Katër", "Vier"), v: 51, n: pc(51) },
            { k: x("Six", "Gjashtë", "Sechs"), v: 40, n: pc(40), alert: true },
          ] },
        { type: "p", text: x(
          "The finding was old. The authors open with Ringelmann's rope pulls, as later reported: one man pulled 63 kg, three together 160 kg, eight together 248 kg, less than four times one man. Many hands, the authors write, made light the work.",
          "Gjetja ishte e vjetër. Autorët nisin me tërheqjet e litarit të Ringelmann-it, siç u raportuan më vonë: një burrë tërhoqi 63 kg, tre bashkë 160 kg, tetë bashkë 248 kg, më pak se katërfishi i një burri. Shumë duar, shkruajnë autorët, e bënë punën të lehtë.",
          "Der Befund war alt. Die Autoren beginnen mit Ringelmanns Seilziehen, wie später berichtet: ein Mann zog 63 kg, drei zusammen 160 kg, acht zusammen 248 kg, weniger als das Vierfache eines Mannes. Viele Hände, schreiben die Autoren, machten die Arbeit leicht.") },
        { type: "callout", reading: true, text: x(
          "Adding a person to a team adds a pair of hands. It does not always add the effort that comes with them.",
          "Shtimi i një personi në ekip shton një palë duar. Jo gjithmonë shton përpjekjen që vjen me to.",
          "Eine Person mehr im Team bringt ein Paar Hände mehr. Nicht immer die Anstrengung, die dazugehört.") },
      ],
      note: x(
        "Latané, Williams & Harkins (1979), Journal of Personality and Social Psychology, Experiment 1: eight groups of six, measured in a soundproofed laboratory. The rope pulls are given as the authors report them, not from the original. Leading by example is in No. 141.",
        "Latané, Williams & Harkins (1979), Journal of Personality and Social Psychology, eksperimenti 1: tetë grupe me nga gjashtë, të matur në një laborator të izoluar nga zhurma. Tërheqjet e litarit jepen siç i raportojnë autorët, jo nga origjinali. Udhëheqja me shembull është te Nr. 141.",
        "Latané, Williams & Harkins (1979), Journal of Personality and Social Psychology, Experiment 1: acht Gruppen zu sechs, gemessen in einem schallisolierten Labor. Das Seilziehen ist so wiedergegeben, wie die Autoren es berichten, nicht aus dem Original. Führen durch Vorbild steht in Nr. 141."),
      source: ["loafing-latane-1979"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Half coordination,", "Gjysma koordinim,", "Halb Koordination,"), x("half effort", "gjysma përpjekje", "halb Anstrengung")],
      lead: x(
        "Part of a group's loss is plain coordination: voices and hands do not peak at the same instant. To separate it, the second experiment gave six groups of six blindfolds and headphones with recorded shouting. Sometimes a student shouted alone while told that one or five others were shouting too.",
        "Një pjesë e humbjes së grupit është thjesht koordinim: zërat dhe duart nuk arrijnë kulmin në të njëjtin çast. Për ta ndarë, eksperimenti i dytë u dha gjashtë grupeve me nga gjashtë sy të lidhur dhe kufje me britma të regjistruara. Ndonjëherë një student bërtiste vetëm, ndërsa i thuhej se edhe një ose pesë të tjerë po bërtisnin.",
        "Ein Teil des Gruppenverlusts ist schlicht Koordination: Stimmen und Hände erreichen ihren Höhepunkt nicht im selben Augenblick. Um ihn zu trennen, bekamen im zweiten Experiment sechs Gruppen zu sechs Augenbinden und Kopfhörer mit aufgezeichnetem Rufen. Manchmal rief ein Student allein, während man ihm sagte, einer oder fünf andere riefen mit."),
      blocks: [
        { type: "pairs", from: x("Real group", "Grup i vërtetë", "Echte Gruppe"), to: x("Believed group", "Grup i besuar", "Geglaubte Gruppe"), max: 100, source: ["loafing-latane-1979"],
          label: x("Shouting as a share of the same people shouting alone, by group size (1979)", "Britma si pjesë e të njëjtëve njerëz kur bërtasin vetëm, sipas madhësisë së grupit (1979)", "Rufen als Anteil derselben Menschen beim Rufen allein, nach Gruppengröße (1979)"),
          rows: [
            { k: x("Two", "Dy", "Zwei"), a: 66, an: pc(66), b: 82, bn: pc(82) },
            { k: x("Six", "Gjashtë", "Sechs"), a: 36, an: pc(36), b: 74, bn: pc(74), alert: true },
          ] },
        { type: "p", text: x(
          "In a believed group, coordination cannot fail, because there is no one to coordinate with; what is lost there is effort. For shouting, the authors conclude that half of the loss was due to poor coordination and half to social loafing.",
          "Në një grup të besuar, koordinimi nuk mund të dështojë, sepse nuk ka me kë të koordinohesh; ajo që humbet atje është përpjekja. Për britmat, autorët përfundojnë se gjysma e humbjes vinte nga koordinimi i dobët dhe gjysma nga përtacia shoqërore.",
          "In einer geglaubten Gruppe kann Koordination nicht scheitern, denn es gibt niemanden, mit dem man sich abstimmen müsste; was dort verloren geht, ist Anstrengung. Für das Rufen schließen die Autoren, dass die Hälfte des Verlusts auf schlechte Koordination und die Hälfte auf soziales Faulenzen zurückging.") },
      ],
      note: x(
        "Latané, Williams & Harkins (1979), Experiment 2: sound pressure measured per trial. An earlier rope study, as the authors report it, also found blindfolded people pulling less when they believed others pulled too. Their explanation: in a group, no one's output can be told apart, so no one gets credit or blame.",
        "Latané, Williams & Harkins (1979), eksperimenti 2: presioni i zërit i matur për çdo provë. Një studim i mëparshëm me litar, siç e raportojnë autorët, gjeti gjithashtu se njerëzit me sy të lidhur tërhiqnin më pak kur besonin se tërhiqnin edhe të tjerë. Shpjegimi i tyre: në grup, rezultati i askujt nuk dallohet, kështu askush nuk merr meritë ose faj.",
        "Latané, Williams & Harkins (1979), Experiment 2: Schalldruck je Durchgang gemessen. Eine frühere Seilstudie fand, wie die Autoren berichten, ebenfalls, dass Menschen mit Augenbinde schwächer zogen, wenn sie glaubten, andere zögen mit. Ihre Erklärung: In der Gruppe lässt sich niemandes Leistung unterscheiden, also bekommt niemand Lob oder Tadel."),
      source: ["loafing-latane-1979"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Effort follows", "Përpjekja ndjek", "Anstrengung folgt dem,"), x("what it buys", "atë që sjell", "was sie bringt")],
      lead: x(
        "Steven Karau and Kipling Williams built a model of collective effort: people work hard on a group task only to the degree that they expect their effort to lead to outcomes they value. In a group, that path has more links than alone, and each can break:",
        "Steven Karau dhe Kipling Williams ndërtuan një model të përpjekjes kolektive: njerëzit punojnë fort në një detyrë grupi vetëm aq sa presin që përpjekja e tyre të çojë te rezultate që i vlerësojnë. Në grup, kjo rrugë ka më shumë hallka se kur je vetëm, dhe secila mund të këputet:",
        "Steven Karau und Kipling Williams bauten ein Modell kollektiver Anstrengung: Menschen strengen sich bei einer Gruppenaufgabe nur so weit an, wie sie erwarten, dass ihre Anstrengung zu Ergebnissen führt, die sie schätzen. In der Gruppe hat dieser Weg mehr Glieder als allein, und jedes kann reißen:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("My effort, my part", "Përpjekja ime, pjesa ime", "Meine Anstrengung, mein Teil"), p: x("does trying harder change what I deliver?", "a e ndryshon atë që jap përpjekja më e madhe?", "ändert mehr Anstrengung, was ich liefere?") },
          { h: x("My part, the team's result", "Pjesa ime, rezultati i ekipit", "Mein Teil, das Teamergebnis"), p: x("does my part change the team's result, or would it come out the same without me?", "a e ndryshon pjesa ime rezultatin e ekipit, apo do të dilte njësoj pa mua?", "ändert mein Teil das Teamergebnis, oder käme es ohne mich gleich heraus?") },
          { h: x("The team's result, its outcome", "Rezultati i ekipit, pasoja", "Teamergebnis, Folge"), p: x("does a better result lead to anything: a judgement, a reward, a customer helped?", "a çon një rezultat më i mirë diku: një vlerësim, një shpërblim, një klient i ndihmuar?", "führt ein besseres Ergebnis zu etwas: einem Urteil, einer Belohnung, einem geholfenen Kunden?") },
          { h: x("The outcome, for me", "Pasoja, për mua", "Die Folge, für mich"), p: x("does any of it reach me, and do I care about it?", "a më arrin mua ndonjë gjë prej saj, dhe a më intereson?", "erreicht mich etwas davon, und liegt mir daran?") },
        ] },
        { type: "p", text: x(
          "Alone, the first and the last link are often all there is. In a group, the middle links are where effort leaks: a part that others could cover, a result that no one judges, an outcome shared so widely that it reaches no one.",
          "Kur je vetëm, hallka e parë dhe e fundit shpesh janë gjithçka. Në grup, hallkat e mesit janë ku rrjedh përpjekja: një pjesë që të tjerët mund ta mbulojnë, një rezultat që askush nuk e gjykon, një pasojë e ndarë aq gjerë sa nuk arrin askënd.",
          "Allein sind das erste und das letzte Glied oft alles. In der Gruppe versickert die Anstrengung in den mittleren Gliedern: ein Teil, den andere abdecken könnten, ein Ergebnis, das niemand beurteilt, eine Folge, so breit verteilt, dass sie niemanden erreicht.") },
      ],
      note: x(
        "Karau & Williams (1993), Journal of Personality and Social Psychology: the collective effort model, built on expectancy-value theory. The questions and the paragraph after them are the editors' reading of it. Feedback is in No. 19.",
        "Karau & Williams (1993), Journal of Personality and Social Psychology: modeli i përpjekjes kolektive, i ndërtuar mbi teorinë pritshmëri-vlerë. Pyetjet dhe paragrafi pas tyre janë leximi i redaksisë. Komenti që ndryshon sjelljen është te Nr. 19.",
        "Karau & Williams (1993), Journal of Personality and Social Psychology: das Modell kollektiver Anstrengung, aufgebaut auf der Erwartung-mal-Wert-Theorie. Die Fragen und der Absatz danach sind die Lesart der Redaktion. Feedback steht in Nr. 19."),
      source: ["loafing-karau-williams-1993"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("What 78 studies", "Çfarë gjetën", "Was 78 Studien"), x("found", "78 studime", "fanden")],
      lead: x(
        "Karau and Williams pooled 78 studies with 163 comparisons of people working alone and together. In 79% of comparisons people did less together; the average effect size was 0.44, between small and medium. Then they looked at when it grew and when it vanished.",
        "Karau dhe Williams bashkuan 78 studime me 163 krahasime të njerëzve që punonin vetëm dhe bashkë. Në 79% të krahasimeve njerëzit bënë më pak bashkë; madhësia mesatare e efektit ishte 0,44, mes të voglës dhe të mesmes. Pastaj panë kur rritej dhe kur zhdukej.",
        "Karau und Williams fassten 78 Studien mit 163 Vergleichen von Menschen allein und zusammen zusammen. In 79 % der Vergleiche taten Menschen gemeinsam weniger; die mittlere Effektstärke war 0,44, zwischen klein und mittel. Dann sahen sie, wann der Effekt wuchs und wann er verschwand."),
      blocks: [
        { type: "hbars", max: 1, source: ["loafing-karau-williams-1993"],
          label: x("Average effect size of social loafing (d), by condition, 163 comparisons (1993)", "Madhësia mesatare e efektit të përtacisë shoqërore (d), sipas kushtit, 163 krahasime (1993)", "Mittlere Effektstärke des sozialen Faulenzens (d), nach Bedingung, 163 Vergleiche (1993)"),
          items: [
            { k: x("Task of low value", "Detyrë me vlerë të ulët", "Aufgabe mit geringem Wert"), v: 0.9, n: dec("0.90"), alert: true },
            { k: x("Own part seen only alone", "Pjesa vetjake shihet vetëm kur je vetëm", "Eigener Teil nur allein sichtbar"), v: 0.59, n: dec("0.59") },
            { k: x("All comparisons", "Të gjitha krahasimet", "Alle Vergleiche"), v: 0.44, n: dec("0.44") },
            { k: x("Field studies", "Studime në terren", "Feldstudien"), v: 0.25, n: dec("0.25") },
            { k: x("Unique part", "Pjesë e vetme", "Einzigartiger Teil"), v: 0.03, n: dec("0.03") },
          ] },
        { type: "p", text: x(
          "The effect was about gone when the group's result could be compared with others (0.03) and turned negative on tasks of high value (−0.10). Mere acquaintance did not remove it; working with close friends or teammates did. A recent rowing study fits: 136 young rowers, told the tests would decide crews, pulled 288 W alone and 288 W in eights.",
          "Efekti pothuajse zhdukej kur rezultati i grupit mund të krahasohej me të tjerët (0,03) dhe bëhej negativ në detyrat me vlerë të lartë (−0,10). Njohja e thjeshtë nuk e hiqte; puna me miq të ngushtë ose shokë skuadre po. Një rezultat nga kanotazhi përputhet: 136 kanotierë të rinj, të cilëve u qe thënë se testet do të vendosnin ekuipazhet, tërhoqën 288 W vetëm dhe 288 W në tetëshe.",
          "Der Effekt war fast verschwunden, wenn sich das Gruppenergebnis mit anderen vergleichen ließ (0,03), und wurde bei Aufgaben von hohem Wert negativ (−0,10). Bloße Bekanntschaft beseitigte ihn nicht, die Arbeit mit engen Freunden oder Mannschaftskameraden schon. Ein Ergebnis aus dem Rudern passt dazu: 136 junge Ruderer, denen gesagt wurde, die Tests entschieden über die Boote, zogen allein 288 W und im Achter 288 W.") },
      ],
      note: x(
        "Karau & Williams (1993), Table 4: d is a standardised difference; 0.2 counts as small, 0.5 medium, 0.8 large. Only six comparisons used employees. Gavala-González et al. (2026), Applied Sciences: average power on rowing machines over three minutes; the link to evaluation is the editors' reading.",
        "Karau & Williams (1993), tabela 4: d është një diferencë e standardizuar; 0,2 quhet e vogël, 0,5 e mesme, 0,8 e madhe. Vetëm gjashtë krahasime përdorën punonjës. Gavala-González et al. (2026), Applied Sciences: fuqia mesatare në makina kanotazhi për tre minuta; lidhja me vlerësimin është leximi i redaksisë.",
        "Karau & Williams (1993), Tabelle 4: d ist eine standardisierte Differenz; 0,2 gilt als klein, 0,5 als mittel, 0,8 als groß. Nur sechs Vergleiche nutzten Beschäftigte. Gavala-González et al. (2026), Applied Sciences: mittlere Leistung auf Ruderergometern über drei Minuten; die Verbindung zur Bewertung ist die Lesart der Redaktion."),
      source: ["loafing-karau-williams-1993", "loafing-gavala-2026"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Looking,", "Duke parë,", "Hinsehen,"), x("not seeing", "pa vënë re", "nicht sehen")],
      lead: x(
        "Ask people, and they say they tried. In the review, self-rated effort barely differed between alone and together (0.11). Dietlind Helene Cymek, Anna Truckenbrodt and Linda Onnasch therefore measured behaviour: 42 students checked 320 images of circuit boards for defects, alone or after a robot had marked them first.",
        "Pyeti njerëzit, dhe ata thonë se u përpoqën. Në rishikim, përpjekja e vlerësuar nga vetë njerëzit mezi ndryshonte mes punës vetëm dhe bashkë (0,11). Prandaj Dietlind Helene Cymek, Anna Truckenbrodt dhe Linda Onnasch matën sjelljen: 42 studentë kontrolluan 320 imazhe qarqesh elektronike për defekte, vetëm ose pasi një robot i kishte shënuar i pari.",
        "Fragt man Menschen, sagen sie, sie hätten sich angestrengt. In der Übersicht unterschied sich die selbst eingeschätzte Anstrengung allein und gemeinsam kaum (0,11). Dietlind Helene Cymek, Anna Truckenbrodt und Linda Onnasch maßen daher Verhalten: 42 Studierende prüften 320 Bilder von Leiterplatten auf Fehler, allein oder nachdem ein Roboter sie zuerst markiert hatte."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("4.23 → 3.30", "4,23 → 3,30", "4,23 → 3,30"), t: x("of five defects found on average in the last block, alone and after the robot, which had missed those five", "nga pesë defekte të gjetura mesatarisht në bllokun e fundit, vetëm dhe pas robotit, që i kishte humbur ato pesë", "von fünf Fehlern im Schnitt im letzten Block gefunden, allein und nach dem Roboter, der diese fünf übersehen hatte") },
          { n: x("87.5–92%", "87,5–92%", "87,5–92 %"), t: x("of each board's surface uncovered and looked at in both groups, at the same speed", "e sipërfaqes së çdo qarku e zbuluar dhe e parë në të dy grupet, me të njëjtën shpejtësi", "der Fläche jeder Platine in beiden Gruppen aufgedeckt und angesehen, im gleichen Tempo") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("What did not differ", "Çfarë nuk ndryshoi", "Was sich nicht unterschied"), p: x("time per image, area inspected, self-rated effort and felt responsibility", "koha për imazh, sipërfaqja e kontrolluar, përpjekja e vlerësuar vetë dhe përgjegjësia e ndier", "Zeit pro Bild, geprüfte Fläche, selbst eingeschätzte Anstrengung und gefühlte Verantwortung") },
          { h: x("What did", "Çfarë ndryshoi", "Was sich unterschied"), p: x("the defects found where the robot had missed them", "defektet e gjetura aty ku roboti i kishte humbur", "die gefundenen Fehler dort, wo der Roboter sie übersehen hatte") },
          { h: x("The authors' reading", "Leximi i autorëve", "Die Lesart der Autoren"), p: x("looking but not seeing: the eyes kept moving, the mind engaged less", "duke parë pa vënë re: sytë vazhduan të lëviznin, mendja u angazhua më pak", "Hinsehen ohne Sehen: die Augen bewegten sich weiter, der Kopf war weniger beteiligt") },
        ] },
      ],
      note: x(
        "Cymek, Truckenbrodt & Onnasch (2023), Frontiers in Robotics and AI; Karau & Williams (1993) for self-reports. The robot did not really inspect; its marks were prepared and correct until the last block. Visual inspection is in No. 125, the second check in No. 95.",
        "Cymek, Truckenbrodt & Onnasch (2023), Frontiers in Robotics and AI; Karau & Williams (1993) për vetëvlerësimet. Roboti nuk kontrollonte vërtet; shenjat e tij ishin të përgatitura dhe të sakta deri në bllokun e fundit. Kontrolli vizual është te Nr. 125, kontrolli i dytë te Nr. 95.",
        "Cymek, Truckenbrodt & Onnasch (2023), Frontiers in Robotics and AI; Karau & Williams (1993) zu Selbstangaben. Der Roboter prüfte nicht wirklich; seine Markierungen waren vorbereitet und bis zum letzten Block richtig. Sichtprüfung steht in Nr. 125, die zweite Kontrolle in Nr. 95."),
      source: ["loafing-cymek-2023", "loafing-karau-williams-1993"],
    },
    {
      id: "tool", tool: "/tools/action-tracker/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Against the crowd:", "Kundër turmës:", "Gegen die Menge:"), x("one name per task", "një emër për çdo detyrë", "ein Name pro Aufgabe")],
      lead: x(
        "The Action Tracker keeps one list of actions, each with a verb, a name and a date, moves them from open to in progress, done and verified, and gives a weekly review in ten minutes. For team work it does one thing the research asks for: it makes each person's part visible.",
        "Action Tracker mban një listë të vetme veprimesh, secili me një folje, një emër dhe një datë, i kalon nga të hapura në në punë, të kryera dhe të verifikuara, dhe jep një rishikim javor në dhjetë minuta. Për punën në ekip bën një gjë që kërkon kërkimi: e bën të dukshme pjesën e secilit.",
        "Der Action Tracker führt eine Liste von Maßnahmen, jede mit einem Verb, einem Namen und einem Datum, bewegt sie von offen über in Arbeit und erledigt bis geprüft und liefert eine Wochenrunde in zehn Minuten. Für Teamarbeit leistet er etwas, das die Forschung verlangt: Er macht den Teil jedes Einzelnen sichtbar."),
      blocks: [
        { type: "form", items: [
          { h: x("A name, not the team", "Një emër, jo ekipi", "Ein Name, nicht das Team"), hint: x("no action is owned by “we” or “the team”; split it until each part has one person", "asnjë veprim nuk u përket “neve” ose “ekipit”; ndaje derisa çdo pjesë të ketë një person", "keine Maßnahme gehört „uns“ oder „dem Team“; teilen, bis jeder Teil eine Person hat") },
          { h: x("A part only they do", "Një pjesë që e bën vetëm ai", "Ein Teil, den nur sie tun"), hint: x("redundant parts invite loafing; give each person something no one else covers", "pjesët e përsëritura ftojnë përtacinë; jepi secilit diçka që nuk e mbulon askush tjetër", "doppelte Teile laden zum Faulenzen ein; jedem etwas geben, das niemand sonst abdeckt") },
          { h: x("Why it matters", "Pse ka rëndësi", "Warum es zählt"), hint: x("write in the detail whom the action helps; effort fell most on tasks of low value", "shkruaj te detajet kë ndihmon veprimi; përpjekja ra më shumë në detyrat me vlerë të ulët", "im Detail notieren, wem die Maßnahme hilft; die Anstrengung sank am stärksten bei Aufgaben geringen Werts") },
          { h: x("The team's number, weekly", "Numri i ekipit, çdo javë", "Die Teamzahl, wöchentlich"), hint: x("show the group's result against a target or another period in the review", "trego rezultatin e grupit kundrejt një synimi ose një periudhe tjetër në rishikim", "das Gruppenergebnis in der Runde mit einem Ziel oder einem anderen Zeitraum vergleichen") },
          { h: x("Verified, not done", "E verifikuar, jo e kryer", "Geprüft, nicht erledigt"), hint: x("after a robot or a colleague has checked, the next check still counts its own finds", "pasi ka kontrolluar një robot ose një koleg, kontrolli tjetër i numëron prapë gjetjet e veta", "nach einem Roboter oder Kollegen zählt die nächste Prüfung trotzdem ihre eigenen Funde") },
          { h: x("Seen, not blamed", "I dukshëm, jo i fajësuar", "Sichtbar, nicht beschuldigt"), hint: x("a visible part is for help and credit, not for blame (No. 4)", "pjesa e dukshme është për ndihmë dhe meritë, jo për faj (Nr. 4)", "ein sichtbarer Teil dient Hilfe und Anerkennung, nicht Schuld (Nr. 4)") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Karau & Williams (1993) and Cymek et al. (2023); it has not been tested. In the review, loafing was smaller in Eastern than in Western samples and in women than in men; the card does not depend on that. Psychological safety is in No. 4.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Karau & Williams (1993) dhe Cymek et al. (2023); nuk është provuar. Në rishikim, përtacia ishte më e vogël te mostrat lindore se te ato perëndimore dhe te gratë se te burrat; karta nuk varet nga kjo. Siguria psikologjike është te Nr. 4.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Karau & Williams (1993) und Cymek et al. (2023); sie ist nicht geprüft. In der Übersicht war Faulenzen in östlichen Stichproben geringer als in westlichen und bei Frauen geringer als bei Männern; die Karte hängt davon nicht ab. Psychologische Sicherheit steht in Nr. 4."),
      source: ["loafing-karau-williams-1993", "loafing-cymek-2023"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
