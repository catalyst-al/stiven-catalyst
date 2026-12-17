// Management Review, No. 145: Ladders, the short job at height: how many falls from height start on a ladder, why
// they weigh more than their number, when the law allows a ladder at all, what injured workers said about how they
// fell, three counts of the same falls, and a risk assessment before the climb. Block: Operations. Facts and their
// sources: docs/revista/management-review-nr-145.md. Read in full: the DGUV's Statistik Arbeitsunfallgeschehen 2024
// (2025; the definitions, table 3 and the chapters on structures and on falls from height, tables 36 and 39–41),
// Socias et al. (2014), MMWR, at PubMed Central with its erratum, Lombardi et al. (2011), Scand J Work Environ Health
// (the journal PDF), HSE's web guide "Safe use of ladders and stepladders" (all seven pages, 2024), Annex II point 4 of
// Directive 2009/104/EC (the codified text of the 2001 rules on work at height) and Annex 1 No. 3 of the German
// BetrSichV. The British Work at Height Regulations 2005 and HSE's INDG401 were read to check the guide and are not
// cited. Not used: TRBS 2121-2 (the BAuA server refused the download), the HSE leaflet INDG455 (withdrawn; the web guide
// replaces it). Slips and falls on the level are No. 100, forklifts and the British death count No. 135, the ordinary
// injury Volume 19 of the treatise: not repeated.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);
// Thousands: "10,087" in English, "10.087" in Albanian and German.
const th = (n) => x(n, n.replace(",", "."), n.replace(",", "."));

