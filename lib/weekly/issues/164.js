// Management Review, No. 164: Job insecurity, the fear of losing the job: how many older workers in 16 European countries
// call their job insecure, whether the fear weighs on health as much as having no job, what it threatens beyond income,
// why it does not make people work harder, how to ask about it, and how to put it into the risk assessment. Block: People.
// Facts and their sources: docs/revista/management-review-nr-164.md. Read in full: László et al. (2010, Social Science &
// Medicine), Kim & von dem Knesebeck (2015, BMC Public Health), Virtanen et al. (2013, BMJ) and Sverke et al. (2019,
// IJERPH), all as full text in PubMed Central; § 111 of the Works Constitution Act on gesetze-im-internet.de. Ferrie et al.
// (1995), Vahtera et al. (2004) and Kivimäki et al. (2000) were tried and left out: no readable full text. The definition of
// Greenhalgh & Rosenblatt (1984) appears only as Sverke et al. quote it. Fairness in decisions is No. 70, change No. 23,
// burnout No. 29, mental health No. 75: not repeated.
import { x, pc } from "../common.js";

// "0.14" in English, "0,14" in Albanian and German.
const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
// "16.3%" in English, "16,3%" in Albanian, "16,3 %" in German.
const pcd = (s) => x(`${s}%`, `${s.replace(".", ",")}%`, `${s.replace(".", ",")} %`);

