# Management Review Nr. 140 · Dridhjet: vegla që tund dorën

Blloku: Operacionet. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/140.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **Direktiva 2002/44/KE** e 25 qershorit 2002 për dridhjet (OJ L 177, 6.7.2002, f. 13): PDF-ja e tekstit të miratuar
  të Fletores Zyrtare nga legislation.gov.uk (EUR-Lex ktheu faqe bosh), me pdftotext. U lexuan të gjitha nenet dhe
  shtojca. Pa `via`.
- **HSE L140 (2019)**, "Hand-arm vibration. The Control of Vibration at Work Regulations 2005. Guidance on
  Regulations", botimi i dytë, 112 faqe, OGL v3: PDF-ja e plotë nga hse.gov.uk. U lexuan rregulloret dhe udhëzimi,
  pjesët 1–3, shtojcat 1–5 dhe 8; shtojcat 6, 7 dhe 9 (udhëzim për prodhuesit, trajnimi i këshilltarëve, pyetësorët)
  vetëm u shfletuan dhe numri nuk merr asgjë prej tyre. Pa `via`.
- **Palmer & Bovenzi (2015)**, "Rheumatic effects of vibration at work", Best Practice & Research Clinical
  Rheumatology 29(3), 424–439 (doi:10.1016/j.berh.2015.05.001): dorëshkrimi i autorëve PMC4766735, teksti i plotë nga
  XML-ja e PubMed Central. U lexua i gjithi. Pa `via`.
- **LärmVibrationsArbSchV** (gesetze-im-internet.de, ndryshuar së fundi më 21.7.2021): §§ 9–11 dhe shtojca u lexuan
  sërish të plota. Burimi ekziston te `lib/weekly/sources.js` (`noise-laermvibrationsarbschv`, nga Nr. 94). Pa `via`.
- **DGUV, BK-Geschehen** (`noise-dguv-bk-2026`, ekziston): tabela e sëmundjeve profesionale të njohura 2023–2025,
  rreshtat BK 2103, 2104 dhe 2110 u lexuan sërish. Pa `via`.

Nuk u përdor: dy artikujt e Palmer et al. (2000) në Occupational and Environmental Medicine për anketën kombëtare
britanike janë skanime pa tekst; nuk u lexuan, ndaj shifrat 220.000 dhe 300.000 jepen vetëm "siç i
raportojnë Palmer & Bovenzi" dhe shënimi i faqes 3 e thotë. Udhëzimi HSE L141 për dridhjet e të gjithë trupit nuk u
hap; numri merret me dorën dhe krahun, dhe dridhjet e trupit përmenden vetëm me vlerat e ligjit. Rreshti BK 2113
(kanali karpal, 523 raste më 2025) nuk u përdor: tabela nuk e ndan shkakun, ndaj nuk mund t'u atribuohet dridhjeve.
Shifra 1,2 milion burra të ekspozuar u la jashtë (e vjetër dhe e tërthortë). Asnjë emër kompanie; shembulli i HSE-së
flet për "the company" pa emër.

Nuk përsëritet: zhurma është te Nr. 94 (me të njëjtin ligj gjerman), ngritja e peshave te Nr. 99, ndenja dhe
qëndrimi te Nr. 119, sigurimi i ngarkesës te Nr. 130. Dridhjet e të gjithë trupit dalin vetëm si shembull te mjeti;
asnjë numër nuk trajton dridhjet dorë-krah (u kontrollua me grep te `lib/weekly/issues/` dhe `lib/weekly/sources.js`).

