# Analizë e thelluar narrative dhe traktat teoriko-praktik operacional

Botimi i ri te Botimet, i kërkuar nga autori më 12 tetor 2026: një traktat operacional në vëllime, i ndërtuar mbi një
formulë me tri shtresa, **Skena e gjallë → Zbërthimi konceptual dhe shkencor → Protokolli operativ i veprimit**. Burimi
janë dy PDF-të e autorit (Management Review, Volume 1 dhe Volume 2, anglisht), të rishkruara për faqen në tri gjuhët,
me shifrat e verifikuara të numrave 40 dhe 56 të Management Review dhe me grafikët e tyre.

## Vendimet

- **Emri.** Botimi quhet siç e kërkoi autori: "Analizë e thelluar narrative dhe traktat teoriko-praktik operacional"
  (EN "In-depth narrative analysis and theoretical-practical operational treatise", DE "Vertiefte narrative Analyse und
  theoretisch-praktischer operativer Traktat"). Emri i shkurtër për kokat e faqeve dhe kartat: "Traktati operacional".
  Kopertina mban kokën "Management Review" dhe në cep dy rreshtat e emrit, si te PDF-të; numërimi është me **vëllime**
  (Vëllimi 1, 2 …), jo me numra.
- **Formula.** Çdo kapitull ka tri shtresa, në këtë radhë: skena (e ndërtuar nga kategori të vërteta pune, me një flamur
  që e thotë), zbërthimi (modeli që e shpjegon dhe kërkimi që e provon, me popullatën, vitin dhe kufijtë) dhe protokolli
  (fusha, pyetje, ritëm, numërim, me pronar dhe kthim informacioni). Një shtresë mund të zërë më shumë se një faqe
  (zbërthimi me dy studime). Testi (`tests/treatise.test.cjs`) kërkon që skena të hapë kapitullin dhe protokolli ta mbyllë.
  Çdo faqe kapitulli mban sipër një shirit me tri shtresat, ku ndriçohet e veta (e kuqe skena, blu zbërthimi, e bardhë
  protokolli).
- **Faqet.** Kopertina, editoriali (me tri shtresat dhe kontratën e leximit), përmbajtja (kapitujt me faqet e tyre në tri
  kolona), kapitujt, mjeti i vëllimit, eseja e mbylljes, metoda, burimet, kopertina e pasme. Vëllimi 1 ka 18 faqe, Vëllimi
  2 ka 30, Vëllimi 3 ka 31, Vëllimi 4 ka 30, Vëllimi 5 ka 32, Vëllimi 6 ka 32, Vëllimi 7 ka 32, Vëllimi 8 ka 31, Vëllimi 9 ka 33, Vëllimi 10 ka 32, Vëllimi 11 ka 32, Vëllimi 12 ka 32, Vëllimi 13 ka 32, Vëllimi 14 ka 32, Vëllimi 15 ka 32, Vëllimi 16 ka 32, Vëllimi 17 ka 32, Vëllimi 18 ka 32, Vëllimi 19 ka 32, Vëllimi 20 ka 32, Vëllimi 21 ka 32, Vëllimi 22 ka 32, Vëllimi 23 ka 32. Të njëjtat faqe printohen (`node scripts/treatise.mjs`) dhe shfaqen të gjalla te lexuesi; vetëm kopertina
  ruhet si fotografi.
- **Shifrat.** Vijnë nga Nr. 40 (gemba: Teresko 2004, fjalori i LEI, Womack 2011, Mann 2005 dhe 2014, Tucker & Singer
  2015, Sexton et al. 2014) dhe Nr. 56 (VSM: Rother & Shook 1999, fjalori i LEI, Martin & Osterling 2014, Martin 2009,
  Vidal-Carreras et al. 2022, Marin-Garcia et al. 2021), të kontrolluara te tekstet e plota siç thuhet te
  `docs/revista/management-review-nr-40.md` dhe `nr-56.md`. Burim i ri: James P. Womack, "Purpose, Process, People",
  kolonë e 12 qershorit 2006 te The Lean Post (lean.org), lexuar e plotë: pyetjet qëllimi, procesi, njerëzit.
- **Çfarë u ndryshua nga PDF-të.** Teksti u shkurtua që të hyjë në faqet A5 të faqes (çdo faqe u kontrollua në tri gjuhët
  që të mos kalojë kutinë e poshtme); kapitujt u rindërtuan që çdo kapitull të ketë të tri shtresat të emërtuara; dy
  grafikët e Vëllimit 1 (Tucker & Singer 19/11; Sexton 49,1/20,9/18,4) dhe katër të Vëllimit 2 (të njëjtët, plus
  Vidal-Carreras 38,12/57,43/75,22 dhe Marin-Garcia 80/60/38/20/19) vizatohen nga `lib/weekly/charts.js` dhe dalin edhe te
  "Shifrat e vëllimit" në faqen e lexuesit. Shembulli i shpikur 18 min / 145 min / 12,4% mbetet si kuti shifrash me
  flamurin "shembull hipotetik", jo si grafik me burim. Kartat "dorëzim i dobët / i veprueshëm" janë te Vëllimi 2 (Kapitulli
  I), jo dy herë. Te Vëllimi 1, "Çfarë mund dhe nuk mund të pohojmë" u bë faqja e metodës; te Vëllimi 2 shënimi kërkimor
  "Çfarë lejohet të thotë prova" hyri para kapitujve. PDF-ja e Vëllimit 2 shkruan "the editor" për autorin; faqja shkruan
  "the author", si kudo tjetër.
- **Lidhjet me faqen.** Esetë: gemba (Vëll. 1, Kap. I), why-the-handover-is-underrated (Vëll. 1, Kap. II),
  mistakes-get-lost-between-departments (Vëll. 1, Kap. III), what-a-night-auditor-learns (Vëll. 2, Kap. I),
  where-part-of-the-order-goes-missing (Vëll. 2, Kap. II), 61-resellers (Vëll. 2, Kap. III). Mjetet: 5 Whys (Vëll. 1),
  Delay Analyzer (Vëll. 2). Te Botimet traktati del pas Management Review, me vëllimin më të ri dhe lidhjen "Të gjitha
  vëllimet"; te rafti i ballinës del vëllimi më i ri; lista e vëllimeve është `/magazine/operational-treatise.html`.

## Tabela e fakteve

Shifrat e dy vëllimeve janë të njëjtat me ato të Nr. 40 dhe Nr. 56; tabelat e plota janë aty. Këtu vetëm ato që
përdoren dhe burimi i ri.

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Womack, "Purpose, Process, People" (12 qershor 2006, The Lean Post): shqyrto qëllimin, pastaj procesin, pastaj njerëzit; "What do your customers want that you are not currently able to supply?"; "processes can only produce what they are designed to produce"; "Does every important process in your company have someone responsible" për ta vlerësuar rrjedhën kundrejt qëllimit | lean.org, The Lean Post | U konfirmua te teksti i plotë (WebFetch, 12 tetor 2026). Tri pyetjet në faqe ndjekin edhe fjalorin e LEI ("Gemba Walk"), si te Nr. 40 |
| Tucker & Singer: 18 muaj, 56 reparte, 138 reparte kontrolli, efekt mesatar negativ, më mirë ku problemet zgjidheshin brenda ~30 ditëve dhe ku një drejtues i lartë mbante përgjegjësi; 19 probleme të gjetura dhe 11 të trajtuara për repart (versioni i punës 2013) | `management-review-nr-40.md` | Si te Nr. 40 |
| Sexton et al.: 44 NICU, 3.294 pyetësorë, 2.073 të kthyer (62,9%), 49,1% të pasigurt, 20,9% pjesëmarrje, 18,4% përgjigje (mesatare të njësive), anketë e 2011 | `management-review-nr-40.md` | Si te Nr. 40; etiketa e grafikut mban 2011 |
| Ohno dhe rrethi (Minoura te Teresko 2004); gemba, genchi genbutsu, ecja në gemba (LEI); Mann: katër pyetjet (2014), "not a box checking exercise" | `management-review-nr-40.md` | Si te Nr. 40 |
| Vidal-Carreras et al.: 300 min pritje, 306 min pa vlerë, mediana e qëndrimit 446 min, VAR 38,12% / 57,43% / 75,22% (gjendjet e ardhshme të parashikuara), laboratori <15 min dhe takimi pas 1 ore, doza 15 min dhe farmacia 3 orë | `management-review-nr-56.md` | Si te Nr. 56 |
| Marin-Garcia et al.: 80 botime (2015–2019), 20 pa hartë, nga 60: 38 me pritje, 20 me gjendje të ardhshme, 19 me rrjedhë informacioni (teksti; figura 21 dhe 18); asnjë rezultat negativ | `management-review-nr-56.md` | Si te Nr. 56; grafiku i Vëllimit 2 i jep të katër shiritat mbi 80 |
| Martin & Osterling: process time, lead time, %C&A; Activity Ratio = PT ÷ LT; shembulli 18 / 145 = 12,4% | `management-review-nr-56.md` (përkufizimet); shembulli është i shpikur | Përkufizimet si te Nr. 56; 18 dhe 145 janë të PDF-së së autorit, të shënuara si hipotetike |
| Rrjeti me 61 rishitës aktivë në Shqipëri | Faqja "Rreth meje" e faqes dhe eseja "61 resellers" | Sfond i autorit, jo mostër; faqja e thotë |

## Çfarë nuk hyri

- "LEI Gemba Walk lexicon" si burim i veçantë për "genchi genbutsu": është e njëjta faqe `lei-gemba-walk`.
- Shook, "How to Go to the Gemba: Go See, Ask Why, Show Respect" (PDF-ja e Vëllimit 2 e rendit): nuk u hap; fjalët e
  Cho-s janë te Nr. 40 përmes parathënies së Shook-ut te Gemba Walks dhe nuk përsëriten këtu.
- Jones & Womack, Seeing the Whole (2011) dhe Shou et al. (2017): janë te Nr. 56; nuk u deshën për argumentin.
- Numrat e spitaleve te Tucker & Singer (19, 20 ose 24 sipas burimit): si te Nr. 40, nuk jepen.

## Çfarë është editoriale

- Të gjitha skenat (03:00 në hotel, nisja e vonuar, porosia e ndjekur, çanta që mungon, premtimi me shumicë, vizita që nuk
  ndryshon asgjë, laku 30-ditor): të ndërtuara, me flamur në faqe.
- Protokollet: katër pyetjet e vëzhgimit, dorëzimi me katër fusha, numërimi i ndjekjes deri në fund me ritmin 0/3/10/30,
  karta e ecjes në gemba, dorëzimi me pesë fusha, katër pyetjet te pika e ngarkimit (shënimet nën pyetjet e Mann-it),
  dorëzimi i premtimit me gjashtë fusha, pronësia para duartrokitjes, hartë/mat/projekto/provo, tridhjetë ditë pa ritual,
  karta e rrjedhës dhe e mbylljes. Të gjitha propozime të redaksisë, me burimet e tyre në shënimin e faqes.
- Zinxhiri vëzhgo → verifiko → cakto → vepro → trego: hipotezë editoriale, jo vlerësim i botuar.
- Leximet te "Leximi ynë".

## Vëllimi 3: Ndërhyrja njerëzore, kur automatizimi gabon (21 tetor 2026)

Burimi është PDF-ja e autorit "Stiven Catalyst, Operational Treatise, Volume 3, EN" (30 faqe, anglisht), e rishkruar
për faqen në tri gjuhët me të njëjtin sistem si dy vëllimet e para (`lib/treatise/volumes/03.js`). Blloku: Operacioni.

### Vendimet

- **Faqet.** 31 faqe në faqe (PDF-ja e autorit ka 30): kopertina, editoriali, përmbajtja, shënimi kërkimor, gjashtë
  kapituj (I–III me tri faqe, IV–VI me katër), karta, eseja e mbylljes, metoda, burimet, kopertina e pasme. Faqja e
  shtuar është "Dy numra, një dizajn" (Kap. III): shembulli me 100 raste ndahet në dy faqe, që të dalin dy grafikë
  (testi kërkon të paktën dy për vëllim) dhe formula e PPV-së të mos ngjeshet mes tyre.
- **Grafikët.** Të dy janë nga shembulli i shpikur me 100 raste (5 përjashtime të vërteta, 19 alarme, 4 të sakta,
  15 të rreme): kolonat 5/19/4/15 dhe shiritat 21,1% / 80% / 78,9%, me flamurin "shembull hipotetik" dhe pa burim.
  Shifrat e studimeve (13.821 / 74; 35 / 2015–25) dalin si kuti shifrash me burimin e tyre, jo si grafik: 74 nga
  13.821 nuk vizatohet dot në mënyrë të dobishme.
- **Skena e Kapitullit V** (turni i trajnimit pa sistem) është përvojë e dokumentuar e autorit, jo skenë e shpikur; flamuri
  i saj e thotë ("Përvojë e dokumentuar, me hollësi të kufizuara për sigurinë operacionale") dhe teksti thotë shprehimisht
  çfarë nuk mbështet prova (të dhëna të dëmtuara, faturime, pasoja për mysafirët, rikuperim). Front Desk Control
  përmendet si projekt i faqes.
- **Lidhjet me faqen.** Esetë: the-report-a-machine-wrote (Kap. I), the-system-is-faster-than-you (Kap. II),
  when-the-dashboard-turns-red-before-you (Kap. III), the-tour-the-driver-does-not-understand (Kap. IV),
  the-night-the-system-went-down (Kap. V), the-scanner-is-a-witness (Kap. VI). Mjeti: Shift Handover (karta e
  ndërhyrjes ka të njëjtat fusha: çfarë u raportua, çfarë u verifikua, kush vendos, veprimi, kthimi i informacionit).
- **Çfarë u ndryshua nga PDF-ja.** "The editor" u bë "the author", si kudo në faqe; disa paragrafë të protokolleve u
  shkurtuan që të hyjnë në faqet A5 në gjermanisht (faqet 14, 18 dhe 26 në DE janë me fit-3); përplasjet e tekstit me
  fundin e faqes që kishte PDF-ja e autorit (faqet 3, 16, 19) nuk ekzistojnë në printimin e faqes, sepse çdo faqe matet
  (`node scripts/page-fit.mjs`). Mesazhi mbyllës mbetet i njëjti: "The system can recommend the decision. It cannot
  inherit the responsibility."

### Tabela e fakteve

Të shtatë burimet u kontrolluan te DOI-ja e tyre (të gjitha hapen, 21 tetor 2026); dy numrat e rishikimeve u lexuan
në abstraktet.

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Bainbridge, "Ironies of Automation", Automatica 19(6), 1983: automatizimi mund t'i zgjerojë vështirësitë që i mbeten operatorit, sidomos në gjendje të panormalme | `bainbridge-1983`, DOI 10.1016/0005-1098(83)90046-8 | Punim konceptual, jo eksperiment; faqja e thotë |
| Endsley & Kiris, Human Factors 37(2), 1995: pamje më e ulët e situatës nën automatizim, vendime më të ngadalta pas dështimit të sistemit ekspert, niveli i kontrollit e zbut efektin | `endsley-kiris-1995`, DOI 10.1518/001872095779064555 | Eksperiment navigimi në laborator; nuk jepen shifra të tij |
| Parasuraman & Riley, Human Factors 39(2), 1997: përdorim, keqpërdorim, braktisje, abuzim; alarmet e rreme nxisin braktisjen | `parasuraman-riley-1997`, DOI 10.1518/001872097778543886 | Kornizë interpretuese |
| Parasuraman, Sheridan & Wickens, IEEE SMC-A 30(3), 2000: katër klasat (marrja, analiza, zgjedhja, zbatimi) | `parasuraman-sheridan-wickens-2000`, DOI 10.1109/3468.844354 | Model |
| Lee & See, Human Factors 46(1), 2004: besimi te automatizimi, mbështetja e përshtatshme | `lee-see-2004`, DOI 10.1518/hfes.46.1.50_30392 | Kornizë interpretuese |
| Goddard, Roudsari & Wyatt, JAMIA 19(1), 2012: "Of 13 821 retrieved papers, 74 met the inclusion criteria"; ndërmjetësues besimi dhe vetëbesimi, përvoja në detyrë, ngarkesa, kompleksiteti, koha; zbutës trajnimi, llogaridhënia, dizajni | `goddard-2012`, DOI 10.1136/amiajnl-2011-000089 | U konfirmua te abstrakti (Europe PMC, 21 tetor 2026); në internet 16 qershor 2011, numri i revistës 2012 |
| Romeo & Conti, AI & Society, në internet 2025 (vëllimi 41, 2026): 35 studime të recensuara, janar 2015 – prill 2025, PRISMA 2020; shpjegimet vetëm nuk e heqin anshmërinë | `romeo-conti-2025`, DOI 10.1007/s00146-025-02422-7 | U konfirmua te abstrakti (regjistri IRIS i Universitetit të Katanias); vëllimi 41 sipas PDF-së së autorit, i pakonfirmuar te Springer |
| Shembulli 100 / 5 / 19 / 4 / 15; PPV 4 ÷ 19 = 21,1%; ndjeshmëria 4 ÷ 5 = 80% | i shpikur | Llogaria u kontrollua; flamur hipotetik në faqe |

### Çfarë është editoriale

- Skenat e kapitujve I, II, III, IV dhe VI: të ndërtuara, me flamur. Kapitulli V: përvojë e dokumentuar, e kufizuar.
- Regjistruar / verifikuar / zgjidhur; vëzhgim / interpretim / vendim; vëre / kupto / parashiko; shpjegim / verifikim /
  autoritet / rikuperim; cikli sinjalizo → verifiko → autorizo → vepro → mëso; katër matjet e pilotit; karta e
  ndërhyrjes: të gjitha propozime të redaksisë, me burimet në shënimin e faqes.

## Vëllimi 4: Kur përmirësimi zbehet, pse zhduken standardet e mira (21 tetor 2026)

Burimi është PDF-ja e autorit "Stiven Catalyst, Operational Treatise, Volume 4, EN" (30 faqe, anglisht), e rishkruar
për faqen në tri gjuhët (`lib/treatise/volumes/04.js`). Blloku: Operacioni. 30 faqe, si PDF-ja: kopertina, editoriali,
përmbajtja, shënimi kërkimor, gjashtë kapituj (I–III me tri faqe, IV–VI me katër), karta, eseja e mbylljes, metoda,
burimet, kopertina e pasme.

### Vendimet

- **Grafikët.** Dy, të dy me burim: Tucker & Edmondson 93% / 7% (përgjigjet e rendit të parë dhe të dytë, të
  konfirmuara te teksti i plotë i CMR për Nr. 15, `docs/revista/management-review-nr-15.md`) te Kap. IV, dhe Doyle et
  al. 6 / 6 / 7 nga 19 ekipe (të angazhuara, pjesërisht, të paangazhuara, nga abstrakti) te Kap. V. PDF-ja e autorit nuk
  i kishte këto grafikë; i kishte dhjetë faktorët e NHS-së si tabelë (mbeten si rreshta) dhe 125 / 2012 si kuti shifrash.
- **Burimet.** Spear & Bowen (1999) dhe Tucker & Edmondson (2003) ekzistonin tashmë te `lib/weekly/sources.js`
  (Nr. 15); u shtuan gjashtë: May & Finch 2009, May et al. 2009, Wiltsey Stirman et al. 2012, IHI Sustaining
  Improvement 2016, Doyle et al. 2013, Williams/IHI 2018. Të tetë adresat u hapën (DOI 302 te botuesi, IHI dhe HBR 200).
- **Lidhjet me faqen.** Esetë: when-improvement-fades (Kap. I), a-good-sop-is-not-a-document (Kap. II),
  how-i-built-front-desk-control (Kap. III), solve-it-or-escalate-it (Kap. IV), watch-how-i-do-it-is-not-training
  (Kap. V), why-the-handover-is-underrated (Kap. VI). Mjeti: Sigma & Control Chart (faqja e matjes citon grafikët e
  ecurisë dhe të Shewhart-it).
- **Çfarë u ndryshua nga PDF-ja.** "The editor" u bë "the author"; tekstet e protokolleve dhe disa paragrafë u
  shkurtuan dukshëm që të hyjnë në A5 në gjermanisht (faqet 4, 7, 10, 13, 17, 21, 25 në DE dhe 25 në EN/SQ janë me
  fit-3); frazat "Alex knows" mbetën si shembull i përgjithshëm. Mesazhi mbyllës mbetet i njëjti.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Wiltsey Stirman et al., Implementation Science 7:17, 2012: "Two coders identified 125 studies on sustainability that met eligibility criteria"; shumica retrospektive, rreth gjysma me vetëraportime, jo të gjitha me përkufizim | `wiltsey-stirman-2012`, DOI 10.1186/1748-5908-7-17 | U konfirmua te abstrakti (Europe PMC, 21 tetor 2026) |
| Doyle et al., Implementation Science 8:127, 2013: 19 ekipe, "six engaged, six partially engaged, seven non-engaged"; 12 e gjetën të pranueshëm | `doyle-2013`, DOI 10.1186/1748-5908-8-127 | U konfirmua te abstrakti. Dhjetë faktorët (4 proces, 4 staf, 2 organizatë) janë të modelit të NHS Institute, siç i përshkruan PDF-ja e autorit |
| Tucker & Edmondson, CMR 45(2), 2003: 239 orë, 26 infermiere, nëntë spitale; 93% rendi i parë, 7% rendi i dytë | `tucker-edmondson-2003` | Si te Nr. 15, teksti i plotë i CMR |
| Spear & Bowen, HBR shtator–tetor 1999: katër rregullat | `spear-bowen-1999` | Si te Nr. 15 |
| May et al. 2009 (Implementation Science 4:29) dhe May & Finch 2009 (Sociology 43(3), 535–554): NPT, katër ndërtimet | `may-2009`, `may-finch-2009` | U konfirmuan te abstrakti dhe te DOI |
| IHI, Sustaining Improvement (Scoville, Little, Rakover, Luther, Mate, 2016); Williams, Shewhart chart (IHI, 2018) | `ihi-sustaining-2016`, `ihi-williams-2018` | Faqet u hapën (200) |
| Ritmi 30/60/90 ditë; katër raportet e matjes; karta | editoriale | Të shënuara si propozime, jo si rezultate |

## Vëllimi 5: Kurthi i kapacitetit, pse operacionet e zëna prishen para se të duken plot (22 tetor 2026)

Burimi është PDF-ja e autorit "Stiven Catalyst, Operational Treatise, Volume 5, EN" (30 faqe, anglisht), e rishkruar
për faqen në tri gjuhët (`lib/treatise/volumes/05.js`). Blloku: Operacioni. 32 faqe në faqe (PDF-ja ka 30).

### Vendimet

- **Dy faqe më shumë se PDF-ja.** Kapitulli III i PDF-së (skena, Kingman, kurba, Whitt) nuk ka protokoll; testi kërkon
  që çdo kapitull të mbyllet me një. U shtua "Lexo kurbën, pastaj provo bashkimin", me hapat që PDF-ja i mban në
  paragrafin e fundit të faqes së Whitt-it. U shtua edhe faqja e metodës (PDF-ja e mban metodën te faqja e burimeve),
  si te vëllimet e tjera.
- **Grafikët.** Tre, të gjithë hipotetikë me flamur: dy profilet e mbërritjes 10 / 24 (Kap. I), pritja M/M/1 11,7 / 20 /
  45 / 95 min (Kap. III) dhe zinxhiri 75 / 70 / 55 / 90 (Kap. IV). Tabelat e PDF-së (Little 24 × 0,5, gjendjet A–D,
  pranimi pa ripunim 100/94 dhe 110/97) janë rreshta.
- **Aritmetika u rikontrollua.** ρ/(1−ρ): 2,33 / 4 / 9 / 19; × 5 min: 11,7 / 20 / 45 / 95; 95/20 = 4,75. 24 × 0,5 = 12,
  24 × 0,75 = 18. min(75, 70, 55) = 55; C: min(90, 70, 72) = 70; D: min(90, 52, 72) = 52. 94/100 = 94%, 97/110 = 88,2%.
  (12 − 10) × 2 = 4. Të gjitha të sakta.
- **Burimet.** Little 1961 dhe 2011 ekzistonin (Nr. 59, `littlelaw-little-1961`, `littlelaw-little-2011`); u shtuan
  shtatë: Kingman 1961 dhe 1962, Whitt 1992 dhe 1993, Eick, Massey & Whitt 1993, Factory Physics bot. 3 (Waveland,
  2011; faqja ekzistuese `littlelaw-hopp-spearman-2000` është botimi i dytë, "përmes") dhe modelet e NHS England.
  Të nëntë adresat u kontrolluan: DOI-të kthejnë 302 te botuesi, factoryphysics.com 200, faqja e NHS England 202 (pas
  një kontrolli WAF; nuk tregon datë, prandaj viti i burimit është viti i konsultimit, 2026).
- **Një korrigjim titulli.** PDF-ja e autorit e quan punimin e Whitt-it të 1992-shit "Understanding Multi-Server
  Service Systems"; titulli i vërtetë është "Understanding the Efficiency of Multi-Server Service Systems"
  (Management Science 38(5), 708–723). Faqja mban titullin e saktë.
- **Lidhjet me faqen.** Esetë: high-volume-days (Kap. I), the-angry-guest-at-2am (Kap. II), 80-vehicles-you-cannot-see
  (Kap. III), mistakes-get-lost-between-departments (Kap. IV), how-we-worked-with-damage (Kap. V),
  ten-minutes-before-the-shift (Kap. VI). Mjeti: Last-Mile CX Control Tower.
- **Çfarë u ndryshua nga PDF-ja.** "The editor" u bë "the author"; tekstet u shkurtuan që të hyjnë në A5 (faqet 26
  dhe 27 janë me fit-3 në të tri gjuhët).

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| L = λ × W; 24 × 0,5 = 12 | Little, Operations Research 9(3), 1961; 59(3), 2011 | Si te Nr. 59; shembulli hipotetik |
| Wq ≈ [(ca² + cs²)/2] × [ρ/(1−ρ)] × te (forma VUT); M/M/1: 11,7 / 20 / 45 / 95 min; 4,75× | Kingman 1961, 1962; Factory Physics | Përafrimi i Kingman-it te DOI-ja; llogaria M/M/1 e rikontrolluar |
| Bashkimi i shërbyesve rrit efikasitetin, luhatshmëria ul shfrytëzimin e pajtueshëm me një standard shërbimi | Whitt, Management Science 38(5), 1992 | DOI hapet; pohimi përputhet me abstraktin e njohur |
| Përafrime për GI/G/m | Whitt, Production and Operations Management 2(2), 1993 | DOI hapet |
| Numri i burimeve të zëna varet nga shpërndarja e kohës së shërbimit dhe historia e mbërritjeve (Mt/G/∞) | Eick, Massey & Whitt, Operations Research 41(4), 731–742, 1993 | DOI hapet |
| Kapaciteti i kërkuar kundrejt të disponueshmit; modele të përditësueshme | NHS England, Demand and capacity models | Faqja ekziston (202, WAF); e padatuar |
| Zinxhiri 75/70/55, 100/94 dhe 110/97, (12 − 10) × 2 = 4 | të shpikura | Flamur "sintetik" në faqe |

## Vëllimi 6: Kurthi i KPI-ve, kur numrat përmirësohen, por puna keqësohet (22 tetor 2026)

Burimi është PDF-ja e autorit "Stiven Catalyst, Operational Treatise, Volume 6, EN" (30 faqe, anglisht), e rishkruar
për faqen në tri gjuhët (`lib/treatise/volumes/06.js`). Blloku: Operacioni. 32 faqe në faqe (PDF-ja ka 30).

### Vendimet

- **Dy faqe më shumë se PDF-ja.** Kapitulli II i PDF-së (skena, Goodhart, Holmström & Milgrom, Bevan & Hood) nuk ka
  protokoll; u shtua "Mbaje objektivin pa e gllabëruar matjen" me pesë mbrojtje, nga paragrafi i fundit i faqes së
  kërkimit. U shtua edhe faqja e metodës, si te vëllimet e tjera.
- **Grafikët.** Tre, hipotetikë me flamur: të vonuarat / të paplotat 80 / 60 / 10 / 30 për 1.000 (Kap. III, si te
  PDF-ja), objektivi / p₀ / dita / UCL 1,0 / 1,5 / 2,3 / 2,65% (Kap. IV) dhe çiftet A→B 90→100, 40→80, 85,5→83,3
  (Kap. V, grafik "pairs").
- **Një korrigjim llogarie.** PDF-ja thotë te faqja 18 se kufiri i poshtëm i p-grafikut "clips to 0%". Me p₀ = 0,015 dhe
  n = 1.000, 3√[p₀(1−p₀)/n] = 3√(0,000014775) ≈ 0,01153; UCL ≈ 0,02653 (2,65%, si te PDF-ja), por LCL = 0,015 − 0,0115
  ≈ 0,0035, pra 0,35%, pozitiv, nuk pritet në zero. Faqja jep 0,35% dhe e shënon korrigjimin te metoda.
- **Një korrigjim citimi.** PDF-ja e citon seksionin 6.3.2 të e-Handbook-ut të NIST si "Control Limits vs.
  Specification Limits"; seksioni 6.3.2 është "What are Variables Control Charts?". Dallimi kufij kontrolli / kufij
  specifikimi është te 6.3.1. Faqja citon vetëm 6.3.1 dhe 6.3.3.2 (p-grafikët).
- **Aritmetika tjetër u rikontrollua.** 80/1.000 = 8%, 60 = 6%, 10 = 1%, 30 = 3%; 90/100, 20/20, 4/10, 80/100; 94/110 =
  85,45%, 100/120 = 83,33% (paradoksi i Simpson-it, i saktë); 23/1.000 = 2,3% < 2,65%.
- **Burimet.** Pesë ekzistonin (`kaplan-norton-1992`, `goodhart-1975` përmes Bevan & Hood, `strathern-1997`,
  `gl-campbell-1979`, `gl-bevan-hood-2006`); u shtuan pesë: Holmström & Milgrom 1991, van Thiel & Leeuw 2002, IHI
  Establishing Measures, NIST 6.3.1 dhe 6.3.3.2 (faqet e NIST dhe të IHI-së pa datë, viti i konsultimit, si te
  `nist-ehandbook-arl`). Të dhjetë adresat e PDF-së hapen (DOI 302 te botuesi, NIST/IHI/DAMTP 200, PubMed 203).
  Shënimi i DAMTP Cambridge për Goodhart (faqja e Michael McIntyre) nuk u shtua si burim: faqja e ka Goodhart-in
  përmes Bevan & Hood dhe Strathern-in drejtpërdrejt.
- **Lidhjet me faqen.** Esetë: the-report-a-machine-wrote (Kap. I), kpis-the-team-trusts (Kap. II),
  where-part-of-the-order-goes-missing (Kap. III), a-bad-day-or-a-problem (Kap. IV), kpis-do-not-improve-in-excel
  (Kap. V), talking-to-someone-who-made-a-mistake (Kap. VI). Mjeti: KPI Diagnostic.
- **Çfarë u ndryshua nga PDF-ja.** "The editor" u bë "the author"; tekstet u shkurtuan që të hyjnë në A5.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Goodhart: rregullsia e përdorur për kontroll pushon së silluri si më parë; parafraza "matje → objektiv" është e Strathern-it | `goodhart-1975` (përmes Bevan & Hood), `strathern-1997` | Si te Nr. 1 dhe Nr. 3 |
| Campbell 1979: treguesit mund të mos zbulojnë nëse ndërhyrja e shkaktoi përmirësimin | `gl-campbell-1979`, DOI 10.1016/0149-7189(79)90048-X | Si te Nr. 3 |
| Holmström & Milgrom 1991: stimujt e fortë mbi detyrat e matshme largojnë mundimin nga të tjerat | `holmstrom-milgrom-1991`, DOI 10.1093/jleo/7.special_issue.24 | DOI hapet; pohimi përputhet me punimin |
| Kaplan & Norton 1992: Balanced Scorecard | `kaplan-norton-1992` | Si te Nr. 1 |
| Bevan & Hood 2006: objektiva dhe manipulim në NHS-në angleze | `gl-bevan-hood-2006` | Si te Nr. 3 |
| van Thiel & Leeuw 2002: paradoksi i performancës | `van-thiel-leeuw-2002`, DOI 10.1080/15309576.2002.11643661 | DOI hapet |
| IHI: matje rezultati, procesi, balancimi | `ihi-establishing-measures` | Faqja hapet (200) |
| NIST 6.3.1 (grafikët e kontrollit), 6.3.3.2 (p-grafikët); UCL = p₀ + 3√[p₀(1−p₀)/n] | `nist-control-charts`, `nist-p-chart` | Faqet hapen (200); formula si te 6.3.3.2 |
| 80/60/10/30; p-grafiku 1,5% / 2,65% / 0,35% / 2,3%; 90→100, 40→80, 85,5→83,3 | të shpikura | Flamur "sintetik"; llogaritë të rikontrolluara |

## Vëllimi 7: Kostoja e heshtjes, pse ekipet e vijës së parë pushojnë së foluri (23 tetor 2026)

Burimi është PDF-ja e autorit "Stiven Catalyst, Operational Treatise, Volume 7, EN" (30 faqe, anglisht), e rishkruar
për faqen në tri gjuhët (`lib/treatise/volumes/07.js`). Blloku: Operacioni. 32 faqe në faqe (PDF-ja ka 30).

### Vendimet

- **Dy faqe më shumë se PDF-ja.** Të gjashtë kapitujt e PDF-së kanë skenë, shpjegim dhe protokoll, prandaj struktura
  e kapitujve është e njëjtë. U shtua një faqe modeli te Kapitulli I ("Ku humbet dija rrugës për lart"), grafik
  hipotetik me 20 → 14 → 9 → 6 → 5 → 3, që e vizaton zinxhirin pesëfazësh të Morrison & Milliken-it të cilin PDF-ja
  vetëm e përshkruan (faqja e vet ka vetëm hinkën e Kapitullit V); dhe faqja e metodës, si te vëllimet e tjera.
- **Grafikët.** Dy, hipotetikë me flamur: zinxhiri i sipërm 20/14/9/6/5/3 (Kap. I, i ri) dhe hinka e PDF-së
  12/9/7/5/3/2 (Kap. V, "Raised / Acknowledged / Assigned / Action started / Told back / Verified closed"). Numrat e
  studimeve (51, 40, 89, 9) janë blloqe `stat`/`stats` me burim, jo grafikë.
- **Rrjedha pesëfazëshe** (Vër re, Vlerëso, Fol, Merr, Vepro) e Kapitullit I dhe kuadri pesëhapësh (Fto, Mbro,
  Verifiko, Vendos, Kthe) i Kapitullit VI mbeten si te PDF-ja, si `chain` dhe `rows`.
- **Një mospërputhje citimi.** PDF-ja (faqja 5) e citon ilustrimin si "informed by Tucker & Edmondson (2003) and
  Tucker (2004)", por Tucker (2004) nuk është në listën e dhjetë burimeve të PDF-së. Faqja citon vetëm Tucker &
  Edmondson (2003) dhe e shënon te metoda.
- **Faktet e studimeve u rikontrolluan** kundrejt Crossref dhe abstrakteve: Edmondson 1999, 51 ekipe në një kompani
  prodhimi; Milliken, Morrison & Hewlin 2003, 40 intervista; Tucker & Edmondson 2003, infermierë në 9 spitale; Nembhard &
  Edmondson 2006, 23 NICU (shifra 1.440 e të anketuarve qarkullon vetëm në burime dytësore, nuk u përdor); Detert &
  Burris 2007, 3.149 punonjës dhe 223 menaxherë në një zinxhir restorantesh, hapja menaxheriale më e qëndrueshme se
  drejtimi transformues, siguria psikologjike ndërmjetëson; Detert & Treviño 2010, 89 intervista në një kompani
  teknologjike shumëkombëshe (njësi prodhimi dhe R&D); Liang, Farh & Farh 2012, 239 punonjës, dy valë, siguria
  psikologjike parashikon zërin ndalues; Frazier et al. 2017, 136 mostra, mbi 22.000 individë, afro 5.000 grupe
  (online 2016, vëll. 70 i 2017). Asnjë gabim faktik në PDF.
- **Burimet.** Katër ekzistonin (`edmondson-1999`, `boss-milliken-2003` që është Milliken, Morrison & Hewlin 2003,
  `tucker-edmondson-2003`, `frazier-2017`); u shtuan gjashtë: Morrison & Milliken 2000, Nembhard & Edmondson 2006,
  Detert & Burris 2007, Detert & Treviño 2010, Liang, Farh & Farh 2012, Morrison 2014. Të dhjetë DOI-të e PDF-së
  zgjidhen në Crossref me të njëjtët autorë, revista dhe vite.
- **Lidhjet me faqen.** Esetë: gemba (Kap. I), teams-with-many-languages (Kap. II),
  leading-people-without-losing-the-person (Kap. III), why-the-handover-is-underrated (Kap. IV),
  solve-it-or-escalate-it (Kap. V), the-operations-manager-i-want-to-be (Kap. VI). Mjeti: Shift Handover (Karta e
  sinjalit ndan strukturën "e vëzhguar / e raportuar / përgjegjësi / e kthyer si përgjigje").
- **Çfarë u ndryshua nga PDF-ja.** Vija kohore e provës (2 javë / 1 muaj) e Kapitullit VI u fut në paragraf, se
  protokolli me gjashtë hapa plus vijën kohore nuk hynte në A5; tekstet u shkurtuan që të hyjnë në A5 (DE del ~15% më
  e gjatë). "The editor" u bë "the author".

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Siguria psikologjike: bindje e përbashkët se ekipi është i sigurt për rreziqe ndërpersonale; 51 ekipe, një kompani prodhimi | `edmondson-1999`, DOI 10.2307/2666999 | Si te Nr. 1 |
| Heshtja organizative si fenomen kolektiv; kuadër konceptual | `morrison-milliken-2000`, DOI 10.2307/259200 | DOI hapet, AMR 25(4) |
| 40 punonjës të intervistuar; frika nga etiketat negative dhe marrëdhëniet e dëmtuara | `boss-milliken-2003`, DOI 10.1111/1467-6486.00387 | Ekzistonte |
| Infermierë në 9 spitale; rimëkëmbja nuk sjell vetvetiu të mësuar | `tucker-edmondson-2003` | Ekzistonte |
| 23 NICU; gjithëpërfshirja e drejtuesit, statusi profesional, siguria psikologjike | `nembhard-edmondson-2006`, DOI 10.1002/job.413 | DOI hapet, JOB 27(7) |
| 3.149 punonjës, 223 menaxherë; hapja menaxheriale, siguria ndërmjetësuese | `detert-burris-2007`, DOI 10.5465/amj.2007.26279183 | DOI hapet, AMJ 50(4); abstrakti përputhet |
| 89 intervista; mbikëqyrësit dhe drejtuesit disa nivele më lart | `detert-trevino-2010`, DOI 10.1287/orsc.1080.0405 | DOI hapet, Org. Sci. 21(1); abstrakti përputhet |
| 239 punonjës, dy valë; zëri promovues dhe ndalues | `liang-farh-farh-2012`, DOI 10.5465/amj.2010.0176 | DOI hapet, AMJ 55(1); abstrakti përputhet |
| Rishikimi i zërit dhe heshtjes; kotësia si rrezik më vete | `morrison-2014`, DOI 10.1146/annurev-orgpsych-031413-091328 | DOI hapet, ARIOP 1 |
| 136 mostra, >22.000 individë, ~5.000 grupe | `frazier-2017` | Ekzistonte; abstrakti përputhet |
| 20/14/9/6/5/3 dhe 12/9/7/5/3/2 | të shpikura | Flamur "sintetik" në faqe dhe te metoda |

## Vëllimi 8: Iluzioni i trajnimit, pse të shohësh punën nuk do të thotë të jesh gati ta bësh (23 tetor 2026)

Burimi është PDF-ja e autorit "Stiven Catalyst, Operational Treatise, Volume 8, EN" (30 faqe, anglisht), e rishkruar
për faqen në tri gjuhët (`lib/treatise/volumes/08.js`). Blloku: Operacioni. 31 faqe në faqe (PDF-ja ka 30).

### Vendimet

- **Një faqe më shumë se PDF-ja.** Të gjashtë kapitujt kanë skenë, shpjegim dhe protokoll si te PDF-ja; u shtua vetëm
  faqja e metodës, si te vëllimet e tjera. Shënimi kërkimor, mjeti, eseja e mbylljes dhe burimet mbeten faqe të veta.
- **Grafikët.** Dy, me të dhëna të botuara dhe me burim (jo hipotetikë): efektet e Keith & Frese 2008, d = 0,44 /
  0,56 / 0,80 (Kap. IV, shkallë deri në 0,80) dhe efektet e Arthur et al. 2003, d = 0,60 / 0,63 / 0,62 / 0,62 me k =
  15 / 234 / 122 / 26 (Kap. V, shkallë deri në 0,63), siç i vizaton PDF-ja. Të dyja faqet thonë se vlerat janë vlerësime
  të bashkuara nga nëngrupe të ndryshme, jo norma gatishmërie.
- **Faktet e studimeve u rikontrolluan** kundrejt Crossref dhe abstrakteve: Taylor, Russ-Eft & Chan 2005, 117 studime,
  gjashtë lloje rezultatesh, efektet më të mëdha te të mësuarit, më të vogla te sjellja dhe rezultatet, pikat e të
  mësuarit si rregulla dhe skenarët e të trajnuarve lidhen me transferim më të mirë; Keith & Frese 2008, 24 studime, N
  = 2.183, d = 0,44, transferimi pas trajnimit 0,56, adaptiv 0,80; Arthur et al. 2003, katër d dhe k-të siç më lart;
  Blume et al. 2010, 89 studime; Baldwin & Ford 1988, përgjithësim dhe ruajtje. Asnjë gabim faktik në PDF. Vitet:
  Blume 2010 (online 2009, vëll. 36(4) 2010) dhe Sitzmann & Weinhardt 2018 (online 2015, vëll. 44(2) 2018), si te
  PDF-ja.
- **Burimet.** Asnjëri nuk ekzistonte; u shtuan të dhjetë: Baldwin & Ford 1988, Arthur et al. 2003, Taylor et al.
  2005, Burke & Hutchins 2007, Keith & Frese 2008, Aguinis & Kraiger 2009, Blume et al. 2010, Grossman & Salas 2011,
  Salas et al. 2012, Sitzmann & Weinhardt 2018. Të dhjetë DOI-të zgjidhen në Crossref me të njëjtët autorë, revista,
  vëllime dhe faqe.
- **Konteksti i dokumentuar.** Skena e Kapitullit II (nata e trajnimit e kufizuar nga një përditësim sistemi) është e
  vetmja me kontekst të vërtetë; eseja the-night-the-system-went-down e tregon atë natë dhe lidhet aty. Front Desk
  Control përmendet si referencë e autorit, pa efekt të matur.
- **Lidhjet me faqen.** Esetë: watch-how-i-do-it-is-not-training (Kap. I), the-night-the-system-went-down (Kap. II),
  how-i-built-front-desk-control (Kap. III), high-volume-days (Kap. IV), when-a-new-system-arrives (Kap. V),
  a-good-sop-is-not-a-document (Kap. VI). Mjeti: 5 Whys Worksheet, për hapin "rishiko personin dhe sistemin".
- **Çfarë u ndryshua nga PDF-ja.** Tekstet e protokolleve V dhe VI u shkurtuan që të hyjnë në A5; "the editors" u
  bë "editorial". Asgjë tjetër.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Transferimi = përgjithësim + ruajtje; karakteristikat e të trajnuarit, projektimi, mjedisi | `baldwin-ford-1988`, DOI 10.1111/j.1744-6570.1988.tb00632.x | DOI hapet, PP 41(1) |
| d = 0,60 (k = 15), 0,63 (k = 234), 0,62 (k = 122), 0,62 (k = 26) | `arthur-2003`, DOI 10.1037/0021-9010.88.2.234 | Abstrakti përputhet |
| 117 studime; efektet më të mëdha te të mësuarit, pastaj sjellja, pastaj rezultatet | `taylor-russ-eft-chan-2005`, DOI 10.1037/0021-9010.90.4.692 | Abstrakti përputhet |
| Rishikim integrues i transferimit | `burke-hutchins-2007`, DOI 10.1177/1534484307303035 | DOI hapet, HRDR 6(3) |
| 24 studime, N = 2.183, d = 0,44 / 0,56 / 0,80 | `keith-frese-2008`, DOI 10.1037/0021-9010.93.1.59 | Abstrakti përputhet |
| Dobitë e trajnimit për individë, ekipe, organizata, shoqëri | `aguinis-kraiger-2009`, DOI 10.1146/annurev.psych.60.110707.163505 | DOI hapet, ARP 60 |
| 89 studime empirike; motivimi dhe mjedisi mbështetës | `blume-2010`, DOI 10.1177/0149206309352880 | DOI hapet, JOM 36(4) |
| Mbështetja, mundësia për të performuar, ndjekja | `grossman-salas-2011`, DOI 10.1111/j.1468-2419.2011.00373.x | DOI hapet, IJTD 15(2) |
| Para / gjatë / pas programit | `salas-2012`, DOI 10.1177/1529100612436661 | DOI hapet, PSPI 13(2) |
| Angazhimi në trajnim në shumë nivele dhe në kohë | `sitzmann-weinhardt-2018`, DOI 10.1177/0149206315574596 | DOI hapet, JOM 44(2) |
| "Dhjetë vëzhgime" te piloti | editoriale | Thuhet shprehimisht ilustrim, jo madhësi mostre |

## Vëllimi 9: Hendeku i rikuperimit, pse ndreqja e dështimit nuk është rikthim i besimit (23 tetor 2026)

Burimi është PDF-ja e autorit "Stiven Catalyst, Operational Treatise, Volume 9, EN" (30 faqe, anglisht), e rishkruar
për faqen në tri gjuhët (`lib/treatise/volumes/09.js`). Blloku: Operacioni. 33 faqe në faqe (PDF-ja ka 30).

### Vendimet

- **Tri faqe më shumë se PDF-ja.** Të gjashtë kapitujt kanë skenë, shpjegim dhe protokoll si te PDF-ja. PDF-ja nuk ka
  asnjë grafik numerik (vetëm numra studimesh dhe lista cilësore), kurse sistemi kërkon dy grafikë; u shtuan dy faqe
  modeli, hipotetike me flamur, që vizatojnë dy ide që PDF-ja i përshkruan me fjalë: "Dy orë në një rast të shpikur"
  (Kap. I: ndreqja teknike 2 h, rasti i brendshëm i mbyllur 3 h, klienti i përditësuar 14 h, marrja e konfirmuar 26
  h, zgjidhja e verifikuar 38 h) dhe "Dyzet raste të shënuara të mbyllura" (Kap. III: 40 / 36 / 28 / 19 / 14 / 6).
  Edhe faqja e metodës, si te vëllimet e tjera.
- **Katër rezultatet e de Matos** (kënaqësia pozitive; riblerja, fjala gojore, imazhi pa efekt domethënës) mbeten
  rreshta cilësorë, jo grafik: PDF-ja nuk jep madhësi efekti dhe nuk duhen shpikur.
- **Faktet e studimeve u rikontrolluan** kundrejt Crossref, abstrakteve dhe tekstit të plotë: Orsingher et al. 2010,
  60 studime, shpërndarëse > ndërvepruese > procedurale, kënaqësia me trajtimin nuk ndërmjetëson për kënaqësinë e
  përgjithshme dhe qëllimin e kthimit; de Matos et al. 2007 siç më lart; Maxham & Netemeyer 2002, dy studime në
  terren (bankë me 116 degë, tri pyetësorë; ndërtues shtëpish), kënaqësia me rikuperimin parashikon më fort fjalën
  gojore, kënaqësia e përgjithshme parashikon më fort qëllimin e blerjes (teksti i plotë i shkarkuar); Das et al.
  2026, 147 studime, 82.901 pjesëmarrës, 24 vende, JBR 202, 115752; Bitner et al. 1990, 700 incidente kritike;
  Van Vaerenbergh et al. 2014, kontrollueshmëria → emocione negative më të forta, qëndrueshmëria → kënaqësia e
  transaksionit dhe e përgjithshme; Homburg & Fürst 2005, mekanike / organike, plotësuese, dallime B2B/B2C dhe
  shërbime/prodhim. Asnjë gabim faktik në PDF.
- **Burimet.** Asnjëri nuk ekzistonte; u shtuan të dhjetë. Nëntë DOI zgjidhen në Crossref me të njëjtët autorë,
  revista, vëllime dhe faqe; Hart, Heskett & Sasser 1990 (HBR) nuk ka DOI dhe citohet me faqen e HBR-së, si te
  PDF-ja. Vitet sipas vëllimit të shtypur: Orsingher 2010 (online 2009), Gelbrich & Roschk 2011 (online 2010), Das
  2026 (online 2025). Emrat e autorëve të Das et al. sipas Crossref (Jinal Sameer Shah, jo "Shah" i panjohur).
- **Lidhjet me faqen.** Esetë: the-angry-guest-at-2am (Kap. I), 61-resellers (Kap. II), the-scanner-is-a-witness
  (Kap. III), a-bad-day-or-a-problem (Kap. IV), how-we-worked-with-damage (Kap. V),
  mistakes-get-lost-between-departments (Kap. VI). Mjeti: Last-Mile CX Control Tower.
- **Çfarë u ndryshua nga PDF-ja.** Protokollet e Kapitujve I, V dhe VI dhe faqet e modelit u shkurtuan që të hyjnë në
  A5 (DE); "the editors" u bë "editorial". Asgjë tjetër.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Argument menaxherial për rikuperimin; HBR 68(4), 148–156 | `hart-heskett-sasser-1990` | Faqja e HBR-së; pa DOI |
| 700 incidente kritike nga linja ajrore, hotele, restorante | `bitner-booms-tetreault-1990`, DOI 10.1177/002224299005400105 | Abstrakti përputhet |
| Rezultati, procedura, trajtimi ndërpersonal; pa renditje universale | `tax-brown-chandrashekaran-1998`, DOI 10.1177/002224299806200205 | DOI hapet, JM 62(2) |
| Dy studime në terren; kënaqësia me rikuperimin → fjala gojore, kënaqësia e përgjithshme → blerja | `maxham-netemeyer-2002`, DOI 10.1016/S0022-4359(02)00100-8 | Abstrakti dhe teksti i plotë përputhen |
| Mekanike / organike, kryesisht plotësuese; dallime B2B/B2C, shërbime/prodhim | `homburg-furst-2005`, DOI 10.1509/jmkg.69.3.95.66367 | DOI hapet, JM 69(3) |
| Paradoksi: kënaqësia pozitive; riblerja, fjala gojore, imazhi jo domethënëse | `de-matos-2007`, DOI 10.1177/1094670507303012 | Abstrakti përputhet |
| 60 studime; shpërndarëse > ndërvepruese > procedurale; pa ndërmjetësim për kënaqësinë e përgjithshme dhe kthimin | `orsingher-2010`, DOI 10.1007/s11747-009-0155-z | Abstrakti përputhet |
| Përgjigjet → drejtësia → kënaqësia → qëllimet | `gelbrich-roschk-2011`, DOI 10.1177/1094670510387914 | DOI hapet, JSR 14(1) |
| Kontrollueshmëria dhe qëndrueshmëria; emocione, kënaqësi, besnikëri | `van-vaerenbergh-2014`, DOI 10.1177/1094670514538321 | Abstrakti përputhet |
| 147 studime, 82.901 pjesëmarrës, 24 vende, shërbime online | `das-2026`, DOI 10.1016/j.jbusres.2025.115752 | Abstrakti përputhet |
| 2 / 3 / 14 / 26 / 38 orë dhe 40 / 36 / 28 / 19 / 14 / 6 | të shpikura | Flamur "sintetik" në faqe dhe te metoda |

## Vëllimi 10: Ora e vendimit, kur problemi dihet, por askush nuk mund të veprojë (23 tetor 2026)

Burimi është PDF-ja e autorit "Stiven Catalyst, Operational Treatise, Volume 10, EN" (30 faqe, anglisht), e rishkruar
për faqen në tri gjuhët (`lib/treatise/volumes/10.js`). Blloku: Operacioni. 32 faqe në faqe (PDF-ja ka 30).

### Vendimet

- **Dy faqe më shumë se PDF-ja.** Të gjashtë kapitujt kanë skenë, shpjegim dhe protokoll si te PDF-ja; Kapitujt II
  deri V kanë edhe faqen e provave. PDF-ja nuk ka asnjë grafik numerik, kurse sistemi kërkon dy; u shtuan dy faqe
  modeli, hipotetike me flamur, që vizatojnë dy ide që PDF-ja i përshkruan me fjalë, të dyja në Kapitullin V:
  "Dymbëdhjetë përjashtime të hapura sipas gjendjes" (të vëna re 3, të verifikuara me përgjegjës 2, të verifikuara
  pa përgjegjës 4, të vendosura 1, të ekzekutuara 2) dhe "Një vendim i shpikur, 36 minuta" (verifikimi 11, pritja e
  vendimit 17, ekzekutimi 8; 17/36 = 47,2 %, siç e llogarit PDF-ja). Edhe faqja e metodës, si te vëllimet e tjera.
  Përmbyllja mban listën e dhjetë vëllimeve të PDF-së (faqja 28 e saj) si bllok `lists` me dy kolona.
- **Faktet e studimeve u rikontrolluan** kundrejt Crossref dhe abstrakteve: Mintzberg, Raisinghani & Théorêt 1976,
  25 procese vendimi (shifra e kopertinës); Klein, Calderwood & Clinton-Cirocco 1986, krahasimi i opsioneve në më
  pak se 12 % të pikave të vendimit (abstrakti në Crossref: "in less than 12% of the decision points"); Eisenhardt
  1989, tetë firma kompjuterike, vendimmarrësit e shpejtë përdorin më shumë informacion në kohë reale, më shumë
  alternativa njëkohësisht dhe këshillë me dy nivele; Faraj & Xiao 2006, koordinim i ekspertizës dhe koordinim
  dialogjik në një qendër traume; Okhuysen & Bechky 2009, llogaridhënia, parashikueshmëria dhe kuptimi i
  përbashkët (Annals 3(1), 463–502); Bigley & Roberts 2001, sistemi i komandës së incidenteve, AMJ 44(6); Weick &
  Sutcliffe 2015, kapitulli 7, parimi i pestë, deferenca ndaj ekspertizës; Simon 1955, racionaliteti i kufizuar;
  Rudolph, Morrison & Carroll 2009, zgjidhja e problemeve e orientuar nga veprimi, AMR 34(4). Asnjë gabim faktik
  në PDF.
- **Burimet.** Dy ekzistonin (`tucker-edmondson-2003`, `pressure-kahneman-klein-2009`); u shtuan nëntë. Të
  njëmbëdhjetë DOI-të zgjidhen; tre prej tyre (10.5465/256434, 10.5465/3069401, 10.1080/19416520903047533) nuk
  kthejnë JSON në Crossref, por doi.org i ridrejton te faqja e botuesit me të njëjtin artikull. Vitet sipas vëllimit
  të shtypur.
- **Lidhjet me faqen.** Esetë: when-the-dashboard-turns-red-before-you (Kap. I), 61-resellers (Kap. II),
  the-tour-the-driver-does-not-understand (Kap. III), what-last-mile-taught-me (Kap. IV), solve-it-or-escalate-it
  (Kap. V), the-industry-changes-management-problems-do-not (Kap. VI). Mjeti: Delay Analyzer (`/tools/delay-analyzer/`).
- **Çfarë u ndryshua nga PDF-ja.** Editoriali (DE), protokollet e Kapitujve I, III, IV dhe VI dhe disa tituj u
  shkurtuan që të hyjnë në A5; protokolli i Kapitullit IV citon dy burime në vend të tre dhe ai i Kapitullit VI dy
  në vend të katër (burimet e hequra mbeten te faqet e tjera të vëllimit). Përshkrimi i kërkimit u shkurtua nën 160
  shenja. Asgjë tjetër.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Racionaliteti i kufizuar, "mjaftueshëm i mirë" në vend të optimumit | `simon-1955`, DOI 10.2307/1884852 | DOI hapet, QJE 69(1) |
| 25 procese vendimi strategjik; identifikim, zhvillim, përzgjedhje | `mintzberg-raisinghani-theoret-1976`, DOI 10.2307/2392045 | Abstrakti përputhet |
| Komandantët e zjarrit krahasuan opsione në < 12 % të pikave të vendimit | `klein-calderwood-clinton-cirocco-1986`, DOI 10.1177/154193128603000616 | Abstrakti përputhet |
| 8 firma; më shumë informacion në kohë reale, më shumë alternativa, këshillë me dy nivele | `eisenhardt-1989`, DOI 10.5465/256434 | doi.org ridrejton te AMJ 32(3) |
| Sistemi i komandës së incidenteve si organizim me besueshmëri të lartë | `bigley-roberts-2001`, DOI 10.5465/3069401 | doi.org ridrejton te AMJ 44(6) |
| Koordinim i ekspertizës dhe dialogjik në një qendër traume | `faraj-xiao-2006`, DOI 10.1287/mnsc.1060.0526 | Abstrakti përputhet |
| Llogaridhënia, parashikueshmëria, kuptimi i përbashkët | `okhuysen-bechky-2009`, DOI 10.1080/19416520903047533 | doi.org ridrejton te Annals 3(1) |
| Interpretimi dhe zgjedhja të lidhura në zgjidhjen e problemeve | `rudolph-morrison-carroll-2009`, DOI 10.5465/amr.34.4.zok733 | DOI hapet, AMR 34(4) |
| Deferenca ndaj ekspertizës, parimi i pestë | `weick-sutcliffe-2015`, DOI 10.1002/9781119175834.ch07 | DOI hapet, kap. 7 |
| Intuita e ekspertit kërkon mjedis të rregullt dhe reagim | `pressure-kahneman-klein-2009` | Ekzistonte |
| Zgjidhjet e nivelit të parë që nuk mësojnë | `tucker-edmondson-2003` | Ekzistonte |
| 3 / 2 / 4 / 1 / 2 përjashtime dhe 11 / 17 / 8 minuta | të shpikura | Flamur "sintetik" në faqe dhe te metoda |

## Vëllimi 11: Fabrika e përjashtimeve, kur procesi funksionon vetëm sepse njerëzit vazhdojnë ta ndreqin (25 tetor 2026)

Burimi është PDF-ja e autorit "Stiven Catalyst, Operational Treatise, Volume 11, EN" (30 faqe, anglisht), e rishkruar
për faqen në tri gjuhët (`lib/treatise/volumes/11.js`). Blloku: Operacioni. 32 faqe në faqe (PDF-ja ka 30). Me këtë
vëllim nis cikli i dytë i traktatit.

### Vendimet

- **Dy faqe më shumë se PDF-ja.** Të gjashtë kapitujt kanë skenë, shpjegim dhe protokoll si te PDF-ja. PDF-ja ka vetëm
  një grafik (48 / 20 minuta, Kap. V), kurse sistemi kërkon dy; u shtua një faqe modeli, hipotetike me flamur, te
  Kapitulli III: "Njëzet devijime, të renditura para se të gjykohen" (fleksibilitet i miratuar 8, kompensim 7, risi
  kandidate 3, anashkalim i ndaluar 2), që vizaton katër kategoritë editoriale që PDF-ja i përshkruan me fjalë. Edhe
  faqja e metodës, si te vëllimet e tjera. Kategoria 04 (anashkalimi i ndaluar) është një bllok `callout` me etiketë.
- **Faktet e studimeve u rikontrolluan** kundrejt Crossref dhe abstrakteve: Tucker, Edmondson & Spear 2002, "197 hours
  of observation of hospital nurses", JOCM 15(2), 122–137; Feldman & Pentland 2003, aspekti ostensiv dhe performativ,
  ASQ 48(1), 94–118; Tucker 2004, JOM 22(2), 151–169, "most operational failures stem from breakdowns in the supply
  of materials and information across organizational boundaries" dhe punonjësit "quickly compensate for most
  failures"; Halbesleben, Wakefield & Wakefield 2008, HCMR 33(1), 2–12; Alter 2014, CAIS 34, artikulli 55;
  Bartelheimer, Wolf & Beverungen 2023, ISJ 33(5), 1085–1150, studim dyvjeçar me shumë raste, nëntë zgjidhje të
  përkohshme në tri raste (abstrakti dhe përmbledhja e botuesit; teksti i plotë nuk u hap, Wiley 403); van der Waal
  et al., BISE 67(2), 171–190, në internet 29 janar 2024, numri i prillit 2025, "11 unique workaround types" në dy
  reparte spitalore; van der Aalst 2016, Process Mining, botimi i dytë. Asnjë gabim faktik i rëndë në PDF.
- **Korrigjimet ndaj PDF-së.** (1) Tucker 2004: PDF-ja shkruan "many failures"; abstrakti thotë "most", faqja ndjek
  abstraktin. (2) Tucker & Edmondson 2003 ishte në listën e burimeve të PDF-së, por nuk citohej në tekst; faqja e citon
  te faqja e provave të Kapitullit II (239 orë, 26 infermiere, nëntë spitale, si te Vëllimi 4). (3) Titujt e kapitujve
  ishin të ndryshëm mes përmbajtjes dhe kokave të faqeve ("The work never in the SOP" / "The work that was never in the
  SOP", "The hero who hides failure" / "... the failure", "The invisible cost" / "... of keeping things moving"); faqja
  mban një titull për kapitull. (4) "For the invented example on page 20" u bë "në skenën e këtij kapitulli", sepse
  numrat e faqeve ndryshojnë. (5) Halbesleben et al. dhe van der Aalst përmendeshin vetëm te shënimet; faqja i vendos në
  tekst aty ku mbështesin pohimin (pasojat e sigurisë, kufiri i regjistrave), dhe Rother & Shook dhe Martin & Osterling
  te faqja e kostos si kornizë, jo si rezultat.
- **Aritmetika u rikontrollua.** 12 × 4 = 48; 5 × 4 = 20; 48 − 20 = 28; 12 / 80 = 15%; 8 + 7 + 3 + 2 = 20.
- **Burimet.** Tre ekzistonin (`tucker-edmondson-2003`, `vsm-rother-shook-1999`, `vsm-martin-osterling-2014`); u
  shtuan tetë. Të tetë DOI-të zgjidhen në Crossref me të njëjtët autorë, revista, vëllime dhe faqe.
- **Lidhjet me faqen.** Esetë: a-good-sop-is-not-a-document (Kap. I), why-the-handover-is-underrated (Kap. II),
  the-tools-you-build-yourself (Kap. III, "lista e vogël pranë sistemit"), watch-how-i-do-it-is-not-training (Kap. IV),
  pareto-and-5-why-in-practice (Kap. V), mistakes-get-lost-between-departments (Kap. VI). Mjeti: Kaizen Board
  (`/tools/kaizen-board/`), që i mban vendimet dhe kontrollet e tyre.
- **Çfarë u ndryshua nga PDF-ja.** Editoriali u shkurtua (numrat e studimeve mbetën te shënimi kërkimor), protokollet
  u shkurtuan që të hyjnë në A5 në gjermanisht. Asgjë tjetër.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| 197 orë vëzhgim i infermiereve; zgjidhja e menjëhershme pengon të mësuarit | `tucker-edmondson-spear-2002`, DOI 10.1108/09534810210423008 | Abstrakti përputhet |
| Aspekti ostensiv dhe performativ i rutinave | `feldman-pentland-2003`, DOI 10.2307/3556620 | Abstrakti përputhet |
| 239 orë, 26 infermiere, nëntë spitale | `tucker-edmondson-2003` | Ekzistonte (Nr. 15, Vëll. 4) |
| Shumica e dështimeve nga furnizimi me materiale dhe informacion; kompensim i shpejtë | `tucker-2004`, DOI 10.1016/j.jom.2003.12.006 | Abstrakti përputhet |
| Zgjidhjet e përkohshme në shëndetësi dhe pasojat e sigurisë | `halbesleben-2008`, DOI 10.1097/01.HMR.0000304495.95522.ca | DOI hapet, HCMR 33(1) |
| Teoria e zgjidhjeve të përkohshme | `alter-2014`, DOI 10.17705/1CAIS.03455 | DOI hapet, CAIS 34, art. 55 |
| 9 zgjidhje të përkohshme, 3 raste, 2 vjet | `bartelheimer-wolf-beverungen-2023`, DOI 10.1111/isj.12435 | Abstrakti dhe përmbledhja e botuesit |
| 11 tipe, dy reparte, SWORD | `van-der-waal-2025`, DOI 10.1007/s12599-023-00846-3 | Abstrakti përputhet |
| Process mining, kufiri i regjistrave | `van-der-aalst-2016`, DOI 10.1007/978-3-662-49851-4 | Përshkrimi i botuesit |
| Koha e procesit dhe pritja si kornizë | `vsm-rother-shook-1999`, `vsm-martin-osterling-2014` | Ekzistonin |
| 8 / 7 / 3 / 2 dhe 12 nga 80, 48 → 20 min | të shpikura | Flamur "sintetik" në faqe dhe te metoda |

## Vëllimi 12: Taksa e ndërprerjes, si vëmendja e copëzuar krijon rrezik operacional të fshehur (25 tetor 2026)

Burimi është PDF-ja e autorit "Stiven Catalyst, Operational Treatise, Volume 12, EN" (30 faqe, anglisht), e rishkruar
për faqen në tri gjuhët (`lib/treatise/volumes/12.js`). Blloku: Operacioni. 32 faqe në faqe (PDF-ja ka 30).

### Vendimet

- **Dy faqe më shumë se PDF-ja.** Kapitulli V i PDF-së (skena, Mark, modeli, Westbrook) mbaron pa protokoll; testi kërkon
  që çdo kapitull të mbyllet me një. U shtua "Mat kalimin, jo sloganin", me hapat që PDF-ja i mban në paragrafin e
  fundit të faqes së modelit (emëruesi, dy kohët, supozimet, cilësia, rruga urgjente). Edhe faqja e metodës, si te
  vëllimet e tjera; PDF-ja e mban metodën te faqja e burimeve.
- **Grafikët.** Dy. (1) Shembulli i PDF-së, 12 kalime × 40 s = 480 s (8:00) dhe 7 × 40 s = 280 s (4:40), hipotetik me
  flamur. (2) I ri dhe me burim: Westbrook et al. 2010, pjesa e dhënieve me të paktën një dështim procedural 69,6% →
  84,6% dhe me të paktën një gabim klinik 25,3% → 38,9%, nga asnjë te tri ndërprerje (abstrakti), grafik `pairs` te
  faqja "Ku gabimet ndryshojnë rrezikun". Shiritat konceptualë të PDF-së te Kapitulli IV (baseline / variable / risk,
  pa vlera) u bënë rreshta, sepse një shirit pa numër nuk mbart informacion.
- **Faktet e studimeve u rikontrolluan** kundrejt Crossref dhe abstrakteve: Altmann & Trafton 2002, Cognitive Science
  26(1), 39–83, model i provuar me simulim; Trafton et al. 2003, IJHCS 58(5), 583–603, vonesë ndërprerjeje 8 s kundrejt
  asnjë, përgatitje më e madhe dhe rikthim më i shpejtë; Adamczyk & Bailey 2004, CHI, 271–278, çastet ndikojnë te
  gjendja emocionale dhe atribuimi shoqëror; Monk, Trafton & Boehm-Davis 2008, JEP: Applied 14(4), 299–313, "Three
  experiments", deri në 1 min; Mark, Gudith & Klocke 2008, CHI, 107–110, "completed interrupted tasks in less time with no
  difference in quality", me më shumë stres, frustrim, presion kohe dhe mundim; Grundgeiger & Sanderson 2009, IJMI 78(5),
  293–307; Leroy 2009, OBHDP 109(2), 168–181; Westbrook et al. 2010, Arch Intern Med 170(8), 683–690, 98 infermiere,
  6 reparte, 2 spitale në Sidnei, 4.271 ilaçe, 505 orë, +12,1% dështime procedurale dhe +12,7% gabime klinike për
  ndërprerje; Adler & Benbunan-Fich 2012, IJHCS 70(2), 156–168, U e përmbysur për efikasitetin dhe rënie e saktësisë;
  Brumby et al. 2013, JEP: Applied 19(2), 95–107, bllokim 10 s në eksperimentin e dytë që uli gabimet e rikthimit.
  Asnjë gabim faktik në PDF.
- **Çfarë nuk u konfirmua te burimi parësor.** N = 50 te Bailey & Konstan 2006 dhe "dy eksperimente" te Leroy 2009:
  abstraktet nuk u hapën (ScienceDirect 403), shifrat dalin vetëm në burime dytësore. Faqja nuk i përdor si numra;
  burimet kanë `via` që e thotë.
- **Korrigjimet ndaj PDF-së.** (1) Faqja e përmbajtjes së PDF-së ngjit fjalët ("The Resume Point CardPrintable",
  "Closing essayThe human cost", "Sources and limitationsPrimary", "Back coverStiven"). (2) Te faqja 4 kutia "Our
  reading" del pas kokës së faqes tjetër, jashtë faqes së vet. (3) Kokat e faqeve 22 dhe 23 thyhen në dy rreshta
  ("OCTOBER / 2026"). (4) Faqja e burimeve thotë "Eleven primary studies", por dy nga njëmbëdhjetë janë një model
  (Altmann & Trafton) dhe një rishikim (Grundgeiger & Sanderson); faqja thotë "nëntë studime empirike, një model dhe një
  rishikim". Të katra nuk ekzistojnë në printimin e faqes.
- **Burimet.** Asnjëri nuk ekzistonte; u shtuan të njëmbëdhjetë. Të njëmbëdhjetë DOI-të zgjidhen në Crossref me të
  njëjtët autorë, revista, vëllime dhe faqe.
- **Lidhjet me faqen.** Esetë: what-a-night-auditor-learns (Kap. I), the-system-is-faster-than-you (Kap. II),
  solve-it-or-escalate-it (Kap. III), 80-vehicles-you-cannot-see (Kap. IV), high-volume-days (Kap. V),
  why-the-handover-is-underrated (Kap. VI). Mjeti: Shift Handover (`/tools/shift-handover/`), që i mban fushat e kartës
  nga një turn te tjetri.
- **Çfarë u ndryshua nga PDF-ja.** Tekstet u shkurtuan që të hyjnë në A5 (sidomos harta e kërkimit, faqja e Westbrook
  dhe protokollet në gjermanisht). Asgjë tjetër.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Modeli i kujtesës për qëllimet; interferenca, forcimi, nxitja nga shenjat | `altmann-trafton-2002`, DOI 10.1207/s15516709cog2601_2 | Abstrakti përputhet |
| Vonesë 8 s kundrejt asnjë; përgatitje dhe rikthim më i shpejtë | `trafton-2003`, DOI 10.1016/S1071-5819(03)00023-5 | Abstrakti përputhet (përmes kërkimit) |
| Çastet e ndërprerjes, gjendja emocionale, atribuimi shoqëror | `adamczyk-bailey-2004`, DOI 10.1145/985692.985727 | Abstrakti përputhet |
| Performanca, gabimet, bezdia, ankthi | `bailey-konstan-2006`, DOI 10.1016/j.chb.2005.12.009 | Titulli dhe regjistri; N = 50 i pakonfirmuar, nuk përdoret |
| Tri eksperimente, kohëzgjatja dhe kërkesa, deri në 1 min | `monk-trafton-boehm-davis-2008`, DOI 10.1037/a0014402 | Abstrakti përputhet |
| Më shpejt, pa dallim cilësie, më shumë stres | `mark-gudith-klocke-2008`, DOI 10.1145/1357054.1357072 | Abstrakti përputhet |
| Pikëpamje teorike në shëndetësi | `grundgeiger-sanderson-2009`, DOI 10.1016/j.ijmedinf.2008.10.001 | Regjistri i botuesit |
| Mbetja e vëmendjes | `leroy-2009`, DOI 10.1016/j.obhdp.2009.04.002 | Regjistri dhe burime dytësore |
| 98 infermiere, 4.271 ilaçe, 505 orë; 69,6 → 84,6% dhe 25,3 → 38,9% | `westbrook-2010`, DOI 10.1001/archinternmed.2010.65 | Abstrakti (Europe PMC) përputhet |
| U e përmbysur për efikasitetin, rënie e saktësisë | `adler-benbunan-fich-2012`, DOI 10.1016/j.ijhcs.2011.10.003 | Abstrakti (përmes kërkimit) |
| Bllokim 10 s, më pak gabime rikthimi | `brumby-2013`, DOI 10.1037/a0032696 | Abstrakti përputhet |
| 12 × 40 = 480 s; 7 × 40 = 280 s; 200 s | të shpikura | Flamur "sintetik" në faqe dhe te metoda |

## Vëllimi 13: Paradoksi i partnerit, pse operacionet varen nga njerëz jashtë organigramës (26 tetor 2026)

Burimi është PDF-ja e autorit "Stiven Catalyst, Operational Treatise, Volume 13, EN" (30 faqe, anglisht), e rishkruar
për faqen në tri gjuhët (`lib/treatise/volumes/13.js`). Blloku: Operacioni. 32 faqe në faqe (PDF-ja ka 30).

### Vendimet

- **Dy faqe më shumë se PDF-ja.** (1) Kapitulli II merr faqen "Për çfarë ishin 99 mosmarrëveshjet", me dy grafikë me
  burim, sepse PDF-ja nuk ka asnjë grafik dhe seria kërkon të paktën dy (shih më poshtë). (2) Faqja e metodës në fund,
  si te vëllimet e tjera; faqja 4 e PDF-së ("Editorial method") u bë faqja hyrëse e shënimit, para kapitujve.
- **Grafikët.** Të dy nga Lumineau & Henderson 2012, pjesa e mostrës në versionin e punës (MPRA nr. 38510): 128 dosje
  të shqyrtuara → 99 mosmarrëveshje me dy palë në zinxhirin e furnizimit → 96 vetëm me firma evropiane; lloji i
  kontratës: shpërndarje 36,4%, furnizim për prodhim 28,3%, IT 26,2%, konsulencë e shërbime 9,1%. Asnjë grafik
  sintetik: Kapitulli V i PDF-së thotë vetë se numrat e rrjetit nuk duhen shpikur për një grafik.
- **Faktet e studimeve u rikontrolluan** kundrejt Crossref dhe abstrakteve: Williamson 1979, JLE 22(2), 233–261; Anderson
  & Narus 1990, JM 54(1), 42–58, bashkëpunimi si paraardhës i besimit, disa informues; Heide & John 1992, JM 56(2),
  32–44, normat kur asetet specifike janë në rrezik dhe kontrolli vertikal mungon; Ring & Van de Ven 1994, AMR 19(1),
  90–118; Gulati 1995, AMJ 38(1), 85–112, aleanca 1970–1989, lidhjet e përsëritura më rrallë me kapital; Dyer & Singh
  1998, AMR 23(4), 660–679, katër burime; Zaheer, McEvily & Perrone 1998, OrgSci 9(2), 141–159, 107 marrëdhënie në
  pajisje elektrike, model ekuacionesh strukturore; Jap & Ganesan 2000, JMR 37(2), 227–245; Poppo & Zenger 2002, SMJ
  23(8), 707–725, shërbime informatike, plotësueshmëri; Provan & Kenis 2008, JPART 18(2), 229–252, tri mënyra;
  Lumineau & Henderson 2012, JOM 30(5), 382–395, 99 mosmarrëveshje (versioni i punës: 128 dosje të një firme ligjore
  franceze, 1991–2005); Cao & Lumineau 2015, JOM 33–34, 15–42, 149 studime, 33.051 marrëdhënie. Shifrat 99, 107, 149
  dhe 33.051 të PDF-së janë të sakta.
- **Korrigjimet ndaj PDF-së.** (1) Jap & Ganesan (2000) ishte te burimet, por nuk citohej askund; tani citohet te faqja
  e ciklit të marrëdhënies (Kapitulli V), me atë që thotë abstrakti (efekti i mbrojtjeve varet nga faza e
  marrëdhënies). (2) Williamson: PDF-ja përmend vetëm pasigurinë dhe specifikën e aseteve; u shtua shpeshtësia, dimensioni
  i tretë i artikullit të 1979-ës. (3) Gulati: "repeated ties mattered for the form of governance" u saktësua me gjetjen
  e abstraktit (aleancat e përsëritura më rrallë me kapital të përbashkët). (4) Lumineau & Henderson: u shtua burimi i
  mostrës (dosjet e një firme ligjore franceze) dhe gjetja për historinë konkurruese (më shumë kontroll, negocim më
  bashkëpunues), që PDF-ja e la të paqartë ("control could operate differently"). (5) Cao & Lumineau: u shtuan
  moderatorët dhe lidhja me kënaqësinë, performancën dhe oportunizmin, nga abstrakti. (6) Përmbajtja e PDF-së nuk e
  rendit sintezën e faqes 28. (7) Koka e faqes 18 thyhet në dy rreshta ("OCTOBER / 2026"), dhe te faqet 14, 21, 22 dhe
  25 etiketa e kapitullit ngjitet me datën. Të dyja nuk ekzistojnë në printimin e faqes. (8) Teksti i kopertinës së
  pasme të PDF-së u la te formula e përbashkët e serisë.
- **Burimet.** Asnjëri nuk ekzistonte; u shtuan të dymbëdhjetë. Të dymbëdhjetë DOI-të zgjidhen në Crossref me të
  njëjtët autorë, revista, vëllime dhe faqe. "Interorganizational" (19 shkronja) hyri te `lib/soft-hyphens.js`.
- **Lidhjet me faqen.** Esetë: mistakes-get-lost-between-departments (Kap. I), 80-vehicles-you-cannot-see (Kap. II),
  61-resellers (Kap. III), where-part-of-the-order-goes-missing (Kap. IV), what-last-mile-taught-me (Kap. V),
  kpis-the-team-trusts (Kap. VI). Mjeti: Action Tracker (`/tools/action-tracker/`), që i mban pikat e ndjekjes së
  kartës me pronar dhe datë rishikimi.
- **Çfarë u ndryshua nga PDF-ja.** Tekstet u shkurtuan që të hyjnë në A5 (sidomos protokollet e Kapitujve II, V dhe VI
  dhe karta e partneritetit në gjermanisht). Asgjë tjetër.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Pasiguria, shpeshtësia, investimet specifike | `williamson-1979`, DOI 10.1086/466942 | Regjistri i botuesit |
| Bashkëpunimi si paraardhës i besimit; disa informues | `anderson-narus-1990`, DOI 10.1177/002224299005400103 | Abstrakti përputhet |
| Normat kur asetet janë në rrezik dhe kontrolli vertikal mungon | `heide-john-1992`, DOI 10.1177/002224299205600203 | Abstrakti përputhet |
| Negocim, angazhim, zbatim | `ring-van-de-ven-1994`, DOI 10.5465/amr.1994.9410122009 | Regjistri i botuesit |
| Aleanca 1970–1989; lidhjet e përsëritura më rrallë me kapital | `gulati-1995`, DOI 10.5465/256729 | Abstrakti (përmes kërkimit) |
| Katër burime të rentës relacionale | `dyer-singh-1998`, DOI 10.5465/amr.1998.1255632 | Regjistri i botuesit |
| 107 marrëdhënie, pajisje elektrike, dy nivele besimi | `zaheer-mcevily-perrone-1998`, DOI 10.1287/orsc.9.2.141 | Abstrakti përputhet |
| Efekti i mbrojtjeve sipas fazës së marrëdhënies | `jap-ganesan-2000`, DOI 10.1509/jmkr.37.2.227.18735 | Abstrakti përputhet |
| Shërbime informatike; plotësueshmëri | `poppo-zenger-2002`, DOI 10.1002/smj.249 | Abstrakti përputhet |
| Tri mënyra qeverisjeje të rrjetit | `provan-kenis-2008`, DOI 10.1093/jopart/mum015 | Regjistri i botuesit |
| 128 → 99 → 96; 36,4 / 28,3 / 26,2 / 9,1%; ~46% ndërkufitare; ~150.000 faqe | `lumineau-henderson-2012`, DOI 10.1016/j.jom.2012.03.005 | Abstrakti dhe versioni i punës (MPRA 38510), lexuar |
| 149 studime, 33.051 marrëdhënie; moderatorët | `cao-lumineau-2015`, DOI 10.1016/j.jom.2014.09.009 | Abstrakti përputhet |
| 61 rishitës | Sfondi i autorit | Kontekst, jo mostër |

## Vëllimi 14: Borxhi i natës, pse operacionet e lodhura duken normale derisa dështojnë (6 dhjetor 2026)

Për këtë vëllim nuk ka PDF të autorit. U shkrua për faqen drejtpërdrejt në tri gjuhët (`lib/treatise/volumes/14.js`),
sipas planit të vëllimeve të mëparshme. Blloku: Operacioni. 32 faqe, gjashtë kapituj në tri shtresat, katër grafikë me
burim.

### Vendimet

- **Tema.** Lodhja dhe turni i natës. Vëllimet 1–13 nuk e trajtojnë; Management Review nr. 45 dhe nr. 89 e kanë
  prekur, dhe burimet e tyre të kontrolluara u ripërdorën.
- **Shifra e kopertinës: 17 orë.** 17 orë zgjuar japin performancë si me 0,05% alkool në gjak (Dawson & Reid 1997, sipas
  citimit të Tefft 2016). Teksti thotë "sipas citimit", sepse letra e Nature nuk u lexua e plotë.
- **Grafikët.** (1) Rreziku relativ sipas turnit (mëngjes 1,00, pasdite 1,18, natë 1,30) dhe sipas natës së radhës
  (1,00 / 1,06 / 1,17 / 1,36), nga Folkard & Tucker / Folkard et al. 2005. (2) Barger et al. 2006: muaj me gabime
  mjekësore të rëndësishme të raportuara 3,8% → 9,8% → 16% sipas numrit të turneve të zgjatura në muaj. (3) Tefft 2016: rreziku relativ i
  aksidentit sipas orëve të gjumit në 24 orët e fundit (1 / 1,3 / 1,9 / 4,3 / 11,5).
- **Kufijtë e pohimeve.** Asnjë prag nga Dawson & McCulloch (2005) që abstrakti nuk e jep; Van Dongen et al. (2003)
  raportohet me 48 të rritur dhe 14 ditë, siç e thotë abstrakti; Cochrane 2023 me 11 studime.
- **Burimet.** Të reja: `fatigue-van-dongen-2003`, `fatigue-dawson-mcculloch-2005`, `fatigue-lim-dinges-2010`,
  `fatigue-gander-2011`, të katra me `via` (abstrakti). Të tjerat ekzistonin.
- **Lidhjet me faqen.** Esetë: what-a-night-auditor-learns, a-bad-day-or-a-problem, high-volume-days,
  what-last-mile-taught-me, ten-minutes-before-the-shift, leading-people-without-losing-the-person. Mjeti: Shift
  Capacity (`/tools/shift-capacity/`), për Kartën e gatishmërisë për natën.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| 17 orë zgjuar ≈ 0,05% alkool; 24 orë ≈ 0,10% | `fatigue-dawson-reid-1997`, përmes `fatigue-tefft-2016` | Citim dytësor, i shënuar |
| 39 veta, privim gjumi kundrejt alkoolit | `fatigue-williamson-2000` | Ekzistues (MR nr. 45) |
| 48 të rritur, 14 ditë, 4 ose 6 orë gjumë | `fatigue-van-dongen-2003`, DOI 10.1093/sleep/26.2.117 | Abstrakti përputhet |
| 1,00 / 1,18 / 1,30; 1,00 / 1,06 / 1,17 / 1,36 | `nightwork-folkard-2005` | Ekzistues |
| Gabime 3,8 / 9,8 / 16% sipas turneve të zgjatura | `fatigue-barger-2006` | Ekzistues |
| Gabime serioze në terapi intensive; dëmtime vëmendjeje | `fatigue-landrigan-2004`, `fatigue-lockley-2004` | Ekzistues |
| 70 artikuj; efekti më i madh te vëmendja e thjeshtë | `fatigue-lim-dinges-2010`, DOI 10.1037/a0018883 | Abstrakti përputhet |
| 7.234 shoferë; 1 / 1,3 / 1,9 / 4,3 / 11,5 | `fatigue-tefft-2016` | Ekzistues |
| 11 studime | `nightwork-cochrane-2023` | Ekzistues |
| Sistemi i menaxhimit të rrezikut nga lodhja | `fatigue-dawson-mcculloch-2005`, `fatigue-gander-2011` | Abstrakti (PubMed) |
| Udhëzimi HSG256; Direktiva 2003/88/KE; Eurofound 2024 | `nightwork-hse-hsg256`, `nightwork-wtd-2003`, `nightwork-ewcs-2024` | Ekzistues |

## Vëllimi 15: Dera rrotulluese, pse operacionet i humbasin njerëzit para se puna të mësojë prej tyre (6 dhjetor 2026)

Për këtë vëllim nuk ka PDF të autorit. U shkrua për faqen drejtpërdrejt në tri gjuhët (`lib/treatise/volumes/15.js`).
Blloku: Operacioni. 32 faqe, gjashtë kapituj, tre grafikë me burim.

### Vendimet

- **Tema.** Largimet dhe mbajtja e njerëzve në operacione. MR nr. 14 (largimet) dhe nr. 24 (hyrja në punë) kishin
  burime të kontrolluara: `mitchell-2001`, `bauer-2007`, `klinghoffer-2019`, `gallup-turnover-2024`, `bls-nlsy79-2025`.
- **Shifra e kopertinës: 42%.** Nga 717 të larguar vullnetarisht (Gallup), 42% thanë se drejtuesi ose organizata
  mund ta kishte parandaluar largimin.
- **Grafikët.** (1) Piloti i shoqëruesve në Microsoft (Klinghoffer et al. 2019): 56 / 73 / 86 / 97%. (2) BLS NLSY79:
  pjesa e punëve të mbaruara brenda 1 dhe 5 vjetësh sipas moshës (18–24: 61 → 87; 25–34: 41,7 → 74,0; 45–54:
  21,4 → 55,9). (3) Hancock et al. 2013: korrelacionet negative mes largimeve dhe performancës (−0,03 deri −0,12).
- **Kufijtë e pohimeve.** Lee & Mitchell (1994): katër rrugë vendimi, pa pohime për përqindjet e tyre. Shaw et al.
  (2005): lidhja jolineare, pa detaje mostre që abstrakti nuk i jep. Ton & Huckman (2008): vetëm punë me detyra të
  njohura të përsëritura, në dyqanet e një rrjeti. Skena e dy stacioneve dhe rishikimi mujor janë hipotetike dhe e
  thonë.
- **Burimet.** Të reja, secili me `via` (abstrakti): `turnover-lee-mitchell-1994`, `turnover-shaw-2005`,
  `turnover-allen-2006`, `turnover-ton-huckman-2008`, `turnover-allen-2010`, `turnover-hancock-2013`,
  `turnover-heavey-2013`, `turnover-hom-2017`. DOI-të u kontrolluan në OpenAlex/Crossref (autorë, revista, vëllim, faqe).
- **Lidhjet me faqen.** Esetë: the-first-30-days, watch-how-i-do-it-is-not-training, teams-with-many-languages,
  high-volume-days, a-good-sop-is-not-a-document, the-operations-manager-i-want-to-be. Mjeti: Skills Matrix
  (`/tools/skills-matrix/`), për Kartën e rrezikut të largimit.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Katër rrugë vendimi (modeli i shpalosjes) | `turnover-lee-mitchell-1994`, DOI 10.2307/258835 | Abstrakti përputhet |
| Lidhja me punën: lidhjet, përshtatja, sakrifica | `mitchell-2001` | Ekzistues (MR nr. 14) |
| Lidhje jolineare largime–performancë | `turnover-shaw-2005`, DOI 10.5465/amj.2005.15993112 | Abstrakti përputhet |
| Taktikat e socializimit, lidhja me punën, largimi | `turnover-allen-2006`, DOI 10.1177/0149206305280103 | Abstrakti përputhet |
| 70 mostra; qartësia e rolit, vetëbesimi, pranimi social | `bauer-2007` | Ekzistues (MR nr. 24) |
| 48 muaj; asnjë efekt negativ me përputhje të lartë procesi | `turnover-ton-huckman-2008`, DOI 10.1287/orsc.1070.0294 | Abstrakti përputhet |
| Tri aftësi; keqkuptime → prova | `turnover-allen-2010`, DOI 10.5465/amp.24.2.48 | Abstrakti përputhet |
| Korrelacione −0,03 deri −0,12 | `turnover-hancock-2013`, DOI 10.1177/0149206311424943 | Abstrakti përputhet |
| 694 madhësi efekti, 82 studime, gjashtë kategori | `turnover-heavey-2013`, DOI 10.1037/a0032380 | Abstrakti përputhet |
| Njëqind vjet kërkim | `turnover-hom-2017`, DOI 10.1037/apl0000103 | Abstrakti përputhet |
| 56 / 73 / 86 / 97% | `klinghoffer-2019` | Ekzistues (MR nr. 24) |
| 717 të larguar; 42%; 45% | `gallup-turnover-2024` | Ekzistues (MR nr. 14) |
| Punët e mbaruara brenda 1 dhe 5 vjetësh sipas moshës | `bls-nlsy79-2025` | Ekzistues |

## Vëllimi 16: Kamxhiku, pse ndryshimet e vogla të kërkesës bëhen kriza më lart në zinxhir (6 dhjetor 2026)

Për këtë vëllim nuk ka PDF të autorit. U shkrua për faqen drejtpërdrejt në tri gjuhët (`lib/treatise/volumes/16.js`).
Blloku: Operacioni. 32 faqe, gjashtë kapituj, tre grafikë me burim.

### Vendimet

- **Tema.** Efekti kamxhik (bullwhip) në zinxhirin e furnizimit. MR nr. 88 kishte burime të kontrolluara:
  `bullwhip-sterman-1989`, `bullwhip-lee-1997`, `bullwhip-croson-2006`. Pa mbivendosje me Vëllimin 5 (radhët, Kingman).
- **Shifra e kopertinës: 700%.** Sterman (1989): në lojën e birrës, porositë e klientit u rritën nga 4 në 8 kuti në
  javë, ndërsa porositë e fabrikës arritën mesatarisht kulmin në 32.
- **Grafikët.** (1) Kulmi mesatar i porosive në lojën e birrës, kuti në javë (8 / 15 / 19 / 27 / 32). (2) Croson & Donohue (2006):
  varianca e porosive sipas pozicionit pa dhe me informacion për stokun (shitja me pakicë 10,7 → 10,1; shumicë
  18,6 → 17,0; shpërndarës 47,8 → 23,2; prodhues 58,0 → 36,4). (3) Cachon & Fisher (2000), studim numerik: ulja mesatare e kostove 2,2% / 21% / 22%.
- **Kufijtë e pohimeve.** Cachon et al. (2007) dhe Bray & Mendelson (2012): efekti është i vërtetë, por më i vogël dhe
  më i rrallë në të dhënat e industrisë sesa në lojë; vëllimi e thotë. Fransoo & Wouters (2000), Wang & Disney (2016):
  matja varet nga zgjedhjet (agregimi, periudha). Metters (1997): 10–30% vetëm në modelin e tij. Skenat dhe protokollet
  janë hipotetike dhe e thonë. Nëntitulli i pavërtetuar i Sterman & Dogan (2015) u hoq.
- **Burimet.** Të reja, secili me `via` (abstrakti): `bullwhip-metters-1997`, `bullwhip-chen-2000`,
  `bullwhip-cachon-fisher-2000`, `bullwhip-fransoo-wouters-2000`, `bullwhip-lee-2004`, `bullwhip-cachon-2007`,
  `bullwhip-bray-mendelson-2012`, `bullwhip-sterman-dogan-2015`, `bullwhip-wang-disney-2016`. DOI-të u kontrolluan në
  Crossref/OpenAlex. Disney & Towill, Holweg dhe Dejonckheere u lanë jashtë: abstraktet nuk u hapën.
- **Lidhjet me faqen.** Esetë: 61-resellers, when-everything-is-urgent, where-part-of-the-order-goes-missing,
  high-volume-days, kpis-do-not-improve-in-excel, mistakes-get-lost-between-departments. Mjeti: Inventory ABC
  (`/tools/inventory-abc/`), për Kartën e sinjalit të porosisë.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Rreth 700%; 44 lojtarë; pesha e linjës së furnizimit 0,34 | `bullwhip-sterman-1989` | Ekzistues (MR nr. 88) |
| Përkufizimi; katër shkaqe | `bullwhip-lee-1997`, `bullwhip-lee-2004` (DOI 10.1287/mnsc.1040.0305) | Ekzistues / abstrakti përputhet |
| Varianca sipas pozicionit me dhe pa informacion | `bullwhip-croson-2006` | Ekzistues (MR nr. 88) |
| Kohët e furnizimit dhe parashikimi rrisin efektin | `bullwhip-chen-2000`, DOI 10.1287/mnsc.46.3.436.12069 | Abstrakti përputhet |
| 2,2% / 21% / 22% | `bullwhip-cachon-fisher-2000`, DOI 10.1287/mnsc.46.8.1032.12029 | Abstrakti përputhet |
| Matja varet nga agregimi | `bullwhip-fransoo-wouters-2000`, DOI 10.1108/13598540010319993 | Abstrakti përputhet |
| Efekti në të dhënat e industrisë | `bullwhip-cachon-2007`, DOI 10.1287/msom.1060.0149 | Abstrakti përputhet |
| 4.689 firma; rreth 2/3 me efekt | `bullwhip-bray-mendelson-2012`, DOI 10.1287/mnsc.1110.1467 | Abstrakti përputhet |
| Paniku në mungesë; 22% porositën mbi 25 herë kërkesën | `bullwhip-sterman-dogan-2015`, DOI 10.1016/j.jom.2015.07.002 | Abstrakti përputhet |
| Matja e efektit, zgjedhjet | `bullwhip-wang-disney-2016`, DOI 10.1016/j.ejor.2015.07.022 | Abstrakti përputhet |
| 10–30% në model | `bullwhip-metters-1997`, DOI 10.1016/S0272-6963(96)00098-8 | Abstrakti përputhet |

## Vëllimi 17: Minutat më të gjata, pse klientët e gjykojnë pritjen para se të gjykojnë shërbimin (6 dhjetor 2026)

Për këtë vëllim nuk ka PDF të autorit. U shkrua për faqen drejtpërdrejt në tri gjuhët (`lib/treatise/volumes/17.js`).
Blloku: Operacioni. 32 faqe, gjashtë kapituj, tre grafikë me burim.

### Vendimet

- **Tema.** Perceptimi i pritjes, jo kapaciteti (Kingman dhe ligji i Little janë te Vëllimi 5). MR nr. 110 kishte
  burime të lexuara të plota: `wait-maister-1985`, `wait-larson-1987`, `wait-katz-1989`, `wait-hse-indg69`,
  `wait-spechbach-2019`.
- **Shifra e kopertinës: 52%.** Katz & Martin (1989), banka në Boston: pritja e matur mesatarisht 4,2 minuta, e ndier
  5,1 minuta.
- **Grafikët.** (1) Katz & Martin: 98% kundrejt 18%. (2) Pritja e matur dhe e ndier (3,6 → 4,7; 4,8 → 6,0; 4,3 → 4,6;
  4,2 → 5,1). (3) Ekranet e lajmeve: interesi 3,9 → 5,0 (nën 4 min, p = 0,086) dhe 3,8 → 5,6 (4–12 min, p = 0,021);
  pritja e ndier dhe kënaqësia nuk ndryshuan ndjeshëm, dhe vëllimi e thotë.
- **Kufijtë e pohimeve.** Larson (1987) është spekulativ sipas vetë autorit; rasti i Houstonit rrëfehet sipas Larson, pa
  lexuar raportin origjinal, dhe flamuri e thotë. Spechbach: "mesatarisht 78 minuta", jo mediana. Rasti i HSE-së: pa
  shifra, siç e jep udhëzuesi. Buell & Norton (2011), i lënë jashtë te MR nr. 110 sepse nuk u hap i plotë, hyn këtu
  vetëm me abstraktin. Skenat, protokollet dhe karta janë të redaksisë.
- **Burimet.** Të reja, secili me `via` (abstrakti): `wait-taylor-1994`, `wait-hui-tse-1996`, `wait-antonides-2002`,
  `wait-zhou-soman-2003`, `wait-munichor-rafaeli-2007`, `wait-buell-norton-2011`, `wait-lu-2013`. DOI-të u kontrolluan
  në Crossref/OpenAlex.
- **Lidhjet me faqen.** Esetë: how-i-built-front-desk-control, two-people-short, the-angry-guest-at-2am,
  the-night-the-system-went-down, high-volume-days, the-system-is-faster-than-you. Mjeti: Guest Complaints
  (`/tools/guest-complaints/`, kategoria e pritjes në check-in), për Kartën e radhës së pritjes.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| S = P − E; parimet e pritjes | `wait-maister-1985` | Ekzistues (MR nr. 110) |
| Drejtësia e radhës; rasti i Houstonit | `wait-larson-1987` | Ekzistues (MR nr. 110) |
| 4,2 / 5,1 min; 98% / 18%; ekranet e lajmeve | `wait-katz-1989` | Ekzistues (MR nr. 110) |
| Vonesa vepron përmes ndjenjave negative; kontrolli dhe koha e zënë | `wait-taylor-1994`, DOI 10.1177/002224299405800205 | Abstrakti përputhet |
| Çfarë t'u thuhet klientëve sipas gjatësisë së pritjes | `wait-hui-tse-1996`, DOI 10.1177/002224299606000206 | Abstrakti përputhet |
| Informacioni dhe pritja e ndier (eksperiment në terren) | `wait-antonides-2002`, DOI 10.1207/S15327663JCP1203_02 | Abstrakti përputhet |
| Njerëzit pas teje ndryshojnë përvojën | `wait-zhou-soman-2003`, DOI 10.1086/346247 | Abstrakti përputhet |
| Paketa e masave uli tensionin dhe dhunën | `wait-hse-indg69` | Ekzistues (MR nr. 110) |
| 123 thirrje reale; numra apo falje | `wait-munichor-rafaeli-2007`, DOI 10.1037/0021-9010.92.2.511 | Abstrakti përputhet |
| Iluzioni i punës; pesë eksperimente | `wait-buell-norton-2011`, DOI 10.1287/mnsc.1110.1376 | Abstrakti përputhet |
| Efekt jolinear i pritjes mbi blerjet; klientët shohin gjatësinë e radhës | `wait-lu-2013`, DOI 10.1287/mnsc.1120.1686 | Abstrakti përputhet |
| 509 pacientë; 53,2%; 23%; mesatarisht 78 min | `wait-spechbach-2019` | Ekzistues (MR nr. 110) |

## Vëllimi 18: Shikimi i dytë, pse kontrolli kap më pak nga sa mendojmë (16 dhjetor 2026)

Për këtë vëllim nuk ka PDF të autorit. U shkrua për faqen drejtpërdrejt në tri gjuhët (`lib/treatise/volumes/18.js`).
Blloku: Operacioni. 32 faqe, gjashtë kapituj, tre grafikë me burim.

### Vendimet

- **Tema.** Kontrolli dhe inspektimi si punë që matet dhe projektohet. Vëllimet 1–17 nuk e trajtonin; u kontrollua me
  grep kundrejt Vëllimeve 1, 3, 5, 9, 14, 15 dhe 17. Vëllimi 3 përdor Parasuraman & Riley (1997), jo Manzey (2010).
  MR nr. 46, 95 dhe 125 kishin burime të lexuara të plota: `inspect-see-2012`, `inspect-see-2015`, `inspect-cymek-2024`,
  `dcheck-koyama-2020`, `dcheck-ismp-2019`, `dcheck-koppel-2008`, `pokayoke-shingo-1986`, `pokayoke-grout-2007`.
- **Shifra e kopertinës: 85%.** See (2015): kontrolluesit gjetën rreth 85% të defekteve dhe refuzuan 35% të pjesëve të
  mira.
- **Grafikët.** (1) See (2012), tabela 4: 76/68/67/53/52. (2) Koyama et al. (2020), kontroll i vetëm kundrejt i dyfishtë:
  doza 9 → 33, flakoni 54 → 100. (3) Cymek (2024): 40%, 65% (vlerësimi i vetë studimit, 64,93%) dhe 71%.
- **Kufijtë e pohimeve.** "65% është llogari e autorit" u korrigjua: është vlerësimi i Cymek-ut. Te kapitulli V u hoqën
  pohimet që nuk janë në abstrakt (skaneri që nuk arrinte te shtrati; "kur automatizimi zakonisht ka të drejtë").
  Nëntitulli i Drew et al. (2013) u hoq sepse nuk u verifikua. Rasti i Yamada-s te Shingo rrëfehet si rast i raportuar
  nga ai, dhe flamuri e thotë. Skenat, protokollet dhe karta janë të redaksisë.
- **Burimet.** Të reja, secili me `via` (abstrakti): `look-wolfe-2007`, `look-parasuraman-manzey-2010`,
  `look-evans-2013`, `look-drew-2013`, `look-wolfe-2013`, `look-westbrook-2020`. `dcheck-poon-2010` përdoret me
  abstraktin. Wolfe et al. (2005, Nature) nuk hyri: OpenAlex nuk kishte abstrakt.
- **Lidhjet me faqen.** Esetë: how-we-worked-with-damage, high-volume-days, what-a-night-auditor-learns,
  mistakes-get-lost-between-departments, the-scanner-is-a-witness, design-the-mistake-out. Mjeti: Poka-yoke
  (`/tools/poka-yoke/`), për Kartën e projektimit të kontrollit.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Faktorët e kontrollit; 23→30; −27%; 16→0,25%; tabela 4; qasja paralele | `inspect-see-2012` | Ekzistues (MR nr. 46/95) |
| 85% / 35% / <25% | `inspect-see-2015` | Ekzistues (MR nr. 95) |
| Gabimet e rralla humbasin më shpesh | `look-wolfe-2007`, DOI 10.1037/0096-3445.136.4.623 | Abstrakti përputhet |
| 30% kundrejt 12% | `look-evans-2013`, DOI 10.1371/journal.pone.0064366 | Abstrakti përputhet |
| 83% e 24 radiologëve nuk e panë gorillën | `look-drew-2013`, DOI 10.1177/0956797613479386 | Abstrakti përputhet |
| 125 kontrollorë; reagimi uli humbjet | `look-wolfe-2013`, DOI 10.1167/13.3.33 | Abstrakti përputhet |
| Katër zakonet e kontrollit të pavarur | `dcheck-ismp-2019` | Ekzistues (MR nr. 125) |
| Dozë 9→33; flakon 54→100 | `dcheck-koyama-2020` | Ekzistues (MR nr. 125) |
| 1,0% / 92,5% / 6,4 min / 107 orë për 1.000 doza | `look-westbrook-2020`, DOI 10.1136/bmjqs-2020-011473 | Abstrakti përputhet |
| 40% / 65% / 71%; 7,02 kundrejt 8,89 s | `inspect-cymek-2024` | Ekzistues (MR nr. 46) |
| 11,5→6,8; 3,1→1,6; 6,1→0 | `dcheck-poon-2010` | Abstrakti përputhet |
| 10,3%; 15 lloje anashkalimi | `dcheck-koppel-2008` | Ekzistues (MR nr. 125) |
| Kënaqësia dhe paragjykimi i automatizimit | `look-parasuraman-manzey-2010`, DOI 10.1177/0018720810376055 | Abstrakti përputhet |
| Tri llojet e kontrollit; 15% / 6,5% / 0,65%; Arakawa 3,5→0,01 | `pokayoke-shingo-1986` | Ekzistues (MR nr. 46) |
| Rendi i preferencës së pajisjeve | `pokayoke-grout-2007` | Ekzistues (MR nr. 46) |

## Vëllimi 19: Lëndimi i zakonshëm, pse shumica e dëmit në punë vjen nga detyrat e përditshme (16 dhjetor 2026)

Për këtë vëllim nuk ka PDF të autorit. U shkrua për faqen drejtpërdrejt në tri gjuhët (`lib/treatise/volumes/19.js`).
Blloku: Operacioni. 32 faqe, gjashtë kapituj, katër grafikë me burim.

### Vendimet

- **Tema.** Lëndimet e përditshme (rrëshqitjet, ngritja e peshave, normat e lëndimeve, gati-ngjarjet), jo sistemet e
  sigurisë në përgjithësi. Vëllimet 1–18 nuk e trajtonin. MR nr. 63, 87, 99 dhe 100 kishin burime të lexuara të plota.
  MR nr. 15 e ka renditjen 30%/17% si grafik, ndaj këtu hyn vetëm si shifër kopertine dhe në tekst.
- **Shifra e kopertinës: 30%.** HSE (2025): rrëshqitjet, pengesat dhe rrëzimet në të njëjtin nivel; peshat 17%.
- **Grafikët.** (1) DGUV, tabela 44: 52,0 / 19,5 / 2,8 / 1,5 / 22,3%. (2) Bell et al. (2019): 3,54 → 1,18 dhe
  2,01 → 2,30. (3) Filtri i HSE-së, burra pranë trupit: 10 / 20 / 25 / 20 / 10 kg. (4) Probst et al. (2008): 3,11
  të raportuara kundrejt 10,90 të paraportuara për 100 punonjës.
- **Kufijtë e pohimeve.** Bell et al. (2008) është krahasim para dhe pas, pa grup kontrolli; "tre spitale" vjen nga
  Chang et al. (2016). 4,32% dhe 3,50% e Coenen-it janë vlerësime modeli. Pohimi i NSC-së për shpërblimet citohet si
  pohim i saj. Rregullat e Britanisë dhe Gjermanisë citohen siç janë, jo si këshillë ligjore. Skenat, protokollet dhe
  karta janë të redaksisë.
- **Burimet.** Të reja, secili me `via` (abstrakti): `injury-probst-2008`, `slips-bell-2008`, `lifting-coenen-2014`.
  Leigh et al. (2004) dhe Verma et al. (2014) u kontrolluan, por u lanë jashtë që faqja e burimeve të mos kalojë
  kufirin. Probst & Estrada (2010) nuk hyri: OpenAlex nuk kishte abstrakt.
- **Lidhjet me faqen.** Esetë: ten-minutes-before-the-shift, 6s-without-a-poster, watch-how-i-do-it-is-not-training,
  ideas-from-the-people-who-do-the-work, kpis-the-team-trusts, the-problem-that-did-not-happen. Mjeti: Risk Assessment
  (`/tools/risk-assessment/`), për Kartën e rrezikut të përditshëm.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| 30% dhe 17%; raportimi rreth gjysma | `hse-accidents-2025` | Ekzistues (MR nr. 100) |
| 164.912; 24,1%; 27,1%; tabela 44; 13.500 / 4.800; 38% / 21% | `slips-dguv-2025` | Ekzistues (MR nr. 100) |
| Tri shtresat; rutinat dobësohen; provat të pakta | `slips-chang-2016` | Ekzistues (MR nr. 100) |
| 1,66 → 0,76 për 100 FTE; −58%; lëngjet 24% | `slips-bell-2008`, DOI 10.1080/00140130802248092 | Abstrakti përputhet |
| 16.949 punonjës; 226 rrethe; 3,54 → 1,18; 2,01 → 2,30; −67% | `slips-bell-2019` | Ekzistues (MR nr. 100) |
| Hapat praktikë dhe harta e pikave të nxehta | `slips-hse-indg225` | Ekzistues (MR nr. 100) |
| 9 RCT, 20.101; OR 1,17 (0,68–2,02); 19.317 | `lifting-verbeek-2011` | Ekzistues (MR nr. 99) |
| 3.597 postarë; 5,5 vjet; 2 × 1,5 orë; njohuri po, teknikë jo | `lifting-martimo-2008` | Ekzistues (MR nr. 99) |
| 8 studime; OR 1,11 për 10 kg; OR 1,09 për 10 ngritje; 4,32% / 3,50% | `lifting-coenen-2014`, DOI 10.1136/oemed-2014-102346 | Abstrakti përputhet |
| §§ 2 dhe 4; Direktiva 90/269/KEE | `lifting-lasthandhabv` | Ekzistues (MR nr. 99) |
| Shmang, vlerëso, ul; filtri 10/20/25/20/10, 5/10/15/10/5, 7/13/16/13/7; pyetjet | `lifting-hse-indg143` | Ekzistues (MR nr. 99) |
| Formula × 200.000; 7 raste, 400.000 orë → 3,5 | `injury-bls-rate-2025` | Ekzistues (MR nr. 87) |
| 2,3; 8,0; 4,8; 2,7 (2024) | `injury-bls-soii-2026` | Ekzistues (MR nr. 87) |
| Ndihma e parë kundrejt qepjes; regjistrimi nuk do të thotë faj | `injury-cfr-1904-2024` | Ekzistues (MR nr. 87) |
| 67%; mbi një e treta; 504 nga 1.131 | `injury-gao-2009` | Ekzistues (MR nr. 87) |
| 38 kontraktorë; 3,11 kundrejt 10,90; 81% kundrejt 47% | `injury-probst-2008`, DOI 10.1037/0021-9010.93.5.1147 | Abstrakti përputhet |
| Përkufizimi; kushtet e raportimit; shpërblimet | `nearmiss-nsc-2013` | Ekzistues (MR nr. 63) |
| 299 studentë; 58,5% kundrejt 39,0% | `nearmiss-tinsley-2012` | Ekzistues (MR nr. 63) |

## Vëllimi 20: Numri me zhurmë, pse shifrat operative lëvizin kur nuk ka ndryshuar asgjë (21 dhjetor 2026)

Për këtë vëllim nuk ka PDF të autorit. U shkrua për faqen drejtpërdrejt në tri gjuhët (`lib/treatise/volumes/20.js`).
Blloku: Operacioni. 32 faqe, gjashtë kapituj, tre grafikë me burim.

### Vendimet

- **Tema.** Rastësia te shifrat që raportohen: kthimi drejt mesatares, vendet e vogla, stina, përmbysja e Simpsonit
  dhe krahasimi i drejtë i vendeve. Vëllimet 1–19 nuk e trajtonin si temë. Vëllimi 6 ka grafikët e kontrollit dhe një
  përmbysje hipotetike (94/110 kundrejt 100/120), Vëllimi 4 grafikët e rrjedhës; ndaj këtu grafikët e kontrollit nuk
  mësohen sërish, dhe përmbysja jepet me të dhëna reale (von Kügelgen). MR nr. 82, 128, 132 dhe 148 kishin burime të
  lexuara të plota.
- **Shifra e kopertinës: 23×.** Kane & Staiger (2002): shkollat më të vogla fituan "Top 25" 23 herë më shpesh se më
  të mëdhatë.
- **Grafikët.** (1) Galton, tabela I: 72,5 → 72,2; 70,5 → 69,5; 68,5 → 68,2; 66,5 → 67,2; 64,5 → 65,8. (2) Kane &
  Staiger, tabela 1: 27,7 / 11,8 / 8,2 / 3,6 / 2,4 / 3,6 / 4,8 / 7,1 / 0 / 1,2. (3) Eurostat, ndërtimi në Gjermani,
  2026, i papërpunuar kundrejt i rregulluar: janar 59,8 / 90,9; mars 98,0 / 93,0; gusht 88,3 / 92,3; tetor
  100,4 / 90,9 (maji u hoq që faqja të mos kalojë kufirin).
- **Kufijtë e pohimeve.** Shumica e shembujve vijnë nga shëndetësia, arsimi dhe ekonomia; faqet e thonë. Përqindjet e
  Eurostat-it janë llogari të redaksisë dhe muajt e fundit rishikohen. Te von Kügelgen shënohet se rastet e konfirmuara
  varen nga testimi. Kartat te kapitulli VI janë lexim i redaksisë, jo rregullat e Spiegelhalter-it. Skenat,
  protokollet dhe karta janë të redaksisë.
- **Burimet.** Të reja, secili me `via` (abstrakti): `noise-barnett-2005`, `noise-spiegelhalter-2005`. Barnett et al.
  (2005) nuk hyri te MR nr. 82 sepse teksti i plotë nuk u hap; këtu përdoret vetëm abstrakti.
- **Lidhjet me faqen.** Esetë: a-bad-day-or-a-problem, when-the-dashboard-turns-red-before-you,
  kpis-do-not-improve-in-excel, when-the-data-is-not-enough, instinct-and-the-number, the-report-that-gets-read.
  Mjeti: Site Compare (`/tools/site-compare/`), për Kartën e kontrollit të numrit.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Instruktorët e fluturimit; lavdërimi dhe kritika | `rtm-kahneman-2002` | Ekzistues (MR nr. 82) |
| 930 fëmijë; dy të tretat; tabela I | `rtm-galton-1886` | Ekzistues (MR nr. 82) |
| Kthimi drejt mesatares te studimet para-pas | `rtm-morton-torgerson-2003` | Ekzistues (MR nr. 82) |
| Kthimi drejt mesatares si dukuri statistikore; si llogaritet | `noise-barnett-2005`, DOI 10.1093/ije/dyh299 | Abstrakti përputhet |
| +8,28; 1.417 / 945 / 472 dollarë | `rtm-linden-2013` | Ekzistues (MR nr. 82) |
| 23 herë; 27,7%; të dhjetat; 74%; mesataret e viteve; klasat e madhësisë | `small-kane-2002` | Ekzistues (MR nr. 128) |
| De Moivre 1730; rrënja katrore | `small-wainer-2007` | Ekzistues (MR nr. 128) |
| Ligji i numrave të vegjël | `small-tversky-1974` | Ekzistues (MR nr. 128) |
| Hartat e vlerësimeve | `small-gelman-1999` | Ekzistues (MR nr. 128) |
| Udhëzimet për rregullimin sezonal | `season-ess-2024` | Ekzistues (MR nr. 148) |
| 100,9 → 59,8 (−40,7%); 92,1 → 90,9 (−1,3%); seria 2026 | `season-eurostat-copr-2026` | Ekzistues (MR nr. 148) |
| 0,2% → 1,8% | `season-rudebusch-2015` | Ekzistues (MR nr. 148) |
| Nëntor 2008 – mars 2009; pak mbi 100.000 | `season-wright-2013` | Ekzistues (MR nr. 148) |
| 4,4% (357/8.026) / 2,3% (1.023/44.672); grupmoshat; 18,4% / 3,2% | `simpson-vonkugelgen-2021` | Ekzistues (MR nr. 132) |
| Përmbysja dhe paradoksi; back-door; ndonjëherë asnjëra tabelë | `simpson-pearl-2014` | Ekzistues (MR nr. 132) |
| Standardizimi; 100.000; 79%; renditja nuk ndryshon ndjeshëm | `simpson-eurostat-2013` | Ekzistues (MR nr. 132) |
| Grafiku hinkë; kufijtë si te grafikët e kontrollit; shmang renditjen e rreme | `noise-spiegelhalter-2005`, DOI 10.1002/sim.1970 | Abstrakti përputhet |

## Vëllimi 21: Makina që ndalet, ku shkon koha e pajisjeve dhe si ndalet një makinë në mënyrë të sigurt (21 dhjetor 2026)

Për këtë vëllim nuk ka PDF të autorit. U shkrua për faqen drejtpërdrejt në tri gjuhët (`lib/treatise/volumes/21.js`).
Blloku: Operacioni. 32 faqe, gjashtë kapituj, katër grafikë me burim.

### Vendimet

- **Tema.** Koha dhe siguria e makinave: OEE dhe humbjet e paregjistruara, si prishen pjesët, riparimet që sjellin
  prishje, bllokimi me dryn. Vëllimet 1–20 nuk e trajtonin; Vëllimi 12 përmend "lockout" vetëm si ndërprerje 10
  sekondash. MR nr. 48, 105 dhe 150 kishin burime të lexuara të plota; këtu bashkohen dhe shtohen katër studime.
- **Shifra e kopertinës: 58,8%.** Bulzacchelli et al. (2008): bllokimi nuk u provua as në të paktën 58,8% të ngjarjeve
  vdekjeprurëse të shqyrtuara.
- **Grafikët.** (1) Hedman et al. (2016): 85 (ideali i Nakajima-s) / 74 / 70 / 65 / 59. (2) Nowlan & Heap, ekspozita
  2·13: A 4, B 2, C 5, D 7, E 14, F 68. (3) Ekspozita 3·3, JT8D-7: 1.193 / 718 / 594 / 552 për milion orë. (4) Parker
  et al. (2016): ndërprerës 88 → 92; program 55 → 76; procedura 8 → 33 (pikë, jo pjesë punishtesh; rreshti i mbrojtëseve
  në pikën e punës u hoq që faqja të mos kalojë kufirin).
- **Kufijtë e pohimeve.** Ideali 85% citohet përmes Bengtsson et al., jo nga libri i Nakajima-s, që nuk u pa. Te
  Hedman shënohet se 100% ishte vlera e paracaktuar. Nowlan & Heap janë pjesë avionësh të një linje ajrore. Te Parker
  pikët janë pjesë e pikave të listës, dhe studimi nuk ka grup kontrolli. Bulzacchelli (2007): asnjë provë se standardi
  uli vdekjet, jo prova se nuk punon. Rregullat citohen si përmbledhje, jo si këshillë ligjore. Shembulli i turnit
  (77,1%) dhe skenat, protokollet dhe karta janë të redaksisë.
- **Burimet.** Të reja, secili me `via` (abstrakti): `stops-bulzacchelli-2007`, `stops-bulzacchelli-2008`,
  `stops-hobbs-2002`, `stops-hobbs-2003`.
- **Lidhjet me faqen.** Esetë: the-minute-in-the-report, who-got-the-time-back, when-nothing-goes-wrong,
  while-the-paint-dries, decisions-you-cannot-undo, i-should-know-this-by-now. Mjeti: Maintenance Planner
  (`/tools/maintenance-planner/`), për Kartën e ndalimit të makinës.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| Përkufizimet; gjashtë humbjet; 884 makina, 23 kompani; 65 / 70 / 74 / 59; 702 dhe 796 nga 884; ≈19%; ≈90% | `oee-hedman-2016` | Ekzistues (MR nr. 48) |
| 90 × 95 × 99 = 85%, "world-class"; 25 drejtues, 55,32% kundrejt 60%; 20% saktë | `oee-bengtsson-2022` | Ekzistues (MR nr. 48) |
| Rreth 20 raste; rreth 55%; humbjet e performancës | `oee-ljungberg-1998` | Ekzistues (MR nr. 48, abstrakti) |
| 98 kompani, 2006–2012; efikasiteti operacional i pari | `oee-ylipaa-2017` | Ekzistues (MR nr. 48, abstrakti) |
| Masa më e gjerë me kohën e paplanifikuar | `oee-muchiri-pintelon-2008` | Ekzistues (MR nr. 48) |
| Modelet A–F; 11% / 89%; 339 / 7; 66.000 / mbi 4 milionë; katër detyrat; vdekshmëria e hershme; JT8D-7; 135 / 166 | `rcm-nowlan-heap-1978` | Ekzistues (MR nr. 105) |
| 77–92%; "Run-to-Failure (RTF) is a conscious decision" | `rcm-nasa-2008` | Ekzistues (MR nr. 105) |
| 619 ngjarje; 96%; harresat–lodhja; shkeljet–presioni i kohës | `stops-hobbs-2003`, DOI 10.1518/hfes.45.2.186.27244 | Abstrakti përputhet |
| 99 gabime, 72 mekanikë, 25 të vëzhguar; shkathtësi > rregull > njohuri | `stops-hobbs-2002`, DOI 10.1080/00140130110116100 | Abstrakti përputhet |
| Butonat nuk janë izolim; etiketat; radha; dryni i hiqet nga kush e vuri; 1989 | `lockout-osha-1910-147` | Ekzistues (MR nr. 150) |
| Ndalimi emergjent nuk është izolim; ndërprerje e sigurt; dryna të shumëfishtë | `lockout-hse-l22-2014` | Ekzistues (MR nr. 150) |
| § 8(5), § 10(3) | `lockout-betrsichv` | Ekzistues (MR nr. 150) |
| 10–20%; 17 nga 56; 499 dhe 125; presioni; përzierësja e kompostit 2003 | `lockout-euosha-2010` | Ekzistues (MR nr. 150) |
| 1984–1997; zënia mes pjesëve; përzierëse dhe transportierë; ≥58,8% | `stops-bulzacchelli-2008`, DOI 10.1002/ajim.20630 | Abstrakti përputhet |
| −4,59% në vit; +0,05 për 100.000 (−0,14 deri 0,25); asnjë provë | `stops-bulzacchelli-2007`, DOI 10.1136/ip.2007.015677 | Abstrakti përputhet |
| 160 punishte; 1.912 makina; 88 → 92; 8 → 33; 55 → 76; 42 nga 105; pa grup kontrolli | `lockout-parker-2016` | Ekzistues (MR nr. 150) |

## Vëllimi 22: Dhoma ku ndodh puna, nxehtësia, të ftohtit, zhurma, drita dhe dridhjet në operacionet e përditshme (21 dhjetor 2026)

Për këtë vëllim nuk ka PDF të autorit. U shkrua për faqen drejtpërdrejt në tri gjuhët (`lib/treatise/volumes/22.js`).
Blloku: Operacioni. 32 faqe, gjashtë kapituj, gjashtë grafikë me burim.

### Vendimet

- **Tema.** Mjedisi fizik i punës: nxehtësia jashtë valëve të nxehtit, puna në të ftohtë, zhurma, ndriçimi, dridhjet
  dorë-krah dhe dallimi mes së maturës dhe së ndierës. Vëllimet 1–21 nuk e trajtonin (nxehtësia, zhurma dhe luksët
  përmenden vetëm rastësisht). MR nr. 84, 94, 140, 155 dhe 165 kishin burimet; këtu bashkohen.
- **Shifra e kopertinës: 80%.** ILO (2024): tetë në dhjetë lëndime në punë të lidhura me nxehtësinë e tepërt ndodhën
  jashtë valëve të nxehtit (2020).
- **Grafikët.** (1) ILO (2024), tabela 4: 92,9 / 83,6 / 74,7 / 71,0 / 70,0 / 29,0. (2) Farbu et al. (2019): 16 / 8 / 20
  / 40. (3) DGUV, BK 2301: 7.609 / 8.897 / 9.819. (4) ASR A3.4: 1.000 / 750 / 500 / 300 / 150 / 50 luks. (5) Zakerian
  et al. (2018): 0,33 → 0,50; 0,33 → 0,59; 0,25 → 0,34. (6) HSE L140: 3 orë / 45 min / 7 min deri te 2,5 m/s².
- **Kufijtë e pohimeve.** Shifra 2,41 miliardë dhe meta-analiza e Fatima et al. raportohen nga ILO, jo të lexuara
  drejtpërdrejt. Krahasimi në minus 20 °C dhe 657 dëmshpërblimet vijnë nga studime që citon Mäkinen & Hassi. Farbu janë
  studime vëzhgimore nga veriu i Norvegjisë, jo dhoma frigoriferike. 40% e sëmundjeve profesionale është llogaritje e
  redaksisë (9.819 / 24.340). Shembulli 4 orë në 88 dB(A) është llogaritje e redaksisë me rregullin e 3 dB. Zakerian
  është i vogël dhe pa grup kontrolli; Ferreira testoi punë me ekran. Rregullat citohen si përmbledhje, jo këshillë
  ligjore. Skenat, protokollet dhe karta janë të redaksisë.
- **Burimet.** Asnjë i ri; të gjitha 18 ekzistonin. `light-bao-2021` u la jashtë që faqja e burimeve të mbetet në 18.
- **Lidhjet me faqen.** Esetë: whose-twenty-minutes, can-i-pop-out-for-bread, do-i-have-to-explain-it-again,
  the-second-time, ill-finish-it-for-you, then-why-did-you-call-me. Mjeti: Risk Assessment (`/tools/risk-assessment/`),
  për Kartën e kontrollit të dhomës.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| 2,41 miliardë (71%); 22,85 milionë lëndime; 18.970 vdekje; 9 nga 10 ekspozime, 8 nga 10 lëndime jashtë valëve; +1% për °C, +17,4%; tabela 4 | `heat-ilo-2024` | Ekzistues (MR nr. 84) |
| Përshtatja 6–7 ditë; humbet pas fundjave të gjatë; 20% ditën e parë, +20% në ditë; nuk i vënë re simptomat | `heat-euosha-2023` | Ekzistues (MR nr. 84) |
| 26 °C; mbi 26 duhet, mbi 30 detyrueshme, teknike dhe organizative para personaleve; mbi 35 jo e përshtatshme; 21 °C dhoma e pushimit | `heat-asr-a35` | Ekzistues (MR nr. 84 dhe 165) |
| +10 °C; 2–3 s në metal ≤ −15 °C; +3% për kg, +4% për shtresë; OR 4,8 (64 dhe 58); 1 °C; −12 °C me erë > 4,5 m/s, 657 | `cold-makinen-2009` | Ekzistues (MR nr. 165) |
| 6.533; 779; 92 / 635 / 52; OR 1,57 dhe 3,90; qafa 13% → 35%; 16 / 8 / 20 / 40 | `cold-farbu-2019` | Ekzistues (MR nr. 165) |
| 2.347; IRR 1,15 | `cold-farbu-2021` | Ekzistues (MR nr. 165) |
| +15 °C (DIN 33403-5); +12 °C punë e rëndë; −25 °C kontroll mjekësor i detyrueshëm | `cold-dguv-faq` | Ekzistues (MR nr. 165) |
| Qelizat me qime nuk rigjenerohen; +3 dB dyfish, +10 dB dhjetëfish | `noise-basner-2014` | Ekzistues (MR nr. 94) |
| 80 / 85 / 87 dB(A); kufiri me mbrojtësen, vlerat e veprimit pa të | `noise-directive-2003-10` | Ekzistues (MR nr. 94) |
| Transpozimi gjerman; 0,8 m/s² për boshtin vertikal | `noise-laermvibrationsarbschv` | Ekzistues (MR nr. 94 dhe 140) |
| 7.609 / 8.897 / 9.819; 20.228 të dyshuara; 24.340 gjithsej; 340 pensione; BK 2103 = 52, BK 2104 = 23 | `noise-dguv-bk-2026` | Ekzistues (MR nr. 94 dhe 140) |
| 50 / 150 / 300 / 500 / 750 / 1.000 luks; 0,6 × mesatarja; 15 luks brenda 0,5 s; riparim pa vonesë | `light-asr-a34-2023` | Ekzistues (MR nr. 155) |
| Rreziku shihet më shpejt; përkulja; mesatarja fsheh pikat e errëta; stilolapsi dhe pasqyra | `light-hse-hsg38-1997` | Ekzistues (MR nr. 155) |
| 16 operatorë, turne 12-orëshe; < 300 luks; 230 → 415, 153 → 350; 0,33 → 0,50 / 0,59; 0,25 → 0,34 | `light-zakerian-2018` | Ekzistues (MR nr. 155) |
| 48 të rritur; 300 dhe 500 luks (270 / 511); pa përfitim të matshëm | `light-ferreira-2026` | Ekzistues (MR nr. 155) |
| Kufiri nuk është objektiv; nën vlerën e veprimit jo domosdo e sigurt; ±20%; pikët 100 / 400; 385 + 145 = 530 → 243; dorezat; 6 muaj; 3 orë / 45 / 7 min | `vibration-hse-l140-2019` | Ekzistues (MR nr. 140) |
| 220.000 dhe 300.000 raste; pa trajtim të kënaqshëm | `vibration-palmer-bovenzi-2015` | Ekzistues (MR nr. 140) |
| 2,5 dhe 5 m/s² dorë-krah; 0,5 dhe 1,15 gjithë trupi | `vibration-directive-2002-44` | Ekzistues (MR nr. 140) |

## Vëllimi 23: Çfarë shpërblen shpërblimi, stimujt, objektivat dhe merita në operacionet e përditshme (21 dhjetor 2026)

Për këtë vëllim nuk ka PDF të autorit. U shkrua për faqen drejtpërdrejt në tri gjuhët (`lib/treatise/volumes/23.js`).
Blloku: Operacioni. 32 faqe, gjashtë kapituj, shtatë grafikë me burim.

### Vendimet

- **Tema.** Stimujt në praktikë: paga me copë, pagesa e vogël që prish, rrota e objektivave, përtacia shoqërore, detyrat
  pa shpërblim dhe merita për idetë. Vëllimet 1–22 nuk e trajtonin (as "ratchet", as paga me copë, as përtacia
  shoqërore). MR nr. 113, 154, 157, 158 dhe 167 kishin burimet; këtu bashkohen.
- **Shifra e kopertinës: −19%.** Bellemare & Shearer (2014): produktiviteti, me kontrollet për mbjellësin dhe motin, kur
  u njoftua se tarifa do të rritej nëse prodhimi mbetej i ulët.
- **Grafikët.** (1) Gneezy & Rustichini: 28,4 / 23,1 / 34,7 / 34,1. (2) Mbledhja: 238,67 / 219,33 / 153,67. (3) Bandiera
  et al.: 5,01 → 7,98 kg/orë. (4) Bellemare & Shearer, tabela 1: 1.667 → 1.566; 1.821 → 1.246. (5) Latané et al.: 100 /
  71 / 51 / 40. (6) Babcock et al.: 37,5 / 24,7 / 7,0 / 2,6. (7) Sarsons et al.: 9,5 / 15,5; 7,4 / 4,7; 7,8 / 1,8.
- **Kufijtë e pohimeve.** Te Lazear, 2,69 → 3,23 janë mesatare të papërpunuara; 36% është vlerësimi me efektet e muajit
  dhe vitit, 20% për të njëjtin montues; një gabim i draftit (44%) u ndreq para publikimit. Gneezy: 0 kundrejt 0,1 ka
  p = 0,0875. Bellemare: rënia e papërpunuar në parcelën e shkurtër nuk ishte e rëndësishme. Brahm & Poblete: p = 0,07
  njëanësh, 0,14 dyanësh. Te Indjejikian merret vetëm abstrakti për rrotën dhe 54%. Mjediset janë larg hoteleve dhe
  depove, dhe faqja e metodës e thotë. JArbSchG § 23(2) ka përjashtim vetëm për punën në grup kur e kërkon formimi.
- **Burimet.** Asnjë i ri; të gjitha 18 ekzistonin. Burimet e numrit për objektivat e rrumbullakëta u lanë jashtë.
- **Lidhjet me faqen.** Esetë: what-a-mistake-costs, the-price-of-a-hard-decision, the-sentence-after-the-meeting,
  the-manager-in-the-middle, who-is-next-in-line, when-i-speak-first. Mjeti: KPI Diagnostic (`/tools/kpi-diagnostic/`),
  për Kartën e kontrollit të shpërblimit.

### Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
|---|---|---|
| 3.707 montues, 19 muaj; 2,69 → 3,23; 44,48 → 35,23 dollarë; 36% dhe 20%; +6,6%; sëmundja −60%; 1,41 → 1,58; xhami i thyer; "një pikë e vetme" | `piece-lazear-1996` | Ekzistues (MR nr. 113) |
| 142 mbledhës, 108 ditë, 2002; 5,01 → 7,98; ≥ 50%; −12% për kg; −21% me pesë miq; shkurret e larta; cilësia 15% → 12% | `piece-bandiera-2005` | Ekzistues (MR nr. 113) |
| 160 studentë, 50 pyetje; 28,4 / 23,1 / 34,7 / 34,1; p = 0,0875; 46 nga 53; 238,67 / 153,67 / 219,33 | `piece-gneezy-1998` | Ekzistues (MR nr. 113) |
| § 23(1) puna me copë e ndaluar; § 23(2); § 2 të rinjtë 15–17 | `piece-jarbschg-23` | Ekzistues (MR nr. 113) |
| Qershor 2010; 16 → 20 cent; 15 dhe 8 mbjellës; tabela 1; −19% / −15,25% / −39,6%; dita e parë; angazhimi dhe rotacioni | `ratchet-bellemare-2014` | Ekzistues (MR nr. 158) |
| 53 shitës; 55%; ±15% gusht–shtator 2013; 13–100%, mesatarisht 60%; −10,4% / +7,3%; p = 0,07; viti i parë | `ratchet-brahm-2018` | Ekzistues (MR nr. 158) |
| 666 njësi, maj–korrik 2009; 54%; firmat e mira rrallë e ngrenë pas tejkalimit | `ratchet-indjejikian-2014` | Ekzistues (MR nr. 158) |
| 2 / 4 / 6: 71 / 51 / 40%; 82 / 74% dhe 66 / 36%; gjysmë koordinim, gjysmë përtaci | `loafing-latane-1979` | Ekzistues (MR nr. 154) |
| 78 studime, 163 krahasime, 79%, d = 0,44; vlera e detyrës; miqtë dhe shokët e skuadrës; terreni më i vogël | `loafing-karau-williams-1993` | Ekzistues (MR nr. 154) |
| 42 pjesëmarrës; 4,23 kundrejt 3,30; e njëjta përpjekje e vetëvlerësuar | `loafing-cymek-2023` | Ekzistues (MR nr. 154) |
| 136 kanotierë; 288,4 W vetëm dhe në tetëshe; asnjë efekt i qëndrueshëm | `loafing-gavala-2026` | Ekzistues (MR nr. 154) |
| 3.271; 7,0% / 2,6%; 24,7% / 37,5%; 3,4 / 2,3 (+48%); 2,67 / 2,71; 76% / 51%; radha ose shorti | `chores-babcock-2017` | Ekzistues (MR nr. 157) |
| 160 studentë; hendeku në kërkesa mbeti; gjobat 18,9 / 6,4 cent | `chores-babcock-backlash-2017` | Ekzistues (MR nr. 157) |
| 1.401 profesorë; +1,28 veprimtari, 0,91 brenda; 0,6 orë në javë (anketa 2014, 143 institucione) | `chores-guarino-2017` | Ekzistues (MR nr. 157) |
| 154 studentë; 99%; 30% (rastësia 25%); merita 42,3% / 29,5%; këshilla për emrin | `credit-masters-waage-2024` | Ekzistues (MR nr. 167) |
| 9.778 ekipe, 128.859 vetë; 2,1% / 4,2% | `credit-ross-2022` | Ekzistues (MR nr. 167) |
| 73% / 52%; +9,5 / +15,5; +7,4 / +4,7; +7,8 / +1,8 | `credit-sarsons-2021` | Ekzistues (MR nr. 167) |
| CRediT, 14 lloje; një e treta deri në dy të tretat mosmarrëveshje | `credit-holcombe-2020` | Ekzistues (MR nr. 167) |

## Si shtohet një vëllim

`lib/treatise/volumes/NN.js` me `number`, `numeral`, kapitujt si faqe të tipit `chapter` me faqet e tyre (`layer`:
`scene`, `concept`, `protocol`), burimet te `lib/weekly/sources.js`, pastaj `node scripts/treatise.mjs NN` dhe
`node scripts/thumbnails.mjs`. Çdo faqe kontrollohet në tri gjuhët që të mos kalojë kutinë e poshtme (DE del ~15% më e
gjatë se EN).
