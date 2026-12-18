# Management Review Nr. 145 · Shkallët: puna e shkurtër në lartësi

Blloku: Operacionet. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/145.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **DGUV, Statistik Arbeitsunfallgeschehen 2024** (tetor 2025, 47 faqe): PDF-ja e plotë nga publikationen.dguv.de, me
  pdftotext. U lexuan përkufizimet (meldepflichtig, neue Unfallrente, mostra), tabela 3 dhe kapitujt "Bauliche
  Einrichtungen" dhe "Absturzunfälle" (tabelat 35–41). Burimi ekziston te `lib/weekly/sources.js` (`slips-dguv-2025`,
  nga Nr. 100); Nr. 100 përdori vetëm tabelën 44 (rrëzimet në të njëjtin nivel). Pa `via`.
- **Socias, Chaumont Menéndez, Collins & Simeonov (2014)**, "Occupational Ladder Fall Injuries — United States, 2011",
  MMWR 63(16): 341–346: teksti i plotë nga XML-ja e PubMed Central (PMC4584774), me tabelën dhe shënimet. U lexua edhe
  korrigjimi i revistës (MMWR 63(18): 416, PMC5779398). Pa `via`.
- **Lombardi, Smith, Courtney, Brennan, Kim & Perry (2011)**, "Work-related falls from ladders – a follow-back study of
  US emergency department cases", Scand J Work Environ Health 37(6): 525–532: PDF-ja e revistës nga sjweh.fi, e lexuar
  e gjitha (tabelat suplementare A–C në faqen e revistës nuk u hapën; numri nuk merr asgjë prej tyre). Pa `via`.
- **HSE, "Safe use of ladders and stepladders"** (udhëzues në web, përditësuar 5 qershor 2024): të shtatë faqet e
  udhëzuesit u shkarkuan veç e veç (faqja "printable" ndërtohet me JavaScript). Pa `via`.
- **Direktiva 2009/104/KE**, Aneksi II, pika 4 (puna e përkohshme në lartësi): teksti nga legislation.gov.uk (kopja e
  tekstit të BE-së), me recitalin 1, që thotë se direktiva kodifikon 89/655/KEE me ndryshimet e saj (ndër to 2001/45/KE).
  Pa `via`.
- **BetrSichV**, Aneksi 1, nr. 3 (gesetze-im-internet.de): pikat 3.1 dhe 3.3 u lexuan të plota. Pa `via`.

U lexuan për kontroll, pa kartë burimi: Work at Height Regulations 2005 (PDF e plotë nga legislation.gov.uk; rregulla 6
dhe shtojca 6 thonë të njëjtën gjë si udhëzuesi i HSE-së) dhe HSE INDG401 rev2 (2014), "Working at height. A brief
guide" (të gjitha 7 faqet; "short duration means tasks that take less than 30 minutes"). Faqja e burimeve mban gjashtë
karta, ndaj u zgjodh udhëzuesi në web, që i mbulon të dyja.

Nuk u përdor: TRBS 2121-2 (BAuA ktheu 403 / një sfidë kundër robotëve për çdo adresë); fletëpalosja HSE INDG455 (404,
e hequr; udhëzuesi në web e zëvendëson); Dennerlein et al. (2009) për mjetin e auditimit të shkallëve (në PubMed Central
vetëm abstrakti); Socias-Morales et al. (2018) për rëniet vdekjeprurëse 2003–2014 u shfletua (PMC10984334): shifrat për shkallët
janë vetëm në një grafik, ndaj u la jashtë. Statistikat britanike të vdekjeve nga rëniet nga lartësia
janë te Nr. 135 dhe nuk përsëriten. Asnjë emër kompanie; instituti i një sigurimi, ku punonin dy autorë të Lombardi et
al., nuk përmendet.

Nuk përsëritet: rrëshqitjet dhe rrëzimet në të njëjtin nivel janë te Nr. 100 (me shifrën 2,8% për shkallët, që shënimi i
faqes 3 e përmend vetëm si lidhje), pirunjakët dhe vdekjet britanike sipas llojit te Nr. 135, lëndimi i zakonshëm te
Vëllimi 19 i traktatit, rastet afër aksidentit te Nr. 63. Asnjë numër nuk trajton punën në lartësi ose shkallët
portative (u kontrollua me grep te `lib/weekly/issues/`, `lib/treatise/volumes/` dhe `lib/weekly/sources.js`).

