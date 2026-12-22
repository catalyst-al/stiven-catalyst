// Management Review, No. 187: The manager's mood is catching: how a mood passes from face and voice to a group, what a
// leader's mood did to 21 teams with a puzzle, why recovering before the next contact breaks the chain, and why the
// cheerful boss is rated better without always being more useful. Block: Role. Facts and their sources:
// docs/revista/management-review-nr-187.md. Read in full: Barsade (2002), Administrative Science Quarterly; Volmer (2012),
// Administrative Sciences; Visser et al. (2013), The Leadership Quarterly; Liu et al. (2017), Academy of Management Journal
// (accepted manuscript); Fu et al. (2022), Scientific Reports; Boukarras et al. (2024), Frontiers in Integrative
// Neuroscience. Not used: Sy, Côté and Saavedra (2005), Johnson (2009) and the meta-analysis of Clarkson et al. (2020), which
// did not open in full; Kramer et al. (2014), which carries an editorial expression of concern. Emotional intelligence is in
// No. 31, the boss and health in No. 131, bad news in No. 171, the absent manager in No. 177.
import { x } from "../common.js";

const dec = (value, digits = 2) => { const en = value.toFixed(digits); const c = en.replace(".", ","); return x(en, c, c); };

export default {
  number: 187,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The manager's mood", "Humori i menaxherit", "Die Laune der Führung"), x("is catching", "ngjitet", "steckt an")],
  sub: x(
    "How a mood passes to a group without a word about it, what a leader's mood went with in 21 teams, why the gap between two conversations matters, and why being cheerful is not the task.",
    "Si kalon një humor te grupi pa u thënë asnjë fjalë për të, çfarë solli humori i drejtuesit në 21 ekipe, pse ka rëndësi hapësira mes dy bisedave, dhe pse detyra nuk është të jesh i gëzuar.",
    "Wie eine Stimmung ohne ein Wort auf eine Gruppe übergeht, was die Laune der Leitung in 21 Teams bewirkte, warum die Lücke zwischen zwei Gesprächen zählt und warum Fröhlichkeit nicht die Aufgabe ist."),
  seo: x(
    "Emotional contagion at work: how a manager's mood spreads, what experiments found, why to recover before the next contact, and a card for the routine.",
    "Humori ngjitet në punë: si përhapet humori i menaxherit, çfarë gjetën eksperimentet, pse të rimerresh para kontaktit tjetër, dhe një kartë.",
    "Stimmung steckt an: wie sich die Laune der Führung überträgt, was Experimente zeigen, warum Erholung vor dem nächsten Kontakt hilft, und eine Karte."),
  feature: x(
    "The manager comes out of a hard call and walks straight into the huddle. The plan is the same as yesterday, the words are the same, and yet the room is quieter. Experiments have shown for more than twenty years that moods pass from one person to a group through face, voice and posture, often without anyone noticing. Issue 187 shows how strong the effect is and how weak, what breaks the chain, why the cheerful boss is not always the most useful one, and how to put a few minutes between one conversation and the next.",
    "Menaxheri del nga një telefonatë e vështirë dhe hyn drejt e në takimin e ekipit. Plani është si dje, fjalët janë të njëjtat, e megjithatë dhoma është më e heshtur. Prej më shumë se njëzet vjetësh eksperimentet tregojnë se humori kalon nga një njeri te grupi përmes fytyrës, zërit dhe qëndrimit, shpesh pa e vënë re askush. Numri 187 tregon sa i fortë dhe sa i dobët është ndikimi, çfarë e këput zinxhirin, pse shefi i gëzuar nuk është gjithmonë më i dobishmi, dhe si të vihen pak minuta mes një bisede dhe tjetrës.",
    "Die Führungskraft kommt aus einem schwierigen Telefonat und geht direkt in die Teambesprechung. Der Plan ist wie gestern, die Worte sind dieselben, und doch ist der Raum stiller. Seit mehr als zwanzig Jahren zeigen Experimente, dass Stimmungen über Gesicht, Stimme und Haltung auf eine Gruppe übergehen, oft unbemerkt. Ausgabe 187 zeigt, wie stark und wie schwach die Wirkung ist, was die Kette unterbricht, warum die fröhliche Führungskraft nicht immer die nützlichste ist und wie ein paar Minuten zwischen zwei Gespräche passen."),
  figure: { n: dec(70.5, 1), by: "Volmer (2012)", t: x(
    "Puzzle pieces placed in ten minutes by student teams whose leader had been put in a good mood. With a leader in a bad mood: 54.",
    "Copa të një puzzle-i të vendosura në dhjetë minuta nga ekipe studentësh me drejtues të vënë në humor të mirë. Me drejtues në humor të keq: 54.",
    "Puzzleteile, die Studierendenteams in zehn Minuten legten, wenn ihre Leitung in gute Stimmung versetzt war. Bei schlechter Stimmung: 54.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The same words, another face", "Të njëjtat fjalë, tjetër fytyrë", "Dieselben Worte, ein anderes Gesicht") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Cheerful is not the task", "Detyra nuk është gëzimi", "Fröhlich sein ist nicht die Aufgabe") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("Five minutes in the routine", "Pesë minuta në rutinë", "Fünf Minuten in der Routine") },
  ],
  sources: ["mood-barsade-2002", "mood-volmer-2012", "mood-fu-2022", "mood-visser-2013", "mood-liu-2017", "mood-boukarras-2024"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A manager's words are prepared; the face is not. People who depend on someone watch that person closely, and they read the tone before the content. This issue is not a call to smile. It asks what travels from one person to the next, how much of it, and what a person with a team can do about it on an ordinary day.",
        "Fjalët e menaxherit përgatiten; fytyra jo. Kush varet nga dikush, e vëzhgon me kujdes, dhe e lexon tonin para përmbajtjes. Ky numër nuk është thirrje për të buzëqeshur. Ai pyet çfarë kalon nga një njeri te tjetri, sa prej saj, dhe çfarë mund të bëjë në një ditë të zakonshme dikush që ka një ekip.",
        "Die Worte einer Führungskraft sind vorbereitet, das Gesicht ist es nicht. Wer von jemandem abhängt, beobachtet genau und liest den Ton vor dem Inhalt. Diese Ausgabe ist kein Aufruf zum Lächeln. Sie fragt, was von einem Menschen zum nächsten wandert, wie viel davon, und was jemand mit einem Team an einem gewöhnlichen Tag tun kann."),
      body: x(
        "In experiments a mood moves to a group without being mentioned. In daily life most contacts change nothing, but the few that do can run on to the next person. Recovering before the next contact went with less spread. A good mood is no recipe for every task, and a bad one need not be hidden. It needs a pause or a sentence.",
        "Në eksperimente humori kalon te grupi pa u përmendur. Në jetën e përditshme shumica e kontakteve nuk ndryshojnë asgjë, por të paktat që ndryshojnë mund të vazhdojnë te tjetri. Kur njeriu u rimor para kontaktit tjetër, përhapja ishte më e vogël. Humori i mirë nuk është recetë për çdo detyrë, dhe i keqi nuk duhet fshehur. I duhet një pauzë ose një fjali.",
        "In Experimenten geht eine Stimmung auf die Gruppe über, ohne dass sie erwähnt wird. Im Alltag ändern die meisten Kontakte nichts, doch die wenigen anderen können beim Nächsten weiterwirken. Wer sich vorher erholte, gab weniger weiter. Gute Laune ist kein Rezept für jede Aufgabe, und schlechte muss man nicht verstecken. Sie braucht eine Pause oder einen Satz."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The same words,", "Të njëjtat fjalë,", "Dieselben Worte,"), x("another face", "tjetër fytyrë", "ein anderes Gesicht")],
      lead: x(
        "Ninety-four business students in 29 groups had to divide a bonus fund. In each group sat an actor, a drama student playing a colleague. His opening speech was the same every time. Only the face, the voice and the posture changed: warm or irritable, lively or flat. Nobody led the group, and nobody spoke about moods.",
        "Nëntëdhjetë e katër studentë biznesi në 29 grupe duhej të ndanin një fond shpërblimesh. Në çdo grup rrinte një aktor, një student drame që luante një koleg. Fjala e tij hyrëse ishte çdo herë e njëjta. Ndryshonin vetëm fytyra, zëri dhe qëndrimi: i ngrohtë ose i nervozuar, i gjallë ose i fikur. Askush nuk e drejtonte grupin, dhe askush nuk foli për humorin.",
        "94 Studierende der Betriebswirtschaft sollten in 29 Gruppen einen Bonustopf aufteilen. In jeder Gruppe saß ein Schauspieler, ein Schauspielstudent in der Rolle eines Kollegen. Seine Eingangsrede war immer dieselbe. Nur Gesicht, Stimme und Haltung wechselten: freundlich oder gereizt, lebhaft oder matt. Niemand leitete die Gruppe, niemand sprach über Stimmungen."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec(2.75), t: x("mood of the group on video with the pleasant actor (scale 1 to 5)", "humori i grupit në video me aktorin e këndshëm (shkalla 1 deri 5)", "Stimmung der Gruppe im Video beim freundlichen Schauspieler (Skala 1 bis 5)") },
          { n: dec(2.33), t: x("with the unpleasant one, who used the same words", "me aktorin e pakëndshëm, që përdori të njëjtat fjalë", "beim unfreundlichen, der dieselben Worte benutzte") },
        ] },
        { type: "p", text: x(
          "Good mood spread as strongly as bad. Where the group's mood rose, there was more cooperation and less conflict. The sender need not be the boss, either: a review of 2024 suggests that it may be whoever shows the strongest emotion, not whoever holds the most power.",
          "Humori i mirë u përhap po aq fort sa i keqi. Aty ku humori i grupit u ngrit, pati më shumë bashkëpunim dhe më pak konflikt. As dërguesi nuk është domosdo shefi: një përmbledhje e vitit 2024 sugjeron se mund të jetë ai që shfaq emocionin më të fortë, jo ai që ka më shumë pushtet.",
          "Gute Stimmung breitete sich so stark aus wie schlechte. Wo die Stimmung der Gruppe stieg, gab es mehr Zusammenarbeit und weniger Konflikt. Der Sender muss auch nicht der Chef sein: Eine Übersicht von 2024 legt nahe, dass es die Person mit dem stärksten Gefühl sein kann, nicht die mit der meisten Macht.") },
        { type: "callout", reading: true, text: x(
          "The plan can be right and the sentence can be right. The team still hears how you say it.",
          "Plani mund të jetë i saktë dhe fjalia mund të jetë e saktë. Ekipi prapë dëgjon si e thua.",
          "Der Plan kann stimmen und der Satz auch. Das Team hört trotzdem, wie Sie ihn sagen.") },
      ],
      note: x(
        "Barsade (2002): the mood figures are averages rated from video by outside observers; a laboratory study of short-lived student groups. Boukarras et al. (2024) is a review; the biology of contagion from leaders to staff, it says, remains unexplored. Emotional intelligence is in No. 31.",
        "Barsade (2002): shifrat e humorit janë mesatare të vlerësuara nga video prej vëzhguesish të jashtëm; studim laboratori me grupe studentësh për pak kohë. Boukarras et al. (2024) është përmbledhje; biologjia e ngjitjes nga drejtuesi te punonjësit, thotë ajo, mbetet e paeksploruar. Inteligjenca emocionale është te Nr. 31.",
        "Barsade (2002): Die Werte sind Mittelwerte, von Außenstehenden nach Video bewertet; eine Laborstudie mit kurzlebigen Studierendengruppen. Boukarras et al. (2024) ist eine Übersicht; die Biologie der Ansteckung von Führung zu Team ist danach unerforscht. Emotionale Intelligenz steht in Nr. 31."),
      source: ["mood-barsade-2002", "mood-boukarras-2024"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Twenty-one teams", "Njëzet e një ekipe", "21 Teams"), x("and one puzzle", "dhe një puzzle", "und ein Puzzle")],
      lead: x(
        "At a German university, 63 students formed 21 teams of three. The leader of each team first listened to about six and a half minutes of music through headphones: the “Ode to Joy” or a dark piece by Prokofiev. Then the team put together a landscape of 300 pieces for ten minutes. The others were not told about the leader's mood.",
        "Në një universitet gjerman, 63 studentë formuan 21 ekipe me nga tre veta. Drejtuesi i çdo ekipi dëgjoi së pari rreth gjashtë minuta e gjysmë muzikë me kufje: „Odën e gëzimit“ ose një pjesë të zymtë të Prokofievit. Pastaj ekipi mblodhi për dhjetë minuta një peizazh me 300 copa. Të tjerëve nuk iu tha për humorin e tij.",
        "An einer deutschen Universität bildeten 63 Studierende 21 Dreierteams. Die Leitung jedes Teams hörte zuerst rund sechseinhalb Minuten Musik über Kopfhörer: die „Ode an die Freude“ oder ein düsteres Stück von Prokofjew. Dann legte das Team zehn Minuten lang ein Landschaftspuzzle mit 300 Teilen. Die anderen erfuhren nichts von der Stimmung."),
      blocks: [
        { type: "hbars", max: 100, source: ["mood-volmer-2012"],
          label: x("Puzzle pieces placed in ten minutes, average per team (21 teams, 2012)", "Copa puzzle-i të vendosura në dhjetë minuta, mesatarja për ekip (21 ekipe, 2012)", "Gelegte Puzzleteile in zehn Minuten, Durchschnitt je Team (21 Teams, 2012)"),
          items: [
            { k: x("Leader in a good mood", "Drejtuesi në humor të mirë", "Leitung in guter Stimmung"), v: 70.5, n: dec(70.5, 1) },
            { k: x("Leader in a bad mood", "Drejtuesi në humor të keq", "Leitung in schlechter Stimmung"), v: 54, n: dec(54, 1), alert: true },
          ] },
        { type: "p", text: x(
          "The mood of the teams moved too: 4.07 against 3.55 on a scale of 1 to 5. They also believed more in what they could do together. Yet the team's mood did not explain the extra pieces. Something else may have carried them, for example how the leader gave instructions. The study cannot say.",
          "Lëvizi edhe humori i ekipeve: 4,07 kundrejt 3,55 në një shkallë nga 1 deri 5. Ato besuan më shumë edhe te ajo që mund të bënin bashkë. Megjithatë humori i ekipit nuk i shpjegoi copat më shumë. Mund t'i ketë sjellë diçka tjetër, për shembull mënyra si drejtuesi dha udhëzimet. Studimi nuk e thotë dot.",
          "Auch die Stimmung der Teams bewegte sich: 4,07 gegenüber 3,55 auf einer Skala von 1 bis 5. Sie trauten sich gemeinsam auch mehr zu. Doch die Stimmung des Teams erklärte die zusätzlichen Teile nicht. Etwas anderes kann dahinterstecken, etwa die Art der Anweisungen. Das kann die Studie nicht sagen.") },
        { type: "callout", reading: true, text: x(
          "Six minutes of music were enough to move a team. The call before your huddle probably lasts longer.",
          "Gjashtë minuta muzikë mjaftuan për të lëvizur një ekip. Telefonata para takimit tënd ndoshta zgjat më shumë.",
          "Gut sechs Minuten Musik genügten, um ein Team zu bewegen. Das Telefonat vor Ihrer Besprechung dauert wohl länger.") },
      ],
      note: x(
        "Volmer (2012): averages of 21 teams; the teams differ a lot (standard deviations 17 and 12 pieces). Students, one simple task, ten minutes. For analytical tasks, the author expects a leader's bad mood could even help. The instructions are the editors' guess, not a finding.",
        "Volmer (2012): mesatare të 21 ekipeve; ekipet ndryshojnë shumë mes tyre (shmangie standarde 17 dhe 12 copa). Studentë, një detyrë e thjeshtë, dhjetë minuta. Për detyra analitike, autorja pret që humori i keq i drejtuesit mund edhe të ndihmojë. Udhëzimet janë hamendje e redaksisë, jo gjetje.",
        "Volmer (2012): Durchschnitte von 21 Teams, die stark streuen (Standardabweichung 17 und 12 Teile). Studierende, eine einfache Aufgabe, zehn Minuten. Bei analytischen Aufgaben könnte schlechte Laune der Leitung nach Ansicht der Autorin sogar helfen. Die Anweisungen sind eine Vermutung der Redaktion."),
      source: ["mood-volmer-2012"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("The chain", "Zinxhiri", "Die Kette"), x("and the gap in it", "dhe hapësira në të", "und ihre Lücke")],
      lead: x(
        "In Taiwan, 113 people kept a diary of their contacts, with their mood before and after each one. Researchers followed chains: B meets C, then B meets A. If B had come out of the first contact in a better mood, the odds that A felt better after the second were 1.84 times as high. For bad moods the pattern was similar but not certain.",
        "Në Tajvan, 113 veta mbajtën ditar për kontaktet e tyre, me humorin para dhe pas secilit. Studiuesit ndoqën zinxhirë: B takon C-në, pastaj B takon A-në. Kur B kishte dalë nga kontakti i parë me humor më të mirë, gjasat që A të ndihej më mirë pas të dytit ishin 1,84 herë aq të larta. Për humorin e keq modeli ishte i ngjashëm, por jo i sigurt.",
        "In Taiwan führten 113 Menschen Tagebuch über ihre Kontakte, mit ihrer Stimmung davor und danach. Verfolgt wurden Ketten: B trifft C, dann trifft B A. War B besser gelaunt aus dem ersten Kontakt gekommen, waren die Chancen, dass A sich nach dem zweiten besser fühlte, 1,84-mal so hoch. Bei schlechter Laune war das Muster ähnlich, aber nicht gesichert."),
      blocks: [
        { type: "steps", items: [
          { h: x("Catch", "Merr", "Aufnehmen"), p: x("A call, a complaint, a meeting leaves you tense.", "Një telefonatë, ankesë a mbledhje të lë të tensionuar.", "Ein Anruf, eine Beschwerde, eine Sitzung macht angespannt.") },
          { h: x("Carry", "Mbart", "Mitnehmen"), p: x("You take it down the corridor, often without noticing.", "E merr me vete në korridor, shpesh pa e vënë re.", "Sie tragen es über den Flur, oft unbemerkt.") },
          { h: x("Recover", "Rimerru", "Erholen"), p: x("Mood better before the next contact: the odds that the other feels worse were about half (0.54).", "Humori më i mirë para kontaktit tjetër: gjasat që tjetri të ndihet më keq ishin rreth sa gjysma (0,54).", "Stimmung vor dem nächsten Kontakt besser: Die Chancen, dass es dem anderen schlechter geht, waren rund halbiert (0,54).") },
          { h: x("Meet", "Tako", "Begegnen"), p: x("Only now the next person.", "Vetëm tani njeriu tjetër.", "Erst jetzt der nächste Mensch.") },
        ] },
        { type: "p", text: x(
          "The scale matters. Of 28,030 contacts, 3.9% left the person in a better mood and 1.3% in a worse one. Most conversations change nothing. The few that do are the ones worth a pause.",
          "Përmasa ka rëndësi. Nga 28.030 kontakte, 3,9% e lanë njeriun në humor më të mirë dhe 1,3% në më të keq. Shumica e bisedave nuk ndryshojnë asgjë. Të paktat që ndryshojnë janë ato që meritojnë një pauzë.",
          "Die Größenordnung zählt. Von 28.030 Kontakten hinterließen 3,9 % eine bessere und 1,3 % eine schlechtere Stimmung. Die meisten Gespräche ändern nichts. Die wenigen anderen sind eine Pause wert.") },
        { type: "callout", reading: true, text: x(
          "You cannot choose the first call. You can choose what comes between it and the next person.",
          "Telefonatën e parë nuk e zgjedh dot. Zgjedh çfarë vjen mes saj dhe njeriut tjetër.",
          "Den ersten Anruf können Sie nicht wählen. Was zwischen ihm und dem nächsten Menschen liegt, schon.") },
      ],
      note: x(
        "Fu et al. (2022): volunteers, mostly women and well educated; private and work contacts together, up to two days between them; part of the mood data was estimated. The link is statistical and not proof of cause. The bad-mood figure (1.85) has p = 0.062. The four steps are the editors' reading.",
        "Fu et al. (2022): vullnetarë, kryesisht gra dhe me arsim të lartë; kontakte private dhe pune bashkë, deri në dy ditë mes tyre; një pjesë e të dhënave për humorin u vlerësua. Lidhja është statistikore dhe jo provë shkaku. Shifra për humorin e keq (1,85) ka p = 0,062. Katër hapat janë lexim i redaksisë.",
        "Fu et al. (2022): Freiwillige, meist Frauen und gut ausgebildet; private und berufliche Kontakte, bis zu zwei Tage dazwischen; ein Teil der Daten wurde geschätzt. Der Zusammenhang ist statistisch, kein Beweis für eine Ursache. Der Wert für schlechte Laune (1,85) hat p = 0,062. Die vier Schritte sind eine Lesart der Redaktion."),
      source: ["mood-fu-2022"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Cheerful is", "Detyra nuk", "Fröhlich sein ist"), x("not the task", "është gëzimi", "nicht die Aufgabe")],
      lead: x(
        "Dutch researchers showed 161 students a leader on video who gave instructions with a happy, a sad or a neutral face. Those who saw the happy one did better on a creative task than on an analytical one. With the sad one it was the other way round, and with the neutral one it made no difference.",
        "Studiues holandezë u treguan 161 studentëve në video një drejtues që jepte udhëzime me fytyrë të gëzuar, të trishtuar ose neutrale. Ata që panë të gëzuarin ia dolën më mirë në një detyrë krijuese sesa në një analitike. Me të trishtuarin ndodhi e kundërta, dhe me neutralin nuk kishte ndryshim.",
        "Niederländische Forschende zeigten 161 Studierenden im Video eine Leitung, die mit fröhlichem, traurigem oder neutralem Gesicht Anweisungen gab. Wer die fröhliche sah, war bei einer kreativen Aufgabe besser als bei einer analytischen. Bei der traurigen war es umgekehrt, bei der neutralen gab es keinen Unterschied."),
      blocks: [
        { type: "hbars", max: 7, source: ["mood-visser-2013"],
          label: x("How effective did the leader seem? Average rating from 1 to 7 (161 students, second experiment)", "Sa i efektshëm u duk drejtuesi? Vlerësimi mesatar nga 1 deri 7 (161 studentë, eksperimenti i dytë)", "Wie wirksam erschien die Leitung? Durchschnittsnote von 1 bis 7 (161 Studierende, zweites Experiment)"),
          items: [
            { k: x("Happy face", "Fytyrë e gëzuar", "Fröhliches Gesicht"), v: 3.09, n: dec(3.09) },
            { k: x("Neutral face", "Fytyrë neutrale", "Neutrales Gesicht"), v: 2.45, n: dec(2.45) },
            { k: x("Sad face", "Fytyrë e trishtuar", "Trauriges Gesicht"), v: 1.33, n: dec(1.33), alert: true },
          ] },
        { type: "p", text: x(
          "The happy leader was rated best all the same. The sad one was seen as ineffective, the authors write, and was in fact more effective when the task was analytical. How a boss is liked and what the work gains are two different measurements.",
          "Megjithatë i gëzuari u vlerësua më lart. I trishtuari u pa si i paefektshëm, shkruajnë autorët, dhe në të vërtetë ishte më i efektshëm kur detyra ishte analitike. Sa pëlqehet shefi dhe çfarë fiton puna janë dy matje të ndryshme.",
          "Trotzdem wurde die fröhliche am besten bewertet. Die traurige galt als unwirksam, schreiben die Autoren, und war bei der analytischen Aufgabe tatsächlich wirksamer. Wie eine Führungskraft ankommt und was die Arbeit gewinnt, sind zwei verschiedene Messungen.") },
        { type: "callout", reading: true, text: x(
          "Do not act a mood. Know which one you are bringing, and whether the task can use it.",
          "Mos luaj një humor. Dije cilin po sjell, dhe nëse i duhet detyrës.",
          "Spielen Sie keine Stimmung vor. Wissen Sie, welche Sie mitbringen und ob die Aufgabe sie brauchen kann.") },
      ],
      note: x(
        "Visser et al. (2013), table 2: averages on a scale of 1 to 7. Male actors, students, a video; the authors themselves urge caution before applying the results in organisations. How to say bad news is in No. 171; what strain under a boss goes with is in No. 131.",
        "Visser et al. (2013), tabela 2: mesatare në një shkallë nga 1 deri 7. Aktorë burra, studentë, një video; vetë autorët kërkojnë kujdes para se rezultatet të zbatohen në organizata. Si thuhet një lajm i keq është te Nr. 171; shefi dhe shëndeti te Nr. 131.",
        "Visser et al. (2013), Tabelle 2: Durchschnitte auf einer Skala von 1 bis 7. Männliche Schauspieler, Studierende, ein Video; die Autoren mahnen selbst zur Vorsicht bei der Übertragung auf Organisationen. Wie man schlechte Nachrichten sagt, steht in Nr. 171, Chef und Gesundheit in Nr. 131."),
      source: ["mood-visser-2013"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Count the gap,", "Numëro hapësirën,", "Die Lücke zählen,"), x("not the smile", "jo buzëqeshjen", "nicht das Lächeln")],
      lead: x(
        "Five IT companies in China, 640 conversations between 36 managers and their staff, each rated by phone soon after. When the manager was in a better mood, so was the employee, and those who felt better also felt safer to speak. That last link showed only where the relationship with the boss was weak.",
        "Pesë kompani IT në Kinë, 640 biseda mes 36 menaxherëve dhe punonjësve të tyre, secila e vlerësuar me telefon pak pas saj. Kur menaxheri ishte në humor më të mirë, ishte edhe punonjësi, dhe kush ndihej më mirë, ndihej edhe më i sigurt të fliste. Kjo lidhje e fundit u pa vetëm aty ku marrëdhënia me shefin ishte e dobët.",
        "Fünf IT-Firmen in China, 640 Gespräche zwischen 36 Führungskräften und ihren Leuten, jedes kurz danach per Handy bewertet. War die Führungskraft besser gelaunt, war es auch das Gegenüber, und wer sich besser fühlte, traute sich eher zu sprechen. Dieser letzte Zusammenhang zeigte sich nur dort, wo das Verhältnis zum Chef schwach war."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Minutes between", "Minuta në mes", "Minuten dazwischen"), p: x("from the end of a hard conversation to the next contact with the team", "nga fundi i një bisede të vështirë deri te kontakti tjetër me ekipin", "vom Ende eines schweren Gesprächs bis zum nächsten Kontakt mit dem Team") },
          { h: x("Said aloud", "E thënë me zë", "Ausgesprochen"), p: x("how often you named the reason: “It is the call, not you”", "sa herë e përmende arsyen: „Është telefonata, jo ju“", "wie oft Sie den Grund nannten: „Es ist das Telefonat, nicht ihr“") },
          { h: x("Questions", "Pyetje", "Fragen"), p: x("asked by the team in the huddle, on good days and on bad ones", "të bëra nga ekipi në takim, në ditë të mira dhe të këqija", "aus dem Team in der Besprechung, an guten und an schlechten Tagen") },
          { h: x("The newest", "Më i riu", "Die Neuesten"), p: x("who knows you least? Watch how much that person says", "kush të njeh më pak? Shiko sa flet ai njeri", "Wer kennt Sie am wenigsten? Achten Sie darauf, wie viel diese Person sagt") },
          { h: x("One answer", "Një përgjigje", "Eine Antwort"), p: x("ask a colleague you trust once a month: how did I come across?", "pyet një koleg të besuar një herë në muaj: si u duka?", "einmal im Monat eine Vertrauensperson fragen: Wie habe ich gewirkt?") },
        ] },
        { type: "callout", reading: true, text: x(
          "Count your own gaps. Never log other people's moods: that is not a KPI, it is surveillance.",
          "Numëro hapësirat e tua. Mos regjistro kurrë humorin e të tjerëve: kjo nuk është KPI, është vëzhgim.",
          "Zählen Sie Ihre eigenen Lücken. Notieren Sie nie die Stimmung anderer: Das ist keine Kennzahl, das ist Überwachung.") },
      ],
      note: x(
        "Liu et al. (2017): links, not proven causes; about 30% of the conversations were captured. A manager's bad mood also went with more voice in these data, so quiet is not a sure sign of it. The five counts are the editors' list and have not been tested. Interruptions are in Volume 12 of the treatise.",
        "Liu et al. (2017): lidhje, jo shkaqe të provuara; u kapën rreth 30% e bisedave. Në këto të dhëna edhe humori i keq i menaxherit shkoi bashkë me më shumë fjalë nga punonjësit, ndaj heshtja nuk është shenjë e sigurt e tij. Pesë numërimet janë listë e redaksisë dhe nuk janë provuar. Ndërprerjet janë te Vëllimi 12 i traktatit.",
        "Liu et al. (2017): Zusammenhänge, keine belegten Ursachen; erfasst wurden rund 30 % der Gespräche. Auch schlechte Laune der Führung ging hier mit mehr Wortmeldungen einher; Stille ist also kein sicheres Zeichen. Die fünf Zählungen sind eine ungeprüfte Liste der Redaktion. Unterbrechungen: Band 12 der Abhandlung."),
      source: ["mood-liu-2017"],
    },
    {
      id: "tool", tool: "/tools/leader-standard-work/", more: "ten-minutes-before-the-shift",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Five minutes", "Pesë minuta", "Fünf Minuten"), x("in the routine", "në rutinë", "in der Routine")],
      lead: x(
        "Leader Standard Work holds a leader's routine: which task, when, how many minutes and what done looks like. You tick it every day as done or missed, with a reason such as an urgent problem or no time, and review it weekly with the next level. It does not measure moods. It can protect the five minutes that nobody else will protect for you.",
        "Leader Standard Work mban rutinën e drejtuesit: cila detyrë, kur, sa minuta dhe si duket kur është kryer. Çdo ditë e shënon si të kryer ose të humbur, me një arsye si një problem urgjent ose mungesa e kohës, dhe një herë në javë e shqyrton me nivelin më lart. Nuk mat humorin. Mund të mbrojë pesë minutat që askush tjetër nuk do t'i mbrojë për ty.",
        "Leader Standard Work hält die Routine einer Führungskraft fest: welche Aufgabe, wann, wie viele Minuten und woran man sieht, dass sie erledigt ist. Sie haken täglich ab, erledigt oder versäumt mit Grund, etwa ein dringendes Problem oder keine Zeit, und besprechen es wöchentlich mit der nächsten Ebene. Stimmungen misst es nicht. Es kann die fünf Minuten schützen, die sonst niemand schützt."),
      blocks: [
        { type: "form", items: [
          { h: x("Task", "Detyra", "Aufgabe"), hint: x("“Arrive before I speak”: alone, phone away", "„Mbërrij para se të flas“: vetëm, telefoni larg", "„Ankommen, bevor ich spreche“: allein, Telefon weg") },
          { h: x("When", "Kur", "Wann"), hint: x("before the huddle; five minutes", "para takimit të ekipit; pesë minuta", "vor der Teambesprechung; fünf Minuten") },
          { h: x("Done looks like", "E kryer do të thotë", "Erledigt heißt"), hint: x("I know what I am carrying and my first sentence", "e di çfarë mbart dhe cila është fjalia ime e parë", "Ich weiß, was ich mitbringe, und kenne meinen ersten Satz") },
          { h: x("After a hard conversation", "Pas një bisede të vështirë", "Nach einem schweren Gespräch"), hint: x("a walk, water, one note; then the next person", "një shëtitje, ujë, një shënim; pastaj njeriu tjetër", "ein Gang, Wasser, eine Notiz; dann der nächste Mensch") },
          { h: x("If there is no time", "Nëse nuk ka kohë", "Wenn keine Zeit ist"), hint: x("one honest sentence: “Hard call. It is not about you.”", "një fjali e ndershme: „Telefonatë e vështirë. Nuk ka lidhje me ju.“", "ein ehrlicher Satz: „Schwieriges Telefonat. Es liegt nicht an euch.“") },
          { h: x("Weekly review", "Shqyrtimi javor", "Wochenrückblick"), hint: x("how often missed, and what always comes before it", "sa herë humbi, dhe çfarë vjen gjithmonë para saj", "wie oft versäumt, und was jedes Mal davor lag") },
        ] },
      ],
      note: x(
        "The form is the editors' proposal, drawn from the finding of Fu et al. (2022) on the time between two contacts; it has not been tested, and the study does not say how long a pause should be. Lasting low mood is not a matter for a form: No. 75 and No. 104 say where to turn.",
        "Formulari është propozim i redaksisë, i nxjerrë nga gjetja e Fu et al. (2022) për kohën mes dy kontakteve; nuk është provuar, dhe studimi nuk thotë sa duhet të zgjasë pauza. Humori i rënë që zgjat nuk zgjidhet me formular: Nr. 75 dhe Nr. 104 tregojnë ku të drejtohesh.",
        "Das Formular ist ein Vorschlag der Redaktion, abgeleitet aus dem Befund von Fu et al. (2022) zur Zeit zwischen zwei Kontakten; es ist nicht geprüft, und die Studie nennt keine Pausenlänge. Anhaltend gedrückte Stimmung ist nichts für ein Formular: Nr. 75 und Nr. 104 zeigen, wohin man sich wendet."),
      source: ["mood-fu-2022"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
