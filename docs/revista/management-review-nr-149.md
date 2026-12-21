# Management Review Nr. 149 · Punonjësit që kujdesen: puna pranë kujdesit për një të afërm

Blloku: Njerëzit. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/149.js`.

Çfarë u lexua dhe si (17 dhjetor 2026):

- **Këshilli i Pavarur Këshillimor për Pajtimin e Punës me Kujdesin (2023)**, "Second Report of the German Independent
  Advisory Board on Work-Care Reconciliation", qershor 2023, botimi anglisht: PDF-ja nga wege-zur-pflege.de, me
  pdftotext. U lexuan përmbledhja e shkurtër, kapitulli 1, kapitulli 2 (2.1–2.2) dhe kapitulli 5 (5.2–5.3); kapitujt 3–4
  dhe pjesa tjetër e 5 vetëm u shfletuan dhe numri nuk merr asgjë prej tyre. Pa `via`. Shifrat që Këshilli i merr nga
  të tjerë (SOEP, BAFzA, Ministria e Shëndetësisë, anketa e të prekurve) jepen "siç i raporton Këshilli".
- **Bauer & Sousa-Poza (2015)**, "Impacts of Informal Caregiving on Caregiver Employment, Health, and Family", IZA
  Discussion Paper 8851: PDF-ja e plotë nga docs.iza.org. U lexua e gjitha. Pa `via`. Meng (2012) dhe Gautun & Hagen
  (2010) jepen vetëm siç i raporton përmbledhja; shënimi i faqes 6 e thotë.
- **Direktiva (BE) 2019/1158** e 20 qershorit 2019 për ekuilibrin punë-jetë: teksti i miratuar nga legislation.gov.uk
  (EUR-Lex ktheu faqe bosh). U lexuan të gjitha nenet dhe konsideratat. Pa `via`.
- **PflegeZG** (gesetze-im-internet.de, ndryshuar së fundi me nenin 4 të ligjit të 22 dhjetorit 2025): i gjithë ligji.
  Pa `via`.
- **FPfZG** (gesetze-im-internet.de, ndryshuar së fundi me nenin 69 të ligjit të 23 tetorit 2024): §§ 1–10 dhe 14.
  Pa `via`.

Nuk u përdor: statistika e kujdesit e Destatis (faqja ktheu 403 dhe shkarkimi nuk u përsërit); shifrat zyrtare të kujdesit
merren nga Këshilli. Lilly et al. (2007): u hap vetëm abstrakti; Reid et al. (2010) nuk u hap; ndaj shifrat e tyre (p.sh. 46,3%)
nuk përdoren. Një raport i Eurofound për kujdesin ktheu 429 dhe nuk u lexua. Kostot pasuese prej 19 miliardë eurosh
(Ruppert 2016, siç i jep Këshilli) u lanë jashtë: llogaritje e tërthortë. Asnjë emër kompanie; asnjë rast i shpikur:
fjalitë "një baba rrëzohet, një nënë del nga spitali" te `feature` janë ilustrime të përgjithshme, jo raste.

Nuk përsëritet: kujdesi i dyfishtë për fëmijët dhe prindërit (Kossek 2019) është te Nr. 131 dhe shënimi i faqes 6
tregon atje; puna kur je i sëmurë te Nr. 129; oraret e parashikueshme te Nr. 81. Asnjë numër dhe asnjë vëllim i
traktatit nuk trajton ligjin e lejes së kujdesit ose punonjësit që kujdesen për të afërm (u kontrollua me grep për
"carer", "caregiv", "Pflege" te `lib/weekly/issues/` dhe `lib/weekly/sources.js`).

Lidhjet: mjeti `/tools/skills-matrix/` (`src/_data/skillsMatrix.json`): nivelet 0–4 nga "Not trained" deri te "Can
train", për çdo turn, dhe paralajmërimi "One person carries this task. A holiday, a sick day or a resignation stops it
overnight." Mjeti regjistron aftësi, jo kujdes ose shëndet; shënimi i faqes 8 thotë që arsyeja e mungesës nuk futet aty.
Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "kujdestarët janë kryesisht 50–65 vjeç" u bë "më shpesh" (46,7% është shumicë
relative, jo absolute). "Huaja pritej të merrej nga 4.200 njerëz në vit" u bë "më shumë se 4.200 deri më 2018", si te
burimi. Numrat e pagesës për kujdestarët janë nga vite të ndryshme (vlerësimi në vit, aplikimet 2019, përfituesit 2021)
dhe grafiku e thotë në çdo rresht. "E drejta për t'u kthyer në orarin e mëparshëm" u kufizua te orari fleksibël i rënë
dakord për një kohë të caktuar (neni 9(3)). Seksionet e sakta të raportit u zëvendësuan me kapitujt, sepse numërimi
i nënseksioneve në tekstin e nxjerrë nuk u verifikua dot.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Fund 2021: 4,96 milionë në nevojë për kujdes, 51,7% vetëm nga familja | Këshilli 2023, kap. 1 | U konfirmua: "At the end of 2021, family carers alone were looking after more than half (51.7 per cent) of the 4.96 million people requiring long-term care" |
| 2020: 3 milionë gra dhe 1,9 milionë burra, të paktën një orë në ditë pune | Këshilli 2023 (SOEP) | U konfirmua: "3 million women (61 per cent) and 1.9 million men (39 per cent) spent at least one hour per working day on care duties on average in 2020" |
| Mosha: më shpesh 50–65 | Këshilli 2023 | U konfirmua: "The bulk of the caregivers (46.7 per cent) are aged between 50 and 65" |
| 76% e grave dhe 82% e burrave kujdestarë në moshë pune në punë | Këshilli 2023 | U konfirmua: "When only those caregivers of working age are considered, more than 76 per cent of caregiving women and 82 per cent of caregiving men were in paid work" |
| 29 orë dhe 39,5 orë në javë | Këshilli 2023 | U konfirmua: "the caregiving women worked just under 29 hours per week on average, while the caregiving men worked an average of 39.5 hours" |
| 44,6% e grave dhe 20,6% e burrave në punë, ≥ 10 orë kujdes në javë | Këshilli 2023 | U konfirmua: "At 44.6 per cent, the proportion of working women who spent at least ten hours per week providing care was more than double the proportion of working men at 20.6 per cent" |
| Kujdesi zgjat mesatarisht gjashtë vjet (parashikim) | Këshilli 2023, kap. 2 | U konfirmua: "predictive modelling forecasts that a person requiring long-term care in 2019 will be reliant on it for a period of six years on average" |
| Gjashtë muaj mbulojnë < 1/4; 24 muaj rreth gjysmën e kujdesit në shtëpi | Këshilli 2023, kap. 2 | U konfirmua: "less than a quarter of all care situations (23.3 per cent) are covered by a maximum duration of six months"; "a duration of up to 24 months is only sufficient for just over half of all cases of homebased care (51.5 per cent)" |
| Huaja: > 4.200 të pritur deri më 2018; 921 gjithsej; 87–259 në vit | Këshilli 2023, kap. 2 | U konfirmua: "A take-up of more than 4,200 was expected by 2018"; "Between 2015 and 2019, the figures for the volume of loans granted varied between 259 and 87. Since 2015, a total of just 921 people have taken out an interest-free loan." |
| Huaja 2021: 167 të miratuara | Këshilli 2023 (BAFzA) | U konfirmua: "Of these, a total of 167 were approved in 2021 (for 101 women and 66 men)" |
| Pagesa për kujdestarët: 20.000 të pritura në vit, 9.000 aplikime 2019 | Këshilli 2023 | U konfirmua: "9,000 applications for carer's grant were received by the long-term care insurance funds compared to the 20,000 applications per year anticipated by the Federal Government"; "around 9,000 people applied ... for a carer's grant in 2019" |
| 2021: pak më pak se 15.000 përfitues | Këshilli 2023, shënimi 57 | U konfirmua: "In 2021, the amount spent was 10.6 million euros, which corresponds to a recipient count of just under 15,000" |
| Mungesat e shkurtra nuk raportohen; rreth 18.000 më 2019, dyfishi | Këshilli 2023 | U konfirmua: "this is not subject to any reporting requirements"; "the number of people taking a short-term absence from work is around twice as high as the number of those who have applied for the carer's grant"; "roughly 18,000 people are estimated to have taken a short-term absence from work" |
| Pagesa = 90% e pagës neto të humbur | Këshilli 2023 | U konfirmua: "It is set at 90 per cent of the lost net pay" |
| Pothuajse një në pesë pa të drejtë ose me të drejtë të kufizuar | Këshilli 2023 | U konfirmua: "14.1 per cent of the respondents are employed by businesses with between 1 and 15 employees and that another 4.5 per cent"; "This means that almost every fifth person has no—or only a limited—legal entitlement to release from work" |
| Tabu në kompani | Këshilli 2023, kap. 5 | U konfirmua: "these conversations often fail to take place because the long-term care of family members remains a taboo subject within companies" |
| Pyetja "a e dini sa punonjës kujdesen?", një nga katër | Këshilli 2023, 5.3 | U konfirmua: "Four similarly worded fundamental questions recur in all the guidelines: 1. Do you know how many employees at the company are providing long-term care to family members?" |
| Kontakti gjatë mungesës | Këshilli 2023, 5.3 | U konfirmua: "Another aspect of human resources development involves remaining in contact with employees who take a temporary break from work due to care commitments" |
| Dhjetë ditë pune për situatë akute, njoftim pa vonesë | PflegeZG § 2(1)–(2) | U konfirmua: "bis zu zehn Arbeitstage der Arbeit fernzubleiben, wenn dies erforderlich ist, um für einen pflegebedürftigen nahen Angehörigen in einer akut aufgetretenen Pflegesituation"; "unverzüglich mitzuteilen" |
| Punëdhënësi nuk paguan, pagesa sipas SGB XI | PflegeZG § 2(3) | U konfirmua: "Der Arbeitgeber ist zur Fortzahlung der Vergütung nur verpflichtet, soweit sich eine solche Verpflichtung aus anderen gesetzlichen Vorschriften oder auf Grund einer Vereinbarung ergibt."; "Pflegeunterstützungsgeld richtet sich nach § 44a Absatz 3 des Elften Buches Sozialgesetzbuch" |
| Leje e plotë ose e pjesshme, jo te punëdhënësit me ≤ 15; njoftim 10 ditë pune | PflegeZG § 3(1), (3) | U konfirmua: "vollständig oder teilweise freizustellen"; "nicht gegenüber Arbeitgebern mit in der Regel 15 oder weniger Beschäftigten"; "spätestens zehn Arbeitstage vor Beginn in Textform ankündigen" |
| Gjashtë muaj; fundi i jetës tre muaj; gjithsej 24 muaj | PflegeZG § 4(1), (3); § 3(6) | U konfirmua: "längstens sechs Monate (Höchstdauer)"; "Höchstdauer von drei Monaten je nahem Angehörigen"; "dürfen gemeinsam die Gesamtdauer von 24 Monaten je pflegebedürftigem nahen Angehörigen nicht überschreiten"; "durch ein ärztliches Zeugnis nachzuweisen" |
| Punëdhënës të vegjël: përgjigje brenda katër javësh, refuzim i arsyetuar | PflegeZG § 3(6a) | U konfirmua: "Der Arbeitgeber hat den Antrag innerhalb von vier Wochen nach Zugang zu beantworten"; "Eine Ablehnung des Antrags ist zu begründen" |
| Mbrojtja nga pushimi, maksimumi 12 javë para | PflegeZG § 5(1) | U konfirmua: "von der Ankündigung, höchstens jedoch zwölf Wochen vor dem angekündigten Beginn" (përmendet vetëm në tabelë; nga faqja u hoq për gjatësi) |
| Të afërmit e ngushtë përfshijnë vjehrrit dhe vëllezërit e motrat | PflegeZG § 7(3) | U konfirmua: "Großeltern, Eltern, Schwiegereltern, Stiefeltern"; "Geschwister" |
| Familienpflegezeit: deri në 24 muaj, ≥ 15 orë, jo te ≤ 25; njoftim tetë javë | FPfZG §§ 2, 2a | U konfirmua: "für längstens 24 Monate (Höchstdauer) teilweise freizustellen"; "mindestens 15 Stunden"; "nicht gegenüber Arbeitgebern mit in der Regel 25 oder weniger Beschäftigten"; "spätestens acht Wochen vor dem gewünschten Beginn in Textform ankündigen" |
| Hua pa interes, gjysma e diferencës neto | FPfZG § 3(1)–(2) | U konfirmua: "zinsloses Darlehen"; "in Höhe der Hälfte der Differenz zwischen den pauschalierten monatlichen Nettoentgelten vor und während der Freistellung" |
| BE: pesë ditë leje kujdesi në vit | Direktiva 2019/1158, neni 6 | U konfirmua: "each worker has the right to carers' leave of five working days per year" |
| BE: e drejta për të kërkuar orar fleksibël; refuzim i arsyetuar | Direktiva 2019/1158, neni 9(1)–(2) | U konfirmua: "workers with children up to a specified age ... and carers, have the right to request flexible working arrangements for caring purposes"; "The employer shall provide reasons for any refusal to accede to such a request in writing" |
| BE: kthimi në orarin e mëparshëm pas një periudhe të caktuar | Direktiva 2019/1158, neni 9(3) | U konfirmua: "When flexible working arrangements ... are limited in duration, the worker shall have the right to return to the original working pattern at the end of the agreed period" |
| BE: afati i transpozimit 2 gusht 2022 | Direktiva 2019/1158, neni 20 | U konfirmua: "necessary to comply with this Directive by 2 August 2022" |
| Punësimi më së shumti 5–10% më i ulët | Bauer & Sousa-Poza 2015 | U konfirmua: "the probability of informal caregivers being employed is at most 5–10% lower than that for noncaregivers" |
| Më pak orë | Bauer & Sousa-Poza 2015 | U konfirmua: "There is strong evidence, however, that caregivers are more likely to work fewer hours than noncaregivers" |
| Gjermani: 10 orë më shumë kujdes = 48 (35) minuta më pak punë | Bauer & Sousa-Poza 2015 (Meng 2012, siç raportohet) | U konfirmua: "providing 10 hours more care per week is associated with a reduction of 48 (35) minutes for men (women) in weekly working time" |
| Kujdesi intensiv dhe në të njëjtën shtëpi ka efekt | Bauer & Sousa-Poza 2015 | U konfirmua: "both co-residential and intensive care have a significant impact on employment but extra-residential care does not" |
| Më të prekurit: gratë, bashkëshortët, kujdesi intensiv | Bauer & Sousa-Poza 2015 | U konfirmua: "female, spousal, and intense caregivers tend to be the most affected by caregiving" |
| Norvegji: vonesa 16%, riorganizim 13%, përqendrim 10%; pushime 31%, orar fleksibël 15% | Bauer & Sousa-Poza 2015 (Gautun & Hagen 2010, siç raportohet) | U konfirmua: "late arrival or early departure from work (16%), the need to reschedule the work day (13%), and/or problems concentrating during work hours (10%)"; "using accumulated holidays (31%) and flexible working hours (15%), with only a few reducing their work hours" |
| Skills Matrix: nivelet 0–4, rreziku i një personi | `src/_data/skillsMatrix.json` | U konfirmua: "Not trained" … "Can train"; "One person carries this task. A holiday, a sick day or a resignation stops it overnight." |
| Shkalla, kutitë, lista e matjes dhe formulari | Redaksia | Interpretim i shënuar: `reading: true`; "The list is the editors' proposal"; "The form is the editors' proposal and has not been tested" |
