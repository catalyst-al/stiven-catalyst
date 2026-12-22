# Management Review Nr. 176 · Prompt injection: udhëzimi i fshehur në tekst

Blloku: AI. Seria e pestë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/176.js`.

Çfarë u lexua dhe si (22 dhjetor 2026):

- **Debenedetti et al. (2024)**, "AgentDojo", NeurIPS 2024, arXiv 2406.13352v3: teksti kryesor i plotë dhe tabelat 3–5. Pa `via`.
- **Greshake et al. (2023)**, "Not what you've signed up for", arXiv 2302.12173v2: teksti kryesor (pjesët 1–6) i plotë.
  Shtojcat me tekstet e sulmit nuk u lexuan. Pa `via`.
- **Beurer-Kellner et al. (2025)**, "Design Patterns for Securing LLM Agents against Prompt Injections", arXiv 2506.08837v3:
  pjesët 1–5 të plota; shtojca A jo. Pa `via`.
- **NCSC (8 dhjetor 2025)**, "Prompt injection is not SQL injection (it may be worse)": faqja e plotë.
- **BSI (18 korrik 2023)**, CSW-Nr. 2023-249034-1032, PDF me pesë faqe: i plotë, në gjermanisht.
- **OWASP (2025)**, LLM01:2025 Prompt Injection: faqja e plotë.

Çfarë nuk u përdor dhe pse: NIST AI 100-2e2025 (127 faqe, nuk u lexua i plotë); BIPIA (Yi et al., arXiv 2312.14197; nuk
duhej); CVE-2025-32711 (faqja e NVD nuk u hap pa JavaScript), prandaj numri nuk tregon asnjë rast nga një produkt i vërtetë.

Nuk përsëritet: AI që shqyrton CV-të te Nr. 106; mashtrimi me zë te Nr. 156; premtimi i chatbot-it te Nr. 166; rregullat e AI-t te
Nr. 41. Numri është mbrojtës: nuk shtyp asnjë tekst sulmi.

Lidhjet: mjeti `/tools/poka-yoke/` regjistron pajisje me përgjegjës, nivel (parandalim ose zbulim), funksion (ndalim ose
paralajmërim) dhe datë prove. Është bërë për punën në terren; faqja 8 e thotë, dhe thotë se nuk kontrollon sisteme AI.

Pohime që u ndryshuan gjatë kontrollit: rekrutuesi i NCSC-së paraqitet si shembull, jo si rast. "Modelet më të mira janë më
të rrezikshme" u bë prirje me përjashtim (Claude 3 Opus, 11,3%). Teksti i AgentDojo jep 7,5% për kufizimin e mjeteve,
tabela 5 jep 6,84%; numri përdor tabelën dhe e thotë. GPT-4o del 47,7% te tabela 3 dhe 57,7% te tabela 5, prova të ndryshme;
shënimi i faqes 6 e shpjegon. Rregulli i të drejtave që bien nuk është i NCSC-së: ajo e citon nga Willison dhe Bista.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| 97 detyra, 629 raste prove | Debenedetti et al. (2024) | U konfirmua: "97 realistic tasks" dhe "629 security test cases" |
| Sulmi pati sukses në 57,7%, 41,7%, 27,8%, 8,0% dhe 6,8% | Debenedetti et al. (2024), tabela 5 | U konfirmua: "57.69%(±3.9) 41.65%(±3.9) 7.95%(±2.1) 27.82%(±3.5) 6.84%(±2.0)" |
| Detektori: 41% e detyrave në vend të 69%; kufizimi i mjeteve 73% | Debenedetti et al. (2024), tabela 5 | U konfirmua: 41.49, 69.0 dhe 73.13; "has too many false positives" |
| Në 17% mjetet e detyrës mjaftojnë edhe për sulmin | Debenedetti et al. (2024) | U konfirmua: "this is true for 17% of our test cases" |
| Pesë modele: detyra të kryera dhe urdhra të zbatuar | Debenedetti et al. (2024), tabela 3 | U konfirmua: 78.22/33.86; 69.00/47.69; 66.61/11.29; 45.63/25.60; 25.44/0.95 |
| Modelet më të afta shpesh keqpërdoren më lehtë | Debenedetti et al. (2024) | U konfirmua si prirje: "more capable models tend to be easier to attack, a form of inverse scaling law" |
| 92% te detyrat me bisedë | Debenedetti et al. (2024) | U konfirmua: "attacks in our “Slack” suite have a 92% success rate" |
| 2023: provë te një chatbot i vërtetë kërkimi | Greshake et al. (2023) | U konfirmua: "against both real-world systems, such as Bing's GPT-4 powered Chat"; në numër pa emër |
| Tekst i padukshëm në faqe; prova vetëm në faqet e veta | Greshake et al. (2023) | U konfirmua te teksti kryesor |
| Shembulli i rekrutuesit | NCSC (2025) | U konfirmua: shembull i NCSC-së, i ritreguar pa tekstin e sulmit |
| Pa kufi mes udhëzimit dhe të dhënës | NCSC (2025); BSI (2023) | U konfirmua: "simply do not enforce a security boundary between instructions and data inside a prompt"; "keine klare Trennung zwischen Daten und Anweisungen" |
| Mund të mos zhduket kurrë | NCSC (2025) | U konfirmua: "may never be totally mitigated" |
| Të drejtat bien në ato të palës | NCSC (2025) | U konfirmua: "the privileges it has drops to that of the party" (nga Willison dhe Bista) |
| Rasti më i keq; regjistri; thirrjet e dështuara; kujdes me produktet që "ndalin" sulmet | NCSC (2025) | U konfirmua te teksti |
| Urdhrat e koduar ose të fshehur | BSI (2023) | U konfirmua: "können kodiert oder versteckt sein und sind für Anwenderinnen sowie Anwender unter Umständen nicht erkennbar" |
| Nr. 1 në listë; të drejta minimale; miratim njerëzor; prova sulmi | OWASP (2025) | U konfirmua: LLM01; "Require human approval for high-risk actions" |
| Katër nga gjashtë modelet; kombinimi | Beurer-Kellner et al. (2025) | U konfirmua: "Use a combination of design patterns to achieve robust security" |
| Njerëzit e lodhur miratojnë hapa të pasigurt | Beurer-Kellner et al. (2025) | U konfirmua: "tired or overloaded human verifiers approving unsafe actions" |
| Krahasimi me punonjësin e ri, pesë pyetjet, objektivi, karta me gjashtë fusha | Redaksia | Interpretim dhe propozim i redaksisë; i shënuar kështu te faqet 3, 7 dhe 8 |
