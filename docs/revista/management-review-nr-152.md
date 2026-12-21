# Management Review Nr. 152 · Dy auditorë, një vend: sa i besueshëm është një pikëzim auditi

Blloku: KPI. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/152.js`.

Çfarë u lexua dhe si (18 dhjetor 2026):

- **Ho (2017)**, "Does Peer Review Work? An Experiment of Experimentalism", Stanford Law Review 69, 1–119: kopja përfundimtare
  e autorit nga dho.stanford.edu. U lexuan me kujdes abstrakti, hyrja dhe pjesët II.C (programi i King County), III
  (dizajni: inspektimet në çifte, takimet javore), IV (rezultatet) dhe V (kufijtë); pjesët teorike mbi eksperimentalizmin
  dhe shtojcat vetëm u shfletuan. Pa `via`.
- **Boyd, Addicott, Robertson, Ross & Walshe (2017)**, "Are inspectors' assessments reliable? Ratings of NHS acute
  hospital trust services in England", Journal of Health Services Research & Policy 22(1), 28–36
  (doi:10.1177/1355819616669736): teksti i plotë nga XML-ja e PubMed Central (PMC5207299). U lexua i gjithi, me tabelat
  1–3. Pa `via`.
- **Tuijn, van den Bergh, Robben & Janssens (2014)**, "Experimental studies to improve the reliability and validity of
  regulatory judgments on health care in the Netherlands", Journal of Evaluation in Clinical Practice 20(4), 352–361
  (doi:10.1111/jep.12136): teksti i plotë nga XML-ja e PubMed Central (PMC4282468). U lexua i gjithi, me kutitë 1–3,
  tabelat 2–4 dhe figurën 2. Pa `via`.

Nuk u përdor: një punim tjetër i Ho-s për listat e kontrollit në të njëjtin qark u shkarkua, por nuk u desh. Asnjë emër
kompanie; restorantet, spitalet dhe shtëpitë e pleqve nuk emërtohen në burime.

Nuk përsëritet: sa i shpëton një inspektori të vetëm në kontrollin vizual është te Nr. 125 (faqja 5 lidhet me të),
auditimi i zhurmës (dy vlerësues të sigurimeve për të njëjtin rast) te Nr. 20 (faqja 7), përputhja mes intervistuesve te
Nr. 65 (faqja 5), vlerësimi nga vetja, kolegët dhe shefi te Nr. 31. Asnjë numër dhe asnjë vëllim i traktatit nuk trajton
përputhjen mes inspektorëve ose auditorëve (u kontrollua me grep për "inter-rater", "kappa", "inspector", "Prüfer",
"auditor" te `lib/weekly/issues/` dhe `lib/weekly/sources.js`).

Lidhjet: mjeti `/tools/five-s-audit/` (`src/_data/fiveSAudit.json`, `src/js/five-s-audit.js`): pikë 0–4 për çdo pyetje
sipas pesë niveleve të shkruara ("Nothing in place" deri "Full standard, holds every day"); plani i auditimit i rrotullon
auditorët "so nobody audits the same area twice in a row". Mjeti nuk i krahason fletët e dy auditorëve; shënimi i faqes 8
e thotë. Eseja e autorit `6s-without-a-poster` lidhet nga faqja e mjetit.

Pohime që u ndryshuan gjatë kontrollit: "një inspektor e quajti të shkëlqyer një shërbim për të cilin do të udhëtoje 100
milje" u bë "në diskutime, i shkëlqyer u quajt…", sepse burimi thotë "often cited in discussions". "5S Audit mban një fletë
për çdo auditim" u hoq (nuk u kontrollua). Ho u kalua nga "lexuar i plotë" te "lexuar pjesërisht" (shtojcat vetëm u
shfletuan). Te grupet me pesë veta u përdor 0,35 nga tabela 1 për inspektorët e vetëm, jo 0,34 nga zbritja 0,55 − 0,21.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Në 60% të 378 inspektimeve të përbashkëta nuk u pajtuan | Ho (2017), III.A | U konfirmua: "While overall point totals were positively correlated across 378 peer review inspections, inspectors disagreed on code implementation 60% of the time." |
| 1,7 pika mospajtimi dhe 6,3 pikë diferencë; baza 1,6 shkelje dhe 13 pikë; rivizita në 35 pikë të kuqe | Ho (2017), III.A | U konfirmua: "On average, inspectors disagreed over 1.7 code items and exhibited an average absolute score difference of 6.3 points. Given that the baseline number of violations and points are 1.6 and 13, respectively, and that the return threshold is 35 red points" |
| Autori e quan të pamundshme që King County të jetë përjashtim | Ho (2017), III.A | U konfirmua: "it is highly unlikely that this result is unique to King County" |
| Njëri drejton, tjetri ndjek; secili plotëson formularin vetëm | Ho (2017), II.C (B) | U konfirmua: "The non-lead inspector was instructed to shadow the other inspector"; "Each inspector was then required to independently fill out the inspection form and note violations observed. After submitting separate forms" |
| Restorante me rrezik të lartë, jashtë zonave të vetë inspektorëve | Ho (2017), II.C (B) | U konfirmua: "we assigned only risk III (high risk) establishments to be subject to peer review inspections"; "a pair could not be assigned to the home areas of either member" |
| Partner i ri çdo javë | Ho (2017), II.C (B) | U konfirmua: "we randomly paired members of the peer review group each week"; "we restricted any repeat pairs" |
| Gjysma e stafit me short; një ditë në javë; takime javore; provë katërmujore | Ho (2017), hyrja | U konfirmua: "an intensive, four-month RCT"; "We randomly assigned half of the health inspectors into a peer review program, where inspectors spent a full day each week engaging in peer review inspections and participated in weekly training sessions" |
| Foto dhe shënime udhëzuese në takime | Ho (2017), II.C (C) | U konfirmua: "we used photographs of tough scenarios to generate discussion"; "guidance memoranda" |
| 1,8 kundrejt mbi 10 pikë të kuqe; rivizitat 0,4%–13%; rrotullimi nuk shpjegon | Ho (2017), II.C | U konfirmua: "One inspector had an average of 1.8 red points per inspection, compared to ten inspectors with averages of over 10 red points. The percentage of return visits ranged from 0.4% to 13%. A historical analysis showed that area rotations did not have substantial effects" |
| Pajtimi i plotë 35% → 51%; diferenca 7,3 → 4,7 | Ho (2017), III.A | U konfirmua: "Score differences decreased from an average of 7.3 in the first six weeks to an average of 4.7 in the last six weeks"; "increased from 35% in the first six weeks to 51% in the last six weeks" |
| +19%: 1,83 pikë të kuqe mbi bazën 9,7 | Ho (2017), III.B, tabela 3 | U konfirmua: "relative to a baseline of 9.7 points"; "a treatment effect of 1.83, which constitutes a 19% gain from the baseline" |
| Shpërndarja mes inspektorëve 35–48% e bazës | Ho (2017), III.B | U konfirmua: "the interinspector variance with peer review is 35% to 48% of the baseline" |
| Rritja nga ata që shënonin pak; 90% kundrejt 36% | Ho (2017), IV | U konfirmua: "increases in inspection scores were driven primarily by employees who previously cited violations at low rates"; "found no red violations in 90% of inspections (compared to 36% of inspections by others in the same establishments)" |
| Mbi 28 000 inspektime; 17 inspektorë në terren për grup; efektet nuk ndahen | Ho (2017), V | U konfirmua: "we examined some 28,000 inspections"; "only from seventeen frontline inspectors in each group"; "We hence cannot disentangle the effects of training or peer review visits." |
| 286 inspektorë, 10 raste, janar–mars 2014, 65% përgjigje | Boyd et al. (2017), metodat | U konfirmua: "from January 2014 to March 2014"; "Two hundred and eighty-six individuals (response rate 65%) allocated domains and ratings to all 10 vignettes." |
| Shkalla me katër shkallë dhe pesë fusha | Boyd et al. (2017), hyrja | U konfirmua: "five domains (safety, effectiveness, caring, responsiveness and leadership), using a four-point scale (outstanding, good, requires improvement and inadequate)" |
| Vlerësimi më i shpeshtë: 87%, 84%, 77%, 50%, 48% | Boyd et al. (2017), tabela 1 | U konfirmua: rreshtat V1 "Interpreting services are easily accessible" PA 87%; V9 "Systems ensure that medical patients remain under the care of the medical team" 84%; V6 "Nurses undertake hourly rounds" 77%; V8 "40% of staff are not up to date with their mandatory training" 50%; V4 "Managers are developing a plan to address bullying" 48% |
| Trajnimi: 45% i papranueshëm, 54% kërkon përmirësim; ngacmimi: 51% dhe 48% | Boyd et al. (2017), tabela 1 dhe teksti | U konfirmua: V8 "45.2% | 54.4%"; "vignette V4 was rated 'Requires Improvement' by 51% and 'Good' by 48%" |
| Pajtimi për fushën më i ulët se për vlerësimin (49% kundrejt 61%) | Boyd et al. (2017), tabela 1 | U konfirmua: "Overall agreement | … | 49% | 0.35 | … | 61% | 0.79" |
| Grupet me pesë: 0,55 për fushën, kundrejt 0,35 | Boyd et al. (2017), rezultatet | U konfirmua: "Overall Ka was estimated to be 0.55 for groups of five inspectors (95% CI: 0.33, 0.75); 0.21 higher than for individuals"; grupet u simuluan: "We used these data to simulate the ratings that might be produced by teams of inspectors" |
| Profesioni dhe përvoja shpjeguan pak; përvoja ndonjëherë solli më shumë mospajtim | Boyd et al. (2017), rezultatet dhe diskutimi | U konfirmua: "Such factors account for only a small proportion of the variance"; "greater experience produced more disagreement in some instances" |
| "I shkëlqyer" si shërbim për të cilin udhëton 100 milje | Boyd et al. (2017), intervistat | U konfirmua: "defining an 'Outstanding' service as one you would be willing to travel 100 miles to receive" ("often cited in discussions") |
| Inspektorët krahasojnë me vendet që njohin | Boyd et al. (2017), intervistat | U konfirmua: "relative to the performance of other NHS hospitals, of which inspectors had varying amounts of experience" |
| Kappa/alfa heq pajtimin e rastësishëm | Boyd et al. (2017), metodat | U konfirmua: përqindja e pajtimit "has limitations"; "Ka produces similar results to other commonly used chance-corrected indices" |
| 25 inspektorë, 16 raste, shtëpi pleqsh, Holandë | Tuijn et al. (2014), metodat | U konfirmua: "We randomly assigned the inspectors (n = 25)"; "examined 16 identical cases"; "risk-based supervision of nursing home care in the Netherlands" |
| Burimet e mospajtimit: kurrë "pa rrezik", besimi te institucioni, çast apo prirje, hollësi apo kryesoret | Tuijn et al. (2014), kutia 3 | U konfirmua: "Some inspectors object to scoring 'no risk', and never assign this score."; "Some inspectors prefer the strategy of building credits with an institution, and do not assign the score 'very high risk'"; "Some inspectors think of a regulatory visit as an instantaneous sample; others think of it as part of the long-term developments"; "Some inspectors focus on details, whereas others focus on the main points." |
| Takimi: 15 nga 25; duhej të pajtoheshin për renditjen e rasteve | Tuijn et al. (2014), metodat | U konfirmua: "Of the 25 inspectors, 15 inspectors attended the consensus meeting"; "the inspectors had to reach consensus about the order of two sets of four cases" |
| Besueshmëria 0,47 · 0,48 · 0,59 dhe 0,35 · 0,40 · 0,54 | Tuijn et al. (2014), tabela 3 | U konfirmua: "the reliability is estimated as 0.47 if the unadjusted instrument is used"; "increases to 0.48"; "has increased to 0.59"; plagët nga shtypja: "0.35 (35); 0.35", "0.35 (40); 0.40", "0.35 (54); 0.54" |
| Fitimi nga më shumë inspektorë pakësohet pas tre | Tuijn et al. (2014), figura 2 | U konfirmua: "the effect of the increase of inspectors declines after three inspectors" |
| Kutitë e faqeve, grupimi i faqes 5, formulari i faqes 8 | — | Lexim dhe propozim i redaksisë (`reading: true`, "the editors'"); nuk janë gjetje të burimeve |
