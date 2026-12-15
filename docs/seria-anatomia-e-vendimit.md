# Seria VI: Anatomia e vendimit

EN *The Anatomy of a Decision* · DE *Die Anatomie einer Entscheidung*. Seria e gjashtë e eseve, 10 ese, id
`anatomy-of-a-decision`. Plani u miratua nga Stiveni më 13 dhjetor 2026, me renditjen dhe temat e propozuara. Data e
publikimit caktohet pas miratimit editorial; deri atëherë esetë janë në një Draft PR dhe nuk bëhen merge.

## Çfarë është kjo seri

Një eksplorim i vendimit përmes përvojës, përgjegjësisë, pasigurisë, gabimit dhe pasojave njerëzore. Nuk është manual
vendimmarrjeje. Argumenti i përbashkët: një vendim nuk është momenti kur thua "po" ose "jo". Ka një para (çfarë dije,
kush të dha informacionin, sa kohë kishe), një mes (çfarë vendose realisht, me kë, me çfarë autoriteti) dhe një pas
(çfarë ndodhi, kush e pagoi, si e gjykon sot). Shumica e gabimeve në gjykimin e vendimeve vijnë nga përzierja e këtyre
pjesëve.

Udhëzimet e Stivenit për këtë seri (13 dhjetor 2026):

- Nivel më i lartë pjekurie editoriale se pesë seritë e mëparshme.
- Asnjë figurë heroike, asnjë menaxher që ka gjithmonë të drejtë, asnjë romantizim i vështirësive.
- Të ndahen qartë pesë shtresa: çfarë dija në momentin e vendimit; çfarë vendosa realisht; çfarë ndodhi më pas; çfarë
  kuptoj sot; çfarë do të bëja ndryshe sot.
- Jo e njëjta strukturë në çdo ese. Pa klishe menaxheriale, pa gjuhë motivuese, pa formulime artificiale.
- Asnjë përgjigje e shpikur për pyetjet e hapura. Ku mungon informacioni: vetëm faktet e konfirmuara, ose reflektim
  menaxherial i shënuar si i tillë.
- Një tekst i krijuar më parë nga AI nuk është provë e pavarur për një fakt biografik.
- Eseja 9: korrigjimi i shifrave të CV-së mund të përmendet si shembull integriteti, por nuk bëhet shembulli qendror pa
  miratimin e Stivenit.

Rregullat e së vërtetës janë ato te `seria-dhjete-vite-prane-punes.md`; udhëzimi i raundit të tretë mbetet: "nuk kam
dokument" nuk do të thotë "nuk ndodhi".

### Si dallohet nga seria e pestë

Seria "Menaxheri në mes" kishte të njëjtin skelet në çdo ese: "Çfarë kam dhe çfarë nuk kam", fjali me bold si maksima,
"sot do ta bëja kështu" dhe një kartë. Kjo seri e mban ndershmërinë për burimet, por e fut brenda tekstit, aty ku
lind pyetja, dhe nuk e kthen në rubrikë. Fjalitë me bold përdoren rrallë ose aspak. Format ndryshojnë: disekcion,
kronologji, ese e shkurtër e natës, dosje rekomandimi, rrëfim i kostos, krahasim në dy kohë.

Kartat dhe "tri lëvizjet e para" mbeten, sepse janë pjesë e arkitekturës së faqes (`tests/challenges.test.cjs`).

## Burimet dhe pesha e tyre

