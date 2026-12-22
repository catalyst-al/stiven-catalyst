// Management Review, No. 190: The first minutes: first aid and the defibrillator at work. What happens between a collapse
// and the ambulance, what the 2025 guidelines ask of the person standing nearby, how quickly practised skills fade, and what
// a manager prepares. Block: Operations. Facts and their sources: docs/revista/management-review-nr-190.md. Read: the ERC
// brochure for everyone (2025, the chapters on adults, systems, education, ethics and first aid); Hüser et al. (2026);
// Bylow et al. (2021); Anderson et al. (2011); DGUV Vorschrift 1, §§ 24–28; the DGUV answers on defibrillators. Not used:
// ASR A4.3 (read in part), the registry's annual report 2025 (read; it does not separate workplaces). Working alone is in
// No. 159, evacuation in No. 160. The steps follow the guidelines closely; do not reword
// them without the source.
import { x, pc } from "../common.js";

const dec = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 190,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The first", "Minutat", "Die ersten"), x("minutes", "e para", "Minuten")],
  sub: x(
    "What happens between a collapse and the ambulance, what the 2025 guidelines ask of whoever stands nearby, how quickly unpractised skills fade, and what a workplace prepares before it is needed.",
    "Çfarë ndodh mes rrëzimit dhe ambulancës, çfarë kërkojnë udhëzimet e vitit 2025 nga kush ndodhet pranë, sa shpejt zbehen aftësitë pa ushtrim, dhe çfarë përgatit një vend pune para se të duhet.",
    "Was zwischen einem Zusammenbruch und dem Rettungswagen geschieht, was die Leitlinien 2025 von Umstehenden erwarten, wie schnell ungeübtes Können verblasst und was ein Betrieb vorbereitet, bevor es nötig ist."),
  seo: x(
    "First aid at work: check, call 112, push. What the 2025 guidelines say, how often a defibrillator is used at work, and a card for every area.",
    "Ndihma e parë në punë: kontrollo, telefono 112, shtyp. Udhëzimet 2025, sa shpesh përdoret defibrilatori në punë dhe një kartë për çdo zonë.",
    "Erste Hilfe im Betrieb: prüfen, 112 rufen, drücken. Die Leitlinien 2025, wie oft ein Defibrillator zum Einsatz kommt, und eine Karte je Bereich."),
  feature: x(
    "Someone falls beside the packing table and does not answer. What the people around do in the next few minutes counts, and the ambulance is not there yet. In Swedish workplaces, the median time from dispatch to arrival was eight minutes; the first shock came eleven minutes after the collapse. Issue 190 sets out the steps of the European guidelines of 2025, shows how rarely a defibrillator is used at German workplaces, and turns first aid into something a manager can plan for each shift.",
    "Dikush rrëzohet pranë tavolinës së paketimit dhe nuk përgjigjet. Ajo që bëjnë njerëzit përreth në minutat që vijnë ka rëndësi, dhe ambulanca ende nuk ka ardhur. Në vendet e punës në Suedi, koha mediane nga nisja deri te mbërritja ishte tetë minuta; goditja e parë elektrike erdhi njëmbëdhjetë minuta pas rrëzimit. Numri 190 jep hapat e udhëzimeve evropiane të vitit 2025, tregon sa rrallë përdoret defibrilatori në vendet gjermane të punës, dhe e kthen ndihmën e parë në diçka që menaxheri e planifikon për çdo turn.",
    "Jemand bricht neben dem Packtisch zusammen und reagiert nicht. Was die Umstehenden in den nächsten Minuten tun, zählt, und der Rettungswagen ist noch nicht da. An schwedischen Arbeitsplätzen dauerte es im Median acht Minuten von der Alarmierung bis zum Eintreffen; der erste Schock kam elf Minuten nach dem Zusammenbruch. Ausgabe 190 zeigt die Schritte der europäischen Leitlinien von 2025, wie selten an deutschen Arbeitsplätzen ein Defibrillator zum Einsatz kommt, und wie sich Erste Hilfe für jede Schicht planen lässt."),
  figure: { n: dec("7.5"), by: "Hüser et al. (2026)", t: x(
    "Share of 1,369 cardiac arrests at German workplaces, 2015 to 2024, in which an automated defibrillator was attached. Whether one was nearby is not known.",
    "Pjesa e 1.369 arresteve kardiake në vende pune gjermane, 2015 deri 2024, ku u vendos një defibrilator automatik. Nuk dihet nëse kishte një të tillë pranë.",
    "Anteil von 1.369 Herzstillständen an deutschen Arbeitsplätzen, 2015 bis 2024, bei denen ein automatischer Defibrillator angelegt wurde. Ob einer in der Nähe war, ist nicht bekannt.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Before the ambulance arrives", "Para se të vijë ambulanca", "Bevor der Rettungswagen kommt") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Trained is not the same as ready", "I trajnuar nuk do të thotë gati", "Geschult heißt noch nicht bereit") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The first-aid card for one area", "Karta e ndihmës së parë për një zonë", "Die Erste-Hilfe-Karte für einen Bereich") },
  ],
  sources: ["firstaid-erc-2025", "firstaid-hueser-2026", "firstaid-bylow-2021", "firstaid-anderson-2011", "firstaid-dguv-v1", "firstaid-dguv-faq"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A cardiac arrest at work is rare. In Germany's registry, 1.9% of the cases resuscitated outside hospital between 2015 and 2024 happened at a workplace. But those people were younger than the ones at home, half of them under about 56, and people nearby started to help more often. The odds are better at work, and part of what decides them can be prepared.",
        "Arresti kardiak në punë është i rrallë. Në regjistrin gjerman, 1,9% e rasteve të ringjallura jashtë spitalit mes viteve 2015 dhe 2024 ndodhën në vendin e punës. Por këta njerëz ishin më të rinj se ata në shtëpi, gjysma nën rreth 56 vjeç, dhe të pranishmit nisën të ndihmojnë më shpesh. Në punë gjasat janë më të mira, dhe një pjesë e asaj që i vendos mund të përgatitet.",
        "Ein Herzstillstand bei der Arbeit ist selten. Im deutschen Register geschahen 1,9 % der zwischen 2015 und 2024 außerhalb der Klinik reanimierten Fälle am Arbeitsplatz. Aber diese Menschen waren jünger als die zu Hause, die Hälfte unter etwa 56, und Umstehende begannen öfter zu helfen. Die Aussichten sind bei der Arbeit besser, und ein Teil dessen, was sie bestimmt, lässt sich vorbereiten."),
      body: x(
        "This issue is about those minutes. It gives the steps for adults as the European Resuscitation Council published them in 2025, and what a manager can arrange so that they happen: people on every shift, a device within reach, somebody at the gate. It does not replace a course. Reading about chest compressions teaches nobody to do them.",
        "Ky numër flet për ato minuta. Ai jep hapat për të rriturit siç i botoi Këshilli Evropian i Ringjalljes në 2025, dhe çfarë mund të rregullojë një menaxher që ato të ndodhin: njerëz në çdo turn, një pajisje afër, dikë te porta. Nuk e zëvendëson kursin. Leximi për shtypjet e kraharorit nuk e mëson askënd t'i bëjë.",
        "Diese Ausgabe handelt von diesen Minuten. Sie nennt die Schritte für Erwachsene, wie sie der European Resuscitation Council 2025 veröffentlicht hat, und was eine Führungskraft dafür regeln kann: Leute in jeder Schicht, ein Gerät in Reichweite, jemand am Tor. Einen Kurs ersetzt sie nicht. Vom Lesen lernt niemand die Herzdruckmassage."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Before the", "Para se të vijë", "Bevor der"), x("ambulance arrives", "ambulanca", "Rettungswagen kommt")],
      lead: x(
        "In a cardiac arrest the heart stops pumping. The European guidelines put a price on waiting: each minute of delay before the shock of a defibrillator reduces the probability of survival by 10%. Swedish records of 529 cardiac arrests at workplaces, 2008 to 2018, show how long the waiting takes.",
        "Në arrest kardiak zemra nuk pompon më. Udhëzimet evropiane i vënë çmim pritjes: çdo minutë vonesë para goditjes së defibrilatorit e ul gjasën e mbijetesës me 10%. Të dhënat suedeze për 529 arreste kardiake në vende pune, 2008 deri 2018, tregojnë sa zgjat pritja.",
        "Bei einem Herzstillstand pumpt das Herz nicht mehr. Die europäischen Leitlinien nennen den Preis des Wartens: Jede Minute Verzögerung bis zum Schock des Defibrillators senkt die Überlebenschance um 10 %. Schwedische Daten zu 529 Herzstillständen an Arbeitsplätzen, 2008 bis 2018, zeigen, wie lange gewartet wird."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("8 min", "8 min", "8 min"), t: x("from the dispatch of the ambulance to its arrival, median", "nga nisja e ambulancës deri te mbërritja, mediana", "von der Alarmierung bis zum Eintreffen des Rettungsdienstes, Median") },
          { n: x("11 min", "11 min", "11 min"), t: x("from the collapse to the first shock, median, where a shock could help", "nga rrëzimi deri te goditja e parë, mediana, ku goditja mund të ndihmonte", "vom Zusammenbruch bis zum ersten Schock, Median, wo ein Schock helfen konnte") },
        ] },
        { type: "p", text: x(
          "Those who stood nearby did a lot: four in five patients had resuscitation before the ambulance came, after a median of one minute. The shock was the weak point. Of those whose heart rhythm could be shocked, 23% were defibrillated before the ambulance arrived. One in five patients had no resuscitation from bystanders at all.",
          "Ata që ndodheshin pranë bënë shumë: katër në pesë pacientë morën ringjallje para ambulancës, pas një minute si mediane. Pika e dobët ishte goditja. Nga ata me ritëm që mund të trajtohej me goditje, 23% u defibriluan para se të vinte ambulanca. Një në pesë pacientë nuk mori fare ringjallje nga të pranishmit.",
          "Die Umstehenden taten viel: Vier von fünf Betroffenen erhielten vor dem Rettungsdienst eine Reanimation, im Median nach einer Minute. Die Schwachstelle war der Schock. Von denen mit schockbarem Rhythmus wurden 23 % vor dem Eintreffen des Rettungsdienstes defibrilliert. Bei einem von fünf begannen Umstehende gar keine Reanimation.") },
        { type: "callout", reading: true, text: x(
          "A workplace cannot make the ambulance faster. It can shorten the way to its own defibrillator.",
          "Një vend pune nuk e bën dot ambulancën më të shpejtë. Por mund ta shkurtojë rrugën deri te defibrilatori i vet.",
          "Ein Betrieb kann den Rettungswagen nicht beschleunigen. Den Weg zum eigenen Defibrillator kann er verkürzen.") },
      ],
      note: x(
        "Bylow et al. (2021), Swedish registry; the times are estimates by bystanders and ambulance staff, and the first shock may have come from either. The 10% per minute is in the ERC brochure of 2025; it is a rule of thumb for groups, not a forecast for one person.",
        "Bylow et al. (2021), regjistri suedez; kohët janë vlerësime të të pranishmëve dhe të ekipeve të ambulancës, dhe goditjen e parë mund ta ketë dhënë secila palë. 10% për minutë është te broshura e ERC-së e vitit 2025; është rregull i përafërt për grupe, jo parashikim për një njeri.",
        "Bylow et al. (2021), schwedisches Register; die Zeiten sind Schätzungen von Umstehenden und Rettungsdienst, der erste Schock kann von beiden stammen. Die 10 % pro Minute stehen in der ERC-Broschüre von 2025; sie sind eine Faustregel für Gruppen, keine Vorhersage für Einzelne."),
      source: ["firstaid-bylow-2021", "firstaid-erc-2025"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Better odds,", "Gjasa më të mira,", "Bessere Chancen,"), x("rarely a device", "rrallë pajisja", "selten ein Gerät")],
      lead: x(
        "German researchers compared 1,369 cardiac arrests at workplaces with 45,579 in private homes, 2015 to 2024. At work, people near the patient started resuscitation more often, and more patients survived. A defibrillator was rarely attached in either place.",
        "Studiues gjermanë krahasuan 1.369 arreste kardiake në vende pune me 45.579 në shtëpi, 2015 deri 2024. Në punë, të pranishmit e nisën ringjalljen më shpesh, dhe mbijetuan më shumë pacientë. Defibrilatori u vendos rrallë në të dyja vendet.",
        "Ein deutsches Team verglich 1.369 Herzstillstände an Arbeitsplätzen mit 45.579 in Privathaushalten, 2015 bis 2024. Bei der Arbeit begannen Umstehende öfter mit der Reanimation, und mehr Betroffene überlebten. Ein Defibrillator wurde an beiden Orten selten angelegt."),
      blocks: [
        { type: "pairs", from: x("At the workplace", "Në vendin e punës", "Am Arbeitsplatz"), to: x("In private homes", "Në shtëpi", "In Privathaushalten"), max: 100, source: ["firstaid-hueser-2026"],
          label: x("Cardiac arrests by place, % of cases, Germany, 2015–2024", "Arrestet kardiake sipas vendit, % e rasteve, Gjermani, 2015–2024", "Herzstillstände nach Ort, % der Fälle, Deutschland, 2015–2024"),
          rows: [
            { k: x("Resuscitation started by bystanders", "Ringjallja e nisur nga të pranishmit", "Reanimation durch Umstehende"), a: 59.5, an: dec("59.5"), b: 36.0, bn: dec("36.0") },
            { k: x("Automated defibrillator attached", "Defibrilator automatik i vendosur", "Automatischer Defibrillator angelegt"), a: 7.5, an: dec("7.5"), b: 0.7, bn: dec("0.7") },
            { k: x("Survived to discharge or 30 days", "Mbijetuan deri në dalje ose 30 ditë", "Bis Entlassung oder 30 Tage überlebt"), a: 29.4, an: dec("29.4"), b: 9.4, bn: dec("9.4") },
          ] },
        { type: "p", text: x(
          "The place alone does not explain the gap. Those struck down at work were younger, with a median age of 56.4 against 73.2, had fewer earlier illnesses, and more often a rhythm that a shock can treat: 51.5% against 18.4%. That last figure is why a defibrillator at work makes sense.",
          "Vendi vetëm nuk e shpjegon dallimin. Të prekurit në punë ishin më të rinj, me moshë mediane 56,4 kundrejt 73,2, kishin më pak sëmundje të mëparshme, dhe më shpesh një ritëm që trajtohet me goditje: 51,5% kundrejt 18,4%. Kjo shifër e fundit tregon pse defibrilatori në punë ka kuptim.",
          "Der Ort allein erklärt den Abstand nicht. Die Betroffenen bei der Arbeit waren jünger, im Median 56,4 gegenüber 73,2 Jahre, hatten weniger Vorerkrankungen und öfter einen Rhythmus, den ein Schock behandeln kann: 51,5 % gegenüber 18,4 %. Die letzte Zahl zeigt, warum ein Defibrillator im Betrieb sinnvoll ist.") },
      ],
      note: x(
        "The bars show shares of the cases at each place. Hüser et al. (2026), a short report from the German Resuscitation Registry: looking back at records, with possible selection bias. The authors do not know whether a defibrillator was there and stayed unused, and name the patients' differences as a possible reason for the better outcome.",
        "Shiritat tregojnë pjesën e rasteve në secilin vend. Hüser et al. (2026), raport i shkurtër nga regjistri gjerman i ringjalljes: shikim pas mbi të dhëna, me shtrembërim të mundshëm në përzgjedhje. Autorët nuk e dinë nëse kishte defibrilator që mbeti i papërdorur, dhe si arsye të mundshme të rezultatit më të mirë përmendin dallimet mes pacientëve.",
        "Die Balken zeigen Anteile der Fälle am jeweiligen Ort. Hüser et al. (2026), Kurzbericht aus dem Deutschen Reanimationsregister: rückblickend, mit möglicher Auswahlverzerrung. Ob ein Defibrillator da war und ungenutzt blieb, ist unbekannt; als möglichen Grund für das bessere Ergebnis nennen die Autoren die Unterschiede zwischen den Betroffenen."),
      source: ["firstaid-hueser-2026"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Check, call,", "Kontrollo, telefono,", "Prüfen, rufen,"), x("push", "shtyp", "drücken")],
      lead: x(
        "The guidelines of 2025 keep it to three steps: check, call, CPR. A person who does not respond and does not breathe normally is treated as in cardiac arrest. Gasping, moaning or gurgling is not normal breathing. The steps are for adults.",
        "Udhëzimet e vitit 2025 e mbajnë në tri hapa: kontrollo, telefono, nis ringjalljen. Kush nuk reagon dhe nuk merr frymë normalisht trajtohet si në arrest kardiak. Gulçimi, rënkimi ose gurgullima nuk janë frymëmarrje normale. Hapat janë për të rritur.",
        "Die Leitlinien 2025 bleiben bei drei Schritten: prüfen, rufen, reanimieren. Wer nicht reagiert und nicht normal atmet, wird behandelt wie bei einem Herzstillstand. Schnappen, Stöhnen oder Gurgeln ist keine normale Atmung. Die Schritte gelten für Erwachsene."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Check", "Kontrollo", "Prüfen"), p: x("Is it safe? Do they respond? Look, listen and feel for normal breathing, 10 seconds at most.", "A është e sigurt? A reagon? Shiko, dëgjo dhe ndiej nëse merr frymë normalisht, më së shumti 10 sekonda.", "Ist es sicher? Reagiert die Person? Sehen, hören, fühlen, ob sie normal atmet, höchstens 10 Sekunden.") },
          { h: x("Call 112", "Telefono 112", "112 rufen"), p: x("Phone on speaker; do what the dispatcher says. Send someone for the defibrillator.", "Telefonin me altoparlant; bëj çfarë thotë operatori. Dërgo dikë për defibrilatorin.", "Telefon auf laut; tun, was die Leitstelle sagt. Jemanden den Defibrillator holen lassen.") },
          { h: x("Push", "Shtyp", "Drücken"), p: x("Centre of the chest, 5 to 6 cm deep, 100 to 120 a minute.", "Në mes të kraharorit, 5 deri 6 cm thellë, 100 deri 120 në minutë.", "Mitte des Brustkorbs, 5 bis 6 cm tief, 100- bis 120-mal pro Minute.") },
          { h: x("Breaths", "Frymët", "Beatmen"), p: x("If you are trained and willing: 30 pushes, 2 breaths. If not, only push.", "Nëse je i trajnuar dhe je gati ta bësh: 30 shtypje, 2 frymë. Nëse jo, vetëm shtyp.", "Wer es gelernt hat und dazu bereit ist: 30-mal drücken, 2-mal beatmen. Sonst nur drücken.") },
          { h: x("Defibrillator", "Defibrilatori", "Defibrillator"), p: x("Switch it on, follow the voice. Keep pushing until it is attached, and again straight after the shock, until professional help takes over.", "Ndize, ndiq zërin. Shtyp derisa të vendoset, dhe sërish menjëherë pas goditjes, derisa ta marrë në dorë ndihma profesionale.", "Einschalten, der Stimme folgen. Weiterdrücken, bis er angelegt ist, und gleich nach dem Schock wieder, bis Fachleute übernehmen.") },
        ] },
        { type: "callout", text: x(
          "If you suspect a cardiac arrest, call and begin “without hesitation”, says the ERC. The defibrillator gives no shock if none is needed.",
          "Nëse dyshon për arrest kardiak, telefono dhe nis „pa hezitim“, thotë ERC. Defibrilatori nuk jep goditje kur nuk duhet.",
          "Bei Verdacht auf Herzstillstand anrufen und „ohne Zögern“ beginnen, sagt der ERC. Der Defibrillator gibt keinen Schock ab, wenn keiner nötig ist.") },
      ],
      note: x(
        "After “The ERC Guidelines 2025 on Resuscitation for Everyone”. 112 is the number the ERC gives for Europe; elsewhere, and where your country has its own, use the local emergency number. For children some steps differ. This page does not replace a first-aid course.",
        "Sipas „The ERC Guidelines 2025 on Resuscitation for Everyone“. 112 është numri që ERC jep për Evropën; në vende të tjera, dhe ku vendi yt ka numrin e vet, përdor numrin lokal të urgjencës. Për fëmijët disa hapa ndryshojnë. Kjo faqe nuk e zëvendëson kursin e ndihmës së parë.",
        "Nach „The ERC Guidelines 2025 on Resuscitation for Everyone“. 112 ist die Nummer, die der ERC für Europa nennt; anderswo, und wo Ihr Land eine eigene hat, gilt die örtliche Notrufnummer. Bei Kindern sind einige Schritte anders. Diese Seite ersetzt keinen Erste-Hilfe-Kurs."),
      source: ["firstaid-erc-2025"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Trained is not", "I trajnuar nuk do", "Geschult heißt"), x("the same as ready", "të thotë gati", "noch nicht bereit")],
      lead: x(
        "In Canada, 257 people who were paid to give first aid at work were put to the test: someone in a wheelchair is choking, then loses consciousness. All of them had first-aid training. What they did was recorded step by step, on a training manikin.",
        "Në Kanada, 257 veta që paguheshin për të dhënë ndihmën e parë në punë u vunë në provë: dikush në karrige me rrota po mbytet, pastaj humb ndjenjat. Të gjithë ishin trajnuar për ndihmën e parë. Çfarë bënë u regjistrua hap pas hapi, mbi një manekin.",
        "In Kanada wurden 257 Menschen geprüft, die im Betrieb für Erste Hilfe bezahlt wurden: Jemand im Rollstuhl droht zu ersticken und verliert dann das Bewusstsein. Alle waren in Erster Hilfe geschult. An einer Übungspuppe wurde Schritt für Schritt festgehalten, was sie taten."),
      blocks: [
        { type: "hbars", max: 100, source: ["firstaid-anderson-2011"],
          label: x("Workplace first-aiders who did each step once the person was unconscious, % of 257, Canada, 2011", "Ndihmësit e parë që e bënë çdo hap pasi njeriu humbi ndjenjat, % e 257, Kanada, 2011", "Ersthelfende, die nach der Bewusstlosigkeit den jeweiligen Schritt taten, % von 257, Kanada, 2011"),
          items: [
            { k: x("Gave chest compressions", "Bënë shtypje të kraharorit", "Drückten auf den Brustkorb"), v: 74, n: pc(74) },
            { k: x("Raised the alarm", "Njoftuan urgjencën", "Setzten den Notruf ab"), v: 52, n: pc(52), alert: true },
            { k: x("Hands in the right place", "Duart në vendin e duhur", "Hände an der richtigen Stelle"), v: 45, n: pc(45) },
            { k: x("Compressions to the taught standard", "Shtypje sipas standardit të mësuar", "Drücken wie gelernt"), v: 31, n: pc(31) },
          ] },
        { type: "p", text: x(
          "Almost half did not call for help. The authors conclude that many skills fade within the first 90 days, and suggest short, frequent practice rather than only another certificate. The ERC recommends short sessions with hands-on practice and, when possible, a brief refresher every year.",
          "Pothuajse gjysma nuk e thirrën ndihmën. Autorët nxjerrin përfundimin se shumë aftësi zbehen brenda 90 ditëve të para, dhe sugjerojnë ushtrim të shkurtër e të shpeshtë, jo vetëm një certifikatë tjetër. ERC rekomandon seanca të shkurtra me ushtrim praktik dhe, kur është e mundur, një rifreskim të shkurtër çdo vit.",
          "Fast die Hälfte rief keine Hilfe. Die Autoren schließen, dass viele Fertigkeiten in den ersten 90 Tagen nachlassen, und raten zu kurzem, häufigem Üben statt nur zum nächsten Schein. Der ERC empfiehlt kurze Einheiten mit praktischem Üben und, wenn möglich, jedes Jahr eine kurze Auffrischung.") },
      ],
      note: x(
        "Anderson et al. (2011): one region, one staged case, a manikin; people may act differently in a real emergency. Those who called were told that an ambulance would come in ten minutes. Guidelines have changed since then; the point here is how much was forgotten, not the steps for choking.",
        "Anderson et al. (2011): një rajon, një rast i inskenuar, një manekin; në një urgjencë të vërtetë njerëzit mund të veprojnë ndryshe. Kush telefononte, dëgjonte se ambulanca vinte pas dhjetë minutash. Udhëzimet kanë ndryshuar që atëherë; këtu ka rëndësi sa u harrua, jo hapat për mbytjen.",
        "Anderson et al. (2011): eine Region, ein gestellter Fall, eine Puppe; im echten Notfall handeln Menschen vielleicht anders. Wer anrief, hörte, der Rettungswagen komme in zehn Minuten. Leitlinien haben sich seither geändert; hier zählt, wie viel vergessen war, nicht das Vorgehen beim Ersticken."),
      source: ["firstaid-anderson-2011", "firstaid-erc-2025"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Walk it", "Eci rrugën", "Einmal"), x("with a watch", "me orë në dorë", "mit der Stoppuhr")],
      lead: x(
        "Nobody can measure first aid by waiting for an emergency. What can be measured is whether it would work today, on this shift. Five checks, once a quarter, and once at night and at the weekend, when the building is thin on people.",
        "Askush nuk e mat dot ndihmën e parë duke pritur një urgjencë. Ajo që matet është nëse do të funksiononte sot, në këtë turn. Pesë kontrolle, një herë në tre muaj, dhe një herë natën e në fundjavë, kur në ndërtesë ka pak njerëz.",
        "Niemand misst Erste Hilfe, indem er auf den Notfall wartet. Messen lässt sich, ob sie heute, in dieser Schicht, funktionieren würde. Fünf Prüfungen, einmal im Quartal, und einmal nachts und am Wochenende, wenn wenige Leute im Haus sind."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("People", "Njerëzit", "Menschen"), p: x("trained first-aiders present now, against those needed", "ndihmës të parë të trajnuar të pranishëm tani, kundrejt sa duhen", "jetzt anwesende Ersthelfende, gegenüber dem Bedarf") },
          { h: x("The way", "Rruga", "Der Weg"), p: x("minutes to fetch the defibrillator and come back, doors included", "minuta për ta marrë defibrilatorin dhe për t'u kthyer, me gjithë dyert", "Minuten, um den Defibrillator zu holen, mit allen Türen") },
          { h: x("The device", "Pajisja", "Das Gerät"), p: x("cabinet not locked, ready light on, pads in date", "kutia e pakyçur, drita e gatishmërisë ndezur, elektrodat brenda afatit", "Schrank nicht verschlossen, Bereitschaftsanzeige an, Elektroden nicht abgelaufen") },
          { h: x("The call", "Thirrja", "Der Notruf"), p: x("can a new colleague give the address and the gate?", "a e thotë dot një i ri adresën dhe portën?", "Kann ein neuer Kollege Adresse und Tor nennen?") },
          { h: x("The practice", "Ushtrimi", "Die Übung"), p: x("months since each first-aider last had hands on a manikin", "muaj që kur secili ushtroi për herë të fundit mbi manekin", "Monate, seit jede Person zuletzt an der Puppe geübt hat") },
        ] },
        { type: "callout", text: x(
          "German minimum for people present: one first-aider for 2 to 20, above that 5% in offices and trade, 10% in other businesses. Refresher as a rule every two years.",
          "Minimumi gjerman për të pranishmit: një ndihmës i parë për 2 deri 20 veta, mbi këtë 5% në zyra e tregti, 10% në bizneset e tjera. Rifreskim si rregull çdo dy vjet.",
          "Mindestzahl in Deutschland für Anwesende: eine Person für 2 bis 20, darüber 5 % in Verwaltung und Handel, 10 % in sonstigen Betrieben. Fortbildung in der Regel alle zwei Jahre.") },
      ],
      note: x(
        "DGUV Vorschrift 1, § 26; nurseries and universities have other numbers. The DGUV says no industry or company size must have a defibrillator; the risk assessment decides. Where there is one, first-aiders are briefed on it at least yearly. The five checks are the editors' list, not tested. Other countries have their own rules; not legal advice.",
        "DGUV Vorschrift 1, § 26; kopshtet dhe universitetet kanë numra të tjerë. DGUV thotë se asnjë degë a madhësi firme nuk e ka defibrilatorin të detyrueshëm; vendos vlerësimi i rrezikut. Ku ka një të tillë, ndihmësit udhëzohen për të të paktën çdo vit. Pesë kontrollet janë listë e redaksisë, e paprovuar. Vendet e tjera kanë rregullat e veta; nuk është këshillë ligjore.",
        "DGUV Vorschrift 1, § 26; für Kitas und Hochschulen gelten andere Zahlen. Laut DGUV ist ein Defibrillator für keine Branche oder Betriebsgröße vorgeschrieben; es entscheidet die Gefährdungsbeurteilung. Ist einer da, werden Ersthelfende mindestens jährlich dazu unterwiesen. Die fünf Prüfungen sind eine ungeprüfte Liste der Redaktion. Andere Länder haben eigene Regeln; keine Rechtsberatung."),
      source: ["firstaid-dguv-v1", "firstaid-dguv-faq", "firstaid-erc-2025"],
    },
    {
      id: "tool", tool: "/tools/skills-matrix/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The first-aid card", "Karta e ndihmës", "Die Erste-Hilfe-Karte"), x("for one area", "së parë për një zonë", "für einen Bereich")],
      lead: x(
        "Enter “First aid” as a task in Skills Matrix, with the number of people you need. It shows where one person carries the task alone and which shift has no cover. Give level 3 for practice you have seen, not for a certificate. Then hang this card in the area, next to the phone.",
        "Fute „Ndihma e parë“ si detyrë te Skills Matrix, me numrin e njerëzve që të duhen. Mjeti tregon ku detyrën e mban vetëm një njeri dhe cili turn mbetet pa mbulim. Nivelin 3 jepe për ushtrim që e ke parë, jo për certifikatë. Pastaj vare këtë kartë në zonë, pranë telefonit.",
        "Tragen Sie „Erste Hilfe“ als Aufgabe in Skills Matrix ein, mit der Zahl der Personen, die Sie brauchen. Es zeigt, wo eine Person allein die Aufgabe trägt und welche Schicht keine Abdeckung hat. Stufe 3 gibt es für gesehenes Üben, nicht für einen Schein. Hängen Sie dann diese Karte im Bereich neben das Telefon."),
      blocks: [
        { type: "form", items: [
          { h: x("We are here", "Ne jemi këtu", "Wir sind hier"), hint: x("112, address, building, floor, gate for the ambulance", "112, adresa, ndërtesa, kati, porta për ambulancën", "112, Adresse, Gebäude, Etage, Tor für den Rettungswagen") },
          { h: x("First-aiders this shift", "Ndihmësit e këtij turni", "Ersthelfende der Schicht"), hint: x("names and phone, for each shift, with a stand-in", "emrat dhe telefoni, për çdo turn, me zëvendës", "Namen und Telefon, je Schicht, mit Vertretung") },
          { h: x("The defibrillator", "Defibrilatori", "Der Defibrillator"), hint: x("where it hangs, who fetches it, how many minutes", "ku është, kush e merr, sa minuta", "wo er hängt, wer ihn holt, wie viele Minuten") },
          { h: x("Who meets the ambulance", "Kush e pret ambulancën", "Wer den Rettungsdienst empfängt"), hint: x("opens the gate, holds the lift, shows the way", "hap portën, mban ashensorin, tregon rrugën", "öffnet das Tor, hält den Aufzug, zeigt den Weg") },
          { h: x("The kit", "Kutia", "Der Verbandkasten"), hint: x("where it is, checked on, refilled by", "ku është, kontrolluar më, plotësohet nga", "wo er ist, geprüft am, aufgefüllt von") },
          { h: x("Afterwards", "Pas ngjarjes", "Danach"), hint: x("who talks with those who helped, that day and later", "kush flet me ata që ndihmuan, atë ditë dhe më vonë", "wer mit den Helfenden spricht, am selben Tag und später") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, not tested. DGUV Vorschrift 1 asks that help can be called at once and guided to the place (§ 25), and that every first aid is recorded and kept for five years, in confidence (§ 24). The ERC asks for support for those who helped. For people who work alone, see No. 159.",
        "Karta është propozim i redaksisë, i paprovuar. DGUV Vorschrift 1 kërkon që ndihma të thirret menjëherë dhe të drejtohet te vendi (§ 25), dhe që çdo ndihmë e parë të shënohet e të ruhet pesë vjet, në mirëbesim (§ 24). ERC kërkon mbështetje për ata që ndihmuan. Për kë punon vetëm, shih Nr. 159.",
        "Die Karte ist ein ungeprüfter Vorschlag der Redaktion. DGUV Vorschrift 1 verlangt, dass Hilfe unverzüglich gerufen und an den Einsatzort geleitet werden kann (§ 25) und jede Erste-Hilfe-Leistung dokumentiert und fünf Jahre vertraulich aufbewahrt wird (§ 24). Der ERC fordert Unterstützung für die Helfenden. Zur Alleinarbeit siehe Nr. 159."),
      source: ["firstaid-dguv-v1", "firstaid-erc-2025"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
