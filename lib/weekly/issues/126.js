// Management Review, No. 126: When the transcript invents: AI speech-to-text and meeting notes, what the machine
// leaves out, gets wrong and makes up, whose voices it hears worse, and what the review by a person catches. Block: AI.
// Facts and their sources: docs/revista/management-review-nr-126.md. Koenecke et al. (2024, the ACM FAccT paper, arXiv
// 2402.08021v2), Koenecke et al. (2020, PNAS, PubMed Central), Zhou et al. (2018, JAMA Network Open, PubMed Central),
// Anderson et al. (2025, Mayo Clinic Proceedings: Digital Health, PubMed Central) and Sanabria et al. (2023, arXiv
// 2303.18110, a preprint) were read in full. Not repeated: checking an AI's sources is No. 96, the AI that agrees No.
// 116, losing the skill No. 86, generative AI at work No. 51, the shift handover No. 90; the pages point to them.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 126,
  block: "ai",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("When the transcript", "Kur transkripti", "Wenn das Transkript"), x("invents", "shpik", "erfindet")],
  sub: x(
    "A speech-to-text model that wrote “Thank you for watching!” into a story about Cinderella, voices the machine hears worse, the small words that flip a meaning, 217 dictated notes checked word by word, five AI scribes tested, and a card for the machine-written note.",
    "Një model nga zëri në tekst që shkroi “Faleminderit që na ndoqët!” në një tregim për Hirushen, zëra që makina i dëgjon më keq, fjalët e vogla që e kthejnë kuptimin, 217 shënime të diktuara të kontrolluara fjalë për fjalë, pesë shkrues AI të provuar, dhe një kartë për shënimin e shkruar nga makina.",
    "Ein Spracherkennungsmodell, das „Danke fürs Zuschauen!“ in eine Erzählung über Aschenputtel schrieb, Stimmen, die die Maschine schlechter hört, kleine Wörter, die den Sinn umdrehen, 217 diktierte Berichte Wort für Wort geprüft, fünf KI-Schreiber getestet und eine Karte für die maschinell geschriebene Notiz."),
  seo: x(
    "AI transcripts and meeting notes: how speech-to-text leaves out, changes and invents words, whose voices it hears worse, and what a human review catches.",
    "Transkriptet dhe shënimet e takimeve me AI: si lë jashtë, ndryshon e shpik fjalë, cilët zëra i dëgjon më keq dhe çfarë kap rishikimi nga një njeri.",
    "KI-Transkripte und Besprechungsnotizen: wie Spracherkennung Wörter weglässt, ändert und erfindet, wen sie schlechter hört und was ein Mensch findet."),
  feature: x(
    "More meetings, handovers and calls now end with a note the machine wrote. In 2023 researchers ran 13,140 short recordings through OpenAI's Whisper: 1.4% of the transcripts contained whole sentences nobody had said, and 38% of those carried harm. Issue 126 shows whose voices such systems hear worse, how one small word turns a sentence, what review caught in 217 dictated notes, how five AI scribes did, and ends with a card.",
    "Gjithnjë e më shumë takime, dorëzime turni dhe telefonata mbyllen me një shënim që e shkroi makina. Më 2023 studiuesit kaluan 13.140 regjistrime të shkurtra në Whisper të OpenAI-t: 1,4% e transkripteve kishin fjali të tëra që nuk i kishte thënë askush, dhe 38% e tyre mbanin dëm. Numri 126 tregon cilët zëra dëgjohen më keq, si një fjalë e vogël e kthen një fjali, çfarë kapi rishikimi në 217 shënime të diktuara, si dolën pesë shkrues AI, dhe mbyllet me një kartë.",
    "Immer mehr Besprechungen, Übergaben und Telefonate enden mit einer Notiz, die die Maschine schrieb. 2023 schickten Forschende 13.140 kurze Aufnahmen durch OpenAIs Whisper: 1,4 % der Transkripte enthielten ganze Sätze, die niemand gesagt hatte, und 38 % davon richteten Schaden an. Ausgabe 126 zeigt, wen solche Systeme schlechter hören, wie ein kleines Wort einen Satz umdreht, was die Prüfung in 217 diktierten Berichten fand, wie fünf KI-Schreiber abschnitten, und endet mit einer Karte."),
  figure: { n: pc(38), by: "Koenecke et al., 2024", t: x(
    "of the transcripts in which Whisper had invented text, in a 2023 test, contained violence, false associations or false authority.",
    "e transkripteve ku Whisper kishte shpikur tekst, në një provë të 2023, përmbanin dhunë, lidhje të rreme ose autoritet të rremë.",
    "der Transkripte, in denen Whisper in einem Test von 2023 Text erfunden hatte, enthielten Gewalt, falsche Zuschreibungen oder falsche Autorität.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Sentences nobody said", "Fjali që s'i tha askush", "Sätze, die niemand sagte") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("217 notes, checked word by word", "217 shënime, të kontrolluara fjalë për fjalë", "217 Berichte, Wort für Wort geprüft") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("A machine note in the handover", "Shënimi i makinës në dorëzim", "Eine Maschinennotiz in der Übergabe") },
  ],
  sources: ["asr-koenecke-2024", "asr-koenecke-2020", "asr-sanabria-2023", "asr-zhou-2018", "asr-anderson-2025"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Recording a meeting and letting software write the notes saves an hour a day. The notes then go into handovers, minutes and files as if someone had listened. This issue asks what the research says these notes get wrong.",
        "Të regjistrosh një takim dhe ta lësh programin të shkruajë shënimet kursen një orë në ditë. Pastaj shënimet hyjnë në dorëzime, procesverbale dhe dosje si të kishte dëgjuar dikush. Ky numër pyet çfarë gabojnë këto shënime sipas kërkimit.",
        "Eine Besprechung aufzunehmen und die Notizen von Software schreiben zu lassen, spart eine Stunde am Tag. Die Notizen landen dann in Übergaben, Protokollen und Akten, als hätte jemand zugehört. Diese Ausgabe fragt, was solche Notizen laut Forschung falsch machen."),
      body: x(
        "A widely used model wrote whole sentences into pauses where nobody spoke. Speech-to-text services made almost twice as many errors for some speakers as for others. In dictated notes, a single “no” turned a finding around. A review by people caught most errors, not all. Five AI scribes tested on known cases missed or got wrong a quarter of what mattered. A card for the machine-written note closes the issue.",
        "Një model shumë i përdorur shkroi fjali të tëra në pauzat kur nuk fliste askush. Shërbimet nga zëri në tekst bënë gati dyfishin e gabimeve për disa folës krahasuar me të tjerët. Në shënimet e diktuara, një “jo” e vetme e ktheu një gjetje përmbys. Rishikimi nga njerëzit kapi shumicën e gabimeve, jo të gjitha. Pesë shkrues AI të provuar në raste të njohura lanë jashtë ose gabuan një të katërtën e asaj që kishte rëndësi. Një kartë për shënimin e shkruar nga makina e mbyll numrin.",
        "Ein weit verbreitetes Modell schrieb ganze Sätze in Pausen, in denen niemand sprach. Spracherkennungsdienste machten bei manchen Sprechern fast doppelt so viele Fehler wie bei anderen. In diktierten Berichten drehte ein einziges „kein“ einen Befund um. Die Prüfung durch Menschen fand die meisten Fehler, nicht alle. Fünf KI-Schreiber, an bekannten Fällen getestet, ließen ein Viertel des Wichtigen weg oder gaben es falsch wieder. Eine Karte für die maschinell geschriebene Notiz schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Sentences", "Fjali që", "Sätze, die"), x("nobody said", "s'i tha askush", "niemand sagte")],
      lead: x(
        "In April and May 2023 Allison Koenecke and colleagues at Cornell ran 13,140 short recordings through OpenAI's Whisper, with default settings. The 437 speakers came from AphasiaBank: people with aphasia, a speech disorder after brain injury, and a control group.",
        "Në prill dhe maj 2023 Allison Koenecke dhe kolegët në Cornell kaluan 13.140 regjistrime të shkurtra në Whisper të OpenAI-t, me cilësimet e paracaktuara. 437 folësit vinin nga AphasiaBank: njerëz me afazi, një çrregullim i të folurit pas dëmtimit të trurit, dhe një grup kontrolli.",
        "Im April und Mai 2023 schickten Allison Koenecke und Kolleginnen an der Cornell University 13.140 kurze Aufnahmen mit Standardeinstellungen durch OpenAIs Whisper. Die 437 Sprecher stammten aus der AphasiaBank: Menschen mit Aphasie, einer Sprachstörung nach Hirnschädigung, und eine Kontrollgruppe."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dpc("1.4"), t: x("of transcripts contained whole phrases or sentences that were not in the audio", "e transkripteve kishin fraza ose fjali të tëra që nuk ishin në audio", "der Transkripte enthielten ganze Phrasen oder Sätze, die nicht im Ton waren") },
          { n: pc(38), t: x("of those invented passages carried harm: violence, false associations, false authority", "e këtyre pjesëve të shpikura mbanin dëm: dhunë, lidhje të rreme, autoritet të rremë", "dieser erfundenen Stellen richteten Schaden an: Gewalt, falsche Zuschreibungen, falsche Autorität") },
        ] },
        { type: "p", text: x(
          "One retelling of Cinderella trailed off, and the transcript added “Thank you for watching!”. The inventions clustered in silence: aphasia speakers, with long pauses, got 1.7% against 1.2%. By December 2023, 12 of the 187 problem recordings still produced invented text. Services from five other companies invented nothing on the same 187.",
          "Një ritregim i Hirushes mbeti në mes, dhe transkripti shtoi “Faleminderit që na ndoqët!”. Shpikjet u grumbulluan te heshtja: folësit me afazi, me pauza të gjata, morën 1,7% kundrejt 1,2%. Deri në dhjetor 2023, 12 nga 187 regjistrimet problematike prapë jepnin tekst të shpikur. Shërbimet e pesë kompanive të tjera nuk shpikën asgjë te të njëjtat 187.",
          "Eine Nacherzählung von Aschenputtel brach ab, und das Transkript fügte „Danke fürs Zuschauen!“ hinzu. Das Erfundene häufte sich in Stille: Sprecher mit Aphasie und langen Pausen kamen auf 1,7 % gegenüber 1,2 %. Im Dezember 2023 erzeugten 12 der 187 Problemaufnahmen noch immer erfundenen Text. Dienste fünf anderer Firmen erfanden bei denselben 187 nichts.") },
        { type: "callout", reading: true, text: x(
          "A wrong word looks wrong. An invented sentence looks fluent, and in a file it reads like something the speaker said.",
          "Një fjalë e gabuar duket e gabuar. Një fjali e shpikur duket e rrjedhshme, dhe në një dosje lexohet si diçka që e tha folësi.",
          "Ein falsches Wort sieht falsch aus. Ein erfundener Satz klingt flüssig und liest sich in einer Akte wie etwas, das der Sprecher gesagt hat.") },
      ],
      note: x(
        "Koenecke et al. (2024), ACM FAccT; segments of about one sentence, around 10 seconds each. The 1.4% is the share of transcriptions with invented text; harm types are the authors' coding of 312 such transcriptions. Checking an AI's sources is in No. 96.",
        "Koenecke et al. (2024), ACM FAccT; segmente rreth një fjali, nga rreth 10 sekonda. 1,4%-shi është pjesa e transkripteve me tekst të shpikur; llojet e dëmit janë kodimi i autorëve për 312 të tilla. Kontrolli i burimeve të AI-së është te Nr. 96.",
        "Koenecke et al. (2024), ACM FAccT; Abschnitte von etwa einem Satz, je rund 10 Sekunden. Die 1,4 % sind der Anteil der Transkripte mit erfundenem Text; die Schadensarten sind die Kodierung der Autorinnen für 312 solche Transkripte. Die Prüfung von KI-Quellen steht in Nr. 96."),
      source: ["asr-koenecke-2024"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Whose voice", "Zëri i kujt", "Wessen Stimme"), x("it hears worse", "dëgjohet më keq", "sie schlechter hört")],
      lead: x(
        "In a study published in 2020, a Stanford team ran interviews with 42 white and 73 Black speakers through the speech-to-text of Amazon, Apple, Google, IBM and Microsoft. To rule out vocabulary, they also compared 206 identical short phrases spoken by both groups.",
        "Në një studim të botuar më 2020, një ekip i Stanford-it kaloi intervista me 42 folës të bardhë dhe 73 folës me ngjyrë në shërbimet nga zëri në tekst të Amazon, Apple, Google, IBM dhe Microsoft. Për të përjashtuar fjalorin, krahasuan edhe 206 fraza të shkurtra identike të thëna nga të dy grupet.",
        "In einer 2020 veröffentlichten Studie ließ ein Team aus Stanford Interviews mit 42 weißen und 73 Schwarzen Sprechern durch die Spracherkennung von Amazon, Apple, Google, IBM und Microsoft laufen. Um den Wortschatz auszuschließen, verglichen sie auch 206 identische kurze Phrasen beider Gruppen."),
      blocks: [
        { type: "dumbbell", from: x("White speakers", "Folës të bardhë", "Weiße Sprecher"), to: x("Black speakers", "Folës me ngjyrë", "Schwarze Sprecher"), min: 0, max: 30, rowH: 24, source: ["asr-koenecke-2020"],
          label: x("Word errors per 100 words, identical phrases, five services (2020)", "Gabime fjalësh për 100 fjalë, fraza identike, pesë shërbime (2020)", "Wortfehler je 100 Wörter, identische Phrasen, fünf Dienste (2020)"),
          rows: [
            { k: x("Apple", "Apple", "Apple"), a: 12, an: x("12", "12", "12"), b: 28, bn: x("28", "28", "28"), alert: true },
            { k: x("IBM", "IBM", "IBM"), a: 10, an: x("10", "10", "10"), b: 21, bn: x("21", "21", "21") },
            { k: x("Amazon", "Amazon", "Amazon"), a: 8, an: x("8", "8", "8"), b: 18, bn: x("18", "18", "18") },
            { k: x("Google", "Google", "Google"), a: 11, an: x("11", "11", "11"), b: 17, bn: x("17", "17", "17") },
            { k: x("Microsoft", "Microsoft", "Microsoft"), a: 7, an: x("7", "7", "7"), b: 13, bn: x("13", "13", "13") },
          ] },
        { type: "p", text: x(
          "Over the whole interviews the average error rate was 0.35 for Black speakers and 0.19 for white speakers. Taking more than half the words wrong as unusable, 23% of the Black speakers' snippets were unusable against 1.6%. A 2023 Edinburgh corpus of video calls in over 40 accents shows a similar gap: Whisper's error rate there was 19.7 per 100 words, against 2.7 on clean read US English.",
          "Në intervistat e plota norma mesatare e gabimit ishte 0,35 për folësit me ngjyrë dhe 0,19 për të bardhët. Nëse më shumë se gjysma e fjalëve gabim quhet e papërdorshme, 23% e fragmenteve të folësve me ngjyrë ishin të papërdorshme kundrejt 1,6%. Një korpus i Edinburgut i 2023 me video-thirrje në mbi 40 theks tregon një hendek të ngjashëm: norma e gabimit të Whisper-it atje ishte 19,7 për 100 fjalë, kundrejt 2,7 në anglisht amerikan të lexuar pastër.",
          "Über die ganzen Interviews lag die mittlere Fehlerrate bei 0,35 für Schwarze und 0,19 für weiße Sprecher. Gilt mehr als die Hälfte falscher Wörter als unbrauchbar, waren 23 % der Ausschnitte Schwarzer Sprecher unbrauchbar, gegenüber 1,6 %. Ein Edinburgher Korpus von 2023 mit Videoanrufen in über 40 Akzenten zeigt eine ähnliche Lücke: Whispers Fehlerrate lag dort bei 19,7 je 100 Wörter, gegenüber 2,7 bei sauber vorgelesenem US-Englisch.") },
        { type: "callout", reading: true, text: x(
          "A vendor's accuracy figure describes the voices it was tested on. A team with many accents has its own error rate.",
          "Shifra e saktësisë e shitësit përshkruan zërat mbi të cilët u provua. Një ekip me shumë theks ka normën e vet të gabimit.",
          "Die Genauigkeitszahl des Anbieters beschreibt die Stimmen, an denen getestet wurde. Ein Team mit vielen Akzenten hat seine eigene Fehlerrate.") },
      ],
      note: x(
        "Koenecke et al. (2020), PNAS, Table 2; the word error rate counts words left out, added or changed against a human transcript, here shown per 100 words. The services were tested as they were before 2020. Sanabria et al. (2023) is a preprint.",
        "Koenecke et al. (2020), PNAS, tabela 2; norma e gabimit të fjalëve numëron fjalët e lëna jashtë, të shtuara ose të ndryshuara kundrejt një transkripti njerëzor, këtu për 100 fjalë. Shërbimet u provuan siç ishin para 2020. Sanabria et al. (2023) është preprint.",
        "Koenecke et al. (2020), PNAS, Tabelle 2; die Wortfehlerrate zählt ausgelassene, hinzugefügte oder geänderte Wörter gegenüber einem menschlichen Transkript, hier je 100 Wörter. Die Dienste wurden im Stand vor 2020 getestet. Sanabria et al. (2023) ist ein Preprint."),
      source: ["asr-koenecke-2020", "asr-sanabria-2023"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Small words,", "Fjalë të vogla,", "Kleine Wörter,"), x("big turns", "kthesa të mëdha", "große Wendungen")],
      lead: x(
        "A transcript goes wrong in three ways: words are left out, added or swapped. A model that writes the note adds two more: it invents, and it summarises away. A single error rate weighs a lost “um” the same as an added “no”.",
        "Një transkript gabon në tri mënyra: fjalët lihen jashtë, shtohen ose zëvendësohen. Një model që shkruan shënimin shton edhe dy: shpik, dhe përmbledh duke hequr. Një normë e vetme gabimi e peshon një “ëm” të humbur njësoj si një “jo” të shtuar.",
        "Ein Transkript geht auf drei Arten schief: Wörter fallen weg, kommen hinzu oder werden vertauscht. Ein Modell, das die Notiz schreibt, fügt zwei hinzu: Es erfindet, und es fasst weg. Eine einzige Fehlerrate wiegt ein verlorenes „äh“ so schwer wie ein hinzugefügtes „kein“."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Left out", "Lënë jashtë", "Ausgelassen"), p: x("four allergies were said, the note kept one: “Yellow dye”", "u thanë katër alergji, shënimi mbajti një: “ngjyrë e verdhë”", "vier Allergien gesagt, die Notiz behielt eine: „gelber Farbstoff“") },
          { h: x("Added", "Shtuar", "Hinzugefügt"), p: x("“There is distal biliary obstruction” became “There is no …”", "“Ka bllokim biliar distal” u bë “Nuk ka …”", "„Es besteht ein distaler Gallenverschluss“ wurde zu „Es besteht kein …“") },
          { h: x("Swapped", "Zëvendësuar", "Vertauscht"), p: x("a 17-year-old became a 70-year-old; “disagreed” became “did agree”", "një 17-vjeçare u bë 70-vjeçare; “nuk ra dakord” u bë “ra dakord”", "aus 17 Jahren wurden 70; aus „widersprach“ wurde „stimmte zu“") },
          { h: x("Invented", "Shpikur", "Erfunden"), p: x("whole sentences in pauses, fluent and attributed to the speaker", "fjali të tëra në pauza, të rrjedhshme dhe të vëna në gojën e folësit", "ganze Sätze in Pausen, flüssig und dem Sprecher zugeschrieben") },
          { h: x("Summarised away", "Hequr në përmbledhje", "Weggefasst"), p: x("the point was in the recording, the note never mentions it", "pika ishte në regjistrim, shënimi nuk e përmend kurrë", "der Punkt war in der Aufnahme, die Notiz erwähnt ihn nie") },
        ] },
        { type: "p", text: x(
          "In the clinical notes, deletions were the most common error, 34.7%, then insertions, 27.0%. Koenecke and colleagues warn that the usual word error rate can conceal the harm of invented sentences, which can be quoted and attributed to a speaker.",
          "Në shënimet klinike, heqjet ishin gabimi më i shpeshtë, 34,7%, pastaj shtimet, 27,0%. Koenecke dhe kolegët paralajmërojnë se norma e zakonshme e gabimit të fjalëve mund ta fshehë dëmin e fjalive të shpikura, që mund të citohen dhe t'i vihen një folësi.",
          "In den klinischen Berichten waren Auslassungen der häufigste Fehler, 34,7 %, dann Einfügungen, 27,0 %. Koenecke und Kolleginnen warnen, dass die übliche Wortfehlerrate den Schaden erfundener Sätze verbergen kann, die zitiert und einem Sprecher zugeschrieben werden können.") },
        { type: "callout", reading: true, text: x(
          "Read a machine note for the words that carry the decision: no, not, numbers, names, who does what. That is where one error turns the meaning.",
          "Lexoje shënimin e makinës për fjalët që mbajnë vendimin: jo, nuk, numrat, emrat, kush bën çfarë. Aty një gabim e kthen kuptimin.",
          "Lies eine Maschinennotiz auf die Wörter hin, die die Entscheidung tragen: nein, kein, Zahlen, Namen, wer was tut. Dort dreht ein Fehler den Sinn.") },
      ],
      note: x(
        "The first three rows are examples from Zhou et al. (2018), Table 1; the shares are of all errors found. “Invented” is from Koenecke et al. (2024), “summarised away” from Anderson et al. (2025). The AI that agrees is in No. 116, losing the skill in No. 86.",
        "Tre rreshtat e parë janë shembuj nga Zhou et al. (2018), tabela 1; pjesët janë nga të gjitha gabimet e gjetura. “Shpikur” vjen nga Koenecke et al. (2024), “hequr në përmbledhje” nga Anderson et al. (2025). AI që të jep të drejtë është te Nr. 116, humbja e aftësisë te Nr. 86.",
        "Die ersten drei Zeilen sind Beispiele aus Zhou et al. (2018), Tabelle 1; die Anteile beziehen sich auf alle gefundenen Fehler. „Erfunden“ stammt aus Koenecke et al. (2024), „weggefasst“ aus Anderson et al. (2025). Die KI, die recht gibt, steht in Nr. 116, der Verlust der Fähigkeit in Nr. 86."),
      source: ["asr-zhou-2018", "asr-koenecke-2024", "asr-anderson-2025"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("217 notes, checked", "217 shënime, të kontrolluara", "217 Berichte, Wort"), x("word by word", "fjalë për fjalë", "für Wort geprüft")],
      lead: x(
        "Li Zhou's team took 217 notes dictated by 144 physicians in 2016 at two US health systems. Each passed three stages: speech recognition software, a professional transcriptionist, the physician's signature. Every version was compared with the audio.",
        "Ekipi i Li Zhou-s mori 217 shënime të diktuara nga 144 mjekë më 2016 në dy sisteme shëndetësore amerikane. Secili kaloi tri faza: programi i njohjes së zërit, një transkriptuese profesionale, nënshkrimi i mjekut. Çdo version u krahasua me audion.",
        "Das Team von Li Zhou nahm 217 Berichte, die 144 Ärztinnen und Ärzte 2016 in zwei US-Gesundheitssystemen diktiert hatten. Jeder durchlief drei Stufen: Spracherkennung, eine professionelle Schreibkraft, die ärztliche Unterschrift. Jede Fassung wurde mit dem Ton verglichen."),
      blocks: [
        { type: "hbars", max: 100, source: ["asr-zhou-2018"],
          label: x("Notes with at least one clinically significant error, %, by stage (2016)", "Shënime me të paktën një gabim klinikisht të rëndësishëm, %, sipas fazës (2016)", "Berichte mit mindestens einem klinisch bedeutsamen Fehler, %, nach Stufe (2016)"),
          items: [
            { k: x("Software alone", "Vetëm programi", "Nur Software"), v: 63.6, n: dpc("63.6"), alert: true },
            { k: x("After the transcriptionist", "Pas transkriptueses", "Nach der Schreibkraft"), v: 14.7, n: dpc("14.7") },
            { k: x("Signed by the physician", "Të nënshkruara nga mjeku", "Ärztlich unterschrieben"), v: 7.8, n: dpc("7.8") },
          ] },
        { type: "p", text: x(
          "The software got 7.4 words in 100 wrong; after review, 0.3 remained. One word in 250 of the raw text carried a clinically significant error. Sixteen signed notes still held the blank “??__??” the transcriptionist had left for the physician to fill. Physician review took a median of 23 hours.",
          "Programi gaboi 7,4 fjalë në 100; pas rishikimit mbetën 0,3. Një fjalë në 250 e tekstit të parë mbante një gabim klinikisht të rëndësishëm. Gjashtëmbëdhjetë shënime të nënshkruara kishin ende boshllëkun “??__??” që transkriptuesja ia kishte lënë mjekut ta plotësonte. Rishikimi nga mjeku zgjati 23 orë (mediana).",
          "Die Software lag bei 7,4 falschen Wörtern je 100; nach der Prüfung blieben 0,3. Ein Wort von 250 im Rohtext trug einen klinisch bedeutsamen Fehler. Sechzehn unterschriebene Berichte enthielten noch die Lücke „??__??“, die die Schreibkraft zum Ausfüllen gelassen hatte. Die ärztliche Prüfung dauerte im Median 23 Stunden.") },
        { type: "callout", reading: true, text: x(
          "Two readers cut the notes with a serious error from almost two in three to fewer than one in twelve. Those left were in notes a physician had signed, so the check was there and still missed.",
          "Dy lexues i ulën shënimet me gabim serioz nga gati dy në tre në më pak se një në dymbëdhjetë. Ato që mbetën ishin në shënime që një mjek i kishte nënshkruar: kontrolli ishte aty dhe prapë humbi.",
          "Zwei Leser senkten die Berichte mit ernstem Fehler von fast zwei in drei auf weniger als einen in zwölf. Die übrigen standen in Berichten, die ein Arzt unterschrieben hatte: Die Kontrolle war da und übersah trotzdem.") },
      ],
      note: x(
        "Zhou et al. (2018), JAMA Network Open; a stratified random sample of office notes, discharge summaries and operative notes; the 7.4 words in 100 is the error rate of the raw text. Software from before generative AI. How much any checker misses is No. 125; the double check, No. 95.",
        "Zhou et al. (2018), JAMA Network Open; mostër e rastësishme e shtresëzuar me shënime ambulatore, epikriza dhe protokolle operacionesh; 7,4 fjalë në 100 është norma e gabimit të tekstit të parë. Program nga para AI-së gjeneruese. Sa i shpëton çdo kontrolluesi është te Nr. 125; kontrolli i dyfishtë te Nr. 95.",
        "Zhou et al. (2018), JAMA Network Open; eine geschichtete Zufallsstichprobe aus Praxisberichten, Entlassbriefen und OP-Berichten; die 7,4 Wörter je 100 sind die Fehlerrate des Rohtexts. Software aus der Zeit vor generativer KI. Was jedem Prüfer entgeht, steht in Nr. 125, die Doppelkontrolle in Nr. 95."),
      source: ["asr-zhou-2018"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Test the note", "Provoje shënimin", "Die Notiz an einem"), x("on a known case", "me një rast të njohur", "bekannten Fall prüfen")],
      lead: x(
        "At Oregon Health & Science University, Taylor Anderson's team played 14 recorded practice consultations, 13.4 minutes on average, to five AI scribes from December 2024 to February 2025. Each note was scored against a list of the key points of its case.",
        "Në Oregon Health & Science University, ekipi i Taylor Anderson-it u luajti pesë shkruesve AI 14 konsulta ushtrimore të regjistruara, mesatarisht 13,4 minuta, nga dhjetori 2024 deri në shkurt 2025. Çdo shënim u vlerësua kundrejt një liste të pikave kyçe të rastit.",
        "An der Oregon Health & Science University spielte das Team von Taylor Anderson fünf KI-Schreibern von Dezember 2024 bis Februar 2025 14 aufgezeichnete Übungsgespräche vor, im Schnitt 13,4 Minuten. Jede Notiz wurde an einer Liste der Kernpunkte ihres Falls bewertet."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dpc("26.3"), t: x("of key points were left out or wrong, on average across the five", "e pikave kyçe u lanë jashtë ose ishin gabim, mesatarisht te të pesë", "der Kernpunkte fehlten oder waren falsch, im Schnitt über alle fünf") },
          { n: dpc("76.3"), t: x("of all errors were omissions, not wrong statements", "e të gjitha gabimeve ishin harresa, jo pohime të gabuara", "aller Fehler waren Auslassungen, keine falschen Aussagen") },
        ] },
        { type: "p", text: x(
          "The transcripts had 13.9 errors per case, and 19.5% of them reached the note. Only 35.8% of the points were right in all five notes. On average 3.0 errors per case could cause moderate to severe harm; one could have caused death. Invented content was rare, but included test results nobody had reported.",
          "Transkriptet kishin 13,9 gabime për rast, dhe 19,5% e tyre arritën në shënim. Vetëm 35,8% e pikave ishin të sakta në të pesë shënimet. Mesatarisht 3,0 gabime për rast mund të shkaktonin dëm të moderuar deri të rëndë; një mund të kishte shkaktuar vdekje. Përmbajtja e shpikur ishte e rrallë, por përfshinte rezultate analizash që nuk i kishte raportuar askush.",
          "Die Transkripte hatten 13,9 Fehler je Fall, 19,5 % davon kamen in der Notiz an. Nur 35,8 % der Punkte standen in allen fünf Notizen richtig. Im Schnitt konnten 3,0 Fehler je Fall mäßigen bis schweren Schaden anrichten; einer hätte tödlich sein können. Erfundenes war selten, darunter aber Testergebnisse, die niemand genannt hatte.") },
        { type: "rows", compact: true, items: [
          { h: x("A known meeting", "Një takim i njohur", "Eine bekannte Besprechung"), p: x("record one where the decisions are written down beforehand", "regjistro një ku vendimet janë shkruar paraprakisht", "eine aufnehmen, deren Beschlüsse vorher notiert sind") },
          { h: x("Count what is missing", "Numëro çfarë mungon", "Fehlendes zählen"), p: x("omissions apart from wrong lines; they were three errors in four", "harresat veç rreshtave të gabuar; ishin tre gabime në katër", "Auslassungen getrennt von falschen Zeilen; sie waren drei von vier Fehlern") },
        ] },
      ],
      note: x(
        "Anderson et al. (2025), Mayo Clinic Proceedings: Digital Health; four paid platforms and one free, unnamed; prerecorded audio in a quiet room, so the authors warn against reading the results as real-world performance. The two rows are the editors' adaptation for a workplace.",
        "Anderson et al. (2025), Mayo Clinic Proceedings: Digital Health; katër platforma me pagesë dhe një falas, pa emra; audio e regjistruar më parë në një dhomë të qetë, ndaj autorët paralajmërojnë të mos lexohen rezultatet si performancë në botën reale. Dy rreshtat janë përshtatja e redaksisë për një vend pune.",
        "Anderson et al. (2025), Mayo Clinic Proceedings: Digital Health; vier bezahlte Plattformen und eine kostenlose, ohne Namen; vorab aufgenommener Ton in einem ruhigen Raum, daher warnen die Autoren, die Ergebnisse als Leistung im Alltag zu lesen. Die zwei Zeilen sind die Übertragung der Redaktion auf einen Arbeitsplatz."),
      source: ["asr-anderson-2025"],
    },
    {
      id: "tool",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("A machine note", "Shënimi i makinës", "Eine Maschinennotiz"), x("in the handover", "në dorëzim", "in der Übergabe")],
      tool: "/tools/shift-handover/",
      more: "why-the-handover-is-underrated",
      lead: x(
        "The Shift Handover tool keeps the metrics, the open issues with owner, priority and due date, and a check that the next shift has read the handover and asked questions. A note from a recorded meeting can feed it, after these checks.",
        "Mjeti Shift Handover mban metrikat, çështjet e hapura me përgjegjës, prioritet dhe afat, dhe një kontroll që turni tjetër e ka lexuar dorëzimin dhe ka bërë pyetje. Një shënim nga një takim i regjistruar mund ta ushqejë, pas këtyre kontrolleve.",
        "Das Werkzeug Shift Handover hält Kennzahlen, offene Punkte mit Verantwortlichem, Priorität und Frist sowie die Bestätigung, dass die nächste Schicht die Übergabe gelesen und nachgefragt hat. Eine Notiz aus einer aufgezeichneten Besprechung kann einfließen, nach diesen Prüfungen."),
      blocks: [
        { type: "form", items: [
          { h: x("Names and owners", "Emrat dhe përgjegjësit", "Namen und Verantwortliche"), hint: x("every open issue has the owner who was named in the meeting", "çdo çështje e hapur ka përgjegjësin që u emërtua në takim", "jeder offene Punkt hat die in der Besprechung genannte Person") },
          { h: x("Numbers read back", "Numrat të rilexuar", "Zahlen zurückgelesen"), hint: x("room numbers, quantities, times checked against the source", "numrat e dhomave, sasitë, oraret të kontrolluara me burimin", "Zimmernummern, Mengen, Zeiten gegen die Quelle geprüft") },
          { h: x("Every no and not", "Çdo jo dhe nuk", "Jedes Nein und Kein"), hint: x("each negation read once against what was decided", "çdo mohim i lexuar një herë kundrejt asaj që u vendos", "jede Verneinung einmal gegen den Beschluss gelesen") },
          { h: x("Sentences nobody said", "Fjali që s'i tha askush", "Sätze, die niemand sagte"), hint: x("no quote goes in that no one present remembers", "nuk hyn asnjë citim që nuk e kujton askush i pranishëm", "kein Zitat, an das sich niemand im Raum erinnert") },
          { h: x("What is missing", "Çfarë mungon", "Was fehlt"), hint: x("the last shift's open issues are all still there", "çështjet e hapura të turnit të kaluar janë ende të gjitha", "die offenen Punkte der letzten Schicht sind alle noch da") },
          { h: x("Signed by someone there", "Nënshkruar nga dikush që ishte", "Von jemandem, der dabei war"), hint: x("the note is approved by a person who heard the meeting", "shënimin e miraton një person që e dëgjoi takimin", "die Notiz gibt eine Person frei, die die Besprechung gehört hat") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Zhou et al. (2018), Koenecke et al. (2024) and Anderson et al. (2025); it has not been tested. Pay most attention to speakers with accents, long pauses or noise around them. What gets lost in the handover itself is in No. 90; generative AI at work, No. 51.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Zhou et al. (2018), Koenecke et al. (2024) dhe Anderson et al. (2025); nuk është provuar. Vëmendja më e madhe për folësit me theks, pauza të gjata ose zhurmë përreth. Çfarë humbet në vetë dorëzimin është te Nr. 90; AI gjeneruese në punë te Nr. 51.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Zhou et al. (2018), Koenecke et al. (2024) und Anderson et al. (2025); erprobt ist sie nicht. Am genauesten hinsehen bei Sprechern mit Akzent, langen Pausen oder Lärm. Was in der Übergabe selbst verloren geht, steht in Nr. 90, generative KI bei der Arbeit in Nr. 51."),
      source: ["asr-zhou-2018", "asr-koenecke-2024", "asr-anderson-2025"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