export default {
  number: 145,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Ladders:", "Shkallët:", "Leitern:"), x("the short job at height", "puna e shkurtër në lartësi", "die kurze Arbeit in der Höhe")],
  sub: x(
    "Three in ten falls from height in Germany start on a ladder, why they weigh more than their number, when the law allows a ladder at all, what 306 injured workers said about how they fell, and a risk assessment before the climb.",
    "Tri nga dhjetë rënie nga lartësia në Gjermani nisin në një shkallë portative, pse peshojnë më shumë se numri i tyre, kur e lejon ligji shkallën, çfarë thanë 306 punonjës të lënduar për si ranë, dhe një vlerësim rreziku para se të ngjitesh.",
    "Drei von zehn Absturzunfällen in Deutschland beginnen auf einer Leiter, warum sie mehr wiegen als ihre Zahl, wann das Recht eine Leiter überhaupt erlaubt, was 306 verletzte Beschäftigte über ihren Sturz sagten, und eine Gefährdungsbeurteilung vor dem Aufstieg."),
  seo: x(
    "Ladders at work: 29% of falls from height in Germany, when EU and German law allow a ladder, why ladders slip, and a risk assessment before the climb.",
    "Shkallët portative në punë: 29% e rënieve nga lartësia në Gjermani, kur i lejon ligji, pse rrëshqasin dhe një vlerësim rreziku para ngjitjes.",
    "Leitern bei der Arbeit: 29 % der Absturzunfälle in Deutschland, wann EU- und deutsches Recht sie erlauben, warum sie wegrutschen, und eine Prüfung."),
  feature: x(
    "A bulb to change, a box on the top shelf, a sign to hang: the ladder is the quickest way up, and the job takes five minutes. In Germany in 2024, 10,087 reportable falls from height at work started on a ladder or a stepladder, and they led to more new accident pensions than any other place people fell from. Issue 145 looks at what the statistics show, when the law allows a ladder at all, what 306 injured workers said about how they fell, why three counts of the same falls differ, and a risk assessment before the climb.",
    "Një llambë për të ndërruar, një kuti në raftin e sipërm, një tabelë për të varur: shkalla është rruga më e shpejtë lart, dhe puna zgjat pesë minuta. Në Gjermani më 2024, 10.087 rënie nga lartësia në punë, nga ato që raportohen, nisën në një shkallë portative ose në një shkallë me dy krahë, dhe çuan në më shumë pensione të reja aksidenti se çdo vend tjetër nga ku ranë njerëzit. Numri 145 shikon çfarë tregojnë statistikat, kur e lejon ligji shkallën, çfarë thanë 306 punonjës të lënduar për si ranë, pse tri numërime të të njëjtave rënie ndryshojnë, dhe një vlerësim rreziku para ngjitjes.",
    "Eine Lampe wechseln, ein Karton ins oberste Regal, ein Schild aufhängen: Die Leiter ist der schnellste Weg nach oben, und die Arbeit dauert fünf Minuten. In Deutschland begannen 2024 10.087 meldepflichtige Absturzunfälle bei der Arbeit auf einer Leiter oder Trittleiter, und sie führten zu mehr neuen Unfallrenten als jeder andere Ort, von dem Menschen stürzten. Ausgabe 145 zeigt, was die Statistik sagt, wann das Recht eine Leiter überhaupt erlaubt, was 306 verletzte Beschäftigte über ihren Sturz sagten, warum drei Zählungen derselben Stürze abweichen, und eine Gefährdungsbeurteilung vor dem Aufstieg."),
  figure: { n: dpc("29.3"), by: "DGUV, 2025", t: x(
    "of the reportable falls from height at work in Germany in 2024 were falls from ladders and stepladders: 10,087 cases, 11 of them fatal.",
    "e rënieve nga lartësia në punë në Gjermani më 2024, nga ato që raportohen, ishin rënie nga shkallë portative dhe shkallë me dy krahë: 10.087 raste, 11 prej tyre vdekjeprurëse.",
    "der meldepflichtigen Absturzunfälle bei der Arbeit in Deutschland 2024 waren Stürze von Leitern und Trittleitern: 10.087 Fälle, 11 davon tödlich.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Three in ten falls start on a ladder", "Tri nga dhjetë rënie nisin në shkallë", "Drei von zehn Abstürzen beginnen auf der Leiter") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The ladder moved", "Shkalla lëvizi", "Die Leiter bewegte sich") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Before the climb", "Para ngjitjes", "Vor dem Aufstieg") },
  ],
  sources: ["slips-dguv-2025", "ladder-socias-2014", "ladder-lombardi-2011", "ladder-hse-guide-2024", "ladder-directive-2009-104", "ladder-betrsichv"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Almost every workplace has a ladder or a step stool: in the store room, the kitchen, the workshop, behind the desk. It is used for jobs that take a few minutes and are rarely planned. That is why it is easy to forget that a fall of two metres can end a working life. This issue asks when a ladder is the right tool, and what makes the short job safe.",
        "Pothuaj çdo vend pune ka një shkallë portative ose një shkallë të vogël: në magazinë, në kuzhinë, në punishte, pas sportelit. Përdoret për punë që zgjasin pak minuta dhe rrallë planifikohen. Prandaj harrohet lehtë se një rënie nga dy metra mund t'i japë fund një jete pune. Ky numër pyet kur shkalla është vegla e duhur, dhe çfarë e bën të sigurt punën e shkurtër.",
        "Fast jeder Betrieb hat eine Leiter oder einen Tritt: im Lager, in der Küche, in der Werkstatt, hinter dem Tresen. Sie dient für Arbeiten von wenigen Minuten, die selten geplant werden. Deshalb vergisst man leicht, dass ein Sturz aus zwei Metern ein Arbeitsleben beenden kann. Diese Ausgabe fragt, wann eine Leiter das richtige Arbeitsmittel ist und was die kurze Arbeit sicher macht."),
      body: x(
        "German accident insurers counted 34,470 reportable falls from height in 2024; 29% started on ladders, which led to 39% of the new pensions. EU and German law allow a ladder as a workplace only when the risk is low and the job short. In a US study, the ladder itself moved in four falls in ten. Three US counts of the same year differ widely. A risk assessment before the climb closes the issue.",
        "Sigurimet gjermane të aksidenteve numëruan 34.470 rënie nga lartësia të raportueshme më 2024; 29% nisën në shkallë portative, që sollën 39% të pensioneve të reja. Ligji i BE-së dhe ai gjerman e lejojnë shkallën si vend pune vetëm kur rreziku është i ulët dhe puna e shkurtër. Në një studim amerikan, vetë shkalla lëvizi në katër rënie nga dhjetë. Tri numërime amerikane të të njëjtit vit ndryshojnë shumë. Një vlerësim rreziku para ngjitjes e mbyll numrin.",
        "Die Unfallversicherungsträger zählten 2024 34.470 meldepflichtige Absturzunfälle; 29 % begannen auf Leitern, die 39 % der neuen Renten brachten. EU- und deutsches Recht erlauben die Leiter als Arbeitsplatz nur bei geringer Gefährdung und kurzer Dauer. In einer US-Studie bewegte sich bei vier von zehn Stürzen die Leiter selbst. Drei US-Zählungen desselben Jahres weichen stark ab. Eine Gefährdungsbeurteilung vor dem Aufstieg schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Three in ten falls", "Tri nga dhjetë rënie", "Drei von zehn Abstürzen"), x("start on a ladder", "nisin në shkallë", "beginnen auf der Leiter")],
      lead: x(
        "The German statutory accident insurance counts falls from height apart from slips and trips on the level. In 2024 there were 34,470 reportable ones among employees and the self-employed, accidents with four or more days off work or a death. Ladders and stepladders were the most frequent place the fall began.",
        "Sigurimi ligjor gjerman i aksidenteve i numëron rëniet nga lartësia veç rrëshqitjeve dhe pengesave në të njëjtin nivel. Më 2024 pati 34.470 të raportueshme te të punësuarit dhe të vetëpunësuarit, aksidente me katër ose më shumë ditë larg punës ose me vdekje. Shkallët portative ishin vendi më i shpeshtë ku nisi rënia.",
        "Die Deutsche Gesetzliche Unfallversicherung zählt Absturzunfälle getrennt von Stolper- und Rutschunfällen auf gleicher Ebene. 2024 gab es 34.470 meldepflichtige bei abhängig Beschäftigten und Unternehmern, Unfälle mit vier oder mehr Tagen Arbeitsunfähigkeit oder tödlich. Leitern und Trittleitern waren der häufigste Ausgangspunkt."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: th("10,087"), t: x("reportable falls from ladders and stepladders: 29.3% of all falls from height", "rënie të raportueshme nga shkallë portative: 29,3% e të gjitha rënieve nga lartësia", "meldepflichtige Stürze von Leitern und Trittleitern: 29,3 % aller Absturzunfälle") },
          { n: x("11", "11", "11"), t: x("deaths among them, of 53 deaths from falls from height", "vdekje mes tyre, nga 53 vdekje nga rëniet nga lartësia", "Todesfälle darunter, von 53 tödlichen Absturzunfällen") },
        ] },
        { type: "p", text: x(
          "Counting every kind of accident with a ladder, not only falls from height, the insurers registered 19,636 reportable cases, 961 new pensions and 12 deaths. Seven of the twelve dead had head injuries. Of all falls from height, 78% happened while the person was moving: walking, climbing, stepping.",
          "Duke numëruar çdo lloj aksidenti me shkallë portative, jo vetëm rëniet nga lartësia, sigurimet regjistruan 19.636 raste të raportueshme, 961 pensione të reja dhe 12 vdekje. Shtatë nga dymbëdhjetë të vdekurit kishin lëndime në kokë. Nga të gjitha rëniet nga lartësia, 78% ndodhën kur personi lëvizte: ecte, ngjitej, hidhte hapin.",
          "Zählt man jeden Unfall mit einer Leiter, nicht nur Abstürze, registrierten die Träger 19.636 meldepflichtige Fälle, 961 neue Renten und 12 Todesfälle. Sieben der zwölf Toten hatten Kopfverletzungen. Von allen Absturzunfällen geschahen 78 % in Bewegung: beim Gehen, Steigen, Treten.") },
        { type: "callout", reading: true, text: x(
          "The ladder is not the dangerous tool of the building site alone. It is the one everybody uses, for a few minutes, without a plan.",
          "Shkalla nuk është vegla e rrezikshme vetëm e kantierit. Është ajo që e përdor gjithkush, për pak minuta, pa plan.",
          "Die Leiter ist nicht nur das gefährliche Arbeitsmittel der Baustelle. Sie ist das, das jeder benutzt, für ein paar Minuten, ohne Plan.") },
      ],
      note: x(
        "DGUV, Statistik Arbeitsunfallgeschehen 2024 (2025), tables 3, 36, 39 and 40: employees and the self-employed, reportable accidents extrapolated from a sample of about 7–10%; new pensions and deaths fully counted. Falls on the level, where ladders are 2.8% of cases, are in No. 100.",
        "DGUV, Statistik Arbeitsunfallgeschehen 2024 (2025), tabelat 3, 36, 39 dhe 40: të punësuar dhe të vetëpunësuar, aksidentet e raportueshme të shtrira nga një mostër prej rreth 7–10%; pensionet e reja dhe vdekjet të numëruara të gjitha. Rëniet në të njëjtin nivel, ku shkallët portative janë 2,8% e rasteve, janë te Nr. 100.",
        "DGUV, Statistik Arbeitsunfallgeschehen 2024 (2025), Tabellen 3, 36, 39 und 40: abhängig Beschäftigte und Unternehmer, meldepflichtige Unfälle aus einer Stichprobe von etwa 7–10 % hochgerechnet; neue Renten und Todesfälle vollständig erfasst. Stürze auf gleicher Ebene, mit 2,8 % Leiterfällen, stehen in Nr. 100."),
      source: ["slips-dguv-2025"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("More pensions", "Më shumë pensione", "Mehr Renten"), x("than their share", "se pjesa e tyre", "als ihr Anteil")],
      lead: x(
        "A reportable accident means four days off; a new accident pension means lasting harm. Set the two shares side by side for each place a fall began. Ladders lead both, and their share of pensions is larger than their share of accidents. Stairs do the opposite.",
        "Një aksident i raportueshëm do të thotë katër ditë larg punës; një pension i ri aksidenti do të thotë dëm që mbetet. Vendosi dy pjesët krah për krah për çdo vend ku nisi rënia. Shkallët portative kryesojnë të dyja, dhe pjesa e tyre te pensionet është më e madhe se te aksidentet. Shkallët e ndërtesës bëjnë të kundërtën.",
        "Ein meldepflichtiger Unfall bedeutet vier Tage Ausfall, eine neue Unfallrente bleibenden Schaden. Man stelle beide Anteile für jeden Ausgangspunkt eines Absturzes nebeneinander. Leitern führen bei beiden, und ihr Anteil an den Renten ist größer als an den Unfällen. Bei Treppen ist es umgekehrt."),
      blocks: [
        { type: "pairs", from: x("Reportable", "Të raportueshme", "Meldepflichtig"), to: x("New pensions", "Pensione të reja", "Neue Renten"), max: 50, source: ["slips-dguv-2025"],
          label: x("Falls from height by where they began, % of reportable accidents and of new pensions, Germany, 2024", "Rëniet nga lartësia sipas vendit ku nisën, % e aksidenteve të raportueshme dhe e pensioneve të reja, Gjermani, 2024", "Absturzunfälle nach Ausgangspunkt, % der meldepflichtigen Unfälle und der neuen Renten, Deutschland, 2024"),
          rows: [
            { k: x("Ladders, stepladders", "Shkallë portative", "Leitern, Trittleitern"), a: 29.3, an: dpc("29.3"), b: 38.8, bn: dpc("38.8"), alert: true },
            { k: x("Stairs", "Shkallët e ndërtesës", "Treppen"), a: 20.5, an: dpc("20.5"), b: 7.1, bn: dpc("7.1") },
            { k: x("Lorries, trailers", "Kamionë, rimorkio", "Lkw, Anhänger"), a: 12.8, an: dpc("12.8"), b: 12.3, bn: dpc("12.3") },
            { k: x("Scaffolds", "Skela", "Gerüste"), a: 4.6, an: dpc("4.6"), b: 8.6, bn: dpc("8.6") },
            { k: x("Roofs", "Çati", "Dächer"), a: 1.5, an: dpc("1.5"), b: 7.0, bn: dpc("7.0") },
          ] },
        { type: "p", text: x(
          "Men had 78% of the reportable falls from height, 90% of the new pensions and 94% of the deaths. Among men, building trades come first; among women, household, care and commercial jobs.",
          "Burrat kishin 78% të rënieve nga lartësia të raportueshme, 90% të pensioneve të reja dhe 94% të vdekjeve. Te burrat dalin të parat zanatet e ndërtimit; te gratë, punët e ekonomisë shtëpiake, të kujdesit dhe ato tregtare.",
          "Männer hatten 78 % der meldepflichtigen Absturzunfälle, 90 % der neuen Renten und 94 % der Todesfälle. Bei Männern stehen Bauberufe vorn, bei Frauen hauswirtschaftliche, pflegerische und kaufmännische Berufe.") },
        { type: "callout", reading: true, text: x(
          "A short job is not a small risk. Ladders are under a third of the falls and the largest share of lasting harm.",
          "Një punë e shkurtër nuk është rrezik i vogël. Shkallët janë më pak se një e treta e rënieve dhe pjesa më e madhe e dëmit që mbetet.",
          "Eine kurze Arbeit ist kein kleines Risiko. Leitern sind weniger als ein Drittel der Abstürze und der größte Teil der bleibenden Schäden.") },
      ],
      note: x(
        "DGUV (2025), tables 39 and 41; ladders include stepladders, stairs are fixed stairs of all kinds. Roofs also cover terraces and glass roofs. Deaths: ladders 11, scaffolds 10, roofs 6 of 53.",
        "DGUV (2025), tabelat 39 dhe 41; shkallët portative përfshijnë ato me dy krahë, shkallët e ndërtesës janë të çdo lloji. Çatitë përfshijnë edhe tarracat dhe çatitë prej xhami. Vdekjet: shkallë portative 11, skela 10, çati 6 nga 53.",
        "DGUV (2025), Tabellen 39 und 41; Leitern einschließlich Trittleitern, Treppen aller Art. Dächer schließen Terrassen und Glasdächer ein. Todesfälle: Leitern 11, Gerüste 10, Dächer 6 von 53."),
      source: ["slips-dguv-2025"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("A ladder last,", "Shkalla e fundit,", "Die Leiter zuletzt,"), x("not never", "jo kurrë", "nicht nie")],
      lead: x(
        "Ladders are not banned. EU law allows one as a workplace at height only when safer equipment is not justified because the risk is low and the use short, or the site cannot be changed. The German rule is stricter: low risk and short use, and a risk assessment showing the work can be done safely.",
        "Shkallët nuk janë të ndaluara. Ligji i BE-së e lejon shkallën si vend pune në lartësi vetëm kur pajisjet më të sigurta nuk justifikohen sepse rreziku është i ulët dhe përdorimi i shkurtër, ose vendi nuk mund të ndryshohet. Rregulla gjermane është më e rreptë: rrezik i ulët dhe përdorim i shkurtër, dhe një vlerësim rreziku që tregon se puna bëhet e sigurt.",
        "Leitern sind nicht verboten. Das EU-Recht erlaubt sie als hoch gelegenen Arbeitsplatz nur, wenn sicherere Arbeitsmittel wegen geringer Gefährdung und kurzer Dauer oder unveränderbarer Gegebenheiten nicht gerechtfertigt sind. Die deutsche Regel ist strenger: geringe Gefährdung und geringe Dauer, und die Gefährdungsbeurteilung muss sicheres Arbeiten ergeben."),
      blocks: [
        { type: "steps", items: [
          { h: x("Plan it away", "Hiqe me plan", "Wegplanen"), p: x("do as much of the work as possible on the ground", "bëje sa më shumë punë në tokë", "so viel Arbeit wie möglich am Boden erledigen") },
          { h: x("Safer first", "Më e sigurta përpara", "Sichereres zuerst"), p: x("a lift, a scaffold or a climbing work platform for longer work", "një ngritës, një skelë ose një platformë pune që ngjitet në shtyllë, për punë më të gjatë", "Hubarbeitsbühne, Gerüst oder Mastkletterbühne für längere Arbeiten") },
          { h: x("Short and low risk", "E shkurtër dhe me rrezik të ulët", "Kurz und gering gefährdet"), p: x("as a guide, more than 30 minutes at a time on the ladder calls for other equipment", "si orientim, më shumë se 30 minuta rresht në shkallë kërkon pajisje tjetër", "als Richtwert: mehr als 30 Minuten am Stück auf der Leiter verlangt anderes Gerät") },
          { h: x("Secured", "E siguruar", "Gesichert"), p: x("tie both stiles; else a stability device; else wedge it; footing is the last resort", "lidhi të dyja anët; ose një pajisje stabiliteti; ose pyke; mbajtja nga dikush është zgjidhja e fundit", "beide Holme anbinden; sonst Stabilisator; sonst verkeilen; Festhalten ist das letzte Mittel") },
          { h: x("A hand free to hold", "Një dorë e lirë për t'u mbajtur", "Eine Hand zum Festhalten"), p: x("a secure handhold at all times; a load must not take it away", "një kapje e sigurt në çdo kohë; ngarkesa nuk duhet ta heqë", "jederzeit sicherer Halt; eine Last darf ihn nicht verhindern") },
        ] },
      ],
      note: x(
        "Directive 2009/104/EC, Annex II, points 4.1.2 and 4.2.3; BetrSichV, Annex 1, Nos. 3.1.4 and 3.3.4; HSE, Safe use of ladders and stepladders (2024), pages 2 and 6; the first two steps follow Socias et al. (2014). The 30 minutes are HSE's guide, not law: short use alone, HSE says, does not decide.",
        "Direktiva 2009/104/KE, Aneksi II, pikat 4.1.2 dhe 4.2.3; BetrSichV, Aneksi 1, nr. 3.1.4 dhe 3.3.4; HSE, Safe use of ladders and stepladders (2024), faqet 2 dhe 6; dy hapat e parë ndjekin Socias et al. (2014). 30 minutat janë orientim i HSE-së, jo ligj: vetëm kohëzgjatja e shkurtër, thotë HSE, nuk vendos.",
        "Richtlinie 2009/104/EG, Anhang II, Nummern 4.1.2 und 4.2.3; BetrSichV, Anhang 1, Nummern 3.1.4 und 3.3.4; HSE, Safe use of ladders and stepladders (2024), Seiten 2 und 6; die ersten beiden Schritte folgen Socias et al. (2014). Die 30 Minuten sind ein HSE-Richtwert, kein Recht: Kurze Dauer allein, so die HSE, entscheidet nicht."),
      source: ["ladder-directive-2009-104", "ladder-betrsichv", "ladder-hse-guide-2024", "ladder-socias-2014"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The ladder", "Shkalla", "Die Leiter"), x("moved", "lëvizi", "bewegte sich")],
      lead: x(
        "From 2006 to 2008, David Lombardi and colleagues phoned workers treated in a national sample of US emergency departments after a fall from a ladder at work, a median of 34 days later. 306 agreed to a 20- to 25-minute interview on the ladder, the task and how the fall happened.",
        "Nga 2006 deri më 2008, David Lombardi dhe kolegët telefonuan punonjës të trajtuar në një mostër kombëtare urgjencash amerikane pas një rënieje nga shkalla në punë, mesatarisht 34 ditë më vonë. 306 pranuan një intervistë 20 deri 25 minuta për shkallën, detyrën dhe si ndodhi rënia.",
        "Von 2006 bis 2008 riefen David Lombardi und Kollegen Beschäftigte an, die nach einem Leitersturz bei der Arbeit in einer landesweiten Stichprobe von US-Notaufnahmen behandelt wurden, im Median 34 Tage später. 306 gaben ein 20- bis 25-minütiges Interview zu Leiter, Tätigkeit und Sturzhergang."),
      blocks: [
        { type: "hbars", max: 60, source: ["ladder-lombardi-2011"],
          label: x("What happened at the fall, % of falls from extension or straight ladders (N = 123), US, 2006–2008", "Çfarë ndodhi në rënie, % e rënieve nga shkallë të mbështetura (N = 123), SHBA, 2006–2008", "Was beim Sturz geschah, % der Stürze von Anlege- oder Schiebeleitern (N = 123), USA, 2006–2008"),
          items: [
            { k: x("The ladder moved", "Shkalla lëvizi", "Leiter bewegte sich"), v: 53.7, n: dpc("53.7"), alert: true },
            { k: x("Foot slipped or missed a rung", "Këmba rrëshqiti ose humbi shkallën", "Fuß rutschte, Sprosse verfehlt"), v: 21.5, n: dpc("21.5") },
            { k: x("Lost balance", "Humbi ekuilibrin", "Gleichgewicht verloren"), v: 7.4, n: dpc("7.4") },
            { k: x("The ladder broke or folded", "Shkalla u thye ose u palos", "Leiter brach oder klappte"), v: 5.0, n: dpc("5.0") },
          ] },
        { type: "p", text: x(
          "Most of these ladders slid at the base (40.5%). On stepladders the ladder moved in 33% of falls and people lost their balance in 28%. Half of all falls came while working from the ladder, which was dry, stable and level in over nine cases in ten.",
          "Shumica e këtyre shkallëve rrëshqitën te baza (40,5%). Te shkallët me dy krahë shkalla lëvizi në 33% të rënieve dhe njerëzit humbën ekuilibrin në 28%. Gjysma e të gjitha rënieve erdhën duke punuar nga shkalla, që ishte e thatë, e qëndrueshme dhe në rrafsh në mbi nëntë raste nga dhjetë.",
          "Meist rutschte die Leiter am Fuß weg (40,5 %). Bei Stehleitern bewegte sich die Leiter in 33 % der Stürze, in 28 % verloren die Menschen das Gleichgewicht. Die Hälfte aller Stürze geschah beim Arbeiten von der Leiter aus, die in über neun von zehn Fällen trocken, stabil und eben stand.") },
        { type: "callout", reading: true, text: x(
          "The floor was mostly fine and the ladder mostly sound. What failed most often was the set-up: the ladder moved at its foot.",
          "Dyshemeja zakonisht ishte në rregull dhe shkalla e shëndoshë. Ajo që dështoi më shpesh ishte vendosja: shkalla lëvizi te baza.",
          "Der Boden war meist in Ordnung, die Leiter meist heil. Am häufigsten versagte die Aufstellung: Die Leiter rutschte am Fuß weg.") },
      ],
      note: x(
        "Lombardi et al. (2011), Scand J Work Environ Health; self-reported by the injured, 49% of those reached took part. A fall from 10 feet (3 m) or more had about three times the odds of a fracture as one from under 5 feet (odds ratio 2.92). The authors name task design and ladder set-up, such as tying off the top, as targets.",
        "Lombardi et al. (2011), Scand J Work Environ Health; të dhëna të vetëraportuara nga të lënduarit, morën pjesë 49% e atyre që u kontaktuan. Një rënie nga 10 këmbë (3 m) e lart kishte rreth tri herë më shumë shanse për thyerje se një nga nën 5 këmbë (raporti i shanseve 2,92). Autorët shënojnë si objektiva hartimin e detyrës dhe vendosjen e shkallës, si lidhja e majës.",
        "Lombardi et al. (2011), Scand J Work Environ Health; Selbstauskunft der Verletzten, 49 % der Erreichten nahmen teil. Ein Sturz aus 10 Fuß (3 m) oder mehr hatte etwa die dreifache Chance auf einen Bruch wie einer unter 5 Fuß (Chancenverhältnis 2,92). Die Autoren nennen Aufgabengestaltung und Aufstellung, etwa das Anbinden oben, als Ansatzpunkte."),
      source: ["ladder-lombardi-2011"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Three counts", "Tri numërime", "Drei Zählungen"), x("of the same falls", "të të njëjtave rënie", "derselben Stürze")],
      lead: x(
        "For 2011, NIOSH researchers counted work-related ladder falls in the United States in three systems at once: a census of deaths, the injuries employers record with at least a day off, and a sample of emergency departments. Each sees a different part of the same falls.",
        "Për vitin 2011, studiuesit e NIOSH-it numëruan rëniet nga shkalla në punë në SHBA në tre sisteme njëherësh: një regjistrim i plotë i vdekjeve, lëndimet që punëdhënësit regjistrojnë me të paktën një ditë mungesë, dhe një mostër urgjencash. Secili sheh një pjesë tjetër të të njëjtave rënie.",
        "Für 2011 zählten Forscher des NIOSH arbeitsbedingte Leiterstürze in den USA in drei Systemen zugleich: einer Vollerhebung der Todesfälle, den von Arbeitgebern erfassten Verletzungen mit mindestens einem Ausfalltag und einer Stichprobe von Notaufnahmen. Jedes sieht einen anderen Teil derselben Stürze."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("113", "113", "113"), t: x("deaths; head injuries in 49% of them", "vdekje; lëndime në kokë te 49% e tyre", "Todesfälle; bei 49 % Kopfverletzungen") },
          { n: th("15,460"), t: x("injuries reported by employers, 20 days off as the median", "lëndime të raportuara nga punëdhënësit, mediana 20 ditë mungesë", "von Arbeitgebern gemeldete Verletzungen, im Median 20 Ausfalltage") },
          { n: th("34,000"), t: x("treated in emergency departments, 14% admitted to hospital", "të trajtuar në urgjencë, 14% të shtruar në spital", "in Notaufnahmen behandelt, 14 % stationär aufgenommen") },
        ] },
        { type: "p", text: x(
          "Per 10,000 full-time workers, the emergency rooms saw 2.6 ladder falls, the employers' records 1.2. The admission rate was almost three times that of all work injuries treated there (5%). Most non-fatal falls were from under 16 feet (4.9 m).",
          "Për 10.000 punonjës me kohë të plotë, urgjencat panë 2,6 rënie nga shkalla, regjistrat e punëdhënësve 1,2. Norma e shtrimit në spital ishte pothuaj tri herë ajo e të gjitha lëndimeve në punë të trajtuara aty (5%). Shumica e rënieve jo vdekjeprurëse ishin nga nën 16 këmbë (4,9 m).",
          "Je 10.000 Vollzeitkräfte sahen die Notaufnahmen 2,6 Leiterstürze, die Arbeitgeberaufzeichnungen 1,2. Die Aufnahmequote war fast dreimal so hoch wie bei allen dort behandelten Arbeitsverletzungen (5 %). Die meisten nicht tödlichen Stürze kamen aus unter 16 Fuß (4,9 m).") },
        { type: "callout", reading: true, text: x(
          "A site's own accident book is one count of three. Falls that never reach it still happen.",
          "Regjistri i aksidenteve i vendit është një numërim nga tre. Rëniet që nuk arrijnë aty, prapë ndodhin.",
          "Das eigene Verbandbuch ist eine von drei Zählungen. Stürze, die es nie erreichen, passieren trotzdem.") },
      ],
      note: x(
        "Socias et al. (2014), MMWR 63(16); US data for 2011. An erratum deleted the claim in the first sentence that 43% of fatal falls involved a ladder; it is not used here. Rates use all workers as the base, not only those who use ladders.",
        "Socias et al. (2014), MMWR 63(16); të dhëna amerikane vetëm për vitin 2011. Një korrigjim hoqi pohimin në fjalinë e parë se 43% e rënieve vdekjeprurëse përfshinin një shkallë; këtu nuk përdoret. Normat kanë si bazë të gjithë punonjësit, jo vetëm ata që përdorin shkallë.",
        "Socias et al. (2014), MMWR 63(16); US-Daten nur für 2011. Ein Erratum strich die Aussage im ersten Satz, 43 % der tödlichen Stürze hätten eine Leiter betroffen; sie wird hier nicht verwendet. Die Raten beziehen sich auf alle Beschäftigten, nicht nur auf Leiternutzer."),
      source: ["ladder-socias-2014"],
    },
    {
      id: "tool", tool: "/tools/risk-assessment/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before", "Para", "Vor dem"), x("the climb", "ngjitjes", "Aufstieg")],
      lead: x(
        "Six lines for any job that needs a ladder. Risk Assessment follows the German Gefährdungsbeurteilung: falling from height sits in its group of mechanical hazards, and each hazard gets measures in the STOP order, each with an owner, a due date and a check of whether it works.",
        "Gjashtë rreshta për çdo punë që kërkon një shkallë portative. Risk Assessment ndjek praktikën gjermane të Gefährdungsbeurteilung: rënia nga lartësia është te grupi i rreziqeve mekanike, dhe çdo rrezik merr masa sipas rendit STOP, secila me përgjegjës, afat dhe kontroll nëse funksionon.",
        "Sechs Zeilen für jede Arbeit, die eine Leiter braucht. Risk Assessment folgt der Gefährdungsbeurteilung: Absturz steht in der Gruppe der mechanischen Gefährdungen, und jede Gefährdung erhält Maßnahmen in der STOP-Reihenfolge, jede mit Verantwortlichem, Termin und Wirksamkeitskontrolle."),
      blocks: [
        { type: "form", items: [
          { h: x("The job", "Puna", "Die Arbeit"), hint: x("what, how high, how long at a time; over 30 minutes, think again", "çfarë, sa lart, sa gjatë rresht; mbi 30 minuta, mendohu sërish", "was, wie hoch, wie lange am Stück; über 30 Minuten neu überlegen") },
          { h: x("Without the ladder", "Pa shkallën", "Ohne Leiter"), hint: x("from the ground, a pole tool, a platform, a mobile tower", "nga toka, një vegël me bisht, një platformë, një skelë e lëvizshme", "vom Boden, mit Stielwerkzeug, Podest, Fahrgerüst") },
          { h: x("The ladder", "Shkalla", "Die Leiter"), hint: x("right type and length; pre-use check of stiles, feet, rungs, locks", "lloji dhe gjatësia e duhur; kontrolli para përdorimit: anët, këmbët, shkallët, bllokuesit", "richtige Art und Länge; Sichtprüfung von Holmen, Füßen, Sprossen, Sperren") },
          { h: x("The ground", "Toka", "Der Untergrund"), hint: x("firm, level, clean; no doors, vehicles or passers-by", "e fortë, e rrafshët, e pastër; pa dyer, mjete ose kalimtarë", "fest, eben, sauber; keine Türen, Fahrzeuge oder Passanten") },
          { h: x("Secured", "E siguruar", "Gesichert"), hint: x("tied, a stability device or wedged; at 75°, one out for four up", "e lidhur, me pajisje stabiliteti ose me pyke; në 75°, një jashtë për katër lart", "angebunden, Stabilisator oder verkeilt; 75°, eins raus auf vier hoch") },
          { h: x("At the top", "Lart", "Oben"), hint: x("a hand to hold, belt buckle inside the stiles, not on the top three rungs", "një dorë për t'u mbajtur, toka e rripit brenda anëve, jo në tri shkallët e sipërme", "eine Hand zum Halten, Gürtelschnalle zwischen den Holmen, nicht auf den obersten drei Sprossen") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on HSE's ladder guide (2024), the EU and German rules and Lombardi et al. (2011). It has not been tested and does not replace a risk assessment. The tool records hazards and measures; it does not check a ladder.",
        "Karta është propozim i redaksisë, i ndërtuar mbi udhëzuesin e HSE-së për shkallët (2024), rregullat e BE-së dhe të Gjermanisë dhe Lombardi et al. (2011). Nuk është provuar dhe nuk zëvendëson vlerësimin e rrezikut. Mjeti regjistron rreziqe dhe masa; nuk e kontrollon shkallën.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf den HSE-Leitfaden zu Leitern (2024), die EU- und deutschen Regeln und Lombardi et al. (2011). Sie ist nicht geprüft und ersetzt keine Gefährdungsbeurteilung. Das Werkzeug erfasst Gefährdungen und Maßnahmen; eine Leiter prüft es nicht."),
      source: ["ladder-hse-guide-2024", "ladder-directive-2009-104", "ladder-betrsichv", "ladder-lombardi-2011"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
