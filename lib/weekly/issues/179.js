// Management Review, No. 179: The holiday and after: how long the rest of a holiday lasts, what people bring back and
// what they come back to, what the employer owes under German and EU law, and how a manager prepares the week before and
// the week after. Block: People. Facts and their sources: docs/revista/management-review-nr-179.md. Read in full: de Bloom
// et al. (2010), Work & Stress (the authors' copy at KOPS Konstanz), de Bloom et al. (2009), Journal of Occupational
// Health (J-STAGE), Syrek et al. (2018), Work & Stress (the publisher's PDF at the University of Groningen), Nawijn et al.
// (2010), Applied Research in Quality of Life (PubMed Central), the CJEU judgment C-684/16 (Publications Office) and the
// BUrlG, sections 1–13 (in the buzer.de copy; the law's own server did not answer). Not used: de Bloom et al. (2013),
// Speth et al. (2023) and Grant et al. (2025), which did not open in full. Short breaks are in No. 114, overtime in
// No. 102, burnout in No. 29, the shift handover in No. 90.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 179,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The holiday", "Pushimet", "Der Urlaub"), x("and after", "dhe pas tyre", "und danach")],
  sub: x(
    "How long the rest of a holiday lasts once work begins again, what people come back to, what German and EU law ask of the employer, and how a manager prepares the week before and the week after.",
    "Sa zgjat çlodhja e pushimeve sapo rinis puna, çfarë i pret njerëzit kur kthehen, çfarë i kërkon punëdhënësit ligji gjerman dhe ai i BE-së, dhe si e përgatit menaxheri javën para dhe javën pas.",
    "Wie lange die Erholung hält, wenn die Arbeit wieder beginnt, was die Menschen bei der Rückkehr erwartet, was deutsches und EU-Recht vom Arbeitgeber verlangen und wie eine Führungskraft die Woche davor und danach vorbereitet."),
  seo: x(
    "How long a holiday's rest lasts: mood back to its starting level within a week, unfinished work after the break, annual leave law, and a return plan.",
    "Sa zgjat çlodhja e pushimeve: humori kthehet në nivelin e nisjes brenda një jave, puna e pambaruar, ligji për lejen vjetore dhe një plan kthimi.",
    "Wie lange Urlaub wirkt: Die Stimmung ist nach einer Woche auf dem alten Stand. Dazu unerledigte Arbeit, Urlaubsrecht und ein Plan für die Rückkehr."),
  feature: x(
    "Everyone knows the feeling: two days back at work and the holiday seems a month ago. Issue 179 looks at what researchers found when they measured people before, during and after their holidays: how quickly mood, energy and tension return to where they were, why the length of the trip said little about happiness afterwards, and what went with a softer landing after Christmas. It adds what the German leave act and the European Court of Justice ask of employers, and a plan for the week before and the week after.",
    "Të gjithë e njohin ndjesinë: dy ditë në punë dhe pushimet duken sikur ishin para një muaji. Numri 179 shikon çfarë gjetën studiuesit kur i matën njerëzit para, gjatë dhe pas pushimeve: sa shpejt humori, energjia dhe tensioni kthehen aty ku ishin, pse gjatësia e udhëtimit tregoi pak për lumturinë më pas, dhe çfarë shkoi bashkë me një kthim më të butë pas Krishtlindjeve. Shton çfarë u kërkojnë punëdhënësve ligji gjerman i lejes dhe Gjykata Evropiane e Drejtësisë, si dhe një plan për javën para dhe javën pas.",
    "Jeder kennt das Gefühl: zwei Tage wieder bei der Arbeit, und der Urlaub scheint einen Monat her. Ausgabe 179 zeigt, was Forschende fanden, als sie Menschen vor, in und nach dem Urlaub befragten: wie schnell Stimmung, Energie und Anspannung wieder dort sind, wo sie waren, warum die Länge der Reise wenig über das Glück danach sagte und was nach Weihnachten mit einer weicheren Landung einherging. Dazu, was Bundesurlaubsgesetz und Europäischer Gerichtshof von Arbeitgebern verlangen, und ein Plan für die Woche davor und danach."),
  figure: { n: x("1 week", "1 javë", "1 Woche"), by: "de Bloom et al. (2010)", t: x(
    "Within the first week back, mood, energy, tension, health and satisfaction of 96 Dutch workers were at their level from before the holiday.",
    "Brenda javës së parë pas kthimit, humori, energjia, tensioni, shëndeti dhe kënaqësia e 96 punonjësve holandezë ishin në nivelin e para pushimeve.",
    "Binnen der ersten Woche zurück waren Stimmung, Energie, Anspannung, Gesundheit und Zufriedenheit von 96 niederländischen Beschäftigten auf dem Stand vor dem Urlaub.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Real, and quickly gone", "E vërtetë, dhe shpejt e ikur", "Echt und schnell vorbei") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("What waits on the desk", "Çfarë pret mbi tavolinë", "Was auf dem Tisch wartet") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The holiday handover", "Dorëzimi para pushimeve", "Die Urlaubsübergabe") },
  ],
  sources: ["holiday-bloom-2010", "holiday-bloom-2009", "holiday-syrek-2018", "holiday-nawijn-2010", "holiday-cjeu-2018", "holiday-burlg"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "At the end of December, many teams send half their people home and wait for them to come back rested. Managers spend weeks on who may be away and when. Much less thought goes into what happens in the first days back, when the inbox, the backlog and the missed decisions arrive together. This issue asks how long the rest lasts and what a manager can do about it.",
        "Në fund të dhjetorit, shumë ekipe e nisin gjysmën e njerëzve në shtëpi dhe presin që të kthehen të çlodhur. Menaxherët merren me javë të tëra se kush mund të mungojë dhe kur. Shumë më pak mendohet për ditët e para pas kthimit, kur posta, puna e grumbulluar dhe vendimet e humbura mbërrijnë bashkë. Ky numër pyet sa zgjat çlodhja dhe çfarë mund të bëjë një menaxher për të.",
        "Ende Dezember schicken viele Teams die Hälfte ihrer Leute nach Hause und hoffen, dass sie erholt zurückkommen. Führungskräfte planen wochenlang, wer wann fehlen darf. Viel weniger Gedanken gelten den ersten Tagen danach, wenn Postfach, Rückstand und verpasste Entscheidungen zusammen eintreffen. Diese Ausgabe fragt, wie lange die Erholung hält und was eine Führungskraft dafür tun kann."),
      body: x(
        "People feel better on holiday, and the gain is mostly gone within one to four weeks. A longer trip did not make them happier afterwards; a very relaxed one did go with it, for up to two weeks. After Christmas, those with less unfinished work recovered their good mood. The law adds a duty: the employer must make sure leave can really be taken.",
        "Njerëzit ndihen më mirë në pushime, dhe përfitimi ikën kryesisht brenda një deri katër javësh. Një udhëtim më i gjatë nuk i bëri më të lumtur më pas; një shumë i qetë shkoi bashkë me lumturinë, deri në dy javë. Pas Krishtlindjeve, ata me më pak punë të pambaruar e rifituan humorin e mirë. Ligji shton një detyrë: punëdhënësi duhet të sigurojë që leja të merret vërtet.",
        "Im Urlaub geht es Menschen besser, und der Gewinn ist meist nach ein bis vier Wochen fort. Eine längere Reise machte danach nicht glücklicher; eine sehr entspannte ging mit mehr Glück einher, bis zu zwei Wochen lang. Nach Weihnachten fanden jene mit weniger Unerledigtem ihre gute Stimmung wieder. Das Recht fügt eine Pflicht hinzu: Der Arbeitgeber muss dafür sorgen, dass Urlaub wirklich genommen werden kann."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Real, and", "E vërtetë, dhe", "Echt und"), x("quickly gone", "shpejt e ikur", "schnell vorbei")],
      lead: x(
        "In 2008, Dutch researchers followed 96 workers through a winter sports holiday of nine days on average. They asked them how they felt two weeks before, during the trip, and in the first, second and fourth week back at work. The holiday did what people hope: mood and satisfaction rose, tension fell. Then work began again.",
        "Në 2008, studiues holandezë ndoqën 96 punonjës gjatë pushimeve të dimrit në ski, mesatarisht nëntë ditë. I pyetën si ndiheshin dy javë para, gjatë udhëtimit, dhe në javën e parë, të dytë e të katërt pas kthimit në punë. Pushimet bënë atë që shpresojnë njerëzit: humori dhe kënaqësia u rritën, tensioni ra. Pastaj rinisi puna.",
        "2008 begleiteten niederländische Forschende 96 Beschäftigte durch einen Wintersporturlaub von im Schnitt neun Tagen. Sie fragten nach dem Befinden zwei Wochen vorher, während der Reise und in der ersten, zweiten und vierten Arbeitswoche danach. Der Urlaub brachte, was man sich erhofft: bessere Stimmung, mehr Zufriedenheit, weniger Anspannung. Dann begann die Arbeit wieder."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("1 week", "1 javë", "1 Woche"), t: x("until five of six measures were back at their level from before the holiday", "derisa pesë nga gjashtë matje u kthyen në nivelin e para pushimeve", "bis fünf von sechs Werten wieder auf dem Stand vor dem Urlaub waren") },
          { n: x("2–4 weeks", "2–4 javë", "2–4 Wochen"), t: x("for the gain to fade, in part or in full, in the four earlier studies that checked", "derisa përfitimi u zbeh, pjesërisht ose krejt, në katër studimet e mëparshme që e kontrolluan", "bis der Gewinn ganz oder teils verblasst war, in den vier früheren Studien, die nachfragten") },
        ] },
        { type: "p", text: x(
          "Only tiredness behaved differently: it was lowest in the first week back and returned to its old level in the second. A review of seven earlier studies found the same picture: a small gain from the holiday and a small loss after it. Holiday length could not be judged, because only four of the studies reported it.",
          "Vetëm lodhja u soll ndryshe: ishte më e ulët në javën e parë pas kthimit dhe u kthye në nivelin e vjetër në të dytën. Një rishikim i shtatë studimeve të mëparshme gjeti të njëjtën pamje: një përfitim të vogël nga pushimet dhe një humbje të vogël pas tyre. Gjatësia e pushimeve nuk u gjykua dot, sepse e jepnin vetëm katër nga studimet.",
          "Nur die Müdigkeit verhielt sich anders: Sie war in der ersten Woche danach am niedrigsten und in der zweiten wieder auf dem alten Stand. Eine Übersicht über sieben frühere Studien fand dasselbe Bild: einen kleinen Gewinn durch den Urlaub und einen kleinen Verlust danach. Die Dauer ließ sich nicht beurteilen, weil nur vier Studien sie angaben.") },
        { type: "callout", reading: true, text: x(
          "A holiday is not a battery that carries the year. It is a good week that ends. The months around it have to be bearable on their own.",
          "Pushimet nuk janë bateri që mban gjithë vitin. Janë një javë e mirë që mbaron. Muajt rreth tyre duhet të jenë të durueshëm vetë.",
          "Urlaub ist kein Akku für das ganze Jahr. Er ist eine gute Woche, die endet. Die Monate darum herum müssen für sich erträglich sein.") },
      ],
      note: x(
        "de Bloom et al. (2010): self-reports on scales from 1 to 10, winter sports lovers, no control group. de Bloom et al. (2009), a meta-analysis: average effect d = 0.43 for the holiday (7 studies) and −0.38 afterwards (4 studies). Short breaks within the shift are in No. 114, burnout in No. 29.",
        "de Bloom et al. (2010): vetëraportime në shkallë nga 1 deri 10, adhurues të sporteve të dimrit, pa grup kontrolli. de Bloom et al. (2009), meta-analizë: efekt mesatar d = 0,43 për pushimet (7 studime) dhe −0,38 më pas (4 studime). Pushimet e shkurtra brenda turnit janë te Nr. 114, rraskapitja te Nr. 29.",
        "de Bloom et al. (2010): Selbstauskünfte auf Skalen von 1 bis 10, Wintersportfans, keine Kontrollgruppe. de Bloom et al. (2009), eine Metaanalyse: mittlerer Effekt d = 0,43 für den Urlaub (7 Studien) und −0,38 danach (4 Studien). Kurze Pausen in der Schicht stehen in Nr. 114, Burnout in Nr. 29."),
      source: ["holiday-bloom-2010", "holiday-bloom-2009"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Up for a week,", "Një javë lart,", "Eine Woche oben,"), x("then level again", "pastaj si më parë", "dann wie zuvor")],
      lead: x(
        "The same 96 people, five moments, three questions. Mood rose by about a point on a scale from 1 to 10 and energy by almost as much; tension fell by more than a point. In the first week back at work, all three were again within a fifth of a point of where they had started two weeks before the holiday.",
        "Të njëjtët 96 njerëz, pesë çaste, tri pyetje. Humori u rrit me rreth një pikë në një shkallë nga 1 deri 10 dhe energjia gati po aq; tensioni ra me më shumë se një pikë. Në javën e parë në punë, të tria ishin përsëri brenda një të pestës së pikës nga niveli i dy javëve para pushimeve.",
        "Dieselben 96 Menschen, fünf Zeitpunkte, drei Fragen. Die Stimmung stieg um etwa einen Punkt auf einer Skala von 1 bis 10, die Energie um fast ebenso viel; die Anspannung fiel um mehr als einen Punkt. In der ersten Arbeitswoche lagen alle drei wieder höchstens ein Fünftel Punkt neben dem Stand zwei Wochen vor dem Urlaub."),
      blocks: [
        { type: "line", min: 1, max: 10, height: 172, ticks: [2, 4, 6, 8, 10], source: ["holiday-bloom-2010"],
          label: x("Mood (top line), energy (middle) and tension (bottom), mean score from 1 to 10, Netherlands 2008", "Humori (vija lart), energjia (në mes) dhe tensioni (poshtë), pikët mesatare nga 1 deri 10, Holandë 2008", "Stimmung (oben), Energie (Mitte) und Anspannung (unten), Mittelwerte von 1 bis 10, Niederlande 2008"),
          series: [
            { name: x("Mood", "Humori", "Stimmung"), points: [
              { k: x("Before", "Para", "Vorher"), v: 7.28, n: dec("7.28") },
              { k: x("Holiday", "Pushime", "Urlaub"), v: 8.27, n: dec("8.27") },
              { k: x("Week 1", "Java 1", "Woche 1"), v: 7.41, n: dec("7.41") },
              { k: x("Week 2", "Java 2", "Woche 2"), v: 7.28, n: dec("7.28") },
              { k: x("Week 4", "Java 4", "Woche 4"), v: 7.31, n: dec("7.31") },
            ] },
            { name: x("Energy", "Energjia", "Energie"), dim: true, points: [
              { k: x("Before", "Para", "Vorher"), v: 5.90, n: dec("5.90") },
              { k: x("Holiday", "Pushime", "Urlaub"), v: 6.84, n: dec("6.84") },
              { k: x("Week 1", "Java 1", "Woche 1"), v: 5.96, n: dec("5.96") },
              { k: x("Week 2", "Java 2", "Woche 2"), v: 5.90, n: dec("5.90") },
              { k: x("Week 4", "Java 4", "Woche 4"), v: 5.51, n: dec("5.51") },
            ] },
            { name: x("Tension", "Tensioni", "Anspannung"), alert: true, points: [
              { k: x("Before", "Para", "Vorher"), v: 3.43, n: dec("3.43") },
              { k: x("Holiday", "Pushime", "Urlaub"), v: 2.31, n: dec("2.31") },
              { k: x("Week 1", "Java 1", "Woche 1"), v: 3.25, n: dec("3.25") },
              { k: x("Week 2", "Java 2", "Woche 2"), v: 3.55, n: dec("3.55") },
              { k: x("Week 4", "Java 4", "Woche 4"), v: 3.71, n: dec("3.71") },
            ] },
          ] },
        { type: "p", text: x(
          "Sleep quality did not change significantly at any point. The authors suggest that a nine-day trip, with two days of travel and one week away from work, may be a weak dose, and that a longer holiday could work differently. Their study cannot say.",
          "Cilësia e gjumit nuk ndryshoi ndjeshëm në asnjë çast. Autorët mendojnë se një udhëtim nëntëditor, me dy ditë rrugë dhe një javë larg punës, mund të jetë një dozë e dobët, dhe se pushime më të gjata mund të veprojnë ndryshe. Studimi i tyre nuk e thotë dot.",
          "Die Schlafqualität änderte sich zu keinem Zeitpunkt signifikant. Eine Reise von neun Tagen, davon zwei Reisetage und eine Woche fern der Arbeit, sei vielleicht eine schwache Dosis, meinen die Autoren; ein längerer Urlaub könnte anders wirken. Ihre Studie kann das nicht sagen.") },
      ],
      note: x(
        "de Bloom et al. (2010), table 2: mean scores of the workers' own answers in a survey at five moments. Week 1, 2 and 4 are weeks after the return to work. The holidays fell between February and April 2008; 65% of the people were men, their mean age was 44.",
        "de Bloom et al. (2010), tabela 2: pikët mesatare të përgjigjeve të vetë punonjësve në një anketë në pesë çaste. Java 1, 2 dhe 4 janë javët pas kthimit në punë. Pushimet ranë mes shkurtit dhe prillit 2008; 65% e njerëzve ishin burra, mosha mesatare 44 vjeç.",
        "de Bloom et al. (2010), Tabelle 2: Mittelwerte der eigenen Antworten der Beschäftigten in einer Befragung zu fünf Zeitpunkten. Woche 1, 2 und 4 zählen ab der Rückkehr zur Arbeit. Die Urlaube lagen zwischen Februar und April 2008; 65 % waren Männer, das Durchschnittsalter betrug 44 Jahre."),
      source: ["holiday-bloom-2010"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("What waits", "Çfarë pret", "Was auf dem"), x("on the desk", "mbi tavolinë", "Tisch wartet")],
      lead: x(
        "In another Dutch survey, in 2006, 974 people who took a holiday and 556 who did not answered questions about their happiness. The travellers were a little happier before they left. Afterwards there was no difference, and the length of the trip did not matter. How relaxed the holiday had been did go with happiness later.",
        "Në një anketë tjetër holandeze, në 2006, 974 njerëz që shkuan me pushime dhe 556 që nuk shkuan u përgjigjën për lumturinë e tyre. Udhëtarët ishin pak më të lumtur para se të niseshin. Më pas nuk kishte ndryshim, dhe gjatësia e udhëtimit nuk pati rëndësi. Sa të qeta kishin qenë pushimet, kjo shkoi bashkë me lumturinë e mëvonshme.",
        "In einer weiteren niederländischen Befragung von 2006 beantworteten 974 Menschen mit und 556 ohne Urlaubsreise Fragen zu ihrem Glück. Die Reisenden waren vor der Abfahrt etwas glücklicher. Danach gab es keinen Unterschied, und die Länge der Reise spielte keine Rolle. Wie entspannt der Urlaub gewesen war, hing dagegen mit dem Glück danach zusammen."),
      blocks: [
        { type: "hbars", max: 3, source: ["holiday-nawijn-2010"],
          label: x("Mean happiness score after the holiday, by how the holiday felt, Netherlands 2006", "Pikët mesatare të lumturisë pas pushimeve, sipas përjetimit të tyre, Holandë 2006", "Mittlerer Glückswert nach dem Urlaub, je nachdem, wie er erlebt wurde, Niederlande 2006"),
          items: [
            { k: x("Very relaxed", "Shumë të qeta", "Sehr entspannt"), v: 2.64, n: dec("2.64") },
            { k: x("Relaxed", "Të qeta", "Entspannt"), v: 2.16, n: dec("2.16") },
            { k: x("Stressful or neutral", "Me stres ose asnjanëse", "Stressig oder neutral"), v: 1.07, n: dec("1.07"), alert: true },
          ] },
        { type: "p", text: x(
          "A third study asked 145 employees twice a week, for 15 weeks around Christmas. Good mood peaked during the holiday and sank slowly into February. Among those who returned to much unfinished work, it kept falling; among those with less, it rose again within a couple of weeks. People who relaxed at the weekends after the holiday also did better.",
          "Një studim i tretë pyeti 145 punonjës dy herë në javë, për 15 javë rreth Krishtlindjeve. Humori i mirë arriti kulmin gjatë pushimeve dhe ra ngadalë deri në shkurt. Te ata që u kthyen te shumë punë e pambaruar, vazhdoi të binte; te ata me më pak, u rrit përsëri brenda pak javësh. Edhe ata që çlodheshin në fundjavat pas pushimeve ishin më mirë.",
          "Eine dritte Studie befragte 145 Beschäftigte zweimal pro Woche, 15 Wochen rund um Weihnachten. Die gute Stimmung war im Urlaub am höchsten und sank langsam bis in den Februar. Bei denen, auf die viel Unerledigtes wartete, fiel sie weiter; bei denen mit weniger stieg sie binnen weniger Wochen wieder. Auch wer sich an den Wochenenden danach erholte, stand besser da.") },
      ],
      note: x(
        "Nawijn et al. (2010): the score is one positive answer minus the mean of two negative ones; only 81 people found the trip neutral or stressful, and the gain lasted two weeks at most. Syrek et al. (2018): a diary study, 78% women, students with jobs. Both show what goes together; neither proves the cause.",
        "Nawijn et al. (2010): pikët janë një përgjigje pozitive minus mesatarja e dy negativeve; vetëm 81 veta e quajtën udhëtimin asnjanës ose me stres, dhe përfitimi zgjati e shumta dy javë. Syrek et al. (2018): studim me ditar, 78% gra, studentë që punojnë. Të dy tregojnë çfarë shkon bashkë; asnjëri nuk provon shkakun.",
        "Nawijn et al. (2010): Der Wert ist eine positive Antwort minus den Mittelwert zweier negativer; nur 81 Personen fanden die Reise neutral oder stressig, und der Gewinn hielt höchstens zwei Wochen. Syrek et al. (2018): Tagebuchstudie, 78 % Frauen, Studierende mit Beruf. Beide zeigen Zusammenhänge, keine beweist die Ursache."),
      source: ["holiday-nawijn-2010", "holiday-syrek-2018"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Six points", "Gjashtë pika", "Sechs Punkte"), x("around one holiday", "rreth një pushimi", "um einen Urlaub")],
      lead: x(
        "The studies measured the traveller. A manager controls something else: the calendar, the handover and the first days back. Put together, the findings and the law mark six points where a decision at work touches the rest at home. Two of them come before anyone has packed a bag.",
        "Studimet matën udhëtarin. Menaxheri ka në dorë diçka tjetër: kalendarin, dorëzimin dhe ditët e para pas kthimit. Bashkë, gjetjet dhe ligji shënojnë gjashtë pika ku një vendim në punë prek çlodhjen në shtëpi. Dy prej tyre vijnë para se dikush të ketë bërë valixhen.",
        "Die Studien haben die Reisenden gemessen. Eine Führungskraft bestimmt etwas anderes: den Kalender, die Übergabe und die ersten Tage danach. Zusammen markieren Befunde und Gesetz sechs Punkte, an denen eine Entscheidung im Betrieb die Erholung zu Hause berührt. Zwei davon liegen vor dem Kofferpacken."),
      blocks: [
        { type: "timeline", items: [
          { k: x("Year", "Viti", "Jahr"), t: x("plan early, with one long part of two weeks", "plani herët, me një pjesë të gjatë prej dy javësh", "früh planen, mit einem langen Teil von zwei Wochen") },
          { k: x("Before", "Para", "Davor"), t: x("hand over open work; no deadline on the return date", "dorëzo punën e hapur; asnjë afat në ditën e kthimit", "Offenes übergeben; keine Frist am Rückkehrtag") },
          { k: x("Away", "Larg", "Weg"), t: x("someone else decides; no calls, no mail", "vendos dikush tjetër; pa telefonata, pa postë", "jemand anders entscheidet; keine Anrufe, keine Mails") },
          { k: x("Day 1", "Dita 1", "Tag 1"), t: x("what changed, what is still open, what can wait", "çfarë ndryshoi, çfarë mbetet hapur, çfarë pret", "was neu ist, was offen ist, was warten kann") },
          { k: x("Week 1", "Java 1", "Woche 1"), t: x("a lighter plan: mood is back at its old level now", "plan më i lehtë: humori tani është si më parë", "leichterer Plan: Die Stimmung ist jetzt wie vorher") },
          { k: x("Week 4", "Java 4", "Woche 4"), t: x("the holiday is spent; free weekends carry the rest", "pushimet janë harxhuar; çlodhjen e mbajnë fundjavat", "der Urlaub ist verbraucht; freie Wochenenden tragen") },
        ] },
        { type: "callout", reading: true, text: x(
          "The rest is lost at work, so it can be protected at work. The cheapest day to do it is the day before the holiday starts.",
          "Çlodhja humbet në punë, ndaj në punë edhe mund të mbrohet. Dita më e lirë për ta bërë është dita para se të nisin pushimet.",
          "Die Erholung geht bei der Arbeit verloren, also lässt sie sich dort auch schützen. Der günstigste Tag dafür ist der letzte vor dem Urlaub.") },
      ],
      note: x(
        "The six points are the editors' arrangement. Syrek et al. (2018) recommend work schedules that ease the return, deadlines away from the holiday and weekends free of constant availability; none of this was tested as a measure. BUrlG § 7(2) for the long part. CEOs who worked on 70% of their vacation days are in No. 47.",
        "Gjashtë pikat janë renditje e redaksisë. Syrek et al. (2018) këshillojnë orare që e lehtësojnë kthimin, afate larg pushimeve dhe fundjava pa disponueshmëri të përhershme; asgjë nga këto nuk u provua si masë. BUrlG § 7(2) për pjesën e gjatë. Drejtorët që punuan në 70% të ditëve të pushimit janë te Nr. 47.",
        "Die sechs Punkte sind eine Anordnung der Redaktion. Syrek et al. (2018) empfehlen Arbeitspläne, die die Rückkehr erleichtern, Fristen abseits des Urlaubs und Wochenenden ohne ständige Erreichbarkeit; als Maßnahme geprüft wurde nichts davon. BUrlG § 7 Abs. 2 für den langen Teil. CEOs, die an 70 % der Urlaubstage arbeiteten, in Nr. 47."),
      source: ["holiday-syrek-2018", "holiday-bloom-2010", "holiday-burlg"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Leave granted", "Leje e dhënë", "Urlaub gewährt"), x("and leave taken", "dhe leje e marrë", "und genommen")],
      lead: x(
        "A leave balance shows days, not rest. Still, it is the first thing to check, because the duty is on the employer. In 2018 the EU Court of Justice ruled that leave does not simply lapse because nobody asked for it: the employer must encourage people to take it, warn them in good time that it will be lost, and be able to prove both.",
        "Bilanci i lejes tregon ditë, jo çlodhje. Megjithatë është gjëja e parë që duhet parë, sepse detyra është e punëdhënësit. Në 2018 Gjykata e Drejtësisë e BE-së vendosi se leja nuk humbet thjesht pse askush nuk e kërkoi: punëdhënësi duhet t'i nxisë njerëzit ta marrin, t'i paralajmërojë me kohë se do të humbasë, dhe t'i provojë të dyja.",
        "Ein Urlaubskonto zeigt Tage, keine Erholung. Trotzdem kommt es zuerst, denn die Pflicht liegt beim Arbeitgeber. 2018 entschied der EuGH, dass Urlaub nicht einfach verfällt, weil niemand ihn beantragt hat: Der Arbeitgeber muss dazu auffordern, rechtzeitig vor dem Verfall warnen und beides nachweisen können."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Days still open", "Ditë ende të hapura", "Offene Tage"), p: x("per person, each quarter; the legal minimum is 24 working days, Monday to Saturday: four weeks", "për person, çdo tremujor; minimumi ligjor është 24 ditë pune, e hënë deri të shtunë: katër javë", "je Person, jedes Quartal; gesetzlich mindestens 24 Werktage, Montag bis Samstag: vier Wochen") },
          { h: x("One long part", "Një pjesë e gjatë", "Ein langer Teil"), p: x("who has had no block of twelve working days in a row this year?", "kush nuk ka pasur këtë vit një bllok prej dymbëdhjetë ditësh pune radhazi?", "Wer hatte dieses Jahr keinen Block von zwölf Werktagen am Stück?") },
          { h: x("Told in writing", "Thënë me shkrim", "Schriftlich informiert"), p: x("date on which each person was told what is left and when it lapses", "data kur secilit iu tha sa ditë kanë mbetur dhe kur humbasin", "Datum, an dem jede Person erfuhr, was übrig ist und wann es verfällt") },
          { h: x("Contacts while away", "Kontakte gjatë mungesës", "Kontakte während der Abwesenheit"), p: x("how often the person was called or written to, and why", "sa herë iu telefonua ose iu shkrua personit, dhe pse", "wie oft angerufen oder geschrieben wurde und warum") },
          { h: x("Open work on day one", "Puna e hapur ditën e parë", "Offenes am ersten Tag"), p: x("tasks waiting for the person that nobody else could take", "detyrat që prisnin personin dhe s'i mori dot askush tjetër", "Aufgaben, die liegen blieben, weil niemand sie übernehmen konnte") },
        ] },
        { type: "callout", reading: true, text: x(
          "The last row says most about the manager. If everything waited, the person was away and the work was not covered.",
          "Rreshti i fundit tregon më shumë për menaxherin. Nëse priti gjithçka, personi ishte larg dhe puna ishte e pambuluar.",
          "Die letzte Zeile sagt am meisten über die Führung. Wenn alles gewartet hat, war die Person weg und die Arbeit nicht abgedeckt.") },
      ],
      note: x(
        "BUrlG, §§ 3 and 7: leave belongs in the calendar year; carried-over leave must be taken by the end of March. CJEU, C-684/16 (2018), paragraphs 45 to 47: the right may lapse only if the person knowingly chose not to take it. The list is the editors' and was not tested; it is not legal advice.",
        "BUrlG, §§ 3 dhe 7: leja i takon vitit kalendarik; leja e bartur duhet marrë deri në fund të marsit. Gjykata e Drejtësisë e BE-së, C-684/16 (2018), paragrafët 45 deri 47: e drejta mund të humbasë vetëm nëse personi zgjodhi me vetëdije të mos e marrë. Lista është e redaksisë dhe nuk u provua; nuk është këshillë ligjore.",
        "BUrlG, §§ 3 und 7: Urlaub gehört ins Kalenderjahr; übertragener Urlaub ist bis Ende März zu nehmen. EuGH, C-684/16 (2018), Randnummern 45 bis 47: Verfallen darf der Anspruch nur, wenn jemand bewusst verzichtet hat. Die Liste stammt von der Redaktion, ist nicht geprüft und keine Rechtsberatung."),
      source: ["holiday-cjeu-2018", "holiday-burlg"],
    },
    {
      id: "tool", tool: "/tools/shift-handover/", more: "why-the-handover-is-underrated",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The holiday", "Dorëzimi", "Die Urlaubs-"), x("handover", "para pushimeve", "übergabe")],
      lead: x(
        "Shift Handover was built for the change between two shifts, and a holiday is a longer one. It lists open issues, each with a priority, an owner and a due date, and carries the unresolved ones over. It has a field for the heads-up and a check that the next person has read it and asked questions. Fill it in twice: before leaving and on return.",
        "Shift Handover u ndërtua për ndërrimin mes dy turneve, dhe pushimet janë një ndërrim më i gjatë. Rendit çështjet e hapura, secila me prioritet, përgjegjës dhe afat, dhe i bart ato të pazgjidhurat. Ka një fushë për paralajmërimet dhe një kontroll që tjetri e ka lexuar dhe ka bërë pyetje. Plotësoje dy herë: para nisjes dhe në kthim.",
        "Shift Handover ist für den Wechsel zwischen zwei Schichten gebaut, und ein Urlaub ist ein längerer Wechsel. Es listet offene Punkte mit Priorität, Verantwortlichem und Termin und überträgt Ungelöstes. Es hat ein Feld für Hinweise und eine Prüfung, ob die nächste Person gelesen und nachgefragt hat. Zweimal ausfüllen: vor der Abreise und bei der Rückkehr."),
      blocks: [
        { type: "form", items: [
          { h: x("Away and covered by", "Mungon dhe zëvendësohet nga", "Abwesend und vertreten durch"), hint: x("from, to; one name per task, not “the team”", "nga, deri; një emër për detyrë, jo „ekipi“", "von, bis; ein Name je Aufgabe, nicht „das Team“") },
          { h: x("Finish before", "Mbaro para nisjes", "Vorher fertig"), hint: x("the few tasks that would otherwise wait", "detyrat e pakta që përndryshe do të prisnin", "die wenigen Aufgaben, die sonst warten würden") },
          { h: x("Hand over", "Dorëzo", "Übergeben"), hint: x("open issue, owner, due date, what may be decided alone", "çështja e hapur, përgjegjësi, afati, çfarë vendoset pa pyetur", "offener Punkt, Verantwortliche, Termin, was allein entschieden werden darf") },
          { h: x("When to call", "Kur të telefonohet", "Wann anrufen"), hint: x("name the one case, or write: never", "shkruaj rastin e vetëm, ose: kurrë", "den einen Fall nennen oder: nie") },
          { h: x("Day one", "Dita e parë", "Erster Tag"), hint: x("half an hour with the stand-in; no meeting before it", "gjysmë ore me zëvendësuesin; asnjë takim përpara", "halbe Stunde mit der Vertretung; kein Termin davor") },
          { h: x("First two weeks", "Dy javët e para", "Erste zwei Wochen"), hint: x("lighter plan, no overtime, free weekends", "plan më i lehtë, pa orë shtesë, fundjava të lira", "leichterer Plan, keine Überstunden, freie Wochenenden") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, drawn from what went with a slower fade in Syrek et al. (2018); it has not been tested. Shift Handover keeps the list, not the leave balance or the rota. How a shift handover loses information is in No. 90, overtime in No. 102.",
        "Formulari është propozim i redaksisë, i nxjerrë nga ajo që shkoi bashkë me një zbehje më të ngadaltë te Syrek et al. (2018); nuk është provuar. Shift Handover mban listën, jo bilancin e lejes apo grafikun e turneve. Si humbet informacioni në dorëzimin e turnit është te Nr. 90, orët shtesë te Nr. 102.",
        "Das Formular ist ein Vorschlag der Redaktion, abgeleitet aus dem, was bei Syrek et al. (2018) mit langsamerem Verblassen einherging; es ist nicht geprüft. Shift Handover führt die Liste, nicht das Urlaubskonto oder den Dienstplan. Wie Schichtübergaben Informationen verlieren, steht in Nr. 90, Überstunden in Nr. 102."),
      source: ["holiday-syrek-2018"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
