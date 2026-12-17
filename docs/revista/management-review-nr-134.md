# Management Review Nr. 134 · Rruga për në punë: çfarë kushton udhëtimi

Blloku: Njerëzit. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/134.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **Stutzer & Frey (2008)**, "Stress That Doesn't Pay: The Commuting Paradox", Scandinavian Journal of Economics 110(2):
  339–366: dorëshkrimi i pranuar (3 janar 2008) në depon e hapur të Universitetit të Bazelit (edoc.unibas.ch/12546),
  lexuar i plotë (teksti; tabelat nuk u nxorën, shifrat merren nga teksti). URL-ja në burime është DOI-ja. Versioni IZA
  DP 1278 ktheu 403. Pa `via`.
- **Destatis (2025)**, Pressemitteilung Nr. N027 vom 26. Mai 2025, "65 % der Arbeitnehmerinnen und Arbeitnehmer fahren
  mit dem Auto zur Arbeit": lexuar e plotë, me shënimet metodike (Mikrozensus 2024, Erstergebnis, vetëm të punësuar me
  pagë, vetëdeklarime). Pa `via`.
- **Destatis (2026)**, faqja e treguesit "Zeitaufwand für den Weg zum Arbeitsplatz" (Indikatoren zur Qualität der Arbeit,
  23 korrik 2026): lexuar e plotë. Vlen për të gjithë të punësuarit (edhe të vetëpunësuarit), jo vetëm për të punësuarit
  me pagë; faqja 4 e thotë. Pa `via`.
- **Hansson et al. (2011)**, "Relationship between commuting and health outcomes in a cross-sectional population survey in
  southern Sweden", BMC Public Health 11: 834: teksti i plotë në PubMed Central (PMC3226527), lexuar i plotë me tabelat
  2–7. Pa `via`.
- **van Ommeren & Gutiérrez-i-Puigarnau (2009)**, "Are Workers with a Long Commute Less Productive? An Empirical Analysis
  of Absenteeism", Tinbergen Institute Discussion Paper TI 2009-014/3 (papers.tinbergen.nl), lexuar i plotë me shënimet.
  Versioni i botuar (Regional Science and Urban Economics 41(1), 2011) nuk u lexua; shënimi i faqes 7 thotë vetëm se u
  botua. Pa `via`.

