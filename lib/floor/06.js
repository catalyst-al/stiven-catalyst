// Nga terreni (From the Floor, Aus der Praxis), issue 6, December 2026: When the new system arrives. Written in the
// format of the Management Review (lib/weekly/issues), drawn by the same pages under the name of the magazine
// (src/_data/magazine.js). The trend and the research are the editors', from the sources below, most of them checked
// already for the Management Review (Nos. 10, 30, 41, 51, 61, 86); the Destatis releases of 2024 and 2026 were read in
// full for this issue. "From the floor" is passages from Stiven Janaqi's essays, shortened by whole sentences, not
// rewritten. The Albanian draft and its fact check: docs/revista/numri-06.md.
import { x, pc } from "../weekly/common.js";

export default {
  number: 6,
  slug: "nga-terreni-06",
  block: "ai",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("When the new system", "Kur vjen", "Wenn das neue System"), x("arrives", "sistemi i ri", "kommt")],
  sub: x(
    "The system on the floor: how fast AI is reaching firms in Germany, how far software already manages work, who gains and which skill fades in the research, answers from the floor, and a standard that changes with the system.",
    "Sistemi në terren: sa shpejt po arrin AI te ndërmarrjet në Gjermani, sa larg e drejton tashmë softueri punën, kush fiton dhe cila aftësi zbehet sipas kërkimeve, përgjigje nga terreni, dhe një standard që ndryshon bashkë me sistemin.",
    "Das System im Betrieb: wie schnell KI in Unternehmen in Deutschland ankommt, wie weit Software die Arbeit schon steuert, wer gewinnt und welches Können verblasst, Antworten aus der Praxis und ein Standard, der sich mit dem System ändert."),
  // For Publications and the lists of issues.
  lead: x(
    "More firms in Germany used AI in 2026 than ever before. On the floor it arrives as one more system beside the scanner and the dashboard, and the team has to learn to work with it, and without it.",
    "Më 2026, më shumë ndërmarrje në Gjermani përdorën AI se kurrë më parë. Në terren ajo vjen si edhe një sistem pranë skanerit dhe panelit të treguesve, dhe ekipi duhet të mësojë të punojë me të, por edhe pa të.",
    "2026 nutzten mehr Unternehmen in Deutschland KI als je zuvor. Im Betrieb kommt sie als ein weiteres System neben Scanner und Dashboard an, und das Team muss lernen, mit ihr zu arbeiten, und auch ohne sie."),
  seo: x(
    "AI and new systems on the floor: adoption in Germany, algorithmic management, who gains and which skill fades, answers from the floor and a standard.",
    "AI dhe sistemet e reja në terren: përdorimi në Gjermani, menaxhimi algoritmik, kush fiton dhe cila aftësi zbehet, përgjigje nga terreni dhe një standard.",
    "KI und neue Systeme im Betrieb: Nutzung in Deutschland, algorithmisches Management, wer gewinnt, welches Können verblasst, Antworten aus der Praxis."),
  feature: x(
    "More than a third of firms in Germany now use AI, and software already allocates work to about a quarter of workers in the EU. Issue 6 asks what that means on the floor: who gains from an AI assistant, which skill fades when the system does the work, and what a manager still answers for. Stiven Janaqi answers from the floor, and a standard that changes together with the system closes the issue.",
    "Më shumë se një e treta e ndërmarrjeve në Gjermani përdorin tani AI, dhe softueri u cakton tashmë punën rreth një të katërtës së punonjësve në BE. Numri 6 pyet çfarë do të thotë kjo në terren: kush fiton nga një asistent AI, cila aftësi zbehet kur punën e bën sistemi, dhe për çfarë përgjigjet ende menaxheri. Stiven Janaqi përgjigjet nga terreni, dhe numri mbyllet me një standard që ndryshon bashkë me sistemin.",
    "Mehr als ein Drittel der Unternehmen in Deutschland nutzt inzwischen KI, und Software teilt schon etwa einem Viertel der Beschäftigten in der EU die Arbeit zu. Ausgabe 6 fragt, was das im Betrieb bedeutet: wer von einem KI-Assistenten profitiert, welches Können verblasst, wenn das System die Arbeit macht, und wofür eine Führungskraft weiter einsteht. Stiven Janaqi antwortet aus der Praxis; ein Standard, der sich mit dem System ändert, schließt die Ausgabe ab."),
  figure: { n: pc(37), by: "Destatis, 2026", t: x(
    "of enterprises in Germany with at least 10 employees used AI in 2026, up from 26% a year earlier.",
    "e ndërmarrjeve në Gjermani me të paktën 10 të punësuar përdorën AI më 2026, nga 26% që ishin një vit më parë.",
    "der Unternehmen in Deutschland mit mindestens 10 Beschäftigten nutzten 2026 KI, nach 26 % ein Jahr zuvor.") },
  teasers: [
    { page: "trend", kicker: x("Trend of the month", "Trendi i muajit", "Trend des Monats"),
      title: x("One firm in three", "Një ndërmarrje në tri", "Jedes dritte Unternehmen") },
    { page: "skill", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The skill left unused", "Aftësia që nuk përdoret", "Das ungenutzte Können") },
    { page: "floor", kicker: x("From the floor", "Si e shoh nga terreni", "Aus der Praxis"),
      title: x("Faster than you", "Më i shpejtë se ti", "Schneller als Sie") },
  ],
  sources: [
    { id: "destatis-ki-2026", lang: "de", by: "Statistisches Bundesamt (Destatis)", year: 2026, title: "Mehr als jedes dritte Unternehmen nutzt 2026 künstliche Intelligenz, Pressemitteilung Nr. 408", url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/11/PD26_408_52911.html" },
    { id: "destatis-ki-2024", lang: "de", by: "Statistisches Bundesamt (Destatis)", year: 2024, title: "Jedes fünfte Unternehmen nutzt künstliche Intelligenz, Pressemitteilung Nr. 444", url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2024/11/PD24_444_52911.html" },
    { id: "destatis-ki-2025", lang: "de", by: "Statistisches Bundesamt (Destatis)", year: 2025, title: "Gründe gegen die Nutzung von Technologien der künstlichen Intelligenz nach Beschäftigtengrößenklassen", url: "https://www.destatis.de/DE/Themen/Branchen-Unternehmen/Unternehmen/IKT-in-Unternehmen-IKT-Branche/Tabellen/ikti-gegen-nutzung-kuenstliche-intelligenz.html" },
    { id: "aiact-eurostat-2025", by: "Eurostat", year: 2025, title: "Use of artificial intelligence in enterprises (Statistics Explained, data 2025)", url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Use_of_artificial_intelligence_in_enterprises" },
    { id: "euosha-pulse-2025", by: "EU-OSHA", year: 2025, title: "OSH Pulse 2025: Occupational safety and health in the era of climate and digital change", url: "https://osha.europa.eu/en/publications/osh-pulse-2025-occupational-safety-and-health-era-climate-and-digital-change" },
    { id: "algo-oecd-brief-2025", by: "OECD", year: 2025, title: "How widespread is algorithmic management in workplaces?, policy brief", url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/12/how-widespread-is-algorithmic-management-in-workplaces_d1e62812/cda7a114-en.pdf" },
    { id: "brynjolfsson-2023", by: "Brynjolfsson, Li & Raymond", year: 2023, title: "Generative AI at Work, NBER Working Paper 31161", url: "https://www.nber.org/papers/w31161" },
    { id: "bainbridge-1983", by: "Bainbridge", year: 1983, title: "Ironies of Automation, Automatica 19(6)", url: "https://doi.org/10.1016/0005-1098(83)90046-8" },
    { id: "deskill-budzyn-2025", by: "Budzyń et al.", year: 2025, title: "Endoscopist deskilling risk after exposure to artificial intelligence in colonoscopy: a multicentre, observational study, The Lancet Gastroenterology & Hepatology 10", url: "https://doi.org/10.1016/S2468-1253(25)00133-5" },
    { id: "deskill-faa-2013", by: "Federal Aviation Administration", year: 2013, title: "Safety Alert for Operators 13002: Manual Flight Operations", url: "https://www.faa.gov/sites/faa.gov/files/other_visit/aviation_industry/airline_operators/airline_safety/SAFO13002.pdf" },
  ],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Scanners, dashboards, planning systems and now AI: on the floor the system is often faster than the person who works with it. This issue asks what changes for the team and the manager when a new system arrives, and what is left to do when it is wrong or stops.",
        "Skanerët, panelet e treguesve, sistemet e planifikimit dhe tani AI: në terren, sistemi është shpesh më i shpejtë se njeriu që punon me të. Ky numër pyet çfarë ndryshon për ekipin dhe menaxherin kur vjen një sistem i ri, dhe çfarë mbetet për t'u bërë kur ai gabon ose ndalet.",
        "Scanner, Dashboards, Planungssysteme und jetzt KI: Im Betrieb ist das System oft schneller als der Mensch, der damit arbeitet. Diese Ausgabe fragt, was sich für Team und Führungskraft ändert, wenn ein neues System kommt, und was zu tun bleibt, wenn es irrt oder stillsteht."),
      body: x(
        "In 2026, 37% of enterprises in Germany with at least 10 employees used AI, up from 12% in 2023, and about a quarter of workers in the EU say software already allocates their tasks or shifts. The research cuts both ways: an AI assistant helped the newest support agents most, while experienced endoscopists found fewer adenomas without AI once they had worked with it. Stiven Janaqi answers from the floor, and a standard that changes together with the system closes the issue.",
        "Më 2026, 37% e ndërmarrjeve në Gjermani me të paktën 10 të punësuar përdorën AI, nga 12% që ishin më 2023, dhe rreth një e katërta e punonjësve në BE thonë se softueri ua cakton tashmë detyrat ose turnet. Kërkimet tregojnë të dyja anët: një asistent AI i ndihmoi më shumë punonjësit më të rinj të shërbimit ndaj klientit, ndërsa endoskopistë me përvojë gjetën më pak adenoma pa AI, pasi kishin punuar me të. Stiven Janaqi përgjigjet nga terreni, dhe numri mbyllet me një standard që ndryshon bashkë me sistemin.",
        "2026 nutzten 37 % der Unternehmen in Deutschland mit mindestens 10 Beschäftigten KI, nach 12 % im Jahr 2023, und etwa ein Viertel der Beschäftigten in der EU sagt, dass Software ihnen schon Aufgaben oder Schichten zuteilt. Die Forschung zeigt beide Seiten: Ein KI-Assistent half den neuesten Supportkräften am meisten, während erfahrene Endoskopiker ohne KI weniger Adenome fanden, nachdem sie mit ihr gearbeitet hatten. Stiven Janaqi antwortet aus der Praxis, und ein Standard, der sich mit dem System ändert, schließt die Ausgabe."),
    },
    {
      id: "trend",
      kicker: x("Trend of the month", "Trendi i muajit", "Trend des Monats"),
      title: [x("One firm", "Një ndërmarrje", "Jedes dritte"), x("in three", "në tri", "Unternehmen")],
      lead: x(
        "In 2026, 37% of enterprises in Germany with at least 10 employees used AI, 11 points more than a year earlier. When Destatis first asked, in 2021, it was 11%.",
        "Më 2026, 37% e ndërmarrjeve në Gjermani me të paktën 10 të punësuar përdorën AI, 11 pikë më shumë se një vit më parë. Kur Destatis e pyeti për herë të parë, më 2021, ishte 11%.",
        "2026 nutzten 37 % der Unternehmen in Deutschland mit mindestens 10 Beschäftigten KI, 11 Prozentpunkte mehr als im Vorjahr. Als Destatis 2021 zum ersten Mal fragte, waren es 11 %."),
      blocks: [
        { type: "line", alert: true, min: 0, max: 40, ticks: [0, 10, 20, 30, 40], height: 112, source: ["destatis-ki-2024", "destatis-ki-2026"],
          label: x("Enterprises in Germany with at least 10 employees that use AI", "Ndërmarrjet në Gjermani me të paktën 10 të punësuar që përdorin AI", "Unternehmen in Deutschland mit mindestens 10 Beschäftigten, die KI nutzen"),
          points: [
            { k: "2023", v: 12, n: pc(12) },
            { k: "2024", v: 20, n: pc(20) },
            { k: "2025", v: 26, n: pc(26) },
            { k: "2026", v: 37, n: pc(37) },
          ] },
        { type: "stats", cols: 3, items: [
          { n: pc(73), t: x("of large enterprises (250+ employees), 2026", "e ndërmarrjeve të mëdha (250+ të punësuar), 2026", "der großen Unternehmen (ab 250 Beschäftigten), 2026") },
          { n: pc(49), t: x("of medium-sized ones (50–249)", "e atyre të mesme (50–249)", "der mittleren (50–249)") },
          { n: pc(33), t: x("of small ones (10–49)", "e atyre të vogla (10–49)", "der kleinen (10–49)") },
        ] },
        { type: "p", text: x(
          "In the EU as a whole, one enterprise in five used AI in 2025. Of the firms in Germany that have considered AI but do not use it, 65% name a lack of knowledge.",
          "Në BE në tërësi, më 2025 AI-në e përdorte një ndërmarrje në pesë. Nga ndërmarrjet në Gjermani që e kanë menduar AI-në, por nuk e përdorin, 65% përmendin mungesën e njohurive.",
          "In der EU insgesamt nutzte 2025 jedes fünfte Unternehmen KI. Von den Unternehmen in Deutschland, die KI erwogen haben, sie aber nicht nutzen, nennen 65 % fehlendes Wissen.") },
        { type: "callout", reading: true, text: x(
          "The tools arrive faster than the knowledge. Where they reach the floor, that knowledge has to be built by the team itself.",
          "Mjetet vijnë më shpejt se njohuritë. Aty ku arrijnë në terren, këto njohuri duhet t'i ndërtojë vetë ekipi.",
          "Die Werkzeuge kommen schneller als das Wissen. Wo sie im Betrieb ankommen, muss das Team dieses Wissen selbst aufbauen.") },
      ],
      note: x(
        "Up to 2024 Destatis counted legal units, from 2025 enterprises in the EU sense, so the years compare only roughly. EU: Eurostat's 19.95%, rounded.",
        "Deri më 2024 Destatis numëronte njësi ligjore, nga 2025 ndërmarrje sipas përkufizimit të BE-së, prandaj vitet krahasohen vetëm përafërsisht. BE: 19,95% e Eurostat-it, e rrumbullakosur.",
        "Bis 2024 zählte Destatis rechtliche Einheiten, ab 2025 Unternehmen nach EU-Begriff, daher sind die Jahre nur grob vergleichbar. EU: Eurostats 19,95 %, gerundet."),
      source: ["destatis-ki-2026", "destatis-ki-2024", "destatis-ki-2025", "aiact-eurostat-2025"],
    },
    {
      id: "software",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Software", "Softueri", "Software"), x("as manager", "si menaxher", "als Führungskraft")],
      lead: x(
        "In spring 2025, EU-OSHA's OSH Pulse asked 25,688 workers in the EU by telephone whether the organisation they work for uses digital technologies to manage parts of their work.",
        "Në pranverën e vitit 2025, OSH Pulse i EU-OSHA-s pyeti me telefon 25.688 punonjës në BE nëse organizata ku punojnë përdor teknologji digjitale për të drejtuar pjesë të punës së tyre.",
        "Im Frühjahr 2025 fragte der OSH Pulse von EU-OSHA 25.688 Beschäftigte in der EU telefonisch, ob ihre Organisation digitale Technik nutzt, um Teile ihrer Arbeit zu steuern."),
      blocks: [
        { type: "hbars", max: 30, source: ["euosha-pulse-2025"],
          label: x("Workers in the EU, 2025", "Punonjësit në BE, 2025", "Beschäftigte in der EU, 2025"),
          items: [
            { k: x("Software allocates tasks, working time or shifts", "Softueri cakton detyra, orar ose turne", "Software teilt Aufgaben, Arbeitszeit oder Schichten zu"), v: 27, n: pc(27), alert: true },
            { k: x("Others rate their performance through it", "Të tjerët ua vlerësojnë punën përmes tij", "Andere bewerten darüber ihre Leistung"), v: 26, n: pc(26) },
            { k: x("It gives automated instructions", "Jep udhëzime të automatizuara", "Sie gibt automatische Anweisungen"), v: 26, n: pc(26) },
            { k: x("It monitors their work and behaviour", "Mbikëqyr punën dhe sjelljen e tyre", "Sie überwacht Arbeit und Verhalten"), v: 25, n: pc(25) },
          ] },
        { type: "p", text: x(
          "In an OECD survey of over 6,000 mid-level managers, 60% of those using such tools said their decisions had improved. Their most common concern: unclear accountability when a decision is wrong (28%).",
          "Në një anketë të OECD-së me mbi 6.000 menaxherë të nivelit të mesëm, 60% e atyre që i përdorin këto mjete thanë se vendimet e tyre ishin përmirësuar. Shqetësimi i tyre më i shpeshtë: përgjegjësia e paqartë kur një vendim është i gabuar (28%).",
          "In einer OECD-Befragung von über 6.000 Führungskräften der mittleren Ebene sagten 60 % derer, die solche Werkzeuge nutzen, sie entschieden nun besser. Ihre häufigste Sorge: unklare Verantwortung, wenn eine Entscheidung falsch ist (28 %).") },
        { type: "callout", reading: true, text: x(
          "Software can hand out the shifts. When it gets one wrong, a person still has to answer for it, and the team has to know who.",
          "Softueri mund t'i shpërndajë turnet. Kur gabon në njërin, dikush duhet të përgjigjet ende për të, dhe ekipi duhet ta dijë kush.",
          "Software kann die Schichten verteilen. Liegt sie bei einer daneben, muss trotzdem ein Mensch dafür einstehen, und das Team muss wissen, wer.") },
      ],
      note: x(
        "Self-reports, EU-27; 2–3% did not know. OECD: six countries, 2024, managers who use the tools. More in Management Review No. 61.",
        "Vetëdeklarime, BE-27; 2–3% nuk e dinin. OECD: gjashtë vende, 2024, menaxherët që i përdorin mjetet. Më shumë te Management Review Nr. 61.",
        "Selbstauskünfte, EU-27; 2–3 % wussten es nicht. OECD: sechs Länder, 2024, Führungskräfte, die die Werkzeuge nutzen. Mehr in Management Review Nr. 61.",
        "Selbstauskünfte, EU-27; 2–3 % wussten es nicht. OECD: Frankreich, Deutschland, Italien, Japan, Spanien und die USA, 2024, Führungskräfte, die die Werkzeuge nutzen. Algorithmisches Management ist Thema von Management Review Nr. 61."),
      source: ["euosha-pulse-2025", "algo-oecd-brief-2025"],
    },
    {
      id: "novices",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The newest", "Më të rinjtë", "Die Neuen"), x("gain most", "fitojnë më shumë", "gewinnen am meisten")],
      lead: x(
        "Erik Brynjolfsson, Danielle Li and Lindsey Raymond followed 5,179 support agents as an AI assistant that suggested replies was rolled out. Agents with two months and the AI did as well as those with over six months without it.",
        "Erik Brynjolfsson, Danielle Li dhe Lindsey Raymond ndoqën 5.179 punonjës të mbështetjes së klientëve, ndërsa futej një asistent AI që sugjeronte përgjigje. Ata me dy muaj përvojë dhe me AI punonin po aq mirë sa ata me mbi gjashtë muaj pa të.",
        "Erik Brynjolfsson, Danielle Li und Lindsey Raymond begleiteten 5.179 Supportkräfte, während ein KI-Assistent eingeführt wurde, der Antworten vorschlug. Wer zwei Monate dabei war und die KI hatte, arbeitete so gut wie andere mit über sechs Monaten ohne sie."),
      blocks: [
        { type: "hbars", max: 40, source: ["brynjolfsson-2023"],
          label: x("More cases solved per hour with the AI assistant (2023)", "Më shumë raste të zgjidhura në orë me asistentin AI (2023)", "Mehr gelöste Fälle pro Stunde mit dem KI-Assistenten (2023)"),
          items: [
            { k: x("Novice and low-skilled agents", "Punonjësit e rinj dhe me më pak aftësi", "Neue und weniger geübte Kräfte"), v: 34, n: x("+34%", "+34%", "+34 %"), alert: true },
            { k: x("All agents, on average", "Të gjithë punonjësit, mesatarisht", "Alle Kräfte im Schnitt"), v: 14, n: x("+14%", "+14%", "+14 %") },
          ] },
        { type: "p", text: x(
          "For the most experienced the gain was minimal. When the system was down, agents who had followed its suggestions closely still worked faster than before: they had learned.",
          "Te më të përvojshmit fitimi ishte minimal. Kur sistemi binte, ata që i kishin ndjekur nga afër sugjerimet e tij punonin ende më shpejt se më parë: kishin mësuar.",
          "Bei den Erfahrensten war der Gewinn minimal. Fiel das System aus, arbeiteten diejenigen, die seinen Vorschlägen eng gefolgt waren, immer noch schneller als vorher: Sie hatten gelernt.") },
        { type: "callout", reading: true, text: x(
          "The tool that helps the newest most is also a trainer. Whether it teaches or only carries shows on the day it is off.",
          "Mjeti që i ndihmon më shumë të rinjtë është edhe trajner. Nëse mëson apo vetëm mban, duket ditën kur fiket.",
          "Das Werkzeug, das Neuen am meisten hilft, ist auch ein Trainer. Ob es lehrt oder nur trägt, zeigt sich am Tag, an dem es aus ist.") },
      ],
      note: x(
        "One software firm, text chats only; working paper of 2023, read in full. Also in Management Review Nos. 10 and 51.",
        "Një firmë softueri, vetëm biseda me shkrim; version pune i vitit 2023, i lexuar i plotë. Edhe te Management Review Nr. 10 dhe 51.",
        "Eine Softwarefirma, nur Text-Chats; Arbeitspapier von 2023, im Volltext gelesen. Auch in Management Review Nr. 10 und 51."),
      source: ["brynjolfsson-2023"],
    },
    {
      id: "skill",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The skill", "Aftësia", "Das ungenutzte"), x("left unused", "që nuk përdoret", "Können")],
      lead: x(
        "In 1983 Lisanne Bainbridge wrote that skills deteriorate when they are not used: an experienced operator who has only been monitoring may now be an inexperienced one.",
        "Më 1983, Lisanne Bainbridge shkroi se aftësitë përkeqësohen kur nuk përdoren: një operator me përvojë, që veç ka mbikëqyrur, mund të jetë tani pa përvojë.",
        "1983 schrieb Lisanne Bainbridge, dass Fertigkeiten verkümmern, wenn sie nicht genutzt werden: Ein erfahrener Operator, der nur überwacht hat, ist womöglich nun ein unerfahrener."),
      blocks: [
        { type: "columns", max: 35, height: 112, source: ["deskill-budzyn-2025"],
          label: x("Colonoscopies with at least one adenoma found, four Polish centres, 2021–2022", "Kolonoskopi me të paktën një adenomë të gjetur, katër qendra polake, 2021–2022", "Koloskopien mit mindestens einem gefundenen Adenom, vier polnische Zentren, 2021–2022"),
          items: [
            { k: x("No AI, before", "Pa AI, para", "Ohne KI, vorher"), v: 28.4, n: x("28.4%", "28,4%", "28,4 %") },
            { k: x("No AI, after", "Pa AI, pas", "Ohne KI, nachher"), v: 22.4, n: x("22.4%", "22,4%", "22,4 %"), alert: true },
            { k: x("With AI, after", "Me AI, pas", "Mit KI, nachher"), v: 25.3, n: x("25.3%", "25,3%", "25,3 %") },
          ] },
        { type: "p", text: x(
          "The 19 endoscopists had 27.6 years of experience on average; the authors suspect over-reliance on the AI. In 2013 the FAA reported more manual handling errors and asked airlines to let pilots fly by hand at low workload.",
          "19 endoskopistët kishin mesatarisht 27,6 vjet përvojë; autorët dyshojnë te mbështetja e tepruar te AI. Më 2013, FAA raportoi më shumë gabime në pilotimin me dorë dhe u kërkoi linjave ajrore t'i lënë pilotët të fluturojnë me dorë kur ngarkesa është e ulët.",
          "Die 19 Endoskopiker hatten im Schnitt 27,6 Jahre Erfahrung; die Autoren vermuten zu großes Vertrauen in die KI. 2013 meldete die FAA mehr Fehler beim Handfliegen und bat Airlines, Piloten bei geringer Last von Hand fliegen zu lassen.") },
        { type: "callout", reading: true, text: x(
          "A team that only watches the system stops practising the work. Practice without it has to be planned, on an ordinary day.",
          "Një ekip që vetëm e shikon sistemin e lë pas dore praktikën e punës. Praktika pa të duhet planifikuar, në një ditë të zakonshme.",
          "Ein Team, das dem System nur zusieht, übt die Arbeit nicht mehr. Übung ohne das System muss geplant werden, an einem gewöhnlichen Tag.") },
      ],
      note: x(
        "Observational study, 1,443 colonoscopies without AI and 734 with it. Bainbridge wrote about process plants, not AI; the FAA alert is guidance, not a rule. More in Management Review No. 86.",
        "Studim vëzhgues, 1.443 kolonoskopi pa AI dhe 734 me të. Bainbridge shkruante për impiantet e proceseve, jo për AI-në; njoftimi i FAA-s është udhëzim, jo rregull. Më shumë te Management Review Nr. 86.",
        "Beobachtungsstudie, 1.443 Koloskopien ohne KI und 734 mit KI. Bainbridge schrieb über Prozessanlagen, nicht über KI; der FAA-Hinweis ist eine Empfehlung, keine Vorschrift. Mehr in Management Review Nr. 86.",
        "Budzyń: Beobachtungsstudie, 1.443 Koloskopien ohne KI und 734 mit KI, im Volltext gelesen. Bainbridge schrieb über Prozessanlagen und Cockpits, nicht über KI. Der FAA-Hinweis ist eine Empfehlung, keine Vorschrift. Mehr in Management Review Nr. 86."),
      source: ["deskill-budzyn-2025", "bainbridge-1983", "deskill-faa-2013"],
    },
    {
      id: "floor",
      kicker: x("From the floor", "Si e shoh nga terreni", "Aus der Praxis"),
      title: [x("Faster", "Më i shpejtë", "Schneller"), x("than you", "se ti", "als Sie")],
      lead: x(
        "Stiven Janaqi has been a Team Leader and an Area Manager in last-mile logistics and works today as a Night Auditor in hospitality.",
        "Stiven Janaqi ka qenë Team Leader dhe Area Manager në logjistikën e miljes së fundit, dhe sot punon si Night Auditor në hoteleri.",
        "Stiven Janaqi war Team Leader und Area Manager in der Last-Mile-Logistik und arbeitet heute als Night Auditor in der Hotellerie."),
      blocks: [
        { type: "qa", sign: "Stiven Janaqi", items: [
          { q: x("When does a new system become part of the work?", "Kur bëhet një sistem i ri pjesë e punës?", "Wann wird ein neues System Teil der Arbeit?"), a: [
            x("A new system does not become part of the work because it has been installed. It does when people understand it, know how to use it, and know what to do when it does not help them.", "Një sistem i ri nuk bëhet pjesë e punës sepse është instaluar. Bëhet kur njerëzit e kuptojnë, dinë ta përdorin dhe dinë çfarë të bëjnë kur ai nuk i ndihmon.", "Ein neues System wird nicht dadurch Teil der Arbeit, dass es installiert ist. Das wird es, wenn die Menschen es verstehen, wissen, wie man es benutzt, und wissen, was zu tun ist, wenn es ihnen nicht hilft."),
            x("Showing someone how a system is used is training. Explaining why the organisation is changing the way it works is something else. The first gives a person the ability to click. The second gives them a reason to report when something is wrong, because they know what the system was supposed to improve and can see when it does not.", "T'i tregosh dikujt si përdoret një sistem është trajnim. T'i shpjegosh pse organizata po e ndryshon mënyrën e punës është tjetër gjë. E para i jep njeriut aftësinë për të klikuar. E dyta i jep një arsye për të njoftuar kur diçka nuk shkon, sepse e di çfarë duhej të përmirësonte sistemi dhe e sheh kur nuk e bën.", "Jemandem zu zeigen, wie man ein System bedient, ist Schulung. Zu erklären, warum die Organisation ihre Arbeitsweise ändert, ist etwas anderes. Das Erste befähigt einen Menschen zu klicken. Das Zweite gibt ihm einen Grund, Bescheid zu sagen, wenn etwas nicht stimmt, weil er weiß, was das System verbessern sollte, und merkt, wenn es das nicht tut."),
          ] },
          { q: x("The system is faster than you. What is left for the person on shift?", "Sistemi është më i shpejtë se ti. Çfarë i mbetet njeriut në turn?", "Das System ist schneller als Sie. Was bleibt der Person in der Schicht?"), a: [
            x("The system is faster than you in everything it was told. It knows nothing of what it was not told. And most of what the floor knows has never been told to anyone.", "Sistemi është më i shpejtë se ti në gjithçka që i është thënë. Nuk di asgjë nga ajo që nuk i është thënë. Dhe shumica e asaj që di terreni nuk i është thënë kurrë askujt.", "Das System ist schneller als Sie in allem, was man ihm gesagt hat. Von dem, was man ihm nicht gesagt hat, weiß es nichts. Und das meiste, was man vor Ort weiß, hat nie jemand irgendwem gesagt."),
            x("The system may have been wrong, and the name on the shift is still yours. That comes with the job, and there is nothing unfair about it.", "Sistemi mund të ketë gabuar, por përgjegjësia në turn mbetet jotja. Kështu e do kjo punë, dhe nuk ka asgjë të padrejtë në të.", "Das System mag falsch gelegen haben, verantwortlich für die Schicht sind trotzdem Sie. Das gehört zum Job, und ungerecht ist daran nichts."),
          ] },
          { q: x("And when the system stops?", "Po kur sistemi ndalet?", "Und wenn das System stillsteht?"), a: [
            x("When many processes depend on one system, its interruption affects not only the way people work, but also the way they learn.", "Kur shumë procese varen nga një sistem, ndërprerja e tij ndikon jo vetëm te mënyra si punojnë njerëzit, por edhe te mënyra si mësojnë.", "Wenn viele Prozesse von einem System abhängen, wirkt sich seine Unterbrechung nicht nur darauf aus, wie Menschen arbeiten, sondern auch darauf, wie sie lernen."),
            x("A prepared operation is not one that pretends the system will never stop. It is one that knows how to keep responsibility and the continuity of the work when the system stops.", "Një operacion i përgatitur nuk bën sikur sistemi nuk do të ndalet kurrë. E di si ta ruajë përgjegjësinë dhe vazhdimësinë e punës kur sistemi ndalet.", "Ein vorbereiteter Betrieb tut nicht so, als könne das System nie stillstehen. Er weiß, wie er Verantwortung und Kontinuität der Arbeit sichert, wenn das System stillsteht."),
          ] },
        ] },
        { type: "callout", label: x("A question for you", "Pyetja për ty", "Eine Frage an Sie"), text: x(
          "If your system stopped tonight, what could your team still do, and where is it written down?",
          "Nëse sistemi yt do të ndalej sonte, çfarë do të mund të bënte ende ekipi yt, dhe ku është e shkruar kjo?",
          "Wenn Ihr System heute Nacht stillstünde: Was könnte Ihr Team noch tun, und wo steht das geschrieben?") },
      ],
      note: x(
        "Passages from the essays “When a new system arrives”, “The system is faster than you” and “The night the system went down”, shortened, not rewritten.",
        "Pjesë nga esetë “Kur vjen një sistem i ri”, “Sistemi është më i shpejtë se ti” dhe “Nata kur ra sistemi”, të shkurtuara, jo të rishkruara.",
        "Passagen aus den Essays „Wenn ein neues System kommt“, „Das System ist schneller als Sie“ und „Die Nacht, in der das System ausfiel“, gekürzt, nicht umgeschrieben."),
    },
    {
      id: "tool", tool: "/tools/standard-work/", more: "when-a-new-system-arrives",
      kicker: x("Tool of the month", "Mjeti i muajit", "Werkzeug der Ausgabe"),
      title: [x("The standard", "Standardi", "Der Standard"), x("after the update", "pas përditësimit", "nach dem Update")],
      lead: x(
        "When the screen changes, yesterday's instruction may be wrong without anyone knowing. Standard Work writes one job as a TWI breakdown: major steps, key points marked Safety, Quality, Technique or Cost, a reason for each, and a new version with a change note.",
        "Kur ndryshon ekrani, udhëzimi i djeshëm mund të jetë i gabuar pa e ditur askush. Standard Work e shkruan një punë si ndarje TWI: hapat kryesorë, pikat kyçe të shënuara Siguri, Cilësi, Teknikë ose Kosto, një arsye për secilën, dhe një version të ri me shënim ndryshimi.",
        "Wenn sich der Bildschirm ändert, kann die Anleitung von gestern falsch sein, ohne dass es jemand merkt. Standard Work schreibt eine Tätigkeit als TWI-Aufgliederung: Hauptschritte, Kernpunkte, markiert als Sicherheit, Qualität, Technik oder Kosten, zu jedem ein Grund und eine neue Version mit Änderungsvermerk."),
      blocks: [
        { type: "rows", compact: true, label: x("Five lines for the new system", "Pesë rreshta për sistemin e ri", "Fünf Zeilen für das neue System"), items: [
          { h: x("Why it changes", "Pse ndryshon", "Warum es sich ändert"), p: x("one sentence, before the first day", "një fjali, para ditës së parë", "ein Satz, vor dem ersten Tag") },
          { h: x("What changes in the step", "Çfarë ndryshon te hapi", "Was sich im Schritt ändert"), p: x("the step that disappears, the new step, the screen that changes", "hapi që zhduket, hapi i ri, ekrani që ndryshon", "der Schritt, der wegfällt, der neue Schritt, der Bildschirm, der sich ändert") },
          { h: x("The key point and its reason", "Pika kyçe dhe arsyeja", "Der Kernpunkt und sein Grund"), p: x("what makes or breaks the step, in the words of the floor", "ajo që e bën ose e prish hapin, me fjalët e terrenit", "was den Schritt gelingen oder scheitern lässt, in den Worten der Praxis") },
          { h: x("Without the system", "Pa sistemin", "Ohne das System"), p: x("what is done when the screen is not there, and who decides", "çfarë bëhet kur ekrani nuk është aty, dhe kush vendos", "was zu tun ist, wenn der Bildschirm nicht da ist, und wer entscheidet") },
          { h: x("The change note", "Shënimi i ndryshimit", "Der Änderungsvermerk"), p: x("the new version, its date, and when the team was trained on it", "versioni i ri, data, dhe kur u trajnua ekipi për të", "die neue Version, ihr Datum und wann das Team darauf geschult wurde") },
        ] },
        { type: "callout", reading: true, text: x(
          "The system changes on the day it is installed. The standard has to change on the same day, or the screen and the instruction say two different things.",
          "Sistemi ndryshon ditën kur instalohet. Standardi duhet të ndryshojë po atë ditë, përndryshe ekrani dhe udhëzimi thonë dy gjëra të ndryshme.",
          "Das System ändert sich am Tag der Installation. Der Standard muss sich am selben Tag ändern, sonst sagen Bildschirm und Anleitung zwei verschiedene Dinge.") },
      ],
      note: x(
        "The five lines are the editors', drawn from the six points of Stiven Janaqi's essay “When a new system arrives” and the fields of the Standard Work tool.",
        "Pesë rreshtat janë të redaksisë, të nxjerra nga gjashtë pikat e esesë së Stiven Janaqit “Kur vjen një sistem i ri” dhe nga fushat e mjetit Standard Work.",
        "Die fünf Zeilen stammen von der Redaktion, gestützt auf die sechs Punkte aus Stiven Janaqis Essay „Wenn ein neues System kommt“ und die Felder des Werkzeugs Standard Work."),
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
