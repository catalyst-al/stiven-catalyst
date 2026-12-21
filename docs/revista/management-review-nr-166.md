# Management Review Nr. 166 · Premtimi i chatbot-it: kush përgjigjet për atë që AI u thotë klientëve

Blloku: AI. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/166.js`.

Çfarë u lexua dhe si (21 dhjetor 2026):

- **Moffatt v. Air Canada, 2024 BCCRT 149** (14 shkurt 2024): faqja e tribunalit (civilresolutionbc.ca), CanLII dhe arkivat e
  uebit nuk u hapën nga ky mjedis. Paragrafët 1–32 (faktet dhe arsyetimi për përgjegjësinë) u lexuan të plotë në riprodhimin
  e vendimit në blogun juridik të Bruce Baer Arnold ("NotBot", shkurt 2024). Paragrafët pas 32 (dëmshpërblimi, shumat,
  interesi, tarifat) nuk u lexuan dhe nuk përdoren. Burimi mban `via`. Emri i kompanisë ajrore del vetëm në titullin e
  vendimit; teksti thotë "një kompani ajrore".
- **Direktiva (BE) 2024/2853** për përgjegjësinë për produktet me defekt (23 tetor 2024, GZ L 18.11.2024): teksti i plotë i
  Fletores Zyrtare nga Zyra e Botimeve (Cellar, XHTML), sepse EUR-Lex kthente faqe bosh. U lexuan të gjitha konsideratat
  dhe nenet 1–24. Pa `via`.
- **Yao, Shinn, Razavi, Narasimhan (2024)**, "τ-bench", arXiv 2406.12045v1: PDF-ja; seksionet 1–6 të plota, me tabelat 2–3
  dhe figurën 5; shtojcat me bisedat shembull vetëm u shfletuan. Pa `via`.
- **CFPB, "Chatbots in consumer finance"** (qershor 2023, issue spotlight): PDF-ja e plotë, 22 faqe. Pa `via`. Emrat e
  bankave që përmend raporti nuk jepen.

Çfarë nuk u përdor dhe pse: shumat që dha tribunali (paragrafët nuk u lexuan); Dahl et al. (2024) për gabimet e modeleve në
pyetje ligjore (e njëjta temë si Nr. 96); shifrat e kursimeve nga chatbot-et që CFPB i merr nga Juniper (2017) dhe anketa e
cituar ("80% më të frustruar"), sepse janë burime dytësore që nuk u lexuan; numri 98 milionë përdorues (vlerësim tregu i
Insider Intelligence që CFPB e citon; u hoq gjatë shkurtimit). Një artikull i një studioje ligjore për çështjen Moffatt u hap, por nuk
përdoret.

Nuk përsëritet: detyra e transparencës sipas Aktit për AI (njerëzit duhet ta dinë se flasin me chatbot) është te Nr. 41;
koha e kursyer me chatbot-e te Nr. 51; citimet e shpikura dhe Mata v. Avianca te Nr. 96; vetë metoda FMEA te Nr. 28. Këtu
nuk merret asnjë shifër prej tyre (u kontrollua me grep për "Moffatt", "2024/2853", "τ-bench", "product liability" te
`lib/`, `docs/` dhe `src/_data/`: asnjë goditje).

Lidhjet: mjeti `/tools/fmea/` (`src/_data/fmea.json`): kolonat "Process step", "Potential failure mode", "Potential effect of
failure", "Severity (S)", "Potential cause", "Occurrence (O)", "Current prevention control", "Current detection control",
"Detection (D)", "RPN", "Action priority (AP)", "Recommended action", "Owner", "Due" dhe vlerat pas veprimit; shkallët 1–10.
Mjeti nuk teston chatbot-in; shënimi i faqes 8 e thotë. Nuk ka ese të autorit për temën.

Pohime që u ndryshuan gjatë kontrollit: "chatbot-i i tha të blinte dhe pastaj të aplikonte" u bë "tha se zbritja mund të
kërkohej edhe pas udhëtimit, brenda 90 ditëve", sipas tekstit të chatbot-it në paragrafin 15. Vendimi përdor "they" për
Moffatt-in; teksti shmang përemrat gjinorë. Shifra e figurës (35,2%) nuk lidhet më me "pa rregullat 10,8%", sepse 10,8%
vjen nga një ekzekutim tjetër me bazë 33,2% (tabela 3); shënimi i faqes 4 e shpjegon. "Mjete të vërteta rezervimi" u bë
"mjete rezervimi mbi një bazë të dhënash" (mjedis i simuluar). Përqindja 37% e CFPB-së u hoq nga faqja 7.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Nëntor 2022, vdekja e gjyshes; chatbot-i sugjeroi aplikim pas udhëtimit | Moffatt, par. 2, 13 | U konfirmua: "In November 2022, following the death of their grandmother, Jake Moffatt booked a flight with Air Canada."; "The chatbot suggested Mr. Moffatt could apply for bereavement fares retroactively." |
| Brenda 90 ditëve nga lëshimi i biletës, edhe pas udhëtimit | Moffatt, par. 15 | U konfirmua: "If you need to travel immediately or have already travelled and would like to submit your ticket for a reduced bereavement rate, kindly do so within 90 days of the date your ticket was issued" |
| Faqja e lidhur thoshte se rregulli nuk vlen pas udhëtimit | Moffatt, par. 16–17 | U konfirmua: lidhja "Bereavement travel" dhe faqja që thotë se politika nuk vlen për udhëtime të kryera (par. 17) |
| 880 dollarë: diferenca e kërkuar | Moffatt, par. 3 | U konfirmua: "They claim $880 for what they say is the difference in price between the regular and alleged bereavement fares." |
| Kompania: nuk përgjigjet për agjentët, përfshirë chatbot-in; "pretendim i habitshëm"; faqe statike apo chatbot | Moffatt, par. 27 | U konfirmua: "Air Canada argues it cannot be held liable for information provided by one of its agents, servants, or representatives – including a chatbot."; "This is a remarkable submission."; "It makes no difference whether the information comes from a static page or a chatbot." |
| Klienti nuk duhet ta kontrollojë një pjesë të faqes me një tjetër | Moffatt, par. 28 | U konfirmua: "It also does not explain why customers should have to double-check information found in one part of its website on another part of its website." |
| Përfaqësim i pakujdesshëm i rremë; kërkesa u pranua në pjesën më të madhe | Moffatt, par. 6, 24, 32 | U konfirmua: "I mostly allow Mr. Moffatt's claim"; "I find Mr. Moffatt has made out their claim of negligent misrepresentation and is entitled to damages." |
| τ-bench: klientë të simuluar, rregulla të shkruara, "basic economy" nuk ndryshohet | Yao 2024, §1–3 | U konfirmua: "a user (simulated by language models)"; "Basic economy cannot be modified." |
| Detyra e zgjidhur vetëm nëse baza mbaron si duhet dhe informacioni u dha | Yao 2024, §3 | U konfirmua: "Our evaluation scheme compares the database state at the end of each episode with the ground truth"; "the database state and agent-to-user messages are used to compute the reward" |
| 50 detyra ajrore, 115 në dyqan | Yao 2024, §3 | U konfirmua: τ-airline 50 detyra, τ-retail 115 detyra |
| 35,2 / 34,7 / 32,4 / 31,6 / 14,0 / 10,8% (ajrore) | Yao 2024, tabela 2 | U konfirmua: rreshtat gpt-4o 35.2, claude-3-opus 34.7, gpt-4-turbo 32.4, mixtral-8x22b 31.6, gemini-1.5-pro 14.0, gpt-3.5-turbo 10.8; "even gpt-4o solves only 35.2% of the tasks" |
| 61,2% në dyqan; tetë herë: më pak se një e katërta | Yao 2024, tabela 2 dhe abstrakti | U konfirmua: gpt-4o retail 61.2; "succeed on < 50% of the tasks, and are quite inconsistent (pass^8 < 25% in retail)" |
| Pa rregullat: 33,2% → 10,8% (ajrore) | Yao 2024, tabela 3 | U konfirmua: "gpt-4o 61.2 → 56.8 33.2 → 10.8" |
| 36 dështime nga 115; 4 nga udhëzime të paqarta | Yao 2024, §5 | U konfirmua: "We sample 115 gpt-4o FC agent trajectories in τ-retail (1 trial per task), out of which 40 tasks have failed"; "4 of them are caused by user instruction typo or ambiguity"; "the remaining 36 failure cases are agent issues" |
| 33,3 / 25,0 / 22,2 / 19,4%; rreth 55% detaje dhe informacion | Yao 2024, figura 5 | U konfirmua: "Wrong argument 33.3%", "Wrong info 22.2%", "Partially resolve 19.4%", "Wrong decision 25.0%"; "These failures account for ∼55% of overall failures"; "“wrong decision-making” failures (25% of overall failures)" |
| Shembulli i shkëmbimit të dy artikujve | Yao 2024, §5 | U konfirmua: "Exchange or modify order tools can only be called once."; "decides to exchange one item first, resulting in the second item not being exchanged" |
| Klientët e simuluar dhe fushat e thjeshtuara si kufij | Yao 2024, §6 | U konfirmua: "The simulated user can have some limitations"; "there are several directions for improvement" |
| Softueri, përfshirë AI, është produkt, si do që jepet; informacioni nuk është produkt | Direktiva 2024/2853, neni 4(1), konsiderata 13 | U konfirmua: "it includes electricity, digital manufacturing files, raw materials and software"; "software is a product for the purposes of applying no-fault liability, irrespective of the mode of its supply or usage"; "Information is not, however, to be considered a product" |
| Ofruesi i AI-së trajtohet si prodhues | Direktiva, konsiderata 13 | U konfirmua: "A developer or producer of software, including AI system providers within the meaning of Regulation (EU) 2024/1689 ... should be treated as a manufacturer" |
| Dëmet: vdekje, lëndim (edhe psikologjik i njohur), pronë jo profesionale, të dhëna jo profesionale; jo humbje thjesht ekonomike | Direktiva, neni 6(1), konsiderata 24 | U konfirmua: "death or personal injury, including medically recognised damage to psychological health"; "property used exclusively for professional purposes"; "destruction or corruption of data that are not used for professional purposes"; "pure economic loss, privacy infringements or discrimination, should not by themselves trigger liability" |
| Kontrata dhe rregullat e tjera vlejnë | Direktiva, neni 2(4) | U konfirmua: "any right which an injured person has under national rules concerning contractual liability or concerning non-contractual liability on grounds other than the defectiveness of a product" |
| Asnjë kontratë s'e përjashton | Direktiva, neni 15 | U konfirmua: "the liability of an economic operator pursuant to this Directive is not, in relation to the injured person, limited or excluded by a contractual provision or by national law" |
| Përditësimet nën kontrollin e prodhuesit | Direktiva, neni 11(2) | U konfirmua: "shall not be exempted from liability where the defectiveness of a product is due to any of the following, provided that it is within the manufacturer's control"; "software, including software updates or upgrades" |
| Prova më e lehtë: zbulim provash, supozim kur kompleksiteti e bën shumë të vështirë | Direktiva, nenet 9–10, konsiderata 48 | U konfirmua: "National courts should presume the defectiveness of a product or the causal link ... where ... it would be excessively difficult for the claimant, in particular due to the technical or scientific complexity" |
| Nga 9 dhjetori 2026; shfuqizon 85/374/EEC | Direktiva, nenet 2(1), 21 | U konfirmua: "This Directive shall apply to products placed on the market or put into service after 9 December 2026."; "Directive 85/374/EEC is repealed with effect from 9 December 2026." |
| Të dhjetë bankat më të mëdha përdorin chatbot-e | CFPB 2023 | U konfirmua: "each of the top 10 largest commercial banks have deployed chatbots as a component of their customer service" |
| Ndihmojnë me pyetje të thjeshta; përgjigje të gabuara, sythe, pa rrugë te njeriu | CFPB 2023 | U konfirmua: "Chatbots may be useful for resolving basic inquiries, but their effectiveness wanes as problems become more complex."; "These “doom loops” are often caused when a customer's issue falls outside the chatbot's limited capabilities"; kapitulli "Hindering access to timely human intervention" |
| Njohja e mosmarrëveshjes edhe pa fjalë të caktuara | CFPB 2023 | U konfirmua: "only specific words or syntax may trigger the recognition of a dispute"; "the ability for chatbots and scripts to recognize a dispute may be limited" |
| Raporti nuk vendos rregulla | CFPB 2023, shënimi 3 | U konfirmua: "This issue spotlight is not intended to impose any obligations or define any rights" |
| Kolonat dhe shkallët e FMEA-s | `fmea.json` | U konfirmua: "Potential failure mode"; "Severity (S)"; "Occurrence (O)"; "Detection (D)"; "RPN"; "Action priority (AP)"; "Owner"; "Due" |
| Leximet, pesë hapat e testimit dhe karta | Redaksia | Interpretim i redaksisë: thirrjet `reading: true`, leximi se një përgjigje e gabuar për para mbetet te rregullat e vjetra, pesë hapat e faqes 7 dhe karta e faqes 8 janë propozime të redaksisë, jo të burimeve |