export default {
  number: 164,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Job insecurity:", "Pasiguria në punë:", "Die Angst um"), x("the fear of losing the job", "frika e humbjes së vendit", "den Arbeitsplatz")],
  sub: x(
    "How many older workers in Europe call their job insecure, whether the fear weighs on health like having no job, what it threatens besides income, why it does not make people work harder, how to ask about it, and a card for the risk assessment.",
    "Sa punëtorë të moshuar në Evropë e quajnë vendin e punës të pasigurt, nëse frika rëndon mbi shëndetin si mungesa e punës, çfarë kërcënon përveç të ardhurave, pse nuk i bën njerëzit të punojnë më shumë, si pyetet për të, dhe një kartë për vlerësimin e rrezikut.",
    "Wie viele ältere Beschäftigte in Europa ihren Arbeitsplatz unsicher nennen, ob die Angst die Gesundheit belastet wie Arbeitslosigkeit, was sie außer dem Einkommen bedroht, warum sie nicht fleißiger macht, wie man danach fragt, und eine Karte für die Gefährdungsbeurteilung."),
  seo: x(
    "Job insecurity: shares in 16 European countries, health compared with unemployment, heart disease, performance and safety, and a risk assessment card.",
    "Pasiguria në punë: pjesët në 16 vende evropiane, shëndeti krahasuar me papunësinë, zemra, rezultati dhe siguria, dhe një kartë për vlerësimin e rrezikut.",
    "Angst um den Arbeitsplatz: Anteile in 16 Ländern Europas, Gesundheit im Vergleich zur Arbeitslosigkeit, Herz, Leistung, Sicherheit und eine Karte."),
  feature: x(
    "The fear of losing the job is not only a feeling. Issue 164 shows that between 14% and 42% of workers aged 45 to 70 in 16 European countries called their job insecure, that the fear can weigh on health about as much as unemployment, what it threatens besides income, why it lowers performance and safety rather than raising effort, how to ask about it, and ends with a card for the risk assessment.",
    "Frika e humbjes së vendit nuk është vetëm një ndjenjë. Numri 164 tregon se nga 14% deri në 42% e punëtorëve 45 deri 70 vjeç në 16 vende evropiane e quanin vendin e punës të pasigurt, se frika mund të rëndojë mbi shëndetin afërsisht sa papunësia, çfarë kërcënon përveç të ardhurave, pse e ul rezultatin dhe sigurinë në vend që të rrisë përpjekjen, si pyetet për të, dhe mbyllet me një kartë për vlerësimin e rrezikut.",
    "Die Angst um den Arbeitsplatz ist nicht nur ein Gefühl. Ausgabe 164 zeigt, dass 14 % bis 42 % der 45- bis 70-jährigen Beschäftigten in 16 Ländern Europas ihren Arbeitsplatz unsicher nannten, dass die Angst die Gesundheit etwa so belasten kann wie Arbeitslosigkeit, was sie außer dem Einkommen bedroht, warum sie Leistung und Sicherheit senkt statt den Einsatz zu erhöhen, wie man danach fragt, und endet mit einer Karte für die Gefährdungsbeurteilung."),
  figure: { n: pcd("16.3"), by: "Virtanen et al., 2013", t: x(
    "of up to 174,438 employees in 17 cohort studies in Europe and the US reported that their job was insecure.",
    "e deri në 174.438 punonjësve në 17 studime kohorte në Evropë dhe SHBA thanë se vendi i tyre i punës ishte i pasigurt.",
    "von bis zu 174.438 Beschäftigten in 17 Kohortenstudien in Europa und den USA gaben an, ihr Arbeitsplatz sei unsicher.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("One in five, or two in five", "Një në pesë, ose dy në pesë", "Jeder Fünfte oder zwei von fünf") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Fear does not make people work harder", "Frika nuk të bën të punosh më shumë", "Angst macht nicht fleißiger") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Insecurity in the risk assessment", "Pasiguria në vlerësimin e rrezikut", "Unsicherheit in der Gefährdungsbeurteilung") },
  ],
  sources: ["insecurity-laszlo-2010", "insecurity-kim-2015", "insecurity-virtanen-2013", "insecurity-sverke-2019", "insecurity-betrvg-111"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A restructuring, a lost customer, a rumour in the canteen: long before anyone is dismissed, many fear they will be. That fear does not stay at home. It shows in health, in safety and in the work, and it can be asked about and reduced.",
        "Një ristrukturim, një klient i humbur, një thashethem në mensë: shumë kohë para se të largohet dikush, shumë veta kanë frikë se do të largohen. Kjo frikë nuk mbetet në shtëpi. Duket te shëndeti, te siguria dhe te puna, dhe mund të pyetet e të ulet.",
        "Eine Umstrukturierung, ein verlorener Kunde, ein Gerücht in der Kantine: Lange bevor jemand gekündigt wird, fürchten viele, es zu werden. Diese Angst bleibt nicht zu Hause. Sie zeigt sich in Gesundheit, Sicherheit und Arbeit, und man kann nach ihr fragen und sie verringern."),
      body: x(
        "In 16 European countries, between 14% and 42% of older workers called their job insecure, and those who did were more likely to rate their health as poor. A review finds the fear about as harmful as having no job. A meta-analysis links it to slightly more heart disease, another to lower performance and less safe work. The issue ends with a card for the risk assessment.",
        "Në 16 vende evropiane, nga 14% deri në 42% e punëtorëve të moshuar e quanin vendin e punës të pasigurt, dhe këta e vlerësonin më shpesh shëndetin si të dobët. Një rishikim e gjen frikën afërsisht po aq të dëmshme sa mungesa e punës. Një meta-analizë e lidh me pak më shumë sëmundje zemre, një tjetër me rezultat më të ulët dhe punë më pak të sigurt. Numri mbyllet me një kartë për vlerësimin e rrezikut.",
        "In 16 Ländern Europas nannten 14 % bis 42 % der älteren Beschäftigten ihren Arbeitsplatz unsicher, und sie bewerteten ihre Gesundheit öfter als schlecht. Eine Übersichtsarbeit findet die Angst etwa so schädlich wie Arbeitslosigkeit. Eine Metaanalyse verbindet sie mit etwas mehr Herzkrankheit, eine andere mit geringerer Leistung und weniger sicherem Arbeiten. Die Ausgabe endet mit einer Karte für die Gefährdungsbeurteilung."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("One in five,", "Një në pesë,", "Jeder Fünfte"), x("or two in five", "ose dy në pesë", "oder zwei von fünf")],
      lead: x(
        "Krisztina László and colleagues pooled three surveys of 23,245 working people aged 45 to 70 in 16 European countries, from 2002 to 2006. One question asked whether their job security was poor. How many said yes depended strongly on the country.",
        "Krisztina László dhe kolegët bashkuan tri anketa me 23.245 njerëz që punonin, 45 deri 70 vjeç, në 16 vende evropiane, nga 2002 deri 2006. Një pyetje i pyeste nëse siguria e vendit të tyre të punës ishte e dobët. Sa thanë po varej shumë nga vendi.",
        "Krisztina László und Kollegen legten drei Befragungen von 23.245 Erwerbstätigen zwischen 45 und 70 Jahren in 16 Ländern Europas aus den Jahren 2002 bis 2006 zusammen. Eine Frage lautete, ob ihr Arbeitsplatz unsicher sei. Wie viele zustimmten, hing stark vom Land ab."),
      blocks: [
        { type: "hbars", max: 50, source: ["insecurity-laszlo-2010"],
          label: x("Workers aged 45–70 who called their job security poor, % (2002–2006)", "Punëtorët 45–70 vjeç që e quanin sigurinë e vendit të punës të dobët, % (2002–2006)", "Beschäftigte von 45–70 Jahren, die ihren Arbeitsplatz unsicher nannten, % (2002–2006)"),
          items: [
            { k: x("Spain", "Spanja", "Spanien"), v: 14.2, n: pcd("14.2") },
            { k: x("France", "Franca", "Frankreich"), v: 17.6, n: pcd("17.6") },
            { k: x("Germany", "Gjermania", "Deutschland"), v: 21.9, n: pcd("21.9") },
            { k: x("Hungary", "Hungaria", "Ungarn"), v: 40.4, n: pcd("40.4") },
            { k: x("Poland", "Polonia", "Polen"), v: 41.7, n: pcd("41.7"), alert: true },
          ] },
        { type: "p", text: x(
          "Across all countries, those who felt insecure were 39% more likely to rate their health as poor, after allowing for income, work, habits and chronic illness. The link was strongest in Germany, where the odds doubled; in Belgium and Sweden there was none. It held in several countries with strong welfare states, and for men and women, young and old alike.",
          "Në të gjitha vendet, ata që ndiheshin të pasigurt kishin 39% më shumë gjasa ta vlerësonin shëndetin si të dobët, pasi u morën parasysh të ardhurat, puna, zakonet dhe sëmundjet kronike. Lidhja ishte më e fortë në Gjermani, ku shanset u dyfishuan; në Belgjikë dhe Suedi nuk kishte. Ajo vlente në disa vende me shtet social të fortë, dhe për burra e gra, të rinj e të moshuar njësoj.",
          "Über alle Länder hinweg bewerteten Verunsicherte ihre Gesundheit mit 39 % höherer Wahrscheinlichkeit als schlecht, nach Berücksichtigung von Einkommen, Arbeit, Gewohnheiten und chronischen Krankheiten. Am stärksten war der Zusammenhang in Deutschland, wo sich die Chance verdoppelte; in Belgien und Schweden gab es keinen. Er galt auch in mehreren starken Sozialstaaten und für Männer wie Frauen, Jüngere wie Ältere.") },
        { type: "callout", reading: true, text: x(
          "Insecurity is not only a matter for poorer countries or for those who have little. Where many feel it, a team carries it too.",
          "Pasiguria nuk është punë vetëm e vendeve më të varfra ose e atyre që kanë pak. Aty ku e ndiejnë shumë veta, e mban edhe ekipi.",
          "Unsicherheit ist keine Sache nur ärmerer Länder oder derer, die wenig haben. Wo viele sie spüren, trägt sie auch das Team.") },
      ],
      note: x(
        "László et al. (2010), Social Science & Medicine; SHARE 2004, HAPIEE 2002–2005 and a Hungarian study of 2006; one question each, shares by country. A snapshot: people already in poor health may also feel less secure. The 39% and the doubling are odds ratios, not shares of people.",
        "László et al. (2010), Social Science & Medicine; SHARE 2004, HAPIEE 2002–2005 dhe një studim hungarez i 2006-s; nga një pyetje secili, pjesët sipas vendit. Një fotografi e çastit: njerëzit me shëndet tashmë të dobët mund të ndihen edhe më pak të sigurt. 39% dhe dyfishimi janë raporte shansesh, jo pjesë njerëzish.",
        "László et al. (2010), Social Science & Medicine; SHARE 2004, HAPIEE 2002–2005 und eine ungarische Studie von 2006; je eine Frage, Anteile nach Land. Eine Momentaufnahme: Wer schon krank ist, fühlt sich womöglich auch unsicherer. Die 39 % und die Verdopplung sind Chancenverhältnisse, keine Anteile von Personen."),
      source: ["insecurity-laszlo-2010"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("As heavy as", "Aq e rëndë sa", "So schwer wie"), x("having no job?", "mungesa e punës?", "keine Arbeit?")],
      lead: x(
        "Tae Jun Kim and Olaf von dem Knesebeck searched for studies that measured both the fear of losing a job and the loss itself against the same health outcomes. Of 375 articles, 13 qualified, with 91,085 people in all.",
        "Tae Jun Kim dhe Olaf von dem Knesebeck kërkuan studime që matnin si frikën e humbjes së punës, ashtu edhe vetë humbjen, kundrejt të njëjtave rezultate shëndetësore. Nga 375 artikuj, 13 u kualifikuan, me 91.085 njerëz gjithsej.",
        "Tae Jun Kim und Olaf von dem Knesebeck suchten Studien, die sowohl die Angst vor dem Jobverlust als auch den Verlust selbst an denselben Gesundheitsfolgen maßen. Von 375 Artikeln kamen 13 infrage, mit insgesamt 91.085 Personen."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("16 / 16", "16 / 16", "16 / 16"), t: x("of 24 comparisons were significant for job insecurity and for unemployment alike", "nga 24 krahasime ishin domethënëse si për pasigurinë, ashtu edhe për papunësinë", "von 24 Vergleichen waren für Unsicherheit wie für Arbeitslosigkeit signifikant") },
          { n: dec("1.32"), t: x("times the risk of heart disease with an insecure job; 1.19 after allowing for other risks", "herë rreziku i sëmundjes së zemrës me vend pune të pasigurt; 1,19 pasi merren parasysh rreziqet e tjera", "faches Risiko einer Herzkrankheit bei unsicherem Arbeitsplatz; 1,19 nach Berücksichtigung anderer Risiken") },
        ] },
        { type: "p", text: x(
          "Job insecurity was more closely tied to physical complaints, unemployment to general health and death; both to mental health. A separate meta-analysis led by Marianna Virtanen followed up to 174,438 employees for 9.7 years on average, with 1,892 new cases of heart disease. Adjusting for social background and risk factors shrank the link by 41%.",
          "Pasiguria në punë lidhej më ngushtë me ankesat trupore, papunësia me shëndetin e përgjithshëm dhe vdekjen; të dyja me shëndetin mendor. Një meta-analizë më vete, e udhëhequr nga Marianna Virtanen, ndoqi deri në 174.438 punonjës mesatarisht 9,7 vjet, me 1.892 raste të reja të sëmundjes së zemrës. Kur u morën parasysh prejardhja shoqërore dhe faktorët e rrezikut, lidhja u ul me 41%.",
          "Unsicherheit hing enger mit körperlichen Beschwerden zusammen, Arbeitslosigkeit mit allgemeiner Gesundheit und Sterblichkeit; beide mit psychischer Gesundheit. Eine eigene Metaanalyse unter Leitung von Marianna Virtanen begleitete bis zu 174.438 Beschäftigte im Mittel 9,7 Jahre, mit 1.892 neuen Herzerkrankungen. Die Berücksichtigung sozialer Lage und von Risikofaktoren verkleinerte den Zusammenhang um 41 %.") },
        { type: "callout", reading: true, text: x(
          "\"At least they still have a job\" is weak comfort. For health, a long wait for bad news can be as heavy as the news.",
          "\"Të paktën e kanë ende punën\" është ngushëllim i dobët. Për shëndetin, një pritje e gjatë për lajmin e keq mund të jetë po aq e rëndë sa lajmi.",
          "„Immerhin haben sie noch Arbeit“ ist ein schwacher Trost. Für die Gesundheit kann das lange Warten auf eine schlechte Nachricht so schwer sein wie die Nachricht.") },
      ],
      note: x(
        "Kim & von dem Knesebeck (2015), BMC Public Health: a systematic review without a pooled estimate. Virtanen et al. (2013), BMJ: 17 cohorts; relative risks, with 1.19 at the edge of significance. Both are observational; the authors call the heart link modest and partly due to poorer circumstances.",
        "Kim & von dem Knesebeck (2015), BMC Public Health: rishikim sistematik pa vlerësim të përbashkët. Virtanen et al. (2013), BMJ: 17 kohorta; rreziqe relative, ku 1,19 është në kufi të domethënies. Të dyja janë vëzhgime; autorët e quajnë lidhjen me zemrën të moderuar dhe pjesërisht pasojë e kushteve më të varfra.",
        "Kim & von dem Knesebeck (2015), BMC Public Health: systematische Übersicht ohne gepoolten Schätzwert. Virtanen et al. (2013), BMJ: 17 Kohorten; relative Risiken, 1,19 an der Grenze der Signifikanz. Beides sind Beobachtungsstudien; die Autoren nennen den Herzbefund mäßig und teils Folge schlechterer Lebenslagen."),
      source: ["insecurity-kim-2015", "insecurity-virtanen-2013"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("What the fear", "Çfarë kërcënon", "Was die Angst"), x("threatens", "frika", "bedroht")],
      lead: x(
        "The definition most often cited calls job insecurity \"the perceived powerlessness to maintain desired continuity in a threatened job situation\". It is about what people perceive, not only what is decided. The research by Magnus Sverke and colleagues reads it in several ways:",
        "Përkufizimi më i cituar e quan pasigurinë në punë \"pafuqinë e perceptuar për të ruajtur vazhdimësinë e dëshiruar në një situatë pune të kërcënuar\". Bëhet fjalë për atë që njerëzit perceptojnë, jo vetëm për atë që vendoset. Kërkimi i Magnus Sverke-s dhe kolegëve e lexon në disa mënyra:",
        "Die meistzitierte Definition nennt Arbeitsplatzunsicherheit „die wahrgenommene Machtlosigkeit, die gewünschte Kontinuität in einer bedrohten Arbeitssituation zu erhalten“. Es geht um das, was Menschen wahrnehmen, nicht nur um das, was entschieden ist. Die Arbeit von Magnus Sverke und Kollegen kennt mehrere Lesarten:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("A stressor", "Një burim stresi", "Ein Stressor"), p: x("the threat itself strains people, before any job is lost", "vetë kërcënimi i rëndon njerëzit, para se të humbasë ndonjë vend", "schon die Drohung belastet, bevor ein Platz verloren geht") },
          { h: x("A broken deal", "Një marrëveshje e thyer", "Ein gebrochener Deal"), p: x("good work was supposed to keep the job; that unspoken promise breaks", "puna e mirë duhej ta mbante vendin; ky premtim i pathënë thyhet", "gute Arbeit sollte den Platz sichern; dieses stille Versprechen bricht") },
          { h: x("More than income", "Më shumë se të ardhurat", "Mehr als Einkommen"), p: x("status, contact, a shared purpose and a structure to the day are at stake", "rrezikohen statusi, kontakti, një qëllim i përbashkët dhe struktura e ditës", "Status, Kontakt, gemeinsamer Zweck und Struktur des Tages stehen auf dem Spiel") },
          { h: x("The job or its features", "Vendi ose tiparet e tij", "Der Platz oder seine Merkmale"), p: x("losing the job itself, or losing pay, tasks or prospects within it", "humbja e vetë vendit, ose e pagës, detyrave a perspektivës brenda tij", "den Platz selbst verlieren oder Lohn, Aufgaben, Aussichten darin") },
          { h: x("Thought and feeling", "Mendim dhe ndjenjë", "Denken und Fühlen"), p: x("seeing a threat is one thing, worrying about it another", "ta shohësh kërcënimin është një gjë, të shqetësohesh për të është tjetër", "eine Drohung sehen ist das eine, sich darum sorgen das andere") },
        ] },
        { type: "p", text: x(
          "In Germany, the law already asks for early talk. In firms with usually more than 20 employees entitled to vote, the employer must inform the works council \"in good time and comprehensively\" about planned changes that may bring serious disadvantages, such as cuts, closures, moves or new working methods, and consult it.",
          "Në Gjermani, ligji kërkon tashmë bisedë të hershme. Në firmat që zakonisht kanë më shumë se 20 punonjës me të drejtë vote, punëdhënësi duhet ta informojë këshillin e punonjësve \"në kohë dhe plotësisht\" për ndryshimet e planifikuara që mund të sjellin disavantazhe serioze, si shkurtime, mbyllje, zhvendosje ose metoda të reja pune, dhe të këshillohet me të.",
          "In Deutschland verlangt das Gesetz bereits frühes Reden. In Unternehmen mit in der Regel mehr als 20 wahlberechtigten Beschäftigten muss der Arbeitgeber den Betriebsrat über geplante Betriebsänderungen, die wesentliche Nachteile bringen können, etwa Einschränkung, Stilllegung, Verlegung oder neue Arbeitsmethoden, „rechtzeitig und umfassend“ unterrichten und sie mit ihm beraten.") },
      ],
      note: x(
        "Greenhalgh & Rosenblatt (1984) as Sverke et al. (2019) quote it; the rows shortened by the editors. § 111 of the Works Constitution Act (BetrVG), sentences 1 and 3, translated by the editors; not legal advice. Fairness in decisions is in No. 70, leading change in No. 23.",
        "Greenhalgh & Rosenblatt (1984) siç e citojnë Sverke et al. (2019); rreshtat të shkurtuar nga redaksia. § 111 i Ligjit për organizimin e ndërmarrjes (BetrVG), fjalitë 1 dhe 3, përkthyer nga redaksia; nuk është këshillë ligjore. Drejtësia në vendime është te Nr. 70, drejtimi i ndryshimit te Nr. 23.",
        "Greenhalgh & Rosenblatt (1984), wie Sverke et al. (2019) sie zitieren; die Zeilen von der Redaktion gekürzt. § 111 Betriebsverfassungsgesetz, Sätze 1 und 3, sinngemäß; keine Rechtsberatung. Fairness bei Entscheidungen steht in Nr. 70, Veränderung führen in Nr. 23."),
      source: ["insecurity-sverke-2019", "insecurity-betrvg-111"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Fear does not make", "Frika nuk të bën", "Angst macht"), x("people work harder", "të punosh më shumë", "nicht fleißiger")],
      lead: x(
        "Some managers hope a little fear sharpens effort. Sverke and colleagues pooled 106 studies with 119 samples and 50,928 people from 33 countries. Insecurity went with less of every kind of good performance, and with more counterproductive behaviour.",
        "Disa drejtues shpresojnë se pak frikë e mpreh përpjekjen. Sverke dhe kolegët bashkuan 106 studime me 119 mostra dhe 50.928 njerëz nga 33 vende. Pasiguria shkonte me më pak nga çdo lloj rezultati të mirë, dhe me më shumë sjellje kundërproduktive.",
        "Manche Führungskräfte hoffen, ein wenig Angst schärfe den Einsatz. Sverke und Kollegen fassten 106 Studien mit 119 Stichproben und 50.928 Personen aus 33 Ländern zusammen. Unsicherheit ging mit weniger von jeder Art guter Leistung einher und mit mehr kontraproduktivem Verhalten."),
      blocks: [
        { type: "hbars", max: 0.25, source: ["insecurity-sverke-2019"],
          label: x("Correlation of job insecurity with performance, size of the mean correlation, sign shown (2019)", "Korrelacioni i pasigurisë në punë me rezultatin, madhësia e korrelacionit mesatar, me shenjë (2019)", "Korrelation von Arbeitsplatzunsicherheit mit Leistung, Größe der mittleren Korrelation, mit Vorzeichen (2019)"),
          items: [
            { k: x("Safe working", "Puna e sigurt", "Sicheres Arbeiten"), v: 0.16, n: dec("−0.16"), alert: true },
            { k: x("Core tasks", "Detyrat kryesore", "Kernaufgaben"), v: 0.14, n: dec("−0.14") },
            { k: x("Helping beyond the role", "Ndihma përtej rolit", "Hilfe über die Rolle hinaus"), v: 0.14, n: dec("−0.14") },
            { k: x("Counterproductive behaviour", "Sjellja kundërproduktive", "Kontraproduktives Verhalten"), v: 0.11, n: dec("+0.11") },
            { k: x("Creativity, not significant", "Krijimtaria, jo domethënëse", "Kreativität, nicht signifikant"), v: 0.10, n: dec("−0.10") },
          ] },
        { type: "p", text: x(
          "The link with core tasks was clear in snapshots but not in the ten samples followed over time. Supervisors saw a weaker drop than employees reported. Against expectation, the link with safety was stronger where many workers were in unions: −0.20, against −0.10 where few were. In Scandinavian countries the link with core tasks was weakest.",
          "Lidhja me detyrat kryesore ishte e qartë në fotografitë e çastit, por jo në dhjetë mostrat e ndjekura në kohë. Mbikëqyrësit panë një rënie më të vogël se sa raportuan punonjësit. Ndryshe nga pritja, lidhja me sigurinë ishte më e fortë aty ku shumë punëtorë ishin në sindikatë: −0,20, kundrejt −0,10 aty ku ishin pak. Në vendet skandinave lidhja me detyrat kryesore ishte më e dobëta.",
          "Der Zusammenhang mit Kernaufgaben war in Momentaufnahmen deutlich, nicht aber in den zehn über die Zeit verfolgten Stichproben. Vorgesetzte sahen einen kleineren Rückgang, als Beschäftigte angaben. Entgegen der Erwartung war der Zusammenhang mit Sicherheit stärker, wo viele gewerkschaftlich organisiert waren: −0,20 gegen −0,10, wo es wenige waren. In Skandinavien war der Zusammenhang mit Kernaufgaben am schwächsten.") },
        { type: "callout", reading: true, text: x(
          "The largest link is with safety. Where the work can hurt someone, a rumour about cuts is a safety matter too.",
          "Lidhja më e madhe është me sigurinë. Aty ku puna mund të lëndojë dikë, një thashethem për shkurtime është edhe çështje sigurie.",
          "Der stärkste Zusammenhang betrifft die Sicherheit. Wo Arbeit verletzen kann, ist ein Gerücht über Kürzungen auch eine Sicherheitsfrage.") },
      ],
      note: x(
        "Sverke et al. (2019), International Journal of Environmental Research and Public Health; sample-weighted mean correlations, English-language studies 1980–2018. Small correlations, mostly from questionnaires at one point in time: they show a link, not a cause.",
        "Sverke et al. (2019), International Journal of Environmental Research and Public Health; korrelacione mesatare të peshuara me madhësinë e mostrës, studime në anglisht 1980–2018. Korrelacione të vogla, kryesisht nga pyetësorë në një moment: tregojnë një lidhje, jo një shkak.",
        "Sverke et al. (2019), International Journal of Environmental Research and Public Health; nach Stichprobengröße gewichtete mittlere Korrelationen, englischsprachige Studien 1980–2018. Kleine Korrelationen, meist aus Fragebögen zu einem Zeitpunkt: Sie zeigen einen Zusammenhang, keine Ursache."),
      source: ["insecurity-sverke-2019"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("One question,", "Një pyetje,", "Eine Frage,"), x("asked well", "e bërë mirë", "gut gestellt")],
      lead: x(
        "The European surveys used one sentence, \"My job security is poor\", answered on a four-point scale. The authors warn that a single item probably understates the link, and that self-report cannot tell a real threat from a subjective reading. A team survey can do a little better:",
        "Anketat evropiane përdorën një fjali, \"Siguria e vendit tim të punës është e dobët\", me përgjigje në një shkallë me katër pika. Autorët paralajmërojnë se një pyetje e vetme ka gjasa ta zvogëlojë lidhjen, dhe se vetëraportimi nuk e dallon kërcënimin e vërtetë nga leximi subjektiv. Një anketë ekipi mund të bëjë pak më mirë:",
        "Die europäischen Befragungen nutzten einen Satz, „Die Sicherheit meines Arbeitsplatzes ist gering“, beantwortet auf einer Vierer-Skala. Die Autoren warnen, dass eine einzelne Frage den Zusammenhang wohl unterschätzt und Selbstauskunft eine echte Drohung nicht von einer subjektiven Deutung trennt. Eine Teambefragung kann etwas besser sein:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("The threat", "Kërcënimi", "Die Drohung"), p: x("how likely do you think it is that you lose this job in the next year", "sa të mundshme mendon se është ta humbësh këtë vend vitin e ardhshëm", "wie wahrscheinlich ist es, dass Sie diesen Platz im nächsten Jahr verlieren") },
          { h: x("The worry", "Shqetësimi", "Die Sorge"), p: x("how much does that worry you, asked separately", "sa të shqetëson kjo, e pyetur më vete", "wie sehr beunruhigt Sie das, getrennt gefragt") },
          { h: x("What is at risk", "Çfarë rrezikohet", "Was auf dem Spiel steht"), p: x("the job itself, or pay, hours, tasks and team", "vetë vendi, ose paga, orët, detyrat dhe ekipi", "der Platz selbst oder Lohn, Stunden, Aufgaben und Team") },
          { h: x("Over time", "Në kohë", "Über die Zeit"), p: x("the same questions before and after an announcement", "të njëjtat pyetje para dhe pas një njoftimi", "dieselben Fragen vor und nach einer Ankündigung") },
          { h: x("Beside the facts", "Pranë fakteve", "Neben den Fakten"), p: x("set the answers beside what has actually been decided and said", "vëri përgjigjet pranë asaj që është vendosur dhe thënë në të vërtetë", "die Antworten neben das stellen, was tatsächlich entschieden und gesagt ist") },
        ] },
        { type: "p", text: x(
          "In the heart-disease cohorts, 16.3% reported insecurity overall, measured in different ways. A team's own share means little on its own; what matters is how it changes and how it sits beside what people have been told.",
          "Në kohortat për sëmundjet e zemrës, 16,3% raportuan pasiguri në tërësi, e matur në mënyra të ndryshme. Pjesa e një ekipi më vete thotë pak; ka rëndësi si ndryshon dhe si qëndron pranë asaj që u është thënë njerëzve.",
          "In den Kohorten zur Herzkrankheit gaben insgesamt 16,3 % Unsicherheit an, unterschiedlich gemessen. Der Anteil eines Teams allein sagt wenig; wichtig ist, wie er sich ändert und wie er zu dem passt, was den Menschen gesagt wurde.") },
      ],
      note: x(
        "Items from László et al. (2010); the 16.3% from Virtanen et al. (2013). The rows are the editors' proposal, not a validated scale. Report results only for groups large enough that no one can be identified.",
        "Pyetjet nga László et al. (2010); 16,3% nga Virtanen et al. (2013). Rreshtat janë propozim i redaksisë, jo një shkallë e vërtetuar. Rezultatet raportohen vetëm për grupe aq të mëdha sa askush të mos identifikohet.",
        "Fragen aus László et al. (2010); die 16,3 % aus Virtanen et al. (2013). Die Zeilen sind ein Vorschlag der Redaktion, keine validierte Skala. Ergebnisse nur für Gruppen berichten, die groß genug sind, dass niemand erkennbar ist."),
      source: ["insecurity-laszlo-2010", "insecurity-virtanen-2013"],
    },
    {
      id: "tool", tool: "/tools/risk-assessment/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Insecurity in the", "Pasiguria në vlerësimin", "Unsicherheit in der"), x("risk assessment", "e rrezikut", "Gefährdungsbeurteilung")],
      lead: x(
        "The Risk Assessment tool has a tenth group, psychological load, with work organisation and social relations among its factors, citing § 5 (3) No. 6 of the German Occupational Safety and Health Act. Job insecurity is not among its examples. The card adds it, with a measure, an owner, a date and a check.",
        "Mjeti Risk Assessment ka një grup të dhjetë, ngarkesën psikologjike, me organizimin e punës dhe marrëdhëniet shoqërore ndër faktorët, duke cituar § 5 (3) nr. 6 të ligjit gjerman për sigurinë në punë. Pasiguria në punë nuk është ndër shembujt e tij. Karta e shton, me një masë, një përgjegjës, një datë dhe një kontroll.",
        "Das Werkzeug Risk Assessment hat eine zehnte Gruppe, psychische Belastung, mit Arbeitsorganisation und sozialen Beziehungen unter den Faktoren, gestützt auf § 5 Abs. 3 Nr. 6 ArbSchG. Arbeitsplatzunsicherheit gehört nicht zu den Beispielen. Die Karte ergänzt sie, mit Maßnahme, Verantwortlichem, Termin und Wirksamkeitsprüfung."),
      blocks: [
        { type: "form", items: [
          { h: x("What is known", "Çfarë dihet", "Was bekannt ist"), hint: x("what has been decided, what not yet, and when the next news comes", "çfarë është vendosur, çfarë jo ende, dhe kur vjen lajmi tjetër", "was entschieden ist, was noch nicht, und wann es Neues gibt") },
          { h: x("Works council", "Këshilli i punonjësve", "Betriebsrat"), hint: x("informed in good time and in full, and consulted", "i informuar në kohë dhe plotësisht, dhe i konsultuar", "rechtzeitig und umfassend unterrichtet und beraten") },
          { h: x("Who is affected", "Kush preket", "Wer betroffen ist"), hint: x("which teams, and which fear losing pay, hours or tasks rather than the job", "cilat ekipe, dhe cilët kanë frikë për pagën, orët a detyrat më shumë se për vendin", "welche Teams, und wer eher Lohn, Stunden oder Aufgaben fürchtet als den Platz") },
          { h: x("One honest channel", "Një kanal i ndershëm", "Ein ehrlicher Kanal"), hint: x("one place for answers, so rumours are not the source", "një vend për përgjigjet, që burimi të mos jenë thashethemet", "ein Ort für Antworten, damit nicht Gerüchte die Quelle sind") },
          { h: x("Safety under strain", "Siguria nën presion", "Sicherheit unter Druck"), hint: x("extra checks where the work is risky while uncertainty lasts", "kontrolle shtesë aty ku puna është e rrezikshme, sa zgjat pasiguria", "zusätzliche Kontrollen bei riskanter Arbeit, solange die Unsicherheit anhält") },
          { h: x("Support", "Mbështetja", "Unterstützung"), hint: x("who people can turn to, and the check of whether it helped", "te kush mund të drejtohen njerëzit, dhe kontrolli nëse ndihmoi", "an wen man sich wenden kann, und die Prüfung, ob es geholfen hat") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Sverke et al. (2019) and § 111 BetrVG; it has not been tested and is not legal advice. Risk Assessment records each hazard with measures in the STOP order, an owner, a due date and an effectiveness check. Mental health at work is in No. 75.",
        "Karta është propozim i redaksisë, e ndërtuar mbi Sverke et al. (2019) dhe § 111 BetrVG; nuk është provuar dhe nuk është këshillë ligjore. Risk Assessment regjistron çdo rrezik me masa sipas renditjes STOP, një përgjegjës, një afat dhe një kontroll të efektit. Shëndeti mendor në punë është te Nr. 75.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Sverke et al. (2019) und § 111 BetrVG; sie ist nicht geprüft und keine Rechtsberatung. Risk Assessment erfasst jede Gefährdung mit Maßnahmen nach STOP, Verantwortlichem, Termin und Wirksamkeitsprüfung. Psychische Gesundheit bei der Arbeit steht in Nr. 75."),
      source: ["insecurity-sverke-2019", "insecurity-betrvg-111"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
