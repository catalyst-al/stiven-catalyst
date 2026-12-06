// Management Review, No. 127: Rated on potential, how a separate rating of "potential" makes the promotion gap.
// Block: Role. Facts and their sources: docs/revista/management-review-nr-127.md. Benson, Li & Shue were read in full
// in the authors' working paper of 22 June 2022 (68 pages, body, figures and tables); the version published in the
// American Economic Review (2026) is behind a paywall and was not read, so every figure here is the 2022 version's.
// Player et al. (2019, Frontiers in Psychology, the journal PDF) and Castilla & Benard (2010, ASQ, a copy of the
// journal pages) were read in full. Castilla (2008, AJS) and Castilla (2015, Organization Science) did not open from a
// trustworthy copy and are not used. The Peter principle (Benson, Li & Shue 2019) is No. 6, organisational justice
// No. 70, mentors and sponsors No. 72: not repeated.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));

export default {
  number: 127,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Rated on potential:", "Të vlerësuar për potencialin:", "Bewertet nach Potenzial:"), x("how the promotion gap is made", "si lind hendeku i ngritjes në detyrë", "wie die Beförderungslücke entsteht")],
  sub: x(
    "A retail chain where women got the better performance ratings and the worse potential ratings, nine boxes and two questions, résumés ranked by potential, a forecast tested a year later, and a card for the talent review.",
    "Një rrjet dyqanesh ku gratë morën vlerësimet më të mira për punën dhe më të dobëtat për potencialin, nëntë kuti dhe dy pyetje, CV të renditura sipas potencialit, një parashikim i provuar një vit më vonë, dhe një kartë për takimin e talenteve.",
    "Eine Handelskette, in der Frauen die besseren Leistungs- und die schlechteren Potenzialnoten bekamen, neun Felder und zwei Fragen, Lebensläufe nach Potenzial gereiht, eine Prognose ein Jahr später geprüft und eine Karte für die Talentrunde."),
  seo: x(
    "Potential ratings and the promotion gap: the Nine Box in a retail chain, résumés ranked by potential, a forecast tested a year later, and a talent-review card.",
    "Vlerësimi i potencialit dhe hendeku i ngritjes: Nine Box në një rrjet dyqanesh, CV sipas potencialit, një parashikim i provuar dhe një kartë për talentet.",
    "Potenzialnoten und Beförderungslücke: Nine Box in einer Handelskette, Lebensläufe nach Potenzial, eine geprüfte Prognose und eine Karte für Talentrunden."),
  feature: x(
    "In a large retail chain, managers gave 29,809 people on the management track two ratings a year: performance and potential. Women got the better performance ratings, the worse potential ratings, and fewer promotions. Issue 127 shows how one forecast carried half the gap, what the nine boxes ask, whose potential online judges saw, how the forecast fared a year later, and ends with a card for the talent review.",
    "Në një rrjet të madh dyqanesh, menaxherët u vinin çdo vit 29.809 njerëzve në rrugën drejt drejtimit dy nota: për punën dhe për potencialin. Gratë morën nota më të mira për punën, më të dobëta për potencialin dhe më pak ngritje. Numri 127 tregon si një parashikim mbajti gjysmën e hendekut, çfarë pyesin nëntë kutitë, potencialin e kujt panë gjykuesit online, si doli parashikimi një vit më vonë, dhe mbyllet me një kartë për takimin e talenteve.",
    "In einer großen Handelskette gaben Vorgesetzte 29.809 Beschäftigten auf dem Weg ins Management jedes Jahr zwei Noten: Leistung und Potenzial. Frauen bekamen die besseren Leistungs-, die schlechteren Potenzialnoten und weniger Beförderungen. Ausgabe 127 zeigt, wie eine Prognose die halbe Lücke trug, was die neun Felder fragen, wessen Potenzial Online-Juroren sahen, wie die Prognose ein Jahr später abschnitt, und endet mit einer Karte für die Talentrunde."),
  figure: { n: pc(53), by: "Benson, Li & Shue, 2022", t: x(
    "of the gap in promotion rates between women and men in a US retail chain was accounted for by the potential rating (data 2011–2015).",
    "e hendekut në normën e ngritjes në detyrë mes grave dhe burrave në një rrjet dyqanesh në SHBA shpjegohej me vlerësimin e potencialit (të dhëna 2011–2015).",
    "der Lücke bei den Beförderungsquoten zwischen Frauen und Männern in einer US-Handelskette erklärte die Potenzialnote (Daten 2011–2015).") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Better work, less potential", "Punë më e mirë, më pak potencial", "Bessere Leistung, weniger Potenzial") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Whose potential is seen", "Potenciali i kujt shihet", "Wessen Potenzial gesehen wird") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The potential check", "Kontrolli i potencialit", "Der Potenzial-Check") },
  ],
  sources: ["potential-benson-2022", "potential-player-2019", "potential-castilla-2010"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Most promotion decisions rest on two judgements: what someone has done, and what they could do next. The first can be checked against results. The second is a forecast, and a forecast can be wrong in the same direction for years without anyone noticing. This issue is about that second rating.",
        "Shumica e vendimeve për ngritjen në detyrë mbështeten te dy gjykime: çfarë ka bërë dikush dhe çfarë mund të bëjë më tej. I pari krahasohet me rezultatet. I dyti është parashikim, dhe një parashikim mund të gabojë në të njëjtin drejtim për vite pa e vënë re askush. Ky numër flet për këtë vlerësim të dytë.",
        "Die meisten Beförderungen beruhen auf zwei Urteilen: was jemand geleistet hat und was er als Nächstes leisten könnte. Das erste lässt sich an Ergebnissen prüfen. Das zweite ist eine Prognose, und eine Prognose kann jahrelang in dieselbe Richtung danebenliegen, ohne dass es jemand merkt. Diese Ausgabe handelt von dieser zweiten Note."),
      body: x(
        "A retail chain's ratings show women ahead on performance and behind on potential. The numbers show how far the potential rating explains who was promoted. The nine boxes show what managers were asked. Two experiments show judges valuing potential in men and proof in women. A test one year later shows the forecast was wrong for women. A card for the talent review closes the issue.",
        "Vlerësimet e një rrjeti dyqanesh tregojnë gratë përpara për punën dhe prapa për potencialin. Shifrat tregojnë sa e shpjegon vlerësimi i potencialit se kush u ngrit në detyrë. Nëntë kutitë tregojnë çfarë u kërkohej menaxherëve. Dy eksperimente tregojnë gjykues që çmojnë potencialin te burrat dhe provën te gratë. Një test një vit më vonë tregon se parashikimi gaboi për gratë. Një kartë për takimin e talenteve e mbyll numrin.",
        "Die Noten einer Handelskette zeigen Frauen vorn bei der Leistung und hinten beim Potenzial. Die Zahlen zeigen, wie viel die Potenzialnote davon erklärt, wer befördert wurde. Die neun Felder zeigen, was Vorgesetzte gefragt wurden. Zwei Experimente zeigen Juroren, die bei Männern Potenzial und bei Frauen Belege schätzen. Ein Test ein Jahr später zeigt, dass die Prognose bei Frauen danebenlag. Eine Karte für die Talentrunde schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Better work,", "Punë më e mirë,", "Bessere Leistung,"), x("less potential", "më pak potencial", "weniger Potenzial")],
      lead: x(
        "Alan Benson, Danielle Li and Kelly Shue studied 29,809 salaried employees on the management track of a large North American retailer, from 2011 to 2015. Each year their direct supervisor gave them two ratings, each from one to three: one for performance, one for potential.",
        "Alan Benson, Danielle Li dhe Kelly Shue studiuan 29.809 punonjës me rrogë në rrugën drejt drejtimit te një shitës i madh me pakicë në Amerikën e Veriut, nga 2011 deri më 2015. Çdo vit eprori i drejtpërdrejtë u vinte dy nota, secilën nga një në tre: një për punën, një për potencialin.",
        "Alan Benson, Danielle Li und Kelly Shue untersuchten 29.809 festangestellte Beschäftigte auf dem Weg ins Management eines großen nordamerikanischen Einzelhändlers, von 2011 bis 2015. Jedes Jahr gab ihnen ihr direkter Vorgesetzter zwei Noten von eins bis drei: eine für Leistung, eine für Potenzial."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("7.4%"), t: x("more likely than men to get the top performance rating", "më shumë gjasa se burrat për vlerësimin më të lartë të punës", "höhere Chance als Männer auf die beste Leistungsnote") },
          { n: pc(28), t: x("less likely than men to get the top potential rating", "më pak gjasa se burrat për vlerësimin më të lartë të potencialit", "geringere Chance als Männer auf die beste Potenzialnote") },
        ] },
        { type: "p", text: x(
          "Women were also 12% more likely to be rated lowest on potential, and 33% more likely to sit in the box that pairs top performance with the lowest potential. They were promoted 13% less often: 10.98% a year against 12.62% for men.",
          "Gratë kishin gjithashtu 12% më shumë gjasa të vlerësoheshin më ulët për potencialin, dhe 33% më shumë gjasa të ishin në kutinë që bashkon punën më të mirë me potencialin më të ulët. U ngritën në detyrë 13% më rrallë: 10,98% në vit kundrejt 12,62% për burrat.",
          "Frauen bekamen zudem mit 12 % höherer Chance die niedrigste Potenzialnote und landeten mit 33 % höherer Chance im Feld, das beste Leistung mit niedrigstem Potenzial verbindet. Sie wurden 13 % seltener befördert: 10,98 % im Jahr gegenüber 12,62 % bei Männern.") },
        { type: "callout", reading: true, text: x(
          "The rating that can be checked favoured women. The rating that is a guess favoured men, and the guess weighed more.",
          "Vlerësimi që mund të kontrollohet i favorizonte gratë. Vlerësimi që është hamendje i favorizonte burrat, dhe hamendja peshonte më shumë.",
          "Die prüfbare Note sprach für die Frauen. Die Note, die eine Vermutung ist, sprach für die Männer, und die Vermutung wog schwerer.") },
      ],
      note: x(
        "Benson, Li & Shue, working paper of June 2022, read in full; published in the American Economic Review in 2026, which the editors did not read. The percentages compare women's chances with men's (relative, not points). Ratings were set after a district calibration meeting and not shown to those rated.",
        "Benson, Li & Shue, punim pune i qershorit 2022, lexuar i plotë; botuar te American Economic Review më 2026, version që redaksia nuk e lexoi. Përqindjet krahasojnë gjasat e grave me ato të burrave (relative, jo pikë). Vlerësimet viheshin pas një takimi kalibrimi në rreth dhe nuk u tregoheshin të vlerësuarve.",
        "Benson, Li & Shue, Arbeitspapier vom Juni 2022, vollständig gelesen; 2026 im American Economic Review erschienen, diese Fassung hat die Redaktion nicht gelesen. Die Prozente vergleichen die Chancen von Frauen mit denen von Männern (relativ, keine Punkte). Die Noten wurden nach einer Kalibrierung im Bezirk festgelegt und den Bewerteten nicht gezeigt."),
      source: ["potential-benson-2022"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Half the gap", "Gjysma e hendekut", "Die halbe Lücke"), x("in one rating", "në një vlerësim", "in einer Note")],
      lead: x(
        "In the chain's stores, women were the majority at the entry level and a small minority at the top. Pay followed the ladder: differences in job level accounted for about 70% of the gap in pay between women and men.",
        "Në dyqanet e rrjetit, gratë ishin shumicë në nivelin fillestar dhe një pakicë e vogël në majë. Paga ndiqte shkallët: dallimet në nivelin e punës shpjegonin rreth 70% të hendekut të pagës mes grave dhe burrave.",
        "In den Filialen der Kette waren Frauen im Einstieg die Mehrheit und oben eine kleine Minderheit. Der Lohn folgte der Leiter: Unterschiede in der Stellenstufe erklärten rund 70 % der Lohnlücke zwischen Frauen und Männern."),
      blocks: [
        { type: "hbars", max: 100, source: ["potential-benson-2022"],
          label: x("Share of women by job level, stores of a North American retail chain (2011–2015)", "Pjesa e grave sipas nivelit të punës, dyqanet e një rrjeti në Amerikën e Veriut (2011–2015)", "Frauenanteil nach Stellenstufe, Filialen einer nordamerikanischen Handelskette (2011–2015)"),
          items: [
            { k: x("Entry level", "Niveli fillestar", "Einstieg"), v: 56, n: pc(56) },
            { k: x("Department managers", "Menaxherë reparti", "Abteilungsleitung"), v: 48, n: pc(48) },
            { k: x("Store managers", "Menaxherë dyqani", "Filialleitung"), v: 35, n: pc(35) },
            { k: x("District managers", "Menaxherë rajoni", "Bezirksleitung"), v: 14, n: pc(14), alert: true },
          ] },
        { type: "p", text: x(
          "Adding the potential rating to the model explained 53% of the gap in promotion rates; with performance, demographics and location also held equal, it still explained a third. Moving from medium to high potential raised the chance of promotion by 8.98 points a year, the same step in performance by 3.24.",
          "Kur vlerësimi i potencialit u shtua në model, shpjegoi 53% të hendekut në normën e ngritjes; edhe me punën, të dhënat demografike dhe vendin të barabarta, shpjegonte ende një të tretën. Kalimi nga potencial mesatar në të lartë e rriste mundësinë e ngritjes me 8,98 pikë në vit, i njëjti hap në punë me 3,24.",
          "Mit der Potenzialnote im Modell waren 53 % der Lücke bei den Beförderungsquoten erklärt; bei gleicher Leistung, gleichen demografischen Merkmalen und gleichem Standort noch ein Drittel. Der Schritt von mittlerem zu hohem Potenzial hob die Beförderungschance um 8,98 Punkte im Jahr, derselbe Schritt bei der Leistung um 3,24.") },
        { type: "callout", reading: true, text: x(
          "A rating that moves promotions nearly three times as much as performance deserves at least as much scrutiny.",
          "Një vlerësim që i lëviz ngritjet pothuaj tri herë më shumë se puna meriton të paktën po aq kontroll.",
          "Eine Note, die Beförderungen fast dreimal so stark bewegt wie die Leistung, verdient mindestens so viel Prüfung.") },
      ],
      note: x(
        "Benson, Li & Shue (2022). Shares are for the chain's store jobs, from cashier to district manager. The 53% compares the gender gap in a regression before and after potential is added; the points are percentage points of the annual promotion rate.",
        "Benson, Li & Shue (2022). Pjesët janë për punët në dyqanet e rrjetit, nga arkëtari te menaxheri i rajonit. 53% krahason hendekun gjinor në një regresion para dhe pas shtimit të potencialit; pikët janë pikë përqindjeje të normës vjetore të ngritjes.",
        "Benson, Li & Shue (2022). Die Anteile gelten für die Filialjobs der Kette, von der Kasse bis zur Bezirksleitung. Die 53 % vergleichen die Geschlechterlücke in einer Regression vor und nach Aufnahme des Potenzials; die Punkte sind Prozentpunkte der jährlichen Beförderungsquote."),
      source: ["potential-benson-2022"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Nine boxes,", "Nëntë kuti,", "Neun Felder,"), x("two questions", "dy pyetje", "zwei Fragen")],
      lead: x(
        "The chain used the Nine Box grid, common in large firms and built into HR software: performance on one axis, potential on the other, three levels each. The two questions look alike on the form and are not the same kind of question.",
        "Rrjeti përdorte rrjetën Nine Box, të zakonshme në firmat e mëdha dhe të ndërtuar në programet e burimeve njerëzore: puna në njërin bosht, potenciali në tjetrin, me nga tri nivele. Të dyja pyetjet ngjajnë në formular dhe nuk janë i njëjti lloj pyetjeje.",
        "Die Kette nutzte die Nine-Box-Matrix, verbreitet in großen Firmen und in Personalsoftware eingebaut: Leistung auf der einen Achse, Potenzial auf der anderen, je drei Stufen. Auf dem Formular sehen beide Fragen gleich aus und sind doch verschiedener Art."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Performance", "Puna", "Leistung"), p: x("looks back: sales targets met, stock and deliveries on plan", "shikon prapa: objektiva shitjesh të arritura, stok dhe dërgesa sipas planit", "blickt zurück: Umsatzziele erreicht, Bestand und Lieferungen im Plan") },
          { h: x("Potential", "Potenciali", "Potenzial"), p: x("looks ahead; little formal guidance on what it means", "shikon përpara; pak udhëzim formal për çfarë do të thotë", "blickt nach vorn; kaum Vorgaben, was es bedeutet") },
          { h: x("Calibration", "Kalibrimi", "Kalibrierung"), p: x("a district meeting where ratings may change; they rarely did", "një takim në rreth ku vlerësimet mund të ndryshojnë; rrallë ndryshuan", "ein Treffen im Bezirk, in dem Noten sich ändern können; selten taten sie es") },
          { h: x("Unseen", "E padukshme", "Unsichtbar"), p: x("the people rated never saw their boxes", "të vlerësuarit nuk i panë kurrë kutitë e tyre", "die Bewerteten sahen ihre Felder nie") },
          { h: x("The vacancy", "Vendi i lirë", "Die offene Stelle"), p: x("HR lists the candidates with strong ratings", "burimet njerëzore listojnë kandidatët me vlerësime të forta", "die Personalabteilung listet Kandidaten mit starken Noten") },
        ] },
        { type: "p", text: x(
          "Potential was rated harshly for everyone: almost 60% of men got the lowest mark. Practitioners call the box with top performance and low potential the workhorse, the one who delivers and is not seen as going further.",
          "Potenciali vlerësohej ashpër për të gjithë: pothuaj 60% e burrave morën notën më të ulët. Praktikuesit e quajnë kutinë me punën më të mirë dhe potencialin e ulët kalin e punës: ai që e kryen punën dhe nuk shihet si dikush që shkon më tej.",
          "Potenzial wurde bei allen streng benotet: Fast 60 % der Männer bekamen die niedrigste Stufe. Das Feld mit bester Leistung und niedrigem Potenzial nennen Praktiker das Arbeitspferd: jemand, der liefert und dem man den nächsten Schritt nicht zutraut.") },
      ],
      note: x(
        "Benson, Li & Shue (2022), from their account of the firm's process; “workhorse” is the practitioners' word. The authors note they saw no random variation in rating policies, so what they say about changing the grid is only suggestive. Why the best worker is not always the best manager, the Peter principle, is in No. 6; fair process in No. 70.",
        "Benson, Li & Shue (2022), nga përshkrimi i procesit të firmës; “kali i punës” është fjala e praktikuesve. Autorët shënojnë se nuk panë ndryshim të rastësishëm në rregullat e vlerësimit, prandaj ç'thonë për ndryshimin e rrjetës është vetëm tregues. Pse punëtori më i mirë nuk është gjithmonë menaxheri më i mirë, parimi i Peter-it, është te Nr. 6; procesi i drejtë te Nr. 70.",
        "Benson, Li & Shue (2022), nach ihrer Beschreibung des Ablaufs in der Firma; „Arbeitspferd“ ist das Wort der Praxis. Die Autoren merken an, dass sie keine zufällige Variation der Bewertungsregeln sahen; was sie über Änderungen der Matrix sagen, ist nur ein Hinweis. Warum die beste Fachkraft nicht immer die beste Führungskraft ist, das Peter-Prinzip, steht in Nr. 6; faire Verfahren in Nr. 70."),
      source: ["potential-benson-2022"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Whose potential", "Potenciali i kujt", "Wessen Potenzial"), x("is seen", "shihet", "gesehen wird")],
      lead: x(
        "At the University of Kent, Abigail Player and colleagues gave 199 people recruited online four résumés for a senior finance post. Two were men, two women. In each pair one scored in the top 4% on potential and the top 17% on achievement, the other the reverse. Everything else was balanced.",
        "Në Universitetin e Kentit, Abigail Player dhe kolegët u dhanë 199 vetave të rekrutuar online katër CV për një post të lartë në financë. Dy ishin burra, dy gra. Në çdo çift njëri ishte në 4% më të mirët për potencialin dhe në 17% më të mirët për arritjet, tjetri anasjelltas. Gjithçka tjetër ishte e balancuar.",
        "An der Universität Kent gaben Abigail Player und Kollegen 199 online gewonnenen Teilnehmenden vier Lebensläufe für einen leitenden Finanzposten. Zwei waren Männer, zwei Frauen. In jedem Paar lag einer bei Potenzial unter den besten 4 % und bei Leistung unter den besten 17 %, der andere umgekehrt. Alles andere war ausgeglichen."),
      blocks: [
        { type: "columns", max: 4, height: 100, source: ["potential-player-2019"],
          label: x("Average rank as the hire, 1 = first of four, 199 participants (2019)", "Renditja mesatare si kandidati për t'u punësuar, 1 = i pari nga katër, 199 pjesëmarrës (2019)", "Durchschnittlicher Rang als Wunschkandidat, 1 = Erster von vier, 199 Teilnehmende (2019)"),
          items: [
            { k: x("Man, potential", "Burrë, potencial", "Mann, Potenzial"), v: 1.75, n: dec("1.75"), alert: true },
            { k: x("Woman, achievement", "Grua, arritje", "Frau, Leistung"), v: 2.2, n: dec("2.20") },
            { k: x("Woman, potential", "Grua, potencial", "Frau, Potenzial"), v: 2.74, n: dec("2.74") },
            { k: x("Man, achievement", "Burrë, arritje", "Mann, Leistung"), v: 3.32, n: dec("3.32") },
          ] },
        { type: "p", text: x(
          "The man with potential came first; the woman with potential ranked below the woman with a record. An earlier study with 98 people found the same order. In three experiments with 445 people with management experience, Castilla and Benard found that a company stating merit values led them to give a man a larger bonus than an equally rated woman.",
          "Burri me potencial doli i pari; gruaja me potencial u rendit pas gruas me arritje të provuara. Një studim i mëparshëm me 98 veta gjeti të njëjtën radhë. Në tri eksperimente me 445 veta me përvojë drejtimi, Castilla dhe Benard gjetën se një kompani që shpallte vlerat e meritës i shtynte t'i jepnin një burri bonus më të madh se një gruaje me të njëjtin vlerësim.",
          "Der Mann mit Potenzial kam zuerst; die Frau mit Potenzial landete hinter der Frau mit Leistungsnachweis. Eine frühere Studie mit 98 Personen fand dieselbe Reihenfolge. In drei Experimenten mit 445 Personen mit Führungserfahrung fanden Castilla und Benard, dass eine Firma, die sich zur Leistungsgerechtigkeit bekannte, einem Mann einen höheren Bonus geben ließ als einer gleich bewerteten Frau.") },
        { type: "callout", reading: true, text: x(
          "A man's promise was taken on trust; a woman's had to be shown. Saying the system is fair did not make it so.",
          "Premtimi i një burri u besua; ai i një gruaje duhej treguar. Të thuash se sistemi është i drejtë nuk e bëri të drejtë.",
          "Das Versprechen eines Mannes wurde geglaubt, das einer Frau musste belegt werden. Ein System für gerecht zu erklären, machte es nicht gerecht.") },
      ],
      note: x(
        "Player et al. (2019), Frontiers in Psychology; Amazon MTurk participants, fictional firm, lower rank is better. On ratings rather than ranks, achievement was preferred for both. Castilla & Benard (2010): MBA students and managers, a $1,000 pool; the merit statement gave men $46 more on average.",
        "Player et al. (2019), Frontiers in Psychology; pjesëmarrës nga Amazon MTurk, firmë e trilluar, renditja më e ulët është më e mirë. Në notat, jo në renditje, arritjet u preferuan për të dy gjinitë. Castilla & Benard (2010): studentë MBA dhe menaxherë, një fond prej 1.000 dollarësh; deklarata e meritës u dha burrave mesatarisht 46 dollarë më shumë.",
        "Player et al. (2019), Frontiers in Psychology; Teilnehmende über Amazon MTurk, fiktive Firma, niedrigerer Rang ist besser. Bei Noten statt Rängen wurde für beide Geschlechter Leistung vorgezogen. Castilla & Benard (2010): MBA-Studierende und Führungskräfte, ein Topf von 1.000 Dollar; die Leistungserklärung brachte Männern im Schnitt 46 Dollar mehr."),
      source: ["potential-player-2019", "potential-castilla-2010"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("A forecast", "Një parashikim", "Eine Prognose,"), x("checked a year later", "i kontrolluar një vit më vonë", "ein Jahr später geprüft")],
      lead: x(
        "Potential is a forecast, so it can be scored. Benson, Li and Shue took people with the same performance and potential ratings and looked at their performance rating a year later. Women did better than men in the same box, in their old job and after promotion, and were again rated lower on potential.",
        "Potenciali është parashikim, prandaj mund të kontrollohet. Benson, Li dhe Shue morën njerëz me të njëjtat vlerësime për punën dhe potencialin dhe panë vlerësimin e punës së tyre një vit më vonë. Gratë dolën më mirë se burrat në të njëjtën kuti, në punën e vjetër dhe pas ngritjes, dhe sërish u vlerësuan më ulët për potencialin.",
        "Potenzial ist eine Prognose, also lässt es sich prüfen. Benson, Li und Shue nahmen Personen mit gleicher Leistungs- und Potenzialnote und sahen sich ihre Leistungsnote ein Jahr später an. Frauen schnitten besser ab als Männer im selben Feld, im alten Job und nach einer Beförderung, und bekamen beim Potenzial erneut weniger."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("32% / 12%", "32% / 12%", "32 % / 12 %"), t: x("higher chance of leaving after being passed over: men, women", "më shumë gjasa për t'u larguar pasi u anashkaluan: burrat, gratë", "höhere Chance zu gehen, wenn übergangen: Männer, Frauen") },
          { n: x("4 / 0.05", "4 / 0,05", "4 / 0,05"), t: x("months of extra leave needed to justify the gap, and taken per year", "muaj leje shtesë që do të duheshin për ta justifikuar hendekun, dhe të marrë në vit", "Monate Zusatzurlaub, die die Lücke rechtfertigen würden, und tatsächlich genommen pro Jahr") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("Same box, next year", "E njëjta kuti, vitin tjetër", "Gleiches Feld, nächstes Jahr"), p: x("compare later performance by group within each box", "krahaso punën e mëvonshme sipas grupit brenda çdo kutie", "spätere Leistung je Gruppe innerhalb jedes Feldes vergleichen") },
          { h: x("Risk of loss apart", "Rreziku i largimit veçmas", "Abwanderungsrisiko getrennt"), p: x("rated high, it went with more promotions, not better work", "kur vlerësohej i lartë, sillte më shumë ngritje, jo punë më të mirë", "hoch eingestuft, brachte es mehr Beförderungen, nicht bessere Arbeit") },
          { h: x("The workhorse box", "Kutia e kalit të punës", "Das Arbeitspferd-Feld"), p: x("count who sits there, and who leaves it", "numëro kush rri aty dhe kush del prej saj", "zählen, wer dort sitzt und wer es verlässt") },
        ] },
      ],
      note: x(
        "Benson, Li & Shue (2022). Exit chances are relative to the base rate, for people with the same ratings. Women left the firm less often than men; managers rated men's risk of loss higher, and that rating predicted exits but not later performance. The rows are the editors' reading.",
        "Benson, Li & Shue (2022). Gjasat e largimit janë relative ndaj normës bazë, për njerëz me të njëjtat vlerësime. Gratë e lanë firmën më rrallë se burrat; menaxherët e vlerësuan më lart rrezikun e largimit të burrave, dhe ky vlerësim parashikonte largimet, por jo punën e mëvonshme. Rreshtat janë leximi i redaksisë.",
        "Benson, Li & Shue (2022). Die Abgangschancen sind relativ zur Basisrate, bei gleichen Noten. Frauen verließen die Firma seltener als Männer; Vorgesetzte stuften das Abwanderungsrisiko der Männer höher ein, und diese Einstufung sagte Abgänge voraus, nicht aber spätere Leistung. Die Zeilen sind die Lesart der Redaktion."),
      source: ["potential-benson-2022"],
    },
    {
      id: "tool", tool: "/tools/skills-matrix/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The potential check", "Kontrolli i potencialit", "Der Potenzial-Check"), x("before the talent review", "para takimit të talenteve", "vor der Talentrunde")],
      lead: x(
        "One card per person rated, filled in before the meeting. The Skills Matrix rates each person on each task from 0, not trained, to 4, can train, and plans who trains whom: bring it as the record of what someone already does, before anyone guesses what they could do.",
        "Një kartë për çdo person që vlerësohet, e plotësuar para takimit. Skills Matrix e vlerëson çdo person për çdo detyrë nga 0, i patrajnuar, deri në 4, mund të trajnojë, dhe planifikon kush trajnon kë: sille si dëshmi të asaj që dikush bën tashmë, para se dikush të hamendësojë çfarë mund të bëjë.",
        "Eine Karte je bewerteter Person, vor dem Treffen ausgefüllt. Die Skills Matrix bewertet jede Person für jede Aufgabe von 0, nicht eingearbeitet, bis 4, kann anlernen, und plant, wer wen einarbeitet: Bringen Sie sie als Beleg dafür mit, was jemand schon tut, bevor jemand rät, was er könnte."),
      blocks: [
        { type: "form", items: [
          { h: x("Record first", "Dëshmia e para", "Erst der Beleg"), hint: x("results and tasks done alone, written before potential is discussed", "rezultatet dhe detyrat e kryera vetë, të shkruara para se të flitet për potencialin", "Ergebnisse und selbstständige Aufgaben, notiert, bevor über Potenzial gesprochen wird") },
          { h: x("Potential in deeds", "Potenciali në vepra", "Potenzial in Taten"), hint: x("one observed example of work at the next level, or none", "një shembull i parë i punës në nivelin tjetër, ose asnjë", "ein beobachtetes Beispiel für Arbeit auf der nächsten Stufe, oder keines") },
          { h: x("Last year's forecast", "Parashikimi i vitit të kaluar", "Die Prognose vom Vorjahr"), hint: x("what was predicted; what happened since", "çfarë u parashikua; çfarë ndodhi që atëherë", "was vorhergesagt wurde; was seitdem geschah") },
          { h: x("The workhorse box", "Kutia e kalit të punës", "Das Arbeitspferd-Feld"), hint: x("top performance, low potential: the reason in one line", "punë shumë e mirë, potencial i ulët: arsyeja në një rresht", "beste Leistung, niedriges Potenzial: der Grund in einer Zeile") },
          { h: x("Leaving is not potential", "Largimi nuk është potencial", "Gehen ist kein Potenzial"), hint: x("a threat to leave is noted apart, not added to the rating", "kërcënimi për t'u larguar shënohet veçmas, nuk i shtohet vlerësimit", "eine Drohung zu gehen wird getrennt notiert, nicht zur Note addiert") },
          { h: x("The group check", "Kontrolli i grupit", "Der Gruppen-Check"), hint: x("shares per box by group, before the ratings are final", "pjesët për çdo kuti sipas grupit, para se vlerësimet të bëhen përfundimtare", "Anteile je Feld nach Gruppe, bevor die Noten feststehen") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on the checks of Benson, Li & Shue (2022). It has not been tested. A written check stands in for a statement of values: in Castilla & Benard (2010) such a statement made the bias larger, not smaller.",
        "Karta është propozim i redaksisë, i ndërtuar mbi kontrollet e Benson, Li & Shue (2022). Nuk është provuar. Një kontroll i shkruar zë vendin e një deklarate vlerash: te Castilla & Benard (2010) një deklaratë e tillë e bëri paragjykimin më të madh, jo më të vogël.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf die Prüfungen von Benson, Li & Shue (2022). Sie ist nicht getestet. Eine schriftliche Prüfung tritt an die Stelle einer Werteerklärung: Bei Castilla & Benard (2010) vergrößerte eine solche Erklärung die Verzerrung, statt sie zu verkleinern."),
      source: ["potential-benson-2022", "potential-castilla-2010"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
