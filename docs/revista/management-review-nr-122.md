# Management Review Nr. 122 · Objektivat me numra të rrumbullakët

Blloku: KPI. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/122.js`.

Çfarë u lexua dhe si (6 dhjetor 2026):

- **Allen, Dechow, Pope & Wu (2014)**, "Reference-Dependent Preferences: Evidence from Marathon Runners", NBER Working
  Paper 20343 (korrik 2014): PDF-ja nga NBER, lexuar e plotë me `pdftotext` (teksti, figurat, tabelat 1–3 dhe shtojca
  teorike). Versioni i botuar (Management Science, 2017) nuk u lexua; shifrat janë të working paper-it. Pa `via`.
- **Pope & Simonsohn (2011)**, "Round Numbers as Goals: Evidence From Baseball, SAT Takers, and the Lab", Psychological
  Science 22(1): dorëshkrimi i autorëve nga depoja e Universitetit të Pensilvanisë, lexuar i plotë (tri studimet, figurat
  dhe shënimet). Artikulli i shtypur nuk u lexua; shifrat e botimit mund të ndryshojnë pak, dhe shënimi i faqes 6 e thotë.
  Pa `via`.
- **Dee, Dobbie, Jacob & Rockoff (2016)**, "The Causes and Consequences of Test Score Manipulation: Evidence from the New
  York Regents Examinations", NBER Working Paper 22165 (prill 2016): PDF-ja nga NBER; seksionet I–III, V dhe VI u lexuan
  të plota. Seksioni IV (pasojat për diplomimin) u lexua vetëm përmes hyrjes dhe përfundimit; asnjë shifër e tij nuk hyri.
  Pa `via`.

Nuk u përdor: shifrat e Sackett, Wu, White & Markle (2014) për objektivat e vrapuesve (86,3% kishin objektiv kohe, 25,5%
e kaluan, 3,2% në Çikago 2007) nuk hynë: janë vetëm siç i citojnë Allen et al., dhe studimi nuk u lexua. Efekti i
diplomimit te Dee et al. (+21,9 pikë) nuk hyri (seksioni IV nuk u lexua i plotë). Gjetja "vrapuesi rikthehet më shpesh
vitin tjetër pas 4:01 se pas 3:59" nuk hyri: autorët e quajnë vetë "suggestive" dhe nuk japin shifër. Shifrat e
çmimeve (Çikago 2013) dhe të numrit të maratonave në SHBA nuk hynë: nuk duhen. Propozimi për ta mbajtur fshehur tabelën e
konvertimit (Dee et al. 2011, sipas shënimit 19) nuk hyri. Shembulli i hapur i autorëve (objektiv 33 në vend të 30) nuk
hyri.

Nuk përsëritet: ligji i Goodhart-it, katër orët në urgjencat angleze dhe kulmi i ambulancave te tetë minutat janë te
Nr. 43 (shënimi i faqes 5); objektivat në përgjithësi (Locke & Latham, Ordóñez) te Nr. 7 (shënimi i faqes 3); kurthi i
KPI-ve te vëllimi 6 i traktatit (shënimi i faqes 5); variacioni dhe kartat e kontrollit te Nr. 25, kthimi drejt
mesatares te Nr. 82 (shënimi i faqes 8). Asnjë numër i mëparshëm nuk përdor maratonat, bejsbollin te .300, SAT-in ose
provimet Regents.

Lidhjet: mjeti `/tools/sigma-control-chart/` (`src/_data/sigmaChart.json`) vizaton një normë ditore ose javore me kufij
të llogaritur nga të dhënat ose nga ditët e para të zgjedhura ("baseline"), dhe shënon pikat jashtë kufijve, radhët me
tetë pika në një anë të vijës qendrore dhe tendencat me gjashtë; nuk ka vijë objektivi. Eseja: `kpis-the-team-trusts`.

Pohime që u ndryshuan gjatë kontrollit: "96.099 vrapues në minutën 3:59" u bë 92.970 (96.099 janë minuta para shenjës
3:58; 92.970 / 71.682 përputhet me 29,6% të tekstit); "deri në 2011 mësuesit vlerësonin provimet e shkollës" u bë "për
vite" (rivlerësimi u ndalua në 2011, vlerësimi qendror erdhi në 2012 për shkollat pilot dhe në 2013 për të gjitha); "në
laborator njerëzit u përpoqën më shumë" u bë "thanë se do të ishin më të motivuar" (skenarë, jo përpjekje e vërtetë);
"aty ku nuk vlen asnjë rregull" u bë "për shumicën e vrapuesve, nuk ka asgjë në lojë" (Bostoni ka ende kohë kualifikuese
te disa shenja); "heqja e lapsit nga mësuesit e mbylli" u bë "ndalimi i rivlerësimit e uli rreth 80%; vlerësimi jashtë
shkollës e mbylli", me fjalët e autorëve.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| 9.524.071 kohë, 6.831 gara, 1970–2013, shumica nga 2000 | Allen et al. 2014 | U konfirmua: "finishing times for 9,524,071 marathon finishes. The full sample contains data from 1970-2013 (91.23% is 2000 or later) for 6,831 different marathon-years" |
| Kryesisht gara amerikane | Allen et al. 2014 | U konfirmua: "Our full sample contains mostly U.S. marathons" |
| 51,4% më shumë në minutën para 3:00 | Allen et al. 2014 | U konfirmua: "There are 51.4%, 21.7%, and 29.6%, more finishers in the 1 minute bin before 3:00, 3:30, and 4:00, respectively, than the 1 minute bin after these round numbers." |
| 92.970 në minutën para 4:00, 71.682 në minutën pas | Allen et al. 2014 | U konfirmua: "92,970 finishers in the minute before the ... 4:00 marks, compared to 71,682 ... finishers in the 4:00 ... bins" |
| 47.363 vrapues të zhvendosur te 4:00, më shumë se kudo | Allen et al. 2014 | U konfirmua: "The largest number of runners (47,363) is displaced into the bunching region at 4 hours" |
| Teprica: 3:00 24,6%; 3:30 11,1%; 4:00 13,1%; 4:30 4,6%; 5:00 5,4%; 3:20 1,0% | Allen et al. 2014, tabela 2 | U konfirmua: kolona "% Excess Finishers", mostra e plotë |
| 3:00: 86.770 kundrejt 69.661 | Allen et al. 2014, tabela 2 | U konfirmua: "3:00 86,770 69,661 24.6%" |
| 3:00 nuk është kohë kualifikuese për Bostonin që nga 1989 | Allen et al. 2014 | U konfirmua: "the 3-hour mark has not been a qualifying time for the Boston Marathon since 1989" |
| Garat me më pak se 200 vrapues grumbullohen gjithashtu | Allen et al. 2014 | U konfirmua: "of the 3,268 marathons with fewer than 200 finishers ... There continues to be strong graphical evidence of bunching at round numbers" |
| 7,9% më ngadalë në 2,195 km e fundit | Allen et al. 2014 | U konfirmua: "runners ran on average 7.9% slower over the last 2.195 kilometers" |
| Rreth 25% shpejtojnë; rreth 35% kur janë në rrugë për numër të rrumbullakët | Allen et al. 2014 | U konfirmua: "about 25% of runners increase their speed in the last 2.195 kilometers. This fraction, however, increases to approximately 35% if the runner was right on target to finish at a round number" |
| Ritmi 3:55 ose më shpejt: më ngadalë, "playing it safe"; tërheqje nga poshtë dhe nga lart | Allen et al. 2014 | U konfirmua: "runners who are on pace to run 3:55 or faster run considerably slower, perhaps playing it safe"; "these round numbers are drawing from below as well as above" |
| Pika referimi, humbje dhe fitim | Allen et al. 2014 | U konfirmua: "Models of reference-dependent preferences such as prospect theory" |
| Çikago 2007: 98,7% ngadalësuan, 81,0% në vitet e tjera | Allen et al. 2014 | U konfirmua: "Between 1998 and 2013, excluding 2007, 81.0% runners ran the second half of the Chicago Marathon slower than the first half. In 2007, 98.7% of runners slowed down." |
| Grumbull edhe në 2007 te 4:00, 4:30, 5:00 | Allen et al. 2014, figura 13 | U konfirmua: "we still see statistically signficant “jumps”" te shenjat e rrumbullakëta |
| Bejsboll 1975–2008, ≥ 200 goditje, 8.817 sezone | Pope & Simonsohn 2011 | U konfirmua: "Major League Baseball from 1975 to 2008"; "at least 200 at bats during the season (reducing overall sample from 11,430 player-seasons to 8,817)" |
| Goditje: 35,2% kundrejt 22,4% | Pope & Simonsohn 2011 | U konfirmua: "when their average was .298 or .299, Phit=35.2%, rather than .300 or .301, Phit=22.4%" |
| Kalim pa goditje: 2,5% kundrejt 8,6%; 0 nga 61 te .299 | Pope & Simonsohn 2011 | U konfirmua: "Pwalk=2.5%, than when it is .300 or .301 Pwalk=8.6%"; "not a single player (out of 61) „walked’ when their season average was .299" |
| Zëvendësim: 4,1% kundrejt 19,7% | Pope & Simonsohn 2011 | U konfirmua: "less likely to be substituted (Ppinch=4.1%) than those with an average of .300 or .301, Ppinch=19.7%" |
| SAT: rreth 20% më shumë rikthime kur nota mbaron me 90 | Pope & Simonsohn 2011 | U konfirmua: "approximately 20% more likely to retake the SAT if their total score ends in 90 (e.g. 1190) than the most proximate 00" |
| Mostra 25%, 1994–2001 | Pope & Simonsohn 2011 | U konfirmua: "a random 25% sample of all SAT test takers graduating between 1994 and" 2001 |
| Laboratori: 172 veta, skenarë, motivim më i lartë pak nën | Pope & Simonsohn 2011 | U konfirmua: "three scenarios ... (N=172)"; "people reported greater motivation for improvement when their performance is just below a round number (M=7.14), compared to far below (M=6.06 ...) or just above (M=5.84" |
| Notat kaluese 55 dhe 65; vlerësim nga mësuesit e shkollës | Dee et al. 2016 | U konfirmua: "the important proficiency cutoffs at 55 and 65"; "graded locally for most of our sample period (i.e., by teachers in a student’s own school)" |
| 1.630.259 provime, 2004–2010 | Dee et al. 2016 | U konfirmua: "1,630,259 core exams from 514,679 students in our primary" sample, 2003-2004 deri 2009-2010 |
| 44,5% e provimeve në zonë | Dee et al. 2016 | U konfirmua: "an average of 44.5 (se=0.26) percent of Regents core exams were manipulated to fall just above a cutoff" |
| Qershor 2009–10: 63,3% (jo-pilot), 72,9% (pilot) | Dee et al. 2016 | U konfirmua: "In June 2009-2010, pilot and non-pilot schools manipulated 72.9 (se=0.99) and 63.3 (se=0.54) percent of in-range exams" |
| 2011: 13,1% dhe 17,2% pas ndalimit të rivlerësimit | Dee et al. 2016 | U konfirmua: "Manipulation dropped to 17.2 (se=0.78) and 13.1 (se=0.39) percent ... when schools were told to stop re-scoring math and science exams below the cutoff in June 2011" |
| 2012: −0,8% (pilot, jo i rëndësishëm), 12,8% (jo-pilot) | Dee et al. 2016 | U konfirmua: "a statistically insignificant -0.8 percent (se=0.55) of in-range exams in pilot schools"; "going from 13.1 percent to 12.8 percent" |
| Ndalimi i rivlerësimit: rreth −80%; zhduket me vlerësim qendror | Dee et al. 2016 | U konfirmua: "test score manipulation was reduced by approximately 80 percent in 2011 ... and disappeared completely in 2012 when the Board ordered that Regents exams be graded by teachers from other schools" (për shkollat pilot; për të gjitha në 2013) |
| Para llogaridhënies 60,7%, pas 44,6% | Dee et al. 2016 | U konfirmua: "an estimated 60.7 percent (se=0.79) of" provimeve në zonë, "to the 44.6 percent (se=0.33) in the years after the implementation of these systems" |
| Prova me shpërblime nuk e ngriti | Dee et al. 2016 | U konfirmua: "control schools manipulated 44.7 percent (se=0.4) of in-range exams taken during the experiment, which is higher than our estimate of 41.2 percent" |
| Normë kulturore | Dee et al. 2016 | U konfirmua: "the manipulation of test scores may have simply been a widespread “cultural norm” among New York high schools" |
| Mjeti: kufijtë nga të dhënat, rregullat, pa vijë objektivi | `src/_data/sigmaChart.json` | U konfirmua: "baseline" për ditët e para; rregullat për pikat jashtë kufijve, tetë në një anë, tendenca me gjashtë |
| Leximet, tri rreshtat e faqes 5 dhe karta | Redaksia | Interpretim i redaksisë, i shënuar me `reading: true` dhe në shënimet e faqeve; karta është propozim, jo kërkim |
