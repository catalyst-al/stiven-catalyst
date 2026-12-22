// Management Review, No. 183: The price rise the customer finds unfair: which reasons people accept and which they do not,
// what happened when customers saw a lower price after paying more, and the rise hidden in a smaller pack. Block:
// strategy. Facts and their sources: docs/revista/management-review-nr-183.md. Read in full: Kahneman, Knetsch & Thaler
// (1986), Gao (2009), Anderson & Simester (2010, the authors' final version), the shrinkflation article of the Office for
// National Statistics (2019) and Wan et al. (2026). Not used: ECB Working Paper 535, Eyster et al. and Leibbrandt
// (downloaded, not read), Zbaracki et al. (blocked). The surveys count opinions on invented cases, not purchases; the
// catalogue experiment is about price cuts seen after paying more. Fair process inside a company is in No. 70, growth
// that is only prices in No. 178, the angry customer in No. 109.
import { x, pc } from "../common.js";

const dpc = (n) => x(`${n}%`, `${n.replace(".", ",")}%`, `${n.replace(".", ",")} %`);

export default {
  number: 183,
  block: "strategy",
  date: x("December 2026", "Dhjetor 2026", "Dezember 2026"),
  theme: [x("The price rise the customer", "Rritja e çmimit që klienti", "Die Preiserhöhung,"), x("finds unfair", "e quan të padrejtë", "die als unfair gilt")],
  sub: x(
    "A snow shovel that cost five dollars more the morning after the storm, a lettuce few minded paying more for, 55,000 catalogue customers, tins that shrank from six ounces to five, and a card for announcing a rise.",
    "Një lopatë bore pesë dollarë më e shtrenjtë mëngjesin pas stuhisë, një marule që pak kush e bëri problem, 55.000 klientë katalogu, konserva që u tkurrën nga gjashtë në pesë ons, dhe një kartë për të njoftuar një rritje.",
    "Eine Schneeschaufel, am Morgen nach dem Sturm fünf Dollar teurer, ein Salat, dessen Aufschlag nur wenige störte, 55.000 Katalogkunden, Dosen, die von sechs auf fünf Unzen schrumpften, und eine Karte für die Ankündigung."),
  seo: x(
    "When customers call a price rise unfair: the snow shovel study, what a lower price seen later costs, shrinkflation, and a card for announcing a rise.",
    "Kur klienti e quan të padrejtë rritjen e çmimit: studimi i lopatës, çfarë kushton një çmim më i ulët i parë më vonë, paketa e tkurrur dhe një kartë.",
    "Wann Kunden eine Preiserhöhung unfair nennen: die Schneeschaufel-Studie, was ein später gesehener Tiefpreis kostet, Shrinkflation und eine Karte."),
  feature: x(
    "In the 1980s, 82% of respondents in a Canadian survey called it unfair to charge more for snow shovels after a storm. Only 21% objected when a grocer passed on a dearer wholesale price. Issue 183 looks at what separates the two: six reasons and their verdicts, the rule the authors drew from them, an experiment with 55,000 catalogue customers who might see a lower price than they had paid, and the rise that hides in a smaller pack.",
    "Në vitet 1980, 82% e të pyeturve në një anketë kanadeze e quajtën të padrejtë të rrisësh çmimin e lopatave të borës pas një stuhie. Vetëm 21% kundërshtuan kur një shitës kaloi te klienti një çmim shumice më të lartë. Numri 183 sheh çfarë i ndan të dyja: gjashtë arsye dhe gjykimet për to, rregullin që nxorën autorët, një eksperiment me 55.000 klientë katalogu që mund të shihnin një çmim më të ulët se ai që kishin paguar, dhe rritjen që fshihet te një paketë më e vogël.",
    "In den 1980ern nannten es 82 % der Befragten in Kanada unfair, nach einem Schneesturm mehr für Schaufeln zu verlangen. Nur 21 % störte es, wenn ein Händler einen höheren Großhandelspreis weitergab. Ausgabe 183 fragt, was die beiden trennt: sechs Gründe und ihre Urteile, die Regel der Autoren, ein Experiment mit 55.000 Katalogkunden, die einen tieferen Preis sehen konnten, als sie bezahlt hatten, und die Erhöhung, die in einer kleineren Packung steckt."),
  figure: { n: pc(82), by: "Kahneman, Knetsch & Thaler (1986)", t: x(
    "of 107 respondents in Canada called it unfair to raise the price of snow shovels from $15 to $20 the morning after a storm.",
    "e 107 të pyeturve në Kanada e quajtën të padrejtë të rritet çmimi i lopatave të borës nga 15 në 20 dollarë mëngjesin pas stuhisë.",
    "von 107 Befragten in Kanada nannten es unfair, Schneeschaufeln am Morgen nach dem Sturm für 20 statt 15 Dollar zu verkaufen.") },
  teasers: [
    { page: "story", kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: x("The shovel and the lettuce", "Lopata dhe marulja", "Die Schaufel und der Salat") },
    { page: "research", kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: x("They had just paid more", "Sapo kishin paguar më shumë", "Sie hatten gerade mehr bezahlt") },
    { page: "tool", kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: x("The card for a price rise", "Karta për një rritje çmimi", "Die Karte für eine Preiserhöhung") },
  ],
  sources: ["fair-kkt-1986", "fair-gao-2009", "fair-anderson-2010", "fair-ons-2019", "fair-wan-2026"],
  pages: [
    { id: "cover", type: "cover" },
    {
      id: "intro", type: "intro",
      why: x(
        "Every business raises prices sooner or later. Some rises pass almost without a word; others are remembered for years. The sum is often not what decides. Customers ask a question the price list does not answer: why, and why now? This issue is about the reason behind a rise, how people judge it, and what a manager can check before the new price goes on the shelf.",
        "Çdo biznes i rrit çmimet herët a vonë. Disa rritje kalojnë pothuajse pa fjalë; të tjera mbahen mend me vite. Shpesh nuk vendos shuma. Klienti bën një pyetje që lista e çmimeve nuk e përgjigjet: pse, dhe pse tani? Ky numër flet për arsyen pas një rritjeje, si e gjykojnë njerëzit, dhe çfarë mund të kontrollojë një menaxher para se çmimi i ri të dalë në raft.",
        "Jeder Betrieb erhöht früher oder später die Preise. Manche Erhöhung geht fast wortlos durch, an andere erinnert man sich jahrelang. Oft entscheidet nicht der Betrag. Kunden stellen eine Frage, die keine Preisliste beantwortet: warum, und warum jetzt? Diese Ausgabe handelt vom Grund einer Erhöhung, davon, wie Menschen ihn beurteilen, und was sich vorher prüfen lässt."),
      body: x(
        "A cost passed on is mostly accepted; a shortage used is not. People compare with the price they know, and a discount withdrawn hurts less than a price put up. What they say in a survey is not what they do at the till, so an experiment with real orders follows. Last comes the rise nobody announces: less in the pack for the same money.",
        "Një kosto e kaluar te klienti kryesisht pranohet; një mungesë e shfrytëzuar jo. Njerëzit krahasojnë me çmimin që njohin, dhe një zbritje e hequr dhemb më pak se një çmim i ngritur. Çfarë thonë në anketë nuk është çfarë bëjnë te arka, ndaj vjen një eksperiment me porosi të vërteta. Në fund, rritja që askush s'e njofton: më pak në paketë, me të njëjtat para.",
        "Weitergegebene Kosten werden meist akzeptiert, eine ausgenutzte Knappheit nicht. Menschen vergleichen mit dem Preis, den sie kennen, und ein gestrichener Rabatt stört weniger als ein höherer Preis. Umfragen sind keine Kasse, deshalb folgt ein Experiment mit echten Bestellungen. Zuletzt die Erhöhung, die niemand ankündigt: weniger Inhalt fürs gleiche Geld."),
    },
    {
      id: "story",
      kicker: x("Cover story", "Tema kryesore", "Titelthema"),
      title: [x("The shovel", "Lopata", "Die Schaufel"), x("and the lettuce", "dhe marulja", "und der Salat")],
      lead: x(
        "A hardware store sells snow shovels for 15 dollars. The morning after a big storm it asks 20. In 1984 and 1985, three researchers phoned residents of Toronto and Vancouver with short cases like this one and asked only whether the store was being fair.",
        "Një dyqan veglash i shet lopatat e borës 15 dollarë. Mëngjesin pas një stuhie të madhe kërkon 20. Në 1984 dhe 1985, tre studiues u telefonuan banorëve të Torontos dhe Vankuverit me raste të shkurtra si ky dhe pyetën vetëm nëse dyqani po sillej drejt.",
        "Ein Eisenwarenladen verkauft Schneeschaufeln für 15 Dollar. Am Morgen nach einem großen Sturm verlangt er 20. 1984 und 1985 riefen drei Forscher Menschen in Toronto und Vancouver an, schilderten kurze Fälle wie diesen und fragten nur, ob der Laden fair handelt."),
      blocks: [
        { type: "figures", compact: true, items: [
          { n: pc(82), t: x("called the dearer shovel unfair (107 people asked)", "e quajtën të padrejtë lopatën më të shtrenjtë (107 të pyetur)", "nannten die teurere Schaufel unfair (107 Befragte)") },
          { n: pc(21), t: x("called it unfair to pass on a dearer wholesale price for lettuce (101 people asked)", "e quajtën të padrejtë të kalohet te klienti çmimi më i lartë i shumicës për marulen (101 të pyetur)", "nannten es unfair, einen höheren Großhandelspreis für Salat weiterzugeben (101 Befragte)") },
        ] },
        { type: "p", text: x(
          "In both cases the customer pays more. The grocer has paid more himself; the hardware store has only noticed that people need shovels. Economists would call the higher price the sensible answer to a shortage. Most of those asked called it unfair. The two rises differ in their reason, and the reason is what people judged.",
          "Në të dyja rastet klienti paguan më shumë. Shitësi i perimeve ka paguar vetë më shumë; dyqani i veglave ka vënë re vetëm se njerëzve u duhen lopata. Ekonomistët do ta quanin çmimin më të lartë përgjigje të arsyeshme ndaj një mungese. Shumica e të pyeturve e quajtën të padrejtë. Rritjet ndryshojnë nga arsyeja, dhe pikërisht atë gjykuan njerëzit.",
          "In beiden Fällen zahlt der Kunde mehr. Der Gemüsehändler hat selbst mehr bezahlt; der Eisenwarenladen hat nur bemerkt, dass Schaufeln gebraucht werden. Ökonomen nennen den höheren Preis die vernünftige Antwort auf Knappheit. Die meisten Befragten nannten ihn unfair. Die beiden Erhöhungen unterscheiden sich im Grund, und den haben die Menschen beurteilt.") },
        { type: "callout", reading: true, text: x(
          "The customer sees the new price. The reason has to be told.",
          "Klienti e sheh çmimin e ri. Arsyeja duhet thënë.",
          "Den neuen Preis sieht der Kunde. Den Grund muss man ihm sagen.") },
      ],
      note: x(
        "Kahneman, Knetsch & Thaler (1986): telephone surveys, May 1984 to July 1985, randomly selected residents; each question went to a different group of about 100 to 150 people. “Unfair” adds up “unfair” and “very unfair”. Invented cases: opinions, not purchases. What economists would say is the editors' short version.",
        "Kahneman, Knetsch & Thaler (1986): anketa me telefon, maj 1984 deri korrik 1985, banorë të zgjedhur rastësisht; çdo pyetje iu bë një grupi tjetër me rreth 100 deri 150 veta. “E padrejtë” mbledh “e padrejtë” dhe “shumë e padrejtë”. Raste të shpikura: mendime, jo blerje. Çfarë do të thoshin ekonomistët është përmbledhje e redaksisë.",
        "Kahneman, Knetsch & Thaler (1986): Telefonumfragen, Mai 1984 bis Juli 1985, zufällig ausgewählte Einwohner; jede Frage ging an eine andere Gruppe von etwa 100 bis 150 Personen. „Unfair“ umfasst „unfair“ und „sehr unfair“. Erfundene Fälle: Meinungen, keine Käufe. Die Sicht der Ökonomen ist eine Kurzfassung der Redaktion."),
      source: ["fair-kkt-1986"],
    },
    {
      id: "numbers",
      kicker: x("The numbers", "Shifrat", "Die Zahlen"),
      title: [x("Six reasons,", "Gjashtë arsye,", "Sechs Gründe,"), x("six verdicts", "gjashtë gjykime", "sechs Urteile")],
      lead: x(
        "The same surveys put many more cases to people. Six of them, each about a higher price or rent, are set out here by the share who called it unfair. The order says more than any single figure.",
        "Të njëjtat anketa u paraqitën njerëzve shumë raste të tjera. Gjashtë prej tyre, secili për një çmim ose qira më të lartë, janë renditur këtu sipas pjesës që i quajti të padrejta. Radha thotë më shumë se çdo shifër e vetme.",
        "Dieselben Umfragen legten den Menschen viele weitere Fälle vor. Sechs davon, jeder über einen höheren Preis oder eine höhere Miete, stehen hier nach dem Anteil derer, die sie unfair nannten. Die Reihenfolge sagt mehr als jede einzelne Zahl."),
      blocks: [
        { type: "hbars", max: 100, source: ["fair-kkt-1986"],
          label: x("Share who called the rise unfair, %, by its reason (Canada, 1984–1985)", "Pjesa që e quajti rritjen të padrejtë, %, sipas arsyes (Kanada, 1984–1985)", "Anteil, der die Erhöhung unfair nannte, %, nach Grund (Kanada, 1984–1985)"),
          items: [
            { k: x("The tenant cannot easily move", "Qiramarrësi s'mund të largohet lehtë", "Der Mieter kann kaum umziehen"), v: 91, n: pc(91), alert: true },
            { k: x("A storm has made shovels scarce", "Stuhia i bëri të rralla lopatat", "Der Sturm macht Schaufeln knapp"), v: 82, n: pc(82), alert: true },
            { k: x("New cost, but old stock on the shelf", "Kosto e re, por malli në raft i vjetër", "Neue Kosten, aber alte Ware im Regal"), v: 79, n: pc(79), alert: true },
            { k: x("Apples are short, the cost is the same", "Mollët mungojnë, kostoja është njësoj", "Äpfel sind knapp, die Kosten gleich"), v: 63, n: pc(63), alert: true },
            { k: x("The landlord's costs went up", "Pronarit të banesës iu rritën kostot", "Die Kosten des Vermieters stiegen"), v: 25, n: pc(25) },
            { k: x("The wholesale price went up", "Çmimi i shumicës u rrit", "Der Großhandelspreis stieg"), v: 21, n: pc(21) },
          ] },
        { type: "p", text: x(
          "A smaller repeat in 2006 and 2008 found the same direction, with other sizes. In Switzerland 71% called the dearer shovel unfair. In China, where the case was an umbrella in a rainstorm, it was 47% of the non-students asked. Passing on a higher wholesale price was unfair to 10 to 12% in both countries.",
          "Një përsëritje më e vogël në 2006 dhe 2008 gjeti të njëjtin drejtim, me madhësi të tjera. Në Zvicër 71% e quajtën të padrejtë lopatën më të shtrenjtë. Në Kinë, ku rasti ishte një çadër në një rrebesh shiu, ashtu thanë 47% e të pyeturve jostudentë. Kalimi i një çmimi më të lartë shumice ishte i padrejtë për 10 deri 12% në të dy vendet.",
          "Eine kleinere Wiederholung 2006 und 2008 fand dieselbe Richtung, bei anderen Größen. In der Schweiz nannten 71 % die teurere Schaufel unfair. In China, wo es um einen Regenschirm im Wolkenbruch ging, waren es 47 % der Befragten außerhalb der Universität. Einen höheren Großhandelspreis weiterzugeben fanden in beiden Ländern 10 bis 12 % unfair.") },
      ],
      note: x(
        "Kahneman, Knetsch & Thaler (1986): 101 to 157 respondents per question, invented cases. Gao (2009): 360 people in China, half of them students, and 202 in Switzerland, mostly train passengers; the article calls the samples small and not random. The angry customer is in No. 109.",
        "Kahneman, Knetsch & Thaler (1986): 101 deri 157 të pyetur për çdo pyetje, raste të shpikura. Gao (2009): 360 veta në Kinë, gjysma studentë, dhe 202 në Zvicër, kryesisht udhëtarë treni; artikulli i quan mostrat të vogla dhe jo të rastësishme. Klienti i zemëruar është te Nr. 109.",
        "Kahneman, Knetsch & Thaler (1986): 101 bis 157 Befragte je Frage, erfundene Fälle. Gao (2009): 360 Personen in China, die Hälfte Studierende, und 202 in der Schweiz, meist Bahnreisende; laut Studie sind die Stichproben klein und nicht zufällig. Der wütende Kunde steht in Nr. 109."),
      source: ["fair-kkt-1986", "fair-gao-2009"],
    },
    {
      id: "model",
      kicker: x("The model", "Modeli", "Das Modell"),
      title: [x("The price", "Çmimi", "Der Preis,"), x("people know", "që njerëzit njohin", "den man kennt")],
      lead: x(
        "The authors drew one rule from the answers. Customers feel entitled to the terms they are used to, and grant the firm its usual profit. A rise that protects that profit is fair. A rise that takes more because the customer has no choice is not.",
        "Autorët nxorën një rregull nga përgjigjet. Klienti ndihet me të drejtë mbi kushtet me të cilat është mësuar, dhe ia njeh firmës fitimin e saj të zakonshëm. Një rritje që e mbron atë fitim është e drejtë. Një rritje që merr më shumë sepse klienti s'ka zgjidhje, jo.",
        "Aus den Antworten leiteten die Autoren eine Regel ab. Kunden sehen sich im Recht auf die gewohnten Bedingungen und gestehen der Firma ihren üblichen Gewinn zu. Eine Erhöhung, die diesen Gewinn schützt, ist fair. Eine, die mehr nimmt, weil der Kunde keine Wahl hat, ist es nicht."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Costs went up: pass them on", "Kostot u rritën: kaloji", "Kosten gestiegen: weitergeben"), p: x("accepted by most, even in full", "shumica e pranojnë, edhe të plota", "von den meisten akzeptiert, auch in voller Höhe") },
          { h: x("Costs fell: keep part of it", "Kostot ranë: mbaj një pjesë", "Kosten gesunken: einen Teil behalten"), p: x("a $20 cut after $40 saved was fair to 79%", "ulje 20 dollarë nga 40 të kursyer: e drejtë për 79%", "20 Dollar Nachlass bei 40 gespart: für 79 % fair") },
          { h: x("Demand rose: be careful", "Kërkesa u rrit: kujdes", "Nachfrage gestiegen: Vorsicht"), p: x("people see their need being used", "njerëzit shohin që u shfrytëzohet nevoja", "Menschen sehen ihre Not ausgenutzt") },
          { h: x("The wording counts", "Mënyra e paraqitjes ka peshë", "Die Form zählt"), p: x("a car $200 above list was unfair to 71%, a $200 discount withdrawn to 42%", "makina 200 dollarë mbi listë: e padrejtë për 71%; zbritja prej 200 dollarësh e hequr: për 42%", "ein Auto 200 Dollar über Liste: für 71 % unfair; 200 Dollar Rabatt gestrichen: für 42 %") },
        ] },
        { type: "callout", reading: true, text: x(
          "A discount kept for years becomes the price. Taking it away will then feel like a rise.",
          "Një zbritje që mbahet me vite bëhet çmimi. Kur hiqet, do të ndihet si rritje.",
          "Ein Rabatt, der Jahre bleibt, wird zum Preis. Fällt er weg, fühlt es sich wie eine Erhöhung an.") },
      ],
      note: x(
        "Kahneman, Knetsch & Thaler (1986) call this dual entitlement; 100 to 130 respondents on each case. The usual price serves as the yardstick “because it is normal, not necessarily because it is just”, and new terms can become normal in time. The callout is the editors' reading. Fairness inside a company is in No. 70.",
        "Kahneman, Knetsch & Thaler (1986) e quajnë “dual entitlement”, e drejtë e dyfishtë; 100 deri 130 të pyetur për çdo rast. Çmimi i zakonshëm shërben si masë sepse është normal, jo domosdo sepse është i drejtë, dhe kushtet e reja mund të bëhen normale me kohën. Kutia është lexim i redaksisë. Drejtësia brenda firmës është te Nr. 70.",
        "Kahneman, Knetsch & Thaler (1986) nennen das „dual entitlement“, doppelten Anspruch; 100 bis 130 Befragte je Fall. Der gewohnte Preis dient als Maßstab, weil er normal ist, nicht unbedingt, weil er gerecht ist; neue Bedingungen können mit der Zeit normal werden. Der Kasten ist Lesart der Redaktion. Gerechtigkeit im Unternehmen: Nr. 70."),
      source: ["fair-kkt-1986"],
    },
    {
      id: "research",
      kicker: x("What the research says", "Çfarë thotë kërkimi", "Was die Forschung sagt"),
      title: [x("They had just", "Sapo kishin", "Sie hatten gerade"), x("paid more", "paguar më shumë", "mehr bezahlt")],
      lead: x(
        "Do people act on it? A publisher mailed two versions of one catalogue to 55,047 customers, chosen at random. Both cut the price of 36 items, one of them far deeper. For most customers this changed little afterwards. For those who had recently paid more for one of the items, it did.",
        "A veprojnë njerëzit sipas saj? Një botues u dërgoi 55.047 klientëve, të ndarë rastësisht, dy versione të të njëjtit katalog. Të dy e ulnin çmimin e 36 artikujve, njëri shumë më tepër. Për shumicën kjo ndryshoi pak më pas. Për ata që sapo kishin paguar më shumë për një prej tyre, po.",
        "Handeln Menschen danach? Ein Verlag schickte 55.047 zufällig aufgeteilten Kunden zwei Fassungen desselben Katalogs. Beide senkten den Preis von 36 Artikeln, eine davon viel stärker. Bei den meisten änderte das danach wenig. Bei denen, die kurz zuvor einen davon teurer gekauft hatten, schon."),
      blocks: [
        { type: "hbars", max: 50, source: ["fair-anderson-2010"],
          label: x("Recent buyers at a high price: share with no order at all in the next 28 months, %", "Blerësit e fundit me çmim të lartë: pjesa pa asnjë porosi në 28 muajt pasues, %", "Jüngste Käufer zum hohen Preis: Anteil ohne jede Bestellung in den nächsten 28 Monaten, %"),
          items: [
            { k: x("Saw the deep cuts", "Panë uljet e mëdha", "Sahen die starken Senkungen"), v: 34, n: dpc("34.0"), alert: true },
            { k: x("Saw the smaller cuts", "Panë uljet më të vogla", "Sahen die kleineren Senkungen"), v: 27.1, n: dpc("27.1") },
          ] },
        { type: "p", text: x(
          "These 1,392 people had paid the higher price for one of those items in the three months before. Those sent the deep cuts placed 14.8% fewer orders over the 28 months, worth about 91 dollars less each. The low prices themselves sold well. The loss came afterwards, and faded for people whose purchase lay further back. The authors read it as customers feeling wronged.",
          "Këta 1.392 veta kishin paguar çmimin më të lartë për një nga ata artikuj në tre muajt e fundit. Ata që morën uljet e mëdha bënë në 28 muaj 14,8% më pak porosi, rreth 91 dollarë më pak secili. Vetë çmimet e ulëta shitën mirë. Humbja erdhi më pas, dhe zbehej te ata që kishin blerë më herët. Autorët e lexojnë si klientë që u ndien të padrejtësuar.",
          "Diese 1.392 Personen hatten einen dieser Artikel in den drei Monaten davor teurer gekauft. Wer die starken Senkungen sah, bestellte in 28 Monaten 14,8 % seltener, rund 91 Dollar weniger pro Kopf. Die tiefen Preise selbst verkauften sich gut. Der Verlust kam danach und ließ nach, je länger der Kauf zurücklag. Die Autoren deuten ihn als Verärgerung.") },
      ],
      note: x(
        "Anderson & Simester (2010), read in the authors' final version: a randomised field experiment with average cuts of 62% and 34%, orders counted over 28 months. It tests price cuts seen after paying more, not price rises. Feelings were not measured, and the authors cannot fully rule out that some customers waited for the next discount.",
        "Anderson & Simester (2010), lexuar në versionin përfundimtar të autorëve: eksperiment me ndarje të rastësishme, ulje mesatare 62% dhe 34%, porositë e numëruara për 28 muaj. Teston ulje çmimi të para pasi ke paguar më shumë, jo rritje. Ndjenjat nuk u matën, dhe autorët nuk e përjashtojnë dot plotësisht që disa klientë prisnin zbritjen tjetër.",
        "Anderson & Simester (2010), gelesen in der Endfassung der Autoren: Feldexperiment mit Zufallsaufteilung, Senkungen von im Schnitt 62 % und 34 %, Bestellungen über 28 Monate gezählt. Es prüft Senkungen, die man nach einem teureren Kauf sieht, keine Erhöhungen. Gefühle wurden nicht gemessen; dass manche auf den nächsten Rabatt warteten, ist nicht ganz auszuschließen."),
      source: ["fair-anderson-2010"],
    },
    {
      id: "measure",
      kicker: x("How it is measured", "Si matet", "Wie man misst"),
      title: [x("The rise", "Rritja që", "Die Erhöhung,"), x("nobody announces", "askush s'e njofton", "die niemand ankündigt")],
      lead: x(
        "Same price, less in the pack. The British statistics office counted it in its own price data: from September 2015 to June 2017, 206 products got smaller and 79 got bigger. The price usually stayed as it was, so each gram cost more, and no one had said so.",
        "I njëjti çmim, më pak në paketë. Enti britanik i statistikave e numëroi te të dhënat e veta të çmimeve: nga shtatori 2015 deri në qershor 2017, 206 produkte u zvogëluan dhe 79 u rritën. Çmimi zakonisht mbeti siç ishte, ndaj çdo gram kushtoi më shumë.",
        "Gleicher Preis, weniger in der Packung. Das britische Statistikamt zählte es in den eigenen Preisdaten: Von September 2015 bis Juni 2017 wurden 206 Produkte kleiner und 79 größer. Der Preis blieb meist gleich, also kostete jedes Gramm mehr."),
      blocks: [
        { type: "rows", compact: true, items: [
          { h: x("Price per unit", "Çmimi për njësi", "Preis je Einheit"), p: x("per kilo, litre, hour or visit: the figure that shows a hidden rise", "për kilogram, litër, orë ose vizitë: shifra që tregon rritjen e fshehur", "je Kilo, Liter, Stunde oder Besuch: Diese Zahl zeigt die versteckte Erhöhung") },
          { h: x("Regulars, not the average", "Klientët e rregullt, jo mesatarja", "Stammkunden, nicht der Schnitt"), p: x("the average hid the loss in the catalogue experiment", "te eksperimenti i katalogut mesatarja e fshihte humbjen", "im Katalogexperiment verdeckte der Schnitt den Verlust") },
          { h: x("Months, not the first week", "Muaj, jo java e parë", "Monate, nicht die erste Woche"), p: x("orders before and after, for the same customers", "porositë para dhe pas, për të njëjtët klientë", "Bestellungen vorher und nachher, bei denselben Kunden") },
          { h: x("What they write", "Çfarë shkruajnë", "Was sie schreiben"), p: x("complaints about price, and about size or quality", "ankesat për çmimin, dhe për madhësinë ose cilësinë", "Beschwerden über Preis, Größe oder Qualität") },
        ] },
        { type: "example", label: x("Tuna in the United States, 2008–2010", "Peshku ton në SHBA, 2008–2010", "Thunfisch in den USA, 2008–2010"), text: x(
          "The big brands cut the tin from six ounces to five without cutting the price in step. At an unchanged price that is 20% more per ounce. In the states that required a price per unit on the shelf, shoppers reacted to it nearly four times as strongly.",
          "Markat e mëdha e ulën konservën nga gjashtë në pesë ons pa e ulur çmimin në të njëjtën masë. Me çmim të pandryshuar, kjo bën 20% më shumë për çdo ons. Në shtetet ku kërkohej çmimi për njësi në raft, blerësit reaguan ndaj tij pothuajse katër herë më fort.",
          "Die großen Marken verkleinerten die Dose von sechs auf fünf Unzen, ohne den Preis entsprechend zu senken. Bei gleichem Preis sind das 20 % mehr je Unze. In Bundesstaaten mit Pflicht zum Grundpreis am Regal reagierten Käufer darauf fast viermal so stark.") },
      ],
      note: x(
        "Office for National Statistics (2019): 70% of the reductions were food and drink; the sample does not represent the whole market. Wan et al. (2026) sum up their own study: price-per-ounce elasticity −0.26 with a rule (16 states), −0.07 without. The 20% and the four measures are the editors'. Turnover that is only price is in No. 178.",
        "Office for National Statistics (2019): 70% e zvogëlimeve ishin ushqime dhe pije; mostra nuk përfaqëson gjithë tregun. Wan et al. (2026) përmbledhin studimin e tyre: elasticiteti ndaj çmimit për ons −0,26 me rregull (16 shtete), −0,07 pa të. 20%-shi dhe katër matjet janë të redaksisë. Xhiroja që është vetëm çmim është te Nr. 178.",
        "Office for National Statistics (2019): 70 % der Verkleinerungen betrafen Lebensmittel und Getränke; die Stichprobe steht nicht für den ganzen Markt. Wan et al. (2026) fassen ihre Studie zusammen: Elastizität zum Preis je Unze −0,26 mit Pflicht (16 Staaten), −0,07 ohne. Die 20 % und die vier Maße: Redaktion. Umsatz, der nur Preis ist: Nr. 178."),
      source: ["fair-ons-2019", "fair-wan-2026", "fair-anderson-2010"],
    },
    {
      id: "tool", tool: "/tools/guest-complaints/",
      kicker: x("Tool of the issue", "Mjeti i numrit", "Werkzeug der Ausgabe"),
      title: [x("The card for", "Karta për një", "Die Karte für"), x("a price rise", "rritje çmimi", "eine Preiserhöhung")],
      lead: x(
        "Guest Complaints, made for hotels, logs each complaint with its date, channel, category and severity and shows which categories come up most. It has no category for prices: file those under Other and begin with the word “price”. Fill in this card before the rise, and read the log after it.",
        "Guest Complaints, i bërë për hotele, regjistron çdo ankesë me datën, kanalin, kategorinë dhe rëndësinë dhe tregon cilat kategori dalin më shpesh. Nuk ka kategori për çmimet: shkruaji te “Other” dhe filloji me fjalën “çmimi”. Plotëso këtë kartë para rritjes, dhe lexo regjistrin pas saj.",
        "Guest Complaints, für Hotels gemacht, erfasst jede Beschwerde mit Datum, Kanal, Kategorie und Schwere und zeigt, welche Kategorien am häufigsten sind. Eine Kategorie für Preise hat es nicht: Tragen Sie sie unter „Other“ ein, mit dem Wort „Preis“ am Anfang. Die Karte füllen Sie vorher aus, das Protokoll lesen Sie danach."),
      blocks: [
        { type: "form", items: [
          { h: x("The reason, in one sentence", "Arsyeja, me një fjali", "Der Grund, in einem Satz"), hint: x("a cost we can name, or only more demand?", "një kosto që e emërtojmë dot, apo vetëm më shumë kërkesë?", "Kosten, die wir benennen können, oder nur mehr Nachfrage?") },
          { h: x("The price they know", "Çmimi që njohin", "Der Preis, den sie kennen"), hint: x("what regulars paid last time, discount included", "çfarë paguan të rregulltit herën e fundit, me zbritjen", "was Stammkunden zuletzt zahlten, Rabatt eingerechnet") },
          { h: x("Who has no choice", "Kush s'ka zgjidhje", "Wer keine Wahl hat"), hint: x("where would this look like using their need?", "ku do të dukej si shfrytëzim i nevojës?", "Wo sähe es aus, als nutzten wir ihre Lage aus?") },
          { h: x("The price per unit", "Çmimi për njësi", "Der Preis je Einheit"), hint: x("before and after; if the pack shrinks, say so", "para dhe pas; nëse paketa zvogëlohet, thuaje", "vorher und nachher; wird die Packung kleiner, sagen Sie es") },
          { h: x("Who paid the old price last month", "Kush pagoi çmimin e vjetër muajin e fundit", "Wer letzten Monat noch anders zahlte"), hint: x("and what we tell them if it falls again soon", "dhe çfarë u themi nëse bie sërish shpejt", "und was wir sagen, wenn der Preis bald wieder fällt") },
          { h: x("When we look again", "Kur e shohim përsëri", "Wann wir nachsehen"), hint: x("orders of regulars and complaints, after three months", "porositë e të rregulltve dhe ankesat, pas tre muajsh", "Bestellungen der Stammkunden und Beschwerden, nach drei Monaten") },
        ] },
      ],
      note: x(
        "The card is the editors' proposal, built on Kahneman, Knetsch & Thaler (1986) and Anderson & Simester (2010); it has not been tested. Fair in the study means what most of those asked accepted. It is no legal test: contracts and consumer law set their own rules for raising prices.",
        "Karta është propozim i redaksisë, sipas Kahneman, Knetsch & Thaler (1986) dhe Anderson & Simester (2010); nuk është provuar. E drejtë te studimi do të thotë çfarë pranoi shumica e të pyeturve. Nuk është provë ligjore: kontratat dhe ligji për konsumatorin kanë rregullat e tyre për rritjen e çmimeve.",
        "Die Karte ist ein Vorschlag der Redaktion nach Kahneman, Knetsch & Thaler (1986) und Anderson & Simester (2010); sie ist nicht geprüft. Fair heißt in der Studie, was die meisten Befragten akzeptierten. Das ist keine Rechtsprüfung: Verträge und Verbraucherrecht haben eigene Regeln für Preiserhöhungen."),
      source: ["fair-kkt-1986", "fair-anderson-2010"],
    },
    { id: "sources", type: "sources" },
    { id: "back", type: "back" },
  ],
};
