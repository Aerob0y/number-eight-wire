# Māori-language and local editorial review pack

_Prepared 2026-12-08 by Claude for issue #10. Covers the questions on `main` at that date._

An AI can't sign off te reo Māori or cultural content. This pack is here to make a human review quick. It lists every question, map label and wildlife name that uses te reo Māori or culturally specific content, with the exact text players see and the specific things to check.

## How to use it

1. Work through each item and tick the box when it's fine as it is, or write the fix underneath.
2. Answers in “also:” brackets are **aliases**. Players never see them; they only widen what's accepted. Matching ignores case and macrons, so an unmarked alias like “Taupo” is deliberate, not a spelling error.
3. Send the list of fixes back (or comment on the PR) and an agent will apply them.

## What was checked automatically

- Every word players see (prompts, scopes, answer text, route and landmark names, wildlife names) was compared across the whole bank. No word appears both with and without macrons, so no macron fixes were made in this pass.
- Unmarked forms only appear in aliases, which is intended.

## Reviewer sign-off

- Reviewer name: ______________________
- Date: ______________
- [ ] All items below reviewed, and fixes listed or applied

## 1. Te reo Māori vocabulary

Questions whose answers are te reo Māori words. Check spelling, macrons, that every common correct form is accepted, and that the English meanings in the prompt are right.

- [ ] **`culture-days`**: Name a day of the week in te reo Māori.
  - Scope: Either the widely taught Rāhina set or transliterated names such as Mane counts. English names do not.
  - Answers: Rāhina (also: Mane); Rātū (also: Turei); Rāapa (also: Wenerei); Rāpare (also: Taite); Rāmere (also: Paraire); Rāhoroi (also: Hatarei); Rātapu (also: Wiki)
  - Source: <https://newzealandcurriculum.tahurangi.education.govt.nz/mi/kauwhata-reo-online/he-reo-tupu-he-reo-ora---ng-tau-unit-6/5637257089.p>
  - Check: Rāhina set spelling and macrons. Transliterated aliases (Mane, Tūrei, Wenerei, Taite, Paraire, Hātarei, Rātapu/Wiki) are stored without macrons for matching: confirm the set, and whether “Wiki” for Sunday is right or should be “Rātapu” only.

- [ ] **`culture-numbers`**: Write a number from one to ten in te reo Māori.
  - Scope: Write the Māori word, not a digit. Each number is a separate answer.
  - Answers: Tahi; Rua; Toru; Whā; Rima; Ono; Whitu; Waru; Iwa; Tekau
  - Source: <https://newzealandcurriculum.tahurangi.education.govt.nz/mi/kauwhata-reo-online/he-reo-tupu-he-reo-ora---ng-tau-unit-6/5637257089.p>
  - Check: Spelling of one to ten. Should “kotahi” (one) and “ngahuru” (ten) also be accepted?

- [ ] **`a-culture-vowels`**: Name a vowel in the Māori alphabet.
  - Scope: Enter a single vowel letter. Macron and unmarked forms count as the same answer.
  - Answers: a; e; i; o; u
  - Source: <https://www.tpk.govt.nz/en/te-ao-maori/maori-language>
  - Check: Wording only: “Macron and unmarked forms count as the same answer.”

- [ ] **`a-culture-consonants`**: Name a consonant or consonant digraph in the Māori alphabet.
  - Scope: Single consonants and the two consonant digraphs count. Vowels are excluded.
  - Answers: h; k; m; n; p; r; t; w; ng; wh
  - Source: <https://www.tpk.govt.nz/en/te-ao-maori/maori-language>
  - Check: Confirm the 10 consonants and two digraphs. Does the scope wording need to mention regional variants (for example “g” in Kāi Tahu dialect)?

- [ ] **`a-culture-directions`**: Give the te reo Māori word for north, south, east, west, up, or down.
  - Scope: Use only one of those six English meanings; macrons are optional.
  - Answers: raki; tonga; rāwhiti (also: rawhiti); uru; runga; raro
  - Source: <https://maoridictionary.co.nz/>
  - Check: Is “raki” the best word for north (alternatives: “tokerau”)? Is “uru” right for west (alternatives: “hauāuru”)? Decide which alternatives to accept.

