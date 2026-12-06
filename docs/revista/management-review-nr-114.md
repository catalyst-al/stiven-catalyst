# Management Review Nr. 114 · Pushimi i shkurtër: çfarë bën një pauzë në turn

Blloku: Njerëzit. Seria e tretë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/114.js`.

Çfarë u lexua dhe si (6 dhjetor 2026):

- **Albulescu et al. (2022)**, "“Give me a break!” A systematic review and meta-analysis on the efficacy of micro-breaks
  for increasing well-being and performance", PLOS ONE 17(8): e0272460: PDF-ja e plotë e artikullit (me tabelat 1–4),
  lexuar e plotë. Pa `via`.
- **O'Neill, Baldwin, Cortese & Sinclair (2022)**, "Impact of intrawork rest breaks on doctors' performance and
  well-being: systematic review", BMJ Open 12(12): e062469: teksti i plotë në PubMed Central (PMC9756173), lexuar i plotë.
  PDF-ja e BMJ Open nuk u hap; teksti i PMC-së është i njëjti artikull. Pa `via`.
- **Folkard, Lombardi & Tucker (2005)**, "Shiftwork: Safety, Sleepiness and Sleep", Industrial Health 43: 20–23 (J-STAGE,
  PDF e plotë), lexuar i plotë. Burimi është tashmë në `sources.js` si `nightwork-folkard-2005` (Nr. 45); këtu përdoret
  vetëm pjesa për pushimet, jo shifrat e netëve dhe të gjatësisë së turnit që janë te Nr. 45. Pa `via`.
- **Direktiva 2003/88/KE**, nenet 4, 13, 17 dhe 18: teksti i Gazetës Zyrtare (PDF nga Zyra e Publikimeve, Cellar), sepse
  EUR-Lex u përgjigj bosh; lexuar e plotë. Burimi është tashmë në `sources.js` si `nightwork-wtd-2003`. Pa `via`.
- **Arbeitszeitgesetz (ArbZG)**, i gjithë ligji, me §§ 2, 4, 7 dhe 18, gesetze-im-internet.de, Stand: ndryshuar së fundi
  me Art. 52 G v. 23.10.2024: lexuar i plotë. Pa `via`.

Nuk u përdor: letra e **Tucker, Folkard & Macdonald (2003)** në The Lancet 361: 680 nuk u hap në tekst të plotë dhe nuk
është burim më vete; rezultati i saj jepet ashtu siç e raportojnë vetë dy nga autorët te Folkard et al. (2005), dhe shënimi
i faqes 3 e thotë. **Folkard & Tucker (2003)**, Occupational Medicine, dhe raporti i HSE-së **RR446** nuk u hapën (PDF e
bllokuar; faqja 404) dhe nuk hynë. Nga O'Neill et al. nuk hynë: gjumi i shkurtër (naps), joga dhe mindfulness, dhe
studimi amerikan për recetat e opioideve (para dhe pas pushimit), për të mos e mbushur faqen. Nga Albulescu et al. nuk
hynë kohëzgjatja mesatare e pushimeve dhe ndarja sipas veprimtarisë gjatë pushimit (autorët nuk gjetën dallim të qartë).
Neni 13 i direktivës përmendet shkurt edhe te Nr. 45; këtu jepet vetëm pjesa për pushimet.

Nuk përsëritet: orët pa gjumë dhe lodhja nga zgjimi i gjatë janë te Nr. 89; turnet, netët radhazi dhe gjatësia e turnit
(+13%, +27%) te Nr. 45; puna jashtë orarit dhe pushimi ditor prej njëmbëdhjetë orësh te Nr. 102. Shënimet e faqeve 3, 4
dhe 7 çojnë te këto numra.

Lidhjet: mjeti `/tools/shift-capacity/` merr për çdo turn gjatësinë, pushimet e papaguara, pushimet e paguara me
briefing-un, dhe shtesën PF&D (nevoja personale, lodhje, vonesa të pashmangshme), dhe nxjerr orët produktive për person
dhe numrin e njerëzve; karta e faqes 8 planifikon pushimet që hyjnë aty. Nuk ka ese të autorit për pushimet; numri nuk lidh
ese.

Pohime që u ndryshuan gjatë kontrollit: "dhoma pushimi të hequra" te mjekët u hoq (rishikimi flet për investime në
dhoma pushimi në Britani, jo për heqje); rreshti u bë "lodhja rëndohej nga uria dhe shqetësimi i pushimeve të humbura",
siç e thotë grupi i fokusit. Emrat e plotë të Tucker-it, Folkard-it dhe Macdonald-it u hoqën (Folkard et al. jep vetëm
inicialet). "Rezultati u përmirësua" për pushimet u la si "jo i rëndësishëm statistikisht" (d = 0,16, p = .17 në tekst,
.116 në përmbledhje dhe tabelë). Punët rutinë të zyrës (d = 0,56) u shënuan "në dy studime". "Pauzat më të shkurtra
numërohen" u lidh me § 7(1) nr. 2 (vetëm me kontratë kolektive, në punë me turne dhe në transport).

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Vetëm një studim për pushimet dhe aksidentet; lëndime industriale në një fabrikë inxhinierike; pushime 15, 45 dhe 10 min pas çdo dy orësh pune pa ndërprerje; katër periudha 30-minutëshe | Folkard et al. (2005), f. 21 | U konfirmua: "there appears to be only a single, recent study that has examined the impact of rest breaks on the risk of incidents"; "This study examined industrial injuries in an engineering plant in which breaks of 15, 45 and 10 min, respectively, were given after each period of two hours of continuous work"; "The number of incidents within each of the four 30-min periods between breaks was calculated" |
| Rreziku u rrit afërsisht në vijë të drejtë dhe u dyfishua deri në gjysmë orën e fundit para pushimit (kopertina, faqja 3) | Folkard et al. (2005), f. 21 | U konfirmua: "the risk in each 30-min period was expressed relative to that in the first 30-min period immediately following the break. The results indicated that risk increased substantially, and approximately linearly, between successive breaks such that risk had doubled by the last 30-min period before the next break" |
| E njëjta prirje ditën dhe natën, dhe në tri pjesët dyorëshe | Folkard et al. (2005), f. 21 | U konfirmua: "There was no evidence that this trend differed for the day and night shifts, or for the three successive periods of two hours of continuous work within a shift" |
| Pushimet e shkurtra e të shpeshta mund ta ulin rrezikun ndjeshëm | Folkard et al. (2005), f. 22 | U konfirmua: "the use of frequent short breaks may reduce risk substantially" |
| Studimi origjinal: Tucker, Folkard & Macdonald (2003), The Lancet | Folkard et al. (2005), ref. 7 | U konfirmua si referencë: "Tucker P, Folkard S, Macdonald I (2003) Rest breaks ..."; letra vetë nuk u lexua |
| 19 punime, 22 kampione, N = 2.335; pushime deri në 10 minuta; studime 1990 – prill 2021 | Albulescu et al. (2022), përmbledhja dhe metoda | U konfirmua: "The systematic search revealed 19 records, which resulted in 22 independent study samples (N = 2335)"; pushimet nga 8 sekonda deri në 10 minuta dhe periudha e kërkimit sipas metodës |
| Departamenti i Psikologjisë, Universiteti i Perëndimit, Timișoara | Albulescu et al. (2022), f. 1 | U konfirmua: "Department of Psychology, West University of Timişoara, Timişoara, Romania" |
| Energjia d = 0,36 (k = 9, n = 913); lodhja d = 0,35 (k = 9, n = 803); rezultati d = 0,16, jo i rëndësishëm (grafiku i faqes 4) | Albulescu et al. (2022), përmbledhja, tabela 3 | U konfirmua: "a statistically significant but small effect of micro-breaks on vigor, d = 0.36, p < .001 ... and fatigue d = 0.35, p < .001 ..., while the effect on performance was not statistically significant, d = 0.16, p = .17" |
| Efektet për energjinë dhe lodhjen ndryshuan pak nga studimi te studimi; asnjë moderator nuk i ndikoi | Albulescu et al. (2022), rezultatet | U konfirmua: "the effects on vigor (Q(8) = 13.61, p = .093; I2 = 41.21% ...) and especially on fatigue (... I2 = 0.00% ...) were quite homogenous"; "For vigor and fatigue, the results show that none of the considered moderators impacted the efficacy of micro-breaks (all ps > .050)" |
| Rreth gjysma studentë; shumica në laborator; vetëm 4 nga 22 me rrezik të ulët paragjykimi | Albulescu et al. (2022), tabela 1, metoda | U konfirmua: 11 kampione studentësh dhe 10 punonjësish (tabela 1); "Most of the studies took place in a laboratory (n = 13)"; vlerësimi i rrezikut: vetëm katër kampione "low risk" |
| Pushim më i gjatë, deri në 10 min → fitim më i madh në rezultat (b = 0,07) | Albulescu et al. (2022), rezultatet | U konfirmua: "Break duration was revealed to be one of the significant results (b = .07, p = .006, R2 = .34). Indicating that the longer the break, the more micro-break leads to a performance increase" |
| Sipas punës para pushimit: mendore d = −0,09 (jo e rëndësishme); krijuese 0,38; rutinë zyre 0,56 në dy studime | Albulescu et al. (2022), tabela 4 | U konfirmua: "Cognitive 9 -.09 ... .541"; "Clerical 2 .56 ... .047"; "Creative 3 .38 ... .006" |
| Detyrat shumë rraskapitëse mund të kërkojnë më shumë se 10 minuta | Albulescu et al. (2022), përmbledhja | U konfirmua: "for performance, recovering from highly depleting tasks may need more than 10-minute breaks" |
| Asnjë studim nuk gjeti rezultat më të dobët pas pushimit, edhe pse detyrës iu kushtua më pak kohë | Albulescu et al. (2022), diskutimi | U konfirmua: "no study found significantly decreased performance when a break was introduced between tasks, adding to the argument that even when less time is spent on the task at hand due to the time allocated for the break ..., performance does not worsen" |
| Southampton; 10.557 regjistrime; 32 punime (29 studime unike), 2002–2021; pa meta-analizë | O'Neill et al. (2022) | U konfirmua: autorët në "University of Southampton"; "the titles and abstracts of 10 557 records were assessed"; "Thirty-two papers were included in the systematic review, comprised of 29 unique studies ... and 3 follow-up studies"; studimet e përshkruara sipas temës, pa bashkim statistikor |
| Kirurgët: pushime 5-minutëshe çdo 30 min, më pak tendosje, vëmendje më e mirë, pa operacione më të gjata (faqja 6) | O'Neill et al. (2022), rezultatet | U konfirmua: "Five-minute microbreaks every 30 minutes saw improvements to musculoskeletal strain, cortisol, attention, concentration ... without prolonging the duration of a given surgery nor affecting patient outcomes" |
| Pauza 20 sekonda çdo 20 min: më pak shqetësim, lodhje muskulore, më shumë saktësi | O'Neill et al. (2022), rezultatet | U konfirmua: "20 second pauses every 20 minutes"; "Twenty-second microbreaks showed improvements to physical discomfort, muscular fatigue and accuracy" |
| Anketa e mjekëve gjermanë: pushimet më të shkurtra parashikonin aksidente në punë, jo në rrugë | O'Neill et al. (2022), rezultatet | U konfirmua: "The survey of German doctors also found that while shorter break duration was a predictor of work-related accidents, it was not a predictor of motor vehicle accident rates" |
| Zvicër: gabimet në raporte ranë pas pushimeve, efekti u dobësua gjatë javës | O'Neill et al. (2022), rezultatet | U konfirmua: "another in Switzerland showed that report errors (as a surrogate marker of fatigue) reduced after breaks, though this postbreak effect waned as the week progressed" |
| Dy studime për pushimin standard 30-minutësh, rezultate të përziera | O'Neill et al. (2022), rezultatet | U konfirmua: "quantitative studies of standard 30 min breaks, 24 25"; "A German double-blind cross-over trial saw no changes to attention, sleepiness or anxiety ..., while an Australian before/after study found breaks improved clinicians' tiredness ..." |
| Grupet e fokusit: lodhja rëndohej nga uria dhe shqetësimi i pushimeve të humbura | O'Neill et al. (2022), rezultatet | U konfirmua: "fatigue being a threat to doctors' performance ... and that this worsened with hunger or discomfort caused by missed breaks" |
| Shumica e studimeve me rrezik të lartë ose kritik paragjykimi; nuk mund të përfundohet me siguri, prirje pozitive | O'Neill et al. (2022) | U konfirmua: "with most studies being at 'critical' risk of bias"; "it is not possible to conclude with certainty whether intrawork breaks improve well-being and performance in doctors, though the existing evidence suggests a positive trend" |
| BE: mbi gjashtë orë në ditë, e drejtë për pushim; detajet me kontrata kolektive ose ligj kombëtar | Direktiva 2003/88/KE, neni 4 | U konfirmua: "where the working day is longer than six hours, every worker is entitled to a rest break, the details of which, including duration and the terms on which it is granted, shall be laid down in collective agreements or agreements between the two sides of industry or, failing that, by national legislation" |
| Modeli i punës: lehtësimi i punës monotone dhe me ritëm të caktuar, sidomos me pushime | Direktiva 2003/88/KE, neni 13 | U konfirmua: "alleviating monotonous work and work at a predetermined work-rate, depending on the type of activity, and of safety and health requirements, especially as regards breaks during working time" |
| Përjashtime | Direktiva 2003/88/KE, nenet 17, 18 | U konfirmua: nenet 17 dhe 18 lejojnë shmangie nga neni 4 me ligj ose me kontrata kolektive |
| 30 min mbi 6 deri 9 orë, 45 min mbi 9 orë, të caktuara më parë; pjesë ≥ 15 min; jo më shumë se 6 orë radhazi pa pushim | ArbZG § 4 | U konfirmua: "Die Arbeit ist durch im voraus feststehende Ruhepausen von mindestens 30 Minuten bei einer Arbeitszeit von mehr als sechs bis zu neun Stunden und 45 Minuten bei einer Arbeitszeit von mehr als neun Stunden insgesamt zu unterbrechen. Die Ruhepausen nach Satz 1 können in Zeitabschnitte von jeweils mindestens 15 Minuten aufgeteilt werden. Länger als sechs Stunden hintereinander dürfen Arbeitnehmer nicht ohne Ruhepause beschäftigt werden." |
| Pushimi nuk llogaritet si kohë pune | ArbZG § 2(1) | U konfirmua: "Arbeitszeit im Sinne dieses Gesetzes ist die Zeit vom Beginn bis zum Ende der Arbeit ohne die Ruhepausen" (në minierat nëntokësore pushimet numërohen) |
| Pauza më të shkurtra vetëm me kontratë kolektive, në punë me turne dhe në transport | ArbZG § 7(1) nr. 2 | U konfirmua: "abweichend von § 4 Satz 2 die Gesamtdauer der Ruhepausen in Schichtbetrieben und Verkehrsbetrieben auf Kurzpausen von angemessener Dauer aufzuteilen" (në tarifvertrag ose me marrëveshje mbi bazën e tij) |
| Për të miturit vlen JArbSchG | ArbZG § 18(2) | U konfirmua: "Für die Beschäftigung von Personen unter 18 Jahren gilt anstelle dieses Gesetzes das Jugendarbeitsschutzgesetz." |
| Shift Capacity: gjatësia e turnit, pushimet e papaguara, pushimet e paguara dhe briefing-u, shtesa PF&D → orë produktive për person | `src/_data/shiftCapacity.json` | U konfirmua në skedarin e mjetit: "Unpaid breaks (min)"; "Paid breaks and briefing (min)"; "PF&D allowance (%)" |
| Karta e faqes 8 (oraret, gjatësia, zëvendësimi, vendi, pauzat e shkurtra, i marrë apo i humbur); "më mirë dy orë" | Propozim i redaksisë | Interpretim, i shënuar në faqe; "më mirë dy" ndjek fabrikën te Folkard et al., nuk është kufi ligjor |
| "Pushimi e kthen në fillim një rrezik", "njeriut me siguri, punës varet nga puna", "pauza të shkurtra, të shpeshta" | Leximi i redaksisë | Interpretim, në callout me `reading: true` |
