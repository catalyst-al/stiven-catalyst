// Management Review, No. 112: The Hawthorne effect, when measuring changes what is measured. What the lighting data
// from Hawthorne really show, what a systematic review finds, an auditor in a hospital hallway, and how to design a
// check around it. Block: KPIs. Facts and their sources: docs/revista/management-review-nr-112.md. Levitt & List
// (2009, NBER Working Paper 15016), McCambridge, Witton & Elbourne (2014, J Clin Epidemiol, PMC full text) and Srigley,
// Furness, Baker & Gardam (2014, BMJ Quality & Safety, PMC full text) were read in full; the measure page also uses
// Bloom et al. (2013, QJE), read in full for No. 111. The journal version of Levitt & List (AEJ: Applied 2011) did not
// open and is not used; its tables did not survive text extraction, so only figures stated in the prose are used. The
// observational pooled estimate of McCambridge et al. (OR 1.29, 95% CI 1.06–1.30) is not used: its interval does not
// contain it. Monitoring is No. 71, Goodhart's law No. 43, Gemba No. 40, regression to the mean No. 82, pilots No. 69,
// the KPI trap Volume 6 of the treatise: not repeated.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
// "+10%" in English and Albanian, "+10 %" in German.
const pcs = (s) => x(`${s}%`, `${s}%`, `${s} %`);

