# Management Review Nr. 148 · Sezonaliteti: krahaso të njëjtën me të njëjtën

Blloku: KPI. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/148.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **Eurostat (2024)**, "ESS Guidelines on Seasonal Adjustment, 2024 edition" (doi:10.2785/705102): PDF-ja e plotë nga
  Eurostat; lexuar e plotë. Pa `via`.
- **Rudebusch, Wilson & Mahedy (2015)**, "The Puzzle of Weak First-Quarter GDP Growth", FRBSF Economic Letter 2015-16:
  PDF-ja nga faqja e Fed-it të San Franciskos; lexuar e plotë. Pa `via`.
- **Wright (2013)**, "Unseasonal Seasonals?", Brookings Papers on Economic Activity, vjeshtë 2013: PDF-ja nga faqja e
  Brookings. U lexuan abstrakti, hyrja, seksioni I dhe përfundimet; seksionet II–III dhe shtojca u shfletuan; komentet e
  diskutantëve nuk u lexuan. Faqja përdor vetëm shifra nga pjesët e lexuara. Pa `via`.
- **Eurostat, tabela sts_copr_m** (doi:10.2908/STS_COPR_M), prodhimi në ndërtim, Gjermani, indeks 2021 = 100: lexuar
  përmes API-së së Eurostat më 17 dhjetor 2026 (përditësimi i tabelës: 2026-12-17T11:00), në tri versione: i papërpunuar
  (NSA), i rregulluar për kalendarin (CA), i rregulluar për sezonin dhe kalendarin (SCA). Ndryshimet në përqindje janë
  llogaritje e redaksisë nga indeksi.

Nuk u përdor: tabela e papunësisë së Eurostat (une_rt_m) për Gjermaninë: u shkarkua, por seria mujore e papunësisë nuk
tregonte një sezon aq të qartë sa ndërtimi për të ilustruar temën. Shënimet metodologjike të Destatis nuk u përdorën;
burimi i shifrave është Eurostat. Nga Wright nuk u mor asnjë shifër nga seksionet II–III (filtrat optimalë dhe
rishikimet e faktorëve sezonalë).

Nuk përsëritet: parashikimi dhe parashikimi sezonal naiv janë te Nr. 77, numrat e vegjël te Nr. 128, karta e kontrollit
te Nr. 25, sezoni në të dhënat e Hawthorne te Nr. 112. Asnjë numër i mëparshëm nuk ka udhëzimet ESS, Rudebusch et al.
ose Wright. Shënimi i faqes 4 çon te Nr. 77.

Lidhjet: mjeti `/tools/sigma-control-chart/` vizaton një normë ditore ose javore me kufij të llogaritur nga të dhënat
(ose nga ditët e para që zgjedh përdoruesi) dhe shënjon pikat jashtë kufijve, seritë prej tetë dhe trendet prej gjashtë.
Mjeti nuk rregullon për sezonin ose kalendarin; faqja e thotë. Eseja e lidhur: `a-bad-day-or-a-problem`, me katër
pyetjet e autorit para se të veprosh për një ditë të keqe.

