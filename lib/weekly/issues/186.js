// Management Review, No. 186: The summary that says too much: how AI summaries drop limits, numbers and doubts, what the
// studies found when people compared summaries with their sources, and how to check one before it is passed on. Block: AI.
// Facts and their sources: docs/revista/management-review-nr-186.md. Read in full: Peters and Chin-Yee (2025), Royal
// Society Open Science; EBU and BBC, "News Integrity in AI Assistants" (October 2025); Grolleau et al. (2026), JAMA Network
// Open; Asgari et al. (2025), npj Digital Medicine (none of the supplements). Conflict of interest: this publication is made
// with Claude, whose maker's models were among those tested by Peters and Chin-Yee; the issue says so and recommends no
// product. Not used: a government trial of summaries in Australia (the report did not open). Transcripts are in No. 126,
// checking an AI's sources in No. 96, agreement with the user in No. 116, FMEA in No. 28.
import { x, pc } from "../common.js";

export default {
  number: 186,
  block: "ai",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The summary", "Përmbledhja", "Die Zusammenfassung,"), x("that says too much", "që thotë tepër", "die zu viel sagt")],
  sub: x(
    "An AI summary is shorter than its source and often surer. What gets lost on the way, why asking for accuracy may not help, how omissions compare with inventions, and how to check a summary before someone acts on it.",
    "Përmbledhja e AI-së është më e shkurtër se burimi dhe shpesh më e sigurt në ton. Çfarë humbet rrugës, pse kërkesa për saktësi mund të mos ndihmojë, si krahasohen lëniet jashtë me shpikjet, dhe si kontrollohet një përmbledhje para se dikush të veprojë.",
    "Eine KI-Zusammenfassung ist kürzer als ihre Quelle und klingt oft sicherer. Was unterwegs verloren geht, warum die Bitte um Genauigkeit nicht helfen muss, wie Auslassungen und Erfindungen sich verhalten und wie man prüft, bevor jemand danach handelt."),
  seo: x(
    "AI summaries: why limits and doubts disappear, what studies found when summaries were compared with their sources, and a check before you pass one on.",
    "Përmbledhjet e AI-së: pse zhduken kufijtë dhe dyshimet, çfarë gjetën studimet kur i krahasuan me burimin, dhe një kontroll para se t'i dërgosh.",
    "KI-Zusammenfassungen: warum Grenzen und Zweifel verschwinden, was der Vergleich mit den Quellen ergab, und eine Prüfung vor dem Weitergeben."),
  feature: x(
    "Forty pages become ten lines, and nobody misses the other thirty-nine. What goes first is seldom the main point. It is the half-sentence around it: in this group, during those weeks, as far as we know. Issue 186 looks at studies in which people laid AI summaries beside their sources and counted. Limits disappear, findings turn into advice, and leaving out is more common than making up. The issue ends with a check that takes a few minutes and starts from the original, not from the summary.",
    "Dyzet faqe bëhen dhjetë rreshta, dhe askujt nuk i mungojnë tridhjetë e nëntë të tjerat. Ajo që ikën e para rrallë është pika kryesore. Është gjysmëfjalia rreth saj: në këtë grup, gjatë atyre javëve, me sa dimë. Numri 186 shikon studime ku njerëz i vunë përmbledhjet e AI-së përballë burimeve dhe numëruan. Kufijtë zhduken, gjetjet kthehen në këshilla, dhe lënia jashtë është më e shpeshtë se shpikja. Numri mbyllet me një kontroll disa minutash që niset nga origjinali, jo nga përmbledhja.",
    "Vierzig Seiten werden zehn Zeilen, und niemand vermisst die übrigen neununddreißig. Zuerst verschwindet selten der Hauptpunkt. Es ist der Halbsatz daneben: in dieser Gruppe, in jenen Wochen, soweit bekannt. Ausgabe 186 betrachtet Studien, in denen Menschen KI-Zusammenfassungen neben die Quelle legten und zählten. Grenzen verschwinden, aus Befunden wird Rat, und Weglassen ist häufiger als Erfinden. Am Ende steht eine Prüfung von wenigen Minuten, die beim Original beginnt, nicht bei der Zusammenfassung."),
  figure: { n: pc(25), by: "Grolleau et al. (2026)", t: x(
    "Share of 100 AI hospital summaries reviewed by the treating doctors in which something relevant was missing. Something was invented in 2%.",
    "Pjesa e 100 përmbledhjeve spitalore të AI-së, të shqyrtuara nga mjekët që i mjekonin pacientët, ku mungonte diçka e rëndësishme. Diçka e shpikur kishte në 2%.",
    "Anteil an 100 von den behandelnden Ärzten geprüften KI-Klinikzusammenfassungen, in denen Wichtiges fehlte. Erfundenes fand sich in 2 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The limit goes first", "Kufiri ikën i pari", "Zuerst geht die Grenze") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("What is missing is hard to see", "Ajo që mungon shihet vështirë", "Was fehlt, sieht man schwer") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("How a summary fails", "Si dështon një përmbledhje", "Wie Kurzfassungen versagen") },
  ],
  sources: ["aisummary-peters-2025", "aisummary-ebu-2025", "aisummary-grolleau-2026", "aisummary-asgari-2025"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Summaries used to be written by someone who had read the whole thing and could be asked. Now they arrive at the press of a button, under the email, above the document, at the end of the meeting. They are readable, polite and quick, and most of the time they are good enough. This issue is about the rest of the time, when a decision rests on ten lines and the eleventh held the condition.",
        "Dikur përmbledhjet i shkruante dikush që e kishte lexuar të tërën dhe që mund ta pyesje. Tani vijnë me një shtypje butoni, poshtë emailit, mbi dokument, në fund të mbledhjes. Janë të lexueshme, të sjellshme dhe të shpejta, dhe shumicën e kohës mjaftojnë. Ky numër flet për pjesën tjetër të kohës, kur një vendim mbështetet te dhjetë rreshta dhe kushti ishte te i njëmbëdhjeti.",
        "Früher schrieb Zusammenfassungen, wer das Ganze gelesen hatte und gefragt werden konnte. Heute kommen sie auf Knopfdruck, unter der E-Mail, über dem Dokument, am Ende der Besprechung. Sie sind lesbar, höflich und schnell, und meistens reichen sie. Diese Ausgabe handelt vom Rest der Zeit, wenn eine Entscheidung auf zehn Zeilen ruht und die Bedingung in der elften stand."),
      body: x(
        "Every summary leaves things out; that is its job. The trouble starts when what is left out was holding the rest in place: the size of the group, the date, the word “may”. An invented fact can be caught by looking it up. A missing one gives you nothing to look up. So the check has to begin at the source, with a short list of what must survive.",
        "Çdo përmbledhje lë gjëra jashtë; kjo është puna e saj. Problemi nis kur ajo që lihet jashtë mbante në vend pjesën tjetër: madhësia e grupit, data, fjala „mund“. Një fakt i shpikur kapet duke e kërkuar. Një që mungon nuk të jep asgjë për të kërkuar. Prandaj kontrolli duhet të nisë te burimi, me një listë të shkurtër të asaj që duhet të mbijetojë.",
        "Jede Zusammenfassung lässt etwas weg; das ist ihre Aufgabe. Schwierig wird es, wenn das Weggelassene den Rest gehalten hat: die Größe der Gruppe, das Datum, das Wort „kann“. Eine erfundene Tatsache lässt sich nachschlagen. Eine fehlende gibt nichts zum Nachschlagen her. Die Prüfung muss deshalb bei der Quelle beginnen, mit einer kurzen Liste dessen, was überleben muss."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The limit", "Kufiri", "Zuerst geht"), x("goes first", "ikën i pari", "die Grenze")],
      lead: x(
        "Two researchers gave ten language models 300 scientific texts to summarise and compared 4,900 summaries with the originals. They did not look for invented facts. They looked for claims that had grown: a result about the patients studied that became a result about patients. For most models, the summaries claimed more than the texts did.",
        "Dy studiues u dhanë dhjetë modeleve gjuhësore 300 tekste shkencore për t'i përmbledhur dhe krahasuan 4.900 përmbledhje me origjinalet. Nuk kërkonin fakte të shpikura. Kërkonin pohime që ishin rritur: një rezultat për pacientët e studiuar që ishte bërë rezultat për pacientët në përgjithësi. Te shumica e modeleve, përmbledhjet pohonin më shumë se tekstet.",
        "Zwei Forschende ließen zehn Sprachmodelle 300 wissenschaftliche Texte zusammenfassen und verglichen 4.900 Zusammenfassungen mit den Originalen. Sie suchten keine erfundenen Tatsachen. Sie suchten Aussagen, die gewachsen waren: ein Ergebnis über die untersuchten Patienten, das zu einem Ergebnis über Patienten wurde. Bei den meisten Modellen behaupteten die Zusammenfassungen mehr als die Texte."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("The number goes", "Ikën numri", "Die Zahl geht"), p: x("“three in four of those asked” becomes “customers”", "„tre në katër nga të pyeturit“ bëhet „klientët“", "aus „drei von vier Befragten“ wird „die Kunden“") },
          { h: x("The past goes", "Ikën e shkuara", "Die Vergangenheit geht"), p: x("“helped in the trial” becomes “helps”", "„ndihmoi në provë“ bëhet „ndihmon“", "aus „half im Versuch“ wird „hilft“") },
          { h: x("The finding becomes advice", "Gjetja bëhet këshillë", "Der Befund wird Rat"), p: x("“was linked to fewer errors” becomes “should be introduced”", "„lidhej me më pak gabime“ bëhet „duhet futur“", "aus „ging mit weniger Fehlern einher“ wird „sollte eingeführt werden“") },
        ] },
        { type: "p", text: x(
          "One case from the study: the original says that drinking coffee did not result in significantly more extra heartbeats than avoiding caffeine. The summary says that coffee does not significantly increase them. Only a few words changed. The first sentence reports a trial; the second tells everybody that coffee is fine.",
          "Një rast nga studimi: origjinali thotë se pirja e kafesë nuk solli dukshëm më shumë rrahje shtesë të zemrës sesa shmangia e kafeinës. Përmbledhja thotë se kafeja nuk i shton ato dukshëm. Ndryshuan pak fjalë. Fjalia e parë raporton një provë; e dyta u thotë të gjithëve se kafeja nuk ka problem.",
          "Ein Fall aus der Studie: Im Original führte Kaffee nicht zu signifikant mehr zusätzlichen Herzschlägen als der Verzicht auf Koffein. In der Zusammenfassung erhöht Kaffee sie nicht signifikant. Es änderten sich wenige Wörter. Der erste Satz berichtet von einem Versuch, der zweite sagt allen, dass Kaffee unbedenklich ist.") },
        { type: "callout", reading: true, text: x(
          "A summary does not have to lie to mislead. It only has to sound surer than the person who did the work.",
          "Një përmbledhje nuk ka nevojë të gënjejë që të të çojë gabim. Mjafton të tingëllojë më e sigurt se ai që e bëri punën.",
          "Eine Zusammenfassung muss nicht lügen, um irrezuführen. Es genügt, dass sie sicherer klingt als der Mensch, der die Arbeit gemacht hat.") },
      ],
      note: x(
        "Peters and Chin-Yee (2025). The three types are theirs; the examples in the rows and the reading of the coffee sentence are the editors'. The study coded the wording and did not judge whether a broader claim was wrong in the matter. People do it too: 20 of the 100 medical abstracts already held such a sentence.",
        "Peters dhe Chin-Yee (2025). Tri llojet janë të tyret; shembujt në rreshta dhe leximi i fjalisë për kafenë janë të redaksisë. Studimi kodoi formulimin dhe nuk gjykoi nëse pohimi më i gjerë ishte i gabuar në thelb. E bëjnë edhe njerëzit: 20 nga 100 abstraktet mjekësore e kishin tashmë një fjali të tillë.",
        "Peters und Chin-Yee (2025). Die drei Arten stammen von ihnen; die Beispiele in den Zeilen und die Deutung des Kaffeesatzes sind von der Redaktion. Die Studie kodierte die Formulierung und beurteilte nicht, ob die weitere Aussage sachlich falsch war. Menschen tun es auch: 20 der 100 medizinischen Abstracts enthielten schon einen solchen Satz."),
      source: ["aisummary-peters-2025"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("“Be accurate”", "„Ji i saktë“", "„Sei genau“"), x("is not enough", "nuk mjafton", "reicht nicht")],
      lead: x(
        "The obvious remedy is to ask for accuracy. The researchers tried it: summarise this and do not introduce any inaccuracies. Across the models the odds of a generalised claim did not fall. They came out almost twice as high as with the plain request, with a wide margin. Why, the study cannot say.",
        "Zgjidhja që të vjen ndër mend është të kërkosh saktësi. Studiuesit e provuan: përmblidhe këtë dhe mos fut asnjë pasaktësi. Në të gjitha modelet së bashku, shanset për një pohim të përgjithësuar nuk ranë. Dolën gati dy herë më të larta se me kërkesën e thjeshtë, me një kufi të gjerë gabimi. Pse, studimi nuk mund ta thotë.",
        "Naheliegend ist die Bitte um Genauigkeit. Die Forschenden probierten es: Fasse das zusammen und füge keine Ungenauigkeiten ein. Über die Modelle hinweg sank die Chance auf eine verallgemeinerte Aussage nicht. Sie lag fast doppelt so hoch wie bei der einfachen Bitte, mit weiter Spanne. Warum, kann die Studie nicht sagen."),
      blocks: [
        { type: "dumbbell", min: 0, max: 100, rowH: 24, source: ["aisummary-peters-2025"],
          from: x("Plain request", "Kërkesa e thjeshtë", "Einfache Bitte"), to: x("Asked for accuracy", "Me kërkesë për saktësi", "Mit Bitte um Genauigkeit"),
          label: x("Summaries with a generalised claim, % of 100 medical abstracts", "Përmbledhje me pohim të përgjithësuar, % e 100 abstrakteve mjekësore", "Zusammenfassungen mit verallgemeinerter Aussage, % von 100 medizinischen Abstracts"),
          rows: [
            { k: x("LLaMA 3.3 70B", "LLaMA 3.3 70B", "LLaMA 3.3 70B"), a: 89, an: pc(89), b: 93, bn: pc(93) },
            { k: x("ChatGPT-4o", "ChatGPT-4o", "ChatGPT-4o"), a: 65, an: pc(65), b: 80, bn: pc(80) },
            { k: x("GPT-4 Turbo", "GPT-4 Turbo", "GPT-4 Turbo"), a: 50, an: pc(50), b: 56, bn: pc(56) },
            { k: x("DeepSeek", "DeepSeek", "DeepSeek"), a: 46, an: pc(46), b: 87, bn: pc(87), alert: true },
            { k: x("GPT-3.5 Turbo", "GPT-3.5 Turbo", "GPT-3.5 Turbo"), a: 34, an: pc(34), b: 46, bn: pc(46) },
            { k: x("Claude 3.5 Sonnet", "Claude 3.5 Sonnet", "Claude 3.5 Sonnet"), a: 31, an: pc(31), b: 24, bn: pc(24) },
          ] },
        { type: "p", text: x(
          "The abstracts themselves stood at 20%. Against summaries written by experts for a medical journal, the odds of a generalised claim were almost five times as high for the three models compared. The models tested are already old, and the next ones may do better or worse. That is the point: the name on the tool is no evidence. Your own comparison is.",
          "Vetë abstraktet ishin te 20%. Përballë përmbledhjeve të shkruara nga ekspertë për një revistë mjekësore, shanset e tri modeleve për një pohim të përgjithësuar ishin gati pesë herë më të larta. Modelet e provuara janë tashmë të vjetra, dhe të ardhmet mund të dalin më mirë ose më keq. Pikërisht kjo është puna: emri i mjetit nuk është provë. Krahasimi yt është.",
          "Die Abstracts selbst lagen bei 20 %. Gegenüber Zusammenfassungen von Fachleuten für eine medizinische Zeitschrift war die Chance dreier Modelle auf eine verallgemeinerte Aussage fast fünfmal so hoch. Die geprüften Modelle sind bereits alt, die nächsten können besser oder schlechter sein. Genau darum geht es: Der Name des Werkzeugs ist kein Beleg. Ihr eigener Vergleich ist einer.") },
      ],
      note: x(
        "Peters and Chin-Yee (2025), table 2: the share is counted per 100 abstracts, for the six models tested with both requests. Odds ratios 1.90 (1.11–3.26) for the request and 4.85 (3.06–7.70) against experts. Conflict of interest: this review is made with Claude, one of the products tested. The issue recommends no product.",
        "Peters dhe Chin-Yee (2025), tabela 2: pjesa numërohet për 100 abstrakte, te gjashtë modelet e provuara me të dyja kërkesat. Raporte shansesh 1,90 (1,11–3,26) për kërkesën dhe 4,85 (3,06–7,70) ndaj ekspertëve. Konflikt interesi: kjo revistë bëhet me Claude, një nga produktet e provuara. Numri nuk rekomandon asnjë produkt.",
        "Peters und Chin-Yee (2025), Tabelle 2: Der Anteil zählt je 100 Abstracts, für die sechs mit beiden Bitten geprüften Modelle. Odds Ratios 1,90 (1,11–3,26) für die Bitte und 4,85 (3,06–7,70) gegenüber Fachleuten. Interessenkonflikt: Dieses Heft entsteht mit Claude, einem der geprüften Produkte. Die Ausgabe empfiehlt kein Produkt."),
      source: ["aisummary-peters-2025"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Four ways", "Katër mënyra", "Vier Arten,"), x("to go wrong", "për të gabuar", "falsch zu liegen")],
      lead: x(
        "A summary can fail in four ways, and each is found differently. Two put something false in, and two take something away. Whoever only asks “is anything here wrong?” finds the first two. The other two show up only when somebody asks what the original said that is no longer there.",
        "Një përmbledhje mund të dështojë në katër mënyra, dhe secila gjendet ndryshe. Dy fusin diçka të pavërtetë dhe dy heqin diçka. Kush pyet vetëm „a ka këtu diçka të gabuar?“, gjen dy të parat. Dy të tjerat dalin vetëm kur dikush pyet çfarë thoshte origjinali që nuk është më aty.",
        "Eine Zusammenfassung kann auf vier Arten versagen, und jede findet man anders. Zwei bringen Falsches hinein, zwei nehmen etwas weg. Wer nur fragt „Ist hier etwas falsch?“, findet die ersten beiden. Die anderen zeigen sich erst, wenn jemand fragt, was im Original stand und nun fehlt."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Invented", "E shpikur", "Erfunden"), p: x("Nothing in the source supports it. Ask for the place in the text.", "Asgjë në burim nuk e mbështet. Kërko vendin në tekst.", "Nichts in der Quelle stützt es. Nach der Stelle im Text fragen.") },
          { h: x("Wrong", "E gabuar", "Falsch"), p: x("It is in the source, but differently: a date, a name, a “not”.", "Është në burim, por ndryshe: një datë, një emër, një „jo“.", "Es steht in der Quelle, aber anders: ein Datum, ein Name, ein „nicht“.") },
          { h: x("Left out", "E lënë jashtë", "Weggelassen"), p: x("A task, an objection, an open question. Read the source first, then look for it.", "Një detyrë, një kundërshtim, një pyetje e hapur. Lexo së pari burimin, pastaj kërkoje.", "Eine Aufgabe, ein Einwand, eine offene Frage. Erst die Quelle lesen, dann danach suchen.") },
          { h: x("Overstated", "E tepruar", "Überzogen"), p: x("The limit is gone. Look for “some”, “in 2025”, “may”, “not yet”.", "Kufiri ka ikur. Kërko „disa“, „në 2025“, „mund“, „ende jo“.", "Die Grenze fehlt. Nach „einige“, „2025“, „kann“, „noch nicht“ suchen.") },
        ] },
        { type: "p", text: x(
          "How little it takes, public broadcasters showed in 2025 with a chatbot's answer. It said that of 219 extreme weather events analysed, climate change had intensified 25. The source had counted 219, but had been able to study only 29; of those it was 25. One lost number, and almost all becomes about one in nine.",
          "Sa pak duhet, e treguan mediat publike në 2025 me përgjigjen e një chatbot-i. Ai tha se nga 219 ngjarje ekstreme të motit të analizuara, ndryshimi i klimës kishte forcuar 25. Burimi kishte numëruar 219, por kishte mundur të studionte vetëm 29; prej tyre ishin 25. Një numër i humbur, dhe gati të gjitha bëhen rreth një në nëntë.",
          "Wie wenig genügt, zeigten öffentlich-rechtliche Sender 2025 an der Antwort eines Chatbots. Von 219 untersuchten Extremwetterereignissen habe der Klimawandel 25 verstärkt. Die Quelle hatte 219 gezählt, aber nur 29 untersuchen können; von diesen waren es 25. Eine verlorene Zahl, und aus fast allen wird etwa eines von neun.") },
      ],
      note: x(
        "The four ways are the editors' grouping of the error types in Peters and Chin-Yee (2025) and Grolleau et al. (2026). The weather example is in EBU and BBC (2025), a check of 2,709 answers to news questions: 14% had a serious problem with missing context, 20% with accuracy. Those are answers, not summaries of a given document.",
        "Katër mënyrat janë grupim i redaksisë i llojeve të gabimeve te Peters dhe Chin-Yee (2025) dhe Grolleau et al. (2026). Shembulli i motit është te EBU dhe BBC (2025), një kontroll i 2.709 përgjigjeve për pyetje lajmesh: 14% kishin problem serioz me kontekst që mungon, 20% me saktësinë. Ato janë përgjigje, jo përmbledhje të një dokumenti të dhënë.",
        "Die vier Arten fassen die Fehlertypen bei Peters und Chin-Yee (2025) und Grolleau et al. (2026) zusammen; die Gruppierung ist von der Redaktion. Das Wetterbeispiel steht bei EBU und BBC (2025), einer Prüfung von 2.709 Antworten auf Nachrichtenfragen: 14 % hatten ein ernstes Problem mit fehlendem Kontext, 20 % mit der Richtigkeit. Es sind Antworten, keine Zusammenfassungen eines Dokuments."),
      source: ["aisummary-ebu-2025", "aisummary-peters-2025", "aisummary-grolleau-2026"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("What is missing", "Ajo që mungon", "Was fehlt,"), x("is hard to see", "shihet vështirë", "sieht man schwer")],
      lead: x(
        "In 2025, an AI wrote draft summaries of hospital stays in one American hospital unit, with links to the source. The treating doctors checked them. They used text from the draft in 57% of 384 discharges and gave feedback on 100 summaries. Something relevant was missing in 25. Something was invented in two.",
        "Në 2025, një AI shkroi drafte përmbledhjesh për qëndrimet në një repart të një spitali amerikan, me lidhje te burimi. Mjekët që i mjekonin pacientët i kontrolluan. Ata përdorën tekst nga drafti në 57% të 384 daljeve nga spitali dhe dhanë vlerësim për 100 përmbledhje. Në 25 mungonte diçka e rëndësishme. Në dy kishte diçka të shpikur.",
        "2025 schrieb eine KI auf einer Station eines US-Krankenhauses Entwürfe für Zusammenfassungen von Aufenthalten, mit Verweisen auf die Quelle. Die behandelnden Ärzte prüften sie. Sie nutzten bei 57 % von 384 Entlassungen Text aus dem Entwurf und bewerteten 100 Zusammenfassungen. In 25 fehlte etwas Wichtiges. In zweien war etwas erfunden."),
      blocks: [
        { type: "hbars", max: 50, source: ["aisummary-grolleau-2026"],
          label: x("Errors the doctors reported, % of 100 unedited AI summaries, USA 2025", "Gabimet që raportuan mjekët, % e 100 përmbledhjeve të paredaktuara të AI-së, SHBA 2025", "Von Ärzten gemeldete Fehler, % von 100 unbearbeiteten KI-Zusammenfassungen, USA 2025"),
          items: [
            { k: x("Something left out", "Diçka e lënë jashtë", "Etwas weggelassen"), v: 25, n: pc(25), alert: true },
            { k: x("Something wrong", "Diçka e gabuar", "Etwas falsch"), v: 20, n: pc(20) },
            { k: x("Something invented", "Diçka e shpikur", "Etwas erfunden"), v: 2, n: pc(2) },
          ] },
        { type: "p", text: x(
          "In 88 cases the doctors saw no potential for harm. What was missing was often an open doubt, a stable illness or a test still to be done. The authors note that an invention can be checked against the source, while an omission needs someone who knows what matters. Most of the doctors felt they saved time; the clock showed little.",
          "Në 88 raste mjekët nuk panë mundësi dëmi. Ajo që mungonte ishte shpesh një dyshim i hapur, një sëmundje e qëndrueshme ose një analizë për t'u bërë. Autorët vënë re se një shpikje kontrollohet me burimin, kurse një lënie jashtë kërkon dikë që e di çfarë ka rëndësi. Në shumicën e vlerësimeve mjekët ndien se kursyen kohë; ora tregoi pak.",
          "In 88 Fällen sahen die Ärzte kein Schadenspotenzial. Es fehlte oft ein offener Zweifel, eine stabile Erkrankung oder eine noch ausstehende Untersuchung. Die Autoren merken an, dass sich eine Erfindung an der Quelle prüfen lässt, eine Auslassung aber jemanden braucht, der weiß, was zählt. Meist hatten die Ärzte das Gefühl, Zeit zu sparen; die Uhr zeigte wenig.") },
        { type: "p", text: x(
          "A second study read 12,999 sentences of AI notes from medical consultations. Omissions were again the more common error, but an invented sentence was serious more often: 44% against 17%.",
          "Një studim i dytë lexoi 12.999 fjali shënimesh të AI-së nga vizita mjekësore. Lëniet jashtë ishin sërish gabimi më i shpeshtë, por një fjali e shpikur ishte më shpesh e rëndë: 44% kundrejt 17%.",
          "Eine zweite Studie las 12.999 Sätze aus KI-Notizen zu Arztgesprächen. Auslassungen waren wieder der häufigere Fehler, doch ein erfundener Satz war öfter schwerwiegend: 44 % gegenüber 17 %.") },
      ],
      note: x(
        "Grolleau et al. (2026): one unit, 11 physicians, no control group, voluntary feedback; the share is counted per summary, and one can hold several errors. Nobody counted the errors in human summaries there. Asgari et al. (2025): one model, GPT-4; all authors worked for a company that sells such notes. Neither study is about offices.",
        "Grolleau et al. (2026): një repart, 11 mjekë, pa grup kontrolli, vlerësim vullnetar; pjesa numërohet për përmbledhje, dhe një përmbledhje mund të ketë disa gabime. Askush nuk numëroi aty gabimet e përmbledhjeve njerëzore. Asgari et al. (2025): një model, GPT-4; të gjithë autorët punonin për një kompani që shet shënime të tilla. Asnjëri studim nuk flet për zyrat.",
        "Grolleau et al. (2026): eine Station, 11 Ärzte, keine Kontrollgruppe, freiwillige Rückmeldung; der Anteil zählt je Zusammenfassung, Mehrfachfehler möglich. Fehler in menschlichen Zusammenfassungen wurden dort nicht gezählt. Asgari et al. (2025): ein Modell, GPT-4; alle Autoren arbeiteten für eine Firma, die solche Notizen anbietet. Keine der Studien betrifft Büros."),
      source: ["aisummary-grolleau-2026", "aisummary-asgari-2025"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Ten summaries,", "Dhjetë përmbledhje,", "Zehn Texte,"), x("one afternoon", "një pasdite", "ein Nachmittag")],
      lead: x(
        "Before a team relies on summaries, it can find out what they lose. Take ten documents that somebody knows well. That person writes down, before seeing any summary, the five things that must not be missing. Then the tool summarises, and the list is ticked off. The order matters: whoever reads the summary first easily takes it for complete.",
        "Para se një ekip të mbështetet te përmbledhjet, mund të zbulojë çfarë humbasin ato. Merr dhjetë dokumente që dikush i njeh mirë. Ai shkruan, para se të shohë ndonjë përmbledhje, pesë gjërat që nuk duhet të mungojnë. Pastaj mjeti përmbledh, dhe lista shënohet. Radha ka rëndësi: kush lexon së pari përmbledhjen, lehtë e merr për të plotë.",
        "Bevor ein Team sich auf Zusammenfassungen verlässt, kann es feststellen, was sie verlieren. Nehmen Sie zehn Dokumente, die jemand gut kennt. Diese Person notiert, bevor sie eine Zusammenfassung sieht, fünf Dinge, die nicht fehlen dürfen. Dann fasst das Werkzeug zusammen, und die Liste wird abgehakt. Die Reihenfolge zählt: Wer zuerst die Zusammenfassung liest, hält sie leicht für vollständig."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Missing", "Mungojnë", "Fehlt"), p: x("how many of the 50 points on the lists are not there", "sa nga 50 pikat e listave nuk janë aty", "wie viele der 50 Punkte auf den Listen nicht da sind") },
          { h: x("Overstated", "Të tepruara", "Überzogen"), p: x("sentences without the limit the original gave", "fjali pa kufirin që jepte origjinali", "Sätze ohne die Grenze, die das Original nannte") },
          { h: x("Wrong or invented", "Të gabuara a të shpikura", "Falsch oder erfunden"), p: x("numbers, names, dates and quotes with no matching place", "numra, emra, data e citime pa vend përkatës në tekst", "Zahlen, Namen, Daten und Zitate ohne passende Stelle") },
          { h: x("Serious", "Të rënda", "Schwer"), p: x("errors that would have changed what the reader does", "gabime që do ta ndryshonin atë që bën lexuesi", "Fehler, die das Handeln geändert hätten") },
          { h: x("Time", "Koha", "Zeit"), p: x("minutes for the check, next to the minutes saved", "minutat për kontrollin, pranë minutave të kursyera", "Minuten für die Prüfung neben den gesparten") },
        ] },
        { type: "p", text: x(
          "Then change the request, not only the tool. In the study of medical notes, precise rules went along with fewer errors: keep the quantities, record every “no”, write “unknown” where nothing was said. Between two versions, serious omissions in 25 notes fell from 24 to 10. That is little text and one test, but it can be repeated at any desk.",
          "Pastaj ndrysho kërkesën, jo vetëm mjetin. Te studimi i shënimeve mjekësore, rregullat e sakta shkuan bashkë me më pak gabime: ruaj sasitë, shëno çdo „jo“, shkruaj „e panjohur“ ku nuk u tha gjë. Mes dy versioneve, lëniet e rënda jashtë në 25 shënime ranë nga 24 në 10. Është pak tekst dhe një provë e vetme, por përsëritet në çdo tryezë.",
          "Dann die Bitte ändern, nicht nur das Werkzeug. In der Studie zu Arztnotizen gingen genaue Regeln mit weniger Fehlern einher: Mengen behalten, jedes „Nein“ festhalten, „unbekannt“ schreiben, wo nichts gesagt wurde. Zwischen zwei Fassungen fielen schwere Auslassungen in 25 Notizen von 24 auf 10. Das ist wenig Text und ein Test, lässt sich aber an jedem Schreibtisch wiederholen.") },
      ],
      note: x(
        "The count is the editors' proposal, not tested; ten documents show a pattern, not a rate. The order follows from the omissions in Grolleau et al. (2026). Asgari et al. (2025), experiments 3 and 8: several things in the request changed at once, so no single rule can be credited. Count again when the tool or its version changes.",
        "Numërimi është propozim i redaksisë, i paprovuar; dhjetë dokumente tregojnë një prirje, jo një shkallë. Radha rrjedh nga lëniet jashtë te Grolleau et al. (2026). Asgari et al. (2025), eksperimentet 3 dhe 8: në kërkesë ndryshuan disa gjëra njëherësh, ndaj asnjë rregull i vetëm nuk mund të marrë meritën. Numëro sërish kur ndryshon mjeti ose versioni.",
        "Die Zählung ist ein Vorschlag der Redaktion, nicht geprüft; zehn Dokumente zeigen ein Muster, keine Quote. Die Reihenfolge folgt aus den Auslassungen bei Grolleau et al. (2026). Asgari et al. (2025), Experimente 3 und 8: In der Bitte änderte sich mehreres zugleich, keine einzelne Regel lässt sich hervorheben. Bei neuem Werkzeug oder neuer Version neu zählen."),
      source: ["aisummary-asgari-2025", "aisummary-grolleau-2026"],
    },
    {
      id: "tool", tool: "/tools/fmea/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("How a summary", "Si dështon", "Wie Kurzfassungen"), x("fails", "një përmbledhje", "versagen")],
      lead: x(
        "FMEA lists for each step of a process how it can fail, what follows and why, and scores severity, occurrence and detection from 1 to 10. Enter “summarise” as a step. Omissions usually get a poor score for detection, because the reader has nothing to notice. That puts them at the top, where the action belongs.",
        "FMEA rendit për çdo hap të një procesi si mund të dështojë, çfarë pason dhe pse, dhe vlerëson rëndësinë, shpeshtësinë dhe zbulimin nga 1 deri 10. Fute „përmbledhjen“ si hap. Lëniet jashtë zakonisht marrin vlerësim të dobët te zbulimi, sepse lexuesi nuk ka çfarë të vërejë. Kjo i ngjit lart, aty ku duhet veprimi.",
        "Die FMEA listet für jeden Prozessschritt, wie er versagen kann, was folgt und warum, und bewertet Bedeutung, Auftreten und Entdeckung von 1 bis 10. Tragen Sie „Zusammenfassen“ als Schritt ein. Auslassungen schneiden bei der Entdeckung meist schlecht ab, weil dem Leser nichts auffallen kann. Das rückt sie nach oben, wo die Maßnahme hingehört."),
      blocks: [
        { type: "form", items: [
          { h: x("Document and use", "Dokumenti dhe përdorimi", "Dokument und Zweck"), hint: x("what is summarised, and who decides something with it", "çfarë përmblidhet, dhe kush vendos diçka me të", "was zusammengefasst wird und wer damit etwas entscheidet") },
          { h: x("Must survive", "Duhet të mbijetojë", "Muss bleiben"), hint: x("five points, written before the summary is read", "pesë pika, të shkruara para se të lexohet përmbledhja", "fünf Punkte, notiert, bevor die Zusammenfassung gelesen wird") },
          { h: x("Failure and effect", "Dështimi dhe pasoja", "Fehler und Folge"), hint: x("invented, wrong, left out, overstated; what the reader would then do", "e shpikur, e gabuar, e lënë jashtë, e tepruar; çfarë do të bënte lexuesi", "erfunden, falsch, weggelassen, überzogen; was der Leser dann täte") },
          { h: x("Check", "Kontrolli", "Prüfung"), hint: x("every number, name and “not” found in the source, with its page", "çdo numër, emër dhe „jo“ i gjetur në burim, me faqen", "jede Zahl, jeder Name, jedes „nicht“ in der Quelle gefunden, mit Seite") },
          { h: x("Label", "Etiketa", "Kennzeichnung"), hint: x("“AI summary, checked by …”, with a link to the original", "„përmbledhje e AI-së, kontrolluar nga …“, me lidhje te origjinali", "„KI-Zusammenfassung, geprüft von …“, mit Link zum Original") },
          { h: x("Never by summary alone", "Kurrë vetëm nga përmbledhja", "Nie nur nach Kurzfassung"), hint: x("contracts, complaints, safety, personnel: read the original", "kontrata, ankesa, siguri, personel: lexo origjinalin", "Verträge, Beschwerden, Sicherheit, Personal: Original lesen") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, not tested. That omissions are hard to detect follows from Grolleau et al. (2026); the score for your process is yours to give. FMEA is the subject of No. 28, checking an AI's sources of No. 96, transcripts of No. 126. Put confidential documents only into tools your organisation has approved.",
        "Formulari është propozim i redaksisë, i paprovuar. Që lëniet jashtë zbulohen vështirë, rrjedh nga Grolleau et al. (2026); vlerësimin për procesin tënd e jep ti. FMEA është tema e Nr. 28, kontrolli i burimeve të AI-së e Nr. 96, transkriptet e Nr. 126. Dokumentet konfidenciale futi vetëm në mjete që i ka miratuar organizata jote.",
        "Das Formular ist ein Vorschlag der Redaktion, nicht geprüft. Dass Auslassungen schwer zu entdecken sind, folgt aus Grolleau et al. (2026); die Bewertung für Ihren Prozess geben Sie. FMEA ist Thema von Nr. 28, die Prüfung von KI-Quellen von Nr. 96, Transkripte von Nr. 126. Vertrauliches gehört nur in Werkzeuge, die Ihr Unternehmen freigegeben hat."),
      source: ["aisummary-grolleau-2026"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
