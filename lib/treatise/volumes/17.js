// Operational treatise, Volume 17: The longest minutes, why customers judge the wait before they judge the service.
// Block: Operations. Facts and their sources: docs/revista/traktati-operacional.md. The research is the literature on
// the psychology of waiting: Maister 1985, Larson 1987, Katz & Martin 1989, Spechbach et al. 2019 and HSE's INDG69
// (all read in full for the Management Review No. 110, whose fact table this volume follows), with Taylor 1994, Hui &
// Tse 1996, Antonides, Verhoef & van Aalst 2002, Zhou & Soman 2003, Munichor & Rafaeli 2007, Buell & Norton 2011 and
// Lu et al. 2013, checked at their DOI and read in their abstracts. There is no PDF of the author for this volume: it
// was written for the site in the three languages, on the plan of the volumes before it. Six chapters in the three
// layers; three charts, all sourced. Every scene is constructed or a reported case and says so; no waiting data of
// any employer are used.
import { x } from "../common.js";

export default {
  number: 17,
  numeral: "XVII",
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The longest minutes:", "Minutat më të gjata:", "Die längsten Minuten:"), x("why customers judge the wait before they judge the service", "pse klientët e gjykojnë pritjen para se të gjykojnë shërbimin", "warum Kunden das Warten beurteilen, bevor sie den Service beurteilen")],
  sub: x(
    "Six chapters on felt time, the clock in the head, uncertainty and silence, what to tell people, fair lines and showing the work.",
    "Gjashtë kapituj për kohën e ndier, orën në kokë, pasigurinë dhe heshtjen, çfarë t'u thuash njerëzve, radhët e drejta dhe shfaqjen e punës.",
    "Sechs Kapitel über gefühlte Zeit, die Uhr im Kopf, Ungewissheit und Schweigen, was man Menschen sagt, gerechte Schlangen und sichtbare Arbeit."),
  seo: x(
    "The longest minutes, an operational treatise: the psychology of waiting, from Maister and Larson to the Waiting Line Card.",
    "Minutat më të gjata, traktat operacional: psikologjia e pritjes, nga Maister e Larson te Karta e radhës së pritjes.",
    "Die längsten Minuten, operativer Traktat: die Psychologie des Wartens, von Maister und Larson zur Karte der Warteschlange."),
  feature: x(
    "Volume 17 asks why the same five minutes can feel like nothing or like forever, and what an operations manager can change besides adding staff. Its six chapters move from a check-in queue, a counter with a clock, a night arrival nobody informed, a phone line, a baggage hall and a waiting room with its screens removed, to Maister, Larson, Katz and Martin, Antonides, Taylor, Spechbach, Hui and Tse, Munichor and Rafaeli, Zhou and Soman, Lu and Buell and Norton, and end with the Waiting Line Card and a 30-day wait review.",
    "Vëllimi 17 pyet pse të njëjtat pesë minuta mund të duken asgjë ose një përjetësi, dhe çfarë mund të ndryshojë një drejtues operacionesh përveç shtimit të stafit. Gjashtë kapitujt e tij shkojnë nga një radhë check-in-i, një sportel me orë, një mbërritje nate që askush nuk e informoi, një linjë telefoni, një sallë bagazhesh dhe një dhomë pritjeje pa xhama mbrojtës, te Maister, Larson, Katz e Martin, Antonides, Taylor, Spechbach, Hui e Tse, Munichor e Rafaeli, Zhou e Soman, Lu dhe Buell e Norton, dhe mbyllen me Kartën e radhës së pritjes dhe një rishikim 30-ditor të pritjes.",
    "Band 17 fragt, warum dieselben fünf Minuten wie nichts oder wie eine Ewigkeit wirken können und was eine Betriebsleitung außer mehr Personal ändern kann. Seine sechs Kapitel führen von einer Check-in-Schlange, einem Schalter mit Uhr, einer nicht informierten Nachtankunft, einer Telefonleitung, einer Gepäckhalle und einem Warteraum ohne Schutzscheiben zu Maister, Larson, Katz und Martin, Antonides, Taylor, Spechbach, Hui und Tse, Munichor und Rafaeli, Zhou und Soman, Lu sowie Buell und Norton und enden mit der Karte der Warteschlange und einer 30-Tage-Warteprüfung."),
  figure: { n: "52%", by: x("Katz and Martin 1989, a busy Boston bank", "Katz dhe Martin 1989, një bankë e ngarkuar në Boston", "Katz und Martin 1989, eine stark besuchte Bostoner Bank"), t: x(
    "was the average amount by which customers overestimated their wait in line: 4.2 minutes measured, 5.1 felt.",
    "ishte mesatarja me të cilën klientët e mbivlerësuan pritjen në radhë: 4,2 minuta të matura, 5,1 të ndiera.",
    "betrug die durchschnittliche Überschätzung der Wartezeit in der Schlange: 4,2 Minuten gemessen, 5,1 gefühlt.") },
  teasers: [
    { page: "i-scene", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Twelve minutes at the front desk", "Dymbëdhjetë minuta te recepsioni", "Zwölf Minuten an der Rezeption") },
    { page: "ii-chart", kicker: x("The evidence", "Prova", "Der Beleg"),
      title: x("Measured minutes, felt minutes", "Minuta të matura, minuta të ndiera", "Gemessene und gefühlte Minuten") },
    { page: "tool", kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: x("The Waiting Line Card", "Karta e radhës së pritjes", "Die Karte der Warteschlange") },
  ],
  contract: [
    { h: x("Attention", "Vëmendja", "Aufmerksamkeit"), p: x("Watch the queue from where the customer stands.", "Shiko radhën nga vendi ku qëndron klienti.", "Die Schlange von dort ansehen, wo der Kunde steht.") },
    { h: x("Readiness", "Gatishmëria", "Bereitschaft"), p: x("Tell people how long, why and what happens next.", "U thuaj njerëzve sa do zgjasë, pse dhe çfarë ndodh më pas.", "Menschen sagen, wie lange, warum und was als Nächstes kommt.") },
    { h: x("Resilience", "Qëndrueshmëria", "Widerstandskraft"), p: x("Design waits that are fair, visible and short enough.", "Projekto pritje të drejta, të dukshme dhe mjaft të shkurtra.", "Wartezeiten gerecht, sichtbar und kurz genug gestalten.") },
  ],
  sources: ["wait-maister-1985", "wait-larson-1987", "wait-katz-1989", "wait-taylor-1994", "wait-hui-tse-1996", "wait-antonides-2002", "wait-zhou-soman-2003", "wait-hse-indg69", "wait-munichor-rafaeli-2007", "wait-buell-norton-2011", "wait-lu-2013", "wait-spechbach-2019"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      title: [x("Five minutes", "Pesë minuta", "Fünf Minuten,"), x("are not always five", "nuk janë gjithmonë pesë", "die nicht immer fünf sind")],
      why: x(
        "A customer's first judgement of a service is often made in a line, before anyone has served them.",
        "Gjykimi i parë i një klienti për një shërbim shpesh bëhet në radhë, para se ta ketë shërbyer kush.",
        "Das erste Urteil eines Kunden über einen Service fällt oft in der Schlange, bevor ihn jemand bedient hat."),
      body: x(
        "Front desks, parcel counters, service hotlines and loading bays all make people wait. Managers usually respond with the clock: more staff at peaks, shorter average handling time, a target for the queue. Those matter, and earlier volumes of this treatise dealt with capacity and variability. This one turns to the other half of the problem. The same wait can feel short or endless depending on whether people know how long it will be, understand why, see progress, feel treated fairly and have something meaningful to do. Research from banks, airports, call centres and emergency departments shows that these conditions can be managed. The author has worked at hotel front desks, in night audit and in last-mile delivery, where waiting customers and waiting drivers are part of every shift. Those settings are confirmed; this volume uses no employer's waiting data. Its scenes are constructed or reported cases, and labelled. The question it asks is practical: what can an operations manager change so that the minutes people spend waiting do less damage to the service that follows?",
        "Recepsionet, sportelet e pakove, linjat e shërbimit dhe rampat e ngarkimit i bëjnë të gjitha njerëzit të presin. Drejtuesit zakonisht përgjigjen me orën: më shumë staf në pike, kohë mesatare trajtimi më e shkurtër, një objektiv për radhën. Këto kanë rëndësi, dhe vëllimet e mëparshme të këtij traktati u morën me kapacitetin dhe ndryshueshmërinë. Ky kthehet te gjysma tjetër e problemit. E njëjta pritje mund të duket e shkurtër ose e pafund në varësi të faktit nëse njerëzit e dinë sa do të zgjasë, e kuptojnë pse, shohin përparim, ndihen të trajtuar drejt dhe kanë diçka kuptimplote për të bërë. Kërkimi nga bankat, aeroportet, qendrat e thirrjeve dhe urgjencat tregon se këto kushte mund të menaxhohen. Autori ka punuar në recepsione hotelesh, në auditimin e natës dhe në dorëzimin e miljes së fundit, ku klientët dhe shoferët që presin janë pjesë e çdo turni. Këto mjedise janë të konfirmuara; ky vëllim nuk përdor të dhëna pritjeje të asnjë punëdhënësi. Skenat e tij janë të ndërtuara ose raste të raportuara, dhe të shënuara. Pyetja që bën është praktike: çfarë mund të ndryshojë një drejtues operacionesh që minutat që njerëzit kalojnë duke pritur t'i bëjnë më pak dëm shërbimit që vjen pas?",
        "Rezeptionen, Paketschalter, Servicehotlines und Laderampen lassen Menschen warten. Führungskräfte antworten meist mit der Uhr: mehr Personal in Spitzen, kürzere mittlere Bearbeitungszeit, ein Ziel für die Schlange. Das zählt, und frühere Bände dieses Traktats behandelten Kapazität und Schwankung. Dieser wendet sich der anderen Hälfte zu. Dieselbe Wartezeit kann kurz oder endlos wirken, je nachdem, ob Menschen wissen, wie lange sie dauert, verstehen, warum, Fortschritt sehen, sich gerecht behandelt fühlen und etwas Sinnvolles zu tun haben. Forschung aus Banken, Flughäfen, Callcentern und Notaufnahmen zeigt, dass sich diese Bedingungen gestalten lassen. Der Autor hat an Hotelrezeptionen, im Night Audit und in der letzten Meile gearbeitet, wo wartende Kunden und wartende Fahrer zu jeder Schicht gehören. Diese Umfelder sind bestätigt; dieser Band verwendet keine Wartedaten eines Arbeitgebers. Seine Szenen sind konstruiert oder berichtete Fälle und gekennzeichnet. Die Frage ist praktisch: Was kann eine Betriebsleitung ändern, damit die Minuten des Wartens dem folgenden Service weniger schaden?"),
    },
    { id: "contents", type: "contents" },
    {
      id: "note",
      kicker: x("Editorial method", "Metoda editoriale", "Redaktionelle Methode"),
      title: [x("Narrative, science,", "Rrëfim, shkencë,", "Erzählung, Wissenschaft,"), x("operational protocol", "protokoll operativ", "operatives Protokoll")],
      lead: x(
        "A story of one angry guest can show a mechanism. It cannot show how often waits turn into complaints.",
        "Historia e një mysafiri të zemëruar mund të tregojë një mekanizëm. Nuk mund të tregojë sa shpesh pritjet kthehen në ankesa.",
        "Die Geschichte eines verärgerten Gastes kann einen Mechanismus zeigen, aber nicht, wie oft Wartezeiten zu Beschwerden werden."),
      blocks: [
        { type: "p", text: x(
          "Three kinds of evidence are kept apart in this volume. First, the author's confirmed work at hotel front desks, in night audit and in last-mile delivery gives realistic settings; it provides no waiting times and no measured effect of any change. Second, the research ranges from essays built on experience to field studies in one bank, one emergency unit and one store, laboratory experiments and studies of real calls. Most samples are small or come from a single site, and only a few come from Europe. Third, every scene is constructed or a case reported by others, labelled as such, and the protocols and the Waiting Line Card are editorial proposals for local testing.",
          "Në këtë vëllim mbahen të ndara tri lloje provash. E para, puna e konfirmuar e autorit në recepsione hotelesh, në auditimin e natës dhe në miljen e fundit jep mjedise të besueshme; nuk jep kohë pritjeje dhe asnjë efekt të matur të ndonjë ndryshimi. E dyta, kërkimi shkon nga ese të ndërtuara mbi përvojën te studime në terren në një bankë, një njësi urgjence dhe një dyqan, eksperimente laboratori dhe studime të thirrjeve reale. Shumica e mostrave janë të vogla ose vijnë nga një vend i vetëm, dhe vetëm pak prej tyre vijnë nga Evropa. E treta, çdo skenë është e ndërtuar ose rast i raportuar nga të tjerë, i shënuar si i tillë, dhe protokollet dhe Karta e radhës së pritjes janë propozime të redaksisë për provë vendore.",
          "In diesem Band werden drei Arten von Belegen getrennt. Erstens liefert die bestätigte Arbeit des Autors an Hotelrezeptionen, im Night Audit und in der letzten Meile realistische Umfelder; sie liefert keine Wartezeiten und keinen gemessenen Effekt einer Änderung. Zweitens reicht die Forschung von Essays aus Erfahrung über Feldstudien in einer Bank, einer Notfallambulanz und einem Laden bis zu Laborexperimenten und Studien echter Anrufe. Die meisten Stichproben sind klein oder stammen von einem Standort, und nur wenige stammen aus Europa. Drittens ist jede Szene konstruiert oder ein von anderen berichteter Fall und so gekennzeichnet, und die Protokolle und die Karte der Warteschlange sind redaktionelle Vorschläge zur lokalen Erprobung.") },
        { type: "cards", cols: 3, items: [
          { h: x("Fact · career context", "Fakt · sfondi i punës", "Fakt · beruflicher Hintergrund"), p: x("Front desk; night audit; last-mile delivery.", "Recepsion; auditimi i natës; milja e fundit.", "Rezeption; Night Audit; letzte Meile.") },
          { h: x("Research · published study", "Kërkim · studim i botuar", "Forschung · veröffentlichte Studie"), p: x("Site, sample and what was measured.", "Vendi, mostra dhe çfarë u mat.", "Ort, Stichprobe und was gemessen wurde.") },
          { h: x("Proposal · field design", "Propozim · dizajn në terren", "Vorschlag · Feldgestaltung"), p: x("Test locally; ask customers, not only clocks.", "Provoje në vend; pyet klientët, jo vetëm orët.", "Lokal testen; Kunden fragen, nicht nur Uhren.") },
        ] },
        { type: "callout", reading: true, text: x(
          "The wait has two lengths: the one the system records and the one the customer remembers.",
          "Pritja ka dy gjatësi: atë që regjistron sistemi dhe atë që mban mend klienti.",
          "Das Warten hat zwei Längen: die vom System erfasste und die vom Kunden erinnerte.") },
      ],
      note: x(
        "Research orientation: Maister (1985); Larson (1987); Katz and Martin (1989). No employer data are used.",
        "Orientimi i kërkimit: Maister (1985); Larson (1987); Katz dhe Martin (1989). Nuk përdoren të dhëna të ndonjë punëdhënësi.",
        "Forschungsorientierung: Maister (1985); Larson (1987); Katz und Martin (1989). Es werden keine Arbeitgeberdaten verwendet."),
      source: ["wait-maister-1985", "wait-larson-1987", "wait-katz-1989"],
    },
    {
      id: "ch-i", type: "chapter", numeral: "I",
      title: x("Minutes and feelings", "Minuta dhe ndjenja", "Minuten und Gefühle"),
      pages: [
        {
          id: "i-scene", layer: "scene", more: "how-i-built-front-desk-control",
          title: [x("Twelve minutes", "Dymbëdhjetë minuta", "Zwölf Minuten"), x("at the front desk", "te recepsioni", "an der Rezeption")],
          lead: x(
            "Two guests waited the same twelve minutes. One wrote a complaint, the other did not notice.",
            "Dy mysafirë pritën të njëjtat dymbëdhjetë minuta. Njëri shkroi ankesë, tjetri nuk e vuri re.",
            "Zwei Gäste warteten dieselben zwölf Minuten. Einer beschwerte sich, der andere merkte es nicht."),
          blocks: [
            { type: "flag", text: x("Composite hotel scene, hypothetical, not a documented case", "Skenë e përbërë hoteli, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Hotelszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "At three in the afternoon a coach arrives early and forty guests fill the lobby. Two receptionists work as fast as the system allows. A business traveller at the back of the line stands with a suitcase, sees no movement for several minutes and does not know whether the rooms are ready. Another guest, who arrived at the same time, is greeted by a colleague from the back office, given a welcome drink and a map of the city, and told that the group will take about fifteen minutes. Both reach the desk after twelve minutes. The first is already angry and asks for the manager. The second thanks the receptionist for being quick.",
              "Në orën tre pasdite një autobus mbërrin herët dhe dyzet mysafirë mbushin hollin. Dy recepsionistë punojnë aq shpejt sa e lejon sistemi. Një udhëtar biznesi në fund të radhës qëndron me valixhe, nuk sheh lëvizje për disa minuta dhe nuk e di nëse dhomat janë gati. Një mysafir tjetër, që mbërriti në të njëjtën kohë, pritet nga një koleg i zyrës së pasme, merr një pije mirëseardhjeje dhe një hartë të qytetit, dhe i thuhet se grupi do të zgjasë rreth pesëmbëdhjetë minuta. Të dy arrijnë te recepsioni pas dymbëdhjetë minutash. I pari është tashmë i zemëruar dhe kërkon drejtuesin. I dyti e falënderon recepsionistin që ishte i shpejtë.",
              "Um drei Uhr nachmittags kommt ein Reisebus früh an, und vierzig Gäste füllen die Lobby. Zwei Rezeptionisten arbeiten so schnell, wie das System erlaubt. Ein Geschäftsreisender am Ende der Schlange steht mit Koffer da, sieht minutenlang keine Bewegung und weiß nicht, ob die Zimmer fertig sind. Ein anderer Gast, gleichzeitig angekommen, wird von einer Kollegin aus dem Backoffice begrüßt, erhält ein Begrüßungsgetränk und einen Stadtplan und erfährt, dass die Gruppe etwa fünfzehn Minuten dauert. Beide erreichen die Rezeption nach zwölf Minuten. Der erste ist bereits verärgert und verlangt die Leitung. Der zweite dankt für die Schnelligkeit.") },
            { type: "p", text: x(
              "The scene is constructed; the author's front-desk work gives the setting, not the event. The measured wait was the same. What differed was what each guest knew, saw and was given to do. That difference is the subject of this volume. It does not replace the work of shortening queues; it explains why shortening them is not always enough.",
              "Skena është e ndërtuar; puna e autorit në recepsion jep mjedisin, jo ngjarjen. Pritja e matur ishte e njëjtë. Ajo që ndryshoi ishte çfarë dinte, çfarë shihte dhe çfarë i jepej të bënte secilit mysafir. Ky ndryshim është tema e këtij vëllimi. Nuk e zëvendëson punën për t'i shkurtuar radhët; shpjegon pse shkurtimi i tyre nuk mjafton gjithmonë.",
              "Die Szene ist konstruiert; die Rezeptionsarbeit des Autors liefert das Umfeld, nicht das Ereignis. Die gemessene Wartezeit war gleich. Verschieden war, was jeder Gast wusste, sah und zu tun bekam. Dieser Unterschied ist das Thema dieses Bandes. Er ersetzt nicht die Arbeit, Schlangen zu verkürzen; er erklärt, warum Verkürzen nicht immer reicht.") },
            { type: "callout", reading: true, text: x(
              "The clock measured the same wait. The guests did not experience the same wait.",
              "Ora mati të njëjtën pritje. Mysafirët nuk përjetuan të njëjtën pritje.",
              "Die Uhr maß dieselbe Wartezeit. Die Gäste erlebten nicht dieselbe.") },
          ],
          note: x(
            "Constructed illustration. The mechanisms are those Maister (1985) describes. The essay named below is about building control at a hotel front desk.",
            "Ilustrim i ndërtuar. Mekanizmat janë ata që përshkruan Maister (1985). Eseja e përmendur më poshtë flet për ndërtimin e kontrollit në recepsionin e një hoteli.",
            "Konstruierte Illustration. Die Mechanismen beschreibt Maister (1985). Der unten genannte Essay handelt vom Aufbau von Kontrolle an einer Hotelrezeption."),
          source: ["wait-maister-1985"],
        },
        {
          id: "i-concept", layer: "concept",
          title: [x("Satisfaction is", "Kënaqësia është", "Zufriedenheit ist"), x("perception minus expectation", "perceptimi minus pritshmëria", "Wahrnehmung minus Erwartung")],
          lead: x(
            "A two-minute wait can feel like nothing at all, or like forever.",
            "Një pritje dy minutëshe mund të duket asgjë, ose një përjetësi.",
            "Zwei Minuten Warten können sich wie nichts anfühlen oder wie eine Ewigkeit."),
          blocks: [
            { type: "p", text: x(
              "Maister (1985) began his essay with that observation and proposed a simple formula: satisfaction equals perception minus expectation. Both sides can be managed. He then set out propositions to be tested, drawn from experience rather than experiments. Occupied time feels shorter than unoccupied time, especially if the activity relates to the service that follows. Waits before the process starts feel longer than waits inside it. Anxiety makes waits seem longer. Uncertain and unexplained waits feel longer than known and explained ones. Unfair waits feel longer than equitable ones. People will wait longer for a more valuable service, and waiting alone feels longer than waiting in a group.",
              "Maister (1985) e nisi esenë e tij me këtë vëzhgim dhe propozoi një formulë të thjeshtë: kënaqësia është e barabartë me perceptimin minus pritshmërinë. Të dyja anët mund të menaxhohen. Pastaj paraqiti teza për t'u provuar, të nxjerra nga përvoja dhe jo nga eksperimentet. Koha e zënë duket më e shkurtër se koha e pazënë, sidomos nëse aktiviteti lidhet me shërbimin që vjen. Pritjet para se të nisë procesi duken më të gjata se pritjet brenda tij. Ankthi i bën pritjet të duken më të gjata. Pritjet e pasigurta dhe të pashpjeguara duken më të gjata se ato të njohura dhe të shpjeguara. Pritjet e padrejta duken më të gjata se ato të barabarta. Njerëzit presin më gjatë për një shërbim më të vlefshëm, dhe pritja vetëm duket më e gjatë se pritja në grup.",
              "Maister (1985) begann seinen Essay mit dieser Beobachtung und schlug eine einfache Formel vor: Zufriedenheit gleich Wahrnehmung minus Erwartung. Beide Seiten lassen sich gestalten. Dann stellte er prüfbare Thesen auf, aus Erfahrung, nicht aus Experimenten. Beschäftigte Zeit wirkt kürzer als unbeschäftigte, besonders wenn die Tätigkeit zum folgenden Service passt. Warten vor Prozessbeginn wirkt länger als Warten im Prozess. Angst lässt Warten länger wirken. Ungewisses und unerklärtes Warten wirkt länger als bekanntes und erklärtes. Ungerechtes Warten wirkt länger als gerechtes. Für wertvolleren Service wartet man länger, und allein zu warten wirkt länger als in der Gruppe.") },
            { type: "cards", cols: 3, items: [
              { h: x("Occupied", "E zënë", "Beschäftigt"), p: x("Something useful to do, linked to the service.", "Diçka e dobishme për të bërë, e lidhur me shërbimin.", "Etwas Nützliches, mit Bezug zum Service.") },
              { h: x("Started", "E nisur", "Begonnen"), p: x("A first contact that says: you are in the process.", "Një kontakt i parë që thotë: je në proces.", "Ein erster Kontakt: Sie sind im Prozess.") },
              { h: x("Known", "E njohur", "Bekannt"), p: x("How long, and why.", "Sa zgjat, dhe pse.", "Wie lange, und warum.") },
              { h: x("Calm", "E qetë", "Ruhig"), p: x("No reason to fear being forgotten.", "Asnjë arsye për t'u frikësuar se je harruar.", "Kein Grund zu fürchten, vergessen zu sein.") },
              { h: x("Fair", "E drejtë", "Gerecht"), p: x("First come, first served, visibly.", "I pari që vjen, i pari shërbehet, dukshëm.", "Wer zuerst kommt, sichtbar zuerst.") },
              { h: x("Worth it", "Ia vlen", "Lohnend"), p: x("The value of what follows is clear.", "Vlera e asaj që vjen është e qartë.", "Der Wert des Folgenden ist klar.") },
            ] },
          ],
          note: x(
            "Maister (1985), The Psychology of Waiting Lines, read in full for the Management Review No. 110. The propositions are experience-based and were offered for testing.",
            "Maister (1985), The Psychology of Waiting Lines, lexuar i plotë për Management Review nr. 110. Tezat bazohen te përvoja dhe u paraqitën për t'u provuar.",
            "Maister (1985), The Psychology of Waiting Lines, für die Management Review Nr. 110 vollständig gelesen. Die Thesen beruhen auf Erfahrung und wurden zur Prüfung angeboten."),
          source: ["wait-maister-1985"],
        },
        {
          id: "i-protocol", layer: "protocol",
          title: [x("Watch the line", "Shiko radhën", "Die Schlange"), x("from the line", "nga radha", "von der Schlange aus sehen")],
          lead: x(
            "Stand where the customer stands for fifteen minutes at the busiest time.",
            "Qëndro aty ku qëndron klienti për pesëmbëdhjetë minuta në kohën më të ngarkuar.",
            "Fünfzehn Minuten zur Spitzenzeit dort stehen, wo der Kunde steht."),
          blocks: [
            { type: "p", text: x(
              "Before changing staffing or targets, look at the wait the way a customer experiences it. A short observation at the peak usually shows more than a monthly average. Note what a person in the line can see, hear and do, and when they first have contact with anyone from the operation. Use Maister's propositions as a checklist, not as proven laws.",
              "Para se të ndryshosh stafin ose objektivat, shiko pritjen ashtu siç e përjeton klienti. Një vëzhgim i shkurtër në pik zakonisht tregon më shumë se një mesatare mujore. Shëno çfarë mund të shohë, dëgjojë dhe bëjë një person në radhë, dhe kur ka kontaktin e parë me dikë nga operacioni. Përdori tezat e Maister-it si listë kontrolli, jo si ligje të provuara.",
              "Bevor Personal oder Ziele geändert werden, das Warten so ansehen, wie der Kunde es erlebt. Eine kurze Beobachtung in der Spitze zeigt meist mehr als ein Monatsmittel. Notieren, was jemand in der Schlange sehen, hören und tun kann und wann er zum ersten Mal Kontakt zu jemandem aus dem Betrieb hat. Maisters Thesen als Prüfliste nutzen, nicht als bewiesene Gesetze.") },
            { type: "steps", items: [
              { h: x("Time it", "Mate", "Messen"), p: x("Note entry and service time for ten people.", "Shëno kohën e hyrjes dhe të shërbimit për dhjetë veta.", "Eintritt und Bedienung für zehn Personen notieren.") },
              { h: x("First contact", "Kontakti i parë", "Erster Kontakt"), p: x("When does someone acknowledge them?", "Kur i përshëndet dikush?", "Wann nimmt jemand sie wahr?") },
              { h: x("Information", "Informacioni", "Information"), p: x("Can they tell how long, and why?", "A mund ta dinë sa zgjat, dhe pse?", "Können sie erkennen, wie lange und warum?") },
              { h: x("Fairness", "Drejtësia", "Gerechtigkeit"), p: x("Does anyone overtake them?", "A i kalon dikush përpara?", "Überholt sie jemand?") },
              { h: x("Ask two", "Pyet dy", "Zwei fragen"), p: x("How long did that feel?", "Sa të gjatë ju duk?", "Wie lange kam Ihnen das vor?") },
            ] },
            { type: "callout", reading: true, text: x(
              "The dashboard shows the average. The line shows the experience.",
              "Paneli tregon mesataren. Radha tregon përvojën.",
              "Das Dashboard zeigt den Mittelwert. Die Schlange zeigt das Erleben.") },
          ],
          note: x(
            "Editorial protocol informed by Maister (1985) and Katz and Martin (1989); not a customer survey method.",
            "Protokoll i redaksisë, i mbështetur te Maister (1985) dhe Katz e Martin (1989); nuk është metodë anketimi i klientëve.",
            "Redaktionelles Protokoll, gestützt auf Maister (1985) und Katz und Martin (1989); keine Methode der Kundenbefragung."),
          source: ["wait-maister-1985", "wait-katz-1989"],
        },
      ],
    },
    {
      id: "ch-ii", type: "chapter", numeral: "II",
      title: x("The clock in the head", "Ora në kokë", "Die Uhr im Kopf"),
      pages: [
        {
          id: "ii-scene", layer: "scene", more: "two-people-short",
          title: [x("The counter where", "Sporteli ku", "Der Schalter, an dem"), x("five minutes became ten", "pesë minuta u bënë dhjetë", "aus fünf Minuten zehn wurden")],
          lead: x(
            "The system said the average wait was under five minutes. The complaints said ten.",
            "Sistemi thoshte se pritja mesatare ishte nën pesë minuta. Ankesat thoshin dhjetë.",
            "Das System sagte, die mittlere Wartezeit liege unter fünf Minuten. Die Beschwerden sagten zehn."),
          blocks: [
            { type: "flag", text: x("Composite parcel-shop scene, hypothetical, not a documented case", "Skenë e përbërë e një pike pakosh, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Paketshop-Szene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A parcel pick-up point in a busy station has two counters. The ticket system records each customer from ticket to service, and the weekly report shows an average of four and a half minutes. The online reviews tell a different story: waited ten minutes, waited a quarter of an hour, nobody there. A team lead spends a Saturday morning at the end of the line with a notepad. Most waits are three to six minutes. But during those minutes one counter is often empty while its colleague searches the back room for a parcel, and the people in line cannot see why. When the team lead asks two of them how long they waited, both say about ten minutes. Their tickets say five.",
              "Një pikë marrjeje pakosh në një stacion të ngarkuar ka dy sportele. Sistemi i biletave e regjistron çdo klient nga bileta te shërbimi, dhe raporti javor tregon një mesatare katër minuta e gjysmë. Vlerësimet online tregojnë një histori tjetër: prita dhjetë minuta, prita një çerek ore, s'kishte njeri. Një drejtues ekipi kalon një të shtunë në mëngjes në fund të radhës me një bllok shënimesh. Shumica e pritjeve janë tre deri në gjashtë minuta. Por gjatë atyre minutave një sportel shpesh është bosh ndërsa kolegia kërkon një pako në magazinën e pasme, dhe njerëzit në radhë nuk e shohin pse. Kur drejtuesi i pyet dy prej tyre sa pritën, të dy thonë rreth dhjetë minuta. Biletat e tyre thonë pesë.",
              "Eine Paketabholstelle in einem belebten Bahnhof hat zwei Schalter. Das Ticketsystem erfasst jeden Kunden vom Ticket bis zur Bedienung, und der Wochenbericht zeigt im Mittel viereinhalb Minuten. Die Online-Bewertungen erzählen anderes: zehn Minuten gewartet, eine Viertelstunde, niemand da. Eine Teamleitung verbringt einen Samstagmorgen mit Notizblock am Ende der Schlange. Die meisten Wartezeiten liegen bei drei bis sechs Minuten. Doch in diesen Minuten ist ein Schalter oft leer, während die Kollegin hinten ein Paket sucht, und die Wartenden sehen nicht, warum. Auf die Frage, wie lange sie gewartet haben, sagen zwei von ihnen: etwa zehn Minuten. Ihre Tickets sagen fünf.") },
            { type: "p", text: x(
              "The scene is constructed; the author's delivery work is confirmed, the pick-up point is not. Neither the report nor the reviews were wrong. One measured the clock, the other the memory, and a manager needs both. The research in this chapter shows how large the gap can be and what narrows it.",
              "Skena është e ndërtuar; puna e autorit në dorëzim është e konfirmuar, pika e marrjes jo. As raporti, as vlerësimet nuk ishin gabim. Njëri mati orën, tjetri kujtesën, dhe një drejtuesi i duhen të dyja. Kërkimi në këtë kapitull tregon sa i madh mund të jetë hendeku dhe çfarë e ngushton.",
              "Die Szene ist konstruiert; die Zustellarbeit des Autors ist bestätigt, die Abholstelle nicht. Weder Bericht noch Bewertungen lagen falsch. Der eine maß die Uhr, die anderen die Erinnerung, und eine Führungskraft braucht beides. Die Forschung dieses Kapitels zeigt, wie groß die Lücke sein kann und was sie verkleinert.") },
            { type: "callout", reading: true, text: x(
              "An empty counter in front of a waiting line is counted twice: once by the clock, once by the customer.",
              "Një sportel bosh përballë një radhe që pret numërohet dy herë: një herë nga ora, një herë nga klienti.",
              "Ein leerer Schalter vor einer Schlange zählt doppelt: einmal für die Uhr, einmal für den Kunden.") },
          ],
          note: x(
            "Constructed illustration. Katz and Martin (1989) note that customers became annoyed when they saw unstaffed windows. The essay named below is about working two people short.",
            "Ilustrim i ndërtuar. Katz dhe Martin (1989) vënë re se klientët acaroheshin kur shihnin sportele pa njeri. Eseja e përmendur më poshtë flet për punën me dy veta më pak.",
            "Konstruierte Illustration. Katz und Martin (1989) halten fest, dass Kunden sich über unbesetzte Schalter ärgerten. Der unten genannte Essay handelt vom Arbeiten mit zwei Leuten zu wenig."),
          source: ["wait-katz-1989"],
        },
        {
          id: "ii-concept", layer: "concept",
          title: [x("Measured and felt", "E matur dhe e ndier", "Gemessen und gefühlt"), x("in a Boston bank", "në një bankë të Bostonit", "in einer Bostoner Bank")],
          lead: x(
            "Customers overestimated short waits most, and almost nobody noticed a wait under a minute.",
            "Klientët i mbivlerësuan më shumë pritjet e shkurtra, dhe pothuajse askush nuk e vuri re një pritje nën një minutë.",
            "Kurze Wartezeiten wurden am stärksten überschätzt, und Warten unter einer Minute bemerkte kaum jemand."),
          blocks: [
            { type: "p", text: x(
              "In 1989 Katz and Martin, two students of Richard Larson at MIT, studied the teller line of a large, busy Boston bank branch. Two cameras filmed the points where customers joined and left the line, every third customer was asked to fill in a questionnaire, and each answer was matched with the video. 277 questionnaires were analysed. Waits under a minute were typically not perceived as waits at all. A quarter of respondents said they had waited exactly five minutes: people remember in round anchors of five and ten. On average, customers considered 5.9 minutes a reasonable wait.",
              "Në 1989, Katz dhe Martin, dy studentë të Richard Larson-it në MIT, studiuan radhën e sporteleve në një degë të madhe e të ngarkuar banke në Boston. Dy kamera filmuan pikat ku klientët hynin dhe dilnin nga radha, çdo klienti të tretë iu kërkua të plotësonte një pyetësor, dhe çdo përgjigje u lidh me videon. U analizuan 277 pyetësorë. Pritjet nën një minutë zakonisht nuk perceptoheshin fare si pritje. Një e katërta e të anketuarve thanë se kishin pritur saktësisht pesë minuta: njerëzit mbajnë mend në ankora të rrumbullakëta pesë e dhjetë. Mesatarisht, klientët e konsideruan 5,9 minuta si pritje të arsyeshme.",
              "1989 untersuchten Katz und Martin, zwei Studierende von Richard Larson am MIT, die Schalterschlange einer großen, stark besuchten Bostoner Bankfiliale. Zwei Kameras filmten, wo Kunden die Schlange betraten und verließen, jeder dritte Kunde wurde befragt, und jede Antwort wurde dem Video zugeordnet. 277 Fragebögen wurden ausgewertet. Wartezeiten unter einer Minute wurden meist gar nicht als Warten wahrgenommen. Ein Viertel gab an, genau fünf Minuten gewartet zu haben: Erinnert wird in runden Ankern von fünf und zehn. Im Mittel hielten Kunden 5,9 Minuten für angemessen.") },
            { type: "hbars", max: 100, label: x("Average overestimation of the wait, ordinary line, by measured wait", "Mbivlerësimi mesatar i pritjes, radha e zakonshme, sipas pritjes së matur", "Durchschnittliche Überschätzung der Wartezeit, normale Schlange, nach gemessener Wartezeit"), items: [
              { k: x("Under 4 minutes", "Nën 4 minuta", "Unter 4 Minuten"), v: 98, n: "98%", alert: true },
              { k: x("4 to 12 minutes", "4 deri në 12 minuta", "4 bis 12 Minuten"), v: 18, n: "18%" },
            ] },
            { type: "p", text: x(
              "The study ran in one branch over a few weeks in early 1989, and customers who did not wait were not asked. It shows a pattern, not a law: short waits are inflated in memory, and a few minutes of empty waiting can be remembered as twice as long.",
              "Studimi u zhvillua në një degë gjatë disa javëve në fillim të 1989-ës, dhe klientët që nuk pritën nuk u pyetën. Ai tregon një model, jo një ligj: pritjet e shkurtra fryhen në kujtesë, dhe disa minuta pritjeje bosh mund të mbahen mend si dyfish më të gjata.",
              "Die Studie lief in einer Filiale über einige Wochen Anfang 1989, und Kunden ohne Wartezeit wurden nicht befragt. Sie zeigt ein Muster, kein Gesetz: Kurzes Warten wird in der Erinnerung aufgebläht, und wenige Minuten leeren Wartens können doppelt so lang erinnert werden.") },
          ],
          note: x(
            "Katz and Martin (1989), MIT master's thesis, pages 22–36 and tables 3–4, read in full for the Management Review No. 110.",
            "Katz dhe Martin (1989), tezë masteri në MIT, faqet 22–36 dhe tabelat 3–4, lexuar e plotë për Management Review nr. 110.",
            "Katz und Martin (1989), Masterarbeit am MIT, Seiten 22–36 und Tabellen 3–4, für die Management Review Nr. 110 vollständig gelesen."),
          source: ["wait-katz-1989"],
        },
        {
          id: "ii-chart", layer: "concept",
          title: [x("Measured minutes,", "Minuta të matura,", "Gemessene und"), x("felt minutes", "minuta të ndiera", "gefühlte Minuten")],
          lead: x(
            "In every phase of the study, the remembered wait was longer than the filmed one.",
            "Në çdo fazë të studimit, pritja e kujtuar ishte më e gjatë se ajo e filmuar.",
            "In jeder Phase der Studie war die erinnerte Wartezeit länger als die gefilmte."),
          blocks: [
            { type: "pairs", from: x("Measured", "E matur", "Gemessen"), to: x("Felt", "E ndier", "Gefühlt"), max: 7, label: x("Average wait in the teller line, minutes, by phase of the study", "Pritja mesatare në radhën e sporteleve, minuta, sipas fazës së studimit", "Durchschnittliche Wartezeit an der Schalterschlange, Minuten, nach Studienphase"), rows: [
              { k: x("Ordinary line", "Radha e zakonshme", "Normale Schlange"), a: 3.6, an: x("3.6", "3,6", "3,6"), b: 4.7, bn: x("4.7", "4,7", "4,7"), alert: true },
              { k: x("With news screens", "Me ekrane lajmesh", "Mit Nachrichtenanzeigen"), a: 4.8, an: x("4.8", "4,8", "4,8"), b: 6, bn: x("6.0", "6,0", "6,0") },
              { k: x("With a wait clock", "Me orë pritjeje", "Mit Warteuhr"), a: 4.3, an: x("4.3", "4,3", "4,3"), b: 4.6, bn: x("4.6", "4,6", "4,6") },
              { k: x("All phases", "Të gjitha fazat", "Alle Phasen"), a: 4.2, an: x("4.2", "4,2", "4,2"), b: 5.1, bn: x("5.1", "5,1", "5,1"), alert: true },
            ] },
            { type: "p", text: x(
              "Across all 277 answers the average overestimate was 52 per cent. The phases are not a clean experiment: traffic, and therefore measured waits, differed between them, and only customers who noticed the screens or the clock were counted. The clock phase shows the smallest gap; Chapter IV returns to what information does and does not do.",
              "Në të 277 përgjigjet, mbivlerësimi mesatar ishte 52 për qind. Fazat nuk janë eksperiment i pastër: trafiku, dhe rrjedhimisht pritjet e matura, ndryshonin mes tyre, dhe u numëruan vetëm klientët që i vunë re ekranet ose orën. Faza e orës tregon hendekun më të vogël; Kapitulli IV kthehet te çfarë bën dhe çfarë nuk bën informacioni.",
              "Über alle 277 Antworten betrug die mittlere Überschätzung 52 Prozent. Die Phasen sind kein sauberes Experiment: Der Andrang und damit die gemessenen Wartezeiten unterschieden sich, und gezählt wurden nur Kunden, die Anzeigen oder Uhr bemerkt hatten. Die Uhrphase zeigt die kleinste Lücke; Kapitel IV kommt darauf zurück, was Information bewirkt und was nicht.") },
          ],
          note: x(
            "Katz and Martin (1989), table 1, read in full for the Management Review No. 110.",
            "Katz dhe Martin (1989), tabela 1, lexuar e plotë për Management Review nr. 110.",
            "Katz und Martin (1989), Tabelle 1, für die Management Review Nr. 110 vollständig gelesen."),
          source: ["wait-katz-1989"],
        },
        {
          id: "ii-evidence", layer: "concept",
          title: [x("Knowing the wait", "Të dish pritjen", "Die Wartezeit kennen"), x("shortens it, but not always", "e shkurton, por jo gjithmonë", "verkürzt sie, aber nicht immer")],
          lead: x(
            "Telling people the expected wait reduced overestimation, but it also sharpened their judgement of the wait.",
            "T'u thuash njerëzve pritjen e pritshme e uli mbivlerësimin, por gjithashtu e mprehu gjykimin e tyre për pritjen.",
            "Die erwartete Wartezeit zu nennen, senkte die Überschätzung, schärfte aber auch das Urteil über das Warten."),
          blocks: [
            { type: "p", text: x(
              "Antonides, Verhoef and van Aalst (2002) varied telephone waiting times for a commercial service in the Netherlands, in two field experiments. Perceived waiting followed a psychophysical curve, and customers judged a wait mainly by the difference between what they found acceptable and what they perceived. When waiting cost money per minute, long waits were judged more harshly. In the second experiment the wait was filled with music, queue information or the expected waiting time. Information about the expected wait significantly reduced the overestimation, but it also increased the negative effect of perceived waiting time on the evaluation.",
              "Antonides, Verhoef dhe van Aalst (2002) ndryshuan kohët e pritjes në telefon për një shërbim tregtar në Holandë, në dy eksperimente në terren. Pritja e perceptuar ndoqi një kurbë psikofizike, dhe klientët e gjykuan pritjen kryesisht nga diferenca mes asaj që e gjenin të pranueshme dhe asaj që perceptonin. Kur pritja kushtonte para për minutë, pritjet e gjata gjykoheshin më ashpër. Në eksperimentin e dytë pritja u mbush me muzikë, me informacion për radhën ose me kohën e pritshme. Informacioni për pritjen e pritshme e uli dukshëm mbivlerësimin, por gjithashtu e rriti efektin negativ të kohës së perceptuar në vlerësim.",
              "Antonides, Verhoef und van Aalst (2002) variierten in zwei Feldexperimenten die telefonischen Wartezeiten eines kommerziellen Dienstes in den Niederlanden. Die wahrgenommene Wartezeit folgte einer psychophysischen Kurve, und Kunden urteilten vor allem nach dem Abstand zwischen akzeptabler und wahrgenommener Wartezeit. Kostete das Warten Geld pro Minute, wurde langes Warten härter beurteilt. Im zweiten Experiment wurde das Warten mit Musik, Warteschlangeninformation oder der erwarteten Wartezeit gefüllt. Die Angabe der erwarteten Wartezeit senkte die Überschätzung deutlich, verstärkte aber auch den negativen Effekt der wahrgenommenen Wartezeit auf die Bewertung.") },
            { type: "p", text: x(
              "The Boston clock showed something similar. For waits of four to twelve minutes the felt wait fell from 7.7 to 6.7 minutes, a borderline effect, yet satisfaction did not improve, and more customers appeared to leave the line when they saw a long expected wait. A number makes the wait concrete. If the number is honest and short enough, that helps; if it is long, people judge it.",
              "Ora e Bostonit tregoi diçka të ngjashme. Për pritjet katër deri në dymbëdhjetë minuta, pritja e ndier ra nga 7,7 në 6,7 minuta, efekt në kufi, por kënaqësia nuk u përmirësua, dhe dukej se më shumë klientë e linin radhën kur shihnin një pritje të gjatë të pritshme. Një numër e bën pritjen konkrete. Nëse numri është i ndershëm dhe mjaft i shkurtër, ndihmon; nëse është i gjatë, njerëzit e gjykojnë.",
              "Die Bostoner Uhr zeigte Ähnliches. Bei vier bis zwölf Minuten sank die gefühlte Wartezeit von 7,7 auf 6,7 Minuten, ein Grenzeffekt, doch die Zufriedenheit stieg nicht, und offenbar verließen mehr Kunden die Schlange, wenn sie eine lange erwartete Wartezeit sahen. Eine Zahl macht das Warten konkret. Ist sie ehrlich und kurz genug, hilft das; ist sie lang, wird sie beurteilt.") },
            { type: "callout", reading: true, text: x(
              "Information does not make a long wait acceptable. It makes it honest.",
              "Informacioni nuk e bën të pranueshme një pritje të gjatë. E bën të ndershme.",
              "Information macht langes Warten nicht akzeptabel. Sie macht es ehrlich.") },
          ],
          note: x(
            "Antonides, Verhoef and van Aalst (2002), Journal of Consumer Psychology 12(3), 193–202, abstract; Katz and Martin (1989), pages 56–59 and table 4.",
            "Antonides, Verhoef dhe van Aalst (2002), Journal of Consumer Psychology 12(3), 193–202, abstrakti; Katz dhe Martin (1989), faqet 56–59 dhe tabela 4.",
            "Antonides, Verhoef und van Aalst (2002), Journal of Consumer Psychology 12(3), 193–202, Abstract; Katz und Martin (1989), Seiten 56–59 und Tabelle 4."),
          source: ["wait-antonides-2002", "wait-katz-1989"],
        },
        {
          id: "ii-protocol", layer: "protocol",
          title: [x("Give an honest", "Jep një kohë", "Eine ehrliche"), x("expected wait", "pritjeje të ndershme", "Wartezeit nennen")],
          lead: x(
            "A promised time that is broken is worse than none. A cautious time that is kept is better than both.",
            "Një kohë e premtuar që thyhet është më keq se asnjë. Një kohë e kujdesshme që mbahet është më mirë se të dyja.",
            "Eine gebrochene Zusage ist schlimmer als keine. Eine vorsichtige, gehaltene ist besser als beides."),
          blocks: [
            { type: "p", text: x(
              "Use the measured waits of Chapter I to set the time you tell people, and tell it early, at the first contact. Base it on the real pattern at that hour, not on the target. When the estimate changes, say so before the customer has to ask.",
              "Përdor pritjet e matura të Kapitullit I për të caktuar kohën që u thua njerëzve, dhe thuaje herët, në kontaktin e parë. Mbështete te modeli real i asaj ore, jo te objektivi. Kur vlerësimi ndryshon, thuaje para se klienti të ketë nevojë të pyesë.",
              "Mit den gemessenen Wartezeiten aus Kapitel I die genannte Zeit festlegen und früh nennen, beim ersten Kontakt. Grundlage ist das echte Muster zu dieser Stunde, nicht das Ziel. Ändert sich die Schätzung, es sagen, bevor der Kunde fragen muss.") },
            { type: "steps", items: [
              { h: x("Measure by hour", "Mat sipas orës", "Nach Stunde messen"), p: x("Typical wait at each busy hour, from Chapter I.", "Pritja tipike në çdo orë të ngarkuar, nga Kapitulli I.", "Typische Wartezeit je Spitzenstunde, aus Kapitel I.") },
              { h: x("Round up", "Rrumbullako lart", "Aufrunden"), p: x("Tell the next anchor: five, ten, fifteen.", "Thuaj ankorën tjetër: pesë, dhjetë, pesëmbëdhjetë.", "Den nächsten Anker nennen: fünf, zehn, fünfzehn.") },
              { h: x("Say it first", "Thuaje i pari", "Zuerst sagen"), p: x("At the door, the phone menu or the first greeting.", "Te dera, në menynë e telefonit ose në përshëndetjen e parë.", "An der Tür, im Telefonmenü oder beim ersten Gruß.") },
              { h: x("Update aloud", "Përditëso me zë", "Laut aktualisieren"), p: x("If it grows, explain before they ask.", "Nëse rritet, shpjego para se të pyesin.", "Wird es länger, erklären, bevor gefragt wird.") },
            ] },
            { type: "callout", reading: true, text: x(
              "Promise the wait you can keep.",
              "Premto pritjen që mund ta mbash.",
              "Die Wartezeit zusagen, die man halten kann.") },
          ],
          note: x(
            "Editorial protocol informed by Katz and Martin (1989) on anchor points and Antonides et al. (2002) on expected-wait information.",
            "Protokoll i redaksisë, i mbështetur te Katz e Martin (1989) për pikat e ankorimit dhe Antonides et al. (2002) për informacionin e pritjes së pritshme.",
            "Redaktionelles Protokoll, gestützt auf Katz und Martin (1989) zu Ankerpunkten und Antonides et al. (2002) zur Angabe der erwarteten Wartezeit."),
          source: ["wait-katz-1989", "wait-antonides-2002"],
        },
      ],
    },
    {
      id: "ch-iii", type: "chapter", numeral: "III",
      title: x("Uncertainty and silence", "Pasiguria dhe heshtja", "Ungewissheit und Schweigen"),
      pages: [
        {
          id: "iii-scene", layer: "scene", more: "the-angry-guest-at-2am",
          title: [x("The guest nobody", "Mysafiri që askush", "Der Gast, den niemand"), x("told anything", "nuk e informoi", "informierte")],
          lead: x(
            "The room was ready twenty minutes later. The anger had started in the second minute.",
            "Dhoma ishte gati njëzet minuta më vonë. Zemërimi kishte nisur në minutën e dytë.",
            "Das Zimmer war zwanzig Minuten später fertig. Der Ärger begann in der zweiten Minute."),
          blocks: [
            { type: "flag", text: x("Composite night-shift scene, hypothetical, not a documented case", "Skenë e përbërë e turnit të natës, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Nachtschichtszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "Shortly after midnight a guest arrives from a delayed flight. The room on the reservation has a water problem, and the night auditor phones housekeeping to prepare another. While he waits for an answer, he types, checks the screen and says nothing. The guest stands at the desk, sees him busy with something else and starts to wonder whether the booking exists. After a few minutes he asks, sharply, what is going on. The auditor explains, but by now the guest has been waiting in ignorance, tired, with no idea how long it will take. The rest of the conversation is about the hotel's failure, not about the room that will be ready in twenty minutes.",
              "Pak pas mesnate një mysafir mbërrin nga një fluturim i vonuar. Dhoma e rezervimit ka problem me ujin, dhe audituesi i natës telefonon pastrimin që të përgatisë një tjetër. Ndërsa pret përgjigje, ai shkruan, kontrollon ekranin dhe nuk thotë asgjë. Mysafiri qëndron te recepsioni, e sheh të zënë me diçka tjetër dhe nis të pyesë veten nëse rezervimi ekziston. Pas disa minutash pyet, ashpër, çfarë po ndodh. Audituesi shpjegon, por tashmë mysafiri ka pritur pa ditur asgjë, i lodhur, pa ide sa do të zgjasë. Pjesa tjetër e bisedës flet për dështimin e hotelit, jo për dhomën që do të jetë gati pas njëzet minutash.",
              "Kurz nach Mitternacht kommt ein Gast von einem verspäteten Flug. Das gebuchte Zimmer hat ein Wasserproblem, und der Night Auditor ruft das Housekeeping an, um ein anderes vorzubereiten. Während er auf Antwort wartet, tippt er, prüft den Bildschirm und sagt nichts. Der Gast steht an der Rezeption, sieht ihn mit etwas anderem beschäftigt und fragt sich, ob die Buchung existiert. Nach einigen Minuten fragt er scharf, was los sei. Der Auditor erklärt, doch der Gast hat bereits ahnungslos gewartet, müde, ohne zu wissen, wie lange es dauert. Der Rest des Gesprächs dreht sich um das Versagen des Hotels, nicht um das Zimmer, das in zwanzig Minuten fertig ist.") },
            { type: "p", text: x(
              "The scene is constructed; the author's night-audit work is confirmed, this night is not. The night auditor was doing the right thing for the guest. He simply did it in silence. One sentence in the first minute, saying what was wrong, what he was doing and how long it would take, would have changed the wait without changing a single minute of it.",
              "Skena është e ndërtuar; puna e autorit në auditimin e natës është e konfirmuar, kjo natë jo. Audituesi i natës po bënte gjënë e duhur për mysafirin. Thjesht e bëri në heshtje. Një fjali në minutën e parë, që thoshte çfarë nuk shkonte, çfarë po bënte dhe sa do të zgjaste, do ta kishte ndryshuar pritjen pa ndryshuar asnjë minutë të saj.",
              "Die Szene ist konstruiert; die Night-Audit-Arbeit des Autors ist bestätigt, diese Nacht nicht. Der Auditor tat das Richtige für den Gast, nur schweigend. Ein Satz in der ersten Minute, was nicht stimmt, was er tut und wie lange es dauert, hätte das Warten verändert, ohne eine einzige Minute daran zu ändern.") },
            { type: "callout", reading: true, text: x(
              "Silence at the desk sounds like 'we have forgotten you'.",
              "Heshtja te recepsioni tingëllon si \"të kemi harruar\".",
              "Schweigen an der Rezeption klingt wie „wir haben Sie vergessen“.") },
          ],
          note: x(
            "Constructed illustration. Maister (1985) describes how waiting in ignorance leads to irritation towards staff. The essay named below is about an angry guest at two in the morning.",
            "Ilustrim i ndërtuar. Maister (1985) përshkruan si pritja pa dijeni çon në acarim ndaj stafit. Eseja e përmendur më poshtë flet për një mysafir të zemëruar në orën dy të mëngjesit.",
            "Konstruierte Illustration. Maister (1985) beschreibt, wie ahnungsloses Warten zu Gereiztheit gegenüber dem Personal führt. Der unten genannte Essay handelt von einem verärgerten Gast um zwei Uhr nachts."),
          source: ["wait-maister-1985"],
        },
        {
          id: "iii-concept", layer: "concept",
          title: [x("Uncertain waits", "Pritjet e pasigurta", "Ungewisses Warten"), x("feel longer", "duken më të gjata", "wirkt länger")],
          lead: x(
            "Delays hurt the evaluation of service mainly through the anger and uncertainty they create.",
            "Vonesat e dëmtojnë vlerësimin e shërbimit kryesisht përmes zemërimit dhe pasigurisë që krijojnë.",
            "Verzögerungen schaden der Servicebewertung vor allem über den Ärger und die Ungewissheit, die sie erzeugen."),
          blocks: [
            { type: "p", text: x(
              "Maister (1985) argued that anxiety, uncertainty and lack of explanation all make waits seem longer. Waiting in ignorance, he wrote, creates a feeling of powerlessness, which often shows as irritation and rudeness towards the staff who serve. Taylor (1994) tested a model of the waiting experience with delayed airline passengers. Delays did affect how passengers evaluated the service, but the effect ran through their negative feelings about the delay. Whether the airline seemed to have control over the delay, and whether the passengers' time was filled, also mattered indirectly, through uncertainty and anger.",
              "Maister (1985) argumentoi se ankthi, pasiguria dhe mungesa e shpjegimit i bëjnë të gjitha pritjet të duken më të gjata. Pritja pa dijeni, shkroi ai, krijon ndjenjën e pafuqisë, që shpesh shfaqet si acarim dhe vrazhdësi ndaj stafit që shërben. Taylor (1994) provoi një model të përvojës së pritjes me pasagjerë avioni të vonuar. Vonesat e ndikuan vërtet vlerësimin e shërbimit nga pasagjerët, por efekti kaloi përmes ndjenjave të tyre negative për vonesën. Nëse kompania dukej se e kishte në dorë vonesën, dhe nëse koha e pasagjerëve ishte e mbushur, kishin gjithashtu rëndësi në mënyrë të tërthortë, përmes pasigurisë dhe zemërimit.",
              "Maister (1985) argumentierte, dass Angst, Ungewissheit und fehlende Erklärung das Warten länger wirken lassen. Ahnungsloses Warten, schrieb er, erzeugt ein Gefühl der Ohnmacht, das sich oft als Gereiztheit und Unhöflichkeit gegenüber dem Personal zeigt. Taylor (1994) prüfte ein Modell des Warteerlebens mit verspäteten Fluggästen. Verzögerungen beeinflussten die Bewertung des Service tatsächlich, aber vermittelt über negative Gefühle zur Verzögerung. Ob die Fluggesellschaft die Verzögerung im Griff zu haben schien und ob die Zeit der Fluggäste gefüllt war, zählte ebenfalls indirekt, über Ungewissheit und Ärger.") },
            { type: "p", text: x(
              "For operations this shifts attention from the delay itself to what surrounds it. The length of a delay is often outside the manager's control in the moment. Whether people know what is happening, whether someone seems to be in charge and whether their time is used are not.",
              "Për operacionet kjo e zhvendos vëmendjen nga vetë vonesa te ajo që e rrethon. Gjatësia e një vonese shpesh nuk është në dorën e drejtuesit në atë çast. Nëse njerëzit e dinë çfarë po ndodh, nëse dikush duket se ka kontrollin dhe nëse koha e tyre përdoret, janë.",
              "Für den Betrieb verschiebt das den Blick von der Verzögerung selbst auf das, was sie umgibt. Die Länge einer Verzögerung liegt im Moment oft außerhalb der Kontrolle der Führung. Ob Menschen wissen, was geschieht, ob jemand die Lage im Griff zu haben scheint und ob ihre Zeit genutzt wird, liegt darin.") },
            { type: "callout", reading: true, text: x(
              "You may not control the delay. You control whether people feel abandoned in it.",
              "Mund të mos e kontrollosh vonesën. Kontrollon nëse njerëzit ndihen të braktisur në të.",
              "Die Verzögerung ist vielleicht nicht steuerbar. Ob Menschen sich darin verlassen fühlen, schon.") },
          ],
          note: x(
            "Maister (1985), read in full for the Management Review No. 110; Taylor (1994), Journal of Marketing 58(2), 56–69, abstract.",
            "Maister (1985), lexuar i plotë për Management Review nr. 110; Taylor (1994), Journal of Marketing 58(2), 56–69, abstrakti.",
            "Maister (1985), für die Management Review Nr. 110 vollständig gelesen; Taylor (1994), Journal of Marketing 58(2), 56–69, Abstract."),
          source: ["wait-maister-1985", "wait-taylor-1994"],
        },
        {
          id: "iii-evidence", layer: "concept",
          title: [x("Feeling forgotten", "Ndjenja e harresës", "Sich vergessen fühlen"), x("in the waiting room", "në dhomën e pritjes", "im Warteraum")],
          lead: x(
            "Patients who did not feel forgotten were three times as likely to call their wait very short.",
            "Pacientët që nuk u ndien të harruar kishin tri herë më shumë shanse ta quanin pritjen shumë të shkurtër.",
            "Patienten, die sich nicht vergessen fühlten, nannten ihr Warten dreimal so häufig sehr kurz."),
          blocks: [
            { type: "p", text: x(
              "Spechbach and colleagues (2019) asked 509 patients in the outpatient emergency unit of Geneva University Hospitals about their wait, and took the time they actually saw a doctor from the clinical system. The measured wait averaged 78 minutes; patients put the maximum reasonable wait at about 65. More than half said no nurse had told them how long they would wait, and almost a quarter felt forgotten. The odds of judging the wait as very short were three times higher for patients who did not feel forgotten than for those who answered neutrally. The questionnaire was in French only and not validated, and no response rate was calculated.",
              "Spechbach dhe kolegët (2019) pyetën 509 pacientë në njësinë ambulatore të urgjencës të Spitaleve Universitare të Gjenevës për pritjen e tyre, dhe morën nga sistemi klinik kohën kur ata panë realisht mjekun. Pritja e matur mesatare ishte 78 minuta; pacientët e vunë pritjen maksimale të arsyeshme rreth 65. Më shumë se gjysma thanë se asnjë infermier nuk u kishte thënë sa do të prisnin, dhe pothuajse një e katërta u ndien të harruar. Shanset për ta gjykuar pritjen si shumë të shkurtër ishin tri herë më të larta për pacientët që nuk u ndien të harruar se për ata që u përgjigjën në mënyrë neutrale. Pyetësori ishte vetëm në frëngjisht dhe i pavlerësuar, dhe nuk u llogarit norma e përgjigjeve.",
              "Spechbach und Kollegen (2019) befragten 509 Patienten der ambulanten Notfallstation der Universitätskliniken Genf zu ihrem Warten und entnahmen den tatsächlichen Arztkontakt dem klinischen System. Die gemessene Wartezeit lag im Mittel bei 78 Minuten; als höchstens angemessen nannten die Patienten etwa 65. Mehr als die Hälfte gab an, keine Pflegekraft habe ihnen die Wartezeit genannt, und fast ein Viertel fühlte sich vergessen. Die Chance, das Warten als sehr kurz zu beurteilen, war bei Patienten, die sich nicht vergessen fühlten, dreimal so hoch wie bei neutral Antwortenden. Der Fragebogen war nur französisch und nicht validiert, eine Rücklaufquote wurde nicht berechnet.") },
            { type: "stats", cols: 3, items: [
              { n: "509", t: x("patients, Geneva emergency unit", "pacientë, urgjenca e Gjenevës", "Patienten, Notfallstation Genf"), by: x("Spechbach et al. 2019", "Spechbach et al. 2019", "Spechbach et al. 2019") },
              { n: x("53.2%", "53,2%", "53,2 %"), t: x("were given no waiting time by a nurse", "nuk morën kohë pritjeje nga infermieri", "erhielten keine Wartezeit von der Pflege"), by: x("Spechbach et al. 2019", "Spechbach et al. 2019", "Spechbach et al. 2019") },
              { n: "23%", t: x("felt forgotten", "u ndien të harruar", "fühlten sich vergessen"), by: x("Spechbach et al. 2019", "Spechbach et al. 2019", "Spechbach et al. 2019") },
            ] },
          ],
          note: x(
            "Spechbach et al. (2019), BMC Emergency Medicine 19, article 41, tables 3–4, read in full at PubMed Central for the Management Review No. 110.",
            "Spechbach et al. (2019), BMC Emergency Medicine 19, artikulli 41, tabelat 3–4, lexuar i plotë në PubMed Central për Management Review nr. 110.",
            "Spechbach et al. (2019), BMC Emergency Medicine 19, Artikel 41, Tabellen 3–4, für die Management Review Nr. 110 bei PubMed Central vollständig gelesen."),
          source: ["wait-spechbach-2019"],
        },
        {
          id: "iii-protocol", layer: "protocol",
          title: [x("Three sentences", "Tri fjali", "Drei Sätze"), x("in the first minute", "në minutën e parë", "in der ersten Minute")],
          lead: x(
            "What is happening, what we are doing, when you will hear from us.",
            "Çfarë po ndodh, çfarë po bëjmë, kur do të dëgjoni nga ne.",
            "Was los ist, was wir tun, wann Sie von uns hören."),
          blocks: [
            { type: "p", text: x(
              "A short, fixed script removes the most damaging part of an unexpected wait: the silence at its start. It does not need to promise a solution, only to make the situation and the next contact clear. Train it for the moments when waits are most likely, such as late arrivals, system outages, missing parcels and peaks, and keep the promise of the third sentence.",
              "Një skenar i shkurtër e i fiksuar e heq pjesën më të dëmshme të një pritjeje të papritur: heshtjen në fillim të saj. Nuk ka nevojë të premtojë zgjidhje, vetëm ta bëjë të qartë situatën dhe kontaktin e radhës. Stërvite për momentet kur pritjet janë më të mundshme, si mbërritjet e vona, rëniet e sistemit, pakot që mungojnë dhe pikët, dhe mbaje premtimin e fjalisë së tretë.",
              "Ein kurzes, festes Skript beseitigt den schädlichsten Teil unerwarteten Wartens: das Schweigen am Anfang. Es muss keine Lösung versprechen, nur die Lage und den nächsten Kontakt klar machen. Für die Momente üben, in denen Warten am wahrscheinlichsten ist, etwa späte Ankünfte, Systemausfälle, fehlende Pakete und Spitzen, und das Versprechen des dritten Satzes halten.") },
            { type: "rows", compact: true, items: [
              { h: x("1 · What", "1 · Çfarë", "1 · Was"), p: x("\"Your room is not ready because of a water problem.\"", "\"Dhoma juaj nuk është gati për shkak të një problemi me ujin.\"", "„Ihr Zimmer ist wegen eines Wasserschadens nicht bereit.“") },
              { h: x("2 · Doing", "2 · Duke bërë", "2 · Tun"), p: x("\"Housekeeping is preparing another one now.\"", "\"Pastrimi po përgatit një tjetër tani.\"", "„Das Housekeeping bereitet gerade ein anderes vor.“") },
              { h: x("3 · When", "3 · Kur", "3 · Wann"), p: x("\"I will update you in ten minutes at the latest.\"", "\"Do t'ju njoftoj më së voni pas dhjetë minutash.\"", "„Ich melde mich spätestens in zehn Minuten.“") },
            ] },
            { type: "callout", reading: true, text: x(
              "The third sentence is a promise. Keep it, even if the news has not changed.",
              "Fjalia e tretë është premtim. Mbaje, edhe nëse lajmi nuk ka ndryshuar.",
              "Der dritte Satz ist ein Versprechen. Halten, auch wenn sich nichts geändert hat.") },
          ],
          note: x(
            "Editorial protocol informed by Maister (1985), Taylor (1994) and Spechbach et al. (2019); the sentences are examples, not a validated script.",
            "Protokoll i redaksisë, i mbështetur te Maister (1985), Taylor (1994) dhe Spechbach et al. (2019); fjalitë janë shembuj, jo skenar i vërtetuar.",
            "Redaktionelles Protokoll, gestützt auf Maister (1985), Taylor (1994) und Spechbach et al. (2019); die Sätze sind Beispiele, kein validiertes Skript."),
          source: ["wait-maister-1985", "wait-taylor-1994", "wait-spechbach-2019"],
        },
      ],
    },
    {
      id: "ch-iv", type: "chapter", numeral: "IV",
      title: x("What to tell, and when", "Çfarë të thuash, dhe kur", "Was man sagt, und wann"),
      pages: [
        {
          id: "iv-scene", layer: "scene", more: "the-night-the-system-went-down",
          title: [x("The hold music", "Muzika e pritjes", "Die Wartemusik,"), x("that made it worse", "që e bëri më keq", "die es schlimmer machte")],
          lead: x(
            "The line played music and an apology every thirty seconds. Callers hung up and called again.",
            "Linja luante muzikë dhe një ndjesë çdo tridhjetë sekonda. Telefonuesit e mbyllnin dhe telefononin sërish.",
            "Die Leitung spielte Musik und alle dreißig Sekunden eine Entschuldigung. Anrufer legten auf und riefen erneut an."),
          blocks: [
            { type: "flag", text: x("Composite service-line scene, hypothetical, not a documented case", "Skenë e përbërë e një linje shërbimi, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Servicehotline-Szene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "One evening the booking system of a hotel group goes down and guests start calling the reservations line. The phone system answers every call with the same message: we apologise for the delay, your call is important to us, followed by music. Nobody knows whether they are second in line or thirtieth. Many hang up after a few minutes and call again, which pushes them to the back and adds to the load. A supervisor changes the message: the system is down, we expect it back within the hour, there are about twenty callers ahead of you. Fewer people hang up. The wait has not become shorter; it has become readable.",
              "Një mbrëmje sistemi i rezervimeve të një grupi hotelesh bie dhe mysafirët nisin të telefonojnë linjën e rezervimeve. Sistemi telefonik i përgjigjet çdo thirrjeje me të njëjtin mesazh: kërkojmë ndjesë për vonesën, thirrja juaj është e rëndësishme për ne, i ndjekur nga muzika. Askush nuk e di nëse është i dyti në radhë apo i tridhjeti. Shumë e mbyllin pas disa minutash dhe telefonojnë sërish, gjë që i shtyn në fund dhe e shton ngarkesën. Një mbikëqyrës e ndryshon mesazhin: sistemi ka rënë, presim të rikthehet brenda orës, para jush janë rreth njëzet telefonues. Më pak njerëz e mbyllin. Pritja nuk është bërë më e shkurtër; është bërë e lexueshme.",
              "Eines Abends fällt das Buchungssystem einer Hotelgruppe aus, und Gäste rufen die Reservierungsnummer an. Die Telefonanlage beantwortet jeden Anruf mit derselben Ansage: Wir bitten um Entschuldigung, Ihr Anruf ist uns wichtig, danach Musik. Niemand weiß, ob er Zweiter oder Dreißigster ist. Viele legen nach einigen Minuten auf und rufen erneut an, was sie ans Ende bringt und die Last erhöht. Eine Schichtleitung ändert die Ansage: Das System ist ausgefallen, wir erwarten es binnen einer Stunde zurück, vor Ihnen sind etwa zwanzig Anrufer. Weniger Menschen legen auf. Das Warten ist nicht kürzer geworden, aber lesbar.") },
            { type: "p", text: x(
              "The scene is constructed; the author's experience of system outages at a front desk is confirmed, this call centre is not. It anticipates two findings: that the most useful information depends on how long the wait is, and that people on hold want a sense of progress more than an apology.",
              "Skena është e ndërtuar; përvoja e autorit me rëniet e sistemit në recepsion është e konfirmuar, kjo qendër thirrjesh jo. Ajo paralajmëron dy gjetje: se informacioni më i dobishëm varet nga gjatësia e pritjes, dhe se njerëzit në pritje duan më shumë ndjenjën e përparimit se një ndjesë.",
              "Die Szene ist konstruiert; die Erfahrung des Autors mit Systemausfällen an der Rezeption ist bestätigt, dieses Callcenter nicht. Sie nimmt zwei Befunde vorweg: dass die nützlichste Information von der Länge des Wartens abhängt und dass Wartende eher ein Gefühl von Fortschritt wollen als eine Entschuldigung.") },
            { type: "callout", reading: true, text: x(
              "An apology repeated without news becomes noise.",
              "Një ndjesë e përsëritur pa lajm bëhet zhurmë.",
              "Eine Entschuldigung ohne Neuigkeit wird zu Lärm.") },
          ],
          note: x(
            "Constructed illustration of findings by Hui and Tse (1996) and Munichor and Rafaeli (2007). The essay named below is about the night the system went down.",
            "Ilustrim i ndërtuar i gjetjeve të Hui-t e Tse-së (1996) dhe Munichor-it e Rafaeli-t (2007). Eseja e përmendur më poshtë flet për natën kur ra sistemi.",
            "Konstruierte Illustration der Befunde von Hui und Tse (1996) sowie Munichor und Rafaeli (2007). Der unten genannte Essay handelt von der Nacht, in der das System ausfiel."),
          source: ["wait-hui-tse-1996", "wait-munichor-rafaeli-2007"],
        },
        {
          id: "iv-concept", layer: "concept",
          title: [x("The right information", "Informacioni i duhur", "Die richtige Information"), x("depends on the wait", "varet nga pritja", "hängt vom Warten ab")],
          lead: x(
            "For short waits, nothing helped much. For longer waits, the type of information mattered.",
            "Për pritjet e shkurtra, asgjë nuk ndihmoi shumë. Për pritjet më të gjata, lloji i informacionit kishte rëndësi.",
            "Bei kurzem Warten half nichts viel. Bei längerem Warten zählte die Art der Information."),
          blocks: [
            { type: "p", text: x(
              "Hui and Tse (1996) tested two kinds of waiting information in an experiment: the expected duration of the wait, and the person's position in the queue. They looked at how each changed perceived duration, the acceptability of the wait and the emotional response to it, and through these the evaluation of the service. Acceptability and emotional response carried the effect; perceived duration did not. Neither type of information had a significant effect when the wait was short. In an intermediate wait, telling people the duration helped more than telling them their position. In a long wait, the position helped more than the duration.",
              "Hui dhe Tse (1996) provuan në një eksperiment dy lloje informacioni për pritjen: kohëzgjatjen e pritshme të pritjes dhe pozicionin e personit në radhë. Ata panë si ndryshonte secili kohëzgjatjen e perceptuar, pranueshmërinë e pritjes dhe reagimin emocional ndaj saj, dhe përmes tyre vlerësimin e shërbimit. Pranueshmëria dhe reagimi emocional e bartën efektin; kohëzgjatja e perceptuar jo. Asnjë lloj informacioni nuk pati efekt të rëndësishëm kur pritja ishte e shkurtër. Në një pritje mesatare, t'u thuash njerëzve kohëzgjatjen ndihmoi më shumë se pozicioni. Në një pritje të gjatë, pozicioni ndihmoi më shumë se kohëzgjatja.",
              "Hui und Tse (1996) prüften in einem Experiment zwei Arten von Warteinformation: die erwartete Dauer und die Position in der Schlange. Sie untersuchten, wie jede die wahrgenommene Dauer, die Akzeptanz des Wartens und die emotionale Reaktion veränderte und darüber die Servicebewertung. Akzeptanz und emotionale Reaktion trugen den Effekt, die wahrgenommene Dauer nicht. Bei kurzem Warten hatte keine Information einen signifikanten Effekt. Bei mittlerem Warten half die Dauer mehr als die Position. Bei langem Warten half die Position mehr als die Dauer.") },
            { type: "p", text: x(
              "A plausible reading, not tested in the study, is that a long duration discourages while a moving position shows progress. Either way the practical rule is the same: match the message to the expected wait, and do not invest in information for waits too short to matter.",
              "Një lexim i mundshëm, i paprovuar në studim, është se një kohëzgjatje e gjatë dekurajon ndërsa një pozicion që lëviz tregon përparim. Sido që të jetë, rregulli praktik është i njëjtë: përshtate mesazhin me pritjen e pritshme, dhe mos investo në informacion për pritje shumë të shkurtra për të pasur rëndësi.",
              "Eine plausible, in der Studie nicht geprüfte Lesart: Eine lange Dauer entmutigt, eine vorrückende Position zeigt Fortschritt. So oder so ist die praktische Regel dieselbe: die Nachricht an die erwartete Wartezeit anpassen und nicht in Information für Wartezeiten investieren, die zu kurz sind, um zu zählen.") },
            { type: "cards", cols: 3, items: [
              { h: x("Short wait", "Pritje e shkurtër", "Kurzes Warten"), p: x("Little effect of either message.", "Pak efekt nga secili mesazh.", "Kaum Wirkung beider Nachrichten.") },
              { h: x("Intermediate", "Mesatare", "Mittel"), p: x("Tell the expected duration.", "Thuaj kohëzgjatjen e pritshme.", "Erwartete Dauer nennen.") },
              { h: x("Long wait", "Pritje e gjatë", "Langes Warten"), p: x("Show the position and its progress.", "Trego pozicionin dhe përparimin e tij.", "Position und ihr Vorrücken zeigen.") },
            ] },
          ],
          note: x(
            "Hui and Tse (1996), Journal of Marketing 60(2), 81–90, abstract; the reading in the second paragraph is editorial.",
            "Hui dhe Tse (1996), Journal of Marketing 60(2), 81–90, abstrakti; leximi në paragrafin e dytë është i redaksisë.",
            "Hui und Tse (1996), Journal of Marketing 60(2), 81–90, Abstract; die Lesart im zweiten Absatz ist redaktionell."),
          source: ["wait-hui-tse-1996"],
        },
        {
          id: "iv-evidence", layer: "concept",
          title: [x("Numbers rather", "Numra në vend", "Zahlen statt"), x("than apologies", "të ndjesave", "Entschuldigungen")],
          lead: x(
            "On real calls, telling callers their place in the queue worked better than music or apologies.",
            "Në thirrje reale, t'u thuash telefonuesve vendin e tyre në radhë funksionoi më mirë se muzika ose ndjesat.",
            "Bei echten Anrufen wirkte die Angabe des Platzes in der Schlange besser als Musik oder Entschuldigungen."),
          blocks: [
            { type: "p", text: x(
              "Munichor and Rafaeli (2007) compared three ways of filling telephone waits: music, apologies and information about the caller's location in the queue. In a field study of 123 real calls, call abandonment was lowest, and evaluations of the call most positive, when callers heard their location in the queue. In a second study with 83 participants in a simulated wait, the sense of progress in the queue, not the perceived waiting time, explained why the filler mattered.",
              "Munichor dhe Rafaeli (2007) krahasuan tri mënyra për të mbushur pritjet në telefon: muzikën, ndjesat dhe informacionin për vendin e telefonuesit në radhë. Në një studim në terren me 123 thirrje reale, braktisja e thirrjeve ishte më e ulët, dhe vlerësimet e thirrjes më pozitive, kur telefonuesit dëgjonin vendin e tyre në radhë. Në një studim të dytë me 83 pjesëmarrës në një pritje të simuluar, ndjenja e përparimit në radhë, jo koha e perceptuar e pritjes, shpjegoi pse mbushësi kishte rëndësi.",
              "Munichor und Rafaeli (2007) verglichen drei Arten, telefonisches Warten zu füllen: Musik, Entschuldigungen und Angaben zum Platz in der Schlange. In einer Feldstudie mit 123 echten Anrufen war die Abbruchrate am niedrigsten und die Bewertung am besten, wenn Anrufer ihren Platz in der Schlange hörten. In einer zweiten Studie mit 83 Teilnehmenden in simuliertem Warten erklärte das Gefühl des Vorankommens, nicht die wahrgenommene Wartezeit, warum der Füller zählte.") },
            { type: "p", text: x(
              "The samples are small and from one setting, but the result agrees with Hui and Tse and with the scene above. People can tolerate a wait they can see moving. They lose patience with one that feels frozen, however politely it is described.",
              "Mostrat janë të vogla dhe nga një mjedis i vetëm, por rezultati përputhet me Hui-n e Tse-në dhe me skenën më sipër. Njerëzit mund ta durojnë një pritje që e shohin të lëvizë. E humbasin durimin me një që duket e ngrirë, sado me mirësjellje të përshkruhet.",
              "Die Stichproben sind klein und aus einem Umfeld, doch das Ergebnis passt zu Hui und Tse und zur Szene oben. Menschen ertragen ein Warten, das sie vorankommen sehen. Bei einem, das erstarrt wirkt, verlieren sie die Geduld, wie höflich es auch beschrieben wird.") },
            { type: "stat", n: "123", t: x(
              "real calls: abandonment lowest and evaluations best when callers heard their place in the queue, compared with music or apologies (Munichor and Rafaeli, Journal of Applied Psychology, 2007).",
              "thirrje reale: braktisja më e ulët dhe vlerësimet më të mira kur telefonuesit dëgjonin vendin e tyre në radhë, krahasuar me muzikën ose ndjesat (Munichor dhe Rafaeli, Journal of Applied Psychology, 2007).",
              "echte Anrufe: geringste Abbruchrate und beste Bewertung, wenn Anrufer ihren Platz in der Schlange hörten, verglichen mit Musik oder Entschuldigungen (Munichor und Rafaeli, Journal of Applied Psychology, 2007).") },
          ],
          note: x(
            "Munichor and Rafaeli (2007), Journal of Applied Psychology 92(2), 511–518, abstract.",
            "Munichor dhe Rafaeli (2007), Journal of Applied Psychology 92(2), 511–518, abstrakti.",
            "Munichor und Rafaeli (2007), Journal of Applied Psychology 92(2), 511–518, Abstract."),
          source: ["wait-munichor-rafaeli-2007", "wait-hui-tse-1996"],
        },
        {
          id: "iv-protocol", layer: "protocol",
          title: [x("Match the message", "Përshtate mesazhin", "Die Nachricht"), x("to the wait", "me pritjen", "an das Warten anpassen")],
          lead: x(
            "Decide in advance what people hear at each length of wait.",
            "Vendos paraprakisht çfarë dëgjojnë njerëzit në çdo gjatësi pritjeje.",
            "Vorab festlegen, was Menschen bei jeder Wartelänge hören."),
          blocks: [
            { type: "p", text: x(
              "Write one short message for each band of wait at your counter, desk or phone line, using the waits you measured in Chapter I. Replace generic apologies with facts that show movement. Test the messages for a month and compare the number of people who leave the line or hang up.",
              "Shkruaj një mesazh të shkurtër për çdo brez pritjeje në sportelin, recepsionin ose linjën tënde të telefonit, duke përdorur pritjet që mate në Kapitullin I. Zëvendëso ndjesat e përgjithshme me fakte që tregojnë lëvizje. Provoji mesazhet për një muaj dhe krahaso numrin e njerëzve që e lënë radhën ose e mbyllin telefonin.",
              "Für jedes Warteband an Schalter, Rezeption oder Telefonleitung eine kurze Nachricht schreiben, gestützt auf die in Kapitel I gemessenen Wartezeiten. Allgemeine Entschuldigungen durch Fakten ersetzen, die Bewegung zeigen. Die Nachrichten einen Monat testen und vergleichen, wie viele die Schlange verlassen oder auflegen.") },
            { type: "steps", items: [
              { h: x("Under 2 minutes", "Nën 2 minuta", "Unter 2 Minuten"), p: x("Greet; no information needed.", "Përshëndet; nuk nevojitet informacion.", "Begrüßen; keine Information nötig.") },
              { h: x("2 to 10 minutes", "2 deri në 10 minuta", "2 bis 10 Minuten"), p: x("Tell the expected time, rounded up.", "Thuaj kohën e pritshme, të rrumbullakosur lart.", "Erwartete Zeit nennen, aufgerundet.") },
              { h: x("Over 10 minutes", "Mbi 10 minuta", "Über 10 Minuten"), p: x("Show position and progress; offer a callback or a seat.", "Trego pozicionin dhe përparimin; ofro rithirrje ose një vend ulur.", "Position und Fortschritt zeigen; Rückruf oder Sitzplatz anbieten.") },
              { h: x("Disruption", "Ndërprerje", "Störung"), p: x("Say what happened and when the next update comes.", "Thuaj çfarë ndodhi dhe kur vjen njoftimi tjetër.", "Sagen, was passiert ist und wann das nächste Update kommt.") },
            ] },
            { type: "callout", reading: true, text: x(
              "Tell people something that changes as they wait.",
              "U thuaj njerëzve diçka që ndryshon ndërsa presin.",
              "Menschen etwas sagen, das sich ändert, während sie warten.") },
          ],
          note: x(
            "Editorial protocol informed by Hui and Tse (1996), Munichor and Rafaeli (2007) and Katz and Martin (1989); the time bands are editorial and need local data.",
            "Protokoll i redaksisë, i mbështetur te Hui e Tse (1996), Munichor e Rafaeli (2007) dhe Katz e Martin (1989); brezat kohorë janë të redaksisë dhe kërkojnë të dhëna vendore.",
            "Redaktionelles Protokoll, gestützt auf Hui und Tse (1996), Munichor und Rafaeli (2007) sowie Katz und Martin (1989); die Zeitbänder sind redaktionell und brauchen lokale Daten."),
          source: ["wait-hui-tse-1996", "wait-munichor-rafaeli-2007", "wait-katz-1989"],
        },
      ],
    },
    {
      id: "ch-v", type: "chapter", numeral: "V",
      title: x("Fair lines", "Radhët e drejta", "Gerechte Schlangen"),
      pages: [
        {
          id: "v-scene", layer: "scene", more: "high-volume-days",
          title: [x("The walk that", "Ecja që", "Der Weg, der"), x("ended the complaints", "i mbylli ankesat", "die Beschwerden beendete")],
          lead: x(
            "The airport made passengers walk six minutes instead of one. The complaints almost stopped.",
            "Aeroporti i bëri pasagjerët të ecnin gjashtë minuta në vend të një. Ankesat pothuajse pushuan.",
            "Der Flughafen ließ Fluggäste sechs statt einer Minute gehen. Die Beschwerden hörten fast auf."),
          blocks: [
            { type: "flag", text: x("Reported case, retold as Larson (1987) gives it; the original report was not read", "Rast i raportuar, i rrëfyer siç e jep Larson (1987); raporti origjinal nuk u lexua", "Berichteter Fall, nacherzählt nach Larson (1987); der Originalbericht wurde nicht gelesen") },
            { type: "p", text: x(
              "Larson (1987) retells a case reported by Martin (1983). At Houston airport, passengers from eight or so morning flights complained about waiting for their bags. The airport hired more baggage handlers until the total delay never exceeded eight minutes, an accepted industry standard, and the complaints continued. A closer look showed that passengers walked one minute from the aircraft to the carousel and then waited seven. Those with only hand luggage went straight to the taxi stand. For seven minutes, everyone else watched people who had left the plane after them start their day first. The solution was to park the aircraft further out and use the most distant carousel. The walk grew from one minute to six, and passenger complaints dropped to nearly zero.",
              "Larson (1987) rrëfen një rast të raportuar nga Martin (1983). Në aeroportin e Houstonit, pasagjerët e rreth tetë fluturimeve të mëngjesit ankoheshin për pritjen e bagazheve. Aeroporti mori më shumë punëtorë bagazhesh derisa vonesa totale nuk kalonte kurrë tetë minuta, standard i pranuar në sektor, dhe ankesat vazhduan. Një vështrim më i afërt tregoi se pasagjerët ecnin një minutë nga avioni te shiriti dhe pastaj prisnin shtatë. Ata që kishin vetëm bagazh dore shkonin drejt te taksitë. Për shtatë minuta, të gjithë të tjerët shihnin njerëz që kishin zbritur pas tyre ta nisnin ditën të parët. Zgjidhja ishte ta parkonin avionin më larg dhe të përdornin shiritin më të largët. Ecja u rrit nga një minutë në gjashtë, dhe ankesat e pasagjerëve ranë pothuajse në zero.",
              "Larson (1987) erzählt einen von Martin (1983) berichteten Fall nach. Am Flughafen Houston beschwerten sich Fluggäste von etwa acht Morgenflügen über das Warten auf ihr Gepäck. Der Flughafen stellte mehr Gepäckarbeiter ein, bis die Gesamtverzögerung nie mehr als acht Minuten betrug, ein anerkannter Branchenstandard, und die Beschwerden gingen weiter. Genauer betrachtet gingen die Fluggäste eine Minute vom Flugzeug zum Band und warteten dann sieben. Wer nur Handgepäck hatte, ging direkt zum Taxistand. Sieben Minuten lang sahen alle anderen Menschen, die nach ihnen ausgestiegen waren, ihren Tag zuerst beginnen. Die Lösung: das Flugzeug weiter draußen parken und das entfernteste Band nutzen. Der Weg wuchs von einer auf sechs Minuten, und die Beschwerden fielen fast auf null.") },
            { type: "p", text: x(
              "The case is old and second-hand, and the walk alone did not make the wait fair; it hid the comparison. It shows the strength of the feeling that someone who came later has gone first. That feeling can outweigh the minutes themselves.",
              "Rasti është i vjetër dhe i dorës së dytë, dhe vetëm ecja nuk e bëri pritjen të drejtë; e fshehu krahasimin. Ai tregon forcën e ndjenjës se dikush që erdhi më vonë ka shkuar i pari. Kjo ndjenjë mund të peshojë më shumë se vetë minutat.",
              "Der Fall ist alt und aus zweiter Hand, und der Weg allein machte das Warten nicht gerecht; er verbarg den Vergleich. Er zeigt, wie stark das Gefühl ist, dass jemand, der später kam, zuerst dran war. Dieses Gefühl kann schwerer wiegen als die Minuten selbst.") },
          ],
          note: x(
            "Larson (1987), Operations Research 35(6), page 897, read in full for the Management Review No. 110; Martin (1983) was not read. The essay named below is about high-volume days.",
            "Larson (1987), Operations Research 35(6), faqja 897, lexuar i plotë për Management Review nr. 110; Martin (1983) nuk u lexua. Eseja e përmendur më poshtë flet për ditët me vëllim të lartë.",
            "Larson (1987), Operations Research 35(6), Seite 897, für die Management Review Nr. 110 vollständig gelesen; Martin (1983) wurde nicht gelesen. Der unten genannte Essay handelt von Tagen mit hohem Volumen."),
          source: ["wait-larson-1987"],
        },
        {
          id: "v-concept", layer: "concept",
          title: [x("Queues are", "Radhët janë", "Schlangen sind"), x("small societies", "shoqëri të vogla", "kleine Gesellschaften")],
          lead: x(
            "People judge a line by its justice as well as by its length.",
            "Njerëzit e gjykojnë një radhë nga drejtësia e saj, jo vetëm nga gjatësia.",
            "Menschen beurteilen eine Schlange nach ihrer Gerechtigkeit, nicht nur nach ihrer Länge."),
          blocks: [
            { type: "p", text: x(
              "Larson (1987) called his paper speculative and built it on personal experience, but it changed how queue designers think. A queue, he argued, is a social system with rules of justice. The most visible violation is the slip: you join a line, someone joins later, and that person is served before you. In practice, separate lines in front of parallel counters make slips likely, because one line moves faster by chance; a single line feeding several counters avoids them. Maister (1985) made the underlying point in his proposition that unfair waits feel longer than equitable ones.",
              "Larson (1987) e quajti punimin e tij spekulativ dhe e ndërtoi mbi përvojën personale, por ai ndryshoi mënyrën si mendojnë projektuesit e radhëve. Një radhë, argumentoi ai, është sistem shoqëror me rregulla drejtësie. Shkelja më e dukshme është kalimi përpara: hyn në një radhë, dikush hyn më vonë, dhe ai person shërbehet para teje. Në praktikë, radhët e veçanta përpara sporteleve paralele i bëjnë të mundshme kalimet përpara, sepse njëra radhë lëviz më shpejt rastësisht; një radhë e vetme që ushqen disa sportele i shmang. Maister (1985) e tha idenë themelore në tezën se pritjet e padrejta duken më të gjata se ato të barabarta.",
              "Larson (1987) nannte seinen Aufsatz spekulativ und stützte ihn auf eigene Erfahrung, doch er veränderte das Denken der Schlangenplaner. Eine Schlange, argumentierte er, ist ein soziales System mit Gerechtigkeitsregeln. Der sichtbarste Verstoß ist das Überholen: Man stellt sich an, jemand kommt später und wird früher bedient. In der Praxis machen getrennte Schlangen vor parallelen Schaltern das Überholen wahrscheinlich, weil eine zufällig schneller läuft; eine einzige Schlange für mehrere Schalter vermeidet es. Maister (1985) formulierte den Kern in der These, dass ungerechtes Warten länger wirkt als gerechtes.") },
            { type: "callout", reading: true, text: x(
              "Being overtaken costs more patience than waiting.",
              "Të të kalojnë përpara kushton më shumë durim se pritja.",
              "Überholt zu werden kostet mehr Geduld als Warten.") },
          ],
          note: x(
            "Larson (1987), pages 895–896, and Maister (1985), both read in full for the Management Review No. 110. The remark on parallel lines is editorial.",
            "Larson (1987), faqet 895–896, dhe Maister (1985), të dy të lexuar të plotë për Management Review nr. 110. Vërejtja për radhët paralele është e redaksisë.",
            "Larson (1987), Seiten 895–896, und Maister (1985), beide für die Management Review Nr. 110 vollständig gelesen. Die Bemerkung zu parallelen Schlangen ist redaktionell."),
          source: ["wait-larson-1987", "wait-maister-1985"],
        },
        {
          id: "v-evidence", layer: "concept",
          title: [x("People look back,", "Njerëzit shikojnë pas,", "Menschen schauen zurück"), x("and count the line", "dhe numërojnë radhën", "und zählen die Schlange")],
          lead: x(
            "The people behind you and the length of the line in front both change how you wait.",
            "Njerëzit pas teje dhe gjatësia e radhës përpara të dyja ndryshojnë si pret.",
            "Die Menschen hinter einem und die Länge der Schlange davor verändern beide das Warten."),
          blocks: [
            { type: "p", text: x(
              "Zhou and Soman (2003) found in a series of studies that as the number of people behind a person in a queue increased, that person felt relatively more positive and was less likely to leave the line. They attribute this mainly to social comparison: people compare themselves with those less fortunate behind them. Lu, Musalem, Olivares and Schilkrut (2013) combined video recognition of the queue at a store's deli counter with sales data. Waiting had a non-linear effect on whether customers bought, and customers appeared to focus mostly on the length of the line, without adjusting enough for how fast it moved.",
              "Zhou dhe Soman (2003) gjetën në një seri studimesh se, ndërsa rritej numri i njerëzve pas një personi në radhë, ai person ndihej relativisht më pozitiv dhe kishte më pak gjasa ta linte radhën. Ata e shpjegojnë kryesisht me krahasimin shoqëror: njerëzit krahasohen me ata më pak me fat pas tyre. Lu, Musalem, Olivares dhe Schilkrut (2013) kombinuan njohjen me video të radhës te banaku i ushqimeve të një dyqani me të dhënat e shitjeve. Pritja pati efekt jolinear nëse klientët blinin, dhe dukej se klientët përqendroheshin kryesisht te gjatësia e radhës, pa e marrë mjaftueshëm parasysh sa shpejt lëvizte.",
              "Zhou und Soman (2003) fanden in mehreren Studien: Je mehr Menschen hinter einer Person in der Schlange standen, desto positiver fühlte sie sich und desto seltener verließ sie die Schlange. Sie erklären das vor allem mit sozialem Vergleich: Man vergleicht sich mit den weniger Glücklichen dahinter. Lu, Musalem, Olivares und Schilkrut (2013) verbanden Videoerkennung der Schlange an der Feinkosttheke eines Ladens mit Verkaufsdaten. Warten wirkte nicht linear darauf, ob Kunden kauften, und Kunden achteten offenbar vor allem auf die Länge der Schlange, ohne ihr Tempo genug zu berücksichtigen.") },
            { type: "p", text: x(
              "The second finding has a practical sting. The authors note that pooling several queues into a single one, the fair design of the previous page, may make the line customers see longer and could therefore lower sales. Fairness and the look of the line both matter. A single line that also shows how fast it moves, or how many servers it feeds, may get the benefit of both.",
              "Gjetja e dytë ka një thumb praktik. Autorët vënë re se bashkimi i disa radhëve në një të vetme, dizajni i drejtë i faqes së mëparshme, mund ta bëjë radhën që shohin klientët më të gjatë dhe për rrjedhojë mund t'i ulë shitjet. Drejtësia dhe pamja e radhës kanë të dyja rëndësi. Një radhë e vetme që tregon edhe sa shpejt lëviz, ose sa sportele ushqen, mund t'i marrë përfitimet e të dyjave.",
              "Der zweite Befund hat einen praktischen Haken. Die Autoren halten fest, dass das Zusammenlegen mehrerer Schlangen zu einer, das gerechte Design der vorigen Seite, die sichtbare Schlange verlängern und so den Umsatz senken kann. Gerechtigkeit und Anblick der Schlange zählen beide. Eine einzige Schlange, die auch zeigt, wie schnell sie läuft oder wie viele Schalter sie bedient, kann beide Vorteile vereinen.") },
            { type: "callout", reading: true, text: x(
              "Customers see length. Show them speed.",
              "Klientët shohin gjatësinë. Tregoju shpejtësinë.",
              "Kunden sehen Länge. Ihnen das Tempo zeigen.") },
          ],
          note: x(
            "Zhou and Soman (2003), Journal of Consumer Research 29(4), 517–530, abstract; Lu et al. (2013), Management Science 59(8), 1743–1763, abstract. The suggestion in the last two sentences is editorial.",
            "Zhou dhe Soman (2003), Journal of Consumer Research 29(4), 517–530, abstrakti; Lu et al. (2013), Management Science 59(8), 1743–1763, abstrakti. Sugjerimi në dy fjalitë e fundit është i redaksisë.",
            "Zhou und Soman (2003), Journal of Consumer Research 29(4), 517–530, Abstract; Lu et al. (2013), Management Science 59(8), 1743–1763, Abstract. Der Vorschlag in den letzten beiden Sätzen ist redaktionell."),
          source: ["wait-zhou-soman-2003", "wait-lu-2013"],
        },
        {
          id: "v-protocol", layer: "protocol",
          title: [x("Design the line", "Projekto radhën", "Die Schlange"), x("to be visibly fair", "që të duket e drejtë", "sichtbar gerecht gestalten")],
          lead: x(
            "No overtaking, clear exceptions, visible speed.",
            "Pa kalime përpara, përjashtime të qarta, shpejtësi e dukshme.",
            "Kein Überholen, klare Ausnahmen, sichtbares Tempo."),
          blocks: [
            { type: "p", text: x(
              "Walk the line of Chapter I again with one question: can anyone here feel overtaken? Look at parallel counters, priority guests, phone calls answered while people wait at the desk, and staff who serve someone who just walked in. Then change the layout or the rule, and explain any exception where people can see it.",
              "Ecë sërish në radhën e Kapitullit I me një pyetje: a mund të ndihet dikush këtu i kaluar përpara? Shiko sportelet paralele, mysafirët me përparësi, telefonatat që merren ndërsa njerëzit presin te recepsioni, dhe stafin që shërben dikë që sapo hyri. Pastaj ndrysho vendosjen ose rregullin, dhe shpjegoje çdo përjashtim aty ku njerëzit mund ta shohin.",
              "Die Schlange aus Kapitel I erneut abgehen, mit einer Frage: Kann sich hier jemand überholt fühlen? Auf parallele Schalter achten, Vorrangsgäste, Telefonate, die angenommen werden, während Menschen an der Rezeption warten, und Personal, das jemanden bedient, der gerade hereinkam. Dann Aufstellung oder Regel ändern und jede Ausnahme dort erklären, wo Menschen sie sehen.") },
            { type: "steps", items: [
              { h: x("One line, many servers", "Një radhë, shumë sportele", "Eine Schlange, mehrere Schalter"), p: x("Where space allows, to prevent slips.", "Ku e lejon hapësira, për të parandaluar kalimet përpara.", "Wo Platz ist, um Überholen zu verhindern.") },
              { h: x("Show the speed", "Trego shpejtësinë", "Tempo zeigen"), p: x("Open counters, or the expected wait.", "Sportelet e hapura, ose pritjen e pritshme.", "Offene Schalter oder erwartete Wartezeit.") },
              { h: x("Explain priority", "Shpjego përparësinë", "Vorrang erklären"), p: x("A sign or a sentence for every exception.", "Një tabelë ose një fjali për çdo përjashtim.", "Ein Schild oder ein Satz für jede Ausnahme.") },
              { h: x("Phone after the person", "Telefoni pas personit", "Telefon nach der Person"), p: x("The guest at the desk first, unless urgent.", "Mysafiri te recepsioni i pari, përveç rasteve urgjente.", "Der Gast an der Rezeption zuerst, außer im Notfall.") },
            ] },
          ],
          note: x(
            "Editorial protocol informed by Larson (1987), Maister (1985) and Lu et al. (2013).",
            "Protokoll i redaksisë, i mbështetur te Larson (1987), Maister (1985) dhe Lu et al. (2013).",
            "Redaktionelles Protokoll, gestützt auf Larson (1987), Maister (1985) und Lu et al. (2013)."),
          source: ["wait-larson-1987", "wait-maister-1985", "wait-lu-2013"],
        },
      ],
    },
    {
      id: "ch-vi", type: "chapter", numeral: "VI",
      title: x("Showing the work", "Ta tregosh punën", "Die Arbeit zeigen"),
      pages: [
        {
          id: "vi-scene", layer: "scene", more: "the-system-is-faster-than-you",
          title: [x("The waiting room", "Dhoma e pritjes", "Der Warteraum"), x("without the screens", "pa xhamat mbrojtës", "ohne Schutzscheiben")],
          lead: x(
            "A housing office took down its protective screens and gave better information about delays. Tension fell.",
            "Një zyrë strehimi i hoqi xhamat mbrojtës dhe dha informacion më të mirë për vonesat. Tensioni ra.",
            "Ein Wohnungsamt entfernte seine Schutzscheiben und informierte besser über Verzögerungen. Die Spannung sank."),
          blocks: [
            { type: "flag", text: x("Reported case, as the HSE guide describes it, without further details", "Rast i raportuar, siç e përshkruan udhëzuesi i HSE-së, pa detaje të tjera", "Berichteter Fall, wie ihn der HSE-Leitfaden beschreibt, ohne weitere Einzelheiten") },
            { type: "p", text: x(
              "Britain's Health and Safety Executive, in its guide on violence at work, describes one housing department. Its protective screens made it difficult for staff and the public to speak to each other, which raised tension. The department introduced a package of measures: it took the screens down, provided more comfortable waiting areas and gave better information about waiting lists and delays. According to the guide, the package reduced tension and violent incidents. The guide does not say how much, or which measure mattered most.",
              "Ekzekutivi britanik për Shëndetin dhe Sigurinë, në udhëzuesin e tij për dhunën në punë, përshkruan një departament strehimi. Xhamat e tij mbrojtës e bënin të vështirë që stafi dhe publiku të flisnin me njëri-tjetrin, gjë që e rriste tensionin. Departamenti futi një paketë masash: hoqi xhamat, siguroi zona pritjeje më të rehatshme dhe dha informacion më të mirë për listat e pritjes dhe vonesat. Sipas udhëzuesit, paketa e uli tensionin dhe rastet e dhunës. Udhëzuesi nuk thotë sa, ose cila masë peshoi më shumë.",
              "Die britische Arbeitsschutzbehörde HSE beschreibt in ihrem Leitfaden zu Gewalt am Arbeitsplatz ein Wohnungsamt. Dessen Schutzscheiben erschwerten das Gespräch zwischen Personal und Publikum, was die Spannung erhöhte. Das Amt führte ein Maßnahmenpaket ein: Es nahm die Scheiben ab, schuf bequemere Wartebereiche und informierte besser über Wartelisten und Verzögerungen. Laut Leitfaden senkte das Paket Spannung und Gewaltvorfälle. Wie stark und welche Maßnahme am meisten zählte, sagt er nicht.") },
            { type: "p", text: x(
              "The case comes from guidance, not from a study, and it is short. It is included because it joins the two halves of this volume: what waiting people feel and how they treat the staff who serve them. A wait that is visible, explained and humane is also a safer one for the people behind the counter.",
              "Rasti vjen nga një udhëzues, jo nga një studim, dhe është i shkurtër. Përfshihet sepse i bashkon dy gjysmat e këtij vëllimi: çfarë ndiejnë njerëzit që presin dhe si e trajtojnë stafin që u shërben. Një pritje e dukshme, e shpjeguar dhe njerëzore është gjithashtu më e sigurt për njerëzit pas sportelit.",
              "Der Fall stammt aus einem Leitfaden, nicht aus einer Studie, und er ist kurz. Er steht hier, weil er die beiden Hälften dieses Bandes verbindet: was Wartende fühlen und wie sie das Personal behandeln, das sie bedient. Ein sichtbares, erklärtes und menschliches Warten ist auch für die Menschen hinter dem Schalter sicherer.") },
            { type: "callout", reading: true, text: x(
              "A better wait protects the customer's patience and the employee's safety.",
              "Një pritje më e mirë mbron durimin e klientit dhe sigurinë e punonjësit.",
              "Ein besseres Warten schützt die Geduld des Kunden und die Sicherheit der Beschäftigten.") },
          ],
          note: x(
            "HSE, Violence at work: a guide for employers (INDG69, rev. 2006), page 5, read in full for the Management Review No. 110. The essay named below is about systems that move faster than people.",
            "HSE, Violence at work: a guide for employers (INDG69, rev. 2006), faqja 5, lexuar i plotë për Management Review nr. 110. Eseja e përmendur më poshtë flet për sistemet që lëvizin më shpejt se njerëzit.",
            "HSE, Violence at work: a guide for employers (INDG69, rev. 2006), Seite 5, für die Management Review Nr. 110 vollständig gelesen. Der unten genannte Essay handelt von Systemen, die schneller sind als Menschen."),
          source: ["wait-hse-indg69"],
        },
        {
          id: "vi-concept", layer: "concept",
          title: [x("Visible effort", "Përpjekja e dukshme", "Sichtbare Mühe"), x("changes the wait", "e ndryshon pritjen", "verändert das Warten")],
          lead: x(
            "People valued a slower service more when they could see the work being done for them.",
            "Njerëzit e vlerësuan më shumë një shërbim më të ngadaltë kur mund të shihnin punën që bëhej për ta.",
            "Menschen schätzten einen langsameren Service mehr, wenn sie die Arbeit für sie sehen konnten."),
          blocks: [
            { type: "p", text: x(
              "Buell and Norton (2011) ran five experiments simulating online travel and dating services. When a website showed the effort it was making, for example by displaying what it was searching, people sometimes preferred it to a site that returned the same results instantly. They called this the labour illusion. Perceived effort created a sense of reciprocity, and together these explained the higher value. The Boston bank found something related. News screens above the counters made customers more interested in the wait, without changing how long it felt; satisfaction rose slightly but not significantly.",
              "Buell dhe Norton (2011) zhvilluan pesë eksperimente që simulonin shërbime online udhëtimesh dhe njohjesh. Kur një faqe tregonte përpjekjen që po bënte, për shembull duke shfaqur çfarë po kërkonte, njerëzit nganjëherë e preferonin ndaj një faqeje që jepte të njëjtat rezultate menjëherë. Ata e quajtën këtë iluzioni i punës. Përpjekja e perceptuar krijoi ndjenjën e reciprocitetit, dhe së bashku e shpjeguan vlerën më të lartë. Banka e Bostonit gjeti diçka të afërt. Ekranet e lajmeve mbi sportele i bënë klientët më të interesuar gjatë pritjes, pa ndryshuar sa e gjatë dukej ajo; kënaqësia u rrit pak, por jo në mënyrë të rëndësishme.",
              "Buell und Norton (2011) führten fünf Experimente durch, die Online-Reise- und Partnerbörsen simulierten. Zeigte eine Website ihre Mühe, etwa was sie gerade durchsuchte, zogen Menschen sie mitunter einer Seite vor, die dieselben Ergebnisse sofort lieferte. Sie nannten das die Arbeitsillusion. Wahrgenommene Mühe erzeugte ein Gefühl der Gegenseitigkeit, und beides erklärte den höheren Wert. Die Bostoner Bank fand Verwandtes. Nachrichtenanzeigen über den Schaltern machten das Warten interessanter, ohne seine gefühlte Länge zu ändern; die Zufriedenheit stieg leicht, aber nicht signifikant.") },
            { type: "pairs", from: x("Ordinary line", "Radha e zakonshme", "Normale Schlange"), to: x("News screens", "Ekrane lajmesh", "Nachrichtenanzeigen"), max: 10, label: x("Interest while waiting, scale 1–10, Boston bank study", "Interesi gjatë pritjes, shkalla 1–10, studimi i bankës së Bostonit", "Interesse beim Warten, Skala 1–10, Bostoner Bankstudie"), rows: [
              { k: x("Waits under 4 minutes", "Pritje nën 4 minuta", "Warten unter 4 Minuten"), a: 3.9, an: x("3.9", "3,9", "3,9"), b: 5, bn: x("5.0", "5,0", "5,0") },
              { k: x("Waits of 4–12 minutes", "Pritje 4–12 minuta", "Warten von 4–12 Minuten"), a: 3.8, an: x("3.8", "3,8", "3,8"), b: 5.6, bn: x("5.6", "5,6", "5,6"), alert: true },
            ] },
          ],
          note: x(
            "Buell and Norton (2011), Management Science 57(9), 1564–1579, abstract; Katz and Martin (1989), pages 49–54 and tables 3–4 (p = .086 and p = .021).",
            "Buell dhe Norton (2011), Management Science 57(9), 1564–1579, abstrakti; Katz dhe Martin (1989), faqet 49–54 dhe tabelat 3–4 (p = 0,086 dhe p = 0,021).",
            "Buell und Norton (2011), Management Science 57(9), 1564–1579, Abstract; Katz und Martin (1989), Seiten 49–54 und Tabellen 3–4 (p = 0,086 und p = 0,021)."),
          source: ["wait-buell-norton-2011", "wait-katz-1989"],
        },
        {
          id: "vi-protocol", layer: "protocol",
          title: [x("A 30-day", "Një rishikim 30-ditor", "Eine 30-Tage-"), x("wait review", "i pritjes", "Warteprüfung")],
          lead: x(
            "Measure the clock and the feeling, change one thing, measure both again.",
            "Mat orën dhe ndjenjën, ndrysho një gjë, mati përsëri të dyja.",
            "Uhr und Gefühl messen, eine Sache ändern, beides erneut messen."),
          blocks: [
            { type: "p", text: x(
              "The review ties the chapters together. It needs no new system, only a few observations at the busiest hours, a short question to customers and the complaint log the operation already keeps. Do not let it replace capacity planning; use it to make the waits that remain less damaging.",
              "Rishikimi i lidh kapitujt bashkë. Nuk kërkon sistem të ri, vetëm disa vëzhgime në orët më të ngarkuara, një pyetje të shkurtër për klientët dhe regjistrin e ankesave që operacioni e mban tashmë. Mos lejo që ta zëvendësojë planifikimin e kapacitetit; përdore që pritjet që mbeten të bëjnë më pak dëm.",
              "Die Prüfung verbindet die Kapitel. Sie braucht kein neues System, nur einige Beobachtungen zu Spitzenzeiten, eine kurze Kundenfrage und das ohnehin geführte Beschwerdeprotokoll. Sie ersetzt keine Kapazitätsplanung; sie macht die verbleibenden Wartezeiten weniger schädlich.") },
            { type: "steps", items: [
              { h: x("Day 0 · baseline", "Dita 0 · pika e nisjes", "Tag 0 · Ausgangslage"), p: x("Measured and felt wait at two peak hours; wait complaints.", "Pritja e matur dhe e ndier në dy orë pik; ankesat për pritjen.", "Gemessene und gefühlte Wartezeit zu zwei Spitzenstunden; Wartebeschwerden.") },
              { h: x("Day 7 · diagnose", "Dita 7 · diagnoza", "Tag 7 · Diagnose"), p: x("Unoccupied, unknown, unexplained or unfair?", "E pazënë, e panjohur, e pashpjeguar apo e padrejtë?", "Unbeschäftigt, unbekannt, unerklärt oder ungerecht?") },
              { h: x("Day 14 · one change", "Dita 14 · një ndryshim", "Tag 14 · eine Änderung"), p: x("A first greeting, a time, a script, one line or visible work.", "Një përshëndetje e parë, një kohë, një skenar, një radhë ose punë e dukshme.", "Erster Gruß, eine Zeitangabe, ein Skript, eine Schlange oder sichtbare Arbeit.") },
              { h: x("Day 30 · decide", "Dita 30 · vendos", "Tag 30 · entscheiden"), p: x("Repeat day 0; keep, adjust or stop.", "Përsërit ditën 0; mbaje, rregulloje ose ndale.", "Tag 0 wiederholen; beibehalten, anpassen oder beenden.") },
            ] },
            { type: "callout", reading: true, text: x(
              "Shorten the wait where you can. Where you cannot, make it known, fair and occupied.",
              "Shkurtoje pritjen aty ku mundesh. Aty ku nuk mundesh, bëje të njohur, të drejtë dhe të zënë.",
              "Warten verkürzen, wo es geht. Wo nicht, es bekannt, gerecht und beschäftigt machen.") },
          ],
          note: x(
            "Editorial protocol informed by Maister (1985), Katz and Martin (1989), Hui and Tse (1996) and Larson (1987); not a service standard.",
            "Protokoll i redaksisë, i mbështetur te Maister (1985), Katz e Martin (1989), Hui e Tse (1996) dhe Larson (1987); nuk është standard shërbimi.",
            "Redaktionelles Protokoll, gestützt auf Maister (1985), Katz und Martin (1989), Hui und Tse (1996) und Larson (1987); kein Servicestandard."),
          source: ["wait-maister-1985", "wait-katz-1989", "wait-hui-tse-1996", "wait-larson-1987"],
        },
      ],
    },
    {
      id: "tool", tool: "/tools/guest-complaints/",
      kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: [x("One card.", "Një kartë.", "Eine Karte."), x("One line.", "Një radhë.", "Eine Schlange.")],
      lead: x(
        "The Waiting Line Card: a check of one queue at one busy hour, done by standing in it. Not a customer survey or a staffing model; it records no names and no personal data of customers or staff.",
        "Karta e radhës së pritjes: një kontroll i një radhe në një orë të ngarkuar, i bërë duke qëndruar në të. Nuk është anketë klientësh ose model stafi; nuk regjistron emra dhe asnjë të dhënë personale të klientëve ose stafit.",
        "Die Karte der Warteschlange: eine Prüfung einer Schlange zu einer Spitzenstunde, durch Anstellen. Keine Kundenbefragung und kein Personalmodell; sie erfasst keine Namen und keine personenbezogenen Daten von Kunden oder Personal."),
      blocks: [
        { type: "form", items: [
          { h: x("Place and hour", "Vendi dhe ora", "Ort und Stunde"), hint: x("which counter, desk or phone line, at which peak?", "cili sportel, recepsion ose linjë telefoni, në cilin pik?", "welcher Schalter, welche Rezeption oder Leitung, zu welcher Spitze?") },
          { h: x("Measured wait", "Pritja e matur", "Gemessene Wartezeit"), hint: x("entry to service for ten people: shortest, typical, longest.", "nga hyrja te shërbimi për dhjetë veta: më e shkurtra, tipike, më e gjata.", "Eintritt bis Bedienung für zehn Personen: kürzeste, typische, längste.") },
          { h: x("Felt wait", "Pritja e ndier", "Gefühlte Wartezeit"), hint: x("what did two customers say it felt like?", "sa u duk sipas dy klientëve?", "wie lang kam es zwei Kunden vor?") },
          { h: x("First contact", "Kontakti i parë", "Erster Kontakt"), hint: x("after how long was each person acknowledged?", "pas sa kohësh u përshëndet çdo person?", "nach welcher Zeit wurde jede Person wahrgenommen?") },
          { h: x("Information", "Informacioni", "Information"), hint: x("could people tell how long and why? did it change as they waited?", "a mund ta dinin njerëzit sa dhe pse? a ndryshoi ndërsa prisnin?", "war erkennbar, wie lange und warum? änderte es sich beim Warten?") },
          { h: x("Fairness", "Drejtësia", "Gerechtigkeit"), hint: x("did anyone overtake? were exceptions explained?", "a kaloi dikush përpara? a u shpjeguan përjashtimet?", "hat jemand überholt? wurden Ausnahmen erklärt?") },
          { h: x("One change", "Një ndryshim", "Eine Änderung"), hint: x("what will change at this line this month, and who owns it?", "çfarë do të ndryshojë në këtë radhë këtë muaj, dhe kush e ka në dorë?", "was ändert sich diesen Monat an dieser Schlange, und wer verantwortet es?") },
        ] },
      ],
      note: x(
        "Decision gate: aggression, safety risks and medical urgency go to the authorised process at once, not to this card. The card is an editorial proposal; the Guest Complaints tool on this site has a category for check-in waits, where complaints about waiting can be logged and compared before and after a change.",
        "Pika e vendimit: agresioni, rreziqet e sigurisë dhe urgjencat mjekësore shkojnë menjëherë te procesi i autorizuar, jo te kjo kartë. Karta është propozim i redaksisë; mjeti Guest Complaints në këtë faqe ka një kategori për pritjen në check-in, ku ankesat për pritjen mund të regjistrohen dhe të krahasohen para dhe pas një ndryshimi.",
        "Entscheidungspunkt: Aggression, Sicherheitsrisiken und medizinische Notfälle gehen sofort in den freigegebenen Prozess, nicht auf diese Karte. Die Karte ist ein redaktioneller Vorschlag; das Werkzeug Guest Complaints auf dieser Seite hat eine Kategorie für Wartezeit beim Check-in, in der Beschwerden über das Warten vor und nach einer Änderung erfasst und verglichen werden können."),
      source: ["wait-maister-1985", "wait-hse-indg69"],
    },
    {
      id: "closing",
      kicker: x("Closing essay", "Eseja e mbylljes", "Schlussessay"),
      title: [x("The minutes", "Minutat", "Die Minuten,"), x("people remember", "që njerëzit mbajnë mend", "an die man sich erinnert")],
      lead: x(
        "Customers forget the average wait. They remember the wait in which nobody told them anything.",
        "Klientët e harrojnë pritjen mesatare. Mbajnë mend pritjen në të cilën askush nuk u tha asgjë.",
        "Kunden vergessen die mittlere Wartezeit. Sie erinnern sich an das Warten, bei dem ihnen niemand etwas sagte."),
      blocks: [
        { type: "p", text: x(
          "The first sixteen volumes of this treatise followed the work: how it is seen, measured, handed over, protected, staffed and supplied. The seventeenth looks at the moment when the work keeps someone waiting. Operations rightly fight waiting with capacity, flow and planning, and nothing in this volume excuses a queue that could be shorter. But every operation also has waits it cannot remove: the peak that arrives early, the system that goes down, the room that is not ready, the call that comes in with the line full. The research shows that these waits are not judged by the clock alone. A short wait in silence can be remembered as twice its length; a longer wait that is explained, fair and moving can be accepted. Most of what changes the experience costs little: a first greeting, an honest time rounded up, three clear sentences, a single line, a position that moves, work that people can see. Done well, these things also protect the staff at the counter, who receive the frustration that the wait creates. The minutes the system records are the operation's measure. The minutes the customer remembers are the service's.",
          "Gjashtëmbëdhjetë vëllimet e para të këtij traktati ndoqën punën: si shihet, si matet, si dorëzohet, si mbrohet, si pajiset me staf dhe si furnizohet. I shtatëmbëdhjeti shikon momentin kur puna e mban dikë në pritje. Operacionet me të drejtë e luftojnë pritjen me kapacitet, rrjedhë dhe planifikim, dhe asgjë në këtë vëllim nuk e justifikon një radhë që mund të ishte më e shkurtër. Por çdo operacion ka edhe pritje që nuk mund t'i heqë: piku që vjen herët, sistemi që bie, dhoma që nuk është gati, thirrja që vjen kur linja është plot. Kërkimi tregon se këto pritje nuk gjykohen vetëm nga ora. Një pritje e shkurtër në heshtje mund të mbahet mend sa dyfishi i gjatësisë së saj; një pritje më e gjatë që shpjegohet, është e drejtë dhe lëviz mund të pranohet. Shumica e asaj që e ndryshon përvojën kushton pak: një përshëndetje e parë, një kohë e ndershme e rrumbullakosur lart, tri fjali të qarta, një radhë e vetme, një pozicion që lëviz, punë që njerëzit e shohin. Të bëra mirë, këto gjëra mbrojnë edhe stafin te sporteli, që merr zhgënjimin që krijon pritja. Minutat që regjistron sistemi janë masa e operacionit. Minutat që mban mend klienti janë masa e shërbimit.",
          "Die ersten sechzehn Bände dieses Traktats folgten der Arbeit: wie sie gesehen, gemessen, übergeben, geschützt, besetzt und versorgt wird. Der siebzehnte betrachtet den Moment, in dem die Arbeit jemanden warten lässt. Betriebe bekämpfen Warten zu Recht mit Kapazität, Fluss und Planung, und nichts in diesem Band entschuldigt eine Schlange, die kürzer sein könnte. Doch jeder Betrieb hat auch Wartezeiten, die er nicht beseitigen kann: die zu früh kommende Spitze, das ausgefallene System, das nicht fertige Zimmer, den Anruf bei voller Leitung. Die Forschung zeigt, dass diese Wartezeiten nicht nur nach der Uhr beurteilt werden. Kurzes Warten in Stille kann doppelt so lang erinnert werden; längeres Warten, das erklärt, gerecht und in Bewegung ist, kann akzeptiert werden. Das meiste, was das Erleben verändert, kostet wenig: ein erster Gruß, eine ehrliche, aufgerundete Zeit, drei klare Sätze, eine einzige Schlange, eine vorrückende Position, sichtbare Arbeit. Gut gemacht, schützt das auch das Personal am Schalter, das den Frust des Wartens abbekommt. Die vom System erfassten Minuten sind das Maß des Betriebs. Die vom Kunden erinnerten sind das Maß des Service.") },
        { type: "callout", reading: true, text: x(
          "You cannot always give people less waiting. You can always give them a better wait.",
          "Nuk mund t'u japësh gjithmonë njerëzve më pak pritje. Mund t'u japësh gjithmonë një pritje më të mirë.",
          "Man kann Menschen nicht immer weniger Warten geben. Ein besseres Warten immer.") },
      ],
      note: x(
        "Editorial essay. No wait, complaint or improvement is attributed to any named employer or person.",
        "Ese e redaksisë. Asnjë pritje, ankesë ose përmirësim nuk i atribuohet ndonjë punëdhënësi ose personi me emër.",
        "Redaktioneller Essay. Kein Warten, keine Beschwerde und keine Verbesserung wird einem benannten Arbeitgeber oder einer Person zugeschrieben."),
    },
    {
      id: "method",
      kicker: x("Method", "Metoda", "Methode"),
      title: [x("Where the evidence", "Nga vjen", "Woher die Belege"), x("comes from", "prova", "kommen")],
      lead: x(
        "An evidence-informed editorial synthesis, not original field research: twelve sources, from essays and guidance to field studies, experiments and real calls, each with its limits. Scenes, protocols and the card are editorial.",
        "Një sintezë editoriale e mbështetur në prova, jo kërkim origjinal në terren: dymbëdhjetë burime, nga ese dhe udhëzime te studime në terren, eksperimente dhe thirrje reale, secili me kufijtë e vet. Skenat, protokollet dhe karta janë të redaksisë.",
        "Eine evidenzgestützte redaktionelle Synthese, keine eigene Feldforschung: zwölf Quellen, von Essays und Leitfäden bis zu Feldstudien, Experimenten und echten Anrufen, jede mit ihren Grenzen. Szenen, Protokolle und die Karte sind redaktionell."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Essays and guidance", "Ese dhe udhëzime", "Essays und Leitfäden"), p: x("Maister (1985); Larson (1987), speculative by its own account; HSE INDG69 (2006).", "Maister (1985); Larson (1987), spekulativ sipas vetë autorit; HSE INDG69 (2006).", "Maister (1985); Larson (1987), nach eigener Aussage spekulativ; HSE INDG69 (2006).") },
          { h: x("Field studies", "Studime në terren", "Feldstudien"), p: x("Katz and Martin (1989), one bank, 277 answers; Spechbach et al. (2019), 509 patients; Lu et al. (2013), one store; Taylor (1994), airline passengers.", "Katz dhe Martin (1989), një bankë, 277 përgjigje; Spechbach et al. (2019), 509 pacientë; Lu et al. (2013), një dyqan; Taylor (1994), pasagjerë avioni.", "Katz und Martin (1989), eine Bank, 277 Antworten; Spechbach et al. (2019), 509 Patienten; Lu et al. (2013), ein Laden; Taylor (1994), Fluggäste.") },
          { h: x("Experiments", "Eksperimente", "Experimente"), p: x("Hui and Tse (1996); Antonides et al. (2002), two field experiments; Zhou and Soman (2003); Buell and Norton (2011), five experiments.", "Hui dhe Tse (1996); Antonides et al. (2002), dy eksperimente në terren; Zhou dhe Soman (2003); Buell dhe Norton (2011), pesë eksperimente.", "Hui und Tse (1996); Antonides et al. (2002), zwei Feldexperimente; Zhou und Soman (2003); Buell und Norton (2011), fünf Experimente.") },
          { h: x("Calls", "Thirrje", "Anrufe"), p: x("Munichor and Rafaeli (2007), 123 real calls and 83 participants.", "Munichor dhe Rafaeli (2007), 123 thirrje reale dhe 83 pjesëmarrës.", "Munichor und Rafaeli (2007), 123 echte Anrufe und 83 Teilnehmende.") },
        ] },
        { type: "p", text: x(
          "The queue observation, the honest expected wait, the three sentences, the message bands, the fair-line checks, the 30-day review and the Waiting Line Card are editorial proposals for local testing, not validated instruments or employer procedures. Maister, Larson, Katz and Martin, Spechbach et al. and the HSE guide were read in full for the Management Review No. 110; the seven other sources were read in their abstracts, and the source list says so.",
          "Vëzhgimi i radhës, pritja e ndershme e pritshme, tri fjalitë, brezat e mesazheve, kontrollet e radhës së drejtë, rishikimi 30-ditor dhe Karta e radhës së pritjes janë propozime të redaksisë për provë vendore, jo instrumente të vërtetuara ose procedura të punëdhënësve. Maister, Larson, Katz e Martin, Spechbach et al. dhe udhëzuesi i HSE-së u lexuan të plotë për Management Review nr. 110; shtatë burimet e tjera u lexuan në abstraktet e tyre, dhe lista e burimeve e thotë.",
          "Die Schlangenbeobachtung, die ehrliche erwartete Wartezeit, die drei Sätze, die Nachrichtenbänder, die Prüfungen gerechter Schlangen, die 30-Tage-Prüfung und die Karte der Warteschlange sind redaktionelle Vorschläge zur lokalen Erprobung, keine validierten Instrumente oder Verfahren eines Arbeitgebers. Maister, Larson, Katz und Martin, Spechbach et al. und der HSE-Leitfaden wurden für die Management Review Nr. 110 vollständig gelesen; die sieben übrigen Quellen in ihren Abstracts, und die Quellenliste sagt es.") },
      ],
      note: x(
        "Every source is cited on the next page; the seven new records were checked against the publishers' metadata and their abstracts.",
        "Çdo burim citohet në faqen tjetër; shtatë regjistrimet e reja u kontrolluan kundrejt të dhënave të botuesve dhe abstrakteve të tyre.",
        "Jede Quelle wird auf der nächsten Seite genannt; die sieben neuen Einträge wurden mit den Verlagsdaten und ihren Abstracts abgeglichen."),
      source: ["wait-maister-1985", "wait-larson-1987", "wait-katz-1989", "wait-taylor-1994", "wait-hui-tse-1996", "wait-antonides-2002", "wait-zhou-soman-2003", "wait-hse-indg69", "wait-munichor-rafaeli-2007", "wait-buell-norton-2011", "wait-lu-2013", "wait-spechbach-2019"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
