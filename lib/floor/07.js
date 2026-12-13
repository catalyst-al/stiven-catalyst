// Nga terreni (From the Floor, Aus der Praxis), issue 7, January 2027: Between two departments. The mistakes that get
// lost between teams, shifts and departments, and when a problem is solved on the spot or taken higher. Written in the
// format of the Management Review (lib/weekly/issues), drawn by the same pages under the name of the magazine
// (src/_data/magazine.js). The trend and the research are the editors', from the sources below; Milliken et al. and
// Detert & Burris were checked already for the Management Review (No. 52, Operational Treatise vol. 7), the Joint
// Commission alert was read in full for this issue. "From the floor" is passages from Stiven Janaqi's essays,
// shortened by whole sentences, not rewritten. The Albanian draft and its fact check: docs/revista/numri-07.md.
import { x, pc } from "../weekly/common.js";

export default {
  number: 7,
  slug: "nga-terreni-07",
  block: "operations",
  date: x("January 2027", "Janar 2027", "Januar 2027"),
  theme: [x("Between two", "Mes dy", "Zwischen zwei"), x("departments", "departamenteve", "Abteilungen")],
  sub: x(
    "Where work changes hands: how often communication failures sit behind harm in health care, what a hand-off needs from sender and receiver, coordination and silence in the research, answers from the floor, and an action list that closes the gap.",
    "Aty ku puna ndërron duar: sa shpesh dështimet në komunikim qëndrojnë pas dëmit në shëndetësi, çfarë i duhet një dorëzimi nga ai që dërgon dhe ai që merr, koordinimi dhe heshtja sipas kërkimeve, përgjigje nga terreni, dhe një listë veprimesh që e mbyll boshllëkun.",
    "Wo Arbeit in andere Hände geht: wie oft Kommunikationsfehler hinter Schäden im Gesundheitswesen stehen, was eine Übergabe von Sender und Empfänger braucht, Koordination und Schweigen in der Forschung, Antworten aus der Praxis und eine Maßnahmenliste, die die Lücke schließt."),
  // For Publications and the lists of issues.
  lead: x(
    "Many mistakes are not made inside a team but between two: where work changes hands and nobody owns the gap.",
    "Shumë gabime nuk bëhen brenda një ekipi, por mes dy ekipeve: aty ku puna ndërron duar dhe boshllëku nuk është i askujt.",
    "Viele Fehler entstehen nicht in einem Team, sondern zwischen zweien: wo Arbeit in andere Hände geht und die Lücke niemandem gehört."),
  seo: x(
    "Mistakes between departments: communication failures at hand-offs, relational coordination, silence and escalation, answers from the floor and an action list.",
    "Gabimet mes departamenteve: dështimet në dorëzime, koordinimi relacional, heshtja dhe eskalimi, përgjigje nga terreni dhe një listë veprimesh.",
    "Fehler zwischen Abteilungen: Kommunikation bei Übergaben, relationale Koordination, Schweigen und Eskalation, Antworten aus der Praxis, Maßnahmenliste."),
  feature: x(
    "In US malpractice cases, communication failures now play a part in two cases in five, and almost half of those failures happen between providers. Issue 7 asks what gets lost where work changes hands: what a hand-off needs from the sender and the receiver, what coordination between units does for the result, and why the problem that should go higher often stays where it is. Stiven Janaqi answers from the floor, and an action list with a name, a date and a check closes the issue.",
    "Në rastet e keqtrajtimit mjekësor në SHBA, dështimet në komunikim luajnë tani rol në dy raste nga pesë, dhe gati gjysma e tyre ndodhin mes vetë punonjësve të shëndetësisë. Numri 7 pyet çfarë humbet aty ku puna ndërron duar: çfarë i duhet një dorëzimi nga ai që dërgon dhe ai që merr, çfarë i jep rezultatit koordinimi mes njësive, dhe pse problemi që duhet çuar lart shpesh mbetet aty ku është. Stiven Janaqi përgjigjet nga terreni, dhe numri mbyllet me një listë veprimesh me emër, datë dhe kontroll.",
    "In Behandlungsfehlerfällen in den USA spielen Kommunikationsfehler inzwischen in zwei von fünf Fällen eine Rolle, und fast die Hälfte davon passiert zwischen den Behandelnden selbst. Ausgabe 7 fragt, was verloren geht, wo Arbeit in andere Hände geht: was eine Übergabe von Sender und Empfänger braucht, was Koordination zwischen Einheiten für das Ergebnis bedeutet und warum das Problem, das nach oben gehört, oft bleibt, wo es ist. Stiven Janaqi antwortet aus der Praxis; eine Maßnahmenliste mit Name, Datum und Prüfung schließt die Ausgabe ab."),
  figure: { n: pc(40), by: "Candello, 2025", t: x(
    "of US malpractice cases from 2014 to 2024 involved communication failures, up from about 30% in 2009–2013.",
    "e rasteve të keqtrajtimit mjekësor në SHBA nga 2014 deri në 2024 përfshinin dështime në komunikim, nga rreth 30% më 2009–2013.",
    "der Behandlungsfehlerfälle in den USA von 2014 bis 2024 betrafen Kommunikationsfehler, nach rund 30 % in den Jahren 2009–2013.") },
  teasers: [
    { page: "trend", kicker: x("Trend of the month", "Trendi i muajit", "Trend des Monats"),
      title: x("Two cases in five", "Dy raste në pesë", "Zwei von fünf Fällen") },
    { page: "coordination", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Coordination between units", "Koordinimi mes njësive", "Koordination zwischen Einheiten") },
    { page: "floor", kicker: x("From the floor", "Si e shoh nga terreni", "Aus der Praxis"),
      title: x("Sent, not received", "I dërguar, jo i marrë", "Gesendet, nicht empfangen") },
  ],
  sources: [
    { id: "candello-2025", by: "Candello (CRICO)", year: 2025, title: "2025 Benchmarking Report: Malpractice Risks from Communication Failures", url: "https://www.rmf.harvard.edu/News-and-Blog/Press-Releases-Home/Press-Releases/2025/November/2025BenchmarkingReport10yearlookbackComm", via: "Press release, 17 November 2025" },
    { id: "tjc-sea58-2017", by: "The Joint Commission", year: 2017, title: "Sentinel Event Alert, Issue 58: Inadequate hand-off communication", url: "https://digitalassets.jointcommission.org/api/public/content/a05e74ef89484e2084b6511189b73a99" },
    { id: "gittell-2000", by: "Gittell et al.", year: 2000, title: "Impact of relational coordination on quality of care, postoperative pain and functioning, and length of stay: a nine-hospital study of surgical patients, Medical Care 38(8)", url: "https://doi.org/10.1097/00005650-200008000-00005", via: "Abstract at PubMed" },
    { id: "boss-milliken-2003", by: "Milliken, Morrison & Hewlin", year: 2003, title: "An Exploratory Study of Employee Silence: Issues that Employees Don't Communicate Upward and Why, Journal of Management Studies 40(6)", url: "https://doi.org/10.1111/1467-6486.00387", via: "Authors' manuscript" },
    { id: "detert-burris-2007", by: "Detert & Burris", year: 2007, title: "Leadership Behavior and Employee Voice: Is the Door Really Open?, Academy of Management Journal 50(4)", url: "https://doi.org/10.5465/amj.2007.26279183", via: "Abstract" },
  ],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Reception and maintenance, the dock and the driver, the night shift and the morning: work rarely stays inside one team. This issue asks what gets lost where it changes hands, and when a problem should be solved on the spot or taken higher.",
        "Recepsioni dhe mirëmbajtja, rampa dhe shoferi, turni i natës dhe ai i mëngjesit: puna rrallë mbetet brenda një ekipi. Ky numër pyet çfarë humbet aty ku ajo ndërron duar, dhe kur një problem duhet zgjidhur në vend ose çuar më lart.",
        "Rezeption und Haustechnik, Rampe und Fahrer, Nachtschicht und Frühschicht: Arbeit bleibt selten in einem Team. Diese Ausgabe fragt, was verloren geht, wo sie in andere Hände geht, und wann ein Problem vor Ort gelöst oder nach oben gegeben werden sollte."),
      body: x(
        "In US malpractice cases from 2014 to 2024, communication failures played a part in 40%, and 45% of those failures were between providers. Where care providers coordinated better, patients rated their care better, and in a study of silence at work, 85% had at least once kept quiet about an issue they thought important. Stiven Janaqi answers from the floor, and an action list with a name, a date and a check closes the issue.",
        "Në rastet e keqtrajtimit mjekësor në SHBA nga 2014 deri në 2024, dështimet në komunikim luajtën rol në 40% të tyre, dhe 45% e këtyre dështimeve ishin mes punonjësve të shëndetësisë. Aty ku punonjësit e kujdesit koordinoheshin më mirë, pacientët e vlerësonin më mirë kujdesin, dhe në një studim për heshtjen në punë, 85% kishin heshtur të paktën një herë për një çështje që e mendonin të rëndësishme. Stiven Janaqi përgjigjet nga terreni, dhe numri mbyllet me një listë veprimesh me emër, datë dhe kontroll.",
        "In Behandlungsfehlerfällen in den USA von 2014 bis 2024 spielten Kommunikationsfehler in 40 % eine Rolle, 45 % davon zwischen Behandelnden. Wo sich die Behandelnden besser abstimmten, bewerteten Patienten ihre Versorgung besser, und in einer Studie zum Schweigen am Arbeitsplatz hatten 85 % mindestens einmal zu einem Thema geschwiegen, das sie für wichtig hielten. Stiven Janaqi antwortet aus der Praxis, und eine Maßnahmenliste mit Name, Datum und Prüfung schließt die Ausgabe."),
    },
    {
      id: "trend",
      kicker: x("Trend of the month", "Trendi i muajit", "Trend des Monats"),
      title: [x("Two cases", "Dy raste", "Zwei von"), x("in five", "në pesë", "fünf Fällen")],
      lead: x(
        "Candello, the malpractice data collaborative of CRICO, compared US malpractice cases over two periods. Communication failures were involved in about 30% from 2009 to 2013 and in 40% from 2014 to 2024.",
        "Candello, bashkëpunimi i të dhënave për keqtrajtimin mjekësor i CRICO-s, krahasoi rastet në SHBA në dy periudha. Dështimet në komunikim ishin pjesë e rreth 30% të rasteve nga 2009 deri në 2013 dhe e 40% nga 2014 deri në 2024.",
        "Candello, die Datenkooperation zu Behandlungsfehlern von CRICO, verglich Fälle in den USA aus zwei Zeiträumen. Kommunikationsfehler spielten von 2009 bis 2013 in rund 30 % eine Rolle, von 2014 bis 2024 in 40 %."),
      blocks: [
        { type: "columns", max: 50, height: 112, source: ["candello-2025"],
          label: x("US malpractice cases involving communication failures", "Rastet e keqtrajtimit mjekësor në SHBA me dështime në komunikim", "Behandlungsfehlerfälle in den USA mit Kommunikationsfehlern"),
          items: [
            { k: "2009–2013", v: 30, n: x("~30%", "~30%", "~30 %") },
            { k: "2014–2024", v: 40, n: pc(40), alert: true },
          ] },
        { type: "stats", cols: 2, items: [
          { n: pc(45), t: x("of these failures were between providers (2015 report: 47%)", "e këtyre dështimeve ishin mes punonjësve të shëndetësisë (raporti i 2015: 47%)", "dieser Fehler lagen zwischen Behandelnden (Bericht 2015: 47 %)") },
          { n: pc(63), t: x("were between provider and patient (2015 report: 58%)", "ishin mes punonjësit dhe pacientit (raporti i 2015: 58%)", "zwischen Behandelnden und Patienten (Bericht 2015: 58 %)") },
        ] },
        { type: "p", text: x(
          "Citing the earlier report, the Joint Commission puts the cost of communication failures at 1,744 deaths and $1.7 billion in malpractice costs over five years.",
          "Duke cituar raportin e mëparshëm, Joint Commission e vendos koston e dështimeve në komunikim në 1.744 vdekje dhe 1,7 miliardë dollarë kosto keqtrajtimi në pesë vjet.",
          "Gestützt auf den früheren Bericht beziffert die Joint Commission die Folgen von Kommunikationsfehlern auf 1.744 Todesfälle und 1,7 Milliarden Dollar an Schadenskosten in fünf Jahren.") },
        { type: "callout", reading: true, text: x(
          "Almost half of the failures happen between colleagues. The gap between two teams is part of the work, not outside it.",
          "Gati gjysma e dështimeve ndodhin mes kolegëve. Boshllëku mes dy ekipeve është pjesë e punës, jo jashtë saj.",
          "Fast die Hälfte der Fehler passiert zwischen Kollegen. Die Lücke zwischen zwei Teams gehört zur Arbeit, nicht daneben.") },
      ],
      note: x(
        "Candello's database holds a third of all US malpractice claims; the periods are different case sets, and a case can involve both kinds of failure.",
        "Baza e Candello-s mban një të tretën e të gjitha pretendimeve në SHBA; periudhat janë grupe të ndryshme rastesh, dhe një rast mund të përfshijë të dy llojet e dështimeve.",
        "Candellos Datenbank umfasst ein Drittel aller US-Ansprüche; die Zeiträume sind verschiedene Fallgruppen, und ein Fall kann beide Fehlerarten betreffen."),
      source: ["candello-2025", "tjc-sea58-2017"],
    },
    {
      id: "handoffs",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Sender", "Ai që dërgon", "Sender"), x("and receiver", "dhe ai që merr", "und Empfänger")],
      lead: x(
        "In 2017 the Joint Commission devoted a Sentinel Event Alert to failed hand-offs. A common problem, it writes, is that expectations are out of balance between the sender of the information and the receiver.",
        "Më 2017, Joint Commission i kushtoi dorëzimeve të dështuara një Sentinel Event Alert. Një problem i zakonshëm, shkruan ajo, është që pritshmëritë nuk përputhen mes atij që dërgon informacionin dhe atij që e merr.",
        "2017 widmete die Joint Commission gescheiterten Übergaben einen Sentinel Event Alert. Ein häufiges Problem, schreibt sie, sei, dass die Erwartungen von Sender und Empfänger der Information nicht übereinstimmen."),
      blocks: [
        { type: "donut", v: 69, n: pc(69), source: ["tjc-sea58-2017"], t: x(
          "of clinical learning environments in a US study had no standardized hand-off process; only 20% had some standardization.",
          "e mjediseve të formimit klinik në një studim në SHBA nuk kishin proces të standardizuar dorëzimi; vetëm 20% kishin njëfarë standardizimi.",
          "der klinischen Ausbildungsumgebungen in einer US-Studie hatten keinen standardisierten Übergabeprozess; nur 20 % hatten eine gewisse Standardisierung.") },
        { type: "p", text: x(
          "Contributing factors named in the alert: insufficient or misleading information, no safety culture, ineffective methods, lack of time, poor timing between sender and receiver, interruptions, no standard procedure and too few staff.",
          "Faktorët që përmend alarmi: informacion i pamjaftueshëm ose çorientues, mungesë e kulturës së sigurisë, metoda joefektive, mungesë kohe, kohë e keqe mes dërguesit dhe marrësit, ndërprerje, mungesë e procedurës standarde dhe staf i pakët.",
          "Die Faktoren, die der Alert nennt: unzureichende oder irreführende Information, fehlende Sicherheitskultur, unwirksame Methoden, Zeitmangel, schlechtes Timing zwischen Sender und Empfänger, Unterbrechungen, kein Standardverfahren und zu wenig Personal.") },
        { type: "callout", reading: true, text: x(
          "A hand-off has two ends. If only the sender has a standard, the receiver has to guess.",
          "Një dorëzim ka dy skaje. Nëse standard ka vetëm ai që dërgon, ai që merr duhet ta hamendësojë.",
          "Eine Übergabe hat zwei Enden. Hat nur der Sender einen Standard, muss der Empfänger raten.") },
      ],
      note: x(
        "Joint Commission, Sentinel Event Alert 58, read in full. The 69% and 20% come from an ACGME study as the alert reports it; that study was not read.",
        "Joint Commission, Sentinel Event Alert 58, lexuar i plotë. 69% dhe 20% vijnë nga një studim i ACGME-së, siç e jep alarmi; ai studim nuk u lexua.",
        "Joint Commission, Sentinel Event Alert 58, im Volltext gelesen. Die 69 % und 20 % stammen aus einer ACGME-Studie, wie der Alert sie wiedergibt; diese Studie wurde nicht gelesen."),
      source: ["tjc-sea58-2017"],
    },
    {
      id: "coordination",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Coordination", "Koordinimi", "Koordination"), x("between units", "mes njësive", "zwischen Einheiten")],
      lead: x(
        "Jody Hoffer Gittell and colleagues asked care providers in nine hospitals how well they coordinated, and set it against what 878 hip and knee replacement patients reported.",
        "Jody Hoffer Gittell dhe kolegët pyetën punonjësit e kujdesit në nëntë spitale sa mirë koordinoheshin, dhe e krahasuan me atë që raportuan 878 pacientë me protezë të ijës ose të gjurit.",
        "Jody Hoffer Gittell und Kollegen fragten Behandelnde in neun Krankenhäusern, wie gut sie sich abstimmten, und legten es neben die Angaben von 878 Patienten mit Hüft- oder Knieprothese."),
      blocks: [
        { type: "lists", cols: [
          { h: x("Communication that is", "Komunikim që është", "Kommunikation, die"), items: [
            x("frequent", "i shpeshtë", "häufig ist"),
            x("timely", "në kohë", "rechtzeitig kommt"),
            x("accurate", "i saktë", "genau ist"),
            x("aimed at solving the problem", "që synon zgjidhjen e problemit", "auf Problemlösung zielt"),
          ] },
          { h: x("Relationships of", "Marrëdhënie me", "Beziehungen mit"), accent: true, items: [
            x("shared goals", "qëllime të përbashkëta", "gemeinsamen Zielen"),
            x("shared knowledge", "njohuri të përbashkëta", "gemeinsamem Wissen"),
            x("mutual respect", "respekt të ndërsjellë", "gegenseitigem Respekt"),
          ] },
        ] },
        { type: "p", text: x(
          "This “relational coordination” differed significantly between the hospitals. Where it was stronger, patients rated their care better, reported less pain after the operation and left hospital sooner.",
          "Ky “koordinim relacional” ndryshonte dukshëm nga një spital në tjetrin. Aty ku ishte më i fortë, pacientët e vlerësonin më mirë kujdesin, raportonin më pak dhimbje pas operacionit dhe dilnin më shpejt nga spitali.",
          "Diese „relationale Koordination“ unterschied sich deutlich zwischen den Krankenhäusern. Wo sie stärker war, bewerteten Patienten ihre Versorgung besser, hatten nach der Operation weniger Schmerzen und verließen das Krankenhaus früher.") },
        { type: "callout", reading: true, text: x(
          "Coordination is not only a procedure. It is also two teams that know each other's goals and respect each other's work.",
          "Koordinimi nuk është vetëm procedurë. Është edhe nëse dy ekipe i njohin qëllimet e njëri-tjetrit dhe e respektojnë punën e tjetrit.",
          "Koordination ist nicht nur ein Verfahren. Sie ist auch die Frage, ob zwei Teams die Ziele des anderen kennen und seine Arbeit respektieren.") },
      ],
      note: x(
        "338 care providers and 878 patients, 1997; cross-sectional, so it shows association, not cause. Read in the abstract; the grouping into two lists is the editors'.",
        "338 punonjës të kujdesit dhe 878 pacientë, 1997; studim në një moment të vetëm, prandaj tregon lidhje, jo shkak. Lexuar te abstrakti; ndarja në dy lista është e redaksisë.",
        "338 Behandelnde und 878 Patienten, 1997; Querschnittsstudie, sie zeigt also einen Zusammenhang, keine Ursache. Gelesen im Abstract; die Aufteilung in zwei Listen stammt von der Redaktion."),
      source: ["gittell-2000"],
    },
    {
      id: "silence",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("The problem", "Problemi", "Das Problem,"), x("that stays down", "që mbetet poshtë", "das unten bleibt")],
      lead: x(
        "Frances Milliken, Elizabeth Morrison and Patricia Hewlin interviewed 40 people in full-time jobs about the issues they did not raise with their bosses, and why.",
        "Frances Milliken, Elizabeth Morrison dhe Patricia Hewlin intervistuan 40 njerëz me punë me kohë të plotë për çështjet që nuk ua ngritën shefave, dhe pse.",
        "Frances Milliken, Elizabeth Morrison und Patricia Hewlin befragten 40 Vollzeitbeschäftigte zu den Themen, die sie bei ihren Vorgesetzten nicht ansprachen, und warum."),
      blocks: [
        { type: "donut", v: 85, n: pc(85), source: ["boss-milliken-2003"], t: x(
          "had at least once felt unable to raise an issue with their boss, although they thought it important (2003).",
          "ishin ndier të paktën një herë se nuk mund t'i ngrinin shefit një çështje, edhe pse e mendonin të rëndësishme (2003).",
          "hatten sich mindestens einmal außerstande gefühlt, ein Thema beim Chef anzusprechen, obwohl sie es für wichtig hielten (2003).") },
        { type: "p", text: x(
          "Problems with processes were among the issues held back most often (35%). In a restaurant chain with 3,149 employees and 223 managers, Detert and Burris found that a manager's openness went more consistently with speaking up than transformational leadership did.",
          "Problemet me proceset ishin ndër çështjet që mbaheshin më shpesh për vete (35%). Në një zinxhir restorantesh me 3.149 punonjës dhe 223 menaxherë, Detert dhe Burris gjetën se hapja e menaxherit lidhej më qëndrueshëm me të folurit hapur sesa drejtimi transformues.",
          "Probleme mit Abläufen gehörten zu den am häufigsten verschwiegenen Themen (35 %). In einer Restaurantkette mit 3.149 Beschäftigten und 223 Führungskräften fanden Detert und Burris, dass die Offenheit der Führungskraft beständiger mit offenem Ansprechen einherging als transformationale Führung.") },
        { type: "callout", reading: true, text: x(
          "A problem that should go higher needs a clear line and a manager who is open to hearing it. Courage alone is not a system.",
          "Një problem që duhet çuar lart ka nevojë për një kufi të qartë dhe për një menaxher të hapur për ta dëgjuar. Guximi vetëm nuk është sistem.",
          "Ein Problem, das nach oben gehört, braucht eine klare Grenze und eine Führungskraft, die offen dafür ist. Mut allein ist kein System.") },
      ],
      note: x(
        "Milliken et al.: exploratory study, read in the authors' manuscript; the shares describe only this sample. Detert and Burris: read in the abstract. More in Management Review No. 52.",
        "Milliken et al.: studim eksplorues, lexuar te dorëshkrimi i autorëve; përqindjet përshkruajnë vetëm këtë mostër. Detert dhe Burris: lexuar te abstrakti. Më shumë te Management Review Nr. 52.",
        "Milliken et al.: explorative Studie, gelesen im Autorenmanuskript; die Anteile beschreiben nur diese Stichprobe. Detert und Burris: gelesen im Abstract. Mehr in Management Review Nr. 52."),
      source: ["boss-milliken-2003", "detert-burris-2007"],
    },
    {
      id: "floor",
      kicker: x("From the floor", "Si e shoh nga terreni", "Aus der Praxis"),
      title: [x("Sent,", "I dërguar,", "Gesendet,"), x("not received", "jo i marrë", "nicht empfangen")],
      lead: x(
        "Stiven Janaqi has been a Team Leader and an Area Manager in last-mile logistics and works today as a Night Auditor in hospitality.",
        "Stiven Janaqi ka qenë Team Leader dhe Area Manager në logjistikën e miljes së fundit, dhe sot punon si Night Auditor në hoteleri.",
        "Stiven Janaqi war Team Leader und Area Manager in der Last-Mile-Logistik und arbeitet heute als Night Auditor in der Hotellerie."),
      blocks: [
        { type: "qa", sign: "Stiven Janaqi", items: [
          { q: x("Where do mistakes get lost?", "Ku humbasin gabimet?", "Wo gehen Fehler verloren?"), a: [
            x("A department can do its own work very well, and the operation can still fail. It happens when nobody looks at what goes on between two departments.", "Një departament mund ta bëjë punën e vet shumë mirë, dhe operacioni prapë të dështojë. Kjo ndodh kur askush nuk sheh çfarë ndodh mes dy departamenteve.", "Eine Abteilung kann ihre eigene Arbeit sehr gut machen, und der Betrieb kann trotzdem scheitern. Das passiert, wenn niemand darauf achtet, was zwischen zwei Abteilungen geschieht."),
            x("A mistake can be measured in one place and born in another. So when I see a negative KPI, I would not start by looking for someone to blame. I would first try to understand at which point in the process the deviation began.", "Një gabim mund të matet në një vend dhe të ketë lindur në një tjetër. Prandaj, kur shoh një KPI negative, nuk do të nisja duke kërkuar fajtorin. Fillimisht do të përpiqesha të kuptoja në cilën pikë të procesit filloi devijimi.", "Ein Fehler kann an einer Stelle gemessen werden und an einer anderen entstanden sein. Wenn ich eine negative Kennzahl sehe, würde ich deshalb nicht zuerst nach einem Schuldigen suchen, sondern verstehen wollen, an welchem Punkt im Prozess die Abweichung begonnen hat."),
          ] },
          { q: x("Why is “I informed them” not enough?", "Pse nuk mjafton “E njoftova”?", "Warum reicht „Ich habe Bescheid gegeben“ nicht?"), a: [
            x("It is not enough for the first department to say “I informed them.” It has to be clear whether the other department has taken the matter on, what it is expected to do, and whether there is a deadline.", "Nuk mjafton që departamenti i parë të thotë: “E njoftova.” Duhet të jetë e qartë nëse departamenti tjetër e ka marrë përsipër çështjen, çfarë pritet të bëjë dhe nëse ka një afat.", "Es reicht nicht, wenn die erste Abteilung sagt: „Ich habe Bescheid gegeben.“ Es muss klar sein, ob die andere Abteilung die Sache übernommen hat, was von ihr erwartet wird und ob es eine Frist gibt."),
            x("Information sent is not always information received. And a problem reported is not necessarily a problem solved.", "Informacioni i dërguar nuk është gjithmonë informacion i marrë. Dhe një problem i raportuar nuk është domosdoshmërisht problem i zgjidhur.", "Gesendete Information ist nicht immer empfangene Information. Und ein gemeldetes Problem ist nicht unbedingt ein gelöstes Problem."),
          ] },
          { q: x("When should a problem go higher?", "Kur duhet çuar një problem më lart?", "Wann gehört ein Problem nach oben?"), a: [
            x("One person is more careful and calls about everything; another is more self-assured and calls about nothing. If the system does not say where the line is, the result depends on who happened to be on shift that night.", "Njëri është më i kujdesshëm dhe telefonon për gjithçka; tjetri është më i sigurt në vetvete dhe nuk telefonon për asgjë. Nëse sistemi nuk e thotë ku është kufiri, rezultati varet nga kush rastisi në turn atë natë.", "Der eine ist vorsichtiger und ruft bei allem an, der andere ist selbstsicherer und ruft bei nichts an. Sagt das System nicht, wo die Grenze liegt, hängt das Ergebnis davon ab, wer in dieser Nacht zufällig Schicht hatte."),
            x("Ownership does not mean always solving it yourself. It means taking the problem to where the right decision can be made, with the right information.", "Të marrësh përgjegjësi nuk do të thotë ta zgjidhësh gjithmonë vetë. Do të thotë ta çosh problemin atje ku mund të merret vendimi i duhur, me informacionin e duhur.", "Verantwortung übernehmen heißt nicht, es immer selbst zu lösen. Es heißt, das Problem dorthin zu bringen, wo die richtige Entscheidung getroffen werden kann, mit den richtigen Informationen."),
          ] },
        ] },
        { type: "callout", label: x("A question for you", "Pyetja për ty", "Eine Frage an Sie"), text: x(
          "Where in your operation does work change hands without anyone confirming that it arrived?",
          "Ku në operacionin tënd puna ndërron duar pa e konfirmuar askush që arriti?",
          "Wo in Ihrem Betrieb geht Arbeit in andere Hände, ohne dass jemand bestätigt, dass sie angekommen ist?") },
      ],
      note: x(
        "Passages from the essays “Mistakes get lost between departments” and “When to solve it yourself and when to take it higher”, shortened, not rewritten.",
        "Pjesë nga esetë “Gabimet humbasin mes departamenteve” dhe “Kur ta zgjidhësh vetë dhe kur ta çosh lart”, të shkurtuara, jo të rishkruara.",
        "Passagen aus den Essays „Fehler gehen zwischen den Abteilungen verloren“ und „Wann Sie es selbst lösen und wann Sie es nach oben weitergeben“, gekürzt, nicht umgeschrieben."),
    },
    {
      id: "tool", tool: "/tools/action-tracker/", more: "mistakes-get-lost-between-departments",
      kicker: x("Tool of the month", "Mjeti i muajit", "Werkzeug der Ausgabe"),
      title: [x("Who closes", "Kush e mbyll", "Wer schließt"), x("the gap", "boshllëkun", "die Lücke")],
      lead: x(
        "What is passed on but owned by nobody stays open. The Action Tracker gives every open matter an owner, a due date, a status from Open to Verified and a line for how you will know it worked, with overdue items first.",
        "Ajo që kalohet, por nuk është e askujt, mbetet e hapur. Action Tracker i jep çdo çështjeje të hapur një përgjegjës, një afat, një status nga E hapur te Verifikuar dhe një rresht për si do ta dish që funksionoi, me të vonuarat në krye.",
        "Was weitergegeben wird, aber niemandem gehört, bleibt offen. Der Action Tracker gibt jedem offenen Punkt einen Verantwortlichen, ein Datum, einen Status von Offen bis Bestätigt und eine Zeile dafür, woran Sie erkennen, dass es gewirkt hat; Überfälliges zuerst."),
      blocks: [
        { type: "rows", compact: true, label: x("Five questions for every handover point", "Pesë pyetje për çdo pikë kalimi", "Fünf Fragen für jeden Übergabepunkt"), items: [
          { h: x("What has to be finished first?", "Çfarë duhet përfunduar më parë?", "Was muss vorher fertig sein?"), p: x("the action, as a verb", "veprimi, si folje", "die Maßnahme, als Verb") },
          { h: x("Who hands over, who accepts?", "Kush dorëzon, kush pranon?", "Wer übergibt, wer nimmt an?"), p: x("one owner, by name", "një përgjegjës, me emër", "ein Verantwortlicher, mit Namen") },
          { h: x("What information travels with it?", "Çfarë informacioni kalon bashkë?", "Welche Information geht mit?"), p: x("the detail and the area", "hollësia dhe zona", "Details und Bereich") },
          { h: x("How is the handover confirmed?", "Si konfirmohet kalimi?", "Wie wird die Übergabe bestätigt?"), p: x("the check, then Verified", "kontrolli, pastaj Verifikuar", "die Prüfung, dann Bestätigt") },
          { h: x("Who answers if a problem is found?", "Kush përgjigjet nëse del problem?", "Wer steht ein, wenn ein Problem auftaucht?"), p: x("the owner, and a date", "përgjegjësi, dhe një datë", "der Verantwortliche, und ein Datum") },
        ] },
        { type: "callout", reading: true, text: x(
          "Done is not verified. A handover closes when the next team confirms it, not when the first one sends it.",
          "Kryer nuk është verifikuar. Një kalim mbyllet kur e konfirmon ekipi tjetër, jo kur e dërgon i pari.",
          "Erledigt ist nicht bestätigt. Eine Übergabe ist abgeschlossen, wenn das nächste Team sie bestätigt, nicht wenn das erste sie abschickt.") },
      ],
      note: x(
        "The five questions are the handover check of Stiven Janaqi's essay “Mistakes get lost between departments”; the fields beside them are the editors', from the Action Tracker.",
        "Pesë pyetjet janë kontrolli i kalimit nga eseja e Stiven Janaqit “Gabimet humbasin mes departamenteve”; fushat pranë tyre janë të redaksisë, nga Action Tracker.",
        "Die fünf Fragen sind der Übergabe-Check aus Stiven Janaqis Essay „Fehler gehen zwischen den Abteilungen verloren“; die Felder daneben stammen von der Redaktion, aus dem Action Tracker."),
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
