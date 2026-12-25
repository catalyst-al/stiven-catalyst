// Management Review, No. 189: Grief at work: the colleague who comes back after a loss. What people say helped and hurt,
// why there is no right date to return, and what a manager can agree with the person. Block: People. Facts and their
// sources: docs/revista/management-review-nr-189.md. Read in full: Kukla et al. (2026), PLOS One; Schoonover et al. (2023);
// Kristvik (2022); Nielsen et al. (2025), with its correction; the Acas guide on bereavement (updated 28 April 2026);
// § 616 BGB. Not used: Fujisawa et al. (2025; read), whose link between grief and lost work did not hold once depression
// was counted; Wilcox et al. (2015; closed). Someone to talk to is in No. 104, mental health in No. 75, the return after a
// long illness in No. 169, giving bad news in No. 171.
import { x, pc } from "../common.js";

const dec = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 189,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Grief", "Zia", "Trauer"), x("at work", "në punë", "im Beruf")],
  sub: x(
    "What people who lost someone say helped them at work and what hurt, why there is no right date to come back, what the law gives, and what a manager can say, ask and agree.",
    "Çfarë thonë njerëzit që humbën dikë se i ndihmoi në punë dhe çfarë i lëndoi, pse nuk ka datë të saktë për t'u kthyer, çfarë jep ligji, dhe çfarë mund të thotë, të pyesë e të bëjë marrëveshje një menaxher.",
    "Was Menschen nach einem Verlust bei der Arbeit geholfen und was sie verletzt hat, warum es kein richtiges Datum für die Rückkehr gibt, was das Gesetz gewährt und was eine Führungskraft sagen, fragen und vereinbaren kann."),
  seo: x(
    "Grief at work: what helps a colleague who comes back after a loss, what hurts, what the law gives, and a card for what you agree on the return.",
    "Zia në punë: çfarë e ndihmon kolegun që kthehet pas një humbjeje, çfarë e lëndon, çfarë jep ligji dhe një kartë për marrëveshjen e kthimit.",
    "Trauer im Beruf: was nach einem Verlust bei der Rückkehr hilft, was verletzt, was das Gesetz gewährt, und eine Karte für die Absprachen."),
  feature: x(
    "Sooner or later a colleague comes back to work after a death. The team does not know what to say, the manager looks up the days of leave, and often nobody says anything. In a German survey of 2024, 42.7% said they had rarely or never had support from their manager with serious illness, death or grief. Issue 189 collects what grieving people themselves found helpful and hurtful, shows why there is no right date to come back, and offers a card for the few things worth agreeing.",
    "Herët a vonë një koleg kthehet në punë pas një vdekjeje. Ekipi nuk di çfarë të thotë, menaxheri kërkon sa ditë leje i takojnë, dhe shpesh askush nuk thotë gjë. Në një anketë gjermane të vitit 2024, 42,7% thanë se rrallë ose kurrë nuk kishin pasur mbështetje nga menaxheri për sëmundje të rëndë, vdekje ose zi. Numri 189 mbledh çfarë u duk e dobishme dhe çfarë lënduese vetë atyre që ishin në zi, tregon pse nuk ka datë të saktë për kthimin, dhe ofron një kartë për pak gjërat që ia vlen të lihen të qarta.",
    "Früher oder später kommt jemand nach einem Todesfall zurück an die Arbeit. Das Team weiß nicht, was es sagen soll, die Führungskraft schlägt die Urlaubstage nach, und oft sagt niemand etwas. In einer deutschen Umfrage von 2024 sagten 42,7 %, sie hätten bei schwerer Krankheit, Tod oder Trauer selten oder nie Unterstützung von ihrer Führungskraft erhalten. Ausgabe 189 sammelt, was Trauernde selbst als hilfreich und als verletzend erlebten, zeigt, warum es kein richtiges Datum für die Rückkehr gibt, und bietet eine Karte für das Wenige, das sich abzusprechen lohnt."),
  figure: { n: dec("42.7"), by: "Kukla et al. (2026)", t: x(
    "Share of working people in a German survey of 2024 who said they rarely or never had support from their manager with serious illness, death or grief.",
    "Pjesa e punonjësve, në një anketë gjermane të vitit 2024, që thanë se rrallë ose kurrë nuk patën mbështetje nga menaxheri për sëmundje të rëndë, vdekje ose zi.",
    "Anteil der Erwerbstätigen in einer deutschen Umfrage von 2024, die nach eigener Angabe bei schwerer Krankheit, Tod oder Trauer selten oder nie Unterstützung von ihrer Führungskraft bekamen.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Leave is not the whole answer", "Leja nuk është gjithë përgjigjja", "Urlaub ist nicht die ganze Antwort") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Grief does not follow one course", "Zia nuk ecën në një rrugë të vetme", "Trauer hat nicht nur einen Verlauf") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The return card", "Karta e kthimit", "Die Karte für die Rückkehr") },
  ],
  sources: ["grief-kukla-2026", "grief-schoonover-2023", "grief-kristvik-2022", "grief-nielsen-2025", "grief-acas-2026", "grief-bgb-616"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Most people, says the British guide used in this issue, will lose someone close during their working life. Grief does not end with the days of leave, and whoever leads the team is often not prepared for it. In the German survey behind this issue, 702 of 1,127 people wished for more confidence in dealing with someone who is affected. Silence need not be coldness; it can also mean that nobody knows how to begin.",
        "Shumica e njerëzve, thotë udhëzuesi britanik i këtij numri, do të humbin dikë të afërt gjatë viteve të punës. Zia nuk mbaron bashkë me ditët e lejes, dhe kush e drejton ekipin shpesh nuk është i përgatitur. Në anketën gjermane që mban këtë numër, 702 nga 1.127 veta do të donin më shumë siguri kur kanë përballë dikë të prekur. Heshtja nuk është domosdo ftohtësi; mund të jetë edhe shenjë se askush nuk di si t'ia nisë.",
        "Die meisten Menschen, so der britische Leitfaden dieser Ausgabe, verlieren im Lauf ihres Arbeitslebens jemanden, der ihnen nahesteht. Trauer endet nicht mit den freien Tagen, und wer das Team führt, ist oft nicht darauf vorbereitet. In der deutschen Umfrage hinter dieser Ausgabe wünschten sich 702 von 1.127 Personen mehr Sicherheit im Umgang mit Betroffenen. Schweigen muss keine Kälte sein; vielleicht weiß nur niemand, wie man anfängt."),
      body: x(
        "This issue does not measure what grief costs a company. It asks what the people concerned say helped them. Grief is not an illness and not a performance problem, and a manager is not a therapist. What a manager can do is small and concrete: say something, ask, take work off the person for a while, and still remember it months later.",
        "Ky numër nuk mat sa i kushton zia një kompanie. Ai pyet çfarë thonë vetë njerëzit se i ndihmoi. Zia nuk është sëmundje dhe nuk është problem performance, dhe menaxheri nuk është terapist. Ajo që mund të bëjë një menaxher është e vogël dhe konkrete: të thotë diçka, të pyesë, t'ia lehtësojë punën për ca kohë, dhe ta mbajë mend edhe pas muajsh.",
        "Diese Ausgabe berechnet nicht, was Trauer ein Unternehmen kostet. Sie fragt, was den Betroffenen nach eigener Aussage geholfen hat. Trauer ist keine Krankheit und kein Leistungsproblem, und eine Führungskraft ist keine Therapeutin. Was sie tun kann, ist klein und konkret: etwas sagen, fragen, eine Zeit lang Arbeit abnehmen und auch nach Monaten noch daran denken."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Leave is not", "Leja nuk është", "Urlaub ist nicht"), x("the whole answer", "gjithë përgjigjja", "die ganze Antwort")],
      lead: x(
        "In April 2024, researchers in Cologne asked 1,127 working people in Germany about serious illness, dying, death and grief at work. 95 managers wrote down what support they could offer. They mostly named measures: leave, flexible hours, a contact person. The people affected asked, far more often, for something else.",
        "Në prill 2024, studiues në Këln pyetën 1.127 njerëz që punojnë në Gjermani për sëmundjen e rëndë, vdekjen dhe zinë në punë. 95 menaxherë shkruan çfarë mbështetjeje mund të jepnin. Përmendën kryesisht masa: leje, orar fleksibël, një person kontakti. Të prekurit kërkonin, shumë më shpesh, diçka tjetër.",
        "Im April 2024 befragte ein Team aus Köln 1.127 Erwerbstätige in Deutschland zu schwerer Krankheit, Sterben, Tod und Trauer bei der Arbeit. 95 Führungskräfte schrieben auf, was sie anbieten könnten. Sie nannten vor allem Maßnahmen: Freistellung, flexible Zeiten, Ansprechpersonen. Die Betroffenen baten weit öfter um etwas anderes."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("14", "14", "14"), t: x("mentions of consideration and understanding in the managers' answers", "përmendje të mirëkuptimit te përgjigjet e menaxherëve", "Nennungen von Rücksicht und Verständnis bei Führungskräften") },
          { n: x("361", "361", "361"), t: x("mentions of the same in the answers of the people affected", "përmendje të së njëjtës gjë te përgjigjet e të prekurve", "Nennungen desselben bei den Betroffenen") },
        ] },
        { type: "p", text: x(
          "In 64 further passages, managers saw little or nothing they could do; some called it “a private matter and unrelated to the workplace”. What had helped was plain. One person remembered a colleague: “she was just there and listened.” What had hurt was plain too: “Life goes on”, or having to be back two days after a husband's death.",
          "Në 64 pjesë të tjera të përgjigjeve, menaxherët shihnin pak ose asgjë që mund të bënin; disa e quajtën çështje private që nuk lidhet me punën. Ajo që kishte ndihmuar ishte e thjeshtë. Dikush kujtonte një kolege: thjesht ishte aty dhe dëgjonte. E thjeshtë ishte edhe ajo që kishte lënduar: „jeta vazhdon“, ose detyrimi për t'u kthyer dy ditë pas vdekjes së burrit.",
          "In 64 weiteren Textstellen sahen Führungskräfte kaum oder keine Möglichkeiten; einige nannten es Privatsache ohne Bezug zum Arbeitsplatz. Was geholfen hatte, war schlicht. Jemand erinnerte sich an eine Kollegin: Sie war einfach da und hörte zu. Schlicht war auch, was verletzt hatte: „Das Leben geht weiter“, oder zwei Tage nach dem Tod des Ehemanns zurückkommen zu müssen.") },
        { type: "callout", reading: true, text: x(
          "Leave matters: people missed it when they did not get it. But it answers how long somebody is away, not how they are received.",
          "Leja ka rëndësi: atyre që nuk e morën, u mungoi. Por ajo përgjigjet sa kohë mungon dikush, jo si pritet kur kthehet.",
          "Freistellung zählt: Wer sie nicht bekam, vermisste sie. Aber sie regelt, wie lange jemand fehlt, nicht, wie er empfangen wird.") },
      ],
      note: x(
        "The numbers count coded passages in free-text answers, not people; the two groups differ in size and were asked different questions, so read them as a direction. The survey covers serious illness as well as death and grief. Quotations from Kukla et al. (2026).",
        "Numrat tregojnë pjesë të koduara në përgjigje të lira, jo njerëz; dy grupet kanë madhësi të ndryshme dhe morën pyetje të ndryshme, prandaj lexoji si drejtim. Anketa përfshin sëmundjen e rëndë krahas vdekjes dhe zisë. Thëniet janë nga Kukla et al. (2026), të përkthyera.",
        "Gezählt sind codierte Textstellen in freien Antworten, nicht Personen; die Gruppen sind verschieden groß und bekamen verschiedene Fragen, also nur als Richtung lesen. Die Umfrage umfasst neben Tod und Trauer auch schwere Krankheit. Zitate aus Kukla et al. (2026), übersetzt."),
      source: ["grief-kukla-2026"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Colleagues more often", "Kolegët më shpesh", "Kollegen öfter"), x("than the boss", "se shefi", "als Vorgesetzte")],
      lead: x(
        "Of the people in the survey who answered the question, 63.1% had been through serious illness, dying, death or grief in the last five years. How often did people have support at work? Colleagues did better than managers, and neither did well.",
        "Nga ata që iu përgjigjën pyetjes, 63,1% kishin kaluar sëmundje të rëndë, vdekje ose zi në pesë vitet e fundit. Sa shpesh pati mbështetje në punë? Kolegët ia dolën më mirë se menaxherët, dhe asnjëra palë jo mirë.",
        "Von denen, die die Frage beantworteten, hatten 63,1 % in den letzten fünf Jahren schwere Krankheit, Sterben, Tod oder Trauer erlebt. Wie oft gab es Unterstützung? Kolleginnen und Kollegen schnitten besser ab als Führungskräfte, gut schnitt niemand ab."),
      blocks: [
        { type: "pairs", from: x("From the manager", "Nga menaxheri", "Von der Führungskraft"), to: x("From colleagues", "Nga kolegët", "Vom Kollegium"), max: 100, source: ["grief-kukla-2026"],
          label: x("How often people had support at work, % of answers, Germany, 2024", "Sa shpesh patën mbështetje në punë, % e përgjigjeve, Gjermani, 2024", "Wie oft es bei der Arbeit Unterstützung gab, % der Antworten, Deutschland, 2024"),
          rows: [
            { k: x("Often or very often", "Shpesh ose shumë shpesh", "Oft oder sehr oft"), a: 28.6, an: dec("28.6"), b: 40.4, bn: dec("40.4") },
            { k: x("Rarely", "Rrallë", "Selten"), a: 23.4, an: dec("23.4"), b: 15.7, bn: dec("15.7") },
            { k: x("Never", "Kurrë", "Nie"), a: 19.3, an: dec("19.3"), b: 11.2, bn: dec("11.2") },
          ] },
        { type: "p", text: x(
          "Of those affected, 26.8% could not do their work as usual, 39.0% only partly, and 34.2% could. 44.6% of respondents had tried to suppress their emotions at work. And 74.7% said their workplace had no initiative of any kind for such times.",
          "Nga të prekurit, 26,8% nuk e bënin dot punën si zakonisht, 39,0% vetëm pjesërisht, dhe 34,2% po. 44,6% e të anketuarve ishin përpjekur t'i shtypnin emocionet në punë. Dhe 74,7% thanë se vendi i tyre i punës nuk kishte asnjë nismë për kohë të tilla.",
          "Von den Betroffenen konnten 26,8 % ihre Arbeit nicht wie gewohnt leisten, 39,0 % nur zum Teil, 34,2 % schon. 44,6 % der Befragten hatten versucht, ihre Gefühle bei der Arbeit zu unterdrücken. Und 74,7 % sagten, ihr Betrieb habe keinerlei Angebot für solche Zeiten.") },
      ],
      note: x(
        "The bars show shares of answers; the paper does not say how many people answered each question. The answer “sometimes” is left out, so they do not add up to 100. People reported on themselves, through an online panel; about 7% of those invited finished, and the authors urge caution in generalising.",
        "Shiritat tregojnë pjesën e përgjigjeve; artikulli nuk thotë sa veta iu përgjigjën secilës pyetje. Përgjigjja „ndonjëherë“ nuk është treguar, prandaj nuk bëjnë 100. Njerëzit raportuan për veten, përmes një paneli në internet; rreth 7% e të ftuarve e përfunduan, dhe autorët kërkojnë kujdes me përgjithësimin.",
        "Die Balken zeigen Anteile der Antworten; wie viele je Frage antworteten, nennt der Artikel nicht. Die Antwort „manchmal“ fehlt, daher ergeben sie nicht 100. Selbstauskünfte aus einem Online-Panel; etwa 7 % der Eingeladenen füllten den Bogen zu Ende aus, und die Autoren mahnen beim Verallgemeinern zur Vorsicht."),
      source: ["grief-kukla-2026"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("What to say,", "Çfarë të thuash,", "Was man sagt"), x("and when", "dhe kur", "und wann")],
      lead: x(
        "Acas, the British public body for working life, has a guide for these weeks. It asks for no special gift, only for the right question at the right time. The first one is not when the person will be back.",
        "Acas, enti publik britanik për marrëdhëniet e punës, ka një udhëzues për këto javë. Ai nuk kërkon ndonjë dhunti, vetëm pyetjen e duhur në kohën e duhur. E para nuk është kur do të kthehet njeriu.",
        "Acas, die britische öffentliche Stelle für Arbeitsbeziehungen, hat einen Leitfaden für diese Wochen. Er verlangt keine besondere Gabe, nur die richtige Frage zur richtigen Zeit. Die erste lautet nicht, wann jemand zurückkommt."),
      blocks: [
        { type: "timeline", items: [
          { k: x("The news", "Lajmi", "Die Nachricht"), t: x("say you are sorry; work comes second", "thuaj ngushëllimet; puna vjen e dyta", "Beileid sagen; die Arbeit kommt an zweiter Stelle") },
          { k: x("First days", "Ditët e para", "Erste Tage"), t: x("ask how to keep in touch, and whom to tell", "pyet si të mbani lidhje dhe kujt t'i thuhet", "fragen, wie Sie Kontakt halten und wer es wissen darf") },
          { k: x("Later", "Më vonë", "Später"), t: x("a gradual return, or other duties for a while", "kthim gradual, ose detyra të tjera për ca kohë", "schrittweise Rückkehr oder eine Zeit lang andere Aufgaben") },
          { k: x("Day one back", "Dita e kthimit", "Erster Tag"), t: x("planned together: who meets them, what they do", "e planifikuar bashkë: kush e pret, çfarë bën", "gemeinsam geplant: wer empfängt, was ansteht") },
          { k: x("The team", "Ekipi", "Das Team"), t: x("told whether the person wants to talk about it", "di nëse njeriu do të flasë për këtë", "weiß, ob die Person darüber sprechen möchte") },
          { k: x("Months on", "Pas muajsh", "Monate danach"), t: x("ask again, above all near the anniversary", "pyet përsëri, sidomos afër përvjetorit", "wieder fragen, vor allem um den Jahrestag") },
        ] },
        { type: "callout", reading: true, text: x(
          "If you don't know what to say, say that. “I am so sorry. I don't know what to say, but I am here” is enough.",
          "Nëse nuk di çfarë të thuash, thuaje këtë. „Më vjen shumë keq. Nuk di çfarë të them, por jam këtu“ mjafton.",
          "Wenn Sie nicht wissen, was Sie sagen sollen, sagen Sie das. „Es tut mir sehr leid. Mir fehlen die Worte, aber ich bin da“ genügt.") },
      ],
      note: x(
        "After Acas, “Time off work for bereavement” (28 April 2026), shortened by the editors; who receives the person on day one is our example. Acas calls grief a natural response to death and not a mental health problem, though such problems can follow; for those see No. 75, and No. 104 on whom to turn to.",
        "Sipas Acas, „Time off work for bereavement“ (28 prill 2026), shkurtuar nga redaksia; kush e pret njeriun ditën e parë është shembulli ynë. Acas e quan zinë përgjigje të natyrshme ndaj vdekjes, jo problem të shëndetit mendor, ndonëse probleme të tilla mund të vijnë; për to shih Nr. 75, dhe Nr. 104 se kujt t'i drejtohesh.",
        "Nach Acas, „Time off work for bereavement“ (28. April 2026), von der Redaktion gekürzt; wer am ersten Tag empfängt, ist unser Beispiel. Acas nennt Trauer eine natürliche Reaktion auf den Tod und kein psychisches Problem, auch wenn solche folgen können; dazu Nr. 75, und Nr. 104 zu Ansprechpersonen."),
      source: ["grief-acas-2026"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("There is no", "Nuk ka një", "Es gibt nicht"), x("one course", "rrugë të vetme", "den einen Verlauf")],
      lead: x(
        "In Denmark, 1,735 relatives of terminally ill patients described their grief three times: before the death, six months after it and three years after it. Five different courses appeared. Most people carried low or easing symptoms. A small group still carried heavy ones three years later.",
        "Në Danimarkë, 1.735 të afërm të pacientëve në fund të jetës e përshkruan zinë e tyre tri herë: para vdekjes, gjashtë muaj pas saj dhe tri vjet pas saj. Dolën pesë rrugë të ndryshme. Shumica kishin simptoma të ulëta ose që zbuteshin. Një grup i vogël i kishte ende të rënda pas tri vjetësh.",
        "In Dänemark beschrieben 1.735 Angehörige todkranker Menschen ihre Trauer dreimal: vor dem Tod, sechs Monate und drei Jahre danach. Fünf Verläufe zeigten sich. Die meisten hatten geringe oder nachlassende Symptome. Eine kleine Gruppe trug auch nach drei Jahren noch schwer daran."),
      blocks: [
        { type: "hbars", max: 800, source: ["grief-nielsen-2025"],
          label: x("Relatives by course of grief symptoms, number of 1,735, Denmark", "Të afërmit sipas rrugës së simptomave të zisë, numri nga 1.735, Danimarkë", "Angehörige nach Verlauf der Trauersymptome, Anzahl von 1.735, Dänemark"),
          items: [
            { k: x("Low throughout", "Të ulëta gjatë gjithë kohës", "Durchgehend gering"), v: 670, n: x("670", "670", "670") },
            { k: x("Moderate, easing", "Mesatare, zbuten", "Mittel, nachlassend"), v: 526, n: x("526", "526", "526") },
            { k: x("High, easing", "Të larta, zbuten", "Hoch, nachlassend"), v: 310, n: x("310", "310", "310") },
            { k: x("Late, highest at six months", "Të vonshme, kulmi pas gjashtë muajsh", "Spät, am höchsten nach sechs Monaten"), v: 122, n: x("122", "122", "122") },
            { k: x("High throughout", "Të larta gjatë gjithë kohës", "Durchgehend hoch"), v: 107, n: x("107", "107", "107"), alert: true },
          ] },
        { type: "p", text: x(
          "For 122 people the grief was heaviest half a year on, long after the sympathy cards. The 107 with lasting heavy grief used mental health services and antidepressants more often in the following years than those with low symptoms. They had also used more care before the death, so grief alone need not explain it.",
          "Për 122 veta zia ishte më e rënda pas gjysmë viti, shumë kohë pas ngushëllimeve. 107 ata me zi të rëndë e të gjatë përdorën më shpesh, në vitet që pasuan, shërbime të shëndetit mendor dhe antidepresantë sesa ata me simptoma të ulëta. Ata kishin përdorur më shumë kujdes edhe para vdekjes, prandaj jo gjithçka shpjegohet domosdo me zinë.",
          "Bei 122 Menschen war die Trauer nach einem halben Jahr am stärksten, lange nach den Beileidskarten. Die 107 mit anhaltend schwerer Trauer nutzten in den folgenden Jahren öfter psychische Hilfen und Antidepressiva als jene mit geringen Symptomen. Sie hatten schon vor dem Todesfall mehr Behandlung gebraucht; die Trauer allein muss es also nicht erklären.") },
      ],
      note: x(
        "The bars count people, not percent; the paper's own percentages are inconsistent, its counts add up. Mean age 62, 71% women, deaths after illness only, so sudden deaths are missing. Nielsen et al. (2025), read with the correction of October 2025, which does not change these counts.",
        "Shiritat numërojnë njerëz, jo përqindje; përqindjet në artikull nuk përputhen mes tyre, numrat po. Mosha mesatare 62, 71% gra, vetëm vdekje pas sëmundjeje, pra mungojnë vdekjet e papritura. Nielsen et al. (2025), lexuar me korrigjimin e tetorit 2025, që nuk i ndryshon këta numra.",
        "Die Balken zählen Menschen, nicht Prozent; die Prozentwerte im Artikel passen nicht zusammen, die Anzahlen schon. Durchschnittsalter 62, 71 % Frauen, nur Todesfälle nach Krankheit, also keine plötzlichen. Nielsen et al. (2025) mit der Korrektur vom Oktober 2025, die diese Zahlen nicht ändert."),
      source: ["grief-nielsen-2025"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Check the workplace,", "Kontrollo punën,", "Den Betrieb prüfen,"), x("not the person", "jo njeriun", "nicht den Menschen")],
      lead: x(
        "Nobody at work should score a colleague's grief or count how long it lasts. Studies do not name a right date either: in Norway, one father chose to be back after two weeks, while others needed far longer. What can be checked is whether the workplace is ready before it happens.",
        "Askush në punë nuk duhet t'i vërë notë zisë së një kolegu ose të numërojë sa zgjat. As studimet nuk japin një datë të saktë: në Norvegji, një baba zgjodhi të kthehej pas dy javësh, ndërsa të tjerëve iu desh shumë më gjatë. Ajo që mund të kontrollohet është nëse vendi i punës është gati para se të ndodhë.",
        "Niemand im Betrieb sollte die Trauer eines Menschen benoten oder ihre Dauer zählen. Auch die Studien nennen kein richtiges Datum: In Norwegen wollte ein Vater nach zwei Wochen zurück, andere brauchten viel länger. Prüfen lässt sich, ob der Betrieb vorbereitet ist, bevor es geschieht."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Leave", "Leja", "Freistellung"), p: x("written down: how many days, for whom, paid or not", "e shkruar: sa ditë, për kë, me pagesë a jo", "schriftlich: wie viele Tage, für wen, bezahlt oder nicht") },
          { h: x("Who counts", "Kush llogaritet", "Wer zählt"), p: x("also a partner without papers, a grandparent, a close friend", "edhe partneri pa kurorë, gjyshi a gjyshja, shoku i ngushtë", "auch Lebensgefährten, Großeltern, enge Freunde") },
          { h: x("A contact", "Një person kontakti", "Ansprechperson"), p: x("one named person besides the direct manager", "një emër, përveç shefit të drejtpërdrejtë", "eine benannte Person neben der direkten Führungskraft") },
          { h: x("The return", "Kthimi", "Die Rückkehr"), p: x("fewer hours or lighter targets possible, for a set time", "më pak orë ose objektiva më të lehta, për një kohë të caktuar", "weniger Stunden oder leichtere Ziele möglich, auf Zeit") },
          { h: x("The managers", "Menaxherët", "Die Führungskräfte"), p: x("have practised this conversation once", "e kanë ushtruar një herë këtë bisedë", "haben dieses Gespräch einmal geübt") },
        ] },
        { type: "callout", text: x(
          "Germany's § 616 BGB, for people kept from work by a personal reason, keeps pay for a “relatively insignificant” time and names no number of days. In Great Britain, employees have a right to two weeks off when a child under 18 dies.",
          "§ 616 i BGB-së gjermane, për kë pengohet nga një arsye personale, e ruan pagën për një kohë „relativisht të parëndësishme“ dhe nuk thotë sa ditë. Në Britaninë e Madhe, punonjësit kanë të drejtë për dy javë pushim kur u vdes një fëmijë nën 18 vjeç.",
          "§ 616 BGB erhält bei persönlicher Verhinderung den Lohn für „eine verhältnismäßig nicht erhebliche Zeit“ und nennt keine Zahl von Tagen. In Großbritannien haben Beschäftigte Anspruch auf zwei Wochen, wenn ein Kind unter 18 stirbt.") },
      ],
      note: x(
        "The list is the editors' proposal, after Acas and Schoonover et al. (2023); it has not been tested. Kristvik (2022) spoke with parents after 25 stillbirths. Check the contract and any collective agreement as well. Other countries have their own rules. Not legal advice.",
        "Lista është propozim i redaksisë, sipas Acas dhe Schoonover et al. (2023); nuk është provuar. Kristvik (2022) foli me prindër pas 25 lindjeve të vdekura. Shiko edhe kontratën dhe marrëveshjen kolektive. Vendet e tjera kanë rregullat e veta. Nuk është këshillë ligjore.",
        "Die Liste ist ein Vorschlag der Redaktion nach Acas und Schoonover et al. (2023), nicht geprüft. Kristvik (2022) sprach mit Eltern nach 25 Totgeburten. Prüfen Sie auch Arbeits- und Tarifvertrag. Andere Länder haben eigene Regeln. Keine Rechtsberatung."),
      source: ["grief-acas-2026", "grief-schoonover-2023", "grief-kristvik-2022", "grief-bgb-616"],
    },
    {
      id: "tool", tool: "/tools/action-tracker/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The return", "Karta", "Die Karte für"), x("card", "e kthimit", "die Rückkehr")],
      lead: x(
        "Fill it in with the person, never about them. What you promise, a changed shift, a task handed over, the next talk, goes into the Action Tracker with your name and a date, so that it is kept. The loss, the reason and anything about health stay out of it.",
        "Plotësoje bashkë me njeriun, kurrë pa të. Ajo që premton, një turn i ndryshuar, një detyrë e dorëzuar, biseda tjetër, hyn te Action Tracker me emrin tënd dhe një datë, që të mbahet. Humbja, arsyeja dhe çdo gjë për shëndetin mbeten jashtë.",
        "Füllen Sie sie mit der Person aus, nie über sie. Was Sie zusagen, eine andere Schicht, eine abgegebene Aufgabe, das nächste Gespräch, kommt mit Ihrem Namen und einem Datum in den Action Tracker, damit es gehalten wird. Der Verlust, der Grund und alles zur Gesundheit bleiben draußen."),
      blocks: [
        { type: "form", items: [
          { h: x("Who may know", "Kush mund ta dijë", "Wer es wissen darf"), hint: x("what the team is told, in the person's own words", "çfarë i thuhet ekipit, me fjalët e vetë njeriut", "was das Team erfährt, in den Worten der Person") },
          { h: x("Talk about it?", "Të flitet për këtë?", "Darüber reden?"), hint: x("yes, no, or only with these people", "po, jo, ose vetëm me këta njerëz", "ja, nein oder nur mit diesen Menschen") },
          { h: x("The first day", "Dita e parë", "Der erste Tag"), hint: x("when, who is there, and a way to leave early", "kur, kush është aty, dhe si të ikë më herët po të dojë", "wann, wer da ist, und wie man früher gehen kann") },
          { h: x("Less for now", "Më pak për tani", "Vorerst weniger"), hint: x("which tasks, hours or targets, and until when", "cilat detyra, orë ose objektiva, dhe deri kur", "welche Aufgaben, Stunden oder Ziele, und bis wann") },
          { h: x("Hard moments", "Çaste të vështira", "Schwere Momente"), hint: x("customers, calls or topics to spare them", "klientë, telefonata ose tema që t'i kursehen", "Kunden, Anrufe oder Themen, die ihr erspart bleiben") },
          { h: x("The next talk", "Biseda tjetër", "Das nächste Gespräch"), hint: x("a date in two weeks, and one in six months", "një datë pas dy javësh, dhe një pas gjashtë muajsh", "ein Termin in zwei Wochen und einer in sechs Monaten") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, after Acas (2026) and what helped bereaved parents in Schoonover et al. (2023): people who listen, flexible dates and hours, colleagues who take over tasks, adjusted targets. It has not been tested. Filling it in is voluntary. After a long illness, No. 169 fits better.",
        "Karta është propozim i redaksisë, sipas Acas (2026) dhe asaj që i ndihmoi prindërit në zi te Schoonover et al. (2023): njerëz që dëgjojnë, data dhe orare fleksibël, kolegë që marrin përsipër detyra, objektiva të përshtatur. Nuk është provuar. Plotësimi është vullnetar. Pas një sëmundjeje të gjatë, më i përshtatshëm është Nr. 169.",
        "Die Karte ist ein Vorschlag der Redaktion nach Acas (2026) und dem, was trauernden Eltern bei Schoonover et al. (2023) half: Menschen, die zuhören, flexible Termine und Zeiten, Kollegen, die Aufgaben übernehmen, angepasste Ziele. Sie ist nicht geprüft; das Ausfüllen ist freiwillig. Nach langer Krankheit passt Nr. 169 besser."),
      source: ["grief-acas-2026", "grief-schoonover-2023"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
