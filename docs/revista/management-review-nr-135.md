# Management Review Nr. 135 · Pirunjakët dhe këmbësorët

Blloku: Operacionet. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/135.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **HSE (2026), "Kind of accident statistics in Great Britain, 2026"**, botuar më 19 nëntor 2026: PDF-ja e plotë, 15
  faqe, me pdftotext. Bashkë me të u hap tabela **RIDKIND** (`ridkind.xlsx`, tabelat 1 dhe 2), nga e cila u morën numrat
  e vitit 2025/26 sipas llojit të aksidentit. Pa `via`.
- **HSE (2026), "Work-related fatal injuries in Great Britain, 2026"**, botuar më 1 korrik 2026: PDF-ja e plotë, 26
  faqe. Pa `via`.
- **HSE, HSG136 "A guide to workplace transport safety"**, botimi i tretë, 2014: PDF-ja e plotë, 53 faqe, me pdftotext.
  Pa `via`.
- **HSE, L117 "Rider-operated lift trucks: Operator training and safe use"**, botimi i tretë, 2013 (teksti i ACOP-it i
  miratuar më 1999): PDF-ja e plotë, 44 faqe. Pa `via`.
- **ASR A1.8 "Verkehrswege"** (Ausschuss für Arbeitsstätten, BAuA), botimi i marsit 2022, ndryshuar së fundi në GMBl
  2024, f. 412: PDF-ja e plotë nga baua.de. Pa `via`.
- **Bobick, Hause, Socias-Morales, Gwilliam & Decker (2020)**, "Forklift Safety – Pilot Study Evaluation of Retrofit
  Lights", Professional Safety 65(12): 41–45: dorëshkrimi i autorëve në PubMed Central (PMC11119981), i lexuar i tëri,
  me tabelën 1. Pa `via`. Shifrat amerikane të lëndimeve (BLS, CFOI dhe SOII 2013–2017) jepen siç i jep artikulli;
  tabelat e BLS-së nuk u lexuan, dhe shënimi i faqes 6 e thotë.

Nuk u përdor: NIOSH Alert 2001-109 (ktheu 403); DGUV Vorschrift 68 "Flurförderzeuge" (serveri i publikimeve të DGUV-së
nuk u përgjigj, ndaj asnjë shifër e DGUV-së nuk hyri); Bage et al. (2021), Ann R Coll Surg Engl, seri rastesh me
lëndime këmbësh nga pirunjakët (PubMed Central jep vetëm abstraktin). Artikulli i Bobick et al. përmend emrin e
fabrikës dhe të prodhuesit të pirunjakëve; numri nuk i përmend ("një fabrikë në Pensilvani"). Asnjë emër kompanie.

Nuk përsëritet: rrëshqitjet dhe rëniet janë te Nr. 100, lëndimi i zakonshëm te Vëllimi 19 i traktatit, sigurimi i
ngarkesës te Nr. 130, rastet afër aksidentit te Nr. 63 (shënimi i faqes 8 e thotë). Asnjë numër i mëparshëm nuk
trajton pirunjakët dhe këmbësorët (u kontrollua me grep te `lib/weekly/issues/`, `lib/treatise/volumes/` dhe
`lib/weekly/sources.js`; Nr. 25 përmend një pirunjak në defekt vetëm si shembull vonese).

