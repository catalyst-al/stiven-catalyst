// Nga terreni (From the Floor, Aus der Praxis), issue 4, December 2026: The people who leave. Written in the format
// of the Management Review (lib/weekly/issues), drawn by the same pages under the name of the magazine
// (src/_data/magazine.js). The trend and the research are the editors', from the sources below, several of them
// checked already for the Management Review (Nos. 14, 24, 35); "From the floor" is passages from Stiven Janaqi's own
// essays, shortened, not rewritten. The Albanian draft and its fact check: docs/revista/numri-04.md.
import { x, pc } from "../weekly/common.js";

// "30.4%" in English, "30,4%" in Albanian, "30,4 %" in German.
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 4,
  slug: "nga-terreni-04",
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The people", "Njerëzit", "Die Leute,"), x("who leave", "që ikin", "die gehen")],
  sub: x(
    "Who does the work in logistics and hospitality, why people leave in their first months, what the first weeks can change, answers from the floor, and a skills matrix.",
    "Kush e bën punën në logjistikë dhe hoteleri, pse njerëzit ikin në muajt e parë, çfarë mund të ndryshojnë javët e para, përgjigje nga terreni, dhe një matricë e aftësive.",
    "Wer in Logistik und Gastgewerbe die Arbeit macht, warum Menschen in den ersten Monaten gehen, was die ersten Wochen ändern können, Antworten aus der Praxis und eine Qualifikationsmatrix."),
  // For Publications and the lists of issues.
  lead: x(
    "In logistics and hospitality, finding people is only half of the work. The other half is keeping them past the first months.",
    "Në logjistikë dhe hoteleri, të gjesh njerëz është vetëm gjysma e punës. Gjysma tjetër është t'i mbash përtej muajve të parë.",
    "In Logistik und Gastgewerbe ist es nur die halbe Arbeit, Leute zu finden. Die andere Hälfte ist, sie über die ersten Monate hinaus zu halten."),
  seo: x(
    "Labour shortage in German logistics and hospitality, the research on early turnover and onboarding, answers from the floor and a skills matrix.",
    "Mungesa e fuqisë punëtore në logjistikën dhe hotelerinë gjermane, kërkimet për largimet e hershme dhe hyrjen në punë, përgjigje nga terreni dhe matrica e aftësive.",
    "Personalmangel in Logistik und Gastgewerbe in Deutschland, die Forschung zu frühen Abgängen und Einarbeitung, Antworten aus der Praxis und eine Qualifikationsmatrix."),
  feature: x(
    "Almost half of the people employed in German hospitality, and nearly a third of truck drivers, have a foreign citizenship. Issue 4 counts who does the work, then turns to the research on why people leave early and what the first weeks can change. Stiven Janaqi answers from the floor, and the skills matrix closes the issue.",
    "Gati gjysma e të punësuarve në hotelerinë gjermane, dhe pothuajse një e treta e shoferëve të kamionëve, kanë shtetësi të huaj. Numri 4 numëron kush e bën punën, pastaj kthehet te kërkimet për pse njerëzit ikin herët dhe çfarë mund të ndryshojnë javët e para. Stiven Janaqi përgjigjet nga terreni, dhe numri mbyllet me matricën e aftësive.",
    "Fast die Hälfte der Beschäftigten im deutschen Gastgewerbe und knapp ein Drittel der Berufskraftfahrer haben eine ausländische Staatsangehörigkeit. Ausgabe 4 zählt, wer die Arbeit macht, und wendet sich dann der Forschung zu, warum Menschen früh gehen und was die ersten Wochen ändern können. Stiven Janaqi antwortet aus der Praxis; die Qualifikationsmatrix schließt die Ausgabe ab."),
  figure: { n: pcd("44.9"), by: "DEHOGA, 2026", t: x(
    "of employees subject to social insurance in German hospitality had a foreign citizenship at the end of 2025, against 16.8% across the economy.",
    "e të punësuarve me sigurime shoqërore në hotelerinë gjermane kishin shtetësi të huaj në fund të vitit 2025, kundrejt 16,8% në gjithë ekonominë.",
    "der sozialversicherungspflichtig Beschäftigten im deutschen Gastgewerbe hatten Ende 2025 eine ausländische Staatsangehörigkeit, gegenüber 16,8 % in der Gesamtwirtschaft.") },
  teasers: [
    { page: "trend", kicker: x("Trend of the month", "Trendi i muajit", "Trend des Monats"),
      title: x("Who does the work", "Kush e bën punën", "Wer die Arbeit macht") },
    { page: "leavers", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Before they go", "Para se të ikin", "Bevor sie gehen") },
    { page: "floor", kicker: x("From the floor", "Si e shoh nga terreni", "Aus der Praxis"),
      title: x("One job, one version", "Një punë, një version", "Ein Job, eine Version") },
  ],
  sources: [
    { id: "balm-2025", lang: "de", by: "Bundesamt für Logistik und Mobilität (BALM)", year: 2025, title: "Marktbeobachtung Güterverkehr: Auswertung der Arbeitsbedingungen in Güterverkehr und Logistik 2024 – Fahrerberufe", url: "https://www.ihk.de/blueprint/servlet/resource/blob/6410972/165faa20dd40c58b9a45d5416f9a98a6/marktbeobachtung-gueterkraftverkehr-januar-2025-balm-data.pdf" },
    { id: "dehoga-2026", lang: "de", by: "DEHOGA Bundesverband", year: 2026, title: "DEHOGA-Zahlenspiegel II/2026", url: "https://www.dehoga.de/fileadmin/user_upload/Statistik/DEHOGA-Zahlenspiegel_2._Quartal_2026.pdf" },
    { id: "iab-2026", lang: "de", by: "Institut für Arbeitsmarkt- und Berufsforschung (IAB)", year: 2026, title: "IAB-Stellenerhebung: Zahl der offenen Stellen sinkt im dritten Quartal 2026 unter die Millionenschwelle", url: "https://iab.de/presseinfo/iab-stellenerhebung-zahl-der-offenen-stellen-sinkt-im-dritten-quartal-2026-unter-die-millionenschwelle/" },
    { id: "ba-presse-2026", lang: "de", by: "Bundesagentur für Arbeit", year: 2026, title: "Fachkräfte bleiben knapp: Zuwanderung gewinnt weiter an Bedeutung, Presseinfo Nr. 32", url: "https://www.arbeitsagentur.de/presse/2026-32-fachkraefte-bleiben-knapp-zuwanderung-gewinnt-weiter-an-bedeutung" },
    { id: "gallup-turnover-2024", by: "Corey Tatel & Ben Wigert, Gallup", year: 2024, title: "42% of Employee Turnover Is Preventable but Often Ignored", url: "https://www.gallup.com/workplace/646538/employee-turnover-preventable-often-ignored.aspx" },
    { id: "bls-nlsy79-2025", by: "U.S. Bureau of Labor Statistics", year: 2025, title: "Number of Jobs, Labor Market Experience, Marital Status, and Health for those Born 1957-1964", url: "https://www.bls.gov/news.release/archives/nlsoy_08262025.htm" },
    { id: "klinghoffer-2019", by: "Dawn Klinghoffer, Candice Young & Dave Haspas, Harvard Business Review", year: 2019, title: "Every New Employee Needs an Onboarding “Buddy”", url: "https://hbr.org/2019/06/every-new-employee-needs-an-onboarding-buddy" },
    { id: "gallup-onboarding-2019", by: "Gallup", year: 2019, title: "Create an Exceptional Onboarding Journey for Your New Employees", url: "https://www.gallup.com/workplace/247091/create-exceptional-onboarding-journey-new-employees.aspx" },
    { id: "bauer-2007", by: "Talya N. Bauer et al., Journal of Applied Psychology", year: 2007, title: "Newcomer adjustment during organizational socialization: A meta-analytic review of antecedents, outcomes, and methods", url: "https://doi.org/10.1037/0021-9010.92.3.707",
      via: x("Abstract (PDXScholar, PubMed)", "abstraktit (PDXScholar, PubMed)", "das Abstract (PDXScholar, PubMed)") },
    { id: "twi-report-1945", by: "War Manpower Commission, Bureau of Training, Training Within Industry Service", year: 1945, title: "The Training Within Industry Report, 1940-1945", url: "https://www.govinfo.gov/content/pkg/GOVPUB-PR32_5200-00275cf1fd80a1d51995ae716fd38f34/html/GOVPUB-PR32_5200-00275cf1fd80a1d51995ae716fd38f34.htm" },
  ],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Many teams plan next year's staffing in December. In logistics and hospitality the hardest line of that plan is people: finding them, and keeping them past the first months. This issue asks who does the work today, why people leave, and what a manager can do in the first weeks.",
        "Shumë ekipe e planifikojnë në dhjetor stafin e vitit që vjen. Në logjistikë dhe hoteleri, rreshti më i vështirë i atij plani janë njerëzit: t'i gjesh, dhe t'i mbash përtej muajve të parë. Ky numër pyet kush e bën punën sot, pse njerëzit ikin, dhe çfarë mund të bëjë një menaxher në javët e para.",
        "Viele Teams planen im Dezember das Personal für das nächste Jahr. In Logistik und Gastgewerbe ist die schwierigste Zeile dieses Plans der Mensch: Leute zu finden und sie über die ersten Monate hinaus zu halten. Diese Ausgabe fragt, wer heute die Arbeit macht, warum Menschen gehen und was eine Führungskraft in den ersten Wochen tun kann."),
      body: x(
        "At the end of 2025, 44.9% of the employees in German hospitality had a foreign citizenship; among truck drivers the share almost doubled, from 15.6% in 2016 to 30.4% in 2023, and a vacancy for a driver took 196 days to fill. Finding people is only half of it: of the jobs Americans started at 18 to 24, 61% ended within a year, and 42% of those who left said their employer could have kept them. Stiven Janaqi answers from the floor, and the skills matrix closes the issue.",
        "Në fund të vitit 2025, 44,9% e të punësuarve në hotelerinë gjermane kishin shtetësi të huaj; te shoferët e kamionëve pjesa pothuajse u dyfishua, nga 15,6% më 2016 në 30,4% më 2023, dhe një vend pune për shofer u desh 196 ditë për t'u plotësuar. Të gjesh njerëz është vetëm gjysma: nga punët që amerikanët nisën në moshën 18 deri në 24 vjeç, 61% mbaruan brenda një viti, dhe 42% e atyre që ikën thanë se punëdhënësi mund t'i kishte mbajtur. Stiven Janaqi përgjigjet nga terreni, dhe numri mbyllet me matricën e aftësive.",
        "Ende 2025 hatten 44,9 % der Beschäftigten im deutschen Gastgewerbe eine ausländische Staatsangehörigkeit; bei den Berufskraftfahrern verdoppelte sich der Anteil fast, von 15,6 % im Jahr 2016 auf 30,4 % im Jahr 2023, und eine Fahrerstelle zu besetzen dauerte 196 Tage. Leute zu finden ist nur die Hälfte: Von den Jobs, die Amerikaner mit 18 bis 24 Jahren begannen, endeten 61 % innerhalb eines Jahres, und 42 % derer, die gingen, sagten, ihr Arbeitgeber hätte sie halten können. Stiven Janaqi antwortet aus der Praxis, und die Qualifikationsmatrix schließt die Ausgabe."),
    },
    {
      id: "trend",
      kicker: x("Trend of the month", "Trendi i muajit", "Trend des Monats"),
      title: [x("Who does", "Kush e bën", "Wer die"), x("the work", "punën", "Arbeit macht")],
      lead: x(
        "Among truck drivers in Germany, the share with a foreign citizenship almost doubled in seven years: from 15.6% at the end of 2016 to 30.4% at the end of 2023. From 2021 to 2023 the number of German drivers fell by 33,589; the number of foreign drivers rose by 19,955.",
        "Te shoferët e kamionëve në Gjermani, pjesa me shtetësi të huaj pothuajse u dyfishua në shtatë vjet: nga 15,6% në fund të vitit 2016 në 30,4% në fund të vitit 2023. Nga 2021 deri në 2023, numri i shoferëve gjermanë ra me 33.589; numri i shoferëve të huaj u rrit me 19.955.",
        "Bei den Berufskraftfahrern in Deutschland hat sich der Anteil mit ausländischer Staatsangehörigkeit in sieben Jahren fast verdoppelt: von 15,6 % Ende 2016 auf 30,4 % Ende 2023. Von 2021 bis 2023 sank die Zahl der deutschen Fahrer um 33.589; die Zahl der ausländischen stieg um 19.955."),
      blocks: [
        { type: "line", min: 10, max: 35, ticks: [10, 20, 30], height: 118, source: ["balm-2025"],
          label: x("Truck drivers in Germany with a foreign citizenship, % (2016–2023)", "Shoferët e kamionëve në Gjermani me shtetësi të huaj, % (2016–2023)", "Berufskraftfahrer in Deutschland mit ausländischer Staatsangehörigkeit, % (2016–2023)"),
          points: [
            { k: "2016", v: 15.6, n: pcd("15.6") },
            { k: "2017", v: 18.1, n: pcd("18.1") },
            { k: "2018", v: 20.8, n: pcd("20.8") },
            { k: "2019", v: 22.8, n: pcd("22.8") },
            { k: "2020", v: 24.3, n: pcd("24.3") },
            { k: "2021", v: 26.1, n: pcd("26.1") },
            { k: "2022", v: 28.6, n: pcd("28.6") },
            { k: "2023", v: 30.4, n: pcd("30.4") },
          ] },
        { type: "p", text: x(
          "In hospitality the share is higher still. At the end of 2025, 44.9% of employees subject to social insurance had a foreign citizenship, against 16.8% across the whole economy; in hotels it was 37.6%.",
          "Në hoteleri pjesa është edhe më e lartë. Në fund të vitit 2025, 44,9% e të punësuarve me sigurime shoqërore kishin shtetësi të huaj, kundrejt 16,8% në gjithë ekonominë; në hotele ishte 37,6%.",
          "Im Gastgewerbe ist der Anteil noch höher. Ende 2025 hatten 44,9 % der sozialversicherungspflichtig Beschäftigten eine ausländische Staatsangehörigkeit, gegenüber 16,8 % in der Gesamtwirtschaft; in der Hotellerie waren es 37,6 %.") },
        { type: "callout", reading: true, text: x(
          "In both sectors the work rests more and more on people who first have to find their way into a new job, a new language and a new team.",
          "Në të dy sektorët puna mbështetet gjithnjë e më shumë te njerëz që fillimisht duhet ta gjejnë rrugën në një punë të re, një gjuhë të re dhe një ekip të ri.",
          "In beiden Branchen ruht die Arbeit immer mehr auf Menschen, die sich erst in einen neuen Job, eine neue Sprache und ein neues Team hineinfinden müssen.") },
      ],
      note: x(
        "Drivers: occupational group 5212 (goods transport, truck), employees subject to social insurance on 31 December. Shares for 2016–2020: 100 minus the German share in BALM's figure 2. Hospitality: BA data for 31 December 2025, as DEHOGA's Zahlenspiegel II/2026 gives them.",
        "Shoferët: grupi profesional 5212 (transport mallrash, kamion), të punësuar me sigurime shoqërore më 31 dhjetor. Pjesët për 2016–2020: 100 minus pjesa e gjermanëve në figurën 2 të BALM-it. Hoteleria: të dhënat e BA-së për 31 dhjetor 2025, siç i jep Zahlenspiegel II/2026 i DEHOGA-s.",
        "Fahrer: Berufsgruppe 5212 (Güterverkehr/Lkw), sozialversicherungspflichtig Beschäftigte am 31. Dezember. Anteile 2016–2020: 100 minus der deutsche Anteil in Abbildung 2 des BALM. Gastgewerbe: Daten der BA zum 31. Dezember 2025 nach dem DEHOGA-Zahlenspiegel II/2026."),
      source: ["balm-2025", "dehoga-2026"],
    },
    {
      id: "gap",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The gap", "Boshllëku", "Die Lücke"), x("stays", "mbetet", "bleibt")],
      lead: x(
        "The labour market as a whole has cooled: in the third quarter of 2026 the IAB counted about 952,100 vacancies in Germany, 8% fewer than a year earlier. Some occupations stay short all the same: in September 2026 the Federal Employment Agency again named cooks and truck drivers among those it is looking for.",
        "Tregu i punës në tërësi është ftohur: në tremujorin e tretë të 2026-s, IAB-i numëroi rreth 952.100 vende të lira pune në Gjermani, 8% më pak se një vit më parë. Megjithatë disa profesione mbeten në mungesë: në shtator 2026, Agjencia Federale e Punësimit përmendi sërish kuzhinierët dhe shoferët e kamionëve ndër ata që kërkohen.",
        "Der Arbeitsmarkt insgesamt hat sich abgekühlt: Im dritten Quartal 2026 zählte das IAB rund 952.100 offene Stellen in Deutschland, 8 % weniger als ein Jahr zuvor. Manche Berufe bleiben trotzdem knapp: Im September 2026 nannte die Bundesagentur für Arbeit erneut Köche und Berufskraftfahrer unter den gesuchten Berufen."),
      blocks: [
        { type: "columns", max: 200, height: 112, source: ["balm-2025"],
          label: x("Days to fill a vacancy, August 2023 to July 2024", "Ditë për të plotësuar një vend pune, gusht 2023 deri korrik 2024", "Tage bis zur Besetzung einer Stelle, August 2023 bis Juli 2024"),
          items: [
            { k: x("Road vehicle drivers", "Drejtuesit e mjeteve rrugore", "Fahrzeugführung im Straßenverkehr"), v: 196, n: "196", alert: true },
            { k: x("All occupations", "Të gjitha profesionet", "Alle Berufe"), v: 148, n: "148" },
          ] },
        { type: "stats", cols: 3, items: [
          { n: pcd("2.6"), t: x("of truck drivers were under 25 in 2023", "e shoferëve të kamionëve ishin nën 25 vjeç më 2023", "der Berufskraftfahrer waren 2023 unter 25") },
          { n: pcd("55.3"), t: x("foreign citizens among employees of restaurants, end of 2025", "shtetas të huaj ndër të punësuarit e restoranteve, fund i 2025", "Ausländer unter den Beschäftigten der Speisengastronomie, Ende 2025") },
          { n: pc(14), t: x("foreign citizens in shortage occupations, from 7% in 2014", "shtetas të huaj në profesionet me mungesë, nga 7% më 2014", "Ausländer in Engpassberufen, nach 7 % im Jahr 2014") },
        ] },
        { type: "callout", reading: true, text: x(
          "Fewer vacancies overall do not make the hard jobs easier to fill. For a driver, a vacancy stays open for more than six months.",
          "Më pak vende të lira në tërësi nuk i bëjnë më të lehta për t'u plotësuar punët e vështira. Për një shofer, vendi i lirë mbetet hapur më shumë se gjashtë muaj.",
          "Weniger offene Stellen insgesamt machen die schweren Jobs nicht leichter zu besetzen. Für einen Fahrer bleibt eine Stelle mehr als sechs Monate offen.") },
      ],
      note: x(
        "Vacancies: IAB job vacancy survey, answers from 8,033 employers. Days to fill: the completed vacancy period in BA data, moving annual average. Restaurants: food-led gastronomy in the BA's classification.",
        "Vendet e lira: anketa e IAB-it për vendet e lira të punës, përgjigje nga 8.033 punëdhënës. Ditët: periudha e përfunduar e vendit të lirë në të dhënat e BA-së, mesatare vjetore lëvizëse. Restorantet: gastronomia me fokus ushqimin sipas klasifikimit të BA-së.",
        "Offene Stellen: IAB-Stellenerhebung, Antworten von 8.033 Arbeitgebern. Tage: abgeschlossene Vakanzzeit nach Daten der BA, gleitender Jahresdurchschnitt. Speisengastronomie: speisengeprägte Gastronomie nach der Einteilung der BA."),
      source: ["iab-2026", "ba-presse-2026", "balm-2025", "dehoga-2026"],
    },
    {
      id: "leavers",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Before", "Para se", "Bevor"), x("they go", "të ikin", "sie gehen")],
      lead: x(
        "In late 2023 Gallup asked 717 Americans who had left an employer voluntarily in the previous twelve months whether anything could have kept them.",
        "Në fund të vitit 2023, Gallup-i pyeti 717 amerikanë që kishin ikur vullnetarisht nga një punëdhënës në dymbëdhjetë muajt e mëparshëm nëse diçka mund t'i kishte mbajtur.",
        "Ende 2023 fragte Gallup 717 Amerikaner, die in den zwölf Monaten davor freiwillig einen Arbeitgeber verlassen hatten, ob sie etwas hätte halten können."),
      blocks: [
        { type: "donut", v: 42, n: pc(42), source: ["gallup-turnover-2024"], t: x(
          "said their manager or organisation could have done something to keep them.",
          "thanë se menaxheri ose organizata mund të kishte bërë diçka për t'i mbajtur.",
          "sagten, Führungskraft oder Organisation hätten etwas tun können, um sie zu halten.") },
        { type: "hbars", max: 70, source: ["bls-nlsy79-2025"],
          label: x("Jobs that ended within a year, by age when the job began (US, jobs started 1978–2022)", "Punë që mbaruan brenda një viti, sipas moshës kur nisi puna (SHBA, punë të nisura 1978–2022)", "Jobs, die innerhalb eines Jahres endeten, nach Alter bei Jobbeginn (USA, begonnen 1978–2022)"),
          items: [
            { k: x("Age 18–24", "18–24 vjeç", "18–24 Jahre"), v: 61, n: pc(61), alert: true },
            { k: x("Age 25–34", "25–34 vjeç", "25–34 Jahre"), v: 41.7, n: pcd("41.7") },
            { k: x("Age 45–54", "45–54 vjeç", "45–54 Jahre"), v: 21, n: pc(21) },
          ] },
        { type: "callout", reading: true, text: x(
          "Many jobs end early, and many departures were not inevitable. The first months are where a manager can still act.",
          "Shumë punë mbarojnë herët, dhe shumë largime nuk ishin të pashmangshme. Muajt e parë janë koha kur një menaxher mund të veprojë ende.",
          "Viele Jobs enden früh, und viele Abgänge waren nicht unvermeidlich. In den ersten Monaten kann eine Führungskraft noch handeln.") },
      ],
      note: x(
        "45% of the leavers said no manager or leader had talked with them about their satisfaction, performance or future in the three months before they left. BLS: jobs held by Americans born 1957–1964; a job ends for any reason, a resignation, a layoff or the end of a contract. Both read in the full text.",
        "45% e atyre që ikën thanë se asnjë menaxher ose drejtues nuk kishte folur me ta për kënaqësinë, performancën ose të ardhmen e tyre në tre muajt para largimit. BLS: punët e amerikanëve të lindur 1957–1964; një punë mbaron për çdo arsye, dorëheqje, pushim nga puna ose mbarim kontrate. Të dyja të lexuara në tekstin e plotë.",
        "45 % der Ausgeschiedenen sagten, in den drei Monaten vor ihrem Weggang habe keine Führungskraft mit ihnen über Zufriedenheit, Leistung oder Zukunft gesprochen. BLS: Jobs von Amerikanern der Jahrgänge 1957–1964; ein Job endet aus jedem Grund, durch Kündigung, Entlassung oder Vertragsende. Beide im Volltext gelesen."),
      source: ["gallup-turnover-2024", "bls-nlsy79-2025"],
    },
    {
      id: "onboarding",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The first", "Javët", "Die ersten"), x("weeks", "e para", "Wochen")],
      lead: x(
        "A large software company tried a buddy, a colleague who accompanies the new person, in a pilot with 600 employees. The more often new hires met their buddy in the first 90 days, the more of them said the buddy had helped them become productive quickly.",
        "Një kompani e madhe softueri provoi një buddy, një koleg që e shoqëron të riun, në një pilot me 600 punonjës. Sa më shpesh takoheshin të rinjtë me buddy-n në 90 ditët e para, aq më shumë prej tyre thanë se ai i kishte ndihmuar të bëheshin shpejt produktivë.",
        "Ein großes Softwareunternehmen erprobte einen Buddy, eine Kollegin oder einen Kollegen, die Neue begleiten, in einem Pilotprojekt mit 600 Beschäftigten. Je öfter sich Neue in den ersten 90 Tagen mit ihrem Buddy trafen, desto mehr von ihnen sagten, er habe ihnen geholfen, schnell produktiv zu werden."),
      blocks: [
        { type: "columns", max: 100, height: 110, source: ["klinghoffer-2019"],
          label: x("Said their buddy helped them become productive quickly, by meetings in 90 days (2019)", "Thanë se buddy-u i ndihmoi të bëheshin shpejt produktivë, sipas takimeve në 90 ditë (2019)", "Sagten, der Buddy habe ihnen geholfen, schnell produktiv zu werden, nach Treffen in 90 Tagen (2019)"),
          items: [
            { k: x("At least once", "Të paktën një herë", "Mindestens einmal"), v: 56, n: pc(56) },
            { k: x("2–3 times", "2–3 herë", "2–3 Mal"), v: 73, n: pc(73) },
            { k: x("4–8 times", "4–8 herë", "4–8 Mal"), v: 86, n: pc(86) },
            { k: x("More than 8", "Më shumë se 8", "Mehr als 8"), v: 97, n: pc(97), alert: true },
          ] },
        { type: "donut", v: 29, n: pc(29), source: ["gallup-onboarding-2019"], t: x(
          "of new hires say that after onboarding they feel fully prepared and supported to excel in their new role.",
          "e të punësuarve të rinj thonë se pas hyrjes në punë ndihen plotësisht të përgatitur dhe të mbështetur për t'ia dalë mirë në rolin e ri.",
          "der neu Eingestellten sagen, dass sie sich nach der Einarbeitung voll vorbereitet und unterstützt fühlen, um in der neuen Rolle zu glänzen.") },
        { type: "callout", reading: true, text: x(
          "The first weeks decide whether a new person understands the role, trusts themselves in it and is accepted by the team.",
          "Javët e para vendosin nëse i riu e kupton rolin, i beson vetes në të dhe pranohet nga ekipi.",
          "Die ersten Wochen entscheiden, ob ein neuer Mensch die Rolle versteht, sich in ihr etwas zutraut und vom Team angenommen wird.") },
      ],
      note: x(
        "The buddy pilot: the new hires' own assessment; a link with the number of meetings, not proof of cause. A meta-analysis of 70 samples of newcomers found that role clarity, self-efficacy and acceptance by colleagues carry the effect of socialisation tactics on satisfaction, performance, intention to stay and turnover (abstract only).",
        "Piloti i buddy-t: vlerësimi i vetë të rinjve; lidhje me numrin e takimeve, jo provë shkaku. Një meta-analizë me 70 mostra të ardhurish të rinj gjeti se qartësia e rolit, besimi te vetja dhe pranimi nga kolegët e bartin efektin e taktikave të socializimit te kënaqësia, performanca, synimi për të qëndruar dhe largimi (vetëm abstrakti).",
        "Buddy-Pilot: Selbsteinschätzung der Neuen; ein Zusammenhang mit der Zahl der Treffen, kein Beleg für Ursache. Eine Metaanalyse mit 70 Stichproben neuer Beschäftigter fand, dass Rollenklarheit, Selbstwirksamkeit und Akzeptanz durch Kollegen die Wirkung der Sozialisationstaktiken auf Zufriedenheit, Leistung, Bleibeabsicht und Fluktuation tragen (nur Abstract)."),
      source: ["klinghoffer-2019", "gallup-onboarding-2019", "bauer-2007"],
    },
    {
      id: "floor",
      kicker: x("From the floor", "Si e shoh nga terreni", "Aus der Praxis"),
      title: [x("One job,", "Një punë,", "Ein Job,"), x("one version", "një version", "eine Version")],
      lead: x(
        "Stiven Janaqi has been a Team Leader and an Area Manager in last-mile logistics and works today as a Night Auditor in hospitality.",
        "Stiven Janaqi ka qenë Team Leader dhe Area Manager në logjistikën e miljes së fundit, dhe sot punon si Night Auditor në hoteleri.",
        "Stiven Janaqi war Team Leader und Area Manager in der Last-Mile-Logistik und arbeitet heute als Night Auditor in der Hotellerie."),
      blocks: [
        { type: "qa", sign: "Stiven Janaqi", items: [
          { q: x("What does a new person see in the first days that the others no longer see?", "Çfarë sheh një i porsaardhur në ditët e para që të tjerët nuk e shohin më?", "Was sieht ein neuer Mensch in den ersten Tagen, das die anderen nicht mehr sehen?"), a: [
            x("What struck me most was that the information existed but was scattered: checklists, separate documents, screenshots, videos, and explanations that experienced people knew almost by heart.",
              "Ajo që më ra më shumë në sy ishte se informacioni ekzistonte, por ishte i shpërndarë: lista kontrolli, dokumente të veçanta, pamje ekrani, video dhe shpjegime që njerëzit me përvojë i dinin pothuajse përmendësh.",
              "Am meisten fiel mir auf, dass die Information vorhanden war, aber verstreut: Checklisten, einzelne Dokumente, Screenshots, Videos und Erklärungen, die erfahrene Leute fast auswendig kannten."),
            x("You see this better in your first days than after a year. By then you know the answers by heart, and you no longer notice that the document does not give them to you. That is why a new person's first days are a source of information most organisations waste.",
              "Këtë e sheh më mirë në ditët e para sesa pas një viti. Pas një viti i di përgjigjet përmendësh dhe nuk e vë më re që dokumenti nuk t'i jep. Prandaj ditët e para të një të porsaardhuri janë një burim informacioni që shumica e organizatave e shpërdorojnë.",
              "Das sieht man in den ersten Tagen besser als nach einem Jahr. Dann kennt man die Antworten auswendig und merkt nicht mehr, dass das Dokument sie einem nicht gibt. Deshalb sind die ersten Tage einer neuen Person eine Informationsquelle, die die meisten Organisationen verschwenden."),
          ] },
          { q: x("Why is “watch how I do it” not enough?", "Pse nuk mjafton “shiko si e bëj unë”?", "Warum reicht „Schau, wie ich es mache“ nicht?"), a: [
            x("The trouble starts when watching becomes the whole of the training. Tomorrow, when the new person trains someone else, they will pass on their own version.",
              "Problemi nis kur të shikuarit bëhet i gjithë trajnimi. Dhe nesër, kur të trajnojë vetë dikë tjetër, do t'ia kalojë versionin e vet.",
              "Schwierig wird es, wenn das Zuschauen die ganze Einarbeitung ist. Und wenn der Neue morgen selbst jemanden einarbeitet, gibt er seine eigene Version weiter."),
            x("A person can copy very well what they saw once without necessarily understanding the process. My test has three parts: do it yourself, tell me why, show me what you do when an exception comes up.",
              "Dikush mund ta kopjojë shumë mirë atë që ka parë një herë, pa e kuptuar domosdoshmërisht procesin. Testi im ka tri pjesë: bëje vetë, më thuaj pse, më trego çfarë bën kur del një përjashtim.",
              "Man kann sehr gut nachmachen, was man einmal gesehen hat, ohne den Prozess unbedingt zu verstehen. Mein Test hat drei Teile: Machen Sie es selbst, erklären Sie mir, warum, zeigen Sie mir, was Sie tun, wenn eine Ausnahme kommt."),
          ] },
          { q: x("What changes when the team speaks many languages?", "Çfarë ndryshon kur ekipi flet shumë gjuhë?", "Was ändert sich, wenn das Team viele Sprachen spricht?"), a: [
            x("I came to Germany in November 2021 from a working life in Albania, and worked in operations where German was part of professional communication. I had to learn not only the language but also the way people communicate at work.",
              "Erdha në Gjermani në nëntor 2021, pas një jete pune në Shqipëri, dhe punova në operacione ku gjermanishtja ishte pjesë e komunikimit profesional. Më duhej të mësoja jo vetëm gjuhën, por edhe mënyrën si komunikohet në punë.",
              "Ich bin im November 2021 aus einem Arbeitsleben in Albanien nach Deutschland gekommen und habe in Betrieben gearbeitet, in denen Deutsch zur beruflichen Kommunikation gehörte. Ich musste nicht nur die Sprache lernen, sondern auch, wie bei der Arbeit kommuniziert wird."),
            x("A manager has to tell a lack of professional ability apart from a communication barrier. They are two different problems and they need different solutions.",
              "Një menaxher duhet ta dallojë mungesën e aftësisë profesionale nga pengesa e komunikimit. Janë dy probleme të ndryshme dhe kërkojnë zgjidhje të ndryshme.",
              "Eine Führungskraft muss fehlendes fachliches Können von einer Kommunikationshürde unterscheiden. Das sind zwei verschiedene Probleme, und sie brauchen verschiedene Lösungen."),
          ] },
        ] },
        { type: "callout", label: x("A question for you", "Pyetja për ty", "Eine Frage an Sie"), text: x(
          "If your best trainer left tomorrow, whose version of the job would your next new colleague learn?",
          "Nëse trajneri yt më i mirë do të ikte nesër, versionin e kujt do ta mësonte kolegu yt i ri i radhës?",
          "Wenn Ihre beste Einarbeiterin oder Ihr bester Einarbeiter morgen ginge, wessen Version der Arbeit würde die nächste neue Kollegin lernen?") },
      ],
      note: x(
        "The answers are passages from Stiven Janaqi's essays “The first 30 days”, “‘Watch how I do it’ is not training” and “Teams with many languages and many countries”, shortened, not rewritten.",
        "Përgjigjet janë pjesë nga esetë e Stiven Janaqit “30 ditët e para”, “‘Shiko si e bëj unë’ nuk është trajnim” dhe “Ekipe me shumë gjuhë dhe shumë vende”, të shkurtuara, jo të rishkruara.",
        "Die Antworten sind Passagen aus Stiven Janaqis Essays „Die ersten 30 Tage“, „‚Schau, wie ich es mache‘ ist keine Einarbeitung“ und „Teams mit vielen Sprachen und vielen Herkunftsländern“, gekürzt, nicht umgeschrieben."),
    },
    {
      id: "tool", tool: "/tools/skills-matrix/", more: "the-first-30-days",
      kicker: x("Tool of the month", "Mjeti i muajit", "Werkzeug der Ausgabe"),
      title: [x("The skills", "Matrica", "Die"), x("matrix", "e aftësive", "Qualifikationsmatrix")],
      lead: x(
        "In the Second World War the Training Within Industry programme closed its Job Instruction card with one line: if the worker hasn't learned, the instructor hasn't taught. The skills matrix makes that visible, task by task: who does what alone, to the standard, and who can teach it.",
        "Gjatë Luftës së Dytë Botërore, programi Training Within Industry e mbyllte kartën e Job Instruction me një rresht: nëse punonjësi nuk ka mësuar, instruktori nuk ka dhënë mësim. Matrica e aftësive e bën këtë të dukshme, detyrë pas detyre: kush e kryen çfarë vetë, sipas standardit, dhe kush mund ta mësojë.",
        "Im Zweiten Weltkrieg schloss das Programm Training Within Industry seine Job-Instruction-Karte mit einer Zeile: Hat der Arbeiter nicht gelernt, hat der Ausbilder nicht gelehrt. Die Qualifikationsmatrix macht das sichtbar, Aufgabe für Aufgabe: wer was allein nach Standard erledigt und wer es beibringen kann."),
      blocks: [
        { type: "columns", max: 70, height: 96, source: ["twi-report-1945"],
          label: x("Scrap cost per head in one aircraft plant, cents (1945)", "Kostoja e materialit të hedhur për person në një fabrikë avionësh, cent (1945)", "Ausschusskosten pro Kopf in einem Flugzeugwerk, Cent (1945)"),
          items: [
            { k: x("All supervisors certified", "Të gjithë mbikëqyrësit të certifikuar", "Alle Vorarbeiter zertifiziert"), v: 15, n: "15" },
            { k: x("Plant average", "Mesatarja e fabrikës", "Werksdurchschnitt"), v: 61, n: "61", alert: true },
          ] },
        { type: "rows", compact: true, label: x("Five levels, one task at a time", "Pesë nivele, një detyrë në një kohë", "Fünf Stufen, Aufgabe für Aufgabe"), items: [
          { h: x("0 · Not trained", "0 · Pa trajnim", "0 · Nicht geschult"), p: x("has not done the task yet", "nuk e ka kryer ende detyrën", "hat die Aufgabe noch nicht ausgeführt") },
          { h: x("1 · In training", "1 · Në trajnim", "1 · In Einarbeitung"), p: x("learns the task with a trainer at their side", "e mëson detyrën me një trajner pranë", "lernt die Aufgabe mit einem Trainer an der Seite") },
          { h: x("2 · With support", "2 · Me mbështetje", "2 · Mit Unterstützung"), p: x("does the task, with someone to ask close by", "e kryen detyrën, me dikë afër për të pyetur", "erledigt die Aufgabe, mit jemandem in der Nähe, den sie fragen kann") },
          { h: x("3 · Independent", "3 · I pavarur", "3 · Selbstständig"), p: x("does the task alone, to the standard, on any shift", "e kryen detyrën vetë, sipas standardit, në çdo turn", "erledigt die Aufgabe allein, nach Standard, in jeder Schicht") },
          { h: x("4 · Can train", "4 · Mund të trajnojë", "4 · Kann schulen"), p: x("teaches the task and signs off the level of others", "ua mëson detyrën të tjerëve dhe ua firmos nivelin", "bringt die Aufgabe anderen bei und bestätigt deren Stufe") },
        ] },
      ],
      note: x(
        "A department where every supervisor held the Job Instruction certificate, against a plant average of 54%: the plant's own comparison, one case, a link and not proof of cause. The five levels are the tool's own; its plan pairs each trainee with a level 4 on the same task, the most critical gaps first.",
        "Një repart ku çdo mbikëqyrës kishte certifikatën e Job Instruction, kundrejt mesatares 54% të fabrikës: krahasim i vetë fabrikës, një rast, lidhje dhe jo provë shkaku. Pesë nivelet janë të vetë mjetit; plani i tij çiftëzon çdo të trajnuar me një nivel 4 në të njëjtën detyrë, me boshllëqet më kritike në fillim.",
        "Eine Abteilung, in der jeder Vorarbeiter das Job-Instruction-Zertifikat besaß, gegenüber 54 % im Werksdurchschnitt: der eigene Vergleich des Werks, ein Einzelfall, ein Zusammenhang und kein Beleg für Ursache. Die fünf Stufen sind die des Werkzeugs; sein Plan stellt jeder Person in Einarbeitung eine Stufe 4 derselben Aufgabe zur Seite, die kritischsten Lücken zuerst."),
      source: ["twi-report-1945"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
