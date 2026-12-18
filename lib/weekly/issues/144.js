// Management Review, No. 144: The open-plan office, fewer conversations, not more: two headquarters that took down their
// walls and measured talk with sensors, the second floor that repeated the result, why open space can silence people,
// sick days by office type in a Danish survey, what Swedish employer records and a meta-analysis show, and a walk to the
// closed door before the next move. Block: People.
// Facts and their sources: docs/revista/management-review-nr-144.md. Read in full: Bernstein & Turban (2018, Phil. Trans.
// R. Soc. B, PubMed Central PMC6030579), Pejtersen et al. (2011, Scandinavian Journal of Work, Environment & Health, open
// PDF), Platts et al. (2020, PLOS ONE, PMC7190108) and Mauss et al. (2023, Industrial Health, PMC10269830). Not used:
// Kim & de Dear (2013, Journal of Environmental Psychology), not open; the studies by Bodin Danielsson and by Nielsen
// appear only as reported in the meta-analysis and in Platts et al.
// Noise is No. 94, sickness absence No. 92, presenteeism No. 129, connection at work No. 104, remote work No. 67;
// interruptions are in Volume 12 of the treatise. Not repeated.
import { x } from "../common.js";

// "1.50" in English, "1,50" in Albanian and German.
const dec = (n) => x(n, n.replace(/\./g, ","), n.replace(/\./g, ","));