Lidhjet: mjeti `/tools/risk-assessment/` (`src/_data/riskAssessment.json`) ndjek Gefährdungsbeurteilung; grupi 1
"Mechanical hazards" ka "falling from height" me referencën "Germany: BetrSichV § 3"; masat "in the STOP order
(substitution, technical, organisational, personal), each with an owner, a due date and its status; once done, the
check of whether it works". Mjeti nuk e kontrollon shkallën; shënimi i faqes 8 e thotë. Nuk ka ese të autorit për temën.

Pohime që u ndryshuan gjatë kontrollit: fjalia e parë e MMWR-së ("43% of fatal falls in the last decade have involved a
ladder") u hoq nga vetë revista me korrigjim; nuk përdoret, dhe shënimi i faqes 7 e thotë. "Shkallë dhe stola" u bë
"shkallë portative dhe shkallë me dy krahë": rreshti i DGUV-së është "Leitern, Trittleitern", jo tritte. "Burrat 78%"
vlen për të gjitha rëniet nga lartësia, jo vetëm për shkallët. "Shumica e rënieve ndodhën duke lëvizur" (77,8%) vlen
për të gjitha rëniet nga lartësia (tabela 40), jo vetëm për shkallët; teksti e thotë. Ligji gjerman kërkon rrezik të ulët
**dhe** kohë të shkurtër ("und"), ndërsa direktiva rrezik të ulët dhe **ose** kohë të shkurtër **ose** kushte që nuk
ndryshojnë; faqja 5 e thotë. 30 minutat janë orientim i HSE-së, jo ligj. Te Lombardi et al. intervistat nisin "September
2006" te metoda dhe "August 2006" te rezultatet; numri shkruan vetëm "2006 deri 2008". Lartësitë në këmbë u kthyen në
metra me rrumbullakim (10 ft ≈ 3 m, 16 ft = 4,9 m sipas burimit).

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| 34.470 rënie nga lartësia të raportueshme, 1.908 pensione të reja, 53 vdekje (2024) | DGUV (2025), tabela 39 | U konfirmua: "Gesamt 34.470 100,0 1.908 100,0 53 100,0" |
| Shkallë portative: 10.087 = 29,3%; pensione 741 = 38,8%; vdekje 11 = 20,8% | DGUV (2025), tabela 39 dhe teksti | U konfirmua: "Leitern, Trittleitern 10.087 29,3 741 38,8 11 20,8"; "In 30 Prozent aller meldepflichtigen Absturzunfälle stürzen Beschäftigte von Leitern oder Tritten (10.087 Fälle)" |
| Shkallët e ndërtesës 20,5% / 7,1%; kamionë 12,8% / 12,3%; skela 4,6% / 8,6% (10 vdekje); çati 1,5% / 7,0% (6 vdekje) | DGUV (2025), tabela 39 | U konfirmua: "Treppen 7.083 20,5 136 7,1 4 7,5"; "LKW sowie Aufstiege, Aufbauten, Ladeflächen und Anhänger 4.398 12,8 235 12,3 3 5,7"; "Gerüste (außer Fahr- und Behelfsgerüste) 1.578 4,6 164 8,6 10 18,9"; "Dächer, Terrassen, Glasdächer, Dachstuhl, Dachlauf 515 1,5 133 7,0 6 11,3" |
| Të gjitha aksidentet me shkallë: 19.636, 961 pensione, 12 vdekje | DGUV (2025), tabela 3 dhe 36 | U konfirmua: "Leitern 19.636 2,9 961 11,0 12 5,5"; "Gesamt 19.636 100,0 961 100,0 12 100,0" |
| 7 nga 12 vdekjet me lëndime në kokë | DGUV (2025), tabela 36 dhe teksti | U konfirmua: "Kopf 1.148 5,8 53 5,5 7 58,3"; "Von den zwölf tödlichen Leiterunfällen im Berichtsjahr sind die meisten auf schwere Kopfverletzungen zurückzuführen." |
| 78% e rënieve nga lartësia duke lëvizur | DGUV (2025), tabela 40 | U konfirmua: "Bewegung: Gehen, Laufen Steigen, ... 26.811 77,8" |
| Burrat 78% / 90% / 94%; bauberufe te burrat, shërbime shtëpiake, kujdesi, tregtare te gratë | DGUV (2025), tabela 41 dhe teksti | U konfirmua: "männlich 26.883 78,0 1.724 90,4 50 94,3"; "bei Frauen eher Dienstleistungsberufe aus dem hauswirtschaftlichen, pflegerischen oder kaufmännischen Bereich" |
| Meldepflichtig = katër ose më shumë ditë ose vdekje; mostër 6,7% / 10%; pensionet dhe vdekjet të plota | DGUV (2025), f. 7 dhe tabela 1 | U konfirmua: "für vier oder mehr Tage arbeitsunfähig werden (meldepflichtiger Unfall)"; "Stichprobe von annähernd 6,7 Prozent ... und 10 Prozent"; "Vollerfassung (100 %)" |
| Shkallët e rënieve në të njëjtin nivel 2,8% | DGUV (2025), tabela 44; Nr. 100 | U konfirmua: "Leiter (Tritt-, Steh-, Anlege, Drehleiter) 4.632 2,8" |
| BE: shkalla si vend pune vetëm kur rreziku është i ulët dhe kohëzgjatja e shkurtër ose kushtet nuk ndryshojnë | Direktiva 2009/104/KE, Aneksi II, 4.1.2 | U konfirmua: "Ladders may be used as work stations for work at a height only under circumstances in which ... the use of other, safer work equipment is not justified because of the low level of risk and by reason of either the short duration of use or existing features on site that the employer cannot alter." |
| Kapja e sigurt gjithmonë; ngarkesa nuk duhet ta pengojë | Direktiva 2009/104/KE, Aneksi II, 4.2.3 | U konfirmua: "a secure handhold and secure support are available to workers at all times ... it must not preclude the maintenance of a safe handhold" |
| Direktiva kodifikon 89/655/KEE | Direktiva 2009/104/KE, recitali 1 | U konfirmua: "Council Directive 89/655/EEC ... has been substantially amended several times. In the interests of clarity and rationality the said Directive should be codified." |
| Gjermania: rrezik i ulët dhe kohë e shkurtër, plus vlerësimi i rrezikut | BetrSichV, Aneksi 1, nr. 3.1.4 | U konfirmua: "wegen der geringen Gefährdung und wegen der geringen Dauer der Verwendung die Verwendung anderer, sichererer Arbeitsmittel nicht verhältnismäßig ist und b) die Gefährdungsbeurteilung ergibt, dass die Arbeiten sicher durchgeführt werden können" |
| Gjermania: qëndrim dhe kapje e sigurt | BetrSichV, Aneksi 1, nr. 3.3.4 | U konfirmua: "Leitern sind so zu verwenden, dass die Beschäftigten jederzeit sicher stehen und sich sicher festhalten können. Muss auf einer Leiter eine Last getragen werden, darf dies ein sicheres Festhalten nicht verhindern." |
| Shkallët nuk janë të ndaluara | HSE, faqja 1 | U konfirmua: "Ladders and stepladders are not banned under health and safety law." |
| Mbi 30 minuta rresht: pajisje tjetër; kohëzgjatja e shkurtër nuk vendos vetë | HSE, faqja 2 | U konfirmua: "if your task would require staying up a leaning ladder or stepladder for more than 30 minutes at a time, it is recommended you use alternative equipment"; "Short duration is not the deciding factor" |
| Radha e sigurimit: lidh të dyja anët, pajisje stabiliteti, pyke, mbajtja nga dikush e fundit | HSE, faqja 6 | U konfirmua: "Tie the ladder to a suitable point, making sure both stiles are tied"; "effective ladder stability device"; "securely wedge the ladder"; "foot the ladder. Footing is the last resort" |
| Kontrolli para përdorimit: anët, këmbët, shkallët, bllokuesit | HSE, faqja 3 | U konfirmua: "the stiles"; "the feet"; "the rungs"; "any locking mechanism" |
| Toka e fortë, e rrafshët, e pastër; pa mjete, dyer, kalimtarë | HSE, faqja 5 | U konfirmua: "on firm ground"; "on level ground"; "on clean, solid surfaces"; "where it will not be struck by vehicles"; "pushed over by other hazards such as doors"; "where the general public are prevented from using it, walking underneath it" |
| 1 me 4 (75°); toka e rripit brenda anëve; jo në tri shkallët e sipërme | HSE, faqja 4 | U konfirmua: "one space or unit of measurement out for every four spaces or units up (a 75° angle)"; "make sure your belt buckle (or navel) stays within the stiles"; "Don't work off the top three rungs" |
| Dy hapat e parë: punë në tokë, pajisje më të sigurta për punë të gjatë | Socias et al. (2014) | U konfirmua: "plan the work to reduce or eliminate the need for using ladders ... finish as much of the work as possible on the ground"; "provide alternative, safer equipment for extended work at elevation, such as aerial lifts, supported scaffolds, or mast climbing work platforms" |
| SHBA 2011: 113 vdekje, 15.460 lëndime me ≥1 ditë mungesë, 34.000 në urgjencë | Socias et al. (2014) | U konfirmua: "resulted in 113 fatalities ... an estimated 15,460 nonfatal injuries reported by employers that involved ≥1 days away from work (DAFW), and an estimated 34,000 nonfatal injuries treated in EDs" |
| 2,6 kundrejt 1,2 për 10.000 FTE | Socias et al. (2014) | U konfirmua: "Rates for nonfatal, work-related, ED-treated LFIs were higher (2.6 per 10,000 FTE) than those for such injuries reported by employers (1.2 per 10,000 FTE)" |
| Koka te 49% e vdekjeve; mediana 20 ditë | Socias et al. (2014), teksti dhe tabela | U konfirmua: "Head injuries were implicated in about half of fatal injuries (49%)"; tabela: "Total ... 15,460 ... 20" (Median DAFW) |
| Shtrimi në spital 14% kundrejt 5% | Socias et al. (2014) | U konfirmua: "The hospital admission rate for ED-treated LFIs was 14%, almost three times the estimated overall hospital admission rate of 5%" |
| Shumica nën 16 këmbë (4,9 m) | Socias et al. (2014) | U konfirmua: "For nonfatal LFIs, nearly 90% were from heights <16 feet (<4.9 m)" (për rastet me lartësi të dokumentuar) |
| Normat me të gjithë punonjësit si bazë | Socias et al. (2014), kufizimet | U konfirmua: "all workers were included in the denominator to calculate rates, which might underestimate the injury burden" |
| 43% e rënieve vdekjeprurëse me shkallë: u hoq | MMWR 63(18): 416 | U konfirmua: "The last part of the sentence should be deleted" |
| 306 punonjës, mediana 34 ditë, 49% e të kontaktuarve, intervista 20–25 min | Lombardi et al. (2011) | U konfirmua: "306 workers with a ladder-fall injury were professionally interviewed over a 27-month period ... median lag time between injury and interview of 34 days"; "49.3% (of 629)"; "lasted approximately 20–25 minutes" |
| Shkallë të mbështetura (N = 123): lëvizi 53,7%, në bazë 40,5%; këmba 21,5%; ekuilibri 7,4%; u thye 5,0% | Lombardi et al. (2011), teksti dhe figura 1 | U konfirmua: "the ladder moved in 53.7% of cases – primarily, at the base or bottom (40.5%)"; "a slip or miss of the foot on a rung (21.5%) and ladder malfunction (broken, collapsed or folded) (5.0%)"; figura 1: "Lost balance 7.4%" |
| Shkallë me dy krahë: lëvizi 33,3%, ekuilibri 27,6% | Lombardi et al. (2011) | U konfirmua: "ladder movement was most frequent and occurred in 33.3% of cases"; "Workers lost their balance more often from this type of ladder (27.6%)" |
| Lëvizja e shkallës në 40% të rënieve | Lombardi et al. (2011), abstrakti | U konfirmua: "Ladder movement was the mechanism in 40% of falls." |
| Gjysma duke punuar nga shkalla | Lombardi et al. (2011), tabela 2 | U konfirmua: "Standing/sitting and working from ladder ... 157 51.31" |
| E thatë, e qëndrueshme, në rrafsh mbi 90% | Lombardi et al. (2011), tabela 1 | U konfirmua: "neither wet nor slippery (92%), the ladder was stable (92.7%) and on a level (93.3%) and hard supporting base (96.7%)" |
| ≥10 këmbë: raporti i shanseve për thyerje 2,92 kundrejt <5 këmbë | Lombardi et al. (2011), tabela 3 | U konfirmua: "≥10 feet 1.073 0.350 0.002 2.923 1.487–5.747" (referenca "<5 feet") |
| Objektivat: hartimi i detyrës dhe vendosja, lidhja e majës | Lombardi et al. (2011), diskutimi | U konfirmua: "(i) task selection and design ... and (ii) work practices particularly involving ladder set-up ... such as anchoring or tying off the top of the ladder" |
| Risk Assessment: grupi mekanik, rënia nga lartësia, STOP, përgjegjës, afat, kontroll | `src/_data/riskAssessment.json` | U konfirmua: "Mechanical hazards"; "falling from height"; "measures in the STOP order (substitution, technical, organisational, personal), each with an owner, a due date and its status; once done, the check of whether it works" |