| Burimi | Si përdoret |
|---|---|
| Faqja About (`src/_includes/pages/about.njk`) | Fakte publike, të miratuara nga Stiveni |
| Tabelat e kontrollit të fakteve në draftet e serive 1–5 (`docs/seria*/`) | Regjistri i përgjigjeve të Stivenit ("Përgjigja N", "Përgjigja N.M (6 dhjetor 2026)", "Përgjigja e 7 dhjetorit, N", "Raundi i tretë, N"). Kjo është burimi kryesor |
| Esetë e botuara | Vetëm si vendi ku një fakt është publikuar; jo si provë. Teksti i tyre u shkrua me ndihmën e AI-së; çdo fakt biografik ndiqet te përgjigja që e mbështet |
| `seria-permiresimi-qe-mbahet.md`, `seria-sistemi-me-i-shpejte.md` | Korrigjimet editoriale të Stivenit (10, 13 dhe 17 tetor 2026) |
| Mesazhet e Stivenit në këtë bisedë (6, 7 dhe 13 dhjetor 2026) | Udhëzime dhe përgjigje |

Përgjigjet e 6 dhjetorit u përgatitën nga Stiveni me ndihmën e një asistenti mbi CV-në, shënimet operative të 2025 dhe
email-et e tij. Ato janë deklarata të Stivenit, jo dokumente burimore. Ku një përgjigje përmend një dokument (raport,
email, certifikatë), eseja e thotë që fakti vjen nga ai dokument sipas Stivenit; dokumentin vetë nuk e kam parë.

## Tabela e verifikimit

### Kronologjia profesionale

| Periudha | Roli | Burimi | Shënim |
|---|---|---|---|
| 2012–2015 | Studime BBA, Universiteti i Durrësit, 9,38/10, me bursë, krahas punës në dyqanet e një kompanie telekomunikacioni; program dual | About; Përgjigja 10.1 (6 dhjetor 2026) | |
| 2015–2021 | Retail dhe shumicë në Shqipëri: menaxher dyqani, shef departamenti, General Sales Manager (61 rishitës aktivë), Cluster Manager | About; seria 1, Përgjigja 1 | Renditja e saktë dhe vitet e secilit rol nuk janë në burime |
| 2020–2021 | Cluster Manager: flagship store në Tiranë, rrjet dyqanesh, ekip prej 13 vetash (8 shitës, 4 arkëtare, 1 asistente) | Seria 1, Përgjigja 1; Përgjigja 1.5 (6 dhjetor 2026) | |
| 2021 | Largimi nga Shqipëria | Asnjë burim me muaj | **E pazgjidhur:** muaji i largimit dhe i mbërritjes |
| 11.2021–06.2022 | Shpërndarës pakosh, pastaj dispeçim (mbi 70 shoferë në turn) në një stacion dorëzimesh | Seria 1, Përgjigja 2 dhe konfirmimi i Stivenit; About | Data e kalimit në dispeçim nuk dihet |
| 31.05.2022–28.12.2022 | Kursi i integrimit: regjistrimi 31.05, fillimi 04.07, A1 03.12, ndërprerja me shkrim për shkak të punës 28.12 | Raundi i tretë, 10 (email-et) | |
| 07.2022–04.2023 | Steward në një hotel | Seria 1, Përgjigja 2 | Nuk përmendet te About |
| 05.2023–? | Night Auditor në një hotel në Frankfurt; tri net trajnimi | Seria 1, Përgjigja 2 | **E pazgjidhur:** data e mbarimit të Night Audit-it |
| 12.2023–10.2024 | Shpërndarje pakosh krahas Night Audit-it | Seria 1, Përgjigja 2 dhe konfirmimi | |
| 10.2024–01.2025 | Ndihmës në kujdes (Pflegehelfer) | Seria 1, Përgjigja 2 | |
| 01.2025–05.2025 | Team Leader On Road, last mile | Seria 1, Përgjigja 2; Përgjigja 1.4 (6 dhjetor 2026) | About: "Promoted after five months" (përputhet) |
| 06.2025–10.2025 | Area Manager, last mile: 4 shefa turni, 8 dispeçerë, rreth 250 shoferë | About; Përgjigja 1.4 (6 dhjetor 2026) | |
| 24.01.2025–09.03.2025 | Provimi B1: regjistrimi 24.01, provimi 15.02, certifikata 09.03; 45/45, 15/20, 97/100 | Raundi i tretë, 10 | |
| 11.2025–sot | Night Manager në një hotel në Frankfurt (grupi i hotelit përmendet te About); operacioni i natës me ekip prej dy vetash | About; Përgjigja 5.1 (6 dhjetor 2026) | Në ese: "një hotel", pa emër |
| 01.2026–sot | Dispeçer last mile me kohë të pjesshme, nga shtëpia: mbi 80 automjete, mbi 100 shoferë | About; seria 3, Përgjigja 1 | |
| 09.2026 | "Nata e parë e trajnimit në hotel", sistemi jashtë funksionit rreth pesë orë | Seria 4, Përgjigja 1 dhe 4 | **E pazgjidhur:** a ishte hotel tjetër apo trajnim i ri në të njëjtin hotel (seria 4 e quan "hotel i ri") |