Lidhjet: mjeti `/tools/risk-assessment/` (`src/_data/riskAssessment.json`) ndjek Gefährdungsbeurteilung; grupi 7
"Specific physical effects" ka "whole-body and hand-arm vibration" me referencën "Germany: LärmVibrationsArbSchV § 3,
OStrV"; masat sipas rendit STOP "each with an owner, a due date and its status; once done, the check of whether it
works; then the risk rated again". Mjeti nuk llogarit A(8) as pikë, dhe "it is not legal advice"; shënimi i faqes 8 e
thotë. Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "kufiri për dridhjet e trupit është 1,15 m/s²" u plotësua me Gjermaninë:
§ 9(2) jep 0,8 m/s² në drejtimin Z. "Dorezat kundër dridhjeve ndihmojnë pak" u bë "nuk mund të mbështetesh" (para. 153)
dhe "mund ta shtrëngojnë kapjen" (shtojca 4). Shembulli i saldatorëve është në shtojcën 1, jo në shtojcën 5. "Mbajtëset"
(jigs) i përkasin hapit "më pak në dorë" (para. 142), jo mekanizimit. Vlerat e veglave janë përqindja e 75-të
("recommended initial value"), jo mesatarja, për modele para 2015.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Dorë-krah: vlera e veprimit 2,5 m/s², kufiri 5 m/s² A(8) | Direktiva 2002/44/KE, neni 3(1) | U konfirmua: "the daily exposure limit value standardised to an eight-hour reference period shall be 5 m/s2"; "the daily exposure action value ... shall be 2,5 m/s2" |
| Trupi: veprimi 0,5, kufiri 1,15 m/s² (BE) | Direktiva 2002/44/KE, neni 3(2) | U konfirmua: "shall be 1,15 m/s2"; "shall be 0,5 m/s2" |
| Gjermania: 5 dhe 2,5; trupi 1,15 X/Y, 0,8 Z, veprimi 0,5 | LärmVibrationsArbSchV § 9 | U konfirmua: "der Expositionsgrenzwert A(8) = 5 m/s (hoch) 2"; "der Auslösewert A(8) = 2,5 m/s (hoch) 2"; "A(8) = 1,15 m/s (hoch) 2 in X- und Y-Richtung und A(8) = 0,8 m/s (hoch) 2 in Z-Richtung"; "der Auslösewert A(8) = 0,5 m/s (hoch) 2" |
| Kufiri nuk kalohet kurrë | Direktiva 2002/44/KE, neni 5(3) | U konfirmua: "In any event, workers shall not be exposed above the exposure limit value." |
| Mbi vlerën e veprimit: program masash; lista e masave | Direktiva 2002/44/KE, neni 5(2) | U konfirmua: lista (a)–(i), ndër to "limitation of the duration and intensity of the exposure"; "appropriate work schedules with adequate rest periods"; "the provision of clothing to protect exposed workers from cold and damp" |
| E drejtë për mbikëqyrje shëndetësore mbi vlerën e veprimit | Direktiva 2002/44/KE, neni 8 | U konfirmua: "workers exposed to mechanical vibration in excess of the values stated in Article 3(1)(b) and (2)(b) shall be entitled to appropriate health surveillance" |
| Masat teknike para atyre organizative | LärmVibrationsArbSchV § 10(1) | U konfirmua: "Vibrationen am Entstehungsort verhindert oder so weit wie möglich verringert werden. Technische Maßnahmen zur Minderung von Vibrationen haben Vorrang vor organisatorischen Maßnahmen." |
| Unterweisung në gjuhë të kuptueshme | LärmVibrationsArbSchV § 11(2) | U konfirmua: "in einer für die Beschäftigten verständlichen Form und Sprache" |
| Rendi i tetë masave | HSE L140, para. 91 | U konfirmua: "(a) Eliminate vibration exposure by changing the work processes. (b) Reduce exposure by mechanisation. (c) Reduce exposure by good process control. (d) Avoid high-vibration tools, machines and accessories. (e) Maintain machines and accessories. (f) Reduce the transmission of vibration into the hand. (g) Reduce the durations of exposure (including job rotation). (h) Keep warm and dry." |
| Cilësia më herët, më pak riparim me dorë | HSE L140, para. 128–129 | U konfirmua: "reduces the need for reworking with powered hand-held tools" |
| Majat të mprehta, balancimi | HSE L140, para. 137 | U konfirmua: "keeping cutting tools sharp"; "carrying out necessary balance checks" |
| Mbajtëset, forca e kapjes | HSE L140, para. 140 dhe 142 | U konfirmua: "Jigs and similar aids incorporating anti-vibration mounts can help avoid the need to grip vibrating surfaces"; "minimising grip and push (sometimes known as feed) forces" |
| Rotacioni: të paktën katër njerëz | HSE L140, para. 146 | U konfirmua: "if one job, completed by one person, results in one exposure at the ELV, using job rotation to achieve all exposures below the EAV would require job rotation for at least four people" |
| Dorezat | HSE L140, para. 153 dhe shtojca 4 | U konfirmua: "Anti-vibration gloves cannot be relied upon to provide protection from vibration"; "Gloves may also result in operators having to tighten their grip on the tool and, as a result, actually increase the risk of vibration injury." |
| Kufiri nuk është objektiv | HSE L140, para. 66 | U konfirmua: "You should not consider reduction below the ELV to be a target"; "risks are still significant for exposures between the two values" |
| Nën vlerën e veprimit nuk është e sigurt | HSE L140, para. 92 | U konfirmua: "Exposures below the EAV are not necessarily safe" |
| 8 m/s²: ¾ ore te vlera e veprimit, 3 orë te kufiri | HSE L140, para. 103 dhe tabela 1 | U konfirmua: "at a vibration magnitude of 8 m/s², it would take just three-quarters of an hour to reach the 2.5 m/s² A(8) EAV and three hours to reach the 5 m/s² A(8) ELV" |
| 20 m/s²: 7 min dhe ½ ore; 4 m/s²: 3 dhe 12½ orë | HSE L140, tabela 1 | U konfirmua: kolona 20: "7 min" dhe "½"; kolona 4: "3" dhe "12½" |
| Punonjësit e mbivlerësojnë kohën | HSE L140, para. 108 | U konfirmua: "workers significantly over-estimate their usage times as equipment is often used intermittently" |
| Pasiguria ±20%; pranë vlerës, supozo se kalohet | HSE L140, shtojca 1, para. 13 | U konfirmua: "an uncertainty in the A(8) value of at least ±20%"; "if your estimated exposures are close to the EAV or ELV, then you should assume that it is likely that they will be exceeded" |
| 100 pikë = veprimi, 400 = kufiri; pikët për orë = 2a² | HSE L140, shtojca 1, para. 20–23 | U konfirmua: "exposure action value (2.5 m/s2 A(8)) = 100 points"; "exposure limit value (5 m/s2 A(8)) = 400 points"; "n1h = 2 a hv" (Equation 7, me a në katror) |
| Saldatorët: 385 + 145 = 530 | HSE L140, shtojca 1, shembulli | U konfirmua: "Angle grinder (8 m/s2 for 3 hours): 385 points / Needle scaler (12 m/s2 for 0.5 hour): 145 points / Total vibration exposure: 530 points" |
| Pas rotacionit: 194 + 49 = 243 | HSE L140, shtojca 1, shembulli | U konfirmua: "Angle grinder (8 m/s2 for 1.5 hours): 194 points / Needle scaler (7 m/s2 for 0.5 hour): 49 points / Total vibration exposure: 243 points" |
| Bojaxhinjtë ndajnë punën: 96 ose 49 | HSE L140, shtojca 1, shembulli | U konfirmua: "96 points on days when a grinder is used"; "49 points on days when a needle gun is used"; "neither welders nor painters will need to use both a needle gun and an angle grinder on the same day" |
| Pastrimi me vakum para kësaj; mprehësja jep më shumë pikë | HSE L140, shtojca 1, shembulli | U konfirmua: "Having succeeded in eliminating a lot of vibration by introducing the vacuum-blasting system"; "the use of the angle grinders accounts for the greater proportion of the welders' vibration exposure" |
| Në ditët me mprehëse, ende te vlera e veprimit; mbikëqyrje shëndetësore | HSE L140, shtojca 1, shembulli | U konfirmua: "at or above the EAV but below the ELV on days when a grinder is used"; "a health surveillance scheme is introduced for them" |
| Vlerat e veglave (përqindja e 75-të): çekiç pastrimi saldimi 31; gërryese 19, e reduktuar 7; ngjeshëse 18, e reduktuar 4; mprehëse këndore 100–180 mm 7 | HSE L140, tabela 6 | U konfirmua: "Chipping weld 20 32 31"; "Needle scalers Non-vibration reduced 12 26 19"; "Vibration reduced 3 8 7"; "Plate compactors Non-vibration ... 9 22 18"; "Vibration reduced 2 7 4"; "Grinders – Angle 100–180 mm 3 10 7" |
| Modele para 2015 | HSE L140, shënimi i tabelës 6 | U konfirmua: "Table 6 is based on common models of tool in use prior to 2015" |
| Simptomat: nervore, vaskulare, muskuloskeletore; i ftohti shkakton sulmet | HSE L140, para. 163 | U konfirmua: "Neurological – numbness and tingling in the fingers"; "vibration white finger (VWF)"; "The main trigger is exposure to the cold"; "Musculoskeletal – joint pain and stiffness in the hand and arm. Grip strength can be reduced." |
| Kanali karpal nga dridhjet | HSE L140, para. 165 | U konfirmua: "Carpal tunnel syndrome ... can also be caused by exposure to vibration (v-CTS)" |
| Puna e imët, kopsat | HSE L140, para. 166 | U konfirmua: "Everyday tasks may become difficult, eg fastening small buttons on clothes." |
| Mpirja nuk përmirësohet; qarkullimi ngadalë, sidomos te të rinjtë | HSE L140, para. 167 | U konfirmua: "it is thought that numbness in the fingers does not improve after exposure stops. The effects on blood circulation may improve slowly ... especially in younger people" |
| Simptoma brenda 6 muajsh; mbikëqyrje të paktën një herë në vit | HSE L140, para. 171 | U konfirmua: "it should be carried out at least annually"; "susceptible individuals can develop symptoms in six months or less" |
| Nuk ka trajtim të kënaqshëm | Palmer & Bovenzi 2015 | U konfirmua: "There is no established treatment for HAVS that is really satisfactory" |
| 220.000 raste me gisht të bardhë, anketa 1997–98, rreth 20.000 të rritur | Palmer & Bovenzi 2015 | U konfirmua: "from one British population survey in 1997-8, among almost 20,000 working-aged adults, it was estimated that there were more than 220,000 cases of VWF nationally with extensive blanching" |
| 300.000 raste nervore | Palmer & Bovenzi 2015 | U konfirmua: "The British National Survey of Vibration estimated that there were 300,000 cases of sensorineural HAVS in the UK" |
| DGUV 2025: BK 2103 = 52, BK 2104 = 23 | DGUV, BK-Geschehen | U konfirmua: "Vibration (Druckluftwerkzeuge) | 2103 | 54 | 42 | 52"; "Vibration (Hände) | 2104 | 26 | 33 | 23" (2023, 2024, 2025) |
| Risk Assessment: grupi 7, STOP, përgjegjës, afat, kontroll | `src/_data/riskAssessment.json` | U konfirmua: "Specific physical effects"; "whole-body and hand-arm vibration"; "measures in the STOP order (substitution, technical, organisational, personal), each with an owner, a due date and its status" |
