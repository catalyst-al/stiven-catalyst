// Management Review, No. 121: Do people leave their manager? What a manager's people skills do to quits. Block: Role.
// Facts and their sources: docs/revista/management-review-nr-121.md. Read in full: Hoffman & Tadelis, NBER Working
// Paper 24360 (revised April 2020, the main text with Tables 1–9; the online appendix was not read); Lazear, Shaw &
// Stanton, NBER Working Paper 18317 (revised June 2013) and Friebel, Heinz & Zubanov (2022, Management Science, the
// published article from the Konstanz repository). The published versions of Hoffman & Tadelis (JPE 2021) and of
// Lazear et al. (JOLE 2015) were not read; the figures are those of the working papers.
// Why people leave is No. 14, what good managers do No. 1, span of control No. 57, turnover in operations Volume 15
// of the treatise: not repeated.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 121,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Do people leave", "A ikin njerëzit", "Gehen Menschen"), x("their manager?", "nga menaxheri?", "wegen des Chefs?")],
  sub: x(
    "Six questions about the boss in a high-tech firm, who leaves and which leavers, three ways to see what a manager does to quits, a letter from the CEO that worked for nine months, and a weekly card for the leader.",
    "Gjashtë pyetje për shefin në një firmë teknologjike, kush ikën dhe cilët largime, tri mënyra për të parë çfarë u bën menaxheri largimeve, një letër e drejtorit që punoi nëntë muaj, dhe një kartë javore për drejtuesin.",
    "Sechs Fragen zum Chef in einer Hightech-Firma, wer geht und welche Abgänge, drei Wege zu sehen, was eine Führungskraft mit Kündigungen macht, ein Brief des CEO, der neun Monate wirkte, und eine Wochenkarte für die Führung."),
  seo: x(
    "Do people leave managers? Hoffman & Tadelis on upward-feedback scores and quits, Lazear's value of bosses, a CEO letter tested in 238 stores, and a weekly card.",
    "A ikin njerëzit nga menaxheri? Hoffman & Tadelis për anketat dhe largimet, vlera e shefave sipas Lazear-it, një letër e provuar në 238 dyqane dhe një kartë.",
    "Gehen Menschen wegen des Chefs? Hoffman & Tadelis zu Befragungen und Kündigungen, Lazears Wert der Chefs, ein CEO-Brief in 238 Filialen und eine Wochenkarte."),
  feature: x(
    "“People leave managers, not companies” is said often and measured rarely. In a large high-tech firm, employees answered six questions about their manager each year; where the answers were better, fewer people quit, and fewer of those the firm wanted to keep. Issue 121 shows how the score was made, which leavers it moved, how two other studies measured bosses, what a CEO's letter did in 238 stores and why the effect faded, and closes with a weekly card for the leader.",
    "“Njerëzit ikin nga menaxherët, jo nga kompanitë” thuhet shpesh dhe matet rrallë. Në një firmë të madhe teknologjike, punonjësit iu përgjigjeshin çdo vit gjashtë pyetjeve për menaxherin; aty ku përgjigjet ishin më të mira, ikën më pak njerëz, dhe më pak nga ata që firma donte t'i mbante. Numri 121 tregon si u ndërtua nota, cilat largime lëvizi, si i matën shefat dy studime të tjera, çfarë bëri letra e një drejtori në 238 dyqane dhe pse efekti u shua, dhe mbyllet me një kartë javore për drejtuesin.",
    "„Menschen verlassen Chefs, nicht Firmen“ wird oft gesagt und selten gemessen. In einer großen Hightech-Firma beantworteten Beschäftigte jedes Jahr sechs Fragen zu ihrer Führungskraft; wo die Antworten besser waren, kündigten weniger, und weniger von denen, die die Firma halten wollte. Ausgabe 121 zeigt, wie die Note entstand, welche Abgänge sie bewegte, wie zwei andere Studien Chefs maßen, was der Brief eines CEO in 238 Filialen bewirkte und warum es verblasste, und endet mit einer Wochenkarte für die Führung."),
  figure: { n: pc(60), by: "Hoffman & Tadelis, 2020", t: x(
    "lower turnover, roughly, is what the authors estimate when a manager at the 10th percentile of people skills is replaced by one at the 90th, in one large high-tech firm.",
    "më pak largime, përafërsisht, vlerësojnë autorët kur një menaxher te përqindëshi i 10-të i aftësive me njerëzit zëvendësohet nga një te i 90-ti, në një firmë të madhe teknologjike.",
    "weniger Abgänge, grob geschätzt, wenn eine Führungskraft am 10. Perzentil der Führungsfähigkeiten durch eine am 90. ersetzt wird, in einer großen Hightech-Firma.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Six questions about the boss", "Gjashtë pyetje për shefin", "Sechs Fragen zum Chef") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("A letter from the CEO", "Një letër nga drejtori", "Ein Brief des CEO") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Fifteen minutes a week", "Pesëmbëdhjetë minuta në javë", "Fünfzehn Minuten pro Woche") },
  ],
  sources: ["boss-hoffman-2020", "boss-lazear-2013", "boss-friebel-2022"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Every manager has heard that people leave their manager, not their company. It sounds true and it flatters no one, but it is rarely checked. This issue looks at three studies that measured it in real firms, and at what they found about which people leave and what the firm does with the answer.",
        "Çdo menaxher e ka dëgjuar se njerëzit ikin nga menaxheri, jo nga kompania. Tingëllon e vërtetë dhe nuk i bën qejf askujt, por rrallë kontrollohet. Ky numër sheh tri studime që e matën në firma të vërteta, dhe çfarë gjetën për se kush ikën dhe çfarë bën firma me përgjigjen.",
        "Jede Führungskraft hat gehört, dass Menschen ihren Chef verlassen, nicht ihre Firma. Es klingt wahr und schmeichelt niemandem, wird aber selten geprüft. Diese Ausgabe betrachtet drei Studien, die es in echten Firmen gemessen haben, und was sie darüber fanden, wer geht und was die Firma mit der Antwort macht."),
      body: x(
        "In a high-tech firm, six survey questions about the manager predicted quits, above all of people the firm wanted to keep. In a service firm, bosses who raised output also kept workers longer. In 238 grocery stores, a letter asking managers to reduce quits cut them by a fifth to a quarter, until it faded. A weekly card for the leader closes the issue.",
        "Në një firmë teknologjike, gjashtë pyetje ankete për menaxherin parashikuan largimet, sidomos të njerëzve që firma donte t'i mbante. Në një firmë shërbimesh, shefat që e ngritën prodhimin i mbajtën edhe punëtorët më gjatë. Në 238 dyqane ushqimore, një letër që u kërkonte menaxherëve t'i ulnin largimet i uli ato me një të pestën deri në një të katërtën, derisa efekti u shua. Një kartë javore për drejtuesin e mbyll numrin.",
        "In einer Hightech-Firma sagten sechs Befragungsfragen zur Führungskraft Kündigungen voraus, vor allem von Menschen, die die Firma halten wollte. In einer Dienstleistungsfirma hielten Chefs, die die Leistung hoben, ihre Leute auch länger. In 238 Lebensmittelmärkten senkte ein Brief, der Filialleitungen um weniger Kündigungen bat, diese um ein Fünftel bis ein Viertel, bis er verblasste. Eine Wochenkarte für die Führung schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Six questions", "Gjashtë pyetje", "Sechs Fragen"), x("about the boss", "për shefin", "zum Chef")],
      lead: x(
        "Every year a large US high-tech firm asked its employees six questions about their direct manager. Mitchell Hoffman and Steven Tadelis matched the answers to 27 months of personnel records: well over 1,000 managers and 10,000 employees, some time between 2011 and 2015.",
        "Çdo vit një firmë e madhe amerikane teknologjike u bënte punonjësve gjashtë pyetje për menaxherin e tyre të drejtpërdrejtë. Mitchell Hoffman dhe Steven Tadelis i lidhën përgjigjet me 27 muaj të dhëna personeli: shumë më tepër se 1.000 menaxherë dhe 10.000 punonjës, diku mes 2011-s dhe 2015-s.",
        "Jedes Jahr stellte eine große US-Hightech-Firma ihren Beschäftigten sechs Fragen zu ihrer direkten Führungskraft. Mitchell Hoffman und Steven Tadelis verknüpften die Antworten mit 27 Monaten Personaldaten: weit über 1.000 Führungskräfte und 10.000 Beschäftigte, irgendwann zwischen 2011 und 2015."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pc(95), t: x("of employees answered; the answers went to an outside survey firm, and each manager got a team score", "e punonjësve u përgjigjën; përgjigjet shkonin te një firmë e jashtme anketash, dhe çdo menaxher merrte një notë ekipi", "der Beschäftigten antworteten; die Antworten gingen an eine externe Befragungsfirma, jede Führungskraft bekam eine Teamnote") },
          { n: x("81", "81", "81"), t: x("of 100 was the average score: the share agreeing, averaged over the six questions", "nga 100 ishte nota mesatare: pjesa që ishte dakord, mesatarisht në gjashtë pyetjet", "von 100 war die Durchschnittsnote: der Anteil Zustimmender, gemittelt über die sechs Fragen") },
        ] },
        { type: "p", text: x(
          "The questions asked whether the manager makes expectations clear, coaches, supports careers, consults people on decisions, keeps the team positive when things are hard, and can be trusted. Coaching scored lowest, at 75 on average; clear expectations and consulting people highest, at 84.",
          "Pyetjet ishin nëse menaxheri i bën të qarta pritshmëritë, jep udhëzim, mbështet karrierën, i pyet njerëzit për vendimet, e mban ekipin pozitiv kur gjërat janë të vështira, dhe nëse i besohet. Udhëzimi kishte notën më të ulët, mesatarisht 75; pritshmëritë e qarta dhe pyetja e njerëzve më të lartën, 84.",
          "Die Fragen lauteten, ob die Führungskraft Erwartungen klar macht, coacht, Laufbahnen fördert, bei Entscheidungen fragt, das Team in schweren Zeiten positiv hält und vertrauenswürdig ist. Coaching schnitt am schlechtesten ab, mit 75 im Schnitt; klare Erwartungen und Mitreden am besten, mit 84.") },
        { type: "callout", reading: true, text: x(
          "None of the six asks about results. They ask how it feels to work for this person, and that turned out to predict who stays.",
          "Asnjëra nga të gjashtat nuk pyet për rezultatet. Pyesin si është të punosh për këtë njeri, dhe kjo doli se parashikon kush mbetet.",
          "Keine der sechs fragt nach Ergebnissen. Sie fragen, wie es ist, für diesen Menschen zu arbeiten, und genau das sagte voraus, wer bleibt.") },
      ],
      note: x(
        "Hoffman & Tadelis (2020), NBER Working Paper 24360, Section 2 and Table 1; the firm is not named and the wording may be slightly changed. Scores were reported only for managers with at least 3 (first wave) or 5 (second wave) employees. What good managers do is in No. 1.",
        "Hoffman & Tadelis (2020), NBER Working Paper 24360, seksioni 2 dhe tabela 1; firma nuk emërtohet dhe fjalët mund të jenë pak të ndryshuara. Notat u raportuan vetëm për menaxherë me të paktën 3 (vala e parë) ose 5 (vala e dytë) punonjës. Çfarë bëjnë menaxherët e mirë është te Nr. 1.",
        "Hoffman & Tadelis (2020), NBER Working Paper 24360, Abschnitt 2 und Tabelle 1; die Firma ist nicht genannt, der Wortlaut evtl. leicht verändert. Noten gab es nur für Führungskräfte mit mindestens 3 (erste Welle) oder 5 (zweite Welle) Beschäftigten. Was gute Führungskräfte tun, steht in Nr. 1."),
      source: ["boss-hoffman-2020"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Who leaves,", "Kush ikën,", "Wer geht,"), x("and which leavers", "dhe cilët largime", "und welche Abgänge")],
      lead: x(
        "On average 1.37% of employees left in a month, about 15% a year. Survey scores are noisy, so the authors used each manager's score from the other year to cleanly estimate what a better score was worth. The firm also marked each quit as one it regretted or not.",
        "Mesatarisht 1,37% e punonjësve iknin në muaj, rreth 15% në vit. Notat e anketave kanë zhurmë, prandaj autorët përdorën notën e çdo menaxheri nga viti tjetër për të vlerësuar pastër sa vlente një notë më e mirë. Firma shënonte gjithashtu nëse një largim vullnetar ishte humbje për të (“regretted”) apo jo.",
        "Im Schnitt gingen 1,37 % der Beschäftigten im Monat, etwa 15 % im Jahr. Befragungsnoten rauschen, daher nutzten die Autoren die Note jeder Führungskraft aus dem jeweils anderen Jahr, um sauber zu schätzen, was eine bessere Note wert war. Die Firma markierte zudem jede Kündigung als bedauert oder nicht."),
      blocks: [
        { type: "hbars", max: 100, source: ["boss-hoffman-2020"],
          label: x("Fewer monthly exits for a manager one standard deviation better, by kind of exit, % of the mean", "Më pak largime në muaj me një menaxher një devijim standard më të mirë, sipas llojit, % e mesatares", "Weniger Abgänge je Monat bei einer um eine Standardabweichung besseren Führungskraft, nach Art, % des Mittels"),
          items: [
            { k: x("All exits", "Të gjitha largimet", "Alle Abgänge"), v: 35, n: pc(35) },
            { k: x("Quits", "Largime vullnetare", "Kündigungen"), v: 35, n: pc(35) },
            { k: x("Quits the firm regretted", "Largime që firma i quajti humbje", "Bedauerte Kündigungen"), v: 37, n: pc(37), alert: true },
            { k: x("Quits not regretted", "Largime pa humbje për firmën", "Nicht bedauerte Kündigungen"), v: 28, n: pc(28) },
            { k: x("Dismissals", "Largime nga puna", "Entlassungen"), v: 65, n: pc(65) },
          ] },
        { type: "p", text: x(
          "Only the drop in quits not regretted was not statistically significant. Among high performers, a move from the 10th to the 90th percentile cut quits by roughly 70%; among low performers by roughly 50%. People with weak managers also changed manager more often.",
          "Vetëm rënia e largimeve pa humbje nuk ishte e rëndësishme statistikisht. Te punonjësit me performancë të lartë, kalimi nga përqindëshi i 10-të te i 90-ti i uli largimet vullnetare rreth 70%; te ata me performancë të ulët rreth 50%. Njerëzit me menaxherë të dobët ndërronin gjithashtu më shpesh menaxher.",
          "Nur der Rückgang nicht bedauerter Kündigungen war statistisch nicht signifikant. Bei Leistungsstarken senkte ein Sprung vom 10. zum 90. Perzentil die Kündigungen um rund 70 %, bei Leistungsschwächeren um rund 50 %. Wer eine schwache Führungskraft hatte, wechselte sie auch öfter.") },
        { type: "callout", reading: true, text: x(
          "The better manager does not keep everyone. The gain is largest among the people the firm least wants to lose.",
          "Menaxheri më i mirë nuk i mban të gjithë. Fitimi është më i madh te njerëzit që firma më pak do t'i humbasë.",
          "Die bessere Führungskraft hält nicht alle. Der Gewinn ist dort am größten, wo die Firma am wenigsten verlieren will.") },
      ],
      note: x(
        "Hoffman & Tadelis (2020), Table 3, instrumental-variable estimates; the percentages are the editors' calculation of each coefficient over its monthly mean. Dismissals include layoffs. The 70% and 50% are the authors' rounding. Why people leave in general is in No. 14.",
        "Hoffman & Tadelis (2020), tabela 3, vlerësime me variabël instrumentale; përqindjet janë llogaritja e redaksisë së çdo koeficienti mbi mesataren mujore. Largimet nga puna përfshijnë shkurtimet. Shifrat 70% dhe 50% janë rrumbullakime të autorëve. Pse ikin njerëzit në përgjithësi është te Nr. 14.",
        "Hoffman & Tadelis (2020), Tabelle 3, Instrumentvariablen-Schätzungen; die Prozente rechnete die Redaktion als Koeffizient durch Monatsmittel. Entlassungen schließen Stellenabbau ein. 70 % und 50 % sind Rundungen der Autoren. Warum Menschen allgemein gehen, steht in Nr. 14."),
      source: ["boss-hoffman-2020"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Three ways to see", "Tri mënyra për të parë", "Drei Wege zu sehen,"), x("what a boss does to quits", "çfarë u bën shefi largimeve", "was ein Chef mit Kündigungen macht")],
      lead: x(
        "A survey is one way to measure a manager. Edward Lazear, Kathryn Shaw and Christopher Stanton used another: output. In a large service firm, 23,878 workers moved between 1,940 bosses three to four times a year, and a computer logged each worker's output every day.",
        "Anketa është një mënyrë për të matur një menaxher. Edward Lazear, Kathryn Shaw dhe Christopher Stanton përdorën një tjetër: prodhimin. Në një firmë të madhe shërbimesh, 23.878 punëtorë kalonin mes 1.940 shefave tri deri katër herë në vit, dhe një kompjuter regjistronte çdo ditë prodhimin e secilit.",
        "Eine Befragung ist ein Weg, eine Führungskraft zu messen. Edward Lazear, Kathryn Shaw und Christopher Stanton nutzten einen anderen: die Leistung. In einer großen Dienstleistungsfirma wechselten 23.878 Beschäftigte drei- bis viermal im Jahr zwischen 1.940 Chefs, und ein Computer erfasste täglich die Leistung jedes Einzelnen."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("By output", "Sipas prodhimit", "Nach Leistung"), p: x("what workers produce under one boss and then another (Lazear et al.)", "çfarë prodhojnë punëtorët nën një shef dhe pastaj nën një tjetër (Lazear et al.)", "was Beschäftigte unter einem Chef und dann unter einem anderen leisten (Lazear et al.)") },
          { h: x("By the team's answers", "Sipas përgjigjeve të ekipit", "Nach den Antworten des Teams"), p: x("six questions, two years, set against who left (Hoffman & Tadelis)", "gjashtë pyetje, dy vite, krahasuar me kë iku (Hoffman & Tadelis)", "sechs Fragen, zwei Jahre, gegen die Abgänge gestellt (Hoffman & Tadelis)") },
          { h: x("By an experiment", "Me një eksperiment", "Mit einem Experiment"), p: x("ask some managers, chosen by lot, to reduce quits, and compare (Friebel et al.)", "u kërko disa menaxherëve, të zgjedhur me short, t'i ulin largimet, dhe krahaso (Friebel et al.)", "per Los gewählte Filialleitungen um weniger Kündigungen bitten und vergleichen (Friebel et al.)") },
        ] },
        { type: "p", text: x(
          "Replacing a boss at the 10th percentile with one at the 90th raised a nine-person team's output about as much as adding a tenth worker. A boss one standard deviation better also cut workers' risk of leaving by 12%. The weakest tenth of bosses were more than twice as likely to leave the firm themselves.",
          "Zëvendësimi i një shefi te përqindëshi i 10-të me një te i 90-ti e ngriti prodhimin e një ekipi me nëntë veta afërsisht sa shtimi i një punëtori të dhjetë. Një shef një devijim standard më i mirë e uli edhe rrezikun e largimit të punëtorëve me 12%. E dhjeta më e dobët e shefave kishte më shumë se dyfishin e gjasave të ikte vetë nga firma.",
          "Ein Chef am 90. statt am 10. Perzentil hob die Leistung eines Neunerteams etwa so stark wie ein zehnter Mitarbeiter. Ein um eine Standardabweichung besserer Chef senkte zudem das Abgangsrisiko seiner Leute um 12 %. Das schwächste Zehntel der Chefs verließ die Firma selbst mehr als doppelt so oft.") },
      ],
      note: x(
        "Lazear, Shaw & Stanton (2013), NBER Working Paper 18317: June 2006 to May 2010, 5.7 million worker-days, average team 9.04; the firm and the task are not named. Only about a quarter of a boss's own effect was still there a year after the worker moved on. The three rows are the editors' summary.",
        "Lazear, Shaw & Stanton (2013), NBER Working Paper 18317: qershor 2006 deri maj 2010, 5,7 milionë ditë-punëtor, ekipi mesatar 9,04; firma dhe detyra nuk emërtohen. Vetëm rreth një e katërta e efektit të vetë shefit mbetej një vit pasi punëtori ishte larguar prej tij. Tri rreshtat janë përmbledhje e redaksisë.",
        "Lazear, Shaw & Stanton (2013), NBER Working Paper 18317: Juni 2006 bis Mai 2010, 5,7 Millionen Arbeitstage, Teams im Schnitt 9,04; Firma und Tätigkeit sind nicht genannt. Nur etwa ein Viertel des eigenen Effekts eines Chefs war ein Jahr nach dem Wechsel noch da. Die drei Zeilen fasst die Redaktion zusammen."),
      source: ["boss-lazear-2013"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("A letter", "Një letër", "Ein Brief"), x("from the CEO", "nga drejtori", "des CEO")],
      lead: x(
        "A grocery chain in an eastern EU country lost about 6% of its cashiers every month. On 1 September 2015 its CEO and head of HR wrote to the managers of 60 of its 238 stores, chosen by lot: please do what you can to bring the quit rate down, talk to your people, train new hires, listen.",
        "Një rrjet dyqanesh ushqimore në një vend të BE-së lindore humbiste rreth 6% të arkëtarëve çdo muaj. Më 1 shtator 2015 drejtori dhe shefi i personelit u shkruan menaxherëve të 60 nga 238 dyqanet, të zgjedhur me short: ju lutem bëni çfarë mundni ta ulni normën e largimeve, flisni me njerëzit, trajnoni të rinjtë, dëgjoni.",
        "Eine Lebensmittelkette in einem östlichen EU-Land verlor monatlich etwa 6 % ihrer Kassenkräfte. Am 1. September 2015 schrieben CEO und Personalchef den Leitungen von 60 der 238 Filialen, per Los gewählt: Tun Sie, was Sie können, um die Kündigungen zu senken, sprechen Sie mit Ihren Leuten, schulen Sie Neue, hören Sie zu."),
      blocks: [
        { type: "hbars", max: 3, source: ["boss-friebel-2022"],
          label: x("Fall in the monthly quit rate of cashiers in the letter stores, percentage points, by period", "Rënia e normës mujore të largimit të arkëtarëve në dyqanet me letër, pikë përqindjeje, sipas periudhës", "Rückgang der monatlichen Kündigungsquote der Kassenkräfte in Briefilialen, Prozentpunkte, nach Zeitraum"),
          items: [
            { k: x("Sep–Nov 2015", "Shtator–nëntor 2015", "Sep.–Nov. 2015"), v: 1.5, n: dec("1.5") },
            { k: x("Dec 2015–Feb 2016", "Dhjetor 2015–shkurt 2016", "Dez. 2015–Feb. 2016"), v: 2.3, n: dec("2.3"), alert: true },
            { k: x("Mar–May 2016", "Mars–maj 2016", "März–Mai 2016"), v: 1.6, n: dec("1.6") },
            { k: x("Jun–Sep 2016", "Qershor–shtator 2016", "Juni–Sep. 2016"), v: 0.1, n: dec("0.1") },
          ] },
        { type: "p", text: x(
          "That was a fifth to a quarter of the control stores' rate, for nine months. Managers moved about 20 minutes a day from customers to staff; sales did not change. A reminder in late September 2016 worked again, for one month. Of ten letter-store managers who moved, one was promoted and four went to smaller stores.",
          "Kjo ishte një e pesta deri në një e katërta e normës së dyqaneve të kontrollit, për nëntë muaj. Menaxherët kaluan rreth 20 minuta në ditë nga klientët te stafi; shitjet nuk ndryshuan. Një kujtesë në fund të shtatorit 2016 punoi sërish, për një muaj. Nga dhjetë menaxherë të dyqaneve me letër që u zhvendosën, një u ngrit në detyrë dhe katër shkuan në dyqane më të vogla.",
          "Das war ein Fünftel bis ein Viertel der Quote der Kontrollfilialen, neun Monate lang. Die Leitungen verlagerten etwa 20 Minuten am Tag von Kunden zu Personal; der Umsatz änderte sich nicht. Eine Erinnerung Ende September 2016 wirkte erneut, einen Monat lang. Von zehn versetzten Leitungen aus Briefilialen wurde eine befördert, vier kamen in kleinere Märkte.") },
        { type: "callout", reading: true, text: x(
          "The letter worked while it was remembered. Nothing in pay or promotion said it still mattered, and the effect faded.",
          "Letra punoi sa kohë u mbajt mend. Asgjë në pagë apo ngritje në detyrë nuk tregonte se kishte ende rëndësi, dhe efekti u shua.",
          "Der Brief wirkte, solange man sich an ihn erinnerte. Nichts bei Lohn oder Beförderung zeigte, dass er noch zählte, und die Wirkung verblasste.") },
      ],
      note: x(
        "Friebel, Heinz & Zubanov (2022), Management Science, Table 3 and Sections 5–6; ANCOVA estimates, the last period not significant. Control-store quit rates were 6.7% to 8.5% a month. The effect held only where the store manager had not changed. Bonuses were tied to sales, not to quits.",
        "Friebel, Heinz & Zubanov (2022), Management Science, tabela 3 dhe seksionet 5–6; vlerësime ANCOVA, periudha e fundit jo e rëndësishme. Norma e largimeve në dyqanet e kontrollit ishte 6,7% deri 8,5% në muaj. Efekti u mbajt vetëm aty ku menaxheri i dyqanit nuk ndryshoi. Shpërblimet lidheshin me shitjet, jo me largimet.",
        "Friebel, Heinz & Zubanov (2022), Management Science, Tabelle 3 und Abschnitte 5–6; ANCOVA-Schätzungen, der letzte Zeitraum nicht signifikant. Die Kontrollfilialen hatten 6,7 % bis 8,5 % Kündigungen im Monat. Die Wirkung hielt nur, wo die Filialleitung nicht wechselte. Boni hingen am Umsatz, nicht an Kündigungen."),
      source: ["boss-friebel-2022"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Six questions,", "Gjashtë pyetje,", "Sechs Fragen,"), x("asked twice", "të bëra dy herë", "zweimal gestellt")],
      lead: x(
        "A manager's score in one year predicted only part of the next: ten points higher in year one meant 3.7 higher in year two. The authors read most of the gap as noise, so one survey says little about one manager. Two rounds, read together, say more.",
        "Nota e një menaxheri në një vit e parashikonte vetëm pjesërisht atë të vitit tjetër: dhjetë pikë më shumë në vitin e parë sillnin 3,7 më shumë në të dytin. Autorët e lexojnë pjesën më të madhe të diferencës si zhurmë, prandaj një anketë thotë pak për një menaxher. Dy raunde, të lexuara bashkë, thonë më shumë.",
        "Die Note einer Führungskraft in einem Jahr sagte das nächste nur zum Teil voraus: zehn Punkte mehr im ersten Jahr bedeuteten 3,7 mehr im zweiten. Die Autoren lesen den Großteil der Lücke als Rauschen; eine Befragung sagt wenig über eine Person. Zwei Runden zusammen sagen mehr."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Confidential", "Konfidenciale", "Vertraulich"), p: x("answers held by a third party; the manager sees only a team total", "përgjigjet i mban një palë e tretë; menaxheri sheh vetëm totalin e ekipit", "Antworten bei einem Dritten; die Führungskraft sieht nur die Teamsumme") },
          { h: x("Leavers sorted", "Largimet të ndara", "Abgänge sortiert"), p: x("quits the firm regrets apart from the rest; dismissals apart", "largimet që firma i quan humbje veçmas nga të tjerat; largimet nga puna veçmas", "bedauerte Kündigungen getrennt vom Rest; Entlassungen getrennt") },
          { h: x("Give it time", "Jepi kohë", "Zeit geben"), p: x("after a change of manager, most of the effect on quits came in months 7 to 12", "pas ndryshimit të menaxherit, pjesa më e madhe e efektit te largimet erdhi në muajt 7 deri 12", "nach einem Wechsel der Führungskraft kam der Großteil der Wirkung in den Monaten 7 bis 12") },
        ] },
        { type: "figures", compact: true, items: [
          { n: x("3×", "3×", "3×"), t: x("as likely to be promoted, at the 90th percentile of the score against the 10th", "më shumë gjasa për ngritje në detyrë, te përqindëshi i 90-të i notës kundrejt të 10-tit", "so hohe Beförderungschance am 90. gegenüber dem 10. Perzentil der Note") },
          { n: x("$0.27", "0,27 $", "0,27 $"), t: x("in higher manager pay for each $1 saved through fewer quits, by the authors' estimate", "pagë më e lartë e menaxherit për çdo 1 $ të kursyer nga më pak largime, sipas vlerësimit të autorëve", "höheres Führungsgehalt je 1 $, der durch weniger Abgänge gespart wird, nach Schätzung der Autoren") },
        ] },
      ],
      note: x(
        "Hoffman & Tadelis (2020), Sections 2, 4 and 7, Table 2; promotions and pay are for the managers themselves, over a short panel. A one-SD better score also predicted a 1.4% larger yearly raise. The $0.27 assumes hiring costs of four months' pay. The rows are the editors' reading.",
        "Hoffman & Tadelis (2020), seksionet 2, 4 dhe 7, tabela 2; ngritjet dhe paga janë të vetë menaxherëve, në një periudhë të shkurtër. Një notë një devijim standard më e mirë parashikonte edhe një rritje vjetore page 1,4% më të madhe. Shifra 0,27 $ supozon kosto punësimi sa katër muaj pagë. Rreshtat janë leximi i redaksisë.",
        "Hoffman & Tadelis (2020), Abschnitte 2, 4 und 7, Tabelle 2; Beförderung und Gehalt betreffen die Führungskräfte selbst, über einen kurzen Zeitraum. Eine um eine SD bessere Note sagte auch eine um 1,4 % größere jährliche Erhöhung voraus. Die 0,27 $ setzen Einstellungskosten von vier Monatsgehältern an. Die Zeilen sind eine Lesart der Redaktion."),
      source: ["boss-hoffman-2020"],
    },
    {
      id: "tool", tool: "/tools/leader-standard-work/", more: "leading-people-without-losing-the-person",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Fifteen minutes", "Pesëmbëdhjetë minuta", "Fünfzehn Minuten"), x("a week", "në javë", "pro Woche")],
      lead: x(
        "A weekly fifteen-minute talk with each person, written into the leader's routine. The Leader Standard Work tool records each task with its day, its minutes and what done looks like, ticks it as done or missed with a reason, and the next level reviews it weekly.",
        "Një bisedë javore pesëmbëdhjetë minutëshe me secilin, e shkruar në rutinën e drejtuesit. Mjeti Leader Standard Work regjistron çdo detyrë me ditën, minutat dhe si duket kur është kryer, e shënon si të kryer ose të humbur me një arsye, dhe niveli tjetër e shqyrton çdo javë.",
        "Ein wöchentliches Fünfzehn-Minuten-Gespräch mit jeder Person, in die Routine der Führung geschrieben. Das Werkzeug Leader Standard Work erfasst jede Aufgabe mit Tag, Minuten und woran man „erledigt“ erkennt, hakt sie als erledigt oder verpasst mit Grund ab, und die nächste Ebene prüft wöchentlich."),
      blocks: [
        { type: "form", items: [
          { h: x("What good looks like", "Si duket puna e mirë", "Wie gute Arbeit aussieht"), hint: x("this week's expectation, in one sentence they can repeat", "pritshmëria e kësaj jave, në një fjali që e përsërisin", "die Erwartung dieser Woche, in einem Satz zum Wiederholen") },
          { h: x("One point coached", "Një pikë e udhëzuar", "Ein Punkt gecoacht"), hint: x("shown on the job, not said in passing", "e treguar në punë, jo e thënë kalimthi", "an der Arbeit gezeigt, nicht nebenbei gesagt") },
          { h: x("Their next step", "Hapi i tyre i radhës", "Ihr nächster Schritt"), hint: x("asked, not assumed: a skill, a task, a shift", "i pyetur, jo i supozuar: një aftësi, një detyrë, një turn", "gefragt, nicht vermutet: eine Fähigkeit, eine Aufgabe, eine Schicht") },
          { h: x("Their say", "Fjala e tyre", "Ihr Mitreden"), hint: x("one decision this week they were asked about", "një vendim i kësaj jave për të cilin u pyetën", "eine Entscheidung dieser Woche, zu der sie gefragt wurden") },
          { h: x("The hard part", "Pjesa e vështirë", "Das Schwierige"), hint: x("what makes the job heavy now, in their words", "çfarë e bën punën të rëndë tani, me fjalët e tyre", "was die Arbeit gerade schwer macht, in ihren Worten") },
          { h: x("Last week's promise", "Premtimi i javës së kaluar", "Das Versprechen der Vorwoche"), hint: x("done, or said why not", "e mbajtur, ose e thënë pse jo", "erledigt, oder gesagt, warum nicht") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on the six survey questions in Hoffman & Tadelis (2020) and the letter in Friebel et al. (2022). It has not been tested. It goes into standard work because in the stores the effect lasted only while someone kept asking.",
        "Karta është propozim i redaksisë, i ndërtuar mbi gjashtë pyetjet e anketës te Hoffman & Tadelis (2020) dhe letrën te Friebel et al. (2022). Nuk është provuar. Hyn në punën standarde sepse në dyqane efekti zgjati vetëm sa kohë dikush vazhdonte të pyeste.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf die sechs Befragungsfragen bei Hoffman & Tadelis (2020) und den Brief bei Friebel et al. (2022). Sie ist nicht geprüft. Sie gehört in die Standardarbeit, weil die Wirkung in den Märkten nur hielt, solange jemand weiter nachfragte."),
      source: ["boss-hoffman-2020", "boss-friebel-2022"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
