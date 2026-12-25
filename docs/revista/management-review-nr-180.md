# Management Review Nr. 180 · Bateritë që digjen: litium-jon në punë

Blloku: Operacionet. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/180.js`.

Çfarë u lexua dhe si (22 dhjetor 2026):

- **DGUV Information 205-041**, "Brandschutz beim Umgang mit Lithium-Ionen-Batterien" (shkurt 2024): PDF-ja nga
  publikationen.dguv.de, kapitujt 1–6 të lexuar të plotë; lista e literaturës (kapitulli 7) vetëm u shfletua. Pa `via`.
- **OPSS, "Fires in e-bikes and e-scooters – 2025"** (GOV.UK, botuar në 2026): faqja e plotë me tabelat 1–4. Pa `via`.
- **NIST Technical Note 2365** (Gilbert et al., mars 2026), "Understanding the Risk of Lithium-Ion Battery Fires": PDF-ja, teksti
  i plotë me tabelat. Pa `via`.
- **Oregon State Fire Marshal**, raporti 2020–2025 (shtator 2026): gjithë teksti i PDF-së. Figurat dhe tabela 1 janë imazhe dhe
  nuk u përdorën. Pa `via`.
- **Larsson et al. (2017)**, "Toxic fluoride gas emissions from lithium-ion battery fires", Scientific Reports 7, 10018: teksti i plotë
  nga PubMed Central (PMC5577247), bashkë me korrigjimin e autorëve të vitit 2018 (PMC5864737). Pa `via`.

Çfarë nuk u përdor dhe pse: DGUV FBFHB-018 (2020) u lexua i plotë, por 205-041 është më i ri dhe thotë të njëjtat gjëra;
Rregullorja (BE) 2023/1542 u hap, por u lexua vetëm në disa nene, ndaj nuk citohet; faqja e HSE-së dhe PDF-ja e Fire and Rescue NSW
nuk u hapën; DGUV FBHM-123 është për prodhimin e baterive të tensionit të lartë. Nga NIST nuk u përdorën rritja 10% në vit dhe raporti i
viktimave 1,85, sepse autorët thonë se ky i fundit "probably not as robust".

Kufiri i temës: vetëm karikim, ruajtje dhe heqje e sigurt. Numri nuk përshkruan si shkaktohet qëllimisht një defekt; shkaqet
jepen vetëm si gjëra për t'u shmangur, siç i rendit DGUV.

Nuk përsëritet: evakuimi është te Nr. 160, FMEA dhe matrica e rrezikut te Nr. 28. Asnjë numër 1–170 dhe asnjë vëllim i traktatit
nuk trajton bateritë.

Lidhjet: mjeti `/tools/risk-assessment/` (`src/_data/riskAssessment.json`): grupi 5 "Fire and explosion hazards" me shembujt
"Lithium-ion batteries in parcels and in scanners" dhe "Charging e-bikes and e-vans indoors"; gjasat × rëndësia, masat sipas radhës
STOP, me përgjegjës, afat dhe kontroll; "it is not legal advice". Nuk ka ese të autorit për temën.

Pohime që u ndryshuan gjatë kontrollit: "shumica e zjarreve ndodhin gjatë karikimit" u hodh poshtë: te OPSS janë 32% në karikim, 34%
jo, 33% të panjohura; shënimi thotë se kjo nuk tregon që karikimi është i sigurt, sepse orët e karikimit nuk dihen. "2.063 zjarre
litium-jon" u bë "2.063 zjarre baterish", sepse NIST aty numëron çdo bateri. Te Oregoni u përdorën numrat (63 nga 649) dhe jo
përqindjet, sepse disa përqindje të raportit nuk dalin me numrat e vet. Vlera AEGL-3 te Larsson është korrigjuar në 2018 dhe nuk përdoret.
"Largohuni dhe mos e shuani" është përfundim i redaksisë, i shënuar si i tillë: DGUV thotë vetëm se shuarja me fikëse është
"äußerst kritisch" për vetë punonjësit, dhe përmend ujin si mjet ftohës.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Të përdorura siç duhet janë të sigurta; shkaku i zakonshëm është trajtimi i gabuar | DGUV 205-041, 4 | U konfirmua: "Bei bestimmungsgemäßer Verwendung sind LIB sicher."; "Ursache für einen Brand ist in der Regel unsachgemäße Handhabung dieser Batterien." |
| Lënda djegëse, oksigjeni dhe ndezja brenda qelizës | DGUV 205-041, 6.1 | U konfirmua: "Bei einer LIB sind diese drei notwendigen Voraussetzungen in einer Zelle vorhanden."; "chemisch gebunden im Kathoden-Material" |
| Shpërbërja nga rreth 80 °C; nga qeliza në qelizë | DGUV 205-041, 6.1 | U konfirmua: "Ab einer Temperatur von ca. 80 °C beginnt die innere Zersetzung einer Lithium-Ionen-Zelle"; "breitet sich der Brand von Zelle zu Zelle aus" |
| Deri në 1.400 °C, zjarr i shpejtë | DGUV 205-041, 6.1 dhe 6.2 | U konfirmua: "es entstehen Temperaturen bis 1400 °C"; "Es kommt zu einem schnellen Brandverlauf." |
| Shkaqet: goditje, rënie, nxehtësi, diell, mbikarikim, karikues i gabuar, metal mbi kontakte, karikim pas shkarkimit të thellë | DGUV 205-041, 2, 4.1–4.3 | U konfirmua: figura 8 ("Crash", "falsches Ladegerät", "lange nicht geladen", "Sonneneinstrahlung"); "Es kann beim anschließenden Wiederaufladen zu internen Kurzschlüssen kommen."; "Büroklammern, Münzen, Schlüssel, Schrauben, Ringe" |
| Koha e reagimit: minuta, orë, ditë, javë | DGUV 205-041, figura 8 | U konfirmua: "mögliche Reaktionszeit LIB → Minuten, Stunden, Tage, Wochen …" |
| 267 zjarre në 2025, 214 nga Londra | OPSS 2026 | U konfirmua: "OPSS received information on 267 fires involving e-bikes or e-scooters that occurred in 2025. The majority of these reports (214) were from London Fire Brigade." |
| 235 me bateri ose gjenerator si burim ndezjeje | OPSS 2026 | U konfirmua: "88% (235 incidents) … were recorded with batteries or generators as the source of ignition" |
| 32% në karikim, 34% jo, 33% e panjohur (86, 92, 89) | OPSS 2026 | U konfirmua: "32% (86 incidents) were confirmed to have occurred while the product was on charge, and 34% (92 incidents) were not charging at the time of fire. The remaining 33% (89 incidents) had an unknown charging status." |
| 2 të vdekur, 98 të lënduar | OPSS 2026 | U konfirmua: "a total of 2 fatalities. 47 fires involved non-fatal casualties (98 casualties in total)" |
| 16 në mjedise tregtare | OPSS 2026 | U konfirmua: tabela 2, "Commercial premises: 16" |
| 82 nga 217 biçikleta elektrike të përshtatura | OPSS 2026 | U konfirmua: "217 e-bike fires, with 38% (82) reported as converted e-bikes" |
| Të dhëna vullnetare, jo për gjithë vendin | OPSS 2026 | U konfirmua: "the data cannot be used to estimate incidents at a national level" |
| 2.063 zjarre baterish në ndërtesa, 2011–2023 | NIST TN 2365 | U konfirmua: "Out of some 2.66 million reported structure fires from 2011 to 2023, NFIRS identified 2063 battery fires." |
| Vlerësimi 198.000 (84.000–465.000) zjarre litium-jon | NIST TN 2365 | U konfirmua: "population of LIB battery fires of approximately 198 000 (95 % confidence interval: 84 000 – 465 000) for the period from 2011 to 2023" |
| 63 nga 649 në kamionë ose impiante mbeturinash e riciklimi | Oregon 2026 | U konfirmua: "The OSFM Center identified 649 incidents"; "Nearly 10% of incidents (63 fires) occurred in garbage or recycling trucks or facilities"; "typically caused by improperly discarded batteries or electronics" |
| Bateria dhe karikuesi i prodhuesit | DGUV 205-041, 4.3 dhe 4.4 | U konfirmua: "nur die von dem Hersteller empfohlenen LIB"; "Zum Laden nur vom Hersteller empfohlene Ladegeräte verwenden!" |
| Bazë që nuk digjet, thatë, pa lëndë djegëse, jo nën 0 °C, me mbikëqyrje ose detektor ose dhomë të ndarë | DGUV 205-041, 4.4 | U konfirmua: "auf nichtbrennbarer Unterlage in trockenem und staubfreiem Bereich laden"; "sollten nicht unter 0 °C betragen"; "möglichst unter Aufsicht"; "Brandmelder in Verbindung mit einer Brandmeldeanlage oder das Laden in einem brandschutztechnisch abgetrennten Raum" |
| Karikuesi të mos mbulohet, të kontrollohet | DGUV 205-041, 4.4 | U konfirmua: "das Gerät aber nicht abdecken"; "Ladegeräte regelmäßig auf einwandfreien Zustand überprüfen" |
| Ruajtja: 40–60%, freskët, pa ngricë, thatë | DGUV 205-041, 6.5 | U konfirmua: "wenn der Ladezustand im Bereich von 40 und 60 % liegt, sie kühl (0 – 45°C), aber frostfrei sowie unbedingt trocken gelagert werden" |
| 2,5 m nga mallrat e tjera ose zonë e ndarë; siguruesi | DGUV 205-041, 6.5 | U konfirmua: "sollte ein Freistreifen von 2,5m zu anderen Gütern eingehalten werden oder die LIB in einem brandschutztechnisch abgetrennten Bereich"; "Der zuständige Sachversicherer sollte ebenfalls kontaktiert" (për sasi të mëdha) |
| Shenjat e dëmtimit | DGUV 205-041, 4.3 | U konfirmua: "Verformungen, Wölbungen, Verfärbungen, Geruchsentwicklung, auslaufender Flüssigkeit oder Erwärmung" |
| Bateria e dëmtuar: menjëherë te vendi i sigurt | DGUV 205-041, 2 dhe 4.3 | U konfirmua: "Sofort an einen sicheren Ort bringen und der Entsorgung zuführen."; "Der sichere Ort (Quarantäne-Bereich) …, an dem keine Ausbreitung des Brandes und Schädigungen der Umgebung möglich ist" |
| Polet të izoluara; jo në mbeturina; kutia jo në rrugë evakuimi | DGUV 205-041, 6.6 | U konfirmua: "gehören nicht in den Hausmüll"; "sind die Pole abzukleben, mit Polkappen zu sichern"; "Die Sammelgefäße dürfen nicht in Fluchtwegen und in der Nähe von brennbaren Materialien aufgestellt werden." |
| Sasi më të mëdha: rrezik i shtuar zjarri sipas ASR A2.2 | DGUV 205-041, 6.5 | U konfirmua: "gelten diese Bereiche als Arbeitsstätten mit erhöhter Brandgefährdung im Sinne der … ASR A2.2" |
| Shuarja me fikëse "äußerst kritisch"; uji sepse ftoh | DGUV 205-041, 6.3 | U konfirmua: "im Hinblick auf den Personenschutz von Beschäftigten (inklusive Brandschutzhelfern) … als äußerst kritisch anzusehen"; "nur Löschmittel mit einem hohen Kühleffekt, d. h. Wasser" |
| Shtatë lloje, 39 prova me djegës gazi | Larsson 2017 | U konfirmua: "Seven types of Li-ion batteries were exposed to an external propane fire."; "In total 39 fire tests were conducted" |
| Rreth dhjetë herë ndryshim mes llojeve | Larsson 2017 | U konfirmua: "is approximately 10 times higher for the cell with the highest values compared to the cells with the lowest values" |
| HF: A 15–25, B 150–198, C 43–160, D 12–24; E 52, F 55, G 15 mg/Wh | Larsson 2017 | U konfirmua: tabela 2, kolona "Normalized total HF detected with FTIR (mg/Wh)"; numri i provave nga tabela 4 (A 17, B 8, C 9, D 2, E–G nga 1) |
| HF bëhet acid me lagështinë, toksik | Larsson 2017; DGUV 6.1 | U konfirmua: "The toxicity of HF and the derivate hydrofluoric acid is well known"; "Fluorwasserstoff (HF, Flusssäure)" |
| 2–20 kg për 100 kWh, e nxjerrë nga autorët | Larsson 2017 | U konfirmua: "If extrapolated for large battery packs the amounts would be 2–20 kg for a 100 kWh battery system, e.g. an electric vehicle" |
| Rrezik më i madh në mjedise të mbyllura | Larsson 2017 | U konfirmua: "a severe risk and an even greater risk in confined or semi-confined spaces" |
| Mjegulla e ujit: më shpejt, jo më shumë | Larsson 2017 | U konfirmua: "Using water mist resulted in a temporarily increased production rate of HF but the application of water mist had no significant effect on the total amount of released HF." |
| Korrigjimi i 2018 | Larsson et al. 2018 | U konfirmua: ndryshon vetëm AEGL-3 nga 0,0139 në 0,139 g/m³; nuk përdoret në numër |
| Gjashtë çastet, pesë numërimet, formulari, shembulli e hënë–e enjte, "të gjithë jashtë, zjarrfikësit" | Redaksia | Shënuar si propozim ose përfundim i redaksisë, i paprovuar; kutitë "leximi ynë" janë interpretim |
