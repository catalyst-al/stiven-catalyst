// Management Review, No. 140: Vibration, the tool that shakes the hand: what hand-arm vibration does to fingers and
// nerves, how much common tools shake, the order of controls, an exposure worked out in points, and the limits in EU,
// British and German law. Block: Operations. Facts and their sources: docs/revista/management-review-nr-140.md. Read in
// full: Directive 2002/44/EC (the Official Journal text), HSE L140 (2nd edition, 2019: the regulations, guidance, parts
// 1–3 and appendices 1–5 and 8; the questionnaires in appendices 6, 7 and 9 were only looked through), Palmer & Bovenzi
// (2015), the author manuscript on PubMed Central, §§ 9–11 and the annex of the LärmVibrationsArbSchV, and the DGUV
// table of recognised occupational diseases 2023–2025. Not used: the two papers by Palmer et al. (2000) on the British
// survey, which are scanned images; their figures appear only as Palmer & Bovenzi report them. Noise is in No. 94,
// lifting in No. 99, sitting and whole-body posture in No. 119: not repeated.
import { x } from "../common.js";

// Thousands: "220,000" in English, "220.000" in Albanian and German.
const th = (n) => x(n, n.replace(",", "."), n.replace(",", "."));
const ms = (n) => x(`${n} m/s²`, `${n.replace(".", ",")} m/s²`, `${n.replace(".", ",")} m/s²`);

