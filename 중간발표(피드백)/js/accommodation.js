const stayCopy = {
	ko: { nav: ["항공권", "숙소"], home: "여행 홈", eyebrow: "A PLACE TO CALL YOUR OWN", title: "머무는 순간까지,<br><span>여행답게.</span>", subtitle: "이번 여행에 꼭 맞는 공간을 찾아보세요.", searchRegion: "숙소 검색", destination: "어디로 떠나세요?", destinations: ["어디든 좋아요", "도쿄", "오사카", "다낭", "제주", "방콕", "서울"], checkin: "체크인", checkout: "체크아웃", guests: "투숙 인원", guestSuffix: "명", guestButtons: ["인원 줄이기", "인원 늘리기"], search: "숙소 찾기", listEyebrow: "A GOOD PLACE, WELL FOUND", allTitle: "마음에 머무는 숙소", count: (n) => `${n}개의 숙소`, sort: "정렬", sorts: ["추천순", "가격 낮은 순", "평점 높은 순"], filter: "필터", reset: "초기화", type: "숙소 유형", types: { hotel: "호텔", resort: "리조트", guesthouse: "게스트하우스" }, budget: "1박 요금 상한", filterNote: "표시 가격은 1박 기준 예시입니다.", perNight: "1박", details: "상세 보기", bookingLink: "예약 사이트에서 더 많은 정보 보기", favorite: "관심 숙소 저장", unfavorite: "관심 숙소 해제", empty: "조건에 맞는 숙소가 없어요. 필터를 조정해 보세요.", destinationEyebrow: "A CHANGE OF SCENERY", destinationTitle: "다음 숙소는 어디에서?", footer: "좋은 여행은 잘 고른 숙소에서 시작돼요.", close: "닫기", demoNote: "이 페이지는 숙소 검색 화면 예시이며 실제 예약은 지원하지 않습니다.", priceLabel: (n) => `₩${Number(n).toLocaleString("ko-KR")}`, guestCount: (n) => `${n}명 기준`, searchTitle: (city) => city === "어디든 좋아요" ? "마음에 머무는 숙소" : `${city} 숙소`, cityNames: { all: "어디든 좋아요", tokyo: "도쿄", osaka: "오사카", danang: "다낭", jeju: "제주", bangkok: "방콕", seoul: "서울" }, checkOutError: "체크아웃은 체크인 이후 날짜로 선택해 주세요." },
	en: { nav: ["Flights", "Stays"], home: "Travel home", eyebrow: "A PLACE TO CALL YOUR OWN", title: "Stay a little longer,<br><span>somewhere lovely.</span>", subtitle: "Find a place that feels right for this trip.", searchRegion: "Find a stay", destination: "Where are you going?", destinations: ["Anywhere", "Tokyo", "Osaka", "Da Nang", "Jeju", "Bangkok", "Seoul"], checkin: "Check-in", checkout: "Check-out", guests: "Guests", guestSuffix: "people", guestButtons: ["Remove a guest", "Add a guest"], search: "Find stays", listEyebrow: "A GOOD PLACE, WELL FOUND", allTitle: "Places worth staying for", count: (n) => `${n} places to stay`, sort: "Sort", sorts: ["Recommended", "Lowest price", "Top rated"], filter: "Filters", reset: "Reset", type: "Property type", types: { hotel: "Hotel", resort: "Resort", guesthouse: "Guesthouse" }, budget: "Maximum per night", filterNote: "Prices shown are sample nightly rates.", perNight: "per night", details: "View details", bookingLink: "See more details on Booking.com", favorite: "Save to favorites", unfavorite: "Remove from favorites", empty: "No stays match those filters. Try adjusting your search.", destinationEyebrow: "A CHANGE OF SCENERY", destinationTitle: "Where will you stay next?", footer: "A good trip starts with a place that feels right.", close: "Close", demoNote: "This is a sample accommodation search. Bookings are not available.", priceLabel: (n) => `₩${Number(n).toLocaleString("en-US")}`, guestCount: (n) => `For ${n} guests`, searchTitle: (city) => city === "Anywhere" ? "Places worth staying for" : `Stays in ${city}`, cityNames: { all: "Anywhere", tokyo: "Tokyo", osaka: "Osaka", danang: "Da Nang", jeju: "Jeju", bangkok: "Bangkok", seoul: "Seoul" }, checkOutError: "Check-out must be after check-in." },
	zh: { nav: ["机票", "住宿"], home: "旅行主页", eyebrow: "A PLACE TO CALL YOUR OWN", title: "让旅途的每一刻，<br><span>都有舒适停留。</span>", subtitle: "为这次旅行，找到心仪的住宿。", searchRegion: "搜索住宿", destination: "想去哪里？", destinations: ["不限目的地", "东京", "大阪", "岘港", "济州", "曼谷", "首尔"], checkin: "入住", checkout: "退房", guests: "入住人数", guestSuffix: "人", guestButtons: ["减少人数", "增加人数"], search: "搜索住宿", listEyebrow: "A GOOD PLACE, WELL FOUND", allTitle: "值得停留的好住处", count: (n) => `${n} 家住宿`, sort: "排序", sorts: ["推荐排序", "价格从低到高", "评分最高"], filter: "筛选", reset: "重置", type: "住宿类型", types: { hotel: "酒店", resort: "度假村", guesthouse: "民宿" }, budget: "每晚最高价格", filterNote: "显示价格为每晚示例价格。", perNight: "每晚", details: "查看详情", bookingLink: "在 Booking.com 查看更多信息", favorite: "收藏住宿", unfavorite: "取消收藏", empty: "没有符合条件的住宿，请调整筛选条件。", destinationEyebrow: "A CHANGE OF SCENERY", destinationTitle: "下一站，住在哪里？", footer: "选好住处，让旅程更自在。", close: "关闭", demoNote: "此页面仅为住宿搜索示例，不提供实际预订。", priceLabel: (n) => `₩${Number(n).toLocaleString("zh-CN")}`, guestCount: (n) => `${n}人入住`, searchTitle: (city) => city === "不限目的地" ? "值得停留的好住处" : `${city}住宿`, cityNames: { all: "不限目的地", tokyo: "东京", osaka: "大阪", danang: "岘港", jeju: "济州", bangkok: "曼谷", seoul: "首尔" }, checkOutError: "退房日期必须晚于入住日期。" },
	ja: { nav: ["航空券", "宿泊"], home: "旅行ホーム", eyebrow: "A PLACE TO CALL YOUR OWN", title: "滞在する時間も、<br><span>旅の楽しみに。</span>", subtitle: "今回の旅にぴったりの場所を見つけましょう。", searchRegion: "宿泊先を検索", destination: "どこへ行きますか？", destinations: ["すべての場所", "東京", "大阪", "ダナン", "済州", "バンコク", "ソウル"], checkin: "チェックイン", checkout: "チェックアウト", guests: "宿泊人数", guestSuffix: "名", guestButtons: ["人数を減らす", "人数を増やす"], search: "宿泊先を探す", listEyebrow: "A GOOD PLACE, WELL FOUND", allTitle: "心に残る宿を見つけよう", count: (n) => `${n}件の宿泊先`, sort: "並び替え", sorts: ["おすすめ順", "料金が安い順", "評価が高い順"], filter: "絞り込み", reset: "リセット", type: "宿泊施設のタイプ", types: { hotel: "ホテル", resort: "リゾート", guesthouse: "ゲストハウス" }, budget: "1泊の上限料金", filterNote: "表示料金は1泊あたりのサンプルです。", perNight: "1泊", details: "詳細を見る", bookingLink: "Booking.comで詳細を見る", favorite: "お気に入りに保存", unfavorite: "お気に入りを解除", empty: "条件に合う宿泊先がありません。条件を変更してください。", destinationEyebrow: "A CHANGE OF SCENERY", destinationTitle: "次はどこに泊まろう？", footer: "ぴったりの宿から、旅をもっと楽しく。", close: "閉じる", demoNote: "このページは宿泊検索のサンプルです。実際の予約には対応していません。", priceLabel: (n) => `₩${Number(n).toLocaleString("ja-JP")}`, guestCount: (n) => `${n}名で宿泊`, searchTitle: (city) => city === "すべての場所" ? "心に残る宿を見つけよう" : `${city}の宿泊先`, cityNames: { all: "すべての場所", tokyo: "東京", osaka: "大阪", danang: "ダナン", jeju: "済州", bangkok: "バンコク", seoul: "ソウル" }, checkOutError: "チェックアウトはチェックインより後の日付を選択してください。" }
};

