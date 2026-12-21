# Management Review Nr. 162 · Mesatarja që mashtron

Blloku: KPI. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/162.js`.

Çfarë u lexua dhe si (21 dhjetor 2026):

- **Destatis**, njoftimi për shtyp nr. 113 i 1 prillit 2026, "Mittlerer Bruttojahresverdienst lag 2025 bei 54 066
  Euro": faqja HTML nga destatis.de. U lexua e gjitha, me shënimet metodologjike. Pa `via`. Për krahasim u lexua edhe
  njoftimi nr. 134 i prillit 2025 (viti 2024); numri nuk e përdor.
- **Amt für Statistik Berlin-Brandenburg**, "Median oder arithmetisches Mittel?", seria "Statistik erklärt", 16 qershor
  2025: faqja HTML. U lexua e gjitha. Vlerat e shtatë pagave të shembullit janë vetëm në një figurë; numri merr vetëm
  shumën, medianën dhe mesataren që jep teksti. Pa `via`.
- **HFCN (2023)**, "The Household Finance and Consumption Survey: Results from the 2021 wave", ECB Statistics Paper
  Series No 46 (PDF nga ecb.europa.eu, 52 faqe): u lexuan me kujdes përmbledhja ekzekutive, seksioni 1 (metoda, tabela 1)
  dhe seksioni 4 (pasuria neto, grafiku 1, tabela 9); kapitujt e tjerë (pasuritë, borxhet, të ardhurat, konsumi, kutia
  për pandeminë) u shfletuan. Pa `via`.
- **Wang et al. (2024)**, "Investigating Length of Stay Patterns and Its Predictors in the South Wales Trauma Network",
  Advances in Rehabilitation Science and Practice 13: teksti i plotë nga XML-ja e PubMed Central (PMC10949546). U lexua
  i gjithi, me tabelat; materiali shtesë nuk u lexua. Pa `via`.

Asnjë temë nuk ndryshoi.

Nuk u përdor: Altman & Bland (1996), "Detecting skewness from summary information", BMJ, dhe Thompson & Barber (2000),
"How should cost data in pragmatic randomised trials be analysed?", BMJ: PubMed Central ka vetëm skanime, dhe si PDF-ja
e PMC-së ashtu edhe bmj.com kthyen një faqe sfide (reCAPTCHA, Cloudflare). Rregulli "devijimi standard më i madh se
mesatarja" jepet prandaj si lexim i redaksisë, pa emrin e tyre. Statistikat e Bundesbank-ut për vitin 2023 (PHF): faqja e
shtypit jep mesataren nominale (324.800 euro) por medianën vetëm të rregulluar për inflacionin, dhe artikulli i
Monatsbericht-it nuk u hap (faqe me JavaScript); u zëvendësua me raportin e ECB-së për eurozonën.

Nuk përsëritet: numrat e vegjël janë te Nr. 128, kthimi drejt mesatares te Nr. 82, përqindjet relative dhe absolute te
Nr. 118, paradoksi i Simpsonit te Nr. 132, hamendjet e shtrembëta që e shtyjnë mesataren te Nr. 83 (faqja e kërkimit).
Mediana përmendet te Nr. 124 (pagat dhe transparenca) vetëm si pikë krahasimi, jo si temë. U kontrollua me grep për
"median", "skew", "outlier" te `lib/weekly/issues/` dhe për "Destatis", "HFCS", "Bruttojahresverdienst" te
`lib/weekly/sources.js`; asnjë nga katër burimet nuk ishte aty.

Lidhjet: mjeti `/tools/time-study/` (`src/tools/time-study.njk`, `src/js/time-study.js`, `src/_data/timeStudy.json`):
tabela e elementeve ka kolonat "Median (s)", "Mean (s)", "Min (s)", "Max (s)", "CV %" dhe "Outliers"; kodi i shënon si
raste të veçanta kohët "more than 1.5 IQR away from the middle half" dhe vizaton një kuti (mediana, gjysma e mesme,
shtrirja) për çdo stacion. Mjeti punon me kohë të matura me kronometër; shënimi i faqes 8 e thotë. Nuk ka ese të autorit
për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: raporti i ECB-së ka një kontradiktë: seksioni 4 shkruan "13.1% for the mean and
12.4% for the median", ndërsa përmbledhja dhe tabela 9 japin 13,1% për medianën dhe 12,4% për mesataren. Numri nuk e
përdor rritjen, vetëm nivelet e 2021-s, që përputhen në të tri vendet. Te Wang et al. teksti shkruan "9.2% of the patients
did not survive" në grupin me qëndrim më të shkurtër, ndërsa tabela 1 jep 1.180 (7,18%); shënimi i faqes 6 e thotë.
"Mbledhja e të dhënave 2020–2021" për HFCS u bë "nga 2020 deri në fillim të 2022-s" (tabela 1: Çekia, Gjermania,
Greqia, Lituania, Austria deri në 2022). Vlerat e Destatis në grafik janë të rrumbullakuara në 100 euro. Gardhi 18 +
1,5 × 13 = 37,5 është llogaritje e redaksisë; artikulli jep vetëm "37 days". Rreshtat e modelit, prova e raportit
mesatare/medianë dhe karta janë të redaksisë.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Mediana e pagës bruto vjetore, kohë e plotë, 2025: 54.066 euro | Destatis (2026) | U konfirmua: "Der mittlere Bruttojahresverdienst, gemessen am Median, lag 2025 in Deutschland einschließlich Sonderzahlungen bei 54 066 Euro." |
| Mesatarja 64.441 euro; dallimi tregon se pagat e larta e ngrenë | Destatis (2026) | U konfirmua: "gemessen am arithmetischen Mittel betrug 64 441 Euro brutto"; "Der Unterschied zum Median von 54 066 Euro verdeutlicht, dass besonders hohe Verdienste den Durchschnittsverdienst nach oben beeinflussen." |
| 10% më të ulët deri 33.828; 10% më të lartë nga 100.719; 1% nga 219.110 | Destatis (2026) | U konfirmua: "erzielten die obersten 10 % der Vollzeitbeschäftigten 2025 einen Bruttojahresverdienst von 100 719 Euro oder mehr"; "33 828 Euro brutto oder weniger"; "219 110 Euro oder mehr" |
| Mesatarja rreth një e pesta mbi medianën; rreth 20.000 nën, mbi 160.000 mbi | Llogaritje e redaksisë nga Destatis (2026) | 64.441 / 54.066 = 1,19; 54.066 − 33.828 = 20.238; 219.110 − 54.066 = 165.044 |
| Kohë e plotë, ≥ 7 muaj, vitet e pjesshme në 12 muaj, me pagesat e veçanta | Destatis (2026), metoda | U konfirmua: "Es wurden nur Vollzeitbeschäftigte ... betrachtet"; "sieben und mehr Arbeitsmonaten"; "auf 12 Monate hochgerechnet"; "Sonderzahlungen wie Urlaubs- oder Weihnachtsgeld werden mit abgebildet" |
| Mediana e ndan shpërndarjen në gjysma; mesatarja = shuma / numri | Destatis (2026), metoda | U konfirmua: "der Quotient aus der Summe aller Werte und der Anzahl der Werte"; "der Wert ..., der eine Verteilung halbiert" |
| "im Mittel" = mediana, "im Durchschnitt" = mesatarja | Amt für Statistik Berlin-Brandenburg (2025) | U konfirmua: "Angaben wie „im Mittel“ oder „der Mittelwert“ beziehen sich auf den Median, Angaben wie „im Durchschnitt“ oder „durchschnittlich“ auf das arithmetische Mittel." Konventa e zyrës; numri e jep si të tillë |
| Kuzhina e sajuar: shtatë veta, mediana 2.000, 19.750 ÷ 7 = 2.821 | Amt für Statistik Berlin-Brandenburg (2025) | U konfirmua: "Ein fiktives Beispiel"; "sieben Mitarbeitenden"; "Koch 1 mit 2.000 EUR, ist der Median"; "19.750 EUR : 7 (Mitarbeitende) = 2.821 EUR" |
| Mesatarja > mediana: pak vlera të larta e ngrenë mesataren | Amt für Statistik Berlin-Brandenburg (2025) | U konfirmua: "Median < arithmetisches Mittel: Die Verteilung ist nach oben verzerrt, das heißt, ... wenige hohe Spitzenverdienste heben den Durchschnitt an." |
| HFCS: rreth 83.000 familje në valën e katërt | HFCN (2023), seksioni 1 | U konfirmua: "Approximately 83,000 households were surveyed in the fourth wave" |
| Pasuria neto 2021: mediana 123.500, mesatarja 292.100 euro | HFCN (2023), përmbledhja, tabela 9 | U konfirmua: "reaching €123,500 and €292,100 respectively"; tabela 9: "All households 103.9 123.5 ... 241.5 292.1" |
| Me qira 12,0 / 64,3; të punësuar 107,3 / 233,2; të vetëpunësuar 315,0 / 784,5 (mijë euro) | HFCN (2023), tabela 9 | U konfirmua: "Renter or other 9.4 12.0 27.0 54.4 64.3"; "Employee 86.1 107.3 20.8 191.4 233.2"; "Self-employed 247.6 315.0 9.9 597.4 784.5". Grupi "Renter or other" u përkthye "me qira" |
| Hendeku mes medianës dhe mesatares mbeti i gjerë për shkak të bilanceve të ndryshme | HFCN (2023), seksioni 4 | U konfirmua: "the gap between the median and the mean remained wide, due to the substantial heterogeneity in the structure of balance sheets across households" |
| Pasuria neto = pasuritë minus detyrimet; familjet e pasura të mbiperfaqësuara | HFCN (2023), 1, 4 | U konfirmua: "Net wealth, meaning the difference between total assets and total liabilities"; "most countries apply some type of oversampling of wealthy households" |
| Puna në terren 2020 – fillim 2022, sipas vendit | HFCN (2023), tabela 1 | U konfirmua: p.sh. "Finland January 2020 – June 2020"; "Germany April 2021 – January 2022"; "Greece October 2021 – April 2022" |
| Kohëzgjatja e qëndrimit si masë e zakonshme e performancës | Wang et al. (2024), hyrja | U konfirmua: "Length of stay (LOS) is a frequently used metric to judge the performance of trauma care." |
| 17.966 pacientë, Uellsi i Jugut, 2012–2021 | Wang et al. (2024) | U konfirmua: "Out of the 17 966 patients admitted between January 2012 and October 2021" |
| Mediana 10 (5–18), mesatarja 15,92 ± 21,65 ditë | Wang et al. (2024), rezultatet | U konfirmua: "a median of 10 (IQR, 5–18) and a mean of 15.92 ± 21.65 days" |
| Mbi 37 ditë: 1.520 pacientë, 8,5%; rreth percentili 91; rregulli 1,5 × IQR | Wang et al. (2024), rezultatet | U konfirmua: "cases exceeding 1.5 times the IQR range, which was calculated to be 37 days (around the 91th percentile for patients). Around 1520 patients(8.5%)" |
| 59% e qëndrimeve të gjata 75+, kundrejt 39% | Wang et al. (2024), tabela 1 | U konfirmua: "75 and over 6432 (39.11%) 899 (59.14%)" |
| Repartet geriatrike dhe të shtyllës kurrizore, qëndrimet më të gjata | Wang et al. (2024), figura 5 | U konfirmua: "patients admitted to geriatric wards experienced higher median LOS values"; "Subsequently, the median length of stay was also notably higher for patients admitted to the spinal injury unit, medical ward and CCU" |
| TARN: më shumë se tri net ose terapi intensive; të lidhura në SAIL | Wang et al. (2024), metodat | U konfirmua: "patients ... who have more than 3 overnight stays or are admitted to intensive care"; "through the Secure Anonymised Information Linkage (SAIL) databank" |
| Studim përshkrues, pa model | Wang et al. (2024), kufizimet | U konfirmua: "it is essential to validate and understand the relationships between these predictors and LOS through further modelling techniques" |
| 9,2% në tekst, 7,18% në tabelë | Wang et al. (2024) | Kontradiktë e burimit: "9.2% of the patients did not survive to discharge"; tabela 1: "Dead 1180 (7.18%)" |
| Time Study: mediana, mesatarja, min, maks, raste të veçanta 1,5 × IQR | `src/js/time-study.js` | U konfirmua: kolonat "Median (s)", "Mean (s)", "Min (s)", "Max (s)", "Outliers"; "the outliers are the cycles more than 1.5 IQR away from the middle half" |
| Rreshtat e modelit, prova e raportit, devijimi standard si shenjë, karta | Redaksia | Interpretim i redaksisë, i shënuar me `reading: true` dhe në shënimet e faqeve; karta është propozim, jo kërkim |
