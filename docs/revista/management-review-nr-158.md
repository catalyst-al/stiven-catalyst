# Management Review Nr. 158 · Rrota me dhëmbë: kur tejkalimi i objektivit ngre të ardhshmin

Blloku: KPI. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/158.js`.

Çfarë u lexua dhe si (18 dhjetor 2026):

- **Bellemare & Shearer (2014)**, "Measuring Ratchet Effects within a Firm: Evidence from a Field Experiment Varying
  Contractual Commitment", IZA Discussion Paper 8214, maj 2014: PDF-ja nga kopja e bibliotekës së Universitetit të
  Bonn-it (docs.iza.org ktheu 403). U lexua i gjithi, me tabelat 1–3. Pa `via`.
- **Brahm & Poblete (2018)**, "Incentives and Ratcheting in a Multiproduct Firm: A Field Experiment", Management
  Science 64(10), 4552–4571 (doi:10.1287/mnsc.2017.2861): dorëshkrimi i pranuar nga repozitori i University of
  Cambridge. U lexua i gjithi, me tabelat dhe figurat. Pa `via`.
- **Indjejikian, Matějka, Merchant & Van der Stede**, "Earnings Targets and Annual Bonus Incentives", version pune i 12
  janarit 2012 (PDF-ja e një seminari në Bocconi): u lexua i gjithi, me tabelat 1–6. Versioni i botuar në The
  Accounting Review 89(4), 2014 (doi:10.2308/accr-50732), nuk u lexua; faqja e shënon këtë. Pa `via`.

Nuk u përdor: Weitzman (1980), Bouwens & Kroos (2011), Charness, Kuhn & Villeval (2011) dhe Leone & Rock (2002) nuk
kishin kopje që hapej e plotë (JSTOR, Elsevier, NBER, IZA dhe HAL u bllokuan ose kërkuan hyrje); asnjë shifër prej tyre.
Matějka, Mahlendorf & Schäffer (Management Science, 2024) u gjet, por nuk u hap. Citimi i Mathewson-it (1931) te Brahm &
Poblete është dorë e dytë dhe nuk përdoret. Firma e pijeve në Kili ka emër në studim; numri nuk e emërton ("a large
Chilean beverage company"). Firma e mbjelljes së pemëve nuk ka emër as në studim. Asnjë emër tjetër kompanie.

Nuk përsëritet: rrota me dhëmbë përmendet vetëm kalimthi te Nr. 43 (ligji i Goodhart-it, rreshti "Ratchet" dhe një
shënim te karta); shënimi i faqes 3 lidh atje. Objektivat me numra të rrumbullakët janë te Nr. 122, paga sipas
rezultatit te Nr. 113; shënimi i faqes 5 lidh të dyja. Asnjë numër dhe asnjë vëllim i traktatit nuk i përdor këto burime
(u kontrollua me grep për "ratchet", "Ratschen", "Bellemare", "Brahm", "Indjejikian", "Weitzman" te `lib/weekly/` dhe
`src/content`).

Lidhjet: mjeti `/tools/hoshin-kanri/` (`src/_data/hoshinKanri.json`, `src/js/hoshin-kanri.js`): çdo metrikë me pikë
nisjeje dhe objektiv për fund viti, dymbëdhjetë objektiva mujorë "twelve equal steps from the baseline to the annual
target", dhe catchball: "The level below proposes how it will reach a priority, the level above answers". Mjeti nuk
thotë si caktohet objektivi i vitit tjetër; karta e faqes 8 e shton këtë. Nuk ka ese të autorit për temën; numri nuk
lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "objektivat me fitim zero ishin më të vështirët" u bë "më të vështirë se
objektivat me fitim: 31% kundrejt 52%", sepse objektivat me humbje kishin 22% dhe ndryshimi me zeron nuk ishte i
rëndësishëm. "Kompani private amerikane" u hoq: studimi thotë anëtarë të AICPA-s dhe 73% kompani private, pa vendin.
Rënia në parcelën e shkurtër jepet si 15,25% nga regresioni; rënia e papërpunuar atje nuk ishte e rëndësishme
(Mann-Whitney), dhe faqja e thotë. Hyrja e studimit jep "15% versus 30%" për dy parcelat, ndërsa regresioni jep 15,25%
dhe 39,6%; numri përdor regresionin dhe "deri në 39,6%". Kohëzgjatja e parcelës së shkurtër jepet në studim si 5 dhe 6
ditë; shënimi i faqes 4 e thotë. Rezultati kryesor i Brahm & Poblete jepet me kufizimin e tij: p = 0,07 njëanësh, 0,14
dyanësh pas korrigjimit për pak mbikëqyrës. Tabela 5 e Indjejikian et al. titullohet "OLS" ndërsa teksti thotë regresion
mediane; nga kjo tabelë merret vetëm p = 0,15 i tekstit.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Mbjellësit paguhen për pemë, tarifa sipas tokës; zakonisht menaxheri e kontrollon dhe e fikson | Bellemare & Shearer 2014, hyrja | U konfirmua: "the piece rate paid to workers is determined as a function of the conditions on the terrain"; "These conditions are typically sampled by the manager before planting begins. The firm then commits to the piece-rate" |
| Qershor 2010, dy parcela; menaxheri tha se nuk i kishte parë | Bellemare & Shearer 2014, seksioni 2 | U konfirmua: "both planted in June, 2010"; "the workers were told by the manager that he had not yet viewed the block in detail" |
| 16 cent; krahasim pas 2–3 ditësh me parcelën e ngjashme; rritje për gjithë parcelën | Bellemare & Shearer 2014, seksioni 2 | U konfirmua: "piece rate was $0.16 per tree"; "would check production levels after 2 or 3 days and would increase the piece rate if average production was below that observed on the control block; the increased piece rate would then apply (retroactively)" |
| Toka në fakt e njëjtë; mbjellësit nuk e dinin | Bellemare & Shearer 2014 | U konfirmua: "the control and treatment blocks had been chosen by the manager as representing identical planting conditions"; "workers were unaware that they were participating in an experiment" |
| 15 mbjellës, 5 ditë; 8 mbjellës, 10 ditë | Bellemare & Shearer 2014, seksioni 2 | U konfirmua: "Block L was planted by 8 planters and was scheduled to be planted over a period of 10 days. Block S had 15 planters ... 5 days" (hyrja thotë "6 days on the small block") |
| 1.667 → 1.566; 1.821 → 1.246; pas rritjes 1.910 dhe 1.650 | Bellemare & Shearer 2014, tabela 1 | U konfirmua: "Average trees planted 1667.167 1565.833 1910.472 1821.406 1245.556 1649.762" |
| Ditët: 2 dhe 2 në parcelën e shkurtër; 5 dhe 3 në të gjatën | Bellemare & Shearer 2014, seksioni 3 | U konfirmua: "control and trial periods lasted two consecutive days"; "lasted 5, 3, and 10 days respectively" |
| Rritja në 20 cent | Bellemare & Shearer 2014, seksioni 3 | U konfirmua: "increased retroactively to 0.20$ during the post treatment period" |
| Parcela e shkurtër: rënia e papërpunuar jo e rëndësishme | Bellemare & Shearer 2014, seksioni 3 | U konfirmua: "A Mann-Whitney test suggests that this drop is not significant" |
| −19% gjithsej; −15,25% e shkurtra; −39,6% e gjata; me efekte fikse dhe motin | Bellemare & Shearer 2014, seksioni 3 dhe tabela 2 | U konfirmua: "an average of 359 trees per planter per day. This represents a 19% productivity decrease"; "15.25% relative to the control period"; "a decrease in productivity of of 39.6%"; temperatura dhe reshjet në model |
| E gjata: rënie që nga dita e parë | Bellemare & Shearer 2014, seksioni 3 | U konfirmua: "workers on the long block withheld output during the first day of trial (by 544 trees)" |
| E gjata pas rritjes mbeti nën ditët me tarifë fikse | Bellemare & Shearer 2014, seksioni 3 | U konfirmua: "the level of productivity during the post trial period remained significantly below productivity during the control period" |
| Angazhimi dhe rotacioni e dobësojnë | Bellemare & Shearer 2014, përfundimi | U konfirmua: "contractual commitment and worker turnover can be effective"; "Rotating workers breaks the feedback from current output to future contracts" |
| Kompani e madhe pijesh në Kili; 53 shitës; katër rajone | Brahm & Poblete 2018 | U konfirmua: "53 salespersons from a Chilean beverage company"; rajonet Antofagasta, Calama, Valdivia, Temuco |
| 55% e pagës mujore nga objektivat | Brahm & Poblete 2018, konteksti | U konfirmua: "On average, 55% of the monthly wage of the sales force is a monetary incentive based on sales goal attainment" |
| Gusht–shtator 2013, ±15% rastësisht, e kundërta në shtator | Brahm & Poblete 2018, dizajni | U konfirmua: "August and September, of 2013"; "we randomly assigned an exogenous variation of plus or minus 15%"; shtatori me ndryshimin e kundërt |
| Askujt nuk iu tha | Brahm & Poblete 2018, shënimi 14 | U konfirmua: "natural field experiment in which the subject pool did not know that they were subject of an experiment" |
| 25 muaj; mbikëqyrësit bartën 13% deri 100%, mesatarisht 60% | Brahm & Poblete 2018, seksioni 5.2 | U konfirmua: "from period 1 (Jul-11) to 25 (Jul-13)"; "Goal ratcheting goes from a minimum of 13% to a maximum of 100%"; "The average level of goal ratcheting is 60%" |
| Bartja = pjesa e tejkalimit ose mungesës në objektivin e ardhshëm | Brahm & Poblete 2018, ekuacionet 6–8 | U konfirmua: ndryshimi i objektivit regresohet mbi (Sales − Goal)/Goal të muajit të kaluar |
| Nëntë mbikëqyrës në muajt e eksperimentit | Brahm & Poblete 2018 | U konfirmua: "at any point in time we have only 9 supervisors"; "we have 9 supervisor" |
| Mesatarisht asnjë ndryshim; efektet anulohen | Brahm & Poblete 2018, hyrja | U konfirmua: "salespersons show no reaction to a change in incentives on average"; "the direct and strategic effects move in opposite directions and cancel each other" |
| −10,4% pa bartje; +7,3% me bartje 100% | Brahm & Poblete 2018, rezultatet | U konfirmua: "When there is no ratchet, a 10% increase in the ratio of goals produces a decrease in the ratio of sales of 10.4%"; "when ratchet is 100%, a 10% increase in the ratio of goals produces an increase in the ratio of sales of 7.3%" |
| p = 0,07 njëanësh, 0,14 dyanësh | Brahm & Poblete 2018, rezultatet | U konfirmua: "a p-value of this coefficient of 0.14 (two-sided) and 0.07 (one-sided)" |
| Viti i parë: si të mos kishte rrotë | Brahm & Poblete 2018, hyrja | U konfirmua: "During their first year in the company, workers behave in a way consistent with ignoring (or not understanding) goal ratcheting" |
| Anketë konfidenciale, maj–korrik 2009; 666 njësi; 73% kompani private | Indjejikian et al. 2012 | U konfirmua: "confidential survey"; "conducted during May–July 2009"; "666 entities"; "About 73% of the 666 entities are private" |
| Të anketuarit: shumica drejtorë financiarë | Indjejikian et al. 2012 | U konfirmua: "(10%), CFOs (63%) or other financial executives reporting directly to a CFO (23%)" |
| 54% e humbën objektivin e 2008-ës | Indjejikian et al. 2012 | U konfirmua: "54% of our sample" dështuan; T08FAIL mesatarja 0,54 |
| Mundësia e vetëvlerësuar | Indjejikian et al. 2012, metodat | U konfirmua: "respondents' estimates of the likelihood that they meet their earnings targets"; "how likely is it that you will meet your 2009 bonus targets?" |
| 70% / 50% / 62,5% / 40%, mediana; N gjithsej 594 | Indjejikian et al. 2012, tabela 4 | U konfirmua: "70.0% 193"; "50.0% 119"; "62.5% 82"; "40.0% 200"; "Total ... 50.0% 594" |
| Ndarja te mediana e fitimit ndaj shitjeve | Indjejikian et al. 2012, tabela 4 | U konfirmua: "well-performing entities with above-median 2008 return on sales" |
| Më fitimprurësit rrallë e ngrenë pas tejkalimit, e ulin pas mungesës; të tjerët e kundërta | Indjejikian et al. 2012, abstrakti | U konfirmua: "well-performing firms commonly reduce earnings targets when executives fail to meet their prior-year target but rarely increase targets. Conversely ... poorly-performing firms commonly increase earnings targets when executives meet or exceed their prior-year target but rarely decrease targets" |
| 13% mbajtën objektivin; 7% vunë rezultatin e 2008-ës | Indjejikian et al. 2012 | U konfirmua: "86 of the 666 entities (13%) set the same earnings target in 2009 as in 2008, 45 (7%) set 2009 earnings target equal to 2008 actual earnings" |
| Objektivat zero: 31% kundrejt 52% për objektivat me fitim | Indjejikian et al. 2012, tabela 3 | U konfirmua: "the average likelihood of achieving 2009 targets is 31% for the group with zero 2009 earnings targets, which is significantly lower than 52% reported for the profit group" |
| Në mostrën e bashkuar pak rrotë (p = 0,15) | Indjejikian et al. 2012, tabela 5 | U konfirmua: "Column (1) provides little or no evidence of target ratcheting"; "only weakly related (p=0.15)" |
| Hoshin Kanri: pika e nisjes, objektivi, 12 hapa të barabartë, catchball | `src/_data/hoshinKanri.json`, `src/js/hoshin-kanri.js` | U konfirmua: "twelve equal steps from the baseline to the annual target"; "The level below proposes how it will reach a priority, the level above answers" |
| Thirrjet e leximit, rreshtat e modelit, karta | Redaksia | Interpretim i shënuar: `reading: true`, "Rows grouped by the editors" dhe "the editors' proposal ... It has not been tested" |
