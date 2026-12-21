// Management Review, No. 162: The average that misleads: why the mean and the median of the same data can lie far
// apart, what German pay and euro-area wealth show when both are published, which average answers which question, what
// a long tail looks like in operational data, and how to report a skewed number. Block: KPI. Facts and their sources:
// docs/revista/management-review-nr-162.md. Read in full: Destatis press release No. 113 of 1 April 2026; "Median oder
// arithmetisches Mittel?" (Amt für Statistik Berlin-Brandenburg, 16 June 2025); Wang et al. (2024, Advances in
// Rehabilitation Science and Practice, PubMed Central XML). The ECB's Statistics Paper No 46 (HFCN, 2023) was read in
// its executive summary, sections 1 and 4 and Table 9; the other chapters were browsed. No `via`. Not used: Altman &
// Bland (1996) and Thompson & Barber (2000), both BMJ, which did not open beyond the abstract page. Small samples are
// No. 128, regression to the mean No. 82, percentages No. 118, Simpson's paradox No. 132, skewed guesses No. 83.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 162,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The average", "Mesatarja", "Der Durchschnitt,"), x("that misleads", "që mashtron", "der täuscht")],
  sub: x(
    "Two averages for one German pay packet, euro-area wealth where the mean is more than twice the median, which average answers which question, hospital stays with a long tail, and a check before you report a number.",
    "Dy mesatare për të njëjtën pagë gjermane, pasuria në eurozonë ku mesatarja është mbi dyfishi i medianës, cila mesatare i përgjigjet cilës pyetje, qëndrime në spital me një bisht të gjatë, dhe një kontroll para se të raportosh një numër.",
    "Zwei Mittelwerte für denselben deutschen Verdienst, Vermögen im Euroraum mit einem Durchschnitt über dem Doppelten des Medians, welcher Mittelwert welche Frage beantwortet, Klinikaufenthalte mit langem Ende und ein Check, bevor Sie eine Zahl berichten."),
  seo: x(
    "Mean or median: German pay and euro-area wealth, which average answers which question, hospital stays with a long tail, and how to report skewed data.",
    "Mesatarja apo mediana: paga në Gjermani, pasuria në eurozonë, cila mesatare për cilën pyetje, qëndrimet në spital dhe si raportohen të dhënat e shtrembëta.",
    "Mittelwert oder Median: Verdienste in Deutschland, Vermögen im Euroraum, welcher Wert welche Frage beantwortet, Klinikaufenthalte und schiefe Daten."),
  feature: x(
    "In 2025, full-time employees in Germany earned €64,441 a year on average. Half of them earned €54,066 or less. Both figures are correct, and they answer different questions. Issue 162 shows where the gap comes from, why it is far wider for wealth, which average answers which question, what a long tail looks like in hospital stays, and ends with a check before you report a number.",
    "Në vitin 2025, të punësuarit me kohë të plotë në Gjermani fituan mesatarisht 64.441 euro në vit. Gjysma e tyre fituan 54.066 euro ose më pak. Të dyja shifrat janë të sakta, dhe u përgjigjen pyetjeve të ndryshme. Numri 162 tregon nga vjen hendeku, pse është shumë më i gjerë te pasuria, cila mesatare i përgjigjet cilës pyetje, si duket një bisht i gjatë te qëndrimet në spital, dhe mbyllet me një kontroll para se të raportosh një numër.",
    "2025 verdienten Vollzeitbeschäftigte in Deutschland im Durchschnitt 64.441 Euro im Jahr. Die Hälfte verdiente 54.066 Euro oder weniger. Beide Zahlen stimmen, und sie beantworten verschiedene Fragen. Ausgabe 162 zeigt, woher die Lücke kommt, warum sie beim Vermögen viel größer ist, welcher Mittelwert welche Frage beantwortet, wie ein langes Ende bei Klinikaufenthalten aussieht, und endet mit einem Check, bevor Sie eine Zahl berichten."),
  figure: { n: x("€64,441", "64.441 €", "64.441 €"), by: "Destatis, 2026", t: x(
    "was the average yearly pay of full-time employees in Germany in 2025. Half earned €54,066 or less.",
    "ishte paga mesatare vjetore e të punësuarve me kohë të plotë në Gjermani në vitin 2025. Gjysma fituan 54.066 euro ose më pak.",
    "betrug 2025 der durchschnittliche Jahresverdienst Vollzeitbeschäftigter in Deutschland. Die Hälfte verdiente 54.066 Euro oder weniger.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Two averages, one pay packet", "Dy mesatare, një pagë", "Zwei Mittelwerte, ein Verdienst") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Ten days, or sixteen", "Dhjetë ditë, apo gjashtëmbëdhjetë", "Zehn Tage oder sechzehn") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Before you report an average", "Para se të raportosh një mesatare", "Bevor Sie einen Mittelwert berichten") },
  ],
  sources: ["avg-destatis-2026", "avg-afs-2025", "avg-ecb-2023", "avg-wang-2024"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Most KPI boards show averages: time per order, cost per case, days per stay. An average is one number for many, and it is only honest when the many are spread evenly. When a few cases are very large, the average describes almost nobody. This issue is about telling the two apart.",
        "Shumica e tabelave të KPI-ve tregojnë mesatare: kohë për porosi, kosto për rast, ditë për qëndrim. Mesatarja është një numër për shumë raste, dhe është e ndershme vetëm kur rastet shpërndahen njëtrajtësisht. Kur disa raste janë shumë të mëdha, mesatarja nuk përshkruan pothuajse askënd. Ky numër flet për si t'i dallosh.",
        "Die meisten KPI-Tafeln zeigen Durchschnitte: Zeit je Auftrag, Kosten je Fall, Tage je Aufenthalt. Ein Durchschnitt ist eine Zahl für viele, und er ist nur ehrlich, wenn die vielen gleichmäßig verteilt sind. Sind einige Fälle sehr groß, beschreibt er fast niemanden. Diese Ausgabe zeigt, wie man das unterscheidet."),
      body: x(
        "German pay has a mean about a fifth above its median, because a few high earners pull it up. For household wealth in the euro area, the mean is more than twice the median. The model sets out which average answers which question. Hospital stays in Wales show a long tail in operational data. The measure is how to report a skewed number. A check before you report an average closes the issue.",
        "Paga në Gjermani ka një mesatare rreth një të pestën mbi medianën, sepse pak fitues të lartë e ngrenë. Te pasuria e familjeve në eurozonë, mesatarja është mbi dyfishi i medianës. Modeli tregon cila mesatare i përgjigjet cilës pyetje. Qëndrimet në spital në Uells tregojnë një bisht të gjatë në të dhëna operacionale. Matja është si raportohet një numër i shtrembër. Një kontroll para se të raportosh një mesatare e mbyll numrin.",
        "Beim deutschen Verdienst liegt der Durchschnitt etwa ein Fünftel über dem Median, weil wenige hohe Verdienste ihn heben. Beim Haushaltsvermögen im Euroraum ist er mehr als doppelt so hoch. Das Modell zeigt, welcher Mittelwert welche Frage beantwortet. Klinikaufenthalte in Wales zeigen ein langes Ende in Betriebsdaten. Die Messung zeigt, wie man eine schiefe Zahl berichtet. Ein Check vor dem Berichten schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Two averages,", "Dy mesatare,", "Zwei Mittelwerte,"), x("one pay packet", "një pagë", "ein Verdienst")],
      lead: x(
        "Germany's statistical office publishes both. The median splits full-time employees in half: in 2025, half earned €54,066 a year or more, half less. The arithmetic mean, the sum divided by the number of people, was €64,441.",
        "Zyra gjermane e statistikave i publikon të dyja. Mediana i ndan të punësuarit me kohë të plotë në dy gjysma: në vitin 2025, gjysma fituan 54.066 euro në vit ose më shumë, gjysma më pak. Mesatarja aritmetike, shuma e pjesëtuar me numrin e njerëzve, ishte 64.441 euro.",
        "Das Statistische Bundesamt veröffentlicht beides. Der Median teilt die Vollzeitbeschäftigten in zwei Hälften: 2025 verdiente die eine Hälfte 54.066 Euro im Jahr oder mehr, die andere weniger. Das arithmetische Mittel, die Summe geteilt durch die Zahl der Personen, lag bei 64.441 Euro."),
      blocks: [
        { type: "hbars", max: 220, source: ["avg-destatis-2026"],
          label: x("Gross yearly pay of full-time employees, Germany, 2025, € thousand", "Paga bruto vjetore e të punësuarve me kohë të plotë, Gjermani, 2025, mijë euro", "Bruttojahresverdienst Vollzeitbeschäftigter, Deutschland, 2025, Tsd. Euro"),
          items: [
            { k: x("Lowest 10% earn up to", "10% më të ulët fitojnë deri", "Untere 10 % verdienen bis"), v: 33.8, n: dec("33.8") },
            { k: x("Median", "Mediana", "Median"), v: 54.1, n: dec("54.1") },
            { k: x("Mean", "Mesatarja", "Mittelwert"), v: 64.4, n: dec("64.4"), alert: true },
            { k: x("Top 10% earn from", "10% më të lartë fitojnë nga", "Obere 10 % verdienen ab"), v: 100.7, n: dec("100.7") },
            { k: x("Top 1% earn from", "1% më i lartë fiton nga", "Oberstes 1 % verdient ab"), v: 219.1, n: dec("219.1") },
          ] },
        { type: "p", text: x(
          "The gap, Destatis writes, shows that very high pay lifts the mean. The bottom tenth sits about €20,000 below the median; the top hundredth starts more than €160,000 above it. In German texts, the office for Berlin and Brandenburg notes, „im Mittel“ means the median and „im Durchschnitt“ the mean.",
          "Hendeku, shkruan Destatis, tregon se pagat shumë të larta e ngrenë mesataren. E dhjeta më e ulët është rreth 20.000 euro nën medianë; e qindta më e lartë nis mbi 160.000 euro mbi të. Në tekstet gjermane, vëren zyra e Berlinit dhe Brandenburgut, „im Mittel“ do të thotë mediana dhe „im Durchschnitt“ mesatarja.",
          "Der Abstand, schreibt Destatis, zeigt, dass besonders hohe Verdienste den Durchschnitt nach oben ziehen. Das untere Zehntel liegt rund 20.000 Euro unter dem Median; das oberste Hundertstel beginnt über 160.000 Euro darüber. In Texten, so das Amt für Statistik Berlin-Brandenburg, meint „im Mittel“ den Median und „im Durchschnitt“ das arithmetische Mittel.") },
        { type: "callout", reading: true, text: x(
          "The tail is long on one side only. Pay cannot fall below zero, but it can rise a long way, so the mean drifts towards the few at the top.",
          "Bishti është i gjatë vetëm nga njëra anë. Paga nuk bie dot nën zero, por mund të ngjitet shumë lart, kështu që mesatarja shtyhet drejt të paktëve në majë.",
          "Das lange Ende liegt nur auf einer Seite. Verdienste fallen nicht unter null, können aber weit steigen, also rückt der Durchschnitt zu den wenigen an der Spitze.") },
      ],
      note: x(
        "Destatis, press release No. 113 of 1 April 2026, pay survey 2025: full-time jobs of seven months or more, part years scaled to twelve months, special payments such as Christmas pay included. Values rounded to €100 in the chart. Amt für Statistik Berlin-Brandenburg (2025).",
        "Destatis, njoftimi për shtyp nr. 113 i 1 prillit 2026, anketa e pagave 2025: vende pune me kohë të plotë prej shtatë muajsh e më shumë, vitet e pjesshme të shtrira në dymbëdhjetë muaj, me pagesat e veçanta si shtesa e Krishtlindjes. Vlerat në grafik janë rrumbullakuar në 100 euro. Amt für Statistik Berlin-Brandenburg (2025).",
        "Destatis, Pressemitteilung Nr. 113 vom 1. April 2026, Verdiensterhebung 2025: Vollzeitstellen ab sieben Monaten, Teiljahre auf zwölf Monate hochgerechnet, Sonderzahlungen wie Weihnachtsgeld eingeschlossen. Werte in der Grafik auf 100 Euro gerundet. Amt für Statistik Berlin-Brandenburg (2025)."),
      source: ["avg-destatis-2026", "avg-afs-2025"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("When the mean", "Kur mesatarja", "Wenn der Durchschnitt"), x("is twice the median", "është dyfishi i medianës", "doppelt so hoch ist")],
      lead: x(
        "Central banks in the euro area and three other EU countries ask about 83,000 households what they own and owe. In the 2021 wave, the euro-area median was €123,500 of net wealth; the mean was €292,100, because wealth is far more concentrated than pay.",
        "Bankat qendrore të eurozonës dhe të tri vendeve të tjera të BE-së pyesin rreth 83.000 familje çfarë kanë dhe çfarë u detyrohen të tjerëve. Në valën e vitit 2021, mediana e pasurisë neto në eurozonë ishte 123.500 euro; mesatarja ishte 292.100 euro, sepse pasuria është shumë më e përqendruar se paga.",
        "Die Zentralbanken des Euroraums und dreier weiterer EU-Länder fragen rund 83.000 Haushalte, was sie besitzen und schulden. In der Welle 2021 lag der Median des Nettovermögens im Euroraum bei 123.500 Euro, der Durchschnitt bei 292.100 Euro, denn Vermögen ist weit stärker konzentriert als Verdienst."),
      blocks: [
        { type: "dumbbell", from: x("Median", "Mediana", "Median"), to: x("Mean", "Mesatarja", "Mittelwert"), min: 0, max: 800, rowH: 26, source: ["avg-ecb-2023"],
          label: x("Net wealth per household, euro area, 2021, € thousand", "Pasuria neto për familje, eurozona, 2021, mijë euro", "Nettovermögen je Haushalt, Euroraum, 2021, Tsd. Euro"),
          rows: [
            { k: x("All households", "Të gjitha familjet", "Alle Haushalte"), a: 123.5, an: dec("123.5"), b: 292.1, bn: dec("292.1"), alert: true },
            { k: x("Renters", "Me qira", "Mieter"), a: 12.0, an: dec("12.0"), b: 64.3, bn: dec("64.3") },
            { k: x("Employees", "Të punësuar", "Angestellte"), a: 107.3, an: dec("107.3"), b: 233.2, bn: dec("233.2") },
            { k: x("Self-employed", "Të vetëpunësuar", "Selbstständige"), a: 315.0, an: dec("315.0"), b: 784.5, bn: dec("784.5") },
          ] },
        { type: "p", text: x(
          "For renters, the mean is more than five times the median: most have little, a few have a lot. The report says the gap between median and mean stayed wide because household balance sheets differ so much.",
          "Te ata me qira, mesatarja është mbi pesëfishi i medianës: shumica kanë pak, disa kanë shumë. Raporti thotë se hendeku mes medianës dhe mesatares mbeti i gjerë sepse bilancet e familjeve ndryshojnë kaq shumë.",
          "Bei Mietern ist der Durchschnitt mehr als fünfmal so hoch wie der Median: Die meisten haben wenig, einige viel. Laut Bericht blieb die Lücke zwischen Median und Durchschnitt groß, weil sich die Bilanzen der Haushalte so stark unterscheiden.") },
        { type: "callout", reading: true, text: x(
          "The further the mean sits from the median, the less it says about a typical case. The ratio of the two is a quick test before any average goes on a board.",
          "Sa më larg medianës të jetë mesatarja, aq më pak thotë për një rast tipik. Raporti i të dyjave është një provë e shpejtë para se çdo mesatare të dalë në tabelë.",
          "Je weiter der Durchschnitt vom Median entfernt ist, desto weniger sagt er über einen typischen Fall. Das Verhältnis beider ist ein schneller Test, bevor ein Durchschnitt an die Tafel kommt.") },
      ],
      note: x(
        "HFCN (2023), ECB Statistics Paper No 46, Table 9; net wealth is assets minus debts; wealthy households are oversampled and weighted back. The 2021 wave was collected from 2020 to early 2022, depending on the country. The ratio test is the editors' reading.",
        "HFCN (2023), ECB Statistics Paper No 46, tabela 9; pasuria neto është pasuria minus borxhet; familjet e pasura mbiperfaqësohen në mostër dhe pastaj peshohen. Vala e 2021-s u mblodh nga 2020 deri në fillim të 2022-s, sipas vendit. Prova e raportit është leximi i redaksisë.",
        "HFCN (2023), ECB Statistics Paper No 46, Tabelle 9; Nettovermögen ist Vermögen minus Schulden; vermögende Haushalte werden überproportional befragt und zurückgewichtet. Die Welle 2021 wurde je nach Land von 2020 bis Anfang 2022 erhoben. Der Verhältnistest ist eine Lesart der Redaktion."),
      source: ["avg-ecb-2023"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Which average", "Cila mesatare", "Welcher Mittelwert"), x("for which question", "për cilën pyetje", "für welche Frage")],
      lead: x(
        "Neither average is wrong. The median tells you what a typical case looks like; the mean carries every value, the largest included. The question decides which one belongs on the board.",
        "Asnjëra mesatare nuk është e gabuar. Mediana të tregon si duket një rast tipik; mesatarja mbart çdo vlerë, edhe më të madhen. Pyetja vendos cila duhet të dalë në tabelë.",
        "Keiner der beiden Mittelwerte ist falsch. Der Median zeigt, wie ein typischer Fall aussieht; der Durchschnitt trägt jeden Wert, auch den größten. Die Frage entscheidet, welcher an die Tafel gehört."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("What is usual?", "Çfarë është e zakonshme?", "Was ist üblich?"), p: x("the median: half above, half below, unmoved by a few extremes", "mediana: gjysma sipër, gjysma poshtë, e paprekur nga pak ekstreme", "der Median: halb darüber, halb darunter, unberührt von wenigen Extremen") },
          { h: x("What does it add up to?", "Sa bën gjithsej?", "Was ergibt es zusammen?"), p: x("the mean: times the number of cases, it gives the total cost, hours or beds", "mesatarja: shumëzuar me numrin e rasteve, jep koston, orët ose shtretërit gjithsej", "der Durchschnitt: mal die Zahl der Fälle ergibt er Kosten, Stunden oder Betten") },
          { h: x("Is it lopsided?", "A është e shtrembët?", "Ist es schief?"), p: x("compare the two: close means even, a mean far above means a long upper tail", "krahaso të dyja: afër do të thotë e njëtrajtshme, mesatarja shumë sipër do të thotë bisht i gjatë lart", "beide vergleichen: nah heißt gleichmäßig, ein Durchschnitt weit darüber heißt langes oberes Ende") },
          { h: x("How wide?", "Sa e gjerë?", "Wie breit?"), p: x("percentiles: where the lowest and highest tenth begin", "percentilet: ku nisin e dhjeta më e ulët dhe më e lartë", "Perzentile: wo das unterste und das oberste Zehntel beginnen") },
        ] },
        { type: "example", label: x("The statistics office's made-up kitchen", "Kuzhina e sajuar e zyrës së statistikave", "Die erfundene Küche des Statistikamts"), rows: [
          { k: x("Team", "Ekipi", "Team"), v: x("seven people, from apprentice to head chef", "shtatë veta, nga nxënësi te shefi i kuzhinës", "sieben Leute, vom Azubi bis zum Küchenchef") },
          { k: x("Median", "Mediana", "Median"), v: x("€2,000 a month, the cook in the middle", "2.000 euro në muaj, kuzhinieri në mes", "2.000 Euro im Monat, der Koch in der Mitte") },
          { k: x("Mean", "Mesatarja", "Mittelwert"), v: x("€19,750 ÷ 7 = €2,821, lifted by the head chef", "19.750 ÷ 7 = 2.821 euro, e ngritur nga shefi", "19.750 ÷ 7 = 2.821 Euro, gehoben vom Küchenchef") },
        ], text: x("One salary moves the mean by more than €800; the median does not move.", "Një pagë e lëviz mesataren mbi 800 euro; mediana nuk lëviz.", "Ein Gehalt verschiebt den Durchschnitt um über 800 Euro; der Median bleibt.") },
      ],
      note: x(
        "The rows are the editors' summary of Destatis (2026) and Amt für Statistik Berlin-Brandenburg (2025); the second row is arithmetic. The kitchen is the office's own invented example, with monthly pay. The €800 compares the mean with the median.",
        "Rreshtat janë përmbledhje e redaksisë nga Destatis (2026) dhe Amt für Statistik Berlin-Brandenburg (2025); rreshti i dytë është aritmetikë. Kuzhina është shembull i sajuar i vetë zyrës, me paga mujore. 800 eurot krahasojnë mesataren me medianën.",
        "Die Zeilen fassen die Redaktion nach Destatis (2026) und dem Amt für Statistik Berlin-Brandenburg (2025) zusammen; die zweite Zeile ist Rechnung. Die Küche ist ein erfundenes Beispiel des Amts, mit Monatsverdiensten. Die 800 Euro vergleichen Durchschnitt und Median."),
      source: ["avg-destatis-2026", "avg-afs-2025"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Ten days,", "Dhjetë ditë,", "Zehn Tage"), x("or sixteen", "apo gjashtëmbëdhjetë", "oder sechzehn")],
      lead: x(
        "Length of stay is a common performance measure for hospitals. Zihao Wang and colleagues at Cardiff took 17,966 major trauma patients in South Wales from 2012 to 2021 and looked at how long each stayed in the network of hospitals.",
        "Kohëzgjatja e qëndrimit është një masë e zakonshme e performancës së spitaleve. Zihao Wang dhe kolegët në Kardif morën 17.966 pacientë me trauma të rënda në Uellsin e Jugut nga 2012 deri më 2021 dhe panë sa qëndroi secili në rrjetin e spitaleve.",
        "Die Verweildauer ist eine gängige Leistungskennzahl für Kliniken. Zihao Wang und Kollegen in Cardiff nahmen 17.966 Schwerverletzte in Südwales von 2012 bis 2021 und sahen, wie lange jeder im Netz der Kliniken blieb."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("10 / 15.9", "10 / 15,9", "10 / 15,9"), t: x("days: the median stay and the mean stay", "ditë: qëndrimi në medianë dhe qëndrimi mesatar", "Tage: Median und Durchschnitt der Verweildauer") },
          { n: x("8.5%", "8,5%", "8,5 %"), t: x("of patients stayed over 37 days, the cut-off for unusually long stays", "e pacientëve qëndruan mbi 37 ditë, kufiri për qëndrime jashtëzakonisht të gjata", "der Patienten blieben über 37 Tage, die Grenze für ungewöhnlich lange Aufenthalte") },
        ] },
        { type: "p", text: x(
          "The middle half stayed between 5 and 18 days. The standard deviation, 21.7 days, was larger than the mean. Among the long stays, 59% were patients aged 75 or over, against 39% of the rest; geriatric and spinal wards kept people longest.",
          "Gjysma e mesme qëndroi nga 5 deri në 18 ditë. Devijimi standard, 21,7 ditë, ishte më i madh se mesatarja. Mes qëndrimeve të gjata, 59% ishin pacientë 75 vjeç e lart, kundrejt 39% te të tjerët; repartet geriatrike dhe ato të shtyllës kurrizore i mbajtën njerëzit më gjatë.",
          "Die mittlere Hälfte blieb 5 bis 18 Tage. Die Standardabweichung, 21,7 Tage, war größer als der Durchschnitt. Unter den langen Aufenthalten waren 59 % Patienten ab 75 Jahren, gegenüber 39 % bei den übrigen; Geriatrie und Wirbelsäulenstationen behielten Menschen am längsten.") },
        { type: "callout", reading: true, text: x(
          "A target on the mean is moved by the longest stays; a target on the median ignores them. The beds are filled by both, so the board needs both.",
          "Një objektiv mbi mesataren lëvizet nga qëndrimet më të gjata; një objektiv mbi medianën i injoron ato. Shtretërit i mbushin të dyja, prandaj tabela ka nevojë për të dyja.",
          "Ein Ziel auf dem Durchschnitt wird von den längsten Aufenthalten bewegt, ein Ziel auf dem Median übersieht sie. Die Betten füllen beide, also braucht die Tafel beide.") },
      ],
      note: x(
        "Wang et al. (2024), Advances in Rehabilitation Science and Practice; trauma audit data for patients with more than three nights in hospital or a stay in intensive care, linked in a Welsh data bank. Descriptive, with no model; the text gives 9.2% deaths among the shorter stays, its table 7.18%.",
        "Wang et al. (2024), Advances in Rehabilitation Science and Practice; të dhëna të auditit të traumave për pacientë me më shumë se tri net në spital ose me qëndrim në terapi intensive, të lidhura në një bankë të dhënash në Uells. Studim përshkrues, pa model; teksti jep 9,2% vdekje te qëndrimet më të shkurtra, tabela 7,18%.",
        "Wang et al. (2024), Advances in Rehabilitation Science and Practice; Trauma-Auditdaten für Patienten mit mehr als drei Nächten in der Klinik oder einem Aufenthalt auf der Intensivstation, verknüpft in einer walisischen Datenbank. Beschreibend, ohne Modell; der Text nennt 9,2 % Todesfälle bei den kürzeren Aufenthalten, die Tabelle 7,18 %."),
      source: ["avg-wang-2024"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Reporting", "Si raportohet", "Eine schiefe Zahl"), x("a skewed number", "një numër i shtrembër", "berichten")],
      lead: x(
        "Wang and colleagues reported the stays as a median with the middle half, a mean with its spread, and the cases beyond a fence. The fence is a common rule: the upper quartile plus one and a half times the middle half.",
        "Wang dhe kolegët i raportuan qëndrimet si medianë me gjysmën e mesme, si mesatare me shpërndarjen e saj, dhe rastet përtej një gardhi. Gardhi është një rregull i zakonshëm: kuartili i sipërm plus një herë e gjysmë gjysma e mesme.",
        "Wang und Kollegen berichteten die Aufenthalte als Median mit der mittleren Hälfte, als Durchschnitt mit Streuung und die Fälle jenseits eines Zauns. Der Zaun ist eine gängige Regel: oberes Quartil plus das Anderthalbfache der mittleren Hälfte."),
      blocks: [
        { type: "steps", items: [
          { h: x("The middle half", "Gjysma e mesme", "Die mittlere Hälfte"), p: x("from the 25th to the 75th percentile: 5 to 18 days, a width of 13", "nga percentili 25 te 75: 5 deri në 18 ditë, një gjerësi 13", "vom 25. bis zum 75. Perzentil: 5 bis 18 Tage, Breite 13") },
          { h: x("The fence", "Gardhi", "Der Zaun"), p: x("18 + 1.5 × 13 = 37.5, so stays over 37 days", "18 + 1,5 × 13 = 37,5, pra qëndrime mbi 37 ditë", "18 + 1,5 × 13 = 37,5, also Aufenthalte über 37 Tage") },
          { h: x("The tail", "Bishti", "Das lange Ende"), p: x("1,520 patients, 8.5%, counted and described apart", "1.520 pacientë, 8,5%, të numëruar dhe të përshkruar veçmas", "1.520 Patienten, 8,5 %, gezählt und eigens beschrieben") },
        ] },
      ],
      note: x(
        "Wang et al. (2024) give the 37-day cut-off as about the 91st percentile. The arithmetic of the fence is the editors'. A standard deviation larger than the mean, for values that cannot fall below zero, is a sign of a long upper tail.",
        "Wang et al. (2024) e japin kufirin e 37 ditëve si rreth percentilin e 91-të. Llogaritja e gardhit është e redaksisë. Një devijim standard më i madh se mesatarja, për vlera që nuk bien nën zero, është shenjë e një bishti të gjatë lart.",
        "Wang et al. (2024) nennen die Grenze von 37 Tagen etwa das 91. Perzentil. Die Rechnung des Zauns stammt von der Redaktion. Eine Standardabweichung über dem Durchschnitt deutet bei Werten, die nicht unter null fallen, auf ein langes oberes Ende."),
      source: ["avg-wang-2024"],
    },
    {
      id: "tool", tool: "/tools/time-study/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before you report", "Para se të raportosh", "Bevor Sie einen"), x("an average", "një mesatare", "Mittelwert berichten")],
      lead: x(
        "A check before any average goes on a board or into a report, by whoever prepares it. Time Study shows, for each timed element, the median, the mean, the lowest and highest time, and flags as outliers the times lying more than 1.5 times the width of the middle half beyond it.",
        "Një kontroll para se çdo mesatare të dalë në tabelë ose në raport, nga kushdo që e përgatit. Time Study tregon, për çdo element të matur, medianën, mesataren, kohën më të ulët dhe më të lartë, dhe shënon si raste të veçanta kohët që bien përtej gjysmës së mesme më shumë se 1,5 herë gjerësinë e saj.",
        "Ein Check, bevor ein Durchschnitt an die Tafel oder in einen Bericht kommt, durch die Person, die ihn erstellt. Time Study zeigt für jedes gemessene Element Median, Durchschnitt, kürzeste und längste Zeit und markiert als Ausreißer Zeiten, die um mehr als das 1,5-Fache der Breite der mittleren Hälfte außerhalb liegen."),
      blocks: [
        { type: "form", items: [
          { h: x("Which average", "Cila mesatare", "Welcher Mittelwert"), hint: x("median or mean, and the label says which", "mediana apo mesatarja, dhe etiketa e thotë cila", "Median oder Durchschnitt, und die Beschriftung sagt es") },
          { h: x("Both side by side", "Të dyja krah për krah", "Beide nebeneinander"), hint: x("median, mean, and how far apart", "mediana, mesatarja, dhe sa larg janë", "Median, Durchschnitt und wie weit auseinander") },
          { h: x("How many", "Sa raste", "Wie viele"), hint: x("the number of cases behind the figure", "numri i rasteve pas shifrës", "die Zahl der Fälle hinter der Zahl") },
          { h: x("The spread", "Shpërndarja", "Die Streuung"), hint: x("middle half, lowest and highest", "gjysma e mesme, më e ulëta dhe më e larta", "mittlere Hälfte, kleinster und größter Wert") },
          { h: x("Past the fence", "Përtej gardhit", "Hinter dem Zaun"), hint: x("how many, which ones, and why", "sa, cilat, dhe pse", "wie viele, welche und warum") },
          { h: x("The question", "Pyetja", "Die Frage"), hint: x("the usual case, or the total cost", "rasti i zakonshëm, apo kostoja gjithsej", "der übliche Fall oder die Gesamtkosten") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, drawn from Destatis (2026), Amt für Statistik Berlin-Brandenburg (2025) and Wang et al. (2024); it has not been tested. Time Study works on stopwatch times; for other data the same check is done by hand.",
        "Karta është propozim i redaksisë, e nxjerrë nga Destatis (2026), Amt für Statistik Berlin-Brandenburg (2025) dhe Wang et al. (2024); nuk është provuar. Time Study punon me kohë të matura me kronometër; për të dhëna të tjera i njëjti kontroll bëhet me dorë.",
        "Die Karte ist ein Vorschlag der Redaktion, abgeleitet aus Destatis (2026), dem Amt für Statistik Berlin-Brandenburg (2025) und Wang et al. (2024); sie ist nicht geprüft. Time Study arbeitet mit gestoppten Zeiten; bei anderen Daten macht man denselben Check von Hand."),
      source: ["avg-destatis-2026", "avg-afs-2025", "avg-wang-2024"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
