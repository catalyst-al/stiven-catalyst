// Operational treatise, Volume 22: The room the work happens in, heat, cold, noise, light and vibration in everyday
// operations. Block: Operations. Facts and their sources: docs/revista/traktati-operacional.md. The research is the
// physical work environment: ILO (2024), EU-OSHA (2023) and ASR A3.5 (read in full for the Management Review No. 84);
// Mäkinen & Hassi (2009), Farbu et al. (2019, 2021) and the DGUV FAQ on cold work (No. 165); Basner et al. (2014),
// Directive 2003/10/EC, the LärmVibrationsArbSchV and the DGUV occupational disease figures (No. 94); ASR A3.4, HSE HSG38,
// Zakerian et al. (2018) and Ferreira et al. (2026) (No. 155); HSE L140, Palmer & Bovenzi (2015) and Directive 2002/44/EC
// (No. 140). No new source records. There is no PDF of the author for this volume: it was written for the site in the
// three languages, on the plan of the volumes before it. Six chapters in the three layers; six charts, all sourced.
// Every scene is constructed and says so; no figures of any employer are used.
import { x } from "../common.js";

export default {
  number: 22,
  numeral: "XXII",
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The room the work happens in:", "Dhoma ku ndodh puna:", "Der Raum, in dem gearbeitet wird:"), x("heat, cold, noise, light and vibration in everyday operations", "nxehtësia, të ftohtit, zhurma, drita dhe dridhjet në operacionet e përditshme", "Hitze, Kälte, Lärm, Licht und Vibration im Betriebsalltag")],
  sub: x(
    "Six chapters on the hot day that is not a heatwave, the cold store, the noise people stop hearing, enough light to see, the tool that shakes and the difference between measured and felt.",
    "Gjashtë kapituj për ditën e nxehtë që nuk është valë të nxehti, dhomën frigoriferike, zhurmën që njerëzit nuk e dëgjojnë më, dritën sa për të parë, veglën që dridhet dhe dallimin mes së maturës dhe së ndierës.",
    "Sechs Kapitel über den heißen Tag ohne Hitzewelle, das Kühlhaus, den Lärm, den man nicht mehr hört, genug Licht zum Sehen, das Werkzeug, das vibriert, und den Unterschied zwischen gemessen und gefühlt."),
  seo: x(
    "The room the work happens in, an operational treatise: heat, cold, noise, light and vibration at work, with the limits and what they miss.",
    "Dhoma ku ndodh puna, traktat operacional: nxehtësia, të ftohtit, zhurma, drita dhe dridhjet në punë, me kufijtë dhe atë që u shpëton.",
    "Der Raum, in dem gearbeitet wird, operativer Traktat: Hitze, Kälte, Lärm, Licht und Vibration bei der Arbeit, mit Grenzwerten und ihren Lücken."),
  feature: x(
    "Volume 22 asks what the room does to the people who work in it. Its six chapters move from a laundry on an ordinary July afternoon, a cold store at the end of a long shift, a sorter hall where nobody hears the reversing alarm, a dock where labels are misread at night, a cleaning crew with a grinder and a review where the figures said everything was fine, to the ILO, EU-OSHA, the German workplace rules, Mäkinen and Hassi, Farbu, Basner, the EU directives on noise and vibration, the DGUV, the HSE, Zakerian, Ferreira and Palmer and Bovenzi, and end with the Room Check Card and a 30-day review.",
    "Vëllimi 22 pyet çfarë u bën dhoma njerëzve që punojnë në të. Gjashtë kapitujt e tij shkojnë nga një lavanderi në një pasdite të zakonshme korriku, një dhomë frigoriferike në fund të një turni të gjatë, një sallë sortimi ku askush nuk e dëgjon alarmin e kthimit mbrapsht, një rampë ku etiketat lexohen gabim natën, një ekip pastrimi me një mprehëse dhe një rishikim ku shifrat thoshin se gjithçka ishte në rregull, te ILO, EU-OSHA, rregullat gjermane të vendeve të punës, Mäkinen dhe Hassi, Farbu, Basner, direktivat e BE-së për zhurmën dhe dridhjet, DGUV, HSE, Zakerian, Ferreira dhe Palmer e Bovenzi, dhe mbyllen me Kartën e kontrollit të dhomës dhe një rishikim 30-ditor.",
    "Band 22 fragt, was der Raum mit den Menschen macht, die darin arbeiten. Seine sechs Kapitel führen von einer Wäscherei an einem gewöhnlichen Julinachmittag, einem Kühlhaus am Ende einer langen Schicht, einer Sorterhalle, in der niemand den Rückfahrwarner hört, einer Rampe, an der nachts Etiketten falsch gelesen werden, einer Reinigungskolonne mit einem Winkelschleifer und einer Besprechung, in der die Zahlen alles in Ordnung fanden, zu ILO, EU-OSHA, den deutschen Arbeitsstättenregeln, Mäkinen und Hassi, Farbu, Basner, den EU-Richtlinien zu Lärm und Vibration, der DGUV, der HSE, Zakerian, Ferreira sowie Palmer und Bovenzi und enden mit der Karte der Raumprüfung und einer 30-Tage-Prüfung."),
  figure: { n: x("80%", "80%", "80 %"), by: x("ILO 2024, global estimate for 2020", "ILO 2024, vlerësim global për 2020", "ILO 2024, globale Schätzung für 2020"), t: x(
    "of occupational injuries linked to excessive heat happened outside heatwaves, on days that did not make the news.",
    "e lëndimeve në punë të lidhura me nxehtësinë e tepërt ndodhën jashtë valëve të nxehtit, në ditë që nuk dolën në lajme.",
    "der Arbeitsunfälle im Zusammenhang mit übermäßiger Hitze geschahen außerhalb von Hitzewellen, an Tagen, die keine Nachricht wert waren.") },
  teasers: [
    { page: "i-scene", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("An ordinary July afternoon", "Një pasdite e zakonshme korriku", "Ein gewöhnlicher Julinachmittag") },
    { page: "iii-concept", kicker: x("The evidence", "Prova", "Der Beleg"),
      title: x("The damage that does not come back", "Dëmi që nuk kthehet", "Der Schaden, der nicht zurückkommt") },
    { page: "tool", kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: x("The Room Check Card", "Karta e kontrollit të dhomës", "Die Karte der Raumprüfung") },
  ],
  contract: [
    { h: x("Attention", "Vëmendja", "Aufmerksamkeit"), p: x("Measure the room; do not ask people whether they are fine.", "Mat dhomën; mos i pyet njerëzit nëse janë mirë.", "Den Raum messen, nicht fragen, ob es allen gut geht.") },
    { h: x("Readiness", "Gatishmëria", "Bereitschaft"), p: x("Change the source before the schedule, and the schedule before the gloves.", "Ndrysho burimin para orarit, dhe orarin para dorezave.", "Die Quelle vor dem Plan ändern, den Plan vor den Handschuhen.") },
    { h: x("Resilience", "Qëndrueshmëria", "Widerstandskraft"), p: x("Treat a limit as the edge, not as the target.", "Trajtoje kufirin si buzë, jo si objektiv.", "Einen Grenzwert als Rand behandeln, nicht als Ziel.") },
  ],
  sources: ["heat-ilo-2024", "heat-euosha-2023", "heat-asr-a35", "cold-makinen-2009", "cold-farbu-2019", "cold-farbu-2021", "cold-dguv-faq", "noise-basner-2014", "noise-directive-2003-10", "noise-laermvibrationsarbschv", "noise-dguv-bk-2026", "light-asr-a34-2023", "light-hse-hsg38-1997", "light-zakerian-2018", "light-ferreira-2026", "vibration-hse-l140-2019", "vibration-palmer-bovenzi-2015", "vibration-directive-2002-44"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      title: [x("The room", "Dhoma", "Der Raum,"), x("nobody designed for people", "që askush nuk e projektoi për njerëzit", "den niemand für Menschen plante")],
      why: x(
        "Rooms are built for goods, machines and guests. The people who work in them adapt, until the room wins.",
        "Dhomat ndërtohen për mallrat, makinat dhe mysafirët. Njerëzit që punojnë në to përshtaten, derisa fiton dhoma.",
        "Räume werden für Waren, Maschinen und Gäste gebaut. Die Menschen, die darin arbeiten, passen sich an, bis der Raum gewinnt."),
      body: x(
        "A laundry is built around its machines, a cold store around the goods, a sorter hall around the belt, a dock around the trucks. The people who work there get what is left: the heat of the ironer, the temperature the yoghurt needs, the noise of the line, the light that was cheap to install, the tool that shakes. Most of the time nothing dramatic happens. The harm is slow: a hearing loss nobody notices for years, fingers that turn white in the cold, a back that aches in the cold store, a label read wrongly under a weak lamp, an afternoon in the laundry when a worker feels faint. This volume takes five parts of the room in turn: heat, cold, noise, light and vibration. For each it asks what the research shows, what the rules require, and what a manager can do on the next shift. The last chapter asks why people are poor judges of their own exposure, and why a limit value is not a target.",
        "Një lavanderi ndërtohet rreth makinave të saj, një dhomë frigoriferike rreth mallit, një sallë sortimi rreth rripit, një rampë rreth kamionëve. Njerëzit që punojnë aty marrin atë që mbetet: nxehtësinë e makinës së hekurosjes, temperaturën që i duhet kosit, zhurmën e linjës, dritën që ishte e lirë për t'u vendosur, veglën që dridhet. Shumicën e kohës nuk ndodh asgjë dramatike. Dëmi është i ngadaltë: një humbje dëgjimi që askush nuk e vë re për vite, gishta që zbardhen në të ftohtë, një shpinë që dhemb në dhomën frigoriferike, një etiketë e lexuar gabim nën një llambë të dobët, një pasdite në lavanderi kur një punonjëse ndihet keq. Ky vëllim merr me radhë pesë pjesë të dhomës: nxehtësinë, të ftohtin, zhurmën, dritën dhe dridhjet. Për secilën pyet çfarë tregon kërkimi, çfarë kërkojnë rregullat, dhe çfarë mund të bëjë një drejtues në turnin e ardhshëm. Kapitulli i fundit pyet pse njerëzit e gjykojnë keq ekspozimin e tyre, dhe pse një vlerë kufi nuk është objektiv.",
        "Eine Wäscherei wird um ihre Maschinen gebaut, ein Kühlhaus um die Ware, eine Sorterhalle um das Band, eine Rampe um die Lkw. Die Menschen, die dort arbeiten, bekommen, was übrig bleibt: die Hitze der Mangel, die Temperatur, die der Joghurt braucht, den Lärm der Linie, das Licht, das billig zu installieren war, das Werkzeug, das vibriert. Meist geschieht nichts Spektakuläres. Der Schaden ist langsam: ein Hörverlust, den jahrelang niemand bemerkt, Finger, die in der Kälte weiß werden, ein Rücken, der im Kühlhaus schmerzt, ein Etikett, das unter schwacher Lampe falsch gelesen wird, ein Nachmittag in der Wäscherei, an dem einer Beschäftigten schwindlig wird. Dieser Band nimmt fünf Teile des Raums der Reihe nach: Hitze, Kälte, Lärm, Licht und Vibration. Für jeden fragt er, was die Forschung zeigt, was die Regeln verlangen und was eine Führungskraft in der nächsten Schicht tun kann. Das letzte Kapitel fragt, warum Menschen ihre eigene Belastung schlecht einschätzen und warum ein Grenzwert kein Ziel ist."),
    },
    { id: "contents", type: "contents" },
    {
      id: "note",
      kicker: x("Editorial method", "Metoda editoriale", "Redaktionelle Methode"),
      title: [x("Narrative, science,", "Rrëfim, shkencë,", "Erzählung, Wissenschaft,"), x("operational protocol", "protokoll operativ", "operatives Protokoll")],
      lead: x(
        "A cool office can say little about a hot laundry. The room has to be measured where the work is.",
        "Një zyrë e freskët mund të thotë pak për një lavanderi të nxehtë. Dhoma duhet matur aty ku është puna.",
        "Ein kühles Büro sagt wenig über eine heiße Wäscherei. Der Raum muss dort gemessen werden, wo die Arbeit ist."),
      blocks: [
        { type: "p", text: x(
          "Three kinds of evidence are kept apart in this volume. First, the author's confirmed work in hotels and in last-mile delivery gives realistic settings: laundries, kitchens, cold rooms, sorter halls, docks and vans. It provides no figures of any employer. Second, the evidence comes from reviews and global estimates, cohort studies, field and laboratory experiments, accident and disease statistics, and the rules of the European Union, Germany and Britain. Several studies are small, and the volume says so; the rules are summarised, not reproduced, and are not legal advice. Third, every scene, protocol and card is editorial: a proposal to test locally, alongside the legal risk assessment, not instead of it.",
          "Në këtë vëllim mbahen të ndara tri lloje provash. E para, puna e konfirmuar e autorit në hotele dhe në miljen e fundit jep mjedise të besueshme: lavanderi, kuzhina, dhoma frigoriferike, salla sortimi, rampa dhe furgonë. Nuk jep shifra të asnjë punëdhënësi. E dyta, provat vijnë nga rishikime dhe vlerësime globale, studime kohorte, eksperimente në terren dhe në laborator, statistika aksidentesh dhe sëmundjesh, dhe rregullat e Bashkimit Evropian, Gjermanisë dhe Britanisë. Disa studime janë të vogla, dhe vëllimi e thotë; rregullat përmblidhen, nuk riprodhohen, dhe nuk janë këshillë ligjore. E treta, çdo skenë, protokoll dhe kartë është e redaksisë: propozim për provë vendore, krahas vlerësimit ligjor të rrezikut, jo në vend të tij.",
          "In diesem Band werden drei Arten von Belegen getrennt. Erstens liefert die bestätigte Arbeit des Autors in Hotels und in der letzten Meile realistische Umfelder: Wäschereien, Küchen, Kühlräume, Sorterhallen, Rampen und Transporter. Sie liefert keine Zahlen eines Arbeitgebers. Zweitens stammen die Belege aus Übersichten und globalen Schätzungen, Kohortenstudien, Feld- und Laborexperimenten, Unfall- und Krankheitsstatistiken sowie den Regeln der Europäischen Union, Deutschlands und Großbritanniens. Mehrere Studien sind klein, und der Band sagt es; die Regeln werden zusammengefasst, nicht wiedergegeben, und sind keine Rechtsberatung. Drittens ist jede Szene, jedes Protokoll und jede Karte redaktionell: ein Vorschlag zur lokalen Erprobung, neben der gesetzlichen Gefährdungsbeurteilung, nicht an ihrer Stelle.") },
        { type: "cards", cols: 3, items: [
          { h: x("Fact · career context", "Fakt · sfondi i punës", "Fakt · beruflicher Hintergrund"), p: x("Hotel laundry and kitchen; depots, docks and vans.", "Lavanderia dhe kuzhina e hotelit; depo, rampa dhe furgonë.", "Hotelwäscherei und Küche; Depots, Rampen und Transporter.") },
          { h: x("Research · work environment", "Kërkim · mjedisi i punës", "Forschung · Arbeitsumgebung"), p: x("What heat, cold, noise, light and vibration do to people.", "Çfarë u bëjnë njerëzve nxehtësia, të ftohtit, zhurma, drita dhe dridhjet.", "Was Hitze, Kälte, Lärm, Licht und Vibration mit Menschen machen.") },
          { h: x("Proposal · field design", "Propozim · dizajn në terren", "Vorschlag · Feldgestaltung"), p: x("Measure where the work is; change the source first.", "Mat aty ku është puna; ndrysho së pari burimin.", "Messen, wo die Arbeit ist; zuerst die Quelle ändern.") },
        ] },
        { type: "callout", reading: true, text: x(
          "The room is part of the job description, even if nobody wrote it down.",
          "Dhoma është pjesë e përshkrimit të punës, edhe nëse askush nuk e shkroi.",
          "Der Raum gehört zur Stellenbeschreibung, auch wenn ihn niemand hineingeschrieben hat.") },
      ],
      note: x(
        "Research orientation: ILO (2024); Basner et al. (2014); HSE L140 (2019). No employer data are used.",
        "Orientimi i kërkimit: ILO (2024); Basner et al. (2014); HSE L140 (2019). Nuk përdoren të dhëna të ndonjë punëdhënësi.",
        "Forschungsorientierung: ILO (2024); Basner et al. (2014); HSE L140 (2019). Es werden keine Arbeitgeberdaten verwendet."),
      source: ["heat-ilo-2024", "noise-basner-2014", "vibration-hse-l140-2019"],
    },
    {
      id: "ch-i", type: "chapter", numeral: "I",
      title: x("The hot day that is not a heatwave", "Dita e nxehtë që nuk është valë të nxehti", "Der heiße Tag ohne Hitzewelle"),
      pages: [
        {
          id: "i-scene", layer: "scene", more: "whose-twenty-minutes",
          title: [x("An ordinary", "Një pasdite", "Ein gewöhnlicher"), x("July afternoon", "e zakonshme korriku", "Julinachmittag")],
          lead: x(
            "There was no heat warning that day. In the laundry, by the ironer, it was the hottest room in the building.",
            "Atë ditë nuk kishte paralajmërim për nxehtësi. Në lavanderi, pranë makinës së hekurosjes, ishte dhoma më e nxehtë e ndërtesës.",
            "An diesem Tag gab es keine Hitzewarnung. In der Wäscherei, an der Mangel, war es der heißeste Raum im Haus."),
          blocks: [
            { type: "flag", text: x("Composite hotel scene, hypothetical, not a documented case", "Skenë e përbërë hoteli, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Hotelszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "It is a warm July day, nothing unusual. In a hotel's basement laundry the dryers and the ironer run from early morning; the windows do not open and the extractor was due for service in spring. A new member of staff started on Monday and is on the ironer for the full shift, because the house is full. In the afternoon she feels dizzy and sits down on a laundry cart. A colleague brings water from the staff room upstairs. The housekeeping manager hears about it in the evening and is surprised: the heat plan of the hotel starts with an official heat warning, and there was none. Nobody had measured the laundry. Nobody had thought about the new starter's first week.",
              "Është një ditë e ngrohtë korriku, asgjë e pazakontë. Në lavanderinë në bodrum të një hoteli, tharëset dhe makina e hekurosjes punojnë që herët në mëngjes; dritaret nuk hapen dhe aspiratori duhej servisuar në pranverë. Një punonjëse e re filloi të hënën dhe është te makina e hekurosjes gjithë turnin, sepse hoteli është plot. Pasdite i merren mendtë dhe ulet mbi një karrocë rrobash. Një koleg i sjell ujë nga dhoma e stafit sipër. Drejtuesja e housekeeping-ut e mëson në mbrëmje dhe habitet: plani i nxehtësisë i hotelit fillon me një paralajmërim zyrtar për nxehtësi, dhe nuk kishte asnjë. Askush nuk e kishte matur lavanderinë. Askush nuk kishte menduar për javën e parë të punonjëses së re.",
              "Es ist ein warmer Julitag, nichts Ungewöhnliches. In der Kellerwäscherei eines Hotels laufen Trockner und Mangel seit dem frühen Morgen; die Fenster lassen sich nicht öffnen, und die Abluft hätte im Frühjahr gewartet werden sollen. Eine neue Mitarbeiterin hat am Montag angefangen und steht die ganze Schicht an der Mangel, weil das Haus voll ist. Am Nachmittag wird ihr schwindlig, und sie setzt sich auf einen Wäschewagen. Ein Kollege holt Wasser aus dem Personalraum oben. Die Hausdamenleitung erfährt es am Abend und ist überrascht: Der Hitzeplan des Hotels beginnt mit einer amtlichen Hitzewarnung, und es gab keine. Niemand hatte die Wäscherei gemessen. Niemand hatte an die erste Woche der Neuen gedacht.") },
            { type: "callout", reading: true, text: x(
              "The weather report describes the city. The laundry has its own climate.",
              "Parashikimi i motit përshkruan qytetin. Lavanderia ka klimën e vet.",
              "Der Wetterbericht beschreibt die Stadt. Die Wäscherei hat ihr eigenes Klima.") },
          ],
          note: x(
            "Constructed illustration; the author's hotel work gives the setting, not the figures. The essay named below is about where a clock starts and who waits outside it.",
            "Ilustrim i ndërtuar; puna e autorit në hotele jep mjedisin, jo shifrat. Eseja e përmendur më poshtë flet për ku fillon një orë dhe kush pret jashtë saj.",
            "Konstruierte Illustration; die Hotelarbeit des Autors liefert das Umfeld, nicht die Zahlen. Der unten genannte Essay handelt davon, wo eine Uhr beginnt und wer außerhalb wartet."),
        },
        {
          id: "i-concept", layer: "concept",
          title: [x("Most heat", "Shumica e nxehtësisë", "Die meiste Hitze"), x("is ordinary heat", "është nxehtësi e zakonshme", "ist gewöhnliche Hitze")],
          lead: x(
            "The ILO's global review finds that most exposure to excessive heat, and most of the injuries linked to it, happen outside heatwaves.",
            "Rishikimi global i ILO-s gjen se shumica e ekspozimit ndaj nxehtësisë së tepërt, dhe shumica e lëndimeve të lidhura me të, ndodhin jashtë valëve të nxehtit.",
            "Die globale Übersicht der ILO findet, dass der Großteil der Belastung durch übermäßige Hitze und der damit verbundenen Unfälle außerhalb von Hitzewellen geschieht."),
          blocks: [
            { type: "p", text: x(
              "The ILO (2024) cites its own earlier estimate that at least 2.41 billion workers, 71 per cent of the working population, are exposed to excessive heat, with 22.85 million injuries and 18,970 deaths a year. For 2020 it estimates that nine in ten exposures, and eight in ten heat-related injuries, occurred outside heatwaves. A meta-analysis it reports found injury risk rising by about 1 per cent for each degree above reference temperatures, and by 17.4 per cent during heatwaves. Europe and Central Asia had the lowest share of exposed workers, but the largest increase since 2000; the ILO suggests that people in mild climates are less acclimatised.",
              "ILO (2024) citon vlerësimin e vet të mëparshëm se të paktën 2,41 miliardë punonjës, 71 për qind e popullsisë që punon, janë të ekspozuar ndaj nxehtësisë së tepërt, me 22,85 milionë lëndime dhe 18.970 vdekje në vit. Për 2020-ën vlerëson se nëntë në dhjetë ekspozime, dhe tetë në dhjetë lëndime të lidhura me nxehtësinë, ndodhën jashtë valëve të nxehtit. Një meta-analizë që raporton gjeti se rreziku i lëndimit rritet rreth 1 për qind për çdo gradë mbi temperaturat e referencës, dhe 17,4 për qind gjatë valëve të nxehtit. Evropa dhe Azia Qendrore kishin pjesën më të ulët të punonjësve të ekspozuar, por rritjen më të madhe që nga 2000; ILO sugjeron se njerëzit në klima të buta janë më pak të përshtatur.",
              "Die ILO (2024) zitiert ihre frühere Schätzung, dass mindestens 2,41 Milliarden Beschäftigte, 71 Prozent der Erwerbsbevölkerung, übermäßiger Hitze ausgesetzt sind, mit 22,85 Millionen Unfällen und 18.970 Todesfällen im Jahr. Für 2020 schätzt sie, dass neun von zehn Belastungen und acht von zehn hitzebedingten Unfällen außerhalb von Hitzewellen auftraten. Eine von ihr berichtete Metaanalyse fand, dass das Unfallrisiko um etwa 1 Prozent je Grad über der Referenztemperatur steigt und um 17,4 Prozent bei Hitzewellen. Europa und Zentralasien hatten den geringsten Anteil belasteter Beschäftigter, aber den größten Anstieg seit 2000; die ILO vermutet, dass Menschen in milden Klimazonen weniger akklimatisiert sind.") },
            { type: "hbars", max: 100, label: x("Workers exposed to excessive heat, per cent of the working population, by region, 2020, ILO (2024), table 4", "Punonjës të ekspozuar ndaj nxehtësisë së tepërt, në përqind të popullsisë që punon, sipas rajonit, 2020, ILO (2024), tabela 4", "Übermäßiger Hitze ausgesetzte Beschäftigte, in Prozent der Erwerbsbevölkerung, nach Region, 2020, ILO (2024), Tabelle 4"), items: [
              { k: x("Africa", "Afrika", "Afrika"), v: 92.9, n: x("92.9", "92,9", "92,9") },
              { k: x("Arab States", "Shtetet Arabe", "Arabische Staaten"), v: 83.6, n: x("83.6", "83,6", "83,6") },
              { k: x("Asia and the Pacific", "Azia dhe Paqësori", "Asien und Pazifik"), v: 74.7, n: x("74.7", "74,7", "74,7") },
              { k: x("World", "Bota", "Welt"), v: 71.0, n: x("71.0", "71,0", "71,0") },
              { k: x("Americas", "Amerikat", "Amerika"), v: 70.0, n: x("70.0", "70,0", "70,0") },
              { k: x("Europe and Central Asia", "Evropa dhe Azia Qendrore", "Europa und Zentralasien"), v: 29.0, n: x("29.0", "29,0", "29,0"), alert: true },
            ] },
          ],
          note: x(
            "ILO (2024), Heat at work, executive summary, chapter 2 and table 4, read in full for the Management Review No. 84. The 2.41 billion figure comes from an earlier ILO report, and the meta-analysis (Fatima et al., 2021) is reported by the ILO; neither was read directly.",
            "ILO (2024), Heat at work, përmbledhja ekzekutive, kapitulli 2 dhe tabela 4, lexuar i plotë për Management Review nr. 84. Shifra 2,41 miliardë vjen nga një raport i mëparshëm i ILO-s, dhe meta-analiza (Fatima et al., 2021) raportohet nga ILO; asnjëra nuk u lexua drejtpërdrejt.",
            "ILO (2024), Heat at work, Zusammenfassung, Kapitel 2 und Tabelle 4, für die Management Review Nr. 84 vollständig gelesen. Die Zahl von 2,41 Milliarden stammt aus einem früheren ILO-Bericht, die Metaanalyse (Fatima et al., 2021) wird von der ILO berichtet; beide wurden nicht direkt gelesen."),
          source: ["heat-ilo-2024"],
        },
        {
          id: "i-protocol", layer: "protocol",
          title: [x("The first week", "Java e parë", "Die erste Woche"), x("and the thermometer", "dhe termometri", "und das Thermometer")],
          lead: x(
            "Two things a heat plan often misses: the new starter's body, and the temperature of the hottest room.",
            "Dy gjëra që një plan nxehtësie shpesh i harron: trupi i punonjësit të ri, dhe temperatura e dhomës më të nxehtë.",
            "Zwei Dinge, die ein Hitzeplan oft vergisst: den Körper der neuen Kraft und die Temperatur des heißesten Raums."),
          blocks: [
            { type: "steps", items: [
              { h: x("Ramp up the newcomer", "Ngrije gradualisht të riun", "Neue langsam steigern"), p: x("EU-OSHA: full acclimatisation takes six to seven days; new workers no more than 20 per cent of the usual time in the heat on day one, plus 20 per cent each day.", "EU-OSHA: përshtatja e plotë zgjat gjashtë deri shtatë ditë; punonjësit e rinj jo më shumë se 20 për qind të kohës së zakonshme në nxehtësi ditën e parë, plus 20 për qind çdo ditë.", "EU-OSHA: Vollständige Akklimatisierung dauert sechs bis sieben Tage; Neue am ersten Tag höchstens 20 Prozent der üblichen Zeit in der Hitze, dann je Tag 20 Prozent mehr.") },
              { h: x("Watch after a long weekend", "Kujdes pas një fundjave të gjatë", "Nach langem Wochenende achtgeben"), p: x("heat tolerance drops even after a few days away.", "toleranca ndaj nxehtësisë bie edhe pas pak ditësh larg.", "die Hitzetoleranz sinkt schon nach wenigen freien Tagen.") },
              { h: x("Measure the hottest room", "Mat dhomën më të nxehtë", "Den heißesten Raum messen"), p: x("ASR A3.5: above 26 °C additional measures should be taken, above 30 °C they must; above 35 °C, without special measures, the room is not suitable for work.", "ASR A3.5: mbi 26 °C duhet të merren masa shtesë, mbi 30 °C janë të detyrueshme; mbi 35 °C, pa masa të veçanta, dhoma nuk është e përshtatshme për punë.", "ASR A3.5: über 26 °C sollen zusätzliche Maßnahmen ergriffen werden, über 30 °C müssen sie; über 35 °C ist der Raum ohne besondere Maßnahmen nicht als Arbeitsraum geeignet.") },
              { h: x("Water and a buddy", "Ujë dhe një shok", "Wasser und ein Buddy"), p: x("cool drinking water close by; nobody alone in the hottest task, because people rarely notice their own heat stress.", "ujë i freskët pranë; askush vetëm në detyrën më të nxehtë, sepse njerëzit rrallë i vënë re shenjat e veta të stresit nga nxehtësia.", "kühles Trinkwasser in der Nähe; niemand allein bei der heißesten Tätigkeit, weil Menschen eigene Hitzezeichen selten bemerken.") },
            ] },
          ],
          note: x(
            "EU-OSHA (2023), Heat at work, pages 5, 8 and 17; ASR A3.5, points 4.2 and 4.4; both read in full for the Management Review No. 84. A summary, not legal advice; the steps are an editorial selection.",
            "EU-OSHA (2023), Heat at work, faqet 5, 8 dhe 17; ASR A3.5, pikat 4.2 dhe 4.4; të dyja lexuar të plota për Management Review nr. 84. Përmbledhje, jo këshillë ligjore; hapat janë përzgjedhje e redaksisë.",
            "EU-OSHA (2023), Heat at work, Seiten 5, 8 und 17; ASR A3.5, Punkte 4.2 und 4.4; beide für die Management Review Nr. 84 vollständig gelesen. Eine Zusammenfassung, keine Rechtsberatung; die Schritte sind eine redaktionelle Auswahl."),
          source: ["heat-euosha-2023", "heat-asr-a35"],
        },
      ],
    },
    {
      id: "ch-ii", type: "chapter", numeral: "II",
      title: x("The cold store", "Dhoma frigoriferike", "Das Kühlhaus"),
      pages: [
        {
          id: "ii-scene", layer: "scene", more: "can-i-pop-out-for-bread",
          title: [x("The last hour", "Ora e fundit", "Die letzte Stunde"), x("at minus twenty", "në minus njëzet", "bei minus zwanzig")],
          lead: x(
            "Nobody complained about the cold. The picker who had stopped feeling her fingers did not mention it either.",
            "Askush nuk u ankua për të ftohtin. As punonjësja që kishte pushuar së ndieri gishtat nuk e përmendi.",
            "Niemand beklagte sich über die Kälte. Auch die Kommissioniererin, die ihre Finger nicht mehr spürte, sagte nichts."),
          blocks: [
            { type: "flag", text: x("Composite depot scene, hypothetical, not a documented case", "Skenë e përbërë depoje, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Depotszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A depot that supplies supermarkets has a freezer at minus twenty and a chilled area at plus four. Before a holiday the volume doubles, and the evening shift picks frozen goods for three hours longer than usual, with short breaks taken by the door because the break room is across the yard. The gloves are thin enough to read the scanner. Towards the end of the shift two cartons fall, a picker slips on ice by the rack, and a team leader notices that the pickers have become slow and quiet. Nobody says they are cold: the job is the freezer, and complaining about the cold sounds like complaining about the job. The next morning the pick rate for the evening is the lowest of the month, and the report explains it with \"holiday volume\".",
              "Një depo që furnizon supermarkete ka një frigorifer në minus njëzet dhe një zonë të freskët në plus katër. Para një feste vëllimi dyfishohet, dhe turni i mbrëmjes mbledh mallra të ngrira tri orë më gjatë se zakonisht, me pushime të shkurtra pranë derës sepse dhoma e pushimit është në anën tjetër të oborrit. Dorezat janë aq të holla sa të lexohet skaneri. Nga fundi i turnit bien dy kuti, një punonjës rrëshqet në akull pranë raftit, dhe një drejtues ekipi vë re se mbledhësit janë bërë të ngadaltë dhe të heshtur. Askush nuk thotë se ka ftohtë: puna është frigoriferi, dhe ankesa për të ftohtin tingëllon si ankesë për punën. Mëngjesin tjetër ritmi i mbledhjes për mbrëmjen është më i ulëti i muajit, dhe raporti e shpjegon me \"vëllimin e festës\".",
              "Ein Depot, das Supermärkte beliefert, hat ein Tiefkühllager bei minus zwanzig und einen Kühlbereich bei plus vier. Vor einem Feiertag verdoppelt sich die Menge, und die Spätschicht kommissioniert drei Stunden länger als sonst Tiefkühlware, mit kurzen Pausen an der Tür, weil der Pausenraum auf der anderen Hofseite liegt. Die Handschuhe sind dünn genug, um den Scanner zu bedienen. Gegen Schichtende fallen zwei Kartons, jemand rutscht am Regal auf Eis aus, und eine Teamleitung bemerkt, dass die Kommissionierer langsam und still geworden sind. Niemand sagt, dass ihm kalt ist: Die Arbeit ist das Tiefkühllager, und über Kälte zu klagen klingt wie über die Arbeit zu klagen. Am nächsten Morgen ist die Pickrate des Abends die niedrigste des Monats, und der Bericht erklärt sie mit „Feiertagsmenge“.") },
            { type: "callout", reading: true, text: x(
              "The pick rate fell for a reason the report did not have a column for.",
              "Ritmi i mbledhjes ra për një arsye që raporti nuk e kishte në asnjë kolonë.",
              "Die Pickrate fiel aus einem Grund, für den der Bericht keine Spalte hatte.") },
          ],
          note: x(
            "Constructed illustration; the author's work in last-mile delivery gives the setting, not the figures. The essay named below is about the small requests a shift does not make room for.",
            "Ilustrim i ndërtuar; puna e autorit në miljen e fundit jep mjedisin, jo shifrat. Eseja e përmendur më poshtë flet për kërkesat e vogla për të cilat turni nuk lë vend.",
            "Konstruierte Illustration; die Arbeit des Autors in der letzten Meile liefert das Umfeld, nicht die Zahlen. Der unten genannte Essay handelt von den kleinen Bitten, für die eine Schicht keinen Platz lässt."),
        },
        {
          id: "ii-concept", layer: "concept",
          title: [x("What cold does", "Çfarë i bën të ftohtit", "Was Kälte"), x("to a worker", "punonjësit", "mit Beschäftigten macht")],
          lead: x(
            "A review of cold work describes the effects as gradual: first the hands and the attention, then the body.",
            "Një rishikim i punës në të ftohtë i përshkruan efektet si graduale: së pari duart dhe vëmendja, pastaj trupi.",
            "Eine Übersicht zur Kältearbeit beschreibt die Wirkungen als schleichend: zuerst Hände und Aufmerksamkeit, dann der Körper."),
          blocks: [
            { type: "p", text: x(
              "Mäkinen and Hassi (2009) treat work as cold from about plus 10 °C. Skin touching metal at minus 15 °C or below can freeze within two or three seconds. Protective clothing has a cost: energy use rises by about 3 per cent per kilogram of clothing and about 4 per cent per layer, and a fall of one degree in core temperature already impairs performance. In a comparison they cite, back symptoms were more likely among workers at minus 20 °C (odds ratio 4.8, 64 against 58 workers). Injuries rose below minus 12 °C when the wind was above 4.5 metres per second, in a series of 657 claims. The review recommends planning breaks, warm rooms and clothing before work starts, not after complaints.",
              "Mäkinen dhe Hassi (2009) e trajtojnë punën si të ftohtë që nga rreth plus 10 °C. Lëkura që prek metal në minus 15 °C ose më poshtë mund të ngrijë brenda dy ose tre sekondave. Veshja mbrojtëse ka kosto: përdorimi i energjisë rritet rreth 3 për qind për çdo kilogram veshjeje dhe rreth 4 për qind për çdo shtresë, dhe një rënie prej një gradë në temperaturën e brendshme e dëmton tashmë performancën. Në një krahasim që citojnë, simptomat e shpinës ishin më të mundshme te punonjësit në minus 20 °C (raport shansesh 4,8; 64 kundrejt 58 punonjësve). Lëndimet u rritën nën minus 12 °C kur era ishte mbi 4,5 metra në sekondë, në një seri prej 657 dëmshpërblimesh. Rishikimi rekomandon që pushimet, dhomat e ngrohta dhe veshja të planifikohen para se të fillojë puna, jo pas ankesave.",
              "Mäkinen und Hassi (2009) behandeln Arbeit ab etwa plus 10 °C als Kältearbeit. Haut, die bei minus 15 °C oder darunter Metall berührt, kann innerhalb von zwei bis drei Sekunden anfrieren. Schutzkleidung hat ihren Preis: Der Energieverbrauch steigt um etwa 3 Prozent je Kilogramm Kleidung und um etwa 4 Prozent je Lage, und schon ein Grad weniger Kerntemperatur beeinträchtigt die Leistung. In einem von ihnen zitierten Vergleich waren Rückenbeschwerden bei Beschäftigten bei minus 20 °C wahrscheinlicher (Odds Ratio 4,8; 64 gegenüber 58 Beschäftigten). Unfälle nahmen unter minus 12 °C zu, wenn der Wind über 4,5 Meter pro Sekunde lag, in einer Reihe von 657 Meldungen. Die Übersicht empfiehlt, Pausen, warme Räume und Kleidung vor Arbeitsbeginn zu planen, nicht nach Beschwerden.") },
            { type: "stats", cols: 3, items: [
              { n: x("2–3 s", "2–3 s", "2–3 s"), t: x("for skin to freeze on metal at minus 15 °C or below", "që lëkura të ngrijë mbi metal në minus 15 °C ose më poshtë", "bis Haut an Metall bei minus 15 °C oder darunter anfriert"), by: x("Mäkinen & Hassi 2009", "Mäkinen & Hassi 2009", "Mäkinen & Hassi 2009") },
              { n: x("+4%", "+4%", "+4 %"), t: x("energy use for each extra layer of clothing", "përdorim energjie për çdo shtresë shtesë veshjeje", "Energieverbrauch je zusätzlicher Kleidungslage"), by: x("Mäkinen & Hassi 2009", "Mäkinen & Hassi 2009", "Mäkinen & Hassi 2009") },
              { n: x("657", "657", "657"), t: x("injury claims in the series where risk rose below minus 12 °C with wind", "dëmshpërblime lëndimi në serinë ku rreziku u rrit nën minus 12 °C me erë", "Unfallmeldungen in der Reihe, in der das Risiko unter minus 12 °C mit Wind stieg"), by: x("Mäkinen & Hassi 2009", "Mäkinen & Hassi 2009", "Mäkinen & Hassi 2009") },
            ] },
          ],
          note: x(
            "Mäkinen & Hassi (2009), a review read in full for the Management Review No. 165. The comparison at minus 20 °C and the 657 claims come from studies the review cites; they were not read directly.",
            "Mäkinen & Hassi (2009), rishikim i lexuar i plotë për Management Review nr. 165. Krahasimi në minus 20 °C dhe 657 dëmshpërblimet vijnë nga studime që rishikimi citon; nuk u lexuan drejtpërdrejt.",
            "Mäkinen & Hassi (2009), eine für die Management Review Nr. 165 vollständig gelesene Übersicht. Der Vergleich bei minus 20 °C und die 657 Meldungen stammen aus Studien, die die Übersicht zitiert; sie wurden nicht direkt gelesen."),
          source: ["cold-makinen-2009"],
        },
        {
          id: "ii-evidence", layer: "concept",
          title: [x("Feeling cold", "Të ndiesh ftohtë", "Sich kalt fühlen"), x("is not a detail", "nuk është detaj", "ist kein Detail")],
          lead: x(
            "In a Norwegian cohort, what mattered for pain was not only the cold, but how often workers felt cold in it.",
            "Në një kohortë norvegjeze, për dhimbjen nuk kishte rëndësi vetëm i ftohti, por sa shpesh punonjësit ndiheshin ftohtë në të.",
            "In einer norwegischen Kohorte zählte für Schmerzen nicht nur die Kälte, sondern wie oft die Beschäftigten darin froren."),
          blocks: [
            { type: "p", text: x(
              "Farbu et al. (2019) studied 6,533 workers; 779 worked in the cold at least a quarter of the time. Among them, 92 never felt cold, 635 sometimes and 52 often. Compared with those who never felt cold, the odds of pain in three or more body sites were 1.57 times higher for those who sometimes felt cold and 3.90 times higher for those who often did. Neck pain rose from 13 to 35 per cent across the same groups. A follow-up of 2,347 workers (Farbu et al., 2021) found a higher rate of later pain among those exposed to cold, an incidence rate ratio of 1.15. Both are observational: they show association, not proof that cold causes the pain.",
              "Farbu et al. (2019) studiuan 6.533 punonjës; 779 punonin në të ftohtë të paktën një të katërtën e kohës. Prej tyre, 92 nuk ndiheshin kurrë ftohtë, 635 ndonjëherë dhe 52 shpesh. Krahasuar me ata që nuk ndiheshin kurrë ftohtë, shanset për dhimbje në tre ose më shumë pjesë të trupit ishin 1,57 herë më të larta për ata që ndonjëherë ndiheshin ftohtë dhe 3,90 herë më të larta për ata që ndiheshin shpesh. Dhimbja e qafës u rrit nga 13 në 35 për qind në të njëjtat grupe. Një ndjekje e 2.347 punonjësve (Farbu et al., 2021) gjeti një shkallë më të lartë dhimbjeje të mëvonshme te të ekspozuarit ndaj të ftohtit, me raport shkallësh incidence 1,15. Të dyja janë vëzhgimore: tregojnë lidhje, jo provë se i ftohti e shkakton dhimbjen.",
              "Farbu et al. (2019) untersuchten 6.533 Beschäftigte; 779 arbeiteten mindestens ein Viertel der Zeit in der Kälte. Davon froren 92 nie, 635 manchmal und 52 oft. Verglichen mit denen, die nie froren, lagen die Odds für Schmerzen an drei oder mehr Körperstellen bei manchmal Frierenden 1,57-fach und bei oft Frierenden 3,90-fach höher. Nackenschmerzen stiegen über dieselben Gruppen von 13 auf 35 Prozent. Eine Nachbeobachtung von 2.347 Beschäftigten (Farbu et al., 2021) fand bei Kälteexponierten eine höhere Rate späterer Schmerzen, mit einem Inzidenzratenverhältnis von 1,15. Beide Studien sind Beobachtungsstudien: Sie zeigen Zusammenhänge, keinen Beweis, dass Kälte die Schmerzen verursacht.") },
            { type: "callout", reading: true, text: x(
              "\"Often feel cold\" is a measurement. It belongs in the risk assessment, not in the complaints box.",
              "\"Ndihem shpesh ftohtë\" është matje. I përket vlerësimit të rrezikut, jo kutisë së ankesave.",
              "„Friere oft“ ist ein Messwert. Er gehört in die Gefährdungsbeurteilung, nicht in den Beschwerdekasten.") },
          ],
          note: x(
            "Farbu et al. (2019), the Tromsø study, and Farbu et al. (2021), both read for the Management Review No. 165. The cohort is from northern Norway, mostly outdoor and fish-industry work, not cold stores.",
            "Farbu et al. (2019), studimi i Tromsø-s, dhe Farbu et al. (2021), të dyja lexuar për Management Review nr. 165. Kohorta është nga veriu i Norvegjisë, kryesisht punë jashtë dhe në industrinë e peshkut, jo dhoma frigoriferike.",
            "Farbu et al. (2019), die Tromsø-Studie, und Farbu et al. (2021), beide für die Management Review Nr. 165 gelesen. Die Kohorte stammt aus Nordnorwegen, überwiegend Arbeit im Freien und in der Fischindustrie, nicht in Kühlhäusern."),
          source: ["cold-farbu-2019", "cold-farbu-2021"],
        },
        {
          id: "ii-chart", layer: "concept",
          title: [x("Pain rises", "Dhimbja rritet", "Der Schmerz steigt"), x("with feeling cold", "me ndjesinë e të ftohtit", "mit dem Frieren")],
          lead: x(
            "Share of workers with pain in three or more body sites, by exposure to cold and by how often they felt cold.",
            "Pjesa e punonjësve me dhimbje në tre ose më shumë pjesë të trupit, sipas ekspozimit ndaj të ftohtit dhe sa shpesh ndiheshin ftohtë.",
            "Anteil der Beschäftigten mit Schmerzen an drei oder mehr Körperstellen, nach Kälteexposition und Häufigkeit des Frierens."),
          blocks: [
            { type: "columns", max: 50, height: 130, source: ["cold-farbu-2019"],
              label: x("Pain in three or more sites, per cent, Farbu et al. (2019); group sizes in brackets", "Dhimbje në tre ose më shumë pjesë, në përqind, Farbu et al. (2019); madhësia e grupit në kllapa", "Schmerzen an drei oder mehr Stellen, in Prozent, Farbu et al. (2019); Gruppengröße in Klammern"),
              items: [
                { k: x("Cold under 25% of time (5,754)", "Të ftohtë nën 25% të kohës (5.754)", "Kälte unter 25 % der Zeit (5.754)"), v: 16, n: "16" },
                { k: x("In cold, never feel cold (92)", "Në të ftohtë, kurrë ftohtë (92)", "In Kälte, nie frierend (92)"), v: 8, n: "8" },
                { k: x("In cold, sometimes (635)", "Në të ftohtë, ndonjëherë (635)", "In Kälte, manchmal (635)"), v: 20, n: "20" },
                { k: x("In cold, often (52)", "Në të ftohtë, shpesh (52)", "In Kälte, oft (52)"), v: 40, n: "40", alert: true },
              ] },
            { type: "p", text: x(
              "The group that often felt cold is small, 52 people, so its share is uncertain; the direction across the groups is the point. Workers in the cold who never felt cold had less pain than the reference group, which suggests that good clothing, short exposures or simple selection matter. A manager cannot measure how cold each person feels, but can ask, and can change the conditions that make people feel cold.",
              "Grupi që ndihej shpesh ftohtë është i vogël, 52 veta, ndaj pjesa e tij është e pasigurt; drejtimi nëpër grupe është ajo që ka rëndësi. Punonjësit në të ftohtë që nuk ndiheshin kurrë ftohtë kishin më pak dhimbje se grupi i referencës, gjë që sugjeron se ndikojnë veshja e mirë, ekspozimet e shkurtra ose thjesht përzgjedhja. Një drejtues nuk mund ta masë sa ftohtë ndihet secili, por mund të pyesë, dhe mund të ndryshojë kushtet që i bëjnë njerëzit të ndihen ftohtë.",
              "Die Gruppe, die oft fror, ist klein, 52 Personen, ihr Anteil ist also unsicher; entscheidend ist die Richtung über die Gruppen. Beschäftigte in der Kälte, die nie froren, hatten weniger Schmerzen als die Vergleichsgruppe, was nahelegt, dass gute Kleidung, kurze Expositionen oder schlicht Selektion eine Rolle spielen. Eine Führungskraft kann nicht messen, wie kalt jedem ist, aber sie kann fragen und die Bedingungen ändern, unter denen Menschen frieren.") },
          ],
          note: x(
            "Farbu et al. (2019), read for the Management Review No. 165. Shares are rounded as in the review's fact table.",
            "Farbu et al. (2019), lexuar për Management Review nr. 165. Pjesët janë rrumbullakuar si në tabelën e fakteve të numrit.",
            "Farbu et al. (2019), für die Management Review Nr. 165 gelesen. Die Anteile sind wie in der Faktentabelle der Ausgabe gerundet."),
          source: ["cold-farbu-2019"],
        },
        {
          id: "ii-protocol", layer: "protocol",
          title: [x("Warm-up breaks,", "Pushime për t'u ngrohur,", "Aufwärmpausen,"), x("planned in advance", "të planifikuara më parë", "im Voraus geplant")],
          lead: x(
            "Cold work needs a plan made before the long shift, not a kind word after it.",
            "Puna në të ftohtë kërkon një plan të bërë para turnit të gjatë, jo një fjalë të mirë pas tij.",
            "Kältearbeit braucht einen Plan vor der langen Schicht, kein freundliches Wort danach."),
          blocks: [
            { type: "steps", items: [
              { h: x("Know your thresholds", "Njih pragjet", "Die Schwellen kennen"), p: x("the DGUV treats work below plus 15 °C as cold work, below plus 12 °C for heavy work; from minus 25 °C occupational medical check-ups are mandatory.", "DGUV e trajton punën nën plus 15 °C si punë në të ftohtë, nën plus 12 °C për punë të rëndë; nga minus 25 °C kontrollet e mjekësisë së punës janë të detyrueshme.", "die DGUV behandelt Arbeit unter plus 15 °C als Kältearbeit, bei schwerer Arbeit unter plus 12 °C; ab minus 25 °C ist arbeitsmedizinische Vorsorge Pflicht.") },
              { h: x("A warm room close by", "Një dhomë e ngrohtë pranë", "Ein warmer Raum in der Nähe"), p: x("warm-up breaks need a heated room near the cold area, not across the yard; ASR A3.5 sets 21 °C for break rooms. Cold stores themselves fall outside its minimums.", "pushimet për t'u ngrohur kërkojnë një dhomë të ngrohtë pranë zonës së ftohtë, jo në anën tjetër të oborrit; ASR A3.5 vendos 21 °C për dhomat e pushimit. Vetë dhomat frigoriferike janë jashtë minimumeve të saj.", "Aufwärmpausen brauchen einen beheizten Raum nahe dem Kältebereich, nicht auf der anderen Hofseite; die ASR A3.5 setzt 21 °C für Pausenräume. Kühlhäuser selbst fallen nicht unter ihre Mindestwerte.") },
              { h: x("Extra hours, extra breaks", "Orë shtesë, pushime shtesë", "Mehr Stunden, mehr Pausen"), p: x("when the freezer shift gets longer, add warm-up breaks to the plan before the shift starts.", "kur turni në frigorifer zgjatet, shto pushime për t'u ngrohur në plan para se të fillojë turni.", "wird die Tiefkühlschicht länger, Aufwärmpausen schon vor Schichtbeginn einplanen.") },
              { h: x("Ask the cold question", "Bëj pyetjen e të ftohtit", "Die Kältefrage stellen"), p: x("at the end of each cold shift: who felt cold often? Count the answers, not the names.", "në fund të çdo turni në të ftohtë: kush u ndie shpesh ftohtë? Numëro përgjigjet, jo emrat.", "am Ende jeder Kälteschicht: Wer hat oft gefroren? Die Antworten zählen, nicht die Namen.") },
            ] },
          ],
          note: x(
            "DGUV FAQ on cold work (with DIN 33403-5) and ASR A3.5, read for the Management Review Nos. 165 and 84. A summary, not legal advice; the last two steps are editorial proposals.",
            "DGUV, pyetjet e shpeshta për punën në të ftohtë (me DIN 33403-5) dhe ASR A3.5, lexuar për Management Review nr. 165 dhe 84. Përmbledhje, jo këshillë ligjore; dy hapat e fundit janë propozime të redaksisë.",
            "DGUV-FAQ zur Kältearbeit (mit DIN 33403-5) und ASR A3.5, für die Management Review Nr. 165 und 84 gelesen. Eine Zusammenfassung, keine Rechtsberatung; die letzten beiden Schritte sind redaktionelle Vorschläge."),
          source: ["cold-dguv-faq", "heat-asr-a35"],
        },
      ],
    },
    {
      id: "ch-iii", type: "chapter", numeral: "III",
      title: x("The noise nobody hears any more", "Zhurma që askush nuk e dëgjon më", "Der Lärm, den niemand mehr hört"),
      pages: [
        {
          id: "iii-scene", layer: "scene", more: "do-i-have-to-explain-it-again",
          title: [x("The alarm", "Alarmi", "Der Warnton,"), x("that blended in", "që u shkri në zhurmë", "der im Lärm verschwand")],
          lead: x(
            "After a few years in the hall, nobody noticed the noise. That was the problem, not the comfort.",
            "Pas disa vitesh në sallë, askush nuk e vinte re zhurmën. Ky ishte problemi, jo rehatia.",
            "Nach ein paar Jahren in der Halle bemerkte niemand mehr den Lärm. Das war das Problem, nicht die Gewöhnung."),
          blocks: [
            { type: "flag", text: x("Composite depot scene, hypothetical, not a documented case", "Skenë e përbërë depoje, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Depotszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A parcel sorter hall runs two belts, a chute that drops parcels into steel cages and a row of vans reversing to the doors. The experienced staff say they do not hear it any more. Ear defenders hang on a hook by the entrance; a few people wear them, most do not, because they want to hear their colleagues. One morning a reversing van nearly touches a worker who did not hear its alarm. In the debrief, someone asks how loud the hall actually is. Nobody knows: the last measurement was years ago, before the second belt was added. One of the oldest workers mentions, almost as a joke, that at home the television has to be loud.",
              "Një sallë sortimi pakosh ka dy rripa, një rrëshqitëse që i hedh pakot në kafaze çeliku dhe një rresht furgonësh që kthehen mbrapsht te dyert. Stafi me përvojë thotë se nuk e dëgjon më. Mbrojtëset e veshëve varen në një grep pranë hyrjes; disa i mbajnë, shumica jo, sepse duan të dëgjojnë kolegët. Një mëngjes një furgon që kthehet mbrapsht gati prek një punonjës që nuk e dëgjoi alarmin. Në bisedën pas ngjarjes, dikush pyet sa e zhurmshme është në të vërtetë salla. Askush nuk e di: matja e fundit ishte vite më parë, para se të shtohej rripi i dytë. Një nga punonjësit më të vjetër përmend, gati me shaka, se në shtëpi televizori duhet të jetë i zëshëm.",
              "Eine Paketsorterhalle hat zwei Bänder, eine Rutsche, die Pakete in Stahlgitterboxen fallen lässt, und eine Reihe Transporter, die rückwärts an die Tore fahren. Die erfahrenen Kräfte sagen, sie hören es nicht mehr. Gehörschützer hängen an einem Haken am Eingang; einige tragen sie, die meisten nicht, weil sie ihre Kollegen hören wollen. Eines Morgens berührt ein rückwärtsfahrender Transporter beinahe einen Beschäftigten, der den Warnton nicht hörte. In der Nachbesprechung fragt jemand, wie laut die Halle eigentlich ist. Niemand weiß es: Die letzte Messung war vor Jahren, bevor das zweite Band kam. Einer der Ältesten erwähnt halb im Scherz, dass zu Hause der Fernseher laut sein muss.") },
            { type: "callout", reading: true, text: x(
              "Getting used to noise is not the ear adapting. It is the ear losing.",
              "Të mësuarit me zhurmën nuk është përshtatje e veshit. Është humbje e tij.",
              "Sich an Lärm gewöhnen heißt nicht, dass das Ohr sich anpasst. Es heißt, dass es verliert.") },
          ],
          note: x(
            "Constructed illustration; the author's work in last-mile delivery gives the setting, not the figures. The essay named below is about messages that have to be repeated because they were not heard.",
            "Ilustrim i ndërtuar; puna e autorit në miljen e fundit jep mjedisin, jo shifrat. Eseja e përmendur më poshtë flet për mesazhe që duhen përsëritur sepse nuk u dëgjuan.",
            "Konstruierte Illustration; die Arbeit des Autors in der letzten Meile liefert das Umfeld, nicht die Zahlen. Der unten genannte Essay handelt von Botschaften, die wiederholt werden müssen, weil sie nicht gehört wurden."),
        },
        {
          id: "iii-concept", layer: "concept",
          title: [x("The damage that", "Dëmi që", "Der Schaden, der"), x("does not come back", "nuk kthehet", "nicht zurückkommt")],
          lead: x(
            "Noise-induced hearing loss is permanent, and the decibel scale hides how quickly the dose grows.",
            "Humbja e dëgjimit nga zhurma është e përhershme, dhe shkalla e decibelëve e fsheh sa shpejt rritet doza.",
            "Lärmbedingter Hörverlust ist dauerhaft, und die Dezibelskala verbirgt, wie schnell die Dosis wächst."),
          blocks: [
            { type: "p", text: x(
              "Basner et al. (2014) describe how loud noise damages the hair cells of the inner ear, which do not regenerate in humans. The loss is gradual and painless, which is why people say they have got used to the noise. The scale is logarithmic: an increase of 3 decibels doubles the sound energy, and 10 decibels multiplies it by ten. The EU noise directive (2003/10/EC) uses this daily dose. At 80 dB(A) the employer must offer hearing protection and information; at 85 dB(A) protection must be worn, the area marked and a programme of technical and organisational measures put in place; the exposure limit of 87 dB(A) must never be exceeded. Only the limit takes the protector into account; the action values are measured at the ear without it.",
              "Basner et al. (2014) përshkruajnë si zhurma e fortë dëmton qelizat me qime të veshit të brendshëm, të cilat te njerëzit nuk rigjenerohen. Humbja është graduale dhe pa dhimbje, prandaj njerëzit thonë se janë mësuar me zhurmën. Shkalla është logaritmike: një rritje prej 3 decibelësh e dyfishon energjinë e zërit, dhe 10 decibelë e shumëfishojnë me dhjetë. Direktiva e BE-së për zhurmën (2003/10/KE) përdor këtë dozë ditore. Në 80 dB(A) punëdhënësi duhet të ofrojë mbrojtje dëgjimi dhe informim; në 85 dB(A) mbrojtja duhet mbajtur, zona shënuar dhe duhet vendosur një program masash teknike dhe organizative; vlera kufi prej 87 dB(A) nuk duhet tejkaluar kurrë. Vetëm vlera kufi e merr parasysh mbrojtësen; vlerat e veprimit maten në vesh pa të.",
              "Basner et al. (2014) beschreiben, wie lauter Lärm die Haarzellen des Innenohrs schädigt, die sich beim Menschen nicht erneuern. Der Verlust ist schleichend und schmerzlos, deshalb sagen Menschen, sie hätten sich an den Lärm gewöhnt. Die Skala ist logarithmisch: 3 Dezibel mehr verdoppeln die Schallenergie, 10 Dezibel verzehnfachen sie. Die EU-Lärmrichtlinie (2003/10/EG) arbeitet mit dieser Tagesdosis. Bei 80 dB(A) muss der Arbeitgeber Gehörschutz und Unterweisung anbieten; bei 85 dB(A) muss Gehörschutz getragen, der Bereich gekennzeichnet und ein Programm technischer und organisatorischer Maßnahmen aufgestellt werden; der Expositionsgrenzwert von 87 dB(A) darf nie überschritten werden. Nur der Grenzwert berücksichtigt den Gehörschutz; die Auslösewerte gelten am Ohr ohne ihn.") },
            { type: "stats", cols: 3, items: [
              { n: x("80 dB(A)", "80 dB(A)", "80 dB(A)"), t: x("lower action value: offer protection and information", "vlera e poshtme e veprimit: ofro mbrojtje dhe informim", "unterer Auslösewert: Schutz und Unterweisung anbieten"), by: x("Directive 2003/10/EC", "Direktiva 2003/10/KE", "Richtlinie 2003/10/EG") },
              { n: x("85 dB(A)", "85 dB(A)", "85 dB(A)"), t: x("upper action value: protection worn, area marked, programme of measures", "vlera e sipërme e veprimit: mbrojtja mbahet, zona shënohet, program masash", "oberer Auslösewert: Gehörschutz tragen, Bereich kennzeichnen, Maßnahmenprogramm"), by: x("Directive 2003/10/EC", "Direktiva 2003/10/KE", "Richtlinie 2003/10/EG") },
              { n: x("87 dB(A)", "87 dB(A)", "87 dB(A)"), t: x("limit at the ear, protector included, never to be exceeded", "kufiri në vesh, me mbrojtësen, që nuk tejkalohet kurrë", "Grenzwert am Ohr, mit Gehörschutz, nie zu überschreiten"), by: x("Directive 2003/10/EC", "Direktiva 2003/10/KE", "Richtlinie 2003/10/EG") },
            ] },
          ],
          note: x(
            "Basner et al. (2014), a review in The Lancet; Directive 2003/10/EC; both read for the Management Review No. 94. Germany transposes the directive in the LärmVibrationsArbSchV. A summary, not legal advice.",
            "Basner et al. (2014), rishikim në The Lancet; Direktiva 2003/10/KE; të dyja lexuar për Management Review nr. 94. Gjermania e transpozon direktivën në LärmVibrationsArbSchV. Përmbledhje, jo këshillë ligjore.",
            "Basner et al. (2014), eine Übersicht in The Lancet; Richtlinie 2003/10/EG; beide für die Management Review Nr. 94 gelesen. Deutschland setzt die Richtlinie in der LärmVibrationsArbSchV um. Eine Zusammenfassung, keine Rechtsberatung."),
          source: ["noise-basner-2014", "noise-directive-2003-10", "noise-laermvibrationsarbschv"],
        },
        {
          id: "iii-evidence", layer: "concept",
          title: [x("The most common", "Sëmundja profesionale", "Die häufigste"), x("occupational disease", "më e shpeshtë", "Berufskrankheit")],
          lead: x(
            "In Germany, noise-induced hearing loss is recognised as an occupational disease more often than any other.",
            "Në Gjermani, humbja e dëgjimit nga zhurma njihet si sëmundje profesionale më shpesh se çdo tjetër.",
            "In Deutschland wird Lärmschwerhörigkeit häufiger als jede andere Krankheit als Berufskrankheit anerkannt."),
          blocks: [
            { type: "columns", max: 10000, height: 120, source: ["noise-dguv-bk-2026"],
              label: x("Recognised cases of noise-induced hearing loss (BK 2301), Germany, DGUV", "Raste të njohura të humbjes së dëgjimit nga zhurma (BK 2301), Gjermani, DGUV", "Anerkannte Fälle von Lärmschwerhörigkeit (BK 2301), Deutschland, DGUV"),
              items: [
                { k: "2023", v: 7609, n: x("7,609", "7.609", "7.609") },
                { k: "2024", v: 8897, n: x("8,897", "8.897", "8.897") },
                { k: "2025", v: 9819, n: x("9,819", "9.819", "9.819"), alert: true },
              ] },
            { type: "p", text: x(
              "In 2025 the statutory accident insurers recorded 20,228 suspected cases of noise-induced hearing loss and recognised 9,819, about 40 per cent of all 24,340 recognised occupational diseases in that year (an editorial calculation from the DGUV figures). 340 new pensions were paid for it. The rising count does not prove that halls are getting louder: recognitions reflect old exposures, reporting and procedure. It shows that the damage is common, and that it is found late.",
              "Në 2025 sigurimet ligjore të aksidenteve regjistruan 20.228 raste të dyshuara të humbjes së dëgjimit nga zhurma dhe njohën 9.819, rreth 40 për qind të të gjitha 24.340 sëmundjeve profesionale të njohura atë vit (llogaritje e redaksisë nga shifrat e DGUV). Për të u paguan 340 pensione të reja. Rritja e numrit nuk provon se sallat po bëhen më të zhurmshme: njohjet pasqyrojnë ekspozime të vjetra, raportimin dhe procedurën. Tregon se dëmi është i zakonshëm, dhe se gjendet vonë.",
              "2025 verzeichneten die Unfallversicherungsträger 20.228 Verdachtsanzeigen auf Lärmschwerhörigkeit und erkannten 9.819 an, etwa 40 Prozent aller 24.340 anerkannten Berufskrankheiten des Jahres (eine redaktionelle Berechnung aus den DGUV-Zahlen). 340 neue Renten wurden dafür gezahlt. Der Anstieg beweist nicht, dass Hallen lauter werden: Anerkennungen spiegeln alte Expositionen, Meldeverhalten und Verfahren. Er zeigt, dass der Schaden häufig ist und spät gefunden wird.") },
          ],
          note: x(
            "DGUV occupational disease figures for 2023 to 2025, read for the Management Review No. 94. The share of about 40 per cent is an editorial calculation.",
            "Shifrat e DGUV për sëmundjet profesionale 2023 deri 2025, lexuar për Management Review nr. 94. Pjesa prej rreth 40 për qind është llogaritje e redaksisë.",
            "DGUV-Zahlen zu Berufskrankheiten 2023 bis 2025, für die Management Review Nr. 94 gelesen. Der Anteil von etwa 40 Prozent ist eine redaktionelle Berechnung."),
          source: ["noise-dguv-bk-2026"],
        },
        {
          id: "iii-protocol", layer: "protocol",
          title: [x("Measure, then", "Mat, pastaj", "Messen, dann"), x("quieten the source", "qetëso burimin", "die Quelle leiser machen")],
          lead: x(
            "Ear defenders on a hook are the last step, not the first.",
            "Mbrojtëset e veshëve në një grep janë hapi i fundit, jo i pari.",
            "Gehörschützer am Haken sind der letzte Schritt, nicht der erste."),
          blocks: [
            { type: "steps", items: [
              { h: x("Measure after every change", "Mat pas çdo ndryshimi", "Nach jeder Änderung messen"), p: x("a new belt, chute or shift pattern changes the dose; the measurement must follow the change, not the calendar.", "një rrip, rrëshqitëse ose orar i ri e ndryshon dozën; matja duhet të ndjekë ndryshimin, jo kalendarin.", "ein neues Band, eine neue Rutsche oder ein neuer Schichtplan ändert die Dosis; die Messung folgt der Änderung, nicht dem Kalender.") },
              { h: x("Count the hours", "Numëro orët", "Die Stunden zählen"), p: x("an editorial example: four hours at 88 dB(A) and a quiet rest of the shift give roughly 85 dB(A) over eight hours, the upper action value.", "një shembull i redaksisë: katër orë në 88 dB(A) dhe pjesa tjetër e turnit e qetë japin afërsisht 85 dB(A) në tetë orë, vlerën e sipërme të veprimit.", "ein redaktionelles Beispiel: vier Stunden bei 88 dB(A) und ein ruhiger Rest der Schicht ergeben etwa 85 dB(A) über acht Stunden, den oberen Auslösewert.") },
              { h: x("Quieten the source", "Qetëso burimin", "Die Quelle leiser machen"), p: x("lined chutes, lower drop heights, maintenance of rollers; then separate noisy areas; protectors last.", "rrëshqitëse të veshura, lartësi më të ulëta rënieje, mirëmbajtje e rulave; pastaj ndarje e zonave të zhurmshme; mbrojtëset në fund.", "ausgekleidete Rutschen, geringere Fallhöhen, Wartung der Rollen; dann laute Bereiche abtrennen; Gehörschutz zuletzt.") },
              { h: x("Keep warnings audible", "Mbaji paralajmërimet të dëgjueshme", "Warnsignale hörbar halten"), p: x("check that alarms and voices still reach people wearing protectors; add visual warnings where they do not.", "kontrollo që alarmet dhe zërat t'i arrijnë ende njerëzit me mbrojtëse; shto paralajmërime pamore ku nuk arrijnë.", "prüfen, ob Warntöne und Stimmen Menschen mit Gehörschutz noch erreichen; wo nicht, optische Warnungen ergänzen.") },
            ] },
          ],
          note: x(
            "Directive 2003/10/EC; the order of measures follows the directive. The dose example is an editorial calculation with the 3-decibel rule, not a measurement.",
            "Direktiva 2003/10/KE; radha e masave ndjek direktivën. Shembulli i dozës është llogaritje e redaksisë me rregullin e 3 decibelëve, jo matje.",
            "Richtlinie 2003/10/EG; die Reihenfolge der Maßnahmen folgt der Richtlinie. Das Dosisbeispiel ist eine redaktionelle Berechnung mit der 3-Dezibel-Regel, keine Messung."),
          source: ["noise-directive-2003-10"],
        },
      ],
    },
    {
      id: "ch-iv", type: "chapter", numeral: "IV",
      title: x("Enough light to see", "Dritë sa për të parë", "Genug Licht zum Sehen"),
      pages: [
        {
          id: "iv-scene", layer: "scene", more: "the-second-time",
          title: [x("The label", "Etiketa", "Das Etikett,"), x("read at night", "e lexuar natën", "nachts gelesen")],
          lead: x(
            "By day the dock worked. At night the same people made twice the mistakes, and the explanation was tiredness.",
            "Ditën rampa punonte. Natën të njëjtët njerëz bënin dyfish gabime, dhe shpjegimi ishte lodhja.",
            "Tagsüber funktionierte die Rampe. Nachts machten dieselben Leute doppelt so viele Fehler, und die Erklärung war Müdigkeit."),
          blocks: [
            { type: "flag", text: x("Composite depot scene, hypothetical, not a documented case", "Skenë e përbërë depoje, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Depotszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "At a loading dock, parcels are checked against a list before they go into the vans. By day, light comes through the open doors. At night it comes from lamps hung high for the trucks; two are broken and have been on the repair list for weeks. Workers lean close to the labels and use the light of their phones. Mis-loads at night are about twice those of the day, and the review puts it down to the night shift. When someone finally walks the dock with a borrowed light meter, the average is acceptable, but the bay where most parcels are checked is one of the darkest spots in the building.",
              "Në një rampë ngarkimi, pakot kontrollohen me një listë para se të futen në furgonë. Ditën drita vjen nga dyert e hapura. Natën vjen nga llamba të varura lart për kamionët; dy janë të prishura dhe janë në listën e riparimeve prej javësh. Punonjësit përkulen afër etiketave dhe përdorin dritën e telefonave. Ngarkimet e gabuara natën janë rreth dyfishi i atyre të ditës, dhe rishikimi ia vesh turnit të natës. Kur më në fund dikush e përshkon rampën me një matës drite të huazuar, mesatarja është e pranueshme, por vendi ku kontrollohen shumica e pakove është një nga pikat më të errëta të ndërtesës.",
              "An einer Laderampe werden Pakete vor dem Verladen mit einer Liste abgeglichen. Tagsüber kommt Licht durch die offenen Tore. Nachts kommt es von hoch gehängten Lampen für die Lkw; zwei sind defekt und stehen seit Wochen auf der Reparaturliste. Die Beschäftigten beugen sich nah an die Etiketten und nehmen das Licht ihrer Handys. Fehlverladungen nachts sind etwa doppelt so häufig wie am Tag, und die Auswertung schiebt es auf die Nachtschicht. Als endlich jemand mit einem geliehenen Luxmeter über die Rampe geht, ist der Durchschnitt annehmbar, aber der Platz, an dem die meisten Pakete geprüft werden, gehört zu den dunkelsten Stellen im Gebäude.") },
            { type: "callout", reading: true, text: x(
              "The night shift was blamed for a lamp.",
              "Turni i natës u fajësua për një llambë.",
              "Die Nachtschicht wurde für eine Lampe verantwortlich gemacht.") },
          ],
          note: x(
            "Constructed illustration; the author's work in last-mile delivery gives the setting, not the figures. The essay named below is about a mistake that is repeated because its cause was never looked at.",
            "Ilustrim i ndërtuar; puna e autorit në miljen e fundit jep mjedisin, jo shifrat. Eseja e përmendur më poshtë flet për një gabim që përsëritet sepse shkaku i tij nuk u shqyrtua kurrë.",
            "Konstruierte Illustration; die Arbeit des Autors in der letzten Meile liefert das Umfeld, nicht die Zahlen. Der unten genannte Essay handelt von einem Fehler, der sich wiederholt, weil seine Ursache nie betrachtet wurde."),
        },
        {
          id: "iv-concept", layer: "concept",
          title: [x("The average", "Mesatarja", "Der Durchschnitt"), x("hides the dark spot", "fsheh pikën e errët", "verbirgt die dunkle Stelle")],
          lead: x(
            "Lighting rules ask for a level that fits the task, and for no spot far below the average.",
            "Rregullat e ndriçimit kërkojnë një nivel që i përshtatet detyrës, dhe asnjë pikë shumë nën mesataren.",
            "Beleuchtungsregeln verlangen ein Niveau, das zur Aufgabe passt, und keine Stelle weit unter dem Durchschnitt."),
          blocks: [
            { type: "p", text: x(
              "The German workplace rule ASR A3.4 (2023) sets minimum illuminance by task: 50 lux for corridors, 150 for ramps, 300 for dispatch, 500 for writing and reading, 750 for inspection and 1,000 for colour checking. No point in the task area may fall below 0.6 times the average, safety lighting must give at least 15 lux within half a second, and faulty lamps must be repaired without delay. The British guide HSG38 explains why: the quicker a hazard is seen, the easier it is to avoid; poor light makes people lean closer, which leads to neck and back pain; and an average figure can hide dark spots. It suggests simple checks, such as whether a pen held over the work casts a hard shadow, or a mirror shows glare.",
              "Rregulli gjerman i vendeve të punës ASR A3.4 (2023) vendos ndriçimin minimal sipas detyrës: 50 luks për korridoret, 150 për rampat, 300 për dërgesat, 500 për shkrim dhe lexim, 750 për kontroll dhe 1.000 për kontrollin e ngjyrave. Asnjë pikë në zonën e detyrës nuk duhet të bjerë nën 0,6 herë mesataren, ndriçimi i sigurisë duhet të japë të paktën 15 luks brenda gjysmë sekonde, dhe llambat e prishura duhen riparuar pa vonesë. Udhëzuesi britanik HSG38 shpjegon pse: sa më shpejt shihet një rrezik, aq më lehtë shmanget; drita e dobët i bën njerëzit të përkulen më afër, gjë që sjell dhimbje qafe dhe shpine; dhe një shifër mesatare mund të fshehë pika të errëta. Ai sugjeron kontrolle të thjeshta, si nëse një stilolaps mbajtur mbi punën hedh hije të fortë, ose nëse një pasqyrë tregon shkëlqim verbues.",
              "Die deutsche Arbeitsstättenregel ASR A3.4 (2023) legt Mindestbeleuchtungsstärken nach Tätigkeit fest: 50 Lux für Verkehrswege, 150 für Rampen, 300 für den Versand, 500 für Schreiben und Lesen, 750 für Prüfarbeiten und 1.000 für Farbprüfung. Kein Punkt im Bereich der Tätigkeit darf unter dem 0,6-Fachen des Mittelwerts liegen, Sicherheitsbeleuchtung muss innerhalb einer halben Sekunde mindestens 15 Lux liefern, und defekte Leuchten sind unverzüglich instand zu setzen. Der britische Leitfaden HSG38 erklärt, warum: Je schneller eine Gefahr gesehen wird, desto leichter lässt sie sich vermeiden; schlechtes Licht lässt Menschen sich näher beugen, was zu Nacken- und Rückenschmerzen führt; und ein Mittelwert kann dunkle Stellen verbergen. Er schlägt einfache Prüfungen vor, etwa ob ein über die Arbeit gehaltener Stift harte Schatten wirft oder ein Spiegel Blendung zeigt.") },
            { type: "hbars", max: 1000, label: x("Minimum illuminance by task, lux, ASR A3.4 (2023), selected examples", "Ndriçimi minimal sipas detyrës, luks, ASR A3.4 (2023), shembuj të zgjedhur", "Mindestbeleuchtungsstärke nach Tätigkeit, Lux, ASR A3.4 (2023), ausgewählte Beispiele"), items: [
              { k: x("Colour checking", "Kontrolli i ngjyrave", "Farbprüfung"), v: 1000, n: x("1,000", "1.000", "1.000") },
              { k: x("Inspection", "Kontrolli", "Prüfarbeiten"), v: 750, n: "750" },
              { k: x("Writing and reading", "Shkrim dhe lexim", "Schreiben und Lesen"), v: 500, n: "500" },
              { k: x("Dispatch", "Dërgesat", "Versand"), v: 300, n: "300", alert: true },
              { k: x("Loading ramps", "Rampat e ngarkimit", "Laderampen"), v: 150, n: "150" },
              { k: x("Corridors", "Korridoret", "Verkehrswege"), v: 50, n: "50" },
            ] },
          ],
          note: x(
            "ASR A3.4 (2023), points 4 and 5 and annex 1; HSE HSG38 (1997), Lighting at work; both read for the Management Review No. 155. The values are summarised; the rule lists many more tasks.",
            "ASR A3.4 (2023), pikat 4 dhe 5 dhe shtojca 1; HSE HSG38 (1997), Lighting at work; të dyja lexuar për Management Review nr. 155. Vlerat janë përmbledhur; rregulli rendit shumë më tepër detyra.",
            "ASR A3.4 (2023), Punkte 4 und 5 und Anhang 1; HSE HSG38 (1997), Lighting at work; beide für die Management Review Nr. 155 gelesen. Die Werte sind zusammengefasst; die Regel nennt viele weitere Tätigkeiten."),
          source: ["light-asr-a34-2023", "light-hse-hsg38-1997"],
        },
        {
          id: "iv-evidence", layer: "concept",
          title: [x("More light,", "Më shumë dritë,", "Mehr Licht,"), x("but only up to a point", "por vetëm deri diku", "aber nur bis zu einem Punkt")],
          lead: x(
            "A small field study found fewer errors after poor lighting was raised; a laboratory study found no gain above 300 lux for screen work.",
            "Një studim i vogël në terren gjeti më pak gabime pasi u përmirësua ndriçimi i dobët; një studim laboratorik nuk gjeti përfitim mbi 300 luks për punë me ekran.",
            "Eine kleine Feldstudie fand weniger Fehler, nachdem schlechte Beleuchtung angehoben wurde; eine Laborstudie fand für Bildschirmarbeit keinen Gewinn über 300 Lux."),
          blocks: [
            { type: "pairs", from: x("Before", "Para", "Vorher"), to: x("After", "Pas", "Nachher"), max: 0.7,
              label: x("Correct responses per second in a visual performance test, 16 operators on 12-hour shifts, by time of day, Zakerian et al. (2018)", "Përgjigje të sakta për sekondë në një test të performancës pamore, 16 operatorë në turne 12-orëshe, sipas orës, Zakerian et al. (2018)", "Richtige Antworten pro Sekunde in einem Test der Sehleistung, 16 Bedienkräfte in 12-Stunden-Schichten, nach Uhrzeit, Zakerian et al. (2018)"),
              rows: [
                { k: x("9:00", "9:00", "9:00"), a: 0.33, an: x("0.33", "0,33", "0,33"), b: 0.50, bn: x("0.50", "0,50", "0,50") },
                { k: x("21:00", "21:00", "21:00"), a: 0.33, an: x("0.33", "0,33", "0,33"), b: 0.59, bn: x("0.59", "0,59", "0,59") },
                { k: x("3:00", "3:00", "3:00"), a: 0.25, an: x("0.25", "0,25", "0,25"), b: 0.34, bn: x("0.34", "0,34", "0,34"), alert: true },
              ] },
            { type: "p", text: x(
              "Zakerian et al. (2018) raised the light on the work surfaces of 16 operators from about 230 to 415 lux by day and from 153 to 350 lux at night; before, it was below 300. Performance improved at every hour tested, though at three in the morning it stayed lowest. The study is small and has no control group. Ferreira et al. (2026) compared 300 and 500 lux (measured 270 and 511) for 48 adults doing screen tasks and found no measurable benefit of the brighter setting. Together they suggest a floor matters more than a high average: raise the dark spots first.",
              "Zakerian et al. (2018) e rritën dritën mbi sipërfaqet e punës të 16 operatorëve nga rreth 230 në 415 luks ditën dhe nga 153 në 350 luks natën; më parë ishte nën 300. Performanca u përmirësua në çdo orë të testuar, megjithëse në orën tre të mëngjesit mbeti më e ulëta. Studimi është i vogël dhe nuk ka grup kontrolli. Ferreira et al. (2026) krahasuan 300 dhe 500 luks (të matur 270 dhe 511) për 48 të rritur që bënin detyra me ekran dhe nuk gjetën përfitim të matshëm nga ndriçimi më i fortë. Së bashku sugjerojnë se një dysheme ka më shumë rëndësi se një mesatare e lartë: ngri së pari pikat e errëta.",
              "Zakerian et al. (2018) hoben das Licht auf den Arbeitsflächen von 16 Bedienkräften tagsüber von etwa 230 auf 415 Lux und nachts von 153 auf 350 Lux an; vorher lag es unter 300. Die Leistung verbesserte sich zu jeder getesteten Uhrzeit, blieb um drei Uhr morgens aber am niedrigsten. Die Studie ist klein und hat keine Kontrollgruppe. Ferreira et al. (2026) verglichen 300 und 500 Lux (gemessen 270 und 511) bei 48 Erwachsenen mit Bildschirmaufgaben und fanden keinen messbaren Nutzen der helleren Einstellung. Zusammen legen sie nahe, dass eine Untergrenze mehr zählt als ein hoher Durchschnitt: zuerst die dunklen Stellen anheben.") },
          ],
          note: x(
            "Zakerian et al. (2018) and Ferreira et al. (2026), read for the Management Review No. 155. Both are small; neither tested warehouse or dock work directly.",
            "Zakerian et al. (2018) dhe Ferreira et al. (2026), lexuar për Management Review nr. 155. Të dyja janë të vogla; asnjëra nuk testoi drejtpërdrejt punë në magazinë ose rampë.",
            "Zakerian et al. (2018) und Ferreira et al. (2026), für die Management Review Nr. 155 gelesen. Beide sind klein; keine prüfte direkt Lager- oder Rampenarbeit."),
          source: ["light-zakerian-2018", "light-ferreira-2026"],
        },
        {
          id: "iv-protocol", layer: "protocol",
          title: [x("Walk the floor", "Përshko dyshemenë", "Die Fläche abgehen"), x("with a light meter", "me një matës drite", "mit einem Luxmeter")],
          lead: x(
            "Light is measured where the eyes work, at night as well as by day.",
            "Drita matet aty ku punojnë sytë, natën po aq sa ditën.",
            "Licht wird dort gemessen, wo die Augen arbeiten, nachts wie am Tag."),
          blocks: [
            { type: "steps", items: [
              { h: x("Measure at the task", "Mat te detyra", "An der Tätigkeit messen"), p: x("on the label, the list, the scale; at night with the doors closed; note the lowest point, not only the average.", "mbi etiketë, listë, peshore; natën me dyert mbyllur; shëno pikën më të ulët, jo vetëm mesataren.", "auf dem Etikett, der Liste, der Waage; nachts bei geschlossenen Toren; den niedrigsten Punkt notieren, nicht nur den Mittelwert.") },
              { h: x("Compare with the task", "Krahaso me detyrën", "Mit der Tätigkeit vergleichen"), p: x("a dock that checks labels does dispatch work, not ramp work; the lowest point should not fall below 0.6 of the average.", "një rampë që kontrollon etiketa bën punë dërgese, jo punë rampe; pika më e ulët nuk duhet të bjerë nën 0,6 të mesatares.", "eine Rampe, an der Etiketten geprüft werden, leistet Versandarbeit, nicht Rampenarbeit; der niedrigste Punkt sollte nicht unter dem 0,6-Fachen des Mittelwerts liegen.") },
              { h: x("Repair without delay", "Riparo pa vonesë", "Unverzüglich reparieren"), p: x("a broken lamp is a safety defect with a date, not an item on a list.", "një llambë e prishur është defekt sigurie me datë, jo një rresht në listë.", "eine defekte Leuchte ist ein Sicherheitsmangel mit Datum, kein Listenpunkt.") },
              { h: x("Split errors by shift and place", "Ndaji gabimet sipas turnit dhe vendit", "Fehler nach Schicht und Ort trennen"), p: x("before blaming the night shift, check whether errors cluster in a dark spot.", "para se të fajësosh turnin e natës, kontrollo nëse gabimet grumbullohen në një pikë të errët.", "bevor die Nachtschicht beschuldigt wird, prüfen, ob sich Fehler an einer dunklen Stelle häufen.") },
            ] },
          ],
          note: x(
            "ASR A3.4 (2023) and HSE HSG38 (1997). A summary, not legal advice; the last step is an editorial proposal. A simple light meter is enough for a first walk; the legal assessment may need a calibrated one.",
            "ASR A3.4 (2023) dhe HSE HSG38 (1997). Përmbledhje, jo këshillë ligjore; hapi i fundit është propozim i redaksisë. Një matës i thjeshtë drite mjafton për një përshkim të parë; vlerësimi ligjor mund të kërkojë një të kalibruar.",
            "ASR A3.4 (2023) und HSE HSG38 (1997). Eine Zusammenfassung, keine Rechtsberatung; der letzte Schritt ist ein redaktioneller Vorschlag. Ein einfaches Luxmeter reicht für einen ersten Rundgang; die rechtliche Beurteilung kann ein kalibriertes Gerät erfordern."),
          source: ["light-asr-a34-2023", "light-hse-hsg38-1997"],
        },
      ],
    },
    {
      id: "ch-v", type: "chapter", numeral: "V",
      title: x("The tool that shakes", "Vegla që dridhet", "Das Werkzeug, das vibriert"),
      pages: [
        {
          id: "v-scene", layer: "scene", more: "ill-finish-it-for-you",
          title: [x("White fingers", "Gishta të bardhë", "Weiße Finger"), x("in the morning", "në mëngjes", "am Morgen")],
          lead: x(
            "He thought it was the winter. It was the grinder he used every afternoon.",
            "Mendonte se ishte dimri. Ishte mprehësja që përdorte çdo pasdite.",
            "Er dachte, es liege am Winter. Es war der Winkelschleifer, den er jeden Nachmittag benutzte."),
          blocks: [
            { type: "flag", text: x("Composite hotel scene, hypothetical, not a documented case", "Skenë e përbërë hoteli, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Hotelszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A hotel's maintenance technician spends most afternoons of a renovation on a grinder and a floor polisher, because he is quicker than the contractors and nobody else knows the building. In the cold mornings two of his fingertips turn white and numb for a while, then red and painful. He mentions it once at the coffee machine as a joke about getting old. Nobody has written down how long the tools are used each day; the vibration figures in the manuals are in a drawer. The renovation is ahead of schedule.",
              "Një teknik mirëmbajtjeje i hotelit i kalon shumicën e pasditeve të një rinovimi me një mprehëse dhe një makinë lustrimi dyshemesh, sepse është më i shpejtë se kontraktorët dhe askush tjetër nuk e njeh ndërtesën. Në mëngjeset e ftohta dy majat e gishtave i zbardhen dhe i mpihen për pak kohë, pastaj skuqen dhe i dhembin. E përmend një herë te makina e kafesë si shaka për pleqërinë. Askush nuk ka shënuar sa gjatë përdoren veglat çdo ditë; shifrat e dridhjeve në manuale janë në një sirtar. Rinovimi është përpara afatit.",
              "Ein Haustechniker eines Hotels verbringt während einer Renovierung die meisten Nachmittage mit einem Winkelschleifer und einer Bodenpoliermaschine, weil er schneller ist als die Firmen und sonst niemand das Gebäude kennt. An kalten Morgen werden zwei seiner Fingerkuppen eine Weile weiß und taub, dann rot und schmerzhaft. Er erwähnt es einmal am Kaffeeautomaten als Witz übers Älterwerden. Niemand hat aufgeschrieben, wie lange die Werkzeuge täglich laufen; die Vibrationswerte aus den Anleitungen liegen in einer Schublade. Die Renovierung ist dem Zeitplan voraus.") },
            { type: "callout", reading: true, text: x(
              "The project was ahead of schedule because one person's hands were paying for it.",
              "Projekti ishte përpara afatit sepse po e paguanin duart e një personi.",
              "Das Projekt lag vor dem Zeitplan, weil die Hände eines Menschen dafür bezahlten.") },
          ],
          note: x(
            "Constructed illustration; the author's hotel work gives the setting, not the figures or a medical case. The essay named below is about the colleague who quietly takes on the work of others.",
            "Ilustrim i ndërtuar; puna e autorit në hotele jep mjedisin, jo shifrat ose një rast mjekësor. Eseja e përmendur më poshtë flet për kolegun që në heshtje merr përsipër punën e të tjerëve.",
            "Konstruierte Illustration; die Hotelarbeit des Autors liefert das Umfeld, nicht die Zahlen oder einen medizinischen Fall. Der unten genannte Essay handelt von der Kollegin oder dem Kollegen, die still die Arbeit anderer übernehmen."),
        },
        {
          id: "v-concept", layer: "concept",
          title: [x("A dose,", "Një dozë,", "Eine Dosis,"), x("not a feeling", "jo një ndjesi", "kein Gefühl")],
          lead: x(
            "Hand-arm vibration is managed as a daily dose, and the dose climbs very fast with the strength of the tool.",
            "Dridhjet dorë-krah menaxhohen si dozë ditore, dhe doza rritet shumë shpejt me fuqinë e veglës.",
            "Hand-Arm-Vibration wird als Tagesdosis gesteuert, und die Dosis steigt mit der Stärke des Werkzeugs sehr schnell."),
          blocks: [
            { type: "p", text: x(
              "The EU vibration directive (2002/44/EC) sets for hand-arm vibration a daily exposure action value of 2.5 m/s² A(8) and a limit of 5; for whole-body vibration 0.5 and 1.15 (Germany uses 0.8 for the vertical axis). The British guidance L140 (2019) insists that the limit is not a target, that exposure below the action value is not necessarily safe, and that tool data carry an uncertainty of about 20 per cent. Gloves cannot be relied on to reduce vibration. Symptoms such as white fingers can appear within six months, and health surveillance should be at least yearly. Palmer and Bovenzi (2015) estimate about 220,000 cases of vibration white finger and 300,000 of sensorineural symptoms in Britain, with no satisfactory treatment.",
              "Direktiva e BE-së për dridhjet (2002/44/KE) vendos për dridhjet dorë-krah një vlerë veprimi ditore prej 2,5 m/s² A(8) dhe një kufi prej 5; për dridhjet e gjithë trupit 0,5 dhe 1,15 (Gjermania përdor 0,8 për boshtin vertikal). Udhëzimi britanik L140 (2019) këmbëngul se kufiri nuk është objektiv, se ekspozimi nën vlerën e veprimit nuk është domosdoshmërisht i sigurt, dhe se të dhënat e veglave kanë pasiguri rreth 20 për qind. Nuk mund të mbështetesh te dorezat për të ulur dridhjet. Simptoma si gishtat e bardhë mund të shfaqen brenda gjashtë muajve, dhe mbikëqyrja shëndetësore duhet të jetë të paktën vjetore. Palmer dhe Bovenzi (2015) vlerësojnë rreth 220.000 raste të gishtit të bardhë nga dridhjet dhe 300.000 raste me simptoma neurosensoriale në Britani, pa trajtim të kënaqshëm.",
              "Die EU-Vibrationsrichtlinie (2002/44/EG) setzt für Hand-Arm-Vibration einen Tagesauslösewert von 2,5 m/s² A(8) und einen Grenzwert von 5; für Ganzkörpervibration 0,5 und 1,15 (Deutschland nutzt 0,8 für die vertikale Achse). Die britische Leitlinie L140 (2019) betont, dass der Grenzwert kein Ziel ist, dass eine Belastung unter dem Auslösewert nicht unbedingt sicher ist und dass Werkzeugangaben eine Unsicherheit von etwa 20 Prozent haben. Auf Handschuhe zur Minderung kann man sich nicht verlassen. Beschwerden wie weiße Finger können innerhalb von sechs Monaten auftreten, und die arbeitsmedizinische Vorsorge sollte mindestens jährlich sein. Palmer und Bovenzi (2015) schätzen für Großbritannien rund 220.000 Fälle von Weißfingerkrankheit und 300.000 mit sensorineuralen Beschwerden, ohne befriedigende Behandlung.") },
            { type: "hbars", max: 180, label: x("Minutes of trigger time to reach the hand-arm action value of 2.5 m/s², by tool vibration level, HSE L140 (2019)", "Minuta përdorimi për të arritur vlerën e veprimit dorë-krah prej 2,5 m/s², sipas nivelit të dridhjeve të veglës, HSE L140 (2019)", "Minuten Einsatzzeit bis zum Hand-Arm-Auslösewert von 2,5 m/s², nach Vibrationswert des Werkzeugs, HSE L140 (2019)"), items: [
              { k: x("Tool at 4 m/s²", "Veglë në 4 m/s²", "Werkzeug mit 4 m/s²"), v: 180, n: x("3 h", "3 orë", "3 Std.") },
              { k: x("Tool at 8 m/s²", "Veglë në 8 m/s²", "Werkzeug mit 8 m/s²"), v: 45, n: x("45 min", "45 min", "45 Min.") },
              { k: x("Tool at 20 m/s²", "Veglë në 20 m/s²", "Werkzeug mit 20 m/s²"), v: 7, n: x("7 min", "7 min", "7 Min."), alert: true },
            ] },
          ],
          note: x(
            "Directive 2002/44/EC, article 3; HSE L140 (2019), read for the Management Review No. 140; Palmer & Bovenzi (2015), a review. The German whole-body value follows the LärmVibrationsArbSchV. A summary, not legal advice.",
            "Direktiva 2002/44/KE, neni 3; HSE L140 (2019), lexuar për Management Review nr. 140; Palmer & Bovenzi (2015), rishikim. Vlera gjermane për gjithë trupin ndjek LärmVibrationsArbSchV. Përmbledhje, jo këshillë ligjore.",
            "Richtlinie 2002/44/EG, Artikel 3; HSE L140 (2019), für die Management Review Nr. 140 gelesen; Palmer & Bovenzi (2015), eine Übersicht. Der deutsche Ganzkörperwert folgt der LärmVibrationsArbSchV. Eine Zusammenfassung, keine Rechtsberatung."),
          source: ["vibration-directive-2002-44", "vibration-hse-l140-2019", "vibration-palmer-bovenzi-2015", "noise-laermvibrationsarbschv"],
        },
        {
          id: "v-evidence", layer: "concept",
          title: [x("Points per day,", "Pikë në ditë,", "Punkte pro Tag,"), x("and what lowers them", "dhe çfarë i ul", "und was sie senkt")],
          lead: x(
            "L140 turns exposure into points, so that a team can see where its daily dose comes from.",
            "L140 e kthen ekspozimin në pikë, që një ekip të shohë nga vjen doza e tij ditore.",
            "L140 rechnet die Belastung in Punkte um, damit ein Team sieht, woher seine Tagesdosis kommt."),
          blocks: [
            { type: "p", text: x(
              "In the L140 scheme, 100 points a day equal the action value and 400 points the limit. One worked example in the guidance is a welder using two tools: 385 points from one and 145 from the other, 530 in total, above the limit. After a lower-vibration tool and changed work methods, the total falls to 243: still above the action value, so the programme of measures continues, but below the limit. The example shows the logic of the guidance: change the tool and the method first, then the time, and keep checking health.",
              "Në skemën e L140, 100 pikë në ditë barazohen me vlerën e veprimit dhe 400 pikë me kufirin. Një shembull i punuar në udhëzim është një saldator që përdor dy vegla: 385 pikë nga njëra dhe 145 nga tjetra, 530 gjithsej, mbi kufirin. Pas një vegle me më pak dridhje dhe metodash të ndryshuara pune, totali bie në 243: ende mbi vlerën e veprimit, ndaj programi i masave vazhdon, por nën kufirin. Shembulli tregon logjikën e udhëzimit: ndrysho së pari veglën dhe metodën, pastaj kohën, dhe vazhdo të kontrollosh shëndetin.",
              "Im Schema der L140 entsprechen 100 Punkte am Tag dem Auslösewert und 400 Punkte dem Grenzwert. Ein Rechenbeispiel der Leitlinie ist ein Schweißer mit zwei Werkzeugen: 385 Punkte vom einen und 145 vom anderen, insgesamt 530, über dem Grenzwert. Nach einem vibrationsärmeren Werkzeug und geänderten Arbeitsmethoden sinkt die Summe auf 243: weiter über dem Auslösewert, also läuft das Maßnahmenprogramm weiter, aber unter dem Grenzwert. Das Beispiel zeigt die Logik der Leitlinie: zuerst Werkzeug und Methode ändern, dann die Zeit, und die Gesundheit weiter prüfen.") },
            { type: "stats", cols: 3, items: [
              { n: "530", t: x("points a day before changes, above the limit of 400", "pikë në ditë para ndryshimeve, mbi kufirin prej 400", "Punkte am Tag vor den Änderungen, über dem Grenzwert von 400"), by: x("HSE L140, worked example", "HSE L140, shembull i punuar", "HSE L140, Rechenbeispiel") },
              { n: "243", t: x("points a day after a better tool and method", "pikë në ditë pas një vegle dhe metode më të mirë", "Punkte am Tag nach besserem Werkzeug und besserer Methode"), by: x("HSE L140, worked example", "HSE L140, shembull i punuar", "HSE L140, Rechenbeispiel") },
              { n: x("52 · 23", "52 · 23", "52 · 23"), t: x("recognised vibration diseases in Germany in 2025, BK 2103 and BK 2104", "sëmundje të njohura nga dridhjet në Gjermani në 2025, BK 2103 dhe BK 2104", "anerkannte Vibrationserkrankungen in Deutschland 2025, BK 2103 und BK 2104"), by: x("DGUV", "DGUV", "DGUV") },
            ] },
          ],
          note: x(
            "HSE L140 (2019), the points system and worked example; DGUV occupational disease figures for 2025, read for the Management Review Nos. 140 and 94. The low German counts reflect recognition rules, not low exposure.",
            "HSE L140 (2019), sistemi i pikëve dhe shembulli i punuar; shifrat e DGUV për sëmundjet profesionale 2025, lexuar për Management Review nr. 140 dhe 94. Numrat e ulët gjermanë pasqyrojnë rregullat e njohjes, jo ekspozim të ulët.",
            "HSE L140 (2019), Punktesystem und Rechenbeispiel; DGUV-Zahlen zu Berufskrankheiten 2025, für die Management Review Nr. 140 und 94 gelesen. Die niedrigen deutschen Zahlen spiegeln Anerkennungsregeln, keine niedrige Belastung."),
          source: ["vibration-hse-l140-2019", "noise-dguv-bk-2026"],
        },
        {
          id: "v-protocol", layer: "protocol",
          title: [x("Log the trigger time,", "Regjistro kohën e përdorimit,", "Einsatzzeit erfassen,"), x("not only the job", "jo vetëm punën", "nicht nur den Auftrag")],
          lead: x(
            "A vibration plan starts with the tools and the minutes, before anyone has symptoms.",
            "Një plan për dridhjet fillon me veglat dhe minutat, para se dikush të ketë simptoma.",
            "Ein Vibrationsplan beginnt mit Werkzeugen und Minuten, bevor jemand Beschwerden hat."),
          blocks: [
            { type: "steps", items: [
              { h: x("List the tools", "Rendit veglat", "Werkzeuge auflisten"), p: x("with their vibration values from the manufacturer, plus the uncertainty.", "me vlerat e dridhjeve nga prodhuesi, plus pasigurinë.", "mit den Vibrationswerten des Herstellers und der Unsicherheit.") },
              { h: x("Time real use", "Mat përdorimin real", "Echte Nutzung messen"), p: x("time the trigger in a sample of real tasks; L140 notes that people overestimate their usage times.", "mat kohën e shtypjes së butonit në një mostër detyrash reale; L140 vëren se njerëzit e mbivlerësojnë kohën e përdorimit.", "die Einsatzzeit in einer Stichprobe echter Aufgaben messen; L140 hält fest, dass Menschen ihre Nutzungszeit überschätzen.") },
              { h: x("Share the dose", "Ndaje dozën", "Die Dosis verteilen"), p: x("when one skilled person does all the vibrating work, the schedule is the hazard; rotate or plan it out.", "kur një person i aftë bën gjithë punën me dridhje, orari është rreziku; rrotullo ose planifikoje ndryshe.", "wenn eine fähige Person die ganze Vibrationsarbeit macht, ist der Plan die Gefahr; rotieren oder anders planen.") },
              { h: x("Ask about fingers", "Pyet për gishtat", "Nach den Fingern fragen"), p: x("white or numb fingers in the cold are a reason for a medical check, not a joke at the coffee machine.", "gishtat e bardhë ose të mpirë në të ftohtë janë arsye për kontroll mjekësor, jo shaka te makina e kafesë.", "weiße oder taube Finger in der Kälte sind ein Anlass für ärztliche Prüfung, kein Witz am Kaffeeautomaten.") },
            ] },
          ],
          note: x(
            "HSE L140 (2019) and Palmer & Bovenzi (2015). The steps are an editorial selection and do not replace the risk assessment or occupational health advice.",
            "HSE L140 (2019) dhe Palmer & Bovenzi (2015). Hapat janë përzgjedhje e redaksisë dhe nuk zëvendësojnë vlerësimin e rrezikut ose këshillën e mjekësisë së punës.",
            "HSE L140 (2019) und Palmer & Bovenzi (2015). Die Schritte sind eine redaktionelle Auswahl und ersetzen weder die Gefährdungsbeurteilung noch arbeitsmedizinischen Rat."),
          source: ["vibration-hse-l140-2019", "vibration-palmer-bovenzi-2015"],
        },
      ],
    },
    {
      id: "ch-vi", type: "chapter", numeral: "VI",
      title: x("Measured and felt", "E matur dhe e ndier", "Gemessen und gefühlt"),
      pages: [
        {
          id: "vi-scene", layer: "scene", more: "then-why-did-you-call-me",
          title: [x("Everything was", "Gjithçka ishte", "Alles lag"), x("within the limits", "brenda kufijve", "innerhalb der Grenzen")],
          lead: x(
            "The safety review had a green column. The people in the room had a different list.",
            "Rishikimi i sigurisë kishte një kolonë jeshile. Njerëzit në dhomë kishin një listë tjetër.",
            "Die Sicherheitsbesprechung hatte eine grüne Spalte. Die Menschen im Raum hatten eine andere Liste."),
          blocks: [
            { type: "flag", text: x("Composite operations scene, hypothetical, not a documented case", "Skenë e përbërë operacionesh, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Betriebsszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "At the yearly safety review of a site with a laundry, a kitchen and a small depot, every line is green: noise below the limit, lighting average acceptable, temperatures logged in the office, no complaints recorded. Then a supervisor reads out what the team told her in the week before: the laundry is unbearable on sunny afternoons, the freezer pickers want a warm room nearer the door, the dock is dark at night, the technician's fingers go white. None of it contradicts the green column. The column measured the wrong place, used the average, counted only complaints, or treated the limit as the goal.",
              "Në rishikimin vjetor të sigurisë së një vendi me lavanderi, kuzhinë dhe një depo të vogël, çdo rresht është jeshil: zhurma nën kufi, mesatarja e ndriçimit e pranueshme, temperaturat e regjistruara në zyrë, asnjë ankesë e shënuar. Pastaj një mbikëqyrëse lexon atë që i tha ekipi javën më parë: lavanderia është e padurueshme në pasditet me diell, mbledhësit e frigoriferit duan një dhomë të ngrohtë më pranë derës, rampa është e errët natën, gishtat e teknikut zbardhen. Asgjë nga këto nuk e kundërshton kolonën jeshile. Kolona matej në vendin e gabuar, përdorte mesataren, numëronte vetëm ankesat, ose e trajtonte kufirin si qëllim.",
              "Bei der jährlichen Sicherheitsbesprechung eines Standorts mit Wäscherei, Küche und kleinem Depot ist jede Zeile grün: Lärm unter dem Grenzwert, Beleuchtungsmittelwert annehmbar, Temperaturen im Büro protokolliert, keine Beschwerden erfasst. Dann liest eine Vorgesetzte vor, was ihr das Team in der Woche davor gesagt hat: Die Wäscherei ist an sonnigen Nachmittagen unerträglich, die Tiefkühl-Kommissionierer wollen einen warmen Raum näher an der Tür, die Rampe ist nachts dunkel, die Finger des Technikers werden weiß. Nichts davon widerspricht der grünen Spalte. Die Spalte maß am falschen Ort, nutzte den Mittelwert, zählte nur Beschwerden oder behandelte den Grenzwert als Ziel.") },
            { type: "callout", reading: true, text: x(
              "A green column can be accurate and still answer the wrong question.",
              "Një kolonë jeshile mund të jetë e saktë dhe prapë t'i përgjigjet pyetjes së gabuar.",
              "Eine grüne Spalte kann stimmen und trotzdem die falsche Frage beantworten.") },
          ],
          note: x(
            "Constructed illustration that brings together the five earlier scenes. The essay named below is about being asked for an opinion after the decision has been made.",
            "Ilustrim i ndërtuar që bashkon pesë skenat e mëparshme. Eseja e përmendur më poshtë flet për t'u pyetur për mendim pasi vendimi është marrë.",
            "Konstruierte Illustration, die die fünf früheren Szenen zusammenführt. Der unten genannte Essay handelt davon, nach der Meinung gefragt zu werden, wenn die Entscheidung schon gefallen ist."),
        },
        {
          id: "vi-concept", layer: "concept",
          title: [x("Four ways", "Katër mënyra", "Vier Arten,"), x("to misread the room", "për ta lexuar gabim dhomën", "den Raum falsch zu lesen")],
          lead: x(
            "Across all five exposures, the sources point to the same gaps between the figure and the person.",
            "Në të pesë ekspozimet, burimet tregojnë të njëjtat boshllëqe mes shifrës dhe personit.",
            "Über alle fünf Belastungen zeigen die Quellen dieselben Lücken zwischen Zahl und Mensch."),
          blocks: [
            { type: "rows", items: [
              { h: x("People do not notice their own exposure", "Njerëzit nuk e vënë re ekspozimin e tyre", "Menschen bemerken ihre eigene Belastung nicht"), p: x("EU-OSHA warns that workers may not notice their own heat illness; Basner describes hearing loss as painless and gradual; L140 notes that people overestimate tool times.", "EU-OSHA paralajmëron se punonjësit mund të mos e vënë re sëmundjen e tyre nga nxehtësia; Basner e përshkruan humbjen e dëgjimit si pa dhimbje dhe graduale; L140 vëren se njerëzit e mbivlerësojnë kohën e veglave.", "EU-OSHA warnt, dass Beschäftigte ihre eigene Hitzeerkrankung nicht bemerken; Basner beschreibt Hörverlust als schmerzlos und schleichend; L140 hält fest, dass Menschen Werkzeugzeiten überschätzen.") },
              { h: x("But feeling is still data", "Por ndjesia është prapë e dhënë", "Aber das Gefühl ist trotzdem ein Messwert"), p: x("in Farbu's cohort, how often workers felt cold tracked pain better than exposure alone.", "në kohortën e Farbu-s, sa shpesh ndiheshin punonjësit ftohtë lidhej me dhimbjen më mirë se ekspozimi vetëm.", "in Farbus Kohorte hing die Häufigkeit des Frierens stärker mit Schmerz zusammen als die Exposition allein.") },
              { h: x("The average hides the spot", "Mesatarja fsheh pikën", "Der Mittelwert verbirgt die Stelle"), p: x("HSG38 and ASR A3.4 judge light by the darkest point; heat by the hottest room; noise by the person's dose.", "HSG38 dhe ASR A3.4 e gjykojnë dritën nga pika më e errët; nxehtësinë nga dhoma më e nxehtë; zhurmën nga doza e personit.", "HSG38 und ASR A3.4 beurteilen Licht nach der dunkelsten Stelle; Hitze nach dem heißesten Raum; Lärm nach der persönlichen Dosis.") },
              { h: x("The limit is not the target", "Kufiri nuk është objektiv", "Der Grenzwert ist kein Ziel"), p: x("L140 says so for vibration, and the noise directive requires action well below its limit.", "L140 e thotë për dridhjet, dhe direktiva e zhurmës kërkon veprim shumë nën kufirin e saj.", "L140 sagt es für Vibration, und die Lärmrichtlinie verlangt Maßnahmen weit unter ihrem Grenzwert.") },
            ] },
          ],
          note: x(
            "A synthesis of EU-OSHA (2023), Basner et al. (2014), HSE L140 (2019), Farbu et al. (2019), HSE HSG38 (1997), ASR A3.4 (2023) and Directive 2003/10/EC, each as summarised in the earlier chapters. The grouping into four is editorial.",
            "Sintezë e EU-OSHA (2023), Basner et al. (2014), HSE L140 (2019), Farbu et al. (2019), HSE HSG38 (1997), ASR A3.4 (2023) dhe Direktivës 2003/10/KE, secila siç u përmblodh në kapitujt e mëparshëm. Grupimi në katër është i redaksisë.",
            "Eine Synthese aus EU-OSHA (2023), Basner et al. (2014), HSE L140 (2019), Farbu et al. (2019), HSE HSG38 (1997), ASR A3.4 (2023) und Richtlinie 2003/10/EG, jeweils wie in den früheren Kapiteln zusammengefasst. Die Gruppierung in vier ist redaktionell."),
          source: ["heat-euosha-2023", "noise-basner-2014", "vibration-hse-l140-2019", "cold-farbu-2019", "light-hse-hsg38-1997", "light-asr-a34-2023", "noise-directive-2003-10"],
        },
        {
          id: "vi-protocol", layer: "protocol",
          title: [x("Source first,", "Burimi së pari,", "Zuerst die Quelle,"), x("gloves last", "dorezat në fund", "Handschuhe zuletzt")],
          lead: x(
            "The rules for heat, noise and vibration share one order of measures. A room plan can use it for all five.",
            "Rregullat për nxehtësinë, zhurmën dhe dridhjet kanë të njëjtën radhë masash. Një plan dhome mund ta përdorë për të pesë.",
            "Die Regeln zu Hitze, Lärm und Vibration teilen eine Rangfolge der Maßnahmen. Ein Raumplan kann sie für alle fünf nutzen."),
          blocks: [
            { type: "steps", items: [
              { h: x("Technical", "Teknike", "Technisch"), p: x("shade, extract, insulate, line, light, choose a lower-vibration tool: change what the room or the tool does.", "hije, aspirim, izolim, veshje, ndriçim, veglë me më pak dridhje: ndrysho atë që bën dhoma ose vegla.", "verschatten, absaugen, dämmen, auskleiden, beleuchten, vibrationsärmeres Werkzeug wählen: ändern, was Raum oder Werkzeug tun.") },
              { h: x("Organisational", "Organizative", "Organisatorisch"), p: x("move hot work to cooler hours, plan warm-up breaks, rotate vibrating and noisy tasks, ramp up newcomers.", "zhvendos punën e nxehtë në orë më të freskëta, planifiko pushime për t'u ngrohur, rrotullo detyrat me dridhje dhe zhurmë, ngrije gradualisht të riun.", "heiße Arbeit in kühlere Stunden legen, Aufwärmpausen planen, vibrierende und laute Tätigkeiten rotieren, Neue langsam steigern.") },
              { h: x("Personal", "Personale", "Persönlich"), p: x("clothing, ear defenders, water; necessary, but the last line, and checked for whether they get in the way of the work.", "veshje, mbrojtëse veshësh, ujë; të nevojshme, por linja e fundit, dhe të kontrolluara nëse pengojnë punën.", "Kleidung, Gehörschutz, Wasser; notwendig, aber die letzte Linie, und daraufhin geprüft, ob sie die Arbeit behindern.") },
              { h: x("Then measure again", "Pastaj mat përsëri", "Dann erneut messen"), p: x("at the task, at the worst hour, and ask the people what changed.", "te detyra, në orën më të keqe, dhe pyet njerëzit çfarë ndryshoi.", "an der Tätigkeit, zur schlechtesten Stunde, und die Menschen fragen, was sich geändert hat.") },
            ] },
          ],
          note: x(
            "ASR A3.5 (point 4.4) puts technical and organisational measures before personal ones; the noise and vibration directives also start with reducing exposure at the source. The examples are editorial.",
            "ASR A3.5 (pika 4.4) i vë masat teknike dhe organizative para atyre personale; edhe direktivat e zhurmës dhe të dridhjeve fillojnë me uljen e ekspozimit te burimi. Shembujt janë të redaksisë.",
            "ASR A3.5 (Punkt 4.4) stellt technische und organisatorische Maßnahmen vor personenbezogene; auch die Lärm- und die Vibrationsrichtlinie beginnen mit der Minderung an der Quelle. Die Beispiele sind redaktionell."),
          source: ["heat-asr-a35", "noise-directive-2003-10", "vibration-directive-2002-44"],
        },
      ],
    },
    {
      id: "tool", tool: "/tools/risk-assessment/",
      kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: [x("One card.", "Një kartë.", "Eine Karte."), x("One room.", "Një dhomë.", "Ein Raum.")],
      lead: x(
        "The Room Check Card: seven questions for one work area, filled in where the work happens. It records no names and judges no person.",
        "Karta e kontrollit të dhomës: shtatë pyetje për një zonë pune, të plotësuara aty ku ndodh puna. Nuk regjistron emra dhe nuk gjykon asnjë person.",
        "Die Karte der Raumprüfung: sieben Fragen für einen Arbeitsbereich, ausgefüllt dort, wo gearbeitet wird. Sie erfasst keine Namen und beurteilt keine Person."),
      blocks: [
        { type: "form", items: [
          { h: x("The area", "Zona", "Der Bereich"), hint: x("which room or station, which tasks, which shifts.", "cila dhomë ose stacion, cilat detyra, cilat turne.", "welcher Raum oder Platz, welche Tätigkeiten, welche Schichten.") },
          { h: x("Heat and cold", "Nxehtësia dhe i ftohti", "Hitze und Kälte"), hint: x("temperature at the task at the worst hour; is anyone new or back from leave?", "temperatura te detyra në orën më të keqe; a ka ndonjë të ri ose të kthyer nga pushimet?", "Temperatur an der Tätigkeit zur schlechtesten Stunde; ist jemand neu oder aus dem Urlaub zurück?") },
          { h: x("Noise", "Zhurma", "Lärm"), hint: x("when was it last measured, and what has changed since? Can warnings still be heard?", "kur u mat për herë të fundit, dhe çfarë ka ndryshuar që atëherë? A dëgjohen ende paralajmërimet?", "wann zuletzt gemessen, und was hat sich seitdem geändert? Sind Warnsignale noch hörbar?") },
          { h: x("Light", "Drita", "Licht"), hint: x("lux at the darkest task point, day and night; any broken lamps, and since when?", "luks në pikën më të errët të detyrës, ditën dhe natën; ndonjë llambë e prishur, dhe që kur?", "Lux an der dunkelsten Stelle der Tätigkeit, Tag und Nacht; defekte Leuchten, seit wann?") },
          { h: x("Vibration", "Dridhjet", "Vibration"), hint: x("which tools, how many minutes of real use, and who uses them most?", "cilat vegla, sa minuta përdorim real, dhe kush i përdor më shumë?", "welche Werkzeuge, wie viele Minuten echte Nutzung, und wer nutzt sie am meisten?") },
          { h: x("What the team feels", "Çfarë ndien ekipi", "Was das Team spürt"), hint: x("too hot, too cold, too loud, too dark, numb fingers: how many said so this week?", "shumë nxehtë, shumë ftohtë, shumë zhurmë, shumë errët, gishta të mpirë: sa veta e thanë këtë javë?", "zu heiß, zu kalt, zu laut, zu dunkel, taube Finger: wie viele haben es diese Woche gesagt?") },
          { h: x("Decision", "Vendimi", "Entscheidung"), hint: x("one technical, organisational or personal measure, an owner and a date to measure again.", "një masë teknike, organizative ose personale, një përgjegjës dhe një datë për të matur përsëri.", "eine technische, organisatorische oder persönliche Maßnahme, eine verantwortliche Person und ein Datum für die nächste Messung.") },
        ] },
      ],
      note: x(
        "Decision gate: the card does not replace the employer's risk assessment, statutory measurements or occupational health advice. It is an editorial proposal; the Risk Assessment tool on this site can hold the findings.",
        "Pika e vendimit: karta nuk zëvendëson vlerësimin e rrezikut të punëdhënësit, matjet ligjore ose këshillën e mjekësisë së punës. Është propozim i redaksisë; mjeti Risk Assessment në këtë faqe mund t'i mbajë gjetjet.",
        "Entscheidungspunkt: Die Karte ersetzt weder die Gefährdungsbeurteilung des Arbeitgebers noch gesetzliche Messungen oder arbeitsmedizinischen Rat. Sie ist ein redaktioneller Vorschlag; das Werkzeug Risk Assessment auf dieser Website kann die Befunde aufnehmen."),
      source: ["heat-asr-a35", "light-asr-a34-2023"],
    },
    {
      id: "closing",
      kicker: x("Closing essay", "Eseja e mbylljes", "Schlussessay"),
      title: [x("The room", "Dhoma", "Der Raum"), x("and the people in it", "dhe njerëzit në të", "und die Menschen darin")],
      lead: x(
        "A room is designed once. The people in it adapt every day, and their adapting is where the harm hides.",
        "Një dhomë projektohet një herë. Njerëzit në të përshtaten çdo ditë, dhe te përshtatja e tyre fshihet dëmi.",
        "Ein Raum wird einmal geplant. Die Menschen darin passen sich jeden Tag an, und in diesem Anpassen versteckt sich der Schaden."),
      blocks: [
        { type: "p", text: x(
          "The twenty-first volume of this treatise looked at the machines the work depends on. The twenty-second looks at the room around them. Heat, cold, noise, light and vibration rarely cause a single dramatic event; they wear people down, slowly and often invisibly, while the operation looks normal. People get used to them, and getting used to them is part of the damage: the ear that no longer hears the noise, the hand that no longer feels the cold, the eye that leans closer. A manager cannot feel the room for the team. But a manager can measure it where the work is, at the worst hour, can ask people how it feels, and can change the source before handing out gloves.",
          "Vëllimi i njëzetenjëtë i këtij traktati shikoi makinat nga të cilat varet puna. I njëzetedyti shikon dhomën rreth tyre. Nxehtësia, i ftohti, zhurma, drita dhe dridhjet rrallë shkaktojnë një ngjarje të vetme dramatike; ato i konsumojnë njerëzit, ngadalë dhe shpesh padukshëm, ndërsa operacioni duket normal. Njerëzit mësohen me to, dhe të mësuarit është pjesë e dëmit: veshi që nuk e dëgjon më zhurmën, dora që nuk e ndien më të ftohtin, syri që përkulet më afër. Një drejtues nuk mund ta ndiejë dhomën për ekipin. Por mund ta masë aty ku është puna, në orën më të keqe, mund t'i pyesë njerëzit si ndihen, dhe mund të ndryshojë burimin para se të shpërndajë doreza.",
          "Der einundzwanzigste Band dieses Traktats betrachtete die Maschinen, von denen die Arbeit abhängt. Der zweiundzwanzigste betrachtet den Raum um sie herum. Hitze, Kälte, Lärm, Licht und Vibration verursachen selten ein einzelnes dramatisches Ereignis; sie zermürben Menschen, langsam und oft unsichtbar, während der Betrieb normal aussieht. Menschen gewöhnen sich daran, und die Gewöhnung ist Teil des Schadens: das Ohr, das den Lärm nicht mehr hört, die Hand, die die Kälte nicht mehr spürt, das Auge, das sich näher beugt. Eine Führungskraft kann den Raum nicht für das Team fühlen. Aber sie kann ihn dort messen, wo gearbeitet wird, zur schlechtesten Stunde, sie kann die Menschen fragen, wie es sich anfühlt, und sie kann die Quelle ändern, bevor sie Handschuhe verteilt.") },
        { type: "callout", reading: true, text: x(
          "Do not ask whether people have got used to it. Ask what it is costing them.",
          "Mos pyet nëse njerëzit janë mësuar. Pyet sa po u kushton.",
          "Nicht fragen, ob sich die Menschen daran gewöhnt haben. Fragen, was es sie kostet.") },
      ],
      note: x(
        "Editorial essay. No room, exposure or illness is attributed to any named employer or person.",
        "Ese e redaksisë. Asnjë dhomë, ekspozim ose sëmundje nuk i atribuohet ndonjë punëdhënësi ose personi me emër.",
        "Redaktioneller Essay. Kein Raum, keine Belastung und keine Erkrankung wird einem benannten Arbeitgeber oder einer Person zugeschrieben."),
    },
    {
      id: "method",
      kicker: x("Method", "Metoda", "Methode"),
      title: [x("Where the evidence", "Nga vjen", "Woher die Belege"), x("comes from", "prova", "kommen")],
      lead: x(
        "An evidence-informed editorial synthesis, not original field research: eighteen sources, from global estimates and reviews to cohort studies, small experiments, statistics and rules, each with its limits. Scenes, protocols and the card are editorial.",
        "Një sintezë editoriale e mbështetur në prova, jo kërkim origjinal në terren: tetëmbëdhjetë burime, nga vlerësime globale dhe rishikime te studime kohorte, eksperimente të vogla, statistika dhe rregulla, secili me kufijtë e vet. Skenat, protokollet dhe karta janë të redaksisë.",
        "Eine evidenzgestützte redaktionelle Synthese, keine eigene Feldforschung: achtzehn Quellen, von globalen Schätzungen und Übersichten bis zu Kohortenstudien, kleinen Experimenten, Statistiken und Regeln, jede mit ihren Grenzen. Szenen, Protokolle und die Karte sind redaktionell."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Heat", "Nxehtësia", "Hitze"), p: x("ILO (2024); EU-OSHA (2023); ASR A3.5.", "ILO (2024); EU-OSHA (2023); ASR A3.5.", "ILO (2024); EU-OSHA (2023); ASR A3.5.") },
          { h: x("Cold", "I ftohti", "Kälte"), p: x("Mäkinen and Hassi (2009); Farbu et al. (2019), 6,533 workers; (2021), 2,347; DGUV FAQ.", "Mäkinen dhe Hassi (2009); Farbu et al. (2019), 6.533 punonjës; (2021), 2.347; DGUV FAQ.", "Mäkinen und Hassi (2009); Farbu et al. (2019), 6.533 Beschäftigte; (2021), 2.347; DGUV-FAQ.") },
          { h: x("Noise", "Zhurma", "Lärm"), p: x("Basner et al. (2014); Directive 2003/10/EC; LärmVibrationsArbSchV; DGUV figures 2023–2025.", "Basner et al. (2014); Direktiva 2003/10/KE; LärmVibrationsArbSchV; shifrat e DGUV 2023–2025.", "Basner et al. (2014); Richtlinie 2003/10/EG; LärmVibrationsArbSchV; DGUV-Zahlen 2023–2025.") },
          { h: x("Light", "Drita", "Licht"), p: x("ASR A3.4 (2023); HSE HSG38 (1997); Zakerian et al. (2018), 16 operators; Ferreira et al. (2026), 48 adults.", "ASR A3.4 (2023); HSE HSG38 (1997); Zakerian et al. (2018), 16 operatorë; Ferreira et al. (2026), 48 të rritur.", "ASR A3.4 (2023); HSE HSG38 (1997); Zakerian et al. (2018), 16 Bedienkräfte; Ferreira et al. (2026), 48 Erwachsene.") },
          { h: x("Vibration", "Dridhjet", "Vibration"), p: x("HSE L140 (2019); Palmer and Bovenzi (2015); Directive 2002/44/EC.", "HSE L140 (2019); Palmer dhe Bovenzi (2015); Direktiva 2002/44/KE.", "HSE L140 (2019); Palmer und Bovenzi (2015); Richtlinie 2002/44/EG.") },
        ] },
        { type: "p", text: x(
          "The protocols and the Room Check Card are editorial proposals for local testing, not validated instruments, employer procedures, medical advice or legal advice. All eighteen sources were read for the Management Review Nos. 84, 94, 140, 155 and 165; figures that those sources only cite from other studies are marked as such in the notes. Rules are summarised as they stood when read and may change.",
          "Protokollet dhe Karta e kontrollit të dhomës janë propozime të redaksisë për provë vendore, jo instrumente të vërtetuara, procedura të punëdhënësve, këshilla mjekësore ose ligjore. Të tetëmbëdhjetë burimet u lexuan për Management Review nr. 84, 94, 140, 155 dhe 165; shifrat që këto burime vetëm i citojnë nga studime të tjera janë shënuar si të tilla në shënime. Rregullat përmblidhen siç ishin kur u lexuan dhe mund të ndryshojnë.",
          "Die Protokolle und die Karte der Raumprüfung sind redaktionelle Vorschläge zur lokalen Erprobung, keine validierten Instrumente, Verfahren eines Arbeitgebers, medizinische oder rechtliche Beratung. Alle achtzehn Quellen wurden für die Management Review Nr. 84, 94, 140, 155 und 165 gelesen; Zahlen, die diese Quellen nur aus anderen Studien zitieren, sind in den Anmerkungen so gekennzeichnet. Regeln sind so zusammengefasst, wie sie beim Lesen galten, und können sich ändern.") },
      ],
      note: x(
        "Every source is cited on the next page; no new source records were needed for this volume.",
        "Çdo burim citohet në faqen tjetër; për këtë vëllim nuk u desh asnjë regjistrim i ri burimi.",
        "Jede Quelle wird auf der nächsten Seite genannt; für diesen Band waren keine neuen Quelleneinträge nötig."),
      source: ["heat-ilo-2024", "heat-euosha-2023", "heat-asr-a35", "cold-makinen-2009", "cold-farbu-2019", "cold-farbu-2021", "cold-dguv-faq", "noise-basner-2014", "noise-directive-2003-10", "noise-laermvibrationsarbschv", "noise-dguv-bk-2026", "light-asr-a34-2023", "light-hse-hsg38-1997", "light-zakerian-2018", "light-ferreira-2026", "vibration-hse-l140-2019", "vibration-palmer-bovenzi-2015", "vibration-directive-2002-44"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
