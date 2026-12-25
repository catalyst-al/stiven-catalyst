// Management Review, No. 185: Hand hygiene: how many of the washes that are due take place, where they get lost during the
// work, what the shift and the skin have to do with it, and how the way to the sink is designed. Block: Operations. Facts
// and their sources: docs/revista/management-review-nr-185.md. Read in full: Green et al. (2006) and Green et al. (2007),
// Journal of Food Protection (the CDC's copies in the UNT web archive); Dai et al. (2015), the authors' manuscript (its text;
// the online companion was not read); Hübner et al. (2010), BMC Infectious Diseases. Read in parts: Regulation (EC) No
// 852/2004, Annex II (all of it, nothing else), and TRGS 401 (2024), sections 2, 3.3.6, 5.6 and the part on health checks.
// Not used: Stedman-Smith et al. (2015), read in full, says much the same as Hübner. The effect of being watched is in
// No. 112, checklists in No. 85, gloves and cuts in No. 170, food temperature in No. 120, sickness absence in No. 92.
import { x, pc } from "../common.js";

const dec = (n, d = 1) => x(n.toFixed(d), n.toFixed(d).replace(".", ","), n.toFixed(d).replace(".", ","));

export default {
  number: 185,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The wash", "Larja", "Das Händewaschen,"), x("that is skipped", "që kapërcehet", "das ausfällt")],
  sub: x(
    "How many of the hand washes that are due take place, at which moments they get lost, why the end of the shift is worse than its start, and how a workplace makes the wash short, near and seldom needed.",
    "Sa nga larjet e duarve që duhen bëhen vërtet, në cilat çaste humbasin, pse fundi i turnit është më i dobët se fillimi, dhe si e bën një vend pune larjen të shkurtër, të afërt dhe rrallë të nevojshme.",
    "Wie viele der fälligen Händewaschungen stattfinden, in welchen Momenten sie verloren gehen, warum das Schichtende schlechter ist als der Anfang und wie ein Betrieb das Waschen kurz, nah und selten nötig macht."),
  seo: x(
    "Hand hygiene at work: only 27% of due washes were done properly in one kitchen study. Where washes get lost, the skin limit, and a map of the way to the sink.",
    "Higjiena e duarve në punë: në një studim kuzhinash vetëm 27% e larjeve u bënë si duhet. Ku humbasin, kufiri i lëkurës dhe rruga te lavamani.",
    "Händehygiene im Betrieb: In einer Küchenstudie waren nur 27 % der fälligen Waschungen richtig. Wo sie ausfallen, was die Haut verträgt, der Weg zum Becken."),
  feature: x(
    "Everybody knows that hands must be washed, and the sign above the sink says so again. Observers in American restaurant kitchens counted what happened: in 27% of the moments that called for a wash, it was done properly. In hospitals with electronic badges, compliance fell from the first hour of the shift to the last. Issue 185 treats the skipped wash as a question of work design: how often it is due, how far the sink is, what the gloves hide, and how much washing the skin can take.",
    "Të gjithë e dinë se duart duhen larë, dhe tabela mbi lavaman e thotë edhe një herë. Vëzhguesit në kuzhinat e restoranteve amerikane numëruan çfarë ndodhte: në 27% të çasteve që kërkonin larje, ajo u bë si duhet. Në spitale me distinktivë elektronikë, zbatimi ra nga ora e parë e turnit te e fundit. Numri 185 e trajton larjen e kapërcyer si çështje të organizimit të punës: sa shpesh duhet, sa larg është lavamani, çfarë fshehin dorashkat, dhe sa larje duron lëkura.",
    "Alle wissen, dass man sich die Hände wäscht, und das Schild über dem Becken sagt es noch einmal. Beobachter in amerikanischen Restaurantküchen zählten, was geschah: In 27 % der Momente, die eine Waschung verlangten, fand sie richtig statt. In Kliniken mit elektronischen Ausweisen sank die Quote von der ersten bis zur letzten Stunde der Schicht. Ausgabe 185 behandelt die ausgelassene Waschung als Frage der Arbeitsgestaltung: wie oft sie fällig ist, wie weit das Becken entfernt ist, was Handschuhe verdecken und wie viel Waschen die Haut verträgt."),
  figure: { n: pc(27), by: "Green et al. (2006)", t: x(
    "Share of 2,195 activities in US restaurant kitchens calling for a hand wash in which it was done properly: water, soap, dry hands.",
    "Pjesa e 2.195 veprimeve në kuzhina restorantesh në SHBA që kërkonin larje duarsh, në të cilat ajo u bë si duhet: ujë, sapun, tharje.",
    "Anteil an 2.195 Tätigkeiten in US-Restaurantküchen, die eine Händewaschung verlangten, bei denen sie richtig stattfand: Wasser, Seife, Abtrocknen.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Nine times an hour", "Nëntë herë në orë", "Neunmal in der Stunde") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The last hour washes less", "Ora e fundit lahet më pak", "Die letzte Stunde wäscht weniger") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Draw the way to the sink", "Vizato rrugën te lavamani", "Den Weg zum Becken zeichnen") },
  ],
  sources: ["handwash-green-2006", "handwash-green-2007", "handwash-dai-2015", "handwash-huebner-2010", "handwash-eu-852-2004", "handwash-trgs-401"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A skipped wash leaves no trace. The plate looks the same, the room looks the same, and nobody can point to the hands that carried something from one place to the next. So the usual answer is another poster. This issue leaves the poster on the wall and asks a different question: could a careful person do every wash the work demands, on a busy evening, without stopping the work?",
        "Një larje e kapërcyer nuk lë gjurmë. Pjata duket njësoj, dhoma duket njësoj, dhe askush nuk mund të tregojë duart që çuan diçka nga një vend te tjetri. Prandaj përgjigjja e zakonshme është një tabelë tjetër. Ky numër e lë tabelën në mur dhe pyet diçka tjetër: a do të mundej një njeri i kujdesshëm t'i bënte të gjitha larjet që kërkon puna, në një mbrëmje të ngarkuar, pa e ndalur punën?",
        "Eine ausgelassene Waschung hinterlässt keine Spur. Der Teller sieht gleich aus, das Zimmer auch, und niemand kann auf die Hände zeigen, die etwas weitergetragen haben. Die übliche Antwort ist deshalb ein weiteres Plakat. Diese Ausgabe lässt das Plakat hängen und fragt anders: Könnte ein sorgfältiger Mensch an einem vollen Abend jede Waschung schaffen, die die Arbeit verlangt, ohne die Arbeit anzuhalten?"),
      body: x(
        "Knowing is seldom what is missing. Washes get lost when the pace rises, when gloves are on, when the sink is out of sight and late in a long shift. Asking for more washing also has a limit, because every wash costs the skin. The better plan has three parts: need fewer washes, make each one easy, and count them now and then.",
        "Dija është rrallë ajo që mungon. Larjet humbasin kur shtohet ritmi, kur ka dorashka, kur lavamani nuk duket dhe vonë në një turn të gjatë. Edhe kërkesa për më shumë larje ka një kufi, sepse çdo larje i kushton lëkurës. Plani më i mirë ka tri pjesë: të duhen më pak larje, secila të jetë e lehtë, dhe të numërohen herë pas here.",
        "Am Wissen fehlt es selten. Waschungen gehen verloren, wenn das Tempo steigt, wenn Handschuhe getragen werden, wenn das Becken nicht zu sehen ist und spät in einer langen Schicht. Auch die Forderung nach mehr Waschen hat eine Grenze, denn jede Waschung kostet die Haut etwas. Der bessere Plan hat drei Teile: weniger Waschungen nötig machen, jede leicht machen und ab und zu zählen."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Nine times", "Nëntë herë", "Neunmal"), x("an hour", "në orë", "in der Stunde")],
      lead: x(
        "In 2004, observers stood in 321 restaurant kitchens in six American states and followed one worker in each. They noted every moment that calls for a wash: before preparing food, after raw meat, after dirty plates, after touching the face. The typical worker had 8.6 such moments an hour. In 27% of all of them, the hands were washed properly.",
        "Në 2004, vëzhguesit qëndruan në 321 kuzhina restorantesh në gjashtë shtete amerikane dhe ndoqën nga një punonjës. Ata shënuan çdo çast që kërkon larje: para përgatitjes së ushqimit, pas mishit të papjekur, pas enëve të pista, pas prekjes së fytyrës. Punonjësi tipik kishte 8,6 çaste të tilla në orë. Në 27% të të gjithave, duart u lanë si duhet.",
        "2004 standen Beobachter in 321 Restaurantküchen in sechs US-Bundesstaaten und folgten je einer Person. Sie notierten jeden Moment, der eine Waschung verlangt: vor der Zubereitung, nach rohem Fleisch, nach schmutzigem Geschirr, nach dem Griff ins Gesicht. Typisch waren 8,6 solche Momente pro Stunde. In 27 % aller Fälle wurden die Hände richtig gewaschen."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec(8.6), t: x("moments an hour that call for a wash, for the typical worker", "çaste në orë që kërkojnë larje, për punonjësin tipik", "Momente pro Stunde, die eine Waschung verlangen, im typischen Fall") },
          { n: x("3 min", "3 min", "3 min"), t: x("almost, of every hour for washing alone, at 20 seconds a wash", "gati, nga çdo orë vetëm për larje, me 20 sekonda secila", "fast, von jeder Stunde allein fürs Waschen, bei je 20 Sekunden") },
        ] },
        { type: "p", text: x(
          "The three minutes leave out the way to the sink and back. Someone who does everything right leaves the work eight or nine times an hour, each time while an order waits. The researchers therefore looked beyond training: restaurants should consider arranging the preparation so that fewer washes are needed in the first place.",
          "Tre minutat nuk e përfshijnë rrugën te lavamani dhe kthimin. Kush bën gjithçka si duhet, largohet nga puna tetë ose nëntë herë në orë, çdo herë ndërkohë që pret një porosi. Prandaj studiuesit panë përtej trajnimit: restorantet duhet të mendojnë ta organizojnë përgatitjen ashtu që të duhen më pak larje që në fillim.",
          "Die drei Minuten enthalten den Weg zum Becken und zurück nicht. Wer alles richtig macht, verlässt die Arbeit acht- oder neunmal pro Stunde, jedes Mal, während eine Bestellung wartet. Die Forschenden sahen deshalb über Schulung hinaus: Restaurants sollten prüfen, ob sich die Zubereitung so ordnen lässt, dass weniger Waschungen nötig sind.") },
        { type: "callout", reading: true, text: x(
          "A rule that takes nine trips an hour is a rule about the layout. The person at the end of it only shows whether the layout works.",
          "Një rregull që kërkon nëntë vajtje në orë është rregull për vendosjen e vendit të punës. Njeriu në fund të tij vetëm tregon nëse ajo funksionon.",
          "Eine Regel, die neun Gänge pro Stunde verlangt, ist eine Regel über die Anordnung. Der Mensch am Ende zeigt nur, ob sie funktioniert.") },
      ],
      note: x(
        "Green et al. (2006): 2,195 activities; 8.6 is the median, estimated from short observations. “Properly” means gloves off, running water, soap and dried hands. 41% of the eligible restaurants took part, and an observer stood in the kitchen; the authors expect the real figures to be lower. The effect of being watched is in No. 112.",
        "Green et al. (2006): 2.195 veprime; 8,6 është mediana, e vlerësuar nga vëzhgime të shkurtra. „Si duhet“ do të thotë pa dorashka, ujë i rrjedhshëm, sapun dhe duar të thara. Morën pjesë 41% e restoranteve të përshtatshme, dhe në kuzhinë rrinte një vëzhgues; autorët presin që shifrat reale të jenë më të ulëta. Efekti i vëzhgimit është te Nr. 112.",
        "Green et al. (2006): 2.195 Tätigkeiten; 8,6 ist der Median, geschätzt aus kurzen Beobachtungen. „Richtig“ heißt: Handschuhe aus, fließendes Wasser, Seife, abgetrocknet. 41 % der geeigneten Restaurants nahmen teil, und jemand stand beobachtend in der Küche; die Autoren halten die echten Werte eher für niedriger. Zum Beobachtungseffekt siehe Nr. 112."),
      source: ["handwash-green-2006", "handwash-green-2007"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The moments", "Çastet", "Die Momente,"), x("that slip", "që ikin", "die entgleiten")],
      lead: x(
        "Not every wash is skipped equally often. Before preparing food, four in ten were done properly. After raw meat or fish and after dirty plates and tools it was fewer than one in four, and after touching the face, hair or body one in ten. The moments people see as part of the job do best. The ones that happen by the way do worst.",
        "Jo çdo larje kapërcehet njësoj shpesh. Para përgatitjes së ushqimit, katër nga dhjetë u bënë si duhet. Pas mishit a peshkut të papjekur dhe pas enëve e veglave të pista, më pak se një nga katër, dhe pas prekjes së fytyrës, flokëve a trupit, një nga dhjetë. Çastet që njerëzit i shohin si pjesë të punës dalin më mirë. Ato që ndodhin kalimthi dalin më keq.",
        "Nicht jede Waschung fällt gleich oft aus. Vor der Zubereitung waren vier von zehn richtig. Nach rohem Fleisch oder Fisch und nach schmutzigem Geschirr und Gerät war es weniger als eine von vier, nach dem Griff an Gesicht, Haar oder Körper eine von zehn. Momente, die als Teil der Arbeit gelten, schneiden am besten ab. Die beiläufigen am schlechtesten."),
      blocks: [
        { type: "hbars", max: 50, source: ["handwash-green-2006"],
          label: x("Hands washed properly, % of the moments that called for it, US restaurants 2004", "Duar të lara si duhet, % e çasteve që e kërkonin, restorante në SHBA 2004", "Hände richtig gewaschen, % der Momente, die es verlangten, US-Restaurants 2004"),
          items: [
            { k: x("Before preparing food", "Para përgatitjes së ushqimit", "Vor der Zubereitung"), v: 41, n: pc(41) },
            { k: x("Before putting on gloves", "Para veshjes së dorashkave", "Vor dem Anziehen von Handschuhen"), v: 30, n: pc(30) },
            { k: x("After eating or coughing", "Pas ngrënies ose kollës", "Nach Essen oder Husten"), v: 26, n: pc(26) },
            { k: x("After raw animal products", "Pas produkteve të papjekura shtazore", "Nach rohen tierischen Produkten"), v: 23, n: pc(23) },
            { k: x("After dirty equipment", "Pas enëve e veglave të pista", "Nach schmutzigem Gerät"), v: 23, n: pc(23) },
            { k: x("After touching the body", "Pas prekjes së trupit", "Nach Berühren des Körpers"), v: 10, n: pc(10), alert: true },
          ] },
        { type: "p", text: x(
          "Gloves did not fill the gap. Where gloves were worn at the moment a wash was due, 16% of the washes were proper; without gloves it was 30%. In most of those cases the gloves were not even taken off. A glove that goes from the raw chicken to the salad carries what a hand would carry. It only feels clean to the person inside it.",
          "Dorashkat nuk e mbushën boshllëkun. Ku kishte dorashka në çastin që duhej larja, 16% e larjeve ishin si duhet; pa dorashka ishin 30%. Në shumicën e këtyre rasteve dorashkat as nuk u hoqën. Një dorashkë që shkon nga pula e papjekur te sallata çon atë që do të çonte dora. Vetëm atij që e ka veshur i duket e pastër.",
          "Handschuhe schlossen die Lücke nicht. Wurden sie getragen, als eine Waschung fällig war, waren 16 % der Waschungen richtig; ohne Handschuhe waren es 30 %. Meist wurden die Handschuhe nicht einmal ausgezogen. Ein Handschuh, der vom rohen Huhn zum Salat wandert, trägt weiter, was eine Hand tragen würde. Nur für die Person darin fühlt er sich sauber an.") },
      ],
      note: x(
        "Green et al. (2006), table 4: the share is counted per activity, from 90 (eating or coughing) to 786 (dirty equipment). Each worker appears with several activities. The study shows that gloves and fewer washes go together; it cannot say that gloves cause it. The chicken and the salad are the editors' example. Gloves and cuts are in No. 170.",
        "Green et al. (2006), tabela 4: pjesa numërohet për veprime, nga 90 (ngrënie a kollë) deri 786 (enë të pista). Çdo punonjës shfaqet me disa veprime. Studimi tregon se dorashkat dhe më pak larje shkojnë bashkë; nuk mund të thotë se dorashkat e shkaktojnë. Pula dhe sallata janë shembull i redaksisë. Dorashkat dhe prerjet janë te Nr. 170.",
        "Green et al. (2006), Tabelle 4: Der Anteil zählt Tätigkeiten, von 90 (Essen, Husten) bis 786 (schmutziges Gerät). Jede Person kommt mit mehreren vor. Handschuhe und weniger Waschen treten zusammen auf; dass Handschuhe die Ursache sind, kann die Studie nicht sagen. Huhn und Salat sind ein Beispiel der Redaktion. Handschuhe und Schnitte: Nr. 170."),
      source: ["handwash-green-2006"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Five places", "Pesë vende", "Fünf Stellen,"), x("where it gets lost", "ku humbet", "an denen es fehlt")],
      lead: x(
        "The same observers asked in a second analysis what a proper wash went together with. Training counted, but so did things no training changes: the pace, the number of sinks, whether the worker could see one. All of it explained only a small part of the differences. Read as a checklist of the workplace, it gives five questions.",
        "Të njëjtët vëzhgues pyetën në një analizë të dytë me çfarë shkonte bashkë larja si duhet. Trajnimi kishte peshë, por po ashtu gjëra që asnjë trajnim nuk i ndryshon: ritmi, numri i lavamanëve, nëse punonjësi e shihte njërin. Të gjitha bashkë shpjeguan vetëm një pjesë të vogël të dallimeve. Si listë pyetjesh për vendin e punës, japin pesë pyetje.",
        "Dieselben Beobachter fragten in einer zweiten Auswertung, womit richtiges Waschen zusammengeht. Schulung zählte, aber ebenso, was keine Schulung ändert: das Tempo, die Zahl der Becken, ob eines zu sehen war. Alles zusammen erklärte nur einen kleinen Teil der Unterschiede. Als Fragen an den Arbeitsplatz gelesen, ergibt es fünf."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Need", "Nevoja", "Bedarf"), p: x("Can tasks be grouped so that dirty work ends before clean work starts?", "A mund të grupohen detyrat, që puna e pistë të mbarojë para se të nisë e pastra?", "Lassen sich Aufgaben bündeln, sodass Schmutziges endet, bevor Sauberes beginnt?") },
          { h: x("Way", "Rruga", "Weg"), p: x("Is a sink in sight from the place of work? The odds of a proper wash were 1.9 times as high.", "A duket një lavaman nga vendi i punës? Shanset për larje si duhet ishin 1,9 herë më të larta.", "Ist vom Arbeitsplatz ein Becken zu sehen? Die Chance auf richtiges Waschen war 1,9-mal so hoch.") },
          { h: x("Pace", "Ritmi", "Tempo"), p: x("Who takes over for the 20 seconds? With busy workers the odds were less than half as high.", "Kush e mban punën për ato 20 sekonda? Te punonjësit e ngarkuar shanset ishin më pak se gjysma.", "Wer übernimmt für die 20 Sekunden? Bei viel Betrieb war die Chance weniger als halb so hoch.") },
          { h: x("Gloves", "Dorashkat", "Handschuhe"), p: x("Is it written when they come off, and who sees it?", "A është shkruar kur hiqen, dhe kush e sheh?", "Steht geschrieben, wann sie ausgezogen werden, und wer sieht es?") },
          { h: x("Supplies", "Furnizimi", "Material"), p: x("Soap and dry towels at every sink, all shift? If a step was left out, it was usually the soap.", "Sapun dhe peshqirë të thatë te çdo lavaman, gjithë turnin? Kur mungonte një hap, zakonisht ishte sapuni.", "Seife und trockene Tücher an jedem Becken, die ganze Schicht? Fehlte ein Schritt, war es meist die Seife.") },
        ] },
        { type: "p", text: x(
          "European food law puts the sink before the poster. It asks for enough washbasins, “suitably located and designated for cleaning hands”, with hot and cold running water, something to clean the hands and something to dry them hygienically. Since 2021 it also asks the managers for “sufficient resources” to handle food safely. A basin full of pans is hard to square with that.",
          "E drejta evropiane e ushqimit e vë lavamanin para tabelës. Ajo kërkon mjaft lavamanë, në vend të përshtatshëm dhe të caktuar për larjen e duarve, me ujë të ngrohtë e të ftohtë të rrjedhshëm, me diçka për pastrim dhe diçka për tharje higjienike. Që nga 2021 kërkon edhe „burime të mjaftueshme“ për trajtim të sigurt të ushqimit. Një lavaman plot me tigana vështirë se pajtohet me këtë.",
          "Das europäische Lebensmittelrecht stellt das Becken vor das Plakat. Es verlangt genügend Handwaschbecken an geeigneten Stellen, mit Warm- und Kaltwasser, mit Mitteln zum Waschen und zum hygienischen Trocknen der Hände. Seit 2021 verlangt es auch ausreichende Ressourcen für den sicheren Umgang mit Lebensmitteln. Ein Becken voller Pfannen passt dazu schlecht.") },
      ],
      note: x(
        "Green et al. (2007): odds ratios 1.93 (95% interval 1.15–3.23) for a sink in sight and 0.45 (0.30–0.66) for busy workers; training 1.81. Observed together, not proven as causes: whoever washes often may choose a place near the sink. Regulation (EC) No 852/2004, Annex II, chapters I and XIa. The five questions are the editors'. Not legal advice.",
        "Green et al. (2007): raporte shansesh 1,93 (intervali 95%: 1,15–3,23) për lavaman që duket dhe 0,45 (0,30–0,66) për punonjës të ngarkuar; trajnimi 1,81. U vunë re bashkë, nuk u provuan si shkaqe: kush lahet shpesh mund të zgjedhë vend pranë lavamanit. Rregullorja (KE) 852/2004, shtojca II, kapitujt I dhe XIa. Pesë pyetjet janë të redaksisë. Nuk është këshillë ligjore.",
        "Green et al. (2007): Odds Ratios 1,93 (95-%-Intervall 1,15–3,23) für ein sichtbares Becken, 0,45 (0,30–0,66) bei viel Betrieb; Schulung 1,81. Gemeinsam beobachtet, nicht als Ursachen belegt: Wer oft wäscht, wählt vielleicht den Platz am Becken. Verordnung (EG) Nr. 852/2004, Anhang II, Kapitel I und XIa. Die fünf Fragen sind von der Redaktion. Keine Rechtsberatung."),
      source: ["handwash-green-2007", "handwash-green-2006", "handwash-eu-852-2004"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The last hour", "Ora e fundit", "Die letzte Stunde"), x("washes less", "lahet më pak", "wäscht weniger")],
      lead: x(
        "Badges and sensors in 35 American hospitals recorded 13.7 million moments between 2010 and 2013 in which 4,157 caregivers should have cleaned their hands. The average rate was 38%. In the first hour of a shift it was 42.6%, in the last hour of a twelve-hour shift 34.8%. Even with each person compared only with themselves, the fall remains.",
        "Distinktivë dhe sensorë në 35 spitale amerikane regjistruan mes 2010 dhe 2013 13,7 milionë çaste në të cilat 4.157 punonjës të kujdesit duhej t'i pastronin duart. Mesatarja ishte 38%. Në orën e parë të turnit ishte 42,6%, në orën e fundit të një turni dymbëdhjetëorësh 34,8%. Edhe kur secili krahasohet vetëm me veten, rënia mbetet.",
        "Ausweise und Sensoren in 35 US-Kliniken erfassten zwischen 2010 und 2013 13,7 Millionen Momente, in denen 4.157 Beschäftigte am Patienten ihre Hände hätten reinigen sollen. Im Schnitt taten sie es in 38 %. In der ersten Stunde der Schicht waren es 42,6 %, in der letzten einer Zwölfstundenschicht 34,8 %. Auch wenn man jede Person nur mit sich selbst vergleicht, bleibt der Rückgang."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pc(42.6), t: x("of the due moments met in the first hour of the shift", "e çasteve të duhura u plotësuan në orën e parë të turnit", "der fälligen Momente genutzt, erste Stunde der Schicht") },
          { n: pc(34.8), t: x("in the last hour of a typical twelve-hour shift", "në orën e fundit të një turni tipik dymbëdhjetëorësh", "in der letzten Stunde einer typischen Zwölfstundenschicht") },
        ] },
        { type: "p", text: x(
          "The drop was steeper on intense shifts and after a week with more hours. The authors explain it with tiredness; they could not measure it. For managers the point is simpler: the end of the shift needs the easiest wash, and a reminder given at nine in the morning has worn off by then.",
          "Rënia ishte më e fortë në turne të ngarkuara dhe pas një jave me më shumë orë. Autorët e shpjegojnë me lodhjen; nuk mundën ta matnin. Për drejtuesit gjëja është më e thjeshtë: fundi i turnit ka nevojë për larjen më të lehtë, dhe një kujtesë e dhënë në nëntë të mëngjesit deri atëherë ka humbur forcën.",
          "Der Rückgang war in dichten Schichten und nach Wochen mit mehr Stunden steiler. Die Autoren erklären ihn mit Ermüdung; messen konnten sie sie nicht. Für Führungskräfte ist es einfacher: Das Schichtende braucht die leichteste Waschung, und eine Erinnerung um neun Uhr früh hat bis dahin nachgelassen.") },
        { type: "p", text: x(
          "Does it matter in an office? In public offices in a German city, 64 employees were given hand rub for the desk and asked to use it at least five times a day; 65 carried on as before. In a year, 27 of the 64 and 44 of the 65 reported a cold. Days off work for colds hardly differed.",
          "A ka rëndësi në zyrë? Në zyra publike të një qyteti gjerman, 64 punonjës morën dezinfektues duarsh për tryezën dhe u këshilluan ta përdornin të paktën pesë herë në ditë; 65 vazhduan si më parë. Brenda një viti, 27 nga 64 dhe 44 nga 65 raportuan të ftohur. Ditët e munguara për të ftohura pothuaj nuk ndryshuan.",
          "Zählt das auch im Büro? In Behörden einer deutschen Stadt bekamen 64 Beschäftigte Händedesinfektion an den Schreibtisch und den Rat, sie mindestens fünfmal täglich zu nutzen; 65 machten weiter wie bisher. Binnen eines Jahres meldeten 27 der 64 und 44 der 65 eine Erkältung. Die Fehltage wegen Erkältung unterschieden sich kaum.") },
      ],
      note: x(
        "Dai et al. (2015): a moment is entering or leaving a patient's room for at least 20 seconds; the authors' manuscript was read. Hübner et al. (2010): random assignment, but colds were self-reported, everybody knew their group, and 129 of 850 invited were analysed; one author worked for the maker of the hand rub, two had research money from it before.",
        "Dai et al. (2015): një çast është hyrja ose dalja nga dhoma e pacientit me qëndrim të paktën 20 sekonda; u lexua dorëshkrimi i autorëve. Hübner et al. (2010): ndarje me short, por të ftohurat i raportuan vetë, secili e dinte grupin e vet, dhe u analizuan 129 nga 850 të ftuar; një autor punonte te prodhuesi i dezinfektuesit, dy kishin marrë para për kërkim prej tij më parë.",
        "Dai et al. (2015): Ein Moment ist das Betreten oder Verlassen eines Patientenzimmers bei mindestens 20 Sekunden Aufenthalt; gelesen wurde das Autorenmanuskript. Hübner et al. (2010): Zuteilung per Los, aber Erkältungen nach Selbstauskunft, Gruppe bekannt, 129 von 850 Eingeladenen ausgewertet; ein Autor arbeitete beim Hersteller des Mittels, zwei erhielten früher Forschungsgeld von ihm."),
      source: ["handwash-dai-2015", "handwash-huebner-2010"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Count the washes,", "Numëro larjet,", "Waschungen zählen,"), x("and the skin", "dhe lëkurën", "Haut ansehen")],
      lead: x(
        "More washing is not free. In Germany, washing the hands 15 times or more in a working day already counts as wet work, a strain on the skin that the employer has to assess. Set beside 8.6 moments an hour, that line is reached in under two hours. So count two things: how many washes are done, and how many are asked for.",
        "Më shumë larje nuk është falas. Në Gjermani, larja e duarve 15 herë a më shumë në një ditë pune quhet tashmë punë me lagështi, një ngarkesë për lëkurën që punëdhënësi duhet ta vlerësojë. Përballë 8,6 çasteve në orë, ky kufi arrihet për më pak se dy orë. Prandaj numëro dy gjëra: sa larje bëhen, dhe sa kërkohen.",
        "Mehr Waschen ist nicht umsonst. In Deutschland gilt Händewaschen ab 15-mal am Arbeitstag bereits als Feuchtarbeit, eine Belastung der Haut, die der Arbeitgeber beurteilen muss. Bei 8,6 Momenten pro Stunde ist diese Grenze nach weniger als zwei Stunden erreicht. Zählen Sie deshalb zweierlei: wie viele Waschungen stattfinden und wie viele verlangt werden."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Moments due", "Çastet e duhura", "Fällige Momente"), p: x("one worker, one hour, a quiet and a busy one", "një punonjës, një orë, një e qetë dhe një e ngarkuar", "eine Person, eine Stunde, einmal ruhig, einmal voll") },
          { h: x("Washes done", "Larjet e bëra", "Erfolgte Waschungen"), p: x("with soap and dry hands; start and end of the shift apart", "me sapun dhe duar të thara; fillimi dhe fundi i turnit veç", "mit Seife und trockenen Händen; Schichtanfang und Schichtende getrennt") },
          { h: x("15 a day", "15 në ditë", "15 am Tag"), p: x("from here to 24, a preventive health check has to be offered", "nga këtu deri 24, duhet ofruar kontroll mjekësor parandalues", "von hier bis 24 ist arbeitsmedizinische Vorsorge anzubieten") },
          { h: x("25 a day", "25 në ditë", "25 am Tag"), p: x("from here on, the check is compulsory", "nga këtu e tutje, kontrolli është i detyrueshëm", "ab hier ist die Vorsorge Pflicht") },
          { h: x("Skin", "Lëkura", "Haut"), p: x("who has dry, red or cracked hands, asked in private", "kush i ka duart e thata, të kuqe a të plasaritura, pyetur veçmas", "wer trockene, rote oder rissige Hände hat, unter vier Augen gefragt") },
        ] },
        { type: "callout", reading: true, text: x(
          "Sore hands wash less. A team with cracked skin should first get a different plan, then a different rule.",
          "Duart e dëmtuara lahen më pak. Një ekip me lëkurë të plasaritur ka nevojë së pari për një plan tjetër, pastaj për një rregull tjetër.",
          "Wunde Hände waschen seltener. Ein Team mit rissiger Haut braucht zuerst einen anderen Plan, dann eine andere Regel.") },
      ],
      note: x(
        "TRGS 401 (2024), 2, 5.6 and the part on health checks: spread wet work over several people; on health wards, with no visible dirt, disinfect rather than wash, as it strains the skin less. Two hours is the editors' sum and assumes every wash is done. That sore hands wash less is their assumption, not a finding. Not legal advice.",
        "TRGS 401 (2024), 2, 5.6 dhe pjesa për kontrollet mjekësore: punën me lagështi ndaje mes disa vetave; në shërbimin shëndetësor, pa papastërti të dukshme, më mirë dezinfektim se larje, sepse e ngarkon lëkurën më pak. Dy orët janë llogari e redaksisë, nëse bëhet çdo larje. Që duart e dëmtuara lahen më pak është supozim i saj, jo gjetje. Nuk është këshillë ligjore.",
        "TRGS 401 (2024), 2, 5.6 und der Teil zur Vorsorge: Feuchtarbeit auf mehrere verteilen; im Gesundheitsdienst ohne sichtbaren Schmutz lieber desinfizieren als waschen, weil es die Haut weniger belastet. Zwei Stunden rechnet die Redaktion, falls jede Waschung erfolgt. Dass wunde Hände seltener waschen, ist ihre Annahme, kein Befund. Keine Rechtsberatung."),
      source: ["handwash-trgs-401", "handwash-green-2006"],
    },
    {
      id: "tool", tool: "/tools/spaghetti-diagram/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The way", "Rruga", "Der Weg"), x("to the sink", "te lavamani", "zum Becken")],
      lead: x(
        "Spaghetti Diagram draws the path of one job on a plan. Set the scale, follow the job for three to six rounds and tap every turn and every stop, the sink among them. Then draw the same job with the change made: a sink nearer, dirty work grouped. The tool compares both and shows the metres and minutes saved per shift.",
        "Spaghetti Diagram vizaton rrugën e një pune mbi një plan. Cakto shkallën, ndiqe punën për tre deri gjashtë herë dhe shëno çdo kthesë e çdo ndalesë, edhe lavamanin. Pastaj vizato të njëjtën punë me ndryshimin e bërë: lavamani më afër, puna e pistë e grupuar. Mjeti i krahason të dyja dhe tregon metrat dhe minutat e kursyera për turn.",
        "Spaghetti Diagram zeichnet den Weg einer Arbeit auf einen Plan. Maßstab setzen, der Arbeit drei bis sechs Durchgänge folgen und jede Wendung und jeden Halt antippen, auch das Becken. Dann dieselbe Arbeit mit der Änderung zeichnen: Becken näher, Schmutziges gebündelt. Das Werkzeug vergleicht beide und zeigt gesparte Meter und Minuten pro Schicht."),
      blocks: [
        { type: "form", items: [
          { h: x("One job", "Një punë", "Eine Arbeit"), hint: x("e.g. one breakfast order, one room, one delivery", "p.sh. një porosi mëngjesi, një dhomë, një dërgesë", "z. B. eine Frühstücksbestellung, ein Zimmer, eine Lieferung") },
          { h: x("Moments due", "Çastet e duhura", "Fällige Momente"), hint: x("every change from dirty to clean, marked on the path", "çdo kalim nga e pista te e pastra, i shënuar mbi rrugë", "jeder Wechsel von schmutzig zu sauber, am Weg markiert") },
          { h: x("The sink", "Lavamani", "Das Becken"), hint: x("steps to it, in sight or not, soap and towels there, free of pans", "sa hapa, a duket, a ka sapun e peshqirë, a është i lirë", "Schritte dorthin, sichtbar, Seife und Tücher da, frei von Geschirr") },
          { h: x("Washes to remove", "Larjet që hiqen", "Waschungen, die entfallen"), hint: x("tasks grouped, a tool instead of a hand, one person for the dirty part", "detyra të grupuara, vegël në vend të dorës, një person për pjesën e pistë", "Aufgaben gebündelt, Werkzeug statt Hand, eine Person fürs Schmutzige") },
          { h: x("Gloves", "Dorashkat", "Handschuhe"), hint: x("where they go on, where they come off, where the bin stands", "ku vishen, ku hiqen, ku qëndron koshi", "wo sie angezogen, wo ausgezogen werden, wo der Eimer steht") },
          { h: x("Change and owner", "Ndryshimi dhe përgjegjësi", "Änderung und Verantwortlich"), hint: x("what moves, who, by when; walk it again in a busy hour", "çfarë zhvendoset, kush, deri kur; përsërite në një orë të ngarkuar", "was sich bewegt, wer, bis wann; in einer vollen Stunde wiederholen") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, not tested. It follows the advice in Green et al. (2006) to need fewer washes and the finding of 2007 on sinks in sight. Food law and your own hygiene plan set what must be washed and when; the diagram only shortens the way. A shorter path does not prove cleaner hands: count again.",
        "Formulari është propozim i redaksisë, i paprovuar. Ai ndjek këshillën e Green et al. (2006) që të duhen më pak larje dhe gjetjen e 2007 për lavamanët që duken. E drejta e ushqimit dhe plani yt i higjienës caktojnë çfarë lahet dhe kur; diagrami vetëm e shkurton rrugën. Një rrugë më e shkurtër nuk provon duar më të pastra: numëro sërish.",
        "Das Formular ist ein Vorschlag der Redaktion, nicht geprüft. Es folgt dem Rat von Green et al. (2006), weniger Waschungen nötig zu machen, und dem Befund von 2007 zu sichtbaren Becken. Was wann gewaschen wird, regeln Lebensmittelrecht und Ihr Hygieneplan; das Diagramm kürzt nur den Weg. Ein kürzerer Weg belegt keine saubereren Hände: noch einmal zählen."),
      source: ["handwash-green-2006", "handwash-green-2007"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
