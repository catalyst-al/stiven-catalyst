# Management Review Nr. 153 · Buxheti që përsërit vitin e kaluar

Blloku: Strategjia. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/153.js`.

Çfarë u lexua dhe si (18 dhjetor 2026):

- **Hall, Lovallo & Musters (2012)**, "How to put your money where your strategy is", McKinsey Quarterly, mars 2012:
  mckinsey.com nuk u përgjigj (afat i kaluar, 503), ndaj teksti i plotë u lexua në kopjen e faqes së karrierës
  karriere.mckinsey.de. U lexua i gjithi, me shënimet. Ekspozitat janë figura dhe nuk u lexuan; asnjë shifër nuk merret
  prej tyre. Kërkim i një firme konsulence, pa recension shkencor; faqja 3 e thotë. Pa `via`.
- **Liebman & Mahoney (2013)**, "Do Expiring Budgets Lead to Wasteful Year-End Spending? Evidence from Federal
  Procurement", NBER Working Paper 19481: PDF-ja e NBER-it ktheu 403, ndaj u lexua kopja e Harvard Kennedy School
  (RWP13-038, tetor 2013, 33 faqe). U lexuan hyrja, të dhënat, seksionet për nxitimin e fundvitit, cilësinë e projekteve
  të IT-së, bartjen në Departamentin e Drejtësisë dhe modeli me politikat e ndërmjetme; shtojcat vetëm u shfletuan.
  Versioni i botuar (American Economic Review 107(11), 2017) nuk u lexua. Pa `via`.
- **Lindlbauer, Kor & Singh (2025)**, "Unpacking the inertia in resource allocation adjustments of multi-business
  firms", Strategic Management Journal (doi:10.1002/smj.3722): versioni i botuar me qasje të hapur nga depoja e
  Universitetit të Kembrixhit, 53 faqe. U lexuan hyrja, teoria, metoda, rezultatet, provat e qëndrueshmërisë,
  diskutimi dhe përfundimi. Pa `via`.

Nuk u përdor: Bardolet, Fox & Lovallo (2011, Strategic Management Journal) për ndarjen e barabartë të kapitalit, Wiley
ktheu 403; Jones et al. (2009) mbi buxhetet publike, HAL kërkoi sfidë kundër robotëve; një studim i vitit 2021 për
buxhetin me bazë zero, Wiley ktheu 403; një faqe universitare nga Sidnei pas sfidës së Cloudflare. Asnjë shifër prej
tyre. Lovallo et al. (2020) jepet vetëm siç e raportojnë Lindlbauer, Kor & Singh ("98–99% e firmave"). Emrat e
kompanive që përmend Hall et al. (dhe drejtuesve të tyre) nuk përdoren; numri flet për "një firmë në artikull".

Nuk përsëritet: kostot e humbura dhe projekti që nuk ndalet janë te Nr. 133, buxhetet dhe parashikimet e projekteve te
Nr. 74, strategjia në një faqe te Nr. 33, strategjia që humbet në mes te Nr. 3. Asnjë numër dhe asnjë vëllim i traktatit
nuk trajton ndarjen vjetore të buxhetit ose nxitimin e fundvitit (u kontrollua me grep për "budget", "reallocat",
"year-end", "Lovallo", "Liebman" te `lib/weekly/issues/`, `lib/weekly/sources.js` dhe `lib/treatise/volumes/`). Efekti
"ratchet" lihet jashtë, për të mos u përplasur me Nr. 158.

Lidhjet: mjeti `/tools/hoshin-kanri/` (`src/_data/hoshinKanri.json`): lidh objektivat e mëdha për 3–5 vjet me objektivat
vjetore, prioritetet e përmirësimit ("Fewer is better: what is not here is not this year's work."), metrikat me pikën e
nisjes dhe synimin, dhe njerëzit ("Each priority needs one primary owner"). Mjeti nuk mban para; faqja 8 e thotë dhe e
quan përdorimin për bisedat e buxhetit sugjerim të redaksisë. Numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: emrat e autorëve të Lindlbauer et al. u korrigjuan sipas faqes së parë
(Niklas M. Lindlbauer, Yasemin Y. Kor, Kulwant Singh). "Më shumë rishpërndarje sjell kthime më të larta" u kufizua: në
periudha nën tre vjet, ata që lëviznin më shumë fituan më pak (shënimi i faqes 3). "Kostoja e fundvitit" nuk jepet si
humbje e matur në dollarë; jepet si cilësi më e ulët e vlerësuar dhe si fitim i modeluar nga bartja. Rezultati i
Departamentit të Drejtësisë jepet me paralajmërimin e autorëve për një agjenci të vetme. Ndikimi i konkurrencës nuk u
dha si efekt: "we conclude that Hypothesis 2b is not supported."

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| 1.616 kompani të listuara në SHBA me të paktën dy industri, Compustat | Hall et al. 2012 | U konfirmua: "We used Compustat data on 1,616 US-listed companies with operations in a minimum of two distinct four-digit Standard Industrial Classification (SIC) codes." |
| Një e treta e bizneseve: korrelacion 0,99 me vitin e kaluar; 0,92 në gjithë ekonominë | Hall et al. 2012 | U konfirmua: "For one-third of the businesses in our sample, the amount of capital received in a given year was almost exactly that received the year before—the mean correlation was 0.99."; "For the economy as a whole, the mean correlation across all industries was 0.92" |
| E treta e sipërme lëvizi 56%; +30% kthime vjetore për aksionarët | Hall et al. 2012 | U konfirmua: "the top third of our sample, shifting an average of 56 percent of capital across business units over the entire 15-year period—earned, on average, 30 percent higher total returns to shareholders (TRS) annually than companies in the bottom third" |
| Nën tre vjet, kthime më të ulëta | Hall et al. 2012 | U konfirmua: "over time spans of less than three years, companies that reallocated higher levels of resources delivered lower shareholder returns than their more stable peers did" |
| Loja me drejtues: gjysma pa ndarjen e vitit të kaluar | Hall et al. 2012 | U konfirmua: "Half of the group also received details of the previous year's capital allocation."; "Those without last year's capital budget all allocated resources in a range that optimized for the expected outlook in market growth and returns." |
| Spiranca, humbjet dy herë, politika | Hall et al. 2012 | U konfirmua: "last year's budget allocation often serves as a ready, salient, and justifiable anchor"; "losses typically hurt us at least twice as much as equivalent gains give us pleasure"; "anyone who wins less than he or she did last year is invariably seen as weak" |
| Katër veprimtari: mbjellje, ushqyerje, krasitje, korrje | Hall et al. 2012 | U konfirmua: "four fundamental activities: seeding, nurturing, pruning, and harvesting"; "Nurturing involves building up an existing business through follow-on investments"; "Pruning takes resources away from an existing business"; "harvesting is selling whole businesses that no longer fit" |
| Ndryshim i vogël te mbjellja e korrja; 170% te ushqyerja e krasitja; gjysma e rishpërndarjes | Hall et al. 2012 | U konfirmua: "little overall difference between the seeding and harvesting behavior"; "a 170 percent difference in activity levels between high and low reallocators when it came to the combination of nurturing and pruning"; "these two represent half of all corporate reallocation activity" |
| Spiranca të pavarura: rritja e tregut, pjesa, krahasimet | Hall et al. 2012 | U konfirmua: "deriving targets from market growth and market share data or leveraging benchmarking analysis of competitors" |
| "A do ta blinim sot?" | Hall et al. 2012 | U konfirmua: "annually ask whether they would choose to invest in a business if they didn't already own it" |
| 5% jashtë procesit vjetor | Hall et al. 2012 | U konfirmua: "gave its CEO sole discretion to allocate 5 percent of the company's capital outside of the traditional bottom-up annual capital allocation process" |
| 14,6 milionë kontrata, 2,6 trilionë dollarë | Liebman & Mahoney 2013 | U konfirmua: "the timing of 14.6 million purchases, totaling $2.6 trillion in government expenditure" |
| Java e fundit: 8,7% kundrejt 1,9%; 4,9 herë mesatarja javore | Liebman & Mahoney 2013 | U konfirmua: "If procurement spending were uniformly distributed over the year, 1.9 percent of spending would occur in each week on average."; "8.7 percent of spending occurs in the last week of the year"; "4.9 times higher than the rest-of-the-year weekly average" |
| Pothuajse në çdo agjenci të madhe | Liebman & Mahoney 2013 | U konfirmua: "occurring in nearly all of the major government agencies" |
| Mirëmbajtja, mobilimi, IT-ja | Liebman & Mahoney 2013 | U konfirmua: "year-end spending is more pronounced for maintenance and repair of buildings, furnishings and office equipment, and I.T." |
| IT: 686 projekte, 130 miliardë; 12,3% në javën e fundit | Liebman & Mahoney 2013 | U konfirmua: "the quality of $130 billion in information technology (I.T.) projects"; "the last week accounts for 12.3 percent of spending"; 686 projekte te përshkrimi i të dhënave |
| Cilësia: 48,7% kundrejt 8,6% në dy kategoritë më të këqija | Liebman & Mahoney 2013 | U konfirmua: "5.7 times more likely to have an overall rating in the bottom two categories (48.7 percent versus 8.6 percent)" |
| Vlerësimi nga drejtuesit e informacionit | Liebman & Mahoney 2013 | U konfirmua: "a categorical index that combines assessments from agency chief information officers (CIOs) with data on cost and timeliness" |
| Vonesa dhjetë javë: +2 pikë nga rreth 27% | Liebman & Mahoney 2013 | U konfirmua: "a delay of ten weeks ... raises the share of spending in the last quarter by 2 percentage points from a base of about 27 percent" |
| Drejtësia: deri në 4%, deri në pesë vjet, që nga 1992 | Liebman & Mahoney 2013 | U konfirmua: "special authority to roll over up to 4 percent of annual revenue into a fund that could be used for up to five years on I.T."; viti 1992 te i njëjti paragraf |
| 8,5% → 12,1% te të tjerat; 9,3% → 3,4% te Drejtësia; −9,5 pikë | Liebman & Mahoney 2013 | U konfirmua: "at other agencies 8.5 percent of non-I.T. ... 12.1 percent of spending occurs in the last week"; "At DOJ, the fraction of non-I.T. spending ... is 9.3 percent"; "At DOJ, only 3.4 percent of I.T. spending occurs in the last week"; "a decline of 9.5 percentage points" |
| 15 projekte, një në javën e fundit; një agjenci e vetme | Liebman & Mahoney 2013 | U konfirmua: teksti i seksionit për Drejtësinë (15 projekte të IT-së, një nga java e fundit) dhe paralajmërimi i autorëve për bazën e një agjencie |
| 13%, 87 cent për dollar | Liebman & Mahoney 2013 | U konfirmua: "a compensating variation to the agency of 13 percent. In other words, Congress could provide the agency 87 cents on the dollar" |
| Afati dy muaj 66%; buxheti dyvjeçar 70% | Liebman & Mahoney 2013 | U konfirmua: "a two-month grace period achieves 66 percent"; "Two-year budget cycles achieve 70 percent of the gains from full rollover" |
| Paratë e pashpenzuara si shenjë e nevojës më të vogël | Liebman & Mahoney 2013, shënimi 2 | U konfirmua: "unspent funding may not only represent a lost opportunity but can also signal a lack of need to budget-setters, decreasing funding in future budget cycles" |
| 340 firma, 2.715 vite-firmë, 2001–2017 | Lindlbauer et al. 2025 | U konfirmua: "our final dataset comprises 2715 firm-year observations from 340 multi-business firms"; periudha te seksioni i të dhënave |
| Matja: ndryshimi absolut vjetor i raportit të investimeve, i peshuar | Lindlbauer et al. 2025 | U konfirmua: "we calculate the absolute annual percentage point change in the capital expenditure ratio for each SBU"; raporti i rregulluar për industrinë dhe pesha sipas aseteve te i njëjti seksion |
| −14,7%, rreth 29,0 milionë dollarë | Lindlbauer et al. 2025 | U konfirmua: "the degree of adjustment in resource allocation is reduced by 14.7% when there is a one standard deviation increase in unrelated diversification, which corresponds to a decline of 29.0 million dollars" |
| Moderatorët: 19,7%, 32,7%, 22,8%, 63,5% | Lindlbauer et al. 2025 | U konfirmua: "in more dynamic environments, there is 19.7 percent less reduction"; "recent market entry experience ... a substantial 32.7% less"; "financial slack ... 22.8% less reduction"; "HR slack, there is 63.5% less reduction" |
| 98–99% e firmave (si raportohet) | Lindlbauer et al. 2025 | U konfirmua: "(2020) estimate that approximately 98%–99% of firms would benefit from greater adjustments" |
| Stabiliteti ndonjëherë i dëshirueshëm | Lindlbauer et al. 2025, shënimi 11 | U konfirmua: "stability or inertia in capital allocation can be desirable at certain times or in certain SBUs" |
| Redaksia | | Interpretim i shënuar: `reading: true` te faqet 3 ("Last year's number is not a plan") dhe 6 ("A rule that takes away what is left"), leximi i paragrafit pas katër veprimtarive, dhe karta e faqes 8 si propozim i paprovuar |
