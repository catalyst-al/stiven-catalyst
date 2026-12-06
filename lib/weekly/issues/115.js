// Management Review, No. 115: Order picking, where the warehouse time goes: the share of travel in picking time,
// routing, layout, batching and zoning, and what a team leader can measure and change. Block: Operations. Facts and
// their sources: docs/revista/management-review-nr-115.md. De Koster, Le-Duc & Roodbergen (2007, the publisher's PDF
// on the EUR portal), Dekker et al. (2004, Interfaces, the journal pages on the EUR portal; the ERIM working paper of
// 2002 was read beside it) and Roodbergen & de Koster (2001, EJOR, body pp. 32–41; the proofs of Appendices A–B were
// not checked line by line) were read in full. Tompkins et al. (2003), Petersen (1997), Hall (1993) and the other
// studies the review cites were not read: their figures appear only as the review reports them, and the pages say so.
// Roodbergen & de Koster (2001, IJPR) and Grosse, Glock & Neumann (2017) did not open in full and are not used.
// Little's law is No. 58, inventory accuracy No. 68, value stream mapping No. 56 and Volume 2 of the treatise, the
// ABC analysis the tool Inventory ABC: not repeated. The wholesaler of the case is not named in the text.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 115,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Order picking:", "Mbledhja e porosive:", "Kommissionierung:"), x("where the warehouse time goes", "ku shkon koha në magazinë", "wohin die Zeit im Lager geht")],
  sub: x(
    "A wholesaler whose pickers walked 31% less and saved 4% of the time, five ways round the aisles, a middle aisle, batches and zones, where the 50% for travel comes from, and a card for timing a picker.",
    "Një shitës me shumicë, mbledhësit e të cilit ecën 31% më pak dhe kursyen 4% të kohës, pesë mënyra për të kaluar korridoret, një korridor në mes, grupe dhe zona, nga vjen 50%-shi i ecjes, dhe një kartë për të matur një mbledhës.",
    "Ein Großhändler, dessen Kommissionierer 31 % weniger liefen und 4 % der Zeit sparten, fünf Wege durch die Gänge, ein Mittelgang, Bündel und Zonen, woher die 50 % für das Gehen stammen, und eine Karte zum Messen."),
  seo: x(
    "Order picking time: how much is travel, routing methods from S-shape to optimal, a middle aisle, batching and zoning, a case with real figures, and a card.",
    "Koha e mbledhjes së porosive: sa është ecja, metodat e rrugës nga forma S te optimalja, korridori në mes, grupimi dhe zonat, një rast me shifra, dhe një kartë.",
    "Kommissionierzeit: wie viel davon Gehen ist, Wegstrategien von S-Form bis optimal, ein Mittelgang, Bündelung und Zonen, ein Fall mit Zahlen und eine Karte."),
  feature: x(
    "Textbooks say walking takes about half of an order picker's time, so a shorter route should save a lot. At a Dutch wholesaler of tools and garden equipment, researchers from Rotterdam cut the average route per order by 31% with a new routing and storage plan. The time per order fell by 4%. Issue 115 shows why, what the routing methods do, when a middle aisle and batches pay, where the 50% comes from, and ends with a card for timing the work.",
    "Tekstet thonë se ecja merr rreth gjysmën e kohës së mbledhësit, ndaj një rrugë më e shkurtër duhet të kursejë shumë. Te një shitës holandez me shumicë veglash dhe pajisjesh kopshti, kërkues nga Roterdami e shkurtuan rrugën mesatare për porosi me 31%, me një plan të ri rruge dhe vendosjeje. Koha për porosi ra me 4%. Numri 115 tregon pse, çfarë bëjnë metodat e rrugës, kur paguajnë një korridor në mes dhe grupimi, nga vjen 50%-shi, dhe mbyllet me një kartë për të matur punën.",
    "Lehrbücher sagen, Gehen koste etwa die Hälfte der Zeit eines Kommissionierers, ein kürzerer Weg müsste also viel sparen. Bei einem niederländischen Großhändler für Werkzeug und Gartengeräte verkürzten Forschende aus Rotterdam den mittleren Weg je Auftrag mit neuer Wege- und Lagerplatzstrategie um 31 %. Die Zeit je Auftrag sank um 4 %. Ausgabe 115 zeigt, warum, was Wegstrategien tun, wann Mittelgang und Bündel sich lohnen, woher die 50 % stammen, und endet mit einer Karte zum Messen."),
  figure: { n: pc(4), by: "Dekker et al., 2004", t: x(
    "was the drop in time per order after the average route of a wholesaler's pickers was cut by 31%: 1,514 seconds before, 1,454 after.",
    "ishte rënia e kohës për porosi pasi rruga mesatare e mbledhësve të një shitësi me shumicë u shkurtua me 31%: 1.514 sekonda më parë, 1.454 pas.",
    "betrug der Rückgang der Zeit je Auftrag, nachdem der mittlere Weg der Kommissionierer eines Großhändlers um 31 % kürzer wurde: 1.514 Sekunden vorher, 1.454 danach.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("31% less walking, 4% less time", "31% më pak ecje, 4% më pak kohë", "31 % weniger Weg, 4 % weniger Zeit") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("A middle aisle, batches, zones", "Një korridor në mes, grupe, zona", "Mittelgang, Bündel, Zonen") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Timing a picker", "Matja e një mbledhësi", "Einen Kommissionierer messen") },
  ],
  sources: ["picking-dekoster-2007", "picking-dekker-2004", "picking-roodbergen-2001"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Picking is the most labour-intensive work in most warehouses, and the advice is always the same: walk less. This issue asks how much of the time is really walking, and what else a team leader should look at before redrawing the routes.",
        "Mbledhja e porosive është puna që kërkon më shumë krah në shumicën e magazinave, dhe këshilla është gjithmonë e njëjta: ec më pak. Ky numër pyet sa nga koha është vërtet ecje, dhe çfarë tjetër duhet të shohë një drejtues ekipi para se të rivizatojë rrugët.",
        "Kommissionieren ist in den meisten Lagern die arbeitsintensivste Tätigkeit, und der Rat lautet immer gleich: weniger laufen. Diese Ausgabe fragt, wie viel der Zeit wirklich Gehen ist und worauf eine Teamleitung noch schauen sollte, bevor sie die Wege neu zeichnet."),
      body: x(
        "A wholesaler cut its pickers' routes by almost a third and saved 4% of the time per order: the rest of the time was the work at the shelf. Five routing methods show how much a route can change without new racks. A middle aisle, batches and zones change the walk further. The figure of 50% for travel is traced to where it comes from. A card for timing one picker closes the issue.",
        "Një shitës me shumicë i shkurtoi rrugët e mbledhësve me gati një të tretën dhe kurseu 4% të kohës për porosi: pjesa tjetër e kohës ishte puna te rafti. Pesë metoda rruge tregojnë sa mund të ndryshojë një rrugë pa rafte të reja. Një korridor në mes, grupet dhe zonat e ndryshojnë ecjen edhe më. Shifra 50% për ecjen ndiqet deri te burimi. Një kartë për të matur një mbledhës e mbyll numrin.",
        "Ein Großhändler verkürzte die Wege seiner Kommissionierer um fast ein Drittel und sparte 4 % der Zeit je Auftrag: Der Rest war die Arbeit am Regal. Fünf Wegstrategien zeigen, wie stark sich ein Weg ohne neue Regale ändert. Ein Mittelgang, Bündel und Zonen ändern das Gehen weiter. Die 50 % für das Gehen werden bis zur Quelle verfolgt. Eine Karte zum Messen eines Kommissionierers schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("31% less walking,", "31% më pak ecje,", "31 % weniger Weg,"), x("4% less time", "4% më pak kohë", "4 % weniger Zeit")],
      lead: x(
        "In 2001 a Dutch wholesaler of tools, hardware and garden equipment asked researchers from Erasmus University to look at its picking routes. Its pickers worked through 17,000 regular products over two floors, with breakable items to be picked last.",
        "Më 2001 një shitës holandez me shumicë veglash, hekurishtesh dhe pajisjesh kopshti u kërkoi kërkuesve të Universitetit Erasmus të shihnin rrugët e mbledhjes. Mbledhësit punonin me 17.000 artikuj të rregullt në dy kate, dhe artikujt që thyhen duhej të merreshin të fundit.",
        "2001 bat ein niederländischer Großhändler für Werkzeug, Eisenwaren und Gartengeräte Forschende der Erasmus-Universität, seine Kommissionierwege zu prüfen. Die Kommissionierer arbeiteten mit 17.000 regulären Artikeln auf zwei Ebenen, zerbrechliche Ware zuletzt."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pc(31), t: x("shorter average route per order: 194 metres down to 135, with a new route and a new ABC layout", "më e shkurtër rruga mesatare për porosi: nga 194 metra në 135, me rrugë të re dhe vendosje të re ABC", "kürzerer mittlerer Weg je Auftrag: von 194 auf 135 Meter, mit neuer Wegstrategie und neuer ABC-Belegung") },
          { n: pc(4), t: x("less time per order: 1,514 seconds down to 1,454", "më pak kohë për porosi: nga 1.514 sekonda në 1.454", "weniger Zeit je Auftrag: von 1.514 auf 1.454 Sekunden") },
        ] },
        { type: "p", text: x(
          "The team timed the work: 130 seconds to start an order, 47 seconds per line to read the terminal, find, take, scan and pack, and a walking pace of one metre a second. An order had 25.31 lines on average. Most of the time went on the lines.",
          "Ekipi e mati punën: 130 sekonda për të nisur një porosi, 47 sekonda për rresht për të lexuar terminalin, gjetur, marrë, skanuar dhe paketuar, dhe një ritëm ecjeje prej një metri në sekondë. Një porosi kishte mesatarisht 25,31 rreshta. Pjesa më e madhe e kohës shkonte te rreshtat.",
          "Das Team maß die Arbeit: 130 Sekunden für den Start eines Auftrags, 47 Sekunden je Position zum Lesen am Terminal, Finden, Nehmen, Scannen und Packen, dazu ein Gehtempo von einem Meter pro Sekunde. Ein Auftrag hatte im Schnitt 25,31 Positionen. Die meiste Zeit ging in die Positionen.") },
        { type: "callout", reading: true, text: x(
          "The route was the obvious target, and it was hit. The time was at the shelf, and the firm went after that next: faster scanners, single units, the right box size.",
          "Rruga ishte objektivi i dukshëm, dhe u godit. Koha ishte te rafti, dhe firma shkoi pas saj më pas: skanerë më të shpejtë, njësi të veçanta, madhësia e duhur e kutisë.",
          "Der Weg war das naheliegende Ziel und wurde getroffen. Die Zeit lag am Regal, und dort setzte die Firma danach an: schnellere Scanner, Einzelstücke, die richtige Kartongröße.") },
      ],
      note: x(
        "Dekker et al. (2004), Interfaces: a simulation of 10,000 orders drawn from 1,098 real ones (2001), with times measured on the floor. Pickers fell from 20 to 12–15 by 2002; the authors cannot say how much of that the new routes caused.",
        "Dekker et al. (2004), Interfaces: një simulim me 10.000 porosi të nxjerra nga 1.098 porosi të vërteta (2001), me kohë të matura në vend. Mbledhësit ranë nga 20 në 12–15 deri më 2002; autorët nuk thonë dot sa prej kësaj e shkaktuan rrugët e reja.",
        "Dekker et al. (2004), Interfaces: eine Simulation von 10.000 Aufträgen, gezogen aus 1.098 echten (2001), mit vor Ort gemessenen Zeiten. Die Zahl der Kommissionierer sank bis 2002 von 20 auf 12–15; wie viel davon die neuen Wege bewirkten, können die Autoren nicht sagen."),
      source: ["picking-dekker-2004"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Same racks,", "Të njëjtat rafte,", "Gleiche Regale,"), x("other routes", "rrugë të tjera", "andere Wege")],
      lead: x(
        "Before touching the layout, the researchers ran the same orders through different routing methods on the old storage plan. The firm's own route was the longest. A simple change of rule took 12 to 15% off; the shortest possible route, 22.5%.",
        "Para se të preknin vendosjen, kërkuesit i kaluan të njëjtat porosi nëpër metoda të ndryshme rruge me planin e vjetër të vendosjes. Rruga e vetë firmës ishte më e gjata. Një ndryshim i thjeshtë rregulli hoqi 12 deri në 15%; rruga më e shkurtër e mundshme, 22,5%.",
        "Bevor sie die Belegung anfassten, schickten die Forschenden dieselben Aufträge mit verschiedenen Wegstrategien durch den alten Lagerplan. Der eigene Weg der Firma war der längste. Eine einfache Regeländerung sparte 12 bis 15 %, der kürzestmögliche Weg 22,5 %."),
      blocks: [
        { type: "hbars", max: 200, source: ["picking-dekker-2004"],
          label: x("Average route per order, metres, by routing method, old storage plan (2001 data)", "Rruga mesatare për porosi, metra, sipas metodës së rrugës, plani i vjetër i vendosjes (të dhëna 2001)", "Mittlerer Weg je Auftrag, Meter, nach Wegstrategie, alter Lagerplan (Daten 2001)"),
          items: [
            { k: x("The firm's own route", "Rruga e vetë firmës", "Eigener Weg der Firma"), v: 194.29, n: dec("194.3"), alert: true },
            { k: x("S-shape", "Forma S", "S-Form"), v: 183.93, n: dec("183.9") },
            { k: x("Midpoint", "Mesi i korridorit", "Mittelpunkt"), v: 164.26, n: dec("164.3") },
            { k: x("Largest gap", "Boshllëku më i madh", "Größte Lücke"), v: 163.43, n: dec("163.4") },
            { k: x("Shortest possible", "Më e shkurtra e mundshme", "Kürzestmöglich"), v: 150.54, n: dec("150.5") },
          ] },
        { type: "p", text: x(
          "With a new ABC layout tuned to the route, the best practical pair came to 134.7 metres; the shortest possible route would have saved only 6% more. The firm chose the method closest to its old habit, at 137.6 metres. On the measured times, the walk had been about 13% of an order.",
          "Me një vendosje të re ABC të përshtatur me rrugën, çifti më i mirë praktik arriti 134,7 metra; rruga më e shkurtër e mundshme do të kishte kursyer vetëm 6% më shumë. Firma zgjodhi metodën më afër zakonit të vjetër, me 137,6 metra. Sipas kohëve të matura, ecja kishte qenë rreth 13% e një porosie.",
          "Mit einer neuen, auf den Weg abgestimmten ABC-Belegung kam das beste praktikable Paar auf 134,7 Meter; der kürzestmögliche Weg hätte nur 6 % mehr gespart. Die Firma wählte die Methode, die der alten Gewohnheit am nächsten kam, mit 137,6 Metern. Nach den gemessenen Zeiten war das Gehen etwa 13 % eines Auftrags.") },
        { type: "callout", reading: true, text: x(
          "Most of the gain came from a simple rule and a sensible layout, not from the perfect route. The last metres were the dearest.",
          "Pjesa më e madhe e fitimit erdhi nga një rregull i thjeshtë dhe një vendosje e arsyeshme, jo nga rruga e përsosur. Metrat e fundit ishin më të shtrenjtët.",
          "Der größte Teil des Gewinns kam von einer einfachen Regel und einer vernünftigen Belegung, nicht vom perfekten Weg. Die letzten Meter waren die teuersten.") },
      ],
      note: x(
        "Dekker et al. (2004), tables 2 and 4. The 13% is the editors' sum from the paper's own figures: 194 seconds of walking out of 1,514 per order; picking the 25.31 lines took about 79%, starting the order 9%. The combined method (169.8 m) is left out of the chart.",
        "Dekker et al. (2004), tabelat 2 dhe 4. 13%-shi është llogaria e redaksisë nga shifrat e vetë artikullit: 194 sekonda ecje nga 1.514 për porosi; mbledhja e 25,31 rreshtave mori rreth 79%, nisja e porosisë 9%. Metoda e kombinuar (169,8 m) nuk është në grafik.",
        "Dekker et al. (2004), Tabellen 2 und 4. Die 13 % sind eine Rechnung der Redaktion aus den Zahlen des Aufsatzes: 194 Sekunden Gehen von 1.514 je Auftrag; das Kommissionieren der 25,31 Positionen dauerte etwa 79 %, der Auftragsstart 9 %. Die kombinierte Methode (169,8 m) fehlt im Diagramm."),
      source: ["picking-dekker-2004"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Five ways", "Pesë mënyra", "Fünf Wege"), x("round the aisles", "për të kaluar korridoret", "durch die Gänge")],
      lead: x(
        "Routing a picker is a version of the travelling salesman problem: visit every location on the list, return to the start, walk as little as possible. For the simplest layout an exact method exists. In practice warehouses mostly use rules of thumb.",
        "Rruga e një mbledhësi është një version i problemit të tregtarit shëtitës: viziton çdo vend në listë, kthehet në nisje, ecën sa më pak. Për vendosjen më të thjeshtë ekziston një metodë e saktë. Në praktikë magazinat përdorin kryesisht rregulla të thjeshta.",
        "Die Wegplanung eines Kommissionierers ist eine Form des Problems des Handlungsreisenden: jeden Platz der Liste besuchen, zum Start zurück, so wenig wie möglich gehen. Für das einfachste Layout gibt es ein exaktes Verfahren. In der Praxis nutzen Lager meist Faustregeln."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("S-shape", "Forma S", "S-Form"), p: x("walk every aisle with a pick from end to end; skip the empty ones", "kalo çdo korridor me artikull nga një skaj në tjetrin; anashkalo bosh", "jeden Gang mit Pick ganz durchlaufen; leere auslassen") },
          { h: x("Return", "Kthimi", "Stichgang"), p: x("enter and leave each aisle from the same end", "hyr e dil në çdo korridor nga i njëjti skaj", "jeden Gang vom selben Ende betreten und verlassen") },
          { h: x("Midpoint", "Mesi", "Mittelpunkt"), p: x("front half from the front, back half from the back", "gjysma e parë nga përpara, e dyta nga prapa", "vordere Hälfte von vorn, hintere von hinten") },
          { h: x("Largest gap", "Boshllëku më i madh", "Größte Lücke"), p: x("go in as far as the biggest empty stretch, then turn", "hyr deri te pjesa më e gjatë pa artikuj, pastaj kthehu", "bis zum längsten leeren Abschnitt hinein, dann umkehren") },
          { h: x("Optimal", "Optimalja", "Optimal"), p: x("the shortest route, computed; may look illogical on the floor", "rruga më e shkurtër, e llogaritur; mund të duket e palogjikshme", "der kürzeste Weg, berechnet; wirkt vor Ort mitunter unlogisch") },
        ] },
        { type: "p", text: x(
          "The review says why the optimum is rarely used: there is no algorithm for every layout, pickers leave routes that seem illogical, and it ignores congestion. As it reports, the best rule of thumb was about 5% above the optimum in one comparison; largest gap beat S-shape below about four picks per aisle.",
          "Rishikimi thotë pse optimalja përdoret rrallë: nuk ka algoritëm për çdo vendosje, mbledhësit i braktisin rrugët që duken të palogjikshme, dhe ajo nuk sheh ngarkesën në korridore. Siç raporton, rregulli më i mirë doli rreth 5% mbi optimalen në një krahasim; boshllëku më i madh e mundi formën S nën rreth katër artikuj për korridor.",
          "Die Übersicht nennt, warum das Optimum selten genutzt wird: Nicht für jedes Layout gibt es einen Algorithmus, unlogisch wirkende Wege werden verlassen, Stau bleibt unberücksichtigt. Die beste Faustregel lag laut Übersicht in einem Vergleich etwa 5 % über dem Optimum; die größte Lücke schlug die S-Form unter etwa vier Picks je Gang.") },
      ],
      note: x(
        "De Koster, Le-Duc & Roodbergen (2007), a review of about 140 papers; the rows shorten its section on routing. The 5% is Petersen's (1997), the four picks Hall's (1993), both as the review reports them; the editors did not read them. They assume a simple block of parallel aisles.",
        "De Koster, Le-Duc & Roodbergen (2007), një rishikim i rreth 140 punimeve; rreshtat shkurtojnë seksionin e tij për rrugën. 5%-shi është i Petersen-it (1997), katër artikujt të Hall-it (1993), të dy siç i raporton rishikimi; redaksia nuk i lexoi. Ato supozojnë një bllok të thjeshtë korridoresh paralele.",
        "De Koster, Le-Duc & Roodbergen (2007), eine Übersicht über rund 140 Arbeiten; die Zeilen kürzen ihren Abschnitt zur Wegplanung. Die 5 % stammen von Petersen (1997), die vier Picks von Hall (1993), beide wie die Übersicht sie wiedergibt; die Redaktion hat sie nicht gelesen. Sie gelten für einen einfachen Block paralleler Gänge."),
      source: ["picking-dekoster-2007"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("A middle aisle,", "Një korridor në mes,", "Mittelgang,"), x("batches, zones", "grupe, zona", "Bündel, Zonen")],
      lead: x(
        "Kees Jan Roodbergen and René de Koster simulated 10,000 orders of 30 items in a shelf area with 450 metres of aisles, each layout with its best number of aisles. A cross aisle halfway along gave pickers more ways to turn.",
        "Kees Jan Roodbergen dhe René de Koster simuluan 10.000 porosi me nga 30 artikuj në një zonë raftesh me 450 metra korridore, çdo vendosje me numrin e saj më të mirë të korridoreve. Një korridor tërthor në mes u dha mbledhësve më shumë mënyra për t'u kthyer.",
        "Kees Jan Roodbergen und René de Koster simulierten 10.000 Aufträge mit je 30 Artikeln in einem Fachbodenbereich mit 450 Metern Gängen, jedes Layout mit seiner besten Ganganzahl. Ein Quergang auf halber Länge gab den Kommissionierern mehr Wege zum Wenden."),
      blocks: [
        { type: "columns", max: 700, height: 104, source: ["picking-roodbergen-2001"],
          label: x("Average travel time per order of 30 items, seconds, best layout of each kind (2001)", "Koha mesatare e ecjes për porosi me 30 artikuj, sekonda, vendosja më e mirë e secilit lloj (2001)", "Mittlere Wegzeit je Auftrag mit 30 Artikeln, Sekunden, bestes Layout jeder Art (2001)"),
          items: [
            { k: x("No middle aisle", "Pa korridor në mes", "Ohne Mittelgang"), v: 630, n: x("630", "630", "630") },
            { k: x("With a middle aisle", "Me korridor në mes", "Mit Mittelgang"), v: 527, n: x("527", "527", "527"), alert: true },
          ] },
        { type: "p", text: x(
          "With 70 metres of aisles, the middle aisle helped only for 3 to 22 items: on long lists pickers walk every aisle anyway. Batching small orders into one tour cuts travel; even simple rules beat first come, first served, the review reports. Zones shrink each picker's area but split orders that must be joined again.",
          "Me 70 metra korridore, korridori në mes ndihmoi vetëm për 3 deri në 22 artikuj: me lista të gjata mbledhësit kalojnë gjithsesi çdo korridor. Grupimi i porosive të vogla në një rrugë e ul ecjen; edhe rregullat e thjeshta e mundin “kush vjen i pari”, raporton rishikimi. Zonat ia ngushtojnë secilit hapësirën, por i ndajnë porositë, që duhen bashkuar prapë.",
          "Bei 70 Metern Gängen half der Mittelgang nur bei 3 bis 22 Artikeln: Bei langen Listen läuft man ohnehin jeden Gang. Kleine Aufträge zu einer Tour zu bündeln senkt das Gehen; schon einfache Regeln schlagen laut Übersicht „wer zuerst kommt“. Zonen verkleinern die Fläche je Person, teilen aber Aufträge, die wieder zusammenmüssen.") },
        { type: "callout", reading: true, text: x(
          "Each lever has its range. A middle aisle, a batch or a zone pays for some list sizes and costs for others: the length of the pick list decides first.",
          "Çdo levë ka fushën e saj. Një korridor në mes, një grup ose një zonë paguan për disa gjatësi liste dhe kushton për të tjera: gjatësia e listës vendos e para.",
          "Jeder Hebel hat seinen Bereich. Ein Mittelgang, ein Bündel oder eine Zone lohnt sich bei manchen Listenlängen und kostet bei anderen: Zuerst entscheidet die Länge der Pickliste.") },
      ],
      note: x(
        "Roodbergen & de Koster (2001), EJOR: random storage, depot at the head of the first aisle, 2.5 m between aisles, 0.6 m/s, shortest routes. Batching and zoning: De Koster et al. (2007), citing De Koster et al. (1999), which the editors did not read; zone imbalance slows the whole flow.",
        "Roodbergen & de Koster (2001), EJOR: vendosje e rastësishme, pika e nisjes në krye të korridorit të parë, 2,5 m mes korridoreve, 0,6 m/s, rrugët më të shkurtra. Grupimi dhe zonat: De Koster et al. (2007), që citon De Koster et al. (1999), të cilin redaksia nuk e lexoi; zonat e pabarazuara e ngadalësojnë gjithë rrjedhën.",
        "Roodbergen & de Koster (2001), EJOR: chaotische Lagerung, Basis am Kopf des ersten Gangs, 2,5 m Gangabstand, 0,6 m/s, kürzeste Wege. Bündelung und Zonen: De Koster et al. (2007) mit Verweis auf De Koster et al. (1999), den die Redaktion nicht las; ungleich ausgelastete Zonen bremsen den ganzen Fluss."),
      source: ["picking-roodbergen-2001", "picking-dekoster-2007"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("The 50%", "50%-shi", "Die 50 %"), x("and your own split", "dhe ndarja jote", "und die eigene Aufteilung")],
      lead: x(
        "The review shows a typical split of a picker's time, with travel at half. It takes the chart from a facilities planning textbook by Tompkins and colleagues, and adds that case studies have found other activities taking a large part too.",
        "Rishikimi tregon një ndarje tipike të kohës së mbledhësit, me ecjen te gjysma. Grafikun e merr nga një tekst për planifikimin e objekteve nga Tompkins dhe kolegët, dhe shton se studime rastesh kanë gjetur që edhe punë të tjera zënë një pjesë të madhe.",
        "Die Übersicht zeigt eine typische Aufteilung der Zeit eines Kommissionierers, das Gehen bei der Hälfte. Das Diagramm stammt aus einem Lehrbuch zur Anlagenplanung von Tompkins und Kollegen; Fallstudien, fügt sie hinzu, fanden auch andere Tätigkeiten mit großem Anteil."),
      blocks: [
        { type: "hbars", max: 60, source: ["picking-dekoster-2007"],
          label: x("Typical split of an order picker's time, %, as the review reports it, citing Tompkins et al. (2003)", "Ndarja tipike e kohës së mbledhësit, %, siç e raporton rishikimi, sipas Tompkins et al. (2003)", "Typische Aufteilung der Zeit eines Kommissionierers, %, wie die Übersicht sie zitiert, nach Tompkins et al. (2003)"),
          items: [
            { k: x("Travel", "Ecja", "Gehen"), v: 50, n: pc(50), alert: true },
            { k: x("Search", "Kërkimi", "Suchen"), v: 20, n: pc(20) },
            { k: x("Pick", "Marrja", "Greifen"), v: 15, n: pc(15) },
            { k: x("Setup", "Përgatitja", "Rüsten"), v: 10, n: pc(10) },
          ] },
        { type: "rows", compact: true, items: [
          { h: x("Per order", "Për porosi", "Je Auftrag"), p: x("seconds to start: list, cart, boxes", "sekondat e nisjes: lista, karroca, kutitë", "Sekunden bis zum Start: Liste, Wagen, Kartons") },
          { h: x("Per line", "Për rresht", "Je Position"), p: x("seconds to read, find, take, scan, pack", "sekondat për të lexuar, gjetur, marrë, skanuar, paketuar", "Sekunden zum Lesen, Finden, Nehmen, Scannen, Packen") },
          { h: x("Per metre", "Për metër", "Je Meter"), p: x("metres per order and the walking pace, with or without the cart", "metrat për porosi dhe ritmi i ecjes, me ose pa karrocë", "Meter je Auftrag und Gehtempo, mit oder ohne Wagen") },
        ] },
      ],
      note: x(
        "De Koster et al. (2007), fig. 4; the 5% for other work is left out of the bars. The editors did not read Tompkins et al. (2003), which the review cites without saying how the split was measured. The rows follow how Dekker et al. (2004) timed one warehouse; their walk was faster than usual, partly without carts.",
        "De Koster et al. (2007), fig. 4; 5%-shi për punë të tjera nuk është te shiritat. Redaksia nuk e lexoi Tompkins et al. (2003), që rishikimi e citon pa thënë si u mat ndarja. Rreshtat ndjekin mënyrën si Dekker et al. (2004) matën një magazinë; ecja e tyre ishte më e shpejtë se zakonisht, pjesërisht pa karrocë.",
        "De Koster et al. (2007), Abb. 4; die 5 % für Sonstiges fehlen in den Balken. Tompkins et al. (2003), von der Übersicht ohne Angabe zur Messung zitiert, hat die Redaktion nicht gelesen. Die Zeilen folgen der Messung von Dekker et al. (2004) in einem Lager; dort ging man schneller als üblich, teils ohne Wagen."),
      source: ["picking-dekoster-2007", "picking-dekker-2004"],
    },
    {
      id: "tool", tool: "/tools/time-study/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Timing a picker", "Matja e një mbledhësi", "Einen Kommissionierer"), x("before changing the route", "para se të ndryshosh rrugën", "messen, bevor der Weg sich ändert")],
      lead: x(
        "Before a new route or layout, time one picker over a few orders and split the time. The Time Study tool takes the elements cycle by cycle, gives each a standard time and lets you mark walking and searching as waste.",
        "Para një rruge ose vendosjeje të re, mat një mbledhës për disa porosi dhe ndaje kohën. Mjeti Time Study i merr elementet cikël pas cikli, i jep secilit një kohë standarde dhe të lejon ta shënosh ecjen dhe kërkimin si humbje.",
        "Vor einem neuen Weg oder Layout einen Kommissionierer über einige Aufträge messen und die Zeit aufteilen. Das Werkzeug Time Study erfasst die Elemente Zyklus für Zyklus, gibt jedem eine Standardzeit und lässt Gehen und Suchen als Verschwendung markieren."),
      blocks: [
        { type: "form", items: [
          { h: x("The orders", "Porositë", "Die Aufträge"), hint: x("how many, how many lines each; a normal hour, not the peak", "sa, sa rreshta secila; një orë normale, jo kulmi", "wie viele, wie viele Positionen; eine normale Stunde, nicht die Spitze") },
          { h: x("Start", "Nisja", "Start"), hint: x("seconds from the list to the first step into the aisle", "sekondat nga lista te hapi i parë në korridor", "Sekunden von der Liste bis zum ersten Schritt in den Gang") },
          { h: x("Each line", "Çdo rresht", "Jede Position"), hint: x("search, take, scan, pack: which part is longest", "kërkim, marrje, skanim, paketim: cila pjesë zgjat më shumë", "Suchen, Nehmen, Scannen, Packen: welcher Teil dauert am längsten") },
          { h: x("The walk", "Ecja", "Das Gehen"), hint: x("seconds walking and the route actually taken, not the planned one", "sekondat e ecjes dhe rruga që u ndoq vërtet, jo ajo e planifikuar", "Sekunden Gehen und der tatsächliche Weg, nicht der geplante") },
          { h: x("The split", "Ndarja", "Die Aufteilung"), hint: x("start, lines, walk as % of the order; compare with the 50%", "nisja, rreshtat, ecja si % e porosisë; krahaso me 50%-shin", "Start, Positionen, Gehen in % des Auftrags; mit den 50 % vergleichen") },
          { h: x("The first change", "Ndryshimi i parë", "Die erste Änderung"), hint: x("aimed at the biggest share, with its owner and a date to time again", "drejt pjesës më të madhe, me përgjegjësin dhe një datë për ta matur prapë", "am größten Anteil, mit Verantwortlichem und Termin für die nächste Messung") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on how Dekker et al. (2004) timed one warehouse and on the review's warning that travel is often, not always, the largest part. It has not been tested. Walking paths in metres can be drawn with the Spaghetti Diagram tool.",
        "Karta është propozim i redaksisë, i ndërtuar mbi mënyrën si Dekker et al. (2004) matën një magazinë dhe mbi paralajmërimin e rishikimit se ecja është shpesh, jo gjithmonë, pjesa më e madhe. Nuk është provuar. Rrugët në metra mund të vizatohen me mjetin Spaghetti Diagram.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf die Messung von Dekker et al. (2004) in einem Lager und auf den Hinweis der Übersicht, dass Gehen oft, nicht immer, der größte Anteil ist. Sie ist nicht geprüft. Laufwege in Metern lassen sich mit dem Werkzeug Spaghetti Diagram zeichnen."),
      source: ["picking-dekker-2004", "picking-dekoster-2007"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
