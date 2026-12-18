// Management Review, No. 152: Two auditors, one site: how often two inspectors who see the same place reach different
// verdicts, how far 286 hospital inspectors agreed on the same short cases, where the gap comes from, what a randomised
// trial of joint inspections and weekly huddles changed, and how agreement between auditors is measured. Block: KPI.
// Facts and their sources: docs/revista/management-review-nr-152.md. Read in full: Boyd, Addicott, Robertson, Ross &
// Walshe (2017, Journal of Health Services Research & Policy, PubMed Central) and Tuijn, van den Bergh, Robben & Janssens
// (2014, Journal of Evaluation in Clinical Practice, PubMed Central). Read in part: Ho (2017, Stanford Law Review, the
// author's final copy; the abstract, introduction and parts II.C, III, IV and V closely, the theory parts and the
// appendices browsed). Not used: Ho's checklist paper on the same county (downloaded, not needed). How much one inspector
// misses on a walk is No. 125, the noise audit No. 20, agreement between interviewers No. 65.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 152,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Two auditors,", "Dy auditorë,", "Zwei Prüfer,"), x("one site", "një vend", "ein Standort")],
  sub: x(
    "Two inspectors in the same restaurant, 286 hospital inspectors on the same ten cases, where the gap comes from, a trial of joint visits, how agreement is measured, and an audit sheet for a joint walk.",
    "Dy inspektorë në të njëjtin restorant, 286 inspektorë spitalesh për të njëjtat dhjetë raste, nga vjen hendeku, një provë me vizita të përbashkëta, si matet përputhja, dhe një fletë auditimi për një ecje të përbashkët.",
    "Zwei Kontrolleure im selben Restaurant, 286 Krankenhausprüfer zu denselben zehn Fällen, woher die Lücke kommt, ein Versuch mit gemeinsamen Besuchen, wie Übereinstimmung gemessen wird, und ein Auditbogen für einen gemeinsamen Rundgang."),
  seo: x(
    "Two auditors, one site: how often inspectors who see the same place disagree, where the gap comes from, and what joint visits and huddles changed.",
    "Dy auditorë, një vend: sa shpesh nuk pajtohen inspektorët që shohin të njëjtin vend, nga vjen hendeku dhe çfarë ndryshuan vizitat e përbashkëta.",
    "Zwei Prüfer, ein Standort: wie oft Kontrolleure am selben Ort uneins sind, woher die Lücke kommt und was gemeinsame Besuche änderten."),
  feature: x(
    "Two food inspectors walk through the same kitchen on the same morning and fill in their forms apart. In 60% of such visits they did not cite the same items. Issue 152 shows how far hospital inspectors agreed on the same written cases, where the gap comes from, what a trial of joint visits and weekly huddles changed, and how agreement between auditors is measured.",
    "Dy inspektorë ushqimi kalojnë nëpër të njëjtën kuzhinë në të njëjtin mëngjes dhe i plotësojnë formularët veçmas. Në 60% të këtyre vizitave nuk shënuan të njëjtat shkelje. Numri 152 tregon sa u pajtuan inspektorët e spitaleve për të njëjtat raste të shkruara, nga vjen hendeku, çfarë ndryshoi një provë me vizita të përbashkëta dhe takime javore, dhe si matet përputhja mes auditorëve.",
    "Zwei Lebensmittelkontrolleure gehen am selben Morgen durch dieselbe Küche und füllen ihre Bögen getrennt aus. Bei 60 % solcher Besuche beanstandeten sie nicht dieselben Punkte. Ausgabe 152 zeigt, wie weit Krankenhausprüfer bei denselben schriftlichen Fällen übereinstimmten, woher die Lücke kommt, was ein Versuch mit gemeinsamen Besuchen und wöchentlichen Runden änderte und wie man Übereinstimmung misst."),
  figure: { n: pc("60"), by: "Ho (2017)", t: x(
    "of 378 joint visits in which two food inspectors, seeing the same restaurant, did not cite the same code items. King County, Washington, 2015.",
    "e 378 vizitave të përbashkëta në të cilat dy inspektorë ushqimi, duke parë të njëjtin restorant, nuk shënuan të njëjtat pika të kodit. King County, Uashington, 2015.",
    "von 378 gemeinsamen Besuchen, bei denen zwei Lebensmittelkontrolleure im selben Restaurant nicht dieselben Punkte der Vorschrift beanstandeten. King County, Washington, 2015.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The same kitchen, two forms", "E njëjta kuzhinë, dy formularë", "Dieselbe Küche, zwei Bögen") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Walking in pairs", "Duke ecur në çifte", "Zu zweit unterwegs") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("One sheet, two auditors", "Një fletë, dy auditorë", "Ein Bogen, zwei Prüfer") },
  ],
  sources: ["inspect-ho-2017", "inspect-boyd-2017", "inspect-tuijn-2014"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Audits, walks and inspections turn what someone saw into a score, and the score then goes into a chart, a bonus or a ranking. Few teams check whether a second auditor on the same site would have given the same score. This issue asks how often they would not, and what helps.",
        "Auditet, ecjet dhe inspektimet e kthejnë atë që pa dikush në një pikë, dhe pika pastaj shkon në një grafik, në një bonus ose në një renditje. Pak ekipe kontrollojnë nëse një auditor i dytë në të njëjtin vend do të kishte dhënë të njëjtën pikë. Ky numër pyet sa shpesh nuk do ta jepte, dhe çfarë ndihmon.",
        "Audits, Rundgänge und Kontrollen machen aus dem, was jemand gesehen hat, eine Punktzahl, und die Punktzahl wandert in ein Diagramm, einen Bonus oder eine Rangliste. Wenige Teams prüfen, ob ein zweiter Prüfer am selben Ort dieselbe Punktzahl gegeben hätte. Diese Ausgabe fragt, wie oft nicht, und was hilft."),
      body: x(
        "A study of food inspectors in the United States shows two forms for the same kitchen. The numbers show 286 hospital inspectors in England rating the same ten cases. The model is where the gap between auditors comes from. The research is a trial of joint visits and weekly huddles. The measure is how agreement is counted. An audit sheet for a joint walk closes the issue.",
        "Një studim për inspektorët e ushqimit në SHBA tregon dy formularë për të njëjtën kuzhinë. Shifrat tregojnë 286 inspektorë spitalesh në Angli që vlerësuan të njëjtat dhjetë raste. Modeli është nga vjen hendeku mes auditorëve. Kërkimi është një provë me vizita të përbashkëta dhe takime javore. Matja është si numërohet përputhja. Një fletë auditimi për një ecje të përbashkët e mbyll numrin.",
        "Eine Studie über Lebensmittelkontrolleure in den USA zeigt zwei Bögen für dieselbe Küche. Die Zahlen zeigen 286 Krankenhausprüfer in England, die dieselben zehn Fälle bewerteten. Das Modell zeigt, woher die Lücke zwischen Prüfern kommt. Die Forschung ist ein Versuch mit gemeinsamen Besuchen und wöchentlichen Runden. Die Messung zeigt, wie man Übereinstimmung zählt. Ein Auditbogen für einen gemeinsamen Rundgang schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The same kitchen,", "E njëjta kuzhinë,", "Dieselbe Küche,"), x("two forms", "dy formularë", "zwei Bögen")],
      lead: x(
        "In 2015, the food safety program of King County, around Seattle, sent its inspectors out in pairs. One led the inspection, the other followed; then each filled in the form alone before they compared. The restaurants were high-risk ones, outside both inspectors' own areas.",
        "Më 2015, programi i sigurisë ushqimore të King County, rreth Seattle-it, i dërgoi inspektorët në çifte. Njëri e drejtonte inspektimin, tjetri e ndiqte; pastaj secili e plotësonte formularin vetëm para se t'i krahasonin. Restorantet ishin me rrezik të lartë, jashtë zonave të vetë inspektorëve.",
        "2015 schickte das Lebensmittelkontrollprogramm von King County, rund um Seattle, seine Kontrolleure zu zweit los. Einer führte die Kontrolle, der andere ging mit; dann füllte jeder den Bogen allein aus, bevor sie verglichen. Es waren Betriebe mit hohem Risiko, außerhalb der eigenen Bezirke beider."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("6.3"), t: x("points apart, on average, in the two scores for the same visit; a restaurant is revisited at 35 red points", "pikë diferencë, mesatarisht, mes dy pikëve për të njëjtën vizitë; një restorant rivizitohet në 35 pikë të kuqe", "Punkte Abstand im Mittel zwischen den zwei Wertungen desselben Besuchs; ab 35 roten Punkten folgt ein Nachbesuch") },
          { n: dec("1.7"), t: x("code items on which the two disagreed, against 1.6 violations in an average inspection", "pika të kodit për të cilat të dy nuk u pajtuan, kundrejt 1,6 shkeljeve në një inspektim mesatar", "Punkte der Vorschrift, bei denen beide uneins waren, gegenüber 1,6 Verstößen in einer üblichen Kontrolle") },
        ] },
        { type: "p", text: x(
          "Before the trial, the gap showed in the records too. One inspector averaged 1.8 red points per inspection, ten averaged more than 10. Return visits ranged from 0.4% to 13% of inspections. Rotating inspectors between areas did not explain much of the difference.",
          "Para provës, hendeku dukej edhe në regjistra. Një inspektor kishte mesatarisht 1,8 pikë të kuqe për inspektim, dhjetë të tjerë mbi 10. Rivizitat shkonin nga 0,4% deri në 13% të inspektimeve. Rrotullimi i inspektorëve mes zonave nuk e shpjegonte shumë ndryshimin.",
          "Schon vor dem Versuch zeigte sich die Lücke in den Akten. Ein Kontrolleur kam im Mittel auf 1,8 rote Punkte je Kontrolle, zehn auf mehr als 10. Nachbesuche reichten von 0,4 % bis 13 % der Kontrollen. Der Wechsel der Kontrolleure zwischen Bezirken erklärte wenig davon.") },
        { type: "callout", reading: true, text: x(
          "A score says something about the site and something about the auditor. Until both are checked, nobody knows how much of each.",
          "Një pikë thotë diçka për vendin dhe diçka për auditorin. Pa i kontrolluar të dyja, askush nuk e di sa nga secila.",
          "Eine Punktzahl sagt etwas über den Ort und etwas über den Prüfer. Solange beides ungeprüft ist, weiß niemand, wie viel wovon.") },
      ],
      note: x(
        "Ho (2017), parts II.C and III.A: 378 joint inspections in high-risk restaurants; scores rose together on the whole, but the items cited differed. Red points mark the violations with the highest risk. One county; the author thinks it unlikely that it is an exception.",
        "Ho (2017), pjesët II.C dhe III.A: 378 inspektime të përbashkëta në restorante me rrezik të lartë; në tërësi pikët lëviznin bashkë, por pikat e shënuara ndryshonin. Pikët e kuqe shënojnë shkeljet me rrezikun më të lartë. Një qark; autori e quan të pamundshme që të jetë përjashtim.",
        "Ho (2017), Teile II.C und III.A: 378 gemeinsame Kontrollen in Betrieben mit hohem Risiko; insgesamt stiegen die Wertungen gemeinsam, aber die beanstandeten Punkte unterschieden sich. Rote Punkte markieren die Verstöße mit dem höchsten Risiko. Ein Bezirk; der Autor hält eine Ausnahme für unwahrscheinlich."),
      source: ["inspect-ho-2017"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Ten cases,", "Dhjetë raste,", "Zehn Fälle,"), x("286 inspectors", "286 inspektorë", "286 Prüfer")],
      lead: x(
        "In early 2014, 286 hospital inspectors in England each rated the same ten short cases on a four-point scale, from inadequate to outstanding. On some cases almost everyone agreed. On others the team split nearly in half between two neighbouring ratings.",
        "Në fillim të 2014-ës, 286 inspektorë spitalesh në Angli vlerësuan secili të njëjtat dhjetë raste të shkurtra në një shkallë me katër shkallë, nga i papranueshëm deri në i shkëlqyer. Për disa raste u pajtuan pothuajse të gjithë. Për të tjera ekipi u nda thuajse përgjysmë mes dy vlerësimeve fqinje.",
        "Anfang 2014 bewerteten 286 Krankenhausprüfer in England jeder dieselben zehn kurzen Fälle auf einer Vier-Stufen-Skala, von unzureichend bis hervorragend. Bei manchen Fällen waren sich fast alle einig. Bei anderen teilte sich das Team fast hälftig auf zwei benachbarte Stufen."),
      blocks: [
        { type: "hbars", max: 100, source: ["inspect-boyd-2017"],
          label: x("Inspectors who gave the most common rating, % of 286, five of the ten cases (England, 2014)", "Inspektorët që dhanë vlerësimin më të shpeshtë, % e 286, pesë nga dhjetë rastet (Angli, 2014)", "Prüfer mit der häufigsten Bewertung, % von 286, fünf der zehn Fälle (England, 2014)"),
          items: [
            { k: x("Interpreting services are easy to reach", "Shërbimet e përkthimit arrihen lehtë", "Dolmetscher sind leicht erreichbar"), v: 87, n: pc(87) },
            { k: x("Medical patients stay with the medical team", "Pacientët mjekësorë mbeten te ekipi mjekësor", "Internistische Patienten bleiben beim Team"), v: 84, n: pc(84) },
            { k: x("Nurses do hourly rounds", "Infermieret bëjnë vizita çdo orë", "Pflegekräfte machen stündliche Runden"), v: 77, n: pc(77) },
            { k: x("Four in ten staff behind on mandatory training", "Katër në dhjetë punonjës pas me trajnimin e detyrueshëm", "Vier von zehn mit Pflichtschulung im Rückstand"), v: 50, n: pc(50), alert: true },
            { k: x("A plan against bullying is being drawn up", "Po hartohet një plan kundër ngacmimit", "Ein Plan gegen Mobbing wird erstellt"), v: 48, n: pc(48), alert: true },
          ] },
        { type: "p", text: x(
          "On the training case, 45% rated it inadequate and 54% requires improvement. On the bullying plan, 51% said requires improvement and 48% good. Which of five areas a case belonged to, such as safety or leadership, split them even more.",
          "Për rastin e trajnimit, 45% e vlerësuan të papranueshëm dhe 54% që kërkon përmirësim. Për planin kundër ngacmimit, 51% thanë që kërkon përmirësim dhe 48% i mirë. Në cilën nga pesë fushat hynte një rast, si siguria apo drejtimi, i ndau edhe më shumë.",
          "Beim Schulungsfall urteilten 45 % unzureichend und 54 % verbesserungsbedürftig. Beim Plan gegen Mobbing sagten 51 % verbesserungsbedürftig und 48 % gut. Zu welchem von fünf Bereichen ein Fall gehört, etwa Sicherheit oder Führung, trennte sie noch stärker.") },
      ],
      note: x(
        "Boyd et al. (2017), table 1: share of the 286 inspectors (65% of those asked) who chose the most common of four ratings; each read the cases alone, not on a visit. Profession and experience explained only a small part; more experience sometimes brought more disagreement.",
        "Boyd et al. (2017), tabela 1: pjesa e 286 inspektorëve (65% e të pyeturve) që zgjodhën vlerësimin më të shpeshtë nga katër; secili i lexoi rastet vetëm, jo gjatë një vizite. Profesioni dhe përvoja shpjeguan vetëm një pjesë të vogël; më shumë përvojë ndonjëherë solli më shumë mospajtim.",
        "Boyd et al. (2017), Tabelle 1: Anteil der 286 Prüfer (65 % der Befragten), die die häufigste der vier Stufen wählten; jeder las die Fälle allein, nicht bei einem Besuch. Beruf und Erfahrung erklärten nur einen kleinen Teil; mehr Erfahrung brachte manchmal mehr Uneinigkeit."),
      source: ["inspect-boyd-2017"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Where the gap", "Nga vjen", "Woher die Lücke"), x("comes from", "hendeku", "kommt")],
      lead: x(
        "When Dutch nursing-home inspectors had to agree on the order of real cases, they named why they differ. English hospital inspectors, interviewed, gave similar reasons. Few of them are about what was seen; most are about how the scale is read.",
        "Kur inspektorët holandezë të shtëpive të pleqve duhej të pajtoheshin për renditjen e rasteve reale, ata emërtuan pse ndryshojnë. Inspektorët anglezë të spitaleve, në intervista, dhanë arsye të ngjashme. Pak prej tyre kanë të bëjnë me atë që u pa; shumica me mënyrën si lexohet shkalla.",
        "Als niederländische Pflegeheimprüfer sich auf die Reihenfolge echter Fälle einigen mussten, benannten sie, warum sie abweichen. Englische Krankenhausprüfer nannten im Interview ähnliche Gründe. Wenige betreffen das, was man sah; die meisten, wie die Skala gelesen wird."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("The words of the scale", "Fjalët e shkallës", "Die Worte der Skala"), p: x("outstanding was defined in talks as a service you would travel 100 miles for", "në diskutime, i shkëlqyer u quajt një shërbim për të cilin do të udhëtoje 100 milje", "in Gesprächen hieß hervorragend ein Dienst, für den man 100 Meilen fahren würde") },
          { h: x("Habits at the ends", "Zakonet në skaje", "Gewohnheiten an den Rändern"), p: x("some never score no risk; some avoid the top score to keep credit with the site", "disa nuk japin kurrë pa rrezik; disa e shmangin pikën më të lartë për të ruajtur besimin te vendi", "manche vergeben nie kein Risiko; manche meiden die höchste Stufe, um beim Betrieb gut dazustehen") },
          { h: x("Snapshot or trend", "Çast apo prirje", "Momentaufnahme oder Verlauf"), p: x("a visit as a sample of one day, or as part of a longer story", "vizita si mostër e një dite, ose si pjesë e një historie më të gjatë", "ein Besuch als Stichprobe eines Tages oder als Teil einer längeren Geschichte") },
          { h: x("Detail or main points", "Hollësi apo pikat kryesore", "Detail oder Hauptpunkte"), p: x("some look at every item, others at what matters most", "disa shohin çdo pikë, të tjerë atë që ka më shumë rëndësi", "manche prüfen jeden Punkt, andere das Wichtigste") },
          { h: x("Their own background", "Përvoja e vet", "Die eigene Herkunft"), p: x("inspectors compare with the places they know", "inspektorët krahasojnë me vendet që njohin", "Prüfer vergleichen mit den Orten, die sie kennen") },
        ] },
        { type: "callout", reading: true, text: x(
          "A disagreement between two auditors shows where the standard is not yet written down.",
          "Një mospajtim mes dy auditorëve tregon ku standardi ende nuk është shkruar.",
          "Ein Streit zwischen zwei Prüfern zeigt, wo der Standard noch nicht aufgeschrieben ist.") },
      ],
      note: x(
        "Tuijn et al. (2014), box 3, from a meeting of 15 inspectors; Boyd et al. (2017), interviews and observation. The grouping is the editors'. How much a single inspector misses on a walk is in No. 125, agreement between interviewers in No. 65.",
        "Tuijn et al. (2014), kutia 3, nga një takim me 15 inspektorë; Boyd et al. (2017), intervista dhe vëzhgim. Grupimi është i redaksisë. Sa i shpëton një inspektori të vetëm në një ecje është te Nr. 125, përputhja mes intervistuesve te Nr. 65.",
        "Tuijn et al. (2014), Kasten 3, aus einem Treffen von 15 Prüfern; Boyd et al. (2017), Interviews und Beobachtung. Die Gruppierung stammt von der Redaktion. Was einem einzelnen Prüfer bei einem Rundgang entgeht, steht in Nr. 125, die Übereinstimmung von Interviewern in Nr. 65."),
      source: ["inspect-tuijn-2014", "inspect-boyd-2017"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Walking", "Duke ecur", "Zu zweit"), x("in pairs", "në çifte", "unterwegs")],
      lead: x(
        "In the four-month trial, King County drew lots to put half of its inspection staff into peer review. They spent one day a week on joint visits with a new partner each week, and met weekly to go through the cases they disagreed on, with photos and short guidance notes. The other half carried on as before.",
        "Në provën katërmujore, King County hodhi short për të futur gjysmën e stafit të inspektimit në rishikimin mes kolegëve. Ata kaluan një ditë në javë në vizita të përbashkëta me një partner të ri çdo javë, dhe u takuan çdo javë për rastet ku nuk u pajtuan, me foto dhe shënime të shkurtra udhëzuese. Gjysma tjetër vazhdoi si më parë.",
        "Im viermonatigen Versuch loste King County die Hälfte seiner Kontrolleure in ein Peer-Review. Sie verbrachten einen Tag pro Woche mit gemeinsamen Besuchen, jede Woche mit einem neuen Partner, und trafen sich wöchentlich, um strittige Fälle mit Fotos und kurzen Leitfäden durchzugehen. Die andere Hälfte arbeitete weiter wie bisher."),
      blocks: [
        { type: "example", label: x("Peer-review group, King County, 2015 (Ho, 2017)", "Grupi i rishikimit mes kolegëve, King County, 2015 (Ho, 2017)", "Peer-Review-Gruppe, King County, 2015 (Ho, 2017)"),
          rows: [
            { k: x("Pairs in full agreement, first to last six weeks", "Çifte në pajtim të plotë, gjashtë javët e para deri te të fundit", "Paare in voller Übereinstimmung, erste bis letzte sechs Wochen"), v: x("35% → 51%", "35% → 51%", "35 % → 51 %") },
            { k: x("Score gap within pairs", "Diferenca e pikëve brenda çiftit", "Abstand der Wertungen im Paar"), v: x("7.3 → 4.7 points", "7,3 → 4,7 pikë", "7,3 → 4,7 Punkte") },
            { k: x("Red points on solo visits, against the control group", "Pikë të kuqe në vizitat e vetme, kundrejt grupit të kontrollit", "Rote Punkte bei Einzelbesuchen, gegenüber der Kontrollgruppe"), v: x("+19%", "+19%", "+19 %") },
            { k: x("Spread between inspectors, against before", "Shpërndarja mes inspektorëve, kundrejt më parë", "Streuung zwischen Kontrolleuren, gegenüber vorher"), v: x("35–48%", "35–48%", "35–48 %") },
          ],
          text: x(
            "Most of the rise came from inspectors who had cited little before. One had found no red violations in 90% of inspections, against 36% for others at the same restaurants.",
            "Pjesa më e madhe e rritjes erdhi nga inspektorët që kishin shënuar pak më parë. Njëri nuk kishte gjetur shkelje të kuqe në 90% të inspektimeve, kundrejt 36% për të tjerët në të njëjtat restorante.",
            "Der Anstieg kam vor allem von Kontrolleuren, die vorher wenig beanstandet hatten. Einer hatte in 90 % der Kontrollen keine roten Verstöße gefunden, andere in denselben Betrieben in 36 %.") },
        { type: "callout", reading: true, text: x(
          "Auditors learn a standard faster by walking together than by reading a new form.",
          "Auditorët e mësojnë një standard më shpejt duke ecur bashkë se duke lexuar një formular të ri.",
          "Prüfer lernen einen Standard schneller, wenn sie zusammen gehen, als wenn sie einen neuen Bogen lesen.") },
      ],
      note: x(
        "Ho (2017), parts III and IV: a randomised trial over more than 28,000 inspections; +19% is 1.83 red points on a baseline of 9.7. Joint visits and huddles came together, so their effects cannot be told apart; one county, 17 frontline inspectors per group. The callout is the editors' reading.",
        "Ho (2017), pjesët III dhe IV: një provë e rastësishme mbi më shumë se 28 000 inspektime; +19% janë 1,83 pikë të kuqe mbi një bazë prej 9,7. Vizitat e përbashkëta dhe takimet erdhën bashkë, ndaj efektet e tyre nuk ndahen; një qark, 17 inspektorë në terren për grup. Kutia është lexim i redaksisë.",
        "Ho (2017), Teile III und IV: ein randomisierter Versuch über mehr als 28.000 Kontrollen; +19 % sind 1,83 rote Punkte bei einem Ausgangswert von 9,7. Gemeinsame Besuche und Runden kamen zusammen, ihre Wirkung lässt sich nicht trennen; ein Bezirk, 17 Kontrolleure im Außendienst je Gruppe. Der Kasten ist die Lesart der Redaktion."),
      source: ["inspect-ho-2017"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Counting", "Si numërohet", "Übereinstimmung"), x("agreement", "përputhja", "zählen")],
      lead: x(
        "The share of identical verdicts is easy to count, but two auditors also agree by chance. Coefficients such as kappa or alpha remove that part: 0 means chance, 1 full agreement. In a Dutch trial, 25 inspectors scored 16 written nursing-home cases to test two ways of raising it.",
        "Pjesa e gjykimeve të njëjta numërohet lehtë, por dy auditorë pajtohen edhe rastësisht. Koeficientë si kappa ose alfa e heqin atë pjesë: 0 do të thotë rastësi, 1 pajtim i plotë. Në një provë holandeze, 25 inspektorë vlerësuan 16 raste të shkruara nga shtëpi pleqsh për të provuar dy mënyra për ta rritur.",
        "Den Anteil gleicher Urteile zählt man leicht, aber zwei Prüfer stimmen auch zufällig überein. Koeffizienten wie Kappa oder Alpha ziehen diesen Teil ab: 0 heißt Zufall, 1 volle Übereinstimmung. In einem niederländischen Versuch bewerteten 25 Prüfer 16 schriftliche Pflegeheimfälle, um zwei Wege zu testen."),
      blocks: [
        { type: "example", label: x("Reliability of one inspector's score, 0 to 1 (Tuijn et al., 2014)", "Besueshmëria e pikës së një inspektori, 0 deri 1 (Tuijn et al., 2014)", "Reliabilität der Wertung eines Prüfers, 0 bis 1 (Tuijn et al., 2014)"),
          rows: [
            { k: x("Staff professionalism: old form, reworded form, after a meeting", "Profesionalizmi i stafit: formulari i vjetër, i riformuluar, pas një takimi", "Professionalität des Personals: alter Bogen, neu formuliert, nach einem Treffen"), v: x("0.47 · 0.48 · 0.59", "0,47 · 0,48 · 0,59", "0,47 · 0,48 · 0,59") },
            { k: x("Pressure ulcers: the same three", "Plagët nga shtypja: të njëjtat tri", "Druckgeschwüre: dieselben drei"), v: x("0.35 · 0.40 · 0.54", "0,35 · 0,40 · 0,54", "0,35 · 0,40 · 0,54") },
          ],
          text: x(
            "Rewording the form helped little; a meeting to agree on real cases helped more. More inspectors helped too, but less after three. In England, groups of five agreed far more on a case's area: 0.55 against 0.35.",
            "Riformulimi i formularit ndihmoi pak; një takim për t'u pajtuar për raste reale ndihmoi më shumë. Më shumë inspektorë ndihmuan gjithashtu, por më pak pas të tretit. Në Angli, grupet me pesë veta u pajtuan shumë më tepër për fushën e rastit: 0,55 kundrejt 0,35.",
            "Ein neu formulierter Bogen half wenig; ein Treffen zur Einigung über echte Fälle half mehr. Mehr Prüfer halfen auch, ab drei aber kaum noch. In England stimmten Fünfergruppen beim Bereich eines Falls weit stärker überein: 0,55 gegenüber 0,35.") },
        { type: "callout", reading: true, text: x(
          "Before trusting a trend in audit scores, send two auditors to the same site.",
          "Para se t'i besosh një prirjeje në pikët e auditimit, dërgo dy auditorë në të njëjtin vend.",
          "Bevor Sie einem Trend in Auditwerten trauen, schicken Sie zwei Prüfer an denselben Ort.") },
      ],
      note: x(
        "Tuijn et al. (2014), table 3 and figure 2: a randomised trial for the form, a before-and-after study for the meeting, which 15 of 25 attended. Boyd et al. (2017), table 2: alpha for groups estimated from the individual ratings. The noise audit is in No. 20.",
        "Tuijn et al. (2014), tabela 3 dhe figura 2: një provë e rastësishme për formularin, një studim para dhe pas për takimin, ku morën pjesë 15 nga 25. Boyd et al. (2017), tabela 2: alfa për grupet e vlerësuar nga vlerësimet individuale. Auditimi i zhurmës është te Nr. 20.",
        "Tuijn et al. (2014), Tabelle 3 und Abbildung 2: ein randomisierter Versuch für den Bogen, eine Vorher-nachher-Studie für das Treffen, an dem 15 von 25 teilnahmen. Boyd et al. (2017), Tabelle 2: Alpha für Gruppen aus den Einzelbewertungen geschätzt. Das Noise-Audit steht in Nr. 20."),
      source: ["inspect-tuijn-2014", "inspect-boyd-2017"],
    },
    {
      id: "tool", tool: "/tools/five-s-audit/", more: "6s-without-a-poster",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("One sheet,", "Një fletë,", "Ein Bogen,"), x("two auditors", "dy auditorë", "zwei Prüfer")],
      lead: x(
        "5S Audit scores each question from 0 to 4 against five written levels, from nothing in place to a standard that holds every day, and its audit plan rotates auditors so nobody audits the same area twice in a row. Now and then, send two auditors to the same area on the same day, each with a sheet, and compare.",
        "5S Audit e vlerëson çdo pyetje nga 0 deri në 4 sipas pesë niveleve të shkruara, nga asgjë në vend deri te një standard që mbahet çdo ditë, dhe plani i auditimit i rrotullon auditorët që askush të mos auditojë të njëjtën zonë dy herë rresht. Herë pas here, dërgo dy auditorë në të njëjtën zonë të njëjtën ditë, secili me fletën e vet, dhe krahasoji.",
        "5S Audit bewertet jede Frage von 0 bis 4 nach fünf beschriebenen Stufen, von nichts vorhanden bis zum Standard, der jeden Tag hält, und sein Auditplan wechselt die Prüfer, damit niemand denselben Bereich zweimal hintereinander prüft. Schicken Sie ab und zu zwei Prüfer am selben Tag in denselben Bereich, jeden mit einem Bogen, und vergleichen Sie."),
      blocks: [
        { type: "form", items: [
          { h: x("Area, date, two auditors", "Zona, data, dy auditorë", "Bereich, Datum, zwei Prüfer"), hint: x("same walk, sheets filled in apart", "e njëjta ecje, fletët plotësohen veçmas", "derselbe Rundgang, Bögen getrennt ausgefüllt") },
          { h: x("Scores side by side", "Pikët krah për krah", "Wertungen nebeneinander"), hint: x("question by question, 0 to 4", "pyetje për pyetje, 0 deri 4", "Frage für Frage, 0 bis 4") },
          { h: x("Same score", "E njëjta pikë", "Gleiche Wertung"), hint: x("how many questions out of all", "sa pyetje nga të gjitha", "wie viele Fragen von allen") },
          { h: x("Gap of two or more", "Diferencë dy ose më shumë", "Abstand zwei oder mehr"), hint: x("which questions, and what each saw", "cilat pyetje, dhe çfarë pa secili", "welche Fragen, und was jeder sah") },
          { h: x("Words to fix", "Fjalë për t'u ndrequr", "Zu klärende Worte"), hint: x("the level texts read in two ways", "tekstet e niveleve që lexohen në dy mënyra", "Stufentexte, die zwei Lesarten zulassen") },
          { h: x("Next joint walk", "Ecja e ardhshme e përbashkët", "Nächster gemeinsamer Rundgang"), hint: x("date, pair, area", "data, çifti, zona", "Datum, Paar, Bereich") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, drawn from Ho (2017) and Tuijn et al. (2014); it has not been tested. 5S Audit does not compare two auditors' sheets; the comparison is done by hand.",
        "Formulari është propozim i redaksisë, i nxjerrë nga Ho (2017) dhe Tuijn et al. (2014); nuk është provuar. 5S Audit nuk i krahason fletët e dy auditorëve; krahasimi bëhet me dorë.",
        "Das Formular ist ein Vorschlag der Redaktion, abgeleitet aus Ho (2017) und Tuijn et al. (2014); es ist nicht geprüft. 5S Audit vergleicht nicht die Bögen zweier Prüfer; der Vergleich geschieht von Hand."),
      source: ["inspect-ho-2017", "inspect-tuijn-2014"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
