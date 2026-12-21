// Management Review, No. 163: The winner's curse, when winning the bid costs too much: oil leases where the highest
// estimate won, jars of coins sold above their value, eBay auctions that ended above a fixed price on the same page, a
// firm no one should buy, takeovers measured in dollars, and a check before choosing by the forecast. Block: Strategy.
// Facts and their sources: docs/revista/management-review-nr-163.md. Read in full: Thaler (1988, Journal of Economic
// Perspectives, a copy of the journal pages), Lee & Malmendier ("The Bidder's Curse", the working paper of 13 May 2008
// posted for the AEA meeting; the 2011 American Economic Review version was not read), Charness & Levin (2009, American
// Economic Journal: Microeconomics, the copy of the journal pages on the first author's page) and Moeller, Schlingemann &
// Stulz (2005, Journal of Finance, a copy of the journal pages). Capen, Clapp & Campbell (1971), Bazerman & Samuelson
// (1983), Mead et al. (1983), Hendricks et al. (1987), Kagel & Levin (1986) and Weiner, Bazerman & Carroll (1987) were not
// read: they appear only as Thaler (1988) reports them, and the page notes say so. Schneider's 2016 comment on Lee &
// Malmendier was read only in its abstract and carries no figure. Sunk costs are No. 133, overconfidence No. 97,
// regression to the mean No. 82, independent estimates No. 83: not repeated.
import { x, pc } from "../common.js";

// "7.5%" in English, "7,5%" in Albanian, "7,5 %" in German.
const pcd = (s) => x(`${s}%`, `${s.replace(".", ",")}%`, `${s.replace(".", ",")} %`);

