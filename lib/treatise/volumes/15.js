// Operational treatise, Volume 15: The revolving door, why operations lose people before the work can learn from them.
// Block: Operations. Facts and their sources: docs/revista/traktati-operacional.md. The research is the literature on
// employee turnover and newcomer adjustment: Lee & Mitchell 1994, Mitchell et al. 2001, Shaw, Gupta & Delery 2005,
// Allen 2006, Bauer et al. 2007, Ton & Huckman 2008, Allen, Bryant & Vardaman 2010, Hancock et al. 2013, Heavey,
// Holwerda & Hausknecht 2013 and Hom et al. 2017, with Gallup's study of voluntary leavers (2024), the BLS survey of
// the jobs of people born 1957–1964 (2025) and Microsoft's buddy pilot (Klinghoffer et al. 2019). Five of these were
// checked for earlier issues of the Management Review (No. 14, turnover; No. 24, onboarding) and keep their notes on
// what was read; the eight new ones were checked at their DOI and their abstracts. There is no PDF of the author for
// this volume: it was written for the site in the three languages, on the plan of the volumes before it. Six chapters
// in the three layers; three charts, all sourced. Every scene is constructed and says so; no turnover figure of any
// employer is used.
import { x } from "../common.js";

export default {
  number: 15,
  numeral: "XV",
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The revolving door:", "Dera rrotulluese:", "Die Drehtür:"), x("why operations lose people before the work can learn from them", "pse operacionet i humbasin njerëzit para se puna të mësojë prej tyre", "warum der Betrieb Menschen verliert, bevor die Arbeit von ihnen lernen kann")],
  sub: x(
    "Six chapters on leaving, the first weeks, staying, the cost of turnover, standards that survive departures and retention by design.",
    "Gjashtë kapituj për largimin, javët e para, qëndrimin, koston e largimeve, standardet që u mbijetojnë largimeve dhe mbajtjen e njerëzve me dizajn.",
    "Sechs Kapitel über Weggehen, die ersten Wochen, Bleiben, die Kosten der Fluktuation, Standards, die Abgänge überstehen, und Bindung durch Gestaltung."),
  seo: x(
    "The revolving door, an operational treatise: turnover in operations, from Mitchell, Bauer and Ton to the Retention Risk Card.",
    "Dera rrotulluese, traktat operacional: largimet në operacione, nga Mitchell, Bauer e Ton te Karta e rrezikut të largimit.",
    "Die Drehtür, operativer Traktat: Fluktuation im Betrieb, von Mitchell, Bauer und Ton zur Karte des Abwanderungsrisikos."),
  feature: x(
    "Volume 15 asks why so many people leave operations before the work has learned anything from them, and what a manager can change. Its six chapters move from a new hire who leaves in week three, a first week nobody planned, a veteran who stays, a peak run with newcomers and a standard that holds when people go, to Lee and Mitchell, Gallup, Bauer, Allen, Mitchell, Heavey, Hancock, Shaw, Ton and Huckman, and end with retention designed as part of operations, the Retention Risk Card and a 30/60/90-day review.",
    "Vëllimi 15 pyet pse kaq shumë njerëz largohen nga operacionet para se puna të ketë mësuar diçka prej tyre, dhe çfarë mund të ndryshojë një drejtues. Gjashtë kapitujt e tij shkojnë nga një i punësuar i ri që ikën në javën e tretë, një javë e parë që askush nuk e planifikoi, një veteran që qëndron, një ditë pik me të ardhur të rinj dhe një standard që mban kur njerëzit ikin, te Lee e Mitchell, Gallup, Bauer, Allen, Mitchell, Heavey, Hancock, Shaw, Ton e Huckman, dhe mbyllen me mbajtjen e njerëzve të projektuar si pjesë e operacioneve, Kartën e rrezikut të largimit dhe një rishikim 30/60/90-ditor.",
    "Band 15 fragt, warum so viele Menschen den Betrieb verlassen, bevor die Arbeit etwas von ihnen gelernt hat, und was eine Führungskraft ändern kann. Seine sechs Kapitel führen von einer Neueinstellung, die in Woche drei geht, einer ersten Woche, die niemand geplant hat, einem Erfahrenen, der bleibt, einem Spitzentag mit Neuen und einem Standard, der hält, wenn Menschen gehen, zu Lee und Mitchell, Gallup, Bauer, Allen, Mitchell, Heavey, Hancock, Shaw, Ton und Huckman und enden mit Bindung als Teil des Betriebs, der Karte des Abwanderungsrisikos und einer 30/60/90-Tage-Prüfung."),
  figure: { n: "42%", by: x("Gallup 2024, voluntary leavers in the United States", "Gallup 2024, të larguar vullnetarisht në SHBA", "Gallup 2024, freiwillig Ausgeschiedene in den USA"), t: x(
    "of 717 people who had left an employer voluntarily said their manager or organisation could have done something to prevent them from leaving.",
    "nga 717 veta që ishin larguar vullnetarisht nga një punëdhënës thanë se menaxheri ose organizata mund të kishte bërë diçka që të mos largoheshin.",
    "von 717 Menschen, die einen Arbeitgeber freiwillig verlassen hatten, sagten, ihre Führungskraft oder Organisation hätte etwas tun können, um das zu verhindern.") },
  teasers: [
    { page: "i-scene", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The person who left in week three", "Personi që iku në javën e tretë", "Die Person, die in Woche drei ging") },
    { page: "iv-concept", kicker: x("The evidence", "Prova", "Der Beleg"),
      title: x("Where turnover hurts performance most", "Ku i dëmton më shumë largimet performancës", "Wo Fluktuation der Leistung am meisten schadet") },
    { page: "tool", kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: x("The Retention Risk Card", "Karta e rrezikut të largimit", "Die Karte des Abwanderungsrisikos") },
  ],
  contract: [
    { h: x("Attention", "Vëmendja", "Aufmerksamkeit"), p: x("Talk with people before they decide to leave.", "Fol me njerëzit para se të vendosin të ikin.", "Mit Menschen sprechen, bevor sie entscheiden zu gehen.") },
    { h: x("Readiness", "Gatishmëria", "Bereitschaft"), p: x("Plan the first weeks as carefully as the first shift.", "Planifiko javët e para me aq kujdes sa turnin e parë.", "Die ersten Wochen so sorgfältig planen wie die erste Schicht.") },
    { h: x("Resilience", "Qëndrueshmëria", "Widerstandskraft"), p: x("Build work that holds when someone goes.", "Ndërto punë që mban kur dikush ikën.", "Arbeit bauen, die hält, wenn jemand geht.") },
  ],
  sources: ["turnover-lee-mitchell-1994", "mitchell-2001", "turnover-shaw-2005", "turnover-allen-2006", "bauer-2007", "turnover-ton-huckman-2008", "turnover-allen-2010", "turnover-hancock-2013", "turnover-heavey-2013", "turnover-hom-2017", "klinghoffer-2019", "gallup-turnover-2024", "bls-nlsy79-2025"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      title: [x("The people who", "Njerëzit që", "Die Menschen, die"), x("keep leaving", "vazhdojnë të ikin", "immer wieder gehen")],
      why: x(
        "In many operations, the most expensive process is the one nobody maps: people arriving, half-learning the work and leaving.",
        "Në shumë operacione, procesi më i shtrenjtë është ai që askush nuk e harton: njerëz që vijnë, e mësojnë punën përgjysmë dhe ikin.",
        "In vielen Betrieben ist der teuerste Prozess der, den niemand abbildet: Menschen kommen, lernen die Arbeit halb und gehen."),
      body: x(
        "Hotels, warehouses and delivery stations depend on people who learn a demanding job quickly, often at night, at weekends or under peak pressure. Many leave within months. Each departure takes knowledge, relationships and confidence with it, and each new arrival needs time and attention that the busiest colleagues must give. Managers usually see turnover as an HR statistic or a labour-market problem beyond their control. Some of it is. Research over a century shows that part of it is not: people leave along different paths, the first weeks shape whether they stay, the ties that keep people are built at work, and the damage turnover does to performance depends on how the work is organised. The author's experience includes new-driver ramp-up in last-mile operations, training material for hotel front office and night audit, and leading teams of different languages. Those are confirmed settings; this volume uses no employer's turnover figures and attributes no departure to any manager. Its scenes are constructed and labelled. The question it asks is practical: what can an operations manager do this month so that fewer good people leave before the work has learned from them, and so that the work survives when they do?",
        "Hotelet, magazinat dhe stacionet e dorëzimit varen nga njerëz që e mësojnë shpejt një punë të vështirë, shpesh natën, në fundjavë ose nën presionin e ditëve pik. Shumë prej tyre ikin brenda pak muajsh. Çdo largim merr me vete njohuri, marrëdhënie dhe siguri, dhe çdo i ardhur i ri ka nevojë për kohë dhe vëmendje që duhet t'ia japin kolegët më të ngarkuar. Drejtuesit zakonisht i shohin largimet si statistikë të burimeve njerëzore ose si problem të tregut të punës jashtë kontrollit të tyre. Një pjesë është e tillë. Kërkimi i një shekulli tregon se një pjesë tjetër nuk është: njerëzit ikin nëpër rrugë të ndryshme, javët e para formësojnë nëse qëndrojnë, lidhjet që i mbajnë njerëzit ndërtohen në punë, dhe dëmi që u bëjnë largimet performancës varet nga mënyra si është organizuar puna. Përvoja e autorit përfshin përgatitjen e shoferëve të rinj në operacionet last-mile, materialet e trajnimit për front office-in dhe auditin e natës në hotel, dhe drejtimin e ekipeve me gjuhë të ndryshme. Këto janë mjedise të konfirmuara; ky vëllim nuk përdor shifra largimesh të ndonjë punëdhënësi dhe nuk ia atribuon asnjë largim ndonjë menaxheri. Skenat e tij janë të ndërtuara dhe të shënuara. Pyetja që bën është praktike: çfarë mund të bëjë një drejtues operacionesh këtë muaj që më pak njerëz të mirë të ikin para se puna të ketë mësuar prej tyre, dhe që puna t'u mbijetojë kur ikin?",
        "Hotels, Lager und Zustellstationen hängen von Menschen ab, die eine anspruchsvolle Arbeit schnell lernen, oft nachts, am Wochenende oder unter Spitzendruck. Viele gehen nach wenigen Monaten. Jeder Abgang nimmt Wissen, Beziehungen und Sicherheit mit, und jede Neueinstellung braucht Zeit und Aufmerksamkeit, die die am stärksten belasteten Kollegen aufbringen müssen. Führungskräfte sehen Fluktuation meist als Personalkennzahl oder als Arbeitsmarktproblem außerhalb ihrer Kontrolle. Ein Teil ist es. Ein Jahrhundert Forschung zeigt, dass ein anderer Teil es nicht ist: Menschen gehen auf verschiedenen Wegen, die ersten Wochen prägen, ob sie bleiben, die Bindungen, die halten, entstehen bei der Arbeit, und der Schaden der Fluktuation für die Leistung hängt davon ab, wie die Arbeit organisiert ist. Die Erfahrung des Autors umfasst die Einarbeitung neuer Fahrer im Last-Mile-Betrieb, Schulungsmaterial für Hotel-Front-Office und Night Audit sowie die Führung mehrsprachiger Teams. Das sind bestätigte Umfelder; dieser Band nutzt keine Fluktuationszahlen eines Arbeitgebers und schreibt keinen Abgang einer Führungskraft zu. Seine Szenen sind konstruiert und gekennzeichnet. Seine Frage ist praktisch: Was kann eine Betriebsleitung in diesem Monat tun, damit weniger gute Menschen gehen, bevor die Arbeit von ihnen gelernt hat, und damit die Arbeit ihren Abgang übersteht?"),
    },
    { id: "contents", type: "contents" },
    {
      id: "note",
      kicker: x("Editorial method", "Metoda editoriale", "Redaktionelle Methode"),
      title: [x("Narrative, science,", "Rrëfim, shkencë,", "Erzählung, Wissenschaft,"), x("operational protocol", "protokoll operativ", "operatives Protokoll")],
      lead: x(
        "A story of one departure can show a mechanism. It cannot show how often that mechanism operates.",
        "Historia e një largimi mund të tregojë një mekanizëm. Nuk mund të tregojë sa shpesh vepron ai mekanizëm.",
        "Die Geschichte eines Abgangs kann einen Mechanismus zeigen. Wie oft er wirkt, kann sie nicht zeigen."),
      blocks: [
        { type: "p", text: x(
          "Three kinds of evidence are kept apart in this volume. First, the author's confirmed work with new drivers, hotel training material and multilingual teams gives realistic settings; it does not provide turnover rates, exit reasons or the measured effect of any practice. Second, the research ranges from theory and single-organisation studies to meta-analyses of dozens of studies and national surveys. Many turnover studies are correlational: they show that something travels with leaving or staying, not always that it causes it. Most samples are American, and a finding from retail stores or financial services is a prompt for a question in a hotel or a station, not an estimate. Third, every scene is constructed and labelled, and the protocols and the Retention Risk Card are editorial proposals. Retention conversations involve personal information: they need clear purpose, consent where required, data protection and, in Germany, attention to the role of the works council. This volume is not HR or legal advice.",
          "Në këtë vëllim mbahen të ndara tri lloje provash. E para, puna e konfirmuar e autorit me shoferë të rinj, me materiale trajnimi në hotel dhe me ekipe shumëgjuhëshe jep mjedise të besueshme; nuk jep norma largimesh, arsye largimi ose efektin e matur të ndonjë praktike. E dyta, kërkimi shkon nga teoria dhe studimet në një organizatë të vetme te meta-analizat e dhjetëra studimeve dhe anketat kombëtare. Shumë studime për largimet janë korrelacionale: tregojnë se diçka shkon bashkë me largimin ose qëndrimin, jo gjithmonë se e shkakton. Shumica e mostrave janë amerikane, dhe një gjetje nga dyqanet e shitjes me pakicë ose nga shërbimet financiare është shtysë për një pyetje në një hotel ose në një stacion, jo vlerësim. E treta, çdo skenë është e ndërtuar dhe e shënuar, ndërsa protokollet dhe Karta e rrezikut të largimit janë propozime të redaksisë. Bisedat për mbajtjen e njerëzve prekin informacion personal: kërkojnë qëllim të qartë, pëlqim kur kërkohet, mbrojtje të të dhënave dhe, në Gjermani, kujdes për rolin e këshillit të punonjësve. Ky vëllim nuk është këshillë për burimet njerëzore ose këshillë ligjore.",
          "In diesem Band werden drei Arten von Belegen getrennt. Erstens liefert die bestätigte Arbeit des Autors mit neuen Fahrern, Hotelschulungsmaterial und mehrsprachigen Teams realistische Umfelder; sie liefert keine Fluktuationsraten, keine Abgangsgründe und keinen gemessenen Effekt einer Praxis. Zweitens reicht die Forschung von Theorie und Studien in einer einzelnen Organisation bis zu Metaanalysen Dutzender Studien und nationalen Erhebungen. Viele Fluktuationsstudien sind korrelativ: Sie zeigen, dass etwas mit Gehen oder Bleiben einhergeht, nicht immer, dass es es verursacht. Die meisten Stichproben sind amerikanisch, und ein Befund aus Einzelhandelsfilialen oder Finanzdienstleistungen ist ein Anstoß für eine Frage in einem Hotel oder einer Station, keine Schätzung. Drittens ist jede Szene konstruiert und gekennzeichnet, und die Protokolle und die Karte des Abwanderungsrisikos sind redaktionelle Vorschläge. Bindungsgespräche berühren persönliche Informationen: Sie brauchen einen klaren Zweck, wo nötig Einwilligung, Datenschutz und in Deutschland Aufmerksamkeit für die Rolle des Betriebsrats. Dieser Band ist keine Personal- oder Rechtsberatung.") },
        { type: "cards", cols: 3, items: [
          { h: x("Fact · career context", "Fakt · sfondi i punës", "Fakt · beruflicher Hintergrund"), p: x("New-driver ramp-up; hotel training; multilingual teams.", "Përgatitja e shoferëve të rinj; trajnim në hotel; ekipe shumëgjuhëshe.", "Einarbeitung neuer Fahrer; Hotelschulung; mehrsprachige Teams.") },
          { h: x("Research · published study", "Kërkim · studim i botuar", "Forschung · veröffentlichte Studie"), p: x("Sample, method and whether it shows cause.", "Mostra, metoda dhe nëse tregon shkak.", "Stichprobe, Methode und ob sie Ursache zeigt.") },
          { h: x("Proposal · field design", "Propozim · dizajn në terren", "Vorschlag · Feldgestaltung"), p: x("Test locally, with privacy and consent.", "Provoje në vend, me privatësi dhe pëlqim.", "Lokal testen, mit Datenschutz und Einwilligung.") },
        ] },
        { type: "callout", reading: true, text: x(
          "Turnover is a result. The useful questions are about the work that produced it.",
          "Largimi është rezultat. Pyetjet e dobishme janë për punën që e prodhoi.",
          "Fluktuation ist ein Ergebnis. Die nützlichen Fragen betreffen die Arbeit, die sie hervorgebracht hat.") },
      ],
      note: x(
        "Research orientation: Hom, Lee, Shaw and Hausknecht (2017); Heavey, Holwerda and Hausknecht (2013); Hancock et al. (2013). No employer data are used.",
        "Orientimi i kërkimit: Hom, Lee, Shaw dhe Hausknecht (2017); Heavey, Holwerda dhe Hausknecht (2013); Hancock et al. (2013). Nuk përdoren të dhëna të ndonjë punëdhënësi.",
        "Forschungsorientierung: Hom, Lee, Shaw und Hausknecht (2017); Heavey, Holwerda und Hausknecht (2013); Hancock et al. (2013). Es werden keine Arbeitgeberdaten verwendet."),
      source: ["turnover-hom-2017", "turnover-heavey-2013", "turnover-hancock-2013"],
    },
    {
      id: "ch-i", type: "chapter", numeral: "I",
      title: x("The decision to leave", "Vendimi për të ikur", "Die Entscheidung zu gehen"),
      pages: [
        {
          id: "i-scene", layer: "scene", more: "the-first-30-days",
          title: [x("The person who left", "Personi që iku", "Die Person, die"), x("in week three", "në javën e tretë", "in Woche drei ging")],
          lead: x(
            "The exit form said personal reasons. The reasons began on the first day.",
            "Formulari i largimit thoshte arsye personale. Arsyet nisën ditën e parë.",
            "Im Austrittsformular stand persönliche Gründe. Die Gründe begannen am ersten Tag."),
          blocks: [
            { type: "flag", text: x("Composite hotel scene, hypothetical, not a documented case", "Skenë e përbërë hoteli, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Hotelszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A new receptionist starts on a Monday. She is friendly, quick with the system and keen to learn the night shift. On the first day her colleague is covering two roles and shows her the basics between guests. On the third day she works a late shift alone for two hours and handles a billing question she was never shown. In the second week nobody asks how it is going; the manager is busy with an inspection. On the Friday of the third week she sends a short message: she has found something closer to home. The exit form records personal reasons. The team is disappointed but not surprised. They say she was not really committed, and the vacancy goes back on the job board.",
              "Një recepsioniste e re nis punë të hënën. Është e afrueshme, e shpejtë me sistemin dhe e gatshme ta mësojë turnin e natës. Ditën e parë kolegia e saj mbulon dy role dhe ia tregon bazat mes mysafirëve. Ditën e tretë ajo punon vetëm për dy orë në turnin e vonë dhe merret me një pyetje faturimi që nuk ia kishte treguar kush. Në javën e dytë askush nuk e pyet si po shkon; menaxheri është i zënë me një inspektim. Të premten e javës së tretë ajo dërgon një mesazh të shkurtër: ka gjetur diçka më afër shtëpisë. Formulari i largimit shënon arsye personale. Ekipi është i zhgënjyer, por jo i habitur. Thonë se nuk ishte vërtet e përkushtuar, dhe vendi i lirë rikthehet në faqen e punës.",
              "Eine neue Rezeptionistin beginnt an einem Montag. Sie ist freundlich, schnell im System und will die Nachtschicht lernen. Am ersten Tag deckt ihre Kollegin zwei Rollen ab und zeigt ihr die Grundlagen zwischen den Gästen. Am dritten Tag arbeitet sie in der Spätschicht zwei Stunden allein und bearbeitet eine Rechnungsfrage, die ihr nie gezeigt wurde. In der zweiten Woche fragt niemand, wie es läuft; die Leitung ist mit einer Prüfung beschäftigt. Am Freitag der dritten Woche schickt sie eine kurze Nachricht: Sie habe etwas näher an zu Hause gefunden. Das Austrittsformular nennt persönliche Gründe. Das Team ist enttäuscht, aber nicht überrascht. Sie sei nicht wirklich engagiert gewesen, heißt es, und die Stelle geht zurück in die Jobbörse.") },
            { type: "p", text: x(
              "The scene is constructed. The author has worked with front-office training material and with new people in demanding roles, but this receptionist and this hotel are invented. The story shows how easily a departure is explained afterwards by the person's character or by a job closer to home, both of which may be true. What the explanation hides is the sequence the organisation controlled: an unplanned first day, an early shift alone, a silent second week. None of these alone made her leave. Together they made a better offer elsewhere easy to accept. The exit form is the last and least informative document in that story.",
              "Skena është e ndërtuar. Autori ka punuar me materiale trajnimi për front office-in dhe me njerëz të rinj në role të vështira, por kjo recepsioniste dhe ky hotel janë të shpikur. Historia tregon sa lehtë shpjegohet një largim pas faktit me karakterin e personit ose me një punë më afër shtëpisë, të dyja mund të jenë të vërteta. Ajo që shpjegimi fsheh është vargu që e kontrollonte organizata: një ditë e parë e paplanifikuar, një turn i hershëm vetëm, një javë e dytë në heshtje. Asnjëra prej tyre vetëm nuk e bëri të ikte. Së bashku e bënë të lehtë pranimin e një oferte më të mirë diku tjetër. Formulari i largimit është dokumenti i fundit dhe më pak informues në këtë histori.",
              "Die Szene ist konstruiert. Der Autor hat mit Front-Office-Schulungsmaterial und mit neuen Menschen in anspruchsvollen Rollen gearbeitet, diese Rezeptionistin und dieses Hotel sind jedoch erfunden. Die Geschichte zeigt, wie leicht ein Abgang im Nachhinein mit dem Charakter der Person oder einer Stelle näher an zu Hause erklärt wird, was beides wahr sein kann. Die Erklärung verdeckt die Abfolge, die die Organisation in der Hand hatte: einen ungeplanten ersten Tag, eine frühe Schicht allein, eine stumme zweite Woche. Nichts davon allein ließ sie gehen. Zusammen machten sie es leicht, ein besseres Angebot anderswo anzunehmen. Das Austrittsformular ist das letzte und am wenigsten aussagekräftige Dokument dieser Geschichte.") },
            { type: "callout", reading: true, text: x(
              "By the time someone resigns, the useful conversation is usually weeks late.",
              "Kur dikush jep dorëheqjen, biseda e dobishme zakonisht ka mbetur javë pas.",
              "Wenn jemand kündigt, kommt das nützliche Gespräch meist Wochen zu spät.") },
          ],
          note: x(
            "Constructed illustration. On newcomer adjustment, see Bauer et al. (2007). The essay named below is about the first thirty days in a new role.",
            "Ilustrim i ndërtuar. Për përshtatjen e të ardhurve të rinj, shih Bauer et al. (2007). Eseja e përmendur më poshtë flet për tridhjetë ditët e para në një rol të ri.",
            "Konstruierte Illustration. Zur Anpassung Neuer siehe Bauer et al. (2007). Der unten genannte Essay handelt von den ersten dreißig Tagen in einer neuen Rolle."),
          source: ["bauer-2007"],
        },
        {
          id: "i-concept", layer: "concept",
          title: [x("Leaving has", "Largimi ka", "Weggehen hat"), x("more than one path", "më shumë se një rrugë", "mehr als einen Weg")],
          lead: x(
            "Not every departure grows out of slow dissatisfaction, and many could have been discussed in time.",
            "Jo çdo largim rritet nga një pakënaqësi e ngadaltë, dhe shumë prej tyre mund të ishin diskutuar në kohë.",
            "Nicht jeder Abgang wächst aus langsamer Unzufriedenheit, und viele hätten rechtzeitig besprochen werden können."),
          blocks: [
            { type: "p", text: x(
              "For most of the twentieth century, research modelled leaving as the end of a slow slide: low satisfaction, a search for alternatives, a decision. Lee and Mitchell (1994) proposed an unfolding model with four distinct decision paths, each with its own focus, psychological process and external events. Some people leave after a long build-up; others after a single event that makes them reconsider, sometimes with no other job lined up. Hom, Lee, Shaw and Hausknecht (2017), reviewing a hundred years of research, describe the field moving from early practical methods of turnover control, through theory, to the psychology of staying and to collective turnover in units and organisations. For a manager the lesson is that one exit question cannot capture why people go.",
              "Për pjesën më të madhe të shekullit të njëzetë, kërkimi e modeloi largimin si fundin e një rrëshqitjeje të ngadaltë: kënaqësi e ulët, kërkim alternativash, vendim. Lee dhe Mitchell (1994) propozuan një model që shpaloset me katër rrugë të dallueshme vendimi, secila me fokusin, procesin psikologjik dhe ngjarjet e jashtme të veta. Disa njerëz ikin pas një grumbullimi të gjatë; të tjerë pas një ngjarjeje të vetme që i bën ta rimendojnë, ndonjëherë pa pasur punë tjetër gati. Hom, Lee, Shaw dhe Hausknecht (2017), duke rishikuar njëqind vjet kërkimi, e përshkruajnë fushën si lëvizje nga metodat e hershme praktike për kontrollin e largimeve, përmes teorisë, te psikologjia e qëndrimit dhe te largimet kolektive në njësi dhe organizata. Për një drejtues mësimi është se një pyetje e vetme në dalje nuk e kap dot pse ikin njerëzit.",
              "Den größten Teil des zwanzigsten Jahrhunderts modellierte die Forschung das Weggehen als Ende eines langsamen Abrutschens: geringe Zufriedenheit, Suche nach Alternativen, Entscheidung. Lee und Mitchell (1994) schlugen ein Entfaltungsmodell mit vier unterschiedlichen Entscheidungswegen vor, jeder mit eigenem Fokus, eigenem psychologischem Prozess und eigenen äußeren Ereignissen. Manche gehen nach langem Aufbau, andere nach einem einzelnen Ereignis, das sie umdenken lässt, manchmal ohne neue Stelle. Hom, Lee, Shaw und Hausknecht (2017) beschreiben in ihrem Rückblick auf hundert Jahre Forschung den Weg des Fachs von frühen praktischen Methoden der Fluktuationskontrolle über die Theorie zur Psychologie des Bleibens und zur kollektiven Fluktuation in Einheiten und Organisationen. Für eine Führungskraft heißt das: Eine einzige Austrittsfrage erfasst nicht, warum Menschen gehen.") },
            { type: "p", text: x(
              "A national study adds a sobering number. Gallup surveyed 717 people in the United States who had left an employer voluntarily in the previous year. Asked at the end of 2023, 42% said their manager or organisation could have done something to prevent them from leaving, and 45% said that in the three months before they left, neither their manager nor another leader had discussed their satisfaction, performance or future with them.",
              "Një studim kombëtar shton një numër që të vë në mendime. Gallup anketoi 717 veta në Shtetet e Bashkuara që ishin larguar vullnetarisht nga një punëdhënës gjatë vitit të kaluar. Të pyetur në fund të 2023, 42% thanë se menaxheri ose organizata mund të kishte bërë diçka që të mos largoheshin, dhe 45% thanë se në tre muajt para largimit as menaxheri, as ndonjë drejtues tjetër nuk kishte folur me ta për kënaqësinë, performancën ose të ardhmen e tyre.",
              "Eine nationale Studie liefert eine ernüchternde Zahl. Gallup befragte 717 Menschen in den USA, die im Vorjahr einen Arbeitgeber freiwillig verlassen hatten. Ende 2023 sagten 42 %, ihre Führungskraft oder Organisation hätte etwas tun können, um den Abgang zu verhindern, und 45 % sagten, in den drei Monaten vor dem Weggang habe weder ihre Führungskraft noch eine andere Leitung mit ihnen über Zufriedenheit, Leistung oder Zukunft gesprochen.") },
            { type: "stats", cols: 2, items: [
              { n: "42%", t: x("said their manager or organisation could have prevented their leaving", "thanë se menaxheri ose organizata mund ta kishte parandaluar largimin e tyre", "sagten, Führung oder Organisation hätte den Abgang verhindern können"), by: x("Gallup, 717 voluntary leavers, 2023", "Gallup, 717 të larguar vullnetarisht, 2023", "Gallup, 717 freiwillig Ausgeschiedene, 2023") },
              { n: "45%", t: x("had no conversation with a leader about their job or future in the last three months", "nuk kishin pasur asnjë bisedë me një drejtues për punën ose të ardhmen në tre muajt e fundit", "hatten in den letzten drei Monaten kein Gespräch mit einer Leitung über Arbeit oder Zukunft"), by: x("Gallup, same survey", "Gallup, e njëjta anketë", "Gallup, dieselbe Erhebung") },
            ] },
          ],
          note: x(
            "Lee and Mitchell (1994), Academy of Management Review 19(1), abstract; Hom et al. (2017), Journal of Applied Psychology 102(3), abstract; Tatel and Wigert (2024), Gallup, full text. Self-reports of leavers, not verified causes.",
            "Lee dhe Mitchell (1994), Academy of Management Review 19(1), abstrakti; Hom et al. (2017), Journal of Applied Psychology 102(3), abstrakti; Tatel dhe Wigert (2024), Gallup, teksti i plotë. Vetëraportime të të larguarve, jo shkaqe të verifikuara.",
            "Lee und Mitchell (1994), Academy of Management Review 19(1), Abstract; Hom et al. (2017), Journal of Applied Psychology 102(3), Abstract; Tatel und Wigert (2024), Gallup, Volltext. Selbstauskünfte Ausgeschiedener, keine geprüften Ursachen."),
          source: ["turnover-lee-mitchell-1994", "turnover-hom-2017", "gallup-turnover-2024"],
        },
        {
          id: "i-protocol", layer: "protocol",
          title: [x("Ask before", "Pyet para", "Vor dem"), x("the exit interview", "intervistës së daljes", "Austrittsgespräch fragen")],
          lead: x(
            "A short, regular conversation reaches people while their decision is still open.",
            "Një bisedë e shkurtër dhe e rregullt i arrin njerëzit kur vendimi i tyre është ende i hapur.",
            "Ein kurzes, regelmäßiges Gespräch erreicht Menschen, solange ihre Entscheidung noch offen ist."),
          blocks: [
            { type: "p", text: x(
              "Exit interviews arrive when the decision is made and the person has little reason to be candid. A stay conversation, held regularly with each person and especially in the first months, asks what keeps them, what frustrates them and what would make them consider leaving. It is not a survey and not a performance review. It works only if the manager listens, acts on at least one thing and reports back. Keep notes minimal, agreed with the person and stored as your organisation's rules require.",
              "Intervistat e daljes vijnë kur vendimi është marrë dhe personi ka pak arsye të jetë i sinqertë. Një bisedë qëndrimi, e bërë rregullisht me çdo person dhe sidomos në muajt e parë, pyet çfarë e mban, çfarë e mërzit dhe çfarë do ta bënte të mendonte për ikjen. Nuk është anketë dhe nuk është vlerësim performance. Funksionon vetëm nëse drejtuesi dëgjon, vepron për të paktën një gjë dhe kthen përgjigje. Mbaji shënimet minimale, të rëna dakord me personin dhe të ruajtura siç i kërkojnë rregullat e organizatës.",
              "Austrittsgespräche kommen, wenn die Entscheidung gefallen ist und die Person wenig Grund zur Offenheit hat. Ein Bleibegespräch, regelmäßig mit jeder Person und besonders in den ersten Monaten geführt, fragt, was sie hält, was sie frustriert und was sie über ein Gehen nachdenken ließe. Es ist keine Umfrage und keine Leistungsbeurteilung. Es wirkt nur, wenn die Führungskraft zuhört, mindestens eine Sache umsetzt und zurückmeldet. Notizen knapp halten, mit der Person abstimmen und nach den Regeln der Organisation aufbewahren.") },
            { type: "steps", items: [
              { h: x("Schedule it", "Planifikoje", "Einplanen"), p: x("Week 2, week 6 and then every quarter; fifteen minutes.", "Java 2, java 6 dhe pastaj çdo tremujor; pesëmbëdhjetë minuta.", "Woche 2, Woche 6, danach quartalsweise; fünfzehn Minuten.") },
              { h: x("Ask what keeps them", "Pyet çfarë i mban", "Fragen, was hält"), p: x("Work, people, schedule, learning: what matters most now?", "Puna, njerëzit, orari, të mësuarit: çfarë ka më shumë rëndësi tani?", "Arbeit, Menschen, Dienstplan, Lernen: Was zählt jetzt am meisten?") },
              { h: x("Ask what would push them", "Pyet çfarë do t'i shtynte", "Fragen, was drängen würde"), p: x("What would make you look elsewhere?", "Çfarë do të të bënte të kërkoje diku tjetër?", "Was würde dich anderswo suchen lassen?") },
              { h: x("Act on one thing", "Vepro për një gjë", "Eine Sache umsetzen"), p: x("Something within your authority, with a date.", "Diçka brenda autoritetit tënd, me datë.", "Etwas in eigener Befugnis, mit Termin.") },
              { h: x("Report back", "Kthe përgjigje", "Zurückmelden"), p: x("Say what changed, or why it could not.", "Thuaj çfarë ndryshoi, ose pse nuk mundi.", "Sagen, was sich geändert hat, oder warum nicht.") },
            ] },
            { type: "callout", reading: true, text: x(
              "The cheapest retention measure is a conversation held three months before it would have been too late.",
              "Masa më e lirë për t'i mbajtur njerëzit është një bisedë e bërë tre muaj para se të ishte tepër vonë.",
              "Die günstigste Bindungsmaßnahme ist ein Gespräch drei Monate, bevor es zu spät gewesen wäre.") },
          ],
          note: x(
            "Editorial protocol informed by Gallup (2024) and Lee and Mitchell (1994); not an HR procedure. Personal data rules and co-determination rights apply.",
            "Protokoll i redaksisë, i mbështetur te Gallup (2024) dhe Lee e Mitchell (1994); nuk është procedurë e burimeve njerëzore. Zbatohen rregullat për të dhënat personale dhe të drejtat e bashkëvendimit.",
            "Redaktionelles Protokoll, gestützt auf Gallup (2024) und Lee und Mitchell (1994); kein Personalverfahren. Datenschutz und Mitbestimmungsrechte gelten."),
          source: ["gallup-turnover-2024", "turnover-lee-mitchell-1994"],
        },
      ],
    },
    {
      id: "ch-ii", type: "chapter", numeral: "II",
      title: x("The first weeks decide", "Javët e para vendosin", "Die ersten Wochen entscheiden"),
      pages: [
        {
          id: "ii-scene", layer: "scene", more: "watch-how-i-do-it-is-not-training",
          title: [x("A first week", "Një javë e parë", "Eine erste Woche,"), x("nobody planned", "që askush nuk e planifikoi", "die niemand geplant hat")],
          lead: x(
            "The new driver is not lacking effort. He is lacking a map of what good looks like.",
            "Shoferit të ri nuk i mungon përpjekja. I mungon një hartë e asaj si duket puna e mirë.",
            "Dem neuen Fahrer fehlt es nicht an Einsatz. Ihm fehlt eine Karte davon, wie gute Arbeit aussieht."),
          blocks: [
            { type: "flag", text: x("Constructed last-mile scene, hypothetical, no station or driver identified", "Skenë e ndërtuar last-mile, hipotetike, pa stacion ose shofer të identifikuar", "Konstruierte Last-Mile-Szene, hypothetisch, ohne Station oder Fahrer") },
            { type: "p", text: x(
              "A new driver joins a delivery station during a busy month. On the first day he rides along with an experienced colleague who drives fast, explains little and finishes early. On the second day he is given a shorter tour of his own. The scanner shows warnings he does not understand, a customer complains about a parcel left in the wrong place, and he returns late to a loading area where nobody is waiting for him. By the fourth day he is working harder than anyone and falling further behind. He does not know which mistakes matter, whom to call when stuck, or whether the others struggled at first too. On the sixth day he does not come in.",
              "Një shofer i ri i bashkohet një stacioni dorëzimi gjatë një muaji të ngarkuar. Ditën e parë shoqëron një koleg me përvojë që ngas shpejt, shpjegon pak dhe mbaron herët. Ditën e dytë i jepet një turë më e shkurtër e veta. Skaneri tregon paralajmërime që ai nuk i kupton, një klient ankohet për një pako të lënë në vendin e gabuar dhe ai kthehet vonë në një zonë ngarkimi ku nuk e pret askush. Ditën e katërt punon më shumë se kushdo dhe mbetet gjithnjë më pas. Nuk e di cilat gabime kanë rëndësi, kë të thërrasë kur ngec, ose nëse edhe të tjerët e patën të vështirë në fillim. Ditën e gjashtë nuk vjen në punë.",
              "Ein neuer Fahrer kommt in einem vollen Monat in eine Zustellstation. Am ersten Tag fährt er mit einem erfahrenen Kollegen mit, der schnell fährt, wenig erklärt und früh fertig ist. Am zweiten Tag bekommt er eine kürzere eigene Tour. Der Scanner zeigt Warnungen, die er nicht versteht, ein Kunde beschwert sich über ein falsch abgelegtes Paket, und er kommt spät an eine Laderampe zurück, an der niemand auf ihn wartet. Am vierten Tag arbeitet er härter als alle und fällt weiter zurück. Er weiß nicht, welche Fehler zählen, wen er anrufen soll, wenn er feststeckt, oder ob die anderen am Anfang auch Mühe hatten. Am sechsten Tag kommt er nicht.") },
            { type: "p", text: x(
              "The scene is invented; new-driver ramp-up is part of the author's confirmed last-mile background, but this station and this driver are not documented. The pattern is familiar in many operations: onboarding is treated as paperwork plus shadowing, and the new person is judged on output before anyone has made the job understandable. What he lacked was not motivation but three things research links to adjustment: clarity about the role, confidence that he could do it, and the sense of being accepted by the people around him.",
              "Skena është e shpikur; përgatitja e shoferëve të rinj është pjesë e sfondit të konfirmuar të autorit në last-mile, por ky stacion dhe ky shofer nuk janë të dokumentuar. Modeli është i njohur në shumë operacione: hyrja në punë trajtohet si dokumente plus shoqërim, dhe personi i ri gjykohet nga rezultati para se dikush ta ketë bërë punën të kuptueshme. Atij nuk i mungonte motivimi, por tri gjëra që kërkimi i lidh me përshtatjen: qartësia për rolin, besimi se mund ta bënte dhe ndjesia se e pranonin njerëzit përreth.",
              "Die Szene ist erfunden; die Einarbeitung neuer Fahrer gehört zum bestätigten Last-Mile-Hintergrund des Autors, diese Station und dieser Fahrer sind jedoch nicht dokumentiert. Das Muster ist in vielen Betrieben vertraut: Einarbeitung wird als Papierkram plus Mitlaufen behandelt, und die neue Person wird nach Leistung beurteilt, bevor jemand die Arbeit verständlich gemacht hat. Ihm fehlte nicht Motivation, sondern drei Dinge, die die Forschung mit Anpassung verbindet: Klarheit über die Rolle, Zutrauen, sie bewältigen zu können, und das Gefühl, von den Menschen um ihn herum angenommen zu sein.") },
            { type: "callout", reading: true, text: x(
              "A new person judged before the work is explained is being tested on the organisation's preparation, not on their own.",
              "Një person i ri i gjykuar para se t'i shpjegohet puna po provohet për përgatitjen e organizatës, jo për të vetën.",
              "Wer beurteilt wird, bevor die Arbeit erklärt ist, wird an der Vorbereitung der Organisation gemessen, nicht an der eigenen.") },
          ],
          note: x(
            "Constructed illustration. On newcomer adjustment, see Bauer et al. (2007). The essay named below argues that 'watch how I do it' is not training.",
            "Ilustrim i ndërtuar. Për përshtatjen e të ardhurve të rinj, shih Bauer et al. (2007). Eseja e përmendur më poshtë argumenton se \"shiko si e bëj unë\" nuk është trajnim.",
            "Konstruierte Illustration. Zur Anpassung Neuer siehe Bauer et al. (2007). Der unten genannte Essay argumentiert, dass „Schau, wie ich es mache“ keine Schulung ist."),
          source: ["bauer-2007"],
        },
        {
          id: "ii-concept", layer: "concept",
          title: [x("Clarity, confidence,", "Qartësi, besim,", "Klarheit, Zutrauen,"), x("acceptance", "pranim", "Akzeptanz")],
          lead: x(
            "A meta-analysis of seventy samples points to three conditions that carry the first months.",
            "Një meta-analizë e shtatëdhjetë mostrave tregon tri kushte që i mbajnë muajt e parë.",
            "Eine Metaanalyse von siebzig Stichproben zeigt drei Bedingungen, die die ersten Monate tragen."),
          blocks: [
            { type: "p", text: x(
              "Bauer, Bodner, Erdogan, Truxillo and Tucker (2007) combined 70 independent samples of newcomers to test how socialisation works. Their model placed three indicators of adjustment in the middle: role clarity, self-efficacy and social acceptance. These mediated the links between what organisations do to socialise newcomers, what newcomers do to seek information, and the outcomes that follow: job satisfaction, organisational commitment, performance, the intention to remain and turnover. The design is a synthesis of correlational studies, so it describes associations across many settings rather than the effect of one programme. Its value for operations is that it turns onboarding into three questions a supervisor can ask at the end of each early week.",
              "Bauer, Bodner, Erdogan, Truxillo dhe Tucker (2007) bashkuan 70 mostra të pavarura të të ardhurve të rinj për të provuar si funksionon socializimi. Modeli i tyre vendosi në mes tre tregues të përshtatjes: qartësinë e rolit, besimin te vetja dhe pranimin shoqëror. Këta ndërmjetësuan lidhjet mes asaj që bëjnë organizatat për t'i socializuar të ardhurit e rinj, asaj që bëjnë të ardhurit për të kërkuar informacion, dhe rezultateve që pasojnë: kënaqësia në punë, angazhimi ndaj organizatës, performanca, synimi për të qëndruar dhe largimi. Dizajni është sintezë studimesh korrelacionale, kështu që përshkruan lidhje në shumë mjedise, jo efektin e një programi. Vlera e tij për operacionet është se e kthen hyrjen në punë në tri pyetje që një mbikëqyrës mund t'i bëjë në fund të çdo jave të hershme.",
              "Bauer, Bodner, Erdogan, Truxillo und Tucker (2007) fassten 70 unabhängige Stichproben Neuer zusammen, um zu prüfen, wie Sozialisation wirkt. Ihr Modell stellte drei Anzeichen der Anpassung in die Mitte: Rollenklarheit, Selbstwirksamkeit und soziale Akzeptanz. Diese vermittelten die Zusammenhänge zwischen dem, was Organisationen zur Sozialisation tun, dem, was Neue an Informationen suchen, und den Folgen: Arbeitszufriedenheit, Bindung an die Organisation, Leistung, Bleibeabsicht und Fluktuation. Das Design ist eine Synthese korrelativer Studien, beschreibt also Zusammenhänge über viele Umfelder, nicht die Wirkung eines Programms. Für den Betrieb ist sein Wert, dass es Einarbeitung in drei Fragen verwandelt, die eine Schichtleitung am Ende jeder frühen Woche stellen kann.") },
            { type: "cards", cols: 3, items: [
              { h: x("Role clarity", "Qartësia e rolit", "Rollenklarheit"), p: x("Do I know what good work looks like here?", "A e di si duket puna e mirë këtu?", "Weiß ich, wie gute Arbeit hier aussieht?") },
              { h: x("Self-efficacy", "Besimi te vetja", "Selbstwirksamkeit"), p: x("Do I believe I can do it, and whom do I ask?", "A besoj se mund ta bëj, dhe kë pyes?", "Traue ich es mir zu, und wen frage ich?") },
              { h: x("Social acceptance", "Pranimi shoqëror", "Soziale Akzeptanz"), p: x("Do the people here treat me as one of the team?", "A më trajtojnë njerëzit këtu si pjesë të ekipit?", "Behandeln mich die Menschen hier als Teil des Teams?") },
            ] },
            { type: "callout", reading: true, text: x(
              "Onboarding succeeds when the newcomer can answer three questions, not when the forms are signed.",
              "Hyrja në punë ka sukses kur i ardhuri i ri mund t'u përgjigjet tri pyetjeve, jo kur janë firmosur formularët.",
              "Einarbeitung gelingt, wenn die neue Person drei Fragen beantworten kann, nicht wenn die Formulare unterschrieben sind.") },
          ],
          note: x(
            "Bauer et al. (2007), Journal of Applied Psychology 92(3), 707–721, abstract. The three questions are editorial translations of the mediators.",
            "Bauer et al. (2007), Journal of Applied Psychology 92(3), 707–721, abstrakti. Tri pyetjet janë përkthime të redaksisë të ndërmjetësuesve.",
            "Bauer et al. (2007), Journal of Applied Psychology 92(3), 707–721, Abstract. Die drei Fragen sind redaktionelle Übersetzungen der Mediatoren."),
          source: ["bauer-2007"],
        },
        {
          id: "ii-evidence", layer: "concept",
          title: [x("What the organisation", "Çfarë bën", "Was die Organisation"), x("does matters", "organizata ka rëndësi", "tut, zählt")],
          lead: x(
            "Structured socialisation embedded newcomers more deeply; a buddy helped more the more often they met.",
            "Socializimi i strukturuar i lidhi më thellë të ardhurit e rinj; një shoqërues ndihmoi më shumë sa më shpesh takoheshin.",
            "Strukturierte Sozialisation band Neue fester ein; ein Buddy half umso mehr, je öfter man sich traf."),
          blocks: [
            { type: "p", text: x(
              "Allen (2006) studied newcomers in a large financial-services organisation. Collective, fixed and investiture tactics, meaning newcomers learning together, a known timetable for the first stages and an organisation that affirms who they are rather than trying to strip it away, were positively related to on-the-job embeddedness, which in turn was negatively related to turnover and mediated part of the link. At Microsoft, a pilot of an onboarding buddy programme involved 600 employees. Among new hires who met their buddy at least once in the first 90 days, 56% said the buddy helped them become productive quickly; the share rose with the number of meetings, as the chart shows.",
              "Allen (2006) studioi të ardhur të rinj në një organizatë të madhe shërbimesh financiare. Taktikat kolektive, të fiksuara dhe të vlerësimit, që do të thotë të ardhur që mësojnë së bashku, një kalendar i njohur për fazat e para dhe një organizatë që e pohon kush janë në vend që t'ua fshijë, lidheshin pozitivisht me lidhjen me vendin e punës, e cila nga ana e saj lidhej negativisht me largimin dhe ndërmjetësonte një pjesë të lidhjes. Në Microsoft, një pilot i programit me shoqërues (buddy) përfshiu 600 punonjës. Nga të punësuarit e rinj që u takuan me shoqëruesin të paktën një herë në 90 ditët e para, 56% thanë se ai i ndihmoi të bëheshin shpejt produktivë; pjesa u rrit me numrin e takimeve, siç tregon grafiku.",
              "Allen (2006) untersuchte Neue in einem großen Finanzdienstleister. Kollektive, feste und bestätigende Taktiken, also gemeinsames Lernen, ein bekannter Zeitplan für die ersten Stufen und eine Organisation, die bestätigt, wer die Neuen sind, statt es abzuschleifen, hingen positiv mit der Einbettung am Arbeitsplatz zusammen, die wiederum negativ mit Fluktuation zusammenhing und einen Teil des Zusammenhangs vermittelte. Bei Microsoft umfasste ein Pilot eines Buddy-Programms 600 Beschäftigte. Von den Neuen, die ihren Buddy in den ersten 90 Tagen mindestens einmal trafen, sagten 56 %, er habe ihnen geholfen, schnell produktiv zu werden; der Anteil stieg mit der Zahl der Treffen, wie die Grafik zeigt.") },
            { type: "columns", max: 100, height: 120, label: x("New hires who said their buddy helped them become productive quickly, by meetings in the first 90 days", "Të punësuarit e rinj që thanë se shoqëruesi i ndihmoi të bëheshin shpejt produktivë, sipas takimeve në 90 ditët e para", "Neue, die sagten, ihr Buddy habe sie schnell produktiv gemacht, nach Treffen in den ersten 90 Tagen"), items: [
              { k: x("At least once", "Të paktën një herë", "Mind. einmal"), v: 56, n: "56%" },
              { k: x("2–3 times", "2–3 herë", "2–3-mal"), v: 73, n: "73%" },
              { k: x("4–8 times", "4–8 herë", "4–8-mal"), v: 86, n: "86%" },
              { k: x("More than 8", "Më shumë se 8", "Mehr als 8"), v: 97, n: "97%", alert: true },
            ] },
            { type: "p", text: x(
              "Both are single organisations, and the buddy figures are the new hires' own reports from an internal pilot; people who met more often may also have differed in other ways. They support the direction, not a size of effect.",
              "Të dyja janë organizata të vetme, dhe shifrat e shoqëruesit janë raportet e vetë të punësuarve të rinj nga një pilot i brendshëm; ata që u takuan më shpesh mund të kenë qenë të ndryshëm edhe në mënyra të tjera. Ato mbështetin drejtimin, jo një madhësi efekti.",
              "Beides sind einzelne Organisationen, und die Buddy-Zahlen sind Selbstauskünfte der Neuen aus einem internen Pilot; wer sich öfter traf, kann sich auch sonst unterschieden haben. Sie stützen die Richtung, keine Effektgröße.") },
          ],
          note: x(
            "Allen (2006), Journal of Management 32(2), 237–256, abstract; Klinghoffer, Young and Haspas (2019), Harvard Business Review, full text, figures from Microsoft's pilot.",
            "Allen (2006), Journal of Management 32(2), 237–256, abstrakti; Klinghoffer, Young dhe Haspas (2019), Harvard Business Review, teksti i plotë, shifra nga piloti i Microsoft-it.",
            "Allen (2006), Journal of Management 32(2), 237–256, Abstract; Klinghoffer, Young und Haspas (2019), Harvard Business Review, Volltext, Zahlen aus dem Microsoft-Pilot."),
          source: ["turnover-allen-2006", "klinghoffer-2019"],
        },
        {
          id: "ii-chart", layer: "concept",
          title: [x("How quickly", "Sa shpejt", "Wie schnell"), x("jobs end", "mbarojnë punët", "Stellen enden")],
          lead: x(
            "A long national survey shows how many jobs, especially those started young, end within a year.",
            "Një anketë e gjatë kombëtare tregon sa punë, sidomos ato të nisura në moshë të re, mbarojnë brenda një viti.",
            "Eine lange nationale Erhebung zeigt, wie viele Stellen, besonders jung angetretene, innerhalb eines Jahres enden."),
          blocks: [
            { type: "pairs", from: x("Ended within 1 year", "Mbaruan brenda 1 viti", "Ende innerhalb 1 Jahres"), to: x("Ended within 5 years", "Mbaruan brenda 5 vjetëve", "Ende innerhalb 5 Jahren"), max: 100, label: x("Share of jobs that ended, by age at the start of the job, people born 1957–1964", "Pjesa e punëve që mbaruan, sipas moshës në fillim të punës, të lindur 1957–1964", "Anteil beendeter Stellen nach Alter bei Antritt, Geburtsjahrgänge 1957–1964"), rows: [
              { k: x("Started at 18–24", "Nisur në 18–24 vjeç", "Antritt mit 18–24"), a: 61, an: "61%", b: 87, bn: "87%", alert: true },
              { k: x("Started at 25–34", "Nisur në 25–34 vjeç", "Antritt mit 25–34"), a: 41.7, an: x("41.7%", "41,7%", "41,7 %"), b: 74, bn: x("74.0%", "74,0%", "74,0 %") },
              { k: x("Started at 45–54", "Nisur në 45–54 vjeç", "Antritt mit 45–54"), a: 21.4, an: x("21.4%", "21,4%", "21,4 %"), b: 55.9, bn: x("55.9%", "55,9%", "55,9 %") },
            ] },
            { type: "p", text: x(
              "The figures are from the Bureau of Labor Statistics' long-running survey of Americans born 1957 to 1964, for jobs started between 1978 and 2022, averaged per person. A job's end includes being dismissed as well as leaving, and the labour market is American. The point for a manager is the shape: early tenure is when jobs are most fragile, and younger starters, a large share of many frontline teams, change jobs most often.",
              "Shifrat janë nga anketa afatgjatë e Byrosë së Statistikave të Punës për amerikanët e lindur nga 1957 deri në 1964, për punë të nisura mes 1978 dhe 2022, mesatare për person. Mbarimi i një pune përfshin edhe pushimin nga puna, jo vetëm largimin, dhe tregu i punës është amerikan. Për një drejtues pika është forma: periudha e hershme është kur punët janë më të brishta, dhe ata që nisin të rinj, një pjesë e madhe e shumë ekipeve të vijës së parë, ndërrojnë punë më shpesh.",
              "Die Zahlen stammen aus der Langzeiterhebung des Bureau of Labor Statistics über Amerikaner der Jahrgänge 1957 bis 1964, für Stellen, die zwischen 1978 und 2022 angetreten wurden, gemittelt je Person. Das Ende einer Stelle umfasst Kündigungen durch den Arbeitgeber wie Weggänge, und der Arbeitsmarkt ist amerikanisch. Für eine Führungskraft zählt die Form: Die frühe Betriebszugehörigkeit ist die zerbrechlichste Zeit, und junge Einsteiger, ein großer Teil vieler Frontline-Teams, wechseln am häufigsten.") },
          ],
          note: x(
            "U.S. Bureau of Labor Statistics (2025), Number of Jobs, Labor Market Experience, Marital Status, and Health for those Born 1957–1964, NLSY79, table 2, full text.",
            "U.S. Bureau of Labor Statistics (2025), Number of Jobs, Labor Market Experience, Marital Status, and Health for those Born 1957–1964, NLSY79, tabela 2, teksti i plotë.",
            "U.S. Bureau of Labor Statistics (2025), Number of Jobs, Labor Market Experience, Marital Status, and Health for those Born 1957–1964, NLSY79, Tabelle 2, Volltext."),
          source: ["bls-nlsy79-2025"],
        },
        {
          id: "ii-protocol", layer: "protocol",
          title: [x("Plan the first", "Planifiko tridhjetë", "Die ersten dreißig"), x("thirty days", "ditët e para", "Tage planen")],
          lead: x(
            "The first month should be designed like a process, with an owner, stages and checks.",
            "Muaji i parë duhet projektuar si proces, me pronar, faza dhe kontrolle.",
            "Der erste Monat sollte wie ein Prozess gestaltet werden, mit Verantwortung, Stufen und Prüfungen."),
          blocks: [
            { type: "p", text: x(
              "Most operations already know what a new person must eventually do. Fewer decide in what order they will learn it, who will help, and how both sides will know that it is working. The plan below turns the three adjustment questions into a month of short, owned steps. It costs supervisor time in the first weeks, time that is usually spent anyway on mistakes and replacement hiring later.",
              "Shumica e operacioneve e dinë tashmë çfarë duhet të bëjë përfundimisht një person i ri. Më pak prej tyre vendosin me çfarë radhe do ta mësojë, kush do ta ndihmojë dhe si do ta dinë të dyja palët se po funksionon. Plani më poshtë i kthen tri pyetjet e përshtatjes në një muaj hapash të shkurtër me pronar. Kushton kohë mbikëqyrësi në javët e para, kohë që zakonisht shpenzohet gjithsesi më vonë për gabime dhe për punësime zëvendësuese.",
              "Die meisten Betriebe wissen, was eine neue Person am Ende können muss. Weniger entscheiden, in welcher Reihenfolge sie es lernt, wer hilft und woran beide Seiten merken, dass es funktioniert. Der Plan unten macht aus den drei Anpassungsfragen einen Monat kurzer, verantworteter Schritte. Er kostet in den ersten Wochen Zeit der Schichtleitung, Zeit, die später meist ohnehin für Fehler und Ersatzeinstellungen anfällt.") },
            { type: "steps", items: [
              { h: x("Day 1 · welcome", "Dita 1 · mirëpritje", "Tag 1 · Willkommen"), p: x("A named person, a planned day and the three things that matter most.", "Një person me emër, një ditë e planifikuar dhe tri gjërat që kanë më shumë rëndësi.", "Eine benannte Person, ein geplanter Tag und die drei wichtigsten Dinge.") },
              { h: x("Week 1 · buddy", "Java 1 · shoqëruesi", "Woche 1 · Buddy"), p: x("A colleague with time to explain, meeting several times.", "Një koleg me kohë për të shpjeguar, që takohet disa herë.", "Ein Kollege mit Zeit zum Erklären, mehrere Treffen.") },
              { h: x("Week 2 · first check", "Java 2 · kontrolli i parë", "Woche 2 · erste Prüfung"), p: x("Ask the three questions: clarity, confidence, acceptance.", "Bëj tri pyetjet: qartësia, besimi, pranimi.", "Die drei Fragen stellen: Klarheit, Zutrauen, Akzeptanz.") },
              { h: x("No early solo", "Pa punë vetëm herët", "Kein früher Alleineinsatz"), p: x("Agree when the person first works alone, and what they may decide.", "Bini dakord kur punon personi vetëm për herë të parë dhe çfarë mund të vendosë.", "Vereinbaren, wann die Person erstmals allein arbeitet und was sie entscheiden darf.") },
              { h: x("Day 30 · review", "Dita 30 · rishikim", "Tag 30 · Überprüfung"), p: x("What is still unclear? What would make them stay?", "Çfarë është ende e paqartë? Çfarë do t'i bënte të qëndronin?", "Was ist noch unklar? Was würde zum Bleiben bewegen?") },
            ] },
            { type: "callout", reading: true, text: x(
              "Every hour saved in the first week is borrowed against the replacement you will hire in the second month.",
              "Çdo orë e kursyer në javën e parë merret hua kundrejt zëvendësuesit që do të punësosh në muajin e dytë.",
              "Jede in der ersten Woche gesparte Stunde ist geliehen gegen den Ersatz, den man im zweiten Monat einstellt.") },
          ],
          note: x(
            "Editorial protocol informed by Bauer et al. (2007), Allen (2006) and Klinghoffer et al. (2019); not a validated onboarding programme.",
            "Protokoll i redaksisë, i mbështetur te Bauer et al. (2007), Allen (2006) dhe Klinghoffer et al. (2019); nuk është program i vërtetuar hyrjeje në punë.",
            "Redaktionelles Protokoll, gestützt auf Bauer et al. (2007), Allen (2006) und Klinghoffer et al. (2019); kein validiertes Einarbeitungsprogramm."),
          source: ["bauer-2007", "turnover-allen-2006", "klinghoffer-2019"],
        },
      ],
    },
    {
      id: "ch-iii", type: "chapter", numeral: "III",
      title: x("Why people stay", "Pse njerëzit qëndrojnë", "Warum Menschen bleiben"),
      pages: [
        {
          id: "iii-scene", layer: "scene", more: "teams-with-many-languages",
          title: [x("The offer", "Oferta", "Das Angebot,"), x("she turned down", "që ajo e refuzoi", "das sie ablehnte")],
          lead: x(
            "She was not the most satisfied person on the team. She was the most connected.",
            "Ajo nuk ishte personi më i kënaqur në ekip. Ishte më e lidhura.",
            "Sie war nicht die Zufriedenste im Team. Sie war die am stärksten Verbundene."),
          blocks: [
            { type: "flag", text: x("Composite warehouse scene, hypothetical, no person or company identified", "Skenë e përbërë magazine, hipotetike, pa person ose kompani të identifikuar", "Zusammengesetzte Lagerszene, hypothetisch, ohne Person oder Unternehmen") },
            { type: "p", text: x(
              "A team leader in a warehouse receives an offer from a competitor: slightly more pay and a shorter commute. She complains about the same things as everyone else, the early starts, the peaks, the system that freezes on Mondays. Yet she declines. Asked why, she lists things no job advertisement mentions. She trained half of the current shift and they still call her with questions. She arranged the rotation that lets two colleagues take their children to school. Her manager asks her opinion before changing the layout. She knows which drivers will help on a bad night. Leaving would mean giving up a place she built, not just a contract with an employer.",
              "Një drejtuese ekipi në një magazinë merr një ofertë nga një konkurrent: pak më shumë pagë dhe një rrugë më e shkurtër për në punë. Ankohet për të njëjtat gjëra si gjithë të tjerët, fillimet herët, ditët pik, sistemi që ngrin të hënave. Megjithatë e refuzon. Kur e pyesin pse, rendit gjëra që asnjë njoftim pune nuk i përmend. Ka trajnuar gjysmën e turnit të tanishëm dhe ata ende e thërrasin me pyetje. Ka rregulluar rotacionin që u lejon dy kolegëve t'i çojnë fëmijët në shkollë. Menaxheri i kërkon mendimin para se ta ndryshojë organizimin e hapësirës. E di cilët shoferë do të ndihmojnë në një natë të keqe. Të ikte do të thoshte të hiqte dorë nga një vend që e ndërtoi vetë, jo vetëm nga një kontratë me një punëdhënës.",
              "Eine Teamleiterin in einem Lager erhält ein Angebot der Konkurrenz: etwas mehr Lohn und ein kürzerer Arbeitsweg. Sie beklagt sich über dasselbe wie alle, die frühen Starts, die Spitzen, das System, das montags hängt. Trotzdem lehnt sie ab. Nach dem Grund gefragt, nennt sie Dinge, die keine Stellenanzeige erwähnt. Sie hat die halbe aktuelle Schicht eingearbeitet, und man ruft sie noch mit Fragen an. Sie hat die Rotation organisiert, mit der zwei Kollegen ihre Kinder zur Schule bringen können. Ihre Leitung fragt sie, bevor das Layout geändert wird. Sie weiß, welche Fahrer in einer schlechten Nacht helfen. Gehen hieße, einen Ort aufzugeben, den sie gebaut hat, nicht nur einen Vertrag mit einem Arbeitgeber.") },
            { type: "p", text: x(
              "The scene is constructed and describes no real person; the author's experience of leading mixed teams is confirmed. It shows why satisfaction surveys explain only part of staying. People are held by links to others, by how well the job fits their life and skills, and by what they would lose by leaving. Many of these ties are made in daily work, by the way shifts are planned, knowledge is shared and opinions are asked. That puts a large part of retention in the hands of operations managers, not only of HR.",
              "Skena është e ndërtuar dhe nuk përshkruan asnjë person real; përvoja e autorit në drejtimin e ekipeve të përziera është e konfirmuar. Ajo tregon pse anketat e kënaqësisë e shpjegojnë vetëm një pjesë të qëndrimit. Njerëzit mbahen nga lidhjet me të tjerët, nga sa mirë u përshtatet puna jetës dhe aftësive të tyre, dhe nga ajo që do të humbnin po të iknin. Shumë nga këto lidhje krijohen në punën e përditshme, nga mënyra si planifikohen turnet, si ndahet njohuria dhe si kërkohen mendimet. Kjo e vendos një pjesë të madhe të mbajtjes së njerëzve në duart e drejtuesve të operacioneve, jo vetëm të burimeve njerëzore.",
              "Die Szene ist konstruiert und beschreibt keine reale Person; die Erfahrung des Autors in der Führung gemischter Teams ist bestätigt. Sie zeigt, warum Zufriedenheitsumfragen nur einen Teil des Bleibens erklären. Menschen werden gehalten durch Verbindungen zu anderen, dadurch, wie gut die Arbeit zu Leben und Fähigkeiten passt, und durch das, was sie beim Gehen verlören. Viele dieser Bindungen entstehen in der täglichen Arbeit, durch die Art, wie Schichten geplant, Wissen geteilt und Meinungen erfragt werden. Damit liegt ein großer Teil der Bindung bei der Betriebsleitung, nicht nur beim Personalbereich.") },
            { type: "callout", reading: true, text: x(
              "People rarely stay for the job description. They stay for the web of work around it.",
              "Njerëzit rrallë qëndrojnë për përshkrimin e punës. Qëndrojnë për rrjetin e punës rreth tij.",
              "Menschen bleiben selten wegen der Stellenbeschreibung. Sie bleiben wegen des Geflechts der Arbeit darum herum.") },
          ],
          note: x(
            "Constructed illustration. On job embeddedness, see Mitchell et al. (2001). The essay named below is about leading teams that speak many languages.",
            "Ilustrim i ndërtuar. Për lidhjen me vendin e punës, shih Mitchell et al. (2001). Eseja e përmendur më poshtë flet për drejtimin e ekipeve që flasin shumë gjuhë.",
            "Konstruierte Illustration. Zur Arbeitsplatzeinbettung siehe Mitchell et al. (2001). Der unten genannte Essay handelt von der Führung vielsprachiger Teams."),
          source: ["mitchell-2001"],
        },
        {
          id: "iii-concept", layer: "concept",
          title: [x("Links, fit", "Lidhje, përputhje", "Verbindungen, Passung"), x("and sacrifice", "dhe sakrificë", "und Verzicht")],
          lead: x(
            "Job embeddedness predicted leaving beyond satisfaction and commitment.",
            "Lidhja me vendin e punës e parashikoi largimin përtej kënaqësisë dhe angazhimit.",
            "Arbeitsplatzeinbettung sagte das Weggehen über Zufriedenheit und Bindung hinaus voraus."),
          blocks: [
            { type: "p", text: x(
              "Mitchell, Holtom, Lee, Sablynski and Erez (2001) introduced job embeddedness to explain why people stay. It has three parts, each both on and off the job: links to other people, teams and groups; perceived fit with the job, the organisation and the community; and what people say they would have to sacrifice if they left. Developed and tested in two samples, the measure predicted both the intention to leave and actual voluntary turnover, and explained variance beyond job satisfaction, organisational commitment, job alternatives and job search. In other words, two equally satisfied employees can differ sharply in how likely they are to leave, depending on how firmly the work has woven them in.",
              "Mitchell, Holtom, Lee, Sablynski dhe Erez (2001) prezantuan lidhjen me vendin e punës (job embeddedness) për të shpjeguar pse njerëzit qëndrojnë. Ajo ka tri pjesë, secila edhe në punë, edhe jashtë saj: lidhjet me njerëz të tjerë, ekipe dhe grupe; përputhjen e perceptuar me punën, organizatën dhe komunitetin; dhe atë që njerëzit thonë se do të duhej të sakrifikonin po të iknin. E zhvilluar dhe e provuar në dy mostra, masa e parashikoi si synimin për t'u larguar, ashtu edhe largimin vullnetar të vërtetë, dhe shpjegoi variancë përtej kënaqësisë në punë, angazhimit ndaj organizatës, alternativave të punës dhe kërkimit të punës. Me fjalë të tjera, dy punonjës njësoj të kënaqur mund të ndryshojnë shumë në gjasat për t'u larguar, në varësi të sa fort i ka thurur puna brenda saj.",
              "Mitchell, Holtom, Lee, Sablynski und Erez (2001) führten die Arbeitsplatzeinbettung ein, um zu erklären, warum Menschen bleiben. Sie hat drei Teile, jeweils bei der Arbeit und außerhalb: Verbindungen zu anderen Menschen, Teams und Gruppen; wahrgenommene Passung zu Arbeit, Organisation und Gemeinde; und das, was Menschen nach eigener Angabe beim Gehen aufgeben müssten. In zwei Stichproben entwickelt und geprüft, sagte das Maß sowohl die Kündigungsabsicht als auch tatsächliche freiwillige Fluktuation voraus und erklärte Varianz über Arbeitszufriedenheit, Bindung an die Organisation, Alternativen und Stellensuche hinaus. Zwei gleich zufriedene Beschäftigte können sich also stark darin unterscheiden, wie wahrscheinlich sie gehen, je nachdem, wie fest die Arbeit sie eingewoben hat.") },
            { type: "cards", cols: 3, items: [
              { h: x("Links", "Lidhjet", "Verbindungen"), p: x("Colleagues, mentors, teams that rely on me.", "Kolegë, mentorë, ekipe që mbështeten te unë.", "Kollegen, Mentoren, Teams, die auf mich zählen.") },
              { h: x("Fit", "Përputhja", "Passung"), p: x("Schedule, skills and values that suit my life.", "Orari, aftësitë dhe vlerat që i përshtaten jetës sime.", "Dienstplan, Fähigkeiten und Werte, die zu meinem Leben passen.") },
              { h: x("Sacrifice", "Sakrifica", "Verzicht"), p: x("What I would give up: role, respect, arrangements.", "Ajo që do të humbja: roli, respekti, marrëveshjet.", "Was ich aufgäbe: Rolle, Ansehen, Absprachen.") },
            ] },
            { type: "callout", reading: true, text: x(
              "Satisfaction tells you how people feel today. Embeddedness tells you what they would lose tomorrow.",
              "Kënaqësia të tregon si ndihen njerëzit sot. Lidhja të tregon çfarë do të humbnin nesër.",
              "Zufriedenheit zeigt, wie sich Menschen heute fühlen. Einbettung zeigt, was sie morgen verlören.") },
          ],
          note: x(
            "Mitchell, Holtom, Lee, Sablynski and Erez (2001), Academy of Management Journal 44(6), 1102–1121, abstract. The card examples are editorial.",
            "Mitchell, Holtom, Lee, Sablynski dhe Erez (2001), Academy of Management Journal 44(6), 1102–1121, abstrakti. Shembujt e kartave janë të redaksisë.",
            "Mitchell, Holtom, Lee, Sablynski und Erez (2001), Academy of Management Journal 44(6), 1102–1121, Abstract. Die Beispiele der Karten sind redaktionell."),
          source: ["mitchell-2001"],
        },
        {
          id: "iii-evidence", layer: "concept",
          title: [x("What units", "Çfarë bëjnë njësitë", "Was Einheiten mit"), x("with less turnover do", "me më pak largime", "weniger Fluktuation tun")],
          lead: x(
            "Across 82 studies, investment in people and signals of embeddedness stood out.",
            "Në 82 studime, investimi te njerëzit dhe sinjalet e lidhjes me punën dolën në pah.",
            "In 82 Studien stachen Investitionen in Menschen und Signale der Einbettung hervor."),
          blocks: [
            { type: "p", text: x(
              "Heavey, Holwerda and Hausknecht (2013) moved the question from the individual to the unit and the organisation. Their meta-analysis drew 694 effect sizes from 82 studies of collective turnover and grouped its antecedents into six categories. The results generally supported the expected relationships, with somewhat stronger and more consistent results for two categories: human resource management inducements and investments, and signals of job embeddedness. Turnover was negatively related to many performance outcomes, more strongly to proximal ones, close to the daily work, than to distal financial results. The relationships generally did not depend on whether total or voluntary turnover was measured, though few studies looked at dismissals at the collective level.",
              "Heavey, Holwerda dhe Hausknecht (2013) e zhvendosën pyetjen nga individi te njësia dhe organizata. Meta-analiza e tyre mblodhi 694 madhësi efekti nga 82 studime të largimeve kolektive dhe i grupoi shkaqet e tyre në gjashtë kategori. Rezultatet në përgjithësi i mbështetën lidhjet e pritura, me rezultate disi më të forta dhe më të qëndrueshme për dy kategori: nxitjet dhe investimet e menaxhimit të burimeve njerëzore, dhe sinjalet e lidhjes me vendin e punës. Largimet lidheshin negativisht me shumë rezultate performance, më fort me ato të afërta, pranë punës së përditshme, se me rezultatet financiare të largëta. Lidhjet në përgjithësi nuk varnin nga fakti nëse matej largimi total apo vetëm ai vullnetar, edhe pse pak studime i shqyrtuan pushimet nga puna në nivel kolektiv.",
              "Heavey, Holwerda und Hausknecht (2013) verlagerten die Frage vom Einzelnen auf Einheit und Organisation. Ihre Metaanalyse zog 694 Effektgrößen aus 82 Studien zur kollektiven Fluktuation und ordnete deren Ursachen sechs Kategorien zu. Die Ergebnisse stützten die erwarteten Zusammenhänge im Allgemeinen, mit etwas stärkeren und konsistenteren Befunden für zwei Kategorien: Anreize und Investitionen des Personalmanagements sowie Signale der Arbeitsplatzeinbettung. Fluktuation hing negativ mit vielen Leistungsergebnissen zusammen, stärker mit nahen, dicht an der täglichen Arbeit, als mit fernen finanziellen Ergebnissen. Die Zusammenhänge hingen meist nicht davon ab, ob Gesamt- oder freiwillige Fluktuation gemessen wurde, wobei wenige Studien Kündigungen durch den Arbeitgeber auf kollektiver Ebene untersuchten.") },
            { type: "p", text: x(
              "Meta-analytic associations do not tell a manager which practice to introduce. They do indicate where to look: what the unit invests in its people, and whether daily work builds or erodes the ties that keep them.",
              "Lidhjet meta-analitike nuk i tregojnë një drejtuesi cilën praktikë të futë. Tregojnë ku të shikojë: çfarë investon njësia te njerëzit e saj, dhe nëse puna e përditshme i ndërton apo i gërryen lidhjet që i mbajnë.",
              "Metaanalytische Zusammenhänge sagen einer Führungskraft nicht, welche Praxis sie einführen soll. Sie zeigen, wohin zu schauen ist: was die Einheit in ihre Menschen investiert und ob die tägliche Arbeit die haltenden Bindungen stärkt oder schwächt.") },
            { type: "stat", n: "694", t: x(
              "effect sizes from 82 studies of collective turnover, synthesised by Heavey, Holwerda and Hausknecht (Journal of Applied Psychology, 2013).",
              "madhësi efekti nga 82 studime të largimeve kolektive, të përmbledhura nga Heavey, Holwerda dhe Hausknecht (Journal of Applied Psychology, 2013).",
              "Effektgrößen aus 82 Studien zur kollektiven Fluktuation, zusammengefasst von Heavey, Holwerda und Hausknecht (Journal of Applied Psychology, 2013).") },
          ],
          note: x(
            "Heavey, Holwerda and Hausknecht (2013), Journal of Applied Psychology 98(3), 412–453, abstract.",
            "Heavey, Holwerda dhe Hausknecht (2013), Journal of Applied Psychology 98(3), 412–453, abstrakti.",
            "Heavey, Holwerda und Hausknecht (2013), Journal of Applied Psychology 98(3), 412–453, Abstract."),
          source: ["turnover-heavey-2013"],
        },
        {
          id: "iii-protocol", layer: "protocol",
          title: [x("Build the ties", "Ndërto lidhjet", "Bindungen bewusst"), x("on purpose", "me qëllim", "aufbauen")],
          lead: x(
            "Links, fit and sacrifice can be designed into ordinary operating routines.",
            "Lidhjet, përputhja dhe sakrifica mund të projektohen brenda rutinave të zakonshme të punës.",
            "Verbindungen, Passung und Verzicht lassen sich in gewöhnliche Betriebsroutinen einbauen."),
          blocks: [
            { type: "p", text: x(
              "Embeddedness is not a perk programme. It grows when people have real roles in the team, when schedules respect their lives where possible, and when their contribution is visible. A manager can review the team once a quarter with three columns, links, fit and sacrifice, and ask for each person what the work currently gives them. Do it with each person, not about them: their view matters more than the manager's guess.",
              "Lidhja me vendin e punës nuk është program përfitimesh. Rritet kur njerëzit kanë role të vërteta në ekip, kur oraret e respektojnë jetën e tyre kur është e mundur dhe kur kontributi i tyre shihet. Një drejtues mund ta rishikojë ekipin një herë në tremujor me tri kolona, lidhjet, përputhja dhe sakrifica, dhe të pyesë për secilin çfarë i jep puna tani. Bëje me çdo person, jo për të: mendimi i tij ka më shumë rëndësi se hamendja e drejtuesit.",
              "Einbettung ist kein Vergünstigungsprogramm. Sie wächst, wenn Menschen echte Rollen im Team haben, wenn Dienstpläne ihr Leben nach Möglichkeit respektieren und wenn ihr Beitrag sichtbar ist. Eine Führungskraft kann das Team einmal im Quartal mit drei Spalten prüfen, Verbindungen, Passung und Verzicht, und für jede Person fragen, was die Arbeit ihr gerade gibt. Mit jeder Person, nicht über sie: Ihre Sicht zählt mehr als die Vermutung der Leitung.") },
            { type: "steps", items: [
              { h: x("Give a role", "Jep një rol", "Eine Rolle geben"), p: x("Trainer, checker, owner of a small standard.", "Trajner, kontrollues, pronar i një standardi të vogël.", "Einarbeiter, Prüfer, Verantwortliche eines kleinen Standards.") },
              { h: x("Connect people", "Lidh njerëzit", "Menschen verbinden"), p: x("Pairs across shifts and languages, not only cliques.", "Çifte përtej turneve dhe gjuhëve, jo vetëm grupe të mbyllura.", "Paare über Schichten und Sprachen hinweg, nicht nur Cliquen.") },
              { h: x("Fit the schedule", "Përshtat orarin", "Dienstplan anpassen"), p: x("Ask about fixed commitments before planning.", "Pyet për angazhimet e fiksuara para planifikimit.", "Vor der Planung feste Verpflichtungen erfragen.") },
              { h: x("Make it visible", "Bëje të dukshme", "Sichtbar machen"), p: x("Name contributions in the shift briefing.", "Përmend kontributet në mbledhjen e turnit.", "Beiträge in der Schichtbesprechung nennen.") },
              { h: x("Ask what they would lose", "Pyet çfarë do të humbnin", "Fragen, was sie verlören"), p: x("And protect what matters most to them.", "Dhe mbro atë që ka më shumë rëndësi për ta.", "Und schützen, was ihnen am wichtigsten ist.") },
            ] },
            { type: "callout", reading: true, text: x(
              "Retention is built shift by shift, long before anyone writes a retention plan.",
              "Mbajtja e njerëzve ndërtohet turn pas turni, shumë kohë para se dikush të shkruajë një plan për të.",
              "Bindung entsteht Schicht für Schicht, lange bevor jemand einen Bindungsplan schreibt.") },
          ],
          note: x(
            "Editorial protocol informed by Mitchell et al. (2001) and Heavey et al. (2013); not a validated retention method.",
            "Protokoll i redaksisë, i mbështetur te Mitchell et al. (2001) dhe Heavey et al. (2013); nuk është metodë e vërtetuar mbajtjeje.",
            "Redaktionelles Protokoll, gestützt auf Mitchell et al. (2001) und Heavey et al. (2013); keine validierte Bindungsmethode."),
          source: ["mitchell-2001", "turnover-heavey-2013"],
        },
      ],
    },
    {
      id: "ch-iv", type: "chapter", numeral: "IV",
      title: x("What leaving costs the work", "Çfarë i kushton largimi punës", "Was Weggehen die Arbeit kostet"),
      pages: [
        {
          id: "iv-scene", layer: "scene", more: "high-volume-days",
          title: [x("A peak run", "Një ditë pik", "Ein Spitzentag"), x("with three newcomers", "me tre të ardhur të rinj", "mit drei Neuen")],
          lead: x(
            "The new people try hard. The experienced ones pay for it in attention.",
            "Njerëzit e rinj përpiqen fort. Ata me përvojë e paguajnë me vëmendje.",
            "Die Neuen strengen sich an. Die Erfahrenen zahlen dafür mit Aufmerksamkeit."),
          blocks: [
            { type: "flag", text: x("Constructed station scene, hypothetical, not a documented day", "Skenë e ndërtuar stacioni, hipotetike, jo ditë e dokumentuar", "Konstruierte Stationsszene, hypothetisch, kein dokumentierter Tag") },
            { type: "p", text: x(
              "Before a holiday peak, a station loses three experienced loaders in a month and hires three new ones. On the first heavy morning the headcount on the plan is complete. The reality is different. The newcomers ask good questions at the worst moments, put bags in the right zone but the wrong order, and miss the damaged parcels that a veteran would have set aside without thinking. The two remaining experienced loaders spend half their time checking and correcting. Loading finishes twenty minutes late, two tours leave with missing items and a minor injury occurs when a newcomer lifts a heavy box alone. The daily report shows full staffing and blames volume.",
              "Para një pike festash, një stacion humbet tre ngarkues me përvojë brenda një muaji dhe punëson tre të rinj. Në mëngjesin e parë të rëndë, numri i njerëzve në plan është i plotë. Realiteti është ndryshe. Të ardhurit e rinj bëjnë pyetje të mira në çastet më të këqija, i vendosin çantat në zonën e duhur por me radhë të gabuar dhe nuk i dallojnë pakot e dëmtuara që një veteran do t'i kishte lënë mënjanë pa menduar. Dy ngarkuesit me përvojë që kanë mbetur shpenzojnë gjysmën e kohës duke kontrolluar dhe korrigjuar. Ngarkimi mbaron njëzet minuta vonë, dy tura nisen me sende që mungojnë dhe ndodh një lëndim i lehtë kur një i ri ngre vetëm një kuti të rëndë. Raporti ditor tregon staf të plotë dhe fajëson vëllimin.",
              "Vor einer Feiertagsspitze verliert eine Station in einem Monat drei erfahrene Lader und stellt drei neue ein. Am ersten schweren Morgen ist die Kopfzahl im Plan vollständig. Die Wirklichkeit ist anders. Die Neuen stellen gute Fragen in den schlechtesten Momenten, legen Taschen in die richtige Zone, aber in falscher Reihenfolge, und übersehen beschädigte Pakete, die ein Erfahrener ohne Nachdenken aussortiert hätte. Die zwei verbliebenen Erfahrenen verbringen die Hälfte ihrer Zeit mit Prüfen und Korrigieren. Die Beladung endet zwanzig Minuten zu spät, zwei Touren fahren mit fehlenden Sendungen los, und eine leichte Verletzung passiert, als ein Neuer allein eine schwere Kiste hebt. Der Tagesbericht zeigt volle Besetzung und nennt das Volumen als Ursache.") },
            { type: "p", text: x(
              "The scene is invented; the author's last-mile background includes peak days and ramp-up, but these departures and this morning are not documented. Its point is that headcount is not capacity. Turnover removes experience, the informal checks experienced people perform without noticing, and the spare attention they normally give to everything else. Research on turnover and performance helps estimate where this loss is likely to show first, and why the answer depends on the kind of work.",
              "Skena është e shpikur; sfondi i autorit në last-mile përfshin ditë pik dhe përgatitje të stafit të ri, por këto largime dhe ky mëngjes nuk janë të dokumentuar. Pika e saj është se numri i njerëzve nuk është kapacitet. Largimet heqin përvojën, kontrollet joformale që njerëzit me përvojë i bëjnë pa e vënë re, dhe vëmendjen e lirë që zakonisht ua japin gjithçkaje tjetër. Kërkimi për largimet dhe performancën ndihmon të vlerësohet ku ka gjasa të shfaqet e para kjo humbje, dhe pse përgjigjja varet nga lloji i punës.",
              "Die Szene ist erfunden; der Last-Mile-Hintergrund des Autors umfasst Spitzentage und Einarbeitung, diese Abgänge und dieser Morgen sind aber nicht dokumentiert. Ihr Punkt: Kopfzahl ist keine Kapazität. Fluktuation entfernt Erfahrung, die informellen Prüfungen, die Erfahrene unbemerkt leisten, und die freie Aufmerksamkeit, die sie sonst allem anderen geben. Die Forschung zu Fluktuation und Leistung hilft abzuschätzen, wo dieser Verlust zuerst sichtbar wird und warum die Antwort von der Art der Arbeit abhängt.") },
            { type: "callout", reading: true, text: x(
              "A full roster of new people is not a full team.",
              "Një plan i plotë me njerëz të rinj nuk është ekip i plotë.",
              "Ein voller Plan mit neuen Leuten ist kein volles Team.") },
          ],
          note: x(
            "Constructed illustration. On turnover and proximal outcomes, see Hancock et al. (2013). The essay named below is about running high-volume days.",
            "Ilustrim i ndërtuar. Për largimet dhe rezultatet e afërta, shih Hancock et al. (2013). Eseja e përmendur më poshtë flet për ditët me vëllim të lartë.",
            "Konstruierte Illustration. Zu Fluktuation und nahen Ergebnissen siehe Hancock et al. (2013). Der unten genannte Essay handelt von Tagen mit hohem Volumen."),
          source: ["turnover-hancock-2013"],
        },
        {
          id: "iv-concept", layer: "concept",
          title: [x("Where turnover", "Ku dëmtojnë", "Wo Fluktuation"), x("hurts most", "më shumë largimet", "am meisten schadet")],
          lead: x(
            "On average the link is small. In transport, service and safety it is several times larger.",
            "Mesatarisht lidhja është e vogël. Në transport, shërbim dhe siguri është disa herë më e madhe.",
            "Im Durchschnitt ist der Zusammenhang klein. In Transport, Service und Sicherheit ist er um ein Mehrfaches größer."),
          blocks: [
            { type: "p", text: x(
              "Hancock, Allen, Bosco, McDaniel and Pierce (2013) combined 48 independent samples with 157 effect sizes and almost 25,000 units. The mean corrected correlation between collective turnover and organisational performance was small, −.03. The relationship was stronger in manufacturing and transportation, for managerial employees, in mid-sized organisations and when performance was measured as customer service or as quality and safety. Proximal outcomes mediated the relationship with financial performance. For operations the pattern is the useful part: the damage is concentrated in the outcomes frontline teams produce every day.",
              "Hancock, Allen, Bosco, McDaniel dhe Pierce (2013) bashkuan 48 mostra të pavarura me 157 madhësi efekti dhe gati 25.000 njësi. Korrelacioni mesatar i korrigjuar mes largimeve kolektive dhe performancës së organizatës ishte i vogël, −0,03. Lidhja ishte më e fortë në prodhim dhe transport, për punonjësit drejtues, në organizatat e mesme dhe kur performanca matej si shërbim ndaj klientit ose si cilësi dhe siguri. Rezultatet e afërta e ndërmjetësuan lidhjen me performancën financiare. Për operacionet pjesa e dobishme është modeli: dëmi përqendrohet te rezultatet që ekipet e vijës së parë i prodhojnë çdo ditë.",
              "Hancock, Allen, Bosco, McDaniel und Pierce (2013) fassten 48 unabhängige Stichproben mit 157 Effektgrößen und fast 25.000 Einheiten zusammen. Die mittlere korrigierte Korrelation zwischen kollektiver Fluktuation und Organisationsleistung war klein, −0,03. Stärker war der Zusammenhang in Produktion und Transport, bei Führungskräften, in mittelgroßen Organisationen und wenn Leistung als Kundenservice oder als Qualität und Sicherheit gemessen wurde. Nahe Ergebnisse vermittelten den Zusammenhang mit der finanziellen Leistung. Für den Betrieb ist das Muster das Nützliche: Der Schaden ballt sich in den Ergebnissen, die Frontline-Teams täglich erzeugen.") },
            { type: "hbars", max: 0.14, label: x("Mean corrected correlation between turnover and performance, size of the negative link", "Korrelacioni mesatar i korrigjuar mes largimeve dhe performancës, madhësia e lidhjes negative", "Mittlere korrigierte Korrelation zwischen Fluktuation und Leistung, Größe des negativen Zusammenhangs"), items: [
              { k: x("All samples", "Të gjitha mostrat", "Alle Stichproben"), v: 0.03, n: x("−.03", "−0,03", "−0,03") },
              { k: x("Manufacturing and transportation", "Prodhim dhe transport", "Produktion und Transport"), v: 0.07, n: x("−.07", "−0,07", "−0,07") },
              { k: x("Managerial employees", "Punonjës drejtues", "Führungskräfte"), v: 0.08, n: x("−.08", "−0,08", "−0,08") },
              { k: x("Customer service outcomes", "Rezultatet e shërbimit ndaj klientit", "Kundenservice als Ergebnis"), v: 0.1, n: x("−.10", "−0,10", "−0,10") },
              { k: x("Quality and safety outcomes", "Rezultatet e cilësisë dhe sigurisë", "Qualität und Sicherheit als Ergebnis"), v: 0.12, n: x("−.12", "−0,12", "−0,12"), alert: true },
            ] },
            { type: "p", text: x(
              "Correlations of this size are small for any single unit and do not prove cause. Across many units and many days they add up to the late loads, missed parcels and avoidable injuries the scene described.",
              "Korrelacionet e kësaj madhësie janë të vogla për çdo njësi të vetme dhe nuk provojnë shkak. Në shumë njësi dhe shumë ditë ato mblidhen në ngarkimet e vonuara, pakot e humbura dhe lëndimet e shmangshme që përshkroi skena.",
              "Korrelationen dieser Größe sind für jede einzelne Einheit klein und beweisen keine Ursache. Über viele Einheiten und Tage summieren sie sich zu den späten Beladungen, fehlenden Paketen und vermeidbaren Verletzungen der Szene.") },
          ],
          note: x(
            "Hancock, Allen, Bosco, McDaniel and Pierce (2013), Journal of Management 39(3), 573–603, abstract: 48 samples, 157 effect sizes, N = 24,943. The bars show the size of negative correlations.",
            "Hancock, Allen, Bosco, McDaniel dhe Pierce (2013), Journal of Management 39(3), 573–603, abstrakti: 48 mostra, 157 madhësi efekti, N = 24.943. Shiritat tregojnë madhësinë e korrelacioneve negative.",
            "Hancock, Allen, Bosco, McDaniel und Pierce (2013), Journal of Management 39(3), 573–603, Abstract: 48 Stichproben, 157 Effektgrößen, N = 24.943. Die Balken zeigen die Größe negativer Korrelationen."),
          source: ["turnover-hancock-2013"],
        },
        {
          id: "iv-evidence", layer: "concept",
          title: [x("The first departures", "Largimet e para", "Die ersten Abgänge"), x("cost the most", "kushtojnë më shumë", "kosten am meisten")],
          lead: x(
            "In two industry studies, the harm of turnover was steepest at low rates and flattened as rates rose.",
            "Në dy studime industrie, dëmi i largimeve ishte më i pjerrët në norma të ulëta dhe u rrafshua kur normat u rritën.",
            "In zwei Branchenstudien war der Schaden der Fluktuation bei niedrigen Raten am steilsten und flachte mit steigenden Raten ab."),
          blocks: [
            { type: "p", text: x(
              "Shaw, Gupta and Delery (2005) tested four competing predictions of how voluntary turnover relates to workforce performance, in two studies each within a single industry. They found strong support for a curvilinear relationship: the link was negative, but it weakened as turnover increased. The early departures from a stable team did the most damage per person lost; at high rates each additional departure mattered less, perhaps because the team had already lost much of what turnover can take. They also found some modest support for safety and productivity as the path through which turnover affected financial performance.",
              "Shaw, Gupta dhe Delery (2005) provuan katër parashikime konkurruese për mënyrën si lidhet largimi vullnetar me performancën e fuqisë punëtore, në dy studime, secili brenda një industrie të vetme. Gjetën mbështetje të fortë për një lidhje kurbë: lidhja ishte negative, por dobësohej kur largimet rriteshin. Largimet e para nga një ekip i qëndrueshëm bënë dëmin më të madh për çdo person të humbur; në norma të larta çdo largim shtesë kishte më pak rëndësi, ndoshta sepse ekipi kishte humbur tashmë shumë nga ajo që mund të marrin largimet. Gjetën gjithashtu një mbështetje modeste për sigurinë dhe produktivitetin si rrugën përmes së cilës largimet ndikuan te performanca financiare.",
              "Shaw, Gupta und Delery (2005) prüften vier konkurrierende Vorhersagen dazu, wie freiwillige Fluktuation mit der Leistung der Belegschaft zusammenhängt, in zwei Studien innerhalb je einer Branche. Sie fanden starke Unterstützung für einen kurvenförmigen Zusammenhang: negativ, aber schwächer werdend, je höher die Fluktuation. Die ersten Abgänge aus einem stabilen Team richteten je verlorener Person den größten Schaden an; bei hohen Raten zählte jeder weitere Abgang weniger, vielleicht weil das Team bereits viel von dem verloren hatte, was Fluktuation nehmen kann. Sie fanden zudem mäßige Unterstützung dafür, dass Sicherheit und Produktivität der Weg sind, über den Fluktuation die finanzielle Leistung beeinflusst.") },
            { type: "p", text: x(
              "The lesson cuts two ways. A stable team should treat each early departure as significant, not as noise. A team used to high turnover should not read the flattening as safety: it may simply mean that experience is already scarce, and the work has adapted to a lower standard.",
              "Mësimi pret në dy drejtime. Një ekip i qëndrueshëm duhet ta trajtojë çdo largim të hershëm si të rëndësishëm, jo si zhurmë. Një ekip i mësuar me shumë largime nuk duhet ta lexojë rrafshimin si siguri: mund të thotë thjesht që përvoja është tashmë e rrallë dhe puna i është përshtatur një standardi më të ulët.",
              "Die Lehre schneidet in zwei Richtungen. Ein stabiles Team sollte jeden frühen Abgang als bedeutsam behandeln, nicht als Rauschen. Ein an hohe Fluktuation gewöhntes Team sollte das Abflachen nicht als Sicherheit lesen: Es kann einfach heißen, dass Erfahrung bereits knapp ist und sich die Arbeit einem niedrigeren Standard angepasst hat.") },
            { type: "callout", reading: true, text: x(
              "When turnover stops hurting, ask whether the team has already lost what it used to protect.",
              "Kur largimet nuk dhembin më, pyet nëse ekipi ka humbur tashmë atë që dikur mbronte.",
              "Wenn Fluktuation nicht mehr weh tut, fragen, ob das Team schon verloren hat, was es früher schützte.") },
          ],
          note: x(
            "Shaw, Gupta and Delery (2005), Academy of Management Journal 48(1), 50–68, abstract. The interpretation of the flattening is editorial.",
            "Shaw, Gupta dhe Delery (2005), Academy of Management Journal 48(1), 50–68, abstrakti. Interpretimi i rrafshimit është i redaksisë.",
            "Shaw, Gupta und Delery (2005), Academy of Management Journal 48(1), 50–68, Abstract. Die Deutung des Abflachens ist redaktionell."),
          source: ["turnover-shaw-2005"],
        },
        {
          id: "iv-protocol", layer: "protocol",
          title: [x("Measure turnover", "Mati largimet", "Fluktuation so"), x("where it hurts", "aty ku dhembin", "messen, wo sie schmerzt")],
          lead: x(
            "One annual percentage hides who left, when, from which role and what the work lost.",
            "Një përqindje vjetore e fsheh kush iku, kur, nga cili rol dhe çfarë humbi puna.",
            "Ein jährlicher Prozentsatz verbirgt, wer ging, wann, aus welcher Rolle und was die Arbeit verlor."),
          blocks: [
            { type: "p", text: x(
              "A useful turnover measure for operations separates departures by role, tenure and timing, and puts them next to the outcomes the research says are hit first: service, quality and safety. It can be built from records most sites already keep, using counts and aggregated figures rather than individual profiles. Agree with HR and the works council what is collected and who sees it.",
              "Një masë e dobishme largimesh për operacionet i ndan largimet sipas rolit, kohës në punë dhe kohës së largimit, dhe i vendos pranë rezultateve që sipas kërkimit goditen të parat: shërbimi, cilësia dhe siguria. Mund të ndërtohet nga regjistrat që shumica e vendeve i mbajnë tashmë, me numra dhe shifra të përmbledhura, jo me profile individuale. Bini dakord me burimet njerëzore dhe këshillin e punonjësve çfarë mblidhet dhe kush e sheh.",
              "Ein nützliches Fluktuationsmaß für den Betrieb trennt Abgänge nach Rolle, Betriebszugehörigkeit und Zeitpunkt und stellt sie neben die Ergebnisse, die laut Forschung zuerst getroffen werden: Service, Qualität und Sicherheit. Es lässt sich aus Unterlagen bauen, die die meisten Standorte schon führen, mit Zählungen und aggregierten Zahlen statt Einzelprofilen. Mit Personalbereich und Betriebsrat vereinbaren, was erhoben wird und wer es sieht.") },
            { type: "steps", items: [
              { h: x("Split by tenure", "Ndaje sipas kohës në punë", "Nach Zugehörigkeit trennen"), p: x("Under 90 days, under a year, longer: different causes.", "Nën 90 ditë, nën një vit, më gjatë: shkaqe të ndryshme.", "Unter 90 Tagen, unter einem Jahr, länger: verschiedene Ursachen.") },
              { h: x("Split by role", "Ndaje sipas rolit", "Nach Rolle trennen"), p: x("Leads and trainers count more than their number.", "Drejtuesit dhe trajnerët vlejnë më shumë se numri i tyre.", "Leitungen und Einarbeiter zählen mehr als ihre Zahl.") },
              { h: x("Track experience", "Ndiq përvojën", "Erfahrung verfolgen"), p: x("Share of shifts run with fewer than two experienced people.", "Pjesa e turneve me më pak se dy njerëz me përvojë.", "Anteil der Schichten mit weniger als zwei Erfahrenen.") },
              { h: x("Pair with outcomes", "Vendose pranë rezultateve", "Mit Ergebnissen koppeln"), p: x("Service, errors and safety in the same weeks.", "Shërbimi, gabimet dhe siguria në të njëjtat javë.", "Service, Fehler und Sicherheit in denselben Wochen.") },
              { h: x("Review monthly", "Rishiko çdo muaj", "Monatlich prüfen"), p: x("One page, one decision, one owner.", "Një faqe, një vendim, një pronar.", "Eine Seite, eine Entscheidung, eine Verantwortung.") },
            ] },
            { type: "callout", reading: true, text: x(
              "A turnover rate tells you how many left. A good measure tells you what the work lost.",
              "Një normë largimesh të tregon sa ikën. Një masë e mirë të tregon çfarë humbi puna.",
              "Eine Fluktuationsrate sagt, wie viele gingen. Ein gutes Maß sagt, was die Arbeit verlor.") },
          ],
          note: x(
            "Editorial protocol informed by Hancock et al. (2013) and Shaw et al. (2005); aggregate data only, under the applicable data-protection rules.",
            "Protokoll i redaksisë, i mbështetur te Hancock et al. (2013) dhe Shaw et al. (2005); vetëm të dhëna të përmbledhura, sipas rregullave të zbatueshme për mbrojtjen e të dhënave.",
            "Redaktionelles Protokoll, gestützt auf Hancock et al. (2013) und Shaw et al. (2005); nur aggregierte Daten, nach geltendem Datenschutz."),
          source: ["turnover-hancock-2013", "turnover-shaw-2005"],
        },
      ],
    },
    {
      id: "ch-v", type: "chapter", numeral: "V",
      title: x("The standard that survives departures", "Standardi që u mbijeton largimeve", "Der Standard, der Abgänge übersteht"),
      pages: [
        {
          id: "v-scene", layer: "scene", more: "a-good-sop-is-not-a-document",
          title: [x("Two stations,", "Dy stacione,", "Zwei Stationen,"), x("same turnover", "të njëjtat largime", "gleiche Fluktuation")],
          lead: x(
            "Both lose people at the same rate. Only one loses its performance with them.",
            "Të dyja humbasin njerëz me të njëjtin ritëm. Vetëm njëra humbet bashkë me ta edhe performancën.",
            "Beide verlieren Menschen im gleichen Tempo. Nur eine verliert mit ihnen ihre Leistung."),
          blocks: [
            { type: "flag", text: x("Hypothetical comparison, invented sites, no real data", "Krahasim hipotetik, vende të shpikura, pa të dhëna reale", "Hypothetischer Vergleich, erfundene Standorte, keine echten Daten") },
            { type: "p", text: x(
              "Imagine two delivery stations in the same region with similar volume and similar turnover. At the first, each experienced lead runs loading in their own way. The work is fast when the right people are in, and newcomers learn whatever their trainer happens to do. When a lead leaves, a whole way of working leaves with them. At the second, the same few loading steps are done the same way on every shift, written on one page with photos, and leads are expected to keep to them and improve them together. Newcomers learn one method. When a lead leaves, the method stays. Over a year both stations hire the same number of people, but the second one sees far fewer bad mornings after each departure.",
              "Imagjino dy stacione dorëzimi në të njëjtin rajon, me vëllim të ngjashëm dhe largime të ngjashme. Te i pari, çdo drejtues me përvojë e drejton ngarkimin sipas mënyrës së vet. Puna është e shpejtë kur janë njerëzit e duhur, dhe të ardhurit e rinj mësojnë atë që rastis të bëjë trajneri i tyre. Kur një drejtues ikën, me të ikën një mënyrë e tërë pune. Te i dyti, të njëjtët pak hapa ngarkimi bëhen njësoj në çdo turn, të shkruar në një faqe me fotografi, dhe drejtuesve u kërkohet t'i mbajnë dhe t'i përmirësojnë së bashku. Të ardhurit e rinj mësojnë një metodë. Kur një drejtues ikën, metoda mbetet. Brenda një viti të dy stacionet punësojnë të njëjtin numër njerëzish, por i dyti ka shumë më pak mëngjese të këqija pas çdo largimi.",
              "Man stelle sich zwei Zustellstationen in derselben Region vor, mit ähnlichem Volumen und ähnlicher Fluktuation. In der ersten steuert jede erfahrene Leitung die Beladung auf ihre Weise. Die Arbeit ist schnell, wenn die richtigen Leute da sind, und Neue lernen, was ihr Einarbeiter zufällig tut. Geht eine Leitung, geht eine ganze Arbeitsweise mit. In der zweiten werden dieselben wenigen Ladeschritte in jeder Schicht gleich erledigt, auf einer Seite mit Fotos beschrieben, und die Leitungen sollen sie einhalten und gemeinsam verbessern. Neue lernen eine Methode. Geht eine Leitung, bleibt die Methode. Über ein Jahr stellen beide Stationen gleich viele Menschen ein, doch die zweite erlebt nach jedem Abgang weit weniger schlechte Morgen.") },
            { type: "p", text: x(
              "The comparison is invented; no station's data are used, and the author's experience with SOPs and standard work in hotels and logistics is the only confirmed background. It anticipates a finding from a large retail chain: the same turnover can do very different damage depending on whether managers hold the operation to a shared standard. The design choice is not between standards and people. A standard that lives on one page and in every lead's daily practice is what lets new people become useful before they become experienced.",
              "Krahasimi është i shpikur; nuk përdoren të dhëna të asnjë stacioni, dhe përvoja e autorit me SOP-të dhe punën standarde në hotele dhe logjistikë është i vetmi sfond i konfirmuar. Ai paralajmëron një gjetje nga një rrjet i madh dyqanesh: të njëjtat largime mund të bëjnë dëme shumë të ndryshme në varësi të faktit nëse drejtuesit e mbajnë operacionin te një standard i përbashkët. Zgjedhja e dizajnit nuk është mes standardeve dhe njerëzve. Një standard që jeton në një faqe dhe në praktikën e përditshme të çdo drejtuesi është ai që u lejon njerëzve të rinj të bëhen të dobishëm para se të bëhen me përvojë.",
              "Der Vergleich ist erfunden; Daten einer Station werden nicht verwendet, und die Erfahrung des Autors mit SOPs und Standardarbeit in Hotel und Logistik ist der einzige bestätigte Hintergrund. Er nimmt einen Befund aus einer großen Einzelhandelskette vorweg: Dieselbe Fluktuation kann sehr unterschiedlichen Schaden anrichten, je nachdem, ob die Leitungen den Betrieb an einem gemeinsamen Standard halten. Die Gestaltungswahl liegt nicht zwischen Standards und Menschen. Ein Standard, der auf einer Seite und in der täglichen Praxis jeder Leitung lebt, lässt neue Menschen nützlich werden, bevor sie erfahren sind.") },
            { type: "callout", reading: true, text: x(
              "If the method lives only in people, it leaves when they do.",
              "Nëse metoda jeton vetëm te njerëzit, ikën kur ikin ata.",
              "Lebt die Methode nur in Menschen, geht sie mit ihnen.") },
          ],
          note: x(
            "Hypothetical comparison. The finding it anticipates is Ton and Huckman (2008). The essay named below argues that a good SOP is not a document.",
            "Krahasim hipotetik. Gjetja që paralajmëron është e Ton-it dhe Huckman-it (2008). Eseja e përmendur më poshtë argumenton se një SOP i mirë nuk është dokument.",
            "Hypothetischer Vergleich. Der vorweggenommene Befund stammt von Ton und Huckman (2008). Der unten genannte Essay argumentiert, dass eine gute SOP kein Dokument ist."),
          source: ["turnover-ton-huckman-2008"],
        },
        {
          id: "v-concept", layer: "concept",
          title: [x("Process discipline", "Disiplina e procesit", "Prozessdisziplin"), x("absorbs turnover", "i thith largimet", "fängt Fluktuation auf")],
          lead: x(
            "In stores that held to their standards, rising turnover did not reduce performance.",
            "Në dyqanet që i mbanin standardet, rritja e largimeve nuk e uli performancën.",
            "In Filialen, die ihre Standards hielten, senkte steigende Fluktuation die Leistung nicht."),
          blocks: [
            { type: "p", text: x(
              "Ton and Huckman (2008) studied 48 months of turnover data from the U.S. stores of a major retail chain, in work that depends on repeating known tasks well. On average, turnover was associated with lower performance, measured as profit margin and customer service. The effect depended on management. The authors measured process conformance, the extent to which store managers aimed to reduce variation by keeping operations in line with a set of prescribed standards. In high-conformance stores, where managers implemented standard policies with discipline, increasing turnover had no negative effect on performance. In low-conformance stores, where deviations were tolerated, the negative effect was pronounced.",
              "Ton dhe Huckman (2008) studiuan 48 muaj të dhënash për largimet nga dyqanet amerikane të një rrjeti të madh shitjeje me pakicë, në një punë që varet nga përsëritja e mirë e detyrave të njohura. Mesatarisht, largimet lidheshin me performancë më të ulët, të matur si marzh fitimi dhe shërbim ndaj klientit. Efekti varej nga drejtimi. Autorët matën përputhjen me procesin, masën në të cilën menaxherët e dyqaneve synonin ta ulnin ndryshueshmërinë duke e mbajtur punën në përputhje me një grup standardesh të përcaktuara. Në dyqanet me përputhje të lartë, ku menaxherët i zbatonin politikat standarde me disiplinë, rritja e largimeve nuk kishte efekt negativ në performancë. Në dyqanet me përputhje të ulët, ku shmangiet toleroheshin, efekti negativ ishte i theksuar.",
              "Ton und Huckman (2008) untersuchten 48 Monate Fluktuationsdaten der US-Filialen einer großen Einzelhandelskette, in einer Arbeit, die vom guten Wiederholen bekannter Aufgaben lebt. Im Durchschnitt ging Fluktuation mit geringerer Leistung einher, gemessen an Gewinnmarge und Kundenservice. Der Effekt hing von der Führung ab. Die Autoren maßen Prozesskonformität, also wie sehr Filialleitungen Abweichungen verringern wollten, indem sie den Betrieb an vorgegebenen Standards ausrichteten. In Filialen mit hoher Konformität, wo Standards diszipliniert umgesetzt wurden, hatte steigende Fluktuation keinen negativen Effekt auf die Leistung. In Filialen mit niedriger Konformität, wo Abweichungen geduldet wurden, war der negative Effekt ausgeprägt.") },
            { type: "p", text: x(
              "The finding concerns work built on repetition of known tasks, in one company's stores. It does not say that standards prevent people from leaving, or that rigid rules suit every job. It says that, where the work can be standardised, a well-kept standard lets the operation absorb new people. Process discipline here means keeping a shared method, not policing individuals.",
              "Gjetja ka të bëjë me punë të ndërtuar mbi përsëritjen e detyrave të njohura, në dyqanet e një kompanie. Nuk thotë se standardet i pengojnë njerëzit të ikin, ose se rregullat e ngurta i përshtaten çdo pune. Thotë se, kur puna mund të standardizohet, një standard i mbajtur mirë i lejon operacionit t'i thithë njerëzit e rinj. Disiplina e procesit këtu do të thotë të mbash një metodë të përbashkët, jo t'i ndjekësh individët.",
              "Der Befund betrifft Arbeit aus wiederholten bekannten Aufgaben, in den Filialen eines Unternehmens. Er sagt nicht, dass Standards Menschen am Gehen hindern oder dass starre Regeln zu jeder Arbeit passen. Er sagt, dass ein gut gepflegter Standard dort, wo Arbeit standardisierbar ist, dem Betrieb erlaubt, neue Menschen aufzunehmen. Prozessdisziplin heißt hier, eine gemeinsame Methode zu halten, nicht Einzelne zu überwachen.") },
            { type: "stat", n: x("48 months", "48 muaj", "48 Monate"), t: x(
              "of turnover data from the U.S. stores of a major retail chain; no negative effect of turnover where process conformance was high (Ton and Huckman, Organization Science, 2008).",
              "të dhëna largimesh nga dyqanet amerikane të një rrjeti të madh shitjeje; asnjë efekt negativ i largimeve aty ku përputhja me procesin ishte e lartë (Ton dhe Huckman, Organization Science, 2008).",
              "Fluktuationsdaten aus den US-Filialen einer großen Einzelhandelskette; kein negativer Effekt der Fluktuation bei hoher Prozesskonformität (Ton und Huckman, Organization Science, 2008).") },
          ],
          note: x(
            "Ton and Huckman (2008), Organization Science 19(1), 56–68, abstract.",
            "Ton dhe Huckman (2008), Organization Science 19(1), 56–68, abstrakti.",
            "Ton und Huckman (2008), Organization Science 19(1), 56–68, Abstract."),
          source: ["turnover-ton-huckman-2008"],
        },
        {
          id: "v-model", layer: "concept",
          title: [x("The knowledge that", "Njohuria që", "Das Wissen, das"), x("walks out the door", "del nga dera", "zur Tür hinausgeht")],
          lead: x(
            "Some of what experienced people know can be written down. Some can only be passed on in practice.",
            "Një pjesë e asaj që dinë njerëzit me përvojë mund të shkruhet. Një pjesë mund të përcillet vetëm në praktikë.",
            "Manches, was Erfahrene wissen, lässt sich aufschreiben. Manches lässt sich nur in der Praxis weitergeben."),
          blocks: [
            { type: "p", text: x(
              "When an experienced person leaves, three kinds of knowledge are at risk. The first is the method: the steps and checks of a task, which a standard can hold. The second is judgement: knowing which exception matters, which customer needs a call, which warning on a screen can wait. It is learned by working beside someone, and needs time with experienced colleagues. The third is the network: knowing whom to ask in another department or at a partner. It is held in relationships and must be handed over deliberately. Ton and Huckman's result concerns the first kind; the meta-analyses suggest that proximal outcomes, the ones that depend on judgement and coordination, are where loss shows first.",
              "Kur një person me përvojë ikën, tri lloje njohurish janë në rrezik. E para është metoda: hapat dhe kontrollet e një detyre, që një standard mund t'i mbajë. E dyta është gjykimi: të dish cili përjashtim ka rëndësi, cili klient ka nevojë për një telefonatë, cili paralajmërim në ekran mund të presë. Mësohet duke punuar pranë dikujt dhe kërkon kohë me kolegë me përvojë. E treta është rrjeti: të dish kë të pyesësh në një repart tjetër ose te një partner. Mbahet në marrëdhënie dhe duhet dorëzuar me qëllim. Rezultati i Ton-it dhe Huckman-it ka të bëjë me llojin e parë; meta-analizat sugjerojnë se rezultatet e afërta, ato që varen nga gjykimi dhe koordinimi, janë aty ku humbja shfaqet e para.",
              "Wenn eine erfahrene Person geht, sind drei Arten von Wissen gefährdet. Die erste ist die Methode: Schritte und Prüfungen einer Aufgabe, die ein Standard halten kann. Die zweite ist Urteilsvermögen: zu wissen, welche Ausnahme zählt, welcher Kunde einen Anruf braucht, welche Warnung auf dem Bildschirm warten kann. Es wird durch Arbeiten neben jemandem gelernt und braucht Zeit mit Erfahrenen. Die dritte ist das Netzwerk: zu wissen, wen man in einer anderen Abteilung oder bei einem Partner fragt. Es steckt in Beziehungen und muss bewusst übergeben werden. Der Befund von Ton und Huckman betrifft die erste Art; die Metaanalysen legen nahe, dass sich der Verlust zuerst bei nahen Ergebnissen zeigt, die von Urteil und Koordination abhängen.") },
            { type: "cards", cols: 3, items: [
              { h: x("Method · write it", "Metoda · shkruaje", "Methode · aufschreiben"), p: x("One-page standard, photos, checks.", "Standard në një faqe, fotografi, kontrolle.", "Einseitiger Standard, Fotos, Prüfungen.") },
              { h: x("Judgement · pair it", "Gjykimi · çiftoje", "Urteil · im Tandem"), p: x("Shifts side by side with experienced people.", "Turne krah për krah me njerëz me përvojë.", "Schichten Seite an Seite mit Erfahrenen.") },
              { h: x("Network · hand it over", "Rrjeti · dorëzoje", "Netzwerk · übergeben"), p: x("Introductions, not just a contact list.", "Prezantime, jo vetëm një listë kontaktesh.", "Vorstellungen, nicht nur eine Kontaktliste.") },
            ] },
            { type: "callout", reading: true, text: x(
              "Write down what can be written. Pair people for what cannot.",
              "Shkruaj atë që mund të shkruhet. Çifto njerëzit për atë që nuk mund të shkruhet.",
              "Aufschreiben, was sich aufschreiben lässt. Menschen paaren für das, was nicht geht.") },
          ],
          note: x(
            "Editorial model. Ton and Huckman (2008) on standards; Heavey et al. (2013) and Hancock et al. (2013) on proximal outcomes. The three kinds of knowledge are an editorial simplification.",
            "Model i redaksisë. Ton dhe Huckman (2008) për standardet; Heavey et al. (2013) dhe Hancock et al. (2013) për rezultatet e afërta. Tri llojet e njohurive janë thjeshtim i redaksisë.",
            "Redaktionelles Modell. Ton und Huckman (2008) zu Standards; Heavey et al. (2013) und Hancock et al. (2013) zu nahen Ergebnissen. Die drei Wissensarten sind eine redaktionelle Vereinfachung."),
          source: ["turnover-ton-huckman-2008", "turnover-heavey-2013", "turnover-hancock-2013"],
        },
        {
          id: "v-protocol", layer: "protocol",
          title: [x("Find the single", "Gjej pikat e vetme", "Einzelne"), x("points of failure", "të dështimit", "Ausfallpunkte finden")],
          lead: x(
            "Before the next resignation, know which tasks would stop if one person left.",
            "Para dorëheqjes së ardhshme, dije cilat detyra do të ndaleshin po të ikte një person.",
            "Vor der nächsten Kündigung wissen, welche Aufgaben stehen blieben, wenn eine Person ginge."),
          blocks: [
            { type: "p", text: x(
              "A skills matrix lists the team against its tasks and shows, for each task, how many people can do it and how many can train it. It turns a vague worry about losing a key person into a short list of tasks with too little cover. Combined with one-page standards for the tasks that can be standardised and paired shifts for the rest, it lets a manager prepare for departures that have not yet happened. Ratings describe capability for planning, not performance for appraisal.",
              "Një matricë aftësish e vendos ekipin përballë detyrave të tij dhe tregon, për çdo detyrë, sa njerëz mund ta bëjnë dhe sa mund ta trajnojnë. Ajo e kthen një shqetësim të paqartë për humbjen e një personi kyç në një listë të shkurtër detyrash me mbulim të pamjaftueshëm. E kombinuar me standarde në një faqe për detyrat që standardizohen dhe me turne në çift për të tjerat, i lejon një drejtuesi të përgatitet për largime që nuk kanë ndodhur ende. Vlerësimet përshkruajnë aftësinë për planifikim, jo performancën për vlerësim personal.",
              "Eine Qualifikationsmatrix stellt das Team seinen Aufgaben gegenüber und zeigt für jede Aufgabe, wie viele sie können und wie viele sie einarbeiten können. Sie macht aus der vagen Sorge, eine Schlüsselperson zu verlieren, eine kurze Liste unterbesetzter Aufgaben. Zusammen mit einseitigen Standards für standardisierbare Aufgaben und Tandemschichten für die übrigen lässt sie eine Führungskraft sich auf Abgänge vorbereiten, die noch nicht geschehen sind. Die Bewertungen beschreiben Fähigkeiten für die Planung, keine Leistung für Beurteilungen.") },
            { type: "steps", items: [
              { h: x("List the tasks", "Rendit detyrat", "Aufgaben auflisten"), p: x("The ten that keep the shift running.", "Të dhjetat që e mbajnë turnin në këmbë.", "Die zehn, die die Schicht am Laufen halten.") },
              { h: x("Rate the cover", "Vlerëso mbulimin", "Abdeckung bewerten"), p: x("Who can do it alone; who can train it.", "Kush mund ta bëjë vetëm; kush mund ta trajnojë.", "Wer es allein kann; wer es einarbeiten kann.") },
              { h: x("Mark the gaps", "Shëno boshllëqet", "Lücken markieren"), p: x("Any task with one person, or none on a shift.", "Çdo detyrë me një person, ose pa asnjë në një turn.", "Jede Aufgabe mit einer Person oder keiner in einer Schicht.") },
              { h: x("Standardise or pair", "Standardizo ose çifto", "Standardisieren oder paaren"), p: x("A one-page standard, or planned shifts side by side.", "Një standard në një faqe, ose turne të planifikuara krah për krah.", "Ein einseitiger Standard oder geplante Tandemschichten.") },
              { h: x("Recheck quarterly", "Rikontrollo çdo tremujor", "Quartalsweise prüfen"), p: x("And after every departure.", "Dhe pas çdo largimi.", "Und nach jedem Abgang.") },
            ] },
            { type: "callout", reading: true, text: x(
              "Plan for the resignation you have not received yet.",
              "Planifiko për dorëheqjen që nuk e ke marrë ende.",
              "Für die Kündigung planen, die noch nicht eingegangen ist.") },
          ],
          note: x(
            "Editorial protocol informed by Ton and Huckman (2008); the Skills Matrix on this site does the counting. Not a performance appraisal tool.",
            "Protokoll i redaksisë, i mbështetur te Ton dhe Huckman (2008); Matrica e aftësive në këtë faqe e bën numërimin. Nuk është mjet vlerësimi i performancës.",
            "Redaktionelles Protokoll, gestützt auf Ton und Huckman (2008); die Qualifikationsmatrix auf dieser Seite übernimmt das Zählen. Kein Werkzeug zur Leistungsbeurteilung."),
          source: ["turnover-ton-huckman-2008"],
        },
      ],
    },
    {
      id: "ch-vi", type: "chapter", numeral: "VI",
      title: x("Designing for staying", "Ta projektosh qëndrimin", "Bleiben gestalten"),
      pages: [
        {
          id: "vi-scene", layer: "scene", more: "the-operations-manager-i-want-to-be",
          title: [x("The monthly review", "Rishikimi mujor", "Die Monatsrunde,"), x("that changed one thing", "që ndryshoi një gjë", "die eine Sache änderte")],
          lead: x(
            "The meeting used to end with a turnover percentage. Now it ends with a decision.",
            "Takimi dikur mbaronte me një përqindje largimesh. Tani mbaron me një vendim.",
            "Die Besprechung endete früher mit einer Fluktuationsquote. Jetzt endet sie mit einer Entscheidung."),
          blocks: [
            { type: "flag", text: x("Composite management scene, hypothetical, not a documented meeting", "Skenë e përbërë drejtimi, hipotetike, jo takim i dokumentuar", "Zusammengesetzte Führungsszene, hypothetisch, keine dokumentierte Besprechung") },
            { type: "p", text: x(
              "For a year, an operations manager's monthly review showed one slide on people: the turnover rate, slightly above target, with a comment about the labour market. This month the slide is different. It shows that four of the last six departures happened in the first 60 days, all on the night shift, and that three of them started work in weeks when the shift lead was on leave. Two stay conversations with current night staff mention the same thing: nobody explains the job at night, and new people are left alone too early. The team agrees on one change: no new starter begins on nights without a named buddy for the first two weeks, and the lead's leave is planned around starts.",
              "Për një vit, rishikimi mujor i një drejtuesi operacionesh tregonte një slajd për njerëzit: normën e largimeve, pak mbi objektivin, me një koment për tregun e punës. Këtë muaj slajdi është ndryshe. Tregon se katër nga gjashtë largimet e fundit ndodhën në 60 ditët e para, të gjitha në turnin e natës, dhe se tre prej tyre nisën punë në javë kur drejtuesi i turnit ishte me pushime. Dy biseda qëndrimi me stafin aktual të natës përmendin të njëjtën gjë: natën askush nuk e shpjegon punën, dhe njerëzit e rinj lihen vetëm shumë herët. Ekipi bie dakord për një ndryshim: asnjë i ri nuk nis në turnin e natës pa një shoqërues me emër për dy javët e para, dhe pushimet e drejtuesit planifikohen duke pasur parasysh fillimet.",
              "Ein Jahr lang zeigte die Monatsrunde einer Betriebsleitung eine Folie zum Personal: die Fluktuationsrate, leicht über Ziel, mit einem Kommentar zum Arbeitsmarkt. Diesen Monat ist die Folie anders. Sie zeigt, dass vier der letzten sechs Abgänge in den ersten 60 Tagen geschahen, alle in der Nachtschicht, und dass drei davon in Wochen anfingen, in denen die Schichtleitung im Urlaub war. Zwei Bleibegespräche mit dem aktuellen Nachtteam nennen dasselbe: Nachts erklärt niemand die Arbeit, und Neue werden zu früh allein gelassen. Das Team vereinbart eine Änderung: Niemand beginnt in der Nacht ohne benannten Buddy für die ersten zwei Wochen, und der Urlaub der Leitung wird um die Einstiege herum geplant.") },
            { type: "p", text: x(
              "The scene is constructed and reports no real figures. It shows the shift this volume argues for: from turnover as a number to turnover as a pattern in the work, with causes a manager can act on. The change chosen is small and testable. Whether it works will be visible in two or three months in the same measure: departures in the first 60 days on nights. If it does not, the team will learn something and try the next change.",
              "Skena është e ndërtuar dhe nuk raporton shifra reale. Ajo tregon zhvendosjen që mbron ky vëllim: nga largimi si numër te largimi si model në punë, me shkaqe për të cilat një drejtues mund të veprojë. Ndryshimi i zgjedhur është i vogël dhe i provueshëm. Nëse funksionon do të shihet pas dy ose tre muajsh në të njëjtën masë: largimet në 60 ditët e para në turnin e natës. Nëse nuk funksionon, ekipi do të mësojë diçka dhe do ta provojë ndryshimin e radhës.",
              "Die Szene ist konstruiert und nennt keine echten Zahlen. Sie zeigt den Wechsel, für den dieser Band eintritt: von Fluktuation als Zahl zu Fluktuation als Muster in der Arbeit, mit Ursachen, an denen eine Führungskraft ansetzen kann. Die gewählte Änderung ist klein und prüfbar. Ob sie wirkt, zeigt sich in zwei oder drei Monaten an derselben Messgröße: Abgänge in den ersten 60 Tagen in der Nacht. Wirkt sie nicht, lernt das Team etwas und probiert die nächste Änderung.") },
            { type: "callout", reading: true, text: x(
              "A turnover report is useful when it ends with a change someone owns.",
              "Një raport largimesh është i dobishëm kur mbaron me një ndryshim që e ka dikush në dorë.",
              "Ein Fluktuationsbericht ist nützlich, wenn er mit einer Änderung endet, für die jemand verantwortlich ist.") },
          ],
          note: x(
            "Constructed illustration. On evidence-based retention, see Allen, Bryant and Vardaman (2010). The essay named below is the author's own account of the operations manager the author wants to be.",
            "Ilustrim i ndërtuar. Për mbajtjen e njerëzve të bazuar në prova, shih Allen, Bryant dhe Vardaman (2010). Eseja e përmendur më poshtë është rrëfimi i vetë autorit për drejtuesin e operacioneve që do të jetë.",
            "Konstruierte Illustration. Zu evidenzbasierter Bindung siehe Allen, Bryant und Vardaman (2010). Der unten genannte Essay ist der eigene Bericht des Autors über die Betriebsleitung, die er sein will."),
          source: ["turnover-allen-2010"],
        },
        {
          id: "vi-concept", layer: "concept",
          title: [x("From misconceptions", "Nga keqkuptimet", "Von Fehlannahmen"), x("to evidence", "te prova", "zu Belegen")],
          lead: x(
            "Retention works when managers share an understanding of turnover, know its causes and adapt them to context.",
            "Mbajtja e njerëzve funksionon kur drejtuesit ndajnë një kuptim të largimeve, i njohin shkaqet dhe i përshtatin me kontekstin.",
            "Bindung wirkt, wenn Führungskräfte Fluktuation gemeinsam verstehen, ihre Ursachen kennen und sie an den Kontext anpassen."),
          blocks: [
            { type: "p", text: x(
              "Allen, Bryant and Vardaman (2010) wrote about the gap between turnover research and management practice. They replaced several common misconceptions with guidelines for evidence-based retention, built on three capabilities: a shared understanding of turnover in the organisation, knowledge of cause-and-effect relationships, and the ability to adapt that knowledge to different contexts. Their article offers tools, including an illustration of the relative strength of turnover predictors and a framework for implementing retention strategies. Read with the rest of this volume, the point is concrete. Not every departure is bad, not every cause is pay, and not every solution belongs to HR: many of the strongest levers sit in daily operations.",
              "Allen, Bryant dhe Vardaman (2010) shkruan për hendekun mes kërkimit për largimet dhe praktikës së drejtimit. Ata i zëvendësuan disa keqkuptime të zakonshme me udhëzime për mbajtjen e njerëzve të bazuar në prova, të ndërtuara mbi tri aftësi: një kuptim të përbashkët të largimeve në organizatë, njohjen e marrëdhënieve shkak-pasojë dhe aftësinë për ta përshtatur këtë njohuri në kontekste të ndryshme. Artikulli i tyre ofron mjete, përfshirë një ilustrim të forcës relative të parashikuesve të largimit dhe një kornizë për zbatimin e strategjive të mbajtjes. I lexuar bashkë me pjesën tjetër të këtij vëllimi, mesazhi është konkret. Jo çdo largim është i keq, jo çdo shkak është paga dhe jo çdo zgjidhje u përket burimeve njerëzore: shumë nga levat më të forta ndodhen në operacionet e përditshme.",
              "Allen, Bryant und Vardaman (2010) schrieben über die Lücke zwischen Fluktuationsforschung und Führungspraxis. Sie ersetzten mehrere verbreitete Fehlannahmen durch Leitlinien für evidenzbasierte Bindung, gestützt auf drei Fähigkeiten: ein gemeinsames Verständnis von Fluktuation in der Organisation, Wissen über Ursache und Wirkung und die Fähigkeit, dieses Wissen an verschiedene Kontexte anzupassen. Ihr Artikel bietet Werkzeuge, darunter eine Darstellung der relativen Stärke von Fluktuationsprädiktoren und einen Rahmen zur Umsetzung von Bindungsstrategien. Zusammen mit dem Rest dieses Bandes gelesen, ist die Botschaft konkret: Nicht jeder Abgang ist schlecht, nicht jede Ursache ist der Lohn, und nicht jede Lösung gehört dem Personalbereich; viele der stärksten Hebel liegen im täglichen Betrieb.") },
            { type: "rows", compact: true, items: [
              { h: x("Shared understanding", "Kuptim i përbashkët", "Gemeinsames Verständnis"), p: x("Who leaves, when, from which role, and does it hurt?", "Kush ikën, kur, nga cili rol, dhe a dëmton?", "Wer geht, wann, aus welcher Rolle, und schadet es?") },
              { h: x("Cause and effect", "Shkak dhe pasojë", "Ursache und Wirkung"), p: x("First weeks, embeddedness, leadership, standards.", "Javët e para, lidhja me punën, drejtimi, standardet.", "Erste Wochen, Einbettung, Führung, Standards.") },
              { h: x("Adaptation", "Përshtatja", "Anpassung"), p: x("Test one change locally and measure it.", "Provo një ndryshim në vend dhe mate.", "Eine Änderung lokal testen und messen.") },
            ] },
            { type: "callout", reading: true, text: x(
              "The goal is not zero turnover. It is fewer avoidable departures and an operation that learns from the rest.",
              "Qëllimi nuk është zero largime. Është më pak largime të shmangshme dhe një operacion që mëson nga të tjerat.",
              "Ziel ist nicht null Fluktuation, sondern weniger vermeidbare Abgänge und ein Betrieb, der aus den übrigen lernt.") },
          ],
          note: x(
            "Allen, Bryant and Vardaman (2010), Academy of Management Perspectives 24(2), 48–64, abstract; Hom et al. (2017). The three rows translate the article's capabilities into operating questions.",
            "Allen, Bryant dhe Vardaman (2010), Academy of Management Perspectives 24(2), 48–64, abstrakti; Hom et al. (2017). Tri rreshtat i përkthejnë aftësitë e artikullit në pyetje operative.",
            "Allen, Bryant und Vardaman (2010), Academy of Management Perspectives 24(2), 48–64, Abstract; Hom et al. (2017). Die drei Zeilen übersetzen die Fähigkeiten des Artikels in Betriebsfragen."),
          source: ["turnover-allen-2010", "turnover-hom-2017"],
        },
        {
          id: "vi-protocol", layer: "protocol",
          title: [x("A 30/60/90-day", "Një rishikim", "Eine 30/60/90-Tage-"), x("retention review", "30/60/90-ditor", "Bindungsprüfung")],
          lead: x(
            "Three checkpoints, one measure and one change at a time.",
            "Tri pika kontrolli, një masë dhe një ndryshim në një kohë.",
            "Drei Prüfpunkte, eine Messgröße und jeweils eine Änderung."),
          blocks: [
            { type: "p", text: x(
              "The review below ties the chapters together. It starts from the pattern of departures, uses stay conversations to find causes, changes one thing in onboarding, embeddedness or standards, and checks the result. It needs no new budget, only the discipline to finish each cycle with a decision. Share the results with the team, in aggregate, so that people see what their conversations changed.",
              "Rishikimi më poshtë i lidh kapitujt bashkë. Nis nga modeli i largimeve, përdor bisedat e qëndrimit për të gjetur shkaqet, ndryshon një gjë në hyrjen në punë, në lidhjen me punën ose në standardet, dhe e kontrollon rezultatin. Nuk kërkon buxhet të ri, vetëm disiplinën për ta mbyllur çdo cikël me një vendim. Ndaji rezultatet me ekipin, të përmbledhura, që njerëzit të shohin çfarë ndryshuan bisedat e tyre.",
              "Die Prüfung unten verbindet die Kapitel. Sie beginnt beim Muster der Abgänge, nutzt Bleibegespräche zur Ursachensuche, ändert eine Sache in Einarbeitung, Einbettung oder Standards und prüft das Ergebnis. Sie braucht kein neues Budget, nur die Disziplin, jeden Zyklus mit einer Entscheidung abzuschließen. Die Ergebnisse aggregiert mit dem Team teilen, damit Menschen sehen, was ihre Gespräche verändert haben.") },
            { type: "steps", items: [
              { h: x("Day 0 · pattern", "Dita 0 · modeli", "Tag 0 · Muster"), p: x("Departures by tenure, role and shift for the last six months.", "Largimet sipas kohës në punë, rolit dhe turnit për gjashtë muajt e fundit.", "Abgänge nach Zugehörigkeit, Rolle und Schicht der letzten sechs Monate.") },
              { h: x("Day 30 · causes", "Dita 30 · shkaqet", "Tag 30 · Ursachen"), p: x("Stay conversations; skills matrix gaps; first-week reviews.", "Biseda qëndrimi; boshllëqet e matricës së aftësive; rishikimet e javës së parë.", "Bleibegespräche; Lücken der Qualifikationsmatrix; Rückblicke auf erste Wochen.") },
              { h: x("Day 60 · change", "Dita 60 · ndryshimi", "Tag 60 · Änderung"), p: x("One change, one owner, one measure, agreed with the team.", "Një ndryshim, një pronar, një masë, të rëna dakord me ekipin.", "Eine Änderung, eine Verantwortung, eine Messgröße, mit dem Team vereinbart.") },
              { h: x("Day 90 · decide", "Dita 90 · vendimi", "Tag 90 · Entscheidung"), p: x("Keep, adjust or stop; start the next cycle.", "Mbaje, rregulloje ose ndale; nis ciklin e radhës.", "Beibehalten, anpassen oder beenden; nächsten Zyklus starten.") },
            ] },
            { type: "callout", reading: true, text: x(
              "Retention is an operating result. Manage it with the same discipline as any other.",
              "Mbajtja e njerëzve është rezultat operacional. Menaxhoje me të njëjtën disiplinë si çdo rezultat tjetër.",
              "Bindung ist ein Betriebsergebnis. Sie verdient dieselbe Disziplin wie jedes andere.") },
          ],
          note: x(
            "Editorial protocol informed by Allen, Bryant and Vardaman (2010), Heavey et al. (2013) and Ton and Huckman (2008); not an HR policy.",
            "Protokoll i redaksisë, i mbështetur te Allen, Bryant dhe Vardaman (2010), Heavey et al. (2013) dhe Ton e Huckman (2008); nuk është politikë e burimeve njerëzore.",
            "Redaktionelles Protokoll, gestützt auf Allen, Bryant und Vardaman (2010), Heavey et al. (2013) und Ton und Huckman (2008); keine Personalrichtlinie."),
          source: ["turnover-allen-2010", "turnover-heavey-2013", "turnover-ton-huckman-2008"],
        },
      ],
    },
    {
      id: "tool", tool: "/tools/skills-matrix/",
      kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: [x("One card.", "Një kartë.", "Eine Karte."), x("One team.", "Një ekip.", "Ein Team.")],
      lead: x(
        "The Retention Risk Card: a planning aid for one team, reviewed monthly. Not a prediction of who will resign, a performance rating or a file on any person; summaries show patterns by tenure, role and shift, never names.",
        "Karta e rrezikut të largimit: një ndihmë planifikimi për një ekip, e rishikuar çdo muaj. Nuk është parashikim se kush do të japë dorëheqjen, vlerësim performance ose dosje për ndonjë person; përmbledhjet tregojnë modele sipas kohës në punë, rolit dhe turnit, kurrë emra.",
        "Die Karte des Abwanderungsrisikos: eine Planungshilfe für ein Team, monatlich geprüft. Keine Vorhersage, wer kündigt, keine Leistungsbewertung und keine Akte über eine Person; Zusammenfassungen zeigen Muster nach Zugehörigkeit, Rolle und Schicht, nie Namen."),
      blocks: [
        { type: "form", items: [
          { h: x("Pattern", "Modeli", "Muster"), hint: x("how many left in the last six months, and how many within 90 days of starting?", "sa ikën në gjashtë muajt e fundit, dhe sa brenda 90 ditëve nga fillimi?", "wie viele gingen in den letzten sechs Monaten, und wie viele binnen 90 Tagen nach Beginn?") },
          { h: x("Where", "Ku", "Wo"), hint: x("which role, shift or lead do the departures cluster around?", "rreth cilit rol, turn ose drejtuesi grumbullohen largimet?", "um welche Rolle, Schicht oder Leitung häufen sich die Abgänge?") },
          { h: x("First weeks", "Javët e para", "Erste Wochen"), hint: x("does every starter have a plan, a buddy and a check at day 7 and day 30?", "a ka çdo i ri një plan, një shoqërues dhe një kontroll në ditën 7 dhe 30?", "hat jeder Neue einen Plan, einen Buddy und ein Gespräch an Tag 7 und 30?") },
          { h: x("Ties", "Lidhjet", "Bindungen"), hint: x("what did the last stay conversations say keeps people, and what would make them leave?", "çfarë thanë bisedat e fundit të qëndrimit se i mban njerëzit, dhe çfarë do t'i bënte të iknin?", "was nannten die letzten Bleibegespräche als Haltegrund, und was würde zum Gehen führen?") },
          { h: x("Cover", "Mbulimi", "Abdeckung"), hint: x("which tasks have one trained person, or none on a shift?", "cilat detyra kanë një person të trajnuar, ose asnjë në një turn?", "welche Aufgaben haben eine eingearbeitete Person oder keine in einer Schicht?") },
          { h: x("Standard", "Standardi", "Standard"), hint: x("are the repeated tasks done one way, on one page, on every shift?", "a bëhen detyrat e përsëritura në një mënyrë, në një faqe, në çdo turn?", "werden wiederkehrende Aufgaben auf eine Weise, auf einer Seite, in jeder Schicht erledigt?") },
          { h: x("One change", "Një ndryshim", "Eine Änderung"), hint: x("what will change this month, who owns it and which measure will show it?", "çfarë do të ndryshojë këtë muaj, kush e ka në dorë dhe cila masë do ta tregojë?", "was ändert sich diesen Monat, wer verantwortet es und welche Messgröße zeigt es?") },
        ] },
      ],
      note: x(
        "Decision gate: pay, contracts, discrimination, harassment, health or legal questions go to the authorised process and to HR, not to this card. The card is an editorial proposal; the Skills Matrix on this site can hold the cover count that the review changes.",
        "Pika e vendimit: pagat, kontratat, diskriminimi, ngacmimi, shëndeti ose çështjet ligjore shkojnë te procesi i autorizuar dhe te burimet njerëzore, jo te kjo kartë. Karta është propozim i redaksisë; Matrica e aftësive në këtë faqe mund ta mbajë numërimin e mbulimit që ndryshon rishikimi.",
        "Entscheidungspunkt: Lohn, Verträge, Diskriminierung, Belästigung, Gesundheit oder Rechtsfragen gehören in den freigegebenen Prozess und zum Personalbereich, nicht auf diese Karte. Die Karte ist ein redaktioneller Vorschlag; die Qualifikationsmatrix auf dieser Seite kann die Abdeckung halten, die die Prüfung ändert."),
      source: ["turnover-allen-2010", "turnover-ton-huckman-2008"],
    },
    {
      id: "closing",
      kicker: x("Closing essay", "Eseja e mbylljes", "Schlussessay"),
      title: [x("The work should learn", "Puna duhet të mësojë", "Die Arbeit soll lernen,"), x("before people leave", "para se të ikin njerëzit", "bevor Menschen gehen")],
      lead: x(
        "Turnover is not only a loss of people. It is a test of whether the work can keep what they knew.",
        "Largimi nuk është vetëm humbje njerëzish. Është provë nëse puna mund ta mbajë atë që ata dinin.",
        "Fluktuation ist nicht nur ein Verlust von Menschen. Sie prüft, ob die Arbeit behalten kann, was sie wussten."),
      blocks: [
        { type: "p", text: x(
          "The first fourteen volumes of this treatise followed the work and the conditions under which it is done: how it is seen, measured, handed over, coordinated and protected from silence, interruption and fatigue. The fifteenth asks what happens to all of that when the people who carry it walk out of the door. The research is clear on several points. People leave along different paths, and many of those paths start long before the resignation. The first weeks matter more than their length suggests. The ties that keep people are built in daily work, in shifts, teams and conversations. And the damage of turnover is not fixed: where the work is held together by shared standards, an operation can absorb new people far better than where every method lives in one head. None of this makes turnover a manager's fault. Pay, labour markets and life outside work will always move people. It gives a manager something to do. Plan the first month as carefully as the peak. Ask people why they stay before asking why others left. Write down what can be written, pair people for what cannot, and know which tasks hang on one person. A team that does this will still lose people. It will lose fewer of them early, and it will not lose its way of working with them.",
          "Katërmbëdhjetë vëllimet e para të këtij traktati ndoqën punën dhe kushtet në të cilat bëhet: si shihet, si matet, si dorëzohet, si koordinohet dhe si mbrohet nga heshtja, ndërprerjet dhe lodhja. I pesëmbëdhjeti pyet çfarë ndodh me gjithë këtë kur njerëzit që e mbajnë dalin nga dera. Kërkimi është i qartë në disa pika. Njerëzit ikin përmes rrugëve të ndryshme, dhe shumë prej tyre nisin shumë kohë para dorëheqjes. Javët e para kanë më shumë rëndësi se sa sugjeron gjatësia e tyre. Lidhjet që i mbajnë njerëzit ndërtohen në punën e përditshme, në turne, ekipe dhe biseda. Dhe dëmi i largimeve nuk është i fiksuar: aty ku puna mbahet bashkë nga standarde të përbashkëta, një operacion i thith njerëzit e rinj shumë më mirë se aty ku çdo metodë jeton në një kokë. Asgjë nga këto nuk e bën largimin faj të drejtuesit. Paga, tregu i punës dhe jeta jashtë punës do t'i lëvizin gjithmonë njerëzit. Por i jep drejtuesit diçka për të bërë. Planifiko muajin e parë me aq kujdes sa pikun. Pyet njerëzit pse qëndrojnë para se të pyesësh pse ikën të tjerët. Shkruaj atë që mund të shkruhet, çifto njerëzit për atë që nuk shkruhet, dhe dije cilat detyra varen nga një person. Një ekip që e bën këtë do të vazhdojë të humbasë njerëz. Do të humbasë më pak prej tyre herët, dhe nuk do ta humbasë bashkë me ta mënyrën e vet të punës.",
          "Die ersten vierzehn Bände dieses Traktats folgten der Arbeit und den Bedingungen, unter denen sie geschieht: wie sie gesehen, gemessen, übergeben und koordiniert und wie sie vor Schweigen, Unterbrechung und Ermüdung geschützt wird. Der fünfzehnte fragt, was mit all dem geschieht, wenn die Menschen, die es tragen, zur Tür hinausgehen. Die Forschung ist in einigen Punkten klar. Menschen gehen auf verschiedenen Wegen, und viele davon beginnen lange vor der Kündigung. Die ersten Wochen zählen mehr, als ihre Länge vermuten lässt. Die Bindungen, die Menschen halten, entstehen in der täglichen Arbeit, in Schichten, Teams und Gesprächen. Und der Schaden der Fluktuation ist nicht festgelegt: Wo gemeinsame Standards die Arbeit zusammenhalten, nimmt ein Betrieb Neue weit besser auf als dort, wo jede Methode in einem Kopf lebt. Nichts davon macht Fluktuation zur Schuld der Führung. Lohn, Arbeitsmarkt und Leben außerhalb der Arbeit werden Menschen immer bewegen. Es gibt der Führung aber etwas zu tun: den ersten Monat so sorgfältig planen wie die Spitze, Menschen fragen, warum sie bleiben, bevor man fragt, warum andere gingen, aufschreiben, was sich aufschreiben lässt, Menschen für den Rest paaren und wissen, welche Aufgaben an einer Person hängen. Ein Team, das so arbeitet, wird weiter Menschen verlieren. Es verliert weniger von ihnen früh, und es verliert mit ihnen nicht seine Arbeitsweise.") },
        { type: "callout", reading: true, text: x(
          "You cannot stop every good person from leaving. You can make sure the work does not leave with them.",
          "Nuk mund ta ndalosh çdo njeri të mirë të ikë. Mund të sigurohesh që puna të mos ikë bashkë me të.",
          "Man kann nicht jeden guten Menschen am Gehen hindern. Man kann dafür sorgen, dass die Arbeit nicht mitgeht.") },
      ],
      note: x(
        "Editorial essay. No departure, turnover rate or improvement is attributed to any named employer or person.",
        "Ese e redaksisë. Asnjë largim, normë largimesh ose përmirësim nuk i atribuohet ndonjë punëdhënësi ose personi me emër.",
        "Redaktioneller Essay. Kein Abgang, keine Fluktuationsrate und keine Verbesserung wird einem benannten Arbeitgeber oder einer Person zugeschrieben."),
    },
    {
      id: "method",
      kicker: x("Method", "Metoda", "Methode"),
      title: [x("Where the evidence", "Nga vjen", "Woher die Belege"), x("comes from", "prova", "kommen")],
      lead: x(
        "An evidence-informed editorial synthesis, not original field research: thirteen sources, from theory and field studies to meta-analyses, surveys and official statistics, each with its limits. Scenes, protocols and the card are editorial.",
        "Një sintezë editoriale e mbështetur në prova, jo kërkim origjinal në terren: trembëdhjetë burime, nga teoria dhe studimet në terren te meta-analizat, anketat dhe statistikat zyrtare, secili me kufijtë e vet. Skenat, protokollet dhe karta janë të redaksisë.",
        "Eine evidenzgestützte redaktionelle Synthese, keine eigene Feldforschung: dreizehn Quellen, von Theorie und Feldstudien bis zu Metaanalysen, Erhebungen und amtlicher Statistik, jede mit ihren Grenzen. Szenen, Protokolle und die Karte sind redaktionell."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Theory and reviews", "Teori dhe rishikime", "Theorie und Übersichten"), p: x("Lee and Mitchell (1994), the unfolding model; Allen, Bryant and Vardaman (2010); Hom et al. (2017), a century of research.", "Lee dhe Mitchell (1994), modeli i shpalosjes; Allen, Bryant dhe Vardaman (2010); Hom et al. (2017), një shekull kërkimi.", "Lee und Mitchell (1994), das Entfaltungsmodell; Allen, Bryant und Vardaman (2010); Hom et al. (2017), ein Jahrhundert Forschung.") },
          { h: x("Field studies", "Studime në terren", "Feldstudien"), p: x("Mitchell et al. (2001), embeddedness; Allen (2006), newcomer socialisation; Ton and Huckman (2008), 48 months of store data; Shaw et al. (2005).", "Mitchell et al. (2001), lidhja me punën; Allen (2006), socializimi i të ardhurve; Ton dhe Huckman (2008), 48 muaj të dhënash dyqanesh; Shaw et al. (2005).", "Mitchell et al. (2001), Einbettung; Allen (2006), Sozialisation Neuer; Ton und Huckman (2008), 48 Monate Filialdaten; Shaw et al. (2005).") },
          { h: x("Meta-analyses", "Meta-analiza", "Metaanalysen"), p: x("Bauer et al. (2007), seventy samples; Hancock et al. (2013); Heavey et al. (2013), 82 studies, on turnover and performance.", "Bauer et al. (2007), shtatëdhjetë mostra; Hancock et al. (2013); Heavey et al. (2013), 82 studime, për largimet dhe performancën.", "Bauer et al. (2007), siebzig Stichproben; Hancock et al. (2013); Heavey et al. (2013), 82 Studien, zu Fluktuation und Leistung.") },
          { h: x("Surveys and statistics", "Anketa dhe statistika", "Erhebungen und Statistik"), p: x("Gallup, 717 voluntary leavers; BLS NLSY79 (2025); Microsoft's buddy pilot (Klinghoffer et al. 2019). U.S. settings, not European.", "Gallup, 717 të larguar vullnetarisht; BLS NLSY79 (2025); piloti i shoqëruesve në Microsoft (Klinghoffer et al. 2019). Mjedise amerikane, jo evropiane.", "Gallup, 717 freiwillig Ausgeschiedene; BLS NLSY79 (2025); Microsofts Buddy-Pilot (Klinghoffer et al. 2019). US-Kontexte, nicht europäische.") },
        ] },
        { type: "p", text: x(
          "The stay conversations, the 30-day onboarding plan, the embeddedness questions, the turnover measures, the skills-matrix routine, the 30/60/90-day review and the Retention Risk Card are editorial proposals for local testing, not validated instruments or employer procedures. Five sources were checked for earlier issues of the Management Review; the eight new ones were read at their abstracts, and the source list says so.",
          "Bisedat e qëndrimit, plani 30-ditor i hyrjes në punë, pyetjet për lidhjen me punën, masat e largimeve, rutina e matricës së aftësive, rishikimi 30/60/90-ditor dhe Karta e rrezikut të largimit janë propozime të redaksisë për provë vendore, jo instrumente të vërtetuara ose procedura të punëdhënësve. Pesë burime u kontrolluan për numra të mëparshëm të Management Review; tetë të rejat u lexuan në abstraktet e tyre, dhe lista e burimeve e thotë.",
          "Die Bleibegespräche, der 30-Tage-Einarbeitungsplan, die Einbettungsfragen, die Fluktuationsmaße, die Routine der Qualifikationsmatrix, die 30/60/90-Tage-Prüfung und die Karte des Abwanderungsrisikos sind redaktionelle Vorschläge zur lokalen Erprobung, keine validierten Instrumente oder Verfahren eines Arbeitgebers. Fünf Quellen wurden für frühere Ausgaben des Management Review geprüft; die acht neuen wurden in ihren Abstracts gelesen, und die Quellenliste sagt es.") },
      ],
      note: x(
        "Every source is cited on the next page; the eight new records were checked against the publishers' metadata and their abstracts.",
        "Çdo burim citohet në faqen tjetër; tetë regjistrimet e reja u kontrolluan kundrejt të dhënave të botuesve dhe abstrakteve të tyre.",
        "Jede Quelle wird auf der nächsten Seite genannt; die acht neuen Einträge wurden mit den Verlagsdaten und ihren Abstracts abgeglichen."),
      source: ["turnover-lee-mitchell-1994", "mitchell-2001", "turnover-shaw-2005", "turnover-allen-2006", "bauer-2007", "turnover-ton-huckman-2008", "turnover-allen-2010", "turnover-hancock-2013", "turnover-heavey-2013", "turnover-hom-2017", "klinghoffer-2019", "gallup-turnover-2024", "bls-nlsy79-2025"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
