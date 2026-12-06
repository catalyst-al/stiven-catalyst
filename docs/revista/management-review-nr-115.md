# Management Review Nr. 115 · Mbledhja e porosive: ku shkon koha në magazinë

Blloku: Operacioni. Seria e tretë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/115.js`.

Çfarë u lexua dhe si (6 dhjetor 2026):

- **De Koster, Le-Duc & Roodbergen (2007)**, "Design and control of warehouse order picking: A literature review",
  European Journal of Operational Research 182(2): 481–501: PDF-ja e botuesit ("version of record") në portalin e
  Universitetit Erasmus (pure.eur.nl), lexuar e plotë (hyrja, seksionet 2–9 dhe burimet). Faqja e autorit
  (roodbergen.com) nuk ishte e disponueshme. Pa `via`.
- **Dekker, de Koster, Roodbergen & van Kalleveen (2004)**, "Improving Order-Picking Response Time at Ankor's
  Warehouse", Interfaces 34(4): 303–313: faqet e revistës (shkarkim i INFORMS) në portalin e Universitetit Erasmus,
  lexuar të plota, me tabelat 1–4 dhe letrën e drejtorit të firmës. Pranë tij u lexua i plotë edhe working paper-i
  ERIM ERS-2002-19-LIS (2002), versioni i hershëm; shifrat në numër vijnë nga artikulli i revistës. Pa `via`.
- **Roodbergen & de Koster (2001)**, "Routing order pickers in a warehouse with a middle aisle", European Journal of
  Operational Research 133(1): 32–43: PDF-ja e botuesit në portalin e Universitetit Erasmus. U lexua i plotë trupi
  (f. 32–41: hyrja, modeli, algoritmi, krahasimi i performancës, përfundimet); provat matematikore të shtojcave A–B
  u panë, por nuk u kontrolluan rresht për rresht, dhe asnjë shifër nuk vjen prej tyre. Pa `via`.

Nuk u përdor: **Roodbergen & de Koster (2001)**, "Routing methods for warehouses with multiple cross aisles", IJPR:
nuk ka kopje të hapur (faqja e autorit nuk punon, repozitori ka vetëm të dhënat; një kopje te Scribd nuk u përdor).
Rezultati i tij (combined+ më i miri në 74 nga 80 raste) del vetëm te rishikimi dhe nuk hyri. **Grosse, Glock &
Neumann (2017)**, "Human factors in order picking", IJPR: i mbyllur (OpenAlex: "closed"), nuk hyri. **Roodbergen,
Sharp & Vis (2008)**, IIE Transactions, u hap, por është model matematik i vendosjes pa shifra të dobishme për lexuesin;
nuk hyri. **Tompkins et al. (2003)**, Facilities Planning (libër), nuk u lexua: ndarja tipike e kohës (ecja 50%) jepet
vetëm siç e raporton rishikimi, duke cituar Tompkins-in, dhe faqja e thotë. Po ashtu Petersen (1997), Hall (1993) dhe
De Koster et al. (1999) jepen vetëm siç i raporton rishikimi. Shifra "55% e kostove operative të magazinës" (abstrakti
i rishikimit, "is estimated") nuk hyri: rishikimi nuk thotë nga vjen.

Emri i firmës: rasti është një shitës holandez me shumicë veglash, hekurishtesh dhe pajisjesh kopshti. Teksti i numrit
nuk e përmend emrin e saj; emri del vetëm në titullin e artikullit te burimet, sepse ky është titulli i vërtetë.

Nuk përsëritet: ligji i Little-it është te Nr. 58, saktësia e stokut te Nr. 68, VSM te Nr. 56 dhe te Vëllimi 2 i
traktatit, analiza ABC te mjeti Inventory ABC. Numri flet për vendosjen ABC vetëm si pjesë e rastit, pa e shpjeguar
metodën.

Lidhjet: mjeti `/tools/time-study/` mat punën element pas elementi, cikël pas cikli, jep kohën standarde të çdo
elementi dhe lejon që elementet të shënohen si humbje (lloji "Waste": "Walking, searching, waiting, rework", te
`src/_data/timeStudy.json`); karta e faqes 8 është matja e një mbledhësi para ndryshimit të rrugës. Shënimi përmend
edhe mjetin Spaghetti Diagram për rrugët në metra. Nuk ka ese të autorit për mbledhjen e porosive; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "ecja ishte pjesa më e vogël e porosisë" u hoq (nisja e porosisë, 130 s, ishte
më e shkurtër se ecja, 194 s); u bë "pjesa më e madhe e kohës shkonte te rreshtat". "Rruga më e shkurtër e mundshme
hoqi 23%" u bë "22,5%" (tabela 2: "−22.5"). "Rishikimi e citon pa mostër" u bë "pa thënë si u mat ndarja". "Mjeti e
shënon ecjen si humbje" u bë "të lejon ta shënosh" (klasifikimin e bën përdoruesi). Pohimi "50% e kohës është ecje"
nuk jepet si fakt i matur: jepet si grafiku tipik i rishikimit sipas Tompkins-it, pranë rastit ku ecja ishte rreth 13%.
Rënia e mbledhësve nga 20 në 12–15 jepet me kufizimin e vetë autorëve (nuk dihet sa i detyrohet rrugëve të reja).

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Mbledhja është puna që kërkon më shumë krah në magazinat me sisteme manuale | De Koster et al. (2007), f. 481 | U konfirmua: "is the most labour-intensive operation in warehouses with manual systems" |
| Ndarja tipike e kohës: ecja 50%, kërkimi 20%, marrja 15%, përgatitja 10%, të tjera 5% (grafiku i faqes 7) | De Koster et al. (2007), fig. 4, f. 486 | U konfirmua si e raportuar: "Fig. 4. Typical distribution of an order picker's time (Tompkins et al., 2003)"; vlerat "Travel 50%", "Search 20%", "Pick 15%", "Setup 10%", "Other 5%". Tompkins nuk u lexua |
| Studime rastesh kanë gjetur që edhe punë të tjera zënë shumë; ecja shpesh është pjesa kryesore | De Koster et al. (2007), f. 486 | U konfirmua: "Although various case studies have shown that also activities other than travel may substantially contribute to order-picking time (Dekker et al., 2004; De Koster et al., 1999a), travel is often the dominant component." |
| Tompkins et al. (2003) është tekst për planifikimin e objekteve | De Koster et al. (2007), burimet | U konfirmua: "Tompkins, J.A., White, J.A., Bozer, Y.A., Frazelle, E.H., Tanchoco, J.M.A., 2003. Facilities Planning. John Wiley & Sons" |
| Rruga e mbledhësit si problemi i tregtarit shëtitës; për vendosjen e thjeshtë ekziston metodë e saktë; në praktikë përdoren heuristika | De Koster et al. (2007), f. 494–495 | U konfirmua: "a special case of the Travelling Salesman Problem"; "Ratliff and Rosenthal (1983) that there does exist an algorithm that can solve the problem in running time linear"; "In practice, the problem of routing order pickers in a warehouse is mainly solved by using heuristics." |
| Pse optimalja përdoret rrallë: jo për çdo vendosje, duket e palogjikshme dhe mbledhësit e braktisin, nuk sheh ngarkesën | De Koster et al. (2007), f. 495 | U konfirmua: "an optimal algorithm is not available for every layout"; "optimal routes may seem illogical to the order pickers who then, as a result, deviate from the specified routes"; "a standard optimal algorithm cannot take aisle congestion into account" |
| Pesë metodat: forma S, kthimi, mesi, boshllëku më i madh, optimalja (rreshtat e faqes 5) | De Koster et al. (2007), f. 495 | U konfirmua: S-shape "any aisle containing at least one pick is traversed entirely ... Aisles without picks are not entered"; return "enters and leaves each aisle from the same end"; midpoint "Picks in the front half are accessed from the front cross aisle and picks in the back half ... from the back cross aisle"; largest gap "enters an aisle as far as the largest gap" |
| Rregulli më i mirë rreth 5% mbi optimalen (Petersen 1997, siç raportohet) | De Koster et al. (2007), f. 495 | U konfirmua si e raportuar: "He concludes that a best heuristic solution is on average 5% over the optimal solution." Petersen nuk u lexua |
| Boshllëku më i madh e mund formën S nën rreth 4 artikuj për korridor (Hall 1993, siç raportohet) | De Koster et al. (2007), f. 496 | U konfirmua si e raportuar: "From Hall's analyses it appears that largest gap outperforms S-shape when the pick density is less than about 4 picks per aisles." Hall nuk u lexua |
| Rreth 140 punime në rishikim | De Koster et al. (2007), f. 497 | U konfirmua: "Less than 30 percent of the about 140 papers we considered concerns pickers-to-part order-picking systems." |
| Grupimi: edhe rregullat e thjeshta e mundin "kush vjen i pari" (De Koster et al. 1999, siç raportohet) | De Koster et al. (2007), f. 493 | U konfirmua si e raportuar: "even simple order batching methods lead to significant improvement compared to the first-come first-serve batching rule". Studimi i 1999-s nuk u lexua |
| Zonat: hapësirë më e vogël për secilin, por porositë ndahen dhe bashkohen prapë; mosbarazimi ngadalëson rrjedhën | De Koster et al. (2007), f. 491–492 | U konfirmua: "each order picker only needs to traverse a smaller area"; "orders are split and must be consolidated again before shipment"; "imbalance can cause serious deterioration of order throughput" |
| Shitës holandez me shumicë veglash, hekurishtesh dhe pajisjesh kopshti; 17.000 artikuj të rregullt; dy kate; artikujt që thyhen të fundit; 2001 | Dekker et al. (2004), f. 303–305 | U konfirmua: "a wholesaler in Leidschendam, The Netherlands, that specializes in tools, hardware, and gardening equipment"; "the largest group of regular products, which contains 17,000"; "Main floor" dhe "Mezzanine"; "breakable products must be picked last"; "Early in 2001, Ankor's management ... asked us" |
| 1.098 porosi, 25,31 rreshta mesatarisht; 10.000 porosi të simuluara | Dekker et al. (2004), f. 305, 308 | U konfirmua: "The data set consists of 1,098 orders with a total of 27,790 picks"; "an average order size of 25.31 order lines"; "we used our simulation model to generate 10,000 orders" |
| 1 m/s ecje; 130 s nisja; 47 s për rresht (lexim, gjetje, marrje, skanim, paketim); më shpejt se zakonisht, shumë ecje pa karrocë | Dekker et al. (2004), f. 306 | U konfirmua: "Their average walking speed is one meter per second"; "This speed is fairly high compared to similar operations because employees do much of their walking without a cart"; "start-up time equals 130 seconds per order and picking time equals 47 seconds per order line"; "reads the screen ... identifies the location, retrieves the product ... scans the product, packs the product, and scans the box" |
| Rruga sipas metodës, plani i vjetër: 194,29; forma S 183,93; mesi 164,26; boshllëku 163,43; e kombinuara 169,80; optimalja 150,54 m (grafiku i faqes 4) | Dekker et al. (2004), tabela 2 | U konfirmua: "194.29 164.26 163.43 183.93 169.80 150.54" (Traditional, Midpoint, Largest gap, S-shape, Combined, Optimal) |
| Heuristikat e tjera kursejnë 12–15%; optimalja 22,5% | Dekker et al. (2004), f. 309, tabela 2 | U konfirmua: "the firm could save between 12 and 15 percent"; kolona "Difference with traditional method (%)": "−22.5" për Optimal |
| Çifti më i mirë 134,73 m, −31%; optimalja vetëm 6% më shumë | Dekker et al. (2004), f. 311, tabela 4 | U konfirmua: "combined routing heuristic with the combined storage policy having an average route length of 134.73 meters, which is an improvement of 31 percent"; "a potential for an additional six percent improvement only" |
| Koha për porosi 1.514 → 1.454 s, −4%; arsyeja: koha e marrjes dhe e nisjes zënë pjesën më të madhe | Dekker et al. (2004), f. 311–312 | U konfirmua: "it takes an order picker 1,514 seconds"; "we reduced this time to 1,454 seconds, a decrease of four percent"; "item retrieval time (47 seconds per line) and the order start-up time form a high proportion of total time" |
| Ecja rreth 13%, rreshtat rreth 79%, nisja rreth 9% e kohës së porosisë | Llogari e redaksisë nga Dekker et al. (2004) | Llogaritur: 194,29 / 1.514 = 12,8%; 25,31 × 47 = 1.189,6 s = 78,6%; 130 / 1.514 = 8,6% (formula e artikullit: "picking time 25.31 ∗ 47, start-up time (130), and travel time (194.29)"); e shënuar si llogari e redaksisë |
| Firma zgjodhi metodën më afër zakonit: mesi me vendosjen e mesit, 137,60 m (−28,9%) | Dekker et al. (2004), f. 312 | U konfirmua: "decided to stay as close to its existing methods as possible and therefore to implement the midpoint heuristic with the midpoint storage policy, which should reduce the average route length to 137.60 meters, a reduction of 28.9 percent" |
| Pas kësaj: skanerë më të shpejtë, njësi të veçanta, madhësi e saktë kutie | Dekker et al. (2004), f. 312 | U konfirmua: "adopting scanners with a shorter response time"; "picking individual units rather than packages"; "calculating box sizes accurately" |
| Mbledhësit nga 20 në 12–15; nuk dihet sa i detyrohet rrugëve | Dekker et al. (2004), f. 312 | U konfirmua: "reduced the number of pickers it employs from 20 in 2001 to 12 to 15 (depending on demand peaks) in 2002"; "It is difficult to determine how much of this reduction to attribute to the new storage and picking policies." |
| 450 m korridore, porosi me 30 artikuj, 10.000 përsëritje; pa korridor në mes 630 s (27 korridore), me korridor 527 s (22 korridore) (grafiku i faqes 6) | Roodbergen & de Koster (2001), f. 39–40 | U konfirmua: "picklists of 30 items"; "Total aisle length is kept constant at 450 m"; "In each of the 10,000 replications"; "27 aisles of 16.7 m with an average travel time of 630 s"; "22 aisles of 20.5 m with an average travel time of 527 s" |
| 70 m korridore: korridori në mes ndihmon vetëm për 3–22 artikuj; me lista të gjata kalohen gjithsesi të gjitha korridoret | Roodbergen & de Koster (2001), f. 40–41 | U konfirmua: "a middle aisle is beneficial only for picklist sizes from 3 to 22 items"; "at some point the optimal tour will traverse nearly every aisle entirely ... order pickers still have to cross the middle aisle" |
| Kushtet: vendosje e rastësishme, pika e nisjes në krye të korridorit të parë, 2,5 m mes korridoreve, 0,6 m/s | Roodbergen & de Koster (2001), f. 38 | U konfirmua: "Products are assumed to be assigned randomly to storage locations according to a uniform distribution"; "depot ... located at the head of the left most aisle"; "The distance between two neighboring aisles is 2.5 m"; "usually around 0.6 m/s" |
| Mjeti Time Study: elementet cikël pas cikli, koha standarde, humbja (ecja, kërkimi) | `src/tools/time-study.njk`, `src/_data/timeStudy.json` | U konfirmua: "time the work element by element, cycle after cycle"; "the standard time of each element"; "W": "Walking, searching, waiting, rework" |
| Leximet, kartat dhe rreshtat e matjes | Redaksia | Interpretim i redaksisë, i shënuar me `reading: true` dhe në shënimet e faqeve; karta është propozim, jo kërkim |
