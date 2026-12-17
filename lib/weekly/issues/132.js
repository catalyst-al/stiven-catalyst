// Management Review, No. 132: Simpson's paradox, when every part improves and the total falls. Block: KPI. Facts and
// their sources: docs/revista/management-review-nr-132.md. Von Kügelgen, Gresele & Schölkopf (2021, IEEE Transactions
// on Artificial Intelligence, CC BY in PubMed Central, with the tables and appendix of the arXiv version), Pearl
// (2014, The American Statistician, the technical report R-414 of UCLA) and Eurostat's task force report on the
// European Standard Population (2013) were read in full. Charig et al. (1986) on kidney stones, Julious & Mullee (1994),
// Bickel et al. (1975) on Berkeley admissions and Simpson (1951) did not open in full and are not used. A hypothetical
// mix reversal is in Volume 6 of the treatise, small numbers No. 128, relative and absolute change No. 118: not
// repeated.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 132,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Simpson's paradox:", "Paradoksi i Simpsonit:", "Simpsons Paradox:"), x("the total that turns over", "totali që kthehet përmbys", "die Summe, die kippt")],
  sub: x(
    "Two countries where one did better in every age group and worse overall, nine pairs of rates, a rule for which table to trust, a split of the gap into its two causes, Europe's fixed set of ages, and a card for reading a total.",
    "Dy vende ku njëri doli më mirë në çdo grupmoshë dhe më keq në total, nëntë çifte normash, një rregull se cilës tabelë t'i besosh, ndarja e diferencës në dy shkaqet e saj, grupmoshat e fiksuara të Evropës, dhe një kartë për leximin e një totali.",
    "Zwei Länder, von denen eines in jeder Altersgruppe besser und insgesamt schlechter abschnitt, neun Ratenpaare, eine Regel, welcher Tabelle man traut, die Zerlegung der Lücke in ihre zwei Ursachen, Europas feste Altersgewichte und eine Karte zum Lesen einer Summe."),
  seo: x(
    "Simpson's paradox: lower rates in every age group, higher overall. Italy and China in 2020, Pearl's rule, Europe's standard population and a card.",
    "Paradoksi i Simpsonit: norma më të ulëta në çdo grupmoshë, më e lartë në total. Italia dhe Kina 2020, rregulli i Pearl-it dhe një kartë.",
    "Simpsons Paradox: in jeder Altersgruppe niedriger, insgesamt höher. Italien und China 2020, Pearls Regel, Europas Standardbevölkerung, eine Karte."),
  feature: x(
    "In early March 2020, Italy reported that 4.4% of its confirmed COVID-19 cases had died; China, in a study of February, 2.3%. Yet in every age group with deaths, Italy's rate was the lower one. The difference was in who was counted: far more of Italy's cases were old. Issue 132 shows that reversal, how Judea Pearl decides which table to trust, how the gap splits into a direct and an age effect, how Europe fixes its weights for comparisons, and ends with a card for reading a total.",
    "Në fillim të marsit 2020, Italia raportoi se 4,4% e rasteve të konfirmuara me COVID-19 kishin vdekur; Kina, në një studim të shkurtit, 2,3%. Megjithatë, në çdo grupmoshë me vdekje, norma e Italisë ishte më e ulëta. Diferenca qëndronte te kush numërohej: shumë më tepër nga rastet e Italisë ishin të moshuar. Numri 132 tregon këtë përmbysje, si vendos Judea Pearl cilës tabelë t'i besohet, si ndahet diferenca në një efekt të drejtpërdrejtë dhe një efekt moshe, si i fikson Evropa peshat për krahasime, dhe mbyllet me një kartë për leximin e një totali.",
    "Anfang März 2020 meldete Italien, dass 4,4 % der bestätigten COVID-19-Fälle gestorben waren; China in einer Studie vom Februar 2,3 %. Doch in jeder Altersgruppe mit Todesfällen lag Italiens Rate niedriger. Der Unterschied lag darin, wer gezählt wurde: Weit mehr der italienischen Fälle waren alt. Ausgabe 132 zeigt diese Umkehrung, wie Judea Pearl entscheidet, welcher Tabelle man traut, wie sich die Lücke in einen direkten und einen Alterseffekt zerlegt, wie Europa seine Gewichte für Vergleiche festlegt, und endet mit einer Karte zum Lesen einer Summe."),
  figure: { n: x("4.4% / 2.3%", "4,4% / 2,3%", "4,4 % / 2,3 %"), by: "von Kügelgen et al., 2021", t: x(
    "of confirmed COVID-19 cases had died in Italy (9 March 2020) and in China (17 February 2020), though Italy's rate was lower in every age group with deaths.",
    "e rasteve të konfirmuara me COVID-19 kishin vdekur në Itali (9 mars 2020) dhe në Kinë (17 shkurt 2020), ndonëse norma e Italisë ishte më e ulët në çdo grupmoshë me vdekje.",
    "der bestätigten COVID-19-Fälle waren in Italien (9. März 2020) und in China (17. Februar 2020) gestorben, obwohl Italiens Rate in jeder Altersgruppe mit Todesfällen niedriger war.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Better in every group, worse in total", "Më mirë në çdo grup, më keq në total", "In jeder Gruppe besser, insgesamt schlechter") },
    { page: "model", kicker: x("The model", "Modeli", "Das Modell"),
      title: x("Which table to trust", "Cilës tabelë t'i besosh", "Welcher Tabelle man traut") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Read the total by its parts", "Lexoje totalin sipas pjesëve", "Die Summe nach ihren Teilen lesen") },
  ],
  sources: ["simpson-vonkugelgen-2021", "simpson-pearl-2014", "simpson-eurostat-2013"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Every report has a total line: late routes, complaints, errors, all sites together. Managers read it first and often only it. But a total is also a mix. When the mix changes, the total can move against every one of its parts. This issue shows when that happens and which number to believe.",
        "Çdo raport ka një rresht totali: linja të vonuara, ankesa, gabime, të gjitha vendet bashkë. Menaxherët e lexojnë të parin dhe shpesh vetëm atë. Por një total është edhe një përzierje. Kur përzierja ndryshon, totali mund të lëvizë kundër secilës prej pjesëve të tij. Ky numër tregon kur ndodh kjo dhe cilit numër t'i besosh.",
        "Jeder Bericht hat eine Summenzeile: verspätete Touren, Beschwerden, Fehler, alle Standorte zusammen. Führungskräfte lesen sie zuerst und oft nur sie. Aber eine Summe ist auch eine Mischung. Ändert sich die Mischung, kann sich die Summe gegen jeden ihrer Teile bewegen. Diese Ausgabe zeigt, wann das geschieht und welcher Zahl man glauben soll."),
      body: x(
        "In 2020 Italy recorded a lower fatality rate than China in every age group with deaths, and a higher one overall. The nine pairs of rates show where the gap came from. Judea Pearl explains when the split table answers the question and when the total does. A causal split puts numbers on the two forces. Eurostat's standard population shows how official statistics hold the mix fixed. A card closes the issue.",
        "Më 2020 Italia shënoi normë vdekshmërie më të ulët se Kina në çdo grupmoshë me vdekje, dhe më të lartë në total. Nëntë çiftet e normave tregojnë nga erdhi diferenca. Judea Pearl shpjegon kur i përgjigjet pyetjes tabela e ndarë dhe kur totali. Një ndarje shkakësore u vë numra dy forcave. Popullsia standarde e Eurostat-it tregon si e mbajnë statistikat zyrtare përzierjen të fiksuar. Një kartë e mbyll numrin.",
        "2020 verzeichnete Italien in jeder Altersgruppe mit Todesfällen eine niedrigere Sterberate als China und insgesamt eine höhere. Die neun Ratenpaare zeigen, woher die Lücke kam. Judea Pearl erklärt, wann die aufgeteilte Tabelle die Frage beantwortet und wann die Summe. Eine kausale Zerlegung beziffert die zwei Kräfte. Die Standardbevölkerung von Eurostat zeigt, wie die amtliche Statistik die Mischung festhält. Eine Karte schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Better in every group,", "Më mirë në çdo grup,", "In jeder Gruppe besser,"), x("worse in total", "më keq në total", "insgesamt schlechter")],
      lead: x(
        "Julius von Kügelgen, Luigi Gresele and Bernhard Schölkopf set two early reports side by side: a large Chinese study of 44,672 confirmed cases up to 17 February 2020 and the Italian figures of 9 March, 8,026 cases. Italy's total case fatality rate was almost twice China's.",
        "Julius von Kügelgen, Luigi Gresele dhe Bernhard Schölkopf vunë krah për krah dy raporte të hershme: një studim i madh kinez me 44.672 raste të konfirmuara deri më 17 shkurt 2020 dhe shifrat italiane të 9 marsit, 8.026 raste. Norma totale e vdekshmërisë së rasteve në Itali ishte gati dyfishi i asaj të Kinës.",
        "Julius von Kügelgen, Luigi Gresele und Bernhard Schölkopf stellten zwei frühe Berichte nebeneinander: eine große chinesische Studie mit 44.672 bestätigten Fällen bis 17. Februar 2020 und die italienischen Zahlen vom 9. März, 8.026 Fälle. Italiens gesamte Fallsterblichkeit war fast doppelt so hoch wie Chinas."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pcd("4.4"), t: x("of Italy's 8,026 confirmed cases had died (357), against 2.3% of China's 44,672 (1,023)", "e 8.026 rasteve të konfirmuara të Italisë kishin vdekur (357), kundrejt 2,3% të 44.672 rasteve të Kinës (1.023)", "der 8.026 bestätigten Fälle Italiens waren gestorben (357), gegenüber 2,3 % der 44.672 Fälle Chinas (1.023)") },
          { n: x("18.4% / 3.2%", "18,4% / 3,2%", "18,4 % / 3,2 %"), t: x("of confirmed cases were aged 80 or more, in Italy and in China", "e rasteve të konfirmuara ishin 80 vjeç e lart, në Itali dhe në Kinë", "der bestätigten Fälle waren 80 Jahre oder älter, in Italien und in China") },
        ] },
        { type: "p", text: x(
          "In every age group with deaths, the Italian rate was lower: 0.2% against 1.3% at 50–59, 13.2% against 14.8% at 80 and over. The total turned only because the mix did. In Italy more than half the confirmed cases were 60 or older; in China fewer than a third. The authors name the possible reasons: an older population, different testing, different contacts between generations.",
          "Në çdo grupmoshë me vdekje, norma italiane ishte më e ulët: 0,2% kundrejt 1,3% te 50–59 vjeç, 13,2% kundrejt 14,8% te 80 vjeç e lart. Totali u përmbys vetëm sepse ndryshoi përzierja. Në Itali më shumë se gjysma e rasteve të konfirmuara ishin 60 vjeç e lart; në Kinë më pak se një e treta. Autorët përmendin shkaqet e mundshme: një popullsi më e moshuar, testim tjetër, kontakte të tjera mes brezave.",
          "In jeder Altersgruppe mit Todesfällen war die italienische Rate niedriger: 0,2 % gegenüber 1,3 % bei 50–59, 13,2 % gegenüber 14,8 % ab 80. Die Summe kippte nur, weil die Mischung sich änderte. In Italien war mehr als die Hälfte der bestätigten Fälle 60 oder älter, in China weniger als ein Drittel. Die Autoren nennen mögliche Gründe: eine ältere Bevölkerung, andere Tests, andere Kontakte zwischen den Generationen.") },
        { type: "callout", reading: true, text: x(
          "Nothing in the arithmetic is wrong. Both totals are correct; they simply weigh different people.",
          "Asgjë nuk është gabim në aritmetikë. Të dy totalet janë të sakta; thjesht peshojnë njerëz të ndryshëm.",
          "An der Rechnung ist nichts falsch. Beide Summen stimmen; sie gewichten nur verschiedene Menschen.") },
      ],
      note: x(
        "von Kügelgen et al. (2021), IEEE Transactions on Artificial Intelligence, tables III and IV. Case fatality rate: deaths per confirmed case, not per infection; it depends on who gets tested. Children up to 9 had no deaths in either country. Shares of 60 and older are the editors' sums of the age groups in table IV (57.5% and 31.2%).",
        "von Kügelgen et al. (2021), IEEE Transactions on Artificial Intelligence, tabelat III dhe IV. Norma e vdekshmërisë së rasteve: vdekje për rast të konfirmuar, jo për infektim; varet nga kush testohet. Fëmijët deri 9 vjeç nuk patën vdekje në asnjërin vend. Pjesët e moshës 60 e lart janë shuma të redaksisë së grupmoshave të tabelës IV (57,5% dhe 31,2%).",
        "von Kügelgen et al. (2021), IEEE Transactions on Artificial Intelligence, Tabellen III und IV. Fallsterblichkeit: Todesfälle je bestätigtem Fall, nicht je Infektion; sie hängt davon ab, wer getestet wird. Kinder bis 9 hatten in keinem der Länder Todesfälle. Die Anteile ab 60 sind Summen der Redaktion aus den Altersgruppen der Tabelle IV (57,5 % und 31,2 %)."),
      source: ["simpson-vonkugelgen-2021"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Numrat", "Die Zahlen"),
      title: [x("Nine pairs", "Nëntë çifte", "Neun Paare"), x("and one total", "dhe një total", "und eine Summe")],
      lead: x(
        "Set side by side, the age groups tell one story and the total another. The rates rise steeply with age in both countries, so wherever the old make up more of the cases, the total climbs, whatever happens inside each group.",
        "Të vëna krah për krah, grupmoshat tregojnë një histori dhe totali një tjetër. Normat ngjiten shpejt me moshën në të dy vendet, prandaj kudo ku të moshuarit përbëjnë më shumë raste, totali ngjitet, çfarëdo që ndodh brenda çdo grupi.",
        "Nebeneinandergestellt erzählen die Altersgruppen eine Geschichte und die Summe eine andere. Die Raten steigen in beiden Ländern steil mit dem Alter. Wo die Alten mehr der Fälle ausmachen, steigt die Summe, was immer in den einzelnen Gruppen geschieht."),
      blocks: [
        { type: "pairs", from: x("China", "Kina", "China"), to: x("Italy", "Italia", "Italien"), max: 16, source: ["simpson-vonkugelgen-2021"],
          label: x("Case fatality rate by age group, China (17 February 2020) and Italy (9 March 2020)", "Norma e vdekshmërisë së rasteve sipas grupmoshës, Kina (17 shkurt 2020) dhe Italia (9 mars 2020)", "Fallsterblichkeit nach Altersgruppe, China (17. Februar 2020) und Italien (9. März 2020)"),
          rows: [
            { k: x("50–59", "50–59", "50–59"), a: 1.3, an: pcd("1.3"), b: 0.2, bn: pcd("0.2") },
            { k: x("60–69", "60–69", "60–69"), a: 3.6, an: pcd("3.6"), b: 2.5, bn: pcd("2.5") },
            { k: x("70–79", "70–79", "70–79"), a: 8.0, an: pcd("8.0"), b: 6.4, bn: pcd("6.4") },
            { k: x("80 +", "80 +", "80 +"), a: 14.8, an: pcd("14.8"), b: 13.2, bn: pcd("13.2") },
            { k: x("Total", "Totali", "Summe"), a: 2.3, an: pcd("2.3"), b: 4.4, bn: pcd("4.4"), alert: true },
          ] },
        { type: "p", text: x(
          "Below 50 the rates were tiny and also lower in Italy: none of the 894 Italian cases under 40 had died, against 0.2% in China from age 10; at 40–49, 0.1% against 0.4%. Italy's population is also older: a median age of 45.4 years, against 38.4 in China.",
          "Nën 50 vjeç normat ishin të vogla dhe gjithashtu më të ulëta në Itali: asnjë nga 894 rastet italiane nën 40 vjeç nuk kishte vdekur, kundrejt 0,2% në Kinë nga mosha 10 vjeç; te 40–49 vjeç, 0,1% kundrejt 0,4%. Edhe popullsia italiane është më e moshuar: mosha mesatare (mediana) 45,4 vjet, kundrejt 38,4 në Kinë.",
          "Unter 50 waren die Raten winzig und ebenfalls in Italien niedriger: Keiner der 894 italienischen Fälle unter 40 war gestorben, gegenüber 0,2 % in China ab 10 Jahren; bei 40–49 0,1 % gegenüber 0,4 %. Auch Italiens Bevölkerung ist älter: ein Medianalter von 45,4 Jahren, gegenüber 38,4 in China.") },
      ],
      note: x(
        "von Kügelgen et al. (2021), table III: deaths per 100 confirmed cases. Italy at 50–59: 3 deaths in 1,453 cases; at 80 and over: 202 in 1,532. Small Italian counts below 50 make those rates fragile; small numbers are No. 128.",
        "von Kügelgen et al. (2021), tabela III: vdekje për 100 raste të konfirmuara. Italia te 50–59: 3 vdekje në 1.453 raste; te 80 e lart: 202 në 1.532. Numrat e vegjël italianë nën 50 vjeç i bëjnë ato norma të brishta; numrat e vegjël janë te Nr. 128.",
        "von Kügelgen et al. (2021), Tabelle III: Todesfälle je 100 bestätigte Fälle. Italien bei 50–59: 3 Todesfälle bei 1.453 Fällen; ab 80: 202 bei 1.532. Die kleinen italienischen Zahlen unter 50 machen diese Raten wacklig; kleine Zahlen sind Nr. 128."),
      source: ["simpson-vonkugelgen-2021"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Which table", "Cilës tabelë", "Welcher Tabelle"), x("to trust", "t'i besosh", "man traut")],
      lead: x(
        "Edward Simpson described the effect in 1951; Cohen and Nagel had noted the sign reversal in 1934, and Blyth called it a paradox in 1972. Judea Pearl separates the two: the reversal is arithmetic, the paradox is the surprise. The real question is which table answers the decision.",
        "Edward Simpson e përshkroi efektin më 1951; Cohen dhe Nagel e kishin vënë re përmbysjen e shenjës më 1934, dhe Blyth e quajti paradoks më 1972. Judea Pearl i ndan të dyja: përmbysja është aritmetikë, paradoksi është befasia. Pyetja e vërtetë është cila tabelë i përgjigjet vendimit.",
        "Edward Simpson beschrieb den Effekt 1951; Cohen und Nagel hatten die Vorzeichenumkehr 1934 bemerkt, Blyth nannte sie 1972 ein Paradox. Judea Pearl trennt beides: Die Umkehr ist Arithmetik, das Paradox ist die Überraschung. Die eigentliche Frage ist, welche Tabelle die Entscheidung beantwortet."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("The sure thing", "E sigurta", "Das Sichere"), p: x("an action that helps in every group also helps the whole, if it does not change the size of the groups", "një veprim që ndihmon në çdo grup ndihmon edhe të tërën, nëse nuk ndryshon madhësinë e grupeve", "eine Maßnahme, die in jeder Gruppe hilft, hilft auch dem Ganzen, wenn sie die Größe der Gruppen nicht ändert") },
          { h: x("A factor the action cannot change", "Një faktor që veprimi s'e ndryshon", "Ein Faktor, den die Maßnahme nicht ändert"), p: x("such as gender: read the split table", "si gjinia: lexo tabelën e ndarë", "wie das Geschlecht: die aufgeteilte Tabelle lesen") },
          { h: x("A factor the action changes", "Një faktor që veprimi e ndryshon", "Ein Faktor, den die Maßnahme ändert"), p: x("such as blood pressure under a drug: read the total", "si presioni i gjakut nën një ilaç: lexo totalin", "wie der Blutdruck unter einem Medikament: die Summe lesen") },
          { h: x("Neither", "Asnjëra", "Keine von beiden"), p: x("when the factor does not close every side path, more data are needed", "kur faktori nuk mbyll çdo rrugë anësore, duhen më shumë të dhëna", "wenn der Faktor nicht jeden Nebenweg schließt, braucht es mehr Daten") },
        ] },
        { type: "p", text: x(
          "Pearl's test is the “back-door” criterion: split by a factor only if it is not an effect of the action and it blocks every path by which the groups differed before the action. Timing alone does not decide it. And adding factors can turn the sign again: students who smoke get higher grades; by age, lower; by age and parents' income, higher again.",
          "Prova e Pearl-it është kriteri i “derës së pasme”: ndaje sipas një faktori vetëm nëse ai nuk është pasojë e veprimit dhe mbyll çdo rrugë nëpër të cilën grupet ndryshonin para veprimit. Koha vetëm nuk e vendos. Dhe shtimi i faktorëve mund ta kthejë shenjën sërish: studentët që pinë duhan kanë nota më të larta; sipas moshës, më të ulëta; sipas moshës dhe të ardhurave të prindërve, sërish më të larta.",
          "Pearls Prüfung ist das „Hintertür“-Kriterium: Nur nach einem Faktor aufteilen, der keine Folge der Maßnahme ist und jeden Weg blockiert, über den sich die Gruppen schon vorher unterschieden. Der Zeitpunkt allein entscheidet nicht. Und weitere Faktoren können das Vorzeichen erneut drehen: Schüler, die rauchen, haben bessere Noten; nach Alter schlechtere; nach Alter und Elterneinkommen wieder bessere.") },
      ],
      note: x(
        "Pearl (2014), The American Statistician, read as the UCLA technical report R-414; the smoking example is Pearl's illustration, not a study. A reversal with invented numbers is in Volume 6 of the treatise.",
        "Pearl (2014), The American Statistician, lexuar si raporti teknik R-414 i UCLA-s; shembulli i duhanit është ilustrim i Pearl-it, jo studim. Një përmbysje me numra të shpikur është te Vëllimi 6 i traktatit.",
        "Pearl (2014), The American Statistician, gelesen als technischer Bericht R-414 der UCLA; das Rauchbeispiel ist Pearls Illustration, keine Studie. Eine Umkehr mit erfundenen Zahlen steht in Band 6 des Traktats."),
      source: ["simpson-pearl-2014"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Two forces", "Dy forca", "Zwei Kräfte"), x("in one gap", "në një diferencë", "in einer Lücke")],
      lead: x(
        "Von Kügelgen and colleagues treat the country as the cause, age as the path through which it acts, and death as the outcome. Then they ask two questions of the Chinese data: what if only the rates per age group were Italian, and what if only the age mix were?",
        "Von Kügelgen dhe kolegët e trajtojnë vendin si shkak, moshën si rrugën nëpër të cilën ai vepron dhe vdekjen si rezultat. Pastaj u bëjnë të dhënave kineze dy pyetje: po sikur vetëm normat për grupmoshë të ishin italiane, dhe po sikur vetëm përzierja e moshave?",
        "Von Kügelgen und Kollegen behandeln das Land als Ursache, das Alter als Weg, über den es wirkt, und den Tod als Ergebnis. Dann stellen sie den chinesischen Daten zwei Fragen: Was, wenn nur die Raten je Altersgruppe italienisch wären, und was, wenn nur die Altersmischung es wäre?"),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("−0.8", "−0,8", "−0,8"), t: x("points of total fatality rate: Italian rates per age group, Chinese age mix (direct effect)", "pikë të normës totale: normat italiane për grupmoshë, përzierja kineze e moshave (efekti i drejtpërdrejtë)", "Punkte der Gesamtrate: italienische Raten je Altersgruppe, chinesische Altersmischung (direkter Effekt)") },
          { n: x("+3.3", "+3,3", "+3,3"), t: x("points: Chinese rates per age group, Italian age mix (indirect effect, through age)", "pikë: normat kineze për grupmoshë, përzierja italiane e moshave (efekti i tërthortë, përmes moshës)", "Punkte: chinesische Raten je Altersgruppe, italienische Altersmischung (indirekter Effekt, über das Alter)") },
        ] },
        { type: "p", text: x(
          "The two pull in opposite directions, and the age mix wins: the total gap is 2.2 points. The parts do not add up exactly, a sign that age and country interact. Followed through the spring of 2020, the direct effect turned positive in mid-March, when parts of Italy's health system were reported close to collapse; the age effect stayed between 3 and 3.5 points.",
          "Të dyja tërheqin në drejtime të kundërta, dhe fiton përzierja e moshave: diferenca totale është 2,2 pikë. Pjesët nuk mblidhen saktësisht, shenjë se mosha dhe vendi ndikojnë njëri-tjetrin. E ndjekur gjatë pranverës 2020, efekti i drejtpërdrejtë u bë pozitiv në mes të marsit, kur raportohej se sistemi shëndetësor në pjesë të Italisë ishte afër shembjes; efekti i moshës mbeti mes 3 dhe 3,5 pikësh.",
          "Beide ziehen in entgegengesetzte Richtungen, und die Altersmischung gewinnt: Die gesamte Lücke beträgt 2,2 Punkte. Die Teile ergeben die Summe nicht genau, ein Zeichen, dass Alter und Land zusammenwirken. Über das Frühjahr 2020 verfolgt, wurde der direkte Effekt Mitte März positiv, als Teile des italienischen Gesundheitssystems als dem Zusammenbruch nahe gemeldet wurden; der Alterseffekt blieb zwischen 3 und 3,5 Punkten.") },
        { type: "callout", reading: true, text: x(
          "Splitting a gap into mix and performance is the same question a manager asks of two sites: did they work differently, or did they get different work?",
          "Ndarja e një diference në përzierje dhe performancë është e njëjta pyetje që një menaxher u bën dy vendeve: punuan ndryshe, apo morën punë tjetër?",
          "Eine Lücke in Mischung und Leistung zu zerlegen ist dieselbe Frage, die eine Führungskraft zwei Standorten stellt: Haben sie anders gearbeitet, oder haben sie andere Arbeit bekommen?") },
      ],
      note: x(
        "von Kügelgen et al. (2021); the figures are percentage points of the total case fatality rate, worked out in the appendix of the arXiv version. The authors warn that confirmed cases depend on testing, so the rates per infection may differ. The later data cover 756,004 cases in 11 countries and the Diamond Princess.",
        "von Kügelgen et al. (2021); shifrat janë pikë përqindjeje të normës totale të vdekshmërisë së rasteve, të llogaritura në shtojcën e versionit arXiv. Autorët paralajmërojnë se rastet e konfirmuara varen nga testimi, prandaj normat për infektim mund të ndryshojnë. Të dhënat e mëvonshme mbulojnë 756.004 raste në 11 vende dhe anijen Diamond Princess.",
        "von Kügelgen et al. (2021); die Zahlen sind Prozentpunkte der gesamten Fallsterblichkeit, berechnet im Anhang der arXiv-Fassung. Die Autoren warnen, dass bestätigte Fälle vom Testen abhängen, die Raten je Infektion also abweichen können. Die späteren Daten umfassen 756.004 Fälle in 11 Ländern und die Diamond Princess."),
      source: ["simpson-vonkugelgen-2021"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("One set of ages", "Një grup moshash", "Ein Satz Altersgruppen"), x("for all of Europe", "për gjithë Evropën", "für ganz Europa")],
      lead: x(
        "Official statistics hold the mix fixed. Eurostat calls age standardisation “one of the key methods to control for different age distributions”: each country's rate in each age band is weighted by the same standard population of 100,000. In 2013 a task force replaced the standard of 1976 with an older one.",
        "Statistikat zyrtare e mbajnë përzierjen të fiksuar. Eurostat e quan standardizimin sipas moshës “një nga metodat kryesore për të kontrolluar shpërndarje të ndryshme moshash”: norma e çdo vendi në çdo grupmoshë peshohet me të njëjtën popullsi standarde prej 100.000 vetësh. Më 2013 një grup pune e zëvendësoi standardin e vitit 1976 me një më të moshuar.",
        "Die amtliche Statistik hält die Mischung fest. Eurostat nennt die Altersstandardisierung „eine der wichtigsten Methoden, um unterschiedliche Altersverteilungen zu kontrollieren“: Die Rate jedes Landes in jeder Altersgruppe wird mit derselben Standardbevölkerung von 100.000 gewichtet. 2013 ersetzte eine Arbeitsgruppe den Standard von 1976 durch einen älteren."),
      blocks: [
        { type: "pairs", from: "1976", to: "2013", max: 7000, source: ["simpson-eurostat-2013"],
          label: x("European Standard Population, people per 100,000 in selected age bands", "Popullsia Standarde Evropiane, njerëz për 100.000 në disa grupmosha", "Europäische Standardbevölkerung, Personen je 100.000 in ausgewählten Altersgruppen"),
          rows: [
            { k: x("10–14", "10–14", "10–14"), a: 7000, an: x("7,000", "7.000", "7.000"), b: 5500, bn: x("5,500", "5.500", "5.500") },
            { k: x("50–54", "50–54", "50–54"), a: 7000, an: x("7,000", "7.000", "7.000"), b: 7000, bn: x("7,000", "7.000", "7.000") },
            { k: x("70–74", "70–74", "70–74"), a: 3000, an: x("3,000", "3.000", "3.000"), b: 5000, bn: x("5,000", "5.000", "5.000") },
            { k: x("80–84", "80–84", "80–84"), a: 1000, an: x("1,000", "1.000", "1.000"), b: 2500, bn: x("2,500", "2.500", "2.500"), alert: true },
          ] },
        { type: "p", text: x(
          "With the new weights, standardised death rates came out on average some 79% higher than with the old, because more weight falls where most deaths are. The order of countries hardly moved. But one comparison turned: deaths from cancer in Cyprus, Estonia, Latvia and Lithuania fell over 2000–09 with the 1976 weights and rose slightly with the 2010 test standard.",
          "Me peshat e reja, normat e standardizuara të vdekjeve dolën mesatarisht rreth 79% më të larta se me të vjetrat, sepse më shumë peshë bie aty ku ndodhin shumica e vdekjeve. Renditja e vendeve pothuaj nuk lëvizi. Por një krahasim u përmbys: vdekjet nga kanceri në Qipro, Estoni, Letoni dhe Lituani ranë gjatë 2000–09 me peshat e 1976-ës dhe u rritën pak me standardin provë të 2010-ës.",
          "Mit den neuen Gewichten lagen die standardisierten Sterberaten im Schnitt rund 79 % höher als mit den alten, weil mehr Gewicht dorthin fällt, wo die meisten Todesfälle sind. Die Reihenfolge der Länder bewegte sich kaum. Doch ein Vergleich kippte: Krebstodesfälle in Zypern, Estland, Lettland und Litauen sanken 2000–09 mit den Gewichten von 1976 und stiegen mit dem Teststandard von 2010 leicht.") },
      ],
      note: x(
        "Eurostat (2013), Revision of the European Standard Population, the task force report; weights in Annex F (the new standard, from projections for 2011–30, the unweighted average of EU-27 and EFTA countries). The chosen weights are a convention: a standardised rate is for comparing, not a count of real deaths.",
        "Eurostat (2013), Revision of the European Standard Population, raporti i grupit të punës; peshat në shtojcën F (standardi i ri, nga parashikimet për 2011–30, mesatarja e papeshuar e vendeve të BE-27 dhe EFTA-s). Peshat e zgjedhura janë marrëveshje: një normë e standardizuar shërben për krahasim, nuk është numër vdekjesh reale.",
        "Eurostat (2013), Revision of the European Standard Population, Bericht der Arbeitsgruppe; Gewichte in Anhang F (der neue Standard, aus Projektionen für 2011–30, ungewichteter Durchschnitt der EU-27- und EFTA-Länder). Die gewählten Gewichte sind eine Konvention: Eine standardisierte Rate dient dem Vergleich, sie zählt keine echten Todesfälle."),
      source: ["simpson-eurostat-2013"],
    },
    {
      id: "tool", tool: "/tools/delay-analyzer/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Read the total", "Lexoje totalin", "Die Summe"), x("by its parts", "sipas pjesëve", "nach ihren Teilen lesen")],
      lead: x(
        "The Delay Analyzer logs every route with its date, shift, times and reason, and shows the share of routes that arrived late for the site and for each shift. Look at both, and at how many routes each shift ran: a total can fall while every shift improves.",
        "Delay Analyzer regjistron çdo linjë me datën, turnin, oraret dhe arsyen, dhe tregon pjesën e linjave që mbërritën me vonesë për vendin dhe për çdo turn. Shiko të dyja, dhe sa linja bëri çdo turn: një total mund të bjerë ndërsa çdo turn përmirësohet.",
        "Der Delay Analyzer erfasst jede Tour mit Datum, Schicht, Zeiten und Grund und zeigt den Anteil verspäteter Touren für den Standort und für jede Schicht. Schauen Sie auf beides und darauf, wie viele Touren jede Schicht fuhr: Eine Summe kann fallen, während jede Schicht besser wird."),
      blocks: [
        { type: "example", label: x("Hypothetical example, a depot", "Shembull hipotetik, një depo", "Hypothetisches Beispiel, ein Depot"), rows: [
          { k: x("Week 1", "Java 1", "Woche 1"), v: x("Early 90 of 100 routes on time (90%), Late 20 of 40 (50%): total 110 of 140, 78.6%", "Mëngjesi 90 nga 100 linja në kohë (90%), pasditja 20 nga 40 (50%): totali 110 nga 140, 78,6%", "Früh 90 von 100 Touren pünktlich (90 %), Spät 20 von 40 (50 %): Summe 110 von 140, 78,6 %") },
          { k: x("Week 2", "Java 2", "Woche 2"), v: x("Early 38 of 40 (95%), Late 60 of 100 (60%): total 98 of 140, 70.0%", "Mëngjesi 38 nga 40 (95%), pasditja 60 nga 100 (60%): totali 98 nga 140, 70,0%", "Früh 38 von 40 (95 %), Spät 60 von 100 (60 %): Summe 98 von 140, 70,0 %") },
        ], text: x(
          "Both shifts got better; the total got worse, because most routes moved to the harder shift. The figures are invented, to show the method.",
          "Të dy turnet u përmirësuan; totali u përkeqësua, sepse shumica e linjave kaluan te turni më i vështirë. Shifrat janë të shpikura, vetëm për të treguar metodën.",
          "Beide Schichten wurden besser; die Summe wurde schlechter, weil die meisten Touren in die schwierigere Schicht wanderten. Die Zahlen sind erfunden und zeigen nur die Methode.") },
        { type: "form", items: [
          { h: x("The count beside the rate", "Numri pranë normës", "Die Zahl neben der Rate"), hint: x("how many routes each shift ran, this week and last", "sa linja bëri çdo turn, këtë javë dhe të shkuarën", "wie viele Touren jede Schicht fuhr, diese und letzte Woche") },
          { h: x("The rate of each part", "Norma e çdo pjese", "Die Rate jedes Teils"), hint: x("did every shift move the same way as the total?", "a lëvizi çdo turn në të njëjtin drejtim me totalin?", "bewegte sich jede Schicht wie die Summe?") },
          { h: x("The mix", "Përzierja", "Die Mischung"), hint: x("what moved: more late-wave routes, longer routes, a new customer?", "çfarë lëvizi: më shumë linja të valës së vonë, linja më të gjata, një klient i ri?", "was hat sich verschoben: mehr Touren der späten Welle, längere Touren, ein neuer Kunde?") },
          { h: x("Fixed weights", "Pesha të fiksuara", "Feste Gewichte"), hint: x("the total recomputed with last week's share of routes per shift", "totali i rillogaritur me pjesën e linjave për turn të javës së kaluar", "die Summe neu gerechnet mit dem Tourenanteil je Schicht der Vorwoche") },
          { h: x("The decision", "Vendimi", "Die Entscheidung"), hint: x("does the action change the mix (read the total) or not (read the parts)?", "a e ndryshon veprimi përzierjen (lexo totalin) apo jo (lexo pjesët)?", "ändert die Maßnahme die Mischung (Summe lesen) oder nicht (Teile lesen)?") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, after Pearl's rule (2014) and Eurostat's fixed weights (2013). It has not been tested. A shift with a handful of routes gives a rate that jumps by chance; read it with its count.",
        "Karta është propozim i redaksisë, sipas rregullit të Pearl-it (2014) dhe peshave të fiksuara të Eurostat-it (2013). Nuk është provuar. Një turn me pak linja jep një normë që kërcen rastësisht; lexoje bashkë me numrin.",
        "Die Karte ist ein Vorschlag der Redaktion, nach Pearls Regel (2014) und Eurostats festen Gewichten (2013). Sie ist nicht geprüft. Eine Schicht mit wenigen Touren liefert eine Rate, die zufällig springt; lesen Sie sie mit ihrer Zahl."),
      source: ["simpson-pearl-2014", "simpson-eurostat-2013"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
