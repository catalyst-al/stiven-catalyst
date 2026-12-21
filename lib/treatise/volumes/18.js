// Operational treatise, Volume 18: The second look, why checking catches less than we think.
// Block: Operations. Facts and their sources: docs/revista/traktati-operacional.md. The research is the literature on
// inspection and checking: See 2012 and 2015 and Cymek 2024 (read in full for the Management Review No. 125), Koyama
// et al. 2020, ISMP 2019 and Koppel et al. 2008 (read in full for No. 95, with Poon et al. 2010 in its abstract),
// Shingo 1986 and Grout 2007 (read in full for No. 46), with Wolfe et al. 2007, Parasuraman & Manzey 2010, Evans et al.
// 2013, Drew et al. 2013, Wolfe et al. 2013 and Westbrook et al. 2020, checked at their DOI and read in their abstracts.
// There is no PDF of the author for this volume: it was written for the site in the three languages, on the plan of
// the volumes before it. Six chapters in the three layers; three charts, all sourced. Every scene is constructed or a
// reported case and says so; no inspection data of any employer are used.
import { x } from "../common.js";

export default {
  number: 18,
  numeral: "XVIII",
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The second look:", "Shikimi i dytë:", "Der zweite Blick:"), x("why checking catches less than we think", "pse kontrolli kap më pak nga sa mendojmë", "warum Kontrolle weniger findet, als wir glauben")],
  sub: x(
    "Six chapters on what inspectors miss, why the eye fails, second checks, two pairs of eyes, scanners and checking at the source.",
    "Gjashtë kapituj për atë që u shpëton kontrolluesve, pse syri gabon, kontrollin e dytë, dy palë sy, skanerët dhe kontrollin në burim.",
    "Sechs Kapitel darüber, was Prüfern entgeht, warum das Auge versagt, über die Zweitkontrolle, vier Augen, Scanner und Prüfung an der Quelle."),
  seo: x(
    "The second look, an operational treatise: what inspection and double checks really catch, from See and Shingo to the Check Design Card.",
    "Shikimi i dytë, traktat operacional: çfarë kapin vërtet kontrolli dhe kontrolli i dyfishtë, nga See e Shingo te Karta e projektimit të kontrollit.",
    "Der zweite Blick, operativer Traktat: was Prüfung und Vier-Augen-Kontrolle wirklich finden, von See und Shingo zur Karte der Prüfgestaltung."),
  feature: x(
    "Volume 18 asks why a check that everyone signs can still let the defect through, and what an operations manager can do about it. Its six chapters move from a loading dock, the last hour of a peak, a delivery counted twice, a shelf split between two people, a scanner with a label taped to a trolley and a factory where springs went missing, to See, Wolfe, Evans, Drew, Koyama, Westbrook, the ISMP, Cymek, Poon, Koppel, Parasuraman and Manzey, Shingo and Grout, and end with the Check Design Card and a 30-day check review.",
    "Vëllimi 18 pyet pse një kontroll që e nënshkruajnë të gjithë mund ta lërë prapë defektin të kalojë, dhe çfarë mund të bëjë një drejtues operacionesh. Gjashtë kapitujt e tij shkojnë nga një rampë ngarkimi, ora e fundit e një piku, një dorëzim i numëruar dy herë, një raft i ndarë mes dy vetave, një skaner me një etiketë të ngjitur në karrocë dhe një fabrikë ku mungonin sustat, te See, Wolfe, Evans, Drew, Koyama, Westbrook, ISMP, Cymek, Poon, Koppel, Parasuraman e Manzey, Shingo dhe Grout, dhe mbyllen me Kartën e projektimit të kontrollit dhe një rishikim 30-ditor të kontrolleve.",
    "Band 18 fragt, warum eine Kontrolle, die alle unterschreiben, den Fehler trotzdem durchlassen kann, und was eine Betriebsleitung dagegen tun kann. Seine sechs Kapitel führen von einer Laderampe, der letzten Stunde einer Spitze, einer doppelt gezählten Lieferung, einem zwischen zwei Personen geteilten Regal, einem Scanner mit einem auf den Wagen geklebten Etikett und einer Fabrik, in der Federn fehlten, zu See, Wolfe, Evans, Drew, Koyama, Westbrook, dem ISMP, Cymek, Poon, Koppel, Parasuraman und Manzey, Shingo und Grout und enden mit der Karte der Prüfgestaltung und einer 30-Tage-Prüfung der Kontrollen."),
  figure: { n: "85%", by: x("See 2015, 82 qualified inspectors", "See 2015, 82 kontrollues të kualifikuar", "See 2015, 82 qualifizierte Prüfer"), t: x(
    "of defective parts were found by qualified inspectors with no time limit; they also rejected 35% of the good ones.",
    "e pjesëve me defekt u gjetën nga kontrollues të kualifikuar pa kufi kohe; ata hodhën poshtë edhe 35% të pjesëve të mira.",
    "der fehlerhaften Teile fanden qualifizierte Prüfer ohne Zeitlimit; zugleich verwarfen sie 35 % der guten Teile.") },
  teasers: [
    { page: "i-scene", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Signed, checked, damaged", "I nënshkruar, i kontrolluar, i dëmtuar", "Unterschrieben, geprüft, beschädigt") },
    { page: "iv-concept", kicker: x("The evidence", "Prova", "Der Beleg"),
      title: x("One pair of eyes, or two", "Një palë sy, apo dy", "Zwei Augen oder vier") },
    { page: "tool", kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: x("The Check Design Card", "Karta e projektimit të kontrollit", "Die Karte der Prüfgestaltung") },
  ],
  contract: [
    { h: x("Attention", "Vëmendja", "Aufmerksamkeit"), p: x("Measure what your checks actually find.", "Mat çfarë gjejnë vërtet kontrollet e tua.", "Messen, was die eigenen Kontrollen wirklich finden.") },
    { h: x("Readiness", "Gatishmëria", "Bereitschaft"), p: x("Design the check before you demand it.", "Projektoje kontrollin para se ta kërkosh.", "Die Kontrolle gestalten, bevor man sie verlangt.") },
    { h: x("Resilience", "Qëndrueshmëria", "Widerstandskraft"), p: x("Move the check to where the error starts.", "Çoje kontrollin aty ku nis gabimi.", "Die Kontrolle dorthin verlegen, wo der Fehler entsteht.") },
  ],
  sources: ["inspect-see-2012", "inspect-see-2015", "look-wolfe-2007", "look-evans-2013", "look-drew-2013", "look-wolfe-2013", "dcheck-ismp-2019", "dcheck-koyama-2020", "look-westbrook-2020", "inspect-cymek-2024", "dcheck-poon-2010", "dcheck-koppel-2008", "look-parasuraman-manzey-2010", "pokayoke-shingo-1986", "pokayoke-grout-2007"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      title: [x("Checked", "I kontrolluar", "Geprüft"), x("is not the same as right", "nuk do të thotë i saktë", "heißt nicht richtig")],
      why: x(
        "Almost every operation answers a serious mistake with another check. Few measure what the check catches.",
        "Pothuajse çdo operacion i përgjigjet një gabimi serioz me një kontroll tjetër. Pak e matin çfarë kap ai kontroll.",
        "Fast jeder Betrieb antwortet auf einen ernsten Fehler mit einer weiteren Kontrolle. Wenige messen, was diese Kontrolle findet."),
      body: x(
        "Loading docks check for damage, hotels inspect rooms, warehouses recount stock, night auditors check postings and drivers scan every parcel. When something goes wrong, the usual answer is a second signature, a supervisor's look or a new scan. Checks matter: many errors are found only because someone looked. But a check is also a task done by people with limited attention, often at the end of the process, under time pressure and with few defects to find. Research on inspectors, radiologists, airport screeners, nurses and factory workers shows how much those conditions shape what is caught. The author has worked at hotel front desks, in night audit and in last-mile delivery, where counts, scans and handovers are checked every shift. Those settings are confirmed; this volume uses no employer's inspection data. Its scenes are constructed or reported cases, and labelled. The question it asks is practical: how can an operation know what its checks actually catch, and when should it stop adding checks and change the work instead?",
        "Rampat e ngarkimit kontrollojnë për dëmtime, hotelet inspektojnë dhomat, magazinat rinumërojnë stokun, auditorët e natës kontrollojnë regjistrimet dhe shoferët skanojnë çdo pako. Kur diçka shkon keq, përgjigjja e zakonshme është një nënshkrim i dytë, një shikim i përgjegjësit ose një skanim i ri. Kontrollet kanë rëndësi: shumë gabime gjenden vetëm sepse dikush shikoi. Por një kontroll është edhe një detyrë që e bëjnë njerëz me vëmendje të kufizuar, shpesh në fund të procesit, nën presion kohe dhe me pak defekte për të gjetur. Kërkimi mbi kontrolluesit, radiologët, kontrollorët e aeroporteve, infermierët dhe punëtorët e fabrikave tregon sa shumë i formësojnë këto kushte gjërat që kapen. Autori ka punuar në recepsione hotelesh, në auditimin e natës dhe në dorëzimin e miljes së fundit, ku numërimet, skanimet dhe dorëzimet kontrollohen në çdo turn. Këto mjedise janë të konfirmuara; ky vëllim nuk përdor të dhëna kontrolli të asnjë punëdhënësi. Skenat e tij janë të ndërtuara ose raste të raportuara, dhe të shënuara. Pyetja që bën është praktike: si mund ta dijë një operacion çfarë kapin vërtet kontrollet e tij, dhe kur duhet të ndalojë së shtuari kontrolle e të ndryshojë punën?",
        "Laderampen prüfen auf Schäden, Hotels kontrollieren Zimmer, Lager zählen Bestände nach, Night Auditors prüfen Buchungen und Fahrer scannen jedes Paket. Geht etwas schief, ist die übliche Antwort eine zweite Unterschrift, ein Blick der Schichtleitung oder ein neuer Scan. Kontrollen zählen: Viele Fehler werden nur gefunden, weil jemand hingesehen hat. Doch eine Kontrolle ist auch eine Aufgabe von Menschen mit begrenzter Aufmerksamkeit, oft am Ende des Prozesses, unter Zeitdruck und mit wenigen Fehlern zu finden. Forschung zu Prüfern, Radiologen, Flughafenkontrolleuren, Pflegekräften und Fabrikarbeitern zeigt, wie stark diese Bedingungen bestimmen, was gefunden wird. Der Autor hat an Hotelrezeptionen, im Night Audit und in der letzten Meile gearbeitet, wo Zählungen, Scans und Übergaben in jeder Schicht geprüft werden. Diese Umfelder sind bestätigt; dieser Band verwendet keine Prüfdaten eines Arbeitgebers. Seine Szenen sind konstruiert oder berichtete Fälle und gekennzeichnet. Die Frage ist praktisch: Wie kann ein Betrieb wissen, was seine Kontrollen wirklich finden, und wann sollte er aufhören, Kontrollen hinzuzufügen, und stattdessen die Arbeit ändern?"),
    },
    { id: "contents", type: "contents" },
    {
      id: "note",
      kicker: x("Editorial method", "Metoda editoriale", "Redaktionelle Methode"),
      title: [x("Narrative, science,", "Rrëfim, shkencë,", "Erzählung, Wissenschaft,"), x("operational protocol", "protokoll operativ", "operatives Protokoll")],
      lead: x(
        "One missed defect can show how a check fails. It cannot show how often that check fails.",
        "Një defekt i humbur mund të tregojë si dështon një kontroll. Nuk mund të tregojë sa shpesh dështon ai kontroll.",
        "Ein übersehener Fehler kann zeigen, wie eine Kontrolle versagt, aber nicht, wie oft sie versagt."),
      blocks: [
        { type: "p", text: x(
          "Three kinds of evidence are kept apart in this volume. First, the author's confirmed work at hotel front desks, in night audit and in last-mile delivery gives realistic settings; it provides no detection rates and no measured effect of any check. Second, the research comes mostly from manufacturing, nuclear weapons parts, medical imaging, airport screening and hospital medication rounds. Many studies are experiments or simulations, and the effect of a check in daily work is harder to measure than in a test. Third, every scene is constructed or a case reported by others, labelled as such, and the protocols and the Check Design Card are editorial proposals for local testing.",
          "Në këtë vëllim mbahen të ndara tri lloje provash. E para, puna e konfirmuar e autorit në recepsione hotelesh, në auditimin e natës dhe në miljen e fundit jep mjedise të besueshme; nuk jep norma zbulimi dhe asnjë efekt të matur të ndonjë kontrolli. E dyta, kërkimi vjen kryesisht nga prodhimi, pjesët e armëve bërthamore, imazheria mjekësore, kontrolli në aeroporte dhe shpërndarja e ilaçeve në spitale. Shumë studime janë eksperimente ose simulime, dhe efekti i një kontrolli në punën e përditshme matet më vështirë se në një provë. E treta, çdo skenë është e ndërtuar ose rast i raportuar nga të tjerë, i shënuar si i tillë, dhe protokollet dhe Karta e projektimit të kontrollit janë propozime të redaksisë për provë vendore.",
          "In diesem Band werden drei Arten von Belegen getrennt. Erstens liefert die bestätigte Arbeit des Autors an Hotelrezeptionen, im Night Audit und in der letzten Meile realistische Umfelder; sie liefert keine Entdeckungsraten und keinen gemessenen Effekt einer Kontrolle. Zweitens stammt die Forschung vor allem aus der Fertigung, aus Teilen für Kernwaffen, der medizinischen Bildgebung, der Flughafenkontrolle und der Medikamentengabe im Krankenhaus. Viele Studien sind Experimente oder Simulationen, und der Effekt einer Kontrolle im Alltag ist schwerer zu messen als im Test. Drittens ist jede Szene konstruiert oder ein von anderen berichteter Fall und so gekennzeichnet, und die Protokolle und die Karte der Prüfgestaltung sind redaktionelle Vorschläge zur lokalen Erprobung.") },
        { type: "cards", cols: 3, items: [
          { h: x("Fact · career context", "Fakt · sfondi i punës", "Fakt · beruflicher Hintergrund"), p: x("Front desk; night audit; last-mile delivery.", "Recepsion; auditimi i natës; milja e fundit.", "Rezeption; Night Audit; letzte Meile.") },
          { h: x("Research · published study", "Kërkim · studim i botuar", "Forschung · veröffentlichte Studie"), p: x("Setting, sample and what was measured.", "Mjedisi, mostra dhe çfarë u mat.", "Umfeld, Stichprobe und was gemessen wurde.") },
          { h: x("Proposal · field design", "Propozim · dizajn në terren", "Vorschlag · Feldgestaltung"), p: x("Test locally with known defects.", "Provoje në vend me defekte të njohura.", "Lokal mit bekannten Fehlern testen.") },
        ] },
        { type: "callout", reading: true, text: x(
          "A signature says that someone looked. It does not say what they would have seen.",
          "Një nënshkrim thotë se dikush shikoi. Nuk thotë çfarë do të kishte parë.",
          "Eine Unterschrift sagt, dass jemand hingesehen hat, nicht, was er gesehen hätte.") },
      ],
      note: x(
        "Research orientation: See (2012, 2015); Koyama et al. (2020); Shingo (1986). No employer data are used.",
        "Orientimi i kërkimit: See (2012, 2015); Koyama et al. (2020); Shingo (1986). Nuk përdoren të dhëna të ndonjë punëdhënësi.",
        "Forschungsorientierung: See (2012, 2015); Koyama et al. (2020); Shingo (1986). Es werden keine Arbeitgeberdaten verwendet."),
      source: ["inspect-see-2012", "inspect-see-2015", "dcheck-koyama-2020", "pokayoke-shingo-1986"],
    },
    {
      id: "ch-i", type: "chapter", numeral: "I",
      title: x("What the inspector misses", "Çfarë u shpëton kontrolluesve", "Was Prüfern entgeht"),
      pages: [
        {
          id: "i-scene", layer: "scene", more: "how-we-worked-with-damage",
          title: [x("Signed, checked,", "I nënshkruar, i kontrolluar,", "Unterschrieben, geprüft,"), x("damaged", "i dëmtuar", "beschädigt")],
          lead: x(
            "Every pallet had a signature for the damage check. The customer still found the crushed corner.",
            "Çdo paletë kishte një nënshkrim për kontrollin e dëmtimeve. Klienti e gjeti prapë qoshen e shtypur.",
            "Jede Palette trug eine Unterschrift für die Schadenskontrolle. Der Kunde fand die zerdrückte Ecke trotzdem."),
          blocks: [
            { type: "flag", text: x("Composite last-mile scene, hypothetical, not a documented case", "Skenë e përbërë e miljes së fundit, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Szene der letzten Meile, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A delivery station has had a bad month for damaged parcels. The response is a new rule: before loading, a team member checks every cage for visible damage and signs a sheet. Within two weeks the sheets are complete, every line signed. The complaints barely change. When the manager stands at the dock one evening, the picture becomes clearer. The checker has around twenty seconds per cage, most cages are fine, the light at the far end is weak and the drivers are waiting. A torn corner facing inwards is invisible from the aisle. A dented box at the bottom of a stack looks like every other box. The signature records that a check took place. It does not record what the check could have found.",
              "Një stacion dorëzimi ka pasur një muaj të keq me pakot e dëmtuara. Përgjigjja është një rregull i ri: para ngarkimit, një anëtar i ekipit kontrollon çdo kafaz për dëmtime të dukshme dhe nënshkruan një fletë. Brenda dy javësh fletët janë të plota, çdo rresht i nënshkruar. Ankesat pothuajse nuk ndryshojnë. Kur drejtuesi qëndron një mbrëmje në rampë, pamja bëhet më e qartë. Kontrolluesi ka rreth njëzet sekonda për kafaz, shumica e kafazëve janë në rregull, drita në fund është e dobët dhe shoferët po presin. Një qoshe e grisur nga brenda nuk duket nga korridori. Një kuti e shtypur në fund të një pirgu duket si çdo kuti tjetër. Nënshkrimi regjistron se u bë një kontroll. Nuk regjistron çfarë mund të kishte gjetur ai kontroll.",
              "Eine Zustellstation hatte einen schlechten Monat mit beschädigten Paketen. Die Antwort ist eine neue Regel: Vor dem Verladen prüft ein Teammitglied jeden Rollwagen auf sichtbare Schäden und unterschreibt ein Blatt. Nach zwei Wochen sind die Blätter vollständig, jede Zeile unterschrieben. Die Beschwerden ändern sich kaum. Als die Leitung eines Abends an der Rampe steht, wird das Bild klarer. Der Prüfer hat etwa zwanzig Sekunden pro Wagen, die meisten Wagen sind in Ordnung, das Licht am hinteren Ende ist schwach, und die Fahrer warten. Eine nach innen zeigende eingerissene Ecke ist vom Gang aus unsichtbar. Eine eingedrückte Kiste unten im Stapel sieht aus wie jede andere. Die Unterschrift belegt, dass geprüft wurde, nicht, was die Prüfung hätte finden können.") },
            { type: "p", text: x(
              "The scene is constructed; the author's last-mile work gives the setting, not the event. Nobody in it is careless. The check was added without asking how much a person can see in twenty seconds, under that light, when almost everything is fine. This chapter starts with what careful, qualified inspectors find when the conditions are good.",
              "Skena është e ndërtuar; puna e autorit në miljen e fundit jep mjedisin, jo ngjarjen. Askush në të nuk është i pakujdesshëm. Kontrolli u shtua pa pyetur sa mund të shohë një njeri në njëzet sekonda, me atë dritë, kur pothuajse gjithçka është në rregull. Ky kapitull nis me atë që gjejnë kontrollues të kujdesshëm dhe të kualifikuar kur kushtet janë të mira.",
              "Die Szene ist konstruiert; die Arbeit des Autors in der letzten Meile liefert das Umfeld, nicht das Ereignis. Niemand darin ist nachlässig. Die Kontrolle wurde eingeführt, ohne zu fragen, wie viel ein Mensch in zwanzig Sekunden bei diesem Licht sehen kann, wenn fast alles in Ordnung ist. Dieses Kapitel beginnt damit, was sorgfältige, qualifizierte Prüfer unter guten Bedingungen finden.") },
            { type: "callout", reading: true, text: x(
              "The sheet was complete. The check was not.",
              "Fleta ishte e plotë. Kontrolli jo.",
              "Das Blatt war vollständig. Die Kontrolle nicht.") },
          ],
          note: x(
            "Constructed illustration. The conditions named are those See (2012) reviews: time per item, lighting and how rare the defects are. The essay named below is about working with damage.",
            "Ilustrim i ndërtuar. Kushtet e përmendura janë ato që shqyrton See (2012): koha për njësi, ndriçimi dhe sa të rralla janë defektet. Eseja e përmendur më poshtë flet për punën me dëmtimet.",
            "Konstruierte Illustration. Die genannten Bedingungen sind jene, die See (2012) untersucht: Zeit pro Stück, Beleuchtung und Seltenheit der Fehler. Der unten genannte Essay handelt vom Umgang mit Schäden."),
          source: ["inspect-see-2012"],
        },
        {
          id: "i-concept", layer: "concept",
          title: [x("Good inspectors,", "Kontrollues të mirë,", "Gute Prüfer,"), x("imperfect results", "rezultate të papërsosura", "unvollkommene Ergebnisse")],
          lead: x(
            "Qualified inspectors with no time limit found most defects, but not all, and rejected many good parts.",
            "Kontrollues të kualifikuar pa kufi kohe gjetën shumicën e defekteve, por jo të gjitha, dhe hodhën poshtë shumë pjesë të mira.",
            "Qualifizierte Prüfer ohne Zeitlimit fanden die meisten Fehler, aber nicht alle, und verwarfen viele gute Teile."),
          blocks: [
            { type: "p", text: x(
              "See (2015) tested 82 qualified inspectors at six of the eight sites of the U.S. nuclear weapons programme. After about two hours of training, each inspected the same 100 parts, 30 of them defective, a rate chosen to match the usual operational rate. There was no time limit, breaks came every 30 minutes and the room was well lit. On average the inspectors found 85 per cent of the defective parts; the confidence interval did not reach 90 per cent. They also rejected 35 per cent of the acceptable parts, where false alarms elsewhere are typically 1 to 10 per cent. Only 35 per cent of their finds named exactly the right defects. Experience, from six months to 35 years, eyesight, education and certification were mostly unrelated to performance.",
              "See (2015) testoi 82 kontrollues të kualifikuar në gjashtë nga tetë vendet e programit amerikan të armëve bërthamore. Pas rreth dy orësh trajnim, secili kontrolloi të njëjtat 100 pjesë, 30 prej tyre me defekt, një normë e zgjedhur për t'iu përshtatur normës së zakonshme në punë. Nuk kishte kufi kohe, pushimet ishin çdo 30 minuta dhe salla ishte e ndriçuar mirë. Mesatarisht kontrolluesit gjetën 85 për qind të pjesëve me defekt; intervali i besimit nuk arriti 90 për qind. Ata hodhën poshtë edhe 35 për qind të pjesëve të pranueshme, kur alarmet e rreme gjetkë janë zakonisht 1 deri 10 për qind. Vetëm 35 për qind e gjetjeve të tyre emërtuan saktësisht defektet e duhura. Përvoja, nga gjashtë muaj deri në 35 vjet, shikimi, shkollimi dhe certifikimi nuk lidheshin në shumicën e rasteve me rezultatin.",
              "See (2015) testete 82 qualifizierte Prüfer an sechs der acht Standorte des US-Kernwaffenprogramms. Nach etwa zwei Stunden Schulung prüfte jeder dieselben 100 Teile, 30 davon fehlerhaft, eine Quote, die der üblichen betrieblichen entsprach. Es gab kein Zeitlimit, Pausen alle 30 Minuten und gutes Licht. Im Mittel fanden die Prüfer 85 Prozent der fehlerhaften Teile; das Konfidenzintervall erreichte 90 Prozent nicht. Sie verwarfen zudem 35 Prozent der guten Teile, wo Fehlalarme anderswo meist bei 1 bis 10 Prozent liegen. Nur 35 Prozent ihrer Funde benannten genau die richtigen Fehler. Erfahrung von sechs Monaten bis 35 Jahren, Sehschärfe, Ausbildung und Zertifizierung hingen meist nicht mit der Leistung zusammen.") },
            { type: "stats", cols: 3, items: [
              { n: "85%", t: x("of defective parts found", "e pjesëve me defekt të gjetura", "der fehlerhaften Teile gefunden"), by: x("See 2015", "See 2015", "See 2015") },
              { n: "35%", t: x("of good parts rejected", "e pjesëve të mira të hedhura poshtë", "der guten Teile verworfen"), by: x("See 2015", "See 2015", "See 2015") },
              { n: x("< 25%", "< 25%", "< 25 %"), t: x("of those who missed a defect had considered it", "e atyre që humbën një defekt e kishin marrë parasysh", "derer, die einen Fehler übersahen, hatten ihn erwogen"), by: x("See 2015", "See 2015", "See 2015") },
            ] },
            { type: "p", text: x(
              "The last figure matters most for managers. Most inspectors who missed a defect never thought it might be there: the miss was not a doubtful decision but something not seen. Telling people to be more careful does not reach what they do not notice.",
              "Shifra e fundit ka më shumë rëndësi për drejtuesit. Shumica e kontrolluesve që humbën një defekt nuk menduan kurrë se mund të ishte aty: humbja nuk ishte një vendim i dyshimtë, por diçka që nuk u pa. T'u thuash njerëzve të jenë më të kujdesshëm nuk e arrin atë që ata nuk e vënë re.",
              "Die letzte Zahl zählt für Führungskräfte am meisten. Die meisten Prüfer, die einen Fehler übersahen, dachten nie, dass er da sein könnte: Der Fehler war keine zweifelhafte Entscheidung, sondern etwas Ungesehenes. Die Aufforderung, sorgfältiger zu sein, erreicht nicht, was man nicht bemerkt.") },
          ],
          note: x(
            "See (2015), Human Factors, read in full as the accepted manuscript for the Management Review No. 125. The setting is unusual: few operations inspect with this much time and light.",
            "See (2015), Human Factors, lexuar i plotë si dorëshkrim i pranuar për Management Review nr. 125. Mjedisi është i veçantë: pak operacione kontrollojnë me kaq kohë dhe dritë.",
            "See (2015), Human Factors, als angenommenes Manuskript für die Management Review Nr. 125 vollständig gelesen. Das Umfeld ist ungewöhnlich: Wenige Betriebe prüfen mit so viel Zeit und Licht."),
          source: ["inspect-see-2015"],
        },
        {
          id: "i-protocol", layer: "protocol",
          title: [x("Measure your check", "Mate kontrollin tënd", "Die eigene Kontrolle"), x("with known defects", "me defekte të njohura", "mit bekannten Fehlern messen")],
          lead: x(
            "Before you add a check or blame a checker, find out what the check catches.",
            "Para se të shtosh një kontroll ose të fajësosh një kontrollues, zbulo çfarë kap kontrolli.",
            "Bevor man eine Kontrolle hinzufügt oder einen Prüfer beschuldigt, herausfinden, was die Kontrolle findet."),
          blocks: [
            { type: "p", text: x(
              "See (2012) describes three ways to measure inspection. Known defects can be marked inconspicuously and sent through the normal process; this gives the best picture of everyday performance. A test with prepared items gives an upper limit, because people try harder when they know they are tested. Re-inspection by a second person gives a lower limit, and both may miss whole classes of defects. For a check in an operation, the first method can be adapted with simple, safe items.",
              "See (2012) përshkruan tri mënyra për të matur kontrollin. Defekte të njohura mund të shënohen pa rënë në sy dhe të dërgohen nëpër procesin e zakonshëm; kjo jep pamjen më të mirë të punës së përditshme. Një provë me njësi të përgatitura jep një kufi të sipërm, sepse njerëzit përpiqen më shumë kur e dinë se po testohen. Rikontrolli nga një person i dytë jep një kufi të poshtëm, dhe të dy mund të humbin klasa të tëra defektesh. Për një kontroll në operacion, metoda e parë mund të përshtatet me njësi të thjeshta dhe të sigurta.",
              "See (2012) beschreibt drei Wege, Prüfung zu messen. Bekannte Fehler können unauffällig markiert und durch den normalen Prozess geschickt werden; das zeigt die Alltagsleistung am besten. Ein Test mit vorbereiteten Stücken liefert eine Obergrenze, weil Menschen sich mehr anstrengen, wenn sie wissen, dass sie getestet werden. Die Nachprüfung durch eine zweite Person liefert eine Untergrenze, und beide können ganze Fehlerklassen übersehen. Für eine Kontrolle im Betrieb lässt sich die erste Methode mit einfachen, sicheren Stücken anpassen.") },
            { type: "steps", items: [
              { h: x("Choose one check", "Zgjidh një kontroll", "Eine Kontrolle wählen"), p: x("The one people trust most, or the one added last.", "Atë që njerëzit i besojnë më shumë, ose atë që u shtua i fundit.", "Die, der man am meisten vertraut, oder die zuletzt eingeführte.") },
              { h: x("Seed known faults", "Fut gabime të njohura", "Bekannte Fehler einschleusen"), p: x("Safe test items with a hidden mark, never real customer goods.", "Njësi prove të sigurta me shenjë të fshehur, kurrë mall i vërtetë klienti.", "Sichere Teststücke mit versteckter Markierung, nie echte Kundenware.") },
              { h: x("Count what returns", "Numëro çfarë kthehet", "Zählen, was zurückkommt"), p: x("Found, missed, and good items wrongly stopped.", "Të gjetura, të humbura, dhe njësi të mira të ndaluara gabimisht.", "Gefunden, übersehen und gute Stücke fälschlich gestoppt.") },
              { h: x("Share the result", "Ndaje rezultatin", "Ergebnis teilen"), p: x("With the team, as a fact about the check, not a mark against a person.", "Me ekipin, si fakt për kontrollin, jo si notë kundër një personi.", "Mit dem Team, als Tatsache über die Kontrolle, nicht als Urteil über eine Person.") },
            ] },
            { type: "callout", reading: true, text: x(
              "Test the check, not the checker.",
              "Prove kontrollin, jo kontrolluesin.",
              "Die Kontrolle prüfen, nicht den Prüfer.") },
          ],
          note: x(
            "Editorial protocol based on the measurement methods in See (2012), section 2.5.3. Seeding should be agreed with the team and with anyone affected, and never used to discipline individuals.",
            "Protokoll i redaksisë i mbështetur te metodat e matjes te See (2012), seksioni 2.5.3. Futja e gabimeve të njohura duhet të bihet dakord me ekipin dhe me këdo që preket, dhe të mos përdoret kurrë për të ndëshkuar individë.",
            "Redaktionelles Protokoll auf Grundlage der Messmethoden in See (2012), Abschnitt 2.5.3. Das Einschleusen sollte mit dem Team und allen Betroffenen vereinbart und nie zur Disziplinierung Einzelner genutzt werden."),
          source: ["inspect-see-2012"],
        },
      ],
    },
    {
      id: "ch-ii", type: "chapter", numeral: "II",
      title: x("Why the eye fails", "Pse syri gabon", "Warum das Auge versagt"),
      pages: [
        {
          id: "ii-scene", layer: "scene", more: "high-volume-days",
          title: [x("Room sixty-two", "Dhoma gjashtëdhjetë e dy", "Zimmer zweiundsechzig"), x("of sixty-four", "nga gjashtëdhjetë e katër", "von vierundsechzig")],
          lead: x(
            "The rooms checked in the morning were perfect. The one checked at five o'clock had a used towel.",
            "Dhomat e kontrolluara në mëngjes ishin të përsosura. Ajo e kontrolluar në orën pesë kishte një peshqir të përdorur.",
            "Die morgens geprüften Zimmer waren tadellos. Das um fünf Uhr geprüfte hatte ein benutztes Handtuch."),
          blocks: [
            { type: "flag", text: x("Composite hotel scene, hypothetical, not a documented case", "Skenë e përbërë hoteli, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Hotelszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "On a full day after a trade fair, one supervisor has to release sixty-four rooms before the evening arrivals. In the morning she checks every bathroom, opens every drawer and finds two problems. By the afternoon she is behind; the front desk calls every few minutes to ask which rooms are ready. Almost every room she opens is fine, so she moves faster: a look at the bed, the bathroom from the door, the next corridor. At half past five a guest calls the desk about a used towel behind the bathroom door in room 462. The supervisor signed that room at five. She is experienced and conscientious. She checked sixty-two rooms before that one, found almost nothing, and had less time for each.",
              "Në një ditë të plotë pas një panairi, një përgjegjëse duhet të lirojë gjashtëdhjetë e katër dhoma para mbërritjeve të mbrëmjes. Në mëngjes ajo kontrollon çdo banjë, hap çdo sirtar dhe gjen dy probleme. Pasdite ajo është prapa; recepsioni telefonon çdo pak minuta për të pyetur cilat dhoma janë gati. Pothuajse çdo dhomë që hap është në rregull, kështu që ajo lëviz më shpejt: një shikim te shtrati, banja nga dera, korridori tjetër. Në pesë e gjysmë një mysafir telefonon recepsionin për një peshqir të përdorur pas derës së banjës në dhomën 462. Përgjegjësja e nënshkroi atë dhomë në orën pesë. Ajo është me përvojë dhe e ndërgjegjshme. Kontrolloi gjashtëdhjetë e dy dhoma para asaj, nuk gjeti pothuajse asgjë dhe kishte më pak kohë për secilën.",
              "An einem ausgebuchten Tag nach einer Messe muss eine Hausdame vierundsechzig Zimmer vor den Abendanreisen freigeben. Morgens prüft sie jedes Bad, öffnet jede Schublade und findet zwei Mängel. Am Nachmittag ist sie im Rückstand; die Rezeption ruft alle paar Minuten an, welche Zimmer fertig sind. Fast jedes Zimmer ist in Ordnung, also wird sie schneller: ein Blick aufs Bett, das Bad von der Tür, der nächste Flur. Um halb sechs meldet ein Gast ein benutztes Handtuch hinter der Badtür in Zimmer 462. Die Hausdame hat das Zimmer um fünf freigegeben. Sie ist erfahren und gewissenhaft. Sie hatte zuvor zweiundsechzig Zimmer geprüft, fast nichts gefunden und für jedes weniger Zeit.") },
            { type: "p", text: x(
              "The scene is constructed; the author's front-desk work gives the setting, not the event. Three conditions changed during her day: speed, time on the task and how rarely she found anything. Each has been studied for decades.",
              "Skena është e ndërtuar; puna e autorit në recepsion jep mjedisin, jo ngjarjen. Tri kushte ndryshuan gjatë ditës së saj: shpejtësia, koha në detyrë dhe sa rrallë gjente diçka. Secili prej tyre është studiuar për dekada.",
              "Die Szene ist konstruiert; die Rezeptionsarbeit des Autors liefert das Umfeld, nicht das Ereignis. Drei Bedingungen änderten sich im Lauf ihres Tages: Tempo, Zeit bei der Aufgabe und wie selten sie etwas fand. Jede davon wird seit Jahrzehnten erforscht.") },
            { type: "callout", reading: true, text: x(
              "The miss came from the day, not from the person.",
              "Humbja erdhi nga dita, jo nga personi.",
              "Der Fehler kam vom Tag, nicht von der Person.") },
          ],
          note: x(
            "Constructed illustration of the factors reviewed by See (2012) and Wolfe et al. (2007). The essay named below is about high-volume days.",
            "Ilustrim i ndërtuar i faktorëve që shqyrtojnë See (2012) dhe Wolfe et al. (2007). Eseja e përmendur më poshtë flet për ditët me volum të lartë.",
            "Konstruierte Illustration der Faktoren, die See (2012) und Wolfe et al. (2007) untersuchen. Der unten genannte Essay handelt von Tagen mit hohem Volumen."),
          source: ["inspect-see-2012", "look-wolfe-2007"],
        },
        {
          id: "ii-concept", layer: "concept",
          title: [x("Speed, time", "Shpejtësia, koha", "Tempo, Zeit"), x("and the number of faults", "dhe numri i gabimeve", "und die Zahl der Fehler")],
          lead: x(
            "Sixty years of studies agree: human inspection is imperfect, and its conditions decide how imperfect.",
            "Gjashtëdhjetë vjet studime pajtohen: kontrolli njerëzor është i papërsosur, dhe kushtet e tij vendosin sa i papërsosur.",
            "Sechzig Jahre Forschung sind sich einig: Menschliche Prüfung ist unvollkommen, und ihre Bedingungen bestimmen, wie sehr."),
          blocks: [
            { type: "p", text: x(
              "See (2012) reviewed 212 documents on visual inspection written between 1958 and 2012. Miss rates of 20 to 30 per cent are frequently quoted, and even 100 per cent inspection does not catch everything. The conditions matter. In a chip inspection study, doubling the rate of inspection raised misses from 23 to 30 per cent. In the inspection of rubber seals, detection fell by 27 per cent from the first to the second quarter of an hour. Looking for five types of defect at once made each one harder to see than looking for one. And when defects became rarer, falling in a paper-and-pencil test from 16 to 0.25 per cent of items, inspectors found fewer of them.",
              "See (2012) shqyrtoi 212 dokumente për kontrollin me sy, të shkruara mes 1958 dhe 2012. Normat e humbjes nga 20 deri në 30 për qind përmenden shpesh, dhe edhe kontrolli 100 për qind nuk i kap të gjitha. Kushtet kanë rëndësi. Në një studim kontrolli të çipave, dyfishimi i ritmit të kontrollit i rriti humbjet nga 23 në 30 për qind. Në kontrollin e guarnicioneve prej gome, gjetjet ranë me 27 për qind nga çereku i parë te i dyti i orës. Kërkimi i pesë llojeve të defekteve njëherësh e bëri secilin më të vështirë për t'u parë sesa kërkimi i një lloji. Dhe kur defektet u bënë më të rralla, duke rënë në një provë me letër e laps nga 16 në 0,25 për qind të njësive, kontrolluesit gjetën më pak prej tyre.",
              "See (2012) wertete 212 Dokumente zur Sichtprüfung aus den Jahren 1958 bis 2012 aus. Fehlerquoten von 20 bis 30 Prozent werden häufig genannt, und selbst eine 100-Prozent-Prüfung findet nicht alles. Die Bedingungen zählen. In einer Studie zur Chipprüfung stieg die Fehlerquote bei doppeltem Prüftempo von 23 auf 30 Prozent. Bei der Prüfung von Gummidichtungen sank die Trefferquote von der ersten zur zweiten Viertelstunde um 27 Prozent. Die Suche nach fünf Fehlerarten zugleich machte jede schwerer erkennbar als die Suche nach einer. Und als Fehler seltener wurden, in einem Papiertest von 16 auf 0,25 Prozent der Stücke, fanden die Prüfer weniger davon.") },
            { type: "cards", cols: 2, items: [
              { h: x("Speed", "Shpejtësia", "Tempo"), p: x("Double the rate: misses 23% → 30%.", "Ritmi i dyfishtë: humbjet 23% → 30%.", "Doppeltes Tempo: Fehler 23 % → 30 %.") },
              { h: x("Time on task", "Koha në detyrë", "Zeit bei der Aufgabe"), p: x("−27% hits in the second quarter hour.", "−27% gjetje në çerekun e dytë të orës.", "−27 % Treffer in der zweiten Viertelstunde.") },
              { h: x("Many defect types", "Shumë lloje defektesh", "Viele Fehlerarten"), p: x("Each harder to see than one alone.", "Secili më i vështirë se një i vetëm.", "Jede schwerer erkennbar als eine allein.") },
              { h: x("Rare defects", "Defekte të rralla", "Seltene Fehler"), p: x("Fewer found when they become rare.", "Gjenden më pak kur bëhen të rralla.", "Weniger gefunden, wenn sie selten werden.") },
            ] },
          ],
          note: x(
            "See (2012), Sandia report SAND2012-8590, read in full for the Management Review No. 125. The older studies appear as See reports them: Schoonard, Gould and Miller (1973), Fox (1977), Ainsworth, Harris (1968).",
            "See (2012), raporti i Sandia-s SAND2012-8590, lexuar i plotë për Management Review nr. 125. Studimet e vjetra paraqiten siç i raporton See: Schoonard, Gould e Miller (1973), Fox (1977), Ainsworth, Harris (1968).",
            "See (2012), Sandia-Bericht SAND2012-8590, für die Management Review Nr. 125 vollständig gelesen. Die älteren Studien erscheinen so, wie See sie wiedergibt: Schoonard, Gould und Miller (1973), Fox (1977), Ainsworth, Harris (1968)."),
          source: ["inspect-see-2012"],
        },
        {
          id: "ii-evidence", layer: "concept",
          title: [x("If you rarely find it,", "Nëse rrallë e gjen,", "Was man selten findet,"), x("you often miss it", "shpesh të shpëton", "übersieht man oft")],
          lead: x(
            "Experts in their own field miss far more when what they look for is rare.",
            "Ekspertët në fushën e tyre humbin shumë më tepër kur ajo që kërkojnë është e rrallë.",
            "Fachleute im eigenen Gebiet übersehen viel mehr, wenn das Gesuchte selten ist."),
          blocks: [
            { type: "p", text: x(
              "Wolfe and colleagues (2007) showed in a series of experiments that misses are much higher when targets appear in 1 to 2 per cent of displays than when they appear in half. The effect was robust: people became more reluctant to say yes, rather than less able to see. Evans, Birdwell and Wolfe (2013) tested the effect in a real hospital. They inserted 50 cancer cases and 50 normal cases into the normal screening work of six radiologists over nine months. In daily practice, where cancers are rare, the radiologists missed 30 per cent of the cancers; when the same cases were reviewed in a session where half were positive, they missed 12 per cent.",
              "Wolfe dhe kolegët (2007) treguan në një seri eksperimentesh se humbjet janë shumë më të larta kur objektivat shfaqen në 1 deri 2 për qind të pamjeve sesa kur shfaqen në gjysmën e tyre. Efekti ishte i qëndrueshëm: njerëzit hezitonin më shumë të thoshin po, jo se shihnin më keq. Evans, Birdwell dhe Wolfe (2013) e provuan efektin në një spital të vërtetë. Ata futën 50 raste kanceri dhe 50 raste normale në punën e zakonshme të depistimit të gjashtë radiologëve gjatë nëntë muajve. Në praktikën e përditshme, ku kanceret janë të rralla, radiologët humbën 30 për qind të kancereve; kur të njëjtat raste u rishikuan në një seancë ku gjysma ishin pozitive, humbën 12 për qind.",
              "Wolfe und Kollegen (2007) zeigten in einer Reihe von Experimenten, dass Fehler viel häufiger sind, wenn Ziele in 1 bis 2 Prozent der Bilder vorkommen, als wenn sie in der Hälfte vorkommen. Der Effekt war robust: Menschen sagten zögerlicher Ja, sahen aber nicht schlechter. Evans, Birdwell und Wolfe (2013) prüften den Effekt in einem echten Krankenhaus. Über neun Monate schleusten sie 50 Krebsfälle und 50 Normalfälle in die übliche Screeningarbeit von sechs Radiologen ein. Im Alltag, wo Krebs selten ist, übersahen die Radiologen 30 Prozent der Krebsfälle; bei derselben Durchsicht in einer Sitzung mit der Hälfte positiver Fälle 12 Prozent.") },
            { type: "stats", cols: 3, items: [
              { n: "30%", t: x("of cancers missed in daily, low-prevalence work", "e kancereve të humbura në punën e përditshme, me prevalencë të ulët", "der Krebsfälle im Alltag mit niedriger Prävalenz übersehen"), by: x("Evans et al. 2013", "Evans et al. 2013", "Evans et al. 2013") },
              { n: "12%", t: x("of the same cancers missed when half the cases were positive", "e të njëjtave kancere të humbura kur gjysma e rasteve ishin pozitive", "derselben Krebsfälle übersehen, wenn die Hälfte positiv war"), by: x("Evans et al. 2013", "Evans et al. 2013", "Evans et al. 2013") },
              { n: "83%", t: x("of 24 radiologists did not see a gorilla inserted in a familiar task", "e 24 radiologëve nuk panë një gorillë të futur në një detyrë të njohur", "von 24 Radiologen sahen einen eingefügten Gorilla in einer vertrauten Aufgabe nicht"), by: x("Drew et al. 2013", "Drew et al. 2013", "Drew et al. 2013") },
            ] },
            { type: "p", text: x(
              "Drew, Võ and Wolfe (2013) added a sharper point. In a lung-nodule task, a gorilla 48 times the size of an average nodule appeared in the last case. Most radiologists missed it, and eye tracking showed that most of those looked directly at its location. Expertise trains the eye for what it expects; it does not protect against what it does not.",
              "Drew, Võ dhe Wolfe (2013) shtuan një pikë më të mprehtë. Në një detyrë me nyje pulmonare, në rastin e fundit u shfaq një gorillë 48 herë më e madhe se një nyje mesatare. Shumica e radiologëve nuk e panë, dhe ndjekja e syve tregoi se shumica e tyre panë drejtpërdrejt vendin ku ishte. Ekspertiza e stërvit syrin për atë që pret; nuk e mbron nga ajo që nuk pret.",
              "Drew, Võ und Wolfe (2013) fügten einen schärferen Punkt hinzu. In einer Aufgabe zu Lungenknoten erschien im letzten Fall ein Gorilla, 48-mal so groß wie ein durchschnittlicher Knoten. Die meisten Radiologen übersahen ihn, und Blickmessungen zeigten, dass die meisten davon direkt auf die Stelle schauten. Expertise schult das Auge für das Erwartete; sie schützt nicht vor dem Unerwarteten.") },
          ],
          note: x(
            "Wolfe et al. (2007), Journal of Experimental Psychology: General; Evans et al. (2013), PLoS ONE; Drew et al. (2013), Psychological Science; all read in their abstracts. Evans et al. call their study one that must be interpreted cautiously.",
            "Wolfe et al. (2007), Journal of Experimental Psychology: General; Evans et al. (2013), PLoS ONE; Drew et al. (2013), Psychological Science; të gjitha të lexuara në abstraktet e tyre. Evans et al. e quajnë studimin e tyre një që duhet interpretuar me kujdes.",
            "Wolfe et al. (2007), Journal of Experimental Psychology: General; Evans et al. (2013), PLoS ONE; Drew et al. (2013), Psychological Science; alle in ihren Abstracts gelesen. Evans et al. nennen ihre Studie vorsichtig zu deuten."),
          source: ["look-wolfe-2007", "look-evans-2013", "look-drew-2013"],
        },
        {
          id: "ii-chart", layer: "concept",
          title: [x("What inspection found", "Çfarë gjeti kontrolli", "Was Prüfung fand"), x("in five studies", "në pesë studime", "in fünf Studien")],
          lead: x(
            "Across products and decades, inspectors found roughly half to three quarters of the defects.",
            "Në produkte dhe dekada të ndryshme, kontrolluesit gjetën afërsisht nga gjysma deri në tri të katërtat e defekteve.",
            "Über Produkte und Jahrzehnte fanden Prüfer etwa die Hälfte bis drei Viertel der Fehler."),
          blocks: [
            { type: "hbars", max: 100, label: x("Share of defects detected, per cent, as See (2012) reports five studies", "Pjesa e defekteve të zbuluara, në përqind, siç i raporton See (2012) pesë studime", "Anteil entdeckter Fehler in Prozent, wie See (2012) fünf Studien wiedergibt"), items: [
              { k: x("Acoustic tiles, 1957", "Pllaka akustike, 1957", "Akustikplatten, 1957"), v: 76, n: "76%" },
              { k: x("Aircraft, 1997", "Avionë, 1997", "Flugzeuge, 1997"), v: 68, n: "68%" },
              { k: x("Piston rings, 1950", "Unaza pistoni, 1950", "Kolbenringe, 1950"), v: 67, n: "67%" },
              { k: x("Subsea pipelines, 1998", "Tubacione nënujore, 1998", "Unterwasserleitungen, 1998"), v: 53, n: "53%", alert: true },
              { k: x("Bridges, 2002", "Ura, 2002", "Brücken, 2002"), v: 52, n: "52%", alert: true },
            ] },
            { type: "p", text: x(
              "The studies differ in products, methods and how a defect was defined, so the bars should not be compared as a league table. What they share is the range. In none of them did inspection come close to finding everything, and in the structural inspections of pipelines and bridges about half the defects were found. See (2012) also notes that the minimum error rate in inspection appears to be around one in a thousand.",
              "Studimet ndryshojnë në produkte, metoda dhe mënyrën si u përkufizua një defekt, prandaj shtyllat nuk duhen krahasuar si renditje. Ajo që kanë të përbashkët është diapazoni. Në asnjërin prej tyre kontrolli nuk iu afrua gjetjes së gjithçkaje, dhe në kontrollet strukturore të tubacioneve dhe urave u gjet rreth gjysma e defekteve. See (2012) vëren gjithashtu se norma minimale e gabimit në kontroll duket të jetë rreth një në një mijë.",
              "Die Studien unterscheiden sich in Produkten, Methoden und Fehlerdefinition, die Balken sind also keine Rangliste. Gemeinsam ist ihnen die Spannweite. In keiner fand die Prüfung annähernd alles, und bei den Strukturprüfungen von Leitungen und Brücken wurde etwa die Hälfte der Fehler gefunden. See (2012) hält zudem fest, dass die minimale Fehlerquote bei Prüfungen bei etwa eins zu tausend zu liegen scheint.") },
          ],
          note: x(
            "See (2012), table 4 and pages 15–16, read in full for the Management Review No. 125. The studies are cited as See reports them, not read separately.",
            "See (2012), tabela 4 dhe faqet 15–16, lexuar i plotë për Management Review nr. 125. Studimet citohen siç i raporton See, jo të lexuara veçmas.",
            "See (2012), Tabelle 4 und Seiten 15–16, für die Management Review Nr. 125 vollständig gelesen. Die Studien werden so zitiert, wie See sie wiedergibt, nicht einzeln gelesen."),
          source: ["inspect-see-2012"],
        },
        {
          id: "ii-protocol", layer: "protocol",
          title: [x("Design the conditions", "Projekto kushtet", "Die Bedingungen"), x("of the check", "e kontrollit", "der Kontrolle gestalten")],
          lead: x(
            "A check is a workstation. Give it time, light, a clear target and feedback.",
            "Një kontroll është një vend pune. Jepi kohë, dritë, një objektiv të qartë dhe kthim informacioni.",
            "Eine Kontrolle ist ein Arbeitsplatz. Sie braucht Zeit, Licht, ein klares Ziel und Rückmeldung."),
          blocks: [
            { type: "p", text: x(
              "The research points to conditions a manager can change. See (2012) reports recommendations to inspect for no more than 30 minutes at a time and to light difficult visual work at around 1,000 lux. Drawings with tolerances raised detection by 42 per cent in one study; feedback on missed defects halved misses in a glass factory. Wolfe and colleagues found that brief periods of high-prevalence practice with full feedback helped observers keep a better criterion when targets were rare, and a field study with 125 newly trained airport screeners pointed the same way.",
              "Kërkimi tregon kushte që një drejtues mund t'i ndryshojë. See (2012) raporton rekomandime për të mos kontrolluar më shumë se 30 minuta rresht dhe për ta ndriçuar punën e vështirë me sy me rreth 1.000 lux. Vizatimet me toleranca i rritën gjetjet me 42 për qind në një studim; kthimi i informacionit për defektet e humbura i përgjysmoi humbjet në një fabrikë qelqi. Wolfe dhe kolegët gjetën se periudha të shkurtra praktike me prevalencë të lartë dhe kthim të plotë informacioni i ndihmuan vëzhguesit të mbanin një kriter më të mirë kur objektivat ishin të rralla, dhe një studim në terren me 125 kontrollorë aeroporti të sapotrajnuar tregoi në të njëjtin drejtim.",
              "Die Forschung zeigt Bedingungen, die eine Führungskraft ändern kann. See (2012) berichtet Empfehlungen, nicht länger als 30 Minuten am Stück zu prüfen und schwierige Sichtarbeit mit etwa 1.000 Lux zu beleuchten. Zeichnungen mit Toleranzen steigerten die Entdeckung in einer Studie um 42 Prozent; Rückmeldung über übersehene Fehler halbierte die Fehlerquote in einer Glasfabrik. Wolfe und Kollegen fanden, dass kurze Übungsphasen mit hoher Prävalenz und voller Rückmeldung halfen, bei seltenen Zielen ein besseres Kriterium zu halten, und eine Feldstudie mit 125 frisch ausgebildeten Flughafenkontrolleuren wies in dieselbe Richtung.") },
            { type: "rows", compact: true, items: [
              { h: x("Time", "Koha", "Zeit"), p: x("Short blocks; rotate before attention fades.", "Blloqe të shkurtra; ndërro para se të bjerë vëmendja.", "Kurze Blöcke; wechseln, bevor die Aufmerksamkeit sinkt.") },
              { h: x("Light and view", "Drita dhe pamja", "Licht und Sicht"), p: x("Enough light; items turned so the faces can be seen.", "Dritë e mjaftueshme; njësitë të kthyera që faqet të duken.", "Genug Licht; Stücke so gedreht, dass alle Seiten sichtbar sind.") },
              { h: x("Target", "Objektivi", "Ziel"), p: x("A photo or sample of what a defect looks like.", "Një foto ose mostër e asaj si duket një defekt.", "Ein Foto oder Muster, wie ein Fehler aussieht.") },
              { h: x("Feedback", "Kthimi i informacionit", "Rückmeldung"), p: x("Tell checkers what got through, every week.", "U thuaj kontrolluesve çfarë kaloi, çdo javë.", "Prüfern jede Woche sagen, was durchgekommen ist.") },
              { h: x("Practice", "Praktika", "Übung"), p: x("Short sessions with known faults and answers.", "Seanca të shkurtra me gabime të njohura dhe përgjigje.", "Kurze Übungen mit bekannten Fehlern und Lösungen.") },
            ] },
          ],
          note: x(
            "See (2012), reporting Megaw (1979), Chaney and Teel (1967) and Drury and Addison (1973); Wolfe et al. (2007) and Wolfe et al. (2013), abstracts. The rows are an editorial summary for local testing.",
            "See (2012), që raporton Megaw (1979), Chaney e Teel (1967) dhe Drury e Addison (1973); Wolfe et al. (2007) dhe Wolfe et al. (2013), abstraktet. Rreshtat janë përmbledhje e redaksisë për provë vendore.",
            "See (2012), mit Bezug auf Megaw (1979), Chaney und Teel (1967) sowie Drury und Addison (1973); Wolfe et al. (2007) und Wolfe et al. (2013), Abstracts. Die Zeilen sind eine redaktionelle Zusammenfassung zur lokalen Erprobung."),
          source: ["inspect-see-2012", "look-wolfe-2007", "look-wolfe-2013"],
        },
      ],
    },
    {
      id: "ch-iii", type: "chapter", numeral: "III",
      title: x("The second check", "Kontrolli i dytë", "Die Zweitkontrolle"),
      pages: [
        {
          id: "iii-scene", layer: "scene", more: "what-a-night-auditor-learns",
          title: [x("“Can you just", "\"A mund ta", "„Kannst du"), x("check this?”", "kontrollosh pak?\"", "kurz prüfen?“")],
          lead: x(
            "The second signature took ten seconds. The colleague checked the number she had just been told.",
            "Nënshkrimi i dytë zgjati dhjetë sekonda. Kolegia kontrolloi numrin që sapo i ishte thënë.",
            "Die zweite Unterschrift dauerte zehn Sekunden. Die Kollegin prüfte die Zahl, die man ihr gerade genannt hatte."),
          blocks: [
            { type: "flag", text: x("Composite night-audit scene, hypothetical, not a documented case", "Skenë e përbërë e auditimit të natës, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Night-Audit-Szene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A hotel requires two signatures on every manual adjustment above a set amount. At two in the morning the night auditor has a correction for a group invoice. She turns to the colleague at the desk, shows the screen and says: this is the 1,240 euros for the conference package, can you check it? The colleague looks at the figure, sees 1,240, and signs. Neither recalculates the package from the contract. A week later the accounts team finds that the correct amount was 1,420: two digits had been swapped when the figure was first typed. Both signatures are on the form. The colleague confirmed what she was told, not what the contract said.",
              "Një hotel kërkon dy nënshkrime për çdo rregullim manual mbi një shumë të caktuar. Në orën dy të mëngjesit auditorja e natës ka një korrigjim për një faturë grupi. Ajo kthehet nga kolegia në recepsion, i tregon ekranin dhe thotë: këto janë 1.240 eurot për paketën e konferencës, a mund t'i kontrollosh? Kolegia shikon shifrën, sheh 1.240 dhe nënshkruan. Asnjëra nuk e rillogarit paketën nga kontrata. Një javë më vonë ekipi i financës zbulon se shuma e saktë ishte 1.420: dy shifra ishin ndërruar kur u shtyp numri për herë të parë. Të dy nënshkrimet janë në formular. Kolegia konfirmoi atë që iu tha, jo atë që thoshte kontrata.",
              "Ein Hotel verlangt zwei Unterschriften für jede manuelle Korrektur über einem bestimmten Betrag. Um zwei Uhr nachts hat die Night Auditorin eine Korrektur für eine Gruppenrechnung. Sie wendet sich an die Kollegin an der Rezeption, zeigt den Bildschirm und sagt: Das sind die 1.240 Euro für das Konferenzpaket, kannst du das prüfen? Die Kollegin sieht die Zahl, sieht 1.240 und unterschreibt. Keine rechnet das Paket aus dem Vertrag nach. Eine Woche später findet die Buchhaltung, dass der richtige Betrag 1.420 war: Beim ersten Eintippen waren zwei Ziffern vertauscht worden. Beide Unterschriften stehen auf dem Formular. Die Kollegin bestätigte, was man ihr sagte, nicht, was im Vertrag stand.") },
            { type: "p", text: x(
              "The scene is constructed; the author's night-audit work gives the setting, not the event. The check was real, and both people meant it. It was primed: the first person's answer reached the second before the second had worked anything out.",
              "Skena është e ndërtuar; puna e autorit në auditimin e natës jep mjedisin, jo ngjarjen. Kontrolli ishte i vërtetë, dhe të dyja e bënë me qëllim të mirë. Por ishte i sugjeruar: përgjigjja e personit të parë arriti te i dyti para se i dyti të kishte llogaritur gjë.",
              "Die Szene ist konstruiert; die Night-Audit-Arbeit des Autors liefert das Umfeld, nicht das Ereignis. Die Kontrolle war echt, und beide meinten sie ernst. Sie war aber vorgeprägt: Die Antwort der ersten Person erreichte die zweite, bevor diese selbst etwas ermittelt hatte.") },
            { type: "callout", reading: true, text: x(
              "If you tell the checker the answer, you have asked for agreement, not for a check.",
              "Nëse ia thua kontrolluesit përgjigjen, ke kërkuar miratim, jo kontroll.",
              "Wer dem Prüfer die Antwort nennt, bittet um Zustimmung, nicht um Kontrolle.") },
          ],
          note: x(
            "Constructed illustration of the difference between primed and independent checks that the ISMP (2019) describes with a hospital example. The essay named below is about what night audit teaches.",
            "Ilustrim i ndërtuar i dallimit mes kontrollit të sugjeruar dhe atij të pavarur që ISMP (2019) e përshkruan me një shembull spitalor. Eseja e përmendur më poshtë flet për atë që mëson auditimi i natës.",
            "Konstruierte Illustration des Unterschieds zwischen vorgeprägter und unabhängiger Kontrolle, den das ISMP (2019) mit einem Krankenhausbeispiel beschreibt. Der unten genannte Essay handelt davon, was das Night Audit lehrt."),
          source: ["dcheck-ismp-2019"],
        },
        {
          id: "iii-concept", layer: "concept",
          title: [x("Independent", "I pavarur", "Unabhängig"), x("or only repeated", "apo vetëm i përsëritur", "oder nur wiederholt")],
          lead: x(
            "A second check catches more when the second person works out the answer alone.",
            "Një kontroll i dytë kap më shumë kur personi i dytë e gjen përgjigjen vetë.",
            "Eine Zweitkontrolle findet mehr, wenn die zweite Person die Antwort allein ermittelt."),
          blocks: [
            { type: "p", text: x(
              "The Institute for Safe Medication Practices (2019) supports manual independent double checks only for selected high-risk tasks. It names four habits that make checks fail: doing them on autopilot, stopping once the first information looks right, deferring to a more senior colleague and relying on the other person to catch what you miss. Its example of a check that is not independent is a nurse holding up a syringe and saying: this is 5 units of insulin, can you check it? Koyama and colleagues (2020) reviewed 13 studies and found little good evidence that double checks reduce errors in practice, but one simulation is telling. Forty-three pairs of nurses gave a simulated patient either a drug that policy required to be double-checked or one that did not; two errors were planted.",
              "Instituti për Praktikat e Sigurta të Medikamenteve (ISMP, 2019) e mbështet kontrollin e dyfishtë të pavarur me dorë vetëm për detyra të zgjedhura me rrezik të lartë. Ai përmend katër zakone që i bëjnë kontrollet të dështojnë: bërja automatikisht, ndalimi kur informacioni i parë duket në rregull, nënshtrimi ndaj një kolegu më të vjetër dhe mbështetja te personi tjetër për të kapur atë që të shpëton ty. Shembulli i tij i një kontrolli që nuk është i pavarur është një infermiere që ngre një shiringë dhe thotë: këto janë 5 njësi insulinë, a mund t'i kontrollosh? Koyama dhe kolegët (2020) shqyrtuan 13 studime dhe gjetën pak prova të mira se kontrolli i dyfishtë i ul gabimet në praktikë, por një simulim është domethënës. Dyzet e tre çifte infermierësh i dhanë një pacienti të simuluar ose një ilaç që sipas rregullores kërkonte kontroll të dyfishtë, ose një që nuk e kërkonte; u mbollën dy gabime.",
              "Das Institute for Safe Medication Practices (ISMP, 2019) befürwortet manuelle unabhängige Doppelkontrollen nur für ausgewählte Hochrisikoaufgaben. Es nennt vier Gewohnheiten, an denen Kontrollen scheitern: Prüfen im Autopilot, Aufhören, sobald die erste Information stimmt, Unterordnung unter Erfahrenere und Verlassen auf die andere Person. Sein Beispiel für eine nicht unabhängige Kontrolle ist eine Pflegekraft, die eine Spritze hochhält und sagt: Das sind 5 Einheiten Insulin, kannst du das prüfen? Koyama und Kollegen (2020) werteten 13 Studien aus und fanden wenig gute Belege, dass Doppelkontrollen Fehler in der Praxis senken, doch eine Simulation ist aufschlussreich. Dreiundvierzig Pflegepaare gaben einem simulierten Patienten entweder ein Medikament mit vorgeschriebener Doppelkontrolle oder eines ohne; zwei Fehler waren eingebaut.") },
            { type: "pairs", from: x("Single check", "Kontroll i vetëm", "Einzelkontrolle"), to: x("Double check", "Kontroll i dyfishtë", "Doppelkontrolle"), max: 100, label: x("Nurses who detected the planted error, per cent, simulation with 43 pairs", "Infermierët që zbuluan gabimin e mbjellë, në përqind, simulim me 43 çifte", "Pflegekräfte, die den eingebauten Fehler entdeckten, in Prozent, Simulation mit 43 Paaren"), rows: [
              { k: x("Wrong dose", "Dozë e gabuar", "Falsche Dosis"), a: 9, an: "9%", b: 33, bn: "33%", alert: true },
              { k: x("Wrong vial", "Shishe e gabuar", "Falsche Ampulle"), a: 54, an: "54%", b: 100, bn: "100%" },
            ] },
          ],
          note: x(
            "ISMP (2019) and Koyama et al. (2020), BMJ Quality & Safety, both read in full for the Management Review No. 95. The simulation (Douglass et al. 2018) is cited as Koyama et al. report it; the two groups used different drugs, and nurses may check insulin more carefully anyway.",
            "ISMP (2019) dhe Koyama et al. (2020), BMJ Quality & Safety, të dyja të lexuara të plota për Management Review nr. 95. Simulimi (Douglass et al. 2018) citohet siç e raportojnë Koyama et al.; dy grupet përdorën ilaçe të ndryshme, dhe infermierët mund ta kontrollojnë insulinën më me kujdes gjithsesi.",
            "ISMP (2019) und Koyama et al. (2020), BMJ Quality & Safety, beide für die Management Review Nr. 95 vollständig gelesen. Die Simulation (Douglass et al. 2018) wird so zitiert, wie Koyama et al. sie wiedergeben; die Gruppen nutzten verschiedene Medikamente, und Insulin wird womöglich ohnehin sorgfältiger geprüft."),
          source: ["dcheck-ismp-2019", "dcheck-koyama-2020"],
        },
        {
          id: "iii-evidence", layer: "concept",
          title: [x("Mandated,", "E detyrueshme,", "Vorgeschrieben,"), x("but rarely independent", "por rrallë e pavarur", "aber selten unabhängig")],
          lead: x(
            "Where the second check was required, almost everyone did it, and almost nobody did it independently.",
            "Aty ku kontrolli i dytë ishte i detyrueshëm, pothuajse të gjithë e bënë, dhe pothuajse askush nuk e bëri në mënyrë të pavarur.",
            "Wo die Zweitkontrolle vorgeschrieben war, machten sie fast alle, und fast niemand unabhängig."),
          blocks: [
            { type: "p", text: x(
              "Westbrook and colleagues (2020) observed 298 nurses giving 5,140 doses to 1,523 patients on nine wards of a children's hospital. For 3,563 doses a double check was mandated. Only 36 of those, 1.0 per cent, received an independent check; 92.5 per cent were primed, with one nurse sharing information that could influence the other, and 6.5 per cent had no or an incomplete check. Where the check was mandated, it was not significantly associated with fewer errors or less severe ones. Where it was optional but chosen, errors were less likely. Each double check took an average of 6.4 minutes, about 107 hours per 1,000 doses.",
              "Westbrook dhe kolegët (2020) vëzhguan 298 infermierë që dhanë 5.140 doza te 1.523 pacientë në nëntë reparte të një spitali për fëmijë. Për 3.563 doza kontrolli i dyfishtë ishte i detyrueshëm. Vetëm 36 prej tyre, 1,0 për qind, morën një kontroll të pavarur; 92,5 për qind ishin të sugjeruar, me një infermiere që ndante informacion që mund të ndikonte te tjetra, dhe 6,5 për qind nuk kishin kontroll ose e kishin të paplotë. Aty ku kontrolli ishte i detyrueshëm, nuk lidhej në mënyrë të rëndësishme me më pak gabime ose me gabime më pak të rënda. Aty ku ishte opsional por u zgjodh, gabimet ishin më pak të mundshme. Çdo kontroll i dyfishtë zgjati mesatarisht 6,4 minuta, rreth 107 orë për 1.000 doza.",
              "Westbrook und Kollegen (2020) beobachteten 298 Pflegekräfte bei 5.140 Gaben an 1.523 Patienten auf neun Stationen eines Kinderkrankenhauses. Für 3.563 Gaben war eine Doppelkontrolle vorgeschrieben. Nur 36 davon, 1,0 Prozent, wurden unabhängig geprüft; 92,5 Prozent waren vorgeprägt, wobei eine Pflegekraft Informationen teilte, die die andere beeinflussen konnten, und 6,5 Prozent hatten keine oder eine unvollständige Kontrolle. Wo sie vorgeschrieben war, hing die Kontrolle nicht signifikant mit weniger oder leichteren Fehlern zusammen. Wo sie freiwillig gewählt wurde, waren Fehler seltener. Jede Doppelkontrolle dauerte im Mittel 6,4 Minuten, rund 107 Stunden pro 1.000 Gaben.") },
            { type: "stats", cols: 3, items: [
              { n: x("1.0%", "1,0%", "1,0 %"), t: x("of mandated checks were independent", "e kontrolleve të detyrueshme ishin të pavarura", "der vorgeschriebenen Kontrollen waren unabhängig"), by: x("Westbrook et al. 2020", "Westbrook et al. 2020", "Westbrook et al. 2020") },
              { n: x("92.5%", "92,5%", "92,5 %"), t: x("were primed", "ishin të sugjeruara", "waren vorgeprägt"), by: x("Westbrook et al. 2020", "Westbrook et al. 2020", "Westbrook et al. 2020") },
              { n: x("6.4 min", "6,4 min", "6,4 Min."), t: x("average time per double check", "koha mesatare për kontroll të dyfishtë", "mittlere Zeit pro Doppelkontrolle"), by: x("Westbrook et al. 2020", "Westbrook et al. 2020", "Westbrook et al. 2020") },
            ] },
            { type: "p", text: x(
              "The authors conclude that primed checking, compared with a single check, brought no benefit in errors or severity, and that the findings raise questions about if, when and how double-check policies deliver safety. For an operation the lesson is not to drop second checks, but to stop assuming that a rule produces the check it describes.",
              "Autorët arrijnë në përfundimin se kontrolli i sugjeruar, krahasuar me kontrollin e vetëm, nuk solli asnjë përfitim në gabime ose rëndësi, dhe se gjetjet ngrenë pyetje nëse, kur dhe si i japin siguri rregullat e kontrollit të dyfishtë. Për një operacion mësimi nuk është të hiqen kontrollet e dyta, por të mos supozohet më se një rregull e prodhon kontrollin që përshkruan.",
              "Die Autoren folgern, dass vorgeprägtes Prüfen gegenüber einer Einzelkontrolle keinen Vorteil bei Fehlern oder Schwere brachte, und dass die Befunde Fragen aufwerfen, ob, wann und wie Regeln zur Doppelkontrolle Sicherheit liefern. Für einen Betrieb heißt das nicht, Zweitkontrollen abzuschaffen, sondern nicht mehr anzunehmen, dass eine Regel die Kontrolle hervorbringt, die sie beschreibt.") },
          ],
          note: x(
            "Westbrook et al. (2020), BMJ Quality & Safety 30(4), 320–330, read in its abstract. One hospital, observed on weekdays and weekends between 07:00 and 22:00.",
            "Westbrook et al. (2020), BMJ Quality & Safety 30(4), 320–330, lexuar në abstraktin e tij. Një spital, i vëzhguar në ditë pune dhe fundjavë mes orës 07:00 dhe 22:00.",
            "Westbrook et al. (2020), BMJ Quality & Safety 30(4), 320–330, im Abstract gelesen. Ein Krankenhaus, beobachtet an Werktagen und Wochenenden zwischen 07:00 und 22:00 Uhr."),
          source: ["look-westbrook-2020"],
        },
        {
          id: "iii-protocol", layer: "protocol",
          title: [x("Rules for a", "Rregullat për një", "Regeln für eine"), x("real second check", "kontroll të dytë të vërtetë", "echte Zweitkontrolle")],
          lead: x(
            "Fewer second checks, done properly, are worth more than many done by habit.",
            "Më pak kontrolle të dyta, të bëra si duhet, vlejnë më shumë se shumë të bëra nga zakoni.",
            "Weniger Zweitkontrollen, richtig gemacht, sind mehr wert als viele aus Gewohnheit."),
          blocks: [
            { type: "p", text: x(
              "The ISMP's advice for medicines can be carried into any operation where a manual second check is kept. Reserve it for the few tasks where an error is costly and a second person can really catch it. Then make it independent: the second person works from the source, not from the first person's answer.",
              "Këshilla e ISMP-së për ilaçet mund të çohet në çdo operacion ku mbahet një kontroll i dytë me dorë. Rezervoje për ato pak detyra ku një gabim kushton shtrenjtë dhe një person i dytë mund ta kapë vërtet. Pastaj bëje të pavarur: personi i dytë punon nga burimi, jo nga përgjigjja e personit të parë.",
              "Der Rat des ISMP für Medikamente lässt sich auf jeden Betrieb übertragen, der eine manuelle Zweitkontrolle beibehält. Sie gehört zu den wenigen Aufgaben, bei denen ein Fehler teuer ist und eine zweite Person ihn wirklich finden kann. Dann muss sie unabhängig sein: Die zweite Person arbeitet von der Quelle aus, nicht von der Antwort der ersten.") },
            { type: "steps", items: [
              { h: x("Choose few", "Zgjidh pak", "Wenige wählen"), p: x("List the checks; keep those with high cost and real catch.", "Listo kontrollet; mbaj ato me kosto të lartë dhe kapje reale.", "Kontrollen auflisten; die mit hohen Kosten und echtem Fang behalten.") },
              { h: x("Source, not answer", "Burimi, jo përgjigjja", "Quelle, nicht Antwort"), p: x("Hand over the contract or order, not the result.", "Jepi kontratën ose porosinë, jo rezultatin.", "Den Vertrag oder Auftrag übergeben, nicht das Ergebnis.") },
              { h: x("Work it out alone", "Llogarite vetë", "Allein ermitteln"), p: x("Then compare the two answers.", "Pastaj krahaso dy përgjigjet.", "Dann beide Antworten vergleichen.") },
              { h: x("Make it safe to differ", "Bëje të sigurt mospajtimin", "Widerspruch absichern"), p: x("A junior who finds a difference is doing the job.", "Një i ri që gjen një ndryshim po e bën punën.", "Wer als Jüngere einen Unterschied findet, macht die Arbeit.") },
            ] },
            { type: "callout", reading: true, text: x(
              "A second check is independent only if the second person could have disagreed.",
              "Një kontroll i dytë është i pavarur vetëm nëse personi i dytë mund të ishte në kundërshtim.",
              "Eine Zweitkontrolle ist nur unabhängig, wenn die zweite Person hätte widersprechen können.") },
          ],
          note: x(
            "Editorial protocol informed by ISMP (2019), Koyama et al. (2020) and Westbrook et al. (2020); not a medical or financial control standard.",
            "Protokoll i redaksisë, i mbështetur te ISMP (2019), Koyama et al. (2020) dhe Westbrook et al. (2020); nuk është standard mjekësor ose financiar kontrolli.",
            "Redaktionelles Protokoll, gestützt auf ISMP (2019), Koyama et al. (2020) und Westbrook et al. (2020); kein medizinischer oder finanzieller Kontrollstandard."),
          source: ["dcheck-ismp-2019", "dcheck-koyama-2020", "look-westbrook-2020"],
        },
      ],
    },
    {
      id: "ch-iv", type: "chapter", numeral: "IV",
      title: x("Two pairs of eyes", "Dy palë sy", "Vier Augen"),
      pages: [
        {
          id: "iv-scene", layer: "scene", more: "mistakes-get-lost-between-departments",
          title: [x("Two counters,", "Dy numërues,", "Zwei Zähler,"), x("one count", "një numërim", "eine Zählung")],
          lead: x(
            "The rule said two people. To finish on time, each took half the shelves.",
            "Rregulli thoshte dy vetë. Për ta mbaruar në kohë, secili mori gjysmën e rafteve.",
            "Die Regel sagte zwei Personen. Um rechtzeitig fertig zu werden, nahm jede die Hälfte der Regale."),
          blocks: [
            { type: "flag", text: x("Composite warehouse scene, hypothetical, not a documented case", "Skenë e përbërë magazine, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Lagerszene, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "After a shortage in the cage for high-value parcels, a station introduces a four-eyes count at the end of each shift: two people must count the cage and both sign. On the first evenings the two count everything twice and compare. It takes forty minutes. By the second week they have found a faster way: one counts the left shelves, the other the right, and both sign the total. The sheet still shows two names. The count now has one pair of eyes on each shelf, and nobody has decided that this is acceptable. When the next shortage appears, the record says that two people checked.",
              "Pas një mungese në kafazin e pakove me vlerë të lartë, një stacion fut një numërim me katër sy në fund të çdo turni: dy vetë duhet ta numërojnë kafazin dhe të dy nënshkruajnë. Mbrëmjet e para të dy numërojnë gjithçka dy herë dhe krahasojnë. Kjo zgjat dyzet minuta. Në javën e dytë ata kanë gjetur një mënyrë më të shpejtë: njëri numëron raftet e majta, tjetri të djathtat, dhe të dy nënshkruajnë totalin. Fleta tregon prapë dy emra. Numërimi tani ka një palë sy për çdo raft, dhe askush nuk ka vendosur që kjo është e pranueshme. Kur shfaqet mungesa tjetër, regjistri thotë se kontrolluan dy vetë.",
              "Nach einem Fehlbestand im Käfig für hochwertige Pakete führt eine Station am Schichtende eine Vier-Augen-Zählung ein: Zwei Personen zählen den Käfig, beide unterschreiben. An den ersten Abenden zählen beide alles doppelt und vergleichen. Das dauert vierzig Minuten. In der zweiten Woche haben sie einen schnelleren Weg gefunden: Eine zählt die linken Regale, die andere die rechten, und beide unterschreiben die Summe. Auf dem Blatt stehen weiter zwei Namen. Die Zählung hat jetzt ein Augenpaar pro Regal, und niemand hat entschieden, dass das reicht. Beim nächsten Fehlbestand steht im Protokoll, dass zwei Personen geprüft haben.") },
            { type: "p", text: x(
              "The scene is constructed; the author's last-mile work gives the setting, not the event. The two colleagues did not cheat; they solved the time problem the rule had created. The question for the manager is what a second person adds, and in which arrangement.",
              "Skena është e ndërtuar; puna e autorit në miljen e fundit jep mjedisin, jo ngjarjen. Dy kolegët nuk mashtruan; ata zgjidhën problemin e kohës që kishte krijuar rregulli. Pyetja për drejtuesin është çfarë shton një person i dytë, dhe me çfarë organizimi.",
              "Die Szene ist konstruiert; die Arbeit des Autors in der letzten Meile liefert das Umfeld, nicht das Ereignis. Die beiden haben nicht betrogen; sie lösten das Zeitproblem, das die Regel geschaffen hatte. Die Frage für die Leitung ist, was eine zweite Person hinzufügt und in welcher Anordnung.") },
            { type: "callout", reading: true, text: x(
              "Two names on a sheet are not two looks at the work.",
              "Dy emra në një fletë nuk janë dy shikime të punës.",
              "Zwei Namen auf einem Blatt sind nicht zwei Blicke auf die Arbeit.") },
          ],
          note: x(
            "Constructed illustration of the parallel approach that See (2012) describes. The essay named below is about mistakes lost between departments.",
            "Ilustrim i ndërtuar i qasjes paralele që përshkruan See (2012). Eseja e përmendur më poshtë flet për gabimet që humbasin mes departamenteve.",
            "Konstruierte Illustration des parallelen Vorgehens, das See (2012) beschreibt. Der unten genannte Essay handelt von Fehlern, die zwischen Abteilungen verloren gehen."),
          source: ["inspect-see-2012"],
        },
        {
          id: "iv-concept", layer: "concept",
          title: [x("One pair of eyes,", "Një palë sy,", "Zwei Augen"), x("or two", "apo dy", "oder vier")],
          lead: x(
            "In a laboratory test, two inspectors working one after the other found far more than one alone.",
            "Në një provë laboratori, dy kontrollues që punuan njëri pas tjetrit gjetën shumë më tepër se një i vetëm.",
            "In einem Labortest fanden zwei nacheinander arbeitende Prüfer weit mehr als eine Person allein."),
          blocks: [
            { type: "p", text: x(
              "Cymek (2024) asked participants at the Technische Universität Berlin to search 320 images, in four blocks of 80, for rare target letters under slight time pressure. About 20 worked alone and about 40 worked in pairs, the second inspecting after the first. Alone, people found about 40 per cent of the targets. The pairs found 71 per cent. If the work of two people working alone is simply combined, they would be expected to find about 65 per cent, so the pairs did at least as well as two separate checks. The pairs also covered more of each image, 98 against 89 per cent, and raised more false alarms.",
              "Cymek (2024) u kërkoi pjesëmarrësve në Universitetin Teknik të Berlinit të kërkonin në 320 imazhe, në katër blloqe me 80, shkronja të rralla nën një presion të lehtë kohe. Rreth 20 punuan vetëm dhe rreth 40 në çifte, i dyti duke kontrolluar pas të parit. Vetëm, njerëzit gjetën rreth 40 për qind të objektivave. Çiftet gjetën 71 për qind. Nëse puna e dy njerëzve që punojnë vetëm thjesht bashkohet, pritet të gjejnë rreth 65 për qind, kështu që çiftet bënë të paktën aq mirë sa dy kontrolle të veçanta. Çiftet mbuluan edhe më shumë nga çdo imazh, 98 kundrejt 89 për qind, dhe dhanë më shumë alarme të rreme.",
              "Cymek (2024) ließ Teilnehmende an der Technischen Universität Berlin 320 Bilder in vier Blöcken zu 80 unter leichtem Zeitdruck nach seltenen Zielbuchstaben absuchen. Etwa 20 arbeiteten allein, etwa 40 in Paaren, wobei die zweite Person nach der ersten prüfte. Allein fanden Menschen etwa 40 Prozent der Ziele. Die Paare fanden 71 Prozent. Kombiniert man einfach die Arbeit zweier allein Prüfender, wären etwa 65 Prozent zu erwarten; die Paare waren also mindestens so gut wie zwei getrennte Kontrollen. Sie deckten auch mehr von jedem Bild ab, 98 gegenüber 89 Prozent, und lösten mehr Fehlalarme aus.") },
            { type: "columns", max: 100, height: 130, label: x("Targets found, per cent, Cymek (2024), experiment 1", "Objektivat e gjetura, në përqind, Cymek (2024), eksperimenti 1", "Gefundene Ziele in Prozent, Cymek (2024), Experiment 1"), items: [
              { k: x("One person", "Një person", "Eine Person"), v: 40, n: "40%" },
              { k: x("Two alone, combined", "Dy veç e veç, bashkë", "Zwei allein, kombiniert"), v: 65, n: "65%" },
              { k: x("Two in sequence", "Dy njëri pas tjetrit", "Zwei nacheinander"), v: 71, n: "71%", alert: true },
            ] },
          ],
          note: x(
            "Cymek (2024), Scientific Reports, read in full for the Management Review No. 125. 40% and 71% are 39.78% and 70.88% rounded; 65% is the study's own estimate for two independent searchers (64.93%). A laboratory task with letters, not an operational inspection.",
            "Cymek (2024), Scientific Reports, lexuar i plotë për Management Review nr. 125. 40% dhe 71% janë 39,78% dhe 70,88% të rrumbullakosura; 65% është vlerësimi i vetë studimit për dy kërkues të pavarur (64,93%). Një detyrë laboratori me shkronja, jo një kontroll operativ.",
            "Cymek (2024), Scientific Reports, für die Management Review Nr. 125 vollständig gelesen. 40 % und 71 % sind gerundet aus 39,78 % und 70,88 %; 65 % ist die eigene Schätzung der Studie für zwei unabhängig Suchende (64,93 %). Eine Laboraufgabe mit Buchstaben, keine betriebliche Prüfung."),
          source: ["inspect-cymek-2024"],
        },
        {
          id: "iv-evidence", layer: "concept",
          title: [x("The arrangement", "Organizimi", "Die Anordnung"), x("decides the gain", "vendos fitimin", "entscheidet den Gewinn")],
          lead: x(
            "Two inspectors help in almost every arrangement, except the one where each takes half.",
            "Dy kontrollues ndihmojnë pothuajse në çdo organizim, përveç atij ku secili merr gjysmën.",
            "Zwei Prüfer helfen in fast jeder Anordnung, außer wenn jeder die Hälfte übernimmt."),
          blocks: [
            { type: "p", text: x(
              "See (2012) summarises the older studies: two inspectors are better than one in all cases except the parallel approach, where each inspects only part of the output. Detection was best with a two-rejects tactic, in which an item is rejected only if both inspectors reject it independently. In Cymek's second experiment the second person saw marks prepared from the first person's work. The second inspectors searched for less time, 7.02 against 8.89 seconds on average, raised fewer false alarms and the pairs found only about two thirds of the targets. Seeing someone else's result seems to change how carefully the second person looks.",
              "See (2012) përmbledh studimet e vjetra: dy kontrollues janë më mirë se një në të gjitha rastet, përveç qasjes paralele, ku secili kontrollon vetëm një pjesë të prodhimit. Zbulimi ishte më i miri me taktikën e dy refuzimeve, në të cilën një njësi refuzohet vetëm nëse të dy kontrolluesit e refuzojnë në mënyrë të pavarur. Në eksperimentin e dytë të Cymek, personi i dytë pa shënime të përgatitura nga puna e personit të parë. Kontrolluesit e dytë kërkuan më pak kohë, 7,02 kundrejt 8,89 sekondave mesatarisht, dhanë më pak alarme të rreme dhe çiftet gjetën vetëm rreth dy të tretat e objektivave. Të shohësh rezultatin e dikujt tjetër duket se ndryshon sa me kujdes shikon personi i dytë.",
              "See (2012) fasst die älteren Studien zusammen: Zwei Prüfer sind in allen Fällen besser als einer, außer beim parallelen Vorgehen, bei dem jeder nur einen Teil prüft. Am besten war die Entdeckung mit der Zwei-Ablehnungen-Taktik, bei der ein Stück nur verworfen wird, wenn beide es unabhängig ablehnen. In Cymeks zweitem Experiment sah die zweite Person Markierungen aus der Arbeit der ersten. Die zweiten Prüfer suchten kürzer, im Mittel 7,02 gegenüber 8,89 Sekunden, lösten weniger Fehlalarme aus, und die Paare fanden nur etwa zwei Drittel der Ziele. Das Ergebnis eines anderen zu sehen, scheint zu ändern, wie sorgfältig die zweite Person hinsieht.") },
            { type: "cards", cols: 3, items: [
              { h: x("Parallel", "Paralel", "Parallel"), p: x("Each checks half: one look per item.", "Secili kontrollon gjysmën: një shikim për njësi.", "Jeder prüft die Hälfte: ein Blick pro Stück.") },
              { h: x("Sequential, blind", "Njëri pas tjetrit, pa parë", "Nacheinander, blind"), p: x("Two full looks; the second does not see the first.", "Dy shikime të plota; i dyti nuk sheh të parin.", "Zwei volle Blicke; der zweite sieht den ersten nicht.") },
              { h: x("Sequential, open", "Njëri pas tjetrit, i hapur", "Nacheinander, offen"), p: x("Faster second look; it may lean on the first.", "Shikim i dytë më i shpejtë; mund të mbështetet te i pari.", "Schnellerer zweiter Blick; er stützt sich womöglich auf den ersten.") },
            ] },
          ],
          note: x(
            "See (2012), read in full; Cymek (2024), experiment 2, read in full; both for the Management Review No. 125. The cards are an editorial summary.",
            "See (2012), lexuar i plotë; Cymek (2024), eksperimenti 2, lexuar i plotë; të dyja për Management Review nr. 125. Kartat janë përmbledhje e redaksisë.",
            "See (2012), vollständig gelesen; Cymek (2024), Experiment 2, vollständig gelesen; beide für die Management Review Nr. 125. Die Karten sind eine redaktionelle Zusammenfassung."),
          source: ["inspect-see-2012", "inspect-cymek-2024"],
        },
        {
          id: "iv-protocol", layer: "protocol",
          title: [x("Organise", "Organizo", "Vier Augen"), x("the four eyes", "katër sytë", "organisieren")],
          lead: x(
            "Decide how the second person checks, or the time pressure will decide for you.",
            "Vendos si kontrollon personi i dytë, përndryshe presioni i kohës do të vendosë për ty.",
            "Festlegen, wie die zweite Person prüft, sonst entscheidet der Zeitdruck."),
          blocks: [
            { type: "p", text: x(
              "A four-eyes rule needs time in the plan for two full looks. Where that time does not exist, it is better to say so openly and choose a smaller sample checked twice than to keep a rule that people quietly turn into half a check each.",
              "Një rregull me katër sy ka nevojë për kohë në plan për dy shikime të plota. Aty ku kjo kohë nuk ekziston, është më mirë ta thuash hapur dhe të zgjedhësh një mostër më të vogël të kontrolluar dy herë sesa të mbash një rregull që njerëzit e kthejnë në heshtje në gjysmë kontrolli secili.",
              "Eine Vier-Augen-Regel braucht im Plan Zeit für zwei volle Blicke. Wo es diese Zeit nicht gibt, ist es besser, das offen zu sagen und eine kleinere Stichprobe doppelt zu prüfen, als eine Regel zu behalten, die still zu je einer halben Kontrolle wird.") },
            { type: "rows", compact: true, items: [
              { h: x("Full, not split", "E plotë, jo e ndarë", "Voll, nicht geteilt"), p: x("Both people check every item they sign for.", "Të dy kontrollojnë çdo njësi për të cilën nënshkruajnë.", "Beide prüfen jedes Stück, für das sie unterschreiben.") },
              { h: x("Blind where it matters", "Pa parë aty ku ka rëndësi", "Blind, wo es zählt"), p: x("The second count is written before the first is shown.", "Numërimi i dytë shkruhet para se të tregohet i pari.", "Die zweite Zählung wird notiert, bevor die erste gezeigt wird.") },
              { h: x("Time in the plan", "Koha në plan", "Zeit im Plan"), p: x("Staff the check; do not squeeze it into the end of a shift.", "Siguro staf për kontrollin; mos e shtrydh në fund të turnit.", "Die Kontrolle besetzen; nicht ins Schichtende quetschen.") },
              { h: x("Record differences", "Regjistro ndryshimet", "Abweichungen festhalten"), p: x("How often did the two disagree? That is the check working.", "Sa shpesh nuk u pajtuan të dy? Kjo është kontrolli që punon.", "Wie oft waren beide uneins? Das ist die Kontrolle bei der Arbeit.") },
            ] },
            { type: "callout", reading: true, text: x(
              "If the two counts never differ, ask whether two counts are being made.",
              "Nëse dy numërimet nuk ndryshojnë kurrë, pyet nëse po bëhen vërtet dy numërime.",
              "Wenn zwei Zählungen nie abweichen, fragen, ob wirklich zwei gemacht werden.") },
          ],
          note: x(
            "Editorial protocol informed by See (2012) and Cymek (2024); not a counting or audit standard.",
            "Protokoll i redaksisë, i mbështetur te See (2012) dhe Cymek (2024); nuk është standard numërimi ose auditimi.",
            "Redaktionelles Protokoll, gestützt auf See (2012) und Cymek (2024); kein Zähl- oder Prüfstandard."),
          source: ["inspect-see-2012", "inspect-cymek-2024"],
        },
      ],
    },
    {
      id: "ch-v", type: "chapter", numeral: "V",
      title: x("When the scanner checks", "Kur kontrollon skaneri", "Wenn der Scanner prüft"),
      pages: [
        {
          id: "v-scene", layer: "scene", more: "the-scanner-is-a-witness",
          title: [x("The label", "Etiketa", "Das Etikett"), x("on the trolley", "në karrocë", "am Wagen")],
          lead: x(
            "The scanner confirmed every stop. Someone had taped a copy of the depot label to the trolley.",
            "Skaneri konfirmoi çdo ndalesë. Dikush kishte ngjitur një kopje të etiketës së depos në karrocë.",
            "Der Scanner bestätigte jeden Halt. Jemand hatte eine Kopie des Depotetiketts an den Wagen geklebt."),
          blocks: [
            { type: "flag", text: x("Composite last-mile scene, hypothetical, not a documented case", "Skenë e përbërë e miljes së fundit, hipotetike, jo rast i dokumentuar", "Zusammengesetzte Szene der letzten Meile, hypothetisch, kein dokumentierter Fall") },
            { type: "p", text: x(
              "A station requires drivers to scan a code at each building entrance as proof of the delivery location. The codes at several large blocks are faded or behind locked doors, and the scan fails again and again. Each failure costs minutes and a call to the dispatcher. One driver photocopies the codes of the difficult buildings and tapes them to the inside of the trolley. The scans now succeed every time, the dashboard turns green, and the location check has quietly stopped checking anything. Nobody is trying to deceive: the driver is trying to finish the route, and the system has made the honest path slower than the workaround.",
              "Një stacion u kërkon shoferëve të skanojnë një kod në hyrjen e çdo ndërtese si provë të vendit të dorëzimit. Kodet në disa blloqe të mëdha janë zbehur ose janë pas dyerve të mbyllura, dhe skanimi dështon herë pas here. Çdo dështim kushton minuta dhe një telefonatë te dispeçeri. Një shofer i fotokopjon kodet e ndërtesave të vështira dhe i ngjit brenda karrocës. Skanimet tani dalin çdo herë, paneli bëhet i gjelbër, dhe kontrolli i vendndodhjes ka pushuar në heshtje së kontrolluari çdo gjë. Askush nuk po përpiqet të mashtrojë: shoferi po përpiqet të mbarojë rrugën, dhe sistemi e ka bërë rrugën e ndershme më të ngadaltë se shmangien.",
              "Eine Station verlangt von Fahrern, an jedem Hauseingang einen Code als Nachweis des Zustellorts zu scannen. An mehreren großen Blöcken sind die Codes verblasst oder hinter verschlossenen Türen, und der Scan scheitert immer wieder. Jeder Fehlschlag kostet Minuten und einen Anruf bei der Disposition. Ein Fahrer kopiert die Codes der schwierigen Häuser und klebt sie innen an den Wagen. Die Scans gelingen nun jedes Mal, das Dashboard wird grün, und die Ortskontrolle prüft still nichts mehr. Niemand will täuschen: Der Fahrer will die Tour beenden, und das System hat den ehrlichen Weg langsamer gemacht als die Umgehung.") },
            { type: "p", text: x(
              "The scene is constructed; the author's last-mile work gives the setting, not the event. It mirrors workarounds documented with hospital barcode systems. A scanner can be a far better check than a person, but only for what it actually reads.",
              "Skena është e ndërtuar; puna e autorit në miljen e fundit jep mjedisin, jo ngjarjen. Ajo pasqyron shmangie të dokumentuara me sistemet e barkodeve në spitale. Një skaner mund të jetë kontroll shumë më i mirë se një njeri, por vetëm për atë që lexon vërtet.",
              "Die Szene ist konstruiert; die Arbeit des Autors in der letzten Meile liefert das Umfeld, nicht das Ereignis. Sie spiegelt dokumentierte Umgehungen bei Barcodesystemen in Krankenhäusern. Ein Scanner kann eine weit bessere Kontrolle sein als ein Mensch, aber nur für das, was er wirklich liest.") },
            { type: "callout", reading: true, text: x(
              "A green scan proves that a code was read. It does not prove where.",
              "Një skanim i gjelbër provon se u lexua një kod. Nuk provon ku.",
              "Ein grüner Scan beweist, dass ein Code gelesen wurde, nicht wo.") },
          ],
          note: x(
            "Constructed illustration. The workaround resembles one of the 15 types Koppel et al. (2008) documented. The essay named below argues that a scan is a witness to one fact only.",
            "Ilustrim i ndërtuar. Shmangia i ngjan njërit prej 15 llojeve që dokumentuan Koppel et al. (2008). Eseja e përmendur më poshtë argumenton se një skanim është dëshmitar vetëm i një fakti.",
            "Konstruierte Illustration. Die Umgehung ähnelt einer der 15 Arten, die Koppel et al. (2008) dokumentierten. Der unten genannte Essay argumentiert, dass ein Scan nur eine Tatsache bezeugt."),
          source: ["dcheck-koppel-2008"],
        },
        {
          id: "v-concept", layer: "concept",
          title: [x("The scanner catches", "Skaneri kap", "Der Scanner findet"), x("what people miss", "atë që u shpëton njerëzve", "was Menschen übersehen")],
          lead: x(
            "Barcode checking cut errors substantially in one hospital. It did not remove them.",
            "Kontrolli me barkod i uli ndjeshëm gabimet në një spital. Nuk i zhduku.",
            "Barcodeprüfung senkte die Fehler in einem Krankenhaus deutlich. Beseitigt hat sie sie nicht."),
          blocks: [
            { type: "p", text: x(
              "Poon and colleagues (2010) compared medication rounds before and after barcode checking was introduced on the wards of an academic medical centre. They observed 14,041 administrations and reviewed 3,082 order transcriptions. Errors other than timing fell from 11.5 to 6.8 per cent, a relative reduction of 41.4 per cent, and those with potential for harm from 3.1 to 1.6 per cent. Transcription errors, 6.1 per cent before, disappeared. Timing errors fell by 27.3 per cent, but their potential for harm did not change significantly. The authors note that the technology substantially reduced errors but did not eliminate them.",
              "Poon dhe kolegët (2010) krahasuan shpërndarjen e ilaçeve para dhe pas futjes së kontrollit me barkod në repartet e një qendre mjekësore akademike. Ata vëzhguan 14.041 dhënie dhe rishikuan 3.082 rishkrime urdhrash. Gabimet përveç atyre të kohës ranë nga 11,5 në 6,8 për qind, një ulje relative prej 41,4 për qind, dhe ato me potencial dëmi nga 3,1 në 1,6 për qind. Gabimet e rishkrimit, 6,1 për qind më parë, u zhdukën. Gabimet e kohës ranë me 27,3 për qind, por potenciali i tyre për dëm nuk ndryshoi në mënyrë të rëndësishme. Autorët vërejnë se teknologjia i uli ndjeshëm gabimet, por nuk i zhduku.",
              "Poon und Kollegen (2010) verglichen die Medikamentengabe vor und nach Einführung der Barcodeprüfung auf den Stationen eines akademischen Klinikums. Sie beobachteten 14.041 Gaben und prüften 3.082 Übertragungen von Verordnungen. Fehler außer Zeitfehlern sanken von 11,5 auf 6,8 Prozent, relativ um 41,4 Prozent, solche mit Schadenspotenzial von 3,1 auf 1,6 Prozent. Übertragungsfehler, vorher 6,1 Prozent, verschwanden. Zeitfehler sanken um 27,3 Prozent, ihr Schadenspotenzial änderte sich aber nicht signifikant. Die Autoren halten fest, dass die Technik Fehler deutlich senkte, aber nicht beseitigte.") },
            { type: "stats", cols: 3, items: [
              { n: x("11.5% → 6.8%", "11,5% → 6,8%", "11,5 % → 6,8 %"), t: x("errors other than timing", "gabime përveç atyre të kohës", "Fehler außer Zeitfehlern"), by: x("Poon et al. 2010", "Poon et al. 2010", "Poon et al. 2010") },
              { n: x("3.1% → 1.6%", "3,1% → 1,6%", "3,1 % → 1,6 %"), t: x("with potential for harm", "me potencial dëmi", "mit Schadenspotenzial"), by: x("Poon et al. 2010", "Poon et al. 2010", "Poon et al. 2010") },
              { n: x("6.1% → 0", "6,1% → 0", "6,1 % → 0"), t: x("transcription errors", "gabime rishkrimi", "Übertragungsfehler"), by: x("Poon et al. 2010", "Poon et al. 2010", "Poon et al. 2010") },
            ] },
          ],
          note: x(
            "Poon et al. (2010), New England Journal of Medicine 362(18), read in the abstract at PubMed for the Management Review No. 95. A before-and-after study in one medical centre, without a separate control group.",
            "Poon et al. (2010), New England Journal of Medicine 362(18), lexuar në abstraktin në PubMed për Management Review nr. 95. Studim para dhe pas në një qendër mjekësore, pa grup kontrolli të veçantë.",
            "Poon et al. (2010), New England Journal of Medicine 362(18), für die Management Review Nr. 95 im Abstract bei PubMed gelesen. Eine Vorher-nachher-Studie in einem Klinikum, ohne eigene Kontrollgruppe."),
          source: ["dcheck-poon-2010"],
        },
        {
          id: "v-evidence", layer: "concept",
          title: [x("Workarounds", "Shmangiet", "Umgehungen"), x("and trust in the machine", "dhe besimi te makina", "und Vertrauen in die Maschine")],
          lead: x(
            "People bypass checks that slow them down, and lean on checks that seem reliable.",
            "Njerëzit i anashkalojnë kontrollet që i ngadalësojnë, dhe mbështeten te kontrollet që duken të besueshme.",
            "Menschen umgehen Kontrollen, die sie bremsen, und verlassen sich auf Kontrollen, die zuverlässig wirken."),
          blocks: [
            { type: "p", text: x(
              "Koppel and colleagues (2008) studied barcode medication systems at five hospitals between 2003 and 2006. In one month of override logs at four hospitals, 10.3 per cent of documented medication administrations were recorded without a confirming scan. They identified 15 types of workaround: copies of patients' barcodes stuck to carts, door frames or belt rings, one package scanned several times, audio alarms switched off, a second nurse confirming without looking at the medicines. None was malicious, and the logged reasons included missing or unreadable barcodes. Parasuraman and Manzey (2010) reviewed the other side. Complacency with automation appears when other tasks compete for attention, in novices and experts alike, and practice does not simply remove it; automation bias, missing or following errors of an imperfect aid, is not prevented by training or instructions.",
              "Koppel dhe kolegët (2008) studiuan sistemet e barkodeve për ilaçet në pesë spitale mes 2003 dhe 2006. Në regjistrat e anashkalimeve për një muaj në katër spitale, 10,3 për qind e dhënieve të dokumentuara të ilaçeve u regjistruan pa skanim konfirmues. Ata gjetën 15 lloje shmangiesh: kopje të barkodeve të pacientëve të ngjitura në karroca, kasa dyersh ose rripa, një paketë e skanuar disa herë, alarme zanore të fikura, një infermiere e dytë që konfirmon pa i parë ilaçet. Asnjëra nuk ishte me qëllim të keq, dhe arsyet e regjistruara përfshinin barkode që mungonin ose ishin të palexueshme. Parasuraman dhe Manzey (2010) shqyrtuan anën tjetër. Vetëkënaqësia me automatizimin shfaqet kur detyra të tjera konkurrojnë për vëmendje, te fillestarët dhe ekspertët njësoj, dhe praktika nuk e heq thjesht; anshmëria ndaj automatizimit, humbja ose ndjekja e gabimeve të një mjeti të papërsosur, nuk parandalohet me trajnim ose udhëzime.",
              "Koppel und Kollegen (2008) untersuchten Barcodesysteme für Medikamente in fünf Krankenhäusern zwischen 2003 und 2006. In einem Monat Übersteuerungsprotokolle von vier Krankenhäusern wurden 10,3 Prozent der dokumentierten Gaben ohne bestätigenden Scan erfasst. Sie fanden 15 Arten von Umgehungen: Kopien von Patientenbarcodes an Wagen, Türrahmen oder Gürtelringen, eine Packung mehrfach gescannt, abgeschaltete Tonalarme, eine zweite Pflegekraft, die bestätigt, ohne die Medikamente anzusehen. Keine war böswillig, und zu den protokollierten Gründen gehörten fehlende oder unlesbare Barcodes. Parasuraman und Manzey (2010) beschrieben die andere Seite. Selbstzufriedenheit mit der Automatik tritt auf, wenn andere Aufgaben um Aufmerksamkeit konkurrieren, bei Laien wie Fachleuten, und Übung beseitigt sie nicht einfach; der Automatisierungsbias, das Übersehen oder Befolgen von Fehlern einer unvollkommenen Hilfe, lässt sich durch Schulung oder Anweisungen nicht verhindern.") },
            { type: "cards", cols: 2, items: [
              { h: x("Bypass", "Anashkalimi", "Umgehung"), p: x("The check is slower than the work: people route around it.", "Kontrolli është më i ngadaltë se puna: njerëzit e anashkalojnë.", "Die Kontrolle ist langsamer als die Arbeit: Man umgeht sie.") },
              { h: x("Complacency", "Vetëkënaqësia", "Selbstzufriedenheit"), p: x("The machine checks: people stop looking behind it.", "Makina kontrollon: njerëzit ndalojnë së shikuari pas saj.", "Die Maschine prüft: Man schaut nicht mehr dahinter.") },
            ] },
          ],
          note: x(
            "Koppel et al. (2008), JAMIA 15(4), read in full for the Management Review No. 95; Parasuraman and Manzey (2010), Human Factors 52(3), read in its abstract. Volume 3 of this treatise deals with automation more broadly.",
            "Koppel et al. (2008), JAMIA 15(4), lexuar i plotë për Management Review nr. 95; Parasuraman dhe Manzey (2010), Human Factors 52(3), lexuar në abstraktin e tij. Vëllimi 3 i këtij traktati e trajton automatizimin më gjerësisht.",
            "Koppel et al. (2008), JAMIA 15(4), für die Management Review Nr. 95 vollständig gelesen; Parasuraman und Manzey (2010), Human Factors 52(3), im Abstract gelesen. Band 3 dieses Traktats behandelt Automatisierung breiter."),
          source: ["dcheck-koppel-2008", "look-parasuraman-manzey-2010"],
        },
        {
          id: "v-protocol", layer: "protocol",
          title: [x("Look behind", "Shiko pas", "Hinter den"), x("the green light", "dritës së gjelbër", "grünen Haken schauen")],
          lead: x(
            "Treat every bypass as information about the check, not only as a breach.",
            "Trajtoje çdo anashkalim si informacion për kontrollin, jo vetëm si shkelje.",
            "Jede Umgehung als Information über die Kontrolle behandeln, nicht nur als Verstoß."),
          blocks: [
            { type: "p", text: x(
              "A technical check needs its own monitoring. The override rate, the reasons people give and a walk along the process at the busiest hour show whether the scan still reads what it was meant to read. When a workaround appears, the first question is what made the honest path harder.",
              "Një kontroll teknik ka nevojë për monitorimin e vet. Norma e anashkalimeve, arsyet që japin njerëzit dhe një shëtitje përgjatë procesit në orën më të ngarkuar tregojnë nëse skanimi lexon ende atë që duhej të lexonte. Kur shfaqet një shmangie, pyetja e parë është çfarë e bëri më të vështirë rrugën e ndershme.",
              "Eine technische Kontrolle braucht ihre eigene Überwachung. Die Übersteuerungsquote, die genannten Gründe und ein Gang entlang des Prozesses zur Spitzenstunde zeigen, ob der Scan noch liest, was er lesen sollte. Taucht eine Umgehung auf, lautet die erste Frage, was den ehrlichen Weg schwerer gemacht hat.") },
            { type: "steps", items: [
              { h: x("Count overrides", "Numëro anashkalimet", "Übersteuerungen zählen"), p: x("Manual entries, skipped scans, repeated scans of one code.", "Hyrje me dorë, skanime të kapërcyera, skanime të përsëritura të një kodi.", "Manuelle Eingaben, ausgelassene Scans, mehrfach gescannte Codes.") },
              { h: x("Ask why", "Pyet pse", "Nach dem Warum fragen"), p: x("Unreadable label, no signal, no time? Fix that first.", "Etiketë e palexueshme, pa sinjal, pa kohë? Ndreqe atë së pari.", "Unlesbares Etikett, kein Netz, keine Zeit? Zuerst das beheben.") },
              { h: x("Walk the process", "Ec përgjatë procesit", "Den Prozess abgehen"), p: x("At peak, where the scan happens, not at the screen.", "Në pik, aty ku bëhet skanimi, jo para ekranit.", "Zur Spitze dort, wo gescannt wird, nicht am Bildschirm.") },
              { h: x("Keep one human look", "Mbaj një shikim njerëzor", "Einen menschlichen Blick behalten"), p: x("For what the scanner cannot read: condition, place, person.", "Për atë që skaneri nuk e lexon: gjendjen, vendin, personin.", "Für das, was der Scanner nicht liest: Zustand, Ort, Person.") },
            ] },
            { type: "callout", reading: true, text: x(
              "A workaround is the team telling you where the check does not fit the work.",
              "Një shmangie është ekipi që të tregon ku kontrolli nuk i përshtatet punës.",
              "Eine Umgehung ist das Team, das zeigt, wo die Kontrolle nicht zur Arbeit passt.") },
          ],
          note: x(
            "Editorial protocol informed by Koppel et al. (2008) and Parasuraman and Manzey (2010); it is not a monitoring of individual drivers and needs the usual consultation where data about employees are involved.",
            "Protokoll i redaksisë, i mbështetur te Koppel et al. (2008) dhe Parasuraman e Manzey (2010); nuk është monitorim i shoferëve individualë dhe ka nevojë për konsultimin e zakonshëm aty ku përfshihen të dhëna për punonjësit.",
            "Redaktionelles Protokoll, gestützt auf Koppel et al. (2008) sowie Parasuraman und Manzey (2010); keine Überwachung einzelner Fahrer, und wo Beschäftigtendaten betroffen sind, mit der üblichen Mitbestimmung."),
          source: ["dcheck-koppel-2008", "look-parasuraman-manzey-2010"],
        },
      ],
    },
    {
      id: "ch-vi", type: "chapter", numeral: "VI",
      title: x("Checking at the source", "Kontrolli në burim", "Prüfen an der Quelle"),
      pages: [
        {
          id: "vi-scene", layer: "scene", more: "design-the-mistake-out",
          title: [x("Two springs", "Dy susta", "Zwei Federn"), x("on a small dish", "në një pjatë të vogël", "auf einem kleinen Teller")],
          lead: x(
            "Telling the workers to be careful helped for a while. A small dish solved the problem.",
            "T'u thuhej punëtorëve të ishin të kujdesshëm ndihmoi për pak kohë. Një pjatë e vogël e zgjidhi problemin.",
            "Den Arbeitern Sorgfalt einzuschärfen half eine Weile. Ein kleiner Teller löste das Problem."),
          blocks: [
            { type: "flag", text: x("Reported case, as Shigeo Shingo tells it in Zero Quality Control (1986), without independent record", "Rast i raportuar, siç e tregon Shigeo Shingo te Zero Quality Control (1986), pa dëshmi të pavarur", "Berichteter Fall, wie Shigeo Shingo ihn in Zero Quality Control (1986) erzählt, ohne unabhängigen Beleg") },
            { type: "p", text: x(
              "In 1961, Shingo writes, he visited Yamada Electric in Nagoya. The plant assembled a small switch with two push buttons for its parent company, with a spring under each button. Now and then a worker forgot a spring. When the customer found a switch without one, Yamada had to send an inspector to check every switch delivered. Telling the workers to be careful improved things for a while, then it happened again. Shingo watched a worker miss a spring and asked the department head what it means for a human being to forget something. The change was simple: at the start of each operation the worker took two springs from the box of hundreds and put them on a small dish. If a spring was left on the dish after assembly, the worker knew at once that one was missing and corrected it. According to Shingo, the missing springs stopped and the complaints ended.",
              "Në 1961, shkruan Shingo, ai vizitoi Yamada Electric në Nagoya. Fabrika montonte një çelës të vogël me dy butona për kompaninë mëmë, me një sustë nën secilin buton. Herë pas here një punëtor e harronte një sustë. Kur klienti gjente një çelës pa sustë, Yamada duhej të dërgonte një inspektor për të kontrolluar çdo çelës të dorëzuar. T'u thuhej punëtorëve të ishin të kujdesshëm i përmirësoi gjërat për pak kohë, pastaj ndodhte përsëri. Shingo pa një punëtor që harroi një sustë dhe e pyeti shefin e departamentit çfarë do të thotë për një qenie njerëzore të harrojë diçka. Ndryshimi ishte i thjeshtë: në fillim të çdo operacioni punëtori merrte dy susta nga kutia me qindra dhe i vinte në një pjatë të vogël. Nëse mbetej një sustë në pjatë pas montimit, punëtori e kuptonte menjëherë se mungonte një dhe e korrigjonte. Sipas Shingo-s, sustat nuk munguan më dhe ankesat morën fund.",
              "1961, schreibt Shingo, besuchte er Yamada Electric in Nagoya. Das Werk montierte für den Mutterkonzern einen kleinen Schalter mit zwei Drucktasten, mit einer Feder unter jeder Taste. Ab und zu vergaß ein Arbeiter eine Feder. Fand der Kunde einen Schalter ohne Feder, musste Yamada einen Prüfer schicken, der jeden gelieferten Schalter kontrollierte. Die Ermahnung zur Sorgfalt half eine Weile, dann passierte es wieder. Shingo sah einen Arbeiter eine Feder vergessen und fragte den Abteilungsleiter, was es für einen Menschen heißt, etwas zu vergessen. Die Änderung war einfach: Zu Beginn jedes Arbeitsgangs nahm der Arbeiter zwei Federn aus der Kiste mit Hunderten und legte sie auf einen kleinen Teller. Lag nach der Montage noch eine Feder auf dem Teller, wusste er sofort, dass eine fehlte, und korrigierte es. Laut Shingo fehlten danach keine Federn mehr, und die Reklamationen hörten auf.") },
            { type: "p", text: x(
              "The case is Shingo's own account; there is no independent record of the plant's figures. It is included because it shows a move that no amount of inspection can make: the check left the end of the line and became part of the work.",
              "Rasti është rrëfimi i vetë Shingo-s; nuk ka dëshmi të pavarur për shifrat e fabrikës. Përfshihet sepse tregon një lëvizje që asnjë sasi kontrolli nuk mund ta bëjë: kontrolli u largua nga fundi i linjës dhe u bë pjesë e punës.",
              "Der Fall ist Shingos eigener Bericht; unabhängige Belege zu den Zahlen des Werks gibt es nicht. Er steht hier, weil er einen Schritt zeigt, den keine Menge an Prüfung leisten kann: Die Kontrolle verließ das Ende der Linie und wurde Teil der Arbeit.") },
            { type: "callout", reading: true, text: x(
              "The inspector checked the switches. The dish checked the work.",
              "Inspektori kontrollonte çelësat. Pjata kontrollonte punën.",
              "Der Prüfer prüfte die Schalter. Der Teller prüfte die Arbeit.") },
          ],
          note: x(
            "Shingo (1986), chapter 4, pages 42–45, read in a scan of the book for the Management Review No. 46; the question to the department head is quoted in our translation. The essay named below is about designing the mistake out.",
            "Shingo (1986), kapitulli 4, faqet 42–45, lexuar në një skanim të librit për Management Review nr. 46; pyetja drejtuar shefit të departamentit citohet në përkthimin tonë. Eseja e përmendur më poshtë flet për projektimin që e largon gabimin.",
            "Shingo (1986), Kapitel 4, Seiten 42–45, für die Management Review Nr. 46 in einem Scan des Buches gelesen; die Frage an den Abteilungsleiter in unserer Übersetzung. Der unten genannte Essay handelt davon, den Fehler wegzukonstruieren."),
          source: ["pokayoke-shingo-1986"],
        },
        {
          id: "vi-concept", layer: "concept",
          title: [x("Find defects,", "Gjej defektet,", "Fehler finden,"), x("or stop errors", "apo ndalo gabimet", "oder Irrtümer stoppen")],
          lead: x(
            "Inspection at the end sorts good from bad. Inspection at the source stops errors becoming defects.",
            "Kontrolli në fund ndan të mirën nga e keqja. Kontrolli në burim i ndalon gabimet të bëhen defekte.",
            "Prüfung am Ende trennt Gut von Schlecht. Prüfung an der Quelle verhindert, dass Irrtümer zu Fehlern werden."),
          blocks: [
            { type: "p", text: x(
              "Shingo distinguished three kinds of inspection. Judgement inspection sorts finished products and does not lower the defect rate. Informative inspection, through statistics, checks by the next process and self-checks, reduces it. Source inspection looks at the conditions that cause defects and acts before an error becomes a defect. His starting point: defects arise because errors are made, and errors cannot all be avoided. He reports a television plant where the in-process defect rate stood at 15 per cent, fell to 6.5 per cent with statistical quality control and then stuck; after checks by each next process it fell to 0.65 per cent within months. At Arakawa Auto Body, he writes, defects fell from 3.5 to 0.01 per cent within two years, mainly through mistake-proofing devices.",
              "Shingo dalloi tri lloje kontrolli. Kontrolli i gjykimit ndan produktet e gatshme dhe nuk e ul normën e defekteve. Kontrolli informues, me statistika, kontrolle nga procesi pasardhës dhe vetëkontrolle, e ul atë. Kontrolli në burim shikon kushtet që shkaktojnë defektet dhe vepron para se një gabim të bëhet defekt. Pika e tij e nisjes: defektet lindin sepse bëhen gabime, dhe gabimet nuk mund të shmangen të gjitha. Ai raporton një fabrikë televizorësh ku norma e defekteve në proces ishte 15 për qind, ra në 6,5 për qind me kontrollin statistikor të cilësisë dhe pastaj ngeci; pas kontrolleve nga çdo proces pasardhës ra në 0,65 për qind brenda pak muajve. Te Arakawa Auto Body, shkruan ai, defektet ranë nga 3,5 në 0,01 për qind brenda dy vjetëve, kryesisht falë pajisjeve kundër gabimeve.",
              "Shingo unterschied drei Arten der Prüfung. Die urteilende Prüfung sortiert fertige Produkte und senkt die Fehlerquote nicht. Die informierende Prüfung, durch Statistik, Kontrolle im Folgeprozess und Selbstkontrolle, senkt sie. Die Quellenprüfung betrachtet die Bedingungen, die Fehler verursachen, und handelt, bevor ein Irrtum zum Fehler wird. Sein Ausgangspunkt: Fehler entstehen, weil Irrtümer passieren, und nicht alle Irrtümer lassen sich vermeiden. Er berichtet von einem Fernsehwerk, in dem die Fehlerquote im Prozess bei 15 Prozent lag, mit statistischer Qualitätskontrolle auf 6,5 Prozent fiel und dann stagnierte; nach Kontrollen durch den jeweils folgenden Prozess fiel sie binnen Monaten auf 0,65 Prozent. Bei Arakawa Auto Body, schreibt er, sanken die Fehler binnen zwei Jahren von 3,5 auf 0,01 Prozent, vor allem durch Vorrichtungen gegen Fehlhandlungen.") },
            { type: "stats", cols: 3, items: [
              { n: "15%", t: x("in-process defects, television plant", "defekte në proces, fabrika e televizorëve", "Fehler im Prozess, Fernsehwerk"), by: x("Shingo 1986", "Shingo 1986", "Shingo 1986") },
              { n: x("6.5%", "6,5%", "6,5 %"), t: x("with statistical quality control, then stuck", "me kontroll statistikor, pastaj ngeci", "mit statistischer Kontrolle, dann Stillstand"), by: x("Shingo 1986", "Shingo 1986", "Shingo 1986") },
              { n: x("0.65%", "0,65%", "0,65 %"), t: x("after checks by each next process", "pas kontrolleve nga çdo proces pasardhës", "nach Kontrollen durch den Folgeprozess"), by: x("Shingo 1986", "Shingo 1986", "Shingo 1986") },
            ] },
            { type: "p", text: x(
              "Grout (2007) gives the order of preference: preventing a mistake is usually better than detecting it, and forced control, shutdown, warning and sensory alert are preferred in that order. He also warns that the devices themselves sometimes fail and need maintenance and inspection: mistake-proof the mistake-proofing.",
              "Grout (2007) jep rendin e preferencës: parandalimi i një gabimi zakonisht është më i mirë se zbulimi i tij, dhe kontrolli i detyruar, ndalimi, paralajmërimi dhe sinjali shqisor preferohen në këtë rend. Ai paralajmëron gjithashtu se vetë pajisjet nganjëherë dështojnë dhe kanë nevojë për mirëmbajtje dhe kontroll: mbroje nga gabimi edhe mbrojtjen nga gabimi.",
              "Grout (2007) nennt die Rangfolge: Einen Fehler zu verhindern ist meist besser, als ihn zu entdecken, und erzwungene Kontrolle, Abschaltung, Warnung und Sinnessignal sind in dieser Reihenfolge vorzuziehen. Er warnt auch, dass die Vorrichtungen selbst manchmal versagen und Wartung und Prüfung brauchen: die Fehlersicherung gegen Fehler sichern.") },
          ],
          note: x(
            "Shingo (1986), chapters 4–6, read in a scan; Grout (2007), AHRQ, read in full; both for the Management Review No. 46. Shingo's plant figures are his own reports. The television plant fell further, to 0.016% at the final process; the page gives the in-process figures.",
            "Shingo (1986), kapitujt 4–6, lexuar në një skanim; Grout (2007), AHRQ, lexuar i plotë; të dyja për Management Review nr. 46. Shifrat e fabrikave janë raportet e vetë Shingo-s. Fabrika e televizorëve ra edhe më poshtë, në 0,016% te procesi i fundit; faqja jep shifrat në proces.",
            "Shingo (1986), Kapitel 4–6, in einem Scan gelesen; Grout (2007), AHRQ, vollständig gelesen; beide für die Management Review Nr. 46. Die Werkszahlen sind Shingos eigene Berichte. Das Fernsehwerk fiel im letzten Prozess weiter auf 0,016 %; die Seite nennt die Werte im Prozess."),
          source: ["pokayoke-shingo-1986", "pokayoke-grout-2007"],
        },
        {
          id: "vi-protocol", layer: "protocol",
          title: [x("A 30-day", "Një rishikim 30-ditor", "Eine 30-Tage-"), x("check review", "i kontrolleve", "Prüfung der Kontrollen")],
          lead: x(
            "List the checks, measure one, redesign one, and remove one that adds nothing.",
            "Listo kontrollet, mat njërin, ridizajno njërin, dhe hiq njërin që nuk shton asgjë.",
            "Kontrollen auflisten, eine messen, eine umgestalten und eine streichen, die nichts bringt."),
          blocks: [
            { type: "p", text: x(
              "The review ties the chapters together. It starts from the checks that already exist, not from a new one. Most operations have collected them over years, each the answer to an old incident, and few have asked which still catch anything.",
              "Rishikimi i lidh kapitujt bashkë. Nis nga kontrollet që ekzistojnë tashmë, jo nga një i ri. Shumica e operacioneve i kanë mbledhur gjatë viteve, secili përgjigje ndaj një incidenti të vjetër, dhe pak kanë pyetur cilat kapin ende diçka.",
              "Die Prüfung verbindet die Kapitel. Sie beginnt bei den vorhandenen Kontrollen, nicht bei einer neuen. Die meisten Betriebe haben sie über Jahre gesammelt, jede die Antwort auf einen alten Vorfall, und wenige haben gefragt, welche noch etwas finden.") },
            { type: "steps", items: [
              { h: x("Day 0 · list", "Dita 0 · listo", "Tag 0 · auflisten"), p: x("Every check, its reason, its time and what it found last month.", "Çdo kontroll, arsyeja, koha dhe çfarë gjeti muajin e kaluar.", "Jede Kontrolle, ihr Grund, ihre Zeit und ihr Fund im Vormonat.") },
              { h: x("Day 7 · measure", "Dita 7 · mat", "Tag 7 · messen"), p: x("Seed known faults into one check (chapter I).", "Fut gabime të njohura në një kontroll (kapitulli I).", "Bekannte Fehler in eine Kontrolle einschleusen (Kapitel I).") },
              { h: x("Day 14 · redesign", "Dita 14 · ridizajno", "Tag 14 · umgestalten"), p: x("Conditions, independence or a source check for one.", "Kushtet, pavarësia ose një kontroll në burim për njërin.", "Bedingungen, Unabhängigkeit oder Quellenprüfung für eine.") },
              { h: x("Day 30 · decide", "Dita 30 · vendos", "Tag 30 · entscheiden"), p: x("Keep, change or remove; write down why.", "Mbaje, ndryshoje ose hiqe; shkruaj pse.", "Behalten, ändern oder streichen; Begründung notieren.") },
            ] },
            { type: "callout", reading: true, text: x(
              "Every check costs attention. Spend it where it catches something.",
              "Çdo kontroll kushton vëmendje. Shpenzoje aty ku kap diçka.",
              "Jede Kontrolle kostet Aufmerksamkeit. Sie gehört dorthin, wo sie etwas findet.") },
          ],
          note: x(
            "Editorial protocol informed by See (2012), the ISMP (2019), Shingo (1986) and Grout (2007); not a quality-management standard. Removing a legally required check is never an option of this review.",
            "Protokoll i redaksisë, i mbështetur te See (2012), ISMP (2019), Shingo (1986) dhe Grout (2007); nuk është standard i menaxhimit të cilësisë. Heqja e një kontrolli të kërkuar me ligj nuk është kurrë opsion i këtij rishikimi.",
            "Redaktionelles Protokoll, gestützt auf See (2012), das ISMP (2019), Shingo (1986) und Grout (2007); kein Qualitätsmanagementstandard. Eine gesetzlich vorgeschriebene Kontrolle zu streichen, ist nie eine Option dieser Prüfung."),
          source: ["inspect-see-2012", "dcheck-ismp-2019", "pokayoke-shingo-1986", "pokayoke-grout-2007"],
        },
      ],
    },
    {
      id: "tool", tool: "/tools/poka-yoke/",
      kicker: x("Field tool", "Mjeti i terrenit", "Werkzeug vor Ort"),
      title: [x("One card.", "Një kartë.", "Eine Karte."), x("One check.", "Një kontroll.", "Eine Kontrolle.")],
      lead: x(
        "The Check Design Card: a review of one existing check, done where the check happens. Not an audit of people; it records no names and no personal data of customers or staff.",
        "Karta e projektimit të kontrollit: një rishikim i një kontrolli ekzistues, i bërë aty ku ndodh kontrolli. Nuk është auditim i njerëzve; nuk regjistron emra dhe asnjë të dhënë personale të klientëve ose stafit.",
        "Die Karte der Prüfgestaltung: die Durchsicht einer bestehenden Kontrolle, dort, wo sie stattfindet. Keine Prüfung von Menschen; sie erfasst keine Namen und keine personenbezogenen Daten von Kunden oder Personal."),
      blocks: [
        { type: "form", items: [
          { h: x("The check", "Kontrolli", "Die Kontrolle"), hint: x("what is checked, by whom (role), at which step, since when and why?", "çfarë kontrollohet, nga kush (roli), në cilin hap, që kur dhe pse?", "was wird geprüft, von wem (Rolle), in welchem Schritt, seit wann und warum?") },
          { h: x("What it found", "Çfarë gjeti", "Was sie fand"), hint: x("finds last month, and what got through anyway.", "gjetjet muajin e kaluar, dhe çfarë kaloi gjithsesi.", "Funde im Vormonat und was trotzdem durchkam.") },
          { h: x("Conditions", "Kushtet", "Bedingungen"), hint: x("time per item, light, view, how rare the fault, how long in one go.", "koha për njësi, drita, pamja, sa i rrallë gabimi, sa gjatë rresht.", "Zeit pro Stück, Licht, Sicht, Seltenheit des Fehlers, Dauer am Stück.") },
          { h: x("Independence", "Pavarësia", "Unabhängigkeit"), hint: x("does the second person work from the source or from the first answer?", "a punon personi i dytë nga burimi apo nga përgjigjja e parë?", "arbeitet die zweite Person von der Quelle oder von der ersten Antwort aus?") },
          { h: x("Machine and bypass", "Makina dhe anashkalimi", "Maschine und Umgehung"), hint: x("what does the scanner read, and how often is it bypassed, and why?", "çfarë lexon skaneri, sa shpesh anashkalohet, dhe pse?", "was liest der Scanner, wie oft wird er umgangen, und warum?") },
          { h: x("Source", "Burimi", "Quelle"), hint: x("could the error be stopped where it starts: a dish, a guide, a stop?", "a mund të ndalet gabimi aty ku nis: një pjatë, një udhëzues, një ndalesë?", "ließe sich der Irrtum an der Quelle stoppen: ein Teller, eine Führung, ein Stopp?") },
          { h: x("Decision", "Vendimi", "Entscheidung"), hint: x("keep, change or remove, who owns it, and when it is reviewed again.", "mbaje, ndryshoje ose hiqe, kush e ka në dorë, dhe kur rishikohet sërish.", "behalten, ändern oder streichen, wer verantwortet es, und wann wird erneut geprüft.") },
        ] },
      ],
      note: x(
        "Decision gate: checks required by law, by a customer contract or for safety are changed only through the authorised process. The card is an editorial proposal; the Poka-yoke tool on this site keeps a register of mistake-proofing devices with a deliberate-error test, which fits the last questions of this card.",
        "Pika e vendimit: kontrollet e kërkuara me ligj, me kontratë klienti ose për sigurinë ndryshohen vetëm përmes procesit të autorizuar. Karta është propozim i redaksisë; mjeti Poka-yoke në këtë faqe mban një regjistër të pajisjeve kundër gabimeve me një test me gabim të qëllimshëm, që u përshtatet pyetjeve të fundit të kësaj karte.",
        "Entscheidungspunkt: Gesetzlich, vertraglich oder aus Sicherheitsgründen vorgeschriebene Kontrollen werden nur über den freigegebenen Prozess geändert. Die Karte ist ein redaktioneller Vorschlag; das Werkzeug Poka-yoke auf dieser Seite führt ein Register von Vorrichtungen gegen Fehlhandlungen mit einem Test durch absichtlichen Fehler, passend zu den letzten Fragen dieser Karte."),
      source: ["inspect-see-2012", "pokayoke-grout-2007"],
    },
    {
      id: "closing",
      kicker: x("Closing essay", "Eseja e mbylljes", "Schlussessay"),
      title: [x("The check", "Kontrolli", "Die Kontrolle,"), x("nobody tested", "që nuk e provoi askush", "die niemand prüfte")],
      lead: x(
        "Operations rarely ask what their checks catch. They ask only whether they were done.",
        "Operacionet rrallë pyesin çfarë kapin kontrollet e tyre. Pyesin vetëm nëse u bënë.",
        "Betriebe fragen selten, was ihre Kontrollen finden, sondern nur, ob sie gemacht wurden."),
      blocks: [
        { type: "p", text: x(
          "The first seventeen volumes of this treatise followed the work: how it is seen, measured, handed over, protected, staffed, supplied and waited for. The eighteenth looks at the moment the work is checked. Checks are among the most trusted tools of operations, and for good reason: a careful look catches what a rushed hand misses. The research does not say otherwise. It says that the look has limits. Qualified inspectors with all the time they need find most defects but not all. The rarer the fault and the faster the line, the more gets through. A second person adds most when they work alone from the source, and adds little when they are told the answer or take half the shelves. A scanner reads codes far better than people, and people route around it when it slows them. None of this calls for fewer checks by reflex. It calls for treating each check as a piece of work that can be measured, designed and, where possible, moved to the place where the error begins. The signature records that someone looked. Only the operation can find out what that look is worth.",
          "Shtatëmbëdhjetë vëllimet e para të këtij traktati ndoqën punën: si shihet, si matet, si dorëzohet, si mbrohet, si pajiset me staf, si furnizohet dhe si pritet. I tetëmbëdhjeti shikon momentin kur puna kontrollohet. Kontrollet janë ndër mjetet më të besuara të operacioneve, dhe me të drejtë: një shikim i kujdesshëm kap atë që i shpëton një dore të nxituar. Kërkimi nuk thotë ndryshe. Thotë se shikimi ka kufij. Kontrollues të kualifikuar me gjithë kohën që u duhet gjejnë shumicën e defekteve, por jo të gjitha. Sa më i rrallë gabimi dhe sa më e shpejtë linja, aq më shumë kalon. Një person i dytë shton më shumë kur punon vetë nga burimi, dhe shton pak kur i thuhet përgjigjja ose merr gjysmën e rafteve. Një skaner i lexon kodet shumë më mirë se njerëzit, dhe njerëzit e anashkalojnë kur i ngadalëson. Asgjë nga këto nuk kërkon më pak kontrolle si refleks. Kërkon që çdo kontroll të trajtohet si një copë pune që mund të matet, të projektohet dhe, aty ku është e mundur, të çohet në vendin ku nis gabimi. Nënshkrimi regjistron se dikush shikoi. Vetëm operacioni mund të zbulojë sa vlen ai shikim.",
          "Die ersten siebzehn Bände dieses Traktats folgten der Arbeit: wie sie gesehen, gemessen, übergeben, geschützt, besetzt, versorgt und erwartet wird. Der achtzehnte betrachtet den Moment, in dem die Arbeit geprüft wird. Kontrollen gehören zu den vertrautesten Werkzeugen des Betriebs, und das zu Recht: Ein sorgfältiger Blick findet, was einer eiligen Hand entgeht. Die Forschung sagt nichts anderes. Sie sagt, dass der Blick Grenzen hat. Qualifizierte Prüfer mit aller nötigen Zeit finden die meisten Fehler, aber nicht alle. Je seltener der Fehler und je schneller die Linie, desto mehr kommt durch. Eine zweite Person bringt am meisten, wenn sie allein von der Quelle aus arbeitet, und wenig, wenn man ihr die Antwort sagt oder sie die Hälfte der Regale übernimmt. Ein Scanner liest Codes weit besser als Menschen, und Menschen umgehen ihn, wenn er sie bremst. Nichts davon verlangt reflexhaft weniger Kontrollen. Es verlangt, jede Kontrolle als Arbeit zu behandeln, die man messen, gestalten und, wo möglich, an den Ort verlegen kann, an dem der Irrtum beginnt. Die Unterschrift belegt, dass jemand hingesehen hat. Was dieser Blick wert ist, kann nur der Betrieb herausfinden.") },
        { type: "callout", reading: true, text: x(
          "Do not ask whether the check was done. Ask what it would have found.",
          "Mos pyet nëse u bë kontrolli. Pyet çfarë do të kishte gjetur.",
          "Nicht fragen, ob die Kontrolle gemacht wurde, sondern was sie gefunden hätte.") },
      ],
      note: x(
        "Editorial essay. No check, error or defect is attributed to any named employer or person.",
        "Ese e redaksisë. Asnjë kontroll, gabim ose defekt nuk i atribuohet ndonjë punëdhënësi ose personi me emër.",
        "Redaktioneller Essay. Keine Kontrolle, kein Irrtum und kein Fehler wird einem benannten Arbeitgeber oder einer Person zugeschrieben."),
    },
    {
      id: "method",
      kicker: x("Method", "Metoda", "Methode"),
      title: [x("Where the evidence", "Nga vjen", "Woher die Belege"), x("comes from", "prova", "kommen")],
      lead: x(
        "An evidence-informed editorial synthesis, not original field research: fifteen sources, from reviews and a practitioner's book to experiments and field studies, each with its limits. Scenes, protocols and the card are editorial.",
        "Një sintezë editoriale e mbështetur në prova, jo kërkim origjinal në terren: pesëmbëdhjetë burime, nga rishikime dhe një libër praktiku te eksperimente dhe studime në terren, secili me kufijtë e vet. Skenat, protokollet dhe karta janë të redaksisë.",
        "Eine evidenzgestützte redaktionelle Synthese, keine eigene Feldforschung: fünfzehn Quellen, von Übersichten und einem Praxisbuch bis zu Experimenten und Feldstudien, jede mit ihren Grenzen. Szenen, Protokolle und die Karte sind redaktionell."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Reviews and guidance", "Rishikime dhe udhëzime", "Übersichten und Leitfäden"), p: x("See (2012); ISMP (2019); Koyama et al. (2020), 13 studies; Parasuraman and Manzey (2010); Grout (2007).", "See (2012); ISMP (2019); Koyama et al. (2020), 13 studime; Parasuraman dhe Manzey (2010); Grout (2007).", "See (2012); ISMP (2019); Koyama et al. (2020), 13 Studien; Parasuraman und Manzey (2010); Grout (2007).") },
          { h: x("Experiments", "Eksperimente", "Experimente"), p: x("See (2015), 82 inspectors; Cymek (2024); Wolfe et al. (2007); Drew et al. (2013), 24 radiologists; Wolfe et al. (2013), 125 screeners.", "See (2015), 82 kontrollues; Cymek (2024); Wolfe et al. (2007); Drew et al. (2013), 24 radiologë; Wolfe et al. (2013), 125 kontrollorë.", "See (2015), 82 Prüfer; Cymek (2024); Wolfe et al. (2007); Drew et al. (2013), 24 Radiologen; Wolfe et al. (2013), 125 Kontrolleure.") },
          { h: x("Field studies", "Studime në terren", "Feldstudien"), p: x("Evans et al. (2013), one hospital; Westbrook et al. (2020), one hospital; Poon et al. (2010), one medical centre; Koppel et al. (2008), five hospitals.", "Evans et al. (2013), një spital; Westbrook et al. (2020), një spital; Poon et al. (2010), një qendër mjekësore; Koppel et al. (2008), pesë spitale.", "Evans et al. (2013), ein Krankenhaus; Westbrook et al. (2020), ein Krankenhaus; Poon et al. (2010), ein Klinikum; Koppel et al. (2008), fünf Krankenhäuser.") },
          { h: x("Practitioner's account", "Rrëfim praktiku", "Praxisbericht"), p: x("Shingo (1986), his own cases and figures.", "Shingo (1986), rastet dhe shifrat e veta.", "Shingo (1986), eigene Fälle und Zahlen.") },
        ] },
        { type: "p", text: x(
          "The measurement with known faults, the inspection conditions, the rules for an independent check, the four-eyes arrangement, the look behind the scanner, the 30-day review and the Check Design Card are editorial proposals for local testing, not validated instruments or employer procedures. See (2012, 2015), Cymek (2024), Koyama et al. (2020), the ISMP (2019), Koppel et al. (2008), Shingo (1986) and Grout (2007) were read in full for the Management Review Nos. 46, 95 and 125; Poon et al. (2010) and the six new sources were read in their abstracts, and the source list says so.",
          "Matja me gabime të njohura, kushtet e kontrollit, rregullat për një kontroll të pavarur, organizimi me katër sy, shikimi pas skanerit, rishikimi 30-ditor dhe Karta e projektimit të kontrollit janë propozime të redaksisë për provë vendore, jo instrumente të vërtetuara ose procedura të punëdhënësve. See (2012, 2015), Cymek (2024), Koyama et al. (2020), ISMP (2019), Koppel et al. (2008), Shingo (1986) dhe Grout (2007) u lexuan të plota për Management Review nr. 46, 95 dhe 125; Poon et al. (2010) dhe gjashtë burimet e reja u lexuan në abstraktet e tyre, dhe lista e burimeve e thotë.",
          "Die Messung mit bekannten Fehlern, die Prüfbedingungen, die Regeln für eine unabhängige Kontrolle, die Vier-Augen-Anordnung, der Blick hinter den Scanner, die 30-Tage-Prüfung und die Karte der Prüfgestaltung sind redaktionelle Vorschläge zur lokalen Erprobung, keine validierten Instrumente oder Verfahren eines Arbeitgebers. See (2012, 2015), Cymek (2024), Koyama et al. (2020), das ISMP (2019), Koppel et al. (2008), Shingo (1986) und Grout (2007) wurden für die Management Review Nr. 46, 95 und 125 vollständig gelesen; Poon et al. (2010) und die sechs neuen Quellen in ihren Abstracts, und die Quellenliste sagt es.") },
      ],
      note: x(
        "Every source is cited on the next page; the six new records were checked against the publishers' metadata and their abstracts.",
        "Çdo burim citohet në faqen tjetër; gjashtë regjistrimet e reja u kontrolluan kundrejt të dhënave të botuesve dhe abstrakteve të tyre.",
        "Jede Quelle wird auf der nächsten Seite genannt; die sechs neuen Einträge wurden mit den Verlagsdaten und ihren Abstracts abgeglichen."),
      source: ["inspect-see-2012", "inspect-see-2015", "look-wolfe-2007", "look-evans-2013", "look-drew-2013", "look-wolfe-2013", "dcheck-ismp-2019", "dcheck-koyama-2020", "look-westbrook-2020", "inspect-cymek-2024", "dcheck-poon-2010", "dcheck-koppel-2008", "look-parasuraman-manzey-2010", "pokayoke-shingo-1986", "pokayoke-grout-2007"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
