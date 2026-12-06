// Management Review, No. 120: The cold chain, temperature as a process: where chilled food warms along the chain, how
// a label and a logger record it, and what EU law asks. Block: Operations. Facts and their sources:
// docs/revista/management-review-nr-120.md. Albrecht et al. (2020, PubMed Central), Stefanou et al. (2023, Europe PMC
// full text) and Giarratana et al. (2022, Europe PMC full text) were read in full; Regulation (EC) No 852/2004 and
// Regulation (EC) No 37/2005 were read in full in the versions as adopted (legislation.gov.uk), Directive 89/108/EEC in
// the EU's consolidated text of 1 July 2013. Mercier et al. (2017) did not open (Wiley returned a robot check) and is not
// used. Variation and control charts are No. 25, FMEA No. 28, the second check No. 95: not repeated.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 120,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The cold chain:", "Zinxhiri i ftohtë:", "Die Kühlkette:"), x("temperature as a process", "temperatura si proces", "Temperatur als Prozess")],
  sub: x(
    "Boxes of poultry logged from plant to butcher, 77 fridges at home, where the chain breaks and what the law allows, a label that keeps time, what to record, and a log for every break.",
    "Kuti me mish pule të regjistruara nga fabrika te kasapi, 77 frigoriferë në shtëpi, ku këputet zinxhiri dhe çfarë lejon ligji, një etiketë që mban kohën, çfarë regjistrohet, dhe një regjistër për çdo këputje.",
    "Geflügelkisten vom Werk bis zur Metzgerei protokolliert, 77 Kühlschränke zu Hause, wo die Kette reißt und was das Recht erlaubt, ein Etikett, das die Zeit mitzählt, was aufzuzeichnen ist, und ein Protokoll für jeden Bruch."),
  seo: x(
    "The cold chain as a process: logged poultry boxes, home fridges above 5 °C, EU rules on temperature control, time-temperature labels, and a log for breaks.",
    "Zinxhiri i ftohtë si proces: kuti pule të regjistruara, frigoriferë mbi 5 °C, rregullat e BE-së për temperaturën, etiketat kohë-temperaturë dhe një regjistër.",
    "Die Kühlkette als Prozess: protokollierte Geflügelkisten, Kühlschränke über 5 °C, EU-Regeln zur Temperatur, Zeit-Temperatur-Etiketten und ein Protokoll."),
  feature: x(
    "A cold chain is not a temperature but a history. In a German poultry chain, boxes on the same trucks saw −1 to +12 °C, and their position decided how fast they aged. In 77 Polish homes, half the fridges averaged above 5 °C. Issue 120 shows where the chain breaks and what EU law allows, how a time-temperature label tracked the boxes and where it erred, what must be recorded and kept, and ends with a log for every break.",
    "Zinxhiri i ftohtë nuk është një temperaturë, por një histori. Në një zinxhir gjerman me mish pule, kutitë në të njëjtat kamionë panë nga −1 deri +12 °C, dhe vendi i tyre vendosi sa shpejt plaken. Në 77 shtëpi polake, gjysma e frigoriferëve kishin mesatare mbi 5 °C. Numri 120 tregon ku këputet zinxhiri dhe çfarë lejon ligji i BE-së, si i ndoqi kutitë një etiketë kohë-temperaturë dhe ku gaboi, çfarë duhet regjistruar dhe ruajtur, dhe mbyllet me një regjistër për çdo këputje.",
    "Eine Kühlkette ist keine Temperatur, sondern eine Geschichte. In einer deutschen Geflügelkette erlebten Kisten auf denselben Lkw −1 bis +12 °C, und ihr Platz entschied, wie schnell sie alterten. In 77 polnischen Haushalten lag die Hälfte der Kühlschränke im Mittel über 5 °C. Ausgabe 120 zeigt, wo die Kette reißt und was das EU-Recht erlaubt, wie ein Zeit-Temperatur-Etikett die Kisten verfolgte und wo es irrte, was aufzuzeichnen und aufzubewahren ist, und endet mit einem Protokoll für jeden Bruch."),
  figure: { n: pc(49), by: "Stefanou et al., 2023", t: x(
    "of 77 home fridges in Łódź had a mean temperature above 5 °C over 24 hours in 2022; 3.9% were above 10 °C.",
    "e 77 frigoriferëve në shtëpi në Łódź kishin temperaturë mesatare mbi 5 °C në 24 orë, më 2022; 3,9% ishin mbi 10 °C.",
    "von 77 Kühlschränken in Haushalten in Łódź lagen 2022 über 24 Stunden im Mittel über 5 °C; 3,9 % über 10 °C.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Eight boxes, one chain", "Tetë kuti, një zinxhir", "Acht Kisten, eine Kette") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("A label that keeps time", "Një etiketë që mban kohën", "Ein Etikett, das die Zeit mitzählt") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The temperature break log", "Regjistri i këputjeve të temperaturës", "Das Protokoll für Temperaturbrüche") },
  ],
  sources: ["coldchain-albrecht-2020", "coldchain-stefanou-2023", "coldchain-giarratana-2022", "coldchain-reg-852-2004", "coldchain-dir-89-108", "coldchain-reg-37-2005"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A delivery note says “chilled”, a cabinet shows 4 °C, and each link checks its own reading. The food, meanwhile, carries the sum of every hour it spent too warm, on the dock, in the truck, in a shopping bag. This issue treats temperature as a process along the chain, not a figure at one point.",
        "Fletëdërgesa thotë “i ftohur”, vitrina tregon 4 °C, dhe çdo hallkë kontrollon leximin e vet. Ushqimi, ndërkohë, mbart shumën e çdo ore që kaloi shumë ngrohtë, në rampë, në kamion, në një qese pazari. Ky numër e trajton temperaturën si proces përgjatë zinxhirit, jo si shifër në një pikë.",
        "Der Lieferschein sagt „gekühlt“, die Vitrine zeigt 4 °C, und jedes Glied prüft seinen eigenen Wert. Das Lebensmittel trägt derweil die Summe jeder Stunde, die es zu warm war, an der Rampe, im Lkw, in der Einkaufstasche. Diese Ausgabe behandelt Temperatur als Prozess entlang der Kette, nicht als Zahl an einem Punkt."),
      body: x(
        "In a poultry chain, boxes logged every five minutes saw −1 to +12 °C, and their place in the truck mattered. In 77 homes, half the fridges averaged above 5 °C. EU law forbids breaking the cold chain but allows short periods outside control; it sets −18 °C for frozen food and no number for chilled. A label that changes colour tracked the boxes well, but trusted the meat too much once. A log for every break closes the issue.",
        "Në një zinxhir me mish pule, kutitë e regjistruara çdo pesë minuta panë nga −1 deri +12 °C, dhe vendi i tyre në kamion kishte rëndësi. Në 77 shtëpi, gjysma e frigoriferëve kishin mesatare mbi 5 °C. Ligji i BE-së e ndalon këputjen e zinxhirit, por lejon periudha të shkurtra jashtë kontrollit; vendos −18 °C për ushqimin e ngrirë dhe asnjë numër për të ftohurin. Një etiketë që ndryshon ngjyrë i ndoqi mirë kutitë, por një herë i besoi shumë mishit. Një regjistër për çdo këputje e mbyll numrin.",
        "In einer Geflügelkette erlebten alle fünf Minuten protokollierte Kisten −1 bis +12 °C, und ihr Platz im Lkw zählte. In 77 Haushalten lag die Hälfte der Kühlschränke im Mittel über 5 °C. Das EU-Recht verbietet, die Kühlkette zu unterbrechen, erlaubt aber kurze Zeiten ohne Kontrolle; es setzt −18 °C für Tiefkühlware und keine Zahl für Gekühltes. Ein Etikett, das die Farbe wechselt, verfolgte die Kisten gut, traute dem Fleisch aber einmal zu viel zu. Ein Protokoll für jeden Bruch schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Eight boxes,", "Tetë kuti,", "Acht Kisten,"), x("one chain", "një zinxhir", "eine Kette")],
      lead: x(
        "Antonia Albrecht and colleagues at the University of Bonn sent eight boxes of fresh chicken fillet, 5 kg each, through a German poultry chain over four weeks: producer, transport, wholesaler, transport, butcher. Loggers on every side of each box recorded the temperature every five minutes.",
        "Antonia Albrecht dhe kolegët në Universitetin e Bonit dërguan tetë kuti me fileto pule të freskët, nga 5 kg secila, nëpër një zinxhir gjerman me mish pule gjatë katër javëve: prodhuesi, transporti, shitësi me shumicë, transporti, kasapi. Regjistruesit në çdo anë të çdo kutie e shënonin temperaturën çdo pesë minuta.",
        "Antonia Albrecht und Kollegen von der Universität Bonn schickten über vier Wochen acht Kisten mit frischem Hähnchenfilet, je 5 kg, durch eine deutsche Geflügelkette: Erzeuger, Transport, Großhandel, Transport, Metzgerei. Logger an jeder Seite jeder Kiste zeichneten alle fünf Minuten die Temperatur auf."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("−1 to +12 °C", "−1 deri +12 °C", "−1 bis +12 °C"), t: x("the range at the boxes during the chain, with peaks between +5 and +15 °C", "gama te kutitë gjatë zinxhirit, me maja nga +5 deri +15 °C", "die Spanne an den Kisten in der Kette, mit Spitzen zwischen +5 und +15 °C") },
          { n: x("174–192 h", "174–192 orë", "174–192 h"), t: x("the life the labels gave the boxes, depending on where they sat", "jeta që u dhanë etiketat kutive, sipas vendit ku ishin", "die Haltbarkeit, die die Etiketten den Kisten gaben, je nach Platz") },
        ] },
        { type: "p", text: x(
          "The boxes held the same product and travelled the same route. What differed was their place on the pallet and in the truck: the cooling ran in cycles, and the air reached some boxes more than others. Each box's mean stayed between 2.6 and 3.8 °C; the short spells above it still shortened its life.",
          "Kutitë mbanin të njëjtin produkt dhe bënë të njëjtën rrugë. Ndryshonte vendi i tyre në paletë dhe në kamion: ftohja punonte me cikle, dhe ajri arrinte te disa kuti më shumë se te të tjerat. Mesatarja e çdo kutie mbeti nga 2,6 deri 3,8 °C; periudhat e shkurtra mbi të prapë ia shkurtuan jetën.",
          "Die Kisten enthielten dasselbe Produkt und fuhren dieselbe Route. Anders war ihr Platz auf der Palette und im Lkw: Die Kühlung lief in Zyklen, und die Luft erreichte manche Kisten mehr als andere. Der Mittelwert jeder Kiste blieb zwischen 2,6 und 3,8 °C; die kurzen Phasen darüber verkürzten ihre Haltbarkeit trotzdem.") },
        { type: "callout", reading: true, text: x(
          "One reading per shipment hides the box by the door. Temperature belongs to a position and a time, not to a delivery.",
          "Një lexim për çdo dërgesë fsheh kutinë pranë derës. Temperatura i përket një vendi dhe një kohe, jo një dërgese.",
          "Ein Messwert je Sendung verbirgt die Kiste an der Tür. Temperatur gehört zu einem Platz und einer Zeit, nicht zu einer Lieferung.") },
      ],
      note: x(
        "Albrecht et al. (2020), Journal of Packaging Technology and Research; one chain, eight boxes, a pilot partly funded by EU projects. After the butcher the boxes were kept at 4 °C in a laboratory. The authors note that control usually stops at each company's gate, so weak points between them stay unseen.",
        "Albrecht et al. (2020), Journal of Packaging Technology and Research; një zinxhir, tetë kuti, një provë pilot e financuar pjesërisht nga projekte të BE-së. Pas kasapit kutitë u mbajtën në 4 °C në laborator. Autorët shënojnë se kontrolli zakonisht ndalet te porta e secilës kompani, prandaj pikat e dobëta mes tyre mbeten të padukshme.",
        "Albrecht et al. (2020), Journal of Packaging Technology and Research; eine Kette, acht Kisten, ein Pilot, teils aus EU-Projekten finanziert. Nach der Metzgerei lagerten die Kisten bei 4 °C im Labor. Die Autoren merken an, dass die Kontrolle meist am Tor jedes Unternehmens endet, Schwachstellen dazwischen also unentdeckt bleiben."),
      source: ["coldchain-albrecht-2020"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The last link:", "Hallka e fundit:", "Das letzte Glied:"), x("the fridge at home", "frigoriferi në shtëpi", "der Kühlschrank zu Hause")],
      lead: x(
        "In 2022 Constantine-Richard Stefanou and colleagues gave 77 households in Łódź a logger for the middle shelf of their fridge. It recorded every five minutes for 24 hours, with the settings left as they were. The mean of all fridges was 5.1 °C; single fridges ranged from −1.2 to 15.2 °C.",
        "Më 2022 Constantine-Richard Stefanou dhe kolegët u dhanë 77 familjeve në Łódź një regjistrues për raftin e mesit të frigoriferit. Ai shënoi çdo pesë minuta për 24 orë, me cilësimet siç ishin. Mesatarja e të gjithë frigoriferëve ishte 5,1 °C; frigoriferët një nga një shkonin nga −1,2 deri 15,2 °C.",
        "2022 gaben Constantine-Richard Stefanou und Kollegen 77 Haushalten in Łódź einen Logger für das mittlere Fach ihres Kühlschranks. Er maß 24 Stunden lang alle fünf Minuten, bei unveränderter Einstellung. Der Mittelwert aller Geräte lag bei 5,1 °C; einzelne Kühlschränke reichten von −1,2 bis 15,2 °C."),
      blocks: [
        { type: "columns", max: 30, height: 104, source: ["coldchain-stefanou-2023"],
          label: x("Home fridges by mean temperature over 24 hours, °C, number of 77 (Łódź, 2022)", "Frigoriferët në shtëpi sipas temperaturës mesatare në 24 orë, °C, numri nga 77 (Łódź, 2022)", "Kühlschränke im Haushalt nach mittlerer Temperatur über 24 Stunden, °C, Anzahl von 77 (Łódź, 2022)"),
          items: [
            { k: x("< 0", "< 0", "< 0"), v: 5, n: "5" },
            { k: x("0–2", "0–2", "0–2"), v: 4, n: "4" },
            { k: x("2–4", "2–4", "2–4"), v: 15, n: "15" },
            { k: x("4–6", "4–6", "4–6"), v: 26, n: "26" },
            { k: x("6–8", "6–8", "6–8"), v: 20, n: "20", alert: true },
            { k: x("8–10", "8–10", "8–10"), v: 4, n: "4", alert: true },
            { k: x("10 +", "10 +", "10 +"), v: 3, n: "3", alert: true },
          ] },
        { type: "p", text: x(
          "Half the fridges, 49.35%, averaged above 5 °C, the limit the authors cite from EFSA; 3.9% were above 10 °C. Within one fridge, the temperature swung with each cooling cycle, by 0.3 to 3.7 °C as a standard deviation.",
          "Gjysma e frigoriferëve, 49,35%, kishin mesatare mbi 5 °C, kufirin që autorët e citojnë nga EFSA; 3,9% ishin mbi 10 °C. Brenda një frigoriferi, temperatura lëkundej me çdo cikël ftohjeje, me devijim standard nga 0,3 deri 3,7 °C.",
          "Die Hälfte der Kühlschränke, 49,35 %, lag im Mittel über 5 °C, der Grenze, die die Autoren von der EFSA zitieren; 3,9 % über 10 °C. Innerhalb eines Geräts schwankte die Temperatur mit jedem Kühlzyklus, mit einer Standardabweichung von 0,3 bis 3,7 °C.") },
        { type: "callout", reading: true, text: x(
          "A use-by date assumes a fridge. Half the fridges in this sample were warmer than the one it assumes.",
          "Data “përdoret deri më” supozon një frigorifer. Gjysma e frigoriferëve në këtë mostër ishin më të ngrohtë se ai që supozon.",
          "Ein Verbrauchsdatum setzt einen Kühlschrank voraus. Die Hälfte der Geräte in dieser Stichprobe war wärmer als der vorausgesetzte.") },
      ],
      note: x(
        "Stefanou et al. (2023), International Journal of Environmental Research and Public Health; one city, January to July 2022, one day per fridge, room temperature not recorded. A sentence in the discussion gives 88.31% above 4 °C, which the table does not support; the editors use the table.",
        "Stefanou et al. (2023), International Journal of Environmental Research and Public Health; një qytet, janar–korrik 2022, një ditë për çdo frigorifer, temperatura e dhomës nuk u regjistrua. Një fjali në diskutim jep 88,31% mbi 4 °C, që tabela nuk e mbështet; redaksia përdor tabelën.",
        "Stefanou et al. (2023), International Journal of Environmental Research and Public Health; eine Stadt, Januar bis Juli 2022, ein Tag je Gerät, Raumtemperatur nicht erfasst. Ein Satz der Diskussion nennt 88,31 % über 4 °C, was die Tabelle nicht stützt; die Redaktion folgt der Tabelle."),
      source: ["coldchain-stefanou-2023"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Where the chain", "Ku këputet", "Wo die Kette"), x("breaks", "zinxhiri", "reißt")],
      lead: x(
        "EU hygiene law says the cold chain is not to be interrupted, then allows limited periods outside temperature control for handling in preparation, transport, storage, display and service, provided they do not put health at risk. The handovers are where those periods happen.",
        "Ligji i BE-së për higjienën thotë se zinxhiri i ftohtë nuk duhet ndërprerë, pastaj lejon periudha të kufizuara jashtë kontrollit të temperaturës për trajtimin gjatë përgatitjes, transportit, ruajtjes, ekspozimit dhe shërbimit, me kusht që të mos rrezikojnë shëndetin. Kalimet nga një hallkë te tjetra janë aty ku ndodhin këto periudha.",
        "Das EU-Hygienerecht sagt, die Kühlkette darf nicht unterbrochen werden, und erlaubt dann begrenzte Zeiten ohne Temperaturkontrolle für die Handhabung bei Zubereitung, Beförderung, Lagerung, Präsentation und Abgabe, sofern sie die Gesundheit nicht gefährden. An den Übergaben entstehen diese Zeiten."),
      blocks: [
        { type: "chain", items: [
          { h: x("Cooling", "Ftohja", "Abkühlen"), p: x("after cooking or preparing, as fast as possible", "pas gatimit ose përgatitjes, sa më shpejt", "nach dem Garen oder Zubereiten, so schnell wie möglich") },
          { h: x("Dock and loading", "Rampa dhe ngarkimi", "Rampe und Beladen"), p: x("the period outside control: how long, how warm", "periudha jashtë kontrollit: sa gjatë, sa ngrohtë", "die Zeit ohne Kontrolle: wie lange, wie warm") },
          { h: x("Transport", "Transporti", "Transport"), p: x("able to hold and show the temperature; frozen at −18 °C, brief rises of 3 °C", "në gjendje ta mbajë dhe ta tregojë temperaturën; i ngrirë në −18 °C, ngritje të shkurtra 3 °C", "kann die Temperatur halten und anzeigen; Tiefkühlware −18 °C, kurz 3 °C mehr") },
          { h: x("Store and display", "Magazina dhe vitrina", "Lager und Vitrine"), p: x("monitored, recorded where needed; frozen cabinets 3 °C over, up to 6 if a state allows", "e monitoruar, e regjistruar kur duhet; vitrinat e ngrira 3 °C mbi, deri 6 nëse shteti lejon", "überwacht, wo nötig aufgezeichnet; Tiefkühlvitrinen 3 °C darüber, bis 6, wenn ein Staat es erlaubt") },
          { h: x("Bag and home", "Qesja dhe shtëpia", "Tasche und Zuhause"), p: x("outside the law's reach, and the weakest links", "jashtë dorës së ligjit, dhe hallkat më të dobëta", "außerhalb des Rechts, und die schwächsten Glieder") },
        ] },
        { type: "p", text: x(
          "The hygiene regulation gives no number for chilled food: each business sets its critical limits in its own HACCP plan. A European project of 2010–2014, as Filippo Giarratana and colleagues summarise it, found the trip home after shopping and the household fridge the most sensitive links, with display cabinets better than in the past.",
          "Rregullorja e higjienës nuk jep asnjë numër për ushqimin e ftohur: çdo biznes i vendos kufijtë kritikë në planin e vet HACCP. Një projekt evropian i viteve 2010–2014, siç e përmbledhin Filippo Giarratana dhe kolegët, gjeti se rruga për në shtëpi pas pazarit dhe frigoriferi i shtëpisë janë hallkat më të ndjeshme, ndërsa vitrinat janë më mirë se më parë.",
          "Die Hygieneverordnung nennt keine Zahl für gekühlte Lebensmittel: Jeder Betrieb legt seine kritischen Grenzwerte im eigenen HACCP-Plan fest. Ein europäisches Projekt von 2010–2014 fand, wie Filippo Giarratana und Kollegen es zusammenfassen, den Heimweg nach dem Einkauf und den Haushaltskühlschrank als empfindlichste Glieder, die Vitrinen besser als früher.") },
      ],
      note: x(
        "Regulation (EC) No 852/2004, Article 5 and Annex II, chapters I, IV and IX, as adopted; Directive 89/108/EEC, Article 5, for quick-frozen food. Product limits for food of animal origin are in Regulation 853/2004, which the editors did not read. The project (FRISBEE) is cited from Giarratana et al. (2022). FMEA is in No. 28.",
        "Rregullorja (KE) nr. 852/2004, neni 5 dhe shtojca II, kapitujt I, IV dhe IX, siç u miratua; Direktiva 89/108/KEE, neni 5, për ushqimin e ngrirë shpejt. Kufijtë për ushqimet me origjinë shtazore janë te Rregullorja 853/2004, që redaksia nuk e lexoi. Projekti (FRISBEE) citohet nga Giarratana et al. (2022). FMEA është te Nr. 28.",
        "Verordnung (EG) Nr. 852/2004, Artikel 5 und Anhang II, Kapitel I, IV und IX, in der erlassenen Fassung; Richtlinie 89/108/EWG, Artikel 5, für Tiefkühlware. Produktgrenzen für Lebensmittel tierischen Ursprungs stehen in der Verordnung 853/2004, die die Redaktion nicht gelesen hat. Das Projekt (FRISBEE) ist nach Giarratana et al. (2022) zitiert. FMEA steht in Nr. 28."),
      source: ["coldchain-reg-852-2004", "coldchain-dir-89-108", "coldchain-giarratana-2022"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("A label", "Një etiketë", "Ein Etikett,"), x("that keeps time", "që mban kohën", "das die Zeit mitzählt")],
      lead: x(
        "On the same boxes the Bonn team stuck 480 time-temperature indicators: labels charged blue with ultraviolet light that fade to white, faster when warm. Matched to the meat's shelf life, a label's colour tells how much life is left, without reading a logger.",
        "Në të njëjtat kuti ekipi i Bonit ngjiti 480 tregues kohë-temperaturë: etiketa të ngarkuara blu me dritë ultravjollcë që zbehen drejt së bardhës, më shpejt kur është ngrohtë. E përshtatur me jetëgjatësinë e mishit, ngjyra e etiketës tregon sa jetë ka mbetur, pa lexuar një regjistrues.",
        "Auf dieselben Kisten klebte das Bonner Team 480 Zeit-Temperatur-Indikatoren: Etiketten, mit UV-Licht blau aufgeladen, die zu Weiß verblassen, schneller bei Wärme. Auf die Haltbarkeit des Fleischs abgestimmt, zeigt die Farbe, wie viel Zeit bleibt, ohne einen Logger auszulesen."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("6 of 8", "6 nga 8", "6 von 8"), t: x("boxes where label and bacteria agreed within 24 hours, the margin the authors accept", "kuti ku etiketa dhe bakteret përputheshin brenda 24 orëve, diferenca që pranojnë autorët", "Kisten, bei denen Etikett und Bakterien innerhalb von 24 Stunden übereinstimmten, der akzeptierte Spielraum") },
          { n: x("+44 h", "+44 orë", "+44 h"), t: x("the label's overestimate for one box whose meat started with more bacteria", "mbivlerësimi i etiketës për një kuti, mishi i së cilës nisi me më shumë baktere", "die Überschätzung des Etiketts bei einer Kiste, deren Fleisch mit mehr Bakterien startete") },
        ] },
        { type: "p", text: x(
          "The labels followed the logged temperature closely. Against the spoilage bacteria counted in the meat, they tended to give slightly too much life, which the authors call a risk to quality and safety and answer with a safety margin. Their software turns a reading into green, yellow or red and suggests selling the shortest remaining life first, not the oldest stock.",
          "Etiketat e ndoqën nga afër temperaturën e regjistruar. Kundrejt baktereve të prishjes të numëruara në mish, prireshin t'i jepnin pak më shumë jetë, që autorët e quajnë rrezik për cilësinë dhe sigurinë dhe e përballojnë me një diferencë sigurie. Programi i tyre e kthen një lexim në jeshile, të verdhë ose të kuqe dhe sugjeron të shitet i pari ai me jetën më të shkurtër të mbetur, jo stoku më i vjetër.",
          "Die Etiketten folgten der protokollierten Temperatur eng. Gegenüber den im Fleisch gezählten Verderbsbakterien gaben sie eher etwas zu viel Haltbarkeit an, was die Autoren ein Risiko für Qualität und Sicherheit nennen und mit einem Sicherheitsabstand beantworten. Ihre Software macht aus einem Wert Grün, Gelb oder Rot und schlägt vor, die kürzeste Resthaltbarkeit zuerst zu verkaufen, nicht den ältesten Bestand.") },
        { type: "callout", reading: true, text: x(
          "A label adds up time and temperature. It cannot know how clean the meat was when the clock started.",
          "Një etiketë mbledh kohën dhe temperaturën. Nuk mund ta dijë sa e pastër ishte mishi kur nisi ora.",
          "Ein Etikett summiert Zeit und Temperatur. Es kann nicht wissen, wie sauber das Fleisch war, als die Uhr anlief.") },
      ],
      note: x(
        "Albrecht et al. (2020), table 2; shelf life of labels at the bottom of each box against Pseudomonas counts; the count of six is the editors', from the table. The labels were one commercial type; the study was a pilot in one chain.",
        "Albrecht et al. (2020), tabela 2; jetëgjatësia e etiketave në fund të çdo kutie kundrejt numrit të Pseudomonas; numërimi i gjashtë kutive është i redaksisë, nga tabela. Etiketat ishin të një lloji tregtar; studimi ishte provë pilot në një zinxhir.",
        "Albrecht et al. (2020), Tabelle 2; Haltbarkeit der Etiketten am Kistenboden gegen Pseudomonas-Zahlen; die Zählung von sechs stammt von der Redaktion, aus der Tabelle. Die Etiketten waren ein handelsüblicher Typ; die Studie war ein Pilot in einer Kette."),
      source: ["coldchain-albrecht-2020"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("What to record,", "Çfarë regjistrohet,", "Was aufzuzeichnen ist,"), x("and how to read it", "dhe si lexohet", "und wie man es liest")],
      lead: x(
        "For frozen food, EU law spells out the measuring. Transport, warehouses and stores need recording instruments for the air temperature at frequent, regular intervals, to European standards, and the records are dated and kept for at least a year.",
        "Për ushqimin e ngrirë, ligji i BE-së e përcakton matjen. Transporti, magazinat dhe depot duhet të kenë instrumente regjistruese për temperaturën e ajrit në intervale të shpeshta dhe të rregullta, sipas standardeve evropiane, dhe regjistrimet datohen dhe ruhen të paktën një vit.",
        "Für Tiefkühlware regelt das EU-Recht die Messung genau. Transport, Lager und Kühlräume brauchen Messgeräte, die die Lufttemperatur in häufigen, regelmäßigen Abständen nach europäischen Normen aufzeichnen; die Aufzeichnungen werden datiert und mindestens ein Jahr aufbewahrt."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("The display cabinet", "Vitrina", "Die Vitrine"), p: x("at least one easily visible thermometer; open cabinets mark the load line and read the air return there", "të paktën një termometër që shihet lehtë; vitrinat e hapura shënojnë vijën e ngarkesës dhe matin aty ajrin që kthehet", "mindestens ein gut sichtbares Thermometer; offene Truhen markieren die Stapelgrenze und messen dort die Rückluft") },
          { h: x("The critical limit", "Kufiri kritik", "Der kritische Grenzwert"), p: x("set in the HACCP plan, monitored, with a corrective action decided in advance", "i vendosur në planin HACCP, i monitoruar, me një veprim korrigjues të vendosur paraprakisht", "im HACCP-Plan festgelegt, überwacht, mit vorab bestimmter Korrekturmaßnahme") },
          { h: x("The record", "Regjistrimi", "Die Aufzeichnung"), p: x("kept in proportion to the size of the business, and checked that it works", "i mbajtur në përpjesëtim me madhësinë e biznesit, dhe i kontrolluar që funksionon", "angemessen zur Größe des Betriebs geführt und darauf geprüft, dass es wirkt") },
          { h: x("The whole curve", "E gjithë kurba", "Die ganze Kurve"), p: x("the mean of a logged trace, not its peaks, predicted bacterial growth best", "mesatarja e një gjurme të regjistruar, jo majat e saj, e parashikoi më mirë rritjen e baktereve", "der Mittelwert einer Aufzeichnung, nicht ihre Spitzen, sagte das Bakterienwachstum am besten voraus") },
        ] },
        { type: "p", text: x(
          "Giarratana and colleagues logged eight transports, ten display cabinets in five large stores and fifteen home fridges, then modelled Listeria on the traces. The mean temperature reproduced the growth; the 75th and 95th percentiles, often used as a cautious single value, overstated it.",
          "Giarratana dhe kolegët regjistruan tetë transporte, dhjetë vitrina në pesë dyqane të mëdha dhe pesëmbëdhjetë frigoriferë shtëpie, pastaj modeluan Listerian mbi gjurmët. Temperatura mesatare e riprodhoi rritjen; përqindëshi i 75-të dhe i 95-të, të përdorur shpesh si vlerë e vetme e kujdesshme, e tepruan.",
          "Giarratana und Kollegen zeichneten acht Transporte, zehn Vitrinen in fünf großen Märkten und fünfzehn Haushaltskühlschränke auf und modellierten Listerien auf diesen Verläufen. Die mittlere Temperatur bildete das Wachstum ab; das 75. und 95. Perzentil, oft als vorsichtiger Einzelwert genutzt, überschätzten es.") },
      ],
      note: x(
        "Regulation (EC) No 37/2005, Articles 2–3 (EN 12830, 13485, 13486; stores under 10 m³ may be exempted); Regulation 852/2004, Article 5. Giarratana et al. (2022): few distribution cycles, one strain in broth. Control charts are in No. 25.",
        "Rregullorja (KE) nr. 37/2005, nenet 2–3 (EN 12830, 13485, 13486; depot nën 10 m³ mund të përjashtohen); Rregullorja 852/2004, neni 5. Giarratana et al. (2022): pak cikle shpërndarjeje, një shtam në lëng ushqyes. Kartat e kontrollit janë te Nr. 25.",
        "Verordnung (EG) Nr. 37/2005, Artikel 2–3 (EN 12830, 13485, 13486; Kühlräume unter 10 m³ können ausgenommen werden); Verordnung 852/2004, Artikel 5. Giarratana et al. (2022): wenige Verteilzyklen, ein Stamm in Nährlösung. Regelkarten stehen in Nr. 25."),
      source: ["coldchain-reg-37-2005", "coldchain-reg-852-2004", "coldchain-giarratana-2022"],
    },
    {
      id: "tool", tool: "/tools/damage-control/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The temperature", "Regjistri i këputjeve", "Das Protokoll für"), x("break log", "të temperaturës", "Temperaturbrüche")],
      lead: x(
        "One line for every reading outside the limit, filled in where it is found. Damage Control logs each damaged unit with the stage where it was found and its cause, and shows where losses cluster; a product lost to temperature goes in with its stage and the cause “Environment”.",
        "Një rresht për çdo lexim jashtë kufirit, i plotësuar aty ku gjendet. Damage Control regjistron çdo njësi të dëmtuar me fazën ku u gjet dhe shkakun, dhe tregon ku mblidhen humbjet; një produkt i humbur nga temperatura futet me fazën e vet dhe shkakun “Environment” (mjedisi).",
        "Eine Zeile für jeden Wert außerhalb der Grenze, ausgefüllt, wo er auffällt. Damage Control erfasst jede beschädigte Einheit mit der Stufe, auf der sie gefunden wurde, und der Ursache und zeigt, wo sich Verluste häufen; Ware, die an der Temperatur scheitert, kommt mit ihrer Stufe und der Ursache „Environment“ (Umgebung) hinein."),
      blocks: [
        { type: "form", items: [
          { h: x("Where", "Ku", "Wo"), hint: x("stage: receiving, storage, picking, loading, transport, handover", "faza: pranimi, ruajtja, mbledhja, ngarkimi, transporti, dorëzimi", "Stufe: Wareneingang, Lager, Kommissionierung, Beladung, Transport, Übergabe") },
          { h: x("The reading", "Leximi", "Der Wert"), hint: x("°C, product or air, which instrument, what time", "°C, produkti apo ajri, cili instrument, në çfarë ore", "°C, Ware oder Luft, welches Gerät, welche Uhrzeit") },
          { h: x("How long", "Sa gjatë", "Wie lange"), hint: x("minutes outside control: on the dock, doors open, in the queue", "minuta jashtë kontrollit: në rampë, me dyer hapur, në radhë", "Minuten ohne Kontrolle: an der Rampe, Türen offen, in der Warteschlange") },
          { h: x("Position", "Vendi", "Platz"), hint: x("where on the pallet, in the truck or cabinet: door, top, edge", "ku në paletë, në kamion ose vitrinë: dera, sipër, buza", "wo auf Palette, im Lkw oder in der Vitrine: Tür, oben, Rand") },
          { h: x("The decision", "Vendimi", "Die Entscheidung"), hint: x("the corrective action from the HACCP plan: keep, use first, reject; who decided", "veprimi korrigjues nga plani HACCP: mbaje, përdore të parin, refuzoje; kush vendosi", "Korrekturmaßnahme aus dem HACCP-Plan: behalten, zuerst verwenden, ablehnen; wer entschied") },
          { h: x("The cause", "Shkaku", "Die Ursache"), hint: x("door, set point, defrost, load too high, waiting; dated and signed", "dera, temperatura e vendosur, shkrirja, ngarkesë shumë e lartë, pritje; me datë dhe firmë", "Tür, Sollwert, Abtauen, zu hoch beladen, Warten; datiert und unterschrieben") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Article 5 and Annex II, chapter IX, of Regulation 852/2004, Regulation 37/2005 and the findings of Albrecht et al. (2020) on position. It has not been tested and is not legal advice. Keep frozen-food records at least a year.",
        "Karta është propozim i redaksisë, i ndërtuar mbi nenin 5 dhe shtojcën II, kapitulli IX, të Rregullores 852/2004, Rregulloren 37/2005 dhe gjetjet e Albrecht et al. (2020) për vendin. Nuk është provuar dhe nuk është këshillë ligjore. Regjistrimet për ushqimin e ngrirë ruhen të paktën një vit.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Artikel 5 und Anhang II Kapitel IX der Verordnung 852/2004, die Verordnung 37/2005 und die Befunde von Albrecht et al. (2020) zum Platz. Sie ist nicht geprüft und keine Rechtsberatung. Aufzeichnungen zu Tiefkühlware mindestens ein Jahr aufbewahren."),
      source: ["coldchain-reg-852-2004", "coldchain-reg-37-2005", "coldchain-albrecht-2020"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
