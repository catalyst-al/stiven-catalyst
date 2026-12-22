// Management Review, No. 182: Zero cases: what a zero proves. The rule of three, how often an average workplace has a year
// without an accident, how much time a zero needs behind it, why a zero convinces, and how to report one. Block: KPI.
// Facts and their sources: docs/revista/management-review-nr-182.md. Read in full: Hanley & Lippman-Hand (1983, scanned
// reprint on the first author's McGill page), ICH guideline E1 (1994), Eurostat's "Accidents at work statistics" and
// Chen & McGee (2008). Not used: Eypasch et al. (1995), Jovanovic & Levy (1997), Tuyl et al. (2009) and RAND's "Driving
// to Safety": they did not open; the European SmPC guideline (2009): read only in part. The chances of a zero year are
// the editors' own calculations and say so. Injury rates are in No. 87, near misses in No. 63, small numbers in No. 128,
// control charts in No. 25, chance in small sites and good months in treatise volume 20.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 182,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Zero", "Zero", "Null"), x("cases", "raste", "Fälle")],
  sub: x(
    "What a zero proves and what it leaves open: the rule of three, how often an average workplace has a year without an accident, why a zero convinces us so easily, and how to report one honestly.",
    "Çfarë vërteton një zero dhe çfarë lë të hapur: rregulli i treshit, sa shpesh një vend pune mesatar kalon një vit pa aksident, pse na bind kaq lehtë një zero, dhe si raportohet me ndershmëri.",
    "Was eine Null beweist und was sie offenlässt: die Dreierregel, wie oft ein durchschnittlicher Betrieb ein Jahr ohne Unfall hat, warum uns eine Null so leicht überzeugt und wie man sie ehrlich berichtet."),
  seo: x(
    "Zero accidents, zero complaints: what a zero proves. The rule of three, the chance of a lucky year by headcount, and a card for reporting a zero.",
    "Zero aksidente, zero ankesa: çfarë vërteton një zero. Rregulli i treshit, gjasa e një viti me fat sipas numrit të njerëzve, dhe një kartë për zeron.",
    "Null Unfälle, null Beschwerden: was eine Null beweist. Die Dreierregel, die Chance auf ein Glücksjahr nach Betriebsgröße und eine Karte für die Null."),
  feature: x(
    "Zero accidents this year. Zero complaints this month. Zero errors in the audit. No other figure is applauded so quickly or questioned so rarely. Yet a zero is a count like any other, and it depends on how much was counted. Issue 182 explains a rule that fits on a sticky note: no case in n tries still allows a risk of up to three in n. It shows that one average workplace of 100 people in four would have a year without an accident by chance alone, and it gives the zero what it usually lacks: a denominator, a period, and a question about what nobody reported.",
    "Zero aksidente këtë vit. Zero ankesa këtë muaj. Zero gabime në auditim. Asnjë shifër tjetër nuk duartrokitet kaq shpejt dhe nuk vihet kaq rrallë në pikëpyetje. Por zeroja është një numërim si çdo tjetër, dhe varet nga sa u numërua. Numri 182 shpjegon një rregull që shkruhet në një fletëz: asnjë rast në n prova lë ende vend për një rrezik deri në tre në n. Tregon se një në katër vende pune mesatare me 100 veta do të kalonte një vit pa aksident vetëm nga rasti, dhe i jep zeros atë që i mungon zakonisht: një emërues, një periudhë dhe një pyetje për atë që nuk e raportoi askush.",
    "Null Unfälle in diesem Jahr. Null Beschwerden in diesem Monat. Null Fehler im Audit. Keine andere Zahl wird so schnell beklatscht und so selten hinterfragt. Doch eine Null ist eine Zählung wie jede andere und hängt davon ab, wie viel gezählt wurde. Ausgabe 182 erklärt eine Regel, die auf einen Notizzettel passt: Kein Fall bei n Versuchen lässt noch ein Risiko von bis zu drei in n zu. Sie zeigt, dass jeder vierte durchschnittliche Betrieb mit 100 Personen allein durch Zufall ein Jahr ohne Unfall hätte, und gibt der Null, was ihr meist fehlt: einen Nenner, einen Zeitraum und die Frage, was niemand gemeldet hat."),
  figure: { n: x("3 in n", "3 në n", "3 von n"), by: "Hanley & Lippman-Hand, 1983", t: x(
    "The highest risk that no case among n still allows, with 95% confidence. No case among 100: up to 3 in 100.",
    "Rreziku më i lartë që lë ende të mundur asnjë rast mes n-së, me besueshmëri 95%. Asnjë rast mes 100: deri në 3 në 100.",
    "Das höchste Risiko, das kein Fall unter n noch zulässt, bei 95 % Konfidenz. Kein Fall unter 100: bis zu 3 von 100.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("None in 167 is not none", "Asnjë në 167 nuk është asnjë", "Keiner von 167 heißt nicht keiner") },
    { page: "numbers", kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: x("A lucky year, by headcount", "Një vit me fat, sipas numrit të njerëzve", "Ein Glücksjahr, nach Betriebsgröße") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The zero card", "Karta e zeros", "Die Karte zur Null") },
  ],
  sources: ["zero-hanley-1983", "injury-eurostat-2026", "zero-ich-e1-1994", "zero-chen-2008"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A zero ends discussions. When a site reports two accidents, somebody asks what happened. When it reports none, the meeting moves on. So the figure that carries the least information on its own gets the least attention. Medicine met this problem long ago, with new drugs that had harmed nobody yet, and it found a simple way to think about it.",
        "Zeroja i mbyll diskutimet. Kur një vend pune raporton dy aksidente, dikush pyet çfarë ndodhi. Kur nuk raporton asnjë, mbledhja vazhdon tutje. Kështu shifra që e vetme thotë më pak merr edhe vëmendjen më të vogël. Mjekësia e pati këtë problem kohë më parë, me barna të reja që ende nuk kishin dëmtuar askënd, dhe gjeti një mënyrë të thjeshtë për ta menduar.",
        "Eine Null beendet Diskussionen. Meldet ein Standort zwei Unfälle, fragt jemand, was geschehen ist. Meldet er keinen, geht die Sitzung weiter. So bekommt die Zahl, die für sich allein am wenigsten sagt, auch die geringste Aufmerksamkeit. Die Medizin kennt das Problem seit Langem, von neuen Mitteln, die noch niemandem geschadet hatten, und fand einen einfachen Weg, darüber nachzudenken."),
      body: x(
        "This issue is not against zero as a goal. Nobody should plan for an injury. It is about zero as evidence. A zero from ten people and a zero from ten thousand look the same in a report and mean very different things. The remedy costs one line: write how many people, days or orders the zero covers, and what it still allows.",
        "Ky numër nuk është kundër zeros si synim. Askush nuk duhet të planifikojë një lëndim. Flet për zeron si provë. Zeroja e dhjetë vetave dhe zeroja e dhjetë mijë vetave duken njësoj në raport dhe thonë gjëra shumë të ndryshme. Zgjidhja kushton një rresht: shkruaj sa njerëz, ditë ose porosi mbulon zeroja, dhe çfarë lë ende të mundur.",
        "Diese Ausgabe richtet sich nicht gegen die Null als Ziel. Niemand soll eine Verletzung einplanen. Es geht um die Null als Beleg. Eine Null bei zehn und eine Null bei zehntausend Personen sehen im Bericht gleich aus und bedeuten sehr Verschiedenes. Das Gegenmittel kostet eine Zeile: aufschreiben, wie viele Personen, Tage oder Aufträge die Null umfasst und was sie noch zulässt."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("None in 167", "Asnjë në 167", "Keiner von 167"), x("is not none", "nuk është asnjë", "heißt nicht keiner")],
      lead: x(
        "In 1983 two researchers, James Hanley and Abby Lippman-Hand, put a case to the readers of a medical journal. An old contrast agent for X-rays causes a serious reaction in 15 of 10,000 patients. A new one has been given to 167 patients, and none reacted. Is the new one safer? They called the example hypothetical; the question was not.",
        "Në vitin 1983 dy studiues, James Hanley dhe Abby Lippman-Hand, u paraqitën një rast lexuesve të një reviste mjekësore. Një lëndë e vjetër kontrasti për radiografi shkakton reagim të rëndë te 15 nga 10.000 pacientë. Një e re iu dha 167 pacientëve, dhe asnjë nuk reagoi. A është më e sigurt e reja? Shembullin e quajtën hipotetik; pyetja nuk ishte e tillë.",
        "1983 legten James Hanley und Abby Lippman-Hand den Lesern einer medizinischen Zeitschrift einen Fall vor. Ein altes Röntgenkontrastmittel löst bei 15 von 10.000 Patienten eine schwere Reaktion aus. Ein neues wurde 167 Patienten gegeben, und keiner reagierte. Ist das neue sicherer? Das Beispiel nannten sie hypothetisch; die Frage war es nicht."),
      blocks: [
        { type: "hbars", max: 100, source: ["zero-hanley-1983"],
          label: x("Chance of seeing no reaction in 167 patients, by the true risk", "Gjasa për të mos parë asnjë reagim te 167 pacientë, sipas rrezikut të vërtetë", "Chance, bei 167 Patienten keine Reaktion zu sehen, nach wahrem Risiko"),
          items: [
            { k: x("Risk 1.5 in 1,000, as with the old one", "Rreziku 1,5 në 1.000, si te e vjetra", "Risiko 1,5 von 1.000, wie beim alten"), v: 78, n: pc(78) },
            { k: x("Risk 1 in 100, over six times higher", "Rreziku 1 në 100, mbi gjashtë herë më i lartë", "Risiko 1 von 100, über sechsmal höher"), v: 19, n: pc(19), alert: true },
            { k: x("Risk 4 in 100", "Rreziku 4 në 100", "Risiko 4 von 100"), v: 0.1, n: pcd("0.1") },
          ] },
        { type: "p", text: x(
          "If the new agent were exactly as risky as the old one, a clean record would still be the likely result. Even one six times worse would pass this test about one time in five. The authors' answer is a rule of thumb: when none of n patients shows the event, we can be 95% confident that its chance is at most three in n. Here that is 3 in 167, or 1.8%.",
          "Po të ishte e reja po aq e rrezikshme sa e vjetra, një bilanc i pastër do të ishte prapë rezultati i pritshëm. Edhe një gjashtë herë më e keqe do ta kalonte këtë provë rreth një herë në pesë. Përgjigjja e autorëve është një rregull i thjeshtë: kur asnjë nga n pacientë nuk e ka ngjarjen, mund të jemi 95% të sigurt se gjasa e saj është e shumta tre në n. Këtu, 3 në 167, pra 1,8%.",
          "Wäre das neue Mittel genauso riskant wie das alte, wäre eine saubere Bilanz trotzdem das wahrscheinliche Ergebnis. Selbst ein sechsmal schlechteres bestünde den Test etwa jedes fünfte Mal. Die Antwort der Autoren ist eine Faustregel: Zeigt keiner von n Patienten das Ereignis, liegt seine Wahrscheinlichkeit mit 95 % Konfidenz bei höchstens drei von n. Hier sind das 3 von 167, also 1,8 %.") },
        { type: "callout", reading: true, text: x(
          "A zero does not say “no risk”. It says: not worse than this, as far as we have looked.",
          "Zeroja nuk thotë „pa rrezik“. Thotë: jo më keq se kaq, me aq sa kemi parë.",
          "Eine Null sagt nicht „kein Risiko“. Sie sagt: nicht schlimmer als das, soweit wir geschaut haben.") },
      ],
      note: x(
        "Hanley & Lippman-Hand (1983), JAMA. The rule fits well when n is above 30; for smaller groups it is slightly too high (for 10 cases 30% instead of 26%). The authors say its origin is unknown to them. It assumes that every patient has the same chance and that cases do not depend on each other.",
        "Hanley & Lippman-Hand (1983), JAMA. Rregulli përputhet mirë kur n është mbi 30; për grupe më të vogla del pak më i lartë (për 10 raste 30% në vend të 26%). Autorët thonë se nuk ia dinë origjinën. Supozon se çdo pacient ka të njëjtën gjasë dhe se rastet nuk varen nga njëri-tjetri.",
        "Hanley & Lippman-Hand (1983), JAMA. Die Regel passt gut ab n über 30; bei kleineren Gruppen liegt sie etwas zu hoch (bei 10 Fällen 30 % statt 26 %). Ihr Ursprung ist den Autoren unbekannt. Sie setzt voraus, dass jeder Patient dieselbe Chance hat und die Fälle nicht voneinander abhängen."),
      source: ["zero-hanley-1983"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("A lucky year,", "Një vit me fat,", "Ein Glücksjahr,"), x("by headcount", "sipas numrit", "nach Größe")],
      lead: x(
        "In 2024 the EU counted 1,359 non-fatal accidents at work per 100,000 people employed, each with at least four days' absence. Take workplaces with exactly this average risk, neither better nor worse. How many of them would report a year with zero? The answer depends almost entirely on how many people work there.",
        "Më 2024, BE-ja numëroi 1.359 aksidente jo fatale në punë për 100.000 të punësuar, secili me të paktën katër ditë mungesë. Merr vende pune me saktësisht këtë rrezik mesatar, as më mirë e as më keq. Sa prej tyre do të raportonin një vit me zero? Përgjigjja varet pothuajse krejt nga sa njerëz punojnë aty.",
        "2024 zählte die EU 1.359 nicht tödliche Arbeitsunfälle je 100.000 Erwerbstätige, jeder mit mindestens vier Tagen Ausfall. Nehmen wir Betriebe mit genau diesem Durchschnittsrisiko, weder besser noch schlechter. Wie viele meldeten ein Jahr mit null? Die Antwort hängt fast ganz davon ab, wie viele Menschen dort arbeiten."),
      blocks: [
        { type: "columns", max: 100, height: 112, source: ["injury-eurostat-2026"],
          label: x("Chance of a year with no such accident at the EU average risk, by number of people", "Gjasa e një viti pa asnjë aksident të tillë me rrezikun mesatar të BE-së, sipas numrit të njerëzve", "Chance auf ein Jahr ohne solchen Unfall beim EU-Durchschnittsrisiko, nach Personenzahl"),
          items: [
            { k: x("10 people", "10 veta", "10 Pers."), v: 87, n: pc(87) },
            { k: x("50 people", "50 veta", "50 Pers."), v: 50, n: pc(50) },
            { k: x("100 people", "100 veta", "100 Pers."), v: 25, n: pc(25), alert: true },
            { k: x("250 people", "250 veta", "250 Pers."), v: 3, n: pc(3) },
            { k: x("500 people", "500 veta", "500 Pers."), v: 0.1, n: pcd("0.1") },
          ] },
        { type: "p", text: x(
          "With ten people, zero is the normal result and says almost nothing. With 100, one average workplace in four has a perfect year without doing anything special. With 500 it is a real signal: either the place is safer than average, or accidents are not being reported.",
          "Me dhjetë veta, zeroja është rezultati normal dhe nuk thotë pothuajse asgjë. Me 100, një në katër vende pune mesatare ka një vit të përsosur pa bërë asgjë të veçantë. Me 500 është sinjal i vërtetë: ose vendi është më i sigurt se mesatarja, ose aksidentet nuk raportohen.",
          "Bei zehn Personen ist die Null das normale Ergebnis und sagt fast nichts. Bei 100 hat jeder vierte durchschnittliche Betrieb ein perfektes Jahr, ohne etwas Besonderes zu tun. Bei 500 ist sie ein echtes Signal: Entweder ist der Betrieb sicherer als der Durchschnitt, oder Unfälle werden nicht gemeldet.") },
        { type: "callout", reading: true, text: x(
          "A prize for zero accidents, given to small teams, mostly rewards being small.",
          "Një çmim për zero aksidente, i dhënë ekipeve të vogla, shpërblen kryesisht të qenit i vogël.",
          "Ein Preis für null Unfälle belohnt bei kleinen Teams vor allem, dass sie klein sind.") },
      ],
      note: x(
        "The editors' calculation from the Eurostat rate (data extracted in September 2026): (1 − 0.01359) to the power of the number of people. It assumes that everyone has the same risk and accidents are independent; real risk differs widely by industry. Chance in small sites is the subject of No. 128 and of treatise volume 20, “The noisy number”.",
        "Llogaritje e redaksisë nga norma e Eurostat-it (të dhëna të nxjerra në shtator 2026): (1 − 0,01359) në fuqinë e numrit të njerëzve. Supozon se të gjithë kanë të njëjtin rrezik dhe se aksidentet janë të pavarura; rreziku i vërtetë ndryshon shumë sipas industrisë. Rasti në vendet e vogla është te Nr. 128 dhe te vëllimi 20 i traktatit.",
        "Berechnung der Redaktion aus der Eurostat-Quote (Datenstand September 2026): (1 − 0,01359) hoch Personenzahl. Sie nimmt gleiches Risiko für alle und unabhängige Unfälle an; das wahre Risiko schwankt stark nach Branche. Der Zufall in kleinen Betrieben ist Thema von Nr. 128 und von Band 20 der Abhandlung."),
      source: ["injury-eurostat-2026"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Three divided", "Tre pjesëtuar", "Drei geteilt"), x("by n", "me n", "durch n")],
      lead: x(
        "The rule needs one number, and it is one that many reports leave out: how many chances there were for something to go wrong. Count people for a year, orders, rooms, trips or checks. Divide three by it. The result is the worst rate that your zero still allows. Then compare that with the rate you were hoping to beat.",
        "Rregulli kërkon një numër të vetëm, pikërisht atë që mungon në shumë raporte: sa herë mund të kishte shkuar diçka keq. Numëro njerëz në vit, porosi, dhoma, udhëtime ose kontrolle. Pjesëto tre me të. Rezultati është norma më e keqe që zeroja jote e lë ende të mundur. Pastaj krahasoje me normën që shpresoje të kaloje.",
        "Die Regel braucht eine Zahl, und gerade die fehlt oft im Bericht: wie viele Gelegenheiten es gab, dass etwas schiefgeht. Zählen Sie Personen pro Jahr, Aufträge, Zimmer, Fahrten oder Prüfungen. Teilen Sie drei dadurch. Das Ergebnis ist die schlechteste Quote, die Ihre Null noch zulässt. Vergleichen Sie sie mit der, die Sie unterbieten wollten."),
      blocks: [
        { type: "hbars", max: 7, source: ["zero-hanley-1983"],
          label: x("Highest rate that a zero still allows, cases per 100, by how much was checked", "Norma më e lartë që zeroja lë ende të mundur, raste për 100, sipas sa u kontrollua", "Höchste Quote, die eine Null noch zulässt, Fälle je 100, nach Umfang der Prüfung"),
          items: [
            { k: x("No case in 50", "Asnjë rast në 50", "Kein Fall bei 50"), v: 6, n: "6", alert: true },
            { k: x("No case in 100", "Asnjë rast në 100", "Kein Fall bei 100"), v: 3, n: "3" },
            { k: x("No case in 300", "Asnjë rast në 300", "Kein Fall bei 300"), v: 1, n: "1" },
            { k: x("No case in 3,000", "Asnjë rast në 3.000", "Kein Fall bei 3.000"), v: 0.1, n: dec("0.1") },
          ] },
        { type: "p", text: x(
          "How long must a zero last to show that a workplace of average size is safer than the EU average? It has to cover about 221 person-years: 100 people for just over two years. For fatal accidents, 1.65 per 100,000 in 2024, the same 100 people would need some 1,800 years. No single workplace can prove that with a count of deaths.",
          "Sa duhet të zgjasë një zero që të tregojë se një vend pune është më i sigurt se mesatarja e BE-së? Duhet të mbulojë rreth 221 vite-njerëz: 100 veta për pak më shumë se dy vjet. Për aksidentet fatale, 1,65 për 100.000 më 2024, po ata 100 veta do të kishin nevojë për rreth 1.800 vjet. Asnjë vend pune i vetëm nuk e vërteton dot këtë duke numëruar vdekjet.",
          "Wie lange muss eine Null halten, um zu zeigen, dass ein Betrieb sicherer ist als der EU-Durchschnitt? Sie muss rund 221 Personenjahre umfassen: 100 Personen gut zwei Jahre lang. Bei tödlichen Unfällen, 1,65 je 100.000 im Jahr 2024, bräuchten dieselben 100 Personen rund 1.800 Jahre. Kein einzelner Betrieb kann das mit der Zahl der Toten beweisen.") },
        { type: "callout", reading: true, text: x(
          "The rarer and worse the event, the less a zero tells you. For those, check the barriers, not the count.",
          "Sa më e rrallë dhe më e rëndë ngjarja, aq më pak thotë zeroja. Aty kontrollo mbrojtjet, jo numrin.",
          "Je seltener und schlimmer das Ereignis, desto weniger sagt die Null. Dann die Schutzmaßnahmen prüfen, nicht die Zahl.") },
      ],
      note: x(
        "The rule is from Hanley & Lippman-Hand (1983); the bars are three divided by n. The person-years are the editors' calculation from Eurostat's rates for 2024: 3 ÷ 0.01359 and 3 ÷ 0.0000165, with the same assumptions as on the page before.",
        "Rregulli është i Hanley & Lippman-Hand (1983); shiritat janë tre pjesëtuar me n. Vitet-njerëz janë llogaritje e redaksisë nga normat e Eurostat-it për 2024: 3 ÷ 0,01359 dhe 3 ÷ 0,0000165, me të njëjtat supozime si në faqen para kësaj.",
        "Die Regel stammt von Hanley & Lippman-Hand (1983); die Balken sind drei geteilt durch n. Die Personenjahre sind eine Berechnung der Redaktion aus den Eurostat-Quoten für 2024: 3 ÷ 0,01359 und 3 ÷ 0,0000165, mit denselben Annahmen wie auf der Seite davor."),
      source: ["zero-hanley-1983", "injury-eurostat-2026"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Why a zero", "Pse na bind", "Warum die Null"), x("convinces us", "zeroja", "überzeugt")],
      lead: x(
        "Hanley and Lippman-Hand noticed that a zero “often seems to have a qualitative impact far in excess of its quantitative meaning”. They offer reasons: we look at the count and forget what it is out of, and when something possible has not happened yet, we tend to expect that it cannot. A clean record feels like proof.",
        "Hanley dhe Lippman-Hand vunë re se zeroja shpesh duket sikur ka një peshë shumë më të madhe sesa thotë vlera e saj. Ata japin disa arsye: shohim numrin dhe harrojmë nga sa është, dhe kur diçka e mundur ende nuk ka ndodhur, priremi të presim që nuk ndodh dot. Një bilanc i pastër na duket si provë.",
        "Hanley und Lippman-Hand bemerkten, dass die Null oft weit stärker wirkt, als ihr Zahlenwert hergibt. Sie nennen Gründe: Wir sehen die Anzahl und vergessen, worauf sie sich bezieht. Und wenn etwas Mögliches noch nicht geschehen ist, neigen wir zu der Erwartung, dass es nicht geschehen kann. Eine saubere Bilanz fühlt sich wie ein Beweis an."),
      blocks: [
        { type: "p", text: x(
          "Drug regulators wrote the caution into their rules. The international guideline E1 of 1994 accepts 100 patients treated for at least a year as part of the evidence. If none has a serious reaction, it says, that can give reasonable assurance that the true yearly rate is no greater than 3%. Not zero: 3%. Rare reactions, below 1 in 1,000, the trials are not expected to pin down.",
          "Rregullatorët e barnave e futën këtë kujdes në rregulla. Udhëzuesi ndërkombëtar E1 i vitit 1994 pranon si pjesë të provave 100 pacientë të trajtuar për të paktën një vit. Nëse asnjë nuk ka reagim të rëndë, thotë ai, kjo mund të japë siguri të arsyeshme se norma e vërtetë vjetore nuk është më e madhe se 3%. Jo zero: 3%. Reagimet e rralla, nën 1 në 1.000, nuk pritet t'i përcaktojnë provat.",
          "Die Arzneimittelbehörden schrieben die Vorsicht in ihre Regeln. Die internationale Leitlinie E1 von 1994 lässt 100 mindestens ein Jahr lang behandelte Patienten als Teil der Belege gelten. Hat keiner eine schwere Reaktion, könne das hinreichende Sicherheit geben, dass die wahre Jahresrate nicht über 3 % liegt. Nicht null: 3 %. Seltene Reaktionen, unter 1 von 1.000, müssen die Studien nicht erfassen.") },
        { type: "p", text: x(
          "And if you need one best guess? Chen and McGee (2008) went back to the 167 patients. Zero itself, they say, is not an accurate estimate. Depending on what one assumes before looking, the estimate ran from 0.02% to 0.6%, some 27 times apart. With no cases, what you believed beforehand does most of the work.",
          "Po nëse të duhet një vlerësim i vetëm? Chen dhe McGee (2008) iu kthyen 167 pacientëve. Vetë zeroja, thonë ata, nuk është vlerësim i saktë. Sipas asaj që supozon para se të shohësh, vlerësimi shkonte nga 0,02% deri në 0,6%, rreth 27 herë larg njëri-tjetrit. Kur nuk ka raste, punën më të madhe e bën ajo që besoje që më parë.",
          "Und wenn man einen einzigen Schätzwert braucht? Chen und McGee (2008) griffen die 167 Patienten wieder auf. Die Null selbst, sagen sie, ist kein genauer Schätzwert. Je nachdem, was man vorher annimmt, reichte die Schätzung von 0,02 % bis 0,6 %, rund das 27-Fache. Ohne Fälle leistet das, was man vorher glaubte, die meiste Arbeit.") },
        { type: "callout", reading: true, text: x(
          "Someone who trusts the site will read a zero as proof; someone who does not will read it as silence. The zero cannot settle it.",
          "Kush i beson vendit të punës e lexon zeron si provë; kush nuk i beson, si heshtje. Zeroja nuk e zgjidh dot këtë.",
          "Wer dem Standort vertraut, liest die Null als Beweis; wer nicht, liest sie als Schweigen. Die Null kann das nicht klären.") },
      ],
      note: x(
        "ICH guideline E1, step 4 version of 27 October 1994; it covers long-term drugs for conditions that are not life-threatening. Chen & McGee, Journal of Data Science: 0.00022 and 0.0059 are the lowest and highest of the averages they give for 0 of 167. How chance and regression to the mean fool managers is in No. 82 and treatise volume 20.",
        "Udhëzuesi ICH E1, versioni i hapit 4, 27 tetor 1994; vlen për barna afatgjata kundër gjendjeve që nuk rrezikojnë jetën. Chen & McGee, Journal of Data Science: 0,00022 dhe 0,0059 janë më e ulëta dhe më e larta nga mesataret që japin për 0 nga 167. Si i gënjen rasti menaxherët është te Nr. 82 dhe te vëllimi 20 i traktatit.",
        "ICH-Leitlinie E1, Fassung der Stufe 4 vom 27. Oktober 1994; sie gilt für Langzeitmittel gegen nicht lebensbedrohliche Leiden. Chen & McGee, Journal of Data Science: 0,00022 und 0,0059 sind der niedrigste und der höchste ihrer Mittelwerte für 0 von 167. Wie der Zufall Führungskräfte täuscht, steht in Nr. 82 und in Band 20 der Abhandlung."),
      source: ["zero-hanley-1983", "zero-ich-e1-1994", "zero-chen-2008"],
    },
    {
      id: "measure", more: "when-nothing-goes-wrong",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("A zero with", "Një zero", "Eine Null"), x("its denominator", "me emëruesin e vet", "mit ihrem Nenner")],
      lead: x(
        "Before a zero is evidence of anything, one more question needs an answer: would we have known? Eurostat says that particularly low rates of non-fatal accidents may reflect under-reporting, while a fatal accident is much harder to leave unreported. A zero can mean that nothing happened, or that nobody said so.",
        "Para se zeroja të jetë provë e diçkaje, duhet përgjigje për një pyetje tjetër: a do ta kishim marrë vesh? Eurostat thotë se normat veçanërisht të ulëta të aksidenteve jo fatale mund të vijnë nga nënraportimi, ndërsa një aksident fatal vështirë se mbetet pa u raportuar. Zeroja mund të thotë se nuk ndodhi asgjë, ose se nuk e tha askush.",
        "Bevor eine Null etwas belegt, ist noch eine Frage zu klären: Hätten wir es erfahren? Eurostat schreibt, dass besonders niedrige Quoten nicht tödlicher Unfälle auf Untererfassung hindeuten können, während sich ein tödlicher Unfall viel schwerer verschweigen lässt. Eine Null kann heißen, dass nichts geschah, oder dass niemand etwas sagte."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Out of how many", "Nga sa", "Von wie vielen"), p: x("person-years, orders, rooms or checks; the zero never stands alone", "vite-njerëz, porosi, dhoma ose kontrolle; zeroja nuk rri kurrë vetëm", "Personenjahre, Aufträge, Zimmer oder Prüfungen; die Null steht nie allein") },
          { h: x("What it still allows", "Çfarë lë ende të mundur", "Was sie noch zulässt"), p: x("three divided by that number, written beside the zero", "tre pjesëtuar me atë numër, i shkruar pranë zeros", "drei geteilt durch diese Zahl, neben die Null geschrieben") },
          { h: x("What we expected", "Çfarë prisnim", "Was zu erwarten war"), p: x("last year's rate times this year's volume; if that gives one case, a zero is no surprise", "norma e vitit të kaluar herë vëllimin e këtij viti; po doli një rast, zeroja nuk është e papritur", "Vorjahresquote mal Menge dieses Jahres; ergibt das einen Fall, überrascht die Null nicht") },
          { h: x("Would we have seen it", "A do ta kishim parë", "Hätten wir es gesehen"), p: x("near misses, first aid and concerns in the same period; if these are zero too, look again", "near miss-e, ndihma të para dhe shqetësime në të njëjtën periudhë; nëse janë zero edhe ato, shiko prapë", "Beinaheunfälle, Erste Hilfe und Hinweise im selben Zeitraum; sind auch sie null, noch einmal hinsehen") },
        ] },
        { type: "example", label: x("Hypothetical example, one line in a report", "Shembull hipotetik, një rresht në raport", "Hypothetisches Beispiel, eine Zeile im Bericht"), rows: [
          { k: x("Before", "Para", "Vorher"), v: x("Accidents: 0. A great year.", "Aksidente: 0. Vit i shkëlqyer.", "Unfälle: 0. Ein großartiges Jahr.") },
          { k: x("After", "Pas", "Nachher"), v: x("0 among 60 people; still allows up to 5 in 100 a year. Near misses reported: 14.", "0 te 60 veta; lë ende të mundur deri në 5 në 100 në vit. Near miss-e të raportuara: 14.", "0 bei 60 Personen; lässt noch bis zu 5 von 100 im Jahr zu. Gemeldete Beinaheunfälle: 14.") },
        ] },
        { type: "callout", reading: true, text: x(
          "A zero beside many reported near misses is worth more than a zero beside none.",
          "Një zero pranë shumë near miss-eve të raportuara vlen më shumë se një zero pranë asnjë.",
          "Eine Null neben vielen gemeldeten Beinaheunfällen ist mehr wert als eine Null neben keinem.") },
      ],
      note: x(
        "The four rows and the example are the editors'; the site and its figures are invented (3 ÷ 60 = 5 in 100). The under-reporting point is Eurostat's, “Accidents at work statistics”, read in September 2026 data. How rates are built is in No. 87, near misses in No. 63, control charts in No. 25.",
        "Katër rreshtat dhe shembulli janë të redaksisë; vendi dhe shifrat e tij janë të shpikura (3 ÷ 60 = 5 në 100). Vërejtja për nënraportimin është e Eurostat-it, me të dhënat e shtatorit 2026. Si ndërtohen normat është te Nr. 87, near miss-et te Nr. 63, grafikët e kontrollit te Nr. 25.",
        "Die vier Zeilen und das Beispiel stammen von der Redaktion; der Betrieb und seine Zahlen sind erfunden (3 ÷ 60 = 5 von 100). Der Hinweis auf Untererfassung stammt von Eurostat, Datenstand September 2026. Wie Quoten entstehen, steht in Nr. 87, Beinaheunfälle in Nr. 63, Regelkarten in Nr. 25."),
      source: ["injury-eurostat-2026"],
    },
    {
      id: "tool", tool: "/tools/safety-cross/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The zero", "Karta", "Die Karte"), x("card", "e zeros", "zur Null")],
      lead: x(
        "The Safety Cross logs accidents, first aid, near misses, unsafe conditions and positive observations by day, and shows the days since the last accident next to the reports. With the hours worked it also works out the rates. It does not judge a zero. That is what this card is for: one per zero, before it goes into a report.",
        "Safety Cross i regjistron sipas ditës aksidentet, ndihmën e parë, near miss-et, kushtet e pasigurta dhe vëzhgimet pozitive, dhe tregon ditët nga aksidenti i fundit krahas raportimeve. Me orët e punuara llogarit edhe normat. Zeron nuk e gjykon. Për këtë është karta: një për çdo zero, para se të hyjë në raport.",
        "Das Safety Cross erfasst Unfälle, Erste Hilfe, Beinaheunfälle, unsichere Zustände und positive Beobachtungen nach Tag und zeigt die Tage seit dem letzten Unfall neben den Meldungen. Mit den Arbeitsstunden berechnet es auch die Quoten. Eine Null beurteilt es nicht. Dafür ist diese Karte da: eine je Null, bevor sie in den Bericht geht."),
      blocks: [
        { type: "form", items: [
          { h: x("Zero what", "Zero çfarë", "Null wovon"), hint: x("the event, with its definition; what does not count", "ngjarja, me përkufizimin e saj; çfarë nuk numërohet", "das Ereignis, mit Definition; was nicht zählt") },
          { h: x("Over what", "Mbi çfarë", "Worüber"), hint: x("period, and people, hours, orders or checks", "periudha, dhe njerëz, orë, porosi ose kontrolle", "Zeitraum, und Personen, Stunden, Aufträge oder Prüfungen") },
          { h: x("Still possible", "Ende e mundur", "Noch möglich"), hint: x("3 ÷ that number", "3 ÷ atë numër", "3 ÷ diese Zahl") },
          { h: x("Expected anyway", "Çfarë pritej gjithsesi", "Ohnehin zu erwarten"), hint: x("how many cases at last year's rate", "sa raste me normën e vitit të kaluar", "wie viele Fälle bei der Vorjahresquote") },
          { h: x("Signs of silence", "Shenja heshtjeje", "Zeichen des Schweigens"), hint: x("near misses and concerns reported; who has not reported anything", "near miss-e dhe shqetësime të raportuara; cila zonë nuk ka raportuar asgjë", "gemeldete Beinaheunfälle und Hinweise; welcher Bereich nichts gemeldet hat") },
          { h: x("The sentence for the report", "Fjalia për raportin", "Der Satz für den Bericht"), hint: x("“None among …; this still allows up to …”", "„Asnjë te …; kjo lë ende të mundur deri në …“", "„Keiner bei …; das lässt noch bis zu … zu“") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, not tested; the rule in it is Hanley & Lippman-Hand's (1983). It works for any count that came out as zero: complaints, damage, errors in an audit. A zero after a change proves the change no better than any other zero. Safety duties apply whatever the count says.",
        "Karta është propozim i redaksisë, e paprovuar; rregulli në të është i Hanley & Lippman-Hand (1983). Vlen për çdo numërim që doli zero: ankesa, dëmtime, gabime në një auditim. Zeroja pas një ndryshimi nuk e vërteton ndryshimin më mirë se çdo zero tjetër. Detyrimet e sigurisë vlejnë, çfarëdo që të thotë numri.",
        "Die Karte ist ein Vorschlag der Redaktion, nicht geprüft; die Regel darin stammt von Hanley & Lippman-Hand (1983). Sie passt zu jeder Zählung, die null ergab: Beschwerden, Schäden, Fehler im Audit. Eine Null nach einer Änderung beweist die Änderung nicht besser als jede andere Null. Pflichten zur Arbeitssicherheit gelten, was auch immer die Zahl sagt."),
      source: ["zero-hanley-1983"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
