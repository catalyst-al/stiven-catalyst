# Management Review Nr. 144 · Zyra e hapur: më pak biseda, jo më shumë

Blloku: Njerëzit. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/144.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **Bernstein & Turban (2018)**, "The impact of the 'open' workspace on human collaboration", Philosophical Transactions
  of the Royal Society B 373(1753): 20170239: faqja e botuesit (royalsocietypublishing.org) u bllokua nga Cloudflare;
  teksti i plotë u lexua në PubMed Central (PMC6030579, XML nga Europe PMC), me tabelat 1–2. Pa `via`.
- **Pejtersen et al. (2011)**, "Sickness absence associated with shared and open-plan offices – a national cross
  sectional questionnaire survey", Scandinavian Journal of Work, Environment & Health 37(5): 376–382: PDF i hapur nga
  sjweh.fi, lexuar i plotë me tabelat 1–3. Pa `via`.
- **Platts et al. (2020)**, "Sickness absence and sickness presence in relation to office type: An observational study of
  employer-recorded and self-reported data from Sweden", PLOS ONE 15(4): e0231934: teksti i plotë në PubMed Central
  (PMC7190108, BioC), lexuar i plotë me tabelat 1–3. Pa `via`.
- **Mauss et al. (2023)**, "Association of open-plan offices and sick leave—a systematic review and meta-analysis",
  Industrial Health 61(3): 173–183: teksti i plotë në PubMed Central (PMC10269830, BioC), lexuar i plotë me tabelat 1–3;
  figurat e pyllit (forest plots) janë imazhe dhe nuk u lexuan veç tekstit. Pa `via`.

