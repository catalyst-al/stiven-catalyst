# Management Review Nr. 161 · Vlerësimi dhe vlerësuesi

Blloku: Roli. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/161.js`.

Çfarë u lexua dhe si (21 dhjetor 2026):

- **Frederiksen, Kahn & Lange (2020)**, "Supervisors and Performance Management Systems", Journal of Political Economy
  128(6), 2123–2187: dorëshkrimi i pranuar i autorëve (post-print) në portalin e Universitetit të Aarhus-it, që sipas
  fletës së parë është i njëjtë në përmbajtje me versionin e botuar. U lexuan me kujdes seksionet 1 (hyrja), 2 (firma,
  të dhënat, tabelat 1–3, figura 1), 4.3 (performanca objektive, tabela 7) dhe 6 (përfundimi, me shënimin 54); modeli
  (seksioni 3), pjesa tjetër e seksionit 4, seksioni 5 dhe shtojcat vetëm u shfletuan. Pa `via`; karta e burimit dhe
  shënimi i faqes e thonë se u lexua dorëshkrimi.
- **McManus, Thompson & Mollon (2006)**, "Assessment of examiner leniency and stringency ('hawk-dove effect') in the
  MRCP(UK) clinical examination (PACES) using multi-facet Rasch modelling", BMC Medical Education 6, 42: teksti i plotë
  nga XML-ja e PubMed Central (PMC1569374). U lexua i gjithi, me tabelat 1–2. Pa `via`.
- **Pier et al. (2018)**, "Low agreement among reviewers evaluating the same NIH grant applications", PNAS 115(12),
  2952–2957: teksti i plotë nga faqja e PubMed Central (PMC5866547; XML-ja e PMC-së kishte vetëm abstraktin). U lexua i
  gjithi, me tabelën 1 dhe metodat; Shtojca SI nuk u lexua. Pa `via`.
- **Sattler et al. (2015)**, "Grant Peer Review: Improving Inter-Rater Reliability with Training", PLoS ONE 10(6),
  e0130450: teksti i plotë nga XML-ja e PubMed Central (PMC4468126). U lexua i gjithi. Pa `via`.

Ndryshimi i temës brenda bllokut: tema e planifikuar ishte "Vlerësimi thotë më shumë për vlerësuesin", me Scullen, Mount
& Goff (2000) si burim kryesor. Ajo shifër (62% dhe 53% e variancës nga vetë vlerësuesi) dhe ajo fjali janë tashmë te
Nr. 19. Numri u ndërtua prandaj mbi burime të tjera dhe me një pyetje tjetër: sa varet vlerësimi nga ai që e jep, dhe
pse kjo nuk është vetëm butësi (Frederiksen et al.). Titulli u bë "Vlerësimi dhe vlerësuesi".

Nuk u përdor: Scullen, Mount & Goff (2000), sepse është te Nr. 19; Hoffman et al. (2010) dhe Mount, Judge, Scullen et
al. (1998), pa kopje të hapur; versioni NBER i Frederiksen et al. (w23351), sepse nber.org ktheu 403 (u përdor
dorëshkrimi i Aarhus-it); kopja IZA DP 10725 nga ULB Bonn, e shkarkuar por jo e nevojshme. Fogelholm et al. (2012) dhe
Cole, Cole & Simon (1981), të përmendur nga Pier, nuk u kërkuan.

Nuk përsëritet: varianca e vlerësimeve 360° (Scullen et al.) është te Nr. 19; sa pak pajtohen vlerësuesit për
udhëheqjen (Harms & Credé) te Nr. 31; pajtimi mes auditorëve dhe koeficientët kappa/alfa te Nr. 152; vlerësimi i
potencialit dhe takimi i kalibrimit te Nr. 127. U kontrollua me grep për "rater", "Scullen", "leniency", "hawk",
"calibrat" te `lib/weekly/issues/` dhe `lib/weekly/sources.js`. Asnjë nga katër burimet nuk ishte në `sources.js`.

Lidhjet: mjeti `/tools/skills-matrix/` (`src/_data/skillsMatrix.json`): pesë nivele ("Not trained", "In training",
"With support", "Independent", "Can train"), secili me një shënim në një rresht, dhe teksti i kontrollit "{trainee} does
{task} alone at level {level}, signed off by {trainer}". Mjeti nuk mban vlerësime performance ose paga; shënimi i faqes 8
e thotë. Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "43 recensentë me përvojë" u bë "43 studiues të kancerit me financim nga NIH"
(ashtu i përshkruan metoda); "secilën e lexuan tre ose më shumë" u bë "nga dy deri në katër", sepse analiza merr vetëm
recensentët kryesorë; "kërkesat e refuzuara" u bë "të refuzuara fillimisht", sepse të nëntat u financuan pas
riparaqitjes. "Gjysma pa videon" u bë "një grup i zgjedhur me short": artikulli nuk thotë sa veta ishin në secilin grup.
"Një kandidat në 25" mori "rreth" (4,1%). Frederiksen et al. nuk thonë se butësia nuk luan rol: shënimi i faqes e thotë
("nuk e përjashtojnë pak butësi"). Pesë rreshtat e modelit dhe karta janë të redaksisë.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Një firmë e madhe shërbimesh në Skandinavi, 2004–2014, rreth 13.000 punonjës | Frederiksen et al. (2020), 2.1 | U konfirmua: "personnel data covering the domestic workforce of a large Scandinavian service sector firm between 2004 and 2014"; "the firm employed about 13,000 workers" |
| Çdo vit një vlerësim nga 1 në 5 nga eprori | Frederiksen et al. (2020), 2.1–2.2 | U konfirmua: "each worker receives a rating from a supervisor"; "The rating is meant to describe overall performance in a given year"; "The performance ratings range from 1 (unsatisfactory) to 5 (outstanding)" |
| 91% e vlerësimeve 3 ose 4 | Frederiksen et al. (2020), 2.2, tabela 1 | U konfirmua: "91 percent of ratings are either a 3 or a 4" (0,508 + 0,402) |
| 85.269 vjet-person të vlerësuar | Frederiksen et al. (2020), 2.2 | U konfirmua: "Our estimation sample consists of 85,269 full-time worker-year observations" |
| Njerëzit ndërronin eprorë shpesh | Frederiksen et al. (2020), 2.3 | U konfirmua: "the average employee had 3.3 (s.d. of 1.5) different supervisors. Only 10% of those observed for at least 2 years are rated by the same supervisor" |
| +35 pikë mundësi për 4 ose 5, percentili 90 kundrejt 10, me supozimin e shpërndarjes normale | Frederiksen et al. (2020), 2.3 | U konfirmua: "a move from the 10th to the 90th percentile in the distribution of φs, assuming that φs is normally distributed, is associated with a 35 percentage point increase in the probability of receiving a passing grade"; "pass" = "1 if the rating is 4 or 5" |
| 6–12% e pagës së një viti, vlerë e tanishme gjatë karrierës në firmë | Frederiksen et al. (2020), abstrakti, 1 | U konfirmua: "matching to a high rater (90th percentile) relative to a low rater (10th percentile) for just one year results in an increase in the present discounted value of earnings equivalent to 6-12 percent of an annual salary"; "present discounted value of lifetime earnings at the firm" |
| Degët e vlerësuesve bujarë renditen më lart në KPI-të e firmës | Frederiksen et al. (2020), 1, 2.2, 4.3 | U konfirmua: "teams managed by high raters tend to outperform those managed by low raters on a set of objective criteria available at the branch level"; "rankings of branches within peer-groups ... based on a set of Key Performance Indicators" |
| Vetë vlerësuesit paguhen më shumë; stafi i vlerëson më mirë | Frederiksen et al. (2020), 1, 6 | U konfirmua: "higher raters earn more themselves"; "workers matched to higher raters self-report that they are more satisfied with their immediate supervisors"; "give them better ratings on bottom-up evaluations" |
| Dallimet pasqyrojnë, të paktën pjesërisht, menaxhim më të mirë; paralajmërim kundër kurbës | Frederiksen et al. (2020), 1, 6 | U konfirmua: "supervisor heterogeneity stems, at least in part, from real differences in managerial ability"; "force supervisors to grade their employees on a curve. However, our work cautions against such practices." |
| Nuk e përjashtojnë butësinë | Frederiksen et al. (2020), shënimi 54 | U konfirmua: "We can not rule out that leniency bias contributes to the heterogeneity ... but we can rule out that heterogeneity in leniency bias alone sustains the variation" |
| Dy ekzaminues e shohin kandidatin njëkohësisht dhe vënë notë veçmas, pa diskutim | McManus et al. (2006), hyrja, metodat | U konfirmua: "The two examiners observe the identical clinical encounter at the same time"; "each of whom marks entirely independently of the other examiner, and there is no conferring or discussion" |
| 142.030 nota, 10.145 kandidatë, 1.259 ekzaminues, 2001–2004 | McManus et al. (2006), abstrakti, rezultatet | U konfirmua: "taken between June 2001 and March 2004 by 10,145 candidates"; "a total of 1,259 examiners, resulting in a total of 142,030 marks" |
| 87% kandidatët, 12% ekzaminuesit, 1% stacionet | McManus et al. (2006), rezultatet | U konfirmua: "87% of the systematic variance in the marks is due to differences in candidates, 12% due to differences in examiners, and 1% due to differences in station type" |
| Katër nivele, nga rënie e qartë te kalim i qartë | McManus et al. (2006), metodat | U konfirmua: "four categories (Clear Pass, Pass, Fail, Clear Fail)" |
| 95,9% pa ndryshim; 263 (2,6%) do kalonin; 156 (1,5%) do binin | McManus et al. (2006), rezultatet | U konfirmua: "the outcome for 95.9% of candidates would be unchanged"; "263 candidates (2.6%) who failed using the raw mark criterion would have passed using adjusted marks, and 156 candidates (1.5%) who currently have passed the examination would have failed" |
| Më shumë kandidatë të ekzaminuar, pak më të rreptë; pa dallim burra/gra | McManus et al. (2006), rezultatet | U konfirmua: "Examiners who had examined more candidates tended to be somewhat more stringent"; "There was no significant sex difference in the multivariate analysis" |
| Rreptësia e shpërndarë normalisht, jo dy klasa | McManus et al. (2006), rezultatet | U konfirmua: "stringency is normally distributed, and refutes any simple differentiation of examiners into two separate classes"; krahasimi me gjatësinë e trupit është i autorëve: "neither tall nor short" |
| Korrelacioni 0,598 mes dy periudhave, ekzaminues me 200+ kandidatë | McManus et al. (2006), rezultatet | U konfirmua: "For these 157 examiners, the correlation between the stringency measures in the two periods was 0.598" |
| Gabimi standard 0,19 pas 50, 0,09 pas 200 kandidatëve | McManus et al. (2006), rezultatet | U konfirmua: "An examiner who has assessed 50 candidates has a standard error of about 0.19 ... .09 after examining 200 candidates" |
| Modeli Rasch lë jashtë ndërveprimet; pjesët me kujdes | McManus et al. (2006), diskutimi | U konfirmua: "FACETS ... cannot consider variance due to interaction effects"; "the estimates provided in this paper of total variance, and the contribution of various facets, may be inaccurate, and should be treated with care" |
| Dy autorë punonin për bordin e provimit | McManus et al. (2006), interesat | U konfirmua: "MT and JM are employees of the MRCP(UK)"; ICM "is Educational Advisor to the MRCP(UK)" |
| 43 studiues kanceri me financim NIH, 25 kërkesa të vërteta onkologjike | Pier et al. (2018), hyrja, metodat | U konfirmua: "We recruited 43 oncology researchers"; "investigators who had received an R01 award from the National Cancer Institute"; "25 oncology grant applications submitted to NIH as R01s" |
| Çdo kërkesë nga dy deri në katër recensentë kryesorë; 83 vlerësime | Pier et al. (2018) | U konfirmua: "we obtained 83 ratings and critiques from 43 primary reviewers evaluating 25 grant applications"; "every application was evaluated by between two and four reviewers" |
| Pajtimi (ICC) 0; si 83 kërkesa të ndryshme | Pier et al. (2018), rezultatet | U konfirmua: "The ICC turned out to be 0 [P = 1.0, 95% CI (0, 0.14)] for the ratings"; "our data had the same structure as if we had used 83 different grant applications" |
| Alfa e Krippendorff-it 0,024; 0,7 e pranueshme | Pier et al. (2018), rezultatet | U konfirmua: "Values above 0.7 are generally considered acceptable"; "[α = 0.024, 95% CI (−0.047, 0.093)]" |
| Çdo recensent i qëndrueshëm; nuk pajtohen si përkthehen dobësitë në notë | Pier et al. (2018), rezultatet | U konfirmua: "reviewers have internal standards that they apply consistently"; "reviewers do not agree on how a given number of weaknesses should be translated into ... a numeric rating" |
| Të financuarat menjëherë nuk u vlerësuan më mirë se të refuzuarat fillimisht | Pier et al. (2018) | U konfirmua: "our reviewers rated unfunded applications just as positively as funded applications (P = 0.58)"; 9 "funded only after subsequent resubmission", u përdor versioni i parë i pafinancuar |
| Studim i vogël, fuqi e kufizuar | Pier et al. (2018), kufizimet | U konfirmua: "our study has a relatively small sample size, which means that our statistical models are somewhat underpowered" |
| 75 profesorë të shëndetit publik, katër përshkrime, shkalla me 9 pikë e NIH | Sattler et al. (2015) | U konfirmua: "The participants were 75 ... Public Health professors"; "assigned a rating scale score to four proposal summary descriptions"; "NIH 9-point grant rating scale" |
| Caktim me short; video 11 minuta për kuptimin e çdo pike | Sattler et al. (2015) | U konfirmua: "a randomized trial in which participants were randomly assigned"; "an 11 minute professional quality training program video"; "the meaning of each value on the NIH 9-point rating scale" |
| 74% kundrejt 35% nota të sakta | Sattler et al. (2015), rezultatet | U konfirmua: "(74% vs. 35%, respectively, linear regression, p < .05)" |
| Pajtimi 0,61 → 0,89 | Sattler et al. (2015), rezultatet | U konfirmua: "(ricc = 0.89; 0.71–0.99 95% CI) than the no training program condition (ricc = 0.61; 0.32–0.96 95% CI)" |
| Me përvojë fituan po aq; thoshin se e njihnin shkallën | Sattler et al. (2015) | U konfirmua: "Reviewer experience had no direct influence and did not interact with the video condition"; "experienced reviewers reported that they were more familiar with the NIH rating scale (M = 4.5 ...)" |
| Përshkrime, jo projekte të vërteta; rasti më i mirë | Sattler et al. (2015), diskutimi | U konfirmua: "Participants did not review research proposals"; "our results probably reflect a best-case scenario" |
| Skills Matrix: pesë nivele me përkufizim dhe nënshkrim | `src/_data/skillsMatrix.json` | U konfirmua: "levels" me pesë emra dhe "note"; "signed off by {trainer}" |
| Modeli me pesë rreshta, leximet, rreshtat e matjes dhe karta | Redaksia | Interpretim i redaksisë, i shënuar me `reading: true` dhe në shënimet e faqeve; karta është propozim, jo kërkim |