export default {
  number: 144,
  block: "people",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The open-plan office:", "Zyra e hapur:", "Das Großraumbüro:"), x("fewer conversations, not more", "më pak biseda, jo më shumë", "weniger Gespräche, nicht mehr")],
  sub: x(
    "Two headquarters that took down their walls and measured talk with sensors, why open space can silence people, sick days by office type in a Danish survey, what Swedish employer records show, and the walk to a closed door before the next move.",
    "Dy selí qendrore që i hoqën muret dhe i matën bisedat me sensorë, pse hapësira e hapur mund t'i heshtë njerëzit, ditët e sëmundjes sipas llojit të zyrës në një anketë daneze, çfarë tregojnë regjistrat e punëdhënësve në Suedi, dhe rruga deri te një derë e mbyllur para zhvendosjes tjetër.",
    "Zwei Konzernzentralen, die ihre Wände entfernten und Gespräche mit Sensoren maßen, warum offener Raum Menschen verstummen lässt, Krankheitstage nach Bürotyp in einer dänischen Befragung, was schwedische Arbeitgeberdaten zeigen, und der Weg zur geschlossenen Tür vor dem nächsten Umzug."),
  seo: x(
    "The open-plan office: two headquarters measured with sensors, why openness can silence people, sick days by office type, and a check before the next move.",
    "Zyra e hapur: dy selí të matura me sensorë, pse hapësira e hapur mund të heshtë, ditët e sëmundjes sipas zyrës, dhe një kontroll para zhvendosjes.",
    "Das Großraumbüro: zwei Zentralen mit Sensoren gemessen, warum Offenheit verstummen lässt, Krankheitstage nach Bürotyp und ein Check vor dem Umzug."),
  feature: x(
    "Open-plan offices are built so that people meet. Issue 144 shows what sensors recorded in two headquarters before and after the walls came down, why being seen by everyone can push talk into email, how sick days differed by office type in a Danish survey, why Swedish employer records and a meta-analysis are more cautious, and ends with a check for the next move.",
    "Zyrat e hapura ndërtohen që njerëzit të takohen. Numri 144 tregon çfarë regjistruan sensorët në dy selí qendrore para dhe pasi u hoqën muret, pse të qenët i dukshëm për të gjithë mund t'i shtyjë bisedat te emaili, si ndryshonin ditët e sëmundjes sipas llojit të zyrës në një anketë daneze, pse regjistrat e punëdhënësve në Suedi dhe një meta-analizë janë më të kujdesshme, dhe mbyllet me një kontroll për zhvendosjen tjetër.",
    "Großraumbüros werden gebaut, damit Menschen sich begegnen. Ausgabe 144 zeigt, was Sensoren in zwei Konzernzentralen vor und nach dem Abriss der Wände aufzeichneten, warum es Gespräche in die E-Mail drängen kann, von allen gesehen zu werden, wie sich Krankheitstage in einer dänischen Befragung nach Bürotyp unterschieden, warum schwedische Arbeitgeberdaten und eine Metaanalyse vorsichtiger sind, und endet mit einem Check für den nächsten Umzug."),
  figure: { n: x("−72%", "−72%", "−72 %"), by: "Bernstein & Turban, 2018", t: x(
    "time spent face to face among 52 employees after their headquarters floor was made open; the emails they sent each other rose by 56%.",
    "kohë ballë për ballë mes 52 punonjësve pasi kati i tyre në selinë qendrore u bë i hapur; emailet që i dërguan njëri-tjetrit u rritën me 56%.",
    "Zeit von Angesicht zu Angesicht unter 52 Beschäftigten, nachdem ihre Etage in der Zentrale geöffnet wurde; ihre E-Mails untereinander stiegen um 56 %.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("Walls down, talk down", "Muret poshtë, bisedat poshtë", "Wände weg, Gespräche weg") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("Sick days by office type", "Ditët e sëmundjes sipas zyrës", "Krankheitstage nach Bürotyp") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The walk to a closed door", "Rruga deri te dera e mbyllur", "Der Weg zur geschlossenen Tür") },
  ],
  sources: ["openplan-bernstein-2018", "openplan-pejtersen-2011", "openplan-platts-2020", "openplan-mauss-2023"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Open-plan offices are sold as places where people meet, and they take less space per desk. Before the next move, a manager should know what actually happens to conversation in such a room, and what the research on sick days does and does not say.",
        "Zyrat e hapura shiten si vende ku njerëzit takohen, dhe zënë më pak hapësirë për tavolinë. Para zhvendosjes tjetër, një menaxher duhet të dijë çfarë u ndodh vërtet bisedave në një dhomë të tillë, dhe çfarë thotë e çfarë nuk thotë kërkimi për ditët e sëmundjes.",
        "Großraumbüros gelten als Orte der Begegnung, und sie brauchen weniger Fläche pro Arbeitsplatz. Vor dem nächsten Umzug sollte eine Führungskraft wissen, was in einem solchen Raum wirklich mit Gesprächen geschieht und was die Forschung zu Krankheitstagen sagt und was nicht."),
      body: x(
        "Two large firms measured talk with sensors before and after taking down walls: face-to-face time fell by about 70%, and email rose. The authors explain why openness can silence people. A Danish survey links shared and open offices with more sick days; Swedish employer records mostly do not. A check before the next move closes the issue.",
        "Dy firma të mëdha i matën bisedat me sensorë para dhe pasi hoqën muret: koha ballë për ballë ra rreth 70%, dhe emaili u rrit. Autorët shpjegojnë pse hapja mund t'i heshtë njerëzit. Një anketë daneze i lidh zyrat e përbashkëta dhe të hapura me më shumë ditë sëmundjeje; regjistrat e punëdhënësve në Suedi kryesisht jo. Një kontroll para zhvendosjes tjetër e mbyll numrin.",
        "Zwei große Firmen maßen Gespräche mit Sensoren vor und nach dem Entfernen der Wände: die Zeit von Angesicht zu Angesicht sank um etwa 70 %, die E-Mail nahm zu. Die Autoren erklären, warum Offenheit verstummen lässt. Eine dänische Befragung verbindet geteilte und offene Büros mit mehr Krankheitstagen, schwedische Arbeitgeberdaten meist nicht. Ein Check vor dem nächsten Umzug schließt die Ausgabe."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("Walls down,", "Muret poshtë,", "Wände weg,"), x("talk down", "bisedat poshtë", "Gespräche weg")],
      lead: x(
        "Ethan Bernstein and Stephen Turban followed the headquarters of a Fortune 500 company that made a whole floor open. 52 employees wore sensors for 15 workdays before the move and again about three months later: whom they faced, and whether they spoke. The firm wanted more talk. It got less.",
        "Ethan Bernstein dhe Stephen Turban ndoqën selinë qendrore të një kompanie nga Fortune 500 që e bëri të hapur një kat të tërë. 52 punonjës mbajtën sensorë për 15 ditë pune para zhvendosjes dhe sërish rreth tre muaj më vonë: kujt i ishin përballë, dhe nëse flisnin. Firma donte më shumë biseda. Mori më pak.",
        "Ethan Bernstein und Stephen Turban begleiteten die Zentrale eines Fortune-500-Konzerns, der eine ganze Etage öffnete. 52 Beschäftigte trugen 15 Arbeitstage vor dem Umzug und rund drei Monate danach erneut Sensoren: wem sie zugewandt waren und ob sie sprachen. Die Firma wollte mehr Gespräche. Sie bekam weniger."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: x("5,266 → 1,492", "5.266 → 1.492", "5.266 → 1.492"), t: x("minutes of face-to-face interaction among the 52 over 15 days, before and after", "minuta bashkëveprimi ballë për ballë mes të 52-ve gjatë 15 ditëve, para dhe pas", "Minuten Austausch von Angesicht zu Angesicht unter den 52 in 15 Tagen, vorher und nachher") },
          { n: x("+67%", "+67%", "+67 %"), t: x("more instant messages between them; the emails they sent each other rose by 56%", "më shumë mesazhe të çastit mes tyre; emailet që i dërguan njëri-tjetrit u rritën me 56%", "mehr Chatnachrichten untereinander; ihre E-Mails aneinander stiegen um 56 %") },
        ] },
        { type: "p", text: x(
          "Everyone could now see everyone, and people turned to the screen. The executives later told the researchers that productivity, as measured by the firm's own performance system, had declined. That is the firm's report, not a measurement made by the study.",
          "Tani të gjithë mund t'i shihnin të gjithë, dhe njerëzit iu kthyen ekranit. Drejtuesit u thanë më vonë studiuesve se produktiviteti, i matur me sistemin e vetë firmës për rezultatet, kishte rënë. Ky është raporti i firmës, jo një matje e bërë nga studimi.",
          "Nun konnte jeder jeden sehen, und die Menschen wandten sich dem Bildschirm zu. Die Führung berichtete den Forschenden später, die Produktivität, gemessen am eigenen Leistungssystem der Firma, sei gesunken. Das ist die Angabe der Firma, keine Messung der Studie.") },
        { type: "callout", reading: true, text: x(
          "A room in which everyone can see everyone is not a room in which everyone talks. Sometimes it is the opposite.",
          "Një dhomë ku të gjithë i shohin të gjithë nuk është një dhomë ku të gjithë flasin. Ndonjëherë është e kundërta.",
          "Ein Raum, in dem jeder jeden sieht, ist kein Raum, in dem alle reden. Manchmal ist es das Gegenteil.") },
      ],
      note: x(
        "Bernstein & Turban (2018), Philosophical Transactions of the Royal Society B, Study 1: the 52 were about 40% of those who moved. A sensor counted an interaction when two people faced each other within 10 m and took turns speaking. Connection at work is in No. 104.",
        "Bernstein & Turban (2018), Philosophical Transactions of the Royal Society B, studimi 1: të 52-të ishin rreth 40% e atyre që u zhvendosën. Sensori numëronte një bashkëveprim kur dy njerëz ishin përballë brenda 10 m dhe flisnin me radhë. Lidhja në punë është te Nr. 104.",
        "Bernstein & Turban (2018), Philosophical Transactions of the Royal Society B, Studie 1: die 52 waren rund 40 % der Umgezogenen. Der Sensor zählte einen Austausch, wenn zwei Menschen einander innerhalb von 10 m zugewandt waren und abwechselnd sprachen. Verbundenheit bei der Arbeit steht in Nr. 104."),
      source: ["openplan-bernstein-2018"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("The second floor", "Kati i dytë", "Die zweite Etage"), x("said the same", "tha të njëjtën gjë", "sagte dasselbe")],
      lead: x(
        "A second Fortune 500 firm moved 100 employees on one floor from cubicles to open tables of six to eight; desks stayed about 2 m apart. Sensors and email servers recorded eight weeks before and eight weeks after. The researchers counted pairs of colleagues who had any contact.",
        "Një firmë e dytë nga Fortune 500 i kaloi 100 punonjës të një kati nga kabinat në tavolina të hapura me gjashtë deri tetë vende; tavolinat mbetën rreth 2 m larg njëra-tjetrës. Sensorët dhe serverët e emailit regjistruan tetë javë para dhe tetë javë pas. Studiuesit numëruan çiftet e kolegëve që kishin ndonjë kontakt.",
        "Ein zweiter Fortune-500-Konzern zog 100 Beschäftigte einer Etage von Kabinen an offene Tische für sechs bis acht; die Plätze blieben rund 2 m auseinander. Sensoren und E-Mail-Server zeichneten acht Wochen vorher und acht Wochen nachher auf. Gezählt wurden Paare von Kollegen mit irgendeinem Kontakt."),
      blocks: [
        { type: "hbars", max: 700, source: ["openplan-bernstein-2018"],
          label: x("Pairs of colleagues by change after the move, number of pairs, second firm", "Çiftet e kolegëve sipas ndryshimit pas zhvendosjes, numri i çifteve, firma e dytë", "Kollegenpaare nach Änderung nach dem Umzug, Zahl der Paare, zweite Firma"),
          items: [
            { k: x("Less face to face", "Më pak ballë për ballë", "Weniger persönlich"), v: 643, n: x("643", "643", "643"), alert: true },
            { k: x("More face to face", "Më shumë ballë për ballë", "Mehr persönlich"), v: 141, n: x("141", "141", "141") },
            { k: x("More email", "Më shumë email", "Mehr E-Mail"), v: 374, n: x("374", "374", "374") },
            { k: x("Less email", "Më pak email", "Weniger E-Mail"), v: 222, n: x("222", "222", "222") },
          ] },
        { type: "p", text: x(
          "In all, face-to-face time fell by 67% to 71%, depending on the model, and email rose by 22% to 50%. Colleagues in the same team or role talked more, as one would expect. Sitting closer helped a little, far less than the open floor took away.",
          "Gjithsej, koha ballë për ballë ra me 67% deri 71%, sipas modelit, dhe emaili u rrit me 22% deri 50%. Kolegët e të njëjtit ekip ose rol flisnin më shumë, siç pritej. Të ulurit më afër ndihmonte pak, shumë më pak se sa mori kati i hapur.",
          "Insgesamt sank die Zeit von Angesicht zu Angesicht je nach Modell um 67 % bis 71 %, die E-Mail stieg um 22 % bis 50 %. Kollegen aus demselben Team oder derselben Rolle sprachen erwartungsgemäß mehr. Näher zu sitzen half ein wenig, weit weniger, als die offene Etage nahm.") },
      ],
      note: x(
        "Bernstein & Turban (2018), Study 2: 1,830 pairs with any interaction among the 100, who were about 45% of the floor. Pairs whose contact did not change are not shown. Only email was collected as electronic contact. Remote work is in No. 67.",
        "Bernstein & Turban (2018), studimi 2: 1.830 çifte me ndonjë bashkëveprim mes të 100-ve, që ishin rreth 45% e katit. Çiftet pa ndryshim në kontakt nuk tregohen. Si kontakt elektronik u mblodh vetëm emaili. Puna nga larg është te Nr. 67.",
        "Bernstein & Turban (2018), Studie 2: 1.830 Paare mit irgendeinem Austausch unter den 100, die rund 45 % der Etage ausmachten. Paare ohne Änderung sind nicht dargestellt. Als elektronischer Kontakt wurde nur E-Mail erfasst. Homeoffice steht in Nr. 67."),
      source: ["openplan-bernstein-2018"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("Why open", "Pse e hapura", "Warum offen"), x("can mean quiet", "mund të thotë e heshtur", "still heißen kann")],
      lead: x(
        "The idea behind the open floor is simple: bring people closer and they will talk. Bernstein and Turban argue that people do more than react to distance. Their explanations, offered in the discussion and not tested in the two studies:",
        "Ideja pas katit të hapur është e thjeshtë: afroji njerëzit dhe do të flasin. Bernstein dhe Turban argumentojnë se njerëzit nuk reagojnë vetëm ndaj distancës. Shpjegimet e tyre, të dhëna në diskutim dhe të paprovuara në dy studimet:",
        "Die Idee hinter der offenen Etage ist einfach: Bring Menschen näher zusammen, dann reden sie. Bernstein und Turban halten dagegen, dass Menschen nicht nur auf Entfernung reagieren. Ihre Erklärungen, in der Diskussion angeboten und in den beiden Studien nicht geprüft:"),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("An audience", "Një publik", "Ein Publikum"), p: x("rather than talk in front of many peers, a person sees a colleague at the desk and sends an email", "në vend që të flasë para shumë kolegëve, njeriu sheh një koleg në tavolinë dhe i dërgon email", "statt vor vielen Kollegen zu reden, sieht man jemanden am Platz und schreibt eine E-Mail") },
          { h: x("Privacy", "Privatësia", "Privatsphäre"), p: x("a fundamental human desire; when the room removes it, people find it another way", "dëshirë themelore njerëzore; kur dhoma e heq, njerëzit e gjejnë në një mënyrë tjetër", "ein grundlegender menschlicher Wunsch; nimmt der Raum sie weg, suchen Menschen sie anders") },
          { h: x("Too many cues", "Shumë sinjale", "Zu viele Signale"), p: x("work on collective intelligence suggests that some, not maximum, social information works best", "kërkimi për inteligjencën kolektive sugjeron se funksionon më mirë pak, jo maksimumi, i informacionit shoqëror", "Forschung zu kollektiver Intelligenz legt nahe, dass etwas, nicht maximal viel, soziale Information am besten wirkt") },
          { h: x("A different network", "Një rrjet tjetër", "Ein anderes Netz"), p: x("face-to-face and email contacts are poor proxies for each other: a new channel changes whom people talk to", "kontaktet ballë për ballë dhe me email nuk e zëvendësojnë mirë njëri-tjetrin: një kanal i ri ndryshon me kë flasin njerëzit", "persönliche und E-Mail-Kontakte bilden einander schlecht ab: ein neuer Kanal ändert, mit wem Menschen reden") },
        ] },
      ],
      note: x(
        "Bernstein & Turban (2018), discussion; the short wording is the editors'. The studies measured how much people talked and wrote, not why. Noise is in No. 94; interruptions are in Volume 12 of the treatise.",
        "Bernstein & Turban (2018), diskutimi; formulimi i shkurtër është i redaksisë. Studimet matën sa flisnin dhe shkruanin njerëzit, jo pse. Zhurma është te Nr. 94; ndërprerjet janë te vëllimi 12 i traktatit.",
        "Bernstein & Turban (2018), Diskussion; die Kurzfassung stammt von der Redaktion. Die Studien maßen, wie viel Menschen redeten und schrieben, nicht warum. Lärm steht in Nr. 94, Unterbrechungen in Band 12 der Abhandlung."),
      source: ["openplan-bernstein-2018"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("Sick days", "Ditët e sëmundjes", "Krankheitstage"), x("by office type", "sipas llojit të zyrës", "nach Bürotyp")],
      lead: x(
        "Jan Pejtersen and colleagues used the 2005 wave of a national Danish survey: 2,403 employees aged 18 to 59 who worked mainly in offices said how many colleagues shared their room, and how many days they had been off sick in the past year.",
        "Jan Pejtersen dhe kolegët përdorën valën e 2005 të një ankete kombëtare daneze: 2.403 punonjës 18 deri 59 vjeç që punonin kryesisht në zyra thanë sa kolegë e ndanin dhomën me ta, dhe sa ditë kishin munguar për sëmundje vitin e kaluar.",
        "Jan Pejtersen und Kollegen nutzten die Welle 2005 einer landesweiten dänischen Befragung: 2.403 Beschäftigte von 18 bis 59, die vor allem im Büro arbeiteten, gaben an, wie viele Kollegen ihren Raum teilten und wie viele Tage sie im letzten Jahr krank gefehlt hatten."),
      blocks: [
        { type: "hbars", max: 2, source: ["openplan-pejtersen-2011"],
          label: x("Rate ratio of sick days against a one-person office (= 1.00), adjusted, Denmark 2005", "Raporti i ditëve të sëmundjes kundrejt zyrës për një person (= 1,00), i rregulluar, Danimarkë 2005", "Ratenverhältnis der Krankheitstage gegenüber dem Einzelbüro (= 1,00), adjustiert, Dänemark 2005"),
          items: [
            { k: x("One person", "Një person", "Eine Person"), v: 1, n: dec("1.00") },
            { k: x("Two people", "Dy persona", "Zwei Personen"), v: 1.5, n: dec("1.50") },
            { k: x("Three to six", "Tre deri gjashtë", "Drei bis sechs"), v: 1.36, n: dec("1.36") },
            { k: x("More than six", "Më shumë se gjashtë", "Mehr als sechs"), v: 1.62, n: dec("1.62"), alert: true },
          ] },
        { type: "p", text: x(
          "On average, people in one-person offices reported 4.9 sick days, the others 7.1 to 8.1. The authors list five possible reasons: noise, ventilation, more contact with viruses, the social climate, and less autonomy when others are always present. A survey at one point in time cannot tell which.",
          "Mesatarisht, njerëzit në zyra për një person raportuan 4,9 ditë sëmundjeje, të tjerët 7,1 deri 8,1. Autorët rendisin pesë arsye të mundshme: zhurmën, ventilimin, më shumë kontakt me viruset, klimën shoqërore, dhe më pak autonomi kur të tjerët janë gjithmonë aty. Një anketë në një moment të vetëm nuk e tregon dot cila.",
          "Im Schnitt meldeten Menschen im Einzelbüro 4,9 Krankheitstage, die übrigen 7,1 bis 8,1. Die Autoren nennen fünf mögliche Gründe: Lärm, Lüftung, mehr Kontakt mit Viren, das soziale Klima und weniger Autonomie, wenn andere ständig dabei sind. Eine Befragung zu einem Zeitpunkt kann nicht sagen, welcher.") },
      ],
      note: x(
        "Pejtersen et al. (2011), Scandinavian Journal of Work, Environment & Health: 62% response; office type and sick days both self-reported. Adjusted for age, gender, social status, BMI, alcohol, smoking and leisure activity. A ratio of 1.62 means 62% more days. Sickness absence is in No. 92.",
        "Pejtersen et al. (2011), Scandinavian Journal of Work, Environment & Health: 62% përgjigje; lloji i zyrës dhe ditët e sëmundjes të deklaruara vetë. E rregulluar për moshën, gjininë, statusin shoqëror, BMI-në, alkoolin, duhanin dhe aktivitetin në kohën e lirë. Raporti 1,62 do të thotë 62% më shumë ditë. Mungesat për sëmundje janë te Nr. 92.",
        "Pejtersen et al. (2011), Scandinavian Journal of Work, Environment & Health: 62 % Rücklauf; Bürotyp und Krankheitstage selbst angegeben. Adjustiert für Alter, Geschlecht, sozialen Status, BMI, Alkohol, Rauchen und Freizeitaktivität. Ein Wert von 1,62 heißt 62 % mehr Tage. Krankheitsabwesenheit steht in Nr. 92."),
      source: ["openplan-pejtersen-2011"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie es gemessen wird"),
      title: [x("Records,", "Regjistrat,", "Akten,"), x("not memory", "jo kujtesa", "nicht Erinnerung")],
      lead: x(
        "Self-reported sick days rely on memory. Loretta Platts and colleagues therefore used employer records from three Swedish organisations, 2011 and 2012, and classified desks on site or by survey. Among 988 employees, office type was generally not linked to days or spells of sick leave.",
        "Ditët e sëmundjes të deklaruara vetë mbështeten te kujtesa. Prandaj Loretta Platts dhe kolegët përdorën regjistrat e punëdhënësve nga tre organizata suedeze, 2011 dhe 2012, dhe i klasifikuan tavolinat në vend ose me anketë. Mes 988 punonjësve, lloji i zyrës në përgjithësi nuk lidhej me ditët ose rastet e mungesës.",
        "Selbst angegebene Krankheitstage beruhen auf Erinnerung. Loretta Platts und Kollegen nutzten daher Arbeitgeberdaten aus drei schwedischen Organisationen, 2011 und 2012, und ordneten die Plätze vor Ort oder per Befragung zu. Bei 988 Beschäftigten hing der Bürotyp meist nicht mit Fehltagen oder Krankheitsfällen zusammen."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: dec("10.1"), t: x("sick days a year on average in the records: 12.0 in one-person offices, 7.7 to 9.4 in shared and open ones", "ditë sëmundjeje në vit mesatarisht në regjistra: 12,0 në zyrat për një person, 7,7 deri 9,4 në ato të përbashkëta dhe të hapura", "Krankheitstage im Jahr im Schnitt laut Akten: 12,0 im Einzelbüro, 7,7 bis 9,4 in geteilten und offenen Büros") },
          { n: x("13,277", "13.277", "13.277"), t: x("employees in the five studies of a 2023 meta-analysis, all of them in Scandinavia", "punonjës në pesë studimet e një meta-analize të 2023, të gjithë në Skandinavi", "Beschäftigte in den fünf Studien einer Metaanalyse von 2023, alle in Skandinavien") },
        ] },
        { type: "rows", compact: true, items: [
          { h: x("Flex offices", "Zyrat fleksibël", "Flex-Büros"), p: x("no desk of one's own: more sick days in the records, but only 38 people", "pa tavolinë të vetën: më shumë ditë sëmundjeje në regjistra, por vetëm 38 njerëz", "kein eigener Platz: mehr Krankheitstage in den Akten, aber nur 38 Personen") },
          { h: x("Working while ill", "Puna me sëmundje", "Krank arbeiten"), p: x("office type was not linked with it either (No. 129)", "as me të nuk lidhej lloji i zyrës (Nr. 129)", "auch damit hing der Bürotyp nicht zusammen (Nr. 129)") },
          { h: x("Who took part", "Kush mori pjesë", "Wer mitmachte"), p: x("firms that knew their offices were a problem would hardly have joined, the authors note", "firmat që e dinin se zyrat e tyre ishin problem vështirë se do të merrnin pjesë, shënojnë autorët", "Firmen mit bekannten Büroproblemen hätten kaum mitgemacht, merken die Autoren an") },
        ] },
      ],
      note: x(
        "Platts et al. (2020), PLOS ONE; Mauss et al. (2023), Industrial Health. The meta-analysis pools odds about a quarter higher in open plan, but its reported 95% intervals include no difference. All five studies are observational; four rely on self-reports.",
        "Platts et al. (2020), PLOS ONE; Mauss et al. (2023), Industrial Health. Meta-analiza bashkon shanse rreth një të katërtën më të larta në zyrat e hapura, por intervalet 95% që raporton përfshijnë edhe mungesën e ndryshimit. Të pesë studimet janë vëzhguese; katër mbështeten te vetëdeklarimi.",
        "Platts et al. (2020), PLOS ONE; Mauss et al. (2023), Industrial Health. Die Metaanalyse fasst um etwa ein Viertel höhere Chancen im Großraum zusammen, doch ihre berichteten 95-%-Intervalle schließen keinen Unterschied ein. Alle fünf Studien sind beobachtend; vier beruhen auf Selbstangaben."),
      source: ["openplan-platts-2020", "openplan-mauss-2023"],
    },
    {
      id: "tool", tool: "/tools/spaghetti-diagram/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("Before the next move:", "Para zhvendosjes tjetër:", "Vor dem nächsten Umzug:"), x("the walk to a closed door", "rruga deri te dera e mbyllur", "der Weg zur geschlossenen Tür")],
      lead: x(
        "The Spaghetti Diagram draws the path of one job on a plan with a scale, stop by stop, and compares the same job before and after a change in metres and minutes per shift. In an office, follow a conversation that needs a closed door: from the desk to the nearest meeting room or phone booth.",
        "Spaghetti Diagram vizaton rrugën e një pune mbi një plan me shkallë, ndalesë pas ndalese, dhe e krahason të njëjtën punë para dhe pas një ndryshimi në metra dhe minuta për turn. Në zyrë, ndiq një bisedë që kërkon derë të mbyllur: nga tavolina te salla e mbledhjeve ose kabina telefonike më e afërt.",
        "Das Spaghetti-Diagramm zeichnet den Weg einer Arbeit auf einem Plan mit Maßstab, Halt für Halt, und vergleicht dieselbe Arbeit vor und nach einer Änderung in Metern und Minuten pro Schicht. Im Büro folgt man einem Gespräch, das eine geschlossene Tür braucht: vom Platz zum nächsten Besprechungsraum oder zur Telefonkabine."),
      blocks: [
        { type: "form", items: [
          { h: x("Conversations, not desks", "Bisedat, jo tavolinat", "Gespräche, nicht Plätze"), hint: x("who talks to whom today, in person and by email, before the walls come down", "kush flet me kë sot, ballë për ballë dhe me email, para se të bien muret", "wer heute mit wem spricht, persönlich und per E-Mail, bevor die Wände fallen") },
          { h: x("The walk to quiet", "Rruga drejt qetësisë", "Der Weg zur Ruhe"), hint: x("draw the path from the desks to the nearest room with a door; draw it again after the move", "vizato rrugën nga tavolinat te dhoma më e afërt me derë; vizatoje sërish pas zhvendosjes", "den Weg von den Plätzen zum nächsten Raum mit Tür zeichnen; nach dem Umzug erneut") },
          { h: x("Team and role", "Ekipi dhe roli", "Team und Rolle"), hint: x("people of the same team or role talk most; seat them within reach", "njerëzit e të njëjtit ekip ose rol flasin më shumë; uli brenda mundësisë së arritjes", "Menschen aus demselben Team oder derselben Rolle reden am meisten; in Reichweite setzen") },
          { h: x("Noise", "Zhurma", "Lärm"), hint: x("ask and measure before and after the move (No. 94)", "pyet dhe mat para dhe pas zhvendosjes (Nr. 94)", "vor und nach dem Umzug fragen und messen (Nr. 94)") },
          { h: x("Sick days from records", "Ditët e sëmundjes nga regjistrat", "Krankheitstage aus den Akten"), hint: x("compare office types from payroll data, not from memory (No. 92)", "krahaso llojet e zyrave nga të dhënat e pagave, jo nga kujtesa (Nr. 92)", "Bürotypen anhand der Lohndaten vergleichen, nicht aus der Erinnerung (Nr. 92)") },
          { h: x("Same point in the cycle", "E njëjta pikë e ciklit", "Gleicher Punkt im Zyklus"), hint: x("measure before and after at the same time of the quarter, as the first study did", "mat para dhe pas në të njëjtën kohë të tremujorit, siç bëri studimi i parë", "vorher und nachher zur gleichen Zeit im Quartal messen, wie die erste Studie") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Bernstein & Turban (2018) and Platts et al. (2020); it has not been tested. The tool was made for the shop floor; using it in an office is the editors' suggestion. Interruptions are in Volume 12 of the treatise.",
        "Karta është propozim i redaksisë, i ndërtuar mbi Bernstein & Turban (2018) dhe Platts et al. (2020); nuk është provuar. Mjeti u bë për repartin e punës; përdorimi në zyrë është sugjerim i redaksisë. Ndërprerjet janë te vëllimi 12 i traktatit.",
        "Die Karte ist ein Vorschlag der Redaktion, gestützt auf Bernstein & Turban (2018) und Platts et al. (2020); sie ist nicht geprüft. Das Werkzeug wurde für die Werkhalle gebaut; der Einsatz im Büro ist ein Vorschlag der Redaktion. Unterbrechungen stehen in Band 12 der Abhandlung."),
      source: ["openplan-bernstein-2018", "openplan-platts-2020"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
