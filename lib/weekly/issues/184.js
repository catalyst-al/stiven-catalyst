// Management Review, No. 184: Overqualified: the skill the job does not use. How many graduates in the EU work below
// their education, by citizenship; how a foreign qualification is recognised in Germany and what followed for those who
// had it; what people who feel overqualified report; and a card for finding unused skills. Block: people. Facts and their
// sources: docs/revista/management-review-nr-184.md. Read in full: the Eurostat article (data of July 2026), the BQFG
// (consolidated copy at buzer.de), Brücker et al. (2021), Debus et al. (2023), Brendler-Lindqvist et al. (2022) and
// Verhaest et al. (2018, read as IZA Discussion Paper 9654). Not used: the Destatis release on recognitions (blocked).
// The Swedish and the three-wave study show associations. Hiring is in No. 65, onboarding in No. 24, multicultural teams
// in No. 55, the use of AI and lost skill in No. 86.
import { x, pc } from "../common.js";

const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 184,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Overqualified:", "I mbikualifikuar:", "Überqualifiziert:"), x("the skill the job does not use", "aftësia që puna nuk e përdor", "das Können, das die Arbeit nicht nutzt")],
  sub: x(
    "How many graduates in Europe work below their education, why the passport matters in that figure, the German route to a recognised qualification, what people who feel overqualified report, and a card for finding what a team can do and never does.",
    "Sa të diplomuar në Evropë punojnë nën arsimin e tyre, pse në këtë shifër ka peshë pasaporta, rruga gjermane drejt një kualifikimi të njohur, çfarë raportojnë ata që ndihen të mbikualifikuar, dhe një kartë për të gjetur çfarë di ekipi e s'e bën kurrë.",
    "Wie viele Hochschulabsolventen in Europa unter ihrem Abschluss arbeiten, welche Rolle dabei der Pass spielt, der deutsche Weg zur Anerkennung, was Menschen berichten, die sich überqualifiziert fühlen, und eine Karte für das Können, das im Team niemand abruft."),
  seo: x(
    "Overqualification at work: EU rates by citizenship, how Germany recognises a foreign qualification, what research finds, and a card for unused skills.",
    "Mbikualifikimi në punë: normat në BE sipas shtetësisë, si njihet në Gjermani një kualifikim i huaj, çfarë gjen kërkimi, dhe një kartë për aftësitë.",
    "Überqualifikation im Beruf: EU-Quoten nach Staatsangehörigkeit, Anerkennung in Deutschland, was die Forschung findet, und eine Karte fürs Können."),
  feature: x(
    "In 2025, 41.4% of employed graduates from outside the EU worked in jobs that do not ask for a degree. Among nationals it was 20.0%. Many managers have such a person in the team and do not know it, because nobody asked. Issue 184 looks at the figure and what it leaves out, follows the German recognition procedure step by step, reports what research finds about pay, work and mood, and gives a card for one conversation.",
    "Në 2025, 41,4% e të diplomuarve të punësuar nga jashtë BE-së bënin punë që nuk kërkojnë diplomë. Te shtetasit e vendit ishin 20,0%. Shumë menaxherë kanë një njeri të tillë në ekip dhe nuk e dinë, sepse askush s'e pyeti. Numri 184 sheh shifrën dhe çfarë lë jashtë ajo, ndjek hap pas hapi procedurën gjermane të njohjes, tregon çfarë gjen kërkimi për pagën, punën dhe gjendjen shpirtërore, dhe jep një kartë për një bisedë.",
    "2025 arbeiteten 41,4 % der erwerbstätigen Hochschulabsolventen von außerhalb der EU in Berufen, die keinen solchen Abschluss verlangen. Bei Inländern waren es 20,0 %. Viele Führungskräfte haben so jemanden im Team und wissen es nicht, weil niemand gefragt hat. Ausgabe 184 prüft die Zahl, folgt dem deutschen Anerkennungsverfahren Schritt für Schritt, berichtet, was die Forschung zu Lohn, Arbeit und Stimmung findet, und gibt eine Karte für ein Gespräch."),
  figure: { n: dpc("41.4"), by: "Eurostat (2026)", t: x(
    "of employed graduates with a non-EU citizenship worked in low- or medium-skilled occupations in the EU in 2025. Among nationals: 20.0%.",
    "e të diplomuarve të punësuar me shtetësi jashtë BE-së punonin në 2025 në profesione me kualifikim të ulët ose të mesëm. Te shtetasit e vendit: 20,0%.",
    "der erwerbstätigen Hochschulabsolventen mit Nicht-EU-Pass arbeiteten 2025 in der EU in gering oder mittel qualifizierten Berufen. Inländer: 20,0 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Two in five, one in five", "Dy në pesë, një në pesë", "Zwei von fünf, einer von fünf") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("When the paper counts", "Kur letra vlen", "Wenn das Papier zählt") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The card for an unused skill", "Karta për një aftësi të papërdorur", "Die Karte für ungenutztes Können") },
  ],
  sources: ["overq-eurostat-2026", "overq-bqfg", "overq-bruecker-2021", "overq-debus-2023", "overq-brendler-2022", "overq-verhaest-2018"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Someone on the late shift used to run a laboratory, keep a company's books or teach mathematics. The colleagues find out by chance, perhaps after two years. Nothing went wrong: the job was filled, and it is done well. But a skill the business may need is standing in the room, and no form has a line for it. This issue is about seeing it, and about what a manager can and cannot do next.",
        "Dikush në turnin e pasdites dikur drejtonte një laborator, mbante llogaritë e një firme ose jepte matematikë. Kolegët e marrin vesh rastësisht, ndoshta pas dy vjetësh. Asgjë nuk shkoi keq: vendi u plotësua dhe puna bëhet mirë. Por një aftësi që firmës mund t'i duhet rri aty në dhomë, dhe asnjë formular s'ka rresht për të. Ky numër flet se si shihet ajo, dhe çfarë mund e çfarë s'mund të bëjë pastaj një menaxher.",
        "Jemand in der Spätschicht hat früher ein Labor geleitet, Bücher geführt oder Mathematik unterrichtet. Die Kollegen erfahren es zufällig, vielleicht nach zwei Jahren. Nichts lief schief: Die Stelle ist besetzt, die Arbeit wird gut gemacht. Aber ein Können, das der Betrieb brauchen könnte, steht im Raum, und kein Formular hat eine Zeile dafür. Diese Ausgabe handelt davon, es zu sehen, und davon, was eine Führungskraft dann tun kann und was nicht."),
      body: x(
        "Overqualified has two meanings: a degree above the job's level, which a statistics office can count, and a feeling, which only the person can report. The first is far more common among people from abroad. Recognition of the foreign qualification went with better pay and more work in Germany. The feeling goes with anger and lower satisfaction. Neither is a verdict on how good the person is.",
        "I mbikualifikuar ka dy kuptime: një diplomë mbi nivelin e punës, që enti i statistikave e numëron dot, dhe një ndjenjë, që vetëm njeriu vetë mund ta thotë. E para është shumë më e shpeshtë te njerëzit nga jashtë. Njohja e kualifikimit të huaj shkoi në Gjermani bashkë me pagë më të mirë dhe më shumë punë. Ndjenja shkon bashkë me zemërim dhe me më pak kënaqësi. Asnjëra nuk është gjykim se sa i aftë është njeriu.",
        "Überqualifiziert heißt zweierlei: ein Abschluss über dem Niveau der Stelle, den die Statistik zählen kann, und ein Gefühl, von dem nur die Person selbst berichten kann. Das Erste ist bei Menschen aus dem Ausland weit häufiger. Die Anerkennung ging in Deutschland mit besserem Lohn und mehr Beschäftigung einher. Das Gefühl geht mit Ärger und weniger Zufriedenheit einher. Beides ist kein Urteil darüber, wie gut jemand ist."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Two in five,", "Dy në pesë,", "Zwei von fünf,"), x("one in five", "një në pesë", "einer von fünf")],
      lead: x(
        "Take five people in the EU who have a degree and a job. If they are citizens of the country, one of them works in an occupation that does not call for a degree. If they come from outside the Union, it is two. The gap has narrowed since 2015, and only a little.",
        "Merr pesë veta në BE që kanë diplomë dhe punë. Nëse janë shtetas të vendit, njëri prej tyre punon në një profesion që nuk kërkon diplomë. Nëse vijnë nga jashtë Bashkimit, janë dy. Hendeku është ngushtuar që nga 2015-a, por vetëm pak.",
        "Nehmen wir fünf Menschen in der EU mit Hochschulabschluss und Arbeit. Sind sie Inländer, arbeitet einer von ihnen in einem Beruf, der keinen solchen Abschluss verlangt. Kommen sie von außerhalb der Union, sind es zwei. Der Abstand ist seit 2015 kleiner geworden, aber nur wenig."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dpc("41.4"), t: x("over-qualification rate of non-EU citizens in the EU, 2025 (2015: 45.2%)", "norma e mbikualifikimit te shtetasit jashtë BE-së, 2025 (2015: 45,2%)", "Überqualifikationsquote von Nicht-EU-Bürgern in der EU, 2025 (2015: 45,2 %)") },
          { n: dpc("20.0"), t: x("the same rate among nationals, 2025", "e njëjta normë te shtetasit e vendit, 2025", "dieselbe Quote bei Inländern, 2025") },
        ] },
        { type: "p", text: x(
          "The figure counts a level, not a person's story. It does not say why: a language still being learned, a certificate nobody could read, a first job taken because the rent was due, or a choice made freely. It does say how common the case is. In a team with several graduates from abroad, it would be odd if there were none.",
          "Shifra numëron një nivel, jo historinë e një njeriu. Nuk thotë pse: një gjuhë që ende po mësohet, një dëshmi që askush nuk e lexoi dot, puna e parë e marrë se duhej paguar qiraja, ose një zgjedhje e lirë. Por thotë sa i shpeshtë është rasti. Në një ekip me disa të diplomuar nga jashtë, do të ishte e çuditshme të mos kishte asnjë.",
          "Die Zahl erfasst ein Niveau, nicht die Geschichte eines Menschen. Sie sagt nicht, warum: eine Sprache, die noch gelernt wird, ein Zeugnis, das niemand einordnen konnte, eine erste Stelle, weil die Miete fällig war, oder eine freie Wahl. Aber sie sagt, wie häufig der Fall ist. In einem Team mit mehreren Akademikern aus dem Ausland wäre es seltsam, wenn es ihn nicht gäbe.") },
        { type: "callout", reading: true, text: x(
          "The personnel file knows the post. Ask the person about the rest.",
          "Dosja e personelit njeh vendin e punës. Për pjesën tjetër pyet njeriun.",
          "Die Personalakte kennt die Stelle. Nach dem Rest muss man den Menschen fragen.") },
      ],
      note: x(
        "Eurostat (2026), Statistics Explained, data extracted in July 2026: share of employed people with tertiary education who work in low- or medium-skilled occupations. By citizenship: people who were naturalised count as nationals. The possible reasons are the editors' examples, not findings.",
        "Eurostat (2026), Statistics Explained, të dhëna të nxjerra në korrik 2026: pjesa e të punësuarve me arsim të lartë që punojnë në profesione me kualifikim të ulët ose të mesëm. Sipas shtetësisë: kush ka marrë shtetësinë numërohet si vendas. Arsyet e mundshme janë shembuj të redaksisë, jo gjetje.",
        "Eurostat (2026), Statistics Explained, Datenstand Juli 2026: Anteil der Erwerbstätigen mit tertiärem Abschluss, die in gering oder mittel qualifizierten Berufen arbeiten. Nach Staatsangehörigkeit: Eingebürgerte zählen als Inländer. Die möglichen Gründe sind Beispiele der Redaktion, keine Befunde."),
      source: ["overq-eurostat-2026"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The passport", "Pasaporta", "Der Pass"), x("in the statistics", "në statistikë", "in der Statistik")],
      lead: x(
        "The same rate for three groups, in Germany and in the EU as a whole. In both, graduates with a foreign passport work below their level far more often than nationals. In Germany it makes little difference whether that passport is from inside the EU or outside.",
        "E njëjta normë për tri grupe, në Gjermani dhe në BE në tërësi. Në të dyja, të diplomuarit me pasaportë të huaj punojnë nën nivelin e tyre shumë më shpesh se shtetasit e vendit. Në Gjermani nuk ka shumë dallim nëse ajo pasaportë është nga BE-ja ose nga jashtë saj.",
        "Dieselbe Quote für drei Gruppen, in Deutschland und in der EU insgesamt. In beiden arbeiten Akademiker mit ausländischem Pass weit häufiger unter ihrem Niveau als Inländer. In Deutschland macht es kaum einen Unterschied, ob dieser Pass aus der EU stammt oder von außerhalb."),
      blocks: [
        { type: "pairs", from: x("Germany", "Gjermania", "Deutschland"), to: x("EU", "BE", "EU"), max: 50, source: ["overq-eurostat-2026"],
          label: x("Over-qualification rate by citizenship, % of employed graduates aged 20–64, 2025", "Norma e mbikualifikimit sipas shtetësisë, % e të diplomuarve të punësuar 20–64 vjeç, 2025", "Überqualifikationsquote nach Staatsangehörigkeit, % der erwerbstätigen Akademiker, 20–64 Jahre, 2025"),
          rows: [
            { k: x("Non-EU citizens", "Shtetas jashtë BE-së", "Nicht-EU-Bürger"), a: 37, an: dpc("37.0"), b: 41.4, bn: dpc("41.4"), alert: true },
            { k: x("Citizens of other EU countries", "Shtetas të vendeve të tjera të BE-së", "Bürger anderer EU-Staaten"), a: 36.2, an: dpc("36.2"), b: 30.1, bn: dpc("30.1"), alert: true },
            { k: x("Nationals", "Shtetas të vendit", "Inländer"), a: 17.4, an: dpc("17.4"), b: 20, bn: dpc("20.0") },
          ] },
        { type: "p", text: x(
          "Women are affected more often than men, above all among non-EU citizens. Countries differ widely: in Greece the rate for non-EU citizens is over 85%, for men and women alike. A rate this high says something about the jobs on offer and the papers accepted. It says nothing about the people being worse at their work.",
          "Gratë preken më shpesh se burrat, sidomos te shtetasit jashtë BE-së. Vendet ndryshojnë shumë: në Greqi norma e shtetasve jashtë BE-së është mbi 85%, si te burrat, ashtu te gratë. Një normë kaq e lartë thotë diçka për punët që ofrohen dhe letrat që pranohen. Nuk thotë aspak që këta njerëz janë më të dobët në punë.",
          "Frauen sind häufiger betroffen als Männer, vor allem bei Nicht-EU-Bürgern. Die Länder unterscheiden sich stark: In Griechenland liegt die Quote der Nicht-EU-Bürger bei über 85 %, bei Männern wie bei Frauen. Eine so hohe Quote sagt etwas über die angebotenen Stellen und die akzeptierten Papiere. Sie sagt nicht, dass diese Menschen schlechter arbeiten.") },
      ],
      note: x(
        "Eurostat (2026), EU Labour Force Survey, dataset lfsa_eoqgan as updated on 10 December 2026; share in %. The article of July 2026 gives 30.2% for citizens of other EU countries. What the rate says about jobs and papers is the editors' reading.",
        "Eurostat (2026), Anketa e Fuqisë Punëtore e BE-së, tabela lfsa_eoqgan sipas përditësimit të 10 dhjetorit 2026; pjesa në %. Artikulli i korrikut 2026 jep 30,2% për shtetasit e vendeve të tjera të BE-së. Çfarë thotë norma për punët dhe letrat është lexim i redaksisë.",
        "Eurostat (2026), EU-Arbeitskräfteerhebung, Tabelle lfsa_eoqgan, Stand 10. Dezember 2026; Anteil in %. Der Artikel vom Juli 2026 nennt 30,2 % für Bürger anderer EU-Staaten. Was die Quote über Stellen und Papiere sagt, ist die Lesart der Redaktion."),
      source: ["overq-eurostat-2026"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("From the paper", "Nga letra", "Vom Papier"), x("to the job", "te puna", "zur Stelle")],
      lead: x(
        "Germany has had a law for this since 2012, the BQFG. It gives people with a vocational or professional qualification from abroad the right to have it compared with the German one. The application is the employee's to make. An employer can help with the papers and with time.",
        "Gjermania ka për këtë një ligj që nga 2012-a, BQFG-në. Ai u jep njerëzve me kualifikim profesional nga jashtë të drejtën që ky të krahasohet me atë gjerman. Kërkesën e bën vetë punonjësi. Punëdhënësi mund të ndihmojë me dokumentet dhe me kohë.",
        "Deutschland hat dafür seit 2012 ein Gesetz, das BQFG. Es gibt Menschen mit einem Berufsabschluss aus dem Ausland das Recht, ihn mit dem deutschen vergleichen zu lassen. Den Antrag stellen die Beschäftigten selbst. Der Betrieb kann bei den Unterlagen helfen und Zeit geben."),
      blocks: [
        { type: "steps", items: [
          { h: x("Find the German occupation and its office", "Gjej profesionin gjerman dhe zyrën përgjegjëse", "Den deutschen Beruf und seine Stelle finden"), p: x("for many trades, a chamber of commerce or of crafts", "për shumë zanate, një dhomë tregtie ose zejtarie", "für viele Berufe eine IHK oder Handwerkskammer") },
          { h: x("Hand in the papers, with translations", "Dorëzo dokumentet, me përkthime", "Unterlagen mit Übersetzungen einreichen"), p: x("training, certificates, proof of experience; receipt within a month", "shkollimi, dëshmitë, prova e përvojës; vërtetimi brenda një muaji", "Ausbildung, Zeugnisse, Berufserfahrung; Bestätigung binnen eines Monats") },
          { h: x("Papers missing? Show the work", "Mungojnë dokumentet? Trego punën", "Papiere fehlen? Die Arbeit zeigen"), p: x("work samples, expert talks, practical tests", "prova pune, bisedë profesionale, prova praktike", "Arbeitsproben, Fachgespräche, praktische Prüfungen") },
          { h: x("Read the decision to the end", "Lexoje vendimin deri në fund", "Den Bescheid zu Ende lesen"), p: x("due three months after the file is complete, extendable once; a refusal lists what is proven and what is missing", "brenda tre muajsh nga dosja e plotë, me një shtyrje; refuzimi rendit çfarë u vërtetua dhe çfarë mungon", "drei Monate nach vollständiger Akte, einmal verlängerbar; eine Ablehnung nennt, was belegt ist und was fehlt") },
        ] },
        { type: "callout", reading: true, text: x(
          "A list of what is missing is also a training plan.",
          "Një listë e asaj që mungon është edhe plan trajnimi.",
          "Eine Liste dessen, was fehlt, ist auch ein Ausbildungsplan.") },
      ],
      note: x(
        "BQFG, §§ 3–8 and 12–14, in the version of 1 March 2024, read in the copy at buzer.de; the card links the official page. Regulated professions follow their own laws, and states have rules of their own; university degrees outside them take another route. Not legal advice. First weeks in a job are in No. 24.",
        "BQFG, §§ 3–8 dhe 12–14, në versionin e 1 marsit 2024, lexuar në kopjen e buzer.de; karta lidh faqen zyrtare. Profesionet e rregulluara ndjekin ligjet e tyre, dhe landet kanë rregulla të vetat; diplomat universitare jashtë tyre kanë rrugë tjetër. Nuk është këshillë ligjore. Javët e para në punë janë te Nr. 24.",
        "BQFG, §§ 3–8 und 12–14, Fassung vom 1. März 2024, gelesen in der Kopie bei buzer.de; die Karte verlinkt die amtliche Seite. Reglementierte Berufe folgen eigenen Gesetzen, die Länder haben eigene Regeln; Hochschulabschlüsse außerhalb davon gehen einen anderen Weg. Keine Rechtsberatung. Die ersten Wochen: Nr. 24."),
      source: ["overq-bqfg", "overq-bruecker-2021"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("When", "Kur", "Wenn das"), x("the paper counts", "letra vlen", "Papier zählt")],
      lead: x(
        "Four economists followed 1,218 immigrants in Germany month by month through their social security records. Of these, 140 had their qualification fully recognised; the others never applied. Three years on, the two groups had moved apart.",
        "Katër ekonomistë ndoqën muaj pas muaji 1.218 imigrantë në Gjermani përmes të dhënave të sigurimeve shoqërore. Prej tyre, 140 e morën njohjen e plotë të kualifikimit; të tjerët nuk aplikuan kurrë. Tre vjet më pas, të dy grupet ishin larguar nga njëri-tjetri.",
        "Vier Ökonomen verfolgten 1.218 Zugewanderte in Deutschland Monat für Monat in den Daten der Sozialversicherung. 140 von ihnen hatten die volle Anerkennung erhalten, die übrigen nie einen Antrag gestellt. Drei Jahre später lagen beide Gruppen auseinander."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dpc("+19.8"), t: x("higher hourly pay three years after full recognition, against those who never applied", "pagë më e lartë për orë tre vjet pas njohjes së plotë, kundrejt atyre që s'aplikuan kurrë", "höherer Stundenlohn drei Jahre nach voller Anerkennung, gegenüber Personen ohne Antrag") },
          { n: x("+24.5", "+24,5", "+24,5"), t: x("percentage points more likely to be in work", "pikë përqindjeje më shumë gjasa për të qenë në punë", "Prozentpunkte höhere Wahrscheinlichkeit, in Arbeit zu sein") },
        ] },
        { type: "p", text: x(
          "Yet of all the people with a foreign certificate, only 35.8% had applied. The reason given most often, by 38.1%, was that recognition did not matter. Some of them may be right. And the feeling? In a German survey of 453 employees in three waves, those who felt overqualified later reported more anger about their job, and through it less fit, less satisfaction and slightly lower performance.",
          "Megjithatë, nga të gjithë ata me dëshmi të huaj, vetëm 35,8% kishin aplikuar. Arsyeja më e shpeshtë, te 38,1%, ishte se njohja nuk kishte rëndësi. Disa mund të kenë të drejtë. Po ndjenja? Në një anketë gjermane me 453 punonjës në tri valë, ata që ndiheshin të mbikualifikuar raportuan më vonë më shumë zemërim për punën, dhe përmes tij më pak përshtatje, më pak kënaqësi dhe punë pak më të dobët.",
          "Doch von allen mit ausländischem Zeugnis hatten nur 35,8 % einen Antrag gestellt. Der häufigste Grund, bei 38,1 %: Die Anerkennung sei nicht wichtig. Manche mögen recht haben. Und das Gefühl? In einer deutschen Umfrage mit 453 Beschäftigten in drei Wellen berichteten jene, die sich überqualifiziert fühlten, später mehr Ärger über ihre Stelle und darüber weniger Passung, weniger Zufriedenheit und etwas schwächere Leistung.") },
      ],
      note: x(
        "Brücker et al. (2021): a survey begun in 2013, linked with records from 1975 to 2014, most applications under the older law. Those who gain most are more likely to apply, so the authors do not expect the same for everyone. Debus et al. (2023): waves one month apart, self-reports from an online panel; an association, not a proven cause.",
        "Brücker et al. (2021): anketë e nisur në 2013, e lidhur me të dhëna nga 1975 deri 2014, shumica e kërkesave sipas ligjit të vjetër. Kush fiton më shumë ka më shumë gjasa të aplikojë, ndaj autorët nuk presin të njëjtën gjë për këdo. Debus et al. (2023): valë me një muaj largësi, vetëdeklarime nga një panel online; lidhje, jo shkak i vërtetuar.",
        "Brücker et al. (2021): Umfrage ab 2013, verknüpft mit Daten von 1975 bis 2014, die meisten Anträge nach älterem Recht. Wer am meisten gewinnt, stellt eher einen Antrag; die Autoren erwarten daher nicht dasselbe für alle. Debus et al. (2023): Wellen im Monatsabstand, Selbstauskünfte aus einem Online-Panel; ein Zusammenhang, keine bewiesene Ursache."),
      source: ["overq-bruecker-2021", "overq-debus-2023"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Four ways", "Katër mënyra", "Vier Arten"), x("to count it", "për ta matur", "zu zählen")],
      lead: x(
        "Before you call someone overqualified, say what you compared. A certificate, a vacancy and a feeling give different answers for the same person, and each leaves something out. The four sources here each used another yardstick.",
        "Para se ta quash dikë të mbikualifikuar, thuaj çfarë krahasove. Një dëshmi, një shpallje pune dhe një ndjenjë japin përgjigje të ndryshme për të njëjtin njeri, dhe secila lë diçka jashtë. Secili nga katër burimet këtu përdori një masë tjetër.",
        "Bevor Sie jemanden überqualifiziert nennen, sagen Sie, was Sie verglichen haben. Zeugnis, Stellenanzeige und Gefühl geben für denselben Menschen verschiedene Antworten, und jede lässt etwas aus. Die vier Quellen hier nutzten je einen anderen Maßstab."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Education against occupation", "Arsimi kundrejt profesionit", "Bildung gegen Beruf"), p: x("Eurostat: easy to compare, blind to what the job really asks", "Eurostat: krahasohet lehtë, nuk sheh çfarë kërkon vërtet puna", "Eurostat: gut vergleichbar, blind für das, was die Stelle wirklich verlangt") },
          { h: x("Education against the vacancy", "Arsimi kundrejt shpalljes", "Bildung gegen Anzeige"), p: x("Verhaest: the advert says what gets you in, not what you do", "Verhaest: shpallja thotë me çfarë hyn, jo çfarë bën", "Verhaest: Die Anzeige sagt, womit man hineinkommt, nicht, was man tut") },
          { h: x("The person's own view", "Vlerësimi i vetë njeriut", "Die eigene Sicht"), p: x("Debus: nine statements such as “I have more abilities than I need”", "Debus: nëntë pohime, si “kam më shumë aftësi se sa më duhen”", "Debus: neun Aussagen wie „Ich kann mehr, als ich brauche“") },
          { h: x("The same person, years later", "I njëjti njeri, vite më pas", "Dieselbe Person, Jahre später"), p: x("Sweden: 53% of the overqualified immigrants still were after ten years", "Suedi: 53% e imigrantëve të mbikualifikuar ishin ende ashtu pas dhjetë vjetësh", "Schweden: 53 % der überqualifizierten Zugewanderten waren es nach zehn Jahren noch") },
        ] },
        { type: "example", label: x("Do employers turn them away? Belgium, 2014–2015", "A i refuzojnë punëdhënësit? Belgjikë, 2014–2015", "Lehnen Arbeitgeber sie ab? Belgien, 2014–2015"), text: x(
          "Researchers answered 512 vacancies that asked for a bachelor's degree with two invented applicants each. The one with a master's was invited to an interview in 20.5% of cases, the one with a bachelor's in 17.2%. Moderately overqualified starters were not turned away.",
          "Studiuesit iu përgjigjën 512 shpalljeve që kërkonin diplomë bachelor me nga dy kandidatë të shpikur. Ai me master u ftua në intervistë në 20,5% të rasteve, ai me bachelor në 17,2%. Fillestarët pak të mbikualifikuar nuk u refuzuan.",
          "Forscher beantworteten 512 Anzeigen, die einen Bachelor verlangten, mit je zwei erfundenen Bewerbern. Der mit Master wurde in 20,5 % der Fälle zum Gespräch eingeladen, der mit Bachelor in 17,2 %. Leicht überqualifizierte Einsteiger wurden nicht abgewiesen.") },
      ],
      note: x(
        "Verhaest et al. (2018), read as the IZA paper of 2016: young men with local names, first jobs only. Brendler-Lindqvist et al. (2022): 120,339 immigrants employed in 2006; the overqualified were in hospital for the diseases studied more often than graduates in matching jobs, an association without data on lifestyle. Interviews: No. 65.",
        "Verhaest et al. (2018), lexuar si punim i IZA-s i vitit 2016: burra të rinj me emra vendas, vetëm puna e parë. Brendler-Lindqvist et al. (2022): 120.339 imigrantë të punësuar në 2006; të mbikualifikuarit u shtruan në spital për sëmundjet e studiuara më shpesh se të diplomuarit në punë të përshtatshme, lidhje pa të dhëna për mënyrën e jetesës. Intervistat: Nr. 65.",
        "Verhaest et al. (2018), gelesen als IZA-Papier von 2016: junge Männer mit einheimischen Namen, nur erste Stellen. Brendler-Lindqvist et al. (2022): 120.339 Zugewanderte, 2006 beschäftigt; Überqualifizierte waren wegen der untersuchten Krankheiten öfter im Krankenhaus als Akademiker in passenden Stellen, ein Zusammenhang ohne Daten zum Lebensstil. Interviews: Nr. 65."),
      source: ["overq-verhaest-2018", "overq-brendler-2022", "overq-debus-2023", "overq-eurostat-2026"],
    },
    {
      id: "tool", tool: "/tools/skills-matrix/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The card for", "Karta për një", "Die Karte für"), x("an unused skill", "aftësi të papërdorur", "ungenutztes Können")],
      lead: x(
        "Skills Matrix shows who in a team can do which task, on five levels from not trained to can train, and where too few people can. It only knows the tasks you list. Fill in this card with each person, then add the tasks the team lacks and mark who could learn or teach them.",
        "Skills Matrix tregon kush në ekip di cilën detyrë, në pesë nivele nga i patrajnuar te mund të trajnojë, dhe ku janë tepër pak ata që e dinë. Njeh vetëm detyrat që i shkruan ti. Plotësoje këtë kartë me secilin, pastaj shto detyrat që i mungojnë ekipit dhe shëno kush mund t'i mësojë ose t'ua mësojë të tjerëve.",
        "Skills Matrix zeigt, wer im Team welche Aufgabe beherrscht, in fünf Stufen von nicht geschult bis kann schulen, und wo es zu wenige sind. Es kennt nur Aufgaben, die Sie eintragen. Füllen Sie diese Karte mit jeder Person aus, ergänzen Sie dann, was dem Team fehlt, und wer es lernen oder lehren könnte."),
      blocks: [
        { type: "form", items: [
          { h: x("What did you do before?", "Çfarë bëje më parë?", "Was haben Sie vorher gemacht?"), hint: x("ask everyone, not only those from abroad; an answer is voluntary", "pyet të gjithë, jo vetëm ata nga jashtë; përgjigjja është vullnetare", "alle fragen, nicht nur Zugewanderte; die Antwort ist freiwillig") },
          { h: x("What would you like to use again?", "Çfarë do të doje ta përdorje përsëri?", "Was möchten Sie wieder nutzen?"), hint: x("“nothing, I am fine” is an answer too", "“asgjë, jam mirë kështu” është gjithashtu përgjigje", "„nichts, es passt so“ ist auch eine Antwort") },
          { h: x("Where do we need it?", "Ku na duhet?", "Wo brauchen wir es?"), hint: x("one task, with the hours it takes", "një detyrë, me orët që kërkon", "eine Aufgabe mit den nötigen Stunden") },
          { h: x("What stands in the way?", "Çfarë pengon?", "Was steht im Weg?"), hint: x("language, a certificate, the rota, or us", "gjuha, një dëshmi, turnet, apo ne", "Sprache, Zeugnis, Dienstplan oder wir selbst") },
          { h: x("What does it pay?", "Si paguhet?", "Wie wird es bezahlt?"), hint: x("a harder task for the same pay is no recognition", "detyrë më e vështirë me të njëjtën pagë s'është mirënjohje", "Schwereres zum selben Lohn ist keine Anerkennung") },
          { h: x("The next step and its date", "Hapi tjetër dhe data", "Nächster Schritt mit Datum"), hint: x("who does it, and when we talk again", "kush e bën, dhe kur flasim përsëri", "wer ihn macht und wann wir wieder sprechen") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal and has not been tested. Debus et al. (2023) advise regular talks to see whether people feel overqualified, more autonomy and ways to develop; they did not test this advice. Promise only what you can keep: a talk without a next step may disappoint more than none.",
        "Karta është propozim i redaksisë dhe nuk është provuar. Debus et al. (2023) këshillojnë biseda të rregullta për të parë nëse njerëzit ndihen të mbikualifikuar, më shumë autonomi dhe rrugë zhvillimi; këtë këshillë nuk e testuan. Premto vetëm çfarë mban dot: një bisedë pa hap tjetër mund të zhgënjejë më shumë se asnjë.",
        "Die Karte ist ein Vorschlag der Redaktion und nicht geprüft. Debus et al. (2023) raten zu regelmäßigen Gesprächen, ob sich jemand überqualifiziert fühlt, zu mehr Autonomie und Entwicklungswegen; geprüft haben sie den Rat nicht. Versprechen Sie nur, was Sie halten: Ein Gespräch ohne nächsten Schritt kann mehr enttäuschen als keines."),
      source: ["overq-debus-2023"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
