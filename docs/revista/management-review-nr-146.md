# Management Review Nr. 146 · Mesazhi i shkruar nga AI: besimi kur lexuesi e di

Blloku: AI. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/146.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **Hohenstein, Kizilcec, DiFranzo, Aghajari, Mieczkowski, Levy, Naaman, Hancock & Jung (2023)**, "Artificial
  intelligence in communication impacts language and social relationships", Scientific Reports 13: 5487: teksti i plotë
  nga XML-ja e PubMed Central (PMC10073210), me metodën dhe figurat. U lexua edhe korrigjimi i botuesit (PMC10547796):
  ka të bëjë vetëm me financimin. Pa `via`.
- **Reif, Larrick & Soll (2025)**, "Evidence of a social evaluation penalty for using AI", PNAS 122(19): e2426766122:
  teksti i plotë nga PubMed Central (PMC12088386), të katër studimet dhe metodat. Pa `via`.
- **Purcell, Dong, Nussberger, Köbis & Jakesch (2026)**, "People have different expectations for their own versus
  others' use of AI-mediated communication tools", British Journal of Psychology 117(2): 548–566 (online që më 2024):
  teksti i plotë nga PubMed Central (PMC13051031), të dy studimet. Pa `via`.

Nuk u përdor: Lim & Schmälzle (arXiv 2311.15544) u lexua i gjithi, por trajton cicërima shëndetësore për duhanin
elektronik dhe efektet ishin të dobëta ose jo të rëndësishme; Jakesch et al. (2019, ACM CHI) është i mbyllur (403);
Schilke & Reimann (preprint në PsyArXiv/OSF) nuk u shkarkua (OSF ktheu 503 dhe pastaj nuk u përgjigj). Neni 50 i AI Act
(transparenca) nuk merret këtu, sepse ndryshimi "omnibus" i vitit 2026 e bën datën e zbatimit të pasigurt; rregullat janë
te Nr. 41. Asnjë emër kompanie përveç shërbimit të përgjigjeve të Google-it, që është pjesë e metodës së studimit.

Nuk përsëritet: AI Act te Nr. 41, AI gjenerative në punë te Nr. 51, detektorët e tekstit të AI-së te Nr. 136; edhe
numrat 86, 96, 126 të bllokut AI u kontrolluan. Asnjë numër nuk citon Hohenstein, Reif ose Purcell (u kontrollua me
grep te `lib/weekly/issues/`, `lib/treatise/volumes/` dhe `lib/weekly/sources.js`).

Lidhjet: mjeti `/tools/ops-report/` (`src/_data/opsReport.json`, `src/js/ops-report.js`) e shkruan raportin nga të
dhënat në shfletues dhe shënon "Written on {date} from the data in this browser." Nuk thërret asnjë model gjuhe (asnjë
`fetch` në `ops-report.js`); fjalitë vijnë nga shabllonet te `opsReport.json` ("sentences", "summary", "focus").
Shënimi i faqes 8 e thotë.

