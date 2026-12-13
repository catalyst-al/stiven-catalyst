# Management Review Nr. 128 · Numrat e vegjël

Blloku: KPI. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/128.js`.

Çfarë u lexua dhe si (6 dhjetor 2026):

- **Kane & Staiger (2002)**, "The Promise and Pitfalls of Using Imprecise School Accountability Measures", Journal of
  Economic Perspectives 16(4): 91–114: kopja e autorit në faqen e Dartmouth-it, lexuar e plotë, me tabelat 1–2 dhe
  figurat 1–4. Faqja e aeaweb ktheu 403. Pa `via`.
- **Gelman & Price (1999)**, "All maps of parameter estimates are misleading", Statistics in Medicine 18: 3221–3234:
  kopja e autorit në faqen e Columbia-s, lexuar e plotë. Pa `via`.
- **Wainer (2007)**, "The Most Dangerous Equation", American Scientist 95(3): 249–256: faqet e revistës (kopje në një
  faqe kursi universitar; americanscientist.org ktheu 503), lexuar të plota. Pa `via`.
- **Tversky & Kahneman (1974)**, "Judgment under Uncertainty: Heuristics and Biases", Science 185: 1124–1131: faqet e
  revistës (kopje në një faqe kursi universitar; science.org ktheu 403), lexuar të plota. Pa `via`.

Nuk u përdor: Spiegelhalter (2005) për grafikët hinkë dhe renditjet e spitaleve (Statistics in Medicine dhe Quality and
Safety in Health Care, PMC1744077): EuropePMC dhe BMJ kthyen 403, nuk u lexua, u la. Wainer & Zwerling (2006) nuk
u kërkua veçmas, sepse Wainer (2007) e përmbledh të njëjtin rast të shkollave të vogla. Shifrat e fondacionit (1,7
miliardë dollarë deri më 2001, ndryshimi i tetorit 2005) jepen siç i raporton Wainer, nga Seattle Weekly dhe Seattle
Times, të cilat redaksia nuk i lexoi; shënimi i faqes 6 e thotë. Emri i fondacionit dhe i siguruesit që renditi qytetet
nuk përmenden në faqe. Nuk hynë: radoni (Gelman & Price), qytetet më të sigurta, gjykimi i pyx-it, rregulli i
nëngrupeve në Kaliforni dhe Provincetown, për ta mbajtur numrin në A5.

Nuk përsëritet: kthimi drejt mesatares (Morton & Torgerson, renditjet e spitaleve) është te Nr. 82; ndryshimi relativ
dhe absolut te Nr. 118; normat e lëndimeve te Nr. 87; kufijtë e kontrollit te Nr. 25. Shënimet e faqeve 5 dhe 8 çojnë
atje. Asnjë burim i këtij numri nuk ishte përdorur më parë.

Lidhjet: mjeti `/tools/site-compare/`. Kodi i tij thotë: "A rate counts when two or more sites have it with enough data
behind it (for example 30 routes, 1,000 units handled, 5 shifts or 2 audits) ... Counts are left out: they grow with the
size of a site." Këshilla e mjetit: "Rates and averages are ranked; counts are not, because they grow with the size of
a site. The best site on a rate is where to learn, not a verdict on the others." Hyrja e faqes 8 thotë vetëm këtë.
`/tools/sigma-control-chart/` u shqyrtua, por ai ndjek një proces në kohë, jo vende me madhësi të ndryshme. Asnjë ese
nuk lidhet.

Pohime që u ndryshuan gjatë kontrollit: "shkollat më të përmirësuara" do të thotë rritja mesatare më e madhe
("largest mean growth composite"); "53 nga 95 studentë" është shuma e tri përgjigjeve (21 + 21 + 53), jo një numër i
dhënë në tekst; 80.000 / 16.000 / 190.000 janë nga modeli i Gelman & Price për qarqet e SHBA, jo numërime të
drejtpërdrejta; u hoq një fjali se fondacioni "ndryshoi drejtim për më shumë se një arsye", sepse burimi nuk e thotë.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| "Top 25" që nga 1997, flamur dhe darkë nderi; ekipe ndihme te më të dobëtat | Kane & Staiger (2002) | U konfirmua: "since 1997 to the 25 schools in the state with the largest mean “growth composite”"; "Teachers in these schools are given a banner to celebrate their status and a banquet is held in their honor"; "the state assigned assistance teams to intervene in schools with the poorest performance" |
| 840 shkolla fillore, 1997–2000 | Kane & Staiger (2002), tabela 1 | U konfirmua: "The above refers to the 840 regular public elementary schools for whom we had data from 1994 through 2000" |
| 27,7% e të dhjetës më të vogël në Top 25; 23 herë më shumë se më të mëdhatë (1,2%) | Kane & Staiger (2002), tabela 1 | U konfirmua: "More than a quarter (27.7 percent) of the smallest decile"; "the smallest schools were 23 times more likely to win a “Top 25” award than the largest schools!"; tabela 1: e dhjeta më e madhe 1.2 |
| Pjesa sipas të dhjetave: 27,7; 11,8; 8,2; 3,6; 2,4; 3,6; 4,8; 7,1; 0; 1,2 | Kane & Staiger (2002), tabela 1 | U konfirmua: kolona "Percentage Ever “Top 25” 1997–2000" |
| Ekipet e ndihmës: të gjitha përveç njërës te katër të dhjetat më të vogla; rregulli që kufizoi më të voglat | Kane & Staiger (2002) | U konfirmua: "all but one of the elementary schools assigned an assistance team were in the bottom four deciles by school size"; "would have received an even larger share of the assistance teams, except for a rule" |
| Rritja mesatare nuk ndryshon; varianca më shumë se 4 herë | Kane & Staiger (2002) | U konfirmua: "There is no significant difference in average performance across the deciles, but the variance in mean gain scores among schools in the smallest size decile was more than four times the variance among the largest decile" |
| 1998, 1.163 shkolla; pothuaj të gjitha më të lartat dhe më të ulëtat të vogla | Kane & Staiger (2002), figura 2 | U konfirmua: "for 1163 elementary schools in North Carolina in 1998"; "virtually all of the schools with the highest and lowest scores were small schools" |
| 74% e variancës së ndryshimit vjetor kalimtare | Kane & Staiger (2002) | U konfirmua: "74 percent of the variance in the change in math scores is transitory" |
| Mbi 80% te e pesta më e vogël, mbi 60% te më e madhja | Kane & Staiger (2002), figura 4 | U konfirmua: "More than 80 percent of the variance in the annual change in mean test scores among the smallest quintile"; "the proportion of the variance in annual changes due to nonpersistent factors was still over 60 percent" |
| Mesataret e thjeshta të viteve dhanë më shumë se gjysmën e fitimit | Kane & Staiger (2002) | U konfirmua: "more than doubling the R-squared of the forecast"; "simple averages of past test scores achieved more than half of this gain in forecast performance" |
| Klasa madhësie (5% më të mirët në secilën); prag në mes, shpërblime më të vogla për më shumë | Kane & Staiger (2002) | U konfirmua: "giving awards to the top 5 percent in each size class"; "establish thresholds closer to the middle"; "give smaller rewards to a larger group of schools" |
| De Moivre, 1730, rrënja katrore | Wainer (2007) | U konfirmua: "in 1730, a French mathematician, Abraham de Moivre, showed that the standard deviation does not increase in proportion to the sample. Instead, it is proportional to the square root of the sample size"; "the most dangerous equation" |
| Qarku me 100 banorë: nga më i ulëti te më i larti me një vdekje | Wainer (2007) | U konfirmua: "A county with, say, 100 inhabitants that has no cancer deaths would be in the lowest category. But if it has 1 cancer death it would be among the highest." |
| Qarqet me normat më të ulëta dhe më të larta: rurale, të vogla; të mëdhatë rreth 5 për 100.000 | Wainer (2007) | U konfirmua: "what the counties with the lowest and highest kidney-cancer rates have in common is low population"; "these healthful counties tend to be very rural"; "all counties at about 5 cases per 100,000 of population" |
| Katër herë më i madh = gjysma e shpërndarjes | Wainer (2007), ekuacioni i de Moivre-it | Rrjedh nga ekuacioni (σ/√n): √4 = 2. Llogaritje e redaksisë mbi formulën e burimit |
| Spitali: 45 dhe 15 lindje, ditë me mbi 60% djem; 21 / 21 / 53 | Tversky & Kahneman (1974) | U konfirmua: "In the larger hospital about 45 babies are born each day, and in the smaller hospital about 15"; "more than 60 percent of the babies born were boys"; "The larger hospital (21) / The smaller hospital (21) / About the same ... (53)"; "the number of undergraduate students who chose each answer" |
| Fondacioni, rreth 1,7 miliardë dollarë deri më 2001 | Wainer (2007) | U konfirmua: "By 2001, the Foundation had given grants to education projects totaling approximately $1.7 billion" (Wainer, nga burimet e tij) |
| Pensilvani, 1.662 shkolla; 6 nga 50 më të mirat ndër 3% më të voglat (12%, katërfish) | Wainer (2007) | U konfirmua: "the mean scores of the 1,662 separate schools"; "of the top-scoring 50 schools (the top 3 percent) six were among the smallest 3 percent"; "over-representation by a factor of four"; "we found 12 percent" |
| 9 nga 50 më të dobëtat (18%) ndër 50 më të voglat | Wainer (2007) | U konfirmua: "Nine of these (18 percent) were among the 50 smallest schools" |
| Klasa e 5-të pa lidhje; klasa e 11-të, më të mëdhatë më mirë | Wainer (2007) | U konfirmua: "the regression line ... is essentially flat"; "overall, students at bigger schools do better" |
| Tetor 2005: fondacioni largohet nga ndarja e shkollave të mëdha | Wainer (2007), nga Seattle Times | U konfirmua: "On October 26, 2005, The Seattle Times reported: [t]he Gates Foundation announced last week it is moving away from its emphasis on converting large high schools into smaller ones" |
| Mesatarja 80.000; të shënuarat 16.000 (norma të papërpunuara) dhe 190.000 (mesatare posteriore) | Gelman & Price (1999) | U konfirmua: "the average county population is 80,000, but the expected average population of the highlighted counties is 16,000 if highlighting is based on raw means or 190,000 if highlighting is based on posterior means" |
| 3.082 qarqe; e dhjeta e sipërme e shënuar | Gelman & Price (1999) | U konfirmua: "the 3082 values of log10 nj for U.S. counties"; "the top 10 per cent of counties" |
| Nuk dinë hartë plotësisht të kënaqshme | Gelman & Price (1999) | U konfirmua: "we know of no satisfactory solution to the problem of generating maps for general use" |
| Site Compare: minimumet dhe numërimet jashtë | `src/js/site-compare.js`, `src/_data/siteCompare.json` | U konfirmua: "for example 30 routes, 1,000 units handled, 5 shifts or 2 audits"; "Counts are left out: they grow with the size of a site." |
| Redaksia | Redaksia | Interpretim i redaksisë, i shënuar me `reading: true` dhe në shënimet e faqeve ("the editors'"); karta e faqes 8 është propozim, jo kërkim |
