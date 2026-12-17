# Management Review Nr. 143 · Java me katër ditë: çfarë tregojnë provat

Blloku: Strategjia. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/143.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **Autonomy (2023)**, "The results are in: The UK's four-day week pilot" (shkurt 2023; Lewis, Stronge, Kellam, Kikuchi;
  ekipi sasior Schor, Fan, Kelly, Gu; ekipi cilësor Frayne, Burchell e të tjerë): PDF i hapur në autonomy.work, lexuar i
  plotë me tabelat dhe shënimet. Pa `via`.
- **Haraldsson & Kellam (2021)**, "Going Public: Iceland's journey to a shorter working week", Alda & Autonomy (qershor
  2021): PDF i hapur, lexuar i plotë. Alda thotë vetë se "has advocated shortening of working hours since 2011"; prandaj
  numri merr prej tij vetëm fakte përshkruese (kush, sa, kur), jo vlerësimin "resounding/incredible success". Pa `via`.
- **Schiller et al. (2017)**, "The impact of reduced worktime on sleep and perceived stress – a group randomized
  intervention study using diary data", Scandinavian Journal of Work, Environment & Health 43(2): 109–116: PDF i hapur nga
  sjweh.fi, lexuar i plotë me tabelat 3–4. Pa `via`.
- **Backmann et al. (2024)**, "The 4-Day-Week in Germany: First Results of Germany's Trial on Work Time Reduction",
  Intraprenör & Universität Münster: PDF-ja anglisht nga wiwi.uni-muenster.de, lexuar e plotë (versioni gjermanisht u
  shkarkua për krahasim). Pa `via`.
- **Backmann et al. (2026)**, "The 4-Day-Week in Germany: A Follow-Up Two Years After the Start of the Trial",
  Intraprenör & Universität Münster: PDF-ja anglisht, lexuar e plotë. Pa `via`.

Nuk u përdor: **Fan et al. (2025)**, Nature Human Behaviour (provat ndërkombëtare me 141 organizata): artikulli është pas
murit të pagesës; u lexua vetëm abstrakti, prandaj nuk hyri. Rritja e të ardhurave "35%" / "34.5%" kundrejt një periudhe
të mëparshme (raporti britanik) nuk përdoret si shifër në tekst; shënimi i faqes 3 thotë vetëm se nuk përdoret, sepse është
krahasim me një periudhë tjetër dhe me 24 firma. Rënia e punësimeve të reja (3,4 → 2,4), të dhënat e orëve inteligjente
për hapat dhe stresin, dhe shifrat islandeze për kostot (4,2 miliardë ISK) nuk hynë për shkak të vendit. Shifrat e
studimeve të tjera që raportet citojnë (p.sh. Microsoft Japan "40%" te Autonomy) nuk përdoren.

Nuk përsëritet: asnjë numër 1–142 dhe asnjë vëllim i traktatit nuk merret me javën me katër ditë ose shkurtimin e orarit
me të njëjtën pagë (u kërkua "four-day", "Viertage", "katër ditë", "working time reduction", "Iceland", "Schor" në
`lib/weekly/issues/*.js`, `lib/weekly/sources.js`, `lib/treatise/volumes/*.js`). "Takti me katër ditë" te Nr. 53 është
tjetër gjë. Orët shtesë janë te Nr. 102 (shënimi i faqes 3 dhe karta), prodhimi për orë te Nr. 98 (karta), pilotët dhe
eksperimentet te Nr. 69 (faqja 7 dhe karta), mbledhjet te Nr. 13 (faqja 5 dhe karta), orët pa gjumë te Nr. 89 (faqja 6).

Lidhjet: mjeti `/tools/a3-report/` (A3 Report). Te `src/_data/a3Report.json` u kontrolluan kutitë: Background, Current
condition, Target condition ("What does good look like, measured how, by when, and what must not get worse?"),
Root-cause analysis, Countermeasures ("one owner and one date each"), Plan ("Pilot first, then roll out") dhe Follow-up.
Fusha e tretë e kartës ("Çfarë nuk duhet të përkeqësohet") merret nga pyetja e Target condition. Nuk ka ese të autorit për
temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "shumica e punonjësve raportuan më pak stres dhe rraskapitje" u bë "më pak
rraskapitje" (stresi ra vetëm për 39%); "Islanda kaloi në ditë më të shkurtra" u hoq (raporti nuk thotë se shkurtimi u bë
kryesisht duke shkurtuar ditën; flet për orë në javë, 35 ose 36); "klientët pa shërbim" u bë "më pak disponueshmëri për
klientët" (burimi: "limited availability for clients"); rreshti për të ardhurat dhe fitimin thotë "te 12 që i
raportuan", jo te të 41. Përmbledhja e raportit britanik thotë se dorëheqjet "decreased significantly", ndërsa teksti
kryesor thotë "we are unable to say that these three trends are statistically significant"; numri ndjek tekstin kryesor.

