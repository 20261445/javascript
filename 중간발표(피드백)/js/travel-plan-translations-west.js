(function () {
  const translations = {
    en: {
      "United Kingdom": {
        name: "United Kingdom",
        title: "London Royal Landmarks and the Thames in 3 Days",
        season: "May–June · September",
        transport: "Underground · buses · suburban trains",
        route: [
          "See Westminster Abbey and Big Ben, then cross the river for a walk along the South Bank.",
          "Explore the Tower of London and walk from Tower Bridge to Borough Market.",
          "Visit the British Museum, then catch an evening show in Covent Garden.",
          "Walk by Buckingham Palace and through St James's Park, then visit the National Gallery.",
          "Take in the river views from the Greenwich Observatory, then return to central London by river bus.",
          "Visit the Natural History Museum in South Kensington and stroll through Hyde Park.",
          "Explore Portobello Road in Notting Hill and walk along the Little Venice canals."
        ],
        tip: "Plan museum reservations and West End show times first, then choose where to eat.",
        facts: { capital: "London", currency: "Pound sterling (GBP)", language: "English" }
      },
      France: {
        name: "France",
        title: "Paris, the Seine and Art Museums in 3 Days",
        season: "April–June · September–October",
        transport: "Metro · RER",
        route: [
          "See the Eiffel Tower from Trocadéro, then walk along the Seine to Pont Alexandre III.",
          "Choose the galleries you most want to see at the Louvre, then take a break in the Tuileries Garden.",
          "Explore Montmartre and the Sacré-Cœur Basilica, then have dinner on Rue des Abbesses.",
          "Visit Sainte-Chapelle on Île de la Cité, pass by Notre-Dame, and stroll through Le Marais.",
          "See the Impressionists at the Musée d'Orsay, then stop at a café in Saint-Germain.",
          "Take the RER to Versailles to visit the palace and gardens.",
          "Walk through the Latin Quarter between the Luxembourg Gardens and the Panthéon."
        ],
        tip: "The Louvre and Musée d'Orsay close on different days, so check opening days for your dates.",
        facts: { capital: "Paris", currency: "Euro (EUR)", language: "French" }
      },
      Italy: {
        name: "Italy",
        title: "Ancient Rome and Its Lanes in 3 Days",
        season: "April–May · September–October",
        transport: "Walking · metro · buses",
        route: [
          "Visit the Colosseum, then explore the Roman Forum and Palatine Hill along one route.",
          "Walk from the Pantheon to Piazza Navona, then visit the Trevi Fountain and Spanish Steps.",
          "Visit the Vatican Museums and St Peter's Square, then stroll across Ponte Sant'Angelo.",
          "Visit the Borghese Gallery, then look out over Piazza del Popolo from Pincian Hill.",
          "Have lunch at Campo de' Fiori market and explore the lanes of Trastevere.",
          "Explore the Appian Way Regional Park and the ruins of the Baths of Caracalla.",
          "See ancient Roman artifacts at the Capitoline Museums and Piazza del Campidoglio."
        ],
        tip: "Check timed-entry tickets for the Colosseum and Borghese Gallery in advance.",
        facts: { capital: "Rome", currency: "Euro (EUR)", language: "Italian" }
      },
      Germany: {
        name: "Germany",
        title: "Berlin Wall History and Art in 3 Days",
        season: "May–September",
        transport: "U-Bahn · S-Bahn · trams",
        route: [
          "Start at the Brandenburg Gate, pass the Reichstag exterior, and stroll through Tiergarten.",
          "Visit the Neues Museum on Museum Island, then walk by Berlin Cathedral and the Spree.",
          "Follow the East Side Gallery murals and cross the Oberbaum Bridge.",
          "Visit the Berlin Wall Memorial on Bernauer Straße and Mauerpark.",
          "See Charlottenburg Palace and its gardens, then explore Kurfürstendamm.",
          "Go to Potsdam to walk through Sanssouci Park and the Dutch Quarter.",
          "Visit the Jewish Museum, then dine around the Kreuzberg canal."
        ],
        tip: "Potsdam is in a different fare zone from central Berlin; check your ticket's coverage before traveling.",
        facts: { capital: "Berlin", currency: "Euro (EUR)", language: "German" }
      },
      Spain: {
        name: "Spain",
        title: "Madrid's Royal Palace and Art Walks in 3 Days",
        season: "April–May · September–October",
        transport: "Metro · suburban trains",
        route: [
          "Walk from Puerta del Sol through Plaza Mayor and Mercado de San Miguel, then visit the Royal Palace.",
          "See Spanish paintings at the Prado Museum and stroll through Retiro Park.",
          "Explore the Reina Sofía Museum and the lanes of the Las Letras district.",
          "Browse the shops on Gran Vía and watch the sunset at the Temple of Debod.",
          "Take a train to Toledo to visit its cathedral and stroll through the old town.",
          "Visit the Thyssen Museum, then see Plaza de Cibeles and the Alcalá Gate.",
          "Explore Segovia's aqueduct and Alcázar, then return to Madrid."
        ],
        tip: "For day trips to Toledo and Segovia, check return-train seats as well.",
        facts: { capital: "Madrid", currency: "Euro (EUR)", language: "Spanish" }
      },
      Portugal: {
        name: "Portugal",
        title: "Lisbon's Hills and Age of Discovery in 3 Days",
        season: "April–June · September–October",
        transport: "Trams · metro · suburban trains",
        route: [
          "Walk from Praça do Comércio through Baixa and around the Santa Justa Lift.",
          "Visit Jerónimos Monastery and the Monument to the Discoveries in Belém, and try a custard tart.",
          "Stroll through Alfama and to the Miradouro de Santa Luzia, then enjoy live fado in the evening.",
          "Take the train to Sintra to visit Pena Palace and the town center.",
          "Travel from Cais do Sodré to Cascais and walk along the beach and old harbor.",
          "See the tile displays at the National Azulejo Museum, then visit Graça Hill.",
          "Take the ferry to Cacilhas for views across the Tagus to Lisbon."
        ],
        tip: "You will need extra transport from Sintra station to the palaces, so leave a generous buffer before your entry time.",
        facts: { capital: "Lisbon", currency: "Euro (EUR)", language: "Portuguese" }
      },
      Switzerland: {
        name: "Switzerland",
        title: "Lake Zurich and Alpine Views in 3 Days",
        season: "June–September",
        transport: "Trams · trains · lake cruises",
        route: [
          "From the main station, walk up Lindenhof Hill and along the Limmat through the old town.",
          "Board a Lake Zurich cruise at Bürkliplatz, then stop at a lakeside café.",
          "Take the train up Uetliberg for views over the city and lake.",
          "Visit the Kunsthaus Zürich, then explore the lanes of Niederdorf.",
          "Take a day trip to Lucerne to see Chapel Bridge and the Lion Monument.",
          "Visit Rhine Falls and stroll through Schaffhausen's old town.",
          "Explore the shops at Viadukt in western Zurich and Josefwiese park."
        ],
        tip: "Save mountain-view outings for clearer days and visit museums when the weather is cloudy.",
        facts: { capital: "Bern", currency: "Swiss franc (CHF)", language: "German · French · Italian · Romansh" }
      },
      Netherlands: {
        name: "Netherlands",
        title: "Amsterdam Canals and Dutch Art in 3 Days",
        season: "April–May · September",
        transport: "Trams · walking · trains",
        route: [
          "Walk from Dam Square to the Jordaan and see the canal houses on a canal cruise.",
          "See Rembrandt's work at the Rijksmuseum, then stroll through Vondelpark.",
          "Visit the Van Gogh Museum and the Albert Cuyp Market in De Pijp.",
          "Visit the Anne Frank House with a reservation, then browse the Nine Streets.",
          "See the windmills, wooden houses, and workshops in Zaanse Schans.",
          "Take the ferry from Centraal Station to Noord for the film museum and waterfront.",
          "Take a day trip to Haarlem's Grote Markt and the Frans Hals Museum."
        ],
        tip: "Check official booking availability in advance for timed-entry museums and the Anne Frank House.",
        facts: { capital: "Amsterdam", currency: "Euro (EUR)", language: "Dutch" }
      },
      Austria: {
        name: "Austria",
        title: "Imperial Vienna and Classical Music in 3 Days",
        season: "April–June · September · December",
        transport: "Metro · trams · walking",
        route: [
          "Walk from St Stephen's Cathedral along Graben to the Hofburg Palace.",
          "Explore Schönbrunn Palace and its gardens, then look over the city from the Gloriette.",
          "See Klimt's work at the Upper Belvedere and visit Karlsplatz.",
          "Visit the Kunsthistorisches Museum, then relax at a café in MuseumsQuartier.",
          "Explore Naschmarkt and the Secession building, then attend an evening chamber concert.",
          "Follow the Danube Canal to see Hundertwasser House from outside and visit Prater park.",
          "Visit the musicians' graves at the Central Cemetery and Mozart's House in the city center."
        ],
        tip: "Many palaces use timed entry, so allow separate time for visits and travel to concert venues.",
        facts: { capital: "Vienna", currency: "Euro (EUR)", language: "German" }
      },
      Greece: {
        name: "Greece",
        title: "Ancient Temples and the Aegean in Athens in 3 Days",
        season: "April–May · September–October",
        transport: "Metro · trams · intercity buses",
        route: [
          "Visit the Acropolis and Parthenon early, then have lunch in the Plaka lanes.",
          "Visit the Acropolis Museum and stroll along the Dionysiou Areopagitou pedestrian street.",
          "Explore the Ancient Agora and Temple of Hephaestus, then browse Monastiraki Market.",
          "Visit the National Archaeological Museum and stroll through the National Garden near Syntagma Square.",
          "Take the tram to the coast at Faliro and walk around the yacht harbor.",
          "Take a day trip to Cape Sounion to see the Temple of Poseidon and coastal views.",
          "Walk through Kolonaki and take in the city from Lycabettus Hill."
        ],
        tip: "Visit exposed archaeological sites in the morning and schedule indoor museums for the hottest part of the day.",
        facts: { capital: "Athens", currency: "Euro (EUR)", language: "Greek" }
      },
      "United States": {
        name: "United States",
        title: "Manhattan and Brooklyn, New York, in 3 Days",
        season: "April–June · September–October",
        transport: "New York subway · buses · ferries",
        route: [
          "Pass through Grand Central Terminal and Bryant Park, then see Times Square at night.",
          "Walk through the southern end of Central Park, then visit the Metropolitan Museum of Art.",
          "Walk across the Brooklyn Bridge and enjoy Manhattan views from DUMBO and the waterfront park.",
          "Take a ferry from Battery Park to the Statue of Liberty and Ellis Island.",
          "Have lunch at Chelsea Market, then follow the High Line to Hudson Yards.",
          "Visit the Museum of Modern Art and Rockefeller Center, then see a Broadway show.",
          "Explore Washington Square Park and the music cafés of Greenwich Village."
        ],
        tip: "For the Statue of Liberty, check the departure pier and allow time for security screening.",
        facts: { capital: "Washington, D.C.", currency: "US dollar (USD)", language: "English" }
      },
      Canada: {
        name: "Canada",
        title: "Toronto, Lake Ontario and City Views in 3 Days",
        season: "May–June · September–October",
        transport: "Subway · streetcars · regional trains",
        route: [
          "From Union Station, visit the CN Tower observation deck and stroll along Harbourfront.",
          "Eat at St. Lawrence Market and explore the brick lanes of the Distillery District.",
          "Visit the Royal Ontario Museum, then relax at a café in Yorkville.",
          "Take a ferry to Toronto Islands and enjoy city views from the lakeshore.",
          "Visit the Canadian-side trails at Niagara Falls and the Table Rock viewing area.",
          "See the Art Gallery of Ontario and browse the vintage shops at Kensington Market.",
          "Explore Casa Loma's interiors and stroll through the gardens in High Park."
        ],
        tip: "Check seasonal ferry schedules to the islands, including the return sailing.",
        facts: { capital: "Ottawa", currency: "Canadian dollar (CAD)", language: "English · French" }
      },
      Mexico: {
        name: "Mexico",
        title: "Mexico City's Murals and Aztec Heritage in 3 Days",
        season: "February–April · November",
        transport: "Metro · Metrobús",
        route: [
          "See Zócalo Square and the cathedral exterior, then visit the Templo Mayor Museum.",
          "Visit the National Museum of Anthropology and Chapultepec Castle in Chapultepec Park.",
          "Visit the Frida Kahlo Museum in Coyoacán and try tostadas at the market.",
          "Explore Teotihuacan, including the Pyramid of the Sun and Avenue of the Dead.",
          "Stroll past the cafés of Roma Norte and through Parque México in Condesa.",
          "Take a traditional boat along the canals of Xochimilco and see its floating gardens.",
          "Visit the murals in the Palace of Fine Arts and walk through Alameda Central."
        ],
        tip: "Check the Frida Kahlo Museum's timed-entry availability in advance and plan around your Coyoacán visit.",
        facts: { capital: "Mexico City", currency: "Mexican peso (MXN)", language: "Spanish · Indigenous languages" }
      },
      "Costa Rica": {
        name: "Costa Rica",
        title: "San José's Downtown and Coffee Farms in 3 Days",
        season: "December–April",
        transport: "City buses · regional shuttles",
        route: [
          "Visit the National Theatre and Plaza de la Cultura, then try a local set meal at the Central Market.",
          "Visit the National Museum and Jade Museum, then stroll through Democracy Square.",
          "Tour a Central Valley coffee farm to learn about cultivation and taste the beans.",
          "Visit the Basilica of Our Lady of the Angels in Cartago and the Lankester Botanical Garden.",
          "Check whether Poás Volcano National Park is open and join a visit to its viewpoint.",
          "Stroll through La Sabana Park and visit the Costa Rican Art Museum.",
          "Explore the cafés in Barrio Escalante and historic buildings near San José's national parks."
        ],
        tip: "Confirm the pickup point for excursions outside the city; during the rainy season, plan outdoor activities for the morning.",
        facts: { capital: "San José", currency: "Costa Rican colón (CRC)", language: "Spanish" }
      },
      Peru: {
        name: "Peru",
        title: "Lima's Pacific Coast and Historic Center in 3 Days",
        season: "December–April",
        transport: "Metropolitano · ride-hailing",
        route: [
          "Explore Plaza Mayor and Lima Cathedral, then visit the Monastery of San Francisco.",
          "Walk along the coastal cliffs from Miraflores' Parque del Amor to Larcomar.",
          "See the Bridge of Sighs and murals in Barranco, then stop at a local café.",
          "See ancient ceramics in the galleries and garden of the Larco Museum in Pueblo Libre.",
          "Take a guided tour of Huaca Pucllana, then sample fruit at Surquillo Market.",
          "Take a day trip to the Pachacamac archaeological site and its on-site museum.",
          "Visit the Lima Art Museum and stroll around Parque de la Exposición."
        ],
        tip: "If coastal mist is heavy, swap the viewpoint walk for a museum visit.",
        facts: { capital: "Lima", currency: "Sol (PEN)", language: "Spanish · Quechua · Aymara" }
      },
      Colombia: {
        name: "Colombia",
        title: "Andean Views and the Gold Museum in Bogotá in 3 Days",
        season: "December–February · July–August",
        transport: "TransMilenio · pre-booked cars",
        route: [
          "Explore Plaza Bolívar and the Botero Museum in La Candelaria.",
          "Visit the Gold Museum, then see San Francisco Church and Santander Park.",
          "On a clear day, take the cable car up to Monserrate for views over the city.",
          "Browse the craft shops around the lanes and plaza in Usaquén.",
          "Take a day trip to Zipaquirá's Salt Cathedral and the town's main square.",
          "Stroll through Bogotá Botanical Garden and Simón Bolívar Metropolitan Park.",
          "Visit the National Museum and the restaurants of La Macarena."
        ],
        tip: "Plan Monserrate for a clear morning and check whether the cable car is operating.",
        facts: { capital: "Bogotá", currency: "Colombian peso (COP)", language: "Spanish" }
      },
      Brazil: {
        name: "Brazil",
        title: "São Paulo's Art and Food in 3 Days",
        season: "April–June · August–September",
        transport: "Metro · commuter rail · ride-hailing",
        route: [
          "Walk along Avenida Paulista and visit the São Paulo Museum of Art and Trianon Park.",
          "Explore the lake and Oscar Niemeyer buildings in Ibirapuera Park.",
          "See the Beco do Batman murals and visit cafés in Vila Madalena.",
          "Explore the Japanese shops and restaurants around Liberdade Square.",
          "See Brazilian paintings at the Pinacoteca and visit the Museum of the Portuguese Language.",
          "Visit the fruit stalls at the Municipal Market and see the area around São Bento Monastery during the day.",
          "Visit the Butantan Institute museum and stroll through Vila Lobos Park."
        ],
        tip: "The city is large, so group attractions near the same metro line on the same day.",
        facts: { capital: "Brasília", currency: "Brazilian real (BRL)", language: "Portuguese" }
      },
      Argentina: {
        name: "Argentina",
        title: "Tango and Portside History in Buenos Aires in 3 Days",
        season: "March–May · September–November",
        transport: "Subte metro · buses",
        route: [
          "See the exterior of Casa Rosada at Plaza de Mayo, then stroll along the Puerto Madero waterfront.",
          "Explore San Telmo Market and Plaza Dorrego, then see a tango show in the evening.",
          "Visit Recoleta Cemetery and the National Museum of Fine Arts, then see Floralis Genérica.",
          "See the colorful houses and museums of La Boca's Caminito in daylight.",
          "Walk through the Palermo Rose Garden and Japanese Garden, then relax at a café.",
          "Take a train from Retiro to Tigre and board a cruise through the delta.",
          "Take a guided tour of Teatro Colón and visit El Ateneo Grand Splendid bookstore."
        ],
        tip: "If you want to see the San Telmo street market, schedule your visit for a Sunday.",
        facts: { capital: "Buenos Aires", currency: "Argentine peso (ARS)", language: "Spanish" }
      },
      Chile: {
        name: "Chile",
        title: "Andes Views and City Vistas in Santiago in 3 Days",
        season: "March–April · October–November",
        transport: "Metro · buses · regional tours",
        route: [
          "Walk through Plaza de Armas and by the cathedral, then see La Moneda Palace from outside.",
          "Look over the city from San Cristóbal Hill, then stroll through Bellavista.",
          "Walk between Santa Lucía Hill and the lanes of Lastarria.",
          "Visit the Chilean Museum of Pre-Columbian Art and the Central Market.",
          "Explore the murals on Cerro Alegre and Cerro Concepción in Valparaíso.",
          "Take a guided tour of vineyards and winery facilities in the Maipo Valley.",
          "Visit Bicentenario Park in Vitacura and the cafés of Providencia."
        ],
        tip: "Choose a clear day for the best Andes views from the San Cristóbal lookout.",
        facts: { capital: "Santiago", currency: "Chilean peso (CLP)", language: "Spanish" }
      },
      Uruguay: {
        name: "Uruguay",
        title: "Montevideo's Harbor and Rambla in 3 Days",
        season: "November–March",
        transport: "City buses · walking · intercity buses",
        route: [
          "Enter Ciudad Vieja from Independence Square and visit Solís Theatre and the cathedral.",
          "Try wood-fired barbecue at the port market and visit the Carnival Museum.",
          "Walk the Rambla along Pocitos Beach and take a photo at the Montevideo sign.",
          "Explore Rodó Park and the National Museum of Visual Arts, then relax by the lake.",
          "Take a day trip to Colonia del Sacramento to see its lighthouse and Portuguese-style cobbled lanes.",
          "Visit the botanical garden and Blanes Museum in Prado.",
          "Visit the Sunday market at Tristán Narvaja or the Mercado Agrícola food market on a weekday."
        ],
        tip: "Colonia is a relatively long trip each way, so arrange your return bus in advance.",
        facts: { capital: "Montevideo", currency: "Uruguayan peso (UYU)", language: "Spanish" }
      }
    },
    zh: {
        "United Kingdom": {
          name: "英国",
          title: "伦敦王室地标与泰晤士河三日游",
          season: "5月至6月 · 9月",
          transport: "地铁 · 公交车 · 郊区火车",
          route: [
            "参观威斯敏斯特教堂和大本钟，过桥后沿南岸漫步。",
            "游览伦敦塔，从塔桥步行至博罗市场。",
            "参观大英博物馆，晚上在考文特花园看演出。",
            "经过白金汉宫并漫步圣詹姆斯公园，随后参观国家美术馆。",
            "在格林尼治天文台俯瞰泰晤士河，然后乘水上巴士返回市中心。",
            "参观南肯辛顿的自然历史博物馆，再漫步海德公园。",
            "逛诺丁山的波多贝罗路，沿小威尼斯运河散步。"
          ],
          tip: "先安排博物馆预约和西区演出时间，再选择用餐地点。",
          facts: { capital: "伦敦", currency: "英镑（GBP）", language: "英语" }
        },
        France: {
          name: "法国",
          title: "巴黎塞纳河与美术馆三日游",
          season: "4月至6月 · 9月至10月",
          transport: "地铁 · RER郊区快线",
          route: [
            "从夏乐宫眺望埃菲尔铁塔，沿塞纳河步行至亚历山大三世桥。",
            "在卢浮宫挑选感兴趣的展厅参观，再到杜乐丽花园休息。",
            "游览蒙马特高地和圣心大教堂，晚上在阿贝斯街用餐。",
            "参观西岱岛上的圣礼拜堂，经过巴黎圣母院后漫步玛黑区。",
            "在奥赛博物馆欣赏印象派作品，再到圣日耳曼咖啡馆小坐。",
            "乘RER前往凡尔赛，参观宫殿和花园。",
            "步行游览拉丁区，连接卢森堡公园与先贤祠。"
          ],
          tip: "卢浮宫和奥赛博物馆的闭馆日不同，请按日期确认开放时间。",
          facts: { capital: "巴黎", currency: "欧元（EUR）", language: "法语" }
        },
        Italy: {
          name: "意大利",
          title: "罗马古迹与巷弄三日游",
          season: "4月至5月 · 9月至10月",
          transport: "步行 · 地铁 · 公交车",
          route: [
            "参观斗兽场，再沿同一条路线游览古罗马广场和帕拉蒂尼山。",
            "从万神殿步行至纳沃纳广场，再游览特莱维喷泉和西班牙广场。",
            "参观梵蒂冈博物馆和圣彼得广场，然后漫步圣天使桥。",
            "参观博尔盖塞美术馆，再到品丘山俯瞰人民广场。",
            "在鲜花广场市场用午餐，探索特拉斯提弗列的巷弄。",
            "游览阿皮亚古道地区公园和卡拉卡拉浴场遗址。",
            "在卡比托利欧博物馆和市政广场欣赏古罗马文物。"
          ],
          tip: "请提前确认斗兽场和博尔盖塞美术馆的预约时段门票。",
          facts: { capital: "罗马", currency: "欧元（EUR）", language: "意大利语" }
        },
        Germany: {
          name: "德国",
          title: "柏林墙历史与艺术三日游",
          season: "5月至9月",
          transport: "U-Bahn地铁 · S-Bahn城市快铁 · 有轨电车",
          route: [
            "从勃兰登堡门出发，经过国会大厦外观并漫步蒂尔加滕公园。",
            "参观博物馆岛上的新博物馆，再沿柏林大教堂和施普雷河散步。",
            "沿东边画廊欣赏壁画，穿过奥伯鲍姆桥。",
            "参观伯瑙尔街柏林墙纪念馆和毛尔公园。",
            "游览夏洛滕堡宫及花园，再逛库达姆大街。",
            "前往波茨坦，漫步无忧宫公园和荷兰区。",
            "参观犹太博物馆，随后在克罗伊茨贝格运河附近用餐。"
          ],
          tip: "波茨坦与柏林市中心属于不同的交通票区，出行前请确认车票覆盖范围。",
          facts: { capital: "柏林", currency: "欧元（EUR）", language: "德语" }
        },
        Spain: {
          name: "西班牙",
          title: "马德里王宫与艺术漫步三日游",
          season: "4月至5月 · 9月至10月",
          transport: "地铁 · 郊区火车",
          route: [
            "从太阳门广场步行经过马约尔广场和圣米格尔市场，再参观王宫。",
            "在普拉多博物馆欣赏西班牙绘画，并漫步丽池公园。",
            "游览索菲亚王后艺术中心和拉斯莱特拉斯街区巷弄。",
            "逛格兰大道商店，在德波神庙欣赏日落。",
            "乘火车前往托莱多，参观大教堂并漫步老城区。",
            "参观提森-博内米萨博物馆，再游览西贝莱斯广场和阿尔卡拉门。",
            "游览塞哥维亚水道桥和城堡，然后返回马德里。"
          ],
          tip: "托莱多和塞哥维亚一日游也请提前确认返程列车座位。",
          facts: { capital: "马德里", currency: "欧元（EUR）", language: "西班牙语" }
        },
        Portugal: {
          name: "葡萄牙",
          title: "里斯本山城与大航海时代遗迹三日游",
          season: "4月至6月 · 9月至10月",
          transport: "有轨电车 · 地铁 · 郊区火车",
          route: [
            "从商业广场穿过下城，漫步至圣胡斯塔升降机附近。",
            "参观贝伦区的热罗尼莫斯修道院和大发现纪念碑，再品尝葡式蛋挞。",
            "漫步阿尔法玛巷弄和圣卢西亚观景台，晚上欣赏法多现场演出。",
            "乘火车前往辛特拉，参观佩纳宫和镇中心。",
            "从索德雷码头前往卡斯凯什，沿海滩和旧港漫步。",
            "在国家瓷砖博物馆欣赏瓷砖装饰，再前往格拉萨山。",
            "乘渡轮前往卡西利亚斯，隔着特茹河欣赏里斯本全景。"
          ],
          tip: "从辛特拉车站到宫殿还需额外交通，请为预约入场预留充足时间。",
          facts: { capital: "里斯本", currency: "欧元（EUR）", language: "葡萄牙语" }
        },
        Switzerland: {
          name: "瑞士",
          title: "苏黎世湖与阿尔卑斯山景三日游",
          season: "6月至9月",
          transport: "有轨电车 · 火车 · 湖上游船",
          route: [
            "从中央车站前往林登霍夫山，再沿利马特河漫步老城区。",
            "在布尔克利广场乘船游览苏黎世湖，然后到湖畔咖啡馆小坐。",
            "乘火车登上于特利山，俯瞰城市与湖泊。",
            "参观苏黎世美术馆，再探索尼德道夫巷弄。",
            "一日游卢塞恩，参观卡佩尔桥和狮子纪念碑。",
            "游览莱茵瀑布，并漫步沙夫豪森老城区。",
            "逛苏黎世西区高架桥商店和约瑟夫草地公园。"
          ],
          tip: "将山景行程安排在晴朗的日子，阴天则可改去美术馆。",
          facts: { capital: "伯尔尼", currency: "瑞士法郎（CHF）", language: "德语 · 法语 · 意大利语 · 罗曼什语" }
        },
        Netherlands: {
          name: "荷兰",
          title: "阿姆斯特丹运河与荷兰绘画三日游",
          season: "4月至5月 · 9月",
          transport: "有轨电车 · 步行 · 火车",
          route: [
            "从水坝广场步行至约旦区，乘运河游船欣赏水上民居。",
            "在国立博物馆欣赏伦勃朗作品，再漫步冯德尔公园。",
            "参观梵高博物馆和德派普的阿尔伯特·凯普市场。",
            "预约参观安妮·弗兰克之家，再逛九街商业区。",
            "在赞瑟斯汉斯风车村欣赏木屋和工坊。",
            "从中央车站乘渡轮前往北区，参观电影博物馆并漫步河岸。",
            "一日游哈勒姆，游览大广场和弗兰斯·哈尔斯博物馆。"
          ],
          tip: "请提前通过官方渠道确认需预约时段的博物馆和安妮·弗兰克之家是否有票。",
          facts: { capital: "阿姆斯特丹", currency: "欧元（EUR）", language: "荷兰语" }
        },
        Austria: {
          name: "奥地利",
          title: "维也纳皇室遗产与古典音乐三日游",
          season: "4月至6月 · 9月 · 12月",
          transport: "地铁 · 有轨电车 · 步行",
          route: [
            "从圣斯蒂芬大教堂沿格拉本大街步行至霍夫堡皇宫。",
            "游览美泉宫及花园，再从凯旋门眺望城市。",
            "在上美景宫欣赏克里姆特作品，然后前往卡尔广场。",
            "参观艺术史博物馆，再到博物馆区咖啡馆休息。",
            "逛纳旭市场和维也纳分离派展览馆，晚上欣赏室内乐演出。",
            "沿多瑙河运河前行，从外部参观百水公寓，再游览普拉特公园。",
            "参观中央公墓的音乐家墓区和市中心的莫扎特故居。"
          ],
          tip: "宫殿多采用分时入场，请分别预留参观时间和前往演出场馆的交通时间。",
          facts: { capital: "维也纳", currency: "欧元（EUR）", language: "德语" }
        },
        Greece: {
          name: "希腊",
          title: "雅典古代神庙与爱琴海三日游",
          season: "4月至5月 · 9月至10月",
          transport: "地铁 · 有轨电车 · 城际巴士",
          route: [
            "清早参观雅典卫城和帕特农神庙，再到普拉卡巷弄用午餐。",
            "参观卫城博物馆，沿狄俄尼索·阿雷奥帕吉图步行街漫步。",
            "游览古市集和赫淮斯托斯神庙，再逛莫纳斯提拉奇市场。",
            "参观国家考古博物馆，并漫步宪法广场附近的国家花园。",
            "乘有轨电车前往法里罗海岸，漫步游艇港周边。",
            "一日游苏尼翁角，参观波塞冬神庙并欣赏海岸风景。",
            "漫步科洛纳基区，从吕卡维多斯山俯瞰雅典全景。"
          ],
          tip: "上午游览遮荫少的古迹，中午最热时段安排室内博物馆。",
          facts: { capital: "雅典", currency: "欧元（EUR）", language: "希腊语" }
        },
        "United States": {
          name: "美国",
          title: "纽约曼哈顿与布鲁克林三日游",
          season: "4月至6月 · 9月至10月",
          transport: "纽约地铁 · 公交车 · 渡轮",
          route: [
            "经过中央车站和布莱恩特公园，晚上欣赏时代广场夜景。",
            "漫步中央公园南侧，然后参观大都会艺术博物馆。",
            "步行穿过布鲁克林大桥，在DUMBO和滨河公园眺望曼哈顿。",
            "从炮台公园乘渡轮前往自由女神像和埃利斯岛。",
            "在切尔西市场用午餐，再沿高线公园前往哈德逊园区。",
            "参观现代艺术博物馆和洛克菲勒中心，晚上看百老汇演出。",
            "游览华盛顿广场公园和格林尼治村的音乐咖啡馆。"
          ],
          tip: "游览自由女神像前请确认乘船码头，并为安检排队留出时间。",
          facts: { capital: "华盛顿哥伦比亚特区", currency: "美元（USD）", language: "英语" }
        },
        Canada: {
          name: "加拿大",
          title: "多伦多安大略湖与城市风光三日游",
          season: "5月至6月 · 9月至10月",
          transport: "地铁 · 有轨电车 · 区域列车",
          route: [
            "从联合车站前往加拿大国家电视塔观景台，再漫步港湾前区。",
            "在圣劳伦斯市场用餐，探索酿酒厂历史区的砖砌小巷。",
            "参观皇家安大略博物馆，再到约克维尔咖啡馆休息。",
            "乘渡轮前往多伦多群岛，在湖畔欣赏市区景色。",
            "游览尼亚加拉瀑布加拿大一侧的步道和桌岩观景区。",
            "参观安大略美术馆，逛肯辛顿市场的古着商店。",
            "参观卡萨罗马内部，再漫步海柏公园花园。"
          ],
          tip: "请确认前往岛屿的季节性渡轮时刻，包括返程船班。",
          facts: { capital: "渥太华", currency: "加拿大元（CAD）", language: "英语 · 法语" }
        },
        Mexico: {
          name: "墨西哥",
          title: "墨西哥城壁画与阿兹特克遗产三日游",
          season: "2月至4月 · 11月",
          transport: "地铁 · 快速公交（Metrobús）",
          route: [
            "游览宪法广场和大教堂外观，再参观大神庙博物馆。",
            "在查普尔特佩克公园参观国家人类学博物馆和城堡。",
            "参观科约阿坎的弗里达·卡罗博物馆，并在市场品尝托斯塔达。",
            "游览特奥蒂瓦坎遗址，包括太阳金字塔和亡者大道。",
            "漫步罗马北区咖啡馆和康德萨的墨西哥公园。",
            "乘传统彩船游览索奇米尔科运河，欣赏水上花园风光。",
            "参观美术宫壁画，再游览中央阿拉米达公园。"
          ],
          tip: "请提前确认弗里达·卡罗博物馆的预约时段，并配合科约阿坎行程安排。",
          facts: { capital: "墨西哥城", currency: "墨西哥比索（MXN）", language: "西班牙语 · 原住民语言" }
        },
        "Costa Rica": {
          name: "哥斯达黎加",
          title: "圣何塞市中心与咖啡农场三日游",
          season: "12月至4月",
          transport: "市内公交车 · 城郊接驳车",
          route: [
            "游览国家剧院和文化广场，再到中央市场品尝当地套餐。",
            "参观国家博物馆和玉器博物馆，随后漫步民主广场。",
            "参观中央谷地咖啡农场，了解种植过程并品尝咖啡豆。",
            "参观卡塔戈的天使圣母大教堂和兰克斯特植物园。",
            "确认波阿斯火山国家公园是否开放，再参加观景台行程。",
            "漫步萨瓦纳公园并参观哥斯达黎加艺术博物馆。",
            "逛埃斯卡兰特街区的咖啡馆和圣何塞国家公园附近的历史建筑。"
          ],
          tip: "请确认城郊行程的圣何塞接送地点；雨季尽量把户外活动安排在上午。",
          facts: { capital: "圣何塞", currency: "哥斯达黎加科朗（CRC）", language: "西班牙语" }
        },
        Peru: {
          name: "秘鲁",
          title: "利马太平洋海岸与历史中心三日游",
          season: "12月至4月",
          transport: "Metropolitano快速公交 · 网约车",
          route: [
            "游览马约尔广场和利马大教堂，再参观圣弗朗西斯科修道院。",
            "从米拉弗洛雷斯爱情公园沿海岸悬崖步行至拉尔科马尔。",
            "游览巴兰科的叹息桥和壁画，再到当地咖啡馆小坐。",
            "在普韦布洛利布雷的拉尔科博物馆展厅和花园欣赏古代陶器。",
            "参加瓦卡普克亚纳遗址导览，再到苏尔基约市场品尝水果。",
            "前往帕查卡马克遗址及现场博物馆一日游。",
            "参观利马艺术博物馆，漫步展览公园周边。"
          ],
          tip: "海岸雾气较浓时，可以把观景步行与博物馆行程对调。",
          facts: { capital: "利马", currency: "索尔（PEN）", language: "西班牙语 · 克丘亚语 · 艾马拉语" }
        },
        Colombia: {
          name: "哥伦比亚",
          title: "波哥大安第斯山景与黄金博物馆三日游",
          season: "12月至2月 · 7月至8月",
          transport: "TransMilenio快速公交 · 预约车辆",
          route: [
            "漫步拉坎德拉里亚区的玻利瓦尔广场和博特罗博物馆。",
            "参观黄金博物馆，再游览圣弗朗西斯科教堂和桑坦德公园。",
            "天气晴朗时乘缆车登上蒙塞拉特山观景台，俯瞰市区。",
            "逛乌萨肯巷弄和广场周边的手工艺品店。",
            "一日游锡帕基拉盐教堂和小镇中心广场。",
            "漫步波哥大植物园和西蒙·玻利瓦尔大都会公园。",
            "参观国家博物馆和拉马卡雷纳街区的餐馆。"
          ],
          tip: "尽量安排在晴朗的上午游览蒙塞拉特山，并确认缆车是否运行。",
          facts: { capital: "波哥大", currency: "哥伦比亚比索（COP）", language: "西班牙语" }
        },
        Brazil: {
          name: "巴西",
          title: "圣保罗艺术与美食三日游",
          season: "4月至6月 · 8月至9月",
          transport: "地铁 · 城市铁路 · 网约车",
          route: [
            "漫步保利斯塔大道，参观圣保罗艺术博物馆和特里亚农公园。",
            "游览伊比拉布埃拉公园的湖泊和奥斯卡·尼迈耶设计的建筑。",
            "欣赏维拉马达莱纳蝙蝠巷壁画，再到咖啡馆小坐。",
            "逛自由广场周边的日本商店和餐馆。",
            "在皮纳科特卡欣赏巴西绘画，并参观葡萄牙语博物馆。",
            "白天逛市立市场水果摊和圣本笃修道院周边。",
            "参观布坦坦研究所博物馆，再漫步维拉洛博斯公园。"
          ],
          tip: "圣保罗市区范围很大，请把同一地铁线路附近的景点安排在同一天。",
          facts: { capital: "巴西利亚", currency: "巴西雷亚尔（BRL）", language: "葡萄牙语" }
        },
        Argentina: {
          name: "阿根廷",
          title: "布宜诺斯艾利斯探戈与港口记忆三日游",
          season: "3月至5月 · 9月至11月",
          transport: "Subte地铁 · 公交车",
          route: [
            "在五月广场欣赏玫瑰宫外观，再沿马德罗港滨水区漫步。",
            "游览圣特尔莫市场和多雷戈广场，晚上观看探戈演出。",
            "参观雷科莱塔公墓和国家美术博物馆，再看花卉雕塑。",
            "白天游览博卡区卡米尼托的彩色房屋和博物馆。",
            "漫步巴勒莫玫瑰园和日本庭园，再到咖啡馆休息。",
            "从雷蒂罗车站乘火车前往蒂格雷，搭乘三角洲游船。",
            "参加科隆剧院导览并参观雅典人书店。"
          ],
          tip: "如果想逛圣特尔莫街头集市，请把该行程安排在星期日。",
          facts: { capital: "布宜诺斯艾利斯", currency: "阿根廷比索（ARS）", language: "西班牙语" }
        },
        Chile: {
          name: "智利",
          title: "圣地亚哥安第斯山景与城市观景三日游",
          season: "3月至4月 · 10月至11月",
          transport: "地铁 · 公交车 · 城郊行程",
          route: [
            "经过武器广场和大教堂，再从外部参观拉莫内达宫。",
            "从圣克里斯托瓦尔山俯瞰市区，再漫步贝拉维斯塔街区。",
            "步行连接圣卢西亚山和拉斯塔里亚巷弄。",
            "参观智利前哥伦布艺术博物馆和中央市场。",
            "探索瓦尔帕莱索阿莱格雷山和康塞普西翁山的壁画。",
            "参加迈坡谷葡萄园和酿酒设施导览。",
            "游览维塔库拉的双百年公园和普罗维登西亚咖啡街。"
          ],
          tip: "选择晴朗的日子登上圣克里斯托瓦尔山观景台，安第斯山脉会更清晰。",
          facts: { capital: "圣地亚哥", currency: "智利比索（CLP）", language: "西班牙语" }
        },
        Uruguay: {
          name: "乌拉圭",
          title: "蒙得维的亚港口与海滨大道三日游",
          season: "11月至3月",
          transport: "市内公交车 · 步行 · 城际巴士",
          route: [
            "从独立广场进入老城区，参观索利斯剧院和大教堂。",
            "在港口市场品尝柴火烤肉，并参观狂欢节博物馆。",
            "沿波西托斯海滩的海滨大道散步，在蒙得维的亚标志处拍照。",
            "游览罗多公园和国家视觉艺术博物馆，再在湖边休息。",
            "一日游科洛尼亚-德尔萨克拉门托，参观灯塔并漫步葡萄牙风格的鹅卵石街道。",
            "参观普拉多区植物园和布拉内斯博物馆。",
            "星期日逛特里斯坦·纳尔瓦哈集市，或平日前往农业市场。"
          ],
          tip: "前往科洛尼亚单程耗时较长，请提前安排返程巴士。",
          facts: { capital: "蒙得维的亚", currency: "乌拉圭比索（UYU）", language: "西班牙语" }
        }
    },
    ja: {
        "United Kingdom": {
          name: "イギリス",
          title: "ロンドンの王室ゆかりの名所とテムズ川を巡る3日間",
          season: "5～6月・9月",
          transport: "地下鉄・バス・近郊列車",
          route: [
            "ウェストミンスター寺院とビッグ・ベンを見学し、橋を渡ってサウスバンクを散策。",
            "ロンドン塔を見学し、タワーブリッジからバラ・マーケットまで歩く。",
            "大英博物館を見学した後、コヴェント・ガーデンで夜の公演を楽しむ。",
            "バッキンガム宮殿とセント・ジェームズ・パークを散策し、ナショナル・ギャラリーへ。",
            "グリニッジ天文台から川を眺め、水上バスで市内へ戻る。",
            "サウス・ケンジントンの自然史博物館を訪れ、ハイド・パークを散歩。",
            "ノッティング・ヒルのポートベロー・ロードを巡り、リトル・ヴェニスの運河沿いを歩く。"
          ],
          tip: "博物館の予約とウェストエンド公演の時間を先に決めてから、食事場所を選びましょう。",
          facts: { capital: "ロンドン", currency: "スターリング・ポンド（GBP）", language: "英語" }
        },
        France: {
          name: "フランス",
          title: "パリのセーヌ川と美術館を巡る3日間",
          season: "4～6月・9～10月",
          transport: "メトロ・RER（近郊高速鉄道）",
          route: [
            "トロカデロからエッフェル塔を眺め、セーヌ川沿いにアレクサンドル3世橋まで散策。",
            "ルーヴル美術館で見たい展示室を選んで鑑賞し、チュイルリー庭園でひと休み。",
            "モンマルトルの丘とサクレ・クール寺院を巡り、アベス通りで夕食。",
            "シテ島のサント・シャペルを訪れ、ノートルダム周辺を通ってマレ地区を散策。",
            "オルセー美術館で印象派の作品を鑑賞し、サン＝ジェルマンのカフェへ。",
            "RERでヴェルサイユへ行き、宮殿と庭園を見学。",
            "リュクサンブール公園とパンテオンを結ぶカルチエ・ラタンの徒歩散策。"
          ],
          tip: "ルーヴル美術館とオルセー美術館は休館日が異なるため、訪問日の開館状況を確認しましょう。",
          facts: { capital: "パリ", currency: "ユーロ（EUR）", language: "フランス語" }
        },
        Italy: {
          name: "イタリア",
          title: "ローマの古代遺跡と路地を巡る3日間",
          season: "4～5月・9～10月",
          transport: "徒歩・地下鉄・バス",
          route: [
            "コロッセオに入場し、フォロ・ロマーノとパラティーノの丘を一続きで見学。",
            "パンテオンからナヴォーナ広場まで歩き、トレヴィの泉とスペイン広場を訪れる。",
            "ヴァチカン美術館とサン・ピエトロ広場を巡り、サンタンジェロ橋を散策。",
            "ボルゲーゼ美術館を鑑賞し、ピンチョの丘からポポロ広場を眺める。",
            "カンポ・デ・フィオーリ市場で昼食をとり、トラステヴェレの路地を散策。",
            "アッピア街道州立公園とカラカラ浴場の遺跡を見学。",
            "カピトリーニ美術館とカンピドリオ広場で古代ローマの遺物を鑑賞。"
          ],
          tip: "コロッセオとボルゲーゼ美術館の時間指定入場券を先に確認しましょう。",
          facts: { capital: "ローマ", currency: "ユーロ（EUR）", language: "イタリア語" }
        },
        Germany: {
          name: "ドイツ",
          title: "ベルリンの壁の歴史とアートを巡る3日間",
          season: "5～9月",
          transport: "Uバーン・Sバーン・トラム",
          route: [
            "ブランデンブルク門から出発し、国会議事堂の外観を通ってティーアガルテンを散策。",
            "博物館島の新博物館を訪れ、ベルリン大聖堂とシュプレー川沿いを歩く。",
            "イーストサイド・ギャラリーの壁画に沿って歩き、オーバーバウム橋を渡る。",
            "ベルナウアー通りのベルリンの壁記念館とマウアーパークを訪れる。",
            "シャルロッテンブルク宮殿と庭園を見学し、クーダム通りを散策。",
            "ポツダムへ移動し、サンスーシ公園とオランダ人街を歩く。",
            "ユダヤ博物館を見学し、クロイツベルクの運河周辺で食事。"
          ],
          tip: "ポツダムはベルリン中心部とは運賃ゾーンが異なるため、乗車前に切符の適用範囲を確認してください。",
          facts: { capital: "ベルリン", currency: "ユーロ（EUR）", language: "ドイツ語" }
        },
        Spain: {
          name: "スペイン",
          title: "マドリードの王宮と美術散策を楽しむ3日間",
          season: "4～5月・9～10月",
          transport: "地下鉄・近郊列車",
          route: [
            "プエルタ・デル・ソルからマヨール広場とサン・ミゲル市場を通り、王宮を見学。",
            "プラド美術館でスペイン絵画を鑑賞し、レティーロ公園を散策。",
            "ソフィア王妃芸術センターとラス・レトラス地区の路地を巡る。",
            "グラン・ビアの店を見て回り、デボー神殿から夕日を眺める。",
            "列車でトレドへ行き、大聖堂と旧市街を散策。",
            "ティッセン美術館を訪れ、シベーレス広場とアルカラ門を見学。",
            "セゴビアの水道橋とアルカサルを巡ってマドリードへ戻る。"
          ],
          tip: "トレドとセゴビアへの日帰り旅行では、帰りの列車の座席も確認しましょう。",
          facts: { capital: "マドリード", currency: "ユーロ（EUR）", language: "スペイン語" }
        },
        Portugal: {
          name: "ポルトガル",
          title: "リスボンの丘と大航海時代の面影を巡る3日間",
          season: "4～6月・9～10月",
          transport: "トラム・地下鉄・近郊列車",
          route: [
            "コメルシオ広場からバイシャ地区を通り、サンタ・ジュスタのリフト周辺を散策。",
            "ベレン地区のジェロニモス修道院と発見のモニュメントを見学し、エッグタルトを味わう。",
            "アルファマの路地とサンタ・ルジア展望台を巡り、夜はファドの生演奏を楽しむ。",
            "列車でシントラへ行き、ペーナ宮殿と町の中心部を訪れる。",
            "カイス・ド・ソドレからカスカイスへ移動し、ビーチと旧港を散策。",
            "国立アズレージョ博物館でタイル装飾を見学し、グラサの丘へ。",
            "フェリーでカシーリャスへ渡り、テージョ川越しにリスボンを眺める。"
          ],
          tip: "シントラ駅から宮殿までは別の移動手段が必要です。予約時間に余裕を持たせましょう。",
          facts: { capital: "リスボン", currency: "ユーロ（EUR）", language: "ポルトガル語" }
        },
        Switzerland: {
          name: "スイス",
          title: "チューリッヒ湖とアルプスの眺望を楽しむ3日間",
          season: "6～9月",
          transport: "トラム・列車・遊覧船",
          route: [
            "中央駅からリンデンホフの丘へ上り、リマト川沿いに旧市街を散策。",
            "ビュルクリ広場からチューリッヒ湖の遊覧船に乗り、湖畔のカフェへ。",
            "列車でユトリベルクに上り、街と湖を一望。",
            "チューリッヒ美術館を訪れ、ニーダードルフの路地を散策。",
            "ルツェルンへ日帰りし、カペル橋と瀕死のライオン像を見学。",
            "ライン滝を見学し、シャフハウゼンの旧市街を散策。",
            "チューリッヒ西部のヴィアドゥクトの店とヨーゼフヴィーゼ公園を訪れる。"
          ],
          tip: "山の眺望を楽しむコースは晴れた日にし、曇りの日は美術館に充てましょう。",
          facts: { capital: "ベルン", currency: "スイス・フラン（CHF）", language: "ドイツ語・フランス語・イタリア語・ロマンシュ語" }
        },
        Netherlands: {
          name: "オランダ",
          title: "アムステルダムの運河とオランダ絵画を巡る3日間",
          season: "4～5月・9月",
          transport: "トラム・徒歩・列車",
          route: [
            "ダム広場からヨルダーン地区まで歩き、運河クルーズでハウスボートを眺める。",
            "アムステルダム国立美術館でレンブラントの作品を見て、フォンデル公園を散策。",
            "ゴッホ美術館とデ・パイプのアルバート・カイプ市場を訪れる。",
            "予約してアンネ・フランクの家を見学し、ナイン・ストリーツの店を巡る。",
            "ザーンセ・スカンスの風車村で木造家屋と工房を見学。",
            "中央駅からフェリーで北地区へ渡り、映画博物館と川辺を訪れる。",
            "ハールレムへ日帰りし、グローテ・マルクトとフランス・ハルス美術館を見学。"
          ],
          tip: "時間指定の美術館やアンネ・フランクの家は、公式予約の空き状況を早めに確認してください。",
          facts: { capital: "アムステルダム", currency: "ユーロ（EUR）", language: "オランダ語" }
        },
        Austria: {
          name: "オーストリア",
          title: "ウィーンの帝国文化とクラシック音楽を巡る3日間",
          season: "4～6月・9月・12月",
          transport: "地下鉄・トラム・徒歩",
          route: [
            "シュテファン大聖堂からグラーベン通りを通ってホーフブルク王宮へ。",
            "シェーンブルン宮殿と庭園を見学し、グロリエッテから市街を眺める。",
            "ベルヴェデーレ上宮でクリムトの作品を鑑賞し、カールス広場へ。",
            "美術史美術館を訪れ、ミュージアム・クォーターのカフェで休憩。",
            "ナッシュマルクトと分離派会館を巡り、夜は室内楽の公演を楽しむ。",
            "ドナウ運河沿いを歩き、フンデルトヴァッサー・ハウスの外観を見てプラーター公園へ。",
            "中央墓地の音楽家の墓所と、市中心部のモーツァルトハウスを訪れる。"
          ],
          tip: "宮殿は時間指定入場が多いため、見学時間と公演会場への移動時間を別々に確保しましょう。",
          facts: { capital: "ウィーン", currency: "ユーロ（EUR）", language: "ドイツ語" }
        },
        Greece: {
          name: "ギリシャ",
          title: "アテネの古代神殿とエーゲ海を巡る3日間",
          season: "4～5月・9～10月",
          transport: "地下鉄・トラム・長距離バス",
          route: [
            "朝早くアクロポリスとパルテノン神殿を訪れ、プラカの路地で昼食。",
            "アクロポリス博物館を見学し、ディオニシウ・アレオパギトゥ歩行者道を散策。",
            "古代アゴラとヘファイストス神殿を見学し、モナスティラキ市場へ。",
            "国立考古学博物館を訪れ、シンタグマ広場近くの国立庭園を散策。",
            "トラムでファリロの海岸へ行き、ヨットハーバー周辺を歩く。",
            "スニオン岬へ日帰りし、ポセイドン神殿と海岸の眺めを楽しむ。",
            "コロナキ地区を歩き、リカヴィトスの丘からアテネを一望。"
          ],
          tip: "日陰の少ない遺跡は午前中に訪れ、暑い時間帯は屋内の博物館にしましょう。",
          facts: { capital: "アテネ", currency: "ユーロ（EUR）", language: "ギリシャ語" }
        },
        "United States": {
          name: "アメリカ合衆国",
          title: "ニューヨークのマンハッタンとブルックリンを巡る3日間",
          season: "4～6月・9～10月",
          transport: "ニューヨーク地下鉄・バス・フェリー",
          route: [
            "グランド・セントラル駅とブライアント・パークを巡り、夜はタイムズスクエアへ。",
            "セントラルパーク南側を散策し、メトロポリタン美術館を見学。",
            "ブルックリン橋を歩いて渡り、ダンボと川沿いの公園からマンハッタンを眺める。",
            "バッテリー・パークからフェリーで自由の女神像とエリス島へ。",
            "チェルシー・マーケットで昼食をとり、ハイラインを歩いてハドソン・ヤードへ。",
            "近代美術館とロックフェラー・センターを訪れ、ブロードウェイ公演を鑑賞。",
            "ワシントン・スクエア公園とグリニッジ・ヴィレッジの音楽カフェを巡る。"
          ],
          tip: "自由の女神像を訪れる際は、乗船場所と保安検査の待ち時間を確認しましょう。",
          facts: { capital: "ワシントンD.C.", currency: "米ドル（USD）", language: "英語" }
        },
        Canada: {
          name: "カナダ",
          title: "トロントのオンタリオ湖と街の景色を楽しむ3日間",
          season: "5～6月・9～10月",
          transport: "地下鉄・路面電車・近郊列車",
          route: [
            "ユニオン駅からCNタワーの展望台へ行き、ハーバーフロントを散策。",
            "セント・ローレンス・マーケットで食事をし、ディスティラリー地区のレンガ造りの路地へ。",
            "ロイヤル・オンタリオ博物館を訪れ、ヨークヴィルのカフェで休憩。",
            "フェリーでトロント・アイランドへ渡り、湖畔から街を眺める。",
            "ナイアガラの滝のカナダ側遊歩道とテーブル・ロック展望エリアを訪れる。",
            "オンタリオ美術館を見学し、ケンジントン・マーケットの古着店を巡る。",
            "カサ・ロマの内部を見学し、ハイパークの庭園を散策。"
          ],
          tip: "島へ渡るフェリーの季節ごとの運航時刻と帰りの便を確認しましょう。",
          facts: { capital: "オタワ", currency: "カナダ・ドル（CAD）", language: "英語・フランス語" }
        },
        Mexico: {
          name: "メキシコ",
          title: "メキシコシティの壁画とアステカ遺産を巡る3日間",
          season: "2～4月・11月",
          transport: "地下鉄・メトロブス",
          route: [
            "ソカロ広場と大聖堂の外観を見て、テンプロ・マヨール博物館を見学。",
            "チャプルテペク公園で国立人類学博物館と城を順に訪れる。",
            "コヨアカンのフリーダ・カーロ博物館を訪れ、市場でトスターダを味わう。",
            "テオティワカン遺跡で太陽のピラミッドと死者の大通りを巡る。",
            "ローマ・ノルテのカフェを訪れ、コンデサのメキシコ公園を散策。",
            "ソチミルコの運河で伝統的な船に乗り、水上庭園の景色を楽しむ。",
            "ベジャス・アルテス宮殿の壁画を見て、アラメダ・セントラルを散策。"
          ],
          tip: "フリーダ・カーロ博物館の入場時間を事前に確認し、コヨアカンの予定に合わせましょう。",
          facts: { capital: "メキシコシティ", currency: "メキシコ・ペソ（MXN）", language: "スペイン語・先住民諸語" }
        },
        "Costa Rica": {
          name: "コスタリカ",
          title: "サンホセの中心街とコーヒー農園を巡る3日間",
          season: "12～4月",
          transport: "市内バス・近郊シャトル",
          route: [
            "国立劇場と文化広場を見学し、中央市場で地元の定食を味わう。",
            "国立博物館と翡翠博物館を訪れ、民主主義広場を散策。",
            "中央盆地のコーヒー農園を訪れ、栽培工程を学んで豆を試飲。",
            "カルタゴの天使の聖母大聖堂とランケスター植物園を訪れる。",
            "ポアス火山国立公園の開園状況を確認し、展望台ツアーに参加。",
            "ラ・サバナ公園を散策し、コスタリカ美術館を見学。",
            "エスカランテ地区のカフェとサンホセ国立公園周辺の歴史的建造物を巡る。"
          ],
          tip: "郊外ツアーのサンホセ市内の集合場所を確認し、雨季は屋外の予定を午前中に入れましょう。",
          facts: { capital: "サンホセ", currency: "コスタリカ・コロン（CRC）", language: "スペイン語" }
        },
        Peru: {
          name: "ペルー",
          title: "リマの太平洋岸と歴史地区を巡る3日間",
          season: "12～4月",
          transport: "メトロポリターノ・配車サービス",
          route: [
            "マヨール広場とリマ大聖堂を見学し、サン・フランシスコ修道院を訪れる。",
            "ミラフローレスの恋人たちの公園からラルコマールまで海岸の崖沿いを歩く。",
            "バランコのため息橋と壁画を見て、地元のカフェへ。",
            "プエブロ・リブレのラルコ博物館の展示室と庭園で古代陶器を鑑賞。",
            "ワカ・プクヤーナ遺跡のガイドツアーに参加し、スルキージョ市場で果物を試食。",
            "パチャカマック遺跡と敷地内博物館を巡る日帰り旅行。",
            "リマ美術館を見学し、エクスポシシオン公園周辺を散策。"
          ],
          tip: "海岸の霧が濃い日は、眺望散策と博物館の予定を入れ替えましょう。",
          facts: { capital: "リマ", currency: "ソル（PEN）", language: "スペイン語・ケチュア語・アイマラ語" }
        },
        Colombia: {
          name: "コロンビア",
          title: "ボゴタのアンデスの眺望と黄金博物館を巡る3日間",
          season: "12～2月・7～8月",
          transport: "トランスミレニオ・事前予約車両",
          route: [
            "ラ・カンデラリア地区のボリバル広場とボテロ美術館を散策。",
            "黄金博物館を見学し、サン・フランシスコ教会とサンタンデール公園へ。",
            "晴れていればケーブルカーでモンセラーテ展望台に上り、市街を一望。",
            "ウサケンの路地と広場周辺の工芸品店を巡る。",
            "シパキラの塩の大聖堂と町の中央広場へ日帰り。",
            "ボゴタ植物園とシモン・ボリバル都市公園を散策。",
            "国立博物館とラ・マカレナ地区のレストラン街を訪れる。"
          ],
          tip: "モンセラーテは晴れた午前中に予定し、ケーブルカーの運行状況を確認してください。",
          facts: { capital: "ボゴタ", currency: "コロンビア・ペソ（COP）", language: "スペイン語" }
        },
        Brazil: {
          name: "ブラジル",
          title: "サンパウロのアートとグルメを楽しむ3日間",
          season: "4～6月・8～9月",
          transport: "地下鉄・都市鉄道・配車サービス",
          route: [
            "パウリスタ通りを歩き、サンパウロ美術館とトリアノン公園を訪れる。",
            "イビラプエラ公園の湖とオスカー・ニーマイヤー設計の建築を巡る。",
            "ヴィラ・マダレナのベコ・ド・バットマンの壁画を見て、カフェへ。",
            "リベルダージ広場周辺の日系の店やレストランを巡る。",
            "ピナコテカでブラジル絵画を鑑賞し、ポルトガル語博物館を訪れる。",
            "日中に市営市場の果物売り場とサン・ベント修道院周辺を見学。",
            "ブタンタン研究所の博物館を訪れ、ヴィラ・ロボス公園を散策。"
          ],
          tip: "市域が広いため、同じ地下鉄路線沿いの見どころを同じ日にまとめましょう。",
          facts: { capital: "ブラジリア", currency: "ブラジル・レアル（BRL）", language: "ポルトガル語" }
        },
        Argentina: {
          name: "アルゼンチン",
          title: "ブエノスアイレスのタンゴと港の記憶を巡る3日間",
          season: "3～5月・9～11月",
          transport: "スブテ（地下鉄）・バス",
          route: [
            "五月広場でカサ・ロサダの外観を見て、プエルト・マデロの川沿いを散策。",
            "サン・テルモ市場とドレーゴ広場を巡り、夜はタンゴ公演を鑑賞。",
            "レコレータ墓地と国立美術館を訪れ、フロラリス・ヘネリカを見学。",
            "日中にラ・ボカのカミニートのカラフルな家並みと美術館を巡る。",
            "パレルモのバラ園と日本庭園を散策し、カフェでひと休み。",
            "レティーロ駅から列車でティグレへ行き、デルタの遊覧船に乗る。",
            "コロン劇場のガイドツアーに参加し、エル・アテネオ書店を訪れる。"
          ],
          tip: "サン・テルモの路上市を見たい場合は、日曜日に訪問日を設定しましょう。",
          facts: { capital: "ブエノスアイレス", currency: "アルゼンチン・ペソ（ARS）", language: "スペイン語" }
        },
        Chile: {
          name: "チリ",
          title: "サンティアゴのアンデスと街の眺望を楽しむ3日間",
          season: "3～4月・10～11月",
          transport: "地下鉄・バス・近郊ツアー",
          route: [
            "アルマス広場と大聖堂を巡り、ラ・モネダ宮殿を外から見学。",
            "サン・クリストバルの丘から市街を眺め、ベジャビスタ地区を散策。",
            "サンタ・ルシアの丘とラスタリアの路地を結ぶ徒歩散策。",
            "チリ先コロンブス期美術館と中央市場を訪れる。",
            "バルパライソのセロ・アレグレとセロ・コンセプシオンの壁画を巡る。",
            "マイポ渓谷のブドウ畑と醸造施設をガイド付きで見学。",
            "ビタクラのビセンテナリオ公園とプロビデンシアのカフェ街を訪れる。"
          ],
          tip: "アンデス山脈がよく見える晴れた日を選び、サン・クリストバルの展望台へ行きましょう。",
          facts: { capital: "サンティアゴ", currency: "チリ・ペソ（CLP）", language: "スペイン語" }
        },
        Uruguay: {
          name: "ウルグアイ",
          title: "モンテビデオの港とランブラを巡る3日間",
          season: "11～3月",
          transport: "市内バス・徒歩・長距離バス",
          route: [
            "独立広場からシウダ・ビエハへ入り、ソリス劇場と大聖堂を訪れる。",
            "港の市場で薪焼き料理を味わい、カーニバル博物館を見学。",
            "ポシートス・ビーチ沿いのランブラを歩き、モンテビデオの文字モニュメントで写真を撮る。",
            "ロド公園と国立視覚芸術美術館を巡り、湖畔で休憩。",
            "コロニア・デル・サクラメントへ日帰りし、灯台とポルトガル風の石畳を歩く。",
            "プラド地区の植物園とブラネス美術館を訪れる。",
            "日曜日はトリスタン・ナルバハの市場、平日は農産物市場メルカド・アグリコラへ。"
          ],
          tip: "コロニアは片道の移動時間が長いため、帰りのバスを先に手配しましょう。",
          facts: { capital: "モンテビデオ", currency: "ウルグアイ・ペソ（UYU）", language: "スペイン語" }
      }
    }
  };

  const localizedFacts = {
    en: {
      "United Kingdom": { weatherCity: "London", missionName: "Embassy of the Republic of Korea in the United Kingdom" },
      France: { weatherCity: "Paris", missionName: "Embassy of the Republic of Korea in France" },
      Italy: { weatherCity: "Rome", missionName: "Embassy of the Republic of Korea in Italy" },
      Germany: { weatherCity: "Berlin", missionName: "Embassy of the Republic of Korea in Germany" },
      Spain: { weatherCity: "Madrid", missionName: "Embassy of the Republic of Korea in Spain" },
      Portugal: { weatherCity: "Lisbon", missionName: "Embassy of the Republic of Korea in Portugal" },
      Switzerland: { weatherCity: "Zurich", missionName: "Embassy of the Republic of Korea in Switzerland" },
      Netherlands: { weatherCity: "Amsterdam", missionName: "Embassy of the Republic of Korea in the Netherlands" },
      Austria: { weatherCity: "Vienna", missionName: "Embassy of the Republic of Korea in Austria" },
      Greece: { weatherCity: "Athens", missionName: "Embassy of the Republic of Korea in Greece" },
      "United States": { weatherCity: "New York", missionName: "Consulate General of the Republic of Korea in New York" },
      Canada: { weatherCity: "Toronto", missionName: "Consulate General of the Republic of Korea in Toronto" },
      Mexico: { weatherCity: "Mexico City", missionName: "Embassy of the Republic of Korea in Mexico" },
      "Costa Rica": { weatherCity: "San José", missionName: "Embassy of the Republic of Korea in Costa Rica" },
      Peru: { weatherCity: "Lima", missionName: "Embassy of the Republic of Korea in Peru" },
      Colombia: { weatherCity: "Bogotá", missionName: "Embassy of the Republic of Korea in Colombia" },
      Brazil: { weatherCity: "São Paulo", missionName: "Consulate General of the Republic of Korea in São Paulo" },
      Argentina: { weatherCity: "Buenos Aires", missionName: "Embassy of the Republic of Korea in Argentina" },
      Chile: { weatherCity: "Santiago", missionName: "Embassy of the Republic of Korea in Chile" },
      Uruguay: { weatherCity: "Montevideo", missionName: "Embassy of the Republic of Korea in Uruguay" }
    },
    zh: {
      "United Kingdom": { weatherCity: "伦敦", missionName: "大韩民国驻英国大使馆" },
      France: { weatherCity: "巴黎", missionName: "大韩民国驻法国大使馆" },
      Italy: { weatherCity: "罗马", missionName: "大韩民国驻意大利大使馆" },
      Germany: { weatherCity: "柏林", missionName: "大韩民国驻德国大使馆" },
      Spain: { weatherCity: "马德里", missionName: "大韩民国驻西班牙大使馆" },
      Portugal: { weatherCity: "里斯本", missionName: "大韩民国驻葡萄牙大使馆" },
      Switzerland: { weatherCity: "苏黎世", missionName: "大韩民国驻瑞士大使馆" },
      Netherlands: { weatherCity: "阿姆斯特丹", missionName: "大韩民国驻荷兰大使馆" },
      Austria: { weatherCity: "维也纳", missionName: "大韩民国驻奥地利大使馆" },
      Greece: { weatherCity: "雅典", missionName: "大韩民国驻希腊大使馆" },
      "United States": { weatherCity: "纽约", missionName: "大韩民国驻纽约总领事馆" },
      Canada: { weatherCity: "多伦多", missionName: "大韩民国驻多伦多总领事馆" },
      Mexico: { weatherCity: "墨西哥城", missionName: "大韩民国驻墨西哥大使馆" },
      "Costa Rica": { weatherCity: "圣何塞", missionName: "大韩民国驻哥斯达黎加大使馆" },
      Peru: { weatherCity: "利马", missionName: "大韩民国驻秘鲁大使馆" },
      Colombia: { weatherCity: "波哥大", missionName: "大韩民国驻哥伦比亚大使馆" },
      Brazil: { weatherCity: "圣保罗", missionName: "大韩民国驻圣保罗总领事馆" },
      Argentina: { weatherCity: "布宜诺斯艾利斯", missionName: "大韩民国驻阿根廷大使馆" },
      Chile: { weatherCity: "圣地亚哥", missionName: "大韩民国驻智利大使馆" },
      Uruguay: { weatherCity: "蒙得维的亚", missionName: "大韩民国驻乌拉圭大使馆" }
    },
    ja: {
      "United Kingdom": { weatherCity: "ロンドン", missionName: "在英国大韓民国大使館" },
      France: { weatherCity: "パリ", missionName: "在フランス大韓民国大使館" },
      Italy: { weatherCity: "ローマ", missionName: "在イタリア大韓民国大使館" },
      Germany: { weatherCity: "ベルリン", missionName: "在ドイツ大韓民国大使館" },
      Spain: { weatherCity: "マドリード", missionName: "在スペイン大韓民国大使館" },
      Portugal: { weatherCity: "リスボン", missionName: "在ポルトガル大韓民国大使館" },
      Switzerland: { weatherCity: "チューリッヒ", missionName: "在スイス大韓民国大使館" },
      Netherlands: { weatherCity: "アムステルダム", missionName: "在オランダ大韓民国大使館" },
      Austria: { weatherCity: "ウィーン", missionName: "在オーストリア大韓民国大使館" },
      Greece: { weatherCity: "アテネ", missionName: "在ギリシャ大韓民国大使館" },
      "United States": { weatherCity: "ニューヨーク", missionName: "在ニューヨーク大韓民国総領事館" },
      Canada: { weatherCity: "トロント", missionName: "在トロント大韓民国総領事館" },
      Mexico: { weatherCity: "メキシコシティ", missionName: "在メキシコ大韓民国大使館" },
      "Costa Rica": { weatherCity: "サンホセ", missionName: "在コスタリカ大韓民国大使館" },
      Peru: { weatherCity: "リマ", missionName: "在ペルー大韓民国大使館" },
      Colombia: { weatherCity: "ボゴタ", missionName: "在コロンビア大韓民国大使館" },
      Brazil: { weatherCity: "サンパウロ", missionName: "在サンパウロ大韓民国総領事館" },
      Argentina: { weatherCity: "ブエノスアイレス", missionName: "在アルゼンチン大韓民国大使館" },
      Chile: { weatherCity: "サンティアゴ", missionName: "在チリ大韓民国大使館" },
      Uruguay: { weatherCity: "モンテビデオ", missionName: "在ウルグアイ大韓民国大使館" }
    }
  };

  window.BYTRIP_PLAN_TRANSLATIONS = window.BYTRIP_PLAN_TRANSLATIONS || {};
  ["en", "zh", "ja"].forEach(function (lang) {
    window.BYTRIP_PLAN_TRANSLATIONS[lang] = Object.assign(
      window.BYTRIP_PLAN_TRANSLATIONS[lang] || {},
      translations[lang]
    );
    Object.keys(localizedFacts[lang]).forEach(function (country) {
      Object.assign(
        window.BYTRIP_PLAN_TRANSLATIONS[lang][country].facts,
        localizedFacts[lang][country]
      );
    });
  });
})();
