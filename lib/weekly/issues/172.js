// Management Review, No. 172: Two curves that rise together, why correlation is not cause and how a team can find out.
// Block: KPIs. Facts and their sources: docs/revista/management-review-nr-172.md. Höfer et al. (2004), Gordon et al.
// (version of April 2018, the main text; the online appendix with the graphs of the single studies was not read),
// Seifert et al. (2022, PubMed Central) and Blake et al. (version of August 2014, with its appendix) were read in full.
// Regression to the mean (No. 82), pilots and A/B tests (No. 69), small numbers (No. 128), Simpson's paradox (No. 132),
// seasonality (No. 148) and misleading charts (No. 168): not repeated.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 172,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Two curves", "Dy kurba që", "Zwei Kurven,"), x("that rise together", "ngjiten bashkë", "die gemeinsam steigen")],
  sub: x(
    "Storks and births around Berlin, five ad campaigns measured twice, five ways two numbers move together, a lesson on causes for students, a large website that switched its ads off, and a card to fill in before anyone says “because”.",
    "Lejlekët dhe lindjet rreth Berlinit, pesë fushata reklamash të matura dy herë, pesë mënyra si dy numra lëvizin bashkë, një mësim për shkaqet me studentë, një faqe e madhe interneti që i fiku reklamat, dhe një kartë për t'u plotësuar para se dikush të thotë “sepse”.",
    "Störche und Geburten rund um Berlin, fünf Werbekampagnen doppelt gemessen, fünf Wege, wie sich zwei Zahlen gemeinsam bewegen, eine Lektion über Ursachen für Studierende, eine große Website, die ihre Werbung abschaltete, und eine Karte, bevor jemand „weil“ sagt."),
  seo: x(
    "Correlation is not cause: storks and births, ads measured twice, five ways two numbers move together, ads switched off, and a card before “because”.",
    "Lidhja nuk është shkak: lejlekët dhe lindjet, reklama të matura dy herë, pesë mënyra si lëvizin dy numra, dhe një kartë para fjalës “sepse”.",
    "Korrelation ist keine Ursache: Störche und Geburten, Werbung doppelt gemessen, fünf Wege zweier Zahlen und eine Karte vor dem „Weil“."),
  feature: x(
    "Two lines climb on the same chart and someone says “because”. For eBay's paid search ads, simple statistics showed a return of more than 4,100%; the company's own experiment showed −63%. Issue 172 shows how storks and births rose together around Berlin, how far five campaigns were overrated when only those who saw the ad were counted, which five things can hide behind a link, what students said after a short lesson, and ends with a card to fill in before the word “because”.",
    "Dy vija ngjiten në të njëjtin grafik dhe dikush thotë “sepse”. Për reklamat e paguara të eBay-t në motorët e kërkimit, statistika e thjeshtë tregoi një kthim mbi 4.100%; eksperimenti i vetë kompanisë tregoi −63%. Numri 172 tregon si u rritën bashkë lejlekët dhe lindjet rreth Berlinit, sa u mbivlerësuan pesë fushata kur u numëruan vetëm ata që e panë reklamën, cilat pesë gjëra fshihen pas një lidhjeje, çfarë thanë studentët pas një mësimi të shkurtër, dhe mbyllet me një kartë para fjalës “sepse”.",
    "Zwei Linien steigen im selben Diagramm, und jemand sagt „weil“. Für eBays bezahlte Suchanzeigen ergab einfache Statistik eine Rendite von über 4.100 %; das eigene Experiment der Firma ergab −63 %. Ausgabe 172 zeigt, wie Störche und Geburten rund um Berlin gemeinsam zunahmen, wie stark fünf Kampagnen überschätzt wurden, wenn man nur die Betrachter der Anzeige zählte, welche fünf Dinge hinter einem Zusammenhang stecken können, was Studierende nach einer kurzen Lektion sagten, und endet mit einer Karte vor dem Wort „weil“."),
  figure: { n: x("−63%", "−63%", "−63 %"), by: "Blake, Nosko & Tadelis, 2014", t: x(
    "was the short-term return on eBay's paid search ads in its own experiment. Simple statistics on the same business had shown more than 4,100%.",
    "ishte kthimi afatshkurtër i reklamave të paguara të eBay-t në kërkim, sipas eksperimentit të vet. Statistika e thjeshtë për të njëjtin biznes kishte treguar mbi 4.100%.",
    "betrug die kurzfristige Rendite von eBays bezahlten Suchanzeigen im eigenen Experiment. Einfache Statistik zum selben Geschäft hatte über 4.100 % gezeigt.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The storks of Brandenburg", "Lejlekët e Brandenburgut", "Die Störche von Brandenburg") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("A lesson in “because”", "Një mësim për “sepse”", "Eine Lektion über das „Weil“") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Before you say “because”", "Para se të thuash “sepse”", "Bevor Sie „weil“ sagen") },
  ],
  sources: ["cause-hoefer-2004", "cause-gordon-2018", "cause-seifert-2022", "cause-blake-2014"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Every monthly meeting has the slide: training hours up, errors down, and a sentence that joins them. The sentence may be right. The slide cannot tell. This issue is about the step between seeing two numbers move and knowing that one moved the other.",
        "Çdo mbledhje mujore e ka atë pamje: orët e trajnimit lart, gabimet poshtë, dhe një fjali që i lidh. Fjalia mund të jetë e drejtë. Grafiku nuk e tregon dot. Ky numër flet për hapin mes të parit të dy numrave që lëvizin dhe të diturit se njëri e lëvizi tjetrin.",
        "Jede Monatsbesprechung hat diese Folie: Schulungsstunden rauf, Fehler runter und ein Satz, der beides verbindet. Der Satz kann stimmen. Die Folie weiß es nicht. Diese Ausgabe handelt vom Schritt zwischen dem Sehen, dass sich zwei Zahlen bewegen, und dem Wissen, dass die eine die andere bewegt hat."),
      body: x(
        "Three authors in Berlin showed, tongue in cheek, that storks bring babies. Five campaigns looked splendid until a randomised test measured them. A classroom exercise names the ways two things can go together. Students who worked through it found more explanations afterwards. And one company did the simplest thing of all: it switched the ads off and looked. A card for your next “because” closes the issue.",
        "Tre autorë në Berlin treguan, me shaka, se lejlekët i sjellin fëmijët. Pesë fushata dukeshin të shkëlqyera derisa i mati një provë me short. Një ushtrim në klasë i emërton mënyrat si dy gjëra shkojnë bashkë. Studentët që e punuan gjetën pastaj më shumë shpjegime. Dhe një kompani bëri gjënë më të thjeshtë: i fiku reklamat dhe pa çfarë ndodhte. Një kartë për “sepse”-në tënde të radhës e mbyll numrin.",
        "Drei Autoren in Berlin zeigten augenzwinkernd, dass Störche die Kinder bringen. Fünf Kampagnen glänzten, bis ein Zufallsversuch sie maß. Eine Unterrichtsübung benennt die Wege, auf denen zwei Dinge zusammengehen. Studierende, die sie durcharbeiteten, fanden danach mehr Erklärungen. Und eine Firma tat das Einfachste: Sie schaltete die Werbung ab und sah nach. Eine Karte für Ihr nächstes „Weil“ schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The storks", "Lejlekët", "Die Störche"), x("of Brandenburg", "e Brandenburgut", "von Brandenburg")],
      lead: x(
        "In 2004 Thomas Höfer, Hildegard Przyrembel and the midwife Silvia Verleger published new evidence for an old theory: storks bring babies. Their figures were real. There are no stork nests in Berlin, they wrote, but plenty in Brandenburg, the countryside around it.",
        "Më 2004 Thomas Höfer, Hildegard Przyrembel dhe mamia Silvia Verleger botuan prova të reja për një teori të vjetër: fëmijët i sjellin lejlekët. Shifrat e tyre ishin të vërteta. Në Berlin nuk ka fole lejlekësh, shkruan ata, por ka shumë në Brandenburg, krahinën përreth.",
        "2004 veröffentlichten Thomas Höfer, Hildegard Przyrembel und die Hebamme Silvia Verleger neue Belege für eine alte Theorie: Der Storch bringt die Kinder. Ihre Zahlen waren echt. In Berlin gebe es keine Storchennester, schrieben sie, wohl aber viele in Brandenburg, dem Land ringsum."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("0.49"), t: x("R² of storks and births outside hospital, Berlin, after 1990", "R² mes lejlekëve dhe lindjeve jashtë spitalit, Berlin, pas 1990", "R² von Störchen und Geburten außerhalb der Klinik, Berlin, nach 1990") },
          { n: dec("0.12"), t: x("R² of storks and births in hospital: no significant link", "R² mes lejlekëve dhe lindjeve në spital: pa lidhje të rëndësishme", "R² von Störchen und Klinikgeburten: kein signifikanter Zusammenhang") },
        ] },
        { type: "p", text: x(
          "In the nineties, births outside hospital grew in Berlin, and so did the pairs of storks around it. The two lines fit well enough to pass a test of significance. The authors even had an explanation for the weak second figure: storks are never seen in hospitals. Every step looks like science, and the conclusion is absurd.",
          "Në vitet nëntëdhjetë, lindjet jashtë spitalit u shtuan në Berlin, dhe po ashtu çiftet e lejlekëve përreth. Dy vijat përputhen aq mirë sa ta kalojnë një provë statistikore. Autorët kishin edhe shpjegim për shifrën e dytë, të dobët: lejlekë në spital nuk ka parë askush. Çdo hap duket shkencë, dhe përfundimi është absurd.",
          "In den Neunzigern nahmen in Berlin die Geburten außerhalb der Klinik zu, und ebenso die Storchenpaare ringsum. Die beiden Linien passen gut genug für einen Signifikanztest. Für die schwache zweite Zahl hatten die Autoren sogar eine Erklärung: Störche sieht man nie in Krankenhäusern. Jeder Schritt sieht nach Wissenschaft aus, und der Schluss ist absurd.") },
        { type: "callout", reading: true, text: x(
          "Nobody believes in the stork, so everybody sees the gap. The dangerous chart is the one whose story we already like.",
          "Lejlekun nuk e beson askush, prandaj të gjithë e shohin boshllëkun. I rrezikshëm është grafiku, historia e të cilit na pëlqen që më parë.",
          "An den Storch glaubt niemand, deshalb sieht jeder die Lücke. Gefährlich ist das Diagramm, dessen Geschichte uns schon gefällt.") },
      ],
      note: x(
        "Höfer et al. (2004), who call it “a humorous case study for education” on how coincidence can look like proof. R² is the share of the variation the two series have in common, from 0 to 1. How a chart itself can mislead is in No. 168.",
        "Höfer et al. (2004), që e quajnë një rast me humor për mësim, si një rastësi mund të duket provë. R² është pjesa e luhatjes që dy seritë e kanë të përbashkët, nga 0 në 1. Si gënjen vetë grafiku është te Nr. 168.",
        "Höfer et al. (2004), die es eine humorvolle Fallstudie für den Unterricht nennen, wie Zufall nach Beweis aussehen kann. R² ist der Anteil der Schwankung, den beide Reihen gemeinsam haben, von 0 bis 1. Wie ein Diagramm selbst täuscht, steht in Nr. 168."),
      source: ["cause-hoefer-2004"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The same ads,", "Të njëjtat reklama,", "Dieselbe Werbung,"), x("measured twice", "të matura dy herë", "doppelt gemessen")],
      lead: x(
        "In 2015 advertisers on Facebook tested their campaigns by lot: some users could see the ad, others never did. Brett Gordon and colleagues took 15 of these tests and measured each a second time, the way it is often done: people who saw the ad against people who did not.",
        "Më 2015 disa reklamues në Facebook i provuan fushatat me short: disa përdorues mund ta shihnin reklamën, të tjerët kurrë. Brett Gordon dhe kolegët morën 15 prova të tilla dhe e matën secilën edhe një herë, siç bëhet shpesh: ata që e panë reklamën kundrejt atyre që nuk e panë.",
        "2015 testeten Werbekunden auf Facebook ihre Kampagnen per Los: Die einen konnten die Anzeige sehen, die anderen nie. Brett Gordon und Kollegen nahmen 15 dieser Tests und maßen jeden ein zweites Mal, so wie es oft geschieht: Menschen, die die Anzeige sahen, gegen solche, die sie nicht sahen."),
      blocks: [
        { type: "dumbbell", from: x("Test by lot", "Prova me short", "Test per Los"), to: x("Seen or not", "E panë ose jo", "Gesehen oder nicht"), min: 0, max: 700, rowH: 26, source: ["cause-gordon-2018"],
          label: x("Extra purchases credited to the ad, %, the first five campaigns (2015)", "Blerje shtesë që i njihen reklamës, %, pesë fushatat e para (2015)", "Der Anzeige zugeschriebene Mehrkäufe, %, die ersten fünf Kampagnen (2015)"),
          rows: [
            { k: x("1 Retail", "1 Tregti", "1 Handel"), a: 30, an: pc(30), b: 217, bn: pc(217) },
            { k: x("2 Finance", "2 Financa", "2 Finanzen"), a: 1.3, an: pcd("1.3"), b: 377, bn: pc(377), alert: true },
            { k: x("3 Online shop", "3 Dyqan online", "3 Onlineshop"), a: 8.8, an: pcd("8.8"), b: 198, bn: pc(198) },
            { k: x("4 Retail", "4 Tregti", "4 Handel"), a: 73, an: pc(73), b: 316, bn: pc(316) },
            { k: x("5 Online shop", "5 Dyqan online", "5 Onlineshop"), a: 450, an: pc(450), b: 678, bn: pc(678) },
          ] },
        { type: "p", text: x(
          "The simple comparison was higher every time. Ads are steered towards people likely to buy, and whoever is online a lot sees more ads and buys more online. Adjusting for age, activity and dozens of other data helped, but in seven of 14 campaigns the result was still out by more than a factor of three.",
          "Krahasimi i thjeshtë doli më lart çdo herë. Reklamat drejtohen te njerëzit që ka gjasa të blejnë, dhe kush rri shumë online sheh më shumë reklama e blen më shumë online. Përshtatja për moshën, aktivitetin dhe dhjetëra të dhëna të tjera ndihmoi, por në shtatë nga 14 fushata rezultati gabonte prapë më shumë se trefish.",
          "Der einfache Vergleich lag jedes Mal höher. Anzeigen werden zu Menschen gelenkt, die wahrscheinlich kaufen, und wer viel online ist, sieht mehr Werbung und kauft mehr online. Das Bereinigen um Alter, Aktivität und Dutzende weitere Daten half, doch bei sieben von 14 Kampagnen lag das Ergebnis noch um mehr als das Dreifache daneben.") },
        { type: "callout", reading: true, text: x(
          "The people who saw the ad were different before they saw it. The same holds for those who signed up for the training.",
          "Ata që e panë reklamën ishin të ndryshëm që para se ta shihnin. E njëjta gjë vlen për ata që u regjistruan vetë në trajnim.",
          "Wer die Anzeige sah, war schon vorher anders. Dasselbe gilt für alle, die sich selbst zur Schulung angemeldet haben.") },
      ],
      note: x(
        "Gordon et al. (2018), share of extra purchases among people who saw the ad; the version of April 2018, online appendix not read. The tests were chosen for the comparison and do not stand for all advertising. Two of the authors worked for Facebook. How to run a trial is in No. 69.",
        "Gordon et al. (2018), përqindja e blerjeve shtesë te ata që e panë reklamën; versioni i prillit 2018, shtojca online nuk u lexua. Provat u zgjodhën për krahasimin dhe nuk përfaqësojnë gjithë reklamat. Dy nga autorët punonin te Facebook. Si bëhet një provë është te Nr. 69.",
        "Gordon et al. (2018), Anteil der Mehrkäufe bei Menschen, die die Anzeige sahen; Fassung vom April 2018, Online-Anhang nicht gelesen. Die Tests wurden für den Vergleich ausgewählt und stehen nicht für alle Werbung. Zwei der Autoren arbeiteten bei Facebook. Wie man einen Versuch anlegt, steht in Nr. 69."),
      source: ["cause-gordon-2018"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Five ways", "Pesë mënyra", "Fünf Wege,"), x("to rise together", "për t'u ngjitur bashkë", "gemeinsam zu steigen")],
      lead: x(
        "Of the best-paid workers in one American study, 84% had taken Algebra 2 at school; of the worst-paid, 50%. Twenty states made the course compulsory. Colleen Seifert and colleagues use the case to ask what else could join algebra and a good job.",
        "Nga punonjësit më të paguar në një studim amerikan, 84% kishin bërë në shkollë lëndën Algebra 2; nga më pak të paguarit, 50%. Njëzet shtete e bënë lëndën të detyrueshme. Colleen Seifert dhe kolegët e përdorin rastin për të pyetur çfarë tjetër mund ta lidhë algjebrën me një punë të mirë.",
        "Von den bestbezahlten Beschäftigten einer US-Studie hatten 84 % in der Schule Algebra 2 belegt, von den am schlechtesten bezahlten 50 %. Zwanzig Bundesstaaten machten den Kurs zur Pflicht. Colleen Seifert und Kollegen fragen an diesem Fall, was Algebra und gute Arbeit sonst verbinden könnte."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("A moves B", "A e lëviz B-në", "A bewegt B"), p: x("algebra gives skills that a good job needs", "algjebra jep aftësi që i duhen një pune të mirë", "Algebra gibt Fähigkeiten, die gute Arbeit braucht") },
          { h: x("B moves A", "B e lëviz A-në", "B bewegt A"), p: x("the good job leads to algebra; here the order in time speaks against it", "puna e mirë çon te algjebra; këtu e kundërshton radha në kohë", "die gute Arbeit führt zur Algebra; hier spricht die zeitliche Folge dagegen") },
          { h: x("C moves both", "C i lëviz të dyja", "C bewegt beide"), p: x("a better school or a richer family leads to the course and to the job", "një shkollë më e mirë ose një familje më e pasur çon te lënda dhe te puna", "eine bessere Schule oder eine reichere Familie führt zum Kurs und zur Stelle") },
          { h: x("A loop", "Një rreth", "Eine Schleife"), p: x("each feeds the other, turn by turn", "secila e ushqen tjetrën, herë pas here", "beide treiben einander, Runde um Runde") },
          { h: x("Chance", "Rastësia", "Zufall"), p: x("compare enough pairs and some will fit", "krahaso mjaft çifte dhe disa do të përputhen", "wer genug Paare vergleicht, findet passende") },
        ] },
        { type: "p", text: x(
          "The man who led the algebra study called the causal link “very, very weak”, and some states have since loosened the rule. On chance, a team that tested ads in 38 product categories found one that stood out and set it aside: with 38 tries, at least one will.",
          "Drejtuesi i studimit për algjebrën e quajti lidhjen shkakore “shumë, shumë të dobët”, dhe disa shtete e kanë lehtësuar më pas rregullin. Për rastësinë: një ekip që provoi reklamat në 38 kategori mallrash gjeti një që binte në sy dhe e la mënjanë: me 38 prova, të paktën një del gjithmonë.",
          "Der Leiter der Algebra-Studie nannte den ursächlichen Zusammenhang „sehr, sehr schwach“, und einige Staaten haben die Regel inzwischen gelockert. Zum Zufall: Ein Team, das Werbung in 38 Warengruppen prüfte, fand eine auffällige und legte sie beiseite: Bei 38 Versuchen fällt immer mindestens eine auf.") },
      ],
      note: x(
        "Seifert et al. (2022), appendix 1, for the algebra case and the first four ways; the American study itself was not read. Chance is added by the editors from Blake et al. (2014), appendix. Small numbers are in No. 128, a hidden third variable that turns a result round in No. 132.",
        "Seifert et al. (2022), shtojca 1, për rastin e algjebrës dhe katër mënyrat e para; vetë studimi amerikan nuk u lexua. Rastësinë e shtoi redaksia nga Blake et al. (2014), shtojca. Numrat e vegjël janë te Nr. 128, një variabël e tretë që e kthen përmbys rezultatin te Nr. 132.",
        "Seifert et al. (2022), Anhang 1, für den Algebra-Fall und die ersten vier Wege; die US-Studie selbst wurde nicht gelesen. Den Zufall ergänzt die Redaktion nach Blake et al. (2014), Anhang. Kleine Zahlen stehen in Nr. 128, eine verdeckte dritte Größe, die ein Ergebnis umkehrt, in Nr. 132."),
      source: ["cause-seifert-2022", "cause-blake-2014"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("A lesson", "Një mësim", "Eine Lektion"), x("in “because”", "për “sepse”", "über das „Weil“")],
      lead: x(
        "The algebra case was a worksheet of about ten minutes. At a large American university, 97 psychology students in their third or fourth year worked through it. Before, straight after and a week later, they judged short news reports that turned a link into a cause.",
        "Rasti i algjebrës ishte një fletë pune prej rreth dhjetë minutash. Në një universitet të madh amerikan e punuan 97 studentë psikologjie të vitit të tretë ose të katërt. Para saj, menjëherë pas saj dhe një javë më vonë, gjykuan lajme të shkurtra që e kthenin një lidhje në shkak.",
        "Der Algebra-Fall war ein Arbeitsblatt für etwa zehn Minuten. An einer großen US-Universität bearbeiteten es 97 Psychologiestudierende im dritten oder vierten Jahr. Davor, direkt danach und eine Woche später beurteilten sie kurze Meldungen, die aus einem Zusammenhang eine Ursache machten."),
      blocks: [
        { type: "pairs", from: x("Before", "Para mësimit", "Vorher"), to: x("After it", "Pas tij", "Danach"), max: 100, source: ["cause-seifert-2022"],
          label: x("Share of the 97 students before and after the lesson, % (2022)", "Pjesa e 97 studentëve para dhe pas mësimit, % (2022)", "Anteil der 97 Studierenden vor und nach der Lektion, % (2022)"),
          rows: [
            { k: x("Saw the cause as supported", "E quajtën shkakun të mbështetur", "Ursache gilt als gestützt"), a: 48, an: pc(48), b: 37, bn: pc(37), alert: true },
            { k: x("Two or more objections", "Dy ose më shumë kundërshtime", "Zwei oder mehr Einwände"), a: 31, an: pc(31), b: 47, bn: pc(47) },
          ] },
        { type: "p", text: x(
          "Asked to draw other explanations for a headline, they went from 1.7 on average to 2.4, and held at that a week later. Yet 66% of them had found the algebra study convincing at first, after years of courses, statistics among them. “Correlation is not causation” is easy to recite and easy to forget when the cause sounds right.",
          "Kur u kërkua të vizatonin shpjegime të tjera për një titull lajmi, kaluan mesatarisht nga 1,7 në 2,4 dhe aty mbetën edhe një javë më vonë. Megjithatë, 66% prej tyre e kishin quajtur fillimisht bindës studimin e algjebrës, pas vitesh me lëndë, edhe statistikë. “Lidhja nuk është shkak” mësohet lehtë përmendsh dhe harrohet lehtë kur shkaku tingëllon i drejtë.",
          "Beim Zeichnen anderer Erklärungen für eine Schlagzeile kamen sie im Schnitt von 1,7 auf 2,4, auch noch eine Woche später. Doch 66 % hatten die Algebra-Studie zunächst überzeugend gefunden, nach Jahren im Studium, Statistik inklusive. „Korrelation ist keine Ursache“ ist schnell aufgesagt und schnell vergessen, wenn die Ursache einleuchtet.") },
        { type: "callout", reading: true, text: x(
          "Every student got the lesson; nobody went without. So this study, too, shows a before and an after, not a proof.",
          "Mësimin e morën të gjithë studentët; askush nuk mbeti pa të. Pra edhe ky studim tregon një para dhe një pas, jo një provë.",
          "Alle Studierenden bekamen die Lektion, niemand blieb ohne. Auch diese Studie zeigt also ein Vorher und ein Nachher, keinen Beweis.") },
      ],
      note: x(
        "Seifert et al. (2022), Cognitive Research; share of the 97 of 240 enrolled students who came to all three sessions; the 37% is from a week later. The authors say themselves that other parts of the course may have played a role. Mean support fell only from 3.4 to 3.1 of 5.",
        "Seifert et al. (2022), Cognitive Research; përqindje e 97 studentëve, nga 240 të regjistruar, që erdhën në të tria takimet; 37%-shi është një javë më vonë. Vetë autorët thonë se mund të kenë ndikuar edhe pjesë të tjera të kursit. Mbështetja mesatare ra vetëm nga 3,4 në 3,1 nga 5.",
        "Seifert et al. (2022), Cognitive Research; Anteil der 97 von 240 Eingeschriebenen, die zu allen drei Terminen kamen; die 37 % stammen von einer Woche später. Die Autoren sagen selbst, dass andere Teile des Kurses mitgewirkt haben können. Die mittlere Zustimmung sank nur von 3,4 auf 3,1 von 5."),
      source: ["cause-seifert-2022"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Switch it off", "Fike", "Abschalten"), x("and look", "dhe shiko", "und nachsehen")],
      lead: x(
        "At eBay, sales and paid clicks went up together. In 2012 Thomas Blake, Chris Nosko and Steven Tadelis stopped the ads instead of arguing about them: first for searches with the company's own name, then for all other searches in about 30% of US regions, for 60 days.",
        "Te eBay, shitjet dhe klikimet e paguara rriteshin bashkë. Më 2012 Thomas Blake, Chris Nosko dhe Steven Tadelis, në vend që të diskutonin për reklamat, i ndalën: së pari për kërkimet me emrin e vetë kompanisë, pastaj për të gjitha të tjerat në rreth 30% të rajoneve të SHBA-së, për 60 ditë.",
        "Bei eBay stiegen Verkäufe und bezahlte Klicks gemeinsam. 2012 stoppten Thomas Blake, Chris Nosko und Steven Tadelis die Anzeigen, statt über sie zu streiten: erst bei Suchen mit dem eigenen Firmennamen, dann bei allen übrigen in rund 30 % der US-Regionen, 60 Tage lang."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pcd("99.5"), t: x("of the clicks came anyway, by the free link, when ads on the company's name stopped", "e klikimeve erdhën gjithsesi, nga lidhja falas, kur u ndalën reklamat për emrin e kompanisë", "der Klicks kamen ohnehin über den kostenlosen Link, als die Anzeigen zum Firmennamen stoppten") },
          { n: x("0.66%", "0,66%", "0,66 %"), t: x("more sales with all the other ads, too little to tell from zero", "më shumë shitje me gjithë reklamat e tjera, tepër pak për t'u dalluar nga zeroja", "mehr Umsatz durch alle übrigen Anzeigen, zu wenig, um es von null zu unterscheiden") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("Stop it somewhere", "Ndale diku", "Irgendwo stoppen"), p: x("one region, one shift, one line; chosen by lot if you can", "një rajon, një turn, një linjë; me short, po munde", "eine Region, eine Schicht, eine Linie; möglichst per Los") },
          { h: x("Keep it elsewhere", "Mbaje gjetkë", "Anderswo weiterlaufen"), p: x("clicks fell 5.6% after the stop; against a comparison, only 0.5% was lost, the rest was season", "klikimet ranë 5,6% pas ndalimit; kundrejt një krahasimi humbën vetëm 0,5%, pjesa tjetër ishte sezoni", "die Klicks fielen um 5,6 %; im Vergleich gingen nur 0,5 % verloren, der Rest war Saison") },
          { h: x("Count the end", "Numëro fundin", "Das Ende zählen"), p: x("clicks were lost, sales were not: measure what you do it for", "klikime u humbën, shitje jo: mat atë për të cilën e bën", "Klicks gingen verloren, Umsatz nicht: messen, worum es geht") },
          { h: x("Ask for whom", "Pyet për kë", "Fragen, für wen"), p: x("new and rare buyers did react to the ads; regular ones did not", "blerësit e rinj dhe të rrallë reaguan ndaj reklamave; të rregullt jo", "neue und seltene Käufer reagierten auf Anzeigen, Stammkunden nicht") },
        ] },
      ],
      note: x(
        "Blake et al., version of August 2014, published in Econometrica in 2015. The return of −63% (range −124 to −3%) is short-term, for a well-known brand, with costs estimated from public data. The step from ads to shifts and lines is the editors'. Season is in No. 148.",
        "Blake et al., versioni i gushtit 2014, botuar te Econometrica më 2015. Kthimi −63% (intervali −124 deri në −3%) është afatshkurtër, për një markë të njohur, me kosto të vlerësuara nga të dhëna publike. Kalimi nga reklamat te turnet dhe linjat është i redaksisë. Sezoni është te Nr. 148.",
        "Blake et al., Fassung vom August 2014, erschienen in Econometrica 2015. Die Rendite von −63 % (Spanne −124 bis −3 %) ist kurzfristig, für eine bekannte Marke, mit Kosten aus öffentlichen Angaben geschätzt. Der Schritt von Anzeigen zu Schichten und Linien stammt von der Redaktion. Saison steht in Nr. 148."),
      source: ["cause-blake-2014"],
    },
    {
      id: "tool", tool: "/tools/fishbone/", more: "instinct-and-the-number",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before you say", "Para se të thuash", "Bevor Sie"), x("“because”", "“sepse”", "„weil“ sagen")],
      lead: x(
        "A card for the moment when two numbers move and someone has the reason ready. The Fishbone tool holds the rival causes: the team writes them down, votes on them, and each likely one becomes an action to verify, with an owner and a date, before anything is fixed.",
        "Një kartë për çastin kur dy numra lëvizin dhe dikush e ka gati arsyen. Mjeti Fishbone i mban shkaqet rivale: ekipi i shkruan, voton për to, dhe çdo shkak i mundshëm bëhet një veprim për t'u verifikuar, me përgjegjës dhe datë, para se të ndreqet ndonjë gjë.",
        "Eine Karte für den Moment, in dem sich zwei Zahlen bewegen und jemand den Grund schon kennt. Das Werkzeug Fishbone hält die konkurrierenden Ursachen fest: Das Team schreibt sie auf, stimmt ab, und jede wahrscheinliche wird zur Prüfaufgabe mit Name und Datum, bevor etwas geändert wird."),
      blocks: [
        { type: "form", items: [
          { h: x("The two curves", "Dy kurbat", "Die zwei Kurven"), hint: x("which numbers, since when, how many points", "cilët numra, prej kur, sa pika", "welche Zahlen, seit wann, wie viele Punkte") },
          { h: x("The other way round", "Anasjelltas", "Andersherum"), hint: x("could the second have moved the first; which came earlier", "a mund ta ketë lëvizur e dyta të parën; cila erdhi më parë", "könnte die zweite die erste bewegt haben; was kam früher") },
          { h: x("The third thing", "Gjëja e tretë", "Das Dritte"), hint: x("season, volume, price, new people, a new way of counting", "sezoni, volumi, çmimi, njerëz të rinj, një mënyrë e re numërimi", "Saison, Menge, Preis, neue Leute, eine neue Zählweise") },
          { h: x("Who chose it", "Kush e zgjodhi", "Wer hat es gewählt"), hint: x("did those with the measure differ before it began", "a ishin të ndryshëm që më parë ata që e morën masën", "waren die Beteiligten schon vorher anders") },
          { h: x("A place without it", "Një vend pa të", "Ein Ort ohne"), hint: x("what the number did there in the same weeks", "çfarë bëri numri aty në të njëjtat javë", "was die Zahl dort in denselben Wochen tat") },
          { h: x("The test", "Prova", "Der Test"), hint: x("where we stop or start it, until when, who looks", "ku e ndalim ose e nisim, deri kur, kush e sheh", "wo wir stoppen oder starten, bis wann, wer nachsieht") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on the questions in Seifert et al. (2022) and the test design of Blake et al. (2014). It has not been tested itself. Never switch off a safety measure to see what happens. The fishbone and its limits are in No. 76.",
        "Karta është propozim i redaksisë, i ndërtuar mbi pyetjet te Seifert et al. (2022) dhe mënyrën e provës te Blake et al. (2014). Vetë karta nuk është provuar. Mos fik kurrë një masë sigurie për të parë çfarë ndodh. Kurrizi i peshkut dhe kufijtë e tij janë te Nr. 76.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf die Fragen bei Seifert et al. (2022) und den Versuchsaufbau von Blake et al. (2014). Sie selbst ist nicht geprüft. Schalten Sie nie eine Schutzmaßnahme ab, um zu sehen, was passiert. Das Fischgrätendiagramm und seine Grenzen stehen in Nr. 76."),
      source: ["cause-seifert-2022", "cause-blake-2014"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
