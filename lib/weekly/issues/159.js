// Management Review, No. 159: Working alone, who notices if you fall: a death at a well site on a first night shift
// alone, what two Korean surveys found about the health of people who work alone, the German method that decides
// whether a lone job is allowed, when British guidance says one person is not enough, and how a lone-worker alarm is
// checked. Block: People. Facts and their sources: docs/revista/management-review-nr-159.md. Read in full: HSE INDG73
// (rev4, 2020), DGUV Regel 112-139 (edition of November 2026; the main text and annexes 1 and 2, annex 3 is a blank
// form), Zimmerman et al. (2023, J Occup Environ Med, the NIOSH author manuscript on PubMed Central, PMC10239358),
// Hong et al. (2026, BMC Psychology, PMC13711885) and Han et al. (2023, Annals of Occupational and Environmental
// Medicine, PMC10493374). Not used: the US survey of lone and non-lone workers (J Occup Environ Med 2026), only the
// abstract is open. Aggressive customers are in No. 75, mental health and violence at work in No. 109, connection and
// loneliness at work in No. 104, shift work in No. 45; night work is Volume 14 of the treatise. Not repeated.
import { x } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 159,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Working alone:", "Të punosh vetëm:", "Allein arbeiten:"), x("who notices if you fall", "kush e vë re nëse bie", "wer merkt, wenn man fällt")],
  sub: x(
    "A first night shift alone at a well site, what two national surveys found about people who work alone, the German method that decides whether a lone job is allowed, when one person is not enough, and the card for one lone task.",
    "Një turn i parë nate i vetëm pranë një pusi nafte, çfarë gjetën dy anketa kombëtare për njerëzit që punojnë vetëm, metoda gjermane që vendos nëse një punë e vetmuar lejohet, kur një njeri nuk mjafton, dhe karta për një detyrë të vetme.",
    "Eine erste Nachtschicht allein an einem Bohrplatz, was zwei nationale Befragungen über Alleinarbeitende fanden, das deutsche Verfahren, das über die Zulässigkeit von Alleinarbeit entscheidet, wann eine Person nicht reicht, und die Karte für eine Alleinarbeit."),
  seo: x(
    "Working alone: who notices an emergency, what surveys show about lone workers' health, the German risk method, when one is not enough, and the checks.",
    "Puna e vetmuar: kush e vë re një emergjencë, çfarë tregojnë anketat për shëndetin, metoda gjermane e rrezikut, kur një njeri nuk mjafton, kontrollet.",
    "Alleinarbeit: wer einen Notfall bemerkt, was Befragungen zur Gesundheit zeigen, das deutsche Risikoverfahren, wann einer nicht reicht, die Prüfung."),
  feature: x(
    "The danger of working alone is rarely the work itself. It is the minutes after something goes wrong, when nobody is there to see it. Issue 159 starts with deaths at US oil and gas sites, looks at what two Korean surveys found about the health of people who work alone, shows the German method that decides whether a lone job is allowed, and ends with a card for one lone task.",
    "Rreziku i punës së vetmuar rrallë është vetë puna. Janë minutat pasi diçka shkon keq, kur nuk ka njeri ta shohë. Numri 159 nis me vdekjet në vendet e naftës dhe gazit në SHBA, sheh çfarë gjetën dy anketa koreane për shëndetin e atyre që punojnë vetëm, tregon metodën gjermane që vendos nëse një punë e vetmuar lejohet, dhe mbyllet me një kartë për një detyrë të vetme.",
    "Die Gefahr der Alleinarbeit ist selten die Arbeit selbst. Es sind die Minuten, nachdem etwas schiefgeht, wenn niemand da ist, der es sieht. Ausgabe 159 beginnt mit Todesfällen an US-Öl- und -Gasstandorten, zeigt, was zwei koreanische Befragungen über die Gesundheit Alleinarbeitender fanden, erklärt das deutsche Verfahren zur Zulässigkeit von Alleinarbeit und endet mit einer Karte für eine Alleinarbeit."),
  figure: { n: x("20 of 75", "20 nga 75", "20 von 75"), by: "Zimmerman et al. (2023)", t: x(
    "Fatal heart events at work in US oil and gas extraction, 2014–2019, in which the worker was alone. For 28 more, nobody knows.",
    "Ngjarje kardiake vdekjeprurëse në punë në nxjerrjen e naftës dhe gazit në SHBA, 2014–2019, ku punonjësi ishte vetëm. Për 28 të tjera, nuk dihet.",
    "Tödliche Herzereignisse bei der Arbeit in der US-Öl- und -Gasförderung 2014–2019, bei denen der Beschäftigte allein war. Bei 28 weiteren weiß man es nicht.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The first night alone", "Nata e parë vetëm", "Die erste Nacht allein") },
    { page: "model", kicker: x("The model", "Modeli", "Das Modell"),
      title: x("A formula for working alone", "Një formulë për punën e vetmuar", "Eine Formel für die Alleinarbeit") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The card for one lone task", "Karta për një detyrë të vetme", "Die Karte für eine Alleinarbeit") },
  ],
  sources: ["lone-zimmerman-2023", "lone-hong-2026", "lone-han-2023", "lone-dguv-112-139", "lone-hse-indg73"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "The night porter, the cleaner after hours, the driver on a route, the technician in a plant room: many people spend a shift without a colleague in sight or earshot. British guidance says it will often be safe. It also says the hazards are the same as for anyone else; what changes is that nobody may be there to help when things go wrong.",
        "Portieri i natës, pastruesi pas orarit, shoferi në rrugë, tekniku në dhomën e makinerive: shumë njerëz e kalojnë turnin pa asnjë koleg që i sheh ose i dëgjon. Udhëzimi britanik thotë se shpesh kjo është e sigurt. Thotë edhe se rreziqet janë të njëjtat si për këdo; ndryshon vetëm se mund të mos ketë njeri për të ndihmuar kur diçka shkon keq.",
        "Der Nachtportier, die Reinigungskraft nach Feierabend, der Fahrer auf Tour, die Technikerin im Maschinenraum: Viele verbringen eine Schicht ohne Kollegen in Sicht- oder Rufweite. Die britische Anleitung sagt, das sei oft sicher. Sie sagt auch, die Gefahren seien dieselben wie für alle anderen; anders ist nur, dass womöglich niemand helfen kann, wenn etwas schiefgeht."),
      body: x(
        "This issue does not ask whether lone work is good or bad. It asks three things a manager can answer: how bad the worst outcome of this task can be, how likely it is, and how many minutes pass before help arrives. German accident insurers turn the three into one number.",
        "Ky numër nuk pyet nëse puna e vetmuar është e mirë apo e keqe. Pyet tri gjëra që një drejtues mund t'i përgjigjet: sa i rëndë mund të jetë rezultati më i keq i kësaj detyre, sa i mundshëm është, dhe sa minuta kalojnë derisa të vijë ndihma. Sigurimet gjermane të aksidenteve i kthejnë të treja në një numër.",
        "Diese Ausgabe fragt nicht, ob Alleinarbeit gut oder schlecht ist. Sie fragt drei Dinge, die eine Führungskraft beantworten kann: wie schwer die schlimmste Folge dieser Tätigkeit sein kann, wie wahrscheinlich sie ist und wie viele Minuten vergehen, bis Hilfe da ist. Die deutschen Unfallversicherungsträger machen daraus eine Zahl."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The first night", "Nata e parë", "Die erste Nacht"), x("alone", "vetëm", "allein")],
      lead: x(
        "A truck driver in his mid-forties pumped brine alone at a US well site. He finished, secured the hoses to his tanker and was later found unresponsive on the pad beside his truck. It was his first night shift working alone for the company. He was not wearing the gas monitor he was required to carry.",
        "Një shofer kamioni rreth të dyzetepestave pompoi ujë të kripur vetëm, pranë një pusi në SHBA. E mbaroi punën, lidhi tubat te cisterna dhe më vonë u gjet pa ndjenja pranë kamionit. Ishte turni i tij i parë i natës që punonte vetëm për kompaninë. Nuk e mbante matësin e gazit që duhej të kishte me vete.",
        "Ein Lkw-Fahrer Mitte vierzig pumpte allein an einem US-Bohrplatz Salzwasser. Er beendete die Arbeit, befestigte die Schläuche am Tankwagen und wurde später reglos neben seinem Lkw gefunden. Es war seine erste Nachtschicht allein für die Firma. Das vorgeschriebene Gaswarngerät trug er nicht."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("20 of 75", "20 nga 75", "20 von 75"), t: x("fatal heart events at work, 2014–2019, where the worker was alone; 27 were not, 28 unknown", "ngjarje kardiake vdekjeprurëse në punë, 2014–2019, ku punonjësi ishte vetëm; 27 jo, 28 të panjohura", "tödliche Herzereignisse bei der Arbeit 2014–2019, bei denen der Beschäftigte allein war; 27 nicht, 28 unbekannt") },
          { n: x("31", "31", "31"), t: x("events that no co-worker saw happen; 16 were seen, 28 unknown", "ngjarje që nuk i pa asnjë koleg; 16 u panë, 28 të panjohura", "Ereignisse, die kein Kollege sah; 16 wurden gesehen, 28 unbekannt") },
        ] },
        { type: "p", text: x(
          "The researchers at NIOSH, the US institute for safety and health at work, call lone work an underrecognised hazard: with the distance to a hospital, it kept all but a few of the dead from timely care. Coworkers who were there tried to help. A defibrillator needs someone to use it, so it does little for a person who is alone.",
          "Studiuesit e NIOSH, institutit amerikan për sigurinë dhe shëndetin në punë, e quajnë punën e vetmuar rrezik të nënvlerësuar: bashkë me largësinë nga spitali, ajo i pengoi të gjithë të vdekurit, përveç disave, të merrnin ndihmë në kohë. Kolegët që ishin aty u përpoqën të ndihmonin. Defibrilatori kërkon dikë që ta përdorë, ndaj për njeriun vetëm ndihmon pak.",
          "Die Forschenden des NIOSH, des US-Instituts für Arbeitsschutz, nennen Alleinarbeit eine unterschätzte Gefahr: Mit dem weiten Weg zur Klinik hielt sie fast alle Verstorbenen von rechtzeitiger Hilfe fern. Anwesende Kollegen versuchten zu helfen. Ein Defibrillator braucht jemanden, der ihn benutzt, nützt also wenig, wenn man allein ist.") },
        { type: "callout", reading: true, text: x(
          "The first night alone should not be the first time anyone thinks about it.",
          "Nata e parë vetëm nuk duhet të jetë hera e parë që dikush mendon për të.",
          "Die erste Nacht allein sollte nicht das erste Mal sein, dass jemand daran denkt.") },
      ],
      note: x(
        "Zimmerman et al. (2023), table 1, case file 4 and discussion: 75 fatal cardiac events in the NIOSH database of oil and gas deaths. The paper's abstract gives other counts (18 of 55 alone, 36 unwitnessed); we use the table. The cause of the driver's death was recorded as heart disease; whether gas played a part is not known.",
        "Zimmerman et al. (2023), tabela 1, rasti 4 dhe diskutimi: 75 ngjarje kardiake vdekjeprurëse në bazën e të dhënave të NIOSH për vdekjet në naftë dhe gaz. Abstrakti i artikullit jep numra të tjerë (18 nga 55 vetëm, 36 pa dëshmitar); ne përdorim tabelën. Shkaku i vdekjes së shoferit u shënua sëmundje e zemrës; nëse gazi luajti rol, nuk dihet.",
        "Zimmerman et al. (2023), Tabelle 1, Fall 4 und Diskussion: 75 tödliche Herzereignisse in der NIOSH-Datenbank der Todesfälle in Öl und Gas. Die Zusammenfassung des Artikels nennt andere Zahlen (18 von 55 allein, 36 unbeobachtet); wir nutzen die Tabelle. Als Todesursache des Fahrers wurde eine Herzkrankheit vermerkt; ob Gas eine Rolle spielte, ist unbekannt."),
      source: ["lone-zimmerman-2023"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Alone at work,", "Vetëm në punë,", "Allein bei der Arbeit,"), x("low in mood", "me humor të rënë", "gedrückt in der Stimmung")],
      lead: x(
        "South Korea's national working conditions survey asks how many people work at the respondent's site. In 2023, 839 of 30,150 employees answered “one”. Researchers matched each of them with five other employees of the same sex, age and occupation who did not work alone, and compared their mood.",
        "Anketa kombëtare e Koresë së Jugut për kushtet e punës pyet sa njerëz punojnë në vendin e të anketuarit. Më 2023, 839 nga 30.150 punonjës u përgjigjën “një”. Studiuesit e krahasuan secilin me pesë punonjës të tjerë të së njëjtës gjini, moshë dhe profesion që nuk punonin vetëm, dhe matën humorin e tyre.",
        "Die nationale Befragung zu den Arbeitsbedingungen in Südkorea fragt, wie viele Menschen am Standort arbeiten. 2023 antworteten 839 von 30.150 Beschäftigten „einer“. Die Forschenden stellten jedem fünf Beschäftigte gleichen Geschlechts, Alters und Berufs gegenüber, die nicht allein arbeiteten, und verglichen die Stimmung."),
      blocks: [
        { type: "hbars", max: 100, source: ["lone-hong-2026"],
          label: x("Employees with depressive mood (WHO-5 score below 50), %, South Korea, 2023", "Punonjës me humor depresiv (pikë WHO-5 nën 50), %, Koreja e Jugut, 2023", "Beschäftigte mit depressiver Stimmung (WHO-5-Wert unter 50), %, Südkorea, 2023"),
          items: [
            { k: x("Working alone (837)", "Punojnë vetëm (837)", "Allein arbeitend (837)"), v: 41.8, n: pcd("41.8"), alert: true },
            { k: x("Matched, not alone (4,185)", "Të krahasueshëm, jo vetëm (4.185)", "Vergleichbar, nicht allein (4.185)"), v: 28.2, n: pcd("28.2") },
          ] },
        { type: "p", text: x(
          "After adjusting for income, health, hours, support and more, the odds were still 1.65 times higher. An earlier survey of 2017 used a looser definition, no colleague with the same job title: 8.2% of these workers rated their health poor, against 3.7% of the others.",
          "Pasi u morën parasysh të ardhurat, shëndeti, orët, mbështetja e të tjera, shanset mbetën 1,65 herë më të larta. Një anketë e mëparshme, e 2017-s, përdori një përkufizim më të gjerë, asnjë koleg me të njëjtin titull pune: 8,2% e këtyre punonjësve e vlerësuan shëndetin e tyre të dobët, kundrejt 3,7% të të tjerëve.",
          "Nach Berücksichtigung von Einkommen, Gesundheit, Arbeitszeit, Unterstützung und mehr blieb die Chance 1,65-mal höher. Eine frühere Befragung von 2017 nutzte eine weitere Definition, kein Kollege mit derselben Stellenbezeichnung: 8,2 % dieser Beschäftigten nannten ihre Gesundheit schlecht, gegenüber 3,7 % der übrigen.") },
      ],
      note: x(
        "Hong et al. (2026), tables 1 and 4: odds ratio 1.65 (95% interval 1.10–2.49). Han et al. (2023), table 1 (fifth survey, 2017; 18.1% of workers counted as alone). Both are cross-sectional: low mood may also lead people into lone jobs, as the authors note.",
        "Hong et al. (2026), tabelat 1 dhe 4: raporti i shanseve 1,65 (intervali 95%: 1,10–2,49). Han et al. (2023), tabela 1 (anketa e pestë, 2017; 18,1% e punonjësve u numëruan si të vetëm). Të dyja janë studime në një moment: humori i rënë mund t'i çojë edhe vetë njerëzit drejt punëve të vetmuara, siç thonë autorët.",
        "Hong et al. (2026), Tabellen 1 und 4: Odds Ratio 1,65 (95-%-Intervall 1,10–2,49). Han et al. (2023), Tabelle 1 (fünfte Befragung, 2017; 18,1 % der Beschäftigten galten als allein). Beides sind Querschnittsstudien: Gedrückte Stimmung kann Menschen auch in Alleinarbeit führen, wie die Autoren anmerken."),
      source: ["lone-hong-2026", "lone-han-2023"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("A formula", "Një formulë", "Eine Formel"), x("for working alone", "për punën e vetmuar", "für die Alleinarbeit")],
      lead: x(
        "German accident insurers rate a lone job with three numbers: how badly the person could be hurt, how likely an emergency is, and how long until first aid begins. Where an alarm device must watch constantly, they are combined, and the result must not exceed 30.",
        "Sigurimet gjermane të aksidenteve e vlerësojnë një punë të vetmuar me tre numra: sa rëndë mund të lëndohet njeriu, sa e mundshme është një emergjencë, dhe sa kohë kalon deri te ndihma e parë. Kur një pajisje alarmi duhet të mbikëqyrë pa pushim, të tre bashkohen në një, dhe rezultati nuk duhet të kalojë 30.",
        "Die deutschen Unfallversicherungsträger bewerten Alleinarbeit mit drei Zahlen: wie schwer die Person verletzt werden kann, wie wahrscheinlich ein Notfall ist und wie lange es bis zur Ersten Hilfe dauert. Muss ein Notsignal-Gerät ständig überwachen, werden sie verknüpft, und das Ergebnis darf 30 nicht übersteigen."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Hazard, 1–10", "Rreziku, 1–10", "Gefährdung, 1–10"), p: x("low 1–3, still able to act; raised 4–6; critical 7–10, unable to act", "i ulët 1–3, ende i aftë të veprojë; i rritur 4–6; kritik 7–10, i paaftë të veprojë", "gering 1–3, handlungsfähig; erhöht 4–6; kritisch 7–10, nicht mehr handlungsfähig") },
          { h: x("Likelihood, 1–10", "Gjasat, 1–10", "Wahrscheinlichkeit, 1–10"), p: x("plus one if two kinds of hazard meet, say electrical and mechanical", "plus një nëse takohen dy lloje rreziku, p.sh. elektrik dhe mekanik", "plus eins, wenn zwei Gefährdungsarten zusammenkommen, etwa elektrisch und mechanisch") },
          { h: x("Time to first aid", "Koha deri te ndihma e parë", "Zeit bis zur Ersten Hilfe"), p: x("under 5 minutes 0, 5–10 minutes 1, 10–15 minutes 2; beyond 15, an alarm is not enough", "nën 5 minuta 0, 5–10 minuta 1, 10–15 minuta 2; mbi 15, alarmi nuk mjafton", "unter 5 Minuten 0, 5–10 Minuten 1, 10–15 Minuten 2; über 15 reicht ein Alarm nicht") },
        ] },
        { type: "example", label: x("Risk = (hazard + time) × likelihood, acceptable up to 30", "Rreziku = (rreziku + koha) × gjasat, i pranueshëm deri në 30", "Risiko = (Gefährdung + Zeit) × Wahrscheinlichkeit, akzeptabel bis 30"),
          rows: [
            { k: x("Hazard 7, help in 7 minutes, likelihood 3", "Rreziku 7, ndihma në 7 minuta, gjasat 3", "Gefährdung 7, Hilfe in 7 Minuten, Wahrscheinlichkeit 3"), v: x("(7 + 1) × 3 = 24", "(7 + 1) × 3 = 24", "(7 + 1) × 3 = 24") },
            { k: x("The same, help in 12 minutes", "E njëjta, ndihma në 12 minuta", "Dasselbe, Hilfe in 12 Minuten"), v: x("(7 + 2) × 3 = 27", "(7 + 2) × 3 = 27", "(7 + 2) × 3 = 27") },
            { k: x("The same, likelihood 4", "E njëjta, gjasat 4", "Dasselbe, Wahrscheinlichkeit 4"), v: x("(7 + 2) × 4 = 36", "(7 + 2) × 4 = 36", "(7 + 2) × 4 = 36") },
          ],
          text: x(
            "Above 30, measures are added until the score falls; if none can, the job may not be done alone. A critical hazard with a high likelihood is never allowed alone.",
            "Mbi 30, shtohen masa derisa pikët të bien; nëse asnjë masë nuk e arrin, puna nuk mund të bëhet vetëm. Një rrezik kritik me gjasa të larta nuk lejohet kurrë vetëm.",
            "Über 30 kommen Maßnahmen hinzu, bis der Wert sinkt; geht das nicht, ist die Alleinarbeit unzulässig. Kritische Gefährdung mit hoher Wahrscheinlichkeit ist nie allein zulässig.") },
      ],
      note: x(
        "DGUV Regel 112-139 (2026), section 3.3.1 and annex 1. The three lines are the editors' example, not a case. Low hazards need no monitoring; raised ones with a moderate likelihood at most need rounds or calls. Harm done on purpose cannot be scored this way.",
        "DGUV Regel 112-139 (2026), seksioni 3.3.1 dhe shtojca 1. Tri rreshtat janë shembull i redaksisë, jo rast. Rreziqet e ulëta nuk kërkojnë mbikëqyrje; ato të rritura me gjasa të moderuara e poshtë kërkojnë vizita ose telefonata. Dëmi i shkaktuar me qëllim nuk vlerësohet dot kështu.",
        "DGUV Regel 112-139 (2026), Abschnitt 3.3.1 und Anhang 1. Die drei Zeilen sind ein Beispiel der Redaktion, kein Fall. Geringe Gefährdung braucht keine Überwachung, erhöhte mit höchstens mäßiger Wahrscheinlichkeit Kontrollgänge oder -anrufe. Vorsätzliche Gefährdungen erfasst die Formel nicht."),
      source: ["lone-dguv-112-139"],
    },
    {
      id: "research",
      kicker: x("What the guidance says", "Çfarë thotë udhëzimi", "Was die Anleitung sagt"),
      title: [x("When one person", "Kur një njeri", "Wann eine Person"), x("is not enough", "nuk mjafton", "nicht reicht")],
      lead: x(
        "British law sets no separate assessment for lone work, but lone workers must be in the general one. Some jobs may need a second person: a confined space, with someone ready to rescue; work near exposed live conductors; diving, explosives on vehicles, fumigation.",
        "Ligji britanik nuk kërkon vlerësim të veçantë për punën e vetmuar, por punonjësit e vetmuar duhet të jenë te vlerësimi i përgjithshëm. Disa punë mund të kërkojnë njeri të dytë: një hapësirë e mbyllur, me dikë gati për shpëtim; puna pranë përçuesve të zhveshur nën tension; zhytja, eksplozivët në automjete, fumigimi.",
        "Das britische Recht verlangt keine eigene Beurteilung der Alleinarbeit, doch Alleinarbeitende gehören in die allgemeine. Manche Arbeiten brauchen womöglich eine zweite Person: enge Räume, mit jemandem für die Rettung; Arbeit an offenen, spannungsführenden Leitern; Tauchen, Sprengstoff auf Fahrzeugen, Begasung."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Accompany at first", "Shoqëroje në fillim", "Anfangs begleiten"), p: x("someone new to the job, in training, facing specific risks or a new situation", "dikë të ri në punë, në trajnim, para rreziqeve të veçanta ose një situate të re", "wer neu ist, in Ausbildung, besonderen Risiken oder einer neuen Lage gegenübersteht") },
          { h: x("Set the limits", "Vendos kufijtë", "Grenzen setzen"), p: x("what may and may not be done alone, and when to call for advice", "çfarë mund dhe çfarë nuk mund të bëhet vetëm, dhe kur të kërkohet këshillë", "was allein getan werden darf und was nicht, und wann man Rat holt") },
          { h: x("Keep in touch", "Mbaj lidhje", "In Kontakt bleiben"), p: x("agreed check-ins, an alarm, and a check that the person got home", "kontakte të rëna dakord, një alarm, dhe një kontroll që njeriu arriti në shtëpi", "vereinbarte Meldungen, ein Alarm und die Prüfung, dass die Person heimkam") },
          { h: x("Include them", "Përfshiji", "Einbeziehen"), p: x("in meetings, training, changes and social events; isolation can bring stress", "në mbledhje, trajnime, ndryshime dhe takime shoqërore; izolimi mund të sjellë stres", "in Besprechungen, Schulungen, Änderungen und Feiern; Isolation kann Stress bringen") },
        ] },
        { type: "callout", reading: true, text: x(
          "A lone worker who is never in the team meeting is alone twice.",
          "Një punonjës i vetmuar që nuk është kurrë në mbledhjen e ekipit, është vetëm dy herë.",
          "Wer allein arbeitet und nie in der Teambesprechung sitzt, ist doppelt allein.") },
      ],
      note: x(
        "HSE INDG73 (rev4, 2020), the sections on managing risks, stress, training, supervision and monitoring. Lone work does not by itself mean more violence, it says, but it leaves people more vulnerable. Guidance, not law: following it is normally enough to comply. The callout is the editors' reading.",
        "HSE INDG73 (rev4, 2020), pjesët për menaxhimin e rreziqeve, stresin, trajnimin, mbikëqyrjen dhe monitorimin. Puna e vetmuar nuk sjell vetvetiu më shumë dhunë, thotë ai, por i lë njerëzit më të pambrojtur. Udhëzim, jo ligj: zakonisht mjafton për të qenë në rregull me ligjin. Kutia është lexim i redaksisë.",
        "HSE INDG73 (rev4, 2020), die Abschnitte zu Risiken, Stress, Schulung, Aufsicht und Überwachung. Alleinarbeit bedeute nicht an sich mehr Gewalt, mache Menschen aber verletzlicher. Eine Anleitung, kein Gesetz: Wer ihr folgt, genügt in der Regel dem Recht. Der Kasten ist die Lesart der Redaktion."),
      source: ["lone-hse-indg73"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("An alarm", "Një alarm", "Ein Alarm,"), x("that is tested", "që provohet", "der geprüft wird")],
      lead: x(
        "Where a lone job needs constant monitoring, German rules allow a personal alarm worn on the body. It counts only if it works where the person works and someone acts at once. The device must also raise an alarm on its own, for example when the wearer falls, stops moving or fails to confirm on time.",
        "Kur një punë e vetmuar kërkon mbikëqyrje të vazhdueshme, rregullat gjermane lejojnë një alarm personal që mbahet në trup. Ai vlen vetëm nëse punon aty ku punon njeriu dhe dikush vepron menjëherë. Pajisja duhet të japë alarm edhe vetë, për shembull kur bartësi bie, nuk lëviz më ose nuk konfirmon në kohë.",
        "Braucht Alleinarbeit ständige Überwachung, erlaubt das deutsche Regelwerk ein am Körper getragenes Personen-Notsignal-Gerät. Es zählt nur, wenn es dort funktioniert, wo gearbeitet wird, und sofort jemand handelt. Das Gerät muss auch selbst Alarm geben, etwa wenn die Person stürzt, sich nicht mehr bewegt oder nicht rechtzeitig quittiert."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("≤ 90 s", "≤ 90 s", "≤ 90 s"), t: x("from a fall or no movement to the alarm at the receiving centre", "nga rënia ose mungesa e lëvizjes deri te alarmi në qendrën marrëse", "vom Sturz oder Stillstand bis zum Alarm in der Empfangszentrale") },
          { n: x("≤ 15 min", "≤ 15 min", "≤ 15 min"), t: x("for a time alarm, when the wearer does not confirm", "për alarmin me kohë, kur bartësi nuk konfirmon", "beim Zeitalarm, wenn die Person nicht quittiert") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("Before work starts", "Para nisjes së punës", "Vor Arbeitsbeginn"), p: x("function test and a look at the device; a faulty one is replaced", "prova e funksionimit dhe një vështrim te pajisja; ajo me defekt zëvendësohet", "Funktionstest und Sichtprüfung; ein mangelhaftes Gerät wird getauscht") },
          { h: x("Technical alarm", "Alarmi teknik", "Technischer Alarm"), p: x("the lone work stops or is watched another way until it is fixed", "puna e vetmuar ndalet ose mbikëqyret ndryshe derisa të rregullohet", "die Alleinarbeit endet oder wird anders überwacht, bis die Störung behoben ist") },
          { h: x("Once a year", "Një herë në vit", "Einmal im Jahr"), p: x("an alarm drill of the whole rescue chain, instruction, inspection", "një ushtrim alarmi i gjithë zinxhirit të shpëtimit, udhëzim, inspektim", "Alarmübung der ganzen Rettungskette, Unterweisung, Prüfung") },
        ] },
      ],
      note: x(
        "DGUV Regel 112-139 (2026), sections 3.3.3 to 3.4.13 and table 5. The radio link is checked on site before use, for example by measuring it, and a trial of several weeks is advised. Every alarm is logged. HSE INDG73 asks the same in plain words: test the systems and procedures regularly.",
        "DGUV Regel 112-139 (2026), seksionet 3.3.3 deri 3.4.13 dhe tabela 5. Lidhja me radio kontrollohet në vend para përdorimit, për shembull duke e matur, dhe këshillohet një provë disajavore. Çdo alarm regjistrohet. HSE INDG73 kërkon të njëjtën gjë me fjalë të thjeshta: provoni rregullisht sistemet dhe procedurat.",
        "DGUV Regel 112-139 (2026), Abschnitte 3.3.3 bis 3.4.13 und Tabelle 5. Die Funkstrecke wird vor dem Einsatz vor Ort geprüft, etwa durch Messung, ein mehrwöchiger Probebetrieb wird empfohlen. Jeder Alarm wird dokumentiert. HSE INDG73 sagt dasselbe schlicht: Systeme und Abläufe regelmäßig testen."),
      source: ["lone-dguv-112-139", "lone-hse-indg73"],
    },
    {
      id: "tool", tool: "/tools/risk-assessment/", more: "deciding-alone-at-night",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The card", "Karta", "Die Karte"), x("for one lone task", "për një detyrë të vetme", "für eine Alleinarbeit")],
      lead: x(
        "Risk Assessment records each hazard of an area with its likelihood, severity, measures in the STOP order, owners and a review date. Working alone is in its eleventh group, with a pointer to the German rule on lone-worker alarms; its example rates a night shift alone in a charging room.",
        "Risk Assessment regjistron çdo rrezik të një zone me gjasat, rëndësinë, masat sipas radhës STOP, përgjegjësit dhe datën e rishikimit. Puna e vetmuar është te grupi i njëmbëdhjetë, me një shenjë te rregulli gjerman për alarmet e punonjësve të vetmuar; shembulli i tij vlerëson një turn nate vetëm në dhomën e karikimit.",
        "Risk Assessment erfasst jede Gefährdung eines Bereichs mit Wahrscheinlichkeit, Schwere, Maßnahmen nach STOP, Verantwortlichen und Prüftermin. Alleinarbeit steht in der elften Gruppe, mit Verweis auf die DGUV-Regel zu Personen-Notsignal-Anlagen; das Beispiel bewertet eine Nachtschicht allein im Laderaum."),
      blocks: [
        { type: "form", items: [
          { h: x("Task and place", "Detyra dhe vendi", "Tätigkeit und Ort"), hint: x("what is done alone, where, when; out of sight and earshot?", "çfarë bëhet vetëm, ku, kur; jashtë syve dhe zërit?", "was allein getan wird, wo, wann; außer Sicht- und Rufweite?") },
          { h: x("Worst outcome", "Rezultati më i keq", "Schlimmste Folge"), hint: x("could the person still act, or not? hazard 1–10", "a mund të veprojë ende njeriu, apo jo? rreziku 1–10", "noch handlungsfähig oder nicht? Gefährdung 1–10") },
          { h: x("Likelihood", "Gjasat", "Wahrscheinlichkeit"), hint: x("has it happened here or in similar work? 1–10", "a ka ndodhur këtu ose në punë të ngjashme? 1–10", "schon hier oder bei ähnlicher Arbeit passiert? 1–10") },
          { h: x("Minutes to help", "Minutat deri te ndihma", "Minuten bis zur Hilfe"), hint: x("who comes, from where, how they find the person", "kush vjen, nga ku, si e gjen njeriun", "wer kommt, woher, wie die Person gefunden wird") },
          { h: x("Contact", "Kontakti", "Kontakt"), hint: x("check-in interval, alarm, who answers it", "intervali i kontaktit, alarmi, kush i përgjigjet", "Meldeintervall, Alarm, wer ihn annimmt") },
          { h: x("Limits and first time", "Kufijtë dhe hera e parë", "Grenzen und erstes Mal"), hint: x("not done alone; accompanied on the first shifts by", "nuk bëhet vetëm; shoqërohet në turnet e para nga", "nicht allein; in den ersten Schichten begleitet von") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, drawn from DGUV Regel 112-139 (2026), annex 3, and HSE INDG73 (2020); it has not been tested. Risk Assessment uses its own scale of likelihood and severity, not the DGUV score; it records the assessment and calls no one. It is not legal advice.",
        "Karta është propozim i redaksisë, i nxjerrë nga DGUV Regel 112-139 (2026), shtojca 3, dhe HSE INDG73 (2020); nuk është provuar. Risk Assessment përdor shkallën e vet të gjasave dhe rëndësisë, jo pikët e DGUV; regjistron vlerësimin dhe nuk thërret askënd. Nuk është këshillë ligjore.",
        "Die Karte ist ein Vorschlag der Redaktion, abgeleitet aus DGUV Regel 112-139 (2026), Anhang 3, und HSE INDG73 (2020); sie ist nicht geprüft. Risk Assessment nutzt eine eigene Skala für Wahrscheinlichkeit und Schwere, nicht den DGUV-Wert; es dokumentiert die Beurteilung und ruft niemanden. Es ist keine Rechtsberatung."),
      source: ["lone-dguv-112-139", "lone-hse-indg73"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
