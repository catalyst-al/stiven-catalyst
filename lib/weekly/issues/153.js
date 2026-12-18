// Management Review, No. 153: The budget that repeats last year: business units that received almost exactly what they
// received the year before, the last week of the fiscal year in US federal contracts, the four moves of capital
// allocation and the two that are hard, what a rollover changed at one agency, how much a budget actually moved, and a
// number to start from before the next budget round. Block: Strategy.
// Facts and their sources: docs/revista/management-review-nr-153.md. Read in full: Hall, Lovallo & Musters (2012,
// McKinsey Quarterly, text read on the McKinsey careers site; the exhibits are images and were not read), Liebman &
// Mahoney (2013, NBER Working Paper 19481, read in the Harvard Kennedy School copy RWP13-038; the 2017 American Economic
// Review version was not read) and Lindlbauer, Kor & Singh (2025, Strategic Management Journal, open access). Not used:
// Bardolet, Fox & Lovallo (2011) and Jones et al. (2009), no open copy could be read; Lovallo et al. (2020) appears only
// as reported by Lindlbauer, Kor & Singh.
// Sunk costs are in No. 133, project budgets and forecasts in No. 74, strategy on one page in No. 33. Not repeated.
import { x } from "../common.js";

// "1.9" in English, "1,9" in Albanian and German.
const dec = (n) => x(n, n.replace(/\./g, ","), n.replace(/\./g, ","));

