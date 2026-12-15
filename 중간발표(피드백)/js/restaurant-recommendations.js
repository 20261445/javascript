var restaurantDestinations = [
  {
    code: "JPY",
    country: "일본",
    city: "도쿄",
    restaurants: [
      { name: "스시 다이 (Sushi Dai)", specialty: "에도마에 스시", description: "도요스 시장에서 신선한 초밥을 즐기기 좋은 유명점.", image: "../이미지 폴더/restaurant-sushi.jpg" },
      { name: "이치란 시부야점", specialty: "돈코츠 라멘", description: "취향에 맞게 국물과 면을 고를 수 있는 라멘 전문점.", image: "../이미지 폴더/restaurant-ramen.jpg" },
      { name: "후운지 (Fuunji)", specialty: "츠케멘", description: "진한 국물에 면을 찍어 먹는 츠케멘으로 잘 알려진 곳.", image: "../이미지 폴더/restaurant-tsukemen.jpeg" }
    ]
  },
  {
    code: "CNY",
    country: "중국",
    city: "베이징",
    restaurants: [
      { name: "전취덕 (Quanjude)", specialty: "베이징 카오야", description: "베이징 오리구이를 대표하는 전통 음식점.", image: "../이미지 폴더/restaurant-grilled-meat.jpeg" },
      { name: "다둥 카오야 (Da Dong)", specialty: "오리구이", description: "바삭한 껍질의 오리구이를 맛볼 수 있는 베이징 식당.", image: "../이미지 폴더/restaurant-roast-duck.jpeg" },
      { name: "하이디라오 (Haidilao)", specialty: "중국식 훠궈", description: "다양한 육수와 재료를 골라 즐기는 훠궈 체인.", image: "../이미지 폴더/restaurant-dumplings.jpg" }
    ]
  },
  {
    code: "HKD",
    country: "홍콩",
    city: "홍콩",
    restaurants: [
      { name: "팀호완 (Tim Ho Wan)", specialty: "차슈 바오", description: "홍콩식 딤섬을 합리적으로 즐길 수 있는 식당.", image: "../이미지 폴더/restaurant-dumplings.jpg" },
      { name: "캄스 로스트 구스 (Kam's Roast Goose)", specialty: "구스 로스트", description: "홍콩식 바삭한 거위구이로 유명한 곳.", image: "../이미지 폴더/Kam's Roast Goose.jpeg" },
      { name: "막스 누들 (Mak's Noodle)", specialty: "완탕면", description: "새우 완탕과 가는 면이 어우러진 홍콩식 면 요리 전문점.", image: "../이미지 폴더/Mak's Noodle.jpeg" }
    ]
  },
  {
    code: "IDR",
    country: "인도네시아",
    city: "발리",
    restaurants: [
      { name: "Warung Babi Guling Ibu Oka", specialty: "바비 굴링", description: "발리식 향신료 돼지고기 요리를 맛볼 수 있는 와룽.", image: "../이미지 폴더/Warung Babi Guling Ibu Oka.jpg" },
      { name: "Nasi Ayam Kedewatan Ibu Mangku", specialty: "나시 아얌", description: "밥과 발리식 양념 닭고기를 곁들인 현지 인기 메뉴.", image: "../이미지 폴더/restaurant-rice-dish.jpg" },
      { name: "Made's Warung", specialty: "나시 캄푸르", description: "발리 현지 요리와 인도네시아식 밥 요리를 즐기기 좋은 식당.", image: "../이미지 폴더/restaurant-rice-dish.jpeg" }
    ]
  },
  {
    code: "INR",
    country: "인도",
    city: "뉴델리",
    restaurants: [
      { name: "Karim's", specialty: "무굴식 양고기 커리", description: "올드델리에서 무굴식 고기 요리로 잘 알려진 식당.", image: "../이미지 폴더/restaurant-indian-curry.jpg" },
      { name: "Indian Accent", specialty: "현대 인도 요리", description: "전통 인도 요리를 현대적으로 풀어낸 파인 다이닝.", image: "../이미지 폴더/restaurant-rice-dish.jpg" },
      { name: "Saravana Bhavan", specialty: "도사와 남인도 탈리", description: "채식 중심의 남인도 음식을 맛볼 수 있는 식당.", image: "../이미지 폴더/Saravana Bhavan.jpg" }
    ]
  },
  {
    code: "THB",
    country: "태국",
    city: "방콕",
    restaurants: [
      { name: "팁싸마이 (Thipsamai)", specialty: "팟타이", description: "방콕의 대표적인 팟타이 전문점.", image: "../이미지 폴더/Thipsamai.jpeg" },
      { name: "제이파이 (Jay Fai)", specialty: "게살 오믈렛", description: "웍 요리와 게살 오믈렛으로 유명한 길거리 음식점.", image: "../이미지 폴더/Jay Fai.jpeg" },
      { name: "Somboon Seafood", specialty: "푸팟퐁커리", description: "커리 소스와 게를 함께 볶은 태국 요리를 맛볼 수 있는 곳.", image: "../이미지 폴더/Somboon Seafood.jpg" }
    ]
  }
];

var destinationSelect = document.getElementById("destination");
var restaurantList = document.getElementById("restaurant-list");
var restaurantLanguage = ["ko", "en", "zh", "ja"].indexOf(localStorage.getItem("bytrip-language")) === -1
  ? "ko"
  : localStorage.getItem("bytrip-language");
