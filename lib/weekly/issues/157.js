// Management Review, No. 157: Who gets the thankless tasks: a request for volunteers that women answered more often,
// a lab task everyone wanted done by someone else, why the same task falls to the same people (volunteering, being
// asked, saying yes, a shared belief), who gets asked and what a fine for refusing changed, how service is counted, and
// a card for the tasks nobody is promoted for. Block: Role. Facts and their sources:
// docs/revista/management-review-nr-157.md. Read in full: Babcock, Recalde, Vesterlund & Weingart (2017, American
// Economic Review, the published article from Lise Vesterlund's page at the University of Pittsburgh; the online
// appendix was not read), Babcock, Recalde & Vesterlund (2017, AER Papers & Proceedings, the published article from
// the same page) and Guarino & Borden (IZA Discussion Paper 10010, June 2016, published in Research in Higher
// Education, 2017; the journal pages were not read). Mitchell & Hesli (2013), Misra et al. (2012) and Porter (2007)
// appear only as Babcock et al. and Guarino & Borden report them, and are not cited. Rated on potential is No. 127,
// asking for advice and help No. 91.
import { x, pc } from "../common.js";

const dec = (n) => x(n, n.replace(".", ","), n.replace(".", ","));
const pcd = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 157,
  block: "role",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("Who gets", "Kush i merr", "Wer bekommt"), x("the thankless tasks", "detyrat pa shpërblim", "die undankbaren Aufgaben")],
  sub: x(
    "An e-mail asking for volunteers, a task everyone wanted done by someone else, why the same task lands on the same people, who gets asked and who says yes, how service is counted, and a card for the tasks nobody is promoted for.",
    "Një email që kërkonte vullnetarë, një detyrë që të gjithë donin ta bënte dikush tjetër, pse e njëjta detyrë bie te të njëjtit njerëz, kush pyetet dhe kush thotë po, si numërohet shërbimi, dhe një kartë për detyrat që nuk të ngrenë në detyrë.",
    "Eine E-Mail, die Freiwillige suchte, eine Aufgabe, die jeder lieber einem anderen überließ, warum dieselbe Aufgabe bei denselben Leuten landet, wer gefragt wird und wer Ja sagt, wie Dienste gezählt werden, und eine Karte für Aufgaben ohne Aufstieg."),
  seo: x(
    "Thankless tasks at work: who volunteers, who is asked and who says yes, what experiments and faculty data show, and a card for sharing the load fairly.",
    "Detyrat pa shpërblim në punë: kush del vullnetar, kush pyetet dhe kush thotë po, çfarë tregojnë eksperimentet dhe të dhënat, dhe një kartë për ndarjen.",
    "Undankbare Aufgaben: wer sich meldet, wer gefragt wird und wer Ja sagt, was Experimente und Hochschuldaten zeigen, und eine Karte für faire Verteilung."),
  feature: x(
    "Every team has tasks that help everyone and count for little: the minutes, the committee, the onboarding, the party. When a US university asked its faculty by e-mail to join a senate committee, 7.0% of women said yes and 2.6% of men. Issue 157 shows what a lab game found behind the gap, why the same task falls to the same people, who gets asked and who agrees, how such work is counted, and ends with a card for sharing it.",
    "Çdo ekip ka detyra që ndihmojnë të gjithë dhe vlejnë pak për karrierën: procesverbali, komisioni, njohja e të rinjve me punën, festa. Kur një universitet amerikan i ftoi me email pedagogët të hynin në një komision të senatit, thanë po 7,0% e grave dhe 2,6% e burrave. Numri 157 tregon çfarë gjeti një lojë laboratori pas këtij hendeku, pse e njëjta detyrë bie te të njëjtit njerëz, kush pyetet dhe kush pranon, si numërohet kjo punë, dhe mbyllet me një kartë për ndarjen e saj.",
    "Jedes Team hat Aufgaben, die allen helfen und wenig zählen: das Protokoll, der Ausschuss, die Einarbeitung, die Feier. Als eine US-Universität ihre Lehrenden per E-Mail für einen Senatsausschuss suchte, sagten 7,0 % der Frauen Ja und 2,6 % der Männer. Ausgabe 157 zeigt, was ein Laborspiel hinter der Lücke fand, warum dieselbe Aufgabe bei denselben Leuten landet, wer gefragt wird und wer zusagt, wie solche Arbeit gezählt wird, und endet mit einer Karte."),
  figure: { n: pcd("7.0"), by: "Babcock, Recalde, Vesterlund & Weingart, 2017", t: x(
    "of women faculty volunteered when a US university asked all its faculty by e-mail to serve on a senate committee; of men, 2.6%.",
    "e pedagogeve gra dolën vullnetare kur një universitet amerikan i ftoi me email të gjithë pedagogët të shërbenin në një komision të senatit; e burrave, 2,6%.",
    "der Professorinnen meldeten sich, als eine US-Universität alle Lehrenden per E-Mail für einen Senatsausschuss suchte; bei den Männern 2,6 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("One e-mail, two answers", "Një email, dy përgjigje", "Eine E-Mail, zwei Antworten") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Who gets asked", "Kush pyetet", "Wer gefragt wird") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The thankless-task card", "Karta e detyrave pa shpërblim", "Die Karte der undankbaren Aufgaben") },
  ],
  sources: ["chores-babcock-2017", "chores-babcock-backlash-2017", "chores-guarino-2017"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Some work keeps a team running and is barely seen at review time: taking the minutes, training the new colleague, sitting on the committee, organising the party. Someone has to do it, and everyone would rather it were someone else. This issue asks who ends up doing it, and why.",
        "Një pjesë e punës e mban ekipin në këmbë dhe mezi shihet në vlerësim: të mbash procesverbalin, të mësosh kolegun e ri, të ulesh në komision, të organizosh festën. Dikush duhet ta bëjë, dhe secili do të donte ta bënte dikush tjetër. Ky numër pyet kush e bën në fund, dhe pse.",
        "Manche Arbeit hält ein Team am Laufen und fällt bei der Beurteilung kaum auf: Protokoll führen, die neue Kollegin einarbeiten, im Ausschuss sitzen, die Feier planen. Jemand muss es tun, und jeder hätte lieber, dass es ein anderer tut. Diese Ausgabe fragt, wer es am Ende tut, und warum."),
      body: x(
        "The story is one e-mail to 3,271 faculty and who answered yes. The numbers come from a lab game in which everyone wanted a task done by someone else. The model sets out why the same task lands on the same people. The research adds a person who asks, and a fine for refusing. The measure shows how service was counted in a university's records. A card for the thankless tasks closes the issue.",
        "Historia është një email drejtuar 3.271 pedagogëve dhe kush u përgjigj po. Shifrat vijnë nga një lojë laboratori ku secili donte që detyrën ta bënte dikush tjetër. Modeli shpjegon pse e njëjta detyrë bie te të njëjtit njerëz. Kërkimi shton dikë që pyet, dhe një gjobë për refuzimin. Matja tregon si u numërua shërbimi në regjistrat e një universiteti. Një kartë për detyrat pa shpërblim e mbyll numrin.",
        "Die Geschichte ist eine E-Mail an 3.271 Lehrende und wer Ja sagte. Die Zahlen stammen aus einem Laborspiel, in dem jeder eine Aufgabe lieber einem anderen überließ. Das Modell zeigt, warum dieselbe Aufgabe bei denselben Leuten landet. Die Forschung fügt jemanden hinzu, der fragt, und eine Strafe fürs Nein. Die Messung zeigt, wie Dienste in den Akten einer Universität gezählt wurden. Eine Karte schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("One e-mail,", "Një email,", "Eine E-Mail,"), x("two answers", "dy përgjigje", "zwei Antworten")],
      lead: x(
        "Each year the chair of the faculty senate at a large US public university e-mails all faculty asking for volunteers for its committees. In 2012–2013 it went to 3,271 people, 24.7% of them women. Serving helps the university and counts little for promotion.",
        "Çdo vit kryetari i senatit akademik në një universitet të madh publik amerikan u dërgon email të gjithë pedagogëve dhe kërkon vullnetarë për komisionet. Në vitin 2012–2013 emaili shkoi te 3.271 vetë, 24,7% prej tyre gra. Shërbimi e ndihmon universitetin dhe vlen pak për ngritjen në detyrë.",
        "Jedes Jahr bittet der Vorsitzende des Senats einer großen öffentlichen US-Universität alle Lehrenden per E-Mail um Freiwillige für seine Ausschüsse. 2012–2013 ging sie an 3.271 Personen, 24,7 % davon Frauen. Der Dienst hilft der Universität und zählt für die Beförderung wenig."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pcd("7.0"), t: x("of women volunteered for a committee, against 2.6% of men", "e grave dolën vullnetare për një komision, kundrejt 2,6% të burrave", "der Frauen meldeten sich für einen Ausschuss, gegenüber 2,6 % der Männer") },
          { n: pcd("37.5"), t: x("of committee members were women, though women were 24.7% of faculty", "e anëtarëve të komisioneve ishin gra, ndonëse gratë ishin 24,7% e pedagogëve", "der Ausschussmitglieder waren Frauen, obwohl Frauen 24,7 % der Lehrenden stellten") },
        ] },
        { type: "p", text: x(
          "Few answered at all: 92% ignored the e-mail, 4.3% declined and 3.7% said yes. The gap held with rank, medicine and science fields controlled. In a poll of 48 Carnegie Mellon faculty, 89.6% ranked research above committee work as the better route to promotion for a junior professor.",
          "Pak u përgjigjën fare: 92% e shpërfillën emailin, 4,3% refuzuan dhe 3,7% thanë po. Hendeku mbeti edhe me gradën, mjekësinë dhe shkencat të kontrolluara. Në një pyetësor me 48 pedagogë në Carnegie Mellon, 89,6% e vunë kërkimin mbi komisionin si rrugën më të mirë drejt ngritjes për një pedagog të ri.",
          "Kaum jemand antwortete: 92 % ignorierten die E-Mail, 4,3 % sagten ab, 3,7 % zu. Die Lücke blieb bei gleichem Rang, Medizin und MINT-Fach. In einer Umfrage unter 48 Lehrenden der Carnegie Mellon stellten 89,6 % Forschung über Ausschussarbeit als besseren Weg junger Professoren zur Beförderung.") },
        { type: "callout", reading: true, text: x(
          "Nobody was singled out: everyone got the same e-mail. The difference lay in who answered it with a yes.",
          "Askush nuk u veçua: të gjithë morën të njëjtin email. Ndryshimi qëndronte te kush iu përgjigj me po.",
          "Niemand wurde herausgegriffen: Alle bekamen dieselbe E-Mail. Der Unterschied lag darin, wer mit Ja antwortete.") },
      ],
      note: x(
        "Babcock, Recalde, Vesterlund & Weingart (2017), American Economic Review; the e-mail data come from Tannenbaum and colleagues, who were testing the wording. Not answering counts as no. The committee share is from the university's website. The promotion gap made by ratings of potential is in No. 127.",
        "Babcock, Recalde, Vesterlund & Weingart (2017), American Economic Review; të dhënat e emailit vijnë nga Tannenbaum dhe kolegët, që po provonin formulimin. Mospërgjigjja numërohet si jo. Pjesa në komisione është nga faqja e universitetit. Hendeku në ngritje që krijojnë vlerësimet e potencialit është te Nr. 127.",
        "Babcock, Recalde, Vesterlund & Weingart (2017), American Economic Review; die E-Mail-Daten stammen von Tannenbaum und Kollegen, die die Formulierung testeten. Keine Antwort zählt als Nein. Der Anteil in den Ausschüssen stammt von der Website der Universität. Die Beförderungslücke durch Potenzialurteile steht in Nr. 127."),
      source: ["chores-babcock-2017"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The task nobody", "Detyra që askush", "Die Aufgabe,"), x("wants to click", "nuk do ta klikojë", "die keiner klicken will")],
      lead: x(
        "To see whether women simply like such tasks more, the authors went to a lab in Pittsburgh. In each of ten rounds, three strangers had two minutes. If nobody clicked, each got $1. If one clicked, that person got $1.25 and the other two $2 each.",
        "Për të parë nëse gratë thjesht i pëlqejnë më shumë këto detyra, autorët shkuan në një laborator në Pittsburgh. Në secilin nga dhjetë raundet, tre të panjohur kishin dy minuta. Nëse nuk klikonte askush, secili merrte 1 dollar. Nëse klikonte njëri, ai merrte 1,25 dollarë dhe dy të tjerët nga 2 dollarë.",
        "Um zu prüfen, ob Frauen solche Aufgaben einfach lieber mögen, gingen die Autoren in ein Labor in Pittsburgh. In jeder von zehn Runden hatten drei Fremde zwei Minuten. Klickte niemand, bekam jeder 1 Dollar. Klickte einer, bekam er 1,25 Dollar und die anderen beiden je 2 Dollar."),
      blocks: [
        { type: "pairs", from: x("Men", "Burrat", "Männer"), to: x("Women", "Gratë", "Frauen"), max: 5, source: ["chores-babcock-2017"],
          label: x("Average number of rounds in which a person clicked, of 10, by kind of session", "Numri mesatar i raundeve kur një person klikoi, nga 10, sipas llojit të seancës", "Durchschnittliche Zahl der Runden, in denen eine Person klickte, von 10, nach Art der Sitzung"),
          rows: [
            { k: x("Men and women", "Burra dhe gra", "Männer und Frauen"), a: 2.3, an: dec("2.3"), b: 3.4, bn: dec("3.4"), alert: true },
            { k: x("Only one sex", "Vetëm një gjini", "Nur ein Geschlecht"), a: 2.67, an: dec("2.67"), b: 2.71, bn: dec("2.71") },
          ] },
        { type: "p", text: x(
          "In mixed sessions women clicked 48% more often, from the first round on, and measures of risk, altruism and agreeableness did not explain it. In sessions of only men or only women, where everyone could see who was in the room, the gap was gone: men clicked more, women less.",
          "Në seancat e përziera gratë klikuan 48% më shpesh, që nga raundi i parë, dhe matjet e rrezikut, altruizmit dhe butësisë nuk e shpjeguan këtë. Në seancat vetëm me burra ose vetëm me gra, ku secili e shihte kush ishte në sallë, hendeku u zhduk: burrat klikuan më shumë, gratë më pak.",
          "In gemischten Sitzungen klickten Frauen 48 % häufiger, ab der ersten Runde, und Maße für Risiko, Altruismus und Verträglichkeit erklärten das nicht. In Sitzungen nur mit Männern oder nur mit Frauen, in denen jeder sah, wer im Raum war, verschwand die Lücke: Männer klickten mehr, Frauen weniger.") },
        { type: "callout", reading: true, text: x(
          "The same kind of people acted differently when the room changed. What moved was not character, but what each expected the others to do.",
          "I njëjti lloj njerëzish veproi ndryshe kur ndryshoi salla. Ajo që lëvizi nuk ishte karakteri, por çfarë priste secili që të bënin të tjerët.",
          "Dieselbe Art Menschen handelte anders, als sich der Raum änderte. Was sich bewegte, war nicht der Charakter, sondern was jeder von den anderen erwartete.") },
      ],
      note: x(
        "Babcock et al. (2017), Experiments 1 and 2: 150 students in mixed sessions (82 men, 68 women) and 117 in single-sex ones (51 men, 66 women), from introductory economics classes. Gender was not mentioned until the final questionnaire. Groups got the task done in 84.2% and 80.8% of rounds.",
        "Babcock et al. (2017), eksperimentet 1 dhe 2: 150 studentë në seanca të përziera (82 burra, 68 gra) dhe 117 në seanca me një gjini (51 burra, 66 gra), nga kurset hyrëse të ekonomisë. Gjinia nuk u përmend deri në pyetësorin përfundimtar. Grupet e kryen detyrën në 84,2% dhe 80,8% të raundeve.",
        "Babcock et al. (2017), Experimente 1 und 2: 150 Studierende in gemischten Sitzungen (82 Männer, 68 Frauen) und 117 in getrennten (51 Männer, 66 Frauen), aus Einführungskursen in Volkswirtschaft. Das Geschlecht wurde erst im Schlussfragebogen erwähnt. Die Gruppen erledigten die Aufgabe in 84,2 % und 80,8 % der Runden."),
      source: ["chores-babcock-2017"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Why it lands", "Pse bie", "Warum sie bei"), x("on the same people", "te të njëjtit", "denselben landet")],
      lead: x(
        "The studies point to four steps that put the same task on the same people, and a fifth the authors suspect but did not test. Saying yes is not a mistake: in the game, if nobody else will, doing the task pays more than leaving it undone.",
        "Studimet tregojnë katër hapa që e vënë të njëjtën detyrë te të njëjtit njerëz, dhe një të pestë që autorët e dyshojnë, por nuk e provuan. Të thuash po nuk është gabim: në lojë, nëse nuk e bën dikush tjetër, ta bësh detyrën paguan më shumë se ta lësh pa bërë.",
        "Die Studien zeigen vier Schritte, die dieselbe Aufgabe denselben Leuten zuweisen, und einen fünften, den die Autoren vermuten, aber nicht prüften. Ja zu sagen ist kein Fehler: Wenn es im Spiel sonst keiner tut, bringt die Aufgabe mehr, als sie liegen zu lassen."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Stepping forward", "Dalja përpara", "Sich melden"), p: x("in a mixed group women volunteer more, in a group of women they do not", "në një grup të përzier gratë dalin më shumë vullnetare, në një grup grash jo", "in gemischten Gruppen melden sich Frauen öfter, unter Frauen nicht") },
          { h: x("Being asked", "Të pyeturit", "Gefragt werden"), p: x("men and women alike ask a woman more often", "si burrat, edhe gratë pyesin më shpesh një grua", "Männer wie Frauen fragen öfter eine Frau") },
          { h: x("Saying yes", "Të thuash po", "Ja sagen"), p: x("asked, women agree more often than men", "kur pyeten, gratë pranojnë më shpesh se burrat", "gefragt, sagen Frauen öfter zu als Männer") },
          { h: x("The belief", "Besimi", "Die Erwartung"), p: x("everyone expects women to say yes, so others wait longer", "të gjithë presin që gratë të thonë po, prandaj të tjerët presin më gjatë", "alle erwarten ein Ja von Frauen, also warten andere länger") },
          { h: x("The loop", "Rrethi", "Der Kreislauf"), p: x("each yes may confirm the belief, and the hours leave the work that is judged", "çdo po mund ta forcojë besimin, dhe orët ikin nga puna që vlerësohet", "jedes Ja kann die Erwartung bestätigen, und die Stunden fehlen der bewerteten Arbeit") },
        ] },
        { type: "p", text: x(
          "Students asked to predict the game rated a woman 2.3 points more likely to click than a man with the same profile: the right direction, too small a size. In a separate test of generosity, women were not more altruistic than men, and no one was kinder to men than to women.",
          "Studentët që u pyetën të parashikonin lojën e vlerësuan një grua 2,3 pikë më të prirur të klikonte se një burrë me të njëjtin profil: drejtimi i saktë, madhësia shumë e vogël. Në një provë më vete për bujarinë, gratë nuk ishin më altruiste se burrat, dhe askush nuk ishte më i mirë me burrat se me gratë.",
          "Studierende, die das Spiel vorhersagen sollten, hielten eine Frau für 2,3 Punkte wahrscheinlicher klickend als einen Mann mit gleichem Profil: richtige Richtung, zu kleine Größe. In einem eigenen Test der Großzügigkeit waren Frauen nicht altruistischer als Männer, und niemand war zu Männern netter als zu Frauen.") },
      ],
      note: x(
        "Rows grouped by the editors from Babcock et al. (2017); the loop is the authors' conjecture for repeated settings, not tested. The 2.3 points are percentage points (Experiment 4, the 84 students paid for accurate guesses); the generosity test is Experiment 5 (42 students). Asking for advice and help is No. 91.",
        "Rreshtat të grupuara nga redaksia nga Babcock et al. (2017); rrethi është hamendësim i autorëve për situata që përsëriten, i paprovuar. 2,3 pikët janë pikë përqindjeje (eksperimenti 4, 84 studentët e paguar për hamendësime të sakta); prova e bujarisë është eksperimenti 5 (42 studentë). Të kërkosh këshillë dhe ndihmë është te Nr. 91.",
        "Zeilen von der Redaktion gruppiert nach Babcock et al. (2017); der Kreislauf ist eine ungeprüfte Vermutung der Autoren für wiederholte Lagen. Die 2,3 Punkte sind Prozentpunkte (Experiment 4, die 84 für genaue Schätzungen bezahlten Studierenden); der Großzügigkeitstest ist Experiment 5 (42 Studierende). Um Rat und Hilfe bitten steht in Nr. 91."),
      source: ["chores-babcock-2017"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Who gets", "Kush", "Wer"), x("asked", "pyetet", "gefragt wird")],
      lead: x(
        "In a third experiment a fourth player, who could not click, had to ask one of the three to do it. Before each round every participant saw photos of the three and chose whom they would ask. Then the two minutes ran as before, and anyone could still click.",
        "Në një eksperiment të tretë, një lojtar i katërt, që nuk mund të klikonte, duhej t'i kërkonte njërit nga të tre ta bënte. Para çdo raundi, secili pjesëmarrës shihte fotot e të treve dhe zgjidhte kë do të pyeste. Pastaj dy minutat rrodhën si më parë, dhe kushdo mund të klikonte prapë.",
        "In einem dritten Experiment musste ein vierter Spieler, der nicht klicken konnte, einen der drei darum bitten. Vor jeder Runde sah jeder die Fotos der drei und wählte, wen er fragen würde. Dann liefen die zwei Minuten wie zuvor, und jeder konnte weiterhin klicken."),
      blocks: [
        { type: "pairs", from: x("Men", "Burrat", "Männer"), to: x("Women", "Gratë", "Frauen"), max: 100, source: ["chores-babcock-2017"],
          label: x("Clicked in a round, % of players, by whether they had been asked (80 students)", "Klikuan në një raund, % e lojtarëve, sipas nëse ishin pyetur (80 studentë)", "Klickten in einer Runde, % der Spieler, nach Bitte oder nicht (80 Studierende)"),
          rows: [
            { k: x("Not asked", "Pa u pyetur", "Nicht gefragt"), a: 14, an: pc(14), b: 14, bn: pc(14) },
            { k: x("Asked", "Të pyetur", "Gefragt"), a: 51, an: pc(51), b: 76, bn: pc(76), alert: true },
          ] },
        { type: "p", text: x(
          "Over ten rounds women drew 11.1 requests on average, men 8.7. Where both could be asked, a woman was chosen 39% of the time, a man 27%, by women as by men. In a repeat with a fine for refusing, the gap in requests stayed; only men asked women more, and men fined the person asked harder: 18.9 cents against 6.4.",
          "Gjatë dhjetë raundeve gratë morën mesatarisht 11,1 kërkesa, burrat 8,7. Aty ku mund të pyeteshin të dy, u zgjodh një grua 39% të herëve, një burrë 27%, si nga gratë, ashtu edhe nga burrat. Në një përsëritje me gjobë për refuzimin, hendeku në kërkesa mbeti; vetëm burrat pyetën më shumë gratë, dhe burrat e gjobitën më rëndë të pyeturin: 18,9 cent kundrejt 6,4.",
          "In zehn Runden erhielten Frauen im Schnitt 11,1 Bitten, Männer 8,7. Wo beide in Frage kamen, wurde zu 39 % eine Frau gewählt, zu 27 % ein Mann, von Frauen wie Männern. In einer Wiederholung mit Strafe fürs Nein blieb die Lücke; nur Männer fragten öfter Frauen, und Männer straften den Gefragten härter: 18,9 Cent gegen 6,4.") },
        { type: "callout", reading: true, text: x(
          "A request is not a neutral question. It lands most often on the person everyone expects to say yes, and that person most often does.",
          "Një kërkesë nuk është pyetje asnjanëse. Bie më shpesh te personi që të gjithë presin të thotë po, dhe ai person më shpesh e thotë.",
          "Eine Bitte ist keine neutrale Frage. Sie trifft am häufigsten die Person, von der alle ein Ja erwarten, und diese sagt es am häufigsten.") },
      ],
      note: x(
        "Babcock et al. (2017), Experiment 3, four sessions of 20 (37 men, 43 women). Babcock, Recalde & Vesterlund (2017), AER Papers & Proceedings: 160 students, profiles instead of photos; the fines are averages when nobody clicked, and cost the asker 1 cent per 3 cents taken.",
        "Babcock et al. (2017), eksperimenti 3, katër seanca me nga 20 vetë (37 burra, 43 gra). Babcock, Recalde & Vesterlund (2017), AER Papers & Proceedings: 160 studentë, profile në vend të fotove; gjobat janë mesatare kur nuk klikoi askush, dhe i kushtonin pyetësit 1 cent për çdo 3 cent të marrë.",
        "Babcock et al. (2017), Experiment 3, vier Sitzungen zu 20 (37 Männer, 43 Frauen). Babcock, Recalde & Vesterlund (2017), AER Papers & Proceedings: 160 Studierende, Profile statt Fotos; die Strafen sind Mittelwerte, wenn niemand klickte, und kosteten den Fragenden 1 Cent je 3 abgezogene Cent."),
      source: ["chores-babcock-2017", "chores-babcock-backlash-2017"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Counting the", "Të numërosh", "Den Dienst"), x("service", "shërbimin", "zählen")],
      lead: x(
        "Cassandra Guarino and Victor Borden counted service in two ways: the yearly activity reports that 1,401 professors at two campuses of a Midwestern US university filed for 2012, used for merit pay, and a 2014 survey in which faculty at 143 institutions gave their weekly hours.",
        "Cassandra Guarino dhe Victor Borden e numëruan shërbimin në dy mënyra: raportet vjetore të veprimtarisë që 1.401 profesorë në dy kampuse të një universiteti në Midwest-in amerikan dorëzuan për vitin 2012, të përdorura për shpërblimet, dhe një anketë e vitit 2014 ku pedagogë në 143 institucione dhanë orët e tyre javore.",
        "Cassandra Guarino und Victor Borden zählten Dienste auf zwei Wegen: die Jahresberichte, die 1.401 Professoren an zwei Standorten einer Universität im Mittleren Westen der USA für 2012 einreichten und die über Leistungszulagen entschieden, und eine Umfrage von 2014, in der Lehrende an 143 Hochschulen ihre Wochenstunden nannten."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("1.28"), t: x("more service activities a year reported by women than by men of the same rank, race and field", "veprimtari shërbimi më shumë në vit raportuan gratë se burrat me të njëjtën gradë, racë dhe fushë", "Dienstaktivitäten mehr pro Jahr meldeten Frauen als Männer gleichen Rangs, gleicher Herkunft und gleichen Fachs") },
          { n: dec("0.6"), t: x("hours more of service a week reported by women in the national survey", "orë më shumë shërbim në javë raportuan gratë në anketën kombëtare", "Stunden mehr Dienst pro Woche meldeten Frauen in der landesweiten Umfrage") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("Inside or outside", "Brenda apo jashtë", "Innen oder außen"), p: x("department and campus against profession and community; the gap was inside", "departamenti dhe kampusi kundrejt profesionit dhe komunitetit; hendeku ishte brenda", "Institut und Campus gegen Fach und Gemeinde; die Lücke lag innen") },
          { h: x("Count and hours", "Numri dhe orët", "Anzahl und Stunden"), p: x("activities from the records, hours from a survey, set side by side", "veprimtaritë nga regjistrat, orët nga një anketë, vënë krah për krah", "Aktivitäten aus den Akten, Stunden aus einer Umfrage, nebeneinander") },
          { h: x("Like with like", "Të njëjtë me të njëjtë", "Gleiches mit Gleichem"), p: x("same rank and field; chairs and deans paid for their role left out", "e njëjta gradë dhe fushë; shefat dhe dekanët e paguar për rolin lihen jashtë", "gleicher Rang und Fach; für ihre Rolle bezahlte Leitungen ausgenommen") },
        ] },
      ],
      note: x(
        "Guarino & Borden, IZA Discussion Paper 10010 (2016), published in Research in Higher Education (2017); the editors read the working paper. Both counts are self-reported. Of the 1.28, 0.91 was internal service; the external gap was not significant. The rows are the editors' reading.",
        "Guarino & Borden, IZA Discussion Paper 10010 (2016), botuar në Research in Higher Education (2017); redaksia lexoi versionin e punës. Të dy numërimet janë të vetëdeklaruara. Nga 1,28, 0,91 ishte shërbim i brendshëm; hendeku i jashtëm nuk ishte i rëndësishëm statistikisht. Rreshtat janë lexim i redaksisë.",
        "Guarino & Borden, IZA Discussion Paper 10010 (2016), erschienen in Research in Higher Education (2017); die Redaktion las das Arbeitspapier. Beide Zählungen sind Selbstauskünfte. Von den 1,28 entfielen 0,91 auf interne Dienste; die externe Lücke war nicht signifikant. Die Zeilen sind die Lesart der Redaktion."),
      source: ["chores-guarino-2017"],
    },
    {
      id: "tool", tool: "/tools/action-tracker/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The thankless-", "Karta e detyrave", "Die Karte der"), x("task card", "pa shpërblim", "undankbaren Aufgaben")],
      lead: x(
        "Action Tracker keeps every action with an owner, a due date and how it is checked, and shows the open ones by owner: “One name with most of it is a capacity question, not a performance one.” Log the thankless tasks there too, and go through this card once a quarter.",
        "Action Tracker e mban çdo veprim me një përgjegjës, një afat dhe mënyrën si kontrollohet, dhe i tregon veprimet e hapura sipas përgjegjësit: “Një emër me pjesën më të madhe është çështje kapaciteti, jo performance.” Regjistro aty edhe detyrat pa shpërblim, dhe kaloje këtë kartë një herë në tremujor.",
        "Action Tracker führt jede Maßnahme mit Verantwortlichem, Termin und Prüfweise und zeigt die offenen nach Verantwortlichen: „Ein Name mit dem Großteil ist eine Frage der Kapazität, nicht der Leistung.“ Tragen Sie dort auch die undankbaren Aufgaben ein und gehen Sie diese Karte einmal im Quartal durch."),
      blocks: [
        { type: "form", items: [
          { h: x("The list", "Lista", "Die Liste"), hint: x("tasks that help all and count little: minutes, onboarding, the party", "detyra që ndihmojnë të gjithë dhe vlejnë pak: procesverbali, të rinjtë, festa", "Aufgaben, die allen helfen und wenig zählen: Protokoll, Einarbeitung, Feier") },
          { h: x("Who was asked", "Kush u pyet", "Wer gefragt wurde"), hint: x("a name per task, who asked, and was it the same person last time", "një emër për detyrë, kush pyeti, dhe a ishte i njëjti herën e kaluar", "ein Name je Aufgabe, wer fragte, und war es letztes Mal dieselbe Person") },
          { h: x("Who said yes", "Kush tha po", "Wer Ja sagte"), hint: x("and who was asked and said no", "dhe kush u pyet dhe tha jo", "und wer gefragt wurde und Nein sagte") },
          { h: x("In turn", "Me radhë", "Reihum"), hint: x("a turn order or a draw for tasks anyone can do, not a call for volunteers", "radhë ose short për detyrat që i bën kushdo, jo thirrje për vullnetarë", "Reihenfolge oder Los für Aufgaben, die jeder kann, kein Aufruf zu Freiwilligen") },
          { h: x("In the review", "Në vlerësim", "In der Beurteilung"), hint: x("which of these tasks count in the appraisal, and how much", "cilat nga këto detyra numërohen në vlerësim, dhe sa", "welche dieser Aufgaben in der Beurteilung zählen, und wie viel") },
          { h: x("The share", "Pjesa", "Der Anteil"), hint: x("hours per person on these tasks, against the work that is judged", "orët për person në këto detyra, kundrejt punës që vlerësohet", "Stunden je Person für diese Aufgaben, gegen die bewertete Arbeit") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Babcock et al. (2017), who suggest pointing out the inequity and using turn-taking or random assignment instead of volunteers, and Guarino & Borden (2016), who suggest monitoring requests. It has not been tested. All the studies are of universities and students.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Babcock et al. (2017), që sugjerojnë të tregohet pabarazia dhe të përdoret radha ose shorti në vend të vullnetarëve, dhe Guarino & Borden (2016), që sugjerojnë të ndiqen kërkesat. Nuk është provuar. Të gjitha studimet janë për universitete dhe studentë.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Babcock et al. (2017), die raten, die Ungleichheit offenzulegen und reihum oder per Los statt mit Freiwilligen zu verteilen, und auf Guarino & Borden (2016), die raten, Anfragen zu beobachten. Sie ist nicht geprüft. Alle Studien betreffen Hochschulen und Studierende."),
      source: ["chores-babcock-2017", "chores-guarino-2017"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
