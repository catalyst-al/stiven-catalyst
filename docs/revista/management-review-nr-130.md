# Management Review Nr. 130 · Sigurimi i ngarkesës: malli që lëviz

Blloku: Operacionet. Seria e katërt, Dhjetor 2026. Të dhënat janë te `lib/weekly/issues/130.js`.

Çfarë u lexua dhe si (6 dhjetor 2026):

- **Komisioni Evropian (2014)**, "Cargo securing for road transport: 2014 European best practices guidelines", versioni
  përfundimtar i 8 majit 2014, Zyra e Publikimeve e BE-së (doi:10.2832/70112): PDF-ja e plotë, 116 faqe, nga
  op.europa.eu (faqja e DG MOVE ktheu 404/429), me pdftotext. U lexua e gjitha, me shtojcat (tabela e fërkimit, Quick
  Lashing Guide, tabela e mangësive). Pa `via`.
- **Direktiva 2014/47/BE** e 3 prillit 2014 për kontrollin teknik rrugor të automjeteve tregtare (OJ L 127,
  29.4.2014, f. 134), teksti HTML në EUR-Lex: të gjitha nenet dhe shtojca III të plota; shtojca II vetëm për pikat e
  ngarkesës. Pa `via`.
- **StVO § 22** (Ladung) dhe **§ 23** (Sonstige Pflichten von Fahrzeugführenden), gesetze-im-internet.de: të dy
  paragrafët të plotë. Pa `via`.
- **HGB § 412** (Verladen und Entladen), gesetze-im-internet.de: paragrafi i plotë. Faqja nuk jep datë; viti 2026 te
  burimi është viti kur u lexua teksti në fuqi. Pa `via`.

Nuk u përdor: faqja e Komisionit për sigurinë rrugore thotë "Up to 25% of truck accidents are linked to poorly secured
cargo", por nuk jep burim parësor; udhëzimet nuk kanë asnjë statistikë aksidentesh (vetëm "every day road incidents and
accidents occur"), prandaj shifra nuk hyri dhe shënimi i faqes 3 e thotë. Pasqyra e udhëzimeve në faqen e HSA-së dhe
EUMOS nuk u hapën; u përdor PDF-ja e Zyrës së Publikimeve. Asnjë emër kompanie.

Nuk përsëritet: ngritja e peshave dhe shpina janë te Nr. 99, rrëshqitjet dhe rëniet te Nr. 100, puna me partnerët
jashtë kompanisë te Vëllimi 13 i traktatit. Asnjë numër i mëparshëm nuk trajton sigurimin e ngarkesës (u kontrollua me
grep te `lib/weekly/issues/` dhe `lib/weekly/sources.js`).

Lidhjet: mjeti `/tools/damage-control/` (`src/_data/damageControl.json`) regjistron çdo njësi të dëmtuar me fazën ku u
gjet ("Receiving", "Storage", "Picking", "Packing", "Loading", "Transport", "Handover") dhe shkakun; ndër shkaqet është
"Load securing", me këshillën "Make securing the last step of loading, with a photo, not something the driver has to
remember.", dhe lista e kontrollit ka "The load is secured with straps, bars or nets before the doors close." Mjeti
është regjistër, jo makinë llogaritëse; shënimi i faqes 8 e thotë. Nuk ka ese të autorit për temën; numri nuk lidh ese.

Pohime që u ndryshuan gjatë kontrollit: "deri në 25% e aksidenteve të kamionëve" u hoq (pa burim parësor). "5% e
kamionëve" u bë "5% e automjeteve të përfshira" (neni 5 numëron autobusët M2/M3 dhe kamionët e rimorkiot mbi 3,5 t).
"Boshllëqet gjithsej deri 15 cm" u kufizua te bllokimi i ngarkesës si e tërë ("global blocking"). Damage Control: fazat
"nga pranimi te dorëzimi", jo "te transporti". Udhëzimet i referohen "Article 13 and Annex V" të direktivës (numërim i
projektit); në tekstin e miratuar shtojca e ngarkesës është III, dhe numri përdor III.

