# Management Review Nr. 112 · Efekti Hawthorne: kur matja ndryshon atë që mat

Blloku: KPI. Seria e tretë, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/112.js`.

Çfarë u lexua dhe si (6 dhjetor 2026):

- **Levitt & List (2009)**, "Was There Really a Hawthorne Effect at the Hawthorne Plant? An Analysis of the Original
  Illumination Experiments", NBER Working Paper 15016: PDF-ja e NBER-it, lexuar e plotë. Tabelat nuk dolën të lexueshme
  në nxjerrjen e tekstit, ndaj përdoren vetëm shifrat që thuhen në tekst. Versioni i revistës (AEJ: Applied Economics
  3(1), 2011) nuk u hap dhe nuk përdoret. Pa `via`.
- **McCambridge, Witton & Elbourne (2014)**, "Systematic review of the Hawthorne effect: New concepts are needed to
  study research participation effects", Journal of Clinical Epidemiology 67(3): 267–277: teksti i plotë në PubMed
  Central (PMC3969247), me tabelat 1–3 dhe figurat. Pa `via`.
- **Srigley, Furness, Baker & Gardam (2014)**, "Quantification of the Hawthorne effect in hand hygiene compliance
  monitoring using an electronic monitoring system: a retrospective cohort study", BMJ Quality & Safety 23(12): 974–980:
  teksti i plotë në PubMed Central (PMC4251174), me tabelën 1. Pa `via`.
- **Bloom et al. (2013)**, QJE, i lexuar i plotë për Nr. 111 (shih `management-review-nr-111.md`); këtu përdoret vetëm
  seksioni V.C mbi efektet Hawthorne, në faqen 7.

Nuk u përdor: vlerësimi i përbashkët për katër studimet vëzhguese te McCambridge et al. (OR 1,29; 95% CI 1,06–1,30),
sepse intervali nuk e përmban vlerësimin (gabim i dukshëm në tekst). Vlerësimi i përgjithshëm (OR 1,17; 1,06–1,30) nuk
hyn, sepse teksti nuk thotë sa studime përfshin. Shembujt e veçantë të rishikimit (Mangione-Smith, Eckmanns, Leonard &
Masatu) nuk hynë: vijnë nga studime që nuk u lexuan. Eksperimentet e mëvonshme të Hawthorne-it (dhoma e testimit të
releve, Mayo) nuk hynë; Levitt & List i përmendin vetëm shkurt.

Nuk përsëritet: monitorimi i punonjësve është te Nr. 71 dhe ligji i Goodhart te Nr. 43 (faqja 5); Gemba te Nr. 40 dhe
kurthi i KPI-ve te Vëllimi 6 i traktatit (faqja 8); kthimi te mesatarja te Nr. 82 (faqja 4); pilotet te Nr. 69 (faqja
7). Eksperimenti i tekstilit është te Nr. 111; faqja 7 merr prej tij vetëm planin e grupit të kontrollit.

Lidhjet: mjeti `/tools/gemba-walk/` drejton auditime me shtresa (drejtuesi i ekipit çdo ditë, menaxheri i zonës çdo
javë, drejtuesi i vendit çdo muaj) me pyetje po/jo dhe një vizitë për humbjet, dhe tregon përputhjen sipas javës dhe
shtresës dhe ku janë përgjigjet "jo" (`src/tools/gemba-walk.njk`, `src/_data/gembaWalk.json`); karta e faqes 8 shton
shënimet që e numërojnë efektin e vizitës. Eseja `gemba` lidhet te faqja 8 (pse Gemba nuk është vizitë inspektimi).

Pohime që u ndryshuan gjatë kontrollit: "punëtoret nuk e dinin" u bë "punëtoret njoftoheshin në nisje të çdo periudhe"
(teksti: "workers were made aware of the experimental changes"); "në Toronto" u bë "një spital universitar në Kanada"
(teksti thotë vetëm "an academic acute care hospital"; Toronto është vetëm te institucionet e autorëve); "stafi nuk dinte
se sistemi vëzhgonte auditorët" u bë "nuk iu tha se studimi kishte të bënte me auditorët" (teksti: "HCWs were aware that
the RTLS was used to monitor hand hygiene but were not informed that the Hawthorne effect would be studied"); "tri herë"
mbetet si "rreth tri herë" (teksti: "approximately threefold"); figura e kopertinës është ×2,5 (3,75 / 1,48), jo ×3;
"3–4% më shumë prodhim" shoqërohet me faktin që zhduket me kontrollet sipas dhomës dhe muajit.

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Fabrika Hawthorne pranë Çikagos, rreth 35.000 punonjës | Levitt & List (2009), II | U konfirmua: "employed roughly 35,000 people, mainly first- and second-generation immigrants" |
| Gra që montonin rele dhe mbështillnin bobina | Levitt & List (2009), II | U konfirmua: "Workers in these three departments were women who primarily assembled relays and wound coils of wire" |
| Drita nga 4 deri në 36 foot-candle; në fund deri në 1,4 për një ditë | Levitt & List (2009), II | U konfirmua: "4 foot candles of artificial light. The first year of manipulations ranged from this baseline level up to 36 foot candles"; "lowered light until it reached only 1.4 foot candles (for just one day)" |
| Ndryshimet të hënën; punëtoret njoftoheshin | Levitt & List (2009), II | U konfirmua: "All lighting changes occurred on Mondays"; "at the start of each new experimental period workers were made aware of the experimental changes" |
| Të dhënat u gjetën në Milwaukee dhe Boston, të nxjerra nga grafikët | Levitt & List (2009), II | U konfirmua: "a microfiche room in a small library in Milwaukee, WI"; "a second forgotten archive maintained in Boston"; "We extracted the information from the graphs and placed it into spreadsheet form" |
| Viti i parë: kulm rreth 10% mbi bazën; fabrika +1,4% në vit | Levitt & List (2009), III | U konfirmua: "reaching a peak roughly 10 percent above the baseline productivity"; "output per worker for the plant as a whole increased 1.4 percent per year" |
| Viti i dytë: dhoma 1 rreth 20%, por u rrit edhe dhoma 2 | Levitt & List (2009), III | U konfirmua: "Room 1 did experience large productivity gains during this time (with output peaking around 20 percent above the pre-experimental baseline), but room 2 (and to a lesser extent room 3) also saw substantial increases in output" |
| Rënia e verës: stinë, jo fundi i eksperimentit | Levitt & List (2009), III | U konfirmua: "output in all three rooms declined, just as it had in the previous summer. This data pattern suggests that the decline reflects a seasonal regularity" |
| Të hënat me dhe pa ndryshim njësoj; e shtuna e ulët | Levitt & List (2009), III | U konfirmua: "an identical pattern is present on those days as well. The dominant patterns in the data are driven by within-week cycles—Saturday output is very low; Monday output is less than other weekdays" |
| 3–4% më shumë gjatë eksperimenteve, zhduket me kontrollet | Levitt & List (2009), IV | U konfirmua: "When experimentation is ongoing, output is 3-4 percent higher"; "The primary source of identification in this specification is between room 1 and the other rooms"; "when we include room by month and month by year interactions ... the result disappears" |
| Një devijim standard dritë artificiale: nën 1%; drita natyrore pa efekt | Levitt & List (2009), IV | U konfirmua: "A one-standard deviation change in artificial light increases output by less than one percent"; "natural light is negative and insignificant"; "clearly circumstantial" |
| "Krejtësisht të sajuara"; vetëm shenja të një efekti më të hollë | Levitt & List (2009), abstrakti | U konfirmua: "existing descriptions of supposedly remarkable data patterns prove to be entirely fictional. There are, however, hints of more subtle manifestations of a Hawthorne effect" |
| 19 studime, të gjitha përveç një në shëndetësi; kërkimi deri në janar 2012 | McCambridge et al. (2014), metodat, rezultatet | U konfirmua: "all but one study was undertaken within health sciences"; "The most recent database searches took place on January 3, 2012" |
| 12 nga 19 gjetën të paktën njëfarë efekti | McCambridge et al. (2014), rezultatet | U konfirmua: "Of the 19 studies, therefore, 12 provided at least some evidence of the existence of a Hawthorne effect" |
| Madhësia nuk mund të thuhet me siguri | McCambridge et al. (2014), "What is new?" | U konfirmua: "The heterogeneity of these studies means that little can be confidently inferred about the size of these effects" |
| OR 1,21 (8 studime të vëzhgimit); OR 1,07 (6 studime pyetjesh, 1,00–1,15) | McCambridge et al. (2014), rezultatet | U konfirmua: "the eight studies of being observed (OR, 1.21; 95% CI: 1.03, 1.41)"; "the six studies of answering questions (OR, 1.07; 95% CI: 1.00, 1.15)" |
| Efekte jetëshkurtra; vetëm dy përtej gjashtë muajve | McCambridge et al. (2014), diskutimi | U konfirmua: "The observed effects are short term when a follow-up study is involved, with only the studies by Murray et al. [35] and Kypri et al. [32] demonstrating effects beyond 6 months" |
| Nuk ka një efekt të vetëm Hawthorne; efekte të pjesëmarrjes në kërkim | McCambridge et al. (2014), përfundimi, titulli | U konfirmua: "We conclude that there is no single Hawthorne effect"; titulli: "New concepts are needed to study research participation effects" |
| Tri format (pyetja, vëzhgimi, të qenit në studim) | McCambridge et al. (2014), abstrakti | U konfirmua si bazë: "reporting on one's behavior by answering questions or being directly observed and being aware of being studied"; grupimi në tri karta është i redaksisë |
| Dy reparte transplanti, spital universitar, 18 korrik 2012 – 11 mars 2013 | Srigley et al. (2014), metodat | U konfirmua: "installed on two multi-organ transplant units at an academic acute care hospital ... operational between 18 July 2012 and 11 March 2013" |
| 405 dozatorë (257 + 148); rreth 780.000 përdorime | Srigley et al. (2014), metodat, gjetjet | U konfirmua: "257 alcohol-based hand rub (ABHR) and 148 soap dispensers"; "a total of 562 304 ABHR dispenses and 218 473 soap dispenses were recorded" |
| 12 auditime | Srigley et al. (2014), gjetjet | U konfirmua: "There were 12 audits" |
| Stafi dinte për sistemin, jo për hipotezën | Srigley et al. (2014), metodat | U konfirmua: "HCWs were aware that the RTLS was used to monitor hand hygiene but were not informed that the Hawthorne effect would be studied" |
| 3,75 në pamje; 1,48 jashtë pamjes; 1,07 java para; 1,50 1–5 min para | Srigley et al. (2014), abstrakti, tabela 1 | U konfirmua: "(3.75/dispenser/h) was significantly higher than in dispensers not visible to the auditors at the same time (1.48; p=0.001) and in the same dispensers during the week prior (1.07; p<0.001) ... compared with 1–5 min prior to the auditors' arrival (1.50; p=0.009)" |
| Asnjë ndryshim në dhomat e pacientëve | Srigley et al. (2014), abstrakti | U konfirmua: "There were no significant changes inside patient rooms" |
| Rreth tri herë më e lartë, pas mbërritjes së auditorit | Srigley et al. (2014), përfundimi | U konfirmua: "approximately threefold higher in hallways within eyesight of an auditor compared with when no auditor was visible and the increase occurred after the auditors' arrival" |
| Nuk jep dot shkallë përputhshmërie | Srigley et al. (2014), kufizimet | U konfirmua: "it was not feasible to determine hand hygiene compliance rates" |
| Lidhje të autorëve me prodhuesit e sistemit dhe të sapunit | Srigley et al. (2014), interesat konkurruese | U konfirmua: "personal fees from Infonaut Inc (the manufacturer of the RTLS used in this study)"; "personal fees from GOJO Industries Inc (the manufacturer of the soap and ABHR used in this study)" |
| Grupi i kontrollit kishte edhe ai konsulentë; asnjë grup nuk dinte për tjetrin; fitimet erdhën ngadalë, zgjatën, u kopjuan | Bloom et al. (2013), V.C | U konfirmua: "Neither the treatment nor control plants were told that two groups existed, so they were not aware of being 'treatment' or 'control' plants"; argumentet e seksionit V.C kundër efektit Hawthorne |
| Mjeti Gemba Walk | `src/tools/gemba-walk.njk` | U konfirmua: "the team lead every day, the area manager every week, the site lead every month, each with a short list of yes or no questions ... The tool shows compliance per week and layer, where the 'no' answers and the wastes sit" |
| Leximet, kartat e faqes 5, hapat e faqes 7 dhe karta e faqes 8 | Redaksia | Interpretim i redaksisë, i shënuar me `reading: true` dhe në shënimet e faqeve; karta është propozim, jo kërkim |
