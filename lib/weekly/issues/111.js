// Management Review, No. 111: Does management matter? The randomised experiment in Indian textile plants, what it
// changed and what was left nine years later, and how the World Management Survey scores management. Block: Role.
// Facts and their sources: docs/revista/management-review-nr-111.md. Bloom, Eifert, Mahajan, McKenzie & Roberts
// (2013, the published QJE article), Bloom & Van Reenen (2007, the published QJE article) and Bloom, Mahajan,
// McKenzie & Roberts (2020, the published AEJ: Applied article) were read in full, all from the copies on Nicholas
// Bloom's Stanford page. Their online appendices were not read; no figure comes from them. The working-paper versions
// of the Indian study (2010–2011) report an 11% productivity gain and are not used. Bloom & Van Reenen (2010, JEP) did
// not open and is not used. The organisation of firms across countries (bloom-2012) is No. 16, standard work No. 35,
// maintenance No. 105, why standards fade Volume 4 of the treatise: not repeated. The Hawthorne effect is No. 112.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
// "−43%" in English and Albanian, "−43 %" in German.
const pcs = (s) => x(`${s}%`, `${s}%`, `${s} %`);

export default {
  number: 111,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Does management matter?", "A ka rëndësi menaxhimi?", "Zählt gutes Management?"), x("The experiment in the textile plants", "Eksperimenti në fabrikat e tekstilit", "Das Experiment in den Webereien")],
  sub: x(
    "Textile plants drawn by lot, 38 basic practices, fewer defects and less yarn, why the owners had not adopted them, what was left nine years later, a double-blind interview, and a practice check on the floor.",
    "Fabrika tekstili të zgjedhura me short, 38 praktika bazë, më pak defekte dhe më pak fije në magazinë, pse pronarët nuk i kishin marrë, çfarë mbeti nëntë vjet më vonë, një intervistë me dy anë të verbëra, dhe një kontroll praktikash në vend.",
    "Webereien per Los ausgewählt, 38 grundlegende Praktiken, weniger Fehler und weniger Garn auf Lager, warum die Eigentümer sie nicht eingeführt hatten, was neun Jahre später blieb, ein doppelt blindes Interview und ein Praxis-Check vor Ort."),
  seo: x(
    "Does management matter? A randomised experiment in Indian textile plants, the World Management Survey, what lasted nine years, and a practice check.",
    "A ka rëndësi menaxhimi? Një eksperiment me short në fabrika tekstili në Indi, World Management Survey, çfarë zgjati dhe një kontroll praktikash.",
    "Zählt Management? Ein Zufallsexperiment in indischen Webereien, der World Management Survey, was neun Jahre hielt, und ein Praxis-Check."),
  feature: x(
    "Can management be tested like a medicine? In 2008, researchers drew lots among Indian textile plants: some got five months of help with basic routines, others only a diagnosis. Within a year, quality defects fell by 43% and productivity rose by 17%. Issue 111 shows the 38 practices, why the owners had not adopted them, what was left nine years later, how the World Management Survey scores management without telling the managers, and ends with a practice check.",
    "A mund të provohet menaxhimi si një ilaç? Më 2008, studiuesit hodhën short mes fabrikave indiane të tekstilit: disa morën pesë muaj ndihmë me rutinat bazë, të tjerat vetëm një diagnozë. Brenda një viti, defektet e cilësisë ranë me 43% dhe produktiviteti u rrit me 17%. Numri 111 tregon 38 praktikat, pse pronarët nuk i kishin marrë, çfarë mbeti nëntë vjet më vonë, si e vlerëson World Management Survey menaxhimin pa ua thënë menaxherëve, dhe mbyllet me një kontroll praktikash.",
    "Lässt sich Management prüfen wie ein Medikament? 2008 losten Forscher unter indischen Webereien: Einige bekamen fünf Monate Hilfe bei grundlegenden Routinen, andere nur eine Diagnose. Binnen eines Jahres fielen die Qualitätsfehler um 43 %, die Produktivität stieg um 17 %. Ausgabe 111 zeigt die 38 Praktiken, warum die Eigentümer sie nicht eingeführt hatten, was neun Jahre später blieb, wie der World Management Survey Management bewertet, ohne es den Managern zu sagen, und endet mit einem Praxis-Check."),
  figure: { n: pc(17), by: "Bloom et al., 2013", t: x(
    "higher productivity within the first year in Indian textile plants drawn by lot for help with basic management practices, against plants without it.",
    "produktivitet më i lartë brenda vitit të parë në fabrikat indiane të tekstilit që u zgjodhën me short për ndihmë me praktikat bazë të menaxhimit, kundrejt fabrikave pa këtë ndihmë.",
    "höhere Produktivität im ersten Jahr in indischen Webereien, die per Los Hilfe bei grundlegenden Managementpraktiken bekamen, gegenüber Werken ohne diese Hilfe.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Free consulting, drawn by lot", "Këshillim falas, me short", "Kostenlose Beratung, per Los") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Nine years later", "Nëntë vjet më vonë", "Neun Jahre später") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The practice check on the floor", "Kontrolli i praktikave në vend", "Der Praxis-Check vor Ort") },
  ],
  sources: ["mgmt-bloom-2013", "mgmt-bloom-2020", "mgmt-bloom-vanreenen-2007"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Is good management a cause of good results, or only something successful firms can afford? For decades the evidence was correlation. This issue is about the experiment that tested it: plants drawn by lot, basic practices brought in, and what was still there nine years later.",
        "A është menaxhimi i mirë shkak i rezultateve të mira, apo vetëm diçka që e përballojnë firmat e suksesshme? Për dekada, provat ishin lidhje statistikore. Ky numër flet për eksperimentin që e provoi: fabrika të zgjedhura me short, praktika bazë të futura, dhe çfarë kishte mbetur nëntë vjet më vonë.",
        "Ist gutes Management eine Ursache guter Ergebnisse oder nur etwas, das sich erfolgreiche Firmen leisten können? Jahrzehntelang gab es dafür nur Korrelationen. Diese Ausgabe handelt vom Experiment, das es prüfte: Werke per Los, grundlegende Praktiken eingeführt, und was neun Jahre später noch da war."),
      body: x(
        "Seventeen textile firms near Mumbai got free consulting; a computer chose which plants got five months of help. Defects fell by 43% and productivity rose by 17%. The 38 practices were simple, and they had been missing mostly for lack of information. Nine years on, part had been dropped, but the gap had not closed. A double-blind interview shows how management is scored, and a practice check closes the issue.",
        "Shtatëmbëdhjetë firma tekstili pranë Mumbait morën këshillim falas; një kompjuter zgjodhi cilat fabrika do të merrnin pesë muaj ndihmë. Defektet ranë me 43% dhe produktiviteti u rrit me 17%. 38 praktikat ishin të thjeshta, dhe mungonin kryesisht nga mungesa e informacionit. Nëntë vjet më vonë, një pjesë ishte braktisur, por diferenca nuk ishte mbyllur. Një intervistë me dy anë të verbëra tregon si vlerësohet menaxhimi, dhe një kontroll praktikash e mbyll numrin.",
        "Siebzehn Textilfirmen bei Mumbai bekamen kostenlose Beratung; ein Computer bestimmte, welche Werke fünf Monate Hilfe erhielten. Die Fehler fielen um 43 %, die Produktivität stieg um 17 %. Die 38 Praktiken waren einfach, und sie fehlten vor allem aus Mangel an Information. Neun Jahre später war ein Teil aufgegeben, der Abstand aber nicht geschlossen. Ein doppelt blindes Interview zeigt, wie Management bewertet wird, und ein Praxis-Check schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Free consulting,", "Këshillim falas,", "Kostenlose Beratung,"), x("drawn by lot", "me short", "per Los")],
      lead: x(
        "In 2008 Nicholas Bloom and four colleagues offered free consulting to cotton-weaving firms around Mumbai. Seventeen family firms, with about 270 employees each, agreed. A computer drew which plants got a month of diagnosis and four months of help to put changes in place, and which got the diagnosis only.",
        "Më 2008 Nicholas Bloom dhe katër kolegë u ofruan këshillim falas firmave që endin pëlhurë pambuku rreth Mumbait. Pranuan shtatëmbëdhjetë firma familjare, me rreth 270 punonjës secila. Një kompjuter hodhi shortin se cilat fabrika do të merrnin një muaj diagnozë dhe katër muaj ndihmë për të zbatuar ndryshimet, dhe cilat vetëm diagnozën.",
        "2008 boten Nicholas Bloom und vier Kollegen Baumwollwebereien rund um Mumbai kostenlose Beratung an. Siebzehn Familienfirmen mit je etwa 270 Beschäftigten sagten zu. Ein Computer loste aus, welche Werke einen Monat Diagnose und vier Monate Hilfe bei der Umsetzung bekamen und welche nur die Diagnose."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("14 : 6", "14 : 6", "14 : 6"), t: x("plants with the five months of help, against plants with the diagnosis only", "fabrika me pesë muajt e ndihmës, kundrejt fabrikave vetëm me diagnozën", "Werke mit den fünf Monaten Hilfe gegen Werke nur mit der Diagnose") },
          { n: x("781 : 273", "781 : 273", "781 : 273"), t: x("consultant hours per plant on average, the same two groups", "orë konsulenti për fabrikë mesatarisht, të njëjtat dy grupe", "Beraterstunden je Werk im Schnitt, dieselben zwei Gruppen") },
        ] },
        { type: "p", text: x(
          "The floors were often dirty and cluttered, yarn lay for months in several places without a system, and checking and mending took 19% of the workforce. Before the start, 93% of the treated plants recorded defects, but only 29% looked at them daily or by type, and none had a way to analyse them and act.",
          "Dyshemetë ishin shpesh të pista dhe të zëna, fija rrinte me muaj në disa vende pa asnjë sistem, dhe kontrolli e riparimi i pëlhurës merrnin 19% të fuqisë punëtore. Para nisjes, 93% e fabrikave që morën ndihmën i regjistronin defektet, por vetëm 29% i shihnin çdo ditë ose sipas llojit, dhe asnjëra nuk kishte një mënyrë për t'i analizuar dhe për të vepruar.",
          "Die Böden waren oft schmutzig und vollgestellt, Garn lag monatelang an mehreren Stellen ohne System, und Prüfen und Ausbessern banden 19 % der Belegschaft. Vor dem Start erfassten 93 % der behandelten Werke Fehler, aber nur 29 % sahen sie täglich oder nach Art an, und keines hatte einen Weg, sie auszuwerten und zu handeln.") },
        { type: "callout", reading: true, text: x(
          "The records existed. What was missing was the habit of reading them and acting the next day.",
          "Regjistrimet ekzistonin. Mungonte zakoni për t'i lexuar dhe për të vepruar të nesërmen.",
          "Die Aufzeichnungen gab es. Es fehlte die Gewohnheit, sie zu lesen und am nächsten Tag zu handeln.") },
      ],
      note: x(
        "Bloom et al. (2013), QJE; project 2008–2010, 28 plants in 17 firms, 20 of them in the experiment. Of 66 firms contacted, 17 took part, so the results hold for firms that accept help. The help came from a large international consultancy; the study, not the firms, paid for it.",
        "Bloom et al. (2013), QJE; projekti 2008–2010, 28 fabrika në 17 firma, 20 prej tyre në eksperiment. Nga 66 firma të kontaktuara morën pjesë 17, ndaj rezultatet vlejnë për firmat që e pranojnë ndihmën. Ndihma erdhi nga një firmë e madhe ndërkombëtare konsulence; e pagoi studimi, jo firmat.",
        "Bloom et al. (2013), QJE; Projekt 2008–2010, 28 Werke in 17 Firmen, 20 davon im Experiment. Von 66 angesprochenen Firmen machten 17 mit, die Ergebnisse gelten also für Firmen, die Hilfe annehmen. Die Hilfe kam von einer großen internationalen Beratung; bezahlt hat sie die Studie, nicht die Firmen."),
      source: ["mgmt-bloom-2013"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Fewer defects,", "Më pak defekte,", "Weniger Fehler,"), x("less yarn, more cloth", "më pak fije, më shumë pëlhurë", "weniger Garn, mehr Stoff")],
      lead: x(
        "The data came weekly from the machine logs, about 100 weeks per plant. Against the control plants, the treated plants cut quality defects by 43% and yarn stocks by 22%, and raised output by 9%. Productivity rose by 17% within the first year.",
        "Të dhënat vinin çdo javë nga regjistrat e makinave, rreth 100 javë për fabrikë. Kundrejt fabrikave të kontrollit, fabrikat që morën ndihmën i ulën defektet e cilësisë me 43% dhe stokun e fijes me 22%, dhe e rritën prodhimin me 9%. Produktiviteti u rrit me 17% brenda vitit të parë.",
        "Die Daten kamen wöchentlich aus den Maschinenprotokollen, rund 100 Wochen je Werk. Gegenüber den Kontrollwerken senkten die behandelten Werke die Qualitätsfehler um 43 % und den Garnbestand um 22 % und steigerten den Ausstoß um 9 %. Die Produktivität stieg im ersten Jahr um 17 %."),
      blocks: [
        { type: "hbars", max: 50, source: ["mgmt-bloom-2013"],
          label: x("Change in the treated plants against the control plants after the intervention (2013)", "Ndryshimi në fabrikat me ndihmë kundrejt fabrikave të kontrollit pas ndërhyrjes (2013)", "Veränderung in den behandelten Werken gegenüber den Kontrollwerken nach der Intervention (2013)"),
          items: [
            { k: x("Quality defects", "Defektet e cilësisë", "Qualitätsfehler"), v: 43, n: pcs("−43"), alert: true },
            { k: x("Yarn in stock", "Fija në stok", "Garn auf Lager"), v: 22, n: pcs("−22") },
            { k: x("Output", "Prodhimi", "Ausstoß"), v: 9, n: pcs("+9") },
            { k: x("Productivity (TFP)", "Produktiviteti (TFP)", "Produktivität (TFP)"), v: 17, n: pcs("+17") },
          ] },
        { type: "p", text: x(
          "A faulty loom now showed in the next day's defect figure and was dealt with at that day's quality meeting; before, it could run for weeks. The plants had held about four months of yarn, part of it dead stock nobody knew about. The authors put the gain at about $325,000 a year per plant, for direct costs under $3,000 per firm.",
          "Një tezgjah me defekt tani dukej në shifrën e defekteve të ditës tjetër dhe zgjidhej në mbledhjen e cilësisë po atë ditë; më parë mund të punonte kështu me javë. Fabrikat mbanin fije për rreth katër muaj, një pjesë e saj stok i vdekur që nuk e dinte askush. Autorët e vlerësojnë fitimin rreth 325.000 dollarë në vit për fabrikë, me kosto të drejtpërdrejta nën 3.000 dollarë për firmë.",
          "Ein fehlerhafter Webstuhl zeigte sich nun in der Fehlerzahl des nächsten Tages und kam in der Qualitätsbesprechung desselben Tages auf den Tisch; vorher konnte er wochenlang so laufen. Die Werke hatten Garn für etwa vier Monate, teils toten Bestand, von dem niemand wusste. Die Autoren schätzen den Gewinn auf rund 325.000 Dollar im Jahr je Werk, bei direkten Kosten unter 3.000 Dollar je Firma.") },
        { type: "callout", reading: true, text: x(
          "None of it needed new looms. The change was in what got written down, read and acted on.",
          "Asgjë nga këto nuk kërkoi tezgjahë të rinj. Ndryshimi ishte te çfarë shkruhej, lexohej dhe vihej në punë.",
          "Nichts davon brauchte neue Webstühle. Die Änderung lag darin, was aufgeschrieben, gelesen und umgesetzt wurde.") },
      ],
      note: x(
        "Bloom et al. (2013), Table II: intention-to-treat estimates, data to September 2010, when some plants began buying new looms. Inventory and productivity pass only at the 10% level in the permutation test. The profit is the authors' estimate from these changes; the firms showed no accounts. The Hawthorne effect is in No. 112.",
        "Bloom et al. (2013), tabela II: vlerësime sipas qëllimit për trajtim, të dhëna deri në shtator 2010, kur disa fabrika nisën të blinin tezgjahë të rinj. Stoku dhe produktiviteti kalojnë vetëm në nivelin 10% në testin e permutacionit. Fitimi është vlerësim i autorëve nga këto ndryshime; firmat nuk treguan llogari. Efekti Hawthorne është te Nr. 112.",
        "Bloom et al. (2013), Tabelle II: Intention-to-treat-Schätzungen, Daten bis September 2010, als einige Werke neue Webstühle zu kaufen begannen. Bestand und Produktivität bestehen im Permutationstest nur auf dem 10-%-Niveau. Der Gewinn ist eine Schätzung der Autoren aus diesen Änderungen; Abschlüsse zeigten die Firmen nicht. Der Hawthorne-Effekt steht in Nr. 112."),
      source: ["mgmt-bloom-2013"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("38 practices", "38 praktika", "38 Praktiken"), x("in five areas", "në pesë fusha", "in fünf Bereichen")],
      lead: x(
        "The consultants chose 38 practices that are standard in American, European and Japanese plants, each scored as in place or not. At the start the plants had between 7.9% and 55.3% of them; the treated plants went from 25.6% to 63.4% by August 2010.",
        "Konsulentët zgjodhën 38 praktika që janë standarde në fabrikat amerikane, evropiane dhe japoneze, secila e vlerësuar si e pranishme ose jo. Në nisje, fabrikat kishin nga 7,9% deri në 55,3% të tyre; fabrikat me ndihmë shkuan nga 25,6% në 63,4% deri në gusht 2010.",
        "Die Berater wählten 38 Praktiken, die in amerikanischen, europäischen und japanischen Werken Standard sind, jede bewertet als vorhanden oder nicht. Zu Beginn hatten die Werke zwischen 7,9 % und 55,3 % davon; die behandelten Werke kamen bis August 2010 von 25,6 % auf 63,4 %."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Factory operations", "Puna në fabrikë", "Betrieb"), p: x("regular maintenance, reasons for breakdowns recorded, a tidy floor, standard procedures", "mirëmbajtje e rregullt, arsyet e prishjeve të regjistruara, dysheme e rregullt, procedura standarde", "regelmäßige Wartung, Ausfallgründe erfasst, ein aufgeräumter Boden, Standardabläufe") },
          { h: x("Quality control", "Kontrolli i cilësisë", "Qualitätskontrolle"), p: x("defects recorded by type, read every day, a plan against those that recur", "defektet të regjistruara sipas llojit, të lexuara çdo ditë, një plan kundër atyre që përsëriten", "Fehler nach Art erfasst, täglich ausgewertet, ein Plan gegen wiederkehrende") },
          { h: x("Inventory", "Stoku", "Bestand"), p: x("yarn counted daily against a set level, stored by type and colour", "fija e numëruar çdo ditë kundrejt një niveli të caktuar, e ruajtur sipas llojit dhe ngjyrës", "Garn täglich gegen einen Sollbestand gezählt, nach Art und Farbe gelagert") },
          { h: x("People", "Njerëzit", "Personal"), p: x("rewards linked to performance, a job description for every worker and manager", "shpërblime të lidhura me rezultatin, një përshkrim pune për çdo punëtor dhe menaxher", "leistungsbezogene Prämien, eine Stellenbeschreibung für alle Beschäftigten und Führungskräfte") },
          { h: x("Orders", "Porositë", "Aufträge"), p: x("production tracked order by order, so delivery dates set the priority", "prodhimi i ndjekur porosi për porosi, që afati i dorëzimit të caktojë përparësinë", "Produktion je Auftrag verfolgt, damit Liefertermine den Vorrang bestimmen") },
        ] },
        { type: "p", text: x(
          "Why had the firms not done this before? Practices that were common, owners knew but thought not worth it: many preferred to run machines until they broke. Rare ones, like daily review meetings and posted procedures, they had never heard of. Once convinced, owners already working 68 hours a week often took months to act.",
          "Pse firmat nuk e kishin bërë këtë më parë? Praktikat e zakonshme pronarët i njihnin, por mendonin se nuk ia vlenin: shumë preferonin t'i linin makinat të punonin derisa të prisheshin. Për ato të rrallat, si mbledhjet e përditshme të rishikimit dhe procedurat e afishuara, nuk kishin dëgjuar kurrë. Edhe pasi bindeshin, pronarët, që punonin tashmë 68 orë në javë, shpesh vononin me muaj.",
          "Warum hatten die Firmen das nicht früher getan? Verbreitete Praktiken kannten die Eigentümer, hielten sie aber für nicht lohnend: Viele ließen Maschinen lieber laufen, bis sie ausfielen. Von seltenen, etwa täglichen Besprechungen und ausgehängten Abläufen, hatten sie nie gehört. Einmal überzeugt, brauchten Eigentümer, die schon 68 Stunden pro Woche arbeiteten, oft Monate.") },
        { type: "callout", reading: true, text: x(
          "The first barrier was information. The next one was the owner's own time.",
          "Pengesa e parë ishte informacioni. E dyta ishte koha e vetë pronarit.",
          "Die erste Hürde war Information. Die nächste war die Zeit des Eigentümers.") },
      ],
      note: x(
        "Bloom et al. (2013), section III.B and Table IV; the consultants recorded every two months why each practice was missing, with a fixed flowchart. Only family members held real decisions, and the number of male relatives explained firm size more than management did. Standard work is in No. 35, maintenance in No. 105.",
        "Bloom et al. (2013), seksioni III.B dhe tabela IV; konsulentët shënonin çdo dy muaj pse mungonte secila praktikë, me një skemë të caktuar pyetjesh. Vendimet e vërteta i mbanin vetëm anëtarët e familjes, dhe numri i meshkujve të familjes e shpjegonte madhësinë e firmës më shumë se menaxhimi. Puna standarde është te Nr. 35, mirëmbajtja te Nr. 105.",
        "Bloom et al. (2013), Abschnitt III.B und Tabelle IV; die Berater hielten alle zwei Monate mit einem festen Ablaufschema fest, warum jede Praktik fehlte. Echte Entscheidungen trafen nur Familienmitglieder, und die Zahl der männlichen Verwandten erklärte die Firmengröße stärker als das Management. Standardarbeit steht in Nr. 35, Instandhaltung in Nr. 105."),
      source: ["mgmt-bloom-2013"],
    },
    {
      id: "research", more: "when-improvement-fades",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Nine years", "Nëntë vjet", "Neun Jahre"), x("later", "më vonë", "später")],
      lead: x(
        "In 2017 the same consulting team went back to all 17 firms. The treated plants had dropped some practices: their share fell from 60% at the end of the project to 46%. The control plants fell too, from 40% to 32%, so the gap of about 20 points held.",
        "Më 2017 i njëjti ekip konsulentësh u kthye te të 17 firmat. Fabrikat me ndihmë kishin braktisur disa praktika: pjesa e tyre ra nga 60% në fund të projektit në 46%. Ranë edhe fabrikat e kontrollit, nga 40% në 32%, ndaj diferenca prej rreth 20 pikësh mbeti.",
        "2017 kehrte dasselbe Beraterteam zu allen 17 Firmen zurück. Die behandelten Werke hatten einige Praktiken aufgegeben: Ihr Anteil fiel von 60 % am Projektende auf 46 %. Auch die Kontrollwerke fielen, von 40 % auf 32 %, der Abstand von rund 20 Punkten blieb also."),
      blocks: [
        { type: "pairs", from: x("End of the project (2011)", "Fundi i projektit (2011)", "Projektende (2011)"), to: x("2017", "2017", "2017"), max: 70, source: ["mgmt-bloom-2020"],
          label: x("Share of the 38 practices in use, by group of plants (2020)", "Pjesa e 38 praktikave në përdorim, sipas grupit të fabrikave (2020)", "Anteil der 38 Praktiken in Gebrauch, nach Gruppe der Werke (2020)"),
          rows: [
            { k: x("Plants with the five months of help", "Fabrikat me pesë muajt e ndihmës", "Werke mit fünf Monaten Hilfe"), a: 60, an: pc(60), b: 46, bn: pc(46), alert: true },
            { k: x("Plants with the diagnosis only", "Fabrikat vetëm me diagnozën", "Werke nur mit Diagnose"), a: 40, an: pc(40), b: 32, bn: pc(32) },
          ] },
        { type: "p", text: x(
          "A new plant manager was the main reason practices went: 9.9 of the 16.7% dropped in the treated plants. Practices that needed daily attention were dropped most often, such as daily defect meetings and boards updated every day. Recording defects by type, clearing old stock and preventive maintenance stayed in every plant among the ten or more that took them up.",
          "Një drejtues i ri fabrike ishte arsyeja kryesore pse iknin praktikat: 9,9 nga 16,7% e braktisura në fabrikat me ndihmë. Më shpesh u braktisën praktikat që kërkonin vëmendje çdo ditë, si mbledhjet e përditshme për defektet dhe tabelat e përditësuara çdo ditë. Regjistrimi i defekteve sipas llojit, pastrimi i stokut të vjetër dhe mirëmbajtja parandaluese mbetën në çdo fabrikë nga dhjetë ose më shumë që i morën.",
          "Ein neuer Werksleiter war der Hauptgrund, warum Praktiken verschwanden: 9,9 der 16,7 % aufgegebenen in den behandelten Werken. Am häufigsten fielen Praktiken weg, die tägliche Aufmerksamkeit brauchten, etwa tägliche Fehlerbesprechungen und täglich aktualisierte Tafeln. Fehler nach Art erfassen, Altbestand abbauen und vorbeugende Wartung blieben in allen der zehn oder mehr Werke, die sie einführten.") },
        { type: "callout", reading: true, text: x(
          "What kept machines and stock under control stayed. What lived on one person's daily attention left with that person.",
          "Mbeti ajo që i mbante makinat dhe stokun nën kontroll. Ajo që varej nga vëmendja e përditshme e një personi iku bashkë me të.",
          "Was Maschinen und Bestand im Griff hielt, blieb. Was von der täglichen Aufmerksamkeit einer Person lebte, ging mit ihr.") },
      ],
      note: x(
        "Bloom et al. (2020), AEJ: Applied; shares of the 38 practices on the same scoring grid. Labour productivity, imputed from looms per worker, was about 35% higher in 2017: an estimate, not a measurement. The linked essay asks whether improvement lasts without the manager; why standards fade is Volume 4 of the treatise.",
        "Bloom et al. (2020), AEJ: Applied; pjesët e 38 praktikave me të njëjtën skemë vlerësimi. Produktiviteti i punës, i nxjerrë nga numri i tezgjahëve për punëtor, ishte rreth 35% më i lartë më 2017: vlerësim, jo matje. Eseja e lidhur pyet nëse përmirësimi zgjat pa menaxherin; pse zbehen standardet është te Vëllimi 4 i traktatit.",
        "Bloom et al. (2020), AEJ: Applied; Anteile der 38 Praktiken nach demselben Bewertungsraster. Die Arbeitsproduktivität, aus Webstühlen je Beschäftigtem abgeleitet, lag 2017 um rund 35 % höher: eine Schätzung, keine Messung. Der verlinkte Essay fragt, ob Verbesserung ohne die Führungskraft hält; warum Standards verblassen, steht in Band 4 des Traktats."),
      source: ["mgmt-bloom-2020"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Scored without", "Vlerësim pa", "Bewertet, ohne"), x("being told", "u thënë", "es zu sagen")],
      lead: x(
        "Bloom and John Van Reenen scored 732 medium-sized manufacturers in four countries in 2004. Plant managers were interviewed by phone for about 50 minutes without being told they were scored, by interviewers who knew nothing of the firm's results. Eighteen practices were rated from 1 (worst) to 5 (best).",
        "Bloom dhe John Van Reenen vlerësuan 732 prodhues të mesëm në katër vende më 2004. Drejtuesit e fabrikave u intervistuan me telefon për rreth 50 minuta pa u thënë se po vlerësoheshin, nga intervistues që nuk dinin asgjë për rezultatet e firmës. Tetëmbëdhjetë praktika u notuan nga 1 (më e keqja) në 5 (më e mira).",
        "Bloom und John Van Reenen bewerteten 2004 732 mittelgroße Industriefirmen in vier Ländern. Werksleiter wurden rund 50 Minuten am Telefon befragt, ohne zu erfahren, dass sie bewertet wurden, von Interviewern, die nichts über die Ergebnisse der Firma wussten. Achtzehn Praktiken wurden von 1 (schlechteste) bis 5 (beste) eingestuft."),
      blocks: [
        { type: "hbars", max: 5, source: ["mgmt-bloom-2013"],
          label: x("Average management score of manufacturers, 1 to 5, double-blind survey (2013)", "Nota mesatare e menaxhimit të prodhuesve, 1 deri në 5, anketë me dy anë të verbëra (2013)", "Durchschnittlicher Managementwert von Industriefirmen, 1 bis 5, doppelt blinde Befragung (2013)"),
          items: [
            { k: x("United States, 695 firms", "SHBA, 695 firma", "USA, 695 Firmen"), v: 3.33, n: dec("3.33") },
            { k: x("India, 620 firms", "India, 620 firma", "Indien, 620 Firmen"), v: 2.69, n: dec("2.69") },
            { k: x("Brazil and China, 1,083 firms", "Brazili dhe Kina, 1.083 firma", "Brasilien und China, 1.083 Firmen"), v: 2.67, n: dec("2.67") },
            { k: x("The 17 firms of the experiment", "17 firmat e eksperimentit", "Die 17 Firmen des Experiments"), v: 2.6, n: dec("2.60"), alert: true },
          ] },
        { type: "p", text: x(
          "Questions were open: not “do you promote by tenure?” but “how do you promote?”, followed up until the practice was clear. A second interview, with another manager and another interviewer, in 64 firms agreed closely (correlation 0.73). Higher scores went with higher productivity, profits and survival, but that is a correlation; the Indian experiment tested the cause.",
          "Pyetjet ishin të hapura: jo “a promovoni sipas vjetërsisë?”, por “si promovoni?”, të ndjekura derisa praktika të bëhej e qartë. Një intervistë e dytë, me një drejtues tjetër dhe një intervistues tjetër, në 64 firma u përputh shumë (korrelacion 0,73). Notat më të larta shkonin me produktivitet, fitime dhe mbijetesë më të lartë, por kjo është lidhje; eksperimenti indian provoi shkakun.",
          "Die Fragen waren offen: nicht „Befördern Sie nach Dienstjahren?“, sondern „Wie befördern Sie?“, nachgefragt, bis die Praxis klar war. Ein zweites Interview mit einer anderen Führungskraft und einem anderen Interviewer stimmte in 64 Firmen eng überein (Korrelation 0,73). Höhere Werte gingen mit höherer Produktivität, höheren Gewinnen und besserem Überleben einher, doch das ist eine Korrelation; das indische Experiment prüfte die Ursache.") },
      ],
      note: x(
        "Bars: Bloom et al. (2013), Figure I, firms' average scores by the method of Bloom & Van Reenen (2007), whose interviews ran in summer 2004 with a 54% response rate. The 17 firms are the experiment's, before it began. How firms across countries delegate is in No. 16.",
        "Shiritat: Bloom et al. (2013), figura I, notat mesatare të firmave me metodën e Bloom & Van Reenen (2007), intervistat e të cilëve u bënë në verën e 2004-s me 54% përgjigje. 17 firmat janë ato të eksperimentit, para se të niste. Si delegojnë firmat në vende të ndryshme është te Nr. 16.",
        "Balken: Bloom et al. (2013), Abbildung I, Durchschnittswerte der Firmen nach der Methode von Bloom & Van Reenen (2007), deren Interviews im Sommer 2004 mit 54 % Rücklauf liefen. Die 17 Firmen sind die des Experiments, vor seinem Beginn. Wie Firmen in verschiedenen Ländern delegieren, steht in Nr. 16."),
      source: ["mgmt-bloom-2013", "mgmt-bloom-vanreenen-2007"],
    },
    {
      id: "tool", tool: "/tools/lean-assessment/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The practice check", "Kontrolli i praktikave", "Der Praxis-Check"), x("on the floor", "në vend", "vor Ort")],
      lead: x(
        "Once a quarter, walk one area and ask for the evidence, as the interviews did: an open question first, then the sheet. The Lean Assessment tool scores an area in ten dimensions from 1 to 5, each assessor alone, and shows where the assessors disagree and how the area has moved since the last time.",
        "Një herë në tremujor, ec në një zonë dhe kërko provën, siç bënin intervistat: fillimisht një pyetje e hapur, pastaj fleta. Mjeti Lean Assessment e vlerëson një zonë në dhjetë dimensione nga 1 në 5, secili vlerësues më vete, dhe tregon ku nuk pajtohen vlerësuesit dhe si ka lëvizur zona që nga herën e kaluar.",
        "Einmal im Quartal einen Bereich begehen und nach dem Beleg fragen, wie die Interviews: erst eine offene Frage, dann das Blatt. Das Werkzeug Lean Assessment bewertet einen Bereich in zehn Dimensionen von 1 bis 5, jede Person für sich, und zeigt, wo die Bewertenden auseinanderliegen und wie sich der Bereich seit dem letzten Mal bewegt hat."),
      blocks: [
        { type: "form", items: [
          { h: x("Defects by type", "Defektet sipas llojit", "Fehler nach Art"), hint: x("today's sheet: recorded by type, read today, one action on the most frequent", "fleta e sotme: e regjistruar sipas llojit, e lexuar sot, një veprim për më të shpeshtin", "das heutige Blatt: nach Art erfasst, heute gelesen, eine Maßnahme zum häufigsten") },
          { h: x("Breakdowns", "Prishjet", "Ausfälle"), hint: x("downtime and its reason logged; reviewed at least every two weeks", "koha e ndalesës dhe arsyeja e regjistruar; e rishikuar të paktën çdo dy javë", "Stillstand und Grund erfasst; mindestens alle zwei Wochen ausgewertet") },
          { h: x("Stock", "Stoku", "Bestand"), hint: x("counted against a set level; old stock has a way out", "i numëruar kundrejt një niveli të caktuar; stoku i vjetër ka një rrugëdalje", "gegen einen Sollbestand gezählt; Altbestand hat einen Ausweg") },
          { h: x("Maintenance", "Mirëmbajtja", "Wartung"), hint: x("on a plan, not only after a breakdown; the last check dated", "sipas planit, jo vetëm pas prishjes; kontrolli i fundit me datë", "nach Plan, nicht nur nach Ausfällen; die letzte Prüfung datiert") },
          { h: x("The daily meeting", "Mbledhja e përditshme", "Die tägliche Runde"), hint: x("at a fixed time, on the numbers; what was decided yesterday, by whom", "në një orë të caktuar, mbi shifrat; çfarë u vendos dje dhe nga kush", "zu fester Zeit, an den Zahlen; was gestern beschlossen wurde, von wem") },
          { h: x("Without its starter", "Pa atë që e nisi", "Ohne den, der es anstieß"), hint: x("which of these still runs when the person who began it is away", "cila nga këto vazhdon kur mungon personi që e nisi", "was davon noch läuft, wenn die Person fehlt, die es begann") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on the 38 practices of Bloom et al. (2013), the open questions of Bloom & Van Reenen (2007) and the drops seen by Bloom et al. (2020). It has not been tested. Mark a practice only when you have seen it on the floor, not when you have been told about it.",
        "Karta është propozim i redaksisë, i ndërtuar mbi 38 praktikat e Bloom et al. (2013), pyetjet e hapura të Bloom & Van Reenen (2007) dhe braktisjet që panë Bloom et al. (2020). Nuk është provuar. Shëno një praktikë vetëm kur e ke parë në vend, jo kur të kanë thënë për të.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf die 38 Praktiken von Bloom et al. (2013), die offenen Fragen von Bloom & Van Reenen (2007) und die Rückgänge, die Bloom et al. (2020) sahen. Sie ist nicht geprüft. Eine Praktik nur abhaken, wenn man sie vor Ort gesehen hat, nicht, wenn man davon gehört hat."),
      source: ["mgmt-bloom-2013", "mgmt-bloom-vanreenen-2007", "mgmt-bloom-2020"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
