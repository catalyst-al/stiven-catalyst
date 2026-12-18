// Management Review, No. 141: Leading by example, the first move that others copy: a leader who knows the value of the
// work and is seen to act on it, which kind of person sets the better example, why followers follow (information,
// reciprocity, belief), a shared identity that made leaders give more, and a card for the example a leader sets. Block:
// Role. Facts and their sources: docs/revista/management-review-nr-141.md. Read in full: Potters, Sefton & Vesterlund
// (2007, Economic Theory, the published article from Tilburg University's repository), Gächter, Nosenzo, Renner &
// Sefton (CeDEx Discussion Paper 2009-19, October 2009, the version accepted by Economic Inquiry, 2012) and Drouvelis &
// Nosenzo (CeDEx Discussion Paper 2012-05, April 2012; published in the Journal of Economic Psychology, 2013). Güth et
// al. (2007), Gächter & Renner (2018) and the field study of Jack & Recalde (2015) had no copy that opened in full (bot
// checks, a two-page cover only); they are not used. The ethical leader is No. 78, the hidden costs of control No. 137.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 141,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Leading", "Të udhëheqësh", "Führen"), x("by example", "me shembull", "durch Vorbild")],
  sub: x(
    "A leader who knows what the work is worth and is seen to act on it, the kind of person who sets the better example, three reasons followers follow, a shared team that made leaders give more, and a card for the example you set.",
    "Një drejtues që e di sa vlen puna dhe shihet kur vepron, lloji i njeriut që jep shembullin më të mirë, tri arsye pse ndjekësit ndjekin, një ekip i përbashkët që i bëri drejtuesit të jepnin më shumë, dhe një kartë për shembullin që jep.",
    "Eine Führungskraft, die weiß, was die Arbeit wert ist, und dabei gesehen wird, welcher Typ das bessere Vorbild gibt, drei Gründe, warum andere folgen, ein gemeinsames Team, das Führende mehr geben ließ, und eine Karte für Ihr Vorbild."),
  seo: x(
    "Leading by example: what experiments show about the first move others copy, who sets the better example, why followers follow, and a card for leaders.",
    "Të udhëheqësh me shembull: çfarë tregojnë eksperimentet për hapin e parë që kopjohet, kush jep shembull më të mirë, pse ndjekin të tjerët, dhe një kartë.",
    "Führen durch Vorbild: was Experimente über den ersten Zug zeigen, den andere kopieren, wer das bessere Vorbild gibt, warum andere folgen, und eine Karte."),
  feature: x(
    "A leader's first move is copied, but not for the reason most people think. In a Nottingham experiment, leaders who knew the work was worth it and were watched put their stake in 75% of the time; unwatched, 15%. Issue 141 shows when an example carries information, which kind of person sets the better one, why followers follow and fall short, what a shared team changed, and ends with a card for the example a leader sets.",
    "Hapi i parë i drejtuesit kopjohet, por jo për arsyen që mendojnë shumica. Në një eksperiment në Nottingham, drejtuesit që e dinin se puna ia vlente dhe shiheshin, e vunë pjesën e tyre 75% të herëve; pa u parë, 15%. Numri 141 tregon kur një shembull mbart informacion, cili lloj njeriu jep shembullin më të mirë, pse ndjekësit ndjekin dhe mbeten pas, çfarë ndryshoi një ekip i përbashkët, dhe mbyllet me një kartë për shembullin që jep drejtuesi.",
    "Der erste Zug einer Führungskraft wird kopiert, aber nicht aus dem Grund, den die meisten vermuten. In einem Experiment in Nottingham setzten Führende, die wussten, dass sich die Arbeit lohnt, und beobachtet wurden, in 75 % der Fälle ihren Anteil ein; unbeobachtet in 15 %. Ausgabe 141 zeigt, wann ein Vorbild Information trägt, wer das bessere gibt, warum andere folgen und doch zurückbleiben, was ein gemeinsames Team änderte, und endet mit einer Karte."),
  figure: { n: pc(75), by: "Potters, Sefton & Vesterlund, 2007", t: x(
    "of leaders put their stake into a joint project of middling value when their follower could see the choice; when the follower could not, 15%.",
    "e drejtuesve e vunë pjesën e tyre në një projekt të përbashkët me vlerë mesatare kur ndjekësi e shihte zgjedhjen; kur nuk e shihte, 15%.",
    "der Führenden setzten ihren Anteil in ein gemeinsames Projekt mittleren Werts, wenn der Folgende die Wahl sehen konnte; sonst 15 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The leader who knows", "Drejtuesi që e di", "Wer es weiß, geht voran") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("One team, a better example", "Një ekip, një shembull më i mirë", "Ein Team, ein besseres Vorbild") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The example you set", "Shembulli që jep", "Ihr eigenes Vorbild") },
  ],
  sources: ["lead-potters-2007", "lead-gachter-2012", "lead-drouvelis-2013"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Every manager is told to lead by example: come in first, do the hard part yourself, put your own effort in before asking for others'. The advice is old and rarely tested. This issue asks what experiments show about when the first move is copied, and why.",
        "Çdo menaxheri i thuhet të udhëheqë me shembull: të vijë i pari, ta bëjë vetë pjesën e vështirë, ta vërë mundin e vet para se t'ua kërkojë të tjerëve. Këshilla është e vjetër dhe rrallë e provuar. Ky numër pyet çfarë tregojnë eksperimentet për kur kopjohet hapi i parë, dhe pse.",
        "Jeder Führungskraft wird geraten, durch Vorbild zu führen: als Erste da sein, das Schwere selbst tun, sich einbringen, bevor man es von anderen verlangt. Der Rat ist alt und selten geprüft. Diese Ausgabe fragt, was Experimente darüber zeigen, wann der erste Zug kopiert wird, und warum."),
      body: x(
        "The story is a leader who knows what the work is worth, watched or not. The numbers show which kind of person makes the better first move. The model sets out three reasons followers follow, and why they fall short of the leader. The research adds a shared team. The measure shows how the willingness to follow was read for each person. A card for the example a leader sets closes the issue.",
        "Historia është një drejtues që e di sa vlen puna, i parë ose jo. Shifrat tregojnë cili lloj njeriu e bën hapin e parë më mirë. Modeli jep tri arsye pse ndjekësit ndjekin, dhe pse mbeten pas drejtuesit. Kërkimi shton një ekip të përbashkët. Matja tregon si u lexua gatishmëria për të ndjekur te secili. Një kartë për shembullin që jep drejtuesi e mbyll numrin.",
        "Die Geschichte ist eine Führungskraft, die weiß, was die Arbeit wert ist, beobachtet oder nicht. Die Zahlen zeigen, welcher Typ den besseren ersten Zug macht. Das Modell nennt drei Gründe, warum andere folgen, und warum sie hinter der Führung zurückbleiben. Die Forschung fügt ein gemeinsames Team hinzu. Die Messung zeigt, wie die Bereitschaft zu folgen bei jedem gelesen wurde. Eine Karte für das eigene Vorbild schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The leader", "Drejtuesi", "Wer es weiß,"), x("who knows", "që e di", "geht voran")],
      lead: x(
        "At Nottingham, Jan Potters, Martin Sefton and Lise Vesterlund paired 192 students as leader and follower. Each could keep 40 pence or put it into a joint project paying both 0, 30 or 60 pence. Here only the leader knew the value; in half the sessions the follower first saw her choice.",
        "Në Nottingham, Jan Potters, Martin Sefton dhe Lise Vesterlund i vunë 192 studentë në çifte, drejtues dhe ndjekës. Secili mund të mbante 40 pence ose t'i vinte në një projekt të përbashkët që u paguante të dyve 0, 30 ose 60 pence. Këtu vlerën e dinte vetëm drejtuesi; në gjysmën e seancave ndjekësi e shihte më parë zgjedhjen e tij.",
        "In Nottingham bildeten Jan Potters, Martin Sefton und Lise Vesterlund aus 192 Studierenden Paare aus Führung und Folgendem. Jeder konnte 40 Pence behalten oder in ein Projekt geben, das beiden 0, 30 oder 60 Pence zahlte. Hier kannte nur die Führung den Wert; in der Hälfte der Sitzungen sah der Folgende ihre Wahl zuerst."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pcd("80.6"), t: x("of the time, a follower who saw the leader put money in did the same", "të herëve, ndjekësi që e pa drejtuesin të vinte para bëri të njëjtën gjë", "der Fälle tat ein Folgender, der den Einsatz der Führung sah, dasselbe") },
          { n: pc(50), t: x("more was put into the project in total when followers could see", "më shumë u vu gjithsej në projekt kur ndjekësit shihnin", "mehr floss insgesamt in das Projekt, wenn die Folgenden zusahen") },
        ] },
        { type: "p", text: x(
          "When the project paid 30 pence, keeping the money was better for each player alone. Unseen, leaders put their stake in 15% of the time; seen, 75%, because they expected to be copied. Followers copied a refusal too, 92.2% of the time, and so avoided projects worth nothing.",
          "Kur projekti paguante 30 pence, mbajtja e parave ishte më mirë për secilin lojtar më vete. Pa u parë, drejtuesit e vunë pjesën e tyre 15% të herëve; kur shiheshin, 75%, sepse prisnin të kopjoheshin. Ndjekësit kopjuan edhe refuzimin, 92,2% të herëve, dhe kështu shmangën projektet pa vlerë.",
          "Zahlte das Projekt 30 Pence, war Behalten für jeden Einzelnen besser. Unbeobachtet setzten Führende in 15 % der Fälle ihren Anteil ein, beobachtet in 75 %, weil sie erwarteten, kopiert zu werden. Folgende kopierten auch das Nein, in 92,2 % der Fälle, und mieden so wertlose Projekte.") },
        { type: "callout", reading: true, text: x(
          "The example worked as news. The follower could not see the value of the work, only what the leader did with her own money.",
          "Shembulli punoi si lajm. Ndjekësi nuk e shihte vlerën e punës, vetëm çfarë bënte drejtuesi me paratë e veta.",
          "Das Vorbild wirkte als Nachricht. Der Folgende sah nicht den Wert der Arbeit, nur was die Führung mit dem eigenen Geld tat.") },
      ],
      note: x(
        "Potters, Sefton & Vesterlund (2007), Economic Theory; 16 sessions, 18 rounds with partners changed at random. The 75% and 15% are leaders' choices when the project paid 30 pence each; the 50% compares total contributions in the two versions where only the leader knew the value.",
        "Potters, Sefton & Vesterlund (2007), Economic Theory; 16 seanca, 18 raunde me partnerë që ndërroheshin rastësisht. 75% dhe 15% janë zgjedhjet e drejtuesve kur projekti paguante 30 pence secilit; 50% krahason kontributet totale në dy versionet ku vlerën e dinte vetëm drejtuesi.",
        "Potters, Sefton & Vesterlund (2007), Economic Theory; 16 Sitzungen, 18 Runden mit zufällig wechselnden Partnern. Die 75 % und 15 % sind Entscheidungen der Führenden, wenn das Projekt jedem 30 Pence zahlte; die 50 % vergleichen die Gesamtbeiträge der beiden Varianten, in denen nur die Führung den Wert kannte."),
      source: ["lead-potters-2007"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Who makes", "Kush e jep", "Wer gibt"), x("the better first move", "hapin e parë më mirë", "den besseren ersten Zug")],
      lead: x(
        "In autumn 2008, Simon Gächter and three colleagues gave 102 Nottingham students five tokens each. A token kept paid its owner £1.50; a token given paid each of the pair £1. Everyone chose as leader and, for every possible lead, as follower. That showed who was a cooperator before anyone led.",
        "Në vjeshtën e 2008-ës, Simon Gächter dhe tre kolegë u dhanë 102 studentëve në Nottingham nga pesë fisha. Një fishë e mbajtur i jepte pronarit 1,50 £; një fishë e dhënë i jepte secilit në çift 1 £. Secili zgjodhi si drejtues dhe, për çdo hap të mundshëm të drejtuesit, si ndjekës. Kjo tregoi kush ishte bashkëpunues para se të drejtonte kush.",
        "Im Herbst 2008 gaben Simon Gächter und drei Kollegen 102 Studierenden in Nottingham je fünf Marken. Eine behaltene Marke brachte dem Besitzer 1,50 £, eine gegebene jedem im Paar 1 £. Alle entschieden als Führung und, für jeden möglichen Einsatz, als Folgende. So zeigte sich vorab, wer kooperierte."),
      blocks: [
        { type: "columns", max: 5, height: 120, source: ["lead-gachter-2012"],
          label: x("Expected tokens given by a pair in all, of 10, by the kind of person who leads (2008)", "Fishat e pritshme që jep një çift gjithsej, nga 10, sipas llojit të njeriut që drejton (2008)", "Erwartete Marken, die ein Paar insgesamt gibt, von 10, nach dem Typ der Führung (2008)"),
          items: [
            { k: x("Non-cooperator", "Jobashkëpunues", "Nicht-Kooperierer"), v: 0.92, n: dec("0.92") },
            { k: x("Weak cooperator", "Bashkëpunues i dobët", "Schwach kooperativ"), v: 2.87, n: dec("2.87") },
            { k: x("Strong cooperator", "Bashkëpunues i fortë", "Stark kooperativ"), v: 3.89, n: dec("3.89"), alert: true },
          ] },
        { type: "p", text: x(
          "Of the 102, 46% gave nothing as followers whatever the leader did; 26% followed so closely that even a selfish leader would do best to give everything. As leaders, these strong cooperators gave 57% of their tokens, the non-cooperators 12%. With them in front, pairs gave more than four times as much.",
          "Nga 102 vetë, 46% nuk dhanë asgjë si ndjekës, çfarëdo që bënte drejtuesi; 26% ndiqnin aq nga afër sa edhe një drejtues egoist do të fitonte më shumë duke dhënë gjithçka. Si drejtues, këta bashkëpunues të fortë dhanë 57% të fishave, jobashkëpunuesit 12%. Me ta përpara, çiftet dhanë më shumë se katërfish.",
          "Von den 102 gaben 46 % als Folgende nichts, egal was die Führung tat; 26 % folgten so eng, dass selbst eine eigennützige Führung am besten alles gäbe. Als Führung gaben diese stark Kooperativen 57 % ihrer Marken, die Nicht-Kooperierer 12 %. Mit ihnen vorn gaben Paare mehr als viermal so viel.") },
        { type: "callout", reading: true, text: x(
          "The better example came from people who would have followed one themselves. Who leads mattered before anyone moved.",
          "Shembulli më i mirë erdhi nga njerëz që do të kishin ndjekur vetë një shembull. Kush drejton kishte rëndësi para se të lëvizte kush.",
          "Das bessere Vorbild kam von Menschen, die selbst einem gefolgt wären. Wer führt, zählte, bevor sich jemand bewegte.") },
      ],
      note: x(
        "Gächter, Nosenzo, Renner & Sefton, CeDEx Discussion Paper 2009-19, published in Economic Inquiry (2012); one-shot game, Table 2. The expected total weighs each leader by the mix of follower types in the sample; 6% fitted no type. Economics students and those high on a test of Machiavellianism gave less as leaders.",
        "Gächter, Nosenzo, Renner & Sefton, CeDEx Discussion Paper 2009-19, botuar në Economic Inquiry (2012); lojë e luajtur një herë, tabela 2. Totali i pritshëm e pesh çdo drejtues sipas përzierjes së llojeve të ndjekësve në kampion; 6% nuk hynë në asnjë lloj. Studentët e ekonomisë dhe ata me pikë të larta në një test makiavelizmi dhanë më pak si drejtues.",
        "Gächter, Nosenzo, Renner & Sefton, CeDEx Discussion Paper 2009-19, erschienen in Economic Inquiry (2012); einmaliges Spiel, Tabelle 2. Die erwartete Summe gewichtet jede Führung mit der Mischung der Folgetypen in der Stichprobe; 6 % passten zu keinem Typ. Wirtschaftsstudierende und Personen mit hohem Machiavellismus-Wert gaben als Führung weniger."),
      source: ["lead-gachter-2012"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Why followers", "Pse ndjekësit", "Warum andere"), x("follow", "ndjekin", "folgen")],
      lead: x(
        "The three studies point to three reasons a first move is copied, and one pattern that limits all of them. In these studies only the first, on its own, raised what the pair produced.",
        "Të tri studimet tregojnë tri arsye pse kopjohet një hap i parë, dhe një model që i kufizon të gjitha. Në këto studime vetëm e para, më vete, e ngriti atë që prodhonte çifti.",
        "Die drei Studien zeigen drei Gründe, warum ein erster Zug kopiert wird, und ein Muster, das alle begrenzt. In diesen Studien steigerte nur der erste für sich, was das Paar hervorbrachte."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Information", "Informacioni", "Information"), p: x("the leader knows what the work is worth; the follower reads it from what she does", "drejtuesi e di sa vlen puna; ndjekësi e lexon nga ajo që bën ai", "die Führung weiß, was die Arbeit wert ist; der Folgende liest es an ihrem Handeln ab") },
          { h: x("Reciprocity", "Reciprociteti", "Gegenseitigkeit"), p: x("a contribution is returned, a refusal is never rewarded", "një kontribut kthehet, një refuzim nuk shpërblehet kurrë", "ein Beitrag wird erwidert, eine Verweigerung nie belohnt") },
          { h: x("Belief", "Besimi", "Erwartung"), p: x("leaders expect others to be like themselves, and lead accordingly", "drejtuesit presin që të tjerët të jenë si ata, dhe drejtojnë sipas kësaj", "Führende erwarten, dass andere ihnen gleichen, und führen danach") },
          { h: x("Falling short", "Mbetja pas", "Zurückbleiben"), p: x("followers copy the direction of the example, but give less than the leader", "ndjekësit kopjojnë drejtimin e shembullit, por japin më pak se drejtuesi", "Folgende kopieren die Richtung des Vorbilds, geben aber weniger als die Führung") },
        ] },
        { type: "p", text: x(
          "When both players knew the value, followers still returned a contribution a third of the time and never gave after a refusal. But leaders seldom gave, and in total the pair put in no more than when nobody watched: 80.75 against 86.50 per session, a difference that was not significant.",
          "Kur të dy lojtarët e dinin vlerën, ndjekësit e kthyen prapë një kontribut një herë në tri dhe nuk dhanë kurrë pas një refuzimi. Por drejtuesit dhanë rrallë, dhe gjithsej çifti nuk vuri më shumë se kur nuk shihte askush: 80,75 kundrejt 86,50 për seancë, një ndryshim jo i rëndësishëm statistikisht.",
          "Kannten beide den Wert, erwiderten Folgende einen Beitrag noch in einem Drittel der Fälle und gaben nach einem Nein nie. Doch Führende gaben selten, und insgesamt brachte das Paar nicht mehr ein als ohne Zuschauen: 80,75 gegen 86,50 je Sitzung, ein nicht signifikanter Unterschied.") },
      ],
      note: x(
        "Rows grouped by the editors from Potters et al. (2007), Gächter et al. (2012) and Drouvelis & Nosenzo (2013). The figures are from Potters et al., the full-information sessions, project worth 30 pence. The ethical leader is No. 78; what a check says about trust is No. 137.",
        "Rreshtat të grupuara nga redaksia nga Potters et al. (2007), Gächter et al. (2012) dhe Drouvelis & Nosenzo (2013). Shifrat janë nga Potters et al., seancat me informacion të plotë, projekt me vlerë 30 pence. Drejtuesi etik është te Nr. 78; çfarë thotë një kontroll për besimin, te Nr. 137.",
        "Zeilen von der Redaktion gruppiert nach Potters et al. (2007), Gächter et al. (2012) und Drouvelis & Nosenzo (2013). Die Zahlen stammen von Potters et al., Sitzungen mit voller Information, Projekt mit 30 Pence Wert. Die ethische Führungskraft steht in Nr. 78, was eine Kontrolle über Vertrauen sagt, in Nr. 137."),
      source: ["lead-potters-2007", "lead-gachter-2012", "lead-drouvelis-2013"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("One team,", "Një ekip,", "Ein Team,"), x("a better example", "një shembull më i mirë", "ein besseres Vorbild")],
      lead: x(
        "Michalis Drouvelis and Daniele Nosenzo put Nottingham students into groups of three, one leader and two followers, for ten rounds with 20 tokens each. Before the game, some were sorted into colour teams that solved a task together over chat. Then groups were formed within a team or across teams.",
        "Michalis Drouvelis dhe Daniele Nosenzo i vunë studentët në Nottingham në grupe me tre, një drejtues dhe dy ndjekës, për dhjetë raunde me nga 20 fisha. Para lojës, disa u ndanë në ekipe me ngjyra që zgjidhën një detyrë bashkë në chat. Pastaj grupet u formuan brenda një ekipi ose mes ekipeve.",
        "Michalis Drouvelis und Daniele Nosenzo setzten Studierende in Nottingham in Dreiergruppen, eine Führung und zwei Folgende, zehn Runden mit je 20 Marken. Vor dem Spiel kamen manche in Farbteams, die per Chat gemeinsam eine Aufgabe lösten. Dann wurden Gruppen innerhalb eines Teams oder über Teams hinweg gebildet."),
      blocks: [
        { type: "dumbbell", from: x("Followers", "Ndjekësit", "Folgende"), to: x("Leader", "Drejtuesi", "Führung"), min: 0, max: 20, rowH: 24, source: ["lead-drouvelis-2013"],
          label: x("Average tokens given per round, of 20, by who shared a team (2012)", "Fishat mesatare të dhëna për raund, nga 20, sipas kush ishte në të njëjtin ekip (2012)", "Durchschnittlich gegebene Marken je Runde, von 20, nach geteiltem Team (2012)"),
          rows: [
            { k: x("No teams", "Pa ekipe", "Ohne Teams"), a: 9.7, an: dec("9.7"), b: 12.4, bn: dec("12.4") },
            { k: x("All three", "Të tre", "Alle drei"), a: 13.0, an: dec("13.0"), b: 15.6, bn: dec("15.6"), alert: true },
            { k: x("Leader and one", "Drejtuesi dhe një", "Führung und einer"), a: 12.6, an: dec("12.6"), b: 14.9, bn: dec("14.9") },
            { k: x("Leader outside", "Drejtuesi jashtë", "Führung von außen"), a: 10.5, an: dec("10.5"), b: 13.7, bn: dec("13.7") },
          ] },
        { type: "p", text: x(
          "When all three came from one team, the group gave about 30% more than without teams. The gain came mainly from the leader: for a given lead, followers gave about the same, some 0.7 tokens for each token the leader gave. In mixed groups the gain was not significant. In every version followers stayed below the leader.",
          "Kur të tre vinin nga një ekip, grupi dha rreth 30% më shumë se pa ekipe. Fitimi erdhi kryesisht nga drejtuesi: për të njëjtin hap të drejtuesit, ndjekësit dhanë afërsisht njësoj, rreth 0,7 fisha për çdo fishë të drejtuesit. Në grupet e përziera fitimi nuk ishte i rëndësishëm. Në çdo version ndjekësit mbetën nën drejtuesin.",
          "Kamen alle drei aus einem Team, gab die Gruppe rund 30 % mehr als ohne Teams. Der Gewinn kam vor allem von der Führung: Bei gleichem Einsatz gaben Folgende etwa gleich viel, rund 0,7 Marken je Marke der Führung. In gemischten Gruppen war der Gewinn nicht signifikant. In jeder Variante blieben Folgende unter der Führung.") },
        { type: "callout", reading: true, text: x(
          "The shared team did not make followers more obedient. It made leaders braver, and the example did the rest.",
          "Ekipi i përbashkët nuk i bëri ndjekësit më të bindur. I bëri drejtuesit më të guximshëm, dhe pjesën tjetër e bëri shembulli.",
          "Das gemeinsame Team machte Folgende nicht gehorsamer. Es machte Führende mutiger, und den Rest tat das Vorbild.") },
      ],
      note: x(
        "Drouvelis & Nosenzo, CeDEx Discussion Paper 2012-05, published in the Journal of Economic Psychology (2013); 210 students, Table 2, all rounds. The 0.7 is the regression coefficient on the leader's contribution (Table 3). The text gives 10.6 for followers with an outside leader, the table 10.5.",
        "Drouvelis & Nosenzo, CeDEx Discussion Paper 2012-05, botuar në Journal of Economic Psychology (2013); 210 studentë, tabela 2, të gjitha raundet. 0,7 është koeficienti i regresionit për kontributin e drejtuesit (tabela 3). Teksti jep 10,6 për ndjekësit me drejtues nga jashtë, tabela 10,5.",
        "Drouvelis & Nosenzo, CeDEx Discussion Paper 2012-05, erschienen im Journal of Economic Psychology (2013); 210 Studierende, Tabelle 2, alle Runden. Die 0,7 ist der Regressionskoeffizient für den Beitrag der Führung (Tabelle 3). Der Text nennt 10,6 für Folgende mit Führung von außen, die Tabelle 10,5."),
      source: ["lead-drouvelis-2013"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("A plan for", "Një plan për", "Ein Plan für"), x("every lead", "çdo hap", "jeden Einsatz")],
      lead: x(
        "Gächter and colleagues did not wait to see what followers did after one lead. Each person filled in a full plan: how much they would give if the leader gave 0, 1, 2, 3, 4 or 5. Each also guessed the plan of the person they were paired with, and was paid for every correct guess.",
        "Gächter dhe kolegët nuk pritën të shihnin çfarë bënin ndjekësit pas një hapi të vetëm. Secili plotësoi një plan të plotë: sa do të jepte nëse drejtuesi jepte 0, 1, 2, 3, 4 ose 5. Secili hamendësoi edhe planin e personit me të cilin ishte në çift, dhe paguhej për çdo hamendësim të saktë.",
        "Gächter und Kollegen warteten nicht ab, was Folgende nach einem einzigen Einsatz taten. Jeder füllte einen vollständigen Plan aus: wie viel er gäbe, wenn die Führung 0, 1, 2, 3, 4 oder 5 gäbe. Jeder schätzte auch den Plan seines Gegenübers und wurde für jede richtige Schätzung bezahlt."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("> 60%", "> 60%", "> 60 %"), t: x("of non-cooperators expected a non-cooperator as partner", "e jobashkëpunuesve prisnin një jobashkëpunues si partner", "der Nicht-Kooperierer erwarteten einen Nicht-Kooperierer als Partner") },
          { n: x("≈ 80%", "≈ 80%", "≈ 80 %"), t: x("of strong cooperators expected a strong cooperator", "e bashkëpunuesve të fortë prisnin një bashkëpunues të fortë", "der stark Kooperativen erwarteten stark Kooperative") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("The plan", "Plani", "Der Plan"), p: x("a response to every possible lead shows the type, not one reply", "një përgjigje për çdo hap të mundshëm tregon llojin, jo një reagim", "eine Antwort auf jeden möglichen Einsatz zeigt den Typ, nicht eine Reaktion") },
          { h: x("The guess", "Hamendësimi", "Die Schätzung"), p: x("what each expects of others, kept apart from what each wants", "çfarë pret secili nga të tjerët, e ndarë nga çfarë do secili", "was jeder von anderen erwartet, getrennt von dem, was er will") },
          { h: x("Same belief", "I njëjti besim", "Gleiche Erwartung"), p: x("strong cooperators still gave about 1.5 tokens more than non-cooperators", "bashkëpunuesit e fortë dhanë prapë rreth 1,5 fisha më shumë se jobashkëpunuesit", "stark Kooperative gaben noch etwa 1,5 Marken mehr als Nicht-Kooperierer") },
        ] },
      ],
      note: x(
        "Gächter et al., CeDEx 2009-19, Figure 4 and Table 3; the guesses are read as a type by the same rule as the plans, which the authors ask to read with caution. With beliefs held equal, the gap that remains is put down to motives. A game in a lab, played once.",
        "Gächter et al., CeDEx 2009-19, figura 4 dhe tabela 3; hamendësimet lexohen si lloj me të njëjtin rregull si planet, gjë që autorët kërkojnë të lexohet me kujdes. Me besimin të njëjtë, diferenca që mbetet u atribuohet motiveve. Një lojë në laborator, e luajtur një herë.",
        "Gächter et al., CeDEx 2009-19, Abbildung 4 und Tabelle 3; die Schätzungen werden nach derselben Regel wie die Pläne als Typ gelesen, was die Autoren mit Vorsicht zu lesen bitten. Bei gleicher Erwartung wird die verbleibende Lücke den Motiven zugeschrieben. Ein Laborspiel, einmal gespielt."),
      source: ["lead-gachter-2012"],
    },
    {
      id: "tool", tool: "/tools/leader-standard-work/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The example", "Shembulli", "Ihr eigenes"), x("you set", "që jep", "Vorbild")],
      lead: x(
        "Leader Standard Work writes each leader's routine as a standard: what, when, how long and what done looks like, checked off every day and reviewed every week. Put the example you want copied into that routine as a task, and use this card to check it once a month.",
        "Leader Standard Work e shkruan rutinën e çdo drejtuesi si standard: çfarë, kur, sa gjatë dhe si duket e kryera, e shënuar çdo ditë dhe e rishikuar çdo javë. Vëre shembullin që do të kopjohet si detyrë në atë rutinë, dhe kontrolloje me këtë kartë një herë në muaj.",
        "Leader Standard Work schreibt die Routine jeder Führungskraft als Standard: was, wann, wie lange und woran man „erledigt“ erkennt, täglich abgehakt und wöchentlich geprüft. Setzen Sie das Vorbild, das andere kopieren sollen, als Aufgabe in diese Routine und prüfen Sie es monatlich mit dieser Karte."),
      blocks: [
        { type: "form", items: [
          { h: x("The one thing", "E vetmja gjë", "Die eine Sache"), hint: x("what you ask of others that you will do first", "çfarë u kërkon të tjerëve që do ta bësh i pari", "was Sie von anderen verlangen und selbst zuerst tun") },
          { h: x("Seen", "E parë", "Gesehen"), hint: x("where and when the team can see you do it", "ku dhe kur ekipi mund të të shohë duke e bërë", "wo und wann das Team Sie dabei sieht") },
          { h: x("What you know", "Çfarë di ti", "Was Sie wissen"), hint: x("why it is worth doing, said aloud, not assumed", "pse ia vlen, e thënë me zë, jo e nënkuptuar", "warum es sich lohnt, laut gesagt, nicht vorausgesetzt") },
          { h: x("Who follows", "Kush ndjek", "Wer folgt"), hint: x("who copies it, who does less, who does nothing", "kush e kopjon, kush bën më pak, kush nuk bën asgjë", "wer es kopiert, wer weniger tut, wer nichts tut") },
          { h: x("Less than you", "Më pak se ti", "Weniger als Sie"), hint: x("expected: keep the example, do not lower it", "e pritshme: mbaje shembullin, mos e ul", "zu erwarten: Vorbild halten, nicht senken") },
          { h: x("Your own view", "Pikëpamja jote", "Ihre eigene Sicht"), hint: x("do you expect people to follow? Check it against what they did", "a pret që njerëzit të ndjekin? Krahasoje me atë që bënë", "erwarten Sie, dass man folgt? Mit dem Tun vergleichen") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Potters et al. (2007), Gächter et al. (2012) and Drouvelis & Nosenzo (2013). It has not been tested. All three are laboratory games with students and small stakes; none followed a leader at work.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Potters et al. (2007), Gächter et al. (2012) dhe Drouvelis & Nosenzo (2013). Nuk është provuar. Të tria janë lojëra laboratori me studentë dhe shuma të vogla; asnjëra nuk ndoqi një drejtues në punë.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Potters et al. (2007), Gächter et al. (2012) und Drouvelis & Nosenzo (2013). Sie ist nicht geprüft. Alle drei sind Laborspiele mit Studierenden und kleinen Beträgen; keines begleitete eine Führungskraft bei der Arbeit."),
      source: ["lead-potters-2007", "lead-gachter-2012", "lead-drouvelis-2013"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