- [ ] **`a-culture-question-words`**: Give the te reo Māori word for who, what, where, when, how, or how many.
  - Scope: Use only one of those six English question meanings; macrons are optional.
  - Answers: wai; aha; hea; āhea (also: ahea); pēhea (also: pehea); e hia
  - Source: <https://maoridictionary.co.nz/>
  - Check: Answers are bare forms (“wai”, “hea”, “āhea”, “pēhea”, “e hia”). Should “ko wai”, “he aha”, “kei hea”, “āwhea” or “kia hia” also count? Does “aha” alone read naturally for “what”?

- [ ] **`a-culture-months`**: Name a Gregorian month in te reo Māori.
  - Scope: All twelve names in the Te Taura Whiri month list are accepted.
  - Answers: Kohitātea (also: Kohitatea); Huitanguru; Poutū-te-rangi (also: Poututerangi); Paengawhāwhā (also: Paenga whawha); Haratua; Pipiri; Hōngongoi (also: Hongongoi); Here-turi-kōkā (also: Hereturikoka); Mahuru; Whiringa-ā-nuku (also: Whiringa anuku); Whiringa-ā-rangi (also: Whiringa arangi); Hakihea
  - Source: <https://maoridictionary.co.nz/search?keywords=Kohit%C4%81tea>
  - Check: All twelve month names, hyphenation (Poutū-te-rangi, Here-turi-kōkā, Whiringa-ā-nuku, Whiringa-ā-rangi) and macrons. The source is a dictionary search for one month: suggest a better list source.

- [ ] **`easy-nz-official-language`**: Name an official language established by New Zealand legislation before 2024.
  - Scope: Do not answer English.
  - Answers: te reo Māori (also: Māori, Maori); New Zealand Sign Language (also: NZSL)
  - Source: <https://www.legislation.govt.nz/>
  - Check: Wording “te reo Māori” and the scope “Do not answer English”.

- [ ] **`easy-nz-treaty`**: Name a language in which Te Tiriti o Waitangi was written in 1840.
  - Scope: Use the language of one of the two texts.
  - Answers: English; Māori (also: Maori, te reo Māori)
  - Source: <https://nzhistory.govt.nz/politics/treaty/read-the-treaty>
  - Check: Answer “Māori” vs “te reo Māori”; check the prompt’s use of “Te Tiriti o Waitangi”.

## 2. Māori culture, history and tradition

Questions about Māori knowledge, history or institutions. Check framing and that traditions are presented respectfully and as one account where accounts differ.

- [ ] **`culture-stars`**: Name a star in the nine-star account of Matariki.
  - Scope: The nine names described by Te Papa. Traditions differ between iwi; this question uses that account.
  - Answers: Matariki; Pōhutukawa; Waitī; Waitā; Tupuānuku (also: Tupu a nuku, Tipuanuku); Tupuārangi (also: Tupu a rangi, Tipuarangi); Waipuna-ā-rangi (also: Waipunarangi); Ururangi; Hiwa-i-te-rangi (also: Hiwaiterangi, Hiwa i te Rangi)
  - Source: <https://www.tepapa.govt.nz/digital-museum/explore-digital-museum/matariki-maori-new-year/what-and-who-matariki>
  - Check: Nine star names (Te Papa account). Macrons and hyphens: Tupuānuku, Tupuārangi, Waipuna-ā-rangi, Hiwa-i-te-rangi. Is “Traditions differ between iwi” the right caveat?

- [ ] **`a-culture-waka`**: Name a waka in S. Percy Smith’s seven-waka “Great Fleet” account.
  - Scope: Use a waka named in Te Ara’s account; this nineteenth-century synthesis is presented as historical interpretation, not a universal migration tradition.
  - Answers: Aotea; Kurahaupō (also: Kurahaupo); Mataatua; Tainui; Tokomaru; Te Arawa; Tākitimu (also: Takitimu)
  - Source: <https://teara.govt.nz/en/ideas-about-maori-origins/page-3>
  - Check: Waka names and macrons (Kurahaupō, Tākitimu, Mataatua). Is the “Great Fleet” framing in the scope acceptable, or should this question be retired?

