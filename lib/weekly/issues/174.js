// Management Review, No. 174: New and young at work: the riskiest first month. How much higher injury risk is at the
// start of a job, why the clock restarts when people change jobs, why young often means new, what EU law asks before a
// young person begins, and a plan for the first 30 days. Block: People. Facts and their sources:
// docs/revista/management-review-nr-174.md. Read in full: Bena et al. (2013), Kubo et al. (2013), Guerin et al. (2020),
// Katende et al. (2024), Directive 94/33/EC, the case study of the Institute for Work & Health (2015).
// Not used: Breslin & Smith (2006) and Morassaei et al. (2013), only abstracts open; the JArbSchG page did not open.
import { x } from "../common.js";
const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 174,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The first", "Muaji", "Der erste"), x("month", "i parë", "Monat")],
  sub: x(
    "New and young at work: how much higher the injury risk is at the start, why it returns with every change of job, what EU law asks before a young person begins, and a plan for 30 days.",
    "I ri në punë: sa më i lartë është rreziku i lëndimit në fillim, pse kthehet me çdo ndërrim pune, çfarë kërkon ligji i BE-së para se të nisë një i ri, dhe një plan për 30 ditë.",
    "Neu und jung im Betrieb: wie viel höher das Unfallrisiko am Anfang ist, warum es mit jedem Stellenwechsel zurückkehrt, was EU-Recht vor dem ersten Tag verlangt, und ein Plan für 30 Tage."),
  seo: x(
    "New and young workers: injury risk in the first month and first year, what data from Italy, Canada and the US show, and a 30-day plan.",
    "Punonjësit e rinj: rreziku i lëndimit në muajin dhe vitin e parë, çfarë tregojnë të dhënat nga Italia, Kanadaja dhe SHBA, dhe një plan 30-ditor.",
    "Neue und junge Beschäftigte: Unfallrisiko im ersten Monat und Jahr, Daten aus Italien, Kanada und den USA und ein Plan für 30 Tage."),
  feature: x(
    "On the first day a person gets a locker, a login and a pair of shoes. What they do not get is what everyone else knows without saying it: which door swings back, which machine sticks, whom you may interrupt. That knowledge comes with time, and in the meantime people get hurt more often. In this issue: injury records from three countries, sorted by one date that a report easily leaves out: the day the person started this job.",
    "Ditën e parë njeriu merr një dollap, një fjalëkalim dhe një palë këpucë. Nuk merr atë që të gjithë të tjerët e dinë pa e thënë: cila derë kthehet mbrapsht, cila makinë ngec, kë mund ta ndërpresësh. Kjo dije vjen me kohën, dhe ndërkohë njerëzit lëndohen më shpesh. Në këtë numër: të dhëna lëndimesh nga tri vende, të renditura sipas një date që raporti lehtë e harron: ditës kur personi nisi këtë punë.",
    "Am ersten Tag gibt es einen Spind, ein Passwort und ein Paar Schuhe. Was es nicht gibt, ist das, was alle anderen wissen, ohne es zu sagen: welche Tür zurückschlägt, welche Maschine klemmt, wen man stören darf. Dieses Wissen kommt mit der Zeit, und bis dahin verletzen sich Menschen häufiger. In dieser Ausgabe: Unfalldaten aus drei Ländern, geordnet nach einem Datum, das ein Bericht leicht vergisst: dem Beginn in dieser Arbeit."),
  figure: {
    n: x("3×", "3×", "3×"),
    by: "Institute for Work & Health (2015)",
    t: x(
      "Risk of an injury with lost working time in the first month of a job, against workers with more than a year in theirs. Ontario, Canada, over ten years.",
      "Rreziku i një lëndimi me ditë pune të humbura në muajin e parë, kundrejt punonjësve me më shumë se një vit në punën e tyre. Ontario, Kanada, për dhjetë vjet.",
      "Risiko einer Verletzung mit Arbeitsausfall im ersten Monat, verglichen mit Beschäftigten, die mehr als ein Jahr in ihrer Arbeit sind. Ontario, Kanada, über zehn Jahre."),
  },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"), title: x("New is not an age", "I ri nuk është moshë", "Neu ist kein Alter") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"), title: x("Young often means new", "I ri shpesh do të thotë fillestar", "Jung heißt oft neu") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"), title: x("A plan for the first 30 days", "Një plan për 30 ditët e para", "Ein Plan für die ersten 30 Tage") },
  ],
  sources: ["newatwork-iwh-2015", "newatwork-kubo-2013", "newatwork-bena-2013", "newatwork-guerin-2020", "newatwork-katende-2024", "newatwork-dir-94-33"],
  pages: [
    { id: "cover", type: "cover" },
    { id: "intro", type: "intro",
      why: x(
        "An injury report asks what happened, where and to whom. How long the person had been doing this work is easily left out. So a pattern can stay hidden that researchers in several countries have found again and again: the risk is highest at the start and falls with time in the job. A manager who knows this can plan the first weeks, instead of hoping that they pass.",
        "Një raport lëndimi pyet çfarë ndodhi, ku dhe kujt. Sa kohë kishte personi në këtë punë harrohet lehtë. Kështu mund të mbetet i fshehur një model që studiuesit në disa vende e kanë gjetur vazhdimisht: rreziku është më i lartë në fillim dhe bie me kohën në punë. Menaxheri që e di këtë i planifikon javët e para, në vend që të shpresojë se do të kalojnë.",
        "Ein Unfallbericht fragt, was wo und wem passiert ist. Wie lange die Person diese Arbeit schon machte, wird leicht vergessen. So kann ein Muster verborgen bleiben, das Forschende in mehreren Ländern immer wieder fanden: Das Risiko ist am Anfang am höchsten und sinkt mit der Zeit in der Arbeit. Wer das weiß, plant die ersten Wochen, statt zu hoffen, dass sie vorübergehen."),
      body: x(
        "We read a study of 58,271 Italian workers, one of 81,301 American factory workers, two reports on young and new workers in the United States and Canada, a Canadian institute’s account of its own findings, and the European directive on young people at work. How to make someone feel welcome is in No. 24; this issue is about getting them home in one piece.",
        "Lexuam një studim për 58.271 punonjës italianë, një për 81.301 punëtorë fabrike amerikanë, dy raporte për të rinjtë dhe fillestarët në SHBA dhe Kanada, rrëfimin e një instituti kanadez për gjetjet e veta dhe direktivën evropiane për të rinjtë në punë. Si mirëpritet dikush është te Nr. 24; ky numër flet për kthimin e tij shëndoshë në shtëpi.",
        "Wir lasen eine Studie zu 58.271 italienischen Beschäftigten, eine zu 81.301 US-Fabrikarbeitern, zwei Berichte über junge und neue Beschäftigte in den USA und Kanada, die Darstellung eines kanadischen Instituts zu seinen Befunden und die EU-Richtlinie zum Jugendarbeitsschutz. Wie man jemanden willkommen heißt, steht in Nr. 24; hier geht es darum, dass er heil nach Hause kommt."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("New is not", "I ri nuk", "Neu ist"), x("an age", "është moshë", "kein Alter")],
      lead: x(
        "For years Ontario’s safety campaigns were aimed at young workers. Then researchers at the Institute for Work & Health sorted the claims by time in the job. Workers of every age, they reported, were at much greater risk in the first month. The province changed its wording from “young” to “new and young”.",
        "Për vite fushatat e sigurisë në Ontario u drejtoheshin punonjësve të rinj në moshë. Pastaj studiuesit e Institute for Work & Health i renditën kërkesat për dëmshpërblim sipas kohës në punë. Punonjësit e çdo moshe, raportuan ata, kishin rrezik shumë më të madh në muajin e parë. Provinca e ndryshoi fjalën: nga „të rinj“ në „fillestarë dhe të rinj“.",
        "Jahrelang zielten die Sicherheitskampagnen in Ontario auf junge Beschäftigte. Dann ordneten Forschende des Institute for Work & Health die Unfallmeldungen nach der Zeit in der Arbeit. Menschen jeden Alters, berichteten sie, hatten im ersten Monat ein viel höheres Risiko. Die Provinz änderte ihre Wortwahl von „jung“ zu „neu und jung“."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("3×", "3×", "3×"), t: x("risk of a lost-time injury in month one, against more than a year in the job", "rreziku i lëndimit me ditë të humbura në muajin e parë, kundrejt mbi një viti në punë", "Risiko einer Verletzung mit Ausfallzeit im ersten Monat, gegenüber mehr als einem Jahr") },
          { n: x("+30%", "+30%", "+30 %"), t: x("risk of an acute injury in the first year in a job, 207 US plants, 1996–2007", "rreziku i lëndimit akut në vitin e parë në një punë, 207 fabrika në SHBA, 1996–2007", "Risiko einer akuten Verletzung im ersten Jahr einer Tätigkeit, 207 US-Werke, 1996–2007") },
        ] },
        { type: "p", text: x(
          "The second figure comes from hourly workers of one aluminium company, and it holds a surprise. The risk rose not only for new hires. It rose again when long-serving people moved to a job with new tasks. For injuries serious enough to be reported to the authority the gap was wider still, about 60%.",
          "Shifra e dytë vjen nga punëtorët me orë të një kompanie alumini dhe fsheh një surprizë. Rreziku nuk ishte më i lartë vetëm për të sapopunësuarit. Rritej sërish kur njerëz me vite në kompani kalonin në një punë me detyra të reja. Për lëndimet aq të rënda sa duhen raportuar te autoriteti, dallimi ishte edhe më i madh, rreth 60%.",
          "Die zweite Zahl stammt von Stundenlöhnern eines Aluminiumkonzerns und birgt eine Überraschung. Das Risiko war nicht nur bei Neueingestellten höher. Es stieg erneut, wenn langjährige Beschäftigte in eine Arbeit mit neuen Aufgaben wechselten. Bei meldepflichtigen Verletzungen war der Abstand noch größer, rund 60 %.") },
        { type: "callout", reading: true, text: x(
          "“New” is anyone who does not yet know this job here. Ten years in the company do not change that.",
          "„I ri“ është kushdo që nuk e njeh ende këtë punë, këtu. Dhjetë vjet në kompani nuk e ndryshojnë këtë.",
          "„Neu“ ist, wer diese Arbeit hier noch nicht kennt. Zehn Jahre im Unternehmen ändern daran nichts.") },
      ],
      note: x(
        "Institute for Work & Health (2015), its own account of its research; we could not open the original papers in full. Kubo et al. (2013): 81,301 workers, followed over time, allowing for age and physical demand. The authors warn against carrying the figure over to other industries. Both show an association, not a proof of cause.",
        "Institute for Work & Health (2015), rrëfim i vetë institutit për kërkimin e tij; punimet origjinale nuk i hapëm dot të plota. Kubo et al. (2013): 81.301 punonjës, të ndjekur në kohë, duke marrë parasysh moshën dhe rëndesën fizike. Autorët paralajmërojnë të mos bartet shifra në degë të tjera. Të dyja tregojnë lidhje, jo provë shkaku.",
        "Institute for Work & Health (2015), eigene Darstellung seiner Forschung; die Originalarbeiten ließen sich nicht vollständig öffnen. Kubo et al. (2013): 81.301 Beschäftigte im Zeitverlauf, Alter und körperliche Belastung berücksichtigt. Die Autoren warnen davor, die Zahl auf andere Branchen zu übertragen. Beides zeigt Zusammenhänge, keinen Ursachenbeweis."),
      source: ["newatwork-iwh-2015", "newatwork-kubo-2013"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The risk falls", "Rreziku bie", "Das Risiko sinkt"), x("step by step", "hap pas hapi", "Schritt für Schritt")],
      lead: x(
        "Antonella Bena and colleagues linked Italian work histories with compensation records: 58,271 men in manual jobs, 115,277 contracts and 10,260 injuries with more than three days off work, between 1998 and 2003. Then they counted injuries by how long each man had been with his employer.",
        "Antonella Bena dhe kolegët lidhën historikun e punës në Itali me të dhënat e dëmshpërblimeve: 58.271 burra në punë krahu, 115.277 kontrata dhe 10.260 lëndime me më shumë se tri ditë mungesë, mes 1998 dhe 2003. Pastaj i numëruan lëndimet sipas kohës që secili kishte te punëdhënësi.",
        "Antonella Bena und ihr Team verknüpften italienische Erwerbsverläufe mit Unfalldaten: 58.271 Männer in gewerblichen Berufen, 115.277 Verträge und 10.260 Verletzungen mit mehr als drei Ausfalltagen, 1998 bis 2003. Dann zählten sie die Unfälle danach, wie lange jeder beim Arbeitgeber war."),
      blocks: [
        { type: "hbars", max: 12, source: ["newatwork-bena-2013"],
          label: x("Injuries per 100 workers and year, by time with the employer, Italy 1998–2003", "Lëndime për 100 punonjës në vit, sipas kohës te punëdhënësi, Itali 1998–2003", "Verletzungen je 100 Beschäftigte und Jahr, nach Zeit beim Arbeitgeber, Italien 1998–2003"),
          items: [
            { k: x("Under 6 months", "Nën 6 muaj", "Unter 6 Monate"), v: 10.2, n: dec("10.2"), alert: true },
            { k: x("6 to 12 months", "6 deri në 12 muaj", "6 bis 12 Monate"), v: 9.0, n: dec("9.0") },
            { k: x("1 to 2 years", "1 deri në 2 vjet", "1 bis 2 Jahre"), v: 7.91, n: dec("7.9") },
            { k: x("Over 2 years", "Mbi 2 vjet", "Über 2 Jahre"), v: 7.16, n: dec("7.2") },
          ] },
        { type: "p", text: x(
          "The step down exists at every age. After allowing for industry, firm size and other differences, men in their first six months were injured 41% more often than those with over two years if they were 30 or younger, and 22% more often if they were over 40. Experience in the same trade helped men over 30, but it did not replace knowing the place.",
          "Rënia shihet në çdo moshë. Duke marrë parasysh degën, madhësinë e firmës dhe dallime të tjera, burrat në gjashtë muajt e parë lëndoheshin 41% më shpesh se ata me mbi dy vjet nëse ishin deri 30 vjeç, dhe 22% më shpesh nëse ishin mbi 40. Përvoja në të njëjtin zanat i ndihmonte ata mbi 30, por nuk e zëvendësonte njohjen e vendit.",
          "Das Gefälle zeigt sich in jedem Alter. Nach Berücksichtigung von Branche, Betriebsgröße und anderem verletzten sich Männer in den ersten sechs Monaten 41 % häufiger als solche mit über zwei Jahren, wenn sie höchstens 30 waren, und 22 % häufiger, wenn sie über 40 waren. Erfahrung im selben Fach half ab 30, ersetzte aber nicht die Ortskenntnis.") },
      ],
      note: x(
        "Bena et al. (2013): rates per 100 person-years, before adjustment; the percentages are adjusted relative risks of 1.41 and 1.22. Women, office staff and agency workers are not in the data. The authors estimate that it takes at least a year to know a new company as well as its longest-serving workers. How an injury rate is built is in No. 87.",
        "Bena et al. (2013): shkallë për 100 vjet-punonjës, pa përshtatje; përqindjet janë rreziqe relative të përshtatura, 1,41 dhe 1,22. Gratë, zyrat dhe punonjësit e agjencive nuk janë në të dhëna. Autorët vlerësojnë se duhet të paktën një vit për ta njohur një kompani të re sa punonjësit më të vjetër. Si ndërtohet një shkallë lëndimesh është te Nr. 87.",
        "Bena et al. (2013): Raten je 100 Personenjahre, unbereinigt; die Prozentwerte sind bereinigte relative Risiken von 1,41 und 1,22. Frauen, Büro- und Zeitarbeitskräfte fehlen in den Daten. Nach Einschätzung der Autoren dauert es mindestens ein Jahr, einen Betrieb so gut zu kennen wie die Dienstältesten. Unfallraten erklärt Nr. 87."),
      source: ["newatwork-bena-2013"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Before the", "Para ditës", "Vor dem"), x("first day", "së parë", "ersten Tag")],
      lead: x(
        "For people under 18, European law does not leave the start to chance. Directive 94/33/EC gives lack of experience and not seeing danger as reasons for protection, and it puts the employer’s work before the young person’s.",
        "Për të rinjtë nën 18 vjeç, ligji evropian nuk ia lë fillimin rastësisë. Direktiva 94/33/KE i përmend mungesën e përvojës dhe mosnjohjen e rrezikut si arsye për mbrojtje, dhe e vë punën e punëdhënësit përpara punës së të riut.",
        "Bei Menschen unter 18 überlässt das europäische Recht den Anfang nicht dem Zufall. Die Richtlinie 94/33/EG nennt fehlende Erfahrung und fehlendes Gefahrenbewusstsein als Schutzgründe und stellt die Arbeit des Arbeitgebers vor die des Jugendlichen."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Assess first", "Vlerëso më parë", "Zuerst beurteilen"), p: x("hazards of the workplace, tools and tasks, before they begin and at every major change", "rreziqet e vendit, mjeteve dhe detyrave, para se të nisë dhe me çdo ndryshim të madh", "Gefahren von Platz, Geräten und Aufgaben, vor Beginn und bei jeder größeren Änderung") },
          { h: x("Rule out", "Përjashto", "Ausschließen"), p: x("work beyond their strength, and accident risks they cannot be expected to recognise", "punë mbi forcën e tyre dhe rreziqe aksidenti që nuk pritet t’i dallojnë", "Arbeit über ihre Kräfte und Unfallgefahren, die sie nicht erkennen können") },
          { h: x("Supervise", "Mbikëqyr", "Beaufsichtigen"), p: x("exceptions only where training needs them, under a competent person", "përjashtime vetëm kur i kërkon formimi, nën një person kompetent", "Ausnahmen nur, wenn die Ausbildung sie braucht, unter fachkundiger Aufsicht") },
          { h: x("Tell them", "Informo", "Unterrichten"), p: x("the possible risks and every measure taken for their safety and health", "rreziqet e mundshme dhe çdo masë për sigurinë dhe shëndetin e tyre", "über mögliche Gefahren und alle Maßnahmen für Sicherheit und Gesundheit") },
          { h: x("Limit the hours", "Kufizo orët", "Zeiten begrenzen"), p: x("8 a day, 40 a week; a 30-minute break when work exceeds four and a half hours", "8 në ditë, 40 në javë; 30 minuta pushim kur puna kalon katër orë e gjysmë", "8 am Tag, 40 in der Woche; 30 Minuten Pause bei mehr als viereinhalb Stunden") },
        ] },
        { type: "p", text: x(
          "For adults who are new, Bena and colleagues recommend something close to it: a first phase with experienced colleagues at their side and simpler, less dangerous tasks. The order is the same: first the place, then the pace.",
          "Për të rriturit që janë fillestarë, Bena dhe kolegët rekomandojnë diçka të afërt: një fazë të parë me kolegë me përvojë pranë dhe detyra më të thjeshta e më pak të rrezikshme. Radha është e njëjtë: së pari vendi, pastaj ritmi.",
          "Für neue Erwachsene empfehlen Bena und ihr Team Ähnliches: eine erste Phase mit erfahrenen Kollegen an der Seite und einfacheren, weniger gefährlichen Aufgaben. Die Reihenfolge ist dieselbe: erst der Ort, dann das Tempo.") },
      ],
      note: x(
        "Directive 94/33/EC, articles 6 to 8 and 12, in the text of 1994; shortened by the editors. It allows exceptions, and national law decides what applies to you, often more strictly. Later amendments were not checked. Bena et al. (2013) for adults. Pay by results for young people is in No. 113. Not legal advice.",
        "Direktiva 94/33/KE, nenet 6 deri 8 dhe 12, në tekstin e vitit 1994; e shkurtuar nga redaksia. Lejon përjashtime, dhe ligji kombëtar vendos çfarë vlen për ty, shpesh më rreptë. Ndryshimet e mëvonshme nuk u kontrolluan. Bena et al. (2013) për të rriturit. Paga me copë për të rinjtë është te Nr. 113. Nuk është këshillë ligjore.",
        "Richtlinie 94/33/EG, Artikel 6 bis 8 und 12, Fassung von 1994; von der Redaktion gekürzt. Sie lässt Ausnahmen zu; was für Sie gilt, regelt nationales Recht, oft strenger. Spätere Änderungen wurden nicht geprüft. Bena et al. (2013) für Erwachsene. Akkordlohn für Jugendliche steht in Nr. 113. Keine Rechtsberatung."),
      source: ["newatwork-dir-94-33", "newatwork-bena-2013"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Young often", "I ri shpesh do", "Jung heißt"), x("means new", "të thotë fillestar", "oft neu")],
      lead: x(
        "Young workers do get hurt more. In the United States, emergency departments treated about 3.2 million work injuries of people aged 15 to 24 between 2012 and 2018. Per hour worked, those aged 18 and 19 had about twice the rate of adults aged 25 to 44.",
        "Të rinjtë vërtet lëndohen më shpesh. Në SHBA, urgjencat trajtuan rreth 3,2 milionë lëndime në punë të njerëzve 15 deri 24 vjeç mes 2012 dhe 2018. Për orë pune, ata 18 dhe 19 vjeç kishin rreth dyfishin e shkallës së të rriturve 25 deri 44 vjeç.",
        "Junge Beschäftigte verletzen sich tatsächlich öfter. In den USA behandelten Notaufnahmen zwischen 2012 und 2018 rund 3,2 Millionen Arbeitsverletzungen von 15- bis 24-Jährigen. Je Arbeitsstunde hatten die 18- und 19-Jährigen etwa die doppelte Rate der 25- bis 44-Jährigen."),
      blocks: [
        { type: "hbars", max: 450, source: ["newatwork-guerin-2020"],
          label: x("Work injuries treated in emergency departments, per 10,000 full-time workers a year, US 2012–2018", "Lëndime në punë të trajtuara në urgjencë, për 10.000 punonjës me kohë të plotë në vit, SHBA 2012–2018", "Arbeitsverletzungen in Notaufnahmen je 10.000 Vollzeitkräfte und Jahr, USA 2012–2018"),
          items: [
            { k: x("15 to 17 years", "15 deri 17 vjeç", "15 bis 17 Jahre"), v: 281, n: x("281", "281", "281") },
            { k: x("18 to 19 years", "18 deri 19 vjeç", "18 bis 19 Jahre"), v: 404, n: x("404", "404", "404"), alert: true },
            { k: x("20 to 24 years", "20 deri 24 vjeç", "20 bis 24 Jahre"), v: 287, n: x("287", "287", "287") },
            { k: x("25 to 44 years", "25 deri 44 vjeç", "25 bis 44 Jahre"), v: 195, n: x("195", "195", "195") },
          ] },
        { type: "p", text: x(
          "But age travels with something else. In Canada in 2017, 41.2% of workers under 25 had been in their job for less than six months; among those aged 60 and over it was 3.2%. And part of the gap, reviews suggest, lies in the jobs young people are given. So “be careful, you are young” misses the point.",
          "Por mosha udhëton bashkë me diçka tjetër. Në Kanada në vitin 2017, 41,2% e punonjësve nën 25 vjeç kishin më pak se gjashtë muaj në punën e tyre; te ata 60 vjeç e lart ishin 3,2%. Dhe një pjesë e dallimit, sipas rishikimeve, qëndron te punët që u jepen të rinjve. Prandaj „ki kujdes, je i ri“ nuk e kap thelbin.",
          "Doch das Alter reist nicht allein. In Kanada waren 2017 von den Beschäftigten unter 25 Jahren 41,2 % seit weniger als sechs Monaten in ihrer Arbeit; bei den über 60-Jährigen waren es 3,2 %. Und ein Teil des Abstands liegt laut Übersichten an den Arbeiten, die Junge bekommen. „Pass auf, du bist jung“ trifft es also nicht.") },
      ],
      note: x(
        "Guerin et al. (2020), table 1: rates per 10,000 full-time workers (2,000 hours a year); only injuries that reached an emergency department. Katende et al. (2024): 608,724 survey participants. The remark on jobs is from two reviews cited by Bena et al. (2013). The two countries were not compared directly. Older workers are in No. 139.",
        "Guerin et al. (2020), tabela 1: shkallë për 10.000 punonjës me kohë të plotë (2.000 orë në vit); vetëm lëndime që arritën në urgjencë. Katende et al. (2024): 608.724 pjesëmarrës në anketë. Vërejtja për punët vjen nga dy rishikime që citojnë Bena et al. (2013). Dy vendet nuk u krahasuan drejtpërdrejt. Punonjësit më të vjetër janë te Nr. 139.",
        "Guerin et al. (2020), Tabelle 1: Raten je 10.000 Vollzeitkräfte (2.000 Stunden im Jahr); nur Verletzungen, die in eine Notaufnahme kamen. Katende et al. (2024): 608.724 Befragte. Der Hinweis auf die Arbeiten stammt aus zwei Übersichten, zitiert bei Bena et al. (2013). Die Länder wurden nicht direkt verglichen. Ältere: Nr. 139."),
      source: ["newatwork-guerin-2020", "newatwork-katende-2024", "newatwork-bena-2013"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("The missing", "Data", "Das fehlende"), x("date", "që mungon", "Datum")],
      lead: x(
        "The pattern in this issue became visible only because someone could put two dates side by side: the day of the injury and the day the person began that job. If your reports hold only the first, five small changes are enough to see your own first month.",
        "Modeli i këtij numri u bë i dukshëm vetëm sepse dikush mund të vinte pranë dy data: ditën e lëndimit dhe ditën kur personi nisi atë punë. Nëse raportet e tua kanë vetëm të parën, mjaftojnë pesë ndryshime të vogla për të parë muajin tënd të parë.",
        "Sichtbar wurde das Muster dieser Ausgabe nur, weil jemand zwei Daten nebeneinanderlegen konnte: den Tag der Verletzung und den Tag, an dem die Person diese Arbeit begann. Steht in Ihren Berichten nur das erste, genügen fünf kleine Änderungen, um den eigenen ersten Monat zu sehen."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Add the start date", "Shto datën e fillimit", "Beginn eintragen"), p: x("in every injury report: since when in this job, not only in the company", "në çdo raport lëndimi: prej kur në këtë punë, jo vetëm në kompani", "in jeden Unfallbericht: seit wann in dieser Arbeit, nicht nur im Betrieb") },
          { h: x("Restart the clock", "Nise orën nga fillimi", "Die Uhr neu starten"), p: x("when someone moves to new tasks; the risk came back there too", "kur dikush kalon në detyra të reja; rreziku u kthye edhe aty", "bei neuen Aufgaben; auch dort kehrte das Risiko zurück") },
          { h: x("Group by time", "Grupo sipas kohës", "Nach Zeit gruppieren"), p: x("first month, to 6 months, to a year, to 2 years, longer", "muaji i parë, deri 6 muaj, deri një vit, deri 2 vjet, më gjatë", "erster Monat, bis 6 Monate, bis ein Jahr, bis 2 Jahre, länger") },
          { h: x("Divide by hours", "Pjesëto me orët", "Durch Stunden teilen"), p: x("hours worked in each group; without them a busy hiring month looks dangerous", "orët e punuara në çdo grup; pa to një muaj me shumë punësime duket i rrezikshëm", "Arbeitsstunden je Gruppe; sonst wirkt ein Monat mit vielen Neuen gefährlich") },
          { h: x("Count first aid", "Numëro ndihmën e parë", "Erste Hilfe mitzählen"), p: x("in the US plants 72% of recorded injuries needed nothing more", "në fabrikat amerikane 72% e lëndimeve të regjistruara nuk kërkuan më shumë", "in den US-Werken brauchten 72 % der erfassten Verletzungen nicht mehr") },
        ] },
        { type: "callout", reading: true, text: x(
          "In a small team, one month proves nothing. Read a year together, and read every single report of a first month.",
          "Në një ekip të vogël, një muaj nuk provon asgjë. Lexo një vit bashkë, dhe lexo çdo raport nga një muaj i parë.",
          "In einem kleinen Team beweist ein Monat nichts. Lesen Sie ein Jahr zusammen, und jeden Bericht aus einem ersten Monat einzeln.") },
      ],
      note: x(
        "The list is the editors’ proposal. The time groups follow Bena et al. (2013), with the first month added; the restarted clock and the share of first aid come from Kubo et al. (2013), table 2. A tidy count can also fall because people stop reporting, and new workers may be the first to stay silent.",
        "Lista është propozim i redaksisë. Grupet e kohës ndjekin Bena et al. (2013), me muajin e parë të shtuar; ora që nis nga fillimi dhe pjesa e ndihmës së parë vijnë nga Kubo et al. (2013), tabela 2. Një numër i bukur mund të bjerë edhe sepse njerëzit nuk raportojnë më, dhe fillestarët mund të jenë të parët që heshtin.",
        "Die Liste ist ein Vorschlag der Redaktion. Die Zeitgruppen folgen Bena et al. (2013), ergänzt um den ersten Monat; die neu gestartete Uhr und der Anteil der Ersten Hilfe stammen aus Kubo et al. (2013), Tabelle 2. Eine Zahl kann auch sinken, weil nicht mehr gemeldet wird, und Neue schweigen vielleicht zuerst."),
      source: ["newatwork-kubo-2013", "newatwork-bena-2013"],
    },
    {
      id: "tool",
      tool: "/tools/skills-matrix/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("A plan for the", "Një plan për", "Ein Plan für die"), x("first 30 days", "30 ditët e para", "ersten 30 Tage")],
      lead: x(
        "Skills Matrix rates each person on each task from 0, not trained, to 4, can train others. It shows who is below the minimum a task asks for and pairs trainers with trainees. Enter new people on day one, with zeros. Then fill in this card with them; it sets what they may do alone, and when.",
        "Skills Matrix vlerëson çdo person për çdo detyrë nga 0, i patrajnuar, deri te 4, mund të trajnojë të tjerët. Tregon kush është nën minimumin që kërkon detyra dhe çifton trajnerë me nxënës. Futi të rinjtë ditën e parë, me zero. Pastaj plotësoje këtë kartë bashkë me ta; ajo cakton çfarë bëjnë vetëm dhe kur.",
        "Skills Matrix bewertet jede Person je Aufgabe von 0, nicht geschult, bis 4, kann andere schulen. Es zeigt, wer unter dem Minimum einer Aufgabe liegt, und paart Schulende mit Lernenden. Tragen Sie Neue am ersten Tag mit Nullen ein. Füllen Sie dann diese Karte gemeinsam aus; sie legt fest, was sie wann allein tun."),
      blocks: [
        { type: "form", items: [
          { h: x("Person and start", "Personi dhe fillimi", "Person und Beginn"), hint: x("new here, new to these tasks, or under 18", "i ri këtu, i ri në këto detyra, ose nën 18 vjeç", "neu hier, neu in diesen Aufgaben oder unter 18") },
          { h: x("Not yet", "Ende jo", "Noch nicht"), hint: x("tasks and machines that are closed to them for now", "detyra dhe makina që tani për tani janë të mbyllura për të", "Aufgaben und Maschinen, die vorerst tabu sind") },
          { h: x("Only with someone", "Vetëm me dikë", "Nur zu zweit"), hint: x("which tasks, with whom, on which shift", "cilat detyra, me kë, në cilin turn", "welche Aufgaben, mit wem, in welcher Schicht") },
          { h: x("Alone from", "Vetëm prej", "Allein ab"), hint: x("task, date, and who watched it done and signed", "detyra, data dhe kush e pa të kryer dhe firmosi", "Aufgabe, Datum, wer zugesehen und unterschrieben hat") },
          { h: x("Three talks", "Tri biseda", "Drei Gespräche"), hint: x("day 1, day 7, day 30: what surprised you, what nearly went wrong?", "dita 1, 7, 30: çfarë të habiti, çfarë gati shkoi keq?", "Tag 1, 7, 30: Was hat überrascht, was wäre fast schiefgegangen?") },
          { h: x("When the job changes", "Kur ndryshon puna", "Wenn die Arbeit wechselt"), hint: x("new tasks, new card, from the start", "detyra të reja, kartë e re, nga fillimi", "neue Aufgaben, neue Karte, von vorn") },
        ] },
      ],
      note: x(
        "The card is the editors’ proposal, drawn from Bena et al. (2013), Kubo et al. (2013) and Directive 94/33/EC; it has not been tested, and the 30 days are our choice: the studies see higher risk for a year and longer. Skills Matrix does not assess hazards; the tool Risk Assessment does. Not legal advice.",
        "Karta është propozim i redaksisë, i nxjerrë nga Bena et al. (2013), Kubo et al. (2013) dhe Direktiva 94/33/KE; nuk është provuar, dhe 30 ditët janë zgjedhja jonë: studimet shohin rrezik më të lartë për një vit e më gjatë. Skills Matrix nuk vlerëson rreziqe; këtë e bën mjeti Risk Assessment. Nuk është këshillë ligjore.",
        "Die Karte ist ein Vorschlag der Redaktion, abgeleitet aus Bena et al. (2013), Kubo et al. (2013) und der Richtlinie 94/33/EG; sie ist nicht geprüft, und die 30 Tage sind unsere Wahl: Die Studien sehen ein Jahr und länger ein höheres Risiko. Skills Matrix beurteilt keine Gefahren; das tut Risk Assessment. Keine Rechtsberatung."),
      source: ["newatwork-bena-2013", "newatwork-kubo-2013", "newatwork-dir-94-33"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
