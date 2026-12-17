// Management Review, No. 133: Sunk costs, the project nobody stops: basketball teams that kept playing their early
// draft picks, cars driven more because they cost more, four questions before calling it escalation, time and money
// already spent in a replicated experiment, and a stop-or-go check at the tollgate. Block: Strategy.
// Facts and their sources: docs/revista/management-review-nr-133.md. Read in full: Camerer & Weber (Caltech Social
// Science Working Paper 1043, August 1998; the 1999 JEBO version was not read, and the working paper carries no tables),
// Ho, Png & Reza (Management Science, the article in advance of 2 March 2017 as posted by the authors on MPRA),
// Petrov et al. (2023, International Review of Social Psychology, PubMed Central) and Sweis et al. (2018, Science, the
// author manuscript in PubMed Central; the supplement was not read). Staw & Hoang (1995), Arkes & Blumer (1985) and
// Soman (2001) were not read: their findings are given as the sources above report them, and the page notes say so.
// Overconfidence is No. 97, the pre-mortem No. 44, decision fatigue No. 107: not repeated.
import { x } from "../common.js";

export default {
  number: 133,
  block: "strategy",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Sunk costs:", "Kostot e humbura:", "Versunkene Kosten:"), x("the project nobody stops", "projekti që askush nuk e ndal", "das Projekt, das keiner stoppt")],
  sub: x(
    "Basketball teams that kept playing their early draft picks, cars driven more because they cost more, four questions before calling it escalation, a project held by the time already in it, and a stop-or-go check at the tollgate.",
    "Ekipe basketbolli që vazhduan të luanin zgjedhjet e tyre të para, makina që u ngasën më shumë sepse kushtuan më shumë, katër pyetje para se ta quash përshkallëzim, një projekt që e mban koha e harxhuar, dhe një kontroll ndal-apo-vazhdo në pikën e kalimit.",
    "Basketballteams, die ihre frühen Draft-Picks weiterspielen ließen, Autos, die mehr gefahren wurden, weil sie mehr kosteten, vier Fragen vor dem Urteil „Eskalation“, ein Projekt, das von der investierten Zeit gehalten wird, und ein Stopp-oder-weiter-Check am Tollgate."),
  seo: x(
    "Sunk costs: NBA draft picks kept on court, Singapore cars driven more, four checks before calling it escalation, a replication, and a stop-or-go card.",
    "Kostot e humbura: zgjedhjet e draftit në NBA, makinat e Singaporit, katër pyetje para përshkallëzimit, një përsëritje dhe një kartë ndal-apo-vazhdo.",
    "Versunkene Kosten: NBA-Draft-Picks, Autos in Singapur, vier Prüffragen vor dem Urteil Eskalation, eine Replikation und eine Stopp-oder-weiter-Karte."),
  feature: x(
    "A team that drafted a player early kept giving him minutes after his play no longer earned them. Issue 133 shows how much of that survived a stricter test, why Singapore drivers who paid more for the same kind of car drove it more, four questions to ask before calling it escalation, how a project with time already in it held a third of people against 7% without, and ends with a check for the tollgate where a project is stopped or continued.",
    "Një ekip që e zgjodhi herët një lojtar vazhdoi t'i jepte minuta edhe kur loja e tij nuk i fitonte më. Numri 133 tregon sa mbeti prej kësaj pas një prove më të rreptë, pse shoferët në Singapor që paguan më shumë për të njëjtën lloj makine e ngasën më shumë, katër pyetje para se ta quash përshkallëzim, si një projekt me kohë të harxhuar mbajti një të tretën e njerëzve kundrejt 7% pa të, dhe mbyllet me një kontroll për pikën e kalimit ku një projekt ndalet ose vazhdon.",
    "Ein Team, das einen Spieler früh gedraftet hatte, ließ ihn weiterspielen, als sein Spiel es nicht mehr rechtfertigte. Ausgabe 133 zeigt, wie viel davon einen strengeren Test überstand, warum Fahrer in Singapur teurer bezahlte Autos mehr fuhren, vier Fragen vor dem Urteil „Eskalation“, wie investierte Zeit ein Drittel der Leute bei einem Projekt hielt, gegenüber 7 % ohne, und endet mit einem Check für das Tollgate."),
  figure: { n: x("7.1% → 34.5%", "7,1% → 34,5%", "7,1 % → 34,5 %"), by: "Petrov et al., 2023", t: x(
    "chose to keep building a rocket engine for a contest after learning last year's winner had built one too: with no time in it yet, and with time already spent.",
    "zgjodhën të vazhdonin me një motor rakete për një konkurs, pasi mësuan se edhe fituesi i vitit të kaluar kishte ndërtuar një të tillë: pa kohë të harxhuar ende, dhe me kohë të harxhuar.",
    "bauten für einen Wettbewerb weiter an einem Raketentriebwerk, obwohl schon der Vorjahressieger eines gebaut hatte: ohne und mit bereits investierter Zeit.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The pick who keeps playing", "Zgjedhja që vazhdon të luajë", "Der Pick, der weiterspielt") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("A third stays with the rocket", "Një e treta mbetet te raketa", "Ein Drittel bleibt bei der Rakete") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The stop-or-go check", "Kontrolli ndal-apo-vazhdo", "Der Stopp-oder-weiter-Check") },
  ],
  sources: ["sunk-camerer-1998", "sunk-ho-2017", "sunk-petrov-2023", "sunk-sweis-2018"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Many organisations have a project that everyone privately doubts and nobody stops. The money is spent, the hours are spent, and stopping feels like admitting they were wasted. This issue is about the moment when what is already spent should no longer count.",
        "Shumë organizata kanë një projekt për të cilin të gjithë dyshojnë në heshtje dhe që askush nuk e ndal. Paratë janë harxhuar, orët janë harxhuar, dhe ndalja duket si pranim se shkuan dëm. Ky numër flet për çastin kur ajo që është harxhuar nuk duhet të numërojë më.",
        "Viele Organisationen haben ein Projekt, an dem insgeheim alle zweifeln und das keiner stoppt. Das Geld ist ausgegeben, die Stunden sind investiert, und Aufhören fühlt sich an wie das Eingeständnis, dass alles verschwendet war. Diese Ausgabe handelt von dem Moment, in dem das bereits Ausgegebene nicht mehr zählen darf."),
      body: x(
        "In basketball, early draft picks kept their minutes after their play no longer earned them, and a stricter test halved the effect without removing it. In Singapore, cars that cost more were driven more. Four questions separate escalation from a sound bet. In a replication, time already spent held a project as firmly as money. A check at the tollgate closes the issue.",
        "Në basketboll, lojtarët e zgjedhur herët i mbajtën minutat edhe kur loja nuk i fitonte më, dhe një provë më e rreptë e përgjysmoi efektin pa e zhdukur. Në Singapor, makinat që kushtuan më shumë u ngasën më shumë. Katër pyetje e dallojnë përshkallëzimin nga një bast i arsyeshëm. Në një përsëritje, koha e harxhuar e mbajti një projekt po aq fort sa paratë. Një kontroll në pikën e kalimit e mbyll numrin.",
        "Im Basketball behielten früh gedraftete Spieler ihre Minuten, als ihr Spiel sie nicht mehr verdiente, und ein strengerer Test halbierte den Effekt, ohne ihn zu beseitigen. In Singapur wurden teurere Autos mehr gefahren. Vier Fragen trennen Eskalation von einer klugen Wette. In einer Replikation hielt investierte Zeit ein Projekt so fest wie Geld. Ein Check am Tollgate schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The pick", "Zgjedhja", "Der Pick,"), x("who keeps playing", "që vazhdon të luajë", "der weiterspielt")],
      lead: x(
        "In 1995 Barry Staw and Ha Hoang studied the first two rounds of the NBA draft, 1980 to 1986. An early pick binds a team more: other players passed over, a salary tied to the place. With performance held equal, early picks got more minutes, stayed longer and were traded less often.",
        "Më 1995 Barry Staw dhe Ha Hoang studiuan dy raundet e para të draftit të NBA-së, 1980 deri 1986. Një zgjedhje e hershme e lidh më shumë ekipin: lojtarë të tjerë të lënë mënjanë, një pagë e lidhur me vendin. Me performancë të njëjtë, të zgjedhurit herët morën më shumë minuta, qëndruan më gjatë dhe u shitën më rrallë.",
        "1995 untersuchten Barry Staw und Ha Hoang die ersten zwei Runden des NBA-Drafts 1980 bis 1986. Ein früher Pick bindet ein Team stärker: andere Spieler übergangen, ein Gehalt am Draft-Platz. Bei gleicher Leistung bekamen frühe Picks mehr Minuten, blieben länger und wurden seltener abgegeben."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("22 → 11", "22 → 11", "22 → 11"), t: x("fewer minutes a season per place later in the draft, in season two and season five", "minuta më pak në sezon për çdo vend më poshtë në draft, në sezonin e dytë dhe të pestin", "Minuten weniger pro Saison je Draft-Platz später, in Saison zwei und Saison fünf") },
          { n: x("14 → 2", "14 → 2", "14 → 2"), t: x("the same, once what the draft place says about future play is taken out", "e njëjta gjë, pasi hiqet ajo që vendi në draft tregon për lojën e ardhshme", "dasselbe, ohne das, was der Draft-Platz über künftiges Spiel verrät") },
        ] },
        { type: "p", text: x(
          "Colin Camerer and Roberto Weber expected the effect to vanish. With 229 players of the 1986–1991 drafts they found almost the same as the original. Once backup players, scouts' rankings and the information in the draft place were accounted for, it halved and stayed significant only in seasons two and three.",
          "Colin Camerer dhe Roberto Weber prisnin që efekti të zhdukej. Me 229 lojtarë të drafteve 1986–1991 gjetën pothuajse të njëjtën gjë si origjinali. Pasi morën parasysh lojtarët zëvendës, renditjet e vëzhguesve dhe informacionin e vendit në draft, efekti u përgjysmua dhe mbeti i rëndësishëm vetëm në sezonin e dytë dhe të tretë.",
          "Colin Camerer und Roberto Weber erwarteten, dass der Effekt verschwindet. Mit 229 Spielern der Drafts 1986–1991 fanden sie fast dasselbe wie das Original. Nach Berücksichtigung von Ersatzspielern, Scout-Rankings und der Information im Draft-Platz halbierte er sich und blieb nur in der zweiten und dritten Saison signifikant.") },
        { type: "callout", reading: true, text: x(
          "The doubters set out to make it disappear. It halved and survived: teams kept paying in minutes for a choice already made.",
          "Skeptikët u nisën ta zhduknin. U përgjysmua dhe mbijetoi: ekipet vazhduan të paguanin me minuta për një zgjedhje të bërë.",
          "Die Zweifler wollten ihn beseitigen. Er halbierte sich und blieb: Teams zahlten weiter in Minuten für eine getroffene Wahl.") },
      ],
      note: x(
        "Staw & Hoang (1995), Administrative Science Quarterly, as Camerer & Weber report it; the editors did not read the original. Camerer & Weber, Caltech working paper 1043 (1998), published 1999: only players with at least two seasons. Minutes are per season and per place in the draft.",
        "Staw & Hoang (1995), Administrative Science Quarterly, siç e raportojnë Camerer & Weber; redaksia nuk e lexoi origjinalin. Camerer & Weber, punim pune i Caltech-it nr. 1043 (1998), botuar më 1999: vetëm lojtarë me të paktën dy sezone. Minutat janë për sezon dhe për çdo vend në draft.",
        "Staw & Hoang (1995), Administrative Science Quarterly, wie Camerer & Weber es berichten; die Redaktion hat das Original nicht gelesen. Camerer & Weber, Caltech-Arbeitspapier 1043 (1998), erschienen 1999: nur Spieler mit mindestens zwei Saisons. Minuten je Saison und je Draft-Platz."),
      source: ["sunk-camerer-1998"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The car", "Makina", "Das Auto,"), x("that cost more", "që kushtoi më shumë", "das mehr kostete")],
      lead: x(
        "A new car in Singapore needs a certificate bought at a government auction and a registration fee, and part of both is lost once it is bought. Teck-Hua Ho, Ivan Png and Sadat Reza followed 8,264 cars of one brand sold from 2000 to 2013: the bigger the lost part, the more the car was driven.",
        "Një makinë e re në Singapor kërkon një certifikatë të blerë në ankand qeveritar dhe një taksë regjistrimi, dhe një pjesë e të dyjave humbet sapo blihet. Teck-Hua Ho, Ivan Png dhe Sadat Reza ndoqën 8.264 makina të një marke, të shitura nga 2000 deri 2013: sa më e madhe pjesa e humbur, aq më shumë u ngas makina.",
        "Ein Neuwagen in Singapur braucht ein Zertifikat aus einer staatlichen Auktion und eine Zulassungsgebühr, und ein Teil von beidem ist mit dem Kauf verloren. Teck-Hua Ho, Ivan Png und Sadat Reza verfolgten 8.264 Autos einer Marke, verkauft 2000 bis 2013: Je größer der verlorene Teil, desto mehr wurde gefahren."),
      blocks: [
        { type: "hbars", max: 18, source: ["sunk-ho-2017"],
          label: x("Driving in Singapore, change a month, million km, after the car quota was cut, 2009–2013 (authors' estimate)", "Ngarja në Singapor, ndryshimi në muaj, milionë km, pas uljes së kuotës së makinave, 2009–2013 (vlerësim i autorëve)", "Fahrleistung in Singapur, Änderung pro Monat, Mio. km, nach Senkung der Autoquote, 2009–2013 (Schätzung der Autoren)"),
          items: [
            { k: x("Fewer cars on the road", "Më pak makina në rrugë", "Weniger Autos auf der Straße"), v: 16.2, n: x("−16.2", "−16,2", "−16,2") },
            { k: x("More driving by those who paid more", "Më shumë ngarje nga ata që paguan më shumë", "Mehr Fahren derer, die mehr zahlten"), v: 0.9, n: x("+0.9", "+0,9", "+0,9"), alert: true },
          ] },
        { type: "p", text: x(
          "From 2009 to 2013 the lost part rose by S$13,038, which the authors link to 86 more kilometres a month, or 5.6%. In 1985 Hal Arkes and Catherine Blumer gave random discounts on theatre season tickets; in the first half of the season, full payers saw 4.1 of 5 plays, the others 3.3.",
          "Nga 2009 deri 2013 pjesa e humbur u rrit me 13.038 dollarë singaporianë, që autorët e lidhin me 86 kilometra më shumë në muaj, ose 5,6%. Më 1985 Hal Arkes dhe Catherine Blumer dhanë ulje të rastësishme për abonimet e një teatri; në gjysmën e parë të sezonit, ata që paguan plot panë 4,1 nga 5 shfaqje, të tjerët 3,3.",
          "Von 2009 bis 2013 stieg der verlorene Teil um 13.038 Singapur-Dollar; die Autoren verbinden das mit 86 Kilometern mehr im Monat, also 5,6 %. 1985 gaben Hal Arkes und Catherine Blumer zufällige Rabatte auf Theaterabos; in der ersten Saisonhälfte sahen Vollzahler 4,1 von 5 Stücken, die anderen 3,3.") },
        { type: "callout", reading: true, text: x(
          "Money already paid pushes for use. In Singapore it worked against the policy itself: a rule meant to cut driving made each car be driven more.",
          "Paratë e paguara shtyjnë për përdorim. Në Singapor kjo shkoi kundër vetë politikës: një rregull që synonte të ulte ngarjen bëri që çdo makinë të ngasej më shumë.",
          "Bezahltes Geld drängt zur Nutzung. In Singapur wirkte das gegen die Politik selbst: Eine Regel, die das Fahren senken sollte, ließ jedes Auto mehr fahren.") },
      ],
      note: x(
        "Ho, Png & Reza (2017), Management Science, the authors' posted copy: observational data, no random assignment; elasticity 0.048, effect seen in the first 48 months. Both bars are the authors' estimates in million km a month. The theatre study is given as Ho et al. report it; the editors did not read Arkes & Blumer (1985).",
        "Ho, Png & Reza (2017), Management Science, kopja e postuar nga autorët: të dhëna vëzhgimi, pa ndarje të rastësishme; elasticiteti 0,048, efekti i dukshëm në 48 muajt e parë. Të dy shiritat janë vlerësime të autorëve në milionë km në muaj. Studimi i teatrit jepet siç e raportojnë Ho et al.; redaksia nuk e lexoi Arkes & Blumer (1985).",
        "Ho, Png & Reza (2017), Management Science, von den Autoren veröffentlichte Fassung: Beobachtungsdaten, keine Zufallszuteilung; Elastizität 0,048, Effekt in den ersten 48 Monaten. Beide Balken sind Schätzungen der Autoren in Mio. km pro Monat. Die Theaterstudie wird wiedergegeben, wie Ho et al. sie berichten; die Redaktion hat Arkes & Blumer (1985) nicht gelesen."),
      source: ["sunk-ho-2017"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Escalation", "Përshkallëzim", "Eskalation"), x("or a sound bet?", "apo bast i arsyeshëm?", "oder kluge Wette?")],
      lead: x(
        "Not every project over budget is a mistake. Camerer and Weber first ask whether the next euro still costs more than it brings, on all that is known now. Then come the causes behavioural economics knows:",
        "Jo çdo projekt mbi buxhet është gabim. Camerer dhe Weber pyesin së pari nëse euroja e radhës kushton ende më shumë se sa sjell, me gjithçka që dihet tani. Pastaj vijnë shkaqet që njeh ekonomia e sjelljes:",
        "Nicht jedes Projekt über Budget ist ein Fehler. Camerer und Weber fragen zuerst, ob der nächste Euro noch mehr kostet, als er bringt, nach allem, was jetzt bekannt ist. Dann folgen die Ursachen, die die Verhaltensökonomik kennt:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("What is left", "Ç'ka mbetur", "Was noch fehlt"), p: x("what remains to spend against what finishing brings; the old budget is out", "ç'mbetet për t'u harxhuar kundrejt asaj që sjell përfundimi; buxheti i vjetër jashtë", "was noch auszugeben ist gegen das, was Fertigstellen bringt; das alte Budget zählt nicht") },
          { h: x("Getting even", "Të dalësh në zero", "Wieder auf null"), p: x("after a loss, people take bigger risks to get back to zero", "pas një humbjeje, njerëzit marrin rreziqe më të mëdha për t'u kthyer në zero", "nach einem Verlust gehen Menschen größere Risiken ein, um auf null zu kommen") },
          { h: x("The manager's name", "Emri i menaxherit", "Der Name der Führungskraft"), p: x("stopping reveals a bad choice; going on postpones the verdict", "ndalja e zbulon një zgjedhje të keqe; vazhdimi e shtyn vendimin", "Abbrechen enthüllt eine schlechte Wahl; Weitermachen vertagt das Urteil") },
          { h: x("Optimism", "Optimizmi", "Optimismus"), p: x("those who chose it rate gains higher and costs lower", "ata që e zgjodhën i shohin fitimet më të larta dhe kostot më të ulëta", "wer es gewählt hat, schätzt Nutzen höher und Kosten niedriger") },
          { h: x("Rivalry", "Rivaliteti", "Rivalität"), p: x("two sides keep raising, as in an auction where the loser pays too", "dy palë vazhdojnë të ngrenë, si në një ankand ku paguan edhe humbësi", "zwei Seiten erhöhen weiter, wie in einer Auktion, in der auch der Verlierer zahlt") },
        ] },
        { type: "p", text: x(
          "Their illustration: a film budgeted at $150 million, expected to earn $200 million. Partway, $200 million is spent and $85 million more is needed. Finishing is right: $85 million buys $200 million. The loss belongs to the first forecast, not to going on.",
          "Shembulli i tyre: një film me buxhet 150 milionë dollarë, që pritej të fitonte 200 milionë. Në mes, janë harxhuar 200 milionë dhe duhen edhe 85. Përfundimi është i drejtë: 85 milionë blejnë 200 milionë. Humbja i takon parashikimit të parë, jo vazhdimit.",
          "Ihr Beispiel: ein Film mit 150 Millionen Dollar Budget, der 200 Millionen einspielen soll. Mittendrin sind 200 Millionen ausgegeben, 85 Millionen fehlen. Fertigstellen ist richtig: 85 Millionen bringen 200 Millionen. Der Verlust gehört zur ersten Prognose, nicht zum Weitermachen.") },
      ],
      note: x(
        "Camerer & Weber (1998), shortened by the editors; the film figures are their illustration, not real accounts. A test run can also be worth finishing for what it teaches. Overconfidence is in No. 97, the pre-mortem in No. 44.",
        "Camerer & Weber (1998), të shkurtuara nga redaksia; shifrat e filmit janë shembull i tyre, jo llogari të vërteta. Edhe një provë mund të vlejë të përfundohet për atë që mëson. Mbivlerësimi i vetes është te Nr. 97, pre-mortem te Nr. 44.",
        "Camerer & Weber (1998), von der Redaktion gekürzt; die Filmzahlen sind ihr Beispiel, keine echte Rechnung. Auch ein Testlauf kann sich für das Gelernte lohnen. Selbstüberschätzung steht in Nr. 97, das Pre-Mortem in Nr. 44."),
      source: ["sunk-camerer-1998"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("A third stays", "Një e treta mbetet", "Ein Drittel bleibt"), x("with the rocket", "te raketa", "bei der Rakete")],
      lead: x(
        "In 2001 Dilip Soman had people imagine time or money already in a rocket engine for a contest, then news that last year's winner built one too. Finish it, or build a solar pump? In 2023 a team around Nikolay Petrov and Gilad Feldman repeated it, registered in advance, with 821 US adults.",
        "Më 2001 Dilip Soman u kërkoi njerëzve të imagjinonin kohë ose para të vëna në një motor rakete për një konkurs, pastaj lajmin se edhe fituesi i vitit të kaluar kishte ndërtuar një. Ta përfundonin, apo të ndërtonin një pompë diellore? Më 2023 një ekip rreth Nikolay Petrov dhe Gilad Feldman e përsëriti, të regjistruar paraprakisht, me 821 të rritur amerikanë.",
        "2001 ließ Dilip Soman Menschen sich Zeit oder Geld vorstellen, die schon in einem Raketentriebwerk für einen Wettbewerb steckten, dann die Nachricht, dass der Vorjahressieger auch eines baute. Fertigbauen oder eine Solarpumpe? 2023 wiederholte ein Team um Nikolay Petrov und Gilad Feldman das, vorab registriert, mit 821 US-Erwachsenen."),
      blocks: [
        { type: "pairs", from: x("Nothing spent yet", "Asgjë e harxhuar", "Noch nichts investiert"), to: x("Already spent", "Të harxhuara", "Bereits investiert"), max: 60, source: ["sunk-petrov-2023"],
          label: x("Chose to finish the rocket engine, % of participants, by what had been spent (replication, 2023)", "Zgjodhën të përfundonin motorin e raketës, % e pjesëmarrësve, sipas asaj që ishte harxhuar (përsëritja, 2023)", "Wählten, das Raketentriebwerk fertigzubauen, % der Teilnehmenden, nach Investiertem (Replikation, 2023)"),
          rows: [
            { k: x("Time", "Koha", "Zeit"), a: 7.1, an: x("7.1%", "7,1%", "7,1 %"), b: 34.5, bn: x("34.5%", "34,5%", "34,5 %"), alert: true },
            { k: x("Money", "Paratë", "Geld"), a: 10.9, an: x("10.9%", "10,9%", "10,9 %"), b: 31.0, bn: x("31.0%", "31,0%", "31,0 %") },
          ] },
        { type: "p", text: x(
          "In the original, money already spent moved choices, from 24.0% to 55.1%, but time did not: 19.0% and 20.4%. In the replication, time pulled at least as hard as money. And where the original found that teaching opportunity costs changed how sunk time was treated, a short text on them changed nothing.",
          "Në origjinal, paratë e harxhuara i lëvizën zgjedhjet, nga 24,0% në 55,1%, por koha jo: 19,0% dhe 20,4%. Në përsëritje, koha tërhoqi të paktën aq fort sa paratë. Dhe aty ku origjinali gjeti se mësimi për koston e mundësisë ndryshonte trajtimin e kohës së humbur, një tekst i shkurtër për të nuk ndryshoi asgjë.",
          "Im Original verschob investiertes Geld die Wahl, von 24,0 % auf 55,1 %, Zeit aber nicht: 19,0 % und 20,4 %. In der Replikation zog Zeit mindestens so stark wie Geld. Und wo das Original fand, dass Unterricht über Opportunitätskosten den Umgang mit versunkener Zeit änderte, änderte ein kurzer Text darüber nichts.") },
        { type: "callout", reading: true, text: x(
          "Hours already spent hold a project as firmly as money. A team's time is a sunk cost too, and it rarely appears in the budget.",
          "Orët e harxhuara e mbajnë një projekt po aq fort sa paratë. Edhe koha e ekipit është kosto e humbur, dhe rrallë del në buxhet.",
          "Investierte Stunden halten ein Projekt so fest wie Geld. Auch die Zeit eines Teams ist versunkene Kosten, und sie steht selten im Budget.") },
      ],
      note: x(
        "Petrov et al. (2023), International Review of Social Psychology, a Registered Report; Soman (2001) as they report it, which the editors did not read. Imagined scenarios; 821 of 1,348 starters kept after checks. Percentages are the share of each group choosing the rocket engine.",
        "Petrov et al. (2023), International Review of Social Psychology, një Registered Report; Soman (2001) siç e raportojnë ata, redaksia nuk e lexoi. Skenarë të imagjinuar; 821 nga 1.348 që filluan mbetën pas kontrolleve. Përqindjet janë pjesa e secilit grup që zgjodhi motorin e raketës.",
        "Petrov et al. (2023), International Review of Social Psychology, ein Registered Report; Soman (2001), wie sie ihn berichten, von der Redaktion nicht gelesen. Gedachte Szenarien; 821 von 1.348 Teilnehmenden blieben nach den Prüfungen. Die Prozente sind der Anteil jeder Gruppe, der das Triebwerk wählte."),
      source: ["sunk-petrov-2023"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Information", "Informacion", "Information"), x("or commitment?", "apo angazhim?", "oder Bindung?")],
      lead: x(
        "A past choice also carries information, so commitment is hard to see from inside. Camerer and Weber first predicted each player's play from his record and draft place, then asked whether the place still added minutes. Only that extra counted as escalation.",
        "Një zgjedhje e shkuar mban edhe informacion, prandaj angazhimi shihet vështirë nga brenda. Camerer dhe Weber së pari e parashikuan lojën e çdo lojtari nga rezultatet dhe vendi në draft, pastaj pyetën nëse vendi shtonte ende minuta. Vetëm kjo shtesë u numërua si përshkallëzim.",
        "Eine frühere Wahl trägt auch Information, deshalb ist Bindung von innen schwer zu sehen. Camerer und Weber sagten zuerst das Spiel jedes Spielers aus Statistik und Draft-Platz voraus und fragten dann, ob der Platz noch Minuten hinzufügte. Nur dieses Mehr zählte als Eskalation."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("The zero question", "Pyetja zero", "Die Null-Frage"), p: x("what would we spend now if nothing had been spent so far?", "sa do të harxhonim tani nëse deri tani nuk do të ishte harxhuar asgjë?", "was würden wir jetzt ausgeben, wenn bisher nichts ausgegeben wäre?") },
          { h: x("Two columns, not three", "Dy kolona, jo tri", "Zwei Spalten, nicht drei"), p: x("report what remains to be spent and what it brings; leave the spent column out", "raporto sa mbetet për t'u harxhuar dhe çfarë sjell; lëre jashtë kolonën e harxhuar", "berichte, was noch auszugeben ist und was es bringt; ohne die Spalte des Ausgegebenen") },
          { h: x("Hours count too", "Edhe orët numërojnë", "Auch Stunden zählen"), p: x("put the team's hours still needed next to the money still needed", "vendos orët e ekipit që duhen ende pranë parave që duhen ende", "stelle die noch nötigen Teamstunden neben das noch nötige Geld") },
          { h: x("Before the start", "Para nisjes", "Vor dem Start"), p: x("the stop rule is set while the project is still only an offer", "rregulli i ndalimit vendoset kur projekti është ende vetëm një ofertë", "die Stopp-Regel steht fest, solange das Projekt noch ein Angebot ist") },
        ] },
        { type: "p", text: x(
          "Brian Sweis and colleagues let mice, rats and people spend a limited time budget waiting for rewards. The longer they had already waited, the likelier they were to wait to the end. Time spent weighing an offer before accepting it made no difference: the pull began only after the decision to go ahead.",
          "Brian Sweis dhe kolegët lanë minj, mi të mëdhenj dhe njerëz të harxhonin një buxhet të kufizuar kohe duke pritur shpërblime. Sa më gjatë kishin pritur, aq më e mundshme ishte të prisnin deri në fund. Koha për të peshuar një ofertë para pranimit nuk ndryshonte gjë: tërheqja nisi vetëm pas vendimit për të vazhduar.",
          "Brian Sweis und Kollegen ließen Mäuse, Ratten und Menschen ein begrenztes Zeitbudget mit Warten auf Belohnungen verbringen. Je länger sie schon gewartet hatten, desto eher warteten sie bis zum Ende. Zeit zum Abwägen vor dem Annehmen änderte nichts: Der Sog begann erst nach der Entscheidung weiterzumachen.") },
      ],
      note: x(
        "Camerer & Weber (1998), the two-stage estimate; Ho, Png & Reza (2017), section 8, for the zero question and leaving sunk costs out of reports; Petrov et al. (2023) for hours; Sweis et al. (2018), Science, author manuscript: foraging tasks with time, not money. The rows are the editors' proposal.",
        "Camerer & Weber (1998), vlerësimi me dy hapa; Ho, Png & Reza (2017), seksioni 8, për pyetjen zero dhe heqjen e kostove të humbura nga raportet; Petrov et al. (2023) për orët; Sweis et al. (2018), Science, dorëshkrimi i autorëve: detyra kërkimi ushqimi me kohë, jo me para. Rreshtat janë propozim i redaksisë.",
        "Camerer & Weber (1998), die zweistufige Schätzung; Ho, Png & Reza (2017), Abschnitt 8, für die Null-Frage und das Weglassen versunkener Kosten aus Berichten; Petrov et al. (2023) für Stunden; Sweis et al. (2018), Science, Manuskript der Autoren: Futtersuche-Aufgaben mit Zeit, nicht Geld. Die Zeilen sind ein Vorschlag der Redaktion."),
      source: ["sunk-camerer-1998", "sunk-ho-2017", "sunk-petrov-2023", "sunk-sweis-2018"],
    },
    {
      id: "tool", tool: "/tools/project-portfolio/", more: "the-decision-you-write-down",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The stop-or-go check", "Kontrolli ndal-apo-vazhdo", "Der Stopp-oder-weiter-Check"), x("at the tollgate", "në pikën e kalimit", "am Tollgate")],
      lead: x(
        "One card per project at each tollgate, filled in by the sponsor with someone who did not start the project. The Project Portfolio tool follows each project through its five phases and counts the days in each; more than 45 usually means the project is stuck. The card asks what it still needs and still brings.",
        "Një kartë për çdo projekt në çdo pikë kalimi, e plotësuar nga sponsori bashkë me dikë që nuk e nisi projektin. Mjeti Project Portfolio e ndjek çdo projekt nëpër pesë fazat e tij dhe numëron ditët në secilën; mbi 45 zakonisht do të thotë se projekti ka ngecur. Karta pyet çfarë i duhet ende dhe çfarë sjell ende.",
        "Eine Karte je Projekt an jedem Tollgate, ausgefüllt vom Sponsor zusammen mit jemandem, der das Projekt nicht gestartet hat. Das Werkzeug Project Portfolio führt jedes Projekt durch seine fünf Phasen und zählt die Tage in jeder; mehr als 45 heißen meist, dass es feststeckt. Die Karte fragt, was es noch braucht und noch bringt."),
      blocks: [
        { type: "form", items: [
          { h: x("Set at the start", "E vendosur në nisje", "Beim Start festgelegt"), hint: x("the result, the date and what would make us stop, written in the charter", "rezultati, data dhe çfarë do të na bënte të ndalonim, të shkruara në kartën e projektit", "Ergebnis, Termin und was uns stoppen würde, im Projektauftrag") },
          { h: x("Still to spend", "Ç'mbetet për t'u harxhuar", "Noch auszugeben"), hint: x("money and hours to finish, counted from today", "para dhe orë deri në fund, të numëruara nga sot", "Geld und Stunden bis zum Ende, ab heute gezählt") },
          { h: x("Still to gain", "Ç'mbetet për t'u fituar", "Noch zu gewinnen"), hint: x("what finishing brings now, not what was promised at the start", "çfarë sjell përfundimi tani, jo çfarë u premtua në nisje", "was das Fertigstellen jetzt bringt, nicht was am Start versprochen war") },
          { h: x("The zero question", "Pyetja zero", "Die Null-Frage"), hint: x("would we start this project today, knowing what we know?", "a do ta nisnim këtë projekt sot, me atë që dimë?", "würden wir dieses Projekt heute starten, mit dem, was wir wissen?") },
          { h: x("Who judges", "Kush gjykon", "Wer urteilt"), hint: x("the sponsor and one person with no stake in having started it", "sponsori dhe një person pa interes që projekti u nis", "der Sponsor und eine Person ohne Anteil am Start") },
          { h: x("Decision and date", "Vendimi dhe data", "Entscheidung und Termin"), hint: x("continue, change or stop; the next review; a stopped project closed with its lessons", "vazhdo, ndrysho ose ndal; rishikimi i radhës; një projekt i ndalur mbyllet me mësimet e veta", "weiter, ändern oder stoppen; nächste Prüfung; ein gestopptes Projekt wird mit seinen Lehren geschlossen") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Camerer & Weber (1998), Ho, Png & Reza (2017) and Sweis et al. (2018). It has not been tested. The 45 days are the tool's default signal, not a research finding. Writing a decision down before the outcome is the essay linked here.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Camerer & Weber (1998), Ho, Png & Reza (2017) dhe Sweis et al. (2018). Nuk është provuar. 45 ditët janë sinjali i paracaktuar i mjetit, jo gjetje kërkimi. Shkrimi i një vendimi para rezultatit është tema e esesë që lidhet këtu.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Camerer & Weber (1998), Ho, Png & Reza (2017) und Sweis et al. (2018). Sie ist nicht geprüft. Die 45 Tage sind das voreingestellte Signal des Werkzeugs, kein Forschungsergebnis. Eine Entscheidung vor dem Ergebnis aufzuschreiben, ist Thema des hier verlinkten Essays."),
      source: ["sunk-camerer-1998", "sunk-ho-2017", "sunk-sweis-2018"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
