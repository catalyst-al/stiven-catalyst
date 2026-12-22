// Management Review, No. 177: The manager who is not there: what passive leadership is, how common it is, what goes
// with it, and how a leader makes sure of being there. Block: Role. Facts and their sources:
// docs/revista/management-review-nr-177.md. Read in full (PubMed Central): Barling & Frone (2017), Stress and Health
// (author manuscript), Tsuno & Kawakami (2015), Industrial Health, Lundmark et al. (2021) and Olsen et al. (2023),
// Frontiers in Psychology, and Liu et al. (2021), IJERPH. Not used, because the full text did not open: Skogstad et al.
// (2007, 2014), Judge & Piccolo (2004), Hinkin & Schriesheim (2008), Glambek et al. (2018), Buch et al. (2015).
// Too much control is in No. 137, the boss and health in No. 131, managing remotely in No. 67, incivility in No. 79,
// feedback in No. 19.
import { x, pc } from "../common.js";

const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 177,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The manager", "Menaxheri", "Die Führungskraft,"), x("who is not there", "që mungon", "die fehlt")],
  sub: x(
    "What passive leadership is, how many employees meet it often, what goes with it in studies from the USA, Sweden, Japan, China and Norway, and how a leader makes sure of being there.",
    "Çfarë është udhëheqja pasive, sa punonjës e hasin shpesh, çfarë shkon bashkë me të në studime nga SHBA, Suedia, Japonia, Kina dhe Norvegjia, dhe si sigurohet një drejtues që të jetë i pranishëm.",
    "Was passive Führung ist, wie viele Beschäftigte sie oft erleben, was in Studien aus den USA, Schweden, Japan, China und Norwegen mit ihr einhergeht und wie eine Führungskraft dafür sorgt, da zu sein."),
  seo: x(
    "Passive leadership: how common the absent manager is, what goes with unclear roles, bullying and unsafe work, and a card for being there.",
    "Udhëheqja pasive: sa i shpeshtë është menaxheri që mungon, çfarë shkon bashkë me rolet e paqarta dhe ngacmimin, dhe një kartë për të qenë i pranishëm.",
    "Passive Führung: wie häufig die abwesende Führungskraft ist, was mit unklaren Rollen und Mobbing einhergeht, und eine Karte fürs Dasein."),
  feature: x(
    "Bad bosses are remembered for what they did. This issue is about the ones who did nothing: who could not be found, put the decision off, or saw the problem and walked on. Issue 177 shows how often Swedish employees meet such a leader, what 2,467 American workers said about unclear roles and tiredness, what happened over six months among Japanese civil servants, and which five signs a leader can check in one ordinary week.",
    "Shefat e këqij mbahen mend për atë që bënë. Ky numër flet për ata që nuk bënë asgjë: që nuk gjendeshin, që e shtynë vendimin, ose që e panë problemin dhe vazhduan rrugën. Numri 177 tregon sa shpesh e hasin punonjësit suedezë një drejtues të tillë, çfarë thanë 2.467 punonjës amerikanë për rolet e paqarta dhe lodhjen, çfarë ndodhi gjatë gjashtë muajve te nëpunësit japonezë, dhe cilat pesë shenja mund t'i kontrollojë një drejtues në një javë të zakonshme.",
    "Schlechte Vorgesetzte bleiben für das in Erinnerung, was sie taten. Diese Ausgabe handelt von denen, die nichts taten: die nicht zu finden waren, die Entscheidung aufschoben oder das Problem sahen und weitergingen. Ausgabe 177 zeigt, wie oft Beschäftigte in Schweden das erleben, was 2.467 Beschäftigte in den USA über unklare Rollen und Erschöpfung sagten, was in sechs Monaten unter japanischen Beamten geschah und welche fünf Zeichen sich in einer normalen Woche prüfen lassen."),
  figure: { n: dpc("23.5"), by: "Lundmark et al. (2021)", t: x(
    "Share of employees in Sweden who meet passive behaviour from their closest manager often or always. Threats, punishments and excessive demands: 8.7%.",
    "Pjesa e punonjësve në Suedi që hasin shpesh ose gjithmonë sjellje pasive nga drejtuesi i tyre më i afërt. Kërcënime, ndëshkime dhe kërkesa të tepruara: 8,7%.",
    "Anteil der Beschäftigten in Schweden, die bei ihrer direkten Führungskraft oft oder immer passives Verhalten erleben. Drohungen, Strafen, überzogene Forderungen: 8,7 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Doing nothing is a style", "Të mos bësh asgjë është stil", "Nichts tun ist ein Stil") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Six months without a hand on the wheel", "Gjashtë muaj pa dorë në timon", "Sechs Monate ohne Hand am Steuer") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The card for being there", "Karta e pranisë", "Die Karte fürs Dasein") },
  ],
  sources: ["passive-barling-2017", "passive-lundmark-2021", "passive-tsuno-2015", "passive-liu-2021", "passive-olsen-2023"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Most advice for managers warns against doing too much: too much control, too many messages, too loud a voice. Far less is said about the opposite. A manager who is always in another meeting, who will “look into it”, who waits until it blows over, rarely gets a complaint, because nothing happened. This issue asks what that nothing goes with.",
        "Shumica e këshillave për menaxherët paralajmërojnë kundër së teprës: tepër kontroll, tepër mesazhe, zë tepër i lartë. Për të kundërtën flitet shumë më pak. Një menaxher që është gjithmonë në një mbledhje tjetër, që “do ta shohë”, që pret derisa të kalojë vetë, rrallë merr ankesa, sepse nuk ndodhi asgjë. Ky numër pyet me çfarë shkon bashkë kjo asgjë.",
        "Die meisten Ratschläge an Führungskräfte warnen vor dem Zuviel: zu viel Kontrolle, zu viele Nachrichten, zu laute Stimme. Vom Gegenteil ist seltener die Rede. Wer immer in einer anderen Besprechung sitzt, es sich „ansehen“ will und abwartet, bis es vorbei ist, bekommt selten eine Beschwerde, denn es ist ja nichts geschehen. Diese Ausgabe fragt, womit dieses Nichts einhergeht."),
      body: x(
        "Passive leadership means avoiding or delaying what needs doing. It is the more common failing, not the most harmful one. Where employees report it, they also report less clear roles, more conflict and more fatigue. The studies are mostly surveys and show links, not proof. The remedy is plain: be reachable, decide by a date, react to what you see.",
        "Udhëheqje pasive do të thotë të shmangësh ose të vonosh atë që duhet bërë. Është dobësia më e shpeshtë, jo më e dëmshmja. Aty ku punonjësit e raportojnë, raportojnë edhe role më pak të qarta, më shumë konflikt dhe më shumë lodhje. Studimet janë kryesisht anketa dhe tregojnë lidhje, jo prova. Ilaçi është i thjeshtë: të gjendesh, të vendosësh brenda një date, të reagosh ndaj asaj që sheh.",
        "Passive Führung heißt, Nötiges zu meiden oder aufzuschieben. Sie ist die häufigere Schwäche, nicht die schädlichste. Wo Beschäftigte sie angeben, nennen sie auch unklarere Rollen, mehr Konflikte und mehr Erschöpfung. Die Studien sind meist Befragungen und zeigen Zusammenhänge, keine Beweise. Das Mittel ist schlicht: erreichbar sein, bis zu einem Datum entscheiden, auf Gesehenes reagieren."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Doing nothing", "Të mos bësh asgjë", "Nichts tun"), x("is a style", "është stil", "ist ein Stil")],
      lead: x(
        "Two American researchers define passive leadership as a pattern in which leaders avoid or delay taking necessary action. It is not trust, and it is not delegation: a leader who delegates has said who decides. Here nobody has, and the team finds out when the problem is already large.",
        "Dy studiues e përkufizojnë udhëheqjen pasive si një model ku drejtuesit e shmangin ose e vonojnë veprimin e nevojshëm. Nuk është besim dhe nuk është delegim: kush delegon, ka thënë kush vendos. Këtu nuk e ka thënë askush, dhe ekipi e merr vesh kur problemi është bërë tashmë i madh.",
        "Zwei Forscher beschreiben passive Führung als Muster, in dem Führungskräfte nötiges Handeln meiden oder aufschieben. Das ist weder Vertrauen noch Delegation: Wer delegiert, hat gesagt, wer entscheidet. Hier hat es niemand gesagt, und das Team merkt es, wenn das Problem schon groß ist."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dpc("23.5"), t: x("of employees in Sweden often or always meet passive behaviour from their manager", "e punonjësve në Suedi hasin shpesh ose gjithmonë sjellje pasive nga drejtuesi", "der Beschäftigten in Schweden erleben oft oder immer passives Verhalten der Führungskraft") },
          { n: dpc("8.7"), t: x("often or always meet threats, punishments or excessive demands", "hasin shpesh ose gjithmonë kërcënime, ndëshkime ose kërkesa të tepruara", "erleben oft oder immer Drohungen, Strafen oder überzogene Forderungen") },
        ] },
        { type: "p", text: x(
          "The Swedish study asked about four behaviours: a manager who does not dare to confront others, does not show up among the staff, shows no active interest and does not take hold of things. None of them breaks a rule. Each leaves a gap that someone else has to fill, often without the authority to do so.",
          "Studimi suedez pyeti për katër sjellje: drejtuesi nuk guxon t'u dalë përballë të tjerëve, nuk shfaqet mes njerëzve të vet, nuk tregon interes të vërtetë dhe nuk i merr gjërat në dorë. Asnjëra nuk shkel ndonjë rregull. Secila lë një boshllëk që dikush tjetër duhet ta mbushë, shpesh pa pasur autoritetin për ta bërë.",
          "Die schwedische Studie fragte nach vier Verhaltensweisen: Die Führungskraft traut sich nicht, andere zu konfrontieren, zeigt sich nicht bei den Leuten, zeigt kein echtes Interesse und packt die Dinge nicht an. Keine davon verletzt eine Regel. Jede lässt eine Lücke, die jemand anders füllen muss, oft ohne die Befugnis dazu.") },
        { type: "callout", reading: true, text: x(
          "Silence from a leader is also an answer. The team only has to guess which one.",
          "Edhe heshtja e një drejtuesi është përgjigje. Ekipit i mbetet vetëm të hamendësojë cila.",
          "Auch das Schweigen einer Führungskraft ist eine Antwort. Das Team muss nur raten, welche.") },
      ],
      note: x(
        "Definition: Barling & Frone (2017). Shares and behaviours: Lundmark et al. (2021), a survey of 1,132 employees in Sweden, weighted to the workforce. The gap and who fills it are the editors' reading. Too much control, the opposite failing, is in No. 137.",
        "Përkufizimi: Barling & Frone (2017). Pjesët dhe sjelljet: Lundmark et al. (2021), një anketë me 1.132 punonjës në Suedi, e peshuar sipas fuqisë punëtore. Boshllëku dhe kush e mbush janë lexim i redaksisë. Kontrolli i tepruar, dobësia e kundërt, është te Nr. 137.",
        "Definition: Barling & Frone (2017). Anteile und Verhaltensweisen: Lundmark et al. (2021), eine Befragung von 1.132 Beschäftigten in Schweden, gewichtet auf die Erwerbstätigen. Die Lücke und wer sie füllt, sind die Lesart der Redaktion. Zu viel Kontrolle, die umgekehrte Schwäche, steht in Nr. 137."),
      source: ["passive-barling-2017", "passive-lundmark-2021"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("More common", "Më e shpeshtë", "Häufiger"), x("than shouting", "se bërtitja", "als Gebrüll")],
      lead: x(
        "Researchers sent a questionnaire to a random sample of 3,000 people working in Sweden; 1,132 answered. It listed twenty things a manager can do badly, in five groups. The chart shows how many met at least one behaviour from a group often or always.",
        "Studiuesit i dërguan një pyetësor një mostre të rastësishme prej 3.000 vetash që punojnë në Suedi; u përgjigjën 1.132. Ai rendiste njëzet gjëra që një drejtues mund t'i bëjë keq, në pesë grupe. Grafiku tregon sa veta hasnin shpesh ose gjithmonë të paktën një sjellje nga një grup.",
        "Forschende schickten einen Fragebogen an eine Zufallsstichprobe von 3.000 Erwerbstätigen in Schweden; 1.132 antworteten. Er nannte zwanzig Dinge, die eine Führungskraft schlecht machen kann, in fünf Gruppen. Das Diagramm zeigt, wie viele mindestens ein Verhalten einer Gruppe oft oder immer erlebten."),
      blocks: [
        { type: "hbars", max: 50, source: ["passive-lundmark-2021"],
          label: x("Met at least one such behaviour often or always, % of employees, Sweden (2021)", "Hasin shpesh ose gjithmonë të paktën një sjellje të tillë, % e punonjësve, Suedi (2021)", "Mindestens ein solches Verhalten oft oder immer erlebt, % der Beschäftigten, Schweden (2021)"),
          items: [
            { k: x("Uncertain, unclear, messy", "I pasigurt, i paqartë, i çrregullt", "Unsicher, unklar, chaotisch"), v: 23.9, n: dpc("23.9") },
            { k: x("Passive, avoiding", "Pasiv, i shmanget veprimit", "Passiv, ausweichend"), v: 23.5, n: dpc("23.5"), alert: true },
            { k: x("Arrogant, unfair", "Arrogant, i padrejtë", "Arrogant, unfair"), v: 21, n: dpc("21.0") },
            { k: x("Self-centred, false", "Egoist, i pasinqertë", "Ichbezogen, unaufrichtig"), v: 16.9, n: dpc("16.9") },
            { k: x("Threats, punishments, excessive demands", "Kërcënime, ndëshkime, kërkesa të tepruara", "Drohungen, Strafen, Überforderung"), v: 8.7, n: dpc("8.7") },
          ] },
        { type: "p", text: x(
          "Taken together, 36.4% met at least one of the twenty often or always. Passive behaviour was reported somewhat more in private firms (25.0%) than in the public sector (21.6%). The authors add a caution: groups with active destructive leaders fared worse than those with passive ones, but the passive ones were more numerous.",
          "Gjithsej, 36,4% hasnin shpesh ose gjithmonë të paktën një nga të njëzetat. Sjellja pasive u raportua disi më shumë në sektorin privat (25,0%) se në atë publik (21,6%). Autorët shtojnë një paralajmërim: grupet me drejtues aktivisht shkatërrues ishin më keq se ato me drejtues pasivë, por pasivët ishin më të shumtë.",
          "Insgesamt erlebten 36,4 % mindestens eines der zwanzig oft oder immer. Passives Verhalten wurde in der Privatwirtschaft etwas häufiger genannt (25,0 %) als im öffentlichen Dienst (21,6 %). Die Autoren mahnen: Gruppen mit aktiv destruktiver Führung ging es schlechter als solchen mit passiver, doch die passiven waren zahlreicher.") },
      ],
      note: x(
        "Lundmark et al. (2021): survey, response rate 39%, shares weighted to the Swedish workforce; employees judge their own manager at one point in time. The group names are shortened; the authors call the passive group “passive, cowardly”. Who did not answer is not known.",
        "Lundmark et al. (2021): anketë, shkalla e përgjigjes 39%, pjesët të peshuara sipas fuqisë punëtore suedeze; punonjësit gjykojnë drejtuesin e tyre në një moment të vetëm. Emrat e grupeve janë shkurtuar; autorët e quajnë grupin pasiv “pasiv, frikacak”. Për ata që nuk u përgjigjën nuk dihet.",
        "Lundmark et al. (2021): Befragung, Rücklauf 39 %, Anteile gewichtet auf die schwedischen Erwerbstätigen; Beschäftigte beurteilen ihre Führungskraft zu einem Zeitpunkt. Die Gruppennamen sind gekürzt; die Autoren nennen die passive Gruppe „passiv, feige“. Über die Nichtantwortenden ist nichts bekannt."),
      source: ["passive-lundmark-2021"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("From silence", "Nga heshtja", "Vom Schweigen"), x("to fatigue", "te lodhja", "zur Erschöpfung")],
      lead: x(
        "Barling and Frone asked 2,467 workers across the USA by telephone, between 2008 and 2011, how their supervisor acts and how they themselves were doing. They proposed a path in four steps; the answers fit it. The figures are correlations: 0 means no link, 1 a perfect one.",
        "Barling dhe Frone pyetën me telefon 2.467 punonjës në SHBA, midis 2008 dhe 2011, si vepron eprori i tyre dhe si ishin vetë. Ata propozuan një rrugë me katër hapa; përgjigjet përputhen me të. Shifrat janë korrelacione: 0 do të thotë asnjë lidhje, 1 lidhje e përsosur.",
        "Barling und Frone fragten zwischen 2008 und 2011 telefonisch 2.467 Beschäftigte in den USA, wie ihre Vorgesetzten handeln und wie es ihnen selbst geht. Sie schlugen einen Weg in vier Schritten vor; die Antworten passen dazu. Die Zahlen sind Korrelationen: 0 heißt kein Zusammenhang, 1 ein vollkommener."),
      blocks: [
        { type: "steps", items: [
          { h: x("The leader avoids or delays", "Drejtuesi shmanget ose vonon", "Die Führungskraft weicht aus"), p: x("not available, no decision, no reaction until it is serious", "nuk gjendet, nuk vendos, nuk reagon derisa bëhet serioze", "nicht erreichbar, keine Entscheidung, keine Reaktion, bis es ernst ist") },
          { h: x("The role blurs", "Roli turbullohet", "Die Rolle verschwimmt"), p: x("unclear role 0.38, conflicting demands 0.37, too much work 0.27", "rol i paqartë 0,38, kërkesa në konflikt 0,37, tepër punë 0,27", "unklare Rolle 0,38, widersprüchliche Forderungen 0,37, zu viel Arbeit 0,27") },
          { h: x("The strength runs down", "Fuqitë mbarojnë", "Die Kraft lässt nach"), p: x("mental fatigue from work 0.23", "lodhje mendore nga puna 0,23", "geistige Erschöpfung durch die Arbeit 0,23") },
          { h: x("The person pulls back", "Njeriu tërhiqet", "Der Mensch zieht sich zurück"), p: x("attitude to work −0.42, mental health −0.17", "qëndrimi ndaj punës −0,42, shëndeti mendor −0,17", "Einstellung zur Arbeit −0,42, psychische Gesundheit −0,17") },
        ] },
        { type: "callout", reading: true, text: x(
          "Of the three role burdens, clarity has the strongest link. What people miss first is not praise but an answer.",
          "Nga tri barrat e rolit, qartësia ka lidhjen më të fortë. Ajo që mungon e para nuk është lavdërimi, por përgjigjja.",
          "Unter den Rollenlasten hängt die Klarheit am stärksten. Was zuerst fehlt, ist nicht Lob, sondern eine Antwort.") },
      ],
      note: x(
        "Barling & Frone (2017), table 1; all correlations p < .001. By their model, unclear roles and fatigue account for 47.9% of the link with mental health and 26.6% of the link with attitudes. One survey, one source, one moment: the authors warn against strong conclusions on cause. The boss and health are in No. 131.",
        "Barling & Frone (2017), tabela 1; të gjitha korrelacionet p < 0,001. Sipas modelit të tyre, barrat e rolit dhe lodhja shpjegojnë 47,9% të lidhjes me shëndetin mendor dhe 26,6% të lidhjes me qëndrimet. Një anketë, një burim, një moment: autorët paralajmërojnë kundër përfundimeve të forta për shkakun. Shefi dhe shëndeti janë te Nr. 131.",
        "Barling & Frone (2017), Tabelle 1; alle Korrelationen p < 0,001. Nach ihrem Modell erklären Rollenlasten und Erschöpfung 47,9 % des Zusammenhangs mit der psychischen Gesundheit und 26,6 % dessen mit den Einstellungen. Eine Befragung, eine Quelle, ein Zeitpunkt: Die Autoren warnen vor starken Schlüssen zur Ursache. Chef und Gesundheit: Nr. 131."),
      source: ["passive-barling-2017"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Six months without", "Gjashtë muaj pa dorë", "Sechs Monate ohne"), x("a hand on the wheel", "në timon", "Hand am Steuer")],
      lead: x(
        "A Japanese study asked first and looked later. In September 2011, civil servants of one city rated how passive their manager was: reacting only when a problem had become serious, or avoiding decisions altogether. Six months later the researchers looked at the 270 who had not been bullied at the start.",
        "Një studim japonez pyeti në fillim dhe shikoi më vonë. Në shtator 2011, nëpunësit e një qyteti vlerësuan sa pasiv ishte drejtuesi i tyre: reagon vetëm kur problemi bëhet serioz, ose i shmanget çdo vendimi. Gjashtë muaj më vonë studiuesit panë 270 vetat që në fillim nuk ishin ngacmuar.",
        "Eine japanische Studie fragte zuerst und sah später nach. Im September 2011 beurteilten Beamte einer Stadt, wie passiv ihre Führungskraft war: Reaktion erst, wenn ein Problem ernst ist, oder gar keine Entscheidungen. Sechs Monate später betrachteten die Forscher die 270, die anfangs nicht gemobbt worden waren."),
      blocks: [
        { type: "hbars", max: 20, source: ["passive-tsuno-2015"],
          label: x("Newly bullied within six months, % by how passive the manager was, Japan (2011–2012)", "Të ngacmuar rishtas brenda gjashtë muajve, % sipas pasivitetit të drejtuesit, Japoni (2011–2012)", "Neu gemobbt binnen sechs Monaten, % nach Passivität der Führungskraft, Japan (2011–2012)"),
          items: [
            { k: x("Low (7 of 118)", "I ulët (7 nga 118)", "Gering (7 von 118)"), v: 5.9, n: dpc("5.9") },
            { k: x("Moderate (8 of 73)", "Mesatar (8 nga 73)", "Mittel (8 von 73)"), v: 11, n: dpc("11.0") },
            { k: x("High (10 of 79)", "I lartë (10 nga 79)", "Hoch (10 von 79)"), v: 12.7, n: dpc("12.7"), alert: true },
          ] },
        { type: "p", text: x(
          "After allowing for differences between the groups, the odds of new bullying were about four times higher under the most passive managers than under the least passive. The estimate is very wide, from 1.3 to 14 times, because only 25 people were newly bullied. With all leadership styles in the model, the link was no longer clear.",
          "Pasi u morën parasysh dallimet midis grupeve, shanset për ngacmim të ri ishin rreth katër herë më të larta te drejtuesit më pasivë se te më pak pasivët. Vlerësimi është shumë i gjerë, nga 1,3 deri në 14 herë, sepse vetëm 25 veta u ngacmuan rishtas. Me të gjitha stilet e udhëheqjes në model, lidhja nuk ishte më e qartë.",
          "Nach Berücksichtigung der Unterschiede zwischen den Gruppen war die Chance für neues Mobbing bei den passivsten Führungskräften etwa viermal so hoch wie bei den am wenigsten passiven. Die Schätzung ist sehr breit, 1,3- bis 14-mal, denn nur 25 Personen waren neu betroffen. Mit allen Führungsstilen im Modell war der Zusammenhang nicht mehr klar.") },
        { type: "callout", reading: true, text: x(
          "The absent manager does not have to be the bully. It is enough that nobody steps in.",
          "Menaxheri që mungon nuk ka pse të jetë vetë ngacmuesi. Mjafton që askush të mos ndërhyjë.",
          "Die abwesende Führungskraft muss nicht selbst mobben. Es genügt, dass niemand einschreitet.") },
      ],
      note: x(
        "Tsuno & Kawakami (2015), table 5; odds ratio 4.28 (95% CI 1.29–14.2), with all styles 3.71 (0.89–15.4). Bullied means at least one negative act a week over six months, by self-report. One city, small sample, 40.8% of the first respondents followed. The callout is the editors' reading. Incivility is in No. 79.",
        "Tsuno & Kawakami (2015), tabela 5; raporti i shanseve 4,28 (95% CI 1,29–14,2), me të gjitha stilet 3,71 (0,89–15,4). I ngacmuar do të thotë të paktën një veprim negativ në javë gjatë gjashtë muajve, sipas vetë të pyeturve. Një qytet, mostër e vogël, u ndoqën 40,8% e të parëve. Mosrespekti është te Nr. 79.",
        "Tsuno & Kawakami (2015), Tabelle 5; Odds Ratio 4,28 (95-%-KI 1,29–14,2), mit allen Stilen 3,71 (0,89–15,4). Gemobbt heißt mindestens eine negative Handlung pro Woche über sechs Monate, nach eigener Angabe. Eine Stadt, kleine Stichprobe, 40,8 % der ersten Befragten verfolgt. Unhöflichkeit steht in Nr. 79."),
      source: ["passive-tsuno-2015"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Five signs", "Pesë shenja", "Fünf Zeichen"), x("in one week", "në një javë", "in einer Woche")],
      lead: x(
        "The American survey used five statements about the supervisor. Turned around, they are five things to count in your own week. One quiet day proves little: in a five-day diary study with 58 employees in Norway, a day with a more passive leader went with no measurable change in the team's cooperation.",
        "Anketa amerikane përdori pesë pohime për eprorin. Të kthyera nga ana tjetër, janë pesë gjëra për t'i numëruar në javën tënde. Një ditë e heshtur provon pak: në një studim ditari pesëditor me 58 punonjës në Norvegji, një ditë me drejtues më pasiv nuk shkoi bashkë me ndonjë ndryshim të matshëm të bashkëpunimit në ekip.",
        "Die US-Befragung nutzte fünf Aussagen über die Vorgesetzten. Umgedreht sind es fünf Dinge, die Sie in der eigenen Woche zählen können. Ein stiller Tag beweist wenig: In einer fünftägigen Tagebuchstudie mit 58 Beschäftigten in Norwegen ging ein Tag mit passiverer Führung mit keiner messbaren Änderung der Zusammenarbeit einher."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Not to be found", "Nuk gjendet", "Nicht zu finden"), p: x("How often did someone need you and not reach you the same shift?", "Sa herë të kërkoi dikush dhe nuk të gjeti brenda turnit?", "Wie oft brauchte Sie jemand und erreichte Sie nicht in derselben Schicht?") },
          { h: x("Waits until it goes wrong", "Pret derisa prishet", "Wartet, bis es schiefgeht"), p: x("Which problem did you know about before it happened?", "Cilin problem e dije para se të ndodhte?", "Von welchem Problem wussten Sie, bevor es eintrat?") },
          { h: x("Delays", "Vonon", "Schiebt auf"), p: x("How many days old is the oldest open question?", "Sa ditë ka pyetja më e vjetër e hapur?", "Wie viele Tage alt ist die älteste offene Frage?") },
          { h: x("Avoids deciding", "I shmanget vendimit", "Meidet Entscheidungen"), p: x("How many decisions went to “later” without a date?", "Sa vendime shkuan te “më vonë” pa datë?", "Wie viele Entscheidungen wanderten ohne Datum auf „später“?") },
          { h: x("Stays out", "Rri jashtë", "Hält sich heraus"), p: x("What did you see, good or unsafe, and say nothing about?", "Çfarë pe, të mirë ose të pasigurt, dhe nuk the asgjë?", "Was haben Sie gesehen, gut oder unsicher, und nichts gesagt?") },
        ] },
        { type: "callout", reading: true, text: x(
          "Saying nothing about an unsafe act is not neutral. The next person has seen that it passed.",
          "Të heshtësh për një veprim të pasigurt nuk është asnjanëse. Tjetri e pa që kaloi.",
          "Zu einer unsicheren Handlung zu schweigen ist nicht neutral. Der Nächste hat gesehen, dass es durchging.") },
      ],
      note: x(
        "The signs follow the five items of Barling & Frone (2017); the questions are the editors'. Olsen et al. (2023): people who saw more passive leadership over the week did report less cooperation. Liu et al. (2021), 704 steel workers in China: no reaction to violations went with lower safety compliance, more than no reaction to good work did.",
        "Shenjat ndjekin pesë pohimet e Barling & Frone (2017); pyetjet janë të redaksisë. Olsen et al. (2023): kush pa më shumë pasivitet gjatë javës, raportoi më pak bashkëpunim. Liu et al. (2021), 704 punonjës çeliku në Kinë: mosreagimi ndaj shkeljeve shkoi bashkë me më pak respektim të sigurisë, më fort se mosreagimi ndaj punës së mirë.",
        "Die Zeichen folgen den fünf Aussagen von Barling & Frone (2017); die Fragen stammen von der Redaktion. Olsen et al. (2023): Wer über die Woche mehr Passivität sah, gab weniger Zusammenarbeit an. Liu et al. (2021), 704 Stahlarbeiter in China: Keine Reaktion auf Verstöße ging mit weniger Sicherheitstreue einher, stärker als keine Reaktion auf gute Arbeit."),
      source: ["passive-barling-2017", "passive-olsen-2023", "passive-liu-2021"],
    },
    {
      id: "tool", tool: "/tools/leader-standard-work/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The card", "Karta", "Die Karte"), x("for being there", "e pranisë", "fürs Dasein")],
      lead: x(
        "Leader Standard Work writes a leader's routine as a standard and marks each task done or missed, with a reason. One of the reasons is “Absent, not covered”: the leader was away and nobody stood in. Fill in this card first and put its six lines into the routine.",
        "Leader Standard Work e shkruan rutinën e drejtuesit si standard dhe e shënon çdo detyrë të kryer ose të humbur, me arsye. Një nga arsyet është “Absent, not covered”: drejtuesi mungonte dhe askush nuk e zëvendësoi. Plotëso së pari këtë kartë dhe futi gjashtë rreshtat e saj në rutinë.",
        "Leader Standard Work schreibt die Routine einer Führungskraft als Standard und hält jede Aufgabe als erledigt oder versäumt fest, mit Grund. Einer der Gründe heißt „Absent, not covered“: Die Führungskraft fehlte, und niemand vertrat sie. Füllen Sie zuerst diese Karte aus und nehmen Sie ihre sechs Zeilen in die Routine auf."),
      blocks: [
        { type: "form", items: [
          { h: x("Where and when", "Ku dhe kur", "Wo und wann"), hint: x("a fixed half hour on the floor, every shift, known to all", "gjysmë ore e caktuar në terren, çdo turn, e ditur nga të gjithë", "eine feste halbe Stunde vor Ort, jede Schicht, allen bekannt") },
          { h: x("Who stands in", "Kush të zëvendëson", "Wer vertritt"), hint: x("a name, and what that person may decide", "një emër, dhe çfarë mund të vendosë ai person", "ein Name, und was diese Person entscheiden darf") },
          { h: x("Open questions", "Pyetjet e hapura", "Offene Fragen"), hint: x("written down where the team can see them, oldest first", "të shkruara aty ku i sheh ekipi, më e vjetra e para", "aufgeschrieben, wo das Team sie sieht, die älteste zuerst") },
          { h: x("Answer by", "Përgjigje deri më", "Antwort bis"), hint: x("a date for each; “no” and “not yet, because” count as answers", "një datë për secilën; “jo” dhe “ende jo, sepse” janë përgjigje", "ein Datum für jede; „Nein“ und „noch nicht, weil“ sind Antworten") },
          { h: x("Seen and said", "E pashë, e thashë", "Gesehen und gesagt"), hint: x("one good and one unsafe thing named the same day", "një gjë e mirë dhe një e pasigurt, të thëna po atë ditë", "eine gute und eine unsichere Sache, am selben Tag benannt") },
          { h: x("Friday check", "Kontrolli i së premtes", "Freitagscheck"), hint: x("the five signs, counted; ask one person whether they agree", "pesë shenjat, të numëruara; pyet një person nëse është dakord", "die fünf Zeichen, gezählt; eine Person fragen, ob sie zustimmt") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on the five items of Barling & Frone (2017) and on Liu et al. (2021), who advise reacting rather than staying silent. It has not been tested. Feedback is in No. 19, managing people you do not see every day in No. 67.",
        "Karta është propozim i redaksisë, e ndërtuar mbi pesë pohimet e Barling & Frone (2017) dhe mbi Liu et al. (2021), që këshillojnë të reagosh në vend që të heshtësh. Nuk është provuar. Feedback-u është te Nr. 19, drejtimi i njerëzve që nuk i sheh çdo ditë te Nr. 67.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf die fünf Aussagen von Barling & Frone (2017) und auf Liu et al. (2021), die raten, zu reagieren statt zu schweigen. Sie ist nicht geprüft. Feedback steht in Nr. 19, das Führen von Menschen, die man nicht täglich sieht, in Nr. 67."),
      source: ["passive-barling-2017", "passive-liu-2021"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
