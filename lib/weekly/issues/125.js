// Management Review, No. 125: Visual inspection, how much the checker misses: why trained inspectors find far from
// all defects, what changes it (defect rate, time, vigilance, light, training, a second inspector) and how a team
// measures it. Block: Operations. Facts and their sources: docs/revista/management-review-nr-125.md. See (2012, the
// Sandia review SAND2012-8590, all 61 pages of text read on osti.gov), See (2015, the accepted manuscript of the Human
// Factors paper, SAND2015-6408J, on osti.gov) and Cymek (2024, Scientific Reports, Europe PMC) were read in full. The
// older studies (Drury & Fox 1975, Harris 1968, Drury, Karwan & Vanderwarker 1986 and others) are given only as See
// (2012) reports them, and the pages say so. The FAA benchmark report (DOT/FAA/AR-96/65) opened only as a scanned image
// and was not used. Not repeated: the double check of medication is No. 95, poka-yoke and Shingo's inspections No. 46,
// Six Sigma No. 25, checklists No. 85, the short break No. 114; the pages point to them.
import { x, pc } from "../common.js";

export default {
  number: 125,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("How much", "Sa i shpëton", "Was dem Prüfer"), x("the checker misses", "kontrolluesit", "entgeht")],
  sub: x(
    "Inspectors of nuclear-weapon parts who found 85% of the defects, sixty years of studies on what the eye misses, search and decision, four eyes in a lab, counting misses defect by defect, and a card for the room check.",
    "Kontrollues pjesësh armësh bërthamore që gjetën 85% të defekteve, gjashtëdhjetë vjet studime për atë që i shpëton syrit, kërkimi dhe vendimi, katër sy në laborator, numërimi i defekteve të humbura një nga një, dhe një kartë për kontrollin e dhomës.",
    "Prüfer von Kernwaffenteilen, die 85 % der Fehler fanden, sechzig Jahre Studien darüber, was dem Auge entgeht, Suchen und Entscheiden, vier Augen im Labor, Fehler einzeln gezählt und eine Karte für die Zimmerkontrolle."),
  seo: x(
    "Visual inspection: why trained inspectors miss defects, what defect rate, time, vigilance, light and a second inspector change, and how to measure misses.",
    "Kontrolli me sy: pse kontrolluesit e trajnuar humbin defekte, çfarë ndryshojnë shpeshtësia, koha, vëmendja, drita dhe sytë e dytë, dhe si maten.",
    "Sichtprüfung: warum geschulte Prüfer Fehler übersehen, was Fehlerrate, Zeit, Wachsamkeit, Licht und ein zweiter Prüfer ändern und wie man es misst."),
  feature: x(
    "Every shift ends with someone looking: a part, a pallet, a room. The research is old and consistent: people who look find far from everything. In 2015, 82 qualified inspectors of nuclear-weapon parts found 85% of the defective parts and rejected 35% of the good ones. Issue 125 shows what sixty years of studies found, why the eye searches and then decides, what a second inspector adds, how a team counts what it misses, and ends with a card for the room check.",
    "Çdo turn mbyllet me dikë që shikon: një pjesë, një paletë, një dhomë. Kërkimi është i vjetër dhe i qëndrueshëm: kush shikon nuk i gjen të gjitha. Më 2015, 82 kontrollues të kualifikuar pjesësh armësh bërthamore gjetën 85% të pjesëve me defekt dhe hodhën poshtë 35% të pjesëve të mira. Numri 125 tregon çfarë gjetën gjashtëdhjetë vjet studime, pse syri kërkon e pastaj vendos, çfarë shton një kontrollues i dytë, si i numëron një ekip ato që i shpëtojnë, dhe mbyllet me një kartë për kontrollin e dhomës.",
    "Jede Schicht endet damit, dass jemand hinschaut: auf ein Teil, eine Palette, ein Zimmer. Die Forschung ist alt und eindeutig: Wer hinschaut, findet längst nicht alles. 2015 fanden 82 qualifizierte Prüfer von Kernwaffenteilen 85 % der fehlerhaften Teile und sortierten 35 % der guten aus. Ausgabe 125 zeigt, was sechzig Jahre Studien fanden, warum das Auge erst sucht und dann entscheidet, was ein zweiter Prüfer bringt, wie ein Team zählt, was ihm entgeht, und endet mit einer Karte für die Zimmerkontrolle."),
  figure: { n: pc(85), by: "See, 2015", t: x(
    "of the defective parts were found by 82 qualified inspectors in a test of 100 precision parts; they also rejected 35% of the good ones.",
    "e pjesëve me defekt i gjetën 82 kontrollues të kualifikuar në një provë me 100 pjesë precize; ata hodhën poshtë edhe 35% të pjesëve të mira.",
    "der fehlerhaften Teile fanden 82 qualifizierte Prüfer in einem Test mit 100 Präzisionsteilen; zugleich sortierten sie 35 % der guten aus.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The parts that must not fail", "Pjesët që nuk lejohet të dështojnë", "Teile, die nicht versagen dürfen") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Four eyes, measured", "Katër sy, të matur", "Vier Augen, gemessen") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("A room check that knows its limits", "Kontrolli i dhomës që i njeh kufijtë", "Ein Zimmercheck, der seine Grenzen kennt") },
  ],
  sources: ["inspect-see-2015", "inspect-see-2012", "inspect-cymek-2024"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Much of operations ends with a look: the room before it is sold, the pallet before it leaves, the part before it is fitted. The look is treated as a guarantee. This issue asks what the research says it is worth.",
        "Shumë nga operacioni mbyllet me një shikim: dhoma para se të shitet, paleta para se të niset, pjesa para se të montohet. Shikimi trajtohet si garanci. Ky numër pyet sa vlen ai sipas kërkimit.",
        "Vieles im Betrieb endet mit einem Blick: das Zimmer, bevor es verkauft wird, die Palette, bevor sie geht, das Teil, bevor es verbaut wird. Der Blick gilt als Garantie. Diese Ausgabe fragt, was er laut Forschung wert ist."),
      body: x(
        "Inspectors of parts where a miss is not an option still missed about one defect in seven and threw out a third of the good parts. Studies since 1950 found a quarter to half of the defects missed. The eye first searches and then decides, and each step fails for its own reasons. A lab study shows what a second inspector adds. Counting misses defect by defect and a card for the room check close the issue.",
        "Kontrolluesit e pjesëve ku gabimi nuk lejohet humbën prapë rreth një defekt në shtatë dhe hodhën poshtë një të tretën e pjesëve të mira. Studimet që nga viti 1950 gjetën se humbiste nga një e katërta deri në gjysmën e defekteve. Syri fillimisht kërkon e pastaj vendos, dhe secili hap dështon për arsyet e veta. Një studim laboratori tregon çfarë shton një kontrollues i dytë. Numërimi i humbjeve defekt për defekt dhe një kartë për kontrollin e dhomës e mbyllin numrin.",
        "Prüfer von Teilen, bei denen ein Fehler keine Option ist, übersahen trotzdem etwa jeden siebten Fehler und sortierten ein Drittel der guten Teile aus. Studien seit 1950 fanden, dass ein Viertel bis die Hälfte der Fehler unentdeckt blieb. Das Auge sucht erst und entscheidet dann, und jeder Schritt scheitert auf eigene Weise. Eine Laborstudie zeigt, was ein zweiter Prüfer bringt. Fehler je Fehlerart zählen und eine Karte für die Zimmerkontrolle schließen die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The parts that", "Pjesët që nuk", "Teile, die nicht"), x("must not fail", "lejohet të dështojnë", "versagen dürfen")],
      lead: x(
        "At Sandia National Laboratories, Judi See tested 82 qualified inspectors from six US nuclear-weapons sites. Each looked at 100 small precision parts, 30 of them defective, for eight kinds of defect, after two hours of training, with breaks every 30 minutes and no time limit.",
        "Në Sandia National Laboratories, Judi See provoi 82 kontrollues të kualifikuar nga gjashtë vende të programit bërthamor amerikan. Secili kontrolloi 100 pjesë të vogla precize, 30 prej tyre me defekt, për tetë lloje defektesh, pas dy orësh trajnim, me pushim çdo 30 minuta dhe pa kufi kohe.",
        "In den Sandia National Laboratories testete Judi See 82 qualifizierte Prüfer von sechs US-Kernwaffenstandorten. Jeder prüfte 100 kleine Präzisionsteile, 30 davon fehlerhaft, auf acht Fehlerarten, nach zwei Stunden Schulung, mit Pausen alle 30 Minuten und ohne Zeitlimit."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pc(85), t: x("of the defective parts were rejected; the interval did not reach 90%", "e pjesëve me defekt u hodhën poshtë; intervali nuk arriti 90%", "der fehlerhaften Teile wurden aussortiert; das Intervall erreichte 90 % nicht") },
          { n: pc(35), t: x("of the good parts were rejected too, far above the 1–10% usual elsewhere", "e pjesëve të mira u hodhën poshtë gjithashtu, shumë mbi 1–10% të zakonshme gjetiu", "der guten Teile wurden ebenfalls aussortiert, weit über den sonst üblichen 1–10 %") },
        ] },
        { type: "p", text: x(
          "Many rejections were right for the wrong reason: only 35% of defective parts were rejected with exactly the right defects named. The site's rule was “when in doubt, toss it out”. Experience, eyesight, education and certification made no measurable difference; inspectors had six months to 35 years on the job.",
          "Shumë refuzime ishin të sakta për arsye të gabuar: vetëm 35% e pjesëve me defekt u refuzuan me saktësisht defektet e duhura të emërtuara. Rregulli i vendit ishte “kur dyshon, hidhe”. Përvoja, shikimi, shkollimi dhe certifikimi nuk bënë dallim të matshëm; kontrolluesit kishin nga gjashtë muaj deri në 35 vjet në punë.",
          "Viele Ablehnungen waren aus dem falschen Grund richtig: Nur 35 % der fehlerhaften Teile wurden mit genau den richtigen Fehlern abgelehnt. Die Regel lautete „Im Zweifel raus damit“. Erfahrung, Sehkraft, Bildung und Zertifikat machten keinen messbaren Unterschied; die Prüfer hatten sechs Monate bis 35 Jahre im Beruf.") },
        { type: "callout", reading: true, text: x(
          "The highest stakes did not buy a perfect eye. They bought caution: fewer misses, paid for with a third of the good parts in the scrap bin.",
          "Rreziku më i lartë nuk bleu një sy të përsosur. Bleu kujdes: më pak humbje, të paguara me një të tretën e pjesëve të mira në koshin e skrapit.",
          "Das höchste Risiko kaufte kein perfektes Auge. Es kaufte Vorsicht: weniger Übersehenes, bezahlt mit einem Drittel der guten Teile im Ausschuss.") },
      ],
      note: x(
        "See (2015), Human Factors, the accepted manuscript. A test in a conference room at 750 lux, not the daily job; the 30% defect rate was chosen as typical for this part. The 1–10% for false alarms elsewhere is the range See cites from earlier studies.",
        "See (2015), Human Factors, dorëshkrimi i pranuar. Një provë në një sallë mbledhjesh me 750 lux, jo puna e përditshme; 30% defekte u zgjodh si shpeshtësia tipike për këtë pjesë. 1–10%-shi i alarmeve të rreme gjetiu është intervali që See citon nga studime më të hershme.",
        "See (2015), Human Factors, das angenommene Manuskript. Ein Test in einem Besprechungsraum bei 750 Lux, nicht der Alltag; die Fehlerrate von 30 % wurde als typisch für dieses Teil gewählt. Die 1–10 % Fehlalarme anderswo sind die Spanne, die See aus früheren Studien zitiert."),
      source: ["inspect-see-2015"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Sixty years", "Gjashtëdhjetë vjet", "Sechzig Jahre"), x("of looking", "shikim", "Hinschauen")],
      lead: x(
        "In 2012 See reviewed 212 documents on visual inspection from 1958 to 2012. Her conclusion matches the first studies: human inspectors are imperfect. Studies of real tasks, from piston rings to highway bridges, found far from all the defects.",
        "Më 2012 See shqyrtoi 212 dokumente për kontrollin me sy nga 1958 deri në 2012. Përfundimi i saj përputhet me studimet e para: kontrolluesit njerëzorë nuk janë të përsosur. Studimet e detyrave reale, nga unazat e pistonëve te urat e autostradave, gjetën larg të gjitha defekteve.",
        "2012 sichtete See 212 Dokumente zur Sichtprüfung aus den Jahren 1958 bis 2012. Ihr Schluss deckt sich mit den ersten Studien: Menschliche Prüfer sind unvollkommen. Studien realer Aufgaben, von Kolbenringen bis zu Autobahnbrücken, fanden längst nicht alle Fehler."),
      blocks: [
        { type: "hbars", max: 100, source: ["inspect-see-2012"],
          label: x("Share of defects found, %, in five studies of real inspection tasks (1950–2002)", "Pjesa e defekteve të gjetura, %, në pesë studime të detyrave reale (1950–2002)", "Anteil gefundener Fehler, %, in fünf Studien echter Prüfaufgaben (1950–2002)"),
          items: [
            { k: x("Acoustic tiles (1957)", "Pllaka akustike (1957)", "Akustikplatten (1957)"), v: 76, n: pc(76) },
            { k: x("Aircraft, visual (1997)", "Avionë, me sy (1997)", "Flugzeuge, visuell (1997)"), v: 68, n: pc(68) },
            { k: x("Piston rings, surface (1950)", "Unaza pistoni, sipërfaqja (1950)", "Kolbenringe, Oberfläche (1950)"), v: 67, n: pc(67) },
            { k: x("Subsea pipelines (1998)", "Tubacione nënujore (1998)", "Unterwasserleitungen (1998)"), v: 53, n: pc(53), alert: true },
            { k: x("Highway bridges (2002)", "Ura autostrade (2002)", "Autobahnbrücken (2002)"), v: 52, n: pc(52), alert: true },
          ] },
        { type: "p", text: x(
          "Misses of 20–30% are quoted across many tasks. Even for simple accept-or-reject checks, one error in a thousand appears to be the floor. Most errors are misses rather than false alarms, and checking every item does not catch them all. Solder inspectors in one study found between 43% and 100% of the defects; no defect was found by all.",
          "Humbje prej 20–30% citohen për shumë detyra. Edhe për kontrolle të thjeshta prano-ose-hidh, një gabim në një mijë duket se është minimumi. Shumica e gabimeve janë humbje, jo alarme të rreme, dhe kontrolli i çdo njësie nuk i kap të gjitha. Kontrolluesit e saldimeve në një studim gjetën nga 43% deri në 100% të defekteve; asnjë defekt nuk u gjet nga të gjithë.",
          "Fehlquoten von 20–30 % werden für viele Aufgaben genannt. Selbst bei einfachen Gut-Schlecht-Prüfungen scheint ein Fehler auf tausend die Untergrenze zu sein. Die meisten Fehler sind Übersehenes, nicht Fehlalarme, und eine Prüfung jedes Teils fängt nicht alles. Lötprüfer in einer Studie fanden zwischen 43 % und 100 % der Fehler; keinen Fehler fanden alle.") },
        { type: "callout", reading: true, text: x(
          "A final check is a filter with holes. Its value lies in knowing how big the holes are, not in trusting that there are none.",
          "Një kontroll përfundimtar është një filtër me vrima. Vlera e tij është të dish sa të mëdha janë vrimat, jo të besosh se nuk ka.",
          "Eine Endkontrolle ist ein Filter mit Löchern. Ihr Wert liegt darin zu wissen, wie groß die Löcher sind, nicht im Glauben, es gebe keine.") },
      ],
      note: x(
        "See (2012), Table 4 and pp. 15–16, 41; the studies themselves were not read: Hayes (1950), Carter (1957), Drury et al. (1997), Leach & Morris (1998), Graybeal et al. (2002), the 20–30% from Drury & Fox (1975), the floor from Swain & Guttmann (1983), the solder range from McCornack (1961). Bars show the share found in each study.",
        "See (2012), tabela 4 dhe f. 15–16, 41; vetë studimet nuk u lexuan: Hayes (1950), Carter (1957), Drury et al. (1997), Leach & Morris (1998), Graybeal et al. (2002), 20–30%-shi nga Drury & Fox (1975), minimumi nga Swain & Guttmann (1983), intervali i saldimeve nga McCornack (1961). Shiritat tregojnë pjesën e gjetur në secilin studim.",
        "See (2012), Tabelle 4 und S. 15–16, 41; die Studien selbst wurden nicht gelesen: Hayes (1950), Carter (1957), Drury et al. (1997), Leach & Morris (1998), Graybeal et al. (2002), die 20–30 % aus Drury & Fox (1975), die Untergrenze aus Swain & Guttmann (1983), die Lötspanne aus McCornack (1961). Die Balken zeigen den Anteil Gefundener je Studie."),
      source: ["inspect-see-2012"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("First search,", "Fillimisht kërko,", "Erst suchen,"), x("then decide", "pastaj vendos", "dann entscheiden")],
      lead: x(
        "The best-known model of inspection, Colin Drury's, splits the look in two. In the search the eye jumps across the item and stops on what stands out. In the decision the inspector compares what was found with the standard. A defect never seen is a search miss; one seen and passed is a decision miss.",
        "Modeli më i njohur i kontrollit, ai i Colin Drury-t, e ndan shikimin në dy. Në kërkim syri kërcen mbi objektin dhe ndalet te ajo që bie në sy. Në vendim kontrolluesi e krahason atë që gjeti me standardin. Një defekt që nuk u pa kurrë është humbje e kërkimit; një që u pa dhe u la të kalojë është humbje e vendimit.",
        "Das bekannteste Prüfmodell, das von Colin Drury, teilt den Blick in zwei. Beim Suchen springt das Auge über das Teil und bleibt an Auffälligem hängen. Beim Entscheiden vergleicht der Prüfer den Fund mit dem Standard. Ein nie gesehener Fehler ist ein Suchfehler, ein gesehener und durchgelassener ein Entscheidungsfehler."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Rare defects", "Defekte të rralla", "Seltene Fehler"), p: x("fewer found as the rate fell from 16% to 0.25% in a paper test", "më pak u gjetën kur shpeshtësia ra nga 16% në 0,25% në një provë me letër", "weniger gefunden, als die Rate in einem Papiertest von 16 % auf 0,25 % fiel") },
          { h: x("Speed", "Shpejtësia", "Tempo"), p: x("twice the usual pace raised misses on chips from 23% to 30%", "dyfishi i ritmit të zakonshëm i rriti humbjet te çipat nga 23% në 30%", "doppeltes Tempo hob das Übersehen bei Chips von 23 % auf 30 %") },
          { h: x("Time on task", "Koha në detyrë", "Zeit am Stück"), p: x("hits on rubber seals fell 27% from the first to the second quarter hour", "gjetjet te guarnicionet ranë 27% nga çerekorëshi i parë te i dyti", "Treffer bei Dichtungen fielen von der ersten zur zweiten Viertelstunde um 27 %") },
          { h: x("Many defect types", "Shumë lloje defektesh", "Viele Fehlerarten"), p: x("searching for five at once made each harder to see than one alone", "kërkimi i pesë njëherësh e bëri secilin më të vështirë për t'u parë se një i vetëm", "fünf auf einmal zu suchen machte jede schwerer sichtbar als eine allein") },
          { h: x("Clear standards", "Standarde të qarta", "Klare Standards"), p: x("simple drawings with tolerances raised the defects found by 42%", "vizatime të thjeshta me tolerancat i rritën defektet e gjetura me 42%", "einfache Zeichnungen mit Toleranzen steigerten die gefundenen Fehler um 42 %") },
        ] },
        { type: "p", text: x(
          "See recommends breaks or another task every 30 minutes, light of 1,000 lux for difficult work, a systematic order of search and feedback on misses. Pressure to keep rejects low makes inspectors pass borderline items.",
          "See rekomandon pushim ose një detyrë tjetër çdo 30 minuta, dritë 1.000 lux për punë të vështirë, një rend sistematik kërkimi dhe kthim informacioni për humbjet. Presioni për pak refuzime i bën kontrolluesit t'i lënë të kalojnë rastet në kufi.",
          "See empfiehlt alle 30 Minuten eine Pause oder eine andere Aufgabe, 1.000 Lux für schwierige Arbeit, eine feste Suchreihenfolge und Rückmeldung zu Übersehenem. Druck, wenig auszusondern, lässt Grenzfälle durch.") },
      ],
      note: x(
        "See (2012), sections 2.4 and 3; the rows are older studies as she reports them: Harris (1968), Schoonard, Gould & Miller (1973), Fox (1977), Ainsworth (1982), Chaney & Teel (1967). The light levels are Megaw's (1979). Breaks in the shift are in No. 114, Shingo's three kinds of inspection in No. 46.",
        "See (2012), seksionet 2.4 dhe 3; rreshtat janë studime më të hershme siç i raporton ajo: Harris (1968), Schoonard, Gould & Miller (1973), Fox (1977), Ainsworth (1982), Chaney & Teel (1967). Nivelet e dritës janë të Megaw-it (1979). Pushimet në turn janë te Nr. 114, tri llojet e kontrollit të Shingo-s te Nr. 46.",
        "See (2012), Abschnitte 2.4 und 3; die Zeilen sind ältere Studien, wie sie sie berichtet: Harris (1968), Schoonard, Gould & Miller (1973), Fox (1977), Ainsworth (1982), Chaney & Teel (1967). Die Lichtwerte stammen von Megaw (1979). Pausen in der Schicht stehen in Nr. 114, Shingos drei Prüfarten in Nr. 46."),
      source: ["inspect-see-2012"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Four eyes,", "Katër sy,", "Vier Augen,"), x("measured", "të matur", "gemessen")],
      lead: x(
        "At TU Berlin, Dietlind Cymek had people search 320 noisy images, built to resemble mammograms, for a rare letter. Some worked alone, others as the first or second inspector of a pair who never saw each other's marks.",
        "Në TU Berlin, Dietlind Cymek u kërkoi njerëzve të kërkonin një shkronjë të rrallë në 320 imazhe me zhurmë, të ndërtuara si mamografi. Disa punuan vetëm, të tjerët si kontrolluesi i parë ose i dyti i një çifti që nuk i pa kurrë shënimet e njëri-tjetrit.",
        "An der TU Berlin ließ Dietlind Cymek Menschen 320 verrauschte, Mammografien nachempfundene Bilder nach einem seltenen Buchstaben absuchen. Manche arbeiteten allein, andere als erster oder zweiter Prüfer eines Paares, das die Markierungen des anderen nie sah."),
      blocks: [
        { type: "hbars", max: 100, source: ["inspect-cymek-2024"],
          label: x("Targets found per block of 80 images, %, blinded double inspection (2024)", "Objektivat e gjetura për çdo bllok me 80 imazhe, %, kontroll i dyfishtë i verbër (2024)", "Gefundene Ziele je Block von 80 Bildern, %, verblindete Doppelprüfung (2024)"),
          items: [
            { k: x("One inspector alone", "Një kontrollues vetëm", "Ein Prüfer allein"), v: 40, n: pc(40), alert: true },
            { k: x("Two, if fully independent", "Dy, po të ishin plotësisht të pavarur", "Zwei, wenn völlig unabhängig"), v: 65, n: pc(65) },
            { k: x("Two in sequence, measured", "Dy njëri pas tjetrit, të matur", "Zwei nacheinander, gemessen"), v: 71, n: pc(71) },
          ] },
        { type: "p", text: x(
          "Neither member of a pair slacked. Together they covered 98% of the image area against 89%, but raised more false alarms. When second inspectors saw marks from a first, they searched for less time and raised fewer false alarms. Even pairs still found only about two targets in three.",
          "Asnjë anëtar i çiftit nuk e uli përpjekjen. Bashkë mbuluan 98% të sipërfaqes së imazhit kundrejt 89%, por dhanë më shumë alarme të rreme. Kur kontrolluesit e dytë shihnin shënimet e të parit, kërkonin më pak kohë dhe jepnin më pak alarme të rreme. Edhe çiftet gjetën vetëm rreth dy objektiva në tre.",
          "Keiner im Paar ließ nach. Zusammen deckten sie 98 % der Bildfläche ab statt 89 %, lösten aber mehr Fehlalarme aus. Sahen zweite Prüfer die Markierungen eines ersten, suchten sie kürzer und lösten weniger Fehlalarme aus. Auch Paare fanden nur etwa zwei von drei Zielen.") },
        { type: "callout", reading: true, text: x(
          "A second look pays most when it is a real second look: on its own, before seeing the first verdict.",
          "Shikimi i dytë jep më shumë kur është vërtet shikim i dytë: më vete, para se të shohë vendimin e parë.",
          "Ein zweiter Blick lohnt am meisten, wenn er wirklich ein zweiter ist: für sich, bevor er das erste Urteil sieht.") },
      ],
      note: x(
        "Cymek (2024), Scientific Reports, experiments 1 and 2 with about 60 participants each; nine targets per block, mild time pressure; in the second, the first inspector's marks were scripted. The 65% is the author's own count for two independent single inspectors. See (2012) reports that two inspectors who both check every item beat one, except when each takes half. The double check of medication is in No. 95.",
        "Cymek (2024), Scientific Reports, eksperimentet 1 dhe 2 me rreth 60 pjesëmarrës secili; nëntë objektiva për bllok, presion i lehtë kohe; te i dyti, shënimet e kontrolluesit të parë ishin të përgatitura. 65%-shi është llogaria e vetë autores për dy kontrollues të vetëm të pavarur. See (2012) raporton se dy kontrollues që kontrollojnë të dy çdo njësi e mundin njërin, përveç kur secili merr gjysmën. Kontrolli i dyfishtë i ilaçeve është te Nr. 95.",
        "Cymek (2024), Scientific Reports, Experimente 1 und 2 mit je rund 60 Teilnehmenden; neun Ziele je Block, leichter Zeitdruck; im zweiten waren die Markierungen des ersten Prüfers vorgegeben. Die 65 % sind die Rechnung der Autorin für zwei unabhängige Einzelprüfer. See (2012) berichtet, dass zwei Prüfer, die beide jedes Teil prüfen, einen schlagen, außer wenn jeder nur die Hälfte nimmt. Die Doppelkontrolle von Medikamenten steht in Nr. 95."),
      source: ["inspect-cymek-2024", "inspect-see-2012"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Counting misses", "Humbjet të numëruara", "Fehler je Fehlerart"), x("defect by defect", "defekt për defekt", "zählen")],
      lead: x(
        "An overall score hides where the misses are. In See's test, all 82 inspectors checked the same parts, so each kind of defect got its own hit rate. Fewer than a quarter of those who missed a defect had even considered it.",
        "Një rezultat i përgjithshëm e fsheh se ku janë humbjet. Në provën e See-së, të 82 kontrolluesit kontrolluan të njëjtat pjesë, kështu që çdo lloj defekti mori normën e vet të gjetjes. Më pak se një e katërta e atyre që humbën një defekt e kishin marrë fare parasysh.",
        "Eine Gesamtquote verbirgt, wo das Übersehene liegt. In Sees Test prüften alle 82 Prüfer dieselben Teile, sodass jede Fehlerart ihre eigene Trefferquote bekam. Weniger als ein Viertel derer, die einen Fehler übersahen, hatte ihn überhaupt erwogen."),
      blocks: [
        { type: "hbars", max: 100, source: ["inspect-see-2015"],
          label: x("Average hit rate by kind of defect, %, 82 inspectors (2015)", "Norma mesatare e gjetjes sipas llojit të defektit, %, 82 kontrollues (2015)", "Mittlere Trefferquote nach Fehlerart, %, 82 Prüfer (2015)"),
          items: [
            { k: x("Weld off centre", "Saldim jashtë qendrës", "Schweißpunkt versetzt"), v: 93, n: pc(93) },
            { k: x("Crease or fold", "Rrudhë ose palosje", "Knick oder Falte"), v: 81, n: pc(81) },
            { k: x("Misalignment", "Zhvendosje", "Fehlausrichtung"), v: 31, n: pc(31) },
            { k: x("Fingerprints", "Gjurmë gishtash", "Fingerabdrücke"), v: 28, n: pc(28) },
            { k: x("Extra weld", "Saldim i tepërt", "Zusätzlicher Schweißpunkt"), v: 7, n: pc(7), alert: true },
          ] },
        { type: "rows", compact: true, items: [
          { h: x("Seeded defects", "Defekte të futura", "Eingeschleuste Fehler"), p: x("known defects, discreetly marked, slipped into the work: the best picture of a normal day", "defekte të njohura, të shënuara pa rënë në sy, futen në punë: pamja më e mirë e një dite të zakonshme", "bekannte, unauffällig markierte Fehler im Arbeitsfluss: das beste Bild des Alltags") },
          { h: x("A test set", "Një grup prove", "Ein Testsatz"), p: x("people know they are tested: an upper bound", "njerëzit e dinë se po provohen: një kufi i sipërm", "man weiß, dass man getestet wird: eine Obergrenze") },
          { h: x("Re-inspection", "Rikontrolli", "Nachprüfung"), p: x("a second person checks: a lower bound, both may miss the same class", "kontrollon një person i dytë: kufi i poshtëm, të dy mund ta humbin të njëjtën klasë", "eine zweite Person prüft: eine Untergrenze, beide können dieselbe Klasse übersehen") },
        ] },
      ],
      note: x(
        "See (2015), Table 4 (five of the eight defects) and the think-aloud notes; See (2012), section 2.5.3, for the three methods. Bars are the average share found per defect. Feedback on misses halved them at a glassworks: Drury & Addison (1973), as See (2012) reports it.",
        "See (2015), tabela 4 (pesë nga tetë defektet) dhe shënimet e të menduarit me zë; See (2012), seksioni 2.5.3, për tri metodat. Shiritat janë pjesa mesatare e gjetur për çdo defekt. Kthimi i informacionit për humbjet i përgjysmoi ato në një fabrikë qelqi: Drury & Addison (1973), siç e raporton See (2012).",
        "See (2015), Tabelle 4 (fünf der acht Fehler) und die Notizen des lauten Denkens; See (2012), Abschnitt 2.5.3, für die drei Methoden. Die Balken zeigen den mittleren Anteil Gefundener je Fehler. Rückmeldung zu Übersehenem halbierte es in einer Glashütte: Drury & Addison (1973), wie See (2012) berichtet."),
      source: ["inspect-see-2015", "inspect-see-2012"],
    },
    {
      id: "tool", tool: "/tools/room-inspection/", more: "design-the-mistake-out",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("A room check that", "Kontrolli i dhomës", "Ein Zimmercheck,"), x("knows its limits", "që i njeh kufijtë", "der seine Grenzen kennt")],
      lead: x(
        "The Room Inspection tool checks a cleaned room zone by zone, starting at the entrance, each item pass, fail or n.a., and logs the items that fail most. The card adds what the research says about the person doing the check.",
        "Mjeti Room Inspection e kontrollon një dhomë të pastruar zonë për zonë, duke nisur nga hyrja, çdo pikë kalon, nuk kalon ose s'aplikohet, dhe regjistron pikat që dështojnë më shpesh. Karta shton atë që thotë kërkimi për personin që kontrollon.",
        "Das Werkzeug Room Inspection prüft ein gereinigtes Zimmer Zone für Zone, beginnend am Eingang, jeden Punkt bestanden, nicht bestanden oder entfällt, und erfasst die Punkte, die am häufigsten durchfallen. Die Karte ergänzt, was die Forschung über die prüfende Person sagt."),
      blocks: [
        { type: "form", items: [
          { h: x("Same order", "I njëjti rend", "Gleiche Reihenfolge"), hint: x("every room in the tool's zone order, never by eye-catching spots", "çdo dhomë sipas rendit të zonave të mjetit, kurrë sipas vendeve që bien në sy", "jedes Zimmer in der Zonenfolge des Werkzeugs, nie nach Auffälligem") },
          { h: x("One defect at a time", "Një defekt në një kohë", "Ein Fehler nach dem anderen"), hint: x("in each zone, hair first, then dust, then damage", "në çdo zonë, fillimisht flokët, pastaj pluhuri, pastaj dëmtimet", "in jeder Zone erst Haare, dann Staub, dann Schäden") },
          { h: x("A picture of the standard", "Një foto e standardit", "Ein Bild des Standards"), hint: x("a photo of pass and fail for the borderline items", "një foto e kalon dhe s'kalon për pikat në kufi", "ein Foto von bestanden und nicht bestanden für Grenzfälle") },
          { h: x("Light and time", "Drita dhe koha", "Licht und Zeit"), hint: x("all lights on in the bathroom; a pause or another task after half an hour", "të gjitha dritat ndezur në banjë; pushim ose detyrë tjetër pas gjysmë ore", "im Bad alles Licht an; nach einer halben Stunde Pause oder andere Aufgabe") },
          { h: x("A second look, unseen", "Shikimi i dytë, pa e parë të parin", "Zweiter Blick, ungesehen"), hint: x("a re-check of some passed rooms, without the first result", "rikontroll i disa dhomave të kaluara, pa rezultatin e parë", "Nachprüfung einiger bestandener Zimmer, ohne das erste Ergebnis") },
          { h: x("Misses counted", "Humbjet të numëruara", "Übersehenes gezählt"), hint: x("guest complaints matched to the item the check passed", "ankesat e klientëve të lidhura me pikën që kontrolli e kaloi", "Gästebeschwerden dem Punkt zugeordnet, den der Check durchließ") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on See (2012) and Cymek (2024); it has not been tested in rooms. The essay on designing the mistake out explains why the check comes after prevention, not instead of it. Checklists are in No. 85.",
        "Karta është propozim i redaksisë, i ndërtuar mbi See (2012) dhe Cymek (2024); nuk është provuar në dhoma. Eseja për projektimin që e largon gabimin shpjegon pse kontrolli vjen pas parandalimit, jo në vend të tij. Listat e kontrollit janë te Nr. 85.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf See (2012) und Cymek (2024); in Zimmern ist sie nicht erprobt. Der Essay zum Fehler, der wegkonstruiert wird, erklärt, warum die Kontrolle nach der Vorbeugung kommt, nicht statt ihr. Checklisten stehen in Nr. 85."),
      source: ["inspect-see-2012", "inspect-cymek-2024"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
