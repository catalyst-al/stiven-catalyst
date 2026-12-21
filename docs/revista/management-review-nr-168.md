# Management Review Nr. 168 · Grafiku që mashtron: boshtet, shkallët dhe sipërfaqet

Blloku: KPI. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/168.js`.

Çfarë u lexua dhe si (21 dhjetor 2026):

- **Yang, Vargas-Restrepo, Stanley & Marsh (2021)**, "Truncating bar graphs persistently misleads viewers", Journal of
  Applied Research in Memory and Cognition 10(2): 298–311: dorëshkrimi i pranuar ("In press", tetor 2020) në PsyArXiv
  (osf.io/7aq4h, versioni 3), lexuar i plotë bashkë me Informacionin shtesë (Supplemental Information). Faqet e revistës
  nuk u lexuan; shënimi i faqes 5 e thotë. Pa `via`.
- **Correll, Bertini & Franconeri (2020)**, "Truncating the Y-Axis: Threat or Menace?", Proceedings of CHI 2020:
  versioni 2 në arXiv (1907.02035), lexuar i plotë (tri eksperimentet, diskutimi). URL-ja në burime është DOI-ja. Pa `via`.
- **Witt (2019)**, "Graph Construction: An Empirical Investigation on Setting the Range of the Y-Axis",
  Meta-Psychology 3, MP.2018.895: PDF-ja e hapur e revistës, lexuar e plotë. Materialet shtesë nuk u lexuan. Pa `via`.
- **Driessen, Vos, Smeets & Albers (2022)**, "Misleading graphs in context: Less misleading than expected", PLOS ONE
  17(6): e0265823: lexuar i plotë me tabelat 1–4. Shtojca S1 (tekstet e historive, pyetësori) nuk u lexua. Pa `via`.
- **Heer & Bostock (2010)**, "Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design",
  CHI 2010: 203–212: PDF-ja në faqen e grupit të Stanfordit, lexuar e plotë. Pa `via`.

Nuk u përdor: **Pandey et al. (2015)**, "How Deceptive are Deceptive Visualizations?", CHI (ACM e mbyllur, SSRN e
bllokuar); një meta-analizë "How misleading can a graph be?" në HAL (kontroll anti-bot, nuk u hap). Huff (1954) dhe
Tufte nuk u lexuan: citimi i Huff-it jepet siç e japin Correll et al. dhe Witt, dhe faqja e thotë; "lie factor" i Tufte-s
jepet siç e emërtojnë Yang et al. dhe Correll et al. Përqindja 20–30% e grafikëve të shtrembëruar në raportet financiare,
që Yang et al. e marrin nga studime të tjera, nuk hyri. Kanali televiziv i grafikut të tatimeve nuk emërtohet.

Driessen et al. kanë dy mospërputhje: rritja e vërtetë jepet "approximately 16%" në një vend dhe "in reality, 19.4%" në
një tjetër; vlerat e jashtme thuhet njëherë se u përjashtuan (41) e njëherë se u mbajtën. Faqja nuk përdor asnjë nga këto
dy shifra; merr vetëm 247 të analizuarit, shkallën 1–5, efektin 1,86 të historisë dhe përfundimin për boshtin.

Nuk përsëritet: panelet e treguesve (dashboard) janë te Nr. 37 (shënimi i faqes 4 çon atje); ndryshimi relativ dhe
absolut, përqindja dhe pikët e përqindjes te Nr. 118 (shënimi i faqes 3). Grafiku i kontrollit si mjet statistikor nuk
shpjegohet këtu; e bën mjeti.

Lidhjet: mjeti `/tools/sigma-control-chart/` (Sigma & Control Chart) e vizaton normën ditore në një bosht nga zero deri
te një maksimum i rrumbullakët, me vijën qendrore dhe kufijtë e kontrollit (qendra ± 3·√(p(1−p)/n)), dhe shënon tri
sinjale: një pikë jashtë kufirit; tetë ose më shumë radhazi në njërën anë të vijës qendrore; gjashtë radhazi secila më
e lartë (ose më e ulët) se e mëparshmja (`src/js/sigma-chart.js`, `signalRules`). Karta e faqes 8 është kontrolli i
grafikut para rishikimit. Nuk ka ese të autorit për këtë temë; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "pas një ndryshimi të planifikuar" u bë "nga janari 2013 nëse skadonin uljet e
tatimeve" (etiketat e figurës: "If Bush Tax Cuts Expire", "Now", "Jan 1, 2013"), dhe "boshti nuk nisej nga zero" u bë
"boshti nisej nga 34%" (figura 1b); "rritje 4,6%" u bë "4,6 pikë" (është diferencë pikësh); "Studimi 2 me dhe pa
paralajmërim" u bë "të gjithë të paralajmëruar"; "njohja e grafikëve nuk ndihmoi" u bë "njohja e vlerësuar nga vetë
njerëzit nuk parashikoi" (shkalla 10-pikëshe është vetëvlerësim); "boshti nuk pati efekt te vija" u zbut në "historia e
lëvizi gjykimin shumë më tepër se boshti" dhe shënimi thotë se boshti peshoi kur njohja e grafikëve mbetej jashtë modelit.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Grafiku i tatimeve: 35% tani, 39,6% nga 1 janari 2013; boshti nga 34%; shtylla e dytë 6 herë më e lartë; raporti 1,13 | Correll et al. (2020), figura 1 | U konfirmua: "In Fig. 1b, a reproduction of a chart aired on [a US news channel], the second bar is 6 times taller than the first bar, even though there is only a 4.6% increase in tax rate (ratio of 1.13 to 1)"; etiketat "35.0%", "39.6%", "Now", "Jan 1, 2013", "0.0% 34.0%", "If Bush Tax Cuts Expire"; figura 1a e njëjta me bosht nga 0 |
| Huff, 1954: asgjë nuk është falsifikuar, përveç përshtypjes | Witt (2019); Correll et al. (2020) | U konfirmua si citim i tyre: "Huff noted that as long as the y-axis is correctly labeled, “nothing has been falsified – except the impression that it gives” (Huff, 1954, p. 62)" |
| 83,5% në pesë studime | Yang et al. (2021) | U konfirmua: "83.5% of people in our studies judged differences illustrated by truncated bar graphs as larger than differences illustrated by graphs where the y-axis starts at 0" |
| 40 grafikë, 20 të prerë dhe 20 nga zero; tema si shëndeti, gjeografia, teknologjia | Yang et al. (2021) | U konfirmua: "a range of topics, such as public health, geography, and technology"; "each participant saw 20 control bar graphs and 20 truncated bar graphs" |
| Shkalla 1–7, "not at all different" deri "extremely different" | Yang et al. (2021) | U konfirmua: "on a scale from 1 (not at all different) to 7 (extremely different)" |
| GDI 500 për të gjithë grafikët e prerë; GDI = (ndryshimi % i gjatësisë / ndryshimi % i të dhënave − 1) × 100; zero është besnik; operacionalizim i "Lie Factor" | Yang et al. (2021), Informacioni shtesë | U konfirmua: "We set the GDI of all truncated bars to 500"; "a bar graph with a y-axis beginning at zero has a GDI of zero"; "an operationalization of Tufte’s “Lie Factor.”" Gjashtë herë: llogaritje e redaksisë (500/100 + 1) |
| Studimi 1: 24 vetë, 3,70 kundrejt 4,78; të 24 me efekt | Yang et al. (2021) | U konfirmua: "recruited 24 participants"; "Mcontrol = 3.70 ... Mtruncated = 4.78"; "all 24 participants rated differences depicted by truncated graphs as larger" |
| Studimi 2: 109, të gjithë të paralajmëruar, 3,64 kundrejt 4,28 | Yang et al. (2021) | U konfirmua: "We recruited 109 MTurk workers"; "in Study 2, all participants read an explanatory warning"; "(M = 4.28 ...) ... (M = 3.64" |
| Studimi 3: 119, 3,86 kundrejt 4,56; 84,0% me efekt; efekti 0,79 pa dhe 0,63 me paralajmërim | Yang et al. (2021) | U konfirmua: "We recruited 119 MTurk workers"; "Mcontrol = 3.86 ... Mtruncated = 4.56"; "84.0% (100 out of 119)"; "no warning (estimate of the difference = 0.79 ...) and warning (estimatediff = 0.63" |
| Studimi 4: 157, dy seanca një ditë larg, 3,78 kundrejt 4,59; 88,5% në seancën 1; efekti 1,08 pa dhe 0,55 me paralajmërim | Yang et al. (2021) | U konfirmua: "A total of 157 participants ... completed both sessions"; "3.78 ... Mtruncated = 4.59"; "88.5% of participants in Session 1, and 85.4% in Session 2"; "no warning (estimatediff = 1.08 ...) and warning (estimatediff = 0.55" |
| Studimi 5: 165 doktorantë sasiorë + 165 të shkencave humane, 3,73 kundrejt 4,17; efekti 0,62 pa dhe 0,25 me paralajmërim; të paralajmëruarit sasiorë 0,24 | Yang et al. (2021) | U konfirmua: "165 PhD students ... quantitatively-oriented fields and 165 PhD students ... in the humanities"; "Mcontrol = 3.73 ... Mtruncated = 4.17"; "no warning (estimate of the difference = 0.62 ...) and warning (estimatediff = 0.25"; "estimated truncation effect = 0.24" |
| Statistikë, psikologji, ekonomi; histori dhe anglisht; pa paralajmërim humanistët më shumë, me paralajmërim u barazuan | Yang et al. (2021) | U konfirmua: "programs in statistics, psychology, and economics, as well as in history and English"; "when given a warning, we found that the participants from the humanities “caught up”" |
| Njohja e grafikëve (vetëvlerësim) nuk parashikoi efektin | Yang et al. (2021) | U konfirmua: "graph literacy did not predict the size of the truncation effect"; masa "asks participants to self-report their ability to interpret graphs" |
| Mesataret e studimeve 3 dhe 4 bashkojnë të dy kushtet | Yang et al. (2021) | U konfirmua nga dizajni (paralajmërimi ndërmjet subjekteve) dhe mesataret e raportuara për llojin e grafikut |
| Për shtyllat jo prerje; për vija dhe pika mund të jetë e përshtatshme | Yang et al. (2021) | U konfirmua: "our recommendation to not truncate vertical axes is specific to bar graphs. Line graphs and dot plots ... truncation may be appropriate in these cases" |
| Correll: prerja rriti ashpërsinë e perceptuar, njësoj për shtylla dhe vija | Correll et al. (2020) | U konfirmua: "increased y-axis truncation results in increased perceived severity (F(2, 76) = 89, p < 0.0001)"; lloji i grafikut "(F(1, 38) = 0.5, p = 0.50)" |
| Correll: 40, 32 dhe 25 vetë; bosht i thyer dhe shtyllë me gradient pa ndryshim domethënës; vlerat e sakta nuk e kundërshtuan | Correll et al. (2020) | U konfirmua: "We recruited 40 participants"; "We recruited 32 participants"; "We recruited 25 participants"; "no significant effect of visualization design"; "The accurate estimation of values does not seem to counteract the visual magnification of difference" |
| Grafikët e kontrollit lexohen kundrejt një vlere të pritur | Correll et al. (2020), figura 3a | U konfirmua: "Statistical process charts rely on comparison to an expected value" |
| Witt: 57 studentë, pesë eksperimente, grafikë me shtylla dhe vija | Witt (2019) | U konfirmua: "empirically tested in 57 participants across 5 experiments"; "The stimuli were bar or line graphs" |
| 86% zero ose të vogla në boshtin e plotë; 49% e provave "big" në më të ngushtin | Witt (2019) | U konfirmua: "participants responded that almost all effects (86%) were null or small"; "participants responded that the effect was big on 49% of the trials" |
| Shtrirja ≈ 1,5 SD rreth mesatares; e njëjta për grafikët që krahasohen | Witt (2019) | U konfirmua: "center the y-axis on the grand mean and extend the range 0.75 SDs in either direction so that the range of the y-axis is 1.5 SDs"; shkallë e njëjtë mes grafikëve |
| Driessen: 247 nga 313, Prolific, të rritur amerikanë; zogu i trilluar "Bluebeak" | Driessen et al. (2022) | U konfirmua: "In total, 313 people started"; "Data for 247 participants were included"; "representative samples from adult US citizens"; "’Bluebeak’, a non-native bird in Denmark" |
| Historia: +1,86 pikë në shkallën 1–5; boshti pa efekt kur njohja e grafikëve është në model | Driessen et al. (2022) | U konfirmua: "the average score in the endangered group 1.86 points higher than the ecosystem group (95% CI [1.64, 2.07], p < .001). None of the other variables is significant. When SGL is not included in the model, graph type is significant" |
| Heer & Bostock: 50 vetë për grafik; sipërfaqja më keq se këndi, të dyja më keq se pozicioni | Heer & Bostock (2010) | U konfirmua: "For each chart, N=50 subjects"; "psychophysical theory [7, 34] predicts area to perform worse than angle, and both to be significantly worse than position" |
| Mjeti: bosht nga zero, vija qendrore, kufijtë, tri rregullat e sinjalit | `src/js/sigma-chart.js` | U konfirmua në kodin e mjetit: "a point beyond a limit; eight or more in a row on one side of the centre line; six in a row each higher (or lower) than the one before" |
| Leximet, pesë rreshtat e modelit, rreshtat e matjes dhe karta | Redaksia | Interpretim i redaksisë, i shënuar me `reading: true` dhe në shënimet e faqeve; karta është propozim, jo kërkim |
