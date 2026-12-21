# Management Review Nr. 138 · Paragjykimi i mbijetuesve: të dhënat që mungojnë

Blloku: KPI. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/138.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **Elton, Gruber & Blake (1995)**, "Survivorship Bias and Mutual Fund Performance", NYU Stern, Finance Department
  Working Paper FD-94-27 (drafti i parë tetor 1994, rishikuar mars 1995), nga arkivi i NYU-së (hdl 2451/27234): skanim
  pa tekst; u lexua i plotë me njohje optike të tekstit (tesseract), faqja e rrotulluar e tabelës 2 u lexua veçmas.
  Versioni i botuar në Review of Financial Studies 9(4), 1996, nuk u lexua; shifrat vijnë nga working paper-i dhe
  shënimi i faqes e thotë. Pa `via`.
- **Carhart, Carpenter, Lynch & Musto (2002)**, "Mutual Fund Survivorship", Review of Financial Studies 15(5):
  1439–1463: artikulli i botuar, nga faqja e Jennifer Carpenter në NYU; lexuar i plotë, me tabelat 1–6 dhe shtojcat.
  Pa `via`.
- **Eurostat, Statistics Explained, "Business demography statistics"** (të dhëna të tetorit 2026, përditësimi i
  radhës 27 janar 2027): lexuar e plotë.
- **Eurostat, tabela bd_size** (përditësuar 23 tetor 2026), BE-27, të gjitha madhësitë, ekonomia e biznesit (B–S pa
  O dhe S94), viti 2024: shkalla e mbijetesës (ENT_SRVLR_BRTH_PC) dhe rritja e punësimit te mbijetuesit
  (GRW_EMP_SRVL_PC), nxjerrë përmes API-së së Eurostat-it dhe lexuar të gjitha vlerat e kërkuara.

Nuk u përdor: **memorandumi i Abraham Wald-it (1943)** për dëmtimet e avionëve (DTIC, 403) dhe ribotimi i CNA-së nuk u
hapën; historia e bombarduesve nuk ritregohet dhe faqja 5 e thotë. **Mangel & Samaniego (1984)** (revistë e mbyllur),
**Brown, Goetzmann, Ibbotson & Ross (1992)** (pa kopje të hapur të verifikuar), **Denrell (2003)** (ORA pa skedar) dhe
**Malkiel (1995)** nuk u lexuan. Kolona e AMS-së për Wald-in ktheu 403. Emri i bazës së të dhënave që Carhart et al.
japin si shembull për kushtëzimin në fund të periudhës nuk hyri (emër kompanie). Shifrat e Eurostat-it për vende të
veçanta dhe sektorë nuk hynë; shkallët e BE-së për katër e pesë vite nuk botohen në bd_size dhe faqja e thotë.

Nuk përsëritet: numrat e vegjël dhe renditjet janë te Nr. 128, kthimi drejt mesatares te Nr. 82, kush shkruan vlerësime
online (paragjykimi i zgjedhjes së vetvetishme) te Nr. 108, pse ikin njerëzit te Nr. 14. Asnjë numër i mëparshëm nuk
ka paragjykimin e mbijetuesve, fondet e shkrira ose mbijetesën e ndërmarrjeve. Shënimet e faqeve 5 dhe 8 çojnë atje.