### Titujt që kërkojnë kujdes

| Titulli | Çfarë thonë burimet | Si përdoret në këtë seri |
|---|---|---|
| **Team Leader** | "Team Leader On Road", janar–maj 2025 | "Team Leader" në last mile, 2025; asnjë përgjegjësi e Area Manager-it nuk i atribuohet kësaj periudhe |
| **Area Manager** | Qershor–tetor 2025; 4 shefa turni, 8 dispeçerë, rreth 250 shoferë (indirekt) | Vetëm për qershor–tetor 2025 |
| **Courier Service Coordinator** | Përgjigja e 15 dhjetorit 2026: në një komunikim të 7 prillit 2025, Stiveni e përshkroi pozicionin e tij në kompaninë e last mile-it si "Courier Service Coordinator" dhe përmendi se kishte katër muaj në kompani. Kjo është **vetëpërshkrim i dokumentuar**, jo konfirmim i titullit kontraktual. Për të njëjtën periudhë (janar–maj 2025) burimet e mëparshme japin "Team Leader On Road" | **Nuk përdoret si titull në ese.** Dallimi regjistrohet: vetëpërshkrimi i 7 prillit 2025 ekziston; titulli kontraktual nuk konfirmohet. Nuk ndërtohet kronologji e re (p.sh. data e fillimit nga "katër muaj") pa prova |
| **Night Auditor** | Roli nga maji 2023, me tri net trajnimi, krahas pakove deri në tetor 2024 | Vetëm për 2023–2024 |
| **Night Manager** | Që nga nëntori 2025 | Vetëm për periudhën nga nëntori 2025. Raporti i 25 korrikut 2026 është "raport i Night Audit-it": eseja thotë "isha në turnin e natës", jo "si Night Auditor" |

### Shifrat e KPI-ve dhe burimet origjinale