export default {
  number: 163,
  block: "strategy",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The winner's curse:", "Mallkimi i fituesit:", "Der Fluch des Gewinners:"), x("when winning costs too much", "kur fitorja kushton shumë", "wenn der Zuschlag zu viel kostet")],
  sub: x(
    "Oil leases where the highest estimate won, jars of coins sold for more than they held, eBay auctions that ended above the price on the same page, a firm no one should buy, takeovers counted in dollars, and a check before choosing by the forecast.",
    "Leje nafte ku fitoi vlerësimi më i lartë, kavanozë me monedha të shitur mbi atë që mbanin, ankande në eBay që mbyllën mbi çmimin në të njëjtën faqe, një firmë që askush nuk duhet ta blejë, blerje firmash të numëruara në dollarë, dhe një kontroll para se të zgjedhësh sipas parashikimit.",
    "Ölfelder, bei denen die höchste Schätzung gewann, Münzgläser, teurer verkauft als ihr Inhalt, eBay-Auktionen über dem Preis auf derselben Seite, eine Firma, die niemand kaufen sollte, Übernahmen in Dollar gerechnet und ein Check vor der Wahl nach der Prognose."),
  seo: x(
    "The winner's curse: oil-lease bids, a jar of coins, eBay auctions above the fixed price, a firm no one should buy, takeover losses and a check.",
    "Mallkimi i fituesit: ofertat për naftën, një kavanoz me monedha, ankandet mbi çmimin fiks, një firmë që s'duhet blerë, humbjet nga blerjet, një kontroll.",
    "Fluch des Gewinners: Gebote für Ölfelder, ein Münzglas, eBay-Auktionen über dem Festpreis, eine Firma, die keiner kaufen sollte, Übernahmen, ein Check."),
  feature: x(
    "When many bid for the same thing, the one who wins is often the one who guessed highest. Issue 163 shows how oil leases sold to the highest estimate paid less than expected, why students paid $10 for jars worth $8, how 42% of eBay auctions for one game ended above a fixed price on the same page, why most people still bid for a firm no one should buy, what takeovers cost buyers in dollars, and ends with a check before choosing by the forecast.",
    "Kur shumë veta ofrojnë për të njëjtën gjë, fiton shpesh ai që e vlerësoi më lart. Numri 163 tregon si lejet e naftës, të shitura te vlerësimi më i lartë, sollën më pak se sa pritej, pse studentët paguan 10 dollarë për kavanozë që vlenin 8, si 42% e ankandeve në eBay për një lojë mbyllën mbi një çmim fiks në të njëjtën faqe, pse shumica ofrojnë prapë për një firmë që askush nuk duhet ta blejë, sa u kushtuan blerjet e firmave blerësve në dollarë, dhe mbyllet me një kontroll para se të zgjedhësh sipas parashikimit.",
    "Wenn viele auf dasselbe bieten, gewinnt oft, wer am höchsten geschätzt hat. Ausgabe 163 zeigt, warum Ölfelder, die an die höchste Schätzung gingen, weniger einbrachten als erwartet, warum Studierende 10 Dollar für Gläser mit 8 Dollar zahlten, wie 42 % der eBay-Auktionen für ein Spiel über einem Festpreis auf derselben Seite endeten, warum die meisten trotzdem für eine Firma bieten, die niemand kaufen sollte, was Übernahmen die Käufer in Dollar kosteten, und endet mit einem Check vor der Wahl nach der Prognose."),
  figure: { n: pc(42), by: "Lee & Malmendier, 2008", t: x(
    "of 166 eBay auctions of one board game ended above the fixed price at which the same game, new, was for sale on the same page the whole time.",
    "e 166 ankandeve në eBay për një lojë tavoline mbyllën mbi çmimin fiks me të cilin e njëjta lojë, e re, shitej gjatë gjithë kohës në të njëjtën faqe.",
    "von 166 eBay-Auktionen eines Brettspiels endeten über dem Festpreis, zu dem dasselbe Spiel neu die ganze Zeit auf derselben Seite angeboten wurde.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The highest estimate wins", "Fiton vlerësimi më i lartë", "Die höchste Schätzung gewinnt") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("A firm no one should buy", "Një firmë që askush s'duhet ta blejë", "Eine Firma, die niemand kaufen sollte") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Before choosing by the forecast", "Para se të zgjedhësh sipas parashikimit", "Vor der Wahl nach der Prognose") },
  ],
  sources: ["curse-thaler-1988", "curse-lee-malmendier-2008", "curse-charness-levin-2009", "curse-moeller-2005"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "In an auction, a tender or a takeover, the one who wins is often the one who guessed highest. If the guesses are honest on average, the highest is likely too high. This issue is about that trap: winning tells you something, and it is rarely good news.",
        "Në një ankand, një tender ose një blerje firme, fiton shpesh ai që e vlerësoi më lart. Nëse vlerësimet janë të ndershme mesatarisht, më i larti ka gjasa të jetë shumë i lartë. Ky numër flet për këtë kurth: fitorja të tregon diçka, dhe rrallë është lajm i mirë.",
        "Bei einer Auktion, einer Ausschreibung oder einer Übernahme gewinnt oft, wer am höchsten geschätzt hat. Sind die Schätzungen im Mittel ehrlich, ist die höchste wahrscheinlich zu hoch. Diese Ausgabe handelt von dieser Falle: Der Zuschlag verrät etwas, und selten etwas Gutes."),
      body: x(
        "Oil engineers saw it first, in lease sales in the Gulf of Mexico. Students paid $10 for jars worth $8. On eBay, 42% of auctions for one game ended above a fixed price on the same page, pushed by 17% of bidders. Even alone against a computer, most people bid for a firm they should not buy. Takeovers cost buyers' shareholders $240 billion in four years. A check before choosing by the forecast closes the issue.",
        "Inxhinierët e naftës e panë të parët, në shitjet e lejeve në Gjirin e Meksikës. Studentët paguan 10 dollarë për kavanozë që vlenin 8. Në eBay, 42% e ankandeve për një lojë mbyllën mbi një çmim fiks në të njëjtën faqe, të shtyra nga 17% e ofertuesve. Edhe vetëm përballë një kompjuteri, shumica ofruan për një firmë që nuk duhej ta blinin. Blerjet e firmave u kushtuan aksionarëve të blerësve 240 miliardë dollarë në katër vjet. Një kontroll para se të zgjedhësh sipas parashikimit e mbyll numrin.",
        "Ölingenieure sahen es zuerst, bei der Vergabe von Bohrrechten im Golf von Mexiko. Studierende zahlten 10 Dollar für Gläser mit 8 Dollar Inhalt. Auf eBay endeten 42 % der Auktionen für ein Spiel über einem Festpreis auf derselben Seite, getrieben von 17 % der Bieter. Selbst allein gegen einen Computer boten die meisten für eine Firma, die sie nicht kaufen sollten. Übernahmen kosteten die Aktionäre der Käufer in vier Jahren 240 Milliarden Dollar. Ein Check vor der Wahl nach der Prognose schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The highest", "Fiton vlerësimi", "Die höchste"), x("estimate wins", "më i lartë", "Schätzung gewinnt")],
      lead: x(
        "In 1971 three oil engineers asked why bidding for offshore leases in the Gulf of Mexico had paid so poorly. Each firm's experts estimate the oil; some guess too high, some too low. The firm whose experts guessed highest tends to win, so the winner is often the loser.",
        "Më 1971 tre inxhinierë nafte pyetën pse ofertat për lejet në det të hapur në Gjirin e Meksikës kishin sjellë kaq pak. Ekspertët e çdo firme e vlerësojnë naftën; disa e teprojnë, disa e ulin. Fiton zakonisht firma ekspertët e së cilës e vlerësuan më lart, ndaj fituesi shpesh del humbës.",
        "1971 fragten drei Ölingenieure, warum Gebote für Offshore-Bohrrechte im Golf von Mexiko so wenig eingebracht hatten. Die Fachleute jeder Firma schätzen das Öl; manche zu hoch, manche zu niedrig. Meist gewinnt die Firma, deren Fachleute am höchsten schätzten, und so verliert oft der Gewinner."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("900 / 370", "900 / 370", "900 / 370"), t: x("million dollars: the sum of the winning bids and of the second bids, Alaska, 1969", "milionë dollarë: shuma e ofertave fituese dhe e ofertave të dyta, Alaska, 1969", "Millionen Dollar: Summe der Siegergebote und der zweiten Gebote, Alaska, 1969") },
          { n: pc(77), t: x("of the tracts went for at least twice the second bid; 26% for four times or more", "e parcelave shkuan për të paktën dyfishin e ofertës së dytë; 26% për katërfishin ose më shumë", "der Flächen gingen für mindestens das Doppelte des zweiten Gebots weg; 26 % für das Vierfache oder mehr") },
        ] },
        { type: "p", text: x(
          "Walter Mead and colleagues later followed 1,223 Gulf leases sold from 1954 to 1969: 62% were dry, 16% lost money despite some oil, 22% made a profit. A later study with other assumptions found profits overall, but for 12 of 18 large bidders a lower bid would have paid more; the median best bid was 68% of what they bid.",
          "Walter Mead dhe kolegët ndoqën më vonë 1.223 leje në Gji, të shitura nga 1954 deri 1969: 62% ishin të thata, 16% humbën para edhe pse nxorën pak naftë, 22% sollën fitim. Një studim i mëvonshëm me supozime të tjera gjeti fitim në tërësi, por për 12 nga 18 ofertuesit e mëdhenj një ofertë më e ulët do të kishte sjellë më shumë; oferta më e mirë mediane ishte 68% e asaj që ofruan.",
          "Walter Mead und Kollegen verfolgten später 1.223 Bohrrechte im Golf, vergeben 1954 bis 1969: 62 % waren trocken, 16 % verloren trotz etwas Öl Geld, 22 % brachten Gewinn. Eine spätere Studie mit anderen Annahmen fand insgesamt Gewinn, doch für 12 von 18 großen Bietern hätte ein niedrigeres Gebot mehr gebracht; das beste Gebot lag im Median bei 68 % des tatsächlichen.") },
        { type: "callout", reading: true, text: x(
          "Nobody has to be foolish for this to happen. Honest estimates, some too high, and a rule that picks the highest are enough.",
          "Që të ndodhë kjo, s'ka nevojë që dikush të jetë budalla. Mjaftojnë vlerësime të ndershme, disa shumë të larta, dhe një rregull që zgjedh më të lartin.",
          "Dafür muss niemand dumm sein. Ehrliche Schätzungen, manche zu hoch, und eine Regel, die die höchste auswählt, genügen.") },
      ],
      note: x(
        "Capen, Clapp & Campbell (1971), Mead et al. (1983) and Hendricks, Porter & Boudreau (1987) as Thaler (1988) reports them; the editors did not read the originals. Mead et al. used nominal values and a 12.5% discount rate; oil rose from $3 to $35 a barrel in 1970–1981, which no bidder could foresee.",
        "Capen, Clapp & Campbell (1971), Mead et al. (1983) dhe Hendricks, Porter & Boudreau (1987) siç i raporton Thaler (1988); redaksia nuk i lexoi origjinalet. Mead et al. përdorën vlera nominale dhe një normë skontimi 12,5%; nafta u ngrit nga 3 në 35 dollarë fuçia më 1970–1981, gjë që asnjë ofertues s'mund ta parashikonte.",
        "Capen, Clapp & Campbell (1971), Mead et al. (1983) sowie Hendricks, Porter & Boudreau (1987), wie Thaler (1988) sie wiedergibt; die Redaktion hat die Originale nicht gelesen. Mead et al. rechneten nominal mit 12,5 % Abzinsung; Öl stieg 1970–1981 von 3 auf 35 Dollar je Barrel, was kein Bieter vorhersehen konnte."),
      source: ["curse-thaler-1988"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Above the price", "Mbi çmimin", "Über dem Preis"), x("on the same page", "në të njëjtën faqe", "auf derselben Seite")],
      lead: x(
        "Young Han Lee and Ulrike Malmendier collected the eBay auctions of the board game Cashflow 101 from February to September 2004. Two retailers sold it new at a fixed price on the same page the whole time, $129.95 and later $139.95. A sensible bidder should never pay more. 166 auctions were kept.",
        "Young Han Lee dhe Ulrike Malmendier mblodhën ankandet në eBay të lojës së tavolinës Cashflow 101 nga shkurti në shtator 2004. Dy shitës e shitnin të re me një çmim fiks në të njëjtën faqe gjatë gjithë kohës, 129,95 dollarë e më vonë 139,95. Një ofertues i arsyeshëm nuk duhet të paguajë kurrë më shumë. U mbajtën 166 ankande.",
        "Young Han Lee und Ulrike Malmendier sammelten die eBay-Auktionen des Brettspiels Cashflow 101 von Februar bis September 2004. Zwei Händler boten es die ganze Zeit neu zum Festpreis auf derselben Seite an, 129,95 und später 139,95 Dollar. Ein vernünftiger Bieter sollte nie mehr zahlen. 166 Auktionen blieben in der Auswertung."),
      blocks: [
        { type: "hbars", max: 100, source: ["curse-lee-malmendier-2008"],
          label: x("eBay auctions ending above the fixed price on the same page, and the bidders who ever bid above it, % (2004, 2007)", "Ankandet në eBay që mbyllën mbi çmimin fiks në të njëjtën faqe, dhe ofertuesit që ofruan ndonjëherë mbi të, % (2004, 2007)", "eBay-Auktionen, die über dem Festpreis auf derselben Seite endeten, und Bieter, die je darüber boten, % (2004, 2007)"),
          items: [
            { k: x("Cashflow 101 auctions", "Ankandet e Cashflow 101", "Auktionen Cashflow 101"), v: 42, n: pc(42), alert: true },
            { k: x("The same, counting shipping", "Të njëjtat, me transportin", "Dieselben, mit Versand"), v: 73, n: pc(73) },
            { k: x("1,926 auctions of many goods, 2007", "1.926 ankande për shumë mallra, 2007", "1.926 Auktionen vieler Waren, 2007"), v: 48, n: pc(48) },
            { k: x("Bidders who ever bid above it", "Ofertuesit që ofruan ndonjëherë mbi të", "Bieter, die je darüber boten"), v: 17, n: pc(17) },
          ] },
        { type: "p", text: x(
          "The overpayment was not a few cents: 27% of auctions ended more than $10 above the fixed price, 16% more than $20. Experienced bidders overpaid as often as new ones. The fixed-price sellers had better ratings and a return policy. An auction already just above the fixed price drew fewer bids when the fixed price was listed close to it.",
          "Pagesa e tepërt nuk ishte disa cent: 27% e ankandeve mbyllën më shumë se 10 dollarë mbi çmimin fiks, 16% më shumë se 20. Ofertuesit me përvojë paguan tepër po aq shpesh sa të rinjtë. Shitësit me çmim fiks kishin vlerësime më të mira dhe pranonin kthimin e mallit. Një ankand që ishte pak mbi çmimin fiks merrte më pak oferta kur çmimi fiks ishte afër tij në listë.",
          "Der Aufpreis war nicht ein paar Cent: 27 % der Auktionen endeten mehr als 10 Dollar über dem Festpreis, 16 % mehr als 20. Erfahrene Bieter zahlten so oft zu viel wie neue. Die Festpreis-Händler hatten bessere Bewertungen und ein Rückgaberecht. Stand eine Auktion knapp über dem Festpreis, bekam sie weniger Gebote, wenn der Festpreis in der Liste nahe stand.") },
        { type: "callout", reading: true, text: x(
          "An auction does not need many people who overpay. It needs one or two, and it makes them the winners.",
          "Një ankandi nuk i duhen shumë njerëz që paguajnë tepër. I mjaftojnë një a dy, dhe i bën ata fitues.",
          "Eine Auktion braucht nicht viele, die zu viel zahlen. Ein oder zwei genügen, und sie macht sie zu Gewinnern.") },
      ],
      note: x(
        "Lee & Malmendier, working paper of May 2008; the 2011 journal version was not read. Shares are of auctions, except bidders: 17% of 807. Experience: 41% and 42% by a median split of feedback scores. A 2016 comment argued that search costs could explain the pattern; the editors read only its abstract.",
        "Lee & Malmendier, punim pune i majit 2008; versioni i revistës i 2011-s nuk u lexua. Pjesët janë të ankandeve, përveç ofertuesve: 17% e 807-ve. Përvoja: 41% dhe 42% sipas ndarjes në mesore të vlerësimeve në eBay. Një koment i vitit 2016 argumentoi se kostot e kërkimit mund ta shpjegojnë; redaksia lexoi vetëm abstraktin e tij.",
        "Lee & Malmendier, Arbeitspapier vom Mai 2008; die Zeitschriftenfassung von 2011 wurde nicht gelesen. Anteile beziehen sich auf Auktionen, außer Bieter: 17 % von 807. Erfahrung: 41 % und 42 % nach Teilung der Bewertungspunkte am Median. Ein Kommentar von 2016 hielt Suchkosten für eine Erklärung; die Redaktion las nur dessen Abstract."),
      source: ["curse-lee-malmendier-2008"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Why winning", "Pse fitorja", "Warum der Zuschlag"), x("is bad news", "është lajm i keq", "eine schlechte Nachricht ist")],
      lead: x(
        "Richard Thaler, writing in 1988, separates two curses: the winner pays more than the thing is worth, or it is worth less than the winner's own estimate, so even a profit disappoints. Neither can happen if all bidders reason fully. Reasoning fully takes four steps:",
        "Richard Thaler, duke shkruar më 1988, dallon dy mallkime: fituesi paguan më shumë se vlen gjëja, ose ajo vlen më pak se vlerësimi i vetë fituesit, ndaj edhe fitimi zhgënjen. Asnjëri nuk ndodh nëse të gjithë ofertuesit arsyetojnë deri në fund. Arsyetimi deri në fund kërkon katër hapa:",
        "Richard Thaler unterschied 1988 zwei Flüche: Der Gewinner zahlt mehr, als die Sache wert ist, oder sie ist weniger wert als seine eigene Schätzung, sodass selbst ein Gewinn enttäuscht. Beides kann nicht passieren, wenn alle Bieter zu Ende denken. Das verlangt vier Schritte:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Same value, different guesses", "Vlerë e njëjtë, hamendje të ndryshme", "Gleicher Wert, andere Schätzungen"), p: x("the oil is the same for all; only the estimates of it differ", "nafta është e njëjtë për të gjithë; ndryshojnë vetëm vlerësimet e saj", "das Öl ist für alle dasselbe; nur die Schätzungen unterscheiden sich") },
          { h: x("The highest guess wins", "Fiton hamendja më e lartë", "Die höchste Schätzung gewinnt"), p: x("so the winner's estimate is the one most likely too high", "ndaj vlerësimi i fituesit ka më shumë gjasa të jetë shumë i lartë", "also ist die Schätzung des Gewinners am ehesten zu hoch") },
          { h: x("Value if I win", "Vlera nëse fitoj", "Wert, falls ich gewinne"), p: x("ask what it is worth given that you won, not what it is worth", "pyet sa vlen duke ditur se fitove, jo thjesht sa vlen", "fragen, was es wert ist, wenn man gewonnen hat, nicht nur, was es wert ist") },
          { h: x("More rivals, more caution", "Më shumë rivalë, më shumë kujdes", "Mehr Rivalen, mehr Vorsicht"), p: x("the more bidders, the more a win says you guessed high", "sa më shumë ofertues, aq më shumë fitorja tregon se e teprove", "je mehr Bieter, desto mehr verrät ein Sieg, dass man zu hoch lag") },
        ] },
        { type: "p", text: x(
          "Max Bazerman and William Samuelson sold jars of coins worth $8 to MBA students in 48 auctions. The average estimate was $5.13, too low; yet the average winning bid was $10.01, a loss of $2.01. In John Kagel and Dan Levin's lab auctions, groups of three to five made profits, and groups of six or seven lost money.",
          "Max Bazerman dhe William Samuelson u shitën studentëve të MBA-së kavanozë me monedha që vlenin 8 dollarë, në 48 ankande. Vlerësimi mesatar ishte 5,13 dollarë, shumë i ulët; megjithatë oferta fituese mesatare ishte 10,01 dollarë, një humbje prej 2,01. Në ankandet laboratorike të John Kagel dhe Dan Levin, grupet me tre deri në pesë veta fituan, ato me gjashtë a shtatë humbën.",
          "Max Bazerman und William Samuelson verkauften MBA-Studierenden in 48 Auktionen Münzgläser mit 8 Dollar Inhalt. Die mittlere Schätzung lag bei 5,13 Dollar, zu niedrig; das mittlere Siegergebot aber bei 10,01 Dollar, ein Verlust von 2,01. In den Laborauktionen von John Kagel und Dan Levin machten Gruppen von drei bis fünf Gewinn, Gruppen von sechs oder sieben Verlust.") },
      ],
      note: x(
        "Thaler (1988), Journal of Economic Perspectives; the jars of Bazerman & Samuelson (1983) and the experiments of Kagel & Levin (1986) as he reports them; the editors did not read the originals. Steps shortened by the editors. Regression to the mean is in No. 82, overconfidence in No. 97.",
        "Thaler (1988), Journal of Economic Perspectives; kavanozët e Bazerman & Samuelson (1983) dhe eksperimentet e Kagel & Levin (1986) siç i raporton ai; redaksia nuk i lexoi origjinalet. Hapat të shkurtuar nga redaksia. Kthimi drejt mesatares është te Nr. 82, mbivlerësimi i vetes te Nr. 97.",
        "Thaler (1988), Journal of Economic Perspectives; die Gläser von Bazerman & Samuelson (1983) und die Experimente von Kagel & Levin (1986), wie er sie wiedergibt; die Redaktion hat die Originale nicht gelesen. Schritte von der Redaktion gekürzt. Regression zur Mitte steht in Nr. 82, Selbstüberschätzung in Nr. 97."),
      source: ["curse-thaler-1988"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("A firm", "Një firmë që askush", "Eine Firma, die"), x("no one should buy", "s'duhet ta blejë", "niemand kaufen sollte")],
      lead: x(
        "A firm is worth 0 to 100 to its owner, each value equally likely, and half as much again to you. The owner sells if your bid covers its value. Any bid loses on average: if accepted, the firm is worth half the bid to the owner, three quarters of it to you. Gary Charness and Dan Levin took out the owner: you bid, then turn one of 100 cards.",
        "Një firmë vlen nga 0 deri në 100 për pronarin, çdo vlerë me të njëjtat gjasa, dhe gjysmë më shumë për ty. Pronari shet nëse oferta jote e mbulon vlerën. Çdo ofertë humbet mesatarisht: po u pranua, firma vlen gjysmën e ofertës për pronarin, tri të katërtat e saj për ty. Gary Charness dhe Dan Levin e hoqën pronarin: ofron, pastaj kthen një nga 100 letra.",
        "Eine Firma ist ihrem Eigentümer 0 bis 100 wert, jeder Wert gleich wahrscheinlich, und Ihnen die Hälfte mehr. Er verkauft, wenn Ihr Gebot den Wert deckt. Jedes Gebot verliert im Schnitt: Angenommen, ist die Firma dem Eigentümer das halbe Gebot wert, Ihnen drei Viertel davon. Gary Charness und Dan Levin strichen den Eigentümer: bieten, dann eine von 100 Karten aufdecken."),
      blocks: [
        { type: "hbars", max: 100, source: ["curse-charness-levin-2009"],
          label: x("Bids of zero, the best bid, % of all bids, by order of rounds and by instructions (laboratory, 2009)", "Ofertat zero, oferta më e mirë, % e të gjitha ofertave, sipas radhës së raundeve dhe udhëzimeve (laborator, 2009)", "Gebote von null, das beste Gebot, % aller Gebote, nach Reihenfolge und Anleitung (Labor, 2009)"),
          items: [
            { k: x("First, short instructions", "Së pari, udhëzime të shkurtra", "Zuerst, kurze Anleitung"), v: 7.5, n: pcd("7.5") },
            { k: x("After a two-card round, short", "Pas raundit me dy letra, të shkurtra", "Nach Zwei-Karten-Runde, kurz"), v: 20.9, n: pcd("20.9") },
            { k: x("First, detailed instructions", "Së pari, udhëzime të hollësishme", "Zuerst, ausführliche Anleitung"), v: 25.8, n: pcd("25.8") },
            { k: x("After a two-card round, detailed", "Pas raundit me dy letra, të hollësishme", "Nach Zwei-Karten-Runde, ausführlich"), v: 40.1, n: pcd("40.1"), alert: true },
          ] },
        { type: "p", text: x(
          "With a computer instead of a seller, there was no one's mind left to misread, and most people still bid. When the same choice was shown as a plain lottery, about 80% chose right. The authors conclude the trouble is thinking ahead to what winning would mean. Earlier, 5 of 69 MBA students learned to bid a dollar or less in 20 rounds with feedback.",
          "Me një kompjuter në vend të shitësit, nuk mbeti mendja e askujt për ta keqlexuar, dhe shumica prapë ofruan. Kur e njëjta zgjedhje u paraqit si një lotari e thjeshtë, rreth 80% zgjodhën drejt. Autorët përfundojnë se vështirësia është të mendosh përpara se çfarë do të thoshte fitorja. Më herët, 5 nga 69 studentë MBA mësuan të ofronin një dollar ose më pak në 20 raunde me njoftim rezultati.",
          "Mit einem Computer statt eines Verkäufers gab es niemanden mehr, den man falsch einschätzen konnte, und die meisten boten trotzdem. Als dieselbe Wahl als einfache Lotterie gezeigt wurde, wählten rund 80 % richtig. Das Problem, schließen die Autoren, ist das Vorausdenken, was ein Zuschlag bedeuten würde. Früher lernten 5 von 69 MBA-Studierenden in 20 Runden mit Rückmeldung, einen Dollar oder weniger zu bieten.") },
        { type: "callout", reading: true, text: x(
          "Rounds of experience taught few. What helped was spelling out the world in which you win.",
          "Raundet me përvojë mësuan pak veta. Ajo që ndihmoi ishte ta shtjelloje botën ku ti fiton.",
          "Runden der Erfahrung lehrten wenige. Geholfen hat, die Welt auszubuchstabieren, in der man gewinnt.") },
      ],
      note: x(
        "Charness & Levin (2009), American Economic Journal: Microeconomics; 388 students at UC Santa Barbara; one round in each block of ten was paid. Shares are of bids in the 100-card version; the two-card version had 0 or 99 only. The 69 students are Weiner, Bazerman & Carroll (1987), as Thaler (1988) reports them.",
        "Charness & Levin (2009), American Economic Journal: Microeconomics; 388 studentë në UC Santa Barbara; paguhej një raund nga çdo bllok me dhjetë. Pjesët janë të ofertave në versionin me 100 letra; ai me dy letra kishte vetëm 0 ose 99. 69 studentët janë të Weiner, Bazerman & Carroll (1987), siç i raporton Thaler (1988).",
        "Charness & Levin (2009), American Economic Journal: Microeconomics; 388 Studierende der UC Santa Barbara; bezahlt wurde eine Runde je Zehnerblock. Anteile an Geboten in der Version mit 100 Karten; die Zwei-Karten-Version hatte nur 0 oder 99. Die 69 Studierenden sind Weiner, Bazerman & Carroll (1987), wie Thaler (1988) sie wiedergibt."),
      source: ["curse-charness-levin-2009", "curse-thaler-1988"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("In dollars,", "Në dollarë,", "In Dollar,"), x("not in averages", "jo në mesatare", "nicht im Durchschnitt")],
      lead: x(
        "Sara Moeller, Frederik Schlingemann and René Stulz added up what buyers' shareholders gained or lost in the three days around 12,023 US acquisition announcements, 1980 to 2001. As an average percentage, buyers gained in every year but two. In dollars, they lost $240 billion in 1998–2001 alone.",
        "Sara Moeller, Frederik Schlingemann dhe René Stulz mblodhën sa fituan ose humbën aksionarët e blerësve në tri ditët rreth 12.023 njoftimeve për blerje firmash në SHBA, 1980 deri 2001. Si përqindje mesatare, blerësit fituan çdo vit përveç dy vitesh. Në dollarë, humbën 240 miliardë vetëm më 1998–2001.",
        "Sara Moeller, Frederik Schlingemann und René Stulz addierten, was die Aktionäre der Käufer in den drei Tagen um 12.023 US-Übernahmeankündigungen 1980 bis 2001 gewannen oder verloren. Als Durchschnitt in Prozent gewannen Käufer in allen Jahren außer zweien. In Dollar verloren sie allein 1998–2001 240 Milliarden."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("12¢", "12 cent", "12 Cent"), t: x("lost per dollar spent on acquisitions, 1998–2001; 1.6 cents in the 1980s", "humbur për çdo dollar të shpenzuar për blerje, 1998–2001; 1,6 cent në vitet 1980", "Verlust je für Übernahmen ausgegebenem Dollar, 1998–2001; 1,6 Cent in den 1980ern") },
          { n: x("87", "87", "87"), t: x("deals lost $397 billion; the other 4,049 of 1998–2001 gained $157 billion together", "marrëveshje humbën 397 miliardë dollarë; 4.049 të tjerat e 1998–2001 fituan bashkë 157 miliardë", "Übernahmen verloren 397 Milliarden Dollar; die übrigen 4.049 von 1998–2001 gewannen zusammen 157 Milliarden") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("In money", "Në para", "In Geld"), p: x("add gains and losses in euros; an average of percentages hides the big ones", "mblidh fitimet dhe humbjet në euro; mesatarja e përqindjeve fsheh të mëdhatë", "Gewinne und Verluste in Euro addieren; ein Mittel aus Prozenten versteckt die großen") },
          { h: x("Weighted by what was spent", "Me peshën e shpenzimit", "Gewichtet mit dem Einsatz"), p: x("the 87 were 2.1% of the deals and 43.4% of the money", "87-at ishin 2,1% e marrëveshjeve dhe 43,4% e parave", "die 87 waren 2,1 % der Übernahmen und 43,4 % des Geldes") },
          { h: x("Against the case", "Kundrejt planit", "Gegen den Business Case"), p: x("set the result beside what the business case promised", "vëre rezultatin pranë asaj që premtonte plani i biznesit", "das Ergebnis neben das stellen, was der Business Case versprach") },
        ] },
      ],
      note: x(
        "Moeller, Schlingemann & Stulz (2005), Journal of Finance; deals above 1% of the buyer's market value, 2001 dollars, the market's reaction over three days, not later profits. The authors read part of the loss as investors revising the buyers' own value, not only overpayment. The rows are the editors' proposal.",
        "Moeller, Schlingemann & Stulz (2005), Journal of Finance; marrëveshje mbi 1% të vlerës së tregut të blerësit, dollarë të 2001-s, reagimi i tregut në tri ditë, jo fitimet e mëvonshme. Autorët e shohin një pjesë të humbjes si rishikim të vlerës së vetë blerësve nga investitorët, jo vetëm si pagesë të tepërt. Rreshtat janë propozim i redaksisë.",
        "Moeller, Schlingemann & Stulz (2005), Journal of Finance; Übernahmen über 1 % des Marktwerts des Käufers, Dollar von 2001, Marktreaktion über drei Tage, nicht spätere Gewinne. Die Autoren deuten einen Teil des Verlusts als Neubewertung der Käufer selbst, nicht nur als Überzahlung. Die Zeilen sind ein Vorschlag der Redaktion."),
      source: ["curse-moeller-2005"],
    },
    {
      id: "tool", tool: "/tools/project-portfolio/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before choosing", "Para se të zgjedhësh", "Vor der Wahl"), x("by the forecast", "sipas parashikimit", "nach der Prognose")],
      lead: x(
        "Thaler points to a quieter version: when many projects are compared and only the best forecasts are chosen, results tend to fall short even if each forecast was fair. The Project Portfolio tool records each project's hard savings in euros a year, and a tollgate checks them with finance. The card comes before the choice.",
        "Thaler tregon një version më të heshtur: kur krahasohen shumë projekte dhe zgjidhen vetëm parashikimet më të mira, rezultatet zakonisht mbeten pas, edhe nëse çdo parashikim ishte i drejtë. Mjeti Project Portfolio regjistron kursimet e sigurta të çdo projekti në euro në vit, dhe një pikë kalimi i verifikon me financën. Karta vjen para zgjedhjes.",
        "Thaler verweist auf eine leisere Form: Werden viele Projekte verglichen und nur die besten Prognosen gewählt, bleiben die Ergebnisse meist zurück, selbst wenn jede Prognose fair war. Das Werkzeug Project Portfolio erfasst die harten Einsparungen jedes Projekts in Euro pro Jahr, ein Tollgate prüft sie mit dem Controlling. Die Karte kommt vor der Wahl."),
      blocks: [
        { type: "form", items: [
          { h: x("How many compared", "Sa u krahasuan", "Wie viele verglichen"), hint: x("the more options, the more the winning forecast is likely too high", "sa më shumë opsione, aq më shumë gjasa që parashikimi fitues të jetë shumë i lartë", "je mehr Optionen, desto eher ist die siegreiche Prognose zu hoch") },
          { h: x("Whose estimate", "Vlerësimi i kujt", "Wessen Schätzung"), hint: x("who made it, and what they gain if it is chosen", "kush e bëri, dhe çfarë fiton ai nëse zgjidhet", "wer sie gemacht hat und was er gewinnt, wenn sie gewählt wird") },
          { h: x("A second estimate", "Një vlerësim i dytë", "Eine zweite Schätzung"), hint: x("made by someone else, without seeing the first", "i bërë nga dikush tjetër, pa parë të parin", "von jemand anderem, ohne die erste zu sehen") },
          { h: x("If we win", "Nëse fitojmë", "Falls wir gewinnen"), hint: x("which number would winning suggest was too optimistic", "cilin numër do ta tregonte fitorja si shumë optimist", "welche Zahl der Zuschlag als zu optimistisch entlarven würde") },
          { h: x("The walk-away price", "Çmimi ku largohemi", "Der Ausstiegspreis"), hint: x("the most we pay or commit, written before the bidding starts", "sa më shumë paguajmë ose angazhojmë, i shkruar para se të nisin ofertat", "das Höchste, was wir zahlen oder zusagen, notiert vor dem Bieten") },
          { h: x("Checked later", "Kontrolluar më vonë", "Später geprüft"), hint: x("savings confirmed with finance at the tollgate, beside the forecast", "kursimet të verifikuara me financën në pikën e kalimit, pranë parashikimit", "Einsparungen am Tollgate mit dem Controlling bestätigt, neben der Prognose") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Thaler (1988), who cites Brown (1974) on capital projects and Harrison & March (1984), and on Charness & Levin (2009); it has not been tested. Project Portfolio holds no bids or auction prices. Independent estimates are in No. 83, sunk costs in No. 133.",
        "Karta është propozim i redaksisë, e ndërtuar mbi Thaler-in (1988), që citon Brown-in (1974) për projektet e investimeve dhe Harrison & March (1984), dhe mbi Charness & Levin (2009); nuk është provuar. Project Portfolio nuk mban oferta ose çmime ankandi. Vlerësimet e pavarura janë te Nr. 83, kostot e humbura te Nr. 133.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Thaler (1988), der Brown (1974) zu Investitionsprojekten und Harrison & March (1984) zitiert, sowie auf Charness & Levin (2009); sie ist nicht geprüft. Project Portfolio enthält keine Gebote oder Auktionspreise. Unabhängige Schätzungen stehen in Nr. 83, versunkene Kosten in Nr. 133."),
      source: ["curse-thaler-1988", "curse-charness-levin-2009"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
