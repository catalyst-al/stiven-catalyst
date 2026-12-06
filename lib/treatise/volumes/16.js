// Operational treatise, Volume 16: The whiplash, why small changes in demand become crises further up the chain.
// Block: Operations. Facts and their sources: docs/revista/traktati-operacional.md. The research is the literature on
// the bullwhip effect: Sterman 1989, Lee, Padmanabhan & Whang 1997 and 2004, Croson & Donohue 2006 (all three of the
// first read in full for the Management Review No. 88, whose fact table this volume follows), with Metters 1997,
// Chen et al. 2000, Cachon & Fisher 2000, Fransoo & Wouters 2000, Cachon, Randall & Schmidt 2007, Bray & Mendelson
// 2012, Sterman & Dogan 2015 and Wang & Disney 2016, checked at their DOI and read in their abstracts. There is no PDF
// of the author for this volume: it was written for the site in the three languages, on the plan of the volumes
// before it. Six chapters in the three layers; three charts, all sourced. Every scene is constructed and says so; no
// order data of any employer or partner are used.
import { x } from "../common.js";

export default {
  number: 16,
  numeral: "XVI",
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The whiplash:", "Kamxhiku:", "Der Peitscheneffekt:"), x("why small changes in demand become crises further up the chain", "pse ndryshimet e vogla të kërkesës bëhen kriza më lart në zinxhir", "warum kleine Nachfrageänderungen weiter oben in der Kette zu Krisen werden")],
  sub: x(
    "Six chapters on amplified orders, the people who amplify them, four rational causes, panic in shortage, how large the effect really is and how to damp it.",
    "Gjashtë kapituj për porositë e përforcuara, njerëzit që i përforcojnë, katër shkaqe racionale, panikun në mungesë, sa i madh është efekti në të vërtetë dhe si zbutet.",
    "Sechs Kapitel über verstärkte Bestellungen, die Menschen, die sie verstärken, vier rationale Ursachen, Panik im Mangel, die wahre Größe des Effekts und wie man ihn dämpft."),
  seo: x(
    "The whiplash, an operational treatise: the bullwhip effect, from Sterman's beer game and Lee to the Order Signal Card.",
    "Kamxhiku, traktat operacional: efekti i kamxhikut, nga loja e birrës e Sterman-it dhe Lee te Karta e sinjalit të porosisë.",
    "Der Peitscheneffekt, operativer Traktat: der Bullwhip-Effekt, von Stermans Bierspiel und Lee zur Karte des Bestellsignals."),
  feature: x(
    "Volume 16 asks why a small change at the counter can turn into a crisis at the warehouse and the factory, and what an operations manager can do about it. Its six chapters move from a promotion that empties a regional stock, a planner who orders a little more to be safe, a shortage that triggers phantom orders and a data analyst who cannot find the effect, to Sterman, Lee, Croson and Donohue, Chen, Cachon, Bray and Mendelson, and end with the Order Signal Card and a 30-day damping review.",
    "Vëllimi 16 pyet pse një ndryshim i vogël në banak mund të kthehet në krizë në magazinë dhe në fabrikë, dhe çfarë mund të bëjë një drejtues operacionesh. Gjashtë kapitujt e tij shkojnë nga një promocion që e zbraz stokun rajonal, një planifikues që porosit pak më shumë për siguri, një mungesë që nxit porosi fantazmë dhe një analist që nuk e gjen efektin, te Sterman, Lee, Croson e Donohue, Chen, Cachon, Bray e Mendelson, dhe mbyllen me Kartën e sinjalit të porosisë dhe një rishikim 30-ditor për zbutjen.",
    "Band 16 fragt, warum eine kleine Änderung an der Theke im Lager und in der Fabrik zur Krise werden kann und was eine Betriebsleitung tun kann. Seine sechs Kapitel führen von einer Aktion, die einen Regionalbestand leert, einem Planer, der sicherheitshalber etwas mehr bestellt, einem Mangel, der Phantombestellungen auslöst, und einem Analysten, der den Effekt nicht findet, zu Sterman, Lee, Croson und Donohue, Chen, Cachon, Bray und Mendelson und enden mit der Karte des Bestellsignals und einer 30-Tage-Dämpfungsprüfung."),
  figure: { n: "700%", by: x("Sterman 1989, Beer Distribution Game", "Sterman 1989, loja e shpërndarjes së birrës", "Sterman 1989, Beer Distribution Game"), t: x(
    "was the average amplification at the factory: customer orders rose from 4 to 8 cases a week, factory orders peaked at 32.",
    "ishte përforcimi mesatar te fabrika: porositë e klientit u rritën nga 4 në 8 kuti në javë, porositë e fabrikës arritën kulmin në 32.",
    "betrug die durchschnittliche Verstärkung in der Fabrik: Kundenbestellungen stiegen von 4 auf 8 Kisten pro Woche, Fabrikbestellungen erreichten 32.") },
  teasers: [
    { page: "i-scene", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The promotion that emptied the region", "Promocioni që e zbrazi rajonin", "Die Aktion, die die Region leerte") },
    { page: "ii-chart", kicker: x("The evidence", "Prova", "Der Beleg"),
      title: x("How 8 cases became 32", "Si u bënë 8 kuti 32", "Wie aus 8 Kisten 32 wurden") },
    { page: "tool", kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: x("The Order Signal Card", "Karta e sinjalit të porosisë", "Die Karte des Bestellsignals") },
  ],
  contract: [
    { h: x("Attention", "Vëmendja", "Aufmerksamkeit"), p: x("Look at what customers bought, not only at what was ordered.", "Shiko çfarë blenë klientët, jo vetëm çfarë u porosit.", "Darauf schauen, was Kunden kauften, nicht nur, was bestellt wurde.") },
    { h: x("Readiness", "Gatishmëria", "Bereitschaft"), p: x("Count what is already on the way before ordering more.", "Numëro atë që është tashmë rrugës para se të porositësh më shumë.", "Zählen, was schon unterwegs ist, bevor mehr bestellt wird.") },
    { h: x("Resilience", "Qëndrueshmëria", "Widerstandskraft"), p: x("Shorten delays and batches before adding stock.", "Shkurto vonesat dhe grupet para se të shtosh stok.", "Verzögerungen und Losgrößen kürzen, bevor Bestand aufgebaut wird.") },
  ],
  sources: ["bullwhip-sterman-1989", "bullwhip-lee-1997", "bullwhip-metters-1997", "bullwhip-chen-2000", "bullwhip-cachon-fisher-2000", "bullwhip-fransoo-wouters-2000", "bullwhip-lee-2004", "bullwhip-croson-2006", "bullwhip-cachon-2007", "bullwhip-bray-mendelson-2012", "bullwhip-sterman-dogan-2015", "bullwhip-wang-disney-2016"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      title: [x("The wave", "Vala", "Die Welle,"), x("nobody ordered", "që askush nuk e porositi", "die niemand bestellt hat")],
      why: x(
        "In many supply chains the biggest disturbance is not the customer. It is the way each link reads and passes on the customer's signal.",
        "Në shumë zinxhirë furnizimi, trazira më e madhe nuk është klienti. Është mënyra si secila hallkë e lexon dhe e përcjell sinjalin e klientit.",
        "In vielen Lieferketten ist die größte Störung nicht der Kunde, sondern die Art, wie jedes Glied sein Signal liest und weitergibt."),
      body: x(
        "Shops, wholesalers, warehouses and factories each see only the orders of the link below them. A modest rise in what customers buy can arrive upstream as a large jump in orders, followed weeks later by a collapse, overtime, empty shelves, then full ones. People call it bad luck, difficult partners or a volatile market. Researchers call it the bullwhip effect: orders vary more than the sales behind them, and the distortion grows from link to link. The author has worked in wholesale distribution with a network of resellers, in warehousing and in last-mile delivery, where these waves land as peaks nobody planned for. Those settings are confirmed; this volume uses no employer's order data and blames no partner. Its scenes are constructed and labelled. The question it asks is practical: what can an operations manager see and change so that the work answers real demand rather than the echo of it?",
        "Dyqanet, shitësit me shumicë, magazinat dhe fabrikat shohin secila vetëm porositë e hallkës poshtë tyre. Një rritje e vogël e asaj që blejnë klientët mund të mbërrijë më lart si kërcim i madh porosish, i ndjekur disa javë më vonë nga një rënie, orë shtesë, rafte bosh e pastaj rafte plot. Njerëzit e quajnë fat të keq, partnerë të vështirë ose treg të paqëndrueshëm. Kërkuesit e quajnë efekt i kamxhikut: porositë ndryshojnë më shumë se shitjet pas tyre, dhe shtrembërimi rritet nga hallka në hallkë. Autori ka punuar në shpërndarje me shumicë me një rrjet rishitësish, në magazinim dhe në dorëzimin e miljes së fundit, ku këto valë zbresin si pike që askush nuk i planifikoi. Këto mjedise janë të konfirmuara; ky vëllim nuk përdor të dhëna porosish të asnjë punëdhënësi dhe nuk fajëson asnjë partner. Skenat e tij janë të ndërtuara dhe të shënuara. Pyetja që bën është praktike: çfarë mund të shohë dhe të ndryshojë një drejtues operacionesh që puna t'i përgjigjet kërkesës reale dhe jo jehonës së saj?",
        "Läden, Großhändler, Lager und Fabriken sehen jeweils nur die Bestellungen des Glieds unter ihnen. Ein bescheidener Anstieg dessen, was Kunden kaufen, kann weiter oben als großer Bestellsprung ankommen, Wochen später gefolgt von einem Einbruch, Überstunden, leeren Regalen, dann vollen. Man nennt es Pech, schwierige Partner oder einen volatilen Markt. Die Forschung nennt es Bullwhip- oder Peitscheneffekt: Bestellungen schwanken stärker als die Verkäufe dahinter, und die Verzerrung wächst von Glied zu Glied. Der Autor hat im Großhandel mit einem Netz von Wiederverkäufern, im Lager und in der letzten Meile gearbeitet, wo diese Wellen als ungeplante Spitzen ankommen. Diese Umfelder sind bestätigt; dieser Band verwendet keine Bestelldaten eines Arbeitgebers und beschuldigt keinen Partner. Seine Szenen sind konstruiert und gekennzeichnet. Die Frage ist praktisch: Was kann eine Betriebsleitung sehen und ändern, damit die Arbeit auf echte Nachfrage antwortet statt auf ihr Echo?"),
    },
    { id: "contents", type: "contents" },
    {
      id: "note",
      kicker: x("Editorial method", "Metoda editoriale", "Redaktionelle Methode"),
      title: [x("Narrative, science,", "Rrëfim, shkencë,", "Erzählung, Wissenschaft,"), x("operational protocol", "protokoll operativ", "operatives Protokoll")],
      lead: x(
        "A story of one bad month can show a mechanism. It cannot show how large the effect is across an industry.",
        "Historia e një muaji të keq mund të tregojë një mekanizëm. Nuk mund të tregojë sa i madh është efekti në një industri.",
        "Die Geschichte eines schlechten Monats kann einen Mechanismus zeigen, aber nicht, wie groß der Effekt in einer Branche ist."),
      blocks: [
        { type: "p", text: x(
          "Three kinds of evidence are kept apart in this volume. First, the author's confirmed work in wholesale distribution, warehousing and last-mile delivery gives realistic settings; it provides no order histories and no measured effect of any policy. Second, the research runs from a classroom game with a few dozen players to mathematical models, laboratory experiments and studies of thousands of companies. These sources do not all agree on how common the effect is, and the volume shows that disagreement instead of hiding it. Third, every scene is constructed and labelled, and the protocols and the Order Signal Card are editorial proposals that need local data and the agreement of the partners involved.",
          "Në këtë vëllim mbahen të ndara tri lloje provash. E para, puna e konfirmuar e autorit në shpërndarjen me shumicë, në magazinim dhe në miljen e fundit jep mjedise të besueshme; nuk jep histori porosish dhe asnjë efekt të matur të ndonjë politike. E dyta, kërkimi shkon nga një lojë në klasë me disa dhjetëra lojtarë te modele matematikore, eksperimente laboratori dhe studime të mijëra kompanive. Këto burime nuk pajtohen plotësisht se sa i zakonshëm është efekti, dhe vëllimi e tregon këtë mospajtim në vend që ta fshehë. E treta, çdo skenë është e ndërtuar dhe e shënuar, dhe protokollet dhe Karta e sinjalit të porosisë janë propozime të redaksisë që kërkojnë të dhëna vendore dhe pëlqimin e partnerëve të përfshirë.",
          "In diesem Band werden drei Arten von Belegen getrennt. Erstens liefert die bestätigte Arbeit des Autors in Großhandel, Lager und letzter Meile realistische Umfelder; sie liefert keine Bestellhistorien und keinen gemessenen Effekt einer Regel. Zweitens reicht die Forschung von einem Unterrichtsspiel mit einigen Dutzend Spielern über mathematische Modelle und Laborexperimente bis zu Studien Tausender Unternehmen. Diese Quellen sind sich nicht einig, wie verbreitet der Effekt ist, und der Band zeigt diese Uneinigkeit, statt sie zu verbergen. Drittens ist jede Szene konstruiert und gekennzeichnet, und die Protokolle und die Karte des Bestellsignals sind redaktionelle Vorschläge, die lokale Daten und die Zustimmung der beteiligten Partner brauchen.") },
        { type: "cards", cols: 3, items: [
          { h: x("Fact · career context", "Fakt · sfondi i punës", "Fakt · beruflicher Hintergrund"), p: x("Wholesale with resellers; warehousing; last mile.", "Shumicë me rishitës; magazinim; milja e fundit.", "Großhandel mit Wiederverkäufern; Lager; letzte Meile.") },
          { h: x("Research · published study", "Kërkim · studim i botuar", "Forschung · veröffentlichte Studie"), p: x("Game, model, experiment or company data.", "Lojë, model, eksperiment ose të dhëna kompanish.", "Spiel, Modell, Experiment oder Firmendaten.") },
          { h: x("Proposal · field design", "Propozim · dizajn në terren", "Vorschlag · Feldgestaltung"), p: x("Test locally, with the partner, on real data.", "Provoje në vend, me partnerin, me të dhëna reale.", "Lokal testen, mit dem Partner, an echten Daten.") },
        ] },
        { type: "callout", reading: true, text: x(
          "An order is not demand. It is someone's decision about demand.",
          "Një porosi nuk është kërkesë. Është vendimi i dikujt për kërkesën.",
          "Eine Bestellung ist keine Nachfrage. Sie ist jemandes Entscheidung über Nachfrage.") },
      ],
      note: x(
        "Research orientation: Lee, Padmanabhan and Whang (1997); Wang and Disney (2016). No employer or partner data are used.",
        "Orientimi i kërkimit: Lee, Padmanabhan dhe Whang (1997); Wang dhe Disney (2016). Nuk përdoren të dhëna të ndonjë punëdhënësi ose partneri.",
        "Forschungsorientierung: Lee, Padmanabhan und Whang (1997); Wang und Disney (2016). Es werden keine Arbeitgeber- oder Partnerdaten verwendet."),
      source: ["bullwhip-lee-1997", "bullwhip-wang-disney-2016"],
    },
    {
      id: "ch-i", type: "chapter", numeral: "I",
      title: x("The wave nobody ordered", "Vala që askush nuk e porositi", "Die Welle, die niemand bestellt hat"),
      pages: [
        {
          id: "i-scene", layer: "scene", more: "61-resellers",
          title: [x("The promotion that", "Promocioni që", "Die Aktion, die"), x("emptied the region", "e zbrazi rajonin", "die Region leerte")],
          lead: x(
            "The shops sold a little more for two weeks. The warehouse lived through a storm for two months.",
            "Dyqanet shitën pak më shumë për dy javë. Magazina kaloi një stuhi për dy muaj.",
            "Die Läden verkauften zwei Wochen lang etwas mehr. Das Lager erlebte zwei Monate Sturm."),
          blocks: [
            { type: "flag", text: x("Composite distribution scene, hypothetical, not a documented case", "Skenë e përbërë shpërndarjeje, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Vertriebsszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A drinks brand runs a two-week promotion in local shops. Sales rise by about a fifth. Each reseller sees the empty shelf, expects the promotion to keep working and orders double. The regional warehouse sees orders from all resellers at once, reads a trend and asks the importer for three times its usual quantity, with extra for safety because lead time is three weeks. When the goods arrive, the promotion is over. Resellers are full and order nothing for a month. The warehouse, which hired temporary staff for the peak, now has pallets in the aisles and people with nothing to pick. Everyone acted sensibly with what they could see. Nobody saw the shelf.",
              "Një markë pijesh bën një promocion dyjavor në dyqanet lokale. Shitjet rriten rreth një të pestën. Çdo rishitës sheh raftin bosh, pret që promocioni të vazhdojë të funksionojë dhe porosit dyfish. Magazina rajonale i sheh porositë e të gjithë rishitësve njëherësh, lexon një trend dhe i kërkon importuesit trefishin e sasisë së zakonshme, me shtesë për siguri sepse afati i furnizimit është tri javë. Kur malli mbërrin, promocioni ka mbaruar. Rishitësit janë plot dhe nuk porosisin asgjë për një muaj. Magazina, që kishte marrë punëtorë të përkohshëm për pikun, tani ka paleta në korridore dhe njerëz pa asgjë për të mbledhur. Të gjithë vepruan me arsye me atë që shihnin. Askush nuk e pa raftin.",
              "Eine Getränkemarke führt eine zweiwöchige Aktion in lokalen Läden durch. Der Absatz steigt um etwa ein Fünftel. Jeder Wiederverkäufer sieht das leere Regal, erwartet, dass die Aktion weiter wirkt, und bestellt das Doppelte. Das Regionallager sieht die Bestellungen aller Wiederverkäufer zugleich, liest einen Trend und fordert beim Importeur das Dreifache der üblichen Menge an, mit Zuschlag zur Sicherheit, weil die Lieferzeit drei Wochen beträgt. Als die Ware ankommt, ist die Aktion vorbei. Die Wiederverkäufer sind voll und bestellen einen Monat nichts. Das Lager, das für die Spitze Aushilfen eingestellt hat, hat nun Paletten in den Gängen und Menschen ohne Kommissionierarbeit. Alle handelten vernünftig mit dem, was sie sahen. Niemand sah das Regal.") },
            { type: "p", text: x(
              "The scene is constructed; the brand, the resellers and the numbers are invented. The author's work with a reseller network in wholesale distribution is confirmed and gives the setting. The story shows the pattern that this volume follows: each link turns a small change into a larger one, and the cost lands far from the cause, in overtime, idle shifts, damaged stock and strained relationships.",
              "Skena është e ndërtuar; marka, rishitësit dhe shifrat janë të shpikura. Puna e autorit me një rrjet rishitësish në shpërndarjen me shumicë është e konfirmuar dhe jep mjedisin. Historia tregon modelin që ndjek ky vëllim: çdo hallkë e kthen një ndryshim të vogël në një më të madh, dhe kostoja bie larg shkakut, në orë shtesë, turne bosh, stok të dëmtuar dhe marrëdhënie të tendosura.",
              "Die Szene ist konstruiert; Marke, Wiederverkäufer und Zahlen sind erfunden. Die Arbeit des Autors mit einem Netz von Wiederverkäufern im Großhandel ist bestätigt und liefert das Umfeld. Die Geschichte zeigt das Muster, dem dieser Band folgt: Jedes Glied macht aus einer kleinen Änderung eine größere, und die Kosten landen weit von der Ursache, in Überstunden, leeren Schichten, beschädigtem Bestand und belasteten Beziehungen.") },
            { type: "callout", reading: true, text: x(
              "Each link was rational. The chain was not.",
              "Çdo hallkë ishte racionale. Zinxhiri nuk ishte.",
              "Jedes Glied war rational. Die Kette nicht.") },
          ],
          note: x(
            "Constructed illustration. The pattern is described by Lee, Padmanabhan and Whang (1997). The essay named below is about working with sixty-one resellers.",
            "Ilustrim i ndërtuar. Modeli përshkruhet nga Lee, Padmanabhan dhe Whang (1997). Eseja e përmendur më poshtë flet për punën me gjashtëdhjetë e një rishitës.",
            "Konstruierte Illustration. Das Muster beschreiben Lee, Padmanabhan und Whang (1997). Der unten genannte Essay handelt von der Arbeit mit einundsechzig Wiederverkäufern."),
          source: ["bullwhip-lee-1997"],
        },
        {
          id: "i-concept", layer: "concept",
          title: [x("Orders vary more", "Porositë ndryshojnë më shumë", "Bestellungen schwanken"), x("than sales", "se shitjet", "stärker als Verkäufe")],
          lead: x(
            "The bullwhip effect has a precise meaning, and it can be measured.",
            "Efekti i kamxhikut ka një kuptim të saktë, dhe mund të matet.",
            "Der Peitscheneffekt hat eine genaue Bedeutung, und er lässt sich messen."),
          blocks: [
            { type: "p", text: x(
              "Lee, Padmanabhan and Whang (1997) defined the effect as the phenomenon in which orders to the supplier have a larger variance than sales to the buyer, and the distortion propagates upstream in an amplified form. Jay Forrester had described such waves in industrial case studies decades earlier. The best-known demonstration is the Beer Distribution Game, a role-play developed at MIT. Four players run a retailer, a wholesaler, a distributor and a factory. Their only decision each week is how much to order, and deliveries take at least four weeks. Sterman (1989) analysed eleven games with 44 players, students and managers. Customer demand rose once, without warning, from four to eight cases a week and then stayed there.",
              "Lee, Padmanabhan dhe Whang (1997) e përkufizuan efektin si dukurinë ku porositë te furnitori kanë variancë më të madhe se shitjet te blerësi, dhe shtrembërimi përhapet lart në formë të përforcuar. Jay Forrester kishte përshkruar valë të tilla në studime rastesh industriale dekada më herët. Demonstrimi më i njohur është loja e shpërndarjes së birrës, një lojë me role e krijuar në MIT. Katër lojtarë drejtojnë një shitës me pakicë, një me shumicë, një shpërndarës dhe një fabrikë. Vendimi i tyre i vetëm çdo javë është sa të porosisin, dhe dorëzimet zgjasin të paktën katër javë. Sterman (1989) analizoi njëmbëdhjetë lojëra me 44 lojtarë, studentë dhe drejtues. Kërkesa e klientit u rrit një herë, pa paralajmërim, nga katër në tetë kuti në javë dhe mbeti aty.",
              "Lee, Padmanabhan und Whang (1997) definierten den Effekt als das Phänomen, dass Bestellungen beim Lieferanten eine größere Varianz haben als die Verkäufe an den Käufer und die Verzerrung sich verstärkt nach oben fortpflanzt. Jay Forrester hatte solche Wellen Jahrzehnte zuvor in industriellen Fallstudien beschrieben. Die bekannteste Vorführung ist das Beer Distribution Game, ein am MIT entwickeltes Rollenspiel. Vier Spieler führen Einzelhandel, Großhandel, Verteiler und Fabrik. Ihre einzige Entscheidung pro Woche ist die Bestellmenge, und Lieferungen dauern mindestens vier Wochen. Sterman (1989) wertete elf Spiele mit 44 Spielern aus, Studierenden und Führungskräften. Die Kundennachfrage stieg einmal, ohne Ankündigung, von vier auf acht Kisten pro Woche und blieb dort.") },
            { type: "p", text: x(
              "Every game oscillated. On average it took 21 weeks to recover the initial inventory, and team costs were about ten times a simulated benchmark. A single step in demand, from four to eight, produced waves the players had not caused on purpose and could not see coming. Asked afterwards, most players drew customer demand as a wave that rose and fell. It had never moved again after week five.",
              "Çdo lojë u lëkund. Mesatarisht u deshën 21 javë për t'u rikthyer te stoku fillestar, dhe kostot e ekipeve ishin rreth dhjetë herë më të larta se një pikë krahasimi e simuluar. Një hap i vetëm i kërkesës, nga katër në tetë, prodhoi valë që lojtarët nuk i kishin shkaktuar me qëllim dhe nuk i panë të vinin. Kur u pyetën më pas, shumica e lojtarëve e vizatuan kërkesën e klientit si valë që u ngrit e pastaj ra. Ajo nuk kishte lëvizur më pas javës së pestë.",
              "Jedes Spiel schwankte. Im Mittel dauerte es 21 Wochen, bis der Anfangsbestand wieder erreicht war, und die Teamkosten lagen etwa beim Zehnfachen eines simulierten Vergleichswerts. Ein einziger Nachfragesprung von vier auf acht erzeugte Wellen, die die Spieler weder absichtlich verursacht noch kommen sahen. Danach gefragt, zeichneten die meisten die Kundennachfrage als Welle, die stieg und fiel. Sie hatte sich nach Woche fünf nie wieder bewegt.") },
            { type: "stats", cols: 3, items: [
              { n: "44", t: x("players in 11 retained games", "lojtarë në 11 lojëra të mbajtura", "Spieler in 11 ausgewerteten Spielen"), by: x("Sterman 1989", "Sterman 1989", "Sterman 1989") },
              { n: x("21 weeks", "21 javë", "21 Wochen"), t: x("average time to recover initial inventory", "koha mesatare për të rikthyer stokun fillestar", "durchschnittlich bis zum Anfangsbestand"), by: x("Sterman 1989", "Sterman 1989", "Sterman 1989") },
              { n: "10×", t: x("team costs against the benchmark", "kostot e ekipeve kundrejt pikës së krahasimit", "Teamkosten gegenüber dem Vergleichswert"), by: x("Sterman 1989", "Sterman 1989", "Sterman 1989") },
            ] },
          ],
          note: x(
            "Lee, Padmanabhan and Whang (1997), Management Science 43(4), 546–558, and Sterman (1989), Management Science 35(3), 321–339, both read in full for the Management Review No. 88. Forrester is cited as Lee et al. cite him.",
            "Lee, Padmanabhan dhe Whang (1997), Management Science 43(4), 546–558, dhe Sterman (1989), Management Science 35(3), 321–339, të dy të lexuar të plotë për Management Review nr. 88. Forrester-i citohet siç e citojnë Lee et al.",
            "Lee, Padmanabhan und Whang (1997), Management Science 43(4), 546–558, und Sterman (1989), Management Science 35(3), 321–339, beide für die Management Review Nr. 88 vollständig gelesen. Forrester wird zitiert, wie Lee et al. ihn zitieren."),
          source: ["bullwhip-lee-1997", "bullwhip-sterman-1989"],
        },
        {
          id: "i-protocol", layer: "protocol",
          title: [x("Measure the whip", "Mate kamxhikun", "Die Peitsche messen"), x("at your link", "te hallka jote", "am eigenen Glied")],
          lead: x(
            "Compare how much your orders move with how much the demand behind them moves.",
            "Krahaso sa lëvizin porositë e tua me sa lëviz kërkesa pas tyre.",
            "Vergleichen, wie stark die eigenen Bestellungen schwanken und wie stark die Nachfrage dahinter."),
          blocks: [
            { type: "p", text: x(
              "The research measures the effect as the variance of orders placed divided by the variance of demand received, at the same link and over the same weeks. A ratio near one means the link passes demand on as it is. A ratio well above one means the link adds its own wave. The calculation needs no special software, only two columns per week for the same product group. The example below is invented to show the arithmetic.",
              "Kërkimi e mat efektin si variancën e porosive të dhëna pjesëtuar me variancën e kërkesës së marrë, te e njëjta hallkë dhe gjatë të njëjtave javë. Një raport afër njëshit do të thotë se hallka e përcjell kërkesën siç është. Një raport shumë mbi një do të thotë se hallka shton valën e vet. Llogaritja nuk kërkon softuer të veçantë, vetëm dy kolona në javë për të njëjtin grup produktesh. Shembulli më poshtë është i shpikur për të treguar llogaritjen.",
              "Die Forschung misst den Effekt als Varianz der erteilten Bestellungen geteilt durch die Varianz der erhaltenen Nachfrage, am selben Glied und über dieselben Wochen. Ein Verhältnis nahe eins heißt, das Glied gibt die Nachfrage weiter, wie sie ist. Ein Verhältnis deutlich über eins heißt, das Glied fügt eine eigene Welle hinzu. Die Rechnung braucht keine Spezialsoftware, nur zwei Spalten pro Woche für dieselbe Produktgruppe. Das Beispiel unten ist erfunden und zeigt die Rechnung.") },
            { type: "steps", items: [
              { h: x("Pick one product group", "Zgjidh një grup produktesh", "Eine Produktgruppe wählen"), p: x("Eight to twelve weeks of history.", "Tetë deri në dymbëdhjetë javë histori.", "Acht bis zwölf Wochen Verlauf.") },
              { h: x("Write two columns", "Shkruaj dy kolona", "Zwei Spalten schreiben"), p: x("Demand received; orders placed upstream.", "Kërkesa e marrë; porositë e dhëna lart.", "Erhaltene Nachfrage; nach oben erteilte Bestellungen.") },
              { h: x("Compare the spread", "Krahaso shpërndarjen", "Streuung vergleichen"), p: x("Example: demand 36–44, variance 8; orders 0, 40 or 80, variance 1,200.", "Shembull: kërkesa 36–44, varianca 8; porositë 0, 40 ose 80, varianca 1.200.", "Beispiel: Nachfrage 36–44, Varianz 8; Bestellungen 0, 40 oder 80, Varianz 1.200.") },
              { h: x("Read the ratio", "Lexo raportin", "Verhältnis lesen"), p: x("Here 150: the link creates the wave.", "Këtu 150: vala lind te hallka.", "Hier 150: Das Glied erzeugt die Welle.") },
              { h: x("Ask why", "Pyet pse", "Nach dem Warum fragen"), p: x("Batches, forecasts, shortages or prices? Chapter III.", "Grupe, parashikime, mungesa apo çmime? Kapitulli III.", "Lose, Prognosen, Mangel oder Preise? Kapitel III.") },
            ] },
            { type: "callout", reading: true, text: x(
              "If your orders swing more than your customers, the swing is yours to explain.",
              "Nëse porositë e tua lëkunden më shumë se klientët, lëkundjen duhet ta shpjegosh ti.",
              "Schwanken die eigenen Bestellungen stärker als die Kunden, ist die Schwankung selbst zu erklären.") },
          ],
          note: x(
            "Definition after Lee et al. (1997) and Croson and Donohue (2006). The worked example is invented: both series have a mean of 40; variances divided by 8 weeks.",
            "Përkufizimi sipas Lee et al. (1997) dhe Croson e Donohue (2006). Shembulli i llogaritur është i shpikur: të dyja seritë kanë mesatare 40; variancat pjesëtuar me 8 javë.",
            "Definition nach Lee et al. (1997) und Croson und Donohue (2006). Das Rechenbeispiel ist erfunden: Beide Reihen haben den Mittelwert 40; Varianzen geteilt durch 8 Wochen."),
          source: ["bullwhip-lee-1997", "bullwhip-croson-2006"],
        },
      ],
    },
    {
      id: "ch-ii", type: "chapter", numeral: "II",
      title: x("Why people amplify", "Pse njerëzit përforcojnë", "Warum Menschen verstärken"),
      pages: [
        {
          id: "ii-scene", layer: "scene", more: "when-everything-is-urgent",
          title: [x("A little more,", "Pak më shumë,", "Etwas mehr,"), x("just to be safe", "vetëm për siguri", "nur zur Sicherheit")],
          lead: x(
            "The stock was low, the delivery was late and the order seemed too small to feel safe.",
            "Stoku ishte i ulët, dorëzimi ishte vonë dhe porosia dukej shumë e vogël për t'u ndier i sigurt.",
            "Der Bestand war niedrig, die Lieferung spät, und die Bestellung wirkte zu klein, um sicher zu sein."),
          blocks: [
            { type: "flag", text: x("Composite warehouse scene, hypothetical, not a documented case", "Skenë e përbërë magazine, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Lagerszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "On Monday a stock planner sees packaging material for the parcel line at two days' cover. Last week's order has not arrived; the supplier says Thursday. The planner orders again, a little more than usual, because the shift lead has already asked twice. On Tuesday stock is lower and the planner orders once more. On Thursday all three deliveries arrive together. The racks are full, the overflow goes on the floor of the loading area and a forklift has to work around it for two weeks. Nobody made a careless decision. Each order answered the stock on the screen. None of them counted what was already on the way.",
              "Të hënën një planifikues stoku sheh se materiali paketues për linjën e pakove mjafton për dy ditë. Porosia e javës së kaluar nuk ka mbërritur; furnitori thotë të enjten. Planifikuesi porosit sërish, pak më shumë se zakonisht, sepse drejtuesi i turnit ka pyetur tashmë dy herë. Të martën stoku është më i ulët dhe planifikuesi porosit edhe një herë. Të enjten të tri dorëzimet mbërrijnë bashkë. Raftet janë plot, teprica shkon në dyshemenë e zonës së ngarkimit dhe një pirun duhet të punojë rreth saj për dy javë. Askush nuk mori vendim të pakujdesshëm. Çdo porosi iu përgjigj stokut në ekran. Asnjëra nuk numëroi atë që ishte tashmë rrugës.",
              "Am Montag sieht eine Disponentin, dass das Verpackungsmaterial für die Paketlinie noch zwei Tage reicht. Die Bestellung der Vorwoche ist nicht da; der Lieferant sagt Donnerstag. Sie bestellt erneut, etwas mehr als üblich, weil die Schichtleitung schon zweimal gefragt hat. Am Dienstag ist der Bestand niedriger, und sie bestellt noch einmal. Am Donnerstag kommen alle drei Lieferungen zusammen. Die Regale sind voll, der Überschuss steht auf dem Boden der Ladezone, und ein Stapler muss zwei Wochen darum herum arbeiten. Niemand hat leichtfertig entschieden. Jede Bestellung antwortete auf den Bestand am Bildschirm. Keine zählte, was schon unterwegs war.") },
            { type: "p", text: x(
              "The scene is constructed; the author's warehouse and parcel work gives the setting, not the event. It shows the human side of the effect. Under pressure, people order against the stock they can see and the complaint they can hear. The orders already placed are only a line in a system, and the delay before they arrive is easy to forget. That habit, the research shows, is enough to create waves.",
              "Skena është e ndërtuar; puna e autorit në magazinë dhe me pakot jep mjedisin, jo ngjarjen. Ajo tregon anën njerëzore të efektit. Nën presion, njerëzit porosisin sipas stokut që shohin dhe ankesës që dëgjojnë. Porositë e dhëna tashmë janë vetëm një rresht në sistem, dhe vonesa para se të mbërrijnë harrohet lehtë. Ky zakon, siç tregon kërkimi, mjafton për të krijuar valë.",
              "Die Szene ist konstruiert; die Lager- und Paketarbeit des Autors liefert das Umfeld, nicht das Ereignis. Sie zeigt die menschliche Seite des Effekts. Unter Druck bestellen Menschen nach dem Bestand, den sie sehen, und der Beschwerde, die sie hören. Bereits erteilte Bestellungen sind nur eine Zeile im System, und die Verzögerung bis zu ihrer Ankunft wird leicht vergessen. Diese Gewohnheit genügt, wie die Forschung zeigt, um Wellen zu erzeugen.") },
            { type: "callout", reading: true, text: x(
              "The stock you see is not the stock you have. Some of it is on a lorry.",
              "Stoku që sheh nuk është stoku që ke. Një pjesë është mbi një kamion.",
              "Der sichtbare Bestand ist nicht der ganze. Ein Teil ist auf dem Lkw.") },
          ],
          note: x(
            "Constructed illustration. The mechanism is the one Sterman (1989) measured. The essay named below is about working when everything seems urgent.",
            "Ilustrim i ndërtuar. Mekanizmi është ai që mati Sterman (1989). Eseja e përmendur më poshtë flet për punën kur gjithçka duket urgjente.",
            "Konstruierte Illustration. Der Mechanismus ist der, den Sterman (1989) gemessen hat. Der unten genannte Essay handelt vom Arbeiten, wenn alles dringend wirkt."),
          source: ["bullwhip-sterman-1989"],
        },
        {
          id: "ii-concept", layer: "concept",
          title: [x("The forgotten", "Linja e harruar", "Die vergessene"), x("supply line", "e furnizimit", "Lieferpipeline")],
          lead: x(
            "Players corrected their stock and forgot the orders still on the way.",
            "Lojtarët e korrigjuan stokun dhe harruan porositë që ishin ende rrugës.",
            "Die Spieler korrigierten ihren Bestand und vergaßen die Bestellungen, die noch unterwegs waren."),
          blocks: [
            { type: "p", text: x(
              "Sterman (1989) fitted a simple decision rule to the players' orders. A good rule adjusts orders for the gap in inventory and also for the gap in the supply line, the goods ordered but not yet received. The right weight on the supply line was one: count every unit in transit. The average weight the players actually used was 0.34. Only five of the 44 players, 11 per cent, accounted for more than two thirds of their supply line. In effect, most ordered again for a shortage that was already on its way, and then faced a surplus when it arrived.",
              "Sterman (1989) përshtati një rregull të thjeshtë vendimi me porositë e lojtarëve. Një rregull i mirë i korrigjon porositë për boshllëkun në stok dhe gjithashtu për boshllëkun në linjën e furnizimit, mallrat e porositura por ende të pamarra. Pesha e duhur e linjës së furnizimit ishte një: numëro çdo njësi rrugës. Pesha mesatare që përdorën në të vërtetë lojtarët ishte 0,34. Vetëm pesë nga 44 lojtarët, 11 për qind, llogaritën më shumë se dy të tretat e linjës së tyre të furnizimit. Në fakt, shumica porositën sërish për një mungesë që ishte tashmë rrugës, dhe pastaj u përballën me tepricë kur ajo mbërriti.",
              "Sterman (1989) passte den Bestellungen der Spieler eine einfache Entscheidungsregel an. Eine gute Regel korrigiert Bestellungen um die Lücke im Bestand und auch um die Lücke in der Lieferpipeline, also bestellte, noch nicht erhaltene Ware. Das richtige Gewicht der Pipeline war eins: jede Einheit unterwegs zählen. Das tatsächlich genutzte mittlere Gewicht lag bei 0,34. Nur fünf der 44 Spieler, 11 Prozent, berücksichtigten mehr als zwei Drittel ihrer Pipeline. Faktisch bestellten die meisten erneut für einen Mangel, der schon unterwegs war, und standen bei der Ankunft vor einem Überschuss.") },
            { type: "p", text: x(
              "Sterman called this a misperception of feedback: people treat the system as if their decisions had no delayed effects. It is not stupidity. The supply line is invisible in the moment, while an empty shelf and an impatient colleague are not.",
              "Sterman e quajti këtë keqperceptim të reagimit: njerëzit e trajtojnë sistemin sikur vendimet e tyre të mos kishin efekte të vonuara. Nuk është marrëzi. Linja e furnizimit është e padukshme në çast, ndërsa një raft bosh dhe një koleg i paduruar nuk janë.",
              "Sterman nannte das eine Fehlwahrnehmung von Rückkopplung: Menschen behandeln das System, als hätten ihre Entscheidungen keine verzögerten Folgen. Das ist keine Dummheit. Die Pipeline ist im Moment unsichtbar, ein leeres Regal und ein ungeduldiger Kollege sind es nicht.") },
            { type: "stats", cols: 2, items: [
              { n: x("0.34", "0,34", "0,34"), t: x("average weight on the supply line; the right weight is 1", "pesha mesatare e linjës së furnizimit; pesha e duhur është 1", "mittleres Gewicht der Pipeline; richtig wäre 1"), by: x("Sterman 1989", "Sterman 1989", "Sterman 1989") },
              { n: x("5 of 44", "5 nga 44", "5 von 44"), t: x("players counted more than two thirds of it", "lojtarë numëruan më shumë se dy të tretat e saj", "Spieler zählten mehr als zwei Drittel davon"), by: x("Sterman 1989", "Sterman 1989", "Sterman 1989") },
            ] },
          ],
          note: x(
            "Sterman (1989), Management Science 35(3), 321–339, page 334 and table 4, read in full for the Management Review No. 88.",
            "Sterman (1989), Management Science 35(3), 321–339, faqja 334 dhe tabela 4, lexuar i plotë për Management Review nr. 88.",
            "Sterman (1989), Management Science 35(3), 321–339, Seite 334 und Tabelle 4, für die Management Review Nr. 88 vollständig gelesen."),
          source: ["bullwhip-sterman-1989"],
        },
        {
          id: "ii-evidence", layer: "concept",
          title: [x("Even when nothing", "Edhe kur asgjë", "Auch wenn nichts"), x("else causes it", "tjetër nuk e shkakton", "anderes es verursacht")],
          lead: x(
            "Take away every operational cause and the effect is still there.",
            "Hiqi të gjitha shkaqet operacionale dhe efekti mbetet aty.",
            "Nimmt man alle betrieblichen Ursachen weg, bleibt der Effekt trotzdem."),
          blocks: [
            { type: "p", text: x(
              "Croson and Donohue (2006) ran the beer game in a form designed to remove the usual operational causes: no batching, no price changes and a demand pattern every player knew, a random number between 0 and 8 written on the board. In two studies with 44 students each, the bullwhip effect still appeared. All 44 participants in the first study placed less weight on their supply line than on their inventory. Five teams of logistics professionals, twenty people, showed the same pattern, somewhat less strongly.",
              "Croson dhe Donohue (2006) e luajtën lojën e birrës në një formë të projektuar për të hequr shkaqet e zakonshme operacionale: pa porosi në grup, pa ndryshime çmimi dhe me një model kërkese që e dinte çdo lojtar, një numër i rastësishëm mes 0 dhe 8 i shkruar në tabelë. Në dy studime me nga 44 studentë, efekti i kamxhikut u shfaq përsëri. Të 44 pjesëmarrësit në studimin e parë i dhanë linjës së furnizimit më pak peshë se stokut. Pesë ekipe profesionistësh të logjistikës, njëzet veta, treguan të njëjtin model, pak më pak të fortë.",
              "Croson und Donohue (2006) spielten das Bierspiel in einer Form, die die üblichen betrieblichen Ursachen ausschloss: keine Losbildung, keine Preisänderungen und ein Nachfragemuster, das jeder kannte, eine Zufallszahl zwischen 0 und 8 an der Tafel. In zwei Studien mit je 44 Studierenden trat der Peitscheneffekt dennoch auf. Alle 44 Teilnehmenden der ersten Studie gewichteten ihre Pipeline geringer als ihren Bestand. Fünf Teams von Logistikfachleuten, zwanzig Personen, zeigten dasselbe Muster, etwas schwächer.") },
            { type: "p", text: x(
              "The lesson for operations is uncomfortable but useful. Better forecasting, fewer promotions and smaller batches help, but they do not remove the human part. A planner who does not count what is on the way will amplify even a steady, well-known demand.",
              "Mësimi për operacionet është i pakëndshëm por i dobishëm. Parashikimi më i mirë, më pak promocione dhe grupe më të vogla ndihmojnë, por nuk e heqin pjesën njerëzore. Një planifikues që nuk numëron atë që është rrugës do ta përforcojë edhe një kërkesë të qëndrueshme e të njohur mirë.",
              "Die Lehre für den Betrieb ist unbequem, aber nützlich. Bessere Prognosen, weniger Aktionen und kleinere Lose helfen, beseitigen aber den menschlichen Anteil nicht. Wer nicht zählt, was unterwegs ist, verstärkt selbst eine stabile, gut bekannte Nachfrage.") },
            { type: "callout", reading: true, text: x(
              "Knowing the demand is not enough if the orders already placed are forgotten.",
              "Të njohësh kërkesën nuk mjafton nëse porositë e dhëna tashmë harrohen.",
              "Die Nachfrage zu kennen reicht nicht, wenn erteilte Bestellungen vergessen werden.") },
          ],
          note: x(
            "Croson and Donohue (2006), Management Science 52(3), 323–336, read in full for the Management Review No. 88.",
            "Croson dhe Donohue (2006), Management Science 52(3), 323–336, lexuar i plotë për Management Review nr. 88.",
            "Croson und Donohue (2006), Management Science 52(3), 323–336, für die Management Review Nr. 88 vollständig gelesen."),
          source: ["bullwhip-croson-2006"],
        },
        {
          id: "ii-chart", layer: "concept",
          title: [x("How 8 cases", "Si u bënë", "Wie aus 8 Kisten"), x("became 32", "8 kuti 32", "32 wurden")],
          lead: x(
            "The further from the customer, the higher the peak and the later it came.",
            "Sa më larg klientit, aq më i lartë kulmi dhe aq më vonë erdhi.",
            "Je weiter vom Kunden entfernt, desto höher die Spitze und desto später kam sie."),
          blocks: [
            { type: "columns", max: 32, height: 130, label: x("Average peak order rate in the beer game, cases per week", "Kulmi mesatar i porosive në lojën e birrës, kuti në javë", "Durchschnittliche Spitzenbestellung im Bierspiel, Kisten pro Woche"), items: [
              { k: x("Customer", "Klienti", "Kunde"), v: 8, n: "8" },
              { k: x("Retailer", "Pakica", "Einzelhandel"), v: 15, n: "15" },
              { k: x("Wholesaler", "Shumica", "Großhandel"), v: 19, n: "19" },
              { k: x("Distributor", "Shpërndarësi", "Verteiler"), v: 27, n: "27" },
              { k: x("Factory", "Fabrika", "Fabrik"), v: 32, n: "32", alert: true },
            ] },
            { type: "p", text: x(
              "Customer demand moved once, from 4 to 8 cases. The factory's peak of 32 is an amplification of 700 per cent: (32 − 4) divided by (8 − 4). The variance of orders rose from 1.6 at the customer to 13 at the retailer and 72 at the factory. Retailers peaked in week 16 on average, the factory in week 20. These are eleven classroom games, not company data; Chapter V asks how often the effect appears in real firms.",
              "Kërkesa e klientit lëvizi një herë, nga 4 në 8 kuti. Kulmi i fabrikës prej 32 është përforcim prej 700 për qind: (32 − 4) pjesëtuar me (8 − 4). Varianca e porosive u rrit nga 1,6 te klienti në 13 te pakica dhe 72 te fabrika. Pakica arriti kulmin mesatarisht në javën 16, fabrika në javën 20. Këto janë njëmbëdhjetë lojëra në klasë, jo të dhëna kompanish; Kapitulli V pyet sa shpesh shfaqet efekti në firma reale.",
              "Die Kundennachfrage bewegte sich einmal, von 4 auf 8 Kisten. Die Spitze der Fabrik von 32 ist eine Verstärkung um 700 Prozent: (32 − 4) geteilt durch (8 − 4). Die Varianz der Bestellungen stieg von 1,6 beim Kunden auf 13 im Einzelhandel und 72 in der Fabrik. Der Einzelhandel erreichte seine Spitze im Mittel in Woche 16, die Fabrik in Woche 20. Es sind elf Unterrichtsspiele, keine Firmendaten; Kapitel V fragt, wie oft der Effekt in echten Firmen auftritt.") },
          ],
          note: x(
            "Sterman (1989), table 3 and page 330, read in full for the Management Review No. 88.",
            "Sterman (1989), tabela 3 dhe faqja 330, lexuar i plotë për Management Review nr. 88.",
            "Sterman (1989), Tabelle 3 und Seite 330, für die Management Review Nr. 88 vollständig gelesen."),
          source: ["bullwhip-sterman-1989"],
        },
        {
          id: "ii-protocol", layer: "protocol",
          title: [x("Count the pipeline", "Numëro linjën", "Die Pipeline zählen,"), x("before you order", "para se të porositësh", "bevor bestellt wird")],
          lead: x(
            "One extra line on the planning sheet removes the most common human cause.",
            "Një rresht më shumë në fletën e planifikimit e heq shkakun njerëzor më të zakonshëm.",
            "Eine zusätzliche Zeile im Planungsblatt beseitigt die häufigste menschliche Ursache."),
          blocks: [
            { type: "p", text: x(
              "The aim is to make the supply line as visible as the shelf. Most systems already hold the open orders; the problem is that planners decide from a screen that shows stock on hand. Add the goods in transit to every reorder decision, and write down the lead time you expect. When a delivery is late, change the expected date rather than ordering again.",
              "Qëllimi është ta bësh linjën e furnizimit po aq të dukshme sa raftin. Shumica e sistemeve i mbajnë tashmë porositë e hapura; problemi është se planifikuesit vendosin nga një ekran që tregon stokun në dorë. Shtoja mallrat rrugës çdo vendimi për riporositje dhe shkruaj afatin e furnizimit që pret. Kur një dorëzim vonohet, ndrysho datën e pritur në vend që të porosisësh sërish.",
              "Ziel ist, die Pipeline so sichtbar zu machen wie das Regal. Die meisten Systeme halten offene Bestellungen bereits; das Problem ist, dass Disponenten an einem Bildschirm mit dem physischen Bestand entscheiden. Bei jeder Nachbestellung die Ware unterwegs hinzurechnen und die erwartete Lieferzeit notieren. Ist eine Lieferung spät, das erwartete Datum ändern statt erneut zu bestellen.") },
            { type: "steps", items: [
              { h: x("Position, not stock", "Pozicioni, jo stoku", "Position statt Bestand"), p: x("On hand + on order − backorders.", "Në dorë + të porositura − të papërmbushura.", "Physisch + bestellt − Rückstände.") },
              { h: x("Name the lead time", "Emërto afatin", "Lieferzeit benennen"), p: x("Expected days, written next to each open order.", "Ditët e pritura, të shkruara pranë çdo porosie të hapur.", "Erwartete Tage neben jeder offenen Bestellung.") },
              { h: x("Late is not missing", "Vonë nuk do të thotë mungon", "Spät ist nicht fehlend"), p: x("Chase the delivery; do not reorder it.", "Ndiq dorëzimin; mos e riporosit.", "Lieferung verfolgen, nicht neu bestellen.") },
              { h: x("One order per cycle", "Një porosi për cikël", "Eine Bestellung pro Zyklus"), p: x("Extra orders need a second pair of eyes.", "Porositë shtesë kërkojnë një palë sy të dytë.", "Zusatzbestellungen brauchen ein zweites Augenpaar.") },
            ] },
            { type: "callout", reading: true, text: x(
              "Before ordering more, ask what is already coming.",
              "Para se të porositësh më shumë, pyet çfarë po vjen tashmë.",
              "Vor jeder Mehrbestellung fragen, was schon kommt.") },
          ],
          note: x(
            "Editorial protocol informed by Sterman (1989) and Croson and Donohue (2006); not a replenishment algorithm.",
            "Protokoll i redaksisë, i mbështetur te Sterman (1989) dhe Croson e Donohue (2006); nuk është algoritëm riplotësimi.",
            "Redaktionelles Protokoll, gestützt auf Sterman (1989) und Croson und Donohue (2006); kein Nachschubalgorithmus."),
          source: ["bullwhip-sterman-1989", "bullwhip-croson-2006"],
        },
      ],
    },
    {
      id: "ch-iii", type: "chapter", numeral: "III",
      title: x("Four rational causes", "Katër shkaqe racionale", "Vier rationale Ursachen"),
      pages: [
        {
          id: "iii-scene", layer: "scene", more: "where-part-of-the-order-goes-missing",
          title: [x("When stock is short,", "Kur stoku mungon,", "Wenn Ware knapp ist,"), x("everyone orders more", "të gjithë porosisin më shumë", "bestellen alle mehr")],
          lead: x(
            "The distributor announced it would ship part of each order. Orders doubled by the next morning.",
            "Shpërndarësi njoftoi se do të dërgonte vetëm një pjesë të çdo porosie. Deri në mëngjesin tjetër porositë u dyfishuan.",
            "Der Verteiler kündigte an, nur einen Teil jeder Bestellung zu liefern. Bis zum nächsten Morgen verdoppelten sich die Bestellungen."),
          blocks: [
            { type: "flag", text: x("Composite wholesale scene, hypothetical, not a documented case", "Skenë e përbërë shitjeje me shumicë, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Großhandelsszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A popular product runs short before a holiday. The distributor writes to its resellers: every order will be filled at sixty per cent until the next shipment. The resellers do the arithmetic. One who needs a hundred units now orders a hundred and seventy. Another, unsure, orders two hundred. The distributor's order book suddenly shows twice the real need, the importer is asked to expedite and an extra container is booked. Three weeks after the holiday, resellers cancel what they no longer need, and the distributor is left with the stock and the freight bill. Every reseller protected its own customers. Together they sent a false signal up the chain.",
              "Një produkt i kërkuar mbaron para një feste. Shpërndarësi u shkruan rishitësve: çdo porosi do të plotësohet në gjashtëdhjetë për qind deri në ngarkesën tjetër. Rishitësit bëjnë llogarinë. Njëri që ka nevojë për njëqind njësi tani porosit njëqind e shtatëdhjetë. Një tjetër, i pasigurt, porosit dyqind. Libri i porosive të shpërndarësit papritur tregon dyfishin e nevojës reale, importuesit i kërkohet ta përshpejtojë dhe rezervohet një kontejner shtesë. Tri javë pas festës, rishitësit anulojnë atë që nuk u duhet më, dhe shpërndarësi mbetet me stokun dhe faturën e transportit. Çdo rishitës mbrojti klientët e vet. Së bashku dërguan një sinjal të rremë lart në zinxhir.",
              "Ein gefragtes Produkt wird vor einem Feiertag knapp. Der Verteiler schreibt seinen Wiederverkäufern: Jede Bestellung wird bis zur nächsten Lieferung zu sechzig Prozent erfüllt. Die Wiederverkäufer rechnen. Wer hundert Einheiten braucht, bestellt nun hundertsiebzig. Ein anderer, unsicher, bestellt zweihundert. Das Auftragsbuch des Verteilers zeigt plötzlich den doppelten echten Bedarf, der Importeur soll beschleunigen, ein zusätzlicher Container wird gebucht. Drei Wochen nach dem Feiertag stornieren die Wiederverkäufer, was sie nicht mehr brauchen, und der Verteiler bleibt auf Ware und Frachtrechnung sitzen. Jeder Wiederverkäufer schützte seine Kunden. Zusammen sandten sie ein falsches Signal die Kette hinauf.") },
            { type: "p", text: x(
              "The scene is constructed; no reseller, product or distributor is real. The author's wholesale experience gives the setting. The behaviour it shows does not need panic or bad faith. It follows from a rule, ship a fixed share of each order, that rewards anyone who asks for more than they need.",
              "Skena është e ndërtuar; asnjë rishitës, produkt ose shpërndarës nuk është real. Përvoja e autorit në shitjen me shumicë jep mjedisin. Sjellja që tregon nuk kërkon panik ose keqbesim. Ajo rrjedh nga një rregull, dërgo një pjesë të caktuar të çdo porosie, që e shpërblen këdo që kërkon më shumë se ç'i duhet.",
              "Die Szene ist konstruiert; kein Wiederverkäufer, Produkt oder Verteiler ist real. Die Großhandelserfahrung des Autors liefert das Umfeld. Das gezeigte Verhalten braucht weder Panik noch böse Absicht. Es folgt aus einer Regel, einen festen Anteil jeder Bestellung zu liefern, die jeden belohnt, der mehr verlangt, als er braucht.") },
            { type: "callout", reading: true, text: x(
              "A rationing rule is also an ordering rule. People will learn it.",
              "Një rregull racionimi është edhe rregull porositjeje. Njerëzit do ta mësojnë.",
              "Eine Zuteilungsregel ist auch eine Bestellregel. Menschen lernen sie.") },
          ],
          note: x(
            "Constructed illustration of the rationing game described by Lee, Padmanabhan and Whang (1997). The essay named below is about where part of an order goes missing.",
            "Ilustrim i ndërtuar i lojës së racionimit të përshkruar nga Lee, Padmanabhan dhe Whang (1997). Eseja e përmendur më poshtë flet për vendin ku humbet një pjesë e porosisë.",
            "Konstruierte Illustration des Zuteilungsspiels, das Lee, Padmanabhan und Whang (1997) beschreiben. Der unten genannte Essay handelt davon, wo ein Teil der Bestellung verloren geht."),
          source: ["bullwhip-lee-1997"],
        },
        {
          id: "iii-concept", layer: "concept",
          title: [x("Four causes,", "Katër shkaqe,", "Vier Ursachen,"), x("no villain needed", "pa pasur nevojë për fajtor", "kein Schuldiger nötig")],
          lead: x(
            "Rational decisions by every link can still produce the wave.",
            "Vendimet racionale të çdo hallke mund ta prodhojnë sërish valën.",
            "Rationale Entscheidungen jedes Glieds können die Welle trotzdem erzeugen."),
          blocks: [
            { type: "p", text: x(
              "Lee, Padmanabhan and Whang (1997) showed with mathematical models that the effect can arise from the strategic interactions of rational supply chain members. They named four sources. Demand signal processing: a strong week is read as a signal of higher future demand, and the order grows, more so when lead times are long. The rationing game: in shortage, buyers order more than they would if supply were unlimited. Order batching: periodic reviews and the cost of each purchase lead to large, infrequent orders. Price variations: buyers stock up when prices are low and stop ordering when they rise, so promotions create forward-buying followed by silence.",
              "Lee, Padmanabhan dhe Whang (1997) treguan me modele matematikore se efekti mund të lindë nga ndërveprimet strategjike të anëtarëve racionalë të zinxhirit. Ata emëruan katër burime. Leximi i sinjalit të kërkesës: një javë e fortë lexohet si sinjal i kërkesës më të lartë në të ardhmen, dhe porosia rritet, aq më shumë kur afatet e furnizimit janë të gjata. Loja e racionimit: në mungesë, blerësit porosisin më shumë se do të porosisnin po të mos kishte kufi furnizimi. Porositë në grup: kontrollet periodike dhe kostoja e çdo blerjeje çojnë në porosi të mëdha e të rralla. Ndryshimet e çmimit: blerësit mbushin stokun kur çmimet janë të ulëta dhe ndalojnë kur rriten, kështu që promocionet krijojnë blerje të parakohshme të ndjekura nga heshtja.",
              "Lee, Padmanabhan und Whang (1997) zeigten mit mathematischen Modellen, dass der Effekt aus dem strategischen Zusammenspiel rationaler Kettenmitglieder entstehen kann. Sie nannten vier Quellen. Verarbeitung des Nachfragesignals: Eine starke Woche gilt als Zeichen höherer künftiger Nachfrage, und die Bestellung wächst, umso mehr bei langen Lieferzeiten. Das Zuteilungsspiel: Bei Knappheit bestellen Käufer mehr, als sie bei unbegrenztem Angebot bestellen würden. Losbildung: Periodische Prüfung und Kosten je Bestellung führen zu großen, seltenen Aufträgen. Preisschwankungen: Käufer decken sich bei niedrigen Preisen ein und hören bei steigenden auf; Aktionen erzeugen Vorkäufe, gefolgt von Stille.") },
            { type: "cards", cols: 2, items: [
              { h: x("Signal", "Sinjali", "Signal"), p: x("One strong week read as a trend.", "Një javë e fortë e lexuar si trend.", "Eine starke Woche als Trend gelesen.") },
              { h: x("Rationing", "Racionimi", "Zuteilung"), p: x("Ask for more when supply is short.", "Kërko më shumë kur furnizimi mungon.", "Bei Knappheit mehr verlangen.") },
              { h: x("Batching", "Grupet", "Losbildung"), p: x("Big orders, rarely, to save order costs.", "Porosi të mëdha, rrallë, për të kursyer kosto.", "Große Aufträge, selten, um Bestellkosten zu sparen.") },
              { h: x("Price", "Çmimi", "Preis"), p: x("Buy ahead in promotions, then nothing.", "Blej përpara në promocione, pastaj asgjë.", "In Aktionen vorkaufen, danach nichts.") },
            ] },
          ],
          note: x(
            "Lee, Padmanabhan and Whang (1997), abstract and pages 548–557, read in full for the Management Review No. 88; their later commentary (2004) traces how the idea spread to industry and teaching.",
            "Lee, Padmanabhan dhe Whang (1997), abstrakti dhe faqet 548–557, lexuar i plotë për Management Review nr. 88; komenti i tyre i mëvonshëm (2004) tregon si u përhap ideja në industri dhe mësimdhënie.",
            "Lee, Padmanabhan und Whang (1997), Abstract und Seiten 548–557, für die Management Review Nr. 88 vollständig gelesen; ihr späterer Kommentar (2004) zeigt, wie sich die Idee in Industrie und Lehre verbreitete."),
          source: ["bullwhip-lee-1997", "bullwhip-lee-2004"],
        },
        {
          id: "iii-evidence", layer: "concept",
          title: [x("Forecasts and lead times", "Parashikimet dhe afatet", "Prognosen und Lieferzeiten"), x("multiply the swing", "e shumëfishojnë lëkundjen", "vervielfachen den Ausschlag")],
          lead: x(
            "Sharing customer demand helps, but it does not remove the effect.",
            "Ndarja e kërkesës së klientit ndihmon, por nuk e heq efektin.",
            "Kundennachfrage zu teilen hilft, beseitigt den Effekt aber nicht."),
          blocks: [
            { type: "p", text: x(
              "Chen, Drezner, Ryan and Simchi-Levi (2000) quantified the effect in simple models with a retailer and a manufacturer, using two of its commonly assumed causes: demand forecasting and order lead times. They extended the result to chains of several stages, with and without centralised customer demand information. Their conclusion is precise and modest: centralising demand information can reduce the bullwhip effect, but not completely eliminate it. As long as each stage forecasts and waits, some amplification remains.",
              "Chen, Drezner, Ryan dhe Simchi-Levi (2000) e matën efektin në modele të thjeshta me një shitës me pakicë dhe një prodhues, duke përdorur dy nga shkaqet e tij të supozuara zakonisht: parashikimin e kërkesës dhe afatet e porosive. Ata e shtrinë rezultatin te zinxhirë me disa faza, me dhe pa informacion të centralizuar për kërkesën e klientit. Përfundimi i tyre është i saktë dhe i matur: centralizimi i informacionit për kërkesën mund ta zvogëlojë efektin e kamxhikut, por jo ta eliminojë plotësisht. Për sa kohë që çdo fazë parashikon dhe pret, një pjesë e përforcimit mbetet.",
              "Chen, Drezner, Ryan und Simchi-Levi (2000) bezifferten den Effekt in einfachen Modellen mit einem Händler und einem Hersteller, anhand zweier häufig angenommener Ursachen: Nachfrageprognose und Lieferzeit. Sie übertrugen das Ergebnis auf mehrstufige Ketten, mit und ohne zentrale Information über die Kundennachfrage. Ihr Schluss ist genau und bescheiden: Zentrale Nachfrageinformation kann den Peitscheneffekt verringern, aber nicht ganz beseitigen. Solange jede Stufe prognostiziert und wartet, bleibt ein Teil der Verstärkung.") },
            { type: "p", text: x(
              "Lee and colleagues had made the same point about lead time: a long delay in replenishment tends to aggravate the distortion. For an operation this gives two levers that do not depend on anyone's goodwill: shorter, more reliable lead times, and forecasts built on what customers bought rather than on what the next link ordered.",
              "Lee dhe kolegët kishin thënë të njëjtën gjë për afatin: një vonesë e gjatë në riplotësim e përkeqëson shtrembërimin. Për një operacion kjo jep dy leva që nuk varen nga vullneti i mirë i askujt: afate më të shkurtra e më të besueshme, dhe parashikime të ndërtuara mbi atë që blenë klientët, jo mbi atë që porositi hallka tjetër.",
              "Lee und Kollegen hatten dasselbe zur Lieferzeit gesagt: Eine lange Nachschubverzögerung verschärft die Verzerrung. Für einen Betrieb ergibt das zwei Hebel, die von niemandes gutem Willen abhängen: kürzere, verlässlichere Lieferzeiten und Prognosen auf Basis dessen, was Kunden kauften, nicht dessen, was das nächste Glied bestellte.") },
            { type: "callout", reading: true, text: x(
              "Every week of delay is a week in which the wrong signal can grow.",
              "Çdo javë vonese është një javë ku sinjali i gabuar mund të rritet.",
              "Jede Woche Verzögerung ist eine Woche, in der das falsche Signal wachsen kann.") },
          ],
          note: x(
            "Chen et al. (2000), Management Science 46(3), 436–443, abstract; Lee et al. (1997), theorem 1(b).",
            "Chen et al. (2000), Management Science 46(3), 436–443, abstrakti; Lee et al. (1997), teorema 1(b).",
            "Chen et al. (2000), Management Science 46(3), 436–443, Abstract; Lee et al. (1997), Satz 1(b)."),
          source: ["bullwhip-chen-2000", "bullwhip-lee-1997"],
        },
        {
          id: "iii-protocol", layer: "protocol",
          title: [x("One countermeasure", "Një kundërmasë", "Eine Gegenmaßnahme"), x("for each cause", "për çdo shkak", "je Ursache")],
          lead: x(
            "Name the cause before choosing the fix.",
            "Emërto shkakun para se të zgjedhësh zgjidhjen.",
            "Erst die Ursache benennen, dann die Lösung wählen."),
          blocks: [
            { type: "p", text: x(
              "Lee and colleagues proposed counter-measures that match their four causes. They are not all in one manager's hands; several need an agreement with a partner. Start where the measurement of Chapter I points, and change one rule at a time so that its effect can be seen.",
              "Lee dhe kolegët propozuan kundërmasa që u përgjigjen katër shkaqeve të tyre. Jo të gjitha janë në dorën e një drejtuesi; disa kërkojnë marrëveshje me një partner. Nis aty ku tregon matja e Kapitullit I, dhe ndrysho një rregull në një kohë që efekti i tij të shihet.",
              "Lee und Kollegen schlugen Gegenmaßnahmen vor, die zu ihren vier Ursachen passen. Nicht alle liegen in der Hand einer Führungskraft; mehrere brauchen eine Vereinbarung mit einem Partner. Dort beginnen, wohin die Messung aus Kapitel I zeigt, und jeweils eine Regel ändern, damit ihre Wirkung sichtbar wird.") },
            { type: "rows", compact: true, items: [
              { h: x("Signal", "Sinjali", "Signal"), p: x("Share sell-through data with the supplier; forecast from it.", "Ndaj të dhënat e shitjeve reale me furnitorin; parashiko prej tyre.", "Abverkaufsdaten mit dem Lieferanten teilen; darauf prognostizieren.") },
              { h: x("Rationing", "Racionimi", "Zuteilung"), p: x("Allocate shortages by past sales, not by current orders.", "Shpërndaje mungesën sipas shitjeve të kaluara, jo sipas porosive aktuale.", "Knappheit nach früheren Verkäufen zuteilen, nicht nach aktuellen Bestellungen.") },
              { h: x("Batching", "Grupet", "Losbildung"), p: x("Lower the cost per order; order smaller and more often.", "Ule koston për porosi; porosit më pak e më shpesh.", "Kosten je Bestellung senken; kleiner und öfter bestellen.") },
              { h: x("Price", "Çmimi", "Preis"), p: x("Plan promotions with the warehouse; avoid surprise discounts.", "Planifiko promocionet me magazinën; shmang zbritjet e papritura.", "Aktionen mit dem Lager planen; Überraschungsrabatte vermeiden.") },
            ] },
            { type: "callout", reading: true, text: x(
              "The cheapest stock is the stock nobody ordered by mistake.",
              "Stoku më i lirë është ai që askush nuk e porositi gabimisht.",
              "Der billigste Bestand ist der, den niemand irrtümlich bestellt hat.") },
          ],
          note: x(
            "Editorial protocol after Lee et al. (1997), pages 556–557 (sell-through data, smaller batches, allocation by past share); the price row is an editorial reading of their forward-buying example.",
            "Protokoll i redaksisë sipas Lee et al. (1997), faqet 556–557 (të dhënat e shitjeve, grupe më të vogla, shpërndarje sipas pjesës së kaluar); rreshti i çmimit është lexim i redaksisë i shembullit të tyre për blerjen e parakohshme.",
            "Redaktionelles Protokoll nach Lee et al. (1997), Seiten 556–557 (Abverkaufsdaten, kleinere Lose, Zuteilung nach früherem Anteil); die Preiszeile ist eine redaktionelle Lesart ihres Vorkaufsbeispiels."),
          source: ["bullwhip-lee-1997"],
        },
      ],
    },
    {
      id: "ch-iv", type: "chapter", numeral: "IV",
      title: x("Panic in shortage", "Paniku në mungesë", "Panik im Mangel"),
      pages: [
        {
          id: "iv-scene", layer: "scene", more: "high-volume-days",
          title: [x("The cages hidden", "Kafazët e fshehur", "Die Rollwagen hinter"), x("behind the dock", "pas rampës", "der Rampe")],
          lead: x(
            "Before peak season, every station kept a few roll cages back. Together they emptied the pool.",
            "Para sezonit të pikut, çdo stacion mbajti mënjanë disa kafazë me rrota. Së bashku e zbrazën rezervën.",
            "Vor der Hochsaison hielt jede Station ein paar Rollwagen zurück. Zusammen leerten sie den Pool."),
          blocks: [
            { type: "flag", text: x("Composite last-mile scene, hypothetical, not a documented case", "Skenë e përbërë e miljes së fundit, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Last-Mile-Szene, hypothetisch, keine dokumentierte Begebenheit") },
            { type: "p", text: x(
              "Roll cages for parcels circulate between a sorting centre and its delivery stations. In a normal week each station returns what it used. Before peak season, one station runs short for a morning and loads late. The next week its manager keeps ten cages back, just in case. Other managers hear about the late morning and do the same. Within a fortnight the sorting centre cannot send cages with the loads, stations call to complain and some order more cages from the pool for the following week. The pool did not shrink. The cages are standing behind docks, waiting for a shortage that the hoarding itself created.",
              "Kafazët me rrota për pakot qarkullojnë mes një qendre renditjeje dhe stacioneve të saj të dorëzimit. Në një javë normale çdo stacion kthen atë që përdori. Para sezonit të pikut, një stacion mbetet pa kafazë për një mëngjes dhe ngarkon me vonesë. Javën tjetër drejtuesi i tij mban mënjanë dhjetë kafazë, për çdo rast. Drejtues të tjerë dëgjojnë për mëngjesin e vonuar dhe bëjnë të njëjtën gjë. Brenda dy javësh qendra e renditjes nuk mund të dërgojë kafazë me ngarkesat, stacionet telefonojnë për t'u ankuar dhe disa porosisin më shumë kafazë nga rezerva për javën tjetër. Rezerva nuk u zvogëlua. Kafazët qëndrojnë pas rampave, duke pritur një mungesë që e krijoi vetë fshehja e tyre.",
              "Rollwagen für Pakete zirkulieren zwischen einem Sortierzentrum und seinen Zustellstationen. In einer normalen Woche gibt jede Station zurück, was sie genutzt hat. Vor der Hochsaison fehlen einer Station an einem Morgen Wagen, und sie lädt spät. In der Woche darauf behält ihre Leitung zehn Wagen zurück, für alle Fälle. Andere Leitungen hören vom späten Morgen und tun dasselbe. Binnen zwei Wochen kann das Sortierzentrum keine Wagen mit den Ladungen schicken, Stationen rufen an und beschweren sich, und einige bestellen für die nächste Woche mehr Wagen aus dem Pool. Der Pool ist nicht kleiner geworden. Die Wagen stehen hinter Rampen und warten auf einen Mangel, den das Horten selbst erzeugt hat.") },
            { type: "p", text: x(
              "The scene is constructed; the author's last-mile experience is confirmed, the event is not. It shows that the effect is not limited to goods for sale. Any shared resource with a delay, cages, pallets, vehicles or packaging, can be emptied by people protecting themselves against a shortage they expect.",
              "Skena është e ndërtuar; përvoja e autorit në miljen e fundit është e konfirmuar, ngjarja jo. Ajo tregon se efekti nuk kufizohet te mallrat për shitje. Çdo burim i përbashkët me vonesë, kafazë, paleta, automjete ose paketim, mund të zbrazet nga njerëz që mbrohen nga një mungesë që e presin.",
              "Die Szene ist konstruiert; die Last-Mile-Erfahrung des Autors ist bestätigt, das Ereignis nicht. Sie zeigt, dass der Effekt nicht auf Verkaufsware beschränkt ist. Jede geteilte Ressource mit Verzögerung, Rollwagen, Paletten, Fahrzeuge oder Verpackung, kann von Menschen geleert werden, die sich vor einem erwarteten Mangel schützen.") },
            { type: "callout", reading: true, text: x(
              "Fear of a shortage can create the shortage.",
              "Frika nga mungesa mund ta krijojë mungesën.",
              "Die Angst vor dem Mangel kann den Mangel erzeugen.") },
          ],
          note: x(
            "Constructed illustration of hoarding as described by Sterman and Dogan (2015). The essay named below is about high-volume days in delivery.",
            "Ilustrim i ndërtuar i grumbullimit siç e përshkruajnë Sterman dhe Dogan (2015). Eseja e përmendur më poshtë flet për ditët me vëllim të lartë në dorëzim.",
            "Konstruierte Illustration des Hortens, wie Sterman und Dogan (2015) es beschreiben. Der unten genannte Essay handelt von Tagen mit hohem Volumen in der Zustellung."),
          source: ["bullwhip-sterman-dogan-2015"],
        },
        {
          id: "iv-concept", layer: "concept",
          title: [x("Hoarding and", "Grumbullimi dhe", "Horten und"), x("phantom orders", "porositë fantazmë", "Phantombestellungen")],
          lead: x(
            "Even with constant, known demand, some players ordered more than twenty-five times what they needed.",
            "Edhe me kërkesë të qëndrueshme e të njohur, disa lojtarë porositën më shumë se njëzet e pesë herë sa u duhej.",
            "Selbst bei konstanter, bekannter Nachfrage bestellten manche mehr als das Fünfundzwanzigfache ihres Bedarfs."),
          blocks: [
            { type: "p", text: x(
              "When suppliers cannot fill orders, delays grow and customers receive less than they want. Customers often respond by seeking larger safety stocks, hoarding, and by ordering more than they need, phantom ordering. Sterman and Dogan (2015) note that this can be rational when customers compete for limited supply. Then they tested it in a version of the beer game where it never was: demand was constant, every player knew it, and there was no competition, randomness or capacity limit. Still, 22 per cent of participants placed orders more than 25 times the known, constant demand.",
              "Kur furnitorët nuk mund t'i plotësojnë porositë, vonesat rriten dhe klientët marrin më pak se ç'duan. Klientët shpesh përgjigjen duke kërkuar stoqe sigurie më të mëdha, grumbullim, dhe duke porositur më shumë se ç'u duhet, porosi fantazmë. Sterman dhe Dogan (2015) vënë re se kjo mund të jetë racionale kur klientët konkurrojnë për furnizim të kufizuar. Pastaj e provuan në një version të lojës së birrës ku nuk ishte kurrë racionale: kërkesa ishte konstante, e dinte çdo lojtar, dhe nuk kishte konkurrencë, rastësi ose kufi kapaciteti. Prapëseprapë, 22 për qind e pjesëmarrësve dhanë porosi më shumë se 25 herë sa kërkesa e njohur dhe konstante.",
              "Können Lieferanten Bestellungen nicht erfüllen, wachsen Verzögerungen, und Kunden erhalten weniger als gewünscht. Kunden reagieren oft mit größeren Sicherheitsbeständen, Horten, und mit Bestellungen über Bedarf, Phantombestellungen. Sterman und Dogan (2015) halten fest, dass das rational sein kann, wenn Kunden um knappes Angebot konkurrieren. Dann prüften sie es in einer Version des Bierspiels, in der es nie rational war: Die Nachfrage war konstant, jeder kannte sie, und es gab weder Konkurrenz noch Zufall noch Kapazitätsgrenze. Dennoch bestellten 22 Prozent der Teilnehmenden mehr als das Fünfundzwanzigfache der bekannten, konstanten Nachfrage.") },
            { type: "p", text: x(
              "The authors speculate that stressors such as large orders, backlogs and late deliveries trigger the impulse to hoard in some people even when it is irrational. For managers the implication is practical: the moment of shortage is the moment when ordering discipline is weakest, and it needs rules decided before the shortage, not during it.",
              "Autorët hamendësojnë se faktorët e stresit, si porositë e mëdha, porositë e papërmbushura dhe dorëzimet e vonuara, e nxisin te disa njerëz impulsin për të grumbulluar edhe kur është irracional. Për drejtuesit përfundimi është praktik: momenti i mungesës është momenti kur disiplina e porositjes është më e dobët, dhe kërkon rregulla të vendosura para mungesës, jo gjatë saj.",
              "Die Autoren vermuten, dass Stressoren wie große Bestellungen, Rückstände und späte Lieferungen bei manchen Menschen den Impuls zum Horten auslösen, auch wenn er irrational ist. Für Führungskräfte ist die Folgerung praktisch: Im Moment des Mangels ist die Bestelldisziplin am schwächsten, und sie braucht Regeln, die vor dem Mangel beschlossen werden, nicht währenddessen.") },
            { type: "stat", n: "22%", t: x(
              "of participants ordered more than 25 times the known, constant demand in a game where hoarding was never rational (Sterman and Dogan, Journal of Operations Management, 2015).",
              "e pjesëmarrësve porositën më shumë se 25 herë sa kërkesa e njohur dhe konstante, në një lojë ku grumbullimi nuk ishte kurrë racional (Sterman dhe Dogan, Journal of Operations Management, 2015).",
              "der Teilnehmenden bestellten mehr als das Fünfundzwanzigfache der bekannten, konstanten Nachfrage, in einem Spiel, in dem Horten nie rational war (Sterman und Dogan, Journal of Operations Management, 2015).") },
          ],
          note: x(
            "Sterman and Dogan (2015), Journal of Operations Management 39–40, 6–22, abstract.",
            "Sterman dhe Dogan (2015), Journal of Operations Management 39–40, 6–22, abstrakti.",
            "Sterman und Dogan (2015), Journal of Operations Management 39–40, 6–22, Abstract."),
          source: ["bullwhip-sterman-dogan-2015"],
        },
        {
          id: "iv-evidence", layer: "concept",
          title: [x("Seeing the others'", "Të shohësh stokun", "Den Bestand der anderen"), x("stock calms the chain", "e të tjerëve e qetëson zinxhirin", "zu sehen, beruhigt die Kette")],
          lead: x(
            "When players could see every link's inventory, the upper links swung far less.",
            "Kur lojtarët mund ta shihnin stokun e çdo hallke, hallkat e sipërme u lëkundën shumë më pak.",
            "Wenn die Spieler den Bestand jedes Glieds sehen konnten, schwankten die oberen Glieder weit weniger."),
          blocks: [
            { type: "pairs", from: x("Orders only", "Vetëm porositë", "Nur Bestellungen"), to: x("Stock shared", "Stoku i ndarë", "Bestand geteilt"), max: 60, label: x("Average variance of orders by position in the beer game", "Varianca mesatare e porosive sipas pozicionit në lojën e birrës", "Durchschnittliche Varianz der Bestellungen nach Position im Bierspiel"), rows: [
              { k: x("Retailer", "Pakica", "Einzelhandel"), a: 10.7, an: x("10.7", "10,7", "10,7"), b: 10.1, bn: x("10.1", "10,1", "10,1") },
              { k: x("Wholesaler", "Shumica", "Großhandel"), a: 18.6, an: x("18.6", "18,6", "18,6"), b: 17, bn: x("17.0", "17,0", "17,0") },
              { k: x("Distributor", "Shpërndarësi", "Verteiler"), a: 47.8, an: x("47.8", "47,8", "47,8"), b: 23.2, bn: x("23.2", "23,2", "23,2"), alert: true },
              { k: x("Manufacturer", "Prodhuesi", "Hersteller"), a: 58, an: x("58.0", "58,0", "58,0"), b: 36.4, bn: x("36.4", "36,4", "36,4"), alert: true },
            ] },
            { type: "p", text: x(
              "In their second study, Croson and Donohue showed each player the inventory of all four members of the group in a bar chart, updated every period. Customer demand had a variance of 5.33. The variance of the distributor's orders fell by about half, the manufacturer's by 37 per cent; the retailer and wholesaler barely changed. Shared stock information helped most where the wave was largest, upstream. It did not remove the effect: every link still ordered more variably than the customer bought.",
              "Në studimin e tyre të dytë, Croson dhe Donohue i treguan çdo lojtari stokun e të katër anëtarëve të grupit në një grafik me shtylla, të përditësuar çdo periudhë. Kërkesa e klientit kishte variancë 5,33. Varianca e porosive të shpërndarësit ra rreth përgjysmë, ajo e prodhuesit 37 për qind; pakica dhe shumica mezi ndryshuan. Informacioni i ndarë për stokun ndihmoi më shumë aty ku vala ishte më e madhe, lart. Nuk e hoqi efektin: çdo hallkë porositi ende më me lëkundje se sa bleu klienti.",
              "In ihrer zweiten Studie zeigten Croson und Donohue jedem Spieler den Bestand aller vier Gruppenmitglieder in einem Balkendiagramm, jede Periode aktualisiert. Die Kundennachfrage hatte eine Varianz von 5,33. Die Varianz der Bestellungen des Verteilers sank etwa um die Hälfte, die des Herstellers um 37 Prozent; Einzel- und Großhandel änderten sich kaum. Geteilte Bestandsinformation half am meisten dort, wo die Welle am größten war, weiter oben. Sie beseitigte den Effekt nicht: Jedes Glied bestellte noch schwankender, als der Kunde kaufte.") },
          ],
          note: x(
            "Croson and Donohue (2006), table 1 and section 4.1, read in full for the Management Review No. 88; values rounded to one decimal.",
            "Croson dhe Donohue (2006), tabela 1 dhe seksioni 4.1, lexuar i plotë për Management Review nr. 88; vlerat të rrumbullakosura me një shifër dhjetore.",
            "Croson und Donohue (2006), Tabelle 1 und Abschnitt 4.1, für die Management Review Nr. 88 vollständig gelesen; Werte auf eine Nachkommastelle gerundet."),
          source: ["bullwhip-croson-2006"],
        },
        {
          id: "iv-protocol", layer: "protocol",
          title: [x("Decide the shortage rules", "Vendos rregullat e mungesës", "Mangelregeln festlegen,"), x("before the shortage", "para mungesës", "bevor er kommt")],
          lead: x(
            "In a shortage, the rule people expect will shape the orders they send.",
            "Në mungesë, rregulli që njerëzit presin do t'i formësojë porositë që dërgojnë.",
            "Im Mangel prägt die erwartete Regel die Bestellungen, die Menschen schicken."),
          blocks: [
            { type: "p", text: x(
              "Write a short shortage rule for the scarce items and shared resources of your operation, agree it with the people who order from you, and publish it before the season. The rule should remove the reward for over-ordering and make the real stock visible to everyone who draws from it.",
              "Shkruaj një rregull të shkurtër mungese për artikujt e pakët dhe burimet e përbashkëta të operacionit tënd, bjer dakord me ata që porosisin prej teje dhe publikoje para sezonit. Rregulli duhet ta heqë shpërblimin për porositë e tepërta dhe ta bëjë stokun real të dukshëm për këdo që merr prej tij.",
              "Für knappe Artikel und geteilte Ressourcen eine kurze Mangelregel schreiben, mit denen abstimmen, die bestellen, und vor der Saison veröffentlichen. Die Regel soll die Belohnung für Überbestellung beseitigen und den echten Bestand für alle sichtbar machen, die daraus schöpfen.") },
            { type: "steps", items: [
              { h: x("Allocate by history", "Shpërndaj sipas historisë", "Nach Verlauf zuteilen"), p: x("Share of past use, not size of today's order.", "Pjesa e përdorimit të kaluar, jo madhësia e porosisë së sotme.", "Anteil am bisherigen Verbrauch, nicht Größe der heutigen Bestellung.") },
              { h: x("Show the pool", "Trego rezervën", "Den Pool zeigen"), p: x("Stock by site, visible to every site.", "Stoku sipas vendit, i dukshëm për çdo vend.", "Bestand je Standort, für alle sichtbar.") },
              { h: x("Limit cancellations", "Kufizo anulimet", "Stornos begrenzen"), p: x("Orders placed in shortage cannot be dropped freely later.", "Porositë e dhëna në mungesë nuk anulohen lirisht më vonë.", "Im Mangel erteilte Bestellungen sind später nicht frei stornierbar.") },
              { h: x("Return on time", "Kthe në kohë", "Rechtzeitig zurückgeben"), p: x("For shared resources, a return check each shift.", "Për burimet e përbashkëta, kontroll kthimi çdo turn.", "Für geteilte Ressourcen eine Rückgabeprüfung je Schicht.") },
            ] },
            { type: "callout", reading: true, text: x(
              "If over-ordering pays, people will over-order. Change the rule, not the people.",
              "Nëse porosia e tepërt shpërblehet, njerëzit do të porosisin tepër. Ndrysho rregullin, jo njerëzit.",
              "Wenn Überbestellung sich lohnt, wird überbestellt. Die Regel ändern, nicht die Menschen.") },
          ],
          note: x(
            "Editorial protocol informed by Lee et al. (1997) on allocation, Croson and Donohue (2006) on shared inventory and Sterman and Dogan (2015) on hoarding.",
            "Protokoll i redaksisë, i mbështetur te Lee et al. (1997) për shpërndarjen, Croson e Donohue (2006) për stokun e ndarë dhe Sterman e Dogan (2015) për grumbullimin.",
            "Redaktionelles Protokoll, gestützt auf Lee et al. (1997) zur Zuteilung, Croson und Donohue (2006) zum geteilten Bestand und Sterman und Dogan (2015) zum Horten."),
          source: ["bullwhip-lee-1997", "bullwhip-croson-2006", "bullwhip-sterman-dogan-2015"],
        },
      ],
    },
    {
      id: "ch-v", type: "chapter", numeral: "V",
      title: x("How large is it, really?", "Sa i madh është në të vërtetë?", "Wie groß ist er wirklich?"),
      pages: [
        {
          id: "v-scene", layer: "scene", more: "kpis-do-not-improve-in-excel",
          title: [x("The analyst who", "Analisti që", "Der Analyst, der"), x("could not find the whip", "nuk e gjeti kamxhikun", "die Peitsche nicht fand")],
          lead: x(
            "The textbook said orders would swing more than sales. In half the categories they swung less.",
            "Libri thoshte se porositë do të lëkundeshin më shumë se shitjet. Në gjysmën e kategorive u lëkundën më pak.",
            "Laut Lehrbuch schwanken Bestellungen stärker als Verkäufe. In der Hälfte der Kategorien schwankten sie weniger."),
          blocks: [
            { type: "flag", text: x("Composite analysis scene, hypothetical, no real data", "Skenë e përbërë analize, hipotetike, pa të dhëna reale", "Zusammengesetzte Analyseszene, hypothetisch, keine echten Daten") },
            { type: "p", text: x(
              "A new analyst at a distributor is asked to prove that the bullwhip effect is costing money. She takes a year of weekly sales and purchase orders and calculates the ratio for each category. In drinks and snacks, purchases swing far more than sales, as expected. In heating products and garden goods, the opposite: sales jump with the season, but purchases are spread over months, because the warehouse builds stock ahead of time. When she adds all categories together, the effect almost disappears. Her manager asks which number is true. All of them are, she answers. It depends on what you measure, over what period and at which link.",
              "Një analiste e re te një shpërndarës ngarkohet të provojë se efekti i kamxhikut po kushton para. Ajo merr një vit shitjesh javore dhe porosish blerjeje dhe e llogarit raportin për çdo kategori. Te pijet dhe ushqimet e lehta, blerjet lëkunden shumë më tepër se shitjet, siç pritej. Te produktet e ngrohjes dhe të kopshtit, e kundërta: shitjet kërcejnë me stinën, por blerjet shpërndahen në muaj, sepse magazina e ndërton stokun përpara. Kur i bashkon të gjitha kategoritë, efekti pothuajse zhduket. Drejtuesi e pyet cili numër është i vërtetë. Të gjithë, përgjigjet ajo. Varet nga çfarë mat, për çfarë periudhe dhe te cila hallkë.",
              "Eine neue Analystin bei einem Verteiler soll beweisen, dass der Peitscheneffekt Geld kostet. Sie nimmt ein Jahr wöchentlicher Verkäufe und Einkaufsbestellungen und berechnet das Verhältnis je Kategorie. Bei Getränken und Snacks schwanken die Einkäufe viel stärker als die Verkäufe, wie erwartet. Bei Heizprodukten und Gartenware umgekehrt: Die Verkäufe springen mit der Saison, die Einkäufe verteilen sich über Monate, weil das Lager vorab Bestand aufbaut. Fasst sie alle Kategorien zusammen, verschwindet der Effekt fast. Ihre Führungskraft fragt, welche Zahl stimmt. Alle, antwortet sie. Es hängt davon ab, was, über welchen Zeitraum und an welchem Glied man misst.") },
            { type: "p", text: x(
              "The scene is constructed and uses no real data. It anticipates what the research on company data found: the effect is real in some places and absent or reversed in others, and how it is measured changes what one sees. A manager who expects the whip everywhere will chase it where it is not; one who averages it away will miss it where it hurts.",
              "Skena është e ndërtuar dhe nuk përdor të dhëna reale. Ajo paralajmëron atë që gjeti kërkimi mbi të dhënat e kompanive: efekti është real në disa vende dhe mungon ose përmbyset në të tjera, dhe mënyra e matjes ndryshon atë që shihet. Një drejtues që e pret kamxhikun kudo do ta ndjekë aty ku nuk është; një që e mesatarizon deri sa të zhduket do ta humbasë aty ku dëmton.",
              "Die Szene ist konstruiert und nutzt keine echten Daten. Sie nimmt vorweg, was die Forschung an Firmendaten fand: Der Effekt ist an manchen Stellen real und fehlt oder kehrt sich an anderen um, und die Messweise verändert, was man sieht. Wer die Peitsche überall erwartet, jagt sie dort, wo sie nicht ist; wer sie wegmittelt, übersieht sie dort, wo sie schadet.") },
            { type: "callout", reading: true, text: x(
              "An average across categories can hide the whip exactly where it does damage.",
              "Një mesatare mes kategorive mund ta fshehë kamxhikun pikërisht aty ku bën dëm.",
              "Ein Durchschnitt über Kategorien kann die Peitsche genau dort verbergen, wo sie schadet.") },
          ],
          note: x(
            "Hypothetical analysis. The pattern it anticipates is reported by Cachon, Randall and Schmidt (2007). The essay named below argues that KPIs do not improve in Excel.",
            "Analizë hipotetike. Modeli që paralajmëron raportohet nga Cachon, Randall dhe Schmidt (2007). Eseja e përmendur më poshtë argumenton se KPI-të nuk përmirësohen në Excel.",
            "Hypothetische Analyse. Das vorweggenommene Muster berichten Cachon, Randall und Schmidt (2007). Der unten genannte Essay argumentiert, dass sich KPIs nicht in Excel verbessern."),
          source: ["bullwhip-cachon-2007"],
        },
        {
          id: "v-concept", layer: "concept",
          title: [x("Common, but", "I zakonshëm, por", "Verbreitet, aber"), x("not everywhere", "jo kudo", "nicht überall")],
          lead: x(
            "Industry data and company data give a more mixed picture than the classroom game.",
            "Të dhënat e industrive dhe të kompanive japin një pamje më të përzier se loja në klasë.",
            "Branchen- und Firmendaten zeichnen ein gemischteres Bild als das Unterrichtsspiel."),
          blocks: [
            { type: "p", text: x(
              "Cachon, Randall and Schmidt (2007) looked for the effect in industry-level U.S. data, comparing the variance of what flowed into each industry with the variance of its sales. Wholesale industries showed a bullwhip effect. Retail industries generally did not, nor did most manufacturing industries. Seasonality explained much of the difference: highly seasonal industries tended to smooth demand volatility, while non-seasonal industries tended to amplify it.",
              "Cachon, Randall dhe Schmidt (2007) e kërkuan efektin në të dhëna amerikane në nivel industrie, duke krahasuar variancën e asaj që hynte në çdo industri me variancën e shitjeve të saj. Industritë e shitjes me shumicë treguan efekt kamxhiku. Industritë e shitjes me pakicë në përgjithësi nuk treguan, as shumica e industrive prodhuese. Sezonaliteti shpjegoi shumë nga ndryshimi: industritë shumë sezonale prirën ta zbusin lëkundjen e kërkesës, ndërsa ato jo sezonale prirën ta përforcojnë.",
              "Cachon, Randall und Schmidt (2007) suchten den Effekt in US-Daten auf Branchenebene und verglichen die Varianz des Zuflusses jeder Branche mit der Varianz ihrer Verkäufe. Großhandelsbranchen zeigten einen Peitscheneffekt. Einzelhandelsbranchen in der Regel nicht, ebenso wenig die meisten Fertigungsbranchen. Saisonalität erklärte viel vom Unterschied: Stark saisonale Branchen glätteten die Nachfrageschwankung eher, nicht saisonale verstärkten sie eher.") },
            { type: "p", text: x(
              "Bray and Mendelson (2012) studied 4,689 public U.S. companies from 1974 to 2008. About two thirds bullwhipped: they bought from suppliers more variably than they sold. The mean effect was 15.8 per cent of total demand variability, the median 6.7 per cent. Demand signals that firms saw less than a quarter ahead drove 51 per cent of it; those seen more than three quarters ahead, 30 per cent. Between 1974–1994 and 1995–2008, the mean dropped by a third.",
              "Bray dhe Mendelson (2012) studiuan 4.689 kompani publike amerikane nga 1974 deri në 2008. Rreth dy të tretat kishin efekt kamxhiku: blinin nga furnitorët me më shumë lëkundje se sa shisnin. Efekti mesatar ishte 15,8 për qind e lëkundjes totale të kërkesës, mediana 6,7 për qind. Sinjalet e kërkesës që firmat i shihnin më pak se një tremujor përpara shkaktuan 51 për qind të tij; ato që i shihnin më shumë se tre tremujorë përpara, 30 për qind. Mes 1974–1994 dhe 1995–2008, mesatarja ra me një të tretën.",
              "Bray und Mendelson (2012) untersuchten 4.689 börsennotierte US-Unternehmen von 1974 bis 2008. Etwa zwei Drittel zeigten den Effekt: Sie kauften schwankender ein, als sie verkauften. Der mittlere Effekt betrug 15,8 Prozent der gesamten Nachfrageschwankung, der Median 6,7 Prozent. Nachfragesignale, die Firmen weniger als ein Quartal im Voraus sahen, erklärten 51 Prozent davon, solche mit mehr als drei Quartalen Vorlauf 30 Prozent. Zwischen 1974–1994 und 1995–2008 sank der Mittelwert um ein Drittel.") },
            { type: "stats", cols: 3, items: [
              { n: x("4,689", "4.689", "4.689"), t: x("public U.S. companies, 1974–2008", "kompani publike amerikane, 1974–2008", "börsennotierte US-Unternehmen, 1974–2008"), by: x("Bray and Mendelson 2012", "Bray dhe Mendelson 2012", "Bray und Mendelson 2012") },
              { n: "2/3", t: x("of firms bullwhipped", "e firmave kishin efekt kamxhiku", "der Firmen zeigten den Effekt"), by: x("Bray and Mendelson 2012", "Bray dhe Mendelson 2012", "Bray und Mendelson 2012") },
              { n: "51%", t: x("of it from signals seen less than a quarter ahead", "prej sinjaleve të para më pak se një tremujor përpara", "aus Signalen mit weniger als einem Quartal Vorlauf"), by: x("Bray and Mendelson 2012", "Bray dhe Mendelson 2012", "Bray und Mendelson 2012") },
            ] },
          ],
          note: x(
            "Cachon, Randall and Schmidt (2007), Manufacturing & Service Operations Management 9(4), 457–479, abstract; Bray and Mendelson (2012), Management Science 58(5), 860–875, abstract.",
            "Cachon, Randall dhe Schmidt (2007), Manufacturing & Service Operations Management 9(4), 457–479, abstrakti; Bray dhe Mendelson (2012), Management Science 58(5), 860–875, abstrakti.",
            "Cachon, Randall und Schmidt (2007), Manufacturing & Service Operations Management 9(4), 457–479, Abstract; Bray und Mendelson (2012), Management Science 58(5), 860–875, Abstract."),
          source: ["bullwhip-cachon-2007", "bullwhip-bray-mendelson-2012"],
        },
        {
          id: "v-evidence", layer: "concept",
          title: [x("Measuring it is harder", "Matja është më e vështirë", "Messen ist schwerer,"), x("than it looks", "se sa duket", "als es aussieht")],
          lead: x(
            "Aggregated, incomplete or mixed data can show a whip that is not there, or hide one that is.",
            "Të dhënat e përmbledhura, të paplota ose të përziera mund të tregojnë një kamxhik që nuk është, ose ta fshehin një që është.",
            "Aggregierte, unvollständige oder vermischte Daten können eine Peitsche zeigen, die es nicht gibt, oder eine verbergen, die es gibt."),
          blocks: [
            { type: "p", text: x(
              "Fransoo and Wouters (2000) measured the effect in two real supply chains and described the practical problems they met: data aggregated over products or periods, data that were incomplete, and the difficulty of isolating the demand of one defined chain inside a larger web of suppliers and customers. Wang and Disney (2016), reviewing the field, set empirical and experimental findings against analytical and simulation results, and showed how much depends on assumptions about demand, forecasts, delays and replenishment rules.",
              "Fransoo dhe Wouters (2000) e matën efektin në dy zinxhirë realë furnizimi dhe përshkruan problemet praktike që hasën: të dhëna të përmbledhura për produkte ose periudha, të dhëna të paplota, dhe vështirësinë për të veçuar kërkesën e një zinxhiri të caktuar brenda një rrjeti më të madh furnitorësh dhe klientësh. Wang dhe Disney (2016), në rishikimin e fushës, i vunë gjetjet empirike dhe eksperimentale përballë rezultateve analitike dhe të simulimit, dhe treguan sa shumë varet nga supozimet për kërkesën, parashikimet, vonesat dhe rregullat e riplotësimit.",
              "Fransoo und Wouters (2000) maßen den Effekt in zwei echten Lieferketten und beschrieben die praktischen Probleme: über Produkte oder Perioden aggregierte Daten, unvollständige Daten und die Schwierigkeit, die Nachfrage einer bestimmten Kette in einem größeren Netz aus Lieferanten und Kunden abzugrenzen. Wang und Disney (2016) stellten in ihrer Übersicht empirische und experimentelle Befunde analytischen und Simulationsergebnissen gegenüber und zeigten, wie viel von Annahmen über Nachfrage, Prognosen, Verzögerungen und Nachschubregeln abhängt.") },
            { type: "p", text: x(
              "Why measure at all? Metters (1997) estimated a lower bound for the effect's impact on profitability. The importance differed greatly between business environments, but under suitable conditions removing the bullwhip effect could increase product profitability by 10 to 30 per cent. That is a reason to measure carefully, product group by product group, rather than to assume.",
              "Pse të matim fare? Metters (1997) vlerësoi një kufi të poshtëm për ndikimin e efektit në rentabilitet. Rëndësia ndryshonte shumë mes mjediseve të biznesit, por në kushte të përshtatshme heqja e efektit të kamxhikut mund ta rriste rentabilitetin e produktit me 10 deri në 30 për qind. Kjo është arsye për të matur me kujdes, grup pas grupi produktesh, në vend që të supozosh.",
              "Warum überhaupt messen? Metters (1997) schätzte eine Untergrenze für die Wirkung des Effekts auf die Rentabilität. Die Bedeutung unterschied sich stark je nach Geschäftsumfeld, doch unter passenden Bedingungen konnte das Beseitigen des Peitscheneffekts die Produktrentabilität um 10 bis 30 Prozent erhöhen. Das ist ein Grund, sorgfältig zu messen, Produktgruppe für Produktgruppe, statt anzunehmen.") },
            { type: "stat", n: x("10–30%", "10–30%", "10–30 %"), t: x(
              "higher product profitability from removing the bullwhip effect, under appropriate conditions; the importance differed greatly between environments (Metters, Journal of Operations Management, 1997).",
              "rentabilitet më i lartë i produktit nga heqja e efektit të kamxhikut, në kushte të përshtatshme; rëndësia ndryshonte shumë mes mjediseve (Metters, Journal of Operations Management, 1997).",
              "höhere Produktrentabilität durch Beseitigen des Peitscheneffekts, unter passenden Bedingungen; die Bedeutung unterschied sich stark je nach Umfeld (Metters, Journal of Operations Management, 1997).") },
          ],
          note: x(
            "Fransoo and Wouters (2000), Supply Chain Management 5(2), 78–89; Wang and Disney (2016), European Journal of Operational Research 250(3), 691–701; Metters (1997), Journal of Operations Management 15(2), 89–100; all abstracts.",
            "Fransoo dhe Wouters (2000), Supply Chain Management 5(2), 78–89; Wang dhe Disney (2016), European Journal of Operational Research 250(3), 691–701; Metters (1997), Journal of Operations Management 15(2), 89–100; të gjitha abstraktet.",
            "Fransoo und Wouters (2000), Supply Chain Management 5(2), 78–89; Wang und Disney (2016), European Journal of Operational Research 250(3), 691–701; Metters (1997), Journal of Operations Management 15(2), 89–100; jeweils Abstract."),
          source: ["bullwhip-fransoo-wouters-2000", "bullwhip-wang-disney-2016", "bullwhip-metters-1997"],
        },
        {
          id: "v-protocol", layer: "protocol",
          title: [x("Measure it", "Mate", "Richtig"), x("the right way", "siç duhet", "messen")],
          lead: x(
            "Five choices decide whether the number means anything.",
            "Pesë zgjedhje vendosin nëse numri do të thotë diçka.",
            "Fünf Entscheidungen bestimmen, ob die Zahl etwas bedeutet."),
          blocks: [
            { type: "p", text: x(
              "Before reporting a bullwhip ratio, settle how it is measured and write it down next to the number. The same choices should be used each time, so that a change in the ratio reflects a change in the work, not in the method.",
              "Para se të raportosh një raport kamxhiku, vendos si matet dhe shkruaje pranë numrit. Të njëjtat zgjedhje duhet të përdoren çdo herë, që ndryshimi i raportit të pasqyrojë një ndryshim në punë, jo në metodë.",
              "Bevor ein Peitschenverhältnis berichtet wird, die Messweise festlegen und neben die Zahl schreiben. Jedes Mal dieselben Entscheidungen verwenden, damit eine Änderung des Verhältnisses eine Änderung der Arbeit zeigt, nicht der Methode.") },
            { type: "steps", items: [
              { h: x("One link", "Një hallkë", "Ein Glied"), p: x("Your orders against the demand you received.", "Porositë e tua kundrejt kërkesës që more.", "Eigene Bestellungen gegen erhaltene Nachfrage.") },
              { h: x("One product group", "Një grup produktesh", "Eine Produktgruppe"), p: x("Do not average seasonal and steady goods.", "Mos i mesatarizo mallrat sezonale me ato të qëndrueshme.", "Saisonware und stetige Ware nicht mitteln.") },
              { h: x("One time bucket", "Një njësi kohe", "Ein Zeitraster"), p: x("Weeks for both columns, the same weeks.", "Javë për të dyja kolonat, të njëjtat javë.", "Wochen für beide Spalten, dieselben Wochen.") },
              { h: x("Complete data", "Të dhëna të plota", "Vollständige Daten"), p: x("Include cancelled and rush orders; note gaps.", "Përfshi porositë e anuluara dhe urgjente; shëno boshllëqet.", "Stornos und Eilaufträge einbeziehen; Lücken notieren.") },
              { h: x("Repeat quarterly", "Përsërite çdo tremujor", "Quartalsweise wiederholen"), p: x("Track the trend, not one value.", "Ndiq trendin, jo një vlerë.", "Den Verlauf verfolgen, nicht einen Wert.") },
            ] },
          ],
          note: x(
            "Editorial protocol informed by Fransoo and Wouters (2000) and Cachon, Randall and Schmidt (2007).",
            "Protokoll i redaksisë, i mbështetur te Fransoo e Wouters (2000) dhe Cachon, Randall e Schmidt (2007).",
            "Redaktionelles Protokoll, gestützt auf Fransoo und Wouters (2000) sowie Cachon, Randall und Schmidt (2007)."),
          source: ["bullwhip-fransoo-wouters-2000", "bullwhip-cachon-2007"],
        },
      ],
    },
    {
      id: "ch-vi", type: "chapter", numeral: "VI",
      title: x("Damping the whip", "Ta zbutësh kamxhikun", "Die Peitsche dämpfen"),
      pages: [
        {
          id: "vi-scene", layer: "scene", more: "mistakes-get-lost-between-departments",
          title: [x("The fifteen-minute call", "Telefonata pesëmbëdhjetë minutëshe", "Der Fünfzehn-Minuten-Anruf,"), x("that calmed the orders", "që i qetësoi porositë", "der die Bestellungen beruhigte")],
          lead: x(
            "Nothing in the system changed. The warehouse and the shops simply started looking at the same numbers.",
            "Asgjë në sistem nuk ndryshoi. Magazina dhe dyqanet thjesht nisën të shikonin të njëjtat numra.",
            "Am System änderte sich nichts. Lager und Läden schauten einfach auf dieselben Zahlen."),
          blocks: [
            { type: "flag", text: x("Composite management scene, hypothetical, not a documented case", "Skenë e përbërë drejtimi, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Führungsszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "After a bad season, a distribution manager asks the five largest resellers for a short call every Monday. The agenda has three items: what each sold to customers last week, what is already on order, and any promotion planned in the next month. In exchange, the warehouse promises shorter lead times on the twenty most important items and a published rule for shortages. The first calls are awkward. By the second month, two resellers have moved from a large monthly order to smaller weekly ones, and the warehouse plans its staff from shop sales instead of from the order book. The peaks are still there. They are smaller, and they are no longer surprises.",
              "Pas një sezoni të keq, një drejtues shpërndarjeje u kërkon pesë rishitësve më të mëdhenj një telefonatë të shkurtër çdo të hënë. Rendi i ditës ka tri pika: çfarë i shiti secili klientëve javën e kaluar, çfarë është tashmë e porositur dhe çdo promocion i planifikuar në muajin që vjen. Në këmbim, magazina premton afate më të shkurtra për njëzet artikujt më të rëndësishëm dhe një rregull të publikuar për mungesat. Telefonatat e para janë të sikletshme. Në muajin e dytë, dy rishitës kanë kaluar nga një porosi e madhe mujore te porosi më të vogla javore, dhe magazina e planifikon stafin sipas shitjeve të dyqaneve në vend të librit të porosive. Pikët janë ende aty. Janë më të vogla dhe nuk janë më surpriza.",
              "Nach einer schlechten Saison bittet eine Vertriebsleitung die fünf größten Wiederverkäufer um ein kurzes Gespräch jeden Montag. Drei Punkte stehen auf der Tagesordnung: was jeder letzte Woche an Kunden verkauft hat, was schon bestellt ist und welche Aktion im nächsten Monat geplant ist. Im Gegenzug verspricht das Lager kürzere Lieferzeiten für die zwanzig wichtigsten Artikel und eine veröffentlichte Mangelregel. Die ersten Gespräche sind holprig. Im zweiten Monat sind zwei Wiederverkäufer von einer großen Monatsbestellung zu kleineren Wochenbestellungen übergegangen, und das Lager plant sein Personal nach den Ladenverkäufen statt nach dem Auftragsbuch. Die Spitzen gibt es noch. Sie sind kleiner und keine Überraschungen mehr.") },
            { type: "p", text: x(
              "The scene is constructed and reports no real figures. It combines the levers of the earlier chapters: a shared view of customer demand, a visible supply line, smaller and more frequent orders, shorter lead times and an agreed rule for shortages. None of them needs a large project. Each needs two organisations to treat the chain as shared work.",
              "Skena është e ndërtuar dhe nuk raporton shifra reale. Ajo bashkon levat e kapitujve të mëparshëm: një pamje të përbashkët të kërkesës së klientit, një linjë furnizimi të dukshme, porosi më të vogla e më të shpeshta, afate më të shkurtra dhe një rregull të rënë dakord për mungesat. Asnjëra nuk kërkon projekt të madh. Secila kërkon që dy organizata ta trajtojnë zinxhirin si punë të përbashkët.",
              "Die Szene ist konstruiert und nennt keine echten Zahlen. Sie verbindet die Hebel der früheren Kapitel: einen gemeinsamen Blick auf die Kundennachfrage, eine sichtbare Pipeline, kleinere und häufigere Bestellungen, kürzere Lieferzeiten und eine vereinbarte Mangelregel. Keiner braucht ein großes Projekt. Jeder braucht zwei Organisationen, die die Kette als gemeinsame Arbeit behandeln.") },
            { type: "callout", reading: true, text: x(
              "Many waves start in the gap between two organisations, and they can be damped there.",
              "Shumë valë nisin në hendekun mes dy organizatave, dhe atje mund të zbuten.",
              "Viele Wellen beginnen in der Lücke zwischen zwei Organisationen und lassen sich dort dämpfen.") },
          ],
          note: x(
            "Constructed illustration. The levers follow Lee et al. (1997) and Cachon and Fisher (2000). The essay named below is about mistakes that get lost between departments.",
            "Ilustrim i ndërtuar. Levat ndjekin Lee et al. (1997) dhe Cachon e Fisher (2000). Eseja e përmendur më poshtë flet për gabimet që humbasin mes reparteve.",
            "Konstruierte Illustration. Die Hebel folgen Lee et al. (1997) und Cachon und Fisher (2000). Der unten genannte Essay handelt von Fehlern, die zwischen Abteilungen verloren gehen."),
          source: ["bullwhip-lee-1997", "bullwhip-cachon-fisher-2000"],
        },
        {
          id: "vi-concept", layer: "concept",
          title: [x("Faster flow beats", "Rrjedha më e shpejtë mund", "Schnellerer Fluss schlägt"), x("more information", "më shumë informacion", "mehr Information")],
          lead: x(
            "In one model study, halving lead times or batches saved about ten times more than sharing demand data.",
            "Në një studim me model, përgjysmimi i afateve ose i grupeve kurseu rreth dhjetë herë më shumë se ndarja e të dhënave të kërkesës.",
            "In einer Modellstudie sparte das Halbieren von Lieferzeiten oder Losen etwa zehnmal mehr als das Teilen von Nachfragedaten."),
          blocks: [
            { type: "hbars", max: 25, label: x("Average reduction in supply chain costs in a numerical study, per cent", "Ulja mesatare e kostove të zinxhirit në një studim numerik, për qind", "Durchschnittliche Senkung der Lieferkettenkosten in einer numerischen Studie, Prozent"), items: [
              { k: x("Sharing demand and stock data", "Ndarja e të dhënave të kërkesës dhe stokut", "Nachfrage- und Bestandsdaten teilen"), v: 2.2, n: x("2.2%", "2,2%", "2,2 %") },
              { k: x("Lead time cut nearly in half", "Afati i shkurtuar pothuajse përgjysmë", "Lieferzeit fast halbiert"), v: 21, n: "21%", alert: true },
              { k: x("Batch size cut in half", "Madhësia e grupit përgjysmë", "Losgröße halbiert"), v: 22, n: "22%", alert: true },
            ] },
            { type: "p", text: x(
              "Cachon and Fisher (2000) modelled one supplier and identical retailers with steady random demand. Using shared demand and inventory data lowered costs by 2.2 per cent on average, at most 12.1 per cent. Cutting lead times nearly in half lowered them by 21 per cent, and cutting batches in half by 22 per cent. For the settings they studied, they concluded that speeding up and smoothing the physical flow of goods was worth significantly more than expanding the flow of information. This is a model with stationary demand, not a field result, but its lesson fits the evidence of this volume: information helps, flow helps more.",
              "Cachon dhe Fisher (2000) modeluan një furnitor dhe shitës me pakicë identikë me kërkesë të rastësishme të qëndrueshme. Përdorimi i të dhënave të ndara të kërkesës dhe stokut i uli kostot mesatarisht me 2,2 për qind, maksimumi 12,1 për qind. Shkurtimi i afateve pothuajse përgjysmë i uli me 21 për qind, dhe përgjysmimi i grupeve me 22 për qind. Për mjediset që studiuan, përfunduan se përshpejtimi dhe lëmimi i rrjedhës fizike të mallrave vlente dukshëm më shumë se zgjerimi i rrjedhës së informacionit. Ky është model me kërkesë të palëvizshme, jo rezultat në terren, por mësimi i tij përputhet me provat e këtij vëllimi: informacioni ndihmon, rrjedha ndihmon më shumë.",
              "Cachon und Fisher (2000) modellierten einen Lieferanten und gleiche Händler mit stetiger Zufallsnachfrage. Geteilte Nachfrage- und Bestandsdaten senkten die Kosten im Mittel um 2,2 Prozent, höchstens um 12,1 Prozent. Fast halbierte Lieferzeiten senkten sie um 21 Prozent, halbierte Lose um 22 Prozent. Für die untersuchten Fälle schlossen sie, dass ein schnellerer, gleichmäßigerer physischer Warenfluss deutlich mehr wert war als ein breiterer Informationsfluss. Es ist ein Modell mit stationärer Nachfrage, kein Feldergebnis, doch seine Lehre passt zu den Belegen dieses Bandes: Information hilft, Fluss hilft mehr.") },
          ],
          note: x(
            "Cachon and Fisher (2000), Management Science 46(8), 1032–1048, abstract.",
            "Cachon dhe Fisher (2000), Management Science 46(8), 1032–1048, abstrakti.",
            "Cachon und Fisher (2000), Management Science 46(8), 1032–1048, Abstract."),
          source: ["bullwhip-cachon-fisher-2000"],
        },
        {
          id: "vi-protocol", layer: "protocol",
          title: [x("A 30-day", "Një rishikim 30-ditor", "Eine 30-Tage-"), x("damping review", "për zbutjen", "Dämpfungsprüfung")],
          lead: x(
            "Measure, name the cause, change one rule, measure again.",
            "Mat, emërto shkakun, ndrysho një rregull, mat përsëri.",
            "Messen, Ursache benennen, eine Regel ändern, erneut messen."),
          blocks: [
            { type: "p", text: x(
              "The review ties the chapters together. It needs a spreadsheet, one partner willing to talk every week and the discipline to change only one thing at a time. Share the result with the partner, whatever it is.",
              "Rishikimi i lidh kapitujt bashkë. Kërkon një fletë llogaritëse, një partner të gatshëm të flasë çdo javë dhe disiplinën për të ndryshuar vetëm një gjë në një kohë. Ndaje rezultatin me partnerin, cilido qoftë.",
              "Die Prüfung verbindet die Kapitel. Sie braucht eine Tabelle, einen Partner, der wöchentlich spricht, und die Disziplin, nur eine Sache auf einmal zu ändern. Das Ergebnis mit dem Partner teilen, wie es auch ausfällt.") },
            { type: "steps", items: [
              { h: x("Day 0 · measure", "Dita 0 · mat", "Tag 0 · messen"), p: x("Bullwhip ratio for three product groups (Chapter V).", "Raporti i kamxhikut për tre grupe produktesh (Kapitulli V).", "Peitschenverhältnis für drei Produktgruppen (Kapitel V).") },
              { h: x("Day 7 · cause", "Dita 7 · shkaku", "Tag 7 · Ursache"), p: x("Signal, rationing, batching, price or the forgotten pipeline?", "Sinjali, racionimi, grupet, çmimi apo linja e harruar?", "Signal, Zuteilung, Lose, Preis oder vergessene Pipeline?") },
              { h: x("Day 14 · one change", "Dita 14 · një ndryshim", "Tag 14 · eine Änderung"), p: x("Shorter lead time, smaller batch, shared sales or a shortage rule.", "Afat më i shkurtër, grup më i vogël, shitje të ndara ose rregull mungese.", "Kürzere Lieferzeit, kleineres Los, geteilte Verkäufe oder Mangelregel.") },
              { h: x("Day 30 · decide", "Dita 30 · vendos", "Tag 30 · entscheiden"), p: x("Keep, adjust or stop; set the next cycle.", "Mbaje, rregulloje ose ndale; cakto ciklin e radhës.", "Beibehalten, anpassen oder beenden; nächsten Zyklus festlegen.") },
            ] },
            { type: "callout", reading: true, text: x(
              "The goal is not a flat line. It is a chain that answers customers, not echoes.",
              "Qëllimi nuk është një vijë e sheshtë. Është një zinxhir që u përgjigjet klientëve, jo jehonave.",
              "Ziel ist keine flache Linie, sondern eine Kette, die auf Kunden antwortet, nicht auf Echos.") },
          ],
          note: x(
            "Editorial protocol informed by Lee et al. (1997), Cachon and Fisher (2000) and Fransoo and Wouters (2000); not a planning standard.",
            "Protokoll i redaksisë, i mbështetur te Lee et al. (1997), Cachon e Fisher (2000) dhe Fransoo e Wouters (2000); nuk është standard planifikimi.",
            "Redaktionelles Protokoll, gestützt auf Lee et al. (1997), Cachon und Fisher (2000) sowie Fransoo und Wouters (2000); kein Planungsstandard."),
          source: ["bullwhip-lee-1997", "bullwhip-cachon-fisher-2000", "bullwhip-fransoo-wouters-2000"],
        },
      ],
    },
    {
      id: "tool", tool: "/tools/inventory-abc/",
      kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: [x("One card.", "Një kartë.", "Eine Karte."), x("One order.", "Një porosi.", "Eine Bestellung.")],
      lead: x(
        "The Order Signal Card: a check for one replenishment decision, used before an order that is larger than usual. Not a forecasting method or a contract with a partner; it records no prices and names no customer.",
        "Karta e sinjalit të porosisë: një kontroll për një vendim riplotësimi, i përdorur para një porosie më të madhe se zakonisht. Nuk është metodë parashikimi ose kontratë me një partner; nuk regjistron çmime dhe nuk emërton asnjë klient.",
        "Die Karte des Bestellsignals: eine Prüfung für eine Nachschubentscheidung, vor einer ungewöhnlich großen Bestellung. Keine Prognosemethode und kein Vertrag mit einem Partner; sie erfasst keine Preise und nennt keinen Kunden."),
      blocks: [
        { type: "form", items: [
          { h: x("Real demand", "Kërkesa reale", "Echte Nachfrage"), hint: x("what did end customers buy in the last four weeks, not what was ordered?", "çfarë blenë klientët përfundimtarë në katër javët e fundit, jo çfarë u porosit?", "was kauften Endkunden in den letzten vier Wochen, nicht was bestellt wurde?") },
          { h: x("Pipeline", "Linja", "Pipeline"), hint: x("how much is already on order, and when is it expected?", "sa është tashmë e porositur, dhe kur pritet?", "wie viel ist schon bestellt, und wann wird es erwartet?") },
          { h: x("Position", "Pozicioni", "Position"), hint: x("on hand plus on order minus backorders: is there really a gap?", "në dorë plus të porositura minus të papërmbushura: a ka vërtet boshllëk?", "physisch plus bestellt minus Rückstände: gibt es wirklich eine Lücke?") },
          { h: x("Cause", "Shkaku", "Ursache"), hint: x("is this order driven by a trend, a shortage, a batch or a price?", "a nxitet kjo porosi nga një trend, një mungesë, një grup apo një çmim?", "treibt ein Trend, ein Mangel, ein Los oder ein Preis diese Bestellung?") },
          { h: x("Partner signal", "Sinjali i partnerit", "Partnersignal"), hint: x("has the customer or supplier told you about a promotion or a shortage rule?", "a të ka thënë klienti ose furnitori për një promocion ose rregull mungese?", "hat Kunde oder Lieferant eine Aktion oder Mangelregel angekündigt?") },
          { h: x("Smaller option", "Mundësia më e vogël", "Kleinere Option"), hint: x("could two smaller orders do the same job with less risk?", "a mund ta bëjnë dy porosi më të vogla të njëjtën punë me më pak rrezik?", "könnten zwei kleinere Bestellungen dasselbe mit weniger Risiko leisten?") },
          { h: x("Second look", "Shikimi i dytë", "Zweiter Blick"), hint: x("who checked this order, and when will you compare it with sales?", "kush e kontrolloi këtë porosi, dhe kur do ta krahasosh me shitjet?", "wer hat die Bestellung geprüft, und wann wird sie mit den Verkäufen verglichen?") },
        ] },
      ],
      note: x(
        "Decision gate: contractual, legal or safety-stock rules set by the company or the partner come first. The card is an editorial proposal; the Inventory ABC tool on this site classifies items by value and by how steady their demand is, and sets reorder points.",
        "Pika e vendimit: rregullat kontraktuale, ligjore ose të stokut të sigurisë të vendosura nga kompania ose partneri vijnë të parat. Karta është propozim i redaksisë; mjeti Inventory ABC në këtë faqe i klasifikon artikujt sipas vlerës dhe qëndrueshmërisë së kërkesës, dhe cakton pikat e riporositjes.",
        "Entscheidungspunkt: Vertragliche, rechtliche oder vom Unternehmen oder Partner gesetzte Sicherheitsbestandsregeln gehen vor. Die Karte ist ein redaktioneller Vorschlag; das Werkzeug Inventory ABC auf dieser Seite klassifiziert Artikel nach Wert und Stetigkeit der Nachfrage und setzt Meldebestände."),
      source: ["bullwhip-sterman-1989", "bullwhip-lee-1997"],
    },
    {
      id: "closing",
      kicker: x("Closing essay", "Eseja e mbylljes", "Schlussessay"),
      title: [x("Answer the customer,", "Përgjigju klientit,", "Dem Kunden antworten,"), x("not the echo", "jo jehonës", "nicht dem Echo")],
      lead: x(
        "The whip is not a law of nature. It is the sum of reasonable decisions made without the whole picture.",
        "Kamxhiku nuk është ligj natyre. Është shuma e vendimeve të arsyeshme të marra pa pamjen e plotë.",
        "Die Peitsche ist kein Naturgesetz. Sie ist die Summe vernünftiger Entscheidungen ohne das ganze Bild."),
      blocks: [
        { type: "p", text: x(
          "The first fifteen volumes of this treatise followed the work inside an operation and at its edges: how it is seen and measured, handed over, protected and staffed, and how it depends on partners and on people who stay. The sixteenth follows the signal that tells the work what to do. The research does not support a simple story. In a classroom game a single step in demand becomes a wave seven times as large; in company data the effect is common but uneven, strong in some industries and absent or reversed in others. What the evidence agrees on is the mechanism. People order from what they can see, forget what is on the way, react to shortages and promotions, and pass the result to someone who cannot see the customer at all. The remedies are just as consistent and much less dramatic than the problem: count the pipeline, look at real sales, order smaller and more often, shorten delays, agree the rules for scarcity before scarcity, and measure carefully. A manager who does this will still have peaks. They will be the customers' peaks, not the chain's echoes.",
          "Pesëmbëdhjetë vëllimet e para të këtij traktati ndoqën punën brenda një operacioni dhe në kufijtë e tij: si shihet e matet, si dorëzohet, si mbrohet dhe si pajiset me staf, dhe si varet nga partnerët dhe nga njerëzit që qëndrojnë. I gjashtëmbëdhjeti ndjek sinjalin që i thotë punës çfarë të bëjë. Kërkimi nuk e mbështet një histori të thjeshtë. Në një lojë në klasë, një hap i vetëm i kërkesës bëhet valë shtatë herë më e madhe; në të dhënat e kompanive efekti është i zakonshëm por i pabarabartë, i fortë në disa industri dhe i munguar ose i përmbysur në të tjera. Ajo për të cilën provat pajtohen është mekanizmi. Njerëzit porosisin nga ajo që shohin, harrojnë atë që është rrugës, reagojnë ndaj mungesave dhe promocioneve, dhe ia kalojnë rezultatin dikujt që nuk e sheh fare klientin. Zgjidhjet janë po aq të qëndrueshme dhe shumë më pak dramatike se problemi: numëro linjën, shiko shitjet reale, porosit më pak e më shpesh, shkurto vonesat, bini dakord për rregullat e mungesës para mungesës dhe mat me kujdes. Një drejtues që e bën këtë do të ketë ende pike. Do të jenë pikët e klientëve, jo jehonat e zinxhirit.",
          "Die ersten fünfzehn Bände dieses Traktats folgten der Arbeit innerhalb eines Betriebs und an seinen Rändern: wie sie gesehen und gemessen, übergeben, geschützt und besetzt wird und wie sie von Partnern und von Menschen abhängt, die bleiben. Der sechzehnte folgt dem Signal, das der Arbeit sagt, was zu tun ist. Die Forschung stützt keine einfache Geschichte. Im Unterrichtsspiel wird ein einziger Nachfragesprung zu einer siebenmal so großen Welle; in Firmendaten ist der Effekt verbreitet, aber ungleich, stark in manchen Branchen, fehlend oder umgekehrt in anderen. Einig sind sich die Belege über den Mechanismus. Menschen bestellen nach dem, was sie sehen, vergessen, was unterwegs ist, reagieren auf Mangel und Aktionen und reichen das Ergebnis an jemanden weiter, der den Kunden gar nicht sieht. Die Gegenmittel sind ebenso stetig und viel weniger dramatisch als das Problem: die Pipeline zählen, echte Verkäufe ansehen, kleiner und öfter bestellen, Verzögerungen kürzen, Mangelregeln vor dem Mangel vereinbaren und sorgfältig messen. Wer so arbeitet, hat weiterhin Spitzen. Es sind die Spitzen der Kunden, nicht die Echos der Kette.") },
        { type: "callout", reading: true, text: x(
          "You cannot control what customers buy. You can control how loudly your orders repeat it.",
          "Nuk mund ta kontrollosh çfarë blejnë klientët. Mund ta kontrollosh sa fort e përsërisin porositë e tua.",
          "Was Kunden kaufen, ist nicht steuerbar. Wie laut die eigenen Bestellungen es wiederholen, schon.") },
      ],
      note: x(
        "Editorial essay. No order, shortage or improvement is attributed to any named employer, partner or person.",
        "Ese e redaksisë. Asnjë porosi, mungesë ose përmirësim nuk i atribuohet ndonjë punëdhënësi, partneri ose personi me emër.",
        "Redaktioneller Essay. Keine Bestellung, kein Mangel und keine Verbesserung wird einem benannten Arbeitgeber, Partner oder einer Person zugeschrieben."),
    },
    {
      id: "method",
      kicker: x("Method", "Metoda", "Methode"),
      title: [x("Where the evidence", "Nga vjen", "Woher die Belege"), x("comes from", "prova", "kommen")],
      lead: x(
        "An evidence-informed editorial synthesis, not original field research: twelve sources, from a classroom game and laboratory experiments to models, company data and a review, each with its limits. Scenes, protocols and the card are editorial.",
        "Një sintezë editoriale e mbështetur në prova, jo kërkim origjinal në terren: dymbëdhjetë burime, nga një lojë në klasë dhe eksperimente laboratori te modele, të dhëna kompanish dhe një rishikim, secili me kufijtë e vet. Skenat, protokollet dhe karta janë të redaksisë.",
        "Eine evidenzgestützte redaktionelle Synthese, keine eigene Feldforschung: zwölf Quellen, von einem Unterrichtsspiel und Laborexperimenten bis zu Modellen, Firmendaten und einer Übersicht, jede mit ihren Grenzen. Szenen, Protokolle und die Karte sind redaktionell."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Games and experiments", "Lojëra dhe eksperimente", "Spiele und Experimente"), p: x("Sterman (1989), 44 players; Croson and Donohue (2006), 44 + 44 students and 20 professionals; Sterman and Dogan (2015).", "Sterman (1989), 44 lojtarë; Croson dhe Donohue (2006), 44 + 44 studentë dhe 20 profesionistë; Sterman dhe Dogan (2015).", "Sterman (1989), 44 Spieler; Croson und Donohue (2006), 44 + 44 Studierende und 20 Fachleute; Sterman und Dogan (2015).") },
          { h: x("Models", "Modele", "Modelle"), p: x("Lee et al. (1997); Metters (1997); Chen et al. (2000); Cachon and Fisher (2000). Assumptions shape results.", "Lee et al. (1997); Metters (1997); Chen et al. (2000); Cachon dhe Fisher (2000). Supozimet i formësojnë rezultatet.", "Lee et al. (1997); Metters (1997); Chen et al. (2000); Cachon und Fisher (2000). Annahmen prägen Ergebnisse.") },
          { h: x("Company data", "Të dhëna kompanish", "Firmendaten"), p: x("Fransoo and Wouters (2000), two chains; Cachon et al. (2007), U.S. industries; Bray and Mendelson (2012), 4,689 firms.", "Fransoo dhe Wouters (2000), dy zinxhirë; Cachon et al. (2007), industri amerikane; Bray dhe Mendelson (2012), 4.689 firma.", "Fransoo und Wouters (2000), zwei Ketten; Cachon et al. (2007), US-Branchen; Bray und Mendelson (2012), 4.689 Firmen.") },
          { h: x("Reviews", "Rishikime", "Übersichten"), p: x("Lee et al. (2004), the authors' own commentary; Wang and Disney (2016).", "Lee et al. (2004), komenti i vetë autorëve; Wang dhe Disney (2016).", "Lee et al. (2004), Kommentar der Autoren selbst; Wang und Disney (2016).") },
        ] },
        { type: "p", text: x(
          "The variance ratio, the pipeline count, the cause-by-cause countermeasures, the shortage rules, the measurement choices, the 30-day review and the Order Signal Card are editorial proposals for local testing, not validated methods or employer procedures. Sterman, Lee et al. (1997) and Croson and Donohue were read in full for the Management Review No. 88; the nine other sources were read in their abstracts, and the source list says so.",
          "Raporti i variancës, numërimi i linjës, kundërmasat sipas shkakut, rregullat e mungesës, zgjedhjet e matjes, rishikimi 30-ditor dhe Karta e sinjalit të porosisë janë propozime të redaksisë për provë vendore, jo metoda të vërtetuara ose procedura të punëdhënësve. Sterman, Lee et al. (1997) dhe Croson e Donohue u lexuan të plotë për Management Review nr. 88; nëntë burimet e tjera u lexuan në abstraktet e tyre, dhe lista e burimeve e thotë.",
          "Das Varianzverhältnis, die Pipelinezählung, die Gegenmaßnahmen je Ursache, die Mangelregeln, die Messentscheidungen, die 30-Tage-Prüfung und die Karte des Bestellsignals sind redaktionelle Vorschläge zur lokalen Erprobung, keine validierten Methoden oder Verfahren eines Arbeitgebers. Sterman, Lee et al. (1997) und Croson und Donohue wurden für die Management Review Nr. 88 vollständig gelesen; die neun übrigen Quellen in ihren Abstracts, und die Quellenliste sagt es.") },
      ],
      note: x(
        "Every source is cited on the next page; the nine new records were checked against the publishers' metadata and their abstracts.",
        "Çdo burim citohet në faqen tjetër; nëntë regjistrimet e reja u kontrolluan kundrejt të dhënave të botuesve dhe abstrakteve të tyre.",
        "Jede Quelle wird auf der nächsten Seite genannt; die neun neuen Einträge wurden mit den Verlagsdaten und ihren Abstracts abgeglichen."),
      source: ["bullwhip-sterman-1989", "bullwhip-lee-1997", "bullwhip-metters-1997", "bullwhip-chen-2000", "bullwhip-cachon-fisher-2000", "bullwhip-fransoo-wouters-2000", "bullwhip-lee-2004", "bullwhip-croson-2006", "bullwhip-cachon-2007", "bullwhip-bray-mendelson-2012", "bullwhip-sterman-dogan-2015", "bullwhip-wang-disney-2016"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