- [ ] **`a-history-ww1-battles`**: Name a New Zealand Wars campaign named in NZ History’s overview.
  - Scope: The six campaigns given their own sections in the NZ History overview. Use the campaign name.
  - Answers: Northern War; First Taranaki War; Waikato War; Second Taranaki War; Tītokowaru’s War (also: Titokowaru’s War); Te Kooti’s War (also: Te Kootis War)
  - Source: <https://nzhistory.govt.nz/war/new-zealand-wars>
  - Check: The id says “ww1” but the question is about the New Zealand Wars (rename the id only if saves allow). Check “Tītokowaru’s War” and “Te Kooti’s War” and whether campaign names should use Māori names.

- [ ] **`b-history-treaty`**: Name one of the nine sheets of Te Tiriti o Waitangi.
  - Scope: The sheet names used by NZ History. “Sheet” is optional.
  - Answers: Waitangi (also: Waitangi Sheet); Manukau-Kāwhia (also: Manukau Kawhia Sheet); Waikato-Manukau (also: Waikato Manukau Sheet); Printed (also: Printed Sheet); Tauranga (also: Tauranga Sheet); Bay of Plenty (also: Bay of Plenty Sheet); Herald-Bunbury (also: Herald Bunbury Sheet); Cook Strait (also: Cook Strait Sheet); East Coast (also: East Coast Sheet, Turanga)
  - Source: <https://nzhistory.govt.nz/politics/treaty/making-the-treaty/treaty-of-waitangi-signing-locations>
  - Check: Sheet names, including “Manukau-Kāwhia” and the “Turanga” alias (Tūranga) for the East Coast sheet.

- [ ] **`b-culture-electorates`**: Name a Māori electorate in the 2023 New Zealand general election.
  - Scope: The seven electorate names used at that election.
  - Answers: Te Tai Tokerau; Tāmaki Makaurau; Hauraki-Waikato; Waiariki; Ikaroa-Rāwhiti; Te Tai Hauāuru; Te Tai Tonga
  - Source: <https://elections.nz/assets/pagecomponent-file-files/Your-Voice-Your-Choice-Inquiry-cards-2023.pdf>
  - Check: Spelling and macrons of the seven Māori electorates (Tāmaki Makaurau, Ikaroa-Rāwhiti, Te Tai Hauāuru).

- [ ] **`b-culture-ihimaera`**: Name a Witi Ihimaera novel first published by the end of 1995.
  - Scope: Six novels, from Tangi to Nights in the Gardens of Spain. Short-story collections are excluded.
  - Answers: Tangi; Whānau; The Matriarch; The Whale Rider; Bulibasha: King of the Gypsies (also: Bulibasha); Nights in the Gardens of Spain
  - Source: <https://www.read-nz.org/writers-files/writer/ihimaera-witi>
  - Check: Title “Whānau” with macron, as published? (Original 1974 edition may be unmarked.)

- [ ] **`life-holidays`**: Name a nationwide New Zealand public holiday in 2023.
  - Scope: Name the holiday, not its date. Regional anniversaries do not count.
  - Answers: Christmas Day (also: Christmas); Waitangi Day (also: Waitangi); Anzac Day (also: Anzac); Matariki; New Year’s Day (also: New Years Day, New Year); Boxing Day; Good Friday; Easter Monday; Labour Day (also: Labor Day); King’s Birthday (also: Kings Birthday); Day after New Year’s Day (also: 2 January, January 2, Second of January, Day after New Years)
  - Source: <https://www.employment.govt.nz/leave-and-holidays/public-holidays/public-holidays-and-anniversary-dates>
  - Check: Matariki and Waitangi Day wording.

- [ ] **`easy-nz-public-holiday`**: Name the holiday marking the Treaty’s first signing or the April war-remembrance holiday.
  - Scope: Give the nationwide holiday name.
  - Answers: Waitangi Day; ANZAC Day (also: Anzac Day)
  - Source: <https://www.employment.govt.nz/leave-and-holidays/public-holidays/public-holidays-in-new-zealand>
  - Check: Prompt wording “marking the Treaty’s first signing”.