export default {
  number: 153,
  block: "strategy",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The budget", "Buxheti", "Das Budget,"), x("that repeats last year", "që përsërit vitin e kaluar", "das das Vorjahr wiederholt")],
  sub: x(
    "Business units that received almost exactly what they received the year before, the last week of the fiscal year in US federal contracts, the two moves of capital allocation that are hard, what a rollover changed at one agency, and a number to start from before the next budget round.",
    "Njësi biznesi që morën pothuajse saktësisht sa kishin marrë vitin e kaluar, java e fundit e vitit fiskal në kontratat federale të SHBA-së, dy lëvizjet e vështira në ndarjen e kapitalit, çfarë ndryshoi bartja e fondeve në një agjenci, dhe një numër nga ku të nisesh para raundit tjetër të buxhetit.",
    "Geschäftsbereiche, die fast genau so viel erhielten wie im Vorjahr, die letzte Woche des Haushaltsjahres in US-Bundesaufträgen, die zwei schwierigen Züge der Kapitalverteilung, was die Übertragung von Mitteln bei einer Behörde änderte, und eine Zahl als Ausgangspunkt vor der nächsten Budgetrunde."),
  seo: x(
    "The budget that repeats last year: capital that stays put, the year-end spending rush, what a rollover changed, and a starting number before the next round.",
    "Buxheti që përsërit vitin e kaluar: kapitali që nuk lëviz, nxitimi i fundvitit, çfarë ndryshoi bartja e fondeve, dhe një numër nisjeje para raundit.",
    "Das Budget, das das Vorjahr wiederholt: Kapital, das bleibt, der Ausgabenrausch zum Jahresende, was Übertragung änderte, und ein Startwert für die Runde."),
  feature: x(
    "Most budgets begin with last year's figure. Issue 153 shows how often business units in large US companies received almost exactly what they received the year before, what happens in the last week of the fiscal year when unspent money is lost, why pruning is harder than seeding, what changed at the one agency allowed to keep its savings, how researchers measure how much a budget moved, and ends with a number to start from.",
    "Shumica e buxheteve nisin nga shifra e vitit të kaluar. Numri 153 tregon sa shpesh njësitë e biznesit në kompani të mëdha amerikane morën pothuajse saktësisht sa kishin marrë një vit më parë, çfarë ndodh në javën e fundit të vitit fiskal kur paratë e pashpenzuara humbasin, pse krasitja është më e vështirë se mbjellja, çfarë ndryshoi në të vetmen agjenci që lejohej t'i mbante kursimet, si e matin studiuesit sa lëvizi një buxhet, dhe mbyllet me një numër nga ku të nisesh.",
    "Die meisten Budgets beginnen mit der Zahl des Vorjahres. Ausgabe 153 zeigt, wie oft Geschäftsbereiche großer US-Konzerne fast genau so viel erhielten wie im Jahr davor, was in der letzten Woche des Haushaltsjahres geschieht, wenn nicht ausgegebenes Geld verfällt, warum Beschneiden schwerer ist als Säen, was sich bei der einzigen Behörde änderte, die ihre Einsparungen behalten durfte, wie Forschende messen, wie viel sich ein Budget bewegt hat, und endet mit einer Zahl als Ausgangspunkt."),
  figure: { n: x("4.9×", "4,9×", "4,9×"), by: "Liebman & Mahoney, 2013", t: x(
    "the rest-of-year weekly average: what US federal agencies spent on contracts in the last week of the fiscal year, 2004 to 2009.",
    "mesatarja javore e pjesës tjetër të vitit: aq shpenzuan agjencitë federale të SHBA-së për kontrata në javën e fundit të vitit fiskal, 2004 deri 2009.",
    "der wöchentliche Durchschnitt des übrigen Jahres: so viel gaben US-Bundesbehörden in der letzten Woche des Haushaltsjahres für Aufträge aus, 2004 bis 2009.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Same money, same place", "Të njëjtat para, në të njëjtin vend", "Gleiches Geld, gleicher Ort") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The agency that could keep its savings", "Agjencia që mund t'i mbante kursimet", "Die Behörde, die ihre Einsparungen behalten durfte") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("A number to start from", "Një numër nga ku të nisesh", "Eine Zahl als Ausgangspunkt") },
  ],
  sources: ["budget-hall-2012", "budget-liebman-mahoney-2013", "budget-lindlbauer-2025"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A budget is where a strategy meets money. If each unit gets roughly what it got last year, the strategy has changed on paper only. Before the next budget round, a manager should know how strong the pull of last year's number is, and what it costs.",
        "Buxheti është vendi ku strategjia takon paratë. Nëse çdo njësi merr afërsisht sa mori vitin e kaluar, strategjia ka ndryshuar vetëm në letër. Para raundit tjetër të buxhetit, një menaxher duhet të dijë sa e fortë është tërheqja e shifrës së vitit të kaluar, dhe sa kushton ajo.",
        "Im Budget trifft die Strategie auf das Geld. Bekommt jeder Bereich ungefähr so viel wie im Vorjahr, hat sich die Strategie nur auf dem Papier geändert. Vor der nächsten Budgetrunde sollte eine Führungskraft wissen, wie stark der Sog der Vorjahreszahl ist und was er kostet."),
      body: x(
        "In 1,616 US companies, a third of the businesses received almost exactly the capital of the year before. In federal procurement, the last week of the year brought nearly five times the usual weekly spending, and the projects bought then were rated worse. One agency allowed to keep unspent money showed a much smaller rush. A card to start from a number other than last year's closes the issue.",
        "Në 1.616 kompani amerikane, një e treta e bizneseve morën pothuajse saktësisht kapitalin e vitit të mëparshëm. Në prokurimin federal, java e fundit e vitit solli gati pesëfishin e shpenzimit të zakonshëm javor, dhe projektet e blera atëherë u vlerësuan më keq. Një agjenci që lejohej t'i mbante paratë e pashpenzuara pati një nxitim shumë më të vogël. Një kartë për të nisur nga një numër tjetër, jo nga ai i vitit të kaluar, e mbyll numrin.",
        "In 1.616 US-Konzernen erhielt ein Drittel der Geschäftsbereiche fast genau das Kapital des Vorjahres. In der Beschaffung des Bundes brachte die letzte Woche des Jahres fast das Fünffache der üblichen Wochenausgaben, und die dann gekauften Projekte wurden schlechter bewertet. Eine Behörde, die nicht ausgegebenes Geld behalten durfte, zeigte einen viel kleineren Ansturm. Eine Karte, um von einer anderen Zahl als der des Vorjahres auszugehen, schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Same money,", "Të njëjtat para,", "Gleiches Geld,"), x("same place", "në të njëjtin vend", "gleicher Ort")],
      lead: x(
        "Stephen Hall, Dan Lovallo and Reinier Musters looked at 1,616 US-listed companies with businesses in at least two industries, from 1990 to 2005, and asked how much capital moved between their business units. For many, very little did.",
        "Stephen Hall, Dan Lovallo dhe Reinier Musters shqyrtuan 1.616 kompani të listuara në SHBA me biznese në të paktën dy industri, nga 1990 deri 2005, dhe pyetën sa kapital lëvizi mes njësive të tyre të biznesit. Te shumë prej tyre, lëvizi shumë pak.",
        "Stephen Hall, Dan Lovallo und Reinier Musters untersuchten 1.616 in den USA börsennotierte Unternehmen mit Geschäften in mindestens zwei Branchen, von 1990 bis 2005, und fragten, wie viel Kapital zwischen ihren Geschäftsbereichen wanderte. Bei vielen sehr wenig."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("0.99"), t: x("mean correlation between a unit's capital in one year and the year before, for a third of the businesses; 0.92 across the whole economy", "korrelacioni mesatar mes kapitalit të një njësie në një vit dhe në vitin e mëparshëm, për një të tretën e bizneseve; 0,92 në gjithë ekonominë", "mittlere Korrelation zwischen dem Kapital eines Bereichs in einem Jahr und im Vorjahr, für ein Drittel der Geschäfte; 0,92 in der gesamten Wirtschaft") },
          { n: x("+30%", "+30%", "+30 %"), t: x("higher annual shareholder returns in the third of companies that moved most capital, against the third that moved least", "kthime vjetore më të larta për aksionarët te e treta e kompanive që lëvizën më shumë kapital, kundrejt së tretës që lëvizi më pak", "höhere jährliche Aktionärsrendite im Drittel der Unternehmen, die am meisten Kapital verschoben, gegenüber dem Drittel mit am wenigsten") },
        ] },
        { type: "p", text: x(
          "Why the figure sticks: in an informal game the authors ran with executives, half were given last year's allocation for a fictitious company. Their new budgets stayed closer to it. Those who never saw it allocated by the expected market growth and returns.",
          "Pse shifra ngjitet: në një lojë joformale që autorët zhvilluan me drejtues, gjysmës iu dha ndarja e vitit të kaluar për një kompani të trilluar. Buxhetet e tyre të reja mbetën më afër saj. Ata që nuk e panë kurrë e ndanë sipas rritjes dhe kthimeve të pritura të tregut.",
          "Warum die Zahl haften bleibt: In einem informellen Spiel der Autoren mit Führungskräften erhielt die Hälfte die Vorjahresverteilung einer erfundenen Firma. Ihre neuen Budgets blieben näher daran. Wer sie nie sah, verteilte nach erwartetem Marktwachstum und erwarteten Renditen.") },
        { type: "callout", reading: true, text: x(
          "Last year's number is not a plan. It is only the easiest anchor in the room.",
          "Shifra e vitit të kaluar nuk është plan. Është vetëm spiranca më e lehtë në dhomë.",
          "Die Vorjahreszahl ist kein Plan. Sie ist nur der bequemste Anker im Raum.") },
      ],
      note: x(
        "Hall, Lovallo & Musters (2012), McKinsey Quarterly: consultancy research on Compustat data, not peer reviewed; the top third shifted 56% of capital over 15 years. Over spans of less than three years, the high reallocators earned lower returns. Sunk costs are in No. 133.",
        "Hall, Lovallo & Musters (2012), McKinsey Quarterly: kërkim i një firme konsulence mbi të dhënat e Compustat, pa recension shkencor; e treta e sipërme lëvizi 56% të kapitalit gjatë 15 vjetëve. Në periudha më të shkurtra se tre vjet, ata që lëviznin më shumë fituan kthime më të ulëta. Kostot e humbura janë te Nr. 133.",
        "Hall, Lovallo & Musters (2012), McKinsey Quarterly: Beratungsforschung auf Compustat-Daten, ohne Begutachtung; das obere Drittel verschob in 15 Jahren 56 % des Kapitals. Über Zeiträume unter drei Jahren erzielten die starken Umschichter niedrigere Renditen. Versunkene Kosten stehen in Nr. 133."),
      source: ["budget-hall-2012"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The last week", "Java e fundit", "Die letzte Woche"), x("of the year", "e vitit", "des Jahres")],
      lead: x(
        "Jeffrey Liebman and Neale Mahoney used the US federal procurement records for 2004 to 2009: 14.6 million contracts worth $2.6 trillion. When money not spent by the end of the fiscal year is lost, one would expect a rush. They found one in nearly every large agency.",
        "Jeffrey Liebman dhe Neale Mahoney përdorën regjistrat e prokurimit federal të SHBA-së për 2004 deri 2009: 14,6 milionë kontrata me vlerë 2,6 trilionë dollarë. Kur paratë që nuk shpenzohen deri në fund të vitit fiskal humbasin, pritet një nxitim. Ata e gjetën pothuajse në çdo agjenci të madhe.",
        "Jeffrey Liebman und Neale Mahoney nutzten die Beschaffungsdaten des US-Bundes von 2004 bis 2009: 14,6 Millionen Aufträge im Wert von 2,6 Billionen Dollar. Verfällt Geld, das bis zum Ende des Haushaltsjahres nicht ausgegeben ist, ist ein Ansturm zu erwarten. Sie fanden ihn in fast jeder großen Behörde."),
      blocks: [
        { type: "hbars", max: 15, source: ["budget-liebman-mahoney-2013"],
          label: x("Share of the year's spending that falls in its last week, US federal government, 2004–2009", "Pjesa e shpenzimit të vitit që bie në javën e tij të fundit, qeveria federale e SHBA-së, 2004–2009", "Anteil der Jahresausgaben in der letzten Woche, US-Bundesregierung, 2004–2009"),
          items: [
            { k: x("Spread evenly", "E shpërndarë njësoj", "Gleichmäßig verteilt"), v: 1.9, n: x("1.9%", "1,9%", "1,9 %") },
            { k: x("All contracts", "Të gjitha kontratat", "Alle Aufträge"), v: 8.7, n: x("8.7%", "8,7%", "8,7 %") },
            { k: x("IT projects", "Projektet e IT-së", "IT-Projekte"), v: 12.3, n: x("12.3%", "12,3%", "12,3 %"), alert: true },
          ] },
        { type: "p", text: x(
          "The rush was larger for building maintenance and repair, furnishings and office equipment, and IT, purchases whose timing is easy to move. And quality fell: IT spending that began in the last week was rated in the two worst categories in 48.7% of cases, against 8.6% during the rest of the year.",
          "Nxitimi ishte më i madh për mirëmbajtjen dhe riparimin e ndërtesave, mobilimin dhe pajisjet e zyrës, dhe IT-në, blerje që e kanë të lehtë ta zhvendosin kohën. Dhe cilësia ra: shpenzimi për IT që nisi në javën e fundit u vlerësua në dy kategoritë më të këqija në 48,7% të rasteve, kundrejt 8,6% gjatë pjesës tjetër të vitit.",
          "Der Ansturm war größer bei Instandhaltung und Reparatur von Gebäuden, Einrichtung und Büroausstattung sowie IT, Käufen, deren Zeitpunkt sich leicht verschieben lässt. Und die Qualität sank: IT-Ausgaben, die in der letzten Woche begannen, lagen in 48,7 % der Fälle in den zwei schlechtesten Kategorien, gegenüber 8,6 % im übrigen Jahr.") },
      ],
      note: x(
        "Liebman & Mahoney (2013), NBER Working Paper 19481. The IT data cover 686 projects worth $130 billion, rated by the agencies' chief information officers. A delay of ten weeks in the annual appropriation raised the last quarter's share by 2 points, from about 27%. Project budgets are in No. 74.",
        "Liebman & Mahoney (2013), NBER Working Paper 19481. Të dhënat e IT-së mbulojnë 686 projekte me vlerë 130 miliardë dollarë, të vlerësuara nga drejtuesit e informacionit të agjencive. Një vonesë prej dhjetë javësh në miratimin vjetor të fondeve e rriti pjesën e tremujorit të fundit me 2 pikë, nga rreth 27%. Buxhetet e projekteve janë te Nr. 74.",
        "Liebman & Mahoney (2013), NBER Working Paper 19481. Die IT-Daten umfassen 686 Projekte im Wert von 130 Milliarden Dollar, bewertet von den IT-Chefs der Behörden. Zehn Wochen Verzögerung bei der jährlichen Mittelbewilligung erhöhten den Anteil des letzten Quartals um 2 Punkte, von rund 27 %. Projektbudgets stehen in Nr. 74."),
      source: ["budget-liebman-mahoney-2013"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Four moves,", "Katër lëvizje,", "Vier Züge,"), x("two of them hard", "dy prej tyre të vështira", "zwei davon schwer")],
      lead: x(
        "Hall, Lovallo and Musters split capital allocation into four activities. High and low reallocators differed little in the first and the last. In the middle two, which make up half of all reallocation, the difference in activity was 170%.",
        "Hall, Lovallo dhe Musters e ndajnë ndarjen e kapitalit në katër veprimtari. Ata që lëviznin shumë dhe ata që lëviznin pak ndryshonin pak te e para dhe e fundit. Te dy të mesit, që përbëjnë gjysmën e gjithë rishpërndarjes, ndryshimi në veprimtari ishte 170%.",
        "Hall, Lovallo und Musters teilen die Kapitalverteilung in vier Tätigkeiten. Starke und schwache Umschichter unterschieden sich bei der ersten und der letzten kaum. Bei den mittleren zwei, die die Hälfte aller Umschichtung ausmachen, betrug der Unterschied 170 %."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Seeding", "Mbjellja", "Säen"), p: x("entering a new business, by acquisition or a start-up investment; giving money to something new is rarely resisted", "hyrja në një biznes të ri, me blerje ose me investim fillestar; t'i japësh para diçkaje të re rrallë has kundërshtim", "Einstieg in ein neues Geschäft, durch Kauf oder Neugründung; Geld für Neues stößt selten auf Widerstand") },
          { h: x("Nurturing", "Ushqyerja", "Pflegen"), p: x("building up an existing business with follow-on investments, so that what was seeded can grow", "forcimi i një biznesi ekzistues me investime pasuese, që ajo që u mboll të rritet", "ein bestehendes Geschäft mit Folgeinvestitionen ausbauen, damit das Gesäte wachsen kann") },
          { h: x("Pruning", "Krasitja", "Beschneiden"), p: x("taking resources away from an existing business, or selling part of it; here the politics begin", "heqja e burimeve nga një biznes ekzistues, ose shitja e një pjese të tij; këtu nis politika", "einem bestehenden Geschäft Mittel entziehen oder einen Teil verkaufen; hier beginnt die Politik") },
          { h: x("Harvesting", "Korrja", "Ernten"), p: x("selling whole businesses that no longer fit; it usually follows years of weak results that are hard to ignore", "shitja e bizneseve të tëra që nuk përshtaten më; zakonisht vjen pas vitesh rezultatesh të dobëta që vështirë injorohen", "ganze Geschäfte verkaufen, die nicht mehr passen; meist nach Jahren schwacher Ergebnisse, die schwer zu übersehen sind") },
        ] },
        { type: "p", text: x(
          "The authors name three forces behind the stuck budget: last year's figure as a ready anchor, losses that hurt at least twice as much as equal gains, and politics, in which anyone who wins less than last year is seen as weak.",
          "Autorët emërtojnë tri forca pas buxhetit të ngecur: shifrën e vitit të kaluar si spirancë të gatshme, humbjet që dhembin të paktën dy herë më shumë se fitimet e barabarta, dhe politikën, ku kushdo që fiton më pak se vitin e kaluar shihet si i dobët.",
          "Die Autoren nennen drei Kräfte hinter dem festgefahrenen Budget: die Vorjahreszahl als bequemen Anker, Verluste, die mindestens doppelt so weh tun wie gleich große Gewinne, und Politik, in der als schwach gilt, wer weniger gewinnt als im Vorjahr.") },
      ],
      note: x(
        "Hall, Lovallo & Musters (2012); the short wording is the editors'. The 170% compares the nurturing and pruning activity of the top and bottom thirds; the article does not give the measure behind it. Stopping a project is in No. 133.",
        "Hall, Lovallo & Musters (2012); formulimi i shkurtër është i redaksisë. 170% krahason veprimtarinë e ushqyerjes dhe krasitjes së të tretës së sipërme dhe të poshtme; artikulli nuk e jep matjen pas saj. Ndalimi i një projekti është te Nr. 133.",
        "Hall, Lovallo & Musters (2012); die Kurzfassung stammt von der Redaktion. Die 170 % vergleichen Pflegen und Beschneiden im oberen und unteren Drittel; der Artikel nennt das Maß dahinter nicht. Ein Projekt zu stoppen steht in Nr. 133."),
      source: ["budget-hall-2012"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The agency that could", "Agjencia që mund", "Die Behörde, die ihre"), x("keep its savings", "t'i mbante kursimet", "Einsparungen behalten durfte")],
      lead: x(
        "Since 1992, the US Department of Justice has been allowed to carry up to 4% of its annual revenue into a fund for IT that can be used for up to five years. Liebman and Mahoney compared its year-end IT spending with its other spending and with other agencies.",
        "Që nga 1992, Departamenti i Drejtësisë i SHBA-së lejohet të bartë deri në 4% të të ardhurave vjetore në një fond për IT-në që mund të përdoret deri në pesë vjet. Liebman dhe Mahoney e krahasuan shpenzimin e tij për IT në fund të vitit me shpenzimet e tjera të tij dhe me agjencitë e tjera.",
        "Seit 1992 darf das US-Justizministerium bis zu 4 % seiner jährlichen Einnahmen in einen IT-Fonds übertragen, der bis zu fünf Jahre genutzt werden kann. Liebman und Mahoney verglichen seine IT-Ausgaben zum Jahresende mit seinen übrigen Ausgaben und mit anderen Behörden."),
      blocks: [
        { type: "dumbbell", from: x("Other spending", "Shpenzime të tjera", "Übrige Ausgaben"), to: x("IT spending", "Shpenzime për IT", "IT-Ausgaben"), min: 0, max: 15, rowH: 26, source: ["budget-liebman-mahoney-2013"],
          label: x("Share of spending in the last week of the fiscal year, by kind of spending (2004–2009)", "Pjesa e shpenzimit në javën e fundit të vitit fiskal, sipas llojit të shpenzimit (2004–2009)", "Anteil der Ausgaben in der letzten Woche des Haushaltsjahres, nach Art der Ausgabe (2004–2009)"),
          rows: [
            { k: x("Other agencies", "Agjencitë e tjera", "Andere Behörden"), a: 8.5, an: x("8.5%", "8,5%", "8,5 %"), b: 12.1, bn: x("12.1%", "12,1%", "12,1 %"), alert: true },
            { k: x("Justice, with rollover", "Drejtësia, me bartje", "Justiz, mit Übertragung"), a: 9.3, an: x("9.3%", "9,3%", "9,3 %"), b: 3.4, bn: x("3.4%", "3,4%", "3,4 %") },
          ] },
        { type: "p", text: x(
          "The difference-in-differences estimate is a fall of 9.5 points. The authors' model puts the gain from full rollover at 13%: the agency could get 87 cents on the dollar and buy the same value. A two-month grace period would bring 66% of that gain, a two-year budget 70%.",
          "Vlerësimi i diferencës së diferencave është një rënie prej 9,5 pikësh. Modeli i autorëve e vlerëson fitimin nga bartja e plotë në 13%: agjencia mund të merrte 87 cent për çdo dollar dhe të blinte të njëjtën vlerë. Një afat shtesë prej dy muajsh do të sillte 66% të këtij fitimi, një buxhet dyvjeçar 70%.",
          "Die Differenz-von-Differenzen-Schätzung ergibt einen Rückgang um 9,5 Punkte. Das Modell der Autoren beziffert den Gewinn voller Übertragung auf 13 %: Die Behörde könnte 87 Cent je Dollar erhalten und denselben Wert kaufen. Eine Nachfrist von zwei Monaten brächte 66 % dieses Gewinns, ein Zweijahresbudget 70 %.") },
        { type: "callout", reading: true, text: x(
          "A rule that takes away what is left teaches people to leave nothing.",
          "Një rregull që merr atë që mbetet i mëson njerëzit të mos lënë asgjë.",
          "Eine Regel, die wegnimmt, was übrig bleibt, lehrt, nichts übrig zu lassen.") },
      ],
      note: x(
        "Liebman & Mahoney (2013), section on rollover. One agency is a small base, the authors note; of its 15 IT projects, one began in the last week. Unspent money can also be read as a sign of less need and cut the next budget, they add.",
        "Liebman & Mahoney (2013), pjesa për bartjen. Një agjenci është bazë e vogël, shënojnë autorët; nga 15 projektet e saj të IT-së, një nisi në javën e fundit. Paratë e pashpenzuara mund të lexohen edhe si shenjë e nevojës më të vogël dhe ta presin buxhetin tjetër, shtojnë ata.",
        "Liebman & Mahoney (2013), Abschnitt zur Übertragung. Eine Behörde ist eine kleine Basis, merken die Autoren an; von ihren 15 IT-Projekten begann eines in der letzten Woche. Nicht ausgegebenes Geld kann zudem als Zeichen geringeren Bedarfs gelesen werden und das nächste Budget kürzen, fügen sie hinzu."),
      source: ["budget-liebman-mahoney-2013"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("How much", "Sa lëvizi", "Wie viel sich"), x("actually moved", "në të vërtetë", "wirklich bewegt hat")],
      lead: x(
        "Niklas Lindlbauer, Yasemin Kor and Kulwant Singh followed 340 multi-business firms from the S&P 1500 from 2001 to 2017, 2,715 firm-years. Their measure of how much a budget moved can be copied for any set of units:",
        "Niklas Lindlbauer, Yasemin Kor dhe Kulwant Singh ndoqën 340 firma me shumë biznese nga S&P 1500, nga 2001 deri 2017, 2.715 vite-firmë. Matja e tyre se sa lëvizi një buxhet mund të kopjohet për çdo grup njësish:",
        "Niklas Lindlbauer, Yasemin Kor und Kulwant Singh begleiteten 340 Mehrbereichsunternehmen aus dem S&P 1500 von 2001 bis 2017, 2.715 Firmenjahre. Ihr Maß dafür, wie viel sich ein Budget bewegt hat, lässt sich für jede Gruppe von Einheiten übernehmen:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Per unit", "Për njësi", "Je Einheit"), p: x("investment divided by assets, minus the same ratio for the unit's industry", "investimi i pjesëtuar me asetet, minus i njëjti raport për industrinë e njësisë", "Investitionen geteilt durch Vermögen, abzüglich derselben Quote der Branche") },
          { h: x("Per year", "Për vit", "Je Jahr"), p: x("the absolute change in that figure against last year, up or down alike", "ndryshimi absolut i asaj shifre kundrejt vitit të kaluar, lart ose poshtë njësoj", "die absolute Änderung dieser Zahl zum Vorjahr, nach oben wie nach unten") },
          { h: x("Per firm", "Për firmë", "Je Firma"), p: x("the sum of those changes, each weighted by the unit's share of assets", "shuma e këtyre ndryshimeve, secili i peshuar me pjesën e njësisë në asete", "die Summe dieser Änderungen, jeweils gewichtet mit dem Vermögensanteil der Einheit") },
        ] },
        { type: "figures", compact: true, items: [
          { n: x("−14.7%", "−14,7%", "−14,7 %"), t: x("less adjustment with one standard deviation more diversification into unrelated businesses: about $29.0 million less moved in the average firm", "më pak rregullim me një devijim standard më shumë diversifikim në biznese të palidhura: rreth 29,0 milionë dollarë më pak të lëvizura në firmën mesatare", "weniger Anpassung bei einer Standardabweichung mehr Diversifikation in unverbundene Geschäfte: rund 29,0 Millionen Dollar weniger umgeschichtet in der Durchschnittsfirma") },
          { n: x("98–99%", "98–99%", "98–99 %"), t: x("of firms would benefit from larger adjustments, an earlier study estimated (as reported by the authors)", "e firmave do të përfitonin nga rregullime më të mëdha, vlerësoi një studim i mëparshëm (siç e raportojnë autorët)", "der Firmen würden von größeren Anpassungen profitieren, schätzte eine frühere Studie (wie die Autoren berichten)") },
        ] },
        { type: "p", text: x(
          "Firms that had recently entered a new market lost 32.7% less of their adjustment, those with spare cash 22.8% less. Strong competition did not help in a way the data could confirm.",
          "Firmat që kishin hyrë së fundi në një treg të ri humbën 32,7% më pak nga rregullimi, ato me para rezervë 22,8% më pak. Konkurrenca e fortë nuk ndihmoi në një mënyrë që të dhënat ta konfirmonin.",
          "Firmen, die kürzlich in einen neuen Markt eingetreten waren, verloren 32,7 % weniger ihrer Anpassung, solche mit Geldreserven 22,8 % weniger. Starker Wettbewerb half nicht in einer Weise, die die Daten bestätigen konnten.") },
      ],
      note: x(
        "Lindlbauer, Kor & Singh (2025), Strategic Management Journal; units are four-digit industries in the segment data. The fall in adjustment was 19.7% smaller in fast-changing markets and 63.5% smaller with spare staff. Stability can be right for a time, the authors add.",
        "Lindlbauer, Kor & Singh (2025), Strategic Management Journal; njësitë janë industri me katër shifra në të dhënat e segmenteve. Rënia e rregullimit ishte 19,7% më e vogël në tregje që ndryshojnë shpejt dhe 63,5% më e vogël me personel rezervë. Stabiliteti mund të jetë i drejtë për një kohë, shtojnë autorët.",
        "Lindlbauer, Kor & Singh (2025), Strategic Management Journal; Einheiten sind vierstellige Branchen in den Segmentdaten. Der Rückgang der Anpassung war in schnell wechselnden Märkten um 19,7 % kleiner, mit personeller Reserve um 63,5 %. Stabilität kann eine Zeit lang richtig sein, fügen die Autoren hinzu."),
      source: ["budget-lindlbauer-2025"],
    },
    {
      id: "tool", tool: "/tools/hoshin-kanri/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before the budget round:", "Para raundit të buxhetit:", "Vor der Budgetrunde:"), x("a number to start from", "një numër nga ku të nisesh", "eine Zahl als Ausgangspunkt")],
      lead: x(
        "The Hoshin Kanri matrix links breakthrough objectives of three to five years to this year's objectives, the improvement priorities that reach them, the metrics with baseline and target, and the people who carry each priority. It holds no money, but what is not on it is not this year's work. Fill it in before anyone sees last year's budget.",
        "Matrica Hoshin Kanri lidh objektivat e mëdha për tre deri pesë vjet me objektivat e këtij viti, prioritetet e përmirësimit që i arrijnë, metrikat me pikën e nisjes dhe synimin, dhe njerëzit që mbajnë çdo prioritet. Nuk mban para, por ajo që nuk është në të nuk është punë e këtij viti. Plotësoje para se dikush të shohë buxhetin e vitit të kaluar.",
        "Die Hoshin-Kanri-Matrix verbindet Durchbruchsziele für drei bis fünf Jahre mit den Jahreszielen, den Verbesserungsprioritäten, die sie erreichen, den Kennzahlen mit Ausgangswert und Ziel sowie den Menschen, die jede Priorität tragen. Sie enthält kein Geld, aber was nicht darauf steht, ist nicht die Arbeit dieses Jahres. Füllen Sie sie aus, bevor jemand das Vorjahresbudget sieht."),
      blocks: [
        { type: "form", items: [
          { h: x("Anchor first", "Spiranca e para", "Zuerst der Anker"), hint: x("set each unit's figure from market growth, share and benchmarks before last year's figure is on the table", "vendos shifrën e çdo njësie nga rritja e tregut, pjesa e tregut dhe krahasimet para se shifra e vitit të kaluar të jetë në tryezë", "die Zahl jedes Bereichs aus Marktwachstum, Marktanteil und Vergleichen festlegen, bevor die Vorjahreszahl auf dem Tisch liegt") },
          { h: x("Would we buy it today?", "A do ta blinim sot?", "Würden wir es heute kaufen?"), hint: x("ask it of each unit once a year, as if the firm did not already own it", "pyete për çdo njësi një herë në vit, sikur firma të mos e kishte tashmë", "einmal im Jahr für jeden Bereich fragen, als besäße die Firma ihn nicht schon") },
          { h: x("Name the pruning", "Emërto krasitjen", "Das Beschneiden benennen"), hint: x("for each priority added, write which work gets less; nurturing and pruning are the hard half", "për çdo prioritet të shtuar, shkruaj cila punë merr më pak; ushqyerja dhe krasitja janë gjysma e vështirë", "für jede neue Priorität notieren, welche Arbeit weniger bekommt; Pflegen und Beschneiden sind die schwere Hälfte") },
          { h: x("A share outside the round", "Një pjesë jashtë raundit", "Ein Anteil außerhalb der Runde"), hint: x("keep a small share to move during the year; one firm in the article set aside 5%", "mbaj një pjesë të vogël për ta lëvizur gjatë vitit; një firmë në artikull la mënjanë 5%", "einen kleinen Anteil zur Verschiebung im Jahr zurückhalten; eine Firma im Artikel legte 5 % beiseite") },
          { h: x("No prize for emptying", "Pa çmim për zbrazjen", "Keine Prämie fürs Leeren"), hint: x("let unspent money carry over or come back without cutting next year, so the last week stays quiet", "lëri paratë e pashpenzuara të barten ose të kthehen pa e prerë vitin tjetër, që java e fundit të mbetet e qetë", "nicht ausgegebenes Geld übertragen oder zurückgeben lassen, ohne das nächste Jahr zu kürzen, damit die letzte Woche ruhig bleibt") },
          { h: x("Judge over three years", "Gjyko për tre vjet", "Über drei Jahre urteilen"), hint: x("in the short run, moving money can look worse than standing still", "në afat të shkurtër, lëvizja e parave mund të duket më keq se qëndrimi në vend", "kurzfristig kann Umschichten schlechter aussehen als Stillstand") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Hall, Lovallo & Musters (2012) and Liebman & Mahoney (2013); it has not been tested. Using the matrix for budget talks is the editors' suggestion. Strategy on one page is in No. 33.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Hall, Lovallo & Musters (2012) dhe Liebman & Mahoney (2013); nuk është provuar. Përdorimi i matricës për bisedat e buxhetit është sugjerim i redaksisë. Strategjia në një faqe është te Nr. 33.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Hall, Lovallo & Musters (2012) und Liebman & Mahoney (2013); sie ist nicht geprüft. Die Matrix für Budgetgespräche zu nutzen, ist ein Vorschlag der Redaktion. Strategie auf einer Seite steht in Nr. 33."),
      source: ["budget-hall-2012", "budget-liebman-mahoney-2013"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
