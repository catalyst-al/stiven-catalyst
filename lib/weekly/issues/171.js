// Management Review, No. 171: Delivering bad news, why it is held back and how to say it. Block: The role. Facts and
// their sources: docs/revista/management-review-nr-171.md. Abi-Esber et al. (2022, the authors' copy), Ashman (2012, Acas
// Research Paper 03/12), Hillebrandt et al. (2021) and McCollom & Tsang (2026), both from PubMed Central, were read in
// full. The first studies of the reluctance to pass on bad news (Rosen & Tesser, 1970) and the original SPIKES paper
// (Baile et al., 2000) did not open and are not used as sources. Feedback (No. 19), organisational justice (No. 70),
// asking questions (No. 147) and job insecurity (No. 164): not repeated.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 171,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Bad news:", "Lajmi i keq:", "Schlechte Nachrichten:"), x("why it waits and how to say it", "pse vonohet dhe si thuhet", "warum sie warten und wie man sie sagt")],
  sub: x(
    "A mark on a face that almost nobody mentioned, four studies of who wants to be told, six steps from the cancer ward, 24 people who had to tell colleagues their jobs were going, how fair a message is, and a card for the conversation.",
    "Një njollë në fytyrë që pothuajse askush nuk e përmendi, katër studime për çfarë hamendëson ai që flet dhe çfarë do ai që dëgjon, gjashtë hapa nga onkologjia, 24 veta që duhej t'u thoshin kolegëve se po u hiqej puna, sa i drejtë është një mesazh, dhe një kartë për bisedën.",
    "Ein Fleck im Gesicht, den fast niemand erwähnte, vier Studien dazu, wer es wissen will, sechs Schritte aus der Onkologie, 24 Menschen, die Kollegen den Stellenabbau mitteilen mussten, wie fair eine Nachricht ist, und eine Karte für das Gespräch."),
  seo: x(
    "Why bad news is held back, what people really want to be told, six steps from oncology, 24 bearers of job cuts, and a card for the conversation.",
    "Pse mbahet lajmi i keq, çfarë duan njerëzit t'u thuhet, gjashtë hapa nga onkologjia, 24 veta që njoftuan shkurtime dhe një kartë për bisedën.",
    "Warum schlechte Nachrichten liegen bleiben, was Menschen hören wollen, sechs Schritte aus der Onkologie, 24 Überbringer und eine Gesprächskarte."),
  feature: x(
    "We hold bad news back because we think the other person would rather not hear it. In one test, 155 people noticed a mark on a researcher's face and four told her. Issue 171 shows how far givers underestimate what receivers want to know, which six steps doctors use for the hardest news, what 24 people learned from telling colleagues that their jobs were at risk, why nerves are not the enemy of a fair message, and ends with a card for the conversation.",
    "E mbajmë lajmin e keq sepse mendojmë se tjetri nuk do ta dëgjojë. Në një provë, 155 veta e vunë re një njollë në fytyrën e një studiueseje dhe katër ia thanë. Numri 171 tregon sa e nënvlerësojnë ata që flasin dëshirën e tjetrit për ta ditur, cilat gjashtë hapa përdorin mjekët për lajmet më të rënda, çfarë mësuan 24 veta që u thanë kolegëve se puna e tyre ishte në rrezik, pse ankthi nuk është armiku i një mesazhi të drejtë, dhe mbyllet me një kartë për bisedën.",
    "Wir halten schlechte Nachrichten zurück, weil wir glauben, der andere wolle sie nicht hören. In einem Test bemerkten 155 Menschen einen Fleck im Gesicht einer Forscherin, vier sagten es ihr. Ausgabe 171 zeigt, wie stark Sprechende den Wunsch der anderen unterschätzen, welche sechs Schritte Ärzte für die schwersten Nachrichten nutzen, was 24 Menschen lernten, die Kollegen sagen mussten, dass ihre Stelle gefährdet ist, warum Nervosität kein Feind einer fairen Nachricht ist, und endet mit einer Karte für das Gespräch."),
  figure: { n: pcd("2.6"), by: "Abi-Esber et al., 2022", t: x(
    "of the 155 people who said they had noticed a mark on the researcher's face told her about it: four people.",
    "e 155 vetave që thanë se e kishin vënë re njollën në fytyrën e studiueses ia treguan asaj: katër veta.",
    "der 155 Menschen, die den Fleck im Gesicht der Forscherin nach eigenen Worten bemerkt hatten, sagten es ihr: vier Personen.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The mark nobody mentioned", "Njolla që askush nuk e përmendi", "Der Fleck, den niemand erwähnte") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Twenty-four bearers of bad news", "Njëzet e katër veta që e sollën lajmin", "Vierundzwanzig Überbringer") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The bad-news card", "Karta e lajmit të keq", "Die Karte für schlechte Nachrichten") },
  ],
  sources: ["badnews-abiesber-2022", "badnews-mccollom-2026", "badnews-ashman-2012", "badnews-hillebrandt-2021"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Every manager has carried a piece of bad news a day longer than necessary. The reason sounds kind: why spoil their weekend? This issue asks whom the delay really spares, and what a person needs from you when the news finally comes.",
        "Çdo drejtues e ka mbajtur një lajm të keq një ditë më shumë se ç'duhej. Arsyeja tingëllon e mirë: pse t'ia prish fundjavën? Ky numër pyet kë kursen vërtet vonesa, dhe çfarë i duhet tjetrit prej teje kur lajmi vjen më në fund.",
        "Jede Führungskraft hat eine schlechte Nachricht schon einen Tag länger getragen als nötig. Der Grund klingt freundlich: Warum das Wochenende verderben? Diese Ausgabe fragt, wen das Warten wirklich schont und was ein Mensch braucht, wenn die Nachricht schließlich kommt."),
      body: x(
        "Almost nobody told a researcher about the mark on her face. In four studies, those who could speak thought the other person wanted to know less than that person did. Doctors have six steps for hard news. Public-service managers who announced job cuts say what waiting and vagueness did. In written messages, the more anxious were not the less fair. A card for the conversation closes the issue.",
        "Njerëzit nuk i thanë pothuajse asgjë një studiueseje për njollën në fytyrën e saj. Në katër studime, ata që mund të flisnin menduan se tjetri donte ta dinte më pak sesa donte vërtet. Mjekët kanë gjashtë hapa për lajmet e rënda. Drejtues të shërbimeve publike që njoftuan shkurtime tregojnë çfarë bënë pritja dhe fjalët e paqarta. Një grup mesazhesh të shkruara tregon se ata me më shumë ankth nuk ishin më pak të drejtë. Një kartë për bisedën e mbyll numrin.",
        "Kaum jemand sagte einer Forscherin etwas über den Fleck in ihrem Gesicht. In vier Studien glaubten die, die sprechen konnten, der andere wolle es weniger wissen, als er es wollte. Ärzte haben sechs Schritte für schwere Nachrichten. Führungskräfte im öffentlichen Dienst, die Stellenabbau verkündeten, berichten, was Warten und Vagheit anrichteten. Geschriebene Nachrichten zeigen: Wer nervöser war, schrieb nicht weniger fair. Eine Karte für das Gespräch schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The mark", "Njolla që", "Der Fleck,"), x("nobody mentioned", "askush nuk e përmendi", "den niemand erwähnte")],
      lead: x(
        "On a university campus, a researcher asked passers-by to fill in a short survey. On her face was a mark anyone could have pointed out: lipstick, chocolate or red marker. It would have taken her seconds to wipe off. The real question was who would tell her.",
        "Në një kampus universiteti, një studiuese u kërkoi kalimtarëve të plotësonin një anketë të shkurtër. Në fytyrë kishte një njollë që kushdo mund t'ia tregonte: buzëkuq, çokollatë ose marker i kuq. Do ta fshinte për pak sekonda. Pyetja e vërtetë ishte kush do t'ia thoshte.",
        "Auf einem Universitätscampus bat eine Forscherin Passanten um eine kurze Umfrage. In ihrem Gesicht war ein Fleck, auf den jeder hätte hinweisen können: Lippenstift, Schokolade oder roter Filzstift. In Sekunden wäre er weggewischt gewesen. Die eigentliche Frage war, wer es ihr sagt."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("4 of 155", "4 nga 155", "4 von 155"), t: x("people who had noticed the mark told her", "veta që e kishin vënë re njollën ia thanë", "Menschen, die den Fleck bemerkt hatten, sagten es ihr") },
          { n: pc(3), t: x("of the reasons given for silence mentioned that telling her might have helped", "e arsyeve të dhëna për heshtjen përmendën se t'ia thoshin mund ta kishte ndihmuar", "der genannten Gründe für das Schweigen erwähnten, dass ein Hinweis ihr hätte helfen können") },
        ] },
        { type: "p", text: x(
          "Asked why they had kept quiet, people spoke about what it might cost them (37% of comments) or how she might feel (40%). Asked how much she would want to know, they put it at 5.7 on a scale of 1 to 10. They saw the awkward moment clearly and the use of the news hardly at all.",
          "Kur u pyetën pse kishin heshtur, njerëzit folën për çfarë mund t'u kushtonte atyre (37% e komenteve) ose si mund të ndihej ajo (40%). Kur u pyetën sa do të donte ajo ta dinte, e vlerësuan me 5,7 në një shkallë nga 1 në 10. E shihnin qartë çastin e sikletit dhe fare pak dobinë e lajmit.",
          "Nach dem Grund ihres Schweigens gefragt, sprachen die Leute davon, was es sie kosten könnte (37 % der Kommentare) oder wie sie sich fühlen würde (40 %). Wie gern sie es wissen wolle, schätzten sie auf 5,7 von 10. Den peinlichen Moment sahen sie klar, den Nutzen der Nachricht kaum.") },
        { type: "callout", reading: true, text: x(
          "If four people in 155 speak up about chocolate on a cheek, a manager who has heard nothing about a real problem should not take silence for good news.",
          "Nëse për çokollatë në faqe flasin katër veta nga 155, një drejtues që s'ka dëgjuar gjë për një problem të vërtetë nuk duhet ta marrë heshtjen për lajm të mirë.",
          "Wenn von 155 Menschen vier etwas über Schokolade auf der Wange sagen, sollte eine Führungskraft Schweigen über ein echtes Problem nicht für eine gute Nachricht halten.") },
      ],
      note: x(
        "Abi-Esber et al. (2022), pilot study, three days on one campus. A further 57 of 212 people said they had not noticed the mark and are not counted. Speaking up inside a team, and what makes it safe, is in No. 4 of the Review.",
        "Abi-Esber et al. (2022), studim paraprak, tri ditë në një kampus. 57 të tjerë nga 212 vetat thanë se nuk e kishin vënë re njollën dhe nuk numërohen. Të folurit hapur brenda ekipit, dhe çfarë e bën të sigurt, është te Nr. 4 i Review-t.",
        "Abi-Esber et al. (2022), Vorstudie, drei Tage auf einem Campus. Weitere 57 von 212 Personen gaben an, den Fleck nicht bemerkt zu haben, und zählen nicht mit. Offenes Ansprechen im Team und was es sicher macht, steht in Nr. 4 der Review."),
      source: ["badnews-abiesber-2022"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("They want to know", "Duan ta dinë", "Sie wollen es wissen,"), x("more than you think", "më shumë se ç'mendon", "mehr als Sie denken")],
      lead: x(
        "The same team ran further studies on news about something that had gone wrong and could still be put right. Some took the part of the one who could speak, others the part of the one it concerned. How much, from 0 to 10, does the other person want to be told?",
        "I njëjti ekip bëri studime të tjera për lajme mbi diçka që kishte shkuar keq dhe mund të ndreqej ende. Disa mbajtën rolin e atij që mund të fliste, të tjerët të atij që i përkiste lajmi. Sa, nga 0 në 10, dëshiron tjetri t'i thuhet?",
        "Dasselbe Team untersuchte Nachrichten über etwas, das schiefgegangen war und sich noch beheben ließ. Die einen übernahmen die Rolle derer, die sprechen konnten, die anderen die der Betroffenen. Wie sehr, von 0 bis 10, möchte der andere es erfahren?"),
      blocks: [
        { type: "dumbbell", from: x("Guessed", "E hamendësuar", "Vermutet"), to: x("Actually wanted", "E dëshiruar vërtet", "Wirklich gewünscht"), min: 0, max: 10, rowH: 26, source: ["badnews-abiesber-2022"],
          label: x("Wish to be told, 0 to 10, average by study (2022)", "Dëshira për t'u njoftuar, 0 deri në 10, mesatarja sipas studimit (2022)", "Wunsch, es zu erfahren, 0 bis 10, Mittelwert je Studie (2022)"),
          rows: [
            { k: x("Imagined at work", "Raste të imagjinuara", "Vorgestellte Fälle"), a: 6.16, an: dec("6.2"), b: 7.66, bn: dec("7.7") },
            { k: x("Recalled cases", "Raste të kujtuara", "Erinnerte Fälle"), a: 5.43, an: dec("5.4"), b: 7.28, bn: dec("7.3") },
            { k: x("Pairs, on a video call", "Çifte, në video", "Paare per Video"), a: 5.18, an: dec("5.2"), b: 6.98, bn: dec("7.0") },
            { k: x("Recalled, repeated", "Të kujtuara, sërish", "Erinnert, wiederholt"), a: 4.21, an: dec("4.2"), b: 7.8, bn: dec("7.8"), alert: true },
          ] },
        { type: "p", text: x(
          "The gap was there in every study. In the pairs, 86% of those concerned chose to be told, while 48% of the others chose to tell. One question narrowed the gap: how much would you have wanted someone to tell you? The guess rose from 4.2 to 5.8, still short of 7.8.",
          "Hendeku ishte në çdo studim. Te çiftet, 86% e atyre që u përkiste zgjodhën t'u thuhej, ndërsa 48% e të tjerëve zgjodhën ta thoshin. Një pyetje e ngushtoi hendekun: sa do të kishe dashur ti të ta thoshte dikush? Hamendësimi u ngrit nga 4,2 në 5,8, prapë nën 7,8.",
          "Die Lücke zeigte sich in jeder Studie. Bei den Paaren wollten 86 % der Betroffenen es hören, aber nur 48 % der anderen es sagen. Eine Frage verkleinerte die Lücke: Wie sehr hätten Sie gewollt, dass man es Ihnen sagt? Die Vermutung stieg von 4,2 auf 5,8, noch immer unter 7,8.") },
        { type: "callout", reading: true, text: x(
          "“They would rather not know” is a guess, and in these studies it was wrong in the same direction every time.",
          "“Më mirë të mos e dijë” është një hamendësim, dhe në këto studime gaboi çdo herë në të njëjtin drejtim.",
          "„Das will er lieber nicht wissen“ ist eine Vermutung, und in diesen Studien lag sie jedes Mal in derselben Richtung falsch.") },
      ],
      note: x(
        "Abi-Esber et al. (2022), averages on a scale of 0 to 10; 721, 398, 100 and 561 people in the UK and the US, online or students. The news was a fault that could be fixed, not a dismissal; rank was not tested. Feedback as a habit is in No. 19.",
        "Abi-Esber et al. (2022), mesatare në një shkallë 0 deri në 10; 721, 398, 100 dhe 561 veta në Britani dhe SHBA, online ose studentë. Lajmi ishte një gabim që ndreqej, jo një pushim nga puna; rangu nuk u provua. Feedback-u si zakon është te Nr. 19.",
        "Abi-Esber et al. (2022), Mittelwerte auf einer Skala von 0 bis 10; 721, 398, 100 und 561 Personen in Großbritannien und den USA, online oder Studierende. Es ging um behebbare Fehler, nicht um Kündigungen; der Rang wurde nicht geprüft. Feedback als Gewohnheit steht in Nr. 19."),
      source: ["badnews-abiesber-2022"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Six steps", "Gjashtë hapa", "Sechs Schritte"), x("from the cancer ward", "nga onkologjia", "aus der Onkologie")],
      lead: x(
        "Doctors who treat cancer have to give the hardest news of all, again and again. In 2000, Walter Baile and colleagues set out six steps under the name SPIKES. Twenty-five years later, Joseph McCollom and Mazie Tsang looked back at what each step is for.",
        "Mjekëve që trajtojnë kancerin u duhet të japin lajmet më të rënda, sërish e sërish. Më 2000, Walter Baile dhe kolegët vunë në radhë gjashtë hapa me emrin SPIKES. Njëzet e pesë vjet më vonë, Joseph McCollom dhe Mazie Tsang panë prapa se për çfarë shërben secili hap.",
        "Ärzte in der Krebsmedizin müssen die schwersten Nachrichten überbringen, immer wieder. Im Jahr 2000 ordneten Walter Baile und Kollegen das Gespräch in sechs Schritte, SPIKES genannt. 25 Jahre später blickten Joseph McCollom und Mazie Tsang zurück, wozu jeder Schritt dient."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Setting", "Vendi", "Der Rahmen"), p: x("a quiet, private room; sit down, silence the phone, say how much time there is", "një dhomë e qetë, pa të tjerë; ulu, hiqi zërin telefonit, thuaj sa kohë ka", "ein ruhiger Raum ohne Dritte; hinsetzen, Telefon stumm, sagen, wie viel Zeit da ist") },
          { h: x("Perception", "Çfarë di tjetri", "Der Wissensstand"), p: x("ask first what the person already understands", "pyet së pari çfarë ka kuptuar deri tani", "erst fragen, was der andere schon weiß") },
          { h: x("Invitation", "Sa do të dijë", "Die Einladung"), p: x("ask how much detail they want now", "pyet sa hollësi do tani", "fragen, wie viele Einzelheiten er jetzt möchte") },
          { h: x("Knowledge", "Lajmi", "Die Nachricht"), p: x("warn that hard news is coming, then plain words, a pause, a check", "paralajmëro se vjen një lajm i rëndë, pastaj fjalë të thjeshta, një pauzë, një pyetje", "ankündigen, dass etwas Schweres kommt, dann klare Worte, Pause, Rückfrage") },
          { h: x("Emotion, then strategy", "Ndjenja, pastaj plani", "Gefühl, dann Plan"), p: x("name the feeling, allow silence, close with a clear next step", "njihe ndjenjën, lëre heshtjen, mbylle me një hap të qartë", "das Gefühl anerkennen, Stille zulassen, mit einem klaren nächsten Schritt schließen") },
        ] },
        { type: "p", text: x(
          "The news itself comes fourth. Before it stand three things a manager in a hurry tends to skip: the room, what the person already knows, and how much they can take in now. The authors warn against overly technical terms and against blunt, isolating sentences alike.",
          "Vetë lajmi vjen i katërti. Para tij janë tri gjëra që një drejtues me nxitim i kapërcen: vendi, çfarë di tjetri tashmë dhe sa mund të marrë tani. Autorët paralajmërojnë njësoj për termat tepër teknikë dhe për fjalitë e ftohta që e lënë njeriun vetëm.",
          "Die Nachricht selbst kommt an vierter Stelle. Davor stehen drei Dinge, die man in Eile überspringt: der Raum, was der andere schon weiß und wie viel er jetzt aufnehmen kann. Die Autoren warnen vor zu vielen Fachbegriffen ebenso wie vor schroffen Sätzen, die den anderen allein lassen.") },
      ],
      note: x(
        "McCollom & Tsang (2026), The Oncologist, a commentary, not a test; the last two of the six steps are in one row here. Made for talks with patients, and also used, they write, for feedback to learners. Using it at work is the editors' step. The 2000 paper itself did not open.",
        "McCollom & Tsang (2026), The Oncologist, një koment, jo një provë; dy hapat e fundit nga gjashtë janë këtu në një rresht. Është bërë për bisedat me pacientët dhe, shkruajnë ata, përdoret edhe për feedback ndaj nxënësve. Kalimi te puna është i redaksisë. Punimi i vitit 2000 nuk u hap.",
        "McCollom & Tsang (2026), The Oncologist, ein Kommentar, keine Prüfung; die letzten zwei der sechs Schritte stehen hier in einer Zeile. Gemacht für Patientengespräche und laut den Autoren auch für Feedback an Lernende genutzt. Die Übertragung auf die Arbeit stammt von der Redaktion. Der Text von 2000 ließ sich nicht öffnen."),
      source: ["badnews-mccollom-2026"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Twenty-four bearers", "Njëzet e katër veta", "Vierundzwanzig"), x("of bad news", "që e sollën lajmin", "Überbringer")],
      lead: x(
        "Early in 2011, Ian Ashman interviewed 24 people from nine public bodies in the north-west of England. All had told colleagues, face to face, that their jobs were at risk or gone. Every one of them said they had been generally unprepared the first time.",
        "Në fillim të 2011-s, Ian Ashman intervistoi 24 veta nga nëntë ente publike në veriperëndim të Anglisë. Të gjithë u kishin thënë kolegëve, ballë për ballë, se puna e tyre ishte në rrezik ose kishte marrë fund. Secili tha se herën e parë kishte qenë përgjithësisht i papërgatitur.",
        "Anfang 2011 befragte Ian Ashman 24 Personen aus neun öffentlichen Einrichtungen im Nordwesten Englands. Alle hatten Kollegen persönlich gesagt, dass ihre Stelle gefährdet oder gestrichen ist. Jede von ihnen sagte, beim ersten Mal im Großen und Ganzen unvorbereitet gewesen zu sein."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("The long wait", "Pritja e gjatë", "Das lange Warten"), p: x("a process that took so long “that that in itself became a problem”", "një proces që zgjati aq shumë sa u bë vetë problem", "ein Verfahren, das so lange dauerte, dass es selbst zum Problem wurde") },
          { h: x("False hope", "Shpresa e rreme", "Falsche Hoffnung"), p: x("talk of other posts that hardly existed: “a bit of hope that's not there”", "fjalë për vende të tjera pune që pothuajse nuk ekzistonin i jepnin njerëzve një shpresë pa bazë", "Reden von anderen Stellen, die es kaum gab, nährten eine Hoffnung ohne Grundlage") },
          { h: x("“We don't know”", "“Nuk dimë gjë”", "„Wir wissen nichts“"), p: x("meant honestly, but it made the speakers look incompetent", "e thënë me ndershmëri, por i bënte të dukeshin të paaftë", "ehrlich gemeint, ließ die Sprechenden aber unfähig wirken") },
          { h: x("The newspaper first", "Gazeta e para", "Erst die Zeitung"), p: x("a politician told the press; many staff read there that their jobs were at risk", "një politikan ia tha shtypit; shumë punonjës e lexuan aty se puna e tyre ishte në rrezik", "ein Politiker informierte die Presse; viele Beschäftigte lasen dort, dass ihre Stelle gefährdet ist") },
        ] },
        { type: "p", text: x(
          "Their training had covered law and procedure, never the human side. Managers outside HR still thought it right that they did it: better to hear it from someone you know and trust than from a stranger. A clear majority said the role had followed them home.",
          "Trajnimi i tyre kishte mbuluar ligjin dhe procedurën, kurrë anën njerëzore. Drejtuesit jashtë burimeve njerëzore prapë mendonin se ishte e drejtë ta bënin vetë: më mirë ta dëgjosh nga dikush që e njeh dhe i beson sesa nga një i huaj. Një shumicë e qartë tha se roli i kishte ndjekur deri në shtëpi.",
          "Ihre Schulung hatte Recht und Verfahren behandelt, nie die menschliche Seite. Führungskräfte außerhalb der Personalabteilung hielten es trotzdem für richtig, es selbst zu tun: besser von jemandem, den man kennt und dem man vertraut, als von einem Fremden. Eine klare Mehrheit nahm die Rolle mit nach Hause.") },
        { type: "callout", reading: true, text: x(
          "Waiting for complete information and staying silent are two things. You can say today what is known, what is not, and on which day you will speak again.",
          "Të presësh informacionin e plotë dhe të heshtësh janë dy gjëra. Mund të thuash sot çfarë dihet, çfarë jo dhe cilën ditë do të flasësh sërish.",
          "Auf vollständige Informationen zu warten und zu schweigen sind zweierlei. Man kann heute sagen, was feststeht, was nicht und an welchem Tag man wieder spricht.") },
      ],
      note: x(
        "Ashman (2012), Acas Research Paper; interviews, 14 of them with HR staff, people who agreed to talk. It shows how they lived it, not how often it happens. Those who were told were not asked. The fear of losing a job is in No. 164.",
        "Ashman (2012), punim kërkimor i Acas-it; intervista, 14 prej tyre me njerëz të burimeve njerëzore, veta që pranuan të flisnin. Tregon si e përjetuan, jo sa shpesh ndodh. Ata që morën lajmin nuk u pyetën. Frika e humbjes së punës është te Nr. 164.",
        "Ashman (2012), Forschungspapier für Acas; Interviews, 14 davon mit Personalern, mit Menschen, die reden wollten. Es zeigt, wie sie es erlebten, nicht wie oft es vorkommt. Die Betroffenen wurden nicht befragt. Die Angst um den Arbeitsplatz steht in Nr. 164."),
      source: ["badnews-ashman-2012"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Nervous,", "Me ankth,", "Nervös"), x("and still fair", "dhe prapë i drejtë", "und trotzdem fair")],
      lead: x(
        "Annika Hillebrandt and colleagues asked four groups, 773 people in all, to write what they would say to an employee who was being laid off or refused a promotion. Two coders, who saw none of the other answers, scored each text from 1 to 5 for politeness, dignity and concern.",
        "Annika Hillebrandt dhe kolegët u kërkuan katër grupeve, 773 veta gjithsej, të shkruanin çfarë do t'i thoshin një punonjësi që po e pushonin ose që nuk po e ngrinin në detyrë. Dy vlerësues, që nuk i shihnin përgjigjet e tjera, i dhanë çdo teksti nga 1 në 5 për mirësjellje, dinjitet dhe kujdes.",
        "Annika Hillebrandt und Kollegen baten vier Gruppen, zusammen 773 Personen, aufzuschreiben, was sie jemandem sagen würden, der entlassen oder nicht befördert wird. Zwei Bewerter, die die übrigen Antworten nicht kannten, benoteten jeden Text von 1 bis 5 nach Höflichkeit, Würde und Anteilnahme."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("2.8–3.0", "2,8–3,0", "2,8–3,0"), t: x("average fairness of the messages, of 5, in the four groups", "drejtësia mesatare e mesazheve, nga 5, në katër grupet", "durchschnittliche Fairness der Nachrichten, von 5, in den vier Gruppen") },
          { n: x("0.19–0.26", "0,19–0,26", "0,19–0,26"), t: x("correlation with anxiety: the more anxious wrote slightly fairer messages", "lidhja me ankthin: ata me më shumë ankth shkruan mesazhe pak më të drejta", "Zusammenhang mit Angst: Wer ängstlicher war, schrieb etwas fairere Nachrichten") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("Days held", "Ditë të mbajtura", "Tage zurückgehalten"), p: x("from the day you were sure to the day you said it", "nga dita kur u bëre i sigurt te dita kur e the", "vom Tag der Gewissheit bis zum Tag, an dem Sie es sagten") },
          { h: x("Heard elsewhere", "E dëgjuar gjetkë", "Anderswo gehört"), p: x("how many knew before you told them, and from whom", "sa veta e dinin para se t'ua thoshe, dhe nga kush", "wie viele es vorher wussten, und von wem") },
          { h: x("Three signs", "Tri shenja", "Drei Zeichen"), p: x("polite, with dignity, with concern: read the text once for each", "me mirësjellje, me dinjitet, me kujdes: lexoje tekstin një herë për secilën", "höflich, mit Würde, mit Anteilnahme: den Text für jedes einmal lesen") },
          { h: x("The second talk", "Biseda e dytë", "Das zweite Gespräch"), p: x("whether it took place on the day you named", "a u bë ditën që premtove", "ob es am genannten Tag stattfand") },
        ] },
      ],
      note: x(
        "Hillebrandt et al. (2021), Human Relations; averages on a scale of 1 to 5, written to imagined employees. The links are small and are associations: anxiety was not shown to make a message fairer. The rows are the editors' proposal. Fairness as a whole is in No. 70.",
        "Hillebrandt et al. (2021), Human Relations; mesatare në një shkallë 1 deri në 5, të shkruara për punonjës të imagjinuar. Lidhjet janë të vogla dhe janë vetëm lidhje: nuk u tregua se ankthi e bën mesazhin më të drejtë. Rreshtat janë propozim i redaksisë. Drejtësia në tërësi është te Nr. 70.",
        "Hillebrandt et al. (2021), Human Relations; Mittelwerte auf einer Skala von 1 bis 5, geschrieben an vorgestellte Beschäftigte. Die Zusammenhänge sind klein und nur Zusammenhänge: Dass Angst eine Nachricht fairer macht, ist nicht gezeigt. Die Zeilen sind ein Vorschlag der Redaktion. Fairness insgesamt steht in Nr. 70."),
      source: ["badnews-hillebrandt-2021"],
    },
    {
      id: "tool", tool: "/tools/action-tracker/", more: "what-a-timely-no-is-worth",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The bad-news", "Karta", "Die Karte für"), x("card", "e lajmit të keq", "schlechte Nachrichten")],
      lead: x(
        "Fill it in on the day you become sure, before the first conversation. What you promise in the room, the answer you still owe and the second talk, goes into the Action Tracker with a name and a date. The news itself, and anything personal, stays out of it.",
        "Plotësoje ditën kur bëhesh i sigurt, para bisedës së parë. Ajo që premton në dhomë, përgjigjja që ke ende borxh dhe biseda e dytë, hyn te Action Tracker me një emër dhe një datë. Vetë lajmi, dhe çdo gjë personale, mbetet jashtë tij.",
        "Füllen Sie sie an dem Tag aus, an dem Sie sicher sind, vor dem ersten Gespräch. Was Sie im Raum versprechen, die noch offene Antwort und das zweite Gespräch, kommt mit Name und Datum in den Action Tracker. Die Nachricht selbst und alles Persönliche bleiben draußen."),
      blocks: [
        { type: "form", items: [
          { h: x("The news in one sentence", "Lajmi në një fjali", "Die Nachricht in einem Satz"), hint: x("plain words, the decision and from when it applies", "fjalë të thjeshta, vendimi dhe prej kur vlen", "klare Worte, die Entscheidung und ab wann sie gilt") },
          { h: x("Known since", "E di që nga", "Bekannt seit"), hint: x("the date, and what I am still waiting for", "data, dhe çfarë po pres ende", "das Datum und worauf ich noch warte") },
          { h: x("Who hears it first", "Kush e dëgjon i pari", "Wer es zuerst hört"), hint: x("the person concerned, before the team and any notice", "ai që i përket, para ekipit dhe çdo njoftimi", "die betroffene Person, vor dem Team und jedem Aushang") },
          { h: x("If it were me", "Po të isha unë", "Wenn ich es wäre"), hint: x("would I want to be told, when and by whom", "a do të doja të ma thoshin, kur dhe kush", "würde ich es wissen wollen, wann und von wem") },
          { h: x("What I don't know yet", "Çfarë nuk e di ende", "Was ich noch nicht weiß"), hint: x("said aloud, with the day I will answer", "e thënë me zë, me ditën kur do të përgjigjem", "offen gesagt, mit dem Tag der Antwort") },
          { h: x("The next step", "Hapi tjetër", "Der nächste Schritt"), hint: x("one thing that happens now, and the second talk", "një gjë që ndodh tani, dhe biseda e dytë", "eine Sache, die jetzt geschieht, und das zweite Gespräch") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on the question tested by Abi-Esber et al. (2022), the steps in McCollom & Tsang (2026) and the experiences in Ashman (2012). It has not been tested. For a dismissal, law and works council come first; this is not legal advice.",
        "Karta është propozim i redaksisë, i ndërtuar mbi pyetjen që provuan Abi-Esber et al. (2022), hapat te McCollom & Tsang (2026) dhe përvojat te Ashman (2012). Nuk është provuar. Për një pushim nga puna, ligji dhe këshilli i punonjësve vijnë të parët; kjo nuk është këshillë ligjore.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf die von Abi-Esber et al. (2022) getestete Frage, die Schritte bei McCollom & Tsang (2026) und die Erfahrungen bei Ashman (2012). Sie ist nicht geprüft. Bei Kündigungen gehen Recht und Betriebsrat vor; dies ist keine Rechtsberatung."),
      source: ["badnews-abiesber-2022", "badnews-mccollom-2026", "badnews-ashman-2012"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
