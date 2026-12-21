# Management Review Nr. 150 · Bllokimi: makina që ndizet sërish

Blloku: Operacionet. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/150.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **OSHA 29 CFR 1910.147**, "The control of hazardous energy (lockout/tagout)" (54 FR 36687, 1 shtator 1989,
  ndryshuar deri më 76 FR 24698, 2 maj 2011): teksti i plotë nga osha.gov. U lexua i gjithi, me paragrafët (a)–(f).
  Shtojca A (procedura minimale tipike) vetëm u shfletua. Pa `via`.
- **Parker et al. (2016)**, "Findings From the National Machine Guarding Program–A Small Business Intervention: Machine
  Safety", Journal of Occupational and Environmental Medicine 58(9), 885–891 (doi:10.1097/JOM.0000000000000836): versioni
  i botuar PMC5010275, teksti i plotë me tabelat 1–6 nga XML-ja e PubMed Central (u krahasua edhe me dorëshkrimin
  PMC4961089). U lexua i gjithi. Pa `via`.
- **HSE L22 (2014)**, "Safe use of work equipment", botimi i katërt: PDF-ja nga hse.gov.uk. U lexuan hyrja, rregulloret
  5, 19 dhe 22 me udhëzimin e tyre (para. 71, 195–217); pjesa tjetër e 84 faqeve jo. Pa `via`.
- **EU-OSHA (2010)**, "Maintenance and Occupational Safety and Health: A statistical picture": PDF-ja nga
  osha.europa.eu. U lexuan përmbledhja, kapitulli 4 (aksidentet, me tabelat 22–24 dhe rastet) dhe kapitulli 5
  (parandalimi); kapitujt e tjerë vetëm u shfletuan. Pa `via`.
- **BetrSichV** (gesetze-im-internet.de, ndryshuar së fundi me nenin 27 të ligjit të 18 dhjetorit 2025): §§ 8–10 u
  lexuan të plota. Pa `via`.

Nuk u përdor: Bulzacchelli et al. (2007) në Injury Prevention për standardin amerikan dhe vdekjet në prodhim; u hap
vetëm abstrakti (PDF-ja e PMC-së kërkon reCAPTCHA, BMJ ktheu 403), ndaj asnjë shifër prej tij. HSE HSG253 (izolimi në
proceset e naftës dhe gazit) u shkarkua, por është për industri procesi, jo për makina. Kërkesa e OSHA-s për informacion
(2019) për ndryshimin e standardit u lexua, por nuk jep shifra për numrin. Asnjë emër kompanie; rasti i EU-OSHA-s flet për
"a compost storage facility" pa emër.

Nuk përsëritet: dorëzimi i turnit dhe leja e punës janë te Nr. 90, strategjia e mirëmbajtjes te Nr. 105, OEE dhe TPM te
Nr. 48. Asnjë numër dhe asnjë vëllim i traktatit nuk trajton bllokimin e energjisë (u kontrollua me grep për "lockout",
"LOTO", "isolation", "Freischalt" te `lib/weekly/issues/` dhe `lib/weekly/sources.js`).

