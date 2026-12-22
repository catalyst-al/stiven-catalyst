// Management Review, No. 181: Word and deed: when the manager does not keep a promise. What a broken promise earns first
// and costs later, what it goes together with in the research, how commitment recovers week by week, how "walks the talk"
// is measured, and a promise list. Block: Role. Facts and their sources: docs/revista/management-review-nr-181.md. Read in
// full: Schweitzer, Hershey & Bradlow (2006, the authors' manuscript), Leroy et al. (2012, accepted manuscript), Solinger
// et al. (2016, the version kept by the University of Bath) and Topa et al. (2022). Not used: Simons (2002) and Simons et
// al. (2015), Zhao et al. (2007), Conway & Briner (2002): closed; the figures of Zhao et al. come from Topa et al. and
// say so. The ethical leader is in No. 78, leading by example in No. 141, passive leadership in No. 177, feedback in
// No. 19, promises to customers in treatise volume 9.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const usd = (n) => x(`$${n}`, `${n.replace(".", ",")} $`, `${n.replace(".", ",")} $`);

export default {
  number: 181,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Word", "Fjala", "Wort"), x("and deed", "dhe vepra", "und Tat")],
  sub: x(
    "When the manager does not keep a promise: what it gains at first and costs later, how long people take to come back, how word and deed are measured, and a list that keeps every promise in sight.",
    "Kur menaxheri nuk e mban premtimin: çfarë fiton në fillim dhe çfarë humb më vonë, sa kohë u duhet njerëzve për t'u kthyer, si maten fjala dhe vepra, dhe një listë që i mban premtimet para syve.",
    "Wenn die Führungskraft ein Versprechen nicht hält: was es anfangs bringt und später kostet, wie lange Menschen brauchen, um zurückzukommen, wie man Wort und Tat misst, und eine Liste, die jedes Versprechen sichtbar hält."),
  seo: x(
    "Broken promises at work: what they gain and cost, how commitment recovers in ten weeks, how word and deed are measured, and a promise list.",
    "Premtimet e pambajtura në punë: çfarë fitojnë e çfarë kushtojnë, si kthehet lidhja në dhjetë javë, si maten fjala e vepra, dhe një listë premtimesh.",
    "Gebrochene Versprechen im Betrieb: was sie bringen und kosten, wie Bindung in zehn Wochen zurückkehrt, wie man Wort und Tat misst, und eine Liste."),
  feature: x(
    "“I will look into it.” “You will have the weekend off.” “We will talk about it in January.” A manager makes such promises all day, often to end a conversation kindly. Some are forgotten by evening, though rarely by the person who heard them. Issue 181 follows a broken promise through an experiment with money, through ten weeks of commitment after the event, and through 54 nursing teams who judged whether their head nurse did what she preached. Then it offers a list: what was promised, to whom, by when, and what to say on the day it cannot be kept.",
    "„Do ta shoh.“ „Do ta kesh fundjavën pushim.“ „Flasim në janar.“ Një menaxher jep premtime të tilla gjithë ditën, shpesh për ta mbyllur një bisedë me mirësjellje. Disa harrohen deri në mbrëmje, por rrallë nga ai që i dëgjoi. Numri 181 e ndjek premtimin e pambajtur në një eksperiment me para, në dhjetë javë lidhjeje me organizatën pas ngjarjes, dhe në 54 ekipe infermierësh që gjykuan nëse kryeinfermieri bënte atë që predikonte. Pastaj jep një listë: çfarë u premtua, kujt, deri kur, dhe çfarë thuhet ditën kur nuk mbahet dot.",
    "„Ich kümmere mich darum.“ „Das Wochenende hast du frei.“ „Darüber reden wir im Januar.“ Solche Versprechen gibt eine Führungskraft den ganzen Tag, oft um ein Gespräch freundlich zu beenden. Manche sind am Abend vergessen, selten aber von der Person, die sie gehört hat. Ausgabe 181 verfolgt das gebrochene Versprechen in einem Experiment mit Geld, über zehn Wochen Bindung nach dem Ereignis und in 54 Pflegeteams, die beurteilten, ob ihre Leitung tat, was sie predigte. Dann folgt eine Liste: was, wem, bis wann, und was man sagt, wenn es nicht geht."),
  figure: { n: usd("4.65"), by: "Schweitzer, Hershey & Bradlow, 2006", t: x(
    "Projected long-term earnings per round of a partner who had made a false promise. Without the false promise, after the same bad behaviour: $7.96.",
    "Fitimi afatgjatë i parashikuar për raund i një partneri që kishte dhënë premtim të rremë. Pa premtimin e rremë, pas së njëjtës sjellje të keqe: 7,96 $.",
    "Erwarteter langfristiger Gewinn je Runde für Partner, die falsch versprochen hatten. Ohne falsches Versprechen, nach demselben schlechten Verhalten: 7,96 $.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The promise that paid, then cost", "Premtimi që solli fitim, pastaj humbje", "Das Versprechen, das erst einbrachte, dann kostete") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Ten weeks after a broken promise", "Dhjetë javë pas një premtimi të pambajtur", "Zehn Wochen nach dem gebrochenen Versprechen") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The promise list", "Lista e premtimeve", "Die Versprechensliste") },
  ],
  sources: ["word-schweitzer-2006", "word-topa-2022", "word-solinger-2016", "word-leroy-2012"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Few managers mean to break their word. The promise is made in passing, on a busy day, about something that depends on somebody else. Then the budget changes, or the week does. The manager remembers the reason; the other person remembers the sentence. That difference is worth an issue, because it is made of small things that can be written down.",
        "Pak menaxherë e kanë me qëllim ta shkelin fjalën. Premtimi jepet kalimthi, në një ditë të ngarkuar, për diçka që varet nga një tjetër. Pastaj ndryshon buxheti, ose java. Menaxherit i mbetet në mend arsyeja; tjetrit i mbetet fjalia. Ky dallim e meriton një numër, sepse përbëhet nga gjëra të vogla që mund të shkruhen.",
        "Wenige Führungskräfte brechen ihr Wort mit Absicht. Das Versprechen fällt nebenbei, an einem vollen Tag, über etwas, das von anderen abhängt. Dann ändert sich das Budget oder die Woche. Die Führungskraft erinnert sich an den Grund, die andere Person an den Satz. Dieser Unterschied ist eine Ausgabe wert, denn er besteht aus kleinen Dingen, die man aufschreiben kann."),
      body: x(
        "A false promise can work, once. In the experiment on the next page it brought more money for two rounds and less for all the rounds after. In working life many people come back after a broken promise, though not all and not at the same speed. The advice that follows is modest: promise less, write it down, and say early when it will not happen.",
        "Një premtim i rremë mund të funksionojë, një herë. Në eksperimentin e faqes tjetër solli më shumë para për dy raunde dhe më pak në të gjitha raundet e tjera. Në punë, shumë veta kthehen pas një premtimi të pambajtur, por jo të gjithë dhe jo me të njëjtën shpejtësi. Këshilla është modeste: premto më pak, shkruaje, dhe thuaje herët kur nuk do të ndodhë.",
        "Ein falsches Versprechen kann wirken, einmal. Im Experiment auf der nächsten Seite brachte es zwei Runden lang mehr Geld und danach in jeder Phase weniger. Im Arbeitsleben finden viele nach einem gebrochenen Versprechen zurück, aber nicht alle und nicht gleich schnell. Der Rat ist bescheiden: weniger versprechen, es aufschreiben und früh sagen, wenn es nicht klappt."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The promise that paid,", "Premtimi që solli fitim,", "Erst brachte es ein,"), x("then cost", "pastaj humbje", "dann kostete es")],
      lead: x(
        "In a lab, 184 people played seven rounds with an unseen partner. Each round they could keep $6 or pass it on, and it became $18 in the partner's hands. The partner, scripted by the researchers, returned nothing for two rounds, then $9 every time. Some had first received a message: pass to me and I will return $12.",
        "Në një laborator, 184 veta luajtën shtatë raunde me një partner që nuk e shihnin. Në çdo raund mund t'i mbanin 6 dollarë ose t'ia kalonin atij, dhe ata bëheshin 18. Partneri, i programuar nga studiuesit, nuk ktheu asgjë në dy raundet e para, pastaj ktheu 9 çdo herë. Disa kishin marrë më parë një mesazh: ma kalo dhe do të të kthej 12.",
        "Im Labor spielten 184 Personen sieben Runden mit einem unsichtbaren Partner. In jeder Runde konnten sie 6 Dollar behalten oder weitergeben; beim Partner wurden daraus 18. Der Partner, von den Forschern gesteuert, gab zwei Runden lang nichts zurück, danach stets 9. Einige hatten vorher eine Nachricht erhalten: Gib mir das Geld, ich gebe 12 zurück."),
      blocks: [
        { type: "pairs", from: x("No false promise", "Pa premtim të rremë", "Ohne falsches Versprechen"), to: x("False promise", "Me premtim të rremë", "Mit falschem Versprechen"), max: 15, source: ["word-schweitzer-2006"],
          label: x("The partner's average earnings per round, in dollars, by phase of the game", "Fitimi mesatar i partnerit për raund, në dollarë, sipas fazës së lojës", "Durchschnittlicher Gewinn des Partners je Runde, in Dollar, nach Spielphase"),
          rows: [
            { k: x("Rounds 1–2, nothing returned", "Raundet 1–2, nuk kthehet asgjë", "Runden 1–2, nichts zurück"), a: 8.1, an: dec("8.10"), b: 12.78, bn: dec("12.78") },
            { k: x("Rounds 3–6, half returned", "Raundet 3–6, kthehet gjysma", "Runden 3–6, die Hälfte zurück"), a: 5.1, an: dec("5.10"), b: 3.27, bn: dec("3.27"), alert: true },
            { k: x("Long term, projected", "Afatgjatë, i parashikuar", "Langfristig, Prognose"), a: 7.96, an: dec("7.96"), b: 4.65, bn: dec("4.65"), alert: true },
          ] },
        { type: "p", text: x(
          "The same bad behaviour, without a word said first, was largely forgiven once the partner played fair. After a false promise, trust never fully came back, “even when deceived participants receive a promise, an apology, and a series of trustworthy actions”.",
          "E njëjta sjellje e keqe, pa asnjë fjalë të thënë më parë, u fal në masë të madhe sapo partneri luajti ndershëm. Pas një premtimi të rremë, besimi nuk u kthye kurrë plotësisht, as me një premtim të ri, as me një ndjesë, as me një varg veprimesh të besueshme.",
          "Dasselbe schlechte Verhalten ohne vorheriges Wort wurde weitgehend verziehen, sobald der Partner fair spielte. Nach einem falschen Versprechen kehrte das Vertrauen nie ganz zurück, auch nicht mit neuem Versprechen, Entschuldigung und einer Reihe verlässlicher Taten.") },
        { type: "callout", reading: true, text: x(
          "People forgave a loss more readily than a sentence. If you are not sure, do not say it.",
          "Njerëzit e falën më lehtë një humbje sesa një fjali. Nëse nuk je i sigurt, mos e thuaj.",
          "Ein Verlust wurde eher verziehen als ein Satz. Wer nicht sicher ist, sagt ihn besser nicht.") },
      ],
      note: x(
        "Schweitzer, Hershey & Bradlow (2006), table 4, groups that got no later message. Nearly all players were 19 to 22, strangers to each other, in a game. The long-term figure is the authors' projection from their model. A manager and a team know each other; the experiment shows a mechanism, not the size of the damage at work.",
        "Schweitzer, Hershey & Bradlow (2006), tabela 4, grupet pa mesazh të mëvonshëm. Pothuajse të gjithë lojtarët ishin 19 deri 22 vjeç, të panjohur me njëri-tjetrin, në një lojë. Shifra afatgjatë është parashikim i autorëve nga modeli i tyre. Menaxheri dhe ekipi njihen; eksperimenti tregon një mekanizëm, jo madhësinë e dëmit në punë.",
        "Schweitzer, Hershey & Bradlow (2006), Tabelle 4, Gruppen ohne spätere Nachricht. Fast alle waren 19 bis 22 Jahre alt, einander fremd und in einem Spiel. Der langfristige Wert ist eine Prognose aus dem Modell der Autoren. Führungskraft und Team kennen sich; das Experiment zeigt einen Mechanismus, nicht das Ausmaß des Schadens im Betrieb."),
      source: ["word-schweitzer-2006"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Little trust,", "Pak besim,", "Wenig Vertrauen,"), x("few resignations", "pak dorëheqje", "wenige Kündigungen")],
      lead: x(
        "Researchers call it breach of the psychological contract: a person's own sense that the other side has not done what it owed or promised. A review of 2022 put eight earlier reviews side by side. Across them, breach went most closely with lower trust and lower satisfaction, and only weakly with people actually leaving.",
        "Studiuesit e quajnë shkelje të kontratës psikologjike: ndjesia e vetë personit se pala tjetër nuk ka bërë atë që i detyrohej ose kishte premtuar. Një përmbledhje e vitit 2022 vuri krah për krah tetë përmbledhje të mëparshme. Në to, shkelja shkonte më ngushtë me besim dhe kënaqësi më të ulët, dhe vetëm dobët me largimin e vërtetë.",
        "Die Forschung nennt es Bruch des psychologischen Vertrags: das eigene Empfinden, dass die andere Seite nicht getan hat, was sie schuldete oder versprach. Eine Übersicht von 2022 stellte acht frühere Übersichten nebeneinander. Dort ging der Bruch am engsten mit weniger Vertrauen und Zufriedenheit einher und nur schwach mit tatsächlichen Kündigungen."),
      blocks: [
        { type: "hbars", max: 0.7, source: ["word-topa-2022"],
          label: x("How strongly a felt breach goes with each outcome: size of the correlation, 0 to 1 (Zhao et al. 2007)", "Sa fort shkon shkelja e ndier me secilin rezultat: madhësia e korrelacionit, 0 deri 1 (Zhao et al. 2007)", "Wie eng ein empfundener Bruch mit jeder Folge einhergeht: Stärke der Korrelation, 0 bis 1 (Zhao et al. 2007)"),
          items: [
            { k: x("Less trust", "Më pak besim", "Weniger Vertrauen"), v: 0.53, n: dec("0.53"), alert: true },
            { k: x("Less job satisfaction", "Më pak kënaqësi në punë", "Weniger Zufriedenheit"), v: 0.45, n: dec("0.45") },
            { k: x("Intention to leave", "Synimi për t'u larguar", "Kündigungsabsicht"), v: 0.34, n: dec("0.34") },
            { k: x("Weaker work performance", "Punë më e dobët", "Schwächere Arbeitsleistung"), v: 0.2, n: dec("0.20") },
            { k: x("Actually leaving", "Largimi i vërtetë", "Tatsächliche Kündigung"), v: 0.05, n: dec("0.05") },
          ] },
        { type: "p", text: x(
          "The order matters more than the decimals. A broken promise goes most closely with a feeling, which no monthly report contains; resignation is the weakest signal of the five. The authors call their own conclusions still tentative, and a correlation does not say which came first.",
          "Radha ka më shumë rëndësi se shifrat pas presjes. Premtimi i pambajtur shkon më ngushtë me një ndjesi, që nuk e ka asnjë raport mujor; dorëheqja është sinjali më i dobët nga të pestë. Vetë autorët i quajnë përfundimet e tyre ende të përkohshme, dhe një korrelacion nuk tregon se cila erdhi e para.",
          "Die Reihenfolge zählt mehr als die Nachkommastellen. Ein gebrochenes Versprechen geht am engsten mit einem Gefühl einher, das in keinem Monatsbericht steht; die Kündigung ist das schwächste der fünf Signale. Die Autorinnen nennen ihre Schlüsse vorläufig, und eine Korrelation sagt nicht, was zuerst da war.") },
        { type: "callout", reading: true, text: x(
          "Low turnover does not prove that promises are kept. People can stay and stop believing.",
          "Pak largime nuk vërtetojnë se premtimet mbahen. Njerëzit mund të rrinë dhe të mos besojnë më.",
          "Geringe Fluktuation beweist nicht, dass Versprechen gehalten werden. Man kann bleiben und nicht mehr glauben.") },
      ],
      note: x(
        "Topa, Aranda-Carmena & De-Maria (2022), eight reviews, seven of them meta-analyses. The bars show the values of one, Zhao et al. (2007), as Topa et al. report them; we could not open the original. The first two and performance are negative correlations, drawn here by size. An association, not a cause.",
        "Topa, Aranda-Carmena & De-Maria (2022), tetë përmbledhje, shtatë prej tyre meta-analiza. Shiritat japin vlerat e njërës, Zhao et al. (2007), siç i raportojnë Topa et al.; origjinalin nuk mundëm ta hapnim. Dy të parat dhe puna janë korrelacione negative, të vizatuara këtu sipas madhësisë. Lidhje, jo shkak.",
        "Topa, Aranda-Carmena & De-Maria (2022), acht Übersichten, davon sieben Metaanalysen. Die Balken zeigen die Werte einer davon, Zhao et al. (2007), wie Topa et al. sie berichten; das Original war uns nicht zugänglich. Die ersten beiden und die Leistung sind negative Korrelationen, hier nach Stärke gezeichnet. Ein Zusammenhang, keine Ursache."),
      source: ["word-topa-2022"],
    },
    {
      id: "model", more: "what-a-timely-no-is-worth",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("The life", "Jeta", "Das Leben"), x("of a promise", "e një premtimi", "eines Versprechens")],
      lead: x(
        "A promise is not one moment but five. It is heard, noted, checked against what is possible, kept or taken back, and shown. As we see it, many are not broken on the last day. They are lost earlier, when nobody wrote them down, or when the manager saw the trouble coming and waited for a better moment to say so.",
        "Premtimi nuk është një çast, por pesë. Dëgjohet, shënohet, krahasohet me atë që është e mundur, mbahet ose tërhiqet, dhe tregohet. Siç e shohim ne, shumë nuk thyhen ditën e fundit. Humbin më herët, kur askush nuk i shkroi, ose kur menaxheri e pa problemin që po vinte dhe priti një çast më të mirë për ta thënë.",
        "Ein Versprechen ist nicht ein Moment, sondern fünf. Es wird gehört, notiert, mit dem Möglichen verglichen, gehalten oder zurückgenommen und gezeigt. Viele brechen, so sehen wir es, nicht erst am letzten Tag. Sie gehen früher verloren, wenn niemand sie aufschreibt oder wenn die Führungskraft die Schwierigkeit kommen sieht und auf einen besseren Moment wartet."),
      blocks: [
        { type: "steps", items: [
          { h: x("Heard", "Dëgjohet", "Gehört"), p: x("“I will see” can sound like yes. Ask what the other person understood.", "„Do ta shoh“ mund të tingëllojë si po. Pyet çfarë kuptoi tjetri.", "„Ich schaue mal“ kann wie Ja klingen. Fragen, was angekommen ist.") },
          { h: x("Noted", "Shënohet", "Notiert"), p: x("Same day: the words, the person, the date.", "Po atë ditë: fjalët, personi, data.", "Am selben Tag: Wortlaut, Person, Datum.") },
          { h: x("Checked", "Kontrollohet", "Geprüft"), p: x("Is it mine to give? If not, promise only the question and the day of the answer.", "A varet nga unë? Nëse jo, premto vetëm pyetjen dhe ditën e përgjigjes.", "Liegt es in meiner Hand? Wenn nicht, nur die Frage und den Tag der Antwort zusagen.") },
          { h: x("Kept or taken back", "Mbahet ose tërhiqet", "Gehalten oder zurückgenommen"), p: x("If it will not happen, say so before the date, with the reason and what comes instead.", "Nëse nuk do të ndodhë, thuaje para datës, me arsyen dhe me atë që vjen në vend të tij.", "Wenn es nicht klappt, vor dem Termin sagen, mit Grund und dem, was stattdessen kommt.") },
          { h: x("Shown", "Tregohet", "Gezeigt"), p: x("Say that it is done. A promise kept unseen still looks open.", "Thuaj që u bë. Një premtim i mbajtur pa u parë duket ende i hapur.", "Sagen, dass es erledigt ist. Unbemerkt gehalten wirkt es noch offen.") },
        ] },
        { type: "callout", reading: true, text: x(
          "“No, and here is why” costs one hard minute. “Maybe” can cost weeks, and it is paid by somebody else.",
          "„Jo, dhe ja pse“ kushton një minutë të vështirë. „Ndoshta“ mund të kushtojë javë, dhe e paguan dikush tjetër.",
          "„Nein, und zwar deshalb“ kostet eine schwere Minute. „Vielleicht“ kann Wochen kosten, und zahlen muss jemand anderes.") },
      ],
      note: x(
        "The five steps are the editors' proposal and have not been tested. Two rest on Schweitzer et al. (2006): be careful not to make promises you cannot keep, and make sure people observe your trustworthy actions. Promises to customers and the failure to repair them are in treatise volume 9.",
        "Pesë hapat janë propozim i redaksisë dhe nuk janë provuar. Dy mbështeten te Schweitzer et al. (2006): kujdes të mos japësh premtime që nuk i mban dot, dhe sigurohu që njerëzit t'i shohin veprimet e tua të besueshme. Premtimet ndaj klientëve dhe riparimi i tyre janë te vëllimi 9 i traktatit.",
        "Die fünf Schritte sind ein Vorschlag der Redaktion und nicht geprüft. Zwei stützen sich auf Schweitzer et al. (2006): keine Versprechen geben, die man nicht halten kann, und dafür sorgen, dass andere das verlässliche Handeln sehen. Versprechen an Kunden und ihre Wiedergutmachung stehen in Band 9 der Abhandlung."),
      source: ["word-schweitzer-2006"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Ten weeks", "Dhjetë javë", "Zehn Wochen"), x("afterwards", "më pas", "danach")],
      lead: x(
        "What happens in the weeks after? Solinger and colleagues followed 109 young academics in the Netherlands and Flanders who reported a broken promise by their employer. Each week they rated their commitment from 0 to 100, for up to ten weeks. The event hurt: its emotional impact averaged 71 out of 100.",
        "Çfarë ndodh në javët më pas? Solinger dhe kolegët ndoqën 109 akademikë të rinj në Holandë dhe Flandër që raportuan një premtim të pambajtur nga punëdhënësi. Çdo javë vlerësonin lidhjen e tyre me organizatën nga 0 në 100, deri në dhjetë javë. Ngjarja dhembi: ndikimi i saj emocional ishte mesatarisht 71 nga 100.",
        "Was geschieht in den Wochen danach? Solinger und Kollegen begleiteten 109 junge Akademiker in den Niederlanden und Flandern, die ein gebrochenes Versprechen ihres Arbeitgebers meldeten. Jede Woche bewerteten sie ihre Bindung von 0 bis 100, bis zu zehn Wochen lang. Das Ereignis traf: Die emotionale Wirkung lag im Mittel bei 71 von 100."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("73.2 → 72.7", "73,2 → 72,7", "73,2 → 72,7"), t: x("average commitment before the event and in weeks 8 to 10, out of 100", "lidhja mesatare para ngjarjes dhe në javët 8 deri 10, nga 100", "mittlere Bindung vor dem Ereignis und in Woche 8 bis 10, von 100") },
          { n: x("2.1 weeks", "2,1 javë", "2,1 Wochen"), t: x("the event stayed important on average; median one week, at most ten", "mbeti mesatarisht e rëndësishme ngjarja; mediana një javë, maksimumi dhjetë", "blieb das Ereignis im Mittel wichtig; Median eine Woche, höchstens zehn") },
        ] },
        { type: "p", text: x(
          "The averages hide the people. Many bounced back to where they were, some stayed lower, a few ended higher, and for some commitment collapsed within weeks. Recovery was weaker where the event hurt more, and later where further broken promises followed. It was better among people who felt supported by the organisation.",
          "Mesataret i fshehin njerëzit. Shumë u kthyen aty ku ishin, disa mbetën më poshtë, pak përfunduan më lart, dhe te disa lidhja u shemb brenda pak javësh. Kthimi ishte më i dobët ku ngjarja dhembi më shumë, dhe më i vonuar ku pasuan premtime të tjera të pambajtura. Ishte më i mirë te ata që ndiheshin të mbështetur nga organizata.",
          "Die Mittelwerte verbergen die Menschen. Viele fanden zu ihrem alten Wert zurück, manche blieben darunter, wenige landeten darüber, und bei einigen brach die Bindung binnen Wochen ein. Die Erholung war schwächer, wo das Ereignis mehr schmerzte, und langsamer, wo weitere Brüche folgten. Besser war sie bei denen, die sich von der Organisation unterstützt fühlten.") },
        { type: "p", text: x(
          "One pattern deserves a warning. The authors call it premature recovery: commitment jumps back quickly, then falls again. A person who says “it is fine” the next morning may not have finished with it.",
          "Një model meriton kujdes. Autorët e quajnë rikuperim të parakohshëm: lidhja kthehet shpejt, pastaj bie përsëri. Ai që të nesërmen thotë „s'ka gjë“ mund të mos e ketë mbyllur ende.",
          "Ein Muster verdient Vorsicht. Die Autoren nennen es verfrühte Erholung: Die Bindung springt schnell zurück und fällt dann wieder. Wer am nächsten Morgen „schon gut“ sagt, ist vielleicht noch nicht fertig damit.") },
        { type: "callout", reading: true, text: x(
          "One broken promise is often survivable. The second, while the first is still open, is another matter.",
          "Një premtim i pambajtur shpesh kapërcehet. I dyti, kur i pari është ende i hapur, është punë tjetër.",
          "Ein gebrochenes Versprechen ist oft zu verkraften. Das zweite, solange das erste noch offen ist, ist eine andere Sache.") },
      ],
      note: x(
        "Solinger, Hofmans, Bal & Jansen (2016), 775 weekly observations, 2008 to 2009; averages from table 1. Links with recovery were moderate: −.33 for emotional impact (79 people), .32 for support (61). PhD graduates at 17 universities are a select group, and everyone here had reported a breach.",
        "Solinger, Hofmans, Bal & Jansen (2016), 775 matje javore, 2008 deri 2009; mesataret nga tabela 1. Lidhjet me rikuperimin ishin të moderuara: −0,33 për ndikimin emocional (79 veta), 0,32 për mbështetjen (61). Doktorët e rinj në 17 universitete janë grup i veçantë, dhe të gjithë këtu kishin raportuar një shkelje.",
        "Solinger, Hofmans, Bal & Jansen (2016), 775 wöchentliche Messungen, 2008 bis 2009; Mittelwerte aus Tabelle 1. Die Zusammenhänge mit der Erholung waren mäßig: −0,33 für die emotionale Wirkung (79 Personen), 0,32 für die Unterstützung (61). Promovierte an 17 Universitäten sind eine besondere Gruppe, und alle hatten einen Bruch gemeldet."),
      source: ["word-solinger-2016"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Ask those", "Pyet ata", "Die fragen,"), x("who heard it", "që e dëgjuan", "die es gehört haben")],
      lead: x(
        "Whether word and deed match is judged by the person who hears the word. In 54 nursing departments of four Belgian hospitals, 580 nurses rated their head nurse on safety: does she practise the protocols she preaches, or do her words not match her deeds? Six months later the departments' treatment errors were counted.",
        "Nëse fjala dhe vepra përputhen e gjykon ai që e dëgjon fjalën. Në 54 reparte infermierie të katër spitaleve belge, 580 infermierë vlerësuan kryeinfermierin për sigurinë: a i zbaton vetë protokollet që predikon, apo fjalët nuk i përputhen me veprat? Gjashtë muaj më vonë u numëruan gabimet e trajtimit në repart.",
        "Ob Wort und Tat zusammenpassen, beurteilt, wer das Wort hört. In 54 Pflegeabteilungen von vier belgischen Kliniken bewerteten 580 Pflegekräfte ihre Leitung zur Sicherheit: Hält sie sich selbst an die Regeln, die sie predigt, oder passen Worte und Taten nicht zusammen? Sechs Monate später wurden die Behandlungsfehler der Abteilungen gezählt."),
      blocks: [
        { type: "p", text: x(
          "Where the head nurse was seen to do as she said, safety ranked higher in the team, and such teams had fewer reported errors. People there also felt safer to speak up, and those teams reported more errors. Both can be good news: fewer mistakes, and fewer kept quiet. The number of errors alone would not have shown it.",
          "Ku kryeinfermieri shihej të bënte atë që thoshte, siguria zinte vend më të lartë në ekip, dhe ekipe të tilla kishin më pak gabime të raportuara. Njerëzit aty ndiheshin edhe më të lirë të flisnin, dhe ato ekipe raportonin më shumë gabime. Të dyja mund të jenë lajm i mirë: më pak gabime dhe më pak heshtje. Vetëm numri i gabimeve nuk do ta tregonte.",
          "Wo die Leitung tat, was sie sagte, stand Sicherheit im Team höher, und solche Teams hatten weniger gemeldete Fehler. Dort fiel es auch leichter, offen zu sprechen, und diese Teams meldeten mehr Fehler. Beides kann eine gute Nachricht sein: weniger Fehler und weniger Schweigen. Die Fehlerzahl allein hätte es nicht gezeigt.") },
        { type: "rows", compact: true, items: [
          { h: x("Kept on time", "Të mbajtura në kohë", "Rechtzeitig gehalten"), p: x("promises due this month: how many were kept by the date given", "premtimet me afat këtë muaj: sa u mbajtën deri në datën e dhënë", "diesen Monat fällige Versprechen: wie viele bis zum genannten Tag gehalten") },
          { h: x("Taken back early", "Të tërhequra herët", "Früh zurückgenommen"), p: x("of those not kept, how many the person heard about before the date", "nga ato që nuk u mbajtën, për sa e mori vesh personi para datës", "von den nicht gehaltenen: wie viele erfuhr die Person vor dem Termin") },
          { h: x("Silent", "Në heshtje", "Stillschweigend"), p: x("date passed, nothing said: the figure to bring to zero first", "data kaloi, nuk u tha asgjë: shifra që duhet çuar e para në zero", "Termin vorbei, nichts gesagt: diese Zahl zuerst auf null bringen") },
          { h: x("One question to the team", "Një pyetje për ekipin", "Eine Frage ans Team"), p: x("“When I say I will do something, does it happen?” asked anonymously, twice a year", "„Kur them se do të bëj diçka, a ndodh?“, anonime, dy herë në vit", "„Wenn ich sage, ich tue etwas, geschieht es?“, anonym, zweimal im Jahr") },
        ] },
        { type: "callout", reading: true, text: x(
          "The manager is the wrong person to score this. He knows his intentions; the team knows the dates.",
          "Menaxheri është personi i gabuar për ta vlerësuar këtë. Ai i di qëllimet e veta; ekipi i di datat.",
          "Die Führungskraft kann das nicht selbst benoten. Sie kennt ihre Absichten; das Team kennt die Termine.") },
      ],
      note: x(
        "Leroy et al. (2012): response rate 70%, on average 12 errors per department, reported by the head nurses. Standardised links: .37 with priority of safety, .34 with psychological safety (No. 4); then −.40 and .28 with reported errors. The authors warn against drawing causes from it. The four rows are the editors' list, not tested.",
        "Leroy et al. (2012): përgjigje 70%, mesatarisht 12 gabime për repart, të raportuara nga kryeinfermierët. Lidhjet e standardizuara: 0,37 me përparësinë e sigurisë, 0,34 me sigurinë psikologjike (Nr. 4); pastaj −0,40 dhe 0,28 me gabimet e raportuara. Autorët paralajmërojnë kundër përfundimeve për shkakun. Katër rreshtat janë listë e redaksisë, e paprovuar.",
        "Leroy et al. (2012): Rücklauf 70 %, im Mittel 12 Fehler je Abteilung, gemeldet von den Leitungen. Standardisierte Zusammenhänge: 0,37 mit dem Vorrang der Sicherheit, 0,34 mit psychologischer Sicherheit (Nr. 4); dann −0,40 und 0,28 mit gemeldeten Fehlern. Die Autoren warnen vor Schlüssen auf Ursachen. Die vier Zeilen sind eine Liste der Redaktion, nicht geprüft."),
      source: ["word-leroy-2012"],
    },
    {
      id: "tool", tool: "/tools/action-tracker/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The promise", "Lista", "Die Versprechens-"), x("list", "e premtimeve", "liste")],
      lead: x(
        "The Action Tracker keeps actions with an owner and a due date, moves them from open to done and verified, and puts the overdue ones first in a weekly review. Enter a promise like any other action, with your own name as owner. The list stays in your browser. Before you enter it, fill in this card.",
        "Action Tracker i mban veprimet me përgjegjës dhe afat, i kalon nga të hapura në të kryera dhe të verifikuara, dhe në rishikimin javor i nxjerr të parat ato me vonesë. Shkruaje premtimin si çdo veprim tjetër, me emrin tënd si përgjegjës. Lista mbetet në shfletuesin tënd. Para se ta hedhësh, plotëso këtë kartë.",
        "Der Action Tracker führt Maßnahmen mit Verantwortlichen und Termin, von offen bis erledigt und geprüft, und stellt in der Wochenrunde die überfälligen voran. Tragen Sie ein Versprechen wie jede Maßnahme ein, mit Ihrem eigenen Namen. Die Liste bleibt in Ihrem Browser. Füllen Sie vorher diese Karte aus."),
      blocks: [
        { type: "form", items: [
          { h: x("The sentence", "Fjalia", "Der Satz"), hint: x("what I said, word for word, not what I meant", "çfarë thashë, fjalë për fjalë, jo çfarë kisha ndër mend", "was ich gesagt habe, wörtlich, nicht was ich meinte") },
          { h: x("To whom, and when", "Kujt, dhe kur", "Wem, und wann"), hint: x("one person or the whole team; the day it was said", "një personi apo gjithë ekipit; dita kur u tha", "einer Person oder dem Team; der Tag, an dem es fiel") },
          { h: x("Due", "Afati", "Fällig"), hint: x("the date they expect; if I gave none, I give one now", "data që presin ata; nëse nuk dhashë, e jap tani", "der erwartete Termin; fehlt er, nenne ich jetzt einen") },
          { h: x("What it depends on", "Nga çfarë varet", "Wovon es abhängt"), hint: x("budget, rota, somebody's yes; did I say so?", "buxheti, orari, miratimi i dikujt; a e thashë?", "Budget, Dienstplan, Zustimmung; habe ich das gesagt?") },
          { h: x("The early word", "Lajmërimi i hershëm", "Das frühe Wort"), hint: x("the day by which I say it will not work, with the reason", "dita deri kur them se nuk bëhet, me arsyen", "der Tag, bis zu dem ich absage, mit Grund") },
          { h: x("Closed by", "E mbyll", "Geschlossen von"), hint: x("the person it was made to, who confirms it is done", "ai që mori premtimin, duke konfirmuar se u bë", "der Person, der es galt: Sie bestätigt, dass es erledigt ist") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, not tested. Keep personal matters, such as health or family, out of the list; a neutral word is enough. The research behind the caution is Schweitzer et al. (2006), a lab study. The manager as an example is in No. 141, ethical leadership in No. 78, the manager who does not act in No. 177.",
        "Karta është propozim i redaksisë, e paprovuar. Çështjet personale, si shëndeti ose familja, lëri jashtë listës; mjafton një fjalë neutrale. Kërkimi pas këtij kujdesi është Schweitzer et al. (2006), studim laboratorik. Menaxheri si shembull është te Nr. 141, udhëheqja etike te Nr. 78, menaxheri që nuk vepron te Nr. 177.",
        "Die Karte ist ein Vorschlag der Redaktion, nicht geprüft. Persönliches wie Gesundheit oder Familie gehört nicht in die Liste; ein neutrales Wort genügt. Die Forschung hinter dieser Vorsicht ist Schweitzer et al. (2006), eine Laborstudie. Führen durch Vorbild steht in Nr. 141, ethische Führung in Nr. 78, die untätige Führungskraft in Nr. 177."),
      source: ["word-schweitzer-2006"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
