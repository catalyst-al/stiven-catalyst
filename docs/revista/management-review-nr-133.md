# Management Review Nr. 133 · Kostot e humbura: projekti që askush nuk e ndal

Blloku: Strategjia. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/133.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **Camerer & Weber (1998)**, "The Econometrics and Behavioral Economics of Escalation of Commitment: A Re-examination of
  Staw & Hoang's NBA Data", Caltech Social Science Working Paper 1043 (gusht 1998), botuar te Journal of Economic
  Behavior & Organization 39(1): 59–82 (1999): punimi i punës si PDF në depon e Caltech-it (authors.library.caltech.edu),
  lexuar i plotë (teksti; tabelat nuk ishin në tekstin e nxjerrë, shifrat merren nga teksti). Versioni i 1999-s nuk u
  lexua. Pa `via`.
- **Ho, Png & Reza (2017)**, "Sunk Cost Fallacy in Driving the World's Costliest Cars", Management Science, Articles in
  Advance (2 mars 2017), DOI 10.1287/mnsc.2016.2651: artikulli i botuar, i postuar nga autorët në MPRA (nr. 82139);
  hyrja, të dhënat, rezultatet, seksionet 8–9 dhe përfundimi lexuar plotësisht, modeli formal i shfletuar. Pa `via`.
- **Petrov et al. (2023)**, "Sunk Cost Effects for Time Versus Money: Replication and Extensions Registered Report of
  Soman (2001)", International Review of Social Psychology 36: 17: teksti i plotë në PubMed Central (PMC12372683),
  lexuar i plotë. Pa `via`.
- **Sweis et al. (2018)**, "Sensitivity to 'sunk costs' in mice, rats, and humans", Science 361(6398): 178–181:
  dorëshkrimi i autorëve në PubMed Central (PMC6377599), lexuar i plotë; materiali shtesë nuk u lexua. Pa `via`.

Nuk u përdor: **Staw & Hoang (1995)**, **Arkes & Blumer (1985)** dhe **Soman (2001)** nuk u lexuan (Arkes & Blumer: serverët
ktheyen 503/403). Gjetjet e tyre jepen vetëm siç i raportojnë Camerer & Weber, Ho et al. dhe Petrov et al., dhe shënimet e
faqeve 3, 4 dhe 6 e thonë. Meta-analizat **Roth, Robbert & Straus (2015)** dhe **Sleesman et al. (2012)** nuk u hapën nga
burimi zyrtar (Cloudflare / paywall); një kopje pasqyrë e Sleesman-it u la qëllimisht jashtë. **Białek & Biesiada (2025)**
(besueshmëria e skenarëve të kostove të humbura) u lexua pjesërisht dhe nuk hyri; po ashtu një përsëritje e Arkes (1996)
(PMC12077240). Emrat e kompanive që Ho et al. përmendin si shembuj (softuer, etj.) dhe marka e makinave nuk përmenden.
Përfundimi i Petrov et al. thotë në një paragraf se koha ishte më e fortë në studimin 1; seksioni i rezultateve thotë të
kundërtën, prandaj u përdor vetëm seksioni i rezultateve.

Nuk përsëritet: asnjë numër 1–132 dhe asnjë vëllim i traktatit nuk merret me kostot e humbura ose përshkallëzimin e
angazhimit (u kërkua në `lib/weekly/sources.js`, `lib/weekly/issues/*.js` dhe `lib/treatise/volumes/*.js` për "sunk",
"escalation", "Staw", "Arkes"). Mbivlerësimi i vetes është te Nr. 97 dhe pre-mortem te Nr. 44 (shënimi i faqes 5 çon
atje); vendimet në takime te Nr. 13, lodhja nga vendimet te Nr. 107.

