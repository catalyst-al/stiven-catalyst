# Management Review Nr. 188 · Një notë nga shumë: si vendosin peshat

Blloku: KPI. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/188.js`.

Çfarë u lexua dhe si (22 dhjetor 2026):

- **Barclay, Dixon-Woods dhe Lyratzopoulos (2022)**, JAMA Health Forum: teksti i plotë me tabelat nga PubMed Central
  (PMC9107028). Pa `via`.
- **Pollock, Ubl, Devkaran dhe Dowdy (2025)**, JAMA Network Open: teksti i plotë nga PubMed Central (PMC12232183), pa
  suplementet. Pa `via`.
- **Barclay, Dixon-Woods dhe Lyratzopoulos (2019)**, "The problem with composite indicators", BMJ Quality & Safety: teksti i plotë
  nga PubMed Central (PMC6559782). Pa `via`.
- **Austin et al. (2019)**, BMC Medical Research Methodology: teksti i plotë nga PubMed Central (PMC6595591). Pa `via`.
- **OECD dhe JRC (2008)**, Handbook on Constructing Composite Indicators: PDF-ja nga oecd.org; u lexuan hyrja dhe i gjithë kapitulli
  1 (faqet 13–43), jo kapitulli 2 dhe pjesa teknike. Karta e burimit thotë "(chapter 1)" dhe citohet vetëm ai kapitull. Pa `via`.
- **UNDP (2025)**, shënimet teknike të Human Development Report 2025: PDF-ja nga hdr.undp.org; u lexua i gjithë shënimi 1, që është
  ai që emërton karta. Pa `via`.

Crossref nuk tregon tërheqje ose korrigjime për katër artikujt.

Çfarë nuk u përdor dhe pse: Jacobs, Goddard dhe Smith (2005, York) nuk u hap si raport; Emmert et al. (2024, PMC11283427) u shkarkua,
por nuk u lexua i plotë; Bilimoria dhe Austin et al. (2015) nuk u lexuan, sepse Barclay et al. (2022) përdorin metodën më të re.

Nuk përsëritet: Balanced Scorecard është te Nr. 17, dashboard-et te Nr. 37, Goodhart te Nr. 43, yjet në internet te Nr. 108, numrat
e vegjël te Nr. 128, peshat e standardizimit sipas moshës te Nr. 132, dy auditorë te Nr. 152, mesataret te Nr. 162.

Lidhjet: mjeti `/tools/site-compare/` (`src/_data/siteCompare.json`, `src/js/site-compare.js`): te renditja "On each compared rate the
best ranked site gets 100 points and the worst 0, the others in between by their place"; "A site's score is the mean of its points";
"Rates and averages are ranked; counts are not"; minimume vëllimi për çdo normë. Pra pesha të barabarta dhe vende, jo largësi; faqja 8 e
thotë hapur. Eseja `kpis-the-team-trusts` (përkufizim i qartë, përgjegjësi e drejtë, veprim).

Pohime që u ndryshuan gjatë kontrollit: ideja fillestare "peshat e vendosin renditjen" u zbut: te Barclay et al. peshat e barabarta
lëvizën më pak nga tri ndryshimet, shkalla më shumë, ndaj faqja 4 quhet "Shkalla lëviz më shumë se pesha". Te ndryshimi i
grupimit baza është 3.323 spitale, jo 3.339, prandaj grafiku thotë "rreth 3.300". "Peshat e barabarta janë neutrale" u hoq (OECD:
nuk do të thotë "pa pesha"). Te Austin et al. "përbërja e rrit besueshmërinë" u bë "kryesisht kur pjesët lëvizin bashkë".

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| 3.339 spitale, 49 matje, pesë fusha | Barclay et al. 2022 | U konfirmua: "assigned a rating to 3339 US hospitals in 2021"; "How to Group the 49 Individual Measures Into Higher-Level Domains"; "5 domains of quality" |
| Peshat 22% × 4 dhe 12% | Barclay et al. 2022 | U konfirmua: "assigns a weight of 0.22 to the 4 outcome domains (mortality, safety, readmission, and patient experience) and a weight of 0.12 to the single-process domain (timely and effective care)" |
| Asnjë standard i pranuar për peshat | Barclay et al. 2022 | U konfirmua: "there is no uniformly accepted standard to justify their suitability" |
| Peshat e barabarta: 24,5% ndryshojnë yjet, 2,6 vende | Barclay et al. 2022, tabela 2 | U konfirmua: "On average, hospital ranks changed by just 2.6 centiles, yet 24% of hospitals received a different rating."; tabela: 24.5 (23.0-26.0) |
| 1,9% e pesë yjeve humbin një yll; te dy yjet 35,8% ndryshojnë | Barclay et al. 2022, tabela 2 | U konfirmua: 5 Stars "1.9 (0.9-3.9)", të gjitha te 4 yje; 2 Stars "35.8 (32.6-39.1)" |
| Shkalla 55,4%, grupimi 31,9% | Barclay et al. 2022, tabela 2 | U konfirmua: "55.4 (53.7-57.1)"; "31.9 (30.3-33.5)" (3323 spitale) |
| Të gjitha bashkë: mesatarisht 51,8%, zakonisht një yll | Barclay et al. 2022 | U konfirmua: "on average half of hospitals (51.8%; IQR, 44.2%-59.7%) were assigned a different star rating from that produced by the current specification, usually into an adjacent star category" |
| 151 minuta: 0 ose 99 nga 100 | Barclay et al. 2022, Methods | U konfirmua: "would receive a score of 0 (on a scale from −3 to +3)"; "a time of 151 minutes gave a score of 99 out of 100" |
| Fqinjët nuk duhen marrë si të ndryshëm | Barclay et al. 2022, Discussion | U konfirmua: "differences between adjacent categories should not be assumed to be meaningful" |
| Dhjetë hapa | OECD/JRC 2008, kapitulli 1 | U konfirmua: "following an “ideal sequence” of ten steps" |
| Peshat janë gjykime vlere | OECD/JRC 2008, 1.6 | U konfirmua: "Regardless of which method is used, weights are essentially value judgements." |
| Peshat e barabarta mund të fshehin mungesën e bazës | OECD/JRC 2008, 1.6 | U konfirmua: "could also disguise the absence of a statistical or an empirical basis"; "equal weighting does not mean “no weights”" |
| Kompensimi: një mungesë mbulohet nga një tepricë | OECD/JRC 2008, 1.6 | U konfirmua: "A deficit in one dimension can thus be offset (compensated) by a surplus in another." |
| Të dhënat që mungojnë, brezat dhe pragjet | Barclay et al. 2019 | U konfirmua: "The thresholds used to band performance are typically arbitrary"; "schemes often use ad hoc methods to handle missing measures" |
| Indeksi i Zhvillimit Njerëzor si mesatare gjeometrike | UNDP 2025, shënimi teknik 1 | U konfirmua: "The HDI is the geometric mean of the three dimensional indices" |
| Benini: 0,628, 0,396, 0,550 → 0,515 | UNDP 2025, shënimi teknik 1 | U konfirmua: "Example: Benin (2023 HDI)", (0.628 . 0.396 . 0.550)1/3 = 0.515 |
| Mesatarja e thjeshtë 0,525 | redaksia | Llogaritje: (0,628 + 0,396 + 0,550) ÷ 3 = 0,5247 |
| 2.700 spitale, 45 matje, 100.000 peshime | Pollock et al. 2025 | U konfirmua: "244 of 2700 hospitals (9.0%)"; "20 of 45 measures"; "100 000 simulations with randomly generated measure weightings" |
| 47,7% të paktën një herë | Pollock et al. 2025 | U konfirmua: "1287 of 2700 hospitals (47.7%) achieved excellence in at least 1 simulation" |
| 9,0% në të paktën gjysmën | Pollock et al. 2025 | U konfirmua: "a total of 244 of 2700 hospitals (9.0%) met the study definition of reliable excellence" |
| 207 nga 335, 34 nga 727, 3 nga 799 | Pollock et al. 2025 | U konfirmua: "207 of 335 5-star hospitals (61.8%)"; "34 of 727 4-star hospitals (4.7%) and 3 of 799 3-star hospitals (0.4%)" |
| Asnjë spital më i miri as në gjysmën e matjeve | Pollock et al. 2025 | U konfirmua: "was 20 of 45 measures, and the median (IQR) was 3 (2-5)" |
| Treguesi i përbashkët dallon më mirë kryesisht kur pjesët lidhen | Austin et al. 2019 | U konfirmua: "When the correlation was greater than or equal to 0.50, then the composite ordinal indicator had greater rankability than that of the three binary indicators in 100% of the scenarios."; me 0,25 në 50%, me 0,10 në 17% |
| Pa lidhje, kurrë më mirë se të tria | Austin et al. 2019 | U konfirmua: "When the correlation was negative or equal to zero, then the composite ordinal indicator never had greater rankability than that of each of the three binary indicators." |
| Gjashtë probleme; analiza ndjeshmërie të raportuara | Barclay et al. 2019 | U konfirmua: "we outline six common problems associated with composite indicators"; "Sensitivity analyses should investigate whether reasonable alternative methods would substantially alter organisational rankings, and the results of these analyses should be reported." (pa numrat e referencave) |
| Shembulli A dhe B | redaksia | I sajuar, i shënuar si i tillë. 50/25/25: A 45 + 15 + 17,5 = 77,5; B 35 + 21 + 20 = 76,0. Të barabarta: A 220 ÷ 3 = 73,3; B 234 ÷ 3 = 78,0. |
| Gjashtë vendimet, katër provat, karta | redaksia | Zgjedhje dhe propozim i redaksisë, i nxjerrë nga hapat e OECD-së; nuk është provuar. |
