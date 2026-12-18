// Management Review, No. 160: The evacuation, how long leaving really takes: what survivors of the North Tower of the
// World Trade Center did before they reached the stairs, nine filmed drills in Canadian offices and apartment buildings,
// the five points a German drill must check, and a record for the next drill. Block: Operations. Closes the fourth
// series. Facts and their sources: docs/revista/management-review-nr-160.md. Read in full: Proulx, Kaufman & Pineau
// (1996, NRC Canada, IRC-IR-711; the image tables of the appendix only looked at) and Proulx, Pineau & Kaufman (1996,
// HFES proceedings). Read in part: NIST NCSTAR 1-7 (2005), the executive summary, chapter 4 on the survey and the fire
// drills, chapter 6 on the reaction in WTC 1 and chapter 11, the findings; ASR A2.3 (edition of March 2022, last
// amended 2024), sections 1 to 5, 10 and 11. Not repeated: the treatise's Volume 19 names the fire drill in passing,
// No. 63 an evacuation task in passing, No. 90 the shift handover. No issue has the evacuation as its topic.
import { x } from "../common.js";

const pcs = (n) => x(`${n}%`, `${n}%`, `${n} %`);
const mm = (s) => x(s, s, s);

export default {
  number: 160,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The evacuation:", "Evakuimi:", "Die Räumung:"), x("how long leaving really takes", "sa zgjat vërtet largimi", "wie lange Hinausgehen wirklich dauert")],
  sub: x(
    "What survivors of the North Tower did before they reached the stairs, nine filmed drills in offices and apartment buildings, the drill that stops at the stairwell door, the five points a drill must check, and a record for the next one.",
    "Çfarë bënë të mbijetuarit e Kullës Veriore para se të arrinin te shkallët, nëntë ushtrime të filmuara në zyra dhe pallate, ushtrimi që ndalet te dera e shkallëve, pesë pikat që duhet të kontrollojë një ushtrim, dhe një regjistër për tjetrin.",
    "Was Überlebende des Nordturms taten, bevor sie die Treppe erreichten, neun gefilmte Übungen in Büros und Wohnhäusern, die Übung, die an der Treppenhaustür endet, fünf Punkte, die eine Übung prüfen muss, und ein Protokoll für die nächste."),
  seo: x(
    "Evacuation: why people start late, what nine filmed drills measured, the drill that skips the stairs, the five points to check, and a record for drills.",
    "Evakuimi: pse njerëzit nisen vonë, çfarë matën nëntë ushtrime të filmuara, ushtrimi pa shkallë, pesë pikat për t'u kontrolluar, regjistri i ushtrimit.",
    "Räumung: warum Menschen spät losgehen, was neun gefilmte Übungen maßen, die Übung ohne Treppe, die fünf Prüfpunkte und ein Protokoll für Übungen."),
  feature: x(
    "Escape plans count the metres to the exit. The minutes are mostly lost before the first step: understanding what the alarm means, fetching a coat, waiting for a colleague. Issue 160, the last of the fourth series, starts with the North Tower of the World Trade Center, measures nine filmed drills, shows the five points a German drill must check, and ends with a record for the next one.",
    "Planet e evakuimit numërojnë metrat deri te dalja. Minutat humbasin kryesisht para hapit të parë: të kuptosh çfarë do të thotë alarmi, të marrësh pallton, të presësh një koleg. Numri 160, i fundit i serisë së katërt, nis me Kullën Veriore të Qendrës Botërore të Tregtisë, mat nëntë ushtrime të filmuara, tregon pesë pikat që duhet të kontrollojë një ushtrim gjerman, dhe mbyllet me një regjistër për tjetrin.",
    "Fluchtpläne zählen die Meter bis zum Ausgang. Die Minuten gehen meist vor dem ersten Schritt verloren: verstehen, was der Alarm bedeutet, den Mantel holen, auf Kollegen warten. Ausgabe 160, die letzte der vierten Reihe, beginnt mit dem Nordturm des World Trade Center, misst neun gefilmte Übungen, zeigt fünf Punkte, die eine deutsche Übung prüfen muss, und endet mit einem Protokoll für die nächste."),
  figure: { n: mm("0:36–9:42"), by: "Proulx, Pineau & Kaufman (1996)", t: x(
    "Average minutes from the alarm to the first step, in nine filmed drills in Canadian offices and apartment buildings, 1993–1995.",
    "Minutat mesatare nga alarmi deri te hapi i parë, në nëntë ushtrime të filmuara në zyra dhe pallate në Kanada, 1993–1995.",
    "Durchschnittliche Minuten vom Alarm bis zum ersten Schritt, in neun gefilmten Übungen in kanadischen Büro- und Wohnhäusern, 1993–1995.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Before the stairs", "Para shkallëve", "Vor der Treppe") },
    { page: "numbers", kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: x("Nine drills, one stopwatch", "Nëntë ushtrime, një kronometër", "Neun Übungen, eine Stoppuhr") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("A record for the next drill", "Një regjistër për ushtrimin tjetër", "Ein Protokoll für die nächste Übung") },
  ],
  sources: ["evac-nist-ncstar-1-7", "evac-proulx-1996-ir711", "evac-proulx-1996-hfes", "evac-asr-a2-3"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "An alarm sounds in an office, a hotel, a warehouse. How long until the building is empty? Most plans answer with the walk: the length of the corridor, the number of floors, the width of the stairs. The US inquiry into the World Trade Center put it in two quantities: the time people need to get out, and the time they have.",
        "Një alarm bie në një zyrë, një hotel, një magazinë. Sa kohë duhet derisa ndërtesa të boshatiset? Shumica e planeve përgjigjen me ecjen: gjatësinë e korridorit, numrin e kateve, gjerësinë e shkallëve. Hetimi amerikan për Qendrën Botërore të Tregtisë e tha me dy madhësi: kohën që u duhet njerëzve për të dalë, dhe kohën që kanë.",
        "Ein Alarm ertönt im Büro, im Hotel, im Lager. Wie lange dauert es, bis das Gebäude leer ist? Die meisten Pläne antworten mit dem Weg: Länge des Flurs, Zahl der Stockwerke, Breite der Treppe. Die US-Untersuchung zum World Trade Center fasste es in zwei Größen: die Zeit, die Menschen zum Hinausgehen brauchen, und die Zeit, die sie haben."),
      body: x(
        "This issue is about the part of the first time that plans leave out: the minutes between hearing the alarm and taking the first step. They can be measured, and a drill can be built to measure them.",
        "Ky numër flet për pjesën e kohës së parë që planet e lënë jashtë: minutat mes dëgjimit të alarmit dhe hapit të parë. Ato mund të maten, dhe një ushtrim mund të ndërtohet për t'i matur.",
        "Diese Ausgabe handelt vom Teil der ersten Zeit, den Pläne auslassen: den Minuten zwischen dem Hören des Alarms und dem ersten Schritt. Man kann sie messen, und eine Übung lässt sich so anlegen, dass sie sie misst."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Before", "Para", "Vor der"), x("the stairs", "shkallëve", "Treppe")],
      lead: x(
        "On 11 September 2001, after the North Tower was hit, people below the impact did not leave at once. The median wait before starting was 3 minutes up to floor 76 and 5 minutes near the impact. On the stairs, the average survivor then took about 48 seconds per floor. What happened in the minutes before?",
        "Më 11 shtator 2001, pasi u godit Kulla Veriore, njerëzit poshtë goditjes nuk u larguan menjëherë. Pritja mesatare (mediana) para nisjes ishte 3 minuta deri në katin 76 dhe 5 minuta pranë goditjes. Në shkallë, i mbijetuari mesatar pastaj harxhoi rreth 48 sekonda për kat. Çfarë ndodhi në minutat para?",
        "Am 11. September 2001, nachdem der Nordturm getroffen war, gingen die Menschen unterhalb des Einschlags nicht sofort. Der Median der Wartezeit bis zum Aufbruch lag bis Stock 76 bei 3 Minuten, nahe dem Einschlag bei 5. Auf der Treppe brauchte der durchschnittliche Überlebende dann etwa 48 Sekunden pro Stockwerk. Was geschah in den Minuten davor?"),
      blocks: [
        { type: "hbars", max: 100, source: ["evac-nist-ncstar-1-7"],
          label: x("What survivors of the North Tower did before leaving, % of 440", "Çfarë bënë të mbijetuarit e Kullës Veriore para se të dilnin, % e 440", "Was Überlebende des Nordturms vor dem Aufbruch taten, % von 440"),
          items: [
            { k: x("Talked to others", "Folën me të tjerët", "Mit anderen gesprochen"), v: 70, n: pcs(70), alert: true },
            { k: x("Gathered personal items", "Mblodhën sendet personale", "Sachen gepackt"), v: 46, n: pcs(46) },
            { k: x("Helped others", "Ndihmuan të tjerët", "Anderen geholfen"), v: 30, n: pcs(30) },
            { k: x("Searched for others", "Kërkuan të tjerët", "Andere gesucht"), v: 23, n: pcs(23) },
            { k: x("Talked on the telephone", "Folën në telefon", "Telefoniert"), v: 16, n: pcs(16) },
          ] },
        { type: "p", text: x(
          "28% looked for more information about what had happened; 43% of them did not find it. The inquiry found that cues such as smoke, damage or fire led people to look for information, and the search led to preparations that delayed the start.",
          "28% kërkuan më shumë informacion për atë që kishte ndodhur; 43% e tyre nuk e gjetën. Hetimi gjeti se shenjat si tymi, dëmtimet ose zjarri i shtynë njerëzit të kërkonin informacion, dhe kërkimi solli përgatitje që e vonuan nisjen.",
          "28 % suchten nach mehr Information über das Geschehen; 43 % davon fanden sie nicht. Die Untersuchung fand, dass Hinweise wie Rauch, Schäden oder Feuer zur Suche nach Information führten und die Suche zu Vorbereitungen, die den Aufbruch verzögerten.") },
      ],
      note: x(
        "NIST NCSTAR 1-7 (2005), chapter 6, tables 6-2 and 6-3, and chapter 11: telephone interviews with 803 survivors of both towers, here the 440 from the North Tower; several answers per person. About 87% of all occupants got out, over 99% of those below the impact.",
        "NIST NCSTAR 1-7 (2005), kapitulli 6, tabelat 6-2 dhe 6-3, dhe kapitulli 11: intervista me telefon me 803 të mbijetuar nga të dyja kullat, këtu 440 nga Kulla Veriore; disa përgjigje për person. Rreth 87% e të gjithë të pranishmëve dolën, mbi 99% e atyre poshtë goditjes.",
        "NIST NCSTAR 1-7 (2005), Kapitel 6, Tabellen 6-2 und 6-3, und Kapitel 11: Telefoninterviews mit 803 Überlebenden beider Türme, hier die 440 aus dem Nordturm; mehrere Antworten je Person. Etwa 87 % aller Anwesenden kamen hinaus, über 99 % derer unterhalb des Einschlags."),
      source: ["evac-nist-ncstar-1-7"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Nine drills,", "Nëntë ushtrime,", "Neun Übungen,"), x("one stopwatch", "një kronometër", "eine Stoppuhr")],
      lead: x(
        "Canadian researchers filmed evacuation drills in two office and seven apartment buildings between 1993 and 1995. In the offices, nobody was told it was only a drill. For each person they timed the start and the exit.",
        "Studiues kanadezë filmuan ushtrime evakuimi në dy ndërtesa zyrash dhe shtatë pallate mes 1993 dhe 1995. Në zyra, askujt nuk iu tha se ishte vetëm ushtrim. Për çdo person matën nisjen dhe daljen.",
        "Kanadische Forschende filmten zwischen 1993 und 1995 Räumungsübungen in zwei Büro- und sieben Wohnhäusern. In den Büros sagte niemand, dass es nur eine Übung war. Für jede Person maßen sie Aufbruch und Austritt."),
      blocks: [
        { type: "dumbbell", from: x("Start", "Nisja", "Aufbruch"), to: x("Out", "Jashtë", "Draußen"), min: 0, max: 11, rowH: 26, source: ["evac-proulx-1996-hfes"],
          label: x("Average minutes from the alarm, five of the nine buildings", "Minutat mesatare nga alarmi, pesë nga nëntë ndërtesat", "Durchschnittliche Minuten ab Alarm, fünf der neun Gebäude"),
          rows: [
            { k: x("Office, London", "Zyra, London", "Büro, London"), a: 0.6, an: mm("0:36"), b: 1.78, bn: mm("1:47") },
            { k: x("Office, Ottawa", "Zyra, Otava", "Büro, Ottawa"), a: 1.05, an: mm("1:03"), b: 2.67, bn: mm("2:40") },
            { k: x("Apartments, A", "Pallat, A", "Wohnhaus, A"), a: 2.5, an: mm("2:30"), b: 3.08, bn: mm("3:05") },
            { k: x("Apartments, B", "Pallat, B", "Wohnhaus, B"), a: 5.32, an: mm("5:19"), b: 6.23, bn: mm("6:14") },
            { k: x("Apartments, C", "Pallat, C", "Wohnhaus, C"), a: 9.7, an: mm("9:42"), b: 10.95, bn: mm("10:57"), alert: true },
          ] },
        { type: "p", text: x(
          "Once moving, people needed between about one and two minutes to get out in every building. The difference was the start. In three of four mid-rise apartment buildings, 17% to 25% of residents said the alarm was not loud enough.",
          "Pasi nisën, njerëzve u duhej rreth një deri në dy minuta për të dalë në çdo ndërtesë. Dallimi ishte te nisja. Në tre nga katër pallatet e mesme, 17% deri në 25% e banorëve thanë se alarmi nuk dëgjohej mjaftueshëm.",
          "Einmal unterwegs, brauchten die Menschen in jedem Gebäude etwa ein bis zwei Minuten bis nach draußen. Der Unterschied lag im Aufbruch. In drei von vier mittelhohen Wohnhäusern sagten 17 % bis 25 % der Bewohner, der Alarm sei nicht laut genug.") },
      ],
      note: x(
        "Proulx, Pineau & Kaufman (1996), table 1, minutes:seconds; A, B, C are the editors' labels for mid-rise 1, the third high-rise and mid-rise 3. In Ottawa, cooler weather sent people for coats, and closed offices hid colleagues who were leaving (Proulx, Kaufman & Pineau, 1996).",
        "Proulx, Pineau & Kaufman (1996), tabela 1, minuta:sekonda; A, B, C janë emërtime të redaksisë për pallatin e mesëm 1, pallatin e lartë të tretë dhe pallatin e mesëm 3. Në Otava, moti më i ftohtë i çoi njerëzit të merrnin palltot, dhe zyrat e mbyllura fshihnin kolegët që po dilnin (Proulx, Kaufman & Pineau, 1996).",
        "Proulx, Pineau & Kaufman (1996), Tabelle 1, Minuten:Sekunden; A, B, C sind Bezeichnungen der Redaktion für Mittelhochhaus 1, das dritte Hochhaus und Mittelhochhaus 3. In Ottawa holten die Menschen bei kühlerem Wetter ihre Mäntel, und geschlossene Büros verbargen Kollegen, die schon gingen (Proulx, Kaufman & Pineau, 1996)."),
      source: ["evac-proulx-1996-hfes", "evac-proulx-1996-ir711"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Two clocks", "Dy ora", "Zwei Uhren"), x("and five steps", "dhe pesë hapa", "und fünf Schritte")],
      lead: x(
        "The inquiry's two quantities can be read as two clocks: the time the fire leaves, and the time people need. Plans tend to count only the walk. The editors split the time needed into five steps, each with something that can be done about it.",
        "Dy madhësitë e hetimit mund të lexohen si dy ora: koha që lë zjarri, dhe koha që u duhet njerëzve. Planet zakonisht numërojnë vetëm ecjen. Redaksia e ndan kohën e nevojshme në pesë hapa, secili me diçka që mund të bëhet për të.",
        "Die zwei Größen der Untersuchung lassen sich als zwei Uhren lesen: die Zeit, die das Feuer lässt, und die Zeit, die Menschen brauchen. Pläne zählen meist nur den Weg. Die Redaktion teilt die benötigte Zeit in fünf Schritte, jeden mit einem Hebel."),
      blocks: [
        { type: "steps", items: [
          { h: x("Hear", "Dëgjo", "Hören"), p: x("the alarm reaches every room, also behind closed doors", "alarmi arrin në çdo dhomë, edhe pas dyerve të mbyllura", "der Alarm erreicht jeden Raum, auch hinter geschlossenen Türen") },
          { h: x("Understand", "Kupto", "Verstehen"), p: x("people know what this signal means and what to do now", "njerëzit e dinë çfarë do të thotë ky sinjal dhe çfarë të bëjnë tani", "alle wissen, was dieses Signal bedeutet und was jetzt zu tun ist") },
          { h: x("Go", "Nisu", "Aufbrechen"), p: x("no coat, no files, no waiting; wardens lead the floor", "pa pallto, pa dosje, pa pritur; përgjegjësit e katit udhëheqin", "kein Mantel, keine Dateien, kein Warten; Helfer führen das Stockwerk") },
          { h: x("Move", "Ec", "Gehen"), p: x("the nearest exit, not the usual one; stairs, not the lift", "dalja më e afërt, jo ajo e zakonshme; shkallët, jo ashensori", "der nächste Ausgang, nicht der gewohnte; Treppe, nicht Aufzug") },
          { h: x("Count", "Numëro", "Zählen"), p: x("at the assembly point: who is out, who is missing", "te pika e grumbullimit: kush është jashtë, kush mungon", "am Sammelplatz: wer draußen ist, wer fehlt") },
        ] },
        { type: "callout", reading: true, text: x(
          "A plan that measures only the walk measures the shortest part.",
          "Një plan që mat vetëm ecjen, mat pjesën më të shkurtër.",
          "Ein Plan, der nur den Weg misst, misst den kürzesten Teil.") },
      ],
      note: x(
        "The two quantities are from NIST NCSTAR 1-7 (2005); the five steps are the editors' model, drawn from it and from Proulx, Kaufman & Pineau (1996), where 21% and 23% thought the alarm meant a real fire and none of the office staff took the lifts. It has not been tested.",
        "Dy madhësitë janë nga NIST NCSTAR 1-7 (2005); pesë hapat janë modeli i redaksisë, i nxjerrë prej tij dhe nga Proulx, Kaufman & Pineau (1996), ku 21% dhe 23% menduan se alarmi tregonte zjarr të vërtetë dhe askush nga zyrat nuk mori ashensorin. Nuk është provuar.",
        "Die zwei Größen stammen aus NIST NCSTAR 1-7 (2005); die fünf Schritte sind das Modell der Redaktion, abgeleitet daraus und aus Proulx, Kaufman & Pineau (1996), wo 21 % und 23 % den Alarm für einen echten Brand hielten und niemand aus den Büros den Aufzug nahm. Es ist nicht geprüft."),
      source: ["evac-nist-ncstar-1-7", "evac-proulx-1996-ir711"],
    },
    {
      id: "research",
      kicker: x("What the research found", "Çfarë gjeti kërkimi", "Was die Forschung fand"),
      title: [x("The drill that stops", "Ushtrimi që ndalet", "Die Übung, die an der"), x("at the stairwell door", "te dera e shkallëve", "Treppenhaustür endet")],
      lead: x(
        "Two thirds of the surveyed survivors had taken part in at least one fire drill in the twelve months before. Of these, 93% had been shown the nearest stairwell. Of those shown it, 82% did not enter or use it during the drill. A city law of 1973 forbade making occupants use the stairs in drills.",
        "Dy të tretat e të mbijetuarve të anketuar kishin marrë pjesë në të paktën një ushtrim zjarri në dymbëdhjetë muajt para. Prej tyre, 93% ishin njohur me shkallët më të afërta. Nga këta, 82% nuk hynë dhe nuk i përdorën gjatë ushtrimit. Një ligj i qytetit i vitit 1973 ndalonte detyrimin e njerëzve për të përdorur shkallët në ushtrime.",
        "Zwei Drittel der befragten Überlebenden hatten in den zwölf Monaten davor an mindestens einer Brandschutzübung teilgenommen. 93 % davon war das nächste Treppenhaus gezeigt worden. Von diesen betraten oder nutzten 82 % es bei der Übung nicht. Ein Stadtgesetz von 1973 verbot, Menschen bei Übungen zur Treppe zu verpflichten."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pcs(51), t: x("of the survivors had never used a stairwell in the towers before that day", "e të mbijetuarve nuk kishin përdorur kurrë shkallët e kullave para asaj dite", "der Überlebenden hatten vor jenem Tag nie ein Treppenhaus der Türme benutzt") },
          { n: pcs(54), t: x("of those on one London staircase should have taken another, nearer one", "e atyre në një shkallë në London duhej të kishin marrë një tjetër, më të afërt", "derer auf einer Londoner Treppe hätten eine andere, nähere nehmen sollen") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("The familiar way", "Rruga e njohur", "Der gewohnte Weg"), p: x("in Ottawa only 18.3% left by a staircase they never use", "në Otava vetëm 18,3% dolën nga një shkallë që nuk e përdorin kurrë", "in Ottawa gingen nur 18,3 % über eine Treppe, die sie nie nutzen") },
          { h: x("Real or not", "E vërtetë apo jo", "Echt oder nicht"), p: x("those who thought the fire real were almost twice as likely to save files first", "ata që e menduan zjarrin të vërtetë ishin gati dy herë më shpesh që ruanin dosjet më parë", "wer den Brand für echt hielt, sicherte fast doppelt so oft erst Dateien") },
          { h: x("The wardens", "Përgjegjësit", "Die Helfer"), p: x("those who started at once were mostly trained floor wardens in helmets", "ata që nisën menjëherë ishin kryesisht përgjegjësit e trajnuar të katit me helmeta", "wer sofort aufbrach, war meist ein geschulter Etagenhelfer mit Helm") },
        ] },
      ],
      note: x(
        "NIST NCSTAR 1-7 (2005), chapter 4 (fire drills, the law is New York City's Local Law 5) and chapter 11; Proulx, Kaufman & Pineau (1996), the London and Ottawa drills. On how a near miss shapes the next decision, see No. 63; the drill held while a puddle was ignored is in Volume 19 of the treatise.",
        "NIST NCSTAR 1-7 (2005), kapitulli 4 (ushtrimet e zjarrit, ligji është Local Law 5 i qytetit të Nju Jorkut) dhe kapitulli 11; Proulx, Kaufman & Pineau (1996), ushtrimet në London dhe Otava. Si e formëson një rrezik i shmangur vendimin tjetër, shih Nr. 63; ushtrimi i zjarrit ndërsa një pellg u la pas dore është te vëllimi 19 i traktatit.",
        "NIST NCSTAR 1-7 (2005), Kapitel 4 (Brandschutzübungen, das Gesetz ist New Yorks Local Law 5) und Kapitel 11; Proulx, Kaufman & Pineau (1996), die Übungen in London und Ottawa. Wie ein Beinaheunfall die nächste Entscheidung prägt, steht in Nr. 63; die Übung neben der übersehenen Pfütze in Band 19 des Traktats."),
      source: ["evac-nist-ncstar-1-7", "evac-proulx-1996-ir711"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Five points", "Pesë pika", "Fünf Punkte,"), x("a drill must check", "që duhet të kontrollojë ushtrimi", "die eine Übung prüft")],
      lead: x(
        "In Germany, where a workplace needs an escape and rescue plan, the technical rule on escape routes asks for evacuation drills at regular intervals. Each drill should check at least five things. Practice has shown repeating it every 2 to 5 years to work.",
        "Në Gjermani, kur një vend pune ka nevojë për plan shpëtimi, rregulli teknik për rrugët e daljes kërkon ushtrime evakuimi në intervale të rregullta. Çdo ushtrim duhet të kontrollojë të paktën pesë gjëra. Praktika ka treguar se përsëritja çdo 2 deri në 5 vjet funksionon.",
        "In Deutschland verlangt die Technische Regel für Fluchtwege, wo ein Flucht- und Rettungsplan nötig ist, Evakuierungsübungen in regelmäßigen Abständen. Jede soll mindestens fünf Dinge prüfen. In der Praxis hat sich bewährt, sie alle 2 bis 5 Jahre zu wiederholen."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("1. Raised", "1. Dhënia", "1. Auslösen"), p: x("the alarm can be raised at once, at any time", "alarmi mund të jepet menjëherë, në çdo kohë", "der Alarm lässt sich jederzeit sofort auslösen") },
          { h: x("2. Reached", "2. Arritja", "2. Erreichen"), p: x("it reaches the people who are there", "arrin te njerëzit që janë aty", "er erreicht die Anwesenden") },
          { h: x("3. Understood", "3. Kuptimi", "3. Verstehen"), p: x("they know what it means and act on it", "ata e dinë çfarë do të thotë dhe veprojnë", "sie wissen, was er bedeutet, und handeln") },
          { h: x("4. Used", "4. Përdorimi", "4. Nutzen"), p: x("the escape routes can be used quickly and safely", "rrugët e daljes përdoren shpejt dhe sigurt", "die Fluchtwege sind schnell und sicher nutzbar") },
          { h: x("5. Empty", "5. Boshatisja", "5. Leer"), p: x("the areas to be cleared are free of people", "zonat që duhen boshatisur janë pa njerëz", "die zu räumenden Bereiche sind frei von Personen") },
        ] },
        { type: "p", text: x(
          "Staff must be instructed on the routes at least once a year, with the plan and ideally a walk along them; those with tasks in an evacuation, too. A main escape route may be at most 35 metres long in rooms with normal fire risk. Lifts are not part of it.",
          "Punonjësit duhet të udhëzohen për rrugët të paktën një herë në vit, me planin dhe mundësisht një ecje përgjatë tyre; edhe ata që kanë detyra në evakuim. Rruga kryesore e daljes mund të jetë deri në 35 metra në dhoma me rrezik normal zjarri. Ashensorët nuk janë pjesë e saj.",
          "Beschäftigte sind mindestens jährlich über die Fluchtwege zu unterweisen, mit dem Plan und möglichst einer Begehung; Beschäftigte mit Aufgaben bei der Evakuierung ebenso. Ein Hauptfluchtweg darf bei normaler Brandgefährdung höchstens 35 Meter lang sein. Aufzüge gehören nicht dazu.") },
      ],
      note: x(
        "ASR A2.3 (2022, last amended 2024), sections 4, 5 and 11. The rule asks what to check, not how many minutes it may take; a lift is allowed only if built and approved for escape. Instruction and drill are distinct: the yearly one is instruction, the drill comes every few years.",
        "ASR A2.3 (2022, ndryshuar së fundi më 2024), seksionet 4, 5 dhe 11. Rregulli thotë çfarë të kontrollohet, jo sa minuta mund të zgjasë; ashensori lejohet vetëm nëse është ndërtuar dhe miratuar për shpëtim. Udhëzimi dhe ushtrimi janë të ndryshëm: çdo vit bëhet udhëzimi, ushtrimi vjen pas disa vitesh.",
        "ASR A2.3 (2022, zuletzt geändert 2024), Abschnitte 4, 5 und 11. Die Regel sagt, was zu prüfen ist, nicht wie viele Minuten es dauern darf; ein Aufzug ist nur zulässig, wenn er für die Flucht geeignet und zugelassen ist. Unterweisung und Übung sind verschieden: jährlich die Unterweisung, die Übung alle paar Jahre."),
      source: ["evac-asr-a2-3"],
    },
    {
      id: "tool", tool: "/tools/gemba-walk/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("A record", "Një regjistër", "Ein Protokoll"), x("for the next drill", "për ushtrimin tjetër", "für die nächste Übung")],
      lead: x(
        "Gemba Walk runs layered checks on the floor with yes, no or not applicable, and turns findings into actions with an owner. Its hotel template already asks the area manager each week whether fire exits and escape routes are free and the signs lit. A team can save its own questions per layer. Add these for the day of the drill.",
        "Gemba Walk drejton kontrolle me nivele në terren me po, jo ose nuk zbatohet, dhe i kthen gjetjet në veprime me përgjegjës. Shablloni i tij për hotelet e pyet tashmë menaxherin e zonës çdo javë nëse daljet e zjarrit dhe rrugët e daljes janë të lira dhe shenjat të ndezura. Ekipi mund të ruajë pyetjet e veta për çdo nivel. Shtoji këto për ditën e ushtrimit.",
        "Gemba Walk führt gestufte Prüfungen vor Ort mit Ja, Nein oder entfällt und macht Befunde zu Maßnahmen mit Verantwortlichen. Die Hotelvorlage fragt die Bereichsleitung schon jede Woche, ob Notausgänge und Fluchtwege frei und die Zeichen beleuchtet sind. Ein Team kann eigene Fragen je Ebene speichern. Ergänzen Sie diese für den Übungstag."),
      blocks: [
        { type: "form", items: [
          { h: x("Raised", "Dhënë", "Ausgelöst"), hint: x("time the alarm started; from where it was raised", "ora kur nisi alarmi; nga ku u dha", "Uhrzeit des Alarms; wo ausgelöst") },
          { h: x("Heard", "Dëgjuar", "Gehört"), hint: x("rooms where it was not heard: closed offices, stores, cold rooms", "dhomat ku nuk u dëgjua: zyra të mbyllura, depo, dhoma të ftohta", "Räume, in denen er nicht zu hören war: Einzelbüros, Lager, Kühlräume") },
          { h: x("First moving, last out", "I pari në lëvizje, i fundit jashtë", "Erster unterwegs, Letzter draußen"), hint: x("minutes:seconds after the alarm, at each exit", "minuta:sekonda pas alarmit, te çdo dalje", "Minuten:Sekunden nach dem Alarm, an jedem Ausgang") },
          { h: x("What held people back", "Çfarë i mbajti njerëzit", "Was Menschen aufhielt"), hint: x("coats, files, waiting for someone, asking what was going on", "pallto, dosje, pritje për dikë, pyetje se çfarë po ndodhte", "Mäntel, Dateien, Warten auf jemanden, Nachfragen") },
          { h: x("Which exit", "Cila dalje", "Welcher Ausgang"), hint: x("nearest or usual? lift used? any door blocked or locked?", "më e afërta apo e zakonshmja? u përdor ashensori? ndonjë derë e bllokuar?", "nächster oder gewohnter? Aufzug benutzt? Tür verstellt oder zu?") },
          { h: x("Counted", "Numëruar", "Gezählt"), hint: x("time the count was complete; who was missing and why", "ora kur numërimi u plotësua; kush mungonte dhe pse", "Uhrzeit der vollständigen Zählung; wer fehlte und warum") },
        ] },
      ],
      note: x(
        "The record is the editors' proposal, built on the five points of ASR A2.3 (2022) and the delays measured by Proulx, Kaufman & Pineau (1996); it has not been tested. Gemba Walk records answers and actions; it does not time the drill or count people. It is not legal advice.",
        "Regjistri është propozim i redaksisë, i ndërtuar mbi pesë pikat e ASR A2.3 (2022) dhe vonesat e matura nga Proulx, Kaufman & Pineau (1996); nuk është provuar. Gemba Walk regjistron përgjigjet dhe veprimet; nuk e mat kohën e ushtrimit dhe nuk numëron njerëzit. Nuk është këshillë ligjore.",
        "Das Protokoll ist ein Vorschlag der Redaktion, gestützt auf die fünf Punkte der ASR A2.3 (2022) und die von Proulx, Kaufman & Pineau (1996) gemessenen Verzögerungen; es ist nicht geprüft. Gemba Walk erfasst Antworten und Maßnahmen; es misst die Übung nicht und zählt keine Personen. Es ist keine Rechtsberatung."),
      source: ["evac-asr-a2-3", "evac-proulx-1996-ir711"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
