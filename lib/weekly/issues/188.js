// Management Review, No. 188: One score from many: what happens to a ranking of 3,339 hospitals when the weights, the groups
// or the scale change, six decisions hidden in every composite score, what random weights reveal, and how to test your own.
// Block: KPIs. Facts and their sources: docs/revista/management-review-nr-188.md. Read in full: Barclay et al. (2022), JAMA
// Health Forum; Pollock et al. (2025), JAMA Network Open; Barclay et al. (2019), BMJ Quality & Safety; Austin et al. (2019),
// BMC Medical Research Methodology; of the OECD/JRC Handbook (2008) chapter 1 and of the UNDP technical notes (2025) note 1,
// both named that way on the cards. Not used: Jacobs, Goddard and Smith (2005), whose page did not open as a report. The
// Balanced Scorecard is in No. 17, dashboards in No. 37, Goodhart in No. 43, small numbers in No. 128, two auditors in No. 152.
import { x } from "../common.js";

const dec = (value, digits = 1) => { const en = value.toFixed(digits); const c = en.replace(".", ","); return x(en, c, c); };
const pcd = (value, digits = 1) => { const en = value.toFixed(digits); const c = en.replace(".", ","); return x(`${en}%`, `${c}%`, `${c} %`); };

export default {
  number: 188,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("One score from many:", "Një notë nga shumë:", "Eine Note aus vielen:"), x("how the weights decide", "si vendosin peshat", "wie Gewichte entscheiden")],
  sub: x(
    "What happens to a hospital ranking when the weights, the groups or the scale change, six decisions hidden inside every overall score, and four tests to run before you rank your own sites.",
    "Çfarë ndodh me një renditje spitalesh kur ndryshojnë peshat, grupet ose shkalla, gjashtë vendime të fshehura brenda çdo note të përgjithshme, dhe katër prova para se të renditësh vendet e tua.",
    "Was mit einer Rangliste von Krankenhäusern geschieht, wenn sich Gewichte, Gruppen oder Skala ändern, sechs Entscheidungen in jeder Gesamtnote und vier Tests, bevor Sie eigene Standorte reihen."),
  seo: x(
    "Composite scores: how weights and scales changed the stars of US hospitals, six hidden decisions, four tests for your own score, and a score card.",
    "Nota e përbërë: si i ndryshuan peshat dhe shkalla yjet e spitaleve amerikane, gjashtë vendime të fshehura, katër prova dhe një kartë.",
    "Gesamtnoten: wie Gewichte und Skalen die Sterne von US-Kliniken änderten, sechs versteckte Entscheidungen, vier Tests und eine Karte."),
  feature: x(
    "Site of the month, supplier grade, audit total, hotel score: sooner or later somebody adds up many numbers and gets one. One number is easy to read, and it hides the decisions that made it. Researchers took the official star ratings of 3,339 American hospitals and changed one reasonable choice at a time. The care stayed the same; the stars did not. Issue 188 shows which choices moved most, what a hundred thousand random weightings reveal, and how to test a score before anyone is praised or blamed for it.",
    "Vendi i muajit, nota e furnitorit, totali i auditimit, nota e hotelit: herët a vonë dikush mbledh shumë shifra dhe nxjerr një. Një shifër lexohet lehtë, dhe fsheh vendimet që e bënë. Studiuesit morën yjet zyrtarë të 3.339 spitaleve amerikane dhe ndryshuan nga një zgjedhje të arsyeshme në një kohë. Kujdesi mbeti i njëjti; yjet jo. Numri 188 tregon cilat zgjedhje lëvizën më shumë, çfarë nxjerrin në pah njëqind mijë peshime të rastësishme, dhe si provohet një notë para se dikush të lavdërohet ose të fajësohet për të.",
    "Standort des Monats, Lieferantennote, Auditsumme, Hotelwertung: Früher oder später addiert jemand viele Zahlen zu einer. Eine Zahl liest sich leicht, und sie verbirgt die Entscheidungen dahinter. Forschende nahmen die amtlichen Sterne von 3.339 US-Krankenhäusern und änderten jeweils eine vertretbare Wahl. Die Versorgung blieb gleich, die Sterne nicht. Ausgabe 188 zeigt, welche Wahl am meisten bewegte, was hunderttausend zufällige Gewichtungen verraten und wie man eine Note prüft, bevor jemand dafür gelobt oder getadelt wird."),
  figure: { n: pcd(24.5), by: "Barclay et al. (2022)", t: x(
    "Share of 3,339 US hospitals that would get a different star rating if the five areas of quality counted equally.",
    "Pjesa e 3.339 spitaleve amerikane që do të merrnin tjetër numër yjesh, po të peshonin njëlloj pesë fushat e cilësisë.",
    "Anteil von 3.339 US-Krankenhäusern, die eine andere Sternezahl bekämen, wenn die fünf Qualitätsbereiche gleich viel zählten.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Same hospital, another star", "I njëjti spital, tjetër yll", "Dasselbe Haus, ein anderer Stern") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Everyone is excellent once", "Një herë të shkëlqyer", "Einmal sind viele exzellent") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The card behind the score", "Karta pas notës", "Die Karte hinter der Note") },
  ],
  sources: ["score-barclay-2022", "score-pollock-2025", "score-barclay-2019", "score-austin-2019", "score-oecd-2008", "score-undp-2025"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A single score settles arguments. That is its charm and its danger: the argument has not gone away, it has moved into the formula. Who chose the weights, and when? What did the scale do to the numbers before they were added? Those questions are asked rarely, and mostly by the site that came last.",
        "Një notë e vetme i mbyll debatet. Kjo është hijeshia dhe rreziku i saj: debati nuk është zhdukur, është zhvendosur te formula. Kush i zgjodhi peshat, dhe kur? Çfarë u bëri shkalla shifrave para se të mblidheshin? Këto pyetje bëhen rrallë, dhe zakonisht nga vendi që doli i fundit.",
        "Eine einzige Note beendet Diskussionen. Das ist ihr Reiz und ihre Gefahr: Die Diskussion ist nicht weg, sie steckt jetzt in der Formel. Wer hat die Gewichte gewählt, und wann? Was hat die Skala mit den Zahlen gemacht, bevor sie addiert wurden? Das wird selten gefragt, und meist vom Standort auf dem letzten Platz."),
      body: x(
        "Weights are judgements, also when they are all equal. But the scale can move a ranking more than the weights do. Differences between neighbours are often made by the method; the gap between top and bottom is more likely to be real. So write the weights down before you see the results, test them, and keep the single numbers next to the score.",
        "Peshat janë gjykime, edhe kur janë të gjitha të barabarta. Por shkalla mund ta lëvizë renditjen më shumë se peshat. Dallimet mes fqinjëve shpesh i bën metoda; hapësira mes majës dhe fundit ka më shumë gjasa të jetë e vërtetë. Prandaj shkruaji peshat para se të shohësh rezultatet, provoji, dhe mbaji shifrat e veçanta pranë notës.",
        "Gewichte sind Urteile, auch wenn alle gleich sind. Die Skala kann eine Rangliste aber stärker verschieben als die Gewichte. Unterschiede zwischen Nachbarn macht oft die Methode; der Abstand zwischen oben und unten ist eher echt. Also: Gewichte aufschreiben, bevor die Ergebnisse da sind, sie testen und die Einzelwerte neben der Note zeigen."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Same hospital,", "I njëjti spital,", "Dasselbe Haus,"), x("another star", "tjetër yll", "ein anderer Stern")],
      lead: x(
        "The American health authority gives hospitals one to five stars, made from 49 measures in five areas. Four areas, among them deaths and patient experience, weigh 22% each; timely and effective care weighs 12%. Researchers in Cambridge and London asked a simple question: what if all five counted the same? There is, they write, no uniformly accepted standard to justify the weights.",
        "Autoriteti amerikan i shëndetësisë u jep spitaleve një deri në pesë yje, nga 49 matje në pesë fusha. Katër fusha, mes tyre vdekjet dhe përvoja e pacientëve, peshojnë nga 22%; kujdesi në kohë dhe i efektshëm peshon 12%. Studiues në Cambridge dhe Londër bënë një pyetje të thjeshtë: po sikur të pestat të peshonin njëlloj? Nuk ka, shkruajnë ata, një standard të pranuar që i përligj peshat.",
        "Die US-Gesundheitsbehörde vergibt an Krankenhäuser einen bis fünf Sterne, gebildet aus 49 Messwerten in fünf Bereichen. Vier davon, darunter Sterblichkeit und Patientenerfahrung, zählen je 22 %, rechtzeitige und wirksame Behandlung 12 %. Forschende in Cambridge und London fragten schlicht: Was, wenn alle fünf gleich zählten? Einen anerkannten Standard, der die Gewichte rechtfertigt, gebe es nicht."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec(2.6), t: x("places out of a hundred: how far a hospital moved on average", "vende nga njëqind: aq lëvizi mesatarisht një spital", "von hundert Rängen: So weit rückte ein Haus im Schnitt") },
          { n: pcd(24.5), t: x("of the hospitals got another number of stars all the same", "e spitaleve morën megjithatë një numër tjetër yjesh", "der Häuser bekamen trotzdem eine andere Sternezahl") },
        ] },
        { type: "p", text: x(
          "A small step in the ranking, a visible step on the door. That is what thresholds do: near a border, a hair's breadth is a whole star. The top held firm. Of the five-star hospitals only 1.9% lost a star; among those with two stars, 35.8% changed.",
          "Një hap i vogël në renditje, një hap i dukshëm te dera. Këtë bëjnë pragjet: pranë kufirit, një fije floku është një yll i tërë. Maja qëndroi. Nga spitalet me pesë yje vetëm 1,9% humbën një yll; te ato me dy yje ndryshuan 35,8%.",
          "Ein kleiner Schritt in der Liste, ein sichtbarer an der Tür. So wirken Schwellen: Nahe der Grenze ist eine Haaresbreite ein ganzer Stern. Die Spitze blieb stabil. Von den Häusern mit fünf Sternen verloren nur 1,9 % einen; bei denen mit zwei änderten sich 35,8 %.") },
        { type: "callout", reading: true, text: x(
          "Before you ask a site why it fell, ask whether anything fell except the line.",
          "Para se ta pyesësh një vend pse ra, pyet nëse ra diçka përveç vijës.",
          "Bevor Sie einen Standort fragen, warum er gefallen ist, fragen Sie, ob sich mehr bewegt hat als die Grenze.") },
      ],
      note: x(
        "Barclay, Dixon-Woods and Lyratzopoulos (2022): 3,339 hospitals, the method of 2021. They compared formulas, not care. “A hair's breadth” is the editors' phrase. What an online star is worth is in No. 108, how two auditors differ in No. 152.",
        "Barclay, Dixon-Woods dhe Lyratzopoulos (2022): 3.339 spitale, metoda e vitit 2021. Ata krahasuan formula, jo kujdesin. „Një fije floku“ është shprehje e redaksisë. Sa vlen një yll në internet është te Nr. 108, si ndryshojnë dy auditorë te Nr. 152.",
        "Barclay, Dixon-Woods und Lyratzopoulos (2022): 3.339 Krankenhäuser, Methode von 2021. Verglichen wurden Formeln, nicht die Versorgung. „Haaresbreite“ ist ein Ausdruck der Redaktion. Was ein Stern im Netz wert ist, steht in Nr. 108, wie zwei Auditoren abweichen, in Nr. 152."),
      source: ["score-barclay-2022"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The scale moves", "Shkalla lëviz", "Die Skala bewegt"), x("more than the weight", "më shumë se pesha", "mehr als das Gewicht")],
      lead: x(
        "The weights get the debate, but they moved the least. The same study changed two other choices: how the measures are sorted into areas, and how minutes, rates and points are turned into one scale before they are added. That last step, which nobody outside the back office sees, gave more than half of the hospitals a new number of stars.",
        "Debati bëhet për peshat, por ato lëvizën më pak. I njëjti studim ndryshoi edhe dy zgjedhje të tjera: si ndahen matjet në fusha, dhe si kthehen minutat, normat dhe pikët në një shkallë të vetme para se të mblidhen. Ky hap i fundit, që askush nuk e sheh jashtë zyrës, u dha më shumë se gjysmës së spitaleve një numër të ri yjesh.",
        "Diskutiert wird über die Gewichte, doch sie bewegten am wenigsten. Dieselbe Studie änderte zwei weitere Entscheidungen: wie die Messwerte zu Bereichen sortiert und wie Minuten, Raten und Punkte vor dem Addieren auf eine Skala gebracht werden. Dieser Schritt, den außerhalb des Büros niemand sieht, gab mehr als der Hälfte der Häuser eine neue Sternezahl."),
      blocks: [
        { type: "hbars", max: 100, source: ["score-barclay-2022"],
          label: x("Hospitals with another star rating after one change, % of some 3,300 (United States, method of 2021)", "Spitale me tjetër numër yjesh pas një ndryshimi, % e rreth 3.300 (SHBA, metoda e 2021)", "Krankenhäuser mit anderer Sternezahl nach einer Änderung, % von rund 3.300 (USA, Methode 2021)"),
          items: [
            { k: x("Another scale", "Tjetër shkallë", "Andere Skala"), v: 55.4, n: pcd(55.4), alert: true },
            { k: x("Other groups of measures", "Tjetër grupim i matjeve", "Andere Gruppen von Messwerten"), v: 31.9, n: pcd(31.9) },
            { k: x("Equal weights", "Pesha të barabarta", "Gleiche Gewichte"), v: 24.5, n: pcd(24.5) },
          ] },
        { type: "p", text: x(
          "One example shows why. Patients spent 151 minutes in the emergency department on average. Measured against the others, a hospital with 151 minutes is simply average and scores 0. Measured against what is sensible and what is far too long, the same 151 minutes earn 99 out of 100. Same clock, another verdict.",
          "Një shembull tregon pse. Pacientët kalonin mesatarisht 151 minuta në urgjencë. I matur kundrejt të tjerëve, një spital me 151 minuta është thjesht mesatar dhe merr 0. I matur kundrejt asaj që është e arsyeshme dhe asaj që është tepër gjatë, të njëjtat 151 minuta marrin 99 nga 100. E njëjta orë, tjetër gjykim.",
          "Ein Beispiel zeigt, warum. Im Schnitt verbrachten Patienten 151 Minuten in der Notaufnahme. Gemessen an den anderen ist ein Haus mit 151 Minuten einfach Durchschnitt und erhält 0. Gemessen daran, was sinnvoll und was viel zu lang ist, bringen dieselben 151 Minuten 99 von 100 Punkten. Dieselbe Uhr, ein anderes Urteil.") },
        { type: "callout", reading: true, text: x(
          "Argue about the weights last. First ask what turned the minutes into points.",
          "Për peshat diskuto në fund. Pyet së pari çfarë i ktheu minutat në pikë.",
          "Streiten Sie über die Gewichte zuletzt. Fragen Sie zuerst, was aus Minuten Punkte gemacht hat.") },
      ],
      note: x(
        "Barclay et al. (2022): each bar changes one choice and keeps the rest; intervals 53.7–57.1, 30.3–33.5 and 23.0–26.0%. When they varied the choices together in 10,000 simulations, 51.8% changed on average, mostly by one star. Rates and averages are in No. 162.",
        "Barclay et al. (2022): çdo shirit ndryshon një zgjedhje dhe i mban të tjerat; intervalet 53,7–57,1, 30,3–33,5 dhe 23,0–26,0%. Kur zgjedhjet u ndryshuan bashkë në 10.000 simulime, ndryshuan mesatarisht 51,8%, zakonisht me një yll. Mesataret janë te Nr. 162.",
        "Barclay et al. (2022): Jeder Balken ändert eine Entscheidung, der Rest bleibt; Intervalle 53,7–57,1, 30,3–33,5 und 23,0–26,0 %. Änderten sich in 10.000 Simulationen mehrere zugleich, wechselten im Schnitt 51,8 %, meist um einen Stern. Durchschnitte stehen in Nr. 162."),
      source: ["score-barclay-2022"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Six decisions", "Gjashtë vendime", "Sechs Entscheidungen"), x("inside one number", "brenda një shifre", "in einer Zahl")],
      lead: x(
        "The handbook of the OECD and the European Commission lists ten steps for building an overall score. For a site ranking or a supplier grade, six of the choices matter most. “Weights are essentially value judgements”, it says, and equal weights are no way out: they “could also disguise the absence of a statistical or an empirical basis”.",
        "Manuali i OECD-së dhe i Komisionit Evropian rendit dhjetë hapa për ndërtimin e një note të përgjithshme. Për një renditje vendesh ose një notë furnitori, më shumë peshojnë gjashtë zgjedhje. Peshat janë në thelb gjykime vlere, thotë ai, dhe peshat e barabarta nuk janë shpëtim: mund të fshehin edhe mungesën e një baze statistikore ose empirike.",
        "Das Handbuch von OECD und Europäischer Kommission nennt zehn Schritte zum Bau einer Gesamtnote. Für eine Standortliste oder eine Lieferantennote zählen vor allem sechs Entscheidungen. Gewichte seien im Kern Werturteile, heißt es dort, und gleiche Gewichte kein Ausweg: Sie könnten auch verdecken, dass eine statistische oder empirische Grundlage fehlt."),
      blocks: [
        { type: "cards", cols: 3, items: [
          { h: x("Choose", "Zgjidh", "Auswahl"), p: x("which measures count, and which are only easy to get", "cilat matje hyjnë, dhe cilat janë thjesht të lehta për t'u marrë", "welche Werte zählen und welche nur leicht zu haben sind") },
          { h: x("Gaps", "Boshllëqe", "Lücken"), p: x("what happens when a site has no figure", "çfarë ndodh kur një vend nuk ka shifër", "was geschieht, wenn ein Standort keinen Wert hat") },
          { h: x("Scale", "Shkallë", "Skala"), p: x("against the others, a target or fixed bands", "kundrejt të tjerëve, një synimi ose brezave të caktuar", "an anderen, an einem Ziel oder an festen Stufen") },
          { h: x("Weigh", "Pesho", "Gewicht"), p: x("how much each counts, and who decided", "sa peshon secila, dhe kush e vendosi", "wie viel jeder Wert zählt und wer das entschied") },
          { h: x("Combine", "Bashko", "Verbinden"), p: x("whether a strong figure may cover a weak one", "nëse një shifër e fortë mund të mbulojë një të dobët", "ob ein starker Wert einen schwachen ausgleichen darf") },
          { h: x("Cut", "Ndaj", "Schnitt"), p: x("where green ends and a star begins", "ku mbaron e gjelbra dhe ku fillon një yll", "wo Grün endet und ein Stern beginnt") },
        ] },
        { type: "p", text: x(
          "The fifth is easily forgotten. The Human Development Index multiplies its three parts, so a weak one pulls harder. Benin's 0.628, 0.396 and 0.550 make 0.515; a plain average would give 0.525.",
          "I pesti harrohet lehtë. Indeksi i Zhvillimit Njerëzor i shumëzon tri pjesët e tij, ndaj pjesa e dobët tërheq më fort. Benini, me 0,628, 0,396 dhe 0,550, merr 0,515; mesatarja e thjeshtë do të jepte 0,525.",
          "Der fünfte wird leicht vergessen. Der Index der menschlichen Entwicklung multipliziert seine drei Teile, ein schwacher zieht also stärker. Aus Benins 0,628, 0,396 und 0,550 werden 0,515; der einfache Durchschnitt ergäbe 0,525.") },
        { type: "callout", reading: true, text: x(
          "If nobody can name the person who set the weights, the spreadsheet did.",
          "Nëse askush nuk thotë dot kush i caktoi peshat, i ka caktuar tabela.",
          "Wenn niemand sagen kann, wer die Gewichte festgelegt hat, war es die Tabelle.") },
      ],
      note: x(
        "OECD and JRC (2008), chapter 1; the choice of six is the editors'. UNDP (2025), technical note 1, values for 2023; the index takes the cube root of the product, and the average of 0.525 is the editors' arithmetic. The Balanced Scorecard, which keeps its numbers apart, is in No. 17.",
        "OECD dhe JRC (2008), kapitulli 1; zgjedhja e gjashtë vendimeve është e redaksisë. UNDP (2025), shënimi teknik 1, vlera për 2023; indeksi merr rrënjën kubike të prodhimit, dhe mesatarja 0,525 është llogaritje e redaksisë. Balanced Scorecard, që i mban shifrat veç, është te Nr. 17.",
        "OECD und JRC (2008), Kapitel 1; die Auswahl der sechs stammt von der Redaktion. UNDP (2025), technische Anmerkung 1, Werte für 2023; der Index zieht die dritte Wurzel aus dem Produkt, der Durchschnitt 0,525 ist eigene Rechnung. Die Balanced Scorecard, die ihre Zahlen getrennt hält, steht in Nr. 17."),
      source: ["score-oecd-2008", "score-undp-2025", "score-barclay-2019"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Everyone is", "Një herë", "Einmal sind"), x("excellent once", "të shkëlqyer", "viele exzellent")],
      lead: x(
        "What if the weights were drawn by lot? A team in the United States did that 100,000 times for 2,700 hospitals and 45 measures. In at least one draw, 47.7% of the hospitals landed in the best tenth. In at least half of the draws, only 9.0% did. The first number shows luck with the formula, the second something sturdier.",
        "Po sikur peshat të hidheshin me short? Një ekip në SHBA e bëri këtë 100.000 herë për 2.700 spitale dhe 45 matje. Të paktën në një short, 47,7% e spitaleve dolën në të dhjetën më të mirë. Të paktën në gjysmën e shorteve, vetëm 9,0%. Shifra e parë tregon fat me formulën, e dyta diçka më të qëndrueshme.",
        "Und wenn die Gewichte ausgelost würden? Ein Team in den USA tat das 100.000-mal für 2.700 Krankenhäuser und 45 Messwerte. In mindestens einer Ziehung landeten 47,7 % der Häuser im besten Zehntel. In mindestens der Hälfte der Ziehungen waren es nur 9,0 %. Die erste Zahl zeigt Glück mit der Formel, die zweite etwas Robusteres."),
      blocks: [
        { type: "hbars", max: 100, source: ["score-pollock-2025"],
          label: x("In the best tenth in at least half of 100,000 random weightings, % of hospitals by official stars (2024)", "Në të dhjetën më të mirë në të paktën gjysmën e 100.000 peshimeve të rastësishme, % e spitaleve sipas yjeve zyrtarë (2024)", "Im besten Zehntel bei mindestens der Hälfte von 100.000 Zufallsgewichtungen, % der Häuser nach amtlichen Sternen (2024)"),
          items: [
            { k: x("Five stars (207 of 335)", "Pesë yje (207 nga 335)", "Fünf Sterne (207 von 335)"), v: 61.8, n: pcd(61.8) },
            { k: x("Four stars (34 of 727)", "Katër yje (34 nga 727)", "Vier Sterne (34 von 727)"), v: 4.7, n: pcd(4.7) },
            { k: x("Three stars (3 of 799)", "Tre yje (3 nga 799)", "Drei Sterne (3 von 799)"), v: 0.4, n: pcd(0.4) },
          ] },
        { type: "p", text: x(
          "No hospital was in the best tenth on even half of its measures. And adding up unlike things does not make a ranking surer: in simulated hospitals, a combined indicator separated them better than its parts mainly when the parts moved together. When they were unrelated, it never beat all three.",
          "Asnjë spital nuk ishte në të dhjetën më të mirë as në gjysmën e matjeve. Dhe mbledhja e gjërave të ndryshme nuk e bën renditjen më të sigurt: te spitale të simuluara, treguesi i përbashkët i dallonte më mirë se pjesët e tij kryesisht kur pjesët lëviznin bashkë. Kur nuk kishin lidhje, ai nuk i kaloi kurrë të tria.",
          "Kein Haus lag auch nur bei der Hälfte der Messwerte im besten Zehntel. Und Ungleiches zu addieren macht eine Rangliste nicht sicherer: Bei simulierten Kliniken trennte ein kombinierter Indikator vor allem dann besser als seine Teile, wenn diese sich gemeinsam bewegten. Hingen sie nicht zusammen, übertraf er nie alle drei.") },
        { type: "callout", reading: true, text: x(
          "Rank by one formula and you praise the formula. Look for the site that stays near the top whichever way you count.",
          "Kush rendit me një formulë, lavdëron formulën. Kërko vendin që mbetet afër majës sido që të numërosh.",
          "Wer nach einer Formel reiht, lobt die Formel. Suchen Sie den Standort, der bei jeder Zählweise oben bleibt.") },
      ],
      note: x(
        "Pollock et al. (2025): figures of 2024; the limit of half the draws is the authors' choice, and random weights are a test, not a proposal. Austin et al. (2019): simulation with three yes-or-no indicators. Why the smallest sites top and tail a table is in No. 128.",
        "Pollock et al. (2025): shifra të vitit 2024; kufiri i gjysmës së shorteve është zgjedhje e autorëve, dhe peshat e rastësishme janë provë, jo propozim. Austin et al. (2019): simulim me tre tregues po-ose-jo. Pse vendet më të vogla dalin në krye dhe në fund të tabelës është te Nr. 128.",
        "Pollock et al. (2025): Zahlen von 2024; die Grenze bei der Hälfte der Ziehungen haben die Autoren gewählt, Zufallsgewichte sind ein Test, kein Vorschlag. Austin et al. (2019): Simulation mit drei Ja-Nein-Indikatoren. Warum die kleinsten Standorte oben und unten stehen, steht in Nr. 128."),
      source: ["score-pollock-2025", "score-austin-2019"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Four tests", "Katër prova", "Vier Tests"), x("for your score", "për notën tënde", "für Ihre Note")],
      lead: x(
        "Reasonable alternatives should be tried and the result reported, write the authors who described six common problems of overall scores in 2019. A spreadsheet is enough. If the order survives, the score has earned some trust. If it turns over, you have learned that the first place belonged to the formula.",
        "Alternativat e arsyeshme duhen provuar dhe rezultati duhet raportuar, shkruajnë autorët që në 2019 përshkruan gjashtë probleme të shpeshta të notave të përgjithshme. Mjafton një tabelë. Nëse radha qëndron, nota ka fituar pak besim. Nëse përmbyset, ke mësuar se vendi i parë i takonte formulës.",
        "Vertretbare Alternativen soll man prüfen und das Ergebnis berichten, schreiben die Autoren, die 2019 sechs häufige Probleme von Gesamtnoten beschrieben. Eine Tabelle genügt. Hält die Reihenfolge, hat die Note etwas Vertrauen verdient. Kippt sie, wissen Sie, dass der erste Platz der Formel gehörte."),
      blocks: [
        { type: "steps", items: [
          { h: x("Equal weights", "Pesha të barabarta", "Gleiche Gewichte"), p: x("Who changes place?", "Kush ndërron vend?", "Wer wechselt den Platz?") },
          { h: x("Leave one out", "Hiq një", "Einen weglassen"), p: x("Drop each measure in turn.", "Hiqi matjet një nga një.", "Jeden Wert einmal streichen.") },
          { h: x("Another scale", "Tjetër shkallë", "Andere Skala"), p: x("Points against a target instead of ranks.", "Pikë kundrejt një synimi në vend të vendeve.", "Punkte gegen ein Ziel statt Ränge.") },
          { h: x("Last month", "Muaji i kaluar", "Letzter Monat"), p: x("Does the order jump with nothing changed on the floor?", "A kërcen radha pa ndryshuar asgjë në terren?", "Springt die Folge, ohne dass sich vor Ort etwas änderte?") },
        ] },
        { type: "example", label: x("Made-up example: delivery, quality, safety (0 to 100)", "Shembull i sajuar: dorëzimi, cilësia, siguria (0 deri 100)", "Erfundenes Beispiel: Lieferung, Qualität, Sicherheit (0 bis 100)"), rows: [
          { k: x("Points", "Pikët", "Punkte"), v: x("Site A: 90, 60, 70 · Site B: 70, 84, 80", "Vendi A: 90, 60, 70 · Vendi B: 70, 84, 80", "Standort A: 90, 60, 70 · Standort B: 70, 84, 80") },
          { k: x("50/25/25", "50/25/25", "50/25/25"), v: x("A 77.5 · B 76.0: A wins", "A 77,5 · B 76,0: fiton A", "A 77,5 · B 76,0: A gewinnt") },
          { k: x("Equal", "Të barabarta", "Gleich"), v: x("A 73.3 · B 78.0: B wins", "A 73,3 · B 78,0: fiton B", "A 73,3 · B 78,0: B gewinnt") },
        ], text: x("Nobody worked differently. (Invented figures.)", "Askush nuk punoi ndryshe. (Shifra të shpikura.)", "Niemand hat anders gearbeitet. (Erfundene Zahlen.)") },
      ],
      note: x(
        "Barclay, Dixon-Woods and Lyratzopoulos (2019) ask for sensitivity tests and for the uncertainty to be shown; the four tests and the example are the editors'. In 2022 they add that differences between neighbouring star groups should not be assumed to mean anything.",
        "Barclay, Dixon-Woods dhe Lyratzopoulos (2019) kërkojnë analiza ndjeshmërie dhe që pasiguria të tregohet; katër provat dhe shembullin i bëri redaksia. Në 2022 ata shtojnë se dallimet mes grupeve fqinje të yjeve nuk duhen marrë si domethënëse.",
        "Barclay, Dixon-Woods und Lyratzopoulos (2019) verlangen Sensitivitätsanalysen und eine sichtbare Unsicherheit; die vier Tests und das Beispiel stammen von der Redaktion. 2022 ergänzen sie, dass Unterschiede zwischen benachbarten Sternegruppen nicht als bedeutsam gelten sollten."),
      source: ["score-barclay-2019", "score-barclay-2022"],
    },
    {
      id: "tool", tool: "/tools/site-compare/", more: "kpis-the-team-trusts",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The card", "Karta", "Die Karte"), x("behind the score", "pas notës", "hinter der Note")],
      lead: x(
        "Site Compare puts sites side by side and ranks them by an open rule: on each rate the best site gets 100 points and the worst 0, the others by their place, and the score is the average. So every rate weighs the same, and places count, not distances. That is a choice too. Read it with the single rates, then go and see. Fill in this card for any score.",
        "Site Compare i vë vendet krah për krah dhe i rendit me një rregull të hapur: në çdo normë vendi më i mirë merr 100 pikë dhe më i dobëti 0, të tjerët sipas vendit, dhe nota është mesatarja. Pra çdo normë peshon njëlloj, dhe numërohen vendet, jo largësitë. Edhe kjo është zgjedhje. Lexoje me normat veç e veç, pastaj shko dhe shiko. Plotësoje këtë kartë për çdo notë.",
        "Site Compare stellt Standorte nebeneinander und reiht sie nach offener Regel: Bei jeder Rate bekommt der beste 100 Punkte, der schlechteste 0, die übrigen nach ihrem Platz; die Note ist der Durchschnitt. Jede Rate zählt also gleich, und es zählen Plätze, nicht Abstände. Auch das ist eine Wahl. Lesen Sie die Einzelraten mit, dann gehen Sie hin. Diese Karte passt zu jeder Note."),
      blocks: [
        { type: "form", items: [
          { h: x("What is it for?", "Për çfarë shërben?", "Wofür ist sie da?"), hint: x("learning, choosing or paying; not all three", "për të mësuar, zgjedhur ose paguar; jo të tria", "lernen, auswählen oder bezahlen; nicht alles zugleich") },
          { h: x("What goes in", "Çfarë hyn", "Was hineinkommt"), hint: x("each measure, and what is missing on purpose", "çdo matje, dhe çfarë mungon me qëllim", "jeder Wert, und was bewusst fehlt") },
          { h: x("Scale", "Shkalla", "Skala"), hint: x("compared with the others or with a target", "kundrejt të tjerëve apo kundrejt një synimi", "im Vergleich zu anderen oder zu einem Ziel") },
          { h: x("Weights", "Peshat", "Gewichte"), hint: x("who set them, why, and the date: before the results", "kush i caktoi, pse, dhe data: para rezultateve", "wer sie festlegte, warum, und das Datum: vor den Ergebnissen") },
          { h: x("What may not be offset", "Çfarë nuk kompensohet", "Was nicht ausgleichbar ist"), hint: x("for example safety: below the minimum, no score", "për shembull siguria: nën minimumin, asnjë notë", "zum Beispiel Sicherheit: unter dem Minimum keine Note") },
          { h: x("Tested", "E provuar", "Getestet"), hint: x("who changes place under equal weights?", "kush ndërron vend me pesha të barabarta?", "Wer wechselt bei gleichen Gewichten den Platz?") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, drawn from the steps of the OECD and JRC (2008); it has not been tested. Site Compare ranks rates and averages, not counts, needs a minimum volume for each rate and does not let you set weights. When a measure becomes a target is in No. 43, a dashboard that works in No. 37.",
        "Karta është propozim i redaksisë, i nxjerrë nga hapat e OECD-së dhe JRC-së (2008); nuk është provuar. Site Compare rendit norma dhe mesatare, jo numra, kërkon një vëllim minimal për çdo normë dhe nuk lejon caktimin e peshave. Kur një matje bëhet synim është te Nr. 43, paneli i shifrave te Nr. 37.",
        "Die Karte ist ein Vorschlag der Redaktion nach den Schritten von OECD und JRC (2008); sie ist nicht geprüft. Site Compare reiht Raten und Durchschnitte, keine Anzahlen, verlangt für jede Rate eine Mindestmenge und lässt keine eigenen Gewichte zu. Wenn eine Kennzahl zum Ziel wird: Nr. 43; Dashboards: Nr. 37."),
      source: ["score-oecd-2008"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
