// Management Review, No. 165: Cold at work: what cold does to the body in cold stores and outdoor work, what workers
// who feel cold report about their pain, the temperatures at which the rules and the risks change, and how a manager
// checks cold work. Block: Operations. Facts and their sources: docs/revista/management-review-nr-165.md. Read in full:
// Mäkinen & Hassi (2009), Industrial Health (the publisher's PDF at J-STAGE), Farbu et al. (2019), BMJ Open, and Farbu
// et al. (2021), International Archives of Occupational and Environmental Health (both at PubMed Central), the DGUV
// page "FAQ zu Kältearbeit", and ASR A3.5 "Raumtemperatur" in its consolidated text (sections 1–5, tables 1–5; the
// BAuA page and PDF returned 403, read in the copy of BGN Branchenwissen, as for No. 84). Not used: the ArbMedVV and
// DIN 33403-5 (the law's server did not answer; the standard is not open), ISO 11079 and ISO 15743 (not open; ISO
// 15743 appears only as Mäkinen & Hassi describe it). Heat at work is in No. 84, the cold chain of goods in No. 120,
// white fingers from vibration in No. 140.
import { x, pc } from "../common.js";

const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);
const deg = (n) => x(`${n} °C`, `${n} °C`, `${n} °C`);

export default {
  number: 165,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Cold", "I ftohti", "Kälte"), x("at work", "në punë", "bei der Arbeit")],
  sub: x(
    "What cold does to the body in cold stores and outdoor work, what workers who often feel cold report about their pain, the temperatures at which the rules change, and how cold work is checked.",
    "Çfarë i bën i ftohti trupit në dhomat frigoriferike dhe në punën jashtë, çfarë tregojnë për dhimbjet punonjësit që ndiejnë shpesh të ftohtë, temperaturat ku ndryshojnë rregullat, dhe si kontrollohet puna në të ftohtë.",
    "Was Kälte im Kühlraum und bei Arbeit im Freien mit dem Körper macht, was Beschäftigte, die oft frieren, über ihre Schmerzen berichten, bei welchen Temperaturen die Regeln wechseln und wie Kältearbeit geprüft wird."),
  seo: x(
    "Cold at work: cold stores and outdoor work, chronic pain in workers who feel cold, the minimum temperatures, frostbite on metal, and a check for cold work.",
    "I ftohti në punë: dhomat frigoriferike, puna jashtë, dhimbja te ata që ndiejnë të ftohtë, temperaturat minimale dhe kontrolli i punës në të ftohtë.",
    "Kälte bei der Arbeit: Kühlraum und Arbeit im Freien, Schmerzen bei Beschäftigten, die frieren, Mindesttemperaturen und ein Check für Kältearbeit."),
  feature: x(
    "Heat makes the news every summer; cold does its work quietly, in cold stores, on loading docks, on building sites and on winter rounds. Issue 165 shows what cold does to muscles, lungs, heart and hands, what a Norwegian study of 6,533 workers found when it asked who often felt cold at work, the ladder of temperatures at which German rules and the risks change, and how a manager checks cold work with a thermometer, a question and a look at the hands.",
    "Vapa del në lajme çdo verë; i ftohti e bën punën e tij në heshtje, në dhomat frigoriferike, në rampat e ngarkimit, në kantiere dhe në raundet e dimrit. Numri 165 tregon çfarë u bën i ftohti muskujve, mushkërive, zemrës dhe duarve, çfarë gjeti një studim norvegjez me 6.533 punonjës kur pyeti kush ndien shpesh të ftohtë në punë, shkallën e temperaturave ku ndryshojnë rregullat gjermane dhe rreziqet, dhe si e kontrollon një menaxher punën në të ftohtë me një termometër, një pyetje dhe një vështrim te duart.",
    "Hitze kommt jeden Sommer in die Nachrichten; Kälte wirkt leise, im Kühlhaus, an der Laderampe, auf der Baustelle und auf der Wintertour. Ausgabe 165 zeigt, was Kälte mit Muskeln, Lunge, Herz und Händen macht, was eine norwegische Studie mit 6.533 Beschäftigten fand, als sie fragte, wer bei der Arbeit oft friert, die Temperaturleiter, an der deutsche Regeln und Risiken wechseln, und wie eine Führungskraft Kältearbeit mit Thermometer, einer Frage und einem Blick auf die Hände prüft."),
  figure: { n: pc(40), by: "Farbu et al. (2019)", t: x(
    "Share with chronic pain in three or more places among those who work in the cold a quarter of the time or more and often feel cold. Among the others: 16%.",
    "Pjesa me dhimbje kronike në tri ose më shumë vende te ata që punojnë në të ftohtë të paktën një të katërtën e kohës dhe ndiejnë shpesh të ftohtë. Te të tjerët: 16%.",
    "Anteil mit chronischen Schmerzen an drei oder mehr Stellen bei denen, die mindestens ein Viertel der Zeit in der Kälte arbeiten und oft frieren. Bei den anderen: 16 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("More than discomfort", "Më shumë se bezdi", "Mehr als Unbehagen") },
    { page: "numbers", kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: x("Those who feel cold hurt more", "Kush ndien të ftohtë, dhemb më shumë", "Wer friert, hat mehr Schmerzen") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The cold check for one area", "Kontrolli i të ftohtit për një zonë", "Der Kältecheck für einen Bereich") },
  ],
  sources: ["cold-makinen-2009", "cold-farbu-2019", "cold-farbu-2021", "cold-dguv-faq", "heat-asr-a35"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Some cold is part of the job. Fresh food is often handled at 0 to 10 °C, frozen goods below −20 °C, and dock doors, building sites and delivery rounds bring the winter inside the working day. Because the process needs the cold, it is easy to treat it as weather: unpleasant, but nobody's decision. This issue asks what it costs the body and what a manager can still decide.",
        "Një pjesë e të ftohtit është vetë puna. Ushqimi i freskët përpunohet shpesh në 0 deri 10 °C, mallrat e ngrira nën −20 °C, dhe dyert e rampave, kantieret e raundet e shpërndarjes e sjellin dimrin brenda ditës së punës. Meqë procesi e do të ftohtin, është e lehtë ta trajtosh si mot: i pakëndshëm, por vendim i askujt. Ky numër pyet sa i kushton trupit dhe çfarë mund të vendosë ende një menaxher.",
        "Manche Kälte gehört zur Arbeit. Frische Lebensmittel werden oft bei 0 bis 10 °C verarbeitet, Tiefkühlware unter −20 °C, und Rampentore, Baustellen und Zustelltouren holen den Winter in den Arbeitstag. Weil der Prozess die Kälte braucht, behandelt man sie leicht wie Wetter: unangenehm, aber niemandes Entscheidung. Diese Ausgabe fragt, was sie den Körper kostet und was eine Führungskraft trotzdem entscheiden kann."),
      body: x(
        "Cold strains muscles and joints, tightens the airways, raises blood pressure and numbs the hands. Workers who often feel cold report far more chronic pain. The rules set minimum temperatures for rooms, but cold stores fall outside them and need their own assessment: warm-up breaks, clothing, gloves and a doctor's advice.",
        "I ftohti i lodh muskujt dhe nyjet, i ngushton rrugët e frymëmarrjes, e ngre tensionin dhe i mpin duart. Punonjësit që ndiejnë shpesh të ftohtë raportojnë shumë më tepër dhimbje kronike. Rregullat vendosin temperatura minimale për dhomat, por dhomat frigoriferike mbeten jashtë tyre dhe duan vlerësimin e vet: pushime për t'u ngrohur, veshje, doreza dhe këshillën e mjekut.",
        "Kälte belastet Muskeln und Gelenke, verengt die Atemwege, hebt den Blutdruck und macht die Hände taub. Wer oft friert, berichtet deutlich mehr chronische Schmerzen. Die Regeln setzen Mindesttemperaturen für Räume, doch Kühlräume fallen heraus und brauchen eine eigene Beurteilung: Aufwärmpausen, Kleidung, Handschuhe und ärztlichen Rat."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("More than", "Më shumë", "Mehr als"), x("discomfort", "se bezdi", "Unbehagen")],
      lead: x(
        "A Finnish review lists what cold does. At its mildest, it distracts; then it lowers physical and mental performance; it can trigger or worsen illness of the lungs, heart and skin; at worst, it brings frostbite, hypothermia and accidents. Standards call work cold from about +10 °C in light work, some from +15 °C.",
        "Një rishikim finlandez rendit çfarë bën i ftohti. Në formën më të butë, të shpërqendron; pastaj ul rendimentin fizik dhe mendor; mund të nxisë ose të rëndojë sëmundjet e mushkërive, zemrës dhe lëkurës; në rastin më të keq sjell ngrirje, hipotermi dhe aksidente. Standardet e quajnë punën të ftohtë nga rreth +10 °C në punë të lehtë, disa nga +15 °C.",
        "Eine finnische Übersicht nennt, was Kälte bewirkt. Im mildesten Fall lenkt sie ab; dann senkt sie die körperliche und geistige Leistung; sie kann Krankheiten von Lunge, Herz und Haut auslösen oder verschlimmern; im schlimmsten Fall bringt sie Erfrierungen, Unterkühlung und Unfälle. Normen nennen Arbeit ab etwa +10 °C bei leichter Tätigkeit kalt, manche ab +15 °C."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("2–3 s", "2–3 s", "2–3 s"), t: x("for frostbite to start when bare skin touches metal at −15 °C or colder", "derisa të nisë ngrirja kur lëkura e zhveshur prek metal në −15 °C ose më ftohtë", "bis Erfrierungen beginnen, wenn nackte Haut Metall bei −15 °C oder kälter berührt") },
          { n: x("+3%", "+3%", "+3 %"), t: x("energy cost of the work for each extra kilogram of clothing; each extra layer adds about 4%", "kosto energjie e punës për çdo kilogram veshjeje më shumë; çdo shtresë më shumë shton rreth 4%", "Energieaufwand der Arbeit je Kilogramm Kleidung mehr; jede weitere Schicht etwa 4 %") },
        ] },
        { type: "p", text: x(
          "In cold stores, the light, repetitive work adds to the cold: in one study, staff at −20 °C had nearly five times the odds of reporting back pain during work as colleagues at normal temperatures. In experiments, cold raised the blood pressure of healthy people by 7 to 26 mmHg. A drop of 1 °C in core temperature can already impair performance markedly.",
          "Në dhomat frigoriferike, puna e lehtë dhe e përsëritur i shtohet të ftohtit: në një studim, punonjësit në −20 °C kishin gati pesë herë më shumë shanse të raportonin dhimbje shpine gjatë punës se kolegët në temperatura normale. Në eksperimente, i ftohti e ngriti tensionin e njerëzve të shëndetshëm me 7 deri 26 mmHg. Një rënie prej 1 °C e temperaturës së brendshme mund ta dobësojë ndjeshëm rendimentin.",
          "Im Kühlhaus kommt zur Kälte die leichte, sich wiederholende Arbeit: In einer Studie gaben Beschäftigte bei −20 °C fast fünfmal so häufig Rückenschmerzen während der Arbeit an wie Kollegen bei normaler Temperatur. In Experimenten hob Kälte den Blutdruck gesunder Menschen um 7 bis 26 mmHg. Schon 1 °C weniger Kerntemperatur kann die Leistung deutlich mindern.") },
        { type: "callout", reading: true, text: x(
          "Warm clothing is part of the answer and part of the load. A worker dressed for −20 °C works harder for the same job.",
          "Veshja e ngrohtë është pjesë e përgjigjes dhe pjesë e ngarkesës. Një punonjës i veshur për −20 °C lodhet më shumë për të njëjtën punë.",
          "Warme Kleidung ist Teil der Antwort und Teil der Last. Wer für −20 °C angezogen ist, arbeitet für dieselbe Aufgabe schwerer.") },
      ],
      note: x(
        "Mäkinen & Hassi (2009), a review of published studies; the figures come from the studies it cites, as it reports them: the back pain odds (64 workers at −20 °C against 58), the clothing costs, the metal contact limits from a European research project. Vibration and white fingers in the cold are in No. 140.",
        "Mäkinen & Hassi (2009), një rishikim i studimeve të botuara; shifrat vijnë nga studimet që citon, siç i raporton: shanset për dhimbje shpine (64 punonjës në −20 °C kundrejt 58), kostot e veshjes, kufijtë e kontaktit me metalin nga një projekt kërkimor evropian. Dridhjet dhe gishtat e bardhë në të ftohtë janë te Nr. 140.",
        "Mäkinen & Hassi (2009), eine Übersicht veröffentlichter Studien; die Zahlen stammen aus den zitierten Studien, wie sie dort berichtet werden: die Chance für Rückenschmerzen (64 Beschäftigte bei −20 °C gegen 58), die Kosten der Kleidung, die Grenzwerte für Metallkontakt aus einem europäischen Forschungsprojekt. Vibration und weiße Finger in der Kälte stehen in Nr. 140."),
      source: ["cold-makinen-2009"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Those who feel cold", "Kush ndien të ftohtë,", "Wer friert,"), x("hurt more", "dhemb më shumë", "hat mehr Schmerzen")],
      lead: x(
        "In 2007–2008, the Tromsø Study in northern Norway asked 6,533 working people aged 30 to 67 whether they worked outdoors or in cold buildings at least a quarter of the time, and, if so, whether they felt cold at work. 779 said yes, four in five of them men. Then it counted the places where each had pain lasting three months or more.",
        "Në 2007–2008, Studimi i Tromsø-s në veri të Norvegjisë pyeti 6.533 njerëz që punonin, të moshës 30 deri 67 vjeç, nëse punonin jashtë ose në ndërtesa të ftohta të paktën një të katërtën e kohës, dhe, nëse po, nëse ndienin të ftohtë në punë. 779 thanë po, katër në pesë prej tyre burra. Pastaj numëroi vendet ku secili kishte dhimbje që zgjaste tre muaj ose më shumë.",
        "2007–2008 fragte die Tromsø-Studie in Nordnorwegen 6.533 Erwerbstätige zwischen 30 und 67, ob sie mindestens ein Viertel der Zeit im Freien oder in kalten Gebäuden arbeiten und, wenn ja, ob sie bei der Arbeit frieren. 779 sagten ja, vier von fünf davon Männer. Dann zählte sie die Stellen, an denen jemand seit drei Monaten oder länger Schmerzen hatte."),
      blocks: [
        { type: "hbars", max: 50, source: ["cold-farbu-2019"],
          label: x("Chronic pain in three or more places, % of each group, Tromsø 2007–2008", "Dhimbje kronike në tri ose më shumë vende, % e çdo grupi, Tromsø 2007–2008", "Chronische Schmerzen an drei oder mehr Stellen, % je Gruppe, Tromsø 2007–2008"),
          items: [
            { k: x("Cold under a quarter of the time (5,754)", "Në të ftohtë nën një të katërtën e kohës (5.754)", "Kälte unter einem Viertel der Zeit (5.754)"), v: 16, n: pc(16) },
            { k: x("In the cold, never feel cold (92)", "Në të ftohtë, nuk ndiejnë kurrë të ftohtë (92)", "In der Kälte, frieren nie (92)"), v: 8, n: pc(8) },
            { k: x("In the cold, sometimes feel cold (635)", "Në të ftohtë, ndiejnë ndonjëherë të ftohtë (635)", "In der Kälte, frieren manchmal (635)"), v: 20, n: pc(20) },
            { k: x("In the cold, often feel cold (52)", "Në të ftohtë, ndiejnë shpesh të ftohtë (52)", "In der Kälte, frieren oft (52)"), v: 40, n: pc(40), alert: true },
          ] },
        { type: "p", text: x(
          "After allowing for age, sex, education, weight, sleep, smoking and physical work, the odds of pain in three or more places were 1.6 times higher for those who worked in the cold, and 3.9 times for those who often felt cold. Those who worked in the cold but never felt cold had no more pain than the rest.",
          "Pasi u morën parasysh mosha, gjinia, arsimi, pesha, gjumi, duhani dhe puna fizike, shanset për dhimbje në tri ose më shumë vende ishin 1,6 herë më të larta për ata që punonin në të ftohtë, dhe 3,9 herë për ata që ndienin shpesh të ftohtë. Ata që punonin në të ftohtë por nuk ndienin kurrë të ftohtë nuk kishin më shumë dhimbje se të tjerët.",
          "Nach Berücksichtigung von Alter, Geschlecht, Bildung, Gewicht, Schlaf, Rauchen und körperlicher Arbeit war die Chance für Schmerzen an drei oder mehr Stellen bei Arbeit in der Kälte 1,6-mal so hoch, bei häufigem Frieren 3,9-mal. Wer in der Kälte arbeitete, aber nie fror, hatte nicht mehr Schmerzen als die übrigen.") },
      ],
      note: x(
        "Farbu et al. (2019), tables 2 and 3: shares of each group, and odds ratios 1.57 (95% CI 1.23–2.01) and 3.90 (2.04–7.45). Neck pain: 13% against 35% among those often cold. A survey at one point in time: it cannot tell whether cold brings pain or pain makes people feel cold.",
        "Farbu et al. (2019), tabelat 2 dhe 3: pjesët e çdo grupi, dhe raportet e shanseve 1,57 (95% CI 1,23–2,01) dhe 3,90 (2,04–7,45). Dhimbja e qafës: 13% kundrejt 35% te ata që ndiejnë shpesh të ftohtë. Një anketë në një moment të vetëm: nuk tregon nëse i ftohti sjell dhimbjen apo dhimbja i bën njerëzit të ndiejnë të ftohtë.",
        "Farbu et al. (2019), Tabellen 2 und 3: Anteile je Gruppe sowie Odds Ratios 1,57 (95-%-KI 1,23–2,01) und 3,90 (2,04–7,45). Nackenschmerzen: 13 % gegen 35 % bei häufigem Frieren. Eine Befragung zu einem Zeitpunkt: Sie zeigt nicht, ob Kälte Schmerzen bringt oder Schmerzen frieren lassen."),
      source: ["cold-farbu-2019"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("A ladder", "Një shkallë", "Eine Leiter"), x("of temperatures", "temperaturash", "der Temperaturen")],
      lead: x(
        "Cold is not one line. Going down the thermometer, the German rules and the research mark the points where something changes: what a room must reach, where cold work begins, where bare hands stop and where a doctor must be involved.",
        "I ftohti nuk është një vijë e vetme. Duke zbritur nëpër termometër, rregullat gjermane dhe kërkimi shënojnë pikat ku ndryshon diçka: çfarë duhet të arrijë një dhomë, ku nis puna në të ftohtë, ku ndalen duart pa doreza dhe ku duhet përfshirë mjeku.",
        "Kälte ist keine einzelne Linie. Das Thermometer hinab markieren deutsche Regeln und Forschung die Punkte, an denen sich etwas ändert: was ein Raum erreichen muss, wo Kältearbeit beginnt, wo bloße Hände aufhören und wo eine Ärztin dazukommen muss."),
      blocks: [
        { type: "timeline", items: [
          { k: deg("+21"), t: x("break rooms and canteens, the whole time they are used", "dhomat e pushimit dhe mensat, gjatë gjithë kohës që përdoren", "Pausen- und Kantinenräume, während der ganzen Nutzung") },
          { k: deg("+15"), t: x("from here down, regular work counts as cold work (DIN 33403-5)", "nga këtu e poshtë, puna e rregullt quhet punë në të ftohtë (DIN 33403-5)", "ab hier abwärts gilt regelmäßige Arbeit als Kältearbeit (DIN 33403-5)") },
          { k: deg("+12"), t: x("lowest air temperature for heavy work standing or walking", "temperatura më e ulët e ajrit për punë të rëndë në këmbë ose në lëvizje", "niedrigste Lufttemperatur für schwere Arbeit im Stehen oder Gehen") },
          { k: deg("0"), t: x("below it, no bare hands on cold surfaces", "nën të, pa duar të zhveshura mbi sipërfaqe të ftohta", "darunter keine bloßen Hände auf kalten Flächen") },
          { k: deg("−12"), t: x("outdoors, with wind above 4.5 m/s, cold injuries start to rise", "jashtë, me erë mbi 4,5 m/s, dëmtimet nga i ftohti nisin të rriten", "im Freien, mit Wind über 4,5 m/s, steigen Kälteverletzungen an") },
          { k: deg("−25"), t: x("extreme cold: occupational medical check-ups become mandatory", "i ftohti ekstrem: kontrollet mjekësore të punës bëhen të detyrueshme", "extreme Kälte: arbeitsmedizinische Vorsorge wird Pflicht") },
        ] },
        { type: "callout", reading: true, text: x(
          "The rule for rooms ends where the cold store begins. Below it, the assessment has to be written for that place.",
          "Rregulli për dhomat mbaron aty ku nis dhoma frigoriferike. Poshtë tij, vlerësimi duhet shkruar për atë vend.",
          "Die Regel für Räume endet, wo das Kühlhaus beginnt. Darunter muss die Beurteilung für genau diesen Ort geschrieben werden.") },
      ],
      note: x(
        "ASR A3.5 (2010, amended 2022), 4.2 and table 1; it does not cover rooms that must be cold for the process, such as cold stores. DGUV, FAQ on cold work: +15 °C after DIN 33403-5, −25 °C and the mandatory check-up under the ArbMedVV. Mäkinen & Hassi (2009): bare hands and the −12 °C threshold, from 657 workers' compensation claims.",
        "ASR A3.5 (2010, ndryshuar 2022), 4.2 dhe tabela 1; nuk mbulon dhomat që duhet të jenë të ftohta për procesin, si dhomat frigoriferike. DGUV, FAQ për punën në të ftohtë: +15 °C sipas DIN 33403-5, −25 °C dhe kontrolli i detyrueshëm sipas ArbMedVV. Mäkinen & Hassi (2009): duart e zhveshura dhe pragu −12 °C, nga 657 kërkesa për dëmshpërblim të punonjësve.",
        "ASR A3.5 (2010, geändert 2022), 4.2 und Tabelle 1; sie gilt nicht für Räume, die prozessbedingt kalt sein müssen, etwa Kühlhäuser. DGUV, FAQ Kältearbeit: +15 °C nach DIN 33403-5, −25 °C und die Pflichtvorsorge nach ArbMedVV. Mäkinen & Hassi (2009): bloße Hände und die Schwelle von −12 °C, aus 657 Entschädigungsfällen."),
      source: ["heat-asr-a35", "cold-dguv-faq", "cold-makinen-2009"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Seven years", "Shtatë vjet", "Sieben Jahre"), x("later", "më vonë", "später")],
      lead: x(
        "A single survey cannot say what came first. So the Tromsø team followed 2,347 of the workers, aged 32 to 60, to the next survey in 2015–2016. It took those who had no or only moderate complaints of the muscles and joints at the start, and compared what the 258 who worked in the cold reported seven to eight years later.",
        "Një anketë e vetme nuk tregon çfarë erdhi e para. Prandaj ekipi i Tromsø-s ndoqi 2.347 nga punonjësit, të moshës 32 deri 60 vjeç, deri në anketën tjetër në 2015–2016. Mori ata që në fillim nuk kishin ose kishin vetëm ankesa të moderuara të muskujve dhe nyjeve, dhe krahasoi çfarë raportuan shtatë deri tetë vjet më vonë 258 që punonin në të ftohtë.",
        "Eine einzelne Befragung kann nicht sagen, was zuerst kam. Deshalb verfolgte das Team in Tromsø 2.347 der Beschäftigten zwischen 32 und 60 bis zur nächsten Befragung 2015–2016. Es nahm jene ohne oder nur mit mäßigen Muskel- und Gelenkbeschwerden zu Beginn und verglich, was die 258 in der Kälte sieben bis acht Jahre später angaben."),
      blocks: [
        { type: "dumbbell", from: x("Cold under a quarter", "Ftohtë nën një të katërtën", "Kälte unter einem Viertel"), to: x("A quarter or more", "Një e katërta ose më shumë", "Ein Viertel oder mehr"), min: 0, max: 60, rowH: 24, source: ["cold-farbu-2021"],
          label: x("Complaints 7–8 years later among those with none at the start, % (2015–2016)", "Ankesat 7–8 vjet më vonë te ata që nuk kishin asnjë në fillim, % (2015–2016)", "Beschwerden 7–8 Jahre später bei denen, die anfangs keine hatten, % (2015–2016)"),
          rows: [
            { k: x("Moderate complaints", "Ankesa të moderuara", "Mäßige Beschwerden"), a: 39.7, an: dpc("39.7"), b: 50.4, bn: dpc("50.4"), alert: true },
            { k: x("Severe complaints", "Ankesa të rënda", "Starke Beschwerden"), a: 5.0, an: dpc("5.0"), b: 6.5, bn: dpc("6.5") },
            { k: x("Three or more regions", "Tri ose më shumë zona", "Drei oder mehr Bereiche"), a: 11.4, an: dpc("11.4"), b: 17.9, bn: dpc("17.9") },
          ] },
        { type: "p", text: x(
          "Across everyone followed, cold work raised the risk of any complaint by 15% after adjustment. It did not raise the risk of severe complaints or of complaints in three or more regions, and among those who already had moderate complaints it made no clear difference. The authors call the increase small.",
          "Për të gjithë të ndjekurit, puna në të ftohtë e rriti rrezikun e çdo ankese me 15% pas rregullimit. Nuk e rriti rrezikun e ankesave të rënda ose të ankesave në tri ose më shumë zona, dhe te ata që kishin tashmë ankesa të moderuara nuk bëri ndryshim të qartë. Autorët e quajnë rritjen të vogël.",
          "Über alle Verfolgten erhöhte Kältearbeit das Risiko irgendeiner Beschwerde nach Bereinigung um 15 %. Das Risiko starker Beschwerden oder von Beschwerden in drei oder mehr Bereichen stieg nicht, und bei denen mit schon mäßigen Beschwerden machte sie keinen klaren Unterschied. Die Autoren nennen den Anstieg klein.") },
      ],
      note: x(
        "Farbu et al. (2021), tables 2 and 3: 1,260 against 123 workers without complaints at the start; incidence rate ratio 1.15 (95% CI 1.03–1.29). Cold was asked only once, in 2007–2008, with one rough question; some office workers answered yes. Workers who left cold jobs because of pain may hide part of the effect.",
        "Farbu et al. (2021), tabelat 2 dhe 3: 1.260 kundrejt 123 punonjësve pa ankesa në fillim; raporti i normave të incidencës 1,15 (95% CI 1,03–1,29). I ftohti u pyet vetëm një herë, në 2007–2008, me një pyetje të përafërt; disa punonjës zyre u përgjigjën po. Punonjësit që lanë punët e ftohta për shkak të dhimbjes mund ta fshehin një pjesë të efektit.",
        "Farbu et al. (2021), Tabellen 2 und 3: 1.260 gegen 123 Beschäftigte ohne Beschwerden zu Beginn; Inzidenzratenverhältnis 1,15 (95-%-KI 1,03–1,29). Kälte wurde nur einmal, 2007–2008, mit einer groben Frage erfasst; auch Büroangestellte sagten ja. Wer kalte Arbeit wegen Schmerzen verließ, kann einen Teil des Effekts verdecken."),
      source: ["cold-farbu-2021"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("A thermometer,", "Një termometër,", "Ein Thermometer,"), x("a question, the hands", "një pyetje, duart", "eine Frage, die Hände")],
      lead: x(
        "Air temperature is the first number, but not the only one: draughts, wet work, cold surfaces and clothing change what the body loses. In a study of seafood workers, feeling cold did not follow the measured air temperature. So the check has three parts: measure the room, ask the people, look at the hands.",
        "Temperatura e ajrit është numri i parë, por jo i vetmi: rrymat e ajrit, puna me lagështi, sipërfaqet e ftohta dhe veshja ndryshojnë sa humbet trupi. Në një studim me punonjës të prodhimeve të detit, ndjenja e të ftohtit nuk ndoqi temperaturën e matur të ajrit. Prandaj kontrolli ka tri pjesë: mat dhomën, pyet njerëzit, shiko duart.",
        "Die Lufttemperatur ist die erste Zahl, aber nicht die einzige: Zugluft, Nassarbeit, kalte Flächen und Kleidung ändern, was der Körper verliert. In einer Studie mit Beschäftigten der Fischindustrie folgte das Frieren nicht der gemessenen Lufttemperatur. Der Check hat daher drei Teile: den Raum messen, die Menschen fragen, auf die Hände sehen."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Measure the air", "Mat ajrin", "Luft messen"), p: x("a shielded thermometer, ±0.5 °C, at 0.6 m sitting and 1.1 m standing", "termometër i mbrojtur nga rrezatimi, ±0,5 °C, në 0,6 m ulur dhe 1,1 m në këmbë", "strahlungsgeschütztes Thermometer, ±0,5 °C, in 0,6 m sitzend und 1,1 m stehend") },
          { h: x("Compare with the task", "Krahaso me detyrën", "Mit der Tätigkeit vergleichen"), p: x("20, 19, 17 or 12 °C by posture and effort; below: heaters first, then warm-up breaks, then clothing", "20, 19, 17 ose 12 °C sipas qëndrimit dhe mundimit; poshtë tyre: ngrohëse së pari, pastaj pushime ngrohjeje, pastaj veshje", "20, 19, 17 oder 12 °C nach Haltung und Schwere; darunter: erst Heizung, dann Aufwärmzeiten, dann Kleidung") },
          { h: x("Ask the question", "Bëj pyetjen", "Die Frage stellen"), p: x("“Do you feel cold at work: often, sometimes, never?”", "„A ndien të ftohtë në punë: shpesh, ndonjëherë, kurrë?“", "„Frieren Sie bei der Arbeit: oft, manchmal, nie?“") },
          { h: x("Look at the hands", "Shiko duart", "Auf die Hände sehen"), p: x("no bare hands on surfaces below 0 °C: metal grips, tools, frozen goods", "pa duar të zhveshura mbi sipërfaqe nën 0 °C: kapëse metalike, vegla, mallra të ngrira", "keine bloßen Hände an Flächen unter 0 °C: Metallgriffe, Werkzeug, Tiefkühlware") },
          { h: x("Know who is at risk", "Di kush rrezikohet", "Wissen, wer gefährdet ist"), p: x("asthma, heart disease, high blood pressure, diabetes, Raynaud's: advice from the company doctor", "astma, sëmundje zemre, tension i lartë, diabet, Raynaud: këshilla nga mjeku i ndërmarrjes", "Asthma, Herzkrankheit, Bluthochdruck, Diabetes, Raynaud: Rat der Betriebsärztin") },
        ] },
        { type: "callout", reading: true, text: x(
          "The thermometer tells you about the room. The question tells you about the people in it, and in Tromsø it was the answer that went with the pain.",
          "Termometri të tregon për dhomën. Pyetja të tregon për njerëzit brenda saj, dhe në Tromsø ishte përgjigjja ajo që shkonte bashkë me dhimbjen.",
          "Das Thermometer sagt etwas über den Raum. Die Frage sagt etwas über die Menschen darin, und in Tromsø ging die Antwort mit den Schmerzen einher.") },
      ],
      note: x(
        "ASR A3.5 (2010, amended 2022), 4.1(6) and 4.2(2) with table 1; the order of measures is the rule's. Farbu et al. (2019) for the question and the seafood study they cite. Mäkinen & Hassi (2009) for gloves, the groups at risk and work-rest planning. Asking the question every winter is the editors' suggestion.",
        "ASR A3.5 (2010, ndryshuar 2022), 4.1(6) dhe 4.2(2) me tabelën 1; radha e masave është e rregullit. Farbu et al. (2019) për pyetjen dhe studimin e prodhimeve të detit që citojnë. Mäkinen & Hassi (2009) për dorezat, grupet në rrezik dhe planifikimin e punës e pushimit. Pyetja çdo dimër është sugjerim i redaksisë.",
        "ASR A3.5 (2010, geändert 2022), 4.1 Abs. 6 und 4.2 Abs. 2 mit Tabelle 1; die Reihenfolge der Maßnahmen ist die der Regel. Farbu et al. (2019) für die Frage und die zitierte Studie zur Fischindustrie. Mäkinen & Hassi (2009) für Handschuhe, gefährdete Gruppen und Arbeits-Pausen-Planung. Die Frage jeden Winter ist ein Vorschlag der Redaktion."),
      source: ["heat-asr-a35", "cold-farbu-2019", "cold-makinen-2009"],
    },
    {
      id: "tool", tool: "/tools/risk-assessment/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The cold check", "Kontrolli i të ftohtit", "Der Kältecheck"), x("for one area", "për një zonë", "für einen Bereich")],
      lead: x(
        "Risk Assessment follows the eleven hazard groups of the German handbook: cold surfaces sit in the thermal group, cold air and draughts in the working environment group, with ASR A3.5 as its reference. For each hazard it keeps measures in the STOP order, each with an owner, a due date and a check of whether it worked.",
        "Risk Assessment ndjek njëmbëdhjetë grupet e rreziqeve të manualit gjerman: sipërfaqet e ftohta janë te grupi termik, ajri i ftohtë dhe rrymat te grupi i mjedisit të punës, me ASR A3.5 si referencë. Për çdo rrezik mban masat sipas radhës STOP, secila me përgjegjës, afat dhe kontroll nëse funksionoi.",
        "Risk Assessment folgt den elf Gefährdungsfaktoren des BAuA-Handbuchs: kalte Oberflächen gehören zur thermischen Gruppe, kalte Luft und Zugluft zur Arbeitsumgebung, mit der ASR A3.5 als Verweis. Für jede Gefährdung hält es Maßnahmen in der STOP-Reihenfolge fest, jede mit Verantwortlichem, Termin und Wirksamkeitsprüfung."),
      blocks: [
        { type: "form", items: [
          { h: x("Area and work", "Zona dhe puna", "Bereich und Tätigkeit"), hint: x("cold store, dock, outdoors; light, medium or heavy; how long at a time", "dhomë frigoriferike, rampë, jashtë; e lehtë, mesatare apo e rëndë; sa gjatë njëherësh", "Kühlhaus, Rampe, im Freien; leicht, mittel oder schwer; wie lange am Stück") },
          { h: x("Measured", "E matur", "Gemessen"), hint: x("air temperature and height; draughts, wet work, wind outdoors", "temperatura e ajrit dhe lartësia; rryma ajri, punë me lagështi, era jashtë", "Lufttemperatur und Höhe; Zugluft, Nassarbeit, Wind im Freien") },
          { h: x("Who feels cold", "Kush ndien të ftohtë", "Wer friert"), hint: x("often, sometimes, never: how many of the team", "shpesh, ndonjëherë, kurrë: sa veta nga ekipi", "oft, manchmal, nie: wie viele im Team") },
          { h: x("Hands and surfaces", "Duart dhe sipërfaqet", "Hände und Flächen"), hint: x("gloves on? metal grips, tools and frozen goods touched", "a mbahen doreza? kapëse metalike, vegla dhe mallra të ngrira që preken", "Handschuhe an? berührte Metallgriffe, Werkzeuge und Tiefkühlware") },
          { h: x("Warm-up and clothing", "Ngrohja dhe veshja", "Aufwärmen und Kleidung"), hint: x("a warm room near by; planned breaks; dry spare clothing", "një dhomë e ngrohtë afër; pushime të planifikuara; veshje rezervë e thatë", "warmer Raum in der Nähe; geplante Pausen; trockene Ersatzkleidung") },
          { h: x("Measure and owner", "Masa dhe përgjegjësi", "Maßnahme und Verantwortlich"), hint: x("heater, door curtain, rota, gloves; doctor at −25 °C; who, by when", "ngrohëse, perde dere, rotacion, doreza; mjeku në −25 °C; kush, deri kur", "Heizstrahler, Torvorhang, Wechsel, Handschuhe; Ärztin ab −25 °C; wer, bis wann") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, drawn from ASR A3.5 (2022), the DGUV page on cold work and Mäkinen & Hassi (2009); it has not been tested. Risk Assessment records hazards, measures and checks; it does not measure temperature and sets no warm-up times. It is not legal advice.",
        "Formulari është propozim i redaksisë, i nxjerrë nga ASR A3.5 (2022), faqja e DGUV-së për punën në të ftohtë dhe Mäkinen & Hassi (2009); nuk është provuar. Risk Assessment regjistron rreziqet, masat dhe kontrollet; nuk mat temperaturën dhe nuk cakton kohë ngrohjeje. Nuk është këshillë ligjore.",
        "Das Formular ist ein Vorschlag der Redaktion, abgeleitet aus ASR A3.5 (2022), der DGUV-Seite zur Kältearbeit und Mäkinen & Hassi (2009); es ist nicht geprüft. Risk Assessment dokumentiert Gefährdungen, Maßnahmen und Prüfungen; es misst keine Temperatur und legt keine Aufwärmzeiten fest. Es ist keine Rechtsberatung."),
      source: ["heat-asr-a35", "cold-dguv-faq", "cold-makinen-2009"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