- [ ] **`life-portraits`**: Name a person on a New Zealand banknote.
  - Scope: The five Series 7 notes introduced in 2015–2016. A surname counts.
  - Answers: Edmund Hillary (also: Hillary, Sir Edmund Hillary); Kate Sheppard (also: Sheppard); Elizabeth II (also: Queen Elizabeth, Queen Elizabeth II, Elizabeth); Ernest Rutherford (also: Rutherford, Lord Rutherford); Āpirana Ngata (also: Ngata, Sir Apirana Ngata)
  - Source: <https://www.rbnz.govt.nz/money-and-cash/banknotes-and-coins/banknotes-in-circulation>
  - Check: Āpirana Ngata spelling and macron.

## 3. Place names and dual names

Check official spelling (NZ Gazetteer), macrons, and whether the dual name or the Māori name should be shown first.

- [ ] **`easy-nz-island`**: Name one of New Zealand’s two main islands.
  - Scope: Use the English or Māori name.
  - Answers: North Island (also: Te Ika-a-Māui); South Island (also: Te Waipounamu)
  - Source: <https://www.govt.nz/browse/>
  - Check: Te Ika-a-Māui and Te Waipounamu spelling and hyphens.

- [ ] **`geo-regions`**: Name one of New Zealand’s 16 regions.
  - Scope: Use a region in the 2023 Census; not a city or district within it.
  - Answers: Auckland (also: Tamaki Makaurau); Wellington; Canterbury; Waikato; Otago; Northland; Bay of Plenty (also: BOP); Hawke’s Bay (also: Hawkes Bay); Southland; Taranaki; Manawatū-Whanganui (also: Manawatu Wanganui, Horizons); West Coast; Gisborne (also: Tairawhiti); Marlborough; Tasman; Nelson
  - Source: <https://www.stats.govt.nz/tools/2023-census-place-summaries/>
  - Check: Manawatū-Whanganui and Hawke’s Bay. Should Gisborne be shown as “Te Tairāwhiti / Gisborne”? Aliases Tamaki Makaurau and Tairawhiti are unmarked for matching only.

- [ ] **`geo-parks`**: Name a New Zealand national park.
  - Scope: One of the 13 national parks at the end of 2023. Te Urewera has had a different legal status since 2014.
  - Answers: Tongariro (also: Tongariro National Park); Fiordland (also: Fiordland National Park); Abel Tasman (also: Abel Tasman National Park); Aoraki / Mount Cook (also: Aoraki, Mount Cook, Aoraki Mount Cook National Park); Arthur’s Pass (also: Arthurs Pass, Arthurs Pass National Park); Westland Tai Poutini (also: Westland, Westland National Park, Westland Tai Poutini National Park); Mount Aspiring (also: Mount Aspiring National Park); Egmont (also: Egmont National Park, Taranaki, Taranaki Maunga); Kahurangi (also: Kahurangi National Park); Nelson Lakes (also: Nelson Lakes National Park); Rakiura (also: Rakiura National Park); Whanganui (also: Whanganui National Park); Paparoa (also: Paparoa National Park)
  - Source: <https://www.doc.govt.nz/parks-and-recreation/places-to-go/national-parks/>
  - Check: “Egmont” is shown first. Egmont National Park has a new name under the 2025 Taranaki Maunga settlement legislation: confirm the current name and update the answer and scope. Also Aoraki / Mount Cook, Westland Tai Poutini, Rakiura.

- [ ] **`a-geo-si-parks`**: Name a national park on the South Island or Rakiura.
  - Scope: The ten DOC national parks on the South Island and Rakiura. Park names count without “National Park”.
  - Answers: Abel Tasman National Park (also: Abel Tasman); Kahurangi National Park (also: Kahurangi); Nelson Lakes National Park (also: Nelson Lakes); Paparoa National Park (also: Paparoa); Westland Tai Poutini National Park (also: Westland National Park, Westland Tai Poutini); Arthur’s Pass National Park (also: Arthurs Pass National Park, Arthur’s Pass); Aoraki / Mount Cook National Park (also: Aoraki Mount Cook National Park, Mount Cook National Park); Mount Aspiring National Park (also: Mount Aspiring); Fiordland National Park (also: Fiordland); Rakiura National Park (also: Rakiura)
  - Source: <https://www.doc.govt.nz/parks-and-recreation/places-to-go/national-parks/>
  - Check: Same checks as geo-parks: Westland Tai Poutini, Aoraki / Mount Cook, Rakiura.