Nuk u përdor: **Kim & de Dear (2013)**, Journal of Environmental Psychology (kënaqësia me hapësirën, "privacy-communication
trade-off"): nuk është i hapur; nuk hyri. Studimet e Bodin Danielsson (2008, 2014) dhe të Nielsen et al. (2020, Norvegji)
njihen vetëm nga meta-analiza dhe nga Platts et al.; nuk u lexuan, prandaj nuk përdoren si burime më vete (rreshti i
Nielsen "18% / 12%" nuk hyri). Shifrat e Studimit 1 "5.8 h" dhe "1.7 h" për person në ditë nuk përdoren: nuk përputhen me
minutat e dhëna (5.266 minuta për 52 vetë në 15 ditë); përdoren vetëm minutat dhe përqindjet. OR-të e bashkuara të
meta-analizës (1,27, 95% CI 0,99–1,54, p = 0,046; 1,24, 95% CI 0,96–1,51, p = 0,004) nuk vihen si shifra: intervalet
përfshijnë 1 ndërsa p-vlerat janë nën 0,05, gjë që nuk përputhet; shënimi i faqes 7 thotë "about a quarter higher" dhe se
intervalet përfshijnë mungesën e ndryshimit. Burimi i parë është i financuar nga Harvard Business School (shënim, nuk ndikon
në shifra).

Nuk përsëritet: asnjë numër 1–143 dhe asnjë vëllim i traktatit nuk merret me zyrën e hapur (u kërkua "open-plan",
"open office", "Großraum", "zyrë e hapur", "Bernstein", "Pejtersen" në `lib/weekly/issues/*.js`, `lib/weekly/sources.js`,
`lib/treatise/volumes/*.js`). Zhurma është te Nr. 94 (faqja 5 dhe karta), mungesat për sëmundje te Nr. 92 (faqja 6 dhe
karta), presenteizmi te Nr. 129 (faqja 7), lidhja në punë te Nr. 104 (faqja 3), puna nga larg te Nr. 67 (faqja 4),
ndërprerjet te vëllimi 12 i traktatit (faqja 5 dhe karta).

Lidhjet: mjeti `/tools/spaghetti-diagram/` (Spaghetti Diagram). Te `src/_data/spaghettiDiagram.json` u kontrollua: rruga
e një pune vizatohet mbi plan me ndalesa ("Name the stops"), shkalla vendoset duke prekur dy skajet e një distance të
njohur ("Set the scale first"), dhe "The tool compares the two studies and puts the saving in metres and minutes per
shift." Shembulli i mjetit është një tavolinë paketimi; përdorimi në zyrë është sugjerim i redaksisë dhe shënimi i kartës e
thotë. Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "privatësia është nevojë themelore" u bë "dëshirë themelore" (burimi: "the
fundamental human desire for privacy"); "tavolinat u vendosën në plan nga studiuesit" u bë "në vend ose me anketë"
(burimi: "Office type was ascertained by direct observation or from employee responses to an online survey"); rreshtat e
faqes 5 shënohen si shpjegime të autorëve në diskutim, të paprovuara në studime; produktiviteti më i ulët te firma e parë
jepet si raport i drejtuesve, jo si matje e studimit.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Selia qendrore e një kompanie Fortune 500, një kat i tërë i hapur | Bernstein & Turban 2018 | U konfirmua: "conducted at the global headquarters of OpenCo1, a Fortune 500 multinational"; "one entire floor was open, transparent and boundaryless" |
| 52 punonjës, rreth 40% | Bernstein & Turban 2018 | U konfirmua: "Of those people, a cluster of 52 (roughly 40%) agreed to participate" |
| 15 ditë pune para, rreth tre muaj më vonë 15 ditë pas | Bernstein & Turban 2018 | U konfirmua: "for 15 workdays (three weeks) before the redesign and, roughly three months later, for 15 workdays after the redesign" |
| Kriteret e sensorit: përballë, flasin me radhë, brenda 10 m | Bernstein & Turban 2018 | U konfirmua: "(i) were facing each other ..., (ii) detected alternating speaking, and (iii) were within 10 m of each other" |
| −72%; 5.266 → 1.492 minuta në 15 ditë | Bernstein & Turban 2018 | U konfirmua: "the 52 participants now spent 72% less time interacting F2F. Prior to the redesign, they accumulated 5266 min of interaction over 15 days"; "only 1492 min of interaction over 15 days" |
| Email +56%, mesazhe të çastit +67% | Bernstein & Turban 2018 | U konfirmua: "participants collectively sent 56% (66) more emails to other participants"; "IM message activity increased by 67% (99 more messages)" |
| Produktiviteti ra sipas drejtuesve | Bernstein & Turban 2018 | U konfirmua: "OpenCo1 executives reported to us qualitatively that productivity, as defined by the metrics used by their internal performance management system, had declined" |
| Firma e dytë: 100 punonjës, rreth 45% e katit, nga kabinat në tavolina 6–8, rreth 2 m | Bernstein & Turban 2018 | U konfirmua: "this time for 100 employees from a single floor, which was roughly 45% of the employees on that floor"; "from assigned seats in cubicles"; "seats still lay roughly 2 m apart ... grouped at undivided and unwalled tables of six to eight" |
| Tetë javë para, tetë javë pas | Bernstein & Turban 2018 | U konfirmua: "for eight weeks starting three months prior to the redesign ... and for eight weeks starting two months after the redesign" |
| 1.830 çifte; vetëm emaili si kontakt elektronik | Bernstein & Turban 2018 | U konfirmua: "all generated by 1830 dyads—those with interaction"; "Study 2 only collected email data to measure electronic interaction" |
| 643 / 141 ballë për ballë; 222 / 374 email | Bernstein & Turban 2018 | U konfirmua: "643 dyads decreased their F2F interaction and 141 dyads increased it. At the same time, 222 dyads decreased their email interaction and 374 dyads increased it." |
| −67% deri −71%; email +22% deri +50% | Bernstein & Turban 2018 | U konfirmua: "spent between 67% (Model 1 ...) and 71% (Model 2 ...) less time interacting F2F. Instead, they emailed each other between 22% ... and 50% ... more." |
| Ekipi dhe roli flasin më shumë; distanca efekt i vogël | Bernstein & Turban 2018 | U konfirmua: "dyads on the same team or with the same role communicated more"; "Physical distance did show a small inverse effect on F2F interaction"; "notable both for its small size relative to the size of the effect of the open office" |
| Rreth 70% (faqja 2) | Bernstein & Turban 2018 | U konfirmua: "open, unbounded offices reduce F2F interaction with a magnitude, in these contexts, of about 70%" |
| Publiku dhe emaili; privatësia | Bernstein & Turban 2018 | U konfirmua: "Consistent with the fundamental human desire for privacy"; "employees find other strategies to preserve their privacy"; "Rather than have an F2F interaction in front of a large audience of peers, an employee might ... send an email." |
| Shumë sinjale | Bernstein & Turban 2018 | U konfirmua: "intermediate (rather than maximal) levels of cues produce higher levels of collective intelligence" (Kao & Couzin, të cituar nga autorët) |
| Rrjete të ndryshme | Bernstein & Turban 2018 | U konfirmua: "We find that they are poor proxies for each other"; "not only changes the channel of interaction, but also skews whom a person interacts with" |
| Danimarkë 2005, 2.403 punonjës 18–59 vjeç në zyra | Pejtersen et al. 2011 | U konfirmua: "This study is based on the 2005 wave of the Danish Work Environment Cohort Study"; "the study population consisted of the 2403 employees that reported working in offices"; "between 18–59 years of age" |
| 62% përgjigje | Pejtersen et al. 2011 | U konfirmua: "(response rate 62%)" |
| RR 1,50 / 1,36 / 1,62 | Pejtersen et al. 2011 | U konfirmua: "(RR 1.50, 95% CI 1.13–1.98)"; "(RR 1.36, 95% CI 1.08–1.73)"; "(RR 1.62, 95% CI 1.30–2.02)" |
| Mesatarja 4,9 ditë; të tjerët 7,1–8,1 | Pejtersen et al. 2011 | U konfirmua: tabela 2, "Days of sickness absence (mean)": 4.9, 8.0, 7.1, 8.1 |
| Rregullimi për moshën, gjininë, statusin, BMI, alkoolin, duhanin, aktivitetin | Pejtersen et al. 2011 | U konfirmua: "adjusted for age, gender, socioeconomic status, body mass index, alcohol consumption, smoking habits, and physical activity during leisure time" |
| Pesë shpjegime të mundshme | Pejtersen et al. 2011 | U konfirmua: "the literature suggests five main explanations": zhurma, ventilimi, viruset, mjedisi psikosocial, autonomia ("Working in open-plan or shared offices may reduce employees' autonomy") |
| Tre organizata suedeze, regjistrat e punëdhënësit, 988 punonjës | Platts et al. 2020 | U konfirmua: "Employees from two private and one public sector organization"; "calculated from employer absence records ... (n = 988)" |
| 2011–2012 | Platts et al. 2020 | U konfirmua: regjistrat "collected over the period October/November 2011–September/October 2012" |
| Lloji i zyrës në përgjithësi pa lidhje | Platts et al. 2020 | U konfirmua: "Office type was generally not associated with employer records of number of episodes or days of sickness absence" |
| Mesatarja 10,1 ditë; 12,0 qeli; 7,7–9,4 të përbashkëta e të hapura | Platts et al. 2020 | U konfirmua: "mean annual number of sick leave days was 10.1"; tabela 2: Cell 12.0, Shared 7.7, Small open-plan 9.0, Medium 8.7, Large 9.4 |
| Zyrat fleksibël: më shumë ditë, 38 vetë | Platts et al. 2020 | U konfirmua: "the total number of days of leave was higher in flex offices compared to cell offices (IRR = 2.46, p = 0.007)"; tabela 2: "Flex 38" |
| Puna me sëmundje pa lidhje | Platts et al. 2020 | U konfirmua: "Office type was not associated with sickness presence" |
| Firmat me probleme nuk do të merrnin pjesë | Platts et al. 2020 | U konfirmua: "companies aware that they had problems with their office environments would not have been willing to participate" |
| Zyrat e hapura zënë më pak hapësirë (faqja 2) | Platts et al. 2020 | U konfirmua: "By taking up less space and using space more flexibly, open-plan and flex offices potentially offer cost savings to employers" |
| 13.277 punonjës, pesë studime, Skandinavi | Mauss et al. 2023 | U konfirmua: "Five studies were identified (2008–2020) with a total of 13,277 (range 469–6,328) participants"; "all five included studies are based on Scandinavian data" |
| Rreth një e katërta më e lartë; intervalet përfshijnë 1 | Mauss et al. 2023 | U konfirmua: "(OR=1.27; 95% CI 0.99–1.54; p=0.046)"; "(OR=1.24; 95% CI 0.96–1.51; p=0.004)" |
| Vëzhguese; katër me vetëdeklarim | Mauss et al. 2023 | U konfirmua: "the observational nature of the studies in our sample precludes inferences of causality"; "besides the study of Platts all findings are based on self-reported data" |
| −72%, +56% (faqja 1) | Bernstein & Turban 2018 | U konfirmua, si më sipër |
