// Management Review, No. 146: The message written by AI: what happens to trust when the reader knows: what the use of
// suggested replies did to a conversation and to the partner's image, how people judge their own and others' AI help
// with messages, a model of what the reader attributes, what four experiments found about the person who uses AI at
// work, why the answer depends on how the question is asked, and a note on how a report was written. Block: AI. Facts
// and their sources: docs/revista/management-review-nr-146.md. Read in full: Hohenstein et al. (2023), Scientific
// Reports, at PubMed Central with its correction (funding only); Reif, Larrick & Soll (2025), PNAS, at PubMed Central;
// Purcell, Dong, Nussberger, Köbis & Jakesch (2026, first online 2024), British Journal of Psychology, at PubMed
// Central. Not used: Lim & Schmälzle (arXiv 2311.15544; read, health tweets, the effects were weak), Jakesch et al.
// (2019, ACM; closed), Schilke & Reimann (PsyArXiv; the server did not deliver the file). The AI Act's rules on
// labelling are No. 41, generative AI at work No. 51, AI-text detectors No. 136: not repeated.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);
// Thousands: "4,439" in English, "4.439" in Albanian and German.
const th = (n) => x(n, n.replace(",", "."), n.replace(",", "."));

export default {
  number: 146,
  block: "ai",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The message written by AI:", "Mesazhi i shkruar nga AI:", "Die Nachricht von der KI:"), x("trust when the reader knows", "besimi kur lexuesi e di", "Vertrauen, wenn der Leser es weiß")],
  sub: x(
    "What suggested replies did to a conversation and to the partner's image, how people judge their own and others' AI help with messages, what the reader attributes, what four experiments found about colleagues who use AI, and a note on how a report was written.",
    "Çfarë u bënë përgjigjet e sugjeruara një bisede dhe imazhit të bashkëbiseduesit, si i gjykojnë njerëzit ndihmën e AI-së në mesazhet e tyre dhe të të tjerëve, çfarë i atribuon lexuesi, çfarë gjetën katër eksperimente për kolegët që përdorin AI, dhe një shënim se si u shkrua një raport.",
    "Was vorgeschlagene Antworten mit einem Gespräch und dem Bild des Gegenübers machten, wie Menschen KI-Hilfe bei eigenen und fremden Nachrichten beurteilen, was der Leser zuschreibt, was vier Experimente über Kollegen mit KI fanden, und ein Vermerk, wie ein Bericht entstand."),
  seo: x(
    "AI-written messages at work: suspicion costs more than use, why people hide AI help, what four experiments found, and a note on how a report was written.",
    "Mesazhet e shkruara me AI në punë: dyshimi kushton më shumë se përdorimi, pse fshihet ndihma e AI-së, katër eksperimente dhe një shënim për raportin.",
    "KI-geschriebene Nachrichten: Verdacht kostet mehr als Nutzung, warum KI-Hilfe verschwiegen wird, vier Experimente und ein Vermerk zum Bericht."),
  feature: x(
    "The e-mail to the team, the reply to a complaint, the weekly report: more and more of them start as a draft from a machine. The reader may notice, or only suspect. In one experiment, the partners who were thought to use suggested replies were judged less cooperative, while the actual use made the talk warmer. Issue 146 looks at what happens to trust when the reader knows, why people use AI and do not say so, what four experiments found about colleagues who use it, why the answer depends on the question, and a short note that says how a report was written.",
    "Emaili për ekipin, përgjigjja ndaj një ankese, raporti javor: gjithnjë e më shumë prej tyre nisin si draft nga një makinë. Lexuesi mund ta vërejë, ose vetëm ta dyshojë. Në një eksperiment, bashkëbiseduesit që mendohej se përdornin përgjigje të sugjeruara u gjykuan si më pak bashkëpunues, ndërsa përdorimi i vërtetë e bëri bisedën më të ngrohtë. Numri 146 shikon çfarë i ndodh besimit kur lexuesi e di, pse njerëzit e përdorin AI-në dhe nuk e thonë, çfarë gjetën katër eksperimente për kolegët që e përdorin, pse përgjigjja varet nga pyetja, dhe një shënim të shkurtër që thotë si u shkrua një raport.",
    "Die E-Mail ans Team, die Antwort auf eine Beschwerde, der Wochenbericht: Immer mehr davon beginnen als Entwurf einer Maschine. Der Leser merkt es vielleicht, oder vermutet es nur. In einem Experiment galten Partner, denen man vorgeschlagene Antworten unterstellte, als weniger kooperativ, während die tatsächliche Nutzung das Gespräch wärmer machte. Ausgabe 146 zeigt, was mit Vertrauen geschieht, wenn der Leser es weiß, warum Menschen KI nutzen und es nicht sagen, was vier Experimente über Kollegen mit KI fanden, warum die Antwort von der Frage abhängt, und einen kurzen Vermerk, wie ein Bericht entstand."),
  figure: { n: dpc("14.3"), by: "Hohenstein et al., 2023", t: x(
    "of the messages were suggested replies sent with one tap, when pairs could use them; the conversations ran faster and warmer, yet a partner suspected of using them was judged less cooperative.",
    "e mesazheve ishin përgjigje të sugjeruara të dërguara me një prekje, kur çiftet mund t'i përdornin; bisedat ecën më shpejt dhe më ngrohtë, por bashkëbiseduesi i dyshuar se i përdorte u gjykua më pak bashkëpunues.",
    "der Nachrichten waren vorgeschlagene Antworten, mit einem Tippen gesendet, wenn Paare sie nutzen konnten; die Gespräche liefen schneller und wärmer, doch ein Partner unter Verdacht galt als weniger kooperativ.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Suspicion costs more than use", "Dyshimi kushton më shumë se përdorimi", "Verdacht kostet mehr als Nutzung") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The colleague who uses AI", "Kolegu që përdor AI", "Der Kollege, der KI nutzt") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Say how it was written", "Thuaj si u shkrua", "Sagen, wie es entstand") },
  ],
  sources: ["aimsg-hohenstein-2023", "aimsg-reif-2025", "aimsg-purcell-2026"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A manager writes to the team, answers a guest, sends the weekly figures upward. Writing tools now offer to draft all of it. The question is no longer whether the text is good, but what the reader thinks of the writer once he knows, or only suspects, that a machine helped. This issue looks at that judgment, and at what a writer can do about it.",
        "Një menaxher i shkruan ekipit, i përgjigjet një klienti, i dërgon shifrat javore eprorit. Veglat e shkrimit tani ofrojnë ta hartojnë të gjithë. Pyetja nuk është më nëse teksti është i mirë, por çfarë mendon lexuesi për shkruesin kur e di, ose vetëm e dyshon, se ndihmoi një makinë. Ky numër shikon atë gjykim, dhe çfarë mund të bëjë shkruesi për të.",
        "Eine Führungskraft schreibt dem Team, antwortet einem Gast, schickt die Wochenzahlen nach oben. Schreibwerkzeuge bieten an, all das zu entwerfen. Die Frage ist nicht mehr, ob der Text gut ist, sondern was der Leser vom Schreiber hält, wenn er weiß oder nur vermutet, dass eine Maschine half. Diese Ausgabe betrachtet dieses Urteil und was der Schreiber tun kann."),
      body: x(
        "In a messaging experiment, suggested replies made talk faster and warmer, but suspected use cost the partner. People expect others to use AI for messages far more than they do. Four experiments with 4,439 people found that colleagues who use AI are seen as lazier, unless the reader uses it too. Asked side by side, people prefer open use to secret use. A short note on how a report was written closes the issue.",
        "Në një eksperiment me mesazhe, përgjigjet e sugjeruara e bënë bisedën më të shpejtë dhe më të ngrohtë, por përdorimi i dyshuar i kushtoi bashkëbiseduesit. Njerëzit presin që të tjerët ta përdorin AI-në për mesazhe shumë më tepër se vetë. Katër eksperimente me 4.439 veta gjetën se kolegët që përdorin AI shihen si më dembelë, përveç kur lexuesi e përdor edhe vetë. Kur krahasojnë drejtpërdrejt, njerëzit e parapëlqejnë përdorimin e hapur. Një shënim i shkurtër për si u shkrua një raport e mbyll numrin.",
        "In einem Chat-Experiment machten vorgeschlagene Antworten Gespräche schneller und wärmer, doch vermutete Nutzung schadete dem Partner. Menschen erwarten, dass andere KI für Nachrichten weit mehr nutzen als sie selbst. Vier Experimente mit 4.439 Personen fanden, dass Kollegen mit KI als fauler gelten, außer der Leser nutzt sie selbst. Direkt verglichen ziehen Menschen offene Nutzung vor. Ein kurzer Vermerk, wie ein Bericht entstand, schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Suspicion costs", "Dyshimi kushton", "Verdacht kostet"), x("more than use", "më shumë se përdorimi", "mehr als Nutzung")],
      lead: x(
        "Jess Hohenstein and colleagues built their own chat app and formed 219 pairs of strangers online who had to agree on three ways their work platform could better handle unfairly rejected work. At random, one, both or neither partner could tap suggested replies from Google's reply service. Afterwards each judged the other and guessed how much the other had used the suggestions.",
        "Jess Hohenstein dhe kolegët ndërtuan aplikacionin e tyre të bisedës dhe krijuan online 219 çifte të panjohurish që duhej të binin dakord për tri mënyra si platforma ku punonin mund ta trajtonte më mirë punën e refuzuar padrejtësisht. Rastësisht, njëri, të dy ose asnjëri nuk mund të prekte përgjigje të sugjeruara nga shërbimi i Google-it. Pas kësaj secili gjykoi tjetrin dhe hamendësoi sa i kishte përdorur tjetri sugjerimet.",
        "Jess Hohenstein und Kollegen bauten eine eigene Chat-App und brachten online 219 Paare Fremder zusammen, die sich auf drei Wege einigen sollten, wie ihre Arbeitsplattform zu Unrecht abgelehnte Arbeit besser behandeln könnte. Per Zufall konnte einer, beide oder keiner vorgeschlagene Antworten aus Googles Antwortdienst antippen. Danach beurteilte jeder den anderen und schätzte, wie viel dieser die Vorschläge genutzt hatte."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dpc("14.3"), t: x("of the messages sent were suggested replies, on average", "e mesazheve të dërguara ishin përgjigje të sugjeruara, mesatarisht", "der gesendeten Nachrichten waren im Schnitt vorgeschlagene Antworten") },
          { n: dpc("10.2"), t: x("more messages per minute when the suggestions were available", "më shumë mesazhe në minutë kur sugjerimet ishin në dispozicion", "mehr Nachrichten pro Minute, wenn Vorschläge verfügbar waren") },
        ] },
        { type: "p", text: x(
          "The guesses were poor: what people believed about the partner's use matched the actual use only weakly (r = 0.22). Yet the belief mattered. The more a partner was thought to use suggestions, the less cooperative and the less warm he was rated. The actual use by the partner went the other way: it improved the ratings.",
          "Hamendësimet ishin të dobëta: ajo që besonin njerëzit për përdorimin e tjetrit përputhej vetëm pak me përdorimin e vërtetë (r = 0,22). Megjithatë besimi kishte peshë. Sa më shumë mendohej se tjetri i përdorte sugjerimet, aq më pak bashkëpunues dhe më pak i ngrohtë vlerësohej. Përdorimi i vërtetë nga tjetri shkoi në drejtim të kundërt: i përmirësoi vlerësimet.",
          "Die Schätzungen waren schwach: Was Menschen über die Nutzung des Partners glaubten, hing nur wenig mit der tatsächlichen Nutzung zusammen (r = 0,22). Doch der Glaube zählte. Je mehr man dem Partner Vorschläge unterstellte, desto weniger kooperativ und herzlich wurde er bewertet. Die tatsächliche Nutzung wirkte umgekehrt: Sie verbesserte die Bewertungen.") },
        { type: "callout", reading: true, text: x(
          "The reader cannot tell well whether a machine helped, but he judges as if he could. The damage comes from the guess, not from the tool.",
          "Lexuesi nuk e dallon mirë nëse ndihmoi një makinë, por gjykon sikur ta dallonte. Dëmi vjen nga hamendësimi, jo nga vegla.",
          "Der Leser erkennt kaum, ob eine Maschine half, urteilt aber, als könnte er es. Der Schaden kommt von der Vermutung, nicht vom Werkzeug.") },
      ],
      note: x(
        "Hohenstein et al. (2023), Scientific Reports 13: 5487, study 1; paid online crowd workers, 361 in the survey analyses. A second study with 291 pairs found that negative suggestions made conversations more negative. Labelling rules for AI under the EU AI Act are in No. 41.",
        "Hohenstein et al. (2023), Scientific Reports 13: 5487, studimi 1; punonjës të paguar në një platformë online, 361 në analizat e pyetësorit. Një studim i dytë me 291 çifte gjeti se sugjerimet negative i bënë bisedat më negative. Rregullat e etiketimit të AI-së sipas AI Act të BE-së janë te Nr. 41.",
        "Hohenstein et al. (2023), Scientific Reports 13: 5487, Studie 1; bezahlte Online-Crowdworker, 361 in den Fragebogenanalysen. Eine zweite Studie mit 291 Paaren fand, dass negative Vorschläge Gespräche negativer machten. Kennzeichnungsregeln für KI nach dem EU AI Act stehen in Nr. 41."),
      source: ["aimsg-hohenstein-2023"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Others will use it,", "Të tjerët do ta përdorin,", "Die anderen nutzen sie,"), x("I will not", "unë jo", "ich nicht")],
      lead: x(
        "Zoe Purcell, Maurice Jakesch and colleagues, with authors from Berlin and Cornell, showed 765 adults in the US short scenarios of AI help with messages, such as a writing assistant that improves the style or the content of an e-mail. Each rated, on a scale from 0 to 100, how likely and how acceptable such use would be, for themselves and for others.",
        "Zoe Purcell, Maurice Jakesch dhe kolegët, me autorë nga Berlini dhe Cornell, u treguan 765 të rriturve në SHBA skenarë të shkurtër ndihme nga AI në mesazhe, si një asistent shkrimi që përmirëson stilin ose përmbajtjen e një emaili. Secili vlerësoi, në një shkallë nga 0 në 100, sa e mundshme dhe sa e pranueshme do të ishte kjo, për veten dhe për të tjerët.",
        "Zoe Purcell, Maurice Jakesch und Kollegen, mit Autoren aus Berlin und von Cornell, zeigten 765 Erwachsenen in den USA kurze Szenarien von KI-Hilfe bei Nachrichten, etwa einen Schreibassistenten, der Stil oder Inhalt einer E-Mail verbessert. Jeder bewertete auf einer Skala von 0 bis 100, wie wahrscheinlich und wie akzeptabel solche Nutzung wäre, für sich und für andere."),
      blocks: [
        { type: "pairs", from: x("Myself", "Unë", "Ich selbst"), to: x("Others", "Të tjerët", "Andere"), max: 100, source: ["aimsg-purcell-2026"],
          label: x("AI help with messages, mean score from 0 to 100, for oneself and for others, US adults (N = 765)", "Ndihma e AI-së në mesazhe, pikë mesatare nga 0 në 100, për veten dhe për të tjerët, të rritur në SHBA (N = 765)", "KI-Hilfe bei Nachrichten, mittlerer Wert von 0 bis 100, für sich und für andere, Erwachsene in den USA (N = 765)"),
          rows: [
            { k: x("Likely to use it", "Gjasat për ta përdorur", "Wahrscheinlich genutzt"), a: 40.4, an: dec("40.4"), b: 71.4, bn: dec("71.4"), alert: true },
            { k: x("Acceptable to use it", "E pranueshme për ta përdorur", "Akzeptabel"), a: 52.9, an: dec("52.9"), b: 57.6, bn: dec("57.6") },
          ] },
        { type: "p", text: x(
          "The gap in expected use is large: people think others will reach for the tool far more often than they will themselves. The gap in acceptability is small, but it runs the same way: own use was judged a little less acceptable than that of others. An earlier study in the UK, with 477 adults, found the same pattern on another scale.",
          "Hendeku te përdorimi i pritur është i madh: njerëzit mendojnë se të tjerët do ta marrin veglën shumë më shpesh se vetë. Hendeku te pranueshmëria është i vogël, por shkon në të njëjtin drejtim: përdorimi i vet u gjykua pak më pak i pranueshëm se ai i të tjerëve. Një studim i mëparshëm në Britani, me 477 të rritur, gjeti të njëjtën pamje në një shkallë tjetër.",
          "Die Lücke bei der erwarteten Nutzung ist groß: Man glaubt, andere greifen weit öfter zum Werkzeug als man selbst. Die Lücke bei der Akzeptanz ist klein, läuft aber in dieselbe Richtung: Eigene Nutzung galt als etwas weniger akzeptabel als die anderer. Eine frühere Studie in Großbritannien mit 477 Erwachsenen fand dasselbe Muster auf einer anderen Skala.") },
        { type: "callout", reading: true, text: x(
          "If every reader assumes the others use AI, every message is read with that guess. Silence does not stop the suspicion.",
          "Nëse çdo lexues supozon se të tjerët e përdorin AI-në, çdo mesazh lexohet me atë hamendësim. Heshtja nuk e ndal dyshimin.",
          "Wenn jeder Leser annimmt, die anderen nutzten KI, wird jede Nachricht mit dieser Vermutung gelesen. Schweigen stoppt den Verdacht nicht.") },
      ],
      note: x(
        "Purcell et al. (2026), British Journal of Psychology 117(2): 548–566, study 2; sample stratified by age, sex and ethnicity, estimated means. The scenarios also covered voice and video; the chart shows all of them together. The scores are not percentages.",
        "Purcell et al. (2026), British Journal of Psychology 117(2): 548–566, studimi 2; mostër e shtresëzuar sipas moshës, gjinisë dhe etnisë, mesatare të vlerësuara. Skenarët përfshinin edhe zërin dhe videon; grafiku i tregon të gjithë bashkë. Pikët nuk janë përqindje.",
        "Purcell et al. (2026), British Journal of Psychology 117(2): 548–566, Studie 2; Stichprobe nach Alter, Geschlecht und Ethnie geschichtet, geschätzte Mittelwerte. Die Szenarien umfassten auch Stimme und Video; die Grafik zeigt alle zusammen. Die Werte sind keine Prozente."),
      source: ["aimsg-purcell-2026"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("What the reader", "Çfarë i atribuon", "Was der Leser"), x("attributes", "lexuesi", "zuschreibt")],
      lead: x(
        "The three studies point to one chain. The reader sees a text, guesses whether a machine helped, and then draws a conclusion about the writer, not about the text. Five links in that chain can be named, and a writer controls only some of them.",
        "Tre studimet tregojnë drejt një zinxhiri. Lexuesi sheh një tekst, hamendëson nëse ndihmoi një makinë, dhe pastaj nxjerr një përfundim për shkruesin, jo për tekstin. Pesë hallka të këtij zinxhiri mund të emërtohen, dhe shkruesi kontrollon vetëm disa prej tyre.",
        "Die drei Studien weisen auf eine Kette. Der Leser sieht einen Text, vermutet, ob eine Maschine half, und schließt dann auf den Schreiber, nicht auf den Text. Fünf Glieder dieser Kette lassen sich benennen, und der Schreiber steuert nur einige davon."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Actual use", "Përdorimi i vërtetë", "Tatsächliche Nutzung"), p: x("what the tool really wrote; in the chat study it made the tone warmer", "çfarë shkroi vërtet vegla; në studimin e bisedës e bëri tonin më të ngrohtë", "was das Werkzeug wirklich schrieb; im Chat machte es den Ton wärmer") },
          { h: x("Perceived use", "Përdorimi i perceptuar", "Vermutete Nutzung"), p: x("what the reader believes; it matched the real use only weakly", "çfarë beson lexuesi; përputhej vetëm pak me përdorimin e vërtetë", "was der Leser glaubt; es traf die echte Nutzung nur schwach") },
          { h: x("Attribution", "Atribuimi", "Zuschreibung"), p: x("the reader credits the machine with the effort and the writer with less of it: lazier, less competent", "lexuesi ia kalon makinës mundin dhe shkruesit më pak: më dembel, më pak i aftë", "der Leser schreibt der Maschine die Mühe zu und dem Schreiber weniger: fauler, weniger fähig") },
          { h: x("Fit with the task", "Përshtatja me detyrën", "Passung zur Aufgabe"), p: x("where AI is plainly useful for the job, the penalty shrinks", "kur AI është qartë e dobishme për punën, ndëshkimi zvogëlohet", "wo KI für die Aufgabe klar nützt, schrumpft die Strafe") },
          { h: x("The reader's own use", "Përdorimi i vetë lexuesit", "Eigene Nutzung des Lesers"), p: x("readers who use AI often judge others' use more kindly", "lexuesit që e përdorin shpesh AI-në e gjykojnë më butë përdorimin e të tjerëve", "Leser, die KI oft nutzen, urteilen milder über andere") },
        ] },
        { type: "p", text: x(
          "A writer can change the first link by checking what the tool wrote, and the second by saying how the text was made, so the reader does not have to guess. The last two links belong to the reader and to the task.",
          "Shkruesi mund ta ndryshojë hallkën e parë duke kontrolluar çfarë shkroi vegla, dhe të dytën duke thënë si u bë teksti, që lexuesi të mos hamendësojë. Dy hallkat e fundit i përkasin lexuesit dhe detyrës.",
          "Der Schreiber kann das erste Glied ändern, indem er prüft, was das Werkzeug schrieb, und das zweite, indem er sagt, wie der Text entstand, damit der Leser nicht raten muss. Die letzten beiden Glieder gehören dem Leser und der Aufgabe.") },
        { type: "callout", reading: true, text: x(
          "None of the studies shows that disclosure removes the penalty. It replaces a guess with a fact the writer can stand behind.",
          "Asnjë studim nuk tregon se deklarimi e heq ndëshkimin. Ai zëvendëson një hamendësim me një fakt pas të cilit shkruesi mund të qëndrojë.",
          "Keine der Studien zeigt, dass Offenlegung die Strafe aufhebt. Sie ersetzt eine Vermutung durch eine Tatsache, zu der der Schreiber stehen kann.") },
      ],
      note: x(
        "The chain is the editors' reading of Hohenstein et al. (2023), Reif, Larrick & Soll (2025) and Purcell et al. (2026); none of the studies tested it as a whole. Whether AI-written text can be detected is No. 136.",
        "Zinxhiri është leximi i redaksisë i Hohenstein et al. (2023), Reif, Larrick & Soll (2025) dhe Purcell et al. (2026); asnjë studim nuk e provoi si të tërë. Nëse teksti i shkruar nga AI mund të zbulohet, është te Nr. 136.",
        "Die Kette ist die Lesart der Redaktion von Hohenstein et al. (2023), Reif, Larrick & Soll (2025) und Purcell et al. (2026); keine der Studien prüfte sie als Ganzes. Ob KI-Text erkennbar ist, steht in Nr. 136."),
      source: ["aimsg-hohenstein-2023", "aimsg-reif-2025", "aimsg-purcell-2026"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The colleague", "Kolegu", "Der Kollege,"), x("who uses AI", "që përdor AI", "der KI nutzt")],
      lead: x(
        "Jessica Reif, Richard Larrick and Jack Soll at Duke University ran four preregistered online experiments between March 2024 and February 2025. They asked how people who get help from AI at work expect to be seen, how they are seen, and whether managers act on it.",
        "Jessica Reif, Richard Larrick dhe Jack Soll në Universitetin Duke zhvilluan katër eksperimente online të regjistruara paraprakisht midis marsit 2024 dhe shkurtit 2025. Pyetën si presin të shihen ata që marrin ndihmë nga AI në punë, si shihen në të vërtetë, dhe nëse menaxherët veprojnë sipas kësaj.",
        "Jessica Reif, Richard Larrick und Jack Soll von der Duke University führten zwischen März 2024 und Februar 2025 vier vorab registrierte Online-Experimente durch. Sie fragten, wie Menschen mit KI-Hilfe bei der Arbeit gesehen zu werden erwarten, wie sie gesehen werden und ob Manager danach handeln."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: th("4,439"), t: x("participants in four experiments", "pjesëmarrës në katër eksperimente", "Teilnehmende in vier Experimenten") },
          { n: th("1,668"), t: x("managers who chose whom to hire, paid by the result", "menaxherë që zgjodhën kë të punësonin, të paguar sipas rezultatit", "Manager, die über eine Einstellung entschieden, nach Ergebnis bezahlt") },
        ] },
        { type: "p", text: x(
          "Those told they used an AI tool expected to be seen as lazier, less competent and less diligent, and said they were less likely to tell their manager or colleagues. Observers confirmed the fear: a worker helped by AI was rated lazier and less competent than one helped by another source or by no one, whatever the worker's age, gender or job. Managers who used AI rarely preferred the candidate who never used it; frequent users preferred the daily user.",
          "Ata që u thanë se përdornin një vegël AI prisnin të shiheshin si më dembelë, më pak të aftë dhe më pak të zellshëm, dhe thanë se kishin më pak gjasa t'ia tregonin menaxherit ose kolegëve. Vëzhguesit e konfirmuan frikën: një punonjës i ndihmuar nga AI u vlerësua më dembel dhe më pak i aftë se ai i ndihmuar nga një burim tjetër ose nga askush, pavarësisht moshës, gjinisë apo punës së punonjësit. Menaxherët që e përdornin rrallë AI-në zgjodhën kandidatin që nuk e përdorte kurrë; ata që e përdornin shpesh, atë që e përdorte çdo ditë.",
          "Wer las, ein KI-Werkzeug zu nutzen, erwartete, als fauler, weniger kompetent und weniger fleißig zu gelten, und würde es Vorgesetzten oder Kollegen seltener sagen. Beobachter bestätigten die Sorge: Eine Arbeitskraft mit KI-Hilfe galt als fauler und weniger kompetent als eine mit anderer Hilfe oder ohne Hilfe, unabhängig von Alter, Geschlecht oder Beruf der Arbeitskraft. Manager, die selten KI nutzten, bevorzugten den Kandidaten ohne KI, häufige Nutzer den täglichen Nutzer.") },
        { type: "callout", reading: true, text: x(
          "The penalty is not fixed. It depends on whether the reader uses AI and on whether the task obviously suits it.",
          "Ndëshkimi nuk është i pandryshueshëm. Varet nëse lexuesi e përdor AI-në dhe nëse detyra i përshtatet qartë.",
          "Die Strafe ist nicht fest. Sie hängt davon ab, ob der Leser KI nutzt und ob die Aufgabe offensichtlich zu ihr passt.") },
      ],
      note: x(
        "Reif, Larrick & Soll (2025), PNAS 122(19); online convenience samples. In study 4, about 1,000 people, the AI user was judged less fit for a manual task but not for a digital one such as writing e-mails, where AI was offered. The authors expect the penalty to fade as more people use AI.",
        "Reif, Larrick & Soll (2025), PNAS 122(19); mostra online të zgjedhura sipas mundësisë. Në studimin 4, rreth 1.000 veta, përdoruesi i AI-së u gjykua më pak i përshtatshëm për një detyrë manuale, por jo për një dixhitale si shkrimi i emailave, ku AI ofrohej. Autorët presin që ndëshkimi të zbehet kur më shumë njerëz e përdorin AI-në.",
        "Reif, Larrick & Soll (2025), PNAS 122(19); Online-Gelegenheitsstichproben. In Studie 4 mit etwa 1.000 Personen galt der KI-Nutzer als weniger geeignet für eine manuelle Aufgabe, nicht aber für eine digitale wie das Schreiben von E-Mails, bei der KI angeboten war. Die Autoren erwarten, dass die Strafe mit wachsender Nutzung schwindet."),
      source: ["aimsg-reif-2025"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Asked side by side,", "Pyetur krah për krah,", "Nebeneinander gefragt,"), x("asked apart", "pyetur veçmas", "getrennt gefragt")],
      lead: x(
        "Is secret use of AI in a message worse than open use? The same team asked it twice. In the UK, each person rated both versions of the same scenario; in the US, each saw only one. The answer changed with the design.",
        "A është përdorimi i fshehtë i AI-së në një mesazh më i keq se ai i hapur? I njëjti ekip e pyeti dy herë. Në Britani, secili vlerësoi të dy versionet e të njëjtit skenar; në SHBA, secili pa vetëm njërin. Përgjigjja ndryshoi me metodën.",
        "Ist verdeckte KI-Nutzung in einer Nachricht schlimmer als offene? Dasselbe Team fragte zweimal. In Großbritannien bewertete jeder beide Fassungen desselben Szenarios, in den USA sah jeder nur eine. Die Antwort änderte sich mit dem Design."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("2.72 : 3.41", "2,72 : 3,41", "2,72 : 3,41"), t: x("secret against open use, acceptability from 1 to 5, rated side by side (UK, 477 people)", "përdorim i fshehtë kundrejt të hapurit, pranueshmëria nga 1 në 5, krah për krah (Britani, 477 veta)", "verdeckte gegen offene Nutzung, Akzeptanz von 1 bis 5, nebeneinander bewertet (UK, 477 Personen)") },
          { n: x("53.6 : 56.9", "53,6 : 56,9", "53,6 : 56,9"), t: x("secret against open use, from 0 to 100, rated apart; not a significant difference (US, 765)", "i fshehtë kundrejt të hapurit, nga 0 në 100, veçmas; dallim jo i rëndësishëm statistikisht (SHBA, 765)", "verdeckt gegen offen, von 0 bis 100, getrennt bewertet; kein signifikanter Unterschied (USA, 765)") },
        ] },
        { type: "p", text: x(
          "The authors conclude that people are less accepting of secret use only when they compare it directly with open use. In daily work the reader rarely has both versions in front of him. And in the chat study, readers could hardly tell whether suggestions had been used at all.",
          "Autorët përfundojnë se njerëzit e pranojnë më pak përdorimin e fshehtë vetëm kur e krahasojnë drejtpërdrejt me atë të hapur. Në punën e përditshme lexuesi rrallë i ka të dy versionet përpara. Dhe në studimin e bisedës, lexuesit mezi dallonin nëse ishin përdorur sugjerime.",
          "Die Autoren schließen, dass Menschen verdeckte Nutzung nur dann weniger akzeptieren, wenn sie sie direkt mit offener vergleichen. Im Arbeitsalltag hat der Leser selten beide Fassungen vor sich. Und in der Chat-Studie konnten Leser kaum erkennen, ob überhaupt Vorschläge genutzt wurden.") },
        { type: "callout", reading: true, text: x(
          "A survey that asks 'open or secret?' invites the honest answer. It does not show how a single message is judged when it arrives.",
          "Një pyetësor që pyet 'i hapur apo i fshehtë?' fton përgjigjen e ndershme. Nuk tregon si gjykohet një mesazh i vetëm kur mbërrin.",
          "Eine Umfrage mit der Frage ‚offen oder verdeckt?‘ lädt zur ehrlichen Antwort ein. Sie zeigt nicht, wie eine einzelne Nachricht beim Eintreffen beurteilt wird.") },
      ],
      note: x(
        "Purcell et al. (2026), studies 1 and 2, estimated means; the US difference had p = .067. Hohenstein et al. (2023) for the weak match between perceived and actual use. Generative AI at work in general is No. 51.",
        "Purcell et al. (2026), studimet 1 dhe 2, mesatare të vlerësuara; dallimi në SHBA kishte p = 0,067. Hohenstein et al. (2023) për përputhjen e dobët midis përdorimit të perceptuar dhe atij të vërtetë. AI gjenerative në punë në përgjithësi është te Nr. 51.",
        "Purcell et al. (2026), Studien 1 und 2, geschätzte Mittelwerte; der US-Unterschied hatte p = 0,067. Hohenstein et al. (2023) für die schwache Übereinstimmung von vermuteter und tatsächlicher Nutzung. Generative KI bei der Arbeit allgemein steht in Nr. 51."),
      source: ["aimsg-purcell-2026", "aimsg-hohenstein-2023"],
    },
    {
      id: "tool", tool: "/tools/ops-report/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Say how", "Thuaj si", "Sagen, wie"), x("it was written", "u shkrua", "es entstand")],
      lead: x(
        "Operations Report writes the weekly or monthly report from the data held in the browser and says so on the page: written on a date, from that data. The same honesty works for any message a tool helped with. Six questions before it is sent.",
        "Operations Report e shkruan raportin javor ose mujor nga të dhënat që mban shfletuesi dhe e thotë në faqe: shkruar në një datë, nga ato të dhëna. E njëjta ndershmëri vlen për çdo mesazh ku ndihmoi një vegël. Gjashtë pyetje para se të dërgohet.",
        "Operations Report schreibt den Wochen- oder Monatsbericht aus den Daten im Browser und sagt es auf der Seite: geschrieben an einem Datum, aus diesen Daten. Dieselbe Offenheit taugt für jede Nachricht, bei der ein Werkzeug half. Sechs Fragen vor dem Senden."),
      blocks: [
        { type: "form", items: [
          { h: x("What the tool did", "Çfarë bëri vegla", "Was das Werkzeug tat"), hint: x("drafted, shortened, translated, checked the spelling", "hartoi, shkurtoi, përktheu, kontrolloi drejtshkrimin", "entworfen, gekürzt, übersetzt, Rechtschreibung geprüft") },
          { h: x("What you checked", "Çfarë kontrollove", "Was Sie geprüft haben"), hint: x("every figure against its source, every name and date", "çdo shifër me burimin, çdo emër dhe datë", "jede Zahl gegen die Quelle, jeden Namen, jedes Datum") },
          { h: x("What is yours", "Çfarë është e jotja", "Was von Ihnen ist"), hint: x("the decision, the judgment, the request to the reader", "vendimi, gjykimi, kërkesa ndaj lexuesit", "die Entscheidung, das Urteil, die Bitte an den Leser") },
          { h: x("The reader", "Lexuesi", "Der Leser"), hint: x("a complaint, bad news or thanks: write it yourself", "një ankesë, një lajm i keq ose një falënderim: shkruaje vetë", "Beschwerde, schlechte Nachricht oder Dank: selbst schreiben") },
          { h: x("One line", "Një rresht", "Eine Zeile"), hint: x("how it was written, once, plainly, at the end", "si u shkrua, një herë, thjesht, në fund", "wie es entstand, einmal, schlicht, am Ende") },
          { h: x("The same rule", "E njëjta rregull", "Dieselbe Regel"), hint: x("for the whole team, so no one has to guess", "për gjithë ekipin, që askush të mos hamendësojë", "für das ganze Team, damit niemand raten muss") },
        ] },
        { type: "p", text: x(
          "The note does not need to be long. 'Drafted with a writing tool, figures and decisions checked by me' tells the reader what he would otherwise guess, and it is true.",
          "Shënimi nuk ka pse të jetë i gjatë. 'Hartuar me një vegël shkrimi, shifrat dhe vendimet i kontrollova vetë' i thotë lexuesit atë që përndryshe do ta hamendësonte, dhe është e vërtetë.",
          "Der Vermerk muss nicht lang sein. ‚Mit einem Schreibwerkzeug entworfen, Zahlen und Entscheidungen von mir geprüft‘ sagt dem Leser, was er sonst vermuten würde, und es stimmt.") },
        { type: "callout", reading: true, text: x(
          "What the reader must be able to trust is not the tool but the person who signs.",
          "Ajo që lexuesi duhet të mund t'i besojë nuk është vegla, por personi që firmos.",
          "Vertrauen muss der Leser nicht dem Werkzeug können, sondern der Person, die unterschreibt.") },
      ],
      note: x(
        "The questions are the editors' proposal, drawn from the three studies; no study tested a note of this kind. Operations Report is not a language model: it builds its sentences from fixed templates and the tools' logs.",
        "Pyetjet janë propozim i redaksisë, të nxjerra nga tre studimet; asnjë studim nuk provoi një shënim të tillë. Operations Report nuk është model gjuhe: i ndërton fjalitë nga shabllone të caktuara dhe regjistrat e veglave.",
        "Die Fragen sind ein Vorschlag der Redaktion, abgeleitet aus den drei Studien; keine Studie prüfte einen solchen Vermerk. Operations Report ist kein Sprachmodell: Es baut seine Sätze aus festen Vorlagen und den Protokollen der Werkzeuge."),
      source: ["aimsg-hohenstein-2023", "aimsg-reif-2025", "aimsg-purcell-2026"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
