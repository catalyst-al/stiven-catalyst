# Management Review Nr. 125 · Kontrolli me sy: sa i shpëton kontrolluesit

Blloku: Operacioni. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/125.js`.

Çfarë u lexua dhe si (6 dhjetor 2026):

- **See (2012)**, "Visual Inspection: A Review of the Literature", Sandia National Laboratories, SAND2012-8590: PDF-ja
  e plotë në OSTI (osti.gov, purl 1055636), lexuar i plotë trupi i raportit deri te burimet. Pa `via`. Studimet më të
  vjetra (Hayes 1950, Carter 1957, Harris 1968, Chaney & Teel 1967, Schoonard, Gould & Miller 1973, Drury & Addison
  1973, Drury & Fox 1975, Fox 1977, Megaw 1979, Ainsworth, McCornack 1961, Swain & Guttmann 1983, Drury et al. 1997,
  Leach & Morris 1998, Graybeal et al. 2002) nuk u lexuan: jepen vetëm siç i raporton See (2012), dhe shënimet e faqeve e
  thonë.
- **See (2015)**, "Visual Inspection Reliability for Precision Manufactured Parts", Human Factors 57(8): u lexua i plotë
  dorëshkrimi i pranuar në OSTI (SAND2015-6408J, purl 1236203), me tabelat. URL-ja në burime është DOI-ja e revistës;
  shifrat mund të ndryshojnë pak nga versioni i botuar. Pa `via`.
- **Cymek (2024)**, "Effects of blinded and nonblinded sequential human redundancy on inspection effort and inspection
  outcome in low prevalence visual search", Scientific Reports 14:23003: teksti i plotë në Europe PMC (PMC11450219),
  të dy eksperimentet. Pa `via`.

Nuk u përdor: raporti i FAA-s DOT/FAA/AR-96/65 (benchmark i kontrollit vizual): faqet e tc.faa.gov nuk u hapën, kopja në
OSTI është skanim pa tekst; asnjë shifër e tij nuk është në numër. Wolfe et al. (2005, 2007) për efektin e
shpeshtësisë së ulët: Europe PMC nuk ka tekst të plotë dhe faqja e PMC u bllokua; nuk hynë. Dallimet gjinore dhe sipas
moshës te See (2015) nuk hynë (jo tema e numrit).

Nuk përsëritet: kontrolli i dyfishtë i ilaçeve është te Nr. 95 (faqja 6 çon atje), poka-yoke dhe tri llojet e kontrollit
të Shingo-s te Nr. 46 (faqja 5), Six Sigma te Nr. 25, listat e kontrollit te Nr. 85 (faqja 8), pushimi i shkurtër te
Nr. 114 (faqja 5).

Lidhjet: mjeti `/tools/room-inspection/` (kontrolli i dhomës zonë për zonë, kalon/nuk kalon/s'aplikohet, rikontrolli si
lloj, regjistron pikat që dështojnë më shpesh); nuk është përdorur më parë në revistë. Eseja `design-the-mistake-out`
(parandalimi para kontrollit). Karta e faqes 8 është propozim i redaksisë, i shënuar si i tillë.

Pohime që u ndryshuan gjatë kontrollit: "një defekt në shtatë" u bë "rreth një defekt në shtatë" (85% mesatarisht);
"studimet që nga vitet 1940" u bë "që nga viti 1950" (studimi më i vjetër në tabelën 4 është Hayes 1950); "30% defekte,
më shumë se zakonisht" u bë "u zgjodh si shpeshtësia tipike për këtë pjesë" (teksti thotë "typical operational defect
rate for this part"); "kontrolluesit e dytë" në eksperimentin 2 u saktësua: shënimet e të parit ishin të përgatitura nga
studiuesja; "rreth 60 pjesëmarrës" për secilin eksperiment (20 vetëm, 40 në çifte); "defektet e futura" u përshkruan
si "të shënuara pa rënë në sy" sipas tekstit.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| 82 kontrollues të kualifikuar, gjashtë nga tetë vendet e programit bërthamor amerikan; 140 pjesë gjithsej, 100 në pjesën 1, 30 me defekt; tetë lloje defektesh | See (2015) | U konfirmua: "Eighty-two inspectors in the U.S. Nuclear Security Enterprise inspected 140"; "inspection workforce at six of the eight sites"; "100 test articles were selected for Part 1"; "The number of defective items in Part 1 was 30, a level chosen specifically to represent the typical operational defect rate for this part"; "eight defects (see Table 4 in Results) were selected" |
| Dy orë trajnim, pushim çdo 30 minuta, pa kufi kohe; sallë mbledhjesh me 750 lux | See (2015) | U konfirmua: "All 82 inspectors completed approximately two hours of training"; "short breaks about every 30 minutes"; "no time limit was imposed"; "a standard conference room at each site (average lighting of 750 lux)" |
| 85% e pjesëve me defekt u gjetën, intervali nuk arrin 90%; 35% e pjesëve të mira u hodhën poshtë (kopertina, faqja 3) | See (2015) | U konfirmua: "Inspectors detected an average of 85% (SD = 10%) ... 95% CI [82, 87], and incorrectly rejected 35% (SD = 15%) of acceptable parts"; "the confidence interval does not include accuracy scores of 90% or higher" |
| Alarmet e rreme gjetiu zakonisht 1–10% | See (2015), duke cituar Drury (1985) dhe Wiener (1984) | U konfirmua: "when false alarms do occur, they are typically 1% to 10% (Drury, 1985; Wiener, 1984)" |
| Vetëm 35% me saktësisht defektet e duhura | See (2015) | U konfirmua: "detection percentages were 77% for valid hits and 35% for exact hits" |
| "Kur dyshon, hidhe" | See (2015) | U konfirmua: "when in doubt, toss it out is a popular refrain throughout the Nuclear Security Enterprise" |
| Përvoja, shikimi, shkollimi, certifikimi pa lidhje të rëndësishme; 6 muaj deri 35 vjet në punë | See (2015) | U konfirmua: "Most of the personal factors were not significantly related to performance ... experience ..., visual acuity ..., education, and professional inspection certification"; "six months to 35 years" |
| Norma e gjetjes sipas defektit: saldim jashtë qendrës 93, rrudhë 81, zhvendosje 31, gjurmë gishtash 28, saldim i tepërt 7 (faqja 7) | See (2015), tabela 4 | U konfirmua: "Welds Off Center 93% (16%)"; "Creases/Fold Overs in Banner 81% (13%)"; "Misalignment of Banner 31% (11%)"; "Fingerprints 28% (17%)"; "Extra Welds 7% (22%)" |
| Më pak se një e katërta e atyre që humbën një defekt e kishin marrë parasysh | See (2015) | U konfirmua: "fewer than 25% of inspectors who missed a defect contemplated its potential presence in an item" |
| 212 dokumente, 1958–2012; kontrolluesit njerëzorë nuk janë të përsosur | See (2012) | U konfirmua: "Two hundred twelve inspection-related documents written between 1958 and 2012"; "human inspectors are imperfect" |
| Tabela 4: pllaka akustike 1957 76%, avionë 1997 68%, unaza pistoni 1950 67%, tubacione nënujore 1998 53%, ura 2002 52% (faqja 4) | See (2012), tabela 4 | U konfirmua: "Hayes (1950) Surface defects in piston rings 67%"; "Carter (1957) 76%"; "Leach and Morris (1998) 53%"; rreshtat e Drury et al. (1997) 68% dhe Graybeal et al. (2002) 52% në të njëjtën tabelë |
| Humbje 20–30%; minimumi rreth një gabim në një mijë; edhe kontrolli 100% nuk i kap të gjitha | See (2012), f. 15–16 | U konfirmua: "error rates of 20% to 30% are frequently quoted ... (Drury & Fox, 1975)"; "the minimum error rate appears to be on the order of 10-3"; "Even under 100% inspection, not all of the defects will be detected" |
| Saldimet: 43% deri 100%, asnjë defekt nga të gjithë | See (2012), duke raportuar McCornack (1961) | U konfirmua: "solder defects for individual inspectors ranged from 43% to 100%, with no defect being detected by all inspectors" |
| Shpeshtësia 16% → 0,25%, më pak defekte të gjetura (provë me letër) | See (2012), duke raportuar Harris (1968) | U konfirmua: "80 inspectors completing a self-paced paper-and-pencil inspection task detected significantly fewer defects and committed significantly more false alarms as the defect rate decreased from 16% down to 4%, 1%, and .25%" |
| Ritmi i dyfishtë: humbjet te çipat 23% → 30% | See (2012), duke raportuar Schoonard, Gould & Miller (1973) | U konfirmua: "rate of inspection was doubled, misses increased from 23% to 30%"; studimi është për "integrated circuit chips" |
| Guarnicionet: −27% gjetje nga çerekorëshi i parë te i dyti | See (2012), duke raportuar Fox (1977) | U konfirmua: "a study of inspection of rubber seals ... revealed a 27% decrement in hits from the first to the second 15-minute period" |
| Pesë lloje defektesh njëherësh: secili më i vështirë | See (2012), duke raportuar Ainsworth | U konfirmua: "d′ decreased from 2.8 with one defect to 1.6 with five defect types" |
| Vizatime me toleranca: +42% defekte të gjetura | See (2012), duke raportuar Chaney & Teel (1967) | U konfirmua: "Use of visual aids alone resulted in a 42% increase in detection" |
| Pushim ose detyrë tjetër çdo 30 minuta; 1.000 lux për punë të vështirë | See (2012), duke raportuar Megaw (1979b) | U konfirmua: "inspectors spend no more than 30 minutes at a time inspecting"; "Levels of 500, 1000, and 2000 lux are generally recommended for ordinary, difficult, and highly difficult inspection work (Megaw, 1979b)" |
| Presioni dhe "flinching": rastet në kufi lihen të kalojnë | See (2012), seksioni 3.5.1 | U konfirmua: "Flinching: accepting borderline products that are only slightly defective"; "Censorship and flinching can occur if an inspector receives pressure from manufacturing or management" |
| Tri metodat: defekte të shënuara pa rënë në sy (më e mira për ditën e zakonshme), provë (kufi i sipërm), rikontroll (kufi i poshtëm, të dy mund të humbin klasa të tëra) | See (2012), seksioni 2.5.3 | U konfirmua: "Labeling defects: known defects are marked inconspicuously, introduced into the process"; "labeling defects provides the best indicator of everyday inspection performance"; "provides an upper bound"; "re-inspection provides a lower bound"; "both inspectors may miss whole classes of defects" |
| Kthimi i informacionit i përgjysmoi humbjet në një fabrikë qelqi | See (2012), duke raportuar Drury & Addison (1973) | U konfirmua: "inspection of glass items"; "missed defects by half (Drury & Addison, 1973)" |
| Dy kontrollues më mirë se një, përveç kur secili merr gjysmën | See (2012) | U konfirmua: "two inspectors are better than one in all cases except the parallel approach"; "Optimal detectability of defects occurs when the “two rejects” tactic is used" |
| TU Berlin; 320 imazhe, katër blloqe me 80; shkronja të rralla; presion i lehtë kohe; rreth 20 vetëm dhe 40 në çifte për eksperiment | Cymek (2024) | U konfirmua: "Technische Universität Berlin"; "the 320 images were split into four sequential blocks of 80 images each"; "36 target letters"; "slight time pressure was induced"; "about 20 participants inspected images alone ..., while 40 participants worked in teams of two" |
| Vetëm 40%, dy të pavarur 65% (llogari), dy njëri pas tjetrit 71% (faqja 6) | Cymek (2024), eksperimenti 1 | U konfirmua: "teams detected MRteam = 6.38 defects on average (70,88%), only MNonR = 3.58 defects (39,78%)"; "two individuals of the NonR group combined should detect 64,93% of the targets" |
| Sipërfaqja 98% kundrejt 89%; më shumë alarme të rreme te çiftet; asnjë ulje përpjekjeje | Cymek (2024) | U konfirmua: "MRteam = 97.65, MNonR = 88.61"; "the teams on average set off MRteam = 3.00 false alarms in 320 images (SE = 0.64) and participants from the NonR group only MNonR = 1.60"; "In experiment 1, data revealed no indications of SL" |
| Eksperimenti 2: shënimet e të parit të përgatitura; të dytët kërkuan më pak kohë dhe dhanë më pak alarme të rreme; çiftet gjetën rreth dy të tretat | Cymek (2024), eksperimenti 2 | U konfirmua: R1 8,89 s kundrejt R2 7,02 s; alarmet e rreme të R2 0,42; "teams detected only about two thirds of the targets" |
| Karta e kontrollit të dhomës (faqja 8) | Redaksia, mbi See (2012) dhe Cymek (2024) | Interpretim i redaksisë, i shënuar në faqe; nuk është provuar në dhoma |
