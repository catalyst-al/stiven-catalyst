# Management Review Nr. 155 · Drita për të punuar

Blloku: Operacionet. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/155.js`.

Çfarë u lexua dhe si (18 dhjetor 2026):

- **ASR A3.4**, "Technische Regeln für Arbeitsstätten: Beleuchtung und Sichtverbindung" (Ausschuss für Arbeitsstätten,
  BAuA, botimi i majit 2023): PDF-ja nga baua.de. U lexuan të plota seksionet 1–10 dhe Shtojca 3 (tabela e vlerave
  minimale sipas veprimtarisë); Shtojca 4 (puna jashtë) vetëm u shfletua. Pa `via`.
- **HSE HSG38**, "Lighting at work", botimi i dytë (1997): PDF-ja nga hse.gov.uk. U lexua i gjithë teksti kryesor
  (paragrafët 1–98, me tabelën e kontrolleve pas paragrafit 35 dhe tabelën e ndriçimit në faqen 28) dhe Shtojca 2;
  tabelat e llambave të Shtojcës 1 vetëm u shfletuan. Pa `via`.
- **Zakerian et al. (2018)**, "The effect of increasing the illumination on operators' visual performance in the
  control-room of a combined cycle power plant", Annals of Occupational and Environmental Medicine 30, 56
  (doi:10.1186/s40557-018-0267-3): PDF-ja e botuesit, me akses të hapur. U lexua e gjitha, me tabelat 1–4. Pa `via`.
- **Ferreira et al. (2026)**, "Beyond visual comfort: comparing pupillometry and subjective measures of cognitive strain
  in workplace lighting", Frontiers in Public Health 14, 1875100: teksti i plotë PMC13582193. U lexua i gjithi. Pa `via`.
- **Bao et al. (2021)**, "Effect of lighting illuminance and colour temperature on mental workload in an office
  setting", Scientific Reports 11, 15284: teksti i plotë PMC8316362. U lexua i gjithi. Pa `via`.

Nuk u përdor: Buchanan et al. (1991) për dritën dhe gabimet në dhënien e barnave në farmaci (u hap vetëm abstrakti);
Flynn et al. (2002) dhe një tezë e Auburn-it për dritën dhe gabimet me barna (serverat kthyen një sfidë Cloudflare dhe
504); Grissinger (2012) në PMC (skanim pa tekst); një studim i Med Lav 2022 (vetëm abstrakti); një raport i PNNL/OSTI
2023 (emërton një kompani); dy studime për minatorët (Heliyon 2024) dhe për vigjilencën (Sci Rep 2025), të lexuara por
jashtë temës së numrit. Studimi i Zakerian emërton centralin, kompaninë dhe markat e llambave; numri nuk i përmend.

Nuk përsëritet: të dhënat e ndriçimit në eksperimentet e Hawthorne janë te Nr. 112; drita për kontrollin vizual (750 dhe
1.000 lux) te Nr. 125; rrëshqitjet dhe rregulli në vendin e punës te Nr. 100. Vëllimi 18 i traktatit e përmend dritën
vetëm për kontrollin. Ky numër nuk merr asnjë shifër prej tyre (u kontrollua me grep për "lux", "lighting", "Beleuchtung"
te `lib/weekly/issues/` dhe `lib/weekly/sources.js`).

Lidhjet: mjeti `/tools/risk-assessment/` (`src/_data/riskAssessment.json`): njëmbëdhjetë grupet e faktorëve të rrezikut të
manualit të BAuA-s; grupi 8 "Working environment" përmend ndriçimin me referencën "ASR A3.4 lighting", dhe shembujt
"Poor lighting in the aisles" e "Poor lighting in corridors and stairwells". Masat sipas radhës STOP, secila me përgjegjës,
afat dhe status, pastaj kontroll nëse funksionon dhe rivlerësim; "it is not legal advice". Mjeti nuk mat dritë; shënimi i
faqes 8 e thotë. Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "pas 15 ditësh rezultati u përmirësua për shkak të dritës" u bë "u përmirësua"
me shënimin se është një grup pa grup kontrolli, dhe se mësimi i testit mund të ketë ndikim sipas redaksisë (vetë artikulli
nuk e diskuton). "Drita e lartë rrit gabimet" (nga Bao) u hoq: burimi thotë vetëm se saktësia nuk ndryshoi. "Studimi
u bë në një zyrë" për Ferreira u bë "në një dhomë të ngritur si zyrë" (laborator). Tabela e HSE jepet si shifra të vjetra
britanike të vitit 1997, që synojnë vetëm shëndetin dhe sigurinë. Një matje në vit është sugjerim i redaksisë, jo rregull.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Lux është njësia e ndriçimit | ASR A3.4, 3.9 | U konfirmua: "Die Beleuchtungsstärke wird in Lux (lx) gemessen." |
| Sytë më të dobët, p.sh. me moshën, mund të duan më shumë dritë dhe më pak verbim | ASR A3.4, 6.1 | U konfirmua: "Eine Verringerung des individuellen Sehvermögens, z. B. mit zunehmendem Alter, kann eine höhere Anforderung an die Beleuchtungsqualität (z. B. eine höhere Beleuchtungsstärke und höhere Anforderungen an die Begrenzung der Blendung) erfordern." |
| Asnjë pikë nën 0,6 të mesatares; pika më e errët jo te detyra kryesore | ASR A3.4, 6.2(3) | U konfirmua: "An keiner Stelle im Bereich des Arbeitsplatzes darf das 0,6-Fache der mittleren Beleuchtungsstärke unterschritten werden. Der niedrigste Wert darf nicht im Bereich der Hauptsehaufgabe liegen." |
| Rrethina: 200 lux rreth 300, 300 lux rreth 500 e më shumë | ASR A3.4, 6.2(5) | U konfirmua: "Im Umgebungsbereich eines Arbeitsplatzes mit einer Beleuchtungsstärke von 300 lx muss die mittlere Beleuchtungsstärke mindestens 200 lx betragen. Bei Arbeitsplätzen, die mit 500 lx oder mehr zu beleuchten sind, muss die mittlere Beleuchtungsstärke im Umgebungsbereich mindestens 300 lx betragen." |
| Mbi 500 lux vetëm në pjesë të sipërfaqes, me llambë pune; mesatarja ≥ 500, asnjë pikë < 300 | ASR A3.4, 6.2(6) | U konfirmua: "nur auf den für die Sehaufgabe relevanten Teilflächen zu erreichen"; "zum Beispiel durch zusätzliche Arbeitsplatzleuchten"; "darf bei teilflächenbezogener Beleuchtung 500 lx nicht unterschreiten. An keiner Stelle ... darf ein Einzelwert der Beleuchtungsstärke 300 lx unterschreiten." |
| Verbimi që mund të shkaktojë aksident hiqet | ASR A3.4, 6.3(1) | U konfirmua: "Blendung, die zu Unfällen führen kann, muss vermieden werden." |
| Ngjyrat e sigurisë të dallueshme | ASR A3.4, 6.4(2) | U konfirmua: "dass Sicherheitszeichen und Sicherheitsfarben als solche erkennbar sind" |
| Pa dridhje drite që shkakton rrezik (efekti stroboskopik) | ASR A3.4, 6.5 | U konfirmua: "Flimmern oder Pulsation dürfen nicht zu Unfallgefahren (z. B. durch stroboskopischen Effekt) oder Ermüdung führen." |
| Pa hije mbi rreziqet | ASR A3.4, 6.6 | U konfirmua: "Schatten, die Gefahrenquellen überdecken, dürfen nicht zu Unfallgefahren führen." |
| Ndriçimi i sigurisë: ≥ 15 lux, brenda 0,5 s | ASR A3.4, 8(2)–(3) | U konfirmua: "Die Beleuchtungsstärke muss mindestens 15 lx"; "innerhalb von 0,5 s nach Ausfall der Allgemeinbeleuchtung zu erreichen" |
| Defektet hiqen pa vonesë; ndër to llamba e fikur, pjesët e lirshme, pluhuri dhe vjetërsia | ASR A3.4, 9.1(1) | U konfirmua: "Mängel sind unverzüglich zu beseitigen"; "Ausfall von Leuchtmitteln"; "Lösen von Leuchtenteilen"; "Verringerung der Beleuchtungsstärke, z. B. aufgrund einer Verschmutzung oder der Alterung von Leuchten" |
| Matësi të paktën klasa C sipas DIN 5035-6 (2006) | ASR A3.4, 9.3(1) | U konfirmua: "mindestens der Klasse C gemäß DIN 5035 Teil 6, Ausgabe 2006-11" |
| Matja në errësirë, ose me diferencë ndezur/fikur | ASR A3.4, 9.3(2) | U konfirmua: "sollen bei natürlicher Dunkelheit durchgeführt werden"; "zunächst bei eingeschalteter und danach bei ausgeschalteter künstlicher Beleuchtung zu messen. Aus der Differenz der beiden Messungen" |
| Llambat me shkarkim pas 100 orësh | ASR A3.4, 9.3(3) | U konfirmua: "Leuchtstofflampen und andere Entladungslampen müssen bei der Messung mindestens 100 Betriebsstunden aufweisen." |
| Lartësia: 0,85 m në këmbë, 0,75 m ulur, deri 0,20 m në korridore | ASR A3.4, tabela 1 | U konfirmua: "überwiegend stehende Tätigkeiten 0,85"; "überwiegend sitzende Tätigkeiten 0,75"; "Verkehrswege (z. B. Flure und Treppen) bis 0,20" |
| Korridore 50, rampa 150, dërgesa e paketimi 300, shkrim e lexim 500, shënim e kontroll 750, kontroll ngjyre 1.000 lux | ASR A3.4, Shtojca 3, rreshtat 1.1, 1.4, 2.1, 4.2, 16.9, 3.8 | U konfirmua: "Verkehrsflächen und Flure ohne Fahrzeugverkehr 50"; "Laderampen, Ladebereiche 150"; "Versand- und Verpackungsbereiche 300"; "Schreiben, Lesen, Datenverarbeitung 500"; "Anreißen, Kontrolle 750"; "Farbprüfung, Kontrolle 1000" |
| HSG38 nuk synon rendimentin | HSG38, para. 3 | U konfirmua: "It does not explain how lighting can be used to maximise task performance" |
| Rreziku që shihet shpejt shmanget më lehtë | HSG38, para. 4 | U konfirmua: "The quicker and easier it is to see a hazard, the more easily it is avoided." |
| Lodhja e syve, migrena, dhimbja e kokës | HSG38, para. 5 | U konfirmua: "symptoms like eyestrain, migraine and headaches" |
| Kostot: aksidente, mungesa, efikasitet | HSG38, para. 6 | U konfirmua: "time off work as a result of accidents and injuries; increased absenteeism; reduced staff efficiency and productivity" |
| Kush nuk sheh afrohet; dhimbje qafe e shpine | HSG38, para. 73 | U konfirmua: "The natural response to insufficient illuminance or veiling reflections, for example, is to get closer to the task"; "neck- and backache" |
| Drita varet nga hollësia, mosha, shpejtësia e saktësia; mesatarja mund të fshehë pika të errëta | HSG38, para. 93 | U konfirmua: "The illuminance needed depends on how much detail needs to be seen. It also depends on the age of the worker, and the speed and accuracy by which the task needs to be performed."; "Using only the average illuminance may result in lower illuminances in certain areas." |
| Zyra 200/100 lux, hollësi e imët 500/200 lux | HSG38, tabela f. 28 | U konfirmua: "Offices, sheet metal work, bookbinding 200 100"; "Drawing offices, factories assembling electronic components, textile production 500 200" |
| Prova me stilolaps dhe pasqyrë | HSG38, tabela pas para. 35 | U konfirmua: "place a thin object, eg a pen, on the work surface and note the number and strength of any shadows"; "locate sources of bright image by placing mirror on the image and looking at it from the worker's position" |
| Llambat pastrohen e ndërrohen; ndriçimi bie me moshën e tyre | HSG38, para. 76 | U konfirmua: "Lamps/luminaires need to be kept clean and replaced, as illuminance levels decline with age." |
| Verbimi, ngjyra, efekti stroboskopik, dridhja, pasqyrimet; hijet | HSG38, para. 25–30, 40 | U konfirmua: para. 25 "Glare occurs when", 28 lambat me rrymë alternative, 29 "Light modulation at lower frequencies", 30 "Veiling reflections"; 40 "the effect of shadows cast" |
| Vera 2017; 16 operatorë meshkuj, turne 12-orëshe, 11 orë kontroll vizual; mosha 36,68 | Zakerian 2018 | U konfirmua: "This interventional study was carried out in the summer of 2017"; "16 operators in 12-h shifts"; "individuals spent 11 h on visual inspection in the control room"; "36.68 (2.982) years" |
| Para ndryshimit nën 300 lux, ditë e natë | Zakerian 2018 | U konfirmua: "the illumination level of daylight and night at both work surfaces was less than 300 lx before the intervention" |
| Dy llamba LED me të njëjtën ngjyrë mbi tavolinë; 15 ditë përshtatje | Zakerian 2018 | U konfirmua: "a light bulb including 2 LED lamps at a height of 1.5 m above the desk"; "with the same color temperature with fluorescent lamps"; "15 days were considered" |
| Ekrani 1: 230→415 ditën, 153→350 natën; ekrani 2: 240→426, 135→332; e përgjithshme 302/180 | Zakerian 2018, tabela 1 | U konfirmua: vlerat e tabelës 1, "Illumination of working surface1/2", "Average of general illumination ... Day 302, Night 180" |
| Përgjigje të sakta në sekondë: 9:00 0,33→0,50; 21:00 0,33→0,59; 3:00 0,25→0,34; p < 0,001 | Zakerian 2018, tabela 2 | U konfirmua: medianat e tabelës 2, të gjitha p < 0.001 |
| Rezultati bie në fund të turnit | Zakerian 2018, tabela 2 dhe diskutimi | U konfirmua: "caused a decrease in the response speed at the end of the day shift"; tabela 2: 9:00 → 15:00 0,33 → 0,22 (para) dhe 0,50 → 0,32 (pas); 21:00 → 3:00 0,33 → 0,25 dhe 0,59 → 0,34 |
| 48 të rritur, mosha 24; 300 kundër 500 lux, matur 270 dhe 511 | Ferreira 2026 | U konfirmua: "Forty-eight working-age adults"; "mean age 24 years"; "511 ± 24 lux (500 lux condition) and 270 ± 12 lux (300 lux condition)" |
| Laborator i ngritur si zyrë | Ferreira 2026 | U konfirmua: "a controlled laboratory replicating office environments" |
| Asnjë ndryshim te bebja; ngarkesa e perceptuar më e lartë në detyrën më të vështirë | Ferreira 2026 | U konfirmua: "no significant effects of illuminance on pupillary parameters (\|d\| ≤ 0.19), but subjective workload increased with illuminance during the most demanding task (d = 0.81)" |
| Mbi 300 lux pa përfitim të matshëm për punën me ekran | Ferreira 2026 | U konfirmua: "increasing illuminance beyond 300 lux for predominantly screen-based, high-demand cognitive tasks may not yield a measurable physiological benefit" |
| 12 studentë meshkuj; 300/750/1.000 lux; saktësia nuk ndryshoi | Bao 2021 | U konfirmua: "Twelve postgraduates"; "male, age: 23–27 years"; "The accuracy rate was not significantly influenced by illuminance or colour temperature." |
