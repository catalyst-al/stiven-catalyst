# Management Review Nr. 156 · Zëri i shefit që nuk ishte

Blloku: AI. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/156.js`.

Çfarë u lexua dhe si (18 dhjetor 2026):

- **Mai et al. (2023)**, "Warning: Humans cannot reliably detect speech deepfakes", PLoS One 18(8), e0285333
  (doi:10.1371/journal.pone.0285333): teksti i plotë PMC10395974, nga XML-ja e PubMed Central. U lexua i gjithi. Pa `via`.
- **Barrington, Cooper & Farid (2025)**, "People are poorly equipped to detect AI-powered voice clones", Scientific
  Reports 15, 11004 (doi:10.1038/s41598-025-94170-3): teksti i plotë PMC11958761. U lexua i gjithi, me tabelat 1–2 dhe
  deklaratën e interesave. Pa `via`.
- **FBI PSA I-120324-PSA** (3 dhjetor 2024), "Criminals Use Generative Artificial Intelligence to Facilitate Financial
  Fraud": faqja e plotë në ic3.gov. U lexua e gjitha. Pa `via`.
- **FBI IC3, 2025 IC3 Annual Report** (66 faqe, prill 2026): PDF-ja nga ic3.gov. U lexuan përmbajtja, faqet 3–10
  (përmbledhja dhe tabelat e llojeve të krimit), faqet e Recovery Asset Team dhe Financial Fraud Kill Chain, seksioni për
  inteligjencën artificiale dhe Shtojcat B, C e D. Tabelat sipas shteteve, grupmoshave dhe kriptomonedhave vetëm u
  shfletuan. Pa `via`.

Nuk u përdor: Groh et al. (2024) në Nature Communications për fjalimet politike të falsifikuara (u lexua vetëm hyrja, dhe
tema është politika, jo pagesat); një studim i 2026-s për fytyrat dhe zërat e krijuar me AI (PMC13575153; teksti i plotë
nuk u hap); raporti IC3 i 2024-s (u shkarkua, por nuk u lexua). Rastet e njohura të 2019-s (220.000 € te një firmë
britanike) dhe 2020-s (Hong Kong) përmenden në hyrjen e Mai et al. vetëm nga shtypi dhe me emra kompanish; numri nuk i
përdor. Platforma e klonimit që përdori Barrington et al. nuk emërtohet. Kompania e zbulimit e njërit autor përmendet
vetëm si "a detection company", pa emër.

Nuk përsëritet: etiketimi i deepfake-ve sipas nenit 50 të Aktit të BE-së për AI-në është te Nr. 41. Ky numër nuk merr
asnjë shifër prej tij dhe nuk trajton ligjin; trajton procesin e pagesave. Mashtrimi me vlerësime në Yelp (Nr. 108) është
tjetër temë. Asnjë burim i këtij numri nuk ishte te `lib/weekly/sources.js` (u kontrollua me grep për "IC3", "deepfake",
"voice clon", "Barrington", "Mai").

Lidhjet: mjeti `/tools/poka-yoke/` (`src/_data/pokaYoke.json`, "Poka-Yoke Register"): metodat contact, fixed-value dhe
motion-step ("the next step only opens when the one before is done"), funksionet control/warning, nivelet
prevention/detection, intervalet e verifikimit deri në mujor, dhe "Verify means: feed the device the error it should catch
and see it react"; "Failed means unprotected". Mjeti nuk mban të dhëna për mashtrime; shënimi i faqes 8 e thotë. Nuk ka
ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: figura e kopertinës fillimisht thoshte se kloni dhe zëri i vërtetë gjykoheshin
"pothuajse njësoj" si i njëjti person; u ndreq: mediana për çiftet e vërteta ishte 100%, për klonin 83,3%, për dy zëra të
ndryshëm por të ngjashëm 11,1%. "Klonuar nga disa fjali të gjetura në internet" u bë "nga një regjistrim i shkurtër"
(studimi përdori audion e dy pyetjeve të para). "Në Londër" dhe "në Kaliforni" u hoqën: të dy studimet u bënë në internet
me pjesëmarrës nga Prolific. "Nga 2025 FBI shënon" u bë "në 2025 FBI shënoi": raporti nuk thotë kur nisi shënimi. "Raste
të raportuara mjaft shpejt për të provuar" u bë "raste që trajtoi ekipi në 2025". "Intervista pune të rreme" u bë "intervista në internet ku buzët e kandidatit nuk përputheshin": raporti flet për kandidatë të rremë. Shënimi i AI-së numëron përmendje, jo
prova; teksti e thotë. Pesë hapat e modelit dhe katër matjet janë leximi i redaksisë: këshillat e FBI-së i drejtohen
publikut dhe familjes (fjala e fshehtë është "with your family").

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Video në kohë reale me gjoja drejtues kompanish | FBI PSA 2024 | U konfirmua: "Criminals generate videos for real time video chats with alleged company executives, law enforcement, or other authority figures." |
| Klipe të shkurtra me zërin e një të afërmi në krizë | FBI PSA 2024 | U konfirmua: "Criminals generate short audio clips containing a loved one's voice to impersonate a close relative in a crisis situation, asking for immediate financial assistance or demanding a ransom." |
| Mbyll, kërko vetë kontaktin, telefono drejtpërdrejt | FBI PSA 2024 | U konfirmua: "Verify the identity of the person calling you by hanging up the phone, researching the contact of the bank or organization purporting to call you, and call the phone number directly." |
| Fjalë e fshehtë | FBI PSA 2024 | U konfirmua: "Create a secret word or phrase with your family to verify their identity." |
| 22.364 ankesa me përmendje të AI-së; 893 mln $ | IC3 2025, f. 6–8 | U konfirmua: "AI Related 22,364"; "AI Related $893,346,472"; "more than 22,000 complaints reporting AI-related information. Adjusted losses of these complaints exceed $893 million." |
| BEC: 24.768 ankesa, 3,05 mld $ | IC3 2025, tabelat e llojeve të krimit | U konfirmua: BEC 24,768 ankesa; $3,046,598,558 |
| BEC përfshin telefonin dhe takimet virtuale | IC3 2025, Shtojca B | U konfirmua: "and other forms of communication such as phone numbers and virtual meeting applications" |
| Klonimi i zërit për transferta; BEC me AI mbi 30 mln $; jo i gjithë BEC me AI | IC3 2025, seksioni AI | U konfirmua: "Voice cloning can also be used to request wire payment"; "There are multiple BEC tactics, and not all are AI-enabled. In 2025, businesses reported losses over $30 million to BEC scams involving AI." |
| Intervista pune në internet: buzët e kandidatit nuk përputheshin me zërin | IC3 2025, seksioni AI | U konfirmua: "In these interviews, the actions and lip movement of the person interviewed on-camera do not completely coordinate with the audio of the person speaking." |
| Humbjet me përmendje AI sipas llojit: investime 632, BEC 30,3, mbështetje teknike 19,5, romancë 19,0, punësim 12,6 mln $; BEC 135 ankesa | IC3 2025, tabela e referencave AI | U konfirmua: $632,041,188; $30,256,592; $19,457,078; $19,041,653; $12,550,185; BEC 135 |
| Investimet gjithsej mbi 8 mld $; viktimat nuk e kuptojnë sa është përfshirë AI-ja | IC3 2025, seksioni AI | U konfirmua: "to Investment scams exceeded $8 billion, demonstrating that many victims do not realize the extent AI may be involved in scams." |
| "AI Related" = referencë për AI-në | IC3 2025, Shtojca B | U konfirmua: "AI Related: Information reported contains a reference to artificial intelligence (AI)." |
| Një lloj krimi për ankesë; vlerësim në një moment kohe | IC3 2025, Shtojca C | U konfirmua: "Each complaint will only have one crime type."; "at a point in time, which may change" |
| Kryesisht nga SHBA | IC3 2025, f. 12 | U konfirmua: ankesat nga mbi 200 vende të tjera përbëjnë "almost $1.6 billion of the overall 2025 losses" nga 20,9 mld $ |
| Recovery Asset Team: 3.900 raste, 1,16 mld $, 679 mln $ të ngrira, 58% | IC3 2025, RAT/FFKC | U konfirmua: 3,900 incidents; $1,163,919,846; $679,013,183 frozen; 58% success rate |
| Koha është vendimtare; kërko kthimin te banka | IC3 2025, RAT | U konfirmua: "If you discover a fraudulent transfer, time is of the essence. Immediately, contact your financial institution and request a recall" |
| 529 pjesëmarrës, anglisht dhe mandarinisht | Mai 2023 | U konfirmua: "We presented genuine and deepfake audio to n = 529 individuals"; "We ran our experiments in English and Mandarin" |
| Falsifikime të gjetura 73,0%; të vërteta 67,78%; në çift 85,59% | Mai 2023 | U konfirmua: "Fakes correctly identified = 73.0%."; "Reals correctly identified = 67.78%."; "Participants correctly recognized the deepfake audio in 85.59% of trials." |
| Pesë shembuj paraprakë: +3,84 pikë | Mai 2023 | U konfirmua: "The familiarization treatment increases detection accuracy by 3.84% on average" |
| Riluajtja dhe koha nuk ndihmuan | Mai 2023 | U konfirmua: "there is no relationship between the two variables" (numri i dëgjimeve dhe saktësia); "investing more time to complete the task does not improve performance" |
| Përmirësimi i dëgjimit njerëzor nuk është realist | Mai 2023 | U konfirmua: "attempting to improve human detection capabilities is unrealistic" |
| 220 folës; 604 dëgjues, 304 për identitetin dhe 300 për natyrshmërinë | Barrington 2025 | U konfirmua: "604 participants were recruited from the Prolific crowd-sourcing platform, split into two groups of 304 and 300 for the identity and naturalness studies" |
| Identiteti: çifte të vërteta mediana 100%; klon 83,3%; zëra të ndryshëm të ngjashëm 11,1% | Barrington 2025 | U konfirmua: mediana dhe kuartilet "100.0% – 85.7% – 100.0%", "83.3% – 69.2% – 100.0%", "11.1% – 0.0% – 22.2%"; "two different, but similar, voice identities" |
| Natyrshmëria: të vërtetë 67,4%, klone 60,8% saktë | Barrington 2025 | U konfirmua: saktësia mesatare për zërat e vërtetë dhe për klonet AI |
| Klipet më të gjata dhe jo të lexuara gjykohen më mirë; pyetje të hapura | Barrington 2025 | U konfirmua: "longer clips and unscripted clips are associated with more accurate judgments of naturalness"; "engage the speaker in a longer conversation by, for example, asking open-ended questions" |
| Interes konkurrues | Barrington 2025 | U konfirmua: "HF is the co-founder and Chief Science Officer at [...], a company developing techniques to detect AI-generated content" |