var restaurantCopy = {
  ko: { title: "BYTRIP | 여행지 맛집 추천", navLabel: "주 메뉴", exchange: "현재 환율", food: "맛집 추천", back: "메인으로 돌아가기", heading: "여행지 맛집 추천", intro: "환율 계산기에서 참고한 여행지별 맛집을 골라보세요.", destination: "여행지 선택", all: "전체 여행지", menu: "추천 메뉴" },
  en: { title: "BYTRIP | Restaurant recommendations", navLabel: "Main menu", exchange: "Exchange rates", food: "Restaurants", back: "Back to main menu", heading: "Restaurant recommendations", intro: "Explore restaurant picks for destinations featured in the currency converter.", destination: "Choose a destination", all: "All destinations", menu: "Recommended dish" },
  zh: { title: "BYTRIP | 旅行美食推荐", navLabel: "主菜单", exchange: "当前汇率", food: "美食推荐", back: "返回主页", heading: "旅行目的地美食推荐", intro: "探索汇率计算器中所列目的地的推荐餐厅。", destination: "选择目的地", all: "所有目的地", menu: "推荐菜品" },
  ja: { title: "BYTRIP | 旅行先のおすすめレストラン", navLabel: "メインメニュー", exchange: "現在の為替レート", food: "おすすめグルメ", back: "メインメニューに戻る", heading: "旅行先のおすすめレストラン", intro: "為替計算で紹介した旅行先のおすすめレストランをご覧ください。", destination: "旅行先を選択", all: "すべての旅行先", menu: "おすすめメニュー" }
};
var destinationNames = {
  en: { JPY: ["Japan", "Tokyo"], CNY: ["China", "Beijing"], HKD: ["Hong Kong", "Hong Kong"], IDR: ["Indonesia", "Bali"], INR: ["India", "New Delhi"], THB: ["Thailand", "Bangkok"] },
  zh: { JPY: ["日本", "东京"], CNY: ["中国", "北京"], HKD: ["中国香港", "香港"], IDR: ["印度尼西亚", "巴厘岛"], INR: ["印度", "新德里"], THB: ["泰国", "曼谷"] },
  ja: { JPY: ["日本", "東京"], CNY: ["中国", "北京"], HKD: ["香港", "香港"], IDR: ["インドネシア", "バリ島"], INR: ["インド", "ニューデリー"], THB: ["タイ", "バンコク"] }
};

function applyRestaurantLanguage() {
  var copy = restaurantCopy[restaurantLanguage];
  var names = destinationNames[restaurantLanguage] || {};
  document.documentElement.lang = restaurantLanguage;
  document.title = copy.title;
  document.querySelector("nav").setAttribute("aria-label", copy.navLabel);
  document.querySelector("nav a:first-child").textContent = copy.exchange;
  document.querySelector("nav a:last-child").textContent = copy.food;
  document.querySelector(".back-link").textContent = copy.back;
  document.querySelector(".page-intro h1").textContent = copy.heading;
  document.querySelector(".page-intro > p:not(.eyebrow)").textContent = copy.intro;
  document.querySelector(".destination-filter").childNodes[0].textContent = copy.destination + " ";
  destinationSelect.options[0].textContent = copy.all;
  restaurantDestinations.forEach(function (destination) {
    var localizedName = names[destination.code];
    var option = Array.prototype.find.call(destinationSelect.options, function (item) { return item.value === destination.code; });
    if (option) option.textContent = localizedName
      ? localizedName[0] + " · " + localizedName[1] + " (" + destination.code + ")"
      : destination.country + " · " + destination.city + " (" + destination.code + ")";
  });
  renderRestaurantRecommendations();
}

restaurantDestinations.forEach(function (destination) {
  var option = document.createElement("option");
  option.value = destination.code;
  option.textContent = destination.country + " · " + destination.city + " (" + destination.code + ")";
  destinationSelect.appendChild(option);
});

function renderRestaurantRecommendations() {
  var selectedCode = destinationSelect.value;
  var destinations = selectedCode === "all"
    ? restaurantDestinations
    : restaurantDestinations.filter(function (destination) {
      return destination.code === selectedCode;
    });

  restaurantList.innerHTML = destinations.map(function (destination) {
    var cards = destination.restaurants.map(function (restaurant) {
      var image = restaurant.image
        ? '<img class="restaurant-image" src="' + restaurant.image +
          '" alt="' + restaurant.specialty + '" loading="lazy" decoding="async">'
        : "";
      return '<article class="restaurant-card">' + image +
        '<div class="restaurant-card-content"><h3>' + restaurant.name +
        '</h3><p class="specialty">' + restaurantCopy[restaurantLanguage].menu + ' · ' + restaurant.specialty +
        '</p><p>' + restaurant.description + '</p></div></article>';
    }).join("");

    var locationNames = (destinationNames[restaurantLanguage] || {})[destination.code];
    var destinationName = locationNames ? locationNames[0] : destination.country;
    var cityName = locationNames ? locationNames[1] : destination.city;
    return '<section class="destination-section"><h2>' + destinationName +
      '<span>· ' + cityName + ' · ' + destination.code + '</span></h2>' +
      '<div class="restaurant-cards">' + cards + '</div></section>';
  }).join("");
}

destinationSelect.addEventListener("change", renderRestaurantRecommendations);
applyRestaurantLanguage();
