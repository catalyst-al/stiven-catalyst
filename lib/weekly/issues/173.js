// Management Review, No. 173: Outsourcing: what the lower price leaves out. Hospital trusts that paid less for cleaning
// and recorded more MRSA, whose pay the saving comes out of, how far a contract can hold a service, and what a fair
// comparison has to contain. Block: Strategy. Facts and their sources: docs/revista/management-review-nr-173.md.
// Read in full: Toffolutti et al. (2017), Goldschmidt & Schmieder (2015, working paper), Dube & Kaplan (2008, working
// paper), Andersson & Jordahl (2011). Not used, because no open full text was found: Hart, Shleifer & Vishny (1997),
// Elkomy, Cookson & Jones (2019).
import { x, pc } from "../common.js";
const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 173,
  block: "strategy",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("What the price", "Çfarë nuk thotë", "Was der Preis"), x("leaves out", "çmimi", "verschweigt")],
  sub: x(
    "Outsourcing: hospitals that paid less for cleaning and recorded more MRSA, whose wages the saving came from, which services a contract can hold, and a card for a fair comparison.",
    "Nënkontraktimi: spitale që paguanin më pak për pastrimin dhe regjistronin më shumë MRSA, nga pagat e kujt erdhi kursimi, cilat shërbime i mban një kontratë dhe një kartë për krahasim të drejtë.",
    "Outsourcing: Kliniken, die für Reinigung weniger zahlten und mehr MRSA verzeichneten, aus wessen Löhnen die Ersparnis kam, welche Leistungen ein Vertrag fasst, und eine Karte für den fairen Vergleich."),
  seo: x(
    "Outsourcing: what the lower price leaves out. Hospital cleaning and MRSA, wages after outsourcing in Germany and the US, and a fair cost comparison.",
    "Nënkontraktimi: çfarë nuk thotë çmimi më i ulët. Pastrimi i spitaleve dhe MRSA, pagat pas nënkontraktimit dhe një krahasim i drejtë kostosh.",
    "Outsourcing: was der niedrigere Preis verschweigt. Klinikreinigung und MRSA, Löhne nach der Auslagerung und ein fairer Kostenvergleich."),
  feature: x(
    "An outside offer has one great strength: it is a single number. Your own cost is spread over wages, sick days, materials and a supervisor’s mornings. So the comparison starts unequal. What the offer does not contain is also spread out: the tender, the checking, the work that nobody wrote down, the pay of the people who will do it. In this issue: 126 hospital trusts, German and American pay records, and a review that finds outsourcing often works, and says where it does not.",
    "Një ofertë nga jashtë ka një forcë të madhe: është një numër i vetëm. Kostoja jote është e shpërndarë në paga, ditë sëmundjeje, materiale dhe mëngjese të një mbikëqyrësi. Prandaj krahasimi nis i pabarabartë. Edhe ajo që oferta nuk e përmban është e shpërndarë: tenderi, kontrolli, puna që askush nuk e shkroi, paga e njerëzve që do ta bëjnë. Në këtë numër: 126 grupe spitalesh, të dhëna pagash nga Gjermania dhe SHBA, dhe një rishikim që gjen se nënkontraktimi shpesh funksionon, dhe thotë ku jo.",
    "Ein Angebot von außen hat eine große Stärke: Es ist eine einzige Zahl. Die eigenen Kosten verteilen sich auf Löhne, Krankheitstage, Material und die Vormittage einer Aufsicht. Der Vergleich beginnt also ungleich. Verstreut ist auch, was im Angebot fehlt: die Ausschreibung, die Kontrolle, die Arbeit, die niemand aufschrieb, der Lohn der Menschen, die sie tun. In dieser Ausgabe: 126 Klinikverbünde, Lohndaten aus Deutschland und den USA und eine Übersicht, nach der Outsourcing oft gelingt, und wo nicht."),
  figure: {
    n: x("−£236", "−£236", "−236 £"),
    by: "Toffolutti et al. (2017)",
    t: x(
      "Lower cost of cleaning per bed and year in English hospital trusts that outsourced it, 2010–2014. The same trusts recorded more MRSA in the blood.",
      "Kosto më e ulët pastrimi për shtrat në vit te grupet spitalore angleze që e nënkontraktuan, 2010–2014. Po ato regjistruan më shumë MRSA në gjak.",
      "Niedrigere Reinigungskosten je Bett und Jahr in englischen Klinikverbünden mit Fremdreinigung, 2010–2014. Dieselben verzeichneten mehr MRSA im Blut."),
  },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"), title: x("The cheaper bed", "Shtrati më i lirë", "Das günstigere Bett") },
    { page: "numbers", kicker: x("The numbers", "Shifrat", "Die Zahlen"), title: x("Whose money is saved", "Paratë e kujt kursehen", "Wessen Geld gespart wird") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"), title: x("The card behind the offer", "Karta pas ofertës", "Die Karte hinter dem Angebot") },
  ],
  sources: ["outsourcing-toffolutti-2017", "outsourcing-goldschmidt-2015", "outsourcing-dube-2008", "outsourcing-andersson-2011"],
  pages: [
    { id: "cover", type: "cover" },
    { id: "intro", type: "intro",
      why: x(
        "Cleaning, guarding, the canteen, IT support: sooner or later someone offers to do it for less than you pay now. Often the offer is good, and often it should be taken. But the two numbers on the table do not measure the same thing. One is a price for what was written down. The other is the cost of everything that gets done, including what nobody thought to write.",
        "Pastrimi, roja, mensa, mbështetja e IT-së: herët a vonë dikush ofron ta bëjë për më pak se sa paguan sot. Shpesh oferta është e mirë dhe shpesh duhet pranuar. Por dy numrat mbi tavolinë nuk masin të njëjtën gjë. Njëri është çmimi i asaj që u shkrua. Tjetri është kostoja e gjithçkaje që bëhet, edhe e asaj që askujt nuk i shkoi mendja ta shkruante.",
        "Reinigung, Bewachung, Kantine, IT-Support: Früher oder später bietet jemand an, es für weniger zu tun, als Sie heute zahlen. Oft ist das Angebot gut, und oft sollte man es annehmen. Aber die zwei Zahlen auf dem Tisch messen nicht dasselbe. Die eine ist der Preis für das, was aufgeschrieben wurde. Die andere sind die Kosten all dessen, was getan wird, auch dessen, was niemand aufschrieb."),
      body: x(
        "We read two studies of what happened to pay when work moved to a contractor, one study of cleaning and infection in English hospitals, and a review of public outsourcing that is kinder to it than its critics. Together they do not say yes or no. They say which lines are missing from the usual comparison, and for which services the missing lines matter most.",
        "Lexuam dy studime për pagat kur puna kaloi te një kontraktor, një studim për pastrimin dhe infeksionet në spitalet angleze, dhe një rishikim të nënkontraktimit publik që është më dashamirës se kritikët. Bashkë nuk thonë as po, as jo. Thonë cilat rreshta mungojnë në krahasimin e zakonshëm dhe për cilat shërbime kanë më shumë peshë.",
        "Wir lasen zwei Studien zu Löhnen beim Wechsel der Arbeit zu einem Dienstleister, eine zu Reinigung und Infektionen in englischen Kliniken und eine Übersicht zum öffentlichen Outsourcing, die ihm freundlicher begegnet als seine Kritiker. Zusammen sagen sie weder Ja noch Nein, sondern welche Zeilen im üblichen Vergleich fehlen und wo sie am meisten zählen."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The cheaper", "Shtrati", "Das günstigere"), x("bed", "më i lirë", "Bett")],
      lead: x(
        "Between 2010 and 2014, 51 of 126 acute hospital trusts in England bought their cleaning from an outside firm; 75 kept it in-house. Veronica Toffolutti and colleagues compared both sides of the account: what the cleaning cost, and how often MRSA, a bacterium that resists common antibiotics, was found in patients’ blood.",
        "Mes 2010 dhe 2014, 51 nga 126 grupe spitalesh akute në Angli e blinin pastrimin nga një firmë e jashtme; 75 e mbanin vetë. Veronica Toffolutti dhe kolegët krahasuan të dyja anët e llogarisë: sa kushtonte pastrimi dhe sa shpesh gjendej në gjakun e pacientëve MRSA, një bakter që u reziston antibiotikëve të zakonshëm.",
        "Zwischen 2010 und 2014 kauften 51 von 126 englischen Akutklinikverbünden die Reinigung bei einer Fremdfirma ein; 75 behielten sie im Haus. Veronica Toffolutti und ihr Team verglichen beide Seiten der Rechnung: was die Reinigung kostete und wie oft MRSA, ein gegen gängige Antibiotika resistentes Bakterium, im Blut von Patienten gefunden wurde."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("−£236", "−£236", "−236 £"), t: x("cleaning cost per bed and year: about £2,894 outsourced, £3,130 in-house", "kosto pastrimi për shtrat në vit: rreth £2.894 me firmë të jashtme, £3.130 me punonjës të vetët", "Reinigungskosten je Bett und Jahr: rund 2.894 £ extern, 3.130 £ intern") },
          { n: x("+0.22", "+0,22", "+0,22"), t: x("MRSA cases per 100,000 bed-days, adjusted: 1.32 against 1.10", "raste MRSA për 100.000 ditë-shtrat, të përshtatura: 1,32 kundrejt 1,10", "MRSA-Fälle je 100.000 Betttage, bereinigt: 1,32 gegen 1,10") },
        ] },
        { type: "p", text: x(
          "Trusts that outsourced also had slightly fewer cleaning staff per bed, and fewer of their employees said hand-washing materials were always available: 63% against 68%, before adjustment. The invoice shows the first figure only. The authors could not say whether the saving was worth it: nobody had full data on all infections, their treatment and their consequences.",
          "Grupet që nënkontraktuan kishin edhe pak më pak pastrues për shtrat, dhe më pak punonjës thoshin se materialet për larjen e duarve ishin gjithmonë aty: 63% kundrejt 68%, pa përshtatje. Fatura tregon vetëm shifrën e parë. Autorët nuk mund të thoshin nëse kursimi ia vlente: askush nuk kishte të dhëna të plota për të gjitha infeksionet, trajtimin dhe pasojat.",
          "Verbünde mit Fremdreinigung hatten auch etwas weniger Reinigungskräfte je Bett, und weniger Beschäftigte sagten, Material zum Händewaschen sei immer da: 63 % gegen 68 %, unbereinigt. Die Rechnung zeigt nur die erste Zahl. Ob sich die Ersparnis lohnte, konnten die Autoren nicht sagen: Vollständige Daten zu allen Infektionen, Behandlungen und Folgen fehlten.") },
        { type: "callout", reading: true, text: x(
          "The price describes the offer. What it leaves out happens in your building, and only you can count it.",
          "Çmimi përshkruan ofertën. Ajo që lë jashtë ndodh në ndërtesën tënde, dhe vetëm ti mund ta numërosh.",
          "Der Preis beschreibt das Angebot. Was er auslässt, geschieht in Ihrem Haus, und nur Sie können es zählen.") },
      ],
      note: x(
        "Toffolutti et al. (2017). The study is observational: the trusts were not assigned by lot, and the authors cannot rule out that they differed beforehand. In 92 matched trusts the gap was 0.29; in a further model that corrects for selection it was 0.26 and not statistically significant. MRSA in the blood is rare: one or two cases per 100,000 bed-days.",
        "Toffolutti et al. (2017). Studimi është vëzhgues: grupet nuk u caktuan me short dhe autorët nuk e përjashtojnë dot që ndryshonin që më parë. Në 92 grupe të çiftuara dallimi ishte 0,29; në një model tjetër që korrigjon përzgjedhjen ishte 0,26 dhe jo statistikisht i rëndësishëm. MRSA në gjak është e rrallë: një ose dy raste për 100.000 ditë-shtrat.",
        "Toffolutti et al. (2017). Beobachtungsstudie: Die Verbünde wurden nicht ausgelost, und Unterschiede von vornherein sind nicht auszuschließen. Bei 92 gepaarten Verbünden betrug der Abstand 0,29; in einem weiteren Modell, das die Auswahl korrigiert, 0,26, statistisch nicht signifikant. MRSA im Blut ist selten: ein bis zwei Fälle je 100.000 Betttage."),
      source: ["outsourcing-toffolutti-2017"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Whose money", "Paratë e kujt", "Wessen Geld"), x("is saved", "kursehen", "gespart wird")],
      lead: x(
        "Some of a lower price is better organisation. Some of it is lower pay. Deborah Goldschmidt and Johannes Schmieder used German social security records from 1975 to 2009 to compare what the same people earn when they work for a service firm or a temp agency and when the user company employs them directly.",
        "Një pjesë e çmimit më të ulët është organizim më i mirë. Një pjesë është pagë më e ulët. Deborah Goldschmidt dhe Johannes Schmieder përdorën të dhënat gjermane të sigurimeve shoqërore, 1975–2009, për të krahasuar sa fitojnë të njëjtët njerëz kur punojnë për një firmë shërbimesh ose agjenci dhe kur i punëson drejtpërdrejt kompania.",
        "Ein Teil eines niedrigeren Preises ist bessere Organisation, ein Teil niedrigerer Lohn. Deborah Goldschmidt und Johannes Schmieder verglichen mit deutschen Sozialversicherungsdaten von 1975 bis 2009, was dieselben Menschen verdienen, wenn sie für eine Service- oder Zeitarbeitsfirma arbeiten und wenn das Unternehmen sie direkt beschäftigt."),
      blocks: [
        { type: "hbars", max: 30, source: ["outsourcing-goldschmidt-2015"],
          label: x("How much lower the daily wage is at a service firm or agency, %, Germany 1975–2009", "Sa më e ulët është paga ditore te firma e shërbimeve ose agjencia, %, Gjermani 1975–2009", "Um wie viel % der Tageslohn bei Service- oder Zeitarbeitsfirmen niedriger ist, 1975–2009"),
          items: [
            { k: x("Temp agency, any occupation", "Agjenci pune, çdo profesion", "Zeitarbeit, alle Berufe"), v: 26, n: pc(26), alert: true },
            { k: x("Cleaning", "Pastrim", "Reinigung"), v: 17, n: pc(17) },
            { k: x("Security", "Siguri", "Bewachung"), v: 12, n: pc(12) },
            { k: x("Food and logistics", "Ushqim dhe logjistikë", "Verpflegung und Logistik"), v: 3, n: pc(3) },
          ] },
        { type: "p", text: x(
          "They also followed groups of workers whose jobs moved to a contractor on the same site. Within three years these workers earned about 10% less than similar colleagues who had not been moved, some €1,700 a year, and the gap was still there ten years later. After three years 77% were still in the job, against 85%.",
          "Ata ndoqën edhe grupe punonjësish, puna e të cilëve kaloi te një kontraktor në të njëjtin vend. Brenda tre vjetësh fitonin rreth 10% më pak se kolegë të ngjashëm që nuk kaluan, afro 1.700 euro në vit, dhe dallimi ishte aty edhe pas dhjetë vjetësh. Pas tre vjetësh 77% ishin ende në atë punë, kundrejt 85%.",
          "Sie verfolgten auch Gruppen, deren Arbeit am selben Ort an einen Dienstleister überging. Binnen drei Jahren verdienten diese rund 10 % weniger als ähnliche Kollegen, die blieben, etwa 1.700 Euro im Jahr, und der Abstand bestand noch nach zehn Jahren. Nach drei Jahren waren 77 % noch in der Stelle, gegenüber 85 %.") },
      ],
      note: x(
        "Goldschmidt & Schmieder (2015), working paper, table 2 and text: average gaps in %, comparing the same person over time, in workplaces with 50 or more workers; restaurants and hotels are left out of the food group. The paper was later published in a journal; we read the 2015 version. Piece rates are in No. 113.",
        "Goldschmidt & Schmieder (2015), dokument pune, tabela 2 dhe teksti: dallime mesatare në %, duke krahasuar të njëjtin person në kohë, në vende pune me 50 ose më shumë punonjës; restorantet dhe hotelet janë jashtë grupit të ushqimit. Punimi u botua më vonë në revistë; ne lexuam versionin e 2015-s. Paga me copë është te Nr. 113.",
        "Goldschmidt & Schmieder (2015), Arbeitspapier, Tabelle 2 und Text: mittlere Abstände in %, dieselbe Person im Zeitverlauf, Betriebe ab 50 Beschäftigten; Restaurants und Hotels fehlen in der Gruppe Verpflegung. Die Arbeit erschien später in einer Zeitschrift; wir lasen die Fassung von 2015. Akkordlohn steht in Nr. 113."),
      source: ["outsourcing-goldschmidt-2015"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("How far a", "Sa mban", "Wie weit ein"), x("contract reaches", "një kontratë", "Vertrag reicht")],
      lead: x(
        "Fredrik Andersson and Henrik Jordahl sort services by one question: can the quality you want be written down, measured and enforced? Their four steps run from easy to nearly impossible. The higher the step, the less a price tells you.",
        "Fredrik Andersson dhe Henrik Jordahl i rendisin shërbimet sipas një pyetjeje: a mund të shkruhet, të matet dhe të kërkohet me kontratë cilësia që do? Katër shkallët e tyre shkojnë nga e lehta te gati e pamundura. Sa më lart shkalla, aq më pak të thotë çmimi.",
        "Fredrik Andersson und Henrik Jordahl ordnen Leistungen nach einer Frage: Lässt sich die gewünschte Qualität aufschreiben, messen und durchsetzen? Ihre vier Stufen reichen von leicht bis fast unmöglich. Je höher die Stufe, desto weniger sagt der Preis."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("1 · It can be written", "1 · Mund të shkruhet", "1 · Es lässt sich aufschreiben"), p: x("refuse collection: collected or not. Lower costs, no loss of quality in most studies", "mbledhja e mbeturinave: u mblodh ose jo. Kosto më e ulët, pa humbje cilësie në shumicën e studimeve", "Müllabfuhr: abgeholt oder nicht. Geringere Kosten, meist ohne Qualitätsverlust") },
          { h: x("2 · The measure is rough", "2 · Matja është e përafërt", "2 · Das Maß ist grob"), p: x("road maintenance, transport: punctuality shows only part of the effort", "mirëmbajtja e rrugëve, transporti: përpikëria tregon vetëm një pjesë të përpjekjes", "Straßenunterhalt, Verkehr: Pünktlichkeit zeigt nur einen Teil der Mühe") },
          { h: x("3 · Seen, not provable", "3 · Shihet, nuk provohet", "3 · Sichtbar, nicht beweisbar"), p: x("job placement: both sides know if the talk was good, no court can check it", "ndërmjetësimi i punës: të dyja palët e dinë nëse biseda ishte e mirë, gjykata jo", "Arbeitsvermittlung: Beide wissen, ob das Gespräch gut war, kein Gericht prüft es") },
          { h: x("4 · Only the provider knows", "4 · E di vetëm ofruesi", "4 · Nur der Anbieter weiß es"), p: x("residential care for young people: costs rose and quality fell", "kujdesi rezidencial për të rinj: kostot u rritën dhe cilësia ra", "stationäre Jugendhilfe: Die Kosten stiegen, die Qualität sank") },
        ] },
        { type: "p", text: x(
          "In their table cleaning sits on the easy step, with savings and at least equal quality. The hospital study came six years later. Both can be true: a clean floor is easy to specify, an infection that did not happen is not.",
          "Në tabelën e tyre pastrimi qëndron te shkalla e lehtë, me kursime dhe cilësi të paktën të njëjtë. Studimi i spitaleve erdhi gjashtë vjet më vonë. Të dyja mund të jenë të vërteta: një dysheme e pastër shkruhet lehtë, një infeksion që nuk ndodhi jo.",
          "In ihrer Tabelle steht Reinigung auf der leichten Stufe, mit Ersparnis und mindestens gleicher Qualität. Die Klinikstudie kam sechs Jahre später. Beides kann stimmen: Ein sauberer Boden ist leicht zu beschreiben, eine ausgebliebene Infektion nicht.") },
      ],
      note: x(
        "Andersson & Jordahl (2011), a review of studies on public services; the examples are theirs, the short names of the steps and the last paragraph are the editors’. The authors stress that no study they found could use a clean, chance-like variation in outsourcing, so the evidence remains comparisons.",
        "Andersson & Jordahl (2011), rishikim studimesh për shërbimet publike; shembujt janë të tyret, emrat e shkurtër të shkallëve dhe paragrafi i fundit janë të redaksisë. Autorët theksojnë se asnjë studim që gjetën nuk mund të përdorte një ndryshim të pastër, si të rastësishëm, të nënkontraktimit; provat mbeten krahasime.",
        "Andersson & Jordahl (2011), eine Übersicht zu öffentlichen Leistungen; die Beispiele stammen von ihnen, die Kurznamen der Stufen und der letzte Absatz von der Redaktion. Die Autoren betonen, dass keine gefundene Studie eine saubere, zufallsähnliche Variation nutzen konnte; die Belege bleiben Vergleiche."),
      source: ["outsourcing-andersson-2011", "outsourcing-toffolutti-2017"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Same job,", "E njëjta punë,", "Gleiche Arbeit,"), x("other employer", "tjetër punëdhënës", "anderer Arbeitgeber")],
      lead: x(
        "Perhaps contractors simply hire less skilled people, or make up for low pay in other ways. Arindrajit Dube and Ethan Kaplan tested both ideas on janitors and guards in the United States, 1983 to 2000. Lower pay was not made up for by benefits: those were lower too.",
        "Ndoshta kontraktorët thjesht punësojnë njerëz më pak të aftë, ose e kompensojnë pagën e ulët ndryshe. Arindrajit Dube dhe Ethan Kaplan i provuan të dyja idetë te pastruesit dhe rojat në SHBA, 1983–2000. Paga më e ulët nuk kompensohej me përfitime: edhe ato ishin më të ulëta.",
        "Vielleicht stellen Dienstleister nur weniger Qualifizierte ein oder gleichen den Lohn anders aus. Arindrajit Dube und Ethan Kaplan prüften beides an Reinigungs- und Wachkräften in den USA, 1983 bis 2000. Der niedrigere Lohn wurde nicht durch Zusatzleistungen ausgeglichen: Auch diese waren geringer."),
      blocks: [
        { type: "dumbbell", from: x("Contractor", "Kontraktor", "Dienstleister"), to: x("In-house", "Punësim i drejtpërdrejtë", "Im Haus"), min: 0, max: 100, rowH: 24, source: ["outsourcing-dube-2008"],
          label: x("Workers with health insurance through the employer, %, US 1983–2000", "Punonjës me sigurim shëndetësor nga punëdhënësi, %, SHBA 1983–2000", "Beschäftigte mit Krankenversicherung über den Arbeitgeber, %, USA 1983–2000"),
          rows: [
            { k: x("Janitors", "Pastrues", "Reinigungskräfte"), a: 23.6, an: dpc("23.6"), b: 49.4, bn: dpc("49.4"), alert: true },
            { k: x("Guards", "Roja", "Wachkräfte"), a: 38, an: dpc("38.0"), b: 59.8, bn: dpc("59.8") },
          ] },
        { type: "p", text: x(
          "Depending on the method, outsourced janitors earned 4 to 7% less and guards 8 to 24% less. The gap remained when the same person changed from one kind of employer to the other, and when hours and the client’s industry were allowed for. The authors read it as workers losing a share of the firm’s gains, not as a lack of skill.",
          "Sipas metodës, pastruesit e nënkontraktuar fitonin 4 deri në 7% më pak dhe rojat 8 deri në 24% më pak. Dallimi mbeti kur i njëjti person kalonte nga një lloj punëdhënësi te tjetri, dhe kur merreshin parasysh orët dhe dega e klientit. Autorët e lexojnë si humbje të një pjese të fitimeve të firmës, jo si mungesë aftësie.",
          "Je nach Methode verdienten ausgelagerte Reinigungskräfte 4 bis 7 % und Wachkräfte 8 bis 24 % weniger. Der Abstand blieb, wenn dieselbe Person die Art des Arbeitgebers wechselte und wenn Stunden und Branche des Kunden berücksichtigt wurden. Die Autoren deuten ihn als verlorenen Anteil am Ertrag der Firma, nicht als Mangel an Können.") },
        { type: "callout", reading: true, text: x(
          "If the saving is pay, say so in the decision. It is a choice, not an efficiency.",
          "Nëse kursimi është pagë, thuaje në vendim. Është zgjedhje, jo efikasitet.",
          "Besteht die Ersparnis aus Lohn, gehört das in den Beschluss. Es ist eine Wahl, keine Effizienz.") },
      ],
      note: x(
        "Dube & Kaplan (2008), working paper, from the US Current Population Survey; the chart shows raw shares in % of workers. These are old figures from a country where health insurance hangs on the job; the level does not carry over to Europe. Other explanations cannot be fully excluded.",
        "Dube & Kaplan (2008), dokument pune, nga anketa amerikane Current Population Survey; grafiku tregon përqindje të papërshtatura të punonjësve. Janë shifra të vjetra nga një vend ku sigurimi shëndetësor varet nga puna; niveli nuk bartet në Evropë. Shpjegime të tjera nuk përjashtohen plotësisht.",
        "Dube & Kaplan (2008), Arbeitspapier, aus der US-Erhebung Current Population Survey; die Grafik zeigt unbereinigte Anteile der Beschäftigten in %. Es sind alte Zahlen aus einem Land, in dem die Krankenversicherung am Job hängt; das Niveau ist nicht auf Europa übertragbar. Andere Erklärungen sind nicht ganz auszuschließen."),
      source: ["outsourcing-dube-2008"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Two columns", "Dy kolona", "Zwei Spalten"), x("that match", "që përputhen", "die passen")],
      lead: x(
        "Most studies, Andersson and Jordahl note, set the contractor’s price against the in-house cost and stop there. Few add what buying itself costs: the tender, the lawyers, the management of the contract, and the risk that the contractor fails to deliver. A fair comparison has the same lines in both columns.",
        "Shumica e studimeve, vërejnë Andersson dhe Jordahl, vënë çmimin e kontraktorit përballë kostos së brendshme dhe ndalen aty. Pak shtojnë sa kushton vetë blerja: tenderi, juristët, menaxhimi i kontratës dhe rreziku që kontraktori të mos e kryejë. Një krahasim i drejtë ka të njëjtët rreshta në të dyja kolonat.",
        "Die meisten Studien, so Andersson und Jordahl, stellen den Preis des Anbieters den eigenen Kosten gegenüber und hören da auf. Wenige zählen, was der Einkauf selbst kostet: Ausschreibung, Juristen, Vertragssteuerung und das Risiko, dass der Anbieter nicht liefert. Ein fairer Vergleich hat in beiden Spalten dieselben Zeilen."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("What really goes away", "Çfarë ikën vërtet", "Was wirklich wegfällt"), p: x("only in-house costs that stop; rent and overheads often stay", "vetëm kostot e brendshme që ndalen; qiraja dhe shpenzimet e përgjithshme shpesh mbeten", "nur interne Kosten, die enden; Miete und Gemeinkosten bleiben oft") },
          { h: x("What buying costs", "Sa kushton blerja", "Was der Einkauf kostet"), p: x("tender, legal advice, contract management, each in hours or money", "tenderi, këshilla ligjore, menaxhimi i kontratës, secila në orë ose para", "Ausschreibung, Rechtsrat, Vertragssteuerung, je in Stunden oder Geld") },
          { h: x("What checking costs", "Sa kushton kontrolli", "Was die Kontrolle kostet"), p: x("your own inspections, before and after the change, by the same method", "kontrollet e tua, para dhe pas ndryshimit, me të njëjtën metodë", "eigene Prüfungen, vor und nach dem Wechsel, mit derselben Methode") },
          { h: x("What failure costs", "Sa kushton dështimi", "Was Ausfälle kosten"), p: x("work redone, complaints, and who steps in when nobody comes", "puna e ribërë, ankesat dhe kush hyn kur nuk vjen askush", "Nacharbeit, Beschwerden, und wer einspringt, wenn niemand kommt") },
          { h: x("What the result is", "Cili është rezultati", "Was herauskommt"), p: x("one outcome outside the contract: injuries, infections, returns", "një rezultat jashtë kontratës: lëndime, infeksione, kthime", "ein Ergebnis außerhalb des Vertrags: Unfälle, Infektionen, Rückläufer") },
        ] },
        { type: "callout", reading: true, text: x(
          "Measure your own service for three months before you ask for offers. Afterwards there is nothing left to compare with.",
          "Mate shërbimin tënd tre muaj para se të kërkosh oferta. Pas kësaj nuk ke më me çfarë ta krahasosh.",
          "Messen Sie die eigene Leistung drei Monate, bevor Sie Angebote einholen. Danach fehlt jeder Vergleich.") },
      ],
      note: x(
        "Lines one, two and four follow the cost problems described by Andersson & Jordahl (2011); the last follows the outcome used by Toffolutti et al. (2017). The list, the third line and the three months are the editors’ proposal. A forecast that is too good is in No. 163, the winner’s curse.",
        "Rreshti i parë, i dytë dhe i katërt ndjekin problemet e kostos që përshkruajnë Andersson & Jordahl (2011); i fundit ndjek rezultatin e përdorur nga Toffolutti et al. (2017). Lista, rreshti i tretë dhe tre muajt janë propozim i redaksisë. Parashikimi tepër i mirë është te Nr. 163, mallkimi i fituesit.",
        "Zeile eins, zwei und vier folgen den Kostenproblemen bei Andersson & Jordahl (2011), die letzte dem Ergebnismaß von Toffolutti et al. (2017). Die Liste, Zeile drei und die drei Monate sind ein Vorschlag der Redaktion. Zu gute Prognosen behandelt Nr. 163, der Fluch des Gewinners."),
      source: ["outsourcing-andersson-2011", "outsourcing-toffolutti-2017"],
    },
    {
      id: "tool",
      tool: "/tools/cost-of-quality/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The card behind", "Karta pas", "Die Karte hinter"), x("the offer", "ofertës", "dem Angebot")],
      lead: x(
        "Cost of Quality puts prevention, checking and failures into one amount a month and a year, each line entered as hours, a count or a fixed amount. Fill it in once for the service as it runs today and once for the first months with the contractor. This card adds what the tool does not ask.",
        "Cost of Quality i bën parandalimin, kontrollin dhe dështimet një shumë në muaj dhe në vit; çdo rresht jepet si orë, numër rastesh ose shumë fikse. Plotësoje një herë për shërbimin si është sot dhe një herë për muajt e parë me kontraktorin. Kjo kartë shton atë që mjeti nuk e pyet.",
        "Cost of Quality fasst Vorbeugung, Prüfung und Fehler in einem Betrag je Monat und Jahr zusammen; jede Zeile wird als Stunden, Anzahl oder Festbetrag erfasst. Füllen Sie es einmal für den heutigen Stand aus und einmal für die ersten Monate mit dem Dienstleister. Die Karte ergänzt, was das Tool nicht fragt."),
      blocks: [
        { type: "form", items: [
          { h: x("The service", "Shërbimi", "Die Leistung"), hint: x("what, where, how often; which of the four steps", "çfarë, ku, sa shpesh; cila nga katër shkallët", "was, wo, wie oft; welche der vier Stufen") },
          { h: x("Two prices", "Dy çmime", "Zwei Preise"), hint: x("the offer, and the own costs that really stop", "oferta dhe kostot e veta që ndalen vërtet", "das Angebot und die eigenen Kosten, die wirklich enden") },
          { h: x("Where the saving is", "Ku është kursimi", "Woher die Ersparnis kommt"), hint: x("fewer hours, better method, lower pay? ask the bidder", "më pak orë, metodë më e mirë, pagë më e ulët? pyet ofertuesin", "weniger Stunden, bessere Methode, weniger Lohn? Anbieter fragen") },
          { h: x("Not in the contract", "Jashtë kontratës", "Nicht im Vertrag"), hint: x("three things people do today that nobody wrote down", "tri gjëra që njerëzit bëjnë sot dhe askush nuk i shkroi", "drei Dinge, die heute getan werden und nirgends stehen") },
          { h: x("Outcome and check", "Rezultati dhe kontrolli", "Ergebnis und Prüfung"), hint: x("one result, measured before and after; by whom", "një rezultat, i matur para dhe pas; nga kush", "ein Ergebnis, vorher und nachher gemessen; von wem") },
          { h: x("The way back", "Rruga e kthimit", "Der Weg zurück"), hint: x("who can still do it here; notice period; review date", "kush di ta bëjë ende këtu; afati i njoftimit; data e rishikimit", "wer es hier noch kann; Kündigungsfrist; Termin der Prüfung") },
        ] },
      ],
      note: x(
        "The card is the editors’ proposal, drawn from the sources of this issue; it has not been tested. Cost of Quality adds up what you enter; it does not compare offers and does not judge a contract. Moving staff to another employer can fall under its own legal rules; ask before you decide. Not legal advice.",
        "Karta është propozim i redaksisë, i nxjerrë nga burimet e këtij numri; nuk është provuar. Cost of Quality mbledh atë që fut; nuk krahason oferta dhe nuk gjykon kontrata. Kalimi i punonjësve te një punëdhënës tjetër mund të ketë rregulla të veta ligjore; pyet para se të vendosësh. Nuk është këshillë ligjore.",
        "Die Karte ist ein Vorschlag der Redaktion aus den Quellen dieser Ausgabe; sie ist nicht geprüft. Cost of Quality addiert, was Sie eingeben; es vergleicht keine Angebote und beurteilt keinen Vertrag. Für den Übergang von Beschäftigten können eigene Rechtsregeln gelten; fragen Sie vorher. Keine Rechtsberatung."),
      source: ["outsourcing-andersson-2011", "outsourcing-toffolutti-2017", "outsourcing-goldschmidt-2015"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
