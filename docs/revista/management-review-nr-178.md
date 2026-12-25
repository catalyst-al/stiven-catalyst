# Management Review Nr. 178 · Rritja që është vetëm çmim: shifrat në terma realë

Blloku: KPI. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/178.js`.

Çfarë u lexua dhe si (22 dhjetor 2026):

- **Destatis, Pressemitteilung Nr. 449** (18 dhjetor 2026), xhiroja e hoteleri-gastronomisë në tetor 2026: faqja e plotë. Pa `via`.
- **Destatis, Pressemitteilung Nr. 415** (30 nëntor 2026), xhiroja e pakicës në tetor 2026: faqja e plotë. Pa `via`.
- **Destatis, Pressemitteilung Nr. 429** (10 dhjetor 2026), çmimet e konsumit në nëntor 2026: faqja e plotë, me tabelën. Pa `via`.
- **Destatis, faqja tematike "Reallöhne und Nominallöhne"**: faqja e plotë, me pyetjet e shpeshta dhe formulën; shifrat e
  tremujorit u krahasuan edhe me Pressemitteilung Nr. 411 (26 nëntor 2026). Faqja përditësohet; viti është ai i leximit. Pa `via`.
- **Moraes Ferreira et al. (2024)**, Journal of Economic Psychology: u lexua i plotë preprint-i i autorëve (OSF, fh597), jo versioni
  i botuesit dhe jo shtojca. Faqja 6 e thotë "read as the authors' preprint". Pa `via`.
- **Smith (2002)**, Warwick Economic Research Papers 649: PDF-ja e plotë nga AgEcon Search, me tabelat 1–4. Pa `via`.

Çfarë nuk u përdor dhe pse: Shafir, Diamond & Tversky (1997) dhe Fehr & Tyran (2001) nuk u hapën në tekst të plotë; te AEA u hapën
vetëm shtojcat e Fehr & Tyran (2014) dhe Petersen & Winn (2014); Weber et al. (2009) dha vetëm abstraktin. Faqja e Eurostat-it për
metodologjinë e HICP u lexua e plotë, por nuk duhej. Për TVSH-në në gastronomi nuk u hapën as ligji, as faqet e qeverisë;
prandaj numri thotë vetëm se xhiroja dhe çmimet janë pa TVSH, dhe nuk shpjegon pse u rritën çmimet neto.

Nuk përsëritet: stinët janë te Nr. 148, përqindjet relative te Nr. 118, synimet me numra të rrumbullakët te Nr. 122, paga sipas
rezultatit te Nr. 113. Ky numër nuk merr shifra prej tyre.

Lidhjet: mjeti `/tools/ops-report/` (`src/_data/opsReport.json`): çdo tregues me kolonat "This period", "Period before", "Change",
"Target"; shumica janë numërime dhe norma, për hotelin edhe ADR dhe RevPAR. Mjeti nuk korrigjon për çmimet; hyrja e faqes 8 e thotë.
Nuk ka ese të autorit për temën.

Pohime që u ndryshuan gjatë kontrollit: plani niste me shifrat e shtatorit (Nr. 405); u zëvendësuan me ato të tetorit, që janë më të
reja dhe përputhen me muajin e pakicës. "Shumica e raporteve tregojnë vetëm shifrën në euro" u bë "shumë raporte", sepse nuk ka
statistikë. "Njerëzit prisnin që Maria të ikte, megjithëse e dinin" u nda sipas grupeve, sepse çdo pyetje iu bë një grupi tjetër.
Normat e rrumbullakuara të pagave japin 1,4, jo 1,3; shënimi i faqes 5 e thotë.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Hoteleri-gastronomi: +4,4% nominale, −2,7% reale | Destatis Nr. 449 | U konfirmua: "Im Vergleich zum Vorjahresmonat Oktober 2025 sank der Umsatz real um 2,7 %, wohingegen er nominal um 4,4 % stieg" |
| Gastronomia: +5,5% nominale, −2,3% reale | Destatis Nr. 449 | U konfirmua: "Im Vergleich zum Oktober 2025 sank der Umsatz real um 2,3 %, wohingegen er nominal um 5,5 % stieg" |
| Hotelet: +1,2% nominale, −3,6% reale | Destatis Nr. 449 | U konfirmua: "Gegenüber Oktober 2025 fiel der Umsatz real um 3,6 % und stieg nominal um 1,2 %" |
| Të dyja shifrat në krye, reale e para; paraprake; pa TVSH | Destatis Nr. 449 | U konfirmua: "vorläufig, kalender- und saisonbereinigt"; "Nettoumsätze, also ohne Mehrwertsteuer, abgebildet und mit einem entsprechenden Preisindex auf Basis von Nettopreisen (ohne Mehrwertsteuer) bereinigt" |
| Pakica: +0,9% nominale, −2,1% reale | Destatis Nr. 415 | U konfirmua: "-2,1 % zum Vorjahresmonat (real)"; "+0,9 % zum Vorjahresmonat (nominal)" |
| Karburantet: +14,6% nominale, −6,4% reale; me dyqanet | Destatis Nr. 415 | U konfirmua: "ging der reale Umsatz um 6,4 % zurück, während der nominale Umsatz um 14,6 % zunahm"; "auch die Verkäufe in den Tankstellenshops enthalten" |
| Online: +6,7% nominale, +6,1% reale | Destatis Nr. 415 | U konfirmua: "wuchs der Umsatz im Internet- und Versandhandel real um 6,1 % und nominal um 6,7 %" |
| Hendeku i çmimit: 22, 8, 5, 3, nën 1% | Redaksia nga Destatis | Llogari e redaksisë: 1,146/0,936 = 1,224; 1,055/0,977 = 1,080; 1,012/0,964 = 1,050; 1,009/0,979 = 1,031; 1,067/1,061 = 1,006 |
| Pagat T3 2026: +4,3%, çmimet +2,9%, reale +1,3% | Destatis, pagat | U konfirmua: "im 3. Quartal 2026 um 1,3 % höher"; "stiegen die Nominallöhne im selben Zeitraum um 4,3 % und die Verbraucherpreise um 2,9 %" |
| Herësi, jo diferenca | Destatis, pagat | U konfirmua: "als Veränderung dieses Quotienten berechnet und nicht durch Subtraktion"; "Reallohnindex = Nominallohnindex/Verbraucherpreisindex *100" |
| Inflacioni 2,6% në nëntor, 2,8% në tetor | Destatis Nr. 429 | U konfirmua: "lag im November 2026 bei +2,6 %"; "Oktober 2026: +2,8 %" |
| Restorante e hotele +3,2%, karburante +19,8%, ushqime +0,8%; indeksi 125,9 | Destatis Nr. 429 | U konfirmua: tabela, "Gaststätten- und Beherbergungsdienstleistungen … 3,2", "Kraftstoffe … 19,8", "Gesamtindex … 125,9" (2020 = 100); "Nahrungsmittel verteuerten sich … mit +0,8 %" |
| Karburantet me inflacionin e përgjithshëm: +11,5% | Redaksia nga Destatis | Llogari e redaksisë: 1,146/1,028 = 1,115 |
| 372 veta online, 2021–2022; 112, 118, 112 përgjigje | Moraes Ferreira 2024 | U konfirmua: "the sample size was reduced to 372 participants"; "from December 2021 to July 2022"; tabela 1 |
| Maria: 78%, 49%, 62% | Moraes Ferreira 2024 | U konfirmua: tabela 1, "87 (78%)", "58 (49%)", "69 (62%)"; "despite Maria being the worker with a real salary increase" |
| Mbi 6.000 veta, 1991–1999, vetëm ata që mbetën në punë | Smith 2002 | U konfirmua: "follows more than 6,000 individuals over the nine years 1991-1999"; "restrict our sample to 'stayers'" |
| Ulja e pagës: më pak të kënaqur se të tjerët, jo se ata me pagë të ngrirë | Smith 2002 | U konfirmua: "workers who take nominal cuts are less happy, overall and specifically with their pay, than other workers whose pay does not fall. But versus those whose pay is rigid, those suffering nominal cuts report themselves no worse off" |
| Asnjë shenjë e iluzionit të parasë | Smith 2002 | U konfirmua: "We find no evidence that money illusion or loss aversion operate" |
| Leximet, radha e indekseve, njëzet artikujt, karta | Redaksia | Interpretim i redaksisë: shënuar si lexim, këshillë ose propozim; karta nuk është provuar |