| Shifra ose fakti | Burimi | Statusi |
| --- | --- | --- |
| Grup ekspertësh i DG MOVE, shtetet anëtare dhe industria | Udhëzimet 2014, shënimi 1 | U konfirmua: "prepared by an Expert Group created by the Directorate General for Mobility and Transport and comprising experts designated by the member States and the Industry" |
| Nuk janë ligj | Udhëzimet 2014, shënimi 3 | U konfirmua: "It is not binding in the sense of a legal act adopted by the Union." |
| Bazuar te EN 12195-1; kamionë mbi 3,5 t | Udhëzimet 2014 | U konfirmua: "based on the European standard EN 12195-1"; "with focus on vehicles with a maximum mass exceeding 3.5 tonnes" |
| 0,8 përpara; 0,5 anash e prapa; 0,6 anash kur ka rrezik përmbysjeje | Udhëzimet 2014, 1.4 | U konfirmua: "… 0,8 of the cargo weight forwards … 0,5 of the cargo weight sideways and towards the rear … 0,6 of the cargo weight sideways if there is risk of the load tipping" |
| Të njëjtat forca në direktivë | Dir. 2014/47/BE, shtojca III, I.1 | U konfirmua: "in driving direction: 0,8 times the weight of the cargo"; "in lateral direction: 0,5 times"; "against driving direction: 0,5 times"; "must prevent tilting or tipping of cargo" |
| Fërkimi = forca e kontaktit herë faktori; dridhjet e ulin | Udhëzimet 2014, 1.4 | U konfirmua: "Maximum friction forces are result of the contact force between two objects multiplied by the friction coefficient"; "Vertical vibrations may reduce the vertical force between cargo and the loading platform!" |
| Pa statistika aksidentesh | Udhëzimet 2014 | U konfirmua me lexim të plotë: vetëm "every day road incidents and accidents occur" |
| Faqja L: 40% e ngarkesës, maksimumi 5.000 daN; XL: 50% | Udhëzimet 2014, 2.2 | U konfirmua: "EN 12642 XL with strength 50 % of payload (0.5 P)"; "EN 12642 L with strength 40 % of payload (0.4 P), maximum 5 000 daN" |
| Tabela 1: 0,20 → 8,4 t; 0,30 → 10,1; 0,40 → 12,7; 0,50 → 16,9; 0,60 → 25,4 | Udhëzimet 2014, tabela 1 | U konfirmua: "cargo weight in tons that is permitted to be blocked against a headboard with a limited strength of 5 000 daN"; rreshtat "0.20 8.4", "0.30 10.1", "0.40 12.7", "0.50 16.9", "0.60 25.4" |
| Mbi vlerën e tabelës duhet sigurim shtesë | Udhëzimet 2014, 2.2 | U konfirmua: "If the cargo mass is larger than relevant table value additional securing arrangements are required." |
| Dru i sharruar–kompensatë 0,45; paletë plastike–kompensatë 0,2; –alumin me brazda 0,15 | Udhëzimet 2014, shtojca 3 | U konfirmua: "Sawn wood – fabric base laminate/plywood 0,45"; "Plastic pallet – fabric base laminate/plywood 0,2"; "Plastic pallet – grooved aluminium 0,15" |
| Gomë 0,6 | Udhëzimet 2014, 4.2.2 | U konfirmua: "The factor of friction of all these types of rubber mats in combination with any other material is considered to be 0.6 in case of a clean contact surface, either dry or wet." |
| E pafshirë, brymë, akull, borë: jo mbi 0,2 | Udhëzimet 2014, shtojca 3 | U konfirmua: "If the surface contacts are not swept clean, free from frost, ice and snow a friction factor larger than m = 0,2 shall not be used." |
| Kyçja, metoda më e mirë | Udhëzimet 2014, 5.2 | U konfirmua: "Locking is by far the best method for load securing." |
| Bllokimi si e tërë: boshllëqet ≤ 15 cm | Udhëzimet 2014, 5.4 | U konfirmua: "In case of global blocking only, the sum of void spaces in any horizontal direction should not exceed 15 cm." |
| Rripat zgjaten deri 7%; tendosja jo mbi 0,5 LC | Udhëzimet 2014, 5.5 | U konfirmua: "Since web lashings tend to strain up to 7% … the pre-tension in web lashings should be as high as possible, but not more than 0.5 LC." |
| Lidhja sipër: mbi mall që lëshon, deri në gjysmë; shtrëngim sërish | Udhëzimet 2014, 5.6 | U konfirmua: "down to 50% of the original pretension or even less. Therefore, retightening of lashing during the journey should be considered or another securing method should be used." |
| Lidhja sipër punon më mirë me fërkim të lartë | Udhëzimet 2014, 5.6 | U konfirmua: "top over lashing is most efficient with high friction factor" |
| Etiketa: LC dhe STF | Udhëzimet 2014, 4.1.1 | U konfirmua: "Another important marking is the STF value, the Standard Tension Force"; "It is almost impossible to estimate visually the STF and LC value of a web lashing. Therefore the label is necessary." |
| Shembulli 1: arkë 7,8 × 1,0 × 1,0 m, dru i sharruar, dysheme e pastër, XL, µ 0,45 | Udhëzimet 2014, 6.1 | U konfirmua: "plywood floor that is swept clean and is free from frost, ice and snow"; "class XL"; "7.8 x 1.0 x 1.0 m"; "The friction factor m between the box of sawn wood and the plyfa floor of the trailer is 0.45" |
| Dy rripa sipër, 500 daN, LC 2.000 daN, rreth 55°; një lidhje me lak | Udhëzimet 2014, 6.1 | U konfirmua: "The box is secured by two top-over lashings and one spring lashing applied in forward direction. The lashings have an LC of 2000 daN and are pre-tensioned to 500 daN"; "a ≈ 55°" |
| Anash 13,7 t; përpara 1,7 t; lidhja me lak 7,5 t; bashkë 9,2 t | Udhëzimet 2014, 6.1.2–6.1.4 | U konfirmua: "Sideways: 13.7 ton Forward: 1.7 ton Backward: 13.7 ton"; "is 7.5 ton"; "Forward: 1.7 + 7.5 = 9.2 ton" |
| Faktori i sigurisë 1,25 përpara, 1,1 anash | Udhëzimet 2014, 6.1.2 | U konfirmua: "fs = 1.25 forward and 1.1 sideways and backward; safety factor" |
| Arka nuk përmbyset | Udhëzimet 2014, 6.1.5 | U konfirmua: "the box is stable in all directions on no lashing is required to prevent tipping" |
| Zinxhiri i detyrave: përshkrimi i mallit me masën dhe qendrën e rëndesës; plani i sigurimit; shoferi shikon dhe kontrollon gjatë rrugës | Udhëzimet 2014, 1.3 | U konfirmua: "a) the mass of the load and each load unit b) the position of the center of gravity"; "checking if a load securing plan is available when starting to load"; "visual inspection of the outside of the vehicle and of the cargo if accessible"; "regular checks of cargo securing during the transport journey as far as accessible" |
| Dyshemeja e pastër; pajisjet në gjendje të mirë | Udhëzimet 2014, 1.3 | U konfirmua: "ensuring the vehicle is in sound condition and the loading compartment is clean"; "ensuring all equipment necessary for load securing is available in a sound condition" |
| Dërguesi ngarkon, vendos, fikson; transportuesi kujdeset për ngarkimin e sigurt për funksionim | HGB § 412(1) | U konfirmua: "Soweit sich aus den Umständen oder der Verkehrssitte nicht etwas anderes ergibt, hat der Absender das Gut beförderungssicher zu laden, zu stauen und zu befestigen (verladen) sowie zu entladen. Der Frachtführer hat für die betriebssichere Verladung zu sorgen." |
| Shoferi: automjeti dhe ngarkesa sipas rregullave, siguria nuk cenohet | StVO § 23(1) | U konfirmua: "dass das Fahrzeug, der Zug, das Gespann sowie die Ladung und die Besetzung vorschriftsmäßig sind und dass die Verkehrssicherheit des Fahrzeugs durch die Ladung oder die Besetzung nicht leidet" |
| As në frenim të plotë a shmangie; rregullat e njohura teknike | StVO § 22(1) | U konfirmua: "dass sie selbst bei Vollbremsung oder plötzlicher Ausweichbewegung nicht verrutschen, umfallen, hin- und herrollen, herabfallen oder vermeidbaren Lärm erzeugen können. Dabei sind die anerkannten Regeln der Technik zu beachten." |
| Fusha: autobusë M2/M3, kamionë dhe rimorkio mbi 3,5 t | Dir. 2014/47/BE, neni 2(1) | U konfirmua: "vehicle categories M2 and M3"; "having a maximum mass exceeding 3,5 tonnes — vehicle categories N2 and N3"; "having a maximum mass exceeding 3,5 tonnes — vehicle categories O3 and O4" |
| Të paktën 5% në vit në BE | Dir. 2014/47/BE, neni 5(1) | U konfirmua: "the total number of initial technical roadside inspections in the Union shall, in every calendar year, correspond to at least 5 % of the total number of these vehicles that are registered in the Member States" |
| Kontrolli i ngarkesës; lëvizje minimale; s'del nga hapësira | Dir. 2014/47/BE, neni 13(1) | U konfirmua: "loads can only minimally change their position relative to each other"; "loads cannot leave the cargo space or move outside the loading surface" |
| Mangësi të lehta, të rënda, të rrezikshme | Dir. 2014/47/BE, shtojca III, II.1 | U konfirmua: "Minor deficiency: a minor deficiency exists when the load has been properly secured but a safety advice might be appropriate"; "Major deficiency … significant shifting or overturning of the load or parts thereof is possible"; "Dangerous deficiency … traffic safety is directly endangered" |
| Ngarkesa krejt e pasiguruar = e rrezikshme | Dir. 2014/47/BE, shtojca III, tabela 1 | U konfirmua: "30. Load entirely unsecured" me "x" në kolonën "Dangerous" (rendi i kolonave "Minor | Major | Dangerous") |
| Të rëndat dhe të rrezikshmet ndreqen para se të vazhdohet | Dir. 2014/47/BE, neni 14(1) | U konfirmua: "any major or dangerous deficiency revealed by an initial or more detailed inspection is to be rectified before the vehicle is further used on public roads" |
| Udhëzimet: "Article 13 and Annex V" | Udhëzimet 2014, kap. 7 | Mospërputhje te burimi: "in accordance with Article 13 and Annex V of Directive 2014/47/EU"; në tekstin e miratuar kontrolli i ngarkesës është në shtojcën III; numri përdor III |
| Fazat dhe shkaku "Load securing" te mjeti | `src/_data/damageControl.json` | U konfirmua: fazat "Receiving" … "Handover"; "Load securing": "Make securing the last step of loading, with a photo, not something the driver has to remember." |
| Leximet e faqeve 3–7 dhe kontrolli para nisjes | Redaksia | Interpretim i redaksisë, i shënuar me `reading: true` dhe në shënimet e faqeve; kontrolli është propozim, jo kërkim, dhe nuk zëvendëson planin ose llogaritjen sipas EN 12195-1 |