| Shifra | Burimi origjinal (sipas Stivenit) | Statusi |
|---|---|---|
| Shifrat e komunikuara më 7 prill 2025: Loading Time 24 minuta (objektivi 20), Delays 2,2% (2,0%), Incomplete 1,18% (0,8%), Live Damage 1,06% (0,8%) | Seria 2, Përgjigja 1; Përgjigja e 7 dhjetorit, 1.1; Përgjigja e 15 dhjetorit 2026 | E dokumentuar si komunikim i 7 prillit 2025. **Periudha që mbulojnë nuk konfirmohet:** nuk ka prova që janë shifra të një muaji të plotë. Në ese: "shifrat e komunikuara më 7 prill 2025", jo "në prill" si muaj |
| Dëmet 0,97% në një raport të qershorit 2025 | Seria 2, Përgjigja 5 | E dokumentuar; nuk paraqitet si rezultat i ndërhyrjeve të Stivenit. Krahasimi 1,06% → 0,97% nuk paraqitet si rënie e konfirmuar, sepse periudhat e dy matjeve nuk janë konfirmuar |
| Porositë e paplota 0,63% me 13 raste në një raport të qershorit 2025 | Seria 2, Përgjigja 1 (eseja 2) | E dokumentuar; periudha e raportit nuk dihet. **Rastet janë porosi të paplota, jo domosdoshmërisht çanta.** Llogaritja "4 raste më shumë ≈ 0,82%" (13 raste ≈ 0,63%, pra 1 rast ≈ 0,05 pikë) supozon **emërues të pandryshuar** (rreth 2 060 porosi); kjo shënohet në ese si supozim. Krahasimi 1,18% → 0,63% nuk paraqitet si rënie e konfirmuar |
| Koha e ngarkimit rreth 24 minuta në një periudhë, objektivi rreth 20; 16–19 minuta "në periudha të tjera" | Seria 1, Përgjigjet 2 dhe 3 (eseja 2) | E dokumentuar; masat nuk i shkaktuan drejtpërdrejt |
| 12 qershor 2025: vonesat 2,8% me 58 raste (trafiku 17, performanca e shoferëve 16, ngarkimi 4); ngarkimi mesatarisht 19 minuta | Përgjigja e 7 dhjetorit, 4 (materiali i takimit) | E dokumentuar |
| Objektivat fillestare të një faze: ngarkimi 24 → 20, vonesat 2,2% → 2,0%, porositë e paplota 1,18% → 0,8%, dëmet 1,06% → 0,8% | Përgjigja e 7 dhjetorit, 1.1 | Objektiva, jo rezultate |
| 21 gusht 2025: analiza e vonesave me 21 shoferë (seria 1 shënonte 19 raste); nisja 14:28 → 14:29 | Përgjigja 3.1 (6 dhjetor 2026); Përgjigja e 7 dhjetorit, 3.1 dhe 8; seria 1, Përgjigja 1 | **E pazgjidhur:** 19 raste (seria 1) dhe 21 shoferë (seria 5). Sipas Stivenit (15 dhjetor 2026), numri i shoferëve dhe numri i rasteve mund të jenë kategori të ndryshme, pra jo domosdoshmërisht mospërputhje. Në këtë seri nuk përdoret asnjë nga të dy |
| "Dëmet nga 3% në 1%", "porositë e paplota nga 0,8% në 0,1%" | CV-ja | **Nuk përdoren.** Më 10 tetor 2026: objektiva të arritur në muaj të caktuar, jo rënie të konfirmuara |
| "Objektivi u arrit në disa muaj" | Seria 1, eseja 4 | **Hequr më 17 tetor 2026:** autori nuk ka prova për muaj të plotë, vetëm rezultate ditore. Nuk përdoret |
| Zona e ftohtë: nga 5 në 7 pozicione për nivel, +40% kapacitet | Përgjigja e 7 dhjetorit, 1.2; Raundi i tretë, 1 | **Teorike.** Zbatimi nuk konfirmohet |
| 25 korrik 2026: zënia 99,46%, gjashtë no-show me njëmbëdhjetë mysafirë, Night Audit i mbyllur në 04:07 | Raundi i tretë, 3 (raporti i Night Audit-it) | E dokumentuar. Oraret e rondeve nuk përdoren (rregulli 6) |
| 61 rishitës aktivë; rritje e xhiros rreth 30–40% | About; seria 1, Përgjigja 4 (eseja 6) | "Kanal i lidhur me rritje", jo shkak i provuar |

### Rekomandim, vendim i miratuar, ndryshim i zbatuar

