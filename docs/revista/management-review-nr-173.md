# Management Review Nr. 173 · Nënkontraktimi: çfarë nuk thotë çmimi më i ulët

Blloku: Strategjia. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/173.js`.

Çfarë u lexua dhe si (22 dhjetor 2026):

- **Toffolutti, Reeves, McKee & Stuckler (2017)**, "Outsourcing cleaning services increases MRSA incidence: Evidence from
  126 English acute trusts", Social Science & Medicine 174, 64–69: teksti i plotë me tabelat nga PubMed Central
  (PMC5267843, përmes NCBI efetch). Shtojca në internet (web appendix) nuk u lexua. Pa `via`.
- **Goldschmidt & Schmieder (2015)**, "The Rise of Domestic Outsourcing and the Evolution of the German Wage Structure", IZA
  Discussion Paper 9194: PDF-ja nga docs.iza.org, teksti kryesor dhe tabelat 1–5. Shtojca nuk u lexua. U botua më vonë në
  Quarterly Journal of Economics (2017); ne citojmë versionin e 2015-s. Pa `via`.
- **Dube & Kaplan (2008)**, "Does Outsourcing Reduce Wages in the Low Wage Service Occupations?", dokument pune, UC Berkeley:
  PDF-ja nga eScholarship, e plotë me tabelat. U botua në ILR Review (2010); ne citojmë dokumentin e punës. Pa `via`.
- **Andersson & Jordahl (2011)**, "Outsourcing Public Services: Ownership, Competition, Quality and Contracting", IFN Working
  Paper 874: PDF-ja nga ifn.se, teksti i plotë me tabelat 1–4. Është rishikim; studimet që përmend jepen siç i raporton. Pa `via`.

Çfarë nuk u përdor dhe pse: Hart, Shleifer & Vishny (1997) dhe Elkomy, Cookson & Jones (2019) nuk u gjetën të hapura; Vrangbæk,
Petersen & Hjelmar (rishikim për punonjësit) u shkarkua, por nuk u lexua dhe nuk citohet; ligjet gjermane për përgjegjësinë e
porositësit (AEntG § 14, MiLoG § 13) nuk u hapën në gesetze-im-internet.de, prandaj numri nuk thotë asgjë për to. Studimi i
Dancer et al. (2009) për një pastrues shtesë përmendet te Toffolutti, por nuk u përdor.

Nuk përsëritet: mallkimi i fituesit (Nr. 163) dhe paga me copë (Nr. 113) përmenden vetëm si drejtim në shënime. Kontraktorët te
Nr. 150 janë për bllokimin e makinave. Asnjë kompani nuk përmendet me emër.

Lidhjet: mjeti `/tools/cost-of-quality/` (`src/_data/costOfQuality.json`): modeli PAF (parandalim, kontroll, dështim i brendshëm,
dështim i jashtëm), çdo rresht si orë × tarifë, numër × kosto ose shumë fikse, i kthyer në muaj dhe vit. Mjeti nuk krahason
oferta; shënimi i faqes 8 e thotë. Nuk ka ese të autorit për temën.

Pohime që u ndryshuan gjatë kontrollit: "nënkontraktimi e rrit MRSA-në" (titulli i burimit) u bë "regjistruan më shumë MRSA",
sepse studimi është vëzhgues dhe autorët nuk e përjashtojnë efektin e përzgjedhjes. "Fuqi negociuese" te Dube & Kaplan u bë "pjesë e
fitimeve të firmës", sepse autorët flasin për "rents". Përqindjet gjermane janë ato që autorët japin në tekst (17%, 12%, 3%, 26%);
tabela 2 jep log-pikë (−0,17; −0,12; −0,036 dhe −0,028; −0,26). Nuk u shkrua se rezultati i Andersson & Jordahl kundërshtohet nga
studimi i spitaleve; thuhet se të dyja mund të jenë të vërteta, si lexim i redaksisë.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| 126 grupe, 51 me firmë të jashtme, 75 vetë, 2010–2014 | Toffolutti 2017 | U konfirmua: "our final analytical sample includes 126 acute Trusts. Of these 51 outsourced cleaning and 75 retained it in-house"; "All data were for the years 2010–2014" |
| −£236 për shtrat në vit; £2.894 kundrejt £3.130 | Toffolutti 2017 | U konfirmua: "outsourced Trusts have a lower cost of cleaning per bed of about £236 per bed per year"; "about £2,894, while … in-house counterpart is about £3130" |
| +0,22 raste MRSA për 100.000 ditë-shtrat; 1,32 kundrejt 1,10 | Toffolutti 2017 | U konfirmua: "outsourcing is still associated with 0.22 more cases of MRSA bacteraemia per 100,000 bed-days (95% CI: 0.04 to 0.39" dhe vlerat e parashikuara 1.32 dhe 1.10 |
| Pak më pak pastrues për shtrat | Toffolutti 2017 | U konfirmua: "employ fewer cleaning staff, by about −0.006 people (95% CI: −0.008 to −0.001)" |
| Larja e duarve: 63% kundrejt 68%, pa përshtatje | Toffolutti 2017 | U konfirmua: "63.0% of staff who work in Trusts with outsourced cleaning services report that hand-washing materials are always available compared with 68.0% in Trusts with in-house cleaning"; e përshtatur 61.3 dhe 62.7 |
| Nuk mund të bëhet llogaria e plotë ekonomike | Toffolutti 2017 | U konfirmua: "it is not possible to conduct a full economic analysis because of an absence of comprehensive data on the nature and severity of the entire range of infections associated with poor cleaning, any additional deaths, the additional cost of treatment" |
| 92 grupe të çiftuara: 0,29; modeli i përzgjedhjes 0,26, jo i rëndësishëm | Toffolutti 2017 | U konfirmua: teksti dhe tabelat (0.29, 95% CI 0.17–0.37; Heckman 0.26, SE 0.33) |
| Efekti i përzgjedhjes nuk përjashtohet | Toffolutti 2017 | U konfirmua: "we cannot be sure that the Healthcare Commission data exclude a selection effect" |
| Paga më e ulët: pastrim 17%, siguri 12%, ushqim dhe logjistikë 3% | Goldschmidt & Schmieder 2015 | U konfirmua: "Cleaning workers face the largest losses from being outsourced, a deficit of 17%, while security workers face a 12% loss. Food and logistics workers at business services firms have wages that are about 3% lower" |
| Agjencia: 26%, çdo profesion | Goldschmidt & Schmieder 2015 | U konfirmua: "working for a temp agency is associated with a 26% wage penalty"; tabela 2: "individuals in any occupation" |
| I njëjti person në kohë; vende pune me 50+; pa restorante e hotele | Goldschmidt & Schmieder 2015 | U konfirmua: tabela 2, shënimet: "All regressions in Panel C control for individual fixed effects"; "working at establishments with at least 50 workers"; "Food workers employed at restaurants and hotels are omitted" |
| Rreth 10% dhe 1.700 euro më pak brenda 3 vjetësh, të paktën 10 vjet | Goldschmidt & Schmieder 2015 | U konfirmua: "within 3 years after the outsourcing event the outsourced workers are earning approximately 1700 euros less than the non-outsourced group, a difference of about 10% of earnings. These differences are persistent, lasting for at least 10 years" |
| Pas 3 vjetësh 77% kundrejt 85% në të njëjtën punë | Goldschmidt & Schmieder 2015 | U konfirmua: "3 years after outsourcing, 77% of outsourced workers and 85% of non-outsourced workers remain at the same job" |
| Një pjesë është organizim më i mirë | Goldschmidt & Schmieder 2015 | U konfirmua: "outsourcing also made the provision of these kinds of labor services more efficient" |
| Katër shkallët e kontratës dhe shembujt | Andersson & Jordahl 2011 | U konfirmua: "perfectly contractible. Garbage-collection…"; "Road maintenance and transportation exemplify this … punctuality in transportation, provide garbled measures"; "observable but unverifiable … employment placement services"; shkalla 4 credence goods |
| Mbeturinat: kosto më e ulët pa humbje cilësie | Andersson & Jordahl 2011 | U konfirmua: "The empirical studies are concordant and demonstrate that outsourcing of garbage collection reduces costs without loss of quality" |
| Kujdesi rezidencial për të rinj: kosto më e lartë, cilësi më e ulët | Andersson & Jordahl 2011 | U konfirmua: tabela 2: "Costs increase and quality decrease" |
| Pastrimi: kursime me cilësi të paktën të njëjtë | Andersson & Jordahl 2011 | U konfirmua: tabela 2: "Cost savings whilst at least maintaining ex post quality" |
| Përgjithësisht kosto më e ulët pa dëmtuar cilësinë | Andersson & Jordahl 2011 | U konfirmua: "public sector outsourcing generally reduces costs without hurting quality" |
| Kostot e blerjes dhe rreziku i mosdorëzimit | Andersson & Jordahl 2011 | U konfirmua: "to include all of the transaction costs that a contract gives rise to, including the costs stemming from the risk that the contractor fails to deliver"; "tendering costs, legal fees, and the ongoing transaction costs associated with contract management" |
| Shumica krahasojnë vetëm pagesën me koston e brendshme; kosto të shmangshme dhe jo | Andersson & Jordahl 2011 | U konfirmua: "Most empirical studies compare contracted payments with costs for in-house production in a rather nontransparent way"; "distinguish between avoidable and unavoidable costs" |
| Asnjë studim me ndryshim ekzogjen | Andersson & Jordahl 2011 | U konfirmua: "no published study has managed to make use of plausibly exogenous variation in outsourcing" |
| Sigurimi shëndetësor: 23,6% kundrejt 49,4%; 38,0% kundrejt 59,8% | Dube & Kaplan 2008 | U konfirmua: "59.8% of in-house security guards had ESI coverage, in contrast to 38.0% of their outsourced counterparts … Of all in-house janitors, 49.4% have ESI coverage, as compared to 23.6%". Kolona e rojave në tabelën 2 ka një gabim shtypi; u mor teksti |
| Pagat: 4–7% pastrues, 8–24% roja | Dube & Kaplan 2008 | U konfirmua: "between 4% and 7% for janitors and between 8% and 24% for guards" |
| Nuk e shpjegojnë përfitimet, orët, aftësitë, dega | Dube & Kaplan 2008 | U konfirmua: "not due to compensating differentials for higher benefits or lower hours, skill differences, or the type of industries which outsource" |
| Humbje e një pjese të fitimeve të firmës | Dube & Kaplan 2008 | U konfirmua: "outsourcing has reduced labor market rents for workers" |
| Tre callout-et, emrat e shkurtër të shkallëve, lista e matjes, tre muajt, karta e faqes 8 | Redaksia | Interpretim i redaksisë, i shënuar në faqe |
