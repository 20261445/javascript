(function () {
  const profile = (name, title, season, transport, route, tip, capital, currency, language) => ({
    name,
    title,
    season,
    transport,
    route,
    tip,
    facts: { capital, currency, language }
  });

  const translations = {
    en: {
      Afghanistan: profile("Afghanistan", "Kabul Heritage in 3 Days", "Spring and autumn", "Pre-booked vehicles for city travel", [
        "Visit Babur Gardens and Kabul Old City's historic quarter during daylight.",
        "Explore the cultural district around the National Museum and sample local cuisine.",
        "Browse Kabul Bazaar's handicrafts and return to your accommodation early."
      ], "Before travelling, check the latest South Korean Ministry of Foreign Affairs travel advisory and local movement restrictions.", "Kabul", "Afghan afghani (AFN)", "Dari and Pashto"),
      Armenia: profile("Armenia", "Yerevan and Views of Ararat in 3 Days", "May–June and September–October", "Walk in Yerevan; guided trips outside the city", [
        "Walk from Republic Square and the History Museum to the Cascade steps.",
        "Take a day trip to Garni Temple and Geghard Monastery.",
        "Visit Etchmiadzin Cathedral and Vernissage craft market."
      ], "Movement may be restricted near border areas outside the capital; check local notices.", "Yerevan", "Armenian dram (AMD)", "Armenian"),
      Azerbaijan: profile("Azerbaijan", "Baku Old City and Caspian Sea in 3 Days", "April–June and September–October", "Baku Metro, taxis, and guided day trips", [
        "Explore Maiden Tower and the Palace of the Shirvanshahs within Icherisheher's walls.",
        "Visit the Heydar Aliyev Center, Baku Boulevard, and the Caspian waterfront.",
        "Take a day trip to the Gobustan rock carvings and mud volcanoes."
      ], "Exclude Nagorno-Karabakh and restricted border areas from your itinerary.", "Baku", "Azerbaijani manat (AZN)", "Azerbaijani and Russian"),
      Bangladesh: profile("Bangladesh", "Dhaka History and Riverfront in 3 Days", "November–February", "Ride-hailing in Dhaka; pre-booked guide", [
        "Visit Lalbagh Fort and Ahsan Manzil in Old Dhaka in the morning.",
        "See Dhakeshwari Temple and the exterior of the National Parliament House, then take a café break.",
        "Explore Sadarghat river port and local food around New Market."
      ], "Allow extra travel time for congestion and flooding during the monsoon.", "Dhaka", "Bangladeshi taka (BDT)", "Bengali"),
      Bahrain: profile("Bahrain", "Manama Culture and Island Coast in 3 Days", "November–March", "Taxis and ride-hailing", [
        "Walk the Bahrain National Museum and Muharraq Pearling Path heritage sites.",
        "Visit Bahrain Fort and enjoy sunset by the coast.",
        "Browse the Manama Souq for spices and pearl handicrafts."
      ], "Dress modestly when visiting religious sites and limit outdoor activities at midday.", "Manama", "Bahraini dinar (BHD)", "Arabic"),
      Bhutan: profile("Bhutan", "Thimphu and Paro Valleys in 3 Days", "March–May and September–November", "Licensed guide and private vehicle", [
        "See Tashichho Dzong and the Buddha Dordenma viewpoint in Thimphu, then visit the city market.",
        "Travel to Paro and walk around Rinpung Dzong and the Paro Valley.",
        "If fitness and weather allow, plan a round trip to the Taktsang Monastery trailhead."
      ], "Bhutan requires permits, guides, and a Sustainable Development Fee; check the official tourism authority for current rules.", "Thimphu", "Bhutanese ngultrum (BTN) and Indian rupee (INR)", "Dzongkha"),
      Brunei: profile("Brunei", "Bandar Seri Begawan's Water Village in 3 Days", "January–April and July–October", "Taxis, water taxis, and pre-booked vehicles", [
        "Visit the Omar Ali Saifuddien Mosque and Royal Regalia Museum.",
        "Take a water-taxi tour of Kampong Ayer and visit local homes.",
        "Join a guided rainforest tour in Ulu Temburong National Park."
      ], "Check mosque visiting hours and prayer times, and dress conservatively.", "Bandar Seri Begawan", "Brunei dollar (BND) and Singapore dollar (SGD)", "Malay"),
      Cambodia: profile("Cambodia", "Phnom Penh and Siem Reap Heritage in 3 Days", "November–February", "Tuk-tuks, ride-hailing, and intercity buses", [
        "Explore Phnom Penh's Royal Palace, Silver Pagoda, and riverfront.",
        "Travel to Siem Reap for sunrise at Angkor Wat, Angkor Thom's South Gate, and Bayon Temple.",
        "Visit Ta Prohm and tour Angkor Archaeological Park's Small Circuit."
      ], "Buy Angkor passes through the official Angkor Enterprise and follow temple dress rules.", "Phnom Penh", "Cambodian riel (KHR) and US dollar (USD)", "Khmer"),
      Cyprus: profile("Cyprus", "Nicosia and the Southern Coast in 3 Days", "April–June and September–October", "Buses and rental cars", [
        "Walk Nicosia's old city walls and the historic area around Ledra Street.",
        "Combine the ancient site of Kourion with Limassol's old harbour.",
        "Visit Paphos Archaeological Park and the Tombs of the Kings."
      ], "Check the island's administrative boundaries and crossing-point requirements in advance.", "Nicosia", "Euro (EUR)", "Greek and Turkish"),
      Georgia: profile("Georgia", "Tbilisi Old Town and Mtskheta in 3 Days", "May–June and September–October", "Tbilisi Metro, taxis, and guided day trips", [
        "Link Narikala Fortress, the Abanotubani sulfur-bath district, and the Bridge of Peace.",
        "Take a day trip to Svetitskhoveli Cathedral and Jvari Monastery in Mtskheta.",
        "Explore the Dry Bridge flea market and museums along Rustaveli Avenue."
      ], "Mountain roads may close seasonally; check road conditions before setting out.", "Tbilisi", "Georgian lari (GEL)", "Georgian"),
      "Hong Kong": profile("Hong Kong", "Hong Kong Island and Kowloon in 3 Days", "October–December", "MTR, Octopus card, and ferries", [
        "Ride the Central–Mid-Levels Escalator, visit Tai Kwun, and take the Peak Tram for city views.",
        "See the Avenue of Stars and Clock Tower in Tsim Sha Tsui, then ride the Star Ferry.",
        "Visit Wong Tai Sin Temple and explore the lanes of Mong Kok's Ladies' Market."
      ], "The MTR and ferries make city travel easy; wear comfortable shoes for walks.", "Hong Kong", "Hong Kong dollar (HKD)", "Chinese and English"),
      Iran: profile("Iran", "Tehran Museums and Gardens in 3 Days", "March–May and September–November", "Pre-arranged city transfers and guides", [
        "Explore Golestan Palace and the historic Tehran Bazaar.",
        "Visit the National Museum and the Abgineh Museum of Glass and Ceramics.",
        "Choose the Sa'dabad Palace complex or views from Milad Tower."
      ], "Entry, payment, connectivity, and travel-advisory restrictions can change; check official notices before departure.", "Tehran", "Iranian rial (IRR)", "Persian (Farsi)"),
      Iraq: profile("Iraq", "Baghdad Cultural Heritage in 3 Days", "October–April", "Official guide and pre-booked vehicle", [
        "See Mesopotamian artefacts at the Iraq Museum.",
        "Visit the bookshops of Al-Mutanabbi Street and the historic Tigris riverfront.",
        "View the Abbasid Palace and Al-Mustansiriya School from outside and explore the surrounding area."
      ], "Security and entry restrictions vary greatly by region; check official travel advisories and local guidance first.", "Baghdad", "Iraqi dinar (IQD)", "Arabic and Kurdish"),
      Israel: profile("Israel", "Jerusalem Old City Cultural Route in 3 Days", "March–May and September–November", "Urban public transport and authorised tours", [
        "Follow official visitor routes through Jerusalem's walls and the Old City's major religious and historic quarters.",
        "Focus on museums requiring advance reservations, such as the Israel Museum and Yad Vashem.",
        "Walk the Tel Aviv waterfront and explore Carmel Market."
      ], "Security conditions and access controls can change at any time; check foreign ministry advisories and local notices.", "Jerusalem", "Israeli new shekel (ILS)", "Hebrew and Arabic"),
      Jordan: profile("Jordan", "Amman and Petra in 3 Days", "March–May and September–November", "Private intercity transfers and tours", [
        "Explore Amman's Citadel, Roman Theatre, and downtown souks.",
        "Travel from Amman to Petra and walk through the Siq to the Treasury.",
        "Choose the Petra Monastery trail or a Wadi Rum desert tour."
      ], "Petra and Wadi Rum are far apart; plan overnight stops and check attraction hours.", "Amman", "Jordanian dinar (JOD)", "Arabic"),
      Kazakhstan: profile("Kazakhstan", "Astana and Almaty in 3 Days", "May–June and September", "Ride-hailing in cities; domestic flights and trains between cities", [
        "Walk around Astana's Baiterek Tower, Nur Alem EXPO area, and the Ishim River.",
        "In Almaty, visit Panfilov Park, the wooden Zenkov Cathedral, and Green Bazaar.",
        "Visit Medeu skating rink and the mountain viewpoint at Shymbulak."
      ], "Astana and Almaty are far apart; allow for domestic flight time on a short trip.", "Astana", "Kazakhstani tenge (KZT)", "Kazakh and Russian"),
      Kuwait: profile("Kuwait", "Kuwait City Coast and Culture in 3 Days", "November–March", "Taxis and ride-hailing", [
        "Enjoy the Kuwait Towers viewpoint and a walk along the corniche.",
        "Check visitor arrangements for the Grand Mosque, then explore Souq Al-Mubarakiya.",
        "Choose the Tareq Rajab Museum or the Scientific Center and Marina Beach."
      ], "Summer outdoor activities can be extremely hot; favour indoor sights and sunset walks.", "Kuwait City", "Kuwaiti dinar (KWD)", "Arabic"),
      Kyrgyzstan: profile("Kyrgyzstan", "Bishkek and Issyk-Kul Lake in 3 Days", "June–September", "Private intercity vehicle and local guide", [
        "Explore Ala-Too Square, Osh Bazaar, and the National History Museum.",
        "Take a day trip to Burana Tower and the Tokmok archaeological site in the Chuy Valley.",
        "See the petroglyphs at Cholpon-Ata and views of Issyk-Kul's north shore."
      ], "Mountain roads depend on weather and season; plan long drives with a local driver.", "Bishkek", "Kyrgyzstani som (KGS)", "Kyrgyz and Russian"),
      Laos: profile("Laos", "Vientiane and Luang Prabang in 3 Days", "November–February", "Intercity high-speed rail and tuk-tuks", [
        "Walk from Pha That Luang to Patuxai and the Mekong night market in Vientiane.",
        "Take the high-speed train to Luang Prabang and explore Wat Xieng Thong and old-town temples.",
        "Watch sunset from Mount Phousi; observe the morning alms-giving quietly and respectfully."
      ], "Allow time for rail reservations and station security checks; dress modestly at temples.", "Vientiane", "Lao kip (LAK)", "Lao"),
      Lebanon: profile("Lebanon", "Beirut's Historic Coast in 3 Days", "April–June and September–October", "Locally verified vehicle and guide", [
        "Visit the National Museum of Beirut and downtown historic district during daylight.",
        "Walk along the Raouché Pigeon Rocks waterfront and explore Hamra's cultural quarter.",
        "Consider a day trip to Byblos' ancient harbour only after checking security and road notices."
      ], "Local security and flight operations can change rapidly; check official travel advisories.", "Beirut", "Lebanese pound (LBP)", "Arabic and French"),
      Macau: profile("Macau", "Macau World Heritage and Peninsula Walk in 3 Days", "October–December and March–April", "Light rail, buses, and hotel shuttles", [
        "Walk Senado Square, St. Dominic's Church, and the Ruins of St. Paul's.",
        "Visit Mount Fortress and the Macau Museum, then spend the evening in Taipa Village.",
        "Stroll the waterfront in Coloane Village and enjoy the view from Guia Fortress."
      ], "The heritage district involves extensive walking; wear comfortable shoes and check casino age restrictions.", "Macau", "Macanese pataca (MOP)", "Chinese and Portuguese"),
      Malaysia: profile("Malaysia", "Kuala Lumpur and Penang in 3 Days", "March–September", "Kuala Lumpur MRT, Grab, and domestic flights", [
        "See the Petronas Twin Towers and KLCC Park, then head to Bukit Bintang and Jalan Alor night market.",
        "Visit Batu Caves early, followed by Central Market and Merdeka Square.",
        "Allow at least a day for travel to Penang and explore George Town's murals, Clan Jetties, and local food."
      ], "Allow separate travel time between Kuala Lumpur and Penang, and check dress rules at religious sites.", "Kuala Lumpur", "Malaysian ringgit (MYR)", "Malay and English"),
      Maldives: profile("Maldives", "Malé and Coral Islands in 3 Days", "January–April", "Resort-arranged speedboat or seaplane, booked in advance", [
        "Briefly visit Malé's Grand Friday Mosque, Sultan Park, and National Museum.",
        "Transfer to your pre-booked resort island for lagoon and house-reef snorkelling.",
        "Enjoy a guided reef experience and beach time, returning in line with boat schedules."
      ], "Transfers from Malé airport are often arranged by the resort; share your flight arrival time with your accommodation.", "Malé", "Maldivian rufiyaa (MVR)", "Dhivehi"),
      Mongolia: profile("Mongolia", "Ulaanbaatar and Terelj in 3 Days", "June–September", "Private vehicle with driver and guide outside the capital", [
        "Visit Sükhbaatar Square, the Chinggis Khaan Museum, and Gandantegchinlen Monastery.",
        "Travel to Gorkhi-Terelj National Park for Turtle Rock and the Aryabal Temple viewpoint trail.",
        "Visit the Chinggis Khaan Statue Complex and experience a nomadic ger before returning to the city."
      ], "The Gobi and Kharkhorin are far from Ulaanbaatar; plan a separate 5–7 day tour rather than rushing them into three days.", "Ulaanbaatar", "Mongolian tögrög (MNT)", "Mongolian"),
      Myanmar: profile("Myanmar", "Yangon Cultural Heritage Route in 3 Days", "November–February", "Authorised vehicle and guide after checking travel advisories", [
        "Visit Shwedagon Pagoda in Yangon after checking opening hours and dress rules.",
        "Explore downtown Yangon's colonial-era architecture and the area around Bogyoke Market.",
        "Walk around Kandawgyi Lake and visit a local cultural museum."
      ], "Security, curfews, and access restrictions vary by area; check the latest official travel advisory before departure.", "Naypyidaw", "Myanmar kyat (MMK)", "Burmese"),
      Nepal: profile("Nepal", "Kathmandu Valley Heritage in 3 Days", "October–November and March–April", "City taxis and mountain guides", [
        "Explore Kathmandu Durbar Square and the lanes around Kumari Ghar.",
        "Take in the valley view from Swayambhunath, then visit Patan Durbar Square.",
        "See the religious heritage around Boudhanath Stupa and Pashupatinath Temple."
      ], "Trekking may require altitude acclimatisation, permits, and a guide; avoid strenuous high-altitude hikes on a three-day visit.", "Kathmandu", "Nepalese rupee (NPR)", "Nepali"),
      Oman: profile("Oman", "Muscat Coast and Mountain Culture in 3 Days", "October–April", "Taxis, pre-booked vehicles, and guides", [
        "Check visiting hours for Sultan Qaboos Grand Mosque, then walk Muttrah Corniche.",
        "Explore Muttrah Souq, the exterior of Al Alam Palace, and old Muscat harbour.",
        "Choose a day trip to Nizwa Fort and Souq or a nature outing to Wadi Shab."
      ], "Check mosque dress rules, wadi water levels, and mountain-road conditions.", "Muscat", "Omani rial (OMR)", "Arabic"),
      Pakistan: profile("Pakistan", "Islamabad Culture and Lahore in 3 Days", "October–March", "Official vehicle and local guide", [
        "Visit Faisal Mosque, Pakistan Monument, and Lok Virsa Museum.",
        "Travel to Lahore to explore the Badshahi Mosque and Lahore Fort heritage area.",
        "Consider the Wagah border ceremony only after checking whether it is open and reviewing local safety notices."
      ], "Permits and safety conditions differ by region; follow foreign ministry advisories and local authorities' guidance.", "Islamabad", "Pakistani rupee (PKR)", "Urdu and English"),
      Palestine: profile("Palestine", "Ramallah and Bethlehem Cultural Route in 3 Days", "March–May and September–November", "Pre-booked vehicle and guide, subject to service availability", [
        "Visit the Mahmoud Darwish Museum and cultural venues in Ramallah's old town.",
        "See the Church of the Nativity and Bethlehem's old-town craft lanes after checking access conditions.",
        "Choose a local museum or cultural centre after confirming it is open that day."
      ], "Check official advisories and whether movement is possible before setting out; checkpoints, restrictions, and security conditions can change rapidly.", "Ramallah", "Israeli new shekel (ILS), Jordanian dinar (JOD), and Egyptian pound (EGP)", "Arabic"),
      Qatar: profile("Qatar", "Doha Museums and Souq in 3 Days", "November–March", "Doha Metro and taxis", [
        "Visit the Museum of Islamic Art and walk along the Doha Corniche.",
        "Explore the National Museum of Qatar and the Mina District harbour area.",
        "Browse the spice and textile lanes of Souq Waqif and enjoy a local meal."
      ], "Bring a light layer for strong indoor air-conditioning and check cultural venues' opening days.", "Doha", "Qatari riyal (QAR)", "Arabic"),
      Russia: profile("Russia", "Moscow Historic Centre in 3 Days", "May–June and September", "Moscow Metro and intercity trains", [
        "Check ticket availability and opening days for Red Square and the Kremlin Museums.",
        "Visit the Tretyakov Gallery and walk through Zaryadye Park.",
        "Explore Moscow's ornate Metro stations and walk along Arbat Street."
      ], "Sanctions may severely affect payments, flights, and consular assistance; check official notices before departure.", "Moscow", "Russian ruble (RUB)", "Russian"),
      "Saudi Arabia": profile("Saudi Arabia", "Riyadh Heritage and Modern Architecture in 3 Days", "October–March", "Domestic flights between cities; ride-hailing in Riyadh", [
        "Visit Masmak Fortress and the At-Turaif District in Diriyah.",
        "Explore the National Museum and modern architecture around King Abdullah Financial District.",
        "Spend the evening on Riyadh Boulevard or at a local souq and café."
      ], "Check cultural and dress expectations and advance booking requirements; avoid outdoor plans at midday.", "Riyadh", "Saudi riyal (SAR)", "Arabic"),
      "Sri Lanka": profile("Sri Lanka", "Colombo and Kandy Culture in 3 Days", "December–March in the southwest; May–September in the east", "Intercity trains and pre-booked vehicles", [
        "Walk through Colombo Fort, visit Gangaramaya Temple, and stroll Galle Face Green.",
        "Travel by train or vehicle to Kandy and visit the Temple of the Tooth and Kandy Lake.",
        "Visit the Royal Botanic Gardens at Peradeniya or Kandy Market before returning."
      ], "Monsoon seasons differ by region; choose your coast accordingly and reserve train seats early.", "Colombo", "Sri Lankan rupee (LKR)", "Sinhala and Tamil"),
      Syria: profile("Syria", "Damascus Heritage Research Route in 3 Days", "March–May and September–November", "Travel only with official permission and after confirming safety", [
        "Plan a visit to the Umayyad Mosque and nearby Old Damascus heritage only after confirming official access.",
        "Check the National Museum and historic markets' operating status and travel restrictions.",
        "Visit only cultural sites permitted by local authorities, during daylight."
      ], "First check official information on current security, sanctions, and site access. Use this sample itinerary only if safety is confirmed.", "Damascus", "Syrian pound (SYP)", "Arabic"),
      Taiwan: profile("Taiwan", "Taipei Food and Walks in 3 Days", "October–December and March–May", "Taipei Metro, EasyCard, and rail", [
        "Explore Longshan Temple, Bopiliao Historic Block, and the lanes of Ximending.",
        "Visit the National Palace Museum in the morning and Shilin Night Market in the evening.",
        "See Chiang Kai-shek Memorial Hall, cafés on Yongkang Street, and the Taipei 101 observatory."
      ], "Sample small bites at several night-market stalls and check ahead for popular exhibit and observatory tickets.", "Taipei", "New Taiwan dollar (TWD)", "Mandarin Chinese"),
      Tajikistan: profile("Tajikistan", "Dushanbe and Hisor Heritage in 3 Days", "May–September", "City taxis and private vehicles for mountain travel", [
        "Walk past the National Museum, Rudaki Park, and the Ismaili Somoni Monument in Dushanbe.",
        "Take a day trip to Hisor Fortress and the nearby madrasa ruins.",
        "Browse Mehrgon Bazaar and sample local crafts and food."
      ], "The Pamir Highway requires a longer itinerary, permits, and vehicle arrangements; plan it separately from a city visit.", "Dushanbe", "Tajikistani somoni (TJS)", "Tajik and Russian"),
      "Timor-Leste": profile("Timor-Leste", "Dili Coast and Independence History in 3 Days", "May–November", "City taxis and pre-booked vehicles", [
        "Learn about recent history at Tais Market, the independence monument, and the Resistance Museum.",
        "Hike to the Cristo Rei viewpoint early in the morning and return the same way.",
        "Walk Dili's coast; consider an Atauro Island boat trip after confirming service."
      ], "Island boats and road travel are affected by schedules and weather; leave room for delays.", "Dili", "US dollar (USD)", "Tetum and Portuguese"),
      Turkey: profile("Turkey", "Istanbul and Cappadocia in 3 Days", "April–June and September–October", "Urban public transport and intercity high-speed trains", [
        "Explore Sultanahmet Square and the historic area around Hagia Sophia.",
        "Visit the Grand Bazaar, walk across Galata Bridge, and take a Bosphorus ferry.",
        "Fly to Cappadocia to visit Göreme Open-Air Museum and enjoy valley viewpoints."
      ], "Istanbul and Cappadocia are separate regions; include domestic flight or rail travel time in your plan.", "Ankara", "Turkish lira (TRY)", "Turkish"),
      Turkmenistan: profile("Turkmenistan", "Ashgabat Architecture and Ancient Merv in 3 Days", "April–May and September–October", "Tour vehicle with advance permits", [
        "See Ashgabat's Independence Monument, National Museum, and Arch of Neutrality.",
        "Explore the Turkmenbashi Ruhy Mosque and the city's marble architecture.",
        "Plan Merv Archaeological Park as a guided trip with long-distance travel and permits included."
      ], "Visa, invitation letter, and tourism permits can be demanding; check official entry rules and allow time for approvals.", "Ashgabat", "Turkmenistani manat (TMT)", "Turkmen and Russian"),
      "United Arab Emirates": profile("United Arab Emirates", "Dubai and Abu Dhabi in 3 Days", "November–March", "Dubai Metro, taxis, and intercity buses to Abu Dhabi", [
        "Visit Downtown Dubai, Burj Khalifa, and Dubai Mall around your observatory booking.",
        "Explore Al Fahidi Historic District, take an abra across Dubai Creek, and visit the souqs.",
        "Combine Abu Dhabi's Sheikh Zayed Grand Mosque with Louvre Abu Dhabi."
      ], "Allow travel time between Dubai and Abu Dhabi and check dress rules for mosque visits.", "Abu Dhabi", "UAE dirham (AED)", "Arabic"),
      Uzbekistan: profile("Uzbekistan", "Tashkent and Samarkand Silk Road in 3 Days", "April–May and September–October", "Intercity high-speed trains and city Metro", [
        "Explore the Hazrati Imam Complex and Chorsu Bazaar in Tashkent.",
        "Take the high-speed train to Samarkand and see Registan Square illuminated at night.",
        "Visit Gur-e-Amir Mausoleum, Bibi-Khanym Mosque, and Siab Bazaar."
      ], "Reserve high-speed train seats in advance and check opening hours for historic sites.", "Tashkent", "Uzbekistani soʻm (UZS)", "Uzbek and Russian"),
      Yemen: profile("Yemen", "Sana'a Heritage Research Route in 3 Days", "October–March", "Travel only with authorised arrangements after checking advisories", [
        "Consider Sana'a Old City's traditional tower houses and bazaar only after confirming local access.",
        "Visit the National Museum and historic buildings only after confirming official permission and opening status.",
        "Keep to a short route focused on cultural venues approved by local authorities."
      ], "Conflict and security conditions can deteriorate severely; check the latest foreign ministry advisory and do not travel unless safety is assured.", "Sana'a", "Yemeni rial (YER)", "Arabic")
    },
    zh: {
      Afghanistan: profile("阿富汗", "喀布尔文化遗产三日游", "春季和秋季", "市内出行使用提前预约的车辆", [
        "白天参观巴布尔花园和喀布尔老城历史街区。",
        "游览国家博物馆周边文化区并品尝当地美食。",
        "逛喀布尔市集的手工艺品，并尽早返回住处。"
      ], "出行前请查看韩国外交部最新旅行警报及当地交通限制。", "喀布尔", "阿富汗尼（AFN）", "达里语、普什图语"),
      Armenia: profile("亚美尼亚", "埃里温与亚拉腊山景三日游", "5–6月、9–10月", "埃里温步行，市外参加导览行程", [
        "从共和国广场和历史博物馆步行至阶梯艺术中心。",
        "参加加尼神庙与格加尔德修道院一日游。",
        "参观埃奇米阿津大教堂和维尔尼萨日手工艺市场。"
      ], "首都以外的边境地区可能限制通行，请留意当地公告。", "埃里温", "亚美尼亚德拉姆（AMD）", "亚美尼亚语"),
      Azerbaijan: profile("阿塞拜疆", "巴库老城与里海三日游", "4–6月、9–10月", "巴库地铁、出租车及市外导览", [
        "漫步伊切里谢赫尔城墙内的少女塔和希尔凡沙宫。",
        "参观盖达尔·阿利耶夫中心、巴库大道和里海海滨。",
        "一日游前往戈布斯坦岩画和泥火山。"
      ], "请勿将纳戈尔诺-卡拉巴赫及部分受限边境地区纳入行程。", "巴库", "阿塞拜疆马纳特（AZN）", "阿塞拜疆语、俄语"),
      Bangladesh: profile("孟加拉国", "达卡历史与河畔三日游", "11月至2月", "达卡使用网约车并提前预约导游", [
        "上午参观老达卡的拉尔巴格堡和阿赫桑曼济勒宫。",
        "参观达凯什瓦里寺和国民议会大厦外观，然后在咖啡馆休息。",
        "游览萨达尔加特河港及新市场周边，品尝当地美食。"
      ], "考虑交通拥堵和雨季积水，预留充足的路途时间。", "达卡", "孟加拉塔卡（BDT）", "孟加拉语"),
      Bahrain: profile("巴林", "麦纳麦文化与海岛海岸三日游", "11月至3月", "出租车和网约车", [
        "参观巴林国家博物馆，并漫步穆哈拉格珍珠之路遗产区。",
        "游览巴林堡遗址，在海岸欣赏日落。",
        "逛麦纳麦市集，选购香料和珍珠工艺品。"
      ], "参观宗教场所时请穿着端庄，并减少正午户外活动。", "麦纳麦", "巴林第纳尔（BHD）", "阿拉伯语"),
      Bhutan: profile("不丹", "廷布与帕罗山谷三日游", "3–5月、9–11月", "持证导游和专车", [
        "游览廷布扎西确宗和大佛多登玛观景点，再逛市集。",
        "前往帕罗，漫步林蓬宗及帕罗山谷。",
        "体力和天气允许时，可安排往返虎穴寺步道入口的行程。"
      ], "不丹旅游须遵守许可、导游及可持续发展费规定；请向官方旅游机构查询最新要求。", "廷布", "不丹努尔特鲁姆（BTN）、印度卢比（INR）", "宗卡语"),
      Brunei: profile("文莱", "斯里巴加湾市水上村落三日游", "1–4月、7–10月", "出租车、水上出租船和预约车辆", [
        "参观奥马尔·阿里·赛义夫丁清真寺和皇家礼仪博物馆。",
        "乘水上出租船游览甘榜亚逸水上村落，并探访当地民居。",
        "参加乌鲁淡布隆国家公园热带雨林导览。"
      ], "请确认清真寺开放及礼拜时间，并准备保守得体的服装。", "斯里巴加湾市", "文莱元（BND）、新加坡元（SGD）", "马来语"),
      Cambodia: profile("柬埔寨", "金边与暹粒遗产三日游", "11月至2月", "嘟嘟车、网约车和城际巴士", [
        "游览金边王宫、银阁寺和河滨步道。",
        "前往暹粒，在吴哥窟看日出，游览吴哥城南门和巴戎寺。",
        "参观塔普伦寺，并游览吴哥考古公园小圈。"
      ], "请通过官方吴哥企业购买门票，并遵守寺庙着装规定。", "金边", "柬埔寨瑞尔（KHR）、美元（USD）", "高棉语"),
      Cyprus: profile("塞浦路斯", "尼科西亚与南部海岸三日游", "4–6月、9–10月", "巴士和租车", [
        "漫步尼科西亚老城城墙及莱德拉街周边历史街区。",
        "安排库里翁古迹和利马索尔旧港的海岸行程。",
        "参观帕福斯考古公园和国王陵墓。"
      ], "请提前确认岛上行政区划及通过检查站的规定。", "尼科西亚", "欧元（EUR）", "希腊语、土耳其语"),
      Georgia: profile("格鲁吉亚", "第比利斯老城与姆茨赫塔三日游", "5–6月、9–10月", "第比利斯地铁、出租车及市外导览", [
        "串联纳里卡拉要塞、阿巴诺图巴尼硫磺浴区和和平桥。",
        "一日游参观姆茨赫塔的生命之柱大教堂和季瓦里修道院。",
        "逛干桥跳蚤市场及鲁斯塔韦利大道沿线博物馆。"
      ], "山区道路可能因季节封闭，出发前请确认路况。", "第比利斯", "格鲁吉亚拉里（GEL）", "格鲁吉亚语"),
      "Hong Kong": profile("中国香港", "香港岛与九龙三日游", "10月至12月", "港铁、八达通和渡轮", [
        "游览中环至半山自动扶梯、大馆，并乘山顶缆车欣赏夜景。",
        "参观尖沙咀星光大道和钟楼，再乘天星小轮。",
        "参拜黄大仙祠，探索旺角女人街周边巷弄。"
      ], "乘港铁和渡轮往来市区很方便；步行时请穿舒适的鞋子。", "香港", "港元（HKD）", "中文、英文"),
      Iran: profile("伊朗", "德黑兰博物馆与花园三日游", "3–5月、9–11月", "提前安排市内接送和导游", [
        "参观古列斯坦宫和德黑兰大巴扎历史街区。",
        "游览伊朗国家博物馆及玻璃与陶瓷博物馆。",
        "选择萨阿达巴德宫殿群或米拉德塔观景行程。"
      ], "入境、支付、通信限制和旅行警报可能变化；出发前请查看官方公告。", "德黑兰", "伊朗里亚尔（IRR）", "波斯语"),
      Iraq: profile("伊拉克", "巴格达文化遗产三日游", "10月至4月", "官方导游和提前预约的车辆", [
        "在伊拉克国家博物馆观赏美索不达米亚文物。",
        "探访穆塔纳比街书店和底格里斯河畔历史街区。",
        "从外部参观阿拔斯宫和穆斯坦绥里耶学校，并游览周边。"
      ], "各地治安和入境限制差异很大，请先查看官方旅行警报和当地指引。", "巴格达", "伊拉克第纳尔（IQD）", "阿拉伯语、库尔德语"),
      Israel: profile("以色列", "耶路撒冷老城文化路线三日游", "3–5月、9–11月", "市内公共交通和获准的导览团", [
        "按官方访客路线游览耶路撒冷城墙及老城主要宗教和历史街区。",
        "以需提前预约的博物馆为主，如以色列博物馆和亚德瓦谢姆。",
        "漫步特拉维夫海滨并逛卡梅尔市场。"
      ], "安全形势和出入管制随时可能变化，请查看外交部门旅行警报及当地公告。", "耶路撒冷", "以色列新谢克尔（ILS）", "希伯来语、阿拉伯语"),
      Jordan: profile("约旦", "安曼与佩特拉三日游", "3–5月、9–11月", "城际专车和旅行团", [
        "游览安曼城堡山、罗马剧场和市中心市集。",
        "从安曼前往佩特拉，穿过蛇道参观卡兹尼神殿。",
        "选择佩特拉修道院步道或瓦迪拉姆沙漠之旅。"
      ], "佩特拉和瓦迪拉姆相距较远，请安排住宿并确认景点开放时间。", "安曼", "约旦第纳尔（JOD）", "阿拉伯语"),
      Kazakhstan: profile("哈萨克斯坦", "阿斯塔纳与阿拉木图三日游", "5–6月、9月", "市内网约车；城际飞机和火车", [
        "漫步阿斯塔纳巴伊杰列克塔、努尔阿莱姆世博园区和额希姆河畔。",
        "在阿拉木图参观潘菲洛夫公园、木制升天主教堂和绿色市集。",
        "游览麦迪奥冰场及奇姆布拉克山景观台。"
      ], "阿斯塔纳和阿拉木图相距遥远，短途旅行请预留国内航班时间。", "阿斯塔纳", "哈萨克斯坦坚戈（KZT）", "哈萨克语、俄语"),
      Kuwait: profile("科威特", "科威特城海岸与文化三日游", "11月至3月", "出租车和网约车", [
        "登科威特塔观景，并沿滨海大道散步。",
        "先确认大清真寺参观安排，再游览穆巴拉基亚市集。",
        "选择塔里克·拉贾布博物馆，或科学中心与滨海区。"
      ], "夏季户外活动可能酷热，建议以室内景点和日落散步为主。", "科威特城", "科威特第纳尔（KWD）", "阿拉伯语"),
      Kyrgyzstan: profile("吉尔吉斯斯坦", "比什凯克与伊塞克湖三日游", "6月至9月", "城际专车和当地导游", [
        "游览阿拉套广场、奥什巴扎和国家历史博物馆。",
        "一日游前往楚河谷的布拉纳塔和托克马克遗址。",
        "参观乔尔蓬阿塔岩画，欣赏伊塞克湖北岸风光。"
      ], "山区道路受天气和季节影响，长途出行请与当地司机规划。", "比什凯克", "吉尔吉斯斯坦索姆（KGS）", "吉尔吉斯语、俄语"),
      Laos: profile("老挝", "万象与琅勃拉邦三日游", "11月至2月", "城际高速铁路和嘟嘟车", [
        "在万象游览塔銮、凯旋门和湄公河夜市。",
        "乘高速铁路前往琅勃拉邦，参观香通寺和老城寺庙。",
        "在普西山看日落；清晨布施仪式请保持安静并尊重当地习俗。"
      ], "请为火车订座和车站安检预留时间；进入寺庙应穿着端庄。", "万象", "老挝基普（LAK）", "老挝语"),
      Lebanon: profile("黎巴嫩", "贝鲁特历史海岸三日游", "4–6月、9–10月", "经当地确认的车辆和导游", [
        "白天参观贝鲁特国家博物馆和市中心历史街区。",
        "沿劳什鸽子岩海岸散步，并探索哈姆拉文化街区。",
        "前往比布鲁斯古港一日游前，先确认安全和道路公告。"
      ], "当地治安和航班运行可能迅速变化，请查看官方旅行警报。", "贝鲁特", "黎巴嫩镑（LBP）", "阿拉伯语、法语"),
      Macau: profile("中国澳门", "澳门世界遗产与半岛漫步三日游", "10月至12月、3–4月", "轻轨、巴士和酒店接驳车", [
        "步行游览议事亭前地、圣多明我堂和大三巴牌坊。",
        "参观大炮台和澳门博物馆，傍晚前往氹仔旧城区。",
        "漫步路环村海岸，并在东望洋炮台欣赏景色。"
      ], "世界遗产区需要大量步行，请穿舒适鞋履并确认赌场年龄限制。", "澳门", "澳门元（MOP）", "中文、葡萄牙语"),
      Malaysia: profile("马来西亚", "吉隆坡与槟城三日游", "3月至9月", "吉隆坡地铁、Grab及国内航班", [
        "参观双峰塔和吉隆坡城中城公园，再前往武吉免登和亚罗街夜市。",
        "清晨游览黑风洞，再逛中央艺术坊和独立广场。",
        "前往槟城至少预留一天，探索乔治市壁画、姓氏桥和当地美食。"
      ], "吉隆坡和槟城之间请另行预留交通时间；参观宗教场所前确认着装规定。", "吉隆坡", "马来西亚林吉特（MYR）", "马来语、英语"),
      Maldives: profile("马尔代夫", "马累与珊瑚岛三日游", "1月至4月", "提前预约由度假村安排的快艇或水上飞机", [
        "简要参观马累的星期五大清真寺、苏丹公园和国家博物馆。",
        "前往提前预订的度假岛，体验泻湖和屋礁浮潜。",
        "参加有导游陪同的珊瑚礁体验并享受海滩时光，按船班返程。"
      ], "马累机场至度假村的接送通常由住宿方安排，请告知航班抵达时间。", "马累", "马尔代夫拉菲亚（MVR）", "迪维希语"),
      Mongolia: profile("蒙古", "乌兰巴托与特勒吉三日游", "6月至9月", "首都以外使用带司机和导游的专车", [
        "参观苏赫巴托广场、成吉思汗博物馆和甘丹寺。",
        "前往戈尔希-特勒吉国家公园，游览龟岩和亚利亚巴尔寺观景步道。",
        "参观成吉思汗骑马雕像综合区，体验游牧蒙古包后返回市区。"
      ], "戈壁和哈拉和林距乌兰巴托很远，建议另安排5–7日行程，不要塞进三天。", "乌兰巴托", "蒙古图格里克（MNT）", "蒙古语"),
      Myanmar: profile("缅甸", "仰光文化遗产路线三日游", "11月至2月", "确认旅行警报后使用获准车辆和导游", [
        "确认开放时间和着装规定后参观仰光大金塔。",
        "探索仰光市中心殖民时期建筑及波乔市场周边。",
        "漫步甘道基湖并参观当地文化博物馆。"
      ], "各地治安、宵禁和出入限制可能不同，出发前请查看最新官方旅行警报。", "内比都", "缅甸元（MMK）", "缅甸语"),
      Nepal: profile("尼泊尔", "加德满都谷地遗产三日游", "10–11月、3–4月", "市内出租车和山区导游", [
        "探索加德满都杜巴广场及库玛丽宫周边巷弄。",
        "在斯瓦扬布纳特欣赏谷地景色，再前往帕坦杜巴广场。",
        "参观博达哈大佛塔和帕斯帕提那寺周边宗教文化遗址。"
      ], "徒步可能需要适应海拔、许可证和导游；三日行程不要安排艰苦的高海拔徒步。", "加德满都", "尼泊尔卢比（NPR）", "尼泊尔语"),
      Oman: profile("阿曼", "马斯喀特海岸与山地文化三日游", "10月至4月", "出租车、预约车辆和导游", [
        "确认苏丹卡布斯大清真寺开放时间后参观，并漫步穆特拉滨海大道。",
        "探索穆特拉市集、阿拉姆宫外观和马斯喀特旧港。",
        "选择尼兹瓦堡和市集一日游，或瓦迪沙布自然行程。"
      ], "请确认清真寺着装规定、河谷水位和山区路况。", "马斯喀特", "阿曼里亚尔（OMR）", "阿拉伯语"),
      Pakistan: profile("巴基斯坦", "伊斯兰堡文化与拉合尔三日游", "10月至3月", "官方车辆和当地导游", [
        "串联费萨尔清真寺、巴基斯坦纪念碑和洛克维尔萨博物馆。",
        "前往拉合尔，游览巴德夏希清真寺和拉合尔堡遗产区。",
        "只有在确认开放并查看当地安全公告后，才考虑瓦加边境仪式。"
      ], "各地区的许可证和安全状况不同，请遵从外交部门旅行警报和当地主管部门指引。", "伊斯兰堡", "巴基斯坦卢比（PKR）", "乌尔都语、英语"),
      Palestine: profile("巴勒斯坦", "拉马拉与伯利恒文化路线三日游", "3–5月、9–11月", "确认交通运营后预约车辆和导游", [
        "参观拉马拉的马哈茂德·达尔维什博物馆及老城文化空间。",
        "确认通行条件后参观伯利恒圣诞教堂和老城手工艺巷。",
        "确认当天开放情况后，选择当地博物馆或文化中心。"
      ], "出发前请查看官方旅行警报并确认能否通行；检查站、限制和安全形势可能迅速变化。", "拉马拉", "以色列新谢克尔（ILS）、约旦第纳尔（JOD）、埃及镑（EGP）", "阿拉伯语"),
      Qatar: profile("卡塔尔", "多哈博物馆与市集三日游", "11月至3月", "多哈地铁和出租车", [
        "参观伊斯兰艺术博物馆并沿多哈滨海大道散步。",
        "游览卡塔尔国家博物馆和米纳区港口街区。",
        "逛瓦其夫老市场的香料和织物巷，并品尝当地美食。"
      ], "室内空调较强，请备一件外套，并确认文化场馆开放日。", "多哈", "卡塔尔里亚尔（QAR）", "阿拉伯语"),
      Russia: profile("俄罗斯", "莫斯科历史中心三日游", "5–6月、9月", "莫斯科地铁和城际列车", [
        "提前确认红场和克里姆林宫博物馆区的门票及开放日。",
        "参观特列季亚科夫画廊并漫步扎里亚季耶公园。",
        "探索莫斯科地铁的历史车站，再步行游览阿尔巴特街。"
      ], "国际制裁可能严重影响支付、航班和领事协助；出发前请查看官方公告。", "莫斯科", "俄罗斯卢布（RUB）", "俄语"),
      "Saudi Arabia": profile("沙特阿拉伯", "利雅得遗产与现代建筑三日游", "10月至3月", "城际飞机；利雅得市内网约车", [
        "参观马斯马克堡和德拉伊耶图赖夫区遗址。",
        "游览国家博物馆及阿卜杜拉国王金融区周边现代建筑。",
        "傍晚前往利雅得大道，或逛当地市集和咖啡馆。"
      ], "请确认文化与着装规范及景点预约要求，并避免正午户外活动。", "利雅得", "沙特里亚尔（SAR）", "阿拉伯语"),
      "Sri Lanka": profile("斯里兰卡", "科伦坡与康提文化三日游", "西南部12月至3月；东部5月至9月", "城际火车和预约车辆", [
        "漫步科伦坡堡区，参观甘加拉马雅寺并游览加勒菲斯绿地。",
        "乘火车或车辆前往康提，参观佛牙寺和康提湖。",
        "返程前游览佩拉德尼亚皇家植物园或康提市场。"
      ], "各地季风时节不同，请按季节选择海岸，并提前预订火车座位。", "科伦坡", "斯里兰卡卢比（LKR）", "僧伽罗语、泰米尔语"),
      Syria: profile("叙利亚", "大马士革遗产考察路线三日游", "3–5月、9–11月", "取得官方许可并确认安全后出行", [
        "确认官方开放许可后，再计划参观倭马亚清真寺和大马士革老城遗产。",
        "确认国家博物馆、历史市集开放情况及交通限制。",
        "仅在白天参观当地机构允许开放的文化场所。"
      ], "请先查询当前安全、制裁及场馆开放的官方信息；仅在确认安全时参考此示例行程。", "大马士革", "叙利亚镑（SYP）", "阿拉伯语"),
      Taiwan: profile("中国台湾", "台北美食与漫步三日游", "10–12月、3–5月", "台北捷运、悠游卡和铁路", [
        "探索龙山寺、剥皮寮历史街区和西门町巷弄。",
        "上午参观国立故宫博物院，晚上逛士林夜市。",
        "游览中正纪念堂、永康街咖啡馆和台北101观景台。"
      ], "夜市可以每摊少量品尝；热门展览和观景台门票请提前确认。", "台北", "新台币（TWD）", "中文（普通话）"),
      Tajikistan: profile("塔吉克斯坦", "杜尚别与希萨尔遗址三日游", "5月至9月", "市内出租车；山区使用专车", [
        "在杜尚别漫步国家博物馆、鲁达基公园和伊斯梅尔·索莫尼广场。",
        "一日游参观希萨尔堡和附近的伊斯兰学校遗址。",
        "逛梅赫尔贡市集，体验当地工艺和美食。"
      ], "帕米尔公路需要较长行程、许可证和车辆准备，应与首都游分开安排。", "杜尚别", "塔吉克斯坦索莫尼（TJS）", "塔吉克语、俄语"),
      "Timor-Leste": profile("东帝汶", "帝力海岸与独立历史三日游", "5月至11月", "市内出租车和预约车辆", [
        "在塔伊斯市场、独立纪念碑和抵抗博物馆了解近现代史。",
        "清晨徒步往返克里斯托雷观景点。",
        "漫步帝力海岸；确认船班后可考虑阿陶罗岛之旅。"
      ], "岛际船班和公路交通受运营及天气影响，请预留机动时间。", "帝力", "美元（USD）", "德顿语、葡萄牙语"),
      Turkey: profile("土耳其", "伊斯坦布尔与卡帕多奇亚三日游", "4–6月、9–10月", "市内公共交通和城际高速列车", [
        "探索苏丹艾哈迈德广场和圣索菲亚大教堂周边历史街区。",
        "参观大巴扎，漫步加拉塔桥并乘博斯普鲁斯海峡渡轮。",
        "乘国内航班前往卡帕多奇亚，参观格雷梅露天博物馆并欣赏山谷景色。"
      ], "伊斯坦布尔和卡帕多奇亚分属不同地区，请把国内航班或火车时间计入行程。", "安卡拉", "土耳其里拉（TRY）", "土耳其语"),
      Turkmenistan: profile("土库曼斯坦", "阿什哈巴德建筑与梅尔夫古城三日游", "4–5月、9–10月", "使用提前获准的旅行车辆", [
        "参观阿什哈巴德独立纪念碑、国家博物馆和中立纪念塔。",
        "探索土库曼巴希鲁希清真寺及城市大理石建筑。",
        "前往梅尔夫考古遗址的导览行程应包含长途交通和许可办理。"
      ], "签证、邀请函和旅游许可要求严格，请先确认官方入境规定并预留审批时间。", "阿什哈巴德", "土库曼斯坦马纳特（TMT）", "土库曼语、俄语"),
      "United Arab Emirates": profile("阿联酋", "迪拜与阿布扎比三日游", "11月至3月", "迪拜地铁、出租车及前往阿布扎比的城际巴士", [
        "按观景台预约时间游览迪拜市中心、哈利法塔和迪拜购物中心。",
        "探索法希迪历史街区，乘阿布拉船横渡迪拜湾并逛市集。",
        "在阿布扎比安排谢赫扎耶德大清真寺和卢浮宫阿布扎比。"
      ], "请预留迪拜至阿布扎比的路途时间，并确认清真寺参观着装规定。", "阿布扎比", "阿联酋迪拉姆（AED）", "阿拉伯语"),
      Uzbekistan: profile("乌兹别克斯坦", "塔什干与撒马尔罕丝路三日游", "4–5月、9–10月", "城际高速铁路和市内地铁", [
        "探索塔什干哈兹拉提伊玛目建筑群和乔尔苏巴扎。",
        "乘高速列车前往撒马尔罕，夜间欣赏雷吉斯坦广场灯光。",
        "参观古尔埃米尔陵墓、比比哈努姆清真寺和锡阿布市集。"
      ], "请提前预订塔什干至撒马尔罕的高铁座位，并确认遗址开放时间。", "塔什干", "乌兹别克斯坦苏姆（UZS）", "乌兹别克语、俄语"),
      Yemen: profile("也门", "萨那遗产考察路线三日游", "10月至3月", "查看旅行警报后仅按获准安排出行", [
        "确认当地允许通行后，再考虑参观萨那老城传统塔楼民居和市集。",
        "确认官方许可及开放情况后，才参观国家博物馆和历史建筑。",
        "将路线缩短至当地机构批准开放的文化场所。"
      ], "冲突和治安形势可能急剧恶化；请查看最新外交部旅行警报，除非安全有保障，否则不要出行。", "萨那", "也门里亚尔（YER）", "阿拉伯语")
    },
    ja: {
      Afghanistan: profile("アフガニスタン", "カブール文化遺産3日間", "春・秋", "市内移動は事前予約車を利用", [
        "日中にバーブル庭園とカブール旧市街の歴史地区を訪れる。",
        "国立博物館周辺の文化地区を巡り、郷土料理を味わう。",
        "カブール・バザールで工芸品を見て、早めに宿へ戻る。"
      ], "渡航前に韓国外交部の最新渡航情報と現地の移動制限を確認してください。", "カブール", "アフガニスタン・アフガニ（AFN）", "ダリー語・パシュトー語"),
      Armenia: profile("アルメニア", "エレバンとアララト山の眺望3日間", "5～6月・9～10月", "エレバン市内は徒歩、市外はガイドツアー", [
        "共和国広場と歴史博物館からカスケード階段まで歩く。",
        "ガルニ神殿とゲガルド修道院を日帰りで訪れる。",
        "エチミアジン大聖堂とヴェルニサージュ工芸市場を巡る。"
      ], "首都圏外の国境地域では移動制限の可能性があるため、現地の案内を確認してください。", "エレバン", "アルメニア・ドラム（AMD）", "アルメニア語"),
      Azerbaijan: profile("アゼルバイジャン", "バクー旧市街とカスピ海3日間", "4～6月・9～10月", "バクー地下鉄・タクシー・郊外ツアー", [
        "イチェリシェヘル城壁内の乙女の塔とシルヴァンシャー宮殿を巡る。",
        "ヘイダル・アリエフ・センター、バクー大通り、カスピ海沿岸を訪れる。",
        "ゴブスタンの岩絵と泥火山へ日帰りで出かける。"
      ], "ナゴルノ・カラバフおよび一部の国境地域は旅程から除外してください。", "バクー", "アゼルバイジャン・マナト（AZN）", "アゼルバイジャン語・ロシア語"),
      Bangladesh: profile("バングラデシュ", "ダッカの歴史と川辺3日間", "11～2月", "ダッカでは配車サービスを利用し、ガイドを事前予約", [
        "午前中にオールド・ダッカのラールバーグ・フォートとアーサン・マンジルを訪れる。",
        "ダケシュワリ寺院と国会議事堂の外観を見て、カフェで休憩する。",
        "サダルガートの河港とニューマーケット周辺で地元料理を楽しむ。"
      ], "交通渋滞や雨季の浸水を考慮し、移動時間に余裕を持たせてください。", "ダッカ", "バングラデシュ・タカ（BDT）", "ベンガル語"),
      Bahrain: profile("バーレーン", "マナーマの文化と島の海岸3日間", "11～3月", "タクシー・配車サービス", [
        "バーレーン国立博物館とムハッラクの真珠の道を巡る。",
        "バーレーン要塞跡を訪れ、海岸で夕日を眺める。",
        "マナーマ・スークで香辛料や真珠工芸品を見て回る。"
      ], "宗教施設では控えめな服装を心がけ、日中の屋外活動は減らしましょう。", "マナーマ", "バーレーン・ディナール（BHD）", "アラビア語"),
      Bhutan: profile("ブータン", "ティンプーとパロの谷3日間", "3～5月・9～11月", "公認ガイド・専用車", [
        "ティンプーのタシチョ・ゾンとブッダ・ドルデンマの展望地を訪れ、市場を巡る。",
        "パロへ移動し、リンポン・ゾンとパロの谷を散策する。",
        "体力と天候に問題がなければ、タクツァン僧院の登山道入口まで往復する。"
      ], "ブータン観光には許可、ガイド、持続可能開発料の規定があります。公式観光機関で最新条件を確認してください。", "ティンプー", "ブータン・ニュルタム（BTN）・インド・ルピー（INR）", "ゾンカ語"),
      Brunei: profile("ブルネイ", "バンダルスリブガワン水上集落3日間", "1～4月・7～10月", "タクシー・水上タクシー・予約車", [
        "オマール・アリ・サイフディン・モスクと王室宝物博物館を見学する。",
        "水上タクシーでカンポン・アイールを巡り、現地の家屋を訪ねる。",
        "ウル・テンブロン国立公園で熱帯雨林のガイドツアーに参加する。"
      ], "モスクの見学時間と礼拝時間を確認し、控えめな服装を用意してください。", "バンダルスリブガワン", "ブルネイ・ドル（BND）・シンガポール・ドル（SGD）", "マレー語"),
      Cambodia: profile("カンボジア", "プノンペンとシェムリアップの遺産3日間", "11～2月", "トゥクトゥク・配車サービス・都市間バス", [
        "プノンペン王宮、シルバーパゴダ、川沿いを巡る。",
        "シェムリアップへ移動し、アンコール・ワットの日の出、アンコール・トム南大門、バイヨン寺院を訪れる。",
        "タ・プローム寺院を訪れ、アンコール遺跡公園の小回りコースを巡る。"
      ], "入場券は公式のAngkor Enterpriseで購入し、寺院の服装規定を守ってください。", "プノンペン", "カンボジア・リエル（KHR）・米ドル（USD）", "クメール語"),
      Cyprus: profile("キプロス", "ニコシアと南部海岸3日間", "4～6月・9～10月", "バス・レンタカー", [
        "ニコシア旧市街の城壁とレドラ通り周辺の歴史地区を歩く。",
        "古代遺跡クーリオンとリマソール旧港を巡る海岸コースを楽しむ。",
        "パフォス考古学公園と王家の墓を訪れる。"
      ], "島内の行政区域と検問所の通過規則を事前に確認してください。", "ニコシア", "ユーロ（EUR）", "ギリシャ語・トルコ語"),
      Georgia: profile("ジョージア", "トビリシ旧市街とムツヘタ3日間", "5～6月・9～10月", "トビリシ地下鉄・タクシー・郊外ツアー", [
        "ナリカラ要塞、アバノトゥバニの硫黄温泉地区、平和の橋を巡る。",
        "ムツヘタのスヴェティツホヴェリ大聖堂とジワリ修道院へ日帰りで出かける。",
        "ドライ・ブリッジの蚤の市とルスタヴェリ大通り沿いの博物館を訪れる。"
      ], "山岳道路は季節によって通行止めになることがあるため、出発前に道路状況を確認してください。", "トビリシ", "ジョージア・ラリ（GEL）", "ジョージア語"),
      "Hong Kong": profile("香港", "香港島と九龍3日間", "10～12月", "MTR・オクトパスカード・フェリー", [
        "中環至半山エスカレーターと大館を巡り、ピークトラムで夜景を楽しむ。",
        "尖沙咀の星光大道と時計台を訪れ、スターフェリーに乗る。",
        "黄大仙祠を参拝し、旺角のレディースマーケット周辺の路地を歩く。"
      ], "MTRとフェリーは市内移動に便利です。散策には歩きやすい靴を用意しましょう。", "香港", "香港ドル（HKD）", "中国語・英語"),
      Iran: profile("イラン", "テヘランの博物館と庭園3日間", "3～5月・9～11月", "市内送迎とガイドを事前手配", [
        "ゴレスターン宮殿とテヘラン・バザールの歴史地区を訪れる。",
        "国立博物館とガラス・陶磁器博物館を見学する。",
        "サアダーバード宮殿群、またはミラード・タワーの展望を楽しむ。"
      ], "入国・決済・通信の制限や渡航情報は変わることがあります。出発前に公式発表を確認してください。", "テヘラン", "イラン・リアル（IRR）", "ペルシア語"),
      Iraq: profile("イラク", "バグダッド文化遺産3日間", "10～4月", "公認ガイド・事前予約車", [
        "イラク国立博物館でメソポタミアの遺物を鑑賞する。",
        "ムタナッビー通りの書店とチグリス川沿いの歴史地区を訪れる。",
        "アッバース宮殿とムスタンシリーヤ学院は外観を見学し、周辺を散策する。"
      ], "地域によって治安や入域制限が大きく異なるため、まず公式渡航情報と現地の指示を確認してください。", "バグダッド", "イラク・ディナール（IQD）", "アラビア語・クルド語"),
      Israel: profile("イスラエル", "エルサレム旧市街の文化ルート3日間", "3～5月・9～11月", "市内公共交通・認可ツアー", [
        "公式の見学ルートに沿って、エルサレムの城壁と旧市街の主要な宗教・歴史地区を訪れる。",
        "イスラエル博物館やヤド・ヴァシェムなど、事前予約が必要な博物館を中心に巡る。",
        "テルアビブの海岸を散策し、カルメル市場を訪れる。"
      ], "治安状況や立入規制は随時変わるため、外務省の渡航情報と現地の発表を確認してください。", "エルサレム", "イスラエル・新シェケル（ILS）", "ヘブライ語・アラビア語"),
      Jordan: profile("ヨルダン", "アンマンとペトラ遺跡3日間", "3～5月・9～11月", "都市間専用車・ツアー", [
        "アンマン城塞、ローマ劇場、ダウンタウンのスークを巡る。",
        "アンマンからペトラへ移動し、シークを通ってエル・カズネを訪れる。",
        "ペトラの修道院トレイルかワディ・ラム砂漠ツアーを選ぶ。"
      ], "ペトラとワディ・ラムは離れているため、宿泊を分けて計画し、施設の開館時間を確認してください。", "アンマン", "ヨルダン・ディナール（JOD）", "アラビア語"),
      Kazakhstan: profile("カザフスタン", "アスタナとアルマトイ3日間", "5～6月・9月", "市内は配車サービス、都市間は国内線・列車", [
        "アスタナのバイテレク塔、ヌル・アレム万博地区、イシム川沿いを散策する。",
        "アルマトイでパンフィロフ公園、木造のゼンコフ大聖堂、グリーン・バザールを訪れる。",
        "メデウ・スケートリンクとシンブラクの山岳展望台を巡る。"
      ], "アスタナとアルマトイは遠く離れています。短い旅程では国内線の移動時間を考慮してください。", "アスタナ", "カザフスタン・テンゲ（KZT）", "カザフ語・ロシア語"),
      Kuwait: profile("クウェート", "クウェートシティの海岸と文化3日間", "11～3月", "タクシー・配車サービス", [
        "クウェート・タワーから眺望を楽しみ、コーニッシュを散策する。",
        "グランド・モスクの見学方法を確認してから訪れ、スーク・アル・ムバラキーヤを巡る。",
        "タレク・ラジャブ博物館、または科学センターとマリーナ・ビーチを訪れる。"
      ], "夏の屋外は非常に暑くなるため、屋内施設や日没後の散策を中心にしましょう。", "クウェートシティ", "クウェート・ディナール（KWD）", "アラビア語"),
      Kyrgyzstan: profile("キルギス", "ビシュケクとイシク・クル湖3日間", "6～9月", "都市間専用車・現地ガイド", [
        "アラ・トー広場、オシュ・バザール、国立歴史博物館を巡る。",
        "チュイ渓谷のブラナ塔とトクマク遺跡へ日帰りで出かける。",
        "チョルポン・アタの岩絵を見学し、イシク・クル湖北岸の景色を楽しむ。"
      ], "山岳道路は天候や季節の影響を受けるため、長距離移動は現地ドライバーと計画してください。", "ビシュケク", "キルギス・ソム（KGS）", "キルギス語・ロシア語"),
      Laos: profile("ラオス", "ビエンチャンとルアンパバーン3日間", "11～2月", "都市間高速鉄道・トゥクトゥク", [
        "ビエンチャンのタート・ルアン、パトゥーサイ、メコン川のナイトマーケットを巡る。",
        "高速鉄道でルアンパバーンへ移動し、ワット・シェントーンと旧市街の寺院を訪れる。",
        "プーシー山で夕日を眺め、早朝の托鉢は静かに敬意をもって見学する。"
      ], "列車の座席予約と駅の保安検査に時間を確保し、寺院では控えめな服装をしてください。", "ビエンチャン", "ラオス・キープ（LAK）", "ラオス語"),
      Lebanon: profile("レバノン", "ベイルートの歴史と海岸3日間", "4～6月・9～10月", "現地確認済みの車両・ガイド", [
        "日中にベイルート国立博物館とダウンタウンの歴史地区を訪れる。",
        "ラウシェの鳩の岩沿いを歩き、ハムラの文化地区を巡る。",
        "安全情報と道路状況を確認してから、ビブロスの古代港へ日帰りで出かける。"
      ], "現地の治安や航空便の状況は急変することがあります。公式渡航情報を確認してください。", "ベイルート", "レバノン・ポンド（LBP）", "アラビア語・フランス語"),
      Macau: profile("マカオ", "マカオの世界遺産と半島散策3日間", "10～12月・3～4月", "ライトレール・バス・ホテルシャトル", [
        "セナド広場、聖ドミニコ教会、聖ポール天主堂跡を徒歩で巡る。",
        "モンテの砦とマカオ博物館を訪れ、夕方はタイパ・ビレッジへ。",
        "コロアン村の海岸を散策し、ギア要塞から眺望を楽しむ。"
      ], "世界遺産地区は徒歩移動が多いため歩きやすい靴を用意し、カジノの年齢規定を確認してください。", "マカオ", "マカオ・パタカ（MOP）", "中国語・ポルトガル語"),
      Malaysia: profile("マレーシア", "クアラルンプールとペナン3日間", "3～9月", "クアラルンプールMRT・Grab・国内線", [
        "ペトロナス・ツインタワーとKLCC公園を訪れ、ブキッ・ビンタンやジャラン・アローの夜市へ。",
        "朝早くバトゥ洞窟を訪れ、セントラル・マーケットとムルデカ広場を巡る。",
        "ペナンへの移動に最低1日を確保し、ジョージタウンの壁画、クラン・ジェッティ、郷土料理を楽しむ。"
      ], "クアラルンプールとペナン間の移動時間を別に確保してください。宗教施設の服装規定も確認しましょう。", "クアラルンプール", "マレーシア・リンギット（MYR）", "マレー語・英語"),
      Maldives: profile("モルディブ", "マレとサンゴ礁の島3日間", "1～4月", "リゾート手配のスピードボート・水上飛行機を事前予約", [
        "マレの金曜モスク、スルタン公園、国立博物館を短時間で巡る。",
        "事前予約したリゾート島へ移動し、ラグーンやハウスリーフでシュノーケリングを楽しむ。",
        "ガイド付きでサンゴ礁を体験し、船の時刻に合わせて戻る。"
      ], "マレ空港からリゾートまでの交通は宿泊先が手配することが多いため、到着時刻を共有してください。", "マレ", "モルディブ・ルフィヤ（MVR）", "ディベヒ語"),
      Mongolia: profile("モンゴル", "ウランバートルとテレルジ3日間", "6～9月", "首都郊外は運転手付き専用車・ガイド", [
        "スフバートル広場、チンギス・ハーン博物館、ガンダン寺を訪れる。",
        "ゴルヒ・テレルジ国立公園へ移動し、亀石とアリヤバル寺院の展望トレイルを歩く。",
        "チンギス・ハーン騎馬像複合施設を訪れ、遊牧民のゲルを体験して首都へ戻る。"
      ], "ゴビやハルホリンはウランバートルから遠いため、3日間に詰め込まず別途5～7日のツアーを計画してください。", "ウランバートル", "モンゴル・トゥグルグ（MNT）", "モンゴル語"),
      Myanmar: profile("ミャンマー", "ヤンゴン文化遺産ルート3日間", "11～2月", "渡航情報を確認後、認可車両・ガイドを利用", [
        "開館時間と服装規定を確認してから、ヤンゴンのシュエダゴン・パゴダを訪れる。",
        "ヤンゴン中心部の植民地時代の建築とボージョー市場周辺を散策する。",
        "カンドージー湖を歩き、地元の文化博物館を訪れる。"
      ], "地域ごとに治安、夜間外出禁止、立入制限が異なるため、出発前に最新の公式渡航情報を確認してください。", "ネピドー", "ミャンマー・チャット（MMK）", "ビルマ語"),
      Nepal: profile("ネパール", "カトマンズ盆地の文化遺産3日間", "10～11月・3～4月", "市内タクシー・山岳ガイド", [
        "カトマンズ・ダルバール広場とクマリ・ガル周辺の路地を巡る。",
        "スワヤンブナートから盆地を眺め、パタン・ダルバール広場へ移動する。",
        "ボダナート・ストゥーパとパシュパティナート寺院周辺の宗教文化に触れる。"
      ], "トレッキングには高地順応、許可、ガイドが必要な場合があります。3日間で無理な高山トレッキングは避けてください。", "カトマンズ", "ネパール・ルピー（NPR）", "ネパール語"),
      Oman: profile("オマーン", "マスカットの海岸と山岳文化3日間", "10～4月", "タクシー・予約車・ガイド", [
        "スルタン・カブース・グランド・モスクの見学時間を確認して訪れ、ムトラ・コーニッシュを散策する。",
        "ムトラ・スーク、アル・アラム宮殿の外観、旧マスカット港を巡る。",
        "ニズワ・フォートとスークへの日帰りツアーか、ワディ・シャーブの自然散策を選ぶ。"
      ], "モスクの服装規定、ワディの水位、山岳道路の状況を確認してください。", "マスカット", "オマーン・リアル（OMR）", "アラビア語"),
      Pakistan: profile("パキスタン", "イスラマバードの文化とラホール3日間", "10～3月", "公認車両・現地ガイド", [
        "ファイサル・モスク、パキスタン記念碑、ロク・ヴィルサ博物館を巡る。",
        "ラホールへ移動し、バードシャーヒー・モスクとラホール城の遺産地区を訪れる。",
        "ワガ国境の式典は、開催と現地の安全情報を確認してから検討する。"
      ], "地域により許可や安全状況が異なるため、外務省の渡航情報と現地当局の案内に従ってください。", "イスラマバード", "パキスタン・ルピー（PKR）", "ウルドゥー語・英語"),
      Palestine: profile("パレスチナ", "ラマッラとベツレヘムの文化ルート3日間", "3～5月・9～11月", "運行状況を確認して予約車・ガイドを手配", [
        "ラマッラのマフムード・ダルウィーシュ博物館と旧市街の文化施設を訪れる。",
        "通行状況を確認したうえで、ベツレヘムの聖誕教会と旧市街の工芸品街を巡る。",
        "当日の開館状況を確認して、地元の博物館や文化センターを選ぶ。"
      ], "公式渡航情報を確認し、移動可能かを最優先で確かめてください。検問所、移動制限、治安は急変することがあります。", "ラマッラ", "イスラエル・新シェケル（ILS）・ヨルダン・ディナール（JOD）・エジプト・ポンド（EGP）", "アラビア語"),
      Qatar: profile("カタール", "ドーハの博物館とスーク3日間", "11～3月", "ドーハ・メトロ・タクシー", [
        "イスラム美術館を訪れ、ドーハ・コーニッシュを散策する。",
        "カタール国立博物館とミナ地区の港周辺を巡る。",
        "スーク・ワキーフの香辛料や織物の路地を歩き、地元料理を味わう。"
      ], "屋内は冷房が強いため羽織るものを用意し、文化施設の休館日を確認してください。", "ドーハ", "カタール・リヤル（QAR）", "アラビア語"),
      Russia: profile("ロシア", "モスクワ歴史地区3日間", "5～6月・9月", "モスクワ地下鉄・都市間列車", [
        "赤の広場とクレムリン博物館地区のチケットと開館日を事前確認する。",
        "トレチャコフ美術館を訪れ、ザリャジエ公園を散策する。",
        "装飾的なモスクワ地下鉄の駅を巡り、アルバート通りを歩く。"
      ], "国際制裁により決済、航空便、領事支援に大きな制約が生じる場合があります。出発前に公式情報を確認してください。", "モスクワ", "ロシア・ルーブル（RUB）", "ロシア語"),
      "Saudi Arabia": profile("サウジアラビア", "リヤドの遺産と現代建築3日間", "10～3月", "都市間は国内線、リヤド市内は配車サービス", [
        "マスマク城塞とディルイーヤのアット・トゥライフ地区を訪れる。",
        "国立博物館とキング・アブドゥッラー金融地区周辺の現代建築を巡る。",
        "リヤド・ブールバード、または地元のスークやカフェで夕方を過ごす。"
      ], "文化・服装の規則と観光地の事前予約条件を確認し、日中の屋外活動は避けてください。", "リヤド", "サウジアラビア・リヤル（SAR）", "アラビア語"),
      "Sri Lanka": profile("スリランカ", "コロンボとキャンディの文化3日間", "南西部は12～3月、東部は5～9月", "都市間列車・予約車", [
        "コロンボ・フォート地区を歩き、ガンガラーマ寺院とゴール・フェイスを訪れる。",
        "列車または車でキャンディへ移動し、仏歯寺とキャンディ湖を巡る。",
        "戻る前にペラデニヤ王立植物園かキャンディ市場を訪れる。"
      ], "モンスーンの時期は地域ごとに異なります。季節に合わせて海岸を選び、列車の座席を早めに予約してください。", "コロンボ", "スリランカ・ルピー（LKR）", "シンハラ語・タミル語"),
      Syria: profile("シリア", "ダマスカス遺産調査ルート3日間", "3～5月・9～11月", "公的許可を得て安全を確認した場合のみ移動", [
        "公式の入場可否を確認してから、ウマイヤ・モスクとダマスカス旧市街の遺産を訪れる。",
        "国立博物館や歴史的市場の営業状況と移動制限を確認する。",
        "現地機関が許可した文化施設のみを日中に訪れる。"
      ], "現在の治安、制裁、施設の開館に関する公式情報をまず確認してください。安全が確認できた場合に限り、この例の行程を参考にしてください。", "ダマスカス", "シリア・ポンド（SYP）", "アラビア語"),
      Taiwan: profile("台湾", "台北の食と街歩き3日間", "10～12月・3～5月", "台北MRT・悠遊カード・鉄道", [
        "龍山寺、剝皮寮歴史街区、西門町の路地を巡る。",
        "午前中に国立故宮博物院を訪れ、夜は士林夜市を楽しむ。",
        "中正紀念堂、永康街のカフェ、台北101展望台を巡る。"
      ], "夜市では少しずつ食べ歩き、人気の展示や展望台のチケットは事前に確認してください。", "台北", "新台湾ドル（TWD）", "中国語（標準中国語）"),
      Tajikistan: profile("タジキスタン", "ドゥシャンベとヒッサール遺跡3日間", "5～9月", "市内タクシー・山岳移動は専用車", [
        "ドゥシャンベの国立博物館、ルダキ公園、イスマーイール・ソモニ広場を散策する。",
        "ヒッサール要塞と周辺のマドラサ遺跡へ日帰りで出かける。",
        "メフルゴン・バザールで地元の工芸品や料理を楽しむ。"
      ], "パミール・ハイウェイは長期日程、許可、車両の準備が必要なため、首都観光とは分けて計画してください。", "ドゥシャンベ", "タジキスタン・ソモニ（TJS）", "タジク語・ロシア語"),
      "Timor-Leste": profile("東ティモール", "ディリの海岸と独立の歴史3日間", "5～11月", "市内タクシー・予約車", [
        "タイス市場、独立記念碑、レジスタンス博物館で近現代史を学ぶ。",
        "早朝にクリスト・レイ像の展望地まで往復する。",
        "ディリの海岸を散策し、船便を確認してアタウロ島行きを検討する。"
      ], "島間の船便や道路移動は運航状況と天候に左右されるため、余裕を持った日程にしてください。", "ディリ", "米ドル（USD）", "テトゥン語・ポルトガル語"),
      Turkey: profile("トルコ", "イスタンブールとカッパドキア3日間", "4～6月・9～10月", "市内公共交通・都市間高速鉄道", [
        "スルタンアフメト広場とアヤソフィア周辺の歴史地区を巡る。",
        "グランド・バザール、ガラタ橋、ボスポラス海峡フェリーを楽しむ。",
        "国内線でカッパドキアへ移動し、ギョレメ野外博物館と渓谷の展望地を訪れる。"
      ], "イスタンブールとカッパドキアは別地域です。国内線や列車の移動時間を旅程に含めてください。", "アンカラ", "トルコ・リラ（TRY）", "トルコ語"),
      Turkmenistan: profile("トルクメニスタン", "アシガバート建築と古代メルヴ3日間", "4～5月・9～10月", "許可を事前取得したツアー車両", [
        "アシガバートの独立記念碑、国立博物館、中立記念塔周辺を見学する。",
        "トルクメンバシ・ルーヒ・モスクと市内の大理石建築を巡る。",
        "メルヴ考古学遺跡は長距離移動と許可を含むガイドツアーで計画する。"
      ], "ビザ、招待状、観光許可の要件が厳しいため、公式入国規則を確認し、許可取得の時間を確保してください。", "アシガバート", "トルクメン・マナト（TMT）", "トルクメン語・ロシア語"),
      "United Arab Emirates": profile("アラブ首長国連邦", "ドバイとアブダビ3日間", "11～3月", "ドバイ地下鉄・タクシー・アブダビ行き都市間バス", [
        "展望台の予約時間に合わせ、ドバイ中心部、ブルジュ・ハリファ、ドバイ・モールを訪れる。",
        "アル・ファヒディ歴史地区を巡り、アブラ船でドバイ・クリークを渡ってスークを訪れる。",
        "アブダビのシェイク・ザイード・グランド・モスクとルーヴル・アブダビを組み合わせる。"
      ], "ドバイとアブダビ間の移動時間を考慮し、モスクの服装規定を確認してください。", "アブダビ", "UAEディルハム（AED）", "アラビア語"),
      Uzbekistan: profile("ウズベキスタン", "タシュケントとサマルカンドのシルクロード3日間", "4～5月・9～10月", "都市間高速鉄道・市内地下鉄", [
        "タシュケントのハズラティ・イマーム複合施設とチョルスー・バザールを巡る。",
        "高速鉄道でサマルカンドへ移動し、夜のレギスタン広場のライトアップを見る。",
        "グリ・アミール廟、ビビハニム・モスク、シヨブ・バザールを訪れる。"
      ], "タシュケントとサマルカンド間の高速列車は早めに予約し、遺跡の開館時間を確認してください。", "タシュケント", "ウズベキスタン・スム（UZS）", "ウズベク語・ロシア語"),
      Yemen: profile("イエメン", "サナア遺産調査ルート3日間", "10～3月", "渡航情報を確認し、許可された手配がある場合のみ移動", [
        "現地での立入が可能と確認できた場合のみ、サナア旧市街の塔状伝統家屋とバザールを訪れる。",
        "公式許可と開館状況を確認したうえで、国立博物館や歴史的建造物を訪れる。",
        "現地機関が許可した文化施設に絞り、短い動線を組む。"
      ], "紛争と治安状況は深刻に悪化する可能性があります。最新の外務省渡航情報を確認し、安全が確保されない限り渡航しないでください。", "サナア", "イエメン・リアル（YER）", "アラビア語")
    }
  };

  const localizedFacts = {
    en: {
      Afghanistan: ["Kabul", "Embassy of the Republic of Korea in Afghanistan (Temporary Office in Doha)"],
      Armenia: ["Yerevan", "Embassy of the Republic of Korea in Russia"],
      Azerbaijan: ["Baku", "Embassy of the Republic of Korea in Azerbaijan"],
      Bangladesh: ["Dhaka", "Embassy of the Republic of Korea in Bangladesh"],
      Bahrain: ["Manama", "Embassy of the Republic of Korea in Bahrain"],
      Bhutan: ["Thimphu", "Embassy of the Republic of Korea in Bangladesh"],
      Brunei: ["Bandar Seri Begawan", "Embassy of the Republic of Korea in Brunei Darussalam"],
      Cambodia: ["Phnom Penh", "Embassy of the Republic of Korea in Cambodia"],
      Cyprus: ["Nicosia", "Embassy of the Republic of Korea in Greece"],
      Georgia: ["Tbilisi", "Embassy of the Republic of Korea in Georgia"],
      "Hong Kong": ["Hong Kong", "Consulate General of the Republic of Korea in Hong Kong"],
      Iran: ["Tehran", "Embassy of the Republic of Korea in Iran"],
      Iraq: ["Baghdad", "Embassy of the Republic of Korea in Iraq"],
      Israel: ["Jerusalem", "Embassy of the Republic of Korea in Israel"],
      Jordan: ["Amman", "Embassy of the Republic of Korea in Jordan"],
      Kazakhstan: ["Astana", "Embassy of the Republic of Korea in Kazakhstan"],
      Kuwait: ["Kuwait City", "Embassy of the Republic of Korea in Kuwait"],
      Kyrgyzstan: ["Bishkek", "Embassy of the Republic of Korea in the Kyrgyz Republic"],
      Laos: ["Vientiane", "Embassy of the Republic of Korea in Laos"],
      Lebanon: ["Beirut", "Embassy of the Republic of Korea in Lebanon"],
      Macau: ["Macau", "Consulate General of the Republic of Korea in Hong Kong"],
      Malaysia: ["Kuala Lumpur", "Embassy of the Republic of Korea in Malaysia"],
      Maldives: ["Malé", "Embassy of the Republic of Korea in Sri Lanka"],
      Mongolia: ["Ulaanbaatar", "Embassy of the Republic of Korea in Mongolia"],
      Myanmar: ["Yangon", "Embassy of the Republic of Korea in Myanmar"],
      Nepal: ["Kathmandu", "Embassy of the Republic of Korea in Nepal"],
      Oman: ["Muscat", "Embassy of the Republic of Korea in Oman"],
      Pakistan: ["Islamabad", "Embassy of the Republic of Korea in Pakistan"],
      Palestine: ["Ramallah", "Representative Office of the Republic of Korea in Palestine"],
      Qatar: ["Doha", "Embassy of the Republic of Korea in Qatar"],
      Russia: ["Moscow", "Embassy of the Republic of Korea in Russia"],
      "Saudi Arabia": ["Riyadh", "Embassy of the Republic of Korea in Saudi Arabia"],
      "Sri Lanka": ["Colombo", "Embassy of the Republic of Korea in Sri Lanka"],
      Syria: ["Damascus", "Embassy of the Republic of Korea in Lebanon"],
      Taiwan: ["Taipei", "Korean Mission in Taipei"],
      Tajikistan: ["Dushanbe", "Embassy of the Republic of Korea in Tajikistan"],
      "Timor-Leste": ["Dili", "Embassy of the Republic of Korea in Timor-Leste"],
      Turkey: ["Istanbul", "Consulate General of the Republic of Korea in Istanbul"],
      Turkmenistan: ["Ashgabat", "Embassy of the Republic of Korea in Turkmenistan"],
      "United Arab Emirates": ["Dubai", "Consulate General of the Republic of Korea in Dubai"],
      Uzbekistan: ["Tashkent", "Embassy of the Republic of Korea in Uzbekistan"],
      Yemen: ["Sana'a", "Embassy of the Republic of Korea in Yemen (Temporary Office in Riyadh)"]
    },
    zh: {
      Afghanistan: ["喀布尔", "韩国驻阿富汗大使馆（多哈临时办事处）"],
      Armenia: ["埃里温", "韩国驻俄罗斯大使馆"],
      Azerbaijan: ["巴库", "韩国驻阿塞拜疆大使馆"],
      Bangladesh: ["达卡", "韩国驻孟加拉国大使馆"],
      Bahrain: ["麦纳麦", "韩国驻巴林大使馆"],
      Bhutan: ["廷布", "韩国驻孟加拉国大使馆"],
      Brunei: ["斯里巴加湾市", "韩国驻文莱大使馆"],
      Cambodia: ["金边", "韩国驻柬埔寨大使馆"],
      Cyprus: ["尼科西亚", "韩国驻希腊大使馆"],
      Georgia: ["第比利斯", "韩国驻格鲁吉亚大使馆"],
      "Hong Kong": ["香港", "韩国驻香港总领事馆"],
      Iran: ["德黑兰", "韩国驻伊朗大使馆"],
      Iraq: ["巴格达", "韩国驻伊拉克大使馆"],
      Israel: ["耶路撒冷", "韩国驻以色列大使馆"],
      Jordan: ["安曼", "韩国驻约旦大使馆"],
      Kazakhstan: ["阿斯塔纳", "韩国驻哈萨克斯坦大使馆"],
      Kuwait: ["科威特城", "韩国驻科威特大使馆"],
      Kyrgyzstan: ["比什凯克", "韩国驻吉尔吉斯共和国大使馆"],
      Laos: ["万象", "韩国驻老挝大使馆"],
      Lebanon: ["贝鲁特", "韩国驻黎巴嫩大使馆"],
      Macau: ["澳门", "韩国驻香港总领事馆"],
      Malaysia: ["吉隆坡", "韩国驻马来西亚大使馆"],
      Maldives: ["马累", "韩国驻斯里兰卡大使馆"],
      Mongolia: ["乌兰巴托", "韩国驻蒙古大使馆"],
      Myanmar: ["仰光", "韩国驻缅甸大使馆"],
      Nepal: ["加德满都", "韩国驻尼泊尔大使馆"],
      Oman: ["马斯喀特", "韩国驻阿曼大使馆"],
      Pakistan: ["伊斯兰堡", "韩国驻巴基斯坦大使馆"],
      Palestine: ["拉姆安拉", "韩国驻巴勒斯坦代表处"],
      Qatar: ["多哈", "韩国驻卡塔尔大使馆"],
      Russia: ["莫斯科", "韩国驻俄罗斯大使馆"],
      "Saudi Arabia": ["利雅得", "韩国驻沙特阿拉伯大使馆"],
      "Sri Lanka": ["科伦坡", "韩国驻斯里兰卡大使馆"],
      Syria: ["大马士革", "韩国驻黎巴嫩大使馆"],
      Taiwan: ["台北", "韩国驻台北代表部"],
      Tajikistan: ["杜尚别", "韩国驻塔吉克斯坦大使馆"],
      "Timor-Leste": ["帝力", "韩国驻东帝汶大使馆"],
      Turkey: ["伊斯坦布尔", "韩国驻伊斯坦布尔总领事馆"],
      Turkmenistan: ["阿什哈巴德", "韩国驻土库曼斯坦大使馆"],
      "United Arab Emirates": ["迪拜", "韩国驻迪拜总领事馆"],
      Uzbekistan: ["塔什干", "韩国驻乌兹别克斯坦大使馆"],
      Yemen: ["萨那", "韩国驻也门大使馆（利雅得临时办事处）"]
    },
    ja: {
      Afghanistan: ["カブール", "在アフガニスタン韓国大使館（ドーハ臨時事務所）"],
      Armenia: ["エレバン", "在ロシア韓国大使館"],
      Azerbaijan: ["バクー", "在アゼルバイジャン韓国大使館"],
      Bangladesh: ["ダッカ", "在バングラデシュ韓国大使館"],
      Bahrain: ["マナーマ", "在バーレーン韓国大使館"],
      Bhutan: ["ティンプー", "在バングラデシュ韓国大使館"],
      Brunei: ["バンダルスリブガワン", "在ブルネイ韓国大使館"],
      Cambodia: ["プノンペン", "在カンボジア韓国大使館"],
      Cyprus: ["ニコシア", "在ギリシャ韓国大使館"],
      Georgia: ["トビリシ", "在ジョージア韓国大使館"],
      "Hong Kong": ["香港", "在香港韓国総領事館"],
      Iran: ["テヘラン", "在イラン韓国大使館"],
      Iraq: ["バグダッド", "在イラク韓国大使館"],
      Israel: ["エルサレム", "在イスラエル韓国大使館"],
      Jordan: ["アンマン", "在ヨルダン韓国大使館"],
      Kazakhstan: ["アスタナ", "在カザフスタン韓国大使館"],
      Kuwait: ["クウェートシティ", "在クウェート韓国大使館"],
      Kyrgyzstan: ["ビシュケク", "在キルギス共和国韓国大使館"],
      Laos: ["ビエンチャン", "在ラオス韓国大使館"],
      Lebanon: ["ベイルート", "在レバノン韓国大使館"],
      Macau: ["マカオ", "在香港韓国総領事館"],
      Malaysia: ["クアラルンプール", "在マレーシア韓国大使館"],
      Maldives: ["マレ", "在スリランカ韓国大使館"],
      Mongolia: ["ウランバートル", "在モンゴル韓国大使館"],
      Myanmar: ["ヤンゴン", "在ミャンマー韓国大使館"],
      Nepal: ["カトマンズ", "在ネパール韓国大使館"],
      Oman: ["マスカット", "在オマーン韓国大使館"],
      Pakistan: ["イスラマバード", "在パキスタン韓国大使館"],
      Palestine: ["ラマッラ", "在パレスチナ韓国代表部"],
      Qatar: ["ドーハ", "在カタール韓国大使館"],
      Russia: ["モスクワ", "在ロシア韓国大使館"],
      "Saudi Arabia": ["リヤド", "在サウジアラビア韓国大使館"],
      "Sri Lanka": ["コロンボ", "在スリランカ韓国大使館"],
      Syria: ["ダマスカス", "在レバノン韓国大使館"],
      Taiwan: ["台北", "在台北韓国代表部"],
      Tajikistan: ["ドゥシャンベ", "在タジキスタン韓国大使館"],
      "Timor-Leste": ["ディリ", "在東ティモール韓国大使館"],
      Turkey: ["イスタンブール", "在イスタンブール韓国総領事館"],
      Turkmenistan: ["アシガバート", "在トルクメニスタン韓国大使館"],
      "United Arab Emirates": ["ドバイ", "在ドバイ韓国総領事館"],
      Uzbekistan: ["タシュケント", "在ウズベキスタン韓国大使館"],
      Yemen: ["サナア", "在イエメン韓国大使館（リヤド臨時事務所）"]
    }
  };

  for (const lang of Object.keys(localizedFacts)) {
    for (const [country, [weatherCity, missionName]] of Object.entries(localizedFacts[lang])) {
      Object.assign(translations[lang][country].facts, { weatherCity, missionName });
    }
  }

  const existing = window.BYTRIP_PLAN_TRANSLATIONS || (window.BYTRIP_PLAN_TRANSLATIONS = {});
  for (const lang of Object.keys(translations)) {
    existing[lang] = Object.assign(existing[lang] || {}, translations[lang]);
  }
})();
