// Operational treatise, Volume 19: The ordinary injury, why most harm at work comes from everyday tasks.
// Block: Operations. Facts and their sources: docs/revista/traktati-operacional.md. The research is the literature and
// official statistics on everyday injuries at work: HSE's kinds of accident statistics (2025), the DGUV's accident
// statistics (2024), Chang et al. 2016, Bell et al. 2019 and HSE's INDG225 (read in full for the Management Review No.
// 100), Verbeek et al. 2011, Martimo et al. 2008, HSE's INDG143 and the Lastenhandhabungsverordnung (read in full for
// No. 99), the BLS, 29 CFR 1904 and GAO-10-10 (read in full for No. 87), the NSC (2013) and Tinsley et al. 2012 (read in
// full for No. 63), with Probst et al. 2008, Bell et al. 2008 and Coenen et al. 2014,
// checked at their DOI and read in their abstracts. There is no PDF of the author for this volume: it was written
// for the site in the three languages, on the plan of the volumes before it. Six chapters in the three layers; four
// charts, all sourced. Every scene is constructed and says so; no injury data of any employer are used.
import { x } from "../common.js";

export default {
  number: 19,
  numeral: "XIX",
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The ordinary injury:", "Lëndimi i zakonshëm:", "Die gewöhnliche Verletzung:"), x("why most harm at work comes from everyday tasks", "pse shumica e dëmit në punë vjen nga detyrat e përditshme", "warum der meiste Schaden bei der Arbeit aus alltäglichen Tätigkeiten kommt")],
  sub: x(
    "Six chapters on everyday accidents, floors and shoes, what lifting training does, designing out the load, injury rates and near misses.",
    "Gjashtë kapituj për aksidentet e përditshme, dyshemetë dhe këpucët, çfarë bën trajnimi për ngritjen, heqjen e peshës me projektim, normat e lëndimeve dhe rastet që gati ndodhën.",
    "Sechs Kapitel über Alltagsunfälle, Böden und Schuhe, was Hebeschulungen bewirken, das Wegplanen von Lasten, Unfallquoten und Beinaheunfälle."),
  seo: x(
    "The ordinary injury, an operational treatise: slips, lifting and injury rates in everyday work, from HSE and DGUV data to the Everyday Hazard Card.",
    "Lëndimi i zakonshëm, traktat operacional: rrëshqitjet, ngritja dhe normat e lëndimeve në punën e përditshme, nga HSE e DGUV te Karta e rrezikut të përditshëm.",
    "Die gewöhnliche Verletzung, operativer Traktat: Stürze, Heben und Unfallquoten im Arbeitsalltag, von HSE und DGUV zur Karte der Alltagsgefahr."),
  feature: x(
    "Volume 19 asks why the injuries that fill accident books are so ordinary, and why they keep happening in operations that take safety seriously. Its six chapters move from a breakfast room, a wet loading area, a lifting video, a staircase with drinks crates, a board counting days without injury and a roll cage that tipped without hurting anyone, to the HSE, the DGUV, Chang, Bell, Verbeek, Martimo, Coenen, the HSE's lifting guide, the German load-handling regulation, the BLS, the GAO, Probst, the NSC and Tinsley, and end with the Everyday Hazard Card and a 30-day review.",
    "Vëllimi 19 pyet pse lëndimet që mbushin regjistrat e aksidenteve janë kaq të zakonshme, dhe pse vazhdojnë të ndodhin në operacione që e marrin sigurinë seriozisht. Gjashtë kapitujt e tij shkojnë nga një sallë mëngjesi, një zonë ngarkimi e lagur, një video për ngritjen, një shkallë me arka pijesh, një tabelë që numëron ditët pa lëndim dhe një kafaz me rrota që u përmbys pa lënduar askënd, te HSE, DGUV, Chang, Bell, Verbeek, Martimo, Coenen, udhëzuesi i HSE-së për ngritjen, rregullorja gjermane për trajtimin e peshave, BLS, GAO, Probst, NSC dhe Tinsley, dhe mbyllen me Kartën e rrezikut të përditshëm dhe një rishikim 30-ditor.",
    "Band 19 fragt, warum die Verletzungen in den Unfallbüchern so gewöhnlich sind und warum sie auch in Betrieben weiter passieren, die Sicherheit ernst nehmen. Seine sechs Kapitel führen von einem Frühstücksraum, einer nassen Ladezone, einem Hebevideo, einer Treppe mit Getränkekisten, einer Tafel mit unfallfreien Tagen und einem umgekippten Rollwagen, der niemanden verletzte, zur HSE, zur DGUV, zu Chang, Bell, Verbeek, Martimo, Coenen, dem Hebeleitfaden der HSE, der Lastenhandhabungsverordnung, dem BLS, dem GAO, Probst, dem NSC und Tinsley und enden mit der Karte der Alltagsgefahr und einer 30-Tage-Prüfung."),
  figure: { n: "30%", by: x("HSE 2025, Great Britain, 2024/25", "HSE 2025, Britania e Madhe, 2024/25", "HSE 2025, Großbritannien, 2024/25"), t: x(
    "of employer-reported non-fatal injuries were slips, trips or falls on the same level; handling, lifting or carrying added 17%.",
    "e lëndimeve jo fatale të raportuara nga punëdhënësit ishin rrëshqitje, pengesa ose rrëzime në të njëjtin nivel; trajtimi, ngritja ose mbajtja shtuan 17%.",
    "der von Arbeitgebern gemeldeten nicht tödlichen Verletzungen waren Ausrutschen, Stolpern oder Stürze auf gleicher Ebene; Handhaben, Heben oder Tragen kamen auf 17 %.") },
  teasers: [
    { page: "i-scene", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("A wet patch by the coffee machine", "Një pellg pranë makinës së kafesë", "Eine nasse Stelle an der Kaffeemaschine") },
    { page: "ii-chart", kicker: x("The evidence", "Prova", "Der Beleg"),
      title: x("Shoes that cut the slips by two thirds", "Këpucët që ulën rrëshqitjet", "Schuhe, die das Ausrutschen senkten") },
    { page: "tool", kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: x("The Everyday Hazard Card", "Karta e rrezikut të përditshëm", "Die Karte der Alltagsgefahr") },
  ],
  contract: [
    { h: x("Attention", "Vëmendja", "Aufmerksamkeit"), p: x("Look first at the hazards nobody talks about.", "Shiko së pari rreziqet për të cilat nuk flet askush.", "Zuerst die Gefahren ansehen, über die niemand spricht.") },
    { h: x("Readiness", "Gatishmëria", "Bereitschaft"), p: x("Change the floor, the load and the route before the person.", "Ndrysho dyshemenë, peshën dhe rrugën para personit.", "Boden, Last und Weg vor dem Menschen ändern.") },
    { h: x("Resilience", "Qëndrueshmëria", "Widerstandskraft"), p: x("Make it safe to report what nearly happened.", "Bëje të sigurt raportimin e asaj që gati ndodhi.", "Es sicher machen, Beinaheunfälle zu melden.") },
  ],
  sources: ["hse-accidents-2025", "slips-dguv-2025", "slips-chang-2016", "slips-bell-2008", "slips-bell-2019", "slips-hse-indg225", "lifting-martimo-2008", "lifting-verbeek-2011", "lifting-coenen-2014", "lifting-lasthandhabv", "lifting-hse-indg143", "injury-bls-rate-2025", "injury-bls-soii-2026", "injury-cfr-1904-2024", "injury-gao-2009", "injury-probst-2008", "nearmiss-nsc-2013", "nearmiss-tinsley-2012"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      title: [x("The accident", "Aksidenti", "Der Unfall,"), x("nobody films", "që nuk e filmon askush", "den niemand filmt")],
      why: x(
        "The injuries that fill accident books are rarely dramatic. They happen on floors, stairs and loads that everyone knows.",
        "Lëndimet që mbushin regjistrat e aksidenteve rrallë janë dramatike. Ndodhin në dysheme, shkallë dhe pesha që i njohin të gjithë.",
        "Die Verletzungen in den Unfallbüchern sind selten dramatisch. Sie passieren auf Böden, Treppen und an Lasten, die alle kennen."),
      body: x(
        "Safety training in operations often starts with the dramatic: forklifts, fires, chemicals, falls from height. Those risks are real and deserve their procedures. But the official statistics of Britain and Germany tell a quieter story. Most reported injuries come from slipping, tripping or falling on the same level and from handling, lifting or carrying, in hotels, kitchens, warehouses, delivery stations and offices. They rarely kill, they often break bones and they cost weeks of work. This volume follows those everyday injuries and the numbers used to manage them. The author has worked at hotel front desks, in night audit and in last-mile delivery, where wet entrances, stairs and heavy parcels are part of every shift. Those settings are confirmed; this volume uses no employer's injury data. Its scenes are constructed and labelled. The question it asks is practical: what can an operations manager change in the floor, the load, the route and the reporting, rather than in the person, so that ordinary work hurts fewer people?",
        "Trajnimi për sigurinë në operacione shpesh nis me atë dramatiken: pirunët, zjarret, kimikatet, rëniet nga lartësia. Këto rreziqe janë reale dhe meritojnë procedurat e tyre. Por statistikat zyrtare të Britanisë dhe Gjermanisë tregojnë një histori më të qetë. Shumica e lëndimeve të raportuara vijnë nga rrëshqitjet, pengesat ose rrëzimet në të njëjtin nivel dhe nga trajtimi, ngritja ose mbajtja e peshave, në hotele, kuzhina, magazina, stacione dorëzimi dhe zyra. Ato rrallë vrasin, shpesh thyejnë kocka dhe kushtojnë javë pune. Ky vëllim ndjek këto lëndime të përditshme dhe numrat që përdoren për t'i menaxhuar. Autori ka punuar në recepsione hotelesh, në auditimin e natës dhe në dorëzimin e miljes së fundit, ku hyrjet e lagura, shkallët dhe pakot e rënda janë pjesë e çdo turni. Këto mjedise janë të konfirmuara; ky vëllim nuk përdor të dhëna lëndimesh të asnjë punëdhënësi. Skenat e tij janë të ndërtuara dhe të shënuara. Pyetja që bën është praktike: çfarë mund të ndryshojë një drejtues operacionesh te dyshemeja, pesha, rruga dhe raportimi, jo te personi, që puna e zakonshme të lëndojë më pak njerëz?",
        "Sicherheitsschulungen im Betrieb beginnen oft mit dem Dramatischen: Stapler, Brände, Chemikalien, Abstürze. Diese Risiken sind real und verdienen ihre Verfahren. Die amtlichen Statistiken Großbritanniens und Deutschlands erzählen aber eine leisere Geschichte. Die meisten gemeldeten Verletzungen entstehen durch Ausrutschen, Stolpern oder Stürzen auf gleicher Ebene und beim Handhaben, Heben oder Tragen, in Hotels, Küchen, Lagern, Zustellstationen und Büros. Sie töten selten, brechen oft Knochen und kosten Wochen an Arbeit. Dieser Band folgt diesen Alltagsverletzungen und den Zahlen, mit denen man sie steuert. Der Autor hat an Hotelrezeptionen, im Night Audit und in der letzten Meile gearbeitet, wo nasse Eingänge, Treppen und schwere Pakete zu jeder Schicht gehören. Diese Umfelder sind bestätigt; dieser Band verwendet keine Unfalldaten eines Arbeitgebers. Seine Szenen sind konstruiert und gekennzeichnet. Die Frage ist praktisch: Was kann eine Betriebsleitung an Boden, Last, Weg und Meldewesen ändern, statt am Menschen, damit gewöhnliche Arbeit weniger Menschen verletzt?"),
    },
    { id: "contents", type: "contents" },
    {
      id: "note",
      kicker: x("Editorial method", "Metoda editoriale", "Redaktionelle Methode"),
      title: [x("Narrative, science,", "Rrëfim, shkencë,", "Erzählung, Wissenschaft,"), x("operational protocol", "protokoll operativ", "operatives Protokoll")],
      lead: x(
        "One fall can show how an injury happens. It cannot show how often, or what would have prevented it.",
        "Një rrëzim mund të tregojë si ndodh një lëndim. Nuk mund të tregojë sa shpesh, ose çfarë do ta kishte parandaluar.",
        "Ein Sturz kann zeigen, wie eine Verletzung entsteht, nicht aber, wie oft, oder was sie verhindert hätte."),
      blocks: [
        { type: "p", text: x(
          "Three kinds of evidence are kept apart in this volume. First, the author's confirmed work at hotel front desks, in night audit and in last-mile delivery gives realistic settings; it provides no injury figures and no measured effect of any measure. Second, the evidence ranges from national statistics in Britain, Germany and the United States, which depend on what employers report, to reviews, field studies in hospitals, schools and restaurants, and surveys. Official rules from Britain and Germany are cited as written, not as legal advice. Third, every scene is constructed and labelled, and the protocols and the Everyday Hazard Card are editorial proposals for local testing.",
          "Në këtë vëllim mbahen të ndara tri lloje provash. E para, puna e konfirmuar e autorit në recepsione hotelesh, në auditimin e natës dhe në miljen e fundit jep mjedise të besueshme; nuk jep shifra lëndimesh dhe asnjë efekt të matur të ndonjë mase. E dyta, provat shkojnë nga statistikat kombëtare të Britanisë, Gjermanisë dhe Shteteve të Bashkuara, që varen nga ajo që raportojnë punëdhënësit, te rishikime, studime në terren në spitale, shkolla dhe restorante, dhe anketa. Rregullat zyrtare të Britanisë dhe Gjermanisë citohen siç janë shkruar, jo si këshillë ligjore. E treta, çdo skenë është e ndërtuar dhe e shënuar, dhe protokollet dhe Karta e rrezikut të përditshëm janë propozime të redaksisë për provë vendore.",
          "In diesem Band werden drei Arten von Belegen getrennt. Erstens liefert die bestätigte Arbeit des Autors an Hotelrezeptionen, im Night Audit und in der letzten Meile realistische Umfelder; sie liefert keine Unfallzahlen und keinen gemessenen Effekt einer Maßnahme. Zweitens reichen die Belege von nationalen Statistiken Großbritanniens, Deutschlands und der USA, die von Meldungen der Arbeitgeber abhängen, bis zu Übersichten, Feldstudien in Krankenhäusern, Schulen und Restaurants sowie Befragungen. Amtliche Regeln aus Großbritannien und Deutschland werden wörtlich zitiert, nicht als Rechtsrat. Drittens ist jede Szene konstruiert und gekennzeichnet, und die Protokolle und die Karte der Alltagsgefahr sind redaktionelle Vorschläge zur lokalen Erprobung.") },
        { type: "cards", cols: 3, items: [
          { h: x("Fact · career context", "Fakt · sfondi i punës", "Fakt · beruflicher Hintergrund"), p: x("Front desk; night audit; last-mile delivery.", "Recepsion; auditimi i natës; milja e fundit.", "Rezeption; Night Audit; letzte Meile.") },
          { h: x("Research · statistics and studies", "Kërkim · statistika dhe studime", "Forschung · Statistik und Studien"), p: x("Who reported, what counted, what was measured.", "Kush raportoi, çfarë numërohej, çfarë u mat.", "Wer meldete, was zählte, was gemessen wurde.") },
          { h: x("Proposal · field design", "Propozim · dizajn në terren", "Vorschlag · Feldgestaltung"), p: x("Test locally, with the people who do the work.", "Provoje në vend, me njerëzit që bëjnë punën.", "Lokal testen, mit denen, die die Arbeit machen.") },
        ] },
        { type: "callout", reading: true, text: x(
          "The everyday injury is not bad luck. It is the common result of common conditions.",
          "Lëndimi i përditshëm nuk është fat i keq. Është rezultati i zakonshëm i kushteve të zakonshme.",
          "Die Alltagsverletzung ist kein Pech, sondern das gewöhnliche Ergebnis gewöhnlicher Bedingungen.") },
      ],
      note: x(
        "Research orientation: HSE (2025); DGUV (2025); Verbeek et al. (2011). No employer data are used.",
        "Orientimi i kërkimit: HSE (2025); DGUV (2025); Verbeek et al. (2011). Nuk përdoren të dhëna të ndonjë punëdhënësi.",
        "Forschungsorientierung: HSE (2025); DGUV (2025); Verbeek et al. (2011). Es werden keine Arbeitgeberdaten verwendet."),
      source: ["hse-accidents-2025", "slips-dguv-2025", "lifting-verbeek-2011"],
    },
    {
      id: "ch-i", type: "chapter", numeral: "I",
      title: x("The everyday accident", "Aksidenti i përditshëm", "Der Alltagsunfall"),
      pages: [
        {
          id: "i-scene", layer: "scene", more: "ten-minutes-before-the-shift",
          title: [x("A wet patch", "Një pellg", "Eine nasse Stelle"), x("by the coffee machine", "pranë makinës së kafesë", "an der Kaffeemaschine")],
          lead: x(
            "The hotel had trained its staff for fire, first aid and evacuation. The injury of the year came from a puddle.",
            "Hoteli e kishte trajnuar stafin për zjarrin, ndihmën e parë dhe evakuimin. Lëndimi i vitit erdhi nga një pellg.",
            "Das Hotel hatte sein Personal für Brand, Erste Hilfe und Evakuierung geschult. Die Verletzung des Jahres kam von einer Pfütze."),
          blocks: [
            { type: "flag", text: x("Composite hotel scene, hypothetical, not a documented case", "Skenë e përbërë hoteli, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Hotelszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "At seven in the morning the breakfast room is full. The coffee machine has been dripping into its tray for a week, and the tray overflows when it is not emptied. A waiter carrying a tray of cups turns from the machine, steps into the water and falls. He puts out his hand and breaks his wrist. He is off for six weeks; the breakfast team works short for the whole period. In the accident book the cause is written as \"slipped on wet floor\". The same week the hotel completes its annual fire drill, with a checklist and photographs. Nobody had a procedure for the coffee machine, because nobody thought of it as a hazard.",
              "Në orën shtatë të mëngjesit salla e mëngjesit është plot. Makina e kafesë ka një javë që pikon në tabaka e saj, dhe tabakaja derdhet kur nuk zbrazet. Një kamerier që mban një tabaka me filxhanë kthehet nga makina, shkel në ujë dhe rrëzohet. Ai zgjat dorën dhe thyen kyçin. Mungon gjashtë javë; ekipi i mëngjesit punon me mungesë gjatë gjithë periudhës. Në regjistrin e aksidenteve shkaku shkruhet \"rrëshqiti në dysheme të lagur\". Në të njëjtën javë hoteli përfundon stërvitjen vjetore për zjarrin, me listë kontrolli dhe fotografi. Askush nuk kishte procedurë për makinën e kafesë, sepse askush nuk e mendonte si rrezik.",
              "Um sieben Uhr morgens ist der Frühstücksraum voll. Die Kaffeemaschine tropft seit einer Woche in ihre Schale, die überläuft, wenn niemand sie leert. Ein Kellner mit einem Tablett Tassen dreht sich von der Maschine weg, tritt ins Wasser und stürzt. Er fängt sich mit der Hand ab und bricht sich das Handgelenk. Er fällt sechs Wochen aus; das Frühstücksteam arbeitet die ganze Zeit unterbesetzt. Im Unfallbuch steht als Ursache „auf nassem Boden ausgerutscht“. In derselben Woche schließt das Hotel seine jährliche Brandschutzübung ab, mit Checkliste und Fotos. Für die Kaffeemaschine gab es kein Verfahren, weil niemand sie für eine Gefahr hielt.") },
            { type: "p", text: x(
              "The scene is constructed; the author's hotel work gives the setting, not the event. The fire drill was right to happen. The point is the imbalance: the rare and dramatic receives a procedure, the ordinary receives a line in the accident book. National statistics show which of the two hurts more people.",
              "Skena është e ndërtuar; puna e autorit në hotel jep mjedisin, jo ngjarjen. Stërvitja për zjarrin ishte e drejtë të bëhej. Çështja është mosbalanca: e rralla dhe dramatikja merr një procedurë, e zakonshmja merr një rresht në regjistrin e aksidenteve. Statistikat kombëtare tregojnë cila nga të dyja lëndon më shumë njerëz.",
              "Die Szene ist konstruiert; die Hotelarbeit des Autors liefert das Umfeld, nicht das Ereignis. Die Brandschutzübung war richtig. Es geht um das Ungleichgewicht: Das Seltene und Dramatische bekommt ein Verfahren, das Gewöhnliche eine Zeile im Unfallbuch. Die nationalen Statistiken zeigen, welches von beiden mehr Menschen verletzt.") },
            { type: "callout", reading: true, text: x(
              "The drill prepared for the fire. Nobody prepared for the tray.",
              "Stërvitja përgatiti për zjarrin. Askush nuk u përgatit për tabakanë.",
              "Die Übung bereitete auf das Feuer vor. Auf die Schale niemand.") },
          ],
          note: x(
            "Constructed illustration. The pattern is that of the HSE (2025) and DGUV (2025) statistics: falls on the same level are common and often end in fractures. The essay named below is about the ten minutes before a shift.",
            "Ilustrim i ndërtuar. Modeli është ai i statistikave të HSE-së (2025) dhe DGUV-së (2025): rrëzimet në të njëjtin nivel janë të shpeshta dhe shpesh përfundojnë me thyerje. Eseja e përmendur më poshtë flet për dhjetë minutat para një turni.",
            "Konstruierte Illustration. Das Muster entspricht den Statistiken der HSE (2025) und der DGUV (2025): Stürze auf gleicher Ebene sind häufig und enden oft mit Brüchen. Der unten genannte Essay handelt von den zehn Minuten vor einer Schicht."),
          source: ["hse-accidents-2025", "slips-dguv-2025"],
        },
        {
          id: "i-concept", layer: "concept",
          title: [x("Half of all", "Gjysma e të gjitha", "Die Hälfte aller"), x("reported injuries", "lëndimeve të raportuara", "gemeldeten Verletzungen")],
          lead: x(
            "Two ordinary kinds of accident make up about half of what employers in Britain report.",
            "Dy lloje të zakonshme aksidentesh përbëjnë rreth gjysmën e asaj që raportojnë punëdhënësit në Britani.",
            "Zwei gewöhnliche Unfallarten machen etwa die Hälfte dessen aus, was Arbeitgeber in Großbritannien melden."),
          blocks: [
            { type: "p", text: x(
              "In Great Britain in 2024/25, slips, trips or falls on the same level were the most common kind of non-fatal injury reported by employers in most sectors, at 30 per cent; injuries while handling, lifting or carrying followed at 17 per cent. Together, the HSE notes, they were around half of all reports, but just 1 per cent of worker deaths over five years. Falls on the same level made up 46 per cent of the most serious category of injury, mostly fractures. In Germany the DGUV counted 164,912 reportable accidents from slipping, tripping, twisting and falling in 2024: 24.1 per cent of all reportable accidents at work, 27.1 per cent of new accident pensions and 4.6 per cent of deaths. Most of the new pensions from these accidents, 68 per cent, followed fractures.",
              "Në Britaninë e Madhe në 2024/25, rrëshqitjet, pengesat ose rrëzimet në të njëjtin nivel ishin lloji më i shpeshtë i lëndimeve jo fatale të raportuara nga punëdhënësit në shumicën e sektorëve, me 30 për qind; lëndimet gjatë trajtimit, ngritjes ose mbajtjes së peshave pasonin me 17 për qind. Së bashku, vëren HSE, ato ishin rreth gjysma e të gjitha raporteve, por vetëm 1 për qind e vdekjeve të punëtorëve në pesë vjet. Rrëzimet në të njëjtin nivel përbënin 46 për qind të kategorisë më të rëndë të lëndimeve, kryesisht thyerje. Në Gjermani DGUV numëroi 164.912 aksidente të raportueshme nga rrëshqitja, pengimi, përdredhja dhe rrëzimi në 2024: 24,1 për qind të të gjitha aksidenteve të raportueshme në punë, 27,1 për qind të pensioneve të reja nga aksidentet dhe 4,6 për qind të vdekjeve. Shumica e pensioneve të reja nga këto aksidente, 68 për qind, erdhën pas thyerjeve.",
              "In Großbritannien waren 2024/25 Ausrutschen, Stolpern oder Stürzen auf gleicher Ebene in den meisten Branchen die häufigste von Arbeitgebern gemeldete nicht tödliche Verletzungsart, mit 30 Prozent; Verletzungen beim Handhaben, Heben oder Tragen folgten mit 17 Prozent. Zusammen, so die HSE, waren sie rund die Hälfte aller Meldungen, aber nur 1 Prozent der Todesfälle in fünf Jahren. Stürze auf gleicher Ebene machten 46 Prozent der schwersten Verletzungskategorie aus, meist Brüche. In Deutschland zählte die DGUV 2024 164.912 meldepflichtige Unfälle durch Ausgleiten, Stolpern, Umknicken und Hinfallen: 24,1 Prozent aller meldepflichtigen Arbeitsunfälle, 27,1 Prozent der neuen Unfallrenten und 4,6 Prozent der Todesfälle. Die meisten neuen Renten aus diesen Unfällen, 68 Prozent, folgten auf Brüche.") },
            { type: "stats", cols: 3, items: [
              { n: x("164,912", "164.912", "164.912"), t: x("slip, trip and fall accidents, Germany 2024", "aksidente rrëshqitjeje, pengimi dhe rrëzimi, Gjermani 2024", "Stolper-, Rutsch- und Sturzunfälle, Deutschland 2024"), by: x("DGUV 2025", "DGUV 2025", "DGUV 2025") },
              { n: x("24.1%", "24,1%", "24,1 %"), t: x("of all reportable accidents at work", "e të gjitha aksidenteve të raportueshme në punë", "aller meldepflichtigen Arbeitsunfälle"), by: x("DGUV 2025", "DGUV 2025", "DGUV 2025") },
              { n: x("27.1%", "27,1%", "27,1 %"), t: x("of new accident pensions", "e pensioneve të reja nga aksidentet", "der neuen Unfallrenten"), by: x("DGUV 2025", "DGUV 2025", "DGUV 2025") },
            ] },
          ],
          note: x(
            "HSE, Kind of accident statistics in Great Britain, 2025, pages 8–10; the 2024/25 figures are provisional and reporting is estimated at around half. DGUV, Statistik Arbeitsunfallgeschehen 2024, table 4 and page 76: accidents with four or more days off work or death, extrapolated from a sample. Both read in full for the Management Review No. 100.",
            "HSE, Kind of accident statistics in Great Britain, 2025, faqet 8–10; shifrat 2024/25 janë paraprake dhe raportimi vlerësohet rreth gjysma. DGUV, Statistik Arbeitsunfallgeschehen 2024, tabela 4 dhe faqja 76: aksidente me katër ose më shumë ditë larg punës ose vdekje, të shtrira nga një mostër. Të dyja të lexuara të plota për Management Review nr. 100.",
            "HSE, Kind of accident statistics in Great Britain, 2025, Seiten 8–10; die Zahlen 2024/25 sind vorläufig, die Meldequote wird auf etwa die Hälfte geschätzt. DGUV, Statistik Arbeitsunfallgeschehen 2024, Tabelle 4 und Seite 76: Unfälle mit vier oder mehr Tagen Arbeitsunfähigkeit oder Tod, aus einer Stichprobe hochgerechnet. Beide für die Management Review Nr. 100 vollständig gelesen."),
          source: ["hse-accidents-2025", "slips-dguv-2025"],
        },
        {
          id: "i-protocol", layer: "protocol",
          title: [x("Read your own", "Lexo regjistrin", "Das eigene"), x("accident book", "tënd të aksidenteve", "Unfallbuch lesen")],
          lead: x(
            "Sort last year's injuries by kind and place before choosing the next training topic.",
            "Rendit lëndimet e vitit të kaluar sipas llojit dhe vendit para se të zgjedhësh temën e trajnimit të radhës.",
            "Die Verletzungen des Vorjahres nach Art und Ort sortieren, bevor das nächste Schulungsthema gewählt wird."),
          blocks: [
            { type: "p", text: x(
              "National figures describe a country, not a site. The first step is to see whether the local pattern matches. An accident book with a year of entries, even a short one, can be sorted in an hour. The aim is to find where people get hurt, not who.",
              "Shifrat kombëtare përshkruajnë një vend, jo një objekt. Hapi i parë është të shohësh nëse modeli vendor përputhet. Një regjistër aksidentesh me një vit shënime, edhe i shkurtër, mund të renditet brenda një ore. Qëllimi është të gjesh ku lëndohen njerëzit, jo kush.",
              "Nationale Zahlen beschreiben ein Land, keinen Standort. Der erste Schritt ist zu sehen, ob das örtliche Muster passt. Ein Unfallbuch mit einem Jahr Einträgen, auch ein kurzes, lässt sich in einer Stunde sortieren. Ziel ist zu finden, wo sich Menschen verletzen, nicht wer.") },
            { type: "steps", items: [
              { h: x("Kind", "Lloji", "Art"), p: x("Slip, trip, fall, handling, struck by, other.", "Rrëshqitje, pengim, rrëzim, trajtim peshash, goditje, tjetër.", "Ausrutschen, Stolpern, Sturz, Handhabung, getroffen, Sonstiges.") },
              { h: x("Place", "Vendi", "Ort"), p: x("Floor, stairs, entrance, ramp, vehicle, outside route.", "Dysheme, shkallë, hyrje, rampë, automjet, rrugë jashtë.", "Boden, Treppe, Eingang, Rampe, Fahrzeug, Außenweg.") },
              { h: x("Cost", "Kostoja", "Kosten"), p: x("Days lost, fractures, cover needed.", "Ditë të humbura, thyerje, zëvendësim i nevojshëm.", "Ausfalltage, Brüche, nötige Vertretung.") },
              { h: x("Compare", "Krahaso", "Vergleichen"), p: x("Do training hours follow the same order?", "A ndjekin orët e trajnimit të njëjtin rend?", "Folgen die Schulungsstunden derselben Reihenfolge?") },
            ] },
            { type: "callout", reading: true, text: x(
              "Spend prevention where the injuries are, not where the fear is.",
              "Shpenzo parandalimin aty ku janë lëndimet, jo aty ku është frika.",
              "Prävention dort einsetzen, wo die Verletzungen sind, nicht wo die Angst ist.") },
          ],
          note: x(
            "Editorial protocol. Accident records contain personal and health data: work with anonymised entries and within the rules on employee data that apply locally.",
            "Protokoll i redaksisë. Regjistrat e aksidenteve përmbajnë të dhëna personale dhe shëndetësore: puno me shënime të anonimizuara dhe brenda rregullave për të dhënat e punonjësve që vlejnë në vend.",
            "Redaktionelles Protokoll. Unfallaufzeichnungen enthalten personen- und gesundheitsbezogene Daten: mit anonymisierten Einträgen und im Rahmen der örtlich geltenden Regeln zu Beschäftigtendaten arbeiten."),
        },
      ],
    },
    {
      id: "ch-ii", type: "chapter", numeral: "II",
      title: x("Floors, steps and shoes", "Dysheme, shkallë dhe këpucë", "Böden, Stufen und Schuhe"),
      pages: [
        {
          id: "ii-scene", layer: "scene", more: "6s-without-a-poster",
          title: [x("Rain at", "Shi te", "Regen am"), x("the loading door", "dera e ngarkimit", "Ladetor")],
          lead: x(
            "Every wet morning the same three metres of floor became the most dangerous place in the station.",
            "Çdo mëngjes me shi të njëjtët tre metra dysheme bëheshin vendi më i rrezikshëm i stacionit.",
            "An jedem nassen Morgen wurden dieselben drei Meter Boden zum gefährlichsten Ort der Station."),
          blocks: [
            { type: "flag", text: x("Composite last-mile scene, hypothetical, not a documented case", "Skenë e përbërë e miljes së fundit, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Szene der letzten Meile, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A delivery station loads its vans through a wide door that stays open during the morning wave. On rainy days drivers and loaders walk in and out with wet soles, roll cages bring water from the yard, and the smooth concrete just inside the door shines. A yellow warning sign stands there most of the winter, until nobody sees it any more. Twice in one season someone slips while pushing a cage: one bruised hip, one twisted ankle that keeps a loader at home for three weeks. Each time the report says \"wet floor, sign was in place\". A mat that would take the water off the wheels and soles, a gutter at the door or a different surface for the first metres are discussed, and postponed.",
              "Një stacion dorëzimi i ngarkon furgonët nga një derë e gjerë që rri hapur gjatë valës së mëngjesit. Në ditët me shi shoferët dhe ngarkuesit hyjnë e dalin me shollë të lagura, kafazët me rrota sjellin ujë nga oborri, dhe betoni i lëmuar menjëherë pas derës shkëlqen. Një tabelë e verdhë paralajmëruese qëndron aty gjatë pjesës më të madhe të dimrit, derisa nuk e sheh më askush. Dy herë në një sezon dikush rrëshqet duke shtyrë një kafaz: një ije e mavijosur, një kyç i përdredhur që e mban një ngarkues në shtëpi tri javë. Çdo herë raporti thotë \"dysheme e lagur, tabela ishte vendosur\". Një qilim që do t'ua hiqte ujin rrotave dhe shollëve, një kanal te dera ose një sipërfaqe tjetër për metrat e parë diskutohen, dhe shtyhen.",
              "Eine Zustellstation belädt ihre Transporter durch ein breites Tor, das während der Morgenwelle offen steht. An Regentagen gehen Fahrer und Lader mit nassen Sohlen ein und aus, Rollwagen bringen Wasser vom Hof herein, und der glatte Beton direkt hinter dem Tor glänzt. Ein gelbes Warnschild steht dort fast den ganzen Winter, bis es niemand mehr sieht. Zweimal in einer Saison rutscht jemand beim Schieben eines Wagens aus: eine geprellte Hüfte, ein verdrehter Knöchel, der einen Lader drei Wochen zu Hause hält. Jedes Mal steht im Bericht „nasser Boden, Schild war aufgestellt“. Eine Matte, die Rädern und Sohlen das Wasser nimmt, eine Rinne am Tor oder ein anderer Belag für die ersten Meter werden besprochen und verschoben.") },
            { type: "p", text: x(
              "The scene is constructed; the author's last-mile work gives the setting, not the event. The sign warned of the hazard without changing it. German accident data show where slips and falls happen, and studies show which changes reduced them.",
              "Skena është e ndërtuar; puna e autorit në miljen e fundit jep mjedisin, jo ngjarjen. Tabela paralajmëronte për rrezikun pa e ndryshuar atë. Të dhënat gjermane të aksidenteve tregojnë ku ndodhin rrëshqitjet dhe rrëzimet, dhe studimet tregojnë cilat ndryshime i ulën.",
              "Die Szene ist konstruiert; die Arbeit des Autors in der letzten Meile liefert das Umfeld, nicht das Ereignis. Das Schild warnte vor der Gefahr, ohne sie zu ändern. Deutsche Unfalldaten zeigen, wo Ausrutschen und Stürze passieren, und Studien zeigen, welche Änderungen sie senkten.") },
            { type: "callout", reading: true, text: x(
              "A warning sign describes the hazard. It does not remove the water.",
              "Një tabelë paralajmëruese e përshkruan rrezikun. Nuk e heq ujin.",
              "Ein Warnschild beschreibt die Gefahr. Das Wasser entfernt es nicht.") },
          ],
          note: x(
            "Constructed illustration. The measures named are among the practical steps of HSE's INDG225. The essay named below is about 5S without the poster.",
            "Ilustrim i ndërtuar. Masat e përmendura janë ndër hapat praktikë të INDG225 të HSE-së. Eseja e përmendur më poshtë flet për 5S pa posterin.",
            "Konstruierte Illustration. Die genannten Maßnahmen gehören zu den praktischen Schritten von INDG225 der HSE. Der unten genannte Essay handelt von 5S ohne Plakat."),
          source: ["slips-hse-indg225"],
        },
        {
          id: "ii-concept", layer: "concept",
          title: [x("Where people", "Ku rrëshqasin", "Wo Menschen"), x("slip and fall", "dhe rrëzohen njerëzit", "ausrutschen und stürzen")],
          lead: x(
            "Half of the slip and fall accidents in Germany happened on ordinary floors and walkways.",
            "Gjysma e aksidenteve nga rrëshqitja dhe rrëzimi në Gjermani ndodhën në dysheme dhe kalime të zakonshme.",
            "Die Hälfte der Stolper-, Rutsch- und Sturzunfälle in Deutschland geschah auf gewöhnlichen Böden und Wegen."),
          blocks: [
            { type: "hbars", max: 60, label: x("Slip, trip and fall accidents at work by object involved, Germany 2024, per cent (selected categories)", "Aksidentet nga rrëshqitja, pengimi dhe rrëzimi në punë sipas objektit, Gjermani 2024, në përqind (kategori të zgjedhura)", "Stolper-, Rutsch- und Sturzunfälle bei der Arbeit nach Gegenstand, Deutschland 2024, in Prozent (ausgewählte Kategorien)"), items: [
              { k: x("Floors, surfaces, walkways", "Dysheme, sipërfaqe, kalime", "Böden, Flächen, Verkehrswege"), v: 52, n: x("52.0%", "52,0%", "52,0 %"), alert: true },
              { k: x("Stairs", "Shkallë", "Treppen"), v: 19.5, n: x("19.5%", "19,5%", "19,5 %") },
              { k: x("Ladders and steps", "Shkallë portative", "Leitern und Tritte"), v: 2.8, n: x("2.8%", "2,8%", "2,8 %") },
              { k: x("Pallets", "Paleta", "Paletten"), v: 1.5, n: x("1.5%", "1,5%", "1,5 %") },
              { k: x("Other objects", "Objekte të tjera", "Sonstige Gegenstände"), v: 22.3, n: x("22.3%", "22,3%", "22,3 %") },
            ] },
            { type: "p", text: x(
              "On floors and level surfaces, the DGUV reports that in about 13,500 cases the floor was slippery from water, snow or ice, and in about 4,800 from oil, grease or other liquids. The injuries were mostly to the ankle and foot, 38 per cent, and to the knee and lower leg, 21 per cent. The German statistics count these accidents separately from falls from height, which have their own category. The pattern is not exotic: water at entrances, spills in kitchens, stairs used with full hands.",
              "Për dyshemetë dhe sipërfaqet e sheshta, DGUV raporton se në rreth 13.500 raste dyshemeja ishte e rrëshqitshme nga uji, bora ose akulli, dhe në rreth 4.800 nga vaji, yndyra ose lëngje të tjera. Lëndimet ishin kryesisht në kyçin e këmbës dhe shputë, 38 për qind, dhe në gju e kërci, 21 për qind. Statistikat gjermane i numërojnë këto aksidente veç rënieve nga lartësia, që kanë kategorinë e tyre. Modeli nuk është i çuditshëm: ujë në hyrje, derdhje në kuzhina, shkallë të përdorura me duar plot.",
              "Auf Böden und ebenen Flächen war der Boden laut DGUV in etwa 13.500 Fällen durch Wasser, Schnee oder Glatteis rutschig, in etwa 4.800 Fällen durch Öl, Fett oder andere Flüssigkeiten. Verletzt wurden vor allem Knöchel und Fuß, 38 Prozent, sowie Knie und Unterschenkel, 21 Prozent. Die deutsche Statistik zählt diese Unfälle getrennt von Abstürzen, die eine eigene Kategorie haben. Das Muster ist nicht exotisch: Wasser an Eingängen, Verschüttetes in Küchen, Treppen mit vollen Händen.") },
          ],
          note: x(
            "DGUV, Statistik Arbeitsunfallgeschehen 2024, table 44 (page 78) and pages 76–77, read in full for the Management Review No. 100. The five categories shown add up to 98.1%; the others are not shown.",
            "DGUV, Statistik Arbeitsunfallgeschehen 2024, tabela 44 (faqja 78) dhe faqet 76–77, lexuar e plotë për Management Review nr. 100. Pesë kategoritë e treguara mblidhen në 98,1%; të tjerat nuk tregohen.",
            "DGUV, Statistik Arbeitsunfallgeschehen 2024, Tabelle 44 (Seite 78) und Seiten 76–77, für die Management Review Nr. 100 vollständig gelesen. Die fünf gezeigten Kategorien ergeben 98,1 %; die übrigen sind nicht dargestellt."),
          source: ["slips-dguv-2025"],
        },
        {
          id: "ii-evidence", layer: "concept",
          title: [x("A programme,", "Një program,", "Ein Programm,"), x("not a poster", "jo një poster", "kein Plakat")],
          lead: x(
            "Three hospitals reduced slip and fall claims by more than half with a broad set of changes.",
            "Tre spitale i ulën kërkesat për dëmshpërblim nga rrëshqitjet dhe rrëzimet me më shumë se gjysmën me një grup të gjerë ndryshimesh.",
            "Drei Krankenhäuser senkten Schadensmeldungen aus Stürzen mit einem breiten Bündel von Änderungen um mehr als die Hälfte."),
          blocks: [
            { type: "p", text: x(
              "Bell and colleagues (2008) followed hospital employees for ten years, from 1996 to 2005. The prevention programme analysed injury records for common causes, assessed hazards on site, changed housekeeping procedures and products, introduced preventive products, ran awareness campaigns, organised ice and snow removal outside, changed flooring and provided slip-resistant footwear for some groups. The rate of slip, trip and fall compensation claims fell by 58 per cent, from 1.66 to 0.76 per 100 full-time staff. Liquid contamination was the most common cause, at 24 per cent of claims. Chang and colleagues (2016), in a review of the science, describe three layers of prevention: primary prevention, reducing the remaining risk and supporting individual capability. They add two warnings. Cleaning routines decay over time unless they are designed to last, and the evidence for the individual elements and their order of priority is still sparse.",
              "Bell dhe kolegët (2008) ndoqën punonjësit e spitaleve për dhjetë vjet, nga 1996 deri në 2005. Programi i parandalimit analizoi regjistrat e lëndimeve për shkaqet e zakonshme, vlerësoi rreziqet në vend, ndryshoi procedurat dhe produktet e pastrimit, futi produkte parandaluese, zhvilloi fushata ndërgjegjësimi, organizoi heqjen e akullit dhe borës jashtë, ndërroi dyshemetë dhe siguroi këpucë kundër rrëshqitjes për disa grupe. Norma e kërkesave për dëmshpërblim nga rrëshqitjet, pengesat dhe rrëzimet ra me 58 për qind, nga 1,66 në 0,76 për 100 punonjës me kohë të plotë. Ndotja me lëngje ishte shkaku më i shpeshtë, me 24 për qind të kërkesave. Chang dhe kolegët (2016), në një rishikim të shkencës, përshkruajnë tri shtresa parandalimi: parandalimin parësor, uljen e rrezikut që mbetet dhe mbështetjen e aftësisë së individit. Ata shtojnë dy paralajmërime. Rutinat e pastrimit dobësohen me kohën nëse nuk ndërtohen që të zgjasin, dhe provat për elementet e veçanta dhe rendin e tyre të përparësisë janë ende të pakta.",
              "Bell und Kollegen (2008) begleiteten Krankenhausbeschäftigte zehn Jahre lang, von 1996 bis 2005. Das Präventionsprogramm analysierte Unfallaufzeichnungen nach häufigen Ursachen, bewertete Gefahren vor Ort, änderte Reinigungsverfahren und -mittel, führte vorbeugende Produkte ein, führte Kampagnen durch, organisierte Eis- und Schneeräumung im Außenbereich, tauschte Bodenbeläge und stellte einigen Gruppen rutschfeste Schuhe. Die Quote der Entschädigungsfälle durch Ausrutschen, Stolpern und Stürzen sank um 58 Prozent, von 1,66 auf 0,76 je 100 Vollzeitkräfte. Flüssigkeiten auf dem Boden waren mit 24 Prozent der Fälle die häufigste Ursache. Chang und Kollegen (2016) beschreiben in einer Übersicht drei Ebenen der Prävention: Primärprävention, Verringerung des Restrisikos und Stärkung der individuellen Fähigkeit. Sie fügen zwei Warnungen hinzu. Reinigungsroutinen verfallen mit der Zeit, wenn sie nicht auf Dauer angelegt sind, und die Belege für einzelne Elemente und ihre Rangfolge sind noch dünn.") },
            { type: "stats", cols: 3, items: [
              { n: x("1.66 → 0.76", "1,66 → 0,76", "1,66 → 0,76"), t: x("claims per 100 full-time staff, three hospitals", "kërkesa për 100 punonjës me kohë të plotë, tre spitale", "Fälle je 100 Vollzeitkräfte, drei Krankenhäuser"), by: x("Bell et al. 2008", "Bell et al. 2008", "Bell et al. 2008") },
              { n: "−58%", t: x("slip, trip and fall claims", "kërkesa nga rrëshqitjet dhe rrëzimet", "Fälle durch Ausrutschen, Stolpern, Stürze"), by: x("Bell et al. 2008", "Bell et al. 2008", "Bell et al. 2008") },
              { n: "24%", t: x("of claims caused by liquids on the floor", "e kërkesave të shkaktuara nga lëngje në dysheme", "der Fälle durch Flüssigkeiten am Boden"), by: x("Bell et al. 2008", "Bell et al. 2008", "Bell et al. 2008") },
            ] },
          ],
          note: x(
            "Bell et al. (2008), Ergonomics 51(12), read in its abstract; the comparison is before and after, without a control group. Chang et al. (2016), Ergonomics, read in full for the Management Review No. 100.",
            "Bell et al. (2008), Ergonomics 51(12), lexuar në abstraktin e tij; krahasimi është para dhe pas, pa grup kontrolli. Chang et al. (2016), Ergonomics, lexuar i plotë për Management Review nr. 100.",
            "Bell et al. (2008), Ergonomics 51(12), im Abstract gelesen; der Vergleich ist vorher-nachher, ohne Kontrollgruppe. Chang et al. (2016), Ergonomics, für die Management Review Nr. 100 vollständig gelesen."),
          source: ["slips-bell-2008", "slips-chang-2016"],
        },
        {
          id: "ii-chart", layer: "concept",
          title: [x("Shoes that", "Këpucët që", "Schuhe, die das"), x("cut the slips", "ulën rrëshqitjet", "Ausrutschen senkten")],
          lead: x(
            "Where a company provided slip-resistant shoes free of charge, slipping injuries fell by two thirds.",
            "Aty ku një kompani dha falas këpucë kundër rrëshqitjes, lëndimet nga rrëshqitja ranë me dy të tretat.",
            "Wo ein Unternehmen rutschfeste Schuhe kostenlos stellte, sanken Rutschverletzungen um zwei Drittel."),
          blocks: [
            { type: "pairs", from: x("Before", "Para", "Vorher"), to: x("After", "Pas", "Nachher"), max: 4, label: x("Slipping injuries per 10,000 worker-months, school food service workers", "Lëndime nga rrëshqitja për 10.000 muaj pune, punonjës të shërbimit të ushqimit në shkolla", "Rutschverletzungen je 10.000 Arbeitsmonate, Beschäftigte der Schulverpflegung"), rows: [
              { k: x("Shoes provided free", "Këpucë falas", "Schuhe kostenlos"), a: 3.54, an: x("3.54", "3,54", "3,54"), b: 1.18, bn: x("1.18", "1,18", "1,18"), alert: true },
              { k: x("Shoes bought by workers", "Këpucë të blera nga punonjësit", "Schuhe selbst gekauft"), a: 2.01, an: x("2.01", "2,01", "2,01"), b: 2.3, bn: x("2.30", "2,30", "2,30") },
            ] },
            { type: "p", text: x(
              "Bell, Collins and Chiou (2019) followed 16,949 food service workers in 226 school districts for 53 months. One company provided slip-resistant shoes free from August 2011; in the other districts workers bought their own. Slipping injuries on liquids or grease indoors fell by 67 per cent where the shoes were provided and rose slightly elsewhere. It is not known whether every injured worker was wearing the shoes.",
              "Bell, Collins dhe Chiou (2019) ndoqën 16.949 punonjës të shërbimit të ushqimit në 226 rrethe shkollore për 53 muaj. Një kompani dha falas këpucë kundër rrëshqitjes nga gushti 2011; në rrethet e tjera punonjësit i blinin vetë. Lëndimet nga rrëshqitja në lëngje ose yndyrë brenda ranë me 67 për qind aty ku u dhanë këpucët dhe u rritën pak gjetkë. Nuk dihet nëse çdo punonjës i lënduar i mbante këpucët.",
              "Bell, Collins und Chiou (2019) begleiteten 16.949 Beschäftigte der Schulverpflegung in 226 Schulbezirken über 53 Monate. Ein Unternehmen stellte ab August 2011 rutschfeste Schuhe kostenlos; in den anderen Bezirken kauften die Beschäftigten selbst. Rutschverletzungen auf Flüssigkeiten oder Fett in Innenräumen sanken dort, wo es die Schuhe gab, um 67 Prozent und stiegen anderswo leicht. Ob jede verletzte Person die Schuhe trug, ist nicht bekannt.") },
          ],
          note: x(
            "Bell et al. (2019), Scandinavian Journal of Work, Environment & Health 45(2), table 3, read in full for the Management Review No. 100. A comparison between districts, not a randomised trial.",
            "Bell et al. (2019), Scandinavian Journal of Work, Environment & Health 45(2), tabela 3, lexuar i plotë për Management Review nr. 100. Krahasim mes rretheve, jo studim i rastësishëm.",
            "Bell et al. (2019), Scandinavian Journal of Work, Environment & Health 45(2), Tabelle 3, für die Management Review Nr. 100 vollständig gelesen. Ein Vergleich zwischen Bezirken, keine randomisierte Studie."),
          source: ["slips-bell-2019"],
        },
        {
          id: "ii-protocol", layer: "protocol",
          title: [x("Map the floor,", "Harto dyshemenë,", "Den Boden kartieren,"), x("then change it", "pastaj ndryshoje", "dann ändern")],
          lead: x(
            "Find the few places where people slip and fix the conditions there first.",
            "Gjej ato pak vende ku rrëshqasin njerëzit dhe ndreq kushtet aty së pari.",
            "Die wenigen Stellen finden, an denen Menschen ausrutschen, und dort zuerst die Bedingungen ändern."),
          blocks: [
            { type: "p", text: x(
              "The HSE's brief guide on slips and trips suggests mapping the hotspots on a plan of the site and then working through simple, practical measures. Most of them cost little; their weakness, as Chang and colleagues warn, is that they fade unless someone owns them.",
              "Udhëzuesi i shkurtër i HSE-së për rrëshqitjet dhe pengesat sugjeron hartimin e pikave të nxehta në një plan të objektit dhe pastaj kalimin nëpër masa të thjeshta dhe praktike. Shumica kushtojnë pak; dobësia e tyre, siç paralajmërojnë Chang dhe kolegët, është se zbehen nëse nuk i ka dikush në dorë.",
              "Der Kurzleitfaden der HSE zu Ausrutschen und Stolpern empfiehlt, die Brennpunkte auf einem Plan des Standorts einzutragen und dann einfache, praktische Maßnahmen abzuarbeiten. Die meisten kosten wenig; ihre Schwäche ist, wie Chang und Kollegen warnen, dass sie verblassen, wenn niemand sie verantwortet.") },
            { type: "rows", compact: true, items: [
              { h: x("Entrances", "Hyrjet", "Eingänge"), p: x("Mats long enough to dry wheels and soles; keep them flat.", "Qilima mjaft të gjatë për të tharë rrotat dhe shollët; mbaji të sheshta.", "Matten, lang genug für Räder und Sohlen; flach halten.") },
              { h: x("Spills and leaks", "Derdhjet dhe rrjedhjet", "Verschüttetes und Lecks"), p: x("Fix the source; clean spills at once.", "Ndreq burimin; pastro derdhjet menjëherë.", "Die Quelle beheben; Verschüttetes sofort aufnehmen.") },
              { h: x("Cleaning", "Pastrimi", "Reinigung"), p: x("Right detergent strength; floor dry before use.", "Detergjent në përqendrimin e duhur; dyshemeja e thatë para përdorimit.", "Richtige Dosierung; Boden trocken vor Nutzung.") },
              { h: x("Surfaces and light", "Sipërfaqet dhe drita", "Beläge und Licht"), p: x("Repair damaged floors; light stairs and ramps.", "Riparo dyshemetë e dëmtuara; ndriço shkallët dhe rampat.", "Beschädigte Böden reparieren; Treppen und Rampen beleuchten.") },
              { h: x("Routes and feet", "Rrugët dhe këmbët", "Wege und Füße"), p: x("Clear walkways and cables; suitable footwear.", "Kalime pa pengesa e kabllo; këpucë të përshtatshme.", "Freie Wege, keine Kabel; geeignetes Schuhwerk.") },
            ] },
          ],
          note: x(
            "HSE, INDG225, Preventing slips and trips at work, read in full for the Management Review No. 100. The rows are an editorial summary.",
            "HSE, INDG225, Preventing slips and trips at work, lexuar i plotë për Management Review nr. 100. Rreshtat janë përmbledhje e redaksisë.",
            "HSE, INDG225, Preventing slips and trips at work, für die Management Review Nr. 100 vollständig gelesen. Die Zeilen sind eine redaktionelle Zusammenfassung."),
          source: ["slips-hse-indg225", "slips-chang-2016"],
        },
      ],
    },
    {
      id: "ch-iii", type: "chapter", numeral: "III",
      title: x("The lifting lesson", "Mësimi i ngritjes", "Die Hebelektion"),
      pages: [
        {
          id: "iii-scene", layer: "scene", more: "watch-how-i-do-it-is-not-training",
          title: [x("Bend your knees,", "Përkul gjunjët,", "Knie beugen,"), x("sign here", "nënshkruaj këtu", "hier unterschreiben")],
          lead: x(
            "Everyone had seen the video. The luggage was still lifted the way the shift allowed.",
            "Të gjithë e kishin parë videon. Bagazhet ngriheshin prapë ashtu siç e lejonte turni.",
            "Alle hatten das Video gesehen. Das Gepäck wurde trotzdem so gehoben, wie die Schicht es zuließ."),
          blocks: [
            { type: "flag", text: x("Composite hotel scene, hypothetical, not a documented case", "Skenë e përbërë hoteli, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Hotelszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A hotel shows every new employee a twelve-minute video on safe lifting: feet apart, back straight, bend the knees, keep the load close. Each person signs that they have seen it. At the front desk, at three in the morning, a coach arrives with forty guests and their suitcases. The luggage trolley is in the basement, the lift is slow, and the night porter is alone. Cases go up the four steps at the entrance by hand, two at a time, with a twist at the top to put them down beside the desk. A few weeks later the porter is off with a back strain. The file shows that he was trained.",
              "Një hotel i tregon çdo punonjësi të ri një video dymbëdhjetë minutëshe për ngritjen e sigurt: këmbët larg, shpina drejt, përkul gjunjët, mbaje peshën pranë. Çdo person nënshkruan se e ka parë. Te recepsioni, në orën tre të mëngjesit, mbërrin një autobus me dyzet mysafirë dhe valixhet e tyre. Karroca e bagazheve është në bodrum, ashensori është i ngadaltë, dhe portieri i natës është vetëm. Valixhet ngjiten me dorë katër shkallët e hyrjes, dy nga dy, me një rrotullim në majë për t'i vendosur pranë recepsionit. Disa javë më vonë portieri është me pushim për një tendosje të shpinës. Dosja tregon se ishte trajnuar.",
              "Ein Hotel zeigt jedem neuen Mitarbeiter ein zwölfminütiges Video zum sicheren Heben: Füße auseinander, Rücken gerade, Knie beugen, Last nah am Körper. Jede Person unterschreibt, es gesehen zu haben. Am Empfang kommt um drei Uhr morgens ein Bus mit vierzig Gästen und ihren Koffern an. Der Gepäckwagen steht im Keller, der Aufzug ist langsam, und der Nachtportier ist allein. Die Koffer gehen von Hand die vier Stufen am Eingang hinauf, je zwei, mit einer Drehung oben, um sie neben dem Empfang abzustellen. Einige Wochen später fällt der Portier mit einer Rückenzerrung aus. Die Akte zeigt, dass er geschult wurde.") },
            { type: "p", text: x(
              "The scene is constructed; the author's night shifts at a hotel front desk give the setting, not the event. The training was real and was signed. What it could not change were the steps, the trolley in the basement and one person for forty guests.",
              "Skena është e ndërtuar; turnet e natës të autorit në recepsionin e një hoteli japin mjedisin, jo ngjarjen. Trajnimi ishte i vërtetë dhe u nënshkrua. Ajo që nuk mund të ndryshonte ishin shkallët, karroca në bodrum dhe një person për dyzet mysafirë.",
              "Die Szene ist konstruiert; die Nachtschichten des Autors am Hotelempfang liefern das Umfeld, nicht das Ereignis. Die Schulung war echt und unterschrieben. Was sie nicht ändern konnte, waren die Stufen, der Wagen im Keller und eine Person für vierzig Gäste.") },
            { type: "callout", reading: true, text: x(
              "The signature proves the training happened. It says nothing about the steps.",
              "Nënshkrimi provon se trajnimi u bë. Nuk thotë asgjë për shkallët.",
              "Die Unterschrift beweist, dass die Schulung stattfand. Über die Stufen sagt sie nichts.") },
          ],
          note: x(
            "Constructed illustration. No injury, training record or hotel is attributed to any named employer or person. The essay named below is about why showing a task is not yet training.",
            "Ilustrim i ndërtuar. Asnjë lëndim, regjistër trajnimi ose hotel nuk i atribuohet ndonjë punëdhënësi ose personi me emër. Eseja e përmendur më poshtë flet pse të tregosh një detyrë nuk është ende trajnim.",
            "Konstruierte Illustration. Keine Verletzung, kein Schulungsnachweis und kein Hotel wird einem benannten Arbeitgeber oder einer Person zugeschrieben. Der unten genannte Essay handelt davon, warum Vormachen noch keine Schulung ist."),
        },
        {
          id: "iii-concept", layer: "concept",
          title: [x("What lifting", "Çfarë arrin", "Was Hebeschulungen"), x("training achieves", "trajnimi i ngritjes", "bewirken")],
          lead: x(
            "Two systematic reviews found no evidence that teaching lifting technique prevents back pain.",
            "Dy rishikime sistematike nuk gjetën prova se mësimi i teknikës së ngritjes e parandalon dhimbjen e shpinës.",
            "Zwei systematische Übersichten fanden keine Belege, dass das Lehren von Hebetechnik Rückenschmerzen verhindert."),
          blocks: [
            { type: "p", text: x(
              "The Cochrane review by Verbeek and colleagues (2011) collected nine randomised trials with 20,101 employees and nine cohort studies with 1,280. None of the studies showed that training in manual handling prevents back pain. Seven trials with 19,317 employees compared training with no intervention and found no difference; extensive training did no better than a single video. The trials involved people who lift patients, handle mail or luggage, or work in construction. Martimo and colleagues (2008) reached the same conclusion. In the largest trial, with 3,597 postal workers followed for five and a half years, two sessions of an hour and a half, with managers involved and follow-up at work, increased knowledge but did not significantly improve lifting technique, and back pain was no lower. The authors write that their findings challenge the widespread practice of advising workers on correct lifting technique.",
              "Rishikimi Cochrane i Verbeek-ut dhe kolegëve (2011) mblodhi nëntë studime të rastësishme me 20.101 punonjës dhe nëntë studime kohorte me 1.280. Asnjë nga studimet nuk tregoi se trajnimi për trajtimin manual të peshave e parandalon dhimbjen e shpinës. Shtatë studime me 19.317 punonjës e krahasuan trajnimin me asnjë ndërhyrje dhe nuk gjetën ndryshim; trajnimi i gjerë nuk bëri më mirë se një video e vetme. Studimet përfshinin njerëz që ngrenë pacientë, trajtojnë postë ose bagazhe, ose punojnë në ndërtim. Martimo dhe kolegët (2008) arritën në të njëjtin përfundim. Në studimin më të madh, me 3.597 punonjës postarë të ndjekur për pesë vjet e gjysmë, dy seanca nga një orë e gjysmë, me drejtues të përfshirë dhe ndjekje në punë, i rritën njohuritë, por nuk e përmirësuan ndjeshëm teknikën e ngritjes, dhe dhimbja e shpinës nuk ishte më e ulët. Autorët shkruajnë se gjetjet e tyre vënë në dyshim praktikën e përhapur të këshillimit të punonjësve për teknikën e saktë të ngritjes.",
              "Der Cochrane-Review von Verbeek und Kollegen (2011) sammelte neun randomisierte Studien mit 20.101 Beschäftigten und neun Kohortenstudien mit 1.280. Keine der Studien zeigte, dass Schulungen zur manuellen Lastenhandhabung Rückenschmerzen verhindern. Sieben Studien mit 19.317 Beschäftigten verglichen Schulung mit keiner Maßnahme und fanden keinen Unterschied; eine umfangreiche Schulung schnitt nicht besser ab als ein einzelnes Video. Die Studien betrafen Menschen, die Patienten heben, Post oder Gepäck handhaben oder auf dem Bau arbeiten. Martimo und Kollegen (2008) kamen zum selben Schluss. In der größten Studie mit 3.597 Postbeschäftigten über fünfeinhalb Jahre steigerten zwei Sitzungen zu je anderthalb Stunden, mit Beteiligung der Führung und Nachbetreuung am Arbeitsplatz, das Wissen, verbesserten die Hebetechnik aber nicht signifikant, und Rückenschmerzen waren nicht seltener. Die Autoren schreiben, ihre Befunde stellten die verbreitete Praxis infrage, Beschäftigte über die richtige Hebetechnik zu beraten.") },
            { type: "stats", cols: 3, items: [
              { n: x("20,101", "20.101", "20.101"), t: x("employees in nine randomised trials", "punonjës në nëntë studime të rastësishme", "Beschäftigte in neun randomisierten Studien"), by: x("Verbeek et al. 2011", "Verbeek et al. 2011", "Verbeek et al. 2011") },
              { n: "1.17", t: x("odds ratio for back pain, training vs nothing (0.68–2.02)", "raporti i shanseve për dhimbje shpine, trajnim kundrejt asgjëje (0,68–2,02)", "Odds Ratio für Rückenschmerzen, Schulung vs. nichts (0,68–2,02)"), by: x("Verbeek et al. 2011", "Verbeek et al. 2011", "Verbeek et al. 2011") },
              { n: x("3,597", "3.597", "3.597"), t: x("postal workers, five and a half years, no effect on back pain", "punonjës postarë, pesë vjet e gjysmë, pa efekt te dhimbja e shpinës", "Postbeschäftigte, fünfeinhalb Jahre, keine Wirkung auf Rückenschmerzen"), by: x("Martimo et al. 2008", "Martimo et al. 2008", "Martimo et al. 2008") },
            ] },
          ],
          note: x(
            "Verbeek et al. (2011), Cochrane Database of Systematic Reviews, and Martimo et al. (2008), BMJ, both read in full for the Management Review No. 99. Workplace adaptations were outside the Cochrane review. No effect found is not proof of no effect.",
            "Verbeek et al. (2011), Cochrane Database of Systematic Reviews, dhe Martimo et al. (2008), BMJ, të dy lexuar të plotë për Management Review nr. 99. Ndryshimet e vendit të punës ishin jashtë rishikimit Cochrane. Mungesa e efektit të gjetur nuk është provë e mungesës së efektit.",
            "Verbeek et al. (2011), Cochrane Database of Systematic Reviews, und Martimo et al. (2008), BMJ, beide für die Management Review Nr. 99 vollständig gelesen. Anpassungen des Arbeitsplatzes lagen außerhalb des Cochrane-Reviews. Kein gefundener Effekt ist kein Beweis für keinen Effekt."),
          source: ["lifting-verbeek-2011", "lifting-martimo-2008"],
        },
        {
          id: "iii-evidence", layer: "concept",
          title: [x("Weight and", "Pesha dhe", "Gewicht und"), x("repetition count", "përsëritja kanë rëndësi", "Wiederholung zählen")],
          lead: x(
            "If technique does not protect the back, the load and the number of lifts still matter.",
            "Nëse teknika nuk e mbron shpinën, pesha dhe numri i ngritjeve prapë kanë rëndësi.",
            "Wenn die Technik den Rücken nicht schützt, zählen Last und Zahl der Hebevorgänge trotzdem."),
          blocks: [
            { type: "p", text: x(
              "Coenen and colleagues (2014) pooled eight longitudinal studies on lifting at work and new low back pain. Each additional 10 kilograms lifted raised the odds of low back pain by about 11 per cent, and each additional 10 lifts a day by about 9 per cent. Using these estimates, they calculated that lifting loads over 25 kilograms, or lifting more than 25 times a day, increases the annual incidence of low back pain by 4.32 and 3.50 per cent respectively, compared with not lifting. The duration of lifting could not be pooled. The authors conclude that the weight and frequency of lifting predict back pain, and that their results can guide lifting guidelines and the design of workplaces.",
              "Coenen dhe kolegët (2014) bashkuan tetë studime gjatësore për ngritjen në punë dhe dhimbjen e re të mesit. Çdo 10 kilogramë më shumë të ngritur i rritnin shanset për dhimbje mesi me rreth 11 për qind, dhe çdo 10 ngritje më shumë në ditë me rreth 9 për qind. Me këto vlerësime, ata llogaritën se ngritja e peshave mbi 25 kilogramë, ose ngritja më shumë se 25 herë në ditë, e rrit incidencën vjetore të dhimbjes së mesit me 4,32 dhe 3,50 për qind përkatësisht, krahasuar me mosngritjen. Kohëzgjatja e ngritjes nuk mund të bashkohej. Autorët përfundojnë se pesha dhe shpeshtësia e ngritjes e parashikojnë dhimbjen e shpinës, dhe se rezultatet e tyre mund të udhëheqin udhëzimet për ngritjen dhe projektimin e vendeve të punës.",
              "Coenen und Kollegen (2014) fassten acht Längsschnittstudien zu Heben bei der Arbeit und neuen Kreuzschmerzen zusammen. Je 10 Kilogramm mehr gehobener Last stiegen die Chancen für Kreuzschmerzen um etwa 11 Prozent, je 10 Hebevorgänge mehr am Tag um etwa 9 Prozent. Mit diesen Schätzungen berechneten sie, dass das Heben von Lasten über 25 Kilogramm oder häufiger als 25-mal am Tag die jährliche Inzidenz von Kreuzschmerzen um 4,32 beziehungsweise 3,50 Prozent erhöht, verglichen mit keinem Heben. Die Dauer des Hebens ließ sich nicht zusammenfassen. Die Autoren folgern, dass Gewicht und Häufigkeit des Hebens Rückenschmerzen vorhersagen und ihre Ergebnisse Hebeleitlinien und die Gestaltung von Arbeitsplätzen leiten können.") },
            { type: "stats", cols: 2, items: [
              { n: x("OR 1.11", "OR 1,11", "OR 1,11"), t: x("per 10 kg lifted (1.05–1.18)", "për çdo 10 kg të ngritura (1,05–1,18)", "je 10 kg gehoben (1,05–1,18)"), by: x("Coenen et al. 2014", "Coenen et al. 2014", "Coenen et al. 2014") },
              { n: x("OR 1.09", "OR 1,09", "OR 1,09"), t: x("per 10 lifts a day (1.03–1.15)", "për çdo 10 ngritje në ditë (1,03–1,15)", "je 10 Hebevorgänge pro Tag (1,03–1,15)"), by: x("Coenen et al. 2014", "Coenen et al. 2014", "Coenen et al. 2014") },
            ] },
            { type: "callout", reading: true, text: x(
              "Training addresses how a person lifts. The risk also lies in what is lifted and how often.",
              "Trajnimi merret me mënyrën si ngre një person. Rreziku qëndron edhe te çfarë ngrihet dhe sa shpesh.",
              "Schulung betrifft, wie jemand hebt. Das Risiko liegt auch darin, was gehoben wird und wie oft.") },
          ],
          note: x(
            "Coenen et al. (2014), Occupational and Environmental Medicine 71(12), read in its abstract. The 4.32% and 3.50% are the authors' modelled estimates, not observed rates. The callout is an editorial reading.",
            "Coenen et al. (2014), Occupational and Environmental Medicine 71(12), lexuar në abstraktin e tij. 4,32% dhe 3,50% janë vlerësime të modeluara të autorëve, jo norma të vëzhguara. Thirrja është lexim i redaksisë.",
            "Coenen et al. (2014), Occupational and Environmental Medicine 71(12), im Abstract gelesen. Die 4,32 % und 3,50 % sind modellierte Schätzungen der Autoren, keine beobachteten Raten. Der Hinweis ist eine redaktionelle Lesart."),
          source: ["lifting-coenen-2014"],
        },
        {
          id: "iii-protocol", layer: "protocol",
          title: [x("Count the lifts", "Numëro ngritjet", "Hebevorgänge zählen"), x("before the lessons", "para mësimeve", "vor der Schulung")],
          lead: x(
            "Before planning another training session, measure what people actually lift in a shift.",
            "Para se të planifikosh një seancë tjetër trajnimi, mat çfarë ngrenë realisht njerëzit në një turn.",
            "Bevor eine weitere Schulung geplant wird, messen, was Menschen in einer Schicht tatsächlich heben."),
          blocks: [
            { type: "steps", items: [
              { h: x("Pick one task", "Zgjidh një detyrë", "Eine Aufgabe wählen"), p: x("the one with the most handling: luggage, crates, parcels, linen.", "atë me më shumë peshë: bagazhe, arka, pako, çarçafë.", "die mit der meisten Handhabung: Gepäck, Kisten, Pakete, Wäsche.") },
              { h: x("Count for one shift", "Numëro për një turn", "Eine Schicht zählen"), p: x("how many lifts, the heaviest load, the height of hands, twists, carrying distance.", "sa ngritje, pesha më e rëndë, lartësia e duarve, rrotullimet, largësia e mbajtjes.", "wie viele Hebevorgänge, schwerste Last, Höhe der Hände, Drehungen, Tragestrecke.") },
              { h: x("Compare with the filter", "Krahaso me filtrin", "Mit dem Filter vergleichen"), p: x("loads and frequencies above the HSE filter go to a full assessment.", "peshat dhe shpeshtësitë mbi filtrin e HSE-së shkojnë në vlerësim të plotë.", "Lasten und Häufigkeiten über dem HSE-Filter gehen in eine volle Beurteilung.") },
              { h: x("Change the task first", "Ndrysho detyrën së pari", "Zuerst die Aufgabe ändern"), p: x("trolley, height, smaller loads; training follows and explains the change.", "karrocë, lartësi, pesha më të vogla; trajnimi vjen pas dhe e shpjegon ndryshimin.", "Wagen, Höhe, kleinere Lasten; die Schulung folgt und erklärt die Änderung.") },
            ] },
          ],
          note: x(
            "Editorial protocol based on Coenen et al. (2014) and HSE INDG143, which places training after avoiding and reducing the risk and says training alone will not ensure safe handling.",
            "Protokoll i redaksisë i bazuar te Coenen et al. (2014) dhe HSE INDG143, që e vendos trajnimin pas shmangies dhe uljes së rrezikut dhe thotë se trajnimi vetëm nuk e siguron trajtimin e sigurt.",
            "Redaktionelles Protokoll auf Grundlage von Coenen et al. (2014) und HSE INDG143, das Schulung nach Vermeiden und Verringern des Risikos einordnet und sagt, dass Schulung allein keine sichere Handhabung gewährleistet."),
          source: ["lifting-coenen-2014", "lifting-hse-indg143"],
        },
      ],
    },
    {
      id: "ch-iv", type: "chapter", numeral: "IV",
      title: x("Designing out the load", "Ta heqësh peshën me projektim", "Die Last wegplanen"),
      pages: [
        {
          id: "iv-scene", layer: "scene", more: "ideas-from-the-people-who-do-the-work",
          title: [x("Crates on", "Arka në", "Kisten auf"), x("the cellar stairs", "shkallët e bodrumit", "der Kellertreppe")],
          lead: x(
            "The fix for the heaviest job in the building came from the person who did it every morning.",
            "Zgjidhja për punën më të rëndë në ndërtesë erdhi nga personi që e bënte çdo mëngjes.",
            "Die Lösung für die schwerste Arbeit im Haus kam von der Person, die sie jeden Morgen machte."),
          blocks: [
            { type: "flag", text: x("Composite hotel scene, hypothetical, not a documented case", "Skenë e përbërë hoteli, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Hotelszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "Every morning the drinks supplier leaves crates of bottles at the kitchen door. The storeroom is in the cellar, fourteen steps down a narrow staircase. A kitchen assistant carries the crates down one by one, then carries the empties back up. Nobody calls it dangerous; it is simply the delivery. When a new assistant asks why the supplier cannot unload at the side entrance, where a short ramp leads to the cellar corridor, the answer is that the delivery has always come to the kitchen. One phone call changes the drop point. The crates now roll down the ramp on a hand truck, and the staircase carries only people.",
              "Çdo mëngjes furnitori i pijeve lë arka me shishe te dera e kuzhinës. Magazina është në bodrum, katërmbëdhjetë shkallë poshtë nëpër një shkallare të ngushtë. Një ndihmës kuzhine i zbret arkat një nga një, pastaj i ngjit sërish bosh. Askush nuk e quan të rrezikshme; është thjesht dorëzimi. Kur një ndihmëse e re pyet pse furnitori nuk mund të shkarkojë te hyrja anësore, ku një rampë e shkurtër të çon te korridori i bodrumit, përgjigjja është se dorëzimi ka ardhur gjithmonë te kuzhina. Një telefonatë e ndryshon pikën e shkarkimit. Arkat tani zbresin rampën me një karrocë dore, dhe shkallët mbajnë vetëm njerëz.",
              "Jeden Morgen stellt der Getränkelieferant Flaschenkisten an der Küchentür ab. Das Lager liegt im Keller, vierzehn Stufen eine enge Treppe hinunter. Eine Küchenhilfe trägt die Kisten einzeln hinunter und das Leergut wieder hinauf. Niemand nennt das gefährlich; es ist eben die Lieferung. Als eine neue Küchenhilfe fragt, warum der Lieferant nicht am Seiteneingang abladen kann, wo eine kurze Rampe zum Kellerflur führt, heißt es, die Lieferung sei immer an die Küche gekommen. Ein Anruf ändert den Abladeort. Die Kisten rollen jetzt auf einer Sackkarre die Rampe hinunter, und die Treppe trägt nur noch Menschen.") },
            { type: "p", text: x(
              "The scene is constructed. Its point comes from the HSE's guide to manual handling, which asks first whether goods can be delivered directly to where they will be used.",
              "Skena është e ndërtuar. Thelbi i saj vjen nga udhëzuesi i HSE-së për trajtimin manual, që pyet së pari nëse mallrat mund të dorëzohen drejtpërdrejt aty ku do të përdoren.",
              "Die Szene ist konstruiert. Ihr Kern stammt aus dem HSE-Leitfaden zur manuellen Handhabung, der zuerst fragt, ob Waren direkt dort angeliefert werden können, wo sie gebraucht werden.") },
            { type: "callout", reading: true, text: x(
              "The safest lift is the one the work no longer needs.",
              "Ngritja më e sigurt është ajo që puna nuk e ka më nevojë.",
              "Der sicherste Hebevorgang ist der, den die Arbeit nicht mehr braucht.") },
          ],
          note: x(
            "Constructed illustration. The question about delivery points is from HSE INDG143. The essay named below is about ideas from the people who do the work.",
            "Ilustrim i ndërtuar. Pyetja për pikat e dorëzimit është nga HSE INDG143. Eseja e përmendur më poshtë flet për idetë nga njerëzit që e bëjnë punën.",
            "Konstruierte Illustration. Die Frage nach dem Anlieferort stammt aus HSE INDG143. Der unten genannte Essay handelt von Ideen der Menschen, die die Arbeit machen."),
          source: ["lifting-hse-indg143"],
        },
        {
          id: "iv-concept", layer: "concept",
          title: [x("Avoid, assess,", "Shmang, vlerëso,", "Vermeiden, beurteilen,"), x("then reduce", "pastaj ul", "dann verringern")],
          lead: x(
            "British guidance and German law put the same thing first: remove the manual handling where possible.",
            "Udhëzimi britanik dhe ligji gjerman vendosin të njëjtën gjë të parën: hiqe trajtimin manual aty ku është e mundur.",
            "Britische Leitlinien und deutsches Recht stellen dasselbe an den Anfang: manuelle Handhabung wo möglich beseitigen."),
          blocks: [
            { type: "p", text: x(
              "The German regulation on manual handling of loads, the Lastenhandhabungsverordnung, implements the European directive 90/269/EEC. Its section 2 requires the employer to take suitable organisational measures or use suitable equipment, especially mechanical equipment, so that employees do not have to handle loads that are a risk to health, above all to the spine. Where this cannot be avoided, the employer assesses the conditions and keeps the risk as low as possible. Instruction of employees is a separate duty under section 4. The HSE's guide follows the same order: avoid hazardous manual handling as far as reasonably practicable, assess what cannot be avoided, and reduce the risk. It says that training alone will not ensure safe manual handling and cannot replace changes to the task, the load or the workplace.",
              "Rregullorja gjermane për trajtimin manual të peshave, Lastenhandhabungsverordnung, zbaton direktivën evropiane 90/269/KEE. Neni 2 i saj i kërkon punëdhënësit të marrë masa organizative të përshtatshme ose të përdorë mjete të përshtatshme, sidomos pajisje mekanike, që punonjësit të mos kenë nevojë të trajtojnë pesha që rrezikojnë shëndetin, mbi të gjitha shtyllën kurrizore. Aty ku kjo nuk shmanget, punëdhënësi i vlerëson kushtet dhe e mban rrezikun sa më të ulët. Udhëzimi i punonjësve është detyrë më vete sipas nenit 4. Udhëzuesi i HSE-së ndjek të njëjtin rend: shmang trajtimin manual të rrezikshëm sa është e arsyeshme dhe e mundur, vlerëso atë që nuk shmanget, dhe ule rrezikun. Ai thotë se trajnimi vetëm nuk e siguron trajtimin manual të sigurt dhe nuk mund të zëvendësojë ndryshimet në detyrë, peshë ose vendin e punës.",
              "Die Lastenhandhabungsverordnung setzt die europäische Richtlinie 90/269/EWG um. Ihr § 2 verpflichtet den Arbeitgeber, geeignete organisatorische Maßnahmen zu treffen oder geeignete Arbeitsmittel, insbesondere mechanische Ausrüstungen, einzusetzen, um manuelle Handhabungen von Lasten zu vermeiden, die eine Gefährdung für die Gesundheit, insbesondere der Lendenwirbelsäule, mit sich bringen. Wo sich das nicht vermeiden lässt, beurteilt er die Bedingungen und hält die Gefährdung möglichst gering. Die Unterweisung der Beschäftigten ist nach § 4 eine eigene Pflicht. Der HSE-Leitfaden folgt derselben Reihenfolge: gefährliche manuelle Handhabung vermeiden, soweit vernünftigerweise machbar, beurteilen, was sich nicht vermeiden lässt, und das Risiko verringern. Er sagt, dass Schulung allein keine sichere Handhabung gewährleistet und Änderungen an Aufgabe, Last oder Arbeitsplatz nicht ersetzen kann.") },
            { type: "cards", cols: 3, items: [
              { h: x("Avoid", "Shmang", "Vermeiden"), p: x("deliver to the point of use; conveyor, chute, powered pallet truck.", "dorëzo te pika e përdorimit; rrip transportues, rrëshqitëse, transpaletë elektrike.", "an den Verwendungsort liefern; Förderband, Rutsche, Elektro-Hubwagen.") },
              { h: x("Assess", "Vlerëso", "Beurteilen"), p: x("the load, the task, the working environment and the person.", "peshën, detyrën, mjedisin e punës dhe personin.", "Last, Aufgabe, Arbeitsumgebung und Person.") },
              { h: x("Reduce", "Ul", "Verringern"), p: x("lighter or easier-to-grip loads; better heights; ask the supplier.", "pesha më të lehta ose më të kapshme; lartësi më të mira; pyet furnitorin.", "leichtere oder griffigere Lasten; bessere Höhen; den Lieferanten fragen.") },
            ] },
          ],
          note: x(
            "LasthandhabV §§ 2 and 4 and HSE INDG143, both read in full for the Management Review No. 99. Cited as written, not as legal advice.",
            "LasthandhabV §§ 2 dhe 4 dhe HSE INDG143, të dy lexuar të plotë për Management Review nr. 99. Cituar siç janë shkruar, jo si këshillë ligjore.",
            "LasthandhabV §§ 2 und 4 sowie HSE INDG143, beide für die Management Review Nr. 99 vollständig gelesen. Wiedergegeben wie geschrieben, nicht als Rechtsberatung."),
          source: ["lifting-lasthandhabv", "lifting-hse-indg143"],
        },
        {
          id: "iv-evidence", layer: "concept",
          title: [x("Where the hands", "Ku janë", "Wo die Hände"), x("are matters", "duart ka rëndësi", "sind, zählt")],
          lead: x(
            "The HSE filter is not a safe limit. It marks loads that are unlikely to need a closer look.",
            "Filtri i HSE-së nuk është kufi i sigurt. Ai shënon peshat që ka pak gjasa të kenë nevojë për një vështrim më të afërt.",
            "Der HSE-Filter ist keine sichere Grenze. Er markiert Lasten, die kaum einer genaueren Betrachtung bedürfen."),
          blocks: [
            { type: "columns", max: 25, height: 140, label: x("HSE filter, men, load close to the body, kg by zone of the hands", "Filtri i HSE-së, burra, pesha pranë trupit, kg sipas zonës së duarve", "HSE-Filter, Männer, Last körpernah, kg nach Zone der Hände"), items: [
              { k: x("Above shoulder", "Mbi sup", "Über Schulter"), v: 10, n: "10" },
              { k: x("Chest", "Gjoks", "Brust"), v: 20, n: "20" },
              { k: x("Waist", "Mesi", "Taille"), v: 25, n: "25", alert: true },
              { k: x("Knee", "Gjuri", "Knie"), v: 20, n: "20" },
              { k: x("Near floor", "Pranë tokës", "Bodennah"), v: 10, n: "10" },
            ] },
            { type: "p", text: x(
              "The figures assume a load that is easy to grasp with both hands, a stable posture and reasonable conditions. With the arms extended the values fall to 5, 10, 15, 10 and 5 kilograms; for women, close to the body, they are 7, 13, 16, 13 and 7. The guide asks for a closer look when the body twists, when lifts come more often than once every two minutes, when a team lifts, or when a load is carried more than about 10 metres. A crate of drinks carried down a staircase meets several of these at once.",
              "Shifrat supozojnë një peshë që kapet lehtë me të dyja duart, një qëndrim të qëndrueshëm dhe kushte të arsyeshme. Me krahë të shtrirë vlerat bien në 5, 10, 15, 10 dhe 5 kilogramë; për gratë, pranë trupit, janë 7, 13, 16, 13 dhe 7. Udhëzuesi kërkon një vështrim më të afërt kur trupi rrotullohet, kur ngritjet vijnë më shpesh se një herë në dy minuta, kur ngre një ekip, ose kur një peshë mbahet më shumë se rreth 10 metra. Një arkë pijesh e zbritur nëpër shkallë i plotëson disa prej tyre njëherësh.",
              "Die Werte setzen eine mit beiden Händen leicht greifbare Last, einen stabilen Stand und vernünftige Bedingungen voraus. Mit gestreckten Armen sinken sie auf 5, 10, 15, 10 und 5 Kilogramm; für Frauen, körpernah, betragen sie 7, 13, 16, 13 und 7. Der Leitfaden verlangt einen genaueren Blick, wenn der Körper sich dreht, wenn öfter als einmal alle zwei Minuten gehoben wird, wenn ein Team hebt oder eine Last weiter als etwa 10 Meter getragen wird. Eine Getränkekiste, die eine Treppe hinuntergetragen wird, erfüllt mehrere davon zugleich.") },
          ],
          note: x(
            "HSE INDG143, figure 1 and pages 6–8, read in full for the Management Review No. 99. The zone names are simplified; the guide's zones run from floor to mid lower leg up to above shoulder height. The last sentence is an editorial reading.",
            "HSE INDG143, figura 1 dhe faqet 6–8, lexuar i plotë për Management Review nr. 99. Emrat e zonave janë të thjeshtuar; zonat e udhëzuesit shkojnë nga toka deri te mesi i kërcirit e deri mbi lartësinë e supit. Fjalia e fundit është lexim i redaksisë.",
            "HSE INDG143, Abbildung 1 und Seiten 6–8, für die Management Review Nr. 99 vollständig gelesen. Die Zonennamen sind vereinfacht; die Zonen des Leitfadens reichen vom Boden bis zur Mitte des Unterschenkels bis über Schulterhöhe. Der letzte Satz ist eine redaktionelle Lesart."),
          source: ["lifting-hse-indg143"],
        },
        {
          id: "iv-protocol", layer: "protocol",
          title: [x("Ask the delivery,", "Pyet dorëzimin,", "Die Lieferung fragen,"), x("not the back", "jo shpinën", "nicht den Rücken")],
          lead: x(
            "Four questions to ask about any regular heavy task before asking people to lift better.",
            "Katër pyetje për çdo detyrë të rregullt të rëndë para se t'u kërkosh njerëzve të ngrenë më mirë.",
            "Vier Fragen zu jeder regelmäßigen schweren Aufgabe, bevor man Menschen bittet, besser zu heben."),
          blocks: [
            { type: "rows", items: [
              { h: x("Where does it arrive?", "Ku mbërrin?", "Wo kommt es an?"), p: x("Could the supplier deliver straight to the point of use, at the right height?", "A mund ta dorëzojë furnitori drejt te pika e përdorimit, në lartësinë e duhur?", "Könnte der Lieferant direkt an den Verwendungsort liefern, in der richtigen Höhe?") },
              { h: x("What could carry it?", "Çfarë mund ta mbajë?", "Was könnte es tragen?"), p: x("A trolley, a hand truck, a ramp, a lift, a conveyor: where is it, and is it free at the busy hour?", "Një karrocë, një karrocë dore, një rampë, një ashensor, një rrip: ku është, dhe a është i lirë në orën e ngarkuar?", "Wagen, Sackkarre, Rampe, Aufzug, Förderband: wo steht es, und ist es zur Stoßzeit frei?") },
              { h: x("Could it be lighter?", "A mund të jetë më i lehtë?", "Könnte es leichter sein?"), p: x("Smaller packs, handles, half-filled containers; ask the supplier.", "Pako më të vogla, doreza, enë gjysmë të mbushura; pyet furnitorin.", "Kleinere Gebinde, Griffe, halbvolle Behälter; den Lieferanten fragen.") },
              { h: x("Who does it, and alone?", "Kush e bën, dhe vetëm?", "Wer macht es, und allein?"), p: x("Night shifts and single staff carry the heaviest tasks with no help nearby.", "Turnet e natës dhe stafi i vetëm mbajnë detyrat më të rënda pa ndihmë pranë.", "Nachtschichten und Einzelbesetzung tragen die schwersten Aufgaben ohne Hilfe in der Nähe.") },
            ] },
          ],
          note: x(
            "Editorial protocol; the first three questions follow HSE INDG143, pages 4 and 12. The fourth is an editorial addition, not from the guide.",
            "Protokoll i redaksisë; tri pyetjet e para ndjekin HSE INDG143, faqet 4 dhe 12. E katërta është shtesë e redaksisë, jo nga udhëzuesi.",
            "Redaktionelles Protokoll; die ersten drei Fragen folgen HSE INDG143, Seiten 4 und 12. Die vierte ist eine redaktionelle Ergänzung, nicht aus dem Leitfaden."),
          source: ["lifting-hse-indg143"],
        },
      ],
    },
    {
      id: "ch-v", type: "chapter", numeral: "V",
      title: x("The number that hides", "Numri që fsheh", "Die Zahl, die verbirgt"),
      pages: [
        {
          id: "v-scene", layer: "scene", more: "kpis-the-team-trusts",
          title: [x("Days without", "Ditë pa", "Tage ohne"), x("an injury", "lëndim", "Verletzung")],
          lead: x(
            "The board by the time clock showed 212 days. The first-aid box told a different story.",
            "Tabela pranë orës së hyrjes tregonte 212 ditë. Kutia e ndihmës së parë tregonte tjetër histori.",
            "Die Tafel an der Stempeluhr zeigte 212 Tage. Der Verbandskasten erzählte etwas anderes."),
          blocks: [
            { type: "flag", text: x("Composite last-mile scene, hypothetical, not a documented case", "Skenë e përbërë e miljes së fundit, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Szene der letzten Meile, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A depot keeps a board by the time clock: \"212 days without a lost-time injury\". At 250 days the team is promised a barbecue. The first-aid box is refilled every few weeks, plasters and cold packs mostly. A driver who cuts a hand on a strap wraps it and keeps going; a loader with a sore wrist swaps tasks with a colleague for a week instead of seeing a doctor. Nobody tells anyone to hide anything. But everyone knows what would happen to the board, and to the barbecue, if a case went in the book.",
              "Një depo mban një tabelë pranë orës së hyrjes: \"212 ditë pa lëndim me humbje kohe pune\". Te 250 ditë ekipit i premtohet një skarë. Kutia e ndihmës së parë mbushet sërish çdo disa javë, kryesisht me leukoplast dhe qese të ftohta. Një shofer që e pret dorën me një rrip e mbështjell dhe vazhdon; një ngarkues me kyç të dhembur ndërron detyrat me një koleg për një javë në vend që të shkojë te mjeku. Askush nuk i thotë askujt të fshehë gjë. Por të gjithë e dinë çfarë do t'i ndodhte tabelës, dhe skarës, nëse një rast do të hynte në regjistër.",
              "Ein Depot hat eine Tafel an der Stempeluhr: „212 Tage ohne Ausfallunfall“. Bei 250 Tagen ist dem Team ein Grillfest versprochen. Der Verbandskasten wird alle paar Wochen aufgefüllt, meist Pflaster und Kühlkompressen. Ein Fahrer, der sich an einem Spanngurt die Hand aufschneidet, verbindet sie und fährt weiter; ein Lader mit schmerzendem Handgelenk tauscht eine Woche lang die Aufgaben mit einem Kollegen, statt zum Arzt zu gehen. Niemand sagt jemandem, etwas zu verbergen. Aber alle wissen, was mit der Tafel und dem Grillfest geschähe, wenn ein Fall ins Buch käme.") },
            { type: "p", text: x(
              "The scene is constructed; the author's last-mile work gives the setting, not the event. The board counted what was reported. The box showed what happened.",
              "Skena është e ndërtuar; puna e autorit në miljen e fundit jep mjedisin, jo ngjarjen. Tabela numëronte atë që raportohej. Kutia tregonte atë që ndodhte.",
              "Die Szene ist konstruiert; die Arbeit des Autors in der letzten Meile liefert das Umfeld, nicht das Ereignis. Die Tafel zählte, was gemeldet wurde. Der Kasten zeigte, was geschah.") },
            { type: "callout", reading: true, text: x(
              "A reward for a low number is also a reward for not reporting.",
              "Një shpërblim për një numër të ulët është edhe shpërblim për mosraportimin.",
              "Eine Belohnung für eine niedrige Zahl ist auch eine Belohnung fürs Nichtmelden.") },
          ],
          note: x(
            "Constructed illustration. The callout is an editorial reading that the National Safety Council's case study supports for incentives based on recordable rates (chapter VI). The essay named below is about KPIs a team can trust.",
            "Ilustrim i ndërtuar. Thirrja është lexim i redaksisë që e mbështet studimi i rastit i National Safety Council për shpërblimet sipas normave të regjistrueshme (kapitulli VI). Eseja e përmendur më poshtë flet për KPI-të që ekipi i beson.",
            "Konstruierte Illustration. Der Hinweis ist eine redaktionelle Lesart, die die Fallstudie des National Safety Council zu Anreizen nach erfassten Quoten stützt (Kapitel VI). Der unten genannte Essay handelt von Kennzahlen, denen ein Team vertraut."),
        },
        {
          id: "v-concept", layer: "concept",
          title: [x("How an injury", "Si një lëndim", "Wie eine Verletzung"), x("becomes a rate", "bëhet normë", "zur Quote wird")],
          lead: x(
            "An injury rate is a count of recorded cases divided by hours worked. What is recorded depends on rules and on people.",
            "Norma e lëndimeve është një numërim i rasteve të regjistruara pjesëtuar me orët e punuara. Çfarë regjistrohet varet nga rregullat dhe nga njerëzit.",
            "Eine Verletzungsquote ist die Zahl erfasster Fälle geteilt durch die geleisteten Stunden. Was erfasst wird, hängt von Regeln und Menschen ab."),
          blocks: [
            { type: "p", text: x(
              "The US Bureau of Labor Statistics calculates the incidence rate as the number of cases times 200,000, divided by the hours worked by all employees. The 200,000 hours stand for 100 employees working 40 hours a week for 50 weeks. Its own example: a firm with 7 cases and 400,000 hours worked has a rate of 3.5. In 2024 the rate for all private industry was 2.3; for couriers and messengers 8.0, for warehousing 4.8, for manufacturing 2.7. The cases come from the employer's log, kept under OSHA's rules in 29 CFR 1904. A cut closed with adhesive strips or Steri-Strips is first aid and is not recorded; the same cut closed with stitches is medical treatment and is recorded. The rule itself says that recording a case does not mean the employer or employee was at fault.",
              "Byroja e Statistikave të Punës në SHBA e llogarit normën e incidencës si numrin e rasteve shumëzuar me 200.000, pjesëtuar me orët e punuara nga të gjithë punonjësit. 200.000 orët përfaqësojnë 100 punonjës që punojnë 40 orë në javë për 50 javë. Shembulli i saj: një firmë me 7 raste dhe 400.000 orë pune ka normë 3,5. Më 2024 norma për gjithë sektorin privat ishte 2,3; për korrierët 8,0, për magazinimin 4,8, për prodhimin 2,7. Rastet vijnë nga regjistri i punëdhënësit, i mbajtur sipas rregullave të OSHA-s në 29 CFR 1904. Një prerje e mbyllur me shirita ngjitës ose Steri-Strips është ndihmë e parë dhe nuk regjistrohet; e njëjta prerje e mbyllur me qepje është trajtim mjekësor dhe regjistrohet. Vetë rregulli thotë se regjistrimi i një rasti nuk do të thotë se punëdhënësi ose punonjësi kishte faj.",
              "Das US Bureau of Labor Statistics berechnet die Inzidenzrate als Zahl der Fälle mal 200.000, geteilt durch die von allen Beschäftigten geleisteten Stunden. Die 200.000 Stunden stehen für 100 Beschäftigte, die 50 Wochen lang 40 Stunden pro Woche arbeiten. Sein eigenes Beispiel: Ein Betrieb mit 7 Fällen und 400.000 Arbeitsstunden hat eine Rate von 3,5. 2024 lag die Rate für die gesamte Privatwirtschaft bei 2,3; für Kurier- und Botendienste bei 8,0, für Lagerei bei 4,8, für das verarbeitende Gewerbe bei 2,7. Die Fälle stammen aus dem Verzeichnis des Arbeitgebers, das nach den OSHA-Regeln in 29 CFR 1904 geführt wird. Ein mit Klebestreifen oder Steri-Strips verschlossener Schnitt ist Erste Hilfe und wird nicht erfasst; derselbe Schnitt, genäht, ist medizinische Behandlung und wird erfasst. Die Regel selbst sagt, dass die Erfassung eines Falls kein Verschulden von Arbeitgeber oder Beschäftigten bedeutet.") },
            { type: "stats", cols: 3, items: [
              { n: x("2.3", "2,3", "2,3"), t: x("cases per 100 full-time workers, US private industry, 2024", "raste për 100 punonjës me kohë të plotë, sektori privat në SHBA, 2024", "Fälle je 100 Vollzeitkräfte, US-Privatwirtschaft, 2024"), by: x("BLS 2026", "BLS 2026", "BLS 2026") },
              { n: x("8.0", "8,0", "8,0"), t: x("couriers and messengers", "korrierët", "Kurier- und Botendienste"), by: x("BLS 2026", "BLS 2026", "BLS 2026") },
              { n: x("4.8", "4,8", "4,8"), t: x("warehousing and storage", "magazinimi", "Lagerei"), by: x("BLS 2026", "BLS 2026", "BLS 2026") },
            ] },
          ],
          note: x(
            "BLS, How to compute a firm's incidence rate (2025), and SOII 2024, table 1 (2026); 29 CFR 1904.0 and 1904.7; all read in full for the Management Review No. 87. US rules, cited as an example of how a rate is built.",
            "BLS, How to compute a firm's incidence rate (2025), dhe SOII 2024, tabela 1 (2026); 29 CFR 1904.0 dhe 1904.7; të gjitha lexuar të plota për Management Review nr. 87. Rregulla amerikane, cituar si shembull se si ndërtohet një normë.",
            "BLS, How to compute a firm's incidence rate (2025), und SOII 2024, Tabelle 1 (2026); 29 CFR 1904.0 und 1904.7; alle für die Management Review Nr. 87 vollständig gelesen. US-Regeln, zitiert als Beispiel dafür, wie eine Quote entsteht."),
          source: ["injury-bls-rate-2025", "injury-bls-soii-2026", "injury-cfr-1904-2024"],
        },
        {
          id: "v-evidence", layer: "concept",
          title: [x("What the log", "Çfarë nuk e sheh", "Was das Verzeichnis"), x("does not see", "regjistri", "nicht sieht")],
          lead: x(
            "Where it was measured, far more injuries happened than were recorded, and fewer still where the safety climate was poor.",
            "Aty ku u mat, ndodhën shumë më tepër lëndime se sa u regjistruan, dhe edhe më pak u regjistruan aty ku klima e sigurisë ishte e dobët.",
            "Wo gemessen wurde, geschahen weit mehr Verletzungen als erfasst, und bei schlechtem Sicherheitsklima wurden noch weniger erfasst."),
          blocks: [
            { type: "pairs", from: x("Reported", "Të raportuara", "Gemeldet"), to: x("Not reported", "Të paraportuara", "Nicht gemeldet"), max: 11, label: x("Injuries per 100 workers, 38 construction contractors, one site", "Lëndime për 100 punonjës, 38 kontraktorë ndërtimi, një kantier", "Verletzungen je 100 Beschäftigte, 38 Bauunternehmen, eine Baustelle"), rows: [
              { k: x("Rate", "Norma", "Rate"), a: 3.11, an: x("3.11", "3,11", "3,11"), b: 10.9, bn: x("10.90", "10,90", "10,90"), alert: true },
            ] },
            { type: "p", text: x(
              "Probst and colleagues (2008) compared the OSHA logs of 38 contractors on one large construction site in the north-western United States with the medical claims of the site's insurance programme. The rate reported to OSHA was 3.11 injuries per 100 workers; the rate of eligible injuries that were not reported was 10.90. Where the safety climate was poor, 81 per cent of eligible injuries went unreported; where it was positive, 47 per cent. In a survey by the US Government Accountability Office (2009), 67 per cent of occupational health practitioners had seen workers fear discipline for reporting an injury, and more than a third had been asked to provide treatment that kept a case off the log.",
              "Probst dhe kolegët (2008) krahasuan regjistrat e OSHA-s të 38 kontraktorëve në një kantier të madh ndërtimi në veriperëndim të SHBA-së me kërkesat mjekësore të programit të sigurimit të kantierit. Norma e raportuar te OSHA ishte 3,11 lëndime për 100 punonjës; norma e lëndimeve të përshtatshme që nuk u raportuan ishte 10,90. Aty ku klima e sigurisë ishte e dobët, 81 për qind e lëndimeve të përshtatshme nuk u raportuan; aty ku ishte pozitive, 47 për qind. Në një anketë të Zyrës së Llogaridhënies së Qeverisë së SHBA-së (2009), 67 për qind e profesionistëve të shëndetit në punë kishin parë punonjës që kishin frikë nga ndëshkimi për raportimin e një lëndimi, dhe më shumë se një e treta ishin pyetur të jepnin trajtim që e mbante rastin jashtë regjistrit.",
              "Probst und Kollegen (2008) verglichen die OSHA-Verzeichnisse von 38 Unternehmen auf einer großen Baustelle im Nordwesten der USA mit den Arztabrechnungen des Versicherungsprogramms der Baustelle. Die an OSHA gemeldete Rate lag bei 3,11 Verletzungen je 100 Beschäftigte; die Rate meldepflichtiger, aber nicht gemeldeter Verletzungen bei 10,90. Bei schlechtem Sicherheitsklima blieben 81 Prozent der meldepflichtigen Verletzungen ungemeldet, bei positivem 47 Prozent. In einer Befragung des US Government Accountability Office (2009) hatten 67 Prozent der Arbeitsmediziner erlebt, dass Beschäftigte Disziplinarmaßnahmen für eine Meldung fürchteten, und mehr als ein Drittel war gebeten worden, eine Behandlung zu wählen, die einen Fall aus dem Verzeichnis hielt.") },
          ],
          note: x(
            "Probst et al. (2008), Journal of Applied Psychology 93(5), read in its abstract; GAO-10-10 (2009), pages 2, 17 and 18, read in full for the Management Review No. 87, with 504 of 1,131 practitioners responding.",
            "Probst et al. (2008), Journal of Applied Psychology 93(5), lexuar në abstraktin e tij; GAO-10-10 (2009), faqet 2, 17 dhe 18, lexuar i plotë për Management Review nr. 87, me 504 nga 1.131 profesionistë që u përgjigjën.",
            "Probst et al. (2008), Journal of Applied Psychology 93(5), im Abstract gelesen; GAO-10-10 (2009), Seiten 2, 17 und 18, für die Management Review Nr. 87 vollständig gelesen, mit 504 von 1.131 antwortenden Fachleuten."),
          source: ["injury-probst-2008", "injury-gao-2009"],
        },
        {
          id: "v-protocol", layer: "protocol",
          title: [x("Read the rate", "Lexoje normën", "Die Quote lesen"), x("next to the box", "pranë kutisë", "neben dem Kasten")],
          lead: x(
            "Never read an injury rate on its own. Put three other signals next to it.",
            "Mos e lexo kurrë një normë lëndimesh vetëm. Vendos pranë saj tri sinjale të tjera.",
            "Eine Verletzungsquote nie allein lesen. Drei andere Signale daneben stellen."),
          blocks: [
            { type: "steps", items: [
              { h: x("First aid", "Ndihma e parë", "Erste Hilfe"), p: x("count what is taken from the first-aid boxes each month; a falling rate with a steady box is a question.", "numëro çfarë merret nga kutitë e ndihmës së parë çdo muaj; një normë që bie me një kuti të njëjtë është pyetje.", "zählen, was monatlich aus den Verbandskästen genommen wird; sinkende Quote bei gleichem Verbrauch ist eine Frage.") },
              { h: x("Near misses", "Gati-ngjarjet", "Beinaheunfälle"), p: x("count reports; a sudden drop in reports is a warning, not good news.", "numëro raportimet; një rënie e papritur e raportimeve është paralajmërim, jo lajm i mirë.", "Meldungen zählen; ein plötzlicher Rückgang ist eine Warnung, keine gute Nachricht.") },
              { h: x("Restricted work", "Puna e kufizuar", "Eingeschränkte Arbeit"), p: x("track informal task swaps after pain or strain.", "ndiq ndërrimet joformale të detyrave pas dhimbjes ose tendosjes.", "informelle Aufgabentausche nach Schmerz oder Zerrung verfolgen.") },
              { h: x("Rewards", "Shpërblimet", "Belohnungen"), p: x("reward reports and fixes, not days without a case.", "shpërble raportimet dhe ndreqjet, jo ditët pa rast.", "Meldungen und Abhilfen belohnen, nicht Tage ohne Fall.") },
            ] },
          ],
          note: x(
            "Editorial protocol, built on Probst et al. (2008) and the National Safety Council (2013). Records no names; it counts materials, reports and task swaps.",
            "Protokoll i redaksisë, i ndërtuar mbi Probst et al. (2008) dhe National Safety Council (2013). Nuk regjistron emra; numëron materiale, raportime dhe ndërrime detyrash.",
            "Redaktionelles Protokoll auf Grundlage von Probst et al. (2008) und dem National Safety Council (2013). Es erfasst keine Namen; es zählt Material, Meldungen und Aufgabentausche."),
          source: ["injury-probst-2008", "nearmiss-nsc-2013"],
        },
      ],
    },
    {
      id: "ch-vi", type: "chapter", numeral: "VI",
      title: x("Before the injury", "Para lëndimit", "Vor der Verletzung"),
      pages: [
        {
          id: "vi-scene", layer: "scene", more: "the-problem-that-did-not-happen",
          title: [x("The cage", "Kafazi", "Der Wagen,"), x("that fell empty", "që ra bosh", "der leer umfiel")],
          lead: x(
            "A loaded roll cage tipped over in the loading lane. Nobody was there. That was the problem.",
            "Një kafaz me rrota i ngarkuar u përmbys në korsinë e ngarkimit. Nuk ishte askush aty. Ky ishte problemi.",
            "Ein beladener Rollwagen kippte in der Ladegasse um. Niemand stand dort. Genau das war das Problem."),
          blocks: [
            { type: "flag", text: x("Composite last-mile scene, hypothetical, not a documented case", "Skenë e përbërë e miljes së fundit, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Szene der letzten Meile, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "Ten minutes before the vans leave, a roll cage stacked high with heavy parcels tips over on a ramp joint and crashes into the lane. A loader had walked past it seconds before. People pick up the parcels, someone laughs, and the wave goes on. By the next morning the story is that nothing happened. Two weeks later the same joint catches another cage.",
              "Dhjetë minuta para se të nisen furgonët, një kafaz me rrota i mbushur lart me pako të rënda përmbyset te një bashkim i rampës dhe përplaset në korsi. Një ngarkues kishte kaluar pranë tij disa sekonda më parë. Njerëzit i mbledhin pakot, dikush qesh, dhe vala vazhdon. Të nesërmen në mëngjes historia është se nuk ndodhi asgjë. Dy javë më vonë i njëjti bashkim kap një kafaz tjetër.",
              "Zehn Minuten vor Abfahrt der Transporter kippt ein hoch mit schweren Paketen beladener Rollwagen an einer Rampenfuge um und kracht in die Gasse. Ein Lader war Sekunden vorher daran vorbeigegangen. Die Pakete werden aufgesammelt, jemand lacht, und die Welle geht weiter. Am nächsten Morgen heißt es, es sei nichts passiert. Zwei Wochen später erwischt dieselbe Fuge einen weiteren Wagen.") },
            { type: "p", text: x(
              "The scene is constructed; the author's last-mile work gives the setting, not the event. The first cage was the cheapest warning the depot would get.",
              "Skena është e ndërtuar; puna e autorit në miljen e fundit jep mjedisin, jo ngjarjen. Kafazi i parë ishte paralajmërimi më i lirë që do të merrte depoja.",
              "Die Szene ist konstruiert; die Arbeit des Autors in der letzten Meile liefert das Umfeld, nicht das Ereignis. Der erste Wagen war die billigste Warnung, die das Depot bekommen würde.") },
            { type: "callout", reading: true, text: x(
              "\"Nothing happened\" is a description of luck, not of safety.",
              "\"Nuk ndodhi asgjë\" është përshkrim i fatit, jo i sigurisë.",
              "„Nichts passiert“ beschreibt Glück, nicht Sicherheit.") },
          ],
          note: x(
            "Constructed illustration. No event is attributed to any named employer or person. The essay named below is about the problem that did not happen.",
            "Ilustrim i ndërtuar. Asnjë ngjarje nuk i atribuohet ndonjë punëdhënësi ose personi me emër. Eseja e përmendur më poshtë flet për problemin që nuk ndodhi.",
            "Konstruierte Illustration. Kein Ereignis wird einem benannten Arbeitgeber oder einer Person zugeschrieben. Der unten genannte Essay handelt vom Problem, das nicht eintrat."),
        },
        {
          id: "vi-concept", layer: "concept",
          title: [x("Near misses", "Gati-ngjarjet", "Beinaheunfälle"), x("teach both ways", "mësojnë në dy drejtime", "lehren in zwei Richtungen")],
          lead: x(
            "A near miss can be a warning or a reassurance. Which one depends on how it is read.",
            "Një gati-ngjarje mund të jetë paralajmërim ose qetësim. Cila nga të dyja, varet nga si lexohet.",
            "Ein Beinaheunfall kann Warnung oder Beruhigung sein. Was davon, hängt davon ab, wie er gelesen wird."),
          blocks: [
            { type: "p", text: x(
              "The National Safety Council describes a near miss as an unplanned event that did not cause injury, illness or damage but had the potential to, prevented only by a \"fortunate break in the chain of events\". Its case study sets out conditions for a reporting system: non-punitive and, if the reporter wishes, anonymous; easy to understand and use; each near miss investigated for its root cause; results fed back; reporting treated as a leading indicator alongside other measures. It also says that rewarding managers on recordable injury rates \"has been shown to suppress reporting\", a claim the case study makes without data of its own. Tinsley, Dillon and Cronin (2012) showed why near misses are often misread. In one of their experiments, 299 business students decided whether to keep a cruise despite a hurricane warning. After a near miss described as resilient, where earlier storms had passed without harm, 58.5 per cent went; after one described as vulnerable, where someone they knew had been hit, 39.0 per cent went. The difference was significant. A miss read as proof of safety made people take more risk.",
              "National Safety Council e përshkruan gati-ngjarjen si një ngjarje të paplanifikuar që nuk shkaktoi lëndim, sëmundje ose dëm, por kishte potencialin ta bënte, e penguar vetëm nga \"a fortunate break in the chain of events\", një këputje me fat e zinxhirit të ngjarjeve. Studimi i tij i rastit vendos kushtet për një sistem raportimi: pa ndëshkim dhe, nëse e do raportuesi, anonim; i lehtë për t'u kuptuar e përdorur; çdo gati-ngjarje hetohet për shkakun rrënjë; rezultatet i kthehen organizatës; raportimi trajtohet si tregues paraprijës krahas matjeve të tjera. Ai thotë gjithashtu se shpërblimi i drejtuesve sipas normave të lëndimeve të regjistrueshme \"has been shown to suppress reporting\", një pohim që studimi i rastit e bën pa të dhëna të veta. Tinsley, Dillon dhe Cronin (2012) treguan pse gati-ngjarjet shpesh lexohen gabim. Në një nga eksperimentet e tyre, 299 studentë biznesi vendosën nëse do ta mbanin një kroçerë pavarësisht paralajmërimit për uragan. Pas një gati-ngjarjeje të përshkruar si e qëndrueshme, ku stuhitë e mëparshme kishin kaluar pa dëm, shkuan 58,5 për qind; pas një të përshkruar si të cenueshme, ku dikë që njihnin e kishte goditur, shkuan 39,0 për qind. Ndryshimi ishte domethënës. Një gati-ngjarje e lexuar si provë sigurie i bëri njerëzit të merrnin më shumë rrezik.",
              "Der National Safety Council beschreibt einen Beinaheunfall als ungeplantes Ereignis, das keine Verletzung, Erkrankung oder Schäden verursachte, aber das Potenzial dazu hatte, verhindert nur durch einen „fortunate break in the chain of events“, einen glücklichen Bruch in der Ereigniskette. Seine Fallstudie nennt Bedingungen für ein Meldesystem: ohne Strafe und, wenn gewünscht, anonym; leicht zu verstehen und zu nutzen; jeder Beinaheunfall wird auf seine Grundursache untersucht; Ergebnisse fließen zurück; Meldungen gelten als Frühindikator neben anderen Kennzahlen. Sie sagt auch, dass Belohnungen für Führungskräfte nach erfassten Unfallquoten Meldungen nachweislich unterdrücken („has been shown to suppress reporting“), eine Aussage ohne eigene Daten der Fallstudie. Tinsley, Dillon und Cronin (2012) zeigten, warum Beinaheunfälle oft falsch gelesen werden. In einem ihrer Experimente entschieden 299 Wirtschaftsstudierende, ob sie trotz Hurrikanwarnung eine Kreuzfahrt antreten. Nach einem als glimpflich beschriebenen Beinaheunfall, bei dem frühere Stürme ohne Schaden vorbeizogen, fuhren 58,5 Prozent; nach einem als verwundbar beschriebenen, bei dem jemand Bekanntes getroffen worden war, 39,0 Prozent. Der Unterschied war signifikant. Ein als Sicherheitsbeweis gelesener Beinaheunfall ließ Menschen mehr Risiko eingehen.") },
            { type: "stats", cols: 2, items: [
              { n: x("58.5%", "58,5%", "58,5 %"), t: x("went on the cruise after a near miss read as resilient", "shkuan në kroçerë pas një gati-ngjarjeje të lexuar si të qëndrueshme", "fuhren nach einem als glimpflich gelesenen Beinaheunfall"), by: x("Tinsley et al. 2012", "Tinsley et al. 2012", "Tinsley et al. 2012") },
              { n: x("39.0%", "39,0%", "39,0 %"), t: x("went after a near miss read as vulnerable", "shkuan pas një gati-ngjarjeje të lexuar si të cenueshme", "fuhren nach einem als verwundbar gelesenen"), by: x("Tinsley et al. 2012", "Tinsley et al. 2012", "Tinsley et al. 2012") },
            ] },
          ],
          note: x(
            "National Safety Council, Near Miss Reporting Systems (2013), and Tinsley et al. (2012), Management Science 58(9), study 4, pages 1603–1604; both read in full for the Management Review No. 63. The figures are for the weak-reminder conditions; the experiment used students, not workers.",
            "National Safety Council, Near Miss Reporting Systems (2013), dhe Tinsley et al. (2012), Management Science 58(9), studimi 4, faqet 1603–1604; të dy lexuar të plotë për Management Review nr. 63. Shifrat janë për kushtet me kujtesë të dobët; eksperimenti përdori studentë, jo punonjës.",
            "National Safety Council, Near Miss Reporting Systems (2013), und Tinsley et al. (2012), Management Science 58(9), Studie 4, Seiten 1603–1604; beide für die Management Review Nr. 63 vollständig gelesen. Die Zahlen gelten für die Bedingungen mit schwacher Erinnerung; das Experiment nutzte Studierende, keine Beschäftigten."),
          source: ["nearmiss-nsc-2013", "nearmiss-tinsley-2012"],
        },
        {
          id: "vi-protocol", layer: "protocol",
          title: [x("Thirty days of", "Tridhjetë ditë", "Dreißig Tage"), x("ordinary hazards", "rreziqe të zakonshme", "gewöhnliche Gefahren")],
          lead: x(
            "A month to find the everyday hazards of one area and change one condition for each.",
            "Një muaj për të gjetur rreziqet e përditshme të një zone dhe për të ndryshuar një kusht për secilin.",
            "Ein Monat, um die Alltagsgefahren eines Bereichs zu finden und für jede eine Bedingung zu ändern."),
          blocks: [
            { type: "rows", compact: true, items: [
              { h: x("Week 1", "Java 1", "Woche 1"), p: x("Read a year of the accident book and first-aid use for one area; mark floors, steps, lifts and cuts on a plan.", "Lexo një vit të regjistrit të aksidenteve dhe të përdorimit të ndihmës së parë për një zonë; shëno dyshemetë, shkallët, ngritjet dhe prerjet në një plan.", "Ein Jahr Unfallbuch und Erste-Hilfe-Verbrauch eines Bereichs lesen; Böden, Stufen, Hebevorgänge und Schnitte auf einem Plan markieren.") },
              { h: x("Week 2", "Java 2", "Woche 2"), p: x("Open a simple near-miss report, without names; collect for two weeks.", "Hap një raport të thjeshtë për gati-ngjarjet, pa emra; mblidh për dy javë.", "Eine einfache Beinaheunfall-Meldung ohne Namen öffnen; zwei Wochen sammeln.") },
              { h: x("Week 3", "Java 3", "Woche 3"), p: x("For the top three hotspots, change one condition each: a mat, a trolley, a delivery point, a repaired joint.", "Për tri pikat e nxehta kryesore, ndrysho nga një kusht: një qilim, një karrocë, një pikë dorëzimi, një bashkim i riparuar.", "Für die drei wichtigsten Brennpunkte je eine Bedingung ändern: Matte, Wagen, Anlieferort, reparierte Fuge.") },
              { h: x("Week 4", "Java 4", "Woche 4"), p: x("Tell the team what was reported and what changed; decide what to keep.", "Tregoji ekipit çfarë u raportua dhe çfarë ndryshoi; vendos çfarë mbahet.", "Dem Team sagen, was gemeldet und was geändert wurde; entscheiden, was bleibt.") },
            ] },
          ],
          note: x(
            "Editorial protocol, built on HSE INDG225's hotspot mapping, the NSC's feedback condition and HSE INDG143. A proposal for local testing; it gives no measured effect.",
            "Protokoll i redaksisë, i ndërtuar mbi hartimin e pikave të nxehta të HSE INDG225, kushtin e kthimit të informacionit të NSC-së dhe HSE INDG143. Propozim për provë vendore; nuk jep efekt të matur.",
            "Redaktionelles Protokoll auf Grundlage der Brennpunktkarte aus HSE INDG225, der Rückmeldebedingung des NSC und HSE INDG143. Ein Vorschlag zur lokalen Erprobung; es nennt keine gemessene Wirkung."),
          source: ["slips-hse-indg225", "nearmiss-nsc-2013", "lifting-hse-indg143"],
        },
      ],
    },
    {
      id: "tool", tool: "/tools/risk-assessment/",
      kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: [x("One card.", "Një kartë.", "Eine Karte."), x("One hazard.", "Një rrezik.", "Eine Gefahr.")],
      lead: x(
        "The Everyday Hazard Card: a look at one ordinary hazard, done where it happens. Not a blame form; it records no names and no health data of staff.",
        "Karta e rrezikut të përditshëm: një vështrim te një rrezik i zakonshëm, i bërë aty ku ndodh. Nuk është formular fajësimi; nuk regjistron emra dhe asnjë të dhënë shëndetësore të stafit.",
        "Die Karte der Alltagsgefahr: ein Blick auf eine gewöhnliche Gefahr, dort, wo sie auftritt. Kein Schuldformular; sie erfasst keine Namen und keine Gesundheitsdaten des Personals."),
      blocks: [
        { type: "form", items: [
          { h: x("The place", "Vendi", "Der Ort"), hint: x("which floor, step, door, shelf or route, and at what time of day or season?", "cila dysheme, shkallë, derë, raft ose rrugë, dhe në çfarë ore të ditës ose stine?", "welcher Boden, welche Stufe, Tür, welches Regal oder welcher Weg, zu welcher Tageszeit oder Jahreszeit?") },
          { h: x("What happens", "Çfarë ndodh", "Was passiert"), hint: x("slip, trip, strain, cut, struck; from the book, first aid or near-miss reports.", "rrëshqitje, pengim, tendosje, prerje, goditje; nga regjistri, ndihma e parë ose raportimet e gati-ngjarjeve.", "Ausrutschen, Stolpern, Zerrung, Schnitt, Anstoßen; aus Buch, Erster Hilfe oder Beinaheunfall-Meldungen.") },
          { h: x("The condition", "Kushti", "Die Bedingung"), hint: x("water, grease, surface, light, height, weight, number of lifts, distance.", "ujë, yndyrë, sipërfaqe, dritë, lartësi, peshë, numër ngritjesh, largësi.", "Wasser, Fett, Belag, Licht, Höhe, Gewicht, Zahl der Hebevorgänge, Strecke.") },
          { h: x("Avoid", "Shmange", "Vermeiden"), hint: x("could the task or the hazard disappear: another delivery point, a dry entrance?", "a mund të zhduket detyra ose rreziku: një pikë tjetër dorëzimi, një hyrje e thatë?", "könnte Aufgabe oder Gefahr verschwinden: anderer Anlieferort, trockener Eingang?") },
          { h: x("Reduce", "Ule", "Verringern"), hint: x("mat, trolley, lighter load, better height, shoes, cleaning routine.", "qilim, karrocë, peshë më e lehtë, lartësi më e mirë, këpucë, rutinë pastrimi.", "Matte, Wagen, leichtere Last, bessere Höhe, Schuhe, Reinigungsroutine.") },
          { h: x("Signal", "Sinjali", "Signal"), hint: x("which count shows if it worked: first aid, near misses, task swaps?", "cili numërim tregon nëse funksionoi: ndihma e parë, gati-ngjarjet, ndërrimet e detyrave?", "welche Zählung zeigt, ob es wirkte: Erste Hilfe, Beinaheunfälle, Aufgabentausche?") },
          { h: x("Decision", "Vendimi", "Entscheidung"), hint: x("what changes, who owns it, and when it is looked at again.", "çfarë ndryshon, kush e ka në dorë, dhe kur shikohet sërish.", "was sich ändert, wer es verantwortet und wann erneut hingesehen wird.") },
        ] },
      ],
      note: x(
        "Decision gate: the card does not replace the legal risk assessment, accident reporting or medical care. It is an editorial proposal; the Risk Assessment tool on this site records hazards by area with likelihood, severity, measures and reviews, where the findings of this card can be entered.",
        "Pika e vendimit: karta nuk zëvendëson vlerësimin ligjor të rrezikut, raportimin e aksidenteve ose kujdesin mjekësor. Është propozim i redaksisë; mjeti Risk Assessment në këtë faqe regjistron rreziqet sipas zonës me gjasat, rëndesën, masat dhe rishikimet, ku mund të futen gjetjet e kësaj karte.",
        "Entscheidungspunkt: Die Karte ersetzt weder die gesetzliche Gefährdungsbeurteilung noch die Unfallmeldung oder ärztliche Versorgung. Sie ist ein redaktioneller Vorschlag; das Werkzeug Risk Assessment auf dieser Seite erfasst Gefährdungen je Bereich mit Wahrscheinlichkeit, Schwere, Maßnahmen und Überprüfungen, wo die Ergebnisse dieser Karte eingetragen werden können."),
      source: ["lifting-hse-indg143", "slips-hse-indg225"],
    },
    {
      id: "closing",
      kicker: x("Closing essay", "Eseja e mbylljes", "Schlussessay"),
      title: [x("The harm", "Dëmi", "Der Schaden,"), x("nobody noticed", "që s'e vuri re askush", "den niemand bemerkte")],
      lead: x(
        "Operations prepare for the dramatic accident. Most of the harm comes from the ordinary day.",
        "Operacionet përgatiten për aksidentin dramatik. Shumica e dëmit vjen nga dita e zakonshme.",
        "Betriebe bereiten sich auf den spektakulären Unfall vor. Der meiste Schaden kommt aus dem gewöhnlichen Tag."),
      blocks: [
        { type: "p", text: x(
          "The first eighteen volumes of this treatise followed the work: how it is seen, measured, handed over, protected, staffed, supplied, waited for and checked. The nineteenth looks at what the work does to the people who do it. The most common injuries in British and German workplaces are not explosions or falls from roofs. They are slips on wet floors, trips on steps and strains from loads carried every day. They are ordinary enough to stop being noticed, and that is their danger. The research does not offer a single fix. It shows that a broad programme of floors, cleaning and shoes reduced slips in hospitals, that free slip-resistant shoes reduced them in school kitchens, and that teaching people to lift better did not prevent back pain where it was tested. It shows that the weight and frequency of lifts matter, and that the law in Germany and the guidance in Britain both put removing the load before teaching how to carry it. And it shows that the numbers used to judge safety can hide most of the injuries they are meant to count. None of this needs a new system. It needs someone to look at the floor by the door, the stairs to the cellar and the first-aid box, and to treat each as information.",
          "Tetëmbëdhjetë vëllimet e para të këtij traktati ndoqën punën: si shihet, si matet, si dorëzohet, si mbrohet, si pajiset me staf, si furnizohet, si pritet dhe si kontrollohet. I nëntëmbëdhjeti shikon çfarë u bën puna njerëzve që e bëjnë. Lëndimet më të shpeshta në vendet e punës në Britani dhe Gjermani nuk janë shpërthime ose rënie nga çatitë. Janë rrëshqitje në dysheme të lagura, pengesa në shkallë dhe tendosje nga peshat që mbahen çdo ditë. Janë aq të zakonshme sa nuk vihen më re, dhe ky është rreziku i tyre. Kërkimi nuk ofron një zgjidhje të vetme. Tregon se një program i gjerë për dyshemetë, pastrimin dhe këpucët i uli rrëshqitjet në spitale, se këpucët falas kundër rrëshqitjes i ulën në kuzhinat e shkollave, dhe se mësimi i njerëzve të ngrenë më mirë nuk e parandaloi dhimbjen e shpinës aty ku u provua. Tregon se pesha dhe shpeshtësia e ngritjeve kanë rëndësi, dhe se ligji në Gjermani dhe udhëzimi në Britani e vendosin heqjen e peshës para mësimit si mbahet. Dhe tregon se numrat që përdoren për të gjykuar sigurinë mund të fshehin shumicën e lëndimeve që duhet të numërojnë. Asgjë nga këto nuk kërkon një sistem të ri. Kërkon dikë që të shikojë dyshemenë pranë derës, shkallët e bodrumit dhe kutinë e ndihmës së parë, dhe t'i trajtojë si informacion.",
          "Die ersten achtzehn Bände dieses Traktats folgten der Arbeit: wie sie gesehen, gemessen, übergeben, geschützt, besetzt, versorgt, erwartet und geprüft wird. Der neunzehnte betrachtet, was die Arbeit mit den Menschen macht, die sie tun. Die häufigsten Verletzungen an britischen und deutschen Arbeitsplätzen sind keine Explosionen oder Stürze von Dächern. Es sind Ausrutscher auf nassen Böden, Stolperer auf Stufen und Zerrungen durch Lasten, die jeden Tag getragen werden. Sie sind so gewöhnlich, dass niemand sie mehr bemerkt, und darin liegt ihre Gefahr. Die Forschung bietet keine einzelne Lösung. Sie zeigt, dass ein breites Programm aus Böden, Reinigung und Schuhen Stürze in Krankenhäusern senkte, dass kostenlose rutschfeste Schuhe sie in Schulküchen senkten und dass das Lehren besseren Hebens dort, wo es getestet wurde, Rückenschmerzen nicht verhinderte. Sie zeigt, dass Gewicht und Häufigkeit des Hebens zählen und dass das deutsche Recht wie die britischen Leitlinien das Beseitigen der Last vor das Lehren des Tragens stellen. Und sie zeigt, dass die Zahlen, an denen Sicherheit gemessen wird, die meisten Verletzungen verbergen können, die sie zählen sollen. Nichts davon braucht ein neues System. Es braucht jemanden, der den Boden am Tor, die Kellertreppe und den Verbandskasten ansieht und jedes davon als Information behandelt.") },
        { type: "callout", reading: true, text: x(
          "Do not ask how many days without an injury. Ask which ordinary task hurt someone this month.",
          "Mos pyet sa ditë pa lëndim. Pyet cila detyrë e zakonshme lëndoi dikë këtë muaj.",
          "Nicht fragen, wie viele Tage ohne Verletzung. Fragen, welche gewöhnliche Aufgabe diesen Monat jemanden verletzt hat.") },
      ],
      note: x(
        "Editorial essay. No injury, record or hazard is attributed to any named employer or person.",
        "Ese e redaksisë. Asnjë lëndim, regjistër ose rrezik nuk i atribuohet ndonjë punëdhënësi ose personi me emër.",
        "Redaktioneller Essay. Keine Verletzung, kein Verzeichnis und keine Gefahr wird einem benannten Arbeitgeber oder einer Person zugeschrieben."),
    },
    {
      id: "method",
      kicker: x("Method", "Metoda", "Methode"),
      title: [x("Where the evidence", "Nga vjen", "Woher die Belege"), x("comes from", "prova", "kommen")],
      lead: x(
        "An evidence-informed editorial synthesis, not original field research: eighteen sources, from national statistics and official rules to reviews, field studies and surveys, each with its limits. Scenes, protocols and the card are editorial.",
        "Një sintezë editoriale e mbështetur në prova, jo kërkim origjinal në terren: tetëmbëdhjetë burime, nga statistikat kombëtare dhe rregullat zyrtare te rishikime, studime në terren dhe anketa, secili me kufijtë e vet. Skenat, protokollet dhe karta janë të redaksisë.",
        "Eine evidenzgestützte redaktionelle Synthese, keine eigene Feldforschung: achtzehn Quellen, von nationalen Statistiken und amtlichen Regeln bis zu Übersichten, Feldstudien und Befragungen, jede mit ihren Grenzen. Szenen, Protokolle und die Karte sind redaktionell."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Statistics and rules", "Statistika dhe rregulla", "Statistiken und Regeln"), p: x("HSE (2025); DGUV (2025); BLS (2025, 2026); 29 CFR 1904; LasthandhabV; HSE INDG143 and INDG225.", "HSE (2025); DGUV (2025); BLS (2025, 2026); 29 CFR 1904; LasthandhabV; HSE INDG143 dhe INDG225.", "HSE (2025); DGUV (2025); BLS (2025, 2026); 29 CFR 1904; LasthandhabV; HSE INDG143 und INDG225.") },
          { h: x("Reviews", "Rishikime", "Übersichten"), p: x("Chang et al. (2016); Verbeek et al. (2011), 18 studies; Martimo et al. (2008), 11 studies; Coenen et al. (2014), 8 studies.", "Chang et al. (2016); Verbeek et al. (2011), 18 studime; Martimo et al. (2008), 11 studime; Coenen et al. (2014), 8 studime.", "Chang et al. (2016); Verbeek et al. (2011), 18 Studien; Martimo et al. (2008), 11 Studien; Coenen et al. (2014), 8 Studien.") },
          { h: x("Field studies", "Studime në terren", "Feldstudien"), p: x("Bell et al. (2008), three hospitals; Bell et al. (2019), 226 school districts; Probst et al. (2008), 38 contractors.", "Bell et al. (2008), tre spitale; Bell et al. (2019), 226 rrethe shkollore; Probst et al. (2008), 38 kontraktorë.", "Bell et al. (2008), drei Krankenhäuser; Bell et al. (2019), 226 Schulbezirke; Probst et al. (2008), 38 Unternehmen.") },
          { h: x("Surveys and experiments", "Anketa dhe eksperimente", "Befragungen und Experimente"), p: x("GAO (2009), 504 practitioners; NSC (2013), case study; Tinsley et al. (2012), experiments.", "GAO (2009), 504 profesionistë; NSC (2013), studim rasti; Tinsley et al. (2012), eksperimente.", "GAO (2009), 504 Fachleute; NSC (2013), Fallstudie; Tinsley et al. (2012), Experimente.") },
        ] },
        { type: "p", text: x(
          "The protocols and the Everyday Hazard Card are editorial proposals for local testing, not validated instruments or employer procedures. Fifteen sources were read in full for the Management Review Nos. 63, 87, 99 and 100; Bell et al. (2008), Coenen et al. (2014) and Probst et al. (2008) were read in their abstracts, and the source list says so.",
          "Protokollet dhe Karta e rrezikut të përditshëm janë propozime të redaksisë për provë vendore, jo instrumente të vërtetuara ose procedura të punëdhënësve. Pesëmbëdhjetë burime u lexuan të plota për Management Review nr. 63, 87, 99 dhe 100; Bell et al. (2008), Coenen et al. (2014) dhe Probst et al. (2008) u lexuan në abstraktet e tyre, dhe lista e burimeve e thotë.",
          "Die Protokolle und die Karte der Alltagsgefahr sind redaktionelle Vorschläge zur lokalen Erprobung, keine validierten Instrumente oder Verfahren eines Arbeitgebers. Fünfzehn Quellen wurden für die Management Review Nr. 63, 87, 99 und 100 vollständig gelesen; Bell et al. (2008), Coenen et al. (2014) und Probst et al. (2008) in ihren Abstracts, und die Quellenliste sagt es.") },
      ],
      note: x(
        "Every source is cited on the next page; the three new records were checked against the publishers' metadata and their abstracts.",
        "Çdo burim citohet në faqen tjetër; tri regjistrimet e reja u kontrolluan kundrejt të dhënave të botuesve dhe abstrakteve të tyre.",
        "Jede Quelle wird auf der nächsten Seite genannt; die drei neuen Einträge wurden mit den Verlagsdaten und ihren Abstracts abgeglichen."),
      source: ["hse-accidents-2025", "slips-dguv-2025", "slips-chang-2016", "slips-bell-2008", "slips-bell-2019", "slips-hse-indg225", "lifting-martimo-2008", "lifting-verbeek-2011", "lifting-coenen-2014", "lifting-lasthandhabv", "lifting-hse-indg143", "injury-bls-rate-2025", "injury-bls-soii-2026", "injury-cfr-1904-2024", "injury-gao-2009", "injury-probst-2008", "nearmiss-nsc-2013", "nearmiss-tinsley-2012"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
