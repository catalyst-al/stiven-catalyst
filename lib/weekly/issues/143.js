// Management Review, No. 143: The four-day week, what the trials show: the UK pilot of 2022, what changed for its
// employees, how firms organised the day off and Iceland's shorter days, a randomised trial of shorter hours in Sweden,
// the German pilot two years on, and an A3 sheet for a pilot of one's own. Block: Strategy.
// Facts and their sources: docs/revista/management-review-nr-143.md. Read in full: the Autonomy report on the UK pilot
// (February 2023), Haraldsson & Kellam on the Icelandic trials (Alda & Autonomy, June 2021), Schiller et al. (2017,
// Scandinavian Journal of Work, Environment & Health, open PDF), and the two reports by Backmann et al. on the German
// pilot (Intraprenör & University of Münster, 2024 and the follow-up of 2026). Not used: Fan et al. on the
// international trials (Nature Human Behaviour, 2025), behind a paywall; only the abstract could be read.
// Overtime is No. 102, output per hour No. 98, pilots and experiments No. 69, meetings No. 13, hours awake No. 89; the
// four-day takt of No. 53 is unrelated. Not repeated.
import { x, pc } from "../common.js";

// "4.86" in English, "4,86" in Albanian and German.
const dec = (n) => x(n, n.replace(/\./g, ","), n.replace(/\./g, ","));

