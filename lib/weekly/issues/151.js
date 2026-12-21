// Management Review, No. 151: Judged by the result, outcome bias: why the same decision is rated better when it ends
// well, what a replication 35 years later found, which information should and should not move a verdict, how people
// cut a partner's pay for a roll of the die, and how a decision is judged before its result. Block: Role. Facts and
// their sources: docs/revista/management-review-nr-151.md. Read in full: Baron & Hershey (1988, the published Journal of
// Personality and Social Psychology article, from an open copy), Aiyer, Kam, Ng, Young, Shi & Feldman (2023,
// International Review of Social Psychology, PubMed Central) and Gurdal, Miller & Rustichini (2013, the IGIER working
// paper 494 of 31 August 2013, the version accepted by the Journal of Political Economy; the appendices only browsed).
// Not used: Gino, Moore & Bazerman (2008/2009, outcome bias in ethical judgements) and Gino, Shu & Bazerman (2010): the
// HBS copies did not open; Lefgren, Platt & Price (2015, basketball coaches) and König-Kersting et al. (2021, financial
// agents): no full text opened. Regression to the mean is No. 82, the After Action Review No. 49, just culture No. 50,
// decisions under pressure No. 62.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 151,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Judged by the result:", "I gjykuar nga rezultati:", "Nach dem Ergebnis beurteilt:"), x("outcome bias", "paragjykimi i rezultatit", "die Ergebnisverzerrung")],
  sub: x(
    "The same decision rated twice, a replication 35 years later, three kinds of information, a partner paid less for a roll of the die, how a decision is judged before its result, and a page for writing it down.",
    "I njëjti vendim i vlerësuar dy herë, një përsëritje 35 vjet më vonë, tri lloje informacioni, një partner i paguar më pak për një hedhje zari, si gjykohet një vendim para rezultatit, dhe një faqe për ta shkruar.",
    "Dieselbe Entscheidung zweimal bewertet, eine Wiederholung 35 Jahre später, drei Arten von Information, ein Partner, der für einen Würfelwurf weniger bekommt, wie man eine Entscheidung vor ihrem Ergebnis beurteilt, und ein Blatt dafür."),
  seo: x(
    "Outcome bias at work: why the same decision is rated better when it ends well, what the experiments show, and how to judge a decision before its result.",
    "Paragjykimi i rezultatit: pse i njëjti vendim vlerësohet më mirë kur mbaron mirë, çfarë tregojnë eksperimentet dhe si gjykohet para rezultatit.",
    "Ergebnisverzerrung: warum dieselbe Entscheidung besser bewertet wird, wenn sie gut ausgeht, was Experimente zeigen und wie man vorher urteilt."),
  feature: x(
    "A surgeon operates, knowing that 8% of patients die from the operation. If the patient lives, the decision looks wise; if he dies, the same decision looks careless. Issue 151 shows how strongly a result moves the verdict, even among people who say it should not, what a replication found 35 years later, how people cut a partner's pay for a roll of the die, and how a team judges a decision on what was known.",
    "Një kirurg operon, duke ditur që 8% e pacientëve vdesin nga operacioni. Nëse pacienti jeton, vendimi duket i mençur; nëse vdes, i njëjti vendim duket i pakujdesshëm. Numri 151 tregon sa fort e lëviz rezultati gjykimin, edhe te njerëzit që thonë se nuk duhet, çfarë gjeti një përsëritje 35 vjet më vonë, si ia prenë njerëzit pagesën partnerit për një hedhje zari, dhe si e gjykon një ekip vendimin sipas asaj që dihej.",
    "Ein Chirurg operiert und weiß, dass 8 % der Patienten an der Operation sterben. Überlebt der Patient, wirkt die Entscheidung klug; stirbt er, wirkt dieselbe Entscheidung leichtfertig. Ausgabe 151 zeigt, wie stark ein Ergebnis das Urteil verschiebt, auch bei Menschen, die sagen, es dürfe nicht zählen, was eine Wiederholung 35 Jahre später fand, wie Menschen einem Partner für einen Würfelwurf weniger zahlten und wie ein Team nach dem urteilt, was bekannt war."),
  figure: { n: dec("1.36"), by: "Aiyer et al. (2023)", t: x(
    "points more, on a scale from −3 to +3, for the same doctor's decision to operate when the operation succeeded than when it failed. 692 adults, online.",
    "pikë më shumë, në një shkallë nga −3 deri në +3, për të njëjtin vendim të mjekut për të operuar kur operacioni pati sukses se kur dështoi. 692 të rritur, në internet.",
    "Punkte mehr, auf einer Skala von −3 bis +3, für dieselbe Entscheidung des Arztes zu operieren, wenn die Operation gelang, als wenn sie misslang. 692 Erwachsene, online.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The same decision, two verdicts", "I njëjti vendim, dy gjykime", "Dieselbe Entscheidung, zwei Urteile") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Paid less for a roll of the die", "Paguar më pak për një hedhje zari", "Weniger Geld für einen Würfelwurf") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The decision on one page, before the result", "Vendimi në një faqe, para rezultatit", "Die Entscheidung auf einer Seite, vor dem Ergebnis") },
  ],
  sources: ["outcome-baron-hershey-1988", "outcome-aiyer-2023", "outcome-gurdal-2013"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Managers judge decisions every week: the hire that worked out, the order that sat in stock, the shortcut that went fine. Most of the time they already know the result when they judge. This issue asks how much the result alone changes the verdict, even when everything else about the decision is known.",
        "Menaxherët gjykojnë vendime çdo javë: punësimin që doli mirë, porosinë që mbeti në magazinë, rrugën e shkurtër që shkoi mirë. Shumicën e herëve e dinë rezultatin kur gjykojnë. Ky numër pyet sa e ndryshon gjykimin vetëm rezultati, edhe kur dihet gjithçka tjetër për vendimin.",
        "Führungskräfte beurteilen jede Woche Entscheidungen: die Einstellung, die sich bewährt hat, die Bestellung, die im Lager liegt, die Abkürzung, die gut ging. Meist kennen sie das Ergebnis schon, wenn sie urteilen. Diese Ausgabe fragt, wie sehr das Ergebnis allein das Urteil verändert, auch wenn alles andere an der Entscheidung bekannt ist."),
      body: x(
        "A study from 1988 shows the same medical decision rated twice. The numbers show a large replication from 2023. The model is three kinds of information and which of them may move a verdict. The research is an experiment in which people paid a partner for luck. The measure is how to judge a decision before its result. A page for writing a decision down closes the issue.",
        "Një studim i vitit 1988 tregon të njëjtin vendim mjekësor të vlerësuar dy herë. Shifrat tregojnë një përsëritje të madhe të vitit 2023. Modeli janë tri lloje informacioni dhe cili prej tyre mund ta lëvizë gjykimin. Kërkimi është një eksperiment ku njerëzit paguan një partner për fatin. Matja është si gjykohet një vendim para rezultatit. Një faqe për ta shkruar vendimin e mbyll numrin.",
        "Eine Studie von 1988 zeigt dieselbe medizinische Entscheidung zweimal bewertet. Die Zahlen zeigen eine große Wiederholung von 2023. Das Modell sind drei Arten von Information und welche davon ein Urteil bewegen darf. Die Forschung ist ein Experiment, in dem Menschen einen Partner für Glück bezahlten. Die Messung zeigt, wie man eine Entscheidung vor ihrem Ergebnis beurteilt. Ein Blatt, um eine Entscheidung festzuhalten, schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The same decision,", "I njëjti vendim,", "Dieselbe Entscheidung,"), x("two verdicts", "dy gjykime", "zwei Urteile")],
      lead: x(
        "In 1988, Jonathan Baron and John Hershey gave 20 students the case of a man with heart pain. A bypass would ease the pain and add five years of life, but 8% of patients die from it. His doctor decides to operate. In one version it succeeds, in another the man dies. Nothing else changes.",
        "Më 1988, Jonathan Baron dhe John Hershey u dhanë 20 studentëve rastin e një burri me dhimbje zemre. Një bypass do t'ia lehtësonte dhimbjen dhe do t'i shtonte pesë vjet jetë, por 8% e pacientëve vdesin prej tij. Mjeku vendos të operojë. Në një version ka sukses, në një tjetër burri vdes. Asgjë tjetër nuk ndryshon.",
        "1988 legten Jonathan Baron und John Hershey 20 Studierenden den Fall eines Mannes mit Herzschmerzen vor. Ein Bypass würde die Schmerzen lindern und fünf Lebensjahre bringen, aber 8 % der Patienten sterben daran. Der Arzt entscheidet sich für die Operation. In einer Fassung gelingt sie, in einer anderen stirbt der Mann. Sonst ändert sich nichts."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("0.85"), t: x("average rating of the doctor's decision when the operation succeeded, on a scale from −3 to +3", "vlerësimi mesatar i vendimit të mjekut kur operacioni pati sukses, në një shkallë nga −3 deri në +3", "mittlere Bewertung der Entscheidung des Arztes, wenn die Operation gelang, auf einer Skala von −3 bis +3") },
          { n: dec("−0.05"), t: x("for the same decision when the man died", "për të njëjtin vendim kur burri vdiq", "für dieselbe Entscheidung, wenn der Mann starb") },
        ] },
        { type: "p", text: x(
          "Across 15 medical cases, a success raised the rating in 44% of matched pairs and a failure in 9%. Of the last eight students asked, seven said that outcomes should not count and one was unsure. The seven showed the bias all the same.",
          "Në 15 raste mjekësore, suksesi e ngriti vlerësimin në 44% të çifteve të krahasueshme dhe dështimi në 9%. Nga tetë studentët e fundit që u pyetën, shtatë thanë se rezultati nuk duhet të llogaritet dhe një nuk ishte i sigurt. Të shtatët e treguan paragjykimin gjithsesi.",
          "Über 15 medizinische Fälle hob ein Erfolg die Bewertung in 44 % der passenden Paare, ein Misserfolg in 9 %. Von den letzten acht Befragten sagten sieben, das Ergebnis dürfe nicht zählen, einer war unsicher. Die sieben zeigten die Verzerrung trotzdem.") },
        { type: "callout", reading: true, text: x(
          "A result tells you what happened. It does not tell you what could have been known.",
          "Rezultati të tregon çfarë ndodhi. Nuk të tregon çfarë mund të dihej.",
          "Ein Ergebnis sagt, was geschah. Es sagt nicht, was man hätte wissen können.") },
      ],
      note: x(
        "Baron & Hershey (1988), experiment 1, table 1, cases 1 and 2; the rest of the pairs were 9.3% for failure and 46.4% equal. The students were told that the doctor knew no more than they did. Five experiments, with medical cases and money gambles, found the same. Old data, a small sample.",
        "Baron & Hershey (1988), eksperimenti 1, tabela 1, rastet 1 dhe 2; nga çiftet e tjera 9,3% ishin për dështimin dhe 46,4% të barabarta. Studentëve iu tha që mjeku nuk dinte më shumë se ata. Pesë eksperimente, me raste mjekësore dhe me lojëra me para, gjetën të njëjtën gjë. Të dhëna të vjetra, mostër e vogël.",
        "Baron & Hershey (1988), Experiment 1, Tabelle 1, Fälle 1 und 2; von den Paaren fielen 9,3 % für den Misserfolg aus, 46,4 % waren gleich. Den Studierenden wurde gesagt, dass der Arzt nicht mehr wusste als sie. Fünf Experimente mit medizinischen Fällen und Geldlotterien fanden dasselbe. Alte Daten, kleine Stichprobe."),
      source: ["outcome-baron-hershey-1988"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Thirty-five years later,", "Tridhjetë e pesë vjet më vonë,", "35 Jahre später"), x("the same verdict", "i njëjti gjykim", "dasselbe Urteil")],
      lead: x(
        "In 2023, a team based in Hong Kong repeated the heart case with 692 adults online. Each person saw one version only: the operation succeeded or failed, and the doctor or the patient had decided. Success raised the rating in every group.",
        "Më 2023, një ekip me qendër në Hong Kong e përsëriti rastin e zemrës me 692 të rritur në internet. Secili pa vetëm një version: operacioni pati sukses ose dështoi, dhe vendimin e kishte marrë mjeku ose pacienti. Suksesi e ngriti vlerësimin në çdo grup.",
        "2023 wiederholte ein Team aus Hongkong den Herzfall mit 692 Erwachsenen online. Jede Person sah nur eine Fassung: Die Operation gelang oder misslang, und entschieden hatte der Arzt oder der Patient. Der Erfolg hob die Bewertung in jeder Gruppe."),
      blocks: [
        { type: "pairs", from: x("Operation failed", "Operacioni dështoi", "Operation misslungen"), to: x("Operation succeeded", "Operacioni pati sukses", "Operation gelungen"), max: 3, source: ["outcome-aiyer-2023"],
          label: x("Rating of the decision to operate, −3 (inexcusable) to +3 (clearly correct), 692 adults (2023)", "Vlerësimi i vendimit për të operuar, −3 (i pafalshëm) deri në +3 (qartë i drejtë), 692 të rritur (2023)", "Bewertung der Entscheidung zu operieren, −3 (unentschuldbar) bis +3 (klar richtig), 692 Erwachsene (2023)"),
          rows: [
            { k: x("The doctor decided", "Vendosi mjeku", "Der Arzt entschied"), a: 0.45, an: dec("0.45"), b: 1.81, bn: dec("1.81"), alert: true },
            { k: x("The patient decided", "Vendosi pacienti", "Der Patient entschied"), a: 0.9, an: dec("0.90"), b: 1.76, bn: dec("1.76") },
            { k: x("Said outcomes should not count (44)", "Thanë se rezultati nuk duhet të llogaritet (44)", "Sagten, das Ergebnis dürfe nicht zählen (44)"), a: 0.96, an: dec("0.96"), b: 1.71, bn: dec("1.71") },
          ] },
        { type: "p", text: x(
          "After a failure, the doctor's decision was rated lower than the same decision made by the patient; after a success the two were equal. People also judged the decision maker more responsible after a success: 6.0 against 5.5 on a scale from 1 to 7.",
          "Pas një dështimi, vendimi i mjekut u vlerësua më ulët se i njëjti vendim i marrë nga pacienti; pas një suksesi të dy ishin të barabartë. Njerëzit e gjykuan edhe vendimmarrësin më përgjegjës pas suksesit: 6,0 kundrejt 5,5 në një shkallë nga 1 deri në 7.",
          "Nach einem Misserfolg wurde die Entscheidung des Arztes schlechter bewertet als dieselbe Entscheidung des Patienten; nach einem Erfolg waren beide gleich. Den Entscheider hielten die Befragten nach einem Erfolg auch für verantwortlicher: 6,0 gegenüber 5,5 auf einer Skala von 1 bis 7.") },
      ],
      note: x(
        "Aiyer et al. (2023), table 5 and results: a preregistered replication of experiment 1, each person rating one version; effect sizes d = 1.10 for the doctor and 0.77 for the patient. One online panel; the authors warn that the effect sizes cannot simply be compared with the original's.",
        "Aiyer et al. (2023), tabela 5 dhe rezultatet: përsëritje e regjistruar paraprakisht e eksperimentit 1, ku secili vlerësoi një version; madhësi efekti d = 1,10 për mjekun dhe 0,77 për pacientin. Një panel në internet; autorët paralajmërojnë që madhësitë e efektit nuk krahasohen thjesht me ato të origjinalit.",
        "Aiyer et al. (2023), Tabelle 5 und Ergebnisse: eine vorregistrierte Wiederholung von Experiment 1, jede Person bewertete eine Fassung; Effektstärken d = 1,10 für den Arzt und 0,77 für den Patienten. Ein Online-Panel; die Autoren warnen, die Effektstärken nicht einfach mit dem Original zu vergleichen."),
      source: ["outcome-aiyer-2023"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Three kinds", "Tri lloje", "Drei Arten"), x("of information", "informacioni", "von Information")],
      lead: x(
        "Baron and Hershey sort what is known into three kinds: what only the decision maker knew, what only the judge knows, and what both knew. A result can be a fair clue about the first kind. On its own it says nothing about the quality of a single bet.",
        "Baron dhe Hershey e ndajnë atë që dihet në tri lloje: atë që dinte vetëm vendimmarrësi, atë që di vetëm gjykuesi, dhe atë që dinin të dy. Rezultati mund të jetë një e dhënë e drejtë për llojin e parë. Më vete, nuk thotë asgjë për cilësinë e një baste të vetme.",
        "Baron und Hershey teilen das Wissen in drei Arten: was nur der Entscheider wusste, was nur der Beurteiler weiß und was beide wussten. Ein Ergebnis kann ein berechtigter Hinweis auf die erste Art sein. Für sich allein sagt es nichts über die Güte einer einzelnen Wette."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("What both knew", "Çfarë dinin të dy", "Was beide wussten"), p: x("the options, the odds, the stakes: the ground for judging the decision", "opsionet, gjasat, çfarë rrezikohej: baza për të gjykuar vendimin", "die Optionen, die Chancen, der Einsatz: die Grundlage des Urteils") },
          { h: x("What only the decision maker knew", "Çfarë dinte vetëm vendimmarrësi", "Was nur der Entscheider wusste"), p: x("here a bad result is a fair hint that something was missed", "këtu një rezultat i keq është një shenjë e drejtë që diçka u la pas dore", "hier ist ein schlechtes Ergebnis ein berechtigter Hinweis, dass etwas übersehen wurde") },
          { h: x("What only the judge knows", "Çfarë di vetëm gjykuesi", "Was nur der Beurteiler weiß"), p: x("the result itself; on its own it should not move the verdict", "vetë rezultati; më vete nuk duhet ta lëvizë gjykimin", "das Ergebnis selbst; allein sollte es das Urteil nicht bewegen") },
          { h: x("Many similar decisions", "Shumë vendime të ngjashme", "Viele ähnliche Entscheidungen"), p: x("results can teach the odds, but only over many draws", "rezultatet mund t'i mësojnë gjasat, por vetëm në shumë hedhje", "Ergebnisse können die Chancen lehren, aber nur über viele Ziehungen") },
        ] },
        { type: "callout", reading: true, text: x(
          "First ask what the person could have known on the day. Then look at the result.",
          "Fillimisht pyet çfarë mund të dinte njeriu atë ditë. Pastaj shiko rezultatin.",
          "Fragen Sie zuerst, was die Person an dem Tag wissen konnte. Dann schauen Sie auf das Ergebnis.") },
      ],
      note: x(
        "Baron & Hershey (1988), introduction and discussion. Possible causes they name: a bad result makes the arguments against a decision stand out, a good rule of thumb is stretched too far, and some treat luck as a trait. Regression to the mean is in No. 82.",
        "Baron & Hershey (1988), hyrja dhe diskutimi. Shkaqet e mundshme që emërtojnë: një rezultat i keq i nxjerr në pah argumentet kundër vendimit, një rregull i mirë praktik shtrihet tepër, dhe disa e trajtojnë fatin si tipar. Kthimi drejt mesatares është te Nr. 82.",
        "Baron & Hershey (1988), Einleitung und Diskussion. Mögliche Ursachen, die sie nennen: Ein schlechtes Ergebnis rückt die Argumente gegen eine Entscheidung nach vorn, eine gute Faustregel wird überdehnt, und manche halten Glück für eine Eigenschaft. Die Regression zur Mitte steht in Nr. 82."),
      source: ["outcome-baron-hershey-1988"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Paid less", "Paguar më pak", "Weniger Geld"), x("for a roll of the die", "për një hedhje zari", "für einen Würfelwurf")],
      lead: x(
        "In a US laboratory, an agent chose for a partner between a sure amount and a lottery settled by a die everyone saw. The partner then split up to $15 of the experimenter's money between the agent and a stranger. Even after a sure choice, the pay followed the die.",
        "Në një laborator në SHBA, një agjent zgjodhi për partnerin mes një shume të sigurt dhe një llotarie që e vendoste një zar që e shihnin të gjithë. Pastaj partneri ndau deri në 15 dollarë të eksperimentuesit mes agjentit dhe një të panjohuri. Edhe pas zgjedhjes së sigurt, pagesa ndoqi zarin.",
        "In einem US-Labor wählte ein Agent für einen Partner zwischen einem sicheren Betrag und einer Lotterie, die ein für alle sichtbarer Würfel entschied. Dann teilte der Partner bis zu 15 Dollar des Versuchsleiters zwischen dem Agenten und einem Fremden auf. Auch nach der sicheren Wahl folgte die Zahlung dem Würfel."),
      blocks: [
        { type: "example", label: x("Extra paid to the agent, 114 principals, 10 rounds each (Gurdal et al., 2013)", "Pagesa shtesë për agjentin, 114 partnerë, nga 10 raunde (Gurdal et al., 2013)", "Mehrzahlung an den Agenten, 114 Auftraggeber, je 10 Runden (Gurdal et al., 2013)"),
          rows: [
            { k: x("Took the sure amount, the lottery then lost", "Mori shumën e sigurt, llotaria pastaj humbi", "Sicherer Betrag gewählt, die Lotterie verlor dann"), v: x("+$1.67", "+1,67 $", "+1,67 $") },
            { k: x("Took the lottery, it won rather than lost", "Mori llotarinë, ajo fitoi në vend që të humbiste", "Lotterie gewählt, sie gewann statt zu verlieren"), v: x("+$4.42", "+4,42 $", "+4,42 $") },
            { k: x("Sure amount, when paying cost the partner money", "Shuma e sigurt, kur pagesa i kushtonte partnerit", "Sicherer Betrag, wenn Zahlen den Partner Geld kostete"), v: x("+$0.79 to +$1.07", "+0,79 $ deri +1,07 $", "+0,79 $ bis +1,07 $") },
          ],
          text: x(
            "The cut was aimed at the agent: the stranger got more, not less. Good choices still counted, about half a dollar per dollar of expected value. Over 25 rounds the effect did not fade.",
            "Prerja synonte agjentin: i panjohuri mori më shumë, jo më pak. Zgjedhjet e mira prapë llogariteshin, rreth gjysmë dollari për çdo dollar vlerë të pritur. Në 25 raunde efekti nuk u zbeh.",
            "Die Kürzung zielte auf den Agenten: Der Fremde bekam mehr, nicht weniger. Gute Entscheidungen zählten trotzdem, etwa ein halber Dollar je Dollar Erwartungswert. Über 25 Runden ließ der Effekt nicht nach.") },
        { type: "callout", reading: true, text: x(
          "Pay that follows luck teaches people to avoid decisions that may look bad, not those that are bad.",
          "Pagesa që ndjek fatin i mëson njerëzit të shmangin vendimet që mund të duken keq, jo ato që janë të këqija.",
          "Bezahlung nach Glück lehrt, Entscheidungen zu meiden, die schlecht aussehen könnten, nicht die, die schlecht sind.") },
      ],
      note: x(
        "Gurdal, Miller & Rustichini (2013), working paper, tables 2 and 4–6: regressions with controls; the costly-payment row comes from 250 further subjects. The authors read it as the rule of a contract when effort cannot be seen. Students, small stakes. The callout is the editors' reading.",
        "Gurdal, Miller & Rustichini (2013), versioni i punës, tabelat 2 dhe 4–6: regresione me kontrolle; rreshti me pagesë që kushton vjen nga 250 pjesëmarrës të tjerë. Autorët e lexojnë si rregull të një kontrate kur përpjekja nuk shihet. Studentë, shuma të vogla. Kutia është lexim i redaksisë.",
        "Gurdal, Miller & Rustichini (2013), Arbeitspapier, Tabellen 2 und 4–6: Regressionen mit Kontrollen; die Zeile mit kostspieliger Zahlung stammt von 250 weiteren Teilnehmenden. Die Autoren lesen es als Regel eines Vertrags, wenn Anstrengung unsichtbar ist. Studierende, kleine Beträge. Der Kasten ist die Lesart der Redaktion."),
      source: ["outcome-gurdal-2013"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Judge the decision", "Gjyko vendimin", "Die Entscheidung beurteilen,"), x("before the result", "para rezultatit", "bevor das Ergebnis da ist")],
      lead: x(
        "Baron and Hershey suggest that when a decision turns out badly, it can help to analyse it again from the decision maker's point of view at the time. For a team this means writing a decision down while its result is still unknown, and reviewing good results as well as bad ones.",
        "Baron dhe Hershey sugjerojnë që, kur një vendim del keq, mund të ndihmojë ta analizosh sërish nga këndvështrimi i vendimmarrësit në atë kohë. Për një ekip kjo do të thotë ta shkruash vendimin sa rezultati ende nuk dihet, dhe t'i rishikosh rezultatet e mira po aq sa të këqijat.",
        "Baron und Hershey schlagen vor, eine Entscheidung, die schlecht ausging, noch einmal aus der damaligen Sicht des Entscheiders zu prüfen. Für ein Team heißt das, eine Entscheidung festzuhalten, solange ihr Ergebnis offen ist, und gute Ergebnisse ebenso zu prüfen wie schlechte."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Record first", "Shkruaj më parë", "Zuerst festhalten"), p: x("date, options, what was known, the odds as estimated, what counts as success", "data, opsionet, çfarë dihej, gjasat siç u vlerësuan, çfarë quhet sukses", "Datum, Optionen, was bekannt war, die geschätzten Chancen, was als Erfolg gilt") },
          { h: x("Review both ways", "Rishiko në të dy drejtimet", "In beide Richtungen prüfen"), p: x("choose decisions to review by sample, not only after failures", "zgjidh vendimet për rishikim me mostër, jo vetëm pas dështimeve", "Entscheidungen per Stichprobe prüfen, nicht nur nach Misserfolgen") },
          { h: x("Two verdicts", "Dy gjykime", "Zwei Urteile"), p: x("rate the reasoning without the result, then note the result apart", "vlerëso arsyetimin pa rezultatin, pastaj shëno rezultatin veçmas", "die Begründung ohne Ergebnis bewerten, das Ergebnis getrennt notieren") },
          { h: x("Count over time", "Numëro me kohë", "Über die Zeit zählen"), p: x("results say something about a person's judgement only across many similar decisions", "rezultatet thonë diçka për gjykimin e një njeriu vetëm në shumë vendime të ngjashme", "Ergebnisse sagen erst über viele ähnliche Entscheidungen etwas über das Urteil einer Person") },
          { h: x("Look at pay", "Shiko pagesën", "Auf die Bezahlung schauen"), p: x("a bonus on one result pays for luck as well as for judgement", "një bonus për një rezultat paguan fatin po aq sa gjykimin", "ein Bonus auf ein Ergebnis bezahlt Glück ebenso wie Urteilskraft") },
        ] },
        { type: "callout", reading: true, text: x(
          "Count how many reviews last year followed a success.",
          "Numëro sa rishikime vitin e kaluar erdhën pas një suksesi.",
          "Zählen Sie, wie viele Prüfungen im letzten Jahr auf einen Erfolg folgten.") },
      ],
      note: x(
        "The rows are the editors' reading of Baron & Hershey (1988), who note that inquiries are rarely set up into decisions that turned out well and that results inform only within a sequence of similar decisions, and of Gurdal et al. (2013). The After Action Review is in No. 49, just culture in No. 50.",
        "Rreshtat janë leximi i redaksisë i Baron & Hershey (1988), që vënë re se rrallë hapet hetim për vendime që dolën mirë dhe se rezultatet informojnë vetëm brenda një vargu vendimesh të ngjashme, dhe i Gurdal et al. (2013). Rishikimi pas veprimit është te Nr. 49, kultura e drejtë te Nr. 50.",
        "Die Zeilen sind die Lesart der Redaktion von Baron & Hershey (1988), die bemerken, dass Entscheidungen, die gut ausgingen, selten untersucht werden und dass Ergebnisse nur innerhalb einer Reihe ähnlicher Entscheidungen etwas lehren, und von Gurdal et al. (2013). Das After Action Review steht in Nr. 49, die Just Culture in Nr. 50."),
      source: ["outcome-baron-hershey-1988", "outcome-gurdal-2013"],
    },
    {
      id: "tool", tool: "/tools/a3-report/", more: "a-bad-decision-or-a-bad-outcome",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The decision on one page,", "Vendimi në një faqe,", "Die Entscheidung auf einer Seite,"), x("before the result", "para rezultatit", "vor dem Ergebnis")],
      lead: x(
        "A3 Report keeps one problem on one page: background, current condition, target, root cause, countermeasures with an owner and a date, and a follow-up box for what was found. Its quality check flags a root cause that names a person. Fill in the first boxes before the result is known; the result goes into the last.",
        "A3 Report e mban një problem në një faqe: sfondin, gjendjen aktuale, objektivin, shkakun rrënjësor, kundërmasat me përgjegjës dhe datë, dhe një kuti vijuese për atë që u gjet. Kontrolli i cilësisë shënon një shkak rrënjësor që emërton një person. Plotëso kutitë e para para se të dihet rezultati; rezultati shkon te kutia e fundit.",
        "A3 Report hält ein Problem auf einer Seite: Hintergrund, Ist-Zustand, Ziel, Grundursache, Gegenmaßnahmen mit Verantwortlichem und Datum und ein Feld für die Nachverfolgung. Seine Qualitätsprüfung markiert eine Grundursache, die eine Person nennt. Füllen Sie die ersten Felder aus, bevor das Ergebnis bekannt ist; das Ergebnis kommt ins letzte."),
      blocks: [
        { type: "form", items: [
          { h: x("Decision and date", "Vendimi dhe data", "Entscheidung und Datum"), hint: x("what was decided, by whom, on which day", "çfarë u vendos, nga kush, në cilën ditë", "was entschieden wurde, von wem, an welchem Tag") },
          { h: x("Options", "Opsionet", "Optionen"), hint: x("the ones weighed, doing nothing included", "ato që u peshuan, përfshirë të mos bësh asgjë", "die abgewogenen, Nichtstun eingeschlossen") },
          { h: x("What was known", "Çfarë dihej", "Was bekannt war"), hint: x("facts and numbers on the day, and what was missing", "faktet dhe numrat atë ditë, dhe çfarë mungonte", "Fakten und Zahlen an dem Tag, und was fehlte") },
          { h: x("Odds and stakes", "Gjasat dhe çfarë rrezikohet", "Chancen und Einsatz"), hint: x("how likely each result looked, and what each would cost", "sa e mundshme dukej secila mundësi, dhe sa do të kushtonte", "wie wahrscheinlich jedes Ergebnis schien und was es kosten würde") },
          { h: x("Success means", "Sukses do të thotë", "Erfolg heißt"), hint: x("the expected result, measured how, by when", "rezultati i pritur, i matur si, deri kur", "das erwartete Ergebnis, gemessen wie, bis wann") },
          { h: x("Review", "Rishikimi", "Überprüfung"), hint: x("reasoning rated first, result noted after; on, by", "arsyetimi vlerësohet i pari, rezultati shënohet pas; më, nga", "zuerst die Begründung bewertet, dann das Ergebnis notiert; am, von") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, drawn from Baron & Hershey (1988); it has not been tested. A3 Report does not judge decisions; it keeps the reasoning and the follow-up on one page, saved in this browser.",
        "Formulari është propozim i redaksisë, i nxjerrë nga Baron & Hershey (1988); nuk është provuar. A3 Report nuk gjykon vendime; e mban arsyetimin dhe vijimin në një faqe, të ruajtur në këtë shfletues.",
        "Das Formular ist ein Vorschlag der Redaktion, abgeleitet aus Baron & Hershey (1988); es ist nicht geprüft. A3 Report beurteilt keine Entscheidungen; es hält Begründung und Nachverfolgung auf einer Seite fest, gespeichert in diesem Browser."),
      source: ["outcome-baron-hershey-1988"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
