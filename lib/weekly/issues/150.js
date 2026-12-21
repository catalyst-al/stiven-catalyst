// Management Review, No. 150: Lockout, the machine that starts again: why people are hurt by machines they are
// servicing, what counts as isolation and what does not, the sequence of a lockout, what a programme in small shops
// changed, and how a lockout is checked. Block: Operations. Facts and their sources:
// docs/revista/management-review-nr-150.md. Read in full: OSHA 29 CFR 1910.147 (the standard, from osha.gov), Parker
// et al. (2016) on the National Machine Guarding Program (the published version on PubMed Central, with its tables),
// the BetrSichV §§ 8–10 (gesetze-im-internet.de), HSE L22 (2014): the introduction and regulations 5, 19 and 22 with
// their guidance, and EU-OSHA's statistical picture of maintenance (2010): the summary, chapter 4 on accidents and
// chapter 5 on prevention. Not used: Bulzacchelli et al. (2007) on the US standard and fatality rates; only the
// abstract opened. Shift handover and the permit to work are in No. 90, maintenance strategy in No. 105, OEE in No. 48.
import { x, pc } from "../common.js";

export default {
  number: 150,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Lockout:", "Bllokimi:", "Freischalten:"), x("the machine that starts again", "makina që ndizet sërish", "die Maschine, die wieder anläuft")],
  sub: x(
    "Why people are hurt by machines they are servicing, what isolates a machine and what only stops it, the sequence of a lockout, what a programme in small metal shops changed, and the card for one machine.",
    "Pse njerëzit lëndohen nga makinat që po mirëmbajnë, çfarë e izolon një makinë dhe çfarë vetëm e ndal, radha e bllokimit, çfarë ndryshoi një program në punishte të vogla metalike, dhe karta për një makinë.",
    "Warum Menschen an Maschinen verletzt werden, die sie gerade warten, was eine Maschine trennt und was sie nur anhält, die Reihenfolge des Freischaltens, was ein Programm in kleinen Metallbetrieben änderte, und die Karte für eine Maschine."),
  seo: x(
    "Lockout at work: why machines start during maintenance, what isolates and what only stops, the lockout sequence, the evidence and the checks.",
    "Bllokimi në punë: pse makinat ndizen gjatë mirëmbajtjes, çfarë izolon dhe çfarë vetëm ndal, radha e bllokimit, provat dhe kontrollet.",
    "Freischalten: warum Maschinen bei der Instandhaltung anlaufen, was trennt und was nur stoppt, die Reihenfolge, die Befunde und die Prüfung."),
  feature: x(
    "A belt jams, someone reaches in, someone else presses start. Machines hurt people most when they are not running as planned: during cleaning, clearing and repair. Issue 150 shows what really isolates a machine and what only stops it, the sequence of a lockout from preparation to release, what a programme in 160 small metal shops changed, and how a lockout is checked once a year by someone who did not do it.",
    "Një rrip bllokohet, dikush fut dorën, dikush tjetër shtyp nisjen. Makinat i lëndojnë njerëzit më shumë kur nuk punojnë sipas planit: gjatë pastrimit, zhbllokimit dhe riparimit. Numri 150 tregon çfarë e izolon vërtet një makinë dhe çfarë vetëm e ndal, radhën e bllokimit nga përgatitja deri te lirimi, çfarë ndryshoi një program në 160 punishte të vogla metalike, dhe si kontrollohet bllokimi një herë në vit nga dikush që nuk e bëri vetë.",
    "Ein Band klemmt, jemand greift hinein, jemand anderes drückt Start. Maschinen verletzen Menschen vor allem, wenn sie nicht planmäßig laufen: beim Reinigen, bei der Störungsbeseitigung, bei der Reparatur. Ausgabe 150 zeigt, was eine Maschine wirklich trennt und was sie nur anhält, die Reihenfolge des Freischaltens bis zur Freigabe, was ein Programm in 160 kleinen Metallbetrieben änderte und wie das Freischalten einmal im Jahr von jemandem geprüft wird, der es nicht selbst gemacht hat."),
  figure: { n: pc("8"), by: "Parker et al. (2016)", t: x(
    "The average score for written lockout procedures at the machine, in 160 small US metal shops before the programme. Lockable switches scored 88%.",
    "Pikët mesatare për procedurat e shkruara të bllokimit te makina, në 160 punishte të vogla metalike në SHBA para programit. Ndërprerësit që kyçen morën 88%.",
    "Der mittlere Wert für schriftliche Freischaltverfahren an der Maschine, in 160 kleinen US-Metallbetrieben vor dem Programm. Abschließbare Schalter erreichten 88 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The machine that starts again", "Makina që ndizet sërish", "Die Maschine, die wieder anläuft") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("What a committee changed", "Çfarë ndryshoi një komitet", "Was ein Ausschuss änderte") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The lockout card for one machine", "Karta e bllokimit për një makinë", "Die Freischaltkarte für eine Maschine") },
  ],
  sources: ["lockout-osha-1910-147", "lockout-parker-2016", "lockout-hse-l22-2014", "lockout-euosha-2010", "lockout-betrsichv"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Most machines are safe while they run as designed: guards close the dangerous parts. The risk comes when someone has to open a guard to clean, clear a jam, adjust or repair. Then a colleague, a timer or stored pressure can start the machine while a hand is inside. This issue asks what keeps it off until the last person is out.",
        "Shumica e makinave janë të sigurta kur punojnë siç janë projektuar: mbrojtëset mbulojnë pjesët e rrezikshme. Rreziku vjen kur dikush duhet të hapë një mbrojtëse për të pastruar, për të zhbllokuar, për të rregulluar ose për të riparuar. Atëherë një koleg, një kohëmatës ose presioni i ruajtur mund ta nisin makinën ndërsa një dorë është brenda. Ky numër pyet çfarë e mban të fikur deri sa të dalë njeriu i fundit.",
        "Die meisten Maschinen sind sicher, solange sie bestimmungsgemäß laufen: Schutzeinrichtungen decken die gefährlichen Teile ab. Das Risiko entsteht, wenn jemand eine Schutzeinrichtung öffnen muss, um zu reinigen, eine Störung zu beseitigen, einzurichten oder zu reparieren. Dann können ein Kollege, eine Zeitschaltung oder gespeicherter Druck die Maschine starten, während eine Hand drin ist. Diese Ausgabe fragt, was sie aus lässt, bis der Letzte draußen ist."),
      body: x(
        "An emergency stop, an interlocked guard or a push button stops a machine; it does not isolate it. Isolation is a secure break in every energy supply, held by a lock that only the person at risk can remove, after stored energy is released and the start has been tried. US law has prescribed this since 1989; German and British law ask for the same in other words.",
        "Një stop emergjence, një mbrojtëse me bllokim ose një buton e ndal makinën; nuk e izolon. Izolimi është një ndërprerje e sigurt e çdo burimi energjie, e mbajtur nga një dry që vetëm njeriu në rrezik mund ta heqë, pasi energjia e ruajtur lirohet dhe nisja provohet. Ligji amerikan e kërkon këtë që nga 1989; ligji gjerman dhe ai britanik kërkojnë të njëjtën gjë me fjalë të tjera.",
        "Ein Not-Halt, eine verriegelte Schutztür oder ein Taster stoppt eine Maschine; er trennt sie nicht. Trennen heißt, jede Energiezufuhr sicher zu unterbrechen, gehalten von einem Schloss, das nur der Gefährdete abnehmen kann, nachdem gespeicherte Energie abgebaut und der Start probiert wurde. Das US-Recht schreibt das seit 1989 vor; deutsches und britisches Recht verlangen dasselbe mit anderen Worten."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The machine", "Makina", "Die Maschine,"), x("that starts again", "që ndizet sërish", "die wieder anläuft")],
      lead: x(
        "In 2003, a fitter in Germany climbed into a compost mixer to repeat a repair on its paddles. The key was in the ignition and the main switch was not locked. A colleague who did not know about the work started the machine. He pressed the emergency stop at once; the fitter was pulled in by the shafts and could not be saved.",
        "Më 2003, një montator në Gjermani hyri në një përzierëse komposti për të përsëritur riparimin e lopatave. Çelësi ishte në kontakt dhe ndërprerësi kryesor nuk ishte kyçur. Një koleg që nuk dinte për punën e ndezi makinën. Ai shtypi menjëherë stopin e emergjencës; montatorin e tërhoqën boshtet dhe nuk u shpëtua dot.",
        "2003 stieg in Deutschland ein Monteur in einen Kompostmischer, um eine Reparatur an den Paddeln zu wiederholen. Der Schlüssel steckte, der Hauptschalter war nicht abgeschlossen. Ein Kollege, der von der Arbeit nichts wusste, startete die Maschine. Er drückte sofort den Not-Halt; der Monteur wurde von den Wellen erfasst und konnte nicht gerettet werden."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("10–20%", "10–20%", "10–20 %"), t: x("of fatal accidents at work in 2006 were related to maintenance, in several European countries", "e aksidenteve vdekjeprurëse në punë më 2006 lidheshin me mirëmbajtjen, në disa vende evropiane", "der tödlichen Arbeitsunfälle 2006 standen in mehreren europäischen Ländern mit Instandhaltung in Zusammenhang") },
          { n: x("56", "56", "56"), t: x("fatal maintenance accidents in Germany in 2006, 17 of them while clearing faults", "aksidente vdekjeprurëse gjatë mirëmbajtjes në Gjermani më 2006, 17 prej tyre gjatë heqjes së defekteve", "tödliche Instandhaltungsunfälle in Deutschland 2006, 17 davon bei der Störungsbeseitigung") },
        ] },
        { type: "p", text: x(
          "Most maintenance accidents happen during corrective work, often under pressure to restart a stalled line or to meet a deadline, when people may not work as safely as they should. In Germany, 2000–2006, the largest numbers of these deaths were in the smallest firms.",
          "Shumica e aksidenteve gjatë mirëmbajtjes ndodhin në punën korrigjuese, shpesh nën presionin për të rinisur një linjë të ndalur ose për një afat, kur njerëzit mund të mos punojnë aq sigurt sa duhet. Në Gjermani, 2000–2006, numrat më të mëdhenj të këtyre vdekjeve ishin në firmat më të vogla.",
          "Die meisten Instandhaltungsunfälle geschehen bei der Störungs- und Reparaturarbeit, oft unter Druck, eine stehende Linie anzufahren oder eine Frist zu halten, wenn man womöglich nicht so sicher arbeitet, wie man sollte. In Deutschland lagen 2000–2006 die höchsten Zahlen dieser Todesfälle in den kleinsten Betrieben.") },
        { type: "callout", reading: true, text: x(
          "The emergency stop is for the person outside the machine. The person inside needs a lock.",
          "Stopi i emergjencës është për njeriun jashtë makinës. Njeriu brenda ka nevojë për një dry.",
          "Der Not-Halt ist für den Menschen außerhalb der Maschine. Der Mensch darin braucht ein Schloss.") },
      ],
      note: x(
        "EU-OSHA (2010), sections 4.3.3, 4.1 and the summary. The share is for 2006 and comes from several national statistics; the German counts add service and inspection, fault clearance and repair; of their 499 deaths in 2000–2006 (table 22), 125 were in firms of 1–9 people and 71 in firms of 10–19. Old figures.",
        "EU-OSHA (2010), seksionet 4.3.3, 4.1 dhe përmbledhja. Përqindja është për 2006 dhe vjen nga disa statistika kombëtare; numrat gjermanë mbledhin shërbimin dhe inspektimin, heqjen e defekteve dhe riparimin; nga 499 vdekjet e tyre në 2000–2006 (tabela 22), 125 ishin në firma me 1–9 vetë dhe 71 në firma me 10–19. Shifra të vjetra.",
        "EU-OSHA (2010), Abschnitte 4.3.3, 4.1 und die Zusammenfassung. Der Anteil gilt für 2006 und stammt aus mehreren nationalen Statistiken; die deutschen Zahlen fassen Wartung und Inspektion, Störungsbeseitigung und Instandsetzung zusammen; von ihren 499 Toten 2000–2006 (Tabelle 22) entfielen 125 auf Betriebe mit 1–9 und 71 auf Betriebe mit 10–19 Beschäftigten. Alte Zahlen."),
      source: ["lockout-euosha-2010"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The lock is there,", "Drya është aty,", "Das Schloss ist da,"), x("the procedure is not", "procedura jo", "das Verfahren nicht")],
      lead: x(
        "Insurance safety consultants audited 12 randomly chosen machines in each of 160 small US metal shops, then helped the owners for a year. At the start, almost every machine could be locked; almost none had a written procedure for doing it. After a year, the procedure scores had quadrupled and were still low.",
        "Këshilltarë sigurie të sigurimeve kontrolluan 12 makina të zgjedhura rastësisht në secilën nga 160 punishte të vogla metalike në SHBA, pastaj i ndihmuan pronarët për një vit. Në fillim, pothuajse çdo makinë mund të kyçej; pothuajse asnjë nuk kishte një procedurë të shkruar për ta bërë. Pas një viti, pikët e procedurave ishin katërfishuar dhe mbeteshin të ulëta.",
        "Sicherheitsberater zweier Versicherer prüften in jedem von 160 kleinen US-Metallbetrieben 12 zufällig gewählte Maschinen und begleiteten die Inhaber dann ein Jahr lang. Zu Beginn ließ sich fast jede Maschine abschließen; fast keine hatte ein schriftliches Verfahren dafür. Nach einem Jahr hatten sich die Werte der Verfahren vervierfacht und blieben niedrig."),
      blocks: [
        { type: "pairs", from: x("Start", "Fillimi", "Beginn"), to: x("After 12 months", "Pas 12 muajsh", "Nach 12 Monaten"), max: 100, source: ["lockout-parker-2016"],
          label: x("Machine audit scores, % of checklist items present, 160 shops (2012–2014)", "Pikët e kontrollit të makinave, % e pikave të listës të pranishme, 160 punishte (2012–2014)", "Werte der Maschinenprüfung, % der vorhandenen Prüfpunkte, 160 Betriebe (2012–2014)"),
          rows: [
            { k: x("Lockable disconnects", "Ndërprerës që kyçen", "Abschließbare Trennschalter"), a: 88, an: pc("88"), b: 92, bn: pc("92") },
            { k: x("Power transmission guards", "Mbrojtëse të transmisionit", "Schutz an Antrieben"), a: 92, an: pc("92"), b: 94, bn: pc("94") },
            { k: x("Point-of-operation guards", "Mbrojtëse te pika e punës", "Schutz an der Wirkstelle"), a: 67, an: pc("67"), b: 72, bn: pc("72") },
            { k: x("Lockout procedures", "Procedurat e bllokimit", "Freischaltverfahren"), a: 8, an: pc("8"), b: 33, bn: pc("33"), alert: true },
          ] },
        { type: "p", text: x(
          "Of 1,912 machines checked at the start, the average was 22 years old, and older machines were less well guarded. The shops' written lockout programmes, scored from the owner interview, rose from 55% to 76%.",
          "Nga 1.912 makinat e kontrolluara në fillim, mosha mesatare ishte 22 vjet, dhe makinat më të vjetra kishin më pak mbrojtje. Programet e shkruara të bllokimit të punishteve, të vlerësuara nga intervista me pronarin, u ngritën nga 55% në 76%.",
          "Die 1.912 zu Beginn geprüften Maschinen waren im Mittel 22 Jahre alt, und ältere Maschinen waren schlechter geschützt. Die schriftlichen Freischaltprogramme der Betriebe, bewertet im Gespräch mit dem Inhaber, stiegen von 55 % auf 76 %.") },
      ],
      note: x(
        "Parker et al. (2016), tables 2–4. Each score is the share of checklist items an auditor found present: five items on the machine's lockout procedure, others on guards and switches. The ages are of the 837 machines whose year was known. A before-and-after study without a control group.",
        "Parker et al. (2016), tabelat 2–4. Çdo pikë është pjesa e pikave të listës që kontrolluesi i gjeti të pranishme: pesë pika për procedurën e bllokimit të makinës, të tjera për mbrojtëset dhe ndërprerësit. Moshat janë të 837 makinave me vit të njohur. Studim para-dhe-pas pa grup kontrolli.",
        "Parker et al. (2016), Tabellen 2–4. Jeder Wert ist der Anteil der Prüfpunkte, die der Prüfer vorfand: fünf Punkte zum Freischaltverfahren der Maschine, andere zu Schutzeinrichtungen und Schaltern. Das Alter bezieht sich auf die 837 Maschinen mit bekanntem Baujahr. Eine Vorher-nachher-Studie ohne Kontrollgruppe."),
      source: ["lockout-parker-2016"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Five steps", "Pesë hapa", "Fünf Schritte"), x("before the hand goes in", "para se të futet dora", "bevor die Hand hineingeht")],
      lead: x(
        "The US standard fixes the order of a lockout, and British guidance defines what counts: isolation is a break in the supply made secure, so that it cannot be reconnected by mistake. A plug in the worker's own hand can do it; a stop button cannot.",
        "Standardi amerikan e cakton radhën e bllokimit, dhe udhëzimi britanik përcakton çfarë vlen: izolimi është një ndërprerje e furnizimit e bërë e sigurt, që të mos rilidhet gabimisht. Një prizë në dorën e vetë punonjësit mund ta bëjë; një buton ndalimi jo.",
        "Der US-Standard legt die Reihenfolge des Freischaltens fest, und die britische Anleitung bestimmt, was zählt: Trennen heißt, die Zufuhr so zu unterbrechen, dass sie nicht versehentlich wieder verbunden werden kann. Ein Stecker in der eigenen Hand kann das; ein Stopptaster nicht."),
      blocks: [
        { type: "steps", items: [
          { h: x("Prepare, then shut down", "Përgatit, pastaj fik", "Vorbereiten, dann abschalten"), p: x("know every energy source and its size; stop the machine the normal way", "njih çdo burim energjie dhe madhësinë e tij; ndale makinën në mënyrën e zakonshme", "jede Energiequelle und ihre Größe kennen; die Maschine normal stillsetzen") },
          { h: x("Isolate every source", "Izolo çdo burim", "Jede Quelle trennen"), p: x("power, air, hydraulics, steam: the isolator or valve, not the control panel", "rryma, ajri, hidraulika, avulli: ndërprerësi ose valvula, jo paneli i komandës", "Strom, Luft, Hydraulik, Dampf: Trennschalter oder Ventil, nicht das Bedienpult") },
          { h: x("One lock per person", "Një dry për çdo person", "Ein Schloss pro Person"), p: x("each worker fixes their own lock; a group uses a hasp or lockbox", "çdo punonjës vendos dryrin e vet; një grup përdor një kapëse ose kuti me shumë dryra", "jeder hängt sein eigenes Schloss an; eine Gruppe nutzt Bügel oder Schlüsselkasten") },
          { h: x("Release stored energy", "Liro energjinë e ruajtur", "Gespeicherte Energie abbauen"), p: x("bleed pressure, block raised parts, discharge, let flywheels stop", "shkarko presionin, mbështet pjesët e ngritura, shkarko ngarkesën, prit volantët të ndalen", "Druck ablassen, angehobene Teile abstützen, entladen, Schwungräder auslaufen lassen") },
          { h: x("Verify, then work", "Verifiko, pastaj puno", "Prüfen, dann arbeiten"), p: x("try the start, check it is dead; only then reach in", "provo nisjen, kontrollo që është pa energji; vetëm pastaj fut dorën", "Start probieren, Energiefreiheit prüfen; erst dann hineingreifen") },
        ] },
        { type: "callout", reading: true, text: x(
          "The step people skip is the last one. A lock on the wrong switch looks the same as a lock on the right one.",
          "Hapi që njerëzit e kapërcejnë është i fundit. Një dry në ndërprerësin e gabuar duket njësoj si një dry në atë të duhurin.",
          "Ausgelassen wird meist der letzte Schritt. Ein Schloss am falschen Schalter sieht genauso aus wie eines am richtigen.") },
      ],
      note: x(
        "OSHA 29 CFR 1910.147(b), (d) and (e): push buttons and selector switches are not isolating devices, and each lock is removed by the person who applied it. HSE L22 (2014), paragraphs 195–197: emergency stops and interlocked guards are not a means of isolation. BetrSichV § 8(5) asks the same in German law.",
        "OSHA 29 CFR 1910.147(b), (d) dhe (e): butonat dhe çelësat selektorë nuk janë pajisje izoluese, dhe çdo dry e heq ai që e vendosi. HSE L22 (2014), paragrafët 195–197: stopet e emergjencës dhe mbrojtëset me bllokim nuk janë mjet izolimi. BetrSichV § 8(5) kërkon të njëjtën gjë në ligjin gjerman.",
        "OSHA 29 CFR 1910.147(b), (d) und (e): Taster und Wahlschalter sind keine Trenneinrichtungen, und jedes Schloss nimmt ab, wer es angebracht hat. HSE L22 (2014), Absätze 195–197: Not-Halt und verriegelte Schutztüren sind kein Mittel zum Trennen. Im deutschen Recht verlangt § 8 Abs. 5 BetrSichV dasselbe."),
      source: ["lockout-osha-1910-147", "lockout-hse-l22-2014", "lockout-betrsichv"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("What a committee", "Çfarë ndryshoi", "Was ein Ausschuss"), x("changed", "një komitet", "änderte")],
      lead: x(
        "In the same programme, owners were urged to set up a safety committee of managers and workers. A third of the shops had one at the start; 42 of the 105 without one created one. Their gains were larger than in the shops that never did.",
        "Në të njëjtin program, pronarët u nxitën të krijonin një komitet sigurie me drejtues dhe punonjës. Një e treta e punishteve kishin një të tillë në fillim; 42 nga 105 që nuk kishin, e krijuan. Fitimet e tyre ishin më të mëdha se në punishtet që nuk e krijuan kurrë.",
        "Im selben Programm wurden die Inhaber ermutigt, einen Sicherheitsausschuss aus Leitung und Beschäftigten zu bilden. Ein Drittel der Betriebe hatte zu Beginn einen; 42 der 105 ohne Ausschuss gründeten einen. Ihre Fortschritte waren größer als in den Betrieben, die das nie taten."),
      blocks: [
        { type: "example", label: x("Lockout programme score, start → after 12 months (Parker et al., 2016)", "Pikët e programit të bllokimit, fillimi → pas 12 muajsh (Parker et al., 2016)", "Wert des Freischaltprogramms, Beginn → nach 12 Monaten (Parker et al., 2016)"),
          rows: [
            { k: x("Had a committee throughout (51 shops)", "Kishin komitet gjatë gjithë kohës (51 punishte)", "Ausschuss durchgehend (51 Betriebe)"), v: x("72% → 89%", "72% → 89%", "72 % → 89 %") },
            { k: x("Created one during the year (42)", "E krijuan gjatë vitit (42)", "Im Lauf des Jahres gegründet (42)"), v: x("54% → 87%", "54% → 87%", "54 % → 87 %") },
            { k: x("Never had one (63)", "Nuk patën kurrë (63)", "Nie einen gehabt (63)"), v: x("41% → 59%", "41% → 59%", "41 % → 59 %") },
          ],
          text: x(
            "On the machines themselves, shops that created a committee gained 10 points, those without one 3. For the lockout programme, the gap between the two groups was borderline (p = 0.06).",
            "Te vetë makinat, punishtet që krijuan komitet fituan 10 pikë, ato pa komitet 3. Për programin e bllokimit, diferenca mes dy grupeve ishte në kufi (p = 0,06).",
            "An den Maschinen selbst gewannen Betriebe mit neuem Ausschuss 10 Punkte, die ohne 3. Beim Freischaltprogramm war der Unterschied zwischen beiden Gruppen grenzwertig (p = 0,06).") },
        { type: "callout", reading: true, text: x(
          "A procedure written by the people who reach into the machine is more likely to be used than one written for them.",
          "Një procedurë e shkruar nga njerëzit që fusin dorën në makinë ka më shumë gjasa të përdoret se një e shkruar për ta.",
          "Ein Verfahren, das die Menschen schreiben, die in die Maschine greifen, wird eher benutzt als eines, das für sie geschrieben wird.") },
      ],
      note: x(
        "Parker et al. (2016), tables 5 and 6. Shops chose for themselves whether to form a committee, so the groups may differ in other ways; the authors call it a pragmatic trial without a control group. One insurer later stopped the programme. The callout is the editors' reading, not a finding.",
        "Parker et al. (2016), tabelat 5 dhe 6. Punishtet zgjodhën vetë nëse do të krijonin komitet, ndaj grupet mund të ndryshojnë edhe në mënyra të tjera; autorët e quajnë provë pragmatike pa grup kontrolli. Njëra nga kompanitë e sigurimit e ndali më vonë programin. Kutia është lexim i redaksisë, jo gjetje.",
        "Parker et al. (2016), Tabellen 5 und 6. Die Betriebe entschieden selbst über einen Ausschuss, die Gruppen können sich also auch anders unterscheiden; die Autoren sprechen von einer pragmatischen Studie ohne Kontrollgruppe. Einer der Versicherer stellte das Programm später ein. Der Kasten ist die Lesart der Redaktion, kein Befund."),
      source: ["lockout-parker-2016"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Checked once a year,", "Kontrolluar një herë në vit,", "Einmal im Jahr geprüft,"), x("by someone else", "nga dikush tjetër", "von jemand anderem")],
      lead: x(
        "A lockout programme is not measured by the locks in the cupboard. US law asks for a yearly inspection of each procedure in use, by an authorised person who did not apply it, and a record that names the machine, the date and the people. German law asks for clear roles and talk between operators and maintenance.",
        "Një program bllokimi nuk matet me dryrat në dollap. Ligji amerikan kërkon një inspektim vjetor të çdo procedure në përdorim, nga një person i autorizuar që nuk e zbatoi vetë, dhe një regjistrim që emërton makinën, datën dhe njerëzit. Ligji gjerman kërkon role të qarta dhe komunikim mes operatorëve dhe mirëmbajtjes.",
        "Ein Freischaltprogramm misst man nicht an den Schlössern im Schrank. Das US-Recht verlangt eine jährliche Prüfung jedes angewandten Verfahrens durch eine befugte Person, die es nicht selbst angewandt hat, und einen Nachweis mit Maschine, Datum und Personen. Das deutsche Recht verlangt klare Zuständigkeiten und Abstimmung zwischen Bedienung und Instandhaltung."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Procedure", "Procedura", "Verfahren"), p: x("one per machine, with its sources, isolation points and the test", "një për çdo makinë, me burimet, pikat e izolimit dhe provën", "eines pro Maschine, mit Quellen, Trennstellen und Prüfung") },
          { h: x("Inspection", "Inspektimi", "Prüfung"), p: x("at least yearly, watched in use, deviations corrected", "të paktën një herë në vit, e parë në përdorim, shmangiet të korrigjuara", "mindestens jährlich, im Einsatz beobachtet, Abweichungen behoben") },
          { h: x("Training", "Trajnimi", "Unterweisung"), p: x("who may lock out; who works nearby and must never restart", "kush mund të bllokojë; kush punon pranë dhe nuk duhet ta rinisë kurrë", "wer freischalten darf; wer in der Nähe arbeitet und nie wieder einschalten darf") },
          { h: x("Shift change", "Ndërrimi i turnit", "Schichtwechsel"), p: x("locks handed over in an agreed way, never left without an owner", "dryrat dorëzohen në mënyrë të rënë dakord, kurrë pa pronar", "Schlösser nach festem Ablauf übergeben, nie ohne Besitzer") },
          { h: x("Contractors", "Kontraktorët", "Fremdfirmen"), p: x("both employers tell each other their procedures before work starts", "të dy punëdhënësit ia tregojnë njëri-tjetrit procedurat para punës", "beide Arbeitgeber informieren sich vor Beginn über ihre Verfahren") },
        ] },
        { type: "callout", reading: true, text: x(
          "Count the jams cleared without a lock, not only the locks applied.",
          "Numëro bllokimet e zgjidhura pa dry, jo vetëm dryrat e vendosur.",
          "Zählen Sie die Störungen, die ohne Schloss beseitigt wurden, nicht nur die angebrachten Schlösser.") },
      ],
      note: x(
        "OSHA 29 CFR 1910.147(c)(4), (c)(6), (c)(7) and (f)(2)–(4). BetrSichV § 10(3): responsibilities, communication between operating and maintenance staff, devices to release stored energy, and permit systems. Small jobs that are routine and integral to production can use other effective protection in US law.",
        "OSHA 29 CFR 1910.147(c)(4), (c)(6), (c)(7) dhe (f)(2)–(4). BetrSichV § 10(3): përgjegjësitë, komunikimi mes personelit të operimit dhe mirëmbajtjes, pajisjet për lirimin e energjisë së ruajtur dhe sistemet e lejeve. Punët e vogla rutinë që janë pjesë e prodhimit mund të përdorin në ligjin amerikan mbrojtje tjetër efektive.",
        "OSHA 29 CFR 1910.147(c)(4), (c)(6), (c)(7) und (f)(2)–(4). § 10 Abs. 3 BetrSichV: Zuständigkeiten, Kommunikation zwischen Bedien- und Instandhaltungspersonal, Einrichtungen zum Abbau gespeicherter Energie und Freigabesysteme. Kleine, routinemäßige Eingriffe als Teil der Produktion dürfen im US-Recht andere wirksame Schutzmaßnahmen nutzen."),
      source: ["lockout-osha-1910-147", "lockout-betrsichv"],
    },
    {
      id: "tool", tool: "/tools/maintenance-planner/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The lockout card", "Karta e bllokimit", "Die Freischaltkarte"), x("for one machine", "për një makinë", "für eine Maschine")],
      lead: x(
        "Maintenance Planner keeps the tasks of each asset with their intervals and a checklist of up to 20 lines, printed on the weekly work list. The lockout steps of a machine can be that checklist. Breakdowns are logged by cause, jams included: each one is a moment when someone may reach in.",
        "Maintenance Planner mban detyrat e çdo pajisjeje me intervalet e tyre dhe një listë kontrolli deri në 20 rreshta, të printuar te lista javore e punës. Hapat e bllokimit të një makine mund të jenë ajo listë. Prishjet regjistrohen sipas shkakut, përfshirë bllokimet: secila është një çast kur dikush mund të fusë dorën.",
        "Maintenance Planner führt die Aufgaben jeder Anlage mit Intervallen und einer Checkliste von bis zu 20 Zeilen, gedruckt auf der Wochenliste. Die Freischaltschritte einer Maschine können diese Checkliste sein. Ausfälle werden nach Ursache erfasst, Stau und Blockade eingeschlossen: jeder ist ein Moment, in dem jemand hineingreifen könnte."),
      blocks: [
        { type: "form", items: [
          { h: x("Machine and task", "Makina dhe detyra", "Maschine und Tätigkeit"), hint: x("which machine, which job: cleaning, clearing, setting, repair", "cila makinë, cila punë: pastrim, zhbllokim, rregullim, riparim", "welche Maschine, welche Arbeit: Reinigen, Störung, Einrichten, Reparatur") },
          { h: x("Energy sources", "Burimet e energjisë", "Energiequellen"), hint: x("electric, air, hydraulic, steam, gravity, springs: all of them", "elektrike, ajër, hidraulike, avull, gravitet, susta: të gjitha", "Strom, Druckluft, Hydraulik, Dampf, Schwerkraft, Federn: alle") },
          { h: x("Isolation points", "Pikat e izolimit", "Trennstellen"), hint: x("where each one is, and whether it takes a lock", "ku është secila, dhe nëse pranon dry", "wo jede liegt und ob sie ein Schloss aufnimmt") },
          { h: x("Stored energy and test", "Energjia e ruajtur dhe prova", "Restenergie und Prüfung"), hint: x("how it is released; how dead is proved before work", "si lirohet; si provohet që është pa energji para punës", "wie sie abgebaut wird; wie Energiefreiheit vor der Arbeit belegt wird") },
          { h: x("People", "Njerëzit", "Personen"), hint: x("who may lock out; who is told before and after", "kush mund të bllokojë; kujt i thuhet para dhe pas", "wer freischalten darf; wer vorher und nachher informiert wird") },
          { h: x("Release and review", "Lirimi dhe rishikimi", "Freigabe und Überprüfung"), hint: x("area clear, own lock off; inspected on, by", "zona e lirë, dryri i vet hiqet; inspektuar më, nga", "Bereich frei, eigenes Schloss ab; geprüft am, von") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, drawn from OSHA 29 CFR 1910.147(c)(4) and (d)–(e) and HSE L22 (2014), regulation 19; it has not been tested. Maintenance Planner does not lock anything or check a lockout; it plans and records the work. It is not legal advice.",
        "Formulari është propozim i redaksisë, i nxjerrë nga OSHA 29 CFR 1910.147(c)(4) dhe (d)–(e) dhe HSE L22 (2014), rregulla 19; nuk është provuar. Maintenance Planner nuk bllokon asgjë dhe nuk kontrollon një bllokim; planifikon dhe regjistron punën. Nuk është këshillë ligjore.",
        "Das Formular ist ein Vorschlag der Redaktion, abgeleitet aus OSHA 29 CFR 1910.147(c)(4) und (d)–(e) sowie HSE L22 (2014), Regulation 19; es ist nicht geprüft. Maintenance Planner schließt nichts ab und prüft kein Freischalten; es plant und dokumentiert die Arbeit. Es ist keine Rechtsberatung."),
      source: ["lockout-osha-1910-147", "lockout-hse-l22-2014"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
