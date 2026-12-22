// Management Review, No. 175: The bottle without a label: what happens when cleaning products are mixed, moved into
// another bottle or simply not read, where people are hurt by it, what the rules ask of every bottle, and how a manager
// checks a cupboard. Block: Operations. Facts and their sources: docs/revista/management-review-nr-175.md. Read in full:
// Atalla et al. (2024), Clinical Toxicology, and Gharpure et al. (2020), MMWR (both at PubMed Central), and the safety
// alert of the Irish Health and Safety Authority (2026). Read in the parts used: the Gefahrstoffverordnung (§§ 6(12), 8
// and 14, at buzer.de, because gesetze-im-internet.de did not answer) and Regulation (EC) 1272/2008 (consolidated text,
// Articles 17–18, Annex II 1.2 and 2.6). The CDC report on the chlorine release in Arkansas did not open in full: it
// was read in its PubMed abstract and in excerpts of the report and of CDC's correction of 2013, so it carries `via`.
// The correction changes who poured the liquid; the issue tells the corrected version. Safety guidance only: which
// products must not meet, no quantities. Hands and gloves are in No. 170, teams of several languages in No. 55.
import { x, pc } from "../common.js";

const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);
const same = (n) => x(n, n, n);

export default {
  number: 175,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Cleaning chemicals:", "Kimikatet e pastrimit:", "Reinigungsmittel:"), x("the bottle without a label", "shishja pa etiketë", "die Flasche ohne Etikett")],
  sub: x(
    "What happens when cleaning products are mixed or moved into another bottle, why the accidents at work are the more serious ones, what every bottle must say, and how a cupboard is checked.",
    "Çfarë ndodh kur produktet e pastrimit përzihen ose kalojnë në një shishe tjetër, pse aksidentet në punë janë më të rëndat, çfarë duhet të thotë çdo shishe, dhe si kontrollohet një dollap.",
    "Was passiert, wenn Reinigungsmittel gemischt oder umgefüllt werden, warum die Unfälle bei der Arbeit die schwereren sind, was auf jeder Flasche stehen muss und wie man einen Schrank prüft."),
  seo: x(
    "Cleaning chemicals at work: products that must never be mixed, chlorine gas, unlabelled bottles, the labelling rules, and a check for the cupboard.",
    "Kimikatet e pastrimit në punë: produktet që nuk përzihen kurrë, gazi i klorit, shishet pa etiketë, rregullat dhe kontrolli i dollapit.",
    "Reinigungsmittel bei der Arbeit: was nie gemischt werden darf, Chlorgas, Flaschen ohne Etikett, die Kennzeichnung und ein Check für den Schrank."),
  feature: x(
    "Almost every workplace has a cupboard with cleaning products, and almost nobody treats it as a hazard. Issue 175 starts with a drum whose label nobody read, follows 75,186 cases of chlorine and chloramine gas reported to American poison centres, asks what people know about mixing bleach, and follows the product from the supplier's container to the spray bottle. It ends with a round of the cupboard that takes a few minutes.",
    "Pothuajse çdo vend pune ka një dollap me produkte pastrimi, dhe pothuajse askush nuk e trajton si rrezik. Numri 175 nis me një fuçi që etiketën nuk ia lexoi askush, ndjek 75.186 raste me gaz klori dhe kloramine të raportuara te qendrat amerikane të helmimeve, pyet çfarë dinë njerëzit për përzierjen e zbardhuesit, dhe e ndjek produktin nga ena e furnitorit te shishja me spërkatës. Mbyllet me një kontroll të dollapit që zgjat pak minuta.",
    "Fast jeder Betrieb hat einen Schrank mit Reinigungsmitteln, und fast niemand sieht darin eine Gefahr. Ausgabe 175 beginnt mit einem Fass, dessen Etikett niemand las, folgt 75.186 Fällen von Chlor- und Chloramingas, die US-Giftzentralen gemeldet wurden, fragt, was Menschen über das Mischen von Bleichmittel wissen, und begleitet das Produkt vom Gebinde des Lieferanten bis zur Sprühflasche. Am Ende steht ein Rundgang am Schrank, der wenige Minuten dauert."),
  figure: { n: dpc("47.4"), by: "Atalla et al. (2024)", t: x(
    "Share of people exposed to chlorine or chloramine gas at work who were treated in an emergency department. At home: 12.7%. Adults, United States, 2015–2022.",
    "Pjesa e njerëzve të ekspozuar ndaj gazit të klorit ose kloraminës në punë që u trajtuan në urgjencë. Në shtëpi: 12,7%. Të rritur, SHBA, 2015–2022.",
    "Anteil der bei der Arbeit Chlor- oder Chloramingas ausgesetzten Menschen, die in einer Notaufnahme behandelt wurden. Zu Hause: 12,7 %. Erwachsene, USA, 2015–2022.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The label nobody read", "Etiketa që nuk e lexoi askush", "Das Etikett, das niemand las") },
    { page: "numbers", kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: x("Rarer at work, and worse", "Më rrallë në punë, por më rëndë", "Bei der Arbeit seltener, aber schwerer") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("A round of the cupboard", "Një kontroll i dollapit", "Ein Rundgang am Schrank") },
  ],
  sources: ["chem-cdc-arkansas-2012", "chem-hsa-2026", "chem-atalla-2024", "chem-gharpure-2020", "chem-clp-2008", "chem-gefstoffv"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Bleach, acidic toilet cleaner, dishwasher detergent, disinfectant: products bought in any shop stand in the cupboards of offices, kitchens, warehouses and workshops. Each is safe enough when used as its label says. The trouble starts with two everyday habits: mixing one with another to clean better, and pouring what is left into whatever bottle is at hand.",
        "Zbardhues, pastrues acid për tualetin, detergjent pjatalarëseje, dezinfektues: produkte që blihen në çdo dyqan rrinë në dollapët e zyrave, kuzhinave, magazinave dhe punishteve. Secili është mjaft i sigurt kur përdoret siç thotë etiketa. Telashi nis me dy zakone të përditshme: të përziesh një me tjetrin që të pastrojë më mirë, dhe ta hedhësh atë që mbetet në shishen e parë që gjen.",
        "Bleichmittel, saurer WC-Reiniger, Spülmaschinenmittel, Desinfektionsmittel: Produkte aus jedem Laden stehen in den Schränken von Büros, Küchen, Lagern und Werkstätten. Jedes ist sicher genug, wenn man es nach Etikett verwendet. Ärger beginnt mit zwei Alltagsgewohnheiten: eines mit dem anderen zu mischen, damit es besser reinigt, und den Rest in die nächstbeste Flasche zu füllen."),
      body: x(
        "Bleach must never meet an acid or ammonia: the mixture gives off chlorine or chloramine gas. Reported cases happen mostly at home, but those at work are more serious. A label protects only if it is on the bottle, can be understood and is read. All three can be checked in one round.",
        "Zbardhuesi nuk duhet të takohet kurrë me një acid ose me amoniak: përzierja lëshon gaz klori ose kloramine. Rastet e raportuara ndodhin më së shumti në shtëpi, por ato në punë janë më të rënda. Etiketa mbron vetëm nëse është mbi shishe, kuptohet dhe lexohet. Të tria kontrollohen me një kalim të vetëm.",
        "Bleichmittel darf nie mit einer Säure oder mit Ammoniak zusammenkommen: Die Mischung setzt Chlor- oder Chloramingas frei. Gemeldete Fälle geschehen meist zu Hause, doch die bei der Arbeit sind schwerer. Ein Etikett schützt nur, wenn es auf der Flasche ist, verstanden und gelesen wird. Alle drei Punkte prüft ein Rundgang."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The label", "Etiketa që nuk", "Das Etikett,"), x("nobody read", "e lexoi askush", "das niemand las")],
      lead: x(
        "On 27 June 2011, in a poultry plant in Arkansas, sodium hypochlorite, the active part of bleach, was poured into a drum that still held an acidic solution. Chlorine gas filled the room and spread into the plant, where about 600 people were working. All were evacuated.",
        "Më 27 qershor 2011, në një fabrikë shpendësh në Arkansas, hipoklorit natriumi, pjesa vepruese e zbardhuesit, u hodh në një fuçi ku kishte mbetur një tretësirë acide. Gazi i klorit mbushi dhomën dhe u përhap në fabrikë, ku punonin rreth 600 veta. Të gjithë u evakuuan.",
        "Am 27. Juni 2011 wurde in einem Geflügelbetrieb in Arkansas Natriumhypochlorit, der Wirkstoff von Bleichmittel, in ein Fass gefüllt, in dem noch eine saure Lösung stand. Chlorgas füllte den Raum und zog in den Betrieb, wo rund 600 Menschen arbeiteten. Alle wurden evakuiert."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: same("195"), t: x("of 545 workers interviewed said they had sought medical treatment", "nga 545 punonjës të intervistuar thanë se kishin kërkuar mjekim", "von 545 befragten Beschäftigten gaben an, sich in Behandlung begeben zu haben") },
          { n: same("3"), t: x("developed a form of asthma that can last for life", "zhvilluan një formë astme që mund të zgjasë gjithë jetën", "entwickelten eine Form von Asthma, die lebenslang bleiben kann") },
        ] },
        { type: "p", text: x(
          "The first report blamed language: the drum was labelled in English, the worker read only Spanish. Weeks later the health agency corrected it. That worker had only fetched the drum, thinking it held hypochlorite. An English-speaking supervisor did the pouring. He had not read the label; the drum looked like the others.",
          "Raporti i parë fajësoi gjuhën: fuçia kishte etiketë në anglisht, punonjësi lexonte vetëm spanjisht. Disa javë më vonë agjencia e shëndetit e korrigjoi. Ai punonjës vetëm e kishte sjellë fuçinë, duke menduar se kishte hipoklorit. Lëngun e hodhi një mbikëqyrës anglishtfolës. Nuk e kishte lexuar etiketën; fuçia dukej si të tjerat.",
          "Der erste Bericht gab der Sprache die Schuld: Das Fass war englisch beschriftet, der Beschäftigte las nur Spanisch. Wochen später korrigierte die Gesundheitsbehörde. Er hatte das Fass nur geholt, im Glauben, es enthalte Hypochlorit. Eingefüllt hatte ein englischsprachiger Vorgesetzter. Er hatte das Etikett nicht gelesen; das Fass sah aus wie die anderen.") },
        { type: "callout", reading: true, text: x(
          "One could not read the label, the other did not. A drum that looks like its neighbour needs more than words.",
          "Njëri nuk mund ta lexonte etiketën, tjetri nuk e lexoi. Një fuçi që i ngjan fqinjës kërkon më shumë se fjalë.",
          "Der eine konnte das Etikett nicht lesen, der andere tat es nicht. Ein Fass, das seinem Nachbarn gleicht, braucht mehr als Worte.") },
      ],
      note: x(
        "CDC (2012), with its correction of January 2013; read in the abstract and in excerpts. Among its advice: labels in the languages spoken on site, and incompatible chemicals in containers of different size or colour. Teams of several languages are in No. 55.",
        "CDC (2012), me korrigjimin e janarit 2013; lexuar në abstrakt dhe në pjesë të zgjedhura. Ndër këshillat: etiketa në gjuhët që fliten në vend, dhe kimikatet që nuk shkojnë bashkë në enë me madhësi ose ngjyrë tjetër. Ekipet me disa gjuhë janë te Nr. 55.",
        "CDC (2012) mit der Korrektur vom Januar 2013; gelesen im Abstract und in Auszügen. Zu den Empfehlungen gehören Etiketten in den Sprachen vor Ort und unverträgliche Stoffe in Gebinden anderer Größe oder Farbe. Mehrsprachige Teams stehen in Nr. 55."),
      source: ["chem-cdc-arkansas-2012"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Rarer at work,", "Më rrallë në punë,", "Bei der Arbeit seltener,"), x("and worse", "por më rëndë", "aber schwerer")],
      lead: x(
        "From 2015 to 2022, poison centres in the United States recorded 75,186 adults exposed to chlorine or chloramine gas. The yearly number rose from 7,156 to 12,019, with the jump in 2020. About 97% of the exposures were unintentional. Most happened at home; 7,759, one in ten, at work.",
        "Nga 2015 deri në 2022, qendrat e helmimeve në SHBA regjistruan 75.186 të rritur të ekspozuar ndaj gazit të klorit ose kloraminës. Numri vjetor u rrit nga 7.156 në 12.019, me kërcimin në 2020. Rreth 97% e ekspozimeve ishin pa dashje. Shumica ndodhën në shtëpi; 7.759, një në dhjetë, në punë.",
        "Von 2015 bis 2022 erfassten Giftzentralen in den USA 75.186 Erwachsene, die Chlor- oder Chloramingas ausgesetzt waren. Die Jahreszahl stieg von 7.156 auf 12.019, mit dem Sprung 2020. Rund 97 % geschahen unbeabsichtigt. Die meisten Fälle gab es zu Hause; 7.759, jeden zehnten, bei der Arbeit."),
      blocks: [
        { type: "pairs", from: x("At home", "Në shtëpi", "Zu Hause"), to: x("At work", "Në punë", "Bei der Arbeit"), max: 60, source: ["chem-atalla-2024"],
          label: x("What followed the exposure, % of the people exposed in each place, 2015–2022", "Çfarë pasoi pas ekspozimit, % e të ekspozuarve në çdo vend, 2015–2022", "Was auf die Exposition folgte, % der Betroffenen je Ort, 2015–2022"),
          rows: [
            { k: x("Treated in an emergency department", "Trajtuar në urgjencë", "In der Notaufnahme behandelt"), a: 12.7, an: dpc("12.7"), b: 47.4, bn: dpc("47.4"), alert: true },
            { k: x("Moderate or major effects, or death", "Pasoja mesatare a të rënda, ose vdekje", "Mittlere, schwere Folgen oder Tod"), a: 9.4, an: dpc("9.4"), b: 22.2, bn: dpc("22.2") },
            { k: x("Admitted to hospital", "Shtruar në spital", "Stationär aufgenommen"), a: 1.7, an: dpc("1.7"), b: 4.7, bn: dpc("4.7") },
          ] },
        { type: "p", text: x(
          "Of the 50,359 cases with chlorine gas alone, about half were confirmed as bleach mixed with a household acid. The authors suggest that people at work may be exposed to higher doses or for longer, or may simply go to an emergency department sooner. The data cannot tell which.",
          "Nga 50.359 rastet vetëm me gaz klori, rreth gjysma u konfirmuan si zbardhues i përzier me një acid shtëpiak. Autorët hedhin mendimin se në punë njerëzit mund të ekspozohen ndaj dozave më të larta ose për më gjatë, ose thjesht shkojnë më shpejt në urgjencë. Të dhënat nuk e tregojnë cila është.",
          "Von den 50.359 Fällen nur mit Chlorgas war rund die Hälfte bestätigt durch Bleichmittel mit einer Haushaltssäure entstanden. Die Autoren vermuten, dass Menschen bei der Arbeit höheren Dosen oder länger ausgesetzt sind oder einfach eher in die Notaufnahme gehen. Was zutrifft, zeigen die Daten nicht.") },
      ],
      note: x(
        "Atalla et al. (2024), tables 5–7: 65,739 people exposed in a home (their own or another) and 7,759 at work. Calls are self-reported and not every case is reported; doses were not recorded. Most effects were mild; 26 people died in the eight years.",
        "Atalla et al. (2024), tabelat 5–7: 65.739 të ekspozuar në një shtëpi (të tyren ose tjetër) dhe 7.759 në punë. Telefonatat janë vetëraportime dhe jo çdo rast raportohet; dozat nuk u regjistruan. Shumica e pasojave ishin të lehta; në tetë vite vdiqën 26 veta.",
        "Atalla et al. (2024), Tabellen 5–7: 65.739 Betroffene in einer Wohnung (der eigenen oder einer anderen) und 7.759 bei der Arbeit. Die Anrufe sind Selbstauskünfte, nicht jeder Fall wird gemeldet; Dosen wurden nicht erfasst. Die meisten Folgen waren leicht; 26 Menschen starben in den acht Jahren."),
      source: ["chem-atalla-2024"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("From the supplier", "Nga furnitori", "Vom Lieferanten"), x("to the spray bottle", "te shishja me spërkatës", "bis zur Sprühflasche")],
      lead: x(
        "The supplier's container arrives with a full label. The warning is lost at the moment of pouring, when the liquid moves into a bottle that says nothing. European law governs the first container; in Germany the Hazardous Substances Ordinance follows the product through the building.",
        "Ena e furnitorit vjen me etiketë të plotë. Paralajmërimi humbet në çastin e hedhjes, kur lëngu kalon në një shishe që nuk thotë asgjë. Ligji evropian rregullon enën e parë; në Gjermani, rregullorja për lëndët e rrezikshme e ndjek produktin brenda ndërtesës.",
        "Das Gebinde des Lieferanten kommt mit vollem Etikett. Verloren geht die Warnung beim Umfüllen, wenn die Flüssigkeit in eine Flasche kommt, die nichts sagt. Das erste Gebinde regelt europäisches Recht; in Deutschland begleitet die Gefahrstoffverordnung das Produkt durch das Haus."),
      blocks: [
        { type: "chain", items: [
          { h: x("The supplier's container", "Ena e furnitorit", "Das Gebinde des Lieferanten"), p: x("name, pictograms, hazard and safety statements, in the country's language", "emri, piktogramet, fjalitë e rrezikut dhe të sigurisë, në gjuhën e vendit", "Name, Piktogramme, Gefahren- und Sicherheitshinweise, in der Landessprache") },
          { h: x("The register", "Regjistri", "Das Verzeichnis"), p: x("which hazardous products are used, how much, and where", "cilat produkte të rrezikshme përdoren, sa dhe ku", "welche Gefahrstoffe verwendet werden, wie viel und wo") },
          { h: x("The working bottle", "Shishja e punës", "Die Arbeitsflasche"), p: x("its own label: what it is, its hazards, the precautions; never a food or drink container", "etiketa e vet: çfarë është, rreziqet, masat; kurrë enë ushqimi ose pijeje", "eigenes Etikett: Inhalt, Gefahren, Schutzmaßnahmen; nie ein Lebensmittelgefäß") },
          { h: x("The person", "Njeriu", "Der Mensch"), p: x("told before the first use and every year, in a language they understand", "i udhëzuar para përdorimit të parë dhe çdo vit, në një gjuhë që e kupton", "vor dem ersten Einsatz und jährlich unterwiesen, in verständlicher Sprache") },
        ] },
        { type: "callout", text: x(
          "Never bleach with acidic cleaners (chlorine gas) or with ammonia (chloramine gas). The EU warning says: “Do not use together with other products”.",
          "Kurrë zbardhues me pastrues acidë (gaz klori) ose me amoniak (gaz kloramine). Paralajmërimi i BE-së thotë të mos përdoret bashkë me produkte të tjera.",
          "Nie Bleichmittel mit sauren Reinigern (Chlorgas) oder mit Ammoniak (Chloramingas). Der EU-Warnhinweis lautet: „Nicht zusammen mit anderen Produkten verwenden“.") },
      ],
      note: x(
        "Regulation (EC) 1272/2008, Articles 17–18, Annex II 1.2 and 2.6 (the warning applies above 1% active chlorine, for sale to the public). GefStoffV § 6(12), § 8(2) and (5), § 14. Atalla et al. (2024) for the two gases. Other countries have their own rules; this is not legal advice.",
        "Rregullorja (KE) 1272/2008, nenet 17–18, Shtojca II 1.2 dhe 2.6 (paralajmërimi vlen mbi 1% klor aktiv, për shitje te publiku). GefStoffV § 6(12), § 8(2) dhe (5), § 14. Atalla et al. (2024) për dy gazet. Vendet e tjera kanë rregullat e veta; kjo nuk është këshillë ligjore.",
        "Verordnung (EG) 1272/2008, Artikel 17–18, Anhang II 1.2 und 2.6 (der Hinweis gilt über 1 % Aktivchlor, beim Verkauf an die Öffentlichkeit). GefStoffV § 6 Abs. 12, § 8 Abs. 2 und 5, § 14. Atalla et al. (2024) zu den Gasen. Andere Länder haben eigene Regeln; keine Rechtsberatung."),
      source: ["chem-clp-2008", "chem-gefstoffv", "chem-atalla-2024"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Gloves are known,", "Dorezat i dinë,", "Handschuhe kennt man,"), x("mixing is not", "përzierjen jo", "das Mischen nicht")],
      lead: x(
        "In May 2020, when everyone was cleaning more, researchers at the CDC asked 502 adults in the United States which statements about household cleaning products they had heard were true. The advice on protection was widely known. The advice on what must not be mixed was not.",
        "Në maj 2020, kur të gjithë po pastronin më shumë, studiues të CDC-së pyetën 502 të rritur në SHBA cilat pohime për produktet e pastrimit kishin dëgjuar se janë të vërteta. Këshillat për mbrojtjen njiheshin gjerësisht. Këshillat për atë që nuk duhet përzier, jo.",
        "Im Mai 2020, als alle mehr putzten, fragten Forschende der CDC 502 Erwachsene in den USA, welche Aussagen über Haushaltsreiniger sie als wahr gehört hatten. Der Rat zum Schutz war weithin bekannt. Der Rat, was nicht gemischt werden darf, war es nicht."),
      blocks: [
        { type: "hbars", max: 100, source: ["chem-gharpure-2020"],
          label: x("Share who had heard each piece of advice, % of 502 adults, United States, May 2020", "Pjesa që e kishte dëgjuar çdo këshillë, % e 502 të rriturve, SHBA, maj 2020", "Anteil, der den jeweiligen Rat gehört hatte, % von 502 Erwachsenen, USA, Mai 2020"),
          items: [
            { k: x("Air the room well", "Ajrose mirë dhomën", "Gut lüften"), v: 73, n: pc(73) },
            { k: x("Wear gloves", "Mbaj doreza", "Handschuhe tragen"), v: 71, n: pc(71) },
            { k: x("Protect the eyes with some products", "Mbro sytë me disa produkte", "Bei manchen Mitteln Augen schützen"), v: 64, n: pc(64) },
            { k: x("Do not mix bleach with ammonia", "Mos e përziej zbardhuesin me amoniak", "Bleichmittel nicht mit Ammoniak mischen"), v: 58, n: pc(58) },
            { k: x("Do not mix bleach with vinegar", "Mos e përziej zbardhuesin me uthull", "Bleichmittel nicht mit Essig mischen"), v: 35, n: pc(35), alert: true },
          ] },
        { type: "p", text: x(
          "39% reported at least one risky practice in the month before, such as bleach on food or cleaner on bare skin. Even so, most believed they knew how to clean safely.",
          "39% raportuan të paktën një praktikë të rrezikshme në muajin e fundit, si zbardhues mbi ushqime ose pastrues mbi lëkurë të zhveshur. Megjithatë, shumica besonin se dinin të pastronin në mënyrë të sigurt.",
          "39 % berichteten von mindestens einer riskanten Praxis im Monat davor, etwa Bleichmittel auf Lebensmitteln oder Reiniger auf bloßer Haut. Trotzdem glaubten die meisten, sie wüssten, wie man sicher reinigt.") },
        { type: "callout", reading: true, text: x(
          "“Do you know how to use this?” will be answered yes. “What must this never meet?” shows who knows.",
          "Pyetjes „A di ta përdorësh?“ i përgjigjen po. Pyetja „Me çfarë nuk duhet të takohet kurrë?“ tregon kush e di.",
          "Auf „Wissen Sie, wie man das benutzt?“ folgt ein Ja. „Womit darf das nie zusammenkommen?“ zeigt, wer es weiß.") },
      ],
      note: x(
        "Gharpure et al. (2020): weighted shares from an opt-in internet panel; several answers were possible. It asked about the home, not about work, and gives no significance tests.",
        "Gharpure et al. (2020): pjesë të peshuara nga një panel vullnetar në internet; lejoheshin disa përgjigje. Pyeti për shtëpinë, jo për punën, dhe nuk jep teste të rëndësisë statistikore.",
        "Gharpure et al. (2020): gewichtete Anteile aus einem offenen Internet-Panel; mehrere Antworten waren möglich. Gefragt wurde nach dem Haushalt, nicht nach der Arbeit; Signifikanztests fehlen."),
      source: ["chem-gharpure-2020"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Count the bottles", "Numëro shishet", "Flaschen zählen,"), x("that say nothing", "që nuk thonë asgjë", "die nichts sagen")],
      lead: x(
        "In 2026 the Irish safety authority warned of several serious incidents: workers and vulnerable people, children among them, had drunk bleach, descaler or dishwasher detergent, taking it for water. Among the causes it names are chemicals poured into glasses and drinks bottles. The first measure is therefore a count.",
        "Në 2026 autoriteti irlandez i sigurisë paralajmëroi për disa raste të rënda: punonjës dhe njerëz të brishtë, mes tyre fëmijë, kishin pirë zbardhues, heqës gëlqereje ose detergjent pjatalarëseje, duke i marrë për ujë. Ndër shkaqet përmend kimikatet e hedhura në gota dhe shishe pijesh. Prandaj matja e parë është një numërim.",
        "2026 warnte die irische Arbeitsschutzbehörde vor mehreren schweren Vorfällen: Beschäftigte und Schutzbedürftige, darunter Kinder, hatten Bleichmittel, Entkalker oder Spülmaschinenreiniger getrunken, im Glauben, es sei Wasser. Als Ursachen nennt sie auch Chemikalien in Gläsern und Getränkeflaschen. Die erste Messung ist also eine Zählung."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("No label", "Pa etiketë", "Ohne Etikett"), p: x("bottles, buckets and cans whose content is not written on them; target: zero", "shishe, kova dhe bidonë ku nuk shkruhet çfarë kanë; objektivi: zero", "Flaschen, Eimer und Kanister ohne Angabe des Inhalts; Ziel: null") },
          { h: x("Drinks containers", "Enë pijesh", "Getränkegefäße"), p: x("any chemical in a glass, cup, water bottle or food box; target: zero", "çdo kimikat në gotë, filxhan, shishe uji ose kuti ushqimi; objektivi: zero", "jede Chemikalie in Glas, Tasse, Wasserflasche oder Dose; Ziel: null") },
          { h: x("Neighbours", "Fqinjët", "Nachbarn"), p: x("bleach on the same shelf as acidic cleaners or ammonia", "zbardhuesi në të njëjtin raft me pastrues acidë ose amoniak", "Bleichmittel im selben Fach wie saure Reiniger oder Ammoniak") },
          { h: x("Shelf and register", "Rafti dhe regjistri", "Regal und Verzeichnis"), p: x("products on the shelf that are not on the list, and the other way round", "produkte në raft që nuk janë në listë, dhe anasjelltas", "Produkte im Regal, die nicht auf der Liste stehen, und umgekehrt") },
          { h: x("The user's answer", "Përgjigjja e përdoruesit", "Die Antwort"), p: x("what is in it, what must it never meet, what do you do if it smells sharp?", "çfarë ka brenda, me çfarë nuk takohet kurrë, çfarë bën nëse bie erë e fortë?", "Was ist drin, womit nie zusammen, was tun, wenn es stechend riecht?") },
        ] },
        { type: "callout", reading: true, text: x(
          "The answer to the last question is short: stop, leave the room, get fresh air, warn the others and call for help.",
          "Përgjigjja e pyetjes së fundit është e shkurtër: ndalo, dil nga dhoma, merr ajër të pastër, paralajmëro të tjerët dhe thirr ndihmë.",
          "Die Antwort auf die letzte Frage ist kurz: aufhören, Raum verlassen, an die frische Luft, andere warnen, Hilfe rufen.") },
      ],
      note: x(
        "HSA (2026) for the incidents, the containers and the duty to know what to do; it gives no count of the incidents. GefStoffV § 6(12) and § 8 for the register and the containers. The five counts and the targets are the editors' proposal.",
        "HSA (2026) për rastet, enët dhe nevojën që punonjësit të dinë çfarë të bëjnë; nuk jep numrin e rasteve. GefStoffV § 6(12) dhe § 8 për regjistrin dhe enët. Pesë numërimet dhe objektivat janë propozim i redaksisë.",
        "HSA (2026) zu den Vorfällen, den Gefäßen und dazu, dass Beschäftigte wissen müssen, was zu tun ist; eine Zahl der Vorfälle nennt sie nicht. GefStoffV § 6 Abs. 12 und § 8 zu Verzeichnis und Behältern. Die fünf Zählungen und Ziele sind ein Vorschlag der Redaktion."),
      source: ["chem-hsa-2026", "chem-gefstoffv"],
    },
    {
      id: "tool", tool: "/tools/gemba-walk/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("A round", "Një kontroll", "Ein Rundgang"), x("of the cupboard", "i dollapit", "am Schrank")],
      lead: x(
        "Gemba Walk runs layered checks on the floor with yes, no or not applicable, and turns findings into actions with an owner. Its hotel template already asks the team lead every day whether chemicals are labelled and stored closed and gloves are worn. A team can save its own questions. These six make the round complete.",
        "Gemba Walk drejton kontrolle me nivele në terren me po, jo ose nuk zbatohet, dhe i kthen gjetjet në veprime me përgjegjës. Shablloni i tij për hotelet e pyet tashmë çdo ditë drejtuesin e ekipit nëse kimikatet kanë etiketë, ruhen të mbyllura dhe përdoren doreza. Ekipi mund të ruajë pyetjet e veta. Këto gjashtë e plotësojnë kontrollin.",
        "Gemba Walk führt gestufte Prüfungen vor Ort mit Ja, Nein oder entfällt und macht Befunde zu Maßnahmen mit Verantwortlichen. Die Hotelvorlage fragt die Teamleitung schon täglich, ob Chemikalien gekennzeichnet und verschlossen sind und Handschuhe getragen werden. Ein Team kann eigene Fragen speichern. Diese sechs machen den Rundgang vollständig."),
      blocks: [
        { type: "form", items: [
          { h: x("Place and date", "Vendi dhe data", "Ort und Datum"), hint: x("cupboard, trolley, kitchen, workshop; who walks, who uses the products", "dollap, karrocë, kuzhinë, punishte; kush kontrollon, kush i përdor", "Schrank, Wagen, Küche, Werkstatt; wer geht, wer benutzt die Mittel") },
          { h: x("Without a label", "Pa etiketë", "Ohne Etikett"), hint: x("how many; emptied safely or labelled today", "sa; të zbrazura në mënyrë të sigurt ose me etiketë sot", "wie viele; heute sicher entsorgt oder gekennzeichnet") },
          { h: x("In a drinks container", "Në enë pijesh", "Im Getränkegefäß"), hint: x("found where; why the right bottle was not at hand", "ku u gjet; pse nuk kishte shishen e duhur pranë", "wo gefunden; warum die richtige Flasche fehlte") },
          { h: x("Kept apart", "Të ndara", "Getrennt"), hint: x("bleach away from acidic cleaners and ammonia; different colour or shape", "zbardhuesi larg pastruesve acidë dhe amoniakut; ngjyrë ose formë tjetër", "Bleichmittel fern von sauren Reinigern und Ammoniak; andere Farbe oder Form") },
          { h: x("Understood", "E kuptuar", "Verstanden"), hint: x("the user says what must never meet; in which language the label is", "përdoruesi thotë çfarë nuk takohet kurrë; në cilën gjuhë është etiketa", "Nutzer nennt, was nie zusammenkommt; Sprache des Etiketts") },
          { h: x("Fewer products", "Më pak produkte", "Weniger Produkte"), hint: x("what can go; what can be bought ready to use; owner, date", "çfarë mund të hiqet; çfarë blihet gati për përdorim; përgjegjësi, data", "was weg kann; was gebrauchsfertig zu kaufen ist; wer, bis wann") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on GefStoffV § 8 and § 14, HSA (2026) and CDC (2012); it has not been tested. Never smell or mix an unknown liquid to identify it. Gemba Walk records answers and actions; it does not replace the risk assessment or the safety data sheet.",
        "Karta është propozim i redaksisë, mbi GefStoffV § 8 dhe § 14, HSA (2026) dhe CDC (2012); nuk është provuar. Mos e nuhat dhe mos e përziej kurrë një lëng të panjohur për ta gjetur çfarë është. Gemba Walk regjistron përgjigje dhe veprime; nuk zëvendëson vlerësimin e rrezikut ose kartën e të dhënave të sigurisë.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf GefStoffV § 8 und § 14, HSA (2026) und CDC (2012); sie ist nicht geprüft. Unbekannte Flüssigkeiten nie zum Bestimmen riechen oder mischen. Gemba Walk erfasst Antworten und Maßnahmen; es ersetzt weder Gefährdungsbeurteilung noch Sicherheitsdatenblatt."),
      source: ["chem-gefstoffv", "chem-hsa-2026", "chem-cdc-arkansas-2012"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
