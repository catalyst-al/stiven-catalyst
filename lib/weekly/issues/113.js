// Management Review, No. 113: Pay by results, when it pushes and when it breaks: piece rates against hourly pay, the
// incentive and the selection effect, and what happens when pay is set against co-workers. Block: Strategy. Facts and
// their sources: docs/revista/management-review-nr-113.md. Read in full: Lazear's NBER working paper 5672 (1996), the
// final manuscript of Bandiera, Barankay & Rasul (April 2005, as published in the QJE), Gneezy & Rustichini's CentER
// discussion paper (1998, the version later published in the QJE) and §§ 2 and 23 of the Jugendarbeitsschutzgesetz.
// The published versions of Lazear (AER 2000) and of Gneezy & Rustichini (QJE 2000) were not read; the figures are
// those of the papers named. Motivation and intrinsic rewards are No. 60, a measure turned target No. 43 and Volume 6
// of the treatise: not repeated.
import { x, pc } from "../common.js";

// "2.69" in English, "2,69" in Albanian and German.
const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
// A share with one decimal: "9.6%", "9,6%", "9,6 %".
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 113,
  block: "strategy",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Pay by results:", "Paga sipas rezultatit:", "Leistungslohn:"), x("when it pushes and when it breaks", "kur shtyn dhe kur prish", "wann er antreibt und wann er schadet")],
  sub: x(
    "A windshield firm that moved its installers from hourly pay to piece rates, the two effects behind the gain, fruit pickers who held back for their friends, a small payment that did worse than none, and a check before a number gets a price.",
    "Një firmë xhamash makinash që i kaloi montuesit nga paga me orë te paga me copë, dy efektet pas fitimit, mbledhës frutash që u përmbajtën për hir të shokëve, një pagesë e vogël që bëri më keq se asnjë, dhe një kontroll para se një numri t'i vihet çmim.",
    "Eine Autoglasfirma, die ihre Monteure vom Stundenlohn auf Stücklohn umstellte, die zwei Effekte hinter dem Zuwachs, Erntehelfer, die sich ihren Freunden zuliebe zurückhielten, eine kleine Zahlung, die schlechter wirkte als keine, und ein Check, bevor eine Zahl einen Preis bekommt."),
  seo: x(
    "Piece rates against hourly pay: Lazear's windshield installers, incentive and selection, relative pay among fruit pickers, a small payment that backfired, a check.",
    "Paga me copë dhe paga me orë: montuesit e Lazear-it, nxitja dhe përzgjedhja, paga relative mes mbledhësve të frutave, pagesa e vogël që dëmtoi, një kontroll.",
    "Stücklohn gegen Stundenlohn: Lazears Autoglas-Monteure, Anreiz und Auslese, relative Bezahlung bei Erntehelfern, eine kleine Zahlung, die schadete, ein Check."),
  feature: x(
    "When a windshield firm paid its installers per glass instead of per hour, output per installer rose by 36%. Issue 113 shows how much of that came from the same people working harder and how much from who stayed and who joined, why fruit pickers paid against each other's average picked less when friends were near, why a token payment did worse than no payment at all, and ends with a check before a number gets a price.",
    "Kur një firmë xhamash makinash i pagoi montuesit për çdo xham në vend të orës, prodhimi për montues u rrit me 36%. Numri 113 tregon sa prej këtij erdhi nga të njëjtët njerëz që punuan më shumë dhe sa nga kush mbeti e kush erdhi, pse mbledhësit e frutave të paguar kundrejt mesatares së të tjerëve mblodhën më pak kur kishin shokët pranë, pse një pagesë simbolike bëri më keq se asnjë pagesë, dhe mbyllet me një kontroll para se një numri t'i vihet çmim.",
    "Als eine Autoglasfirma ihre Monteure je Scheibe statt je Stunde bezahlte, stieg die Leistung je Monteur um 36 %. Ausgabe 113 zeigt, wie viel davon dieselben Leute mit mehr Einsatz brachten und wie viel daher kam, wer blieb und wer neu kam, warum Erntehelfer, die gegen den Schnitt der anderen bezahlt wurden, weniger pflückten, wenn Freunde in der Nähe waren, warum eine symbolische Zahlung schlechter wirkte als gar keine, und endet mit einem Check, bevor eine Zahl einen Preis bekommt."),
  figure: { n: pc(36), by: "Lazear, 1996", t: x(
    "more glass units per installer and day after a windshield firm moved from hourly pay to piece rates, 1994–95; for the same installer, 20%.",
    "më shumë xhama për montues në ditë pasi një firmë xhamash makinash kaloi nga paga me orë te paga me copë, 1994–95; për të njëjtin montues, 20%.",
    "mehr Scheiben je Monteur und Tag, nachdem eine Autoglasfirma vom Stundenlohn auf Stücklohn umgestellt hatte, 1994–95; beim selben Monteur 20 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Paid per windshield", "Paga për çdo xham", "Bezahlt je Scheibe") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("When pay depends on the others", "Kur paga varet nga të tjerët", "Wenn der Lohn von den anderen abhängt") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Before a number gets a price", "Para se një numri t'i vihet çmim", "Bevor eine Zahl einen Preis bekommt") },
  ],
  sources: ["piece-lazear-1996", "piece-bandiera-2005", "piece-gneezy-1998", "piece-jarbschg-23"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Paying for output looks like the simplest way to get more of it, and sometimes it is. The same idea can also cut output, when pay is set against colleagues or when the price is too small to matter. This issue is about telling the cases apart before the pay changes.",
        "Pagesa për prodhimin duket mënyra më e thjeshtë për të marrë më shumë prej tij, dhe ndonjëherë është. E njëjta ide mund edhe ta ulë prodhimin, kur paga vihet kundrejt kolegëve ose kur çmimi është shumë i vogël për të pasur peshë. Ky numër flet për si dallohen rastet para se të ndryshojë paga.",
        "Für Leistung zu bezahlen wirkt wie der einfachste Weg, mehr davon zu bekommen, und manchmal ist es das. Dieselbe Idee kann die Leistung auch senken, wenn der Lohn gegen Kollegen gesetzt wird oder der Preis zu klein ist, um zu zählen. Diese Ausgabe handelt davon, die Fälle zu unterscheiden, bevor sich der Lohn ändert."),
      body: x(
        "A windshield firm moved from hourly pay to piece rates and its output rose by about a third. Part was effort, part was who stayed. On a fruit farm, pay set against the field's average held pickers back, most of all near friends and only where they could see each other. In a lab, a small payment did worse than none. A check before pay is tied to a number closes the issue.",
        "Një firmë xhamash makinash kaloi nga paga me orë te paga me copë dhe prodhimi i saj u rrit rreth një të tretën. Një pjesë ishte përpjekje, një pjesë ishte kush mbeti. Në një fermë frutash, paga e vënë kundrejt mesatares së arës i frenoi mbledhësit, më shumë pranë shokëve dhe vetëm aty ku shihnin njëri-tjetrin. Në një eksperiment, një pagesë e vogël bëri më keq se asnjë. Numri mbyllet me një kontroll para se paga të lidhet me një numër.",
        "Eine Autoglasfirma stellte vom Stundenlohn auf Stücklohn um, und die Leistung stieg um etwa ein Drittel. Ein Teil war Einsatz, ein Teil, wer blieb. Auf einem Obsthof bremste ein am Feldschnitt ausgerichteter Lohn die Pflücker, am stärksten neben Freunden und nur dort, wo sie einander sahen. Im Experiment wirkte eine kleine Zahlung schlechter als keine. Ein Check, bevor Lohn an eine Zahl gebunden wird, schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Paid per", "Paga për", "Bezahlt"), x("windshield", "çdo xham", "je Scheibe")],
      lead: x(
        "Until January 1994, the installers of a large US auto glass firm were paid by the hour. Over the next 18 months they moved to piece rates: about $20 per glass unit fitted, with a floor of about $11 an hour. Edward Lazear of Stanford followed 3,707 installers over 19 months, month by month.",
        "Deri në janar 1994, montuesit e një firme të madhe amerikane xhamash makinash paguheshin me orë. Gjatë 18 muajve që pasuan kaluan te paga me copë: rreth 20 dollarë për çdo xham të montuar, me një minimum prej rreth 11 dollarësh në orë. Edward Lazear nga Stanford-i ndoqi 3.707 montues për 19 muaj, muaj pas muaji.",
        "Bis Januar 1994 wurden die Monteure einer großen US-Autoglasfirma nach Stunden bezahlt. In den folgenden 18 Monaten wechselten sie zum Stücklohn: etwa 20 Dollar je eingebauter Scheibe, mit einem Minimum von etwa 11 Dollar pro Stunde. Edward Lazear aus Stanford verfolgte 3.707 Monteure über 19 Monate, Monat für Monat."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("2.69 → 3.23", "2,69 → 3,23", "2,69 → 3,23"), t: x("glass units per installer and 8-hour day, hourly pay against piece rates", "xhama për montues në ditë 8-orëshe, paga me orë kundrejt pagës me copë", "Scheiben je Monteur und 8-Stunden-Tag, Stundenlohn gegen Stücklohn") },
          { n: x("$44 → $35", "44 → 35 $", "44 → 35 $"), t: x("cost per unit fitted, pay divided by units", "kostoja për xham të montuar, paga e ndarë me xhamat", "Kosten je eingebauter Scheibe, Lohn geteilt durch Scheiben") },
        ] },
        { type: "p", text: x(
          "Many installers still earned the floor. The firm already counted every unit each installer fitted, by computer, for stock and delivery times. A broken windshield went back to the installer who fitted it, to redo in his own time and pay for the glass.",
          "Shumë montues merrnin ende minimumin. Firma i numëronte tashmë me kompjuter të gjithë xhamat që montonte secili, për stokun dhe për kohët e dorëzimit. Një xham i thyer i kthehej montuesit që e kishte vënë, për ta ribërë në kohën e vet dhe për ta paguar xhamin.",
          "Viele Monteure verdienten weiter das Minimum. Die Firma zählte schon per Computer jede Scheibe, die jemand einbaute, für Lager und Lieferzeiten. Eine kaputte Scheibe ging an den Monteur zurück, der sie eingebaut hatte, zum Nacharbeiten in seiner Freizeit und auf seine Kosten.") },
        { type: "callout", reading: true, text: x(
          "The count was already there, and so was a way to trace every defect to a name. The piece rate rested on both.",
          "Numërimi ishte tashmë aty, dhe po ashtu një mënyrë për ta lidhur çdo defekt me një emër. Paga me copë mbështetej te të dyja.",
          "Die Zählung gab es schon, ebenso einen Weg, jeden Fehler einem Namen zuzuordnen. Der Stücklohn ruhte auf beidem.") },
      ],
      note: x(
        "Lazear (1996), NBER Working Paper 5672, Table 2: person-months fully on one system, 13,850 hourly and 15,691 piece rate; cost per unit rounded. The published version (2000) was not read. The firm is named in the paper; the figures are from the mid-1990s.",
        "Lazear (1996), NBER Working Paper 5672, tabela 2: muaj-persona tërësisht në një sistem, 13.850 me orë dhe 15.691 me copë; kostoja për xham e rrumbullakosur. Versioni i botuar (2000) nuk u lexua. Firma emërtohet në punim; shifrat janë nga mesi i viteve 1990.",
        "Lazear (1996), NBER Working Paper 5672, Tabelle 2: Personenmonate ganz in einem System, 13.850 im Stundenlohn und 15.691 im Stücklohn; Kosten je Scheibe gerundet. Die veröffentlichte Fassung (2000) wurde nicht gelesen. Die Firma ist im Papier genannt; die Zahlen stammen aus der Mitte der 1990er."),
      source: ["piece-lazear-1996"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Effort", "Përpjekja", "Einsatz"), x("and who stays", "dhe kush mbetet", "und wer bleibt")],
      lead: x(
        "Against month and year effects, output per installer was 36% higher under piece rates. Comparing each installer only with himself, it was 20% higher: that part is effort. The rest came from who joined, who stayed and who left, Lazear concludes.",
        "Duke mbajtur parasysh efektet e muajit dhe të vitit, prodhimi për montues ishte 36% më i lartë me pagën me copë. Kur çdo montues krahasohet vetëm me veten, ishte 20% më i lartë: kjo pjesë është përpjekja. Pjesa tjetër erdhi nga kush u punësua, kush mbeti dhe kush iku, përfundon Lazear.",
        "Bereinigt um Monats- und Jahreseffekte lag die Leistung je Monteur im Stücklohn 36 % höher. Vergleicht man jeden Monteur nur mit sich selbst, waren es 20 %: Dieser Teil ist Einsatz. Der Rest kam daher, wer neu kam, wer blieb und wer ging, folgert Lazear."),
      blocks: [
        { type: "hbars", max: 40, source: ["piece-lazear-1996"],
          label: x("Change after the switch to piece rates, regression estimates (1994–95 data)", "Ndryshimi pas kalimit te paga me copë, vlerësime regresioni (të dhëna 1994–95)", "Veränderung nach dem Wechsel zum Stücklohn, Regressionsschätzungen (Daten 1994–95)"),
          items: [
            { k: x("Units per day, all installers", "Xhama në ditë, të gjithë montuesit", "Scheiben pro Tag, alle Monteure"), v: 36, n: pc(36), alert: true },
            { k: x("Units per day, same installer", "Xhama në ditë, i njëjti montues", "Scheiben pro Tag, derselbe Monteur"), v: 20, n: pc(20) },
            { k: x("Pay per day, same installer", "Paga në ditë, i njëjti montues", "Lohn pro Tag, derselbe Monteur"), v: 9.6, n: pcd("9.6") },
            { k: x("Pay per day, all installers", "Paga në ditë, të gjithë montuesit", "Lohn pro Tag, alle Monteure"), v: 6.6, n: pcd("6.6") },
          ] },
        { type: "p", text: x(
          "Each installer kept about half of his own gain. Turnover rose by about 0.7 points a month, but less among the most productive, and output spread out more. Paid sick hours fell by almost 60%, nearly all because those who took the most left and others were hired.",
          "Çdo montues mbajti rreth gjysmën e fitimit të vet. Largimet u rritën me rreth 0,7 pikë në muaj, por më pak te më produktivët, dhe prodhimi u shpërnda më shumë. Orët e paguara të sëmundjes ranë me gati 60%, pothuajse krejt sepse ikën ata që merrnin më shumë dhe u punësuan të tjerë.",
          "Jeder Monteur behielt etwa die Hälfte seines eigenen Zuwachses. Die Fluktuation stieg um etwa 0,7 Punkte im Monat, bei den Produktivsten aber weniger, und die Leistung streute stärker. Bezahlte Krankheitsstunden fielen um fast 60 %, fast ganz, weil die mit den meisten gingen und andere eingestellt wurden.") },
        { type: "callout", reading: true, text: x(
          "A pay system also chooses the people. Copy the rate and you may get the effort; who stays depends on the floor and the count behind it.",
          "Një sistem page zgjedh edhe njerëzit. Kopjo tarifën dhe mund të marrësh përpjekjen; kush mbetet varet nga minimumi dhe numërimi pas saj.",
          "Ein Lohnsystem wählt auch die Menschen aus. Wer den Satz kopiert, bekommt vielleicht den Einsatz; wer bleibt, hängt am Minimum und an der Zählung dahinter.") },
      ],
      note: x(
        "Lazear (1996), Table 3 and the text: log coefficients read as percentages, 31,104 person-months. Pay figures are for pay per eight hours worked. Lazear calls the case one where piece rates were especially suited; he finds no Hawthorne effect, as the gain grew with time on the plan.",
        "Lazear (1996), tabela 3 dhe teksti: koeficientë logaritmikë të lexuar si përqindje, 31.104 muaj-persona. Paga është për tetë orë të punuara. Lazear e quan rastin një ku paga me copë përshtatej veçanërisht mirë; nuk gjen efekt Hawthorne, sepse fitimi u rrit me kohën në plan.",
        "Lazear (1996), Tabelle 3 und Text: logarithmierte Koeffizienten als Prozent gelesen, 31.104 Personenmonate. Lohn je acht gearbeitete Stunden. Lazear nennt den Fall einen, für den Stücklohn besonders passte; einen Hawthorne-Effekt findet er nicht, da der Zuwachs mit der Zeit im Plan wuchs."),
      source: ["piece-lazear-1996"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("When pay depends", "Kur paga varet", "Wenn der Lohn"), x("on the others", "nga të tjerët", "von den anderen abhängt")],
      lead: x(
        "On a UK fruit farm in 2002, pickers were paid per kilo, but for the first half of the season the rate was set each day so that the field's average picker earned a fixed hourly wage. Picking more lowered everyone else's rate. Halfway through, the farm switched to a plain piece rate.",
        "Në një fermë frutash në Britani më 2002, mbledhësit paguheshin për kilogram, por në gjysmën e parë të sezonit tarifa caktohej çdo ditë që mbledhësi mesatar i arës të fitonte një pagë fikse në orë. Kush mblidhte më shumë ua ulte tarifën të gjithë të tjerëve. Në mes të sezonit ferma kaloi te paga e thjeshtë me copë.",
        "Auf einem britischen Obsthof wurden Pflücker 2002 je Kilo bezahlt, doch in der ersten Saisonhälfte wurde der Satz täglich so gesetzt, dass der durchschnittliche Pflücker des Feldes einen festen Stundenlohn verdiente. Wer mehr pflückte, senkte allen anderen den Satz. Zur Saisonmitte wechselte der Hof zum reinen Stücklohn."),
      blocks: [
        { type: "columns", max: 9, height: 104, source: ["piece-bandiera-2005"],
          label: x("Kilos picked per hour, average of 142 pickers (2002)", "Kilogramë në orë, mesatarja e 142 mbledhësve (2002)", "Kilo pro Stunde, Durchschnitt von 142 Pflückern (2002)"),
          items: [
            { k: x("Relative pay", "Paga relative", "Relativer Lohn"), v: 5.01, n: dec("5.01") },
            { k: x("Piece rate", "Paga me copë", "Stücklohn"), v: 7.98, n: dec("7.98"), alert: true },
          ] },
        { type: "p", text: x(
          "The same pickers picked at least 50% more once the rate was fixed. Under relative pay, a picker with five friends on the field picked 21% less than with none; under piece rates friends made no difference. Where tall bushes hid the neighbours' work, the switch made no clear difference.",
          "Të njëjtët mbledhës mblodhën të paktën 50% më shumë kur tarifa u bë fikse. Me pagën relative, një mbledhës me pesë shokë në arë mblidhte 21% më pak se pa asnjë; me pagën me copë shokët nuk bënin ndryshim. Aty ku shkurret e larta e fshihnin punën e fqinjëve, kalimi nuk bëri ndryshim të qartë.",
          "Dieselben Pflücker pflückten mindestens 50 % mehr, sobald der Satz fest war. Im relativen Lohn pflückte jemand mit fünf Freunden auf dem Feld 21 % weniger als ohne; im Stücklohn machten Freunde keinen Unterschied. Wo hohe Büsche die Arbeit der Nachbarn verdeckten, änderte der Wechsel nichts Erkennbares.") },
        { type: "callout", reading: true, text: x(
          "People held back when their effort cost colleagues money and the colleagues could watch. A league table with money on it invites the same.",
          "Njerëzit u përmbajtën kur përpjekja e tyre u kushtonte para kolegëve dhe kolegët mund të shihnin. Një renditje me para mbi të fton të njëjtën gjë.",
          "Die Leute hielten sich zurück, wenn ihr Einsatz Kollegen Geld kostete und die Kollegen zusehen konnten. Eine Rangliste mit Geld daran lädt zum Gleichen ein.") },
      ],
      note: x(
        "Bandiera, Barankay & Rasul (2005), QJE: one farm, one season, seasonal workers mostly students from Eastern and Central Europe; quality of picking did not fall. Pay per kilo fell 12% and daily pay did not rise significantly, so the authors read the gain as a lower bound.",
        "Bandiera, Barankay & Rasul (2005), QJE: një fermë, një sezon, punëtorë sezonalë, kryesisht studentë nga Evropa Lindore dhe Qendrore; cilësia e mbledhjes nuk ra. Pagesa për kilogram ra 12% dhe paga ditore nuk u rrit dukshëm, ndaj autorët e lexojnë fitimin si kufi të poshtëm.",
        "Bandiera, Barankay & Rasul (2005), QJE: ein Hof, eine Saison, Saisonkräfte, meist Studierende aus Mittel- und Osteuropa; die Qualität des Pflückens sank nicht. Der Lohn je Kilo fiel um 12 %, der Tageslohn stieg nicht signifikant; die Autoren lesen den Zuwachs daher als Untergrenze."),
      source: ["piece-bandiera-2005"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Where a price", "Ku ka vend", "Wo ein Preis"), x("on output fits", "paga me copë", "auf Leistung passt")],
      lead: x(
        "Lazear calls his firm one data point, chosen where the case for piece rates was strong: output easy to count, defects found and blamed. Firms that keep hourly pay may find counting costs more than it brings. From the three studies, five conditions:",
        "Lazear e quan firmën e tij një pikë të vetme të dhënash, aty ku argumenti për pagën me copë ishte i fortë: prodhim që numërohet lehtë, defekte që gjenden dhe i ngarkohen dikujt. Firmat që mbajnë pagën me orë mund të shohin se numërimi kushton më shumë se sa sjell. Nga tri studimet, pesë kushte:",
        "Lazear nennt seine Firma einen einzelnen Datenpunkt, gewählt, wo viel für Stücklohn sprach: Leistung leicht zu zählen, Fehler gefunden und zugeordnet. Firmen mit Stundenlohn finden womöglich, dass Zählen mehr kostet, als es bringt. Aus den drei Studien fünf Bedingungen:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Counted per person", "Numërohet për person", "Je Person gezählt"), p: x("each unit tied to one name, without dispute", "çdo njësi e lidhur me një emër, pa debat", "jede Einheit einem Namen zugeordnet, ohne Streit") },
          { h: x("Quality traced back", "Cilësia gjurmohet", "Qualität rückverfolgbar"), p: x("a defect returns to the one who made it", "defekti i kthehet atij që e bëri", "ein Fehler geht an den zurück, der ihn machte") },
          { h: x("My gain, not your loss", "Fitimi im, jo humbja jote", "Mein Plus, nicht dein Minus"), p: x("pay not set against the colleagues' average", "paga nuk vihet kundrejt mesatares së kolegëve", "Lohn nicht gegen den Schnitt der Kollegen gesetzt") },
          { h: x("Enough to matter", "Sa duhet për të pasur peshë", "Genug, um zu zählen"), p: x("a token rate can do worse than none", "një tarifë simbolike mund të bëjë më keq se asnjë", "ein symbolischer Satz kann schlechter wirken als keiner") },
          { h: x("A floor", "Një minimum", "Ein Minimum"), p: x("a guaranteed wage, as the installers had", "një pagë e garantuar, si e kishin montuesit", "ein garantierter Lohn, wie ihn die Monteure hatten") },
        ] },
        { type: "p", text: x(
          "German law draws one line itself. Workers aged 15 to 17 may not do piece work or other work where a faster pace earns more, work beside adults paid that way, or work at a pace imposed more than occasionally.",
          "Ligji gjerman e heq vetë një vijë. Punëtorët 15 deri 17 vjeç nuk lejohen të punojnë me copë ose në punë të tjera ku ritmi më i shpejtë sjell më shumë para, pranë të rriturve të paguar kështu, ose me një ritëm të imponuar më shumë se rastësisht.",
          "Das deutsche Recht zieht selbst eine Grenze. Jugendliche von 15 bis 17 Jahren dürfen keine Akkordarbeit leisten und keine Arbeit, bei der höheres Tempo mehr Geld bringt, nicht neben so bezahlten Erwachsenen arbeiten und nicht in einem mehr als gelegentlich vorgegebenen Tempo.") },
      ],
      note: x(
        "The five conditions are the editors' reading of Lazear (1996), Bandiera et al. (2005) and Gneezy & Rustichini (1998). Jugendarbeitsschutzgesetz §§ 2 and 23, as amended in 2024; work beside adults is allowed where training requires it or under expert supervision after training. Motivation is in No. 60.",
        "Pesë kushtet janë leximi i redaksisë nga Lazear (1996), Bandiera et al. (2005) dhe Gneezy & Rustichini (1998). Jugendarbeitsschutzgesetz §§ 2 dhe 23, sipas ndryshimit të 2024-s; puna pranë të rriturve lejohet kur e kërkon formimi ose nën mbikëqyrje profesionale pas formimit. Motivimi është te Nr. 60.",
        "Die fünf Bedingungen sind die Lesart der Redaktion nach Lazear (1996), Bandiera et al. (2005) und Gneezy & Rustichini (1998). Jugendarbeitsschutzgesetz §§ 2 und 23, Stand 2024; Arbeit neben Erwachsenen ist erlaubt, soweit die Ausbildung es verlangt oder nach der Ausbildung unter fachkundiger Aufsicht. Motivation steht in Nr. 60."),
      source: ["piece-lazear-1996", "piece-bandiera-2005", "piece-gneezy-1998", "piece-jarbschg-23"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("A small price", "Një çmim i vogël,", "Ein kleiner Preis,"), x("and less work", "më pak punë", "weniger Arbeit")],
      lead: x(
        "In Haifa, Uri Gneezy and Aldo Rustichini gave 160 students 45 minutes for 50 test questions and counted the correct answers. All got a fee for coming; groups of 40 were offered 0, 0.1, 1 or 3 shekels per correct answer.",
        "Në Haifa, Uri Gneezy dhe Aldo Rustichini u dhanë 160 studentëve 45 minuta për 50 pyetje testi dhe numëruan përgjigjet e sakta. Të gjithë morën një pagesë për ardhjen; grupeve me nga 40 veta iu ofruan 0, 0,1, 1 ose 3 shekelë për çdo përgjigje të saktë.",
        "In Haifa gaben Uri Gneezy und Aldo Rustichini 160 Studierenden 45 Minuten für 50 Testfragen und zählten die richtigen Antworten. Alle erhielten eine Teilnahmegebühr; Gruppen von je 40 wurden 0, 0,1, 1 oder 3 Schekel je richtiger Antwort geboten."),
      blocks: [
        { type: "columns", max: 40, height: 104, source: ["piece-gneezy-1998"],
          label: x("Correct answers out of 50, average, by pay per correct answer (1998)", "Përgjigje të sakta nga 50, mesatarja, sipas pagesës për përgjigje (1998)", "Richtige Antworten von 50, Durchschnitt, nach Zahlung je Antwort (1998)"),
          items: [
            { k: x("Nothing", "Asgjë", "Nichts"), v: 28.4, n: dec("28.4") },
            { k: x("0.1 shekel", "0,1 shekel", "0,1 Schekel"), v: 23.1, n: dec("23.1"), alert: true },
            { k: x("1 shekel", "1 shekel", "1 Schekel"), v: 34.7, n: dec("34.7") },
            { k: x("3 shekels", "3 shekelë", "3 Schekel"), v: 34.1, n: dec("34.1") },
          ] },
        { type: "p", text: x(
          "In a charity collection, pupils of about 16 offered 1% of what they raised collected 154 shekels on average, against 239 with no offer; 10% brought 219. Of 53 students put in the employer's place, 46 chose to pay 0.1 shekel per answer rather than nothing.",
          "Në një mbledhje bamirësie, nxënësit rreth 16 vjeç, që iu ofrua 1% e shumës, mblodhën mesatarisht 154 shekelë, kundrejt 239 pa asnjë ofertë; me 10% mblodhën 219. Nga 53 studentë të vënë në vendin e punëdhënësit, 46 zgjodhën të paguanin 0,1 shekel për përgjigje në vend të asgjëje.",
          "Bei einer Spendensammlung brachten etwa 16-jährige Schüler, denen 1 % des Gesammelten geboten wurde, im Schnitt 154 Schekel, gegenüber 239 ohne Angebot; mit 10 % waren es 219. Von 53 Studierenden in der Rolle des Arbeitgebers wählten 46, 0,1 Schekel je Antwort zu zahlen statt nichts.") },
        { type: "callout", reading: true, text: x(
          "Count against a zero, not only against the old rate. Most people expected the small payment to help.",
          "Numëro kundrejt zeros, jo vetëm kundrejt tarifës së vjetër. Shumica prisnin që pagesa e vogël të ndihmonte.",
          "Gegen null zählen, nicht nur gegen den alten Satz. Die meisten erwarteten, dass die kleine Zahlung hilft.") },
      ],
      note: x(
        "Gneezy & Rustichini (1998), CentER Discussion Paper, published in the QJE in 2000 (not read). The gap between nothing and 0.1 shekel had p = 0.09; 1 and 3 shekels did not differ. Much of the gap came from participants who made almost no effort.",
        "Gneezy & Rustichini (1998), CentER Discussion Paper, botuar në QJE më 2000 (nuk u lexua). Dallimi mes asgjësë dhe 0,1 shekelit kishte p = 0,09; 1 dhe 3 shekelë nuk ndryshonin. Pjesa më e madhe e dallimit erdhi nga pjesëmarrës që pothuajse nuk u përpoqën fare.",
        "Gneezy & Rustichini (1998), CentER Discussion Paper, 2000 im QJE erschienen (nicht gelesen). Der Abstand zwischen nichts und 0,1 Schekel hatte p = 0,09; 1 und 3 Schekel unterschieden sich nicht. Ein Großteil des Abstands kam von Teilnehmenden, die sich kaum anstrengten."),
      source: ["piece-gneezy-1998"],
    },
    {
      id: "tool", tool: "/tools/kpi-diagnostic/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before a number", "Para se një numri", "Bevor eine Zahl"), x("gets a price", "t'i vihet çmim", "einen Preis bekommt")],
      lead: x(
        "A card for the manager before any pay is tied to output. Run the KPI Diagnostic on the number first: it rates ten statements about the work behind it and points to clarity, skill, capacity, process design or ownership. A price will not fix capacity or design.",
        "Një kartë për menaxherin para se ndonjë pagë të lidhet me prodhimin. Fillimisht kaloje numrin në KPI Diagnostic: vlerëson dhjetë pohime për punën pas tij dhe tregon nëse shkaku është qartësia, aftësia, kapaciteti, procesi apo pronësia. Një çmim nuk e rregullon kapacitetin ose procesin.",
        "Eine Karte für die Führungskraft, bevor Lohn an Leistung gebunden wird. Zuerst die Zahl durch die KPI Diagnostic: Sie bewertet zehn Aussagen über die Arbeit dahinter und zeigt auf Klarheit, Können, Kapazität, Prozessgestaltung oder Zuständigkeit. Ein Preis behebt weder Kapazität noch Prozess."),
      blocks: [
        { type: "form", items: [
          { h: x("The unit", "Njësia", "Die Einheit"), hint: x("what counts as one, who records it, can one person move it alone", "çfarë quhet një, kush e regjistron, a e lëviz dot një person vetëm", "was als eins zählt, wer es erfasst, ob eine Person es allein bewegen kann") },
          { h: x("The defect", "Defekti", "Der Fehler"), hint: x("how a bad unit comes back, and to whom", "si kthehet një njësi e keqe, dhe te kush", "wie eine schlechte Einheit zurückkommt, und zu wem") },
          { h: x("The others", "Të tjerët", "Die anderen"), hint: x("does one person's gain lower anyone's pay", "a ia ul fitimi i njërit pagën dikujt tjetër", "senkt das Plus des einen den Lohn eines anderen") },
          { h: x("The amount", "Shuma", "Der Betrag"), hint: x("big enough to matter next to the base pay", "mjaft e madhe për të pasur peshë pranë pagës bazë", "groß genug, um neben dem Grundlohn zu zählen") },
          { h: x("The floor and the limits", "Minimumi dhe kufijtë", "Minimum und Grenzen"), hint: x("a guaranteed wage; no piece work for under-18s", "një pagë e garantuar; asnjë punë me copë për nën 18 vjeç", "ein garantierter Lohn; kein Akkord unter 18") },
          { h: x("Before and after", "Para dhe pas", "Vorher und nachher"), hint: x("output of the same people, rework, who leaves, sick hours, cost per unit", "prodhimi i të njëjtëve njerëz, ripunimi, kush ikën, orët e sëmundjes, kostoja për njësi", "Leistung derselben Leute, Nacharbeit, wer geht, Krankheitsstunden, Kosten je Einheit") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Lazear (1996), Bandiera et al. (2005), Gneezy & Rustichini (1998) and § 23 JArbSchG. It has not been tested. The last line follows what Lazear measured: the same people, turnover by output, sick hours and cost per unit.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Lazear-in (1996), Bandiera et al. (2005), Gneezy & Rustichini (1998) dhe § 23 JArbSchG. Nuk është provuar. Rreshti i fundit ndjek atë që mati Lazear: të njëjtët njerëz, largimet sipas prodhimit, orët e sëmundjes dhe koston për njësi.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Lazear (1996), Bandiera et al. (2005), Gneezy & Rustichini (1998) und § 23 JArbSchG. Sie ist nicht geprüft. Die letzte Zeile folgt dem, was Lazear maß: dieselben Leute, Fluktuation nach Leistung, Krankheitsstunden und Kosten je Einheit."),
      source: ["piece-lazear-1996", "piece-bandiera-2005", "piece-gneezy-1998", "piece-jarbschg-23"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
