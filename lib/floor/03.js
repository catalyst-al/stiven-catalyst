// Nga terreni (From the Floor, Aus der Praxis), issue 3, December 2026: The shift nobody sees. Night work, what
// happens in an operation while the managers sleep. Written in the format of the Management Review
// (lib/weekly/issues), drawn by the same pages under the name of the magazine (src/_data/magazine.js). The trend and
// the research are the editors', from the sources below; Folkard, IARC and Williamson & Feyer were checked already for
// the Management Review (Nos. 45 and 89). "From the floor" is passages from Stiven Janaqi's own essays, shortened by
// whole sentences, not rewritten. The Albanian draft and its fact check: docs/revista/numri-03.md.
import { x, pc } from "../weekly/common.js";

// "1.18" in English, "1,18" in Albanian and German.
const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
// "9.3%" in English, "9,3%" in Albanian, "9,3 %" in German.
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 3,
  slug: "nga-terreni-03",
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The shift", "Turni që nuk", "Die Schicht,"), x("nobody sees", "e sheh askush", "die keiner sieht")],
  sub: x(
    "Night work, what happens in an operation while the managers sleep: how many work at night in Germany and where, what the research says about the night and the body, answers from the floor, and the night shift read on its own.",
    "Puna e natës, çfarë ndodh në një operacion ndërsa menaxherët flenë: sa punojnë natën në Gjermani dhe ku, çfarë thotë kërkimi për natën dhe trupin, përgjigje nga terreni, dhe turni i natës i lexuar më vete.",
    "Nachtarbeit, was in einem Betrieb geschieht, während die Führungskräfte schlafen: wie viele in Deutschland nachts arbeiten und wo, was die Forschung über die Nacht und den Körper sagt, Antworten aus der Praxis und die Nachtschicht für sich gelesen."),
  // For Publications and the lists of issues.
  lead: x(
    "Almost four million people in Germany work at night. What they see, and what they have to decide alone, rarely reaches the morning meeting.",
    "Gati katër milionë njerëz në Gjermani punojnë natën. Ajo që shohin, dhe ajo që duhet të vendosin vetëm, rrallë arrin te takimi i mëngjesit.",
    "Fast vier Millionen Menschen in Deutschland arbeiten nachts. Was sie sehen und was sie allein entscheiden müssen, kommt selten in der Morgenbesprechung an."),
  seo: x(
    "Night work: the figures for Germany, the research on successive nights, sleep and health, answers from the floor and the night shift read on its own.",
    "Puna e natës: shifrat për Gjermaninë, kërkimet për netët radhazi, gjumin dhe shëndetin, përgjigje nga terreni dhe turni i natës i lexuar më vete.",
    "Nachtarbeit: die Zahlen für Deutschland, die Forschung zu Nächten in Folge, Schlaf und Gesundheit, Antworten aus der Praxis, die Nachtschicht für sich gelesen."),
  feature: x(
    "In 2024 almost one person in ten in work in Germany worked at night at least now and then. Issue 3 counts them and shows where the night works most, then turns to the research on successive nights, hours awake and health. Stiven Janaqi answers from the floor in passages from his essays, and Shift Pulse closes the issue with the night shift read on its own.",
    "Më 2024, gati një në dhjetë të punësuar në Gjermani punoi natën, të paktën herë pas here. Numri 3 i numëron dhe tregon ku punohet më shumë natën, pastaj kthehet te kërkimet për netët radhazi, orët pa gjumë dhe shëndetin. Stiven Janaqi përgjigjet nga terreni me pjesë nga esetë e tij, dhe numri mbyllet me Shift Pulse, me turnin e natës të lexuar më vete.",
    "2024 arbeitete in Deutschland fast jede zehnte erwerbstätige Person zumindest gelegentlich nachts. Ausgabe 3 zählt sie und zeigt, wo die Nacht am meisten arbeitet, und wendet sich dann der Forschung zu Nächten in Folge, Stunden ohne Schlaf und Gesundheit zu. Stiven Janaqi antwortet aus der Praxis mit Passagen aus seinen Essays; Shift Pulse schließt die Ausgabe mit der Nachtschicht, für sich gelesen."),
  figure: { n: x("4.0 m", "4,0 mln", "4,0 Mio."), by: "Destatis, 2026", t: x(
    "people in work in Germany worked at night at least occasionally in 2024, 9.3% of all.",
    "të punësuar në Gjermani punuan natën të paktën herë pas here më 2024, 9,3% e të gjithëve.",
    "Erwerbstätige in Deutschland leisteten 2024 zumindest gelegentlich Nachtarbeit, 9,3 % aller.") },
  teasers: [
    { page: "trend", kicker: x("Trend of the month", "Trendi i muajit", "Trend des Monats"),
      title: x("While others sleep", "Kur të tjerët flenë", "Während andere schlafen") },
    { page: "nights", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("The fourth night", "Nata e katërt", "Die vierte Nacht") },
    { page: "floor", kicker: x("From the floor", "Si e shoh nga terreni", "Aus der Praxis"),
      title: x("The traces of the day", "Gjurmët e ditës", "Die Spuren des Tages") },
  ],
  sources: [
    { id: "destatis-night-2026", lang: "de", by: "Destatis", year: 2026, title: "Knapp 4,0 Millionen Erwerbstätige leisten Nachtarbeit, Zahl der Woche Nr. 13", url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/Zahl-der-Woche/2026/PD26_13_p002.html" },
    { id: "destatis-regular-2026", lang: "de", by: "Destatis", year: 2026, title: "Indikatoren zur Qualität der Arbeit: Abend- und Nachtarbeit", url: "https://www.destatis.de/DE/Themen/Arbeit/Arbeitsmarkt/Indikatoren-Qualitaet-Arbeit/Dimension-3/abend-nachtarbeit.html" },
    { id: "destatis-atypical-2025", lang: "de", by: "Destatis", year: 2025, title: "Atypische Arbeitszeiten: Mehr als ein Viertel der Beschäftigten arbeitete im Jahr 2023 am Wochenende, Pressemitteilung N022", url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2025/04/PD25_N022_13.html" },
    { id: "folkard-2005", by: "Folkard, Lombardi & Tucker", year: 2005, title: "Shiftwork: safety, sleepiness and sleep, Industrial Health 43(1)", url: "https://www.jstage.jst.go.jp/article/indhealth/43/1/43_1_20/_pdf" },
    { id: "williamson-2000", by: "Williamson & Feyer", year: 2000, title: "Moderate sleep deprivation produces impairments in cognitive and motor performance equivalent to legally prescribed levels of alcohol intoxication, Occupational and Environmental Medicine 57(10)", url: "https://pubmed.ncbi.nlm.nih.gov/10984335/", via: "Abstract at PubMed" },
    { id: "baua-2020", lang: "de", by: "BAuA", year: 2020, title: "Dauernachtarbeit in Deutschland: Arbeit gegen biologische und soziale Rhythmen, baua: Bericht kompakt", url: "https://www.baua.de/dok/8834380", via: "BAuA press text at IWW, 4 March 2020" },
    { id: "iarc-2019", by: "IARC", year: 2019, title: "IARC Monographs Meeting 124: Night Shift Work. Questions and Answers", url: "https://www.iarc.who.int/wp-content/uploads/2019/07/QA_Monographs_Volume124.pdf" },
  ],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "December has the longest nights of the year, and in hotels, hospitals, warehouses and transport someone works through all of them. This issue asks what happens in an operation while the managers sleep, and what the night costs the people who carry it.",
        "Dhjetori ka netët më të gjata të vitit, dhe në hotele, spitale, magazina dhe transport dikush punon gjatë gjithë tyre. Ky numër pyet çfarë ndodh në një operacion ndërsa menaxherët flenë, dhe çfarë u kushton nata njerëzve që e mbajnë.",
        "Der Dezember hat die längsten Nächte des Jahres, und in Hotels, Kliniken, Lagern und im Verkehr arbeitet jemand jede davon durch. Diese Ausgabe fragt, was in einem Betrieb geschieht, während die Führungskräfte schlafen, und was die Nacht die Menschen kostet, die sie tragen."),
      body: x(
        "In 2024 almost 4.0 million people in Germany worked at night at least now and then, 9.3% of all in work, and close to one in five in warehousing and transport services. The research is clear about the run of nights: by the fourth night in a row the risk of an incident is about a third higher than on the first. Permanent night workers rate their health worse than other employees. Stiven Janaqi answers from the floor, and Shift Pulse closes the issue with the night shift read on its own.",
        "Më 2024, gati 4,0 milionë njerëz në Gjermani punuan natën të paktën herë pas here, 9,3% e të punësuarve, dhe afër një në pesë në magazinim dhe shërbimet e transportit. Për netët radhazi kërkimi flet qartë: në natën e katërt radhazi rreziku i një incidenti është rreth një të tretën më i lartë se në të parën. Ata që punojnë vetëm natën e vlerësojnë shëndetin e tyre më keq se punonjësit e tjerë. Stiven Janaqi përgjigjet nga terreni, dhe numri mbyllet me Shift Pulse, me turnin e natës të lexuar më vete.",
        "2024 arbeiteten in Deutschland fast 4,0 Millionen Menschen zumindest gelegentlich nachts, 9,3 % aller Erwerbstätigen, in Lagerei und Verkehrsdienstleistungen fast jede fünfte Person. Zur Folge von Nächten ist die Forschung eindeutig: In der vierten Nacht in Folge ist das Risiko eines Zwischenfalls etwa ein Drittel höher als in der ersten. Wer in Dauernacht arbeitet, schätzt die eigene Gesundheit schlechter ein als andere Beschäftigte. Stiven Janaqi antwortet aus der Praxis, und Shift Pulse schließt die Ausgabe mit der Nachtschicht, für sich gelesen."),
    },
    {
      id: "trend",
      kicker: x("Trend of the month", "Trendi i muajit", "Trend des Monats"),
      title: [x("While others", "Kur të tjerët", "Während andere"), x("sleep", "flenë", "schlafen")],
      lead: x(
        "In 2024 almost 4.0 million people in Germany worked at night, between 11 p.m. and 6 a.m., at least occasionally: 9.3% of the 42.6 million in work. Men did so almost twice as often as women, and the young more often than the old.",
        "Më 2024, gati 4,0 milionë njerëz në Gjermani punuan natën, mes orës 23 dhe 6, të paktën herë pas here: 9,3% e 42,6 milionë të punësuarve. Burrat e bënë këtë gati dy herë më shpesh se gratë, dhe të rinjtë më shpesh se të moshuarit.",
        "2024 arbeiteten in Deutschland fast 4,0 Millionen Menschen zumindest gelegentlich nachts, zwischen 23 und 6 Uhr: 9,3 % der 42,6 Millionen Erwerbstätigen. Männer taten das fast doppelt so oft wie Frauen, Jüngere öfter als Ältere."),
      blocks: [
        { type: "hbars", max: 14, source: ["destatis-night-2026"],
          label: x("People in work in Germany who worked at night at least occasionally, 2024", "Të punësuarit në Gjermani që punuan natën të paktën herë pas here, 2024", "Erwerbstätige in Deutschland mit zumindest gelegentlicher Nachtarbeit, 2024"),
          items: [
            { k: x("All in work", "Të gjithë të punësuarit", "Alle Erwerbstätigen"), v: 9.3, n: pcd("9.3"), alert: true },
            { k: x("Men", "Burrat", "Männer"), v: 11.7, n: pcd("11.7") },
            { k: x("Women", "Gratë", "Frauen"), v: 6.5, n: pcd("6.5") },
            { k: x("Up to 34", "Deri 34 vjeç", "Bis 34 Jahre"), v: 10.6, n: pcd("10.6") },
            { k: x("55 and over", "55 vjeç e lart", "Ab 55 Jahren"), v: 7.4, n: pcd("7.4") },
          ] },
        { type: "p", text: x(
          "Counted more strictly, as work at night on at least half of all working days, the share was 4.3% in 2025: 5.4% of men and 3.0% of women. Regular evening work, between 6 and 11 p.m., was more than three times as common, at 14.4%.",
          "E numëruar më rreptë, si punë natën në të paktën gjysmën e ditëve të punës, pjesa ishte 4,3% më 2025: 5,4% e burrave dhe 3,0% e grave. Puna e rregullt në mbrëmje, mes orës 18 dhe 23, ishte më shumë se tri herë më e shpeshtë, 14,4%.",
          "Strenger gezählt, als Nachtarbeit an mindestens der Hälfte der Arbeitstage, lag der Anteil 2025 bei 4,3 %: 5,4 % der Männer und 3,0 % der Frauen. Regelmäßige Abendarbeit zwischen 18 und 23 Uhr war mit 14,4 % mehr als dreimal so häufig.") },
        { type: "callout", reading: true, text: x(
          "Night work is no niche. In an operation that never closes, part of the team works every night while the people who plan its work sleep.",
          "Puna natën nuk është rast i veçantë. Në një operacion që nuk mbyllet kurrë, një pjesë e ekipit punon çdo natë, ndërsa ata që ia planifikojnë punën flenë.",
          "Nachtarbeit ist keine Nische. In einem Betrieb, der nie schließt, arbeitet ein Teil des Teams jede Nacht, während die Menschen schlafen, die seine Arbeit planen.") },
      ],
      note: x(
        "Microcensus 2024: night work within four weeks, constant, regular or occasional. The 4.3% come from the Labour Force Survey 2025 and count only constant or regular night work. Self-reports.",
        "Mikrocensusi 2024: punë natën brenda katër javëve, e vazhdueshme, e rregullt ose e rastit. 4,3% vijnë nga Anketa e Forcave të Punës 2025 dhe numërojnë vetëm punën e vazhdueshme ose të rregullt natën. Vetëdeklarime.",
        "Mikrozensus 2024: Nachtarbeit innerhalb von vier Wochen, ständig, regelmäßig oder gelegentlich. Die 4,3 % stammen aus der Arbeitskräfteerhebung 2025 und zählen nur ständige oder regelmäßige Nachtarbeit. Selbstauskünfte."),
      source: ["destatis-night-2026", "destatis-regular-2026"],
    },
    {
      id: "sectors",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Where the night", "Ku punon", "Wo die Nacht"), x("works", "nata", "arbeitet")],
      lead: x(
        "How many people work at night depends strongly on the industry. Among the large ones, warehousing and transport services, health care and food service lie well above the average.",
        "Sa njerëz punojnë natën varet shumë nga dega. Ndër degët e mëdha, magazinimi dhe shërbimet e transportit, shëndetësia dhe gastronomia janë dukshëm mbi mesataren.",
        "Wie viele Menschen nachts arbeiten, hängt stark von der Branche ab. Unter den großen Branchen liegen Lagerei und Verkehrsdienstleistungen, Gesundheitswesen und Gastronomie deutlich über dem Durchschnitt."),
      blocks: [
        { type: "columns", max: 20, height: 124, source: ["destatis-night-2026"],
          label: x("Night work at least occasionally, share of people in work, 2024", "Punë natën të paktën herë pas here, pjesa e të punësuarve, 2024", "Zumindest gelegentliche Nachtarbeit, Anteil der Erwerbstätigen, 2024"),
          items: [
            { k: x("All industries", "Të gjitha degët", "Alle Branchen"), v: 9.3, n: pcd("9.3") },
            { k: x("Food service", "Gastronomia", "Gastronomie"), v: 13.9, n: pcd("13.9") },
            { k: x("Health care", "Shëndetësia", "Gesundheitswesen"), v: 17.6, n: pcd("17.6") },
            { k: x("Warehousing, transport services", "Magazinimi, shërbimet e transportit", "Lagerei, Verkehrsdienstleistungen"), v: 18.6, n: pcd("18.6"), alert: true },
          ] },
        { type: "stats", cols: 3, items: [
          { n: pc(15), t: x("of employees worked in shifts at least occasionally in 2023", "e punonjësve punuan me turne të paktën herë pas here më 2023", "der Beschäftigten arbeiteten 2023 zumindest gelegentlich in Schichten") },
          { n: pc(24), t: x("in transport and storage worked in shifts in 2023", "në transport dhe magazinim punuan me turne më 2023", "in Verkehr und Lagerei arbeiteten 2023 in Schichten") },
          { n: pc(21), t: x("in hospitality worked in shifts in 2023", "në hoteleri dhe gastronomi punuan me turne më 2023", "im Gastgewerbe arbeiteten 2023 in Schichten") },
        ] },
        { type: "callout", reading: true, text: x(
          "In logistics and hospitality the night is part of the operation. Whatever a manager decides there during the day, someone carries it out at night.",
          "Në logjistikë dhe hoteleri, nata është pjesë e operacionit. Çfarëdo që vendos një menaxher atje gjatë ditës, dikush e zbaton natën.",
          "In Logistik und Gastgewerbe gehört die Nacht zum Betrieb. Was eine Führungskraft dort tagsüber entscheidet, setzt jemand nachts um.") },
      ],
      note: x(
        "The highest shares in 2024 were in aviation (42.6%) and security services (40.2%). The 2023 shift figures are for employees only, and include accommodation with food service.",
        "Pjesët më të larta më 2024 ishin në aviacion (42,6%) dhe në shërbimet e sigurisë (40,2%). Shifrat e turneve të 2023-s janë vetëm për punonjësit me pagë dhe e përfshijnë akomodimin bashkë me gastronominë.",
        "Die höchsten Anteile 2024 hatten die Luftfahrt (42,6 %) und die Wach- und Sicherheitsdienste (40,2 %). Die Schichtwerte 2023 gelten nur für abhängig Beschäftigte und umfassen Beherbergung und Gastronomie."),
      source: ["destatis-night-2026", "destatis-atypical-2025"],
    },
    {
      id: "nights",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The fourth", "Nata", "Die vierte"), x("night", "e katërt", "Nacht")],
      lead: x(
        "Seven published studies counted injuries and accidents over at least four night shifts in a row, five of them also over morning or day shifts. Folkard, Lombardi and Tucker pooled them.",
        "Shtatë studime të botuara i numëruan lëndimet dhe aksidentet në të paktën katër turne nate radhazi, pesë prej tyre edhe në turnet e mëngjesit ose të ditës. Folkard, Lombardi dhe Tucker i bashkuan.",
        "Sieben veröffentlichte Studien zählten Verletzungen und Unfälle über mindestens vier Nachtschichten in Folge, fünf davon auch über Früh- oder Tagschichten. Folkard, Lombardi und Tucker fassten sie zusammen."),
      blocks: [
        { type: "pairs", from: x("Morning or day shifts", "Mëngjes ose ditë", "Früh- oder Tagschichten"), to: x("Night shifts", "Natë", "Nachtschichten"), max: 40, source: ["folkard-2005"],
          label: x("Higher risk than on the first shift of a run (2005)", "Rrezik më i lartë se në turnin e parë të një vargu (2005)", "Höheres Risiko als in der ersten Schicht einer Folge (2005)"),
          rows: [
            { k: x("2nd shift in a row", "Turni i 2-të radhazi", "2. Schicht in Folge"), a: 2, an: x("+2%", "+2%", "+2 %"), b: 6, bn: x("+6%", "+6%", "+6 %") },
            { k: x("3rd shift in a row", "Turni i 3-të radhazi", "3. Schicht in Folge"), a: 7, an: x("+7%", "+7%", "+7 %"), b: 17, bn: x("+17%", "+17%", "+17 %") },
            { k: x("4th shift in a row", "Turni i 4-t radhazi", "4. Schicht in Folge"), a: 17, an: x("+17%", "+17%", "+17 %"), b: 36, bn: x("+36%", "+36%", "+36 %"), alert: true },
          ] },
        { type: "figures", compact: true, items: [
          { n: x("17–19 h", "17–19 orë", "17–19 Std."), t: x("awake, between 10.30 p.m. and 1 a.m. in the study: on some tests as bad as at 0.05% blood alcohol or worse (2000)", "pa gjumë, mes orës 22:30 dhe 01:00 në studim: në disa prova njësoj si me 0,05% alkool në gjak ose më keq (2000)", "wach, in der Studie zwischen 22:30 und 1 Uhr: in manchen Tests so schlecht wie mit 0,5 Promille oder schlechter (2000)") },
          { n: "39", t: x("people tested, 30 of them from the transport industry", "veta të testuar, 30 prej tyre nga industria e transportit", "Getestete, 30 davon aus dem Verkehrsgewerbe") },
        ] },
        { type: "callout", reading: true, text: x(
          "The fourth night costs more than the first, and someone who woke at 6 a.m. reaches hour 17 at 11 p.m. Both are decided in the roster.",
          "Nata e katërt kushton më shumë se e para, dhe kush është zgjuar në 6:00 e arrin orën e 17-të në 23:00. Të dyja vendosen te grafiku i turneve.",
          "Die vierte Nacht kostet mehr als die erste, und wer um 6 Uhr aufgestanden ist, erreicht die 17. Stunde um 23 Uhr. Beides entscheidet der Dienstplan.") },
      ],
      note: x(
        "Folkard: relative risks pooled from a few studies, read in the full text. Williamson and Feyer: 28 hours without sleep against measured doses of alcohol, read in the abstract.",
        "Folkard: rreziqe relative nga pak studime bashkë, lexuar në tekstin e plotë. Williamson dhe Feyer: 28 orë pa gjumë kundrejt dozave të matura alkooli, lexuar në abstrakt.",
        "Folkard: relative Risiken aus wenigen Studien, im Volltext gelesen. Williamson und Feyer: 28 Stunden ohne Schlaf gegenüber gemessenen Alkoholdosen, im Abstract gelesen."),
      source: ["folkard-2005", "williamson-2000"],
    },
    {
      id: "health",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Against", "Kundër", "Gegen"), x("the clock", "orës së trupit", "die innere Uhr")],
      lead: x(
        "Germany's federal institute for occupational safety and health, the BAuA, compared people who work only at night with all employees in its representative working-time survey.",
        "Instituti federal gjerman për sigurinë dhe shëndetin në punë, BAuA, krahasoi në anketën e tij përfaqësuese për kohën e punës ata që punojnë vetëm natën me të gjithë punonjësit.",
        "Die Bundesanstalt für Arbeitsschutz und Arbeitsmedizin (BAuA) verglich in ihrer repräsentativen Arbeitszeitbefragung Beschäftigte in Dauernachtarbeit mit allen Beschäftigten."),
      blocks: [
        { type: "pairs", from: x("All employees", "Të gjithë punonjësit", "Alle Beschäftigten"), to: x("Permanent nights", "Vetëm natën", "Dauernacht"), max: 100, source: ["baua-2020"],
          label: x("Employees in Germany, survey of 2015", "Punonjësit në Gjermani, anketa e 2015-s", "Beschäftigte in Deutschland, Befragung 2015"),
          rows: [
            { k: x("Rate their health good or very good", "E vlerësojnë shëndetin të mirë ose shumë të mirë", "Schätzen ihre Gesundheit gut oder sehr gut ein"), a: 62, an: pc(62), b: 51, bn: pc(51), alert: true },
            { k: x("Satisfied with the fit of work and private life", "Të kënaqur me përputhjen e punës me jetën private", "Zufrieden mit der Passung von Arbeit und Privatleben"), a: 77, an: pc(77), b: 61, bn: pc(61) },
          ] },
        { type: "stats", cols: 3, items: [
          { n: pc(56), t: x("of permanent night workers report general tiredness or exhaustion (2015)", "e atyre që punojnë vetëm natën raportojnë lodhje ose rraskapitje të përgjithshme (2015)", "der Dauernachtarbeitenden berichten von allgemeiner Müdigkeit oder Erschöpfung (2015)") },
          { n: pc(43), t: x("report sleep problems at night (2015)", "raportojnë probleme me gjumin natën (2015)", "berichten von nächtlichen Schlafstörungen (2015)") },
          { n: "2A", t: x("IARC's group for night shift work since 2019: probably carcinogenic to humans", "grupi i IARC për punën me turne nate që nga 2019: ndoshta kancerogjene për njerëzit", "IARC-Gruppe für Nachtschichtarbeit seit 2019: wahrscheinlich krebserregend für den Menschen") },
        ] },
        { type: "callout", reading: true, text: x(
          "The night has a price, and the people who work it pay most of it. For a manager that is a duty of care in the roster, not a diagnosis.",
          "Nata ka një çmim, dhe pjesën më të madhe e paguajnë ata që punojnë natën. Për menaxherin kjo është detyrë kujdesi te grafiku i turneve, jo diagnozë.",
          "Die Nacht hat einen Preis, und den größten Teil zahlen die, die sie arbeiten. Für Führungskräfte ist das eine Fürsorgepflicht im Dienstplan, keine Diagnose.") },
      ],
      note: x(
        "BAuA: permanent night workers also do more physically demanding work, and people in poor health are less likely to work permanent nights. IARC: the group gives the strength of the evidence, not the size of the risk. No medical advice.",
        "BAuA: ata që punojnë vetëm natën bëjnë edhe punë më të rëndë fizikisht, dhe njerëzit me shëndet të dobët ka më pak gjasa të punojnë vetëm natën. IARC: grupi tregon forcën e provës, jo madhësinë e rrezikut. Nuk është këshillë mjekësore.",
        "BAuA: Dauernachtarbeitende arbeiten auch körperlich belastender, und gesundheitlich Beeinträchtigte arbeiten seltener in Dauernacht. IARC: Die Gruppe gibt die Stärke der Belege an, nicht die Höhe des Risikos. Keine medizinische Beratung."),
      source: ["baua-2020", "iarc-2019"],
    },
    {
      id: "floor",
      kicker: x("From the floor", "Si e shoh nga terreni", "Aus der Praxis"),
      title: [x("The traces", "Gjurmët", "Die Spuren"), x("of the day", "e ditës", "des Tages")],
      lead: x(
        "Stiven Janaqi has been a Team Leader and an Area Manager in last-mile logistics and works today as a Night Auditor in hospitality.",
        "Stiven Janaqi ka qenë Team Leader dhe Area Manager në logjistikën e miljes së fundit, dhe sot punon si Night Auditor në hoteleri.",
        "Stiven Janaqi war Team Leader und Area Manager in der Last-Mile-Logistik und arbeitet heute als Night Auditor in der Hotellerie."),
      blocks: [
        { type: "qa", sign: "Stiven Janaqi", items: [
          { q: x("What does the night show that the day does not?", "Çfarë tregon nata që dita nuk e tregon?", "Was zeigt die Nacht, was der Tag nicht zeigt?"), a: [
            x("During the day, management sees the activity. At night you see the traces it has left behind. I learned this as a Night Auditor in a hotel in Germany. At night you find out whether the processes that look fine during the day actually work when the moment comes to reconcile them, check them and close them.",
              "Gjatë ditës menaxhmenti sheh aktivitetin. Natën sheh gjurmët që ai ka lënë pas. Këtë e mësova si Night Auditor në një hotel në Gjermani. Natën merr vesh nëse proceset që duken mirë gjatë ditës funksionojnë vërtet kur vjen çasti për t'i rakorduar, për t'i kontrolluar dhe për t'i mbyllur.",
              "Tagsüber sieht das Management die Aktivität. Nachts sieht man die Spuren, die sie hinterlassen hat. Das habe ich als Night Auditor in einem Hotel in Deutschland gelernt. Nachts zeigt sich, ob die Prozesse, die tagsüber gut aussehen, tatsächlich funktionieren, wenn es darum geht, sie abzustimmen, zu prüfen und abzuschließen."),
            x("This work has taught me that many mistakes have little to do with skill: they come from interruptions, incomplete communication and the sentence “We'll do it later.” Often, “later” is the night shift.",
              "Kjo punë më ka mësuar se shumë gabime kanë pak të bëjnë me aftësinë: ato lindin nga ndërprerjet, komunikimi i paplotë dhe fjalia “Do ta bëjmë më vonë.” Shpesh, “më vonë” është turni i natës.",
              "Diese Arbeit hat mich gelehrt, dass viele Fehler wenig mit Können zu tun haben: Sie entstehen aus Unterbrechungen, unvollständiger Kommunikation und dem Satz „Machen wir später“. Oft ist „später“ die Nachtschicht."),
          ] },
          { q: x("What changes when a guest has a problem in the middle of the night?", "Çfarë ndryshon kur një mysafir ka një problem në mes të natës?", "Was ändert sich, wenn ein Gast mitten in der Nacht ein Problem hat?"), a: [
            x("By 2 a.m. most of a hotel is asleep. Fewer people are on duty, fewer departments can be reached, fewer options are open. A guest's problem is no smaller than it would be at midday.",
              "Në orën 2 të natës, pjesa më e madhe e hotelit fle. Më pak njerëz janë në detyrë, më pak departamente mund të arrihen, më pak mundësi janë të hapura. Por problemi i një mysafiri nuk është më i vogël se në mesditë.",
              "Um 2 Uhr nachts schläft der größte Teil eines Hotels. Weniger Leute sind im Dienst, weniger Abteilungen erreichbar, weniger Möglichkeiten offen. Das Problem eines Gastes ist deshalb nicht kleiner als mittags."),
            x("At night, the options for a solution are not always the same as during the day. But that does not mean the responsibility for the problem should get lost. The guest should not pay in time and nerves for the fact that the hotel works in shifts.",
              "Natën, mundësitë për zgjidhje nuk janë gjithmonë të njëjta si gjatë ditës. Por kjo nuk do të thotë që përgjegjësia për problemin duhet të humbasë. Mysafiri nuk duhet ta paguajë me kohë dhe nerva faktin që hoteli punon me turne.",
              "Nachts sind die Möglichkeiten für eine Lösung nicht immer dieselben wie am Tag. Das heißt aber nicht, dass die Verantwortung für das Problem verloren gehen darf. Der Gast sollte nicht mit Zeit und Nerven dafür bezahlen, dass das Hotel in Schichten arbeitet."),
          ] },
          { q: x("How does a night shift begin, and when is it over?", "Si fillon një turn nate, dhe kur mbaron?", "Wie beginnt eine Nachtschicht, und wann ist sie vorbei?"), a: [
            x("The night shift began with what the Late Shift handed over and ended with what it passed on to the Morning Shift. The work never started from zero: there were open items, cases that needed follow-up, technical problems, guest issues, payments or operational matters that had to carry on.",
              "Turni i natës fillonte me atë që dorëzonte turni i pasdites dhe mbyllej me atë që i kalonte turnit të mëngjesit. Puna nuk fillonte kurrë nga zero: kishte pika të hapura, raste që duheshin ndjekur, probleme teknike, çështje me mysafirët, pagesa ose çështje operative që duhej të vazhdonin.",
              "Die Nachtschicht begann mit dem, was die Spätschicht übergab, und endete mit dem, was sie an die Frühschicht weitergab. Bei null fing die Arbeit nie an: Es gab offene Punkte, Fälle, die nachverfolgt werden mussten, technische Probleme, Gästeanliegen, Zahlungen oder betriebliche Themen, die weiterlaufen mussten."),
            x("A night shift does not end when the system closes. It ends when the person who comes after me clearly understands what happened, what was solved and what is left to follow up.",
              "Një turn nate nuk mbaron kur mbyllet sistemi. Mbaron kur personi që vjen pas meje e kupton qartë çfarë ndodhi, çfarë u zgjidh dhe çfarë mbetet për t'u ndjekur.",
              "Eine Nachtschicht endet nicht, wenn das System abgeschlossen ist. Sie endet, wenn die Person nach mir klar versteht, was passiert ist, was gelöst wurde und was noch weiterverfolgt werden muss."),
          ] },
        ] },
        { type: "callout", label: x("A question for you", "Pyetja për ty", "Eine Frage an Sie"), text: x(
          "What did your last night shift leave open, and who knows it in the morning?",
          "Çfarë la hapur turni yt i fundit i natës, dhe kush e di këtë në mëngjes?",
          "Was hat Ihre letzte Nachtschicht offen gelassen, und wer weiß es am Morgen?") },
      ],
      note: x(
        "The answers are passages from Stiven Janaqi's essays “What a Night Auditor learns about a business that most managers never see”, “The angry guest at 2 a.m.” and “Ten minutes before the shift”, shortened, not rewritten.",
        "Përgjigjet janë pjesë nga esetë e Stiven Janaqit “Çfarë mëson një Night Auditor për një biznes që shumica e menaxherëve nuk e shohin kurrë”, “Mysafiri i zemëruar në orën 2 të natës” dhe “10 minuta para turnit”, të shkurtuara, jo të rishkruara.",
        "Die Antworten sind Passagen aus Stiven Janaqis Essays „Was ein Night Auditor über ein Unternehmen lernt, das die meisten Manager nie sehen“, „Der verärgerte Gast um 2 Uhr nachts“ und „Zehn Minuten vor der Schicht“, gekürzt, nicht umgeschrieben."),
    },
    {
      id: "tool", tool: "/tools/shift-pulse/", more: "what-a-night-auditor-learns",
      kicker: x("Tool of the month", "Mjeti i muajit", "Werkzeug der Ausgabe"),
      title: [x("The night", "Nata", "Die Nacht"), x("on its own", "më vete", "für sich")],
      lead: x(
        "In systems with 8-hour shifts, the risk of an incident was 18% higher on the afternoon shift and 30% higher on the night shift than in the morning. Shift Pulse shows the logs of one shift on their own, so the night can be read next to the day.",
        "Në sistemet me turne 8-orëshe, rreziku i një incidenti ishte 18% më i lartë në turnin e pasdites dhe 30% më i lartë në turnin e natës se në mëngjes. Shift Pulse i tregon regjistrat e një turni më vete, që nata të lexohet krahas ditës.",
        "In Systemen mit 8-Stunden-Schichten lag das Risiko eines Zwischenfalls in der Spätschicht um 18 % und in der Nachtschicht um 30 % höher als in der Frühschicht. Shift Pulse zeigt die Protokolle einer Schicht für sich, damit sich die Nacht neben dem Tag lesen lässt."),
      blocks: [
        { type: "columns", max: 140, height: 96, source: ["folkard-2005"],
          label: x("Relative risk of an incident by shift, against the morning shift (2005)", "Rreziku relativ i një incidenti sipas turnit, përballë turnit të mëngjesit (2005)", "Relatives Risiko eines Zwischenfalls nach Schicht, gegenüber der Frühschicht (2005)"),
          items: [
            { k: x("Morning", "Mëngjes", "Früh"), v: 100, n: dec("1.00") },
            { k: x("Afternoon", "Pasdite", "Spät"), v: 118, n: dec("1.18") },
            { k: x("Night", "Natë", "Nacht"), v: 130, n: dec("1.30"), alert: true },
          ] },
        { type: "rows", compact: true, label: x("The night in five steps", "Nata në pesë hapa", "Die Nacht in fünf Schritten"), items: [
          { h: x("Choose the night", "Zgjidh natën", "Nacht wählen"), p: x("the cards then count only the night shift's entries", "kartat numërojnë atëherë vetëm shënimet e turnit të natës", "die Karten zählen dann nur die Einträge der Nachtschicht") },
          { h: x("Then all shifts", "Pastaj të gjitha turnet", "Dann alle Schichten"), p: x("the same period for the whole operation, to compare", "e njëjta periudhë për gjithë operacionin, për krahasim", "derselbe Zeitraum für den ganzen Betrieb, zum Vergleich") },
          { h: x("Read the flags", "Lexo sinjalet", "Hinweise lesen"), p: x("“Above usual” only beyond the control limit of its usual level", "“Mbi normalen” vetëm përtej kufirit të kontrollit për nivelin e zakonshëm", "„Über dem Üblichen“ nur jenseits der Regelgrenze des üblichen Niveaus") },
          { h: x("See what was carried over", "Shiko çfarë ka kaluar", "Übernommenes ansehen"), p: x("issues already passed on from an earlier shift", "çështjet që janë kaluar tashmë nga një turn i mëparshëm", "Punkte, die schon aus einer früheren Schicht stammen") },
          { h: x("Write the handover", "Shkruaj dorëzimin", "Übergabe schreiben"), p: x("each open issue with an owner and a time", "çdo çështje e hapur me përgjegjës dhe orë", "jeder offene Punkt mit Verantwortlichem und Uhrzeit") },
        ] },
      ],
      note: x(
        "Folkard: pooled from studies of 8-hour shift systems, read in the full text. Shift Pulse reads only what Damage Control, Incomplete Control, Delay Analyzer and Shift Handover hold in this browser; with one shift chosen it shows counts, not rates. The five steps are the editors'.",
        "Folkard: nga studime të sistemeve me turne 8-orëshe bashkë, lexuar në tekstin e plotë. Shift Pulse lexon vetëm atë që mbajnë në këtë shfletues Damage Control, Incomplete Control, Delay Analyzer dhe Dorëzimi i turnit; kur zgjidhet një turn, tregon numra, jo norma. Pesë hapat janë të redaksisë.",
        "Folkard: zusammengefasst aus Studien zu 8-Stunden-Schichtsystemen, im Volltext gelesen. Shift Pulse liest nur, was Damage Control, Incomplete Control, Delay Analyzer und die Schichtübergabe in diesem Browser enthalten; bei einer gewählten Schicht zeigt es Anzahlen, keine Quoten. Die fünf Schritte sind von der Redaktion."),
      source: ["folkard-2005"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
