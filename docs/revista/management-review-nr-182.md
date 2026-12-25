# Management Review Nr. 182 · Zero raste: çfarë vërteton një zero

Blloku: KPI. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/182.js`.

Çfarë u lexua dhe si (22 dhjetor 2026):

- **Hanley & Lippman-Hand (1983)**, "If Nothing Goes Wrong, Is Everything All Right?", JAMA: teksti i plotë, si riprodhim i skanuar te
  faqja e autorit të parë në McGill (jhanley.biostat.mcgill.ca/Reprints/If_Nothing_Goes_1983.pdf), i lexuar me OCR; tabela 2 nuk u lexua
  dhe nuk përdoret. Karta lidhet me DOI-n. Pa `via`.
- **Udhëzuesi ICH E1 (27 tetor 1994)**: PDF-ja e plotë nga database.ich.org. Pa `via`.
- **Eurostat, "Accidents at work statistics"** (të dhëna të shtatorit 2026): faqja e plotë. Është burimi ekzistues
  `injury-eurostat-2026` i Nr. 87. Pa `via`.
- **Chen & McGee (2008)**, "A Bayesian Approach to Zero-Numerator Problems…": PDF-ja e plotë nga jds-online.org. Pa `via`.

Çfarë nuk u përdor dhe pse: Eypasch et al. (1995), Jovanovic & Levy (1997), Tuyl et al. (2009) dhe "Driving to Safety" i RAND-it nuk u
hapën; udhëzuesi evropian SmPC (2009) u lexua vetëm pjesërisht, ndaj nuk citohet; letra në Saudi Journal of Anaesthesia (2022) u lexua, por
vetëm e zbaton të njëjtin rregull.

Nuk përsëritet: normat e lëndimeve dhe tabela e vendeve te Nr. 87, near miss-et te Nr. 63, numrat e vegjël te Nr. 128, regresi drejt
mesatares te Nr. 82, grafikët e kontrollit te Nr. 25. Vëllimi 20 i traktatit ("Numri me zhurmë") flet për muajt e mirë, vendet e vogla dhe
regresin; rregullin e treshit dhe zeron nuk i ka, dhe numri vetëm e tregon me gisht.

Lidhjet: mjeti `/tools/safety-cross/` (`src/_data/safetyCross.json`): regjistri sipas ditës, llojet nga aksidenti te vëzhgimi pozitiv, ditët
nga aksidenti i fundit, LTIFR dhe TRIR nga orët. Nuk e vlerëson zeron; hyrja e faqes e thotë. Eseja: "when-nothing-goes-wrong" (te matja).

Pohime që u ndryshuan gjatë kontrollit: "E1 kërkon 100 pacientë" u bë "pranon", sepse teksti thotë "considered to be acceptable".
"Mungon në shumicën e raporteve" u bë "në shumë raporte". Shembulli me lëndën e kontrastit shënohet hipotetik, siç e quajnë autorët.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Rregulli i treshit | Hanley & Lippman-Hand 1983 | U konfirmua: "we can be 95% confident that the chance of this event is at most three in n (ie, 3/n)" |
| Mirë për n > 30; te 10 raste 30% kundrejt 26% | Hanley & Lippman-Hand 1983 | U konfirmua në tekst; u rillogarit: 1 − 0,05^(1/10) = 25,9% |
| Origjina e panjohur | Hanley & Lippman-Hand 1983 | U konfirmua: "of unknown origin" |
| 15 në 10.000; 0 nga 167; 1,8% | Hanley & Lippman-Hand 1983 | U konfirmua; shembull hipotetik i autorëve; 3 ÷ 167 = 1,8% |
| 78%, 19%, 0,1% | Hanley & Lippman-Hand 1983 | U konfirmua; u rillogarit: 0,9985^167, 0,99^167, 0,96^167 |
| Pse na bind zeroja | Hanley & Lippman-Hand 1983 | U konfirmua: "it often seems to have a qualitative impact far in excess of its quantitative meaning"; "people may tend to expect that it cannot happen in the future" |
| 1.359 aksidente jo fatale për 100.000, 2024 | Eurostat | U konfirmua: "there were 1 359 non-fatal accidents per 100 000 employed people in 2024" |
| 1,65 aksidente fatale për 100.000, 2024 | Eurostat | U konfirmua: "there were 1.65 fatal accidents per 100 000 employed people in 2024" |
| Normat e ulëta dhe nënraportimi | Eurostat | U konfirmua: "Particularly low incidence rates for non-fatal accidents may reflect under-reporting"; "it is much more difficult to avoid reporting a fatal accident" |
| 87%, 50%, 25%, 3%, 0,1% sipas numrit të njerëzve | Redaksia, nga Eurostat | Llogaritje e redaksisë: (1 − 0,01359)^n për 10, 50, 100, 250, 500 = 87,2; 50,5; 25,5; 3,3; 0,1%; supozon rrezik të njëjtë dhe raste të pavarura |
| 221 vite-njerëz; rreth 1.800 vjet për 100 veta | Redaksia, nga Eurostat dhe rregulli i treshit | Llogaritje e redaksisë: 3 ÷ 0,01359 = 220,8; 3 ÷ 0,0000165 = 181.818 vite-njerëz |
| 6, 3, 1 dhe 0,1 për 100 | Hanley & Lippman-Hand 1983 | 3 ÷ n për 50, 100, 300, 3.000 |
| 100 pacientë për një vit; jo më shumë se 3% | ICH E1, pika 5 | U konfirmua: "this number of patients can provide reasonable assurance that the true cumulative one year incidence is no greater than 3%" |
| Nën 1 në 1.000 | ICH E1 | U konfirmua: "is not expected to characterise rare adverse events, for example, those occurring in less than 1 in 1000 patients" |
| 0,02% deri 0,6%, rreth 27 herë | Chen & McGee 2008 | U konfirmua: mesataret 0,00022 dhe 1/169 = 0,00592; raporti 26,9 është llogaritje e redaksisë |
| Zeroja nuk është vlerësim i saktë | Chen & McGee 2008 | U konfirmua: "This estimate is not accurate" |
| 60 veta, 14 near miss-e | Redaksia | Shembull hipotetik, i shënuar si i tillë; 3 ÷ 60 = 5 në 100 |
| Katër rreshtat e matjes dhe karta e zeros | Redaksia | Shënuar si propozim i redaksisë, i paprovuar |
