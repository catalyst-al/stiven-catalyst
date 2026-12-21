// Management Review, No. 167: Who gets the credit: a meeting in virtual reality where an idea changed hands and most
// people did not see it, who they thought had said it first, five places where credit goes missing, what a coauthored
// paper was worth for tenure to men and to women, how payroll records count the names left off a paper, and a card for
// the meeting where ideas are chosen. Block: Role. Facts and their sources: docs/revista/management-review-nr-167.md.
// Read in full: Masters-Waage et al. (2024, Scientific Reports, the publisher's open PDF), Ross et al. (2022, Nature,
// open access, with the author correction of 2023; the supplementary information was not read), Sarsons, Gërxhani,
// Reuben & Schram (NYU Abu Dhabi Working Paper 0044, May 2020, published in the Journal of Political Economy in 2021;
// the journal pages were not read; the appendices only looked at) and Holcombe et al. (2020, PLOS ONE). Haynes &
// Heilman (2013), Ross & Sicoly (1979) and Caruso, Epley & Bazerman (2006) did not open in full and are not used. The
// thankless tasks are No. 157, social loafing and the visible own part No. 154: not repeated.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 167,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Who gets", "Kush e merr", "Wer bekommt"), x("the credit", "meritën", "die Anerkennung")],
  sub: x(
    "A meeting where an idea changed hands and few saw it, who people thought had said it first, five places where credit goes missing, what a joint paper was worth to men and women, the names left off a paper, and a card for meetings.",
    "Një mbledhje ku një ide ndërroi duar dhe pak e panë, kë menduan njerëzit se e tha të parin, pesë vende ku merita humbet, sa vlente një punim i përbashkët për burrat dhe gratë, emrat që mungojnë në një punim, dhe një kartë për mbledhjet.",
    "Eine Sitzung, in der eine Idee den Besitzer wechselte und kaum jemand es sah, wen man für den Urheber hielt, fünf Stellen, an denen Anerkennung verloren geht, was ein gemeinsamer Aufsatz Männern und Frauen brachte, fehlende Namen und eine Karte."),
  seo: x(
    "Credit for ideas and joint work: an idea taken over in a meeting, a coauthor penalty at tenure, names missing from papers, and a card for meetings.",
    "Merita për idetë dhe punën e përbashkët: një ide e marrë në mbledhje, ndëshkimi i bashkautorit, emrat që mungojnë në punime, dhe një kartë.",
    "Anerkennung für Ideen und Teamarbeit: eine übernommene Idee in der Sitzung, der Koautoren-Malus, fehlende Namen auf Aufsätzen und eine Karte."),
  feature: x(
    "In a meeting, an idea is often worth most to the last person who says it. When 154 students watched a meeting in virtual reality where one colleague repeated another's idea as his own, only 30% named the person who had said it first. Issue 167 shows who got the credit instead, five places where credit goes missing, what a joint paper was worth for tenure to men and to women, how names left off a paper are counted, and ends with a card for meetings.",
    "Në një mbledhje, një ide shpesh vlen më shumë për të fundit që e thotë. Kur 154 studentë ndoqën në realitet virtual një mbledhje ku një koleg përsëriti idenë e një tjetri si të vetën, vetëm 30% e emërtuan atë që e kishte thënë të parin. Numri 167 tregon kush e mori meritën në vend të tij, pesë vende ku merita humbet, sa vlente një punim i përbashkët për burrat dhe gratë, si numërohen emrat që mungojnë në një punim, dhe mbyllet me një kartë për mbledhjet.",
    "In einer Sitzung gehört eine Idee oft dem, der sie zuletzt ausspricht. Als 154 Studierende in virtueller Realität eine Sitzung verfolgten, in der ein Kollege die Idee eines anderen als seine eigene wiederholte, nannten nur 30 % den, der sie zuerst gesagt hatte. Ausgabe 167 zeigt, wer die Anerkennung stattdessen bekam, fünf Stellen, an denen sie verloren geht, was ein gemeinsamer Aufsatz Männern und Frauen für die Festanstellung brachte, wie fehlende Namen gezählt werden, und endet mit einer Karte für Sitzungen."),
  figure: { n: x("30%", "30%", "30 %"), by: "Masters-Waage et al., 2024", t: x(
    "of 154 students in a virtual-reality meeting named the colleague who first said the idea the team chose; another had repeated it as his own.",
    "e 154 studentëve në një mbledhje virtuale e emërtuan kolegun që e tha të parin idenë e zgjedhur; një tjetër e kishte përsëritur si të vetën.",
    "von 154 Studierenden in einer VR-Sitzung nannten den Kollegen, der die gewählte Idee zuerst sagte; ein anderer hatte sie als seine wiederholt.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The idea that changed hands", "Ideja që ndërroi duar", "Die Idee, die den Besitzer wechselte") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Alone or together", "Vetëm apo bashkë", "Allein oder gemeinsam") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The credit check after a meeting", "Kontrolli i meritës pas mbledhjes", "Der Anerkennungs-Check nach der Sitzung") },
  ],
  sources: ["credit-masters-waage-2024", "credit-ross-2022", "credit-sarsons-2021", "credit-holcombe-2020"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Most good work at work is done together, and most of it is judged one person at a time. Between the two sits a quiet decision: whose name goes with the idea, the result, the paper. This issue looks at how that decision is made, and how often it is made without anyone noticing.",
        "Pjesa më e madhe e punës së mirë bëhet bashkë, dhe pjesa më e madhe e saj vlerësohet një person në një kohë. Mes të dyjave qëndron një vendim i heshtur: emri i kujt shkon me idenë, rezultatin, punimin. Ky numër shikon si merret ky vendim, dhe sa shpesh merret pa e vënë re askush.",
        "Gute Arbeit entsteht meist gemeinsam und wird meist einzeln beurteilt. Dazwischen liegt eine stille Entscheidung: Wessen Name gehört zur Idee, zum Ergebnis, zum Aufsatz? Diese Ausgabe fragt, wie diese Entscheidung fällt, und wie oft sie fällt, ohne dass es jemand bemerkt."),
      body: x(
        "The story is a meeting in virtual reality where one colleague repeated another's idea. The numbers show whom the viewers took for its author. The model sets out five places where credit goes missing. The research follows economists to tenure, alone and with coauthors. The measure counts the names missing from papers in payroll records. A credit check for meetings closes the issue.",
        "Historia është një mbledhje në realitet virtual ku një koleg përsëriti idenë e një tjetri. Shifrat tregojnë kë e morën shikuesit për autorin e saj. Modeli shpjegon pesë vende ku merita humbet. Kërkimi ndjek ekonomistët deri te emërimi i përhershëm, vetëm dhe me bashkautorë. Matja numëron emrat që mungojnë në punime, nga regjistrat e pagave. Një kontroll i meritës për mbledhjet e mbyll numrin.",
        "Die Geschichte ist eine Sitzung in virtueller Realität, in der ein Kollege die Idee eines anderen wiederholte. Die Zahlen zeigen, wen die Zuschauer für den Urheber hielten. Das Modell nennt fünf Stellen, an denen Anerkennung verloren geht. Die Forschung begleitet Ökonomen zur Festanstellung, allein und mit Koautoren. Die Messung zählt fehlende Namen auf Aufsätzen anhand von Lohnakten. Ein Check für Sitzungen schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The idea that", "Ideja që", "Die Idee, die den"), x("changed hands", "ndërroi duar", "Besitzer wechselte")],
      lead: x(
        "At a US university, 154 students put on a headset and sat at the table while four colleagues chose a site for a new market. The man on the far right proposed the riverside; the idea was not taken up. About 90 seconds later the man on the far left proposed the riverside, and the team agreed.",
        "Në një universitet amerikan, 154 studentë vunë kufjet e realitetit virtual dhe u ulën në tryezë, ndërsa katër kolegë zgjidhnin vendin për një treg të ri. Burri në skajin e djathtë propozoi bregun e lumit; ideja nuk u mor parasysh. Rreth 90 sekonda më vonë burri në skajin e majtë propozoi bregun e lumit, dhe ekipi ra dakord.",
        "An einer US-Universität setzten 154 Studierende eine VR-Brille auf und saßen mit am Tisch, während vier Kollegen einen Standort für einen neuen Markt wählten. Der Mann ganz rechts schlug das Flussufer vor; niemand griff es auf. Etwa 90 Sekunden später schlug der Mann ganz links das Flussufer vor, und das Team stimmte zu."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("99%", "99%", "99 %"), t: x("chose the riverside as the best idea of the meeting", "zgjodhën bregun e lumit si idenë më të mirë të mbledhjes", "wählten das Flussufer als beste Idee der Sitzung") },
          { n: x("30%", "30%", "30 %"), t: x("named the man who had said it first; with four people at the table, a guess gives 25%", "emërtuan burrin që e kishte thënë të parin; me katër veta në tryezë, një hamendje jep 25%", "nannten den Mann, der sie zuerst gesagt hatte; bei vier Leuten am Tisch ergibt Raten 25 %") },
        ] },
        { type: "p", text: x(
          "The repeat was plain to see and to hear; the viewers were not told to look for it. Nearly all of them had followed what was said. Far fewer had kept track of who said it. The team member who repeated the idea, the authors write, benefited from doing so.",
          "Përsëritja shihej dhe dëgjohej qartë; shikuesve nuk u qe thënë ta kërkonin. Pothuajse të gjithë e kishin ndjekur çfarë u tha. Shumë më pak e kishin mbajtur mend kush e tha. Anëtari që e përsëriti idenë, shkruajnë autorët, fitoi prej saj.",
          "Die Wiederholung war deutlich zu sehen und zu hören; niemand hatte die Zuschauer gebeten, darauf zu achten. Fast alle waren dem Inhalt gefolgt. Weit weniger hatten behalten, wer was gesagt hatte. Das Teammitglied, das die Idee wiederholte, so die Autoren, profitierte davon.") },
        { type: "callout", reading: true, text: x(
          "The meeting remembered the idea and forgot its owner. Nobody had to lie for the credit to move.",
          "Mbledhja e mbajti mend idenë dhe e harroi pronarin e saj. Askush nuk pati nevojë të gënjente që merita të lëvizte.",
          "Die Sitzung behielt die Idee und vergaß ihren Urheber. Niemand musste lügen, damit die Anerkennung wanderte.") },
      ],
      note: x(
        "Masters-Waage et al. (2024), Scientific Reports: a 20-minute 360-degree video with four paid actors; the idea scene lasted about two minutes. Participants averaged 20 years of age; most had made team decisions before. The script left open whether the repeat was deliberate.",
        "Masters-Waage et al. (2024), Scientific Reports: një video 360 gradë prej 20 minutash me katër aktorë të paguar; skena e idesë zgjati rreth dy minuta. Pjesëmarrësit ishin mesatarisht 20 vjeç; shumica kishin marrë më parë vendime në ekip. Skenari e la të hapur nëse përsëritja ishte e qëllimshme.",
        "Masters-Waage et al. (2024), Scientific Reports: ein 20-minütiges 360-Grad-Video mit vier bezahlten Schauspielern; die Ideenszene dauerte etwa zwei Minuten. Die Teilnehmenden waren im Schnitt 20 Jahre alt; die meisten hatten schon im Team entschieden. Ob die Wiederholung Absicht war, ließ das Drehbuch offen."),
      source: ["credit-masters-waage-2024"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Who said it", "Kush e tha", "Wer hat es"), x("first?", "i pari?", "zuerst gesagt?")],
      lead: x(
        "After the scene, the viewers chose the site they preferred and then answered, for each idea, who had shared it first. They were also asked whom they would credit with the idea. The answers about the riverside split three ways.",
        "Pas skenës, shikuesit zgjodhën vendin që preferonin dhe pastaj u përgjigjën, për çdo ide, kush e kishte thënë të parin. U pyetën gjithashtu kujt do t'ia jepnin meritën për idenë. Përgjigjet për bregun e lumit u ndanë në tri pjesë.",
        "Nach der Szene wählten die Zuschauer ihren bevorzugten Standort und gaben dann für jede Idee an, wer sie zuerst geäußert hatte. Außerdem sollten sie sagen, wem sie die Idee zuschreiben würden. Die Antworten zum Flussufer teilten sich dreifach."),
      blocks: [
        { type: "hbars", max: 100, source: ["credit-masters-waage-2024"],
          label: x("Who had first said the riverside idea, in the viewers' answers, % of participants (2024)", "Kush e kishte thënë të parin idenë e bregut të lumit, sipas shikuesve, % e pjesëmarrësve (2024)", "Wer die Idee vom Flussufer zuerst sagte, laut den Zuschauern, % der Teilnehmenden (2024)"),
          items: [
            { k: x("The man who repeated it", "Burri që e përsëriti", "Der Mann, der sie wiederholte"), v: 38.93, n: pcd("38.9"), alert: true },
            { k: x("The man who said it first", "Burri që e tha të parin", "Der Mann, der sie zuerst sagte"), v: 30.2, n: pcd("30.2") },
            { k: x("One of the other two", "Njëri nga dy të tjerët", "Einer der beiden anderen"), v: 29.53, n: pcd("29.5") },
          ] },
        { type: "p", text: x(
          "Credit followed memory: 42.3% gave the idea to the man who repeated it, 29.5% to the man who had first said it. Those who said they had been more attentive noticed more often. A team with a woman and a Black man in it raised noticing from 27% to 33%, a gap that was not significant.",
          "Merita ndoqi kujtesën: 42,3% ia dhanë idenë burrit që e përsëriti, 29,5% burrit që e kishte thënë të parin. Ata që thanë se kishin qenë më të vëmendshëm e vunë re më shpesh. Një ekip me një grua dhe një burrë me ngjyrë e ngriti vënien re nga 27% në 33%, një ndryshim jo i rëndësishëm statistikisht.",
          "Die Anerkennung folgte dem Gedächtnis: 42,3 % schrieben die Idee dem Mann zu, der sie wiederholte, 29,5 % dem, der sie zuerst gesagt hatte. Wer angab, aufmerksamer gewesen zu sein, bemerkte es öfter. Ein Team mit einer Frau und einem Schwarzen Mann hob die Quote von 27 % auf 33 %, nicht signifikant.") },
        { type: "callout", reading: true, text: x(
          "The repeater did not need most people to believe him. He needed only more of them than the man who had spoken first.",
          "Atij që e përsëriti nuk i duhej që shumica ta besonte. I duhej vetëm të kishte më shumë njerëz pas vetes se burri që kishte folur i pari.",
          "Der Wiederholer brauchte nicht die Mehrheit. Er brauchte nur mehr Stimmen als der Mann, der zuerst gesprochen hatte.") },
      ],
      note: x(
        "Masters-Waage et al. (2024): 154 recruited, about 149 in the analyses; the three shares add up to 98.7%, as reported. The diverse team kept the same two white men as speaker and repeater. Credit for the other two is not reported. Social loafing is in No. 154.",
        "Masters-Waage et al. (2024): 154 të rekrutuar, rreth 149 në analiza; të tri pjesët mblidhen në 98,7%, siç raportohen. Ekipi i larmishëm mbajti të njëjtët dy burra të bardhë si folës dhe si përsëritës. Merita për dy të tjerët nuk raportohet. Përtacia shoqërore është te Nr. 154.",
        "Masters-Waage et al. (2024): 154 angeworben, rund 149 in den Analysen; die drei Anteile ergeben 98,7 %, wie berichtet. Das gemischte Team behielt dieselben zwei weißen Männer als Urheber und Wiederholer. Die Anerkennung für die beiden anderen wird nicht berichtet. Soziales Faulenzen steht in Nr. 154."),
      source: ["credit-masters-waage-2024"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Where credit", "Ku humbet", "Wo Anerkennung"), x("goes missing", "merita", "verloren geht")],
      lead: x(
        "The studies in this issue point to five places where a contribution can lose its name on the way from the work to the review. None of them needs bad intent; most of them need only that nobody writes down who did what, and when.",
        "Studimet e këtij numri tregojnë pesë vende ku një kontribut mund ta humbasë emrin gjatë rrugës nga puna te vlerësimi. Asnjëri nuk kërkon qëllim të keq; shumica kërkojnë vetëm që askush të mos shkruajë kush bëri çfarë, dhe kur.",
        "Die Studien dieser Ausgabe zeigen fünf Stellen, an denen ein Beitrag auf dem Weg von der Arbeit zur Beurteilung seinen Namen verlieren kann. Keine braucht böse Absicht; die meisten brauchen nur, dass niemand aufschreibt, wer was wann getan hat."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Not seen", "E padukshme", "Nicht gesehen"), p: x("the work is not known or is underestimated by those who decide", "puna nuk dihet ose nënvlerësohet nga ata që vendosin", "die Arbeit ist unbekannt oder wird von den Entscheidern unterschätzt") },
          { h: x("Who said what", "Kush tha çfarë", "Wer sagte was"), p: x("the idea is remembered, the speaker less; a repeat moves it", "ideja mbahet mend, folësi më pak; një përsëritje e zhvendos", "die Idee bleibt, der Sprecher weniger; eine Wiederholung verschiebt sie") },
          { h: x("Only the sum", "Vetëm shuma", "Nur die Summe"), p: x("when only the joint result is seen, beliefs fill in the shares", "kur shihet vetëm rezultati i përbashkët, besimet plotësojnë pjesët", "sieht man nur das Gesamtergebnis, füllen Erwartungen die Anteile") },
          { h: x("Unwritten rules", "Rregulla të pashkruara", "Ungeschriebene Regeln"), p: x("what earns a name is unclear and often set by the most senior", "çfarë të jep emrin është e paqartë dhe shpesh e vendos më i vjetri", "was einen Namen einbringt, ist unklar und oft Sache der Ranghöchsten") },
          { h: x("Settled at the end", "E vendosur në fund", "Am Ende geregelt"), p: x("roles sorted out when memories are fuzzy, often by the most junior", "rolet ndahen kur kujtesa është e mjegullt, shpesh nga më i riu", "Rollen werden geklärt, wenn die Erinnerung verblasst, oft vom Jüngsten") },
        ] },
        { type: "p", text: x(
          "Science has begun to write it down. CRediT, a list of 14 kinds of contribution from ideas to analysis, writing and supervision, has been taken up by hundreds of journals. Holcombe and colleagues advise filling it in at the start of a project and revisiting it at the end.",
          "Shkenca ka nisur ta shkruajë. CRediT, një listë me 14 lloje kontributi, nga idetë te analiza, shkrimi dhe mbikëqyrja, është marrë nga qindra revista. Holcombe dhe kolegët këshillojnë ta plotësosh në fillim të projektit dhe ta rishikosh në fund.",
          "Die Wissenschaft hat begonnen, es aufzuschreiben. CRediT, eine Liste von 14 Beitragsarten von Ideen über Analyse und Schreiben bis zur Betreuung, nutzen Hunderte Zeitschriften. Holcombe und Kollegen raten, sie zu Projektbeginn auszufüllen und am Ende zu prüfen.") },
      ],
      note: x(
        "Rows grouped by the editors from Ross et al. (2022, survey and interviews), Masters-Waage et al. (2024), Sarsons et al. (2021) and Holcombe et al. (2020), who note that a third to two-thirds of researchers report authorship disputes in surveys they cite. CRediT can also mark a role as lead, equal or supporting.",
        "Rreshtat të grupuara nga redaksia nga Ross et al. (2022, anketa dhe intervistat), Masters-Waage et al. (2024), Sarsons et al. (2021) dhe Holcombe et al. (2020), që vërejnë se nga një e treta deri në dy të tretat e kërkuesve raportojnë mosmarrëveshje për autorësinë në anketat që citojnë. CRediT mund ta shënojë një rol edhe si drejtues, i barabartë ose mbështetës.",
        "Zeilen von der Redaktion gruppiert nach Ross et al. (2022, Umfrage und Interviews), Masters-Waage et al. (2024), Sarsons et al. (2021) und Holcombe et al. (2020), die nach zitierten Umfragen ein bis zwei Drittel der Forschenden mit Autorschaftsstreit nennen. CRediT kann eine Rolle auch als führend, gleich oder unterstützend markieren."),
      source: ["credit-ross-2022", "credit-masters-waage-2024", "credit-sarsons-2021", "credit-holcombe-2020"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Alone or", "Vetëm apo", "Allein oder"), x("together", "bashkë", "gemeinsam")],
      lead: x(
        "Heather Sarsons and colleagues coded the CVs of economists up for tenure at 35 top US departments in 1985–2014. With about as many papers, 73% of the men got tenure and 52% of the women. The gap lay in the coauthored papers.",
        "Heather Sarsons dhe kolegët koduan CV-të e ekonomistëve që u paraqitën për emërim të përhershëm në 35 departamente të njohura amerikane në vitet 1985–2014. Me afërsisht po aq punime, emërimin e morën 73% e burrave dhe 52% e grave. Hendeku ishte te punimet me bashkautorë.",
        "Heather Sarsons und Kollegen werteten Lebensläufe von Ökonomen aus, die 1985–2014 an 35 führenden US-Fakultäten zur Festanstellung anstanden. Bei etwa gleich vielen Aufsätzen wurden 73 % der Männer und 52 % der Frauen fest angestellt. Die Lücke lag bei den Gemeinschaftsaufsätzen."),
      blocks: [
        { type: "pairs", from: x("Men", "Burrat", "Männer"), to: x("Women", "Gratë", "Frauen"), max: 20, source: ["credit-sarsons-2021"],
          label: x("Rise in the chance of tenure with one more paper, percentage points, by kind of paper", "Rritja e gjasës për emërim me një punim më shumë, pikë përqindjeje, sipas llojit të punimit", "Anstieg der Chance auf Festanstellung je weiterem Aufsatz, Prozentpunkte, nach Art des Aufsatzes"),
          rows: [
            { k: x("Written alone", "I shkruar vetëm", "Allein verfasst"), a: 9.5, an: dec("9.5"), b: 15.5, bn: dec("15.5") },
            { k: x("With coauthors", "Me bashkautorë", "Mit Koautoren"), a: 7.4, an: dec("7.4"), b: 4.7, bn: dec("4.7") },
            { k: x("With men only", "Vetëm me burra", "Nur mit Männern"), a: 7.8, an: dec("7.8"), b: 1.8, bn: dec("1.8"), alert: true },
          ] },
        { type: "p", text: x(
          "Two experiments took away the question of who did more. Shown a man's and a woman's own scores on a maths quiz, 506 online predictors foresaw no gap; shown only the pair's sum, they rated the woman lower. Among 479 recruiters shown summed scores, men picked the woman less often, women more often.",
          "Dy eksperimente e hoqën pyetjen se kush bëri më shumë. Kur panë pikët e veçanta të një burri dhe një gruaje në një kuiz matematike, 506 parashikues në internet nuk parashikuan asnjë hendek; kur panë vetëm shumën e çiftit, gruan e vlerësuan më poshtë. Mes 479 rekrutuesve që panë shuma, burrat e zgjodhën gruan më rrallë, gratë më shpesh.",
          "Zwei Experimente nahmen die Frage, wer mehr tat. Sahen 506 Online-Prognostiker die eigenen Punkte eines Mannes und einer Frau in einem Mathequiz, sagten sie keine Lücke voraus; sahen sie nur die Summe des Paares, schätzten sie die Frau schwächer. Von 479 Personalern mit Summenwerten wählten Männer die Frau seltener, Frauen öfter.") },
        { type: "callout", reading: true, text: x(
          "A joint result hides the parts. Whoever reads it fills them in with what he already believes about who is good at what.",
          "Një rezultat i përbashkët i fsheh pjesët. Kush e lexon i plotëson me atë që beson tashmë për kush është i mirë në çfarë.",
          "Ein gemeinsames Ergebnis verbirgt die Anteile. Wer es liest, füllt sie mit dem, was er ohnehin glaubt, wer worin gut ist.") },
      ],
      note: x(
        "Sarsons et al., Journal of Political Economy (2021); the editors read the 2020 working paper. Tenure is inferred from the CVs; the estimates control for paper quality, citations, field, school and year, and are correlations. On a grammar quiz no gap was predicted. The thankless tasks are in No. 157.",
        "Sarsons et al., Journal of Political Economy (2021); redaksia lexoi versionin e punës të vitit 2020. Emërimi nxirret nga CV-të; vlerësimet kontrollojnë cilësinë e punimeve, citimet, fushën, shkollën dhe vitin, dhe janë korrelacione. Në një kuiz gramatike nuk u parashikua asnjë hendek. Detyrat pa shpërblim janë te Nr. 157.",
        "Sarsons et al., Journal of Political Economy (2021); die Redaktion las das Arbeitspapier von 2020. Die Festanstellung ist aus den Lebensläufen erschlossen; die Schätzungen berücksichtigen Qualität, Zitate, Fach, Hochschule und Jahr und sind Korrelationen. Beim Grammatikquiz wurde keine Lücke vorhergesagt. Undankbare Aufgaben stehen in Nr. 157."),
      source: ["credit-sarsons-2021"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Counting the names", "Të numërosh emrat", "Die fehlenden Namen"), x("that are missing", "që mungojnë", "zählen")],
      lead: x(
        "Matthew Ross and colleagues matched the payroll of 9,778 research teams at US universities, 128,859 people in 2013–2016, to the 39,426 articles and 7,675 patents they produced. Women had a 2.1% chance of being named on a given paper or patent of their team, men 4.2%.",
        "Matthew Ross dhe kolegët e lidhën listën e pagave të 9.778 ekipeve kërkimore në universitete amerikane, 128.859 vetë në vitet 2013–2016, me 39.426 artikujt dhe 7.675 patentat që prodhuan. Gratë kishin 2,1% gjasë të emërtoheshin në një artikull ose patentë të caktuar të ekipit të tyre, burrat 4,2%.",
        "Matthew Ross und Kollegen verknüpften die Lohnlisten von 9.778 Forschungsteams an US-Universitäten, 128.859 Personen in den Jahren 2013–2016, mit den 39.426 Artikeln und 7.675 Patenten, die daraus hervorgingen. Frauen hatten eine Chance von 2,1 %, auf einem Artikel oder Patent ihres Teams genannt zu werden, Männer von 4,2 %."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("13%", "13%", "13 %"), t: x("lower odds for a woman to be named on an article of her team, same job and team; on patents 58%", "më pak gjasë që një grua të emërtohet në një artikull të ekipit, me punë dhe ekip të njëjtë; te patentat 58%", "geringer die Chance einer Frau, auf einem Artikel ihres Teams zu stehen, bei gleicher Stelle; bei Patenten 58 %") },
          { n: x("43%", "43%", "43 %"), t: x("of women in a survey of 2,660 scientists had been left off a paper they worked on; of men, 38%", "e grave në një anketë me 2.660 shkencëtarë ishin lënë jashtë një punimi ku punuan; e burrave, 38%", "der Frauen in einer Umfrage unter 2.660 Forschenden fehlten auf einem Aufsatz, an dem sie mitwirkten; der Männer 38 %") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("Potential", "Të mundshmit", "Mögliche"), p: x("everyone paid by the team a year before the paper", "të gjithë të paguarit nga ekipi një vit para punimit", "alle, die das Team ein Jahr vor dem Aufsatz bezahlte") },
          { h: x("Actual", "Të vërtetët", "Tatsächliche"), p: x("the names printed on the paper or patent", "emrat e shtypur në punim ose patentë", "die Namen auf dem Aufsatz oder Patent") },
          { h: x("The gap", "Hendeku", "Die Lücke"), p: x("a group's share of potential names against its share of actual ones", "pjesa e një grupi te emrat e mundshëm kundrejt pjesës te emrat e vërtetë", "Anteil einer Gruppe an möglichen gegen ihren Anteil an tatsächlichen Namen") },
        ] },
      ],
      note: x(
        "Ross et al. (2022), Nature, corrected in 2023; research-intensive universities only, and unpaid work is not in the payroll. The gap grew with citations. Among 871 who gave reasons, 49% of women and 39% of men said others had underestimated their work. The rows are the editors' summary.",
        "Ross et al. (2022), Nature, e korrigjuar më 2023; vetëm universitete me shumë kërkim, dhe puna pa pagesë nuk është në listën e pagave. Hendeku rritej me citimet. Mes 871 që dhanë arsye, 49% e grave dhe 39% e burrave thanë se të tjerët ua kishin nënvlerësuar punën. Rreshtat janë përmbledhje e redaksisë.",
        "Ross et al. (2022), Nature, 2023 korrigiert; nur forschungsstarke Universitäten, und unbezahlte Arbeit steht nicht in der Lohnliste. Die Lücke wuchs mit den Zitaten. Von 871, die Gründe nannten, sagten 49 % der Frauen und 39 % der Männer, ihre Arbeit sei unterschätzt worden. Die Zeilen fasst die Redaktion zusammen."),
      source: ["credit-ross-2022"],
    },
    {
      id: "tool", tool: "/tools/kaizen-board/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The credit check", "Kontrolli i meritës", "Der Anerkennungs-Check"), x("after a meeting", "pas mbledhjes", "nach der Sitzung")],
      lead: x(
        "Kaizen Board keeps every improvement idea with the name of the person who proposed it, an owner and a status, counts the ideas per person and names the idea of the month. Enter the name when the idea is first said, and go through this card after any meeting where ideas are chosen.",
        "Kaizen Board e mban çdo ide përmirësimi me emrin e personit që e propozoi, një përgjegjës dhe një status, i numëron idetë për person dhe shpall idenë e muajit. Shkruaje emrin kur ideja thuhet për herë të parë, dhe kaloje këtë kartë pas çdo mbledhjeje ku zgjidhen ide.",
        "Kaizen Board führt jede Verbesserungsidee mit dem Namen dessen, der sie vorschlug, einem Verantwortlichen und einem Status, zählt die Ideen je Person und kürt die Idee des Monats. Tragen Sie den Namen ein, wenn die Idee zum ersten Mal fällt, und gehen Sie diese Karte nach jeder Sitzung durch, in der Ideen gewählt werden."),
      blocks: [
        { type: "form", items: [
          { h: x("The first voice", "Zëri i parë", "Die erste Stimme"), hint: x("for each idea chosen, who said it first, in the minutes", "për çdo ide të zgjedhur, kush e tha të parin, në procesverbal", "für jede gewählte Idee, wer sie zuerst sagte, im Protokoll") },
          { h: x("Repeated with a name", "E përsëritur me emër", "Mit Namen wiederholt"), hint: x("“as Ana said”: a restated idea keeps its author", "“siç tha Ana”: një ide e rithënë e mban autorin", "„wie Ana sagte“: eine wiederholte Idee behält ihre Urheberin") },
          { h: x("Roles at the start", "Rolet në fillim", "Rollen am Anfang"), hint: x("who does what on the project, written down on day one", "kush bën çfarë në projekt, e shkruar ditën e parë", "wer was im Projekt tut, am ersten Tag notiert") },
          { h: x("Roles at the end", "Rolet në fund", "Rollen am Ende"), hint: x("the same list checked before the result is presented", "e njëjta listë e kontrolluar para se të paraqitet rezultati", "dieselbe Liste geprüft, bevor das Ergebnis vorgestellt wird") },
          { h: x("The parts, not the sum", "Pjesët, jo shuma", "Die Teile, nicht die Summe"), hint: x("what the review sees of each person, not only the team's result", "çfarë sheh vlerësimi për secilin, jo vetëm rezultatin e ekipit", "was die Beurteilung von jedem sieht, nicht nur das Teamergebnis") },
          { h: x("The quiet ones", "Të heshturit", "Die Stillen"), hint: x("whose work was used today and not named", "puna e kujt u përdor sot dhe nuk u përmend", "wessen Arbeit heute genutzt und nicht genannt wurde") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Masters-Waage et al. (2024), who advise naming the person whose idea is restated, Holcombe et al. (2020), who advise agreeing roles at the start, and Sarsons et al. (2021), where a clear individual signal removed the gap. It has not been tested.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Masters-Waage et al. (2024), që këshillojnë të përmendet personi, ideja e të cilit rithuhet, Holcombe et al. (2020), që këshillojnë të bihet dakord për rolet në fillim, dhe Sarsons et al. (2021), ku një sinjal i qartë individual e zhduku hendekun. Nuk është provuar.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Masters-Waage et al. (2024), die raten, den Urheber einer wiederholten Idee zu nennen, Holcombe et al. (2020), die raten, Rollen zu Beginn zu vereinbaren, und Sarsons et al. (2021), bei denen ein klares Einzelsignal die Lücke schloss. Sie ist nicht geprüft."),
      source: ["credit-masters-waage-2024", "credit-holcombe-2020", "credit-sarsons-2021"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
