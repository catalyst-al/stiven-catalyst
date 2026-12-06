# Management Review Nr. 118 · Përqindjet që mashtrojnë

Blloku: KPI. Seria e tretë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/118.js`.

Çfarë u lexua dhe si (6 dhjetor 2026):

- **Gigerenzer, Gaissmaier, Kurz-Milcke, Schwartz & Woloshin (2007)**, "Helping Doctors and Patients Make Sense of
  Health Statistics", Psychological Science in the Public Interest 8(2): 53–96: PDF-ja e revistës (kopje në faqen e
  Departamentit të Statistikës në Berkeley), lexuar i plotë trupi (f. 53–90, me tabelat dhe figurat). Lista e burimeve
  vetëm u shfletua. Pa `via`.
- **Akl et al. (2011)**, "Using alternative statistical formats for presenting risks and risk reductions", Cochrane
  Database of Systematic Reviews, CD006776.pub2: teksti i plotë në PubMed Central (PMC6464912), me tabelat e
  përmbledhjes, rezultatet, diskutimin dhe komentet e 2011-s. Pa `via`.

Nuk u përdor si burim: studimet që raportojnë këta dy (Furedi 1999, Murphy 1993, Sarfati et al. 1998, Fahey et al. 1995,
Sedrakyan & Shih 2007) nuk u lexuan; numri i jep vetëm siç i raporton Gigerenzer et al. (2007), dhe shënimet e faqeve e
thonë. PDF-ja e Fahey et al. (BMJ) nuk u hap (PMC dhe EuropePMC kthyen HTML). Lidhja e parë te pure.mpg.de solli një
artikull tjetër ("Why Heuristics Work") dhe u la. Nuk hynë: rasti Giuliani (mbijetesa kundrejt vdekshmërisë), reklamat
e barnave dhe numrat e medias (7%, 21%, 20%), për të mbajtur numrin në A5. Numri ka vetëm dy burime parësore, të dyja të
lexuara të plota.

Nuk përsëritet: normat e lëndimeve janë te Nr. 87, kthimi drejt mesatares te Nr. 82, norma e sëmundjes te Nr. 92;
shënimet e faqeve 6 dhe 8 çojnë atje. Norma bazë e një alarmi është te Vëllimi 3 i traktatit; shënimi i faqes 5 çon atje.

Lidhjet: mjeti `/tools/damage-control/` e kthen numrin e njësive të dëmtuara në normë, DPMO dhe nivel sigma kur
shtohen njësitë e trajtuara (këshilla e mjetit: "Without units handled you see counts; with them you get a rate, DPMO and
sigma level."); karta e faqes 8 kërkon pikërisht bazën. Eseja `how-we-worked-with-damage` lidhet si lexim i mëtejshëm.

Pohime që u ndryshuan gjatë kontrollit: "0,5 llogaritet efekt mesatar" u hoq (rishikimi nuk e jep këtë kufi) dhe u
zëvendësua me përkthimin e vetë rishikimit, 1,4 pikë në shkallë me 10; "relative kundrejt absolute: duket më e madhe"
mori shënimin për cilësi të ulët (rishikimi: "low"); "frekuencat kuptohen më mirë" u kufizua te testet diagnostike dhe
të depistimit; NNT te anketa e Zelandës së Re u shkrua "1 i shpëtuar për 1.000 të testuar" (teksti: "1 person will be
saved from dying from this cancer every 10 years").

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Tetor 1995, komiteti britanik: rreziku i mpiksjes dyfish, "pra me 100%"; letra te 190.000 (kopertina, faqja 3) | Gigerenzer et al. (2007) | U konfirmua: "In October 1995, the U.K. Committee on Safety of Medicines issued a warning that third-generation oral contraceptive pills increased the risk of potentially life-threatening blood clots in the legs or lungs twofold—that is, by 100%"; "'Dear Doctor' letters to 190,000 general practitioners, pharmacists, and directors of public health"; "emergency announcement to the media" |
| Nga rreth 1 në 7.000 gra në 2; rritja absolute 1 në 7.000 | Gigerenzer et al. (2007) | U konfirmua: "of every 7,000 women who took the earlier, second-generation oral contraceptive pills, about 1 had a thrombosis; this number increased to 2"; "the absolute risk increase was only 1 in 7,000, whereas the relative increase was indeed 100%" |
| Rreth 13.000 aborte shtesë, pas vitesh rënieje; rreth 800 shtatzëni te vajzat nën 16; rreth 46 milionë paund | Gigerenzer et al. (2007), nga Furedi (1999) | U konfirmua: "an estimated 13,000 additional abortions (!) in the following year in England and Wales"; "before the alert, abortion rates had been on the decline since 1990"; "some 800 additional conceptions among girls under 16"; "estimated at about £46 million" |
| Shtatzënia mbart rrezik mpiksjeje më të lartë se pilula e re (shënimi i faqes 3) | Gigerenzer et al. (2007) | U konfirmua: "abortions and pregnancies are associated with an increased risk of thrombosis that exceeds that of the third-generation pill" |
| Me bazë të vogël, ndryshimi relativ duket i madh (leximi i faqes 3) | Gigerenzer et al. (2007) | U konfirmua: "Absolute risks are typically small numbers while the corresponding relative changes tend to look big—particularly when the base rate is low." |
| Zelanda e Re, anketë me telefon, 306 veta; një e treta; nga 3 në 2 në 1.000 për 10 vjet; 1 i shpëtuar për 1.000; 80%, 53%, 43% (grafiku i faqes 4) | Gigerenzer et al. (2007), nga Sarfati et al. (1998) | U konfirmua: "reduce your chance of dying from this cancer by around one third over the next 10 years"; "from around 3 in 1,000 to around 2 in 1,000 over the next 10 years"; "If around 1,000 people have this test every 2 years, 1 person will be saved from dying from this cancer every 10 years"; "80% of 306 people said they would likely accept the test ... only 53% and 43% responded identically" |
| 150 gjinekologë, ulja 25%: 1 [66%], 25 [16%], 100 [3%], 250 [15%]; dy të tretat saktë; votim elektronik në kurs | Gigerenzer et al. (2007) | U konfirmua: "A group of 150 gynecologists who took a course in risk communication"; "Using an interactive voting system"; "1 [66%] 25 [16%] 100 [3%] 250 [15%]"; "Two thirds understood that the best answer was 1 in 1,000" |
| 160 gjinekologë, 2007: prevalenca 1%, ndjeshmëria 90%, pozitivë të rremë 9%; përgjigjet nga 1% në 90%; 21% gjetën përgjigjen më të mirë | Gigerenzer et al. (2007) | U konfirmua: "160 gynecologists"; "The probability that a woman has breast cancer is 1% (prevalence)"; "the probability that she tests positive is 90% (sensitivity)"; "nevertheless tests positive is 9% (false-positive rate)"; "ranging between a 1% and 90% chance of cancer"; "slightly less than chance (21%)" |
| 1.000 gra, 10 të sëmura, 9 pozitive, 89 nga 990 pozitive; rreth 1 në 10; 87% pas trajnimit (faqja 5) | Gigerenzer et al. (2007) | U konfirmua: "Ten out of every 1,000 women have breast cancer"; "Of these 10 women with breast cancer, 9 test positive"; "Of the 990 women without cancer, about 89 nevertheless test positive"; "87% of them now understood that 1 in 10 is the best answer" |
| 35 studime, 83 krahasime; profesionistë dhe pacientë; asnjë politikëbërës | Akl et al. (2011) | U konfirmua: "We included 35 studies reporting 83 comparisons. None of the studies involved policy makers." |
| SMD 0,69 / 0,02 / 0,41 / 0,66 (grafiku i faqes 6) | Akl et al. (2011) | U konfirmua: "understood natural frequencies better than percentages (SMD 0.69 ...)"; "compared with ARR, RRR had little or no difference in understanding (SMD 0.02 ...) but was perceived to be larger (SMD 0.41 ...) and more persuasive (SMD 0.66 ...)" |
| 0,69 ≈ 1,4 pikë në shkallë me 10; cilësia mesatare, e ulët për "duket më e madhe"; frekuencat vetëm për teste diagnostike dhe depistimi | Akl et al. (2011) | U konfirmua: "SMD 0.69 (0.45 to 0.93) corresponding to 1.4 point difference on a 10‐point Likert scale"; "The quality of evidence for this estimate was low" (perception); "rated down to moderate because of the use of surrogate outcomes and/or heterogeneity"; "Studies of alternative formats for presenting risks focused on either diagnostic or screening tests" |
| Profesionistët nuk dolën më mirë; asnjë studim nuk mati sjelljen | Akl et al. (2011) | U konfirmua: "Overall there were no differences between health professionals and consumers"; "None of the comparisons assessed behaviour." |
| Këshilla: me ndryshimin relativ jep bazën ose ndryshimin absolut (leximi i faqes 6) | Akl et al. (2011) | U konfirmua: "If relative risk reduction is used, the baseline risk or the absolute change in risk should also be presented; otherwise relative risk reduction is likely to misinform decisions, particularly when the baseline risk is low." |
| 140 anëtarë të autoriteteve shëndetësore, katër propozime të njëjta; tre e vunë re | Gigerenzer et al. (2007), nga Fahey et al. (1995) | U konfirmua: "researchers submitted four identical proposals for funding"; "Only 3 out of the 140 reviewers (members of the Anglia and Oxford health authorities) noticed that the four proposals were equivalent" |
| 50% relative: nga 200 në 100 dhe nga 2 në 1 në 10.000; relativja nxirret nga absolutja, jo anasjelltas | Gigerenzer et al. (2007) | U konfirmua: "a relative risk reduction of 50% is compatible with both a substantial mortality reduction from 200 to 100 in 10,000 patients and a much smaller reduction from 2 to 1 in 10,000 patients. If the absolute risks are reported, the relative risks can be derived from these, but not vice versa." |
| Katër përkthimet (faqja 7): relative → absolute; pikë përqindjeje; frekuenca me grup reference | Gigerenzer et al. (2007), tabela 11 | U konfirmua: "some writers express absolute risk reductions as 'percentage points'"; "from 20 in 100 to 10 in 100 over 10 years"; tabela 11: "Single-event probabilities" → "Frequency statements" ("states the risk in relation to a specified reference class"); "Relative risks" → "Absolute risks" |
| 1 në 3 studime përzinte format e përfitimit dhe dëmit | Gigerenzer et al. (2007), nga Sedrakyan & Shih (2007) | U konfirmua: "BMJ, JAMA, and The Lancet from 2004 to 2006 revealed that when both benefits and harms of therapeutic interventions were reported, 1 in 3 studies used mismatched framing" |
| Damage Control: normë, DPMO dhe nivel sigma me njësitë e trajtuara | `src/_data/damageControl.json` | U konfirmua: "Without units handled you see counts; with them you get a rate, DPMO and sigma level." |
| Shembulli i dëmtimeve (8 dhe 4 nga 20.000), rreshtat e faqes 7 për KPI-të, leximet dhe karta | Redaksia | Interpretim i redaksisë, i shënuar me `reading: true`, "shembull hipotetik, i shpikur nga redaksia" dhe në shënimet e faqeve; karta është propozim, jo kërkim |