const propertyData = [
	{ id: "aoi", city: "tokyo", type: "hotel", price: 188000, rating: 4.8, reviews: 214, image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=88", names: ["아오이 가든 호텔", "Aoi Garden Hotel", "青井花园酒店", "アオイ ガーデンホテル"], locations: ["도쿄 · 시부야", "Tokyo · Shibuya", "东京 · 涩谷", "東京 · 渋谷"], descriptions: ["시부야역 도보 7분 거리의 정원형 부티크 호텔입니다. 퀸사이즈 침대와 조용한 객실로 도심 여행에 편안함을 더합니다.", "A garden boutique hotel seven minutes from Shibuya Station. A queen bed and quiet rooms make it ideal for a comfortable city stay.", "距涩谷站步行7分钟的花园精品酒店。配有大号床和安静客房，是舒适的都市住宿选择。", "渋谷駅から徒歩7分の庭園型ブティックホテル。クイーンベッドと静かな客室で快適な都市ステイを。"], amenities: [["가든 뷔페 조식", "무료 취소", "무료 Wi-Fi", "피트니스"], ["Garden breakfast", "Free cancellation", "Free Wi-Fi", "Fitness center"], ["花园早餐", "免费取消", "免费Wi-Fi", "健身中心"], ["庭園朝食", "キャンセル無料", "無料Wi-Fi", "フィットネス"]] },
	{ id: "nakanoma", city: "osaka", type: "hotel", price: 135000, rating: 4.7, reviews: 186, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=88", names: ["나카노마 스테이", "Nakanoma Stay", "中之间住宿", "ナカノマ ステイ"], locations: ["오사카 · 난바", "Osaka · Namba", "大阪 · 难波", "大阪 · 難波"], descriptions: ["난바역 도보 4분 거리의 모던 호텔입니다. 편리한 객실과 자동 체크인으로 오사카 쇼핑과 미식 여행을 쉽게 즐길 수 있습니다.", "A modern hotel four minutes from Namba Station. Convenient rooms and self check-in are perfect for Osaka shopping and dining trips.", "距难波站步行4分钟的现代酒店。便利的客房和自助入住适合大阪购物与美食旅行。", "難波駅から徒歩4分のモダンホテル。便利な客室とセルフチェックインで大阪のショッピングやグルメ旅に便利です。"], amenities: [["역 도보 4분", "무료 취소", "코인세탁", "셀프 체크인"], ["4 min to station", "Free cancellation", "Laundry", "Self check-in"], ["车站步行4分钟", "免费取消", "投币洗衣", "自助入住"], ["駅まで徒歩4分", "キャンセル無料", "コインランドリー", "セルフチェックイン"]] },
	{ id: "lagoon", city: "danang", type: "resort", price: 242000, rating: 4.9, reviews: 302, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=88", names: ["라군 하우스 다낭", "Lagoon House Danang", "岘港泻湖之家", "ラグーンハウス ダナン"], locations: ["다낭 · 미케 비치", "Da Nang · My Khe Beach", "岘港 · 美溪海滩", "ダナン · ミーケビーチ"], descriptions: ["미케 해변에서 도보 2분 거리의 풀뷰 리조트입니다. 바다 수영장과 프라이빗 테라스가 있는 휴식형 객실을 제공합니다.", "A pool-view resort two minutes on foot from My Khe Beach. Rooms include private terraces and direct access to relaxed resort facilities.", "距离美溪海滩步行2分钟的泳池景观度假村，客房配有私人露台和舒适度假设施。", "ミーケビーチから徒歩2分のプールビューリゾート。客室にはプライベートテラスと充実したリゾート施設があります。"], amenities: [["해변 도보 2분", "인피니티 풀", "조식 포함", "스파"], ["2-min beach walk", "Infinity pool", "Breakfast included", "Spa"], ["海滩步行2分钟", "无边泳池", "含早餐", "水疗"], ["ビーチ徒歩2分", "インフィニティプール", "朝食込み", "スパ"]] },
	{ id: "oreum", city: "jeju", type: "guesthouse", price: 128000, rating: 4.6, reviews: 97, image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=88", names: ["오름 스테이", "Oreum Stay", "济州山丘住宿", "オルム ステイ"], locations: ["제주 · 구좌읍", "Jeju · Gujwa-eup", "济州 · 旧左邑", "済州 · 旧左邑"], descriptions: ["구좌 바다와 산책길이 가까운 감성 게스트하우스입니다. 듀플렉스 객실과 넓은 테라스에서 제주의 자연을 즐길 수 있습니다.", "A characterful guesthouse near Gujwa's sea and walking paths. Duplex rooms and spacious terraces offer a close-up of Jeju's landscapes.", "靠近旧左海岸与步道的特色民宿。复式客房和宽敞露台可近距离欣赏济州自然景观。", "旧左の海と散策路に近い個性的なゲストハウス。メゾネット客室と広いテラスで済州の自然を満喫できます。"], amenities: [["바다 도보 8분", "무료 주차", "테라스", "공용 주방"], ["8-min sea walk", "Free parking", "Terrace", "Shared kitchen"], ["海边步行8分钟", "免费停车", "露台", "公共厨房"], ["海まで徒歩8分", "無料駐車場", "テラス", "共用キッチン"]] },
	{ id: "riverroom", city: "bangkok", type: "resort", price: 198000, rating: 4.7, reviews: 243, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=88", names: ["리버룸 방콕", "Riverroom Bangkok", "曼谷河畔客房", "リバールーム バンコク"], locations: ["방콕 · 차오프라야 강변", "Bangkok · Chao Phraya Riverside", "曼谷 · 湄南河滨", "バンコク · チャオプラヤー川沿い"], descriptions: ["차오프라야 강변의 선착장에서 셔틀 보트가 출발합니다. 룸 선택 시 강 전망과 루프톱 수영장을 이용할 수 있습니다.", "A riverside resort with a shuttle boat from the hotel's pier. River-view rooms and a rooftop pool provide an easy Bangkok escape.", "酒店码头可乘坐接驳船，客房可选湄南河景，并提供屋顶泳池。", "ホテルの船着き場からシャトルボートが出発。川ビュー客室とルーフトッププールで快適なバンコクステイを。"], amenities: [["강 전망 객실", "루프톱 풀", "셔틀 보트", "조식 포함"], ["River-view rooms", "Rooftop pool", "Shuttle boat", "Breakfast included"], ["河景客房", "屋顶泳池", "接驳船", "含早餐"], ["リバービュー客室", "ルーフトッププール", "シャトルボート", "朝食込み"]] },
	{ id: "monohouse", city: "seoul", type: "hotel", price: 205000, rating: 4.8, reviews: 158, image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=88", names: ["모노하우스 서울", "Monohouse Seoul", "首尔小屋酒店", "モノハウス ソウル"], locations: ["서울 · 종로구 삼청동", "Seoul · Samcheong-dong, Jongno", "首尔 · 钟路区 三清洞", "ソウル · 鍾路区 三清洞"], descriptions: ["삼청동 갤러리와 고궁 사이에 자리한 디자인 호텔입니다. 지하철역 도보 5분 거리이며 조식과 라운지가 포함됩니다.", "A design hotel between Samcheong-dong galleries and the palace. It is five minutes from the subway, with breakfast and a lounge included.", "位于三清洞画廊与古宫之间的设计酒店，地铁站步行5分钟，提供早餐与休息区。", "三清洞のギャラリーと古宮の間にあるデザインホテル。地下鉄駅まで徒歩5分、朝食とラウンジ付き。"], amenities: [["호텔 조식", "역 도보 5분", "라운지", "피트니스"], ["Hotel breakfast", "5-min to subway", "Lounge", "Fitness center"], ["酒店早餐", "地铁步行5分钟", "休息区", "健身中心"], ["ホテル朝食", "駅徒歩5分", "ラウンジ", "フィットネス"]] },
	{ id: "shibuya", city: "tokyo", type: "resort", price: 328000, rating: 4.9, reviews: 331, image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=88", names: ["시부야 스카이 하우스", "Shibuya Sky House", "涩谷天景之家", "シブヤ スカイハウス"], locations: ["도쿄 · 시부야 스크램블 인근", "Tokyo · Near Shibuya Scramble", "东京 · 涩谷十字路口附近", "東京 · 渋谷スクランブル近く"], descriptions: ["시부야 스크램블 도보권의 프리미엄 스카이 리조트입니다. 더블 침대와 전망 욕조, 루프톱 수영장을 갖춘 객실을 제공합니다.", "A premium sky retreat within walking distance of Shibuya Scramble. Rooms feature double beds, scenic baths and rooftop pool access.", "步行可达涩谷十字路口的高级天景度假酒店，提供双人床、景观浴缸及屋顶泳池。", "渋谷スクランブルに徒歩圏内のプレミアムスカイリゾート。ダブルベッド、景観風呂、ルーフトッププール付き。"], amenities: [["루프톱 풀", "스카이 라운지", "전망 욕조", "버틀러 서비스"], ["Rooftop pool", "Sky lounge", "Scenic bath", "Butler service"], ["屋顶泳池", "空中休息区", "景观浴缸", "管家服务"], ["ルーフトッププール", "スカイラウンジ", "眺望風呂", "バトラーサービス"]] },
	{ id: "dotombori", city: "osaka", type: "guesthouse", price: 118000, rating: 4.6, reviews: 128, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=88", names: ["도톤보리 게스트하우스", "Dotonbori Guesthouse", "道顿堀民宿", "道頓堀ゲストハウス"], locations: ["오사카 · 도톤보리", "Osaka · Dotonbori", "大阪 · 道顿堀", "大阪 · 道頓堀"], descriptions: ["도톤보리 다리와 간판 거리에서 도보 3분입니다. 취사 가능한 공용 주방과 세탁기, 개별 수납을 갖춘 4인용 객실도 있습니다.", "Three minutes on foot from the Dotonbori sign district. The house offers shared cooking facilities, laundry and private lockers in four-person rooms.", "距离道顿堀标志街步行3分钟。设有可用厨房、洗衣设施，并有可容纳4人的带独立储物柜客房。", "道頓堀の看板街から徒歩3分。共用キッチンとランドリー、4人用客室には専用ロッカーがあります。"], amenities: [["도톤보리 도보 3분", "공용 주방", "세탁기", "개별 수납"], ["3-min to Dotonbori", "Shared kitchen", "Laundry", "Private lockers"], ["道顿堀步行3分钟", "公共厨房", "洗衣机", "独立储物柜"], ["道頓堀徒歩3分", "共用キッチン", "洗濯機", "専用ロッカー"]] },
	{ id: "sontra", city: "danang", type: "hotel", price: 172000, rating: 4.8, reviews: 205, image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=88", names: ["손트라 베이 호텔", "Son Tra Bay Hotel", "山茶湾酒店", "ソンチャベイホテル"], locations: ["다낭 · 손트라 반도", "Da Nang · Son Tra Peninsula", "岘港 · 山茶半岛", "ダナン · ソンチャ半島"], descriptions: ["손트라 반도와 미케 해변 사이에 위치한 해안형 호텔입니다. 바다 전망 객실과 조식 레스토랑을 이용할 수 있습니다.", "A coastal hotel between Son Tra Peninsula and My Khe Beach. Guests can enjoy sea-view rooms and an onsite breakfast restaurant.", "位于山茶半岛与美溪海滩之间的海岸酒店，设有海景客房和早餐餐厅。", "ソンチャ半島とミーケビーチの間に位置する海岸ホテル。オーシャンビュー客室と朝食レストランがあります。"], amenities: [["바다 전망 객실", "조식 레스토랑", "무료 셔틀", "야외 수영장"], ["Sea-view rooms", "Breakfast restaurant", "Free shuttle", "Outdoor pool"], ["海景客房", "早餐餐厅", "免费班车", "室外泳池"], ["オーシャンビュー客室", "朝食レストラン", "無料シャトル", "屋外プール"]] },
	{ id: "halla", city: "jeju", type: "hotel", price: 218000, rating: 4.7, reviews: 174, image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=1200&q=88", names: ["한라 포레스트 호텔", "Halla Forest Hotel", "汉拿森林酒店", "ハラ フォレストホテル"], locations: ["제주 · 애월읍 한림 방향", "Jeju · Aewol toward Hallim", "济州 · 涯月邑 汉林方向", "済州 · エウォル邑 ハンリム方面"], descriptions: ["애월 해안과 한라산 둘레길 사이의 숲속 호텔입니다. 스파 객실과 무료 주차를 갖추고 있으며 야외 자쿠지를 이용할 수 있습니다.", "A forest hotel between Aewol's coast and Hallim walking trails. Spa rooms, free parking and outdoor jacuzzis are available.", "位于涯月海岸与汉林步道之间的森林酒店，提供温泉客房、免费停车和户外按摩浴池。", "エウォル海岸とハンリム散策路の間にある森のホテル。スパ客室、無料駐車場、屋外ジャグジーがあります。"], amenities: [["온수 욕조", "무료 주차", "스파 프로그램", "렌터카 안내"], ["Hot tub", "Free parking", "Spa program", "Car rental desk"], ["温泉浴池", "免费停车", "水疗项目", "租车服务"], ["温水浴槽", "無料駐車場", "スパプログラム", "レンタカー案内"]] },
	{ id: "sukhumvit", city: "bangkok", type: "hotel", price: 145000, rating: 4.7, reviews: 221, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=88", names: ["수쿰빗 가든 호텔", "Sukhumvit Garden Hotel", "素坤逸花园酒店", "スクンビット ガーデンホテル"], locations: ["방콕 · 수쿰빗 BTS 인근", "Bangkok · Near Sukhumvit BTS", "曼谷 · 素坤逸轻轨附近", "バンコク · スクンビットBTS近く"], descriptions: ["BTS 아속역 도보 3분 거리의 현대적 호텔입니다. 야외 수영장과 뷔페 조식, 모닝 요가 프로그램을 즐길 수 있습니다.", "A modern hotel three minutes from Asok BTS. It offers an outdoor pool, buffet breakfast and morning yoga sessions.", "距离BTS阿速站步行3分钟的现代酒店，提供室外泳池、自助早餐和晨间瑜伽。", "BTSアソーク駅から徒歩3分のモダンホテル。屋外プール、ビュッフェ朝食、モーニングヨガがあります。"], amenities: [["아속역 도보 3분", "야외 수영장", "뷔페 조식", "모닝 요가"], ["3-min to Asok BTS", "Outdoor pool", "Buffet breakfast", "Morning yoga"], ["阿速站步行3分钟", "室外泳池", "自助早餐", "晨间瑜伽"], ["アソーク駅徒歩3分", "屋外プール", "ビュッフェ朝食", "モーニングヨガ"]] },
	{ id: "seochon", city: "seoul", type: "guesthouse", price: 96000, rating: 4.6, reviews: 116, image: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1200&q=88", names: ["서촌 빈티지 하우스", "Seochon Vintage House", "西村复古民宿", "西村ヴィンテージハウス"], locations: ["서울 · 종로구 통인동", "Seoul · Tongin-dong, Jongno", "首尔 · 钟路区 通仁洞", "ソウル · 鍾路区 通仁洞"], descriptions: ["경복궁과 통인시장 사이의 한옥 감성 게스트하우스입니다. 공용 라운지와 셀프 체크인, 여행자 전용 안내 서비스를 제공합니다.", "A hanok-inspired guesthouse between Gyeongbokgung and Tongin Market. It includes a shared lounge, self check-in and local travel guidance.", "位于景福宫与通仁市场之间的韩屋风民宿，提供公共休息区、自助入住及旅行咨询。", "景福宮と通仁市場の間にある韓屋風ゲストハウス。共用ラウンジ、セルフチェックイン、旅行案内があります。"], amenities: [["공용 라운지", "무료 Wi-Fi", "셀프 체크인", "시내 여행 안내"], ["Shared lounge", "Free Wi-Fi", "Self check-in", "Local travel guide"], ["公共休息区", "免费Wi-Fi", "自助入住", "市内旅游咨询"], ["共用ラウンジ", "無料Wi-Fi", "セルフチェックイン", "市内旅行案内"]] }
];

const regionalPrices = {
	aoi: "JPY",
	nakanoma: "JPY",
	lagoon: "VND",
	oreum: "KRW",
	riverroom: "THB",
	monohouse: "KRW",
	shibuya: "JPY",
	dotombori: "JPY",
	sontra: "VND",
	halla: "KRW",
	sukhumvit: "THB",
	seochon: "KRW"
};

let liveExchangeRates = null;
const fallbackKrwRates = { JPY: 0.109, VND: 34.1, THB: 0.0271, KRW: 1 };

function readLiveExchangeRates() {
	try {
		const cached = JSON.parse(localStorage.getItem("bytrip-exchange-rates"));
		if (cached && cached.base === "KRW" && cached.rates) liveExchangeRates = cached.rates;
	} catch (error) {
		console.warn("Cached exchange rates could not be read.", error);
	}
}

async function refreshLiveExchangeRates() {
	try {
		const response = await fetch("https://open.er-api.com/v6/latest/KRW");
		if (!response.ok) throw new Error(`Exchange rate request failed: ${response.status}`);
		const data = await response.json();
		if (data.result !== "success" || data.base_code !== "KRW" || !data.rates) throw new Error("Invalid exchange rate response.");
		liveExchangeRates = data.rates;
		localStorage.setItem("bytrip-exchange-rates", JSON.stringify({
			base: "KRW",
			rates: data.rates,
			updatedAt: data.time_last_update_utc
		}));
		renderProperties();
	} catch (error) {
		console.warn("Live exchange rates could not be refreshed.", error);
		readLiveExchangeRates();
	}
}

function formatPropertyPrice(property) {
	const currency = regionalPrices[property.id];
	const locale = language === "en" ? "en-US" : language === "zh" ? "zh-CN" : language === "ja" ? "ja-JP" : "ko-KR";
	const rate = liveExchangeRates && Number.isFinite(liveExchangeRates[currency]) && liveExchangeRates[currency] > 0
		? liveExchangeRates[currency]
		: fallbackKrwRates[currency];
	const localAmount = property.price * rate;
	return new Intl.NumberFormat(locale, {
		style: "currency",
		currency,
		maximumFractionDigits: 0
	}).format(localAmount);
}

const stayForm = document.getElementById("stay-search");
const destinationSelect = document.getElementById("stay-destination");
const checkInInput = document.getElementById("check-in");
const checkOutInput = document.getElementById("check-out");
const guestInput = document.getElementById("guest-count");
const maxPriceInput = document.getElementById("max-price");
const propertyGrid = document.getElementById("property-grid");
const detailsDialog = document.getElementById("property-dialog");
const languages = ["ko", "en", "zh", "ja"];
const favoriteIds = new Set();
let language = "ko";
let searchApplied = false;
const imageFallback = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=88";

function copy() { return stayCopy[language]; }

function dateValue(date) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

const today = new Date();
const arrival = new Date(today);
arrival.setDate(today.getDate() + 14);
const departure = new Date(arrival);
departure.setDate(arrival.getDate() + 3);
checkInInput.min = dateValue(today);
checkOutInput.min = dateValue(arrival);
checkInInput.value = dateValue(arrival);
checkOutInput.value = dateValue(departure);

function updateBudget() {
	document.getElementById("budget-value").textContent = copy().priceLabel(maxPriceInput.value);
}

function applyLanguage(selectedLanguage) {
	language = languages.includes(selectedLanguage) ? selectedLanguage : "ko";
	const text = copy();
	document.documentElement.lang = language;
	document.title = `${text.search} | BYTRIP`;
	document.querySelectorAll(".main-nav .nav-link").forEach((link, index) => { link.textContent = text.nav[index]; });
	document.querySelector(".main-nav").setAttribute("aria-label", text.nav.join(", "));
	document.querySelector(".header-link").innerHTML = `${text.home} <span aria-hidden="true">↗</span>`;
	document.querySelector(".stay-search-section").setAttribute("aria-label", text.searchRegion);
	document.querySelector(".stay-hero .eyebrow").innerHTML = `<span></span> ${text.eyebrow}`;
	document.getElementById("stay-title").innerHTML = text.title;
	document.getElementById("stay-subtitle").textContent = text.subtitle;
	["destination-label", "checkin-label", "checkout-label", "guest-label"].forEach((id, index) => {
		document.getElementById(id).textContent = [text.destination, text.checkin, text.checkout, text.guests][index];
	});
	destinationSelect.setAttribute("aria-label", text.destination);
	destinationSelect.querySelectorAll("option").forEach((option, index) => { option.textContent = text.destinations[index]; });
	guestInput.setAttribute("aria-label", text.guests);
	document.getElementById("guest-minus").setAttribute("aria-label", text.guestButtons[0]);
	document.getElementById("guest-plus").setAttribute("aria-label", text.guestButtons[1]);
	document.getElementById("guest-suffix").textContent = text.guestSuffix;
	document.getElementById("search-label").textContent = text.search;
	document.getElementById("listing-eyebrow").textContent = text.listEyebrow;
	document.getElementById("sort-label").textContent = text.sort;
	document.querySelectorAll("#stay-sort option").forEach((option, index) => { option.textContent = text.sorts[index]; });
	document.getElementById("filter-title").textContent = text.filter;
	document.getElementById("reset-filters").textContent = text.reset;
	document.getElementById("type-legend").textContent = text.type;
	document.querySelectorAll("[data-type]").forEach((label) => { label.textContent = text.types[label.dataset.type]; });
	document.getElementById("budget-label").textContent = text.budget;
	document.getElementById("filter-note").textContent = text.filterNote;
	document.getElementById("destination-eyebrow").textContent = text.destinationEyebrow;
	document.getElementById("destination-title").textContent = text.destinationTitle;
	document.getElementById("footer-copy").textContent = text.footer;
	document.getElementById("dialog-close").setAttribute("aria-label", text.close);
	document.getElementById("dialog-note").textContent = text.demoNote;
	document.getElementById("dialog-booking-label").textContent = text.bookingLink;
	document.querySelectorAll(".destination-links button").forEach((button) => { button.firstChild.textContent = text.cityNames[button.dataset.city]; });
	updateBudget();
	renderProperties();
}

function renderProperties() {
	const text = copy();
	const city = destinationSelect.value;
	const types = [...document.querySelectorAll(".type-filter:checked")].map((filter) => filter.value);
	let properties = propertyData.filter((property) => (city === "all" || property.city === city) && types.includes(property.type) && property.price <= Number(maxPriceInput.value));
	const sort = document.getElementById("stay-sort").value;
	if (sort === "price") properties.sort((first, second) => first.price - second.price);
	if (sort === "rating") properties.sort((first, second) => second.rating - first.rating);
	document.getElementById("listing-title").textContent = searchApplied ? text.searchTitle(text.destinations[["all", "tokyo", "osaka", "danang", "jeju", "bangkok", "seoul"].indexOf(city)]) : text.allTitle;
	document.getElementById("listing-count").textContent = text.count(properties.length);
	if (!properties.length) {
		propertyGrid.innerHTML = `<p class="empty-state">${text.empty}</p>`;
		return;
	}
	propertyGrid.innerHTML = properties.map((property, index) => {
		const propertyIndex = propertyData.indexOf(property);
		const isFavorite = favoriteIds.has(property.id);
		return `<article class="property-card" style="animation-delay:${index * 45}ms">
			<div class="property-photo"><img src="${property.image}" alt="${property.names[languages.indexOf(language)]}" loading="lazy" onerror="this.onerror=null;this.src='${imageFallback}'"><span class="property-type">${text.types[property.type]}</span><button class="favorite-button" type="button" aria-label="${isFavorite ? text.unfavorite : text.favorite}" aria-pressed="${isFavorite}" data-favorite="${property.id}" title="${isFavorite ? text.unfavorite : text.favorite}">${isFavorite ? "♥" : "♡"}</button></div>
			<div class="property-info"><div class="property-location"><span>${property.locations[languages.indexOf(language)]}</span><span class="property-rating"><span aria-hidden="true">★</span> ${property.rating} <small>(${property.reviews})</small></span></div><h3>${property.names[languages.indexOf(language)]}</h3><p class="property-description">${property.descriptions[languages.indexOf(language)]}</p><div class="amenity-list">${property.amenities[languages.indexOf(language)].map((amenity) => `<span>${amenity}</span>`).join("")}</div><div class="property-bottom"><div class="property-price"><strong>${formatPropertyPrice(property)}</strong><span>${text.perNight} · ${text.guestCount(guestInput.value)}</span></div><button class="details-button" type="button" data-details="${property.id}">${text.details}</button></div></div>
		</article>`;
	}).join("");
	propertyGrid.querySelectorAll("[data-favorite]").forEach((button) => button.addEventListener("click", () => {
		if (favoriteIds.has(button.dataset.favorite)) favoriteIds.delete(button.dataset.favorite);
		else favoriteIds.add(button.dataset.favorite);
		renderProperties();
	}));
	propertyGrid.querySelectorAll("[data-details]").forEach((button) => button.addEventListener("click", () => openDetails(button.dataset.details)));
}

function openDetails(propertyId) {
	const property = propertyData.find((item) => item.id === propertyId);
	const localeIndex = languages.indexOf(language);
	document.getElementById("dialog-image").src = property.image;
	document.getElementById("dialog-image").alt = property.names[localeIndex];
	document.getElementById("dialog-location").textContent = `${property.locations[localeIndex]} · ${copy().types[property.type]}`;
	document.getElementById("dialog-title").textContent = property.names[localeIndex];
	document.getElementById("dialog-description").textContent = property.descriptions[localeIndex];
	document.getElementById("dialog-amenities").innerHTML = property.amenities[localeIndex].map((amenity) => `<span>${amenity}</span>`).join("");
	document.getElementById("dialog-price").textContent = `${formatPropertyPrice(property)} · ${copy().perNight}`;
	const searchQuery = `${property.names[1]} ${copy().cityNames[property.city]}`;
	const localeCodes = ["ko-KR", "en-US", "zh-CN", "ja-JP"];
	const bookingParams = new URLSearchParams({
		ss: searchQuery,
		checkin: checkInInput.value,
		checkout: checkOutInput.value,
		group_adults: String(Math.max(1, Number(guestInput.value) || 1)),
		no_rooms: "1",
		group_children: "0",
		language: localeCodes[localeIndex]
	});
	document.getElementById("dialog-booking-link").href = `https://www.booking.com/searchresults.html?${bookingParams.toString()}`;
	document.getElementById("dialog-booking-link").setAttribute("aria-label", copy().bookingLink);
	detailsDialog.showModal();
}

stayForm.addEventListener("submit", (event) => {
	event.preventDefault();
	if (checkOutInput.value <= checkInInput.value) {
		checkOutInput.setCustomValidity(copy().checkOutError);
		checkOutInput.reportValidity();
		return;
	}
	checkOutInput.setCustomValidity("");
	searchApplied = true;
	renderProperties();
	document.getElementById("stays").scrollIntoView({ behavior: "smooth", block: "start" });
});
checkInInput.addEventListener("change", () => {
	checkOutInput.min = checkInInput.value;
	if (checkOutInput.value <= checkInInput.value) {
		const nextDay = new Date(`${checkInInput.value}T00:00:00`);
		nextDay.setDate(nextDay.getDate() + 1);
		checkOutInput.value = dateValue(nextDay);
	}
});
checkOutInput.addEventListener("change", () => checkOutInput.setCustomValidity(""));
document.getElementById("guest-minus").addEventListener("click", () => { guestInput.value = Math.max(1, Number(guestInput.value) - 1); renderProperties(); });
document.getElementById("guest-plus").addEventListener("click", () => { guestInput.value = Math.min(8, Number(guestInput.value) + 1); renderProperties(); });
document.getElementById("stay-sort").addEventListener("change", renderProperties);
document.querySelectorAll(".type-filter").forEach((filter) => filter.addEventListener("change", renderProperties));
maxPriceInput.addEventListener("input", () => { updateBudget(); renderProperties(); });
destinationSelect.addEventListener("change", () => { searchApplied = true; renderProperties(); });
document.getElementById("reset-filters").addEventListener("click", () => {
	document.querySelectorAll(".type-filter").forEach((filter) => { filter.checked = true; });
	maxPriceInput.value = maxPriceInput.max;
	updateBudget();
	renderProperties();
});
document.querySelectorAll(".destination-links button").forEach((button) => button.addEventListener("click", () => {
	destinationSelect.value = button.dataset.city;
	searchApplied = true;
	renderProperties();
	document.getElementById("stays").scrollIntoView({ behavior: "smooth", block: "start" });
}));
document.getElementById("dialog-close").addEventListener("click", () => detailsDialog.close());
detailsDialog.addEventListener("click", (event) => { if (event.target === detailsDialog) detailsDialog.close(); });

readLiveExchangeRates();
refreshLiveExchangeRates();

const initialDestination = new URLSearchParams(window.location.search).get("destination");
if ([...destinationSelect.options].some((option) => option.value === initialDestination)) {
	destinationSelect.value = initialDestination;
	searchApplied = true;
}
applyLanguage(localStorage.getItem("bytrip-language") || "ko");