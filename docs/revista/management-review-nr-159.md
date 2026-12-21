# Management Review Nr. 159 · Të punosh vetëm: kush e vë re nëse bie

Blloku: Njerëzit. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/159.js`.

Çfarë u lexua dhe si (18 dhjetor 2026):

- **HSE INDG73 (rev4, 2020)**, "Protecting lone workers: How to manage the risks of working alone": PDF-ja nga hse.gov.uk,
  15 faqe. U lexua e gjitha. Pa `via`.
- **DGUV Regel 112-139**, "Einsatz von Personen-Notsignal-Anlagen", botimi i nëntorit 2026 (zëvendëson atë të janarit
  2012): PDF-ja nga publikationen.dguv.de, 32 faqe. U lexuan teksti kryesor (seksionet 1–3.4.13) dhe shtojcat 1 dhe 2;
  shtojca 3 është formular bosh dhe vetëm u shfletua. Pa `via`.
- **Zimmerman et al. (2023)**, "Working Alone and/or in Remote Locations: Opportunities to Prevent the Risk of Fatality
  from Cardiovascular Events in Oil and Gas Extraction Workers", Journal of Occupational and Environmental Medicine
  65(6), 481–487: dorëshkrimi i autorëve te PubMed Central (PMC10239358), me tabelat 1–2 dhe pesë rastet. U lexua i
  gjithi. Pa `via`.
- **Hong et al. (2026)**, "Working alone and depressive mood among Korean employees: a cross-sectional study",
  BMC Psychology 14 (PMC13711885): teksti i plotë me tabelat 1–4. U lexua i gjithi. Pa `via`.
- **Han et al. (2023)**, "Association between lone work and self-rated health status: using the 5th Korean Working
  Conditions Survey", Annals of Occupational and Environmental Medicine 35, e29 (PMC10493374): teksti i plotë me tabelat
  1–3. U lexua i gjithi. Pa `via`.

Nuk u përdor: studimi amerikan për klimën e sigurisë psikosociale te punonjësit e vetmuar dhe jo të vetmuar (J Occup
Environ Med, 2026); në PubMed nuk ka tekst të plotë të hapur. DGUV Information 212-139 ("Notrufmöglichkeiten für allein
arbeitende Personen") nuk u hap dhe nuk citohet; rregulli 112-139 vetëm e përmend. Asnjë emër kompanie: rasti i shoferit
te Zimmerman et al. nuk emërton punëdhënësin.

Nuk përsëritet: klienti agresiv është te Nr. 75, shëndeti mendor dhe dhuna në punë te Nr. 109, lidhja dhe vetmia në punë
te Nr. 104, puna me turne te Nr. 45; puna e natës është te vëllimi 14 i traktatit. Asnjë numër dhe asnjë vëllim nuk
trajton punën e vetmuar si temë (u kontrollua me grep për "lone work", "working alone", "Alleinarbeit" te
`lib/weekly/issues/`, `lib/treatise/volumes/` dhe `lib/weekly/sources.js`; vëllimi 18 përmend "two people working alone"
vetëm për kontrollin me dy palë sy).

Lidhjet: mjeti `/tools/risk-assessment/` (`src/_data/riskAssessment.json`): rreziqet sipas zonës, me gjasat, rëndësinë,
masat sipas radhës STOP, përgjegjësin, datën dhe rishikimin; grupi 11 "Other hazards" përmend "working alone" dhe "DGUV
Rule 112-139 for lone-worker alarms", dhe shembulli ka "Working alone in the charging room on the night shift". Mjeti ka
shkallën e vet 1–5 për gjasat dhe rëndësinë, jo formulën e DGUV; shënimi i faqes 8 e thotë. Eseja: "The decision you make
alone at night" (`deciding-alone-at-night`), për vendimet që merr vetëm natën në recepsion.

Pohime që u ndryshuan gjatë kontrollit: numrat e Zimmerman et al. nuk përputhen brenda artikullit: abstrakti thotë "18
(33%) worked alone" dhe "Thirty-six (66%) ... unwitnessed", rezultatet "20 (36%) were alone" dhe "31 (56%) experienced
unwitnessed cardiac events", tabela 1 "Working Alone ... Yes 20 ... No 27 ... Unknown 28" dhe "Unwitnessed ... Yes 31 ...
No 16 ... Unknown 28". Numri përdor tabelën 1 dhe shënimi i faqes 3 e thotë. "Puna e vetmuar i pengoi të vdekurit të
merrnin ndihmë" u bë "bashkë me largësinë nga spitali", si te burimi. "Disa punë kërkojnë njeri të dytë" u bë "mund të
kërkojnë" ("may need to be present"). "Pajisja duhet të japë alarm kur bie, nuk lëviz, nuk konfirmon" u bë "edhe vetë,
për shembull": rregulli kërkon të paktën një lloj alarmi automatik. "Pesë kolegë" në përputhjen e Hong et al. u bë "pesë
punonjës të tjerë": nuk janë kolegë të të njëjtit vend pune.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Punonjësi i vetmuar: "by themselves without close or direct supervision"; shembujt e punëve | HSE INDG73 | U konfirmua: "A lone worker is 'someone who works by themselves without close or direct supervision'"; "security staff, cleaners, maintenance and repair staff"; "delivery drivers" |
| Rreziqet janë të njëjtat; ndryshon ndihma | HSE INDG73 | U konfirmua: "Lone workers face the same hazards at work as anyone else, but there is a greater risk of these hazards causing harm as they may not have anyone to help or support them if things go wrong." |
| Shpesh është e sigurt | HSE INDG73 | U konfirmua: "It will often be safe to work alone." |
| Pa vlerësim të veçantë, por brenda atij të përgjithshëm | HSE INDG73 | U konfirmua: "There is no legal requirement to conduct a specific, separate risk assessment for lone workers. However, you have a duty to include risks to lone workers in your general risk assessment" |
| Punë ku mund të duhet njeri i dytë | HSE INDG73 | U konfirmua: "at least one other person may need to be present"; "in a confined space, where a supervisor may need to be present, along with someone dedicated to the rescue role"; "near exposed live electricity conductors"; "in diving operations, vehicles carrying explosives or fumigation" |
| Shoqërimi në fillim | HSE INDG73 | U konfirmua: "Lone workers may need to be accompanied at first where they are: new to a job; undergoing training; doing a job that presents specific risks; dealing with new situations." |
| Kufijtë dhe kur kërkohet këshillë | HSE INDG73 | U konfirmua: "You should set the limits to what can and cannot be done while working alone"; "able to recognise when to seek advice from elsewhere" |
| Kontaktet, alarmi, kthimi në shtëpi | HSE INDG73 | U konfirmua: "pre-agreed intervals of regular contact"; "devices designed to raise the alarm in an emergency"; "a robust system to ensure a lone worker has returned to their base or home" |
| Përfshirja; izolimi dhe stresi | HSE INDG73 | U konfirmua: "include lone workers in social events and work or team updates"; "included in any consultation on changes"; "included in any training"; "employees may feel disconnected, isolated or abandoned, which can affect their performance and potentially their stress levels" |
| Dhuna: jo më shumë vetvetiu, por më të pambrojtur | HSE INDG73 | U konfirmua: "Lone working does not automatically imply a higher risk of violence, but it does make workers more vulnerable." |
| Provoni sistemet rregullisht | HSE INDG73 | U konfirmua: "You should regularly test technical solutions and all emergency procedures" |
| Udhëzim, jo ligj | HSE INDG73 | U konfirmua: "Following the guidance is not compulsory ... if you do follow the guidance you will normally be doing enough to comply with the law." |
| Alleinarbeit: jashtë thirrjes dhe shikimit | DGUV 112-139 | U konfirmua: "Alleinarbeiten sind solche, die von einer Person allein außerhalb der Ruf- und Sichtweite zu anderen Personen ausgeführt werden." |
| Shkallët e rrezikut 1–3, 4–6, 7–10 | DGUV 112-139, tabela 1 | U konfirmua: "gering 1–3 ... Die Person bleibt handlungsfähig"; "erhöht 4–6 ... eingeschränkt handlungsfähig"; "kritisch 7–10 ... nicht mehr handlungsfähig" |
| Gjasat 1–10; +1 kur takohen dy faktorë | DGUV 112-139 | U konfirmua: "Tritt bei der allein auszuführenden Tätigkeit mehr als ein Gefährdungsfaktor auf (z. B. elektrische und mechanische Gefährdung), ist die Bewertungsziffer NW um 1 zu erhöhen." |
| Koha deri te ndihma: 0, 1, 2; mbi 15 minuta nuk mjafton | DGUV 112-139, tabela 3 | U konfirmua: "weniger als 5 Minuten 0"; "5 bis < 10 Minuten 1"; "10 bis 15 Minuten 2"; "Beträgt die Zeit bis zum Beginn von Hilfsmaßnahmen mehr als 15 Minuten ... reicht eine Personen-Notsignal-Anlage zur Sicherstellung der Ersten Hilfe nicht aus." |
| R = (GZ + EV) × NW ≤ 30; mbi 30 masa, ose ndalim | DGUV 112-139 | U konfirmua: "R = (GZ + EV) × NW"; "Für ein akzeptables Risiko darf R einen Wert von 30 nicht überschreiten."; "Ist R > 30 und sind keine weiteren Maßnahmen zur Risikominimierung möglich, ist Alleinarbeit nicht zulässig!" |
| I ulët pa mbikëqyrje; i rritur me vizita ose telefonata; kritik + gjasa të larta nuk lejohet | DGUV 112-139 | U konfirmua: "Bei einer geringen Gefährdung ist eine Überwachung ... grundsätzlich nicht erforderlich"; "z. B. durch Kontrollgänge oder Kontrollanrufe"; "nicht höher als mäßig einzustufen ist"; "Bei einer kritischen Gefährdung ist eine ständige Überwachung erforderlich!"; "Alleinarbeit ist nicht zulässig, wenn beim Vorliegen einer kritischen Gefährdung die Wahrscheinlichkeit" eines Notfalls si e lartë (teksti në PDF është në dy shtylla) |
| Formula vlen për mbikëqyrje të vazhdueshme me pajisje | DGUV 112-139 | U konfirmua: "Erfolgt die ständige Überwachung z. B. durch eine Personen-Notsignal-Anlage werden zur abschließenden Beurteilung des Risikos (R) die Bewertungsziffern ... verknüpft" |
| Dëmi me qëllim nuk vlerësohet me formulë | DGUV 112-139 | U konfirmua: "Gefährdungen, die durch vorsätzliche Handlungen verursacht werden, können durch die Formel zur Risikobeurteilung nicht erfasst werden." |
| Shembujt 24, 27, 36 | Redaksia, nga formula | Llogaritje e shënuar: "the editors' example, not a case" |
| Të paktën një alarm automatik | DGUV 112-139 | U konfirmua: "Das PNG muss mit mindestens einer willensunabhängigen Personenalarmart ausgerüstet" |
| ≤ 90 s për rënien dhe mungesën e lëvizjes; ≤ 15 min për alarmin me kohë | DGUV 112-139, tabela 5 | U konfirmua: "Lagealarm ≤ 90 Sekunden"; "Ruhealarm ≤ 90 Sekunden"; "Zeitalarm ≤ 15 Minuten" |
| Kushtet: funksionon në vend, ndihma menjëherë | DGUV 112-139 | U konfirmua: "ihre bestimmungsgemäße Funktionsweise unter betriebsüblichen Umgebungsbedingungen nachgewiesen worden ist"; "Dies kann z. B. durch Funkfeldmessungen erfolgen"; "mehrwöchigen Probebetrieb"; "die notwendigen Rettungsmaßnahmen unverzüglich eingeleitet werden" |
| Alarmi teknik: puna ndalet ose mbikëqyret ndryshe | DGUV 112-139 | U konfirmua: "gefährliche Alleinarbeiten bis zur Beseitigung der Störungen unverzüglich anderweitig überwacht oder eingestellt werden" |
| Alarmet regjistrohen | DGUV 112-139 | U konfirmua: "Die PNEZ ist so ausgerüstet, dass Personen- und Technische Alarme protokolliert werden." |
| Para punës prova; ushtrim, udhëzim, inspektim çdo vit | DGUV 112-139 | U konfirmua: "vor Arbeitsaufnahme durch Funktionstest und Inaugenscheinnahme"; "Werden am PNG Mängel festgestellt, ist das Gerät unverzüglich auszutauschen"; "mindestens jedoch einmal jährlich ... unterwiesen"; "mindestens einmal jährlich, sollte bei einer Alarmübung die Wirksamkeit aller geplanten betrieblichen Hilfsmaßnahmen geprüft werden"; "(mindestens jährlich) ... prüfen zu lassen" |
| Rasti i shoferit: vetëm, nata e parë, pa matësin e gazit | Zimmerman 2023, rasti 4 | U konfirmua: "a male truck driver in his mid-40's who was pumping water brine using a self-contained apparatus alone at a site. He had completed the task and secured the hoses to his tanker. He was later found unresponsive on the well pad next to his truck. This was his first nightshift working alone for the company."; "was not wearing his H2S gas monitor as required"; "the cause of death was arteriosclerotic heart disease" |
| 75 ngjarje; 20 vetëm, 27 jo, 28 të panjohura; 31 pa dëshmitar, 16 të para | Zimmerman 2023, tabela 1 | U konfirmua: "Working Alone at Time of Cardiac Event ... Yes 20 ... No 27 ... Unknown 28"; "Unwitnessed Cardiac Event ... Yes 31 ... No 16 ... Unknown 28"; periudha "2014-2019" |
| Përkufizimi "unwitnessed" | Zimmerman 2023, metodat | U konfirmua: "A cardiac event in which another worker was present on the job site but did not observe the event was defined by FOG as unwitnessed." |
| Rrezik i nënvlerësuar; bashkë me largësinë pengoi ndihmën | Zimmerman 2023, diskutimi dhe kufizimet | U konfirmua: "underrecognized hazards (e.g., working alone)"; "Lone work, along with the distance required to obtain definitive care, prevented all but a few of the decedents from obtaining medical attention in a timely manner." |
| Kolegët u përpoqën; defibrilatori kërkon dikë | Zimmerman 2023, diskutimi | U konfirmua: "Attempts at bystander CPR and emergency response from those individuals who were first on-scene were encouraging"; "AEDs require a bystander to be present and, therefore, are not likely to increase cardiac event survival among lone workers." |
| Anketa koreane 2023: 839 nga 30.150; 837 të analizuar; përputhja 1:5 sipas gjinisë, moshës, profesionit | Hong 2026, metodat | U konfirmua: "leaving 30,150 employees eligible"; "839 were identified as working alone"; "comprised 837 employees"; "based on gender, age, and occupation"; "4,185 employees were selected"; anketa "from July to November 2023" |
| Pyetja: sa njerëz punojnë në vend; "1 (alone)" | Hong 2026, metodat | U konfirmua: "How many people in total work at your workplace"; "Participants who selected “1 (alone)” were classified as belonging to the working-alone group." |
| WHO-5 nën 50 = humor depresiv | Hong 2026, metodat | U konfirmua: "A score of < 50 indicated depressive mood" |
| 41,8% kundrejt 28,2% | Hong 2026, rezultatet | U konfirmua: "(41.8% vs. 28.2%; p < 0.01)" |
| OR 1,65 (1,10–2,49) pas rregullimit | Hong 2026, rezultatet | U konfirmua: "(OR = 1.65, 95% CI: 1.10–2.49)"; modeli 2 përfshin të ardhurat, shëndetin, orët e gjata, mbështetjen e eprorit etj. |
| Studim në një moment; shkakësia mund të jetë e kundërt | Hong 2026, kufizimet | U konfirmua: "the temporal relationship between the exposure and the outcome could not be established"; "individuals with depressive tendencies may be more likely to work alone" |
| Anketa e 5-të, përkufizimi: asnjë tjetër me të njëjtin titull | Han 2023, metodat | U konfirmua: "Participants who responded with “Nobody else has the same job title” were considered long workers" (sic, gabim shtypi në burim); "it reflects data from 2017" |
| 18,1% të vetmuar; shëndet i dobët 8,24% kundrejt 3,74% | Han 2023, tabela 1 | U konfirmua: "8,014 | 18.1"; "Poor | 2,015 | 4.55 | 1,355 | 3.74 | 660 | 8.24" |
| Risk Assessment: grupi 11, puna e vetmuar, DGUV 112-139, shembulli i dhomës së karikimit | `src/_data/riskAssessment.json` | U konfirmua: "no": 11, "Other hazards", "working alone"; "Germany: DGUV Rule 112-139 for lone-worker alarms"; "Working alone in the charging room on the night shift" |
| Kutitë e leximit dhe karta | Redaksia | Interpretim i shënuar: `reading: true` dhe "the editors' proposal ... it has not been tested" |