- [ ] **`geo-lakes`**: Name a lake in the World Lake Database’s New Zealand list.
  - Scope: The 12 lakes on the ILEC country list. “Lake” is optional.
  - Answers: Taupō (also: Lake Taupo); Te Anau (also: Lake Te Anau); Wakatipu (also: Lake Wakatipu); Wānaka (also: Lake Wanaka); Rotorua (also: Lake Rotorua); Manapōuri (also: Lake Manapouri); Tekapo (also: Lake Tekapo); Pūkaki (also: Lake Pukaki); Hāwea (also: Lake Hawea); Waikaremoana (also: Lake Waikaremoana); Benmore (also: Lake Benmore); Ellesmere (also: Lake Ellesmere, Te Waihora, Lake Ellesmere Te Waihora)
  - Source: <https://wldb.ilec.or.jp/Search/CountryLakeList/NZ?latitude_n=ASC>
  - Check: Taupō, Wānaka, Manapōuri, Pūkaki, Hāwea macrons. Should Ellesmere be shown as “Te Waihora / Lake Ellesmere”?

- [ ] **`a-geo-si-lakes`**: Name one of the six major lakes in the Waitaki hydro scheme.
  - Scope: The six major lakes in the Waitaki hydro scheme, including the three natural headwater lakes. “Lake” is optional.
  - Answers: Lake Tekapo (also: Tekapo); Lake Pūkaki (also: Pukaki); Lake Ōhau (also: Ohau); Lake Benmore (also: Benmore); Lake Aviemore (also: Aviemore); Lake Waitaki (also: Waitaki)
  - Source: <https://www.meridianenergy.co.nz/power-stations/hydro>
  - Check: Pūkaki and Ōhau macrons.

- [ ] **`b-geo-rotorua`**: Name one of the twelve Rotorua Te Arawa lakes.
  - Scope: The twelve lakes in the regional protection programme. “Lake” is optional.
  - Answers: Rotorua (also: Lake Rotorua); Tarawera (also: Lake Tarawera); Rotoiti (also: Lake Rotoiti); Tikitapu (also: Blue Lake, Lake Tikitapu); Rotokākahi (also: Green Lake, Lake Rotokakahi); Ōkareka (also: Lake Okareka); Ōkataina (also: Lake Okataina); Rotomā (also: Lake Rotoma); Rotoehu (also: Lake Rotoehu); Rotomahana (also: Lake Rotomahana); Rerewhakaaitu (also: Lake Rerewhakaaitu); Ōkaro (also: Lake Okaro)
  - Source: <https://lakeswaterquality.co.nz/rotorua-lakes/>
  - Check: Twelve lake names: Rotokākahi, Ōkareka, Ōkataina, Rotomā, Ōkaro. Is it “Tikitapu” or “Tīkitapu”?

- [ ] **`b-geo-rivers`**: Name one of New Zealand’s ten longest rivers in Te Ara’s table.
  - Scope: Use the river name; “River” is optional. Lengths are those in the Te Ara reference table.
  - Answers: Waikato (also: Waikato River); Clutha (also: Clutha River, Mata Au); Whanganui (also: Whanganui River, Wanganui); Taieri (also: Taieri River); Rangitīkei (also: Rangitikei River); Mataura (also: Mataura River); Waiau (also: Waiau River); Clarence (also: Clarence River); Waitaki (also: Waitaki River); Ōreti (also: Oreti River)
  - Source: <https://teara.govt.nz/en/table/14687/new-zealands-longest-rivers>
  - Check: Rangitīkei and Ōreti macrons. Should Clutha be shown as “Clutha / Mata-Au” (official dual name)?