| Çështja | Rekomandim | Vendim i miratuar | I zbatuar | Burimi |
|---|---|---|---|---|
| Pre-scan, skanerët pranë rampës, kontrolli final | Po (i Stivenit); qëllimi: më pak kohë ngarkimi, më pak porosi të paplota, më pak lëvizje të panevojshme | Nuk ka dokument | Nuk ka dokument | Korrigjimi i 13 tetorit 2026; Përgjigjet 6.2, 8.3, 9.1 (6 dhjetor); Raundi i tretë, 6, 8, 9 |
| Masat e 12 qershorit 2025 (kontrolle cilësie në rampë, përgjegjësi për skanerët, postera, trajnim për produktet delikate dhe të rënda, ndjekja e partnerëve) | Po, në materialin e takimit | Nuk ka dokument | Nuk ka dokument | Përgjigja e 7 dhjetorit, 1 dhe 4 |
| Zona e ftohtë, nga 5 në 7 pozicione | Po (analiza e kapacitetit) | Nuk ka dokument | Nuk konfirmohet | Përgjigja e 7 dhjetorit, 1.2 |
| Katalogu i masave korrigjuese (paralajmërime progresive, kufizime të përkohshme, ritrajnim, largim i mundshëm nga operacioni) | Stiveni punoi mbi të | Nuk është politikë e konfirmuar si e miratuar plotësisht | Pjesërisht: ritrajnimi kërkohej; asnjë rast i dokumentuar largimi | Përgjigja 6.3 (6 dhjetor); Raundi i tretë, 6 |
| Rregulli i karrocës (procesi ndalet, njoftohet Team Leader-i, karroca qëndron në zonë) | | Rregull ekzistues; autori dhe data nuk dihen | Po | Seria 2, Përgjigja 4; seria 4, Përgjigja 1 |
| Standardet e rampës (portat, kapakët, 20 minuta) | | Ekzistonin; datat e miratimit nuk dihen | Po | Raundi i tretë, 4 |
| Ndryshimi i planifikimit të rrugëve, gusht 2025 (planifikuar 19 gusht) | Jo i Stivenit | Vendim i kompanisë | Po; rezultati nuk është matur | Seria 4, Përgjigja 1 (esetë 1 dhe 7) |
| Ristrukturimi i rrjetit në Shqipëri: dy dyqane të dobëta u mbyllën, aktiviteti te flagship-i | | Ndodhi; **nuk është e dokumentuar nëse ishte vendim i Stivenit** | Po | Seria 1, Përgjigja 1; Përgjigja 1.5 (6 dhjetor) |
| Ndërprerja e kursit të integrimit, 28.12.2022 | | Vendim personal i Stivenit, i konfirmuar me shkrim | Po | Raundi i tretë, 10 |
| Korrigjimi i shifrave të CV-së, 10 tetor 2026 | | Vendim editorial i Stivenit | Po: About, LinkedIn, esetë | `seria-permiresimi-qe-mbahet.md` |

### Mospërputhje që lidhen me përmbajtje të botuar (raportohen ndaras, nuk ndreqen në këtë seri)

1. **"Menaxheri në mes" (eseja 1, SQ/EN/DE):** "objektivin e arritëm në disa muaj, jo në çdo muaj, siç e kam shkruar te
   *Si punonim me dëmet*". Eseja e cituar nuk e thotë këtë, dhe më 17 tetor 2026 fjalia u hoq nga seria 1 sepse nuk ka
   prova për muaj të plotë. Ky është gabim i serisë së pestë, i shkruar nga unë. Përmbajtja e botuar është e mbrojtur;
   korrigjimi kërkon miratimin e Stivenit dhe një PR të veçantë.
2. **21 gusht 2025:** 19 raste (seria 1) dhe 21 shoferë (seria 5). Statusi mbetet i pazgjidhur: shoferët dhe rastet mund
   të jenë kategori të ndryshme. Nuk ndreqet asgjë pa e parë Stiveni raportin.
3. **"Në prill 2025"** te esetë e botuara të serive 2 dhe 5 (p.sh. "Sa kushton një gabim"): shifrat u komunikuan më 7
   prill 2025 dhe periudha e tyre nuk konfirmohet. Etiketa "raporti i prillit" nuk është e gabuar si datë komunikimi, por
   mund të lexohet si muaj i plotë. Raportohet; nuk ndreqet pa miratim.

## Raundi i dytë i korrigjimeve (15 dhjetor 2026)

Udhëzimet e Stivenit për raundin përfundimtar, të zbatuara në të dhjetë esetë dhe në të tria gjuhët:

