// Management Review, No. 178: Growth that is only prices: how a figure in euros can rise while the business shrinks,
// how the price part is taken out, and why people read the euro figure first. Block: KPI. Facts and their sources:
// docs/revista/management-review-nr-178.md. Read in full: Destatis press releases Nr. 449 (hospitality, October 2026),
// Nr. 415 (retail, October 2026) and Nr. 429 (consumer prices, November 2026), the Destatis page on real and nominal
// wages, Moraes Ferreira et al. (the preprint of the 2024 article) and Smith (2002). Not used, because the full text did
// not open: Shafir, Diamond & Tversky (1997), Fehr & Tyran (2001). The implied price rises and the fuel example are the
// editors' arithmetic from the published figures. Seasonality is in No. 148, relative percentages in No. 118, targets
// at round numbers in No. 122.
import { x, pc } from "../common.js";

const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 178,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Growth that", "Rritja që është", "Wachstum, das"), x("is only prices", "vetëm çmim", "nur Preis ist")],
  sub: x(
    "How turnover can rise in euros while less is sold, how to take the price part out of a figure, what experiments say about why the euro figure wins, and how to write both numbers in a report.",
    "Si mund të rritet xhiroja në euro ndërsa shitet më pak, si hiqet pjesa e çmimit nga një shifër, çfarë thonë eksperimentet pse fiton shifra në euro, dhe si shkruhen të dy numrat në një raport.",
    "Wie der Umsatz in Euro steigen kann, während weniger verkauft wird, wie man den Preisanteil herausrechnet, was Experimente dazu sagen, warum die Euro-Zahl gewinnt, und wie beide Zahlen in den Bericht kommen."),
  seo: x(
    "Real and nominal figures: how turnover rises while less is sold, how to take prices out of a KPI, the money illusion, and a card for any figure in euros.",
    "Shifrat reale dhe nominale: si rritet xhiroja ndërsa shitet më pak, si hiqet çmimi nga një KPI, iluzioni i parasë dhe një kartë për çdo shifër në euro.",
    "Reale und nominale Zahlen: wie der Umsatz steigt und weniger verkauft wird, wie man Preise herausrechnet, Geldillusion und eine Karte für Euro-Zahlen."),
  feature: x(
    "In October 2026, restaurants in Germany took 5.5% more euros than a year before and, once prices are taken out, sold 2.3% less. Both figures are correct, and many reports show only the first. Issue 178 puts the two side by side for five trades, explains in four steps how the price part comes out, looks at experiments in which people picked the bigger number over the better deal, and gives a card for any figure written in money.",
    "Në tetor 2026, restorantet në Gjermani morën 5,5% më shumë euro se një vit më parë dhe, pasi hiqen çmimet, shitën 2,3% më pak. Të dyja shifrat janë të sakta, dhe shumë raporte tregojnë vetëm të parën. Numri 178 i vë të dyja krah për krah për pesë degë, shpjegon me katër hapa si hiqet pjesa e çmimit, sheh eksperimente ku njerëzit zgjodhën numrin më të madh në vend të marrëveshjes më të mirë, dhe jep një kartë për çdo shifër të shkruar në para.",
    "Im Oktober 2026 nahm die Gastronomie in Deutschland 5,5 % mehr Euro ein als ein Jahr zuvor und verkaufte, um die Preise bereinigt, 2,3 % weniger. Beide Zahlen stimmen, und viele Berichte zeigen nur die erste. Ausgabe 178 stellt beide für fünf Branchen nebeneinander, erklärt in vier Schritten, wie der Preisanteil herauskommt, zeigt Experimente, in denen Menschen die größere Zahl dem besseren Geschäft vorzogen, und gibt eine Karte für jede Zahl in Geld."),
  figure: { n: x("−2.3%", "−2,3%", "−2,3 %"), by: "Destatis (2026)", t: x(
    "Real turnover of restaurants, bars and caterers in Germany in October 2026 against a year before. In euros it had risen by 5.5%.",
    "Xhiroja reale e gastronomisë në Gjermani në tetor 2026 kundrejt një viti më parë. Në euro ishte rritur me 5,5%.",
    "Realer Umsatz der Gastronomie in Deutschland im Oktober 2026 gegenüber dem Vorjahr. In Euro war er um 5,5 % gestiegen.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("More euros, fewer meals", "Më shumë euro, më pak pjata", "Mehr Euro, weniger Teller") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The bigger number feels better", "Numri më i madh ndihet më mirë", "Die größere Zahl fühlt sich besser an") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The card for a figure in euros", "Karta për një shifër në euro", "Die Karte für eine Euro-Zahl") },
  ],
  sources: ["real-destatis-hosp-2026", "real-destatis-retail-2026", "real-destatis-wages-2026", "real-destatis-cpi-2026", "real-moraes-2024", "real-smith-2002"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A manager reads “turnover up 5%” and thanks the team. If prices went up 7% in the same year, the team served fewer people, and someone should be asking why. The figure in money is not wrong; it answers a different question. This issue is about asking the second one: how much of the growth is work, and how much is only the price tag?",
        "Një menaxher lexon “xhiroja u rrit 5%” dhe falënderon ekipin. Nëse po atë vit çmimet u rritën 7%, ekipi u shërbeu më pak njerëzve, dhe dikush duhet të pyesë pse. Shifra në para nuk është e gabuar; ajo i përgjigjet një pyetjeje tjetër. Ky numër flet për pyetjen e dytë: sa nga rritja është punë, dhe sa është vetëm etiketë çmimi?",
        "Eine Führungskraft liest „Umsatz plus 5 %“ und dankt dem Team. Sind die Preise im selben Jahr um 7 % gestiegen, hat das Team weniger Menschen bedient, und jemand sollte fragen, warum. Die Zahl in Geld ist nicht falsch; sie beantwortet eine andere Frage. Diese Ausgabe stellt die zweite: Wie viel vom Wachstum ist Arbeit, und wie viel nur das Preisschild?"),
      body: x(
        "Nominal means in the money of the day; real means with the price change taken out. The two can point in opposite directions. The method is one division, but the price index must match the figure. Experiments show that people lean on the nominal number, even when both are on the table. The remedy: two figures and one count of units.",
        "Nominale do të thotë me paranë e ditës; reale do të thotë pa ndryshimin e çmimeve. Të dyja mund të tregojnë në drejtime të kundërta. Metoda është një pjesëtim, por indeksi i çmimeve duhet t'i përshtatet shifrës. Eksperimentet tregojnë se njerëzit mbështeten te numri nominal, edhe kur i kanë të dy përpara. Ilaçi: dy shifra dhe një numërim njësish.",
        "Nominal heißt im Geld des Tages, real heißt ohne die Preisänderung. Beide können in entgegengesetzte Richtungen zeigen. Die Methode ist eine Division, doch der Preisindex muss zur Zahl passen. Experimente zeigen, dass Menschen sich an die nominale Zahl halten, auch wenn beide auf dem Tisch liegen. Das Mittel: zwei Zahlen und eine gezählte Menge."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("More euros,", "Më shumë euro,", "Mehr Euro,"), x("fewer meals", "më pak pjata", "weniger Teller")],
      lead: x(
        "On 18 December 2026 the German statistics office reported on hospitality for October. The till says one thing: 4.4% more turnover than in October 2025. With the price rise removed, the same month was 2.7% down. In restaurants, bars and catering the gap was wider still.",
        "Më 18 dhjetor 2026, enti gjerman i statistikave raportoi për hoteleri-gastronominë në tetor. Arka thotë një gjë: 4,4% më shumë xhiro se në tetor 2025. Pasi hiqet rritja e çmimeve, i njëjti muaj ishte 2,7% më poshtë. Në gastronomi, hendeku ishte edhe më i gjerë.",
        "Am 18. Dezember 2026 meldete das Statistische Bundesamt die Oktoberzahlen des Gastgewerbes. Die Kasse sagt: 4,4 % mehr Umsatz als im Oktober 2025. Ohne den Preisanstieg lag derselbe Monat 2,7 % im Minus. In der Gastronomie war der Abstand noch größer."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("+5.5%", "+5,5%", "+5,5 %"), t: x("turnover of restaurants, bars and catering in euros, October 2026 against a year before", "xhiroja e gastronomisë në euro, tetor 2026 kundrejt një viti më parë", "Umsatz der Gastronomie in Euro, Oktober 2026 gegenüber dem Vorjahr") },
          { n: x("−2.3%", "−2,3%", "−2,3 %"), t: x("the same turnover with the price rise taken out", "e njëjta xhiro pa rritjen e çmimeve", "derselbe Umsatz ohne den Preisanstieg") },
        ] },
        { type: "p", text: x(
          "The office prints both numbers in the headline box, real first. Inside a company it is usually the other way round, or only the second half: the system adds up invoices, and invoices are in euros. Nobody hides anything. The report simply never asks how many meals, nights or orders stand behind the sum.",
          "Enti i shtyp të dy numrat në krye, i pari ai real. Brenda një firme zakonisht ndodh ndryshe, ose mungon njëri: sistemi mbledh faturat, dhe faturat janë në euro. Askush nuk fsheh asgjë. Raporti thjesht nuk pyet kurrë sa pjata, netë ose porosi qëndrojnë pas shumës.",
          "Das Amt druckt beide Zahlen in den Kopf der Meldung, die reale zuerst. Im Betrieb ist es meist anders, oder eine fehlt: Das System addiert Rechnungen, und Rechnungen lauten auf Euro. Niemand verbirgt etwas. Der Bericht fragt nur nie, wie viele Essen, Nächte oder Aufträge hinter der Summe stehen.") },
        { type: "callout", reading: true, text: x(
          "A till counts money. It takes a second number to count guests.",
          "Arka numëron para. Për të numëruar mysafirët duhet një numër i dytë.",
          "Die Kasse zählt Geld. Um Gäste zu zählen, braucht es eine zweite Zahl.") },
      ],
      note: x(
        "Destatis, press release Nr. 449 (2026): changes in % against October 2025, preliminary, adjusted for calendar effects. Real turnover stands for the amount sold; it is not a count of meals. How companies report is the editors' reading, not a statistic.",
        "Destatis, njoftimi për shtyp Nr. 449 (2026): ndryshime në % kundrejt tetorit 2025, paraprake, të pastruara nga efektet e kalendarit. Xhiroja reale përfaqëson sasinë e shitur; nuk është numërim pjatash. Si raportojnë firmat është lexim i redaksisë, jo statistikë.",
        "Destatis, Pressemitteilung Nr. 449 (2026): Veränderung in % gegenüber Oktober 2025, vorläufig, kalenderbereinigt. Der reale Umsatz steht für die verkaufte Menge; er ist keine Zählung von Tellern. Wie Betriebe berichten, ist die Lesart der Redaktion, keine Statistik."),
      source: ["real-destatis-hosp-2026"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("One month,", "Një muaj,", "Ein Monat,"), x("two directions", "dy drejtime", "zwei Richtungen")],
      lead: x(
        "The same comparison for five trades: October 2026 against October 2025. The first dot is turnover in euros, the second is turnover with the trade's own price change taken out. In four of the five, the first is above zero and the second below it.",
        "I njëjti krahasim për pesë degë: tetor 2026 kundrejt tetorit 2025. Pika e parë është xhiroja në euro, e dyta xhiroja pa ndryshimin e çmimeve të vetë degës. Në katër nga pesë, e para është mbi zero dhe e dyta nën të.",
        "Derselbe Vergleich für fünf Branchen: Oktober 2026 gegenüber Oktober 2025. Der erste Punkt ist der Umsatz in Euro, der zweite der Umsatz ohne die Preisänderung der Branche. In vier von fünf liegt der erste über null und der zweite darunter."),
      blocks: [
        { type: "dumbbell", from: x("In euros (nominal)", "Në euro (nominale)", "In Euro (nominal)"), to: x("Prices taken out (real)", "Pa çmimet (reale)", "Ohne Preise (real)"), min: -10, max: 20, rowH: 24, source: ["real-destatis-hosp-2026", "real-destatis-retail-2026"],
          label: x("Turnover, change in % against October 2025, Germany (October 2026)", "Xhiroja, ndryshimi në % kundrejt tetorit 2025, Gjermani (tetor 2026)", "Umsatz, Veränderung in % gegenüber Oktober 2025, Deutschland (Oktober 2026)"),
          rows: [
            { k: x("Fuel stations", "Karburantet", "Tankstellen"), a: 14.6, an: x("+14.6%", "+14,6%", "+14,6 %"), b: -6.4, bn: x("−6.4%", "−6,4%", "−6,4 %"), alert: true },
            { k: x("Restaurants, bars", "Gastronomia", "Gastronomie"), a: 5.5, an: x("+5.5%", "+5,5%", "+5,5 %"), b: -2.3, bn: x("−2.3%", "−2,3%", "−2,3 %"), alert: true },
            { k: x("Accommodation", "Hotelet", "Beherbergung"), a: 1.2, an: x("+1.2%", "+1,2%", "+1,2 %"), b: -3.6, bn: x("−3.6%", "−3,6%", "−3,6 %") },
            { k: x("Retail, total", "Pakica gjithsej", "Einzelhandel"), a: 0.9, an: x("+0.9%", "+0,9%", "+0,9 %"), b: -2.1, bn: x("−2.1%", "−2,1%", "−2,1 %") },
            { k: x("Online, mail order", "Online dhe postë", "Online, Versand"), a: 6.7, an: x("+6.7%", "+6,7%", "+6,7 %"), b: 6.1, bn: x("+6.1%", "+6,1%", "+6,1 %") },
          ] },
        { type: "p", text: x(
          "The gap between the dots is the price. By the editors' arithmetic it is about 22% for fuel stations, 8% for restaurants, 5% for accommodation, 3% for retail as a whole and under 1% online. Of the five, only online trade grew by selling more. One general inflation rate would have hidden all of this.",
          "Hendeku midis pikave është çmimi. Sipas llogarisë së redaksisë, ai është rreth 22% te karburantet, 8% te gastronomia, 5% te hotelet, 3% te pakica në tërësi dhe nën 1% te shitja online. Nga të pesta, vetëm tregtia online u rrit duke shitur më shumë. Një normë e vetme inflacioni do t'i kishte fshehur të gjitha këto.",
          "Der Abstand zwischen den Punkten ist der Preis. Nach Rechnung der Redaktion sind es rund 22 % bei Tankstellen, 8 % in der Gastronomie, 5 % bei der Beherbergung, 3 % im Einzelhandel insgesamt und unter 1 % online. Von den fünf wuchs nur der Onlinehandel, weil er mehr verkaufte. Eine einzige Inflationsrate hätte all das verdeckt.") },
      ],
      note: x(
        "Destatis (2026), press releases Nr. 449 and 415: preliminary, year-on-year change in %. Gap: (1 + nominal) ÷ (1 + real) − 1. In hospitality, turnover and prices are both without VAT, so 8% is not the rise on the menu. Fuel stations include their shops.",
        "Destatis (2026), njoftimet Nr. 449 dhe 415: paraprake, ndryshimi vjetor në %. Hendeku: (1 + nominale) ÷ (1 + reale) − 1. Te hoteleri-gastronomia, xhiroja dhe çmimet janë pa TVSH, prandaj 8% nuk është rritja në menu. Karburantet përfshijnë dyqanet e tyre.",
        "Destatis (2026), Pressemitteilungen Nr. 449 und 415: vorläufig, Veränderung zum Vorjahr in %. Abstand: (1 + nominal) ÷ (1 + real) − 1. Im Gastgewerbe sind Umsatz und Preise ohne Mehrwertsteuer, 8 % sind also nicht der Anstieg auf der Speisekarte. Tankstellen mit ihren Shops."),
      source: ["real-destatis-hosp-2026", "real-destatis-retail-2026"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Four steps", "Katër hapa", "Vier Schritte"), x("to a real figure", "te shifra reale", "zur realen Zahl")],
      lead: x(
        "Wages show the method at its simplest. In the third quarter of 2026, pay in Germany rose by 4.3% on the year before and consumer prices by 2.9%. The real wage rose by 1.3%. The statistics office does it with one division, and any figure in money can go the same way.",
        "Pagat e tregojnë metodën në formën më të thjeshtë. Në tremujorin e tretë të 2026-s, pagat në Gjermani u rritën 4,3% kundrejt një viti më parë dhe çmimet e konsumit 2,9%. Paga reale u rrit 1,3%. Enti i statistikave e bën me një pjesëtim, dhe çdo shifër në para mund të kalojë të njëjtën rrugë.",
        "Löhne zeigen die Methode am einfachsten. Im dritten Quartal 2026 stiegen die Verdienste in Deutschland zum Vorjahr um 4,3 % und die Verbraucherpreise um 2,9 %. Der Reallohn stieg um 1,3 %. Das Statistische Bundesamt braucht dafür eine Division, und jede Zahl in Geld kann denselben Weg gehen."),
      blocks: [
        { type: "steps", items: [
          { h: x("Take the figure in money", "Merr shifrën në para", "Die Zahl in Geld nehmen"), p: x("as an index: last year = 100, this year = 104.3", "si indeks: viti i kaluar = 100, sivjet = 104,3", "als Index: Vorjahr = 100, dieses Jahr = 104,3") },
          { h: x("Find the price index that fits", "Gjej indeksin e duhur të çmimeve", "Den passenden Preisindex suchen"), p: x("wages: what employees buy; turnover: what you sell", "pagat: çfarë blejnë punonjësit; xhiroja: çfarë shet ti", "Löhne: was Beschäftigte kaufen; Umsatz: was Sie verkaufen") },
          { h: x("Divide, do not subtract", "Pjesëto, mos zbrit", "Teilen, nicht abziehen"), p: x("money index ÷ price index × 100", "indeksi në para ÷ indeksi i çmimeve × 100", "Geldindex ÷ Preisindex × 100") },
          { h: x("Check it against a count", "Krahasoje me një numërim", "Mit einer Menge abgleichen"), p: x("nights, meals, orders, hours: they should tell the same story", "netë, pjata, porosi, orë: duhet të tregojnë të njëjtën histori", "Nächte, Essen, Aufträge, Stunden: Sie sollten dasselbe erzählen") },
        ] },
        { type: "callout", reading: true, text: x(
          "With small changes, subtracting comes close. With a price rise of 20%, it does not.",
          "Me ndryshime të vogla, zbritja del afër. Me një rritje çmimesh 20%, jo.",
          "Bei kleinen Änderungen liegt Abziehen nahe dran. Bei 20 % Preisanstieg nicht mehr.") },
      ],
      note: x(
        "Destatis, page “Real and nominal wages” (read 22 December 2026): the real wage index is the quotient of the nominal wage index and the consumer price index, not the difference of the two rates. Rounded rates give 1.4 here instead of the published 1.3%. Step 4 and its examples are the editors'. Relative percentages are in No. 118.",
        "Destatis, faqja “Pagat reale dhe nominale” (lexuar më 22 dhjetor 2026): indeksi i pagës reale është herësi i indeksit të pagës nominale me indeksin e çmimeve të konsumit, jo diferenca e dy normave. Normat e rrumbullakuara japin këtu 1,4 në vend të 1,3% të botuar. Hapi 4 dhe shembujt janë të redaksisë. Përqindjet relative janë te Nr. 118.",
        "Destatis, Themenseite „Reallöhne und Nominallöhne“ (gelesen am 22. Dezember 2026): Der Reallohnindex ist der Quotient aus Nominallohn- und Verbraucherpreisindex, nicht die Differenz der Raten. Gerundete Raten ergeben hier 1,4 statt der veröffentlichten 1,3 %. Schritt 4 und seine Beispiele: Redaktion. Relative Prozente: Nr. 118."),
      source: ["real-destatis-wages-2026"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The bigger number", "Numri më i madh", "Die größere Zahl"), x("feels better", "ndihet më mirë", "fühlt sich besser an")],
      lead: x(
        "Economists call it the money illusion: thinking in the number on the note instead of what it buys. In 2021–2022 a Brazilian team repeated the classic test. Two women get a rise. Maria's is smaller in reais but larger once inflation is taken out; Carolina's is the other way round.",
        "Ekonomistët e quajnë iluzioni i parasë: të mendosh me numrin në kartëmonedhë, jo me atë që blen. Në 2021–2022 një ekip brazilian e përsëriti provën klasike. Dy gra marrin rritje page. E Marias është më e vogël në para, por më e madhe pasi hiqet inflacioni; ajo e Carolinës e kundërta.",
        "Ökonomen nennen es Geldillusion: in der Zahl auf dem Schein zu denken statt in dem, was man dafür bekommt. 2021–2022 wiederholte ein brasilianisches Team den klassischen Test. Zwei Frauen erhalten mehr Lohn. Marias Plus ist in Geld kleiner, ohne Inflation aber größer; bei Carolina ist es umgekehrt."),
      blocks: [
        { type: "hbars", max: 100, source: ["real-moraes-2024"],
          label: x("Share who named Maria, the one with the larger real rise, %, by question (Brazil, 2021–2022)", "Pjesa që tha Maria, ajo me rritjen reale më të madhe, %, sipas pyetjes (Brazil, 2021–2022)", "Anteil, der Maria nannte, die mit dem größeren realen Plus, %, nach Frage (Brasilien, 2021–2022)"),
          items: [
            { k: x("Who is better off in economic terms?", "Kush del më mirë ekonomikisht?", "Wer steht wirtschaftlich besser da?"), v: 78, n: pc(78) },
            { k: x("Who is happier?", "Kush është më e lumtur?", "Wer ist zufriedener?"), v: 49, n: pc(49), alert: true },
            { k: x("Who is more likely to leave the job?", "Kush ka më shumë gjasa ta lërë punën?", "Wer kündigt eher?"), v: 62, n: pc(62), alert: true },
          ] },
        { type: "p", text: x(
          "Most of those asked about money did the sum right. Yet most of those asked who would leave named the woman who was better off. Real pay is less clear: a study of British employees from 1991 to 1999 found those with a pay cut less satisfied than others, but no worse off than those with a freeze. It saw no sign of the illusion.",
          "Nga ata që u pyetën për paratë, shumica e bënë llogarinë saktë. Por nga ata që u pyetën kush do të ikte, shumica thanë atë që kishte dalë më mirë. Me paga të vërteta tabloja është më pak e qartë: një studim me punonjës britanikë, 1991–1999, i gjeti ata me ulje page më pak të kënaqur se të tjerët, por jo më keq se ata me pagë të ngrirë. Nuk pa shenjë të iluzionit.",
          "Nach dem Geld gefragt, rechneten die meisten richtig. Danach gefragt, wer kündigt, nannten die meisten gerade die Bessergestellte. Bei echten Löhnen ist das Bild weniger klar: Eine Studie mit britischen Beschäftigten von 1991 bis 1999 fand nach Lohnkürzungen weniger Zufriedenheit als bei anderen, aber nicht weniger als bei eingefrorenem Lohn. Ein Zeichen der Illusion sah sie nicht.") },
      ],
      note: x(
        "Moraes Ferreira et al. (2024), read as the authors' preprint: 372 people online, each question put to a different group, mostly well educated; 112, 118 and 112 answers. Invented cases, no real money. Smith (2002), University of Warwick: over 6,000 people in the British Household Panel, only those who stayed in the same job. Pay by results is in No. 113.",
        "Moraes Ferreira et al. (2024), lexuar si preprint i autorëve: 372 veta online, çdo pyetje një grupi tjetër, kryesisht me arsim të lartë; 112, 118 dhe 112 përgjigje. Raste të shpikura, pa para të vërteta. Smith (2002), Universiteti i Warwick: mbi 6.000 veta në panelin britanik të familjeve, vetëm ata që mbetën në të njëjtën punë. Paga sipas rezultatit është te Nr. 113.",
        "Moraes Ferreira et al. (2024), gelesen als Preprint der Autoren: 372 Personen online, jede Frage an eine andere Gruppe, meist gut ausgebildet; 112, 118 und 112 Antworten. Erfundene Fälle, kein echtes Geld. Smith (2002), University of Warwick: über 6.000 Personen im britischen Haushaltspanel, nur wer in derselben Stelle blieb. Bezahlung nach Ergebnis: Nr. 113."),
      source: ["real-moraes-2024", "real-smith-2002"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("The right index,", "Indeksi i duhur,", "Der richtige Index,"), x("not the famous one", "jo ai i famshmi", "nicht der bekannte")],
      lead: x(
        "The inflation rate in the news measures what households buy: 2.8% in October 2026, 2.6% in November. Your prices are not that basket. In November, prices of restaurant and accommodation services were 3.2% higher than a year before, fuel 19.8%, food 0.8%.",
        "Norma e inflacionit në lajme mat çfarë blejnë familjet: 2,8% në tetor 2026, 2,6% në nëntor. Çmimet e tua nuk janë ajo shportë. Në nëntor, çmimet e shërbimeve të restoranteve dhe hoteleve ishin 3,2% më të larta se një vit më parë, karburantet 19,8%, ushqimet 0,8%.",
        "Die Inflationsrate in den Nachrichten misst, was Haushalte kaufen: 2,8 % im Oktober 2026, 2,6 % im November. Ihre Preise sind nicht dieser Korb. Im November kosteten Gaststätten- und Beherbergungsdienste 3,2 % mehr als ein Jahr zuvor, Kraftstoffe 19,8 %, Nahrungsmittel 0,8 %."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Your own prices first", "Së pari çmimet e tua", "Zuerst die eigenen Preise"), p: x("the same twenty items or room types, this year and last", "të njëjtat njëzet artikuj ose tipa dhomash, sivjet dhe vjet", "dieselben zwanzig Artikel oder Zimmertypen, heute und vor einem Jahr") },
          { h: x("Else the trade's index", "Përndryshe indeksi i degës", "Sonst der Index der Branche"), p: x("from the statistics office, on the same basis: with or without VAT", "nga enti i statistikave, mbi të njëjtën bazë: me ose pa TVSH", "vom Statistikamt, auf derselben Basis: mit oder ohne Mehrwertsteuer") },
          { h: x("General inflation last", "Inflacioni i përgjithshëm i fundit", "Die Inflationsrate zuletzt"), p: x("it fits wages and household budgets, not turnover", "u shkon pagave dhe buxheteve familjare, jo xhiros", "sie passt zu Löhnen und Haushaltskassen, nicht zum Umsatz") },
          { h: x("Old targets, new money", "Synime të vjetra, para të reja", "Alte Ziele, neues Geld"), p: x("consumer prices: 100 in 2020, 125.9 in November 2026", "çmimet e konsumit: 100 në 2020, 125,9 në nëntor 2026", "Verbraucherpreise: 100 im Jahr 2020, 125,9 im November 2026") },
        ] },
        { type: "example", label: x("Editors' arithmetic: fuel stations, October 2026", "Llogari e redaksisë: karburantet, tetor 2026", "Rechnung der Redaktion: Tankstellen, Oktober 2026"), text: x(
          "Turnover in euros rose by 14.6%. Divided by general inflation (2.8%), that looks like real growth of 11.5%. With the trade's own prices, the office finds a fall of 6.4%. Same till, same month, opposite sign.",
          "Xhiroja në euro u rrit 14,6%. E pjesëtuar me inflacionin e përgjithshëm (2,8%), duket si rritje reale 11,5%. Me çmimet e vetë degës, enti gjen një rënie prej 6,4%. E njëjta arkë, i njëjti muaj, shenjë e kundërt.",
          "Der Umsatz in Euro stieg um 14,6 %. Geteilt durch die allgemeine Inflation (2,8 %) sieht das nach 11,5 % realem Wachstum aus. Mit den Preisen der Branche findet das Amt ein Minus von 6,4 %. Dieselbe Kasse, derselbe Monat, umgekehrtes Vorzeichen.") },
      ],
      note: x(
        "Destatis (2026), press releases Nr. 429 (consumer prices, November; year-on-year change in %, index 2020 = 100) and Nr. 415 (retail). The order of the indices is the editors' advice; the twenty items are a suggestion, not a standard. Months of different seasons are in No. 148.",
        "Destatis (2026), njoftimet Nr. 429 (çmimet e konsumit, nëntor; ndryshimi vjetor në %, indeksi 2020 = 100) dhe Nr. 415 (pakica). Radha e indekseve është këshillë e redaksisë; njëzet artikujt janë sugjerim, jo standard. Muajt e stinëve të ndryshme janë te Nr. 148.",
        "Destatis (2026), Pressemitteilungen Nr. 429 (Verbraucherpreise, November; Veränderung zum Vorjahr in %, Index 2020 = 100) und Nr. 415 (Einzelhandel). Die Reihenfolge der Indizes ist ein Rat der Redaktion; die zwanzig Artikel sind ein Vorschlag, kein Standard. Saison: Nr. 148."),
      source: ["real-destatis-cpi-2026", "real-destatis-retail-2026"],
    },
    {
      id: "tool", tool: "/tools/ops-report/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The card for", "Karta për një", "Die Karte für"), x("a figure in euros", "shifër në euro", "eine Euro-Zahl")],
      lead: x(
        "Operations Report puts each measure of a week or month beside the period before and its target. Most of its measures are counts and rates, which no price can inflate; for a hotel it also shows figures in euros. It does not correct them for prices. This card does that part, before the figure goes into the report.",
        "Operations Report e vë çdo tregues të javës ose muajit krah periudhës së mëparshme dhe synimit. Shumica e treguesve janë numërime dhe norma, që asnjë çmim nuk i fryn; për një hotel tregon edhe shifra në euro. Ato nuk i korrigjon për çmimet. Atë pjesë e bën kjo kartë, para se shifra të hyjë në raport.",
        "Operations Report stellt jede Kennzahl einer Woche oder eines Monats neben den Zeitraum davor und das Ziel. Die meisten sind Mengen und Quoten, die kein Preis aufbläht; für ein Hotel zeigt es auch Zahlen in Euro. Um Preise bereinigt es sie nicht. Das übernimmt diese Karte, bevor die Zahl in den Bericht kommt."),
      blocks: [
        { type: "form", items: [
          { h: x("The figure in euros", "Shifra në euro", "Die Zahl in Euro"), hint: x("this period, the same period last year, change in %", "kjo periudhë, e njëjta periudhë vjet, ndryshimi në %", "dieser Zeitraum, derselbe im Vorjahr, Änderung in %") },
          { h: x("Our price change", "Ndryshimi i çmimeve tona", "Unsere Preisänderung"), hint: x("which index, from where, with or without VAT", "cili indeks, nga vjen, me ose pa TVSH", "welcher Index, woher, mit oder ohne Mehrwertsteuer") },
          { h: x("The real change", "Ndryshimi real", "Die reale Änderung"), hint: x("divided, and written beside the first figure", "me pjesëtim, i shkruar krah shifrës së parë", "geteilt und neben die erste Zahl geschrieben") },
          { h: x("The count", "Numërimi", "Die Menge"), hint: x("nights, meals, orders or hours in the same period", "netë, pjata, porosi ose orë në të njëjtën periudhë", "Nächte, Essen, Aufträge oder Stunden im selben Zeitraum") },
          { h: x("If they disagree", "Nëse nuk përputhen", "Wenn sie sich widersprechen"), hint: x("a different mix, discounts, a wrong index: find which", "përzierje tjetër, zbritje, indeks i gabuar: gjej cila", "anderer Mix, Rabatte, falscher Index: herausfinden, was") },
          { h: x("The sentence", "Fjalia", "Der Satz"), hint: x("“up … in euros, … in real terms, with … units”", "“… më shumë në euro, … në terma realë, me … njësi”", "„… mehr in Euro, real …, bei … Einheiten“") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, following the way Destatis (2026) publishes both figures; it has not been tested. A real figure is an estimate: it is only as good as its price index. Targets at round numbers are in No. 122.",
        "Karta është propozim i redaksisë, sipas mënyrës si i boton Destatis (2026) të dyja shifrat; nuk është provuar. Shifra reale është vlerësim: vlen sa vlen indeksi i saj i çmimeve. Synimet me numra të rrumbullakët janë te Nr. 122.",
        "Die Karte ist ein Vorschlag der Redaktion nach der Art, wie Destatis (2026) beide Zahlen veröffentlicht; sie ist nicht geprüft. Eine reale Zahl ist eine Schätzung: Sie ist nur so gut wie ihr Preisindex. Ziele mit runden Zahlen stehen in Nr. 122."),
      source: ["real-destatis-hosp-2026"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