- [ ] **`a-geo-canterbury-councils`**: Name a territorial authority in the Canterbury region.
  - Scope: The ten territorial authorities listed by Environment Canterbury, including cross-boundary Waitaki. Place names count.
  - Answers: Ashburton District Council (also: Ashburton); Christchurch City Council (also: Christchurch); Hurunui District Council (also: Hurunui); Kaikōura District Council (also: Kaikoura); Mackenzie District Council (also: Mackenzie); Selwyn District Council (also: Selwyn); Timaru District Council (also: Timaru); Waimakariri District Council (also: Waimakariri); Waimate District Council (also: Waimate); Waitaki District Council (also: Waitaki)
  - Source: <https://www.ecan.govt.nz/about/your-council/our-team/councils-in-canterbury>
  - Check: Kaikōura macron (council name vs place name).

- [ ] **`b-life-rail`**: Name a Metlink passenger train line.
  - Scope: The five lines in the Wellington regional rail network. “Line” is optional.
  - Answers: Johnsonville (also: Johnsonville Line); Kāpiti (also: Kapiti Line); Hutt Valley (also: Hutt Valley Line); Wairarapa (also: Wairarapa Line); Melling (also: Melling Line)
  - Source: <https://www.metlink.org.nz/getting-started/maps>
  - Check: Kāpiti Line macron (Metlink uses “Kāpiti Line”).

- [ ] **`nature-walks`**: Name a New Zealand Great Walk.
  - Scope: The 11 designated Great Walks at the end of 2024, including the river journey. “Track” is optional.
  - Answers: Milford Track (also: Milford); Routeburn Track (also: Routeburn); Kepler Track (also: Kepler); Abel Tasman Coast Track (also: Abel Tasman, Abel Tasman Track); Tongariro Northern Circuit (also: Northern Circuit); Heaphy Track (also: Heaphy); Rakiura Track (also: Rakiura); Lake Waikaremoana (also: Waikaremoana, Lake Waikaremoana Track); Whanganui Journey (also: Whanganui River Journey, Whanganui); Paparoa Track (also: Paparoa); Tuatapere Hump Ridge Track (also: Hump Ridge, Hump Ridge Track)
  - Source: <https://www.doc.govt.nz/parks-and-recreation/things-to-do/walking-and-tramping/great-walks/>
  - Check: Tongariro, Rakiura, Waikaremoana, Whanganui Journey names.

- [ ] **`a-geo-si-great-walks`**: Name a Department of Conservation Great Walk on the South Island or Rakiura.
  - Scope: The eight designated Great Walks on these islands at the end of 2024. “Track” is optional.
  - Answers: Abel Tasman Coast Track (also: Abel Tasman); Heaphy Track (also: Heaphy); Paparoa Track (also: Paparoa); Routeburn Track (also: Routeburn); Milford Track (also: Milford); Kepler Track (also: Kepler); Rakiura Track (also: Rakiura); Tuatapere Hump Ridge Track (also: Hump Ridge Track, Hump Ridge)
  - Source: <https://www.doc.govt.nz/parks-and-recreation/things-to-do/walking-and-tramping/great-walks/>
  - Check: Rakiura Track name.

- [ ] **`b-geo-realm`**: Name a part of the Realm of New Zealand.
  - Scope: The five constituent areas; they do not all have the same constitutional status.
  - Answers: New Zealand (also: NZ, Aotearoa); Cook Islands; Niue; Tokelau; Ross Dependency
  - Source: <https://www.govt.nz/browse/engaging-with-government/government-in-new-zealand/new-zealands-constitution/>
  - Check: Alias “Aotearoa” for New Zealand: accept or not?

- [ ] **`easy-nz-mountains`**: Name one of New Zealand’s two highest mountains.
  - Scope: Use the official or common mountain name.
  - Answers: Aoraki / Mount Cook (also: Aoraki, Mount Cook); Mount Tasman (also: Tasman)
  - Source: <https://www.linz.govt.nz/products-services/data/types-linz-data/nz-geographic-features>
  - Check: Aoraki / Mount Cook formatting.

