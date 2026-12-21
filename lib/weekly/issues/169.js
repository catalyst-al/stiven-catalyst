// Management Review, No. 169: Coming back after a long illness: what German law sets in motion after six weeks of sick
// leave, how many of those off sick for a long time say they were offered it, what helps and what holds back the way
// back to work, what a phased return did for 1,875 people after rehabilitation, how contact and the return plan are
// kept, and a return-to-work card. Block: People. Facts and their sources: docs/revista/management-review-nr-169.md.
// Read in full: § 167 SGB IX and § 74 SGB V (gesetze-im-internet.de, the whole sections; § 44 SGB IX read alongside),
// Bühne, Alles, Hetzel & Mozdzanowski (2022, ASU Arbeitsmedizin Sozialmedizin Umweltmedizin, the publisher's PDF),
// Bethge (2016, Scandinavian Journal of Work, Environment & Health, the journal's PDF), Cancelliere et al. (2016,
// Chiropractic & Manual Therapies, NCBI full text) and the recommendations of NICE guideline NG146 (2019, the whole
// chapter). Not used: the Cochrane review of van Vilsteren et al. (2015; only the abstract opened), the BAuA fact sheet
// on BEM (the server refused), and a Finnish trial of early part-time sick leave (Viikari-Juntura et al. 2012, read but
// about short absences). Sickness absence and its rate are in No. 92, working while sick in No. 129; No. 75 names a
// phased return in one line.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 169,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Coming back", "Kthimi", "Die Rückkehr"), x("after a long illness", "pas një sëmundjeje të gjatë", "nach langer Krankheit")],
  sub: x(
    "What German law sets in motion after six weeks of sick leave, how many say they were offered it, what helps the way back, what a phased return changed after rehabilitation, and a return-to-work card.",
    "Çfarë vë në lëvizje ligji gjerman pas gjashtë javësh leje sëmundjeje, sa thonë se iu ofrua, çfarë e ndihmon kthimin, çfarë ndryshoi rikthimi gradual pas rehabilitimit, dhe një kartë për kthimin në punë.",
    "Was das deutsche Recht nach sechs Wochen Arbeitsunfähigkeit in Gang setzt, wie viele sagen, dass es ihnen angeboten wurde, was die Rückkehr erleichtert, was die stufenweise Wiedereingliederung nach der Reha änderte, und eine Rückkehrkarte."),
  seo: x(
    "Return to work after long sick leave: the German BEM after six weeks, who is offered it, what helps, what a phased return changed, and a return plan.",
    "Kthimi në punë pas lejes së gjatë: BEM-i gjerman pas gjashtë javësh, kujt i ofrohet, çfarë ndihmon, rikthimi gradual dhe një plan kthimi.",
    "Rückkehr nach langer Krankheit: BEM nach sechs Wochen, wem es angeboten wird, was hilft, was die stufenweise Wiedereingliederung bringt, ein Plan."),
  feature: x(
    "After six weeks of sick leave in a year, German employers must ask how the person can come back and stay. In a 2018 survey, fewer than half of those off sick for 31 working days or more said they had been asked. Issue 169 shows what the law sets in motion, who is offered it, what helps the way back, what a return in steps, starting at two hours a day, changed for 1,875 people after rehabilitation, and how a manager keeps contact and a written plan without handling a diagnosis.",
    "Pas gjashtë javësh leje sëmundjeje brenda një viti, punëdhënësi gjerman duhet të pyesë si mund të kthehet personi dhe të mbetet në punë. Në një anketë të 2018-s, më pak se gjysma e atyre që kishin munguar 31 ditë pune ose më shumë thanë se i kishin pyetur. Numri 169 tregon çfarë vë në lëvizje ligji, kujt i ofrohet, çfarë e ndihmon kthimin, çfarë ndryshoi një kthim me hapa, që nis me dy orë në ditë, për 1.875 njerëz pas rehabilitimit, dhe si mban një menaxher kontaktin dhe një plan të shkruar pa prekur diagnozën.",
    "Nach sechs Wochen Arbeitsunfähigkeit im Jahr müssen Arbeitgeber in Deutschland klären, wie die Person zurückkommen und bleiben kann. In einer Befragung von 2018 sagte weniger als die Hälfte derer, die 31 Arbeitstage oder mehr krank waren, man habe sie gefragt. Ausgabe 169 zeigt, was das Gesetz in Gang setzt, wem es angeboten wird, was die Rückkehr erleichtert, was eine Rückkehr in Stufen ab zwei Stunden am Tag für 1.875 Menschen nach der Reha änderte und wie eine Führungskraft Kontakt und einen schriftlichen Plan hält, ohne eine Diagnose anzufassen."),
  figure: { n: pcd("45.7"), by: "Bühne et al. (2022)", t: x(
    "of employees off sick for 31 working days or more in a year said their employer had offered them the German return process (survey of 2018).",
    "e punonjësve që kishin munguar për sëmundje 31 ditë pune ose më shumë në një vit thanë se punëdhënësi u kishte ofruar procesin gjerman të kthimit (anketa e 2018-s).",
    "der Beschäftigten mit 31 oder mehr Arbeitsunfähigkeitstagen im Jahr gaben an, ihr Arbeitgeber habe ihnen ein BEM angeboten (Befragung 2018).") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Six weeks, then a question", "Gjashtë javë, pastaj një pyetje", "Sechs Wochen, dann eine Frage") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Two hours a day, then more", "Dy orë në ditë, pastaj më shumë", "Zwei Stunden am Tag, dann mehr") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The return-to-work card", "Karta e kthimit në punë", "Die Rückkehrkarte") },
  ],
  sources: ["rtw-sgb9-167", "rtw-sgb5-74", "rtw-buhne-2022", "rtw-cancelliere-2016", "rtw-bethge-2016", "rtw-nice-ng146-2019"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A long illness takes a person out of the team for weeks or months. The work is shared out, the rota closes the gap, and the absent colleague slowly drops out of the conversation. Then comes the first day back, often with less strength than before. Whether that return holds depends partly on what the workplace did in the meantime.",
        "Një sëmundje e gjatë e nxjerr një njeri nga ekipi për javë ose muaj. Puna ndahet, orari e mbyll boshllëkun, dhe kolegu që mungon del ngadalë nga biseda. Pastaj vjen dita e parë e kthimit, shpesh me më pak forcë se më parë. Nëse ky kthim mban, varet pjesërisht nga ajo që bëri vendi i punës ndërkohë.",
        "Eine lange Krankheit nimmt einen Menschen für Wochen oder Monate aus dem Team. Die Arbeit wird verteilt, der Dienstplan schließt die Lücke, und die fehlende Kollegin verschwindet langsam aus dem Gespräch. Dann kommt der erste Tag zurück, oft mit weniger Kraft als vorher. Ob die Rückkehr hält, hängt auch davon ab, was der Betrieb in der Zwischenzeit getan hat."),
      body: x(
        "The story starts with a German law and a survey of whether it reaches people. The numbers show who is offered the process. The model lists what helps the way back and what holds it back. The research follows a return in steps after rehabilitation. The last pages show how contact and a return plan are kept.",
        "Historia nis me një ligj gjerman dhe një anketë nëse ai u arrin njerëzve. Shifrat tregojnë kujt i ofrohet procesi. Modeli rendit çfarë e ndihmon kthimin dhe çfarë e pengon. Kërkimi ndjek një kthim me hapa pas rehabilitimit. Faqet e fundit tregojnë si mbahet kontakti dhe një plan kthimi.",
        "Die Geschichte beginnt mit einem deutschen Gesetz und einer Befragung, ob es die Menschen erreicht. Die Zahlen zeigen, wem das Verfahren angeboten wird. Das Modell nennt, was die Rückkehr erleichtert und was sie bremst. Die Forschung folgt einer Rückkehr in Stufen nach der Reha. Die letzten Seiten zeigen, wie Kontakt und ein Rückkehrplan gehalten werden."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Six weeks,", "Gjashtë javë,", "Sechs Wochen,"), x("then a question", "pastaj një pyetje", "dann eine Frage")],
      lead: x(
        "Since 2004, German law has set a clear trigger. When an employee is unable to work for more than six weeks within a year, in one stretch or in several, the employer must clarify, with the person's consent, how the illness can be overcome, how a new absence can be prevented and how the job can be kept. The process is called BEM.",
        "Që nga viti 2004, ligji gjerman ka vendosur një shkas të qartë. Kur një punonjës nuk është në gjendje të punojë për më shumë se gjashtë javë brenda një viti, në një periudhë ose në disa, punëdhënësi duhet të sqarojë, me pëlqimin e personit, si mund të kapërcehet sëmundja, si mund të parandalohet një mungesë e re dhe si mund të ruhet vendi i punës. Procesi quhet BEM.",
        "Seit 2004 setzt das deutsche Recht einen klaren Auslöser. Ist jemand innerhalb eines Jahres länger als sechs Wochen ununterbrochen oder wiederholt arbeitsunfähig, klärt der Arbeitgeber mit Zustimmung der Person, wie die Arbeitsunfähigkeit überwunden, erneuter vorgebeugt und der Arbeitsplatz erhalten werden kann: das betriebliche Eingliederungsmanagement, BEM."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pcd("45.7"), t: x("of 1,347 employees with 31 or more sick days in a year said they had been offered BEM", "e 1.347 punonjësve me 31 e më shumë ditë sëmundjeje në vit thanë se iu ishte ofruar BEM", "von 1.347 Beschäftigten mit 31 oder mehr Krankheitstagen im Jahr nannten ein BEM-Angebot") },
          { n: pcd("60.2"), t: x("of those offered took it up: 370 of 615", "e atyre që iu ofrua e pranuan: 370 nga 615", "derer mit Angebot nahmen es an: 370 von 615") },
        ] },
        { type: "p", text: x(
          "The figures come from a national survey of about 20,000 workers in 2017 and 2018, the first round to ask about BEM. Of the employees, 7.8% reported 31 or more days off sick in the previous year. Those were asked one question: had their employer offered them BEM because of the long absence? Fewer than half said yes.",
          "Shifrat vijnë nga një anketë kombëtare me rreth 20.000 të punësuar në 2017 dhe 2018, raundi i parë që pyeti për BEM-in. Nga punonjësit, 7,8% raportuan 31 ose më shumë ditë sëmundjeje në vitin e kaluar. Atyre iu bë një pyetje: a u kishte ofruar punëdhënësi BEM për shkak të mungesës së gjatë? Më pak se gjysma thanë po.",
          "Die Zahlen stammen aus einer bundesweiten Befragung von rund 20.000 Erwerbstätigen 2017 und 2018, der ersten Welle mit Fragen zum BEM. Von den Beschäftigten gaben 7,8 % an, im Vorjahr 31 oder mehr Tage krank gewesen zu sein. Sie bekamen eine Frage: Hatte der Arbeitgeber ihnen wegen der langen Krankheit ein BEM angeboten? Weniger als die Hälfte sagte Ja.") },
        { type: "callout", reading: true, text: x(
          "The law starts a conversation. By the workers' own account, in more than half of the cases it never began.",
          "Ligji nis një bisedë. Sipas vetë punonjësve, në më shumë se gjysmën e rasteve ajo nuk filloi kurrë.",
          "Das Gesetz eröffnet ein Gespräch. Nach Angaben der Beschäftigten begann es in mehr als der Hälfte der Fälle nie.") },
      ],
      note: x(
        "§ 167(2) SGB IX. Bühne et al. (2022): BIBB/BAuA Employment Survey 2018, interviews from October 2017 to April 2018; self-reported, one point in time. 31 working days stand for six weeks in a five-day week, so some in the sample were not entitled and some entitled people were missed. Sickness absence is in No. 92, working while sick in No. 129.",
        "§ 167(2) SGB IX. Bühne et al. (2022): Anketa e të punësuarve BIBB/BAuA 2018, intervista nga tetori 2017 deri në prill 2018; të vetëdeklaruara, në një moment të vetëm. 31 ditë pune zëvendësojnë gjashtë javë në një javë pune me pesë ditë, ndaj disa në mostër nuk kishin të drejtë dhe disa me të drejtë mbetën jashtë. Mungesat nga sëmundja janë te Nr. 92, puna me sëmundje te Nr. 129.",
        "§ 167 Abs. 2 SGB IX. Bühne et al. (2022): BIBB/BAuA-Erwerbstätigenbefragung 2018, Interviews Oktober 2017 bis April 2018; Selbstauskunft, ein Zeitpunkt. 31 Arbeitstage stehen bei einer Fünftagewoche für sechs Wochen; manche im Sample hatten keinen Anspruch, manche Berechtigte fehlen. Krankenstand in Nr. 92, krank arbeiten in Nr. 129."),
      source: ["rtw-sgb9-167", "rtw-buhne-2022"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Who is asked,", "Kush pyetet,", "Wer gefragt wird"), x("and who is not", "dhe kush jo", "und wer nicht")],
      lead: x(
        "The offer depended on where people worked. In the public service almost six in ten of those off sick for a long time reported one, in crafts and trade about one in three. It also depended on how long they had been away: of those with fewer than 50 sick days, only 31.5% had been asked.",
        "Oferta varej nga vendi ku punonin njerëzit. Në shërbimin publik, gati gjashtë në dhjetë nga ata që kishin munguar gjatë raportuan një të tillë, në zejtari dhe tregti rreth një në tre. Varej edhe nga sa kohë kishin munguar: nga ata me më pak se 50 ditë sëmundjeje, vetëm 31,5% ishin pyetur.",
        "Das Angebot hing davon ab, wo jemand arbeitete. Im öffentlichen Dienst nannten fast sechs von zehn Langzeitkranken eins, im Handwerk und im Handel etwa jeder Dritte. Es hing auch davon ab, wie lange jemand fehlte: Von denen mit weniger als 50 Krankheitstagen waren nur 31,5 % gefragt worden."),
      blocks: [
        { type: "hbars", max: 100, source: ["rtw-buhne-2022"],
          label: x("Offered BEM after 31 or more sick days, by sector, % (Germany, 2018)", "U ofrua BEM pas 31 e më shumë ditë sëmundjeje, sipas sektorit, % (Gjermani, 2018)", "BEM-Angebot nach 31 oder mehr Krankheitstagen, nach Bereich, % (Deutschland, 2018)"),
          items: [
            { k: x("Public service", "Shërbimi publik", "Öffentlicher Dienst"), v: 58.1, n: pcd("58.1") },
            { k: x("Industry", "Industria", "Industrie"), v: 50.2, n: pcd("50.2") },
            { k: x("Other services", "Shërbime të tjera", "Sonstige Dienstleistungen"), v: 35.5, n: pcd("35.5") },
            { k: x("Trade", "Tregtia", "Handel"), v: 32.6, n: pcd("32.6") },
            { k: x("Crafts", "Zejtaria", "Handwerk"), v: 32.0, n: pcd("32.0"), alert: true },
          ] },
        { type: "p", text: x(
          "Where the workplace had run health promotion in the past two years, 60.2% had been offered BEM; where it had not, 31.7%. With a works council, the odds of an offer were 1.7 times higher, after the other factors were taken into account. Once they were, most of the gaps between sectors shrank.",
          "Aty ku vendi i punës kishte zhvilluar masa për shëndetin në dy vitet e fundit, 60,2% e kishin marrë ofertën e BEM-it; aty ku jo, 31,7%. Me një këshill punonjësish, gjasat e një oferte ishin 1,7 herë më të larta, pasi u morën parasysh faktorët e tjerë. Pasi u morën parasysh, shumica e dallimeve mes sektorëve u ngushtuan.",
          "Wo der Betrieb in den letzten zwei Jahren Gesundheitsförderung angeboten hatte, war 60,2 % ein BEM angeboten worden, sonst 31,7 %. Mit Betriebs- oder Personalrat war die Chance auf ein Angebot 1,7-mal höher, nach Berücksichtigung der übrigen Merkmale. Danach schrumpften die meisten Unterschiede zwischen den Bereichen.") },
      ],
      note: x(
        "Bühne et al. (2022), tables 2 and 3: 1,347 employees, mean age 50.4, on average 83.2 sick days. Odds ratio for a works or staff council 1.66 in the adjusted model; after adjustment only other services stayed lower than the public service (0.64). A survey shows association, not cause.",
        "Bühne et al. (2022), tabelat 2 dhe 3: 1.347 punonjës, mosha mesatare 50,4 vjet, mesatarisht 83,2 ditë sëmundjeje. Raporti i gjasave për një këshill punonjësish 1,66 në modelin e rregulluar; pas rregullimit vetëm shërbimet e tjera mbetën më poshtë se shërbimi publik (0,64). Një anketë tregon lidhje, jo shkak.",
        "Bühne et al. (2022), Tabellen 2 und 3: 1.347 Beschäftigte, im Mittel 50,4 Jahre, durchschnittlich 83,2 Krankheitstage. Odds Ratio für Betriebs- oder Personalrat 1,66 im adjustierten Modell; danach blieben nur sonstige Dienstleistungen unter dem öffentlichen Dienst (0,64). Eine Befragung zeigt Zusammenhänge, keine Ursachen."),
      source: ["rtw-buhne-2022"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("What helps the way back,", "Çfarë e ndihmon kthimin,", "Was die Rückkehr trägt"), x("what holds it back", "çfarë e pengon", "und was sie bremst")],
      lead: x(
        "A review of 56 systematic reviews looked for what predicts a return to work across many conditions: back pain, mental illness, heart disease, cancer, brain injury. Its most striking finding was that the illness itself mattered less than expected. Expectations, the work and the contact around the person mattered more.",
        "Një përmbledhje e 56 rishikimeve sistematike kërkoi çfarë e parashikon kthimin në punë në shumë sëmundje: dhimbje shpine, sëmundje mendore, sëmundje zemre, kancer, dëmtime të trurit. Gjetja më e habitshme ishte se vetë sëmundja peshonte më pak se ç'pritej. Pritshmëritë, puna dhe kontakti rreth personit peshonin më shumë.",
        "Eine Übersicht über 56 systematische Reviews suchte, was die Rückkehr an die Arbeit über viele Erkrankungen hinweg vorhersagt: Rückenschmerz, psychische Erkrankung, Herzleiden, Krebs, Hirnverletzung. Das auffälligste Ergebnis: Die Krankheit selbst zählte weniger als erwartet. Erwartungen, die Arbeit und der Kontakt rund um die Person zählten mehr."),
      blocks: [
        { type: "lists", cols: [
          { h: x("Helps", "Ndihmon", "Hilft"), accent: true, items: [
            x("expecting to recover and to return", "pritshmëria se do të shërohesh dhe do të kthehesh", "die Erwartung, gesund zu werden und zurückzukehren"),
            x("lighter or modified duties, adjusted hours", "detyra më të lehta ose të ndryshuara, orar i përshtatur", "leichtere oder angepasste Aufgaben, angepasste Zeiten"),
            x("a return plan and someone who coordinates it", "një plan kthimi dhe dikush që e koordinon", "ein Rückkehrplan und jemand, der ihn koordiniert"),
            x("contact between the person, the manager and the doctors", "kontakti mes personit, menaxherit dhe mjekëve", "Kontakt zwischen Person, Führungskraft und Ärzten"),
          ] },
          { h: x("Holds back", "Pengon", "Bremst"), items: [
            x("more pain or disability, depression", "më shumë dhimbje ose paaftësi, depresioni", "mehr Schmerz oder Einschränkung, Depression"),
            x("heavy physical work", "puna e rëndë fizike", "schwere körperliche Arbeit"),
            x("earlier sick leave and spells without work", "leje të mëparshme sëmundjeje dhe periudha pa punë", "frühere Krankschreibungen und Zeiten ohne Arbeit"),
            x("older age", "mosha më e madhe", "höheres Alter"),
          ] },
        ] },
        { type: "callout", reading: true, text: x(
          "Three of the levers sit with the workplace: early contact, adjusted work, and a plan someone owns.",
          "Tre nga levat janë në dorë të vendit të punës: kontakti i hershëm, puna e përshtatur dhe një plan që ka një përgjegjës.",
          "Drei der Hebel liegen beim Betrieb: früher Kontakt, angepasste Arbeit und ein Plan mit einer verantwortlichen Person.") },
      ],
      note: x(
        "Cancelliere et al. (2016): 56 of 94 reviews judged at low risk of bias, searches from 2004 to 2013; over half on musculoskeletal disorders. The synthesis rests on the review authors' conclusions; the primary studies were not rated. Being female was also linked to a slower return; the review does not say why.",
        "Cancelliere et al. (2016): 56 nga 94 rishikime të gjykuara me rrezik të ulët gabimi, kërkime nga 2004 deri në 2013; më shumë se gjysma për çrregullimet muskulo-skeletore. Sinteza mbështetet te përfundimet e autorëve të rishikimeve; studimet primare nuk u vlerësuan. Të qenit grua u lidh gjithashtu me një kthim më të ngadaltë; rishikimi nuk thotë pse.",
        "Cancelliere et al. (2016): 56 von 94 Reviews mit geringem Verzerrungsrisiko, Suchen von 2004 bis 2013; über die Hälfte zu Muskel-Skelett-Erkrankungen. Die Synthese stützt sich auf die Schlüsse der Review-Autoren; die Primärstudien wurden nicht bewertet. Auch weibliches Geschlecht ging mit langsamerer Rückkehr einher; die Übersicht sagt nicht, warum."),
      source: ["rtw-cancelliere-2016"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Two hours a day,", "Dy orë në ditë,", "Zwei Stunden am Tag,"), x("then more", "pastaj më shumë", "dann mehr")],
      lead: x(
        "In Germany, people who finish rehabilitation but cannot yet do their full job can return in steps. They start with at least two hours a day, the doctor sets how the hours rise, and the plan ends at full duties. Sickness benefit continues meanwhile. A study followed those who finished rehabilitation in early 2007 to the end of 2009.",
        "Në Gjermani, kush e mbaron rehabilitimin por ende nuk mund ta bëjë punën e plotë mund të kthehet me hapa. Nis me të paktën dy orë në ditë, mjeku vendos si rriten orët, dhe plani mbaron me detyrat e plota. Ndërkohë pagesa e sëmundjes vazhdon. Një studim ndoqi ata që mbaruan rehabilitimin në fillim të 2007-s deri në fund të 2009-s.",
        "Wer in Deutschland die Reha beendet, aber die volle Arbeit noch nicht schafft, kann stufenweise zurückkehren. Begonnen wird mit mindestens zwei Stunden am Tag, die Ärztin legt die Steigerung fest, am Ende steht die volle Tätigkeit. Die Lohnersatzleistung läuft weiter. Eine Studie begleitete Reha-Abgänger des ersten Halbjahres 2007 bis Ende 2009."),
      blocks: [
        { type: "hbars", max: 10, source: ["rtw-bethge-2016"],
          label: x("Received a disability pension by the end of 2009, % (1,875 people in each group)", "Morën pension invaliditeti deri në fund të 2009-s, % (1.875 njerëz në çdo grup)", "Erwerbsminderungsrente bis Ende 2009, % (je Gruppe 1.875 Personen)"),
          items: [
            { k: x("Matched, no phased return", "Të çiftuar, pa rikthim gradual", "Vergleichsgruppe ohne Stufen"), v: 8.6, n: pcd("8.6"), alert: true },
            { k: x("Phased return", "Rikthim gradual", "Stufenweise Rückkehr"), v: 5.4, n: pcd("5.4") },
          ] },
        { type: "example", label: x("Matched group → phased return, 2007–2009", "Grupi i çiftuar → rikthimi gradual, 2007–2009", "Vergleichsgruppe → stufenweise Rückkehr, 2007–2009"),
          rows: [
            { k: x("Income from work, 3 years", "Të ardhura nga puna, 3 vjet", "Arbeitseinkommen, 3 Jahre"), v: x("€61,937 → €74,856", "61.937 € → 74.856 €", "61.937 € → 74.856 €") },
            { k: x("Days of sickness benefit", "Ditë me pagesë sëmundjeje", "Tage mit Leistungen bei Krankheit"), v: x("243.6 → 191.4", "243,6 → 191,4", "243,6 → 191,4") },
          ],
          text: x(
            "To prevent one disability pension, 31 people had to return in steps; 13 among those sent to rehabilitation by their health insurer. Heart patients showed no effect on pensions.",
            "Për të parandaluar një pension invaliditeti, 31 njerëz duhej të ktheheshin me hapa; 13 ndër ata që i dërgoi në rehabilitim sigurimi shëndetësor. Te të sëmurët me zemër nuk u pa efekt mbi pensionet.",
            "Um eine Erwerbsminderungsrente zu vermeiden, mussten 31 Menschen stufenweise zurückkehren; 13 bei denen, die auf Aufforderung der Krankenkasse in die Reha kamen. Bei Herzpatienten zeigte sich keine Wirkung auf die Renten.") },
      ],
      note: x(
        "Bethge (2016), tables 1–2: German Pension Insurance records; 1,875 of 11,581 eligible people (16.2%) returned in steps and were each matched to one person who did not. Hazard ratio 0.62. An observational study, not a trial: differences that were not recorded, such as motivation, may play a part.",
        "Bethge (2016), tabelat 1–2: të dhënat e Sigurimit Gjerman të Pensioneve; 1.875 nga 11.581 njerëz me të drejtë (16,2%) u kthyen me hapa dhe secili u çiftua me një person që nuk u kthye kështu. Raporti i rrezikut 0,62. Studim vëzhgues, jo provë e rastësishme: dallime që nuk u regjistruan, si motivimi, mund të kenë ndikim.",
        "Bethge (2016), Tabellen 1–2: Daten der Deutschen Rentenversicherung; 1.875 von 11.581 Berechtigten (16,2 %) kehrten stufenweise zurück und erhielten je eine Vergleichsperson ohne Stufen. Hazard Ratio 0,62. Eine Beobachtungsstudie, keine randomisierte: nicht erfasste Unterschiede wie Motivation können mitwirken."),
      source: ["rtw-bethge-2016"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Contact, a plan,", "Kontakti, një plan,", "Kontakt, ein Plan,"), x("a date to review", "një datë rishikimi", "ein Termin zur Prüfung")],
      lead: x(
        "The British guideline on long sickness absence turns the research into steps that can be checked: the first contact, what is written down, when the plan is reviewed. In Germany, the doctor's certificate can state what work is possible; from six weeks on, as a rule, it must say whether a phased return is.",
        "Udhëzimi britanik për mungesat e gjata nga sëmundja e kthen kërkimin në hapa që kontrollohen: kontakti i parë, çfarë shkruhet, kur rishikohet plani. Në Gjermani, vërtetimi i mjekut mund të shënojë çfarë pune është e mundur; nga java e gjashtë, si rregull, duhet të thotë nëse është i mundur një rikthim gradual.",
        "Die britische Leitlinie zu langer Krankheitsabwesenheit macht aus der Forschung prüfbare Schritte: der erste Kontakt, was festgehalten wird, wann der Plan erneut geprüft wird. In Deutschland kann die Arbeitsunfähigkeitsbescheinigung mögliche Tätigkeiten nennen; ab sechs Wochen muss sie in der Regel zur stufenweisen Wiedereingliederung Stellung nehmen."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("First contact", "Kontakti i parë", "Erster Kontakt"), p: x("as early as possible, within four weeks; ask how, how often and by whom", "sa më herët, brenda katër javësh; pyet si, sa shpesh dhe nga kush", "so früh wie möglich, binnen vier Wochen; fragen wie, wie oft und durch wen") },
          { h: x("Confidential record", "Regjistër konfidencial", "Vertrauliche Notiz"), p: x("expected length, recurrence, what the doctor says about capacity", "kohëzgjatja e pritur, përsëritja, çfarë thotë mjeku për aftësinë", "erwartete Dauer, Wiederholung, was die Ärztin zur Leistungsfähigkeit sagt") },
          { h: x("Written plan", "Plan i shkruar", "Schriftlicher Plan"), p: x("each adjustment with a timeframe and how long it is meant to last", "çdo përshtatje me afat dhe sa pritet të zgjasë", "jede Anpassung mit Zeitrahmen und vorgesehener Dauer") },
          { h: x("Review", "Rishikimi", "Überprüfung"), p: x("on dates agreed with the person; after a mental health absence, about three months of support", "në data të rëna dakord me personin; pas një mungese për shëndetin mendor, rreth tre muaj mbështetje", "zu vereinbarten Terminen; nach psychisch bedingter Abwesenheit etwa drei Monate Begleitung") },
          { h: x("Count", "Numëro", "Zählen"), p: x("without names: how long, how often, why; who passed six weeks and who was asked", "pa emra: sa gjatë, sa shpesh, pse; kush i kaloi gjashtë javët dhe kush u pyet", "ohne Namen: wie lange, wie oft, warum; wer sechs Wochen überschritt und wer gefragt wurde") },
        ] },
        { type: "callout", reading: true, text: x(
          "The simplest figure is also the one that is missing: of everyone who passed six weeks this year, how many were asked?",
          "Shifra më e thjeshtë është edhe ajo që mungon: nga të gjithë ata që i kaluan gjashtë javët këtë vit, sa u pyetën?",
          "Die einfachste Zahl ist auch die, die fehlt: Wie viele von allen, die dieses Jahr sechs Wochen überschritten, wurden gefragt?") },
      ],
      note: x(
        "NICE NG146 (2019), recommendations 1.1.8, 1.3.1, 1.4.2–1.4.3, 1.5.2–1.5.3 and 1.7.2; British guidance, where long-term absence means four weeks or more. § 74 SGB V. The share of those asked is the editors' suggestion, built on Bühne et al. (2022); the law asks for the process, not for a figure.",
        "NICE NG146 (2019), rekomandimet 1.1.8, 1.3.1, 1.4.2–1.4.3, 1.5.2–1.5.3 dhe 1.7.2; udhëzim britanik, ku mungesë e gjatë do të thotë katër javë ose më shumë. § 74 SGB V. Pjesa e atyre që u pyetën është sugjerim i redaksisë, i ndërtuar mbi Bühne et al. (2022); ligji kërkon procesin, jo një shifër.",
        "NICE NG146 (2019), Empfehlungen 1.1.8, 1.3.1, 1.4.2–1.4.3, 1.5.2–1.5.3 und 1.7.2; britische Leitlinie, in der lange Abwesenheit vier Wochen oder mehr heißt. § 74 SGB V. Der Anteil der Gefragten ist ein Vorschlag der Redaktion auf Grundlage von Bühne et al. (2022); das Gesetz verlangt das Verfahren, keine Kennzahl."),
      source: ["rtw-nice-ng146-2019", "rtw-sgb5-74", "rtw-buhne-2022"],
    },
    {
      id: "tool", tool: "/tools/action-tracker/", more: "leading-people-without-losing-the-person",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The return-to-work", "Karta e kthimit", "Die Rückkehrkarte"), x("card", "në punë", "für eine Person")],
      lead: x(
        "Action Tracker keeps one list of actions, each with a verb, an owner and a date, moves them from open to in progress, done and verified, with a weekly review. Each agreed adjustment of the return plan can go there as an action, with its check. The card holds the rest; the diagnosis stays out of both.",
        "Action Tracker mban një listë të vetme veprimesh, secili me një folje, një përgjegjës dhe një datë, i kalon nga të hapura në në punë, të kryera dhe të verifikuara, me një rishikim javor. Çdo përshtatje e rënë dakord e planit të kthimit mund të hyjë aty si veprim, me kontrollin e vet. Karta mban pjesën tjetër; diagnoza mbetet jashtë të dyjave.",
        "Der Action Tracker führt eine Liste von Maßnahmen, jede mit Verb, Verantwortlichem und Datum, bewegt sie von offen über in Arbeit und erledigt bis geprüft mit einer Wochenrunde. Jede vereinbarte Anpassung des Rückkehrplans kann dort als Maßnahme stehen, mit ihrer Prüfung. Die Karte hält den Rest; die Diagnose bleibt aus beiden heraus."),
      blocks: [
        { type: "form", items: [
          { h: x("Six weeks reached", "U arritën gjashtë javë", "Sechs Wochen erreicht"), hint: x("date; first contact on; how and how often the person wants to be contacted", "data; kontakti i parë më; si dhe sa shpesh do të kontaktohet personi", "Datum; erster Kontakt am; wie und wie oft die Person kontaktiert werden möchte") },
          { h: x("Consent and who takes part", "Pëlqimi dhe kush merr pjesë", "Zustimmung und Beteiligte"), hint: x("yes / no; works council, company doctor, a person of their choice", "po / jo; këshilli i punonjësve, mjeku i ndërmarrjes, një person sipas zgjedhjes", "ja / nein; Betriebsrat, Betriebsarzt, Vertrauensperson") },
          { h: x("What work is possible", "Çfarë pune është e mundur", "Welche Arbeit möglich ist"), hint: x("as the doctor states it: hours, loads, tasks to avoid; no diagnosis", "siç e shënon mjeku: orët, ngarkesat, detyrat që shmangen; pa diagnozë", "wie die Ärztin es angibt: Stunden, Belastungen, zu meidende Aufgaben; keine Diagnose") },
          { h: x("Steps back", "Hapat e kthimit", "Stufen zurück"), hint: x("hours per day and tasks, week by week, up to full duties", "orët në ditë dhe detyrat, javë pas jave, deri te detyrat e plota", "Stunden am Tag und Aufgaben, Woche für Woche, bis zur vollen Tätigkeit") },
          { h: x("Adjustments and owners", "Përshtatjet dhe përgjegjësit", "Anpassungen und Verantwortliche"), hint: x("what changes, who arranges it, by when, how long it lasts", "çfarë ndryshon, kush e rregullon, deri kur, sa zgjat", "was sich ändert, wer es regelt, bis wann, wie lange") },
          { h: x("Review and the team", "Rishikimi dhe ekipi", "Überprüfung und Team"), hint: x("next review on; what colleagues are told, only with consent", "rishikimi tjetër më; çfarë u thuhet kolegëve, vetëm me pëlqim", "nächste Prüfung am; was Kollegen erfahren, nur mit Zustimmung") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, drawn from § 167(2) SGB IX, § 74 SGB V and NICE NG146 (2019); it has not been tested. Health details belong in a confidential record, not in the shared list. In Germany, the person must be told beforehand what data are collected and why. It is not legal advice.",
        "Karta është propozim i redaksisë, i nxjerrë nga § 167(2) SGB IX, § 74 SGB V dhe NICE NG146 (2019); nuk është provuar. Të dhënat e shëndetit i përkasin një regjistri konfidencial, jo listës së përbashkët. Në Gjermani, personit duhet t'i thuhet më parë çfarë të dhënash mblidhen dhe pse. Nuk është këshillë ligjore.",
        "Die Karte ist ein Vorschlag der Redaktion, abgeleitet aus § 167 Abs. 2 SGB IX, § 74 SGB V und NICE NG146 (2019); sie ist nicht geprüft. Gesundheitsangaben gehören in eine vertrauliche Notiz, nicht in die gemeinsame Liste. In Deutschland ist die Person vorher auf Ziele und erhobene Daten hinzuweisen. Es ist keine Rechtsberatung."),
      source: ["rtw-sgb9-167", "rtw-sgb5-74", "rtw-nice-ng146-2019"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
