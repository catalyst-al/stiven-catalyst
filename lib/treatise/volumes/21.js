// Operational treatise, Volume 21: The machine that stops, where equipment time goes and how to stop a machine safely.
// Block: Operations. Facts and their sources: docs/revista/traktati-operacional.md. The research is equipment time,
// reliability and the control of hazardous energy: Hedman et al. (2016) and Bengtsson et al. (2022) (read in full for
// the Management Review No. 48), with Ljungberg (1998), Ylipää et al. (2017) and Muchiri & Pintelon (2008) as No. 48
// read them; Nowlan & Heap (1978) and NASA (2008) (read in full for No. 105); OSHA 1910.147, HSE L22, the BetrSichV,
// EU-OSHA (2010) and Parker et al. (2016) (read in full for No. 150); with Bulzacchelli et al. (2007, 2008) and Hobbs &
// Williamson (2002, 2003), checked at their DOI and read in their abstracts. There is no PDF of the author for this
// volume: it was written for the site in the three languages, on the plan of the volumes before it. Six chapters in the
// three layers; four charts, all sourced. Every scene is constructed and says so; no figures of any employer are used.
import { x } from "../common.js";

export default {
  number: 21,
  numeral: "XXI",
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The machine that stops:", "Makina që ndalet:", "Die Maschine, die stillsteht:"), x("where equipment time goes and how to stop a machine safely", "ku shkon koha e pajisjeve dhe si ndalet një makinë në mënyrë të sigurt", "wohin die Anlagenzeit geht und wie man eine Maschine sicher anhält")],
  sub: x(
    "Six chapters on equipment effectiveness, the losses nobody records, how parts fail, repairs that cause failures, the jam and the lock that has to stick.",
    "Gjashtë kapituj për efektivitetin e pajisjeve, humbjet që nuk i regjistron askush, si prishen pjesët, riparimet që shkaktojnë prishje, bllokimin dhe dryrin që duhet të zërë vend.",
    "Sechs Kapitel über Anlageneffektivität, Verluste, die niemand erfasst, wie Teile ausfallen, Reparaturen, die Ausfälle verursachen, den Stau und das Schloss, das sich durchsetzen muss."),
  seo: x(
    "The machine that stops, an operational treatise: OEE, hidden losses, reliability-centred maintenance and lockout when a machine jams.",
    "Makina që ndalet, traktat operacional: OEE, humbjet e fshehura, mirëmbajtja e bazuar te besueshmëria dhe bllokimi me dryn kur makina ngec.",
    "Die Maschine, die stillsteht, operativer Traktat: OEE, verborgene Verluste, zuverlässigkeitsorientierte Instandhaltung und Freischalten bei Störungen."),
  feature: x(
    "Volume 21 asks where the time of a machine goes, and what happens when someone has to reach into it. Its six chapters move from a sorter that reported 85 per cent, a list of stops nobody had classified, a replacement plan, a conveyor that failed after its service, a jam at the end of a shift and a lockout procedure that existed only on paper, to Nakajima's measure, Hedman, Ljungberg, Ylipää, Bengtsson, Nowlan and Heap, NASA, Hobbs and Williamson, OSHA, the HSE, the German BetrSichV, EU-OSHA, Bulzacchelli and Parker, and end with the Machine Stop Card and a 30-day review.",
    "Vëllimi 21 pyet ku shkon koha e një makine, dhe çfarë ndodh kur dikush duhet të fusë dorën brenda saj. Gjashtë kapitujt e tij shkojnë nga një sortues që raportonte 85 për qind, një listë ndalesash që nuk i kishte klasifikuar askush, një plan zëvendësimesh, një transportier që u prish pas servisit, një bllokim në fund të turnit dhe një procedurë bllokimi që ekzistonte vetëm në letër, te masa e Nakajima-s, Hedman, Ljungberg, Ylipää, Bengtsson, Nowlan dhe Heap, NASA, Hobbs dhe Williamson, OSHA, HSE, BetrSichV gjermane, EU-OSHA, Bulzacchelli dhe Parker, dhe mbyllen me Kartën e ndalimit të makinës dhe një rishikim 30-ditor.",
    "Band 21 fragt, wohin die Zeit einer Maschine geht und was geschieht, wenn jemand hineingreifen muss. Seine sechs Kapitel führen von einem Sorter, der 85 Prozent meldete, einer Liste von Stopps, die niemand zugeordnet hatte, einem Austauschplan, einem Förderband, das nach seiner Wartung ausfiel, einem Stau am Schichtende und einem Freischaltverfahren, das nur auf Papier bestand, zu Nakajimas Kennzahl, Hedman, Ljungberg, Ylipää, Bengtsson, Nowlan und Heap, der NASA, Hobbs und Williamson, OSHA, der HSE, der deutschen BetrSichV, EU-OSHA, Bulzacchelli und Parker und enden mit der Karte des Maschinenstopps und einer 30-Tage-Prüfung."),
  figure: { n: x("58.8%", "58,8%", "58,8 %"), by: x("Bulzacchelli et al. 2008, US manufacturing, 1984–1997", "Bulzacchelli et al. 2008, industria prodhuese e SHBA-së, 1984–1997", "Bulzacchelli et al. 2008, verarbeitendes Gewerbe der USA, 1984–1997"), t: x(
    "at least: in the fatal lockout-related incidents reviewed, lockout was not even attempted in at least 58.8 per cent.",
    "të paktën: te ngjarjet vdekjeprurëse të lidhura me bllokimin që u shqyrtuan, bllokimi nuk u provua as në të paktën 58,8 për qind.",
    "mindestens: Bei den untersuchten tödlichen Unfällen mit Bezug zum Freischalten wurde es in mindestens 58,8 Prozent nicht einmal versucht.") },
  teasers: [
    { page: "v-scene", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The jam at the end of the shift", "Bllokimi në fund të turnit", "Der Stau am Schichtende") },
    { page: "iii-concept", kicker: x("The evidence", "Prova", "Der Beleg"),
      title: x("Why most parts do not wear out", "Pse shumica e pjesëve nuk konsumohen", "Warum die meisten Teile nicht verschleißen") },
    { page: "tool", kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: x("The Machine Stop Card", "Karta e ndalimit të makinës", "Die Karte des Maschinenstopps") },
  ],
  contract: [
    { h: x("Attention", "Vëmendja", "Aufmerksamkeit"), p: x("Record every stop, not only the long ones.", "Regjistro çdo ndalesë, jo vetëm të gjatat.", "Jeden Stopp erfassen, nicht nur die langen.") },
    { h: x("Readiness", "Gatishmëria", "Bereitschaft"), p: x("Plan maintenance by how things fail, not by habit.", "Planifiko mirëmbajtjen sipas mënyrës si prishen gjërat, jo sipas zakonit.", "Instandhaltung danach planen, wie Dinge ausfallen, nicht nach Gewohnheit.") },
    { h: x("Resilience", "Qëndrueshmëria", "Widerstandskraft"), p: x("No hand in a machine that is not isolated and locked.", "Asnjë dorë në një makinë që nuk është e izoluar dhe e bllokuar me dryn.", "Keine Hand in eine Maschine, die nicht getrennt und abgeschlossen ist.") },
  ],
  sources: ["oee-hedman-2016", "oee-bengtsson-2022", "oee-ljungberg-1998", "oee-ylipaa-2017", "oee-muchiri-pintelon-2008", "rcm-nowlan-heap-1978", "rcm-nasa-2008", "stops-hobbs-2003", "stops-hobbs-2002", "lockout-osha-1910-147", "lockout-hse-l22-2014", "lockout-betrsichv", "lockout-euosha-2010", "stops-bulzacchelli-2008", "stops-bulzacchelli-2007", "lockout-parker-2016"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      title: [x("The machine", "Makina", "Die Maschine,"), x("everyone waits for", "që e presin të gjithë", "auf die alle warten")],
      why: x(
        "When a machine stops, the whole operation waits. The time it loses, and the risk of getting it going again, are rarely measured well.",
        "Kur ndalet një makinë, pret i gjithë operacioni. Koha që humbet, dhe rreziku për ta vënë sërish në punë, rrallë maten mirë.",
        "Wenn eine Maschine steht, wartet der ganze Betrieb. Die verlorene Zeit und das Risiko, sie wieder in Gang zu bringen, werden selten gut gemessen."),
      body: x(
        "Sorters, conveyors, dock levellers, dishwashers, laundry presses, lifts: every operation depends on machines it rarely thinks about until they stop. This volume follows the machine through three questions. First, where does its time go? The common measure, overall equipment effectiveness, promises an answer, but studies of real plants show how much of the loss is never recorded. Second, how do machines fail, and does maintenance prevent it? Half a century ago an airline found that most parts do not wear out on a schedule, and that a repair can bring failures rather than prevent them. Third, what happens when someone must reach into a stopped machine? A large share of fatal accidents at work happen during maintenance, and the rules for isolating energy are clear; the studies show they are often not followed. The volume ends with a card for every stop and a 30-day review.",
        "Sortuesit, transportierët, rampat e ngarkimit, lavastoviljet, presat e lavanderisë, ashensorët: çdo operacion varet nga makina për të cilat rrallë mendon derisa ndalen. Ky vëllim e ndjek makinën përmes tri pyetjeve. E para, ku shkon koha e saj? Masa e zakonshme, efektiviteti i përgjithshëm i pajisjeve, premton një përgjigje, por studimet në fabrika reale tregojnë sa nga humbja nuk regjistrohet kurrë. E dyta, si prishen makinat, dhe a e parandalon mirëmbajtja? Gjysmë shekulli më parë një linjë ajrore zbuloi se shumica e pjesëve nuk konsumohen sipas një orari, dhe se një riparim mund të sjellë prishje në vend që t'i parandalojë. E treta, çfarë ndodh kur dikush duhet të fusë dorën në një makinë të ndalur? Një pjesë e madhe e aksidenteve vdekjeprurëse në punë ndodhin gjatë mirëmbajtjes, dhe rregullat për izolimin e energjisë janë të qarta; studimet tregojnë se shpesh nuk zbatohen. Vëllimi mbyllet me një kartë për çdo ndalesë dhe një rishikim 30-ditor.",
        "Sorter, Förderbänder, Überladebrücken, Spülmaschinen, Wäschepressen, Aufzüge: Jeder Betrieb hängt von Maschinen ab, an die er selten denkt, bis sie stehen. Dieser Band folgt der Maschine durch drei Fragen. Erstens: Wohin geht ihre Zeit? Die gängige Kennzahl, die Gesamtanlageneffektivität, verspricht eine Antwort, doch Studien in realen Werken zeigen, wie viel Verlust nie erfasst wird. Zweitens: Wie fallen Maschinen aus, und verhindert die Instandhaltung das? Vor einem halben Jahrhundert stellte eine Fluggesellschaft fest, dass die meisten Teile nicht nach Fahrplan verschleißen und dass eine Überholung Ausfälle bringen kann, statt sie zu verhindern. Drittens: Was geschieht, wenn jemand in eine stehende Maschine greifen muss? Ein großer Teil der tödlichen Arbeitsunfälle geschieht bei der Instandhaltung, und die Regeln für das Trennen von Energie sind klar; die Studien zeigen, dass sie oft nicht befolgt werden. Der Band endet mit einer Karte für jeden Stopp und einer 30-Tage-Prüfung."),
    },
    { id: "contents", type: "contents" },
    {
      id: "note",
      kicker: x("Editorial method", "Metoda editoriale", "Redaktionelle Methode"),
      title: [x("Narrative, science,", "Rrëfim, shkencë,", "Erzählung, Wissenschaft,"), x("operational protocol", "protokoll operativ", "operatives Protokoll")],
      lead: x(
        "A stopped machine shows that something failed. It does not show why, or what it is safe to do next.",
        "Një makinë e ndalur tregon se diçka dështoi. Nuk tregon pse, as çfarë është e sigurt të bëhet më pas.",
        "Eine stehende Maschine zeigt, dass etwas versagt hat, nicht aber, warum, und was als Nächstes sicher ist."),
      blocks: [
        { type: "p", text: x(
          "Three kinds of evidence are kept apart in this volume. First, the author's confirmed work in last-mile delivery, at hotel front desks and in night audit gives realistic settings: depots with conveyors and sorters, hotels with laundries, kitchens and lifts. It provides no figures of any employer. Second, the evidence comes from studies of equipment in manufacturing, from the reliability programme of an airline and NASA's guide that followed it, from studies of maintenance errors, and from the rules and accident statistics of the United States, Britain, Germany and the European Union. Most of it comes from factories and aviation, not from depots or hotels; the volume says so where it borrows. Third, every scene, protocol and card is editorial: a proposal to test locally, not a validated procedure and not legal advice.",
          "Në këtë vëllim mbahen të ndara tri lloje provash. E para, puna e konfirmuar e autorit në miljen e fundit, në recepsione hotelesh dhe në auditimin e natës jep mjedise të besueshme: depo me transportierë dhe sortues, hotele me lavanderi, kuzhina dhe ashensorë. Nuk jep shifra të asnjë punëdhënësi. E dyta, provat vijnë nga studime për pajisjet në industrinë prodhuese, nga programi i besueshmërisë i një linje ajrore dhe udhëzuesi i NASA-s që e ndoqi, nga studime për gabimet në mirëmbajtje, dhe nga rregullat dhe statistikat e aksidenteve të Shteteve të Bashkuara, Britanisë, Gjermanisë dhe Bashkimit Evropian. Shumica vijnë nga fabrikat dhe aviacioni, jo nga depot ose hotelet; vëllimi e thotë kur huazon. E treta, çdo skenë, protokoll dhe kartë është e redaksisë: propozim për provë vendore, jo procedurë e vërtetuar dhe jo këshillë ligjore.",
          "In diesem Band werden drei Arten von Belegen getrennt. Erstens liefert die bestätigte Arbeit des Autors in der letzten Meile, an Hotelrezeptionen und im Night Audit realistische Umfelder: Depots mit Förderbändern und Sortern, Hotels mit Wäscherei, Küche und Aufzügen. Sie liefert keine Zahlen eines Arbeitgebers. Zweitens stammen die Belege aus Studien über Anlagen in der Fertigung, aus dem Zuverlässigkeitsprogramm einer Fluggesellschaft und dem daran anschließenden Leitfaden der NASA, aus Studien über Instandhaltungsfehler sowie aus Regeln und Unfallstatistiken der USA, Großbritanniens, Deutschlands und der Europäischen Union. Das meiste stammt aus Fabriken und Luftfahrt, nicht aus Depots oder Hotels; der Band sagt es, wo er entlehnt. Drittens ist jede Szene, jedes Protokoll und jede Karte redaktionell: ein Vorschlag zur lokalen Erprobung, kein validiertes Verfahren und keine Rechtsberatung.") },
        { type: "cards", cols: 3, items: [
          { h: x("Fact · career context", "Fakt · sfondi i punës", "Fakt · beruflicher Hintergrund"), p: x("Last-mile depots; front desk; night audit.", "Depo të miljes së fundit; recepsion; auditimi i natës.", "Depots der letzten Meile; Rezeption; Night Audit.") },
          { h: x("Research · equipment and safety", "Kërkim · pajisje dhe siguri", "Forschung · Anlagen und Sicherheit"), p: x("Where machine time goes, how parts fail, how people get hurt.", "Ku shkon koha e makinës, si prishen pjesët, si lëndohen njerëzit.", "Wohin Maschinenzeit geht, wie Teile ausfallen, wie Menschen verletzt werden.") },
          { h: x("Proposal · field design", "Propozim · dizajn në terren", "Vorschlag · Feldgestaltung"), p: x("Test locally, with the people who clear the jams.", "Provoje në vend, me njerëzit që zgjidhin bllokimet.", "Lokal testen, mit den Menschen, die Störungen beheben.") },
        ] },
        { type: "callout", reading: true, text: x(
          "The machine can wait for a lock. A hand cannot wait for a second chance.",
          "Makina mund të presë për një dryn. Një dorë nuk mund të presë për një shans të dytë.",
          "Die Maschine kann auf ein Schloss warten. Eine Hand nicht auf eine zweite Chance.") },
      ],
      note: x(
        "Research orientation: Hedman et al. (2016); Nowlan and Heap (1978); OSHA 1910.147; EU-OSHA (2010). No employer data are used.",
        "Orientimi i kërkimit: Hedman et al. (2016); Nowlan dhe Heap (1978); OSHA 1910.147; EU-OSHA (2010). Nuk përdoren të dhëna të ndonjë punëdhënësi.",
        "Forschungsorientierung: Hedman et al. (2016); Nowlan und Heap (1978); OSHA 1910.147; EU-OSHA (2010). Es werden keine Arbeitgeberdaten verwendet."),
      source: ["oee-hedman-2016", "rcm-nowlan-heap-1978", "lockout-osha-1910-147", "lockout-euosha-2010"],
    },
    {
      id: "ch-i", type: "chapter", numeral: "I",
      title: x("Where the time goes", "Ku shkon koha", "Wohin die Zeit geht"),
      pages: [
        {
          id: "i-scene", layer: "scene", more: "the-minute-in-the-report",
          title: [x("Eighty-five per cent", "Tetëdhjetë e pesë për qind", "Fünfundachtzig Prozent"), x("on the board", "në tabelë", "an der Tafel")],
          lead: x(
            "The sorter reported world-class effectiveness. The night shift remembered a different machine.",
            "Sortuesi raportonte efektivitet të klasit botëror. Turni i natës kujtonte një makinë tjetër.",
            "Der Sorter meldete Weltklasse-Effektivität. Die Nachtschicht erinnerte sich an eine andere Maschine."),
          blocks: [
            { type: "flag", text: x("Composite depot scene, hypothetical, not a documented case", "Skenë e përbërë depoje, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Depotszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A parcel depot has installed a new screen next to its sorter. It shows one figure, the equipment effectiveness of the last shift, and most mornings the figure is above 85 per cent, the level the supplier's brochure calls world-class. The night shift lead does not recognise it. On most nights the belt is stopped by hand several times to clear a parcel; the induction runs slower than its rated speed when the loaders cannot keep up; misread labels go to the reject chute and are sorted by hand. None of this appears on the screen. When the lead asks how the figure is calculated, nobody on site knows which stops the system counts, or what it assumes when nobody enters a reason.",
              "Një depo pakosh ka vendosur një ekran të ri pranë sortuesit. Tregon një shifër, efektivitetin e pajisjes në turnin e fundit, dhe shumicën e mëngjeseve shifra është mbi 85 për qind, niveli që broshura e furnitorit e quan i klasit botëror. Drejtuesi i turnit të natës nuk e njeh. Shumicën e netëve rripi ndalet me dorë disa herë për të hequr një pako; hyrja punon më ngadalë se shpejtësia e saj nominale kur ngarkuesit nuk arrijnë; etiketat e lexuara gabim shkojnë te kanali i refuzimeve dhe sortohen me dorë. Asgjë nga këto nuk del në ekran. Kur drejtuesi pyet si llogaritet shifra, askush në vend nuk e di cilat ndalesa i numëron sistemi, ose çfarë supozon kur askush nuk fut një arsye.",
              "Ein Paketdepot hat neben seinem Sorter einen neuen Bildschirm angebracht. Er zeigt eine Zahl, die Anlageneffektivität der letzten Schicht, und an den meisten Morgen liegt sie über 85 Prozent, dem Niveau, das die Broschüre des Lieferanten Weltklasse nennt. Die Leitung der Nachtschicht erkennt sie nicht wieder. In den meisten Nächten wird das Band mehrmals von Hand angehalten, um ein Paket zu lösen; die Einschleusung läuft langsamer als ihre Nenngeschwindigkeit, wenn die Ladenden nicht nachkommen; falsch gelesene Etiketten gehen in die Fehlerrutsche und werden von Hand sortiert. Nichts davon erscheint auf dem Bildschirm. Als die Leitung fragt, wie die Zahl berechnet wird, weiß niemand vor Ort, welche Stopps das System zählt oder was es annimmt, wenn niemand einen Grund eingibt.") },
            { type: "p", text: x(
              "The scene is constructed; the author's depot work gives the setting, not the figures. The question it asks is old: what does one figure for a machine contain, and what does it leave out?",
              "Skena është e ndërtuar; puna e autorit në depo jep mjedisin, jo shifrat. Pyetja që bën është e vjetër: çfarë përmban një shifër e vetme për një makinë, dhe çfarë lë jashtë?",
              "Die Szene ist konstruiert; die Depotarbeit des Autors liefert das Umfeld, nicht die Zahlen. Die Frage ist alt: Was enthält eine einzige Zahl für eine Maschine, und was lässt sie weg?") },
            { type: "callout", reading: true, text: x(
              "A figure for a machine is only as honest as the stops it is told about.",
              "Një shifër për një makinë është aq e ndershme sa ndalesat që i tregohen.",
              "Eine Zahl für eine Maschine ist nur so ehrlich wie die Stopps, die man ihr meldet.") },
          ],
          note: x(
            "Constructed illustration; no figures of any employer. The essay named below is about one minute in a report.",
            "Ilustrim i ndërtuar; asnjë shifër e ndonjë punëdhënësi. Eseja e përmendur më poshtë flet për një minutë në një raport.",
            "Konstruierte Illustration; keine Zahlen eines Arbeitgebers. Der unten genannte Essay handelt von einer Minute in einem Bericht."),
        },
        {
          id: "i-concept", layer: "concept",
          title: [x("Three rates", "Tri norma", "Drei Raten"), x("multiplied", "të shumëzuara", "multipliziert")],
          lead: x(
            "Overall equipment effectiveness multiplies availability, performance and quality. Each hides a different kind of loss.",
            "Efektiviteti i përgjithshëm i pajisjeve shumëzon disponueshmërinë, performancën dhe cilësinë. Secila fsheh një lloj tjetër humbjeje.",
            "Die Gesamtanlageneffektivität multipliziert Verfügbarkeit, Leistung und Qualität. Jede verbirgt eine andere Art von Verlust."),
          blocks: [
            { type: "p", text: x(
              "The measure goes back to Seiichi Nakajima's book on total productive maintenance of 1988, as Hedman and colleagues (2016) and Muchiri and Pintelon (2008) describe it. Availability is running time divided by planned time; performance compares actual output with what the ideal cycle time would allow in the running time; quality is the share of good units. Behind them stand Nakajima's six big losses: breakdowns and set-ups take availability; idling, minor stops and reduced speed take performance; defects and start-up losses take quality. Nakajima's ideal conditions were availability above 90 per cent, performance above 95 and quality above 99; multiplied, they give 85 per cent, which Bengtsson and colleagues (2022) note is commonly referred to as world-class. Muchiri and Pintelon add a wider measure, which also counts the time the machine was not planned to run.",
              "Masa shkon prapa te libri i Seiichi Nakajima-s për mirëmbajtjen totale produktive të vitit 1988, siç e përshkruajnë Hedman dhe kolegët (2016) dhe Muchiri e Pintelon (2008). Disponueshmëria është koha e punës pjesëtuar me kohën e planifikuar; performanca krahason prodhimin real me atë që do të lejonte koha ideale e ciklit në kohën e punës; cilësia është pjesa e njësive të mira. Pas tyre qëndrojnë gjashtë humbjet e mëdha të Nakajima-s: prishjet dhe përgatitjet marrin disponueshmërinë; pritjet, ndalesat e vogla dhe shpejtësia e ulët marrin performancën; defektet dhe humbjet në nisje marrin cilësinë. Kushtet ideale të Nakajima-s ishin disponueshmëri mbi 90 për qind, performancë mbi 95 dhe cilësi mbi 99; të shumëzuara japin 85 për qind, të cilën Bengtsson dhe kolegët (2022) shënojnë se zakonisht quhet niveli i klasit botëror. Muchiri dhe Pintelon shtojnë një masë më të gjerë, që numëron edhe kohën kur makina nuk ishte planifikuar të punonte.",
              "Die Kennzahl geht auf Seiichi Nakajimas Buch über Total Productive Maintenance von 1988 zurück, wie Hedman und Kollegen (2016) sowie Muchiri und Pintelon (2008) sie beschreiben. Verfügbarkeit ist Laufzeit geteilt durch geplante Zeit; Leistung vergleicht die tatsächliche Menge mit dem, was die ideale Taktzeit in der Laufzeit erlauben würde; Qualität ist der Anteil guter Einheiten. Dahinter stehen Nakajimas sechs große Verluste: Ausfälle und Rüsten kosten Verfügbarkeit; Leerlauf, Kurzstopps und verringerte Geschwindigkeit kosten Leistung; Fehler und Anlaufverluste kosten Qualität. Nakajimas Idealbedingungen waren Verfügbarkeit über 90 Prozent, Leistung über 95 und Qualität über 99; multipliziert ergeben sie 85 Prozent, was laut Bengtsson und Kollegen (2022) gemeinhin als Weltklasse gilt. Muchiri und Pintelon nennen eine weitere Kennzahl, die auch die nicht geplante Zeit zählt.") },
            { type: "rows", compact: true, items: [
              { h: x("Availability", "Disponueshmëria", "Verfügbarkeit"), p: x("480 planned minutes, 48 minutes stopped: 432 / 480 = 90%.", "480 minuta të planifikuara, 48 minuta ndalesë: 432 / 480 = 90%.", "480 geplante Minuten, 48 Minuten Stillstand: 432 / 480 = 90 %.") },
              { h: x("Performance", "Performanca", "Leistung"), p: x("380 units at an ideal 1 minute each in 432 minutes: 88.0%.", "380 njësi me 1 minutë ideale secila në 432 minuta: 88,0%.", "380 Einheiten bei idealer 1 Minute je Stück in 432 Minuten: 88,0 %.") },
              { h: x("Quality", "Cilësia", "Qualität"), p: x("370 of 380 good: 97.4%.", "370 nga 380 të mira: 97,4%.", "370 von 380 gut: 97,4 %.") },
              { h: x("OEE", "OEE", "OEE"), p: x("90% × 88.0% × 97.4% = 77.1%, the same as 370 good units in 480 minutes.", "90% × 88,0% × 97,4% = 77,1%, njësoj si 370 njësi të mira në 480 minuta.", "90 % × 88,0 % × 97,4 % = 77,1 %, dasselbe wie 370 gute Einheiten in 480 Minuten.") },
            ] },
          ],
          note: x(
            "Hedman et al. (2016), Procedia CIRP 57, and Bengtsson et al. (2022), Journal of Quality in Maintenance Engineering 28(2), read in full for the Management Review No. 48; Muchiri and Pintelon (2008), as No. 48 read it. Nakajima's book itself was not seen. The shift is an invented example; the arithmetic is editorial.",
            "Hedman et al. (2016), Procedia CIRP 57, dhe Bengtsson et al. (2022), Journal of Quality in Maintenance Engineering 28(2), lexuar të plotë për Management Review nr. 48; Muchiri dhe Pintelon (2008), siç i lexoi nr. 48. Vetë libri i Nakajima-s nuk u pa. Turni është shembull i shpikur; llogaritja është e redaksisë.",
            "Hedman et al. (2016), Procedia CIRP 57, und Bengtsson et al. (2022), Journal of Quality in Maintenance Engineering 28(2), für die Management Review Nr. 48 vollständig gelesen; Muchiri und Pintelon (2008), wie Nr. 48 sie las. Nakajimas Buch selbst wurde nicht eingesehen. Die Schicht ist ein erfundenes Beispiel; die Rechnung ist redaktionell."),
          source: ["oee-hedman-2016", "oee-bengtsson-2022", "oee-muchiri-pintelon-2008"],
        },
        {
          id: "i-protocol", layer: "protocol",
          title: [x("One shift", "Një turn", "Eine Schicht"), x("counted by hand", "i numëruar me dorë", "von Hand gezählt")],
          lead: x(
            "Before trusting the screen, count one shift yourself and compare.",
            "Para se t'i besosh ekranit, numëro vetë një turn dhe krahaso.",
            "Bevor man dem Bildschirm traut, eine Schicht selbst zählen und vergleichen."),
          blocks: [
            { type: "steps", items: [
              { h: x("Write the planned time", "Shkruaj kohën e planifikuar", "Geplante Zeit notieren"), p: x("from start to end of the shift, minus planned breaks.", "nga fillimi te fundi i turnit, pa pushimet e planifikuara.", "vom Beginn bis zum Ende der Schicht, ohne geplante Pausen.") },
              { h: x("Note every stop", "Shëno çdo ndalesë", "Jeden Stopp notieren"), p: x("with its start, its end and a reason, including stops of one minute.", "me fillimin, fundin dhe një arsye, edhe ndalesat prej një minute.", "mit Beginn, Ende und Grund, auch Stopps von einer Minute.") },
              { h: x("Count output and rejects", "Numëro prodhimin dhe refuzimet", "Menge und Ausschuss zählen"), p: x("against the rated speed of the machine, not the usual one.", "kundrejt shpejtësisë nominale të makinës, jo asaj të zakonshme.", "gegen die Nenngeschwindigkeit der Maschine, nicht die übliche.") },
              { h: x("Compare with the system", "Krahaso me sistemin", "Mit dem System vergleichen"), p: x("where the two differ, find which stops and which defaults the system uses.", "aty ku ndryshojnë, gjej cilat ndalesa dhe cilat vlera të paracaktuara përdor sistemi.", "wo beide abweichen, herausfinden, welche Stopps und Standardwerte das System nutzt.") },
            ] },
          ],
          note: x(
            "Editorial protocol, built on the definitions in Hedman et al. (2016). A count by hand on one shift is a check, not a study.",
            "Protokoll i redaksisë, i ndërtuar mbi përkufizimet te Hedman et al. (2016). Një numërim me dorë në një turn është kontroll, jo studim.",
            "Redaktionelles Protokoll auf Grundlage der Definitionen bei Hedman et al. (2016). Eine Handzählung in einer Schicht ist eine Prüfung, keine Studie."),
          source: ["oee-hedman-2016"],
        },
      ],
    },
    {
      id: "ch-ii", type: "chapter", numeral: "II",
      title: x("The losses nobody records", "Humbjet që nuk i regjistron askush", "Verluste, die niemand erfasst"),
      pages: [
        {
          id: "ii-scene", layer: "scene", more: "who-got-the-time-back",
          title: [x("The long stop", "Ndalesa e gjatë", "Der lange Stopp"), x("everyone remembers", "që e mbajnë mend të gjithë", "an den sich alle erinnern")],
          lead: x(
            "The meeting talked about the breakdown on Tuesday. Nobody mentioned the forty small stops of the week.",
            "Mbledhja foli për prishjen e së martës. Askush nuk përmendi dyzet ndalesat e vogla të javës.",
            "Die Besprechung sprach über den Ausfall am Dienstag. Niemand erwähnte die vierzig kleinen Stopps der Woche."),
          blocks: [
            { type: "flag", text: x("Composite hotel laundry scene, hypothetical, not a documented case", "Skenë e përbërë e lavanderisë së hotelit, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Szene einer Hotelwäscherei, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "In a hotel laundry the ironer broke down for two hours on Tuesday, and the weekly meeting spends most of its time on it: the technician, the spare part, the sheets that went out late. The supervisor who runs the machine every day has a different list. The feeder jams several times a shift and someone straightens the sheet; the machine waits while trolleys are fetched; it runs at reduced speed because the sheets come too wet from the washers; some sheets come out creased and go round again. Each of these takes a minute or two. Nobody writes them down, because each one is too small to matter. The supervisor suspects that together they take more time than the breakdown, but has no figure to show it.",
              "Në lavanderinë e një hoteli, makina e hekurosjes u prish për dy orë të martën, dhe mbledhja javore kalon pjesën më të madhe të kohës për të: tekniku, pjesa rezervë, çarçafët që dolën vonë. Mbikëqyrësja që e drejton makinën çdo ditë ka një listë tjetër. Ushqyesi bllokohet disa herë në turn dhe dikush e drejton çarçafin; makina pret ndërsa sillen karrocat; punon me shpejtësi të ulët sepse çarçafët vijnë shumë të lagur nga lavatriçet; disa çarçafë dalin të rrudhur dhe kthehen prapë. Secila nga këto merr një ose dy minuta. Askush nuk i shkruan, sepse secila është shumë e vogël për të pasur rëndësi. Mbikëqyrësja dyshon se bashkë marrin më shumë kohë se prishja, por nuk ka shifër për ta treguar.",
              "In einer Hotelwäscherei fiel die Mangel am Dienstag zwei Stunden aus, und die Wochenbesprechung verbringt die meiste Zeit damit: der Techniker, das Ersatzteil, die Laken, die zu spät hinausgingen. Die Vorarbeiterin, die die Maschine jeden Tag bedient, hat eine andere Liste. Der Einleger staut mehrmals pro Schicht, und jemand richtet das Laken; die Maschine wartet, während Wagen geholt werden; sie läuft langsamer, weil die Laken zu nass aus den Waschmaschinen kommen; manche Laken kommen zerknittert heraus und laufen noch einmal. Jedes davon kostet eine oder zwei Minuten. Niemand schreibt sie auf, weil jedes einzelne zu klein scheint. Die Vorarbeiterin vermutet, dass sie zusammen mehr Zeit kosten als der Ausfall, hat aber keine Zahl dafür.") },
            { type: "callout", reading: true, text: x(
              "The breakdown gets the meeting. The small stops get the week.",
              "Prishja merr mbledhjen. Ndalesat e vogla marrin javën.",
              "Der Ausfall bekommt die Besprechung. Die kleinen Stopps bekommen die Woche.") },
          ],
          note: x(
            "Constructed illustration; the author's hotel work gives the setting, not the figures. The essay named below is about who gets the time back.",
            "Ilustrim i ndërtuar; puna e autorit në hotele jep mjedisin, jo shifrat. Eseja e përmendur më poshtë flet për atë që e merr kohën prapa.",
            "Konstruierte Illustration; die Hotelarbeit des Autors liefert das Umfeld, nicht die Zahlen. Der unten genannte Essay handelt davon, wer die Zeit zurückbekommt."),
        },
        {
          id: "ii-concept", layer: "concept",
          title: [x("884 machines", "884 makina", "884 Maschinen"), x("and a default of 100%", "dhe një vlerë e paracaktuar 100%", "und ein Standardwert von 100 %")],
          lead: x(
            "Where effectiveness was measured automatically, much of the loss still had no name.",
            "Aty ku efektiviteti matej automatikisht, shumë nga humbja ende nuk kishte emër.",
            "Wo die Effektivität automatisch gemessen wurde, hatte ein großer Teil des Verlusts trotzdem keinen Namen."),
          blocks: [
            { type: "p", text: x(
              "Hedman, Subramaniyan and Almström (2016) studied 884 machines in 23 Swedish manufacturing companies, all using the same automatic measuring system, from October 2013 to March 2014. Mean effectiveness was 65 per cent and the median 70. But the recorded performance rate was 100 per cent for 702 of the 884 machines, and the quality rate for 796; 100 per cent was the system's default value when nobody entered anything. Unclassified losses took about 19 per cent of scheduled production time, and almost half of the recorded losses could not be classified at all. Of the downtime that was classified, about 90 per cent was directly related to support work by operators, such as changeovers, measuring, adjusting and repairs, not to the automatic process. The authors question whether the companies really measured overall equipment effectiveness, or just availability.",
              "Hedman, Subramaniyan dhe Almström (2016) studiuan 884 makina në 23 kompani prodhuese suedeze, që përdornin të gjitha të njëjtin sistem matjeje automatike, nga tetori 2013 deri në mars 2014. Efektiviteti mesatar ishte 65 për qind dhe mediana 70. Por norma e regjistruar e performancës ishte 100 për qind te 702 nga 884 makinat, dhe norma e cilësisë te 796; 100 për qind ishte vlera e paracaktuar e sistemit kur askush nuk fuste gjë. Humbjet e paklasifikuara merrnin rreth 19 për qind të kohës së planifikuar të prodhimit, dhe pothuajse gjysma e humbjeve të regjistruara nuk mund të klasifikohej fare. Nga koha e ndalesave që u klasifikua, rreth 90 për qind lidhej drejtpërdrejt me punë mbështetëse të operatorëve, si ndërrimet, matjet, rregullimet dhe riparimet, jo me procesin automatik. Autorët pyesin nëse kompanitë matnin vërtet efektivitetin e përgjithshëm të pajisjeve, apo vetëm disponueshmërinë.",
              "Hedman, Subramaniyan und Almström (2016) untersuchten von Oktober 2013 bis März 2014 884 Maschinen in 23 schwedischen Fertigungsunternehmen, die alle dasselbe automatische Messsystem nutzten. Die mittlere Effektivität lag bei 65 Prozent, der Median bei 70. Doch die erfasste Leistungsrate betrug bei 702 der 884 Maschinen 100 Prozent und die Qualitätsrate bei 796; 100 Prozent war der Standardwert des Systems, wenn niemand etwas eingab. Nicht zugeordnete Verluste beanspruchten etwa 19 Prozent der geplanten Produktionszeit, und fast die Hälfte der erfassten Verluste ließ sich gar nicht zuordnen. Von der zugeordneten Stillstandszeit hing etwa 90 Prozent direkt mit unterstützenden Arbeiten der Bedienenden zusammen, etwa Rüsten, Messen, Einstellen und Reparieren, nicht mit dem automatischen Prozess. Die Autoren fragen, ob die Unternehmen wirklich die Gesamtanlageneffektivität maßen oder nur die Verfügbarkeit.") },
            { type: "stats", cols: 3, items: [
              { n: x("702 / 884", "702 / 884", "702 / 884"), t: x("machines with performance recorded at 100%", "makina me performancë të regjistruar 100%", "Maschinen mit erfasster Leistung von 100 %"), by: x("Hedman et al. 2016", "Hedman et al. 2016", "Hedman et al. 2016") },
              { n: x("≈19%", "≈19%", "≈19 %"), t: x("of scheduled time lost without a reason", "e kohës së planifikuar e humbur pa arsye", "der geplanten Zeit ohne Grund verloren"), by: x("Hedman et al. 2016", "Hedman et al. 2016", "Hedman et al. 2016") },
              { n: x("≈90%", "≈90%", "≈90 %"), t: x("of classified downtime was operator support work", "e ndalesave të klasifikuara ishte punë mbështetëse e operatorëve", "der zugeordneten Stillstände waren Unterstützungsarbeit", ), by: x("Hedman et al. 2016", "Hedman et al. 2016", "Hedman et al. 2016") },
            ] },
          ],
          note: x(
            "Hedman et al. (2016), Procedia CIRP 57, 128–133, read in full for the Management Review No. 48. Swedish manufacturing, one measuring system; the authors do not generalise beyond it.",
            "Hedman et al. (2016), Procedia CIRP 57, 128–133, lexuar i plotë për Management Review nr. 48. Industri prodhuese suedeze, një sistem matjeje; autorët nuk përgjithësojnë përtej tij.",
            "Hedman et al. (2016), Procedia CIRP 57, 128–133, für die Management Review Nr. 48 vollständig gelesen. Schwedische Fertigung, ein Messsystem; die Autoren verallgemeinern nicht darüber hinaus."),
          source: ["oee-hedman-2016"],
        },
        {
          id: "ii-evidence", layer: "concept",
          title: [x("The small losses", "Humbjet e vogla", "Die kleinen Verluste"), x("are the large ones", "janë të mëdhatë", "sind die großen")],
          lead: x(
            "Across studies, speed and small stops cost more than the breakdowns that managers watch.",
            "Në studime të ndryshme, shpejtësia dhe ndalesat e vogla kushtojnë më shumë se prishjet që ndjekin drejtuesit.",
            "Über Studien hinweg kosten Tempo und Kurzstopps mehr als die Ausfälle, auf die Führungskräfte achten."),
          blocks: [
            { type: "p", text: x(
              "Ljungberg (1998), from about 20 cases, reported an effectiveness of only around 55 per cent, with performance losses dominant, and noted that many companies focus on major breakdowns rather than minor losses in speed and time. Ylipää and colleagues (2017), with data from 98 Swedish companies between 2006 and 2012, found that losses of operational efficiency had the largest effect, followed by availability. Bengtsson and colleagues (2022) asked 25 managers of an automotive plant to estimate the average effectiveness of its 50 logged machines: the mean estimate was 55.32 per cent, from 40 to 66, against an actual 60. When asked which of two losses took more logged hours, lack of material or tool changes and quality control, only 20 per cent answered correctly; four in five chose lack of material.",
              "Ljungberg (1998), nga rreth 20 raste, raportoi një efektivitet vetëm rreth 55 për qind, me humbjet e performancës mbizotëruese, dhe vuri re se shumë kompani përqendrohen te prishjet e mëdha dhe jo te humbjet e vogla të shpejtësisë dhe kohës. Ylipää dhe kolegët (2017), me të dhëna nga 98 kompani suedeze mes 2006 dhe 2012, gjetën se humbjet e efikasitetit operacional kishin efektin më të madh, të ndjekura nga disponueshmëria. Bengtsson dhe kolegët (2022) u kërkuan 25 drejtuesve të një fabrike automobilistike të vlerësonin efektivitetin mesatar të 50 makinave të saj që regjistroheshin: vlerësimi mesatar ishte 55,32 për qind, nga 40 deri 66, kundrejt 60 reale. Kur u pyetën cila nga dy humbjet zinte më shumë orë në regjistra, mungesa e materialit apo ndërrimi i veglave dhe kontrolli i cilësisë, vetëm 20 për qind u përgjigjën saktë; katër në pesë zgjodhën mungesën e materialit.",
              "Ljungberg (1998) berichtete aus etwa 20 Fällen eine Effektivität von nur rund 55 Prozent, mit Leistungsverlusten als größtem Anteil, und bemerkte, dass viele Unternehmen auf große Ausfälle statt auf kleine Tempo- und Zeitverluste achten. Ylipää und Kollegen (2017) fanden mit Daten von 98 schwedischen Unternehmen aus den Jahren 2006 bis 2012, dass Verluste der Betriebseffizienz den größten Einfluss hatten, gefolgt von der Verfügbarkeit. Bengtsson und Kollegen (2022) baten 25 Führungskräfte eines Automobilwerks, die mittlere Effektivität seiner 50 erfassten Maschinen zu schätzen: Im Mittel schätzten sie 55,32 Prozent, von 40 bis 66, bei tatsächlich 60. Auf die Frage, welcher von zwei Verlusten mehr erfasste Zeit beanspruchte, Materialmangel oder Werkzeugwechsel und Qualitätskontrolle, antworteten nur 20 Prozent richtig; vier von fünf wählten den Materialmangel.") },
            { type: "callout", reading: true, text: x(
              "Managers remember the losses that made noise. The record keeps the ones that took time.",
              "Drejtuesit mbajnë mend humbjet që bënë zhurmë. Regjistri mban ato që morën kohë.",
              "Führungskräfte erinnern sich an die Verluste, die Lärm machten. Die Aufzeichnung behält die, die Zeit kosteten.") },
          ],
          note: x(
            "Ljungberg (1998) and Ylipää et al. (2017), read in their abstracts for the Management Review No. 48; Bengtsson et al. (2022), read in full. The callout is an editorial reading.",
            "Ljungberg (1998) dhe Ylipää et al. (2017), lexuar në abstraktet e tyre për Management Review nr. 48; Bengtsson et al. (2022), lexuar i plotë. Thirrja është lexim i redaksisë.",
            "Ljungberg (1998) und Ylipää et al. (2017), für die Management Review Nr. 48 in ihren Abstracts gelesen; Bengtsson et al. (2022), vollständig gelesen. Der Hinweis ist eine redaktionelle Lesart."),
          source: ["oee-ljungberg-1998", "oee-ylipaa-2017", "oee-bengtsson-2022"],
        },
        {
          id: "ii-chart", layer: "concept",
          title: [x("What the plants", "Çfarë arritën", "Was die Werke"), x("actually reached", "vërtet fabrikat", "tatsächlich erreichten")],
          lead: x(
            "Measured effectiveness in Swedish manufacturing sat well below the ideal of 85 per cent.",
            "Efektiviteti i matur në industrinë prodhuese suedeze qëndronte shumë nën idealin prej 85 për qind.",
            "Die gemessene Effektivität in der schwedischen Fertigung lag deutlich unter dem Ideal von 85 Prozent."),
          blocks: [
            { type: "hbars", max: 100, label: x("Overall equipment effectiveness, per cent, 884 machines in 23 Swedish companies, 2013–2014, against Nakajima's ideal", "Efektiviteti i përgjithshëm i pajisjeve, në përqind, 884 makina në 23 kompani suedeze, 2013–2014, kundrejt idealit të Nakajima-s", "Gesamtanlageneffektivität in Prozent, 884 Maschinen in 23 schwedischen Unternehmen, 2013–2014, gegen Nakajimas Ideal"), items: [
              { k: x("Nakajima's ideal conditions", "Kushtet ideale të Nakajima-s", "Nakajimas Idealbedingungen"), v: 85, n: "85" },
              { k: x("Food and beverage", "Ushqime dhe pije", "Lebensmittel und Getränke"), v: 74, n: "74" },
              { k: x("All machines, median", "Të gjitha makinat, mediana", "Alle Maschinen, Median"), v: 70, n: "70" },
              { k: x("All machines, mean", "Të gjitha makinat, mesatarja", "Alle Maschinen, Mittelwert"), v: 65, n: "65" },
              { k: x("Other automated unit production", "Prodhim tjetër i automatizuar me njësi", "Sonstige automatisierte Stückfertigung"), v: 59, n: "59", alert: true },
            ] },
            { type: "p", text: x(
              "These figures already include the defaults of 100 per cent for performance and quality on most machines, so the true effectiveness was probably lower; the authors make this point themselves. The ideal of 85 per cent is a product of three targets, not a measured average of any industry.",
              "Këto shifra përfshijnë tashmë vlerat e paracaktuara 100 për qind për performancën dhe cilësinë te shumica e makinave, ndaj efektiviteti i vërtetë ka gjasë të ketë qenë më i ulët; këtë e thonë vetë autorët. Ideali prej 85 për qind është prodhim i tri objektivave, jo mesatare e matur e ndonjë industrie.",
              "Diese Zahlen enthalten bereits die Standardwerte von 100 Prozent für Leistung und Qualität bei den meisten Maschinen, die wahre Effektivität war also wahrscheinlich niedriger; die Autoren sagen das selbst. Das Ideal von 85 Prozent ist ein Produkt aus drei Zielwerten, kein gemessener Durchschnitt einer Branche.") },
          ],
          note: x(
            "Hedman et al. (2016), sections 4.1 and 5; Nakajima's ideal as cited by Bengtsson et al. (2022). The sector values are means; for food and beverage the mean and median were both 74.",
            "Hedman et al. (2016), seksionet 4.1 dhe 5; ideali i Nakajima-s siç e citojnë Bengtsson et al. (2022). Vlerat sipas sektorit janë mesatare; për ushqimet dhe pijet mesatarja dhe mediana ishin të dyja 74.",
            "Hedman et al. (2016), Abschnitte 4.1 und 5; Nakajimas Ideal wie bei Bengtsson et al. (2022) zitiert. Die Branchenwerte sind Mittelwerte; bei Lebensmitteln und Getränken lagen Mittelwert und Median beide bei 74."),
          source: ["oee-hedman-2016", "oee-bengtsson-2022"],
        },
        {
          id: "ii-protocol", layer: "protocol",
          title: [x("A reason", "Një arsye", "Ein Grund"), x("for every stop", "për çdo ndalesë", "für jeden Stopp")],
          lead: x(
            "Small losses become visible only when every stop gets a reason, and when no reason is not allowed to mean perfect.",
            "Humbjet e vogla bëhen të dukshme vetëm kur çdo ndalesë merr një arsye, dhe kur mungesa e arsyes nuk lejohet të nënkuptojë përsosmëri.",
            "Kleine Verluste werden erst sichtbar, wenn jeder Stopp einen Grund bekommt und kein Grund nicht als perfekt gelten darf."),
          blocks: [
            { type: "steps", items: [
              { h: x("Keep the list short", "Mbaje listën të shkurtër", "Die Liste kurz halten"), p: x("six to eight reasons the operators recognise, plus \"other\".", "gjashtë deri tetë arsye që operatorët i njohin, plus \"tjetër\".", "sechs bis acht Gründe, die die Bedienenden kennen, plus „Sonstiges“.") },
              { h: x("Make the default visible", "Bëje të dukshme vlerën e paracaktuar", "Den Standardwert sichtbar machen"), p: x("a stop without a reason shows as unknown, never as zero loss.", "një ndalesë pa arsye del si e panjohur, kurrë si humbje zero.", "ein Stopp ohne Grund erscheint als unbekannt, nie als null Verlust.") },
              { h: x("Count the minutes, not the events", "Numëro minutat, jo ngjarjet", "Minuten zählen, nicht Ereignisse"), p: x("forty stops of two minutes are more than one stop of an hour.", "dyzet ndalesa nga dy minuta janë më shumë se një ndalesë një orë.", "vierzig Stopps à zwei Minuten sind mehr als ein Stopp von einer Stunde.") },
              { h: x("Review the largest three", "Rishiko tri më të mëdhatë", "Die größten drei besprechen"), p: x("each week, with the people who run the machine.", "çdo javë, me njerëzit që e drejtojnë makinën.", "jede Woche, mit den Menschen, die die Maschine bedienen.") },
            ] },
          ],
          note: x(
            "Editorial protocol, drawn from the findings of Hedman et al. (2016) and Bengtsson et al. (2022). A proposal for local testing.",
            "Protokoll i redaksisë, i nxjerrë nga gjetjet e Hedman et al. (2016) dhe Bengtsson et al. (2022). Propozim për provë vendore.",
            "Redaktionelles Protokoll, abgeleitet aus den Befunden von Hedman et al. (2016) und Bengtsson et al. (2022). Ein Vorschlag zur lokalen Erprobung."),
          source: ["oee-hedman-2016", "oee-bengtsson-2022"],
        },
      ],
    },
    {
      id: "ch-iii", type: "chapter", numeral: "III",
      title: x("How things fail", "Si prishen gjërat", "Wie Dinge ausfallen"),
      pages: [
        {
          id: "iii-scene", layer: "scene", more: "when-nothing-goes-wrong",
          title: [x("Replaced on schedule,", "Zëvendësuar sipas orarit,", "Nach Plan getauscht,"), x("failed anyway", "u prish gjithsesi", "trotzdem ausgefallen")],
          lead: x(
            "The rollers were changed every six months, as the plan said. The breakdowns did not follow the plan.",
            "Rrotullat ndërroheshin çdo gjashtë muaj, siç thoshte plani. Prishjet nuk e ndiqnin planin.",
            "Die Rollen wurden alle sechs Monate gewechselt, wie der Plan es vorsah. Die Ausfälle hielten sich nicht an den Plan."),
          blocks: [
            { type: "flag", text: x("Composite depot scene, hypothetical, not a documented case", "Skenë e përbërë depoje, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Depotszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A depot's maintenance plan, inherited from the previous operator, replaces conveyor rollers, drive belts and sensors at fixed intervals. The work is done on Sundays, the parts are expensive, and the plan is followed carefully. Yet the conveyor still stops in the week, and when the technician looks at the failed parts, many are almost new. A sensor fails two weeks after it was replaced; a belt that is three years old runs without trouble. The site manager is asked to shorten the intervals, to be safe. The technician is not sure that shorter intervals would change anything, but cannot say what would.",
              "Plani i mirëmbajtjes së një depoje, i trashëguar nga operatori i mëparshëm, zëvendëson rrotullat e transportierit, rripat e lëvizjes dhe sensorët në intervale të caktuara. Puna bëhet të dielave, pjesët janë të shtrenjta, dhe plani ndiqet me kujdes. Megjithatë transportieri ende ndalet gjatë javës, dhe kur tekniku shikon pjesët e prishura, shumë janë pothuajse të reja. Një sensor prishet dy javë pasi u zëvendësua; një rrip tre vjeç punon pa probleme. Drejtuesit të vendit i kërkohet t'i shkurtojë intervalet, për siguri. Tekniku nuk është i sigurt se intervalet më të shkurtra do të ndryshonin diçka, por nuk mund të thotë çfarë do të ndryshonte.",
              "Der Instandhaltungsplan eines Depots, vom vorigen Betreiber übernommen, tauscht Förderrollen, Antriebsriemen und Sensoren in festen Abständen. Die Arbeit geschieht sonntags, die Teile sind teuer, und der Plan wird sorgfältig befolgt. Trotzdem steht das Band unter der Woche, und als der Techniker die ausgefallenen Teile ansieht, sind viele fast neu. Ein Sensor fällt zwei Wochen nach dem Tausch aus; ein drei Jahre alter Riemen läuft ohne Probleme. Die Standortleitung soll die Abstände verkürzen, sicherheitshalber. Der Techniker ist nicht sicher, dass kürzere Abstände etwas ändern würden, kann aber nicht sagen, was etwas ändern würde.") },
            { type: "callout", reading: true, text: x(
              "A fixed interval assumes the part knows how old it is. Most parts do not.",
              "Një interval i caktuar supozon se pjesa e di sa vjeç është. Shumica e pjesëve nuk e dinë.",
              "Ein fester Abstand unterstellt, dass das Teil weiß, wie alt es ist. Die meisten Teile wissen es nicht.") },
          ],
          note: x(
            "Constructed illustration; the author's depot work gives the setting, not the figures. The essay named below is about the routine when nothing goes wrong.",
            "Ilustrim i ndërtuar; puna e autorit në depo jep mjedisin, jo shifrat. Eseja e përmendur më poshtë flet për rutinën kur nuk shkon asgjë keq.",
            "Konstruierte Illustration; die Depotarbeit des Autors liefert das Umfeld, nicht die Zahlen. Der unten genannte Essay handelt von der Routine, wenn nichts schiefgeht."),
        },
        {
          id: "iii-concept", layer: "concept",
          title: [x("Six curves", "Gjashtë kurba", "Sechs Kurven"), x("from an airline", "nga një linjë ajrore", "einer Fluggesellschaft")],
          lead: x(
            "When United Airlines plotted how its aircraft parts failed with age, only a small share showed a clear wear-out.",
            "Kur United Airlines vizatoi si prisheshin me moshën pjesët e avionëve të saj, vetëm një pjesë e vogël tregoi konsumim të qartë.",
            "Als United Airlines auftrug, wie ihre Flugzeugteile mit dem Alter ausfielen, zeigte nur ein kleiner Teil klaren Verschleiß."),
          blocks: [
            { type: "p", text: x(
              "Nowlan and Heap (1978) wrote their report on reliability-centred maintenance for the US Department of Defense from the experience of United Airlines, where overhaul intervals had been extended for years while failures were watched. They found six patterns of the conditional probability of failure against age. Only 11 per cent of the items might benefit from a limit on operating age; 89 per cent could not, because they showed no wear-out zone. The largest group, 68 per cent, had high failure rates when new and a constant rate afterwards.",
              "Nowlan dhe Heap (1978) e shkruan raportin e tyre për mirëmbajtjen e bazuar te besueshmëria për Departamentin e Mbrojtjes të SHBA-së nga përvoja e United Airlines, ku intervalet e riparimit të plotë ishin zgjatur për vite ndërsa prishjet ndiqeshin. Ata gjetën gjashtë modele të probabilitetit të kushtëzuar të prishjes kundrejt moshës. Vetëm 11 për qind e pjesëve mund të përfitonin nga një kufi i moshës së punës; 89 për qind nuk mundnin, sepse nuk tregonin zonë konsumimi. Grupi më i madh, 68 për qind, kishte norma të larta prishjeje kur ishte i ri dhe një normë konstante më pas.",
              "Nowlan und Heap (1978) schrieben ihren Bericht über zuverlässigkeitsorientierte Instandhaltung für das US-Verteidigungsministerium aus der Erfahrung von United Airlines, wo Überholungsintervalle jahrelang verlängert und die Ausfälle beobachtet worden waren. Sie fanden sechs Muster der bedingten Ausfallwahrscheinlichkeit über dem Alter. Nur 11 Prozent der Teile konnten von einer Altersgrenze profitieren; 89 Prozent nicht, weil sie keine Verschleißzone zeigten. Die größte Gruppe, 68 Prozent, hatte hohe Ausfallraten im Neuzustand und danach eine konstante Rate.") },
            { type: "hbars", max: 70, label: x("Share of aircraft items by failure pattern, per cent, Nowlan and Heap (1978), exhibit 2.13", "Pjesa e pjesëve të avionëve sipas modelit të prishjes, në përqind, Nowlan dhe Heap (1978), ekspozita 2.13", "Anteil der Flugzeugteile nach Ausfallmuster in Prozent, Nowlan und Heap (1978), Abbildung 2.13"), items: [
              { k: x("A: bathtub, high early and late", "A: vaskë, e lartë në fillim dhe në fund", "A: Badewanne, früh und spät hoch"), v: 4, n: "4" },
              { k: x("B: constant, then wear-out", "B: konstante, pastaj konsumim", "B: konstant, dann Verschleiß"), v: 2, n: "2" },
              { k: x("C: slowly rising, no clear wear-out", "C: rritje e ngadaltë, pa konsumim të qartë", "C: langsam steigend, ohne klaren Verschleiß"), v: 5, n: "5" },
              { k: x("D: low when new, then constant", "D: e ulët kur e re, pastaj konstante", "D: neu niedrig, dann konstant"), v: 7, n: "7" },
              { k: x("E: constant at every age", "E: konstante në çdo moshë", "E: in jedem Alter konstant"), v: 14, n: "14" },
              { k: x("F: high when new, then constant", "F: e lartë kur e re, pastaj konstante", "F: neu hoch, dann konstant"), v: 68, n: "68", alert: true },
            ] },
          ],
          note: x(
            "Nowlan and Heap (1978), Reliability-Centered Maintenance, exhibit 2.13 and section 2.8, read in full for the Management Review No. 105. Aircraft components of one airline in the 1960s and 1970s; other equipment may differ.",
            "Nowlan dhe Heap (1978), Reliability-Centered Maintenance, ekspozita 2.13 dhe seksioni 2.8, lexuar i plotë për Management Review nr. 105. Pjesë avionësh të një linje ajrore në vitet 1960 dhe 1970; pajisje të tjera mund të ndryshojnë.",
            "Nowlan und Heap (1978), Reliability-Centered Maintenance, Abbildung 2.13 und Abschnitt 2.8, für die Management Review Nr. 105 vollständig gelesen. Flugzeugteile einer Fluggesellschaft in den 1960er- und 1970er-Jahren; andere Anlagen können abweichen."),
          source: ["rcm-nowlan-heap-1978"],
        },
        {
          id: "iii-evidence", layer: "concept",
          title: [x("Fewer overhauls,", "Më pak riparime,", "Weniger Überholungen,"), x("no loss of reliability", "pa humbje besueshmërie", "kein Verlust an Zuverlässigkeit")],
          lead: x(
            "If most failures do not come with age, a task must be chosen by the consequence of the failure and by the signs that announce it.",
            "Nëse shumica e prishjeve nuk vijnë me moshën, detyra duhet zgjedhur sipas pasojës së prishjes dhe shenjave që e paralajmërojnë.",
            "Wenn die meisten Ausfälle nicht mit dem Alter kommen, muss die Aufgabe nach der Folge des Ausfalls und den Zeichen gewählt werden, die ihn ankündigen."),
          blocks: [
            { type: "p", text: x(
              "The airlines acted on this. The initial maintenance programme of the Douglas DC-8 had 339 items on scheduled overhaul; that of the DC-10, built on the new method, had seven. United Airlines needed only 66,000 manhours of major structural inspections on the Boeing 747 to reach an interval of 20,000 hours, against more than four million on the DC-8 under the old policies, without loss of reliability. Nowlan and Heap ask first what a failure does: is it evident to the crew, does it affect safety, operations, or only cost? Then they choose among four tasks: inspection for a sign of a coming failure, rework at an age limit, discard at a life limit, or a check that finds hidden failures. If no task works and the failure is evident and does not affect safety, there is no scheduled maintenance. NASA's guide of 2008 cites follow-on studies from Sweden and the US Navy in which random failures were 77 to 92 per cent of the total, and states that running a part to failure is a conscious decision.",
              "Linjat ajrore vepruan mbi këtë. Programi fillestar i mirëmbajtjes së Douglas DC-8 kishte 339 pjesë me riparim të plotë sipas orarit; ai i DC-10, i ndërtuar mbi metodën e re, kishte shtatë. United Airlines i duheshin vetëm 66.000 orë pune inspektimesh kryesore të strukturës te Boeing 747 për të arritur një interval prej 20.000 orësh, kundrejt mbi katër milionë te DC-8 me politikat e vjetra, pa humbje besueshmërie. Nowlan dhe Heap pyesin së pari çfarë bën një prishje: a është e dukshme për ekuipazhin, a ndikon te siguria, te puna, apo vetëm te kostoja? Pastaj zgjedhin mes katër detyrave: inspektim për një shenjë të prishjes që po vjen, ripunim te një kufi moshe, hedhje te një kufi jete, ose një kontroll që gjen prishjet e fshehura. Nëse asnjë detyrë nuk funksionon dhe prishja është e dukshme dhe nuk prek sigurinë, nuk ka mirëmbajtje të planifikuar. Udhëzuesi i NASA-s i vitit 2008 citon studime pasuese nga Suedia dhe Marina amerikane ku prishjet e rastësishme ishin 77 deri 92 për qind e totalit, dhe thotë se lënia e një pjese të punojë deri në prishje është vendim i vetëdijshëm.",
              "Die Fluggesellschaften handelten danach. Das erste Instandhaltungsprogramm der Douglas DC-8 hatte 339 Teile mit planmäßiger Überholung; das der DC-10, nach der neuen Methode aufgebaut, hatte sieben. United Airlines brauchte für die Boeing 747 nur 66.000 Arbeitsstunden an großen Strukturinspektionen, um ein Intervall von 20.000 Stunden zu erreichen, gegenüber über vier Millionen bei der DC-8 nach den alten Regeln, ohne Verlust an Zuverlässigkeit. Nowlan und Heap fragen zuerst, was ein Ausfall bewirkt: Ist er für die Besatzung erkennbar, betrifft er Sicherheit, Betrieb oder nur Kosten? Dann wählen sie zwischen vier Aufgaben: Inspektion auf ein Zeichen kommenden Ausfalls, Überarbeitung bei einer Altersgrenze, Austausch bei einer Lebensdauergrenze oder eine Prüfung, die verborgene Ausfälle findet. Wirkt keine Aufgabe und ist der Ausfall erkennbar und nicht sicherheitsrelevant, gibt es keine planmäßige Instandhaltung. Der NASA-Leitfaden von 2008 nennt Folgestudien aus Schweden und der US-Marine, in denen zufällige Ausfälle 77 bis 92 Prozent ausmachten, und sagt, dass Betrieb bis zum Ausfall eine bewusste Entscheidung ist.") },
          ],
          note: x(
            "Nowlan and Heap (1978), sections 1.1, 4.2 and chapter 3; NASA (2008), RCM Guide, sections 3.3.1.1 and 4.1.5; both read in full for the Management Review No. 105.",
            "Nowlan dhe Heap (1978), seksionet 1.1, 4.2 dhe kapitulli 3; NASA (2008), RCM Guide, seksionet 3.3.1.1 dhe 4.1.5; të dy lexuar të plotë për Management Review nr. 105.",
            "Nowlan und Heap (1978), Abschnitte 1.1, 4.2 und Kapitel 3; NASA (2008), RCM Guide, Abschnitte 3.3.1.1 und 4.1.5; beide für die Management Review Nr. 105 vollständig gelesen."),
          source: ["rcm-nowlan-heap-1978", "rcm-nasa-2008"],
        },
        {
          id: "iii-protocol", layer: "protocol",
          title: [x("Four questions", "Katër pyetje", "Vier Fragen"), x("per item", "për çdo pjesë", "je Teil")],
          lead: x(
            "Take the ten items that stop the line most often and ask the same four questions of each.",
            "Merr dhjetë pjesët që e ndalin linjën më shpesh dhe bëji secilës të njëjtat katër pyetje.",
            "Die zehn Teile nehmen, die die Linie am häufigsten stoppen, und jedem dieselben vier Fragen stellen."),
          blocks: [
            { type: "steps", items: [
              { h: x("What does the failure do?", "Çfarë bën prishja?", "Was bewirkt der Ausfall?"), p: x("safety, a stopped operation, only cost, or nothing anyone notices.", "siguri, operacion i ndalur, vetëm kosto, ose asgjë që e vë re dikush.", "Sicherheit, ein stehender Betrieb, nur Kosten oder nichts, was jemand bemerkt.") },
              { h: x("Is there a warning sign?", "A ka shenjë paralajmëruese?", "Gibt es ein Warnzeichen?"), p: x("noise, heat, vibration, wear that can be measured; then inspect for it.", "zhurmë, nxehtësi, dridhje, konsumim që mund të matet; atëherë inspektoje.", "Geräusch, Wärme, Vibration, messbarer Verschleiß; dann darauf prüfen.") },
              { h: x("Does it really wear out?", "A konsumohet vërtet?", "Verschleißt es wirklich?"), p: x("only then does a replacement at fixed age make sense.", "vetëm atëherë ka kuptim zëvendësimi në një moshë të caktuar.", "nur dann ist ein Tausch in festem Alter sinnvoll.") },
              { h: x("Can it fail unseen?", "A mund të prishet pa u parë?", "Kann es unbemerkt ausfallen?"), p: x("guards, alarms, emergency stops: test them on a schedule.", "mbrojtëset, alarmet, ndalimet emergjente: testoji sipas një orari.", "Schutzeinrichtungen, Alarme, Not-Halt: nach Plan prüfen.") },
            ] },
          ],
          note: x(
            "Editorial protocol, simplified from the decision logic of Nowlan and Heap (1978) and NASA (2008). Safety-related equipment and statutory checks follow their own rules.",
            "Protokoll i redaksisë, i thjeshtuar nga logjika e vendimit e Nowlan dhe Heap (1978) dhe NASA (2008). Pajisjet që lidhen me sigurinë dhe kontrollet ligjore ndjekin rregullat e tyre.",
            "Redaktionelles Protokoll, vereinfacht aus der Entscheidungslogik von Nowlan und Heap (1978) und NASA (2008). Sicherheitsrelevante Anlagen und gesetzliche Prüfungen folgen eigenen Regeln."),
          source: ["rcm-nowlan-heap-1978", "rcm-nasa-2008"],
        },
      ],
    },
    {
      id: "ch-iv", type: "chapter", numeral: "IV",
      title: x("The repair that breaks", "Riparimi që prish", "Die Reparatur, die kaputt macht"),
      pages: [
        {
          id: "iv-scene", layer: "scene", more: "while-the-paint-dries",
          title: [x("Serviced on Friday,", "Servis të premten,", "Freitag gewartet,"), x("stopped on Saturday", "ndalur të shtunën", "Samstag ausgefallen")],
          lead: x(
            "The dishwasher had its annual service in the afternoon. At the breakfast rush it stopped.",
            "Lavastovilja bëri servisin vjetor pasdite. Në pikun e mëngjesit u ndal.",
            "Die Spülmaschine hatte nachmittags ihre Jahreswartung. Im Frühstücksansturm blieb sie stehen."),
          blocks: [
            { type: "flag", text: x("Composite hotel kitchen scene, hypothetical, not a documented case", "Skenë e përbërë e kuzhinës së hotelit, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Szene einer Hotelküche, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A hotel's conveyor dishwasher is serviced once a year by an outside technician. The visit is late on a Friday; the technician works quickly, replaces seals and a pump, and leaves before the evening shift. On Saturday morning, with a full house at breakfast, the machine stops with a fault code. A hose clamp was not fully tightened and the machine has detected a leak. The kitchen washes by hand for two hours. In the incident note the cause is recorded as a defective part. Nobody asks how the job ended, whether the machine was run under load before the technician left, or who checked the work.",
              "Lavastovilja me transportier e një hoteli bën servis një herë në vit nga një teknik i jashtëm. Vizita është vonë të premten; tekniku punon shpejt, ndërron guarnicionet dhe një pompë, dhe largohet para turnit të mbrëmjes. Të shtunën në mëngjes, me hotelin plot në mëngjes, makina ndalet me një kod defekti. Një kapëse e tubit nuk ishte shtrënguar plotësisht dhe makina ka zbuluar një rrjedhje. Kuzhina lan me dorë për dy orë. Në shënimin e ngjarjes shkaku regjistrohet si pjesë me defekt. Askush nuk pyet si u mbyll puna, nëse makina u vu në punë me ngarkesë para se të largohej tekniku, ose kush e kontrolloi punën.",
              "Die Bandspülmaschine eines Hotels wird einmal im Jahr von einem externen Techniker gewartet. Der Termin liegt spät an einem Freitag; der Techniker arbeitet schnell, tauscht Dichtungen und eine Pumpe und geht vor der Abendschicht. Am Samstagmorgen, bei vollem Haus zum Frühstück, bleibt die Maschine mit einem Fehlercode stehen. Eine Schlauchschelle war nicht ganz angezogen, und die Maschine hat ein Leck erkannt. Die Küche spült zwei Stunden von Hand. In der Störungsnotiz steht als Ursache ein defektes Teil. Niemand fragt, wie die Arbeit abgeschlossen wurde, ob die Maschine vor dem Gehen unter Last lief oder wer die Arbeit geprüft hat.") },
            { type: "callout", reading: true, text: x(
              "Every repair opens a machine. Not every repair closes it properly.",
              "Çdo riparim e hap një makinë. Jo çdo riparim e mbyll siç duhet.",
              "Jede Reparatur öffnet eine Maschine. Nicht jede schließt sie richtig.") },
          ],
          note: x(
            "Constructed illustration; the author's hotel work gives the setting, not the figures. The essay named below is about when a job is really finished.",
            "Ilustrim i ndërtuar; puna e autorit në hotele jep mjedisin, jo shifrat. Eseja e përmendur më poshtë flet për kur një punë është vërtet e mbaruar.",
            "Konstruierte Illustration; die Hotelarbeit des Autors liefert das Umfeld, nicht die Zahlen. Der unten genannte Essay handelt davon, wann eine Arbeit wirklich fertig ist."),
        },
        {
          id: "iv-concept", layer: "concept",
          title: [x("More overhauls,", "Më shumë riparime,", "Mehr Überholungen,"), x("more engines in the shop", "më shumë motorë në repart", "mehr Triebwerke in der Werkstatt")],
          lead: x(
            "For an engine with no clear wear-out, a shorter overhaul limit filled the shop without preventing enough failures.",
            "Për një motor pa konsumim të qartë, një kufi më i shkurtër riparimi e mbushi repartin pa parandaluar mjaft prishje.",
            "Bei einem Triebwerk ohne klaren Verschleiß füllte eine kürzere Überholungsgrenze die Werkstatt, ohne genug Ausfälle zu verhindern."),
          blocks: [
            { type: "p", text: x(
              "Nowlan and Heap wrote that in many cases scheduled overhaul actually increases the overall failure rate, by introducing a high infant mortality into an otherwise stable system. Their example is the Pratt & Whitney JT8D-7 engine of the Boeing 737 at United Airlines. With an overhaul limit of 1,000 operating hours, the shop would have handled about 1,193 engines per million hours, failures and scheduled removals together; with no limit, about 552. A limit of 2,000 hours would have meant about 135 fewer failures but 166 more engines sent for rework.",
              "Nowlan dhe Heap shkruan se në shumë raste riparimi i plotë sipas orarit në fakt e rrit normën e përgjithshme të prishjeve, duke futur një vdekshmëri të lartë të hershme në një sistem përndryshe të qëndrueshëm. Shembulli i tyre është motori Pratt & Whitney JT8D-7 i Boeing 737 te United Airlines. Me një kufi riparimi prej 1.000 orësh pune, reparti do të kishte trajtuar rreth 1.193 motorë për milion orë, prishje dhe heqje të planifikuara bashkë; pa kufi, rreth 552. Një kufi prej 2.000 orësh do të kishte sjellë rreth 135 prishje më pak, por 166 motorë më shumë të dërguar për ripunim.",
              "Nowlan und Heap schrieben, dass planmäßige Überholung in vielen Fällen die Gesamtausfallrate sogar erhöht, weil sie eine hohe Frühausfallrate in ein sonst stabiles System bringt. Ihr Beispiel ist das Triebwerk Pratt & Whitney JT8D-7 der Boeing 737 bei United Airlines. Mit einer Überholungsgrenze von 1.000 Betriebsstunden hätte die Werkstatt etwa 1.193 Triebwerke je Million Stunden bearbeitet, Ausfälle und planmäßige Ausbauten zusammen; ohne Grenze etwa 552. Eine Grenze von 2.000 Stunden hätte etwa 135 Ausfälle weniger, aber 166 Triebwerke mehr zur Überarbeitung bedeutet.") },
            { type: "columns", max: 1300, height: 130, label: x("Engines to the shop per 1,000,000 operating hours, failures plus scheduled removals, by overhaul limit, JT8D-7", "Motorë në repart për 1.000.000 orë pune, prishje plus heqje të planifikuara, sipas kufirit të riparimit, JT8D-7", "Triebwerke in die Werkstatt je 1.000.000 Betriebsstunden, Ausfälle plus planmäßige Ausbauten, nach Überholungsgrenze, JT8D-7"), items: [
              { k: x("1,000 h", "1.000 orë", "1.000 h"), v: 1193.3, n: x("1,193", "1.193", "1.193"), alert: true },
              { k: x("2,000 h", "2.000 orë", "2.000 h"), v: 717.9, n: "718" },
              { k: x("3,000 h", "3.000 orë", "3.000 h"), v: 593.5, n: "594" },
              { k: x("No limit", "Pa kufi", "Ohne Grenze"), v: 552.2, n: "552" },
            ] },
          ],
          note: x(
            "Nowlan and Heap (1978), section 2.8 and exhibit 3.3, read in full for the Management Review No. 105. The values are rounded from the exhibit (1,193.3; 717.9; 593.5; 552.2). Data from 1974; one engine type.",
            "Nowlan dhe Heap (1978), seksioni 2.8 dhe ekspozita 3.3, lexuar i plotë për Management Review nr. 105. Vlerat janë rrumbullakuar nga ekspozita (1.193,3; 717,9; 593,5; 552,2). Të dhëna nga 1974; një lloj motori.",
            "Nowlan und Heap (1978), Abschnitt 2.8 und Abbildung 3.3, für die Management Review Nr. 105 vollständig gelesen. Die Werte sind aus der Abbildung gerundet (1.193,3; 717,9; 593,5; 552,2). Daten von 1974; ein Triebwerkstyp."),
          source: ["rcm-nowlan-heap-1978"],
        },
        {
          id: "iv-evidence", layer: "concept",
          title: [x("The errors", "Gabimet", "Die Fehler"), x("of maintenance", "e mirëmbajtjes", "der Instandhaltung")],
          lead: x(
            "Studies of aircraft maintenance show how repairs go wrong, and under which conditions.",
            "Studimet për mirëmbajtjen e avionëve tregojnë si shkojnë keq riparimet, dhe në cilat kushte.",
            "Studien zur Flugzeuginstandhaltung zeigen, wie Reparaturen schiefgehen und unter welchen Bedingungen."),
          blocks: [
            { type: "p", text: x(
              "Hobbs and Williamson (2003) analysed 619 safety occurrences reported by aircraft maintenance staff in a questionnaire. In 96 per cent, the actions of maintenance personnel were involved. Each type of error had its own contributing factors: memory lapses were linked with fatigue, and rule violations with time pressure. In an earlier study, Hobbs and Williamson (2002) examined 99 errors reported by 72 aircraft mechanics against a task analysis of the work of 25 mechanics. Skill-based errors, slips in routine actions, appeared often because routine actions are so frequent. Once the errors were set against the opportunities for them, skill-based performance was the most reliable, rule-based less, and knowledge-based performance, when people had to work out what to do, the least. The authors suggest directing prevention at the parts of the job that depend on rules and on problem solving.",
              "Hobbs dhe Williamson (2003) analizuan 619 ngjarje sigurie të raportuara nga stafi i mirëmbajtjes së avionëve në një pyetësor. Në 96 për qind, ishin përfshirë veprimet e personelit të mirëmbajtjes. Çdo lloj gabimi kishte faktorët e vet ndikues: harresat lidheshin me lodhjen, dhe shkeljet e rregullave me presionin e kohës. Në një studim të mëparshëm, Hobbs dhe Williamson (2002) shqyrtuan 99 gabime të raportuara nga 72 mekanikë avionësh kundrejt një analize të punës së 25 mekanikëve. Gabimet e shkathtësisë, rrëshqitjet në veprimet rutinë, dilnin shpesh sepse veprimet rutinë janë kaq të shpeshta. Pasi gabimet u vunë përballë mundësive për to, puna e bazuar te shkathtësia ishte më e besueshmja, ajo e bazuar te rregullat më pak, dhe ajo e bazuar te njohuria, kur njerëzit duhej të gjenin vetë çfarë të bënin, më pak nga të gjitha. Autorët sugjerojnë që parandalimi të drejtohet te pjesët e punës që varen nga rregullat dhe nga zgjidhja e problemeve.",
              "Hobbs und Williamson (2003) analysierten 619 Sicherheitsereignisse, die Beschäftigte der Flugzeuginstandhaltung in einem Fragebogen meldeten. In 96 Prozent waren Handlungen des Instandhaltungspersonals beteiligt. Jede Fehlerart hatte eigene beitragende Faktoren: Gedächtnislücken hingen mit Ermüdung zusammen, Regelverstöße mit Zeitdruck. In einer früheren Studie untersuchten Hobbs und Williamson (2002) 99 Fehler, die 72 Flugzeugmechaniker meldeten, anhand einer Tätigkeitsanalyse der Arbeit von 25 Mechanikern. Fertigkeitsbasierte Fehler, Ausrutscher bei Routinehandlungen, traten oft auf, weil Routinehandlungen so häufig sind. Gemessen an den Gelegenheiten war fertigkeitsbasiertes Handeln am zuverlässigsten, regelbasiertes weniger und wissensbasiertes, wenn Menschen selbst herausfinden mussten, was zu tun ist, am wenigsten. Die Autoren raten, Prävention auf die Teile der Arbeit zu richten, die von Regeln und Problemlösen abhängen.") },
            { type: "callout", reading: true, text: x(
              "The last minutes of a job, under time pressure and at the end of a shift, deserve the second look.",
              "Minutat e fundit të një pune, nën presionin e kohës dhe në fund të turnit, meritojnë shikimin e dytë.",
              "Die letzten Minuten einer Arbeit, unter Zeitdruck und am Schichtende, verdienen den zweiten Blick.") },
          ],
          note: x(
            "Hobbs and Williamson (2003), Human Factors 45(2), and (2002), Ergonomics 45(4), checked at their DOI and read in their abstracts. Aviation maintenance; self-reported data. The callout is an editorial reading.",
            "Hobbs dhe Williamson (2003), Human Factors 45(2), dhe (2002), Ergonomics 45(4), kontrolluar te DOI-ja dhe lexuar në abstraktet e tyre. Mirëmbajtje aviacioni; të dhëna të vetëraportuara. Thirrja është lexim i redaksisë.",
            "Hobbs und Williamson (2003), Human Factors 45(2), und (2002), Ergonomics 45(4), an ihrer DOI geprüft und in ihren Abstracts gelesen. Luftfahrtinstandhaltung; selbst gemeldete Daten. Der Hinweis ist eine redaktionelle Lesart."),
          source: ["stops-hobbs-2003", "stops-hobbs-2002"],
        },
        {
          id: "iv-protocol", layer: "protocol",
          title: [x("Closing", "Mbyllja", "Den Auftrag"), x("the job", "e punës", "abschließen")],
          lead: x(
            "Every repair ends with a short handback, not with the technician leaving.",
            "Çdo riparim mbyllet me një dorëzim të shkurtër, jo me largimin e teknikut.",
            "Jede Reparatur endet mit einer kurzen Übergabe, nicht damit, dass der Techniker geht."),
          blocks: [
            { type: "steps", items: [
              { h: x("Book the time", "Rezervo kohën", "Zeit einplanen"), p: x("not at the end of the day, and not right before the busiest hour.", "jo në fund të ditës, dhe jo menjëherë para orës më të ngarkuar.", "nicht am Tagesende und nicht direkt vor der Hauptlast.") },
              { h: x("Run it under load", "Vëre në punë me ngarkesë", "Unter Last laufen lassen"), p: x("for a set time, with the person who will use it next.", "për një kohë të caktuar, me personin që do ta përdorë më pas.", "eine festgelegte Zeit, mit der Person, die sie als Nächstes nutzt.") },
              { h: x("Check what was opened", "Kontrollo çfarë u hap", "Prüfen, was geöffnet wurde"), p: x("covers, clamps, guards, tools counted back.", "kapakët, kapëset, mbrojtëset, veglat e numëruara prapë.", "Abdeckungen, Schellen, Schutzeinrichtungen, Werkzeug zurückgezählt.") },
              { h: x("Write the handback", "Shkruaj dorëzimin", "Übergabe notieren"), p: x("what was done, what to watch in the first days, whom to call.", "çfarë u bë, çfarë të ndiqet në ditët e para, kë të thërrasësh.", "was gemacht wurde, worauf in den ersten Tagen zu achten ist, wen man anruft.") },
            ] },
          ],
          note: x(
            "Editorial protocol, built on Nowlan and Heap (1978) and Hobbs and Williamson (2002, 2003). A proposal for local testing; it does not replace a manufacturer's instructions.",
            "Protokoll i redaksisë, i ndërtuar mbi Nowlan dhe Heap (1978) dhe Hobbs e Williamson (2002, 2003). Propozim për provë vendore; nuk zëvendëson udhëzimet e prodhuesit.",
            "Redaktionelles Protokoll auf Grundlage von Nowlan und Heap (1978) sowie Hobbs und Williamson (2002, 2003). Ein Vorschlag zur lokalen Erprobung; er ersetzt keine Herstelleranweisung."),
          source: ["rcm-nowlan-heap-1978", "stops-hobbs-2003"],
        },
      ],
    },
    {
      id: "ch-v", type: "chapter", numeral: "V",
      title: x("The jam", "Bllokimi", "Der Stau"),
      pages: [
        {
          id: "v-scene", layer: "scene", more: "decisions-you-cannot-undo",
          title: [x("The jam at the end", "Bllokimi në fund", "Der Stau am Ende"), x("of the shift", "të turnit", "der Schicht")],
          lead: x(
            "Twenty minutes to the last truck. A parcel stuck under the belt. The stop button was right there.",
            "Njëzet minuta deri te kamioni i fundit. Një pako e ngecur nën rrip. Butoni i ndalimit ishte aty pranë.",
            "Zwanzig Minuten bis zum letzten Lkw. Ein Paket unter dem Band verklemmt. Der Not-Halt war direkt daneben."),
          blocks: [
            { type: "flag", text: x("Composite depot scene, hypothetical, not a documented case", "Skenë e përbërë depoje, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Depotszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "Near the end of a late shift, a parcel jams under the return side of a conveyor. The last truck leaves in twenty minutes. An experienced loader presses the emergency stop, kneels and reaches under the belt to pull the parcel free. It is what everyone does; it takes a minute. At the other end of the line, a colleague who has not seen the stop resets the system to get the line moving again. This time the loader has already pulled the hand back. Nobody is hurt and nobody writes anything down. The next morning the shift lead hears about it by chance, and asks a question nobody can answer: what exactly is our rule for reaching into a stopped conveyor?",
              "Afër fundit të një turni të vonë, një pako ngec nën anën e kthimit të një transportieri. Kamioni i fundit niset pas njëzet minutash. Një ngarkues me përvojë shtyp ndalimin emergjent, gjunjëzohet dhe fut dorën nën rrip për ta nxjerrë pakon. Është ajo që bëjnë të gjithë; merr një minutë. Në skajin tjetër të linjës, një koleg që nuk e ka parë ndalimin e rikthen sistemin që linja të lëvizë sërish. Këtë herë ngarkuesi e ka tërhequr tashmë dorën. Askush nuk lëndohet dhe askush nuk shkruan gjë. Të nesërmen në mëngjes, drejtuesi i turnit e dëgjon rastësisht, dhe bën një pyetje që askush nuk mund ta përgjigjet: cili është saktësisht rregulli ynë për të futur dorën në një transportier të ndalur?",
              "Gegen Ende einer Spätschicht verklemmt sich ein Paket unter dem Rücklauf eines Förderbands. Der letzte Lkw fährt in zwanzig Minuten. Ein erfahrener Lader drückt den Not-Halt, kniet sich hin und greift unter das Band, um das Paket zu lösen. Das machen alle so; es dauert eine Minute. Am anderen Ende der Linie quittiert ein Kollege, der den Stopp nicht gesehen hat, das System, damit die Linie wieder läuft. Diesmal hat der Lader die Hand schon zurückgezogen. Niemand wird verletzt, und niemand schreibt etwas auf. Am nächsten Morgen hört die Schichtleitung zufällig davon und stellt eine Frage, die niemand beantworten kann: Was genau ist unsere Regel, um in ein stehendes Band zu greifen?") },
            { type: "callout", reading: true, text: x(
              "A stopped machine is not a safe machine. It is a machine waiting for someone to start it.",
              "Një makinë e ndalur nuk është makinë e sigurt. Është makinë që pret që dikush ta nisë.",
              "Eine stehende Maschine ist keine sichere Maschine. Sie wartet darauf, dass jemand sie startet.") },
          ],
          note: x(
            "Constructed illustration; the author's depot work gives the setting. No event of any employer is described. The essay named below is about decisions that cannot be undone.",
            "Ilustrim i ndërtuar; puna e autorit në depo jep mjedisin. Nuk përshkruhet asnjë ngjarje e ndonjë punëdhënësi. Eseja e përmendur më poshtë flet për vendimet që nuk mund të zhbëhen.",
            "Konstruierte Illustration; die Depotarbeit des Autors liefert das Umfeld. Es wird kein Ereignis eines Arbeitgebers beschrieben. Der unten genannte Essay handelt von Entscheidungen, die sich nicht rückgängig machen lassen."),
        },
        {
          id: "v-concept", layer: "concept",
          title: [x("A stop button", "Butoni i ndalimit", "Ein Not-Halt"), x("is not isolation", "nuk është izolim", "ist keine Trennung")],
          lead: x(
            "American, British and German rules agree: before a hand goes in, the energy must be cut off and secured.",
            "Rregullat amerikane, britanike dhe gjermane pajtohen: para se të futet një dorë, energjia duhet ndërprerë dhe siguruar.",
            "Amerikanische, britische und deutsche Regeln stimmen überein: Bevor eine Hand hineingreift, muss die Energie getrennt und gesichert sein."),
          blocks: [
            { type: "p", text: x(
              "The American standard on the control of hazardous energy, in force since 1989, covers servicing and maintenance where an unexpected start or a release of stored energy could injure someone. It states that push buttons, selector switches and other control circuit devices are not energy isolating devices, and that tags may evoke a false sense of security because they do not physically restrain anything. The British guidance to the work equipment regulations says the same of emergency stops and interlocked guards: they are not suitable as a means of isolation. Isolation means a break in the energy supply made in a secure way, so that inadvertent reconnection is not possible; where several people work on one machine, a device with several locks lets each keep their own. The German Ordinance on Industrial Safety and Health requires that work equipment can be separated from every single source of energy, that stored energy can be removed, and that responsibilities, communication between operators and maintenance staff, and a system for releasing work are set out.",
              "Standardi amerikan për kontrollin e energjisë së rrezikshme, në fuqi që nga 1989, mbulon servisin dhe mirëmbajtjen aty ku një nisje e papritur ose lirimi i energjisë së ruajtur mund të lëndojë dikë. Ai thotë se butonat, çelësat përzgjedhës dhe pajisjet e tjera të qarkut të komandimit nuk janë pajisje izolimi të energjisë, dhe se etiketat mund të krijojnë një ndjenjë të rreme sigurie sepse nuk pengojnë fizikisht asgjë. Udhëzimi britanik për rregulloren e pajisjeve të punës thotë të njëjtën gjë për ndalimet emergjente dhe mbrojtëset me bllokim: nuk janë të përshtatshme si mjet izolimi. Izolimi do të thotë një ndërprerje e furnizimit me energji e bërë në mënyrë të sigurt, që rilidhja aksidentale të mos jetë e mundur; kur disa njerëz punojnë te një makinë, një pajisje me disa dryna i lejon secilit të mbajë të vetin. Rregullorja gjermane për sigurinë në punë kërkon që pajisjet e punës të mund të ndahen nga çdo burim i vetëm energjie, që energjia e ruajtur të mund të hiqet, dhe që të përcaktohen përgjegjësitë, komunikimi mes operatorëve dhe stafit të mirëmbajtjes, dhe një sistem për lejimin e punës.",
              "Der amerikanische Standard zur Kontrolle gefährlicher Energie, seit 1989 in Kraft, gilt für Wartung und Instandhaltung, bei denen ein unerwarteter Anlauf oder die Freisetzung gespeicherter Energie jemanden verletzen könnte. Er stellt fest, dass Taster, Wahlschalter und andere Steuerstromgeräte keine Trenneinrichtungen sind und dass Anhänger ein falsches Sicherheitsgefühl erzeugen können, weil sie nichts physisch verhindern. Der britische Leitfaden zur Arbeitsmittelverordnung sagt dasselbe über Not-Halt und verriegelte Schutzeinrichtungen: Sie sind kein geeignetes Mittel der Trennung. Trennen heißt, die Energiezufuhr sicher zu unterbrechen, sodass ein versehentliches Wiedereinschalten nicht möglich ist; arbeiten mehrere Personen an einer Maschine, erlaubt eine Einrichtung mit mehreren Schlössern jedem ein eigenes. Die deutsche Betriebssicherheitsverordnung verlangt, dass Arbeitsmittel von jeder einzelnen Energiequelle sicher getrennt werden können, dass gespeicherte Energie beseitigt werden kann und dass Verantwortlichkeiten, die Verständigung zwischen Bedien- und Instandhaltungspersonal und ein System zur Freigabe von Arbeiten festgelegt sind.") },
          ],
          note: x(
            "OSHA 29 CFR 1910.147, paragraphs (a), (b) and (c)(7); HSE L22 (2014), paragraphs 195 to 197; BetrSichV § 8(5) and § 10(3); all read in full for the Management Review No. 150. A summary, not legal advice; the national rules apply in full.",
            "OSHA 29 CFR 1910.147, paragrafët (a), (b) dhe (c)(7); HSE L22 (2014), paragrafët 195 deri 197; BetrSichV § 8(5) dhe § 10(3); të gjitha lexuar të plota për Management Review nr. 150. Përmbledhje, jo këshillë ligjore; rregullat kombëtare vlejnë të plota.",
            "OSHA 29 CFR 1910.147, Absätze (a), (b) und (c)(7); HSE L22 (2014), Randnummern 195 bis 197; BetrSichV § 8 Abs. 5 und § 10 Abs. 3; alle für die Management Review Nr. 150 vollständig gelesen. Eine Zusammenfassung, keine Rechtsberatung; es gelten die nationalen Regeln im Ganzen."),
          source: ["lockout-osha-1910-147", "lockout-hse-l22-2014", "lockout-betrsichv"],
        },
        {
          id: "v-evidence", layer: "concept",
          title: [x("Where people", "Ku vdesin", "Wo Menschen"), x("die at machines", "njerëzit te makinat", "an Maschinen sterben")],
          lead: x(
            "Maintenance is a small part of the working day and a large part of the deaths.",
            "Mirëmbajtja është një pjesë e vogël e ditës së punës dhe një pjesë e madhe e vdekjeve.",
            "Instandhaltung ist ein kleiner Teil des Arbeitstags und ein großer Teil der Todesfälle."),
          blocks: [
            { type: "p", text: x(
              "EU-OSHA (2010) reported that, in figures from several European countries, around 10 to 20 per cent of all fatal accidents at work in 2006 were related to maintenance, most of them during corrective work. In Germany in 2006, 17 of 56 fatal maintenance accidents happened while clearing faults. Of 499 such deaths between 2000 and 2006, 125 were in firms with one to nine employees. The agency notes that maintenance is often done under pressure to restart a stalled process, and describes a case from 2003: the ignition key of a compost mixer was left in and the main switch was not locked; another employee, who did not know about the work, started the machine. In the United States, Bulzacchelli and colleagues (2008) reviewed OSHA summaries of fatal lockout-related incidents in manufacturing from 1984 to 1997. Being caught in or between parts was the most common mechanism; typical scenarios were cleaning a mixer or blender and cleaning a conveyor. Lockout was not even attempted in at least 58.8 per cent of the incidents.",
              "EU-OSHA (2010) raportoi se, sipas shifrave nga disa vende evropiane, rreth 10 deri 20 për qind e të gjitha aksidenteve vdekjeprurëse në punë në 2006 lidheshin me mirëmbajtjen, shumica gjatë punës korrigjuese. Në Gjermani në 2006, 17 nga 56 aksidente vdekjeprurëse në mirëmbajtje ndodhën gjatë heqjes së defekteve. Nga 499 vdekje të tilla mes 2000 dhe 2006, 125 ishin në firma me një deri nëntë punonjës. Agjencia vë re se mirëmbajtja shpesh bëhet nën presion për të rinisur një proces të ndalur, dhe përshkruan një rast nga 2003: çelësi i ndezjes së një përzierëseje komposti ishte lënë brenda dhe çelësi kryesor nuk ishte bllokuar; një punonjës tjetër, që nuk dinte për punën, e ndezi makinën. Në Shtetet e Bashkuara, Bulzacchelli dhe kolegët (2008) shqyrtuan përmbledhjet e OSHA-s për ngjarjet vdekjeprurëse të lidhura me bllokimin në industrinë prodhuese nga 1984 deri 1997. Mënyra më e shpeshtë ishte zënia brenda ose mes pjesëve; skenarët tipikë ishin pastrimi i një përzierëseje ose blenderi dhe pastrimi i një transportieri. Bllokimi nuk u provua as në të paktën 58,8 për qind të ngjarjeve.",
              "EU-OSHA (2010) berichtete, dass nach Zahlen aus mehreren europäischen Ländern etwa 10 bis 20 Prozent aller tödlichen Arbeitsunfälle 2006 mit Instandhaltung zusammenhingen, die meisten bei korrigierenden Arbeiten. In Deutschland geschahen 2006 17 von 56 tödlichen Instandhaltungsunfällen bei der Störungsbeseitigung. Von 499 solchen Todesfällen zwischen 2000 und 2006 ereigneten sich 125 in Betrieben mit einer bis neun Beschäftigten. Die Agentur bemerkt, dass Instandhaltung oft unter dem Druck geschieht, einen stehenden Prozess wieder anzufahren, und schildert einen Fall von 2003: Der Zündschlüssel eines Kompostmischers steckte, der Hauptschalter war nicht abgeschlossen; ein anderer Beschäftigter, der von der Arbeit nichts wusste, startete die Maschine. In den USA werteten Bulzacchelli und Kollegen (2008) OSHA-Zusammenfassungen tödlicher Unfälle mit Bezug zum Freischalten im verarbeitenden Gewerbe von 1984 bis 1997 aus. Am häufigsten wurden Menschen in oder zwischen Teilen erfasst; typisch war das Reinigen eines Mischers oder einer Förderanlage. In mindestens 58,8 Prozent der Fälle wurde Freischalten nicht einmal versucht.") },
            { type: "stats", cols: 3, items: [
              { n: x("10–20%", "10–20%", "10–20 %"), t: x("of fatal accidents at work related to maintenance, 2006", "e aksidenteve vdekjeprurëse në punë lidhur me mirëmbajtjen, 2006", "der tödlichen Arbeitsunfälle mit Bezug zur Instandhaltung, 2006"), by: x("EU-OSHA 2010", "EU-OSHA 2010", "EU-OSHA 2010") },
              { n: x("17 / 56", "17 / 56", "17 / 56"), t: x("German maintenance deaths while clearing faults, 2006", "vdekje në mirëmbajtje në Gjermani gjatë heqjes së defekteve, 2006", "Todesfälle bei Störungsbeseitigung in Deutschland, 2006"), by: x("EU-OSHA 2010", "EU-OSHA 2010", "EU-OSHA 2010") },
              { n: x("≥58.8%", "≥58,8%", "≥58,8 %"), t: x("of fatal incidents with no attempt at lockout", "e ngjarjeve vdekjeprurëse pa asnjë përpjekje për bllokim", "der tödlichen Fälle ohne Versuch des Freischaltens"), by: x("Bulzacchelli et al. 2008", "Bulzacchelli et al. 2008", "Bulzacchelli et al. 2008") },
            ] },
          ],
          note: x(
            "EU-OSHA (2010), summary, chapters 4 and 5 and table 22, read in full for the Management Review No. 150; Bulzacchelli et al. (2008), American Journal of Industrial Medicine 51(10), checked at its DOI and read in its abstract.",
            "EU-OSHA (2010), përmbledhja, kapitujt 4 dhe 5 dhe tabela 22, lexuar i plotë për Management Review nr. 150; Bulzacchelli et al. (2008), American Journal of Industrial Medicine 51(10), kontrolluar te DOI-ja dhe lexuar në abstraktin e tij.",
            "EU-OSHA (2010), Zusammenfassung, Kapitel 4 und 5 und Tabelle 22, für die Management Review Nr. 150 vollständig gelesen; Bulzacchelli et al. (2008), American Journal of Industrial Medicine 51(10), an der DOI geprüft und im Abstract gelesen."),
          source: ["lockout-euosha-2010", "stops-bulzacchelli-2008"],
        },
        {
          id: "v-protocol", layer: "protocol",
          title: [x("Six steps", "Gjashtë hapa", "Sechs Schritte"), x("before the hand goes in", "para se të futet dora", "bevor die Hand hineingreift")],
          lead: x(
            "The sequence in the American standard, written as a card for the people who clear jams.",
            "Radha e standardit amerikan, e shkruar si kartë për njerëzit që zgjidhin bllokimet.",
            "Die Reihenfolge des amerikanischen Standards, als Karte für die Menschen, die Störungen beheben."),
          blocks: [
            { type: "steps", items: [
              { h: x("Prepare and tell", "Përgatit dhe njofto", "Vorbereiten und Bescheid geben"), p: x("know which energy is there; tell everyone on the line.", "dije çfarë energjie ka; njofto të gjithë në linjë.", "wissen, welche Energie vorhanden ist; alle an der Linie informieren.") },
              { h: x("Shut down", "Fike", "Abschalten"), p: x("the normal way, not only with the emergency stop.", "në mënyrën normale, jo vetëm me ndalimin emergjent.", "auf normalem Weg, nicht nur mit dem Not-Halt.") },
              { h: x("Isolate", "Izoloje", "Trennen"), p: x("at the isolator, from every source: power, air, hydraulics.", "te ndërprerësi, nga çdo burim: rrymë, ajër, hidraulikë.", "am Trennschalter, von jeder Quelle: Strom, Luft, Hydraulik.") },
              { h: x("Lock, one lock per person", "Blloko, një dryn për person", "Abschließen, ein Schloss pro Person"), p: x("the key stays with the person who will reach in.", "çelësi mbetet te personi që do të fusë dorën.", "der Schlüssel bleibt bei der Person, die hineingreift.") },
              { h: x("Release stored energy", "Liro energjinë e ruajtur", "Gespeicherte Energie ablassen"), p: x("tension, pressure, gravity, moving parts coming to rest.", "tension, presion, rëndesë, pjesë në lëvizje që ndalen.", "Spannung, Druck, Schwerkraft, auslaufende Teile.") },
              { h: x("Try to start it", "Provo ta nisësh", "Startversuch"), p: x("verify nothing moves; then work. Only the person who put the lock on takes it off.", "verifiko që asgjë nuk lëviz; pastaj puno. Vetëm personi që vuri drynin e heq.", "prüfen, dass sich nichts bewegt; dann arbeiten. Nur wer das Schloss anbrachte, nimmt es ab.") },
            ] },
          ],
          note: x(
            "Editorial card, after OSHA 1910.147 (d)(1) to (6) and (e)(3). Where minor routine servicing is allowed with other effective protection, the employer's procedure applies. Not legal advice.",
            "Kartë e redaksisë, sipas OSHA 1910.147 (d)(1) deri (6) dhe (e)(3). Aty ku lejohet servis i vogël rutinë me mbrojtje tjetër efektive, vlen procedura e punëdhënësit. Jo këshillë ligjore.",
            "Redaktionelle Karte nach OSHA 1910.147 (d)(1) bis (6) und (e)(3). Wo kleine Routinearbeiten mit anderem wirksamem Schutz erlaubt sind, gilt das Verfahren des Arbeitgebers. Keine Rechtsberatung."),
          source: ["lockout-osha-1910-147"],
        },
      ],
    },
    {
      id: "ch-vi", type: "chapter", numeral: "VI",
      title: x("The lock that has to stick", "Dryni që duhet të zërë vend", "Das Schloss, das sich durchsetzen muss"),
      pages: [
        {
          id: "vi-scene", layer: "scene", more: "i-should-know-this-by-now",
          title: [x("The procedure", "Procedura", "Das Verfahren"), x("in the drawer", "në sirtar", "in der Schublade")],
          lead: x(
            "The site had a lockout procedure, a box of locks and a training record. Nobody had used a lock in months.",
            "Vendi kishte një procedurë bllokimi, një kuti me dryna dhe një regjistër trajnimi. Askush nuk kishte përdorur dryn prej muajsh.",
            "Der Standort hatte ein Freischaltverfahren, eine Kiste Schlösser und einen Schulungsnachweis. Seit Monaten hatte niemand ein Schloss benutzt."),
          blocks: [
            { type: "flag", text: x("Composite scene, hypothetical, not a documented case", "Skenë e përbërë, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Szene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "After the jam, the shift lead looks for the rules. They exist: a procedure written two years ago for an audit, signed training sheets, a red box of padlocks in the technician's room. The isolator for the conveyor is behind a stack of pallets. The padlocks have no names on them and there are fewer than there are loaders. New staff learned the job from colleagues, who learned it from colleagues, and the way they learned to clear a jam is the stop button and a quick hand. Nobody broke the rule on purpose. The rule never became part of the work.",
              "Pas bllokimit, drejtuesi i turnit kërkon rregullat. Ekzistojnë: një procedurë e shkruar dy vjet më parë për një auditim, fletë trajnimi të nënshkruara, një kuti e kuqe me dryna në dhomën e teknikut. Ndërprerësi i transportierit është pas një grumbulli paletash. Drynat nuk kanë emra dhe janë më pak se ngarkuesit. Stafi i ri e mësoi punën nga kolegët, që e mësuan nga kolegët, dhe mënyra si mësuan të zgjidhin një bllokim është butoni i ndalimit dhe një dorë e shpejtë. Askush nuk e shkeli rregullin me qëllim. Rregulli nuk u bë kurrë pjesë e punës.",
              "Nach dem Stau sucht die Schichtleitung die Regeln. Es gibt sie: ein vor zwei Jahren für ein Audit geschriebenes Verfahren, unterschriebene Schulungsbögen, eine rote Kiste mit Vorhängeschlössern im Technikraum. Der Trennschalter des Bandes steht hinter einem Stapel Paletten. Die Schlösser tragen keine Namen, und es sind weniger als Lader. Neue Beschäftigte lernten die Arbeit von Kollegen, die sie von Kollegen lernten, und gelernt haben sie, einen Stau mit Not-Halt und schneller Hand zu lösen. Niemand brach die Regel absichtlich. Die Regel wurde nie Teil der Arbeit.") },
            { type: "callout", reading: true, text: x(
              "A procedure that is harder than the shortcut will lose to the shortcut.",
              "Një procedurë që është më e vështirë se rruga e shkurtër do të humbasë nga rruga e shkurtër.",
              "Ein Verfahren, das schwerer ist als die Abkürzung, verliert gegen die Abkürzung.") },
          ],
          note: x(
            "Constructed illustration; no site or employer is described. The essay named below is about why the question \"why do we do this?\" gets harder over the years.",
            "Ilustrim i ndërtuar; nuk përshkruhet asnjë vend ose punëdhënës. Eseja e përmendur më poshtë flet pse pyetja \"pse e bëjmë këtë?\" bëhet më e vështirë me vitet.",
            "Konstruierte Illustration; kein Standort und kein Arbeitgeber wird beschrieben. Der unten genannte Essay handelt davon, warum die Frage „Warum machen wir das?“ mit den Jahren schwerer wird."),
        },
        {
          id: "vi-concept", layer: "concept",
          title: [x("A rule on paper,", "Një rregull në letër,", "Eine Regel auf Papier,"), x("a lock on the switch", "një dryn në çelës", "ein Schloss am Schalter")],
          lead: x(
            "A national standard did not show a measurable effect on deaths. A programme in small workshops changed what was on the machines.",
            "Një standard kombëtar nuk tregoi efekt të matshëm te vdekjet. Një program në punishte të vogla ndryshoi atë që ishte te makinat.",
            "Ein nationaler Standard zeigte keine messbare Wirkung auf Todesfälle. Ein Programm in kleinen Werkstätten änderte, was an den Maschinen war."),
          blocks: [
            { type: "p", text: x(
              "Bulzacchelli and colleagues (2007) tested whether the American standard, in effect from 1990, reduced machinery-related deaths in manufacturing. The crude rate fell by 4.59 per cent a year from 1990 to 2001, but once demographic and economic factors were controlled, the estimated effect of the standard was a small, non-significant increase of 0.05 deaths per 100,000 workers. They found no evidence that the standard decreased deaths relative to other trends, and suggest that some employers had used lockout before and others complied little after. Parker and colleagues (2016) worked with 160 small metal fabrication shops, auditing 1,912 machines before and again after 12 months. Scores for written lockout procedures at the machine rose from 8 to 33 per cent of checklist items, and for the shops' lockout programmes from 55 to 76; 42 of the 105 shops without a safety committee created one. There was no control group.",
              "Bulzacchelli dhe kolegët (2007) testuan nëse standardi amerikan, në fuqi nga 1990, i uli vdekjet nga makineritë në industrinë prodhuese. Norma bruto ra me 4,59 për qind në vit nga 1990 deri 2001, por pasi u kontrolluan faktorët demografikë dhe ekonomikë, efekti i vlerësuar i standardit ishte një rritje e vogël, jo e rëndësishme, prej 0,05 vdekjesh për 100.000 punonjës. Ata nuk gjetën prova që standardi të ketë ulur vdekjet krahasuar me prirjet e tjera, dhe sugjerojnë se disa punëdhënës e përdornin bllokimin më parë dhe të tjerë e zbatuan pak më pas. Parker dhe kolegët (2016) punuan me 160 punishte të vogla metalike, duke kontrolluar 1.912 makina para dhe sërish pas 12 muajsh. Pikët për procedurat e shkruara të bllokimit te makina u rritën nga 8 në 33 për qind të pikave të listës, dhe për programet e bllokimit të punishteve nga 55 në 76; 42 nga 105 punishtet pa komitet sigurie krijuan një. Nuk kishte grup kontrolli.",
              "Bulzacchelli und Kollegen (2007) prüften, ob der amerikanische Standard, seit 1990 wirksam, die Todesfälle durch Maschinen im verarbeitenden Gewerbe senkte. Die rohe Rate fiel von 1990 bis 2001 um 4,59 Prozent pro Jahr, doch unter Kontrolle demografischer und wirtschaftlicher Faktoren war der geschätzte Effekt des Standards ein kleiner, nicht signifikanter Anstieg um 0,05 Todesfälle je 100.000 Beschäftigte. Sie fanden keinen Beleg, dass der Standard die Todesfälle gegenüber anderen Trends senkte, und vermuten, dass manche Arbeitgeber schon vorher freischalteten und andere danach wenig umsetzten. Parker und Kollegen (2016) arbeiteten mit 160 kleinen Metallbaubetrieben und prüften 1.912 Maschinen vorher und erneut nach 12 Monaten. Die Werte für schriftliche Freischaltverfahren an der Maschine stiegen von 8 auf 33 Prozent der Prüfpunkte, die für die Freischaltprogramme der Betriebe von 55 auf 76; 42 der 105 Betriebe ohne Sicherheitsausschuss gründeten einen. Es gab keine Kontrollgruppe.") },
            { type: "pairs", from: x("Before", "Para", "Vorher"), to: x("After 12 months", "Pas 12 muajsh", "Nach 12 Monaten"), max: 100, label: x("Audit scores, per cent of checklist items present, 160 small metal shops, Parker et al. (2016)", "Pikët e kontrollit, në përqind të pikave të listës të pranishme, 160 punishte të vogla metalike, Parker et al. (2016)", "Prüfwerte in Prozent der vorhandenen Prüfpunkte, 160 kleine Metallbetriebe, Parker et al. (2016)"), rows: [
              { k: x("Lockable disconnects", "Ndërprerës që bllokohen", "Abschließbare Trennschalter"), a: 88, an: "88", b: 92, bn: "92" },
              { k: x("Lockout programme", "Program bllokimi", "Freischaltprogramm"), a: 55, an: "55", b: 76, bn: "76" },
              { k: x("Written lockout procedures", "Procedura bllokimi të shkruara", "Schriftliche Freischaltverfahren"), a: 8, an: "8", b: 33, bn: "33", alert: true },
            ] },
          ],
          note: x(
            "Bulzacchelli et al. (2007), Injury Prevention 13(5), checked at its DOI and read in its abstract; Parker et al. (2016), Journal of Occupational and Environmental Medicine 58(9), tables 2 and 4 to 6, read in full for the Management Review No. 150. The programme score comes from the owner interview; the other scores from the machines.",
            "Bulzacchelli et al. (2007), Injury Prevention 13(5), kontrolluar te DOI-ja dhe lexuar në abstraktin e tij; Parker et al. (2016), Journal of Occupational and Environmental Medicine 58(9), tabelat 2 dhe 4 deri 6, lexuar i plotë për Management Review nr. 150. Pikët e programit vijnë nga intervista me pronarin; pikët e tjera nga makinat.",
            "Bulzacchelli et al. (2007), Injury Prevention 13(5), an der DOI geprüft und im Abstract gelesen; Parker et al. (2016), Journal of Occupational and Environmental Medicine 58(9), Tabellen 2 und 4 bis 6, für die Management Review Nr. 150 vollständig gelesen. Der Programmwert stammt aus dem Gespräch mit dem Inhaber, die übrigen Werte von den Maschinen."),
          source: ["stops-bulzacchelli-2007", "lockout-parker-2016"],
        },
        {
          id: "vi-protocol", layer: "protocol",
          title: [x("Thirty days", "Tridhjetë ditë", "Dreißig Tage"), x("with one machine", "me një makinë", "mit einer Maschine")],
          lead: x(
            "A month to find out where the time of one machine goes, and how people really clear its jams.",
            "Një muaj për të zbuluar ku shkon koha e një makine, dhe si i zgjidhin vërtet njerëzit bllokimet e saj.",
            "Ein Monat, um herauszufinden, wohin die Zeit einer Maschine geht und wie Menschen ihre Störungen wirklich beheben."),
          blocks: [
            { type: "rows", compact: true, items: [
              { h: x("Week 1", "Java 1", "Woche 1"), p: x("Pick the machine that stops the operation most. Record every stop with a reason, including the short ones.", "Zgjidh makinën që e ndal më shumë operacionin. Regjistro çdo ndalesë me një arsye, edhe të shkurtrat.", "Die Maschine wählen, die den Betrieb am meisten aufhält. Jeden Stopp mit Grund erfassen, auch die kurzen.") },
              { h: x("Week 2", "Java 2", "Woche 2"), p: x("Watch three jams being cleared. Where is the isolator, how far is it, are there enough named locks?", "Vëzhgo si zgjidhen tri bllokime. Ku është ndërprerësi, sa larg është, a ka mjaft dryna me emër?", "Drei Störungsbehebungen beobachten. Wo ist der Trennschalter, wie weit weg, gibt es genug Schlösser mit Namen?") },
              { h: x("Week 3", "Java 3", "Woche 3"), p: x("For the ten items that fail most, ask the four questions of chapter III. Drop one task that prevents nothing.", "Për dhjetë pjesët që prishen më shumë, bëj katër pyetjet e kapitullit III. Hiq një detyrë që nuk parandalon asgjë.", "Für die zehn häufigsten Ausfallteile die vier Fragen aus Kapitel III stellen. Eine Aufgabe streichen, die nichts verhindert.") },
              { h: x("Week 4", "Java 4", "Woche 4"), p: x("Agree one change with the people who run it: a closer isolator, named locks, a reject chute that avoids a reach.", "Bini dakord për një ndryshim me njerëzit që e drejtojnë: një ndërprerës më afër, dryna me emër, një kanal refuzimesh që shmang futjen e dorës.", "Mit den Bedienenden eine Änderung vereinbaren: näherer Trennschalter, Schlösser mit Namen, eine Rutsche, die das Hineingreifen erspart.") },
            ] },
          ],
          note: x(
            "Editorial protocol, built on Hedman et al. (2016), Nowlan and Heap (1978), Bulzacchelli et al. (2008) and Parker et al. (2016). A proposal for local testing, with the people who do the work; it records no names of staff.",
            "Protokoll i redaksisë, i ndërtuar mbi Hedman et al. (2016), Nowlan dhe Heap (1978), Bulzacchelli et al. (2008) dhe Parker et al. (2016). Propozim për provë vendore, me njerëzit që bëjnë punën; nuk regjistron emra të stafit.",
            "Redaktionelles Protokoll auf Grundlage von Hedman et al. (2016), Nowlan und Heap (1978), Bulzacchelli et al. (2008) und Parker et al. (2016). Ein Vorschlag zur lokalen Erprobung mit den Menschen, die die Arbeit tun; es erfasst keine Namen von Beschäftigten."),
          source: ["oee-hedman-2016", "rcm-nowlan-heap-1978", "stops-bulzacchelli-2008", "lockout-parker-2016"],
        },
      ],
    },
    {
      id: "tool", tool: "/tools/maintenance-planner/",
      kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: [x("One card.", "Një kartë.", "Eine Karte."), x("One stop.", "Një ndalesë.", "Ein Stopp.")],
      lead: x(
        "The Machine Stop Card: seven questions for every stop that needs a hand in the machine. It records no names and judges no person.",
        "Karta e ndalimit të makinës: shtatë pyetje për çdo ndalesë që kërkon një dorë brenda makinës. Nuk regjistron emra dhe nuk gjykon asnjë person.",
        "Die Karte des Maschinenstopps: sieben Fragen für jeden Stopp, bei dem eine Hand in die Maschine muss. Sie erfasst keine Namen und beurteilt keine Person."),
      blocks: [
        { type: "form", items: [
          { h: x("The machine", "Makina", "Die Maschine"), hint: x("which one, where, and how critical: does its stop halt the operation or create a risk?", "cila, ku, dhe sa kritike: a e ndal ndalesa e saj operacionin ose krijon rrezik?", "welche, wo und wie kritisch: hält ihr Stopp den Betrieb an oder schafft er ein Risiko?") },
          { h: x("The stop", "Ndalesa", "Der Stopp"), hint: x("start, end and reason: jam, wear, sensor, electrical, damage, other.", "fillimi, fundi dhe arsyeja: bllokim, konsumim, sensor, elektrik, dëmtim, tjetër.", "Beginn, Ende und Grund: Stau, Verschleiß, Sensor, Elektrik, Schaden, Sonstiges.") },
          { h: x("The energy", "Energjia", "Die Energie"), hint: x("power, air, hydraulics, gravity, stored tension: where is each isolated?", "rrymë, ajër, hidraulikë, rëndesë, tension i ruajtur: ku izolohet secila?", "Strom, Luft, Hydraulik, Schwerkraft, gespeicherte Spannung: wo wird jede getrennt?") },
          { h: x("The lock", "Dryni", "Das Schloss"), hint: x("was it isolated and locked, by whom, and was a start attempted before work?", "a u izolua dhe u bllokua, nga kush, dhe a u provua nisja para punës?", "wurde getrennt und abgeschlossen, von wem, und gab es vor der Arbeit einen Startversuch?") },
          { h: x("The shortcut", "Rruga e shkurtër", "Die Abkürzung"), hint: x("what makes reaching in easier than locking: distance, time, too few locks?", "çfarë e bën futjen e dorës më të lehtë se bllokimin: largësia, koha, shumë pak dryna?", "was macht Hineingreifen leichter als Abschließen: Weg, Zeit, zu wenige Schlösser?") },
          { h: x("The handback", "Dorëzimi", "Die Übergabe"), hint: x("was the machine run under load and checked before going back to work?", "a u vu makina në punë me ngarkesë dhe u kontrollua para se të kthehej në punë?", "lief die Maschine unter Last und wurde sie geprüft, bevor sie zurückging?") },
          { h: x("Decision", "Vendimi", "Entscheidung"), hint: x("a design change, a task to add or drop, or no action; and who owns it.", "një ndryshim projekti, një detyrë për të shtuar ose hequr, ose asnjë veprim; dhe kush e ka në dorë.", "eine Konstruktionsänderung, eine Aufgabe hinzufügen oder streichen, oder keine Maßnahme; und wer sie verantwortet.") },
        ] },
      ],
      note: x(
        "Decision gate: the card does not replace the employer's lockout procedure, the risk assessment, statutory checks or the manufacturer's instructions. It is an editorial proposal; the Maintenance Planner on this site plans tasks and statutory checks per asset, records breakdowns by cause, such as a jam or blockage, and shows the time between breakdowns and the time to repair where there is enough data.",
        "Pika e vendimit: karta nuk zëvendëson procedurën e bllokimit të punëdhënësit, vlerësimin e rrezikut, kontrollet ligjore ose udhëzimet e prodhuesit. Është propozim i redaksisë; Maintenance Planner në këtë faqe planifikon detyrat dhe kontrollet ligjore për çdo pajisje, regjistron prishjet sipas shkakut, si bllokimi ose pengimi, dhe tregon kohën mes prishjeve dhe kohën e riparimit kur ka mjaft të dhëna.",
        "Entscheidungspunkt: Die Karte ersetzt weder das Freischaltverfahren des Arbeitgebers noch die Gefährdungsbeurteilung, gesetzliche Prüfungen oder Herstelleranweisungen. Sie ist ein redaktioneller Vorschlag; der Maintenance Planner auf dieser Seite plant Aufgaben und gesetzliche Prüfungen je Anlage, erfasst Ausfälle nach Ursache, etwa Stau oder Blockade, und zeigt die Zeit zwischen Ausfällen und die Reparaturzeit, wo genug Daten vorliegen."),
      source: ["lockout-osha-1910-147", "lockout-hse-l22-2014"],
    },
    {
      id: "closing",
      kicker: x("Closing essay", "Eseja e mbylljes", "Schlussessay"),
      title: [x("The machine", "Makina", "Die Maschine"), x("and the hand", "dhe dora", "und die Hand")],
      lead: x(
        "Machine time is measured to the minute. The minute in which someone reaches inside is rarely managed at all.",
        "Koha e makinës matet deri në minutë. Minuta në të cilën dikush fut dorën brenda rrallë menaxhohet fare.",
        "Maschinenzeit wird auf die Minute gemessen. Die Minute, in der jemand hineingreift, wird kaum gesteuert."),
      blocks: [
        { type: "p", text: x(
          "The first twenty volumes of this treatise followed the work, the people who do it and the numbers that describe it. The twenty-first looks at the machines the work depends on. Their time is lost less in the dramatic breakdown than in the small stops nobody records, and a system that assumes perfection when nobody enters a reason will report a machine that does not exist. Their failures come less often with age than the maintenance plan assumes, and a repair can bring the failure it was meant to prevent. And when they stop, the pressure to restart meets a hand that is quicker than a lock. None of this is new: the airline's curves are almost fifty years old, and the rules on isolation are older than many of the people who now clear the jams. What is missing is rarely knowledge. It is the closer isolator, the named lock, the minute allowed for both.",
          "Njëzet vëllimet e para të këtij traktati ndoqën punën, njerëzit që e bëjnë dhe numrat që e përshkruajnë. I njëzetenjëti shikon makinat nga të cilat varet puna. Koha e tyre humbet më pak te prishja dramatike sesa te ndalesat e vogla që nuk i regjistron askush, dhe një sistem që supozon përsosmëri kur askush nuk fut një arsye do të raportojë një makinë që nuk ekziston. Prishjet e tyre vijnë me moshën më rrallë nga sa supozon plani i mirëmbajtjes, dhe një riparim mund të sjellë prishjen që duhej të parandalonte. Dhe kur ndalen, presioni për t'i rinisur takon një dorë që është më e shpejtë se një dryn. Asgjë nga këto nuk është e re: kurbat e linjës ajrore janë gati pesëdhjetë vjeç, dhe rregullat për izolimin janë më të vjetra se shumë nga njerëzit që sot zgjidhin bllokimet. Ajo që mungon rrallë është njohuria. Është ndërprerësi më afër, dryni me emër, minuta e lejuar për të dyja.",
          "Die ersten zwanzig Bände dieses Traktats folgten der Arbeit, den Menschen, die sie tun, und den Zahlen, die sie beschreiben. Der einundzwanzigste betrachtet die Maschinen, von denen die Arbeit abhängt. Ihre Zeit geht weniger im spektakulären Ausfall verloren als in den kleinen Stopps, die niemand erfasst, und ein System, das Perfektion annimmt, wenn niemand einen Grund eingibt, meldet eine Maschine, die es nicht gibt. Ihre Ausfälle kommen seltener mit dem Alter, als der Instandhaltungsplan annimmt, und eine Reparatur kann den Ausfall bringen, den sie verhindern sollte. Und wenn sie stehen, trifft der Druck zum Wiederanlauf auf eine Hand, die schneller ist als ein Schloss. Nichts davon ist neu: Die Kurven der Fluggesellschaft sind fast fünfzig Jahre alt, und die Regeln zum Trennen sind älter als viele der Menschen, die heute Störungen beheben. Was fehlt, ist selten Wissen. Es ist der nähere Trennschalter, das Schloss mit Namen, die Minute, die für beides eingeplant ist.") },
        { type: "callout", reading: true, text: x(
          "Do not ask how long the machine was down. Ask how the people got it going again.",
          "Mos pyet sa kohë qëndroi makina e ndalur. Pyet si e vunë njerëzit sërish në punë.",
          "Nicht fragen, wie lange die Maschine stand. Fragen, wie die Menschen sie wieder in Gang brachten.") },
      ],
      note: x(
        "Editorial essay. No machine, stop or accident is attributed to any named employer or person.",
        "Ese e redaksisë. Asnjë makinë, ndalesë ose aksident nuk i atribuohet ndonjë punëdhënësi ose personi me emër.",
        "Redaktioneller Essay. Keine Maschine, kein Stopp und kein Unfall wird einem benannten Arbeitgeber oder einer Person zugeschrieben."),
    },
    {
      id: "method",
      kicker: x("Method", "Metoda", "Methode"),
      title: [x("Where the evidence", "Nga vjen", "Woher die Belege"), x("comes from", "prova", "kommen")],
      lead: x(
        "An evidence-informed editorial synthesis, not original field research: sixteen sources, from field studies and an airline report to rules, accident statistics and evaluations, each with its limits. Scenes, protocols and the card are editorial.",
        "Një sintezë editoriale e mbështetur në prova, jo kërkim origjinal në terren: gjashtëmbëdhjetë burime, nga studime në terren dhe një raport i një linje ajrore te rregulla, statistika aksidentesh dhe vlerësime, secili me kufijtë e vet. Skenat, protokollet dhe karta janë të redaksisë.",
        "Eine evidenzgestützte redaktionelle Synthese, keine eigene Feldforschung: sechzehn Quellen, von Feldstudien und einem Bericht einer Fluggesellschaft bis zu Regeln, Unfallstatistiken und Evaluationen, jede mit ihren Grenzen. Szenen, Protokolle und die Karte sind redaktionell."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Equipment effectiveness", "Efektiviteti i pajisjeve", "Anlageneffektivität"), p: x("Hedman et al. (2016), 884 machines; Bengtsson et al. (2022); Ljungberg (1998); Ylipää et al. (2017), 98 companies; Muchiri and Pintelon (2008).", "Hedman et al. (2016), 884 makina; Bengtsson et al. (2022); Ljungberg (1998); Ylipää et al. (2017), 98 kompani; Muchiri dhe Pintelon (2008).", "Hedman et al. (2016), 884 Maschinen; Bengtsson et al. (2022); Ljungberg (1998); Ylipää et al. (2017), 98 Unternehmen; Muchiri und Pintelon (2008).") },
          { h: x("Reliability and errors", "Besueshmëria dhe gabimet", "Zuverlässigkeit und Fehler"), p: x("Nowlan and Heap (1978); NASA (2008); Hobbs and Williamson (2002), 99 errors; (2003), 619 occurrences.", "Nowlan dhe Heap (1978); NASA (2008); Hobbs dhe Williamson (2002), 99 gabime; (2003), 619 ngjarje.", "Nowlan und Heap (1978); NASA (2008); Hobbs und Williamson (2002), 99 Fehler; (2003), 619 Ereignisse.") },
          { h: x("Rules", "Rregulla", "Regeln"), p: x("OSHA 29 CFR 1910.147; HSE L22 (2014); BetrSichV.", "OSHA 29 CFR 1910.147; HSE L22 (2014); BetrSichV.", "OSHA 29 CFR 1910.147; HSE L22 (2014); BetrSichV.") },
          { h: x("Accidents and evaluations", "Aksidente dhe vlerësime", "Unfälle und Evaluationen"), p: x("EU-OSHA (2010); Bulzacchelli et al. (2007), time series 1980–2001; (2008), 1984–1997; Parker et al. (2016), 160 shops.", "EU-OSHA (2010); Bulzacchelli et al. (2007), seri kohore 1980–2001; (2008), 1984–1997; Parker et al. (2016), 160 punishte.", "EU-OSHA (2010); Bulzacchelli et al. (2007), Zeitreihe 1980–2001; (2008), 1984–1997; Parker et al. (2016), 160 Betriebe.") },
        ] },
        { type: "p", text: x(
          "The protocols and the Machine Stop Card are editorial proposals for local testing, not validated instruments, employer procedures or legal advice. Nine sources were read in full for the Management Review Nos. 48, 105 and 150; Ljungberg (1998), Ylipää et al. (2017) and Muchiri and Pintelon (2008) were used as No. 48 read them, and Bulzacchelli et al. (2007, 2008) and Hobbs and Williamson (2002, 2003) were read in their abstracts, and the source list says so.",
          "Protokollet dhe Karta e ndalimit të makinës janë propozime të redaksisë për provë vendore, jo instrumente të vërtetuara, procedura të punëdhënësve ose këshilla ligjore. Nëntë burime u lexuan të plota për Management Review nr. 48, 105 dhe 150; Ljungberg (1998), Ylipää et al. (2017) dhe Muchiri e Pintelon (2008) u përdorën siç i lexoi nr. 48, ndërsa Bulzacchelli et al. (2007, 2008) dhe Hobbs e Williamson (2002, 2003) u lexuan në abstraktet e tyre, dhe lista e burimeve e thotë.",
          "Die Protokolle und die Karte des Maschinenstopps sind redaktionelle Vorschläge zur lokalen Erprobung, keine validierten Instrumente, Verfahren eines Arbeitgebers oder Rechtsberatung. Neun Quellen wurden für die Management Review Nr. 48, 105 und 150 vollständig gelesen; Ljungberg (1998), Ylipää et al. (2017) und Muchiri und Pintelon (2008) wurden so verwendet, wie Nr. 48 sie las, und Bulzacchelli et al. (2007, 2008) sowie Hobbs und Williamson (2002, 2003) in ihren Abstracts gelesen, und die Quellenliste sagt es.") },
      ],
      note: x(
        "Every source is cited on the next page; the four new records were checked against the publishers' metadata and their abstracts.",
        "Çdo burim citohet në faqen tjetër; katër regjistrimet e reja u kontrolluan kundrejt të dhënave të botuesve dhe abstrakteve të tyre.",
        "Jede Quelle wird auf der nächsten Seite genannt; die vier neuen Einträge wurden mit den Verlagsdaten und ihren Abstracts abgeglichen."),
      source: ["oee-hedman-2016", "oee-bengtsson-2022", "oee-ljungberg-1998", "oee-ylipaa-2017", "oee-muchiri-pintelon-2008", "rcm-nowlan-heap-1978", "rcm-nasa-2008", "stops-hobbs-2003", "stops-hobbs-2002", "lockout-osha-1910-147", "lockout-hse-l22-2014", "lockout-betrsichv", "lockout-euosha-2010", "stops-bulzacchelli-2008", "stops-bulzacchelli-2007", "lockout-parker-2016"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