Lidhjet: mjeti `/tools/maintenance-planner/` (`src/_data/maintenancePlanner.json`, `src/js/maintenance-planner.js`):
detyrat e çdo aseti me intervalin e tyre, një listë kontrolli deri në 20 rreshta për detyrë që del te lista javore e
punës, dhe defektet sipas shkakut, ndër to "Jam or blockage". Mjeti nuk bllokon dhe nuk kontrollon asgjë, dhe "this plan
is not legal advice"; shënimi i faqes 8 e thotë. Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "shumica e vdekjeve gjatë mirëmbajtjes në Gjermani ishin në firma nën 20 vetë" u
hoq: 125 + 71 = 196 nga 499 (tabela 22, 2000–2006) nuk janë shumicë; teksti thotë tani "numrat më të mëdhenj ishin në
firmat më të vogla", si burimi ("the highest total number ... occurred in micro-sized enterprises"). "Pas presionit vijnë
rrugët e shkurtra" u bë "mund të mos punojë aq sigurt sa duhet", si te burimi. Shkalla e zvogëlimit të vdekjeve pas
standardit amerikan u hoq (vetëm nga abstrakti i Bulzacchelli). Hendeku i programit të bllokimit midis punishteve me dhe
pa komitet jepet si "kufitar (p = 0,06)", jo si efekt i provuar.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Standardi mbulon ndezjen e papritur dhe energjinë e ruajtur gjatë mirëmbajtjes | OSHA 1910.147(a)(1) | U konfirmua: "This standard covers the servicing and maintenance of machines and equipment in which the unexpected energization or start up of the machines or equipment, or release of stored energy could cause injury to employees." |
| Butonat nuk janë izolim | OSHA 1910.147(b) | U konfirmua: "Push buttons, selector switches and other control circuit type devices are not energy isolating devices." |
| Programi: procedura, trajnim, inspektime | OSHA 1910.147(c)(1), (c)(4) | U konfirmua: "energy control procedures, employee training and periodic inspections"; procedurat "developed, documented and utilized" |
| Inspektim të paktën një herë në vit, nga dikush tjetër | OSHA 1910.147(c)(6) | U konfirmua: "periodic inspection of the energy control procedure at least annually"; "performed by an authorized employee other than the ones(s) utilizing the energy control procedure being inspected" |
| Regjistri emërton makinën, datën, njerëzit | OSHA 1910.147(c)(6)(ii) | U konfirmua: "identify the machine or equipment on which the energy control procedure was being utilized, the date of the inspection, the employees included in the inspection, and the person performing the inspection" |
| Trajnimi: kush punon pranë nuk e rinis kurrë | OSHA 1910.147(c)(7) | U konfirmua: "the prohibition relating to attempts to restart or reenergize machines or equipment which are locked out or tagged out" |
| Etiketat nuk ndalojnë fizikisht | OSHA 1910.147(c)(7)(ii) | U konfirmua: "Tags ... do not provide the physical restraint on those devices that is provided by a lock"; "Tags may evoke a false sense of security" |
| Rendi: përgatitje, fikje, izolim, dryn, energji e ruajtur, verifikim | OSHA 1910.147(d)(1)–(6) | U konfirmua: "knowledge of the type and magnitude of the energy"; "All energy isolating devices that are needed to control the energy ... shall be physically located and operated"; "all potentially hazardous stored or residual energy shall be relieved, disconnected, restrained, and otherwise rendered safe"; "Prior to starting work ... the authorized employee shall verify that isolation and deenergization of the machine or equipment have been accomplished" |
| Dryrin e heq kush e vuri | OSHA 1910.147(e)(3) | U konfirmua: "Each lockout or tagout device shall be removed from each energy isolating device by the employee who applied the device." |
| Zona e lirë para rinisjes | OSHA 1910.147(e)(1)–(2) | U konfirmua: "The work area shall be inspected"; "all employees have been safely positioned or removed" |
| Kontraktorët, grupi, ndërrimi i turnit | OSHA 1910.147(f)(2)–(4) | U konfirmua: "shall inform each other of their respective lockout or tagout procedures"; "Each authorized employee shall affix a personal lockout or tagout device to the group lockout device, group lockbox"; "to ensure the continuity of lockout or tagout protection, including provision for the orderly transfer" |
| Përjashtimi për punë të vogla rutinë | OSHA 1910.147(a)(2)(ii) | U konfirmua: "routine, repetitive, and integral to the use of the equipment for production, provided that the work is performed using alternative measures which provide effective protection" |
| Spina në dorën e punonjësit | OSHA 1910.147(a)(2)(iii)(A); HSE L22 para. 196 | U konfirmua: "under the exclusive control of the employee performing the servicing or maintenance"; HSE: "simply removing the plug" |
| Ligji amerikan që nga 1989 | OSHA 1910.147, historia | U konfirmua: "[54 FR 36687, Sept. 1, 1989 ..." |
| Mjete për izolim nga çdo burim, të dallueshme dhe të arritshme | HSE L22, rregullorja 19 | U konfirmua: "suitable means to isolate it from all its sources of energy"; "clearly identifiable and readily accessible" |
| Ndalimi emergjent dhe mbrojtëset me bllokim nuk janë izolim | HSE L22 para. 195 | U konfirmua: "control measures such as interlocked guards and emergency stop controls are not suitable as a means of isolation" |
| Izolimi = ndërprerje e sigurt, pa rilidhje aksidentale | HSE L22 para. 196 | U konfirmua: "Isolation means establishing a break in the energy supply in a secure manner, ie by ensuring that inadvertent reconnection is not possible" |
| Dryra të shumëfishtë për grupin | HSE L22 para. 197 | U konfirmua: "locking device with multiple locks and keys" |
| Shumë aksidente gjatë mirëmbajtjes | HSE L22 para. 217 | U konfirmua: "Many accidents have occurred during maintenance work" |
| Ndarje nga çdo burim energjie; energjia e ruajtur | BetrSichV § 8(5) | U konfirmua: "von jeder einzelnen Energiequelle dauerhaft sicher getrennt werden können"; "Einrichtungen vorhanden sein, mit denen diese Systeme energiefrei gemacht werden können. Diese Einrichtungen müssen gekennzeichnet sein." |
| Role, komunikim, energji e ruajtur, leje pune | BetrSichV § 10(3) Nr. 1, 2, 7, 12 | U konfirmua: "Verantwortlichkeiten ... festzulegen"; "eine ausreichende Kommunikation zwischen Bedien- und Instandhaltungspersonal"; "Einrichtungen vorhanden sind, mit denen Energien beseitigt werden können, die nach einer Trennung ... noch gespeichert sind"; "Systeme für die Freigabe bestimmter Arbeiten anzuwenden" |
| 10–20% e aksidenteve vdekjeprurëse 2006 lidhur me mirëmbajtjen | EU-OSHA 2010, përmbledhja | U konfirmua: "figures from a number of European countries indicate that around 10–20% of all fatal accidents in 2006 were related to maintenance operations" |
| Shumica gjatë mirëmbajtjes korrigjuese | EU-OSHA 2010, kap. 4 | U konfirmua: "The scientific literature indicates that most of the accidents occur during corrective maintenance activities." |
| Gjermania 2006: 56 vdekje, 17 në heqjen e defekteve | EU-OSHA 2010, tabela 22 | U konfirmua: "(56 fatal accidents in 2006) (see Table 22)"; 2006: Service/inspection 20, Fault clearance 17, Maintenance 19 |
| 499 vdekje 2000–2006; 125 në firma 1–9, 71 në 10–19 | EU-OSHA 2010, 4.1 dhe tabela 22 | U konfirmua: totalet 175 + 146 + 178 = 499; "micro-sized enterprises (1–9 employees, in total 125 fatal accidents), followed by 71 fatal maintenance accidents ... 10–19 employees" |
| Presioni dhe siguria | EU-OSHA 2010, kap. 5 | U konfirmua: "Maintenance is often performed under pressure – to restart a stalled production process or to complete scheduled work before a deadline. Workers who are under this kind of pressure ... may not work as safely as they should." |
| Rasti i përzierëses së kompostit, Gjermani 2003 | EU-OSHA 2010, 4.3.3 | U konfirmua: "The ignition key was plugged in the ignition lock and the main control switch was not locked. Another employee did not know about the maintenance procedure and started the mixing machine. The industrial fitter was pulled in by the shafts. Although the employee immediately pushed the emergency stop switch, the fitter could not be saved"; riparimi u përsërit: "the fitter had to repeat the maintenance work" |
| 160 punishte metali, 3–150 punonjës, konsulentë të sigurimit | Parker 2016 | U konfirmua: "The intervention was completed by 160 businesses"; "small metal fabrication businesses (3 to 150 employees)"; "Insurance safety consultants conducted a standardized evaluation" |
| 12 makina të zgjedhura rastësisht; ndjekje pas 12 muajsh; 2012–2014 | Parker 2016 | U konfirmua: "randomly selected a unique sample of 12 machines"; "a follow-up audit at 12 months"; "between January 2012 and September 2014" |
| Ndërprerës me dryn 88 → 92; mbrojtëse të transmisionit 92 → 94; mbrojtëse në pikën e punës 67 → 72; procedura 8 → 33 | Parker 2016, tabela 2 | U konfirmua: "Lockable disconnects | 88 | 18 | 92"; "Power transmission guards | 92 ... 94"; "Point of operation safeguards | 67 ... 72"; "LOTO procedures | 8 | 22 | 33" |
| Procedura = pesë pika të listës | Parker 2016 | U konfirmua: "LOTO procedures: Five items addressed the presence and completeness of LOTO procedures" |
| 1.912 makina; mosha mesatare 22 vjet (837 me vit të njohur); më të vjetrat më pak të mbrojtura | Parker 2016 | U konfirmua: "A total of 1912 machines was evaluated at baseline"; "22 years for all machines (SD = 16)"; "Year of manufacture was obtained for 837 machines at baseline"; "negative trend in the level of safeguarding with increasing age" |
| Programi i bllokimit 55% → 76% | Parker 2016, tabela 4 | U konfirmua: rreshti LOTO, të gjitha punishtet, 55 dhe 76 |
| Komitet: 34% në fillim; 42 nga 105 krijuan një | Parker 2016, tabelat 5–6 | U konfirmua: "At baseline, 34% of companies had a safety committee"; "(N = 105)"; "Yes to yes | 51"; 42 "No to yes" |
| Programi i bllokimit sipas grupit: 72 → 89, 54 → 87, 41 → 59; p = 0,06 | Parker 2016, tabela 5 | U konfirmua: Maintained 72 → 89, Established 54 → 87, Did not establish 41 → 59; "borderline significant for the LOTO program (P = 0.06)" |
| Pikët e makinës: +10 me komitet të ri, +3 pa | Parker 2016, tabela 6 | U konfirmua: "No to yes" 74 → 84 (10), "No to no" 72 → 75 (3), P 0.0001 |
| Pa grup kontrolli; një sigurues ndaloi | Parker 2016, diskutimi | U konfirmua: "did not include a control group"; "pragmatic trial"; "One of the participating insurers ... declined to continue the program" |
| Pronarët u nxitën të krijonin komitet | Parker 2016, metodat | U konfirmua: "If an employee-management safety committee was not present, owners were encouraged to create one as an initial step." |
| Maintenance Planner: listë kontrolli deri në 20 rreshta, defektet sipas shkakut | `src/_data/maintenancePlanner.json`, `src/js/maintenance-planner.js` | U konfirmua: `slice(0, 20)` për rreshtat e listës; shkaku "Jam or blockage"; "this plan is not legal advice" |
| Pesë hapat, karta e bllokimit, leximi te kutitë | Redaksia | Interpretim i shënuar: `reading: true` dhe "the editors' proposal ... it has not been tested" |
