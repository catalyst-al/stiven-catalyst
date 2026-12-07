// Management Review, No. 124: Knowing what colleagues earn, pay transparency: what happened when University of
// California staff learned their colleagues' pay, what laws allowing talk about pay did to wages in US states, why
// visible pay can hold pay down, and what Directive (EU) 2023/970 requires. Block: People. Facts and their sources:
// docs/revista/management-review-nr-124.md. Read in full: Card, Mas, Moretti & Saez (NBER Working Paper 16396, 2010,
// revised 2011; the AER version of 2012 was not read), Cullen & Pakzad-Hurson (NBER Working Paper 28903, 2021, revised
// 2022; the published version was not read), Directive (EU) 2023/970 (the Official Journal text), §§ 1–3 and 10–22 of the
// Entgelttransparenzgesetz and the German government's answer of 8 July 2026 (Bundestag printed paper 21/7026).
// Fairness of outcome and process is No. 70, pay set against co-workers' average No. 113: not repeated.
import { x, pc } from "../common.js";

// A share with one decimal: "9.9%", "9,9%", "9,9 %".
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);
// A fall with one decimal: "−2.2%", "−2,2%", "−2,2 %".
const fall = (n) => x(`−${n}%`, `−${n.replace(".", ",")}%`, `−${n.replace(".", ",")} %`);

