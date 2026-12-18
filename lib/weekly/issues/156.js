// Management Review, No. 156: The boss's voice that wasn't: what the FBI's complaint data show about fraud with cloned
// voices and fake video calls, why people cannot hear the difference, and the payment control that does not depend on
// hearing it. Block: AI. Facts and their sources: docs/revista/management-review-nr-156.md. Read in full: Mai et al.
// (2023), PLoS One, and Barrington, Cooper & Farid (2025), Scientific Reports (both at PubMed Central), the FBI public
// service announcement I-120324-PSA (December 2024), and the FBI IC3 annual report for 2025 (the summary pages 3–10,
// the section on artificial intelligence, the Recovery Asset Team pages and Appendices B to D; the tables by state, age
// group and cryptocurrency only skimmed). Not used: Groh et al. (2024), Nature Communications, on political speeches
// (only the introduction was read), a 2026 study on faces and voices (the full text did not open), and press reports of
// single cases with named companies. Labelling of deepfakes under the EU AI Act is in No. 41.
import { x, pc } from "../common.js";

const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);
const usd = (en, sq, de) => x(en, sq, de);

export default {
  number: 156,
  block: "ai",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The boss's voice", "Zëri i shefit", "Die Stimme des Chefs,"), x("that wasn't", "që nuk ishte", "die keine war")],
  sub: x(
    "What the FBI's complaint data say about fraud with cloned voices and fake video calls, why people cannot hear the difference, and the payment rule that does not depend on hearing it.",
    "Çfarë thonë të dhënat e ankesave të FBI-së për mashtrimin me zë të klonuar dhe video-thirrje të rreme, pse njerëzit nuk e dëgjojnë dot ndryshimin, dhe rregulli i pagesave që nuk varet nga dëgjimi.",
    "Was die Beschwerdedaten des FBI über Betrug mit geklonten Stimmen und gefälschten Videoanrufen sagen, warum Menschen den Unterschied nicht hören, und die Zahlungsregel, die nicht vom Hören abhängt."),
  seo: x(
    "AI voice and video fraud at work: FBI complaint data, why listeners cannot spot a cloned voice, and the call-back rule for payments.",
    "Mashtrimi me zë e video të AI-së në punë: të dhënat e FBI-së, pse zëri i klonuar nuk dallohet, dhe rregulli i rikthimit të thirrjes.",
    "KI-Betrug mit Stimme und Video: FBI-Beschwerdedaten, warum geklonte Stimmen kaum erkannt werden, und die Rückrufregel für Zahlungen."),
  feature: x(
    "A call from the managing director, a familiar voice, an urgent transfer. Issue 156 looks at what the FBI's 2025 complaint data show about fraud that uses artificial intelligence, what two experiments found when hundreds of people tried to tell real voices from cloned ones, and why the answer for a business is not a better ear but a rule: no payment on a voice alone, a call back to a number already on file, and a second person.",
    "Një telefonatë nga drejtori, një zë i njohur, një transfertë urgjente. Numri 156 shikon çfarë tregojnë të dhënat e ankesave të FBI-së për 2025-n për mashtrimin që përdor inteligjencën artificiale, çfarë gjetën dy eksperimente kur qindra njerëz provuan të dallonin zërat e vërtetë nga ata të klonuar, dhe pse përgjigjja për një biznes nuk është një vesh më i mirë, por një rregull: asnjë pagesë vetëm mbi një zë, një rithirrje në një numër që e ke tashmë, dhe një person i dytë.",
    "Ein Anruf der Geschäftsführerin, eine vertraute Stimme, eine dringende Überweisung. Ausgabe 156 zeigt, was die Beschwerdedaten des FBI für 2025 über Betrug mit künstlicher Intelligenz sagen, was zwei Experimente fanden, als Hunderte echte von geklonten Stimmen unterscheiden sollten, und warum die Antwort für ein Unternehmen kein besseres Gehör ist, sondern eine Regel: keine Zahlung allein auf eine Stimme hin, ein Rückruf an eine hinterlegte Nummer und eine zweite Person."),
  figure: { n: dpc("83.3"), by: "Barrington et al. (2025)", t: x(
    "Median share of pairs in which listeners judged a cloned voice to be the same person as the real speaker. For two different but similar real voices, it was 11.1%.",
    "Pjesa mediane e çifteve ku dëgjuesit e gjykuan zërin e klonuar si të njëjtin person me folësin e vërtetë. Për dy zëra të vërtetë të ndryshëm por të ngjashëm, ajo ishte 11,1%.",
    "Medianer Anteil der Paare, in denen Hörende eine geklonte Stimme für dieselbe Person wie den echten Sprecher hielten. Bei zwei verschiedenen, aber ähnlichen echten Stimmen waren es 11,1 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("A familiar voice, an urgent transfer", "Një zë i njohur, një transfertë urgjente", "Eine vertraute Stimme, eine dringende Überweisung") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The ear is not a control", "Veshi nuk është kontroll", "Das Ohr ist keine Kontrolle") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The call-back rule as an error-proof step", "Rregulli i rithirrjes si hap kundër gabimit", "Die Rückrufregel als fehlersicherer Schritt") },
  ],
  sources: ["voiceclone-ic3-2025", "voiceclone-fbi-psa-2024", "voiceclone-mai-2023", "voiceclone-barrington-2025"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Payment fraud used to come by email: a changed bank account, a fake invoice. Now the voice on the phone can be cloned from a short recording, and a video call can show a face that is not there. Most controls in accounts payable still rest on one quiet assumption: that staff know their boss's voice when they hear it.",
        "Mashtrimi me pagesa vinte dikur me email: një llogari bankare e ndryshuar, një faturë e rreme. Tani zëri në telefon mund të klonohet nga një regjistrim i shkurtër, dhe një video-thirrje mund të tregojë një fytyrë që nuk është aty. Shumica e kontrolleve në pagesa mbështeten ende te një supozim i heshtur: që punonjësit e njohin zërin e shefit kur e dëgjojnë.",
        "Zahlungsbetrug kam früher per E-Mail: ein geändertes Bankkonto, eine falsche Rechnung. Heute lässt sich die Stimme am Telefon aus einer kurzen Aufnahme klonen, und ein Videoanruf kann ein Gesicht zeigen, das nicht da ist. Die meisten Kontrollen in der Kreditorenbuchhaltung ruhen noch auf einer stillen Annahme: dass Beschäftigte die Stimme ihrer Chefin erkennen, wenn sie sie hören."),
      body: x(
        "The FBI's complaint centre counted 22,364 complaints in 2025 that mentioned artificial intelligence. Experiments show that people take a cloned voice for the real one most of the time, and that training barely helps. The defence that works does not ask anyone to hear the fake. It changes the process, so that a voice alone can never move money.",
        "Qendra e ankesave e FBI-së numëroi 22.364 ankesa në 2025 që përmendnin inteligjencën artificiale. Eksperimentet tregojnë se njerëzit e marrin zërin e klonuar për të vërtetin shumicën e rasteve, dhe se trajnimi pothuajse nuk ndihmon. Mbrojtja që funksionon nuk i kërkon askujt ta dëgjojë falsifikimin. Ajo ndryshon procesin, që një zë i vetëm të mos lëvizë kurrë para.",
        "Die Beschwerdestelle des FBI zählte 2025 22.364 Beschwerden, die künstliche Intelligenz erwähnten. Experimente zeigen, dass Menschen eine geklonte Stimme meist für die echte halten und dass Training kaum hilft. Die Abwehr, die wirkt, verlangt von niemandem, die Fälschung zu hören. Sie ändert den Ablauf, sodass eine Stimme allein nie Geld bewegen kann."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("A familiar voice,", "Një zë i njohur,", "Eine vertraute Stimme,"), x("an urgent transfer", "një transfertë urgjente", "eine dringende Überweisung")],
      lead: x(
        "\u201cCriminals generate videos for real time video chats with alleged company executives, law enforcement, or other authority figures,\u201d the FBI warned in December 2024. Its 2025 report adds that voice cloning can be used to request a wire payment, and that businesses reported losses of over $30 million to email and payment fraud involving AI.",
        "\u201cKriminelët krijojnë video për biseda video në kohë reale me gjoja drejtues kompanish, policë ose figura të tjera autoriteti\u201d, paralajmëroi FBI në dhjetor 2024. Raporti i saj për 2025-n shton se klonimi i zërit mund të përdoret për të kërkuar një transfertë bankare, dhe se bizneset raportuan humbje mbi 30 mln $ nga mashtrime me email e pagesa që përfshinin AI-në.",
        "\u201eCriminals generate videos for real time video chats with alleged company executives, law enforcement, or other authority figures\u201c, warnte das FBI im Dezember 2024. Sein Bericht für 2025 ergänzt, dass Stimmklone genutzt werden können, um eine Überweisung anzufordern, und dass Unternehmen Verluste von über 30 Mio. $ durch E-Mail- und Zahlungsbetrug mit KI meldeten."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: usd("$3.05bn", "3,05 mld $", "3,05 Mrd. $"), t: x("losses reported to the FBI in 2025 from business email compromise, 24,768 complaints", "humbje të raportuara te FBI në 2025 nga komprometimi i emailit të biznesit, 24.768 ankesa", "2025 dem FBI gemeldete Verluste durch Business E-Mail Compromise, 24.768 Beschwerden") },
          { n: usd("$893m", "893 mln $", "893 Mio. $"), t: x("losses in the 22,364 complaints of 2025 that mentioned AI, all crime types", "humbje në 22.364 ankesat e 2025-s që përmendnin AI-në, të gjitha llojet e krimit", "Verluste in den 22.364 Beschwerden von 2025, die KI erwähnten, alle Deliktarten") },
        ] },
        { type: "p", text: x(
          "The FBI counts business email compromise as more than email: the report's definition includes phone numbers and virtual meeting applications. Most of it still needs no AI at all. But the AI section shows the same pattern elsewhere: online job interviews where the applicant's lips did not match the sound, and calls in a relative's voice asking for money in a crisis.",
          "FBI e numëron komprometimin e emailit të biznesit si më shumë se email: përkufizimi i raportit përfshin numrat e telefonit dhe aplikacionet e takimeve virtuale. Shumica e tij ende nuk ka nevojë fare për AI. Por seksioni për AI-në tregon të njëjtin model gjetiu: intervista pune në internet ku buzët e kandidatit nuk përputheshin me zërin, dhe thirrje me zërin e një të afërmi që kërkonte para në një krizë.",
          "Das FBI fasst Business E-Mail Compromise weiter als E-Mail: Die Definition des Berichts umfasst Telefonnummern und Anwendungen für virtuelle Meetings. Das meiste davon braucht noch gar keine KI. Doch der KI-Abschnitt zeigt dasselbe Muster anderswo: Online-Vorstellungsgespräche, bei denen die Lippen der Bewerber nicht zum Ton passten, und Anrufe mit der Stimme eines Angehörigen, der in einer Notlage Geld verlangt.") },
        { type: "callout", reading: true, text: x(
          "The threat is old: someone pretends to be the boss. AI only removes the last thing staff trusted to catch it.",
          "Rreziku është i vjetër: dikush shtiret si shefi. AI-ja vetëm heq gjënë e fundit që punonjësit besonin se do ta zbulonte.",
          "Die Gefahr ist alt: Jemand gibt sich als Chef aus. KI nimmt nur das Letzte weg, worauf Beschäftigte sich beim Erkennen verließen.") },
      ],
      note: x(
        "FBI PSA I-120324-PSA (3 December 2024). FBI IC3, 2025 annual report: business email compromise in the table of crime types and the definitions in Appendix B; the AI section on losses to BEC, employment and distress scams. Figures are complaints reported to the FBI, mostly from the United States, not all fraud.",
        "FBI PSA I-120324-PSA (3 dhjetor 2024). FBI IC3, raporti vjetor 2025: komprometimi i emailit të biznesit në tabelën e llojeve të krimit dhe përkufizimet në Shtojcën B; seksioni për AI-në mbi humbjet nga BEC, punësimi dhe mashtrimet e emergjencës. Shifrat janë ankesa të raportuara te FBI, kryesisht nga Shtetet e Bashkuara, jo i gjithë mashtrimi.",
        "FBI PSA I-120324-PSA (3. Dezember 2024). FBI IC3, Jahresbericht 2025: Business E-Mail Compromise in der Tabelle der Deliktarten und die Definitionen in Anhang B; der KI-Abschnitt zu Verlusten durch BEC, Job- und Notlagenbetrug. Die Zahlen sind dem FBI gemeldete Beschwerden, überwiegend aus den USA, nicht aller Betrug."),
      source: ["voiceclone-fbi-psa-2024", "voiceclone-ic3-2025"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Where AI shows up", "Ku shfaqet AI-ja", "Wo KI auftaucht"), x("in the complaints", "në ankesa", "in den Beschwerden")],
      lead: x(
        "In 2025 the FBI flagged complaints whose text mentions artificial intelligence. By losses, investment fraud leads by far, with $632 million. Business email compromise follows, far behind, with $30 million in 135 complaints. The report itself warns that many victims do not notice how far AI was involved.",
        "Në 2025 FBI shënoi ankesat, teksti i të cilave përmend inteligjencën artificiale. Sipas humbjeve, mashtrimi me investime prin me shumë, me 632 mln $. Pas tij, shumë larg, vjen komprometimi i emailit të biznesit, me 30 mln $ në 135 ankesa. Vetë raporti paralajmëron se shumë viktima nuk e vënë re sa ishte përfshirë AI-ja.",
        "2025 markierte das FBI Beschwerden, deren Text künstliche Intelligenz erwähnt. Nach Verlusten führt Anlagebetrug mit großem Abstand, mit 632 Mio. $. Weit dahinter folgt Business E-Mail Compromise mit 30 Mio. $ in 135 Beschwerden. Der Bericht selbst warnt, dass viele Opfer nicht merken, wie weit KI beteiligt war."),
      blocks: [
        { type: "hbars", max: 632, source: ["voiceclone-ic3-2025"],
          label: x("Reported losses in complaints that mention AI, by crime type, $ million, 2025", "Humbjet e raportuara në ankesat që përmendin AI-në, sipas llojit të krimit, mln $, 2025", "Gemeldete Verluste in Beschwerden mit KI-Bezug, nach Deliktart, Mio. $, 2025"),
          items: [
            { k: x("Investment", "Investime", "Anlagebetrug"), v: 632, n: usd("$632m", "632 mln $", "632 Mio. $") },
            { k: x("Business email compromise", "Komprometimi i emailit të biznesit", "Business E-Mail Compromise"), v: 30.3, n: usd("$30.3m", "30,3 mln $", "30,3 Mio. $"), alert: true },
            { k: x("Tech support", "Mbështetje teknike", "Tech-Support-Betrug"), v: 19.5, n: usd("$19.5m", "19,5 mln $", "19,5 Mio. $") },
            { k: x("Romance and confidence", "Romancë dhe besim", "Liebes- und Vertrauensbetrug"), v: 19.0, n: usd("$19.0m", "19,0 mln $", "19,0 Mio. $") },
            { k: x("Employment", "Punësim", "Jobbetrug"), v: 12.6, n: usd("$12.6m", "12,6 mln $", "12,6 Mio. $") },
          ] },
        { type: "p", text: x(
          "The flag counts mentions, not proof. Total investment losses in 2025 were over $8 billion, so the $632 million with an AI mention is a floor. Each complaint is filed under one crime type only.",
          "Shënimi numëron përmendjet, jo provat. Humbjet totale nga investimet në 2025 ishin mbi 8 mld $, ndaj 632 mln $ me përmendje të AI-së janë një dysheme. Çdo ankesë regjistrohet vetëm nën një lloj krimi.",
          "Die Markierung zählt Erwähnungen, keine Beweise. Die gesamten Anlageverluste lagen 2025 bei über 8 Mrd. $, die 632 Mio. $ mit KI-Bezug sind also eine Untergrenze. Jede Beschwerde wird nur einer Deliktart zugeordnet.") },
      ],
      note: x(
        "FBI IC3, 2025 annual report, the table of AI references by crime type and loss, and Appendices B and C: \u201cAI Related\u201d means the complaint contains a reference to AI; statistics are a point-in-time assessment. Total for all crime types with an AI mention: $893 million in 22,364 complaints.",
        "FBI IC3, raporti vjetor 2025, tabela e referencave për AI sipas llojit të krimit dhe humbjes, dhe Shtojcat B dhe C: \u201cAI Related\u201d do të thotë se ankesa përmban një referencë për AI-në; statistikat janë një vlerësim në një moment kohe. Totali për të gjitha llojet e krimit me përmendje të AI-së: 893 mln $ në 22.364 ankesa.",
        "FBI IC3, Jahresbericht 2025, die Tabelle der KI-Bezüge nach Deliktart und Verlust sowie Anhänge B und C: \u201eAI Related\u201c heißt, dass die Beschwerde einen Bezug auf KI enthält; die Statistik ist eine Momentaufnahme. Summe aller Deliktarten mit KI-Bezug: 893 Mio. $ in 22.364 Beschwerden."),
      source: ["voiceclone-ic3-2025"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("A rule that does not", "Një rregull që nuk", "Eine Regel, die nicht"), x("need a good ear", "ka nevojë për vesh të mirë", "auf das Gehör setzt")],
      lead: x(
        "The FBI's advice to the public fits a business too: hang up, look up the contact yourself and call the number directly; agree on a secret word. Put into a payment process, these become steps that work whether or not anyone hears the fake.",
        "Këshilla e FBI-së për publikun i shkon edhe një biznesi: mbyll telefonin, kërko vetë kontaktin dhe telefono drejtpërdrejt numrin; bini dakord për një fjalë të fshehtë. Të futura në procesin e pagesave, këto bëhen hapa që funksionojnë, qoftë kur dikush e dëgjon falsifikimin, qoftë kur jo.",
        "Der Rat des FBI an die Öffentlichkeit passt auch für ein Unternehmen: auflegen, den Kontakt selbst heraussuchen und die Nummer direkt anrufen; ein geheimes Wort vereinbaren. In den Zahlungsablauf eingebaut, werden daraus Schritte, die wirken, ob jemand die Fälschung hört oder nicht."),
      blocks: [
        { type: "steps", items: [
          { h: x("No money on a voice alone", "Asnjë para vetëm mbi një zë", "Kein Geld allein auf eine Stimme"), p: x("A call, voice message or video call never changes bank details or releases a payment by itself.", "Një telefonatë, mesazh zanor ose video-thirrje nuk ndryshon kurrë vetë të dhënat bankare dhe nuk liron një pagesë.", "Ein Anruf, eine Sprachnachricht oder ein Videoanruf ändert nie selbst Bankdaten und gibt keine Zahlung frei.") },
          { h: x("Hang up and call back", "Mbyll dhe rithirr", "Auflegen und zurückrufen"), p: x("Call a number already on file, not the one that called or the one in the message.", "Telefono një numër që e ke tashmë në regjistër, jo atë që të thirri ose atë në mesazh.", "Eine hinterlegte Nummer anrufen, nicht die, die angerufen hat, und nicht die aus der Nachricht.") },
          { h: x("A second person", "Një person i dytë", "Eine zweite Person"), p: x("Urgent or unusual transfers need a second approver, who also checks the call-back.", "Transfertat urgente ose të pazakonta duan një miratues të dytë, që kontrollon edhe rithirrjen.", "Dringende oder ungewöhnliche Überweisungen brauchen eine zweite Freigabe, die auch den Rückruf prüft.") },
          { h: x("Ask, don't listen", "Pyet, mos dëgjo", "Fragen statt hinhören"), p: x("A code word agreed in person, or open questions only the real person can answer.", "Një fjalë kodi e rënë dakord ballë për ballë, ose pyetje të hapura që vetëm personi i vërtetë i di.", "Ein persönlich vereinbartes Codewort oder offene Fragen, die nur die echte Person beantworten kann.") },
          { h: x("Report at once", "Raporto menjëherë", "Sofort melden"), p: x("If money has gone, call the bank and ask for a recall the same hour.", "Nëse paratë kanë ikur, telefono bankën dhe kërko kthimin brenda së njëjtës orë.", "Ist Geld abgeflossen, sofort die Bank anrufen und einen Rückruf der Zahlung verlangen.") },
        ] },
      ],
      note: x(
        "FBI PSA I-120324-PSA (2024), the list of tips; FBI IC3 (2025), the Recovery Asset Team section: \u201cIf you discover a fraudulent transfer, time is of the essence.\u201d The five steps are the editors' reading for a business; the FBI's tips are addressed to the public.",
        "FBI PSA I-120324-PSA (2024), lista e këshillave; FBI IC3 (2025), seksioni i Recovery Asset Team: \u201cIf you discover a fraudulent transfer, time is of the essence.\u201d Pesë hapat janë leximi i redaksisë për një biznes; këshillat e FBI-së i drejtohen publikut.",
        "FBI PSA I-120324-PSA (2024), die Liste der Tipps; FBI IC3 (2025), der Abschnitt zum Recovery Asset Team: \u201eIf you discover a fraudulent transfer, time is of the essence.\u201c Die fünf Schritte sind die Lesart der Redaktion für ein Unternehmen; die Tipps des FBI richten sich an die Öffentlichkeit."),
      source: ["voiceclone-fbi-psa-2024", "voiceclone-ic3-2025"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The ear", "Veshi", "Das Ohr"), x("is not a control", "nuk është kontroll", "ist keine Kontrolle")],
      lead: x(
        "In one online study, 529 people listened to clips in English or Mandarin and said whether each was real or fake. They knew fakes were in the mix. In another, 604 people heard voices of 220 speakers and their clones. In both studies, people did better than chance, and far worse than a payment control needs.",
        "Në një studim në internet, 529 njerëz dëgjuan klipe në anglisht ose mandarinisht dhe thanë nëse secili ishte i vërtetë apo i rremë. E dinin që mes tyre kishte falsifikime. Në një tjetër, 604 njerëz dëgjuan zërat e 220 folësve dhe klonet e tyre. Në të dyja studimet, njerëzit bënë më mirë se rastësia, dhe shumë më keq nga sa i duhet një kontrolli pagesash.",
        "In einer Online-Studie hörten 529 Personen Clips auf Englisch oder Mandarin und sagten jeweils, ob er echt oder gefälscht war. Sie wussten, dass Fälschungen dabei waren. In einer anderen hörten 604 Personen Stimmen von 220 Sprechern und deren Klone. In beiden Studien lagen die Menschen über dem Zufall und weit unter dem, was eine Zahlungskontrolle braucht."),
      blocks: [
        { type: "hbars", max: 100, source: ["voiceclone-mai-2023", "voiceclone-barrington-2025"],
          label: x("Share of clips judged correctly, %, two experiments", "Pjesa e klipeve të gjykuara saktë, %, dy eksperimente", "Anteil richtig beurteilter Clips, %, zwei Experimente"),
          items: [
            { k: x("Fakes found, one clip (2023)", "Falsifikime të gjetura, një klip (2023)", "Fälschung erkannt, ein Clip (2023)"), v: 73.0, n: dpc("73.0") },
            { k: x("Real clips accepted (2023)", "Klipe të vërteta të pranuara (2023)", "Echte Clips erkannt (2023)"), v: 67.8, n: dpc("67.8") },
            { k: x("Fake picked from a pair (2023)", "Falsifikimi i zgjedhur nga një çift (2023)", "Fälschung im Paar erkannt (2023)"), v: 85.6, n: dpc("85.6") },
            { k: x("Clones called AI (2025)", "Klone të quajtur AI (2025)", "Klone als KI erkannt (2025)"), v: 60.8, n: dpc("60.8"), alert: true },
            { k: x("Real voices called real (2025)", "Zëra të vërtetë të quajtur të vërtetë (2025)", "Echte Stimmen als echt erkannt (2025)"), v: 67.4, n: dpc("67.4") },
          ] },
        { type: "p", text: x(
          "Hearing five example fakes first raised the score by only 3.8 points. Replaying the clip or taking longer did not help. In the 2025 study, longer and unscripted speech was judged better, and the authors suggest keeping the caller in a longer conversation with open questions.",
          "Dëgjimi paraprak i pesë falsifikimeve si shembull e ngriti rezultatin vetëm me 3,8 pikë. Riluajtja e klipit ose më shumë kohë nuk ndihmuan. Në studimin e 2025-s, të folurit më i gjatë dhe jo i lexuar gjykohej më mirë, dhe autorët sugjerojnë ta mbash telefonuesin në një bisedë më të gjatë me pyetje të hapura.",
          "Fünf Beispielfälschungen vorab hoben das Ergebnis nur um 3,8 Punkte. Nochmals abspielen oder mehr Zeit half nicht. In der Studie von 2025 wurde längere, frei gesprochene Rede besser beurteilt, und die Autoren raten, den Anrufer mit offenen Fragen in ein längeres Gespräch zu verwickeln.") },
      ],
      note: x(
        "Mai et al. (2023): 529 participants; per-clip and pair tasks; the 2023 rows are the shares of clips judged correctly. Barrington et al. (2025): 300 participants rated naturalness; in the identity task, 304 others judged a clone the same person as the real speaker in a median of 83.3% of pairs. Both used older or common voice tools and listeners warned of fakes; real calls give no warning. One of the 2025 authors co-founded a detection company.",
        "Mai et al. (2023): 529 pjesëmarrës; detyra me një klip dhe me çift; rreshtat e 2023-s janë pjesët e klipeve të gjykuara saktë. Barrington et al. (2025): 300 pjesëmarrës vlerësuan natyrshmërinë; në detyrën e identitetit, 304 të tjerë e gjykuan klonin si të njëjtin person me folësin e vërtetë në një mediane prej 83,3% të çifteve. Të dyja përdorën mjete zëri më të vjetra ose të zakonshme dhe dëgjues të paralajmëruar; thirrjet e vërteta nuk paralajmërojnë. Një nga autorët e 2025-s është bashkëthemelues i një kompanie zbulimi.",
        "Mai et al. (2023): 529 Teilnehmende; Einzelclip- und Paaraufgabe; die Zeilen von 2023 sind die Anteile richtig beurteilter Clips. Barrington et al. (2025): 300 Teilnehmende bewerteten die Natürlichkeit; in der Identitätsaufgabe hielten 304 andere einen Klon im Median in 83,3 % der Paare für dieselbe Person. Beide nutzten ältere oder gängige Stimmwerkzeuge und vorgewarnte Hörende; echte Anrufe warnen nicht vor. Ein Autor von 2025 hat eine Firma für Erkennung mitgegründet."),
      source: ["voiceclone-mai-2023", "voiceclone-barrington-2025"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Test the rule,", "Provo rregullin,", "Die Regel prüfen,"), x("not the people", "jo njerëzit", "nicht die Menschen")],
      lead: x(
        "A control that has never been tested is a hope. The question is not whether staff can hear a clone; the research says they mostly cannot. The question is whether the call-back and the second approval happen every time, under time pressure, when the request sounds right.",
        "Një kontroll që nuk është provuar kurrë është një shpresë. Pyetja nuk është nëse punonjësit e dëgjojnë klonin; kërkimi thotë se kryesisht nuk e dëgjojnë. Pyetja është nëse rithirrja dhe miratimi i dytë ndodhin çdo herë, nën presion kohe, kur kërkesa tingëllon e saktë.",
        "Eine Kontrolle, die nie geprüft wurde, ist eine Hoffnung. Die Frage ist nicht, ob Beschäftigte einen Klon hören; die Forschung sagt, meist nicht. Die Frage ist, ob Rückruf und zweite Freigabe jedes Mal stattfinden, unter Zeitdruck, wenn die Anfrage stimmig klingt."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Share of changes called back", "Pjesa e ndryshimeve me rithirrje", "Anteil der Änderungen mit Rückruf"), p: x("bank-detail changes and urgent payments with a logged call-back to a number on file", "ndryshime të të dhënave bankare dhe pagesa urgjente me rithirrje të regjistruar në një numër në regjistër", "Bankdatenänderungen und Eilzahlungen mit protokolliertem Rückruf an eine hinterlegte Nummer") },
          { h: x("Announced test", "Prova e njoftuar", "Angekündigter Test"), p: x("management agrees a fake urgent request; did the process stop it?", "drejtimi bie dakord për një kërkesë urgjente të rreme; a e ndali procesi?", "die Leitung vereinbart eine falsche Eilanfrage; hat der Ablauf sie gestoppt?") },
          { h: x("Time to the bank", "Koha deri te banka", "Zeit bis zur Bank"), p: x("minutes from noticing a wrong transfer to the recall request", "minutat nga vënia re e një transferte të gabuar deri te kërkesa për kthim", "Minuten vom Bemerken einer falschen Überweisung bis zur Rückrufanfrage") },
          { h: x("Exceptions", "Përjashtimet", "Ausnahmen"), p: x("each payment made without the call-back, with who allowed it and why", "çdo pagesë e bërë pa rithirrje, me atë që e lejoi dhe pse", "jede Zahlung ohne Rückruf, mit wer sie erlaubt hat und warum") },
        ] },
        { type: "figures", compact: true, items: [
          { n: pc("58"), t: x("of the $1.16 billion that the FBI's recovery team tried to stop in 2025 was frozen", "nga 1,16 mld $ që ekipi i rikuperimit të FBI-së u përpoq të ndalte në 2025 u ngri", "der 1,16 Mrd. $, die das Rückholteam des FBI 2025 zu stoppen versuchte, wurden eingefroren") },
          { n: x("3,900", "3.900", "3.900"), t: x("incidents the team handled in 2025", "raste që trajtoi ekipi në 2025", "Vorfälle, die das Team 2025 bearbeitete") },
        ] },
      ],
      note: x(
        "FBI IC3 (2025), the Recovery Asset Team and Financial Fraud Kill Chain section: 3,900 incidents, $1,163,919,846 in attempted theft, $679,013,183 frozen, a 58% success rate. The four measures are the editors' proposal; the test should be announced to management and staff representatives, never sprung as a trap.",
        "FBI IC3 (2025), seksioni i Recovery Asset Team dhe Financial Fraud Kill Chain: 3.900 raste, 1.163.919.846 $ vjedhje e tentuar, 679.013.183 $ të ngrira, një shkallë suksesi 58%. Katër matjet janë propozim i redaksisë; prova duhet njoftuar te drejtimi dhe përfaqësuesit e punonjësve, jo të ngrihet si kurth.",
        "FBI IC3 (2025), der Abschnitt zu Recovery Asset Team und Financial Fraud Kill Chain: 3.900 Vorfälle, 1.163.919.846 $ versuchter Diebstahl, 679.013.183 $ eingefroren, eine Erfolgsquote von 58 %. Die vier Messgrößen sind ein Vorschlag der Redaktion; der Test sollte mit Leitung und Betriebsrat abgestimmt sein, nie als Falle gestellt werden."),
      source: ["voiceclone-ic3-2025"],
    },
    {
      id: "tool", tool: "/tools/poka-yoke/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The call-back rule", "Rregulli i rithirrjes", "Die Rückrufregel"), x("as an error-proof step", "si hap kundër gabimit", "als fehlersicherer Schritt")],
      lead: x(
        "Poka-Yoke Register lists error-proofing devices with their method, function and level, and when each was last verified. A motion-step device lets the next step open only when the one before is done; verifying means feeding it the error it should catch and seeing it react. A device that fails is treated as no protection.",
        "Poka-Yoke Register rendit pajisjet kundër gabimit me metodën, funksionin dhe nivelin e tyre, dhe kur u verifikua secila për herë të fundit. Një pajisje me hapa e hap hapin tjetër vetëm kur i mëparshmi është kryer; verifikimi do të thotë t'i japësh gabimin që duhet të kapë dhe të shohësh si reagon. Një pajisje që dështon trajtohet si mungesë mbrojtjeje.",
        "Poka-Yoke Register führt fehlersichere Vorrichtungen mit Methode, Funktion und Ebene, und wann jede zuletzt verifiziert wurde. Eine Schrittfolge-Vorrichtung öffnet den nächsten Schritt erst, wenn der vorige erledigt ist; verifizieren heißt, ihr den Fehler zu geben, den sie fangen soll, und zu sehen, ob sie reagiert. Eine versagende Vorrichtung gilt als kein Schutz."),
      blocks: [
        { type: "form", items: [
          { h: x("Process step", "Hapi i procesit", "Prozessschritt"), hint: x("change of supplier bank details; payment outside the run", "ndryshimi i të dhënave bankare të furnitorit; pagesë jashtë ciklit", "Änderung der Lieferanten-Bankdaten; Zahlung außerhalb des Laufs") },
          { h: x("Error to stop", "Gabimi që ndalohet", "Zu verhindernder Fehler"), hint: x("money moved on a call, voice message or video call alone", "para të lëvizura vetëm mbi një telefonatë, mesazh zanor ose video-thirrje", "Geld bewegt allein auf Anruf, Sprachnachricht oder Videoanruf") },
          { h: x("Device", "Pajisja", "Vorrichtung"), hint: x("motion-step, control: release only after the logged call-back and second approval", "me hapa, kontroll: lirimi vetëm pas rithirrjes së regjistruar dhe miratimit të dytë", "Schrittfolge, Kontrolle: Freigabe erst nach protokolliertem Rückruf und zweiter Freigabe") },
          { h: x("Verification", "Verifikimi", "Verifizierung"), hint: x("monthly: enter a test change without a call-back; does the system block it?", "mujore: fut një ndryshim prove pa rithirrje; a e bllokon sistemi?", "monatlich: eine Teständerung ohne Rückruf eingeben; blockiert das System?") },
          { h: x("If it fails", "Nëse dështon", "Wenn sie versagt"), hint: x("hold all changes and check each one by hand until it is fixed", "mbaj të gjitha ndryshimet dhe kontrollo çdonjërin me dorë derisa të rregullohet", "alle Änderungen anhalten und jede von Hand prüfen, bis es behoben ist") },
          { h: x("Owner", "Përgjegjësi", "Verantwortlich"), hint: x("head of accounts; also who keeps the list of numbers on file", "drejtuesi i financës; edhe kush e mban listën e numrave në regjistër", "Leitung Buchhaltung; auch wer die hinterlegten Nummern pflegt") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, drawn from FBI PSA I-120324-PSA (2024) and the 2025 IC3 report; it has not been tested. Poka-Yoke Register stores what is entered and holds no fraud data. It is not legal or banking advice.",
        "Formulari është propozim i redaksisë, i nxjerrë nga FBI PSA I-120324-PSA (2024) dhe raporti IC3 i 2025-s; nuk është provuar. Poka-Yoke Register ruan atë që futet dhe nuk mban të dhëna për mashtrime. Nuk është këshillë ligjore ose bankare.",
        "Das Formular ist ein Vorschlag der Redaktion, abgeleitet aus FBI PSA I-120324-PSA (2024) und dem IC3-Bericht 2025; es ist nicht geprüft. Poka-Yoke Register speichert, was eingegeben wird, und enthält keine Betrugsdaten. Es ist keine Rechts- oder Bankberatung."),
      source: ["voiceclone-fbi-psa-2024", "voiceclone-ic3-2025"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
