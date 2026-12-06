# Management Review Nr. 120 · Zinxhiri i ftohtë: temperatura si proces

Blloku: Operacionet. Seria e tretë, Dhjetor 2026 (numri i fundit i serisë). Të dhënat janë te
`lib/weekly/issues/120.js`.

Çfarë u lexua dhe si (6 dhjetor 2026):

- **Albrecht et al. (2020)**, "Implementation of Time Temperature Indicators to Improve Temperature Monitoring and
  Support Dynamic Shelf Life in Meat Supply Chains", Journal of Packaging Technology and Research 4(1): teksti i plotë në
  PubMed Central (PMC7357777, CC BY), lexuar me curl: hyrja, metodat (laboratori dhe prova në zinxhir), rezultatet me
  tabelat 1–2, diskutimi, përfundimi dhe financimi. Pa `via`.
- **Stefanou et al. (2023)**, "Survey of Domestic Refrigerator Storage Temperatures in Poland for Use as a QMRA Tool for
  Exposure Assessment", IJERPH 20(4): teksti i plotë si XML nga Europe PMC (PMC9957224), me tabelat dhe figurat. Pa `via`.
- **Giarratana et al. (2022)**, "Temperature fluctuations along food supply chain: A dynamic and stochastic predictive
  approach…", Italian Journal of Food Safety 11(1): teksti i plotë si XML nga Europe PMC (PMC8883828), me tabelat 1–2.
  Pa `via`.
- **Rregullorja (KE) nr. 852/2004** për higjienën e ushqimeve, teksti siç u miratua (legislation.gov.uk/eur/2004/852/
  adopted; EUR-Lex e refuzoi shkarkimin): nenet 1–6 dhe shtojca II e plotë. U kontrollua me grep: teksti nuk ka asnjë
  temperaturë në °C.
- **Rregullorja (KE) nr. 37/2005** për monitorimin e temperaturës së ushqimeve të ngrira shpejt, teksti siç u miratua
  (legislation.gov.uk), e plotë (5 nene).
- **Direktiva 89/108/KEE** për ushqimet e ngrira shpejt, teksti i konsoliduar i BE-së i 1 korrikut 2013 (PDF në
  legislation.gov.uk), i plotë; përdoret vetëm neni 5.

Nuk u përdor: Mercier et al. (2017, rishikim për zinxhirin e ftohtë, Wiley) nuk u hap (kontroll robotësh), prandaj nuk
hyri. Kodi i Codex-it për higjienën (CXC 1-1969) nuk u shkarkua. Jedermann et al. (2014) nuk u hap (Europe PMC ktheu
gabim). Rregullorja 853/2004 (kufijtë e temperaturës për mishin, peshkun etj.) nuk u lexua; shënimi i faqes 5 e thotë.
Projekti FRISBEE dhe Roccato et al. (2017) nuk u lexuan: FRISBEE përmendet vetëm siç e përmbledhin Giarratana et al., dhe
shënimi e thotë; shifrat e Roccato-s nuk hynë. Fjalia e diskutimit te Stefanou et al. "88.31% ... function at over 4 °C"
nuk hyri: tabela 1 e artikullit jep 88.3% për ≥ 2 °C, jo për > 4 °C (shih më poshtë).

Nuk përsëritet: variacioni dhe kartat e kontrollit janë te Nr. 25 (shënimi i faqes 7), FMEA me shembullin e zinxhirit të
ftohtë te Nr. 28 (shënimi i faqes 5), mirëmbajtja te Nr. 105. Asnjë numër i mëparshëm nuk trajton HACCP-në, regjistruesit
e temperaturës ose etiketat kohë-temperaturë; asnjë vëllim i traktatit nuk e trajton temën.

