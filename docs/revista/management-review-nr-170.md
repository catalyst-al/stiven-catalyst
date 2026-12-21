# Management Review Nr. 170 · Prerjet dhe duart: thikat, tehet dhe dorezat

Blloku: Operacionet. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/170.js`.

Çfarë u lexua dhe si (21 dhjetor 2026):

- **DGUV, Statistik Arbeitsunfallgeschehen 2024** (botimi tetor 2025), PDF-ja nga publikationen.dguv.de: u lexuan të
  plota përkufizimet (pika 2, kohëzgjatja e paaftësisë), tabelat 3, 29 dhe 30 dhe kapitujt 4.1–4.2 me tabelat 46–48.
  Është burimi ekzistues `slips-dguv-2025` (i përdorur te Nr. 100 dhe 145 për tabela të tjera). Pa `via`.
- **DGUV Regel 112-202** "Benutzung von Stechschutzkleidung, Stechschutzhandschuhen und Armschützern" (nëntor 2019),
  PDF-ja nga publikationen.dguv.de: u lexua e gjitha, me listën e kontrollit në Shtojcën 1. Pa `via`.
- **DGUV Fachbereich AKTUELL FBFHB-023** "Hinweise zu Schutzhandschuhen gegen mechanische Gefahren bei Feuerwehren und
  Hilfeleistungsorganisationen" (gjendja dhjetor 2025), PDF-ja: u lexua e gjitha. Përdoret vetëm për leximin e etiketës
  EN 388, jo për zjarrfikësit. Pa `via`.
- **Jin et al. (2012)**, "A case-crossover study of work-related acute traumatic hand injuries in the People's Republic
  of China", Scandinavian Journal of Work, Environment & Health 38(2), 163–170 (doi:10.5271/sjweh.3262): PDF-ja e
  revistës nga sjweh.fi, e lexuar e gjitha, me tabelat 1–3 dhe figurën 1. Pa `via`.
- **Heydarnia et al. (2025)**, "Ergonomic Criteria and Usability Testing of Cut-Resistant Protective Gloves: An
  Experimental Study", La Medicina del Lavoro 116(3), 16641 (doi:10.23749/mdl.v116i3.16641): teksti i plotë PMC12199023
  (përmes NCBI efetch), me tabelat 2–4. Pa `via`.

Nuk u përdor: Sorock et al. (2004), Occupational and Environmental Medicine, për dorezat dhe lëndimet akute të dorës në
SHBA (në PMC është skanim, u hap vetëm abstrakti; BMJ ktheu 403), ndaj rezultati i tij (raport rreziku 0,4) jepet vetëm
siç e raportojnë Jin et al., dhe kjo shënohet në faqe. DGUV Regel 112-195 për dorezat mbrojtëse (2007) u la, sepse është
më e vjetër se versioni i normës EN 388 që përdoret sot. Në Jin et al., raporti i rrezikut për "metodë tjetër pune" jepet
ndryshe në abstrakt (84,3) dhe në tekst (67,7), ndaj nuk përdoret. Në Heydarnia et al., llojet tregtare të dorezave nuk
përmenden. Edhe rregulli DGUV përmend emra tregtarë fibrash; faqja nuk i përmend.

Nuk përsëritet: dridhjet dhe dorezat kundër tyre janë te Nr. 140, rrëshqitjet te Nr. 100, shkallët te Nr. 145 (nga e
njëjta statistikë, tabela të tjera), lëndimi i zakonshëm te Vëllimi 19 i traktatit. Shifrat e dorës (222.501), të
thikave (34.605) dhe të tabelave 46–48 nuk ishin në asnjë numër (u kontrollua me grep te `lib/weekly/issues/`).
Burimet e reja nuk ishin në `lib/weekly/sources.js` (grep për "112-202", "FBFHB", "sjweh.3262", "Heydarnia").

Lidhjet: mjeti `/tools/risk-assessment/` (`src/_data/riskAssessment.json`): 11 grupe rreziqesh sipas BAuA, i pari
"Mechanical hazards"; masat sipas radhës STOP (Substitution, Technical, Organisational, Personal, ku P "comes last, when
S, T and O are not enough, and it needs instruction and checks"); për çdo masë përgjegjës, afat dhe kontroll efektiviteti
(effective, partly, not effective). Eseja `design-the-mistake-out` (gabimi ndalet me rregull dhe ndërtim, jo vetëm me
ritrajnim), që lidhet me radhën: thika dhe makina para dorezës.

Pohime që u ndryshuan gjatë kontrollit: "dorezat e rrisin rrezikun" u bë "në këtë studim dorezat shkuan me 2,5 herë më
shumë rrezik", me shpjegimet e mundshme të autorëve dhe me rezultatin e kundërt të Sorock et al. siç e japin Jin et al.
(studim i vetëdeklaruar, 70% në prodhim, shumë shtypje e amputime). "Dorezat të bëjnë më të ngadaltë" u kufizua te prova
e imët me kunja; prova Bennett për dorën e plotë nuk tregoi ngadalësim të rëndësishëm, dhe me një dorezë u bë më e shpejtë.
"Shumica e prerjeve vijnë nga thikat" u bë "thikat janë 56,4% e aksidenteve me vegla dore pa motor", sepse tabela 46 i
rendit aksidentet sipas objektit, jo sipas pjesës së lënduar të trupit. "5 është niveli maksimal" mbeti vetëm për shifrën
e prerjes në kodin me katër shifra; për provën ISO 13997 shkallët janë A–F.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Raportohen aksidentet me katër e më shumë ditë paaftësi ose me vdekje | DGUV 2025, pika 2 | U konfirmua: "Ein Arbeitsunfall ist meldepflichtig, wenn die verunfallte Person in Folge des Unfalls vier oder mehr Tage arbeitsunfähig wird oder verstirbt." |
| 685.543 aksidente pune në vendin e punës që raportohen, 2024 | DGUV 2025, tabela 29 | U konfirmua: "Gesamt 685.543 100,0 8.765 100,0 218 100,0" |
| Dora: 222.501 (32,5%); 843 pensione të reja (9,6%); 0 vdekje | DGUV 2025, tabela 29 | U konfirmua: "Hand 222.501 32,5 843 9,6 0 0,0" |
| Kyçi i këmbës dhe këmba 18,6% | DGUV 2025, tabela 29 | U konfirmua: "Knöchel, Fuß 127.474 18,6" |
| Gishti i madh 20%, treguesi 19%, i mesmi 13% | DGUV 2025, teksti pas tabelës 29 | U konfirmua: "Verletzungen an der Hand lassen sich zu 20 Prozent dem Daumen beziehungsweise 19 Prozent dem Zeigefinger zuordnen. Auf den Mittelfinger entfallen noch 13 Prozent." |
| Plagë dhe çarje 31,4%, shumica sipërfaqësore: prerje, shpime, gërvishtje | DGUV 2025, tabela 30 dhe teksti | U konfirmua: "Wunde, Zerreißung 214.923 31,4"; "In der Mehrzahl dieser Unfälle liegen oberflächliche Verletzungen vor – zum Beispiel Abschürfungen (Exkoriationen), aber auch Schnitt-, Stich- und Risswunden" |
| Vegla dore pa motor: 61.308; thikat 34.605 (56,4%), 36 pensione (33,0%), 0 vdekje | DGUV 2025, tabela 46 | U konfirmua: "Messer, Kochmesser, Cutter 34.605 56,4 36 33,0 0 0,0"; "Gesamt 61.308 100,0 109 100,0 0 0,0" |
| Çekiç 11,7%, çelës 5,4%, gërshërë/pinca 2,5%, kaçavidë 2,4% | DGUV 2025, tabela 46 | U konfirmua: "Hammer, Steinschlägel, Steinspalthammer 7.170 11,7"; "Schraubenschlüssel 3.322 5,4"; "Baumschere, Heckenschere, Zange, Drahtschere, Gartenschere 1.552 2,5"; "Schraubenzieher 1.467 2,4" |
| Rreth 21% në shërbime, zyra, vende argëtimi | DGUV 2025, tabela 47 | U konfirmua: "Auf den Dienstleistungsbereich entfallen immer noch ca. 21 Prozent"; "Dienstleistungstätigkeiten, Büro, Unterhaltungseinrichtungen, Freizeiteinrichtungen 13.055 21,3" |
| Vegla me motor 20.419; prirëse këndore 26,7%; sharra rrethore 6,1% e aksidenteve, 32,4% e pensioneve | DGUV 2025, tabela 48 | U konfirmua: "Winkelschleifer, Flex, Trennschleifmaschine (handgeführt mit Motor) 5.442 26,7"; "Kreissäge (handgeführt mit Motor) 1.253 6,1 48 32,4"; "Gesamt 20.419 100,0 148" |
| Humbja e kontrollit 83% | DGUV 2025, kapitulli 4.2 | U konfirmua: "dass meist ein Kontrollverlust über das motormanuell betriebene Werkzeug oder den bearbeiteten Gegenstand das Unfallgeschehen ausgelöst hat (83 Prozent)" |
| Pajisja mbrojtëse vetëm kur rreziku nuk hiqet më parë me masa teknike ose organizative; punëdhënësi urdhëron dhe mbikëqyr | DGUV Regel 112-202, 3.1 | U konfirmua: "ist es nicht möglich, diese vorrangig durch technische oder organisatorische Maßnahmen zu beseitigen, müssen ... geeignete persönliche Schutzausrüstungen ... zur Verfügung gestellt werden"; "ist das Benutzen der persönlichen Schutzausrüstungen vom Arbeitgeber oder der Arbeitgeberin anzuordnen und zu überwachen" |
| Rrezik më i lartë: thika drejt trupit, forcë, hapësirë e ngushtë, qëndrim, material | DGUV Regel 112-202, 3.1.1 | U konfirmua: "Messerführung in Richtung des Körpers, erhöhten Kraftaufwand bei der Tätigkeit, räumliche Enge, Körperhaltung und Körpergröße ..., Eigenschaften des zu bearbeiteten Materials, z. B. zäh, widerstandsfähig, glitschig" |
| Shumë me majë: teh < 8 mm, 20 mm pas majës; shpojnë rrjetën; jo për prerje drejt trupit ose dorës | DGUV Regel 112-202, tabela 1, 3.1.4.2, 3.2.1.1 | U konfirmua: "Breite der Klinge 20 mm hinter der Spitze ... extrem spitz <8"; "dass extrem spitze Messer ... das Material durchdringen können"; "Sie dürfen deshalb nicht bei Arbeiten verwendet werden, bei denen der Stich oder Schnitt zum Körper oder zur Hand hin geführt wird." |
| Te gërshërët me motor PSA shpesh nuk mjafton, komandim me dy duar; pa rrjetë pranë pjesëve që rrotullohen | DGUV Regel 112-202, Shtojca 1 | U konfirmua: "Gefährdungen durch kraftbetätigte Einrichtungen (z. B. Scheren) ... PSA oft nicht ausreichend, technische Maßnahmen erforderlich, wie z. B. Zweihandbedienung an der Maschine"; "Achtung! Keine Verwendung an rotierenden Teilen!" |
| Rrjetë metalike për dorën që mban; dorezë kundër prerjes për dorën me thikë; e vetja; prova e grushtit | DGUV Regel 112-202, 3.1.2, 3.1.3.1, 3.1.6.2, 3.1.8 | U konfirmua: "schützen die materialhaltende Hand bis zum Handgelenk gegen unbeabsichtigte Stiche"; "wird dringend empfohlen, zusätzlich auch die messerführende Hand mit einem schnitthemmenden Handschuh zu schützen"; "ein eigener Schnitt- oder Stechschutz zur alleinigen Benutzung"; "wenn bei der Anprobe der Handschuhe eine Faust gemacht werden kann" |
| Udhëzim para përdorimit të parë, pastaj të paktën çdo vit me ushtrime; të rinjtë çdo gjashtë muaj; kontroll para punës | DGUV Regel 112-202, 3.2.4, 3.3.1 | U konfirmua: "vor der ersten Benutzung und danach in regelmäßigen Abständen, mindestens jedoch einmal jährlich, mit praktischen Übungen zu unterweisen"; "bei Jugendlichen ... mindestens halbjährlich"; "vor Aufnahme ihrer Tätigkeit auf erkennbare Mängel zu prüfen"; "Beschädigter oder mangelhafter Schnitt- oder Stechschutz darf nicht weiter benutzt werden" |
| EN 388: katër kritere, kod p.sh. 4.5.4.X; rekomandohet niveli 5 i prerjes; X te shpimi = pa mbrojtje nga shpimet; ISO 13997 A–F, P | DGUV Regel 112-202, 3.1.6.2 | U konfirmua: "werden Handschuhe der maximalen Schnittschutzklasse 5 nach EN 388 empfohlen. Die EN 388 berücksichtigt 4 Prüfkriterien"; "z. B. 4.5.4.X"; "X bedeutet hier, dass schnitthemmende Handschuhe aus den genannten Strickgeweben keinen Schutz gegen Stiche bieten"; "die Schnittschutz-Klassen A bis F und ggf. noch P" |
| A më i ulëti, F më i larti; X = nuk u provua; P opsionale; prova vetëm te pëllëmba | DGUV FBFHB-023, 2–3 | U konfirmua: "6 Leistungsstufen (A bis F), wobei A die geringste und F die höchste Leistungsstufe ist"; "oder, dass keine Prüfung nach diesem Verfahren durchgeführt wurde (X)"; "Diese ist jedoch optional"; "Handschuhe nach EN 388 werden nur an der Handinnenfläche geprüft." |
| 703 punonjës, 11 spitale, 3 qytete, tetor 2004 – tetor 2006; 90 minuta kundrejt muajit para | Jin 2012 | U konfirmua: "Participants were recruited from 11 medical facilities in 3 cities of the PRC"; "within a 90-minute time period before an acute traumatic hand injury and during a control period within the month before the injury"; "703 hospitalized workers"; tabela 1 "People’s Republic of China, October 2004–Oct-2006, N=703" |
| Shtypje 29,7%, amputim 25,7%, prerje 12,4%; 70% në prodhim | Jin 2012 | U konfirmua: "Crushes (29.7%) were the most frequent nature of injury, followed by amputation (25.7%), fracture (18.5%), laceration (12.4%)"; "worked in manufacturing industries (70%)" |
| Në çastin e lëndimit: doreza 55%, defekt 42,8%, jashtë orarit 8,3%; kohë pune: doreza 53,5%, jashtë orarit 4,5%, defekt 0,8% | Jin 2012, figura 1 dhe teksti | U konfirmua: "including wearing gloves (55%) and using malfunctioning machinery, tools, or work material (42.8%)"; "working overtime was reported less frequently (8.3%)"; "were wearing gloves (53.5%), working overtime (4.5%)"; "participants reported being exposed to this transient factor 0.8% of work time in the previous month" |
| Defekti RR 110,4; dorezat RR 2,5 | Jin 2012 | U konfirmua: "also associated with the highest RR (110.4, 95% CI 97.4–125.2)"; "There was an elevated RR of hand injury (2.5, 95% CI 2.0–3.1) when wearing gloves." |
| Sorock: doreza mbrojtëse (0,4), kryesisht te prerjet | Jin 2012, diskutimi | Via Jin et al.: "wearing gloves was identified as a protective factor that was significant in Sorock et al's report (11) (RR 0.4, 95% CI 0.3–0.8)"; "associated with a reduced RR of a laceration injury [lacerations accounted for 63% of all injuries in the Sorock et al report (11)]". Sorock 2004 nuk u lexua |
| Shpjegimet e mundshme: makina me energji të lartë, doreza e kapur, doreza të mëdha | Jin 2012, diskutimi | U konfirmua: "Gloves do not protect workers from injury by high energy external forces"; "could actually cause a gloved hand to be caught in moving machinery"; "Use of over-sized gloves may increase the hazard of being caught by excess glove material in moving machinery" |
| 22 burra pa përvojë me doreza, mosha mesatare 23 | Heydarnia 2025 | U konfirmua: "This experimental study involved 22 male volunteers"; "no prior experience with CRPGs"; "The average age of participants was 23.05 ± 3.44 years" |
| Prova e gishtave (O'Connor), sekonda: 134,3 pa dorezë; 178,8, 172,5, 174,7, 163,7 me doreza | Heydarnia 2025, tabela 2 | U konfirmua: "Finger dexterity (s) 134.3 ... 178.8 ... <0.001 172.5 ... <0.001 174.7 ... 0.001 163.7 ... <0.001" |
| Shtrëngimi: 47,1 kg pa dorezë; 45,7, 43,8, 45,5, 45,3; i rëndësishëm vetëm me B | Heydarnia 2025, tabela 2 dhe teksti | U konfirmua: "Grip force (kg) 47.1 ... 45.7 ... 43.8 ... 0.004 45.5 ... 45.3"; "statistically significant differences in grip force were noted only between the barehanded condition and Glove B (p = 0.004)" |
| Përdorshmëria (SUS) 55,0 deri 77,2 nga 100 | Heydarnia 2025, tabela 4 | U konfirmua: "SUS 69.9 ... 55.0 ... 77.2 ... 73.8"; "The final score ranged from 0 (very poor usability) to 100 (very high usability)" |
| Disa punonjës mendojnë se dorezat ua ulin kontrollin e veglave | Heydarnia 2025, hyrja | U konfirmua: "some employees believe that using protective gloves can hinder their control over hand tools and affect their task performance"; "some individuals prefer to avoid wearing gloves" |
| Lëvizshmëria ra me çdo dorezë | Heydarnia 2025 | U konfirmua: "Wearing all gloves caused a statistically significant reduction in wrist, palm, and finger range of motion compared to the barehanded condition" |
