class Component extends DCLogic {
  state = this.base();
  timers = [];
  base() {
    return {
      screen: 'home',
      step: 'flights',
      ai: false,
      tab: 'flights',
      pop: '',
      toasts: [],
      inbox: [],
      inboxOn: false,
      off: false,
      offBusy: false,
      nud: 0,
      whoErr: '',
      formErr: '',
      calMsg: '',
      ctaErr: '',
      sold: '',
      payTime: false,
      type: 'one',
      from: 'DEL',
      to: 'BOM',
      dep: '2026-12-25',
      ret: '',
      adults: 1,
      kids: [],
      needs: {},
      cabin: 'Economy',
      budget: 0,
      special: 'Regular',
      pdp: false,
      err: '',
      flight: '',
      hotel: '',
      ride: '',
      st: {},
      rise: null,
      held: false,
      stage: '',
      log: [],
      msgs: [],
      draft: '',
      busy: '',
      know: {},
      calM: 0,
      cA: '',
      cB: '',
      cErr: '',
      rowAt: {},
      cq: '',
      see: null,
      want: '',
      swap: '',
      told: false,
      failNext: false,
      typed: -1,
      ask: '',
      yes: null,
      no: null,
      photo: null,
      photoErr: '',
      sheet: false,
      drag: false,
      human: false,
      miss: 0,
      month: '',
      spot: '',
      shot: '',
      whoNeeds: '',
      elder: false,
      wantN: 0,
      stage: '',
      held: false,
      skel: false,
      hot: '',
      hpic: 0,
      pay: null,
      netTried: false,
      booked: null,
      wish: [],
      gone: null,
      fly: null,
      tv: null,
      faq: -1,
      ofr: 'All',
      bar: false,
      sheetTop: '40px',
    };
  }
  /* ---------- sample data ---------- */
  img(k) {
    return (
      'assets/' +
      {
        bf: 'b-flights.png',
        bh: 'b-hotels.png',
        bp: 'b-holiday.png',
        bc: 'b-cabs.png',
        nf: 'n-flights.png',
        nh: 'n-hotels.png',
        nv: 'n-villas.png',
        np: 'n-holiday.png',
        nt: 'n-trains.png',
        nb: 'n-buses.png',
        nc: 'n-cabs.png',
        no: 'n-tours.png',
        ns: 'n-visa.png',
        nx: 'n-forex.png',
        ni: 'n-insurance.png',
        q1: 'q-status.png',
        q2: 'q-fast.png',
        q3: 'q-where.png',
        q4: 'q-ins.png',
        q5: 'q-explore.png',
        q6: 'q-mice.png',
        q7: 'q-gift.png',
        l: 'i-list.png',
        z: 'mybiz.png',
        tr: 'i-trips.png',
        w: 'i-heart.png',
      }[k]
    );
  }
  tab() {
    if (this._T) return this._T;
    const o = {};
    String.raw`MNI|Manali|KUU|Kullu|Himachal Pradesh|32.24|77.19|5.5|mountains and snow|Winter is cold, often below freezing at night, with snow higher up. April to June is mild.|Solang Valley;Hadimba Temple;Old Manali|manali|kullu|solang|rohtang
SML|Shimla|SLV|Shimla|Himachal Pradesh|31.10|77.17|5.5|hills and an old town|Winter days are around 9 °C and it can snow. April to June is mild.|the Ridge;the toy train from Kalka;Jakhoo Temple|shimla|simla|kufri
DSL|Dharamshala|DHM|Kangra|Himachal Pradesh|32.22|76.32|5.5|mountains and monasteries|Winter is cold, around 14 °C by day. July and August bring very heavy rain.|McLeod Ganj;the Tsuglagkhang complex;Kangra Fort|dharam ?shala|mcleod ?ganj
RSK|Rishikesh|DED|Dehradun|Uttarakhand|30.09|78.27|5.5|the Ganga and yoga|Winter days are around 20 °C with cold nights. July and August are very wet.|the evening aarti at Triveni Ghat;Ram Jhula;a rafting trip on the Ganga|rishikesh|haridwar|kedarnath|badrinath|mussoorie|dehradun
NTL|Nainital|PGH|Pantnagar|Uttarakhand|29.38|79.46|5.5|a lake in the hills|Winter days are around 12 °C with cold nights. April to June is mild.|a boat ride on Naini Lake;the cable car to Snow View;Bhimtal|nainital|bhimtal|corbett
DJL|Darjeeling|IXB|Bagdogra|West Bengal|27.04|88.26|5.5|tea gardens and mountain views|Winter is cold and often clear, around 10 °C by day. June to September is very wet.|sunrise at Tiger Hill;the toy train;a tea garden|darjeeling|kalimpong
GTK|Gangtok|IXB|Bagdogra|Sikkim|27.33|88.61|5.5|mountains and monasteries|Winter days are around 12 °C with cold nights. June to September is very wet.|Tsomgo Lake;Rumtek Monastery;MG Marg|gangtok|sikkim
SHL|Shillong|SHL|Shillong|Meghalaya|25.58|91.89|5.5|waterfalls and green hills|Winter days are around 16 °C. June to September is extremely wet.|the living root bridges;Nohkalikai Falls;Umiam Lake|shillong|meghalaya|cherrapunji
MUN|Munnar|COK|Kochi|Kerala|10.09|77.06|5.5|tea hills|Winter is mild, around 22 °C, with cool nights. June to August is very wet.|the tea gardens;Eravikulam National Park;Mattupetty Dam|munnar|wayanad|thekkady
TRV|Thiruvananthapuram|TRV|Thiruvananthapuram|Kerala|8.52|76.94|5.5|beaches and temples|It is warm all year, around 31 °C. June and July are the wettest months.|Kovalam beach;Padmanabhaswamy Temple;the cliffs at Varkala|trivandrum|thiruvananthapuram|kovalam|varkala|kanyakumari
OTY|Ooty|CJB|Coimbatore|Tamil Nadu|11.41|76.70|5.5|cool hills and tea|Winter days are around 20 °C and nights are cold. April and May are mild.|the Botanical Garden;the toy train;Doddabetta Peak|ooty|udhagamandalam|coonoor|kodaikanal
CRG|Coorg|CNN|Kannur|Karnataka|12.42|75.74|5.5|coffee hills|Winter days are around 27 °C with cool nights. June to September is very wet.|Abbey Falls;a coffee estate;the Dubare elephant camp|coorg|madikeri|kodagu
MYQ|Mysuru|MYQ|Mysuru|Karnataka|12.30|76.64|5.5|a palace city|It is pleasant most of the year, around 29 °C in winter.|Mysore Palace;Chamundi Hill;Brindavan Gardens|mysore|mysuru
HMP|Hampi|HBX|Hubballi|Karnataka|15.34|76.46|5.5|ruins among boulders|Winter days are around 30 °C. March to May is very hot.|Virupaksha Temple;the stone chariot at Vittala Temple;sunrise on Matanga Hill|hampi
MAA|Chennai|MAA|Chennai Intl|Tamil Nadu|13.08|80.27|5.5|temples and the coast|January and February are the easiest months, around 30 °C. October to December is wet.|Marina Beach;Kapaleeshwarar Temple;Mahabalipuram|chennai|madras|mahabalipuram|mamallapuram
IXM|Madurai|IXM|Madurai|Tamil Nadu|9.93|78.12|5.5|a great temple city|Winter days are around 31 °C. April to June is very hot.|Meenakshi Temple;Thirumalai Nayakkar Palace;a day in Rameswaram|madurai|rameswaram|rameshwaram
PNY|Puducherry|PNY|Puducherry|Puducherry|11.94|79.83|5.5|the sea and old French streets|January to March is dry and warm, around 30 °C. October to December is wet.|the Promenade;the French quarter;Auroville|pondicherry|puducherry|auroville
HYD|Hyderabad|HYD|Rajiv Gandhi Intl|Telangana|17.39|78.49|5.5|old monuments and biryani|Winter days are around 29 °C. April and May are very hot.|Charminar;Golconda Fort;Chowmahalla Palace|hyderabad|charminar
CCU|Kolkata|CCU|Netaji Subhas Chandra Bose Intl|West Bengal|22.57|88.36|5.5|old streets and food|Winter is mild, around 26 °C by day. June to September is the monsoon.|Victoria Memorial;Howrah Bridge;Dakshineswar Temple|kolkata|calcutta
PNQ|Pune|PNQ|Pune|Maharashtra|18.52|73.86|5.5|forts and hills nearby|Winter days are around 30 °C with cool nights. July and August are wet.|Shaniwar Wada;Sinhagad Fort;a day in Lonavala|pune|lonavala|mahabaleshwar
IXU|Aurangabad|IXU|Aurangabad|Maharashtra|19.88|75.34|5.5|ancient caves|Winter days are around 29 °C. April and May are very hot.|the Ellora Caves;the Ajanta Caves;Bibi Ka Maqbara|aurangabad|ajanta|ellora|sambhajinagar
AMD|Ahmedabad|AMD|Sardar Vallabhbhai Patel Intl|Gujarat|23.02|72.57|5.5|an old walled city|Winter days are around 28 °C. April to June is very hot.|Sabarmati Ashram;Adalaj stepwell;the Statue of Unity|ahmedabad|statue of unity|gujarat
BHJ|Bhuj|BHJ|Bhuj|Gujarat|23.24|69.67|5.5|the white desert|Winter days are around 27 °C with cold nights. April to June is very hot.|the Rann of Kutch;Mandvi beach;Dholavira|bhuj|rann of ku?tch|kutch
JSA|Jaisalmer|JSA|Jaisalmer|Rajasthan|26.92|70.91|5.5|the desert and a golden fort|Winter days are around 24 °C with cold nights. April to June is very hot.|Jaisalmer Fort;Patwon Ki Haveli;the Sam sand dunes|jaisalmer
JDH|Jodhpur|JDH|Jodhpur|Rajasthan|26.24|73.02|5.5|a fort above a blue city|Winter days are around 25 °C with cool nights. April to June is very hot.|Mehrangarh Fort;the blue lanes of the old city;Umaid Bhawan Palace|jodhpur|mehrangarh|pushkar|ajmer
HJR|Khajuraho|HJR|Khajuraho|Madhya Pradesh|24.85|79.93|5.5|carved temples|Winter days are around 25 °C with cool nights. April to June is very hot.|the western group of temples;Raneh Falls;Panna National Park|khajuraho
BBI|Bhubaneswar|BBI|Biju Patnaik Intl|Odisha|20.30|85.82|5.5|temples and the coast|Winter days are around 28 °C. April to June is very hot.|the Sun Temple at Konark;Puri beach;Lingaraja Temple|bhubaneswar|konark|\bpuri\b|odisha|orissa
GAY|Bodh Gaya|GAY|Gaya|Bihar|24.70|84.99|5.5|the Mahabodhi Temple|Winter days are around 24 °C with foggy mornings. April to June is very hot.|the Mahabodhi Temple;the Great Buddha statue;the monasteries|bodh ?gaya|\bgaya\b
GAU|Guwahati|GAU|Lokpriya Gopinath Bordoloi Intl|Assam|26.14|91.74|5.5|the Brahmaputra and wildlife|Winter days are around 24 °C. May to September is very wet.|Kamakhya Temple;a river ferry to Umananda;Kaziranga National Park|guwahati|assam|kaziranga|tawang
IXZ|Port Blair|IXZ|Veer Savarkar Intl|Andaman and Nicobar Islands|11.62|92.73|5.5|islands and clear water|January to April is dry and warm, around 30 °C. May to September is wet.|Radhanagar beach on Havelock;the Cellular Jail;Neil Island|andaman|port blair|havelock|radhanagar
KUL|Kuala Lumpur|KUL|Kuala Lumpur Intl|Malaysia|3.14|101.69|8|a big city with caves and towers|It is hot and humid all year, around 32 °C, with short heavy showers.|Batu Caves;the Petronas Towers;Merdeka Square|kuala lumpur|batu caves?|petronas|genting
LGK|Langkawi|LGK|Langkawi Intl|Malaysia|6.35|99.80|8|beaches and islands|December to March is the driest time, around 32 °C.|the Sky Bridge;Cenang beach;the mangroves at Kilim|langkawi
PEN|Penang|PEN|Penang Intl|Malaysia|5.41|100.33|8|street food and old streets|It is hot all year, around 32 °C. September to November is the wettest.|George Town;Kek Lok Si Temple;Penang Hill|penang|george ?town
SIN|Singapore|SIN|Changi|Singapore|1.35|103.82|8|a clean, easy city|It is hot and humid all year, around 31 °C, with short showers.|Gardens by the Bay;Marina Bay;Sentosa|singapore|sentosa|marina bay
BKK|Bangkok|BKK|Suvarnabhumi|Thailand|13.76|100.50|7|temples and markets|November to February is the easiest time, around 32 °C. September and October are wet.|the Grand Palace;Wat Arun;a boat on the Chao Phraya|bangkok|pattaya|ayutthaya|wat arun
HKT|Phuket|HKT|Phuket Intl|Thailand|7.88|98.39|7|beaches and islands|December to March is dry and warm, around 32 °C. September and October are wet.|Phang Nga Bay;Kata beach;the Big Buddha|phuket|phi phi|phang nga
KBV|Krabi|KBV|Krabi|Thailand|8.09|98.91|7|cliffs and beaches|December to March is dry and warm, around 32 °C. September and October are wet.|Railay beach;the Tiger Cave Temple;a boat to the Four Islands|krabi|railay
CNX|Chiang Mai|CNX|Chiang Mai Intl|Thailand|18.79|98.98|7|temples and hills|November to February is mild, around 29 °C. March and April are often smoky.|Doi Suthep;the old city;the Sunday market|chiang (mai|rai)|white temple
DPS|Bali|DPS|Ngurah Rai Intl|Indonesia|-8.41|115.19|8|temples, rice fields and beaches|April to October is the dry season, around 30 °C. December to February is wet.|Ubud;Tanah Lot;Uluwatu Temple|\bbali\b|ubud|tanah lot|uluwatu
YIA|Yogyakarta|YIA|Yogyakarta Intl|Indonesia|-7.80|110.37|7|ancient temples and volcanoes|April to October is the dry season, around 31 °C. December to March is wet.|Borobudur;Prambanan;Mount Merapi|yogyakarta|jogja|borobudur|prambanan
SAI|Siem Reap|SAI|Siem Reap-Angkor Intl|Cambodia|13.36|103.86|7|the temples of Angkor|November to February is dry, around 31 °C. September and October are wet.|Angkor Wat;the Bayon;Ta Prohm|siem reap|angkor|cambodia
HAN|Hanoi|HAN|Noi Bai Intl|Vietnam|21.03|105.85|7|old streets and limestone bays|Winter is cool, around 20 °C. May to September is hot and wet.|Ha Long Bay;the Old Quarter;Ninh Binh|hanoi|ha ?long|ninh binh|\bsapa\b
DAD|Da Nang|DAD|Da Nang Intl|Vietnam|16.05|108.20|7|beaches and an old lantern town|February to August is dry. October and November are very wet.|Hoi An;the Golden Bridge at Ba Na Hills;My Khe beach|da ?nang|hoi an|ba na
SGN|Ho Chi Minh City|SGN|Tan Son Nhat Intl|Vietnam|10.82|106.63|7|a lively city|December to April is dry, around 33 °C. May to October is wet.|the Cu Chi Tunnels;Ben Thanh market;the Mekong Delta|ho chi minh|saigon|mekong
MNL|Manila|MNL|Ninoy Aquino Intl|Philippines|14.60|120.98|8|islands and old forts|December to April is dry, around 31 °C. July to September is very wet.|Intramuros;a trip to Palawan;Taal Volcano|manila|palawan|boracay|el nido
CMB|Colombo|CMB|Bandaranaike Intl|Sri Lanka|6.93|79.86|5.5|beaches, tea and temples|December to March is dry on the south and west coast, around 31 °C.|Sigiriya;the Temple of the Tooth in Kandy;the train to Ella|colombo|sigiriya|kandy|\bella\b|galle
MLE|Maldives|MLE|Velana Intl, Male|Maldives|4.18|73.51|5|islands and clear water|December to April is dry, around 30 °C. May to October is wetter and windier.|a snorkelling trip;a sandbank picnic;Male's old mosque|maldives?|\bmale\b(?= city| island)
KTM|Kathmandu|KTM|Tribhuvan Intl|Nepal|27.72|85.32|5.75|mountains and temples|Winter days are around 18 °C with cold nights. June to September is wet.|Boudhanath Stupa;Swayambhunath;Bhaktapur|kathmandu|pokhara|everest
PBH|Paro|PBH|Paro Intl|Bhutan|27.43|89.42|6|monasteries in the mountains|Winter days are around 10 °C with freezing nights. June to August is wet.|the Tiger's Nest;Punakha Dzong;Thimphu|\bparo\b|bhutan|thimphu|tiger.?s nest
DXB|Dubai|DXB|Dubai Intl|United Arab Emirates|25.20|55.27|4|towers, malls and desert|November to March is pleasant, around 26 °C. June to September is extremely hot.|the Burj Khalifa;the Dubai Creek;a desert evening|dubai|burj|sharjah
AUH|Abu Dhabi|AUH|Zayed Intl|United Arab Emirates|24.45|54.38|4|a grand mosque and museums|November to March is pleasant, around 26 °C. June to September is extremely hot.|the Sheikh Zayed Grand Mosque;the Louvre Abu Dhabi;Yas Island|abu dhabi|sheikh zayed
DOH|Doha|DOH|Hamad Intl|Qatar|25.29|51.53|3|museums and the desert|November to March is pleasant, around 25 °C. June to September is extremely hot.|the Museum of Islamic Art;Souq Waqif;the Corniche|doha
IST|Istanbul|IST|Istanbul Airport|Turkey|41.01|28.98|3|mosques and the Bosphorus|Winter is cool and wet, around 9 °C. April to June and September are mild.|the Hagia Sophia;the Blue Mosque;a Bosphorus ferry|istanbul|hagia sophia
NAV|Cappadocia|NAV|Nevsehir|Turkey|38.64|34.83|3|rock valleys and balloons|Winter is cold, often below freezing at night. April to June and September are mild.|a sunrise balloon flight;the Goreme Open Air Museum;Derinkuyu underground city|cappadocia|goreme
CAI|Cairo|CAI|Cairo Intl|Egypt|30.04|31.24|2|the pyramids|October to April is mild, around 20 °C in January. June to August is very hot.|the Pyramids of Giza;the Grand Egyptian Museum;Khan el-Khalili|cairo|pyramid|giza
LXR|Luxor|LXR|Luxor Intl|Egypt|25.69|32.64|2|temples and tombs|November to February is mild, around 23 °C. May to September is extremely hot.|Karnak Temple;the Valley of the Kings;Luxor Temple|luxor|karnak|abu simbel
AMM|Petra|AMM|Queen Alia Intl, Amman|Jordan|30.33|35.44|3|a city carved in rock|March to May and October are mild. Winter nights are cold.|the Treasury;the Monastery;a night in Wadi Rum|petra|amman|wadi rum
CDG|Paris|CDG|Charles de Gaulle|France|48.86|2.35|1|museums and cafés|Winter is cold, around 7 °C. April to June and September are mild.|the Eiffel Tower;the Louvre;Montmartre|paris|eiffel|louvre|versailles|mont saint.?michel
NCE|Nice|NCE|Côte d'Azur|France|43.70|7.27|1|the Mediterranean coast|Winter is mild, around 13 °C. June to September is warm and dry.|the Promenade des Anglais;Eze;Monaco|\bnice\b(?=,? france| airport)|riviera|monaco
LHR|London|LHR|Heathrow|United Kingdom|51.51|-0.13|0|museums and parks|Winter is cold and grey, around 8 °C. May to September is mild.|the Tower of London;the British Museum;Westminster|london|big ben|stonehenge
EDI|Edinburgh|EDI|Edinburgh|United Kingdom|55.95|-3.19|0|a castle and hills|Winter is cold, around 6 °C. May to September is mild.|Edinburgh Castle;the Royal Mile;Arthur's Seat|edinburgh|scotland|\bskye\b
FCO|Rome|FCO|Fiumicino|Italy|41.90|12.50|1|ancient ruins and food|Winter is cool, around 12 °C. April, May and October are mild. July and August are hot.|the Colosseum;the Vatican;the Trevi Fountain|\brome\b|colosseum|vatican
VCE|Venice|VCE|Marco Polo|Italy|45.44|12.32|1|canals and old palaces|Winter is cold and damp, around 6 °C. April to June and September are mild.|St Mark's Square;the Grand Canal;Burano|venice|burano|dolomites
FLR|Florence|FLR|Florence|Italy|43.77|11.26|1|art and Tuscany|Winter is cool, around 10 °C. April to June and September are mild.|the Duomo;the Uffizi;the Leaning Tower of Pisa|florence|\bpisa\b|tuscany|cinque terre
NAP|Amalfi Coast|NAP|Naples|Italy|40.63|14.60|1|cliffs above the sea|Winter is mild, around 13 °C. May, June and September are the easiest months.|Positano;Pompeii;Ravello|amalfi|positano|naples|pompeii|capri
ATH|Athens|ATH|Athens Intl|Greece|37.98|23.73|2|ancient temples|Winter is mild, around 13 °C. July and August are very hot.|the Acropolis;the Plaka;Cape Sounion|athens|acropolis|parthenon
JTR|Santorini|JTR|Santorini|Greece|36.39|25.46|2|white villages above the sea|May to October is warm and dry. Much of the island closes in winter.|Oia at sunset;the caldera walk;Akrotiri|santorini|\boia\b|mykonos
BCN|Barcelona|BCN|El Prat|Spain|41.39|2.17|1|Gaudí and the sea|Winter is mild, around 14 °C. May, June and September are warm.|the Sagrada Família;Park Güell;the Gothic Quarter|barcelona|sagrada
MAD|Madrid|MAD|Barajas|Spain|40.42|-3.70|1|art and plazas|Winter is cold, around 10 °C. July and August are very hot.|the Prado;the Royal Palace;a day in Toledo|madrid|toledo
GRX|Granada|GRX|Granada|Spain|37.18|-3.60|1|the Alhambra|Winter days are around 12 °C with cold nights. July and August are very hot.|the Alhambra;the Albaicín;the Sierra Nevada|granada|alhambra|seville
LIS|Lisbon|LIS|Humberto Delgado|Portugal|38.72|-9.14|0|hills, trams and the sea|Winter is mild and wet, around 15 °C. May to September is warm and dry.|Belém Tower;Sintra;tram 28|lisbon|sintra|porto\b
AMS|Amsterdam|AMS|Schiphol|Netherlands|52.37|4.90|1|canals and museums|Winter is cold and wet, around 6 °C. April to September is mild.|the canal ring;the Rijksmuseum;the tulips at Keukenhof|amsterdam|keukenhof|holland
ZRH|Zurich|ZRH|Zurich|Switzerland|47.38|8.54|1|lakes and the Alps|Winter is cold, around 3 °C, with snow in the mountains. June to September is mild.|Lucerne;Jungfraujoch;the Matterhorn at Zermatt|zurich|lucerne|interlaken|jungfrau|zermatt|matterhorn|swiss
VIE|Vienna|VIE|Vienna Intl|Austria|48.21|16.37|1|palaces and music|Winter is cold, around 3 °C. May to September is mild.|Schönbrunn Palace;St Stephen's Cathedral;the Belvedere|vienna
SZG|Salzburg|SZG|Salzburg|Austria|47.80|13.04|1|Alpine lakes and old towns|Winter is cold, around 2 °C, with snow. May to September is mild.|Hallstatt;the Hohensalzburg Fortress;Mirabell Gardens|salzburg|hallstatt
PRG|Prague|PRG|Vaclav Havel|Czech Republic|50.08|14.44|1|bridges and spires|Winter is cold, around 2 °C. May to September is mild.|Charles Bridge;Prague Castle;the Old Town Square|prague
BUD|Budapest|BUD|Ferenc Liszt|Hungary|47.50|19.04|1|baths and the Danube|Winter is cold, around 3 °C. May to September is warm.|the Parliament;the Széchenyi Baths;Buda Castle|budapest
BER|Berlin|BER|Brandenburg|Germany|52.52|13.40|1|history and museums|Winter is cold, around 3 °C. May to September is mild.|the Brandenburg Gate;Museum Island;the Reichstag|berlin
MUC|Munich|MUC|Munich|Germany|48.14|11.58|1|castles near the Alps|Winter is cold, around 3 °C. May to September is mild.|Neuschwanstein Castle;Marienplatz;the Englischer Garten|munich|neuschwanstein
KEF|Reykjavik|KEF|Keflavik|Iceland|64.15|-21.94|0|waterfalls, ice and northern lights|Winter is dark, around 2 °C. June to August is cool with long days.|Skogafoss;the Blue Lagoon;the Golden Circle|reykjavik|skogafoss|blue lagoon
OSL|Oslo|OSL|Gardermoen|Norway|59.91|10.75|1|fjords|Winter is cold, often below freezing. June to August is mild with long days.|the Opera House;a fjord cruise;the train to Bergen|oslo|bergen|fjord|lofoten
CPH|Copenhagen|CPH|Kastrup|Denmark|55.68|12.57|1|harbours and design|Winter is cold, around 3 °C. May to September is mild.|Nyhavn;Tivoli Gardens;Rosenborg Castle|copenhagen|nyhavn
DBV|Dubrovnik|DBV|Dubrovnik|Croatia|42.65|18.09|1|a walled town by the sea|Winter is mild and wet, around 12 °C. May, June and September are warm.|the city walls;Lokrum Island;Plitvice Lakes|dubrovnik|plitvice|\bsplit\b(?=,? croatia)
SVO|Moscow|SVO|Sheremetyevo|Russia|55.76|37.62|3|domes and squares|Winter is very cold, often below −8 °C. May to September is mild.|St Basil's Cathedral;Red Square;the metro stations|moscow|st basil
HND|Tokyo|HND|Haneda|Japan|35.68|139.69|9|a big city and Mount Fuji|Winter is cold and clear, around 10 °C. Late March and April bring cherry blossom.|Senso-ji;Shibuya;a day at Mount Fuji|tokyo|\bfuji\b|shibuya
KIX|Kyoto|KIX|Kansai Intl, Osaka|Japan|35.01|135.77|9|temples and gardens|Winter is cold, around 9 °C. April and November are the busiest and prettiest.|Fushimi Inari;Kinkaku-ji;the bamboo grove at Arashiyama|kyoto|osaka|fushimi|\bnara\b|kinkaku|himeji
ICN|Seoul|ICN|Incheon|South Korea|37.57|126.98|9|palaces and food|Winter is very cold, often below freezing. April, May and October are mild.|Gyeongbokgung Palace;Bukchon village;N Seoul Tower|seoul|jeju|busan
HKG|Hong Kong|HKG|Hong Kong Intl|Hong Kong|22.32|114.17|8|a harbour and tall towers|October to December is dry and mild, around 24 °C. May to September is hot and wet.|Victoria Peak;the Star Ferry;the Big Buddha|hong ?kong|macau
PEK|Beijing|PEK|Beijing Capital|China|39.90|116.41|8|the Great Wall and palaces|Winter is very cold, around 2 °C by day. April, May and October are mild.|the Great Wall;the Forbidden City;the Temple of Heaven|beijing|great wall|forbidden city|zhangjiajie
PVG|Shanghai|PVG|Pudong|China|31.23|121.47|8|towers along the river|Winter is cold, around 8 °C. April, May and October are mild.|the Bund;Yu Garden;Shanghai Tower|shanghai
TPE|Taipei|TPE|Taoyuan|Taiwan|25.03|121.57|8|night markets and hills|Winter is mild and damp, around 19 °C. July to September can bring typhoons.|Taipei 101;Jiufen;the Shilin night market|taipei|jiufen
SYD|Sydney|SYD|Kingsford Smith|Australia|-33.87|151.21|11|a harbour and beaches|December to February is summer, around 26 °C. June to August is mild.|the Opera House;Bondi beach;the Blue Mountains|sydney|bondi|uluru|great barrier
MEL|Melbourne|MEL|Tullamarine|Australia|-37.81|144.96|11|cafés and the coast|December to February is summer, around 26 °C. June to August is cold.|the Great Ocean Road;the Twelve Apostles;the laneways|melbourne|twelve apostles
ZQN|Queenstown|ZQN|Queenstown|New Zealand|-45.03|168.66|13|lakes and mountains|December to February is summer, around 22 °C. June to August brings snow.|Milford Sound;Lake Wakatipu;the Skyline gondola|queenstown|milford|auckland|hobbiton
JFK|New York|JFK|John F. Kennedy|United States|40.71|-74.01|-5|museums and skylines|Winter is cold, around 4 °C. April to June and September are mild.|the Statue of Liberty;Central Park;the Metropolitan Museum|new york|\bnyc\b|manhattan|statue of liberty
SFO|San Francisco|SFO|San Francisco Intl|United States|37.77|-122.42|-8|hills and the bay|It is cool all year, around 15 °C. September and October are the warmest.|the Golden Gate Bridge;Alcatraz;Yosemite|san francisco|golden gate|yosemite
LAX|Los Angeles|LAX|Los Angeles Intl|United States|34.05|-118.24|-8|beaches and film studios|Winter is mild, around 20 °C. June to September is warm and dry.|Santa Monica;the Hollywood Sign;Griffith Observatory|los angeles|hollywood|\bhawaii\b
LAS|Las Vegas|LAS|Harry Reid Intl|United States|36.17|-115.14|-8|canyons and bright lights|Winter is cool, around 14 °C. June to August is extremely hot.|the Grand Canyon;Antelope Canyon;the Strip|las vegas|grand canyon|antelope canyon|monument valley
YYZ|Toronto|YYZ|Pearson|Canada|43.65|-79.38|-5|Niagara and a lakeside city|Winter is very cold, often below freezing. June to September is warm.|Niagara Falls;the CN Tower;the Toronto Islands|toronto|niagara
YYC|Banff|YYC|Calgary|Canada|51.18|-115.57|-7|mountain lakes|Winter is very cold with snow. June to September is mild, and the lakes are free of ice.|Lake Louise;Moraine Lake;the Banff gondola|banff|lake louise|moraine|calgary|vancouver
GIG|Rio de Janeiro|GIG|Galeao|Brazil|-22.91|-43.17|-3|beaches and mountains|December to March is hot and wet, around 31 °C. June to August is mild.|Christ the Redeemer;Copacabana;Sugarloaf|rio de janeiro|\brio\b|copacabana|iguazu
CUZ|Cusco|CUZ|Cusco|Peru|-13.53|-71.97|-5|Inca ruins in the Andes|May to September is dry with cold nights. December to March is wet.|Machu Picchu;the Sacred Valley;Rainbow Mountain|cusco|machu picchu
CUN|Cancún|CUN|Cancun Intl|Mexico|21.16|-86.85|-5|beaches and Maya ruins|December to April is dry, around 28 °C. September and October are wet.|Chichen Itza;Tulum;a cenote swim|canc[uú]n|chichen|tulum
CPT|Cape Town|CPT|Cape Town Intl|South Africa|-33.92|18.42|2|a mountain above the sea|November to March is warm and dry, around 26 °C. June to August is wet.|Table Mountain;the Cape of Good Hope;Boulders Beach|cape town|table mountain|kruger|johannesburg
NBO|Nairobi|NBO|Jomo Kenyatta Intl|Kenya|-1.29|36.82|3|safari|It is mild all year, around 25 °C. April and May are the wettest.|the Masai Mara;Nairobi National Park;Amboseli|nairobi|masai|maasai|safari|serengeti
MRU|Mauritius|MRU|Sir Seewoosagur Ramgoolam Intl|Mauritius|-20.35|57.55|4|lagoons and mountains|May to December is mild and drier, around 26 °C. January to March can bring cyclones.|Le Morne;the Chamarel dunes;Ile aux Cerfs|mauritius
SEZ|Seychelles|SEZ|Seychelles Intl, Mahé|Seychelles|-4.68|55.49|4|granite beaches|It is warm all year, around 30 °C. December and January are the wettest.|Anse Source d'Argent;the Vallée de Mai;Beau Vallon|seychelles
RAK|Marrakech|RAK|Menara|Morocco|31.63|-7.98|1|markets and the desert|Winter days are around 18 °C with cold nights. June to August is very hot.|Jemaa el-Fnaa;the Majorelle Garden;the Atlas Mountains|marrakech|marrakesh|chefchaouen|casablanca`
      .split('\n')
      .forEach((l) => {
        const a = l.split('|'),
          x = !(a[7] === '5.5' && a[4] !== 'Sri Lanka');
        o[a[0]] = {
          id: a[0],
          n: a[1],
          k: a[2],
          ap: a[3],
          st: a[4],
          lat: +a[5],
          lon: +a[6],
          tz: +a[7],
          mood: a[8],
          w: a[9],
          see: a[10].split(';'),
          re: a.slice(11).join('|'),
          x,
          land: x ? a[4] : 'India',
        };
      });
    return (this._T = o);
  }
  lands_() {
    return (this._C =
      this._C ||
      String.raw`malaysia|KUL|LGK,PEN
thailand|BKK|HKT,CNX
indonesia|DPS|YIA
vietnam|HAN|DAD,SGN
philippines|MNL|
sri ?lanka|CMB|
nepal|KTM|
emirates|DXB|AUH
\buae\b|DXB|AUH
qatar|DOH|
turkey|IST|NAV
turkiye|IST|NAV
egypt|CAI|LXR
jordan|AMM|
france|CDG|
england|LHR|EDI
united kingdom|LHR|EDI
britain|LHR|EDI
\buk\b|LHR|EDI
italy|FCO|VCE,FLR
greece|ATH|JTR
spain|BCN|MAD,GRX
portugal|LIS|
netherlands|AMS|
switzerland|ZRH|
austria|VIE|SZG
czech|PRG|
hungary|BUD|
germany|BER|MUC
iceland|KEF|
norway|OSL|
denmark|CPH|
croatia|DBV|
russia|SVO|
japan|HND|KIX
korea|ICN|
china|PEK|PVG
taiwan|TPE|
australia|SYD|MEL
new zealand|ZQN|
\busa\b|JFK|SFO,LAX
united states|JFK|SFO,LAX
america|JFK|SFO,LAX
canada|YYZ|YYC
brazil|GIG|
\bperu\b|CUZ|
mexico|CUN|
south africa|CPT|
kenya|NBO|
morocco|RAK|
europe|CDG|FCO,ZRH
himachal|SML|MNI,DSL
uttarakhand|RSK|NTL
rajasthan|JAI|UDR,JSA
tamil ?nadu|MAA|IXM,OTY
karnataka|BLR|MYQ,CRG
maharashtra|BOM|PNQ,IXU
punjab|ATQ|`
        .split('\n')
        .map((l) => {
          const a = l.split('|');
          return { re: a[0], id: a[1], alts: a[2] ? a[2].split(',') : [] };
        }));
  }
  city(c) {
    const O = this.city0()[c];
    if (O) return O;
    const t = this.tab()[c];
    if (t)
      return {
        n: t.n,
        p:
          (t.ap.split(',')[0].indexOf(t.n) < 0 && t.k !== c) || ['MNI', 'SML', 'DSL', 'AMM', 'KIX', 'YYC', 'NAP'].includes(c)
            ? 'Fly into ' + t.ap + ' (' + t.k + ')'
            : t.k + ', ' + t.ap,
        a: ['City centre', 'Near the sights', 'A quiet street', 'City centre'],
      };
    return { n: c.slice(2), p: 'Nearest airport to be confirmed', a: ['City centre', 'Near the sights', 'A quiet street', 'City centre'] };
  }
  code(c) {
    const t = this.tab()[c];
    return t ? t.k : /^X:/.test(c) ? 'TBC' : c;
  }
  geo(c) {
    const t = this.tab()[c];
    if (t) return t;
    const i = this.info0()[c];
    return i ? { lat: i.lat, lon: i.lon, tz: 5.5, x: false, land: 'India' } : null;
  }
  far(s) {
    const a = this.geo(s.from),
      b = this.geo(s.to);
    return a && b ? this.km(a, b) : 2600;
  }
  isX(s) {
    const b = this.geo(s.to),
      a = this.geo(s.from);
    return !!((b && b.x) || (a && a.x));
  }
  old2(s) {
    return !!(this.city0()[s.from] && this.city0()[s.to]);
  }
  inS(n) {
    return n.replace(/^The /, 'the ');
  }
  city0() {
    return (this._O = this._O || {
      DEL: { n: 'New Delhi', p: 'DEL, Indira Gandhi Intl', a: ['Karol Bagh', 'Lajpat Nagar', 'Paharganj', 'Connaught Place'] },
      BOM: { n: 'Mumbai', p: 'BOM, Chhatrapati Shivaji Intl', a: ['Bandra', 'Andheri', 'Dadar', 'Juhu'] },
      GOI: { n: 'Goa', p: 'GOX and GOI, both airports', a: ['Candolim', 'Calangute', 'Anjuna', 'Candolim'] },
      JAI: { n: 'Jaipur', p: 'JAI, Jaipur Intl', a: ['Civil Lines', 'Bani Park', 'Amer Road', 'C Scheme'] },
      UDR: { n: 'Udaipur', p: 'UDR, Maharana Pratap', a: ['Fateh Sagar', 'Hiran Magri', 'Lal Ghat', 'Lake Pichola'] },
      COK: { n: 'Kochi', p: 'COK, Cochin Intl', a: ['Fort Kochi', 'Ernakulam', 'Mattancherry', 'Marine Drive'] },
      SXR: { n: 'Srinagar', p: 'SXR, Srinagar Intl', a: ['Rajbagh', 'Nigeen', 'Dal Gate', 'Boulevard Road'] },
      IXL: { n: 'Leh', p: 'IXL, Kushok Bakula Rimpochee', a: ['Fort Road', 'Skara', 'Changspa', 'Main Bazaar'] },
      VNS: { n: 'Varanasi', p: 'VNS, Lal Bahadur Shastri Intl', a: ['Assi', 'Sigra', 'Dashashwamedh', 'Cantonment'] },
      ATQ: { n: 'Amritsar', p: 'ATQ, Sri Guru Ram Dass Jee Intl', a: ['Lawrence Road', 'Ranjit Avenue', 'Katra Ahluwalia', 'Mall Road'] },
      AGR: { n: 'Agra', p: 'AGR, Agra Airport', a: ['Tajganj', 'Sadar Bazaar', 'Kinari Bazaar', 'Fatehabad Road'] },
      BLR: { n: 'Bengaluru', p: 'BLR, Kempegowda Intl', a: ['Indiranagar', 'Jayanagar', 'Whitefield', 'MG Road'] },
    });
  }
  flights(s) {
    s = s || this.state;
    const L = [
      { id: 'f2', air: 'Konkan Air', no: 'KA 218', out: '10:20', arr: '12:55', back: '13:10', home: '15:45', k: 1 },
      { id: 'f1', air: 'Blue Kite', no: 'BK 412', out: '05:00', arr: '07:35', back: '11:45', home: '14:20', k: 0.9 },
      { id: 'f3', air: 'Aravalli Air', no: 'AV 630', out: '14:45', arr: '17:20', back: '17:20', home: '19:55', k: 1.08 },
      { id: 'f4', air: 'Blue Kite', no: 'BK 455', out: '19:30', arr: '22:05', back: '20:40', home: '23:15', k: 0.94 },
    ];
    if (this.old2(s)) return L.map((f) => ({ ...f, dur: 'nonstop, 2 h 35 min', an: 0, hn: 0, land: f.arr }));
    const km = this.far(s),
      stop = km > 6500,
      m = Math.round((km / 13.5 + 40 + (stop ? 150 : 0)) / 5) * 5,
      a = this.geo(s.from),
      b = this.geo(s.to),
      z = a && b ? Math.round((b.tz - a.tz) * 60) : 0,
      P = (t) => {
        const q = t.split(':');
        return +q[0] * 60 + +q[1];
      },
      W = (v) => {
        const d = Math.floor(v / 1440),
          r = v - d * 1440;
        return [String(Math.floor(r / 60)).padStart(2, '0') + ':' + String(r % 60).padStart(2, '0'), d];
      };
    return L.map((f) => {
      const x = W(P(f.out) + m + z),
        y = W(P(f.back) + m - z);
      return {
        ...f,
        arr: x[0],
        an: x[1],
        home: y[0],
        hn: y[1],
        land: x[0] + (x[1] > 0 ? ' the next day' : ''),
        dur: (stop ? '1 stop, ' : 'nonstop, ') + Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : ''),
      };
    });
  }
  landing(f) {
    const h = +f.arr.slice(0, 2) + +f.arr.slice(3) / 60;
    return h < 11.5 ? 'early' : h >= 21 ? 'late' : h < 14.5 ? 'near' : 'open';
  }
  day(n) {
    return n > 0 ? ', lands the next day' : '';
  }
  hotels(s) {
    const a = this.city(s.to).a || ['Centre', 'Centre', 'Centre', 'Centre'];
    const g = s.to === 'GOI';
    const d = g
      ? ['350 m walk to the beach', '900 m walk to the beach', '1.1 km drive to the beach', 'on the beach']
      : ['quiet street near the centre', '10 minutes from the centre', '20 minutes from the centre', 'in the centre'];
    return [
      {
        id: 'h1',
        n: 'Palm Court House',
        a: a[0],
        d: d[0],
        r: '4.4',
        p: 4600,
        acc: 'Ground-floor rooms. The hotel must agree to hold them.',
      },
      { id: 'h2', n: 'Bayleaf Residency', a: a[1], d: d[1], r: '4.1', p: 3400, acc: 'Lift to every floor.' },
      {
        id: 'h3',
        n: 'Terrace Rooms',
        a: a[2],
        d: d[2],
        r: '3.8',
        p: 2700,
        acc: 'No lift listed. The hotel must confirm step-free rooms.',
        w: true,
      },
      { id: 'h4', n: 'Sandline Suites', a: a[3], d: d[3], r: '4.6', p: 7800, acc: 'Lift and step-free entrance.' },
    ];
  }
  rides(s) {
    const n = this.ppl(s);
    return n > 3
      ? [
          {
            id: 'r1',
            n: 'One 8-seater with driver',
            d: 'Both airport transfers',
            p: 3200,
            note: 'Seats 6 passengers with bags. Driver seat not counted.',
          },
          { id: 'r2', n: 'Two sedans', d: 'Both airport transfers', p: 2900, note: 'The family travels in two cars.' },
          { id: 'r0', n: 'No ride', d: 'Arrange your own', p: 0, note: 'Nothing is booked from the airport.' },
        ]
      : [
          { id: 'r1', n: 'Sedan with driver', d: 'Both airport transfers', p: 1500, note: 'Seats 3 passengers with bags.' },
          { id: 'r0', n: 'No ride', d: 'Arrange your own', p: 0, note: 'Nothing is booked from the airport.' },
        ];
  }
  /* ---------- helpers ---------- */
  inr(n) {
    return '\u20B9' + Math.round(n).toLocaleString('en-IN');
  }
  d(iso) {
    return new Date(iso + 'T12:00:00');
  }
  iso(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  mon(i) {
    return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i];
  }
  short(iso) {
    const d = this.d(iso);
    return d.getDate() + ' ' + this.mon(d.getMonth());
  }
  add(iso, n) {
    const d = this.d(iso);
    d.setDate(d.getDate() + n);
    return this.iso(d);
  }
  nights(s) {
    return s.ret ? Math.round((this.d(s.ret) - this.d(s.dep)) / 864e5) : 0;
  }
  ppl(s) {
    return s.adults + s.kids.length;
  }
  rooms(s) {
    return Math.max(1, Math.ceil(s.adults / 3), Math.ceil(this.ppl(s) / 4));
  }
  who(s) {
    return (
      s.adults +
      (s.adults === 1 ? ' adult' : ' adults') +
      (s.kids.length ? ', ' + s.kids.length + (s.kids.length === 1 ? ' child' : ' children') : '')
    );
  }
  forAll(s) {
    const n = this.ppl(s);
    return n === 1 ? '1 traveller' : n === 2 ? 'both' : 'all ' + n;
  }
  dates(s) {
    return s.ret ? this.short(s.dep) + ' to ' + this.short(s.ret) : this.short(s.dep);
  }
  needsList(s) {
    const o = [];
    if (s.needs.stairs) o.push('No stairs');
    if (s.needs.chair) o.push('Wheelchair at airport');
    if (s.needs.veg) o.push('Vegetarian meals');
    return o;
  }
  now(m) {
    const d = new Date(Date.now() + (m || 0) * 6e4);
    let h = d.getHours();
    const p = h < 12 ? 'am' : 'pm';
    h = h % 12 || 12;
    return h + ':' + String(d.getMinutes()).padStart(2, '0') + ' ' + p;
  }
  base2(s) {
    const r = [s.from, s.to].sort().join();
    return (
      {
        'DEL,GOI': 5200,
        'BOM,DEL': 4300,
        'BOM,GOI': 3100,
        'COK,DEL': 6400,
        'DEL,IXL': 5100,
        'DEL,SXR': 4700,
        'DEL,JAI': 2900,
        'DEL,UDR': 3900,
        'DEL,VNS': 3600,
        'ATQ,DEL': 3000,
        'BLR,COK': 2800,
        'BLR,GOI': 3000,
      }[r] ||
      (this.old2(s) ? 4600 : this.isX(s) ? 5200 + Math.round(this.far(s) * 3.2) : Math.max(2600, 2000 + Math.round(this.far(s) * 2.2)))
    );
  }
  fp(s, f) {
    return (
      Math.round(
        (this.base2(s) * f.k * (s.ret ? 2 : 1) * (s.cabin === 'Business' ? 3 : s.cabin === 'Premium economy' ? 1.6 : 1) * this.ppl(s)) / 10,
      ) * 10
    );
  }
  hp(s, h) {
    return h.p * (this.isX(s) ? 1.5 : 1) * this.rooms(s) * Math.max(1, this.nights(s));
  }
  get(s) {
    return {
      f: this.flights(s).find((x) => x.id === s.flight),
      h: this.hotels(s).find((x) => x.id === s.hotel),
      r: this.rides(s).find((x) => x.id === s.ride),
    };
  }
  total(s) {
    const g = this.get(s);
    if (s.st.hotel && s.st.hotel.s === 'no') g.h = null;
    if (s.st.flight && s.st.flight.s === 'no') g.f = null;
    return (g.f ? this.fp(s, g.f) + (s.rise ? s.rise.amt : 0) : 0) + (g.h ? this.hp(s, g.h) : 0) + (g.r ? g.r.p : 0);
  }
  later(fn, ms) {
    const t = setTimeout(fn, ms);
    this.timers.push(t);
  }
  toastUp(t) {
    this.note(t);
  }
  /* ---------- choosing and supplier replies ---------- */
  names(kind, id, s) {
    const o =
      kind === 'flight'
        ? this.flights().map((f) => [f.id, f.air + ' ' + f.no])
        : kind === 'hotel'
          ? this.hotels(s).map((h) => [h.id, h.n])
          : this.rides(s).map((r) => [r.id, r.n]);
    return (o.find((x) => x[0] === id) || ['', ''])[1];
  }
  choose(kind, id, ms) {
    if (this.cut('We can’t ask for this until your connection is back.')) return;
    this.setState((s) => {
      if (s[kind] === id && s.st[kind] && s.st[kind].s !== 'no') return {};
      const prev = { flight: s.flight, hotel: s.hotel, ride: s.ride, st: s.st, rise: s.rise };
      const n = { ...s, [kind]: id, st: { ...s.st, [kind]: { s: 'req', at: this.now() } }, told: false };
      if (kind === 'flight') n.rise = null;
      n.log = s.log.concat([{ t: (s[kind] ? 'Changed to ' : 'Added ') + this.names(kind, id, s), d: this.total(n) - this.total(s), prev }]);
      return { [kind]: id, toasts: [], st: n.st, rise: n.rise, log: n.log, told: false };
    });
    this.later(() => this.reply(kind, id), ms || 1900);
  }
  answer(kind, id, s) {
    const at = this.now();
    const g = this.get({ ...s, [kind]: id });
    if (kind === 'flight' && s.sold === id)
      return { s: 'no', by: g.f.air, at, ref: '', note: 'The last seats sold before yours were held' };
    if (kind === 'flight')
      return { s: 'ok', by: g.f.air, at, ref: g.f.no.replace(' ', '') + 'Q7', note: 'Seats and fare held until ' + this.now(30) };
    if (kind === 'hotel') {
      const lvl = s.needs.stairs || s.needs.chair;
      const r = this.rooms(s);
      const w = r === 1 ? 'Room' : r + ' rooms';
      if (id === 'h3' && lvl) return { s: 'no', by: g.h.n, at, ref: '', note: 'Every room is up two flights of stairs' };
      return {
        s: 'ok',
        by: g.h.n,
        at,
        ref: 'PH' + id.slice(1) + '081',
        note: lvl ? (id === 'h1' ? w + ' on the ground floor held' : w + ' held, reached by lift') : w + ' held',
      };
    }
    if (id === 'r0') return { s: 'ok', by: 'You', at, ref: '', note: 'You chose to arrange this yourself' };
    return { s: 'ok', by: this.city(s.to).n + ' Ride Partner', at, ref: 'RD4410', note: g.r.note.replace(/\.$/, '') };
  }
  reply(kind, id) {
    const s = this.state;
    if (s[kind] !== id || !s.st[kind] || s.st[kind].s !== 'req' || s.off) return;
    const a = this.answer(kind, id, s);
    let rise = s.rise;
    if (kind === 'flight' && id === 'f2' && a.s === 'ok' && !(rise && rise.ok)) rise = { amt: 190 * this.ppl(s) + 40, ok: false };
    const lost =
      a.s === 'no' ? [{ t: a.by + ' said no', d: this.total({ ...s, st: { ...s.st, [kind]: a } }) - this.total(s), prev: null }] : [];
    this.setState({ st: { ...s.st, [kind]: a }, rise, log: s.log.concat(lost) });
    const up = rise && !rise.ok && kind === 'flight',
      see = { act: 'Review the plan', go: () => this.setState({ screen: 'build', step: 'review', ai: false }) };
    if (kind === 'flight' && a.s === 'ok') this.startHold();
    if (a.s === 'no' && kind === 'flight') return this.soldSay(a);
    if (a.s === 'no')
      this.note(a.by + ' said no', 'err', {
        b: a.note + '. Nothing was booked.',
        log: true,
        quiet: s.ai,
        act: 'See other stays',
        go: () => this.setState({ screen: 'build', step: 'stay', ai: false }),
      });
    else if (up)
      this.note('The fare rose by ' + this.inr(rise.amt), 'warn', {
        b: a.by + ' has the seats at a new price. Keep it or pick another flight.',
        log: true,
        quiet: s.ai,
        ...see,
      });
    else if (a.by !== 'You') this.note(a.by + ' confirmed', 'ok', { b: a.note + '.', log: true, quiet: s.ai, ...(s.ai ? {} : {}) });
    if (!s.ai) return;
    this.later(() => {
      const t = this.state;
      if (kind === 'flight' && t.rise && !t.rise.ok)
        this.say(
          a.by +
            ' just replied. They have the seats, but the fare went up by ' +
            this.inr(t.rise.amt) +
            ' for ' +
            this.forAll(t) +
            '. That makes the total ' +
            this.inr(this.total(t)) +
            '. Shall I keep it?',
          [['Keep this flight', () => this.keepRise()], this.tap('Show other flights', () => this.offer('flight'))],
          { yes: () => this.keepRise(true), no: () => this.offer('flight') },
        );
      else if (a.s === 'no')
        this.say(
          a.by +
            ' said no. ' +
            a.note +
            (t.whoNeeds ? ', so it won’t work for ' + t.whoNeeds : '') +
            '. Palm Court House has ground-floor rooms. Shall I ask them?',
          [this.tap('Ask Palm Court House', () => this.pick('hotel', 'h1', true)), this.tap('Show other stays', () => this.offer('hotel'))],
          { yes: () => this.pick('hotel', 'h1', true), no: () => this.offer('hotel') },
        );
      this.checkAll();
    }, 60);
  }
  allOk(s) {
    const need = s.ret ? ['flight', 'hotel', 'ride'] : ['flight'];
    return need.every((k) => s[k] && s.st[k] && s.st[k].s === 'ok') && !(s.rise && !s.rise.ok);
  }
  checkAll() {
    const s = this.state;
    if (s.ai && !s.told && !s.human && this.allOk(s)) {
      this.setState({ told: true });
      this.say(
        (s.ret ? 'Everyone has confirmed, so here is your full booking.' : 'The airline has confirmed, so here is your booking.') +
          ' Would you like to pay and finish now, or save it to your wishlist for later?',
        [this.tap('Change something', () => this.changeWhat())],
        { sum: true, yes: () => this.payAsk(), no: () => this.save() },
      );
    }
  }
  keepRise(said) {
    this.setState((s) => ({
      toasts: s.toasts.filter((x) => !/^The fare rose/.test(x.t)),
      rise: { ...s.rise, ok: true },
      log: s.log.concat([{ t: 'Accepted new fare', d: s.rise.amt, prev: null }]),
    }));
    if (this.state.ai) {
      if (!said) this.me('Keep this flight');
      this.setState({ busy: 'typing' });
      this.later(() => {
        if (this.allOk(this.state)) return this.checkAll();
        const w = ['hotel', 'ride'].filter((k) => this.state[k] && this.state.st[k].s === 'req');
        this.say(
          'Kept, at the new fare.' +
            (w.length
              ? ' I’m still waiting to hear about the ' + w.map((k) => ({ hotel: 'stay', ride: 'car' })[k]).join(' and the ') + '.'
              : ''),
        );
      }, 700);
    }
  }
  undo() {
    const s = this.state;
    const l = s.log[s.log.length - 1];
    if (!l || !l.prev) return;
    this.setState({ ...l.prev, log: s.log.slice(0, -1), told: false });
    ['flight', 'hotel', 'ride'].forEach((k) => {
      if (l.prev[k] && l.prev.st[k] && l.prev.st[k].s === 'req') this.later(() => this.reply(k, l.prev[k]), 1200);
    });
  }
  /* ---------- Myra: what she knows about places ---------- */
  info(c) {
    const o = this.info0()[c];
    if (o) return o;
    const t = this.tab()[c];
    if (t) return { st: t.st, lat: t.lat, lon: t.lon, mood: t.mood, w: t.w, see: t.see, x: t.x };
    return { st: '', mood: 'the place you asked for', w: 'I don’t have weather notes for ' + this.city(c).n + ' yet.', see: [], x: true };
  }
  info0() {
    return (this._I = this._I || {
      GOI: {
        st: 'Goa',
        lat: 15.5,
        lon: 73.83,
        mood: 'beaches and slow days',
        w: 'December to February is dry and warm, around 32 °C by day. June to September is the monsoon.',
        kids: 'Candolim and Calangute have wide, sandy beaches, so you can keep the days short.',
        old: 'Soft sand is hard going with a stick or wheelchair, so a stay close to the road helps.',
        eat: 'Goan fish curry is the one to try, and vegetarian thalis are easy to find.',
        see: ['Fort Aguada', 'Old Goa’s churches', 'an easy morning on Candolim beach'],
      },
      COK: {
        st: 'Kerala',
        lat: 9.97,
        lon: 76.28,
        mood: 'backwaters and houseboats',
        w: 'It is warm all year, around 31 °C. June to August brings the heaviest rain.',
        kids: 'A day on a houseboat at Alappuzha, about two hours by road, needs very little walking.',
        old: 'Boarding a houseboat takes a step across from the jetty, so ask the crew for a hand there.',
        eat: 'Try appam with stew, or a banana-leaf sadya if you eat vegetarian.',
        see: ['a houseboat day at Alappuzha', 'the Chinese fishing nets', 'a walk through Fort Kochi'],
      },
      JAI: {
        st: 'Rajasthan',
        lat: 26.91,
        lon: 75.79,
        mood: 'forts and palaces',
        w: 'Winter days are mild, around 22 °C, with nights below 10 °C. April to June is very hot.',
        kids: 'Jantar Mantar’s giant sundial and Amber Fort’s passages give children plenty to explore.',
        old: 'Amber Fort has steep ramps and steps. Hawa Mahal is best seen from the street, so nobody has to climb.',
        eat: 'Dal baati churma is the local dish, and vegetarian food is everywhere.',
        see: ['Hawa Mahal', 'Amber Fort', 'Jantar Mantar'],
      },
      UDR: {
        st: 'Rajasthan',
        lat: 24.58,
        lon: 73.68,
        mood: 'lakes and palaces',
        w: 'Winter days are mild, around 24 °C, with cool nights. April to June is hot.',
        kids: 'A boat ride on Lake Pichola is short enough for young children.',
        old: 'The City Palace has many narrow stairs. The road beside Fateh Sagar lake is flat and easy.',
        eat: 'Gatte ki sabzi and a Rajasthani thali are good places to start.',
        see: ['Lake Pichola by boat', 'the City Palace', 'Fateh Sagar at sunset'],
      },
      SXR: {
        st: 'Jammu and Kashmir',
        lat: 34.08,
        lon: 74.8,
        mood: 'mountains and lakes',
        w: 'January hovers around freezing and snow is likely. April to October is milder.',
        kids: 'A shikara ride on Dal Lake is gentle, and in winter children get snow at Gulmarg.',
        old: 'It gets icy underfoot in winter, so plan short walks and a heated room.',
        eat: 'Rogan josh is the classic, and nadru, or lotus stem, is a good vegetarian dish.',
        see: ['Dal Lake by shikara', 'the Mughal gardens', 'a day in Gulmarg'],
      },
      IXL: {
        st: 'Ladakh',
        lat: 34.15,
        lon: 77.58,
        mood: 'high mountains',
        w: 'January nights often fall to −10 °C or lower. May to September is the easier season.',
        kids: 'Leh is at about 3,500 metres, so please check with a doctor before taking a young child.',
        old: 'Leh is at about 3,500 metres. Please check with a doctor first, and keep the first two days for rest.',
        eat: 'Thukpa and momos are easy to find, with vegetarian versions.',
        see: ['Shey and Thiksey monasteries', 'Leh market', 'Pangong Lake, once you are used to the height'],
      },
      VNS: {
        st: 'Uttar Pradesh',
        lat: 25.32,
        lon: 82.99,
        mood: 'the Ganga and its ghats',
        w: 'Winter days are around 23 °C. Morning fog can delay flights in December and January.',
        kids: 'Watch the evening aarti from a boat, so everyone stays seated.',
        old: 'The ghats are long flights of steps. Assi Ghat is one of the easier ones to reach by car.',
        eat: 'Kachori sabzi for breakfast and a lassi after. Most of it is vegetarian.',
        see: ['the evening Ganga aarti', 'a sunrise boat ride', 'Sarnath'],
      },
      ATQ: {
        st: 'Punjab',
        lat: 31.63,
        lon: 74.87,
        mood: 'the Golden Temple',
        w: 'Winter days are around 18 °C and can be foggy. May and June are very hot.',
        kids: 'The Wagah border ceremony is loud and lively, and it means sitting for about an hour.',
        old: 'The walk around the Golden Temple pool is level marble, and you go barefoot.',
        eat: 'The langar at the Golden Temple is free and vegetarian.',
        see: ['the Golden Temple', 'Jallianwala Bagh', 'the Wagah border ceremony'],
      },
      AGR: {
        st: 'Uttar Pradesh',
        lat: 27.18,
        lon: 78.02,
        mood: 'the Taj Mahal',
        w: 'Winter days are around 22 °C, with fog on some mornings. May and June are very hot.',
        kids: 'Go to the Taj Mahal early, before the queues. It is closed on Fridays.',
        old: 'Battery vehicles run from the car park to the Taj Mahal gate.',
        eat: 'Petha is the local sweet, and bedai is the local breakfast.',
        see: ['the Taj Mahal', 'Agra Fort', 'Mehtab Bagh at sunset'],
      },
      BOM: {
        st: 'Maharashtra',
        lat: 19.08,
        lon: 72.88,
        mood: 'the sea and the city',
        w: 'Winter is dry, around 30 °C by day. June to September is the monsoon.',
        kids: 'The ferry from the Gateway of India and an evening on Marine Drive both work well.',
        old: 'Marine Drive is long, flat and full of places to sit.',
        eat: 'Vada pav and Irani cafés are the ones to try.',
        see: ['the Gateway of India', 'Marine Drive', 'the museum at Kala Ghoda'],
      },
      BLR: {
        st: 'Karnataka',
        lat: 12.97,
        lon: 77.59,
        mood: 'gardens and mild weather',
        w: 'It is mild all year, around 27 °C in January.',
        kids: 'Cubbon Park has room to run, and the planetarium is close by.',
        old: 'Lalbagh has level paths and plenty of benches.',
        eat: 'Start with a masala dosa and filter coffee.',
        see: ['Lalbagh', 'Cubbon Park', 'Bangalore Palace'],
      },
      DEL: {
        st: 'Delhi',
        lat: 28.61,
        lon: 77.21,
        mood: 'monuments and food',
        w: 'Winter days are around 20 °C and mornings are foggy, which can delay flights.',
        kids: 'The National Rail Museum has a small train children can ride.',
        old: 'Humayun’s Tomb and Lodhi Garden have level paths for most of the way.',
        eat: 'Chole bhature, and anything in Old Delhi.',
        see: ['Humayun’s Tomb', 'Qutub Minar', 'India Gate'],
      },
    });
  }
  codes() {
    return (this._K =
      this._K ||
      this.codes0()
        .map((c) => [c[0], c[1], false])
        .concat(Object.values(this.tab()).map((t) => [t.id, t.re, false]))
        .concat(this.lands_().map((c) => [c.id, c.re, c])));
  }
  codes0() {
    return [
      ['GOI', 'goa\\b|calangute|candolim|anjuna|arambol|palolem|vagator|dudhsagar|\\bbaga\\b'],
      ['COK', 'kochi|cochin|kerala|alleppey|alappuzha|backwater|house ?boat|kumarakom'],
      ['JAI', 'jaipur|hawa mahal|amber fort|amer fort|jal mahal|pink city'],
      ['UDR', 'udaipur|pichola'],
      ['SXR', 'srinagar|kashmir|dal lake|gulmarg|pahalgam'],
      ['IXL', 'ladakh|\\bleh\\b|pangong|nubra'],
      ['VNS', 'varanasi|banaras|benaras|kashi\\b|dashashwamedh|ganga aarti'],
      ['ATQ', 'amritsar|golden temple|wagah'],
      ['AGR', '\\bagra\\b|taj ?mahal'],
      ['BOM', 'mumbai|bombay|gateway of india|marine drive'],
      ['BLR', 'bengaluru|bangalore|lalbagh|cubbon'],
      ['DEL', 'delhi|qutub|india gate|humayun'],
    ];
  }
  spotIn(t) {
    const m = t.match(
      /hawa mahal|amber fort|amer fort|jal mahal|taj ?mahal|golden temple|dal lake|gulmarg|pahalgam|pangong(?: lake| tso)?|nubra(?: valley)?|lake pichola|pichola|alleppey|alappuzha|kumarakom|calangute|candolim|anjuna|arambol|palolem|vagator|dudhsagar|gateway of india|marine drive|qutub minar|india gate|humayun.?s tomb/,
    );
    return m ? m[0].replace('tajmahal', 'taj mahal').replace(/\b\w/g, (x) => x.toUpperCase()) : '';
  }
  /* spelling: malasya, sigapore, udipur */
  mend(t, C) {
    const s = this.state;
    if (C.some((c) => c.re.test(t))) return null;
    const V = (this._V =
      this._V ||
      C.reduce((a, c) => a.concat(c.src.split('|')), [])
        .concat(Object.values(this.tab()).map((x) => x.n.toLowerCase()))
        .filter((x) => /^[a-z ]{5,}$/.test(x)));
    const skip =
      /^(somewhere|anywhere|please|parents|mother|father|family|friend|friends|beach|beaches|mountain|mountains|temple|temples|place|places|hotel|hotels|flight|flights|budget|summer|winter|nights?|weekend|january|february|august|september|october|november|december|wheelchair|vegetarian|children|people|adults?|think|there|where|which|would|could|should|about|under|around|going|travel|holiday|thinking|quiet|relax|peaceful|nothing|special|different|other|another|suggest|something|maybe|stairs|climb|cheaper|change|return|leaving|coming|married|honeymoon|anniversary|birthday|office|person|agent|human|start|again|price|total|room|rooms|morning|evening|afternoon|early|later|first|second|third|fourth|breakfast|airport|month|monsoon|weather|train|years?|lakhs?|thousand|photo|picture|image|sorry|thanks|great|perfect|awesome|lovely|hello)$/;
    const d = (a, b) => {
      const m = Array.from({ length: a.length + 1 }, (_, i) => [i]);
      for (let j = 1; j <= b.length; j++) m[0][j] = j;
      for (let i = 1; i <= a.length; i++)
        for (let j = 1; j <= b.length; j++) {
          m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
          if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) m[i][j] = Math.min(m[i][j], m[i - 2][j - 2] + 1);
        }
      return m[a.length][b.length];
    };
    const W = t
        .trim()
        .split(/[^a-z]+/)
        .filter(Boolean),
      asked = s.ask === 'to' || (W.length < 4 && !s.know.to);
    let best = null;
    for (let i = 0; i < W.length; i++)
      for (let n = 1; n <= 3 && i + n <= W.length; n++) {
        const w = W.slice(i, i + n).join(' ');
        if (w.length < 5 || W.slice(i, i + n).some((x) => skip.test(x))) continue;
        if (!asked && !/^(in|to|at|visit|see|near)$/.test(W[i - 1] || '')) continue;
        V.forEach((v) => {
          if (v[0] !== w[0] || Math.abs(v.length - w.length) > 2 || v.split(' ').length > n + 1) return;
          const z = d(w, v),
            lim = v.length > 6 ? 2 : 1;
          if (z <= lim && (!best || z < best.z)) best = { z, w, v };
        });
      }
    return best ? { t: t.replace(best.w, best.v), to: best.v } : null;
  }
  /* a name we have never seen: keep it, never swap it for somewhere else */
  newPlace(t, s) {
    if (/\?/.test(t) || this.mood(t)) return '';
    const lead =
      /\b(?:somewhere in|go to|going to|travel to|trip to|fly to|visit|visiting|called|name is|it's in|it is in|this is in|take me to)\s+([a-z][a-z' -]{2,40})/.exec(
        t,
      );
    let x = lead ? lead[1] : s.ask === 'to' ? t.trim() : '';
    if (!x) return '';
    for (let i = 0; i < 6; i++)
      x = x.replace(
        /^(hi|hello|ok|okay|i think|i guess|maybe|perhaps|this is|it is|it's|that is|that's|we|i|my|our|want|would|like|to|go|the place is|somewhere|in|near|at|a|the|let's|lets|please|visit|see|trip|plan|place)\s+/,
        '',
      );
    x = x
      .split(/\b(?:for|with|from|in|on|next|this|under|around|please|and|because|budget|during|by)\b/)[0]
      .replace(/[^a-z' -]/g, '')
      .trim();
    if (
      x.length < 3 ||
      x.split(' ').length > 4 ||
      /^(yes|yeah|yep|yup|no|nope|nah|not|ok|okay|sure|none|both|either|neither|help|what|why|how|when|who|cancel|stop|back|thanks?|thank you|hello|hey|hi|namaste|there|here|home|him|her|them|it|me|you|sleep|eat|shop|work|pay|book|change|person|kids?|children|parents|wife|husband|family|flights?|hotels?|cars?|rooms?|trip|holiday|vacation|weekend|place|places|good|nice|great|fine|haan|nothing|anything|something|everything|wheelchair|vegetarian|don|asdf\w*|qwer\w*)\b/.test(
        x,
      )
    )
      return '';
    return x.replace(/(^|[ -])[a-z]/g, (y) => y.toUpperCase());
  }
  the(x) {
    return (/^(backwaters|golden temple|taj mahal|gateway)/i.test(x) || /backwaters$/i.test(x) ? 'the ' : '') + x;
  }
  nw(n) {
    return ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n] || String(n);
  }
  kidName(s) {
    return s.kids.length === 1 && s.know.ages !== false ? (s.kids[0] ? 'your ' + s.kids[0] + '-year-old' : 'the baby') : 'the children';
  }
  /* ---------- Myra: speaking ---------- */
  still() {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {
      return false;
    }
  }
  say(text, chips, x) {
    x = x || {};
    clearInterval(this.tk);
    this.setState((s) => ({
      busy: '',
      typed: this.still() ? -1 : 0,
      skel: false,
      ask: x.ask || '',
      stage: x.opts || x.stage || '',
      yes: x.yes || null,
      no: x.no || null,
      msgs: s.msgs.concat([
        {
          who: s.human ? 'exp' : 'bot',
          text,
          chips: (chips || []).map((c) => ({ label: c[0], go: c[1], cal: /calendar/.test(c[0]) })),
          plan: !!x.plan,
          cal: !!x.cal,
          match: x.match || null,
          opts: x.opts || '',
          sum: !!x.sum,
          book: !!x.book,
        },
      ]),
    }));
    this.tk = setInterval(() => {
      const s = this.state,
        m = s.msgs[s.msgs.length - 1];
      if (!m || s.typed < 0 || s.typed >= m.text.split(' ').length) {
        clearInterval(this.tk);
        if (this.state.typed >= 0) this.setState({ typed: -1 });
      } else this.setState({ typed: s.typed + 2 });
    }, 45);
  }
  me(text, img) {
    clearInterval(this.tk);
    this.setState((s) => ({ typed: -1, msgs: s.msgs.concat([{ who: 'me', text, img: img || '', chips: [] }]) }));
  }
  tap(label, fn) {
    return [
      label,
      () => {
        if (this.cut('Myra can’t answer until you’re back.')) return;
        this.me(label);
        this.setState({ busy: 'typing' });
        this.later(fn, 600);
      },
    ];
  }
  open() {
    const s = this.state;
    if (s.msgs.length) return;
    if (s.flight) {
      const left = s.ret && (!s.hotel || !s.ride);
      const fin = () => {
        this.setState((t) => ({ know: { ...t.know, from: true, to: true, dates: true, who: true, needs: true } }));
        this.later(() => this.next(), 60);
      };
      return this.say(
        'I can see what you have picked so far, and I’ll keep it. ' +
          (left ? 'Shall I finish the rest?' : 'What would you like to do next?'),
        (left ? [this.tap('Finish the rest for me', fin)] : [this.tap('What is confirmed?', () => this.proof())]).concat([
          this.tap('Make it cheaper', () => this.cheaper()),
          ['Talk to a person', () => this.person()],
        ]),
        { plan: true, yes: left ? fin : null },
      );
    }
    if (s.know.to) {
      const ok = () => {
        this.setState((t) => ({ know: { ...t.know, from: true, dates: !!t.ret || t.know.dates, who: true } }));
        this.later(() => this.next(), 60);
      };
      return this.say(
        'You’ve already started one: ' +
          this.city(s.from).n +
          ' to ' +
          this.city(s.to).n +
          ', ' +
          this.dates(s) +
          ', ' +
          this.who(s) +
          (this.needsList(s).length ? ', ' + this.needsList(s).join(', ').toLowerCase() : '') +
          '. Shall I take it from here?',
        [
          this.tap('Yes, plan it', ok),
          ['Change the dates on a calendar', () => this.showCal()],
          ['Change who is coming', () => this.ask('who')],
        ],
        { yes: ok },
      );
    }
    this.say(
      'Hi, I’m Myra. Tell me your plan: where, when and who’s coming. And roughly what budget do you have in mind?\n\nIf all you have is a photo of the place, send me that.',
      [
        [
          'Goa for 6 with my 4-year-old, under ₹1.2 lakh',
          () => this.send('5 days in Goa for 6 people including my 4-year-old, budget 1.2 lakh'),
        ],
        ['Somewhere calm for my parents', () => this.send('Somewhere calm for my parents')],
        ['I only have a photo', () => this.setState({ sheet: true })],
      ],
      { ask: 'to' },
    );
  }
  q(k, short) {
    const s = this.state,
      c = this.city(s.to).n;
    const Q = {
      to: [
        short
          ? 'So, where would you like to go?'
          : 'Where are you thinking of? If you’re not sure, tell me what you feel like, or send a photo.',
        ['Somewhere calm', 'Mountains', 'Somewhere abroad'],
      ],
      dates: [
        s.month
          ? 'Early, middle or late ' + s.month + '?'
          : short
            ? 'Now, when would you like to travel?'
            : 'When would you like to go? Rough dates are fine.',
        s.month
          ? ['Early ' + s.month, 'Mid ' + s.month, 'Late ' + s.month]
          : ['20 to 24 January', 'First week of February', 'Next weekend'],
      ],
      who: [
        short ? 'And who’s coming with you?' : 'Who’s coming along?',
        ['Me and my wife', 'Me, my wife, my parents and our 4-year-old', 'Just me'],
      ],
      ages: [
        'How ' + (s.kids.length === 1 ? 'old is the child' : 'old are the children') + '? It changes seats, beds and fares.',
        s.kids.length === 1 ? ['2', '4', '8'] : ['4 and 7', '6 and 9'],
      ],
      budget: (() => {
        const e = this.est(s),
          a = this.near(e.mid * 1.02),
          b = this.near(e.lo * 1.02);
        return [
          (short ? 'And what budget should I stay within?' : 'What budget should I stay within, for the whole trip?') +
            ' For ' +
            this.forAll(s) +
            ', trips like this run from about ' +
            this.inr(e.lo) +
            ' to ' +
            this.inr(e.hi) +
            ', taxes included.',
          ['Under ' + this.inr(b), 'Under ' + this.inr(a), 'No fixed budget'],
        ];
      })(),
      needs: [
        (this.ppl(s) > 1 ? 'Is there anything I should plan around for anyone' : 'Is there anything I should plan around') +
          ', like stairs, a wheelchair or food?',
        ['My father can’t climb stairs', 'Vegetarian meals', 'No, nothing special'],
      ],
      from: [
        c +
          ' is three to four hours from Delhi by road, so flying from there makes little sense, and I can’t book a car between cities yet. Are you starting from somewhere else?',
        ['From Mumbai', 'From Bengaluru', 'Choose another place'],
      ],
    }[k];
    return [
      Q[0],
      Q[1]
        .map((t) => [t, () => this.send(t)])
        .concat(
          k === 'dates'
            ? [
                [
                  'Pick dates on a calendar',
                  () => {
                    this.me('Let me pick the dates');
                    this.setState({ busy: 'typing' });
                    this.later(() => this.showCal(), 450);
                  },
                ],
              ]
            : [],
        ),
    ];
  }
  ask(k, pre) {
    const a = this.q(k);
    this.say((pre ? pre + (pre.length > 60 ? '\n\n' : ' ') : '') + a[0], a[1], { ask: k });
  }
  showCal() {
    const s = this.state,
      k = s.know.dates;
    this.setState({
      cA: k ? s.dep : '',
      cB: k ? s.ret : '',
      cErr: '',
      calM: k ? Math.max(0, (this.d(s.dep).getFullYear() - 2026) * 12 + this.d(s.dep).getMonth() - 11) : 0,
    });
    this.say('Here you go. Tap the day you leave, then the day you come back.', [], { ask: 'dates', cal: true });
  }
  useCal(one) {
    const s = this.state;
    if (!s.cA || (!s.cB && !one))
      return this.setState({
        cErr: s.cA ? 'Pick the day you come back, or choose one way.' : 'Tap the day you leave first.',
        nud: s.nud + 1,
      });
    if (this.cut('Myra can’t pick this up until you’re back.')) return;
    const ret = one ? '' : s.cB,
      had = !!s.flight,
      nt = ret ? Math.round((this.d(ret) - this.d(s.cA)) / 864e5) : 0,
      rg = this.short(s.cA) + (ret ? ' to ' + this.short(ret) : ', one way');
    this.me(rg);
    this.setState({
      dep: s.cA,
      ret,
      type: ret ? 'round' : 'one',
      month: '',
      busy: 'typing',
      know: { ...s.know, dates: true },
      ...(had ? { flight: '', hotel: '', ride: '', st: {}, rise: null, held: false, stage: '', log: [] } : {}),
    });
    this.later(
      () => this.next(rg + (ret ? ', ' + nt + (nt === 1 ? ' night.' : ' nights.') : '.') + (had ? ' I’ll ask every supplier again.' : '')),
      600,
    );
  }
  calView(s) {
    const T0 = '2026-12-25',
      f = (i) => new Date(2026, 11 + s.calM + i, 1, 12),
      pick = (v) => () =>
        this.setState((t) =>
          !t.cA || t.cB || v <= t.cA
            ? { cA: v, cB: '', cErr: t.cA && !t.cB && v < t.cA ? 'That is before you leave, so I’ve made it your departure day.' : '' }
            : { cB: v, cErr: '' },
        );
    const months = [0, 1].map((i) => {
      const a = f(i),
        len = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate(),
        cells = Array(a.getDay())
          .fill(0)
          .map(() => ({ d: '', off: true, on: false, aria: '', bg: 'transparent', col: '#fff', w: 400, rad: '0' }));
      for (let q = 1; q <= len; q++) {
        const v = this.iso(new Date(a.getFullYear(), a.getMonth(), q, 12)),
          off = v < T0,
          on = v === s.cA || v === s.cB,
          mid = s.cA && s.cB && v > s.cA && v < s.cB;
        cells.push({
          d: q,
          off,
          on,
          aria: q + ' ' + this.mon(a.getMonth()) + ' ' + a.getFullYear(),
          w: on ? 900 : 400,
          col: off ? '#6B7684' : on ? '#fff' : '#0B1220',
          bg: on ? '#0A6FEB' : mid ? '#E3F0FF' : 'transparent',
          rad: on ? '12px' : mid ? '0' : '12px',
          go: pick(v),
        });
      }
      return {
        label: this.mon(a.getMonth()) + ' ' + a.getFullYear(),
        heads: ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((t) => ({ t })),
        cells,
      };
    });
    const nt = s.cA && s.cB ? Math.round((this.d(s.cB) - this.d(s.cA)) / 864e5) : 0;
    return {
      months,
      col: s.cErr ? '#8A4B00' : '#0B1220',
      hint:
        s.cErr ||
        (!s.cA
          ? 'When do you leave?'
          : !s.cB
            ? 'Leaving ' + this.short(s.cA) + '. When do you come back?'
            : this.short(s.cA) + ' to ' + this.short(s.cB) + ', ' + nt + (nt === 1 ? ' night' : ' nights')),
      btn: s.cA && s.cB ? 'Use ' + this.short(s.cA) + ' to ' + this.short(s.cB) : 'Use these dates',
      cls: s.cA && s.cB ? '' : 'of',
      one: !!s.cA && !s.cB,
      use: () => this.useCal(false),
      useOne: () => this.useCal(true),
      back: () => this.setState({ calM: Math.max(0, s.calM - 1) }),
      next: () => this.setState({ calM: Math.min(12, s.calM + 1) }),
    };
  }
  need() {
    const s = this.state,
      k = s.know;
    return !k.to
      ? 'to'
      : s.to === 'AGR' && s.from === 'DEL'
        ? 'from'
        : !k.dates
          ? 'dates'
          : !k.who
            ? 'who'
            : s.kids.length && k.ages === false
              ? 'ages'
              : !k.budget && !s.budget
                ? 'budget'
                : !k.needs
                  ? 'needs'
                  : '';
  }
  next(pre) {
    const k = this.need();
    if (k) return this.ask(k, pre);
    if (pre) {
      this.say(pre + ' Give me a moment to look.');
      return this.later(() => this.plan(), 1500);
    }
    this.plan();
  }
  aside(text, x) {
    const s = this.state;
    if (s.stage && !x) {
      const k = s.stage,
        b = this.best(k),
        go = () => this.take(k, b);
      return this.say(
        text + '\n\n' + this.stageQ(k),
        [this.tap('Show them again', () => this.show(k)), this.tap('Go with your pick', go)],
        { stage: k, yes: go },
      );
    }
    const k = s.flight ? '' : s.ask && s.ask !== 'photo' ? s.ask : this.need();
    if (!k)
      return this.say(
        text,
        [this.tap('What is confirmed?', () => this.proof()), this.tap('Show other stays', () => this.offer('hotel'))],
        x,
      );
    const a = this.q(k, true);
    this.say(text + '\n\n' + a[0], a[1], { ask: k, ...(x || {}) });
  }
  /* ---------- Myra: listening ---------- */
  parse(text) {
    const s = this.state,
      p = {},
      k = {},
      ack = [],
      f = {};
    const D = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
    let t =
      ' ' +
      text
        .toLowerCase()
        .replace(/[\u2013\u2014]/g, '-')
        .replace(/[\u2019]/g, "'")
        .replace(/\b(two|three|four|five|six|seven|eight|nine|ten)\b/g, (x) => D[x])
        .replace(/\bone (?=adult|child|kid|night|day|more|friend)/g, '1 ')
        .replace(/\bfor (?:a|1|one) week\b/, 'for 7 days') +
      ' ';
    const MS = 'jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec',
      MM = MS.split('|'),
      ML = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    t = t
      .replace(/\b20(?:26|27)-(\d{1,2})-(\d{1,2})\b/g, (_, a, b) => +b + '/' + +a)
      .replace(/\b(\d{1,2})[.-](\d{1,2})[.-](?:20)?(?:26|27)\b/g, '$1/$2');
    t = t.replace(/\b(\d{1,2})\/(\d{1,2})(?:\/\d{2,4})?\b/g, (_, a, b) => (+b >= 1 && +b <= 12 ? a + ' ' + MM[b - 1] : _));
    t = t.replace(
      /\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept?|oct|nov|dec),?\s*20(?:26|27)\b/g,
      '$1',
    );
    /* places */
    const C = (this._R = this._R || this.codes().map((c) => ({ id: c[0], re: new RegExp(c[1]), src: c[1], land: c[2] })));
    const fx = this.mend(t, C);
    if (fx) {
      t = fx.t;
      f.mend = fx.to;
    }
    const from = C.find(
      (c) =>
        new RegExp("(?:from|live in|based in|we are in|we're in|i am in|i'm in)\\s+(?:new\\s+)?(?:" + c.src + ')').test(t) ||
        new RegExp('(?:' + c.src + ')\\s+to\\s+(?!see|do|visit)[a-z]').test(t),
    );
    if (from) {
      p.from = from.id;
      k.from = true;
    }
    let hit = C.filter(
      (c) =>
        c.re.test(t) &&
        c.id !== p.from &&
        !new RegExp('(?:not|instead of|rather than|except|than)\\s+(?:to\\s+)?(?:new\\s+)?(?:' + c.src + ')').test(t),
    );
    if (hit.some((c) => !c.land)) hit = hit.filter((c) => !c.land);
    hit = hit.filter((c, i) => hit.findIndex((z) => z.id === c.id) === i);
    f.hits = hit.map((c) => c.id);
    if (hit[0] && hit[0].land) f.land = hit[0].land;
    const bare =
      hit.length === 1 &&
      t
        .replace(hit[0].re, '')
        .replace(/\b(new|actually|make it|please|ok|sorry)\b/g, '')
        .trim()
        .replace(/[.,!]/g, '') === '';
    const to = hit.find(
      (c) => c.id !== 'DEL' || s.ask === 'to' || /to (new )?delhi|in (new )?delhi|qutub|india gate|humayun/.test(t) || (!s.know.to && bare),
    );
    if (to && bare && s.know.to && s.ask !== 'to' && to.id !== s.to) f.which = to.id;
    else if (to && to.id !== (s.know.to ? s.to : '')) {
      p.to = to.id;
      k.to = true;
      p.spot = this.spotIn(t);
      p.shot = '';
      const o = p.from || s.from;
      if (o === p.to) {
        p.from = p.to === 'DEL' ? 'BOM' : 'DEL';
      }
      const cn = f.land
        ? hit[0].re
            .exec(t)[0]
            .trim()
            .replace(/\b[a-z]/g, (x) => x.toUpperCase())
            .replace(/^U[a-z]{1,2}$/, (x) => x.toUpperCase())
        : '';
      ack.push(
        cn
          ? cn +
              ' it is. I’ll plan around ' +
              this.city(p.to).n +
              (f.land.alts.length
                ? ', and ' +
                  f.land.alts.map((c) => this.city(c).n).join(' or ') +
                  (f.land.alts.length > 1 ? ' are' : ' is') +
                  ' easy to switch to.'
                : '.')
          : s.know.to && s.ask !== 'to' && s.to !== p.to
            ? 'No problem, ' + this.city(p.to).n + ' instead.'
            : !this.city0()[p.to]
              ? this.city(p.to).n + ' it is.'
              : p.spot
                ? this.the(p.spot).replace(/^the/, 'The') +
                  ' is in ' +
                  (p.to === 'COK' ? 'Kerala, and Kochi is the airport to use.' : this.city(p.to).n + '.')
                : this.city(p.to).n + ' it is.',
      );
      if (!s.know.from && !k.from && !s.know.to && p.to !== 'AGR')
        ack.push('I’ll look at flights from ' + this.city(p.from || s.from).n + ' unless you tell me another city.');
    } else if (k.from) ack.push('Flying from ' + this.city(p.from).n + ', got it.');
    if (!to && !k.from) f.unknown = this.newPlace(t, s);
    /* dates */
    const mk = (d, m) => {
      const i = MM.indexOf(m.slice(0, 3));
      return this.iso(new Date(i === 11 && +d > 24 ? 2026 : 2027, i, +d, 12));
    };
    const n = t.match(/(\d+)\s*-?\s*(night|day)s?\b(?!\s*(?:later|earlier|before|after|more))/);
    const nn = n ? Math.max(1, +n[1] - (n[2] === 'day' ? 1 : 0)) : /weekend/.test(t) ? 2 : 0;
    const len = nn || s.wantN || 4;
    let r = t.match(
      new RegExp(
        '(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:(' + MS + ')[a-z]*)?\\s*(?:to|-|till|until|and)\\s*(\\d{1,2})(?:st|nd|rd|th)?\\s*(' + MS + ')',
      ),
    );
    const r2 = t.match(
      new RegExp('(' + MS + ')[a-z]*\\s*(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:to|-|till|until)\\s*(?:(' + MS + ')[a-z]*\\s*)?(\\d{1,2})\\b'),
    );
    const one =
      t.match(new RegExp('(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:of\\s*)?(' + MS + ')')) ||
      ((x) => x && [0, x[2], x[1]])(t.match(new RegExp('\\b(' + MS + ')[a-z]*\\s*(\\d{1,2})(?:st|nd|rd|th)?\\b')));
    const mo = t.match(
      /\b(january|february|march|april|may(?! be)|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept?|oct|nov|dec)\b/,
    );
    const mw = mo ? mo[1] : s.ask === 'dates' && s.month ? s.month.toLowerCase() : '';
    const when = t.match(/\b(first week|second week|third week|last week|early|beginning|start|mid|middle|late|end)\b/);
    const T0 = '2026-12-24',
      wd = new Date(2026, 11, 24).getDay(),
      sat = this.add(T0, (6 - wd + 7) % 7);
    if (r) {
      p.dep = mk(r[1], r[2] || r[4]);
      p.ret = mk(r[3], r[4]);
    } else if (r2) {
      p.dep = mk(r2[2], r2[1]);
      p.ret = mk(r2[4], r2[3] || r2[1]);
    } else if (one) {
      p.dep = mk(one[1], one[2]);
      p.ret = this.add(p.dep, len);
    } else if (mw && when) {
      const g = {
        'first week': 2,
        'second week': 9,
        'third week': 16,
        'last week': 23,
        early: 5,
        beginning: 3,
        start: 3,
        mid: 14,
        middle: 14,
        late: 24,
        end: 25,
      }[when[1]];
      p.dep = mk(g, mw);
      p.ret = this.add(p.dep, len);
      f.pencil = true;
    } else if (/new year/.test(t)) {
      p.dep = '2026-12-30';
      p.ret = this.add(p.dep, len);
      f.pencil = true;
    } else if (/republic day/.test(t)) {
      p.dep = '2027-01-23';
      p.ret = this.add(p.dep, len);
      f.pencil = true;
    } else if (/this weekend/.test(t)) {
      p.dep = sat;
      p.ret = this.add(sat, nn || 2);
      f.pencil = true;
    } else if (/next weekend/.test(t)) {
      p.dep = this.add(sat, 7);
      p.ret = this.add(p.dep, n ? nn : s.wantN || 2);
      f.pencil = true;
    } else if (/\btomorrow\b/.test(t)) {
      p.dep = '2026-12-25';
      p.ret = this.add(p.dep, len);
      f.pencil = true;
    } else if (/next week\b/.test(t)) {
      p.dep = this.add(sat, 2);
      p.ret = this.add(p.dep, len);
      f.pencil = true;
    } else if (mw && mo) {
      p.month = ML[MM.indexOf(mw.slice(0, 3))];
    } else if (/next month/.test(t)) p.month = 'January';
    if (p.ret && p.ret <= p.dep) {
      delete p.dep;
      delete p.ret;
      f.badDates = true;
    }
    const sh =
      t.match(/\b(\d+|a|1|one)?\s*(days?|night|week)\s*(later|earlier|after|before|more|extra|longer|less|shorter)\b/) ||
      t.match(/\b(?:(extra|1 more|one more|another|1 less|one less))\s*(day|night)\b/);
    if (p.dep) {
      p.type = 'round';
      p.month = '';
      k.dates = true;
      const nt = Math.round((this.d(p.ret) - this.d(p.dep)) / 864e5);
      const N = nt + (nt === 1 ? ' night.' : ' nights.'),
        rg = this.short(p.dep) + ' to ' + this.short(p.ret);
      ack.push(f.pencil ? 'I’ve pencilled in ' + rg + ', ' + N : s.know.dates ? 'Moved to ' + rg + ', ' + N : rg + ' is ' + N);
    } else if (sh && s.know.dates && s.ret) {
      const z = parseInt(sh[1]) || 1,
        dy = /week/.test(sh[2]) ? 7 * z : z,
        wv = sh[3] || sh[1];
      if (/later|after/.test(wv)) {
        p.dep = this.add(s.dep, dy);
        p.ret = this.add(s.ret, dy);
      } else if (/earlier|before/.test(wv)) {
        p.dep = this.add(s.dep, -dy);
        p.ret = this.add(s.ret, -dy);
      } else p.ret = this.add(s.ret, /less|shorter/.test(wv) ? -dy : dy);
      if ((p.dep || s.dep) <= T0 || p.ret <= (p.dep || s.dep)) {
        delete p.dep;
        delete p.ret;
        f.badDates = true;
      } else ack.push('Done, that makes it ' + this.short(p.dep || s.dep) + ' to ' + this.short(p.ret) + '.');
    } else if (nn && n && s.know.dates) {
      p.ret = this.add(s.dep, nn);
      p.type = 'round';
      ack.push(nn + ' nights, so back on ' + this.short(p.ret) + '.');
    } else if (nn && n) {
      p.wantN = nn;
      f.len = true;
    }
    /* people */
    const ages = (t.match(/(\d{1,2})\s*-?\s*(?:year|yr|yo\b|y\/o)s?\s*-?\s*(?:old)?/g) || []).map((x) => parseInt(x));
    const pair = t.match(/(\d{1,2})\s*(?:and|&|,)\s*(\d{1,2})\s*-?\s*(?:year|yr)/);
    if (pair) ages.unshift(+pair[1]);
    const ag = t.match(/(?:aged?|ages)\s*([\d,\sand&]+)/);
    if (ag) (ag[1].match(/\d+/g) || []).forEach((x) => ages.push(+x));
    let kids = ages.filter((a) => a < 12);
    if (s.ask === 'ages' && !kids.length) kids = (t.match(/\d{1,2}/g) || []).map(Number).filter((a) => a < 12);
    const elder = ages.some((a) => a > 59) || /elderly|senior|old parents|grand(ma|pa|mother|father|parents)/.test(t);
    if (s.ask === 'ages' && kids.length) {
      p.kids = s.kids.map((_, i) => (kids[i] === undefined ? kids[kids.length - 1] : kids[i]));
      k.ages = true;
      ack.push('Thanks.');
    } else {
      const ad = t.match(/(\d+)\s*adults?/),
        all =
          t.match(
            /(?:family of|group of|for|we are|we're|there are|us,?)\s*(\d+)\b(?!\s*(?:-|to\b|st\b|nd\b|rd\b|th\b|night|day|week|month|lakh|lac|k\b|adult|year|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|,\d))/,
          ) ||
          t.match(/(\d+)\s*(?:people|persons?|travellers|travelers|of us|pax)/) ||
          (s.ask === 'who' && t.match(/^\s*(\d+)\s*$/));
      const kc = t.match(/(\d+)\s*(?:child|children|kids?|sons|daughters)/);
      const kw =
        ['son\\b', 'daughter\\b', 'baby', 'toddler', 'infant'].filter((w) => new RegExp('\\b' + w).test(t)).length ||
        (/\b(?:a|my|our|1) (?:kid|child)\b/.test(t) ? 1 : 0);
      const kn = Math.max(kids.length, kc ? +kc[1] : 0, kw);
      const inL = /in-?laws/.test(t),
        gp = /grandparents/.test(t),
        pa = /\bparents\b/.test(t);
      let rel =
        (gp ? 2 : 0) +
        (inL ? 2 : 0) +
        (pa ? 2 : 0) +
        [
          'wife',
          'husband',
          'partner',
          'spouse',
          'fianc',
          'girlfriend',
          'boyfriend',
          'brother',
          'sister',
          'uncle',
          'aunt',
          'cousin',
          'grandmother',
          'grandfather',
        ].filter((w) => new RegExp('\\b' + w).test(t)).length +
        (pa ? 0 : ['father|dad', 'mother|mom|mum'].filter((w) => new RegExp('\\b(?:' + w + ')\\b').test(t)).length);
      const fr = t.match(/(\d+)\s*friends/);
      rel += fr ? +fr[1] : /\ba friend\b/.test(t) ? 1 : 0;
      const more =
          /\b(add|also|plus|another|1 more|as well|too|joining|joins)\b(?! (?:much|hot|cold|far|expensive|early|late|long))/.test(t) && !sh,
        less = /not coming|can't come|cannot come|drop(ped|s)? out|without my|won't come/.test(t),
        alone = /\b(just|only) me\b|\balone\b|\bsolo\b|\bby myself\b/.test(t),
        duo = /\bcouple\b|honeymoon/.test(t);
      let A = 0,
        K = kn;
      if (s.know.who && less) {
        A = Math.max(1, s.adults - (rel || 1));
        K = s.kids.length;
        kids = s.kids;
      } else if (s.know.who && more && (rel || kn || /person|people|adult/.test(t))) {
        A = s.adults + (rel || (kn ? 0 : 1));
        K = s.kids.length + kn;
        kids = s.kids.concat(kids);
      } else if (ad || all) A = Math.max(1, ad ? +ad[1] : +all[1] - kn);
      else if (alone) {
        A = 1;
        K = 0;
      } else if (duo && !rel) A = 2;
      else if (
        (rel || kn) &&
        (s.ask === 'who' ||
          (/\bwith\b|\bcoming\b|\bme\b|\bmyself\b|\btake my\b|\band i\b/.test(t) && !/^\s*my (father|mother|dad|mom)/.test(t)))
      )
        A = 1 + rel;
      if (A) {
        if (K > 6) K = 6;
        if (A + K > 9) {
          A = Math.max(1, 9 - K);
          f.cap = true;
        }
        p.adults = A;
        p.kids = kids.slice(0, K).concat(Array(Math.max(0, K - kids.length)).fill(6));
        k.who = true;
        if (K) k.ages = kids.length >= K;
        const N = A + K;
        if (s.know.who) ack.push('Okay, ' + this.who(p) + ' now.');
        else if (N === 1) ack.push('Just you, then.');
        else
          ack.push(
            this.nw(N).replace(/^\w/, (x) => x.toUpperCase()) +
              ' of you' +
              (K && kids.length >= K
                ? K === 1
                  ? ', with ' + (kids[0] ? 'a ' + kids[0] + '-year-old' : 'a baby') + ', so I’ll keep to daytime flights.'
                  : ', with children aged ' + kids.slice(0, K).join(' and ') + ', so I’ll keep to daytime flights.'
                : '.'),
          );
      } else if (kids.length && s.know.who && s.kids.length) {
        p.kids = s.kids.map((v, i) => (kids[i] === undefined ? v : kids[i]));
        k.ages = true;
        ack.push('Thanks, I’ve updated the ages.');
      }
    }
    /* needs and money */
    const pm = t.match(/\b(?:my |our )?(father|dad|mother|mom|mum|grandmother|grandfather|parents|wife|husband|son|daughter)\b/);
    const nd = {};
    if (
      /stair|ground.?floor|\blift\b|elevator|climb|\bknee|can't walk|cannot walk|walking stick/.test(t) &&
      !/any lift|have a lift|has a lift/.test(t)
    )
      nd.stairs = true;
    if (/wheel ?chair/.test(t)) nd.chair = true;
    if (/\bveg|\bjain\b/.test(t) && !/non.?veg/.test(t)) nd.veg = true;
    if (Object.keys(nd).length) {
      p.needs = { ...s.needs, ...nd };
      k.needs = true;
      if (pm && (nd.stairs || nd.chair)) p.whoNeeds = 'your ' + pm[1];
      const w = p.whoNeeds || s.whoNeeds;
      if (nd.stairs)
        ack.push(
          'I’ll only suggest rooms ' + (w ? w + ' can reach' : 'you can reach') + ' without stairs, and I’ll get the hotel to confirm it.',
        );
      if (nd.chair) ack.push('I’ll ask the airline for a wheelchair at both airports.');
      if (nd.veg) ack.push('Vegetarian meals, noted.');
    } else if (
      /nothing special|no special|no needs|\bnone\b|nothing else|no, nothing/.test(t) ||
      (s.ask === 'needs' && /^\s*(no|nope|nah|nothing|all good|we're fine|we are fine)\b/.test(t))
    ) {
      p.needs = {};
      k.needs = true;
      ack.push('Good, that keeps it simple.');
    }
    if (elder) p.elder = true;
    const b =
      t.match(/(?:budget|under|within|below|max|spend|\u20b9|rs\.?)[^\d]{0,18}([\d,.]+)\s*(lakhs?|lacs?|l\b|k\b|thousand)?/) ||
      t.match(/([\d,.]+)\s*(lakhs?|lacs?|k\b|thousand)/);
    if (b) {
      let v = parseFloat(b[1].replace(/,/g, ''));
      if (/^l/.test(b[2] || '')) v *= 1e5;
      else if (b[2]) v *= 1e3;
      if (/per (person|head)|each/.test(t)) v *= p.adults ? p.adults + p.kids.length : this.ppl(s);
      if (v > 999) {
        p.budget = v;
        ack.push('I’ll keep the whole trip under ' + this.inr(v) + '.');
      }
    }
    if (p.budget) k.budget = true;
    else if (
      /no (fixed |set )?budget|any budget|flexible|doesn't matter|no limit/.test(t) ||
      (s.ask === 'budget' && /^\s*(no|nope|not really|not sure)\b/.test(t))
    ) {
      p.budget = 0;
      k.budget = true;
      ack.push('Okay, I’ll show you a range.');
    } else if (s.ask === 'budget') {
      const z = t.match(/^\s*(?:about|around|maybe|say)?\s*([\d,]{4,})\s*(?:rupees|rs)?\s*$/);
      if (z) {
        p.budget = +z[1].replace(/,/g, '');
        k.budget = true;
        ack.push('I’ll keep the whole trip under ' + this.inr(p.budget) + '.');
      }
    }
    if (p.budget && (p.dep || s.know.dates) && (p.adults || s.know.who)) {
      const e = this.est({ ...s, ...p });
      if (p.budget < e.lo)
        ack[ack.length - 1] =
          'I can’t get this trip under ' +
          this.inr(p.budget) +
          '. The lowest I can find is about ' +
          this.inr(e.lo) +
          ', so I’ll show you the closest.';
    }
    return { p, k, ack, f, t };
  }
  compare(ids) {
    const s = this.state,
      a = ids[0],
      b = ids[1],
      L = (c) =>
        this.city(c).n +
        ': ' +
        this.info(c).mood +
        '. ' +
        this.info(c).w +
        (s.kids.length || s.adults > 2 || s.elder ? ' ' + ((s.elder ? this.info(c).old : this.info(c).kids) || '') : '');
    this.say(
      'Here is how they compare for you.\n\n' + L(a) + '\n\n' + L(b) + '\n\nWhich one feels right?',
      [a, b].map((c) => [this.city(c).n, () => this.send(this.city(c).n)]),
      { ask: 'to' },
    );
  }
  suggest(m, t) {
    const o = {
      sea: ['GOI', 'COK'],
      hill: ['SXR', 'IXL'],
      old: ['JAI', 'UDR'],
      calm: ['UDR', 'COK'],
      holy: ['VNS', 'ATQ'],
      any: ['GOI', 'UDR', 'COK'],
      out: ['DPS', 'SIN', 'DXB'],
    }[m];
    const line = (c) =>
      this.city(c).n +
      ', for ' +
      this.info(c).mood +
      '. ' +
      (/parent|elder|grand|father|mother/.test(t) && this.info(c).old
        ? this.info(c).old
        : /kid|child|son|daughter|year/.test(t) && this.info(c).kids
          ? this.info(c).kids
          : this.info(c).w);
    this.say(
      (m === 'any'
        ? 'Let me help you narrow it down.'
        : 'I’d look at ' +
          o
            .map((c) => this.city(c).n)
            .join(', ')
            .replace(/, ([^,]*)$/, ' or $1') +
          '.') +
        '\n\n' +
        o.map(line).join('\n\n') +
        '\n\nDoes one of these sound right?',
      o
        .map((c) => [this.city(c).n, () => this.send(this.city(c).n)])
        .concat(m === 'out' ? [] : [['Somewhere abroad', () => this.send('Somewhere abroad')]])
        .concat([['I have a photo instead', () => this.setState({ sheet: true })]]),
      { ask: 'to' },
    );
  }
  topic(t, P) {
    const s = this.state,
      has = !!s.flight,
      G = this.get(s),
      c = P.f.hits.find((x) => this.info(x)) || (s.know.to || has ? s.to : '');
    const swap = (c && c !== s.to) || (c && !s.know.to);
    const about = (key) => {
      if (!c) return this.aside('That depends on the place.');
      const txt =
        this.info(c)[key] ||
        'I don’t have checked notes on that for ' + this.city(c).n + ' yet, and I’d rather not guess. A person can help with it.';
      if (!swap) return this.aside(txt);
      const go = () => this.goTo(c, '');
      this.say(
        txt + '\n\nShall I ' + (s.know.to ? 'switch the trip to ' : 'plan a trip to ') + this.city(c).n + '?',
        [
          this.tap(s.know.to ? 'Yes, switch to ' + this.city(c).n : 'Yes, plan ' + this.city(c).n, go),
          this.tap('Not yet', () => this.aside('No problem.')),
        ],
        { yes: go, no: () => this.aside('No problem.') },
      );
    };
    const later = 'I’ll show that as soon as I have a plan for you.';
    const K = 'kid|child|son\\b|daughter|toddler|baby|year.?old',
      O = 'parent|elder|senior|father|mother|grand|dad\\b|mom\\b';
    const planny = P.p.dep || P.p.ret || P.p.adults || P.p.budget || P.k.needs || (P.p.wantN && P.p.to);
    if (planny) return false;
    if (/weather|\bcold\b|\bhot\b|\brain|temperature|climate|season|best time|\bpack\b|clothes|jacket/.test(t)) {
      about('w');
      return true;
    }
    if (
      new RegExp(
        '(?:' + K + ').*(?:\\bdo\\b|enjoy|safe|fun|suit|bored|good|like)|(?:\\bdo\\b|safe|fun|suit|good|ok|okay)\\b.*(?:' + K + ')',
      ).test(t)
    ) {
      about('kids');
      return true;
    }
    if (
      /\?|\bis\b|good|safe|easy|suit/.test(t) &&
      new RegExp('(?:good|safe|easy|suit|ok|okay|manage).*(?:' + O + ')|(?:' + O + ').*(?:good|safe|easy|suit|ok|okay|manage)').test(t)
    ) {
      about('old');
      return true;
    }
    if (/\bfood\b|\beat\b|restaurant|cuisine/.test(t)) {
      about('eat');
      return true;
    }
    if (
      /things to do|what.*(\bdo\b|\bsee\b|visit)|sightsee|itinerary|places to (see|visit)|day.?wise/.test(t) &&
      !/what (can|do) you do/.test(t)
    ) {
      if (!c) return (this.aside('Tell me the place first and I’ll give you some ideas.'), true);
      const v = this.info(c).see;
      if (v.length < 3) {
        this.aside('I don’t have sights for ' + this.city(c).n + ' yet.');
        return true;
      }
      this.aside(
        'In ' +
          this.city(c).n +
          ' I’d start with ' +
          v[0] +
          ', then ' +
          v[1] +
          ' and ' +
          v[2] +
          '. Keep the arrival day light.\n\nI book flights, stay and rides, so take these as ideas.',
      );
      return true;
    }
    if (/\bwhy\b/.test(t) && has) {
      const rs = this.reasons(s),
        only = /hotel|stay|room|house/.test(t)
          ? rs.filter((x) => !/flight|^One car/.test(x))
          : /flight|airline/.test(t)
            ? rs.filter((x) => /flight/.test(x))
            : /\bcar\b|ride/.test(t)
              ? rs.filter((x) => /^One car/.test(x))
              : rs;
      this.say(
        (only.length ? only : rs).join(' ') +
          (/hotel|stay|room|house/.test(t) && G.h ? ' It is rated ' + G.h.r + ', ' + G.h.d + ', and breakfast is included.' : '') +
          ' If any of that is wrong for you, tell me and I’ll change it.',
        [this.tap('Show other flights', () => this.offer('flight')), this.tap('Show other stays', () => this.offer('hotel'))],
      );
      return true;
    }
    if (/confirm|proof|status|are you sure|really booked/.test(t)) {
      has ? this.proof() : this.aside('Nothing is booked yet. When I ask a supplier, I’ll show who replied and when.');
      return true;
    }
    if (/cancel|refund|change fee/.test(t)) {
      const n = this.ppl(s),
        cut = this.add(s.dep, -3);
      has
        ? this.say(
            cut < '2026-12-25'
              ? 'Cancelling before departure costs ' + this.inr(3000 * n) + ' for ' + this.forAll(s) + '. After that there is no refund.'
              : 'Until ' +
                  this.short(cut) +
                  ', cancelling costs ' +
                  this.inr(1500 * n) +
                  ' for ' +
                  this.forAll(s) +
                  '. After that there is no refund. That is the full amount, and it stays the same on every page.',
            [this.tap('What is confirmed?', () => this.proof())],
          )
        : this.aside('It depends on the flight and hotel. ' + later);
      return true;
    }
    if (/\bpay\b|payment|charge|deposit|card\b/.test(t)) {
      this.aside('You pay nothing while we talk. I’ll show one total for everyone, you approve it, and only then do you pay.');
      return true;
    }
    if (/baggage|luggage|\bbags?\b/.test(t)) {
      this.aside(
        has
          ? 'Each person gets a 15 kg bag on this fare, and the car has room for all of them.'
          : 'The flights I look at include a 15 kg bag each.',
      );
      return true;
    }
    if (/check.?in/.test(t)) {
      this.aside(
        'Hotel rooms open at 14:00.' + (G.f ? ' You land at ' + G.f.arr + '.' : ' I’ll look for a flight that lands close to that.'),
      );
      return true;
    }
    if (/breakfast/.test(t)) {
      this.aside(
        has && G.h
          ? 'Yes, breakfast is included for ' + this.forAll(s) + ' at ' + G.h.n + '.'
          : 'All the stays I look at include breakfast.',
      );
      return true;
    }
    if (/how far|distance|near the beach|close to the beach|\blift\b/.test(t) && G.h) {
      this.say(G.h.n + ' is in ' + G.h.a + ', ' + G.h.d + '. ' + G.h.acc, [this.tap('Show other stays', () => this.offer('hotel'))]);
      return true;
    }
    if (/what time|when do we (land|leave|arrive)|when does.*(flight|land)|\bland\b/.test(t) && G.f) {
      this.say(
        'You leave at ' +
          G.f.out +
          ' on ' +
          this.short(s.dep) +
          ' and land at ' +
          G.f.arr +
          '.' +
          (s.ret ? ' Coming back, you leave at ' + G.f.back + ' on ' + this.short(s.ret) + ' and land at ' + G.f.home + '.' : ''),
        [this.tap('Show other flights', () => this.offer('flight'))],
      );
      return true;
    }
    if (/seat/.test(t) && has) {
      this.say(
        'Seats are together for ' +
          this.forAll(s) +
          (/child seat|car seat|baby seat/.test(t)
            ? '. A child seat in the car isn’t confirmed. The operator hasn’t said, so a person should ask them.'
            : '.'),
        /child seat|car seat|baby seat/.test(t) ? [['Talk to a person', () => this.person()]] : [],
      );
      return true;
    }
    if (/each|per person|per head/.test(t) && has) {
      this.say(
        'It works out at ' +
          this.inr(this.total(s) / this.ppl(s)) +
          ' each, and ' +
          this.inr(this.total(s)) +
          ' for ' +
          this.forAll(s) +
          ', taxes included.',
      );
      return true;
    }
    if (/\btotal\b|price|cost|how much/.test(t)) {
      if (!has) this.aside('I’ll give you one total for everyone, with taxes, once I know the dates and who is coming.');
      else
        this.say(
          'For ' +
            this.forAll(s) +
            ', taxes included:\nFlights ' +
            this.inr(this.fp(s, G.f) + (s.rise ? s.rise.amt : 0)) +
            (G.h ? '\nStay ' + this.inr(this.hp(s, G.h)) : '') +
            (G.r ? '\nRides ' + this.inr(G.r.p) : '') +
            '\nTotal ' +
            this.inr(this.total(s)),
          [this.tap('Make it cheaper', () => this.cheaper())],
        );
      return true;
    }
    if (/photo|picture|image/.test(t)) {
      if (/keep|save|store|privacy|private|delete/.test(t))
        this.aside('Your photo stays on this device. The matching runs here in your browser, and I only use it to look for the place.');
      else this.setState({ busy: '', sheet: true });
      return true;
    }
    if (/who are you|are you (a )?(real|human|robot|bot|ai)|what are you/.test(t)) {
      this.aside(
        'I’m Myra, an AI planner, not a person. I ask airlines, hotels and drivers for you and show you their replies. A person can join at any time.',
      );
      return true;
    }
    if (/what can you do|how does this work|^\s*help\s*$/.test(t)) {
      this.aside(
        'Tell me about the trip in your own words and I’ll find flights, a stay and rides, ask each supplier to hold them, and give you one total. You can also send a photo of a place.',
      );
      return true;
    }
    if (/^\s*(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(t) && t.trim().split(' ').length < 5) {
      this.aside('Hello! Good to meet you.');
      return true;
    }
    if (/how are you/.test(t)) {
      this.aside('Doing well, thank you.');
      return true;
    }
    if (/^\s*(ok |okay |that's |very )?(thank|thanks|great|perfect|awesome|lovely|nice)\b/.test(t) && t.trim().split(' ').length < 6) {
      this.aside(has ? 'Glad that helps. Anything you’d like to change?' : 'Happy to help.');
      return true;
    }
    return false;
  }
  goTo(c, spot, shot) {
    const s = this.state,
      had = !!s.flight,
      from = s.from === c ? (c === 'DEL' ? 'BOM' : 'DEL') : s.from;
    this.setState({
      to: c,
      from,
      see: null,
      want: '',
      spot: spot || '',
      shot: shot || '',
      know: { ...s.know, to: true },
      ...(had ? { flight: '', hotel: '', ride: '', st: {}, rise: null, held: false, stage: '', log: [] } : {}),
    });
    const pre =
      (spot && spot !== this.city(c).n
        ? c === 'COK'
          ? 'Kerala it is. You’ll fly into Kochi and go on by road to ' + this.the(spot) + '.'
          : this.city(c).n + ' it is, with ' + this.inS(this.the(spot)) + ' on the list.'
        : this.city(c).n + ' it is.') +
      (s.know.from || s.know.to || c === 'AGR'
        ? ''
        : ' I’ll look at flights from ' + this.city(from).n + ' unless you tell me another city.');
    this.later(() => this.next(pre), 60);
  }
  send(text) {
    text = (text || '').trim();
    const ph = this.state.photo;
    if (!text && !ph) return;
    if (this.state.off)
      return this.setState((s) => ({
        draft: '',
        photo: null,
        sheet: false,
        nud: s.nud + 1,
        msgs: s.msgs.concat([{ who: 'me', text, img: ph ? ph.src : '', ph: ph || null, fail: true, chips: [] }]),
      }));
    this.me(text, ph ? ph.src : '');
    if (ph) {
      this.setState({ draft: '', photo: null, sheet: false, photoErr: '', busy: 'Looking at your photo' });
      return this.look(ph, text);
    }
    this.setState({ draft: '', sheet: false, busy: 'typing' });
    this.later(
      () => {
        if (this.state.busy) this.hear(text);
      },
      550 + Math.min(700, text.length * 7),
    );
  }
  hear(text) {
    const s = this.state,
      P = this.parse(text),
      t = P.t,
      p = P.p,
      k = P.k,
      has = !!s.flight;
    if (s.failNext) {
      this.setState({ failNext: false });
      return this.failed();
    }
    if (s.stage && s.ret && /(choose|pick|decide|select).{0,14}(everything|all)\b/.test(t)) return this.auto();
    if (/\bperson\b(?!s)|human|\bagent\b|\bexpert\b|call me|customer care/.test(t) && !/(per|\d) ?person/.test(t) && !/are you/.test(t))
      return this.person(true);
    if (/start over|start again|\breset\b|forget (it|that|all)/.test(t)) {
      const go = () => this.fresh();
      return this.say(
        'Shall I clear this trip and start fresh? Nothing has been booked.',
        [['Yes, start fresh', go], this.tap('No, keep it', () => this.aside('Kept as it was.'))],
        { yes: go, no: () => this.aside('Kept as it was.') },
      );
    }
    if (/\bundo\b|go back to (the )?(last|previous)|put it back/.test(t) && has) {
      this.undo();
      return this.say('Undone. You’re back to the earlier choice.', [], { plan: true });
    }
    const any = Object.keys(p).filter((x) => x !== 'spot' && x !== 'shot').length || Object.keys(k).length;
    if (!any || (s.yes && /^\s*(yes|yeah|yep|ok|okay|sure)\s*$/.test(t))) {
      if (
        /^\s*(yes|yeah|yep|yup|ok|okay|sure|haan|please do|go ahead|do it|sounds good|that's right|correct|right|looks good|perfect)\b/.test(
          t,
        )
      ) {
        if (s.yes) {
          const y = s.yes;
          return y();
        }
        if (has) return this.allOk(s) ? this.payAsk() : s.held ? this.proof() : this.nextStage();
        if (s.ask) return this.ask(s.ask);
      }
      if (/^\s*(no|nope|nah|not really|not now|not this)\b/.test(t) && !P.f.hits.length) {
        if (s.no) {
          const y = s.no;
          return y();
        }
        return has
          ? this.say(
              'Okay. What would you like to change?',
              ['flight', 'hotel', 'ride'].map((x) =>
                this.tap({ flight: 'The flight', hotel: 'The stay', ride: 'The ride' }[x], () => this.offer(x)),
              ),
            )
          : this.aside('Okay.');
      }
    }
    if (s.ask === 'pay') {
      const m = /upi|gpay|google pay|phonepe|paytm|bhim/.test(t)
        ? 'upi'
        : /card|visa|debit|credit/.test(t)
          ? 'card'
          : /net ?bank|bank/.test(t)
            ? 'net'
            : /emi|month|instal/.test(t)
              ? 'emi'
              : '';
      if (m) {
        this.say(this.mName(m).replace(/^\w/, (x) => x.toUpperCase()) + ', then. Check the amount and confirm.');
        return this.later(() => this.payOpen('chat', m), 700);
      }
    }
    if (/wish ?list/.test(t) && !(has && this.allOk(s) && !s.booked)) {
      this.setState({ busy: '' });
      return this.setState({ screen: 'wish' });
    }
    if (has && this.allOk(s) && s.held && !(s.booked && s.booked.snap.dep === s.dep && s.booked.snap.to === s.to)) {
      if (/wish ?list|\bsave (it|this|for)|\blater\b|not (now|today)|think about it/.test(t)) return this.save();
      if (/\bpay\b(?!ment)|book (it|this|now)|finali[sz]e|confirm (it|the booking)|proceed|let's do it/.test(t)) return this.payAsk();
    }
    const hn = (has || s.stage) && this.hotels(s).find((h) => t.includes(h.n.toLowerCase().split(' ')[0]));
    if (hn && /show|photo|picture|detail|about|tell me|look|rating|review/.test(t)) {
      this.say('Here is ' + hn.n + '.', [], { stage: s.stage });
      return this.later(() => this.setState({ hot: hn.id, hpic: 0, sheetTop: this.topFor() }), 500);
    }
    if (s.stage && !P.p.dep && !P.p.adults) {
      const id = this.pickText(t, s.stage);
      if (id && !/\?|why|how far/.test(t)) return this.take(s.stage, id);
    }
    if (P.f.hits.length > 1 && /\bor\b|\bvs\b|versus|compare|better|between/.test(t)) return this.compare(P.f.hits);
    if (this.topic(t, P)) return;
    if (P.f.which) {
      const c = P.f.which,
        n = this.city(c).n;
      return this.say('Do you want to fly from ' + n + ', or go to ' + n + ' instead of ' + this.city(s.to).n + '?', [
        ['Fly from ' + n, () => this.send('From ' + n)],
        this.tap('Go to ' + n, () => this.goTo(c, '')),
      ]);
    }
    if (s.see && (P.f.land || (P.f.hits.length === 1 && !P.f.land)) && !p.dep && !p.adults) {
      const land = P.f.land ? (this.geo(P.f.land.id) || {}).land : '',
        L = s.see.list.filter((x) => (land ? (this.geo(x.c) || {}).land === land : x.c === P.f.hits[0]));
      if (L.length && L[0].s > 0.2)
        return this.found(
          {
            lv: 'told',
            land: land || this.city(P.f.hits[0]).n,
            c: L[0].c,
            spot: L[0].n,
            list: L,
            why: [
              'You said ' + (land || this.city(P.f.hits[0]).n),
              'It is the closest match to your photo there' + (L[1] ? '. Next is ' + this.inS(L[1].n) : ''),
            ],
          },
          { src: s.see.src },
        );
    }
    if (P.f.unknown && !p.to) {
      const u = P.f.unknown,
        go = () => {
          this.setState({ want: '' });
          this.goTo('X:' + u, '', s.see ? s.see.src : '');
        };
      if (Object.keys(p).length || Object.keys(k).length) this.setState({ ...p, know: { ...s.know, ...k } });
      this.setState({ want: u });
      return this.say(
        'I don’t have ' +
          u +
          ' on my list yet, so I can’t check its airport, weather or sights. I won’t swap it for somewhere else.\n\nWhich big city is it near? Or I can plan it under the name you gave me.',
        [
          this.tap('Plan ' + u + ' anyway', go),
          [
            'Try a different spelling',
            () => {
              this.setState({ draft: u });
              if (this.box) this.box.focus();
            },
          ],
          ['Talk to a person', () => this.person()],
        ],
        { ask: 'to', yes: go },
      );
    }
    if (P.f.badDates)
      return this.ask('dates', 'Those dates don’t work, because the return is not after the departure or the day has passed.');
    if (any) {
      const redo = has && (p.dep || p.ret || p.to || p.adults || p.from);
      const mood = !p.to && !s.know.to && this.mood(t);
      if (p.to) {
        if (s.want && !p.spot) {
          p.spot = s.want;
          P.ack.push('I’ll keep ' + s.want + ' on the list.');
        }
        if (s.see && !p.shot) p.shot = s.see.src;
      }
      this.setState({
        ...p,
        ...(p.to ? { want: '', see: null } : {}),
        miss: 0,
        know: { ...s.know, ...k },
        ...(redo ? { flight: '', hotel: '', ride: '', st: {}, rise: null, held: false, stage: '', log: [] } : {}),
      });
      if (P.f.cap) P.ack.push('I can book up to nine people at a time, so I’ve kept it to nine.');
      let pre = P.ack.slice(0, 4).join(' ');
      if (!pre && P.f.len) pre = this.nw(p.wantN).replace(/^\w/, (x) => x.toUpperCase()) + ' nights, noted.';
      else if (P.f.len && !k.dates) pre += ' ' + this.nw(p.wantN).replace(/^\w/, (x) => x.toUpperCase()) + ' nights, noted.';
      if (redo) pre += ' I’ll ask every supplier again.';
      const I = /\?/.test(text) && this.info(p.to || s.to),
        side = I && (/weather|\bcold\b|\bhot\b|\brain|season/.test(t) ? I.w : /\bfood\b|\beat\b/.test(t) ? I.eat : '');
      if (side) pre += ' ' + side;
      if (has && !redo && !s.held) {
        if (p.needs) this.setState({ hotel: '' });
        return this.later(() => this.nextStage(pre), 40);
      }
      if (has && !redo && p.needs && Object.keys(p.needs).length) {
        const h = s.hotel || 'h1';
        this.setState({ hotel: '' });
        this.say(pre);
        return this.later(() => this.pick('hotel', h, true), 1700);
      }
      if (has && !redo && p.budget) {
        this.say(pre);
        return this.later(() => this.cheaper(), 1500);
      }
      if (has && !redo) return this.say(pre || 'Noted.');
      return this.later(() => (mood ? this.suggest(mood, t) : this.next(pre)), 40);
    }
    const mood = this.mood(t);
    if (mood && !has) return this.suggest(mood, t);
    if (has) {
      const byName = this.hotels(s).find((h) => t.includes(h.n.toLowerCase().split(' ')[0]));
      if (byName && byName.id !== s.hotel) return this.take('hotel', byName.id);
      if (/cheap|less|save|expensive|too much/.test(t)) return this.cheaper();
      if (/flight|early|later|airline|morning|evening/.test(t)) return this.offer('flight');
      if (/hotel|stay|room/.test(t)) return this.offer('hotel');
      if (/\bcar\b|\bcab|ride|transfer|taxi/.test(t)) return this.offer('ride');
      if (/book it|book this|approve|proceed|review|finali/.test(t)) return this.allOk(s) ? this.ready() : this.proof();
    }
    const miss = (s.miss || 0) + 1;
    this.setState({ miss });
    if (miss > 1)
      return this.say(
        'I’m still not following, sorry. You can tap an option, fill in the form yourself, or talk to a person who can see everything so far.',
        (this.need() && !has ? this.q(this.need())[1].slice(0, 2) : [this.tap('What is confirmed?', () => this.proof())]).concat([
          ['Use the form', () => this.setState({ ai: false })],
          ['Talk to a person', () => this.person()],
        ]),
        { ask: this.need() },
      );
    if (has)
      return this.say('I’m not sure what you meant, so I haven’t changed anything. Is it about the flight, the stay or the ride?', [
        this.tap('The flight', () => this.offer('flight')),
        this.tap('The stay', () => this.offer('hotel')),
        this.tap('The ride', () => this.offer('ride')),
      ]);
    const w = this.need();
    this.ask(
      w,
      {
        to: 'I didn’t catch a place in that.',
        dates: 'I didn’t catch any dates in that.',
        who: 'I didn’t catch who’s coming.',
        ages: 'I didn’t catch the ages.',
        needs: 'I didn’t quite get that.',
        from: 'I didn’t catch a city in that.',
      }[w] || 'I didn’t quite get that.',
    );
  }
  mood(t) {
    return /abroad|foreign|overseas|outside india|international/.test(t)
      ? 'out'
      : /beach|\bsea\b|\bsand|island|coast/.test(t)
        ? 'sea'
        : /mountain|\bsnow|hills?\b|trek/.test(t)
          ? 'hill'
          : /histor|fort|palace|heritage|royal|monument/.test(t)
            ? 'old'
            : /calm|quiet|peace|relax|slow|lake|nature|rest\b/.test(t)
              ? 'calm'
              : /temple|pilgrim|spiritual|relig|holy/.test(t)
                ? 'holy'
                : /not sure|don't know|no idea|suggest|recommend|anywhere|somewhere|surprise|another place|where should|help me (choose|decide)/.test(
                      t,
                    )
                  ? 'any'
                  : '';
  }
  ready() {
    this.payAsk();
  }
  failed() {
    const go = () => this.next();
    this.note('Myra’s search stopped early', 'err', { b: 'Your trip is saved and nothing was booked.', log: true, quiet: true });
    this.say(
      'My search stopped before it finished. Your trip is saved and nothing was booked. Shall I try again?',
      [this.tap('Try again', go), ['Talk to a person', () => this.person()]],
      { yes: go },
    );
  }
  /* ---------- Myra: photos ---------- */
  samples() {
    return [
      { key: 'hawa', id: 'p-hawa.jpg', alt: 'Pink sandstone windows' },
      { key: 'kerala', id: 'p-kerala.jpg', alt: 'Houseboat between palms' },
      { key: 'goa', id: 'p-goa.jpg', alt: 'Beach below a red slope' },
      { key: 'peak', id: 'p-peak.jpg', alt: 'Snow peak above cloud' },
      { key: '', id: 'batu-caves-sample.png', alt: 'Temple between cliffs' },
    ];
  }
  attach(file) {
    if (!file) return;
    const bad = (m) => this.setState({ photo: null, sheet: false, drag: false, photoErr: m });
    if (!/^image\//.test(file.type) && !/\.(jpe?g|png|webp|gif|heic|heif)$/i.test(file.name || ''))
      return bad('That isn’t a photo. Please choose a JPG, PNG or WebP image.');
    if (file.size > 25e6) return bad('That photo is over 25 MB. Please choose a smaller one.');
    this.setState({ sheet: false, drag: false, photoErr: '', photo: { src: '', name: file.name || '', loading: true } });
    const rd = new FileReader();
    rd.onerror = () => bad('I couldn’t open that photo. Please try another one.');
    rd.onload = () => {
      let gps = null;
      try {
        gps = this.gps(rd.result);
      } catch (e) {}
      const url = URL.createObjectURL(new Blob([rd.result], { type: file.type || 'image/jpeg' }));
      const im = new Image();
      im.onerror = () => {
        URL.revokeObjectURL(url);
        bad(
          /hei[cf]/i.test(file.type + file.name)
            ? 'This browser can’t open HEIC photos. Please send it as a JPG.'
            : 'I couldn’t open that photo. Please choose a JPG, PNG or WebP image.',
        );
      };
      im.onload = () => {
        const c = document.createElement('canvas'),
          z = Math.min(1, 900 / Math.max(im.width, im.height));
        c.width = Math.max(1, Math.round(im.width * z));
        c.height = Math.max(1, Math.round(im.height * z));
        const x = c.getContext('2d');
        x.fillStyle = '#fff';
        x.fillRect(0, 0, c.width, c.height);
        x.drawImage(im, 0, 0, c.width, c.height);
        const src = c.toDataURL('image/jpeg', 0.85);
        const q = document.createElement('canvas');
        q.width = q.height = 40;
        const y = q.getContext('2d');
        y.drawImage(c, 0, 0, 40, 40);
        URL.revokeObjectURL(url);
        this.setState({ photo: { src, name: file.name || '', gps, scene: this.scene(y.getImageData(0, 0, 40, 40).data) } });
        if (this.box) this.box.focus();
        this.eye()
          .load()
          .catch(() => {});
      };
      im.src = url;
    };
    rd.readAsArrayBuffer(file);
  }
  gps(buf) {
    const v = new DataView(buf);
    if (v.getUint16(0) !== 0xffd8) return null;
    let o = 2;
    while (o < v.byteLength - 4) {
      const m = v.getUint16(o),
        l = v.getUint16(o + 2);
      if (m === 0xffe1 && v.getUint32(o + 4) === 0x45786966) {
        const b = o + 10,
          le = v.getUint16(b) === 0x4949,
          U = (a) => v.getUint16(a, le),
          L = (a) => v.getUint32(a, le);
        const dir = (at, fn) => {
          const n = U(at);
          for (let i = 0; i < n; i++) fn(U(at + 2 + i * 12), at + 2 + i * 12);
        };
        let g = 0;
        dir(b + L(b + 4), (tag, e) => {
          if (tag === 0x8825) g = b + L(e + 8);
        });
        if (!g) return null;
        const r = {};
        const deg = (e) => {
          const a = b + L(e + 8),
            f = (i) => L(a + i * 8) / (L(a + i * 8 + 4) || 1);
          return f(0) + f(1) / 60 + f(2) / 3600;
        };
        dir(g, (tag, e) => {
          if (tag === 1 || tag === 3) r[tag] = String.fromCharCode(v.getUint8(e + 8));
          if (tag === 2 || tag === 4) r[tag] = deg(e);
        });
        if (r[2] === undefined || r[4] === undefined || (!r[2] && !r[4])) return null;
        return { lat: r[1] === 'S' ? -r[2] : r[2], lon: r[3] === 'W' ? -r[4] : r[4] };
      }
      if ((m & 0xff00) !== 0xff00 || m === 0xffda) return null;
      o += 2 + l;
    }
    return null;
  }
  scene(d) {
    let blueLow = 0,
      blueMid = 0,
      warm = 0,
      green = 0,
      snow = 0,
      blue = 0;
    for (let i = 0; i < 1600; i++) {
      const r = d[i * 4],
        g = d[i * 4 + 1],
        b = d[i * 4 + 2],
        low = i > 800,
        mx = Math.max(r, g, b),
        mn = Math.min(r, g, b);
      if (b > r + 12 && b >= g - 6) {
        blue++;
        if (low) blueLow++;
        if (i > 640) blueMid++;
      } else if (g > r + 6 && g > b + 8) green++;
      else if (r > b + 22 && r >= g) warm++;
      if (mn > 175 && mx - mn < 45 && i > 480) snow++;
    }
    const n = (x) => x / 1600;
    return n(snow) > 0.1 && n(blue) > 0.3
      ? 'peak'
      : (n(blueLow) > 0.12 && n(warm) > 0.05) || (n(blue) > 0.22 && n(blueMid) > 0.06 && n(warm) > 0.05)
        ? 'sea'
        : n(green) > 0.28
          ? 'green'
          : n(warm) > 0.4
            ? 'stone'
            : n(blueLow) > 0.2
              ? 'sea'
              : 'none';
  }
  km(a, b) {
    const R = Math.PI / 180,
      h = Math.sin(((b.lat - a.lat) * R) / 2) ** 2 + Math.cos(a.lat * R) * Math.cos(b.lat * R) * Math.sin(((b.lon - a.lon) * R) / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(h));
  }
  identify(ph, text) {
    const low = ' ' + (text || '').toLowerCase() + ' ',
      C = this.codes(),
      find = (t) => (C.find((c) => new RegExp(c[1]).test(t)) || [])[0];
    const told = find(low.replace(/(?:from|live in|based in)\s+(new\s+)?\w+/g, ' '));
    if (told) return { lv: 'sure', c: told, spot: this.spotIn(low) || this.city(told).n, why: ['You named it in your message'] };
    if (ph.key === 'hawa')
      return {
        lv: 'sure',
        c: 'JAI',
        spot: 'Hawa Mahal',
        why: ['Rows of small carved windows in pink sandstone', 'White line patterns around every arch'],
      };
    if (ph.key === 'kerala')
      return {
        lv: 'sure',
        c: 'COK',
        spot: 'Alappuzha backwaters',
        why: ['A thatched Kerala houseboat, or kettuvallam', 'Coconut palms along a wide canal'],
      };
    if (ph.key === 'goa')
      return {
        lv: 'likely',
        c: 'GOI',
        spot: 'Arambol beach',
        why: ['A red laterite slope above a curved beach', 'Coconut palms leaning over the sand'],
        but: 'Other beaches in north Goa look much the same.',
      };
    if (ph.gps) {
      const near = Object.keys(this.info0())
        .concat(Object.keys(this.tab()))
        .map((c) => ({ c, d: this.km(ph.gps, this.geo(c)) }))
        .sort((a, b) => a.d - b.d)[0];
      const at =
        Math.abs(ph.gps.lat).toFixed(2) +
        (ph.gps.lat < 0 ? ' S' : ' N') +
        ', ' +
        Math.abs(ph.gps.lon).toFixed(2) +
        (ph.gps.lon < 0 ? ' W' : ' E');
      if (near.d < 160)
        return {
          lv: 'sure',
          c: near.c,
          spot: near.d < 25 ? this.city(near.c).n : 'About ' + Math.round(near.d) + ' km from ' + this.city(near.c).n,
          why: ['The photo carries a location tag: ' + at],
          plain: near.d >= 25,
        };
      return { lv: 'far', at, c: near.c, d: Math.round(near.d) };
    }
    const fn = (ph.name || '').toLowerCase().replace(/[_\-.+]/g, ' '),
      nm = find(' ' + fn + ' ');
    if (nm)
      return {
        lv: 'likely',
        c: nm,
        spot: this.spotIn(fn) || this.city(nm).n,
        why: ['The file is called “' + ph.name.slice(0, 40) + '”'],
        but: 'I’m going by the file name, so please check.',
      };
    const sc = ph.key === 'peak' ? 'peak' : ph.scene;
    return {
      lv: 'unsure',
      ...{
        peak: { t: 'I can see a snow peak above the clouds, but nothing that tells me which one.', o: ['SXR', 'IXL'] },
        sea: { t: 'The colours suggest a beach or open water, but nothing tells me which one.', o: ['GOI', 'COK', 'BOM'] },
        green: { t: 'There’s a lot of green here, but nothing that tells me where it is.', o: ['COK', 'GOI', 'BLR'] },
        stone: { t: 'The warm stone colours could be an old building, but I can’t tell which one.', o: ['JAI', 'UDR', 'AGR'] },
        none: { t: 'I can’t tell where this is from the photo alone.', o: ['GOI', 'JAI', 'COK'] },
      }[sc || 'none'],
    };
  }
  /* Finds the place in a photo on this device. Model: TinyCLIP ViT-39M/16 (MIT licence, github.com/wkcn/TinyCLIP), packed to 6 bits. */
  eyeKit() {
    var WASM =
      'AGFzbQEAAAABCgFgBn9/f39/fwADAgEABQYBAQGAgAIHCgIBbQIAAm1tAAAKyQIBxgICBn8EeyAEQQJ0IQsDQEEAIQcDQCAAIAcgC2xqIQggAiEJIAIgC2ohCv0MAAAAAAAAAAAAAAAAAAAAACEM/QwAAAAAAAAAAAAAAAAAAAAAIQ39DAAAAAAAAAAAAAAAAAAAAAAhDv0MAAAAAAAAAAAAAAAAAAAAACEPA0AgDCAI/QAEACAJ/QAEAP3mAf3kASEMIA0gCP0ABBAgCf0ABBD95gH95AEhDSAOIAj9AAQgIAn9AAQg/eYB/eQBIQ4gDyAI/QAEMCAJ/QAEMP3mAf3kASEPIAhBwABqIQggCUHAAGoiCSAKSQ0ACyAMIA395AEgDiAP/eQB/eQBIQwgBSAHIANsIAZqQQJ0aiAM/R8AIAz9HwGSIAz9HwIgDP0fA5KSOAIAIAdBAWoiByABSQ0ACyACIAtqIQIgBkEBaiIGIANJDQALCw==';
    function dec6(s, out, o) {
      for (var i = 0; i < s.length; i++) {
        var c = s.charCodeAt(i);
        out[o + i] = c > 92 ? c - 41 : c - 40;
      }
      return o + s.length;
    }
    function b64(s) {
      var b = atob(s),
        u = new Uint8Array(b.length);
      for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
      return u;
    }
    function Eye(urls) {
      this.urls = urls;
      this.ready = null;
    }
    Eye.prototype.load = function (onStep) {
      var self = this;
      if (this.ready) return this.ready;
      var done = 0,
        n = this.urls.length;
      this.ready = Promise.all(
        this.urls.map(function (u) {
          return fetch(u)
            .then(function (r) {
              if (!r.ok) throw new Error('load');
              return r.json();
            })
            .then(function (j) {
              done++;
              if (onStep) onStep(done, n);
              return j;
            });
        }),
      ).then(function (P) {
        var H = P[0],
          len = 0,
          i;
        self.H = H;
        for (i = 1; i < P.length; i++) len += P[i].d.length;
        var q = new Uint8Array(len),
          o = 0;
        for (i = 1; i < P.length; i++) {
          o = dec6(P[i].d, q, o);
          P[i] = null;
        }
        self.q = q;
        var sc = new Uint8Array(H.sc.length);
        dec6(H.sc, sc, 0);
        self.sc = new Float32Array(sc.length / 2);
        for (i = 0; i < self.sc.length; i++) self.sc[i] = Math.pow(2, (sc[2 * i] * 64 + sc[2 * i + 1]) / 170 - 24);
        self.at = {};
        o = 0;
        H.big.forEach(function (b) {
          self.at[b[0]] = [o, b[1]];
          o += b[1];
        });
        var S = new Float32Array(b64(H.s).buffer);
        self.w = {};
        o = 0;
        H.small.forEach(function (b) {
          self.w[b[0]] = S.subarray(o, o + b[1]);
          o += b[1];
        });
        var E = new Int8Array(b64(H.e).buffer);
        self.E = E;
        try {
          var m = new WebAssembly.Instance(new WebAssembly.Module(b64(WASM)));
          m.exports.m.grow(200);
          self.wa = m.exports;
        } catch (e) {
          self.wa = null;
        }
        H.s = H.sc = H.e = null;
        return self;
      });
      this.ready.catch(function () {
        self.ready = null;
      });
      return this.ready;
    };
    Eye.prototype.unpack = function (k, out) {
      var a = this.at[k],
        g = this.H.g,
        q = this.q,
        sc = this.sc;
      for (var i = 0, p = a[0]; i < a[1]; i += g) {
        var s = sc[p / g];
        for (var j = 0; j < g; j++) out[i + j] = (q[p++] - 31) * s;
      }
      return out;
    };
    /* X is n rows of cols, W is rows of cols; gives n rows of rows */
    Eye.prototype.mul = function (X, n, key, rows, cols, bias) {
      var out, i, r, j;
      if (this.wa) {
        var M = this.wa.m.buffer,
          xb = 64,
          wb = xb + n * cols * 4,
          ob = wb + rows * cols * 4;
        wb = (wb + 63) & ~63;
        ob = (wb + rows * cols * 4 + 63) & ~63;
        var need = ob + n * rows * 4;
        if (need > M.byteLength) {
          this.wa.m.grow(Math.ceil((need - M.byteLength) / 65536));
          M = this.wa.m.buffer;
        }
        new Float32Array(M, xb, n * cols).set(X);
        this.unpack(key, new Float32Array(M, wb, rows * cols));
        this.wa.mm(xb, n, wb, rows, cols, ob);
        out = new Float32Array(M, ob, n * rows).slice();
      } else {
        var W = this.unpack(key, new Float32Array(rows * cols));
        out = new Float32Array(n * rows);
        for (r = 0; r < rows; r++)
          for (i = 0; i < n; i++) {
            var a = 0,
              b = 0,
              c = 0,
              d = 0,
              p = i * cols,
              w = r * cols;
            for (j = 0; j < cols; j += 4) {
              a += X[p + j] * W[w + j];
              b += X[p + j + 1] * W[w + j + 1];
              c += X[p + j + 2] * W[w + j + 2];
              d += X[p + j + 3] * W[w + j + 3];
            }
            out[i * rows + r] = a + b + c + d;
          }
      }
      if (bias) for (i = 0; i < n; i++) for (r = 0; r < rows; r++) out[i * rows + r] += bias[r];
      return out;
    };
    function norm(X, n, d, g, b) {
      var o = new Float32Array(n * d);
      for (var i = 0; i < n; i++) {
        var m = 0,
          v = 0,
          p = i * d,
          j;
        for (j = 0; j < d; j++) m += X[p + j];
        m /= d;
        for (j = 0; j < d; j++) {
          var z = X[p + j] - m;
          v += z * z;
        }
        v = 1 / Math.sqrt(v / d + 1e-5);
        for (j = 0; j < d; j++) o[p + j] = (X[p + j] - m) * v * g[j] + b[j];
      }
      return o;
    }
    function gelu(x) {
      for (var i = 0; i < x.length; i++) {
        var v = x[i],
          a = Math.abs(v) * 0.7071067811865476,
          t = 1 / (1 + 0.3275911 * a),
          e = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
        x[i] = v * 0.5 * (1 + (v < 0 ? -e : e));
      }
      return x;
    }
    Eye.prototype.embed = async function (px, alive) {
      var D = 512,
        N = 197,
        w = this.w,
        B = 16,
        n = 14,
        X = new Float32Array(196 * 768),
        i,
        j,
        y,
        x,
        c,
        k;
      for (y = 0; y < n; y++)
        for (x = 0; x < n; x++)
          for (c = 0; c < 3; c++)
            for (i = 0; i < B; i++)
              for (j = 0; j < B; j++) X[(y * n + x) * 768 + c * 256 + i * B + j] = px[c * 50176 + (y * B + i) * 224 + x * B + j];
      var Y = this.mul(X, 196, 'conv1.weight', D, 768),
        H = new Float32Array(N * D);
      H.set(w.class_embedding);
      H.set(Y, D);
      for (i = 0; i < H.length; i++) H[i] += w.positional_embedding[i];
      H = norm(H, N, D, w['ln_pre.weight'], w['ln_pre.bias']);
      var sm = new Float32Array(N);
      for (k = 0; k < 12; k++) {
        if (alive && !alive()) throw new Error('stopped');
        var K = 'transformer.resblocks.' + k + '.',
          Z = norm(H, N, D, w[K + 'ln_1.weight'], w[K + 'ln_1.bias']),
          Q = this.mul(Z, N, K + 'attn.in_proj_weight', 1536, D, w[K + 'attn.in_proj_bias']),
          A = new Float32Array(N * D);
        for (var h = 0; h < 8; h++)
          for (i = 0; i < N; i++) {
            var qo = i * 1536 + h * 64,
              mx = -1e9,
              s,
              t = 0;
            for (j = 0; j < N; j++) {
              var ko = j * 1536 + 512 + h * 64;
              s = 0;
              for (x = 0; x < 64; x++) s += Q[qo + x] * Q[ko + x];
              s /= 8;
              sm[j] = s;
              if (s > mx) mx = s;
            }
            for (j = 0; j < N; j++) t += sm[j] = Math.exp(sm[j] - mx);
            var ao = i * D + h * 64;
            for (j = 0; j < N; j++) {
              s = sm[j] / t;
              if (s < 1e-6) continue;
              var vo = j * 1536 + 1024 + h * 64;
              for (x = 0; x < 64; x++) A[ao + x] += s * Q[vo + x];
            }
          }
        A = this.mul(A, N, K + 'attn.out_proj.weight', D, D, w[K + 'attn.out_proj.bias']);
        for (i = 0; i < H.length; i++) H[i] += A[i];
        Z = norm(H, N, D, w[K + 'ln_2.weight'], w[K + 'ln_2.bias']);
        Z = gelu(this.mul(Z, N, K + 'mlp.c_fc.weight', 2048, D, w[K + 'mlp.c_fc.bias']));
        Z = this.mul(Z, N, K + 'mlp.c_proj.weight', D, 2048, w[K + 'mlp.c_proj.bias']);
        for (i = 0; i < H.length; i++) H[i] += Z[i];
        await new Promise(function (r) {
          setTimeout(r, 0);
        });
      }
      var v = this.mul(norm(H.subarray(0, D), 1, D, w['ln_post.weight'], w['ln_post.bias']), 1, 'proj', D, D),
        l = 0;
      for (i = 0; i < D; i++) l += v[i] * v[i];
      l = Math.sqrt(l);
      for (i = 0; i < D; i++) v[i] /= l;
      return v;
    };
    Eye.prototype.rank = function (v) {
      var H = this.H,
        E = this.E,
        best = {},
        junk = [-9, ''],
        J = 0;
      for (var i = 0; i < H.ow.length; i++) {
        var s = 0;
        for (var j = 0; j < 512; j++) s += v[j] * E[i * 512 + j];
        s = (s * H.em[i]) / 127;
        var o = H.ow[i];
        if (o < 0) {
          if (s > junk[0]) junk = [s, H.junk[J]];
          J++;
        } else if (!(best[o] > s)) best[o] = s;
      }
      var L = Object.keys(best)
        .map(function (k) {
          return { n: H.names[k][0], c: H.names[k][1], s: best[k] };
        })
        .sort(function (a, b) {
          return b.s - a.s;
        });
      return { list: L, junk: { n: junk[1], s: junk[0] } };
    };
    Eye.prototype.see = async function (img, alive) {
      var W = img.naturalWidth || img.width,
        h = img.naturalHeight || img.height,
        m = Math.min(W, h),
        c = document.createElement('canvas');
      c.width = c.height = 224;
      var x = c.getContext('2d', { willReadFrequently: true });
      x.fillStyle = '#fff';
      x.fillRect(0, 0, 224, 224);
      x.imageSmoothingQuality = 'high';
      x.drawImage(img, (W - m) / 2, (h - m) / 2, m, m, 0, 0, 224, 224);
      var d = x.getImageData(0, 0, 224, 224).data,
        p = new Float32Array(150528),
        M = [0.48145466, 0.4578275, 0.40821073],
        S = [0.26862954, 0.26130258, 0.27577711];
      for (var i = 0; i < 50176; i++) for (var k = 0; k < 3; k++) p[k * 50176 + i] = (d[i * 4 + k] / 255 - M[k]) / S[k];
      return this.rank(await this.embed(p, alive));
    };
    return Eye;
  }
  eye() {
    if (!this._E) {
      const K = this.eyeKit();
      this._E = new K(
        [
          'photo-search/part-1.json',
          'photo-search/part-2.json',
          'photo-search/part-3.json',
          'photo-search/part-4.json',
          'photo-search/part-5.json',
          'photo-search/part-6.json',
        ].map((x) => 'assets/' + x),
      );
    }
    return this._E;
  }
  async seePhoto(ph, text) {
    const on = () => !!this.state.busy,
      E = this.eye();
    try {
      this.setState({ busy: 'Getting photo search ready' });
      await E.load((a, n) => {
        this.gotN = a;
        if (on()) this.setState({ busy: 'Getting photo search ready, ' + Math.round((a / n) * 100) + '%' });
      });
      if (!on()) return;
      this.setState({ busy: 'Comparing it with ' + E.H.names.length + ' places' });
      const own = /^assets\//.test(ph.src) ? URL.createObjectURL(await (await fetch(ph.src)).blob()) : ph.src,
        im = await new Promise((ok, no) => {
          const i = new Image();
          i.onload = () => ok(i);
          i.onerror = no;
          i.src = own;
        });
      await new Promise((r) => setTimeout(r, 60));
      const r = await E.see(im, on);
      if (!on()) return;
      this.found(this.judge(r, ph, text), ph);
    } catch (e) {
      if (!on()) return;
      this.setState({ busy: '' });
      this.say(
        'I couldn’t load photo search just now, so I can’t tell where this is. Your photo is still here.\n\nShall I try again, or do you know what it’s called?',
        [this.tap('Try again', () => this.seePhoto(ph, text)), ['Try another photo', () => this.setState({ sheet: true })]],
        { ask: 'to', yes: () => this.seePhoto(ph, text) },
      );
    }
  }
  landOf(c) {
    return (this.geo(c) || {}).land || this.city(c).n;
  }
  judge(r, ph) {
    const L = r.list,
      a = L[0],
      m = a.s - r.junk.s,
      gap = a.s - L[1].s,
      N = 'Closest match among ' + L.length + ' well-known places',
      nx = 'Next closest: ' + this.inS(L[1].n) + ' and ' + this.inS(L[2].n);
    this.setState({ see: { list: L.slice(0, 120), src: ph.src } });
    if (r.junk.s > a.s - 0.012 && !/office/.test(r.junk.n)) return { lv: 'not', what: r.junk.n };
    if (a.s < 0.235 || m < 0.02)
      return {
        lv: 'unsure',
        t: 'I compared this with ' + L.length + ' well-known places and none of them match well enough.',
        list: a.s > 0.215 ? L : [],
      };
    return {
      lv: a.s >= 0.3 && gap >= 0.03 ? 'sure' : a.s >= 0.27 && m >= 0.05 ? 'likely' : 'guess',
      ai: true,
      c: a.c,
      spot: a.n,
      list: L,
      why: [N, nx],
    };
  }
  look(ph, text) {
    const P = text ? this.parse(text) : null;
    if (P) {
      const { p, k } = P;
      delete p.to;
      delete k.to;
      delete p.spot;
      delete p.shot;
      if (p.from === this.state.from) delete p.from;
      const s = this.state;
      this.setState({ ...p, know: { ...s.know, ...k } });
    }
    this.later(() => {
      if (!this.state.busy) return;
      this.setState({ busy: 'Checking it against places I know' });
      this.later(() => {
        if (!this.state.busy) return;
        const r = this.identify(ph, text);
        if (r.lv === 'unsure' && ph.src && ph.key !== 'peak') return this.seePhoto(ph, text);
        this.found(r, ph);
      }, 700);
    }, 700);
  }
  found(r, ph) {
    const s = this.state,
      other = ['Try another photo', () => this.setState({ sheet: true })];
    if (r.lv === 'far')
      return this.say(
        'This photo was taken at ' +
          r.at +
          ', which is about ' +
          r.d.toLocaleString('en-IN') +
          ' km from the nearest place on my list, ' +
          this.city(r.c).n +
          '. I don’t want to send you to the wrong place. What drew you to it?',
        [
          ['The beach', () => this.send('A beach')],
          ['The mountains', () => this.send('Mountains')],
          ['The old buildings', () => this.send('Old forts and palaces')],
          other,
        ],
        { ask: 'to' },
      );
    if (r.lv === 'not')
      return this.say(
        'This looks like ' +
          r.what +
          ' to me, so I can’t tell where it was taken. Is there a photo with more of the place in it? Or just tell me the name.',
        [other],
        { ask: 'to' },
      );
    if (r.lv === 'unsure' && r.list)
      return this.say(
        r.t +
          ' I won’t pretend to know. Tell me the country or the name and I’ll plan that.' +
          (r.list.length ? ' My three closest guesses are below.' : ''),
        r.list
          .slice(0, 3)
          .map((x) => this.tap(x.n + ', ' + this.landOf(x.c), () => this.goTo(x.c, x.n, ph.src)))
          .concat([other]),
        { ask: 'to' },
      );
    if (r.lv === 'unsure')
      return this.say(
        r.t +
          ' I won’t guess with your trip. Do you know what it’s called, or who posted it? If you only want somewhere like it, these come close.',
        r.o.map((c) => this.tap(this.city(c).n + ', ' + this.info(c).mood, () => this.goTo(c, '', ph.src))).concat([other]),
        { ask: 'to' },
      );
    const i = this.info(r.c),
      n = this.city(r.c).n,
      go = () => this.goTo(r.c, r.plain ? '' : r.spot, ph.src),
      no = () =>
        this.say(
          'Thanks for telling me. Which country is it in, or what is it called? I’ll look again with that.',
          [other, ['Suggest somewhere like it', () => this.send('Suggest somewhere')]],
          { ask: 'to' },
        );
    const sw =
        s.know.to && s.to !== r.c ? 'Shall I change your trip from ' + this.city(s.to).n + ' to here?' : 'Shall I plan your trip there?',
      land = this.landOf(r.c),
      nm = this.inS(this.the(r.spot)),
      same = r.spot === n,
      alt = (r.list || [])
        .slice(1, 3)
        .filter((x) => x.n !== r.spot)
        .map((x) => this.tap(r.lv === 'sure' ? 'It’s ' + this.inS(x.n) : x.n + ', ' + this.landOf(x.c), () => this.goTo(x.c, x.n, ph.src)));
    const fly = same || !r.list || this.city0()[r.c] ? '' : ' You’d fly into ' + n + '.',
      lead =
        r.lv === 'told'
          ? 'That helps. In ' + r.land + ', your photo is closest to ' + nm + '.' + fly
          : r.ai
            ? (r.lv === 'sure' ? 'This looks like ' : r.lv === 'likely' ? 'I think this is ' : 'My best guess is ') +
              nm +
              ' in ' +
              (this.city0()[r.c] ? n : land) +
              '.' +
              (r.lv === 'sure'
                ? ''
                : r.lv === 'likely'
                  ? ' I’m not certain, so please check.'
                  : ' Many places look like this, so please check.') +
              fly
            : r.lv === 'sure'
              ? 'That’s ' +
                (r.plain
                  ? r.spot.replace('About', 'about') + ', going by the location saved in the photo'
                  : same
                    ? n
                    : nm + (r.c === 'COK' ? ' in Kerala' : ' in ' + n)) +
                '.'
              : 'I think this is ' + nm + (same ? '' : ' in ' + n) + ', but I’m not certain. ' + (r.but || '');
    this.say(
      lead + ' ' + sw,
      [this.tap('Yes, plan a trip here', go)].concat(alt, [
        r.list
          ? [
              'It’s somewhere else',
              () => {
                this.me('It’s somewhere else');
                this.setState({ busy: 'typing' });
                this.later(no, 600);
              },
            ]
          : this.tap('No, that’s not it', no),
      ]),
      {
        yes: go,
        no,
        match: {
          img: ph.src,
          name: r.spot,
          region:
            land === 'India'
              ? (n === i.st || n.includes(i.st) ? i.st : (same ? '' : n + ', ') + i.st) + ', India'
              : (same || n === land ? '' : n + ', ') + land,
          air: /^Fly/.test(this.city(r.c).p)
            ? this.city(r.c).p
            : 'Fly into ' + n + ' (' + this.code(r.c).replace('GOI', 'GOI or GOX') + ')',
          sure: r.lv === 'sure',
          tag: r.lv === 'told' ? 'Closest in ' + r.land : '',
          why: r.why,
        },
      },
    );
  }
  /* ---------- Myra: planning ---------- */
  reasons(s) {
    const o = [],
      G = this.get(s),
      w = s.whoNeeds;
    if (G.f)
      o.push(
        G.f.id === 'f2'
          ? s.ret
            ? this.fits(s, 'f2').replace(/^The 10:20 fits best, because/, 'I picked the 10:20 flight because')
            : 'I picked the 10:20 flight because it leaves at a sensible hour.'
          : 'I kept your ' + G.f.air + ' flight at ' + G.f.out + '.',
      );
    if (G.h)
      o.push(
        G.h.id === 'h1'
          ? 'Palm Court House ' +
              (s.needs.stairs || s.needs.chair
                ? 'has ground-floor rooms' + (w ? ' for ' + w : '')
                : 'is ' + G.h.d.replace(/^(\d)/, 'a $1')) +
              '.'
          : G.h.n + ': ' + G.h.acc,
      );
    if (G.r && G.r.p && this.ppl(s) > 3 && G.r.id === 'r1') o.push('One car takes all ' + this.nw(this.ppl(s)) + ' of you.');
    return o;
  }
  fits(s, id) {
    const f = this.flights(s).find((x) => x.id === id),
      l = this.landing(f);
    return (
      'The ' +
      f.out +
      ' fits best, because ' +
      (l === 'near'
        ? 'you land at ' +
          f.arr +
          ' and rooms open at 14:00' +
          (s.kids.length ? ', so ' + this.kidName(s) + (s.kids.length === 1 ? ' isn’t' : ' aren’t') + ' left waiting' : '')
        : l === 'open'
          ? 'it leaves at an easy hour, and your room is ready when you land at ' + f.land
          : 'it leaves at an easy hour. You land at ' + f.land + ', so I’ll tell the hotel') +
      '.'
    );
  }
  plan() {
    this.setState({ ask: '' });
    this.nextStage();
  }
  pick(kind, id, quiet) {
    const s = this.state;
    if (!quiet) this.me(this.names(kind, id, s));
    this.setState({ busy: 'typing' });
    this.choose(kind, id, 3600);
    this.later(() => {
      const t = this.state;
      this.say(
        'Asking ' +
          (kind === 'flight' ? 'the airline' : id === 'r0' ? 'nobody, then' : this.names(kind, id, t)) +
          ' now. That would make it ' +
          this.inr(this.total(t)) +
          ' for ' +
          this.forAll(t) +
          '.',
        [],
        { plan: true },
      );
    }, 500);
  }
  offer(kind) {
    this.say(
      {
        flight: 'Here are the flights again. Pick the one you want.',
        hotel: 'Here are the stays again. Open one to see more, or pick it.',
        ride: 'Here are the rides again. Pick the one you want.',
      }[kind],
      [],
      { opts: kind },
    );
  }
  cheaper() {
    const s = this.state;
    if (s.hotel !== 'h2' && s.ret && s.hotel) {
      const d = this.total(s) - this.total({ ...s, hotel: 'h2' });
      if (d > 0) {
        const go = () => this.take('hotel', 'h2'),
          no = () => {
            this.say('Okay, keeping your stay.');
            this.later(() => this.checkAll(), 1200);
          };
        return this.say(
          'The easiest saving is the hotel. Bayleaf Residency brings it down by ' +
            this.inr(d) +
            ' for ' +
            this.forAll(s) +
            '. It has a lift to every floor, but it is further out. Shall I ask them?',
          [this.tap('Yes, ask Bayleaf Residency', go), this.tap('No, keep my stay', no)],
          { yes: go, no },
        );
      }
    }
    return this.offer('flight');
  }
  proof() {
    const s = this.state;
    const L = [
      ['flight', 'Flight'],
      ['hotel', 'Stay'],
      ['ride', 'Ride'],
    ]
      .filter((x) => s[x[0]])
      .map((x) => {
        const a = s.st[x[0]];
        return (
          x[1] +
          ': ' +
          (a.s === 'ok'
            ? 'confirmed by ' + a.by + ' at ' + a.at
            : a.s === 'no'
              ? 'not possible, says ' + a.by
              : 'asked at ' + a.at + ', no reply yet'
          ).replace(/^(.*)$/, a.s === 'sel' ? 'picked, not asked yet' : '$1')
        );
      });
    this.say(
      L.length ? 'Here is where each one stands.\n' + L.join('\n') : 'Nothing has been asked for yet.',
      this.allOk(s) ? [this.tap('Pay and finish', () => this.payAsk())] : [],
    );
  }
  person(quiet) {
    if (!quiet) this.me('Talk to a person');
    this.setState({ busy: 'Finding a holiday expert' });
    this.later(() => {
      this.setState({ human: true });
      this.say(
        'Hello, I’m a holiday expert. I can see your trip, your family’s needs and every reply so far, so you don’t have to repeat anything. What should we sort out first?',
        [
          [
            'Go back to Myra',
            () => {
              this.setState({ human: false });
              this.me('Go back to Myra');
              this.later(() => {
                this.setState({ human: false });
                this.aside('I’m back. Your trip is just as you left it.');
              }, 500);
            },
          ],
        ],
      );
    }, 1100);
  }
  /* ---------- photos and profiles ---------- */
  ph(k) {
    return (
      'assets/' +
      {
        pool: 'h-pool.jpg',
        palms: 'h-palms.jpg',
        purple: 'h-purple.jpg',
        twin: 'h-twin.jpg',
        fonda: 'h-fonda.jpg',
        court: 'h-court.jpg',
        food: 'h-food.jpg',
        suv: 'c-suv.jpg',
        GOI: 'p-goa.jpg',
        COK: 'p-kerala.jpg',
        JAI: 'p-hawa.jpg',
        UDR: 'd-udaipur.jpg',
        SXR: 'd-dal.jpg',
        AGR: 'd-taj.jpg',
        VNS: 'd-varanasi.jpg',
        IXL: 'd-leh.jpg',
      }[k]
    );
  }
  cover(c) {
    return !this.city0()[c]
      ? 'assets/cover.svg'
      : this.ph(['GOI', 'COK', 'JAI', 'UDR', 'SXR', 'AGR', 'VNS', 'IXL'].includes(c) ? c : 'palms');
  }
  prof(id) {
    return {
      h1: {
        pics: ['court', 'fonda', 'food'],
        rc: 612,
        br: [4.5, 4.6, 4.3, 4.2],
        am: ['Pool', 'Ground-floor rooms', 'Breakfast included', 'Cots on request', 'Doctor on call'],
        air: '55 minutes by car',
      },
      h2: {
        pics: ['palms', 'twin', 'food'],
        rc: 438,
        br: [4.2, 4.3, 3.9, 4.0],
        am: ['Lift to every floor', 'Twin beds', 'Breakfast included', 'Parking'],
        air: '50 minutes by car',
      },
      h3: {
        pics: ['purple', 'food'],
        rc: 187,
        br: [3.9, 4.1, 3.7, 3.5],
        am: ['Roof terrace', 'Breakfast included', 'No lift listed'],
        air: '1 hour by car',
      },
      h4: {
        pics: ['pool', 'twin', 'food'],
        rc: 951,
        br: [4.7, 4.7, 4.8, 4.4],
        am: ['Large pool', 'Lift and step-free entrance', 'Breakfast included', 'Play area', 'Restaurant'],
        air: '1 hour by car',
      },
    }[id];
  }
  air(f) {
    return {
      'Konkan Air': { i: 'KA', c: '#0B6B66', r: '4.3', rc: '2,140', t: '88%' },
      'Blue Kite': { i: 'BK', c: '#2457C5', r: '3.9', rc: '5,320', t: '81%' },
      'Aravalli Air': { i: 'AV', c: '#9A4312', r: '4.2', rc: '1,460', t: '85%' },
    }[f.air];
  }
  est(s) {
    const F = this.flights(s),
      H = this.hotels(s),
      t = (f, h) =>
        this.fp(
          s,
          F.find((x) => x.id === f),
        ) +
        (s.ret
          ? this.hp(
              s,
              H.find((x) => x.id === h),
            ) + this.rides(s)[0].p
          : 0);
    return { lo: t('f1', 'h2'), mid: t('f2', 'h1'), hi: t('f3', 'h4') };
  }
  near(n) {
    return Math.ceil(n / 5000) * 5000;
  }
  /* ---------- Myra: showing options and choosing ---------- */
  best(kind) {
    const s = this.state;
    if (kind === 'flight') return s.sold === 'f2' ? 'f3' : 'f2';
    if (kind === 'ride') return 'r1';
    const e = this.est(s);
    return s.budget && s.budget < e.mid ? 'h2' : 'h1';
  }
  stageQ(k) {
    return { flight: 'Which flight suits you?', hotel: 'Which stay do you like?', ride: 'Which ride should I book?' }[k];
  }
  nextStage(pre) {
    const s = this.state,
      k = !s.flight ? 'flight' : s.ret && !s.hotel ? 'hotel' : s.ret && !s.ride ? 'ride' : '';
    if (!k) return this.askHold(pre);
    this.setState({
      busy:
        k === 'flight'
          ? 'Comparing 4 flights for ' + this.forAll(s)
          : k === 'hotel'
            ? s.needs.stairs || s.needs.chair
              ? 'Finding stays without stairs'
              : 'Comparing 4 stays in ' + this.city(s.to).n
            : 'Checking cars for ' + this.forAll(s),
      skel: true,
    });
    this.later(() => {
      if (this.state.busy) this.show(k, pre);
    }, 1300);
  }
  show(k, pre) {
    const s = this.state,
      b = this.best(k),
      h = this.hotels(s).find((x) => x.id === b),
      n = this.city(s.to).n,
      w = s.whoNeeds;
    const go = () => this.take(k, b);
    const t =
      k === 'flight'
        ? 'Here are 4 flights from ' +
          this.city(s.from).n +
          ' to ' +
          n +
          ' on ' +
          this.short(s.dep) +
          '. ' +
          (s.ret ? this.fits(s, k === 'flight' ? b : 'f2') : 'The 10:20 leaves at the easiest hour.')
        : k === 'hotel'
          ? 'Here are 4 places to stay in ' +
            n +
            '. ' +
            (b === 'h1'
              ? 'I’d go with Palm Court House' +
                (s.needs.stairs || s.needs.chair
                  ? ', because it has ground-floor rooms' + (w ? ' for ' + w : '')
                  : ' for its rating and price')
              : 'Bayleaf Residency keeps you closest to your budget, and it has a lift') +
            '. Open any of them for photos, ratings and rooms.'
          : this.ppl(s) > 3
            ? 'Last one, the airport car. The 8-seater takes all ' + this.nw(this.ppl(s)) + ' of you with bags.'
            : 'Last one, the airport car.';
    this.say(
      (pre ? pre + ' ' : '') + t,
      [this.tap('Go with your pick', go)].concat(k === 'flight' && s.ret ? [this.tap('Choose everything for me', () => this.auto())] : []),
      { opts: k, yes: go },
    );
  }
  take(k, id) {
    const s = this.state;
    if (s[k] === id && s.held) return;
    if (s.held) return this.pick(k, id, true);
    this.setState({
      [k]: id,
      st: { ...s.st, [k]: { s: 'sel', at: this.now() } },
      busy: 'typing',
      stage: '',
      log: s.log.concat([{ t: 'Picked ' + this.names(k, id, s), d: this.total({ ...s, [k]: id }) - this.total(s), prev: null }]),
    });
    this.later(
      () => this.nextStage(id === 'r0' ? 'No car, then.' : this.names(k, id, this.state) + (k === 'flight' ? ' it is.' : ', noted.')),
      500,
    );
  }
  tapTake(k, id) {
    if (this.cut('Myra can’t pick this up until you’re back.')) return;
    this.me(k === 'ride' && id === 'r0' ? 'No ride' : 'I’ll take ' + this.names(k, id, this.state));
    this.setState({ hot: '' });
    this.take(k, id);
  }
  auto() {
    const s = this.state,
      u = { ...s, flight: s.flight || 'f2', hotel: s.ret ? s.hotel || this.best('hotel') : '', ride: s.ret ? s.ride || 'r1' : '' },
      st = { ...s.st };
    ['flight', 'hotel', 'ride'].forEach((k) => {
      if (u[k] && !st[k]) st[k] = { s: 'sel', at: this.now() };
    });
    this.setState({ flight: u.flight, hotel: u.hotel, ride: u.ride, st, stage: '' });
    this.later(() => this.askHold(this.reasons(this.state).join(' ')), 60);
  }
  budgetLine(s, tot) {
    if (!s.budget) return '';
    const d = s.budget - tot;
    return d >= 0 ? this.inr(d) + ' under your budget' : this.inr(-d) + ' over your budget';
  }
  askHold(pre) {
    const s = this.state,
      waiting = ['flight', 'hotel', 'ride'].filter((k) => s[k] && s.st[k] && s.st[k].s === 'sel');
    if (!waiting.length) {
      this.setState({ held: true, told: false });
      return this.later(() => this.checkAll(), 60);
    }
    const tot = this.total(s),
      bl = this.budgetLine(s, tot),
      go = () => this.hold();
    this.say(
      (pre ? pre + '\n\n' : '') +
        'That comes to ' +
        this.inr(tot) +
        ' for ' +
        this.forAll(s) +
        ', taxes included' +
        (bl ? ', which is ' + bl : '') +
        '. ' +
        (this.isX(s) ? '\n\nThis trip goes abroad, so please check everyone’s passport and the visa rules before you pay.\n\n' : '') +
        'Shall I ask ' +
        (waiting.length === 1 ? 'them' : waiting.length === 2 ? 'both' : 'all three') +
        ' to hold it? You don’t pay anything yet.',
      [this.tap('Yes, hold it', go), this.tap('Change something', () => this.changeWhat())],
      { plan: true, yes: go, no: () => this.changeWhat() },
    );
  }
  changeWhat() {
    const s = this.state;
    this.say(
      'What would you like to change?',
      [this.tap('The flight', () => this.offer('flight'))]
        .concat(s.ret ? [this.tap('The stay', () => this.offer('hotel')), this.tap('The ride', () => this.offer('ride'))] : [])
        .concat([
          ['The dates, on a calendar', () => this.showCal()],
          ['Who is coming', () => this.ask('who')],
          ['The budget', () => this.ask('budget')],
        ]),
    );
  }
  hold() {
    const s = this.state,
      at = this.now(),
      st = { ...s.st },
      ks = ['hotel', 'ride', 'flight'].filter((k) => s[k] && st[k] && st[k].s === 'sel');
    ks.forEach((k) => {
      st[k] = { s: 'req', at };
    });
    this.setState({ st, held: true, told: false });
    this.say('Asking them now. You’ll see each reply here as it comes in.', [], { plan: true });
    ks.forEach((k, i) => this.later(() => this.reply(k, this.state[k]), 1800 + i * 1100));
  }
  pickText(t, k) {
    const s = this.state,
      L = k === 'flight' ? this.flights() : k === 'hotel' ? this.hotels(s) : this.rides(s);
    if (/your pick|you (choose|pick|decide)|recommend|best (one|fit)?\b|the first|\bfirst one|fits best/.test(t) && !/rated/.test(t))
      return /first/.test(t) ? L[0].id : this.best(k);
    const o = [/\bsecond\b|\b2nd\b/, /\bthird\b|\b3rd\b/, /\bfourth\b|\blast one\b|\b4th\b/].findIndex((r) => r.test(t));
    if (o >= 0 && L[o + 1]) return L[o + 1].id;
    if (/cheapest|lowest/.test(t))
      return L.filter((x) => x.id !== 'r0')
        .slice()
        .sort((a, b) => (k === 'flight' ? a.k - b.k : a.p - b.p))[0].id;
    if (/best rated|highest rat|top rat/.test(t) && k === 'hotel') return 'h4';
    if (k === 'flight') {
      const f =
        L.find((x) => t.includes(x.out) || t.includes(x.no.toLowerCase())) ||
        (/konkan/.test(t) ? L[0] : /aravalli/.test(t) ? L[2] : /afternoon/.test(t) ? L[2] : /evening|night/.test(t) ? L[3] : null);
      return f ? f.id : '';
    }
    if (k === 'hotel') {
      const h = L.find((x) => t.includes(x.n.toLowerCase().split(' ')[0]));
      return h ? h.id : '';
    }
    if (/no (ride|car|cab)|don't need|do not need|skip/.test(t)) return 'r0';
    if (/sedan/.test(t)) return L.find((x) => /sedan/i.test(x.n)).id;
    if (/8|eight|seater|\bcar\b|one car/.test(t)) return 'r1';
    return '';
  }
  /* ---------- pay, or save for later ---------- */
  snap(s) {
    const o = {};
    [
      'from',
      'to',
      'dep',
      'ret',
      'type',
      'adults',
      'kids',
      'needs',
      'whoNeeds',
      'cabin',
      'flight',
      'hotel',
      'ride',
      'st',
      'rise',
      'budget',
      'spot',
      'know',
    ].forEach((k) => {
      o[k] = s[k];
    });
    o.shot = /^assets\//.test(s.shot || '') ? s.shot : '';
    return o;
  }
  methods() {
    return [
      ['upi', 'UPI', 'Approve it in the UPI app on your phone'],
      ['card', 'Credit or debit card', 'A sample card is used here'],
      ['net', 'Net banking', 'Sign in on your bank’s own page'],
      ['emi', 'Monthly payments', 'Split over 3, 6 or 9 months'],
    ];
  }
  mName(m) {
    return { upi: 'UPI', card: 'card', net: 'net banking', emi: 'monthly payments' }[m];
  }
  payAsk() {
    const s = this.state;
    this.say(
      'How would you like to pay ' + this.inr(this.total(s)) + '? That is the full amount, and nothing is added later.',
      this.methods().map((m) => [
        m[1],
        () => {
          this.me(m[1]);
          this.payOpen('chat', m[0]);
        },
      ]),
      { ask: 'pay' },
    );
  }
  payOpen(from, m, w) {
    const s = this.state;
    if (!w && this.gone(s))
      return this.note('The hold has ended', 'warn', {
        b: 'We need to ask for your seats, rooms and car again before you pay.',
        act: 'Ask for them again',
        go: () => this.again(),
      });
    if (!w && !this.allOk(s))
      return this.note('Not everything is confirmed yet', 'warn', { b: 'You can pay once every item has a reply.' });
    this.setState({
      toasts: [],
      pay: { from, m: m || 'upi', s: 'choose', n: 0, w: w || null, amt: w ? w.now : this.total(s) },
      sheetTop: this.topFor(590),
    });
  }
  topFor(h) {
    const H = window.innerHeight;
    return Math.round(H > 1500 ? Math.max(40, (this.py || 0) - 330) : Math.max(24, (H - (h || 860)) / 2)) + 'px';
  }
  payGo() {
    const s = this.state,
      p = s.pay,
      why = s.off ? 'off' : s.payTime ? 'time' : p.m === 'net' && !s.netTried ? 'bank' : '';
    this.setState({ pay: { ...p, s: 'work', n: 0, why: '' }, netTried: s.netTried || p.m === 'net', payTime: false });
    const bad = (w) => {
      const t = this.state;
      if (!t.pay || t.pay.s !== 'work') return;
      this.setState({ pay: { ...t.pay, s: 'fail', why: w } });
      this.note('Payment of ' + this.inr(p.amt) + ' did not go through', 'err', {
        b: 'No money was taken. Your trip is still there.',
        log: true,
        quiet: true,
      });
    };
    if (why === 'off') return this.later(() => bad('off'), 1100);
    if (why === 'time') {
      this.later(() => this.setState((t) => (t.pay ? { pay: { ...t.pay, n: 2 } } : {})), 1700);
      return this.later(() => bad('time'), 4200);
    }
    this.later(() => this.setState((t) => (t.pay && !why ? { pay: { ...t.pay, n: 1 } } : {})), 1300);
    this.later(() => {
      const t = this.state;
      if (!t.pay || t.pay.s !== 'work') return;
      if (t.off) return bad('off');
      if (why) return bad(why);
      this.paid();
    }, 2700);
  }
  paid() {
    const s = this.state,
      p = s.pay,
      base = p.w ? { ...p.w.snap, rise: { amt: (p.w.snap.rise ? p.w.snap.rise.amt : 0) + (p.w.now - p.w.total), ok: true } } : this.snap(s);
    const b = { snap: base, ref: 'MMT' + this.code(base.to) + base.dep.slice(8) + 'K7', amt: p.amt, m: p.m, at: this.now() };
    const wish = s.wish.filter((x) => x.id !== (p.w ? p.w.id : this.tripId(s)));
    this.setState({ ...(p.w ? base : {}), pay: { ...p, s: 'ok' }, booked: b, wish, held: true, told: true });
    this.keep(wish);
    this.note('Your trip to ' + this.city(base.to).n + ' is booked', 'ok', {
      b: this.inr(b.amt) + ' paid by ' + this.mName(b.m) + '. Reference ' + b.ref + '.',
      log: true,
      quiet: true,
      act: 'See my booking',
      go: () => this.setState({ ...b.snap, booked: b, screen: 'done', ai: false }),
    });
    if (p.from === 'chat')
      this.later(
        () =>
          this.say(
            'All done. ' +
              this.inr(b.amt) +
              ' paid by ' +
              this.mName(b.m) +
              ' at ' +
              b.at +
              ', and your trip is booked. Your reference is ' +
              b.ref +
              '. If the flight, hotel or car changes, I’ll tell you here first.',
            [
              ['See my booking', () => this.setState({ screen: 'done' })],
              ['Plan another trip', () => this.fresh()],
            ],
            { book: true },
          ),
        900,
      );
  }
  fresh() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    const s = this.state;
    this.setState({ ...this.base(), ai: true, wish: s.wish, booked: s.booked, inbox: s.inbox, off: s.off });
    this.later(() => this.open(), 80);
  }
  keep(w) {
    if (this.started !== 'home') return;
    try {
      localStorage.setItem('mmt-redesign-wishlist', JSON.stringify(w));
    } catch (e) {
      if (!this.kept) {
        this.kept = true;
        this.later(
          () =>
            this.note('Saved for this visit only', 'warn', {
              b: 'This browser is blocking storage, so the trip goes when you close the page.',
              log: true,
            }),
          900,
        );
      }
    }
  }
  loadWish() {
    try {
      const w = JSON.parse(localStorage.getItem('mmt-redesign-wishlist') || '[]');
      return Array.isArray(w) ? w.filter((x) => x && x.snap && x.snap.to).map((x) => ({ ...x, chk: '', now: x.total })) : [];
    } catch (e) {
      return [];
    }
  }
  tripId(s) {
    return [s.from, s.to, s.dep, s.ret, s.flight, s.hotel, s.ride].join('-');
  }
  isBooked(s) {
    return !!s.booked && !!s.flight && this.tripId(s.booked.snap) === this.tripId(s);
  }
  save(ev) {
    const s = this.state,
      t = this.total(s),
      id = this.tripId(s),
      w = { id, snap: this.snap(s), total: t, now: t, at: this.now(), chk: '' };
    const wish = [w].concat(s.wish.filter((x) => x.id !== id));
    this.keep(wish);
    const src = ev && ev.currentTarget ? ev.currentTarget.getBoundingClientRect() : null,
      to = this.heart();
    const done = () => {
      this.setState({ wish, fly: null });
      this.note('Saved to your wishlist', 'wish', {
        b: 'The price may change until you pay.',
        log: true,
        act: s.screen === 'wish' ? '' : 'Open wishlist',
        go: () => this.setState({ screen: 'wish', pop: '', inboxOn: false }),
      });
    };
    if (src && to && !this.still()) {
      const r = this.root.getBoundingClientRect();
      this.setState({
        fly: {
          x: src.left + src.width / 2 - 28 - r.left,
          y: src.top - 20 - r.top,
          dx: to.left + to.width / 2 - src.left - src.width / 2,
          dy: to.top + to.height / 2 - src.top - 8,
        },
      });
      this.later(done, 680);
    } else done();
    if (s.ai) {
      this.setState({ busy: 'typing' });
      this.later(
        () =>
          this.say(
            'Saved to your wishlist, with every detail as it is now.\n\nThe suppliers only hold this for a short while, so the price may change until you pay. I’ll check it again before you do.',
            [
              ['Open my wishlist', () => this.setState({ screen: 'wish' })],
              this.tap('Pay now instead', () => this.payAsk()),
              ['Plan another trip', () => this.fresh()],
            ],
          ),
        1100,
      );
    }
  }
  heart() {
    const ok = (e) => {
      if (!e) return null;
      const r = e.getBoundingClientRect();
      return r.width && r.bottom > 0 ? r : null;
    };
    return ok(this.h1) || ok(this.h2) || ok(this.h3);
  }
  note(t, kind, o) {
    o = o || {};
    const id = (this.nid = (this.nid || 0) + 1),
      x = { id, t, b: o.b || '', kind: kind || 'info', act: o.act || '', go: o.go || null, at: this.now(), seen: false };
    this.setState((s) => ({
      ...(o.quiet ? {} : { toasts: [x].concat(s.toasts.filter((q) => q.t !== t)).slice(0, 3) }),
      ...(o.log ? { inbox: [x].concat(s.inbox).slice(0, 30) } : {}),
    }));
    if (!o.quiet) this.later(() => this.drop(id), kind === 'err' ? 9000 : o.act ? 7000 : o.b ? 5600 : 4200);
  }
  drop(id) {
    if (!this.state.toasts.some((x) => x.id === id)) return;
    this.setState((s) => ({ toasts: s.toasts.map((x) => (x.id === id ? { ...x, out: true } : x)) }));
    this.later(() => this.setState((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })), this.still() ? 0 : 210);
  }
  look2(k) {
    const D = 'M7 6.200v4.600M7 3.200v.1';
    return {
      ok: { icon: 'M2 7.500 5.500 11 12 3.500', col: '#0B5B3B', bg: '#DDF3E8' },
      warn: { icon: 'M7 2.500v5.500M7 11.300v.1', col: '#7A4200', bg: '#FFEBC4' },
      err: { icon: 'M3.500 3.500l7 7M10.500 3.500l-7 7', col: '#A3211A', bg: '#FDDDD7' },
      info: { icon: D, col: '#0050BA', bg: '#E3F0FF' },
      wish: { icon: '', heart: true, col: '', bg: '#FDEAE6' },
    }[k];
  }
  /* ---------- when something goes wrong ---------- */
  setOff(v) {
    if (v === this.state.off) return;
    if (v) {
      this.setState({ off: true, offBusy: false, busy: '', skel: false });
      return this.note('You went offline', 'warn', { b: 'Nothing was charged or changed.', log: true, quiet: true });
    }
    const s = this.state,
      F = s.msgs.filter((m) => m.fail),
      W = ['hotel', 'ride', 'flight'].filter((k) => s[k] && s.st[k] && s.st[k].s === 'req');
    this.demoOff = false;
    this.setState({ off: false, offBusy: false });
    this.note('You’re back online', 'ok', {
      b: F.length ? 'Sending your message to Myra now.' : W.length ? 'Checking for replies.' : 'Everything is as you left it.',
    });
    W.forEach((k, i) => this.later(() => this.reply(k, this.state[k]), 1200 + i * 800));
    if (F.length) this.later(() => this.resend(), 300);
  }
  offTry() {
    this.setState({ offBusy: true });
    this.later(() => {
      let on = true;
      try {
        on = navigator.onLine !== false;
      } catch (e) {}
      if (this.demoOff || on) return this.setOff(false);
      this.setState((s) => ({ offBusy: false, nud: s.nud + 1 }));
    }, 900);
  }
  cut(what) {
    if (!this.state.off) return false;
    this.setState((s) => ({ nud: s.nud + 1 }));
    this.note('You’re offline', 'err', { b: what || 'Try again when your connection is back.' });
    return true;
  }
  resend() {
    const s = this.state,
      F = s.msgs.filter((m) => m.fail);
    if (!F.length) return;
    if (this.cut('Your message is kept here and goes out when you’re back.')) return;
    const ph = F.map((m) => m.ph)
        .filter(Boolean)
        .pop(),
      text = F.map((m) => m.text)
        .filter(Boolean)
        .join('. ');
    this.setState({ msgs: s.msgs.map((m) => (m.fail ? { ...m, fail: false } : m)), busy: ph ? 'Looking at your photo' : 'typing' });
    if (ph) return this.look(ph, text);
    this.later(() => {
      if (this.state.busy) this.hear(text);
    }, 700);
  }
  gone(s) {
    return !this.isBooked(s) && ['flight', 'hotel', 'ride'].some((k) => s[k] && s.st[k] && s.st[k].s === 'gone');
  }
  startHold() {
    const n = (this.hk = (this.hk || 0) + 1),
      on = () => n === this.hk && !this.isBooked(this.state) && this.allOk(this.state);
    this.later(() => {
      if (on()) this.note('Your hold ends in 5 minutes', 'warn', { b: 'Pay now, or save the trip to your wishlist.', log: true });
    }, 25 * 6e4);
    this.later(() => {
      if (on()) this.expire();
    }, 30 * 6e4);
  }
  expire() {
    const s = this.state;
    if (s.pay && s.pay.s === 'work') return this.later(() => this.expire(), 4000);
    if (this.isBooked(s)) return;
    const st = { ...s.st };
    let n = 0;
    ['flight', 'hotel', 'ride'].forEach((k) => {
      if (s[k] && st[k] && st[k].s === 'ok' && s[k] !== 'r0') {
        st[k] = { ...st[k], s: 'gone', at: this.now() };
        n++;
      }
    });
    if (!n) return;
    const open = s.pay && !s.pay.w && s.pay.s !== 'ok';
    this.setState({ st, toasts: [], told: false, ...(open ? { pay: { ...s.pay, s: 'fail', why: 'hold' } } : {}) });
    this.note('The hold on your trip has ended', 'warn', {
      b: 'Nothing was charged. Your choices are saved.',
      log: true,
      quiet: open || s.ai,
      act: 'Ask for them again',
      go: () => this.again(),
    });
    if (s.ai && !s.human)
      this.say(
        'The hold on your seats' +
          (s.hotel ? ', rooms' : '') +
          (s.ride && s.ride !== 'r0' ? ' and car' : '') +
          ' has ended. Nothing was charged, and your choices are saved.\n\nShall I ask for them again?',
        [this.tap('Ask for them again', () => this.again()), this.tap('Change something', () => this.changeWhat())],
        { yes: () => this.again(), no: () => this.changeWhat() },
      );
  }
  again() {
    if (this.cut('We can ask again when your connection is back.')) return;
    const s = this.state,
      at = this.now(),
      st = { ...s.st },
      ks = ['hotel', 'ride', 'flight'].filter((k) => s[k] && st[k] && st[k].s === 'gone');
    if (!ks.length) return;
    ks.forEach((k) => {
      st[k] = { s: 'req', at };
    });
    this.setState({ st, told: false, pay: null });
    if (s.ai) this.say('Asking them again now. I’ll tell you if any price has changed.', [], { plan: true });
    else this.note('Asking everyone again', 'info', { b: 'You’ll see each reply here.' });
    ks.forEach((k, i) => this.later(() => this.reply(k, this.state[k]), 1800 + i * 900));
  }
  sellOut(id) {
    const s = this.state,
      f = this.flights().find((x) => x.id === (id || s.flight));
    this.setState({ sold: f.id, toasts: [] });
    const g = { ...s, sold: f.id },
      a = this.answer('flight', f.id, g);
    this.setState({
      st: { ...s.st, flight: a },
      rise: null,
      told: false,
      log: s.log.concat([
        { t: f.air + ' sold out', d: this.total({ ...g, rise: null, st: { ...s.st, flight: a } }) - this.total(s), prev: null },
      ]),
    });
    this.soldSay(a);
  }
  soldSay(a) {
    const s = this.state,
      n = s.sold === 'f3' ? 'f2' : 'f3',
      f = this.flights().find((x) => x.id === n),
      go = () => this.pick('flight', n, true);
    this.note(a.by + ' has sold out', 'err', {
      b: 'The last seats went before yours were held. Nothing was charged.',
      log: true,
      quiet: s.ai,
      act: 'See other flights',
      go: () => this.setState({ screen: 'build', step: 'flights', ai: false }),
    });
    if (s.ai)
      this.later(
        () =>
          this.say(
            'Bad news from ' +
              a.by +
              '. The last seats went while I was asking, so nothing was booked.\n\n' +
              f.air +
              ' at ' +
              f.out +
              ' is the closest match, at ' +
              this.inr(this.fp(s, f)) +
              ' for ' +
              this.forAll(s) +
              '. Shall I ask them?',
            [this.tap('Ask ' + f.air, go), this.tap('Show other flights', () => this.offer('flight'))],
            { yes: go, no: () => this.offer('flight') },
          ),
        60,
      );
  }
  sample(fn) {
    const s = this.state;
    if (this.allOk(s) && !this.isBooked(s)) return fn();
    const t = {
      ...this.base(),
      wish: s.wish,
      booked: s.booked,
      inbox: s.inbox,
      type: 'round',
      to: 'GOI',
      dep: '2027-01-20',
      ret: '2027-01-24',
      adults: 5,
      kids: [4],
      needs: { stairs: true },
      know: { from: true, to: true, dates: true, who: true, ages: true, budget: true, needs: true },
      budget: 120000,
      whoNeeds: 'your father',
      flight: 'f2',
      hotel: 'h1',
      ride: 'r1',
      held: true,
      told: true,
      screen: 'build',
      step: 'review',
      rise: { amt: 1180, ok: true },
    };
    ['flight', 'hotel', 'ride'].forEach((k) => {
      t.st = { ...t.st, [k]: this.answer(k, t[k], t) };
    });
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.setState(t);
    this.later(() => {
      if (this.root) this.root.scrollIntoView({ block: 'start' });
      this.note('Opened a sample Goa trip to show this', 'info');
    }, 60);
    this.later(fn, 1500);
  }
  inboxFlip() {
    const on = !this.state.inboxOn;
    if (on) {
      this.bf = document.activeElement;
      return this.setState({ inboxOn: true, pop: '', toasts: [] });
    }
    this.setState((s) => ({ inboxOn: false, inbox: s.inbox.map((x) => ({ ...x, seen: true })) }));
    if (this.bf && this.bf.focus)
      try {
        this.bf.focus({ preventScroll: true });
      } catch (e) {}
  }
  tests() {
    const s = this.state,
      c = (fn) => () => {
        this.setState({ inboxOn: false });
        this.later(fn, 260);
      };
    return [
      [
        'Lose the connection',
        c(() => {
          this.demoOff = true;
          this.setOff(true);
        }),
      ],
      ['Sell out the flight', c(() => this.sample(() => this.sellOut()))],
      ['End the hold', c(() => this.sample(() => this.expire()))],
      [
        'Time out a payment',
        c(() =>
          this.sample(() => {
            this.setState({ payTime: true });
            this.payOpen(this.state.ai ? 'chat' : 'review', 'card');
          }),
        ),
      ],
      [
        'Stop Myra’s search',
        c(() => {
          this.setState({ failNext: true, ai: true, screen: 'home' });
          if (!s.ai) this.later(() => this.open(), 300);
          this.note('Send Myra any message', 'info', { b: 'Her next search will stop halfway.' });
        }),
      ],
    ].map((x) => ({ t: x[0], go: x[1] }));
  }
  recheck(id) {
    const up = (o) =>
      this.setState((s) => {
        const wish = s.wish.map((x) => (x.id === id ? { ...x, ...(typeof o === 'function' ? o(x) : o) } : x));
        this.keep(wish);
        return { wish };
      });
    up({ chk: 'busy' });
    if (this.state.off)
      return this.later(() => {
        up({ chk: 'err' });
      }, 900);
    this.later(
      () =>
        up((x) => {
          const n = this.ppl(x.snap),
            v = [320, 0, -180][Math.round(x.total / 10) % 3];
          return { chk: 'done', now: x.total + v * n, when: this.now() };
        }),
      1500,
    );
    this.later(() => {
      const x = this.state.wish.find((q) => q.id === id);
      if (!x || x.chk !== 'done') return;
      const d = x.now - x.total,
        c = this.city(x.snap.to).n;
      if (d)
        this.note(c + ' is ' + this.inr(Math.abs(d)) + (d > 0 ? ' more' : ' less') + ' than when you saved it', d > 0 ? 'warn' : 'ok', {
          b: 'The price is now ' + this.inr(x.now) + ' for ' + this.forAll(x.snap) + '.',
          log: true,
        });
    }, 1600);
  }
  unsave(id) {
    const s = this.state,
      old = s.wish,
      wish = old.filter((x) => x.id !== id);
    this.keep(wish);
    this.setState({ wish, gone: old });
    this.later(() => this.setState((t) => (t.gone === old ? { gone: null } : {})), 6000);
  }
  reopen(w) {
    this.setState({ ...w.snap, screen: 'build', step: 'review', ai: false, held: true, told: true, msgs: [] });
  }
  /* ---------- lifecycle ---------- */
  componentDidMount() {
    this.onSize = () => Object.keys(this.rowEl || {}).forEach((k) => this.rowSee(k));
    window.addEventListener('resize', this.onSize);
    this.boot(this.props.start || 'home');
    this.onOff = () => {
      if (this.started === 'home') this.setOff(true);
    };
    this.onOn = () => {
      if (this.started === 'home' && !this.demoOff) this.setOff(false);
    };
    window.addEventListener('offline', this.onOff);
    window.addEventListener('online', this.onOn);
  }
  componentWillUnmount() {
    window.removeEventListener('resize', this.onSize);
    window.removeEventListener('offline', this.onOff);
    window.removeEventListener('online', this.onOn);
    this.timers.forEach(clearTimeout);
    clearInterval(this.tk);
    clearInterval(this.tt);
    if (this.io) this.io.disconnect();
  }
  /* sideways rows: where we are, and one card back or forward */
  rowRef(k) {
    const m = (this._rr = this._rr || {}),
      els = (this.rowEl = this.rowEl || {});
    return (m[k] =
      m[k] ||
      ((el) => {
        if (!el) {
          delete els[k];
          return;
        }
        if (els[k] === el) return;
        els[k] = el;
        el.addEventListener('scroll', () => this.rowSee(k), { passive: true });
        setTimeout(() => this.rowSee(k), 0);
      }));
  }
  rowSee(k) {
    const r = (this.rowEl || {})[k];
    if (!r || !r.children.length) return;
    const C = [...r.children],
      x = r.scrollLeft,
      w = r.clientWidth,
      L = C[0].offsetLeft,
      seen = C.map((c, i) => [i + 1, c.offsetLeft - x, c.offsetLeft - x + c.offsetWidth]).filter(
        (c) => c[1] > -6 + r.offsetLeft && c[2] < w + 6 + r.offsetLeft,
      ),
      max = r.scrollWidth - w;
    const a = seen.length ? seen[0][0] : Math.min(C.length, 1 + C.filter((c) => c.offsetLeft - L < x - 6).length),
      b = seen.length ? seen[seen.length - 1][0] : a,
      v = { a, b, n: C.length, l: x > 6, r: x < max - 6 },
      o = this.state.rowAt[k];
    if (o && o.a === v.a && o.b === v.b && o.n === v.n && o.l === v.l && o.r === v.r) return;
    this.setState((s) => ({ rowAt: { ...s.rowAt, [k]: v } }));
  }
  rowGo(k, d) {
    const r = (this.rowEl || {})[k];
    if (!r) return;
    const C = [...r.children],
      L = C[0].offsetLeft,
      max = r.scrollWidth - r.clientWidth,
      T = (this._rt = this._rt || {}),
      t = T[k] && Date.now() - T[k].at < 500 ? T[k].x : r.scrollLeft,
      P = C.map((c) => Math.min(max, c.offsetLeft - L)),
      to = d > 0 ? P.find((p) => p > t + 6) : P.filter((p) => p < t - 6).pop();
    if (to === undefined) return;
    T[k] = { x: to, at: Date.now() };
    r.scrollTo({ left: to, behavior: this.still() ? 'auto' : 'smooth' });
  }
  rowNav(k, what) {
    const v = this.state.rowAt[k] || { a: 1, b: 1, n: 0, l: false, r: false };
    return {
      ref: this.rowRef(k),
      on: v.l || v.r,
      t: (v.a === v.b ? v.a : v.a + ' to ' + v.b) + ' of ' + v.n,
      ba: 'Previous ' + what,
      na: 'Next ' + what,
      bx: !v.l,
      nx: !v.r,
      bc: v.l ? '' : 'no',
      nc: v.r ? '' : 'no',
      b: () => this.rowGo(k, -1),
      n: () => this.rowGo(k, 1),
    };
  }
  tick() {
    const s = this.state,
      t = this.total(s);
    if (this.ld === undefined || this.still() || s.typed === undefined) {
      this.ld = t;
      return;
    }
    if (t === this.ld) return;
    const a = this.shown === undefined ? this.ld : this.shown;
    this.ld = t;
    clearInterval(this.tt);
    let i = 0;
    this.tt = setInterval(() => {
      i++;
      const z = 1 - Math.pow(1 - i / 11, 3),
        v = Math.round(a + (t - a) * z);
      this.shown = v;
      if (i >= 11) {
        clearInterval(this.tt);
        this.shown = undefined;
        this.setState({ tv: null });
      } else this.setState({ tv: v });
    }, 34);
  }
  morph() {
    const s = this.state;
    if (this.wasAi === undefined) this.wasAi = s.ai;
    if (this.wasAi === s.ai) {
      if (this.sect) this.sh = this.sect.offsetHeight;
      return;
    }
    this.wasAi = s.ai;
    const e = this.sect,
      a = this.sh;
    if (!e || !a || this.still() || !e.animate) return;
    const b = e.offsetHeight;
    this.sh = b;
    e.animate(
      [
        { height: a + 'px', overflow: 'clip' },
        { height: b + 'px', overflow: 'clip' },
      ],
      { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' },
    );
  }
  componentDidUpdate() {
    this.tick();
    this.morph();
    const rk = this.state.ofr + this.state.sold + this.state.screen + this.state.ai;
    if (rk !== this.rk) {
      this.rk = rk;
      setTimeout(() => Object.keys(this.rowEl || {}).forEach((k) => this.rowSee(k)), 30);
    }
    const key = this.state.msgs.length + this.state.busy + this.state.typed;
    if (this.chat && key !== this.key) {
      this.key = key;
      const m = this.state.msgs,
        e = this.state.typed < 0 && !this.state.busy && m.length ? this.chat.children[m.length - 1] : null;
      this.chat.scrollTop =
        e && e.offsetHeight > this.chat.clientHeight - 30 ? e.offsetTop - this.chat.offsetTop - 14 : this.chat.scrollHeight;
    }
    if ((this.props.start || 'home') !== this.started) this.boot(this.props.start || 'home');
  }
  boot(v) {
    this.started = v;
    clearInterval(this.tk);
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.ld = undefined;
    if (v === 'home') return this.setState({ ...this.base(), wish: this.loadWish() });
    const s = {
      ...this.base(),
      type: 'round',
      to: 'GOI',
      dep: '2027-01-20',
      ret: '2027-01-24',
      adults: 5,
      kids: [4],
      needs: { stairs: true },
      know: { from: true, to: true, dates: true, who: true, ages: true, budget: true, needs: true },
      budget: 120000,
      whoNeeds: 'your father',
    };
    const fill = (o) => {
      Object.assign(s, o);
      ['flight', 'hotel', 'ride'].forEach((k) => {
        if (s[k]) s.st = { ...s.st, [k]: this.answer(k, s[k], s) };
      });
      if (s.flight === 'f2') s.rise = { amt: 1180, ok: true };
    };
    if (v === 'myra') {
      s.ai = true;
      s.know = {};
      Object.assign(s, { type: 'one', to: 'BOM', dep: '2026-12-25', ret: '', adults: 1, kids: [], needs: {}, whoNeeds: '', budget: 0 });
      this.setState(s);
      return this.later(() => this.open(), 60);
    }
    if (v === 'flights') s.screen = 'build';
    if (v === 'stay') {
      s.screen = 'build';
      s.step = 'stay';
      fill({ flight: 'f2', hotel: 'h1' });
      s.st.hotel = { s: 'req', at: this.now() };
      s.log = [
        { t: 'Added Konkan Air KA 218', d: 62400, prev: null },
        { t: 'Accepted new fare', d: 1180, prev: null },
        { t: 'Added Palm Court House', d: 36800, prev: { flight: 'f2', hotel: '', ride: '', st: { flight: s.st.flight }, rise: s.rise } },
      ];
    }
    if (v === 'refused') {
      s.screen = 'build';
      s.step = 'stay';
      fill({ flight: 'f2', hotel: 'h3' });
    }
    if (v === 'review' || v === 'approved') {
      fill({ flight: 'f2', hotel: 'h1', ride: 'r1' });
      s.screen = v === 'review' ? 'build' : 'done';
      s.step = 'review';
      s.held = true;
      if (v === 'approved') s.booked = { snap: this.snap(s), ref: 'MMTGOI20K7', amt: this.total(s), m: 'upi', at: this.now() };
    }
    const Me = (text, img) => ({ who: 'me', text, img: img || '', chips: [] }),
      My = (text, chips, x) => ({ who: 'bot', text, chips: (chips || []).map((c) => ({ label: c[0], go: c[1] })), ...(x || {}) }),
      pic = (k) => 'assets/' + this.samples().find((z) => z.key === k).id;
    if (v === 'plan') {
      s.ai = true;
      fill({ flight: 'f2', hotel: 'h1', ride: 'r1' });
      s.st.ride = { s: 'req', at: this.now() };
      s.msgs = [
        Me('5 adults and my 4-year-old, 20 to 24 January. My father can’t climb stairs.'),
        My(
          this.reasons(s).join(' ') + ' I’ve asked all three to hold this, and I’ll tell you when they reply.',
          [this.tap('Make it cheaper', () => this.cheaper()), this.tap('Show other stays', () => this.offer('hotel'))],
          { plan: true },
        ),
      ];
    }
    if (['stays', 'profile', 'summary', 'pay', 'payfail', 'paid', 'wish'].includes(v)) {
      s.ai = v !== 'wish';
      const full = { flight: 'f2', hotel: 'h1', ride: 'r1' };
      if (v === 'stays' || v === 'profile') {
        s.flight = 'f2';
        s.st = { flight: { s: 'sel', at: this.now() } };
        s.stage = 'hotel';
        s.msgs = [
          Me('I’ll take Konkan Air KA 218'),
          My(
            'Konkan Air KA 218 it is. Here are 4 places to stay in Goa. I’d go with Palm Court House, because it has ground-floor rooms for your father. Open any of them for photos, ratings and rooms.',
            [this.tap('Go with your pick', () => this.take('hotel', 'h1'))],
            { opts: 'hotel' },
          ),
        ];
        if (v === 'profile') s.hot = 'h1';
      } else {
        fill(full);
        s.held = true;
        s.told = true;
        s.msgs = [
          My(
            'Everyone has confirmed, so here is your full booking. Would you like to pay and finish now, or save it to your wishlist for later?',
            [this.tap('Change something', () => this.changeWhat())],
            { sum: true },
          ),
        ];
      }
      if (v === 'pay') s.pay = { from: 'chat', m: 'upi', s: 'choose', n: 0, w: null, amt: this.total(s) };
      if (v === 'payfail') {
        s.pay = { from: 'chat', m: 'net', s: 'fail', n: 0, w: null, amt: this.total(s) };
        s.netTried = true;
      }
      if (v === 'paid') {
        s.booked = { snap: this.snap(s), ref: 'MMTGOI20K7', amt: this.total(s), m: 'upi', at: this.now() };
        s.pay = { from: 'chat', m: 'upi', s: 'ok', n: 0, w: null, amt: this.total(s) };
      }
      if (v === 'wish') {
        const t = this.total(s),
          a = {
            ...s,
            to: 'JAI',
            dep: '2027-02-12',
            ret: '2027-02-15',
            adults: 2,
            kids: [],
            needs: {},
            ride: 'r1',
            hotel: 'h2',
            spot: 'Hawa Mahal',
          };
        a.st = {};
        ['flight', 'hotel', 'ride'].forEach((k) => {
          a.st[k] = this.answer(k, a[k], a);
        });
        a.rise = null;
        const ta = this.total(a);
        s.wish = [
          { id: 'a', snap: this.snap(s), total: t, now: t + 1920, at: '10:25 am', chk: 'done', when: this.now() },
          { id: 'b', snap: this.snap(a), total: ta, now: ta, at: '9:40 am', chk: '' },
        ];
        s.screen = 'wish';
      }
    }
    const N2 = (kind, t, b, at, act, seen) => ({
      id: (this.nid = (this.nid || 0) + 1),
      kind,
      t,
      b,
      at,
      act: act || '',
      go: null,
      seen: !!seen,
    });
    if (v === 'formerr') {
      this.setState({
        ...this.base(),
        type: 'round',
        to: 'GOI',
        err: 'Add your return date',
        formErr: 'Add your return date to see flights and stays.',
      });
      return;
    }
    if (v === 'whoerr') {
      this.setState({
        ...this.base(),
        type: 'round',
        to: 'GOI',
        dep: '2027-01-20',
        ret: '2027-01-24',
        adults: 1,
        kids: [0, 1],
        pop: 'who',
      });
      return;
    }
    if (v === 'offline') {
      s.ai = true;
      s.off = true;
      this.demoOff = true;
      s.msgs = [
        My('Goa it is, 20 to 24 January for all 6. What budget should I stay within, for the whole trip?'),
        { who: 'me', text: 'Around 1.2 lakh, and my father can’t climb stairs', img: '', fail: true, chips: [] },
      ];
    }
    if (v === 'soldout') {
      s.ai = true;
      s.held = true;
      fill({ flight: 'f2', hotel: 'h1', ride: 'r1' });
      s.sold = 'f2';
      s.rise = null;
      s.st.flight = this.answer('flight', 'f2', s);
      const f = this.flights().find((x) => x.id === 'f3'),
        go = () => this.pick('flight', 'f3', true);
      s.yes = go;
      s.msgs = [
        My('Asking them now. You’ll see each reply here as it comes in.', [], { plan: true }),
        My(
          'Bad news from Konkan Air. The last seats went while I was asking, so nothing was booked.\n\nAravalli Air at 14:45 is the closest match, at ' +
            this.inr(this.fp(s, f)) +
            ' for ' +
            this.forAll(s) +
            '. Shall I ask them?',
          [this.tap('Ask Aravalli Air', go), this.tap('Show other flights', () => this.offer('flight'))],
        ),
      ];
    }
    if (v === 'timeout') {
      s.ai = true;
      fill({ flight: 'f2', hotel: 'h1', ride: 'r1' });
      s.held = true;
      s.told = true;
      s.msgs = [
        My(
          'Everyone has confirmed, so here is your full booking. Would you like to pay and finish now, or save it to your wishlist for later?',
          [],
          { sum: true },
        ),
      ];
      s.pay = { from: 'chat', m: 'card', s: 'fail', why: 'time', n: 0, w: null, amt: this.total(s) };
    }
    if (v === 'holdend') {
      fill({ flight: 'f2', hotel: 'h1', ride: 'r1' });
      s.held = true;
      s.screen = 'build';
      s.step = 'review';
      ['flight', 'hotel', 'ride'].forEach((k) => {
        s.st[k] = { ...s.st[k], s: 'gone' };
      });
    }
    if (v === 'dates') {
      Object.assign(s, {
        ai: true,
        to: 'KUL',
        type: 'one',
        ret: '',
        adults: 4,
        kids: [],
        needs: {},
        whoNeeds: '',
        budget: 0,
        know: { from: true, to: true, who: true, ages: true },
        cA: '2027-03-12',
        cB: '2027-03-18',
        calM: 3,
        ask: 'dates',
      });
      s.msgs = [
        Me('Malaysia with my wife and parents'),
        My(
          'Malaysia it is. I’ll plan around Kuala Lumpur, and Langkawi or Penang are easy to switch to. When would you like to go? Rough dates are fine.',
        ),
        Me('Let me pick the dates'),
        My('Here you go. Tap the day you leave, then the day you come back.', [], { cal: true }),
      ];
    }
    if (v === 'abroad') {
      const src = 'assets/batu-caves-sample.png';
      Object.assign(s, {
        ai: true,
        type: 'one',
        to: 'BOM',
        dep: '2026-12-25',
        ret: '',
        adults: 1,
        kids: [],
        needs: {},
        whoNeeds: '',
        budget: 0,
        know: {},
      });
      s.msgs = [Me('Where is this? I want to go.', src)];
      this.setState(s);
      return this.found(
        {
          lv: 'likely',
          ai: true,
          c: 'KUL',
          spot: 'Batu Caves',
          list: [
            { n: 'Batu Caves', c: 'KUL', s: 0.283 },
            { n: 'Zhangjiajie', c: 'PEK', s: 0.277 },
            { n: "Tiger's Nest", c: 'PBH', s: 0.273 },
          ],
          why: ['Closest match among 257 well-known places', "Next closest: Zhangjiajie and Tiger's Nest"],
        },
        { src },
      );
    }
    if (v === 'inbox' || v === 'inbox0') {
      fill({ flight: 'f2', hotel: 'h1', ride: 'r1' });
      s.held = true;
      s.screen = 'build';
      s.step = 'review';
      s.inboxOn = true;
      if (v === 'inbox')
        s.inbox = [
          N2('warn', 'Your hold ends in 5 minutes', 'Pay now, or save the trip to your wishlist.', '10:50 am'),
          N2('ok', 'Goa Ride Partner confirmed', 'Seats 6 passengers with bags. Driver seat not counted.', '10:26 am'),
          N2('ok', 'Palm Court House confirmed', '2 rooms on the ground floor held.', '10:26 am', '', true),
          N2(
            'warn',
            'The fare rose by ₹1,180',
            'Konkan Air has the seats at a new price. Keep it or pick another flight.',
            '10:25 am',
            'Review the plan',
            true,
          ),
        ];
    }
    if (v === 'failed') {
      s.ai = true;
      const go = () => this.next();
      s.yes = go;
      s.msgs = [
        Me('Find a stay in Goa without stairs, 20 to 24 January'),
        My('My search for stays stopped before it finished. Your trip is saved and nothing was booked. Shall I try again?', [
          this.tap('Try again', go),
          ['Talk to a person', () => this.person()],
        ]),
      ];
    }
    if (v === 'talk' || v === 'photo' || v === 'unsure') {
      s.ai = true;
      Object.assign(s, {
        type: 'one',
        to: 'BOM',
        dep: '2026-12-25',
        ret: '',
        adults: 1,
        kids: [],
        needs: {},
        whoNeeds: '',
        budget: 0,
        know: {},
      });
    }
    if (v === 'photo') Object.assign(s, { adults: 3, know: { who: true } });
    if (v === 'talk') {
      Object.assign(s, {
        to: 'GOI',
        adults: 4,
        kids: [4],
        type: 'round',
        dep: '2027-01-24',
        ret: '2027-01-28',
        know: { to: true, who: true, ages: true, dates: true, budget: true },
        budget: 100000,
        ask: 'needs',
      });
      s.msgs = [
        Me('Thinking of Goa in January with my wife, my parents and our 4-year-old'),
        My(
          'Goa it is. I’ll look at flights from New Delhi unless you tell me another city. Five of you, with a 4-year-old, so I’ll keep to daytime flights.\n\nEarly, middle or late January?',
        ),
        Me('Late. Will it be too hot?'),
        My(
          'I’ve pencilled in 24 Jan to 28 Jan, 4 nights. December to February is dry and warm, around 32 °C by day. June to September is the monsoon.\n\nWhat budget should I stay within, for the whole trip? For all 5, trips like this run from about ₹77,120 to ₹1,21,760, taxes included.',
        ),
        Me('Around 1 lakh'),
        My(
          'I’ll keep the whole trip under ₹1,00,000.\n\nIs there anything I should plan around for anyone, like stairs, a wheelchair or food?',
          ['My father can’t climb stairs', 'Vegetarian meals', 'No, nothing special'].map((t) => [t, () => this.send(t)]),
        ),
      ];
    }
    if (v === 'photo') {
      s.msgs = [Me('Saw this online. I want to take my parents here.', pic('hawa'))];
      this.setState(s);
      return this.found(this.identify({ key: 'hawa', src: pic('hawa') }, ''), { src: pic('hawa') });
    }
    if (v === 'unsure') {
      s.msgs = [Me('Where is this? I’d love to go.', pic('peak'))];
      this.setState(s);
      return this.found(this.identify({ key: 'peak' }, ''), { src: pic('peak') });
    }
    this.setState(s);
  }
  /* ---------- view: options, sheets, wishlist and home page ---------- */
  optCards(kind) {
    const s = this.state,
      n = this.ppl(s),
      nt = this.nights(s),
      lvl = s.needs.stairs || s.needs.chair,
      G = this.get(s),
      T = 'M2 7.500 5.500 11 12 3.500',
      E = 'M7 2.500v5.500M7 11.300v.1',
      ok = '#1C5E43',
      wn = '#8A4B00',
      b = this.best(kind);
    const blank = { pic: '', fit: '', tile: '', tileBg: '', icon: '', rate: '', rateNote: '', fly: null, more: null, moreAria: '' };
    const L =
      kind === 'flight'
        ? this.flights().map((f) => {
            const A = this.air(f),
              q = [];
            if (f.id === 'f1')
              q.push(
                [E, wn, 'Leave home around 02:00'],
                s.ret && this.landing(f) === 'early' ? [E, wn, 'Lands before rooms open at 14:00'] : [T, ok, 'Lowest fare'],
              );
            else if (this.landing(f) === 'late' || (f.an && this.landing(f) === 'early'))
              q.push([E, wn, 'Lands at ' + f.land + (s.kids.length ? ', hard on ' + this.kidName(s) : '')]);
            else
              q.push(
                [
                  T,
                  ok,
                  this.landing(f) === 'near'
                    ? s.ret
                      ? 'Lands close to check-in'
                      : 'Easy departure time'
                    : s.ret
                      ? 'Room ready when you land'
                      : 'Unhurried morning',
                ],
                [T, ok, n > 1 ? 'Seats together for ' + this.forAll(s) : '15 kg bag included'],
              );
            return {
              id: f.id,
              w: '292px',
              tile: A.i,
              tileBg: A.c,
              name: f.air,
              sub: f.no + (f.id === b ? '. My pick' : ''),
              rate: A.r,
              rateNote: A.t + ' on time',
              fly: [{ a: f.out, b: f.arr, s: this.short(s.dep) + ', ' + f.dur + this.day(f.an) }].concat(
                s.ret ? [{ a: f.back, b: f.home, s: this.short(s.ret) + ', ' + f.dur + this.day(f.hn) }] : [],
              ),
              notes: q,
              p: this.fp(s, f) + (s.flight === f.id && s.rise ? s.rise.amt : 0),
              per: (s.ret ? 'return ' : '') + 'for ' + this.forAll(s) + ', taxes included',
            };
          })
        : kind === 'hotel'
          ? this.hotels(s).map((h) => {
              const P = this.prof(h.id),
                a = s.hotel === h.id && s.st.hotel;
              return {
                id: h.id,
                w: '272px',
                pic: this.ph(P.pics[0]),
                fit: h.id === b ? 'My pick' : '',
                name: h.n,
                sub: h.a + ', ' + h.d,
                rate: h.r,
                rateNote: P.rc + ' ratings',
                notes: [
                  a && a.s === 'no'
                    ? [E, '#B3261E', a.note]
                    : h.w
                      ? [E, wn, 'No lift listed']
                      : [T, ok, h.id === 'h1' ? 'Ground-floor rooms' : 'Lift to your floor'],
                  [T, ok, this.rooms(s) + (this.rooms(s) === 1 ? ' room' : ' rooms') + ', breakfast included'],
                ],
                p: this.hp(s, h),
                per: nt + (nt === 1 ? ' night' : ' nights') + ' for ' + this.forAll(s),
                more: () => this.setState({ hot: h.id, hpic: 0, sheetTop: this.topFor() }),
                moreAria: 'Details of ' + h.n,
              };
            })
          : this.rides(s).map((r) => {
              const big = r.id === 'r1' && n > 3;
              return {
                id: r.id,
                w: '256px',
                pic: big ? this.ph('suv') : '',
                fit: big ? 'My pick' : '',
                icon: big ? '' : this.img(r.p ? 'bc' : 'nc'),
                name: r.n,
                sub: r.d,
                rate: r.p ? (r.id === 'r1' ? '4.5' : '4.1') : '',
                rateNote: 'operator rating',
                notes: [[r.id === 'r1' ? T : E, r.id === 'r1' ? ok : wn, r.note.replace(' Driver seat not counted.', '')]],
                p: r.p,
                per: r.p ? 'both ways, tolls included' : 'nothing to pay',
              };
            });
    return L.map((x, i) => {
      const sold = kind === 'flight' && s.sold === x.id,
        on = s[kind] === x.id && !sold;
      return {
        ...blank,
        ...x,
        notes: (sold ? [[E, '#B3261E', 'Sold out a moment ago']] : x.notes).map((q) => ({ icon: q[0], col: q[1], t: q[2] })),
        price: this.inr(x.p),
        on,
        dl: i * 70 + 'ms',
        cls: on ? 's' : sold ? 'p of' : 'p',
        btn: sold ? 'Sold out' : on ? 'Chosen' : 'Choose',
        aria: (sold ? 'Sold out: ' : on ? 'Chosen: ' : 'Choose ') + x.name + (kind === 'flight' ? ' at ' + x.fly[0].a : ''),
        ring: on ? 'inset 0 0 0 2px #0A6FEB' : 'none',
        go: () => {
          if (!on && !sold) this.tapTake(kind, x.id);
        },
      };
    });
  }
  extra(s, v) {
    const { tot, G, n, nt, lvl, X, set, T, W, N, E, good, warn, bad } = v;
    const at = ((s.st.flight && s.st.flight.note) || '').replace('Seats and fare held until ', '') || this.now(30);
    const row = (img, fitm, a, b, c, p) => ({ img, fitm, a, b, c, p }),
      rows = [];
    if (G.f) {
      rows.push(
        row(
          this.img('bf'),
          'contain',
          G.f.air + ' ' + G.f.no,
          this.short(s.dep) +
            ', ' +
            G.f.out +
            ' to ' +
            G.f.land +
            (s.ret ? '. Back ' + this.short(s.ret) + ', ' + G.f.back + ' to ' + G.f.home : ''),
          s.st.flight && s.st.flight.s === 'no' ? 'Sold out' : n > 1 ? 'Seats together, 15 kg bag each' : '15 kg bag included',
          s.st.flight && s.st.flight.s === 'no' ? 'Not included' : this.inr(this.fp(s, G.f) + (s.rise ? s.rise.amt : 0)),
        ),
      );
    }
    if (G.h)
      rows.push(
        row(
          this.ph(this.prof(G.h.id).pics[0]),
          'cover',
          G.h.n + ', rated ' + G.h.r,
          G.h.a + '. ' + nt + (nt === 1 ? ' night' : ' nights') + ', check in from 14:00',
          (s.st.hotel && s.st.hotel.note) || '',
          this.inr(this.hp(s, G.h)),
        ),
      );
    if (G.r && G.r.p)
      rows.push(
        row(
          n > 3 && G.r.id === 'r1' ? this.ph('suv') : this.img('bc'),
          n > 3 && G.r.id === 'r1' ? 'cover' : 'contain',
          G.r.n,
          G.r.d,
          this.city(s.to).n + ' Ride Partner',
          this.inr(G.r.p),
        ),
      );
    const cov = s.shot || this.cover(s.to),
      title = this.city(s.to).n + ', ' + this.dates(s);
    const over = s.budget && tot > s.budget;
    const P = s.pay,
      pw = P && P.w ? P.w.snap : s;
    const IC = {
      upi: 'M7 3h8a1.500 1.500 0 0 1 1.500 1.500v13A1.500 1.500 0 0 1 15 19H7a1.500 1.500 0 0 1-1.500-1.500v-13A1.500 1.500 0 0 1 7 3zM9 15.500h4M8.500 9.500l1.800 1.800 3.400-3.600',
      card: 'M3.500 5h15A1.500 1.500 0 0 1 20 6.500v9a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 2 15.500v-9A1.500 1.500 0 0 1 3.500 5zM2 9.500h18M5.500 13.500h4',
      net: 'M3 9l8-5 8 5zM5 9v7M9 9v7M13 9v7M17 9v7M3 18.500h16',
      emi: 'M4.500 4.500h13A1.500 1.500 0 0 1 19 6v11.500a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 3 17.500V6a1.500 1.500 0 0 1 1.500-1.500zM3 9h16M7.500 2.500v4M14.500 2.500v4M8 13.500h6',
    };
    const H = this.hotels(s.screen === 'home' && !s.know.to && !s.ai ? { ...s, to: 'GOI' } : s).find((h) => h.id === s.hot),
      HP = H && this.prof(H.id),
      solo = H && s.screen === 'home' && !s.stage && !s.flight,
      alt = {
        court: 'Hotel buildings around the pool',
        fonda: 'Room with a painted headboard',
        food: 'Breakfast counter',
        palms: 'Hotel behind palm trees',
        twin: 'Room with two beds',
        purple: 'Room with one bed and a window',
        pool: 'Pool among palms at sunset',
      };
    const up = () => {
      this.setState({ screen: 'home', pop: '' });
      this.later(() => {
        if (this.root) this.root.scrollIntoView({ behavior: this.still() ? 'auto' : 'smooth', block: 'start' });
      }, 30);
    };
    const ask = (t) => () => {
      up();
      const go = () => this.send(t);
      if (s.ai) return this.later(go, 350);
      this.setState({ ai: true, pop: '' });
      this.later(() => {
        this.open();
        this.later(go, 500);
      }, 300);
    };
    const from = (c) => {
      const u = {
        from: c === 'DEL' ? 'BOM' : s.from === c ? 'DEL' : s.from,
        to: c,
        adults: 2,
        kids: [],
        cabin: 'Economy',
        dep: 'x',
        ret: 'y',
      };
      return this.inr(Math.round((this.base2(u) * 0.94 * 4 + 3400 * 4) / 100) * 100);
    };
    const D = [
      ['GOI', 'w2'],
      ['COK', ''],
      ['JAI', ''],
      ['UDR', ''],
      ['VNS', ''],
      ['IXL', 'w2'],
    ];
    const dest = (c) => () => {
      up();
      if (s.ai) return this.later(() => this.send(this.city(c).n), 350);
      this.setState({
        to: c,
        from: s.from === c ? 'DEL' : s.from,
        type: 'round',
        tab: 'flights',
        spot: '',
        shot: '',
        know: { ...s.know, to: true, from: true },
        msgs: [],
      });
      this.later(() => this.setState({ pop: s.ret ? '' : 'ret' }), 500);
    };
    const fare = (k, o) => () => {
      up();
      this.setState({ ai: false, tab: 'flights', ...o });
      this.later(() => this.note(k, 'ok'), 450);
    };
    const OF = [
      [
        'Flights',
        'Up to ₹600 off for senior citizens',
        'Applies to the base fare for travellers over 60.',
        'Use this fare',
        this.cover('VNS'),
        fare('Senior citizen fare selected', { special: 'Senior Citizen' }),
      ],
      [
        'Stays',
        'Stairs checked before you pay',
        'We ask the hotel for step-free rooms and show you the reply.',
        'Plan a stay',
        this.ph('fonda'),
        ask('Goa, and my father cannot climb stairs'),
      ],
      [
        'Holidays',
        'Flight, stay and car as one trip',
        'One total for the family and one record for everyone.',
        'Start a holiday',
        this.cover('GOI'),
        () => {
          up();
          this.setState({ ai: false, tab: 'holiday', type: 'round' });
        },
      ],
      [
        'Flights',
        'Price drop protection',
        'If the fare falls after you book, we refund the difference.',
        'Add it',
        this.cover('IXL'),
        fare('Price drop protection added', { pdp: true }),
      ],
      [
        'Flights',
        'Extra baggage for students',
        'Carry more on the same fare with a valid student ID.',
        'Use this fare',
        this.cover('UDR'),
        fare('Student fare selected', { special: 'Student' }),
      ],
    ];
    const F = [
      [
        'What does it cost to cancel?',
        'You see one amount for the whole family before you pay, and it stays the same on every page. For most trips here it is ₹1,500 a person until three days before you leave.',
      ],
      [
        'Can the price change after I choose?',
        'Yes, until you pay. If an airline or hotel changes its price, we tell you how much and ask before going on. A saved trip is checked again when you come back to it.',
      ],
      [
        'How do I know a room or lift is really confirmed?',
        'Each item says who replied and when. If a hotel has not answered, it says Requested and never Confirmed.',
      ],
      [
        'I only have a photo of the place. Can I book it?',
        'Send the photo to Myra. She looks for the place, tells you how sure she is, and checks with you before planning.',
      ],
      [
        'Does Myra book without asking me?',
        'No. She asks suppliers to hold your choices, shows you the summary, and waits for you to pay or save it.',
      ],
    ];
    const wl = (w) => {
      const z = w.snap,
        g = this.get(z),
        d = w.now - w.total,
        L = [];
      if (g.f) L.push({ img: this.img('bf'), t: g.f.air + ' ' + g.f.no + ', ' + g.f.out + ' to ' + g.f.arr });
      if (g.h) L.push({ img: this.img('bh'), t: g.h.n + ', ' + g.h.a + ', rated ' + g.h.r });
      if (g.r) L.push({ img: this.img('bc'), t: g.r.n });
      const done = w.chk === 'done',
        busy = w.chk === 'busy';
      return {
        img: z.shot || this.cover(z.to),
        title: this.city(z.to).n + ', ' + this.dates(z),
        who: this.city(z.from).n + ' to ' + this.city(z.to).n + ', ' + this.who(z),
        lines: L,
        price: this.inr(w.now),
        busy,
        diff: done
          ? d > 0
            ? 'Up ' + this.inr(d) + ' since you saved it'
            : d < 0
              ? 'Down ' + this.inr(-d) + ' since you saved it'
              : 'Same as when you saved it'
          : 'for ' + this.forAll(z) + ' when saved',
        dcol: done && d > 0 ? '#7A4200' : done && d < 0 ? '#0B5B3B' : '#465364',
        nbg: w.chk === 'err' ? '#FDEAE6' : done ? '#E9F5EF' : '#FFF3DC',
        ncol: w.chk === 'err' ? '#8C1D13' : done ? '#0B5B3B' : '#6B3A00',
        note:
          w.chk === 'err'
            ? 'We couldn’t check the price because you’re offline. Your saved trip has not changed.'
            : busy
              ? 'Checking today’s price with the airline, hotel and driver.'
              : done
                ? 'Checked at ' + w.when + '. This is the price you pay now.'
                : 'Saved at ' + w.at + '. The price may change until you pay.',
        btn: w.chk === 'err' ? 'Try again' : busy ? 'Checking the price' : done ? 'Pay ' + this.inr(w.now) : 'Check price and pay',
        go: () => (done ? this.payOpen('wish', 'upi', w) : this.recheck(w.id)),
        open: () => this.reopen(w),
        rm: () => this.unsave(w.id),
      };
    };
    const w0 = s.wish[0];
    return {
      ...(this.stable = this.stable || {
        rootRef: (el) => {
          if (!el || el === this.root) return;
          this.root = el;
          el.addEventListener(
            'pointerdown',
            (e) => {
              this.py = e.clientY;
            },
            true,
          );
          el.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            if (this.state.inboxOn) this.inboxFlip();
            else if (this.state.hot) this.setState({ hot: '' });
            else if (this.state.pay && this.state.pay.s !== 'work') this.setState({ pay: null });
          });
        },
        sectRef: (el) => {
          this.sect = el;
        },
        heart2: (el) => {
          this.h2 = el;
        },
        heart3: (el) => {
          this.h3 = el;
        },
        dlgRef: (el) => {
          this.dlg = el;
        },
        firstRef: (el) => {
          if (el && el !== this.fst) {
            this.fst = el;
            if (this.py !== undefined)
              try {
                el.focus({ preventScroll: true });
              } catch (e) {}
          }
          if (!el) this.fst = null;
        },
        endRef: (el) => {
          if (this.io) {
            this.io.disconnect();
            this.io = null;
          }
          if (!el || typeof IntersectionObserver === 'undefined' || (this.props.start || 'home') !== 'home') return;
          this.io = new IntersectionObserver((E2) => {
            const e = E2[E2.length - 1],
              on = !e.isIntersecting && e.boundingClientRect.top < 0;
            if (this.state.bar !== on) this.setState({ bar: on });
          });
          this.io.observe(el);
        },
        flyRef: (el) => {
          if (!el || el === this.fel) {
            if (!el) this.fel = null;
            return;
          }
          this.fel = el;
          const f = this.state.fly;
          if (f && el.animate)
            el.animate(
              [
                { transform: 'translate(0,0) scale(1.5)', opacity: 0 },
                { transform: 'translate(0,-34px) scale(1.5)', opacity: 1, offset: 0.25 },
                { transform: 'translate(' + f.dx + 'px,' + f.dy + 'px) scale(.3)', opacity: 0.9 },
              ],
              { duration: 700, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'both' },
            );
        },
      }),
      fly: s.fly ? { l: s.fly.x + 'px', t: s.fly.y + 'px' } : null,
      heroH: this.started === 'home' ? '880px' : this.started === 'whoerr' ? '1130px' : '960px',
      rest: this.started === 'home',
      bar: s.bar && s.screen === 'home' && !s.pay && !s.hot,
      inL: 'il',
      inR: 'ir',
      skel: s.skel && !!s.busy,
      skels: [{}, {}, {}],
      sum: {
        img: cov,
        title,
        sub: this.city(s.from).n + ' to ' + this.city(s.to).n + ', ' + this.who(s),
        rows,
        held: at,
        ready: this.allOk(s) && !this.isBooked(s),
        heldLine:
          s.st.flight && s.st.flight.s === 'no'
            ? G.f.air + ' has sold out, so this plan needs another flight.'
            : !this.gone(s) && !this.isBooked(s) && !this.allOk(s)
              ? 'Waiting for replies, so you can’t pay yet.'
              : this.gone(s)
                ? 'The hold has ended, so we need to ask again.'
                : this.isBooked(s)
                  ? ''
                  : (s.ret ? 'Seats, rooms and car are' : 'Your seats are') + ' held until ' + at + '.',
        saved: s.wish.some((x) => x.id === this.tripId(s)),
        heart: s.wish.some((x) => x.id === this.tripId(s)) ? 'currentColor' : 'none',
        han: s.wish.some((x) => x.id === this.tripId(s)) ? 'hb0' : 'none',
        saveText: s.wish.some((x) => x.id === this.tripId(s)) ? 'Saved' : 'Save to wishlist',
        budget: s.budget ? this.budgetLine(s, tot) + ' of ' + this.inr(s.budget) : '',
        bw: s.budget ? Math.min(100, Math.round((tot / s.budget) * 100)) + '%' : '0%',
        bc: over ? '#C2570C' : '#138A5B',
      },
      payNow: () => {
        if (this.gone(s)) return this.payOpen('chat');
        if (this.cut('Your trip stays held. You can pay when you’re back.')) return;
        if (s.ai) {
          this.me('Pay and finish');
          this.setState({ busy: 'typing' });
          this.later(() => this.payAsk(), 500);
        } else this.payOpen('review');
      },
      saveTrip: (e) => {
        if (s.ai) this.me('Save to wishlist');
        this.save(e);
      },
      canSave: s.step === 'review' && this.allOk(s),
      bookRef: s.booked ? s.booked.ref : '',
      sideBtn: this.isBooked(s)
        ? 'See my booking'
        : this.gone(s)
          ? 'Ask for them again'
          : s.held && this.allOk(s)
            ? 'Pay ' + this.inr(tot)
            : s.held || !s.ai
              ? 'Review the full plan'
              : '',
      sideGo: () =>
        this.isBooked(s)
          ? this.setState({ screen: 'done' })
          : this.gone(s)
            ? this.again()
            : this.allOk(s)
              ? (this.me('Pay and finish'), this.setState({ busy: 'typing' }), this.later(() => this.payAsk(), 500))
              : this.setState({ screen: 'build', step: 'review', ai: false }),
      sheetTop: s.sheetTop,
      hotOpen: !!H,
      hotClose: set({ hot: '' }),
      hot: H
        ? {
            name: H.n,
            where: H.a + ', ' + H.d,
            r: H.r,
            rc: HP.rc,
            pic: this.ph(HP.pics[s.hpic] || HP.pics[0]),
            picAlt: alt[HP.pics[s.hpic] || HP.pics[0]],
            an: s.hpic % 2 ? 'fb' : 'fa',
            pics: HP.pics.map((p, i) => ({
              src: this.ph(p),
              alt: 'Photo: ' + alt[p],
              on: i === s.hpic,
              ring: i === s.hpic ? '0 0 0 3px #0A6FEB' : 'none',
              go: set({ hpic: i }),
            })),
            forTitle: solo ? 'Getting around inside' : n > 1 ? 'For your group' : 'For you',
            fits: [{ t: H.acc, icon: H.w ? E : H.id === 'h1' ? W : T, col: H.w || H.id === 'h1' ? warn : good }]
              .concat(
                solo
                  ? []
                  : [
                      {
                        t:
                          this.rooms(s) +
                          (this.rooms(s) === 1 ? ' room' : ' rooms') +
                          ' for ' +
                          this.who(s) +
                          (s.adults / this.rooms(s) > 2 ? ', with one extra bed' : ''),
                        icon: T,
                        col: good,
                      },
                    ],
              )
              .concat(
                s.kids.length
                  ? [{ t: HP.am.includes('Play area') ? 'Play area for children' : 'Cot or extra bed on request', icon: T, col: good }]
                  : [],
              ),
            am: HP.am.join(', ') + '.',
            air: HP.air,
            bars: ['Cleanliness', 'Staff', 'Location', 'Food'].map((k, i) => ({
              k,
              v: HP.br[i].toFixed(1),
              w: HP.br[i] * 20 + '%',
              dl: 0.12 + i * 0.07 + 's',
            })),
            price: solo ? this.inr(H.p) : this.inr(this.hp(s, H)),
            per: solo
              ? 'a room a night, taxes included'
              : nt + (nt === 1 ? ' night' : ' nights') + ' for ' + this.forAll(s) + ', taxes included',
            btn: solo ? 'Plan a trip here' : s.hotel === H.id ? 'Chosen' : 'Choose this stay',
            go: () => {
              if (solo) {
                this.setState({ hot: '' });
                return ask('Goa')();
              }
              if (s.hotel === H.id) return this.setState({ hot: '' });
              if (s.ai) return this.tapTake('hotel', H.id);
              this.setState({ hot: '' });
              this.choose('hotel', H.id);
            },
          }
        : { name: '', pics: [], fits: [], bars: [] },
      payOn: !!P,
      payChoose: !!P && P.s === 'choose',
      payWork: !!P && P.s === 'work',
      payFail: !!P && P.s === 'fail',
      payOk: !!P && P.s === 'ok',
      payHead: !!P && P.s !== 'ok',
      payClose: () => {
        if (!P) return;
        if (P.s === 'work')
          return this.note('Your payment is still going through', 'warn', {
            b: 'Closing now could leave it half done. It takes a few seconds.',
          });
        this.setState({ pay: null });
        if (P.from === 'chat' && !this.gone(s))
          this.say('No problem, nothing was charged. Your trip is still held until ' + at + '.', [
            this.tap('Pay now', () => this.payAsk()),
            [
              'Save to wishlist',
              () => {
                this.me('Save to wishlist');
                this.save();
              },
            ],
          ]);
      },
      payGo: () => this.payGo(),
      payRe: () => (P && P.why === 'hold' ? this.again() : this.payGo()),
      payAlt: !!P && P.why !== 'hold',
      payOther: () => this.setState({ pay: { ...P, s: 'choose', m: 'upi' } }),
      paySave: () => {
        this.setState({ pay: null });
        if (P.from !== 'wish') this.later(() => this.save(), 60);
      },
      paySee: () => this.setState({ pay: null, screen: 'done', ai: false }),
      payDone: () => this.setState({ pay: null, ...(P && P.from !== 'chat' ? { screen: 'home', ai: false } : {}) }),
      pay: P
        ? {
            img: pw.shot || this.cover(pw.to),
            title: this.city(pw.to).n + ', ' + this.dates(pw),
            sub: this.who(pw) + '. Taxes included',
            amt: this.inr(P.amt),
            by: this.mName(P.m),
            ...{
              bank: {
                ft: 'Your bank declined it',
                fb:
                  'No money was taken. ' +
                  (P.w ? 'Your trip is still in your wishlist.' : 'Your trip is held until ' + at + ', so nothing is lost.'),
                fa: 'Try again',
              },
              time: {
                ft: 'Your bank didn’t answer in time',
                fb: 'We checked, and this payment did not go through. If your bank app shows a charge, wait for it to be reversed before you pay again.',
                fa: 'Try again',
              },
              off: {
                ft: 'The connection dropped',
                fb: 'We never reached your bank, so nothing was charged. Check your connection, then try again.',
                fa: 'Try again',
              },
              hold: {
                ft: 'The hold has ended',
                fb: 'Nothing was charged and your choices are saved. We need to ask for your seats, rooms and car again first.',
                fa: 'Ask for them again',
              },
            }[P.why || 'bank'],
            step:
              P.n === 2
                ? 'Your bank is taking longer than usual'
                : P.n
                  ? 'Payment received. Booking your trip'
                  : {
                      upi: 'Approve the request in your UPI app',
                      card: 'Checking with your bank',
                      net: 'Waiting for your bank',
                      emi: 'Setting up your monthly payments',
                    }[P.m],
            f: this.code(pw.from),
            t: this.code(pw.to),
            back: P.from === 'chat' ? 'Back to the chat' : 'Back to the home page',
          }
        : {},
      payList: this.methods().map((m) => {
        const on = P && P.m === m[0];
        return {
          a: m[1],
          b: m[2],
          on: !!on,
          icon: IC[m[0]],
          bg: on ? '#E3F0FF' : 'transparent',
          dot: on ? '#0A6FEB' : '#fff',
          rim: on ? '#0A6FEB' : '#8391A3',
          go: () => this.setState({ pay: { ...P, m: m[0] } }),
        };
      }),
      hasWish: s.wish.length > 0,
      wishN: s.wish.length,
      wishAria: 'Wishlist, ' + s.wish.length + ' saved',
      heartAn: s.wish.length ? 'hb' + (s.wish.length % 2) : 'none',
      wishHas: s.wish.length > 0,
      wishNone: !s.wish.length,
      wishes: s.wish.map(wl),
      wishTop: w0
        ? {
            img: w0.snap.shot || this.cover(w0.snap.to),
            place: this.city(w0.snap.to).n,
            dates: this.dates(w0.snap),
            total: this.inr(w0.total),
          }
        : { img: '', place: '', dates: '', total: '' },
      goWish: set({ screen: 'wish', pop: '' }),
      undoWish: !!s.gone,
      unRemove: () => {
        this.keep(s.gone);
        this.setState({ wish: s.gone, gone: null });
      },
      planMyra: () => {
        this.setState({ screen: 'home', ai: true });
        this.later(() => this.open(), 260);
      },
      toTop: up,
      askMyra: () => {
        up();
        if (!s.ai) {
          this.setState({ ai: true });
          this.later(() => this.open(), 300);
        }
      },
      askPerson: () => {
        up();
        this.setState({ ai: true });
        this.later(() => this.person(), 400);
      },
      getApp: X('The app'),
      offTabs: ['All', 'Flights', 'Stays', 'Holidays'].map((t) => ({
        label: t,
        on: s.ofr === t,
        bg: s.ofr === t ? '#0B1220' : '#fff',
        col: s.ofr === t ? '#fff' : '#27303D',
        go: set({ ofr: t }),
      })),
      offNav: this.rowNav('off', 'offer'),
      offers: OF.filter((o) => s.ofr === 'All' || o[0] === s.ofr).map((o, i) => ({
        k: o[0],
        t: o[1],
        d: o[2],
        act: o[3],
        img: o[4],
        go: o[5],
        dl: i * 60 + 'ms',
      })),
      dests: D.map((d) => ({
        img: this.cover(d[0]),
        cls: d[1],
        n: d[0] === 'COK' ? 'Kerala' : d[0] === 'IXL' ? 'Ladakh' : this.city(d[0]).n,
        m: this.info(d[0]).mood.replace(/^\w/, (x) => x.toUpperCase()),
        p: from(d[0]),
        go: dest(d[0]),
      })),
      tries: ['Goa in January with my parents, under 1 lakh', 'Mountains with two kids', 'A quiet weekend for two'].map((t) => ({
        t,
        go: ask(t),
      })),
      proofs: [
        { img: this.img('bf'), a: 'Six seats together', b: 'Konkan Air, 10:25 am' },
        { img: this.img('bh'), a: 'Two ground-floor rooms', b: 'Palm Court House, 10:27 am' },
        { img: this.img('bc'), a: 'One car for six, with bags', b: 'Goa Ride Partner, 10:31 am' },
      ],
      homeStays: this.hotels({ ...s, to: 'GOI' }).map((h) => ({
        img: this.ph(this.prof(h.id).pics[0]),
        n: h.n,
        r: h.r,
        a: h.a + ', ' + h.d,
        p: this.inr(h.p),
        go: () => this.setState({ hot: h.id, hpic: 0, sheetTop: this.topFor() }),
      })),
      withWho: [
        ['Your parents', 'Step-free rooms, short walks and daytime flights', 'UDR', 'Somewhere calm for my parents'],
        ['Young children', 'Flights that land near check-in, and one car for everyone', 'GOI', 'A beach trip with two kids'],
        ['Just the two of you', 'Lakes, forts and slow evenings', 'JAI', 'Somewhere with palaces for just the two of us'],
        ['On your own', 'Boats at sunrise and plenty to eat', 'VNS', 'A trip to Varanasi, just me'],
      ].map((x) => ({ a: x[0], b: x[1], img: this.cover(x[2]), go: ask(x[3]) })),
      routes: [
        ['DEL', 'GOI'],
        ['BOM', 'GOI'],
        ['DEL', 'BOM'],
        ['DEL', 'JAI'],
        ['DEL', 'SXR'],
        ['BLR', 'COK'],
        ['DEL', 'IXL'],
        ['DEL', 'VNS'],
        ['BLR', 'GOI'],
      ].map((r) => ({
        t: this.city(r[0]).n + ' to ' + this.city(r[1]).n,
        p: this.inr(this.base2({ from: r[0], to: r[1] }) * 0.9),
        go: () => {
          up();
          this.setState({
            ai: false,
            tab: 'flights',
            from: r[0],
            to: r[1],
            type: 'one',
            ret: '',
            know: { ...s.know, to: true, from: true },
            msgs: [],
          });
        },
      })),
      faqs: F.map((q, i) => {
        const on = s.faq === i;
        return {
          q: q[0],
          a: q[1],
          on,
          rows: on ? '1fr' : '0fr',
          vis: on ? 'visible' : 'hidden',
          tr: on ? 'rotate(45deg)' : 'rotate(0deg)',
          go: set({ faq: on ? -1 : i }),
        };
      }),
      foot: [
        ['Book', ['Flights', 'Hotels', 'Holiday Packages', 'Trains', 'Cabs']],
        ['Your trips', ['My Trips', 'Wishlist', 'Flight Status', 'Cancel or change']],
        ['Help', ['Talk to a person', 'Fees and refunds', 'Travelling with elders', 'Privacy']],
      ].map((c) => ({
        h: c[0],
        l: c[1].map((t) => ({
          t,
          go:
            t === 'Flights' || t === 'Holiday Packages'
              ? () => {
                  up();
                  this.setState({ ai: false, tab: t === 'Flights' ? 'flights' : 'holiday', type: t === 'Flights' ? s.type : 'round' });
                }
              : t === 'Wishlist'
                ? set({ screen: 'wish' })
                : t === 'My Trips'
                  ? () =>
                      s.booked
                        ? this.setState({ ...s.booked.snap, screen: 'done', ai: false })
                        : this.note('No booked trips yet', 'info', { b: 'A trip shows up here once you have paid.' })
                  : t === 'Talk to a person'
                    ? () => {
                        up();
                        this.setState({ ai: true });
                        this.later(() => this.person(), 400);
                      }
                    : t === 'Fees and refunds'
                      ? set({ faq: 0 })
                      : X(t),
        })),
      })),
    };
  }
  /* ---------- view ---------- */
  renderVals() {
    const s = this.state,
      set = (o) => () => this.setState(o);
    const X = (t) => () => this.note(t + (/s$/.test(t) ? ' are' : ' is') + ' not part of this prototype', 'info');
    const T = 'M2 7.500 5.500 11 12 3.500',
      W = 'M7 1.500a5.500 5.500 0 1 0 0 11a5.500 5.500 0 1 0 0-11M7 4v3.300l2.200 1.400',
      N = 'M3 3l8 8M11 3l-8 8',
      E = 'M7 2.500v5.500M7 11.300v.1';
    const G = this.get(s),
      n = this.ppl(s),
      nt = this.nights(s),
      lvl = s.needs.stairs || s.needs.chair;
    const good = '#1C5E43',
      warn = '#8A4B00',
      bad = '#B3261E';
    const touch = (o) => ({
      whoErr: '',
      formErr: '',
      calMsg: '',
      ...o,
      know: { ...s.know, to: true, from: true },
      msgs: s.flight ? s.msgs : [],
      ...((o.to && o.to !== s.to) || o.from === s.to ? { spot: '', shot: '' } : {}),
      ...(s.flight ? { flight: '', hotel: '', ride: '', st: {}, rise: null, held: false, stage: '', log: [] } : {}),
    });
    const stat = (k) => {
      const a = s.st[k] || {};
      if (k === 'flight' && s.rise && !s.rise.ok)
        return { status: 'Price changed', sbg: '#FFF3DC', scol: '#7A4200', icon: E, proof: a.by + ' replied at ' + a.at };
      return a.s === 'ok'
        ? {
            status: 'Confirmed',
            sbg: '#DDF3E8',
            scol: '#0B5B3B',
            icon: T,
            proof:
              a.by +
              ', ' +
              a.at +
              '. ' +
              (this.isBooked(s) ? a.note.replace(/^Seats and fare held.*$/, 'Tickets issued').replace(/ held\b/, ' booked') : a.note) +
              '.',
            ref: a.ref,
          }
        : a.s === 'no'
          ? {
              status: k === 'flight' ? 'Sold out' : 'Not possible',
              sbg: '#FDE4DF',
              scol: '#9B1C14',
              icon: N,
              proof: a.by + ', ' + a.at + '. ' + a.note + '.',
            }
          : a.s === 'gone'
            ? { status: 'Hold ended', sbg: '#FFF3DC', scol: '#7A4200', icon: W, proof: 'Ended at ' + a.at + '. We need to ask again.' }
            : a.s === 'sel'
              ? { status: 'Picked', sbg: '#E3F0FF', scol: '#0050BA', icon: T, proof: 'Not asked yet.' }
              : { status: 'Requested', sbg: '#FFF3DC', scol: '#7A4200', icon: W, proof: 'Asked at ' + (a.at || '') + '. No reply yet.' };
    };
    const pop = (o) => ({ ...o, an: o.status === 'Requested' || o.status === 'Picked' ? 'ppa' : o.status === 'Confirmed' ? 'ppb' : 'ppc' });
    const jump = (k) => () => this.setState({ screen: 'build', step: k, ai: false });
    const items = [];
    if (G.f)
      items.push({
        img: this.img('bf'),
        name: G.f.air + ' ' + G.f.no,
        sub:
          this.city(s.from).n +
          ' to ' +
          this.city(s.to).n +
          ', ' +
          this.short(s.dep) +
          ' at ' +
          G.f.out +
          (s.ret ? '. Back ' + this.short(s.ret) + ' at ' + G.f.back : ''),
        price: s.st.flight && s.st.flight.s === 'no' ? 'Not included' : this.inr(this.fp(s, G.f) + (s.rise ? s.rise.amt : 0)),
        ...pop(stat('flight')),
        change: jump('flights'),
        aria: 'Change flight',
      });
    if (G.h)
      items.push({
        img: this.img('bh'),
        photo: this.ph(this.prof(G.h.id).pics[0]),
        name: G.h.n,
        sub: G.h.a + ', ' + nt + ' nights, ' + this.rooms(s) + (this.rooms(s) === 1 ? ' room' : ' rooms') + ', breakfast included',
        price: s.st.hotel && s.st.hotel.s === 'no' ? 'Not included' : this.inr(this.hp(s, G.h)),
        ...pop(stat('hotel')),
        change: jump('stay'),
        aria: 'Change stay',
      });
    if (G.r)
      items.push({
        img: this.img('bc'),
        photo: G.r.id === 'r1' && n > 3 ? this.ph('suv') : '',
        name: s.swap === 'yes' ? 'Two sedans' : G.r.n,
        sub: G.r.d,
        price: this.inr(G.r.p),
        ...pop(stat('ride')),
        change: jump('rides'),
        aria: 'Change ride',
      });
    const tot = this.total(s);
    const waiting = ['flight', 'hotel', 'ride'].filter((k) => s[k] && s.st[k] && s.st[k].s === 'req').length;
    const no = ['hotel', 'flight', 'ride'].find((k) => s.st[k] && s[k] && s.st[k].s === 'no');
    const goneOpen = this.gone(s),
      nudAn = s.nud ? (s.nud % 2 ? 'sha' : 'shb') : 'none',
      lap = s.kids.filter((a) => a < 2).length > s.adults,
      lapT = 'A baby under 2 sits on an adult’s lap, so you need one adult for each baby.';
    const riseOpen = !!(s.rise && !s.rise.ok);
    const seq = s.ret ? ['flights', 'stay', 'rides', 'review'] : ['flights', 'review'];
    const lab = { flights: 'Flights', stay: 'Stay', rides: 'Rides', review: 'Review' };
    const doneOf = { flights: s.flight, stay: s.hotel, rides: s.ride };
    const i = seq.indexOf(s.step);
    let options = [];
    if (s.step === 'flights')
      options = this.flights().map((f) => {
        const p = this.fp(s, f) + (s.flight === f.id && s.rise ? s.rise.amt : 0);
        const q = [];
        if (f.id === 'f1') {
          q.push({
            t: 'Leaves at 05:00, so you leave home around 02:00' + (s.kids.length ? ' with a child aged ' + s.kids[0] : ''),
            icon: E,
            col: warn,
          });
          if (s.ret && this.landing(f) === 'early')
            q.push({ t: 'Lands at ' + f.land + ', but hotel rooms open at 14:00', icon: E, col: warn });
          if (s.to === 'GOI' && s.ret) q.push({ t: 'Lands at one Goa airport and returns from the other', icon: E, col: warn });
        } else if (this.landing(f) === 'late' || (f.an && this.landing(f) === 'early'))
          q.push({ t: 'Lands at ' + f.land + (s.kids.length ? ', hard on a child aged ' + s.kids[0] : ''), icon: E, col: warn });
        else {
          if (s.ret)
            q.push({
              t: this.landing(f) === 'near' ? 'You reach the hotel close to its 14:00 check-in' : 'Your room is ready when you arrive',
              icon: T,
              col: good,
            });
          if (n > 1) q.push({ t: 'Seats together for ' + this.forAll(s), icon: T, col: good });
          if (s.needs.chair) q.push({ t: 'Wheelchair request sent with the booking', icon: W, col: warn });
        }
        const A = this.air(f);
        return {
          id: f.id,
          tile: A.i,
          tileBg: A.c,
          rate: A.r,
          rateNote: A.rc + ' ratings, ' + A.t + ' on time',
          name: f.air,
          sub: f.no + ', ' + s.cabin + ', 15 kg bag each',
          legs: [{ t: f.out + ' to ' + f.arr, s: this.short(s.dep) + ', ' + (this.old2(s) ? 'nonstop' : f.dur) + this.day(f.an) }].concat(
            s.ret
              ? [{ t: f.back + ' to ' + f.home, s: this.short(s.ret) + ', ' + (this.old2(s) ? 'nonstop' : f.dur) + this.day(f.hn) }]
              : [],
          ),
          notes: q,
          price: this.inr(p),
          kind: 'flight',
          per: 'for ' + this.forAll(s) + (n > 1 ? ', ' + this.inr(p / n) + ' each' : ''),
        };
      });
    if (s.step === 'stay')
      options = this.hotels(s).map((h) => {
        const p = this.hp(s, h),
          d = G.h ? p - this.hp(s, G.h) : 0;
        const a = s.hotel === h.id && s.st.hotel;
        const q = [{ t: h.acc, icon: h.w ? E : T, col: h.w && lvl ? warn : h.id === 'h1' && lvl ? warn : good }];
        if (h.id === 'h1' && lvl) q[0].icon = W;
        if (a && a.s === 'ok') q[0] = { t: a.note + '. Confirmed at ' + a.at, icon: T, col: good };
        if (a && a.s === 'no') q[0] = { t: a.note, icon: N, col: bad };
        q.push({
          t:
            this.rooms(s) +
            (this.rooms(s) === 1 ? ' room' : ' rooms') +
            ' for ' +
            this.who(s) +
            (s.adults / this.rooms(s) > 2 ? ', with one extra bed' : ''),
          icon: T,
          col: good,
        });
        return {
          id: h.id,
          photo: this.ph(this.prof(h.id).pics[0]),
          rate: h.r,
          rateNote: this.prof(h.id).rc + ' ratings',
          more: () => this.setState({ hot: h.id, hpic: 0, sheetTop: this.topFor() }),
          moreAria: 'Details of ' + h.n,
          name: h.n,
          sub: h.a + ', ' + h.d,
          notes: q,
          price: this.inr(p),
          kind: 'hotel',
          per:
            nt + ' nights for ' + this.forAll(s) + (G.h && s.hotel !== h.id ? ', ' + (d < 0 ? '\u2212' : '+') + this.inr(Math.abs(d)) : ''),
        };
      });
    if (s.step === 'rides')
      options = this.rides(s).map((r) => ({
        id: r.id,
        photo: r.id === 'r1' && n > 3 ? this.ph('suv') : '',
        icon: r.id === 'r1' && n > 3 ? '' : this.img(r.p ? 'bc' : 'nc'),
        name: r.n,
        sub: r.d,
        notes: [{ t: r.note, icon: r.id === 'r1' ? T : E, col: r.id === 'r1' ? good : warn }],
        price: this.inr(r.p),
        kind: 'ride',
        per: r.p ? 'for ' + this.forAll(s) + ', tolls included' : 'nothing to pay',
      }));
    options = options.map((o) => {
      const sold = o.kind === 'flight' && s.sold === o.id,
        on = s[o.kind] === o.id && !sold;
      if (sold) o.notes = [{ t: 'Sold out a moment ago', icon: N, col: bad }];
      return {
        photo: '',
        tile: '',
        tileBg: '',
        icon: '',
        rate: '',
        rateNote: '',
        more: null,
        moreAria: '',
        ...o,
        legs: o.legs || null,
        on,
        cls: on ? 's' : sold ? 'p of' : 'p',
        btn: sold ? 'Sold out' : on ? 'Selected' : 'Select',
        ring: on ? '0 0 0 2px #0A6FEB, 0 10px 30px rgba(10,111,235,.12)' : '0 1px 3px rgba(10,26,54,.07)',
        go: () => {
          if (!sold) this.choose(o.kind, o.id);
        },
      };
    });
    const checks = [];
    const fNo = no === 'flight';
    if (fNo) checks.push({ t: 'This plan needs another flight. ' + G.f.air + ' has sold out.', icon: N, col: bad });
    if (goneOpen) checks.push({ t: 'The hold has ended, so prices and rooms need to be confirmed again.', icon: W, col: warn });
    if (G.f && !fNo) {
      checks.push(
        this.landing(G.f) === 'early' && s.ret
          ? { t: 'You land at ' + G.f.land + ', and hotel rooms open at 14:00. Ask for an early check-in.', icon: E, col: warn }
          : this.landing(G.f) === 'late'
            ? { t: 'You land at ' + G.f.land + '. The hotel desk knows you arrive late.', icon: E, col: warn }
            : {
                t: s.ret
                  ? 'You land at ' + G.f.land + ' and check in from 14:00, so there is no long wait.'
                  : 'You land at ' + G.f.land + '.',
                icon: T,
                col: good,
              },
      );
      if (this.isX(s))
        checks.push({
          t:
            'This trip goes abroad. Check everyone’s passport and the visa rules for ' +
            ((this.geo(s.to) || {}).land || this.city(s.to).n) +
            ' before you pay.',
          icon: E,
          col: warn,
        });
      if (n > 1) checks.push({ t: 'Seats are together for ' + this.forAll(s) + '.', icon: T, col: good });
    }
    if (G.h) {
      const a = s.st.hotel;
      checks.push(
        lvl
          ? a.s === 'ok'
            ? { t: a.note + ', so nobody needs to climb stairs.', icon: T, col: good }
            : a.s === 'no'
              ? { t: a.note + '. Pick another stay.', icon: N, col: bad }
              : a.s === 'gone'
                ? { t: 'Step-free rooms need to be asked for again.', icon: W, col: warn }
                : { t: 'Step-free rooms are requested. Waiting for ' + G.h.n + '.', icon: W, col: warn }
          : { t: this.rooms(s) + (this.rooms(s) === 1 ? ' room fits ' : ' rooms fit ') + this.who(s) + '.', icon: T, col: good },
      );
    }
    if (G.r && G.r.p)
      checks.push({
        t: n > 3 && G.r.id === 'r1' ? 'The car seats all ' + n + ', with bags. The driver seat is not counted.' : G.r.note,
        icon: G.r.id === 'r1' ? T : E,
        col: G.r.id === 'r1' ? good : warn,
      });
    if (s.needs.veg) checks.push({ t: 'Vegetarian meals are noted with the airline and hotel.', icon: T, col: good });
    if (s.needs.chair)
      checks.push({ t: 'The airline has the wheelchair request for ' + (G.f ? G.f.out : 'departure') + '.', icon: T, col: good });
    const cut = this.add(s.dep, -3),
      by = this.short(cut);
    const fees =
      cut < '2026-12-25'
        ? [
            { k: 'Cancel before departure', v: this.inr(3000 * n) + ' for ' + this.forAll(s) },
            { k: 'Move dates before departure', v: this.inr(2500 * n) + ' plus any fare difference' },
            { k: 'After departure', v: 'No refund' },
          ]
        : [
            { k: 'Cancel by ' + by, v: this.inr(1500 * n) + ' for ' + this.forAll(s) },
            { k: 'Move dates by ' + by, v: this.inr(1000 * n) + ' plus any fare difference' },
            { k: 'After ' + by, v: 'No refund' },
          ];
    const last = s.step === 'review';
    const cur = s[{ flights: 'flight', stay: 'hotel', rides: 'ride' }[s.step]];
    let ctaText,
      cta,
      ctaOff = false,
      ctaNote = '';
    if (!last) {
      ctaText = 'Continue to ' + lab[seq[i + 1]].toLowerCase();
      ctaOff = !cur || riseOpen || !!no;
      cta = () => {
        this.setState({ step: seq[i + 1] });
        this.later(() => {
          if (this.root) this.root.scrollIntoView({ block: 'start' });
        }, 20);
      };
      ctaNote = no
        ? no === 'flight'
          ? 'Choose another flight before you continue.'
          : 'Choose a stay that works before you continue.'
        : riseOpen
          ? 'Choose what to do about the new fare first.'
          : waiting
            ? 'You can continue while we wait for the reply.'
            : cur
              ? ''
              : {
                  flights: 'Choose a flight to continue.',
                  stay: 'Choose a stay to continue.',
                  rides: 'Choose a ride to continue. “No ride” is fine too.',
                }[s.step];
    } else {
      const ok = this.allOk(s);
      ctaOff = !ok && !goneOpen;
      ctaText = goneOpen
        ? 'Ask for them again'
        : ok
          ? 'Pay ' + this.inr(tot)
          : waiting
            ? 'Waiting for ' + waiting + (waiting === 1 ? ' reply' : ' replies')
            : 'Finish your plan first';
      cta = () => (goneOpen ? this.again() : this.payOpen('review'));
      ctaNote = goneOpen
        ? 'You don’t pay anything until they reply.'
        : ok
          ? 'You choose how to pay next. The amount stays exactly the same.'
          : 'You can pay once every item is confirmed.';
    }
    const ctaKey = s.step + '|' + (cur || '') + '|' + waiting + '|' + (no || '') + riseOpen,
      ctaHit = ctaOff && s.ctaErr === ctaKey,
      ctaGo = cta;
    if (ctaOff) cta = () => this.setState({ ctaErr: ctaKey, nud: s.nud + 1 });
    else cta = ctaGo;
    const y = 2026,
      months = [0, 1].map((k) => {
        const f = new Date(y, 11 + s.calM + k, 1, 12);
        const len = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate();
        const cells = Array(f.getDay())
          .fill(0)
          .map(() => ({ d: '', off: true, bg: 'transparent', col: '#fff', w: 400, rad: '0' }));
        for (let q = 1; q <= len; q++) {
          const v = this.iso(new Date(f.getFullYear(), f.getMonth(), q, 12));
          const off = v < '2026-12-25',
            a = v === s.dep,
            b = v === s.ret,
            mid = s.ret && v > s.dep && v < s.ret;
          cells.push({
            d: q,
            off,
            w: a || b ? 900 : 400,
            col: off ? '#6B7684' : a || b ? '#fff' : '#0B1220',
            bg: a || b ? '#0A6FEB' : mid ? '#E3F0FF' : 'transparent',
            rad: a || b ? '12px' : '0',
            go: () => {
              if (s.pop === 'ret' && v > s.dep) this.setState(touch({ ret: v, type: 'round', pop: '', err: '' }));
              else
                this.setState(
                  touch({
                    calMsg:
                      s.pop === 'ret'
                        ? 'That is not after your departure, so we moved your departure to ' + this.short(v) + '. Now pick a return date.'
                        : '',
                    dep: v,
                    ret: s.ret && s.ret > v ? s.ret : '',
                    type: s.ret && s.ret > v ? 'round' : s.type,
                    pop: s.type === 'one' && s.pop === 'dep' && s.tab === 'flights' ? '' : 'ret',
                  }),
                );
            },
          });
        }
        return {
          label: this.mon(f.getMonth()) + ' ' + f.getFullYear(),
          heads: ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((t) => ({ t })),
          cells,
        };
      });
    const cqt = s.cq.trim().toLowerCase(),
      all = ['DEL', 'BOM', 'BLR', 'GOI', 'JAI', 'UDR', 'COK', 'SXR', 'IXL', 'VNS', 'ATQ', 'AGR'].concat(
        s.pop === 'from' || s.pop === 'to' ? Object.keys(this.tab()) : [],
      ),
      hay = (c) =>
        (
          this.city(c).n +
          ' ' +
          this.city(c).p +
          ' ' +
          ((this.geo(c) || {}).land || '') +
          ' ' +
          (this.info(c).st || '') +
          ' ' +
          ((this.tab()[c] || {}).re || '')
        ).toLowerCase();
    let near = cqt ? all.filter((c) => hay(c).includes(cqt)) : all;
    if (cqt && !near.length) {
      const m = this.mend(
        ' ' + cqt + ' ',
        this._R || (this._R = this.codes().map((c) => ({ id: c[0], re: new RegExp(c[1]), src: c[1], land: c[2] }))),
      );
      if (m) near = all.filter((c) => hay(c).includes(m.to));
    }
    const list = (k, other) =>
      near
        .filter((c) => c !== s[other])
        .map((c) => ({
          name: this.city(c).n,
          port: this.city(c).p + (this.tab()[c] ? ', ' + this.info(c).st : ''),
          go: () => this.setState(touch({ [k]: c, pop: '', cq: '' })),
        }));
    const dep = this.d(s.dep),
      ret = s.ret ? this.d(s.ret) : null,
      W7 = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const NV = [
      ['flights', 'Flights', 'f'],
      ['hotels', 'Hotels', 'h'],
      ['villas', 'Villas &\nHomestays', 'v'],
      ['holiday', 'Holiday\nPackages', 'p'],
      ['trains', 'Trains', 't'],
      ['buses', 'Buses', 'b'],
      ['cabs', 'Cabs', 'c'],
      ['tours', 'Tours &\nAttractions', 'o'],
      ['visa', 'Visa', 's'],
      ['forex', 'Forex Card\n& Currency', 'x'],
      ['insurance', 'Travel\nInsurance', 'i'],
    ];
    const k = s.know,
      f = (key, kk, v, on) => ({
        k: kk,
        v: on ? v : 'Not told yet',
        col: on ? '#0B1220' : '#5A6675',
        act: this.isBooked(s) ? '' : on ? 'Change' : 'Add',
        aria: (on ? 'Change ' : 'Add ') + kk.toLowerCase(),
        go: () => (key === 'dates' ? this.showCal() : this.ask(key)),
      });
    return {
      isHome: s.screen === 'home',
      isBuild: s.screen === 'build',
      isDone: s.screen === 'done',
      wishing: s.screen === 'wish',
      ai: s.ai,
      manual: !s.ai,
      showTypes: !s.ai && s.tab === 'flights',
      showHoliday: !s.ai && s.tab === 'holiday',
      swBg: s.ai ? '#0A6FEB' : '#8391A3',
      swX: s.ai ? 'translateX(22px) rotate(360deg)' : 'translateX(0px) rotate(0deg)',
      swO: s.ai ? 1 : 0,
      flip: () => {
        const on = !s.ai;
        this.setState({ ai: on, screen: 'home', pop: '' });
        if (on) this.later(() => this.open(), 260);
      },
      top: [
        ['l', 'List Your Property', 'Grow your business', '28px'],
        ['z', 'Introducing myBiz', 'Business Travel Solution', '34px'],
        ['tr', 'My Trips', 'Manage your bookings', '30px'],
        ['w', 'Wishlist', 'Save favourites', '24px'],
      ].map((x) => ({
        img: this.img(x[0]),
        a: x[1],
        b: x[0] === 'w' && s.wish.length ? s.wish.length + (s.wish.length === 1 ? ' saved trip' : ' saved trips') : x[2],
        h: x[3],
        ref:
          x[0] === 'w'
            ? (this.hr =
                this.hr ||
                ((el) => {
                  this.h1 = el;
                }))
            : (this.nr = this.nr || (() => {})),
        an: x[0] === 'w' && s.wish.length ? 'hb' + (s.wish.length % 2) : 'none',
        go:
          x[0] === 'w'
            ? set({ screen: 'wish', pop: '' })
            : x[0] === 'tr'
              ? () =>
                  s.booked
                    ? this.setState({ ...s.booked.snap, screen: 'done', ai: false })
                    : this.note('No booked trips yet', 'info', { b: 'A trip shows up here once you have paid.' })
              : X(x[1]),
      })),
      nav: NV.map((x) => {
        const on = s.tab === x[0];
        const live = x[0] === 'flights' || x[0] === 'holiday';
        return {
          label: x[1],
          on,
          img: this.img(on ? { f: 'bf', p: 'bp' }[x[2]] : 'n' + x[2]),
          w: on ? 900 : 400,
          col: on ? '#0057C8' : '#27303D',
          bar: on ? '#0A6FEB' : 'transparent',
          go: live
            ? set({ tab: x[0], pop: '', err: '', type: x[0] === 'holiday' ? 'round' : s.ret ? 'round' : 'one' })
            : X(x[1].replace('\n', ' ')),
        };
      }),
      types: [
        ['one', 'One Way'],
        ['round', 'Round Trip'],
        ['multi', 'Multi City'],
      ].map((x) => {
        const on = s.type === x[0];
        return {
          label: x[1],
          on,
          bg: on ? '#E3F0FF' : 'transparent',
          w: on ? 900 : 400,
          ring: on ? '5px solid #0A6FEB' : '1.5px solid #6B7684',
          go:
            x[0] === 'multi'
              ? X('Multi City')
              : () => this.setState(x[0] === 'one' ? touch({ type: 'one', ret: '' }) : { type: 'round', pop: s.ret ? '' : 'ret' }),
        };
      }),
      fromName: this.city(s.from).n,
      fromPort: this.city(s.from).p,
      toName: this.city(s.to).n,
      toPort: this.city(s.to).p,
      openFrom: set({ pop: 'from', cq: '' }),
      openTo: set({ pop: 'to', cq: '' }),
      openDep: set({ pop: 'dep', calMsg: '' }),
      openRet: set({ pop: 'ret', calMsg: '' }),
      openWho: set({ pop: 'who' }),
      openCabin: set({ pop: 'cabin' }),
      close: set({ pop: '' }),
      popFrom: s.pop === 'from',
      popTo: s.pop === 'to',
      popCal: s.pop === 'dep' || s.pop === 'ret',
      popWho: s.pop === 'who',
      popCabin: s.pop === 'cabin',
      popAny: !!s.pop,
      cq: s.cq,
      cqType: (e) => this.setState({ cq: e.target.value }),
      cqNone: !!cqt && !near.length,
      fromList: list('from', 'to'),
      toList: list('to', 'from'),
      swap: () => this.setState(touch({ from: s.to, to: s.from })),
      depD: dep.getDate(),
      depM: this.mon(dep.getMonth()) + "'" + String(dep.getFullYear()).slice(2),
      depW: W7[dep.getDay()],
      hasRet: !!ret,
      noRet: !ret,
      retD: ret ? ret.getDate() : '',
      retM: ret ? this.mon(ret.getMonth()) + "'" + String(ret.getFullYear()).slice(2) : '',
      nightsText: nt + (nt === 1 ? ' night' : ' nights'),
      retHint: s.err || 'Add a date to book a stay too',
      retCol: s.err ? bad : '#465364',
      months,
      retBg: s.err ? '#FDEAE6' : 'transparent',
      retRing: s.err ? 'inset 0 0 0 2px #C62F22' : 'none',
      retAn: s.err ? nudAn : 'none',
      calCol: s.calMsg ? '#7A4200' : s.err ? bad : '#0B1220',
      calHint: s.calMsg
        ? s.calMsg
        : s.pop === 'ret' && s.err
          ? 'Add your return date to search'
          : s.pop === 'ret'
            ? 'Choose your return date'
            : 'Choose your departure date',
      calBack: set({ calM: Math.max(0, s.calM - 1) }),
      calNext: set({ calM: Math.min(12, s.calM + 1) }),
      ppl: n,
      pplWord: n === 1 ? 'traveller' : 'travellers',
      whoErr: s.whoErr || (lap ? lapT : ''),
      whoCol: lap ? bad : '#465364',
      nudAn,
      formErr: s.pop ? '' : s.formErr,
      whoShort: lap ? 'Add an adult for each baby' : this.needsList(s)[0] ? this.who(s) + '. ' + this.needsList(s).join(', ') : this.who(s),
      whoText: this.who(s),
      forAll: this.forAll(s),
      steppers: [
        {
          a: 'Adults',
          b: '12 years and above',
          n: s.adults,
          less: 'Fewer adults',
          more: 'More adults',
          dec: () =>
            s.adults < 2
              ? this.setState({ whoErr: 'At least one adult has to travel.', nud: s.nud + 1 })
              : this.setState(touch({ adults: s.adults - 1 })),
          inc: () =>
            n > 8
              ? this.setState({ whoErr: 'One booking takes up to 9 travellers. For a bigger group, talk to a person.', nud: s.nud + 1 })
              : this.setState(touch({ adults: s.adults + 1 })),
        },
        {
          a: 'Children',
          b: 'Up to 11 years',
          n: s.kids.length,
          less: 'Fewer children',
          more: 'More children',
          dec: () => this.setState(touch({ kids: s.kids.slice(0, -1) })),
          inc: () =>
            n > 8
              ? this.setState({ whoErr: 'One booking takes up to 9 travellers. For a bigger group, talk to a person.', nud: s.nud + 1 })
              : this.setState(touch({ kids: s.kids.concat([4]) })),
        },
      ],
      ages: s.kids.map((a, q) => {
        const go = (d) => () => this.setState(touch({ kids: s.kids.map((z, j) => (j === q ? Math.min(11, Math.max(0, z + d)) : z)) }));
        return { label: 'Age of child ' + (q + 1), n: a === 0 ? 'Under 1' : a + (a === 1 ? ' year' : ' years'), dec: go(-1), inc: go(1) };
      }),
      needBtns: [
        ['stairs', 'No stairs'],
        ['chair', 'Wheelchair at airport'],
        ['veg', 'Vegetarian meals'],
      ].map((x) => ({
        label: x[1],
        on: !!s.needs[x[0]],
        bg: s.needs[x[0]] ? '#E3F0FF' : '#fff',
        bd: s.needs[x[0]] ? '#0A6FEB' : '#BCC8D6',
        go: () => this.setState(touch({ needs: { ...s.needs, [x[0]]: !s.needs[x[0]] } })),
      })),
      cabin: s.cabin,
      cabins: ['Economy', 'Premium economy', 'Business'].map((c) => ({ label: c, go: () => this.setState(touch({ cabin: c, pop: '' })) })),
      fares: [
        ['Regular', 'Regular fares'],
        ['Student', 'Extra baggage'],
        ['Armed Forces', 'Up to \u20B9600 off'],
        ['Senior Citizen', 'Up to \u20B9600 off'],
        ['Doctor and Nurses', 'Up to \u20B9600 off'],
      ].map((x) => {
        const on = s.special === x[0];
        return {
          a: x[0],
          b: x[1],
          on,
          bg: on ? '#E3F0FF' : '#fff',
          bd: on ? '#0A6FEB' : '#CBD5E0',
          col: on ? '#0050BA' : '#0B1220',
          go: set({ special: x[0] }),
        };
      }),
      fareNote:
        {
          Student: 'Carry your student ID. Without it, the airline can charge the regular fare.',
          'Armed Forces': 'Carry your service ID. Without it, the airline can charge the regular fare.',
          'Senior Citizen': 'Only travellers over 60 get this fare. Carry an ID that shows the date of birth.',
          'Doctor and Nurses': 'Carry your medical ID. Without it, the airline can charge the regular fare.',
        }[s.special] || '',
      pdp: s.pdp,
      pdpBg: s.pdp ? '#0A6FEB' : '#fff',
      togglePdp: set({ pdp: !s.pdp }),
      recent: () =>
        this.setState({
          ...touch({}),
          type: 'round',
          from: 'DEL',
          to: 'GOI',
          dep: '2027-01-20',
          ret: '2027-01-24',
          adults: 5,
          kids: [4],
          needs: { stairs: true },
          know: { from: true, to: true, dates: true, who: true, needs: true },
          spot: '',
          shot: '',
          err: '',
          pop: '',
        }),
      search: () => {
        if ((s.type === 'round' || s.tab === 'holiday') && !s.ret)
          return this.setState({
            err: 'Add your return date',
            formErr: 'Add your return date to see flights and stays.',
            nud: s.nud + 1,
            pop: 'ret',
            calMsg: '',
          });
        if (lap) return this.setState({ formErr: lapT, nud: s.nud + 1, pop: 'who' });
        if (this.cut('We can look for flights when your connection is back.')) return;
        this.setState({ screen: 'build', step: 'flights', pop: '', formErr: '' });
      },
      quick: [
        ['q1', 'Flight Status'],
        ['q2', 'Fast Track Immigration'],
        ['q3', 'Where2Go'],
        ['q4', 'Insurance'],
        ['q5', 'Explore International Flights'],
        ['q6', 'MICE'],
        ['q7', 'Gift Cards'],
      ].map((x) => ({ img: this.img(x[0]), label: x[1], go: X(x[1]) })),
      chatRef: (el) => {
        this.chat = el;
      },
      boxRef: (el) => {
        this.box = el;
      },
      typing: s.typed >= 0,
      busy: s.busy,
      dots: s.busy === 'typing',
      work: s.busy && s.busy !== 'typing' ? s.busy : '',
      paneRef: (el) => {
        if (!el || el === this.pane) return;
        this.pane = el;
        const has = (e) => e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files');
        el.addEventListener('dragover', (e) => {
          if (!has(e)) return;
          e.preventDefault();
          e.stopPropagation();
          if (!this.state.drag) this.setState({ drag: true });
        });
        el.addEventListener('dragleave', (e) => {
          if (!el.contains(e.relatedTarget)) this.setState({ drag: false });
        });
        el.addEventListener('drop', (e) => {
          if (!has(e)) return;
          e.preventDefault();
          e.stopPropagation();
          this.setState({ drag: false });
          this.attach(e.dataTransfer.files[0]);
        });
        el.addEventListener('paste', (e) => {
          const f = Array.from((e.clipboardData || {}).files || []).find((x) => /^image/.test(x.type));
          if (!f) return;
          e.preventDefault();
          e.stopPropagation();
          this.attach(f);
        });
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && this.state.sheet) {
            e.stopPropagation();
            this.setState({ sheet: false });
            if (this.box) this.box.focus();
          }
        });
      },
      fileRef: (el) => {
        if (!el || el === this.file) return;
        this.file = el;
        el.addEventListener('change', () => {
          const f = el.files && el.files[0];
          el.value = '';
          this.attach(f);
        });
      },
      browse: () => {
        if (this.file) this.file.click();
      },
      drag: s.drag,
      sheet: s.sheet,
      toggleSheet: () => this.setState({ sheet: !s.sheet, photoErr: '' }),
      closeSheet: set({ sheet: false }),
      photoErr: s.photoErr,
      hasPhoto: !!s.photo,
      photoSrc: s.photo ? s.photo.src : '',
      photoReady: !!(s.photo && s.photo.src),
      photoWait: !!(s.photo && !s.photo.src),
      dropPhoto: set({ photo: null }),
      sendOff: !!(s.photo && !s.photo.src),
      thumbs: this.samples().map((x) => ({
        src: 'assets/' + x.id,
        alt: x.alt,
        go: () => {
          this.setState({ sheet: false, photoErr: '', photo: { src: 'assets/' + x.id, key: x.key, name: '' } });
          if (!x.key)
            this.eye()
              .load()
              .catch(() => {});
          if (this.box) this.box.focus();
        },
      })),
      withPhoto: () => {
        this.setState({ ai: true, pop: '' });
        this.later(() => {
          this.open();
          this.setState({ sheet: true });
        }, 260);
      },
      hintText: s.photo
        ? 'Add a note, like “in February with my parents”'
        : s.stage
          ? 'Say which one, or ask about any of them'
          : s.flight && s.ask !== 'pay'
            ? 'Ask me anything, or tell me what to change'
            : {
                budget: 'Like “around 1 lakh”',
                pay: 'UPI, card, net banking or monthly',
                dates: 'Like “20 to 24 January” or “late February”',
                who: 'Like “me, my wife and our 4-year-old”',
                ages: 'Like “4 and 7”',
                needs: 'Like “my father can’t climb stairs”',
                from: 'Which city are you starting from?',
              }[s.ask] || 'Message Myra',
      stop: () => {
        this.setState({ busy: '', skel: false });
        this.say('Stopped, and nothing was booked. What would you like to change?');
      },
      draft: s.draft,
      type: (e) => this.setState({ draft: e.target.value }),
      submit: (e) => {
        e.preventDefault();
        this.send(this.state.draft);
      },
      person: () => this.person(),
      cal: this.calView(s),
      msgs: s.msgs.map((m, q) => {
        const after = s.msgs.slice(q + 1),
          end = q === s.msgs.length - 1,
          tp = end && s.typed >= 0 && m.who !== 'me',
          mt = !tp && m.match;
        const hc = end && !tp && !s.busy && m.chips.length > 0,
          nv = m.opts ? this.rowNav(m.opts, { flight: 'flight', hotel: 'stay', ride: 'car' }[m.opts]) : { on: false };
        return {
          ...m,
          nav: { ...nv, mb: nv.on && !hc ? '54px' : '0', pr: nv.on && hc ? '176px' : '0' },
          text: tp ? m.text.split(' ').slice(0, Math.max(1, s.typed)).join(' ') : m.text,
          hasText: !!m.text,
          fail: !!m.fail,
          op: m.fail ? 0.62 : 1,
          retry: () => this.resend(),
          img: m.img || '',
          bot: m.who === 'bot',
          exp: m.who === 'exp',
          side: m.who === 'me' ? 'flex-end' : 'stretch',
          bg: m.who === 'me' ? '#0A6FEB' : '#fff',
          col: m.who === 'me' ? '#fff' : '#0B1220',
          rad: m.who === 'me' ? '20px 20px 6px 20px' : '6px 20px 20px 20px',
          plan: !tp && !!m.plan && !s.msgs.slice(q + 1).some((z) => z.plan),
          match: mt
            ? {
                ...mt,
                label: mt.tag || (mt.sure ? 'Strong match' : 'Please check'),
                bg: mt.tag ? '#E3F0FF' : mt.sure ? '#DDF3E8' : '#FFF3DC',
                col: mt.tag ? '#0050BA' : mt.sure ? '#0B5B3B' : '#7A4200',
                icon: mt.sure || mt.tag ? T : E,
                why: mt.why.map((t) => ({ t })),
              }
            : null,
          opts: !tp && m.opts && !after.some((z) => z.opts === m.opts) ? this.optCards(m.opts) : null,
          sum: !tp && !!m.sum && !after.some((z) => z.sum) && G.f && !(s.booked && after.some((z) => z.book)),
          book: !tp && !!m.book && !!s.booked,
          cal: end && !tp && !s.busy && !!m.cal,
          hasChips: end && !tp && !s.busy && m.chips.length > 0,
        };
      }),
      facts: [
        {
          ...f('to', 'Route', this.city(s.from).n + ' to ' + this.city(s.to).n, k.to),
          note: k.to && s.spot ? s.spot + (s.shot ? ', from your photo' : '') : k.to && s.shot ? 'Chosen from your photo' : '',
          img: k.to ? s.shot : '',
        },
        f('dates', 'Dates', this.dates(s) + (nt ? ', ' + nt + ' nights' : ''), k.dates || (k.to && !!s.flight)),
        f(
          'who',
          'Travellers',
          this.who(s) + (s.kids.length ? (k.ages === false ? ', age to confirm' : ' aged ' + s.kids.join(', ')) : ''),
          k.who,
        ),
        f('needs', 'Needs', this.needsList(s).join(', ') || 'None', k.needs),
        f('budget', 'Budget', s.budget ? 'Up to ' + this.inr(s.budget) : 'No fixed budget', k.budget || !!s.budget),
      ].map((x) => ({ note: '', img: '', ...x })),
      items: items.map((x) => ({ photo: '', an: 'ppa', ...x, noPhoto: !x.photo })),
      hasItems: items.length > 0,
      empty: !items.length,
      compact: items.length > 0 && !last,
      total: this.inr(s.tv === null || s.tv === undefined ? tot : s.tv),
      each: n > 1 ? ' ' + this.inr(tot / n) + ' each.' : '',
      waitText: s.swap
        ? ''
        : this.isBooked(s)
          ? 'Booked and paid.'
          : !s.held && s.ai
            ? 'Picked so far. Nothing is held yet.'
            : goneOpen
              ? 'The hold has ended.'
              : this.allOk(s)
                ? 'Everything is confirmed.'
                : waiting
                  ? 'Waiting for ' + waiting + (waiting === 1 ? ' reply.' : ' replies.')
                  : 'One thing needs your answer.',
      toReview: jump('review'),
      goHome: set({ screen: 'home', pop: '' }),
      routeText: this.city(s.from).n + ' to ' + this.city(s.to).n,
      dateText: this.dates(s),
      steps: seq.map((x, q) => {
        const on = s.step === x,
          d = !!doneOf[x];
        return {
          label: lab[x],
          n: d && !on ? '\u2713' : q + 1,
          cur: on ? 'step' : 'false',
          bg: on ? '#fff' : 'transparent',
          col: on ? '#0B1220' : '#465364',
          nbg: on ? '#0A6FEB' : d ? '#DDF3E8' : '#DFE5EC',
          ncol: on ? '#fff' : d ? '#0B5B3B' : '#465364',
          go: set({ step: x }),
        };
      }),
      stepTitle: {
        flights: s.ret ? 'Choose your flights' : 'Choose your flight',
        stay: 'Choose your stay',
        rides: 'Choose your rides',
        review: 'Review your plan',
      }[s.step],
      stepSub: {
        flights: 'Best fit for your travellers first. Prices cover ' + this.forAll(s) + ', with taxes.',
        stay: lvl ? 'We ask each hotel about step-free rooms before you pay.' : 'Prices cover every room and night, with taxes.',
        rides: 'From the airport to your hotel, and back again.',
        review: 'Each item shows who confirmed it and when.',
      }[s.step],
      feeLine: fees[0].k + ': ' + fees[0].v + '.',
      listing: !last,
      reviewing: last,
      options,
      checks,
      fees,
      checkTitle: n > 1 ? 'Checked for your family' : 'Checked for you',
      riseOpen: riseOpen && s.screen === 'build',
      riseTitle: riseOpen ? 'The fare rose by ' + this.inr(s.rise.amt) : '',
      riseText: riseOpen ? G.f.air + ' replied with a new fare for ' + this.forAll(s) + '. Your total is now ' + this.inr(tot) + '.' : '',
      riseKeep: () => this.keepRise(),
      riseOther: set({ step: 'flights' }),
      goneOpen: goneOpen && s.screen === 'build',
      goneBtn: !last,
      again: () => this.again(),
      ctaCls: ctaOff ? 'of' : '',
      ctaCol: ctaHit ? bad : '#465364',
      ctaW: ctaHit ? 700 : 400,
      ctaAn: ctaHit ? nudAn : 'none',
      refused: !!no,
      refTitle: no ? s.st[no].by + (no === 'flight' ? ' has sold out' : ' said no') : '',
      refText:
        no === 'flight'
          ? s.st[no].note + '. Nothing was charged.'
          : no
            ? s.st[no].note + ', so it does not suit your family. Nothing was booked.'
            : '',
      refBtn: no === 'flight' ? 'See other flights' : 'Ask Palm Court House',
      refFix: () => {
        if (no === 'flight') return this.setState({ step: 'flights' });
        this.setState({ step: 'stay' });
        this.choose('hotel', 'h1');
      },
      hasLog: s.log.length > 0,
      log: s.log
        .slice(-4)
        .map((l, q, a) => ({
          t: l.t,
          d: (l.d < 0 ? '\u2212' : '+') + this.inr(Math.abs(l.d)),
          last: q === a.length - 1 && !!l.prev,
          undo: () => this.undo(),
        })),
      cta,
      ctaText,
      ctaOff,
      ctaNote,
      doneTitle: 'Your trip is booked',
      doneSub:
        (s.booked
          ? this.inr(s.booked.amt) +
            ' paid by ' +
            this.mName(s.booked.m) +
            ' at ' +
            s.booked.at +
            '. Your reference is ' +
            s.booked.ref +
            '. '
          : '') + 'Your family, the hotel and the driver all see this same record.',
      share: () => this.toastUp('Sharing is simulated in this prototype'),
      swapOpen: s.swap === 'open',
      swapShow: () =>
        G.r && G.r.id === 'r1' && n > 3
          ? (this.setState({ swap: 'open' }),
            this.note('Your car has changed', 'warn', { b: 'Goa Ride Partner needs your answer.', log: true, quiet: true }))
          : this.toastUp('This preview needs a trip with an 8-seater'),
      swapYes: () => {
        this.setState({ swap: 'yes' });
        this.note('Two sedans confirmed', 'ok', { b: 'The price stays the same, and everyone has a seat.', log: true });
      },
      swapNo: () => {
        this.setState({ swap: '' });
        this.note('Asking for another 8-seater', 'info', { b: 'You keep your booking while we look.', log: true });
      },
      restart: () => {
        this.timers.forEach(clearTimeout);
        this.setState({ ...this.base(), wish: s.wish, booked: s.booked, inbox: s.inbox, off: s.off });
      },
      toastTop: window.innerHeight > 1500 ? Math.max(0, (this.py || 0) - 420) + 'px' : s.off ? '76px' : '0px',
      toasts: s.toasts.map((x) => ({
        ...this.look2(x.kind),
        heart: x.kind === 'wish',
        t: x.t,
        b: x.b,
        act: x.act,
        pt: x.b || x.act ? '0px' : '6px',
        role: x.kind === 'err' ? 'alert' : 'status',
        cls: x.out ? 'tx' : 'ti',
        go: () => {
          this.drop(x.id);
          if (x.go) x.go();
        },
        close: () => this.drop(x.id),
      })),
      off: s.off,
      offAn: nudAn === 'none' ? 'e2' : nudAn,
      offBtn: s.offBusy ? 'Checking' : 'Try again',
      offTry: () => {
        if (!s.offBusy) this.offTry();
      },
      inboxOn: s.inboxOn,
      inboxHas: s.inbox.length > 0,
      inboxNone: !s.inbox.length,
      unread: s.inbox.filter((x) => !x.seen).length || '',
      bellAria: 'Notifications, ' + (s.inbox.filter((x) => !x.seen).length || 'none') + ' new',
      bellAn: s.inbox.some((x) => !x.seen) ? 'bl' + (s.inbox[0].id % 2) : 'none',
      toggleInbox: () => this.inboxFlip(),
      inboxClear: set({ inbox: [] }),
      tests: s.inboxOn ? this.tests() : [],
      inbox: s.inbox.map((x) => ({
        ...this.look2(x.kind),
        heart: x.kind === 'wish',
        t: x.t,
        b: x.b,
        at: x.at,
        act: x.act,
        row: x.seen ? 'transparent' : '#F1F7FF',
        go: () => {
          this.inboxFlip();
          if (x.go) x.go();
        },
      })),
      ...this.extra(s, { tot, G, n, nt, lvl, X, set, T, W, N, E, good, warn, bad, fees, items }),
    };
  }
}
