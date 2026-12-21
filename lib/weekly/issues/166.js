// Management Review, No. 166: The chatbot's promise: who answers for what an AI chatbot tells customers, how often
// chatbots get customer tasks right when the rules matter, and how a company tests its own chatbot. Block: AI. Facts
// and their sources: docs/revista/management-review-nr-166.md. Read in full: Directive (EU) 2024/2853 on liability for
// defective products (the Official Journal text from the Publications Office), Yao et al. (2024), the τ-bench paper on
// arXiv (sections 1–6; the appendices with the example conversations only skimmed), and the CFPB issue spotlight
// "Chatbots in consumer finance" (June 2023). Moffatt v. Air Canada, 2024 BCCRT 149: the tribunal's site and CanLII did
// not open; paragraphs 1–32 (facts and the reasons on liability) were read in a reproduction on a law blog, so the
// source carries `via`; the remedy paragraphs and the amounts awarded were not read and are not used. Not repeated:
// the AI Act's duty to tell people they are talking to a chatbot (No. 41), time saved with chatbots (No. 51),
// invented citations and confident errors (No. 96), FMEA itself (No. 28).
import { x, pc } from "../common.js";

const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 166,
  block: "ai",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The chatbot's", "Premtimi", "Das Versprechen"), x("promise", "i chatbot-it", "des Chatbots")],
  sub: x(
    "A tribunal case about a refund a chatbot promised, what a test of customer service agents found when rules mattered, what the new EU product liability rules cover, and how a company tests its own chatbot.",
    "Një çështje gjyqësore për një rimbursim që premtoi një chatbot, çfarë gjeti një test i agjentëve të shërbimit kur rregullat kishin rëndësi, çfarë mbulojnë rregullat e reja të BE-së për përgjegjësinë, dhe si e teston një kompani chatbot-in e vet.",
    "Ein Fall um eine Erstattung, die ein Chatbot versprach, was ein Test von Kundenservice-Agenten fand, wenn Regeln zählten, was die neue EU-Produkthaftung abdeckt und wie ein Unternehmen den eigenen Chatbot prüft."),
  seo: x(
    "Who answers for what a chatbot tells customers: the Moffatt case, the EU product liability directive, a test of AI service agents, and how to test a chatbot.",
    "Kush përgjigjet për atë që chatbot-i u thotë klientëve: çështja Moffatt, direktiva e BE-së për përgjegjësinë, një test i agjentëve AI dhe si testohet.",
    "Wer für Chatbot-Antworten haftet: der Fall Moffatt, die EU-Produkthaftungsrichtlinie, ein Test von KI-Serviceagenten und wie man einen Chatbot prüft."),
  feature: x(
    "A grieving customer asked an airline's chatbot about bereavement fares and was told he could apply for the discount after the trip. The airline's own policy page said the opposite, and in court it argued that the chatbot was responsible for its own words. Issue 166 shows what the tribunal answered, how often AI agents got customer tasks right in a test with written rules, what the new EU product liability law does and does not cover, and how a company tests its chatbot before customers do.",
    "Një klient në zi pyeti chatbot-in e një kompanie ajrore për çmimet për raste vdekjeje dhe mori përgjigjen se mund ta kërkonte zbritjen pas udhëtimit. Faqja e rregullave të vetë kompanisë thoshte të kundërtën, dhe në gjykim ajo argumentoi se chatbot-i përgjigjej vetë për fjalët e tij. Numri 166 tregon çfarë u përgjigj tribunali, sa shpesh agjentët AI i zgjidhën saktë detyrat e klientëve në një test me rregulla të shkruara, çfarë mbulon dhe çfarë jo ligji i ri i BE-së për përgjegjësinë, dhe si e teston një kompani chatbot-in para klientëve.",
    "Ein trauernder Kunde fragte den Chatbot einer Fluggesellschaft nach Trauerfall-Tarifen und hörte, er könne den Rabatt nach der Reise beantragen. Die eigene Tarifseite der Gesellschaft sagte das Gegenteil, und vor Gericht argumentierte sie, der Chatbot sei für seine Worte selbst verantwortlich. Ausgabe 166 zeigt, was das Tribunal antwortete, wie oft KI-Agenten Kundenaufgaben in einem Test mit schriftlichen Regeln lösten, was die neue EU-Produkthaftung abdeckt und was nicht, und wie ein Unternehmen seinen Chatbot prüft, bevor es die Kunden tun."),
  figure: { n: dpc("35.2"), by: "Yao et al. (2024)", t: x(
    "Share of airline customer tasks the best model tested in τ-bench solved in 2024, under a written airline policy. In the simpler shop: 61.2%.",
    "Pjesa e detyrave të klientëve ajrorë që zgjidhi më 2024 modeli më i mirë i testuar në τ-bench, sipas rregullave të shkruara të kompanisë. Në dyqanin më të thjeshtë: 61,2%.",
    "Anteil der Kundenaufgaben einer Fluggesellschaft, die das beste getestete Modell in τ-bench 2024 nach schriftlichen Regeln löste. Im einfacheren Shop: 61,2 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The chatbot is the company", "Chatbot-i është kompania", "Der Chatbot ist das Unternehmen") },
    { page: "numbers", kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: x("One task in three", "Një detyrë në tri", "Eine Aufgabe von dreien") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("How a chatbot fails", "Si dështon një chatbot", "Wie ein Chatbot versagt") },
  ],
  sources: ["chatbot-moffatt-2024", "chatbot-yao-2024", "chatbot-pld-2024", "chatbot-cfpb-2023"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Chatbots now answer questions about refunds, fees, deadlines and contracts. They speak in the company's name, at any hour, to thousands of customers, and some of what they say is wrong. The question is no longer whether a chatbot can talk to customers, but who stands behind what it says when the answer costs someone money or harm.",
        "Chatbot-et sot u përgjigjen pyetjeve për rimbursime, tarifa, afate dhe kontrata. Flasin në emër të kompanisë, në çdo orë, me mijëra klientë, dhe një pjesë e asaj që thonë është e gabuar. Pyetja nuk është më nëse një chatbot mund të flasë me klientët, por kush qëndron pas asaj që thotë kur përgjigjja i kushton dikujt para ose dëm.",
        "Chatbots beantworten heute Fragen zu Erstattungen, Gebühren, Fristen und Verträgen. Sie sprechen im Namen des Unternehmens, zu jeder Stunde, mit Tausenden Kunden, und manches davon ist falsch. Die Frage ist nicht mehr, ob ein Chatbot mit Kunden sprechen kann, sondern wer für seine Worte einsteht, wenn die Antwort jemanden Geld oder Schaden kostet."),
      body: x(
        "A Canadian tribunal held that a company answers for its chatbot as for any page of its website. In a 2024 test, the best AI agent solved about one airline task in three under written rules. The new EU directive treats AI software as a product, but covers injury, property and data, not a wrong refund. Testing stays with the company.",
        "Një tribunal kanadez vendosi se kompania përgjigjet për chatbot-in e saj si për çdo faqe të faqes së internetit. Në një test të vitit 2024, agjenti më i mirë AI zgjidhi rreth një detyrë ajrore në tri sipas rregullave të shkruara. Direktiva e re e BE-së e trajton softuerin AI si produkt, por mbulon lëndimet, pronën dhe të dhënat, jo një rimbursim të gabuar. Testimi mbetet te kompania.",
        "Ein kanadisches Tribunal entschied, dass ein Unternehmen für seinen Chatbot haftet wie für jede Seite seiner Website. In einem Test von 2024 löste der beste KI-Agent etwa eine von drei Flugaufgaben nach schriftlichen Regeln. Die neue EU-Richtlinie behandelt KI-Software als Produkt, deckt aber Verletzungen, Sachen und Daten ab, keine falsche Erstattung. Das Prüfen bleibt beim Unternehmen."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The chatbot is", "Chatbot-i është", "Der Chatbot ist"), x("the company", "kompania", "das Unternehmen")],
      lead: x(
        "In November 2022, after a grandmother's death, Jake Moffatt asked an airline's chatbot about bereavement fares. It said the discount could be claimed even after travelling, within 90 days of the ticket's issue. The page it linked to said the opposite. The airline refused, and Moffatt went to British Columbia's Civil Resolution Tribunal.",
        "Në nëntor 2022, pas vdekjes së gjyshes, Jake Moffatt pyeti chatbot-in e një kompanie ajrore për çmimet për raste vdekjeje. Chatbot-i tha se zbritja mund të kërkohej edhe pas udhëtimit, brenda 90 ditëve nga lëshimi i biletës. Faqja ku të çonte lidhja thoshte të kundërtën. Kompania refuzoi, dhe Moffatt shkoi te Tribunali i Zgjidhjes Civile i Kolumbisë Britanike.",
        "Im November 2022, nach einem Trauerfall, fragte Jake Moffatt den Chatbot einer Fluggesellschaft nach Trauertarifen. Der Chatbot sagte, der Rabatt lasse sich auch nach der Reise beantragen, binnen 90 Tagen ab Ticketausstellung. Die verlinkte Seite sagte das Gegenteil. Die Gesellschaft lehnte ab; Moffatt ging vor das Civil Resolution Tribunal von British Columbia."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("90 days", "90 ditë", "90 Tage"), t: x("the window the chatbot gave for claiming the bereavement fare, even after travel", "afati që dha chatbot-i për të kërkuar çmimin e zisë, edhe pas udhëtimit", "die Frist, die der Chatbot für den Trauertarif nannte, auch nach der Reise") },
          { n: x("$880", "880 $", "880 $"), t: x("the claim: the gap between the regular fares paid and the bereavement fare, in Canadian dollars", "kërkesa: diferenca mes çmimeve të rregullta të paguara dhe çmimit të zisë, në dollarë kanadezë", "die Forderung: Differenz zwischen gezahlten Normalpreisen und Trauertarif, in kanadischen Dollar") },
        ] },
        { type: "p", text: x(
          "The airline argued it was not liable for information given by its agents or representatives, a chatbot included. The tribunal called this a remarkable submission: the chatbot is part of the website, and the company answers for all information on it, from a static page or a chatbot. Customers should not have to check one page against another. The claim was largely allowed.",
          "Kompania argumentoi se nuk përgjigjej për informacionin e dhënë nga agjentët ose përfaqësuesit e saj, përfshirë një chatbot. Tribunali e quajti këtë një pretendim të habitshëm: chatbot-i është pjesë e faqes, dhe kompania përgjigjet për gjithë informacionin në të, nga një faqe statike apo nga një chatbot. Klienti nuk duhet ta kontrollojë një faqe me një tjetër. Kërkesa u pranua në pjesën më të madhe.",
          "Die Gesellschaft argumentierte, sie hafte nicht für Auskünfte ihrer Agenten oder Vertreter, auch nicht eines Chatbots. Das Tribunal nannte das bemerkenswert: Der Chatbot ist Teil der Website, und das Unternehmen haftet für alle Informationen darauf, ob von einer statischen Seite oder einem Chatbot. Kunden müssen nicht eine Seite mit einer anderen abgleichen. Der Forderung wurde größtenteils stattgegeben.") },
        { type: "callout", reading: true, text: x(
          "The chatbot spoke in the company's name. In the tribunal's eyes, that settled who had spoken.",
          "Chatbot-i foli në emër të kompanisë. Për tribunalin, kjo e zgjidhi pyetjen se kush kishte folur.",
          "Der Chatbot sprach im Namen des Unternehmens. Für das Tribunal war damit geklärt, wer gesprochen hatte.") },
      ],
      note: x(
        "Moffatt v. Air Canada, 2024 BCCRT 149 (14 February 2024), paragraphs 1–32: the facts and the finding of negligent misrepresentation. It is a small-claims decision in one Canadian province and binds no other court. The remedy paragraphs were not read; the amounts awarded are not given here.",
        "Moffatt kundër Air Canada, 2024 BCCRT 149 (14 shkurt 2024), paragrafët 1–32: faktet dhe gjetja e përfaqësimit të pakujdesshëm të rremë. Është vendim për pretendime të vogla në një provincë kanadeze dhe nuk detyron asnjë gjykatë tjetër. Paragrafët për dëmshpërblimin nuk u lexuan; shumat e dhëna nuk jepen këtu.",
        "Moffatt v. Air Canada, 2024 BCCRT 149 (14. Februar 2024), Absätze 1–32: der Sachverhalt und die Feststellung fahrlässiger Falschdarstellung. Es ist eine Bagatellentscheidung in einer kanadischen Provinz und bindet kein anderes Gericht. Die Absätze zur Entschädigung wurden nicht gelesen; die zugesprochenen Beträge stehen hier nicht."),
      source: ["chatbot-moffatt-2024"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("One task", "Një detyrë", "Eine Aufgabe"), x("in three", "në tri", "von dreien")],
      lead: x(
        "In 2024, researchers built τ-bench: an AI agent serves simulated customers of an airline and a shop, with booking tools on a database and a written policy, such as that basic economy cannot be changed. A task counts as solved only if the database ends exactly as it should and the customer got the right information. The airline part had 50 tasks.",
        "Më 2024, studiuesit ndërtuan τ-bench: një agjent AI u shërben klientëve të simuluar të një kompanie ajrore dhe të një dyqani, me mjete rezervimi mbi një bazë të dhënash dhe rregulla të shkruara, si ai që bileta ekonomike bazë nuk ndryshohet. Një detyrë quhet e zgjidhur vetëm nëse baza e të dhënave mbaron saktësisht siç duhet dhe klienti mori informacionin e duhur. Pjesa ajrore kishte 50 detyra.",
        "2024 bauten Forscher τ-bench: Ein KI-Agent bedient simulierte Kunden einer Fluggesellschaft und eines Shops, mit Buchungswerkzeugen auf einer Datenbank und schriftlichen Regeln, etwa dass Basic Economy nicht geändert werden kann. Eine Aufgabe gilt nur als gelöst, wenn die Datenbank genau richtig endet und der Kunde die richtige Auskunft bekam. Der Flugteil hatte 50 Aufgaben."),
      blocks: [
        { type: "hbars", max: 50, source: ["chatbot-yao-2024"], label: x("Airline tasks solved, % per model, τ-bench 2024", "Detyra ajrore të zgjidhura, % sipas modelit, τ-bench 2024", "Gelöste Flugaufgaben, % je Modell, τ-bench 2024"), items: [
          { k: "gpt-4o", v: 35.2, n: dpc("35.2"), alert: true },
          { k: "claude-3-opus", v: 34.7, n: dpc("34.7") },
          { k: "gpt-4-turbo", v: 32.4, n: dpc("32.4") },
          { k: "mixtral-8x22b", v: 31.6, n: dpc("31.6") },
          { k: "gemini-1.5-pro", v: 14.0, n: dpc("14.0") },
          { k: "gpt-3.5-turbo", v: 10.8, n: dpc("10.8") },
        ] },
        { type: "p", text: x(
          "In the shop, with simpler rules, the best model solved 61.2% of tasks. But run the same task eight times, and it succeeded in all eight on fewer than a quarter. When the researchers removed the written policy, the airline score fell from 33.2% to 10.8%: the rules were doing much of the work.",
          "Në dyqan, me rregulla më të thjeshta, modeli më i mirë zgjidhi 61,2% të detyrave. Por kur e njëjta detyrë u përsërit tetë herë, ai ia doli në të tetat në më pak se një të katërtën. Kur studiuesit hoqën rregullat e shkruara, rezultati ajror ra nga 33,2% në 10,8%: rregullat bënin një pjesë të madhe të punës.",
          "Im Shop, mit einfacheren Regeln, löste das beste Modell 61,2 % der Aufgaben. Doch lief dieselbe Aufgabe achtmal, gelang sie in allen acht Läufen bei weniger als einem Viertel. Als die Forscher die schriftlichen Regeln entfernten, fiel der Flugwert von 33,2 % auf 10,8 %: Die Regeln leisteten viel der Arbeit.") },
      ],
      note: x(
        "Yao et al. (2024), table 2 (share of tasks solved in one try, averaged over trials) and table 3; the paper's two airline figures for gpt-4o, 35.2% and 33.2%, come from different runs. The models are those of mid-2024; newer ones will score differently. The customers were simulated by another language model.",
        "Yao et al. (2024), tabela 2 (pjesa e detyrave të zgjidhura me një provë, mesatare e provave) dhe tabela 3; dy shifrat ajrore të gpt-4o në studim, 35,2% dhe 33,2%, vijnë nga ekzekutime të ndryshme. Modelet janë ato të mesit të 2024-ës; më të rejat do të kenë rezultate të tjera. Klientët i simuloi një model tjetër gjuhe.",
        "Yao et al. (2024), Tabelle 2 (Anteil der im ersten Versuch gelösten Aufgaben, gemittelt über Durchläufe) und Tabelle 3; die zwei Flugwerte für gpt-4o, 35,2 % und 33,2 %, stammen aus verschiedenen Läufen. Die Modelle sind die von Mitte 2024; neuere schneiden anders ab. Die Kunden simulierte ein anderes Sprachmodell."),
      source: ["chatbot-yao-2024"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Who answers", "Kush përgjigjet", "Wer haftet"), x("for what", "për çfarë", "wofür")],
      lead: x(
        "From 9 December 2026, a new EU directive replaces the product liability rules of 1985. It names software, AI systems included, as a product. But it pays only for certain kinds of harm, and the rest of the law keeps working beside it.",
        "Nga 9 dhjetori 2026, një direktivë e re e BE-së zëvendëson rregullat e vitit 1985 për përgjegjësinë për produktet. Ajo e quan softuerin, përfshirë sistemet AI, produkt. Por paguan vetëm për disa lloje dëmi, dhe pjesa tjetër e ligjit vazhdon të punojë pranë saj.",
        "Ab dem 9. Dezember 2026 ersetzt eine neue EU-Richtlinie die Produkthaftung von 1985. Sie nennt Software, KI-Systeme eingeschlossen, ein Produkt. Doch sie zahlt nur für bestimmte Schäden, und das übrige Recht wirkt daneben weiter."),
      blocks: [
        { type: "rows", compact: true, source: ["chatbot-pld-2024", "chatbot-moffatt-2024"], items: [
          { h: x("Software is a product", "Softueri është produkt", "Software ist ein Produkt"), p: x("AI systems too, however supplied, also as a cloud service; the provider counts as manufacturer", "edhe sistemet AI, si do që të jepen, edhe si shërbim në re; ofruesi quhet prodhues", "auch KI-Systeme, wie auch immer geliefert, auch als Cloud-Dienst; der Anbieter gilt als Hersteller") },
          { h: x("Only some harm", "Vetëm disa dëme", "Nur manche Schäden"), p: x("death, injury, recognised psychological harm, private property, private data; not pure financial loss", "vdekje, lëndim, dëm psikologjik i njohur, pronë private, të dhëna private; jo humbje thjesht financiare", "Tod, Verletzung, anerkannte psychische Schäden, private Sachen und Daten; keine reinen Vermögensschäden") },
          { h: x("No contract can exclude it", "Asnjë kontratë s'e përjashton", "Kein Vertrag schließt sie aus"), p: x("and updates under the maker's control count as the maker's", "dhe përditësimet nën kontrollin e prodhuesit janë të prodhuesit", "und Updates unter Kontrolle des Herstellers gelten als seine") },
          { h: x("Easier proof", "Prova më e lehtë", "Leichtere Beweise"), p: x("courts can order evidence and presume a defect when the technology makes proof too hard", "gjykata mund të urdhërojë prova dhe të supozojë defekt kur teknologjia e bën provën shumë të vështirë", "Gerichte können Beweise anordnen und einen Fehler vermuten, wenn die Technik den Beweis zu schwer macht") },
          { h: x("The rest still applies", "Pjesa tjetër vlen", "Das Übrige gilt weiter"), p: x("contract, consumer law, misrepresentation: the route Moffatt took", "kontrata, ligji i konsumatorit, përfaqësimi i rremë: rruga e Moffatt-it", "Vertrag, Verbraucherrecht, Falschdarstellung: der Weg von Moffatt") },
        ] },
        { type: "callout", reading: true, text: x(
          "A wrong refund answer is money, not injury. For that, the company still answers under the old rules, and the new ones add little.",
          "Një përgjigje e gabuar për rimbursim është para, jo lëndim. Për të, kompania përgjigjet ende sipas rregullave të vjetra, dhe të rejat shtojnë pak.",
          "Eine falsche Erstattungsauskunft ist Geld, keine Verletzung. Dafür haftet das Unternehmen weiter nach den alten Regeln; die neuen fügen wenig hinzu.") },
      ],
      note: x(
        "Directive (EU) 2024/2853, articles 2, 4, 6, 9, 10, 11, 15 and 21, recitals 13, 24 and 48; it applies to products placed on the market after 9 December 2026. The directive says information as such is not a product. Telling people they are talking to a chatbot is a duty under the AI Act, in No. 41.",
        "Direktiva (BE) 2024/2853, nenet 2, 4, 6, 9, 10, 11, 15 dhe 21, konsideratat 13, 24 dhe 48; vlen për produktet e hedhura në treg pas 9 dhjetorit 2026. Direktiva thotë se informacioni në vetvete nuk është produkt. Detyra për t'u thënë njerëzve se flasin me një chatbot vjen nga Akti për AI, te Nr. 41.",
        "Richtlinie (EU) 2024/2853, Artikel 2, 4, 6, 9, 10, 11, 15 und 21, Erwägungsgründe 13, 24 und 48; sie gilt für Produkte, die nach dem 9. Dezember 2026 in Verkehr gebracht werden. Information als solche ist laut Richtlinie kein Produkt. Die Pflicht, Menschen zu sagen, dass sie mit einem Chatbot sprechen, steht im AI Act, in Nr. 41."),
      source: ["chatbot-pld-2024"],
    },
    {
      id: "research",
      kicker: x("The research", "Kërkimi", "Die Forschung"),
      title: [x("Where the agent", "Ku gabon", "Wo der Agent"), x("goes wrong", "agjenti", "danebenliegt")],
      lead: x(
        "The τ-bench authors read the conversations the best model failed in the shop: 36 failures out of 115 tasks, after setting aside four caused by unclear instructions to the simulated customer. Most were not about rules at all, but about getting details and facts right.",
        "Autorët e τ-bench lexuan bisedat ku dështoi modeli më i mirë në dyqan: 36 dështime nga 115 detyra, pasi lanë mënjanë katër që vinin nga udhëzime të paqarta për klientin e simuluar. Shumica nuk kishin të bënin fare me rregullat, por me saktësinë e detajeve dhe të fakteve.",
        "Die Autoren von τ-bench lasen die Gespräche, in denen das beste Modell im Shop scheiterte: 36 Fehlschläge bei 115 Aufgaben, nachdem sie vier ausgesondert hatten, die auf unklare Vorgaben für den simulierten Kunden zurückgingen. Die meisten betrafen gar nicht die Regeln, sondern die richtigen Details und Fakten."),
      blocks: [
        { type: "hbars", max: 40, source: ["chatbot-yao-2024"], label: x("Failed tasks by type, % of 36, gpt-4o in the shop, 2024", "Detyrat e dështuara sipas llojit, % e 36, gpt-4o në dyqan, 2024", "Fehlgeschlagene Aufgaben nach Art, % von 36, gpt-4o im Shop, 2024"), items: [
          { k: x("Right action, wrong details", "Veprim i duhur, detaje të gabuara", "Richtige Aktion, falsche Details"), v: 33.3, n: dpc("33.3"), alert: true },
          { k: x("Wrong decision under the rules", "Vendim i gabuar sipas rregullave", "Falsche Entscheidung nach den Regeln"), v: 25.0, n: dpc("25.0") },
          { k: x("Wrong or missing information", "Informacion i gabuar ose që mungon", "Falsche oder fehlende Auskunft"), v: 22.2, n: dpc("22.2") },
          { k: x("Only part of the request done", "Vetëm një pjesë e kërkesës", "Nur ein Teil der Anfrage erledigt"), v: 19.4, n: dpc("19.4") },
        ] },
        { type: "p", text: x(
          "In one wrong decision, the policy said an exchange could be made only once, with all items in a single list. The customer wanted to swap two items; the agent swapped one, and the second was never exchanged. Wrong details and wrong information together made up about 55% of the failures.",
          "Në një vendim të gabuar, rregulli thoshte se një shkëmbim mund të bëhej vetëm një herë, me të gjitha artikujt në një listë. Klienti donte të ndërronte dy artikuj; agjenti ndërroi njërin, dhe i dyti nuk u ndërrua kurrë. Detajet e gabuara dhe informacioni i gabuar së bashku përbënin rreth 55% të dështimeve.",
          "Bei einer falschen Entscheidung sagten die Regeln, ein Umtausch dürfe nur einmal erfolgen, mit allen Artikeln in einer Liste. Der Kunde wollte zwei Artikel tauschen; der Agent tauschte einen, der zweite wurde nie getauscht. Falsche Details und falsche Auskünfte machten zusammen etwa 55 % der Fehlschläge aus.") },
      ],
      note: x(
        "Yao et al. (2024), section 5, failure breakdown (figure 5): one run of each of the 115 shop tasks. A small sample from one model in one simulated shop; the authors also list the limits of simulated customers and simplified domains. The study does not measure what such errors cost.",
        "Yao et al. (2024), seksioni 5, ndarja e dështimeve (figura 5): një ekzekutim për secilën nga 115 detyrat e dyqanit. Një mostër e vogël nga një model në një dyqan të simuluar; autorët rendisin edhe kufijtë e klientëve të simuluar dhe të fushave të thjeshtuara. Studimi nuk mat sa kushtojnë gabime të tilla.",
        "Yao et al. (2024), Abschnitt 5, Aufschlüsselung der Fehler (Abbildung 5): ein Durchlauf je Aufgabe der 115 Shop-Aufgaben. Eine kleine Stichprobe eines Modells in einem simulierten Shop; die Autoren nennen auch die Grenzen simulierter Kunden und vereinfachter Bereiche. Was solche Fehler kosten, misst die Studie nicht."),
      source: ["chatbot-yao-2024"],
    },
    {
      id: "measure",
      kicker: x("How to measure it", "Si matet", "Wie man es misst"),
      title: [x("Test the chatbot", "Testoje chatbot-in", "Den Chatbot prüfen,"), x("before customers do", "para klientëve", "bevor es Kunden tun")],
      lead: x(
        "In 2023, the US consumer finance regulator found chatbots at all ten largest US commercial banks. They helped with simple questions, it wrote, but customers also got wrong answers, endless loops and no way to reach a person. A test set turns these risks into numbers a manager can follow.",
        "Më 2023, rregullatori amerikan i financave të konsumatorit gjeti chatbot-e te të dhjetë bankat tregtare më të mëdha të SHBA-së. Ato ndihmonin me pyetje të thjeshta, shkroi, por klientët merrnin edhe përgjigje të gabuara, sythe pa fund dhe asnjë rrugë drejt një njeriu. Një grup testesh i kthen këto rreziqe në shifra që një menaxher mund t'i ndjekë.",
        "2023 fand die US-Verbraucherfinanzaufsicht Chatbots bei allen zehn größten US-Geschäftsbanken. Bei einfachen Fragen halfen sie, schrieb sie, doch Kunden bekamen auch falsche Antworten, Endlosschleifen und keinen Weg zum Menschen. Ein Testsatz macht diese Risiken zu Zahlen, die eine Führungskraft verfolgen kann."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Write the tasks", "Shkruaj detyrat", "Aufgaben schreiben"), p: x("real customer questions, each with one right outcome taken from the written policy", "pyetje të vërteta klientësh, secila me një rezultat të saktë nga rregullat e shkruara", "echte Kundenfragen, jede mit einem richtigen Ergebnis aus den schriftlichen Regeln") },
          { h: x("Run each several times", "Përsërite secilën disa herë", "Jede mehrmals laufen lassen"), p: x("a task passes only if every run gets it right", "një detyrë kalon vetëm nëse çdo provë del e saktë", "eine Aufgabe gilt nur, wenn jeder Lauf richtig ist") },
          { h: x("Check against the policy", "Krahasoje me rregullat", "Mit den Regeln abgleichen"), p: x("refunds, deadlines, fees: compare the answer with the page, not with how plausible it sounds", "rimbursime, afate, tarifa: krahaso përgjigjen me faqen, jo me sa bindëse tingëllon", "Erstattungen, Fristen, Gebühren: mit der Seite vergleichen, nicht mit dem Klang") },
          { h: x("Hand over complaints", "Ankesat te njeriu", "Beschwerden übergeben"), p: x("the bot must spot a dispute in plain words and pass it to a person", "bot-i duhet ta njohë një mosmarrëveshje edhe me fjalë të thjeshta dhe ta kalojë te një njeri", "der Bot muss einen Streitfall in einfachen Worten erkennen und an einen Menschen geben") },
          { h: x("Log and fix", "Regjistro dhe ndreq", "Protokollieren und beheben"), p: x("every wrong answer found: fix the bot and the page, then rerun the tasks", "çdo përgjigje e gabuar: ndreq bot-in dhe faqen, pastaj përsërit detyrat", "jede falsche Antwort: Bot und Seite korrigieren, dann die Aufgaben erneut laufen lassen") },
        ] },
        { type: "callout", reading: true, text: x(
          "A chatbot that is right on average is not enough. The customer meets one answer, and it has to be the right one every time.",
          "Një chatbot që ka të drejtë mesatarisht nuk mjafton. Klienti takon një përgjigje, dhe ajo duhet të jetë e sakta çdo herë.",
          "Ein Chatbot, der im Schnitt richtig liegt, genügt nicht. Der Kunde bekommt eine Antwort, und die muss jedes Mal stimmen.") },
      ],
      note: x(
        "CFPB, Chatbots in consumer finance (June 2023), an issue spotlight on US banks that sets no rules. Running tasks several times and requiring all runs to pass follows Yao et al. (2024). The five steps are the editors' proposal, drawn from both; they have not been tested as a method.",
        "CFPB, Chatbots in consumer finance (qershor 2023), një raport tematik për bankat amerikane që nuk vendos rregulla. Përsëritja e detyrave dhe kërkesa që të gjitha provat të dalin të sakta ndjekin Yao et al. (2024). Pesë hapat janë propozim i redaksisë, i nxjerrë nga të dyja; nuk janë testuar si metodë.",
        "CFPB, Chatbots in consumer finance (Juni 2023), ein Themenbericht zu US-Banken, der keine Regeln setzt. Aufgaben mehrfach laufen zu lassen und alle Läufe zu verlangen, folgt Yao et al. (2024). Die fünf Schritte sind ein Vorschlag der Redaktion aus beiden; als Methode sind sie nicht geprüft."),
      source: ["chatbot-cfpb-2023", "chatbot-yao-2024"],
    },
    {
      id: "tool",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("How a chatbot", "Si dështon", "Wie ein Chatbot"), x("fails", "një chatbot", "versagt")],
      tool: "/tools/fmea/",
      lead: x(
        "FMEA lists, for each step of a process, how it can fail, what follows and why. It scores severity, occurrence and detection from 1 to 10, computes the risk number and an action priority, and records each action with an owner, a due date and the score after it. A chatbot's answers are such a step.",
        "FMEA rendit, për çdo hap të një procesi, si mund të dështojë, çfarë pason dhe pse. Ai vlerëson rëndësinë, shpeshtësinë dhe zbulimin nga 1 deri 10, llogarit numrin e rrezikut dhe përparësinë e veprimit, dhe regjistron çdo veprim me përgjegjës, afat dhe vlerësimin pas tij. Përgjigjet e një chatbot-i janë një hap i tillë.",
        "Die FMEA listet für jeden Prozessschritt, wie er versagen kann, was folgt und warum. Sie bewertet Bedeutung, Auftreten und Entdeckung von 1 bis 10, berechnet die Risikoprioritätszahl und eine Aufgabenpriorität und hält jede Maßnahme mit Verantwortlichem, Termin und neuer Bewertung fest. Die Antworten eines Chatbots sind so ein Schritt."),
      blocks: [
        { type: "form", items: [
          { h: x("Step", "Hapi", "Schritt"), hint: x("which questions the bot answers: refunds, fees, bookings, complaints", "cilave pyetje u përgjigjet bot-i: rimbursime, tarifa, rezervime, ankesa", "welche Fragen der Bot beantwortet: Erstattung, Gebühren, Buchung, Beschwerden") },
          { h: x("Failure mode", "Mënyra e dështimit", "Fehlerart"), hint: x("wrong rule, invented deadline, wrong detail, half a request, missed complaint", "rregull i gabuar, afat i shpikur, detaj i gabuar, gjysmë kërkese, ankesë e humbur", "falsche Regel, erfundene Frist, falsches Detail, halbe Anfrage, übersehene Beschwerde") },
          { h: x("Effect and severity", "Efekti dhe rëndësia", "Folge und Bedeutung"), hint: x("lost money, a broken promise, a legal duty missed", "para të humbura, premtim i shkelur, detyrim ligjor i humbur", "verlorenes Geld, gebrochenes Versprechen, verpasste Rechtspflicht") },
          { h: x("Cause", "Shkaku", "Ursache"), hint: x("policy not given to the bot, page and bot out of step, rule too complex", "rregullat s'i janë dhënë bot-it, faqja e bot-i jo në një hap, rregull shumë i ndërlikuar", "Regeln fehlen dem Bot, Seite und Bot nicht abgestimmt, Regel zu komplex") },
          { h: x("Controls today", "Kontrollet sot", "Kontrollen heute"), hint: x("test set, repeated runs, hand-off to a person, log of wrong answers", "grup testesh, prova të përsëritura, kalim te njeriu, regjistër i gabimeve", "Testsatz, wiederholte Läufe, Übergabe an Menschen, Fehlerprotokoll") },
          { h: x("Action and owner", "Veprimi dhe përgjegjësi", "Maßnahme und Verantwortliche"), hint: x("who fixes what, by when; score again after the next test run", "kush ndreq çfarë, deri kur; vlerëso sërish pas testit të radhës", "wer was bis wann behebt; nach dem nächsten Testlauf neu bewerten") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, drawn from the failure types in Yao et al. (2024), the harms the CFPB lists and the Moffatt case; it has not been tested. FMEA scores and ranks risks; it does not test the chatbot and does not answer legal questions. FMEA itself is the subject of No. 28.",
        "Forma është propozim i redaksisë, i nxjerrë nga llojet e dështimeve te Yao et al. (2024), dëmet që rendit CFPB dhe çështja Moffatt; nuk është testuar. FMEA vlerëson dhe rendit rreziqet; nuk e teston chatbot-in dhe nuk u përgjigjet pyetjeve ligjore. Vetë FMEA është tema e Nr. 28.",
        "Das Formular ist ein Vorschlag der Redaktion aus den Fehlerarten bei Yao et al. (2024), den Schäden, die die CFPB nennt, und dem Fall Moffatt; es ist nicht erprobt. Die FMEA bewertet und ordnet Risiken; sie prüft den Chatbot nicht und beantwortet keine Rechtsfragen. Die FMEA selbst ist Thema von Nr. 28."),
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