export default {
  number: 140,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Vibration:", "Dridhjet:", "Vibration:"), x("the tool that shakes the hand", "vegla që tund dorën", "das Werkzeug, das die Hand schüttelt")],
  sub: x(
    "What hand-arm vibration does to fingers and nerves, how hard common tools shake, the order of controls, a welder's day counted in points, the limits in EU and German law, and a risk assessment that ends with a date.",
    "Çfarë u bëjnë dridhjet dorë-krah gishtave dhe nervave, sa fort dridhen veglat e zakonshme, rendi i masave, dita e një saldatori e numëruar me pikë, kufijtë në ligjin e BE-së dhe të Gjermanisë, dhe një vlerësim rreziku që mbyllet me një datë.",
    "Was Hand-Arm-Vibration mit Fingern und Nerven macht, wie stark gängige Werkzeuge schwingen, die Rangfolge der Maßnahmen, ein Schweißertag in Punkten, die Grenzwerte im EU- und deutschen Recht und eine Gefährdungsbeurteilung, die mit einem Termin endet."),
  seo: x(
    "Hand-arm vibration at work: white finger and numbness, how hard tools shake, the order of controls, exposure points and the EU and German limits.",
    "Dridhjet dorë-krah në punë: gishti i bardhë dhe mpirja, sa dridhen veglat, rendi i masave, pikët e ekspozimit dhe kufijtë në BE e Gjermani.",
    "Hand-Arm-Vibration: Weißfinger und Taubheit, wie stark Werkzeuge schwingen, Rangfolge der Maßnahmen, Expositionspunkte und Grenzwerte."),
  feature: x(
    "A grinder held for three hours, a needle scaler for half an hour: the welder's day is over the legal limit before anyone notices. Hand-arm vibration damages nerves and blood vessels in the fingers, and lost feeling does not come back. Issue 140 shows how hard common tools shake, the order of controls, a day worked out in exposure points, the EU and German limits, and a risk assessment that ends with an owner and a date.",
    "Një mprehëse e mbajtur tre orë, një gërryese me gjilpëra për gjysmë ore: dita e saldatorit kalon kufirin ligjor pa e vënë re kush. Dridhjet dorë-krah dëmtojnë nervat dhe enët e gjakut në gishta, dhe ndjeshmëria e humbur nuk kthehet. Numri 140 tregon sa fort dridhen veglat e zakonshme, rendin e masave, një ditë të llogaritur me pikë ekspozimi, kufijtë e BE-së dhe Gjermanisë, dhe një vlerësim rreziku që mbyllet me një përgjegjës dhe një datë.",
    "Drei Stunden ein Winkelschleifer, eine halbe Stunde ein Nadelentroster: Der Tag des Schweißers liegt über dem Grenzwert, bevor es jemand merkt. Hand-Arm-Vibration schädigt Nerven und Blutgefäße der Finger, und verlorenes Gefühl kommt nicht zurück. Ausgabe 140 zeigt, wie stark gängige Werkzeuge schwingen, die Rangfolge der Maßnahmen, einen Tag in Expositionspunkten, die Grenzwerte von EU und Deutschland und eine Gefährdungsbeurteilung, die mit Verantwortlichem und Termin endet."),
  figure: { n: ms("2.5"), by: "Directive 2002/44/EC", t: x(
    "A(8): the daily hand-arm vibration exposure at which the employer must act. The limit, never to be exceeded, is 5 m/s².",
    "A(8): ekspozimi ditor ndaj dridhjeve dorë-krah në të cilin punëdhënësi duhet të veprojë. Kufiri, që nuk kalohet kurrë, është 5 m/s².",
    "A(8): die tägliche Hand-Arm-Vibration, ab der der Arbeitgeber handeln muss. Der Grenzwert, der nie überschritten werden darf, liegt bei 5 m/s².") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("What vibration does to the hand", "Çfarë i bëjnë dridhjet dorës", "Was Vibration mit der Hand macht") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("A welder's day in points", "Dita e një saldatori me pikë", "Ein Schweißertag in Punkten") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The risk assessment, with a date", "Vlerësimi i rrezikut, me një datë", "Die Gefährdungsbeurteilung, mit Termin") },
  ],
  sources: ["vibration-hse-l140-2019", "vibration-palmer-bovenzi-2015", "vibration-directive-2002-44", "noise-laermvibrationsarbschv", "noise-dguv-bk-2026"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Grinders, drills, breakers and sanders are part of daily work in workshops, building sites and maintenance. Their vibration passes into the hands for years without pain, and the damage shows late: white fingers in the cold, numbness, a weaker grip. By then much of it is permanent. This issue asks how much shaking is too much and what an operation can do before the first symptom.",
        "Mprehëset, trapanat, çekiçët shpues dhe smerilueset janë pjesë e punës së përditshme në punishte, kantiere dhe mirëmbajtje. Dridhja e tyre kalon në duar për vite pa dhimbje, dhe dëmi duket vonë: gishta të bardhë në të ftohtë, mpirje, kapje më e dobët. Atëherë shumë prej tij është i përhershëm. Ky numër pyet sa dridhje është tepër dhe çfarë mund të bëjë një operacion para simptomës së parë.",
        "Schleifer, Bohrer, Aufbruchhämmer und Schleifmaschinen gehören in Werkstatt, Baustelle und Instandhaltung zum Alltag. Ihre Schwingung geht jahrelang schmerzlos in die Hände, und der Schaden zeigt sich spät: weiße Finger in der Kälte, Taubheit, ein schwächerer Griff. Dann ist vieles schon dauerhaft. Diese Ausgabe fragt, wie viel Schwingung zu viel ist und was ein Betrieb vor dem ersten Symptom tun kann."),
      body: x(
        "EU law sets a daily action value of 2.5 m/s² and a limit of 5 m/s². At 8 m/s², a common figure for an angle grinder, the action value is reached in three quarters of an hour and the limit in three hours. The British regulator ranks the controls: change the process first, then machines, better tools and maintenance, and only then shorter exposure and warm hands. Anti-vibration gloves cannot be relied on.",
        "Ligji i BE-së vendos një vlerë veprimi ditore 2,5 m/s² dhe një kufi 5 m/s². Me 8 m/s², një vlerë e zakonshme për një mprehëse këndore, vlera e veprimit arrihet për tre çerek ore dhe kufiri për tre orë. Rregullatori britanik i rendit masat: së pari ndrysho procesin, pastaj makinat, vegla më të mira dhe mirëmbajtja, dhe vetëm pas tyre ekspozim më i shkurtër dhe duar të ngrohta. Te dorezat kundër dridhjeve nuk mund të mbështetesh.",
        "Das EU-Recht setzt einen täglichen Auslösewert von 2,5 m/s² und einen Grenzwert von 5 m/s². Bei 8 m/s², einem üblichen Wert für einen Winkelschleifer, ist der Auslösewert nach einer Dreiviertelstunde erreicht, der Grenzwert nach drei Stunden. Die britische Aufsicht ordnet die Maßnahmen: zuerst das Verfahren ändern, dann Maschinen, bessere Werkzeuge und Wartung, erst danach kürzere Exposition und warme Hände. Auf Antivibrationshandschuhe ist kein Verlass."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("What vibration", "Çfarë u bëjnë", "Was Vibration"), x("does to the hand", "dridhjet duarve", "mit der Hand macht")],
      lead: x(
        "Hand-arm vibration syndrome has three faces. Nerves: tingling and numbness that last after work, a loss of touch. Blood vessels: fingers that turn white in the cold, then throb red. Muscles and joints: pain, stiffness, a weaker grip. Carpal tunnel syndrome can also come from vibration.",
        "Sindroma e dridhjeve dorë-krah ka tre fytyra. Nervat: mpirje dhe gudulisje që zgjasin pas punës, humbje e prekjes. Enët e gjakut: gishta që zbardhen në të ftohtë, pastaj skuqen dhe rrahin. Muskujt dhe nyjet: dhimbje, ngurtësi, kapje më e dobët. Edhe sindroma e kanalit karpal mund të vijë nga dridhjet.",
        "Das Hand-Arm-Vibrationssyndrom hat drei Gesichter. Nerven: Kribbeln und Taubheit, die nach der Arbeit bleiben, ein Verlust an Tastsinn. Blutgefäße: Finger, die in der Kälte weiß werden und dann rot pochen. Muskeln und Gelenke: Schmerz, Steifheit, ein schwächerer Griff. Auch ein Karpaltunnelsyndrom kann von Vibration kommen."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: th("220,000"), t: x("estimated cases of white finger in Britain, from a survey of 1997–98", "raste të vlerësuara me gisht të bardhë në Britani, nga një anketë e 1997–98", "geschätzte Fälle von Weißfingerkrankheit in Großbritannien, aus einer Erhebung von 1997–98") },
          { n: x("6", "6", "6"), t: x("months or less: when symptoms can appear in susceptible people", "muaj ose më pak: kur mund të shfaqen simptomat te njerëzit e ndjeshëm", "Monate oder weniger: so früh können empfindliche Menschen Symptome zeigen") },
        ] },
        { type: "p", text: x(
          "The cold, not the tool, usually brings on the white attacks, at work and at home. Fine work becomes hard: small buttons, small parts, holding a tool safely. Blood flow may recover slowly once exposure stops, mostly in younger people; numbness is thought not to recover. There is no satisfactory treatment, so the aim is to stop the disease at an early stage.",
          "Zakonisht i ftohti, jo vegla, sjell sulmet e bardha, në punë dhe në shtëpi. Puna e imët bëhet e vështirë: kopsat e vogla, pjesët e vogla, mbajtja e sigurt e veglës. Qarkullimi i gjakut mund të përmirësohet ngadalë kur ekspozimi ndalet, sidomos te të rinjtë; mendohet se mpirja nuk përmirësohet. Nuk ka trajtim të kënaqshëm, ndaj qëllimi është ta ndalosh sëmundjen në fazë të hershme.",
          "Meist löst die Kälte, nicht das Werkzeug, die weißen Anfälle aus, bei der Arbeit und zu Hause. Feinarbeit wird schwer: kleine Knöpfe, kleine Teile, ein Werkzeug sicher halten. Die Durchblutung kann sich nach Ende der Exposition langsam bessern, vor allem bei Jüngeren; die Taubheit bessert sich vermutlich nicht. Es gibt keine befriedigende Behandlung, also gilt es, die Krankheit früh aufzuhalten.") },
        { type: "callout", reading: true, text: x(
          "By the time a hand hurts, the cheap moment to act has passed.",
          "Kur dora dhemb, momenti i lirë për të vepruar ka kaluar.",
          "Wenn die Hand schmerzt, ist der günstige Moment zum Handeln vorbei.") },
      ],
      note: x(
        "HSE L140 (2019), paragraphs 163–171. The British figures as Palmer & Bovenzi (2015) report them from a survey of almost 20,000 adults of working age; the same national survey estimated 300,000 cases of nerve damage. The estimates are old and British; no comparable German figures were found.",
        "HSE L140 (2019), paragrafët 163–171. Shifrat britanike siç i raportojnë Palmer & Bovenzi (2015), nga një anketë me rreth 20.000 të rritur në moshë pune; e njëjta anketë kombëtare vlerësoi 300.000 raste me dëmtim të nervave. Vlerësimet janë të vjetra dhe britanike; nuk u gjetën shifra të krahasueshme për Gjermaninë.",
        "HSE L140 (2019), Absätze 163–171. Die britischen Zahlen so, wie Palmer & Bovenzi (2015) sie aus einer Erhebung unter fast 20.000 Erwachsenen im Erwerbsalter wiedergeben; dieselbe nationale Erhebung schätzte 300.000 Fälle mit Nervenschäden. Die Schätzungen sind alt und britisch; vergleichbare deutsche Zahlen wurden nicht gefunden."),
      source: ["vibration-hse-l140-2019", "vibration-palmer-bovenzi-2015"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("How hard", "Sa fort", "Wie stark"), x("tools shake", "dridhen veglat", "Werkzeuge schwingen")],
      lead: x(
        "The British regulator lists typical vibration for common tools, measured in use. The spread is wide, and the same type of tool can shake three to four times less in a vibration-reduced model. Choosing the tool is the first control a buyer holds.",
        "Rregullatori britanik jep dridhjet tipike të veglave të zakonshme, të matura gjatë punës. Shtrirja është e madhe, dhe i njëjti lloj vegle mund të dridhet tre deri katër herë më pak në një model me dridhje të reduktuara. Zgjedhja e veglës është masa e parë që ka në dorë blerësi.",
        "Die britische Aufsicht nennt typische Schwingungswerte gängiger Werkzeuge, gemessen im Einsatz. Die Spanne ist groß, und derselbe Werkzeugtyp kann als vibrationsgeminderte Ausführung drei- bis viermal weniger schwingen. Die Wahl des Werkzeugs ist die erste Maßnahme, die der Einkauf in der Hand hat."),
      blocks: [
        { type: "hbars", max: 35, source: ["vibration-hse-l140-2019"],
          label: x("Recommended initial value of vibration, m/s², common tools (HSE, 2019)", "Vlera fillestare e rekomanduar e dridhjeve, m/s², vegla të zakonshme (HSE, 2019)", "Empfohlener Anfangswert der Schwingung, m/s², gängige Werkzeuge (HSE, 2019)"),
          items: [
            { k: x("Chipping hammer, weld", "Çekiç për pastrim saldimi", "Meißelhammer, Schweißnaht"), v: 31, n: ms("31"), alert: true },
            { k: x("Needle scaler", "Gërryese me gjilpëra", "Nadelentroster"), v: 19, n: ms("19") },
            { k: x("Needle scaler, vibration-reduced", "Gërryese me gjilpëra, me dridhje të reduktuara", "Nadelentroster, vibrationsgemindert"), v: 7, n: ms("7") },
            { k: x("Plate compactor", "Ngjeshëse me pllakë", "Rüttelplatte"), v: 18, n: ms("18") },
            { k: x("Plate compactor, vibration-reduced", "Ngjeshëse me pllakë, me dridhje të reduktuara", "Rüttelplatte, vibrationsgemindert"), v: 4, n: ms("4") },
            { k: x("Angle grinder, 100–180 mm", "Mprehëse këndore, 100–180 mm", "Winkelschleifer, 100–180 mm"), v: 7, n: ms("7") },
          ] },
        { type: "p", text: x(
          "At 20 m/s², the action value is reached in 7 minutes and the limit in half an hour; at 4 m/s², in 3 and 12½ hours.",
          "Me 20 m/s², vlera e veprimit arrihet për 7 minuta dhe kufiri për gjysmë ore; me 4 m/s², për 3 dhe 12½ orë.",
          "Bei 20 m/s² ist der Auslösewert nach 7 Minuten erreicht und der Grenzwert nach einer halben Stunde; bei 4 m/s² nach 3 und 12½ Stunden.") },
      ],
      note: x(
        "HSE L140 (2019), table 6: the 75th percentile of values measured in use, for common models of tool in use before 2015; table 1 for the times. Real exposure depends on the task, the force applied and the tool's condition. Use the maker's data or measurements for your own tools.",
        "HSE L140 (2019), tabela 6: përqindja e 75-të e vlerave të matura gjatë punës, për modele të zakonshme veglash në përdorim para 2015; tabela 1 për kohët. Ekspozimi i vërtetë varet nga detyra, forca e ushtruar dhe gjendja e veglës. Për veglat tuaja përdorni të dhënat e prodhuesit ose matje.",
        "HSE L140 (2019), Tabelle 6: das 75. Perzentil der im Einsatz gemessenen Werte, für gängige Werkzeugmodelle vor 2015; Tabelle 1 für die Zeiten. Die tatsächliche Exposition hängt von Aufgabe, Andruckkraft und Zustand des Werkzeugs ab. Für eigene Werkzeuge gelten Herstellerangaben oder Messungen."),
      source: ["vibration-hse-l140-2019"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("The order", "Rendi", "Die Rangfolge"), x("of controls", "i masave", "der Maßnahmen")],
      lead: x(
        "The British guidance ranks eight controls, and German law says the same in one sentence: technical measures come before organisational ones. Rotation and gloves sit at the bottom for a reason: they move or hide the exposure, they do not remove it.",
        "Udhëzimi britanik rendit tetë masa, dhe ligji gjerman thotë të njëjtën gjë në një fjali: masat teknike vijnë para atyre organizative. Rotacioni dhe dorezat janë në fund me arsye: e zhvendosin ose e fshehin ekspozimin, nuk e heqin.",
        "Die britische Anleitung ordnet acht Maßnahmen, und das deutsche Recht sagt dasselbe in einem Satz: Technische Maßnahmen haben Vorrang vor organisatorischen. Rotation und Handschuhe stehen aus gutem Grund unten: Sie verschieben oder verdecken die Exposition, sie beseitigen sie nicht."),
      blocks: [
        { type: "steps", items: [
          { h: x("Change the process", "Ndrysho procesin", "Verfahren ändern"), p: x("remove the vibrating task: another method, another material", "hiq detyrën që dridhet: metodë tjetër, material tjetër", "die schwingende Arbeit beseitigen: anderes Verfahren, anderes Material") },
          { h: x("Machines and good process", "Makinat dhe procesi i mirë", "Maschinen und guter Ablauf"), p: x("mechanise or use remote control; better quality upstream means less rework by hand", "mekanizo ose përdor telekomandë; cilësi më e mirë më herët do të thotë më pak riparim me dorë", "mechanisieren oder fernsteuern; bessere Qualität vorher heißt weniger Nacharbeit von Hand") },
          { h: x("Better tools, maintained", "Vegla më të mira, të mirëmbajtura", "Bessere Werkzeuge, gewartet"), p: x("buy low-vibration models, keep bits sharp and parts balanced", "bli modele me dridhje të ulëta, mbaji majat të mprehta dhe pjesët të balancuara", "schwingungsarme Modelle kaufen, Einsätze scharf und Teile ausgewuchtet halten") },
          { h: x("Less into the hand", "Më pak në dorë", "Weniger in die Hand"), p: x("anti-vibration handles, jigs that take the weight; less grip and push force", "doreza kundër dridhjeve, mbajtëse që marrin peshën; më pak forcë kapjeje dhe shtytjeje", "schwingungsgedämpfte Griffe, Vorrichtungen, die das Gewicht tragen; weniger Greif- und Andruckkraft") },
          { h: x("Shorter, then warm and dry", "Më shkurt, pastaj ngrohtë e thatë", "Kürzer, dann warm und trocken"), p: x("limit the time and plan breaks; warm clothing against cold and damp", "kufizo kohën dhe planifiko pushime; veshje e ngrohtë kundër të ftohtit dhe lagështisë", "Dauer begrenzen und Pausen planen; warme Kleidung gegen Kälte und Nässe") },
        ] },
        { type: "callout", reading: true, text: x(
          "To keep everyone below the action value, one job at the limit needs at least four people in rotation.",
          "Që të gjithë të mbeten nën vlerën e veprimit, një punë në kufi kërkon të paktën katër njerëz në rotacion.",
          "Damit alle unter dem Auslösewert bleiben, braucht eine Arbeit am Grenzwert mindestens vier Leute in Rotation.") },
      ],
      note: x(
        "HSE L140 (2019), paragraphs 91 and 146 (rotation), 153 and appendix 4 (gloves may even make the grip tighter); LärmVibrationsArbSchV § 10(1) and (2). Directive 2002/44/EC, article 5(2), lists the same kinds of measures. The steps group the eight HSE controls into five.",
        "HSE L140 (2019), paragrafët 91 dhe 146 (rotacioni), 153 dhe shtojca 4 (dorezat mund ta shtrëngojnë edhe më shumë kapjen); LärmVibrationsArbSchV § 10(1) dhe (2). Direktiva 2002/44/KE, neni 5(2), rendit të njëjtat lloje masash. Hapat i grupojnë tetë masat e HSE-së në pesë.",
        "HSE L140 (2019), Absätze 91 und 146 (Rotation), 153 und Anhang 4 (Handschuhe können den Griff sogar fester machen); LärmVibrationsArbSchV § 10 Abs. 1 und 2. Die Richtlinie 2002/44/EG, Artikel 5 Abs. 2, nennt dieselben Arten von Maßnahmen. Die Schritte fassen die acht HSE-Maßnahmen zu fünf zusammen."),
      source: ["vibration-hse-l140-2019", "noise-laermvibrationsarbschv", "vibration-directive-2002-44"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("A welder's day", "Dita e një saldatori", "Ein Schweißertag"), x("in points", "me pikë", "in Punkten")],
      lead: x(
        "HSE's points system makes the arithmetic simple: 100 points a day is the action value, 400 the limit, and points from different tools add up. Its worked example follows welders who grind and scale welds, and shows how far each change in the plan moves the day.",
        "Sistemi i pikëve i HSE-së e bën llogarinë të thjeshtë: 100 pikë në ditë është vlera e veprimit, 400 kufiri, dhe pikët nga vegla të ndryshme mblidhen. Shembulli i tij ndjek saldatorë që mprehin dhe pastrojnë saldimet, dhe tregon sa e lëviz ditën çdo ndryshim në plan.",
        "Das Punktesystem der HSE macht die Rechnung einfach: 100 Punkte am Tag sind der Auslösewert, 400 der Grenzwert, und Punkte verschiedener Werkzeuge werden addiert. Sein Rechenbeispiel begleitet Schweißer, die Nähte schleifen und entrosten, und zeigt, wie weit jede Planänderung den Tag verschiebt."),
      blocks: [
        { type: "example", label: x("Welders' daily exposure, points (HSE worked example)", "Ekspozimi ditor i saldatorëve, pikë (shembulli i HSE-së)", "Tägliche Exposition der Schweißer, Punkte (HSE-Rechenbeispiel)"),
          rows: [
            { k: x("Grinder 3 h at 8 m/s², scaler ½ h at 12 m/s²", "Mprehëse 3 orë me 8 m/s², gërryese ½ ore me 12 m/s²", "Schleifer 3 h bei 8 m/s², Entroster ½ h bei 12 m/s²"), v: x("530: over the limit", "530: mbi kufirin", "530: über dem Grenzwert") },
            { k: x("Rotation: grinder 1½ h; reduced-vibration scaler at 7 m/s²", "Rotacion: mprehëse 1½ orë; gërryese me dridhje të reduktuara 7 m/s²", "Rotation: Schleifer 1½ h; vibrationsgeminderter Entroster bei 7 m/s²"), v: x("243", "243", "243") },
            { k: x("Painters trained to share: grinder ¾ h, no day with both tools", "Bojaxhinjtë të trajnuar për të ndarë: mprehëse ¾ ore, asnjë ditë me të dy veglat", "Maler geschult zum Teilen: Schleifer ¾ h, kein Tag mit beiden Werkzeugen"), v: x("96 or 49", "96 ose 49", "96 oder 49") },
          ],
          text: x(
            "Before this, the company had already removed much of the work by switching to vacuum blasting. The grinder, not the harder-shaking scaler, gave most of the points, so it came first.",
            "Para kësaj, kompania kishte hequr shumë punë duke kaluar te pastrimi me vakum. Mprehësja, jo gërryesja që dridhet më fort, jepte shumicën e pikëve, ndaj u trajtua e para.",
            "Zuvor hatte der Betrieb viel Arbeit durch Vakuumstrahlen beseitigt. Der Schleifer, nicht der stärker schwingende Entroster, lieferte die meisten Punkte, also kam er zuerst.") },
        { type: "callout", reading: true, text: x(
          "The tool that shakes hardest is not always the one that does most harm. Time counts too.",
          "Vegla që dridhet më fort nuk është gjithmonë ajo që dëmton më shumë. Koha vlen edhe ajo.",
          "Das Werkzeug, das am stärksten schwingt, schadet nicht immer am meisten. Die Zeit zählt mit.") },
      ],
      note: x(
        "HSE L140 (2019), appendix 1: points per hour are twice the square of the vibration in m/s², and the worked example. On grinder days the welders still reach the action value, so health surveillance is set up. A worked example, not a study of real outcomes.",
        "HSE L140 (2019), shtojca 1: pikët për orë janë dyfishi i katrorit të dridhjes në m/s², dhe shembulli i llogaritur. Në ditët me mprehëse saldatorët arrijnë ende vlerën e veprimit, ndaj nis mbikëqyrja shëndetësore. Është shembull llogaritjeje, jo studim i rezultateve reale.",
        "HSE L140 (2019), Anhang 1: Punkte je Stunde sind das Doppelte des Quadrats der Schwingung in m/s², dazu das Rechenbeispiel. An Schleifertagen erreichen die Schweißer weiter den Auslösewert, daher wird Gesundheitsüberwachung eingeführt. Ein Rechenbeispiel, keine Studie realer Ergebnisse."),
      source: ["vibration-hse-l140-2019"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Two values,", "Dy vlera,", "Zwei Werte,"), x("one daily dose", "një dozë ditore", "eine Tagesdosis")],
      lead: x(
        "The law measures a daily dose, A(8): the vibration at the hand, averaged over the hours of use and scaled to an eight-hour day. Two values matter: above the action value the employer needs a programme of measures, and the limit must never be exceeded.",
        "Ligji mat një dozë ditore, A(8): dridhjen në dorë, mesatarizuar mbi orët e përdorimit dhe të shndërruar në një ditë tetë-orëshe. Dy vlera kanë rëndësi: mbi vlerën e veprimit punëdhënësi duhet një program masash, dhe kufiri nuk duhet kaluar kurrë.",
        "Das Recht misst eine Tagesdosis, A(8): die Schwingung an der Hand, gemittelt über die Nutzungsdauer und auf einen Achtstundentag bezogen. Zwei Werte zählen: Über dem Auslösewert braucht der Arbeitgeber ein Maßnahmenprogramm, und der Grenzwert darf nie überschritten werden."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Hand and arm", "Dora dhe krahu", "Hand und Arm"), p: x("action 2.5 m/s², limit 5 m/s², in the EU and in Germany", "veprimi 2,5 m/s², kufiri 5 m/s², në BE dhe në Gjermani", "Auslösewert 2,5 m/s², Grenzwert 5 m/s², in der EU und in Deutschland") },
          { h: x("Whole body", "I gjithë trupi", "Ganzkörper"), p: x("action 0.5 m/s²; limit 1.15 m/s² in the EU, Germany 0.8 m/s² vertically", "veprimi 0,5 m/s²; kufiri 1,15 m/s² në BE, Gjermania 0,8 m/s² vertikalisht", "Auslösewert 0,5 m/s²; Grenzwert 1,15 m/s² in der EU, in Deutschland 0,8 m/s² in Z-Richtung") },
          { h: x("Uncertainty", "Pasiguria", "Unsicherheit"), p: x("A(8) is uncertain by at least ±20%; near a value, assume it is exceeded", "A(8) ka pasiguri të paktën ±20%; pranë një vlere, supozo se kalohet", "A(8) ist um mindestens ±20 % unsicher; nahe einem Wert gilt er als überschritten") },
          { h: x("Time", "Koha", "Zeit"), p: x("workers often overestimate how long they use a tool; count trigger time", "punonjësit shpesh e mbivlerësojnë kohën e përdorimit; numëro kohën me këmbëz të shtypur", "Beschäftigte überschätzen oft die Nutzungsdauer; zählen Sie die Zeit am Abzug") },
          { h: x("Health checks", "Kontrolli i shëndetit", "Gesundheit"), p: x("above the action value: a right to health surveillance, in Britain at least yearly", "mbi vlerën e veprimit: e drejtë për mbikëqyrje shëndetësore, në Britani të paktën një herë në vit", "über dem Auslösewert: Anspruch auf Vorsorge, in Großbritannien mindestens jährlich") },
        ] },
        { type: "callout", reading: true, text: x(
          "Below the action value is not safe, only safer. The limit is a ceiling, not a target.",
          "Nën vlerën e veprimit nuk është e sigurt, vetëm më e sigurt. Kufiri është tavan, jo objektiv.",
          "Unter dem Auslösewert ist es nicht sicher, nur sicherer. Der Grenzwert ist eine Decke, kein Ziel.") },
      ],
      note: x(
        "Directive 2002/44/EC, articles 3, 5 and 8; LärmVibrationsArbSchV § 9; HSE L140 (2019), paragraphs 66, 92, 108, 171 and appendix 1. In Germany, the DGUV recognised 52 cases of vibration disease from compressed-air tools (BK 2103) and 23 of vibration white finger (BK 2104) in 2025.",
        "Direktiva 2002/44/KE, nenet 3, 5 dhe 8; LärmVibrationsArbSchV § 9; HSE L140 (2019), paragrafët 66, 92, 108, 171 dhe shtojca 1. Në Gjermani, DGUV njohu më 2025 52 raste sëmundjeje nga veglat me ajër të ngjeshur (BK 2103) dhe 23 me gisht të bardhë nga dridhjet (BK 2104).",
        "Richtlinie 2002/44/EG, Artikel 3, 5 und 8; LärmVibrationsArbSchV § 9; HSE L140 (2019), Absätze 66, 92, 108, 171 und Anhang 1. In Deutschland erkannte die DGUV 2025 52 Fälle durch Druckluftwerkzeuge (BK 2103) und 23 vibrationsbedingte Durchblutungsstörungen an den Händen (BK 2104) an."),
      source: ["vibration-directive-2002-44", "noise-laermvibrationsarbschv", "vibration-hse-l140-2019", "noise-dguv-bk-2026"],
    },
    {
      id: "tool", tool: "/tools/risk-assessment/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The risk assessment,", "Vlerësimi i rrezikut,", "Die Gefährdungsbeurteilung,"), x("with a date", "me një datë", "mit Termin")],
      lead: x(
        "Risk Assessment follows the German Gefährdungsbeurteilung. Hand-arm vibration sits in group 7, specific physical effects. For each hazard it records measures in the STOP order, each with an owner, a due date and a check of whether it works, and then rates the risk again.",
        "Risk Assessment ndjek praktikën gjermane të Gefährdungsbeurteilung. Dridhjet dorë-krah janë te grupi 7, efektet fizike të veçanta. Për çdo rrezik ai regjistron masat sipas rendit STOP, secila me përgjegjës, afat dhe kontroll nëse funksionon, dhe pastaj e vlerëson rrezikun sërish.",
        "Risk Assessment folgt der deutschen Gefährdungsbeurteilung. Hand-Arm-Vibration steht in Gruppe 7, besondere physikalische Einwirkungen. Für jede Gefährdung hält es Maßnahmen in der STOP-Reihenfolge fest, jede mit Verantwortlichem, Termin und Wirksamkeitskontrolle, und bewertet das Risiko dann neu."),
      blocks: [
        { type: "form", items: [
          { h: x("Tools and tasks", "Veglat dhe detyrat", "Werkzeuge und Tätigkeiten"), hint: x("every vibrating tool, who uses it, for which task", "çdo vegël që dridhet, kush e përdor, për cilën detyrë", "jedes schwingende Werkzeug, wer es nutzt, wofür") },
          { h: x("Magnitude and time", "Madhësia dhe koha", "Wert und Dauer"), hint: x("m/s² from the maker or a table; trigger time observed, not guessed", "m/s² nga prodhuesi ose një tabelë; koha me këmbëz e vëzhguar, jo e hamendësuar", "m/s² vom Hersteller oder aus einer Tabelle; Abzugszeit beobachtet, nicht geschätzt") },
          { h: x("Points per day", "Pikët në ditë", "Punkte pro Tag"), hint: x("against 100 and 400; near a value, treat it as exceeded", "kundrejt 100 dhe 400; pranë një vlere, trajtoje si të kaluar", "gegen 100 und 400; nahe einem Wert gilt er als überschritten") },
          { h: x("Measure, in order", "Masa, sipas rendit", "Maßnahme, der Reihe nach"), hint: x("other process, then technical; rotation and gloves last", "proces tjetër, pastaj teknike; rotacioni dhe dorezat në fund", "anderes Verfahren, dann technisch; Rotation und Handschuhe zuletzt") },
          { h: x("Owner and date", "Përgjegjësi dhe afati", "Verantwortlich und Termin"), hint: x("one name, one date, and the day the effect is checked", "një emër, një datë, dhe dita kur kontrollohet efekti", "ein Name, ein Termin und der Tag der Wirksamkeitskontrolle") },
          { h: x("Health and training", "Shëndeti dhe trajnimi", "Gesundheit und Unterweisung"), hint: x("who gets surveillance; who was told about symptoms, in a language they understand", "kush merr mbikëqyrje; kujt iu tha për simptomat, në një gjuhë që e kupton", "wer Vorsorge bekommt; wer über Symptome unterwiesen wurde, verständlich") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, drawn from HSE L140 (2019) and LärmVibrationsArbSchV §§ 10 and 11; it has not been tested. Risk Assessment does not calculate A(8) or points; it records the assessment. It is not legal advice.",
        "Formulari është propozim i redaksisë, i nxjerrë nga HSE L140 (2019) dhe LärmVibrationsArbSchV §§ 10 dhe 11; nuk është provuar. Risk Assessment nuk llogarit A(8) ose pikë; regjistron vlerësimin. Nuk është këshillë ligjore.",
        "Das Formular ist ein Vorschlag der Redaktion, abgeleitet aus HSE L140 (2019) und LärmVibrationsArbSchV §§ 10 und 11; es ist nicht geprüft. Risk Assessment berechnet weder A(8) noch Punkte; es dokumentiert die Beurteilung. Es ist keine Rechtsberatung."),
      source: ["vibration-hse-l140-2019", "noise-laermvibrationsarbschv"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
