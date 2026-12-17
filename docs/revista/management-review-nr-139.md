# Management Review Nr. 139 · Punonjësit më të moshuar: çfarë i bën mosha rendimentit

Blloku: Njerëzit. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/139.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **Börsch-Supan & Weiss (2013)**, "Productivity and age: Evidence from work teams at the assembly line", GSBE
  Research Memorandum RM/13/029, Universiteti i Maastrichtit (doi:10.26481/umagsb.2013029): PDF-ja e plotë nga
  depoja e universitetit, me shtojcat A–D, me pdftotext. U lexua e gjitha. Versioni i botuar (Journal of the Economics
  of Ageing 7, 2016, 30–42) është i mbyllur dhe nuk u lexua; karta e burimit emërton punimin e 2013-s dhe përmend
  botimin. Punimi emërton pronarin e fabrikës; numri nuk e emërton (thotë vetëm "fabrikë kamionësh në jug të
  Gjermanisë"). Pa `via`.
- **Skirbekk (2004)**, "Age and Individual Productivity: A Literature Survey", Vienna Yearbook of Population
  Research 2004, f. 133–153 (doi:10.1553/populationyearbook2004s133): PDF-ja e plotë nga Akademia Austriake e
  Shkencave. U lexua e gjitha. Studimet që ai përmbledh (Verhaegen & Salthouse 1997, McEvoy & Cascio 1989, U.S.
  Department of Labor 1957, Ilmakunnas et al. 1999, Ericsson & Lehmann 1996) përdoren vetëm "siç i raporton
  Skirbekk", dhe shënimet e faqeve 5 dhe 7 e thonë. Pa `via`.
- **Karanika-Murray et al. (2024)**, "Curvilinear Relationships Between Age and Job Performance and the Role of Job
  Complexity", Work, Aging and Retirement 10(2), 156–173 (doi:10.1093/workar/waac006), CC BY: PDF-ja e plotë nga
  depoja e UEA-s (faqja e OUP ktheu 403). U lexua e gjitha. Pa `via`.
- **Eurostat, lfsa_ergan** (shkalla e punësimit sipas moshës, %): të dhënat nga API-ja e Eurostat, të përditësuara
  më 10 dhjetor 2026, për BE-27 (2020) dhe Gjermaninë, grupmoshat 20–64, 55–59, 55–64 dhe 60–64, 2010–2025. Pa `via`.

Nuk u përdor: meta-analiza e Ng & Feldman (2008) është e mbyllur; përmendet vetëm te Karanika-Murray, ndaj nuk hyri.
Pekkarinen & Uusitalo (IZA DP 6909) nuk u hap (403); versionet e econstor dhe MEA DP 148-07 të Börsch-Supan & Weiss u
bllokuan nga kontrolli i robotëve, ndaj u përdor PDF-ja e Maastrichtit. Studimi i Börsch-Supan et al. (2021) për
shërbimet është i mbyllur. Shifra 55–64 vjeç e Eurostat (66,4% më 2025) u la jashtë grafikut për të mos e mbushur;
grafiku ka 20–64, 55–59, 60–64 dhe Gjermaninë 60–64. Asnjë emër kompanie.

Nuk përsëritet: kurba e të mësuarit është te Nr. 103, hyrja e punonjësve të rinj te Nr. 24, puna e sëmurë
(presenteeism) te Nr. 129, puna me turne te Nr. 45. Asnjë numër i mëparshëm nuk trajton moshën dhe rendimentin (u
kontrollua me grep te `lib/weekly/issues/` dhe `lib/weekly/sources.js`); mosha del vetëm kalimthi te Nr. 100 dhe 119.

Lidhjet: mjeti `/tools/skills-matrix/` (`src/_data/skillsMatrix.json`) regjistron kush e bën cilën detyrë në pesë
nivele ("Not trained", "In training", "With support", "Independent", "Can train"); "Can train" përshkruhet "Teaches
the task and signs off the level of others". Mjeti nuk mban moshë; faqja 8 e thotë, dhe pyetjet janë propozim i
redaksisë, jo pjesë e mjetit. Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "pa rënie deri në 65" u bë "deri të paktën në 60" (autorët: "measured rather
precisely up to age 60"; mbi 60 ka pak vëzhgime). "Të moshuarit bëjnë më pak gabime" u bë "pak më shumë gabime të
vogla, shumë më pak të rënda". "Shpejtësia e perceptimit bie që herët" u hoq nga lista (Skirbekk jep majën e GATB-së në
të 20-at dhe fillim të 30-ave, por si të dhëna të një çasti); lista thotë "shpejtësia dhe arsyetimi, qartë deri në 50".
Emri i meta-analizës është "Verhaegen" siç e shkruan Skirbekk. Te Karanika-Murray, paragrafi për përshtatshmërinë
(adaptivity) shkruan gabimisht "proactivity decreased until 41.5"; numri nuk e përdor këtë shifër. Tabela 2 e
Börsch-Supan & Weiss jep 1.676.030 vëzhgime, teksti 1.767.030; numri nuk e përdor këtë shifër.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Fabrikë kamionësh në jug të Gjermanisë, punë me ritëm të caktuar | Börsch-Supan & Weiss 2013, seksioni 2 | U konfirmua: "The truck assembly plant is located in the South of Germany"; "in a fixed time that is given by the speed of the conveyor belt" |
| E zgjodhën sepse mosha duhej të dëmtonte; forcë dhe shkathtësi | Börsch-Supan & Weiss 2013, seksioni 1 | U konfirmua: "it stacks our cards against finding flat or increasing productivity with age"; "requires more physical strength, dexterity, agility etc." |
| 3.824 punonjës, 100 ekipe, 973 ditë, 2003–2006 | Börsch-Supan & Weiss 2013, tabela 2 dhe seksioni 2 | U konfirmua: "Unbalanced panel of 3,824 workers in 100 work teams on 973 work days." |
| 8.564 gabime, pesha 5 deri 95 | Börsch-Supan & Weiss 2013, seksioni 2 | U konfirmua: "We observe 8564 errors in 100 teams on 973 days."; "The severity weights range from 5 to 95 with mean 11 (median 10) and standard deviation 5.7." |
| Rreth 5% mbi 55 vjeç | Börsch-Supan & Weiss 2013, seksioni 2 | U konfirmua: "About 5% of the workers are older than 55 years." |
| Mungesat: sëmundje 6%, pushime 12%, ditë kompensimi 6%; luhatja e rastësishme | Börsch-Supan & Weiss 2013, seksioni 3.2 | U konfirmua: "some workers call in sick (6%) and others are on vacation (12%) or have compensatory time off for extra hours workers (6%). This day-to-day fluctuation within the core team is random and not the result of any management decision." |
| Pa rënie deri të paktën në 60 | Börsch-Supan & Weiss 2013, seksioni 4.1 | U konfirmua: "Our main result is no evidence for a productivity decline in this assembly plant at least until age 60." |
| Gabimet e peshuara bien deri në 65, të sakta deri në 60 | Börsch-Supan & Weiss 2013, seksioni 4.1 | U konfirmua: "The average sum of severity-weighted errors declines until age 65. It is measured rather precisely up to age 60." |
| Më shumë gabime, por më pak të rënda | Börsch-Supan & Weiss 2013, seksioni 4.1 | U konfirmua: "Older workers make significantly more errors. On the other hand, the severity of errors is strongly decreasing with age" |
| Vetëm 3 nga 9 grupmosha domethënëse për numrin e gabimeve; rëndesa shpjegohet nga mosha | Börsch-Supan & Weiss 2013, seksioni 4.1 | U konfirmua: "the severity of errors is mostly explained by the age variables while the control variables are mostly insignificant"; "Only three of the nine age splines are significant but almost all control variables." |
| Të moshuarit dinë cilat gabime të rënda të shmangin (leximi i autorëve) | Börsch-Supan & Weiss 2013, seksioni 4.1 | U konfirmua: "older more experienced workers seem to know better which severe errors to avoid by all means" |
| Përvoja kompenson efektin e mbetur të moshës | Börsch-Supan & Weiss 2013, seksioni 4.2 | U konfirmua: "The sum of error weights is larger in older work teams if job tenure is held constant."; "work teams with longer average job tenure and supposedly more experience have a lower sum of error weights"; "workers who are not able to accumulate experience in the plant face decreasing productivity as they age" |
| Cikle 2–12 minuta, efekti shumë i vogël | Börsch-Supan & Weiss 2013, seksioni 4.2 | U konfirmua: "variation in cycle times in our sample is between 2 and 12 minutes"; "the coefficient is tiny so that the age productivity profile is virtually unaffected" |
| Ditët e nxehta: të moshuarit poshtë, të rinjtë lart; ajër i kondicionuar pas 2006 | Börsch-Supan & Weiss 2013, seksioni 4.2 dhe shënimi 22 | U konfirmua: "On hot and humid days (>30°C and >70% relative humidity), older workers' productivity goes down while, maybe somewhat surprisingly, younger workers' productivity is higher on these days."; "After 2006, the assembly hall was equipped with air condition." |
| Paga nuk varet nga përpjekja; këshilli i punonjësve, lidhje anonime | Börsch-Supan & Weiss 2013, seksioni 1 dhe shënimi 13 (seksioni 2) | U konfirmua: "Workers cannot affect their wage income through higher or lower effort"; "the works council vetoed the linkage of the error data to the personnel data"; "allowed us to establish an anonymized version of such a link" |
| Një fabrikë e vetme | Börsch-Supan & Weiss 2013, seksioni 5 | U konfirmua: "Our results refer to a single plant only." |
| BE, 20–64: 67,8% (2010), 76,1% (2025) | Eurostat lfsa_ergan | U konfirmua: EU27_2020, Y20-64, T: 2010 = 67.8; 2025 = 76.1 |
| BE, 55–59: 59,5% (2010), 77,3% (2025) | Eurostat lfsa_ergan | U konfirmua: Y55-59: 2010 = 59.5; 2025 = 77.3 |
| BE, 60–64: 28,4% (2010), 55,0% (2025) | Eurostat lfsa_ergan | U konfirmua: Y60-64: 2010 = 28.4; 2025 = 55.0 |
| Gjermania, 60–64: 41,1% (2010), 67,6% (2025) | Eurostat lfsa_ergan | U konfirmua: DE, Y60-64: 2010 = 41.1; 2025 = 67.6 |
| Gjermania, 55–59: 83% dhe 20–64: 81% (2025) | Eurostat lfsa_ergan | U konfirmua: DE, Y55-59: 2025 = 83.1; Y20-64: 2025 = 81.1 |
| Ndërprerje serie: BE 2021, Gjermania 2010–2012 dhe 2020–2021 | Eurostat lfsa_ergan | U konfirmua: shenja "b" te 2021 për BE-në; te 2010, 2011, 2012, 2020 dhe 2021 për Gjermaninë |
| Aftësitë fluide bien, ato të kristalizuara mbeten | Skirbekk 2004, seksioni 2 | U konfirmua: "verbal skills (crystallised abilities) remain virtually unchanged, while reasoning and speed (fluid abilities) decline with age" |
| Arsyetimi, shpejtësia, kujtesa: rënie e qartë deri në 50; 91 studime | Skirbekk 2004, seksioni 2 (Verhaegen & Salthouse 1997) | U konfirmua: "Verhaegen and Salthouse (1997) present a meta-analysis of 91 studies"; "reasoning, speed and episodic memory, decline significantly by the age of 50" |
| Zgjidhja e problemeve të reja | Skirbekk 2004, seksioni 3 | U konfirmua: "less able than young individuals to reorient themselves to new task requirements and to solve novel problems" |
| Përvoja: 3,8 vjet; mjeshtëria rreth 10 vjet | Skirbekk 2004, seksioni 3 | U konfirmua: "job duration improves job performance for only up to a length of 3.8 years"; "it takes roughly 10 years to achieve expert competence" |
| Daktilografistët e moshuar kompensojnë | Skirbekk 2004, seksioni 3 (Salthouse 1984) | U konfirmua: "older typists use more efficient work strategies and therefore work as effectively as their younger counterparts despite their reduced speed" |
| Problemet që vijnë rrallë | Skirbekk 2004, seksioni 8 | U konfirmua: "know better how to deal with problems arising with relatively low frequencies" |
| Humbjet më të mëdha ku vlejnë problemet, të mësuarit, shpejtësia | Skirbekk 2004, abstrakti | U konfirmua: "particularly strong when problem solving, learning and speed are important" |
| Të dhënat e një çasti japin kulm më të ri | Skirbekk 2004, seksioni 2 | U konfirmua: "Cross-sectional analyses ... typically find a younger ability peak than longitudinal data" |
| 96 studime, asnjë efekt i qartë | Skirbekk 2004, seksioni 5 (McEvoy & Cascio 1989) | U konfirmua: "review 96 studies on the impact of the employee's age on supervisors' assessment and sales records and find no clear effect of age on productivity" |
| Vlerësimi mund të shpërblejë besnikërinë | Skirbekk 2004, seksioni 5 | U konfirmua: "managers may wish to reward older employees for their loyalty and past achievements" |
| 1957: −14% këpucët, −17% mobiljet | Skirbekk 2004, seksioni 5 (U.S. Department of Labor 1957) | U konfirmua: "At the end of the career, productivity declines by 14% in the men's footwear industry, and 17% in the household furniture industry." |
| U e përmbysur, 30-at dhe 40-at, pas 50 më e ulët, paga më e lartë | Skirbekk 2004, seksioni 5 | U konfirmua: "individuals in their 30s and 40s have the highest productivity levels. Employees above the age of 50 are found to have a lower productivity than younger individuals, in spite of their higher wage levels." |
| Përzgjedhja: të mirët ngrihen, të dobëtit largohen | Skirbekk 2004, seksioni 5 | U konfirmua: "Good workers get promoted, while inefficient workers lose their jobs or are demoted." |
| 903 punonjës, administratë vendore në Britani, 2014 | Karanika-Murray et al. 2024, metoda | U konfirmua: "a final sample of 903 participants"; organizatë "in Great Britain, in 2014" |
| Asnjë lidhje mosha–zotësia | Karanika-Murray et al. 2024, rezultatet | U konfirmua: "there was no relationship between age and proficiency" |
| Nisma: bie deri 40, sërish nga 55; në punët komplekse rritet pas 44 | Karanika-Murray et al. 2024, rezultatet | U konfirmua: "gradually decreasing until 40.1 years"; "start decreasing again at 55.3 years of age"; "plateaus until 44.2 years, and after that it starts to increase again" |
| Skills Matrix: pesë nivele, "Can train" | `src/_data/skillsMatrix.json` | U konfirmua: "Teaches the task and signs off the level of others"; mjeti nuk ka fushë moshe |
