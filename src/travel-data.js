import { EASY_NZ_BATCH_2 } from './questions-easy-nz-2.js';
const q=(id,country,category,prompt,scope,source,rows)=>({id,country,category,difficulty:'easy',prompt,scope,source,answers:rows.map(([text,band,...aliases],i)=>({id:`${id}-${i}`,text,band,aliases}))});
const r=(id,name,country,landmarks)=>({id,name,country,landmarks:landmarks.map(([name,km,lon,lat])=>({name,km,lon,lat}))});
export const DESTINATIONS=[
 {id:'nz',name:'New Zealand',center:[174,-41],route:r('travel-nz','Aotearoa road trip','nz',[['Auckland',0,174.76,-36.85],['Wellington',120,174.78,-41.29],['Christchurch',280,172.64,-43.53],['Queenstown',450,168.66,-45.03],['Bluff',700,168.33,-46.6]])},
 {id:'au',name:'Australia',center:[134,-25],route:r('travel-au','Australia highlights','au',[['Sydney',0,151.21,-33.87],['Canberra',120,149.13,-35.28],['Melbourne',280,144.96,-37.81],['Adelaide',450,138.60,-34.93],['Uluru',700,131.04,-25.34]])},
 {id:'jp',name:'Japan',center:[138,36],route:r('travel-jp','Japan highlights','jp',[['Tokyo',0,139.69,35.68],['Mount Fuji',120,138.73,35.36],['Kyoto',280,135.77,35.01],['Osaka',450,135.50,34.69],['Hiroshima',700,132.46,34.39]])},
 {id:'uk',name:'United Kingdom',center:[-2,54],route:r('travel-uk','UK highlights','uk',[['London',0,-0.13,51.51],['Bath',120,-2.36,51.38],['Cardiff',280,-3.18,51.48],['Liverpool',450,-2.99,53.41],['Edinburgh',700,-3.19,55.95]])}
];
const NZ='https://www.govt.nz/browse/'; const AU='https://www.pmc.gov.au/resources/australian-symbols-booklet'; const JP='https://www.japan.travel/en/'; const UK='https://www.parliament.uk/';
const EASY_NZ_CORE=[
 q('easy-nz-island','nz','Geography','Name one of New Zealand’s two main islands.','Use the English or Māori name.',NZ,[['North Island',0,'Te Ika-a-Māui'],['South Island',5,'Te Waipounamu']]),
 q('easy-nz-rugby','nz','Sport','Name a senior New Zealand fifteen-a-side rugby-union team.','Use the official team nickname; exclude sevens teams.','https://www.allblacks.com/teams/',[['All Blacks',0],['Black Ferns',5]]),
 q('easy-nz-flag','nz','Culture and language','Name a colour on New Zealand’s national flag.','Use one of its three colours.',NZ,[['red',0],['blue',2],['white',5]]),
 q('easy-nz-summer','nz','Nature and general knowledge','Name a summer month in New Zealand.','Use a month in the Southern Hemisphere summer.',NZ,[['December',0],['January',2],['February',5]]),
 q('easy-nz-winter','nz','Nature and general knowledge','Name a winter month in New Zealand.','Use a month in the Southern Hemisphere winter.',NZ,[['June',0],['July',2],['August',5]]),
 q('easy-nz-parrots','nz','Nature and general knowledge','Name a native New Zealand parrot other than a parakeet.','Use one of the three commonly recognised native non-parakeet parrots.','https://www.doc.govt.nz/nature/native-animals/birds/',[['kea',0],['kākā',2,'kaka'],['kākāpō',5,'kakapo']]),
 q('easy-nz-official-language','nz','Culture and language','Name an official language established by New Zealand legislation before 2024.','Do not answer English.','https://www.legislation.govt.nz/',[['te reo Māori',2,'Māori','Maori'],['New Zealand Sign Language',5,'NZSL']]),
 q('easy-nz-capital','nz','History','Name a New Zealand capital city since the colony became separate in 1841.','Give a city that has held national-capital status.','https://nzhistory.govt.nz/politics/first-government-and-capital',[['Auckland',0],['Wellington',5]]),
 q('easy-nz-coins','nz','Kiwi life','Name a current New Zealand coin denomination.','Use one denomination in cents or dollars.','https://www.rbnz.govt.nz/money-and-cash/coins',[['10 cents',0,'10c'],['20 cents',1,'20c'],['50 cents',2,'50c'],['1 dollar',4,'$1'],['2 dollars',5,'$2']]),
 q('easy-nz-cities','nz','Geography','Name a city in New Zealand’s South Island.','Use one of the four South Island city councils.','https://www.lgnz.co.nz/local-government-in-nz/',[['Christchurch',0],['Dunedin',2],['Invercargill',4],['Nelson',5]]),
 q('easy-nz-public-holiday','nz','History','Name the holiday marking the Treaty’s first signing or the April war-remembrance holiday.','Give the nationwide holiday name.','https://www.employment.govt.nz/leave-and-holidays/public-holidays/public-holidays-in-new-zealand',[['Waitangi Day',2],['ANZAC Day',5,'Anzac Day']]),
 q('easy-nz-mountains','nz','Geography','Name one of New Zealand’s two highest mountains.','Use the official or common mountain name.','https://www.linz.govt.nz/products-services/data/types-linz-data/nz-geographic-features',[['Aoraki / Mount Cook',2,'Aoraki','Mount Cook'],['Mount Tasman',5,'Tasman']]),
 q('easy-nz-trees','nz','Nature and general knowledge','Name New Zealand’s Christmas tree, its red pine, or its giant conifer/gum tree.','Give the common tree name.','https://www.doc.govt.nz/nature/native-plants/',[['pōhutukawa',0,'pohutukawa'],['rimu',2],['kauri',5]]),
 q('easy-nz-treaty','nz','History','Name a language in which Te Tiriti o Waitangi was written in 1840.','Use the language of one of the two texts.','https://nzhistory.govt.nz/politics/treaty/read-the-treaty',[['English',0],['Māori',5,'Maori','te reo Māori']])
];
export const TRAVEL_QUESTIONS=[
 q('au-coat','au','Nature and general knowledge','Name an animal supporting Australia’s Commonwealth Coat of Arms.','Use one of the two supporters.','https://www.pmc.gov.au/resources/australian-symbols-booklet/national-symbols/commonwealth-coat-arms',[['kangaroo',1],['emu',5]]),
 q('au-states','au','Geography','Name an Australian state.','Do not give a territory.',AU,[['New South Wales',0],['Victoria',1],['Queensland',2],['South Australia',3],['Western Australia',4],['Tasmania',5]]),
 q('au-territories','au','Geography','Name one of Australia’s two self-governing mainland territories.','Use the territory name.',AU,[['Australian Capital Territory',2,'ACT'],['Northern Territory',5,'NT']]),
 q('au-flag','au','Culture and language','Name a colour on Australia’s national flag.','Use one of its three colours.','https://www.pmc.gov.au/honours-and-symbols/australian-national-symbols/australian-flags',[['red',0],['blue',2],['white',5]]),
 q('au-colours','au','Culture and language','Name an Australian national colour.','Use one of the formally recognised colours.','https://www.pmc.gov.au/honours-and-symbols/australian-national-symbols/australian-national-colours',[['green',2],['gold',5]]),
 q('au-olympics','au','Sport','Name an Australian city that has hosted the Summer Olympic Games through 2024.','Use a host city, not a future host.','https://olympics.com/ioc/olympic-games',[['Melbourne',2],['Sydney',5]]),
 q('au-ashes','au','Sport','Name a country that contests the men’s Ashes cricket series.','Use a competing national side.','https://www.icc-cricket.com/',[['Australia',2],['England',5]]),
 q('au-summer','au','Nature and general knowledge','Name a summer month in Australia.','Use a Southern Hemisphere summer month.',AU,[['December',0],['January',2],['February',5]]),
 q('au-winter','au','Nature and general knowledge','Name a winter month in Australia.','Use a Southern Hemisphere winter month.',AU,[['June',0],['July',2],['August',5]]),
 q('au-stars','au','Culture and language','Name a star symbol on Australia’s national flag.','Use one of the two named star features.','https://www.pmc.gov.au/honours-and-symbols/australian-national-symbols/australian-flags',[['Southern Cross',2],['Commonwealth Star',5]]),
 q('au-capitals','au','Geography','Name a capital city of an Australian state.','Do not give the national capital.',AU,[['Sydney',0],['Melbourne',1],['Brisbane',2],['Adelaide',3],['Perth',4],['Hobart',5]]),
 q('au-animals','au','Nature and general knowledge','Name Australia’s tree-dwelling eucalyptus specialist or its cube-dropping burrower.','Give the animal name.','https://www.australia.com/en/facts-and-planning.html',[['koala',2],['wombat',5]]),
 q('au-reef','au','Geography','Name the World Heritage coral reef off Queensland or the Northern Territory park that includes Ubirr.','Give the place name.','https://whc.unesco.org/en/statesparties/au',[['Great Barrier Reef',2],['Kakadu National Park',5]]),
 q('au-food','au','Kiwi life','Name Bega’s yeast spread or Arnott’s chocolate biscuit.','Give the product name.','https://www.australia.com/en/facts-and-planning.html',[['Vegemite',2],['Tim Tam',5]]),
 q('jp-islands','jp','Geography','Name one of Japan’s four largest main islands.','Use a largest main island.','https://www.japan.go.jp/',[['Honshu',0],['Hokkaido',2],['Kyushu',4],['Shikoku',5]]),
 q('jp-flag','jp','Culture and language','Name a colour on Japan’s national flag.','Use either flag colour.','https://www.japan.go.jp/',[['red',2],['white',5]]),
 q('jp-writing','jp','Culture and language','Name a main Japanese writing system.','Use one of the three systems taught together.','https://www.japan.go.jp/',[['hiragana',0],['katakana',2],['kanji',5]]),
 q('jp-seasons','jp','Nature and general knowledge','Name a traditional season in Japan.','Use one of the four seasons.','https://www.japan.travel/en/',[['spring',0],['summer',1],['autumn',3,'fall'],['winter',5]]),
 q('jp-cities','jp','Geography','Name Japan’s capital or the capital of Kanagawa Prefecture.','Give the city name.','https://www.stat.go.jp/english/data/handbook/',[['Tokyo',2],['Yokohama',5]]),
 q('jp-pokemon-starters','jp','Music and entertainment','Name an original Pokémon video-game starter.','Use a starter from the original Japanese Red and Green games.','https://www.pokemon.com/',[['Bulbasaur',0],['Charmander',2],['Squirtle',5]]),
 q('jp-pokemon-colours','jp','Music and entertainment','Name an original Pokémon Game Boy version released in Japan.','Use the 1996 pair, not a later colour.','https://www.nintendo.co.jp/',[['Red',2],['Green',5]]),
 q('jp-ghibli','jp','Music and entertainment','Name a founding Studio Ghibli figure.','Use one of the three founders.','https://www.ghibli.jp/',[['Hayao Miyazaki',0],['Isao Takahata',2],['Toshio Suzuki',5]]),
 q('jp-mountains','jp','Geography','Name Japan’s highest mountain or the active volcano near Kumamoto.','Give the mountain name.','https://www.japan.travel/en/',[['Mount Fuji',2,'Fuji'],['Mount Aso',5,'Aso']]),
 q('jp-food','jp','Kiwi life','Name a Japanese dish made with vinegared rice or wheat noodles in broth.','Give the common dish name.',JP,[['sushi',2],['ramen',5]]),
 q('jp-capitals','jp','History','Name Japan’s current capital or the city that was its imperial capital immediately before 1868.','Give the city name.',JP,[['Tokyo',2],['Kyoto',5]]),
 q('jp-rail','jp','Kiwi life','Give the Japanese name for bullet trains or expand the railway-company abbreviation JR.','Give the Japanese rail term or company name.','https://www.jreast.co.jp/e/',[['Shinkansen',5,'bullet train'],['Japan Railways',2,'Japan Rail']]),
 q('jp-sports','jp','Sport','Name a Japanese sport involving wrestlers in a ring or fencing with bamboo swords.','Give the sport name.',JP,[['sumo',2],['kendo',5]]),
 q('jp-culture','jp','Culture and language','Name the Japanese art of paper folding or flower arrangement.','Give the art form.',JP,[['origami',2],['ikebana',5]]),
 q('uk-countries','uk','Geography','Name a constituent country of the United Kingdom.','Use one of the four constituent countries.','https://www.gov.uk/government/organisations/office-for-national-statistics',[['England',0],['Scotland',1],['Wales',3],['Northern Ireland',5]]),
 q('uk-capitals','uk','Geography','Name a capital of a UK constituent country.','Use one of the four capitals.',UK,[['London',0],['Edinburgh',1],['Cardiff',3],['Belfast',5]]),
 q('uk-flag','uk','Culture and language','Name a colour on the Union Flag.','Use one of its three colours.','https://commonslibrary.parliament.uk/research-briefings/sn04474/',[['red',0],['blue',2],['white',5]]),
 q('uk-hogwarts','uk','Music and entertainment','Name a Hogwarts house from the Harry Potter novels.','Use one of the four houses.','https://www.wizardingworld.com/',[['Gryffindor',0],['Hufflepuff',1],['Ravenclaw',3],['Slytherin',5]]),
 q('uk-beatles','uk','Music and entertainment','Name a member of the Beatles’ classic 1962–70 line-up.','Use a full name or surname.','https://www.thebeatles.com/',[['John Lennon',0,'Lennon','John'],['Paul McCartney',1,'McCartney','Paul'],['George Harrison',3,'Harrison','George'],['Ringo Starr',5,'Starr','Ringo']]),
 q('uk-banknotes','uk','History','Name a monarch portrayed on a Bank of England note in circulation during 2024.','Use one of the two monarchs.','https://www.bankofengland.co.uk/banknotes',[['Queen Elizabeth II',2,'Elizabeth II'],['King Charles III',5,'Charles III']]),
 q('uk-great-britain','uk','Geography','Name a nation on the island of Great Britain.','Do not answer Northern Ireland.','https://www.ons.gov.uk/',[['England',0],['Scotland',2],['Wales',5]]),
 q('uk-islands','uk','Geography','Name one of the two largest islands in the British Isles.','Use the island name.','https://www.ordnancesurvey.co.uk/',[['Great Britain',2],['Ireland',5]]),
 q('uk-brontes','uk','Culture and language','Name a Brontë sister who wrote novels.','Use a full name or first name.','https://www.bl.uk/',[['Charlotte Brontë',0,'Charlotte Bronte','Charlotte'],['Emily Brontë',2,'Emily Bronte','Emily'],['Anne Brontë',5,'Anne Bronte','Anne']]),
 q('uk-cities','uk','Geography','Name the Beatles’ hometown or the city home to Old Trafford football ground.','Give the city name.',UK,[['Liverpool',2],['Manchester',5]]),
 q('uk-landmarks','uk','Geography','Name London’s clock tower nickname or its famous bascule bridge.','Give the landmark name.',UK,[['Big Ben',2],['Tower Bridge',5]]),
 q('uk-food','uk','Kiwi life','Name the British dish of fried fish with chips or the baked item traditionally served with clotted cream and jam.','Give the food name.',UK,[['fish and chips',2],['scone',5]]),
 q('uk-mountains','uk','Geography','Name the highest mountain in the UK or the highest mountain in Wales.','Give the mountain name.','https://www.nationalparks.uk/',[['Ben Nevis',2],['Yr Wyddfa',5,'Snowdon']]),
 q('uk-sports','uk','Sport','Name a sport played at Wimbledon or Lord’s.','Give the sport name.',UK,[['tennis',2],['cricket',5]])
];
// Later Easy NZ batches go after the core list, so the daily schedule's order stays fixed.
export const EASY_NZ_QUESTIONS=[...EASY_NZ_CORE,...EASY_NZ_BATCH_2];
