// Management Review, No. 129: Working while sick, presenteeism: how common it is, why people come in sick, what it
// costs later (sick leave, health, infection of colleagues) and what managers can change. Block: People. Facts and
// their sources: docs/revista/management-review-nr-129.md. Read in full: Johansen, Aronsson & Marklund (2014, BMJ Open,
// Europe PMC full text), Taloyan et al. (2012, PLoS ONE, Europe PMC full text), Webster et al. (2019, BMC Public
// Health, Europe PMC full text) and Pichler & Ziebarth (NBER Working Paper 22530, 2016, the whole PDF; the equations of
// the model in section 3 were followed in outline, not checked). Not used: Kinman (2019, British Medical Bulletin) and
// Eurofound's survey pages (both behind a bot check), Aronsson et al. (2000, the PMC PDF did not download), Skagen &
// Collins (2016) and Miraglia & Johns (2016) (no open full text). Sickness absence, the German rate and the DAK survey
// on working sick are No. 92: not repeated.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
// A share with one decimal: "51.3%", "51,3%", "51,3 %".
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);
// A signed change: "−22%", "−22%", "−22 %".
const pcs = (s) => x(`${s}%`, `${s}%`, `${s} %`);

export default {
  number: 129,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Working while sick:", "Në punë edhe kur je sëmurë:", "Krank zur Arbeit:"), x("what presence costs", "çfarë kushton prania", "was Anwesenheit kostet")],
  sub: x(
    "Why people come in sick in Norway and Sweden, what it predicted two years later, why infections come in with them, what sick pay changed in US cities and in Germany, how to ask, and a cover card.",
    "Pse njerëzit vijnë të sëmurë në punë në Norvegji dhe Suedi, çfarë parashikoi kjo dy vjet më vonë, pse infeksionet vijnë bashkë me ta, çfarë ndryshoi pagesa e sëmundjes në qytetet amerikane dhe në Gjermani, si pyetet, dhe një kartë zëvendësimi.",
    "Warum Menschen in Norwegen und Schweden krank arbeiten, was das zwei Jahre später vorhersagte, warum Infektionen mitkommen, was Lohnfortzahlung in US-Städten und in Deutschland änderte, wie man fragt, und eine Vertretungskarte."),
  seo: x(
    "Working while sick: why people come in, later sick leave and poorer health, infections at work, what sick pay changes, how to ask, and a cover card.",
    "Në punë të sëmurë: pse vijnë njerëzit, mungesat dhe shëndeti më vonë, infeksionet në punë, çfarë ndryshon pagesa e sëmundjes dhe një kartë zëvendësimi.",
    "Krank zur Arbeit: warum Menschen kommen, spätere Fehlzeiten und Gesundheit, Infektionen im Betrieb, was Lohnfortzahlung ändert, und eine Vertretungskarte."),
  feature: x(
    "A team that never calls in sick looks healthy on the absence report. In Norway and Sweden, 56% of workers had gone to work ill at least once in a year, most of them for their colleagues or because nobody could cover. Issue 129 shows why people come in, what it predicted two years later, why infections come with them, what paid sick leave changed, how to ask, and ends with a cover card.",
    "Një ekip që nuk paraqitet kurrë i sëmurë duket i shëndetshëm në raportin e mungesave. Në Norvegji dhe Suedi, 56% e punonjësve kishin punuar të sëmurë të paktën një herë brenda vitit, shumica për kolegët ose sepse s'kishte kush t'i zëvendësonte. Numri 129 tregon pse vijnë njerëzit, çfarë parashikoi kjo dy vjet më vonë, pse infeksionet vijnë bashkë me ta, çfarë ndryshoi leja e paguar, si pyetet, dhe mbyllet me një kartë zëvendësimi.",
    "Ein Team, das sich nie krank meldet, sieht im Fehlzeitenbericht gesund aus. In Norwegen und Schweden hatten 56 % binnen eines Jahres mindestens einmal krank gearbeitet, meist für die Kollegen oder weil niemand vertreten konnte. Ausgabe 129 zeigt, warum Menschen kommen, was das zwei Jahre später vorhersagte, warum Infektionen mitkommen, was bezahlte Krankentage änderten, wie man fragt, und endet mit einer Vertretungskarte."),
  figure: { n: pc(56), by: "Johansen, Aronsson & Marklund, 2014", t: x(
    "of 2,533 workers surveyed in Norway and Sweden in 2011 had gone to work in the past year when they felt they should have taken sick leave.",
    "e 2.533 punonjësve të pyetur në Norvegji dhe Suedi më 2011 kishin shkuar në punë gjatë vitit kur mendonin se duhej të kishin marrë leje sëmundjeje.",
    "von 2.533 Befragten in Norwegen und Schweden 2011 waren im Vorjahr zur Arbeit gegangen, obwohl sie sich hätten krankmelden sollen.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Why people come in sick", "Pse vijnë të sëmurë", "Warum sie krank kommen") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Sick pay and the flu", "Pagesa e sëmundjes dhe gripi", "Lohnfortzahlung und Grippe") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The cover card", "Karta e zëvendësimit", "Die Vertretungskarte") },
  ],
  sources: ["presenteeism-johansen-2014", "presenteeism-taloyan-2012", "presenteeism-webster-2019", "presenteeism-pichler-2016"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A team that never calls in sick looks healthy on the absence report. No. 92 showed what the sickness rate counts; this issue looks at what it misses: the people who come to work ill, why they do it, what it costs them and their colleagues later, and what a manager can change.",
        "Një ekip që nuk paraqitet kurrë i sëmurë duket i shëndetshëm në raportin e mungesave. Nr. 92 tregoi çfarë numëron norma e mungesave; ky numër shikon atë që i shpëton: njerëzit që vijnë në punë të sëmurë, pse e bëjnë, çfarë u kushton atyre dhe kolegëve më vonë, dhe çfarë mund të ndryshojë një menaxher.",
        "Ein Team, das sich nie krank meldet, sieht im Fehlzeitenbericht gesund aus. Nr. 92 zeigte, was der Krankenstand zählt; diese Ausgabe schaut auf das, was ihm entgeht: Menschen, die krank zur Arbeit kommen, warum sie es tun, was es sie und die Kollegen später kostet und was eine Führungskraft ändern kann."),
      body: x(
        "In Norway and Sweden, 56% had worked sick in a year, most of them so as not to burden colleagues. In a Swedish cohort, those who worked sick for more than a week were more often on long sick leave two years later. A review of 24 studies found that between 35% and 97% had worked with an infection. In US cities, paid sick leave cut flu-like illness by about 5.5%. How to ask the question, and a cover card, close the issue.",
        "Në Norvegji dhe Suedi, 56% kishin punuar të sëmurë brenda një viti, shumica për të mos ua rënduar punën kolegëve. Në një kohortë suedeze, ata që punuan të sëmurë më shumë se një javë ishin më shpesh në leje të gjatë sëmundjeje dy vjet më vonë. Një rishikim i 24 studimeve gjeti se nga 35% deri 97% kishin punuar me një infeksion. Në qytetet amerikane, leja e paguar e sëmundjes e uli sëmundjen e ngjashme me gripin me rreth 5,5%. Si bëhet pyetja dhe një kartë zëvendësimi e mbyllin numrin.",
        "In Norwegen und Schweden hatten 56 % binnen eines Jahres krank gearbeitet, die meisten, um die Kollegen nicht zu belasten. In einer schwedischen Kohorte waren, wer mehr als eine Woche krank gearbeitet hatte, zwei Jahre später öfter lange krankgeschrieben. Eine Übersicht über 24 Studien fand 35 bis 97 %, die mit einer Infektion gearbeitet hatten. In US-Städten senkten bezahlte Krankentage grippeähnliche Erkrankungen um etwa 5,5 %. Wie man fragt und eine Vertretungskarte schließen die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Why people", "Pse vijnë", "Warum sie"), x("come in sick", "të sëmurë", "krank kommen")],
      lead: x(
        "In spring 2011 a team led by Vegard Johansen surveyed random samples of 20- to 60-year-olds in Norway and Sweden. Of the 2,533 workers who answered, 56% had gone to work in the past year although they felt so ill they should have taken sick leave; 19% had done it three times or more.",
        "Në pranverën e 2011-s një ekip i drejtuar nga Vegard Johansen pyeti mostra të rastësishme njerëzish 20 deri 60 vjeç në Norvegji dhe Suedi. Nga 2.533 punonjësit që u përgjigjën, 56% kishin shkuar në punë gjatë vitit edhe pse ndiheshin aq keq sa duhej të merrnin leje sëmundjeje; 19% tri herë ose më shumë.",
        "Im Frühjahr 2011 befragte ein Team um Vegard Johansen Zufallsstichproben von 20- bis 60-Jährigen in Norwegen und Schweden. Von den 2.533 antwortenden Beschäftigten waren 56 % im Vorjahr zur Arbeit gegangen, obwohl sie sich hätten krankmelden sollen; 19 % dreimal oder öfter."),
      blocks: [
        { type: "hbars", max: 50, source: ["presenteeism-johansen-2014"],
          label: x("Reasons for working while sick, % of the 1,408 who did, several possible, Norway and Sweden (2011)", "Arsyet për të punuar të sëmurë, % e 1.408 vetave që e bënë, disa të mundshme, Norvegji dhe Suedi (2011)", "Gründe, krank zu arbeiten, % der 1.408, die es taten, mehrere möglich, Norwegen und Schweden (2011)"),
          items: [
            { k: x("Not to burden colleagues", "Për të mos rënduar kolegët", "Kollegen nicht belasten"), v: 43, n: pc(43), alert: true },
            { k: x("I enjoy my work", "Më pëlqen puna", "Arbeit macht mir Freude"), v: 37, n: pc(37) },
            { k: x("Nobody else can do my job", "Askush tjetër s'e bën punën time", "Niemand sonst kann es"), v: 35, n: pc(35) },
            { k: x("I can't afford sick leave", "S'e përballoj lejen e sëmundjes", "Kann mir Krankheit nicht leisten"), v: 21, n: pc(21) },
            { k: x("My pride", "Krenaria ime", "Mein Stolz"), v: 17, n: pc(17) },
          ] },
        { type: "p", text: x(
          "In Sweden, where the first sick day was then unpaid and later days paid at 80%, 36% said they could not afford sick leave; in Norway, paid in full from day one, 6%. Managers had about twice the odds of saying nobody else could do their work.",
          "Në Suedi, ku dita e parë e sëmundjes atëherë nuk paguhej dhe pastaj paguhej 80%, 36% thanë se s'e përballonin dot lejen; në Norvegji, me pagë të plotë nga dita e parë, 6%. Menaxherët kishin rreth dy herë më shumë gjasa të thoshin se askush s'mund ta bënte punën e tyre.",
          "In Schweden, wo der erste Krankheitstag damals unbezahlt war und danach 80 % gezahlt wurden, sagten 36 %, sie könnten sich Krankheit nicht leisten; in Norwegen, voll bezahlt ab Tag eins, 6 %. Führungskräfte sagten mit etwa doppelter Chance, niemand sonst könne ihre Arbeit tun.") },
        { type: "callout", reading: true, text: x(
          "Few came in out of fear. Most came in for the team or because nobody could cover, and both are things a manager arranges.",
          "Pak veta erdhën nga frika. Shumica erdhën për ekipin ose sepse s'kishte kush t'i zëvendësonte, dhe të dyja janë gjëra që i rregullon menaxheri.",
          "Wenige kamen aus Angst. Die meisten kamen für das Team oder weil niemand vertreten konnte, und beides organisiert eine Führungskraft.") },
      ],
      note: x(
        "Johansen, Aronsson & Marklund (2014), BMJ Open; postal survey, response rate 33%, reasons ticked from a closed list of twelve. Only 4% feared being laid off. The sick-pay rules are as the authors describe them. The German DAK survey on working sick is in No. 92.",
        "Johansen, Aronsson & Marklund (2014), BMJ Open; anketë me postë, 33% u përgjigjën, arsyet u zgjodhën nga një listë e mbyllur me dymbëdhjetë. Vetëm 4% kishin frikë se do t'i pushonin. Rregullat e pagesës së sëmundjes janë siç i përshkruajnë autorët. Anketa gjermane e DAK-ut për punën të sëmurë është te Nr. 92.",
        "Johansen, Aronsson & Marklund (2014), BMJ Open; postalische Befragung, Rücklauf 33 %, Gründe aus einer festen Liste von zwölf angekreuzt. Nur 4 % fürchteten eine Kündigung. Die Regeln zur Lohnfortzahlung wie von den Autoren beschrieben. Die DAK-Befragung zum Krankarbeiten steht in Nr. 92."),
      source: ["presenteeism-johansen-2014"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Two years", "Dy vjet", "Zwei Jahre"), x("later", "më vonë", "später")],
      lead: x(
        "Marina Taloyan and colleagues followed 7,445 workers of a national Swedish cohort, asked in 2008 and 2010. In 2008, 51.3% had worked sick on 1 to 7 days in the past year and 13.0% on more than 7. Those above a week were far more often on long sick leave two years later.",
        "Marina Taloyan dhe kolegët ndoqën 7.445 punonjës të një kohorte kombëtare suedeze, të pyetur më 2008 dhe 2010. Më 2008, 51,3% kishin punuar të sëmurë 1 deri 7 ditë gjatë vitit dhe 13,0% më shumë se 7. Ata mbi një javë ishin shumë më shpesh në leje të gjatë dy vjet më vonë.",
        "Marina Taloyan und Kollegen begleiteten 7.445 Beschäftigte einer landesweiten schwedischen Kohorte, befragt 2008 und 2010. 2008 hatten 51,3 % an 1 bis 7 Tagen krank gearbeitet, 13,0 % an mehr als 7. Wer über einer Woche lag, war zwei Jahre später weit öfter lange krankgeschrieben."),
      blocks: [
        { type: "columns", max: 60, height: 104, source: ["presenteeism-taloyan-2012"],
          label: x("Share with more than 7 days of sick leave in 2010, by days worked sick in 2008, % (Sweden, 7,445 workers)", "Pjesa me mbi 7 ditë leje sëmundjeje më 2010, sipas ditëve të punuara të sëmurë më 2008, % (Suedi, 7.445 punonjës)", "Anteil mit mehr als 7 Krankheitstagen 2010, nach krank gearbeiteten Tagen 2008, % (Schweden, 7.445 Beschäftigte)"),
          items: [
            { k: x("none", "asnjë", "keine"), v: 13.2, n: pcd("13.2") },
            { k: x("1–7", "1–7", "1–7"), v: 18.1, n: pcd("18.1") },
            { k: x("8–30", "8–30", "8–30"), v: 34.0, n: pcd("34.0"), alert: true },
            { k: x("31–90", "31–90", "31–90"), v: 52.2, n: pcd("52.2"), alert: true },
            { k: x("91 +", "91 +", "91 +"), v: 41.8, n: pcd("41.8"), alert: true },
          ] },
        { type: "p", text: x(
          "After adjusting for earlier health, sleep, pain, sick leave and more, over 7 days of working sick still raised the odds of a week's sick leave (1.46) and of poor self-rated health (1.64). Adding emotional exhaustion in 2010 made both fade: the link seems to run through mental strain.",
          "Pas rregullimit për shëndetin, gjumin, dhimbjet, lejet e mëparshme e të tjera, mbi 7 ditë punë të sëmurë i rrisnin ende shanset për një javë leje (1,46) dhe për shëndet të dobët sipas vetëvlerësimit (1,64). Me rraskapitjen emocionale të 2010-s, të dyja u zbehën: lidhja duket se kalon nga lodhja mendore.",
          "Nach Bereinigung um frühere Gesundheit, Schlaf, Schmerzen, Fehlzeiten und mehr erhöhten über 7 Tage Krankarbeiten weiter die Chance auf eine Woche Krankschreibung (1,46) und schlechte Gesundheit (1,64). Mit der emotionalen Erschöpfung 2010 verschwand beides: Der Weg scheint über psychische Belastung zu führen.") },
        { type: "callout", reading: true, text: x(
          "The data fit an absence postponed, not an absence saved.",
          "Të dhënat i përshtaten një mungese të shtyrë, jo një mungese të kursyer.",
          "Die Daten passen zu einer verschobenen Fehlzeit, nicht zu einer gesparten.") },
      ],
      note: x(
        "Taloyan et al. (2012), PLoS ONE; SLOSH cohort, all self-reported, observational: an association, not proof of cause. Odds ratios against no days worked sick. The results text gives 1.46 for health where table 4 and the abstract give 1.64; the editors use the table.",
        "Taloyan et al. (2012), PLoS ONE; kohorta SLOSH, gjithçka e vetëdeklaruar, studim vëzhgimi: lidhje, jo provë shkaku. Raportet e shanseve kundrejt asnjë dite pune të sëmurë. Teksti jep 1,46 për shëndetin, ku tabela 4 dhe abstrakti japin 1,64; redaksia përdor tabelën.",
        "Taloyan et al. (2012), PLoS ONE; SLOSH-Kohorte, alles Selbstauskunft, beobachtend: ein Zusammenhang, kein Beweis. Odds Ratios gegenüber keinem Tag Krankarbeiten. Der Text nennt 1,46 für Gesundheit, wo Tabelle 4 und Abstract 1,64 angeben; die Redaktion folgt der Tabelle."),
      source: ["presenteeism-taloyan-2012"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("The infection", "Infeksioni", "Die Infektion"), x("comes in too", "vjen bashkë", "kommt mit")],
      lead: x(
        "Rebecca Webster and colleagues at King's College London reviewed 24 studies of people who went to work or school with an infectious illness, mostly flu-like or respiratory infections. Between 35% and 97% had done so, more in health care and most of all among physicians. The reasons fell into three groups.",
        "Rebecca Webster dhe kolegët në King's College London shqyrtuan 24 studime për njerëz që shkuan në punë ose në shkollë me një sëmundje ngjitëse, kryesisht të ngjashme me gripin ose infeksione të rrugëve të frymëmarrjes. Nga 35% deri 97% e kishin bërë, më shumë në shëndetësi dhe mbi të gjitha mjekët. Arsyet ranë në tri grupe.",
        "Rebecca Webster und Kollegen am King's College London werteten 24 Studien über Menschen aus, die mit einer ansteckenden Krankheit zur Arbeit oder Schule gingen, meist grippeähnlich oder Atemwegsinfekte. 35 bis 97 % hatten es getan, mehr im Gesundheitswesen, am meisten Ärzte. Die Gründe fielen in drei Gruppen."),
      blocks: [
        { type: "cards", cols: 3, items: [
          { h: x("The organisation", "Organizata", "Die Organisation"), p: x("No paid or no remaining sick leave, unclear rules, a culture where others come in, fear of sanctions.", "Pa leje të paguar ose pa ditë të mbetura, rregulla të paqarta, një kulturë ku të tjerët vijnë, frikë nga ndëshkimi.", "Keine bezahlten oder keine übrigen Krankentage, unklare Regeln, eine Kultur, in der andere kommen, Angst vor Sanktionen.") },
          { h: x("The job", "Puna", "Die Arbeit"), p: x("No cover available, a duty to patients or pupils, work that piles up while you are away.", "S'ka kush të zëvendësojë, detyrë ndaj pacientëve ose nxënësve, punë që grumbullohet kur mungon.", "Keine Vertretung, Pflicht gegenüber Patienten oder Schülern, Arbeit, die sich in der Abwesenheit stapelt.") },
          { h: x("The person", "Personi", "Die Person"), p: x("Not wanting to burden others or look weak, “not sick enough”, “not contagious”, money.", "Të mos rëndosh të tjerët ose të dukesh i dobët, “jo aq i sëmurë”, “nuk ngjit”, paratë.", "Andere nicht belasten oder schwach wirken, „nicht krank genug“, „nicht ansteckend“, Geld.") },
        ] },
        { type: "p", text: x(
          "Many thought they were not ill enough, or not contagious. The authors suggest clear guidance on when to stay home, finding the roles with no cover, and supervisors who act as role models and support those who need sick leave.",
          "Shumë mendonin se nuk ishin mjaft të sëmurë, ose se nuk ngjitnin. Autorët sugjerojnë udhëzime të qarta se kur rri në shtëpi, gjetjen e roleve pa zëvendësim dhe drejtues që japin shembull dhe mbështesin ata që kanë nevojë për leje sëmundjeje.",
          "Viele hielten sich für nicht krank genug oder nicht ansteckend. Die Autoren empfehlen klare Regeln, wann man zu Hause bleibt, die Rollen ohne Vertretung zu finden, und Vorgesetzte, die Vorbild sind und Krankgemeldete unterstützen.") },
      ],
      note: x(
        "Webster et al. (2019), BMC Public Health; 23 of the 24 studies were cross-sectional, mostly of poor quality and in health care. Time frames ranged from two months to years, so the 35–97% range compares unlike things. Studies that tested a remedy were strikingly lacking.",
        "Webster et al. (2019), BMC Public Health; 23 nga 24 studimet ishin tërthore, kryesisht me cilësi të dobët dhe në shëndetësi. Periudhat shkonin nga dy muaj deri në vite, prandaj gama 35–97% krahason gjëra të ndryshme. Mungonin dukshëm studimet që provonin një zgjidhje.",
        "Webster et al. (2019), BMC Public Health; 23 der 24 Studien waren Querschnittstudien, meist von geringer Qualität und im Gesundheitswesen. Die Zeiträume reichten von zwei Monaten bis zu Jahren, die Spanne 35–97 % vergleicht Ungleiches. Studien, die eine Abhilfe testeten, fehlten auffällig."),
      source: ["presenteeism-webster-2019"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Sick pay", "Pagesa e sëmundjes", "Lohnfortzahlung"), x("and the flu", "dhe gripi", "und Grippe")],
      lead: x(
        "Economists Stefan Pichler and Nicolas Ziebarth followed flu-like illness week by week in 97 US cities from 2003 to 2015, using Google Flu Trends. Where cities made employers give paid sick leave, it fell by about 5.5%, and by 6.5% once the 90 days to earn the first sick days had passed.",
        "Ekonomistët Stefan Pichler dhe Nicolas Ziebarth ndoqën javë pas jave sëmundjen e ngjashme me gripin në 97 qytete amerikane, 2003–2015, me Google Flu Trends. Aty ku qytetet detyruan lejen e paguar të sëmundjes, ajo ra me rreth 5,5%, dhe me 6,5% pasi kaluan 90 ditët për të fituar ditët e para.",
        "Die Ökonomen Stefan Pichler und Nicolas Ziebarth verfolgten grippeähnliche Erkrankungen wöchentlich in 97 US-Städten, 2003–2015, mit Google Flu Trends. Wo Städte bezahlte Krankentage vorschrieben, sanken sie um etwa 5,5 %, nach den 90 Tagen bis zum ersten Krankentag um 6,5 %."),
      blocks: [
        { type: "hbars", max: 40, source: ["presenteeism-pichler-2016"],
          label: x("German construction, sick pay cut to 80% of wages, 1997–98: change in sick-leave cases by diagnosis, % (estimates)", "Ndërtimi në Gjermani, pagesa e sëmundjes 80% e pagës, 1997–98: ndryshimi i rasteve të lejes sipas diagnozës, % (vlerësime)", "Bau in Deutschland, Lohnfortzahlung auf 80 % gekürzt, 1997–98: Veränderung der Krankheitsfälle nach Diagnose, % (Schätzungen)"),
          items: [
            { k: x("All diagnoses", "Të gjitha diagnozat", "Alle Diagnosen"), v: 22, n: pcs("−22") },
            { k: x("Musculoskeletal, mostly back pain", "Muskuloskeletore, kryesisht shpina", "Muskel-Skelett, meist Rücken"), v: 34, n: pcs("−34") },
            { k: x("Infectious diseases", "Sëmundjet infektive", "Infektionskrankheiten"), v: 15, n: pcs("−15"), alert: true },
          ] },
        { type: "p", text: x(
          "When sick pay was cut for German construction workers, sick notes for back pain fell most and those for infections least. The authors' reading: people with an infection kept coming in and infected others, which offset part of the drop. In the US they estimate that the city laws prevented about 100 flu-like infections per 100,000 people a week.",
          "Kur u shkurtua pagesa e sëmundjes për punëtorët e ndërtimit në Gjermani, raportet për shpinën ranë më shumë dhe ato për infeksionet më pak. Leximi i autorëve: njerëzit me infeksion vazhduan të vinin dhe infektuan të tjerët, gjë që e kompensoi një pjesë të rënies. Për SHBA-në ata vlerësojnë se ligjet e qyteteve parandaluan rreth 100 infeksione të ngjashme me gripin për 100.000 banorë në javë.",
          "Als die Lohnfortzahlung am deutschen Bau gekürzt wurde, sanken Krankmeldungen wegen Rücken am stärksten, wegen Infektionen am wenigsten. Die Lesart der Autoren: Infizierte kamen weiter und steckten andere an, was einen Teil des Rückgangs aufwog. Für die USA schätzen sie, dass die Stadtgesetze etwa 100 grippeähnliche Infektionen je 100.000 Einwohner und Woche verhinderten.") },
        { type: "callout", reading: true, text: x(
          "Every rule that makes staying home cost more also sends some infections to work.",
          "Çdo rregull që e bën më të shtrenjtë qëndrimin në shtëpi dërgon edhe disa infeksione në punë.",
          "Jede Regel, die das Zuhausebleiben verteuert, schickt auch Infektionen zur Arbeit.") },
      ],
      note: x(
        "Pichler & Ziebarth (2016), NBER Working Paper 22530, not peer-reviewed in this version; German data of company health insurers by industry, 1994–2004; construction compared with industries that kept 100%. The authors call the 15% for infections probably too high. Changes are approximate log estimates.",
        "Pichler & Ziebarth (2016), NBER Working Paper 22530, i pashqyrtuar nga kolegët në këtë version; të dhëna gjermane të arkave të ndërmarrjeve sipas industrisë, 1994–2004; ndërtimi krahasuar me industritë që mbajtën 100%. Autorët e quajnë 15%-in për infeksionet ndoshta shumë të lartë. Ndryshimet janë vlerësime logaritmike të përafërta.",
        "Pichler & Ziebarth (2016), NBER Working Paper 22530, in dieser Fassung nicht begutachtet; deutsche BKK-Daten nach Branchen, 1994–2004; Bau im Vergleich zu Branchen, die bei 100 % blieben. Die 15 % bei Infektionen halten die Autoren für wohl zu hoch. Die Veränderungen sind ungefähre Log-Schätzungen."),
      source: ["presenteeism-pichler-2016"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Asking", "Pyetja", "Die richtige"), x("the right question", "e duhur", "Frage")],
      lead: x(
        "Working sick has no register: it is counted by asking. The studies in this issue asked plainly about the past twelve months. The review found time frames from two months to several years, which is one reason why figures from different studies rarely compare.",
        "Puna të sëmurë nuk ka regjistër: numërohet duke pyetur. Studimet e këtij numri pyetën thjesht për dymbëdhjetë muajt e fundit. Rishikimi gjeti periudha nga dy muaj deri në disa vjet, një nga arsyet pse shifrat e studimeve të ndryshme rrallë krahasohen.",
        "Krankarbeiten hat kein Register: Es wird erfragt. Die Studien dieser Ausgabe fragten schlicht nach den letzten zwölf Monaten. Die Übersicht fand Zeiträume von zwei Monaten bis zu mehreren Jahren, ein Grund, warum Zahlen verschiedener Studien selten vergleichbar sind."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("The question", "Pyetja", "Die Frage"), p: x("“did you go to work despite feeling so ill that you should have taken sick leave?”", "“a shkuat në punë edhe pse ndiheshit aq keq sa duhej të kishit marrë leje sëmundjeje?”", "„Sind Sie zur Arbeit gegangen, obwohl Sie sich so krank fühlten, dass Sie sich hätten krankmelden sollen?“") },
          { h: x("Days, not yes or no", "Ditë, jo po ose jo", "Tage, nicht Ja oder Nein"), p: x("how many days; in Sweden, more than 7 set the group at risk apart", "sa ditë; në Suedi, mbi 7 e ndanin grupin në rrezik", "wie viele Tage; in Schweden trennten mehr als 7 die Risikogruppe") },
          { h: x("The same window", "E njëjta periudhë", "Derselbe Zeitraum"), p: x("the past 12 months, every time, so that years can be compared", "12 muajt e fundit, çdo herë, që vitet të krahasohen", "die letzten 12 Monate, jedes Mal, damit Jahre vergleichbar sind") },
          { h: x("The kind of illness", "Lloji i sëmundjes", "Die Art der Krankheit"), p: x("contagious or not: a cold at the counter is not back pain at a desk", "ngjitëse apo jo: ftohja te sporteli nuk është dhimbja e shpinës në tavolinë", "ansteckend oder nicht: Schnupfen am Schalter ist nicht Rückenschmerz am Schreibtisch") },
          { h: x("Why", "Pse", "Warum"), p: x("the reasons, from a fixed list, anonymously, in the same words each year", "arsyet, nga një listë e caktuar, pa emër, me të njëjtat fjalë çdo vit", "die Gründe, aus fester Liste, anonym, jedes Jahr gleich formuliert") },
        ] },
        { type: "callout", reading: true, text: x(
          "A falling absence rate with rising presenteeism is not a healthier team.",
          "Një normë mungesash që bie, me më shumë punë të sëmurë, nuk është ekip më i shëndetshëm.",
          "Sinkender Krankenstand bei mehr Krankarbeiten ist kein gesünderes Team.") },
      ],
      note: x(
        "Question from Johansen et al. (2014); days from Taloyan et al. (2012); time frames from Webster et al. (2019). Self-reports set their own threshold of “too ill”. The sickness absence rate and how it is counted are in No. 92.",
        "Pyetja nga Johansen et al. (2014); ditët nga Taloyan et al. (2012); periudhat nga Webster et al. (2019). Vetëdeklarimet e vendosin vetë pragun e “shumë i sëmurë”. Norma e mungesave nga sëmundja dhe si numërohet janë te Nr. 92.",
        "Frage nach Johansen et al. (2014); Tage nach Taloyan et al. (2012); Zeiträume nach Webster et al. (2019). Selbstauskünfte setzen ihre eigene Schwelle für „zu krank“. Der Krankenstand und wie er gezählt wird, stehen in Nr. 92."),
      source: ["presenteeism-johansen-2014", "presenteeism-taloyan-2012", "presenteeism-webster-2019"],
    },
    {
      id: "tool", tool: "/tools/skills-matrix/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The cover", "Karta e", "Die Vertretungs-"), x("card", "zëvendësimit", "karte")],
      lead: x(
        "One line for every role, filled in before anyone falls ill. Skills Matrix rates each person on each task from 0 to 4 and shows which tasks hang on one person and which have no cover on a shift: the places where people will come in sick.",
        "Një rresht për çdo rol, i plotësuar para se të sëmuret dikush. Skills Matrix vlerëson çdo person në çdo detyrë nga 0 deri 4 dhe tregon cilat detyra varen nga një person i vetëm dhe cilat nuk kanë zëvendësim në një turn: vendet ku njerëzit do të vijnë të sëmurë.",
        "Eine Zeile für jede Rolle, ausgefüllt, bevor jemand krank wird. Skills Matrix bewertet jede Person bei jeder Aufgabe von 0 bis 4 und zeigt, welche Aufgaben an einer Person hängen und welche in einer Schicht keine Vertretung haben: die Stellen, an denen Menschen krank kommen werden."),
      blocks: [
        { type: "form", items: [
          { h: x("The role", "Roli", "Die Rolle"), hint: x("what stops if this person is off today", "çfarë ndalet nëse ky person mungon sot", "was stillsteht, wenn diese Person heute fehlt") },
          { h: x("The cover", "Zëvendësimi", "Die Vertretung"), hint: x("who does it alone, level 3 or 4, on which shift", "kush e bën vetë, niveli 3 ose 4, në cilin turn", "wer es allein kann, Stufe 3 oder 4, in welcher Schicht") },
          { h: x("Contact", "Kontakti", "Kontakt"), hint: x("customers, patients, food, shared tools: who could be infected", "klientë, pacientë, ushqim, vegla të përbashkëta: kush mund të infektohet", "Kunden, Patienten, Lebensmittel, geteilte Geräte: wer angesteckt werden könnte") },
          { h: x("The rule", "Rregulli", "Die Regel"), hint: x("when to stay home, written down, not guessed on the morning", "kur rri në shtëpi, e shkruar, jo e hamendësuar në mëngjes", "wann man zu Hause bleibt, schriftlich, nicht morgens geraten") },
          { h: x("What waits", "Çfarë pret", "Was warten kann"), hint: x("what can wait until the return, and who decides", "çfarë mund të presë deri në kthim, dhe kush vendos", "was bis zur Rückkehr warten kann, und wer entscheidet") },
          { h: x("The message", "Mesazhi", "Die Botschaft"), hint: x("the manager says it first: stay home, the work is covered; date and name", "menaxheri e thotë i pari: rri në shtëpi, puna është mbuluar; data dhe emri", "die Führungskraft sagt es zuerst: bleib zu Hause, die Arbeit ist gedeckt; Datum und Name") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on the reasons in Johansen et al. (2014) and the suggestions of Webster et al. (2019): clear rules, cover for every role, managers who set the example. It has not been tested and is not medical advice.",
        "Karta është propozim i redaksisë, i ndërtuar mbi arsyet te Johansen et al. (2014) dhe sugjerimet e Webster et al. (2019): rregulla të qarta, zëvendësim për çdo rol, menaxherë që japin shembull. Nuk është provuar dhe nuk është këshillë mjekësore.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf die Gründe bei Johansen et al. (2014) und die Empfehlungen von Webster et al. (2019): klare Regeln, Vertretung für jede Rolle, Führungskräfte als Vorbild. Sie ist nicht geprüft und keine medizinische Beratung."),
      source: ["presenteeism-johansen-2014", "presenteeism-webster-2019"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
