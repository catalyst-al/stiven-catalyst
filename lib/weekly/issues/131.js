// Management Review, No. 131: The boss and your health, what the research links to the manager, from the heart to sleep,
// and where the evidence stops. Block: Role. Facts and their sources: docs/revista/management-review-nr-131.md.
// Nyberg et al. (2009, Occupational and Environmental Medicine, PubMed Central, with the journal's correction of
// table 4), Berkman et al. (2010, Journal of Occupational Health Psychology, the author manuscript in PubMed Central),
// Hammer et al. (2011, Journal of Applied Psychology, the author manuscript in PubMed Central) and Kossek et al. (2019,
// Journal of Occupational Health Psychology, the author manuscript in PubMed Central) were read in full. Montano et al.
// (2017 and 2023), Kuoppala et al. (2008), Wager et al. (2003) and Theorell et al. (2001) did not open in full and are
// not used. Justice at work and the heart (Whitehall II) is No. 70, the manager as coach No. 11, burnout No. 29,
// working while sick No. 129: not repeated.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 131,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The boss", "Shefi", "Der Chef"), x("and your health", "dhe shëndeti yt", "und Ihre Gesundheit")],
  sub: x(
    "Swedish men followed for ten years after rating their boss, a risk that fell with every year under the same leadership, nursing-home managers whose answers matched their staff's sleep, a training that helped some and irritated others, ten questions for the team, and a card for the leader's week.",
    "Burra suedezë të ndjekur dhjetë vjet pasi vlerësuan shefin, një rrezik që binte me çdo vit nën të njëjtin drejtim, menaxherë shtëpish pleqsh, përgjigjet e të cilëve përputheshin me gjumin e stafit, një trajnim që ndihmoi disa dhe acaroi të tjerë, dhjetë pyetje për ekipin, dhe një kartë për javën e drejtuesit.",
    "Schwedische Männer, zehn Jahre begleitet, nachdem sie ihren Chef bewertet hatten, ein Risiko, das mit jedem Jahr unter derselben Führung sank, Pflegeheimleitungen, deren Antworten zum Schlaf ihres Personals passten, ein Training, das manchen half und andere verärgerte, zehn Fragen ans Team und eine Karte für die Woche der Führung."),
  seo: x(
    "The boss and your health: a Swedish heart study, a dose over the years, managers and staff sleep, a training that split the team, and a card for leaders.",
    "Shefi dhe shëndeti yt: një studim suedez për zemrën, doza ndër vite, menaxherët dhe gjumi i stafit, një trajnim që e ndau ekipin, dhe një kartë.",
    "Chef und Gesundheit: eine schwedische Herzstudie, eine Dosis über die Jahre, Leitungen und Schlaf, ein Training, das das Team spaltete, und eine Karte."),
  feature: x(
    "In the early 1990s, 3,122 working men in Stockholm rated their boss; hospital and death registers then followed their hearts until 2003. Among those who had worked four years or more at the same workplace, each step up in the rating went with a risk about two fifths lower. Issue 131 shows that study, the nursing homes where managers' answers matched their staff's heart risk and sleep, a training that helped those who needed it and irritated the rest, the ten questions behind the rating, and ends with a card for the leader's week.",
    "Në fillim të viteve 1990, 3.122 burra që punonin në Stokholm vlerësuan shefin e tyre; regjistrat e spitaleve dhe të vdekjeve ua ndoqën pastaj zemrën deri më 2003. Te ata që kishin punuar katër vjet ose më shumë në të njëjtin vend, çdo shkallë më lart në vlerësim shkonte me një rrezik rreth dy të pestat më të ulët. Numri 131 tregon këtë studim, shtëpitë e pleqve ku përgjigjet e menaxherëve përputheshin me rrezikun për zemrën dhe me gjumin e stafit, një trajnim që ndihmoi ata që kishin nevojë dhe acaroi të tjerët, dhjetë pyetjet pas vlerësimit, dhe mbyllet me një kartë për javën e drejtuesit.",
    "Anfang der 1990er-Jahre bewerteten 3.122 berufstätige Männer in Stockholm ihren Chef; Krankenhaus- und Sterberegister verfolgten danach ihr Herz bis 2003. Bei denen, die vier Jahre oder länger am selben Arbeitsplatz waren, ging jede Stufe mehr in der Bewertung mit einem um etwa zwei Fünftel niedrigeren Risiko einher. Ausgabe 131 zeigt diese Studie, Pflegeheime, in denen die Antworten der Leitungen zu Herzrisiko und Schlaf des Personals passten, ein Training, das den Bedürftigen half und die übrigen verärgerte, die zehn Fragen hinter der Bewertung, und endet mit einer Karte für die Woche der Führung."),
  figure: { n: dec("0.61"), by: "Nyberg et al., 2009", t: x(
    "was the hazard ratio of heart disease for each step (one standard deviation) better rating of the boss, among 1,468 Swedish men with four or more years at the same workplace (1992–2003).",
    "ishte raporti i rrezikut për sëmundje të zemrës për çdo shkallë (një devijim standard) vlerësim më të mirë të shefit, te 1.468 burra suedezë me katër ose më shumë vjet në të njëjtin vend pune (1992–2003).",
    "betrug das Hazard Ratio für Herzkrankheit je Stufe (eine Standardabweichung) bessere Bewertung des Chefs, bei 1.468 schwedischen Männern mit vier oder mehr Jahren am selben Arbeitsplatz (1992–2003).") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Rated in 1992, counted until 2003", "Vlerësuar më 1992, numëruar deri më 2003", "Bewertet 1992, gezählt bis 2003") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Training the boss", "Trajnimi i shefit", "Den Chef schulen") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Six habits in the leader's week", "Gjashtë zakone në javën e drejtuesit", "Sechs Gewohnheiten in der Woche der Führung") },
  ],
  sources: ["boss-nyberg-2009", "boss-berkman-2010", "boss-hammer-2011", "boss-kossek-2019"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Health at work is usually a matter of chairs, noise and shift plans. The research also points to a person: the boss. Not the one people like, but the one who informs, explains and lets them plan. This issue asks how strong that evidence is, and where it stops.",
        "Shëndeti në punë zakonisht është çështje karrigesh, zhurme dhe planesh turnesh. Kërkimi tregon edhe një person: shefin. Jo atë që pëlqehet, por atë që informon, shpjegon dhe i lë njerëzit të planifikojnë. Ky numër pyet sa e fortë është kjo provë, dhe ku ndalet.",
        "Gesundheit bei der Arbeit ist meist eine Frage von Stühlen, Lärm und Schichtplänen. Die Forschung zeigt auch auf eine Person: den Chef. Nicht den beliebten, sondern den, der informiert, erklärt und planen lässt. Diese Ausgabe fragt, wie stark dieser Befund ist und wo er endet."),
      body: x(
        "Swedish men who rated their boss in the early 1990s were followed to 2003. The longer they had worked under that leadership, the clearer the link with their hearts. In nursing homes, managers' own answers matched their staff's heart risk and sleep. Training supervisors helped the staff who needed it and irritated the rest. Ten questions show what the rating was made of. A card for the leader's week closes the issue.",
        "Burra suedezë që vlerësuan shefin në fillim të viteve 1990 u ndoqën deri më 2003. Sa më gjatë kishin punuar nën atë drejtim, aq më e qartë ishte lidhja me zemrën. Në shtëpi pleqsh, përgjigjet e vetë menaxherëve përputheshin me rrezikun për zemrën dhe me gjumin e stafit. Trajnimi i shefave ndihmoi stafin që kishte nevojë dhe acaroi të tjerët. Dhjetë pyetje tregojnë nga se përbëhej vlerësimi. Një kartë për javën e drejtuesit e mbyll numrin.",
        "Schwedische Männer, die Anfang der 1990er-Jahre ihren Chef bewerteten, wurden bis 2003 begleitet. Je länger sie unter dieser Führung gearbeitet hatten, desto deutlicher war der Zusammenhang mit ihrem Herzen. In Pflegeheimen passten die Antworten der Leitungen zu Herzrisiko und Schlaf des Personals. Ein Training für Vorgesetzte half den Beschäftigten, die es brauchten, und verärgerte die übrigen. Zehn Fragen zeigen, woraus die Bewertung bestand. Eine Karte für die Woche der Führung schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Rated in 1992,", "Vlerësuar më 1992,", "Bewertet 1992,"), x("counted until 2003", "numëruar deri më 2003", "gezählt bis 2003")],
      lead: x(
        "From 1992 to 1995, twenty occupational health units around Stockholm examined employees for the WOLF study and gave them ten statements about their boss. Anna Nyberg and colleagues later linked 3,122 of the men to the national registers of hospital admissions and deaths, up to the end of 2003.",
        "Nga 1992 deri më 1995, njëzet njësi të mjekësisë së punës rreth Stokholmit ekzaminuan punonjës për studimin WOLF dhe u dhanë dhjetë pohime për shefin e tyre. Anna Nyberg dhe kolegët i lidhën më vonë 3.122 nga burrat me regjistrat kombëtarë të shtrimeve në spital dhe të vdekjeve, deri në fund të 2003-it.",
        "Von 1992 bis 1995 untersuchten zwanzig arbeitsmedizinische Dienste rund um Stockholm Beschäftigte für die WOLF-Studie und legten ihnen zehn Aussagen über ihren Chef vor. Anna Nyberg und Kollegen verknüpften später 3.122 der Männer mit den nationalen Registern für Krankenhausaufnahmen und Todesfälle, bis Ende 2003."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("74", "74", "74"), t: x("heart attacks, unstable anginas or cardiac deaths in 9.7 years of follow-up on average", "infarkte, angina të paqëndrueshme ose vdekje nga zemra në 9,7 vjet ndjekje mesatarisht", "Herzinfarkte, instabile Anginen oder Herztode in durchschnittlich 9,7 Jahren Nachbeobachtung") },
          { n: dec("0.80"), t: x("hazard ratio per step better rating of the boss, all 3,122 men", "raporti i rrezikut për çdo shkallë vlerësim më të mirë të shefit, të 3.122 burrat", "Hazard Ratio je Stufe bessere Bewertung des Chefs, alle 3.122 Männer") },
        ] },
        { type: "p", text: x(
          "The link was stronger the longer a man had worked at that workplace: 0.76 after at least one year, 0.61 after four. It held after adjusting for education, income, social class, smoking, exercise, weight, blood pressure, blood fats and diabetes: 0.63.",
          "Lidhja ishte më e fortë sa më gjatë kishte punuar burri në atë vend: 0,76 pas të paktën një viti, 0,61 pas katër. Ajo qëndroi edhe pasi u morën parasysh arsimi, të ardhurat, shtresa shoqërore, duhani, sporti, pesha, tensioni, yndyrnat në gjak dhe diabeti: 0,63.",
          "Der Zusammenhang war umso stärker, je länger ein Mann an diesem Arbeitsplatz war: 0,76 nach mindestens einem Jahr, 0,61 nach vier. Er hielt auch nach Bereinigung um Bildung, Einkommen, soziale Schicht, Rauchen, Bewegung, Gewicht, Blutdruck, Blutfette und Diabetes: 0,63.") },
        { type: "callout", reading: true, text: x(
          "The outcome was not how the men felt, but what hospitals and death records wrote down. That makes the link harder to explain as a matter of mood.",
          "Rezultati nuk ishte si ndiheshin burrat, por çfarë shkruanin spitalet dhe regjistrat e vdekjeve. Kjo e bën lidhjen më të vështirë për t'u shpjeguar si çështje humori.",
          "Gemessen wurde nicht, wie sich die Männer fühlten, sondern was Kliniken und Sterberegister festhielten. Das macht den Zusammenhang schwerer als Stimmungssache abzutun.") },
      ],
      note: x(
        "Nyberg et al. (2009), Occupational and Environmental Medicine; men only (women had 12 cases), aged up to 65, 76% took part. Observational: the authors write “if the observed associations were causal”. Justice at work and the heart in Whitehall II is in No. 70.",
        "Nyberg et al. (2009), Occupational and Environmental Medicine; vetëm burra (gratë kishin 12 raste), deri në moshën 65 vjeç, morën pjesë 76%. Studim vëzhgimi: autorët shkruajnë “nëse lidhjet e vëzhguara do të ishin shkakësore”. Drejtësia në punë dhe zemra te Whitehall II janë te Nr. 70.",
        "Nyberg et al. (2009), Occupational and Environmental Medicine; nur Männer (Frauen hatten 12 Fälle), bis 65 Jahre, Teilnahme 76 %. Beobachtungsstudie: Die Autoren schreiben „wenn die beobachteten Zusammenhänge kausal wären“. Gerechtigkeit bei der Arbeit und das Herz in Whitehall II stehen in Nr. 70."),
      source: ["boss-nyberg-2009"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("A dose", "Një dozë", "Eine Dosis"), x("over the years", "ndër vite", "über die Jahre")],
      lead: x(
        "Statistics Sweden recorded how many years each man had worked at his workplace before he answered. The authors used it as a rough measure of how long he had lived with the leadership he rated. The longer the exposure, the lower the hazard ratio.",
        "Statistikat e Suedisë kishin shënuar sa vjet kishte punuar secili burrë në vendin e tij para se të përgjigjej. Autorët e përdorën si masë të përafërt të kohës që ai kishte jetuar me drejtimin që vlerësoi. Sa më e gjatë ekspozimi, aq më i ulët raporti i rrezikut.",
        "Statistics Sweden hatte festgehalten, wie viele Jahre jeder Mann vor seiner Antwort an seinem Arbeitsplatz war. Die Autoren nutzten das als groben Maßstab dafür, wie lange er mit der bewerteten Führung gelebt hatte. Je länger die Exposition, desto niedriger das Hazard Ratio."),
      blocks: [
        { type: "columns", max: 1, height: 104, source: ["boss-nyberg-2009"],
          label: x("Hazard ratio of heart disease per step better rating of the boss, by years at the workplace (1992–2003)", "Raporti i rrezikut për sëmundje të zemrës për çdo shkallë vlerësim më të mirë të shefit, sipas viteve në vendin e punës (1992–2003)", "Hazard Ratio für Herzkrankheit je Stufe bessere Bewertung des Chefs, nach Jahren am Arbeitsplatz (1992–2003)"),
          items: [
            { k: x("All", "Të gjithë", "Alle"), v: 0.80, n: dec("0.80") },
            { k: x("1 year +", "1 vit +", "1 Jahr +"), v: 0.76, n: dec("0.76") },
            { k: x("2 years +", "2 vjet +", "2 Jahre +"), v: 0.77, n: dec("0.77") },
            { k: x("3 years +", "3 vjet +", "3 Jahre +"), v: 0.69, n: dec("0.69") },
            { k: x("4 years +", "4 vjet +", "4 Jahre +"), v: 0.61, n: dec("0.61"), alert: true },
          ] },
        { type: "p", text: x(
          "A ratio of 1 would mean no link. Counting only heart attacks and cardiac deaths, the pattern was the same and slightly stronger: 0.55 after four years. With all heart events counted again, but the 172 men who reported chest pain, a heart attack, a stroke or similar complaints at the start left out, the four-year figure was 0.63.",
          "Një raport 1 do të thoshte pa lidhje. Duke numëruar vetëm infarktet dhe vdekjet nga zemra, modeli ishte i njëjtë dhe pak më i fortë: 0,55 pas katër vjetësh. Me të gjitha ngjarjet e zemrës, por pa 172 burrat që në fillim raportuan dhimbje gjoksi, infarkt, goditje në tru ose ankesa të ngjashme, shifra pas katër vjetësh ishte 0,63.",
          "Ein Verhältnis von 1 hieße kein Zusammenhang. Nur Herzinfarkte und Herztode gezählt, war das Muster gleich und etwas stärker: 0,55 nach vier Jahren. Mit allen Herzereignissen, aber ohne die 172 Männer, die anfangs Brustschmerz, Herzinfarkt, Schlaganfall oder ähnliche Beschwerden angaben, lag der Wert nach vier Jahren bei 0,63.") },
        { type: "callout", reading: true, text: x(
          "A dose that grows with time is not proof of cause. But it is a pattern that a mere habit of complaining would struggle to produce.",
          "Një dozë që rritet me kohën nuk është provë shkaku. Por është një model që një zakon i thjeshtë ankimi vështirë se do ta prodhonte.",
          "Eine Dosis, die mit der Zeit wächst, beweist keine Ursache. Aber ein bloßer Hang zum Klagen brächte dieses Muster kaum hervor.") },
      ],
      note: x(
        "Nyberg et al. (2009), table 2: age-adjusted hazard ratios per one standard deviation of the leadership score; 95% intervals from 0.64–0.99 (all) to 0.47–0.80 (four years, 1,468 men, 44 events). Years at the workplace are not years under the same boss; the authors expect changes of manager to dilute the link, not inflate it.",
        "Nyberg et al. (2009), tabela 2: raporte rreziku të rregulluara për moshën, për një devijim standard të pikëve të drejtimit; intervalet 95% nga 0,64–0,99 (të gjithë) deri 0,47–0,80 (katër vjet, 1.468 burra, 44 raste). Vitet në vendin e punës nuk janë vite nën të njëjtin shef; autorët presin që ndërrimet e shefave ta dobësojnë lidhjen, jo ta fryjnë.",
        "Nyberg et al. (2009), Tabelle 2: altersbereinigte Hazard Ratios je Standardabweichung des Führungswerts; 95-%-Intervalle von 0,64–0,99 (alle) bis 0,47–0,80 (vier Jahre, 1.468 Männer, 44 Fälle). Jahre am Arbeitsplatz sind nicht Jahre unter demselben Chef; ein Wechsel der Führung dürfte den Zusammenhang laut den Autoren eher abschwächen als aufblähen."),
      source: ["boss-nyberg-2009"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Open", "I hapur", "Offen"), x("and creative", "dhe krijues", "und kreativ")],
      lead: x(
        "In four nursing homes in Massachusetts, in 2006–2007, Lisa Berkman and colleagues interviewed the managers about how they handle their staff's family needs and scored the 45 direct supervisors, apart from the staff data. Then they measured 393 employees: blood pressure, cholesterol, blood sugar, weight, smoking, and a week of sleep on a wrist monitor.",
        "Në katër shtëpi pleqsh në Massachusetts, më 2006–2007, Lisa Berkman dhe kolegët intervistuan menaxherët për mënyrën si i trajtojnë nevojat familjare të stafit dhe u dhanë pikë 45 shefave të drejtpërdrejtë, veçmas nga të dhënat e stafit. Pastaj matën 393 punonjës: tensionin, kolesterolin, sheqerin në gjak, peshën, duhanin, dhe një javë gjumë me një matës në kyçin e dorës.",
        "In vier Pflegeheimen in Massachusetts befragten Lisa Berkman und Kollegen 2006–2007 die Leitungen dazu, wie sie mit den Familienpflichten ihres Personals umgehen, und bewerteten die 45 direkten Vorgesetzten getrennt von den Personaldaten. Dann maßen sie 393 Beschäftigte: Blutdruck, Cholesterin, Blutzucker, Gewicht, Rauchen und eine Woche Schlaf mit einem Gerät am Handgelenk."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Helps with the job", "Ndihmon në punë", "Hilft bei der Arbeit"), p: x("steps in when an employee needs help with the work", "ndërhyn kur një punonjës ka nevojë për ndihmë me punën", "springt ein, wenn jemand bei der Arbeit Hilfe braucht") },
          { h: x("Adjusts the schedule", "Rregullon orarin", "Passt den Plan an"), p: x("fits shifts to what people need at home", "i përshtat turnet me atë që njerëzit kanë nevojë në shtëpi", "passt Schichten an das an, was die Leute zu Hause brauchen") },
          { h: x("Talks about leave", "Flet për lejen", "Spricht über Freistellung"), p: x("discusses family leave together with job security", "flet për lejen familjare bashkë me sigurinë e vendit të punës", "bespricht Familienfreistellung zusammen mit der Sicherheit des Arbeitsplatzes") },
          { h: x("Sees room in the rules", "Sheh hapësirë te rregullat", "Sieht Spielraum in Regeln"), p: x("accepts that a policy can be applied creatively, and has done it", "pranon që një rregull mund të zbatohet me krijimtari, dhe e ka bërë", "räumt ein, dass sich eine Regel kreativ anwenden lässt, und hat es getan") },
        ] },
        { type: "figures", compact: true, items: [
          { n: x("29 min", "29 min", "29 Min."), t: x("less sleep a day for staff of the least open and creative managers than of the most", "më pak gjumë në ditë për stafin e menaxherëve më pak të hapur e krijues se për atë të më të hapurve", "weniger Schlaf am Tag beim Personal der am wenigsten offenen und kreativen Leitungen als bei den offensten") },
          { n: x("28.6% / 18.5%", "28,6% / 18,5%", "28,6 % / 18,5 %"), t: x("of their staff with two or more heart risk factors, lowest and highest third of managers", "e stafit të tyre me dy ose më shumë faktorë rreziku për zemrën, e treta më e ulët dhe më e lartë e menaxherëve", "ihres Personals mit zwei oder mehr Herzrisikofaktoren, unteres und oberes Drittel der Leitungen") },
        ] },
      ],
      note: x(
        "Berkman et al. (2010), Journal of Occupational Health Psychology; one survey, 393 employees, 76.6% response; rows shortened by the editors from five scored points. Adjusted odds ratios of two or more risk factors: 2.11 for the lowest third (not significant) and 2.03 for the middle third (p = 0.04). Healthier staff may have moved to better managers, the authors note.",
        "Berkman et al. (2010), Journal of Occupational Health Psychology; një anketë, 393 punonjës, përgjigjet 76,6%; rreshtat i shkurtoi redaksia nga pesë pikat e vlerësimit. Raportet e rregulluara të shanseve për dy ose më shumë faktorë: 2,11 për të tretën më të ulët (jo i rëndësishëm) dhe 2,03 për të tretën e mesme (p = 0,04). Stafi më i shëndetshëm mund të ketë kaluar te menaxherë më të mirë, shënojnë autorët.",
        "Berkman et al. (2010), Journal of Occupational Health Psychology; eine Erhebung, 393 Beschäftigte, Rücklauf 76,6 %; Zeilen von der Redaktion aus fünf bewerteten Punkten gekürzt. Bereinigte Odds Ratios für zwei oder mehr Faktoren: 2,11 im unteren Drittel (nicht signifikant), 2,03 im mittleren (p = 0,04). Gesündere Beschäftigte könnten zu besseren Leitungen gewechselt sein, so die Autoren."),
      source: ["boss-berkman-2010"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Training the boss:", "Trajnimi i shefit:", "Den Chef schulen:"), x("help for some", "ndihmë për disa", "Hilfe für manche")],
      lead: x(
        "Leslie Hammer and colleagues trained the supervisors of six grocery stores and left six others as controls: an hour at the computer, an hour in a group, then a few weeks of marking their own supportive acts on a pocket card. Employees answered before and after.",
        "Leslie Hammer dhe kolegët trajnuan shefat e gjashtë dyqaneve ushqimore dhe lanë gjashtë të tjera si krahasim: një orë në kompjuter, një orë në grup, pastaj disa javë duke shënuar në një kartë xhepi veprimet e tyre mbështetëse. Punonjësit u përgjigjën para dhe pas.",
        "Leslie Hammer und Kollegen schulten die Vorgesetzten von sechs Lebensmittelmärkten, sechs weitere dienten zum Vergleich: eine Stunde am Computer, eine in der Gruppe, dann einige Wochen, in denen sie eigene unterstützende Handlungen auf einer Taschenkarte notierten. Die Beschäftigten antworteten vorher und nachher."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("6 + 6", "6 + 6", "6 + 6"), t: x("stores trained and stores left as they were; 39 supervisors, 239 employees", "dyqane të trajnuara dhe dyqane të lëna si ishin; 39 shefa, 239 punonjës", "geschulte und unveränderte Märkte; 39 Vorgesetzte, 239 Beschäftigte") },
          { n: x("15 + 15", "15 + 15", "15 + 15"), t: x("nursing homes in a randomised trial of a larger version; 931 staff over 18 months", "shtëpi pleqsh në një provë të rastësishme të një versioni më të madh; 931 punonjës për 18 muaj", "Pflegeheime in einer randomisierten Studie einer größeren Version; 931 Beschäftigte über 18 Monate") },
        ] },
        { type: "p", text: x(
          "In the stores, the training split the staff. Those whose family life pressed on their work gained in health, satisfaction and wish to stay. Those with little such pressure ended worse than in the control stores. In the nursing homes, stress and distress did not fall overall; staff who also cared for an elderly relative improved at 12 months, and the gain faded by 18.",
          "Në dyqane, trajnimi e ndau stafin. Ata që jeta familjare ua rëndonte punën fituan në shëndet, kënaqësi dhe dëshirë për të qëndruar. Ata me pak presion të tillë përfunduan më keq se në dyqanet e krahasimit. Në shtëpitë e pleqve, stresi dhe shqetësimi nuk ranë në tërësi; stafi që kujdesej edhe për një të afërm të moshuar u përmirësua në 12 muaj, dhe fitimi u shua deri në 18.",
          "In den Märkten spaltete das Training das Personal. Wem das Familienleben die Arbeit erschwerte, der gewann an Gesundheit, Zufriedenheit und Bleibewunsch. Wer wenig solchen Druck hatte, stand schlechter da als in den Vergleichsmärkten. In den Pflegeheimen sanken Stress und Belastung insgesamt nicht; wer zusätzlich einen älteren Angehörigen pflegte, verbesserte sich nach 12 Monaten, bis 18 verblasste der Gewinn.") },
        { type: "callout", reading: true, text: x(
          "Support aimed at a need helps those who have it. Rolled out to everyone as a programme, it can look like favouritism to those who do not.",
          "Mbështetja që synon një nevojë ndihmon ata që e kanë. E shpërndarë për të gjithë si program, mund t'u duket favorizim atyre që nuk e kanë.",
          "Unterstützung, die auf einen Bedarf zielt, hilft denen, die ihn haben. Als Programm für alle ausgerollt, kann sie den übrigen wie Bevorzugung erscheinen.") },
      ],
      note: x(
        "Hammer et al. (2011), Journal of Applied Psychology: stores picked at random, follow-up about a month after training; the authors suspect a backlash; one author has a financial interest in the training software. Kossek et al. (2019), Journal of Occupational Health Psychology: group-randomised, intent-to-treat, the trial adding more control over work time.",
        "Hammer et al. (2011), Journal of Applied Psychology: dyqanet u zgjodhën rastësisht, matja rreth një muaj pas trajnimit; autorët dyshojnë një reagim kundër; një autor ka interes financiar te programi i trajnimit. Kossek et al. (2019), Journal of Occupational Health Psychology: provë me grupe të rastësishme, analizë sipas caktimit, me më shumë kontroll mbi kohën e punës.",
        "Hammer et al. (2011), Journal of Applied Psychology: Märkte zufällig gewählt, Messung etwa einen Monat nach dem Training; die Autoren vermuten eine Abwehrreaktion; ein Autor hat ein finanzielles Interesse an der Trainingssoftware. Kossek et al. (2019), Journal of Occupational Health Psychology: gruppenrandomisiert, Intention-to-treat, zusätzlich mehr Kontrolle über die Arbeitszeit."),
      source: ["boss-hammer-2011", "boss-kossek-2019"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Ten questions", "Dhjetë pyetje", "Zehn Fragen"), x("for the team", "për ekipin", "an das Team")],
      lead: x(
        "The WOLF men answered ten statements about their boss, from “No, never” to “Yes, often”. Nyberg's team tested each one among the 1,468 men with four or more years at the workplace. Seven went with a lower risk; three did not.",
        "Burrat e WOLF iu përgjigjën dhjetë pohimeve për shefin, nga “Jo, kurrë” deri te “Po, shpesh”. Ekipi i Nyberg-ut provoi secilin te 1.468 burrat me katër ose më shumë vjet në vendin e punës. Shtatë shkonin me një rrezik më të ulët; tri jo.",
        "Die WOLF-Männer beantworteten zehn Aussagen über ihren Chef, von „Nein, nie“ bis „Ja, oft“. Nybergs Team prüfte jede bei den 1.468 Männern mit vier oder mehr Jahren am Arbeitsplatz. Sieben gingen mit geringerem Risiko einher, drei nicht."),
      blocks: [
        { type: "hbars", max: 1.1, source: ["boss-nyberg-2009"],
          label: x("Hazard ratio of heart disease per step higher answer, five of the ten statements (1992–2003)", "Raporti i rrezikut për sëmundje të zemrës për çdo shkallë përgjigje më të lartë, pesë nga dhjetë pohimet (1992–2003)", "Hazard Ratio für Herzkrankheit je Stufe höhere Antwort, fünf der zehn Aussagen (1992–2003)"),
          items: [
            { k: x("Is good at carrying out changes", "Di t'i çojë ndryshimet në fund", "Setzt Veränderungen gut um"), v: 0.61, n: dec("0.61"), alert: true },
            { k: x("Explains goals and subgoals", "Shpjegon qëllimet dhe nënqëllimet", "Erklärt Ziele und Teilziele"), v: 0.61, n: dec("0.61") },
            { k: x("Gives me the information I need", "Më jep informacionin që më duhet", "Gibt mir die nötigen Informationen"), v: 0.65, n: dec("0.65") },
            { k: x("Shows he or she cares how I feel", "Tregon se i intereson si ndihem", "Zeigt, dass es ihn kümmert, wie es mir geht"), v: 0.71, n: dec("0.71") },
            { k: x("Criticises me for poor work", "Më kritikon për punë të dobët", "Kritisiert mich für schlechte Arbeit"), v: 1.03, n: dec("1.03") },
          ] },
        { type: "p", text: x(
          "Enough power for one's responsibilities (0.64), time for one's development (0.69) and praise (0.73) also counted. A clear picture of what the boss expects (0.77) and a say in one's schedule (0.84) pointed the same way without reaching significance; criticism was not linked at all.",
          "Pushteti i mjaftueshëm për përgjegjësitë (0,64), koha për zhvillimin e vet (0,69) dhe lavdërimi (0,73) numëruan gjithashtu. Një pamje e qartë e asaj që pret shefi (0,77) dhe fjala në orarin e vet (0,84) shkonin në të njëjtin drejtim pa arritur rëndësinë statistikore; kritika nuk lidhej fare.",
          "Genug Befugnis für die eigene Verantwortung (0,64), Zeit für die eigene Entwicklung (0,69) und Lob (0,73) zählten ebenfalls. Ein klares Bild der Erwartungen (0,77) und Mitsprache beim eigenen Dienstplan (0,84) wiesen in dieselbe Richtung, ohne signifikant zu sein; Kritik hing gar nicht zusammen.") },
      ],
      note: x(
        "Nyberg et al. (2009), table 4 with the journal's correction (the ratio for praise was missing in print); age-adjusted, 44 events. The statements come from the Stress Profile; Cronbach's α 0.86, so they largely move together. Answers are perceptions: people under one boss can see him differently.",
        "Nyberg et al. (2009), tabela 4 me korrigjimin e revistës (raporti për lavdërimin mungonte në botim); i rregulluar për moshën, 44 raste. Pohimet vijnë nga Stress Profile; Cronbach α 0,86, pra lëvizin kryesisht bashkë. Përgjigjet janë perceptime: njerëzit nën një shef mund ta shohin ndryshe.",
        "Nyberg et al. (2009), Tabelle 4 mit der Korrektur der Zeitschrift (der Wert für Lob fehlte im Druck); altersbereinigt, 44 Fälle. Die Aussagen stammen aus dem Stress Profile; Cronbachs α 0,86, sie bewegen sich also weitgehend gemeinsam. Antworten sind Wahrnehmungen: Leute unter einem Chef können ihn verschieden sehen."),
      source: ["boss-nyberg-2009"],
    },
    {
      id: "tool", tool: "/tools/leader-standard-work/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Six habits", "Gjashtë zakone", "Sechs Gewohnheiten"), x("in the leader's week", "në javën e drejtuesit", "in der Woche der Führung")],
      lead: x(
        "The behaviours that went with healthier staff can be planned like any other task. The Leader Standard Work tool records each task with its day, its minutes and what done looks like, ticks it as done or missed with a reason, and the next level reviews it weekly.",
        "Sjelljet që shkonin me staf më të shëndetshëm mund të planifikohen si çdo detyrë tjetër. Mjeti Leader Standard Work regjistron çdo detyrë me ditën, minutat dhe si duket kur është kryer, e shënon si të kryer ose të humbur me një arsye, dhe niveli tjetër e shqyrton çdo javë.",
        "Die Verhaltensweisen, die mit gesünderem Personal einhergingen, lassen sich planen wie jede andere Aufgabe. Das Werkzeug Leader Standard Work erfasst jede Aufgabe mit Tag, Minuten und woran man „erledigt“ erkennt, hakt sie als erledigt oder verpasst mit Grund ab, und die nächste Ebene prüft wöchentlich."),
      blocks: [
        { type: "form", items: [
          { h: x("Information", "Informacioni", "Information"), hint: x("what changes this week and why, told before it happens", "çfarë ndryshon këtë javë dhe pse, e thënë para se të ndodhë", "was sich diese Woche ändert und warum, gesagt, bevor es passiert") },
          { h: x("Goals", "Qëllimet", "Ziele"), hint: x("the shift's goal broken down to each person's part", "qëllimi i turnit i zbërthyer te pjesa e secilit", "das Schichtziel heruntergebrochen auf den Teil jeder Person") },
          { h: x("Power with responsibility", "Pushtet me përgjegjësi", "Befugnis zur Verantwortung"), hint: x("one decision a person can now take without asking", "një vendim që dikush tani mund ta marrë pa pyetur", "eine Entscheidung, die jemand jetzt ohne Nachfrage treffen darf") },
          { h: x("The schedule", "Orari", "Der Dienstplan"), hint: x("one request about shifts asked about and answered", "një kërkesë për turnet e pyetur dhe e përgjigjur", "ein Schichtwunsch erfragt und beantwortet") },
          { h: x("How it is going", "Si po shkon", "Wie es geht"), hint: x("one talk that asks about the person, not only the work", "një bisedë që pyet për njeriun, jo vetëm për punën", "ein Gespräch, das nach dem Menschen fragt, nicht nur nach der Arbeit") },
          { h: x("Praise", "Lavdërimi", "Lob"), hint: x("one piece of good work named, specifically", "një punë e mirë e përmendur, konkretisht", "eine gute Arbeit benannt, konkret") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on the statements linked to lower risk in Nyberg et al. (2009) and the pocket cards of Hammer et al. (2011). It has not been tested. Aim it at needs people have: in the stores, support given to all irritated those who did not need it.",
        "Karta është propozim i redaksisë, i ndërtuar mbi pohimet e lidhura me rrezik më të ulët te Nyberg et al. (2009) dhe mbi kartat e xhepit të Hammer et al. (2011). Nuk është provuar. Drejtojeni te nevojat që njerëzit kanë: në dyqane, mbështetja për të gjithë acaroi ata që nuk kishin nevojë.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf die mit geringerem Risiko verbundenen Aussagen bei Nyberg et al. (2009) und die Taschenkarten bei Hammer et al. (2011). Sie ist nicht geprüft. Richten Sie sie auf echten Bedarf: In den Märkten verärgerte Unterstützung für alle diejenigen, die keine brauchten."),
      source: ["boss-nyberg-2009", "boss-hammer-2011"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
