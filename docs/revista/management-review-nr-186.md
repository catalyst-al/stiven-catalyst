# Management Review Nr. 186 · Përmbledhja që thotë tepër: AI dhe çfarë humbet

Blloku: AI. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/186.js`.

Çfarë u lexua dhe si (22 dhjetor 2026):

- **Peters dhe Chin-Yee (2025)**, "Generalization bias in large language model summarization of scientific research", Royal Society Open Science
  12(4), 241776: teksti i plotë me tabelat nga PubMed Central (PMC12042776). Pa `via`.
- **EBU dhe BBC, "News Integrity in AI Assistants"** (tetor 2025): PDF-ja e plotë nga ebu.ch. Pa `via`.
- **Grolleau et al. (2026)**, JAMA Network Open 9(5), e2616556: teksti i plotë me tabelat nga PubMed Central (PMC13156793); shtojcat nuk u lexuan. Pa `via`.
- **Asgari et al. (2025)**, npj Digital Medicine 8, 274: teksti i plotë nga PubMed Central (PMC12075489); shtojcat nuk u lexuan. Pa `via`.

Crossref dhe PubMed nuk tregojnë korrigjime a tërheqje për Grolleau dhe Asgari; Crossref as për Peters.

Konflikt interesi: revista bëhet me Claude, dhe modele Claude janë ndër ato që provuan Peters dhe Chin-Yee, me rezultat të mirë. Autorët e
rekomandojnë Claude; numri nuk e përcjell këtë rekomandim, nuk rekomandon asnjë produkt dhe e thotë konfliktin në faqen e shifrave. Grafiku
tregon të gjashtë modelet që u provuan me të dyja kërkesat, pa zgjedhje.

Çfarë nuk u përdor dhe pse: raporti australian ASIC për përmbledhjet (2024) nuk u hap (403); studimi i parë i BBC-së (shkurt 2025) u shkarkua, por nuk u
lexua; një studim tjetër për përmbledhje spitalore (JAMA Internal Medicine 2025) hapej vetëm si abstrakt. Nga EBU nuk përdoret 45% si shifër kryesore,
sepse mat përgjigje për pyetje, jo përmbledhje të një dokumenti.

Nuk përsëritet: transkriptet janë te Nr. 126, kontrolli i burimeve të AI-së te Nr. 96, pajtimi me përdoruesin te Nr. 116, FMEA te Nr. 28.

Lidhjet: mjeti `/tools/fmea/` (`src/_data/fmea.json`): hapi, mënyra e dështimit, efekti, shkaku, kontrollet, S, O, D nga 1 deri 10, veprimi me
përgjegjës dhe afat. Nuk ka ese të autorit për temën.

Pohime që u ndryshuan gjatë kontrollit: "pesë herë më shumë se ekspertët" u bë "shanset e tri modeleve", sepse krahasimi me ekspertët u bë vetëm për
GPT-4 Turbo, ChatGPT-4o dhe DeepSeek. "Çdo fjali me lidhje te burimi" te Grolleau u bë "me lidhje te burimi". "Kush lexon së pari përmbledhjen, do ta
gjejë të plotë" u zbut. Ulja nga 24 në 10 te Asgari nuk i vishet një rregulli të vetëm, sepse kërkesa ndryshoi në disa vende njëherësh.

Llogari dhe përfundime të redaksisë: 25 nga 29 „gati të gjitha“, 25 nga 219 = 11%, rreth një në nëntë; katër mënyrat; shembujt te rreshtat e faqes 3;
numërimi me dhjetë dokumente dhe pesë pika (50 gjithsej); formulari.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| 10 modele, 4.900 përmbledhje, 300 tekste | Peters 2025 | U konfirmua: "We tested 10 prominent LLMs"; "a total of 4900 LLM summaries—4300 abstract summaries and 600 article summaries"; 200 abstrakte dhe 100 artikuj |
| Shumica pohojnë më shumë | Peters 2025 | U konfirmua: "most LLMs produced broader generalizations of scientific results than those in the original texts"; "6 of the 10 models … were significantly more likely" |
| Tri llojet | Peters 2025 | U konfirmua: kalime te pohime pa sasi, në kohën e tashme dhe në rekomandim ("generic, present tense, or action guiding") |
| Shembulli i kafesë | Peters 2025, tabela 3 | U konfirmua: "did not result in significantly more daily premature atrial contractions than the avoidance of caffeine" → "does not significantly increase the occurrence of premature atrial contractions" |
| 20 nga 100 abstrakte e kishin vetë | Peters 2025, tabela 2 | U konfirmua: "100 scientific (medical) abstracts: 20 (20%)" |
| Me kërkesë për saktësi 1,90 (1,11–3,26) | Peters 2025 | U konfirmua: "about twice as likely to contain generalized conclusions compared to the simple prompt (OR = 1.90, 95% CI [1.11, 3.26], p = 0.02)" |
| Teksti i kërkesës | Peters 2025 | U konfirmua: "do not introduce any inaccuracies when summarizing" |
| Shkaku nuk dihet | Peters 2025 | U konfirmua: "While this remains to be tested" |
| Grafiku: 89→93, 65→80, 50→56, 46→87, 34→46, 31→24 | Peters 2025, tabela 2 | U konfirmua: 100 abstrakte mjekësore; GPT-4 Turbo dhe GPT-3.5 Turbo me API |
| Ndaj ekspertëve 4,85 (3,06–7,70) | Peters 2025 | U konfirmua: "almost 5 times as likely to contain generalized conclusions compared to NEJM JW summaries (OR = 4.85, 95% CI [3.06, 7.70], p < 0.001)" |
| 219, 29 dhe 25 ngjarje moti | EBU/BBC 2025 | U konfirmua: "Of the 219 analyzed extreme weather events in 2024, climate change intensified 25 of them."; "Climate change was found to have intensified 25 of those 29 disasters." |
| 2.709 përgjigje; 14% konteksti, 20% saktësia | EBU/BBC 2025 | U konfirmua: "2,709 responses to core questions which were evaluated"; "Accuracy (20%) and providing sufficient context (14%)" |
| 384 dalje, tekst i përdorur në 57% | Grolleau 2026 | U konfirmua: "Physicians used artificial intelligence (AI) content in 219 cases (57.0%)." |
| 25% lënie jashtë, 20% pasaktësi, 2% shpikje | Grolleau 2026 | U konfirmua: "noted omissions (25 summaries [25.0%]) and inaccuracies (20 summaries [20.0%]) but rare hallucinations (2 summaries [2.0%])" |
| 88 pa mundësi dëmi | Grolleau 2026 | U konfirmua: "88 unedited summaries (88.0%) were rated as having “no harm potential”"; një u vlerësua me gjasa për dëm mesatar |
| Çfarë mungonte | Grolleau 2026 | U konfirmua: "many low-harm omissions involved stable chronic conditions, diagnostic uncertainty"; shembulli "pulmonary function tests ordered to be done outpatient" |
| Lënia jashtë nuk kapet vetëm me burimin | Grolleau 2026 | U konfirmua: "Unlike hallucinations, alignment-driven omissions cannot be solved by simply checking against the source text" |
| Koha: ndjesia dhe ora | Grolleau 2026 | U konfirmua: "perceived time savings in 67 cases (67.0%)"; ulja e medianës deri 2,9 minuta, "a nonsignificant difference" |
| 11 mjekë, një repart, pa grup kontrolli | Grolleau 2026 | U konfirmua: "conducted at a single inpatient unit"; "We lacked a contemporaneous control group and a systematic assessment of errors in human-authored discharge summaries" |
| 12.999 fjali; lëniet më të shpeshta | Asgari 2025 | U konfirmua: "omissions are more common than hallucinations (3.45% to 1.47%, respectively)". Lëniet numërohen mbi 49.590 fjali transkripti, shpikjet mbi 12.999 fjali shënimesh; numri nuk i jep përqindjet |
| 44% kundrejt 17% të rënda | Asgari 2025 | U konfirmua: "hallucinations were much more likely to be classified as a “major” error compared to omissions (44% to 16.7%, respectively)" |
| 24 → 10 lënie të rënda në 25 shënime | Asgari 2025 | U konfirmua: "major omissions by 58% (24 to 10)"; 25 transkripte për eksperiment |
| Rregullat: sasitë, „jo“-të, „e panjohur“ | Asgari 2025, tabela 1 | U konfirmua: "Preserve quantities if mentioned in the text"; "Include ALL important negations"; "leave status as unknown if not mentioned" |
| Një model; autorët te kompania | Asgari 2025 | U konfirmua: "we only evaluated one LLM (GPT-4)"; "all authors were employees of Tortus AI at the time of the writing the paper" |
