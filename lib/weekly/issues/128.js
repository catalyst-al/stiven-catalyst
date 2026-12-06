// Management Review, No. 128: Small numbers, why the best and the worst sites are the smallest. Block: KPI.
// Facts and their sources: docs/revista/management-review-nr-128.md. Kane & Staiger (2002, Journal of Economic
// Perspectives, author copy), Gelman & Price (1999, Statistics in Medicine, author copy), Wainer (2007, American
// Scientist, the journal pages) and Tversky & Kahneman (1974, Science, the journal pages) were read in full. The Gates
// Foundation figures and the Seattle reports are given as Wainer reports them. Spiegelhalter (2005) on funnel plots did
// not open in full and is not used. Regression to the mean is No. 82, relative and absolute change No. 118, injury
// rates No. 87, control charts No. 25: not repeated.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 128,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Small numbers:", "Numrat e vegjël:", "Kleine Zahlen:"), x("why the best and the worst are the smallest", "pse më të mirët dhe më të këqijtë janë më të vegjlit", "warum die Besten und die Schlechtesten die Kleinsten sind")],
  sub: x(
    "A school award that small schools won 23 times as often, a ladder of ten size classes, an equation from 1730, a foundation that bet on small schools, maps that mislead both ways, and a card for ranking sites.",
    "Një çmim shkollor që shkollat e vogla e fituan 23 herë më shpesh, një shkallë me dhjetë klasa madhësie, një ekuacion i vitit 1730, një fondacion që vuri bast te shkollat e vogla, harta që mashtrojnë nga të dyja anët, dhe një kartë për renditjen e vendeve.",
    "Ein Schulpreis, den kleine Schulen 23-mal so oft gewannen, eine Leiter aus zehn Größenklassen, eine Gleichung von 1730, eine Stiftung, die auf kleine Schulen setzte, Karten, die in beide Richtungen täuschen, und eine Karte für Standort-Ranglisten."),
  seo: x(
    "Why small sites top and tail every league table: school awards in North Carolina, de Moivre's equation, the small-schools bet, misleading maps and a card.",
    "Pse vendet e vogla dalin në krye dhe në fund të çdo renditjeje: çmimet shkollore, ekuacioni i de Moivre-it, shkollat e vogla, hartat dhe një kartë.",
    "Warum kleine Standorte jede Rangliste anführen und beschließen: Schulpreise, de Moivres Gleichung, die Wette auf kleine Schulen, Karten und eine Karte."),
  feature: x(
    "From 1997 North Carolina honoured its 25 most improved elementary schools each year and sent assistance teams to the weakest. More than a quarter of the smallest schools won the award, and almost every school that got a team was small too. Issue 128 shows why small units fill both ends of a ranking, what de Moivre's square root does, how a foundation followed the top of the list, why the fix has its own bias, and ends with a card for ranking sites.",
    "Nga viti 1997, Karolina e Veriut nderonte çdo vit 25 shkollat fillore më të përmirësuara dhe dërgonte ekipe ndihme te më të dobëtat. Më shumë se një e katërta e shkollave më të vogla e fituan çmimin, dhe pothuaj çdo shkollë me ekip ishte gjithashtu e vogël. Numri 128 tregon pse njësitë e vogla mbushin të dy skajet e renditjes, çfarë bën rrënja katrore e de Moivre-it, si një fondacion ndoqi majën e listës, pse rregullimi ka paragjykimin e vet, dhe mbyllet me një kartë për renditjen e vendeve.",
    "Ab 1997 ehrte North Carolina jährlich seine 25 am stärksten verbesserten Grundschulen und schickte den schwächsten Hilfsteams. Mehr als ein Viertel der kleinsten Schulen gewann den Preis, und fast jede Schule mit Hilfsteam war ebenfalls klein. Ausgabe 128 zeigt, warum kleine Einheiten beide Enden einer Rangliste füllen, was de Moivres Quadratwurzel bewirkt, wie eine Stiftung der Spitze folgte, warum die Korrektur eigene Verzerrung hat, und endet mit einer Karte für Standort-Ranglisten."),
  figure: { n: x("23×", "23×", "23×"), by: "Kane & Staiger, 2002", t: x(
    "as likely to win North Carolina's “Top 25” award were the smallest tenth of elementary schools, compared with the largest tenth (1997–2000).",
    "më shumë gjasa për të fituar çmimin “Top 25” të Karolinës së Veriut kishte e dhjeta më e vogël e shkollave fillore, krahasuar me të dhjetën më të madhe (1997–2000).",
    "so hoch war die Chance des kleinsten Zehntels der Grundschulen auf North Carolinas „Top 25“-Preis wie die des größten Zehntels (1997–2000).") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The banner and the assistance team", "Flamuri dhe ekipi i ndihmës", "Das Banner und das Hilfsteam") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The bet on small schools", "Basti te shkollat e vogla", "Die Wette auf kleine Schulen") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The fair ranking", "Renditja e drejtë", "Die faire Rangliste") },
  ],
  sources: ["small-kane-2002", "small-wainer-2007", "small-tversky-1974", "small-gelman-1999"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Every network of branches, stores or depots has a league table, and the small sites are always at the top and at the bottom. It looks like talent at one end and neglect at the other. Most of it is arithmetic. This issue shows how to tell the two apart.",
        "Çdo rrjet degësh, dyqanesh ose depozitash ka një renditje, dhe vendet e vogla janë gjithmonë në krye dhe në fund. Duket si talent në njërin skaj dhe pakujdesi në tjetrin. Pjesa më e madhe është aritmetikë. Ky numër tregon si dallohen të dyja.",
        "Jedes Netz aus Filialen, Läden oder Depots hat eine Rangliste, und die kleinen Standorte stehen immer oben und unten. Es sieht nach Talent am einen Ende und Nachlässigkeit am anderen aus. Meist ist es Arithmetik. Diese Ausgabe zeigt, wie man beides unterscheidet."),
      body: x(
        "A school award shows small schools winning prizes and sanctions alike. The numbers show the pattern across ten size classes. The model is an equation from 1730 and a question about two hospitals. The research is a foundation that followed the top of the list. Maps show that the obvious fix has its own bias. A card for the site ranking closes the issue.",
        "Një çmim shkollor tregon shkollat e vogla që fitojnë njësoj çmime dhe sanksione. Shifrat tregojnë modelin në dhjetë klasa madhësie. Modeli është një ekuacion i vitit 1730 dhe një pyetje për dy spitale. Kërkimi është një fondacion që ndoqi majën e listës. Hartat tregojnë se zgjidhja e dukshme ka paragjykimin e vet. Një kartë për renditjen e vendeve e mbyll numrin.",
        "Ein Schulpreis zeigt kleine Schulen, die Preise und Sanktionen gleichermaßen gewinnen. Die Zahlen zeigen das Muster über zehn Größenklassen. Das Modell ist eine Gleichung von 1730 und eine Frage zu zwei Kliniken. Die Forschung ist eine Stiftung, die der Spitze der Liste folgte. Karten zeigen, dass die naheliegende Korrektur ihre eigene Verzerrung hat. Eine Karte für die Standort-Rangliste schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The banner and", "Flamuri dhe", "Das Banner und"), x("the assistance team", "ekipi i ndihmës", "das Hilfsteam")],
      lead: x(
        "North Carolina's “Top 25” schools got a banner and a banquet for the biggest gains in student scores. At the other end, the state sent assistance teams into the weakest schools. Thomas Kane and Douglas Staiger looked at who got which, from 1997 to 2000, in 840 elementary schools.",
        "Shkollat “Top 25” të Karolinës së Veriut merrnin një flamur dhe një darkë nderi për rritjen më të madhe të rezultateve të nxënësve. Në skajin tjetër, shteti dërgonte ekipe ndihme në shkollat më të dobëta. Thomas Kane dhe Douglas Staiger panë kush mori çfarë, nga 1997 deri më 2000, në 840 shkolla fillore.",
        "North Carolinas „Top 25“-Schulen bekamen für die größten Zuwächse bei den Schülerleistungen ein Banner und ein Festessen. Am anderen Ende schickte der Staat Hilfsteams in die schwächsten Schulen. Thomas Kane und Douglas Staiger sahen nach, wer was bekam, von 1997 bis 2000, in 840 Grundschulen."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pcd("27.7"), t: x("of the smallest tenth of schools were in the Top 25 at least once", "e të dhjetës më të vogël të shkollave ishin në Top 25 të paktën një herë", "des kleinsten Zehntels der Schulen waren mindestens einmal unter den Top 25") },
          { n: pcd("1.2"), t: x("of the largest tenth were", "e të dhjetës më të madhe ishin", "des größten Zehntels waren es") },
        ] },
        { type: "p", text: x(
          "All but one of the schools that got an assistance team were in the smallest four tenths. Yet the average gain did not differ by size. What differed was the spread: among the smallest schools it was more than four times that among the largest.",
          "Të gjitha shkollat që morën ekip ndihme, përveç njërës, ishin te katër të dhjetat më të vogla. E megjithatë rritja mesatare nuk ndryshonte sipas madhësisë. Ndryshonte shpërndarja: te shkollat më të vogla ishte më shumë se katër herë ajo e më të mëdhave.",
          "Alle Schulen mit Hilfsteam bis auf eine lagen in den vier kleinsten Zehnteln. Dabei unterschied sich der durchschnittliche Zuwachs nicht nach Größe. Verschieden war die Streuung: Bei den kleinsten Schulen war sie mehr als viermal so groß wie bei den größten.") },
        { type: "callout", reading: true, text: x(
          "The same schools were praised and rescued. A small site does not need to be better or worse to land at the edge, only smaller.",
          "Të njëjtat shkolla u lavdëruan dhe u shpëtuan. Një vend i vogël nuk ka nevojë të jetë më i mirë ose më i keq për të dalë në skaj, mjafton të jetë më i vogël.",
          "Dieselben Schulen wurden gelobt und gerettet. Ein kleiner Standort muss nicht besser oder schlechter sein, um am Rand zu landen, nur kleiner.") },
      ],
      note: x(
        "Kane & Staiger (2002), Journal of Economic Perspectives, Table 1; the 840 regular public elementary schools with data from 1994 to 2000. The authors add that a rule on the share of pupils below grade level kept even more of the smallest schools from getting teams.",
        "Kane & Staiger (2002), Journal of Economic Perspectives, tabela 1; 840 shkollat fillore publike të rregullta me të dhëna nga 1994 deri më 2000. Autorët shtojnë se një rregull për pjesën e nxënësve nën nivelin e klasës i pengoi edhe më shumë shkolla shumë të vogla të merrnin ekip.",
        "Kane & Staiger (2002), Journal of Economic Perspectives, Tabelle 1; die 840 regulären öffentlichen Grundschulen mit Daten von 1994 bis 2000. Die Autoren fügen hinzu, dass eine Regel zum Anteil der Schüler unter Klassenniveau noch mehr der kleinsten Schulen vor einem Hilfsteam bewahrte."),
      source: ["small-kane-2002"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Ten size classes,", "Dhjetë klasa madhësie,", "Zehn Größenklassen,"), x("one slope", "një pjerrësi", "ein Gefälle")],
      lead: x(
        "Sorted by size, the schools form a ladder. The chance of ever winning falls from the smallest tenth to the largest, with no step for quality in between. In 1998, among 1,163 schools, virtually all of the highest and lowest scores were in small schools.",
        "Të renditura sipas madhësisë, shkollat formojnë një shkallë. Gjasa për të fituar ndonjëherë bie nga e dhjeta më e vogël te më e madhja, pa ndonjë shkallë për cilësinë në mes. Më 1998, ndër 1.163 shkolla, pothuaj të gjitha rezultatet më të larta dhe më të ulëta ishin në shkolla të vogla.",
        "Nach Größe sortiert, bilden die Schulen eine Leiter. Die Chance, je zu gewinnen, fällt vom kleinsten Zehntel zum größten, ohne eine Stufe für Qualität dazwischen. 1998 lagen unter 1.163 Schulen praktisch alle höchsten und niedrigsten Werte bei kleinen Schulen."),
      blocks: [
        { type: "hbars", max: 30, source: ["small-kane-2002"],
          label: x("Share of schools ever in the Top 25, by size tenth, North Carolina (1997–2000)", "Pjesa e shkollave ndonjëherë në Top 25, sipas të dhjetës së madhësisë, Karolina e Veriut (1997–2000)", "Anteil der Schulen je unter den Top 25, nach Größenzehntel, North Carolina (1997–2000)"),
          items: [
            { k: x("Smallest", "Më e vogla", "Kleinstes"), v: 27.7, n: pcd("27.7"), alert: true },
            { k: x("2nd", "E 2-ta", "2."), v: 11.8, n: pcd("11.8") },
            { k: x("3rd", "E 3-ta", "3."), v: 8.2, n: pcd("8.2") },
            { k: x("5th", "E 5-ta", "5."), v: 2.4, n: pcd("2.4") },
            { k: x("Largest", "Më e madhja", "Größtes"), v: 1.2, n: pcd("1.2") },
          ] },
        { type: "p", text: x(
          "Year-to-year changes were mostly noise. By the authors' estimate, 74% of the variance in a school's annual change in maths scores was transitory. Among the smallest fifth of schools, more than 80% was; even among the largest fifth, over 60%.",
          "Ndryshimet nga viti në vit ishin kryesisht zhurmë. Sipas vlerësimit të autorëve, 74% e variancës në ndryshimin vjetor të rezultateve në matematikë ishte kalimtare. Te e pesta më e vogël e shkollave ishte mbi 80%; edhe te e pesta më e madhe, mbi 60%.",
          "Veränderungen von Jahr zu Jahr waren meist Rauschen. Nach Schätzung der Autoren waren 74 % der Varianz in der jährlichen Änderung der Mathewerte vorübergehend. Beim kleinsten Fünftel der Schulen waren es über 80 %, selbst beim größten Fünftel über 60 %.") },
      ],
      note: x(
        "Kane & Staiger (2002), Table 1 and Figure 4. Five of the ten size tenths are shown; the 4th was 3.6%, the 6th to 9th between 0% and 7.1%. Transitory means the share of variance that does not persist into the next year: sampling and one-off events.",
        "Kane & Staiger (2002), tabela 1 dhe figura 4. Tregohen pesë nga dhjetë të dhjetat e madhësisë; e 4-ta ishte 3,6%, nga e 6-ta te e 9-ta mes 0% dhe 7,1%. Kalimtare do të thotë pjesa e variancës që nuk vazhdon vitin tjetër: kampionimi dhe ngjarjet e njëhershme.",
        "Kane & Staiger (2002), Tabelle 1 und Abbildung 4. Gezeigt sind fünf der zehn Größenzehntel; das 4. lag bei 3,6 %, das 6. bis 9. zwischen 0 % und 7,1 %. Vorübergehend heißt: der Anteil der Varianz, der nicht ins nächste Jahr trägt, Stichprobe und einmalige Ereignisse."),
      source: ["small-kane-2002"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("An equation", "Një ekuacion", "Eine Gleichung"), x("from 1730", "i vitit 1730", "von 1730")],
      lead: x(
        "In 1730 Abraham de Moivre showed that the spread of an average does not shrink in proportion to the number of cases, but with its square root. Howard Wainer called it the most dangerous equation, because people who ignore it keep finding causes in noise.",
        "Më 1730 Abraham de Moivre tregoi se shpërndarja e një mesatareje nuk zvogëlohet në përpjesëtim me numrin e rasteve, por me rrënjën e tij katrore. Howard Wainer e quajti ekuacionin më të rrezikshëm, sepse kush e injoron vazhdon të gjejë shkaqe te zhurma.",
        "1730 zeigte Abraham de Moivre, dass die Streuung eines Mittelwerts nicht im Verhältnis zur Zahl der Fälle schrumpft, sondern mit ihrer Quadratwurzel. Howard Wainer nannte sie die gefährlichste Gleichung, weil wer sie übersieht, im Rauschen immer wieder Ursachen findet."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Four times the size", "Katër herë më i madh", "Viermal so groß"), p: x("half the spread, not a quarter", "gjysma e shpërndarjes, jo një e katërta", "halbe Streuung, nicht ein Viertel") },
          { h: x("One event", "Një ngjarje", "Ein Ereignis"), p: x("a county of 100 people moves from the lowest cancer rate to the highest with one death", "një qark me 100 banorë kalon nga norma më e ulët e kancerit te më e larta me një vdekje", "ein Bezirk mit 100 Einwohnern springt mit einem Todesfall von der niedrigsten Krebsrate zur höchsten") },
          { h: x("Both tails", "Të dy skajet", "Beide Ränder"), p: x("the counties with the lowest and highest kidney-cancer rates were both mostly rural and small", "qarqet me normat më të ulëta dhe më të larta të kancerit të veshkave ishin të dyja kryesisht rurale dhe të vogla", "die Bezirke mit der niedrigsten und höchsten Nierenkrebsrate waren beide meist ländlich und klein") },
          { h: x("Large units", "Njësitë e mëdha", "Große Einheiten"), p: x("all near the middle: about 5 cases per 100,000", "të gjitha pranë mesit: rreth 5 raste për 100.000", "alle nahe der Mitte: etwa 5 Fälle je 100.000") },
        ] },
        { type: "p", text: x(
          "Intuition does not know this. Asked whether a hospital with 45 births a day or one with 15 would record more days with over 60% boys, 53 of 95 students said about the same; only 21 picked the small one, the right answer.",
          "Intuita nuk e di këtë. Kur u pyetën nëse një spital me 45 lindje në ditë apo një me 15 do të shënonte më shumë ditë me mbi 60% djem, 53 nga 95 studentë thanë afërsisht njësoj; vetëm 21 zgjodhën të voglin, përgjigjen e saktë.",
          "Die Intuition weiß das nicht. Gefragt, ob eine Klinik mit 45 Geburten am Tag oder eine mit 15 mehr Tage mit über 60 % Jungen verzeichnet, sagten 53 von 95 Studierenden: etwa gleich; nur 21 wählten die kleine, die richtige Antwort.") },
      ],
      note: x(
        "Wainer (2007), American Scientist; the county data are US kidney-cancer deaths, age-adjusted. The hospital question is from Tversky & Kahneman (1974), Science. How extreme results drift back next time is No. 82.",
        "Wainer (2007), American Scientist; të dhënat e qarqeve janë vdekje nga kanceri i veshkave në SHBA, të rregulluara sipas moshës. Pyetja për spitalet është nga Tversky & Kahneman (1974), Science. Si kthehen rezultatet ekstreme herën tjetër është te Nr. 82.",
        "Wainer (2007), American Scientist; die Bezirksdaten sind altersbereinigte Todesfälle durch Nierenkrebs in den USA. Die Klinikfrage stammt von Tversky & Kahneman (1974), Science. Wie extreme Ergebnisse beim nächsten Mal zurückfallen, steht in Nr. 82."),
      source: ["small-wainer-2007", "small-tversky-1974"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The bet on", "Basti te", "Die Wette auf"), x("small schools", "shkollat e vogla", "kleine Schulen")],
      lead: x(
        "In the late 1990s, a large US foundation began backing small schools across the country; by 2001 its education grants totalled about $1.7 billion. Small schools were indeed common among the best. Wainer checked whether they were also common among the worst.",
        "Në fund të viteve 1990, një fondacion i madh amerikan nisi të mbështeste shkollat e vogla në gjithë vendin; deri më 2001 grantet e tij për arsimin arrinin rreth 1,7 miliardë dollarë. Shkollat e vogla ishin vërtet të shpeshta ndër më të mirat. Wainer kontrolloi nëse ishin të shpeshta edhe ndër më të dobëtat.",
        "Ende der 1990er begann eine große US-Stiftung, landesweit kleine Schulen zu fördern; bis 2001 summierten sich ihre Bildungszuschüsse auf etwa 1,7 Milliarden Dollar. Kleine Schulen waren unter den besten tatsächlich häufig. Wainer prüfte, ob sie auch unter den schlechtesten häufig waren."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pc(12), t: x("of the 50 top-scoring schools were among the smallest 3%, four times the expected share", "e 50 shkollave me rezultatet më të larta ishin ndër 3% më të voglat, katër herë pjesa e pritur", "der 50 besten Schulen gehörten zu den kleinsten 3 %, das Vierfache des erwarteten Anteils") },
          { n: pc(18), t: x("of the 50 lowest-scoring schools were among the 50 smallest", "e 50 shkollave me rezultatet më të ulëta ishin ndër 50 më të voglat", "der 50 schwächsten Schulen gehörten zu den 50 kleinsten") },
        ] },
        { type: "p", text: x(
          "Across 1,662 Pennsylvania schools with 5th-grade reading scores, size and score were unrelated on average; small schools simply filled both ends. In 11th grade, larger schools did better. In October 2005 the foundation said it was moving away from splitting large high schools into smaller ones.",
          "Në 1.662 shkolla të Pensilvanisë me rezultate leximi në klasën e 5-të, madhësia dhe rezultati nuk lidheshin mesatarisht; shkollat e vogla thjesht mbushnin të dy skajet. Në klasën e 11-të, shkollat më të mëdha dilnin më mirë. Në tetor 2005 fondacioni tha se po largohej nga ndarja e shkollave të mëdha të mesme në më të vogla.",
          "Bei 1.662 Schulen in Pennsylvania mit Lesewerten der 5. Klasse hingen Größe und Ergebnis im Schnitt nicht zusammen; kleine Schulen füllten einfach beide Enden. In der 11. Klasse schnitten größere Schulen besser ab. Im Oktober 2005 erklärte die Stiftung, sie rücke davon ab, große High Schools in kleinere aufzuteilen.") },
        { type: "callout", reading: true, text: x(
          "Looking only at the top of the list tells half the story. Before copying the best site, look at who is last.",
          "Të shikosh vetëm majën e listës tregon gjysmën e historisë. Para se të kopjosh vendin më të mirë, shiko kush është i fundit.",
          "Nur die Spitze der Liste anzusehen, erzählt die halbe Geschichte. Bevor Sie den besten Standort kopieren, sehen Sie nach, wer Letzter ist.") },
      ],
      note: x(
        "Wainer (2007), American Scientist, Pennsylvania PSSA scores; the grant total and the 2005 change come from the reports he cites, which the editors did not read.",
        "Wainer (2007), American Scientist, rezultatet PSSA të Pensilvanisë; shuma e granteve dhe ndryshimi i 2005-s vijnë nga raportet që ai citon, të cilat redaksia nuk i lexoi.",
        "Wainer (2007), American Scientist, PSSA-Werte aus Pennsylvania; die Fördersumme und die Wende 2005 stammen aus den Berichten, die er zitiert und die die Redaktion nicht gelesen hat."),
      source: ["small-wainer-2007"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("The fix", "Rregullimi", "Die Korrektur"), x("has its own bias", "ka paragjykimin e vet", "hat ihre eigene Verzerrung")],
      lead: x(
        "The textbook fix is to pull each small unit's rate towards the overall average. Andrew Gelman and Phillip Price showed that this moves the problem rather than removing it: the extremes then go to the largest units. Their title says all maps of such estimates mislead.",
        "Rregullimi i librave është ta tërheqësh normën e çdo njësie të vogël drejt mesatares së përgjithshme. Andrew Gelman dhe Phillip Price treguan se kjo e zhvendos problemin, nuk e heq: skajet kalojnë atëherë te njësitë më të mëdha. Titulli i tyre thotë se të gjitha hartat e këtyre vlerësimeve mashtrojnë.",
        "Die Lehrbuchkorrektur zieht die Rate jeder kleinen Einheit zum Gesamtdurchschnitt. Andrew Gelman und Phillip Price zeigten, dass das Problem damit wandert statt verschwindet: Die Extreme gehen dann an die größten Einheiten. Ihr Titel sagt, alle Karten solcher Schätzungen täuschen."),
      blocks: [
        { type: "columns", max: 200, height: 104, source: ["small-gelman-1999"],
          label: x("Average population of the counties flagged as highest, thousands, model of US counties (1999)", "Popullsia mesatare e qarqeve të shënuara si më të lartat, në mijë, model i qarqeve të SHBA (1999)", "Mittlere Einwohnerzahl der als höchste markierten Bezirke, in Tausend, Modell der US-Bezirke (1999)"),
          items: [
            { k: x("All counties", "Të gjithë qarqet", "Alle Bezirke"), v: 80, n: x("80", "80", "80") },
            { k: x("Raw rates", "Norma të papërpunuara", "Rohe Raten"), v: 16, n: x("16", "16", "16"), alert: true },
            { k: x("Pulled to average", "Të tërhequra drejt mesatares", "Zum Mittel gezogen"), v: 190, n: x("190", "190", "190"), alert: true },
          ] },
        { type: "rows", compact: true, items: [
          { h: x("Pool the years", "Bashko vitet", "Jahre bündeln"), p: x("simple averages of past years gave more than half of the gain in forecasts", "mesataret e thjeshta të viteve të kaluara dhanë më shumë se gjysmën e fitimit në parashikim", "einfache Mittel vergangener Jahre brachten mehr als die Hälfte des Prognosegewinns") },
          { h: x("Size classes", "Klasa madhësie", "Größenklassen"), p: x("award the top 5% within each size class", "jep çmim 5% më të mirëve brenda çdo klase madhësie", "die besten 5 % je Größenklasse auszeichnen") },
          { h: x("A middle threshold", "Një prag në mes", "Eine Schwelle in der Mitte"), p: x("smaller rewards to a larger group", "shpërblime më të vogla për një grup më të madh", "kleinere Prämien für eine größere Gruppe") },
        ] },
      ],
      note: x(
        "Gelman & Price (1999), Statistics in Medicine: a model fitted to US kidney-cancer data, top tenth of 3,082 counties flagged. The three rows are Kane & Staiger's remedies (2002). Gelman and Price add that they know no fully satisfactory map for general use.",
        "Gelman & Price (1999), Statistics in Medicine: një model i përshtatur me të dhënat e kancerit të veshkave në SHBA, me të dhjetën e sipërme të 3.082 qarqeve të shënuar. Tre rreshtat janë zgjidhjet e Kane & Staiger (2002). Gelman dhe Price shtojnë se nuk dinë asnjë hartë plotësisht të kënaqshme për përdorim të përgjithshëm.",
        "Gelman & Price (1999), Statistics in Medicine: ein Modell nach US-Nierenkrebsdaten, oberstes Zehntel von 3.082 Bezirken markiert. Die drei Zeilen sind die Abhilfen von Kane & Staiger (2002). Gelman und Price fügen hinzu, sie kennten keine wirklich befriedigende Karte für den allgemeinen Gebrauch."),
      source: ["small-gelman-1999", "small-kane-2002"],
    },
    {
      id: "tool", tool: "/tools/site-compare/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The fair ranking", "Renditja e drejtë", "Die faire Rangliste"), x("of sites", "e vendeve", "der Standorte")],
      lead: x(
        "Site Compare puts the sites you look after side by side and names the best and the worst. It ranks a rate only where there is enough behind it, for example 30 routes, 1,000 units, 5 shifts or 2 audits, and leaves counts out because they grow with size. Read the ranking with this card.",
        "Site Compare i vë krah për krah vendet që ndiqni dhe emërton më të mirin dhe më të dobëtin. Një normë e rendit vetëm kur ka mjaft të dhëna pas saj, për shembull 30 itinerare, 1.000 njësi, 5 turne ose 2 auditime, dhe i lë jashtë numërimet, sepse rriten me madhësinë. Lexojeni renditjen me këtë kartë.",
        "Site Compare stellt Ihre Standorte nebeneinander und nennt den besten und den schwächsten. Eine Rate wird nur gereiht, wenn genug dahintersteht, etwa 30 Touren, 1.000 Einheiten, 5 Schichten oder 2 Audits, und Zählwerte bleiben draußen, weil sie mit der Größe wachsen. Lesen Sie die Rangliste mit dieser Karte."),
      blocks: [
        { type: "form", items: [
          { h: x("The base beside the rate", "Baza pranë normës", "Die Basis neben der Rate"), hint: x("routes, units or shifts behind each figure", "itinerare, njësi ose turne pas çdo shifre", "Touren, Einheiten oder Schichten hinter jeder Zahl") },
          { h: x("Both ends", "Të dy skajet", "Beide Enden"), hint: x("are the best and the worst both small? Then wait", "a janë më i miri dhe më i dobëti të dy të vegjël? Atëherë prit", "sind Bester und Schwächster beide klein? Dann abwarten") },
          { h: x("Three periods, not one", "Tri periudha, jo një", "Drei Perioden, nicht eine"), hint: x("the same site at the edge three times running", "i njëjti vend në skaj tri herë rresht", "derselbe Standort dreimal in Folge am Rand") },
          { h: x("Like with like", "I ngjashmi me të ngjashmin", "Gleiches mit Gleichem"), hint: x("compare within size bands", "krahaso brenda grupeve të madhësisë", "innerhalb von Größenbändern vergleichen") },
          { h: x("A bar, not a podium", "Një prag, jo një podium", "Eine Latte, kein Podest"), hint: x("praise every site above the target, not only the first", "lavdëro çdo vend mbi objektiv, jo vetëm të parin", "jeden Standort über dem Ziel loben, nicht nur den ersten") },
        ] },
      ],
      note: x(
        "The card is the editors' reading of Kane & Staiger (2002) and Wainer (2007); it has not been tested. Ranking injury rates is No. 87, a change shown as a percentage No. 118, control limits No. 25.",
        "Karta është leximi i redaksisë mbi Kane & Staiger (2002) dhe Wainer (2007); nuk është provuar. Renditja e normave të lëndimeve është te Nr. 87, ndryshimi i treguar si përqindje te Nr. 118, kufijtë e kontrollit te Nr. 25.",
        "Die Karte ist die Lesart der Redaktion zu Kane & Staiger (2002) und Wainer (2007); sie ist nicht getestet. Verletzungsraten im Vergleich stehen in Nr. 87, als Prozent gezeigte Änderungen in Nr. 118, Kontrollgrenzen in Nr. 25."),
      source: ["small-kane-2002", "small-wainer-2007"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
