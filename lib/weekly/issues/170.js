// Management Review, No. 170: Cuts and hands: how many reportable accidents at work in Germany hurt the hand, which
// hand tools they come from, the order of protection the German rule on cut and stab protection sets, what 703 workers
// in hospital said about the moments before a hand injury, how to read a glove's label and what a glove costs in
// dexterity, and a risk assessment for blade work. Block: Operations. Facts and their sources:
// docs/revista/management-review-nr-170.md. Read in full: the DGUV's Statistik Arbeitsunfallgeschehen 2024 (2025; the
// definitions, tables 3, 29 and 30 and chapters 4.1–4.2, tables 46–48), DGUV Regel 112-202 (November 2019, the whole
// rule with its checklist in Annex 1), DGUV Fachbereich AKTUELL FBFHB-023 (December 2025), Jin et al. (2012, Scand J
// Work Environ Health, the journal PDF) and Heydarnia et al. (2025, La Medicina del Lavoro, NCBI full text). Not used:
// Sorock et al. (2004, Occup Environ Med; only the abstract opened), whose glove result appears only as Jin et al.
// report it; DGUV Regel 112-195 on protective gloves (2007, older than the glove standard in use). Vibration and its
// gloves are in No. 140, slips in No. 100, ladders in No. 145 (from the same statistic, other tables), the ordinary
// injury in Volume 19 of the treatise: not repeated.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);
// Thousands: "34,605" in English, "34.605" in Albanian and German.
const th = (n) => x(n, n.replace(",", "."), n.replace(",", "."));

