# Management Review Nr. 172 · Dy kurba që ngjiten bashkë: lidhja nuk është shkak

Blloku: KPI. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/172.js`.

Çfarë u lexua dhe si (22 dhjetor 2026):

- **Höfer, Przyrembel & Verleger (2004)**, "New evidence for the Theory of the Stork", Paediatric and Perinatal Epidemiology 18,
  88–92: faqet e revistës, të plota, nga një kopje mësimore e Stanfordit. Artikulli është me humor; shifrat janë të vërteta. Pa `via`.
- **Gordon, Zettelmeyer, Bhargava & Chapsky (2018)**, "A Comparison of Approaches to Advertising Measurement", versioni i 12
  prillit 2018 nga Kellogg: teksti kryesor i plotë, me tabelat 1–6. Shtojca online (grafikët e studimeve të veçanta) dhe versioni i
  revistës (Marketing Science, 2019) nuk u lexuan; asnjë shifër nuk merret prej tyre. Pa `via`.
- **Seifert, Harrington, Michal & Shah (2022)**, "Causal theory error in college students' understanding of science studies",
  Cognitive Research: teksti i plotë nga PubMed Central (PMC8755867), me shtojcat 1–4. Pa `via`.
- **Blake, Nosko & Tadelis (2014)**, "Consumer Heterogeneity and Paid Search Effectiveness", versioni i 12 gushtit 2014 (Econometrica,
  2015): teksti i plotë me shtojcën, nga faqja e autorit në Berkeley. Versioni i shtypur nuk u lexua. Pa `via`.

Çfarë nuk u përdor dhe pse: Messerli (2012), çokollata dhe çmimet Nobel (i mbyllur); Matthews (2000) për lejlekët në Evropë dhe
Bleske-Rechek et al. (2015) (nuk u hapën; shifrat e tyre, edhe pse të cituara te Seifert et al., u lanë jashtë); versioni i Blake et
al. te NBER (403); vazhdimi i Gordon et al. (arXiv 2201.07055) u shkarkua, por nuk u lexua i plotë. Studimi amerikan për
Algebra 2 (Carnevale) njihet vetëm nga Seifert et al.; shënimi i faqes e thotë.

Nuk përsëritet: provat dhe A/B testet janë te Nr. 69, kurrizi i peshkut te Nr. 76, kthimi te mesatarja te Nr. 82, numrat e vegjël te
Nr. 128, paradoksi i Simpson-it te Nr. 132, të mbijetuarit te Nr. 138, sezoni te Nr. 148, grafikët që gënjejnë te Nr. 168. Ky numër nuk
merr asnjë shifër prej tyre.

Lidhjet: mjeti `/tools/fishbone/` (`src/_data/fishbone.json`): "Vote, then mark what is likely."; "Verify before you fix."; "A likely
cause is a guess until someone has seen it on the floor. Each one becomes an action to verify, with an owner and a date." Eseja
`instinct-and-the-number`: shkaku që të vjen i pari në mendje shkruhet si hipotezë para se të shihen provat.

Pohime që u ndryshuan gjatë kontrollit: Lower Saxony u la jashtë, sepse përmbledhja thotë se ka korrelacion dhe teksti thotë "no
significant statistical correlation"; mbeti vetëm Berlini. Kthimi me kontrolle jepet nga vetë burimi në tri mënyra (mbi 1.400%,
1.632%, mbi 1.500%), prandaj përdoret vetëm "mbi 4.100%" pa kontrolle. "Reklamat nuk sjellin asgjë" u bë "tepër pak për t'u dalluar
nga zeroja", dhe u shtua se blerësit e rinj dhe të rrallë reaguan. Te Seifert et al., "mësimi e uli gabimin" u bë "para dhe pas",
sepse nuk kishte grup kontrolli. Te grafiku u morën pesë studimet e para me radhë (1–5), jo pesë më të bujshmet; studimi 9
(4.074% kundrejt 2,4%) u la jashtë dhe nuk përmendet.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Në Berlin s'ka fole lejlekësh; Brandenburgu ka shumë | Höfer 2004 | U konfirmua: "According to Berlin officials, there are no stork nests in Berlin. Brandenburg is the countryside around the city harbouring a large stork population." |
| R² = 0,49 me lindjet jashtë spitalit, e rëndësishme | Höfer 2004 | U konfirmua: "shows a significant statistical correlation (linear regression R2 = 0.49)"; të dhënat pas bashkimit, "Numbers of out-of-hospital deliveries increased from 1991 to 1999" |
| R² = 0,12 me lindjet në spital | Höfer 2004 | U konfirmua: "there is no such significant correlation between deliveries in hospital buildings (so called clinical deliveries) and the stork population (linear regression R2 = 0.12)" |
| "Lejlekë në spital nuk ka parë askush" | Höfer 2004 | U konfirmua: "It is a well-known fact that storks are never seen in hospitals" |
| Rast me humor, për mësim | Höfer 2004 | U konfirmua: "supported by coincidental statistical association could lead to apparent scientific endorsement. Insofar it is a humorous case study for education in perinatal epidemiology." |
| 15 prova me short në Facebook, 2015 | Gordon 2018 | U konfirmua: "15 large-scale advertising campaigns conducted on Facebook as RCTs in 2015" |
| Me short: 30%, 1,3%, 8,8%, 73%, 450% | Gordon 2018, tabela 6 | U konfirmua: tabela 6, kolona "RCT Lift" për studimet 1–5, dalja "checkout" |
| Të parë kundrejt të paparë: 217%, 377%, 198%, 316%, 678% | Gordon 2018, tabela 6 | U konfirmua: tabela 6, kolona "EU Lift" për studimet 1–5; fushat e biznesit nga tabela 1 (Retail, Finan. serv., E-commerce, Retail, E-commerce) |
| Krahasimi i thjeshtë gjithmonë më lart | Gordon 2018 | U konfirmua: "the estimate is always strongly biased up, relative to the RCT lift" |
| Në 7 nga 14 gabim më shumë se trefish edhe pas përshtatjes | Gordon 2018 | U konfirmua: "the point estimates in seven of the 14 studies with a checkout-conversion outcome are consistently off by more than a factor of three" |
| Pse: reklama te blerësit e mundshëm; kush rri online blen më shumë | Gordon 2018 | U konfirmua: "exposed users were specifically chosen based on their higher conversion rates"; "exposed users will be more likely to convert merely because they happened to be online during the campaign" |
| Dy autorë nga Facebook; provat jo përfaqësuese | Gordon 2018 | U konfirmua: "Neha Bhargava Facebook Dan Chapsky Facebook"; "the sample of studies is not representative of all Facebook advertising" |
| Algebra 2: 84% kundrejt 50%; njëzet shtete | Seifert 2022, shtojca 1 | U konfirmua: "84% of the top-tier workers (receiving the highest pay) had taken Algebra 2 classes in high school. In contrast, only 50% of those in the lowest pay tier"; "Twenty states, including Michigan, have passed laws" |
| "Shumë, shumë e dobët"; disa shtete e lehtësuan | Seifert 2022 | U konfirmua: "The causal relationship is very, very weak."; "they are now reversing or watering down their Algebra 2 requirement" |
| Katër mënyrat e para | Seifert 2022, shtojca 1 | U konfirmua: "It could mean that A causes B.It could mean that B causes A.It could mean that C causes both A and B."; "A causes B which causes more A, and so on" |
| Rastësia: 38 kategori, një e rëndësishme | Blake 2014, shtojca | U konfirmua: "only one category is significant, but with 38 coefficients, at least one will be significant by chance" |
| 97 nga 240 studentë; viti i tretë ose i katërt; fletë pune 10 minuta | Seifert 2022 | U konfirmua: "Of 240 students enrolled, 97 (40%) completed the voluntary questionnaires"; "third or fourth year of college study"; "10 min to complete the intervention worksheet" |
| 48% → 37% e mbështesnin shkakun | Seifert 2022 | U konfirmua: "About half (48%)"; "above mid-point support declined to 37%" |
| 31% → 47% me më shumë se një arsye | Seifert 2022 | U konfirmua: "increased from 31% on the pre-test to 47% immediately after the intervention, and this improvement was maintained on the post-test one week later" |
| Shpjegime të tjera 1,7 → 2,4 | Seifert 2022 | U konfirmua: "(M = 1.68, SD = 0.985) to intervention (M = 2.44, SD = 1.429), and the gain was maintained at post-test (M = 2.40, SD = 1.469)" |
| 66% e quajtën bindës studimin e algjebrës | Seifert 2022 | U konfirmua: "66% of the students reported in their open-ended responses that they felt the study was convincing" |
| Pa grup kontrolli; ndikime të tjera të mundshme | Seifert 2022 | U konfirmua: "our study provided all students with the intervention by pedagogical design"; "Additional experimental studies are needed to rule out possible external influences due to the course instruction" |
| Mbështetja 3,37 → 3,10 nga 5 | Seifert 2022, tabela 2 | U konfirmua: "Support3.37 (.961)3.42 (.981)3.10 (.941)" |
| Mbi 4.100% pa kontrolle; −63% në eksperiment, −124 deri −3% | Blake 2014 | U konfirmua: "ROI of over 4, 100% without time and geographic controls"; "found a ROI of −63%, with a 95% confidence interval of [−124%, −3%]" |
| 99,5% e klikimeve u ruajtën | Blake 2014 | U konfirmua: "almost all (99.5 percent) of the forgone click traffic from turning off brand keyword paid search was immediately captured by natural search traffic" |
| 5,6% rënie; me krahasim vetëm 0,5% | Blake 2014 | U konfirmua: "Click volume was 5.6 percent lower in the period after advertising was suspended."; "Once the seasonality is accounted for, only 0.529 percent of the click traffic is lost" |
| 30% e rajoneve, 60 ditë | Blake 2014 | U konfirmua: "stopped all bidding for all non-brand keywords for 60 days"; "ads were suspended in roughly 30 percent of DMAs" |
| +0,66% shitje, nuk dallohet nga zeroja | Blake 2014 | U konfirmua: "adds only 0.66 percent to sales with a 95 percent confidence interval of [-0.42%,1.74%]" |
| Klikimet humbën, të ardhurat jo | Blake 2014 | U konfirmua: "clicks are lost but revenue is not" |
| Reaguan blerësit e rinj dhe të rrallë | Blake 2014 | U konfirmua: "new and infrequent users are positively influenced by ads" |
| Kosto nga të dhëna publike | Blake 2014 | U konfirmua: "we use revenues and costs from public sources regarding eBay's operations" |
| Shkaku i mundshëm verifikohet, me përgjegjës e datë | `fishbone.json` | U konfirmua: "Each one becomes an action to verify, with an owner and a date." |
| Leximet, rreshtat e matjes dhe karta | Redaksia | Interpretim i redaksisë: thirrjet `reading: true`, rastësia si mënyra e pestë, kalimi nga reklamat te turnet dhe linjat dhe karta e faqes 8 janë propozime të redaksisë, jo të burimeve |