- [ ] **`a-sport-npc-2024`**: Name a team in the 2024 Bunnings NPC.
  - Scope: All fourteen provincial teams in the 2024 competition are accepted.
  - Answers: Auckland; Bay of Plenty; Canterbury; Counties Manukau; Hawke’s Bay; Manawatū; North Harbour; Northland; Otago; Southland; Taranaki; Tasman; Waikato; Wellington
  - Source: <https://www.nzrugby.co.nz/teams-and-competitions/bunnings-npc/>
  - Check: Manawatū macron (team name as used by NZ Rugby: “Manawatū Turbos”).

## 4. Native species names

Check Māori names, macrons, and whether the Māori or English name is shown first.

- [ ] **`nature-kiwi`**: Name one of the five living kiwi species.
  - Scope: Use a common species name, not just “kiwi” or a regional population.
  - Answers: Brown kiwi (also: North Island brown kiwi); Little spotted kiwi (also: Kiwi pukupuku); Great spotted kiwi (also: Roroa); Rowi (also: Okarito kiwi, Okarito brown kiwi); Tokoeka (also: Southern brown kiwi)
  - Source: <https://www.doc.govt.nz/nature/native-animals/birds/birds-a-z/kiwi/facts/>
  - Check: Rowi, tokoeka, kiwi pukupuku, roroa. Alias “Okarito kiwi” (Ōkārito).

- [ ] **`nature-banknotes`**: Name a bird on a Series 7 New Zealand banknote.
  - Scope: The birds on the backs of the $5, $10, $20, $50 and $100 notes. English or Māori names count.
  - Answers: Yellow-eyed penguin (also: Hoiho); Blue duck (also: Whio); New Zealand falcon (also: Karearea, NZ falcon, Falcon); Kōkako (also: North Island kokako); Yellowhead (also: Mohua, Yellow head)
  - Source: <https://www.rbnz.govt.nz/money-and-cash/banknotes-and-coins/banknotes-in-circulation>
  - Check: Hoiho, whio, kārearea (alias stored as “Karearea”), kōkako, mohua.

- [ ] **`easy-nz-parrots`**: Name a native New Zealand parrot other than a parakeet.
  - Scope: Use one of the three commonly recognised native non-parakeet parrots.
  - Answers: kea; kākā (also: kaka); kākāpō (also: kakapo)
  - Source: <https://www.doc.govt.nz/nature/native-animals/birds/>
  - Check: kea, kākā, kākāpō.

- [ ] **`a-nature-nz-parrots`**: Name a native New Zealand parrot in the Nestor or Cyanoramphus genera.
  - Scope: Use one of the extant New Zealand species in those two genera; subspecies are not separate answers.
  - Answers: kea; kākā (also: kaka); red-crowned parakeet (also: kākāriki); yellow-crowned parakeet; orange-fronted parakeet; Antipodes parakeet; Reischek’s parakeet; Forbes’ parakeet
  - Source: <https://www.doc.govt.nz/nature/native-animals/birds/birds-a-z/nz-parakeet-kakariki/>
  - Check: kākā, kākāriki.

- [ ] **`a-nature-weta`**: Name a New Zealand wētā group.
  - Scope: DOC recognises five broad wētā groups: tree, giant, ground, cave and tusked wētā.
  - Answers: tree wētā (also: tree weta); giant wētā (also: giant weta); ground wētā (also: ground weta); cave wētā (also: cave weta); tusked wētā (also: tusked weta)
  - Source: <https://www.doc.govt.nz/nature/native-animals/invertebrates/weta/>
  - Check: wētā macrons.

- [ ] **`a-nature-whitebait`**: Name a New Zealand whitebait species.
  - Scope: The five native galaxiid species whose young make up the New Zealand whitebait catch.
  - Answers: īnanga (also: inanga); kōaro (also: koaro); giant kōkopu (also: giant kokopu); banded kōkopu (also: banded kokopu); shortjaw kōkopu (also: shortjaw kokopu)
  - Source: <https://www.doc.govt.nz/nature/native-animals/freshwater-fish/whitebait/>
  - Check: īnanga, kōaro, kōkopu macrons.