Lidhjet: mjeti `/tools/damage-control/` (`src/_data/damageControl.json`) regjistron çdo njësi të dëmtuar me fazën ku u
gjet ("Receiving", "Storage", "Picking", "Packing", "Loading", "Transport", "Handover") dhe shkakun; ndër shkaqet është
"Environment" ("Water, heat and cold damage goods silently"). Një produkt i refuzuar për temperaturë futet me fazën dhe
shkakun "Environment", dhe mjeti tregon ku mblidhen. Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "88% e frigoriferëve mbi 4 °C" u hoq (mospërputhje te burimi); "mesatarja
parashikon më mirë" u bë "si një numër i vetëm, mesatarja u përputh më mirë se përqindëshat e lartë" (qasja dinamike me
çdo lexim ishte më e mira); "etiketa gaboi në dy kuti" u bë "6 nga 8 brenda 24 orëve" dhe "+44 orë" për kutinë 6, me
numërimin e redaksisë nga tabela 2; "ligji i BE-së vendos 8 °C për ushqimin e ftohur" u hoq: 852/2004 nuk jep asnjë
numër; "EFSA kërkon nën 5 °C" u bë "kufiri që autorët e citojnë nga EFSA".

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Tetë kuti, 5 kg fileto pule, 4 javë, zinxhir gjerman | Albrecht et al. 2020 | U konfirmua: "The field trial was conducted in a German poultry chain and comprised the monitoring of eight cardboard boxes in 4 weeks, containing 5 kg of poultry filet in each case." |
| Prodhuesi, transporti, shitësi me shumicë, transporti, kasapi; pastaj 4 °C në laborator | Albrecht et al. 2020 | U konfirmua: "(producer, transport, wholesaler, transport, butcher). After the last transportation step (butcher), each cardboard box was stored until the end of its shelf life at 4 °C in a cooling chamber in the laboratory" |
| 480 etiketa; regjistruesit si në laborator (sipër, katër anët, poshtë), çdo 5 minuta | Albrecht et al. 2020 | U konfirmua: "resulting in a total of 480 activated TTIs for the eight cardboard boxes"; "positioned on the top, the four sides, and the bottom" |
| −1 deri +12 °C, maja nga +5 deri +15 °C | Albrecht et al. 2020 | U konfirmua: "the storage temperature at the boxes was in the range of − 1 °C to + 12 °C and maximum temperatures between + 5 and + 15 °C" |
| 174–192 orë sipas vendit në paletë dhe kamion; ftohja me cikle | Albrecht et al. 2020 | U konfirmua: "The mean shelf life of the TTIs was varying for the different boxes between 174 and 192 h. These differences were caused by different placements of the investigated boxes in pallets and their location in the truck. The cyclical cooling sy[stem]…" |
| Mesatarja e çdo kutie 2,6–3,8 °C | Albrecht et al. 2020, tabela 2 | U konfirmua: mesataret e temperaturës së produktit 2.63 deri 3.75 (rrumbullakuar) |
| Kontrolli ndalet te kompania; pikat e dobëta mbeten të padukshme | Albrecht et al. 2020 | U konfirmua: "the control is mostly focused at the company level, but not over the entire supply chain. As a consequence, typical weak points may often stay undetected" |
| Financim pjesërisht nga projekte të BE-së | Albrecht et al. 2020 | U konfirmua: "partly financed by the EU Project Chill-On (FP6-016333-2) and IQ Freshlabel" |
| Etiketa: UV, blu në të bardhë | Albrecht et al. 2020 | U konfirmua: "activated by UV light, resulting in a blue colouring of the label ... a colour change from blue to white" |
| 6 nga 8 kuti brenda 24 orëve; kutia 6 +44 orë | Albrecht et al. 2020, tabela 2 | U konfirmua: "a mismatch less than 24 h between microbial and TTI shelf life is considered as acceptable ... and was achieved with most boxes"; numërimi 6 nga 8 dhe diferenca e kutisë 6 janë të redaksisë nga tabela 2 |
| Etiketa e mbivlerëson pak jetën; rrezik; diferencë sigurie | Albrecht et al. 2020 | U konfirmua: "Generally, the TTI slightly overestimates microbial shelf life of poultry. Since an overestimation classifies the product as consumable although the shelf life is already exceeded, it leads to risks to the quality and t[he safety]" |
| Kutia 6 nisi me më shumë baktere | Albrecht et al. 2020 | U konfirmua: "microbial shelf life varied between 129 h (box 6) and 184 h (box 5). A shortened microbiological shelf life for cardboard box 6 was caused by the high initial bacterial count of Pseudomonas spp." |
| Jeshile, e verdhë, e kuqe; LSFO në vend të FIFO | Albrecht et al. 2020 | U konfirmua: "the software displays a traffic signal (green, yellow or red)"; "adapted to LSFO (least shelf life—first out) instead of FIFO (first in—first out)" |
| 77 familje në Łódź, raftin e mesit, 24 orë, çdo 5 minuta, pa ndryshuar cilësimet | Stefanou et al. 2023 | U konfirmua: "a survey including 77 participants, was carried out in Lodz"; "place it on the middle shelf of their refrigerator for 24 h. Participants were told not to change their refrigerator settings"; "readings at 5-minute intervals" |
| 49,35% mbi 5 °C; 3,9% mbi 10 °C | Stefanou et al. 2023 | U konfirmua: "Out of the tested refrigerators, 49.35% had a mean working temperature of over 5 °C and 3.9% exceeded 10 °C." |
| Mesatarja 5,1 °C; nga −1,2 deri 15,2 °C | Stefanou et al. 2023 | U konfirmua: "The mean working temperature was found to be 5.1 °C"; minimumi dhe maksimumi i mesatareve −1.2 dhe 15.2 |
| Shpërndarja: <0: 5; 0–2: 4; 2–4: 15; 4–6: 26; 6–8: 20; 8–10: 4; 10+: 3 | Stefanou et al. 2023, tabela 1 | U konfirmua; redaksia bashkoi "10–12" (2) dhe ">12" (1) në "10 +" |
| Devijimi standard brenda një frigoriferi 0,3–3,7 °C | Stefanou et al. 2023 | U konfirmua: "the individual standard deviation estimated for each temperature profile ranging from 0.3 °C to 3.7 °C" |
| Kufiri 5 °C që autorët e citojnë nga EFSA | Stefanou et al. 2023 | U konfirmua: "the European Food Safety Agency’s suggestion of below 5 °C for household refrigerators" |
| Temperatura e dhomës nuk u regjistrua | Stefanou et al. 2023 | U konfirmua: "the temperature of the room in which the refrigerator was located was not considered" |
| 88,31% mbi 4 °C nuk përdoret | Stefanou et al. 2023, diskutimi dhe tabela 1 | Mospërputhje: "88.31%, the majority of domestic refrigerators, function at over 4 °C"; sipas tabelës 1, mbi 4 °C janë 53 nga 77 (68.8%), ndërsa 68 nga 77 (88.3%) janë ≥ 2 °C |
| Zinxhiri nuk ndërpritet; periudha të kufizuara jashtë kontrollit | Rreg. 852/2004, shtojca II, kap. IX, 5 | U konfirmua: "The cold chain is not to be interrupted. However, limited periods outside temperature control are permitted, to accommodate the practicalities of handling during preparation, transport, storage, display and service of food, provided that it does not result in a risk to health." |
| Ftohja sa më shpejt | Rreg. 852/2004, shtojca II, kap. IX, 6 | U konfirmua: "they are to be cooled as quickly as possible following the heat-processing stage, or final preparation stage" |
| Transporti mban dhe tregon temperaturën | Rreg. 852/2004, shtojca II, kap. IV, 7 | U konfirmua: "capable of maintaining foodstuffs at appropriate temperatures and allow those temperatures to be monitored" |
| Magazina e monitoruar, e regjistruar kur duhet | Rreg. 852/2004, shtojca II, kap. I, 2(d) | U konfirmua: "designed to allow those temperatures to be monitored and, where necessary, recorded" |
| Kufijtë kritikë, monitorimi, veprimet korrigjuese, regjistrimet | Rreg. 852/2004, neni 5(2) | U konfirmua: parimet (a)–(g), ndër to "establishing critical limits at critical control points", "establishing corrective actions", "establishing documents and records commensurate with the nature and size of the food business" |
| Asnjë numër °C për ushqimin e ftohur | Rreg. 852/2004 | U konfirmua me grep: teksti nuk ka asnjë vlerë në °C |
| −18 °C, ngritje të shkurtra deri 3 °C në transport | Dir. 89/108/KEE, neni 5 | U konfirmua: "-18 °C or lower, with possibly brief upward fluctuations of no more than 3 °C during transport" |
| Vitrinat: 3 °C, deri 6 °C nëse shteti vendos | Dir. 89/108/KEE, neni 5 | U konfirmua: tolerancat "shall not exceed 3 °C"; "they may, however reach 6 °C in retail display cabinets, if and to the extent that the Member States so decide" |
| Instrumente regjistruese në intervale të shpeshta dhe të rregullta, sipas EN | Rreg. 37/2005, neni 2(1)–(2) | U konfirmua: "fitted with suitable recording instruments to monitor, at frequent and regular intervals, the air temperature"; "shall comply with EN 12830, EN 13485 and EN 13486 standards" |
| Regjistrimet datohen dhe ruhen të paktën një vit | Rreg. 37/2005, neni 2(3) | U konfirmua: "Temperature recording shall be dated and stored by the food operator for a period of at least one year" |
| Vitrina: termometër që shihet lehtë; vija e ngarkesës; ajri që kthehet | Rreg. 37/2005, neni 3(1) | U konfirmua: "at least one easily visible thermometer"; "the maximum load line"; termometri "at the air return side at the level of that mark" |
| Depot nën 10 m³ mund të përjashtohen | Rreg. 37/2005, neni 3(2) | U konfirmua: "The competent authority may grant derogations from the requirement laid down in Article 2 in the case of cold store facilities of less than 10 m 3 for storing stock in retail outlets" |
| 8 transporte, 10 vitrina në 5 dyqane të mëdha, 15 frigoriferë | Giarratana et al. 2022 | U konfirmua: "temperature data of eight means of transports of cold-smoked salmon ... ten display cabinets of five large retailers ... fifteen household refrigerators" |
| Mesatarja si numër i vetëm më mirë se përqindëshi 75 dhe 95 | Giarratana et al. 2022 | U konfirmua: "RMSE Tm = 0.1474; RMSE 75 th perc. = 0.7754; RMSE 95 th perc. = 1.8608; RMSE EURL Lm = 2.3152"; "the effectiveness of the mean temperature (or kinetic mean temperature) as more correct “single point” approach than the 75 th or 95 th percentiles" |
| Një shtam Listeria në lëng ushqyes | Giarratana et al. 2022 | U konfirmua: "cultures of a strain of Listeria monocytogenes (ATCC 13932)" |
| FRISBEE: rruga për në shtëpi dhe frigoriferi janë hallkat më të ndjeshme | Giarratana et al. 2022 (si e përmbledhin) | U konfirmua si përmbledhje e tyre: "the most sensitive links are transportation after purchase and, particularly, the storage in household refrigerators, while display cabinets temperature tends to be under better conditions than in the past"; FRISBEE nuk u lexua |
| Fazat dhe shkaku "Environment" te mjeti | `src/_data/damageControl.json` | U konfirmua: fazat "Receiving" … "Handover"; shkaku `"Environment"` |
| Leximet, zinxhiri i faqes 5 dhe karta | Redaksia | Interpretim i redaksisë, i shënuar me `reading: true` dhe në shënimet e faqeve; karta është propozim, jo kërkim |
