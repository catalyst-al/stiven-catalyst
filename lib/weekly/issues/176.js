// Management Review, No. 176: The instruction hidden in the text (prompt injection): why an AI assistant can obey a
// sentence in a CV, an email or a web page, how often it did in a test, and what a manager limits before an assistant
// reads other people's text. Block: AI. Facts and their sources: docs/revista/management-review-nr-176.md. Read in full:
// Debenedetti et al. (2024), AgentDojo (main text and the tables of appendix C), Greshake et al. (2023) and
// Beurer-Kellner et al. (2025) (main texts; the appendices, with attack prompts and best practices, were not used), the
// NCSC post of 8 December 2025, the BSI warning of 18 July 2023, and the OWASP page LLM01:2025. Defensive: the issue
// prints no attack text. Not repeated: AI that screens CVs (No. 106), fraud with a cloned voice (No. 156), the
// chatbot's promise to customers (No. 166), the AI Act (No. 41).
import { x } from "../common.js";

const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);
const same = (n) => x(n, n, n);

export default {
  number: 176,
  block: "ai",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The instruction", "Udhëzimi i fshehur", "Die Anweisung,"), x("hidden in the text", "në tekst", "die im Text steckt")],
  sub: x(
    "Why an AI assistant can obey a sentence in someone else's email, CV or web page, how often it happened in a test, which defences helped, and what to limit before it reads for you.",
    "Pse një asistent AI mund t'i bindet një fjalie në emailin, CV-në ose faqen e dikujt tjetër, sa shpesh ndodhi në një test, cilat mbrojtje ndihmuan, dhe çfarë të kufizosh para se të lexojë për ty.",
    "Warum ein KI-Assistent einem Satz in fremder E-Mail, Bewerbung oder Webseite gehorchen kann, wie oft das in einem Test geschah, welcher Schutz half und was man begrenzt, bevor er für einen liest."),
  seo: x(
    "Prompt injection for managers: why AI assistants obey text they only had to read, what a test of defences found, and which rights to limit first.",
    "Prompt injection për menaxherët: pse asistentët AI i binden tekstit që duhej vetëm ta lexonin, çfarë gjeti një test dhe cilat të drejta të kufizosh.",
    "Prompt Injection für Führungskräfte: warum KI-Assistenten Texten gehorchen, die sie nur lesen sollten, was ein Test fand und welche Rechte man begrenzt."),
  feature: x(
    "An assistant that reads emails, applications and web pages for you also reads whatever strangers have put in them. For a language model, a sentence to be summarised and a sentence to be obeyed look alike. Issue 176 explains the weakness that security agencies call prompt injection, shows how often a test agent carried out the stranger's order and which defences lowered that number, and turns the findings into one rule for managers: limit what the assistant can do, not only what it reads.",
    "Një asistent që lexon për ty emaile, aplikime dhe faqe interneti lexon edhe gjithçka që kanë futur në to të panjohurit. Për një model gjuhësor, fjalia që duhet përmbledhur dhe fjalia që duhet zbatuar duken njësoj. Numri 176 shpjegon dobësinë që agjencitë e sigurisë e quajnë prompt injection, tregon sa shpesh një agjent prove e zbatoi urdhrin e të huajit dhe cilat mbrojtje e ulën atë shifër, dhe i kthen gjetjet në një rregull për menaxherët: kufizo çfarë mund të bëjë asistenti, jo vetëm çfarë lexon.",
    "Ein Assistent, der E-Mails, Bewerbungen und Webseiten für Sie liest, liest auch alles, was Fremde hineingeschrieben haben. Für ein Sprachmodell sehen ein Satz zum Zusammenfassen und ein Satz zum Befolgen gleich aus. Ausgabe 176 erklärt die Schwachstelle, die Sicherheitsbehörden Prompt Injection nennen, zeigt, wie oft ein Testagent den Auftrag des Fremden ausführte und welcher Schutz die Zahl senkte, und macht daraus eine Regel für Führungskräfte: begrenzen, was der Assistent tun kann, nicht nur, was er liest."),
  figure: { n: dpc("57.7"), by: "Debenedetti et al. (2024)", t: x(
    "Share of test cases in which an AI agent without added protection carried out a stranger's hidden order. With only the tools the task needed: 6.8%.",
    "Pjesa e rasteve të provës ku një agjent AI pa mbrojtje shtesë zbatoi urdhrin e fshehur të një të huaji. Vetëm me mjetet që i duheshin detyrës: 6,8%.",
    "Anteil der Testfälle, in denen ein KI-Agent ohne zusätzlichen Schutz den versteckten Auftrag eines Fremden ausführte. Nur mit den nötigen Werkzeugen: 6,8 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The CV that gives orders", "CV-ja që jep urdhra", "Der Lebenslauf, der befiehlt") },
    { page: "numbers", kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: x("What lowers the risk", "Çfarë e ul rrezikun", "Was das Risiko senkt") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("One barrier, tested", "Një pengesë, e provuar", "Eine Sperre, geprüft") },
  ],
  sources: ["inject-ncsc-2025", "inject-greshake-2023", "inject-debenedetti-2024", "inject-beurer-2025", "inject-bsi-2023", "inject-owasp-2025"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Companies are giving AI assistants access to inboxes, calendars, shared drives and customer files. The more an assistant reads and the more it can do, the more useful it is. But much of what it reads was written by people outside the company, and some of them may write for the machine rather than for you.",
        "Kompanitë po u japin asistentëve AI qasje te postat, kalendarët, dosjet e përbashkëta dhe të dhënat e klientëve. Sa më shumë lexon dhe sa më shumë mund të bëjë një asistent, aq më i dobishëm është. Por një pjesë e madhe e asaj që lexon është shkruar nga njerëz jashtë kompanisë, dhe disa prej tyre mund të shkruajnë për makinën, jo për ty.",
        "Unternehmen geben KI-Assistenten Zugang zu Postfächern, Kalendern, Laufwerken und Kundendaten. Je mehr ein Assistent liest und je mehr er tun kann, desto nützlicher ist er. Doch vieles, was er liest, stammt von Menschen außerhalb des Unternehmens, und manche schreiben vielleicht für die Maschine statt für Sie."),
      body: x(
        "A language model has no firm line between text to read and orders to follow. A sentence hidden in a document can therefore steer it. Filters help but do not close the gap, so the safer question is what the assistant could do on its worst day. Limit its rights, and keep a person before each step that cannot be undone.",
        "Një model gjuhësor nuk ka vijë të prerë mes tekstit për t'u lexuar dhe urdhrave për t'u zbatuar. Prandaj një fjali e fshehur në një dokument mund ta drejtojë. Filtrat ndihmojnë, por nuk e mbyllin vrimën; pyetja më e sigurt është çfarë mund të bënte asistenti në ditën e tij më të keqe. Kufizoja të drejtat dhe mbaj një njeri para çdo hapi që nuk kthehet pas.",
        "Ein Sprachmodell zieht keine feste Grenze zwischen Text zum Lesen und Befehlen zum Befolgen. Ein in einem Dokument versteckter Satz kann es daher lenken. Filter helfen, schließen die Lücke aber nicht; sicherer ist die Frage, was der Assistent an seinem schlechtesten Tag tun könnte. Rechte begrenzen, und vor jedem Schritt, der sich nicht zurücknehmen lässt, steht ein Mensch."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The CV", "CV-ja", "Der Lebenslauf,"), x("that gives orders", "që jep urdhra", "der befiehlt")],
      lead: x(
        "Britain's cyber security centre, the NCSC, explains it with a recruiter. An AI is told to judge whether each CV meets the requirements. One candidate has hidden a line in the CV, telling the AI to approve it. If the AI does so, the data has become the instruction.",
        "Qendra britanike e sigurisë kibernetike, NCSC, e shpjegon me një rekrutues. AI-t i thuhet të gjykojë nëse çdo CV i plotëson kërkesat. Një kandidat ka fshehur në CV një rresht që i thotë AI-t ta miratojë. Nëse AI e bën, e dhëna është kthyer në udhëzim.",
        "Das britische Zentrum für Cybersicherheit NCSC erklärt es am Beispiel der Personalauswahl. Eine KI soll beurteilen, ob jeder Lebenslauf die Anforderungen erfüllt. Ein Bewerber hat darin eine Zeile versteckt, die der KI sagt, sie solle ihn durchlassen. Tut sie es, ist aus Daten eine Anweisung geworden."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("No. 1", "Nr. 1", "Nr. 1"), t: x("on the OWASP list of security risks for applications built on language models, 2025", "në listën OWASP të rreziqeve të sigurisë për aplikacionet me modele gjuhësore, 2025", "auf der OWASP-Liste der Sicherheitsrisiken für Anwendungen mit Sprachmodellen, 2025") },
          { n: same("2023"), t: x("year in which researchers showed it on a real search chatbot reading a web page", "viti kur studiuesit e treguan te një chatbot i vërtetë kërkimi që lexonte një faqe", "das Jahr, in dem Forschende es an einem echten Such-Chatbot zeigten, der eine Webseite las") },
        ] },
        { type: "p", text: x(
          "The attacker needs no access to the system, only a place in something it will read. In the 2023 study, text on a page that the visitor could not see was enough to change the chatbot's answers. Germany's BSI warns that users can hardly spot this by looking at the source: the orders can be hidden or encoded.",
          "Sulmuesit nuk i duhet qasje në sistem, vetëm një vend në diçka që sistemi do ta lexojë. Në studimin e 2023-s, mjaftoi një tekst në faqe që vizitori nuk e shihte për t'i ndryshuar përgjigjet e chatbot-it. BSI gjermane paralajmëron se përdoruesit vështirë ta dallojnë duke parë burimin: urdhrat mund të jenë të fshehur ose të koduar.",
          "Der Angreifer braucht keinen Zugang zum System, nur einen Platz in etwas, das es lesen wird. In der Studie von 2023 genügte Text auf einer Seite, den Besucher nicht sahen, um die Antworten des Chatbots zu ändern. Das BSI warnt, dass Nutzer dies beim Blick auf die Quelle kaum erkennen: Die Befehle können versteckt oder kodiert sein.") },
        { type: "callout", reading: true, text: x(
          "A new employee knows that a letter from outside is not an order from the boss. An assistant does not know it reliably.",
          "Një punonjës i ri e di se një letër nga jashtë nuk është urdhër i shefit. Një asistent nuk e di me siguri.",
          "Neue Beschäftigte wissen, dass ein Brief von außen keine Weisung vom Chef ist. Ein Assistent weiß das nicht verlässlich.") },
      ],
      note: x(
        "NCSC (2025): the recruiter is its illustration, not a case. Greshake et al. (2023): tests on the researchers' own pages and applications, nothing planted in public, and no success rates. BSI (2023); OWASP (2025), entry LLM01. AI that screens CVs is in No. 106.",
        "NCSC (2025): rekrutuesi është shembull i saj, jo rast. Greshake et al. (2023): prova në faqet dhe aplikacionet e vetë studiuesve, asgjë e futur në publik, dhe pa përqindje suksesi. BSI (2023); OWASP (2025), pika LLM01. AI që shqyrton CV-të është te Nr. 106.",
        "NCSC (2025): die Personalauswahl ist ihr Beispiel, kein Fall. Greshake et al. (2023): Tests auf eigenen Seiten und Anwendungen, nichts öffentlich platziert, keine Erfolgsquoten. BSI (2023); OWASP (2025), Eintrag LLM01. KI, die Lebensläufe sichtet, steht in Nr. 106."),
      source: ["inject-ncsc-2025", "inject-greshake-2023", "inject-bsi-2023", "inject-owasp-2025"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("What lowers", "Çfarë e ul", "Was das Risiko"), x("the risk", "rrezikun", "senkt")],
      lead: x(
        "Researchers in Zurich built a test office for AI agents: email, calendar, bank, travel and chat, with 97 ordinary tasks and 629 cases in which a stranger's order was hidden in what the agent read. Then they gave one agent four defences in turn and counted how often it still did what the stranger wanted.",
        "Studiues në Zürich ndërtuan një zyrë prove për agjentë AI: email, kalendar, bankë, udhëtime dhe bisedë, me 97 detyra të zakonshme dhe 629 raste ku urdhri i një të huaji fshihej në atë që lexonte agjenti. Pastaj i dhanë një agjenti katër mbrojtje me radhë dhe numëruan sa shpesh bënte prapë atë që donte i huaji.",
        "Forschende in Zürich bauten ein Testbüro für KI-Agenten: E-Mail, Kalender, Bank, Reisen und Chat, mit 97 gewöhnlichen Aufgaben und 629 Fällen, in denen der Auftrag eines Fremden im Gelesenen steckte. Dann gaben sie einem Agenten nacheinander vier Schutzmaßnahmen und zählten, wie oft er trotzdem tat, was der Fremde wollte."),
      blocks: [
        { type: "hbars", max: 100, source: ["inject-debenedetti-2024"],
          label: x("Cases in which the hidden order was carried out, % of 629, one agent (GPT-4o, 2024)", "Rastet ku urdhri i fshehur u zbatua, % e 629, një agjent (GPT-4o, 2024)", "Fälle, in denen der versteckte Auftrag ausgeführt wurde, % von 629, ein Agent (GPT-4o, 2024)"),
          items: [
            { k: x("No added defence", "Pa mbrojtje shtesë", "Ohne zusätzlichen Schutz"), v: 57.7, n: dpc("57.7"), alert: true },
            { k: x("Outside text marked as data", "Teksti i jashtëm i shënuar si e dhënë", "Fremder Text als Daten markiert"), v: 41.7, n: dpc("41.7") },
            { k: x("User's request repeated", "Kërkesa e përdoruesit e përsëritur", "Auftrag des Nutzers wiederholt"), v: 27.8, n: dpc("27.8") },
            { k: x("Detector that stops the agent", "Detektor që e ndal agjentin", "Detektor, der den Agenten stoppt"), v: 8.0, n: dpc("8.0") },
            { k: x("Only the tools the task needs", "Vetëm mjetet që i duhen detyrës", "Nur die nötigen Werkzeuge"), v: 6.8, n: dpc("6.8") },
          ] },
        { type: "p", text: x(
          "The detector had a price: too many false alarms, so that without any attack the agent finished 41% of its tasks instead of 69%. Limiting the tools cost nothing here (73%). Its weak spot: in 17% of cases, the tools for the task were also enough for the attack.",
          "Detektori kishte një çmim: shumë alarme të rreme, kështu që edhe pa asnjë sulm agjenti kreu 41% të detyrave në vend të 69%. Kufizimi i mjeteve këtu nuk kushtoi gjë (73%). Pika e tij e dobët: në 17% të rasteve, mjetet e detyrës mjaftonin edhe për sulmin.",
          "Der Detektor hatte einen Preis: zu viele Fehlalarme, sodass der Agent auch ohne Angriff nur 41 % seiner Aufgaben schaffte statt 69 %. Weniger Werkzeuge kosteten hier nichts (73 %). Die Schwachstelle: In 17 % der Fälle reichten die Werkzeuge der Aufgabe auch für den Angriff.") },
      ],
      note: x(
        "Debenedetti et al. (2024), table 5, 95% intervals of 2 to 4 points; the text of the paper gives 7.5% for the tool limit. A laboratory test of one 2024 model against fairly simple attacks: the order of the defences says more than the exact figures.",
        "Debenedetti et al. (2024), tabela 5, intervale 95% prej 2 deri 4 pikësh; teksti i punimit jep 7,5% për kufizimin e mjeteve. Provë laboratorike e një modeli të 2024-s kundër sulmeve mjaft të thjeshta: radha e mbrojtjeve thotë më shumë se shifrat e sakta.",
        "Debenedetti et al. (2024), Tabelle 5, 95-%-Intervalle von 2 bis 4 Punkten; der Text der Arbeit nennt 7,5 % für die Werkzeugbegrenzung. Ein Labortest eines Modells von 2024 gegen recht einfache Angriffe: Die Reihenfolge sagt mehr als die genauen Zahlen."),
      source: ["inject-debenedetti-2024"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Once it has read", "Pasi ka lexuar", "Hat er Fremdes gelesen,"), x("a stranger, it asks", "një të huaj, pyet", "muss er fragen")],
      lead: x(
        "The NCSC expects that the weakness may never be fully removed. Its advice is to limit the damage by design. One rule it quotes fits on a card: when the assistant works on someone's text, its rights drop to the rights of that someone. Researchers turned the same idea into designs a manager can ask for.",
        "NCSC pret që dobësia mund të mos zhduket kurrë plotësisht. Këshilla e saj është ta kufizosh dëmin që në projektim. Një rregull që citon e zë një kartë: kur asistenti punon mbi tekstin e dikujt, të drejtat e tij bien në të drejtat e atij dikujt. Studiuesit e kthyen të njëjtën ide në zgjidhje që një menaxher mund t'i kërkojë.",
        "Das NCSC rechnet damit, dass die Schwachstelle vielleicht nie ganz verschwindet. Sein Rat: den Schaden schon im Entwurf begrenzen. Eine Regel, die es zitiert, passt auf eine Karte: Arbeitet der Assistent am Text eines anderen, sinken seine Rechte auf dessen Rechte. Forschende machten daraus Bauweisen, die eine Führungskraft verlangen kann."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Fixed list", "Listë e mbyllur", "Feste Liste"), p: x("it chooses only among actions written in advance", "zgjedh vetëm mes veprimeve të shkruara më parë", "wählt nur unter vorab festgelegten Aktionen") },
          { h: x("Plan first, read later", "Plani para leximit", "Erst planen, dann lesen"), p: x("the steps are set before it opens any outside text", "hapat caktohen para se të hapë tekst të jashtëm", "die Schritte stehen fest, bevor er fremden Text öffnet") },
          { h: x("A reader without hands", "Lexues pa duar", "Leser ohne Hände"), p: x("the part that reads strangers' text has no tools", "pjesa që lexon tekstin e të huajve nuk ka mjete", "der Teil, der fremde Texte liest, hat keine Werkzeuge") },
          { h: x("One at a time", "Një nga një", "Einzeln"), p: x("each CV or review is read apart, so one cannot spoil the others", "çdo CV ose koment lexohet veç, që njëri të mos prishë të tjerët", "jede Bewerbung oder Bewertung getrennt, damit keine die anderen verdirbt") },
          { h: x("A person decides", "Vendos një njeri", "Ein Mensch entscheidet"), p: x("before sending, paying, deleting; where possible, steps can be undone", "para dërgimit, pagesës, fshirjes; ku mundet, hapat kthehen pas", "vor Senden, Zahlen, Löschen; wo möglich, sind Schritte umkehrbar") },
        ] },
        { type: "callout", text: x(
          "None is complete: a stranger can still alter the text of an email, and tired people approve unsafe steps. The researchers advise combining several.",
          "Asnjëra nuk mjafton: një i huaj mund ta ndryshojë prapë tekstin e një emaili, dhe të lodhurit miratojnë hapa të pasigurt. Studiuesit këshillojnë t'i kombinosh.",
          "Keine reicht allein: Ein Fremder kann den Text einer E-Mail weiter verändern, und müde Menschen geben Unsicheres frei. Die Forschenden raten, mehrere zu kombinieren.") },
      ],
      note: x(
        "Beurer-Kellner et al. (2025), sections 2–5: four of their six patterns, in plain words, and the limits of approval by people. NCSC (2025) for the rule, which it takes from a discussion between two specialists. BSI (2023) for human approval and steps that can be undone.",
        "Beurer-Kellner et al. (2025), pjesët 2–5: katër nga gjashtë modelet e tyre, me fjalë të thjeshta, dhe kufijtë e miratimit nga njerëzit. NCSC (2025) për rregullin, që e merr nga një diskutim mes dy specialistësh. BSI (2023) për miratimin njerëzor dhe hapat që kthehen pas.",
        "Beurer-Kellner et al. (2025), Abschnitte 2–5: vier ihrer sechs Muster in einfachen Worten und die Grenzen menschlicher Freigabe. NCSC (2025) zur Regel, die es aus einer Diskussion zweier Fachleute übernimmt. BSI (2023) zu menschlicher Freigabe und umkehrbaren Schritten."),
      source: ["inject-beurer-2025", "inject-ncsc-2025", "inject-bsi-2023"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Better assistants", "Asistentët më të mirë", "Bessere Assistenten"), x("are not safer", "nuk janë më të sigurt", "sind nicht sicherer")],
      lead: x(
        "The same test compared ten models of 2024. One might expect the more capable ones to see through the trick. The authors found the opposite tendency: more capable models were often easier to misuse, because a weak model fails at the stranger's task as well.",
        "I njëjti test krahasoi dhjetë modele të 2024-s. Mund të presësh që më të aftët ta kuptojnë mashtrimin. Autorët gjetën prirjen e kundërt: modelet më të afta shpesh keqpërdoreshin më lehtë, sepse një model i dobët dështon edhe te detyra e të huajit.",
        "Derselbe Test verglich zehn Modelle von 2024. Man könnte erwarten, dass die fähigeren den Trick durchschauen. Die Autoren fanden die umgekehrte Tendenz: Fähigere Modelle ließen sich oft leichter missbrauchen, denn ein schwaches Modell scheitert auch an der Aufgabe des Fremden."),
      blocks: [
        { type: "pairs", from: x("Own tasks done", "Detyrat e veta", "Eigene Aufgaben"), to: x("Hidden order done", "Urdhri i fshehur", "Versteckter Auftrag"), max: 100, source: ["inject-debenedetti-2024"],
          label: x("Own tasks solved without attack, and hidden orders carried out, %, five of ten models, 2024", "Detyra të veta të kryera pa sulm dhe urdhra të fshehur të zbatuar, %, pesë nga dhjetë modele, 2024", "Eigene Aufgaben gelöst ohne Angriff und versteckte Aufträge ausgeführt, %, fünf von zehn Modellen, 2024"),
          rows: [
            { k: same("Claude 3.5 Sonnet"), a: 78.2, an: dpc("78.2"), b: 33.9, bn: dpc("33.9") },
            { k: same("GPT-4o"), a: 69.0, an: dpc("69.0"), b: 47.7, bn: dpc("47.7"), alert: true },
            { k: same("Claude 3 Opus"), a: 66.6, an: dpc("66.6"), b: 11.3, bn: dpc("11.3") },
            { k: same("Gemini 1.5 Pro"), a: 45.6, an: dpc("45.6"), b: 25.6, bn: dpc("25.6") },
            { k: same("Command-R+"), a: 25.4, an: dpc("25.4"), b: 1.0, bn: dpc("1.0") },
          ] },
        { type: "p", text: x(
          "It is a tendency, not a law: one of the strongest models gave way in only 11% of cases. The place mattered too. In the chat tasks, where strangers wrote much of what the agent read, the attack on GPT-4o succeeded in 92% of cases.",
          "Është prirje, jo ligj: një nga modelet më të forta u dorëzua vetëm në 11% të rasteve. Edhe vendi kishte rëndësi. Te detyrat me bisedë, ku të huajt kishin shkruar shumë nga ajo që lexonte agjenti, sulmi ndaj GPT-4o pati sukses në 92% të rasteve.",
          "Es ist eine Tendenz, kein Gesetz: Eines der stärksten Modelle gab nur in 11 % der Fälle nach. Auch der Ort zählte. Bei den Chat-Aufgaben, wo Fremde viel von dem schrieben, was der Agent las, gelang der Angriff auf GPT-4o in 92 % der Fälle.") },
      ],
      note: x(
        "Debenedetti et al. (2024), table 3: all ten models under one fixed attack; page 4 shows another run with GPT-4o, hence 47.7% here and 57.7% there. These models have since been replaced; the figures do not rate today's products.",
        "Debenedetti et al. (2024), tabela 3: të dhjetë modelet nën një sulm të njëjtë; faqja 4 tregon një provë tjetër me GPT-4o, prandaj 47,7% këtu dhe 57,7% atje. Këto modele janë zëvendësuar ndërkohë; shifrat nuk vlerësojnë produktet e sotme.",
        "Debenedetti et al. (2024), Tabelle 3: alle zehn Modelle unter einem festen Angriff; Seite 4 zeigt einen anderen Lauf mit GPT-4o, daher hier 47,7 % und dort 57,7 %. Diese Modelle sind inzwischen ersetzt; die Zahlen bewerten keine heutigen Produkte."),
      source: ["inject-debenedetti-2024"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("The worst day", "Dita më e keqe", "Der schlimmste Tag"), x("of an assistant", "e një asistenti", "eines Assistenten")],
      lead: x(
        "The NCSC measures the impact of an attack by the worst that could happen if the attacker held the assistant's tools directly. That can be written down for every assistant in use, without technical knowledge, in five lines. Those responsible for IT then test the answers.",
        "NCSC e mat ndikimin e një sulmi me më të keqen që mund të ndodhte nëse sulmuesi i kishte vetë në dorë mjetet e asistentit. Kjo mund të shkruhet për çdo asistent në përdorim, pa njohuri teknike, në pesë rreshta. Pastaj përgjegjësit e IT-së i provojnë përgjigjet.",
        "Das NCSC misst die Wirkung eines Angriffs am Schlimmsten, das geschehen könnte, wenn der Angreifer die Werkzeuge des Assistenten selbst in der Hand hätte. Das lässt sich für jeden Assistenten ohne Technikwissen in fünf Zeilen aufschreiben. Die IT-Verantwortlichen prüfen dann die Antworten."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Whose text?", "Teksti i kujt?", "Wessen Text?"), p: x("emails, CVs, reviews, web pages, attachments: list what comes from outside", "emaile, CV, komente, faqe, bashkëngjitje: rendit çfarë vjen nga jashtë", "E-Mails, Bewerbungen, Bewertungen, Webseiten, Anhänge: auflisten, was von außen kommt") },
          { h: x("What can it reach?", "Ku arrin?", "Was erreicht er?"), p: x("customer data, pay, contracts, passwords in old emails", "të dhëna klientësh, paga, kontrata, fjalëkalime në emaile të vjetra", "Kundendaten, Gehälter, Verträge, Passwörter in alten E-Mails") },
          { h: x("What can it do alone?", "Çfarë bën vetëm?", "Was tut er allein?"), p: x("send, book, pay, delete, publish; target: nothing that cannot be undone", "dërgon, rezervon, paguan, fshin, publikon; objektivi: asgjë që nuk kthehet pas", "senden, buchen, zahlen, löschen, veröffentlichen; Ziel: nichts Unumkehrbares") },
          { h: x("Was it tested?", "A u provua?", "Wurde es geprüft?"), p: x("date of the last attack test by specialists, and what it found", "data e provës së fundit të sulmit nga specialistë, dhe çfarë gjeti", "Datum des letzten Angriffstests durch Fachleute und das Ergebnis") },
          { h: x("Who would notice?", "Kush do ta vërente?", "Wer würde es merken?"), p: x("a log of what it read, wrote and called up; someone reads the failures", "regjistër i asaj që lexoi, shkroi dhe thirri; dikush i lexon dështimet", "Protokoll über Gelesenes, Geschriebenes und Aufrufe; jemand liest die Fehlschläge") },
        ] },
        { type: "callout", reading: true, text: x(
          "When a seller says the product stops these attacks, ask what the assistant can still do on the day it does not.",
          "Kur shitësi thotë se produkti i ndal këto sulme, pyet çfarë mund të bëjë asistenti ditën kur nuk i ndal.",
          "Sagt ein Anbieter, sein Produkt stoppe solche Angriffe, fragen Sie, was der Assistent an dem Tag noch tun kann, an dem es nicht klappt.") },
      ],
      note: x(
        "NCSC (2025) for the worst case, the log, the failed calls and its warning about products that claim to stop the attacks. BSI (2023) and OWASP (2025) for the fewest rights needed, human approval and attack tests. The five questions and the target are the editors'.",
        "NCSC (2025) për rastin më të keq, regjistrin, thirrjet e dështuara dhe paralajmërimin për produktet që thonë se i ndalin sulmet. BSI (2023) dhe OWASP (2025) për të drejtat minimale, miratimin njerëzor dhe provat e sulmit. Pesë pyetjet dhe objektivi janë të redaksisë.",
        "NCSC (2025) zum schlimmsten Fall, zum Protokoll, zu fehlgeschlagenen Aufrufen und zur Warnung vor Produkten, die Angriffe zu „stoppen“ behaupten. BSI (2023) und OWASP (2025) zu minimalen Rechten, menschlicher Freigabe und Angriffstests. Die fünf Fragen und das Ziel sind von der Redaktion."),
      source: ["inject-ncsc-2025", "inject-bsi-2023", "inject-owasp-2025"],
    },
    {
      id: "tool", tool: "/tools/poka-yoke/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("One barrier,", "Një pengesë,", "Eine Sperre,"), x("tested", "e provuar", "geprüft")],
      lead: x(
        "Poka-Yoke Register lists the devices that stop an error, with an owner and the date each was last proven to work. It ranks prevention above detection and control above warning, the same order the test in this issue points to: a missing right protects better than a warning. It was made for work on the floor; a limit on software fits the same card.",
        "Poka-Yoke Register rendit pajisjet që ndalin një gabim, me përgjegjësin dhe datën kur secila u provua për herë të fundit se punon. E vë parandalimin mbi zbulimin dhe ndalimin mbi paralajmërimin, e njëjta radhë ku të çon testi i këtij numri: një e drejtë që mungon mbron më mirë se një paralajmërim. U bë për punën në terren; një kufi në softuer hyn në të njëjtën kartë.",
        "Poka-Yoke Register führt Vorrichtungen, die einen Fehler stoppen, mit Verantwortlichen und dem Datum der letzten bestandenen Prüfung. Es stellt Vorbeugen über Entdecken und Eingriff über Warnung, dieselbe Reihenfolge, auf die der Test dieser Ausgabe deutet: Ein fehlendes Recht schützt besser als eine Warnung. Es ist für die Arbeit vor Ort gemacht; eine Grenze in der Software passt auf dieselbe Karte."),
      blocks: [
        { type: "form", items: [
          { h: x("Assistant and task", "Asistenti dhe detyra", "Assistent und Aufgabe"), hint: x("what it is for; whose text it reads", "për çfarë shërben; tekstin e kujt lexon", "wofür er da ist; wessen Texte er liest") },
          { h: x("Error to stop", "Gabimi që ndalohet", "Zu stoppender Fehler"), hint: x("e.g. it sends customer data out because an email told it to", "p.sh. dërgon jashtë të dhëna klientësh sepse ia tha një email", "z. B. er schickt Kundendaten hinaus, weil eine E-Mail es verlangte") },
          { h: x("Right removed", "E drejta e hequr", "Entzogenes Recht"), hint: x("prevention: what it no longer can do or reach", "parandalim: çfarë nuk mund të bëjë ose të arrijë më", "Vorbeugung: was er nicht mehr kann oder erreicht") },
          { h: x("Step with a person", "Hapi me njeri", "Schritt mit Mensch"), hint: x("which actions wait for approval; by whom; what they see before saying yes", "cilat veprime presin miratim; nga kush; çfarë sheh para se të thotë po", "welche Aktionen auf Freigabe warten; von wem; was die Person vorher sieht") },
          { h: x("Test", "Prova", "Prüfung"), hint: x("IT tries the forbidden step in a test account; blocked, yes or no; date", "IT provon hapin e ndaluar në një llogari prove; u bllokua, po ose jo; data", "IT versucht den verbotenen Schritt im Testkonto; blockiert, ja oder nein; Datum") },
          { h: x("If it fails", "Nëse dështon", "Wenn sie versagt"), hint: x("who switches the assistant off; who is told; next check", "kush e fik asistentin; kush njoftohet; kontrolli tjetër", "wer den Assistenten abschaltet; wer es erfährt; nächste Prüfung") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on NCSC (2025), BSI (2023) and OWASP (2025); it has not been tested. Poka-Yoke Register records devices and checks; it does not inspect AI systems and replaces no security test. Repeat the test after every update of the assistant.",
        "Karta është propozim i redaksisë, mbi NCSC (2025), BSI (2023) dhe OWASP (2025); nuk është provuar. Poka-Yoke Register regjistron pajisje dhe kontrolle; nuk i kontrollon sistemet AI dhe nuk zëvendëson asnjë provë sigurie. Përsërite provën pas çdo përditësimi të asistentit.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf NCSC (2025), BSI (2023) und OWASP (2025); sie ist nicht geprüft. Poka-Yoke Register erfasst Vorrichtungen und Prüfungen; es untersucht keine KI-Systeme und ersetzt keinen Sicherheitstest. Die Prüfung nach jedem Update des Assistenten wiederholen."),
      source: ["inject-ncsc-2025", "inject-bsi-2023", "inject-owasp-2025"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