Lidhjet: mjeti `/tools/project-portfolio/` (Project Portfolio) ndjek projektet DMAIC nëpër pesë faza, me lista kontrolli
në çdo pikë kalimi që mbyllen me sponsorin, dhe statuset on-track / at-risk / late / on-hold / closed
(`src/_data/projectPortfolio.json`). Kufiri `limits.daysInPhase: 45` dhe këshilla "More than 45 days in one phase usually
means the project is stuck" u kontrolluan aty; faqja 8 e quan sinjal të mjetit, jo gjetje kërkimi. Eseja e lidhur
`the-decision-you-write-down` ekziston (`src/content/insights/2026-12-15-the-decision-you-write-down.md`).

Pohime që u ndryshuan gjatë kontrollit: "Soman u kërkoi studentëve" u bë "njerëzve" (Petrov et al. shkruajnë se gjinia dhe
mosha e mostrave të Soman-it nuk janë dhënë; studimi 1 ishte në Hong Kong, 2 dhe 5 në SHBA); "një ankand ku paguan çdo
ofertues" u bë "ku paguan edhe humbësi" (ankandi i dollarit); shifrat 22 → 11 mbajtën fjalët
"minuta në sezon" sepse ndryshorja është "the number of minutes each player was on the court during a season"; studimi 5
i Petrov et al. përshkruhet si "tekst i shkurtër" sepse ata zëvendësuan klasën e origjinalit me një pasazh leximi.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Staw & Hoang (1995): dy raundet e para të draftit NBA 1980–1986; rendi i draftit ndikon minutat, qëndrimin në ligë dhe shitjet, me performancë të kontrolluar | Camerer & Weber 1998 (si e raportojnë) | U konfirmua si raportim: "a lower draft number leads to more playing time, higher longevity in the league, and a lower likelihood of being traded. Draft order has a significant effect on all three dependent variables." |
| Paga e lojtarit të ri e lidhur me vendin në draft | Camerer & Weber 1998 | U konfirmua: rookie salaries are "closely tied to their position in the draft" |
| 229 lojtarë, draftet 1986–1991 | Camerer & Weber 1998 | U konfirmua: "Our sample, then, included a total of 229 players." |
| Ata prisnin që efekti të zhdukej | Camerer & Weber 1998 | U konfirmua: "We predicted that the draft order effect would disappear." |
| 22 → 11 minuta për vend në draft, sezoni 2 dhe 5; origjinali 23 → 14 | Camerer & Weber 1998 | U konfirmua: "a minimal increment in draft order decreased playing time from 22 minutes in year 2 to 11 minutes in year 5. These estimates are quite close to their estimates (23 to 14 minutes)." |
| 14 → 2 pas ndarjes së informacionit; rreth gjysma; i rëndësishëm vetëm në sezonet 2–3 | Camerer & Weber 1998 | U konfirmua: "The effect of draft number is about half as large in magnitude as in the earlier results (e.g., Tables 2-3), declining from 14 minutes per increment to 2 minutes over years 2-5. The effect is also significant in years 2-3, at p < .01, and insignificant after that." |
| Kontrollet: lojtarët zëvendës, renditjet e ekspertëve para draftit | Camerer & Weber 1998 | U konfirmua: forca e zëvendësve (korrelacion −.51) dhe renditjet para draftit (korrelacion .67) si kontrolle |
| Shembulli i filmit: buxhet 150 mln $, pritje 200 mln, harxhuar 200, duhen 85; vazhdimi i drejtë; faji te parashikimi | Camerer & Weber 1998 | U konfirmua: "initial budget of $150 million and was expected to gross, say $200 million"; "has actually spent $200 million and thinks it will cost $85 million to finish"; "should the studio 'escalate'? The answer is 'Yes'"; "the blame should be pinned on optimistic initial cost forecasts" |
| Katër shkaqet: të dalësh në zero, kostot e agjencisë, mbivlerësimi, rivaliteti | Camerer & Weber 1998 | U konfirmua: seksioni 4 (gambling in the domain of losses "to 'break even'", agency, overconfidence/optimistic judgment biases, ankandi i dollarit); emrat e rreshtave janë të redaksisë |
| Vlera e informacionit të një prove | Camerer & Weber 1998 | U konfirmua: shembulli i rinovimit të restorantit, vazhdimi për informacionin që sjell |
| Vlerësimi me dy hapa: informacioni i draftit ndahet nga angazhimi | Camerer & Weber 1998 | U konfirmua: "earlier results exaggerated the size and persistence of the effect by roughly a factor of two" |
| Singapori: certifikata nga ankandi + taksa e regjistrimit, pjesë e humbur | Ho et al. 2017 | U konfirmua: pjesa e humbur = 20% e primit COE dhe 25% e ARF |
| 8.264 makina të një marke, 2000–2013 | Ho et al. 2017 | U konfirmua: "an unbalanced panel of 8,264 cars" |
| +13.038 S$ kosto e humbur → +86 km në muaj, 5,6%; elasticiteti 0,048 | Ho et al. 2017 | U konfirmua: "An increase in the sunk cost by S$13,038"; "86 kilometers per month, or 5.6%, more driving"; "0.048 (s.e. 0.016)" |
| Efekti në 48 muajt e parë | Ho et al. 2017 | U konfirmua: efekti i rëndësishëm në "48 months" e para; "in the first four years" |
| −16,2 mln km/muaj nga më pak makina; +0,9 mln km/muaj nga efekti i kostos së humbur | Ho et al. 2017 | U konfirmua: "16.2 million kilometers a month"; "0.9 million kilometers a month" |
| Të dhëna vëzhgimi, pa ndarje të rastësishme | Ho et al. 2017 | U konfirmua: panel vëzhgimi; shënimi i faqes 4 e thotë |
| Pyetja zero; kostot e humbura jashtë raporteve | Ho et al. 2017 | U konfirmua: "How much would they spend on services and usage if sunk costs had been zero?"; "revise the accounting system and procedures to eliminate reporting of sunk costs"; rreshtat e faqes 7 janë të redaksisë |
| Arkes & Blumer (1985): abonime teatri, 4,1 kundrejt 3,3 nga 5 shfaqje në gjysmën e parë | Ho et al. 2017 (si e raportojnë) | U konfirmua si raportim: "Over the first half of the season, individuals who paid full price attended more shows than those who received discounts (4.1 vis-à-vis 3.3 of 5 shows)." |
| 821 nga 1.348; të rritur amerikanë në MTurk; Registered Report | Petrov et al. 2023 | U konfirmua: "Overall, 1348 participants started the survey with 821 participants passing all exclusion criteria" |
| Raketa, koha: 7,1% → 34,5% | Petrov et al. 2023 | U konfirmua: "(34.5% chose the rocket engine) ... (7.1% chose the rocket engine)" |
| Raketa, paratë: 10,9% → 31,0% | Petrov et al. 2023 | U konfirmua: "(31.0% chose the rocket engine) ... (10.9% chose the rocket engine)" |
| Origjinali: paratë 24,0% → 55,1%; koha 19,0% → 20,4% | Petrov et al. 2023 | U konfirmua: "55.1% chose the rocket engine in the sunk cost, and 24.0% in the no sunk cost"; "20.4% chose the rocket engine in the sunk cost, and 19.0% in the no sunk cost" |
| Studimi 5: teksti për koston e mundësisë nuk ndryshoi asgjë; në origjinal ndryshoi | Petrov et al. 2023 | U konfirmua: "In Study 5, we found no support for facilitation of money-like accounting as strengthening the sunk time cost effect."; origjinali: "a class on opportunity cost", replikimi "A passage about opportunity cost" |
| Minj, mi të mëdhenj, njerëz; tërheqja vetëm pas vendimit | Sweis et al. 2018 | U konfirmua: "mice, rats, and humans show similar sensitivities to sunk costs"; "sensitivity to time invested accrued only after an initial decision had been made." |
| 45 ditë në një fazë si sinjal | `src/_data/projectPortfolio.json` | U konfirmua: `"daysInPhase": 45`; "More than 45 days in one phase usually means the project is stuck" |
| Leximet, emrat e rreshtave të faqeve 5 dhe 7, dhe karta | Redaksia | Interpretim i redaksisë, i shënuar me `reading: true` dhe në shënimet e faqeve; karta është propozim, jo kërkim |