- [ ] **`a-nature-penguins`**: Name a penguin species that breeds in New Zealand.
  - Scope: The six breeders on New Zealand islands, including the subantarctic islands but excluding the Ross Dependency.
  - Answers: little penguin (also: kororā, korora); yellow-eyed penguin (also: hoiho); Fiordland crested penguin (also: tawaki); Snares crested penguin (also: Snares penguin); eastern rockhopper penguin; erect-crested penguin
  - Source: <https://www.doc.govt.nz/globalassets/documents/conservation/marine-and-coastal/marine-protected-areas/mpa-publications/habitat-use-and-movement-patterns-2020.pdf#page=78>
  - Check: kororā, hoiho, tawaki.

- [ ] **`easy-nz-trees`**: Name New Zealand’s Christmas tree, its red pine, or its giant conifer/gum tree.
  - Scope: Give the common tree name.
  - Answers: pōhutukawa (also: pohutukawa); rimu; kauri
  - Source: <https://www.doc.govt.nz/nature/native-plants/>
  - Check: pōhutukawa, rimu, kauri; prompt wording “Christmas tree”.

## 5. Map routes and wildlife names

Shown on the map and results screens, not in questions.

- [ ] **Route `cape-to-bluff`** (Cape to Bluff): Cape Rēinga → Auckland → Tongariro → Wellington → Bluff
- [ ] **Route `alpine`** (Southern Alps): Arthur’s Pass → Aoraki / Mount Cook → Lindis Pass → Wānaka → Piopiotahi
- [ ] **Route `east-coast`** (East Coast Ramble): Gisborne → Ōpōtiki → Whakatāne → Tauranga → Coromandel
- [ ] **Route `southern-lakes`** (Southern Lakes): Queenstown → Arrowtown → Cromwell → Alexandra → Dunedin
- [ ] **Route `volcanic`** (Volcanic Plateau): Rotorua → Taupō → Tongariro → Whanganui → New Plymouth
- [ ] **Route `top-south`** (Top of the South): Picton → Marlborough Sounds → Nelson → Kahurangi → Westport
- [ ] **Route `waikato`** (Waikato and the Coast): Hamilton → Cambridge → Waitomo → Raglan → Kāwhia
  - Check: macrons (Rēinga, Wānaka, Ōpōtiki, Whakatāne, Taupō, Kāwhia). Is “Cape Rēinga” right, or should it be “Cape Reinga / Te Rerenga Wairua”? “Piopiotahi” is used for Milford Sound: should it be “Piopiotahi / Milford Sound”?

- [ ] **Wildlife bands**: Tūī (10 km), Pīwakawaka (25 km), Kererū (40 km), Takahē (55 km), Kākāpō (75 km), Tuatara (100 km)
  - Check: names and macrons; the band descriptions are editorial rarity estimates, not conservation status.

- [ ] **Travel route “Aotearoa road trip”**: Auckland → Wellington → Christchurch → Queenstown → Bluff
  - Check: route name uses “Aotearoa”; fine as is?

## 6. Questions in open pull requests (not yet on `main`)

These are waiting in open PRs and need the same checks once they're merged. They aren't quoted here because their text may still change.

- [ ] PR #21 (Easy NZ batch 1): `easy-nz-haka` (Ka Mate, Kapa o Pango), `easy-nz-loanwords-home` (whānau, marae, hāngī), `easy-nz-loanwords-welcome` (waka, hongi, pōwhiri), `easy-nz-place-names` (Aotearoa, Rakiura), `easy-nz-lakes` (Lake Taupō)
- [ ] PR #24 (Easy NZ batch 2): `easy-nz-volcanoes`, `easy-nz-glaciers` (English or Māori names), `easy-nz-fiords` (English or Māori names), `easy-nz-greetings` (te reo greetings), `easy-nz-pounamu` (pounamu, hei tiki, hei matau), `easy-nz-emblems` (native plant names)

## Out of scope

Overseas questions (Australia, Japan, UK) and non-Māori personal names were not included. Factual accuracy of answers and source links is covered by #8 and #9.
