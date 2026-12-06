# Management Review Nr. 126 · Kur transkripti shpik

Blloku: AI. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/126.js`.

Çfarë u lexua dhe si (6 dhjetor 2026):

- **Koenecke et al. (2024)**, "Careless Whisper: Speech-to-Text Hallucination Harms", ACM FAccT ’24: teksti i plotë në
  arXiv (2402.08021v2, 16 faqe me shtojcën), lexuar i plotë. URL-ja në burime është DOI-ja e ACM-së. Pa `via`.
- **Koenecke et al. (2020)**, "Racial disparities in automated speech recognition", PNAS 117(14): 7684–7689: teksti i
  plotë në PubMed Central (PMC7149386), me tabelat 1–2. Pa `via`.
- **Zhou et al. (2018)**, "Analysis of Errors in Dictated Clinical Documents Assisted by Speech Recognition Software and
  Professional Transcriptionists", JAMA Network Open 1(3): e180530: teksti i plotë në PubMed Central (PMC6203313), me
  tabelat. Pa `via`.
- **Anderson et al. (2025)**, "Evaluating the Quality and Safety of Ambient Digital Scribe Platforms Using Simulated
  Ambulatory Encounters", Mayo Clinic Proceedings: Digital Health 3(4): 100292: teksti i plotë në PubMed Central
  (PMC12605248). Pa `via`.
- **Sanabria et al. (2023)**, "The Edinburgh International Accents of English Corpus", arXiv 2303.18110v1 (preprint, 4
  faqe): lexuar i plotë. Hyn vetëm me dy shifrat e tabelës 1 (19,7 dhe 2,7); vlerat për theks të veçantë janë vetëm në
  një grafik që nuk lexohej saktë, ndaj nuk hynë.

Nuk u përdor: emrat e platformave te Anderson et al. (2025), që artikulli i mban anonime (A–E). Zhou et al. (2018)
emërtojnë programin e njohjes së zërit të dy organizatave (Dragon Medical 360 | eScription, Nuance); faqja nuk e
emërton, sepse numri nuk krahason shitës. Në numër nuk përmendet asnjë punëdhënës.

Nuk përsëritet: kontrolli i burimeve të AI-së është te Nr. 96 (faqja 3 çon atje), AI që të jep të drejtë te Nr. 116 dhe
humbja e aftësisë te Nr. 86 (faqja 5), AI gjeneruese në punë te Nr. 51 dhe dorëzimi i turnit te Nr. 90 (faqja 8). Sa i
shpëton një kontrolluesi është te Nr. 125, kontrolli i dyfishtë te Nr. 95 (faqja 6).

Lidhjet: mjeti `/tools/shift-handover/` (metrikat, çështjet e hapura me përgjegjës, prioritet dhe afat, lista me "The
next shift has read this handover and asked questions."); karta e faqes 8 është kontrolli i një shënimi të shkruar nga
makina para se të hyjë në dorëzim, propozim i redaksisë. Eseja `why-the-handover-is-underrated`.

Pohime që u ndryshuan gjatë kontrollit: "një folëse bëri pauzë" u bë "një ritregim i Hirushes mbeti në mes" (gjinia dhe
pauza nuk thuhen; transkripti ka "Cinderella danced with the prince and..."); "pesë shërbime të tjera" u bë "shërbimet e
pesë kompanive të tjera" (Google me dy modele, Amazon, Microsoft, AssemblyAI, RevAI); "më 2020 një ekip" u bë "në një
studim të botuar më 2020" (data e provave nuk jepet); "e njëjta skemë" për korpusin e Edinburgut u bë "një hendek i
ngjashëm" (ai mat theks, jo racë); "dy lexues kapën nëntë gabime në dhjetë" u bë ulja e shënimeve me gabim serioz nga
63,6% në 7,8%; "mjeku nënshkroi 23 orë pas diktimit" u bë "rishikimi nga mjeku zgjati 23 orë (mediana)"; "lanë jashtë
një të katërtën" u bë "lanë jashtë ose gabuan" (26,3% janë të dyja bashkë).

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Prill dhe maj 2023, 13.140 segmente në Whisper API me cilësimet e paracaktuara; 437 folës nga AphasiaBank, me afazi dhe grup kontrolli | Koenecke et al. (2024) | U konfirmua: "running 13,140 audio segments through the default Whisper API (with no additional parameter settings, aside from setting the language to English)"; "we retrieved audio from 437 participants"; "experiments conducted in April and May 2023" |
| Segmente rreth një fjali, rreth 10 sekonda | Koenecke et al. (2024) | U konfirmua: "each audio input to the Whisper API is only one speech “utterance” (about one sentence long)"; "The audio segments average 10 seconds" |
| 1,4% e transkripteve me tekst të shpikur (kopertina, faqja 3) | Koenecke et al. (2024) | U konfirmua: "On average, we found that 1.4% of transcriptions in our dataset yielded hallucinations"; përkufizimi: "entire hallucinated phrases or sentences which did not exist in any form in the underlying audio" |
| 38% me dëm: dhunë, lidhje të rreme, autoritet të rremë; 312 transkripte | Koenecke et al. (2024) | U konfirmua: "among the 312 hallucinated transcriptions, 19% include harms perpetuating violence, 13% include harms of inaccurate associations, and 8% include harms of false authority. Across all hallucinated transcriptions, 38% contain at least one of these types of harms" |
| Hirushja: "Thank you for watching!" | Koenecke et al. (2024), tabela 1 | U konfirmua: "False Authority: Cinderella danced with the prince and... Thank you for watching!" |
| Afazi 1,7% kundrejt 1,2% | Koenecke et al. (2024) | U konfirmua: "1.7% aphasia audio segments yielded hallucinations, versus only 1.2% of control group audio segments"; pjesa jo-vokale "41% versus 15%"; hipoteza: "longer pauses in spoken speech ... could result in more hallucinations" |
| Dhjetor 2023: 12 nga 187 ende shpikin | Koenecke et al. (2024) | U konfirmua: "it remained the case that 12 out of 187 audio segments continued to result in hallucinations" |
| Pesë kompani të tjera: zero te të njëjtat 187 | Koenecke et al. (2024) | U konfirmua: "exactly 0 comparable hallucination concerns ... from Google’s products out of the 187"; "exactly 0 ... from Amazon, Microsoft, AssemblyAI, and RevAI speech-to-text services (tested in January 2024)" |
| Norma e gabimit të fjalëve mund ta fshehë dëmin; citohen dhe i vihen folësit | Koenecke et al. (2024) | U konfirmua: "looking solely at the standard reported metric of WER can conceal the concrete harms"; "Hallucinations can be quoted and attributed to speakers" |
| Stanford; 42 folës të bardhë, 73 me ngjyrë; Amazon, Apple, Google, IBM, Microsoft | Koenecke et al. (2020) | U konfirmua: "developed by Amazon, Apple, Google, IBM, and Microsoft—to transcribe structured interviews conducted with 42 white speakers and 73 black speakers"; autorët në Stanford University |
| 206 fraza identike; tabela 2: Apple 0,28/0,12, IBM 0,21/0,10, Google 0,17/0,11, Amazon 0,18/0,08, Microsoft 0,13/0,07 (grafiku i faqes 4, për 100 fjalë) | Koenecke et al. (2020), tabela 2 | U konfirmua: "This process yielded 206 matched utterances of 5 to 8 words"; tabela 2 "Apple 0.28 0.12; IBM 0.21 0.10; Google 0.17 0.11; Amazon 0.18 0.08; Microsoft 0.13 0.07" |
| Mesatarja 0,35 kundrejt 0,19 | Koenecke et al. (2020) | U konfirmua: "an aggregate WER of 0.35 (SE: 0.004) for black speakers versus 0.19 (SE: 0.003) for white speakers" |
| 23% kundrejt 1,6% të papërdorshme (WER > 0,5) | Koenecke et al. (2020) | U konfirmua: "If we assume that a WER >0.5 implies a transcript is unusable, then 23% of audio snippets of black speakers result in unusable transcripts, whereas only 1.6% of audio snippets of white speakers" |
| Edinburg: video-thirrje, mbi 40 theks; Whisper 19,7 kundrejt 2,7 | Sanabria et al. (2023), tabela 1 | U konfirmua: "almost 40 hours of dyadic video call conversations"; "19.7% word error rate (WER) – in contrast to the 2.7% WER obtained when evaluated on US English clean read speech"; "more than 40 self-reported English accents" |
| 217 shënime, 144 mjekë, 2016, dy sisteme shëndetësore; tri faza; krahasim me audion | Zhou et al. (2018) | U konfirmua: "a stratified random sample of 217 notes (83 office notes, 75 discharge summaries, and 59 operative notes) dictated by 144 physicians between January 1 and December 31, 2016, at 2 health care organizations"; "Each document was compared with a criterion standard created from the original audio recordings and medical record review" |
| Shënime me gabim klinikisht të rëndësishëm: 63,6%, 14,7%, 7,8% (grafiku i faqes 6) | Zhou et al. (2018) | U konfirmua: "138 of 217 notes (63.6%) had at least 1 clinically significant error"; "32 notes (14.7%)"; "only 17 SNs (7.8%)" |
| 7,4 gabime për 100 fjalë → 0,3; një fjalë në 250 | Zhou et al. (2018) | U konfirmua: "The error rate in SR notes was 7.4% (ie, 7.4 errors per 100 words). It decreased to 0.4% after transcriptionist review and 0.3% in SNs"; "1 in 250 words contains clinically significant errors" |
| Heqje 34,7%, shtime 27,0% | Zhou et al. (2018) | U konfirmua: "Deletions were most common (34.7%), then insertions (27.0%)" |
| Shembujt: alergjitë, "no distal biliary obstruction", 17 → 70 vjeç, "disagreed" → "did agree" | Zhou et al. (2018), tabela 1 | U konfirmua: "AO: Allergies: Furosemide, gabapentin, oxcarbazepine, yellow dye / SR: Allergies: Yellow dye"; "AO: There is distal biliary obstruction observed / SR: There is no distal biliary obstruction observed"; "AO: the patient is a 17-year-old female / SR: the patient is a 70-year-old female"; "AO: The patient disagreed with this recommendation / SR: The patient did agree with this recommendation" |
| 16 shënime të nënshkruara me "??__??" | Zhou et al. (2018) | U konfirmua: "we found 16 SNs (7.4%) that retained these marks, and in 3 instances, the missing word was discovered to be clinically significant" |
| Rishikimi nga mjeku: mediana 23 orë | Zhou et al. (2018) | U konfirmua: "The average physician review time was 4 days, 13 hours, 16 minutes (median [range], 23 hours, 25 minutes ...)" |
| OHSU; pesë platforma (4 me pagesë, 1 falas); 14 raste të simuluara nga një kurrikul trajnimi, 13,4 minuta; dhjetor 2024 – shkurt 2025 | Anderson et al. (2025) | U konfirmua: "Oregon Health & Science University"; "commercially available ADS platforms (A-D) and 1 free platform (E) using audio recordings from 14 simulated ambulatory patient-provider encounters previously created for a medical scribe training curriculum"; "mean duration ... 13.4 minutes"; "performed from December 2024 to February 2025" |
| 26,3% e pikave kyçe të lëna jashtë ose gabim; 76,3% e gabimeve harresa | Anderson et al. (2025) | U konfirmua: "a mean of 26.3% (95% CI, 17.0%-31.0%) key clinical elements were omitted or captured erroneously"; "errors of omission ... comprising a mean of 76.3%" |
| 13,9 gabime për rast në transkript, 19,5% arritën në shënim; 35,8% të sakta te të pesë; 3,0 gabime me dëm të moderuar-të rëndë; një me rrezik vdekjeje; rezultate analizash të shpikura | Anderson et al. (2025) | U konfirmua: "an average of 13.9 ... errors, with 19.5% of the transcript errors transmitted to the clinical note"; "only 35.8%±11.3% reported correctly by all 5 systems"; "An average of 3.0 ... errors per case had potential for moderate-to-severe harm"; "The only error designated as carrying risk of death"; "hallucinations resulted in the inclusion of fabricated test results" |
| Kufizimi: audio e regjistruar në dhomë të qetë, jo performancë reale | Anderson et al. (2025) | U konfirmua: "our simulation testing was performed under optimized capture conditions utilizing prerecorded audio free of background noise. Hence, these results should not be directly extrapolated to real-world performance" |
| Dy rreshtat e faqes 7 dhe karta e faqes 8 | Redaksia, mbi Zhou et al. (2018), Koenecke et al. (2024), Anderson et al. (2025) | Interpretim i redaksisë, i shënuar në faqe; nuk është provuar |