export default {
  number: 143,
  block: "strategy",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The four-day week:", "Java me katër ditë:", "Die Viertagewoche:"), x("what the trials show", "çfarë tregojnë provat", "was die Versuche zeigen")],
  sub: x(
    "The UK pilot of 2022 and what changed for its employees, four ways to organise the day off and Iceland's shorter days, a randomised trial in Sweden, the German pilot two years on, and an A3 sheet for a pilot of one's own.",
    "Prova britanike e 2022 dhe çfarë ndryshoi për punonjësit, katër mënyra për ta organizuar ditën e lirë dhe ditët më të shkurtra të Islandës, një provë me short në Suedi, prova gjermane pas dy vjetësh, dhe një fletë A3 për një pilot tëndin.",
    "Der britische Versuch von 2022 und was sich für die Beschäftigten änderte, vier Wege, den freien Tag zu organisieren, und Islands kürzere Tage, ein Zufallsversuch in Schweden, der deutsche Pilot zwei Jahre danach und ein A3-Blatt für einen eigenen Pilot."),
  seo: x(
    "The four-day week: the UK pilot of 2022, Iceland's shorter days, a randomised trial in Sweden, the German pilot two years on, and an A3 sheet for a pilot.",
    "Java me katër ditë: prova britanike e 2022, Islanda, një provë me short në Suedi, prova gjermane pas dy vjetësh, dhe një fletë A3 për pilotin.",
    "Die Viertagewoche: der britische Versuch 2022, Island, ein Zufallsversuch in Schweden, der deutsche Pilot nach zwei Jahren und ein A3-Blatt."),
  feature: x(
    "The four-day week has moved from slogan to pilot. Issue 143 reads the reports in full: what changed in the UK pilot of 2022 and what its data cannot show, how firms organised the day off, why Iceland cut hours rather than days, what a Swedish trial with a control group found on sleep and stress, what the German pilot looked like two years later, and ends with an A3 sheet for a pilot of one's own.",
    "Java me katër ditë ka kaluar nga slogani te piloti. Numri 143 i lexon raportet të plota: çfarë ndryshoi në provën britanike të 2022 dhe çfarë nuk mund të tregojnë të dhënat e saj, si e organizuan firmat ditën e lirë, pse Islanda shkurtoi orët dhe jo ditët, çfarë gjeti një provë suedeze me grup kontrolli për gjumin dhe stresin, si dukej piloti gjerman pas dy vjetësh, dhe mbyllet me një fletë A3 për një pilot tëndin.",
    "Die Viertagewoche ist vom Schlagwort zum Pilotversuch geworden. Ausgabe 143 liest die Berichte vollständig: was sich im britischen Versuch 2022 änderte und was seine Daten nicht zeigen können, wie Firmen den freien Tag organisierten, warum Island Stunden statt Tage kürzte, was ein schwedischer Versuch mit Kontrollgruppe zu Schlaf und Stress fand, wie der deutsche Pilot zwei Jahre später aussah, und endet mit einem A3-Blatt für einen eigenen Pilot."),
  figure: { n: x("56 of 61", "56 nga 61", "56 von 61"), by: "Autonomy, 2023", t: x(
    "companies in the UK pilot of 2022 were continuing with the four-day week when it ended; 18 said the change was permanent.",
    "kompani në provën britanike të 2022 po vazhdonin me javën me katër ditë kur ajo mbaroi; 18 thanë se ndryshimi ishte i përhershëm.",
    "Unternehmen im britischen Versuch von 2022 machten am Ende mit der Viertagewoche weiter; 18 erklärten die Änderung für dauerhaft.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Same pay, one day less", "E njëjta pagë, një ditë më pak", "Gleicher Lohn, ein Tag weniger") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("A trial with a control group", "Një provë me grup kontrolli", "Ein Versuch mit Kontrollgruppe") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("An A3 for the pilot", "Një A3 për pilotin", "Ein A3 für den Pilot") },
  ],
  sources: ["fourday-uk-2023", "fourday-iceland-2021", "fourday-schiller-2017", "fourday-backmann-2024", "fourday-backmann-2026"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Few ideas about work have spread as fast as the four-day week. Most of what is known comes from pilots in firms that volunteered for them, measured over a few months. This issue reads the reports in full and asks what they show, what they cannot show, and what a manager should settle before the first day off.",
        "Pak ide për punën janë përhapur aq shpejt sa java me katër ditë. Pjesa më e madhe e asaj që dihet vjen nga pilotë në firma që u paraqitën vetë, të matur për pak muaj. Ky numër i lexon raportet të plota dhe pyet çfarë tregojnë, çfarë nuk mund të tregojnë, dhe çfarë duhet të sqarojë një menaxher para ditës së parë të lirë.",
        "Wenige Ideen über Arbeit haben sich so schnell verbreitet wie die Viertagewoche. Das meiste Wissen stammt aus Piloten in Firmen, die sich selbst meldeten, gemessen über wenige Monate. Diese Ausgabe liest die Berichte vollständig und fragt, was sie zeigen, was sie nicht zeigen können und was eine Führungskraft vor dem ersten freien Tag klären sollte."),
      body: x(
        "In the UK pilot of 2022, 56 of 61 firms kept the shorter week, and most employees reported less burnout, though the pace of work rose. The firms built different models; Iceland cut hours, not days. A Swedish trial drew lots and found better sleep. The German pilot was asked again two years later. An A3 sheet closes the issue.",
        "Në provën britanike të 2022, 56 nga 61 firma e mbajtën javën më të shkurtër, dhe shumica e punonjësve thanë se kishin më pak rraskapitje, ndonëse ritmi i punës u rrit. Firmat ndërtuan modele të ndryshme; Islanda shkurtoi orët, jo ditët. Një provë suedeze hodhi short dhe gjeti gjumë më të mirë. Piloti gjerman u pyet sërish pas dy vjetësh. Një fletë A3 e mbyll numrin.",
        "Im britischen Versuch von 2022 behielten 56 von 61 Firmen die kürzere Woche, und die meisten Beschäftigten berichteten weniger Burnout, obwohl das Arbeitstempo stieg. Die Firmen bauten verschiedene Modelle; Island kürzte Stunden, nicht Tage. Ein schwedischer Versuch loste aus und fand besseren Schlaf. Der deutsche Pilot wurde zwei Jahre später erneut befragt. Ein A3-Blatt schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Same pay,", "E njëjta pagë,", "Gleicher Lohn,"), x("one day less", "një ditë më pak", "ein Tag weniger")],
      lead: x(
        "From June to December 2022, 61 companies in the UK with around 2,900 workers tried a shorter week. Pay stayed at 100%; the cut in hours only had to be meaningful. After two months of preparation each firm built its own model. At the end, 56 were continuing, and 18 called the change permanent.",
        "Nga qershori deri në dhjetor 2022, 61 kompani në Britani me rreth 2.900 punonjës provuan një javë më të shkurtër. Paga mbeti 100%; shkurtimi i orëve duhej vetëm të ishte i ndjeshëm. Pas dy muajsh përgatitje, secila firmë ndërtoi modelin e vet. Në fund, 56 po vazhdonin, dhe 18 e quajtën ndryshimin të përhershëm.",
        "Von Juni bis Dezember 2022 probierten 61 Unternehmen im Vereinigten Königreich mit rund 2.900 Beschäftigten eine kürzere Woche aus. Der Lohn blieb bei 100 %; die Kürzung musste nur spürbar sein. Nach zwei Monaten Vorbereitung baute jede Firma ihr eigenes Modell. Am Ende machten 56 weiter, 18 nannten die Änderung dauerhaft."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("38 → 34", "38 → 34", "38 → 34"), t: x("hours a week on average, employees, at the start and at the end of the trial", "orë në javë mesatarisht, punonjësit, në fillim dhe në fund të provës", "Wochenstunden im Schnitt, Beschäftigte, zu Beginn und am Ende des Versuchs") },
          { n: dec("4.86 → 4.52"), t: x("days worked a week: many still did a little work on the fifth day", "ditë pune në javë: shumë punonin ende pak në ditën e pestë", "Arbeitstage pro Woche: viele arbeiteten am fünften Tag noch etwas") },
        ] },
        { type: "p", text: x(
          "The firm data are thinner. Revenue rose 1.4% in the 23 firms that reported it. Resignations fell from 2 to 0.8 per 100 employees, and sick and personal days from 2.0 to 0.7 per employee a month. With so few firms, the authors write, they cannot call these trends statistically significant.",
          "Të dhënat e firmave janë më të pakta. Të ardhurat u rritën 1,4% në 23 firmat që i raportuan. Dorëheqjet ranë nga 2 në 0,8 për 100 punonjës, dhe ditët e sëmundjes dhe ato personale nga 2,0 në 0,7 për punonjës në muaj. Me kaq pak firma, shkruajnë autorët, nuk mund t'i quajnë këto prirje statistikisht të rëndësishme.",
          "Die Firmendaten sind dünner. Der Umsatz stieg in den 23 Firmen, die ihn meldeten, um 1,4 %. Kündigungen fielen von 2 auf 0,8 je 100 Beschäftigte, Krankheits- und persönliche Tage von 2,0 auf 0,7 je Person und Monat. Bei so wenigen Firmen, schreiben die Autoren, könnten sie diese Trends nicht statistisch signifikant nennen.") },
        { type: "callout", reading: true, text: x(
          "A pilot that firms choose to join, without a comparison group, shows what happened in those firms. It does not show what would happen in the next one.",
          "Një pilot ku firmat zgjedhin të hyjnë, pa grup krahasimi, tregon çfarë ndodhi në ato firma. Nuk tregon çfarë do të ndodhte te firma tjetër.",
          "Ein Pilot, dem Firmen freiwillig beitreten, ohne Vergleichsgruppe, zeigt, was in diesen Firmen geschah. Er zeigt nicht, was in der nächsten geschehen würde.") },
      ],
      note: x(
        "Autonomy (2023), with researchers from Boston College and the University of Cambridge. Seventy firms signed up, nine did not begin. Revenue is weighted by firm size; the 35% rise against an earlier period is not used here. Overtime is in No. 102.",
        "Autonomy (2023), me studiues nga Boston College dhe Universiteti i Kembrixhit. U regjistruan shtatëdhjetë firma, nëntë nuk filluan. Të ardhurat janë të peshuara sipas madhësisë së firmës; rritja 35% kundrejt një periudhe të mëparshme nuk përdoret këtu. Orët shtesë janë te Nr. 102.",
        "Autonomy (2023), mit Forschenden des Boston College und der Universität Cambridge. Siebzig Firmen meldeten sich an, neun begannen nicht. Der Umsatz ist nach Firmengröße gewichtet; die 35 % gegenüber einem früheren Zeitraum werden hier nicht verwendet. Überstunden stehen in Nr. 102."),
      source: ["fourday-uk-2023"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("What changed", "Çfarë ndryshoi", "Was sich änderte"), x("for employees", "për punonjësit", "für die Beschäftigten")],
      lead: x(
        "The same employees answered surveys at the start and at the end. Most reported less burnout, and many less fatigue and stress. But the work did not shrink with the hours: most said the pace had risen, while for most the workload had not.",
        "Të njëjtët punonjës iu përgjigjën anketave në fillim dhe në fund. Shumica thanë se kishin më pak rraskapitje, dhe shumë më pak lodhje e stres. Por puna nuk u tkurr bashkë me orët: shumica thanë se ritmi ishte rritur, ndërsa ngarkesa për shumicën jo.",
        "Dieselben Beschäftigten beantworteten zu Beginn und am Ende Fragebögen. Die meisten berichteten weniger Burnout, viele weniger Müdigkeit und Stress. Doch die Arbeit schrumpfte nicht mit den Stunden: die meisten sagten, das Tempo sei gestiegen, die Arbeitsmenge für die meisten nicht."),
      blocks: [
        { type: "hbars", max: 100, source: ["fourday-uk-2023"],
          label: x("Employees in the UK pilot reporting each change from start to end, %, 2022", "Punonjësit në provën britanike që raportuan çdo ndryshim nga fillimi në fund, %, 2022", "Beschäftigte im britischen Versuch, die die jeweilige Änderung von Beginn bis Ende angaben, %, 2022"),
          items: [
            { k: x("Lower burnout score", "Pikë më e ulët rraskapitjeje", "Niedrigerer Burnout-Wert"), v: 71, n: pc(71) },
            { k: x("Faster pace of work", "Ritëm më i shpejtë pune", "Schnelleres Arbeitstempo"), v: 62, n: pc(62), alert: true },
            { k: x("Less fatigue", "Më pak lodhje", "Weniger Müdigkeit"), v: 46, n: pc(46) },
            { k: x("Fewer sleep difficulties", "Më pak vështirësi me gjumin", "Weniger Schlafprobleme"), v: 40, n: pc(40) },
            { k: x("Less stress", "Më pak stres", "Weniger Stress"), v: 39, n: pc(39) },
          ] },
        { type: "p", text: x(
          "Changes went both ways: 22% had a higher burnout score and 13% more stress. Work intensity hardly moved on average, 3.64 to 3.69 on a scale of 1 to 5. At the end, 90% wanted to continue, and 15% said no amount of money would bring them back to five days.",
          "Ndryshimet shkuan në të dy drejtimet: 22% patën pikë më të lartë rraskapitjeje dhe 13% më shumë stres. Intensiteti i punës mezi lëvizi mesatarisht, nga 3,64 në 3,69 në një shkallë 1 deri 5. Në fund, 90% donin të vazhdonin, dhe 15% thanë se asnjë shumë parash nuk do t'i kthente te pesë ditët.",
          "Die Änderungen gingen in beide Richtungen: 22 % hatten einen höheren Burnout-Wert, 13 % mehr Stress. Die Arbeitsintensität bewegte sich im Schnitt kaum, von 3,64 auf 3,69 auf einer Skala von 1 bis 5. Am Ende wollten 90 % weitermachen, 15 % sagten, kein Geld der Welt brächte sie zur Fünftagewoche zurück.") },
      ],
      note: x(
        "Autonomy (2023), employee surveys: 1,967 of 2,548 answered at the start (77%); the changes rest on those who also answered at the end, 70% of them. Self-reported, no comparison group. Each bar is a separate question; the rest reported no change or the opposite.",
        "Autonomy (2023), anketat e punonjësve: 1.967 nga 2.548 u përgjigjën në fillim (77%); ndryshimet mbështeten te ata që u përgjigjën edhe në fund, 70% e tyre. Të deklaruara vetë, pa grup krahasimi. Çdo shirit është pyetje më vete; të tjerët nuk raportuan ndryshim ose raportuan të kundërtën.",
        "Autonomy (2023), Beschäftigtenbefragungen: 1.967 von 2.548 antworteten zu Beginn (77 %); die Änderungen beruhen auf denen, die auch am Ende antworteten, 70 % davon. Selbstangaben, keine Vergleichsgruppe. Jeder Balken ist eine eigene Frage; die übrigen meldeten keine Änderung oder das Gegenteil."),
      source: ["fourday-uk-2023"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Fewer days", "Më pak ditë", "Weniger Tage"), x("or shorter days", "apo ditë më të shkurtra", "oder kürzere Tage")],
      lead: x(
        "The UK firms were not told which day to drop. The report sorts what they built into models that could overlap; which one fits depends on whether the work needs everyone at once or someone every day:",
        "Firmave britanike nuk iu tha cilën ditë të hiqnin. Raporti i rendit ato që ndërtuan në modele që mund të mbiviheshin; cili përshtatet varet nga fakti nëse puna kërkon të gjithë njëherësh apo dikë çdo ditë:",
        "Den britischen Firmen wurde nicht vorgegeben, welcher Tag wegfällt. Der Bericht ordnet, was sie bauten, in Modelle, die sich überschneiden konnten; welches passt, hängt davon ab, ob die Arbeit alle zugleich braucht oder jeden Tag jemanden:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Fifth day off for all", "E premtja e lirë për të gjithë", "Fünfter Tag für alle frei"), p: x("the firm stops one more day; chosen where working together matters more than cover", "firma ndalon një ditë më shumë; zgjidhet kur puna bashkë ka më shumë rëndësi se mbulimi", "die Firma ruht einen Tag mehr; gewählt, wo Zusammenarbeit wichtiger ist als Abdeckung") },
          { h: x("Staggered", "Me radhë", "Versetzt"), p: x("staff alternate days off, for example half on Monday and half on Friday, so all five days are covered", "punonjësit i ndërrojnë ditët e lira, p.sh. gjysma të hënën dhe gjysma të premten, që të mbulohen pesë ditët", "die Beschäftigten wechseln sich ab, etwa halb montags, halb freitags, damit alle fünf Tage besetzt sind") },
          { h: x("By department", "Sipas departamentit", "Nach Abteilung"), p: x("each department sets its own pattern, some with five shorter days", "çdo departament vendos modelin e vet, disa me pesë ditë më të shkurtra", "jede Abteilung legt ihr Muster fest, manche mit fünf kürzeren Tagen") },
          { h: x("Over the year", "Gjatë vitit", "Über das Jahr"), p: x("32 hours a week on average, longer in the busy season and shorter in the quiet one", "32 orë në javë mesatarisht, më gjatë në sezonin e ngarkuar dhe më shkurt në atë të qetë", "32 Stunden pro Woche im Schnitt, länger in der Saison, kürzer in der ruhigen Zeit") },
        ] },
        { type: "p", text: x(
          "Iceland took another road. In trials from 2015, more than 2,500 public staff went from 40 hours a week to 35 or 36, on the same pay. New contracts followed: by June 2021, 86% of the working population had shorter hours or the right to negotiate them.",
          "Islanda mori një rrugë tjetër. Në prova nga 2015, mbi 2.500 punonjës publikë kaluan nga 40 orë në javë në 35 ose 36, me të njëjtën pagë. Pastaj erdhën kontratat e reja: deri në qershor 2021, 86% e popullsisë që punon kishin orar më të shkurtër ose të drejtën ta negocionin.",
          "Island ging einen anderen Weg. In Versuchen ab 2015 gingen über 2.500 öffentlich Beschäftigte von 40 auf 35 oder 36 Wochenstunden, bei gleichem Lohn. Neue Tarifverträge folgten: Bis Juni 2021 hatten 86 % der Erwerbsbevölkerung kürzere Zeiten oder das Recht, sie auszuhandeln.") },
      ],
      note: x(
        "Autonomy (2023), types of four-day week; a fifth, conditional model ties the day off to performance targets. Haraldsson & Kellam (2021): trials in Reykjavík from 2015 and in government offices from 2017, the latter with control workplaces. Meetings are in No. 13.",
        "Autonomy (2023), llojet e javës me katër ditë; një model i pestë, me kusht, e lidh ditën e lirë me objektivat e rezultateve. Haraldsson & Kellam (2021): prova në Reikjavik nga 2015 dhe në zyrat e qeverisë nga 2017, këto të fundit me vende pune kontrolli. Mbledhjet janë te Nr. 13.",
        "Autonomy (2023), Arten der Viertagewoche; ein fünftes, bedingtes Modell knüpft den freien Tag an Leistungsziele. Haraldsson & Kellam (2021): Versuche in Reykjavík ab 2015 und in Regierungsbehörden ab 2017, Letztere mit Kontrollarbeitsplätzen. Besprechungen stehen in Nr. 13."),
      source: ["fourday-uk-2023", "fourday-iceland-2021"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("A trial with", "Një provë", "Ein Versuch"), x("a control group", "me grup kontrolli", "mit Kontrollgruppe")],
      lead: x(
        "Pilots compare people with themselves. In Sweden in 2005 and 2006, 33 public-sector workplaces were assigned by lot. In one group, full-time staff worked 25% fewer hours for 18 months on full pay, and the workplaces got money to hire more staff. 580 employees kept sleep diaries.",
        "Pilotët i krahasojnë njerëzit me veten. Në Suedi më 2005 dhe 2006, 33 vende pune në sektorin publik u ndanë me short. Në njërin grup, punonjësit me kohë të plotë punuan 25% më pak orë për 18 muaj me pagë të plotë, dhe vendet e punës morën para për të punësuar më shumë njerëz. 580 punonjës mbajtën ditar gjumi.",
        "Piloten vergleichen Menschen mit sich selbst. In Schweden wurden 2005 und 2006 33 Arbeitsstellen im öffentlichen Dienst ausgelost. In einer Gruppe arbeiteten Vollzeitkräfte 18 Monate lang 25 % weniger bei vollem Lohn, und die Stellen erhielten Geld für zusätzliches Personal. 580 Beschäftigte führten Schlaftagebücher."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("8:17 → 6:37", "8:17 → 6:37", "8:17 → 6:37"), t: x("hours worked a day with shorter hours, start to 18 months; control group 8:32 → 8:25", "orë pune në ditë me orar të shkurtuar, nga fillimi në 18 muaj; grupi i kontrollit 8:32 → 8:25", "Arbeitsstunden pro Tag mit kürzerer Zeit, Beginn bis 18 Monate; Kontrollgruppe 8:32 → 8:25") },
          { n: x("+23 min", "+23 min", "+23 Min."), t: x("more sleep on workdays than the control group, over the 18 months", "më shumë gjumë në ditët e punës se grupi i kontrollit, gjatë 18 muajve", "mehr Schlaf an Arbeitstagen als die Kontrollgruppe, über die 18 Monate") },
        ] },
        { type: "p", text: x(
          "Sleep quality, sleepiness, stress and worries at bedtime also improved, on days off too. The effects were small, and gender, age or children at home did not change them. The authors warn against applying the result where pay is cut; an earlier cut of 2.5 hours a week had shown no effect.",
          "U përmirësuan edhe cilësia e gjumit, përgjumja, stresi dhe shqetësimet para gjumit, edhe në ditët e lira. Efektet ishin të vogla, dhe gjinia, mosha apo fëmijët në shtëpi nuk i ndryshuan. Autorët paralajmërojnë të mos zbatohet rezultati ku ulet paga; një shkurtim i mëparshëm prej 2,5 orësh në javë nuk kishte treguar efekt.",
          "Auch Schlafqualität, Schläfrigkeit, Stress und Grübeln vor dem Einschlafen besserten sich, auch an freien Tagen. Die Effekte waren klein; Geschlecht, Alter oder Kinder im Haushalt änderten sie nicht. Die Autoren warnen, das Ergebnis auf Kürzungen ohne Lohnausgleich zu übertragen; 2,5 Stunden weniger pro Woche hatten früher nichts bewirkt.") },
      ],
      note: x(
        "Schiller et al. (2017), Scandinavian Journal of Work, Environment & Health: randomised by workplace, diaries for one week at the start, after 9 and after 18 months. Payroll showed the 25% cut; the diaries show 20% fewer hours a day. Effect sizes (Cohen's f²) 0.03 to 0.08. Hours awake are in No. 89.",
        "Schiller et al. (2017), Scandinavian Journal of Work, Environment & Health: me short sipas vendit të punës, ditarë për një javë në fillim, pas 9 dhe pas 18 muajsh. Listëpagesat treguan shkurtimin 25%; ditarët tregojnë 20% më pak orë në ditë. Madhësia e efekteve (Cohen's f²) 0,03 deri 0,08. Orët pa gjumë janë te Nr. 89.",
        "Schiller et al. (2017), Scandinavian Journal of Work, Environment & Health: nach Arbeitsstelle ausgelost, Tagebücher je eine Woche zu Beginn, nach 9 und nach 18 Monaten. Die Lohnabrechnung zeigte die 25 % Kürzung, die Tagebücher 20 % weniger Stunden pro Tag. Effektstärken (Cohens f²) 0,03 bis 0,08. Wachstunden stehen in Nr. 89."),
      source: ["fourday-schiller-2017"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Germany,", "Gjermania,", "Deutschland,"), x("two years on", "pas dy vjetësh", "zwei Jahre danach")],
      lead: x(
        "The German pilot began in 2024 with 45 organisations; 41 were analysed. Teams that kept five days served as a control group, and smartwatches measured part of the effect. In October 2024, 73% said they would continue. In February 2026 the researchers asked again.",
        "Piloti gjerman nisi më 2024 me 45 organizata; u analizuan 41. Ekipet që mbajtën pesë ditët shërbyen si grup kontrolli, dhe orët inteligjente matën një pjesë të efektit. Në tetor 2024, 73% thanë se do të vazhdonin. Në shkurt 2026 studiuesit pyetën sërish.",
        "Der deutsche Pilot begann 2024 mit 45 Organisationen; 41 wurden ausgewertet. Teams mit fünf Tagen dienten als Kontrollgruppe, Smartwatches maßen einen Teil der Wirkung. Im Oktober 2024 wollten 73 % weitermachen. Im Februar 2026 fragten die Forschenden erneut."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pc(70), t: x("of 40 organisations still worked with some cut in hours in February 2026; 30% had gone back", "nga 40 organizata punonin ende me njëfarë shkurtimi orësh në shkurt 2026; 30% ishin kthyer", "von 40 Organisationen arbeiteten im Februar 2026 noch mit kürzeren Zeiten; 30 % waren zurückgekehrt") },
          { n: pc(22), t: x("had changed their model since the trial, often because the fixed day off was too rigid", "e kishin ndryshuar modelin pas provës, shpesh sepse dita fikse e lirë ishte shumë e ngurtë", "hatten ihr Modell seit dem Versuch geändert, oft weil der feste freie Tag zu starr war") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("Sick days", "Ditët e sëmundjes", "Krankheitstage"), p: x("fell, but in the control group too; the season, say the researchers", "ranë, por edhe te grupi i kontrollit; stina, thonë studiuesit", "sanken, aber auch in der Kontrollgruppe; die Saison, sagen die Forschenden") },
          { h: x("Revenue and profit", "Të ardhurat dhe fitimi", "Umsatz und Gewinn"), p: x("no significant change, in the 12 that reported them", "pa ndryshim të rëndësishëm, te 12 që i raportuan", "keine signifikante Änderung, bei den 12 mit Angaben") },
          { h: x("Why some stopped", "Pse disa u ndalën", "Warum manche aufhörten"), p: x("too much work on four days, less availability for clients, no slack", "shumë punë në katër ditë, më pak disponueshmëri për klientët, pa rezervë", "zu viel Arbeit an vier Tagen, weniger Erreichbarkeit für Kunden, kein Puffer") },
          { h: x("Costs", "Kostot", "Kosten"), p: x("coordination and management time, even where it stayed", "koordinimi dhe koha e drejtuesve, edhe ku u mbajt", "Abstimmung und Führungszeit, auch wo es blieb") },
        ] },
      ],
      note: x(
        "Backmann et al. (2024) and (2026), Intraprenör and the University of Münster. The follow-up surveyed managers and 167 employees once: those still on shorter hours reported less stress than the control group, 2.91 against 3.35, but the authors warn of selection effects. Pilots are in No. 69.",
        "Backmann et al. (2024) dhe (2026), Intraprenör dhe Universiteti i Münsterit. Vazhdimi anketoi një herë drejtuesit dhe 167 punonjës: ata që punonin ende më pak orë raportuan më pak stres se grupi i kontrollit, 2,91 kundrejt 3,35, por autorët paralajmërojnë për efekte përzgjedhjeje. Pilotët janë te Nr. 69.",
        "Backmann et al. (2024) und (2026), Intraprenör und Universität Münster. Die Nachbefragung erfasste Führungskräfte und 167 Beschäftigte einmalig: wer noch kürzer arbeitete, meldete weniger Stress als die Kontrollgruppe, 2,91 gegenüber 3,35, doch die Autoren warnen vor Selektionseffekten. Piloten stehen in Nr. 69."),
      source: ["fourday-backmann-2024", "fourday-backmann-2026"],
    },
    {
      id: "tool", tool: "/tools/a3-report/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("An A3", "Një A3", "Ein A3"), x("for the pilot", "për pilotin", "für den Pilot")],
      lead: x(
        "The A3 Report puts one problem on one sheet: background, current condition, target condition, root causes, countermeasures with one owner and one date each, the plan and the follow-up. For a shorter week, the sheet is filled in before the first day off, not after the last one.",
        "A3 Report e vendos një problem në një fletë: sfondi, gjendja aktuale, gjendja e synuar, shkaqet rrënjësore, kundërmasat me një përgjegjës dhe një datë secila, plani dhe ndjekja. Për një javë më të shkurtër, fleta plotësohet para ditës së parë të lirë, jo pas së fundit.",
        "Der A3 Report bringt ein Problem auf ein Blatt: Hintergrund, Ist-Zustand, Soll-Zustand, Ursachen, Gegenmaßnahmen mit je einer verantwortlichen Person und einem Datum, Plan und Nachverfolgung. Für eine kürzere Woche wird das Blatt vor dem ersten freien Tag ausgefüllt, nicht nach dem letzten."),
      blocks: [
        { type: "form", items: [
          { h: x("Background", "Sfondi", "Hintergrund"), hint: x("why shorter hours: hiring, burnout, overtime (No. 102); one problem, not a slogan", "pse më pak orë: punësimi, rraskapitja, orët shtesë (Nr. 102); një problem, jo një slogan", "warum kürzer: Einstellungen, Burnout, Überstunden (Nr. 102); ein Problem, kein Schlagwort") },
          { h: x("Current condition", "Gjendja aktuale", "Ist-Zustand"), hint: x("hours, overtime, sick days, response times, output per hour (No. 98), for months before", "orët, orët shtesë, ditët e sëmundjes, kohët e përgjigjes, prodhimi për orë (Nr. 98), për muaj para", "Stunden, Überstunden, Krankheitstage, Antwortzeiten, Leistung je Stunde (Nr. 98), Monate vorher") },
          { h: x("What must not get worse", "Çfarë nuk duhet të përkeqësohet", "Was nicht schlechter werden darf"), hint: x("client availability, delivery dates, cover in the busy season", "disponueshmëria për klientët, afatet e dorëzimit, mbulimi në sezonin e ngarkuar", "Erreichbarkeit für Kunden, Liefertermine, Besetzung in der Saison") },
          { h: x("Countermeasures", "Kundërmasat", "Gegenmaßnahmen"), hint: x("shorter meetings, focus time, fewer distractions; one owner and one date each", "mbledhje më të shkurtra, kohë për përqendrim, më pak shpërqendrime; një përgjegjës dhe një datë secila", "kürzere Besprechungen, Fokuszeit, weniger Ablenkung; je eine Person und ein Datum") },
          { h: x("Plan", "Plani", "Plan"), hint: x("preparation first; a comparison team where possible (No. 69); a way back for peaks", "përgatitja në fillim; një ekip krahasimi kur është e mundur (Nr. 69); një rrugë kthimi për pikat", "erst Vorbereitung; wenn möglich ein Vergleichsteam (Nr. 69); ein Weg zurück für Spitzen") },
          { h: x("Follow-up", "Ndjekja", "Nachverfolgung"), hint: x("after six months and again a year later; adapt the model, not only yes or no", "pas gjashtë muajsh dhe sërish pas një viti; përshtat modelin, jo vetëm po ose jo", "nach sechs Monaten und ein Jahr später erneut; das Modell anpassen, nicht nur ja oder nein") },
        ] },
      ],
      note: x(
        "The sheet is the editors' proposal, built on the UK and German reports; it has not been tested. The preparation, the measures named and the reasons for stopping are from those reports. Meetings are in No. 13, pilots and experiments in No. 69.",
        "Fleta është propozim i redaksisë, i ndërtuar mbi raportet britanik dhe gjerman; nuk është provuar. Përgatitja, masat e përmendura dhe arsyet e ndalimit janë nga ato raporte. Mbledhjet janë te Nr. 13, pilotët dhe eksperimentet te Nr. 69.",
        "Das Blatt ist ein Vorschlag der Redaktion, gestützt auf den britischen und den deutschen Bericht; es ist nicht geprüft. Die Vorbereitung, die genannten Maßnahmen und die Gründe für den Abbruch stammen aus diesen Berichten. Besprechungen stehen in Nr. 13, Piloten und Experimente in Nr. 69."),
      source: ["fourday-uk-2023", "fourday-backmann-2024"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