## Tabela e fakteve

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| 61 kompani, rreth 2.900 punonjës, qershor–dhjetor 2022 | Autonomy 2023 | U konfirmua: "comprising 61 companies and around 2,900 workers, that took place in the UK from June to December 2022" |
| Dy muaj përgatitje | Autonomy 2023 | U konfirmua: "The design of the trial involved two months of preparation for participants" |
| Paga 100%, shkurtim "i ndjeshëm"; secila firmë modelin e vet | Autonomy 2023 | U konfirmua: "so long as pay was maintained at 100% and employees had a 'meaningful' reduction in work time"; "each company designed a policy tailored to its particular industry" |
| 56 nga 61 vazhdojnë (92%), 18 të përhershme | Autonomy 2023 | U konfirmua: "Of the 61 companies that participated, 56 are continuing with the four-day week (92%), with 18 confirming the policy is a permanent change." |
| 70 u regjistruan, 9 nuk filluan | Autonomy 2023 | U konfirmua: "Initially, 70 companies had signed up to take part in the pilot – however, 9 of these did" not begin |
| 38 → 34 orë në javë | Autonomy 2023 | U konfirmua: "work time declined, from 38 hours per week on average to 34" |
| 4,86 → 4,52 ditë; punë e vogël në ditën e pestë | Autonomy 2023 | U konfirmua: "the average number of days worked went from 4.86 to 4.52"; "occasionally carried out modest amounts of work on the fifth day" |
| Të ardhurat +1,4% në 23 firma, të peshuara | Autonomy 2023 | U konfirmua: "rising by 1.4% on average, weighted by company size, across those 23 organisations who gave the data" |
| Dorëheqjet 2 → 0,8 për 100; ditët e sëmundjes dhe personale 2,0 → 0,7 në muaj; jo statistikisht të rëndësishme | Autonomy 2023 | U konfirmua: "we found a decline from 2 to 0.8"; "Those fell from a reported 2.0 in the comparison period to just 0.7 during the trial"; "we are unable to say that these three trends are statistically significant" |
| Studiues nga Boston College dhe Cambridge | Autonomy 2023 | U konfirmua: faqja e autorëve (Schor, Fan, Gu – Boston College; Frayne, Burchell e të tjerë – University of Cambridge) |
| 1.967 nga 2.548 në fillim (77%); 70% e tyre edhe në fund | Autonomy 2023 | U konfirmua: "At baseline, 1967 out of the 2548 employees who received the survey went on to complete it, resulting in a response rate of 77%"; "70% participated in the endpoint survey as well" |
| 71% rraskapitje më e ulët, 22% më e lartë | Autonomy 2023 | U konfirmua: "A significant 71% of employees reported lower levels of burnout, compared to only 22% who registered a higher burnout score." |
| 39% më pak stres, 13% më shumë | Autonomy 2023 | U konfirmua: "While nearly 13% of employees did experience an increase in stress, three times as many (39%) were less stressed" |
| 46% më pak lodhje | Autonomy 2023 | U konfirmua: "46% of employees reported a reduction in fatigue" |
| 40% më pak vështirësi me gjumin | Autonomy 2023 | U konfirmua: "40% saw a reduction in sleep difficulties" |
| 62% ritëm më i shpejtë; 78% pa rritje ngarkese | Autonomy 2023 | U konfirmua: "62% of employees thought their pace of work increased"; "for most employees (78%) there was no significant increase in workload" |
| Intensiteti 3,64 → 3,69 | Autonomy 2023 | U konfirmua: "a small, weakly statistically significant increase in 'average' work intensity ... (from 3.64 to 3.69 on a '1 to 5' scale)" |
| 90% duan të vazhdojnë; 15% asnjë shumë parash | Autonomy 2023 | U konfirmua: "90% replied 'Yes/Definitely want to continue'"; "15% of employees said that no amount of money would induce them to accept a five-day schedule" |
| Katër modelet (dita e pestë për të gjithë, me radhë, sipas departamentit, gjatë vitit) dhe modeli me kusht | Autonomy 2023 | U konfirmua: tabela e llojeve: "Fifth day stoppage", "Staggered", "Decentralised", "Annualised" ("Staff work a 32 hour average working week, calculated on the scale of a year"), "Conditional"; "There was sometimes overlap between these models" |
| Prova në Reikjavik nga 2015, në qeveri nga 2017; mbi 2.500 punonjës; 40 → 35 ose 36 orë pa ulje page | Haraldsson & Kellam 2021 | U konfirmua: "workers moved from a 40-hour to a 35- or 36-hour week, without reduced pay"; "Another trial began between the Icelandic government and BSRB in 2017"; "would eventually encompass more than 2,500 staff members" |
| Prova e qeverisë me vende pune kontrolli | Haraldsson & Kellam 2021 | U konfirmua: "around 440 staff members, with 364 in control group workplaces selected for comparison" |
| 86% e popullsisë që punon deri në qershor 2021 | Haraldsson & Kellam 2021 | U konfirmua: "86% of Iceland's working population are now on contracts that have either moved them to shorter working hours, or give them the right to do so in the future" |
| 33 vende pune me short, 580 punonjës, 25% më pak orë, 18 muaj, pagë e plotë, para për punësime | Schiller et al. 2017 | U konfirmua: "Participating workplaces (N=33) were randomized"; "(N=580, 76% women)"; "reduced worktime to 75% with preserved salary during 18 months"; "the workplaces obtained funding for recruiting more staff" |
| 2005–2006 | Schiller et al. 2017 | U konfirmua: "carried out the project in 2005–2006" |
| 8:17 → 6:37 orë në ditë; kontrolli 8:32 → 8:25 | Schiller et al. 2017 | U konfirmua: tabela 3, "Hours (hh:mm) worked per day": ndërhyrja 8:17 / 6:38 / 6:37, kontrolli 8:32 / 8:26 / 8:25 |
| 20% më pak orë sipas ditarëve | Schiller et al. 2017 | U konfirmua: "corresponding to a reduction of 20% between the first and last data collection period" |
| +23 minuta gjumë në ditët e punës | Schiller et al. 2017 | U konfirmua: "sleep duration (+23 minutes)"; "23 minutes extended sleep duration (over the whole period of 18 months)" |
| Edhe në ditët e lira, përveç gjatësisë së gjumit; efekte të vogla 0,03–0,08 | Schiller et al. 2017 | U konfirmua: "The same effects were shown for days off (P<0.006), except for sleep length. Effect sizes were small (Cohen's f2<0.08)"; "0.03–0.08 on workdays" |
| Gjinia, mosha, fëmijët nuk e ndryshuan | Schiller et al. 2017 | U konfirmua: "Adding gender, age, having children living at home ... did not influence the results." |
| Mos zbatohet ku ulet paga; 2,5 orë në javë pa efekt | Schiller et al. 2017 | U konfirmua: "should not be generalized to interventions where salary is not retained"; "a minor reduction of work hours (2.5 hours/week) showed no effect on recovery, fatigue, or well-being" |
| 45 organizata nga 2024; 41 të analizuara | Backmann et al. 2024 | U konfirmua: "In early 2024, 45 organizations ... aimed to trial a four-day-week"; "the remaining 41 organizations" |
| Grupe kontrolli; orë inteligjente | Backmann et al. 2024 | U konfirmua: "Control groups within organizations that did not adopt the 4DW for all employees provided a baseline comparison"; "utilized smartwatches and hair samples" |
| 73% do të vazhdonin (tetor 2024) | Backmann et al. 2024, 2026 | U konfirmua: "73% of organizations stated that they will continue the 4DW beyond the trial"; "In October 2024, 73% of the 41 participating organizations stated" |
| Ditët e sëmundjes ranë edhe te kontrolli; stina | Backmann et al. 2024 | U konfirmua: "while employees self-reported a decrease in absence from work the same applied for the control group, suggesting seasonal differences as the underlying reason" |
| Të ardhurat dhe fitimi: pa ndryshim të rëndësishëm, 12 organizata | Backmann et al. 2024 | U konfirmua: "we received revenue and profit figures from 12 organizations, and our analysis revealed that there were no significant changes" |
| Arsyet e ndalimit | Backmann et al. 2024 | U konfirmua: "excessive workload during the four working days"; "limited availability for clients"; "reduced flexibility in response to unpredictable events, such as equipment breakdowns or delayed supplier deliveries" |
| Masat (shpërqendrimet, proceset, mbledhjet) | Backmann et al. 2024 | U konfirmua: "reducing distractions (65%), optimizing processes (63%), and modifying meeting structures (52%)" (përdoret vetëm në kartë, pa shifra) |
| 40 nga 41 u përgjigjën; 70% me shkurtim, 30% jo (shkurt 2026) | Backmann et al. 2026 | U konfirmua: "Of the 41 organizations that completed the pilot, 40 participated in our follow-up survey"; "As of February 2026, 70% of these organizations operate with some form of WTR, while 30% do not." |
| 22% e ndryshuan modelin; shumë i ngurtë | Backmann et al. 2026 | U konfirmua: "Overall, 22% have adapted their model since the end of the trial period. The most frequently cited reason ... was perceived as too rigid for everyday operations." |
| Kostot edhe ku u mbajt | Backmann et al. 2026 | U konfirmua: "Even among organizations that chose to maintain WTR, respondents noted increased coordination effort, management time spent on implementation, and, in some cases, productivity losses or delays." |
| 167 punonjës; stresi 2,91 kundrejt 3,35; efekte përzgjedhjeje | Backmann et al. 2026 | U konfirmua: "167 employees responded"; "the WTR Current group (2.91) reported lower stress levels than both the Control group (3.35)"; "the possibility of selection effects ... should be kept in mind" |
| 56 nga 61 (faqja 1) | Autonomy 2023 | U konfirmua, si më sipër |
