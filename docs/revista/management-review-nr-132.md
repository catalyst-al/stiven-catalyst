# Management Review Nr. 132 · Paradoksi i Simpsonit: totali që kthehet përmbys

Blloku: KPI. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/132.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **von Kügelgen, Gresele & Schölkopf (2021)**, "Simpson's Paradox in COVID-19 Case Fatality Rates: A Mediation
  Analysis of Age-Related Causal Effects", IEEE Transactions on Artificial Intelligence 2(1):18–27
  (doi:10.1109/TAI.2021.3073088), CC BY: teksti i plotë nga NCBI (PMC8791436, XML), dhe versioni arXiv 2005.07180v3
  (PDF, me pdftotext) për tabelat III–IV dhe shtojcën me llogaritjen e efekteve (−0,8 / +3,3 / 2,2). I njëjti artikull,
  i lexuar i plotë. Pa `via`.
- **Pearl (2014)**, "Understanding Simpson's Paradox", The American Statistician 68(1):8–13; u lexua raporti teknik
  R-414 i UCLA-s (dhjetor 2013, ftp.cs.ucla.edu), i plotë. Pa `via`.
- **Eurostat (2013)**, "Revision of the European Standard Population: Report of Eurostat's task force", Methodologies
  and Working papers (doi:10.2785/11470): PDF-ja, 121 faqe; teksti kryesor (f. 1–22), shtojca A (standardi i 1976-ës)
  dhe shtojca F (standardi i propozuar) të lexuara plotësisht; shtojcat B–E (grafikë dhe tabela sipas vendeve) vetëm
  të shfletuara. Asnjë shifër nuk merret nga B–E. Pa `via`.

Nuk u përdor: Charig et al. (1986, BMJ, gurët e veshkave; PMC vetëm skanim, BMJ e bllokuar), Julious & Mullee (1994,
BMJ; skanim, vetëm përmbledhja), Bickel et al. (1975, Science, pranimet në Berkeley; pa kopje të hapur), Marang-van de
Mheen & Shojania (2014, BMJ Quality & Safety; e bllokuar), Hernán, Clayton & Keiding (2011, IJE; e bllokuar) dhe vetë
Simpson (1951). Asnjë shifër e tyre nuk hyri. Shembulli i depos në faqen 8 është i shpikur dhe e thotë.

Nuk përsëritet: një përmbysje me numra hipotetikë (94/110 = 85,5% kundrejt 100/120 = 83,3%) është te Vëllimi 6 i
traktatit (kurthi i KPI-ve, kapitulli V); shënimi i faqes 4 e thotë. Numrat e vegjël janë te Nr. 128 (shënimi i faqes
3), ndryshimi relativ dhe absolut te Nr. 118, kthimi drejt mesatares te Nr. 82. Asnjë numër i mëparshëm nuk përdor
von Kügelgen, Pearl 2014 ose standardin evropian të popullsisë (u kontrollua me grep te `lib/weekly/issues/`,
`lib/weekly/sources.js` dhe `lib/treatise/volumes/`).