Pohime që u ndryshuan gjatë kontrollit: ekipi i Purcell et al. nuk është nga Amsterdami: autorët janë nga Max Planck
Institute for Human Development (Berlin) dhe Cornell; teksti thotë "me autorë nga Berlini dhe Cornell". Detyra e
studimit 1 të Hohenstein et al. nuk ishte "një çështje politike" (kjo vlen për studimin 2), por "top 3 changes that
Mechanical Turk could make to better handle unfairly rejected work"; teksti e thotë pa e emërtuar platformën. Te Reif
et al. krahasimi në studimin 2 është me ndihmë "nga burime jo-AI" (jo vetëm vegla) ose pa ndihmë; teksti u ndreq.
"Deklarimi nuk e heq ndëshkimin" u bë "asnjë studim nuk tregon se deklarimi e heq ndëshkimin": asnjë nga studimet nuk e
provoi deklarimin si ndërhyrje. Mesataret e përtacisë te Reif et al. (2,50 / 2,16 / 2,02) nuk jepen në grafik, sepse
artikulli nuk e jep qartë gamën e shkallës. Mostra e Hohenstein et al. nuk thuhet "në SHBA", sepse artikulli nuk e thotë. Te Reif et al. mungesa e moderimit vlen për moshën, gjininë dhe punën e personit që vlerësohet, jo të vëzhguesit; teksti u ndreq.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| 219 çifte, aplikacion i ndërtuar nga ekipi, përgjigje nga Google Reply API | Hohenstein et al. (2023), studimi 1 | U konfirmua: "we randomly assigned 219 pairs of participants"; "we developed a novel messaging application" |
| Njëri, të dy ose asnjëri mund të përdorte përgjigjet | Hohenstein et al. (2023) | U konfirmua: "(1) both participants can use smart replies, (2) only the self can use smart replies, (3) only the partner can use smart replies, or (4) neither" |
| Detyra: tri mënyra për punën e refuzuar padrejtësisht | Hohenstein et al. (2023), metoda | U konfirmua: "top 3 changes that Mechanical Turk could make to better handle unfairly rejected work" |
| 14,3% e mesazheve ishin përgjigje të sugjeruara | Hohenstein et al. (2023) | U konfirmua: "Smart replies accounted for 14.3% of sent messages on average." |
| 10,2% më shumë mesazhe në minutë | Hohenstein et al. (2023) | U konfirmua: "with 10.2% more messages sent per minute" |
| Përdorimi i perceptuar dhe ai i vërtetë: r = 0,22 | Hohenstein et al. (2023) | U konfirmua: "correlated with actual use but not strongly [Pearson's r = 0.22" |
| Sa më shumë dyshim, aq më pak bashkëpunues dhe i ngrohtë | Hohenstein et al. (2023) | U konfirmua: "The more participants thought their partner used smart replies, the less cooperative they rated them"; "the less affiliation they felt towards them" |
| Përdorimi i vërtetë i përmirësoi vlerësimet | Hohenstein et al. (2023) | U konfirmua: "actual use by the partner resulted in more positive attitudes" |
| 361 në analizat e pyetësorit; punonjës të paguar në MTurk | Hohenstein et al. (2023) | U konfirmua: "This left N = 361"; "We recruited 438 Mechanical Turk crowdworkers ... in return for monetary compensation" |
| Studimi 2: 291 çifte; sugjerimet negative e bënë bisedën më negative | Hohenstein et al. (2023) | U konfirmua: "we randomly assigned 291 pairs"; "the availability of negative smart replies caused conversations to have more negative emotional content" |
| SHBA, 765 të rritur, mostër e shtresëzuar, shkallë 0–100 | Purcell et al. (2026), studimi 2 | U konfirmua: "The sample was stratified across age, sex and ethnicity (N = 765)"; "[0–100]" |
| Skenarët: asistent shkrimi për stilin ose përmbajtjen; edhe zë dhe video | Purcell et al. (2026) | U konfirmua: "a writing assistant that improves writing style (weak) or content (strong textual manipulation)"; "a video call that enhances appearance" |
| Gjasat: veta 40,4, të tjerët 71,4 | Purcell et al. (2026), studimi 2 | U konfirmua: "others (eM = 71.41 ...) to be more likely to use AI‐MCs than themselves (eM = 40.44" |
| Pranueshmëria: veta 52,9, të tjerët 57,6 | Purcell et al. (2026), studimi 2 | U konfirmua: "less accepting when considering their own use (eM = 52.85 ...) than that of others, eM = 57.64" |
| Britani, 477 të rritur; i fshehtë 2,72 kundrejt i hapur 3,41 (1–5) | Purcell et al. (2026), studimi 1 | U konfirmua: "(Study 1: N = 477"; "less accepting of secret use of AI‐MCs (eM = 2.72 ...) than open use (eM = 3.41" |
| Britani: të tjerët 3,73, veta 2,80 (e njëjta pamje) | Purcell et al. (2026), studimi 1 | U konfirmua: "people expected that others (eM = 3.73 ...) would use AI‐MCs more than they would themselves (eM = 2.80" |
| SHBA: i hapur 56,9, i fshehtë 53,6, p = 0,067 | Purcell et al. (2026), studimi 2 | U konfirmua: "more accepting of open (eM = 56.87 ...) than secret AI‐MC use (eM = 53.62"; "p = .067" |
| Më pak pranim për të fshehtën vetëm kur krahasohet drejtpërdrejt | Purcell et al. (2026), abstrakti | U konfirmua: "people are less accepting of secret than open AI use in communication, but only when directly compared" |
| Katër eksperimente, 4.439 veta, të regjistruara paraprakisht | Reif et al. (2025) | U konfirmua: "four preregistered experiments (N = 4,439)" |
| Mars 2024 – shkurt 2025; mostra online sipas mundësisë | Reif et al. (2025) | U konfirmua: "(March 2024 to February 2025)"; "online convenience samples" |
| Studimi 1: pritje si më dembel, më pak i aftë, më pak i zellshëm; më pak deklarim te menaxheri dhe kolegët | Reif et al. (2025) | U konfirmua: "believe they will be evaluated as lazier, less competent, and less diligent"; "less likely to disclose the use of the tool to their managers"; "less willingness to disclose the use of the tool to colleagues" |
| Studimi 2: më dembel dhe më pak i aftë se ndihma jo-AI ose pa ndihmë | Reif et al. (2025) | U konfirmua: "rated as lazier (M = 2.50 ...) than employees described as receiving help from non-AI sources (M = 2.16 ...) or who were not described as receiving any help (M = 2.02"; "less competent, less diligent, less independent, and less self-assured" |
| Pavarësisht moshës, gjinisë, punës së punonjësit që vlerësohet | Reif et al. (2025), studimi 2 | U konfirmua: "none of these target demographic attributes influences the effect of receiving AI help on perceptions of laziness, diligence, competence, independence, or self-assuredness" |
| 1.668 menaxherë, të paguar sipas rezultatit të kandidatit | Reif et al. (2025), studimi 3 | U konfirmua: "Our final sample of manager participants was thus 1,668."; "compensated based on how well the candidate they hired actually performed the task" |
| Përdoruesit e rrallë zgjodhën kandidatin pa AI, të shpeshtit atë me AI çdo ditë | Reif et al. (2025), studimi 3 | U konfirmua: "manager participants who use AI less frequently themselves favored the candidate that does not use AI at all, whereas manager participants who use AI more frequently favored the candidate that uses AI daily" |
| Studimi 4, rreth 1.000 veta: detyrë manuale kundrejt dixhitale (email-e), AI e ofruar | Reif et al. (2025), studimi 4 | U konfirmua: "N = 1,002"; "writing personal email messages"; "Generative AI tools might be useful for this task, and the worker is welcome to use them"; "for digital tasks, there was no significant difference in task fit ratings" |
| Autorët presin që ndëshkimi të zbehet | Reif et al. (2025), diskutimi | U konfirmua: "the stigma we document may naturally decrease as more people gain direct experience with AI tools" |
| Operations Report shënon si u shkrua; pa model gjuhe | `src/_data/opsReport.json`, `src/js/ops-report.js` | U konfirmua: "Written on {date} from the data in this browser."; asnjë `fetch` ose `XMLHttpRequest` te `ops-report.js` |
