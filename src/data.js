import { EXTRA_QUESTIONS_A } from './questions-a.js';
import { EXTRA_QUESTIONS_B } from './questions-b.js';
import { MUSIC_REPLACEMENTS } from './questions-music.js';
/** Original questions. Bands are editorial popularity estimates, not player data. */
export const CATEGORIES = ['Kiwi life', 'Geography', 'Music and entertainment', 'History', 'Sport', 'Culture and language', 'Nature and general knowledge'];
export const BANDS = [
  {id:'tui',name:'Tūī',emoji:'🐦',km:10}, {id:'fantail',name:'Pīwakawaka',emoji:'🪶',km:25},
  {id:'kereru',name:'Kererū',emoji:'🕊️',km:40}, {id:'takahe',name:'Takahē',emoji:'🐤',km:55},
  {id:'kakapo',name:'Kākāpō',emoji:'🦜',km:75}, {id:'tuatara',name:'Tuatara',emoji:'🦎',km:100},
];
const q = (id,category,prompt,scope,source,rows) => ({id,category:CATEGORIES[category],prompt,scope,source,
  answers:rows.map(([text,band,...aliases],i)=>({id:`${id}-${i}`,text,band,aliases}))});
const money='https://www.rbnz.govt.nz/money-and-cash/banknotes-and-coins/banknotes-in-circulation';
const pm='https://www3.parliament.nz/en/visit-and-learn/mps-and-parliaments-1854-onwards/prime-ministers-of-new-zealand-since-1856/';
const reo='https://newzealandcurriculum.tahurangi.education.govt.nz/mi/kauwhata-reo-online/he-reo-tupu-he-reo-ora---ng-tau-unit-6/5637257089.p';
const BASE_QUESTIONS = [
  q('life-portraits',0,'Name a person on a New Zealand banknote.','The five Series 7 notes introduced in 2015–2016. A surname counts.',money,[
    ['Edmund Hillary',0,'Hillary','Sir Edmund Hillary'],['Kate Sheppard',1,'Sheppard'],['Elizabeth II',2,'Queen Elizabeth','Queen Elizabeth II','Elizabeth'],['Ernest Rutherford',4,'Rutherford','Lord Rutherford'],['Āpirana Ngata',5,'Ngata','Sir Apirana Ngata']]),
  q('life-holidays',0,'Name a nationwide New Zealand public holiday in 2023.','Name the holiday, not its date. Regional anniversaries do not count.','https://www.employment.govt.nz/leave-and-holidays/public-holidays/public-holidays-and-anniversary-dates',[
    ['Christmas Day',0,'Christmas'],['Waitangi Day',0,'Waitangi'],['Anzac Day',1,'Anzac'],['Matariki',2],['New Year’s Day',1,'New Years Day','New Year'],['Boxing Day',2],['Good Friday',3],['Easter Monday',3],['Labour Day',4,'Labor Day'],['King’s Birthday',4,'Kings Birthday'],['Day after New Year’s Day',5,'2 January','January 2','Second of January','Day after New Years']]),
  q('life-coins',0,'Name a New Zealand circulating coin denomination.','The five denominations in the 2006 coin set. Enter a value such as “10 cents”.','https://www.rbnz.govt.nz/money-and-cash/banknotes-and-coins/coins-in-circulation',[
    ['1 dollar',0,'$1','one dollar','1'],['2 dollars',1,'$2','two dollars','2'],['10 cents',2,'10c','ten cents','10'],['20 cents',4,'20c','twenty cents','20'],['50 cents',5,'50c','fifty cents','50']]),
  q('geo-parks',1,'Name a New Zealand national park.','One of the 13 national parks at the end of 2023. Te Urewera has had a different legal status since 2014.','https://www.doc.govt.nz/parks-and-recreation/places-to-go/national-parks/',[
    ['Tongariro',0,'Tongariro National Park'],['Fiordland',0,'Fiordland National Park'],['Abel Tasman',1,'Abel Tasman National Park'],['Aoraki / Mount Cook',2,'Aoraki','Mount Cook','Aoraki Mount Cook National Park'],['Arthur’s Pass',2,'Arthurs Pass','Arthurs Pass National Park'],['Westland Tai Poutini',3,'Westland','Westland National Park','Westland Tai Poutini National Park'],['Mount Aspiring',3,'Mount Aspiring National Park'],['Egmont',3,'Egmont National Park','Taranaki','Taranaki Maunga'],['Kahurangi',4,'Kahurangi National Park'],['Nelson Lakes',4,'Nelson Lakes National Park'],['Rakiura',4,'Rakiura National Park'],['Whanganui',5,'Whanganui National Park'],['Paparoa',5,'Paparoa National Park']]),
  q('geo-regions',1,'Name one of New Zealand’s 16 regions.','Use a region in the 2023 Census; not a city or district within it.','https://www.stats.govt.nz/tools/2023-census-place-summaries/',[
    ['Auckland',0,'Tamaki Makaurau'],['Wellington',0],['Canterbury',1],['Waikato',1],['Otago',2],['Northland',2],['Bay of Plenty',2,'BOP'],['Hawke’s Bay',3,'Hawkes Bay'],['Southland',3],['Taranaki',3],['Manawatū-Whanganui',4,'Manawatu Wanganui','Horizons'],['West Coast',4],['Gisborne',4,'Tairawhiti'],['Marlborough',4],['Tasman',5],['Nelson',5]]),
  q('geo-lakes',1,'Name a lake in the World Lake Database’s New Zealand list.','The 12 lakes on the ILEC country list. “Lake” is optional.','https://wldb.ilec.or.jp/Search/CountryLakeList/NZ?latitude_n=ASC',[
    ['Taupō',0,'Lake Taupo'],['Te Anau',1,'Lake Te Anau'],['Wakatipu',1,'Lake Wakatipu'],['Wānaka',2,'Lake Wanaka'],['Rotorua',2,'Lake Rotorua'],['Manapōuri',3,'Lake Manapouri'],['Tekapo',3,'Lake Tekapo'],['Pūkaki',4,'Lake Pukaki'],['Hāwea',4,'Lake Hawea'],['Waikaremoana',4,'Lake Waikaremoana'],['Benmore',5,'Lake Benmore'],['Ellesmere',5,'Lake Ellesmere','Te Waihora','Lake Ellesmere Te Waihora']]),
  q('music-middle-earth',2,'Name a film in Peter Jackson’s two Middle-earth trilogies.','The three Lord of the Rings films and three Hobbit films released from 2001 to 2014. The subtitle alone counts.','https://www.newzealand.com/int/feature/the-lord-of-the-rings-trilogy-filming-locations/',[
    ['The Fellowship of the Ring',0,'Fellowship of the Ring','The Lord of the Rings The Fellowship of the Ring'],['The Two Towers',1,'Two Towers','The Lord of the Rings The Two Towers'],['The Return of the King',2,'Return of the King','The Lord of the Rings The Return of the King'],['An Unexpected Journey',3,'The Hobbit An Unexpected Journey'],['The Desolation of Smaug',4,'Desolation of Smaug','The Hobbit The Desolation of Smaug'],['The Battle of the Five Armies',5,'Battle of the Five Armies','The Hobbit The Battle of the Five Armies']]),
  q('music-fellowship',2,'Name one of the nine members of the Fellowship of the Ring.','Characters in the fellowship formed at Rivendell in the film made in New Zealand. Character names, not actors.','https://www.newzealand.com/int/feature/the-lord-of-the-rings-trilogy-filming-locations/',[
    ['Frodo Baggins',0,'Frodo'],['Gandalf',0,'Gandalf the Grey'],['Aragorn',1,'Strider'],['Legolas',2],['Samwise Gamgee',2,'Sam','Sam Gamgee','Samwise'],['Gimli',3],['Boromir',4],['Peregrin Took',4,'Pippin','Pippin Took'],['Meriadoc Brandybuck',5,'Merry','Merry Brandybuck']]),
  q('music-albums',2,'Name a Crowded House studio album released by the end of 2024.','Eight studio albums; compilations and live albums do not count.','https://music.apple.com/us/artist/crowded-house/490131',[
    ['Crowded House',0],['Woodface',1],['Together Alone',2],['Temple of Low Men',3],['Time on Earth',4],['Intriguer',5],['Dreamers Are Waiting',4],['Gravity Stairs',3]]),
  q('history-recent-pm',3,'Name someone who served as New Zealand prime minister between 1990 and 2023.','Any time in office during those calendar years counts. Surnames are accepted.',pm,[
    ['Jacinda Ardern',0,'Ardern'],['John Key',0,'Key'],['Helen Clark',1,'Clark'],['Christopher Luxon',2,'Luxon'],['Chris Hipkins',2,'Hipkins','Christopher Hipkins'],['Jim Bolger',3,'Bolger','James Bolger'],['Jenny Shipley',3,'Shipley','Jennifer Shipley'],['Bill English',4,'English'],['Mike Moore',5,'Moore','Michael Moore'],['Geoffrey Palmer',5,'Palmer']]),
  q('history-earlier-pm',3,'Name someone who served as New Zealand prime minister between 1940 and 1989.','Any time in office during those calendar years counts. Surnames are accepted.',pm,[
    ['Robert Muldoon',0,'Muldoon','Rob Muldoon'],['David Lange',1,'Lange'],['Norman Kirk',1,'Kirk'],['Michael Joseph Savage',2,'Savage','Michael Savage'],['Peter Fraser',2,'Fraser'],['Keith Holyoake',3,'Holyoake'],['Walter Nash',3,'Nash'],['Sidney Holland',4,'Holland','Sid Holland'],['Bill Rowling',4,'Rowling','Wallace Rowling'],['Jack Marshall',5,'Marshall','John Marshall'],['Geoffrey Palmer',5,'Palmer']]),
  q('history-provinces',3,'Name one of New Zealand’s original six provinces.','The provinces established in 1853. New Plymouth’s later name, Taranaki, also counts.','https://teara.govt.nz/en/1966/provinces-and-provincial-districts',[
    ['Auckland',0],['Wellington',1],['Canterbury',2],['Otago',3],['Nelson',4],['New Plymouth',5,'Taranaki']]),
  q('sport-rugby',4,'Name an original New Zealand Super 12 franchise.','The five New Zealand teams in the inaugural 1996 competition. Team nicknames count.','https://en.wikipedia.org/wiki/1996_Super_12_season',[
    ['Crusaders',0,'Canterbury Crusaders'],['Blues',1,'Auckland Blues'],['Chiefs',2,'Waikato Chiefs'],['Hurricanes',4,'Wellington Hurricanes'],['Highlanders',5,'Otago Highlanders']]),
  q('sport-cricket',4,'Name one of New Zealand Cricket’s six Major Associations.','Regional association names or their men’s domestic team nicknames count.','https://www.nzc.nz/domestic/major-associations/',[
    ['Auckland',0,'Auckland Cricket','Auckland Aces','Aces'],['Canterbury',1,'Canterbury Cricket','Canterbury Kings','Kings'],['Wellington',2,'Cricket Wellington','Wellington Firebirds','Firebirds'],['Otago',3,'Otago Cricket','Otago Volts','Volts'],['Northern Districts',4,'Northern Districts Cricket','Northern Knights','Northern Brave','ND'],['Central Districts',5,'Central Districts Cricket','Central Stags','Stags','CD']]),
  q('sport-gold',4,'Name a sport in which New Zealand won Olympic gold by Tokyo 2020.','Summer Games through Tokyo (held in 2021). Broad sports count; common event names also count.','https://teara.govt.nz/en/table/37922/new-zealand-olympic-gold-medallists-1912-2022',[
    ['Rowing',0],['Athletics',0,'Track and field','Shot put','1500 metres','1500m','800m','5000m'],['Canoeing',1,'Canoe sprint','Kayaking','Canoe kayak'],['Sailing',2,'Yachting','Windsurfing'],['Rugby sevens',2,'Rugby','Sevens'],['Equestrian',3,'Eventing','Horse riding'],['Cycling',3,'Track cycling'],['Swimming',4],['Hockey',4,'Field hockey'],['Triathlon',5],['Boxing',5]]),
  q('culture-stars',5,'Name a star in the nine-star account of Matariki.','The nine names described by Te Papa. Traditions differ between iwi; this question uses that account.','https://www.tepapa.govt.nz/digital-museum/explore-digital-museum/matariki-maori-new-year/what-and-who-matariki',[
    ['Matariki',0],['Pōhutukawa',1],['Waitī',2],['Waitā',2],['Tupuānuku',3,'Tupu a nuku','Tipuanuku'],['Tupuārangi',3,'Tupu a rangi','Tipuarangi'],['Waipuna-ā-rangi',4,'Waipunarangi'],['Ururangi',4],['Hiwa-i-te-rangi',5,'Hiwaiterangi','Hiwa i te Rangi']]),
  q('culture-days',5,'Name a day of the week in te reo Māori.','Either the widely taught Rāhina set or transliterated names such as Mane counts. English names do not.',reo,[
    ['Rāhina',0,'Mane'],['Rātū',1,'Turei'],['Rāapa',2,'Wenerei'],['Rāpare',3,'Taite'],['Rāmere',3,'Paraire'],['Rāhoroi',4,'Hatarei'],['Rātapu',5,'Wiki']]),
  q('culture-numbers',5,'Write a number from one to ten in te reo Māori.','Write the Māori word, not a digit. Each number is a separate answer.',reo,[
    ['Tahi',0],['Rua',0],['Toru',1],['Whā',2],['Rima',2],['Ono',3],['Whitu',4],['Waru',4],['Iwa',5],['Tekau',3]]),
  q('nature-kiwi',6,'Name one of the five living kiwi species.','Use a common species name, not just “kiwi” or a regional population.','https://www.doc.govt.nz/nature/native-animals/birds/birds-a-z/kiwi/facts/',[
    ['Brown kiwi',0,'North Island brown kiwi'],['Little spotted kiwi',2,'Kiwi pukupuku'],['Great spotted kiwi',3,'Roroa'],['Rowi',4,'Okarito kiwi','Okarito brown kiwi'],['Tokoeka',5,'Southern brown kiwi']]),
  q('nature-banknotes',6,'Name a bird on a Series 7 New Zealand banknote.','The birds on the backs of the $5, $10, $20, $50 and $100 notes. English or Māori names count.',money,[
    ['Yellow-eyed penguin',0,'Hoiho'],['Blue duck',2,'Whio'],['New Zealand falcon',3,'Karearea','NZ falcon','Falcon'],['Kōkako',4,'North Island kokako'],['Yellowhead',5,'Mohua','Yellow head']]),
  q('nature-walks',6,'Name a New Zealand Great Walk.','The 11 designated Great Walks at the end of 2024, including the river journey. “Track” is optional.','https://www.doc.govt.nz/parks-and-recreation/things-to-do/walking-and-tramping/great-walks/',[
    ['Milford Track',0,'Milford'],['Routeburn Track',1,'Routeburn'],['Kepler Track',2,'Kepler'],['Abel Tasman Coast Track',2,'Abel Tasman','Abel Tasman Track'],['Tongariro Northern Circuit',3,'Northern Circuit'],['Heaphy Track',3,'Heaphy'],['Rakiura Track',4,'Rakiura'],['Lake Waikaremoana',4,'Waikaremoana','Lake Waikaremoana Track'],['Whanganui Journey',4,'Whanganui River Journey','Whanganui'],['Paparoa Track',5,'Paparoa'],['Tuatapere Hump Ridge Track',5,'Hump Ridge','Hump Ridge Track']]),
];
export const QUESTIONS = [...BASE_QUESTIONS, ...EXTRA_QUESTIONS_A, ...MUSIC_REPLACEMENTS, ...EXTRA_QUESTIONS_B];
const route=(id,name,names)=>({id,name,landmarks:names.map((name,i)=>({name,km:[0,120,280,450,700][i]}))});
export const ROUTES = [
  route('cape-to-bluff','Cape to Bluff',['Cape Rēinga','Auckland','Tongariro','Wellington','Bluff']),
  route('alpine','Southern Alps',['Arthur’s Pass','Aoraki / Mount Cook','Lindis Pass','Wānaka','Piopiotahi']),
  route('east-coast','East Coast Ramble',['Gisborne','Ōpōtiki','Whakatāne','Tauranga','Coromandel']),
  route('southern-lakes','Southern Lakes',['Queenstown','Arrowtown','Cromwell','Alexandra','Dunedin']),
  route('volcanic','Volcanic Plateau',['Rotorua','Taupō','Tongariro','Whanganui','New Plymouth']),
  route('top-south','Top of the South',['Picton','Marlborough Sounds','Nelson','Kahurangi','Westport']),
  route('waikato','Waikato and the Coast',['Hamilton','Cambridge','Waitomo','Raglan','Kāwhia']),
];
