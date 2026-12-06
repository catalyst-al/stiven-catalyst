// Nga terreni (From the Floor, Aus der Praxis), issue 5, December 2026: The problems that come back. Written in the
// format of the Management Review (lib/weekly/issues), drawn by the same pages under the name of the magazine
// (src/_data/magazine.js). The trend and the research are the editors', from the sources below, most of them checked
// already for the Management Review (Nos. 7, 15, 23, 82); "From the floor" is passages from Stiven Janaqi's own
// essays, shortened, not rewritten. The Albanian draft and its fact check: docs/revista/numri-05.md.
import { x, pc } from "../weekly/common.js";

export default {
  number: 5,
  slug: "nga-terreni-05",
  block: "kpi",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The problems", "Problemet", "Die Probleme,"), x("that come back", "që kthehen", "die wiederkommen")],
  sub: x(
    "Why fixes fade and problems return: clear expectations in figures, the bad week that mends itself, workarounds and victories declared too soon in the research, answers from the floor, and Pareto 80/20.",
    "Pse zgjidhjet shuhen dhe problemet kthehen: pritshmëritë e qarta në shifra, java e keqe që ndreqet vetë, anashkalimet dhe fitoret e shpallura herët në kërkime, përgjigje nga terreni, dhe Pareto 80/20.",
    "Warum Lösungen verblassen und Probleme wiederkommen: klare Erwartungen in Zahlen, die schlechte Woche, die sich selbst behebt, Behelfslösungen und zu früh erklärte Siege in der Forschung, Antworten aus der Praxis und Pareto 80/20."),
  // For Publications and the lists of issues.
  lead: x(
    "The new year often starts with last year's problems. Many of them were fixed once already, and came back.",
    "Viti i ri nis shpesh me problemet e vitit të kaluar. Shumë prej tyre ishin zgjidhur një herë, dhe u kthyen.",
    "Das neue Jahr beginnt oft mit den Problemen des alten. Viele davon waren schon einmal gelöst und sind wiedergekommen."),
  seo: x(
    "Problems that come back: Gallup on clear expectations, regression to the mean, workarounds and fading change in the research, answers from the floor and a Pareto tool.",
    "Problemet që kthehen: Gallup për pritshmëritë e qarta, kthimi drejt mesatares, anashkalimet dhe ndryshimi që shuhet në kërkime, përgjigje nga terreni dhe një mjet Pareto.",
    "Probleme, die wiederkommen: Gallup zu klaren Erwartungen, Regression zur Mitte, Behelfslösungen und verblassender Wandel, Antworten aus der Praxis, ein Pareto-Werkzeug."),
  feature: x(
    "Fewer than half of US employees clearly know what is expected of them at work. Issue 5 follows a problem from the bad week that seems to mend itself to the workaround that hides its cause and the victory declared too soon. Stiven Janaqi answers from the floor, and Pareto 80/20 closes the issue.",
    "Më pak se gjysma e punonjësve në SHBA e dinë qartë çfarë pritet prej tyre në punë. Numri 5 ndjek një problem nga java e keqe që duket sikur ndreqet vetë, te anashkalimi që ia fsheh shkakun dhe te fitorja e shpallur shumë herët. Stiven Janaqi përgjigjet nga terreni, dhe numri mbyllet me Pareto 80/20.",
    "Weniger als die Hälfte der Beschäftigten in den USA weiß klar, was bei der Arbeit von ihnen erwartet wird. Ausgabe 5 folgt einem Problem von der schlechten Woche, die sich scheinbar selbst behebt, über die Behelfslösung, die seine Ursache verdeckt, bis zum zu früh erklärten Sieg. Stiven Janaqi antwortet aus der Praxis; Pareto 80/20 schließt die Ausgabe ab."),
  figure: { n: pc(46), by: "Gallup, 2026", t: x(
    "of US employees strongly agreed in August 2026 that they know what is expected of them at work, against 56% in 2020.",
    "e punonjësve në SHBA ishin plotësisht dakord në gusht 2026 se e dinë çfarë pritet prej tyre në punë, nga 56% që ishin më 2020.",
    "der Beschäftigten in den USA stimmten im August 2026 voll zu, dass sie wissen, was bei der Arbeit von ihnen erwartet wird, gegenüber 56 % im Jahr 2020.") },
  teasers: [
    { page: "trend", kicker: x("Trend of the month", "Trendi i muajit", "Trend des Monats"),
      title: x("Knowing what is expected", "Të dish çfarë pritet", "Wissen, was erwartet wird") },
    { page: "workaround", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Worked around, not solved", "Anashkaluar, jo zgjidhur", "Umgangen, nicht gelöst") },
    { page: "floor", kicker: x("From the floor", "Si e shoh nga terreni", "Aus der Praxis"),
      title: x("Solved today, back tomorrow", "Zgjidhur sot, kthehet nesër", "Heute gelöst, morgen zurück") },
  ],
  sources: [
    { id: "gallup-indicator", by: "Gallup", year: 2026, title: "Indicator: Employee Engagement", url: "https://www.gallup.com/394373/indicator-employee-engagement.aspx" },
    { id: "rtm-kahneman-2002", by: "Daniel Kahneman, Les Prix Nobel 2002, Nobel Foundation", year: 2002, title: "Daniel Kahneman – Biographical", url: "https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/biographical/" },
    { id: "rtm-linden-2013", by: "Ariel Linden, BMC Medical Research Methodology 13", year: 2013, title: "Assessing regression to the mean effects in health care initiatives", url: "https://doi.org/10.1186/1471-2288-13-119" },
    { id: "rtm-morton-torgerson-2003", by: "Veronica Morton & David J. Torgerson, BMJ 326(7398)", year: 2003, title: "Effect of regression to the mean on decision making in health care", url: "https://doi.org/10.1136/bmj.326.7398.1083" },
    { id: "tucker-edmondson-2003", by: "Anita L. Tucker & Amy C. Edmondson, California Management Review 45(2)", year: 2003, title: "Why Hospitals Don't Learn from Failures", url: "https://cmr.berkeley.edu/2003/02/45-2-why-hospitals-dont-learn-from-failures-organizational-and-psychological-dynamics-that-inhibit-system-change" },
    { id: "kotter-1995", by: "John P. Kotter, Harvard Business Review", year: 1995, title: "Leading Change: Why Transformation Efforts Fail", url: "https://hbr.org/1995/05/leading-change-why-transformation-efforts-fail-2" },
    { id: "hughes-2011", by: "Mark Hughes, Journal of Change Management 11(4)", year: 2011, title: "Do 70 Per Cent of All Organizational Change Initiatives Really Fail?", url: "https://doi.org/10.1080/14697017.2011.630506", via: "Abstract (University of Brighton)" },
    { id: "juran-1974", by: "Joseph M. Juran, Juran Institute", year: 1974, title: "The Non-Pareto Principle; Mea Culpa", url: "https://www.juran.com/wp-content/uploads/2021/03/The-Non-Pareto-Principle-1974.pdf" },
  ],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "The new year often starts with last year's problems: the same delays, the same damage, the same complaints. This issue asks why a problem that was fixed comes back, and what a manager can check before calling it solved.",
        "Viti i ri nis shpesh me problemet e vitit të kaluar: të njëjtat vonesa, të njëjtat dëme, të njëjtat ankesa. Ky numër pyet pse kthehet një problem që ishte zgjidhur, dhe çfarë mund të kontrollojë një menaxher para se ta quajë të zgjidhur.",
        "Das neue Jahr beginnt oft mit den Problemen des alten: dieselben Verspätungen, dieselben Schäden, dieselben Beschwerden. Diese Ausgabe fragt, warum ein gelöstes Problem wiederkommt und was eine Führungskraft prüfen kann, bevor sie es gelöst nennt."),
      body: x(
        "In August 2026 only 46% of US employees strongly agreed that they know what is expected of them at work, down from 56% in 2020. A bad week is often followed by a better one whatever the manager does, and the fix gets the credit. Nurses in nine hospitals kept the work going around 93% of the problems they met, and the causes stayed. Kotter warns against declaring victory too soon. Stiven Janaqi answers from the floor, and Pareto 80/20 closes the issue.",
        "Në gusht 2026, vetëm 46% e punonjësve në SHBA ishin plotësisht dakord se e dinë çfarë pritet prej tyre në punë, nga 56% që ishin më 2020. Një javë e keqe pasohet shpesh nga një më e mirë, çfarëdo që të bëjë menaxheri, dhe merita i shkon masës. Infermieret në nëntë spitale e çuan punën përpara duke anashkaluar 93% të problemeve që hasën, dhe shkaqet mbetën. Kotter-i paralajmëron kundër fitores së shpallur shumë herët. Stiven Janaqi përgjigjet nga terreni, dhe numri mbyllet me Pareto 80/20.",
        "Im August 2026 stimmten nur 46 % der Beschäftigten in den USA voll zu, dass sie wissen, was bei der Arbeit von ihnen erwartet wird, gegenüber 56 % im Jahr 2020. Auf eine schlechte Woche folgt oft eine bessere, was die Führungskraft auch tut, und die Maßnahme bekommt das Verdienst. Pflegekräfte in neun Krankenhäusern hielten die Arbeit bei 93 % der Probleme mit Behelfslösungen am Laufen, und die Ursachen blieben. Kotter warnt davor, den Sieg zu früh zu erklären. Stiven Janaqi antwortet aus der Praxis, und Pareto 80/20 schließt die Ausgabe."),
    },
    {
      id: "trend",
      kicker: x("Trend of the month", "Trendi i muajit", "Trend des Monats"),
      title: [x("Knowing what", "Të dish çfarë", "Wissen, was"), x("is expected", "pritet", "erwartet wird")],
      lead: x(
        "Gallup asks US employees whether they know what is expected of them at work. In August 2026, 46% strongly agreed, against 56% in 2020 and a high of 61% in 2015.",
        "Gallup-i i pyet punonjësit në SHBA nëse e dinë çfarë pritet prej tyre në punë. Në gusht 2026, 46% ishin plotësisht dakord, nga 56% më 2020 dhe 61% më 2015, niveli më i lartë.",
        "Gallup fragt Beschäftigte in den USA, ob sie wissen, was bei der Arbeit von ihnen erwartet wird. Im August 2026 stimmten 46 % voll zu, gegenüber 56 % im Jahr 2020 und dem Höchstwert von 61 % im Jahr 2015."),
      blocks: [
        { type: "line", alert: true, min: 40, max: 60, ticks: [40, 50, 60], height: 112, source: ["gallup-indicator"],
          label: x("US employees who strongly agree they know what is expected of them at work", "Punonjës në SHBA plotësisht dakord se e dinë çfarë pritet prej tyre në punë", "Beschäftigte in den USA, die voll zustimmen, zu wissen, was bei der Arbeit von ihnen erwartet wird"),
          points: [
            { k: "2016", v: 56, n: pc(56) },
            { k: "2018", v: 57, n: pc(57) },
            { k: "2020", v: 56, n: pc(56) },
            { k: "2022", v: 46, n: pc(46) },
            { k: "2024", v: 45, n: pc(45) },
            { k: "2026", v: 46, n: pc(46) },
          ] },
        { type: "p", text: x(
          "Since mid-2021 every reading has stayed between 44% and 51%. In the same survey, only 35% strongly agree that they have the materials and equipment they need to do their work right.",
          "Që nga mesi i vitit 2021, çdo matje ka mbetur mes 44% dhe 51%. Në të njëjtin sondazh, vetëm 35% janë plotësisht dakord se kanë materialet dhe pajisjet që u duhen për ta bërë punën siç duhet.",
          "Seit Mitte 2021 lag jeder Messwert zwischen 44 % und 51 %. In derselben Umfrage stimmen nur 35 % voll zu, dass sie die Materialien und die Ausrüstung haben, die sie brauchen, um ihre Arbeit richtig zu machen.") },
        { type: "callout", reading: true, text: x(
          "A problem comes back most easily where the standard was never clear. People cannot hold a line they cannot see.",
          "Një problem kthehet më lehtë aty ku standardi nuk ka qenë kurrë i qartë. Njerëzit nuk mund ta mbajnë një vijë që nuk e shohin.",
          "Ein Problem kommt am leichtesten dort zurück, wo der Standard nie klar war. Menschen können keine Linie halten, die sie nicht sehen.") },
      ],
      note: x(
        "Yearly readings to 2020; for 2022 and 2024 the November reading, for 2026 the August one. What employees report themselves. Read on Gallup's indicator page in December 2026.",
        "Matjet vjetore deri më 2020; për 2022 dhe 2024 matja e nëntorit, për 2026 ajo e gushtit. Ajo që raportojnë vetë punonjësit. Lexuar te faqja e treguesit të Gallup-it në dhjetor 2026.",
        "Jahreswerte bis 2020; für 2022 und 2024 der Wert vom November, für 2026 der vom August. Eigene Angaben der Beschäftigten. Gelesen auf Gallups Indikatorseite im Dezember 2026."),
      source: ["gallup-indicator"],
    },
    {
      id: "regression",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The bad week", "Java e keqe", "Die schlechte Woche,"), x("that mends itself", "që ndreqet vetë", "die sich selbst behebt")],
      lead: x(
        "A flight instructor once told Daniel Kahneman that cadets he praised usually did worse the next time, and cadets he shouted at did better. Kahneman saw that the observation was right and the conclusion wrong: after an extreme result, the next one tends to lie closer to the usual level.",
        "Një instruktor fluturimi i tha dikur Daniel Kahneman-it se kadetët që i lavdëronte zakonisht bënin më keq herën tjetër, dhe ata që u bërtiste bënin më mirë. Kahneman-i pa se vëzhgimi ishte i saktë dhe përfundimi i gabuar: pas një rezultati ekstrem, tjetri priret të bjerë më afër nivelit të zakonshëm.",
        "Ein Fluglehrer sagte Daniel Kahneman einmal, Kadetten, die er lobte, machten es beim nächsten Mal meist schlechter, die er anschrie, besser. Kahneman sah: Die Beobachtung stimmte, der Schluss nicht. Nach einem extremen Ergebnis liegt das nächste meist näher am üblichen Niveau."),
      blocks: [
        { type: "quote", text: x(
          "We are statistically punished for rewarding others and rewarded for punishing them.",
          "Statistikisht ndëshkohemi kur shpërblejmë të tjerët dhe shpërblehemi kur i ndëshkojmë.",
          "Wir werden statistisch dafür bestraft, andere zu belohnen, und dafür belohnt, sie zu bestrafen.") },
        { type: "figures", compact: true, source: ["rtm-linden-2013", "rtm-morton-torgerson-2003"], items: [
          { n: x("+8.3", "+8,3", "+8,3"), t: x("points for the 34 people in a control group who started below the high-risk cut-off, with no help at all; the rest stayed level (2013)", "pikë për 34 njerëzit e një grupi kontrolli që nisën nën kufirin e rrezikut të lartë, pa asnjë ndihmë; të tjerët mbetën në të njëjtin nivel (2013)", "Punkte für die 34 Personen einer Kontrollgruppe, die unter der Hochrisikogrenze begannen, ganz ohne Hilfe; die übrigen blieben gleich (2013)") },
          { n: x(">80%", ">80%", ">80 %"), t: x("of women whose bone density fell in the first year of treatment gained in the second, with no change in treatment (2003)", "e grave, dendësia e kockave të të cilave ra në vitin e parë të trajtimit, u rrit në të dytin, pa ndryshuar trajtimin (2003)", "der Frauen, deren Knochendichte im ersten Behandlungsjahr sank, legten im zweiten zu, ohne Änderung der Behandlung (2003)") },
        ] },
        { type: "callout", reading: true, text: x(
          "A bad week is often followed by a better one, whatever the manager does. The fix gets the credit, and the cause stays where it was.",
          "Një javë e keqe pasohet shpesh nga një më e mirë, çfarëdo që të bëjë menaxheri. Merita i shkon masës, dhe shkaku mbetet aty ku ishte.",
          "Auf eine schlechte Woche folgt oft eine bessere, was die Führungskraft auch tut. Die Maßnahme bekommt das Verdienst, und die Ursache bleibt, wo sie war.") },
      ],
      note: x(
        "Kahneman's own account in his Nobel autobiography (2002); the quote is shortened, the translations are ours. Control group: mean score 36.7, then 44.9, three months apart. Bone density as Morton & Torgerson report it from a 2000 study we did not see. All three read in the full text.",
        "Rrëfimi i vetë Kahneman-it në autobiografinë e Nobelit (2002); citimi është i shkurtuar, përkthimet janë tonat. Grupi i kontrollit: rezultati mesatar 36,7, pastaj 44,9, me tre muaj diferencë. Dendësia e kockave siç e raportojnë Morton & Torgerson nga një studim i vitit 2000 që nuk e pamë. Të treja të lexuara në tekstin e plotë.",
        "Kahnemans eigene Darstellung in seiner Nobel-Autobiografie (2002); das Zitat ist gekürzt, die Übersetzungen stammen von uns. Kontrollgruppe: mittlerer Wert 36,7, dann 44,9, im Abstand von drei Monaten. Knochendichte, wie Morton & Torgerson sie aus einer Studie von 2000 berichten, die wir nicht gesehen haben. Alle drei im Volltext gelesen."),
      source: ["rtm-kahneman-2002", "rtm-linden-2013", "rtm-morton-torgerson-2003"],
    },
    {
      id: "workaround",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Worked around,", "Anashkaluar,", "Umgangen,"), x("not solved", "jo zgjidhur", "nicht gelöst")],
      lead: x(
        "Anita Tucker and Amy Edmondson followed nurses in nine hospitals and recorded what they did when a failure blocked their work. For 93% of the problems the rule was: do what it takes to carry on with the task, no more, no less.",
        "Anita Tucker dhe Amy Edmondson ndoqën infermieret në nëntë spitale dhe shënuan çfarë bënin kur një dështim u bllokonte punën. Për 93% të problemeve, rregulli ishte: bëj aq sa duhet për ta vazhduar detyrën, as më shumë, as më pak.",
        "Anita Tucker und Amy Edmondson begleiteten Pflegekräfte in neun Krankenhäusern und hielten fest, was sie taten, wenn ein Fehler ihre Arbeit blockierte. Bei 93 % der Probleme galt die Regel: Tu, was nötig ist, um mit der Aufgabe weiterzumachen, nicht mehr und nicht weniger."),
      blocks: [
        { type: "stats", cols: 3, items: [
          { n: "239", t: x("hours of observation on the wards", "orë vëzhgim në pavijone", "Stunden Beobachtung auf den Stationen") },
          { n: "26", t: x("nurses followed through their shifts", "infermiere të ndjekura gjatë turneve", "Pflegekräfte durch ihre Schichten begleitet") },
          { n: "194", t: x("failures met during the observations", "dështime të hasura gjatë vëzhgimeve", "Fehler, auf die sie dabei stießen") },
        ] },
        { type: "donut", v: 7, n: pc(7), source: ["tucker-edmondson-2003"], t: x(
          "of the nurses' responses drew attention to the failure, so that someone could look into its cause and stop it coming back.",
          "e reagimeve të infermiereve i tërhoqën vëmendjen dështimit, që dikush të mund t'i shqyrtonte shkakun dhe ta ndalte të kthehej.",
          "der Reaktionen der Pflegekräfte machten auf den Fehler aufmerksam, damit jemand seiner Ursache nachgehen und verhindern konnte, dass er wiederkommt.") },
        { type: "callout", reading: true, text: x(
          "A workaround gets one shift through the problem. It also hides the problem from everyone who could stop it coming back.",
          "Anashkalimi e nxjerr turnin nga halli. Por njëkohësisht e fsheh problemin nga të gjithë ata që mund ta ndalnin të kthehej.",
          "Eine Behelfslösung bringt eine Schicht über das Problem hinweg. Zugleich verbirgt sie es vor allen, die verhindern könnten, dass es wiederkommt.") },
      ],
      note: x(
        "US hospitals, published in 2003. The authors counted any response that drew attention to the failure as second-order problem solving, on purpose a lenient test. Read in the full text.",
        "Spitale në SHBA, botuar më 2003. Autoret numëruan si zgjidhje të rendit të dytë çdo reagim që i tërhoqi vëmendjen dështimit, me qëllim një provë e butë. Lexuar në tekstin e plotë.",
        "Krankenhäuser in den USA, veröffentlicht 2003. Die Autorinnen zählten jede Reaktion, die auf den Fehler aufmerksam machte, als Problemlösung zweiter Ordnung, bewusst ein milder Maßstab. Gelesen im Volltext."),
      source: ["tucker-edmondson-2003"],
    },
    {
      id: "fade",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Victory,", "Fitorja,", "Der Sieg,"), x("declared too soon", "e shpallur herët", "zu früh erklärt")],
      lead: x(
        "Over a decade John Kotter watched more than 100 companies try to change. Two of the eight errors he found come at the end: declaring victory too soon, and not anchoring the changes in the company's culture.",
        "Për një dekadë, John Kotter-i ndoqi mbi 100 kompani që u përpoqën të ndryshonin. Dy nga tetë gabimet që gjeti vijnë në fund: fitorja e shpallur shumë herët, dhe ndryshimet që nuk ngulen në kulturën e kompanisë.",
        "Über ein Jahrzehnt beobachtete John Kotter mehr als 100 Unternehmen, die sich verändern wollten. Zwei der acht Fehler, die er fand, kommen am Ende: den Sieg zu früh erklären und die Veränderungen nicht in der Unternehmenskultur verankern."),
      blocks: [
        { type: "quote", text: x(
          "Until changes sink deeply into a company's culture, … new approaches are fragile and subject to regression.",
          "Derisa ndryshimet të zënë rrënjë thellë në kulturën e kompanisë, … qasjet e reja janë të brishta dhe mund të kthehen pas.",
          "Bis Veränderungen tief in die Kultur eines Unternehmens eingesunken sind, … sind neue Ansätze zerbrechlich und anfällig für Rückschritte.") },
        { type: "figures", compact: true, items: [
          { n: "100+", t: x("companies Kotter watched over a decade; an observation, not published data (1995)", "kompani që Kotter-i ndoqi për një dekadë; vëzhgim, jo të dhëna të botuara (1995)", "Unternehmen, die Kotter über ein Jahrzehnt beobachtete; eine Beobachtung, keine veröffentlichten Daten (1995)") },
          { n: "5", t: x("published sources for “70% of change fails”, reviewed in 2011: none rests on valid and reliable evidence", "burime të botuara për “70% e ndryshimeve dështojnë”, të shqyrtuara më 2011: asnjëri nuk mbështetet në prova të vlefshme e të besueshme", "veröffentlichte Quellen für „70 % aller Veränderungen scheitern“, 2011 geprüft: keine stützt sich auf valide und verlässliche Belege") },
        ] },
        { type: "callout", reading: true, text: x(
          "How many changes fail, nobody has measured. That a fix can slide back once attention moves on is the risk worth planning for.",
          "Sa ndryshime dështojnë, nuk e ka matur askush. Që një zgjidhje mund të rrëshqasë mbrapsht sapo vëmendja kalon gjetiu, ky është rreziku për të cilin ia vlen të planifikosh.",
          "Wie viele Veränderungen scheitern, hat niemand gemessen. Dass eine Lösung zurückrutschen kann, sobald die Aufmerksamkeit weiterzieht, ist das Risiko, für das sich die Planung lohnt.") },
      ],
      note: x(
        "Kotter read in the full text (HBR reprint); the quote is shortened, the translations are ours. Hughes: abstract only. The popular “70% of change programmes fail” has no solid source; it appears here only as a claim that was checked.",
        "Kotter-i i lexuar në tekstin e plotë (ribotimi i HBR); citimi është i shkurtuar, përkthimet janë tonat. Hughes: vetëm abstrakti. Shifra e përhapur “70% e programeve të ndryshimit dështojnë” nuk ka burim të fortë; këtu del vetëm si pohim që u kontrollua.",
        "Kotter im Volltext gelesen (HBR-Nachdruck); das Zitat ist gekürzt, die Übersetzungen stammen von uns. Hughes: nur das Abstract. Die verbreiteten „70 % der Veränderungsprogramme scheitern“ haben keine solide Quelle; sie erscheinen hier nur als geprüfte Behauptung."),
      source: ["kotter-1995", "hughes-2011"],
    },
    {
      id: "floor",
      kicker: x("From the floor", "Si e shoh nga terreni", "Aus der Praxis"),
      title: [x("Solved today,", "Zgjidhur sot,", "Heute gelöst,"), x("back tomorrow", "kthehet nesër", "morgen zurück")],
      lead: x(
        "Stiven Janaqi has been a Team Leader and an Area Manager in last-mile logistics and works today as a Night Auditor in hospitality.",
        "Stiven Janaqi ka qenë Team Leader dhe Area Manager në logjistikën e miljes së fundit, dhe sot punon si Night Auditor në hoteleri.",
        "Stiven Janaqi war Team Leader und Area Manager in der Last-Mile-Logistik und arbeitet heute als Night Auditor in der Hotellerie."),
      blocks: [
        { type: "qa", sign: "Stiven Janaqi", items: [
          { q: x("Why does a problem come back after it seemed solved?", "Pse kthehet një problem pasi dukej i zgjidhur?", "Warum kommt ein Problem zurück, nachdem es gelöst schien?"), a: [
            x("In my opinion, a percentage can move without anyone understanding the process. You can put pressure on the team where the damage is reported and make it the topic every morning, and the number may come down for a while. But if the trolley is filled the same way, the load is organised the same way and the standard stays just as unclear, the damage will come back as soon as attention moves elsewhere.", "Për mendimin tim, një përqindje mund të lëvizë edhe pa e kuptuar njeri procesin. Mund t'i bësh presion ekipit ku raportohet dëmi dhe ta kthesh në temë çdo mëngjes, dhe numri ndoshta ulet për njëfarë kohe. Por nëse karroca mbushet njësoj, ngarkesa organizohet njësoj dhe standardi mbetet po aq i paqartë, dëmi do të kthehet sapo vëmendja të kalojë diku tjetër.", "Meiner Meinung nach kann sich eine Quote bewegen, ohne dass jemand den Prozess verstanden hat. Man kann Druck auf das Team machen, bei dem der Schaden gemeldet wird, und ihn jeden Morgen zum Thema machen. Die Zahl sinkt dann vielleicht eine Zeit lang. Wird der Rollwagen aber genauso beladen, die Ladung genauso organisiert und bleibt der Standard genauso unklar, kommt der Schaden zurück, sobald sich die Aufmerksamkeit anderem zuwendet."),
            x("I believe an improvement is at risk when it depends only on the person who started it, instead of becoming part of the everyday way of working.", "Besoj se një përmirësim rrezikon kur varet vetëm nga personi që e nisi, në vend që të bëhet pjesë e mënyrës së përditshme të punës.", "Ich glaube, eine Verbesserung ist gefährdet, wenn sie allein an der Person hängt, die sie angestoßen hat, statt in die tägliche Arbeitsweise einzugehen."),
          ] },
          { q: x("What goes wrong when a manager reacts to a single bad day?", "Çfarë shkon keq kur një menaxher reagon ndaj një dite të vetme të keqe?", "Was geht schief, wenn eine Führungskraft auf einen einzelnen schlechten Tag reagiert?"), a: [
            x("In my view, a bad day can be misread in two opposite ways. The first treats every bad day as a problem. A rule gets changed, a check gets added, a meeting gets called. The next day the number is back to normal, and the measure seems to have worked. But it might have come back by itself, and now the process carries one more rule that nobody knows the reason for.", "Për mendimin tim, një ditë e keqe mund të keqlexohet në dy mënyra të kundërta. Gabimi i parë e trajton çdo ditë të keqe si problem. Ndryshohet një rregull, shtohet një kontroll, thirret një mbledhje. Të nesërmen numri kthehet në normë dhe duket sikur masa dha efekt. Por ndoshta do të ishte kthyer vetë, dhe tani procesi ka një rregull më shumë, që askush nuk e di pse ekziston.", "Einen schlechten Tag kann man, so sehe ich es, auf zwei entgegengesetzte Arten falsch lesen. Der erste Fehler behandelt jeden schlechten Tag als Problem. Man ändert eine Regel, führt eine Kontrolle ein, setzt eine Besprechung an. Am nächsten Tag ist die Zahl wieder normal, und die Maßnahme scheint gewirkt zu haben. Vielleicht wäre sie aber auch von selbst zurückgegangen, und nun hat der Prozess eine Regel mehr, deren Grund niemand kennt."),
            x("If we change the rules after every fluctuation, we risk creating more instability than improvement.", "Nëse ndryshojmë rregullat pas çdo luhatjeje, rrezikojmë të krijojmë më shumë paqëndrueshmëri sesa përmirësim.", "Wenn wir die Regeln nach jeder Schwankung ändern, riskieren wir mehr Instabilität als Verbesserung."),
          ] },
          { q: x("Where does the analysis of a recurring problem go wrong?", "Ku shkon keq analiza e një problemi që përsëritet?", "Wo geht die Analyse eines wiederkehrenden Problems schief?"), a: [
            x("That is what makes Pareto such a strong tool, and such a dangerous one. Pareto does not give you the truth if the data you feed it does not describe the truth.", "Kjo e bën Pareto-n një mjet kaq të fortë, dhe kaq të rrezikshëm. Pareto nuk të jep të vërtetën nëse të dhënat që i jep nuk e përshkruajnë të vërtetën.", "Das macht Pareto zu einem so starken Werkzeug und zugleich zu einem so gefährlichen. Pareto liefert nicht die Wahrheit, wenn die Daten, mit denen man es füttert, die Wahrheit nicht beschreiben."),
            x("When the only answer an analysis gives is “the employee was careless”, very often the analysis has ended too early. If tomorrow you put the next person into the same process and the same mistake can happen with them, you have not changed the system. You have only changed the name in the report.", "Kur e vetmja përgjigje që jep një analizë është “punonjësi ishte i pakujdesshëm”, shumë shpesh analiza ka mbaruar para kohe. Nëse nesër në të njëjtin proces vjen personi tjetër dhe i njëjti gabim mund t'i ndodhë edhe atij, nuk e ke ndryshuar sistemin. Ke ndërruar vetëm emrin në raport.", "Lautet die einzige Antwort einer Analyse „Der Mitarbeiter war unaufmerksam“, hat die Analyse sehr oft zu früh aufgehört. Wenn morgen die nächste Person in denselben Prozess kommt und ihr derselbe Fehler passieren kann, haben Sie das System nicht verändert. Sie haben nur den Namen im Bericht geändert."),
          ] },
        ] },
        { type: "callout", label: x("A question for you", "Pyetja për ty", "Eine Frage an Sie"), text: x(
          "Which problem on your list came back this year, and what in the process has changed since it was first “solved”?",
          "Cili problem në listën tënde u kthye këtë vit, dhe çfarë ka ndryshuar në proces që kur u “zgjidh” herën e parë?",
          "Welches Problem auf Ihrer Liste ist dieses Jahr wiedergekommen, und was hat sich am Prozess geändert, seit es zum ersten Mal „gelöst“ wurde?") },
      ],
      note: x(
        "The questions are the editors'. The answers are passages from Stiven Janaqi's essays “How we worked with damage”, “When improvement fades”, “A bad day or a problem?” and “Pareto and 5 Why in practice”, shortened, not rewritten.",
        "Pyetjet janë të redaksisë. Përgjigjet janë pjesë nga esetë e Stiven Janaqit “Si punonim me dëmet”, “Kur përmirësimi shuhet”, “Një ditë e keqe apo një problem?” dhe “Pareto dhe 5 Why në praktikë”, të shkurtuara, jo të rishkruara.",
        "Die Fragen stammen von der Redaktion. Die Antworten sind Passagen aus Stiven Janaqis Essays „Wie wir mit Schäden gearbeitet haben“, „Wenn Verbesserung verblasst“, „Ein schlechter Tag oder ein Problem?“ und „Pareto und 5 Why in der Praxis“, gekürzt, nicht umgeschrieben."),
    },
    {
      id: "tool", tool: "/tools/pareto/", more: "pareto-and-5-why-in-practice",
      kicker: x("Tool of the month", "Mjeti i muajit", "Werkzeug der Ausgabe"),
      title: [x("Pareto", "Pareto", "Pareto"), x("80/20", "80/20", "80/20")],
      lead: x(
        "In the mid-1920s a young engineer, Joseph Juran, noticed that quality defects are not equally frequent. Pareto 80/20 ranks your causes from a template, a CSV or an Excel file and highlights those that bring the total to 80%. Split the data on a date, and it shows before and after: whether the fix held.",
        "Në mesin e viteve '20, një inxhinier i ri, Joseph Juran, vuri re se defektet e cilësisë nuk shfaqen njësoj shpesh. Pareto 80/20 i rendit shkaqet e tua nga një shabllon, një CSV ose një skedar Excel dhe nxjerr në pah ato që e çojnë totalin në 80%. Ndaje të dhënat në një datë, dhe tregon para dhe pas: nëse zgjidhja u mbajt.",
        "Mitte der 1920er-Jahre bemerkte ein junger Ingenieur, Joseph Juran, dass Qualitätsfehler nicht gleich häufig auftreten. Pareto 80/20 ordnet Ihre Ursachen aus einer Vorlage, einer CSV- oder Excel-Datei und hebt die hervor, die zusammen 80 % ausmachen. Teilen Sie die Daten an einem Datum, zeigt es vorher und nachher: ob die Lösung gehalten hat."),
      blocks: [
        { type: "rows", compact: true, label: x("Before you trust the chart", "Para se t'i besosh grafikut", "Bevor Sie dem Diagramm trauen"), items: [
          { h: x("A fixed cause list", "Një listë e fiksuar shkaqesh", "Eine feste Ursachenliste"), p: x("everyone picks from the same names", "të gjithë zgjedhin nga të njëjtat emra", "alle wählen aus denselben Namen") },
          { h: x("The cause, not the symptom", "Shkaku, jo simptoma", "Die Ursache, nicht das Symptom"), p: x("“delay” is a symptom; “late loading” is a cause", "“vonesa” është simptomë; “ngarkimi i vonë” është shkak", "„Verspätung“ ist ein Symptom, „späte Beladung“ eine Ursache") },
          { h: x("“Other” under 10%", "“Të tjera” nën 10%", "„Sonstiges“ unter 10 %"), p: x("if it grows, the list is missing a name", "nëse rritet, listës i mungon një emër", "wächst es, fehlt der Liste ein Name") },
          { h: x("Enough data", "Të dhëna të mjaftueshme", "Genug Daten"), p: x("from about 50 events or 2–4 weeks", "nga rreth 50 ngjarje ose 2–4 javë", "ab etwa 50 Ereignissen oder 2–4 Wochen") },
          { h: x("Causes, not culprits", "Shkaqe, jo fajtorë", "Ursachen, keine Schuldigen"), p: x("IDs instead of names", "ID në vend të emrave", "IDs statt Namen") },
        ] },
        { type: "quote", text: x(
          "Pareto shows where to start. Why the cause is there is the next question, for 5 Whys.",
          "Pareto tregon ku të nisësh. Pse është aty shkaku, kjo është pyetja tjetër, për 5 Whys.",
          "Pareto zeigt, wo Sie ansetzen. Warum die Ursache da ist, ist die nächste Frage, für 5 Whys.") },
      ],
      note: x(
        "Juran's paper of 1974, read in the full text; there he also admits that Pareto's name was the wrong one for the principle. The five checks come from the tool's own guidance. The top cause can go on to 5 Whys (/tools/five-whys/). Files are read in the browser; nothing is uploaded.",
        "Punimi i Juran-it i vitit 1974, i lexuar në tekstin e plotë; aty ai pranon edhe se emri i Pareto-s ishte i gabuar për parimin. Pesë kontrollet vijnë nga udhëzimet e vetë mjetit. Shkaku kryesor mund të çohet te 5 Whys (/tools/five-whys/). Skedarët lexohen në shfletues; asgjë nuk ngarkohet.",
        "Jurans Aufsatz von 1974, im Volltext gelesen; dort räumt er auch ein, dass Paretos Name für das Prinzip der falsche war. Die fünf Prüfungen stammen aus den Hinweisen des Werkzeugs selbst. Die wichtigste Ursache kann weiter zu 5 Whys (/tools/five-whys/). Dateien werden im Browser gelesen; nichts wird hochgeladen."),
      source: ["juran-1974"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
