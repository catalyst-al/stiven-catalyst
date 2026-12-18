# Management Review Nr. 151 · I gjykuar nga rezultati: paragjykimi i rezultatit

Blloku: Roli. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/151.js`.

Çfarë u lexua dhe si (18 dhjetor 2026):

- **Baron & Hershey (1988)**, "Outcome Bias in Decision Evaluation", Journal of Personality and Social Psychology 54(4),
  569–579 (doi:10.1037/0022-3514.54.4.569): artikulli i botuar, nga një kopje e hapur te bear.warrington.ufl.edu
  (sas.upenn.edu ktheu 403). U lexua i gjithi, me tabelat 1–5. Pa `via`.
- **Aiyer, Kam, Ng, Young, Shi & Feldman (2023)**, "Outcomes Affect Evaluations of Decision Quality: Replication and
  Extensions of Baron and Hershey's (1988) Outcome Bias Experiment 1", International Review of Social Psychology 36(1),
  12: teksti i plotë nga XML-ja e PubMed Central (PMC12372742). U lexua i gjithi, me tabelat. Pa `via`.
- **Gurdal, Miller & Rustichini (2013)**, "Why Blame?", Journal of Political Economy 121(6), 1205–1247: versioni i punës
  IGIER 494 i 31 gushtit 2013 nga igier.unibocconi.eu (versioni i revistës nuk u hap). U lexua i gjithi, me tabelat 1–6;
  shtojcat vetëm u shfletuan. Pa `via`.

Nuk u përdor: Gino, Moore & Bazerman (paragjykimi i rezultatit në gjykimet etike) dhe Gino, Shu & Bazerman (2010): kopjet
e HBS-së nuk u hapën, ndaj asnjë shifër prej tyre. Lefgren, Platt & Price (2015, trajnerët e basketbollit) dhe
König-Kersting et al. (2021, agjentët financiarë): nuk u gjet tekst i plotë i hapur. Asnjë emër kompanie.

Nuk përsëritet: kthimi drejt mesatares është te Nr. 82, rishikimi pas veprimit (After Action Review) te Nr. 49, kultura e
drejtë te Nr. 50, vendimet nën presion te Nr. 62. Asnjë numër dhe asnjë vëllim i traktatit nuk trajton paragjykimin e
rezultatit (u kontrollua me grep për "outcome bias", "Baron", "Hershey", "hindsight", "Ergebnis" te
`lib/weekly/issues/` dhe `lib/weekly/sources.js`). Faqja 6 lidhet me Nr. 82, faqja 7 me Nr. 49 dhe Nr. 50.

Lidhjet: mjeti `/tools/a3-report/` (`src/_data/a3Report.json`, `src/js/a3-report.js`): një problem në një faqe me
kutitë sfondi, gjendja aktuale, objektivi, shkaku rrënjësor, kundërmasat, plani dhe vijimi ("How and when will you
check... what did you find?"); kontrolli i cilësisë ka pikën "Name a root cause in the process, not a person"; disa A3 të
ruajtura në këtë shfletues. Mjeti nuk gjykon vendime; shënimi i faqes 8 e thotë. Eseja e autorit
`a-bad-decision-or-a-bad-outcome` lidhet nga faqja e mjetit.

Pohime që u ndryshuan gjatë kontrollit: "në Universitetin e Minesotës" u bë "në një laborator universitar në SHBA" (vetëm
seancat Pay dhe Pay×3 thuhet se u bënë në Minnesota). "Tabelat 2, 4 dhe 6" u bë "tabelat 2 dhe 4–6". "250 studentë të
tjerë" u bë "250 pjesëmarrës të tjerë". "Suksesi e ngriti vlerësimin më shumë se në origjinal" u hoq: autorët e
përsëritjes paralajmërojnë që madhësitë e efektit nuk krahasohen thjesht, sepse modeli ndryshoi nga brenda-subjektit në
mes-subjekteve.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Rasti: bypass, jetëgjatësia nga 65 në 70, 8% vdesin | Baron & Hershey (1988), eksp. 1 | U konfirmua: "increase his life expectancy from age 65 to age 70. However, 8% of" (pacientët vdesin nga operacioni) |
| 20 studentë, 15 raste mjekësore | Baron & Hershey (1988), eksp. 1; Aiyer et al. (2023) | U konfirmua: "Experiment 1 (original's: N = 20)"; "participants were presented with 15 cases of medical decisions in a within-participants design" |
| Vlerësimi 0,85 për sukses, −0,05 për dështim (rastet 1 dhe 2) | Baron & Hershey (1988), tabela 1 | U konfirmua nga tabela 1, shkalla: "3 = clearly correct, and the opposite decision would be inexcusable"; "—3 = incorrect and inexcusable" |
| 44% e çifteve për suksesin, 9% për dështimin, 46% të barabarta | Baron & Hershey (1988), eksp. 1 | U konfirmua: "44.3% of the 140 pairs of cases that differed only in success or"; "9.3% higher ratings were given to the case with failure, and in 46.4% equal ratings were given to the two cases" |
| Nga 8 të fundit, 7 thanë se nuk duhet, 1 i pasigurt; paragjykimi te të 7 | Baron & Hershey (1988), eksp. 1 | U konfirmua: "All but 1 subject said they should not, and 1 was unsure. The outcome bias was significant for the 7 subjects who said they should not" |
| Rrallë hapet hetim për vendime që dolën mirë | Baron & Hershey (1988), hyrja | U konfirmua: "We do not usually set up commissions of inquiry to delve into policy decisions that turn out well." |
| Rezultati mëson vetëm në një varg vendimesh të ngjashme | Baron & Hershey (1988), hyrja | U konfirmua: "This effect of outcome information can operate only within a sequence of similar decisions, not in a single decision." |
| Të kuptosh nuk mjafton; rianalizo nga këndvështrimi i vendimmarrësit | Baron & Hershey (1988), diskutimi | U konfirmua: "Mere understanding that such confusion contaminates these evaluations is not enough to eliminate it."; "it may sometimes be useful to reanalyze them from the decision maker's viewpoint at the time of the decision" |
| Tri lloje informacioni dhe shkaqet e mundshme | Baron & Hershey (1988), hyrja dhe diskutimi | U konfirmua (përmbledhje e redaksisë; rreshtat e faqes 5 janë lexim i redaksisë) |
| 692 të rritur në internet, secili një version | Aiyer et al. (2023) | U konfirmua: "with an online Amazon Mechanical Turk sample using CloudResearch (N = 692), switching from a within-participants design"; "692 participants remained" |
| Mjeku: 1,81 sukses, 0,45 dështim; pacienti: 1,76 dhe 0,90 | Aiyer et al. (2023), tabela 5 | U konfirmua: rreshti "Evaluation | 1.81 | 0.84 | 1.76 | 0.79 | 0.45 | 1.55 | 0.90 | 1.36" (mesatare dhe SD) |
| Diferenca 1,36 (d = 1,10) për mjekun, 0,86 (d = 0,77) për pacientin | Aiyer et al. (2023), rezultatet | U konfirmua: "physicians (t(263.15) = 10.16, Mdiff = 1.36, p < .001, Cohen's d = 1.10" ; "patients (t(281.42) = 7.20, Mdiff = 0.86, p < .001, Cohen's d = 0.77" |
| 44 që thanë se rezultati nuk duhet të llogaritet: 1,71 kundrejt 0,96 | Aiyer et al. (2023), rezultatet | U konfirmua: "Out of the 705 participants, 44 participants recorded an outcome importance value less than 3."; "(M = 1.71, SD = 0.61) evaluated the decisions as higher than participants in the failure (M = 0.96, SD = 1.55)" |
| Përgjegjësia 6,0 kundrejt 5,5 | Aiyer et al. (2023), rezultatet | U konfirmua: "Participants assigned more responsibility to successful outcomes (n = 344, M = 6.01, SD = 1.0) compared to failures (n = 348, M = 5.51, SD = 1.31" |
| Madhësitë e efektit nuk krahasohen thjesht me origjinalin | Aiyer et al. (2023), diskutimi | U konfirmua: "we switched the design from within-participants to between-participants, which makes such comparisons problematic" |
| Ekip me qendër në Hong Kong | Aiyer et al. (2023), afiliacionet | U konfirmua: "Department of Psychology, University of Hong Kong" |
| Deri në 15 $ të eksperimentuesit, mes agjentit dhe një të treti | Gurdal et al. (2013), dizajni | U konfirmua: "The payment to the agent and the third party was between $0 and $15 and together had to total to $15 or less."; "from an outside account that did not belong to the principal" |
| +1,67 $ pas zgjedhjes së sigurt kur llotaria humbi | Gurdal et al. (2013), tabela 2, kolona 5 | U konfirmua: "When the agent chooses the safe alternative, the lottery outcome also has a substantial and highly significant (p < 0.01) impact of $1.67" |
| +4,42 $ kur llotaria fitoi në vend që të humbiste | Gurdal et al. (2013), tabela 2 | U konfirmua: "with the difference $4.42 indicating the size of the effect of having a favorable vs. unfavorable counterfactual comparison" |
| +0,79 $ deri +1,07 $ kur pagesa kushtonte | Gurdal et al. (2013), tabelat 4–5 | U konfirmua: "leads to an extra $0.79 and $1.07 being assigned to the agent in the Pay and Pay×3 treatments respectively" |
| Rreth gjysmë dollari për çdo dollar vlerë të pritur | Gurdal et al. (2013), rezultatet | U konfirmua: "principals transfer approximately half a dollar for every dollar gain in expected value, when controlling for other factors" |
| I treti si tampon | Gurdal et al. (2013) | U konfirmua: "the third party was treated as a buffer, i.e. subjects assigned more money to the third party when they were worse off (counterfactually)" |
| Në 25 raunde efekti nuk u zbeh | Gurdal et al. (2013), tabela 6 | U konfirmua: "if anything the sensitivity to the counterfactual comparison is stronger in the final 15 periods of the Pay and Pay×3 treatments" |
| 554 pjesëmarrës, 114 partnerë me nga 10 raunde, 250 në Pay | Gurdal et al. (2013), dizajni dhe tabela 2 | U konfirmua: "A total of 554 subjects were recruited"; 1 140 vëzhgime nga 114 principalë; 140 + 110 në Pay dhe Pay×3 |
| Autorët e lexojnë si kontratë kur përpjekja nuk shihet | Gurdal et al. (2013), hyrja dhe diskutimi | U konfirmua (përmbledhje): modeli i ekspertizës së deleguar, ku pagesa sipas rezultatit është rregull optimal |
| Kutitë e faqeve, rreshtat e faqes 7, formulari i faqes 8 | — | Lexim dhe propozim i redaksisë (`reading: true`, "the editors'"); nuk janë gjetje të burimeve |
