# Management Review Nr. 160 · Evakuimi: sa zgjat vërtet largimi

Blloku: Operacionet. Numri i fundit i serisë së katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/160.js`.

Çfarë u lexua dhe si (18 dhjetor 2026):

- **Proulx, Kaufman & Pineau (1996)**, "Evacuation time and movement in office buildings", National Research Council
  Canada, Internal Report IRC-IR-711: PDF-ja nga NRC Publications Archive. U lexua i gjithë teksti i dy ushtrimeve
  (London dhe Ottawa, Ontario); tabelat e shtojcës, të skanuara si figura, vetëm u panë. Pa `via`.
- **Proulx, Pineau & Kaufman (1996)**, "Differences in the evacuation behaviour of office and apartment building
  occupants", Proceedings of the Human Factors and Ergonomics Society Annual Meeting 40(16), 825–829: versioni në NRC
  Publications Archive, me tabelën 1. U lexua i gjithi. Pa `via`.
- **NIST NCSTAR 1-7 (2005)**, "Occupant Behavior, Egress, and Emergency Communications", Averill et al.: PDF-ja nga
  nvlpubs.nist.gov, rreth 300 faqe. U lexuan përmbledhja ekzekutive, kapitulli 4 (anketa dhe ushtrimet e zjarrit),
  kapitulli 6 (reagimi në WTC 1, tabelat 6-2 dhe 6-3) dhe kapitulli 11 (gjetjet). Pjesa tjetër (WTC 2, modelet e
  simulimit, komunikimi i urgjencës) nuk u lexua dhe nuk përdoret. Pa `via`.
- **ASR A2.3**, "Technische Regeln für Arbeitsstätten: Fluchtwege und Notausgänge", botimi i marsit 2022, ndryshuar së
  fundi GMBl 2024 f. 913: PDF-ja nga baua.de. U lexuan seksionet 1–5, 10 dhe 11; seksionet 6–9 (dalje dytësore, dyer,
  shenja, ndriçim sigurie) vetëm u shfletuan dhe nuk përdoren. Pa `via`.

Nuk u përdor: simulimet e evakuimit të NIST (kapitulli 10) dhe të dhënat e WTC 2, sepse numri flet për vonesën para nisjes
dhe mjafton një kullë; numri i viktimave nuk jepet. Asnjë emër kompanie dhe asnjë rast i shpikur. Ngjarja e 11 shtatorit
përdoret vetëm për atë që bënë të mbijetuarit para se të nisnin, siç e mati NIST.

Nuk përsëritet: asnjë numër dhe asnjë vëllim nuk e ka evakuimin si temë (u kontrollua me grep për "evacuat", "drill",
"Räumung", "Evakuierung" te `lib/weekly/issues/` dhe `lib/treatise/volumes/`). Vëllimi 19 i traktatit përmend ushtrimin e
zjarrit në hotel, ndërsa lëndimi i vitit erdhi nga një pellg; Nr. 63 përmend një detyrë evakuimi me 102 menaxherë
emergjence për mënyrën si tregohet një rrezik i shmangur; Nr. 90 është për dorëzimin e turnit. Shënimi i faqes 6 i tregon
të dyja të parat.

Lidhjet: mjeti `/tools/gemba-walk/` (`src/_data/gembaWalk.json`, `src/js/gemba-walk.js`): kontrolle me nivele (drejtuesi i
ekipit, menaxheri i zonës, drejtuesi i vendit), përgjigje po, jo, n.a., gjetjet bëhen veprime me përgjegjës; shablloni
"Hotel" ka për menaxherin e zonës pyetjen javore "Fire exits and escape routes are free and the signs are lit." me
standardin "Fire safety round, every week."; ekipi mund të ruajë pyetjet e veta për çdo nivel (deri në 30). Mjeti nuk mat
kohën e ushtrimit dhe nuk numëron njerëz; shënimi i faqes 8 e thotë. Nuk ka ese për evakuimin, ndaj faqja nuk ka `more`.

Pohime që u ndryshuan gjatë kontrollit: "17% nuk morën pjesë në ushtrim, 17% nuk e mbanin mend" u hoq; përmbledhja e NIST
thotë "Eighteen percent" për të dyja, ndërsa numri përdor vetëm "Two-thirds". "Shenjat si tymi ose dridhja e ndërtesës" u bë
"tymi, dëmtimet ose zjarri", si te burimi ("smoke, damage, fire, etc"). "Përgjegjësit e katit nisën shpesh të parët" u bë
"ata që nisën menjëherë ishin kryesisht përgjegjësit", si te burimi ("usually it was the fire wardens"). "Në zyra askujt
nuk iu tha" u kontrollua: fjalia është te metodat e përbashkëta të dy ushtrimeve. Temperatura (19 °C në London) nuk
përdoret; mjafton "moti më i ftohtë" i Otavës.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Dy madhësi: koha e nevojshme dhe koha në dispozicion | NIST NCSTAR 1-7, hyrja | U konfirmua: "Success in evacuating a building in an emergency can be characterized by two quantities: the time people needed to evacuate and the time available for them to do so." |
| Mediana e pritjes: 3 minuta deri në katin 76, 5 minuta pranë goditjes | NIST NCSTAR 1-7, përmbledhja | U konfirmua: "In WTC 1, the median time to initiate evacuation was 3 minutes for occupants from the ground floor to floor 76, and 5 minutes for occupants near the impact region" |
| Rreth 48 sekonda për kat në shkallë | NIST NCSTAR 1-7, kapitulli 11 | U konfirmua: "In WTC 1, the average surviving occupant spent approximately 48 seconds per floor in the stairwell. That does not include any time prior to entering the stairwell, which was often substantial." |
| 803 intervista me telefon | NIST NCSTAR 1-7, përmbledhja | U konfirmua: "including 803 telephone interviews, 225 face-to-face interviews, and 5 focus groups" |
| Veprimet para daljes, WTC 1, n = 440: 70, 46, 30, 23, 16% | NIST NCSTAR 1-7, tabela 6-2 | U konfirmua: "Activities Before Evacuation Percent Reporting the Activity (n=440) Talked to others 70% Gathered personal items 46 % Helped others 30 % Searched for others 23 % Talked on telephone 16 %" |
| 28% kërkuan informacion; 43% e tyre nuk e gjetën | NIST NCSTAR 1-7, kapitulli 6 | U konfirmua: "28 percent reported seeking such information"; "For those who sought additional information, 43 percent were unable to find the infomiation [sic] they were seeking." |
| Shenjat çojnë te kërkimi i informacionit dhe te vonesa | NIST NCSTAR 1-7, përmbledhja dhe kapitulli 6 | U konfirmua: "The factors that best predicted evacuation initiation delay in WTC 1 were (1) which floor ... (2) whether occupants encountered environmental cues, and (3) seeking additional information (or milling)"; "environmental cue (smoke, damage, fire, etc)"; "the act of seeking additional information, that is, 'milling' about to make sense out of the situation, led people to take actions to pr[epare]" |
| Rreth 87% dolën; mbi 99% poshtë goditjes | NIST NCSTAR 1-7, kapitulli 11 | U konfirmua: "Approximately 87 percent of WTC occupants, and over 99 percent of those below the floors of impact, were able to successfully evacuate." |
| Dy të tretat në të paktën një ushtrim në 12 muaj | NIST NCSTAR 1-7, përmbledhja | U konfirmua: "Two- thirds of the occupants had participated in at least one fire drill during the 12 months immediately prior to September 11 2001" |
| 93% u njohën me shkallët; 82% e tyre nuk hynë | NIST NCSTAR 1-7, kapitulli 4 | U konfirmua: "93 percent (n=490) indicated that they had been instructed about the location of the nearest stairwell. However, of the respondents who reported being shown a stairwell, 82 percent (n=432) did not enter or use the stairwell during the fire drill." |
| 51% nuk kishin përdorur kurrë shkallët | NIST NCSTAR 1-7, kapitulli 4 | U konfirmua: "more than half (51 percent (n=415)) of the occupants had never used a stairwell in WTC 1 or WTC 2 prior to September 11" |
| Ligji i qytetit i 1973 | NIST NCSTAR 1-7, kapitulli 4 | U konfirmua: "Local Law 5, adopted in 1973, prohibits occupants from being required by building management or employers to enter or use a stairwell during a fire drill" |
| Nëntë ndërtesa: 2 zyra, 4 pallate të mesme, 3 të larta; 1993–1995 | Proulx, Pineau & Kaufman 1996, tabela 1 dhe teksti | U konfirmua: rreshtat "Midrise 1 ... 4", "Highrise A", "B", i treti, "Office London", "Ottawa"; "Two other series of evacuation studies were conducted in 1993-1995"; zyrat "in early Fall of 1995" |
| Nisja dhe dalja: London 0:36 / 1:47; Ottawa 1:03 / 2:40; pallati i mesëm 1 2:30 / 3:05; i larti i tretë 5:19 / 6:14; pallati i mesëm 3 9:42 / 10:57 | Proulx, Pineau & Kaufman 1996, tabela 1 | U konfirmua: "Midrise 1 2:30 3:05 1:05"; "3 9:42 10:57 1:15"; "Building 5:19 6:14 1:19"; "Office London 0:36 1:47 1:09"; "Ottawa 1:03 2:40 1:44". Emrat A, B, C janë të redaksisë; Highrise A u la jashtë: "stopped prematurely at 5:18 min" |
| Nga 0:36 deri në 9:42 | Proulx, Pineau & Kaufman 1996 | U konfirmua: "The average Time to Start varied tremendously between buildings, with values ranging from 0:36 min to 9:42 min." |
| Lëvizja: rreth një deri në dy minuta | Proulx, Pineau & Kaufman 1996, tabela 1 | U konfirmua: kolona "Time to Move" nga 1:05 deri në 1:46 |
| 17–25% thanë se alarmi nuk dëgjohej mjaftueshëm | Proulx, Pineau & Kaufman 1996 | U konfirmua: "in three of the four buildings, between 17% and 25% of occupants reported that the alarm was not loud enough" |
| Otava: pallto në mot më të ftohtë, zyra të mbyllura | Proulx, Pineau & Kaufman 1996; Proulx, Kaufman & Pineau 1996 | U konfirmua: "the cooler weather during the Ottawa evacuation caused people to get their coats prior to starting their evacuation and because Ottawa occupants worked primarily in private closed offices while London occupants were in open concept offices and thus immediately observed co-workers starting to evacuate" |
| Askujt nuk iu tha se ishte ushtrim | Proulx, Kaufman & Pineau 1996, metodat | U konfirmua: "The occupants were not made aware of the fact that it was an evacuation drill rather than a real emergency." |
| 21,2% dhe 23,2% menduan zjarr të vërtetë; gati dy herë më shpesh ruanin dosjet | Proulx, Kaufman & Pineau 1996 | U konfirmua: "21.2% of building occupants thought that the fire alarm indicated that a real fire emergency was in progress"; "23.2% of building occupants thought..."; "the people who felt the alarm was real were almost twice as likely to save files and turn off computers" |
| Askush nga zyrat nuk mori ashensorin | Proulx, Kaufman & Pineau 1996; Proulx, Pineau & Kaufman 1996 | U konfirmua: "none of the occupants tried to use the elevators to evacuate"; "While many apartment residents tried to evacuate by the elevators, none of the office occupants did so." |
| 54% në shkallën anësore duhej të merrnin atë të përparme | Proulx, Kaufman & Pineau 1996, London | U konfirmua: "54% of those who exited by the Side Staircase should have exited by the front" |
| Otava: vetëm 18,3% nga një shkallë që nuk e përdorin kurrë | Proulx, Kaufman & Pineau 1996, Ottawa | U konfirmua: "Only 18.3% of respondents stated that they evacuated using a staircase that they never use." |
| Ata që nisën menjëherë: përgjegjësit me helmeta | Proulx, Kaufman & Pineau 1996, London | U konfirmua: "Some individuals were observed to start immediately upon hearing the alarm; usually it was the fire wardens who were at their desks and immediately grabbed their helmets and began their duties." |
| Vonesat: pritja për kolegët, kthimi për pallto | Proulx, Kaufman & Pineau 1996 | U konfirmua: "The most common delay was a result of people waiting for co-workers prior to evacuating"; "The most common delay was a result of people returning to their offices to gather coats and valuables." |
| Ushtrime në intervale të rregullta kur kërkohet plan; pesë pikat | ASR A2.3, 11 (2) | U konfirmua: "Ist für eine Arbeitsstätte die Erstellung eines Flucht- und Rettungsplanes erforderlich, sind in regelmäßigen Abständen Evakuierungsübungen durchzuführen. Anhand der Übungen soll mindestens überprüft werden, ob: 1. die Alarmierung zu jeder Zeit unverzüglich ausgelöst werden kann, 2. die Alarmierung die anwesenden Personen erreicht, 3. sich die anwesenden Personen, über die Bedeutung der jeweiligen Alarmierung im Klaren sind und danach handeln, 4. die Fluchtwege schnell und sicher benutzt werden können und 5. die zu evakuierenden Bereiche frei von Personen sind." |
| Çdo 2 deri në 5 vjet | ASR A2.3, 11 (2), shënimi 1 | U konfirmua: "In der Praxis hat sich bewährt, die Evakuierungsübungen in Abständen von 2 bis 5 Jahren zu wiederholen." |
| Udhëzim të paktën çdo vit, me planin dhe ecje; edhe për ata me detyra | ASR A2.3, 11 (1) dhe (3) | U konfirmua: "Die Unterweisung muss mindestens jährlich erfolgen. Ein nach Abschnitt 10 Absatz 1 notwendiger Flucht- und Rettungsplan ist in die Unterweisung einzubeziehen. Die Unterweisung soll durch eine Begehung der Fluchtwege unterstützt werden."; "Diejenigen Beschäftigten, die Aufgaben im Zusammenhang mit der Evakuierung übernehmen, hat der Arbeitgeber betriebsspezifisch zu unterweisen. Die Unterweisung muss mindestens jährlich erfolgen." |
| Rruga kryesore deri në 35 m me rrezik normal zjarri | ASR A2.3, 5 | U konfirmua: "für Räume ohne oder mit normaler Brandgefährdung ... bis zu 35 m" |
| Ashensorët nuk janë pjesë e rrugës së daljes | ASR A2.3, 4 (6) | U konfirmua: "Aufzüge sind als Teil des Fluchtweges unzulässig, es sei denn, der Aufzug ist zum Zweck der Flucht und Rettung ... zulässig und geeignet." |
| Gemba Walk: pyetja javore e hotelit, pyetjet e veta | `src/_data/gembaWalk.json`, `src/js/gemba-walk.js` | U konfirmua: "Fire exits and escape routes are free and the signs are lit." te "area-manager" i shabllonit "Hotel"; "The team's own LPA questions", `.slice(0, 30)` për çdo nivel |
| Modeli me pesë hapa, emrat A, B, C, regjistri | Redaksia | Interpretim i shënuar: "the editors' model ... It has not been tested", "the editors' labels", "the editors' proposal ... it has not been tested"; kutia `reading: true` |
