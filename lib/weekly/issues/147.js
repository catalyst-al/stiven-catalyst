// Management Review, No. 147: Asking questions, the manager who asks: what a question does for the person asked, which
// questions count, how the wording of a question decides what comes back, one word in a doctor's question, how asking
// can be counted, and a card for the walk on the floor. Block: Role. Facts and their sources:
// docs/revista/management-review-nr-147.md. Read in full: Huang, Yeomans, Brooks, Minson & Gino (2017, the published
// Journal of Personality and Social Psychology article, pp. 430–452, with its appendices), Minson, VanEpps, Yip &
// Schweitzer (2018, the published Organizational Behavior and Human Decision Processes article, from the Wharton faculty
// site) and Heritage, Robinson, Elliott, Beckett & Wilkes (2007, Journal of General Internal Medicine, PubMed Central).
// Brooks, Gino & Schweitzer (2015, asking for advice) is No. 91 and was not used; Hart, VanEpps & Schweitzer (2021) and
// Kardas, Kumar & Epley (2022) did not open in full and are not used. Listening is No. 101, silence and voice Volume 7
// of the treatise, feedback No. 19.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
// "40.5%" in English, "40,5%" in Albanian, "40,5 %" in German.
const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 147,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Asking questions:", "Të bësh pyetje:", "Fragen stellen:"), x("the manager who asks", "menaxheri që pyet", "die Führungskraft, die fragt")],
  sub: x(
    "Nine questions in fifteen minutes, the follow-up that carries the effect, three ways to ask about a problem, one word in a doctor's question, how asking is counted, and a card for the walk on the floor.",
    "Nëntë pyetje në pesëmbëdhjetë minuta, pyetja vijuese që e mban efektin, tri mënyra për të pyetur për një problem, një fjalë në pyetjen e mjekut, si numërohet pyetja, dhe një kartë për ecjen në terren.",
    "Neun Fragen in fünfzehn Minuten, die Nachfrage, die den Effekt trägt, drei Arten, nach einem Problem zu fragen, ein Wort in der Frage einer Ärztin, wie man Fragen zählt, und eine Karte für den Rundgang."),
  seo: x(
    "Asking questions at work: follow-up questions and liking, how wording changes what people disclose, “some” versus “any”, and a card for the floor.",
    "Të pyeturit në punë: pyetjet vijuese dhe pëlqimi, si ndryshon fjala atë që tregojnë njerëzit, “diçka” kundrejt “ndonjë gjë”, dhe një kartë.",
    "Fragen bei der Arbeit: Nachfragen und Sympathie, wie die Formulierung die Offenheit ändert, „etwas“ statt „irgendetwas“ und eine Karte."),
  feature: x(
    "Most people talk about themselves and expect a question to change little. In a Harvard study, strangers who were asked more questions in a 15-minute chat liked the asker more, and the askers did not see it coming. Issue 147 shows which questions carry the effect, how the wording of a question decides whether a problem is told, why one word in a doctor's question changed what patients said, and ends with a card for the walk on the floor.",
    "Shumica e njerëzve flasin për veten dhe presin që një pyetje të ndryshojë pak. Në një studim në Harvard, të panjohurit që u pyetën më shumë gjatë një bisede 15-minutëshe e pëlqyen më shumë atë që pyeti, dhe ai që pyeste nuk e parashikoi. Numri 147 tregon cilat pyetje e mbajnë efektin, si vendos formulimi i pyetjes nëse një problem tregohet, pse një fjalë e vetme në pyetjen e mjekut ndryshoi atë që thanë pacientët, dhe mbyllet me një kartë për ecjen në terren.",
    "Die meisten reden über sich selbst und erwarten, dass eine Frage wenig ändert. In einer Harvard-Studie mochten Fremde, denen in einem 15-minütigen Chat mehr Fragen gestellt wurden, die Fragenden mehr, und die Fragenden ahnten es nicht. Ausgabe 147 zeigt, welche Fragen den Effekt tragen, wie die Formulierung entscheidet, ob ein Problem genannt wird, warum ein Wort in der Frage einer Ärztin änderte, was Patienten sagten, und endet mit einer Karte für den Rundgang."),
  figure: { n: pc(78), by: "Heritage et al., 2007", t: x(
    "of patients' unmet concerns disappeared when family doctors asked “Is there something else…?” early in the visit, in a US study.",
    "e shqetësimeve të pazgjidhura të pacientëve u zhdukën kur mjekët e familjes pyetën herët “A ka diçka tjetër…?”, në një studim në SHBA.",
    "der unerledigten Anliegen von Patienten verschwanden, wenn Hausärzte früh im Termin fragten: „Gibt es etwas anderes …?“, in einer US-Studie.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Nine questions in fifteen minutes", "Nëntë pyetje në pesëmbëdhjetë minuta", "Neun Fragen in fünfzehn Minuten") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("One word: some or any", "Një fjalë: diçka apo ndonjë gjë", "Ein Wort: etwas oder irgendetwas") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Questions for the walk", "Pyetje për ecjen në terren", "Fragen für den Rundgang") },
  ],
  sources: ["ask-huang-2017", "ask-minson-2018", "ask-heritage-2007"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A manager spends the day answering: requests, problems, decisions. The question the manager asks gets less attention, though it decides what the team says and what it keeps to itself. This issue asks what a question does, and which wording brings the problem to the table.",
        "Menaxheri e kalon ditën duke u përgjigjur: kërkesa, probleme, vendime. Pyetjes që bën vetë menaxheri i kushtohet më pak vëmendje, edhe pse ajo vendos çfarë thotë ekipi dhe çfarë mban për vete. Ky numër pyet çfarë bën një pyetje dhe cili formulim e sjell problemin në tryezë.",
        "Eine Führungskraft verbringt den Tag mit Antworten: Anfragen, Probleme, Entscheidungen. Ihre eigene Frage bekommt weniger Beachtung, obwohl sie entscheidet, was das Team sagt und was es verschweigt. Diese Ausgabe fragt, was eine Frage bewirkt und welche Formulierung das Problem auf den Tisch bringt."),
      body: x(
        "An experiment shows strangers liking those who asked them more. The numbers show which questions carried it. The model is three ways to ask about a problem. The research is one word in a doctor's question. The measure is how researchers counted asking, and what an assertive question costs. A card for the walk on the floor closes the issue.",
        "Një eksperiment tregon të panjohur që pëlqyen ata që i pyetën më shumë. Shifrat tregojnë cilat pyetje e bënë këtë. Modeli janë tri mënyra për të pyetur për një problem. Kërkimi është një fjalë në pyetjen e mjekut. Matja është si e numëruan studiuesit të pyeturit, dhe sa kushton një pyetje e drejtpërdrejtë. Një kartë për ecjen në terren e mbyll numrin.",
        "Ein Experiment zeigt Fremde, die jene mochten, die ihnen mehr Fragen stellten. Die Zahlen zeigen, welche Fragen das trugen. Das Modell sind drei Arten, nach einem Problem zu fragen. Die Forschung ist ein Wort in der Frage einer Ärztin. Die Messung zeigt, wie Forschende Fragen zählten und was eine direkte Frage kostet. Eine Karte für den Rundgang schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Nine questions", "Nëntë pyetje", "Neun Fragen"), x("in fifteen minutes", "në pesëmbëdhjetë minuta", "in fünfzehn Minuten")],
      lead: x(
        "In a behavioural lab, Karen Huang and colleagues at Harvard paired 398 strangers in an online chat: fifteen minutes to get to know each other. In each pair one person was told, without the other knowing, to ask at least nine questions or at most four.",
        "Në një laborator sjelljeje, Karen Huang dhe kolegët e saj në Harvard çiftuan 398 të panjohur në një bisedë online: pesëmbëdhjetë minuta për t'u njohur. Në çdo çift, njërit iu tha, pa e ditur tjetri, të bënte të paktën nëntë pyetje ose më së shumti katër.",
        "In einem Verhaltenslabor brachten Karen Huang und Kollegen in Harvard 398 Fremde paarweise in einen Online-Chat: fünfzehn Minuten, um sich kennenzulernen. In jedem Paar sollte eine Person, ohne dass die andere es wusste, mindestens neun oder höchstens vier Fragen stellen."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("5.79"), t: x("how much partners liked the one told to ask many questions, on a scale of 1 to 7", "sa e pëlqyen partnerët atë që iu tha të bënte shumë pyetje, në një shkallë nga 1 në 7", "wie sehr die Partner die Person mochten, die viele Fragen stellen sollte, auf einer Skala von 1 bis 7") },
          { n: dec("5.31"), t: x("how much partners liked the one told to ask few", "sa e pëlqyen partnerët atë që iu tha të bënte pak", "wie sehr die Partner die Person mochten, die wenige stellen sollte") },
        ] },
        { type: "p", text: x(
          "The first group asked 10.2 questions on average, the second 4.3. A second study online, with 338 people and instructions for both partners, found the same. The askers did not see it coming: those who asked many expected to be liked no more than those who asked few.",
          "Grupi i parë bëri mesatarisht 10,2 pyetje, i dyti 4,3. Një studim i dytë online, me 338 veta dhe udhëzime për të dy partnerët, gjeti të njëjtën gjë. Ata që pyetën nuk e prisnin: ata që bënë shumë pyetje nuk menduan se do të pëlqeheshin më shumë se ata që bënë pak.",
          "Die erste Gruppe stellte im Schnitt 10,2 Fragen, die zweite 4,3. Eine zweite Online-Studie mit 338 Personen und Anweisungen für beide Partner fand dasselbe. Die Fragenden ahnten es nicht: Wer viel fragte, erwartete nicht, mehr gemocht zu werden als jemand, der wenig fragte.") },
        { type: "callout", reading: true, text: x(
          "A question costs the asker nothing he can feel in the moment. The one who answers feels it, and remembers who asked.",
          "Pyetja nuk i kushton atij që pyet asgjë që ta ndiejë në atë çast. E ndien ai që përgjigjet, dhe e mban mend kush e pyeti.",
          "Eine Frage kostet den Fragenden nichts, was er im Moment spürt. Wer antwortet, spürt sie, und merkt sich, wer gefragt hat.") },
      ],
      note: x(
        "Huang, Yeomans, Brooks, Minson & Gino (2017), Journal of Personality and Social Psychology, Studies 1 and 2A: 199 pairs in a lab, 169 pairs online; liking is the average of four items. Strangers getting to know each other, not a manager and an employee. Listening is in No. 101.",
        "Huang, Yeomans, Brooks, Minson & Gino (2017), Journal of Personality and Social Psychology, studimet 1 dhe 2A: 199 çifte në laborator, 169 çifte online; pëlqimi është mesatarja e katër pyetjeve. Të panjohur që njihen, jo një menaxher dhe një punonjës. Dëgjimi është te Nr. 101.",
        "Huang, Yeomans, Brooks, Minson & Gino (2017), Journal of Personality and Social Psychology, Studien 1 und 2A: 199 Paare im Labor, 169 Paare online; Sympathie ist der Mittelwert aus vier Fragen. Fremde, die sich kennenlernen, keine Führungskraft und kein Mitarbeiter. Zuhören steht in Nr. 101."),
      source: ["ask-huang-2017"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The question", "Pyetja", "Die Frage,"), x("that follows up", "që vijon", "die nachhakt")],
      lead: x(
        "Coders sorted every question in the 368 chats into six kinds. The most common picked up what the other person had just said. Only these follow-up questions predicted being liked; questions that jumped to a new topic made the asker look less responsive.",
        "Koduesit i ndanë të gjitha pyetjet e 368 bisedave në gjashtë lloje. Më të shpeshtat merrnin atë që sapo kishte thënë tjetri. Vetëm këto pyetje vijuese parashikuan pëlqimin; pyetjet që kalonin te një temë e re e bënë atë që pyeste të dukej më pak i vëmendshëm.",
        "Codierer ordneten jede Frage der 368 Chats einer von sechs Arten zu. Am häufigsten griffen Fragen auf, was der andere gerade gesagt hatte. Nur diese Nachfragen sagten Sympathie voraus; Fragen, die zu einem neuen Thema sprangen, ließen den Fragenden weniger zugewandt wirken."),
      blocks: [
        { type: "hbars", max: 50, source: ["ask-huang-2017"],
          label: x("Share of all questions, by kind, in 368 chats (2017)", "Pjesa e të gjitha pyetjeve, sipas llojit, në 368 biseda (2017)", "Anteil an allen Fragen, nach Art, in 368 Chats (2017)"),
          items: [
            { k: x("Follow-up", "Vijuese", "Nachfrage"), v: 40.51, n: dpc("40.5"), alert: true },
            { k: x("New topic", "Temë e re", "Neues Thema"), v: 27.55, n: dpc("27.6") },
            { k: x("Mirror: “and you?”", "Pasqyrë: “po ti?”", "Spiegel: „und du?“"), v: 19.03, n: dpc("19.0") },
            { k: x("Opening", "Hyrëse", "Einstieg"), v: 5.52, n: dpc("5.5") },
            { k: x("Partly new topic", "Temë pjesërisht e re", "Teils neues Thema"), v: 5.48, n: dpc("5.5") },
            { k: x("Rhetorical", "Retorike", "Rhetorisch"), v: 1.91, n: dpc("1.9") },
          ] },
        { type: "p", text: x(
          "At speed-dating events, 110 people asked 9.8 questions per four-minute date. Those with a higher share of follow-ups got more yeses to a second date: a rate 8% higher went with about one more yes in an evening of twenty. That part is a correlation, not an experiment.",
          "Në takime të shpejta njohjeje, 110 veta bënë 9,8 pyetje në çdo takim katërminutësh. Ata me më shumë pyetje vijuese morën më shumë “po” për një takim të dytë: një normë 8% më e lartë shkoi me rreth një “po” më shumë në një mbrëmje me njëzet takime. Kjo pjesë është korrelacion, jo eksperiment.",
          "Bei Speed-Dating-Abenden stellten 110 Personen 9,8 Fragen pro Vier-Minuten-Date. Wer mehr Nachfragen stellte, bekam öfter ein Ja für ein zweites Treffen: eine um 8 % höhere Quote ging mit etwa einem Ja mehr an einem Abend mit zwanzig Dates einher. Dieser Teil ist eine Korrelation, kein Experiment.") },
        { type: "callout", reading: true, text: x(
          "A list of prepared questions is not the point. The second question, the one that could only follow this answer, is.",
          "Pika nuk është një listë pyetjesh të përgatitura. Pika është pyetja e dytë, ajo që mund të vinte vetëm pas kësaj përgjigjeje.",
          "Es geht nicht um eine Liste vorbereiteter Fragen. Es geht um die zweite Frage, die nur auf diese Antwort folgen konnte.") },
      ],
      note: x(
        "Huang et al. (2017), Studies 1–3, 1,961 date ratings in Study 3. Each question was coded by three people. Observers who only read the chats did not like the askers more; they liked those who answered.",
        "Huang et al. (2017), studimet 1–3, 1.961 vlerësime takimesh në studimin 3. Çdo pyetje u kodua nga tre veta. Vëzhguesit që vetëm i lexuan bisedat nuk i pëlqyen më shumë ata që pyetën; pëlqyen ata që u përgjigjën.",
        "Huang et al. (2017), Studien 1–3, 1.961 Date-Bewertungen in Studie 3. Jede Frage wurde von drei Personen codiert. Beobachter, die die Chats nur lasen, mochten die Fragenden nicht mehr; sie mochten die Antwortenden."),
      source: ["ask-huang-2017"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Three ways to ask", "Tri mënyra për të pyetur", "Drei Arten, nach einem"), x("about a problem", "për një problem", "Problem zu fragen")],
      lead: x(
        "Julia Minson and colleagues had 219 people sell a used music player that had twice frozen and lost all its songs. The buyer, a script, asked one of three questions. What came back depended on the question.",
        "Julia Minson dhe kolegët e saj u kërkuan 219 vetave të shisnin një pajisje muzike të përdorur që ishte bllokuar dy herë dhe kishte humbur të gjitha këngët. Blerësi, një skenar i shkruar, bëri njërën nga tri pyetjet. Ajo që u kthye varej nga pyetja.",
        "Julia Minson und Kollegen ließen 219 Teilnehmende einen gebrauchten Musikplayer verkaufen, der zweimal abgestürzt war und alle Lieder verloren hatte. Der Käufer, ein Skript, stellte eine von drei Fragen. Was zurückkam, hing von der Frage ab."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("General", "E përgjithshme", "Allgemein"), p: x("“What can you tell me about it?” 8% told of the problem", "“Çfarë më thua për të?” 8% e treguan problemin", "„Was können Sie mir darüber sagen?“ 8 % nannten das Problem") },
          { h: x("Assumes none", "Supozon se s'ka", "Unterstellt keines"), p: x("“It doesn't have any problems, does it?” 61%", "“S'ka ndonjë problem, apo jo?” 61%", "„Er hat keine Probleme, oder?“ 61 %") },
          { h: x("Assumes one", "Supozon se ka", "Unterstellt eines"), p: x("“What problems does it have?” 89%", "“Çfarë problemesh ka?” 89%", "„Welche Probleme hat er?“ 89 %") },
        ] },
        { type: "p", text: x(
          "To the general question, sellers praised the memory, songs and case. Face to face, people playing hiring managers knew of staff complaints; 12% mentioned them to a general question, 39% when the candidate assumed there were none, all of them when the candidate asked how many there had been.",
          "Te pyetja e përgjithshme, shitësit lavdëruan memorien, këngët dhe këllëfin. Ballë për ballë, pjesëmarrës në rolin e menaxherit të punësimit dinin për ankesa të stafit; 12% i përmendën te pyetja e përgjithshme, 39% kur kandidati supozoi se s'kishte, të gjithë kur kandidati pyeti sa kishte pasur.",
          "Auf die allgemeine Frage lobten die Verkäufer Speicher, Lieder und Hülle. Im direkten Gespräch kannten Teilnehmende in der Rolle von Personalverantwortlichen Beschwerden der Belegschaft; 12 % nannten sie auf die allgemeine Frage, 39 %, wenn der Kandidat keine unterstellte, alle, wenn er fragte, wie viele es gab.") },
        { type: "callout", reading: true, text: x(
          "“Is everything all right?” invites the answer “yes”. A question that already knows a problem is possible gets told what it is.",
          "“A është gjithçka në rregull?” fton përgjigjen “po”. Një pyetje që e di tashmë se një problem është i mundur, dëgjon cili është.",
          "„Ist alles in Ordnung?“ lädt zum „Ja“ ein. Eine Frage, die schon weiß, dass ein Problem möglich ist, erfährt, welches es ist.") },
      ],
      note: x(
        "Minson, VanEpps, Yip & Schweitzer (2018), Organizational Behavior and Human Decision Processes, Studies 2 and 3: share of participants who disclosed the problem, coded by three people; 101 and 219 participants at US universities, paid a bonus for a good outcome. The questions are the authors', in our translation.",
        "Minson, VanEpps, Yip & Schweitzer (2018), Organizational Behavior and Human Decision Processes, studimet 2 dhe 3: pjesa e pjesëmarrësve që e treguan problemin, e koduar nga tre veta; 101 dhe 219 pjesëmarrës në universitete amerikane, me shpërblim për një rezultat të mirë. Pyetjet janë të autorëve, në përkthimin tonë.",
        "Minson, VanEpps, Yip & Schweitzer (2018), Organizational Behavior and Human Decision Processes, Studien 2 und 3: Anteil der Teilnehmenden, die das Problem nannten, von drei Personen codiert; 101 und 219 Teilnehmende an US-Universitäten, mit Bonus für ein gutes Ergebnis. Die Fragen sind die der Autoren, in unserer Übersetzung."),
      source: ["ask-minson-2018"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("One word:", "Një fjalë:", "Ein Wort:"), x("some or any", "diçka apo ndonjë gjë", "etwas oder irgendetwas")],
      lead: x(
        "John Heritage and colleagues filmed 224 visits to 20 family doctors in Los Angeles and Pennsylvania in 2004. After the first concern, the doctors asked either “Is there anything else you want to address in the visit today?” or “Is there something else…?”",
        "John Heritage dhe kolegët e tij filmuan 224 vizita te 20 mjekë familjeje në Los Anxheles dhe Pensilvani në vitin 2004. Pas shqetësimit të parë, mjekët pyetën ose “Is there anything else you want to address in the visit today?” ose “Is there something else…?”",
        "John Heritage und Kollegen filmten 2004 224 Termine bei 20 Hausärzten in Los Angeles und Pennsylvania. Nach dem ersten Anliegen fragten die Ärzte entweder „Is there anything else you want to address in the visit today?“ oder „Is there something else …?“"),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dpc("90.3"), t: x("of patients with more than one concern said yes to “something else”", "e pacientëve me më shumë se një shqetësim thanë po te “something else”", "der Patienten mit mehr als einem Anliegen sagten Ja zu „something else“") },
          { n: dpc("53.1"), t: x("said yes to “anything else”", "thanë po te “anything else”", "sagten Ja zu „anything else“") },
        ] },
        { type: "p", text: x(
          "Without the question, 37% of patients with more than one concern left with one unspoken. With “something”, 9%; “anything” made no clear difference. Visits did not get longer, about 11 minutes either way. The doctors learned the question from a five-minute video.",
          "Pa pyetjen, 37% e pacientëve me më shumë se një shqetësim ikën me një shqetësim të patreguar. Me “something”, 9%; “anything” nuk bëri dallim të qartë. Vizitat nuk u zgjatën, rreth 11 minuta gjithsesi. Mjekët e mësuan pyetjen nga një video pesëminutëshe.",
          "Ohne die Frage gingen 37 % der Patienten mit mehr als einem Anliegen mit einem unausgesprochenen nach Hause. Mit „something“ 9 %; „anything“ machte keinen klaren Unterschied. Die Termine wurden nicht länger, rund 11 Minuten so oder so. Die Ärzte lernten die Frage aus einem Fünf-Minuten-Video.") },
        { type: "callout", reading: true, text: x(
          "“Any questions?” at the end of a briefing expects a no, and usually gets one. “What else should I know?” expects an answer.",
          "“Ndonjë pyetje?” në fund të një takimi pret një “jo”, dhe zakonisht e merr. “Çfarë tjetër duhet të di?” pret një përgjigje.",
          "„Irgendwelche Fragen?“ am Ende einer Besprechung erwartet ein Nein und bekommt es meist. „Was sollte ich noch wissen?“ erwartet eine Antwort."),
        },
      ],
      note: x(
        "Heritage, Robinson, Elliott, Beckett & Wilkes (2007), Journal of General Internal Medicine; 9% is adjusted for patient differences, odds ratio 0.15. The study was in English; whether the effect holds in Albanian or German was not tested. The authors themselves suspect “Do you have any questions?”.",
        "Heritage, Robinson, Elliott, Beckett & Wilkes (2007), Journal of General Internal Medicine; 9% është e rregulluar për dallimet mes pacientëve, raporti i shanseve 0,15. Studimi ishte në anglisht; nëse efekti vlen në shqip ose gjermanisht nuk është provuar. Vetë autorët dyshojnë edhe për “Do you have any questions?”.",
        "Heritage, Robinson, Elliott, Beckett & Wilkes (2007), Journal of General Internal Medicine; 9 % ist um Unterschiede zwischen Patienten bereinigt, Odds Ratio 0,15. Die Studie war auf Englisch; ob der Effekt auf Albanisch oder Deutsch gilt, ist nicht geprüft. Die Autoren selbst vermuten ihn auch bei „Do you have any questions?“."),
      source: ["ask-heritage-2007"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Counting", "Të numërosh", "Fragen"), x("the questions", "pyetjet", "zählen")],
      lead: x(
        "Huang's team counted a question as any turn with a question mark, and a person's question rate as the share of their turns with one. Left to themselves, people put a question in 28% of their turns; told to ask many, 39%. Three coders also rated how responsive each person seemed.",
        "Ekipi i Huang-ut numëroi si pyetje çdo radhë me pikëpyetje, dhe normën e pyetjeve të një personi si pjesën e radhëve të tij me pikëpyetje. Të lënë të lirë, njerëzit vunë një pyetje në 28% të radhëve; kur iu tha të pyesnin shumë, në 39%. Tre koduesë vlerësuan edhe sa i vëmendshëm dukej secili.",
        "Huangs Team zählte jeden Gesprächsbeitrag mit Fragezeichen als Frage und die Fragequote einer Person als Anteil ihrer Beiträge mit einem. Ohne Anweisung enthielten 28 % der Beiträge eine Frage; mit der Anweisung, viel zu fragen, 39 %. Drei Codierer bewerteten auch, wie zugewandt jeder wirkte."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Question rate", "Norma e pyetjeve", "Fragequote"), p: x("turns with a question, out of all turns", "radhët me pyetje, nga të gjitha radhët", "Beiträge mit Frage, von allen Beiträgen") },
          { h: x("Follow-up share", "Pjesa e pyetjeve vijuese", "Anteil Nachfragen"), p: x("questions that pick up the last answer", "pyetjet që marrin përgjigjen e fundit", "Fragen, die die letzte Antwort aufgreifen") },
          { h: x("Responsiveness", "Vëmendja", "Zugewandtheit"), p: x("coders rate understanding, validation and care, 1 to 7", "koduesit vlerësojnë kuptimin, pranimin dhe kujdesin, 1 deri 7", "Codierer bewerten Verstehen, Bestätigung und Fürsorge, 1 bis 7") },
          { h: x("The price", "Çmimi", "Der Preis"), p: x("how the one asked rates the asker afterwards", "si e vlerëson më pas i pyeturi atë që pyeti", "wie der Gefragte den Fragenden danach bewertet") },
        ] },
        { type: "p", text: x(
          "An assertive question has a price when the problem is rare. In Minson's fourth study, people rated an interviewer 4.85 after a general question about work time, 4.30 after one assuming personal email, and 3.77 after one assuming online gaming, which few do.",
          "Një pyetje e drejtpërdrejtë ka çmim kur problemi është i rrallë. Në studimin e katërt të Minson-it, njerëzit e vlerësuan intervistuesin 4,85 pas një pyetjeje të përgjithshme për kohën e punës, 4,30 pas një pyetjeje që supozonte email personal, dhe 3,77 pas një që supozonte lojëra online, që i bëjnë pak veta.",
          "Eine direkte Frage hat ihren Preis, wenn das Problem selten ist. In Minsons vierter Studie bewerteten Menschen einen Interviewer nach einer allgemeinen Frage zur Arbeitszeit mit 4,85, nach einer, die private E-Mails unterstellte, mit 4,30, nach einer, die Online-Spiele unterstellte, die wenige spielen, mit 3,77.") },
      ],
      note: x(
        "Huang et al. (2017), Study 1: question rate as average share of turns, 27.75% without instructions, 39.06% when told to ask many; counting by question mark matched human coders. Minson et al. (2018), Study 4, Table 3: about 500 online participants, ratings of warmth and competence combined.",
        "Huang et al. (2017), studimi 1: norma e pyetjeve si pjesë mesatare e radhëve, 27,75% pa udhëzime, 39,06% kur iu tha të pyesnin shumë; numërimi sipas pikëpyetjes u përputh me koduesit. Minson et al. (2018), studimi 4, tabela 3: rreth 500 pjesëmarrës online, vlerësimet e ngrohtësisë dhe kompetencës bashkë.",
        "Huang et al. (2017), Studie 1: Fragequote als durchschnittlicher Anteil der Beiträge, 27,75 % ohne Anweisung, 39,06 % mit der Anweisung, viel zu fragen; das Zählen nach Fragezeichen deckte sich mit den Codierern. Minson et al. (2018), Studie 4, Tabelle 3: rund 500 Online-Teilnehmende, Wärme und Kompetenz zusammengefasst."),
      source: ["ask-huang-2017", "ask-minson-2018"],
    },
    {
      id: "tool", tool: "/tools/gemba-walk/", more: "gemba",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Questions", "Pyetje për", "Fragen für"), x("for the walk", "ecjen në terren", "den Rundgang")],
      lead: x(
        "The Gemba Walk tool runs layered checks on the floor, a team lead daily, an area manager weekly, a site lead monthly, with yes, no or not applicable answers, and turns findings into actions with an owner. A team can save its own questions per layer. Add these, for the people rather than the list.",
        "Mjeti Gemba Walk drejton kontrolle me nivele në terren, drejtuesi i ekipit çdo ditë, menaxheri i zonës çdo javë, drejtuesi i vendit çdo muaj, me përgjigje po, jo ose nuk zbatohet, dhe i kthen gjetjet në veprime me përgjegjës. Ekipi mund të ruajë pyetjet e veta për çdo nivel. Shtoji këto, për njerëzit, jo për listën.",
        "Das Werkzeug Gemba Walk führt gestufte Prüfungen vor Ort, Teamleitung täglich, Bereichsleitung wöchentlich, Standortleitung monatlich, mit Ja, Nein oder entfällt, und macht Befunde zu Maßnahmen mit Verantwortlichen. Ein Team kann eigene Fragen je Ebene speichern. Ergänzen Sie diese, für Menschen statt Liste."),
      blocks: [
        { type: "form", items: [
          { h: x("Open wide", "Hape gjerë", "Weit öffnen"), hint: x("“What is getting in your way this week?”, not “all good?”", "“Çfarë të pengon këtë javë?”, jo “gjithçka mirë?”", "„Was hält Sie diese Woche auf?“, nicht „alles gut?“") },
          { h: x("Then something else", "Pastaj diçka tjetër", "Dann etwas anderes"), hint: x("“What else should I know?” before you leave the station", "“Çfarë tjetër duhet të di?” para se të largohesh nga pika", "„Was sollte ich noch wissen?“, bevor Sie gehen") },
          { h: x("Follow up", "Pyet më tej", "Nachfragen"), hint: x("one question that picks up the answer you just heard", "një pyetje që merr përgjigjen që sapo dëgjove", "eine Frage, die die eben gehörte Antwort aufgreift") },
          { h: x("Assume the common problem", "Supozo problemin e zakonshëm", "Das häufige Problem unterstellen"), hint: x("“How often did the scanner drop out today?”: only where it often does", "“Sa herë ra skaneri sot?”: vetëm aty ku bie shpesh", "„Wie oft ist der Scanner heute ausgefallen?“: nur, wo er das oft tut") },
          { h: x("Not the rare one", "Jo atë të rrallin", "Nicht das seltene"), hint: x("never assume misconduct; ask generally", "mos supozo kurrë shkelje; pyet në përgjithësi", "nie Fehlverhalten unterstellen; allgemein fragen") },
          { h: x("Write it down", "Shkruaje", "Aufschreiben"), hint: x("what you learned, and who said it, with thanks", "çfarë mësove dhe kush e tha, me falënderim", "was Sie erfahren haben und von wem, mit Dank") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Huang et al. (2017), Minson et al. (2018) and Heritage et al. (2007). It has not been tested at work; the studies are of strangers, sellers and patients, not teams. The essay linked below gives the author's five questions for a visit to the floor. Asking for advice is No. 91.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Huang et al. (2017), Minson et al. (2018) dhe Heritage et al. (2007). Nuk është provuar në punë; studimet janë me të panjohur, shitës dhe pacientë, jo me ekipe. Eseja e lidhur më poshtë jep pesë pyetjet e autorit për një vizitë në terren. Kërkimi i këshillës është te Nr. 91.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Huang et al. (2017), Minson et al. (2018) und Heritage et al. (2007). Sie ist im Betrieb nicht geprüft; die Studien betreffen Fremde, Verkäufer und Patienten, keine Teams. Der verlinkte Essay nennt die fünf Fragen des Autors für einen Besuch vor Ort. Um Rat fragen steht in Nr. 91."),
      source: ["ask-huang-2017", "ask-minson-2018", "ask-heritage-2007"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
