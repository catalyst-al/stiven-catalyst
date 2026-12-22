// Management Review, No. 180: Batteries that burn: why a damaged or badly charged lithium-ion battery catches fire, what
// the fire services' records show and miss, what the smoke holds, and how a workplace charges, stores and discards its
// batteries. Block: Operations. Facts and their sources: docs/revista/management-review-nr-180.md. Read in full: DGUV
// Information 205-041 (February 2024, chapters 1–6), OPSS, "Fires in e-bikes and e-scooters – 2025" (GOV.UK), NIST
// Technical Note 2365 (2026), the Oregon State Fire Marshal's report 2020–2025 (its text; the figures are pictures) and
// Larsson et al. (2017), Scientific Reports, with its author correction of 2018. Not used: DGUV FBFHB-018 (2020; read,
// but 205-041 is newer), Regulation (EU) 2023/1542 (read only in part), pages of the HSE and Fire and Rescue NSW (did not
// open). Safe charging and storage only: nothing here explains how to make a battery fail. The evacuation is in No. 160,
// FMEA and the risk matrix in No. 28.
import { x, pc } from "../common.js";

export default {
  number: 180,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Batteries", "Bateritë", "Akkus,"), x("that burn", "që digjen", "die brennen")],
  sub: x(
    "Why a damaged or badly charged lithium-ion battery catches fire, what the fire services' records show and what they miss, what is in the smoke, and how a workplace charges, stores and discards its batteries.",
    "Pse merr flakë një bateri litium-jon e dëmtuar ose e karikuar keq, çfarë tregojnë dhe çfarë nuk kapin regjistrat e zjarrfikësve, çfarë ka tymi, dhe si i karikon, i ruan dhe i heq bateritë një vend pune.",
    "Warum ein beschädigter oder falsch geladener Lithium-Ionen-Akku Feuer fängt, was die Daten der Feuerwehren zeigen und was sie übersehen, was im Rauch steckt und wie ein Betrieb Akkus lädt, lagert und entsorgt."),
  seo: x(
    "Lithium-ion batteries at work: why they burn, fires on and off the charger, toxic smoke, and a check for charging, storing and discarding them safely.",
    "Bateritë litium-jon në punë: pse digjen, zjarret me dhe pa karikues, tymi toksik dhe një kontroll për karikim, ruajtje dhe heqje të sigurt.",
    "Lithium-Ionen-Akkus im Betrieb: warum sie brennen, Brände mit und ohne Ladegerät, giftiger Rauch und ein Check für Laden, Lagern und Entsorgen."),
  feature: x(
    "Scanners, phones, radios, power tools, pallet trucks, the e-bike in the corridor: a workplace holds more lithium-ion batteries than anyone has counted. Used as intended they are safe, says the German accident insurers' guide; damaged, overcharged or run flat, they can catch fire by themselves. Issue 180 shows what happens inside the cell, what 267 e-bike and e-scooter fires reported in the United Kingdom in 2025 have in common, what tests found in the smoke, and how to give every battery a place to charge, a place to wait and a way out.",
    "Skanerë, telefona, radio, vegla elektrike, transpaleta, biçikleta elektrike në korridor: një vend pune ka më shumë bateri litium-jon sesa ka numëruar dikush. Të përdorura siç duhet janë të sigurta, thotë udhëzuesi i siguruesve gjermanë të aksidenteve; të dëmtuara, të mbikarikuara ose të shkarkuara krejt, mund të marrin flakë vetë. Numri 180 tregon çfarë ndodh brenda qelizës, çfarë kanë të përbashkët 267 zjarre biçikletash e skuterësh elektrikë të raportuara në Mbretërinë e Bashkuar në 2025, çfarë gjetën provat në tym, dhe si t'i japësh çdo baterie një vend karikimi, një vend pritjeje dhe një rrugë daljeje.",
    "Scanner, Telefone, Funkgeräte, Elektrowerkzeuge, Hubwagen, das E-Bike im Flur: In einem Betrieb stecken mehr Lithium-Ionen-Akkus, als je gezählt wurden. Bestimmungsgemäß verwendet sind sie sicher, sagt die Schrift der DGUV; beschädigt, überladen oder tiefentladen können sie von selbst Feuer fangen. Ausgabe 180 zeigt, was in der Zelle geschieht, was 267 im Vereinigten Königreich 2025 gemeldete Brände von E-Bikes und E-Scootern gemeinsam haben, was Versuche im Rauch fanden und wie jeder Akku einen Ladeplatz, einen Warteplatz und einen Weg hinaus bekommt."),
  figure: { n: pc(34), by: "OPSS (2026)", t: x(
    "Share of 267 e-bike and e-scooter fires reported in the UK in 2025 in which the vehicle was not charging. On charge: 32%. Unknown: 33%.",
    "Pjesa e 267 zjarreve me biçikleta e skuterë elektrikë, të raportuara në Mbretërinë e Bashkuar në 2025, ku mjeti nuk po karikohej. Në karikim: 32%. E panjohur: 33%.",
    "Anteil an 267 im Vereinigten Königreich 2025 gemeldeten Bränden von E-Bikes und E-Scootern, bei denen nicht geladen wurde. Beim Laden: 32 %. Unbekannt: 33 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The cell brings its own fire", "Qeliza e ka zjarrin brenda", "Die Zelle bringt ihr Feuer mit") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The smoke is the second danger", "Tymi është rreziku i dytë", "Der Rauch ist die zweite Gefahr") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The battery check for one area", "Kontrolli i baterive për një zonë", "Der Akkucheck für einen Bereich") },
  ],
  sources: ["battery-dguv-205041", "battery-opss-2025", "battery-nist-2365", "battery-oregon-2026", "battery-larsson-2017"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Batteries arrived at work one device at a time. Nobody decided to store hundreds of small energy packs in offices, lockers and corridors; it happened with every scanner, drill and phone. That is why they rarely appear in the risk assessment. This issue does not argue against them. It asks what makes one dangerous, and who in the building would notice.",
        "Bateritë hynë në punë një pajisje në një kohë. Askush nuk vendosi të ruajë qindra paketa të vogla energjie në zyra, dollapë dhe korridore; ndodhi me çdo skaner, trapan dhe telefon. Prandaj ato rrallë shfaqen në vlerësimin e rreziqeve. Ky numër nuk flet kundër tyre. Ai pyet çfarë e bën të rrezikshme një bateri, dhe kush në ndërtesë do ta vinte re.",
        "Akkus kamen Gerät für Gerät in den Betrieb. Niemand hat beschlossen, Hunderte kleiner Energiepakete in Büros, Spinden und Fluren zu lagern; es geschah mit jedem Scanner, Bohrer und Telefon. Deshalb stehen sie selten in der Gefährdungsbeurteilung. Diese Ausgabe spricht nicht gegen sie. Sie fragt, was einen Akku gefährlich macht und wer im Haus es merken würde."),
      body: x(
        "A sound battery on the right charger is safe. Heat, a knock, overcharging or a long time empty can start a reaction that feeds itself and is hard to stop. Fires happen on the charger and off it, and the smoke is toxic. What helps is dull: one place to charge, one place to put a damaged battery, and nothing flammable next to either.",
        "Një bateri e shëndoshë në karikuesin e duhur është e sigurt. Nxehtësia, një goditje, mbikarikimi ose një kohë e gjatë bosh mund të nisin një reaksion që ushqen veten dhe ndalet me vështirësi. Zjarret ndodhin në karikues dhe jashtë tij, dhe tymi është toksik. Ajo që ndihmon është e thjeshtë: një vend për karikim, një vend për baterinë e dëmtuar, dhe asgjë që digjet pranë tyre.",
        "Ein intakter Akku am richtigen Ladegerät ist sicher. Hitze, ein Stoß, Überladung oder langes Leerstehen können eine Reaktion auslösen, die sich selbst nährt und schwer zu stoppen ist. Brände entstehen am Ladegerät und ohne es, und der Rauch ist giftig. Was hilft, ist unspektakulär: ein Platz zum Laden, ein Platz für beschädigte Akkus und nichts Brennbares daneben."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The cell brings", "Qeliza e ka", "Die Zelle bringt"), x("its own fire", "zjarrin brenda", "ihr Feuer mit")],
      lead: x(
        "A fire needs fuel, oxygen and a source of ignition. A lithium-ion cell can supply all three by itself: a flammable electrolyte, oxygen bound in the cathode and heat from a fault inside. From about 80 °C the cell begins to break down. If that runs away, one cell sets off the next, and the pack burns from within.",
        "Zjarri kërkon lëndë djegëse, oksigjen dhe një burim ndezjeje. Një qelizë litium-jon mund t'i japë vetë të tria: një elektrolit që merr flakë, oksigjen të lidhur në katodë dhe nxehtësi nga një defekt i brendshëm. Nga rreth 80 °C qeliza nis të shpërbëhet. Nëse kjo del jashtë kontrollit, një qelizë ndez tjetrën, dhe paketa digjet nga brenda.",
        "Ein Feuer braucht Brennstoff, Sauerstoff und eine Zündquelle. Eine Lithium-Ionen-Zelle kann alle drei selbst liefern: einen brennbaren Elektrolyten, Sauerstoff, der in der Kathode gebunden ist, und Wärme aus einem inneren Fehler. Ab etwa 80 °C beginnt die Zelle sich zu zersetzen. Gerät das außer Kontrolle, entzündet eine Zelle die nächste, und der Akku brennt von innen."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("80 °C", "80 °C", "80 °C"), t: x("roughly where the inside of a cell begins to decompose", "afërsisht aty ku brendësia e qelizës nis të shpërbëhet", "ungefähr ab hier zersetzt sich das Innere einer Zelle") },
          { n: x("1,400 °C", "1.400 °C", "1.400 °C"), t: x("is what a burning battery can reach; the fire spreads fast", "mund të arrijë një bateri që digjet; zjarri përhapet shpejt", "kann ein brennender Akku erreichen; das Feuer breitet sich schnell aus") },
        ] },
        { type: "p", text: x(
          "The German accident insurers name the causes: a knock or a fall, heat or strong sun, overcharging, the wrong charger, metal across the contacts, and charging a battery that has been empty for too long. The reaction can follow after minutes, hours, days or weeks. A battery that was dropped on Monday can burn on Thursday.",
          "Siguruesit gjermanë të aksidenteve i emërtojnë shkaqet: një goditje ose rënie, nxehtësia ose dielli i fortë, mbikarikimi, karikuesi i gabuar, metali mbi kontaktet, dhe karikimi i një baterie që ka qëndruar bosh shumë gjatë. Reaksioni mund të vijë pas minutash, orësh, ditësh ose javësh. Një bateri që ra të hënën mund të digjet të enjten.",
          "Die DGUV nennt die Ursachen: Stoß oder Sturz, Hitze oder starke Sonne, Überladung, das falsche Ladegerät, Metall über den Kontakten und das Laden eines Akkus, der zu lange leer war. Die Reaktion kann nach Minuten, Stunden, Tagen oder Wochen folgen. Ein Akku, der am Montag herunterfiel, kann am Donnerstag brennen.") },
        { type: "callout", reading: true, text: x(
          "The dangerous battery is seldom the one in use. It is the one somebody dropped, said nothing about and put back on the shelf.",
          "Bateria e rrezikshme rrallë është ajo në përdorim. Është ajo që dikujt i ra, nuk e tha dhe e ktheu në raft.",
          "Der gefährliche Akku ist selten der in Gebrauch. Es ist der, den jemand fallen ließ, verschwieg und ins Regal zurücklegte.") },
      ],
      note: x(
        "DGUV Information 205-041 (2024), 3.3, 4.1 and 6.1. It says that batteries used as intended are safe and that the usual cause of a fire is improper handling. Monday and Thursday are the editors' example of the guide's “days”. FMEA and the risk matrix are in No. 28.",
        "DGUV Information 205-041 (2024), 3.3, 4.1 dhe 6.1. Ajo thotë se bateritë e përdorura siç duhet janë të sigurta dhe se shkaku i zakonshëm i zjarrit është trajtimi i gabuar. E hëna dhe e enjtja janë shembull i redaksisë për „ditët“ e udhëzuesit. FMEA dhe matrica e rrezikut janë te Nr. 28.",
        "DGUV Information 205-041 (2024), 3.3, 4.1 und 6.1. Danach sind bestimmungsgemäß verwendete Batterien sicher; Ursache eines Brandes ist in der Regel unsachgemäße Handhabung. Montag und Donnerstag sind ein Beispiel der Redaktion für die „Tage“ der Schrift. FMEA und Risikomatrix stehen in Nr. 28."),
      source: ["battery-dguv-205041"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("On the charger", "Në karikues", "Am Ladegerät"), x("and off it", "dhe jashtë tij", "und ohne es")],
      lead: x(
        "In 2025, British fire services reported 267 fires of e-bikes, e-scooters and similar vehicles to the product safety office, 214 of them from London. In 235, the battery or generator was recorded as the source of ignition. Two people died and 98 were hurt. Sixteen fires were in commercial premises.",
        "Në 2025, zjarrfikësit britanikë i raportuan zyrës për sigurinë e produkteve 267 zjarre biçikletash, skuterësh elektrikë e mjetesh të ngjashme, 214 prej tyre nga Londra. Në 235, si burim ndezjeje u shënua bateria ose gjeneratori. Dy veta vdiqën dhe 98 u lënduan. Gjashtëmbëdhjetë zjarre ishin në mjedise tregtare.",
        "2025 meldeten britische Feuerwehren der Behörde für Produktsicherheit 267 Brände von E-Bikes, E-Scootern und ähnlichen Fahrzeugen, 214 davon aus London. In 235 Fällen war als Zündquelle Batterie oder Generator vermerkt. Zwei Menschen starben, 98 wurden verletzt. Sechzehn Brände gab es in Gewerberäumen."),
      blocks: [
        { type: "hbars", max: 50, source: ["battery-opss-2025"],
          label: x("Was it on charge? % of 267 reported fires, United Kingdom 2025", "A ishte në karikim? % e 267 zjarreve të raportuara, Mbretëria e Bashkuar 2025", "Wurde geladen? % von 267 gemeldeten Bränden, Vereinigtes Königreich 2025"),
          items: [
            { k: x("On charge (86)", "Në karikim (86)", "Beim Laden (86)"), v: 32, n: pc(32) },
            { k: x("Not charging (92)", "Jo në karikim (92)", "Nicht beim Laden (92)"), v: 34, n: pc(34), alert: true },
            { k: x("Not known (89)", "Nuk dihet (89)", "Unbekannt (89)"), v: 33, n: pc(33) },
          ] },
        { type: "p", text: x(
          "82 of the 217 e-bikes had been converted from ordinary bicycles. How many batteries burn overall, nobody knows. NIST, the American standards institute, found 2,063 battery fires in the national reports on buildings for 2011 to 2023 and estimates that lithium-ion fires alone were about 198,000, somewhere between 84,000 and 465,000.",
          "82 nga 217 biçikletat elektrike ishin përshtatur nga biçikleta të zakonshme. Sa bateri digjen gjithsej, nuk e di askush. NIST, instituti amerikan i standardeve, gjeti 2.063 zjarre baterish në raportet kombëtare për ndërtesat nga 2011 deri 2023, dhe vlerëson se vetëm zjarret litium-jon ishin rreth 198.000, diku mes 84.000 dhe 465.000.",
          "82 der 217 E-Bikes waren aus gewöhnlichen Rädern umgebaut. Wie viele Akkus insgesamt brennen, weiß niemand. Das US-Normeninstitut NIST fand in den nationalen Berichten zu Gebäuden für 2011 bis 2023 nur 2.063 Batteriebrände und schätzt allein die Lithium-Ionen-Brände auf etwa 198.000, irgendwo zwischen 84.000 und 465.000.") },
      ],
      note: x(
        "OPSS (2026): voluntary reports, so the shares describe these 267 fires and not the country. Nobody knows how many hours vehicles spend on charge, so the chart does not say charging is safe. NIST (2026): a statistical estimate from two data sets with a 95% interval.",
        "OPSS (2026): raportime vullnetare, ndaj pjesët përshkruajnë këto 267 zjarre dhe jo vendin. Askush nuk e di sa orë rrinë mjetet në karikim, prandaj grafiku nuk thotë se karikimi është i sigurt. NIST (2026): një vlerësim statistikor nga dy grupe të dhënash, me interval 95%.",
        "OPSS (2026): freiwillige Meldungen; die Anteile beschreiben diese 267 Brände, nicht das Land. Wie viele Stunden die Fahrzeuge laden, ist nicht bekannt, also zeigt die Grafik nicht, dass Laden sicher ist. NIST (2026): statistische Schätzung aus zwei Datensätzen mit 95-%-Intervall."),
      source: ["battery-opss-2025", "battery-nist-2365"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Six moments", "Gjashtë çaste", "Sechs Momente"), x("in a battery's life", "në jetën e një baterie", "im Leben eines Akkus")],
      lead: x(
        "A battery passes through the building, and each stop has its own rule. The guide of the German accident insurers covers them all, from the purchase to the collection box. Laid out in order, they show where the gaps usually are: not at the charger, which somebody bought, but at the end, which nobody planned.",
        "Një bateri kalon nëpër ndërtesë, dhe çdo ndalesë ka rregullin e vet. Udhëzuesi i siguruesve gjermanë të aksidenteve i mbulon të gjitha, nga blerja deri te kutia e grumbullimit. Të renditura, tregojnë ku janë zakonisht boshllëqet: jo te karikuesi, që dikush e bleu, por te fundi, që askush nuk e planifikoi.",
        "Ein Akku wandert durch das Haus, und jede Station hat ihre Regel. Die Schrift der DGUV deckt alle ab, vom Kauf bis zur Sammelbox. Der Reihe nach zeigen sie, wo die Lücken meist sind: nicht am Ladegerät, das jemand gekauft hat, sondern am Ende, das niemand geplant hat."),
      blocks: [
        { type: "timeline", items: [
          { k: x("Buy", "Blej", "Kauf"), t: x("only the battery the maker names for the device", "vetëm bateria që prodhuesi cakton për pajisjen", "nur Akkus, die der Hersteller für das Gerät nennt") },
          { k: x("Charge", "Kariko", "Laden"), t: x("the maker's charger, a base that cannot burn, not below 0 °C", "karikuesi i prodhuesit, bazë që nuk digjet, jo nën 0 °C", "Ladegerät des Herstellers, nicht brennbare Unterlage, nicht unter 0 °C") },
          { k: x("Use", "Përdor", "Nutzen"), t: x("no knocks, no sun, no coins or keys on the contacts", "pa goditje, pa diell, pa monedha a çelësa mbi kontakte", "keine Stöße, keine Sonne, keine Münzen oder Schlüssel an den Polen") },
          { k: x("Store", "Ruaj", "Lagern"), t: x("cool, dry, free of frost, 40 to 60% charged, away from what burns", "freskët, thatë, pa ngricë, 40 deri 60% e karikuar, larg asaj që digjet", "kühl, trocken, frostfrei, 40 bis 60 % geladen, fern von Brennbarem") },
          { k: x("Damage", "Dëmtim", "Defekt"), t: x("out of use at once, to the quarantine place", "menjëherë jashtë përdorimit, te vendi i veçuar", "sofort außer Betrieb, in die Quarantäne") },
          { k: x("End", "Fundi", "Ende"), t: x("poles taped, into the collection box, never the bin", "polet me ngjitës, në kutinë e grumbullimit, kurrë në kosh", "Pole abkleben, in die Sammelbox, nie in den Müll") },
        ] },
        { type: "callout", reading: true, text: x(
          "Most workplaces have an answer for the second moment. Ask about the fifth: where, exactly, does a swollen battery go tonight?",
          "Shumica e vendeve të punës kanë përgjigje për çastin e dytë. Pyet për të pestin: ku shkon saktësisht sonte një bateri e fryrë?",
          "Für den zweiten Moment haben die meisten Betriebe eine Antwort. Fragen Sie nach dem fünften: Wohin genau kommt heute Nacht ein aufgeblähter Akku?") },
      ],
      note: x(
        "DGUV Information 205-041 (2024), 4.3, 4.4, 6.5 and 6.6; the maker's instructions come first. The six moments and the remark on the gaps are the editors'. In Oregon, 63 of 649 lithium-ion fires from 2020 to 2025 were in refuse or recycling trucks and plants, typically from batteries thrown away wrongly.",
        "DGUV Information 205-041 (2024), 4.3, 4.4, 6.5 dhe 6.6; udhëzimet e prodhuesit vijnë të parat. Gjashtë çastet dhe vërejtja për boshllëqet janë të redaksisë. Në Oregon, 63 nga 649 zjarre litium-jon nga 2020 deri 2025 ishin në kamionë ose impiante mbeturinash e riciklimi, zakonisht nga bateri të hedhura gabim.",
        "DGUV Information 205-041 (2024), 4.3, 4.4, 6.5 und 6.6; die Angaben des Herstellers gehen vor. Die sechs Momente und die Bemerkung zu den Lücken stammen von der Redaktion. In Oregon entstanden 63 von 649 Lithium-Ionen-Bränden 2020 bis 2025 in Müll- oder Recyclingfahrzeugen und -anlagen, meist durch falsch entsorgte Akkus."),
      source: ["battery-dguv-205041", "battery-oregon-2026"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The smoke is", "Tymi është", "Der Rauch ist"), x("the second danger", "rreziku i dytë", "die zweite Gefahr")],
      lead: x(
        "Swedish researchers exposed seven types of commercial lithium-ion battery to a flame in 39 tests and measured the gases. All seven released hydrogen fluoride, a toxic gas that turns into acid with moisture. How much depended on the type: the worst gave off about ten times as much as the best, for the same capacity.",
        "Studiues suedezë ekspozuan shtatë lloje baterish litium-jon të tregut ndaj flakës në 39 prova dhe matën gazrat. Të shtata lëshuan fluorur hidrogjeni, një gaz toksik që me lagështinë kthehet në acid. Sa, kjo varej nga lloji: më e keqja lëshoi rreth dhjetë herë më shumë se më e mira, për të njëjtin kapacitet.",
        "Schwedische Forschende setzten sieben Typen handelsüblicher Lithium-Ionen-Akkus in 39 Versuchen einer Flamme aus und maßen die Gase. Alle sieben setzten Fluorwasserstoff frei, ein giftiges Gas, das mit Feuchtigkeit zu Säure wird. Wie viel, hing vom Typ ab: Der schlechteste gab bei gleicher Kapazität rund zehnmal so viel ab wie der beste."),
      blocks: [
        { type: "dumbbell", from: x("Lowest test", "Prova më e ulët", "Niedrigster Versuch"), to: x("Highest test", "Prova më e lartë", "Höchster Versuch"), min: 0, max: 200, rowH: 24, source: ["battery-larsson-2017"],
          label: x("Hydrogen fluoride released, milligrams per watt-hour of capacity (tests published in 2017)", "Fluorur hidrogjeni i lëshuar, miligramë për vat-orë kapacitet (prova të botuara në 2017)", "Freigesetzter Fluorwasserstoff, Milligramm je Wattstunde Kapazität (Versuche, veröffentlicht 2017)"),
          rows: [
            { k: x("Battery type B", "Bateria e llojit B", "Akku Typ B"), a: 150, an: x("150", "150", "150"), b: 198, bn: x("198", "198", "198"), alert: true },
            { k: x("Battery type C", "Bateria e llojit C", "Akku Typ C"), a: 43, an: x("43", "43", "43"), b: 160, bn: x("160", "160", "160") },
            { k: x("Battery type A", "Bateria e llojit A", "Akku Typ A"), a: 15, an: x("15", "15", "15"), b: 25, bn: x("25", "25", "25") },
            { k: x("Battery type D", "Bateria e llojit D", "Akku Typ D"), a: 12, an: x("12", "12", "12"), b: 24, bn: x("24", "24", "24") },
          ] },
        { type: "p", text: x(
          "Scaled up, the authors write, a 100 kWh battery, such as an electric car's, could release 2 to 20 kilograms. The danger is greatest in closed or half-closed rooms. Water mist made the gas come faster for a while but did not change the total significantly. Water remains the agent the German guide names, because it cools.",
          "Në shkallë të madhe, shkruajnë autorët, një bateri 100 kWh, si ajo e një makine elektrike, mund të lëshonte 2 deri 20 kilogramë. Rreziku është më i madh në mjedise të mbyllura ose gjysmë të mbyllura. Mjegulla e ujit e shpejtoi për pak kohë gazin, por nuk e ndryshoi ndjeshëm sasinë gjithsej. Uji mbetet mjeti që përmend udhëzuesi gjerman, sepse ftoh.",
          "Hochgerechnet, schreiben die Autoren, könnte ein Akku mit 100 kWh, etwa der eines Elektroautos, 2 bis 20 Kilogramm freisetzen. Am größten ist die Gefahr in geschlossenen oder halb geschlossenen Räumen. Wassernebel ließ das Gas kurz schneller austreten, änderte die Gesamtmenge aber nicht signifikant. Wasser bleibt das Mittel, das die DGUV nennt, weil es kühlt.") },
      ],
      note: x(
        "Larsson et al. (2017), table 2, the four types tested more than once; types E, F and G gave 52, 55 and 15 in one test each. Batteries were heated from outside by a gas burner in a laboratory. A correction of 2018 changes one toxicity value that is not used here.",
        "Larsson et al. (2017), tabela 2, katër llojet e provuara më shumë se një herë; llojet E, F dhe G dhanë 52, 55 dhe 15 në nga një provë. Bateritë u ngrohën nga jashtë me një djegës gazi në laborator. Një korrigjim i 2018 ndryshon një vlerë toksiciteti që nuk përdoret këtu.",
        "Larsson et al. (2017), Tabelle 2, die vier mehrfach geprüften Typen; die Typen E, F und G ergaben 52, 55 und 15 in je einem Versuch. Die Akkus wurden im Labor von außen mit einem Gasbrenner erhitzt. Eine Korrektur von 2018 ändert einen Toxizitätswert, der hier nicht vorkommt."),
      source: ["battery-larsson-2017", "battery-dguv-205041"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Count them", "Numëroji", "Einmal"), x("once", "një herë", "zählen")],
      lead: x(
        "There is no fire statistic for your building, and waiting for one is the wrong plan. What can be counted is the exposure: how many batteries there are, where they charge, and what lies next to them. One walk through the building, with the evening shift too, gives five numbers that can go down.",
        "Për ndërtesën tënde nuk ka statistikë zjarresh, dhe të presësh një të tillë është plani i gabuar. Ajo që numërohet është ekspozimi: sa bateri ka, ku karikohen dhe çfarë ka pranë tyre. Një shëtitje nëpër ndërtesë, edhe me turnin e mbrëmjes, jep pesë numra që mund të ulen.",
        "Für Ihr Gebäude gibt es keine Brandstatistik, und auf eine zu warten ist der falsche Plan. Zählen lässt sich die Exposition: wie viele Akkus es gibt, wo sie laden und was daneben liegt. Ein Rundgang, auch mit der Spätschicht, ergibt fünf Zahlen, die sinken können."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Charging points", "Pikat e karikimit", "Ladestellen"), p: x("how many, and how many are in an escape route or beside cardboard", "sa janë, dhe sa janë në rrugë evakuimi ose pranë kartonit", "wie viele, und wie viele davon in Fluchtwegen oder neben Karton") },
          { h: x("Charging unwatched", "Karikim pa mbikëqyrje", "Laden ohne Aufsicht"), p: x("at night with nobody there, no fire detector and no fire-separated room", "natën pa njeri, pa detektor zjarri dhe pa dhomë të ndarë nga zjarri", "nachts ohne Personal, ohne Brandmelder und ohne abgetrennten Raum") },
          { h: x("Wrong chargers", "Karikues të gabuar", "Falsche Ladegeräte"), p: x("not the one the maker names, damaged or covered", "jo ai që cakton prodhuesi, i dëmtuar ose i mbuluar", "nicht vom Hersteller vorgesehen, beschädigt oder abgedeckt") },
          { h: x("Batteries with signs", "Bateri me shenja", "Auffällige Akkus"), p: x("bent, swollen, discoloured, smelling, leaking or warm", "të shtrembëruara, të fryra, të çngjyrosura, me erë, me rrjedhje ose të ngrohta", "verformt, gewölbt, verfärbt, riechend, auslaufend oder warm") },
          { h: x("Large quantities", "Sasi të mëdha", "Größere Mengen"), p: x("kept 2.5 m from other goods or in a fire-separated area; insurer told", "2,5 m larg mallrave të tjera ose në zonë të ndarë nga zjarri; siguruesi i njoftuar", "2,5 m Abstand zu anderen Gütern oder abgetrennter Bereich; Versicherer informiert") },
        ] },
        { type: "callout", reading: true, text: x(
          "Reported drops should go up at first. A month without one does not mean that nothing fell.",
          "Raportimet për bateri të rëna në fillim duhet të shtohen. Një muaj pa asnjë nuk do të thotë se nuk ra asgjë.",
          "Gemeldete Stürze sollten zunächst zunehmen. Ein Monat ohne Meldung heißt nicht, dass nichts heruntergefallen ist.") },
      ],
      note: x(
        "DGUV Information 205-041 (2024): 4.3 for the signs, 4.4 for charging, 6.5 for the distance and the insurer. Where larger quantities are regularly handled, the area counts in Germany as one with increased fire risk under ASR A2.2. The five counts are the editors' list; it has not been tested.",
        "DGUV Information 205-041 (2024): 4.3 për shenjat, 4.4 për karikimin, 6.5 për distancën dhe siguruesin. Ku trajtohen rregullisht sasi më të mëdha, zona quhet në Gjermani me rrezik të shtuar zjarri sipas ASR A2.2. Pesë numërimet janë listë e redaksisë; nuk është provuar.",
        "DGUV Information 205-041 (2024): 4.3 zu den Anzeichen, 4.4 zum Laden, 6.5 zu Abstand und Versicherer. Wo regelmäßig größere Mengen gehandhabt werden, gilt der Bereich als Arbeitsstätte mit erhöhter Brandgefährdung nach ASR A2.2. Die fünf Zählungen sind eine Liste der Redaktion; sie ist nicht geprüft."),
      source: ["battery-dguv-205041"],
    },
    {
      id: "tool", tool: "/tools/risk-assessment/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The battery check", "Kontrolli i baterive", "Der Akkucheck"), x("for one area", "për një zonë", "für einen Bereich")],
      lead: x(
        "Risk Assessment has a group for fire and explosion hazards, with lithium-ion batteries in scanners and e-bikes charged indoors among its examples. Each hazard is rated by likelihood and severity; the measures follow the STOP order, each with an owner, a due date and a check that it works. Fill in the form on the walk, then enter it.",
        "Risk Assessment ka një grup për rreziqet e zjarrit dhe shpërthimit, me bateritë litium-jon te skanerët dhe biçikletat elektrike që karikohen brenda si shembuj. Çdo rrezik vlerësohet sipas gjasave dhe rëndësisë; masat ndjekin radhën STOP, secila me përgjegjës, afat dhe kontroll nëse funksionon. Plotëso formularin gjatë shëtitjes, pastaj hidhe te mjeti.",
        "Risk Assessment hat eine Gruppe für Brand- und Explosionsgefährdungen, mit Lithium-Ionen-Akkus in Scannern und drinnen geladenen E-Bikes als Beispielen. Jede Gefährdung wird nach Wahrscheinlichkeit und Schwere bewertet; die Maßnahmen folgen der STOP-Reihenfolge, mit Verantwortlichen, Termin und Wirksamkeitsprüfung. Das Formular beim Rundgang ausfüllen, dann eintragen."),
      blocks: [
        { type: "form", items: [
          { h: x("Area and batteries", "Zona dhe bateritë", "Bereich und Akkus"), hint: x("devices, number, private ones too", "pajisjet, numri, edhe ato private", "Geräte, Anzahl, auch private") },
          { h: x("Charging place", "Vendi i karikimit", "Ladeplatz"), hint: x("dry, base that cannot burn, nothing flammable near, watched or detected", "i thatë, bazë që nuk digjet, asgjë djegëse pranë, me mbikëqyrje ose detektor", "trocken, nicht brennbare Unterlage, nichts Brennbares, Aufsicht oder Melder") },
          { h: x("Quarantine place", "Vendi i veçuar", "Quarantäneplatz"), hint: x("where a fire could not spread; who may take a battery there", "ku zjarri nuk do të përhapej; kush e çon baterinë atje", "wo sich ein Brand nicht ausbreitet; wer einen Akku dorthin bringt") },
          { h: x("If it smokes", "Nëse nxjerr tym", "Wenn es raucht"), hint: x("alarm, everyone out, fire brigade; nobody stays to fight it", "alarmi, të gjithë jashtë, zjarrfikësit; askush nuk rri ta shuajë", "Alarm, alle hinaus, Feuerwehr; niemand bleibt zum Löschen") },
          { h: x("Collection and disposal", "Grumbullimi dhe heqja", "Sammeln und Entsorgen"), hint: x("closed box, poles taped, not in an escape route; who empties it", "kuti e mbyllur, polet me ngjitës, jo në rrugë evakuimi; kush e zbraz", "geschlossene Box, Pole abgeklebt, nicht im Fluchtweg; wer sie leert") },
          { h: x("Measure and owner", "Masa dhe përgjegjësi", "Maßnahme und Verantwortlich"), hint: x("what changes, who, by when, checked how", "çfarë ndryshon, kush, deri kur, si kontrollohet", "was sich ändert, wer, bis wann, wie geprüft") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, not tested. DGUV Information 205-041 (2024) calls fighting such a fire with an extinguisher “extremely critical” for the staff's own safety; leaving it to the fire brigade is the editors' conclusion. Follow your fire safety plan. Leaving a building is in No. 160. Not legal advice.",
        "Formulari është propozim i redaksisë, i paprovuar. DGUV Information 205-041 (2024) e quan „jashtëzakonisht kritike“ për sigurinë e vetë punonjësve shuarjen e një zjarri të tillë me fikëse; t'ua lësh zjarrfikësve është përfundim i redaksisë. Ndiq planin tënd të mbrojtjes nga zjarri. Largimi nga ndërtesa është te Nr. 160. Nuk është këshillë ligjore.",
        "Das Formular ist ein Vorschlag der Redaktion, nicht geprüft. DGUV Information 205-041 (2024) nennt das Löschen mit Feuerlöschern für den Schutz der Beschäftigten „äußerst kritisch“; es der Feuerwehr zu überlassen, ist die Folgerung der Redaktion. Maßgeblich ist Ihre Brandschutzordnung. Die Räumung steht in Nr. 160. Keine Rechtsberatung."),
      source: ["battery-dguv-205041"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