Lidhjet: mjeti `/tools/delay-analyzer/` (`src/_data/delayAnalyzer.json`, `src/js/delay-analyzer.js`) regjistron çdo
linjë me datën, turnin ("Early", "Late", "Night"), oraret e planifikuara dhe reale dhe arsyen, dhe tregon pjesën e
linjave të vonuara për çdo turn ("Share of each shift's routes that arrived late"), pranë totalit. Karta e faqes 8 është
propozim i redaksisë, e pashprovuar. Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "Italia më e ulët në çdo grupmoshë" u bë "në çdo grupmoshë me vdekje", sepse
te 0–9 vjeç të dy vendet kanë 0% (tabela III shkruan për Kinën "0/0" te 0–9, me sa duket gabim shtypi; numri nuk e
përdor). "Rreth 3.000 raste italiane nën 40 vjeç" u bë 894, shuma e tabelës III (43 + 85 + 296 + 470). Mosha
mediane 45,4 / 38,4 është e popullsisë, jo e rasteve. "Mbi gjysma / nën një e treta e rasteve 60+" janë shuma të
redaksisë nga tabela IV (57,5% dhe 31,2%), dhe shënimi e thotë. Rregulli i Pearl-it nuk u shkrua si "para veprimit →
tabela e ndarë", sepse Pearl thotë që koha vetëm nuk vendos; u përdor kriteri "back-door". Standardi i ri quhet në
raport "proposed EU-27 + EFTA standard population" (nga parashikimet 2011–30); grafiku e quan "2013". 79% vlen për
standardin 2011–30; përmbysja e kancerit në CY, EE, LT, LV vlen për standardin provë 2010, dhe numri e thotë kështu.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Italia më e ulët në çdo grupmoshë, më e lartë në total | von Kügelgen 2021, përmbledhja | U konfirmua: "comparing a large-scale study from China (February 17) with early reports from Italy (March 9), we find that cfrs are lower in Italy for every age group, but higher overall." |
| Shkaku: përzierja e moshave | von Kügelgen 2021, përmbledhja | U konfirmua: "This phenomenon is explained by a stark difference in case demographic between the two countries." |
| Totali 4,4% (357/8.026) dhe 2,3% (1.023/44.672) | von Kügelgen 2021, tabela III | U konfirmua: rreshti "Total" Itali 4.4 (357/8026), Kinë 2.3 (1023/44672) |
| 50–59: 0,2% (3/1.453) kundrejt 1,3% | von Kügelgen 2021, tabela III | U konfirmua: Itali 0.2 (3/1453), Kinë 1.3 (130/10008) |
| 60–69: 2,5% kundrejt 3,6% | von Kügelgen 2021, tabela III | U konfirmua: Itali 2.5 (37/1471), Kinë 3.6 (309/8583) |
| 70–79: 6,4% kundrejt 8,0% | von Kügelgen 2021, tabela III | U konfirmua: Itali 6.4 (114/1785), Kinë 8.0 (312/3918) |
| 80+: 13,2% (202/1.532) kundrejt 14,8% | von Kügelgen 2021, tabela III | U konfirmua: Itali 13.2 (202/1532), Kinë 14.8 (208/1408) |
| 40–49: 0,1% kundrejt 0,4%; nën 40 Italia 0%, Kina 0,2% nga 10 vjeç | von Kügelgen 2021, tabela III | U konfirmua: 40–49 Itali 0.1 (1/891), Kinë 0.4 (38/8571); Itali 0% (0/43), (0/85), (0/296), (0/470) te 0–9 deri 30–39; Kinë 0.2% (1/549), (7/3,619), (18/7,600) te 10–39; 0–9 Kinë "0% (0/0)" |
| 80+: 18,4% e rasteve në Itali, 3,2% në Kinë | von Kügelgen 2021, tabela IV | U konfirmua: pjesa e rasteve ≥80 Itali 18.4, Kinë 3.2 |
| 60+: 57,5% / 31,2% | von Kügelgen 2021, tabela IV | Shumë e redaksisë: Itali 17.7 + 21.4 + 18.4; Kinë 19.2 + 8.8 + 3.2 |
| Mosha mediane 45,4 / 38,4, testimi, kontaktet mes brezave | von Kügelgen 2021, seksioni II | U konfirmua: "the Italian population in general is older than the Chinese one with median ages of 45.4 and 38.4, respectively, but additional factors, such as different testing strategies and patterns, in the social contacts among older and younger generations… may also play a role." |
| Efekti i drejtpërdrejtë −0,8 pikë | von Kügelgen 2021 (arXiv v3, shtojca) | U konfirmua: "using the Italian approach (i.e., the CFRs for Italy from Table III) would lead to a reduction in total CFR of ≈ 0.8%" |
| Efekti përmes moshës +3,3 pikë | von Kügelgen 2021 (arXiv v3, shtojca) | U konfirmua: "changing only the case demographic to that from Italy would lead to a substantial increase in total CFR in China of about 3.3%" |
| Totali 2,2 pikë; pjesët nuk mblidhen | von Kügelgen 2021 (arXiv v3, shtojca) | U konfirmua: "TCE China→Italy = 2.2% ≠ −0.8% + 3.3% = NDE + NIE … indicating that some level of moderation or interaction is present." |
| Efekti i drejtpërdrejtë ndryshon shenjë në mes të marsit; shembja e sistemit shëndetësor | von Kügelgen 2021, përmbledhja | U konfirmua: "we discover a sign reversal of the direct causal effect in mid-March, which temporally aligns with the reported collapse of the healthcare system in parts of the country." |
| Efekti i moshës mes 3 dhe 3,5 | von Kügelgen 2021, seksioni V | U konfirmua: "remains largely constant over time, fluctuating between 3% and 3.5%" |
| Rastet e konfirmuara varen nga testimi | von Kügelgen 2021 | U konfirmua: "the use of cfr data may be problematic due to selection bias from differences in testing" |
| 756.004 raste, 11 vende, Diamond Princess | von Kügelgen 2021, seksioni V | U konfirmua: "The dataset includes 756 004 cases and 68 508 fatalities" (11 vende dhe "the Diamond Princess cruise ship") |
| Simpson 1951; Cohen & Nagel 1934; Blyth 1972 | Pearl 2014, hyrja | U konfirmua: "Sign reversal was first noted by Cohen and Nagel (1934) and then by Blyth (1972) who labeled the reversal “paradox,”" |
| Përmbysja aritmetikë, paradoksi befasi | Pearl 2014, 2.1 | U konfirmua: "we must first distinguish between “Simpson's reversal” and “Simpson's paradox”; the former being an arithmetic phenomenon in the calculus of proportions, the latter a psychological phenomenon that evokes surprise and disbelief." |
| E sigurta (sure-thing) | Pearl 2014 | U konfirmua: "An action A that increases the probability of an event B in each subpopulation (of C) must also increase the probability of B in the population as a whole, provided that the action does not change the distribution of the subpopulations." |
| Gjinia → tabela e ndarë; presioni i gjakut → totali | Pearl 2014 | U konfirmua: "the third variable (Plant Height) was affected by the treatment (Plant Color) as opposed to Gender which is a pre-treatment confounder. (See an isomorphic model in Fig. 1(b), where Blood-pressure replacing Plant-Height.)" |
| Koha vetëm nuk vendos; kriteri back-door | Pearl 2014 | U konfirmua: "turns out to be rather insensitive to temporal information, nor does it hinge critically on whether or not the third variable is affected by the treatment. It involves a simple graphical condition called “back-door”" |
| Ndonjëherë asnjëra tabelë | Pearl 2014 | U konfirmua: "in certain models the correct answer may not lie in either the disaggregated or the aggregated data." |
| Duhani dhe notat | Pearl 2014 | U konfirmua: "students who smoke get higher grades, however, if we adjust for age, the opposite is true in every age group… If we further adjust for parent income, we find that smoking predicts higher grades again" |
| Standardizimi, metodë kryesore | Eurostat 2013, f. 1 | U konfirmua: "Age standardization is one of the key methods to control for different age distributions among populations or over time." |
| 100.000, mesatare e papeshuar, 2011–30 | Eurostat 2013 | U konfirmua: "the unweighted average of the individual populations of all countries"; "The use of the standard based on the 2011-30 population projections is recommended."; "total standard population should remain at 100 000" |
| Peshat 1976: 10–14 7.000; 50–54 7.000; 70–74 3.000; 80–84 1.000 | Eurostat 2013, shtojca A | U konfirmua: "European standard population (Waterhouse et al., 1976)" me 10-14 7 000, 50-54 7 000, 70-74 3 000, 80-84 1 000 |
| Peshat e reja: 10–14 5.500; 50–54 7.000; 70–74 5.000; 80–84 2.500 | Eurostat 2013, shtojca F | U konfirmua: "Proposed EU-27 + EFTA standard population" me 10-14 5 500, 50-54 7 000, 70-74 5 000, 80-84 2 500 |
| 79% më e lartë | Eurostat 2013 | U konfirmua: "Standardized rates using the 2011-30 standard are on average some 79 % higher than equivalents using the 1976 ESP." |
| Renditja e vendeve nuk ndryshon ndjeshëm | Eurostat 2013 | U konfirmua: "the rank order of countries does not change significantly" |
| Kanceri në CY, EE, LT, LV | Eurostat 2013 | U konfirmua: "the trend for neoplasms in CY, EE, LT and LV decreased over time using the 1976 ESP but increased slightly using the 2010 standard." |
| Shembulli i depos (90/100, 20/40; 38/40, 60/100) | Redaksia | I shpikur, i shënuar si i tillë; aritmetika: 110/140 = 78,6%, 98/140 = 70,0% |
| Karta me pesë pika | Redaksia | Lexim i redaksisë, i shënuar si propozim i pashprovuar |
