# Management Review Nr. 165 · Të ftohtit në punë: dhomat frigoriferike dhe puna jashtë

Blloku: Operacionet. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/165.js`.

Çfarë u lexua dhe si (21 dhjetor 2026):

- **Mäkinen & Hassi (2009)**, "Health Problems in Cold Work", Industrial Health 47(3), 207–220: PDF-ja e botuesit nga
  J-STAGE, e lexuar e plotë. Është rishikim i literaturës; shifrat që merren prej tij (gjasat për dhimbje shpine, kostoja e
  veshjes, kufijtë e kontaktit me metalin, pragu −12 °C) janë nga studimet që ai citon, ashtu siç i raporton. Pa `via`.
- **Farbu et al. (2019)**, BMJ Open 9(11), e031248, studim ndërprerës nga Tromsø 6 (2007–2008): teksti i plotë nga PubMed
  Central (PMC6858151, përmes NCBI efetch, sepse faqja jepte recaptcha), me tabelat 1–3 dhe figurën 2. Pa `via`.
- **Farbu et al. (2021)**, International Archives of Occupational and Environmental Health 94, 611–619, ndjekje
  Tromsø 6 → Tromsø 7 (2015–2016): teksti i plotë nga PubMed Central (PMC8068634), me tabelat 1–3. Pa `via`.
- **DGUV, "FAQ zu Kältearbeit"** (Sachgebiet Klima am Arbeitsplatz): faqja e plotë nga dguv.de. Faqja nuk ka datë; si vit
  u shënua 2026, viti i leximit. Pa `via`.
- **ASR A3.5 "Raumtemperatur"** (2010, ndryshuar 2022): faqja dhe PDF-ja e BAuA-s kthyen 403; teksti i konsoliduar u lexua
  i plotë (pikat 1–5, tabelat 1–5) në kopjen e BGN Branchenwissen, si te Nr. 84. Ruan id-në ekzistuese `heat-asr-a35`;
  nuk ka hyrje të re. Nr. 84 përdori vetëm pikat për nxehtësinë (4.2(3), 4.4, tabelat 4–5); këtu përdoren 2(3), 4.1(6),
  4.2(1), 4.2(2), 4.2(4) dhe tabela 1.

Çfarë nuk u përdor dhe pse: ArbMedVV (serveri i gesetze-im-internet.de nuk u përgjigj; Pflichtvorsorge në −25 °C jepet sipas
DGUV-së); DIN 33403-5, ISO 11079 dhe ISO 15743 (standarde të mbyllura; përmenden vetëm siç i përshkruajnë DGUV dhe Mäkinen &
Hassi); DGUV Information 215-540 (u shkarkua, por nuk shtonte gjë që nuk e kishin burimet e tjera); tri PDF të tjera të DGUV-së
që dolën në kërkim nuk ishin për temën.

Nuk përsëritet: nxehtësia në punë është te Nr. 84 (i njëjti ASR, por vetëm pjesa për nxehtësinë); zinxhiri i ftohtë i mallrave
te Nr. 120; gishtat e bardhë nga dridhjet te Nr. 140. Vëllimet e traktatit nuk e trajtojnë të ftohtin si rrezik pune. Ky numër
nuk merr asnjë shifër prej tyre.

Lidhjet: mjeti `/tools/risk-assessment/` (`src/_data/riskAssessment.json`): grupi 6 "Thermal hazards" me faktorin "Hot or cold
media and surfaces" dhe shembullin "Frozen goods and cold-store surfaces"; grupi 8 "Working environment" me "Climate (heat,
cold, draughts)", referencën "Germany: ArbStättV and the ASR (A3.4 lighting, A3.5 room temperature)" dhe shembullin "Cold and draughts at open dock doors". Masat sipas
radhës STOP, me përgjegjës, afat, status dhe kontroll; "it is not legal advice". Mjeti nuk mat temperaturë; shënimi i faqes 8
e thotë. Nuk ka ese të autorit për temën.

Pohime që u ndryshuan gjatë kontrollit: "punonjësit në −20 °C kishin pesë herë më shumë gjasa" u bë "gati pesë herë gjasat
(odds) për të raportuar dhimbje shpine gjatë punës" (OR 4,8). Rritja e presionit 7–26 mmHg u shënua "në eksperimente", siç e
thotë burimi. Pragu −12 °C me erë mbi 4,5 m/s: u hoq "në SHBA", sepse burimi jep vetëm 657 kërkesa dëmshpërblimi pa e
përsëritur vendin në fjalinë që u lexua. Për ndjekjen 2021: "nuk ndryshoi gjë" për ata me ankesa të moderuara u bë "pa
ndryshim të qartë" (CI përfshin 1). "Ndiejnë të ftohtë" mbetet përgjigje e vetë-raportuar, jo matje.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Rendi i efekteve: shpërqendrim, rënie e performancës, sëmundje, lëndime | Mäkinen & Hassi 2009 | U konfirmua: "Discomfort may be a distraction factor reducing the performance of tasks requiring concentration and vigilance, and may increase the risk of occupational accidents and injuries. Furthermore, cooling of the tissues can result in decreased physical and mental performance" |
| Puna e ftohtë nga +10 °C në punë të lehtë, disa standarde nga +15 °C | Mäkinen & Hassi 2009 | U konfirmua: "In light physical work this may happen at +10˚C or below"; "Other international standards have defined cold work as work in temperatures at or below +10 to +15˚C" |
| Morth brenda 2–3 s në metal −15 °C; jo duar të zhveshura nën 0 °C | Mäkinen & Hassi 2009 | U konfirmua: "frostbite can develop within 2–3 s when touching metal surfaces that are at or below –15˚C. Therefore, touching surfaces at ambient temperatures below 0˚C with bare hands is not recommended." |
| +3% energji për kg veshje, rreth 4% për shtresë | Mäkinen & Hassi 2009 | U konfirmua: "each additional kg in clothing weight increases energy costs by approximately 3% and each additional layer by 4%" |
| −20 °C: gati 5 herë gjasat për dhimbje shpine (64 kundrejt 58) | Mäkinen & Hassi 2009 | U konfirmua: "working in cold storerooms at –20˚C had increased odds of reporting back symptoms during work (OR = 4.8, 95% CI = 1.8–13.0) compared with their colleagues (n=58) working at regular temperatures" dhe "Employees (n=64)" në të njëjtin paragraf |
| Presioni rritet 7–26 mmHg te njerëz të shëndetshëm, në eksperimente | Mäkinen & Hassi 2009 | U konfirmua: "increases systolic and diastolic blood pressure in healthy subjects by 7–26 mmHg" |
| Rënia 1 °C e temperaturës së brendshme ul performancën | Mäkinen & Hassi 2009 | U konfirmua: "a decrease of 1˚C in core temperature (subclinal hypothermia) may already markedly impair performance" |
| Lëndimet rriten nën −12 °C me erë mbi 4,5 m/s; 657 kërkesa dëmshpërblimi | Mäkinen & Hassi 2009 | U konfirmua: "compensation claims (n=657)"; "the rate of injury began to increase when temperatures fell below –12˚C (10F˚) and wind speeds exceeded 4.5 m/s (10 mph)" |
| Grupet në rrezik (astmë, zemër, presion, diabet, Raynaud) dhe planifikimi punë-pushim | Mäkinen & Hassi 2009 | U konfirmua: rishikimi trajton sëmundjet e frymëmarrjes, zemrës e qarkullimit, diabetin dhe sindromën Raynaud; "population groups (e.g. diabetics, patients with RP"; "planning of appropriate work-rest regimes" |
| 6.533 të punësuar 30–67 vjeç; 779 në të ftohtë ≥25% të kohës; shumica burra | Farbu 2019 | U konfirmua: "the final study population comprised 6533"; "779 reported to work in a cold environment ≥25% of the time. These individuals were younger, were mostly men" (pjesa e burrave nga tabela 1) |
| 92 kurrë, 635 ndonjëherë, 52 shpesh ndiejnë të ftohtë | Farbu 2019 | U konfirmua: "92 never felt cold at work, 635 felt cold sometimes and 52 felt cold often" |
| Dhimbje në ≥3 vende: 16%, 8%, 20%, 40% | Farbu 2019 | U konfirmua: tabela 2 (përqindjet sipas grupit) |
| OR 1,57 dhe 3,90 pas përshtatjes | Farbu 2019 | U konfirmua: "(OR 1.57; 95% CI 1.23 to 2.01)"; "OR 3.90; 95% CI 2.04 to 7.45" |
| Dhimbje qafe 13% kundrejt 35% | Farbu 2019 | U konfirmua: tabela 2, rreshti "Neck": 13 te të tjerët, 35 te ata që ndiejnë shpesh të ftohtë |
| Te punonjësit e peshkut, ndjesia e të ftohtit nuk ndiqte temperaturën e matur | Farbu 2019 | U konfirmua: "In a study of seafood-processing workers, no relationship was found between workers' reports of feeling cold and measured air velocity, air temperature at the feet or air temperature 1.1 m above the floor." |
| 2.347 të ndjekur; 258 në të ftohtë | Farbu 2021 | U konfirmua: "Analyses included 2347"; "258 reported working in a cold environment ≥ 25% of the time in Tromsø 6" |
| 39,7→50,4%, 5,0→6,5%, 11,4→17,9% | Farbu 2021 | U konfirmua: tabela 2 ("Moderate \| 500 \| 39.7 \| 62 \| 50.4"; "≥ 3 \| 143 \| 11.4 \| 22 \| 17.9"; rreshti "Severe" 5,0 dhe 6,5) |
| IRR 1,15; rritje e vogël; pa rritje për ankesat e rënda ose në ≥3 rajone | Farbu 2021 | U konfirmua: "IRR 1.15 95% CI 1.03–1.29"; "The increased risk was small, 15% after adjustment"; "no increased risk of severe MSC" |
| Pyetja e përafërt; disa punonjës zyre u përgjigjën po | Farbu 2021 | U konfirmua: "participants might have answered that they worked in a cold building simply because they considered their office to be cold" |
| +15 °C sipas DIN 33403-5 | DGUV FAQ | U konfirmua: "nach DIN 33403-5:1997-01 Arbeitsplätze mit regelmäßig wiederkehrenden Tätigkeiten in Arbeitsräumen, in denen eine Lufttemperatur von +15 °C oder niedriger vorhanden ist" |
| +12 °C për punë të rëndë | DGUV FAQ; ASR A3.5 tabela 1 | U konfirmua: "Für schwer körperlich arbeitende Beschäftigten beträgt sie +12 °C." |
| −25 °C: Pflichtvorsorge | DGUV FAQ | U konfirmua: "Bei Vorliegen einer extremen Kältebelastung (–25 °C und kälter) ist eine arbeitsmedizinische Pflichtvorsorge nach ArbMedVV zu veranlassen." |
| Masat në dhomat frigoriferike: pushime ngrohjeje dhe veshje | DGUV FAQ | U konfirmua: "Organisatorische Maßnahmen (z. B. auch Aufwärmphasen) und das Bereitstellen von wärmeisolierender Kleidung stellen mögliche betriebliche Maßnahmen dar." |
| ASR nuk vlen për dhomat frigoriferike | ASR A3.5, 2(3) | U konfirmua: "Diese ASR enthält keine Regelungen für Arbeitsräume, an die aus betriebstechnischen Gründen besondere Anforderungen an das Raumklima gestellt werden (z. B. Kühlräume, medizinische Bäder)." |
| Termometër ±0,5 °C në 0,6 m ulur dhe 1,1 m në këmbë | ASR A3.5, 4.1(6) | U konfirmua: "Messgenauigkeit +/-0,5 °C"; "in einer Höhe von 0,6 m und bei stehender Tätigkeit in einer Höhe von 1,1 m über dem Fußboden" |
| 20, 19, 17, 12 °C; radha: teknike, organizative, personale | ASR A3.5, 4.2(1)(2), tabela 1 | U konfirmua: tabela 1 (+20, +19, +17, +12 °C); "in folgender Rangfolge durch zusätzliche arbeitsplatzbezogene technische Maßnahmen (z. B. Wärmestrahlungsheizung, Heizmatten), organisatorische Maßnahmen (z. B. Aufwärmzeiten) oder personenbezogene Maßnahmen (z. B. geeignete Kleidung)" |
| +21 °C në dhomat e pushimit dhe mensat | ASR A3.5, 4.2(4) | U konfirmua: "In Pausen-, Bereitschafts-, Sanitär-, Kantinen- und Erste-Hilfe-Räumen muss während der Nutzungsdauer eine Lufttemperatur von mindestens +21 °C herrschen" |
| Grupet e rrezikut te mjeti dhe ASR A3.5 si referencë | `riskAssessment.json` | U konfirmua: "Hot or cold media and surfaces"; "Climate (heat, cold, draughts)"; "A3.5 room temperature"; "it is not legal advice" |
| Leximet, rreshtat e matjes dhe karta | Redaksia | Interpretim i redaksisë: thirrjet `reading: true`, renditja e pragjeve në një vijë, pyetja çdo dimër dhe karta e faqes 8 janë propozime të redaksisë, jo të burimeve |
