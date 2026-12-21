// Management Review, No. 161: The rating and the rater: how much of a performance rating depends on who gives it, what
// a firm's personnel records show about generous and strict supervisors, how often examiners' strictness changed a pass
// or a fail, how far grant reviewers agreed on the same proposals, and what a short training on the scale changed.
// Block: Role. Facts and their sources: docs/revista/management-review-nr-161.md. Read in full: McManus, Thompson &
// Mollon (2006, BMC Medical Education, PubMed Central XML), Pier et al. (2018, PNAS, PubMed Central), Sattler et al.
// (2015, PLoS ONE, PubMed Central XML). Frederiksen, Kahn & Lange (2020, Journal of Political Economy) was read in the
// authors' accepted manuscript at Aarhus University: sections 1, 2, 4.3 and 6 closely, the model (section 3), the other
// parts of section 4, section 5 and the appendices browsed; stated on its card and in the fact table. No `via`.
// Not repeated: the variance of 360-degree ratings (Scullen, Mount & Goff 2000) is No. 19, how little raters agree on
// leadership No. 31, agreement between auditors and its coefficients No. 152, ratings of potential No. 127.
import { x, pc } from "../common.js";

export default {
  number: 161,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The rating", "Vlerësimi", "Die Bewertung"), x("and the rater", "dhe vlerësuesi", "und wer bewertet")],
  sub: x(
    "Generous and strict supervisors in one firm's records, hawks and doves among 1,259 examiners, grant reviewers who did not agree, an eleven-minute lesson on the scale, and a card for the manager who rates.",
    "Eprorë bujarë dhe të rreptë në regjistrat e një firme, skifterë dhe pëllumba mes 1.259 ekzaminuesve, recensentë projektesh që nuk u pajtuan, një mësim njëmbëdhjetë minutash për shkallën, dhe një kartë për menaxherin që vlerëson.",
    "Großzügige und strenge Vorgesetzte in den Daten einer Firma, Falken und Tauben unter 1.259 Prüfern, Gutachter, die sich nicht einig waren, eine elfminütige Lektion zur Skala und eine Karte für Führungskräfte, die bewerten."),
  seo: x(
    "How much of a rating depends on the rater: generous supervisors, strict examiners, grant reviewers who disagreed, and a training on the scale.",
    "Sa varet një vlerësim nga vlerësuesi: eprorë bujarë, ekzaminues të rreptë, recensentë që nuk u pajtuan dhe një trajnim për shkallën.",
    "Wie stark eine Bewertung vom Bewertenden abhängt: großzügige Vorgesetzte, strenge Prüfer, uneinige Gutachter und ein Training zur Skala."),
  feature: x(
    "In a British medical exam, two examiners watched each candidate at the same moment and marked apart. Of the systematic differences in the marks, 12% came from the examiners. Issue 161 shows what a firm's records say about generous supervisors, how many results the examiners' strictness changed, how far grant reviewers agreed on the same proposals, what a short lesson on the scale changed, and ends with a card for the manager who rates.",
    "Në një provim mjekësor britanik, dy ekzaminues e shihnin çdo kandidat në të njëjtin moment dhe vinin nota veçmas. Nga dallimet sistematike në nota, 12% vinin nga ekzaminuesit. Numri 161 tregon çfarë thonë regjistrat e një firme për eprorët bujarë, sa rezultate ndryshoi rreptësia e ekzaminuesve, sa u pajtuan recensentët për të njëjtat projekte, çfarë ndryshoi një mësim i shkurtër për shkallën, dhe mbyllet me një kartë për menaxherin që vlerëson.",
    "In einer britischen Facharztprüfung sahen zwei Prüfer jeden Kandidaten im selben Moment und benoteten getrennt. Von den systematischen Unterschieden in den Noten gingen 12 % auf die Prüfer zurück. Ausgabe 161 zeigt, was die Daten einer Firma über großzügige Vorgesetzte sagen, wie viele Ergebnisse die Strenge der Prüfer änderte, wie einig sich Gutachter bei denselben Anträgen waren, was eine kurze Lektion zur Skala änderte, und endet mit einer Karte für Führungskräfte, die bewerten."),
  figure: { n: pc(12), by: "McManus et al., 2006", t: x(
    "of the systematic differences in 142,030 exam marks came from how strict the examiners were; 87% came from the candidates.",
    "e dallimeve sistematike në 142.030 nota provimi vinin nga sa të rreptë ishin ekzaminuesit; 87% vinin nga kandidatët.",
    "der systematischen Unterschiede in 142.030 Prüfungsnoten gingen auf die Strenge der Prüfer zurück; 87 % auf die Kandidaten.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Same work, another boss", "E njëjta punë, një tjetër shef", "Gleiche Arbeit, anderer Chef") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Same proposal, other reviewers", "I njëjti projekt, recensentë të tjerë", "Gleicher Antrag, andere Gutachter") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Before you rate", "Para se të vlerësosh", "Bevor Sie bewerten") },
  ],
  sources: ["rater-frederiksen-2020", "rater-mcmanus-2006", "rater-pier-2018", "rater-sattler-2015"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A rating decides pay, promotion and who gets trained, and it is given by one person who sees part of the work. Whoever has rated a team has wondered whether a colleague would have given the same number. This issue looks at how much the number depends on who gives it.",
        "Një vlerësim vendos pagën, ngritjen në detyrë dhe kush trajnohet, dhe e jep një njeri që sheh vetëm një pjesë të punës. Kush ka vlerësuar një ekip e ka pyetur veten nëse një koleg do të kishte dhënë të njëjtin numër. Ky numër shikon sa varet numri nga ai që e jep.",
        "Eine Bewertung entscheidet über Gehalt, Beförderung und Weiterbildung, und sie kommt von einer Person, die nur einen Teil der Arbeit sieht. Wer ein Team bewertet hat, hat sich gefragt, ob ein Kollege dieselbe Zahl gegeben hätte. Diese Ausgabe fragt, wie sehr die Zahl davon abhängt, wer sie gibt."),
      body: x(
        "In one firm, the same worker was far more likely to get a good rating under some supervisors, and their teams also did better. In a medical exam, the examiners' strictness changed the result for about one candidate in 25. Grant reviewers did not agree on the same proposals at all. A short lesson on what each point of the scale means raised agreement. A card for the manager who rates closes the issue.",
        "Në një firmë, i njëjti punonjës kishte shumë më tepër gjasa për një vlerësim të mirë nën disa eprorë, dhe ekipet e tyre gjithashtu punonin më mirë. Në një provim mjekësor, rreptësia e ekzaminuesve ndryshoi rezultatin për rreth një kandidat në 25. Recensentët e projekteve nuk u pajtuan fare për të njëjtat propozime. Një mësim i shkurtër për kuptimin e çdo pike të shkallës e rriti pajtimin. Një kartë për menaxherin që vlerëson e mbyll numrin.",
        "In einer Firma bekam dieselbe Person unter manchen Vorgesetzten viel eher eine gute Bewertung, und deren Teams schnitten auch besser ab. In einer Facharztprüfung änderte die Strenge der Prüfer das Ergebnis für etwa einen von 25 Kandidaten. Gutachter waren sich bei denselben Anträgen gar nicht einig. Eine kurze Lektion, was jeder Punkt der Skala bedeutet, hob die Übereinstimmung. Eine Karte für Führungskräfte, die bewerten, schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Same work,", "E njëjta punë,", "Gleiche Arbeit,"), x("another boss", "një tjetër shef", "anderer Chef")],
      lead: x(
        "Anders Frederiksen, Lisa Kahn and Fabian Lange followed the ratings of a large Scandinavian service firm from 2004 to 2014. Each year a supervisor rated each employee from 1 to 5; 91% of ratings were a 3 or a 4. People changed supervisors often, so the same person was rated by several.",
        "Anders Frederiksen, Lisa Kahn dhe Fabian Lange ndoqën vlerësimet e një firme të madhe shërbimesh në Skandinavi nga 2004 deri më 2014. Çdo vit një epror e vlerësonte çdo punonjës nga 1 në 5; 91% e vlerësimeve ishin 3 ose 4. Njerëzit ndërronin eprorë shpesh, kështu që i njëjti person vlerësohej nga disa.",
        "Anders Frederiksen, Lisa Kahn und Fabian Lange verfolgten die Bewertungen eines großen skandinavischen Dienstleisters von 2004 bis 2014. Jedes Jahr bewertete eine Vorgesetzte oder ein Vorgesetzter jede Person von 1 bis 5; 91 % der Bewertungen waren eine 3 oder 4. Die Leute wechselten oft den Vorgesetzten, so bewerteten mehrere dieselbe Person."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("+35 pts", "+35 pikë", "+35 Pkt."), t: x("chance of a 4 or 5 under a generous rater (90th percentile) rather than a strict one (10th)", "mundësia për 4 ose 5 nën një vlerësues bujar (percentili 90) në vend të një të rrepti (percentili 10)", "Chance auf eine 4 oder 5 bei großzügigen (90. Perzentil) statt strengen Bewertenden (10.)") },
          { n: x("6–12%", "6–12%", "6–12 %"), t: x("of a year's pay: what one year under the generous rater was worth over a career in the firm", "e pagës së një viti: aq vlente një vit nën vlerësuesin bujar gjatë karrierës në firmë", "eines Jahresgehalts: so viel war ein Jahr beim großzügigen Bewertenden über die Laufbahn in der Firma wert") },
        ] },
        { type: "p", text: x(
          "Leniency alone did not explain it. Branches led by generous raters ranked higher on the firm's own KPIs, the raters were paid more themselves, and their staff rated them better. The authors conclude that the differences reflect, at least in part, better managing, and warn against forcing ratings onto a curve.",
          "Vetëm butësia nuk e shpjegonte. Degët e drejtuara nga vlerësues bujarë renditeshin më lart në KPI-të e vetë firmës, vetë vlerësuesit paguheshin më shumë, dhe stafi i tyre i vlerësonte më mirë. Autorët arrijnë në përfundimin se dallimet pasqyrojnë, të paktën pjesërisht, një menaxhim më të mirë, dhe paralajmërojnë kundër detyrimit të vlerësimeve në një kurbë.",
          "Milde allein erklärte es nicht. Filialen unter großzügigen Bewertenden lagen in den eigenen KPI-Ranglisten der Firma höher, sie selbst verdienten mehr, und ihre Teams beurteilten sie besser. Die Autoren folgern, dass die Unterschiede zumindest teilweise besseres Führen widerspiegeln, und warnen davor, Bewertungen in eine Kurve zu zwingen.") },
        { type: "callout", reading: true, text: x(
          "A rating carries two things at once: the person's work and the manager's. The number alone does not say which part is which.",
          "Një vlerësim mbart dy gjëra njëherësh: punën e personit dhe atë të menaxherit. Vetëm numri nuk të thotë cila pjesë është e cilës.",
          "Eine Bewertung trägt zweierlei zugleich: die Arbeit der Person und die der Führungskraft. Die Zahl allein sagt nicht, welcher Teil welcher ist.") },
      ],
      note: x(
        "Frederiksen, Kahn & Lange (2020), Journal of Political Economy, read in the authors' accepted manuscript; one firm, about 13,000 staff, 85,269 rated person-years. The 35 points assume a normal spread of rater effects; the 6–12% is a present value. The authors cannot rule out some leniency.",
        "Frederiksen, Kahn & Lange (2020), Journal of Political Economy, lexuar në dorëshkrimin e pranuar të autorëve; një firmë, rreth 13.000 punonjës, 85.269 vjet-person të vlerësuar. 35 pikët supozojnë një shpërndarje normale të efekteve të vlerësuesve; 6–12% është vlerë e tanishme. Autorët nuk e përjashtojnë pak butësi.",
        "Frederiksen, Kahn & Lange (2020), Journal of Political Economy, gelesen im angenommenen Manuskript der Autoren; eine Firma, rund 13.000 Beschäftigte, 85.269 bewertete Personenjahre. Die 35 Punkte setzen normal verteilte Effekte der Bewertenden voraus; 6–12 % sind ein Barwert. Etwas Milde schließen die Autoren nicht aus."),
      source: ["rater-frederiksen-2020"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Hawks", "Skifterë", "Falken"), x("and doves", "dhe pëllumba", "und Tauben")],
      lead: x(
        "In the clinical exam of the Royal Colleges of Physicians in the UK, two examiners watch each candidate at the same time and mark apart, with no discussion. Chris McManus and colleagues took 142,030 marks given to 10,145 candidates by 1,259 examiners from 2001 to 2004.",
        "Në provimin klinik të kolegjeve mbretërore të mjekëve në Mbretërinë e Bashkuar, dy ekzaminues e shohin çdo kandidat në të njëjtën kohë dhe vënë notë veçmas, pa e diskutuar. Chris McManus dhe kolegët morën 142.030 nota që 1.259 ekzaminues u dhanë 10.145 kandidatëve nga 2001 deri më 2004.",
        "In der klinischen Prüfung der britischen Royal Colleges of Physicians sehen zwei Prüfer jeden Kandidaten zur selben Zeit und benoten getrennt, ohne Absprache. Chris McManus und Kollegen nahmen 142.030 Noten, die 1.259 Prüfer von 2001 bis 2004 an 10.145 Kandidaten vergaben."),
      blocks: [
        { type: "hbars", max: 100, source: ["rater-mcmanus-2006"],
          label: x("Share of the systematic differences in exam marks, % (UK, 2001–2004)", "Pjesa e dallimeve sistematike në notat e provimit, % (MB, 2001–2004)", "Anteil an den systematischen Unterschieden der Prüfungsnoten, % (UK, 2001–2004)"),
          items: [
            { k: x("The candidates", "Kandidatët", "Die Kandidaten"), v: 87, n: pc(87) },
            { k: x("How strict the examiners were", "Sa të rreptë ishin ekzaminuesit", "Strenge der Prüfer"), v: 12, n: pc(12), alert: true },
            { k: x("The task at the station", "Detyra në stacion", "Aufgabe an der Station"), v: 1, n: pc(1) },
          ] },
        { type: "p", text: x(
          "With marks adjusted for strictness, 95.9% of candidates kept their result. 263 who had failed (2.6%) would have passed, and 156 who had passed (1.5%) would have failed. Examiners who had examined more candidates were somewhat stricter; men and women did not differ.",
          "Me nota të rregulluara sipas rreptësisë, 95,9% e kandidatëve e mbajtën rezultatin. 263 që kishin rënë (2,6%) do të kishin kaluar, dhe 156 që kishin kaluar (1,5%) do të kishin rënë. Ekzaminuesit që kishin parë më shumë kandidatë ishin pak më të rreptë; burrat dhe gratë nuk ndryshonin.",
          "Mit nach Strenge bereinigten Noten behielten 95,9 % ihr Ergebnis. 263 Durchgefallene (2,6 %) hätten bestanden, 156 Bestandene (1,5 %) wären durchgefallen. Wer mehr Kandidaten geprüft hatte, war etwas strenger; Männer und Frauen unterschieden sich nicht.") },
        { type: "callout", reading: true, text: x(
          "Twelve per cent looks small. At the pass line it is the difference between two careers, and the candidate never sees it.",
          "Dymbëdhjetë për qind duket pak. Te kufiri i kalimit është dallimi mes dy karrierave, dhe kandidati nuk e sheh kurrë.",
          "Zwölf Prozent wirken wenig. An der Bestehensgrenze ist es der Unterschied zwischen zwei Laufbahnen, und der Kandidat sieht ihn nie.") },
      ],
      note: x(
        "McManus, Thompson & Mollon (2006), BMC Medical Education; marks on four levels, from clear fail to clear pass, estimated with a Rasch model that leaves out interactions, so the shares should be read with care, the authors say. Two of the authors worked for the exam board.",
        "McManus, Thompson & Mollon (2006), BMC Medical Education; nota me katër shkallë, nga rënie e qartë te kalim i qartë, të vlerësuara me një model Rasch që lë jashtë ndërveprimet, prandaj pjesët duhen lexuar me kujdes, thonë autorët. Dy nga autorët punonin për bordin e provimit.",
        "McManus, Thompson & Mollon (2006), BMC Medical Education; Noten in vier Stufen, von klar durchgefallen bis klar bestanden, geschätzt mit einem Rasch-Modell ohne Wechselwirkungen, die Anteile seien daher mit Vorsicht zu lesen, so die Autoren. Zwei der Autoren arbeiteten für die Prüfungsbehörde."),
      source: ["rater-mcmanus-2006"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("What is in", "Çfarë ka brenda", "Was in einer"), x("a rating", "një vlerësim", "Bewertung steckt")],
      lead: x(
        "The studies in this issue point to five things that end up in the same number. Only the first is what the rating is meant to show; the others travel with it.",
        "Studimet e këtij numri tregojnë pesë gjëra që përfundojnë në të njëjtin numër. Vetëm e para është ajo që vlerësimi synon të tregojë; të tjerat udhëtojnë bashkë me të.",
        "Die Studien dieser Ausgabe weisen auf fünf Dinge hin, die in derselben Zahl landen. Nur das erste soll die Bewertung zeigen; die anderen reisen mit."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("The person's work", "Puna e personit", "Die Arbeit der Person"), p: x("what was done, and how well, over the whole period", "çfarë u bë, dhe sa mirë, gjatë gjithë periudhës", "was getan wurde, und wie gut, über den ganzen Zeitraum") },
          { h: x("The rater's level", "Niveli i vlerësuesit", "Das Niveau des Bewertenden"), p: x("strict or lenient with everyone, a habit that lasts", "i rreptë ose i butë me të gjithë, një zakon që zgjat", "streng oder mild mit allen, eine Gewohnheit, die bleibt") },
          { h: x("The manager's effect", "Ndikimi i menaxherit", "Die Wirkung der Führung"), p: x("a better manager gets more from the same person", "një menaxher më i mirë merr më shumë nga i njëjti person", "gute Führung holt aus derselben Person mehr heraus") },
          { h: x("The rater's own translation", "Përkthimi i vetë vlerësuesit", "Die eigene Übersetzung"), p: x("how many weaknesses make a 3, in this rater's head", "sa dobësi bëjnë një 3, në kokën e këtij vlerësuesi", "wie viele Schwächen eine 3 ergeben, im Kopf dieses Bewertenden") },
          { h: x("Chance", "Rastësia", "Zufall"), p: x("the day, the case, the task that came up", "dita, rasti, detyra që doli", "der Tag, der Fall, die Aufgabe, die kam") },
        ] },
        { type: "p", text: x(
          "Strictness is not two camps. In the exam it was spread like height, most examiners in the middle. It was also a habit: for examiners with 200 or more candidates, strictness in the first period and the second correlated at 0.60.",
          "Rreptësia nuk janë dy kampe. Në provim ishte e shpërndarë si gjatësia e trupit, me shumicën e ekzaminuesve në mes. Ishte edhe zakon: për ekzaminuesit me 200 ose më shumë kandidatë, rreptësia në periudhën e parë dhe në të dytën kishte korrelacion 0,60.",
          "Strenge sind nicht zwei Lager. In der Prüfung war sie verteilt wie die Körpergröße, die meisten Prüfer in der Mitte. Sie war auch eine Gewohnheit: Bei Prüfern mit 200 oder mehr Kandidaten korrelierte die Strenge im ersten und zweiten Zeitraum mit 0,60.") },
      ],
      note: x(
        "The five rows are the editors' grouping of Frederiksen et al. (2020), McManus et al. (2006) and Pier et al. (2018). The correlation of 0.598 is from McManus. How much of 360-degree ratings is the rater is in No. 19; how little raters agree on leadership is in No. 31.",
        "Pesë rreshtat janë grupim i redaksisë nga Frederiksen et al. (2020), McManus et al. (2006) dhe Pier et al. (2018). Korrelacioni 0,598 është i McManus-it. Sa nga vlerësimet 360° i takon vlerësuesit është te Nr. 19; sa pak pajtohen vlerësuesit për udhëheqjen, te Nr. 31.",
        "Die fünf Zeilen sind eine Gruppierung der Redaktion aus Frederiksen et al. (2020), McManus et al. (2006) und Pier et al. (2018). Die Korrelation von 0,598 stammt von McManus. Wie viel von 360-Grad-Bewertungen auf die Bewertenden entfällt, steht in Nr. 19; wie wenig sie sich bei Führung einig sind, in Nr. 31."),
      source: ["rater-frederiksen-2020", "rater-mcmanus-2006", "rater-pier-2018"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Same proposal,", "I njëjti projekt,", "Gleicher Antrag,"), x("other reviewers", "recensentë të tjerë", "andere Gutachter")],
      lead: x(
        "Elizabeth Pier and colleagues rebuilt the review of the US National Institutes of Health. 43 cancer researchers who held NIH grants rated 25 real applications, each by two to four of them, with the same instructions and scale.",
        "Elizabeth Pier dhe kolegët rindërtuan shqyrtimin e Instituteve Kombëtare të Shëndetit në SHBA. 43 studiues të kancerit me financim nga NIH-ja vlerësuan 25 kërkesa të vërteta, secilën nga dy deri në katër prej tyre, me të njëjtat udhëzime dhe shkallë.",
        "Elizabeth Pier und Kollegen bauten die Begutachtung der US-amerikanischen National Institutes of Health nach. 43 Krebsforschende mit NIH-Förderung bewerteten 25 echte Anträge, jeden zwei bis vier von ihnen, mit denselben Anweisungen und derselben Skala."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("0", "0", "0"), t: x("agreement on the same application (intraclass correlation)", "pajtimi për të njëjtën kërkesë (korrelacioni brenda klasës)", "Übereinstimmung beim selben Antrag (Intraklassenkorrelation)") },
          { n: x("83", "83", "83"), t: x("different applications: what the 25 looked like, since ratings of one were no closer than ratings of two", "kërkesa të ndryshme: kështu dukeshin 25 kërkesat, sepse notat e një kërkese nuk ishin më afër se ato të dy kërkesave", "verschiedene Anträge: so sahen die 25 aus, denn Noten zu einem lagen nicht näher beieinander als zu zweien") },
        ] },
        { type: "p", text: x(
          "Each reviewer was consistent: more weaknesses found, a worse score. But reviewers did not agree how many weaknesses make a given score. Applications the NIH had funded at once were rated no better than those it had first turned down.",
          "Çdo recensent ishte i qëndrueshëm: më shumë dobësi të gjetura, një notë më e keqe. Por recensentët nuk pajtoheshin sa dobësi bëjnë një notë të caktuar. Kërkesat që NIH-ja i kishte financuar menjëherë nuk u vlerësuan më mirë se ato që fillimisht i kishte refuzuar.",
          "Jeder Gutachter war in sich stimmig: mehr gefundene Schwächen, schlechtere Note. Aber sie waren sich nicht einig, wie viele Schwächen eine bestimmte Note ergeben. Sofort von den NIH geförderte Anträge wurden nicht besser bewertet als zunächst abgelehnte.") },
        { type: "callout", reading: true, text: x(
          "Each rater had a standard. The standards were not the same, and nobody had checked them against each other.",
          "Çdo vlerësues kishte një standard. Standardet nuk ishin të njëjta, dhe askush nuk i kishte krahasuar me njëri-tjetrin.",
          "Jeder Bewertende hatte einen Maßstab. Die Maßstäbe waren nicht dieselben, und niemand hatte sie miteinander verglichen.") },
      ],
      note: x(
        "Pier et al. (2018), PNAS; Krippendorff's alpha was 0.024, where 0.7 is usually called acceptable. A small study, which the authors say has limited power. How agreement coefficients work is in No. 152.",
        "Pier et al. (2018), PNAS; alfa e Krippendorff-it ishte 0,024, ku zakonisht 0,7 quhet e pranueshme. Një studim i vogël, me fuqi të kufizuar statistikore, thonë autorët. Si funksionojnë koeficientët e pajtimit është te Nr. 152.",
        "Pier et al. (2018), PNAS; Krippendorffs Alpha lag bei 0,024, wobei 0,7 meist als akzeptabel gilt. Eine kleine Studie mit begrenzter Teststärke, so die Autoren. Wie Übereinstimmungsmaße funktionieren, steht in Nr. 152."),
      source: ["rater-pier-2018"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Words for", "Fjalë për", "Worte für"), x("every point", "çdo pikë", "jeden Punkt")],
      lead: x(
        "David Sattler and colleagues gave 75 public health professors four short descriptions to score on the NIH's nine-point scale. A group drawn at random first watched an eleven-minute video on what each point means.",
        "David Sattler dhe kolegët u dhanë 75 profesorëve të shëndetit publik katër përshkrime të shkurtra për t'i notuar në shkallën me nëntë pikë të NIH-së. Një grup i zgjedhur me short pa më parë një video njëmbëdhjetë minutëshe për kuptimin e çdo pike.",
        "David Sattler und Kollegen gaben 75 Professorinnen und Professoren für öffentliche Gesundheit vier kurze Beschreibungen zur Benotung auf der Neun-Punkte-Skala der NIH. Eine per Los bestimmte Gruppe sah zuvor ein elfminütiges Video dazu, was jeder Punkt bedeutet."),
      blocks: [
        { type: "hbars", max: 100, source: ["rater-sattler-2015"],
          label: x("Scores that matched the scale's own definition, % (2015)", "Nota që përputheshin me përkufizimin e vetë shkallës, % (2015)", "Noten, die der Definition der Skala entsprachen, % (2015)"),
          items: [
            { k: x("Without the video", "Pa videon", "Ohne Video"), v: 35, n: pc(35), alert: true },
            { k: x("With the video", "Me videon", "Mit Video"), v: 74, n: pc(74) },
          ] },
        { type: "p", text: x(
          "Agreement between raters rose from 0.61 to 0.89. Experienced reviewers gained as much as beginners, although they said they knew the scale well.",
          "Pajtimi mes vlerësuesve u rrit nga 0,61 në 0,89. Recensentët me përvojë fituan po aq sa fillestarët, ndonëse thoshin se e njihnin mirë shkallën.",
          "Die Übereinstimmung stieg von 0,61 auf 0,89. Erfahrene Gutachter gewannen so viel wie Neulinge, obwohl sie angaben, die Skala gut zu kennen.") },
        { type: "rows", compact: true, items: [
          { h: x("Against peers", "Kundrejt kolegëve", "Im Vergleich"), p: x("your share of top ratings beside that of raters of similar teams", "pjesa jote e vlerësimeve të larta pranë asaj të vlerësuesve të ekipeve të ngjashme", "Ihr Anteil an Bestnoten neben dem anderer mit ähnlichen Teams") },
          { h: x("Enough cases", "Mjaft raste", "Genug Fälle"), p: x("an examiner's strictness was twice as precise after 200 candidates as after 50", "rreptësia e një ekzaminuesi matej dy herë më saktë pas 200 kandidatëve se pas 50", "die Strenge eines Prüfers war nach 200 Kandidaten doppelt so genau bestimmt wie nach 50") },
          { h: x("Two pairs of eyes", "Dy palë sy", "Vier Augen"), p: x("two raters on the same work show who is strict", "dy vlerësues për të njëjtën punë tregojnë kush është i rreptë", "zwei Bewertende für dieselbe Arbeit zeigen, wer streng ist") },
        ] },
      ],
      note: x(
        "Sattler et al. (2015), PLoS ONE; participants scored descriptions, not real proposals, a best case, the authors say. The standard error was 0.19 after 50 candidates and 0.09 after 200 (McManus et al., 2006). Comparing with similar raters follows Frederiksen et al. (2020). The rows are the editors' proposal.",
        "Sattler et al. (2015), PLoS ONE; pjesëmarrësit notuan përshkrime, jo projekte të vërteta, rasti më i mirë, thonë autorët. Gabimi standard ishte 0,19 pas 50 kandidatëve dhe 0,09 pas 200 (McManus et al., 2006). Krahasimi me vlerësues të ngjashëm ndjek Frederiksen et al. (2020). Rreshtat janë propozim i redaksisë.",
        "Sattler et al. (2015), PLoS ONE; benotet wurden Beschreibungen, keine echten Anträge, laut den Autoren ein günstigster Fall. Der Standardfehler lag nach 50 Kandidaten bei 0,19, nach 200 bei 0,09 (McManus et al., 2006). Der Vergleich mit ähnlichen Bewertenden folgt Frederiksen et al. (2020). Die Zeilen sind ein Vorschlag der Redaktion."),
      source: ["rater-sattler-2015", "rater-mcmanus-2006", "rater-frederiksen-2020"],
    },
    {
      id: "tool", tool: "/tools/skills-matrix/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before", "Para se", "Bevor"), x("you rate", "të vlerësosh", "Sie bewerten")],
      lead: x(
        "A short check before ratings go into the system, by the manager who gives them. Skills Matrix keeps, for each person and task, one of five levels, each with a one-line definition, and who signed it off: a scale with words, as in the trial.",
        "Një kontroll i shkurtër para se vlerësimet të hyjnë në sistem, nga menaxheri që i jep. Skills Matrix mban, për çdo person dhe detyrë, një nga pesë nivelet, secili me një përkufizim në një rresht, dhe kush e nënshkroi: një shkallë me fjalë, si në provë.",
        "Ein kurzer Check, bevor Bewertungen ins System gehen, durch die Führungskraft, die sie gibt. Skills Matrix hält für jede Person und Aufgabe eine von fünf Stufen fest, jede mit einer einzeiligen Definition, und wer sie abgezeichnet hat: eine Skala mit Worten, wie im Versuch."),
      blocks: [
        { type: "form", items: [
          { h: x("The scale in words", "Shkalla me fjalë", "Die Skala in Worten"), hint: x("what a 3 and a 4 mean here, read again before rating", "çfarë do të thotë këtu 3 dhe 4, lexuar sërish para vlerësimit", "was hier eine 3 und eine 4 heißt, vor dem Bewerten neu gelesen") },
          { h: x("What I saw", "Çfarë pashë", "Was ich gesehen habe"), hint: x("two or three examples per person, with dates", "dy ose tre shembuj për person, me data", "zwei oder drei Beispiele je Person, mit Datum") },
          { h: x("My spread", "Shpërndarja ime", "Meine Verteilung"), hint: x("how many 1s to 5s I give, beside last year", "sa 1 deri në 5 jap, pranë vitit të kaluar", "wie viele 1 bis 5 ich gebe, neben dem Vorjahr") },
          { h: x("Beside my peers", "Pranë kolegëve", "Neben Kollegen"), hint: x("my share of top ratings and theirs, for similar teams", "pjesa ime e vlerësimeve të larta dhe e tyre, për ekipe të ngjashme", "mein Anteil an Bestnoten und ihrer, bei ähnlichen Teams") },
          { h: x("A second look", "Një vështrim i dytë", "Ein zweiter Blick"), hint: x("one rating read by a colleague who knows the work", "një vlerësim i lexuar nga një koleg që e njeh punën", "eine Bewertung, gelesen von jemandem, der die Arbeit kennt") },
          { h: x("My part", "Pjesa ime", "Mein Anteil"), hint: x("what I did, or failed to do, that shows in the result", "çfarë bëra, ose nuk bëra, që duket te rezultati", "was ich getan oder versäumt habe, das sich im Ergebnis zeigt") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, drawn from Sattler et al. (2015), McManus et al. (2006) and Frederiksen et al. (2020); it has not been tested. Skills Matrix records skill levels for training, not performance ratings or pay.",
        "Karta është propozim i redaksisë, e nxjerrë nga Sattler et al. (2015), McManus et al. (2006) dhe Frederiksen et al. (2020); nuk është provuar. Skills Matrix regjistron nivele aftësie për trajnim, jo vlerësime të performancës ose paga.",
        "Die Karte ist ein Vorschlag der Redaktion, abgeleitet aus Sattler et al. (2015), McManus et al. (2006) und Frederiksen et al. (2020); sie ist nicht geprüft. Skills Matrix erfasst Kompetenzstufen für die Ausbildung, keine Leistungsbewertungen oder Gehälter."),
      source: ["rater-sattler-2015", "rater-mcmanus-2006", "rater-frederiksen-2020"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