Nuk u përdor: raporti i ONS (2014) "Commuting and personal well-being" (faqja nuk ekziston më, arkivi i bllokuar).
**Mytton, Panter & Ogilvie (2016)** (biçikleta dhe mungesat, n = 801) u shkarkua por nuk hyri: tema e numrit nuk është
mënyra aktive e udhëtimit. Një artikull i mëvonshëm që thotë se Goerke & Lorenz (2017) nuk gjetën lidhje mes distancës
dhe mungesave nuk u lexua dhe nuk përdoret. Shifrat e BE-së për kohën e udhëtimit që Stutzer & Frey japin në figurën 1
(të dhëna më të vjetra) nuk hynë. Te van Ommeren teksti nuk është i njëtrajtshëm (0,077 në një vend, "0.0742 instead of
0.0641" në një tjetër), prandaj përdoret vetëm "about 0.07" i abstraktit dhe përfundimit.

Nuk përsëritet: asnjë numër 1–133 dhe asnjë vëllim i traktatit nuk merret me udhëtimin për në punë (u kërkua në
`lib/weekly/sources.js`, `lib/weekly/issues/*.js` dhe `lib/treatise/volumes/*.js` për "commut", "Pendel", "Arbeitsweg").
Puna nga larg është te Nr. 67, mungesat për sëmundje te Nr. 92, presenteizmi te Nr. 129, ngarja e lodhur pas turneve te
Nr. 89 dhe vëllimi 14, oraret e parashikueshme te Nr. 81, rëniet rrugës për në punë (DGUV) te Nr. 100. Karta e faqes 8
çon te Nr. 89 dhe Nr. 81, shënimi i saj te Nr. 67 dhe Nr. 92.

Lidhjet: mjeti `/tools/shift-capacity/` (Shift Capacity) planifikon turnet Early / Late / Night me një rezervë për
mungesat; vlera e paracaktuar `defaults.absenteeism: 8` dhe këshilla "With an absence allowance of 8 %, about 1 in 12
rostered people will not come" u kontrolluan te të dhënat e mjetit. Faqja 8 e quan 8%-shin parazgjedhje të mjetit, jo
gjetje kërkimi. Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "Destatis pyet çdo vit rreth një për qind të familjeve" u bë "çdo katër vjet
Mikrocensusi, që anketon rreth një për qind të popullsisë" (njoftimi: "rund 1 % der Bevölkerung" dhe të dhënat për
udhëtimin "die im Abstand von vier Jahren erhoben werden"); "pjesërisht" te rreshti për ata që u shpërngulën u bë "nuk
mjafton ... por mbetej" (burimi: "this effect is still substantial and statistically significant"); rreshti për
vullnetin u rishkrua sipas burimit ("The decision to start searching for a job closer to home ... is again and again
postponed") dhe shënohet si shpjegim i diskutuar, jo i provuar; "29%" (faqja 1) është shuma 23% + 6% e njoftimit.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Paneli Socio-Ekonomik Gjerman, tetë valë 1985–2003 me kohën e udhëtimit | Stutzer & Frey 2008 | U konfirmua: valët 1985–2003 me pyetjen për kohën e udhëtimit |
| Mesatarisht 22 minuta vajtje | Stutzer & Frey 2008 | U konfirmua: "On average, people in the sample commute 22 minutes one way (a total of 44 minutes a day)" |
| 7,23 kundrejt 6,99 (deri 10 min, mbi 30 min) | Stutzer & Frey 2008 | U konfirmua: "While life satisfaction is 7.23 points, ... scores for the top 4th quartile (commuting time more than 30 minutes) is 6.99 points, i.e. 0.24" |
| −0,20 pikë për një orë; 18 minuta = gjysma e efektit të partnerit | Stutzer & Frey 2008 | U konfirmua: "a –0.20 points (t=-3.99) lower level of subjective well-being. For one standard deviation (i.e. 18 minutes), the effect is -0.086"; "half the effect of finding or losing a partner for those being single" |
| 470 € në muaj, 35,4% e të ardhurave mesatare; autorët nuk ngulin këmbë | Stutzer & Frey 2008 | U konfirmua: "is estimated to require an additional monthly income of approximately 470 Euros or 35.4 percent of the average monthly labor income"; ata "do not want to insist on the specific number" |
| Jo më të kënaqur me banesën, më pak me punën | Stutzer & Frey 2008 | U konfirmua: "do not report increased satisfaction with their dwelling and report even lower satisfaction with their job" |
| Udhëtimi i partnerit nuk kompenson | Stutzer & Frey 2008 | U konfirmua: "the negative effect of a partner's commuting time is close to" zero në vlerësimin me efekte fikse |
| Të shpërngulurit: rreth gjysma, por ende i rëndësishëm | Stutzer & Frey 2008 | U konfirmua: "The effect for one hour is -0.115 units and thus about half the size of the effect found in the baseline estimation. However, this effect is still substantial and statistically significant." |
| Parashikimi i gabuar i përshtatjes, i preferuar nga autorët | Stutzer & Frey 2008 | U konfirmua: "We favor an explanation based on wrongly predicted adaptation." |
| Vullneti si shpjegim i pjesshëm | Stutzer & Frey 2008 | U konfirmua: "people's weak will power might be another reason"; "this can only be a partial explanation" |
| Koha 2024: <10 min 19%, 10–<30 50%, 30–<60 23%, ≥1 orë 6% | Destatis 2025 | U konfirmua: "knapp jede oder jeder Fünfte (19 %) weniger als 10 Minuten"; "der Hälfte (50 %) 10 bis unter 30 Minuten"; "Knapp ein Viertel (23 %)"; "Lediglich 6 % pendelten täglich eine Stunde oder länger pro Strecke." |
| Makina 65% (2020: 68%), autobus/tren 16%, biçikleta 10%, në këmbë 7% | Destatis 2025 | U konfirmua: "Im Jahr 2024 gaben 65 % von ihnen an, normalerweise mit dem Pkw zur Arbeit zu fahren"; "Damals hatte er noch bei 68 % gelegen"; "nur 16 %"; "Mit dem Fahrrad fuhren 10 % ..., zu Fuß gingen 7 %." |
| Një në pesë 25 km ose më larg (15% + 5%) | Destatis 2025 | U konfirmua: "Für 15 % lagen 25 bis unter 50 Kilometer"; "50 oder mehr Kilometern hatten 5 %" |
| Rreth 1% e popullsisë, vetëdeklarime, vetëm të punësuar me pagë, çdo katër vjet | Destatis 2025 | U konfirmua: "rund 1 % der Bevölkerung"; "Selbstauskünften"; "nur abhängig Beschäftigte"; "im Abstand von vier Jahren" |
| Burrat 31,3%, gratë 25,2% me ≥30 min; gratë më shpesh me kohë të pjesshme | Destatis 2026 | U konfirmua: "Während 25,2 % der Frauen mindestens 30 Minuten für ihren Arbeitsweg benötigten, lag der Anteil bei den Männern bei 31,3 %. Frauen gingen häufiger Teilzeittätigkeiten nach, für die der Arbeitsweg kürzer ausfiel." |
| Skania 2004 dhe 2008, 21.088 njerëz 18–65, mbi 30 orë/javë, 56% përgjigje; reference: ecja/biçikleta <30 min | Hansson et al. 2011 | U konfirmua: "(56% response rate). The final study population was 21, 088 persons aged 18-65, working > 30 h/week"; "Subjects walking or cycling to work < 30 min were used as a reference category." |
| OR plotësisht të rregulluara: energji e ulët 1,55 (publik >60) dhe 1,42 (makinë 30–60); gjumë i keq 1,41 dhe 1,37; >5 ditë sëmundje 1,27 (makinë 30–60) | Hansson et al. 2011 | U konfirmua te tabelat, rreshtat "Fully adjusted": low vitality Public >60 1.55 (1.17–2.07), Car 30-60 1.42 (1.18–1.71); poor sleep Public >60 1.41 (1.08–1.85), Car 30-60 1.37 (1.16–1.62); sickness absence Car 30-60 1.27 (1.10–1.47) |
| Publik: sa më gjatë aq më keq; makina: kurbë që ngrihet dhe bie | Hansson et al. 2011 | U konfirmua: "Monotonous relations were found between duration of public transport commuting and the health outcomes"; "For car commuting, the relationships were concave downward or flat" |
| Shëndeti mendor (GHQ12) pa lidhje | Hansson et al. 2011 | U konfirmua: "low mental health was not significantly associated with commuting" |
| Ditët e sëmundjes të ndjeshme ndaj pragut; anketë në një moment | Hansson et al. 2011 | U konfirmua: "sensitive to the choice of number of days of sickness absence during the past year used as cut-off value"; "cross-sectional" |
| 7.104 të punësuar, 16.762 vëzhgime, 1999–2007; mesatarisht 7,85 ditë mungese | van Ommeren & Gutiérrez-i-Puigarnau 2009 | U konfirmua: "16,762 annual observations for 7,104 employees"; "mean number of days absent is 7.85" |
| Elasticitet rreth 0,07; −16%, rreth një ditë në vit | van Ommeren & Gutiérrez-i-Puigarnau 2009 | U konfirmua: "commuting distance induces absenteeism with an elasticity of about 0.07"; "absenteeism would be about 16% lower, roughly one day per year" |
| +12% me 40 km kundrejt 10 km | van Ommeren & Gutiérrez-i-Puigarnau 2009 | U konfirmua: "the (expected) number of days absent is 12% higher for workers with a (one-way) commuting distance of 40 km for those workers with a distance of 10 km" |
| Zhvendosja e vendit të punës nga punëdhënësi: rezultati qëndron | van Ommeren & Gutiérrez-i-Puigarnau 2009 | U konfirmua: ndryshimet e distancës nga "a relocation of the workplace by the firm"; koeficienti "slightly higher (0.0742 instead of 0.0641)", jo statistikisht i ndryshëm |
| Fotografia e vetme: efekt i parëndësishëm, i nënvlerësuar | van Ommeren & Gutiérrez-i-Puigarnau 2009 | U konfirmua: "We find a much lower estimate of distance (0.0227) which is even statistically insignificant"; "cross-section estimation ... negatively biases the results" |
| Distanca pa lidhje të qartë me shëndetin | van Ommeren & Gutiérrez-i-Puigarnau 2009 | U konfirmua: "a positive, but statistically insignificant effect of distance, indicating that a longer commute does not lead to a deterioration of health" |
| Burra dhe gra njësoj | van Ommeren & Gutiérrez-i-Puigarnau 2009 | U konfirmua: efektet "are almost exactly the same for males and females" |
| Gjermania paguan pagë të plotë për mungesa të shkurtra | van Ommeren & Gutiérrez-i-Puigarnau 2009 | U konfirmua: "workers who are absent for less than six weeks (30 uninterrupted working days) keep the same wage" |
| Rezerva 8%, rreth 1 në 12 | Të dhënat e mjetit Shift Capacity | U konfirmua: `"absenteeism": 8`; "With an absence allowance of 8 %, about 1 in 12 rostered people will not come." |
| Leximet, emrat e rreshtave të faqes 5 dhe karta | Redaksia | Interpretim i redaksisë, i shënuar me `reading: true` dhe në shënimet e faqeve; karta është propozim, jo kërkim |