Pohime që u ndryshuan gjatë kontrollit: "i papërpunuari arrin 100 në vjeshtë" u bë "102 në korrik" (maksimumi i 2026 është
korriku, 102,0); arsyeja e majit u saktësua sipas numërimit të ditëve të punës (një ditë jave më pak, dhe e Hëna e
Rrëshajëve ra në maj 2026, në qershor 2025); "rezultati është i pasaktë" te Rudebusch u bë "mund të jetë shumë i lartë
ose shumë i ulët", siç e thonë autorët; "seria nën shtatë vjet është e paqëndrueshme" u bë "mund të jetë e
paqëndrueshme"; "sezoni del si seri" te mjeti u bë "mund të dalë si seri".

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Dhjetor 2025 → janar 2026, i papërpunuar: 100,9 → 59,8, −40,7% | Eurostat sts_copr_m (NSA), 17.12.2026 | U konfirmua nga API; ndryshimi është llogaritje e redaksisë: 59,8 / 100,9 − 1 = −40,7% |
| I rregulluar për sezonin dhe kalendarin: 92,1 → 90,9, −1,3% | Eurostat sts_copr_m (SCA) | U konfirmua; llogaritje e redaksisë |
| Shtator → tetor 2026: i papërpunuar +1,4%, i rregulluar −1,2% | Eurostat sts_copr_m (NSA, SCA) | U konfirmua; llogaritje e redaksisë. Muajt e fundit rishikohen |
| Grafiku: janar 90,9/59,8, mars 93,0/98,0, maj 92,6/86,9, gusht 92,3/88,3, tetor 90,9/100,4 | Eurostat sts_copr_m (SCA, NSA) | U konfirmua nga API |
| 2026 i papërpunuar nga 60 (janar) në 102 (korrik); i rregulluar 89,6–93,5 | Eurostat sts_copr_m | U konfirmua: minimumi dhe maksimumi i muajve janar–tetor 2026 |
| Maj 2026 kundrejt maj 2025: i papërpunuar −5,2%, i rregulluar për kalendarin +2,5% | Eurostat sts_copr_m (NSA, CA) | U konfirmua; llogaritje e redaksisë |
| Mars: +6,4% i papërpunuar, +0,7% i rregulluar për kalendarin | Eurostat sts_copr_m (NSA, CA) | U konfirmua; llogaritje e redaksisë |
| Janar 2026 kundrejt janar 2025, i rregulluar për kalendarin: 61,1 kundrejt 65,8, −7,1% | Eurostat sts_copr_m (CA) | U konfirmua; llogaritje e redaksisë |
| Maj 2026: 18 ditë pune, maj 2025: 20 | Redaksia | Numërim i redaksisë: e hënë–e premte minus festat kombëtare (1 maj, Ngjitja, e Hëna e Rrëshajëve në 2026; 1 maj, Ngjitja në 2025); festat rajonale lihen jashtë; faqja e thotë |
| Sezoni: lëvizjet që përsëriten me forcë të ngjashme në të njëjtën kohë çdo vit | ESS Guidelines (2024), kapitulli 2 | U konfirmua: "Usual seasonal fluctuations mean those movements which recur with similar intensity in the same season each year" |
| Kalendari: ditët e punës ose të tregtisë, datat e festave, Pashkët | ESS Guidelines (2024) | U konfirmua: "Calendar effects arise from annual differences in the number of working or trading days..." |
| Mbetet "lajmi" | ESS Guidelines (2024) | U konfirmua: "the seasonally adjusted results do not show “normal” and repeating events, but do show the “news”" |
| Muaj me muaj mbi të dhëna të rregulluara sezonalisht; vit me vit mbi të dhëna të rregulluara për kalendarin | ESS Guidelines (2024), 10.2 | U konfirmua: "Period-on-period growth rates and changes in level should be computed on seasonally adjusted data"; "Year-on-year comparisons should be computed on calendar adjusted..." |
| Rritja periudhë me periudhë mbi të dhëna të papërpunuara si praktikë për t'u shmangur | ESS Guidelines (2024), 10.2 | U konfirmua: alternativa C, "computation of early period to period growth rates on either the raw or trend-cycle data", e shënuar si për t'u shmangur |
| Moti jashtë sezonit, ditët urë dhe pushimet shkollore mbeten në të dhënat e rregulluara | ESS Guidelines (2024), 4.5 | U konfirmua: alternativa A, e preferuara: "Only calendar and seasonal effects are adjusted (no additional bridging day, school holiday and weather-induced effects)" |
| Seri nën tre vjet nuk rregullohen; nën shtatë vjet mund të jenë të paqëndrueshme | ESS Guidelines (2024), 8.3 | U konfirmua: "Very short series (less than 3 years) cannot be seasonally adjusted"; "Inform users about instability problems when series are shorter than 7 years" |
| Muaji më i ri është më i pasigurti; problemi i pikës fundore | ESS Guidelines (2024), 10.2 | U konfirmua: "end-point problem" |
| SHBA, tremujori i parë 2015: 0,2% → 1,8% pas rregullimit të dytë | Rudebusch et al. (2015) | U konfirmua: "from its initial published value of 0.2% to 1.8%" |
| Vitet 1990: 2,6% në tremujorin e parë kundrejt 3,6% në tre të tjerët | Rudebusch et al. (2015) | U konfirmua: "2.6% at an annual rate in the first quarter and 3.6% in the subsequent three quarters" |
| Rezultati mund të jetë shumë i lartë ose shumë i ulët | Rudebusch et al. (2015) | U konfirmua: "could overstate or understate the true..." |
| Humbjet e vendeve të punës nëntor 2008 – mars 2009 u lexuan pjesërisht si dimër | Wright (2013), abstrakti dhe seksioni I | U konfirmua: "job losses concentrated from November 2008 to March 2009 have distorted estimates of seasonal factors" |
| Pak më shumë se 100.000 lart në gjysmën e parë dhe poshtë në të dytën; efekti u zbeh | Wright (2013), abstrakti | U konfirmua: "pushed reported seasonally adjusted nonfarm payrolls up in the first half of the year and down in the second half of the year, by slightly more than 100,000 in both cases. But the effect declined in later years" |
| Ndryshimi mujor: i rregulluari dhe i papërpunuari ndryshojnë mesatarisht me 660.000 | Wright (2013), hyrja | U konfirmua: "In monthly change, the average absolute difference between the SA and NSA number is 660,000" |
| Karta e faqes 8 dhe leximet e redaksisë | Redaksia | Propozim i redaksisë nga udhëzimet ESS, i pa provuar; faqja e thotë |