export default {
  number: 112,
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The Hawthorne effect:", "Efekti Hawthorne:", "Der Hawthorne-Effekt:"), x("when measuring changes the measured", "kur matja ndryshon atë që mat", "wenn Messen das Gemessene ändert")],
  sub: x(
    "The lights at Hawthorne and the data found decades later, what nineteen studies say about being watched, an auditor in a hospital hallway, a design that keeps the effect apart, and a walk that counts what it changes.",
    "Dritat në Hawthorne dhe të dhënat e gjetura dekada më vonë, çfarë thonë nëntëmbëdhjetë studime për të qenit i vëzhguar, një auditor në korridorin e spitalit, një plan që e mban efektin mënjanë, dhe një vizitë që numëron atë që ndryshon vetë.",
    "Das Licht in Hawthorne und die Jahrzehnte später gefundenen Daten, was neunzehn Studien über das Beobachtetwerden sagen, eine Prüferin im Klinikflur, ein Aufbau, der den Effekt trennt, und ein Rundgang, der mitzählt, was er selbst verändert."),
  seo: x(
    "The Hawthorne effect: what the Hawthorne lighting data really show, a review of 19 studies, auditors in a hospital, and how to design a check around it.",
    "Efekti Hawthorne: çfarë tregojnë vërtet të dhënat e dritave, një rishikim i 19 studimeve, auditorët në spital dhe si ndërtohet një kontroll rreth tij.",
    "Der Hawthorne-Effekt: was die Lichtdaten wirklich zeigen, eine Übersicht über 19 Studien, Prüfer in der Klinik und wie man eine Kontrolle darum baut."),
  feature: x(
    "Do people work better because they are watched? The idea comes from lighting experiments in a Chicago factory in the 1920s, and for decades it rested on stories, not data. When two economists found the original records, the famous pattern was not there. Issue 112 shows what the data say, what nineteen later studies find, how hand hygiene tripled in the hallway where an auditor stood, how a good study keeps the effect apart, and ends with a walk that counts its own effect.",
    "A punojnë njerëzit më mirë sepse po i vëzhgojnë? Ideja vjen nga eksperimentet me dritën në një fabrikë të Çikagos në vitet 1920, dhe për dekada u mbështet te tregimet, jo te të dhënat. Kur dy ekonomistë gjetën regjistrat origjinalë, modeli i famshëm nuk ishte aty. Numri 112 tregon çfarë thonë të dhënat, çfarë gjejnë nëntëmbëdhjetë studime të mëvonshme, si u trefishua larja e duarve në korridorin ku qëndronte një auditor, si e mban një studim i mirë efektin mënjanë, dhe mbyllet me një vizitë që numëron efektin e vet.",
    "Arbeiten Menschen besser, weil man ihnen zusieht? Die Idee stammt aus Lichtversuchen in einer Fabrik bei Chicago in den 1920er-Jahren und ruhte jahrzehntelang auf Erzählungen, nicht auf Daten. Als zwei Ökonomen die Originalaufzeichnungen fanden, fehlte das berühmte Muster. Ausgabe 112 zeigt, was die Daten sagen, was neunzehn spätere Studien finden, wie sich die Händehygiene im Flur verdreifachte, in dem eine Prüferin stand, wie eine gute Studie den Effekt trennt, und endet mit einem Rundgang, der seinen eigenen Effekt mitzählt."),
  figure: { n: x("×2.5", "×2,5", "×2,5"), by: "Srigley et al., 2014", t: x(
    "hand hygiene events per dispenser in hospital hallways while an auditor was in sight, against dispensers out of the auditor's sight at the same time.",
    "ngjarje të higjienës së duarve për dozator në korridoret e spitalit kur një auditor ishte në pamje, kundrejt dozatorëve jashtë pamjes së tij në të njëjtën kohë.",
    "Händehygiene-Ereignisse je Spender in Klinikfluren, solange eine Prüferin in Sichtweite war, gegenüber Spendern außer Sicht zur selben Zeit.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The lights at Hawthorne", "Dritat në Hawthorne", "Das Licht in Hawthorne") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The auditor in the hallway", "Auditori në korridor", "Die Prüferin im Flur") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("A walk that counts its own effect", "Vizita që numëron efektin e vet", "Ein Rundgang, der sich mitzählt") },
  ],
  sources: ["hawthorne-levitt-list-2009", "hawthorne-mccambridge-2014", "hawthorne-srigley-2014", "mgmt-bloom-2013"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Every check on the floor changes the floor a little while it lasts. If the numbers we read were made while someone watched, they tell us about the watching as much as about the work. This issue is about how big that effect is, where it shows, and how to measure around it.",
        "Çdo kontroll në vend e ndryshon pak vendin sa zgjat. Nëse shifrat që lexojmë u bënë ndërsa dikush shikonte, ato flasin për shikimin po aq sa për punën. Ky numër flet për sa i madh është ky efekt, ku shfaqet, dhe si matet duke e mbajtur parasysh.",
        "Jede Kontrolle vor Ort verändert den Ort ein wenig, solange sie dauert. Entstanden die Zahlen, während jemand zusah, sagen sie so viel über das Zusehen wie über die Arbeit. Diese Ausgabe handelt davon, wie groß dieser Effekt ist, wo er sich zeigt und wie man um ihn herum misst."),
      body: x(
        "The famous lighting experiments, read again from the original records, show little. Nineteen later studies find effects in most cases, but of very different kinds and mostly short-lived. In one hospital, hand hygiene in hallways tripled while an auditor was in sight and did not change in patient rooms. A good design keeps the effect apart, and a walk can count its own effect.",
        "Eksperimentet e famshme me dritën, të lexuara sërish nga regjistrat origjinalë, tregojnë pak. Nëntëmbëdhjetë studime të mëvonshme gjejnë efekte në shumicën e rasteve, por të llojeve shumë të ndryshme dhe kryesisht jetëshkurtra. Në një spital, larja e duarve në korridore u trefishua kur një auditor ishte në pamje, dhe nuk ndryshoi në dhomat e pacientëve. Një plan i mirë e mban efektin mënjanë, dhe një vizitë mund ta numërojë efektin e vet.",
        "Die berühmten Lichtversuche, neu gelesen aus den Originalaufzeichnungen, zeigen wenig. Neunzehn spätere Studien finden in den meisten Fällen Effekte, aber sehr unterschiedlicher Art und meist kurzlebig. In einer Klinik verdreifachte sich die Händehygiene im Flur, solange eine Prüferin in Sicht war, in den Patientenzimmern nicht. Ein guter Aufbau trennt den Effekt, und ein Rundgang kann seinen eigenen Effekt mitzählen."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The lights", "Dritat", "Das Licht"), x("at Hawthorne", "në Hawthorne", "in Hawthorne")],
      lead: x(
        "From 1924, Western Electric's Hawthorne Works near Chicago, a plant of about 35,000 people, let researchers change the lighting for women who assembled relays and wound coils. The story that output rose whatever was done to the lights, because the workers were being studied, became the Hawthorne effect.",
        "Nga viti 1924, fabrika Hawthorne e Western Electric pranë Çikagos, me rreth 35.000 punonjës, i la studiuesit të ndryshonin dritën për gratë që montonin rele dhe mbështillnin bobina. Tregimi se prodhimi rritej çfarëdo që t'u bëhej dritave, sepse punëtoret po studioheshin, u bë efekti Hawthorne.",
        "Ab 1924 ließ das Hawthorne-Werk von Western Electric bei Chicago, ein Betrieb mit rund 35.000 Beschäftigten, Forscher das Licht für Frauen verändern, die Relais montierten und Spulen wickelten. Die Erzählung, dass der Ausstoß stieg, was immer man am Licht änderte, weil die Arbeiterinnen untersucht wurden, wurde zum Hawthorne-Effekt."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pcs("+10"), t: x("output at its peak in the first year, against the level before the experiments", "prodhimi në kulm në vitin e parë, kundrejt nivelit para eksperimenteve", "Ausstoß am Höhepunkt im ersten Jahr gegenüber dem Stand vor den Versuchen") },
          { n: pcs("+1.4"), t: x("output per worker a year in the plant as a whole in the same period", "prodhimi për punëtor në vit në gjithë fabrikën në të njëjtën periudhë", "Ausstoß je Beschäftigtem pro Jahr im ganzen Werk im selben Zeitraum") },
        ] },
        { type: "p", text: x(
          "The light was moved between 4 and 36 foot-candles, and in the last round it went down to 1.4 for a single day. The data were thought lost. Steven Levitt and John List found them in two archives, in Milwaukee and in Boston, and coded them from the original graphs. Read alone, the first year looks like the legend.",
          "Drita lëvizi nga 4 deri në 36 foot-candle, dhe në raundin e fundit zbriti deri në 1,4 për një ditë të vetme. Të dhënat mendohej se kishin humbur. Steven Levitt dhe John List i gjetën në dy arkiva, në Milwaukee dhe në Boston, dhe i nxorën nga grafikët origjinalë. I lexuar më vete, viti i parë duket si legjenda.",
          "Das Licht wurde zwischen 4 und 36 Footcandle verändert, in der letzten Runde fiel es für einen einzigen Tag auf 1,4. Die Daten galten als verloren. Steven Levitt und John List fanden sie in zwei Archiven, in Milwaukee und Boston, und übertrugen sie aus den Originalgrafiken. Für sich gelesen, sieht das erste Jahr aus wie die Legende.") },
        { type: "callout", reading: true, text: x(
          "For decades a lesson about measurement rested on data nobody had measured again.",
          "Për dekada, një mësim për matjen u mbështet te të dhëna që askush nuk i kishte matur sërish.",
          "Jahrzehntelang ruhte eine Lehre über das Messen auf Daten, die niemand nachgemessen hatte.") },
      ],
      note: x(
        "Levitt & List (2009), NBER Working Paper 15016; figures read from their text, the plant figure from the company's annual reports of the 1920s. A foot-candle is about 11 lux. The workers were told at the start of each new period; changes were made on Mondays.",
        "Levitt & List (2009), NBER Working Paper 15016; shifrat nga teksti i tyre, shifra e fabrikës nga raportet vjetore të kompanisë të viteve 1920. Një foot-candle është rreth 11 luks. Punëtoret njoftoheshin në nisje të çdo periudhe të re; ndryshimet bëheshin të hënën.",
        "Levitt & List (2009), NBER Working Paper 15016; Zahlen aus ihrem Text, die Werkszahl aus den Jahresberichten der Firma aus den 1920er-Jahren. Ein Footcandle sind etwa 11 Lux. Die Arbeiterinnen wurden zu Beginn jeder neuen Periode informiert; geändert wurde montags."),
      source: ["hawthorne-levitt-list-2009"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("What the data", "Çfarë tregojnë", "Was die Daten"), x("really show", "vërtet të dhënat", "wirklich zeigen")],
      lead: x(
        "In the second year, output in the room with the experiments peaked about 20% above the old level, but a room without experiments rose too. In summer, output fell in all three rooms, as it had the summer before: a season, not the end of an experiment.",
        "Në vitin e dytë, prodhimi në dhomën me eksperimente arriti kulmin rreth 20% mbi nivelin e vjetër, por u rrit edhe një dhomë pa eksperimente. Në verë, prodhimi ra në të tria dhomat, siç kishte rënë verën e kaluar: një stinë, jo fundi i një eksperimenti.",
        "Im zweiten Jahr lag der Ausstoß im Raum mit den Versuchen am Höhepunkt rund 20 % über dem alten Stand, doch auch ein Raum ohne Versuche legte zu. Im Sommer fiel der Ausstoß in allen drei Räumen, wie schon im Sommer davor: eine Jahreszeit, nicht das Ende eines Versuchs."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("3–4%", "3–4%", "3–4 %"), t: x("higher output while experiments ran; gone once room-by-month differences are controlled for", "prodhim më i lartë ndërsa zgjatnin eksperimentet; zhduket kur kontrollohen dallimet sipas dhomës dhe muajit", "mehr Ausstoß während der Versuche; verschwindet, wenn Unterschiede nach Raum und Monat berücksichtigt werden") },
          { n: x("< 1%", "< 1%", "< 1 %"), t: x("more output for one standard deviation more artificial light", "prodhim më shumë për një devijim standard më shumë dritë artificiale", "mehr Ausstoß bei einer Standardabweichung mehr Kunstlicht") },
        ] },
        { type: "p", text: x(
          "Output rose sharply on the Mondays when the light was changed, but it rose the same way on Mondays without any change: Saturday output was low and Monday below other weekdays. The authors call the remarkable patterns of the old accounts entirely fictional, and find only hints of a subtler effect.",
          "Prodhimi rritej fort të hënave kur ndryshohej drita, por rritej njësoj edhe të hënave pa asnjë ndryshim: prodhimi i së shtunës ishte i ulët dhe i së hënës nën ditët e tjera. Autorët i quajnë krejtësisht të sajuara modelet e jashtëzakonshme të tregimeve të vjetra, dhe gjejnë vetëm shenja të një efekti më të hollë.",
          "Der Ausstoß stieg an Montagen mit Lichtwechsel stark, aber genauso an Montagen ohne jede Änderung: Samstags war er niedrig, montags unter den anderen Werktagen. Die Autoren nennen die bemerkenswerten Muster der alten Berichte „entirely fictional“ und finden nur Hinweise auf einen feineren Effekt.") },
        { type: "callout", reading: true, text: x(
          "Before crediting the watching, look at the calendar: the day of the week and the season.",
          "Para se t'ia vesh meritën shikimit, shiko kalendarin: ditën e javës dhe stinën.",
          "Bevor man es dem Zusehen zuschreibt, auf den Kalender schauen: Wochentag und Jahreszeit.") },
      ],
      note: x(
        "Levitt & List (2009). The 3–4% rests mainly on the one room that went on with experiments after the others stopped. Artificial light raised output a little, natural light did not, which the authors call circumstantial support for a subtle effect. Regression to the mean is in No. 82.",
        "Levitt & List (2009). 3–4% mbështetet kryesisht te dhoma e vetme që vazhdoi eksperimentet pasi të tjerat ndaluan. Drita artificiale e rriti pak prodhimin, drita natyrore jo, gjë që autorët e quajnë mbështetje rrethanore për një efekt të hollë. Kthimi te mesatarja është te Nr. 82.",
        "Levitt & List (2009). Die 3–4 % beruhen vor allem auf dem einen Raum, der nach den anderen weiter experimentierte. Kunstlicht hob den Ausstoß ein wenig, Tageslicht nicht, was die Autoren als Indiz für einen feinen Effekt werten. Regression zur Mitte steht in Nr. 82."),
      source: ["hawthorne-levitt-list-2009"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("No single", "Jo një efekt", "Kein einzelner"), x("Hawthorne effect", "i vetëm Hawthorne", "Hawthorne-Effekt")],
      lead: x(
        "Jim McCambridge and two colleagues reviewed 19 studies built to test the effect, almost all in health care, up to 2012. Twelve found at least some effect, but the studies measured very different things, so the size of the effect cannot be stated with confidence.",
        "Jim McCambridge dhe dy kolegë rishikuan 19 studime të ndërtuara për ta provuar efektin, pothuajse të gjitha në shëndetësi, deri më 2012. Dymbëdhjetë gjetën të paktën njëfarë efekti, por studimet matnin gjëra shumë të ndryshme, ndaj madhësia e efektit nuk mund të thuhet me siguri.",
        "Jim McCambridge und zwei Kollegen prüften 19 Studien, die den Effekt testen sollten, fast alle aus dem Gesundheitswesen, bis 2012. Zwölf fanden zumindest einen gewissen Effekt, doch die Studien maßen sehr Verschiedenes, daher lässt sich die Größe des Effekts nicht sicher angeben."),
      blocks: [
        { type: "cards", cols: 3, items: [
          { h: x("Being asked", "Të pyeturit", "Befragt werden"), p: x("Answering questions about a behaviour can change it a little.", "T'u përgjigjesh pyetjeve për një sjellje mund ta ndryshojë pak atë.", "Fragen zu einem Verhalten zu beantworten, kann es leicht verändern.") },
          { h: x("Being watched", "Të vëzhguarit", "Beobachtet werden"), p: x("Someone in the room, or known to be coming, showed the largest effects.", "Dikush në dhomë, ose që dihet se vjen, dha efektet më të mëdha.", "Jemand im Raum oder angekündigt zeigte die größten Effekte.") },
          { h: x("Being in a study", "Të qenit në studim", "Teil einer Studie"), p: x("Knowing you are part of research can shift what you do.", "Të dish se je pjesë e një kërkimi mund ta zhvendosë atë që bën.", "Zu wissen, dass man Teil einer Studie ist, kann das Handeln verschieben.") },
        ] },
        { type: "figures", compact: true, items: [
          { n: dec("1.21"), t: x("pooled odds ratio, 8 studies of being observed (1 = no effect)", "raporti i përbashkët i shanseve, 8 studime të të vëzhguarit (1 = pa efekt)", "gepoolte Odds Ratio, 8 Studien zum Beobachtetwerden (1 = kein Effekt)") },
          { n: dec("1.07"), t: x("6 studies of answering questions; the interval just reaches 1", "6 studime të përgjigjes ndaj pyetjeve; intervali arrin deri te 1", "6 Studien zum Beantworten von Fragen; das Intervall reicht bis 1") },
        ] },
        { type: "p", text: x(
          "Where studies followed people up, effects were short-lived: only two showed one beyond six months. The authors conclude there is no single Hawthorne effect and propose speaking of research participation effects instead.",
          "Aty ku studimet i ndoqën njerëzit më vonë, efektet ishin jetëshkurtra: vetëm dy treguan efekt përtej gjashtë muajve. Autorët përfundojnë se nuk ka një efekt të vetëm Hawthorne dhe propozojnë të flitet për efekte të pjesëmarrjes në kërkim.",
          "Wo Studien nachverfolgten, waren die Effekte kurzlebig: Nur zwei zeigten einen über sechs Monate hinaus. Die Autoren folgern, es gebe keinen einzelnen Hawthorne-Effekt, und schlagen vor, von Effekten der Studienteilnahme zu sprechen.") },
      ],
      note: x(
        "McCambridge, Witton & Elbourne (2014), J Clin Epidemiol; random-effects pooling, very high heterogeneity. The three cards are the editors' grouping of the forms the review describes. Monitoring is in No. 71, Goodhart's law in No. 43.",
        "McCambridge, Witton & Elbourne (2014), J Clin Epidemiol; bashkim me efekte të rastësishme, heterogjenitet shumë i lartë. Tri kartat janë grupimi i redaksisë për format që përshkruan rishikimi. Monitorimi është te Nr. 71, ligji i Goodhart te Nr. 43.",
        "McCambridge, Witton & Elbourne (2014), J Clin Epidemiol; Random-Effects-Pooling, sehr hohe Heterogenität. Die drei Karten sind die Gruppierung der Redaktion für die Formen, die die Übersicht beschreibt. Monitoring steht in Nr. 71, Goodharts Gesetz in Nr. 43."),
      source: ["hawthorne-mccambridge-2014"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The auditor", "Auditori", "Die Prüferin"), x("in the hallway", "në korridor", "im Flur")],
      lead: x(
        "On two transplant wards of a teaching hospital in Canada, from July 2012 to March 2013, a tracking system counted every use of 405 soap and hand-rub dispensers, about 780,000 in all. Staff knew the system tracked hand hygiene; they were not told the study was about the auditors.",
        "Në dy reparte transplanti të një spitali universitar në Kanada, nga korriku 2012 deri në mars 2013, një sistem gjurmimi numëroi çdo përdorim të 405 dozatorëve me sapun dhe dezinfektues, rreth 780.000 gjithsej. Stafi e dinte se sistemi ndiqte higjienën e duarve; nuk iu tha se studimi kishte të bënte me auditorët.",
        "Auf zwei Transplantationsstationen einer kanadischen Uniklinik zählte von Juli 2012 bis März 2013 ein Ortungssystem jede Nutzung von 405 Seifen- und Desinfektionsspendern, rund 780.000 insgesamt. Das Personal wusste, dass das System die Händehygiene erfasste; dass es in der Studie um die Prüfer ging, erfuhr es nicht."),
      blocks: [
        { type: "columns", max: 4, height: 100, source: ["hawthorne-srigley-2014"],
          label: x("Median hand hygiene events per dispenser per hour, hallways (2014)", "Mediana e ngjarjeve të higjienës së duarve për dozator në orë, korridore (2014)", "Median der Händehygiene-Ereignisse je Spender und Stunde, Flure (2014)"),
          items: [
            { k: x("Auditor in sight", "Auditori në pamje", "Prüferin in Sicht"), v: 3.75, n: dec("3.75"), alert: true },
            { k: x("Out of sight, same time", "Jashtë pamjes, po atë kohë", "Außer Sicht, gleiche Zeit"), v: 1.48, n: dec("1.48") },
            { k: x("Same place, week before", "I njëjti vend, java para", "Gleicher Ort, Woche davor"), v: 1.07, n: dec("1.07") },
            { k: x("1–5 min before arrival", "1–5 min para mbërritjes", "1–5 Min. vor Ankunft"), v: 1.5, n: dec("1.50") },
          ] },
        { type: "p", text: x(
          "The rate was about three times higher where the auditor could be seen, and it rose only once the auditor arrived. Inside patient rooms, where the auditor could not see, nothing changed. The audits were meant to estimate how often staff clean their hands; they mostly measured the hallway in front of the auditor.",
          "Shkalla ishte rreth tri herë më e lartë aty ku auditori mund të shihej, dhe u rrit vetëm pasi mbërriti auditori. Brenda dhomave të pacientëve, ku auditori nuk shihte, nuk ndryshoi asgjë. Auditimet synonin të vlerësonin sa shpesh stafi i pastron duart; kryesisht matën korridorin përpara auditorit.",
          "Die Rate lag dort etwa dreimal höher, wo die Prüferin zu sehen war, und stieg erst mit ihrer Ankunft. In den Patientenzimmern, die sie nicht einsehen konnte, änderte sich nichts. Die Audits sollten schätzen, wie oft das Personal die Hände reinigt; gemessen haben sie vor allem den Flur vor der Prüferin.") },
        { type: "callout", reading: true, text: x(
          "An audit that can be seen measures the place where it stands.",
          "Një auditim që shihet mat vendin ku qëndron.",
          "Ein Audit, das man sieht, misst den Ort, an dem es steht.") },
      ],
      note: x(
        "Srigley et al. (2014), BMJ Quality & Safety; one hospital, 12 audits. The system counts uses, not whether a use came at the right moment, so it cannot give a compliance rate. Some authors reported ties to makers of the system and of the soap.",
        "Srigley et al. (2014), BMJ Quality & Safety; një spital, 12 auditime. Sistemi numëron përdorimet, jo nëse një përdorim erdhi në momentin e duhur, ndaj nuk jep dot një shkallë përputhshmërie. Disa autorë deklaruan lidhje me prodhuesit e sistemit dhe të sapunit.",
        "Srigley et al. (2014), BMJ Quality & Safety; eine Klinik, 12 Audits. Das System zählt Nutzungen, nicht, ob eine Nutzung im richtigen Moment kam, eine Compliance-Rate liefert es daher nicht. Einige Autoren gaben Verbindungen zu Herstellern des Systems und der Seife an."),
      source: ["hawthorne-srigley-2014"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("A design that keeps", "Një plan që e mban", "Ein Aufbau, der den"), x("the effect apart", "efektin mënjanë", "Effekt trennt")],
      lead: x(
        "The effect cannot be switched off, but a design can stop it from passing as a result. The textile experiment of No. 111 did it with a control group that also had consultants on site, and neither group was told that the other existed. The hospital study did it with a count that ran all the time.",
        "Efekti nuk mund të fiket, por një plan mund ta ndalojë të kalojë si rezultat. Eksperimenti i tekstilit te Nr. 111 e bëri me një grup kontrolli që kishte gjithashtu konsulentë në vend, dhe asnjërit grup nuk iu tha se ekzistonte tjetri. Studimi i spitalit e bëri me një numërim që punonte gjithë kohën.",
        "Abschalten lässt sich der Effekt nicht, aber ein Aufbau kann verhindern, dass er als Ergebnis durchgeht. Das Textilexperiment aus Nr. 111 tat es mit einer Kontrollgruppe, die ebenfalls Berater vor Ort hatte, und keiner Gruppe wurde gesagt, dass es die andere gab. Die Klinikstudie tat es mit einer Zählung, die ständig lief."),
      blocks: [
        { type: "steps", items: [
          { h: x("A comparison that is also watched", "Një krahasim që vëzhgohet edhe ai", "Ein Vergleich, der auch beobachtet wird"), p: x("the same attention on both sides; only the change differs", "e njëjta vëmendje në të dy anët; ndryshon vetëm ndryshimi", "dieselbe Aufmerksamkeit auf beiden Seiten; nur die Änderung unterscheidet sich") },
          { h: x("A count that runs anyway", "Një numërim që ecën gjithsesi", "Eine Zählung, die ohnehin läuft"), p: x("records made without an observer, read for the same hours", "regjistrime të bëra pa vëzhgues, të lexuara për të njëjtat orë", "Aufzeichnungen ohne Beobachter, für dieselben Stunden gelesen") },
          { h: x("The minutes before arrival", "Minutat para mbërritjes", "Die Minuten vor der Ankunft"), p: x("what happened just before the observer came is the baseline", "çfarë ndodhi pak para se të vinte vëzhguesi është pika e nisjes", "was kurz vor dem Beobachter geschah, ist die Ausgangslage") },
          { h: x("Time", "Koha", "Zeit"), p: x("a gain that lasts after the visits stop is less likely to be the watching", "një fitim që zgjat pasi ndalojnë vizitat ka më pak gjasa të jetë nga shikimi", "ein Gewinn, der nach den Besuchen bleibt, kommt eher nicht vom Zusehen") },
        ] },
        { type: "callout", reading: true, text: x(
          "The editors' rule: if the number only moves while someone is there, it measures the visit.",
          "Rregulli i redaksisë: nëse shifra lëviz vetëm kur dikush është aty, ajo mat vizitën.",
          "Die Regel der Redaktion: Bewegt sich die Zahl nur, solange jemand da ist, misst sie den Besuch.") },
      ],
      note: x(
        "Bloom et al. (2013), section V.C: the gains came slowly, appeared where the changes were made, lasted and were copied, which the authors read as against a Hawthorne effect. Srigley et al. (2014) for the minutes before arrival; McCambridge et al. (2014) on short-lived effects. Pilots are in No. 69.",
        "Bloom et al. (2013), seksioni V.C: fitimet erdhën ngadalë, u shfaqën aty ku u bënë ndryshimet, zgjatën dhe u kopjuan, gjë që autorët e lexojnë si kundër një efekti Hawthorne. Srigley et al. (2014) për minutat para mbërritjes; McCambridge et al. (2014) për efektet jetëshkurtra. Pilotet janë te Nr. 69.",
        "Bloom et al. (2013), Abschnitt V.C: Die Gewinne kamen langsam, zeigten sich, wo geändert wurde, hielten und wurden kopiert, was die Autoren gegen einen Hawthorne-Effekt werten. Srigley et al. (2014) zu den Minuten vor der Ankunft; McCambridge et al. (2014) zu kurzlebigen Effekten. Piloten stehen in Nr. 69."),
      source: ["mgmt-bloom-2013", "hawthorne-srigley-2014", "hawthorne-mccambridge-2014"],
    },
    {
      id: "tool", tool: "/tools/gemba-walk/", more: "gemba",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("A walk that counts", "Vizita që numëron", "Ein Rundgang, der"), x("its own effect", "efektin e vet", "sich mitzählt")],
      lead: x(
        "The Gemba Walk tool runs layered audits, a team lead daily, an area manager weekly, a site lead monthly, with yes, no or not applicable answers, and a waste walk. It shows compliance by week and layer and where the no answers sit. Add a few notes to each walk, so its own effect is counted too.",
        "Mjeti Gemba Walk drejton auditime me shtresa, drejtuesi i ekipit çdo ditë, menaxheri i zonës çdo javë, drejtuesi i vendit çdo muaj, me përgjigje po, jo ose nuk vlen, si dhe një vizitë për humbjet. Tregon përputhjen sipas javës dhe shtresës dhe ku janë përgjigjet jo. Shto disa shënime në çdo vizitë, që të numërohet edhe efekti i saj.",
        "Das Werkzeug Gemba Walk führt Stufen-Audits, Teamleitung täglich, Bereichsleitung wöchentlich, Standortleitung monatlich, mit Ja, Nein oder entfällt, dazu einen Verschwendungsrundgang. Es zeigt die Erfüllung nach Woche und Ebene und wo die Neins liegen. Ergänzen Sie jeden Rundgang um einige Notizen, damit sein eigener Effekt mitgezählt wird."),
      blocks: [
        { type: "form", items: [
          { h: x("Arrival", "Mbërritja", "Ankunft"), hint: x("the time you arrived; what you saw in the first minutes, noted apart", "ora kur mbërrite; çfarë pe në minutat e para, e shënuar veçmas", "Uhrzeit der Ankunft; was in den ersten Minuten zu sehen war, getrennt notiert") },
          { h: x("Traces first", "Gjurmët së pari", "Spuren zuerst"), hint: x("logs, sheets, counters made before you came", "regjistra, fleta, numërues të bërë para se të vije", "Protokolle, Blätter, Zähler von vor der Ankunft") },
          { h: x("Out of sight", "Jashtë pamjes", "Außer Sicht"), hint: x("one place you cannot see from where you stand", "një vend që nuk e sheh nga ku qëndron", "eine Stelle, die vom Standort aus nicht einsehbar ist") },
          { h: x("Unannounced", "Pa njoftim", "Unangekündigt"), hint: x("a different hour and day each time", "një orë dhe ditë tjetër çdo herë", "jedes Mal eine andere Stunde und ein anderer Tag") },
          { h: x("Last week, same hour", "Java e kaluar, e njëjta orë", "Letzte Woche, gleiche Stunde"), hint: x("the record from when nobody walked", "regjistri nga koha kur nuk ecte askush", "die Aufzeichnung aus der Zeit ohne Rundgang") },
          { h: x("Marked as observed", "E shënuar si e vëzhguar", "Als beobachtet markiert"), hint: x("the score is noted as taken with a walker present", "nota shënohet si e marrë me vëzhgues të pranishëm", "der Wert wird als mit Beobachter erhoben vermerkt") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Srigley et al. (2014) and McCambridge et al. (2014); it has not been tested. The linked essay explains why Gemba is not an inspection walk; Gemba is in No. 40, the KPI trap in Volume 6 of the treatise.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Srigley et al. (2014) dhe McCambridge et al. (2014); nuk është provuar. Eseja e lidhur shpjegon pse Gemba nuk është vizitë inspektimi; Gemba është te Nr. 40, kurthi i KPI-ve te Vëllimi 6 i traktatit.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Srigley et al. (2014) und McCambridge et al. (2014); sie ist nicht geprüft. Der verlinkte Essay erklärt, warum Gemba kein Inspektionsgang ist; Gemba steht in Nr. 40, die KPI-Falle in Band 6 des Traktats."),
      source: ["hawthorne-srigley-2014", "hawthorne-mccambridge-2014"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