export default {
  number: 170,
  block: "operations",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Cuts and hands:", "Prerjet dhe duart:", "Schnitte und Hände:"), x("knives, blades and gloves", "thikat, tehet dhe dorezat", "Messer, Klingen und Handschuhe")],
  sub: x(
    "One reportable accident at work in three in Germany hurts a hand, knives cause more than half of the hand-tool accidents, what comes before the glove, what 703 injured workers said, and a risk assessment for blade work.",
    "Një në tre aksidente pune që raportohen në Gjermani lëndon dorën, thikat shkaktojnë më shumë se gjysmën e aksidenteve me vegla dore, çfarë vjen para dorezës, çfarë thanë 703 punonjës të lënduar, dhe një vlerësim rreziku për punën me tehe.",
    "Jeder dritte meldepflichtige Arbeitsunfall in Deutschland trifft die Hand, Messer verursachen mehr als die Hälfte der Unfälle mit Handwerkzeugen, was vor dem Handschuh kommt, was 703 Verletzte sagten, und eine Gefährdungsbeurteilung für Klingenarbeit."),
  seo: x(
    "Hand injuries at work: 32.5% of reportable accidents in Germany, knives first among hand tools, what comes before gloves, EN 388 labels, a risk check.",
    "Lëndimet e dorës në punë: 32,5% e aksidenteve në Gjermani, thikat të parat ndër veglat, çfarë vjen para dorezave, etiketa EN 388 dhe një kontroll.",
    "Handverletzungen bei der Arbeit: 32,5 % der meldepflichtigen Unfälle, Messer vorn bei Handwerkzeugen, was vor Handschuhen kommt, EN 388, ein Check."),
  feature: x(
    "A box cutter slips, a kitchen knife meets a thumb, a strap gives way under a blade. In Germany in 2024, 222,501 reportable accidents at work hurt a hand, one in three of all, and knives caused 34,605 of them. Issue 170 shows where the cuts come from, why the German rule puts the glove last, what injured workers said about the minutes before a hand injury, how to read a glove's label and what a glove costs in dexterity, and a risk assessment for work with blades.",
    "Një thikë kutish rrëshqet, një thikë kuzhine takon gishtin e madh, një rrip lëshon nën teh. Në Gjermani më 2024, 222.501 aksidente pune që raportohen lënduan një dorë, një në tre nga të gjitha, dhe thikat shkaktuan 34.605 prej tyre. Numri 170 tregon nga vijnë prerjet, pse rregulli gjerman e vë dorezën të fundit, çfarë thanë punonjës të lënduar për minutat para lëndimit, si lexohet etiketa e një doreze dhe çfarë kushton ajo në shkathtësi, dhe një vlerësim rreziku për punën me tehe.",
    "Ein Cutter rutscht ab, ein Küchenmesser trifft den Daumen, ein Band gibt unter der Klinge nach. In Deutschland trafen 2024 222.501 meldepflichtige Arbeitsunfälle eine Hand, jeder dritte, und Messer verursachten 34.605 davon. Ausgabe 170 zeigt, woher die Schnitte kommen, warum die deutsche Regel den Handschuh zuletzt nennt, was Verletzte über die Minuten vor der Verletzung sagten, wie man das Etikett eines Handschuhs liest und was er an Geschick kostet, und eine Gefährdungsbeurteilung für Arbeit mit Klingen."),
  figure: { n: pcd("32.5"), by: "DGUV, 2025", t: x(
    "of the reportable accidents at work in Germany in 2024 injured a hand: 222,501 cases, more than any other part of the body.",
    "e aksidenteve të punës që raportohen në Gjermani më 2024 lënduan një dorë: 222.501 raste, më shumë se çdo pjesë tjetër e trupit.",
    "der meldepflichtigen Arbeitsunfälle in Deutschland 2024 verletzten eine Hand: 222.501 Fälle, mehr als jeden anderen Körperteil.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("One injury in three is a hand", "Një lëndim në tre është dora", "Jede dritte Verletzung trifft die Hand") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The minutes before the injury", "Minutat para lëndimit", "Die Minuten vor der Verletzung") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("A risk assessment for blades", "Vlerësimi i rrezikut për tehet", "Gefährdungsbeurteilung für Klingen") },
  ],
  sources: ["slips-dguv-2025", "cuts-dguv-112-202-2019", "cuts-dguv-fbfhb023-2025", "cuts-jin-2012", "cuts-heydarnia-2025"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "A cut is the injury everyone has had. It is bandaged at the first-aid box, and the shift goes on. That is why it is easy to treat as part of the job. Yet the hand is the part of the body most often hurt at work, and a deep cut to a tendon or a nerve can change what a person can do for years.",
        "Prerja është lëndimi që e ka pasur gjithkush. Lidhet te kutia e ndihmës së parë, dhe turni vazhdon. Prandaj është e lehtë ta quash pjesë të punës. Megjithatë dora është pjesa e trupit që lëndohet më shpesh në punë, dhe një prerje e thellë në një tendin ose nerv mund të ndryshojë për vite çfarë mund të bëjë njeriu.",
        "Ein Schnitt ist die Verletzung, die jeder schon hatte. Er wird am Verbandkasten versorgt, und die Schicht geht weiter. Deshalb gilt er leicht als Teil der Arbeit. Doch die Hand ist der Körperteil, der bei der Arbeit am häufigsten verletzt wird, und ein tiefer Schnitt in Sehne oder Nerv kann für Jahre ändern, was ein Mensch kann."),
      body: x(
        "The story counts the hand injuries in the German statistics. The numbers show which tools they come from. The model follows the German rule from the knife to the glove. The research looks at the minutes before a hand injury. The last pages show how to read a glove's label and how to assess blade work.",
        "Historia numëron lëndimet e dorës në statistikat gjermane. Shifrat tregojnë nga cilat vegla vijnë. Modeli ndjek rregullin gjerman nga thika te doreza. Kërkimi shikon minutat para një lëndimi të dorës. Faqet e fundit tregojnë si lexohet etiketa e dorezës dhe si vlerësohet puna me tehe.",
        "Die Geschichte zählt die Handverletzungen in der deutschen Statistik. Die Zahlen zeigen, von welchen Werkzeugen sie kommen. Das Modell folgt der deutschen Regel vom Messer bis zum Handschuh. Die Forschung blickt auf die Minuten vor einer Handverletzung. Die letzten Seiten zeigen, wie man das Etikett liest und Klingenarbeit beurteilt."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("One injury in three", "Një lëndim në tre", "Jede dritte Verletzung"), x("is a hand", "është dora", "trifft die Hand")],
      lead: x(
        "German accident insurers counted 685,543 reportable accidents at the workplace in 2024: accidents that kept someone off work for four days or more, or killed them. In 222,501 of them the injured part was a hand. No other part of the body comes close; the ankle and foot follow with 18.6%.",
        "Sigurimet gjermane të aksidenteve numëruan 685.543 aksidente në vendin e punës më 2024 nga ato që raportohen: aksidente që e mbajtën dikë larg punës katër ditë ose më shumë, ose e vranë. Në 222.501 prej tyre pjesa e lënduar ishte një dorë. Asnjë pjesë tjetër e trupit nuk i afrohet; pas saj vjen kyçi i këmbës dhe këmba me 18,6%.",
        "Die deutschen Unfallversicherungsträger zählten 2024 685.543 meldepflichtige Arbeitsunfälle im Betrieb: Unfälle mit vier oder mehr Tagen Arbeitsunfähigkeit oder mit tödlichem Ausgang. Bei 222.501 davon war eine Hand verletzt. Kein anderer Körperteil kommt nahe; es folgen Knöchel und Fuß mit 18,6 %."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pcd("32.5"), t: x("of reportable accidents at work hurt a hand", "e aksidenteve të punës që raportohen lënduan një dorë", "der meldepflichtigen Arbeitsunfälle trafen eine Hand") },
          { n: th("34,605"), t: x("reportable accidents with a knife, kitchen knife or cutter", "aksidente me thikë, thikë kuzhine ose thikë kutish", "meldepflichtige Unfälle mit Messer, Kochmesser oder Cutter") },
        ] },
        { type: "p", text: x(
          "Wounds and tears were the most common kind of injury, 31.4% of all reportable accidents, most of them shallow cuts, stabs and grazes. Of the hand injuries, 20% were to the thumb, 19% to the index finger and 13% to the middle finger. Hands led to 843 new accident pensions, 9.6% of all: most hand injuries heal.",
          "Plagët dhe çarjet ishin lloji më i shpeshtë i lëndimit, 31,4% e të gjitha aksidenteve që raportohen, shumica prerje, shpime dhe gërvishtje të cekëta. Nga lëndimet e dorës, 20% ishin në gishtin e madh, 19% në gishtin tregues dhe 13% në gishtin e mesëm. Duart çuan në 843 pensione të reja aksidenti, 9,6% e të gjithave: shumica e lëndimeve të dorës shërohen.",
          "Wunden und Zerreißungen waren die häufigste Verletzungsart, 31,4 % aller meldepflichtigen Unfälle, meist oberflächliche Schnitt-, Stich- und Risswunden. Von den Handverletzungen betrafen 20 % den Daumen, 19 % den Zeigefinger und 13 % den Mittelfinger. Hände führten zu 843 neuen Unfallrenten, 9,6 % aller: Die meisten Handverletzungen heilen.") },
        { type: "callout", reading: true, text: x(
          "The hand is hurt often and mostly heals. That is exactly why the cut is easy to accept as part of the job.",
          "Dora lëndohet shpesh dhe zakonisht shërohet. Pikërisht prandaj prerja pranohet lehtë si pjesë e punës.",
          "Die Hand wird oft verletzt und heilt meist. Gerade deshalb wird der Schnitt leicht als Teil der Arbeit hingenommen.") },
      ],
      note: x(
        "DGUV, Statistik Arbeitsunfallgeschehen 2024 (2025), tables 29, 30 and 46: accidents at the workplace of employees and the self-employed, projected from a sample of reports. Reportable means four or more days off work or death; shorter absences are not counted. Ladders are in No. 145, slips in No. 100.",
        "DGUV, Statistik Arbeitsunfallgeschehen 2024 (2025), tabelat 29, 30 dhe 46: aksidente në vendin e punës të punonjësve dhe të vetëpunësuarve, të nxjerra nga një mostër raportimesh. Raportohen ato me katër e më shumë ditë larg punës ose me vdekje; mungesat më të shkurtra nuk numërohen. Shkallët janë te Nr. 145, rrëshqitjet te Nr. 100.",
        "DGUV, Statistik Arbeitsunfallgeschehen 2024 (2025), Tabellen 29, 30 und 46: Arbeitsunfälle im Betrieb von Beschäftigten und Unternehmern, hochgerechnet aus einer Stichprobe der Anzeigen. Meldepflichtig heißt vier oder mehr Tage Arbeitsunfähigkeit oder Tod; kürzere Ausfälle fehlen. Leitern in Nr. 145, Stürze in Nr. 100."),
      source: ["slips-dguv-2025"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The knife comes first,", "Thika vjen e para,", "Das Messer zuerst,"), x("the saw hurts most", "sharra lëndon më rëndë", "die Säge am schwersten")],
      lead: x(
        "Hand tools without a motor caused 61,308 reportable accidents in 2024. More than half came from a knife, a kitchen knife or a cutter. Hammers, spanners, shears and screwdrivers follow far behind. About one in five of these accidents happened in services, offices and leisure, not on building sites or in factories.",
        "Veglat e dorës pa motor shkaktuan 61.308 aksidente që raportohen më 2024. Më shumë se gjysma erdhën nga një thikë, një thikë kuzhine ose një thikë kutish. Çekiçët, çelësat, gërshërët dhe kaçavidat vijnë shumë më pas. Rreth një në pesë nga këto aksidente ndodhi në shërbime, zyra dhe vende argëtimi, jo në kantiere apo fabrika.",
        "Handwerkzeuge ohne Motor verursachten 2024 61.308 meldepflichtige Unfälle. Mehr als die Hälfte kam von Messer, Kochmesser oder Cutter. Hammer, Schraubenschlüssel, Scheren und Schraubenzieher folgen weit dahinter. Etwa jeder fünfte dieser Unfälle geschah in Dienstleistung, Büro und Freizeiteinrichtungen, nicht auf Baustellen oder in Fabriken."),
      blocks: [
        { type: "hbars", max: 100, source: ["slips-dguv-2025"],
          label: x("Share of reportable accidents with hand tools without a motor, by tool, % (Germany, 2024)", "Pjesa e aksidenteve me vegla dore pa motor, sipas veglës, % (Gjermani, 2024)", "Anteil an meldepflichtigen Unfällen mit nicht kraftbetriebenen Handwerkzeugen, nach Werkzeug, % (Deutschland, 2024)"),
          items: [
            { k: x("Knife, kitchen knife, cutter", "Thikë, thikë kuzhine, thikë kutish", "Messer, Kochmesser, Cutter"), v: 56.4, n: pcd("56.4"), alert: true },
            { k: x("Hammer", "Çekiç", "Hammer"), v: 11.7, n: pcd("11.7") },
            { k: x("Spanner", "Çelës", "Schraubenschlüssel"), v: 5.4, n: pcd("5.4") },
            { k: x("Shears, pliers, wire cutters", "Gërshërë, pinca, prerëse teli", "Scheren, Zangen, Drahtscheren"), v: 2.5, n: pcd("2.5") },
            { k: x("Screwdriver", "Kaçavidë", "Schraubenzieher"), v: 2.4, n: pcd("2.4") },
          ] },
        { type: "p", text: x(
          "With motors, the picture turns. Hand-held power tools caused 20,419 reportable accidents. Angle grinders led with 26.7%, while hand-held circular saws, with 6.1% of the accidents, caused 32.4% of the new pensions from these tools. In 83% of the accidents, the person lost control of the tool or of the piece being worked.",
          "Me motor, pamja kthehet. Veglat elektrike të dorës shkaktuan 20.419 aksidente që raportohen. Prirëset këndore prinin me 26,7%, ndërsa sharrat rrethore të dorës, me 6,1% të aksidenteve, shkaktuan 32,4% të pensioneve të reja nga këto vegla. Në 83% të aksidenteve, personi humbi kontrollin e veglës ose të copës që punonte.",
          "Mit Motor kippt das Bild. Kraftbetriebene Handwerkzeuge verursachten 20.419 meldepflichtige Unfälle. Winkelschleifer lagen mit 26,7 % vorn, handgeführte Kreissägen verursachten mit 6,1 % der Unfälle 32,4 % der neuen Renten aus diesen Werkzeugen. In 83 % der Fälle verlor die Person die Kontrolle über Werkzeug oder Werkstück.") },
      ],
      note: x(
        "DGUV (2025), tables 46–48: accidents by the object involved in the deviation, not by injured body part, so not every case is a hand. Knives caused 36 of the 109 new pensions from tools without a motor (33.0%) and no deaths. The share in services, offices and leisure is 21.3%.",
        "DGUV (2025), tabelat 46–48: aksidente sipas objektit të përfshirë në devijim, jo sipas pjesës së lënduar të trupit, ndaj jo çdo rast është dorë. Thikat shkaktuan 36 nga 109 pensionet e reja nga veglat pa motor (33,0%) dhe asnjë vdekje. Pjesa në shërbime, zyra dhe vende argëtimi është 21,3%.",
        "DGUV (2025), Tabellen 46–48: Unfälle nach Gegenstand der Abweichung, nicht nach verletztem Körperteil, also nicht jeder Fall eine Hand. Messer verursachten 36 der 109 neuen Renten aus Werkzeugen ohne Motor (33,0 %) und keine Todesfälle. Der Anteil in Dienstleistung, Büro und Freizeit beträgt 21,3 %."),
      source: ["slips-dguv-2025"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("From the knife", "Nga thika", "Vom Messer"), x("to the glove", "te doreza", "zum Handschuh")],
      lead: x(
        "The German rule on protection against cuts and stabs starts with a condition: protective equipment is provided where the hazard cannot first be removed by technical or organisational measures. The employer orders its use and checks it. Read in that order, the rule runs from the task and the knife to the glove.",
        "Rregulli gjerman për mbrojtjen nga prerjet dhe shpimet nis me një kusht: pajisja mbrojtëse jepet aty ku rreziku nuk mund të hiqet më parë me masa teknike ose organizative. Punëdhënësi e urdhëron përdorimin dhe e kontrollon. Lexuar me këtë radhë, rregulli shkon nga detyra dhe thika te doreza.",
        "Die deutsche Regel zum Schutz vor Schnitten und Stichen beginnt mit einer Bedingung: Schutzausrüstung wird bereitgestellt, wo die Gefährdung nicht vorrangig technisch oder organisatorisch beseitigt werden kann. Der Arbeitgeber ordnet die Benutzung an und überwacht sie. In dieser Folge führt die Regel von der Tätigkeit und dem Messer zum Handschuh."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Higher risk", "Rrezik më i lartë", "Erhöhte Gefährdung"), p: x("the knife moves toward the body, more force, tight space, posture, tough or slippery material", "thika lëviz drejt trupit, më shumë forcë, hapësirë e ngushtë, qëndrimi, material i fortë ose i rrëshqitshëm", "Messer zum Körper geführt, mehr Kraft, Enge, Haltung, zähes oder glitschiges Material") },
          { h: x("The knife", "Thika", "Das Messer"), p: x("extremely pointed knives pierce even mesh; not for cuts toward the body or the hand", "thikat shumë me majë shpojnë edhe rrjetën metalike; jo për prerje drejt trupit ose dorës", "extrem spitze Messer durchdringen Ringgeflecht; nicht bei Schnitt zum Körper oder zur Hand") },
          { h: x("The machine", "Makina", "Die Maschine"), p: x("at powered shears, gear is often not enough: two-hand controls; no mesh near rotating parts", "te gërshërët me motor, pajisja shpesh nuk mjafton: komandim me dy duar; pa rrjetë pranë pjesëve që rrotullohen", "an Scheren mit Antrieb reicht PSA oft nicht: Zweihandbedienung; kein Geflecht an rotierenden Teilen") },
          { h: x("The gloves", "Dorezat", "Die Handschuhe"), p: x("metal mesh for the holding hand, a cut-resistant glove for the knife hand; one's own, a fist must close", "rrjetë metalike për dorën që mban, dorezë kundër prerjes për dorën me thikë; e vetja, grushti duhet të mbyllet", "Ringgeflecht für die Haltehand, Schnittschutz für die Messerhand; eigene, Faust muss schließen") },
          { h: x("Instruction", "Udhëzimi", "Unterweisung"), p: x("before first use, then at least yearly with practice; check before work, damaged gear goes out", "para përdorimit të parë, pastaj të paktën çdo vit me ushtrime; kontroll para punës, pajisja e dëmtuar del", "vor erster Benutzung, dann mindestens jährlich mit Übungen; vor der Arbeit prüfen, Schäden aussondern") },
        ] },
      ],
      note: x(
        "DGUV Regel 112-202 (2019), sections 3.1–3.3 and the checklist in Annex 1; it explains German law (ArbSchG, PSA-BV). Extremely pointed: a blade under 8 mm wide 20 mm behind the tip. Young workers are instructed at least every six months. Gloves against vibration are in No. 140.",
        "DGUV Regel 112-202 (2019), seksionet 3.1–3.3 dhe lista e kontrollit në Shtojcën 1; shpjegon ligjin gjerman (ArbSchG, PSA-BV). Shumë me majë: teh më i ngushtë se 8 mm, 20 mm pas majës. Të rinjtë udhëzohen të paktën çdo gjashtë muaj. Dorezat kundër dridhjeve janë te Nr. 140.",
        "DGUV Regel 112-202 (2019), Abschnitte 3.1–3.3 und Checkliste in Anhang 1; sie erläutert ArbSchG und PSA-BV. Extrem spitz: Klinge unter 8 mm breit, 20 mm hinter der Spitze. Jugendliche werden mindestens halbjährlich unterwiesen. Handschuhe gegen Vibration in Nr. 140."),
      source: ["cuts-dguv-112-202-2019"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The minutes", "Minutat", "Die Minuten"), x("before the injury", "para lëndimit", "vor der Verletzung")],
      lead: x(
        "A study in China interviewed 703 workers in hospital with an acute hand injury, from 2004 to 2006. Each compared the 90 minutes before the injury with their own work in the previous month. What was rare in a normal month but present at the moment of injury points to a trigger.",
        "Një studim në Kinë interviste 703 punonjës në spital me një lëndim akut të dorës, nga 2004 deri në 2006. Secili krahasoi 90 minutat para lëndimit me punën e vet në muajin e mëparshëm. Ajo që ishte e rrallë në një muaj të zakonshëm, por ishte aty në çastin e lëndimit, tregon një shkas.",
        "Eine Studie in China befragte von 2004 bis 2006 703 Beschäftigte im Krankenhaus mit akuter Handverletzung. Jede Person verglich die 90 Minuten vor der Verletzung mit der eigenen Arbeit im Vormonat. Was in einem normalen Monat selten war, im Moment der Verletzung aber vorlag, deutet auf einen Auslöser."),
      blocks: [
        { type: "pairs", from: x("At the injury", "Në çastin e lëndimit", "Beim Unfall"), to: x("Share of work time", "Pjesa e kohës së punës", "Anteil der Arbeitszeit"), max: 60, source: ["cuts-jin-2012"],
          label: x("Present at the injury vs. share of work time in the month before, % (703 workers, China)", "I pranishëm në lëndim kundrejt pjesës së kohës së punës në muajin para, % (703 punonjës, Kinë)", "Beim Unfall vorhanden vs. Anteil der Arbeitszeit im Vormonat, % (703 Beschäftigte, China)"),
          rows: [
            { k: x("Wearing gloves", "Me doreza", "Handschuhe getragen"), a: 55, an: pc(55), b: 53.5, bn: pcd("53.5") },
            { k: x("Faulty machine, tool or material", "Makinë, vegël ose material me defekt", "Defektes Gerät oder Material"), a: 42.8, an: pcd("42.8"), b: 0.8, bn: pcd("0.8"), alert: true },
            { k: x("Working overtime", "Punë jashtë orarit", "Überstunden"), a: 8.3, an: pcd("8.3"), b: 4.5, bn: pcd("4.5") },
          ] },
        { type: "p", text: x(
          "A faulty machine, tool or material raised the risk about 110-fold. Gloves went with 2.5 times the risk here; an earlier American study found them protective, mostly against cuts. The authors' possible reasons: crushes by powerful machines, which gloves do not stop, and a glove, perhaps too large, caught in moving parts.",
          "Një makinë, vegël ose material me defekt e rriti rrezikun rreth 110 herë. Këtu dorezat shkuan me 2,5 herë më shumë rrezik; një studim i mëparshëm amerikan i gjeti mbrojtëse, kryesisht kundër prerjeve. Arsyet e mundshme sipas autorëve: shtypje nga makina të fuqishme, që dorezat nuk i ndalin, dhe një dorezë, ndoshta e madhe, e kapur nga pjesë që lëvizin.",
          "Defekte Maschinen, Werkzeuge oder Material erhöhten das Risiko etwa 110-fach. Handschuhe gingen hier mit 2,5-fachem Risiko einher; eine frühere US-Studie fand sie schützend, vor allem gegen Schnitte. Mögliche Gründe laut Autoren: Quetschungen durch starke Maschinen, die Handschuhe nicht aufhalten, und ein vielleicht zu großer Handschuh, den bewegte Teile erfassen.") },
        { type: "callout", reading: true, text: x(
          "A glove can stop a blade. It cannot stop a machine that pulls, and it can help the machine take hold.",
          "Doreza mund ta ndalë një teh. Nuk mund ta ndalë një makinë që tërheq, dhe mund ta ndihmojë makinën të kapë.",
          "Ein Handschuh kann eine Klinge aufhalten. Eine ziehende Maschine hält er nicht auf, und er kann ihr den Griff erleichtern.") },
      ],
      note: x(
        "Jin et al. (2012), case-crossover study in 11 hospitals in three industrial cities; self-reported; 70% worked in manufacturing. Injuries: crush 29.7%, amputation 25.7%, laceration 12.4%. Rate ratios 110.4 and 2.5. The American study (Sorock et al., 2004; 0.4) was not read; its result as Jin et al. give it.",
        "Jin et al. (2012), studim me krahasim të rastit me veten në 11 spitale në tre qytete industriale; të vetëdeklaruara; 70% punonin në prodhim. Lëndimet: shtypje 29,7%, amputim 25,7%, prerje 12,4%. Raportet e rrezikut 110,4 dhe 2,5. Studimi amerikan (Sorock et al., 2004; 0,4) nuk u lexua; rezultati siç e japin Jin et al.",
        "Jin et al. (2012), Case-crossover-Studie in 11 Kliniken in drei Industriestädten; Selbstauskunft; 70 % arbeiteten in der Produktion. Verletzungen: Quetschung 29,7 %, Amputation 25,7 %, Schnitt 12,4 %. Risikoverhältnisse 110,4 und 2,5. Die US-Studie (Sorock et al., 2004; 0,4) wurde nicht gelesen; ihr Ergebnis nach Jin et al."),
      source: ["cuts-jin-2012"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("Read the label,", "Lexo etiketën,", "Das Etikett lesen,"), x("test the hand", "provo dorën", "die Hand prüfen")],
      lead: x(
        "A glove against mechanical risks carries the EN 388 pictogram and a code beneath it. The German rule recommends the highest cut level for knife work. But protection is only half the test: in a laboratory study, cut-resistant gloves slowed the fingers, and some people leave a glove off when it costs them control.",
        "Një dorezë kundër rreziqeve mekanike mban piktogramin EN 388 dhe një kod poshtë tij. Rregulli gjerman rekomandon nivelin më të lartë kundër prerjes për punën me thikë. Por mbrojtja është vetëm gjysma e provës: në një studim laboratorik, dorezat kundër prerjes i ngadalësuan gishtat, dhe disa njerëz e lënë dorezën kur u kushton kontroll.",
        "Ein Handschuh gegen mechanische Risiken trägt das Piktogramm EN 388 und darunter einen Code. Die deutsche Regel empfiehlt für Messerarbeit die höchste Schnittstufe. Doch Schutz ist nur die halbe Prüfung: In einer Laborstudie verlangsamten Schnittschutzhandschuhe die Finger, und manche lassen den Handschuh weg, wenn er sie Kontrolle kostet."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Four digits", "Katër shifra", "Vier Ziffern"), p: x("abrasion, cut, tear, puncture; e.g. 4.5.4.X; for cut, 5 is the highest digit", "gërryerja, prerja, çarja, shpimi; p.sh. 4.5.4.X; për prerjen, 5 është shifra më e lartë", "Abrieb, Schnitt, Weiterreißen, Durchstich; z. B. 4.5.4.X; beim Schnitt ist 5 die höchste Ziffer") },
          { h: x("A letter", "Një shkronjë", "Ein Buchstabe"), p: x("cut test of ISO 13997, from A, the lowest, to F, the highest", "prova e prerjes sipas ISO 13997, nga A, më i ulëti, te F, më i larti", "Schnittprüfung nach ISO 13997, von A, der niedrigsten, bis F, der höchsten") },
          { h: x("X and P", "X dhe P", "X und P"), p: x("X: not tested, or no protection; P: optional impact test passed", "X: e paprovuar, ose pa mbrojtje; P: kaloi prova jo e detyrueshme e goditjes", "X: nicht geprüft oder kein Schutz; P: freiwillige Stoßprüfung bestanden") },
          { h: x("Palm only", "Vetëm pëllëmba", "Nur Handinnenfläche"), p: x("the test covers the palm; the back of the hand needs its own protection", "prova mbulon pëllëmbën; shpina e dorës do mbrojtjen e vet", "geprüft wird die Innenfläche; der Handrücken braucht eigenen Schutz") },
        ] },
        { type: "example", label: x("Bare hand → four cut-resistant gloves (22 men)", "Dora e zhveshur → katër doreza kundër prerjes (22 burra)", "Bloße Hand → vier Schnittschutzhandschuhe (22 Männer)"),
          rows: [
            { k: x("Pin test, seconds", "Prova me kunja, sekonda", "Stifttest, Sekunden"), v: x("134.3 → 163.7–178.8", "134,3 → 163,7–178,8", "134,3 → 163,7–178,8") },
            { k: x("Grip force, kg", "Forca e shtrëngimit, kg", "Griffkraft, kg"), v: x("47.1 → 43.8–45.7", "47,1 → 43,8–45,7", "47,1 → 43,8–45,7") },
          ],
          text: x(
            "All four gloves slowed the fine finger work; grip fell clearly with one. Usability scores ran from 55 to 77 out of 100.",
            "Të katër dorezat e ngadalësuan punën e imët të gishtave; shtrëngimi ra qartë vetëm me njërën. Pikët e përdorshmërisë shkuan nga 55 deri në 77 nga 100.",
            "Alle vier Handschuhe verlangsamten die feine Fingerarbeit; die Griffkraft sank nur bei einem deutlich. Die Bewertung der Benutzbarkeit lag zwischen 55 und 77 von 100.") },
      ],
      note: x(
        "DGUV Regel 112-202 (2019), 3.1.6.2; DGUV FBFHB-023 (2025) on EN 388:2016+A1:2018. Heydarnia et al. (2025): 22 young men in Iran with no glove experience, O'Connor pin test and dynamometer; a laboratory test, not a workplace. Range of motion fell with every glove.",
        "DGUV Regel 112-202 (2019), 3.1.6.2; DGUV FBFHB-023 (2025) për EN 388:2016+A1:2018. Heydarnia et al. (2025): 22 burra të rinj në Iran pa përvojë me doreza, prova O'Connor me kunja dhe dinamometri; provë laboratorike, jo vend pune. Lëvizshmëria ra me çdo dorezë.",
        "DGUV Regel 112-202 (2019), 3.1.6.2; DGUV FBFHB-023 (2025) zu EN 388:2016+A1:2018. Heydarnia et al. (2025): 22 junge Männer im Iran ohne Handschuherfahrung, O'Connor-Stifttest und Dynamometer; ein Labortest, kein Arbeitsplatz. Die Beweglichkeit sank mit jedem Handschuh."),
      source: ["cuts-dguv-112-202-2019", "cuts-dguv-fbfhb023-2025", "cuts-heydarnia-2025"],
    },
    {
      id: "tool", tool: "/tools/risk-assessment/", more: "design-the-mistake-out",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("A risk assessment", "Vlerësimi i rrezikut", "Gefährdungsbeurteilung"), x("for blades", "për tehet", "für Klingen")],
      lead: x(
        "Risk Assessment sorts hazards into eleven groups, the first being mechanical hazards, and orders the measures S, T, O, P: substitution, technical, organisational, personal, the last only when the others are not enough. Each measure gets an owner, a date and a check of whether it worked. The card adds what blade work needs.",
        "Risk Assessment i rendit rreziqet në njëmbëdhjetë grupe, i pari rreziqet mekanike, dhe i rendit masat S, T, O, P: zëvendësim, teknike, organizative, personale, e fundit vetëm kur të tjerat nuk mjaftojnë. Çdo masë merr një përgjegjës, një datë dhe një kontroll nëse funksionoi. Karta shton atë që do puna me tehe.",
        "Risk Assessment ordnet Gefährdungen in elf Gruppen, zuerst mechanische Gefährdungen, und reiht die Maßnahmen nach S, T, O, P: Substitution, technisch, organisatorisch, persönlich, Letzteres nur, wenn das Übrige nicht reicht. Jede Maßnahme erhält Verantwortliche, Termin und Wirksamkeitsprüfung. Die Karte ergänzt, was Klingenarbeit braucht."),
      blocks: [
        { type: "form", items: [
          { h: x("Task and blade", "Detyra dhe tehu", "Tätigkeit und Klinge"), hint: x("what is cut, with which knife or cutter, how often, by whom", "çfarë pritet, me cilën thikë, sa shpesh, nga kush", "was geschnitten wird, mit welchem Messer, wie oft, von wem") },
          { h: x("Where the cut goes", "Nga shkon prerja", "Wohin der Schnitt geht"), hint: x("toward the body or hand? force, space, slippery or tough material", "drejt trupit ose dorës? forca, hapësira, material i rrëshqitshëm ose i fortë", "zum Körper oder zur Hand? Kraft, Enge, glattes oder zähes Material") },
          { h: x("Remove or change", "Hiq ose ndrysho", "Beseitigen oder ändern"), hint: x("another blade or tool, a guard, a board that holds the piece, two-hand controls", "një teh ose vegël tjetër, një mbrojtëse, një dërrasë që e mban copën, komandim me dy duar", "andere Klinge oder anderes Werkzeug, Schutz, Halterung, Zweihandbedienung") },
          { h: x("Organise", "Organizo", "Organisieren"), hint: x("sharp knives, no rushing, a faulty machine stops before the hand goes in", "thika të mprehta, pa nxitim, makina me defekt ndalet para se të futet dora", "scharfe Messer, keine Hetze, defekte Maschine steht, bevor die Hand hineingeht") },
          { h: x("A glove for each hand", "Një dorezë për secilën dorë", "Ein Handschuh je Hand"), hint: x("code on the label, own size, fist test; none near rotating parts", "kodi në etiketë, masa e vet, prova e grushtit; asnjë pranë pjesëve që rrotullohen", "Code auf dem Etikett, eigene Größe, Fausttest; keiner an rotierenden Teilen") },
          { h: x("Instruction and check", "Udhëzimi dhe kontrolli", "Unterweisung und Prüfung"), hint: x("date, with practice, at least yearly; who checks whether it worked, and when", "data, me ushtrime, të paktën çdo vit; kush kontrollon nëse funksionoi, dhe kur", "Datum, mit Übungen, mindestens jährlich; wer die Wirksamkeit prüft und wann") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, drawn from DGUV Regel 112-202 (2019) and from the transient factors in Jin et al. (2012); it has not been tested. Who must assess and instruct is set by national law, in Germany by the ArbSchG and the PSA-BV. It is not legal advice.",
        "Karta është propozim i redaksisë, i nxjerrë nga DGUV Regel 112-202 (2019) dhe nga faktorët kalimtarë te Jin et al. (2012); nuk është provuar. Kush duhet të vlerësojë dhe të udhëzojë e cakton ligji kombëtar, në Gjermani ArbSchG dhe PSA-BV. Nuk është këshillë ligjore.",
        "Die Karte ist ein Vorschlag der Redaktion, abgeleitet aus DGUV Regel 112-202 (2019) und den kurzfristigen Faktoren bei Jin et al. (2012); sie ist nicht geprüft. Wer beurteilt und unterweist, regelt nationales Recht, in Deutschland ArbSchG und PSA-BV. Es ist keine Rechtsberatung."),
      source: ["cuts-dguv-112-202-2019", "cuts-jin-2012"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