Lidhjet: mjeti `/tools/safety-cross/` (`src/_data/safetyCross.json`) regjistron ngjarjet e sigurisë sipas ditës,
turnit, zonës dhe shkakut, me llojet "Near miss", "Unsafe condition" e të tjera; ndër shkaqet është "Forklift /
vehicle", me pyetjen "Where do people and trucks share the same square metre, and why?". Shënimi i faqes 8 thotë se
mjeti është regjistër, jo plan i vendit. Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "pirunjaku lëviz një ton mall ose më shumë" u hoq (asnjë burim nuk e jep);
u bë "ngarkesa të rënda". "Pirunjakët shkaktojnë 17% të vdekjeve" u bë "goditja nga një mjet në lëvizje": kategoria e
HSE-së përfshin të gjitha mjetet, dhe shënimi i faqes 3 e thotë. Raporti i vdekjeve jep 48% për mbetjet dhe riciklimin,
raporti i llojeve të aksidentit 46% për të njëjtin sektor (i përcaktuar më gjerë); asnjëra nuk hyri, hyri vetëm 30% e
transportit dhe magazinimit, që është e njëjtë në të dy. Bobick et al. shkruajnë në tekst "an average of 86 fatalities
annually from 2013 to 2017", ndërsa tabela 1 jep mesatare 66,4 (burim parësor) dhe 22,2 (burim dytësor) dhe thotë se
nuk mblidhen; asnjë shifër vdekjesh amerikane nuk hyri. "Ndër të gjitha llojet, hendeku më i gjerë" u bë "pak lloje kanë
hendek më të gjerë": "trapped by something collapsing/overturning" ka gjithashtu hendek të madh.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Goditja nga mjet në lëvizje: 17% e vdekjeve, mesatarisht 22 në vit, 2021/22–2025/26 | HSE, Kind of accident 2026, f. 7 | U konfirmua: "Struck by moving vehicle accounted for 17% of all fatal injuries, an average of 22 fatalities per year." |
| 651 vdekje në pesë vjet | HSE, Kind of accident 2026, shënimi 3 | U konfirmua: "There were a total of 651 fatal injuries over this period, an annual average of 130" |
| Transport dhe magazinim: 30% | HSE, Kind of accident 2026, f. 7; Fatal injuries 2026, f. 12 | U konfirmua: "transportation and storage (30%, an average of 4 deaths per year)"; "transportation and storage (30%)" |
| Rënie nga lartësia 28%; goditje nga send 17% | HSE, Kind of accident 2026, f. 7–8 | U konfirmua: "falls from a height accounted for 28% of all fatal injuries, an average of 37 fatalities per year"; "Struck by moving, including flying/falling, object also accounted for 17% of all fatal injuries" |
| Rrëshqitjet 29%, peshat 18% e lëndimeve; bashkë 2% e vdekjeve | HSE, Kind of accident 2026, f. 9 | U konfirmua: "slips, trips or falls on same level (29%) and injured while handling, lifting or carrying (18%). By contrast, these two accident kinds accounted for 2% of fatal injuries to workers over the period 2021/22-2025/26." |
| Rënie nga lartësia 8% e lëndimeve | HSE, Kind of accident 2026, f. 10 | U konfirmua: "Falls from a height … accounted for 8% of employer-reported non-fatal injuries to employees in 2025/26." |
| 58.298 lëndime të raportuara; goditje nga mjet 1.181 (2%); goditje nga send 11% | RIDKIND, tabela 2, 2025/26p, të gjitha industritë | U konfirmua: "All accident kinds 58298"; "Struck by moving vehicle 1181 … 0.02"; "Struck by moving, including flying/falling, object 6178 … 0.11" |
| 2025/26: 24 vdekje nga mjet, 31 nga rëniet nga lartësia | RIDKIND, tabela 1, 2025/26p | U konfirmua: "Struck by moving vehicle 24"; "Falls from a height 31" (shifra paraprake) |
| Punëdhënësit raportojnë rreth gjysmën | HSE, Kind of accident 2026, f. 5 | U konfirmua: "current levels of reporting estimated at around half" |
| Pirunjakët në rreth një të katërtën e aksidenteve me mjete në punë | HSE L117 (2013), par. 1 | U konfirmua: "they are involved in about a quarter of all workplace transport accidents" |
| Rreth 50 vdekje dhe mbi 5.000 lëndime në vit (2014) | HSE HSG136, par. 1 | U konfirmua: "Every year, about 50 people are killed and more than 5000 people are injured in accidents involving workplace transport" |
| Pirunjakët kanë pamje të kufizuar përpara me ngarkesa të mëdha | HSE HSG136, par. 223 | U konfirmua: "Lift trucks … have reduced forward visibility when they are transporting bulky loads." |
| Ndarja: mënyra më efektive; barriera te dyert dhe qoshet; dyer të veçanta | HSE HSG136, par. 47, 49, 50 | U konfirmua: "Segregating pedestrians from vehicles, preferably by making routes entirely separate, is the most effective way of protecting them."; "at the entrances and exits to buildings; at the corners of buildings"; "Provide separate vehicle and pedestrian doors" |
| Askush në këmbë pa nevojë; publiku kurrë | HSE HSG136, par. 48, 58; L117, par. 121, 124 | U konfirmua: "Keep pedestrians away from areas where people are working in or with vehicles unless they need to be there."; "The public should not be allowed in lift-truck operating areas." |
| Rrugë me një drejtim, në drejtim të akrepave | HSE HSG136, par. 44 | U konfirmua: "They should work clockwise around a site" |
| Lëvizja mbrapsht: shumë vdekje; heqja e saj më efektive; kalim tejpërtej, vende kthimi | HSE HSG136, par. 90–91 | U konfirmua: "Many deaths and serious injuries involving vehicles at work happen during reversing … removing the need for reversing is the most effective."; "drive-through loading and unloading zones"; "turning areas" |
| Sensorë që ngadalësojnë mjetin | HSE HSG136, par. 227 dhe rasti | U konfirmua: "use laser, radar or ultrasonic sensors to slow down or stop vehicles when they sense an object or person while reversing (eg some lift trucks…)" |
| Kamerat: shoferët mbështeten; alarmet mbyten ose injorohen | HSE HSG136, par. 226, 228 | U konfirmua: "drivers may become complacent about checking behind them and rely too much on the CCTV"; "they may be drowned out by other noise, or may be so common on a busy site that pedestrians do not take any notice" |
| Udhëzuesi i manovrës i fundit; i trajnuar; shoferi ndalon kur s'e sheh | HSE HSG136, par. 92, 94, 97 | U konfirmua: "use a trained banksman (signaller), but only when all other options have been exhausted"; "If a driver loses sight of a banksman they should stop immediately." |
| Çelësat jo në mjete të pambikëqyrura | HSE L117, par. 136 | U konfirmua: "Never leave lift trucks unattended with the keys in the ignition" |
| Rifreskimi i trajnimit | HSE HSG136, par. 251–252 | U konfirmua: "An ongoing programme of reassessment and refresher training will usually be necessary" |
| NIOSH: tre pirunjakë elektrikë me drejtues në këmbë; drita blu përpara e prapa, të kuqe anash për lëvizjen e pjesës së pasme | Bobick et al. 2020 | U konfirmua: "installing a blue light on the front"; "the second blue light on the rear"; "red lights … on both sides … to provide an indication of the turning radius (rear-end swing)"; "electric stand-up forklifts" |
| 1.259 orë në 14 muaj; 2017–2018; Pensilvani | Bobick et al. 2020 | U konfirmua: "used for a combined total of 1,259 hours over the course of the 14-month pilot study"; "during 2017 and 2018"; "West Mifflin, PA" |
| Nëntë punonjës: katër shoferë, tre këmbësorë, dy mbikëqyrës; të nëntë: më të dukshme, më e sigurt | Bobick et al. 2020 | U konfirmua: "four operators, three pedestrians, and two supervisors"; "All nine of the employees questioned thought the addition of the lights increased the visibility of the forklifts and improved safety" |
| Shkëlqimi: 2 nga 4 shoferë | Bobick et al. 2020 | U konfirmua: "two of the four operators felt that, when approaching the metal racks, the front blue light caused some slight glare … and more glare when reflecting off the plastic shrink-wrap" |
| "Part of the norm" | Bobick et al. 2020 | U konfirmua: "in the beginning of the study, the lights made the vehicles more noticeable, but later they became “part of the norm”" |
| 1.400 $ për mjet; 4,0–4,5% e një mjeti të ri | Bobick et al. 2020 | U konfirmua: "The total cost (parts and labor) of installing the retrofit lights was $1400 per forklift."; "about 4.0% to 4.5% of the estimated cost of a new forklift" |
| SHBA 2013–2017: 7.118 lëndime në vit me ditë mungese; 38% me 31+ ditë | Bobick et al. 2020, teksti dhe tabela 1 (sipas BLS) | U konfirmua te artikulli: "an annual average of more than 7,100 forklift injuries occurred involving DAFW"; tabela "7,118"; "an annual average of 2,732 (or 38%) of all forklift injuries involved workers missing 31 or more DAFW". Tabelat e BLS-së nuk u lexuan. |
| Pa grup krahasimi, pa numërim lëndimesh | Bobick et al. 2020 | U konfirmua me lexim të plotë: vetëm pyetje drejtuar nëntë punonjësve ("Future studies should include more employees and management, longer observation periods") |
| Gjerësia = mjeti ose ngarkesa më e gjerë + shtesa anësore + shtesa e takimit | ASR A1.8, 4.3 (3) | U konfirmua: "der größten Breite des Transportmittels oder Ladegutes (aT), des Randzuschlags (Z1) und des Begegnungszuschlags (Z2)" |
| Vetëm mjete: 2 × 0,50 m dhe 0,40 m; me këmbësorë: 2 × 0,75 m dhe 0,40 m; nën 20 km/h | ASR A1.8, tabela 3 | U konfirmua: "Fahrzeugverkehr 2 x Z1 = 2 x 0,50 m = 1,00 m Z2 = 0,40 m"; "Gemeinsamer Fußgänger- und Fahrzeugverkehr 2 x Z1 = 2 x 0,75 m = 1,50 m Z2 = 0,40 m"; "bei Geschwindigkeiten < 20 km/h" |
| Rreth 10 takime në orë: deri 1,10 m; jo në rrugë me një korsi | ASR A1.8, 4.3 (4) | U konfirmua: "Bei einer geringen Anzahl von Verkehrsbegegnungen (ca. 10 pro h) darf die Summe aus doppeltem Rand- und einfachem Begegnungszuschlag bis auf 1,10 m herabgesetzt werden"; "Bei einspuriger Verkehrsführung darf der doppelte Randzuschlag nicht verringert werden." |
| 1,00 m larg dyerve, portave, daljeve të shkallëve | ASR A1.8, 4.3 (2) | U konfirmua: "Wege für den Fahrzeugverkehr müssen in einem Mindestabstand von 1,00 m an Türen und Toren, Durchgängen, Durchfahrten und Treppenaustritten vorbeiführen." |
| Korsitë e ngushta: mbrojtje teknike, p.sh. zbulim personash | ASR A1.8, 4.3 (10) | U konfirmua: "müssen geeignete technische bzw. bauliche Schutzmaßnahmen (z. B. Personenerkennungssystem) installiert werden" |
| Gjerësia e lirë gjithmonë; transport vetëm me pamje të mjaftueshme | ASR A1.8, 5 (3), 5 (5) | U konfirmua: "muss ständig freigehalten werden"; "Transporte dürfen nur dann durchgeführt werden, wenn die für einen sicheren Transport ausreichende Sicht über den Verkehrsweg gegeben ist." |
| Paleta 1,20 m në rrugë të përbashkët: 2,70 m para shtesës së takimit | Llogaritje e redaksisë: 1,20 + 2 × 0,75 | Shembull i redaksisë, i shënuar si i tillë në shënimin e faqes 7 |
