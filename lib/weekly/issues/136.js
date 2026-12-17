// Management Review, No. 136: When the detector accuses: tools that score a text as AI-written, whom they flag by
// mistake, what a score means when few texts are AI-written, how 14 tools fared on texts of known origin, what the
// maker of one detector said about it, and a check before anyone is accused. Block: AI. Facts and their sources:
// docs/revista/management-review-nr-136.md. Read in full: Liang, Yuksekgonul, Mao, Wu & Zou (2023), the article in
// Patterns (PubMed Central) and the longer preprint with all figures (arXiv 2304.02819v3); Weber-Wulff et al. (2023),
// the working version of the article in the International Journal for Educational Integrity (arXiv 2306.15666v2; the
// journal's site asked for JavaScript and did not open); OpenAI's note on its AI text classifier (31 January 2023,
// with the addition of 20 July 2023). Not used: Sadasivan et al. (arXiv 2303.11156), only parts were read. Other AI
// angles are in the earlier issues of the AI block (e.g. 41, 51, 86, 96, 106, 116, 126); base rates in No. 118: not
// repeated.
import { x } from "../common.js";

// Percent with one decimal: "61.2%", "61,2%", "61,2 %".
const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 136,
  block: "ai",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("When the detector", "Kur detektori", "Wenn der Detektor"), x("accuses", "akuzon", "beschuldigt")],
  sub: x(
    "AI-text detectors: why they flag people who write in a second language, how a change of words changes the verdict, what a score means when few texts are AI-written, 14 tools on 54 texts, the maker's own warning, and a check before anyone is accused.",
    "Detektorët e tekstit me AI: pse shënojnë njerëzit që shkruajnë në një gjuhë të dytë, si ndryshon vendimi kur ndryshojnë fjalët, çfarë do të thotë një rezultat kur pak tekste janë me AI, 14 mjete mbi 54 tekste, paralajmërimi i vetë prodhuesit, dhe një kontroll para se të akuzohet kush.",
    "KI-Textdetektoren: warum sie Menschen markieren, die in einer Zweitsprache schreiben, wie andere Wörter das Urteil ändern, was ein Wert bedeutet, wenn wenige Texte von KI sind, 14 Werkzeuge an 54 Texten, die Warnung des Herstellers und eine Prüfung vor jedem Vorwurf."),
  seo: x(
    "AI-text detectors: 61% of essays by non-native writers flagged, accuracy below 80% in 14 tools, base rates, and a check before anyone is accused.",
    "Detektorët e tekstit me AI: 61% e eseve të jo-amtarëve të shënuara, saktësi nën 80% te 14 mjete, norma bazë, dhe një kontroll para akuzës.",
    "KI-Textdetektoren: 61 % der Aufsätze von Nicht-Muttersprachlern markiert, unter 80 % Genauigkeit bei 14 Tools, Basisraten, Prüfung vor dem Vorwurf."),
  feature: x(
    "A tool says a text is “likely AI-written”, and a manager or a teacher has to decide what to do with a person. Issue 136 looks at what is behind that score: seven detectors that flagged most essays written in a second language, a change of words that turned the verdict around, what a score means when few texts are AI-written, 14 tools tested on texts of known origin, the maker who withdrew its own detector, and a check before anyone is accused.",
    "Një mjet thotë se një tekst është “ndoshta i shkruar me AI”, dhe një menaxher ose një mësues duhet të vendosë çfarë të bëjë me një njeri. Numri 136 shikon çfarë fshihet pas këtij rezultati: shtatë detektorë që shënuan shumicën e eseve të shkruara në një gjuhë të dytë, një ndryshim fjalësh që e përmbysi vendimin, çfarë do të thotë një rezultat kur pak tekste janë me AI, 14 mjete të provuara mbi tekste me origjinë të njohur, prodhuesi që e tërhoqi detektorin e vet, dhe një kontroll para se të akuzohet kush.",
    "Ein Werkzeug nennt einen Text „wahrscheinlich KI-geschrieben“, und eine Führungskraft oder Lehrkraft muss entscheiden, was mit einem Menschen geschieht. Ausgabe 136 schaut hinter diesen Wert: sieben Detektoren, die die meisten Aufsätze in einer Zweitsprache markierten, andere Wörter, die das Urteil umkehrten, was ein Wert bedeutet, wenn wenige Texte von KI sind, 14 Werkzeuge an Texten bekannter Herkunft, der Hersteller, der seinen Detektor zurückzog, und eine Prüfung vor jedem Vorwurf."),
  figure: { n: dpc("61.2"), by: "Liang et al., 2023", t: x(
    "of essays written by people in their second language were labelled AI-written, on average across seven detectors, in a Stanford test.",
    "e eseve të shkruara nga njerëz në gjuhën e tyre të dytë u shënuan si të shkruara me AI, mesatarisht te shtatë detektorë, në një provë të Stanfordit.",
    "der Aufsätze, die Menschen in ihrer Zweitsprache schrieben, wurden im Schnitt von sieben Detektoren als KI-Text eingestuft, in einem Test aus Stanford.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Flagged for writing plainly", "I shënuar se shkruan thjesht", "Verdächtig, weil schlicht geschrieben") },
    { page: "model", kicker: x("The arithmetic", "Aritmetika", "Die Rechnung"),
      title: x("Out of 1,000 texts", "Nga 1.000 tekste", "Von 1.000 Texten") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Before anyone is accused", "Para se të akuzohet kush", "Vor jedem Vorwurf") },
  ],
  sources: ["detect-liang-2023", "detect-liang-2023-preprint", "detect-openai-2023", "detect-weberwulff-2023"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Reports, applications and course work now arrive with a question attached: did a person write this? Tools promise an answer in seconds, as a percentage. But the score lands on a person, and the person may have written every word. This issue asks what the score measures and what a manager should check before acting on it.",
        "Raportet, aplikimet dhe detyrat e kursit tani vijnë me një pyetje ngjitur: a e shkroi këtë një njeri? Mjetet premtojnë një përgjigje në sekonda, si përqindje. Por rezultati bie mbi një njeri, dhe ai njeri mund ta ketë shkruar çdo fjalë vetë. Ky numër pyet çfarë mat rezultati dhe çfarë duhet të kontrollojë një menaxher para se të veprojë.",
        "Berichte, Bewerbungen und Kursarbeiten kommen heute mit einer Frage: Hat ein Mensch das geschrieben? Werkzeuge versprechen die Antwort in Sekunden, als Prozentzahl. Doch der Wert trifft einen Menschen, und der hat vielleicht jedes Wort selbst geschrieben. Diese Ausgabe fragt, was der Wert misst und was eine Führungskraft prüfen sollte, bevor sie handelt."),
      body: x(
        "Seven detectors flagged 61% of essays by non-native writers and almost none by US pupils. Plainer words raised the false alarms; richer words cut them. With the error rates of one maker's classifier and one text in ten from AI, three flags in four would hit a person. Of 14 tools, none reached 80% accuracy, and the maker of one withdrew it.",
        "Shtatë detektorë shënuan 61% të eseve të jo-amtarëve dhe pothuaj asnjë të nxënësve amerikanë. Fjalët më të thjeshta i shtuan alarmet e rreme; fjalët më të pasura i ulën. Me normat e gabimit të klasifikuesit të një prodhuesi dhe një tekst në dhjetë nga AI, tre shënime në katër do të godisnin një njeri. Nga 14 mjete, asnjë nuk arriti 80% saktësi, dhe prodhuesi i njërit e tërhoqi.",
        "Sieben Detektoren markierten 61 % der Aufsätze von Nicht-Muttersprachlern und fast keine von US-Schülern. Schlichtere Wörter erhöhten die Fehlalarme, reichere senkten sie. Mit den Fehlerraten eines Herstellers und einem KI-Text unter zehn träfen drei von vier Markierungen einen Menschen. Von 14 Werkzeugen erreichte keines 80 % Genauigkeit, und ein Hersteller zog seines zurück."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Flagged for", "I shënuar se", "Verdächtig, weil"), x("writing plainly", "shkruan thjesht", "schlicht geschrieben")],
      lead: x(
        "In March 2023 researchers at Stanford ran seven widely used detectors on 91 essays written for the TOEFL English test by non-native speakers and on 88 essays by US eighth-graders. Every text had been written by a person.",
        "Në mars 2023 studiuesit e Stanfordit provuan shtatë detektorë të përdorur gjerësisht mbi 91 ese të shkruara nga jo-amtarë për testin e anglishtes TOEFL dhe mbi 88 ese të nxënësve amerikanë të klasës së tetë. Çdo tekst ishte shkruar nga një njeri.",
        "Im März 2023 ließen Forscher in Stanford sieben verbreitete Detektoren 91 Aufsätze prüfen, die Nicht-Muttersprachler für den Englischtest TOEFL geschrieben hatten, und 88 Aufsätze von US-Achtklässlern. Jeder Text stammte von einem Menschen."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dpc("61.2"), t: x("of the TOEFL essays labelled AI-written, on average per detector", "e eseve TOEFL të shënuara si me AI, mesatarisht për detektor", "der TOEFL-Aufsätze als KI eingestuft, im Schnitt je Detektor") },
          { n: dpc("97.8"), t: x("flagged by at least one of the seven; 19.8% by all seven", "të shënuara nga të paktën një nga të shtatë; 19,8% nga të shtatë", "von mindestens einem der sieben markiert; 19,8 % von allen sieben") },
        ] },
        { type: "p", text: x(
          "The US essays were judged almost without error. The essays all seven flagged had lower perplexity: a language model could guess their next word more easily. Most detectors lean on that measure, and people writing in a second language tend to use a smaller range of words.",
          "Esetë amerikane u gjykuan pothuaj pa gabim. Esetë që i shënuan të shtatë kishin perpleksitet më të ulët: një model gjuhësor ua gjente më lehtë fjalën e radhës. Shumica e detektorëve mbështeten te kjo masë, dhe kush shkruan në një gjuhë të dytë zakonisht përdor më pak fjalë të ndryshme.",
          "Die US-Aufsätze wurden fast fehlerfrei beurteilt. Die Aufsätze, die alle sieben markierten, hatten eine niedrigere Perplexität: Ein Sprachmodell erriet ihr nächstes Wort leichter. Die meisten Detektoren stützen sich auf dieses Maß, und wer in einer Zweitsprache schreibt, nutzt meist einen kleineren Wortschatz.") },
        { type: "callout", reading: true, text: x(
          "The detector does not see who used AI. It sees who writes in short, common words, and many of them are writing in their second language.",
          "Detektori nuk sheh kush përdori AI. Sheh kush shkruan me fjalë të shkurtra e të zakonshme, dhe shumë prej tyre shkruajnë në gjuhën e dytë.",
          "Der Detektor sieht nicht, wer KI nutzte. Er sieht, wer in kurzen, gängigen Wörtern schreibt, und viele davon schreiben in ihrer Zweitsprache.") },
      ],
      note: x(
        "Liang, Yuksekgonul, Mao, Wu & Zou (2023), preprint figures; the article in Patterns rounds them to 61.3% and 11.6%. The authors call it a pilot with small samples; most detectors tested were built on GPT-2. Detectors accessed on 15 March 2023.",
        "Liang, Yuksekgonul, Mao, Wu & Zou (2023), shifrat e preprintit; artikulli në Patterns i rrumbullakon në 61,3% dhe 11,6%. Autorët e quajnë provë me mostra të vogla; shumica e detektorëve të provuar ishin ndërtuar mbi GPT-2. Detektorët u përdorën më 15 mars 2023.",
        "Liang, Yuksekgonul, Mao, Wu & Zou (2023), Zahlen des Preprints; der Artikel in Patterns rundet auf 61,3 % und 11,6 %. Die Autoren nennen es einen Pilotversuch mit kleinen Stichproben; die meisten Detektoren beruhten auf GPT-2. Abgerufen am 15. März 2023."),
      source: ["detect-liang-2023-preprint", "detect-liang-2023"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Change the words,", "Ndrysho fjalët,", "Andere Wörter,"), x("change the verdict", "ndryshon vendimi", "anderes Urteil")],
      lead: x(
        "The researchers then had ChatGPT rewrite the same essays. The TOEFL essays were to “sound more like that of a native speaker”; the US essays were to have simpler words, “as if written by a non-native speaker”. The content stayed; only the wording moved.",
        "Pastaj studiuesit i dhanë ChatGPT-së të rishkruante të njëjtat ese. Esetë TOEFL duhej të tingëllonin “më shumë si të një folësi amtar”; esetë amerikane duhej të kishin fjalë më të thjeshta, “si të shkruara nga një jo-amtar”. Përmbajtja mbeti; lëvizi vetëm fjalori.",
        "Dann ließen die Forscher ChatGPT dieselben Aufsätze umschreiben. Die TOEFL-Aufsätze sollten „mehr wie die eines Muttersprachlers“ klingen, die US-Aufsätze schlichtere Wörter bekommen, „als hätte sie ein Nicht-Muttersprachler geschrieben“. Der Inhalt blieb; nur die Wortwahl änderte sich."),
      blocks: [
        { type: "dumbbell", from: x("Original", "Origjinali", "Original"), to: x("Words changed", "Fjalët e ndryshuara", "Wörter geändert"), min: 0, max: 70, rowH: 26, source: ["detect-liang-2023-preprint"],
          label: x("Human essays labelled AI-written, %, average of seven detectors (2023)", "Ese njerëzish të shënuara si me AI, %, mesatarja e shtatë detektorëve (2023)", "Menschliche Aufsätze als KI eingestuft, %, Mittel von sieben Detektoren (2023)"),
          rows: [
            { k: x("TOEFL, richer words", "TOEFL, fjalë më të pasura", "TOEFL, reichere Wörter"), a: 61.2, an: dpc("61.2"), b: 11.8, bn: dpc("11.8") },
            { k: x("US pupils, plainer words", "Nxënës amerikanë, fjalë më të thjeshta", "US-Schüler, schlichtere Wörter"), a: 5.2, an: dpc("5.2"), b: 56.7, bn: dpc("56.7"), alert: true },
          ] },
        { type: "p", text: x(
          "The same lever works for text that really is from AI. ChatGPT wrote 31 college-application essays, and the detectors caught them at first. After one more prompt, “Elevate the provided text by employing literary language”, the best detector caught at most 13%.",
          "I njëjti levë vepron edhe për tekstin që vërtet vjen nga AI. ChatGPT shkroi 31 ese pranimi për kolegj, dhe detektorët fillimisht i kapën. Pas edhe një udhëzimi, “Elevate the provided text by employing literary language”, detektori më i mirë kapi jo më shumë se 13%.",
          "Derselbe Hebel wirkt bei Texten, die wirklich von KI stammen. ChatGPT schrieb 31 Bewerbungsaufsätze fürs College, und die Detektoren erkannten sie zunächst. Nach einer weiteren Anweisung, „Elevate the provided text by employing literary language“, erkannte der beste Detektor höchstens 13 %.") },
        { type: "callout", reading: true, text: x(
          "Whoever lets AI polish the text is flagged less than whoever wrote it alone in a second language.",
          "Kush e lë AI-në t'ia lëmojë tekstin shënohet më pak se kush e shkroi vetë në një gjuhë të dytë.",
          "Wer den Text von KI glätten lässt, wird seltener markiert als wer ihn selbst in einer Zweitsprache schrieb.") },
      ],
      note: x(
        "Liang et al. (2023), preprint v3: share of human-written essays each detector labelled AI-written, averaged over the seven, before and after the rewrite. For the 31 essays the detection rate fell “from up to 100% to up to 13%”.",
        "Liang et al. (2023), preprinti v3: pjesa e eseve të shkruara nga njerëz që secili detektor i shënoi si me AI, mesatarja e të shtatëve, para dhe pas rishkrimit. Për 31 esetë norma e zbulimit ra “nga deri 100% në deri 13%”.",
        "Liang et al. (2023), Preprint v3: Anteil menschlicher Aufsätze, die jeder Detektor als KI einstufte, gemittelt über die sieben, vor und nach dem Umschreiben. Bei den 31 Aufsätzen fiel die Erkennungsrate „von bis zu 100 % auf bis zu 13 %“."),
      source: ["detect-liang-2023-preprint"],
    },
    {
      id: "model",
      kicker: x("The arithmetic", "Aritmetika", "Die Rechnung"),
      title: [x("Out of", "Nga", "Von"), x("1,000 texts", "1.000 tekste", "1.000 Texten")],
      lead: x(
        "In January 2023 OpenAI released its own classifier. On its test set it caught 26% of AI-written texts and wrongly flagged 9% of human ones. What a flag means depends on a figure the tool does not know: how many of the texts are AI-written. Suppose one in ten.",
        "Në janar 2023 OpenAI publikoi klasifikuesin e vet. Në grupin e vet të provës kapi 26% të teksteve të shkruara me AI dhe shënoi gabimisht 9% të atyre të njerëzve. Çfarë do të thotë një shënim varet nga një shifër që mjeti nuk e di: sa nga tekstet janë me AI. Le të themi një në dhjetë.",
        "Im Januar 2023 veröffentlichte OpenAI einen eigenen Klassifikator. Auf seinem Testset erkannte er 26 % der KI-Texte und markierte 9 % der menschlichen fälschlich. Was eine Markierung bedeutet, hängt von einer Zahl ab, die das Werkzeug nicht kennt: wie viele Texte von KI sind. Angenommen, einer von zehn."),
      blocks: [
        { type: "example", label: x("The editors' calculation with OpenAI's rates (2023)", "Llogaritja e redaksisë me normat e OpenAI-së (2023)", "Rechnung der Redaktion mit den Raten von OpenAI (2023)"),
          rows: [
            { k: x("100 texts from AI, 26% flagged", "100 tekste nga AI, 26% të shënuara", "100 KI-Texte, 26 % markiert"), v: x("26 flags", "26 shënime", "26 Markierungen") },
            { k: x("900 texts by people, 9% flagged", "900 tekste nga njerëz, 9% të shënuara", "900 menschliche Texte, 9 % markiert"), v: x("81 flags", "81 shënime", "81 Markierungen") },
            { k: x("Flags that point at a person", "Shënime që tregojnë një njeri", "Markierungen, die einen Menschen treffen"), v: x("81 of 107 = 76%", "81 nga 107 = 76%", "81 von 107 = 76 %") },
          ],
          text: x(
            "Three flags in four would land on someone who wrote their own text, while 74 of the 100 AI texts pass unseen. Even if a quarter of all texts came from AI, about half of the flags would still be wrong.",
            "Tre shënime në katër do të binin mbi dikë që e shkroi vetë tekstin, ndërsa 74 nga 100 tekstet me AI kalojnë pa u parë. Edhe sikur një e katërta e teksteve të vinte nga AI, rreth gjysma e shënimeve do të ishin prapë gabim.",
            "Drei von vier Markierungen träfen jemanden, der seinen Text selbst schrieb, während 74 der 100 KI-Texte unbemerkt bleiben. Selbst wenn ein Viertel aller Texte von KI käme, wäre noch etwa die Hälfte der Markierungen falsch.") },
        { type: "callout", reading: true, text: x(
          "A score is not the chance that this person cheated. That chance depends on how many cheat, and nobody measured it.",
          "Një rezultat nuk është gjasa që ky njeri mashtroi. Ajo gjasë varet nga sa mashtrojnë, dhe këtë s'e ka matur askush.",
          "Ein Wert ist nicht die Wahrscheinlichkeit, dass dieser Mensch betrog. Die hängt davon ab, wie viele betrügen, und das hat niemand gemessen.") },
      ],
      note: x(
        "Editors' calculation with the rates OpenAI gave on 31 January 2023 for its “challenge set” of English texts; the one-in-ten share is an assumption, not a measurement. With a quarter: 65 true flags, 67.5 false. Base rates and natural frequencies are in No. 118.",
        "Llogaritje e redaksisë me normat që OpenAI dha më 31 janar 2023 për grupin e vet të provës me tekste anglisht; pjesa një në dhjetë është supozim, jo matje. Me një të katërtën: 65 shënime të sakta, 67,5 të gabuara. Normat bazë dhe frekuencat natyrore janë te Nr. 118.",
        "Rechnung der Redaktion mit den Raten, die OpenAI am 31. Januar 2023 für sein „challenge set“ englischer Texte nannte; der Anteil von einem Zehntel ist eine Annahme, keine Messung. Bei einem Viertel: 65 richtige, 67,5 falsche Markierungen. Basisraten stehen in Nr. 118."),
      source: ["detect-openai-2023"],
    },
    {
      id: "research",
      kicker: x("The test", "Prova", "Der Test"),
      title: [x("Fourteen tools,", "Katërmbëdhjetë mjete,", "Vierzehn Werkzeuge,"), x("54 texts", "54 tekste", "54 Texte")],
      lead: x(
        "In the first half of 2023 a team of researchers from universities in Europe and Mexico wrote texts that had never been online, had others generated by ChatGPT, and gave all 54 to 14 detectors, 12 free and two commercial. Six kinds of text, nine of each, with the origin known.",
        "Në gjysmën e parë të 2023-s një ekip studiuesish nga universitete në Evropë dhe Meksikë shkroi tekste që s'kishin qenë kurrë online, i dha ChatGPT-së të gjeneronte të tjera, dhe ua dha të 54-at 14 detektorëve, 12 falas dhe dy me pagesë. Gjashtë lloje tekstesh, nëntë nga secili, me origjinë të njohur.",
        "In der ersten Hälfte 2023 schrieb ein Team von Hochschulen in Europa und Mexiko Texte, die nie online waren, ließ weitere von ChatGPT erzeugen und gab alle 54 an 14 Detektoren, 12 kostenlose und zwei kommerzielle. Sechs Textarten, je neun, mit bekannter Herkunft."),
      blocks: [
        { type: "hbars", max: 100, source: ["detect-weberwulff-2023"],
          label: x("Texts classified correctly, %, average of 14 tools, by kind of text (2023)", "Tekste të klasifikuara saktë, %, mesatarja e 14 mjeteve, sipas llojit (2023)", "Richtig eingestufte Texte, %, Mittel von 14 Werkzeugen, nach Textart (2023)"),
          items: [
            { k: x("Written by a person", "Shkruar nga një njeri", "Von Menschen geschrieben"), v: 94, n: x("94%", "94%", "94 %") },
            { k: x("Person, machine-translated", "Njeri, përkthyer me makinë", "Mensch, maschinell übersetzt"), v: 69, n: x("69%", "69%", "69 %") },
            { k: x("ChatGPT, set one", "ChatGPT, grupi i parë", "ChatGPT, erste Reihe"), v: 63, n: x("63%", "63%", "63 %") },
            { k: x("ChatGPT, set two", "ChatGPT, grupi i dytë", "ChatGPT, zweite Reihe"), v: 70, n: x("70%", "70%", "70 %") },
            { k: x("ChatGPT, edited by hand", "ChatGPT, redaktuar me dorë", "ChatGPT, von Hand bearbeitet"), v: 30, n: x("30%", "30%", "30 %"), alert: true },
            { k: x("ChatGPT, paraphrased by a tool", "ChatGPT, parafrazuar me mjet", "ChatGPT, maschinell umformuliert"), v: 15, n: x("15%", "15%", "15 %"), alert: true },
          ] },
        { type: "p", text: x(
          "No tool reached 80% accuracy; five passed 70%. Six of the 14 labelled human texts as AI-written, more often after machine translation: 11.1% of translated texts on average against 2.4% of the originals. With one tool, half of the human-written texts would have led to a false accusation.",
          "Asnjë mjet nuk arriti 80% saktësi; pesë kaluan 70%. Gjashtë nga 14 i shënuan tekstet e njerëzve si me AI, më shpesh pas përkthimit me makinë: mesatarisht 11,1% e teksteve të përkthyera kundrejt 2,4% të origjinaleve. Me një mjet, gjysma e teksteve të shkruara nga njerëz do të kishin çuar në një akuzë të rreme.",
          "Kein Werkzeug erreichte 80 % Genauigkeit; fünf kamen über 70 %. Sechs der 14 stuften menschliche Texte als KI ein, öfter nach maschineller Übersetzung: im Schnitt 11,1 % der übersetzten gegen 2,4 % der Originale. Bei einem Werkzeug hätte die Hälfte der menschlichen Texte zu einem falschen Vorwurf geführt.") },
      ],
      note: x(
        "Weber-Wulff et al. (2023), working version: table 5, the share of the nine texts of each kind that each tool classified correctly, averaged over 14 tools; false accusations in table 9. The authors conclude the tools are “neither accurate nor reliable”.",
        "Weber-Wulff et al. (2023), versioni i punës: tabela 5, pjesa e nëntë teksteve të çdo lloji që secili mjet i klasifikoi saktë, mesatarja e 14 mjeteve; akuzat e rreme te tabela 9. Autorët përfundojnë se mjetet nuk janë “as të sakta, as të besueshme”.",
        "Weber-Wulff et al. (2023), Arbeitsfassung: Tabelle 5, Anteil der neun Texte je Art, die jedes Werkzeug richtig einstufte, gemittelt über 14 Werkzeuge; falsche Vorwürfe in Tabelle 9. Die Autoren schließen, die Werkzeuge seien „weder genau noch zuverlässig“."),
      source: ["detect-weberwulff-2023"],
    },
    {
      id: "measure",
      kicker: x("The maker's warning", "Paralajmërimi i prodhuesit", "Die Warnung des Herstellers"),
      title: [x("A detector", "Një detektor", "Ein Detektor,"), x("its maker withdrew", "që e tërhoqi prodhuesi", "den sein Hersteller zurückzog")],
      lead: x(
        "OpenAI released its classifier with a list of limits. On 20 July 2023 it took it down, “due to its low rate of accuracy”. The limits read like the cases a manager meets: short texts, other languages, edited drafts.",
        "OpenAI e publikoi klasifikuesin me një listë kufijsh. Më 20 korrik 2023 e hoqi, “për shkak të saktësisë së ulët”. Kufijtë duken si rastet që has një menaxher: tekste të shkurtra, gjuhë të tjera, drafte të redaktuara.",
        "OpenAI veröffentlichte seinen Klassifikator mit einer Liste von Grenzen. Am 20. Juli 2023 nahm es ihn vom Netz, „wegen seiner geringen Genauigkeit“. Die Grenzen lesen sich wie die Fälle einer Führungskraft: kurze Texte, andere Sprachen, bearbeitete Entwürfe."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Short texts", "Tekstet e shkurtra", "Kurze Texte"), p: x("very unreliable below 1,000 characters; longer texts sometimes wrong too", "shumë të pabesueshme nën 1.000 shenja; edhe tekstet më të gjata ndonjëherë gabim", "sehr unzuverlässig unter 1.000 Zeichen; auch längere Texte teils falsch") },
          { h: x("Other languages", "Gjuhët e tjera", "Andere Sprachen"), p: x("recommended for English only; significantly worse in other languages, unreliable on code", "i rekomanduar vetëm për anglisht; dukshëm më keq në gjuhë të tjera, i pabesueshëm për kod", "nur für Englisch empfohlen; in anderen Sprachen deutlich schlechter, bei Code unzuverlässig") },
          { h: x("Confident errors", "Gabime me siguri", "Selbstsichere Fehler"), p: x("human text sometimes labelled AI-written, incorrectly but confidently", "teksti i njeriut ndonjëherë shënohet si me AI, gabim por me siguri", "menschlicher Text mitunter falsch, aber selbstsicher als KI eingestuft") },
          { h: x("Edited text", "Teksti i redaktuar", "Bearbeiteter Text"), p: x("AI-written text can be edited to evade it", "teksti me AI mund të redaktohet që t'i shpëtojë", "KI-Text lässt sich so bearbeiten, dass er durchrutscht") },
          { h: x("The use", "Përdorimi", "Der Einsatz"), p: x("“should not be used as a primary decision-making tool”", "“nuk duhet përdorur si mjet kryesor vendimmarrjeje”", "„nicht als primäres Entscheidungsinstrument“") },
        ] },
        { type: "callout", reading: true, text: x(
          "A score gives no evidence to answer. Weber-Wulff and colleagues note that a person accused on that basis alone has no way to defend themselves.",
          "Një rezultat nuk jep prova për t'iu përgjigjur. Weber-Wulff dhe kolegët vërejnë se kush akuzohet vetëm mbi këtë bazë nuk ka si të mbrohet.",
          "Ein Wert liefert keine Belege, auf die man antworten kann. Weber-Wulff und Kollegen halten fest, dass sich jemand, der allein deshalb beschuldigt wird, nicht verteidigen kann.") },
      ],
      note: x(
        "OpenAI (2023), note of 31 January with the addition of 20 July; the quotes are from the note. Weber-Wulff et al. (2023), section 6: reports of these tools cannot be the only basis for reporting cheating.",
        "OpenAI (2023), shënimi i 31 janarit me shtesën e 20 korrikut; citimet nga shënimi, në përkthimin e redaksisë. Weber-Wulff et al. (2023), pika 6: raportet e këtyre mjeteve nuk mund të jenë baza e vetme për të denoncuar mashtrimin.",
        "OpenAI (2023), Mitteilung vom 31. Januar mit dem Zusatz vom 20. Juli; Zitate aus der Mitteilung, in Übersetzung der Redaktion. Weber-Wulff et al. (2023), Abschnitt 6: Berichte dieser Werkzeuge dürfen nicht die einzige Grundlage eines Täuschungsvorwurfs sein."),
      source: ["detect-openai-2023", "detect-weberwulff-2023"],
    },
    {
      id: "tool", tool: "/tools/five-whys/", more: "the-report-a-machine-wrote",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before anyone", "Para se të", "Vor jedem"), x("is accused", "akuzohet kush", "Vorwurf")],
      lead: x(
        "Six lines to fill before a detector score turns into a charge. The 5 Whys worksheet starts from what happened, not from who did it, asks why until the answer is something in the process that can change, and ends with one countermeasure and one owner.",
        "Gjashtë rreshta për t'u plotësuar para se një rezultat detektori të kthehet në akuzë. Fleta 5 Whys nis nga çfarë ndodhi, jo nga kush e bëri, pyet pse derisa përgjigjja të jetë diçka në proces që mund të ndryshojë, dhe mbyllet me një kundërmasë dhe një përgjegjës.",
        "Sechs Zeilen, auszufüllen, bevor aus einem Detektorwert ein Vorwurf wird. Das 5-Whys-Blatt beginnt bei dem, was geschah, nicht bei der Person, fragt nach dem Warum, bis die Antwort etwas im Prozess ist, das sich ändern lässt, und endet mit einer Gegenmaßnahme und einer verantwortlichen Person."),
      blocks: [
        { type: "form", items: [
          { h: x("The claim", "Pretendimi", "Der Verdacht"), hint: x("what exactly is suspected, and which rule it would break", "çfarë dyshohet saktësisht, dhe cilin rregull do të shkelte", "was genau vermutet wird, und gegen welche Regel es verstieße") },
          { h: x("The rule", "Rregulli", "Die Regel"), hint: x("was AI allowed, forbidden or not addressed, and did the person know?", "a lejohej AI, ndalohej apo s'ishte përmendur, dhe a e dinte njeriu?", "war KI erlaubt, verboten oder nicht geregelt, und wusste die Person es?") },
          { h: x("The evidence", "Provat", "Die Belege"), hint: x("what there is besides the score: drafts, notes, sources, version history", "çfarë ka përveç rezultatit: drafte, shënime, burime, historia e versioneve", "was es außer dem Wert gibt: Entwürfe, Notizen, Quellen, Versionsverlauf") },
          { h: x("The writer", "Autori", "Die Person"), hint: x("second language, translation tool, short text? Each raises false flags", "gjuhë e dytë, mjet përkthimi, tekst i shkurtër? Secili shton alarmet e rreme", "Zweitsprache, Übersetzungstool, kurzer Text? Jedes erhöht Fehlalarme") },
          { h: x("The conversation", "Biseda", "Das Gespräch"), hint: x("ask the person to walk through the text and how it was made", "kërkoji njeriut të të shpjegojë tekstin dhe si u bë", "die Person durch den Text und seine Entstehung führen lassen") },
          { h: x("The decision", "Vendimi", "Die Entscheidung"), hint: x("who decides, on which evidence; the score is not filed as proof", "kush vendos, mbi cilat prova; rezultati nuk ruhet si provë", "wer entscheidet, auf welche Belege; der Wert wird nicht als Beweis abgelegt") },
        ] },
      ],
      note: x(
        "The check is the editors' proposal, built on Liang et al., Weber-Wulff et al. and OpenAI (2023). It has not been tested and is not legal advice. The 5 Whys worksheet does not read texts; the essay on reports a machine wrote is about checking generated text.",
        "Kontrolli është propozim i redaksisë, i ndërtuar mbi Liang et al., Weber-Wulff et al. dhe OpenAI (2023). Nuk është provuar dhe nuk është këshillë ligjore. Fleta 5 Whys nuk lexon tekste; eseja për raportet që shkroi një makinë flet për kontrollin e tekstit të gjeneruar.",
        "Die Prüfung ist ein Vorschlag der Redaktion, gestützt auf Liang et al., Weber-Wulff et al. und OpenAI (2023). Sie ist nicht erprobt und keine Rechtsberatung. Das 5-Whys-Blatt liest keine Texte; der Essay über Berichte einer Maschine handelt vom Prüfen erzeugter Texte."),
      source: ["detect-liang-2023", "detect-weberwulff-2023", "detect-openai-2023"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