Lidhjet: mjeti `/tools/kpi-diagnostic/` është diagnostikim dyminutësh për një KPI që u bë e kuqe (dhjetë pohime:
qartësia, aftësia, kapaciteti, dizajni i procesit, pronësia); karta e faqes 8 kontrollon para tij që shifra numëron
ende të gjithë. Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "ndoqën 361 fondet deri në 1993 dhe i gjetën të gjitha" u bë "ndoqën 207 më
të mëdhatë" (vetëm fondet me të paktën 15 milionë u ndoqën një nga një; për të voglat u përdor i njëjti raport);
"u shkrinë në fonde të së njëjtës kompani" u bë "shpesh të së njëjtës kompani" ("often within the same family of
funds"); "te mbijetuesit fondi mesatar e mundte pak pikën e krahasimit" u bë "pothuajse barazonte" (alfa −0,13%);
"rritja humbi kreun" u bë "rritja pësoi korrigjimin më të madh" (te mbijetuesit kreu ishte fitimi maksimal, 0,72%,
jo rritja, 0,68%). Teksti i working paper-it shkruan alfën e fondeve të shkrira me kriterin e dyfishtë "2.9052%"
pa minus, ndërsa tabela 2 jep −2,9052%; numri nuk e përdor këtë shifër. Teksti jep paragjykimin e kthimit bruto
"1.875", tabela 1,8743%; përdoret vetëm në tabelën e fakteve.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| 361 fonde aksionesh në katalogun e 1977-ës (të dhëna të 1976-ës); 207 me të paktën 15 milionë, 154 nën | Elton, Gruber & Blake (1995), pjesa II | U konfirmua: "We initially started with the 361 funds categorized as having a "common stock" investment policy in the 1977 edition of Wiesenberger's Investment Companies"; "those funds with $15 million or more in total net assets (207) and those with under $15 million in total net assets (154)" |
| 42 nga 207 u shkrinë, 146 mbijetuan, 19 të kufizuara; 13 të zhdukura pa shpjegim: 12 shkrirje, 1 ndryshim emri | Elton, Gruber & Blake (1995), pjesa II, tabela 1 | U konfirmua: "we found that 42 of the 207 funds merged, 146 survived to the end of the sample period, and 19 were restricted funds"; "13 disappeared from Wiesenberger"; "twelve of these merged, and one had a name change" |
| U ndoqën deri në fund të 1993-shit; asnjë nuk u shpërbë | Elton, Gruber & Blake (1995), pjesa IV | U konfirmua: "Each fund was tracked to the end of 1993"; "We could track every fund in our sample, and none dissolved." |
| Shkrihen shpesh brenda së njëjtës familje; kompania vazhdon të fitojë tarifa, historia e dobët fshihet nga bazat e të dhënave | Elton, Gruber & Blake (1995), hyrja | U konfirmua: "merged into another fund, often within the same family of funds (sponsoring organization). The effect and perhaps intent of this is that the sponsoring organization continues to earn fees on the investors’ capital while the record of the fund's poor performance is deleted from most hard copy and computerized sources of data." |
| 2,3% e fondeve shkrihen çdo vit | Elton, Gruber & Blake (1995), pjesa III | U konfirmua: "The percentage of funds that merge in each year is 2.3%" |
| Alfa vjetore −3,6% në tre vitet para shkrirjes; fondet pritëse +1,7% | Elton, Gruber & Blake (1995), pjesa V | U konfirmua: "The DIM funds had an average annualized alpha of -3.6% before merger, while for this same period of time the partner funds had an average annualized alpha of +1.7%" |
| Mbijetuesit −0,13%, të shkrirat −2,88%, të gjitha −1,03%; paragjykimi 0,91 pikë në vit | Elton, Gruber & Blake (1995), tabela 2, paneli A | U konfirmua: "3-Index alpha -0.1269% -2.8779% -1.0338% 0.9069%"; teksti: "the alpha for the combined sample is -1.0338%" |
| Duke ndjekur paratë në fondet pritëse: 0,77 pikë në vit | Elton, Gruber & Blake (1995), tabela 2, paneli B | U konfirmua: "3-Index alpha -0.1269% -2.4675% -0.8985% 0.7716%" |
| Kthimi bruto: paragjykimi 1,87 pikë | Elton, Gruber & Blake (1995), tabela 2 | U konfirmua: "Raw return 14.6832% 8.9977% 12.8089% 1.8743%" (teksti: 1.875) |
| Dhjeta më e vogël −0,342% / −0,718%, më e madhja −0,394% / −0,308%; të voglat më shumë se dyfish më keq (grafiku i faqes 6) | Elton, Gruber & Blake (1995), tabela 9 | U konfirmua: "smallest decile -0.342% -0.718%"; "largest decile -0.394% -0.308%"; "the smaller funds perform much worse, with a negative alpha more than twice the negative alpha of the large funds" |
| Fitim maksimal 0,720% / −0,341%; rritje 0,680% / −0,655%; rritje e të ardhura −0,649% / −1,049%; rritja korrigjimi më i madh (grafiku i faqes 6) | Elton, Gruber & Blake (1995), tabela 10 | U konfirmua: "max. cap. gain 0.720% -0.341%"; "growth 0.680% -0.655%"; "growth & income -0.649% -1.049%"; "All fund categories have negative alphas"; "growth ... has the biggest adjustment in alpha" |
| 2.071 fonde amerikane të aksioneve të diversifikuara, 1962–1995; 1.346 aktive në fund; 725 të zhdukura (kopertina) | Carhart et al. (2002), pjesa 1 dhe tabela 1 | U konfirmua: "a total of 2071 diversified equity funds, 1346 of them still operating as of December 31, 1995"; "Of the 725 nonsurviving funds"; tabela 1: 417 të shkrira, 258 të likuiduara, 14 e 36 të tjera |
| Largimi 3,6% në vit: 2,2% shkrirje, 1,0% likuidim | Carhart et al. (2002), pjesa 1 | U konfirmua: "The average annual fund attrition rate from 1962 to 1995 is 3.6%"; "2.2% per year disappear due to merger and 1.0% disappear because of liquidation" |
| Të zhdukurat rreth 4% në vit më keq; të likuiduarat më keq | Carhart et al. (2002), pjesa 1 | U konfirmua: "nonsurviving funds underperform survivors by about 4% per year. Liquidated funds exhibit the worst relative performance." |
| Paragjykimi sipas dritares: 1 vit 0,07; 5 vite 0,37; 10 vite 0,66; 15 vite 0,85; 20 vite 0,94 (grafiku i faqes 4) | Carhart et al. (2002), tabela 3 | U konfirmua nga tabela 3 ("Survivor bias" 0.07%, 0.37%, 0.66%, 0.85%, 0.94%; edhe 25 vite 0.99%, 30 vite 1.04%, 34 vite 1.06%); kthime të rregulluara sipas grupit me të njëjtin objektiv |
| Për 15 vite e më shumë, rreth 1 pikë në vit | Carhart et al. (2002), pjesa 2 | U konfirmua: "For time periods of 15 years or longer, 1% is probably a good approximation of the bias in mean annual performance estimates introduced by end-of-sample conditioning." |
| Dy mënyra: fundi i periudhës dhe periudha pas datës | Carhart et al. (2002), hyrja | U konfirmua: "End-of-sample conditioning includes only the funds extant at the end of the sample period. Look-ahead conditioning requires funds to survive some minimum length of time after a reference date" |
| Kostot vjetore: pjerrësia −1,15 te të gjitha, −0,44 te ato që zgjatën pesë vite | Carhart et al. (2002), tabela 5 | U konfirmua: "The multiple regression slope on expense ratio declines from −1.150 to −0.440." |
| BE 2024: shkalla e mbijetesës pas 1, 2, 3 vitesh 80,52%, 66,95%, 57,18% (grafiku i faqes 7) | Eurostat, bd_size | U konfirmua nga API-ja: ENT_SRVLR_BRTH_PC, EU27_2020, TOTAL, 2024: Y1 80.52, Y2 66.95, Y3 57.18; Y4 dhe Y5 pa vlerë për BE-në |
| Shkalla e mbijetesës = të mbijetuarat e moshës n / lindjet e vitit të lindjes | Eurostat, bd_size (përkufizimi i treguesit) | U konfirmua: emri i treguesit në tabelë: "Survival rate - enterprise survivals of respective age, divided by enterprise births in respective birth year - percentage" |
| Rritja e punësimit te mbijetuesit matet kundrejt vitit të lindjes | Eurostat, bd_size (përkufizimi i treguesit) | U konfirmua: "persons employed in enterprise survivals divided by persons employed in the same enterprises in the year of birth" |
| Të mbijetuarat 3-vjeçare punësonin 64% më shumë se në 2021, 5-vjeçaret 72% më shumë se në 2019 | Eurostat, Statistics Explained | U konfirmua: "5-year-old enterprises employed 72% more people in 2024 compared with 2019, 3-year-old enterprises employed 64% more people in 2024 compared with 2021" |
| Biznesi që ia del mbijeton dhe punëson | Eurostat, Statistics Explained | U konfirmua: "if the activity of the enterprises is successful, the enterprise survives and hires more people" |
| Regjistrat kombëtarë; mbijetesa ndiqet deri në 5 vite | Eurostat, Statistics Explained | U konfirmua: "Data comes from the national statistical business registers"; "survival (followed up to 5 years after birth)" |
| Karta e faqes 8 | Redaksia | Propozim i redaksisë, i pa provuar; faqja e thotë |