export default {
  number: 124,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Knowing what", "Të dish sa", "Wissen, was"), x("colleagues earn", "fitojnë kolegët", "Kollegen verdienen")],
  sub: x(
    "University staff who were shown a salary website, US states that protected the right to talk about pay, why visible pay can hold wages down, a placebo email, what the EU pay transparency directive requires, and a card for the criteria behind pay.",
    "Punonjës universiteti të cilëve iu tregua një faqe me paga, shtete amerikane që mbrojtën të drejtën për të folur për pagën, pse paga e dukshme mund t'i mbajë pagat poshtë, një email placebo, çfarë kërkon direktiva e BE-së për transparencën e pagave, dhe një kartë për kriteret pas pagës.",
    "Hochschulbeschäftigte, denen eine Gehaltswebsite gezeigt wurde, US-Bundesstaaten, die das Recht schützten, über Lohn zu sprechen, warum sichtbarer Lohn Löhne drücken kann, eine Placebo-E-Mail, was die EU-Entgelttransparenzrichtlinie verlangt, und eine Karte für die Kriterien hinter dem Lohn."),
  seo: x(
    "Pay transparency: what peer salaries did to job satisfaction, why visible pay can lower wages, the EU pay transparency directive, and a pay criteria card.",
    "Transparenca e pagave: çfarë bënë pagat e kolegëve me kënaqësinë, pse paga e dukshme mund t'i ulë pagat, direktiva e BE-së, dhe një kartë kriteresh.",
    "Lohntransparenz: was Kollegengehälter mit der Zufriedenheit machten, warum sichtbarer Lohn Löhne senken kann, die EU-Richtlinie und eine Kriterienkarte."),
  feature: x(
    "When University of California staff were told about a website listing everyone's salary, those paid below the middle of their department grew less satisfied, and those above it grew no happier. Issue 124 shows why wages in US states that protected talk about pay fell by about 2%, how an employer gains when every raise is visible, what a placebo email ruled out, what the EU directive requires, and ends with a card for the criteria behind pay.",
    "Kur punonjësve të University of California iu tregua një faqe që listonte pagën e secilit, ata që paguheshin nën mesin e departamentit u bënë më pak të kënaqur, dhe ata mbi të nuk u bënë më të lumtur. Numri 124 tregon pse pagat në shtetet amerikane që mbrojtën bisedën për pagën ranë rreth 2%, si fiton punëdhënësi kur çdo rritje shihet nga të gjithë, çfarë përjashtoi një email placebo, çfarë kërkon direktiva e BE-së, dhe mbyllet me një kartë për kriteret pas pagës.",
    "Als Beschäftigte der University of California von einer Website mit allen Gehältern erfuhren, wurden die unter der Mitte ihrer Abteilung unzufriedener, die darüber nicht glücklicher. Ausgabe 124 zeigt, warum die Löhne in US-Bundesstaaten, die das Gespräch über Lohn schützten, um etwa 2 % sanken, was ein Arbeitgeber gewinnt, wenn jede Erhöhung sichtbar ist, was eine Placebo-E-Mail ausschloss, was die EU-Richtlinie verlangt, und endet mit einer Karte für die Kriterien hinter dem Lohn."),
  figure: { n: x("−2%", "−2%", "−2 %"), by: "Cullen & Pakzad-Hurson, 2021", t: x(
    "wages of private-sector employees after US states protected the right to discuss pay, against states that had not yet, laws of 2004–2016.",
    "pagat e punonjësve të sektorit privat pasi shtetet amerikane mbrojtën të drejtën për të folur për pagën, kundrejt shteteve që s'e kishin bërë ende, ligje të 2004–2016.",
    "Löhne privat Beschäftigter, nachdem US-Bundesstaaten das Recht schützten, über Lohn zu sprechen, gegenüber Staaten, die es noch nicht taten, Gesetze von 2004–2016.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The salary website", "Faqja me pagat", "Die Gehaltswebsite") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The placebo email", "Emaili placebo", "Die Placebo-E-Mail") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The pay criteria card", "Karta e kritereve të pagës", "Die Karte der Lohnkriterien") },
  ],
  sources: ["paytransp-card-2010", "paytransp-cullen-2021", "paytransp-directive-2023", "paytransp-entgtranspg", "paytransp-bundestag-2026"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "In many firms, pay is the one number everyone wonders about and nobody says aloud. EU law is now changing that: workers gain the right to ask what others in the same work earn on average, by sex. This issue is about what visible pay does to people and to pay itself.",
        "Në shumë firma, paga është numri që e mendojnë të gjithë dhe nuk e thotë askush me zë. Ligji i BE-së po e ndryshon këtë: punonjësit fitojnë të drejtën të pyesin sa fitojnë mesatarisht të tjerët në të njëjtën punë, sipas gjinisë. Ky numër flet për atë që i bën paga e dukshme njerëzve dhe vetë pagës.",
        "In vielen Firmen ist der Lohn die Zahl, über die alle nachdenken und die niemand laut sagt. Das EU-Recht ändert das: Beschäftigte erhalten das Recht zu erfahren, was andere in gleicher Arbeit im Schnitt verdienen, nach Geschlecht. Diese Ausgabe handelt davon, was sichtbarer Lohn mit Menschen und mit dem Lohn selbst macht."),
      body: x(
        "University staff who saw their colleagues' pay grew less satisfied if they were below the middle, and no happier if they were above it. In US states that protected talk about pay, wages fell by about 2%. A model explains why, and a placebo email shows the first result was real. The EU directive's duties and a card for pay criteria close the issue.",
        "Punonjësit e universitetit që panë pagat e kolegëve u bënë më pak të kënaqur nëse ishin nën mes, dhe jo më të lumtur nëse ishin mbi të. Në shtetet amerikane që mbrojtën bisedën për pagën, pagat ranë rreth 2%. Një model shpjegon pse, dhe një email placebo tregon se rezultati i parë ishte i vërtetë. Detyrimet e direktivës së BE-së dhe një kartë për kriteret e pagës e mbyllin numrin.",
        "Hochschulbeschäftigte, die die Gehälter ihrer Kollegen sahen, wurden unzufriedener, wenn sie unter der Mitte lagen, und nicht glücklicher, wenn darüber. In US-Bundesstaaten, die das Gespräch über Lohn schützten, sanken die Löhne um etwa 2 %. Ein Modell erklärt warum, eine Placebo-E-Mail zeigt, dass das erste Ergebnis echt war. Die Pflichten der EU-Richtlinie und eine Karte für Lohnkriterien schließen die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The salary", "Faqja", "Die Gehalts-"), x("website", "me pagat", "website")],
      lead: x(
        "In March 2008, a California newspaper put online a searchable list of the pay of every state employee, University of California staff included. In 2008 and 2009, David Card, Alexandre Mas, Enrico Moretti and Emmanuel Saez emailed a random part of the staff at three campuses to say the site existed. Days later they surveyed everyone.",
        "Në mars 2008, një gazetë kaliforniane vuri në internet një listë të kërkueshme me pagën e çdo punonjësi shtetëror, përfshirë stafin e University of California. Më 2008 dhe 2009, David Card, Alexandre Mas, Enrico Moretti dhe Emmanuel Saez i dërguan email një pjese të rastësishme të stafit në tri kampuse për t'u thënë se faqja ekzistonte. Pak ditë më vonë i anketuan të gjithë.",
        "Im März 2008 stellte eine kalifornische Zeitung eine durchsuchbare Liste mit dem Gehalt aller Staatsbediensteten ins Netz, auch der University of California. 2008 und 2009 schrieben David Card, Alexandre Mas, Enrico Moretti und Emmanuel Saez einem zufälligen Teil der Beschäftigten an drei Standorten, dass es die Seite gab. Tage später befragten sie alle."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("19% → 48%", "19% → 48%", "19 % → 48 %"), t: x("of staff used the salary site: without the email, and with it", "e stafit e përdorën faqen me pagat: pa emailin, dhe me të", "der Beschäftigten nutzten die Gehaltsseite: ohne die E-Mail und mit ihr") },
          { n: pc(87), t: x("of the new users looked up colleagues in their own department, at one campus", "e përdoruesve të rinj kërkuan kolegë të departamentit të vet, në një kampus", "der neuen Nutzer sahen Kollegen der eigenen Abteilung nach, an einem Standort") },
        ] },
        { type: "p", text: x(
          "The answers of 6,411 people were matched with pay records. Those paid below the median of their department and job group reported less satisfaction with pay and job after the email, and said more often they would look for a new job. Those above the median reported no change.",
          "Përgjigjet e 6.411 vetëve u lidhën me regjistrat e pagave. Ata që paguheshin nën medianën e departamentit dhe të grupit të punës raportuan më pak kënaqësi me pagën dhe punën pas emailit, dhe thanë më shpesh se do të kërkonin punë tjetër. Ata mbi medianë nuk raportuan asnjë ndryshim.",
          "Die Antworten von 6.411 Personen wurden mit Gehaltsdaten verknüpft. Wer unter dem Median seiner Abteilung und Berufsgruppe lag, berichtete nach der E-Mail weniger Zufriedenheit mit Lohn und Arbeit und sagte öfter, er werde eine neue Stelle suchen. Wer darüber lag, berichtete keine Änderung.") },
        { type: "callout", reading: true, text: x(
          "Learning you earn less than the middle hurt. Learning you earn more did not help.",
          "Të mësoje se fiton më pak se mesi dhimbte. Të mësoje se fiton më shumë nuk ndihmonte.",
          "Zu erfahren, dass man unter der Mitte verdient, schmerzte. Zu erfahren, dass man darüber liegt, half nicht.") },
      ],
      note: x(
        "Card, Mas, Moretti & Saez, NBER Working Paper 16396 (2010, revised 2011); the 2012 journal version was not read. Peers: same department, staff or faculty. About 20% answered the survey; satisfaction and job search are self-reported.",
        "Card, Mas, Moretti & Saez, NBER Working Paper 16396 (2010, rishikuar 2011); versioni i revistës i 2012-s nuk u lexua. Kolegët: i njëjti departament, staf ose pedagogë. Rreth 20% iu përgjigjën anketës; kënaqësia dhe kërkimi i punës janë të vetëraportuara.",
        "Card, Mas, Moretti & Saez, NBER Working Paper 16396 (2010, überarbeitet 2011); die Zeitschriftenfassung von 2012 wurde nicht gelesen. Vergleichsgruppe: gleiche Abteilung, Personal oder Lehrende. Etwa 20 % beantworteten die Umfrage; Zufriedenheit und Jobsuche sind selbst berichtet."),
      source: ["paytransp-card-2010"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("When asking", "Kur pyetja", "Wenn Fragen"), x("is protected", "mbrohet", "geschützt ist")],
      lead: x(
        "Between 2004 and 2016, 13 US states passed laws that penalise employers who punish workers for disclosing their pay or asking about a colleague's. Zoe Cullen and Bobak Pakzad-Hurson followed private-sector wages in the national household survey, against states that had not yet passed such a law.",
        "Mes 2004 dhe 2016, 13 shtete amerikane miratuan ligje që vënë gjoba ose dëmshpërblime për punëdhënësit që i ndëshkojnë punonjësit kur tregojnë pagën e tyre ose pyesin për atë të një kolegu. Zoe Cullen dhe Bobak Pakzad-Hurson ndoqën pagat e sektorit privat në anketën kombëtare të familjeve, kundrejt shteteve që nuk e kishin miratuar ende një ligj të tillë.",
        "Zwischen 2004 und 2016 erließen 13 US-Bundesstaaten Gesetze, die Arbeitgeber bestrafen, wenn sie Beschäftigte dafür maßregeln, dass sie ihren Lohn offenlegen oder nach dem eines Kollegen fragen. Zoe Cullen und Bobak Pakzad-Hurson verfolgten die Löhne im Privatsektor in der nationalen Haushaltsbefragung, gegenüber Staaten ohne solches Gesetz."),
      blocks: [
        { type: "hbars", max: 4, source: ["paytransp-cullen-2021"],
          label: x("Change in private-sector wages after the law, against states without it, % (2000–2016 data)", "Ndryshimi i pagave në sektorin privat pas ligjit, kundrejt shteteve pa të, % (të dhëna 2000–2016)", "Veränderung der Löhne im Privatsektor nach dem Gesetz, gegenüber Staaten ohne, % (Daten 2000–2016)"),
          items: [
            { k: x("One year after", "Një vit pas", "Ein Jahr danach"), v: 2.2, n: fall("2.2") },
            { k: x("Three years after", "Tre vjet pas", "Drei Jahre danach"), v: 2.7, n: fall("2.7") },
            { k: x("Workers with a 4-year degree", "Punonjës me diplomë 4-vjeçare", "Beschäftigte mit 4-jährigem Abschluss"), v: 3.2, n: fall("3.2"), alert: true },
            { k: x("Jobs with little union cover", "Punë me pak mbulim sindikal", "Berufe mit wenig Gewerkschaft"), v: 2.5, n: fall("2.5") },
          ] },
        { type: "p", text: x(
          "In states with such a law, the share of private-sector staff who said their employer banned talk about pay fell from 33.2% in 2010 to 9.9% in 2017–18; elsewhere from 24.2% to 18.6%. Private employment rose by 0.5%. For workers without a degree, and in heavily unionised jobs, the fall in wages was negligible.",
          "Në shtetet me një ligj të tillë, pjesa e punonjësve privatë që thanë se punëdhënësi ua ndalonte bisedën për pagën ra nga 33,2% më 2010 në 9,9% më 2017–18; në të tjerat nga 24,2% në 18,6%. Punësimi privat u rrit 0,5%. Për punonjësit pa diplomë, dhe në punët me shumë anëtarë sindikate, rënia e pagave ishte e papërfillshme.",
          "In Staaten mit solchem Gesetz sank der Anteil der privat Beschäftigten, deren Arbeitgeber Gespräche über Lohn verbot, von 33,2 % im Jahr 2010 auf 9,9 % 2017–18; anderswo von 24,2 % auf 18,6 %. Die private Beschäftigung stieg um 0,5 %. Bei Beschäftigten ohne Abschluss und in stark gewerkschaftlichen Berufen sanken die Löhne kaum.") },
        { type: "callout", reading: true, text: x(
          "Pay that can be seen can be compared. It can also be held down for everyone at once.",
          "Paga që shihet mund të krahasohet. Mund edhe të mbahet poshtë për të gjithë njëherësh.",
          "Lohn, den man sieht, lässt sich vergleichen. Er lässt sich auch für alle zugleich niedrig halten.") },
      ],
      note: x(
        "Cullen & Pakzad-Hurson, NBER Working Paper 28903 (2021, revised 2022): event study with American Community Survey data; the fall is relative to other states, not a cut in pay slips. Over the whole period after the law, −1.8%. The published version was not read.",
        "Cullen & Pakzad-Hurson, NBER Working Paper 28903 (2021, rishikuar 2022): studim ngjarjeje me të dhënat e American Community Survey; rënia është relative ndaj shteteve të tjera, jo ulje në fletëpagesë. Për gjithë periudhën pas ligjit, −1,8%. Versioni i botuar nuk u lexua.",
        "Cullen & Pakzad-Hurson, NBER Working Paper 28903 (2021, überarbeitet 2022): Ereignisstudie mit Daten des American Community Survey; der Rückgang ist relativ zu anderen Staaten, keine Kürzung auf der Lohnabrechnung. Über die ganze Zeit nach dem Gesetz −1,8 %. Die veröffentlichte Fassung wurde nicht gelesen."),
      source: ["paytransp-cullen-2021"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Two effects", "Dy efektet", "Zwei Wirkungen"), x("of visible pay", "e pagës së dukshme", "sichtbaren Lohns")],
      lead: x(
        "The usual story has one effect: workers who see higher pay ask for it. Cullen and Pakzad-Hurson add the employer's side and the effect on first offers. Set side by side with nine studies from five countries, the parts fit together:",
        "Rrëfimi i zakonshëm ka një efekt: punonjësit që shohin paga më të larta i kërkojnë. Cullen dhe Pakzad-Hurson shtojnë anën e punëdhënësit dhe efektin te kërkesat e para. Vënë krah nëntë studimeve nga pesë vende, pjesët përputhen:",
        "Die übliche Geschichte kennt eine Wirkung: Wer höheren Lohn sieht, verlangt ihn. Cullen und Pakzad-Hurson ergänzen die Seite des Arbeitgebers und die Wirkung auf erste Forderungen. Neben neun Studien aus fünf Ländern gelegt, passen die Teile zusammen:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("The direct effect", "Efekti i drejtpërdrejtë", "Die direkte Wirkung"), p: x("a worker who learns a peer earns more asks to renegotiate", "punonjësi që mëson se një koleg fiton më shumë kërkon rinegocim", "wer erfährt, dass ein Kollege mehr verdient, will nachverhandeln") },
          { h: x("The employer's answer", "Përgjigjja e punëdhënësit", "Die Antwort des Arbeitgebers"), p: x("“a raise for you is a raise for all” becomes credible, so high demands are refused", "“rritja për ty është rritje për të gjithë” bëhet e besueshme, ndaj kërkesat e larta refuzohen", "„eine Erhöhung für dich ist eine für alle“ wird glaubhaft, hohe Forderungen werden abgelehnt") },
          { h: x("Lower first asks", "Kërkesa të para më të ulëta", "Niedrigere Erstforderungen"), p: x("expecting to learn and renegotiate later, workers ask for less to be hired", "duke pritur të mësojnë e të rinegociojnë më vonë, punonjësit kërkojnë më pak për t'u punësuar", "wer später erfahren und nachverhandeln will, fordert weniger, um eingestellt zu werden") },
          { h: x("Narrower gaps", "Dallime më të ngushta", "Engere Abstände"), p: x("in six of nine studies, men's wages fell more than women's within the firm", "në gjashtë nga nëntë studime, pagat e burrave ranë më shumë se të grave brenda firmës", "in sechs von neun Studien sanken Männerlöhne in der Firma stärker als Frauenlöhne") },
          { h: x("Pay set collectively", "Paga e vendosur kolektivisht", "Kollektiv gesetzter Lohn"), p: x("little change where agreements cover most workers; 10 points less coverage, 0.18 points lower wages", "pak ndryshim aty ku marrëveshjet mbulojnë shumicën; 10 pikë më pak mbulim, 0,18 pikë paga më të ulëta", "wenig Änderung, wo Tarife die meisten erfassen; 10 Punkte weniger Abdeckung, 0,18 Punkte niedrigere Löhne") },
        ] },
        { type: "callout", reading: true, text: x(
          "Transparency moves bargaining power. Where pay is already set in the open, there is less left to move.",
          "Transparenca e zhvendos fuqinë negociuese. Aty ku paga vendoset tashmë hapur, ka më pak për të zhvendosur.",
          "Transparenz verschiebt Verhandlungsmacht. Wo Lohn schon offen festgelegt wird, bleibt weniger zu verschieben.") },
      ],
      note: x(
        "Cullen & Pakzad-Hurson (2021): a bargaining model and a meta-regression of nine studies of transparency mandates in five countries; the 0.18 points are for men's wages. The row names are the editors' grouping. Fair pay and fair process are in No. 70.",
        "Cullen & Pakzad-Hurson (2021): një model negocimi dhe një meta-regresion i nëntë studimeve për detyrimet e transparencës në pesë vende; 0,18 pikët janë për pagat e burrave. Emrat e rreshtave janë grupim i redaksisë. Paga e drejtë dhe procesi i drejtë janë te Nr. 70.",
        "Cullen & Pakzad-Hurson (2021): ein Verhandlungsmodell und eine Metaregression von neun Studien zu Transparenzpflichten in fünf Ländern; die 0,18 Punkte gelten für Männerlöhne. Die Zeilennamen sind eine Gliederung der Redaktion. Gerechter Lohn und faires Verfahren stehen in Nr. 70."),
      source: ["paytransp-cullen-2021"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The placebo", "Emaili", "Die Placebo-"), x("email", "placebo", "E-Mail")],
      lead: x(
        "Could the email itself, a note from economists about pay inequality, have soured the mood? At one campus, a random group of 503 people got a near-identical email about a different site, listing only the pay of top administrators. It worked as a placebo.",
        "A mund ta kishte prishur disponimin vetë emaili, një shënim nga ekonomistë për pabarazinë në paga? Në një kampus, një grup i rastësishëm prej 503 vetësh mori një email pothuajse të njëjtë për një faqe tjetër, që listonte vetëm pagat e drejtuesve të lartë. Ai shërbeu si placebo.",
        "Konnte schon die E-Mail, eine Nachricht von Ökonomen über Lohnungleichheit, die Stimmung trüben? An einem Standort bekam eine Zufallsgruppe von 503 Personen eine fast gleiche E-Mail über eine andere Seite, die nur die Gehälter der Spitzenverwaltung zeigte. Sie diente als Placebo."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("$5,500–22,000", "5.500–22.000 $", "5.500–22.000 $"), t: x("extra income that would lift satisfaction as much as being $10,000 closer to the median, the authors estimate", "të ardhura shtesë që do ta ngrinin kënaqësinë sa të qenit 10.000 dollarë më afër medianës, sipas vlerësimit të autorëve", "Mehreinkommen, das die Zufriedenheit so stark höbe wie 10.000 $ näher am Median, schätzen die Autoren") },
          { n: x("3 → 10 days", "3 → 10 ditë", "3 → 10 Tage"), t: x("the effects were stronger when the survey came 10 days after the email than 3", "efektet ishin më të forta kur anketa erdhi 10 ditë pas emailit se sa pas 3", "die Effekte waren stärker, wenn die Umfrage 10 statt 3 Tage nach der E-Mail kam") },
        ] },
        { type: "p", text: x(
          "Among people below the median, the placebo changed nothing. The fall in satisfaction followed a person's rank in the department more than the size of the gap. Faculty compared themselves with the whole campus, staff with their department. Two to three years later, those told were no more likely to have left; a recession and the site's spread weaken that test.",
          "Te njerëzit nën medianë, placebo nuk ndryshoi asgjë. Rënia e kënaqësisë ndoqi më shumë renditjen e njeriut në departament se madhësinë e dallimit. Pedagogët e krahasonin veten me gjithë kampusin, stafi me departamentin. Dy deri në tre vjet më vonë, ata që u njoftuan nuk ishin larguar më shpesh; një recesion dhe përhapja e faqes e dobësojnë këtë provë.",
          "Bei Personen unter dem Median änderte das Placebo nichts. Der Rückgang der Zufriedenheit folgte eher dem Rang in der Abteilung als der Größe des Abstands. Lehrende verglichen sich mit dem ganzen Standort, das Personal mit der Abteilung. Zwei bis drei Jahre später waren Informierte nicht öfter gegangen; eine Rezession und die Verbreitung der Seite schwächen diesen Test.") },
        { type: "callout", reading: true, text: x(
          "People compare with those nearest to them. Pay is judged in the department, not in the annual report.",
          "Njerëzit krahasohen me ata që kanë më pranë. Paga gjykohet në departament, jo në raportin vjetor.",
          "Menschen vergleichen sich mit den Nächsten. Lohn wird in der Abteilung beurteilt, nicht im Jahresbericht.") },
      ],
      note: x(
        "Card et al. (2010, revised 2011): placebo at one campus only; the income range depends on how many people read the site because of the email. Leaving measured from staff directories in March 2011. Pay set against co-workers' average is in No. 113.",
        "Card et al. (2010, rishikuar 2011): placebo vetëm në një kampus; diapazoni i të ardhurave varet nga sa njerëz e lexuan faqen për shkak të emailit. Largimet u matën nga listat e stafit në mars 2011. Paga e vënë kundrejt mesatares së kolegëve është te Nr. 113.",
        "Card et al. (2010, überarbeitet 2011): Placebo nur an einem Standort; die Einkommensspanne hängt davon ab, wie viele die Seite wegen der E-Mail lasen. Abgänge gemessen an Personalverzeichnissen vom März 2011. Lohn gegen den Schnitt der Kollegen steht in Nr. 113."),
      source: ["paytransp-card-2010"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("What EU law", "Çfarë kërkon tani", "Was das EU-Recht"), x("now requires", "ligji i BE-së", "jetzt verlangt")],
      lead: x(
        "Directive (EU) 2023/970 applies to public and private employers and aims at equal pay for women and men. Member States had to bring it into national law by 7 June 2026. Its main duties for employers:",
        "Direktiva (BE) 2023/970 vlen për punëdhënësit publikë dhe privatë dhe synon pagë të barabartë për gratë dhe burrat. Shtetet anëtare duhej ta kthenin në ligj kombëtar deri më 7 qershor 2026. Detyrimet kryesore për punëdhënësit:",
        "Die Richtlinie (EU) 2023/970 gilt für öffentliche und private Arbeitgeber und zielt auf gleichen Lohn für Frauen und Männer. Die Mitgliedstaaten mussten sie bis 7. Juni 2026 umsetzen. Ihre Hauptpflichten für Arbeitgeber:"),
      blocks: [
        { type: "steps", items: [
          { h: x("Before hiring", "Para punësimit", "Vor der Einstellung"), p: x("the starting pay or its range, in the ad or before the interview; no questions on past pay", "paga fillestare ose diapazoni i saj, në njoftim ose para intervistës; asnjë pyetje për pagën e mëparshme", "Einstiegslohn oder Spanne, in der Anzeige oder vor dem Gespräch; keine Frage nach dem bisherigen Lohn") },
          { h: x("Open criteria", "Kritere të hapura", "Offene Kriterien"), p: x("how pay, pay levels and progression are set, objective and gender-neutral", "si caktohen paga, nivelet dhe ngritja, objektive dhe neutrale ndaj gjinisë", "wie Lohn, Lohnhöhe und Entwicklung festgelegt werden, objektiv und geschlechtsneutral") },
          { h: x("A right to ask", "E drejta për të pyetur", "Ein Recht auf Auskunft"), p: x("own pay and the average by sex for equal work, in writing within two months", "paga e vet dhe mesatarja sipas gjinisë për punë të barabartë, me shkrim brenda dy muajve", "eigener Lohn und Schnitt nach Geschlecht für gleichwertige Arbeit, schriftlich binnen zwei Monaten") },
          { h: x("No secrecy clauses", "Pa klauzola fshehtësie", "Keine Schweigeklauseln"), p: x("workers may disclose their pay to enforce equal pay", "punonjësit mund ta tregojnë pagën për të mbrojtur pagën e barabartë", "Beschäftigte dürfen ihren Lohn offenlegen, um gleichen Lohn durchzusetzen") },
          { h: x("Gap reports", "Raporte për dallimin", "Berichte zur Lücke"), p: x("250+ staff yearly from June 2027, 100–249 every three years; a 5% gap unexplained and unfixed in six months means a joint review", "250+ punonjës çdo vit nga qershori 2027, 100–249 çdo tre vjet; një dallim 5% i pashpjeguar dhe i pandrequr në gjashtë muaj sjell një vlerësim të përbashkët", "ab 250 jährlich ab Juni 2027, 100–249 alle drei Jahre; eine Lücke von 5 %, binnen sechs Monaten weder begründet noch behoben, führt zur gemeinsamen Prüfung") },
        ] },
        { type: "p", text: x(
          "In Germany, the Pay Transparency Act of 2017 gives a right to information only in workplaces of more than 200, answered as the median pay of the other sex, and not where fewer than six of the other sex do the job. In July 2026 the government said its bill was prepared, some questions still open, and the legislative process yet to begin.",
          "Në Gjermani, ligji i 2017-s për transparencën e pagave jep të drejtë informacioni vetëm në vende pune me mbi 200 vetë, me përgjigje si mediana e pagës së gjinisë tjetër, dhe jo aty ku punën e bëjnë më pak se gjashtë të gjinisë tjetër. Në korrik 2026 qeveria tha se projektligji ishte përgatitur, me disa pyetje ende të hapura, dhe procesi ligjvënës nuk kishte nisur.",
          "In Deutschland gibt das Entgelttransparenzgesetz von 2017 ein Auskunftsrecht nur in Betrieben mit mehr als 200 Beschäftigten, beantwortet als Median des anderen Geschlechts, und nicht, wo weniger als sechs des anderen Geschlechts die Tätigkeit ausüben. Im Juli 2026 erklärte die Regierung, der Entwurf sei vorbereitet, einzelne Fragen noch offen, das Gesetzgebungsverfahren noch nicht eingeleitet.") },
      ],
      note: x(
        "Directive (EU) 2023/970, Articles 2, 5, 6, 7, 9, 10 and 34; 150–249 report from 2027, 100–149 from 2031. EntgTranspG §§ 10–12. Bundestag printed paper 21/7026 (8 July 2026). A summary, not legal advice.",
        "Direktiva (BE) 2023/970, nenet 2, 5, 6, 7, 9, 10 dhe 34; 150–249 raportojnë nga 2027, 100–149 nga 2031. EntgTranspG §§ 10–12. Dokumenti i Bundestag-ut 21/7026 (8 korrik 2026). Përmbledhje, jo këshillë ligjore.",
        "Richtlinie (EU) 2023/970, Artikel 2, 5, 6, 7, 9, 10 und 34; 150–249 berichten ab 2027, 100–149 ab 2031. EntgTranspG §§ 10–12. Bundestagsdrucksache 21/7026 (8. Juli 2026). Eine Zusammenfassung, keine Rechtsberatung."),
      source: ["paytransp-directive-2023", "paytransp-entgtranspg", "paytransp-bundestag-2026"],
    },
    {
      id: "tool", tool: "/tools/skills-matrix/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The pay", "Karta e kritereve", "Die Karte der"), x("criteria card", "të pagës", "Lohnkriterien")],
      lead: x(
        "One card per group doing the same work or work of equal value. The Skills Matrix holds no pay: it records, for each task, five levels from not trained to can train. Where pay steps follow skill, it is the written record behind one of the four criteria the directive names.",
        "Një kartë për çdo grup që bën të njëjtën punë ose punë me vlerë të barabartë. Mjeti Skills Matrix nuk mban paga: regjistron për çdo detyrë pesë nivele, nga i patrajnuar deri te ai që mund të trajnojë. Aty ku shkallët e pagës ndjekin aftësinë, ai është regjistri i shkruar pas njërit prej katër kritereve që përmend direktiva.",
        "Eine Karte je Gruppe mit gleicher oder gleichwertiger Arbeit. Die Skills Matrix enthält keinen Lohn: Sie erfasst je Aufgabe fünf Stufen, von nicht eingearbeitet bis kann anlernen. Wo Lohnstufen dem Können folgen, ist sie der schriftliche Beleg für eines der vier Kriterien, die die Richtlinie nennt."),
      blocks: [
        { type: "form", items: [
          { h: x("The group", "Grupi", "Die Gruppe"), hint: x("who does the same work or work of equal value", "kush bën të njëjtën punë ose punë me vlerë të barabartë", "wer gleiche oder gleichwertige Arbeit macht") },
          { h: x("The criteria", "Kriteret", "Die Kriterien"), hint: x("skills, effort, responsibility, working conditions, written down", "aftësitë, përpjekja, përgjegjësia, kushtet e punës, të shkruara", "Können, Belastung, Verantwortung, Arbeitsbedingungen, schriftlich") },
          { h: x("The skill record", "Regjistri i aftësive", "Der Könnensnachweis"), hint: x("each person's level per task from the matrix, signed off", "niveli i secilit për detyrë nga matrica, i nënshkruar", "Stufe jeder Person je Aufgabe aus der Matrix, abgezeichnet") },
          { h: x("The range", "Diapazoni", "Die Spanne"), hint: x("starting pay or its range in every vacancy; no question on past pay", "paga fillestare ose diapazoni në çdo vend të lirë; asnjë pyetje për pagën e mëparshme", "Einstiegslohn oder Spanne in jeder Ausschreibung; keine Frage nach früherem Lohn") },
          { h: x("The averages", "Mesataret", "Die Durchschnitte"), hint: x("average pay of women and men in the group; a gap of 5% or more explained or fixed", "paga mesatare e grave dhe burrave në grup; një dallim 5% e lart i shpjeguar ose i ndrequr", "Durchschnittslohn von Frauen und Männern in der Gruppe; eine Lücke ab 5 % begründet oder behoben") },
          { h: x("The answer", "Përgjigjja", "Die Antwort"), hint: x("who answers a request, in writing, within two months", "kush i përgjigjet një kërkese, me shkrim, brenda dy muajve", "wer eine Anfrage beantwortet, schriftlich, binnen zwei Monaten") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Articles 4 to 10 of Directive (EU) 2023/970. It has not been tested and is not legal advice; national law may set other thresholds and deadlines. The four criteria are in Article 4(4).",
        "Karta është propozim i redaksisë, i ndërtuar mbi nenet 4 deri në 10 të Direktivës (BE) 2023/970. Nuk është provuar dhe nuk është këshillë ligjore; ligji kombëtar mund të vendosë kufij dhe afate të tjera. Katër kriteret janë te neni 4(4).",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf die Artikel 4 bis 10 der Richtlinie (EU) 2023/970. Sie ist nicht geprüft und keine Rechtsberatung; nationales Recht kann andere Schwellen und Fristen setzen. Die vier Kriterien stehen in Artikel 4 Absatz 4."),
      source: ["paytransp-directive-2023"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
