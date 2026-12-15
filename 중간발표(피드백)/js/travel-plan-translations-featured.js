(function () {
  const translations = {
    en: {
      Japan: {
        name: "Japan",
        title: "Tokyo: A 3-Day Food Walk",
        season: "March–May · October–November",
        budget: "Approx. KRW 130,000–200,000 per day",
        transport: "Suica/PASMO + JR and Tokyo Metro",
        route: [
          "Start at Shibuya Station’s Hachiko Exit → Shibuya Crossing → Meiji Jingu and Harajuku’s Takeshita Street. Spend the evening around Shinjuku Golden Gai.",
          "Visit Senso-ji and Nakamise-dori in Asakusa in the morning, then Ueno Park, the Tokyo National Museum, and Ameyoko Market in the afternoon.",
          "Walk around Marunouchi by Tokyo Station, then explore Ginza’s department stores and the Kabukiza area. Have dinner at an izakaya beneath the Yurakucho railway tracks.",
          "With 4–5 days, add an architectural stroll in Omotesando and the electronics district of Akihabara.",
          "For a 7-day trip, add a day trip to Kamakura or Hakone."
        ],
        tip: "This itinerary groups eastern Tokyo (Asakusa and Ueno) and western Tokyo (Shibuya and Harajuku) on separate days, drawing on GO TOKYO’s three-day route. IC cards can also be used for convenience-store purchases.",
        facts: { capital: "Tokyo", currency: "Japanese yen (JPY)", language: "Japanese", weatherCity: "Tokyo", missionName: "Embassy of the Republic of Korea in Japan" }
      },
      "South Korea": {
        name: "South Korea",
        title: "Seoul: 3 Days of Tradition and Local Life",
        season: "March–May · September–November",
        budget: "Approx. KRW 80,000–150,000 per day",
        transport: "T-money and the subway, with some walking",
        route: [
          "Arrive at Gyeongbokgung for opening, stroll through Bukchon Hanok Village, then have lunch at Tongin Market in Seochon. Keep noise down in residential areas.",
          "Walk from Seongsu Station to Seoul Forest, browse independent shops and cafés, then relax in the park.",
          "Stroll around Gwanghwamun and Cheonggyecheon, then head to a Han River park around sunset for riverside night views.",
          "With 4–5 days, add Changdeokgung, Ikseon-dong, and a Namsan outing.",
          "For 7 days, choose from Hongdae and Mangwon Market, the National Museum of Korea, or a walk on Bugaksan."
        ],
        tip: "Bukchon is a residential neighborhood, so please be considerate and quiet. Check official websites for palace and museum closure days and reservation requirements before your trip.",
        facts: { capital: "Seoul", currency: "South Korean won (KRW)", language: "Korean", weatherCity: "Seoul" }
      },
      Thailand: {
        name: "Thailand",
        title: "Bangkok: 3 Days of Temples and Riverside Sights",
        season: "November–February",
        budget: "Approx. KRW 70,000–130,000 per day",
        transport: "BTS and MRT + Chao Phraya Express Boat",
        route: [
          "Visit the Grand Palace and Temple of the Emerald Buddha in the morning → walk to Wat Pho and its Reclining Buddha → eat by the river near Tha Tien Pier.",
          "See Wat Arun in the morning and cross the river, then spend the afternoon around ICONSIAM and Sathorn Pier.",
          "Visit Chatuchak Market on the weekend; on a weekday, try Yaowarat’s Chinatown food stalls in the evening and enjoy the riverside night view.",
          "With 4–5 days, add a day tour of Ayutthaya’s historic ruins.",
          "For 7 days, include a floating market or local cooking class, along with a rest day."
        ],
        tip: "Cover your shoulders and knees at the Grand Palace and temples. Plan temple visits for the morning and indoor activities for the hottest part of the day, allowing for heat and traffic.",
        facts: { capital: "Bangkok", currency: "Thai baht (THB)", language: "Thai", weatherCity: "Bangkok", missionName: "Embassy of the Republic of Korea in Thailand" }
      },
      Vietnam: {
        name: "Vietnam",
        title: "Hanoi: 3 Days Exploring the Old Quarter",
        season: "October–April",
        budget: "Approx. KRW 60,000–110,000 per day",
        transport: "Walk around the Old Quarter; use Grab for rides",
        route: [
          "Visit Hoan Kiem Lake and Ngoc Son Temple → wander the Old Quarter’s 36 streets → sample local snacks at Dong Xuan Market.",
          "Visit the Temple of Literature in the morning → see Ba Dinh Square around the Ho Chi Minh Mausoleum → relax at a café by West Lake.",
          "Choose the Imperial Citadel of Thang Long or the Vietnamese Women’s Museum → visit the Old Quarter night market in the evening (check operating days).",
          "With 4–5 days, add an overnight tour to Ha Long Bay or Ninh Binh.",
          "For 7 days, divide your time between three days in Hanoi and one or two days each in Ha Long Bay and Ninh Binh."
        ],
        tip: "The Old Quarter is easy to explore on foot, but motorbikes often park on the sidewalks. Cross roads steadily rather than suddenly running.",
        facts: { capital: "Hanoi", currency: "Vietnamese dong (VND)", language: "Vietnamese", weatherCity: "Hanoi", missionName: "Embassy of the Republic of Korea in Vietnam" }
      },
      Singapore: {
        name: "Singapore",
        title: "Singapore: 3 Days of Gardens and Culture",
        season: "Year-round",
        budget: "Approx. KRW 160,000–250,000 per day",
        transport: "MRT; use an EZ-Link card or contactless payment",
        route: [
          "Stroll Marina Bay → visit Merlion Park → explore the Flower Dome and Cloud Forest at Gardens by the Bay. Check the evening Supertree light-show time.",
          "Visit the Chinatown Heritage Centre, Buddha Tooth Relic Temple, and Sri Mariamman Temple → eat at Maxwell or Chinatown Complex Hawker Centre.",
          "See Sultan Mosque and Haji Lane in Kampong Gelam → take a Singapore River boat tour or visit Jewel Changi.",
          "With 4–5 days, set aside a full day for Sentosa’s beaches and Universal Studios.",
          "For 7 days, add Little India, the National Museum, and the Night Safari."
        ],
        tip: "The conservatories at Gardens by the Bay require separate tickets and may have closure days. Bring a light layer for moving between the outdoors and heavily air-conditioned interiors.",
        facts: { capital: "Singapore", currency: "Singapore dollar (SGD)", language: "English · Chinese", weatherCity: "Singapore", missionName: "Embassy of the Republic of Korea in Singapore" }
      },
      Indonesia: {
        name: "Indonesia",
        title: "Bali: 4 Days in Ubud and on the Southern Coast",
        season: "April–October",
        budget: "Approx. KRW 90,000–170,000 per day",
        transport: "Hire a driver between areas; walk locally",
        route: [
          "Check in at a central Ubud stay → visit Ubud Palace and the market → walk the Campuhan Ridge before the midday heat.",
          "Visit the Tegalalang rice terraces early → see Tirta Empul Temple or an art museum → attend a traditional performance in Ubud.",
          "Head south for Seminyak Beach and cafés, then watch the sunset. Keep the schedule light to allow for traffic.",
          "Watch the sunset and a Kecak performance at Uluwatu Temple, then return to your accommodation.",
          "With 5–7 days, spend at least two nights in Ubud and add Sanur, Nusa Dua, or Nusa Penida."
        ],
        tip: "Ubud and Uluwatu can be 1.5–2 hours apart in traffic, so avoid packing a round trip into one busy day. Wear a sarong at temples and secure your belongings around monkeys.",
        facts: { capital: "Jakarta", currency: "Indonesian rupiah (IDR)", language: "Indonesian", weatherCity: "Ubud", missionName: "Bali Branch of the Embassy of the Republic of Korea in Indonesia" }
      },
      Philippines: {
        name: "Philippines",
        title: "Cebu: 4 Days of Sea and Mactan",
        season: "December–May",
        budget: "Approx. KRW 90,000–160,000 per day",
        transport: "Pre-book airport/resort transfers; use Grab in the city",
        route: [
          "Arrive at Mactan-Cebu Airport → check in at your resort → relax at Mactan Newtown or the beach.",
          "Check the weather and sea conditions, then take a Mactan island-hopping and snorkeling tour. Follow coral-protection guidelines.",
          "Go to Cebu City and visit Fort San Pedro, Magellan’s Cross, and the Basilica del Santo Niño together.",
          "Enjoy a seafood lunch on Mactan and relax at the beach before heading to the airport.",
          "With 5–7 days, add Moalboal or Bohol, setting aside separate days for inter-island travel."
        ],
        tip: "Island-hopping trips may be canceled due to waves or weather, so schedule one mid-trip rather than immediately after arrival. A dry bag and change of clothes are useful on boat tours.",
        facts: { capital: "Manila", currency: "Philippine peso (PHP)", language: "Filipino · English", weatherCity: "Cebu", missionName: "Consulate of the Republic of Korea in Cebu" }
      },
      China: {
        name: "China",
        title: "Shanghai: 3 Days of Modern History and Old Streets",
        season: "March–May · October–November",
        budget: "Approx. KRW 100,000–180,000 per day",
        transport: "Shanghai Metro; use Alipay for transit payments",
        route: [
          "Walk the Bund’s 1.5 km riverside promenade around sunset → cross the Huangpu River for views of the Lujiazui skyline.",
          "Visit Yu Garden and the City God Temple bazaar in the morning → continue to People’s Square and the Shanghai Museum (check reservations and closures).",
          "Explore the tree-lined streets and cafés of the former French Concession, including Wukang Road and Anfu Road → stroll around Xintiandi in the evening.",
          "With 4–5 days, add a full day at Shanghai Disneyland or the water town of Zhujiajiao.",
          "For 7 days, add unhurried visits to museums, art galleries, and the Pudong riverside."
        ],
        tip: "You can enjoy views of the Bund and Pudong from either side of the river. Set up mobile payments and map apps before departure, and check reservation requirements for attractions.",
        facts: { capital: "Beijing", currency: "Chinese yuan (CNY)", language: "Chinese", weatherCity: "Shanghai", missionName: "Consulate-General of the Republic of Korea in Shanghai" }
      },
      India: {
        name: "India",
        title: "Delhi and Agra: 4 Days of Mughal Heritage",
        season: "October–March",
        budget: "Approx. KRW 80,000–150,000 per day",
        transport: "Ride-hailing and Delhi Metro in the city; book intercity trains in advance",
        route: [
          "Arrive in New Delhi and rest, then visit India Gate and Connaught Place. Use official taxis or ride-hailing apps.",
          "Explore Old Delhi: Red Fort → Jama Masjid → cycle-rickshaw ride and food lanes in Chandni Chowk.",
          "Travel to Agra early using pre-booked transport → visit the Taj Mahal → watch sunset across the Yamuna at Mehtab Bagh.",
          "Visit Agra Fort, then return to Delhi or stay overnight in Agra.",
          "With 5–7 days, add Humayun’s Tomb, Qutub Minar, and Jaipur to make a Golden Triangle itinerary."
        ],
        tip: "The Taj Mahal is closed on Fridays; check official opening hours and ticket conditions. Allow plenty of time for travel, and check that bottled water is sealed and guides are official.",
        facts: { capital: "New Delhi", currency: "Indian rupee (INR)", language: "Hindi · English", weatherCity: "Delhi", missionName: "Embassy of the Republic of Korea in India" }
      },
      Australia: {
        name: "Australia",
        title: "Sydney: 4 Days Around the Harbour and Coast",
        season: "September–November · March–May",
        budget: "Approx. KRW 200,000–300,000 per day",
        transport: "Opal card or contactless payment; ferries",
        route: [
          "Circular Quay → see the Sydney Opera House exterior or take a tour → explore The Rocks and the Sydney Harbour Bridge walkway.",
          "Walk Bondi Beach in the morning → choose a suitable section of the Bondi-to-Coogee coastal walk → return by public transport from Coogee.",
          "Take a ferry to Taronga Zoo or Manly for harbour views, then spend the evening at Darling Harbour.",
          "Take a Blue Mountains day tour: depart Sydney → visit Katoomba and the Three Sisters lookout → return in the evening.",
          "With 5–7 days, stay overnight in the Blue Mountains and give Sydney’s art gallery and Botanic Garden separate time."
        ],
        tip: "The full Bondi-to-Coogee coastal walk is about 6 km; bring comfortable shoes and water. The Blue Mountains involve a long round trip, so set aside the whole day.",
        facts: { capital: "Canberra", currency: "Australian dollar (AUD)", language: "English", weatherCity: "Sydney", missionName: "Consulate-General of the Republic of Korea in Sydney" }
      },
      "New Zealand": {
        name: "New Zealand",
        title: "Queenstown: 5 Days by the Lake and Fjord",
        season: "December–February · March–May",
        budget: "Approx. KRW 220,000–330,000 per day",
        transport: "Walk in Queenstown; take a coach tour to Milford Sound",
        route: [
          "Arrive in Queenstown → stroll the Lake Wakatipu waterfront and town centre → rest at your accommodation.",
          "Ride the Skyline gondola for the views or choose an outdoor activity → spend the evening by the lake.",
          "Travel from Queenstown via Te Anau to Milford Sound, take a fjord cruise, and consider staying overnight in Te Anau.",
          "Return from Te Anau to Queenstown. If driving, check Milford Road stops, weather, and winter road conditions.",
          "Explore Arrowtown’s historic main street and Gibbston Valley wineries, or walk a Queenstown trail.",
          "With 6–7 days, add part of the Routeburn Track or Wanaka and allow time for travel."
        ],
        tip: "Driving from Queenstown to Milford Sound can take about 4.5 hours each way. A coach tour is recommended for a same-day return; in winter, check road and weather conditions and chain requirements.",
        facts: { capital: "Wellington", currency: "New Zealand dollar (NZD)", language: "English · Māori", weatherCity: "Queenstown", missionName: "Embassy of the Republic of Korea in New Zealand" }
      },
      Fiji: {
        name: "Fiji",
        title: "Fiji: 4 Days of Suva Culture and Beaches",
        season: "May–October",
        budget: "Approx. KRW 180,000–280,000 per day",
        transport: "Car from Nausori Airport; taxis in town; boats between islands",
        route: [
          "Arrive in Suva → visit Thurston Gardens and the Fiji Museum to learn about the islands’ history and culture.",
          "Visit Suva Municipal Market early → stroll the Suva Handicraft Centre and the harbour area.",
          "Check the weather, then snorkel from a resort beach or on a pre-booked island boat tour.",
          "Enjoy a village cultural experience or a relaxed beach break before departure.",
          "With 5–7 days, add a stay in Nadi, Denarau, or the Mamanuca Islands, allowing time for transfers."
        ],
        tip: "The Fiji Museum and Suva Market may have different closing days and hours, so check before visiting. Island boat schedules can change with the weather; do not book a boat transfer on your departure day.",
        facts: { capital: "Suva", currency: "Fijian dollar (FJD)", language: "English · Fijian", weatherCity: "Suva", missionName: "Embassy of the Republic of Korea in Fiji" }
      }
    },
    zh: {
      Japan: {
        name: "日本",
        title: "东京三日美食漫步",
        season: "3—5月 · 10—11月",
        budget: "每日约13万—20万韩元",
        transport: "Suica／PASMO + JR及东京地铁",
        route: [
          "从涩谷站八公口出发 → 涩谷十字路口 → 明治神宫、原宿竹下通。晚上在新宿黄金街一带用餐。",
          "上午游览浅草寺和仲见世商店街，下午前往上野公园、东京国立博物馆和阿美横丁市场。",
          "漫步东京站丸之内一带，再逛银座百货商场和歌舞伎座周边。晚上到有乐町高架桥下的居酒屋用餐。",
          "若行程为4—5天，可增加表参道建筑漫步和秋叶原电器街。",
          "若安排7天，可增加镰仓或箱根一日游。"
        ],
        tip: "参考GO TOKYO的三日路线，将东京东部（浅草、上野）和西部（涩谷、原宿）分日游览。交通IC卡也可用于便利店购物。",
        facts: { capital: "东京", currency: "日元（JPY）", language: "日语", weatherCity: "东京", missionName: "大韩民国驻日本大使馆" }
      },
      "South Korea": {
        name: "韩国",
        title: "首尔三日传统与在地之旅",
        season: "3—5月 · 9—11月",
        budget: "每日约8万—15万韩元",
        transport: "T-money交通卡、地铁及部分步行",
        route: [
          "按开放时间参观景福宫 → 漫步北村韩屋村小巷 → 到西村通仁市场吃午餐。居民区请保持安静。",
          "从圣水站步行至首尔林，逛独立商店和咖啡馆，再到首尔林休息。",
          "漫步光化门和清溪川，日落时前往汉江公园欣赏江边夜景。",
          "若行程为4—5天，可增加昌德宫、益善洞和南山路线。",
          "若安排7天，可按兴趣选择弘大与望远市场、韩国国立中央博物馆或北岳山步道。"
        ],
        tip: "北村韩屋村是居民实际居住的社区，请轻声参观。出发前请在官方网站确认景福宫和博物馆的闭馆日及预约要求。",
        facts: { capital: "首尔", currency: "韩元（KRW）", language: "韩语", weatherCity: "首尔" }
      },
      Thailand: {
        name: "泰国",
        title: "曼谷三日寺庙与河畔之旅",
        season: "11月至次年2月",
        budget: "每日约7万—13万韩元",
        transport: "BTS、MRT + 湄南河快船",
        route: [
          "上午参观大皇宫和玉佛寺 → 步行前往卧佛寺参观卧佛 → 在塔田码头附近享用河畔美食。",
          "上午游览郑王庙后渡河，下午逛暹罗天地和沙吞码头一带。",
          "周末前往乍都乍市场；工作日则晚上到耀华力路品尝唐人街美食并欣赏河畔夜景。",
          "若行程为4—5天，可增加阿瑜陀耶古迹一日游。",
          "若安排7天，可加入水上市场或当地烹饪课程，并安排休息日。"
        ],
        tip: "进入大皇宫和寺庙需穿着遮住肩膀和膝盖的衣物。考虑白天炎热和交通拥堵，寺庙安排在上午，室内行程安排在正午时段。",
        facts: { capital: "曼谷", currency: "泰铢（THB）", language: "泰语", weatherCity: "曼谷", missionName: "大韩民国驻泰国大使馆" }
      },
      Vietnam: {
        name: "越南",
        title: "河内三日老城区漫步",
        season: "10月至次年4月",
        budget: "每日约6万—11万韩元",
        transport: "老城区步行；乘坐Grab出行",
        route: [
          "游览还剑湖和玉山祠 → 漫步三十六行街老城区 → 在同春市场品尝当地小吃。",
          "上午参观文庙—国子监 → 游览胡志明陵周边的巴亭广场 → 到西湖咖啡馆休息。",
          "选择参观升龙皇城或越南妇女博物馆 → 晚上逛老城区夜市（请确认开放日期）。",
          "若行程为4—5天，可增加下龙湾或宁平一晚行程。",
          "若安排7天，可将河内安排3天，下龙湾和宁平各安排1—2天。"
        ],
        tip: "老城区适合步行，但摩托车常停在人行道上。过马路时请保持稳定步速，不要突然奔跑。",
        facts: { capital: "河内", currency: "越南盾（VND）", language: "越南语", weatherCity: "河内", missionName: "大韩民国驻越南大使馆" }
      },
      Singapore: {
        name: "新加坡",
        title: "新加坡三日花园与文化之旅",
        season: "全年",
        budget: "每日约16万—25万韩元",
        transport: "地铁（MRT）；使用易通卡或非接触式支付",
        route: [
          "漫步滨海湾 → 鱼尾狮公园 → 参观滨海湾花园的花穹和云雾林。晚上留意超级树灯光秀时间。",
          "参观唐人街遗产中心、佛牙寺和马里安曼兴都庙 → 到麦士威或唐人街大厦熟食中心用餐。",
          "游览甘榜格南的苏丹回教堂和哈芝巷 → 乘坐新加坡河游船或参观星耀樟宜。",
          "若行程为4—5天，可安排一整天游览圣淘沙海滩和环球影城。",
          "若安排7天，可增加小印度、国家博物馆和夜间野生动物园。"
        ],
        tip: "滨海湾花园温室需另购门票，也可能设有闭园日。户外与冷气较强的室内场所之间温差较大，建议带一件薄外套。",
        facts: { capital: "新加坡", currency: "新加坡元（SGD）", language: "英语 · 中文", weatherCity: "新加坡", missionName: "大韩民国驻新加坡大使馆" }
      },
      Indonesia: {
        name: "印度尼西亚",
        title: "巴厘岛四日乌布与南部海岸之旅",
        season: "4—10月",
        budget: "每日约9万—17万韩元",
        transport: "区域间包车；当地步行",
        route: [
          "入住乌布中心的住宿 → 游览乌布皇宫和市场 → 趁中午炎热前走一走坎普罕山脊步道。",
          "清晨前往德格拉朗梯田 → 参观圣泉寺或艺术博物馆 → 欣赏乌布传统表演。",
          "前往南部，在水明漾海滩和咖啡馆休闲并欣赏日落。考虑交通拥堵，行程不要安排太满。",
          "在乌鲁瓦图寺欣赏日落和克差舞表演，之后返回住宿地。",
          "若行程为5—7天，可在乌布住至少两晚，并增加沙努尔、努沙杜瓦或努沙佩尼达。"
        ],
        tip: "遇上堵车时，乌布与乌鲁瓦图之间可能需要1.5—2小时，同一天不要安排过于紧凑的往返行程。参观寺庙请穿纱笼，在猴子附近保管好随身物品。",
        facts: { capital: "雅加达", currency: "印尼卢比（IDR）", language: "印度尼西亚语", weatherCity: "乌布", missionName: "大韩民国驻印度尼西亚大使馆巴厘分馆" }
      },
      Philippines: {
        name: "菲律宾",
        title: "宿务四日麦克坦海岛之旅",
        season: "12月至次年5月",
        budget: "每日约9万—16万韩元",
        transport: "预订机场／度假村接送；市区使用Grab",
        route: [
          "抵达麦克坦—宿务国际机场 → 入住度假村 → 在麦克坦新城或海滩休息。",
          "确认天气和海况后，参加从麦克坦出发的跳岛与浮潜行程，并遵守珊瑚保护规定。",
          "前往宿务市，依次参观圣佩德罗堡、麦哲伦十字架和圣婴大教堂。",
          "在麦克坦享用海鲜午餐并在海滩休息，之后前往机场。",
          "若行程为5—7天，可增加莫阿尔博阿尔或薄荷岛，并为岛屿间交通单独预留时间。"
        ],
        tip: "跳岛行程可能因风浪或天气取消，建议安排在旅程中段，而不是抵达后马上出发。乘船游览时带上防水袋和替换衣物会很方便。",
        facts: { capital: "马尼拉", currency: "菲律宾比索（PHP）", language: "菲律宾语 · 英语", weatherCity: "宿务", missionName: "大韩民国驻宿务领事馆" }
      },
      China: {
        name: "中国",
        title: "上海三日近代风貌与老街之旅",
        season: "3—5月 · 10—11月",
        budget: "每日约10万—18万韩元",
        transport: "上海地铁；使用支付宝支付交通费用",
        route: [
          "日落时沿外滩约1.5公里的滨江步道漫步 → 过黄浦江欣赏陆家嘴天际线。",
          "上午参观豫园和城隍庙商圈 → 前往人民广场和上海博物馆（请确认预约和闭馆信息）。",
          "漫步原法租界的武康路、安福路林荫街道并逛咖啡馆 → 晚上游览新天地。",
          "若行程为4—5天，可增加上海迪士尼或朱家角水乡一日游。",
          "若安排7天，可从容增加博物馆、美术馆和浦东滨江行程。"
        ],
        tip: "在黄浦江两岸都能欣赏外滩和浦东景色。出发前设置好移动支付和地图应用，并确认景点的预约要求。",
        facts: { capital: "北京", currency: "人民币（CNY）", language: "中文", weatherCity: "上海", missionName: "大韩民国驻上海总领事馆" }
      },
      India: {
        name: "印度",
        title: "德里与阿格拉四日莫卧儿遗产之旅",
        season: "10月至次年3月",
        budget: "每日约8万—15万韩元",
        transport: "市区使用网约车和德里地铁；城际火车提前预订",
        route: [
          "抵达新德里并休息，之后参观印度门和康诺特广场；乘坐正规出租车或使用网约车应用。",
          "游览老德里：红堡 → 贾玛清真寺 → 在月光集市乘坐人力车并逛美食小巷。",
          "清晨乘坐预订好的交通工具前往阿格拉 → 参观泰姬陵 → 在亚穆纳河对岸的梅赫塔布花园欣赏日落。",
          "参观阿格拉堡后返回德里，或在阿格拉住宿一晚。",
          "若行程为5—7天，可增加胡马雍陵、顾特卜塔和斋浦尔，组成黄金三角路线。"
        ],
        tip: "泰姬陵每周五闭馆，请在官方网站确认开放时间和门票条件。预留充足交通时间，确认瓶装水封口完好，并选择正规导游。",
        facts: { capital: "新德里", currency: "印度卢比（INR）", language: "印地语 · 英语", weatherCity: "德里", missionName: "大韩民国驻印度大使馆" }
      },
      Australia: {
        name: "澳大利亚",
        title: "悉尼四日港湾与海岸之旅",
        season: "9—11月 · 3—5月",
        budget: "每日约20万—30万韩元",
        transport: "Opal卡或非接触式支付；乘坐渡轮",
        route: [
          "环形码头 → 参观悉尼歌剧院外观或参加导览 → 漫步岩石区和悉尼海港大桥步行道。",
          "上午漫步邦迪海滩 → 根据体力选择邦迪至库吉海岸步道的路段 → 从库吉乘公共交通返回。",
          "乘渡轮前往塔龙加动物园或曼利，欣赏海港风光，晚上到达令港。",
          "参加蓝山一日游：从悉尼出发 → 游览卡通巴和三姐妹峰观景点 → 晚上返回。",
          "若行程为5—7天，可在蓝山住一晚，并分别安排悉尼美术馆和皇家植物园。"
        ],
        tip: "邦迪至库吉全程海岸步道约6公里，请穿舒适的鞋并带水。蓝山往返路程较长，建议预留一整天。",
        facts: { capital: "堪培拉", currency: "澳大利亚元（AUD）", language: "英语", weatherCity: "悉尼", missionName: "大韩民国驻悉尼总领事馆" }
      },
      "New Zealand": {
        name: "新西兰",
        title: "皇后镇五日湖畔与峡湾之旅",
        season: "12月至次年2月 · 3—5月",
        budget: "每日约22万—33万韩元",
        transport: "皇后镇市区步行；乘巴士参加米尔福德峡湾行程",
        route: [
          "抵达皇后镇 → 漫步瓦卡蒂普湖畔和市中心 → 回住宿地休息。",
          "乘坐天际缆车欣赏景色或选择户外活动 → 晚上在湖畔休闲。",
          "从皇后镇经蒂阿瑙前往米尔福德峡湾，乘船游览峡湾，建议在蒂阿瑙住宿一晚。",
          "从蒂阿瑙返回皇后镇。若自驾，请确认米尔福德公路沿途停靠点、天气和冬季路况。",
          "漫步箭镇历史街区，游览吉布斯顿谷酒庄，或体验皇后镇步道。",
          "若行程为6—7天，可增加鲁特本步道的一部分或瓦纳卡，并预留交通时间。"
        ],
        tip: "皇后镇到米尔福德峡湾单程驾车可能约需4.5小时。若当天往返，建议参加巴士团；冬季请确认道路、天气和防滑链要求。",
        facts: { capital: "惠灵顿", currency: "新西兰元（NZD）", language: "英语 · 毛利语", weatherCity: "皇后镇", missionName: "大韩民国驻新西兰大使馆" }
      },
      Fiji: {
        name: "斐济",
        title: "斐济四日苏瓦文化与海滩之旅",
        season: "5—10月",
        budget: "每日约18万—28万韩元",
        transport: "瑙索里机场乘车；市区乘出租车；岛际乘船",
        route: [
          "抵达苏瓦 → 参观瑟斯顿花园和斐济博物馆，了解群岛历史与文化。",
          "清晨游览苏瓦市政市场 → 漫步苏瓦手工艺中心和港口周边。",
          "确认天气后，在度假村海滩休闲，或参加提前预订的海岛游船浮潜。",
          "体验村落文化，或悠闲地享受海滩时光后离境。",
          "若行程为5—7天，可增加楠迪、丹娜努或马马努卡群岛住宿，并预留交通时间。"
        ],
        tip: "斐济博物馆和苏瓦市场的休息日及营业时间可能不同，请提前确认。海岛船班会受天气影响，不要把船程安排在出发当天。",
        facts: { capital: "苏瓦", currency: "斐济元（FJD）", language: "英语 · 斐济语", weatherCity: "苏瓦", missionName: "大韩民国驻斐济大使馆" }
      }
    },
    ja: {
      Japan: {
        name: "日本",
        title: "東京3日間・グルメ散策",
        season: "3〜5月 · 10〜11月",
        budget: "1日約13万〜20万ウォン",
        transport: "Suica・PASMO + JR・東京メトロ",
        route: [
          "渋谷駅ハチ公口 → 渋谷スクランブル交差点 → 明治神宮・原宿竹下通り。夜は新宿ゴールデン街周辺へ。",
          "午前は浅草寺・仲見世商店街を散策し、午後は上野公園・東京国立博物館・アメ横へ。",
          "東京駅丸の内を散歩した後、銀座の百貨店・歌舞伎座周辺へ。夜は有楽町の高架下で居酒屋を楽しみます。",
          "4〜5日間なら、表参道の建築散策と秋葉原の電気街を追加。",
          "7日間なら、鎌倉または箱根の日帰り旅行を追加。"
        ],
        tip: "GO TOKYOの3日間コースを参考に、東側（浅草・上野）と西側（渋谷・原宿）を日ごとに分けています。ICカードはコンビニでの支払いにも使えます。",
        facts: { capital: "東京", currency: "日本円（JPY）", language: "日本語", weatherCity: "東京", missionName: "駐日大韓民国大使館" }
      },
      "South Korea": {
        name: "韓国",
        title: "ソウル3日間・伝統とローカルな街歩き",
        season: "3〜5月 · 9〜11月",
        budget: "1日約8万〜15万ウォン",
        transport: "T-money・地下鉄、一部徒歩",
        route: [
          "開館時間に合わせて景福宮へ → 北村韓屋村の路地を散策 → 西村の通仁市場で昼食。住宅街では静かに過ごしましょう。",
          "聖水駅からソウルの森まで歩き、セレクトショップやカフェを巡った後、ソウルの森でひと休み。",
          "光化門・清渓川を散策し、日暮れごろ漢江公園へ移動して川辺の夜景を楽しみます。",
          "4〜5日間なら、昌徳宮・益善洞・南山のコースを追加。",
          "7日間なら、弘大・望遠市場、国立中央博物館、北岳山散策から好みに合わせて選びましょう。"
        ],
        tip: "北村は住民が暮らす地域です。静かに訪問してください。出発前に公式サイトで景福宮・博物館の休館日や予約の要否を確認しましょう。",
        facts: { capital: "ソウル", currency: "韓国ウォン（KRW）", language: "韓国語", weatherCity: "ソウル" }
      },
      Thailand: {
        name: "タイ",
        title: "バンコク3日間・寺院と川辺の旅",
        season: "11月〜2月",
        budget: "1日約7万〜13万ウォン",
        transport: "BTS・MRT + チャオプラヤー・エクスプレス・ボート",
        route: [
          "午前は王宮・エメラルド寺院を見学 → 徒歩でワット・ポーの涅槃仏へ → ター・ティエン船着場周辺で川辺の食事。",
          "午前にワット・アルンを訪れた後、川を渡り、午後はアイコンサイアムとサトーン船着場周辺へ。",
          "週末はチャトゥチャック市場へ。平日は夜にヤワラートの中華街で食べ歩きし、川辺の夜景を楽しみます。",
          "4〜5日間なら、アユタヤ遺跡の日帰りツアーを追加。",
          "7日間なら、水上マーケットまたは現地の料理教室と休息日を組み込みましょう。"
        ],
        tip: "王宮や寺院では肩と膝が隠れる服装が必要です。日中の暑さや交通渋滞を考慮し、寺院は午前、屋内の予定は日中に組みましょう。",
        facts: { capital: "バンコク", currency: "タイ・バーツ（THB）", language: "タイ語", weatherCity: "バンコク", missionName: "在タイ韓国大使館" }
      },
      Vietnam: {
        name: "ベトナム",
        title: "ハノイ3日間・旧市街散策",
        season: "10月〜4月",
        budget: "1日約6万〜11万ウォン",
        transport: "旧市街は徒歩・移動にはGrab",
        route: [
          "ホアンキエム湖と玉山祠 → 旧市街の36通りを散策 → ドンスアン市場でご当地スナックを味わいます。",
          "午前は文廟・国子監を見学 → ホーチミン廟周辺のバーディン広場へ → 西湖のカフェで休憩。",
          "タンロン遺跡またはベトナム女性博物館を見学 → 夜は旧市街のナイトマーケットへ（開催日を確認）。",
          "4〜5日間なら、ハロン湾またはニンビンの1泊ツアーを追加。",
          "7日間なら、ハノイ3日間とハロン湾・ニンビン各1〜2日間に分けます。"
        ],
        tip: "旧市街は徒歩で巡りやすい一方、歩道にバイクが駐車されていることもあります。道路は急に走らず、一定の速度で渡りましょう。",
        facts: { capital: "ハノイ", currency: "ベトナム・ドン（VND）", language: "ベトナム語", weatherCity: "ハノイ", missionName: "在ベトナム韓国大使館" }
      },
      Singapore: {
        name: "シンガポール",
        title: "シンガポール3日間・庭園と文化",
        season: "通年",
        budget: "1日約16万〜25万ウォン",
        transport: "MRT・EZ-Linkまたはタッチ決済",
        route: [
          "マリーナベイを散策 → マーライオン公園 → ガーデンズ・バイ・ザ・ベイのフラワードーム・クラウドフォレストへ。夜はスーパーツリーのライトショーの時間を確認。",
          "チャイナタウン・ヘリテージ・センター、佛牙寺、スリ・マリアマン寺院を見学 → マックスウェルまたはチャイナタウン・コンプレックスのホーカーセンターへ。",
          "カンポン・グラムのサルタン・モスクとハジ・レーンを散策 → シンガポール川のボートツアーまたはジュエル・チャンギへ。",
          "4〜5日間なら、セントーサのビーチとユニバーサル・スタジオに丸1日を充てます。",
          "7日間なら、リトル・インディア、国立博物館、ナイトサファリを追加。"
        ],
        tip: "ガーデンズ・バイ・ザ・ベイの温室は別途入場券が必要で、休館日がある場合もあります。屋外と冷房の強い屋内を行き来するため、薄手の上着を用意しましょう。",
        facts: { capital: "シンガポール", currency: "シンガポール・ドル（SGD）", language: "英語 · 中国語", weatherCity: "シンガポール", missionName: "在シンガポール韓国大使館" }
      },
      Indonesia: {
        name: "インドネシア",
        title: "バリ島4日間・ウブドと南部の海岸",
        season: "4〜10月",
        budget: "1日約9万〜17万ウォン",
        transport: "地域間はドライバー付き車・地域内は徒歩",
        route: [
          "ウブド中心部の宿にチェックイン → ウブド王宮・市場を訪問 → 暑くなる前にカンプハン・リッジを散策。",
          "早朝にテガラランの棚田へ → ティルタ・ウンプル寺院または美術館を訪問 → ウブドの伝統公演を鑑賞。",
          "南部へ移動し、スミニャックビーチやカフェで過ごして夕日を鑑賞。渋滞を見越して予定は控えめに。",
          "ウルワツ寺院の断崖で夕日とケチャックダンスを鑑賞し、終了後に宿へ戻ります。",
          "5〜7日間ならウブドに2泊以上し、サヌール・ヌサドゥアまたはヌサ・ペニダを追加。"
        ],
        tip: "渋滞時はウブドとウルワツの間に1.5〜2時間かかることがあります。同じ日に往復を詰め込みすぎないようにしましょう。寺院ではサロンを着用し、猿の近くでは荷物をしっかり管理してください。",
        facts: { capital: "ジャカルタ", currency: "インドネシア・ルピア（IDR）", language: "インドネシア語", weatherCity: "ウブド", missionName: "在インドネシア韓国大使館バリ分館" }
      },
      Philippines: {
        name: "フィリピン",
        title: "セブ4日間・マクタンの海を満喫",
        season: "12月〜5月",
        budget: "1日約9万〜16万ウォン",
        transport: "空港・リゾート送迎は事前予約、市内はGrab",
        route: [
          "マクタン・セブ国際空港に到着 → リゾートにチェックイン → マクタン・ニュータウンやビーチで休憩。",
          "天候と海の状況を確認し、マクタン発のアイランドホッピング・シュノーケリングへ。サンゴを守るルールを守りましょう。",
          "セブ市へ移動し、サン・ペドロ要塞、マゼラン・クロス、サント・ニーニョ教会をまとめて見学。",
          "マクタンでシーフードランチとビーチを楽しんだ後、空港へ移動。",
          "5〜7日間ならモアルボアルまたはボホールを追加し、島間の移動日は別に確保。"
        ],
        tip: "アイランドホッピングは波や天候で中止になることがあるため、到着直後ではなく旅程の中日に設定しましょう。ボートツアーには防水バッグと着替えが便利です。",
        facts: { capital: "マニラ", currency: "フィリピン・ペソ（PHP）", language: "フィリピノ語 · 英語", weatherCity: "セブ", missionName: "駐セブ大韓民国領事館" }
      },
      China: {
        name: "中国",
        title: "上海3日間・近代の街並みと旧市街",
        season: "3〜5月 · 10〜11月",
        budget: "1日約10万〜18万ウォン",
        transport: "上海地下鉄・Alipayの交通決済",
        route: [
          "夕暮れ時に外灘の約1.5kmの川沿いを散策 → 黄浦江を渡って陸家嘴のスカイラインを眺めます。",
          "午前は豫園と城隍廟の商業エリアへ → 人民広場・上海博物館へ（予約・休館日を確認）。",
          "旧フランス租界の武康路・安福路の並木道やカフェを散策 → 夜は新天地へ。",
          "4〜5日間なら、上海ディズニーまたは水郷の朱家角を1日追加。",
          "7日間なら、博物館・美術館や浦東の川沿いをゆっくり追加。"
        ],
        tip: "外灘と浦東の景色は川の両岸から楽しめます。出発前にモバイル決済と地図アプリを設定し、観光スポットの予約条件を確認しましょう。",
        facts: { capital: "北京", currency: "中国人民元（CNY）", language: "中国語", weatherCity: "上海", missionName: "駐上海大韓民国総領事館" }
      },
      India: {
        name: "インド",
        title: "デリー・アグラ4日間・ムガル遺産",
        season: "10月〜3月",
        budget: "1日約8万〜15万ウォン",
        transport: "市内は配車サービス・デリーメトロ、都市間列車は事前予約",
        route: [
          "ニューデリー到着後に休憩し、インド門とコンノート・プレイスへ。移動には正規タクシーや配車アプリを利用。",
          "オールドデリーのレッド・フォート → ジャーマー・マスジド → チャンドニー・チョークで人力車と食べ歩き。",
          "早朝に予約済みの交通手段でアグラへ → タージ・マハルを見学 → ヤムナー川対岸のメフタブ・バーグで夕日を鑑賞。",
          "アグラ城を見学後、デリーへ戻るかアグラに宿泊。",
          "5〜7日間ならフマーユーン廟、クトゥブ・ミナール、ジャイプールを追加してゴールデン・トライアングルに。"
        ],
        tip: "タージ・マハルは金曜日が休館です。公式サイトで開館時間とチケット条件を確認しましょう。移動時間に余裕を持ち、封がされた飲料水や正規ガイドを確認してください。",
        facts: { capital: "ニューデリー", currency: "インド・ルピー（INR）", language: "ヒンディー語 · 英語", weatherCity: "デリー", missionName: "在インド韓国大使館" }
      },
      Australia: {
        name: "オーストラリア",
        title: "シドニー4日間・港と海岸",
        season: "9〜11月 · 3〜5月",
        budget: "1日約20万〜30万ウォン",
        transport: "Opalカードまたはタッチ決済・フェリー",
        route: [
          "サーキュラー・キー → オペラハウスの外観見学またはツアー → ロックス地区とハーバーブリッジの歩道へ。",
          "午前はボンダイビーチを散策 → 体力に合わせてボンダイ〜クージー海岸遊歩道を歩く → クージーから公共交通で戻ります。",
          "フェリーでタロンガ動物園またはマンリーへ行き、港の景色を楽しんだ後、夕方はダーリング・ハーバーへ。",
          "ブルーマウンテンズ日帰りツアー：シドニーを出発 → カトゥーンバ・スリーシスターズ展望台 → 夜に戻ります。",
          "5〜7日間ならブルーマウンテンズに1泊し、シドニーの美術館と植物園は別の日に。"
        ],
        tip: "ボンダイ〜クージーの全行程は約6kmです。歩きやすい靴と水を用意しましょう。ブルーマウンテンズは往復移動が長いため、1日全体を空けるのがおすすめです。",
        facts: { capital: "キャンベラ", currency: "オーストラリア・ドル（AUD）", language: "英語", weatherCity: "シドニー", missionName: "駐シドニー大韓民国総領事館" }
      },
      "New Zealand": {
        name: "ニュージーランド",
        title: "クイーンズタウン5日間・湖とフィヨルド",
        season: "12〜2月 · 3〜5月",
        budget: "1日約22万〜33万ウォン",
        transport: "クイーンズタウン市内は徒歩・ミルフォード・サウンドへはツアーバス",
        route: [
          "クイーンズタウン到着 → ワカティプ湖畔と市街地を散策 → 宿で休憩。",
          "スカイライン・ゴンドラから景色を楽しむか、好みのアウトドア体験へ → 夜は湖畔で過ごします。",
          "クイーンズタウンからテ・アナウ経由でミルフォード・サウンドへ移動し、フィヨルドクルーズへ。テ・アナウ泊がおすすめです。",
          "テ・アナウからクイーンズタウンへ戻ります。自分で運転する場合はミルフォード・ロードの立ち寄り先、天候、冬季の道路状況を確認。",
          "アロータウンの歴史ある街並みやギブストン・バレーのワイナリーを訪れるか、クイーンズタウンのトレイルを歩きます。",
          "6〜7日間ならルートバーン・トラックの一部またはワナカを追加し、移動日を確保。"
        ],
        tip: "クイーンズタウンからミルフォード・サウンドまで、車で片道約4時間30分かかる場合があります。日帰り往復にはツアーバスがおすすめです。冬は道路・天候とチェーン規則を確認してください。",
        facts: { capital: "ウェリントン", currency: "ニュージーランド・ドル（NZD）", language: "英語 · マオリ語", weatherCity: "クイーンズタウン", missionName: "在ニュージーランド韓国大使館" }
      },
      Fiji: {
        name: "フィジー",
        title: "フィジー4日間・スバの文化とビーチ",
        season: "5〜10月",
        budget: "1日約18万〜28万ウォン",
        transport: "ナウソリ空港から車・市内はタクシー・島間は船",
        route: [
          "スバ到着 → サーストン・ガーデンとフィジー博物館を訪れ、島々の歴史や文化を知ります。",
          "早朝にスバ市営市場へ → スバ・ハンディクラフト・センターや港周辺を散策。",
          "天候を確認し、リゾートのビーチで過ごすか、事前予約した島行きボートツアーでシュノーケリング。",
          "村の文化体験またはゆったりしたビーチ休暇を楽しんでから出発。",
          "5〜7日間ならナンディ・デナラウまたはママヌザ諸島での宿泊を追加し、移動日を確保。"
        ],
        tip: "フィジー博物館とスバ市場は休館日・営業時間が異なる場合があるため、訪問前に確認しましょう。島行きの船は天候で変更になることがあるので、出発当日の船便は避けてください。",
        facts: { capital: "スバ", currency: "フィジー・ドル（FJD）", language: "英語 · フィジー語", weatherCity: "スバ", missionName: "在フィジー韓国大使館" }
      }
    }
  };

  window.BYTRIP_PLAN_TRANSLATIONS = window.BYTRIP_PLAN_TRANSLATIONS || {};
  Object.keys(translations).forEach(function (lang) {
    window.BYTRIP_PLAN_TRANSLATIONS[lang] = Object.assign(
      window.BYTRIP_PLAN_TRANSLATIONS[lang] || {},
      translations[lang]
    );
  });
})();