- **Titulli "Courier Service Coordinator":** ekziston si vetëpërshkrim i 7 prillit 2025, jo si titull kontraktual i
  konfirmuar. Nuk përdoret në ese dhe nuk krijon kronologji të re.
- **Shifrat e 7 prillit 2025:** nuk paraqiten si shifra mujore. Dy matje me periudha të pakonfirmuara nuk paraqiten si
  rënie e konfirmuar. Rastet e porosive të paplota nuk barazohen me çanta. Llogaritja e katër rasteve shtesë shënon
  supozimin e emëruesit të pandryshuar.
- **Tri gjëra të ndara:** cilësia e vendimit (informacioni, alternativat, arsyetimi dhe rreziku i njohur në momentin e
  vendimit), cilësia e rezultatit, dhe nëse rezultati është matur. Një vendim mund të gjykohet edhe kur rezultati nuk
  është matur.
- **Gjuha:** më pak formula të përsëritura ("nuk kam dokument", "nuk e di", "sot do ta bëja ndryshe", "siç e kam shkruar
  më parë"). Kufijtë faktikë mbeten, por thuhen brenda rrëfimit. Esetë nuk shkruhen si raporte auditimi. Asnjë kujtim,
  ndjenjë ose veprim personal që Stiveni nuk e ka konfirmuar.
- **Privatësia:** repository është publik. Asnjë dokument origjinal privat nuk shtohet në Git; asnjë emër punëdhënësi,
  kolegu ose mysafiri në ese dhe në tabelat e fakteve.
- **Data:** data në skedarë mbetet teknike deri në miratimin përfundimtar dhe zëvendësohet me datën reale të publikimit.

## Esetë

Data e publikimit: `2026-12-15`, me orën 06:00 për esenë 1 deri në 15:00 për esenë 10 (rendi del nga data). Nëse publikimi
nuk ndodh më 15 dhjetor 2026, data zëvendësohet me datën reale para merge-it.

| Nr. | Slug | SQ | EN | DE | Forma | Mjetet | Sfidat |
|---|---|---|---|---|---|---|---|
| 1 | the-anatomy-of-a-decision | Anatomia e vendimit | The anatomy of a decision | Die Anatomie einer Entscheidung | Disekcion i një rregulli | A3 Report, Risk Assessment | escalation, leader-day |
| 2 | when-the-data-is-not-enough | Kur të dhënat nuk mjaftojnë | When the data is not enough | Wenn die Daten nicht reichen | Dy numra dhe çfarë lejojnë të vendosësh | KPI Diagnostic, Sigma Control Chart | bad-data, red-number |
| 3 | instinct-and-the-number | Intuita dhe numri | Instinct and the number | Bauchgefühl und Zahl | Dy dëshmitarë që nuk pajtohen | Delay Analyzer, Pareto | the-system-says, bad-data |
| 4 | deciding-alone-at-night | Vendimi që merret vetëm, natën | The decision you make alone at night | Allein entscheiden, nachts | Ese e shkurtër, e përmbajtur | Night Audit, Guest Complaints | night-shift, complaint |
| 5 | the-decision-that-is-not-yours | Vendimi që nuk e merr ti | The decision that is not yours | Die Entscheidung, die nicht Ihre ist | Dosja e një rekomandimi | A3 Report, Ops Report | report-up, escalation |
| 6 | the-price-of-a-hard-decision | Çmimi i vendimit të vështirë | The price of a hard decision | Der Preis einer schweren Entscheidung | Kush e paguan | Standard Work, Skills Matrix | team-trust, mistake |
| 7 | decisions-you-cannot-undo | Vendimi që kthehet dhe ai që nuk kthehet | Decisions you can undo, and those you cannot | Umkehrbar oder endgültig | Dy lloje dyersh | FMEA, Process Lab | new-process, standards |
| 8 | starting-again-at-the-bottom | Vendimi për të filluar nga poshtë | The decision to start again at the bottom | Die Entscheidung, unten neu anzufangen | Kronologji me data | Skills Matrix, CV Builder | next-job, new-role |
| 9 | a-bad-decision-or-a-bad-outcome | Vendim i keq apo rezultat i keq? | A bad decision or a bad outcome? | Schlechte Entscheidung oder schlechtes Ergebnis? | Gjykimi pas faktit | 5 Whys, Fishbone | root-cause, red-number |
| 10 | the-decision-you-write-down | Vendimi që e shkruan | The decision you write down | Die Entscheidung, die Sie aufschreiben | Mbyllja e serisë | Action Tracker, Hoshin Kanri | leader-day, new-role |

Draftet në shqip, me tabelën e kontrollit të fakteve për çdo ese, janë te `seria-anatomia/`.

## Pyetjet e hapura

Pyetjet e planit (13 dhjetor 2026) nuk kanë marrë përgjigje. Esetë nuk i shpikin; ku mungon një fakt, eseja e thotë ose
mbetet në nivel reflektimi. Lista përfundimtare e pyetjeve biografike që mbeten është në fund të draftit të çdo eseje dhe
e përmbledhur në përshkrimin e PR-së.

## Zgjidhja e pyetjeve të hapura (15 dhjetor 2026, para publikimit)

Asnjë nga pyetjet nuk mori përgjigje faktike. Sipas udhëzimit të Stivenit, ku një fakt nuk konfirmohet, esetë përdorin
formulim neutral ose e heqin pretendimin.

| Nr. | Pyetja | Si trajtohet në ese |
|---|---|---|
| 1 | "Courier Service Coordinator" si titull | Vetëpërshkrim i 7 prillit 2025, jo titull kontraktual. Nuk përdoret në ese |
| 2 | Muaji i largimit nga Shqipëria dhe i mbërritjes | Vetëm viti 2021; eseja 8 i lë datat bosh |
| 3 | Kalimi nga shpërndarja në dispeçim | "Më vonë, në të njëjtën kompani", pa datë |
| 4 | Fundi i punës si Night Auditor | Titulli përdoret vetëm për 2023–2024, pa datë mbarimi |
| 5 | Hotelet e 2023–2024, 11.2025 dhe 09.2026 | "Një hotel në Frankfurt"; nata e trajnimit e shtatorit 2026 nuk përdoret në këtë seri |
| 6 | Kush e përgatiti materialin e 12 qershorit; periudha e raporteve të qershorit | "Materiali i takimit operativ", pa autor; periudha "e pashënuar" |
| 7 | Kategoritë e 21 vonesave | "Pa shkak të shënuar në material" |
| 8 | Autori i analizës së zonës së ftohtë; kush e atribuoi ngarkimin e 21 gushtit | Formë pasive dhe "dikush"; pa autor |
| 9 | Eseja 3: "dyshoj se intuita ime ka një anë... kam qenë shofer" | **Hequr.** Zëvendësuar me vëzhgim të përgjithshëm për intuitën e formuar në rrugë |
| 10 | Shefat e turnit si ish-kolegë; komunikimi i katalogut korrigjues | Eseja 6: "nëse ishin ish-kolegë, kjo faqe nuk e thotë"; komunikimi i katalogut nuk pohohet |
| 11 | Pyetjet 1–10 të planit (rast tipik, intuita kundër numrit, nata vetëm, ndjekja e rekomandimit, largimi sipas kornizës, vendimi i pakthyeshëm, arsyet e largimit, ditari) | Asnjë rast nuk shpiket; esetë qëndrojnë në nivel reflektimi dhe e thonë një herë, natyrshëm, kur rasti mungon |

Gjithashtu u hoqën ose u neutralizuan gjykime personale të pakonfirmuara: kufiri i autoritetit si Night Auditor dhe si
Night Manager (eseja 4), "ato që i quaja vendime" (eseja 1), "nuk jam i paprekur nga ky tundim" (eseja 6), "nuk e
përjashtoj veten" (eseja 7), "po ta lexoja vetëm me intuitën, do të prisja" (eseja 3).
