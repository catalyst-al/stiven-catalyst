// Management Review, No. 149: Working carers, the job beside caring for a relative: how many people care and work,
// what German and EU law give them, why the support is taken up so rarely, what the research says about jobs and hours,
// and how a team covers short-notice absence. Block: People. Facts and their sources:
// docs/revista/management-review-nr-149.md. Read in full: Bauer & Sousa-Poza (2015), IZA Discussion Paper 8851 (the
// working-paper version of the review); the Pflegezeitgesetz (PflegeZG) and §§ 1–10 and 14 of the FPfZG
// (gesetze-im-internet.de); Directive (EU) 2019/1158 (the adopted text, from legislation.gov.uk). Read in part: the
// Second Report of the German Independent Advisory Board on Work-Care Reconciliation (2023): the brief summary,
// chapter 1, chapter 2 (sections 2.1–2.2) and chapter 5 (sections 5.2–5.3). Not used: Destatis' care statistics (the
// site refused the download), Lilly et al. (2007) (only the abstract opened; its figures appear only as the review
// reports them). Double duty for carers of children and parents is in No. 131; working while sick in No. 129.
import { x, pc } from "../common.js";

const th = (en) => x(en, en.replace(/,/g, "."), en.replace(/,/g, "."));

export default {
  number: 149,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Working carers:", "Punonjësit që kujdesen:", "Pflegende Beschäftigte:"), x("the job beside caring for a relative", "puna pranë kujdesit për një të afërm", "der Job neben der Pflege eines Angehörigen")],
  sub: x(
    "How many people care for a relative and work, what German and EU law give them, why the support is used so little, what the research says about jobs and hours, and how a team covers the call that comes at ten in the morning.",
    "Sa njerëz kujdesen për një të afërm dhe punojnë, çfarë u jep ligji gjerman dhe ai i BE-së, pse mbështetja përdoret kaq pak, çfarë thotë kërkimi për punën dhe orët, dhe si e mbulon një ekip telefonatën që vjen në dhjetë të mëngjesit.",
    "Wie viele Menschen einen Angehörigen pflegen und arbeiten, was deutsches und EU-Recht ihnen gibt, warum die Hilfen so wenig genutzt werden, was die Forschung über Job und Stunden sagt und wie ein Team den Anruf um zehn Uhr morgens auffängt."),
  seo: x(
    "Working carers: who cares for a relative and works, the leave German and EU law give, why it is rarely used, the evidence on jobs and hours, and cover.",
    "Punonjësit që kujdesen: kush punon dhe kujdeset për një të afërm, lejet në ligj, pse përdoren pak, provat për punën dhe orët, dhe zëvendësimi.",
    "Pflegende Beschäftigte: wer arbeitet und pflegt, welche Freistellung das Recht gibt, warum sie selten genutzt wird, die Befunde und die Vertretung."),
  feature: x(
    "A father falls, a mother is discharged from hospital on a Friday, a partner gets a diagnosis. In Germany, about 4.9 million people spent at least an hour of every working day on care in 2020, and most carers of working age also had a job. Issue 149 shows what the law gives them, from ten days off to two years of shorter hours, why the loan and the leaves are used so rarely, what the research finds about jobs and hours, and how a team covers the morning someone has to leave.",
    "Një baba rrëzohet, një nënë del nga spitali të premten, një partner merr një diagnozë. Në Gjermani, rreth 4,9 milionë njerëz kaluan më 2020 të paktën një orë të çdo dite pune në kujdes, dhe shumica e kujdestarëve në moshë pune kishin edhe një punë. Numri 149 tregon çfarë u jep ligji, nga dhjetë ditë pushim deri në dy vjet me më pak orë, pse huaja dhe lejet përdoren kaq rrallë, çfarë gjen kërkimi për punën dhe orët, dhe si e mbulon një ekip mëngjesin kur dikush duhet të ikë.",
    "Ein Vater stürzt, eine Mutter wird an einem Freitag aus dem Krankenhaus entlassen, ein Partner bekommt eine Diagnose. In Deutschland verbrachten 2020 rund 4,9 Millionen Menschen mindestens eine Stunde jedes Arbeitstags mit Pflege, und die meisten Pflegenden im Erwerbsalter hatten auch einen Job. Ausgabe 149 zeigt, was das Recht ihnen gibt, von zehn freien Tagen bis zu zwei Jahren mit weniger Stunden, warum Darlehen und Freistellungen so selten genutzt werden, was die Forschung über Job und Stunden findet und wie ein Team den Morgen auffängt, an dem jemand gehen muss."),
  figure: { n: th("921"), by: "Advisory Board on Work-Care Reconciliation (2023)", t: x(
    "People in Germany who took the interest-free loan for care leave from its start in 2015 to 2019. The law's drafters had expected more than 4,200 by 2018.",
    "Njerëz në Gjermani që morën huanë pa interes për lejen e kujdesit nga nisja e saj më 2015 deri më 2019. Hartuesit e ligjit kishin pritur më shumë se 4.200 deri më 2018.",
    "Menschen in Deutschland, die das zinslose Darlehen für die Pflegefreistellung von seinem Start 2015 bis 2019 nahmen. Der Gesetzentwurf hatte bis 2018 mit mehr als 4.200 gerechnet.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Two jobs, one of them unpaid", "Dy punë, njëra pa pagë", "Zwei Jobs, einer davon unbezahlt") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Fewer hours, not fewer jobs", "Më pak orë, jo më pak punë", "Weniger Stunden, nicht weniger Jobs") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Cover before the call comes", "Zëvendësimi para se të vijë telefonata", "Vertretung, bevor der Anruf kommt") },
  ],
  sources: ["carers-beirat-2023", "carers-bauer-sousapoza-2015", "carers-directive-2019-1158", "carers-pflegezg", "carers-fpfzg"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Care for a frail parent or an ill partner rarely starts on a planned date. It starts with a fall or a discharge, and it lasts years. Most people who do it also work, and many do not tell their manager. This issue asks what a workplace can see, what the law offers, and how a team keeps running when one of its people has to leave at short notice.",
        "Kujdesi për një prind të dobët ose një partner të sëmurë rrallë nis në një datë të planifikuar. Nis me një rrëzim ose një dalje nga spitali, dhe zgjat vite. Shumica e atyre që e bëjnë punojnë gjithashtu, dhe shumë nuk ia thonë drejtuesit të tyre. Ky numër pyet çfarë mund të shohë një vend pune, çfarë ofron ligji dhe si vazhdon të punojë një ekip kur njëri prej tyre duhet të ikë pa paralajmërim.",
        "Die Pflege eines gebrechlichen Elternteils oder kranken Partners beginnt selten an einem geplanten Tag. Sie beginnt mit einem Sturz oder einer Entlassung, und sie dauert Jahre. Die meisten, die pflegen, arbeiten auch, und viele sagen es ihrer Führungskraft nicht. Diese Ausgabe fragt, was ein Betrieb sehen kann, was das Recht bietet und wie ein Team weiterläuft, wenn jemand kurzfristig gehen muss."),
      body: x(
        "German law offers a ladder: ten days off for an acute situation, up to six months of full or partial leave, up to two years at no less than 15 hours a week, and three months at the end of a life. EU law adds five days of carers' leave a year and the right to ask for flexible hours. The support is used far less than planned, partly because the longer steps are unpaid and do not apply in small firms.",
        "Ligji gjerman ofron një shkallë: dhjetë ditë pushim për një situatë akute, deri në gjashtë muaj leje të plotë ose të pjesshme, deri në dy vjet me jo më pak se 15 orë në javë, dhe tre muaj në fund të një jete. Ligji i BE-së shton pesë ditë leje kujdesi në vit dhe të drejtën për të kërkuar orar fleksibël. Mbështetja përdoret shumë më pak se sa u planifikua, pjesërisht sepse shkallët më të gjata janë pa pagë dhe nuk vlejnë në firmat e vogla.",
        "Das deutsche Recht bietet eine Leiter: zehn freie Tage für eine akute Lage, bis zu sechs Monate volle oder teilweise Freistellung, bis zu zwei Jahre mit mindestens 15 Wochenstunden und drei Monate am Lebensende. Das EU-Recht fügt fünf Tage Urlaub für pflegende Angehörige im Jahr und das Recht hinzu, flexible Arbeitszeiten zu beantragen. Die Hilfen werden weit weniger genutzt als geplant, auch weil die längeren Stufen unbezahlt sind und in kleinen Betrieben nicht gelten."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Two jobs,", "Dy punë,", "Zwei Jobs,"), x("one of them unpaid", "njëra pa pagë", "einer davon unbezahlt")],
      lead: x(
        "At the end of 2021, Germany counted 4.96 million people in need of long-term care. More than half of them were looked after by their families alone, without a care service. The people who do this are most often between 50 and 65, mostly women, and mostly at work.",
        "Në fund të 2021, Gjermania numëronte 4,96 milionë njerëz që kishin nevojë për kujdes afatgjatë. Më shumë se gjysma e tyre kujdeseshin vetëm nga familja, pa një shërbim kujdesi. Njerëzit që e bëjnë këtë janë më shpesh mes 50 dhe 65 vjeç, kryesisht gra, dhe kryesisht në punë.",
        "Ende 2021 zählte Deutschland 4,96 Millionen Pflegebedürftige. Mehr als die Hälfte von ihnen wurde allein von Angehörigen versorgt, ohne Pflegedienst. Wer das tut, ist am häufigsten zwischen 50 und 65, meist eine Frau und meist berufstätig."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("76% · 82%", "76% · 82%", "76 % · 82 %"), t: x("of women and of men who care, of working age, were in paid work (2020)", "e grave dhe e burrave që kujdesen, në moshë pune, ishin në punë me pagë (2020)", "der pflegenden Frauen und Männer im Erwerbsalter waren erwerbstätig (2020)") },
          { n: x("44.6% · 20.6%", "44,6% · 20,6%", "44,6 % · 20,6 %"), t: x("of working women and of working men who care gave at least ten hours a week to it", "e grave dhe e burrave në punë që kujdesen i jepnin kësaj të paktën dhjetë orë në javë", "der erwerbstätigen pflegenden Frauen und Männer pflegten mindestens zehn Stunden pro Woche") },
        ] },
        { type: "p", text: x(
          "The women who cared worked just under 29 hours a week on average, the men 39.5. Care in Germany is expected to last six years on average. Both numbers explain why the hard months are not a short episode: they are part of a working life, and they fall unevenly on women.",
          "Gratë që kujdeseshin punonin mesatarisht pak më pak se 29 orë në javë, burrat 39,5. Kujdesi në Gjermani pritet të zgjasë mesatarisht gjashtë vjet. Të dy numrat shpjegojnë pse muajt e vështirë nuk janë një episod i shkurtër: janë pjesë e një jete pune, dhe bien në mënyrë të pabarabartë mbi gratë.",
          "Pflegende Frauen arbeiteten im Schnitt knapp 29 Stunden pro Woche, Männer 39,5. Pflege dauert in Deutschland im Schnitt voraussichtlich sechs Jahre. Beide Zahlen zeigen, dass die schweren Monate keine kurze Episode sind: Sie gehören zu einem Arbeitsleben, und sie treffen Frauen ungleich stärker.") },
        { type: "callout", reading: true, text: x(
          "A manager who does not know about the care sees only the late arrivals.",
          "Një drejtues që nuk di për kujdesin sheh vetëm vonesat.",
          "Wer als Führungskraft von der Pflege nichts weiß, sieht nur die Verspätungen.") },
      ],
      note: x(
        "Advisory Board on Work-Care Reconciliation (2023), chapters 1 and 2: care statistics for 2021; Socio-Economic Panel (SOEP) data for 2020 on carers who give at least an hour per working day, 3 million women and 1.9 million men; the six years are a forecast from health insurance data for people needing care in 2019. Shares are of carers in each group.",
        "Këshilli Këshillimor për Pajtimin e Punës me Kujdesin (2023), kapitujt 1 dhe 2: statistikat e kujdesit për 2021; të dhënat e Panelit Socio-Ekonomik (SOEP) për 2020 për kujdestarët që japin të paktën një orë në ditë pune, 3 milionë gra dhe 1,9 milionë burra; gjashtë vjetët janë parashikim nga të dhënat e sigurimit shëndetësor për njerëzit në nevojë për kujdes më 2019. Përqindjet janë nga kujdestarët e çdo grupi.",
        "Unabhängiger Beirat für die Vereinbarkeit von Pflege und Beruf (2023), Kapitel 1 und 2: Pflegestatistik für 2021; Daten des Sozio-oekonomischen Panels (SOEP) für 2020 zu Pflegenden mit mindestens einer Stunde pro Arbeitstag, 3 Millionen Frauen und 1,9 Millionen Männer; die sechs Jahre sind eine Prognose aus Krankenkassendaten für 2019 Pflegebedürftige. Anteile an den Pflegenden der jeweiligen Gruppe."),
      source: ["carers-beirat-2023"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Planned for many,", "Planifikuar për shumë,", "Für viele geplant,"), x("used by few", "përdorur nga pak", "von wenigen genutzt")],
      lead: x(
        "When Germany introduced the carer's grant and the interest-free loan, the government estimated how many people would use them. The actual numbers stayed far below.",
        "Kur Gjermania futi pagesën për kujdestarët dhe huanë pa interes, qeveria vlerësoi sa njerëz do t'i përdornin. Numrat e vërtetë mbetën shumë më poshtë.",
        "Als Deutschland das Pflegeunterstützungsgeld und das zinslose Darlehen einführte, schätzte die Regierung, wie viele es nutzen würden. Die tatsächlichen Zahlen blieben weit darunter."),
      blocks: [
        { type: "hbars", max: 20000, source: ["carers-beirat-2023"],
          label: x("Expected and actual use of two German supports, number of people", "Përdorimi i pritur dhe i vërtetë i dy mbështetjeve gjermane, numri i njerëzve", "Erwartete und tatsächliche Nutzung zweier Hilfen in Deutschland, Zahl der Personen"),
          note: x(
            "Counts of applications or recipients, as reported by the Advisory Board (2023). Carer's grant: the federal estimate per year, applications in 2019, recipients in 2021. Loan: the take-up expected by 2018 and the loans approved in 2021.",
            "Numra aplikimesh ose përfituesish, siç i raporton Këshilli (2023). Pagesa për kujdestarët: vlerësimi federal në vit, aplikimet më 2019, përfituesit më 2021. Huaja: përdorimi i pritur deri më 2018 dhe huatë e miratuara më 2021.",
            "Zahl der Anträge oder Empfänger, wie der Beirat (2023) sie berichtet. Pflegeunterstützungsgeld: die Schätzung des Bundes pro Jahr, Anträge 2019, Empfänger 2021. Darlehen: die bis 2018 erwartete Nutzung und die 2021 bewilligten Darlehen."),
          items: [
            { k: x("Carer's grant, expected a year", "Pagesa për kujdestarët, e pritur në vit", "Pflegeunterstützungsgeld, erwartet pro Jahr"), v: 20000, n: th("20,000") },
            { k: x("Carer's grant, applications 2019", "Pagesa për kujdestarët, aplikime 2019", "Pflegeunterstützungsgeld, Anträge 2019"), v: 9000, n: th("9,000"), alert: true },
            { k: x("Carer's grant, recipients 2021 (just under)", "Pagesa për kujdestarët, përfitues 2021 (pak më pak)", "Pflegeunterstützungsgeld, Empfänger 2021 (knapp)"), v: 15000, n: th("15,000") },
            { k: x("Loan, take-up expected by 2018 (more than)", "Huaja, përdorimi i pritur deri më 2018 (më shumë se)", "Darlehen, bis 2018 erwartet (mehr als)"), v: 4200, n: th("4,200") },
            { k: x("Loan, approved 2021", "Huaja, e miratuar 2021", "Darlehen, bewilligt 2021"), v: 167, n: th("167"), alert: true },
          ] },
        { type: "p", text: x(
          "Nobody counts the ten-day absences themselves: they need not be reported. The Board estimates that about 18,000 people took one in 2019, twice the number who claimed the grant. And almost one carer in five works in a firm of up to 25 people, where the longer leaves are not a right.",
          "Askush nuk i numëron vetë mungesat dhjetëditore: nuk duhet të raportohen. Këshilli vlerëson se rreth 18.000 njerëz morën një të tillë më 2019, dyfishi i atyre që kërkuan pagesën. Dhe pothuajse një në pesë kujdestarë punon në një firmë me deri në 25 vetë, ku lejet më të gjata nuk janë e drejtë.",
          "Die zehntägigen Auszeiten selbst zählt niemand: Sie müssen nicht gemeldet werden. Der Beirat schätzt, dass 2019 rund 18.000 Menschen eine nahmen, doppelt so viele wie das Geld beantragten. Und fast jede fünfte pflegende Person arbeitet in einem Betrieb mit bis zu 25 Beschäftigten, wo die längeren Freistellungen kein Recht sind.") },
      ],
      note: x(
        "Advisory Board (2023), chapter 2. Between 2015 and 2019 the loans granted per year ranged from 87 to 259.",
        "Këshilli (2023), kapitulli 2. Nga 2015 deri më 2019, huatë e dhëna në vit shkuan nga 87 deri në 259.",
        "Beirat (2023), Kapitel 2. Zwischen 2015 und 2019 lagen die jährlich gewährten Darlehen zwischen 87 und 259."),
      source: ["carers-beirat-2023"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("A ladder", "Një shkallë", "Eine Leiter"), x("of five steps", "me pesë hapa", "mit fünf Stufen")],
      lead: x(
        "German law gives working carers a ladder from a few days to two years, for close relatives, in-laws and siblings included. Only the first step is paid. Since August 2022, EU law also asks every member state for five days of carers' leave a year.",
        "Ligji gjerman u jep punonjësve që kujdesen një shkallë nga disa ditë deri në dy vjet, për të afërmit e ngushtë, përfshirë vjehrrit dhe vëllezërit e motrat. Vetëm hapi i parë paguhet. Që nga gushti 2022, ligji i BE-së kërkon nga çdo shtet anëtar edhe pesë ditë leje kujdesi në vit.",
        "Das deutsche Recht gibt pflegenden Beschäftigten eine Leiter von wenigen Tagen bis zu zwei Jahren, für nahe Angehörige, Schwiegereltern und Geschwister eingeschlossen. Nur die erste Stufe ist bezahlt. Seit August 2022 verlangt das EU-Recht von jedem Mitgliedstaat außerdem fünf Tage Urlaub für pflegende Angehörige im Jahr."),
      blocks: [
        { type: "steps", items: [
          { h: x("Ask for flexibility", "Kërko fleksibilitet", "Flexibilität beantragen"), p: x("any carer may ask for flexible hours; a refusal must give reasons (EU)", "çdo kujdestar mund të kërkojë orar fleksibël; refuzimi duhet të ketë arsye (BE)", "jede pflegende Person darf flexible Arbeitszeit beantragen; eine Ablehnung ist zu begründen (EU)") },
          { h: x("Up to ten days", "Deri në dhjetë ditë", "Bis zu zehn Tage"), p: x("for an acute situation, in any firm; the grant pays 90% of lost net pay", "për një situatë akute, në çdo firmë; pagesa mbulon 90% të pagës neto të humbur", "bei akuter Lage, in jedem Betrieb; das Geld ersetzt 90 % des Nettoausfalls") },
          { h: x("Up to six months", "Deri në gjashtë muaj", "Bis zu sechs Monate"), p: x("full or partial leave, unpaid; employers of more than 15; ten working days' notice", "leje e plotë ose e pjesshme, pa pagë; punëdhënës me mbi 15 vetë; njoftim dhjetë ditë pune", "volle oder teilweise Freistellung, unbezahlt; ab 16 Beschäftigten; zehn Arbeitstage Ankündigung") },
          { h: x("Up to 24 months", "Deri në 24 muaj", "Bis zu 24 Monate"), p: x("at least 15 hours a week; employers of more than 25; eight weeks' notice", "të paktën 15 orë në javë; punëdhënës me mbi 25 vetë; njoftim tetë javë", "mindestens 15 Wochenstunden; ab 26 Beschäftigten; acht Wochen Ankündigung") },
          { h: x("End of life", "Fundi i jetës", "Lebensende"), p: x("up to three months to accompany a dying relative, with a doctor's certificate", "deri në tre muaj për të shoqëruar një të afërm që po vdes, me vërtetim mjeku", "bis zu drei Monate zur Begleitung in der letzten Lebensphase, mit ärztlichem Zeugnis") },
        ] },
        { type: "p", text: x(
          "The leaves together may not exceed 24 months per relative, and a loan can cover half the lost net pay. Twenty-four months cover about half of all home care situations; six months cover fewer than a quarter.",
          "Lejet së bashku nuk mund të kalojnë 24 muaj për çdo të afërm, dhe një hua mund të mbulojë gjysmën e pagës neto të humbur. Njëzet e katër muaj mbulojnë rreth gjysmën e të gjitha situatave të kujdesit në shtëpi; gjashtë muaj mbulojnë më pak se një të katërtën.",
          "Die Freistellungen zusammen dürfen 24 Monate je Angehörigen nicht überschreiten, und ein Darlehen kann die Hälfte des Nettoausfalls decken. Vierundzwanzig Monate reichen für gut die Hälfte aller häuslichen Pflegesituationen; sechs Monate für weniger als ein Viertel.") },
      ],
      note: x(
        "PflegeZG §§ 2–7; FPfZG §§ 2, 2a and 3; Directive (EU) 2019/1158, articles 6, 9 and 20. Small employers must answer a request within four weeks and give reasons for a refusal. The coverage shares are from the Advisory Board (2023), chapter 2.",
        "PflegeZG §§ 2–7; FPfZG §§ 2, 2a dhe 3; Direktiva (BE) 2019/1158, nenet 6, 9 dhe 20. Punëdhënësit e vegjël duhet t'i përgjigjen një kërkese brenda katër javësh dhe të arsyetojnë refuzimin. Pjesët e mbulimit janë nga Këshilli (2023), kapitulli 2.",
        "PflegeZG §§ 2–7; FPfZG §§ 2, 2a und 3; Richtlinie (EU) 2019/1158, Artikel 6, 9 und 20. Kleine Arbeitgeber müssen einen Antrag binnen vier Wochen beantworten und eine Ablehnung begründen. Die Anteile stammen vom Beirat (2023), Kapitel 2."),
      source: ["carers-pflegezg", "carers-fpfzg", "carers-directive-2019-1158", "carers-beirat-2023"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Fewer hours,", "Më pak orë,", "Weniger Stunden,"), x("not fewer jobs", "jo më pak punë", "nicht weniger Jobs")],
      lead: x(
        "A review of the international studies on care and work finds that carers rarely give up their job altogether: the chance of being employed is at most 5–10% lower than for people who do not care. What changes is the hours, the health of the carer and the day at work.",
        "Një përmbledhje e studimeve ndërkombëtare për kujdesin dhe punën gjen se kujdestarët rrallë e lënë punën krejtësisht: gjasa për të qenë në punë është më së shumti 5–10% më e ulët se te njerëzit që nuk kujdesen. Ajo që ndryshon janë orët, shëndeti i kujdestarit dhe dita në punë.",
        "Eine Übersicht über die internationalen Studien zu Pflege und Arbeit findet, dass Pflegende den Job selten ganz aufgeben: Die Wahrscheinlichkeit, erwerbstätig zu sein, ist höchstens 5–10 % niedriger als bei Menschen ohne Pflege. Was sich ändert, sind die Stunden, die Gesundheit der Pflegenden und der Arbeitstag."),
      blocks: [
        { type: "example", label: x("What the studies find (Bauer & Sousa-Poza, 2015)", "Çfarë gjejnë studimet (Bauer & Sousa-Poza, 2015)", "Was die Studien finden (Bauer & Sousa-Poza, 2015)"),
          rows: [
            { k: x("Hours", "Orët", "Stunden"), v: x("strong evidence that carers work fewer", "prova të forta se kujdestarët punojnë më pak", "starke Belege, dass Pflegende weniger arbeiten") },
            { k: x("Germany, 10 more hours of care a week", "Gjermani, 10 orë më shumë kujdes në javë", "Deutschland, 10 Stunden mehr Pflege pro Woche"), v: x("48 minutes less work (men), 35 (women)", "48 minuta më pak punë (burra), 35 (gra)", "48 Minuten weniger Arbeit (Männer), 35 (Frauen)") },
            { k: x("Who is hit hardest", "Kush goditet më shumë", "Wen es am stärksten trifft"), v: x("intensive and live-in carers, women, spouses", "kujdestarët intensivë dhe ata që jetojnë bashkë, gratë, bashkëshortët", "intensiv und im selben Haushalt Pflegende, Frauen, Ehepartner") },
          ],
          text: x(
            "In a Norwegian survey, carers reported coming late or leaving early (16%), rescheduling the working day (13%) and trouble concentrating (10%). Most coped by using saved holidays (31%) and flexible hours (15%); few cut their hours.",
            "Në një anketë norvegjeze, kujdestarët raportuan se vinin vonë ose iknin herët (16%), riorganizonin ditën e punës (13%) dhe kishin vështirësi përqendrimi (10%). Shumica e përballonin me pushimet e kursyera (31%) dhe orarin fleksibël (15%); pak i shkurtonin orët.",
            "In einer norwegischen Befragung berichteten Pflegende von Zuspätkommen oder früherem Gehen (16 %), umgeplanten Arbeitstagen (13 %) und Konzentrationsproblemen (10 %). Die meisten halfen sich mit angesparten Urlaubstagen (31 %) und flexiblen Arbeitszeiten (15 %); wenige kürzten ihre Stunden.") },
        { type: "callout", reading: true, text: x(
          "Saved holidays are a buffer that runs out. When they are gone, the hours go next.",
          "Pushimet e kursyera janë një rezervë që mbaron. Kur ikin ato, radhën e kanë orët.",
          "Angesparter Urlaub ist ein Puffer, der aufgebraucht wird. Danach gehen die Stunden.") },
      ],
      note: x(
        "Bauer & Sousa-Poza (2015). The German result (Meng, 2012) and the Norwegian survey (Gautun & Hagen, 2010) are given as the review reports them; the editors did not read them. Carers of children and parents at once are in No. 131. The callout is the editors' reading.",
        "Bauer & Sousa-Poza (2015). Rezultati gjerman (Meng, 2012) dhe anketa norvegjeze (Gautun & Hagen, 2010) jepen siç i raporton përmbledhja; redaksia nuk i lexoi. Kujdestarët e fëmijëve dhe prindërve njëkohësisht janë te Nr. 131. Kutia është lexim i redaksisë.",
        "Bauer & Sousa-Poza (2015). Das deutsche Ergebnis (Meng, 2012) und die norwegische Befragung (Gautun & Hagen, 2010) stehen so da, wie die Übersicht sie berichtet; die Redaktion hat sie nicht gelesen. Wer Kinder und Eltern zugleich versorgt: Nr. 131. Der Kasten ist die Lesart der Redaktion."),
      source: ["carers-bauer-sousapoza-2015"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Do you know", "A e dini", "Wissen Sie,"), x("who cares?", "kush kujdeset?", "wer pflegt?")],
      lead: x(
        "German guides for employers on work and care open with the same question: do you know how many of your employees care for a relative? Most firms cannot answer, and the short absences are counted nowhere. A team can start with a few numbers it already holds or can collect without names.",
        "Udhëzuesit gjermanë për punëdhënësit mbi punën dhe kujdesin nisin me të njëjtën pyetje: a e dini sa nga punonjësit tuaj kujdesen për një të afërm? Shumica e firmave nuk dinë të përgjigjen, dhe mungesat e shkurtra nuk numërohen askund. Një ekip mund të nisë me disa numra që i ka tashmë ose që mund t'i mbledhë pa emra.",
        "Deutsche Leitfäden für Arbeitgeber zu Pflege und Beruf beginnen mit derselben Frage: Wissen Sie, wie viele Ihrer Beschäftigten einen Angehörigen pflegen? Die meisten Betriebe können das nicht beantworten, und die kurzen Auszeiten werden nirgends gezählt. Ein Team kann mit einigen Zahlen beginnen, die es schon hat oder ohne Namen erheben kann."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Carers", "Kujdestarët", "Pflegende"), p: x("how many say they care, asked once a year without names", "sa thonë se kujdesen, pyetur një herë në vit pa emra", "wie viele angeben zu pflegen, einmal im Jahr anonym gefragt") },
          { h: x("Requests", "Kërkesat", "Anträge"), p: x("for flexible hours or leave; how many granted; reasons for each no", "për orar fleksibël ose leje; sa u pranuan; arsyet për çdo jo", "auf flexible Zeit oder Freistellung; wie viele bewilligt; Gründe für jedes Nein") },
          { h: x("Short absences", "Mungesat e shkurtra", "Kurze Auszeiten"), p: x("days taken under the ten-day rule, by month", "ditët e marra sipas rregullit të dhjetë ditëve, sipas muajit", "Tage nach der Zehn-Tage-Regel, pro Monat") },
          { h: x("Returns", "Kthimet", "Rückkehr"), p: x("who came back to their old hours after leave, and when", "kush u kthye në orët e veta pas lejes, dhe kur", "wer nach der Freistellung zu den alten Stunden zurückkehrte, und wann") },
          { h: x("Exits", "Largimet", "Abgänge"), p: x("leavers who name care as a reason in the exit talk", "ata që ikin dhe e përmendin kujdesin si arsye në bisedën e largimit", "Ausscheidende, die Pflege im Austrittsgespräch als Grund nennen") },
        ] },
        { type: "callout", reading: true, text: x(
          "A small number here is not good news until people know they may ask.",
          "Një numër i vogël këtu nuk është lajm i mirë derisa njerëzit të dinë se mund të kërkojnë.",
          "Eine kleine Zahl ist hier erst eine gute Nachricht, wenn alle wissen, dass sie fragen dürfen.") },
      ],
      note: x(
        "The opening question is one of four that the Advisory Board (2023, section 5.3) found in all regional guides for employers; the Board notes that short-term absence is subject to no reporting duty. The list is the editors' proposal. After flexible hours agreed for a set time, EU law gives the right to return to the earlier pattern (article 9). Health data on staff are personal data: count, do not name.",
        "Pyetja e parë është njëra nga katër që Këshilli (2023, seksioni 5.3) gjeti në të gjithë udhëzuesit rajonalë për punëdhënësit; Këshilli shënon se mungesa e shkurtër nuk ka asnjë detyrim raportimi. Lista është propozim i redaksisë. Pas një orari fleksibël të rënë dakord për një kohë të caktuar, ligji i BE-së jep të drejtën e kthimit në orarin e mëparshëm (neni 9). Të dhënat shëndetësore të stafit janë të dhëna personale: numëro, mos emërto.",
        "Die Eingangsfrage ist eine von vier, die der Beirat (2023, Abschnitt 5.3) in allen regionalen Leitfäden für Arbeitgeber fand; der Beirat hält fest, dass die kurzzeitige Arbeitsverhinderung keiner Meldepflicht unterliegt. Die Liste ist ein Vorschlag der Redaktion. Nach befristet vereinbarter flexibler Arbeitszeit gibt das EU-Recht das Recht auf Rückkehr zum früheren Arbeitsmuster (Artikel 9). Gesundheitsdaten von Beschäftigten sind personenbezogen: zählen, nicht benennen."),
      source: ["carers-beirat-2023", "carers-directive-2019-1158"],
    },
    {
      id: "tool", tool: "/tools/skills-matrix/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Cover before", "Zëvendësimi para se", "Vertretung, bevor"), x("the call comes", "të vijë telefonata", "der Anruf kommt")],
      lead: x(
        "Skills Matrix rates each person on each task from 0, not trained, to 4, can train, and shows per shift where a task hangs on one person: a holiday, a sick day or a resignation stops it overnight. A carer's call is the same kind of day. The time to train the second person is before it comes.",
        "Skills Matrix vlerëson çdo person për çdo detyrë nga 0, i patrajnuar, deri në 4, mund të trajnojë, dhe tregon për çdo turn ku një detyrë varet nga një person: një pushim, një ditë sëmundjeje ose një dorëheqje e ndalin brenda natës. Telefonata e një kujdestari është i njëjti lloj dite. Koha për të trajnuar personin e dytë është para se të vijë.",
        "Skills Matrix bewertet jede Person für jede Aufgabe von 0, nicht geschult, bis 4, kann schulen, und zeigt pro Schicht, wo eine Aufgabe an einer Person hängt: ein Urlaub, ein Krankheitstag oder eine Kündigung stoppt sie über Nacht. Der Anruf bei einer pflegenden Person ist dieselbe Art Tag. Die Zeit, die zweite Person zu schulen, ist davor."),
      blocks: [
        { type: "form", items: [
          { h: x("What is needed", "Çfarë nevojitet", "Was gebraucht wird"), hint: x("hours, days or a pattern; from when, for how long", "orë, ditë ose një model; nga kur, për sa kohë", "Stunden, Tage oder ein Muster; ab wann, wie lange") },
          { h: x("The option", "Mundësia", "Die Option"), hint: x("flexible hours, ten days, leave or shorter hours; notice date", "orar fleksibël, dhjetë ditë, leje ose më pak orë; data e njoftimit", "flexible Zeit, zehn Tage, Freistellung oder weniger Stunden; Ankündigungsdatum") },
          { h: x("Tasks to cover", "Detyrat për t'u mbuluar", "Aufgaben zur Vertretung"), hint: x("which tasks, which shifts; who is at level 3 or 4", "cilat detyra, cilat turne; kush është në nivelin 3 ose 4", "welche Aufgaben, welche Schichten; wer hat Stufe 3 oder 4") },
          { h: x("Training", "Trajnimi", "Einarbeitung"), hint: x("who trains whom, by when, signed off by", "kush trajnon kë, deri kur, miratuar nga", "wer schult wen, bis wann, abgezeichnet von") },
          { h: x("Contact while away", "Kontakti gjatë mungesës", "Kontakt in der Abwesenheit"), hint: x("whether, how often, through whom; the person decides", "nëse, sa shpesh, nëpërmjet kujt; vendos personi", "ob, wie oft, über wen; die Person entscheidet") },
          { h: x("Review", "Rishikimi", "Überprüfung"), hint: x("date to look again at hours and cover", "data për të parë sërish orët dhe zëvendësimin", "Datum, um Stunden und Vertretung erneut anzusehen") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal and has not been tested; staying in contact during leave is one of the Advisory Board's points for small firms (2023, section 5.3). Skills Matrix records skills and cover, not care or health; keep the reason for an absence out of it. It is not legal advice.",
        "Formulari është propozim i redaksisë dhe nuk është provuar; mbajtja e kontaktit gjatë lejes është një nga pikat e Këshillit për firmat e vogla (2023, seksioni 5.3). Skills Matrix regjistron aftësitë dhe zëvendësimin, jo kujdesin ose shëndetin; mbaje arsyen e mungesës jashtë tij. Nuk është këshillë ligjore.",
        "Das Formular ist ein Vorschlag der Redaktion und nicht erprobt; Kontakt während der Freistellung ist einer der Punkte des Beirats für kleine Betriebe (2023, Abschnitt 5.3). Skills Matrix erfasst Fähigkeiten und Vertretung, nicht Pflege oder Gesundheit; der Grund einer Abwesenheit gehört nicht hinein. Es ist keine Rechtsberatung."),
      source: ["carers-beirat-2023"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
