var menuFontSizeCopy = {
  ko: { label: "메뉴 글씨 크기", ariaLabel: "메뉴 글씨 크기 (px)" },
  en: { label: "Menu font size", ariaLabel: "Menu font size (px)" },
  zh: { label: "菜单字体大小", ariaLabel: "菜单字体大小（px）" },
  ja: { label: "メニュー文字サイズ", ariaLabel: "メニュー文字サイズ（px）" }
};
var destinationNames = {
  ko: { tokyo: "도쿄", osaka: "오사카", danang: "다낭", jeju: "제주", bangkok: "방콕", seoul: "서울" },
  en: { tokyo: "Tokyo", osaka: "Osaka", danang: "Da Nang", jeju: "Jeju", bangkok: "Bangkok", seoul: "Seoul" },
  zh: { tokyo: "东京", osaka: "大阪", danang: "岘港", jeju: "济州岛", bangkok: "曼谷", seoul: "首尔" },
  ja: { tokyo: "東京", osaka: "大阪", danang: "ダナン", jeju: "済州", bangkok: "バンコク", seoul: "ソウル" }
};
var currencyNames = {
  ko: { KRW: "대한민국 원", USD: "미국 달러", JPY: "일본 엔", EUR: "유로", CNY: "중국 위안", SGD: "싱가포르 달러", THB: "태국 바트" },
  en: { KRW: "South Korean won", USD: "US dollar", JPY: "Japanese yen", EUR: "euro", CNY: "Chinese yuan", SGD: "Singapore dollar", THB: "Thai baht" },
  zh: { KRW: "韩元", USD: "美元", JPY: "日元", EUR: "欧元", CNY: "人民币", SGD: "新加坡元", THB: "泰铢" },
  ja: { KRW: "韓国ウォン", USD: "米ドル", JPY: "日本円", EUR: "ユーロ", CNY: "中国元", SGD: "シンガポールドル", THB: "タイバーツ" }
};

function updateLocalizedControls(language) {
  var menuFontSize = menuFontSizeCopy[language] || menuFontSizeCopy.ko;
  document.getElementById("menu-font-size-label").textContent = menuFontSize.label;
  document.getElementById("menu-font-size").setAttribute("aria-label", menuFontSize.ariaLabel);

  var localizedDestinations = destinationNames[language] || destinationNames.ko;
  document.querySelectorAll("#destination-select option").forEach(function (option) {
    option.textContent = localizedDestinations[option.value];
  });

  var localizedCurrencies = currencyNames[language] || currencyNames.ko;
  document.querySelectorAll("#from-currency option, #to-currency option").forEach(function (option) {
    option.textContent = option.value + " - " + localizedCurrencies[option.value];
  });

  if (exchangeRates) {
    renderExchangeRates();
  }
}

function changeLanguage() {
  var language = document.getElementById("language").value;
  window.setBytripLanguage(language);
  updateExchangeRefreshButton();
  updateLocalizedControls(language);
  updateExchangeStatus();
  updateExchangeAttribution();
  if (language == "en") {
    document.getElementById("exchange-menu-link").innerHTML = "Exchange rates";
    document.getElementById("food-menu-link").innerHTML = "Restaurant recommendations";
    document.getElementById("travel-menu-link").innerHTML = "Explore destinations";
    document.getElementById("flights-menu-link").innerHTML = "Flights";
    document.getElementById("stays-menu-link").innerHTML = "Accommodation";
    document.getElementById("exchange-title").innerHTML = "Current exchange rates";
    document.getElementById("calculator-title").innerHTML = "Currency converter";
    document.getElementById("amount-label").innerHTML = "Amount";
    document.getElementById("from-currency-label").innerHTML = "From";
    document.getElementById("to-currency-label").innerHTML = "To";
    document.getElementById("login-button").innerHTML = "Log in";
    document.getElementById("hero-eyebrow").innerHTML = "YOUR NEXT CHAPTER STARTS HERE";
    document.getElementById("trip-title").innerHTML = "Ready to explore<br><span>today's journey</span>";
    document.getElementById("hero-description").innerHTML = "Start your next adventure with BYTRIP and find a new view to call your own.";
    document.getElementById("destination-search-label").innerHTML = "Where would you like to go?";
    document.getElementById("destination-search-button-label").innerHTML = "Explore destinations";
    document.getElementById("featured-eyebrow").innerHTML = "A LITTLE INSPIRATION";
    document.getElementById("fansion-title").innerHTML = "Places worth a trip right now";
    document.getElementById("featured-description").innerHTML = "Start your next trip somewhere that already has your heart.";
    document.getElementById("all-stays-link").innerHTML = "Explore stays <span aria-hidden=\"true\">↗</span>";
    document.getElementById("taj-title").innerHTML = "Stay in Tokyo";
    document.getElementById("osaka-title").innerHTML = "Stay in Osaka";
    document.getElementById("hoian-title").innerHTML = "Stay in Da Nang";
    document.getElementById("tokyo-caption").innerHTML = "Between the city's energy and quiet lanes";
    document.getElementById("osaka-caption").innerHTML = "A city serving up something delicious";
    document.getElementById("danang-caption").innerHTML = "A sunny escape beside the sea";
    document.getElementById("closing-eyebrow").innerHTML = "TAKE THE SCENIC ROUTE";
    document.getElementById("trips-title").innerHTML = "Where will your<br>next trip begin?";
    document.getElementById("closing-link").innerHTML = "Discover destinations <span aria-hidden=\"true\">↗</span>";
    document.getElementById("login-title").innerHTML = "Log in";
    document.getElementById("id-label").innerHTML = "ID";
    document.getElementById("password-label").innerHTML = "Password";
    document.getElementById("login-submit").innerHTML = "Log in";
    document.getElementById("signup-button").innerHTML = "Sign up";
    document.getElementById("menu-button").innerHTML = "Back to menu";
    document.getElementById("signup-title").innerHTML = "Sign up";
    document.getElementById("email-label").innerHTML = "Email";
    document.getElementById("phone-label").innerHTML = "Phone number";
    document.getElementById("name-label").innerHTML = "Name";
    document.getElementById("signup-password-label").innerHTML = "Password";
    document.getElementById("confirm-button").innerHTML = "Confirm";
    document.getElementById("back-login-button").innerHTML = "Back to log in";
  } else {
    if (language == "zh") {
      document.getElementById("exchange-menu-link").innerHTML = "当前汇率";
      document.getElementById("food-menu-link").innerHTML = "美食推荐";
      document.getElementById("travel-menu-link").innerHTML = "开始旅行";
      document.getElementById("flights-menu-link").innerHTML = "机票";
      document.getElementById("stays-menu-link").innerHTML = "住宿";
      document.getElementById("exchange-title").innerHTML = "当前汇率";
      document.getElementById("calculator-title").innerHTML = "汇率计算器";
      document.getElementById("amount-label").innerHTML = "金额";
      document.getElementById("from-currency-label").innerHTML = "原货币";
      document.getElementById("to-currency-label").innerHTML = "目标货币";
      document.getElementById("login-button").innerHTML = "登录";
      document.getElementById("hero-eyebrow").innerHTML = "下一段旅程，从这里开始";
      document.getElementById("trip-title").innerHTML = "准备好出发<br><span>开启今天的旅程</span>";
      document.getElementById("hero-description").innerHTML = "和 BYTRIP 一起寻找新的风景，开启令人期待的旅程。";
      document.getElementById("destination-search-label").innerHTML = "想去哪里？";
      document.getElementById("destination-search-button-label").innerHTML = "探索目的地";
      document.getElementById("featured-eyebrow").innerHTML = "旅行灵感";
      document.getElementById("fansion-title").innerHTML = "现在就想出发的地方";
      document.getElementById("featured-description").innerHTML = "从心之所向的地方，开启下一段旅程。";
      document.getElementById("all-stays-link").innerHTML = "探索住宿 <span aria-hidden=\"true\">↗</span>";
      document.getElementById("taj-title").innerHTML = "住在东京";
      document.getElementById("osaka-title").innerHTML = "住在大阪";
      document.getElementById("hoian-title").innerHTML = "住在岘港";
      document.getElementById("tokyo-caption").innerHTML = "在城市活力与安静街巷之间";
      document.getElementById("osaka-caption").innerHTML = "美食与欢笑相伴的城市";
      document.getElementById("danang-caption").innerHTML = "阳光与海边的悠闲时光";
      document.getElementById("closing-eyebrow").innerHTML = "沿着风景继续前行";
      document.getElementById("trips-title").innerHTML = "下一段旅程<br>从哪里开始？";
      document.getElementById("closing-link").innerHTML = "发现旅行目的地 <span aria-hidden=\"true\">↗</span>";
      document.getElementById("login-title").innerHTML = "登录";
      document.getElementById("id-label").innerHTML = "用户名";
      document.getElementById("password-label").innerHTML = "密码";
      document.getElementById("login-submit").innerHTML = "登录";
      document.getElementById("signup-button").innerHTML = "注册";
      document.getElementById("menu-button").innerHTML = "返回菜单";
      document.getElementById("signup-title").innerHTML = "注册";
      document.getElementById("email-label").innerHTML = "电子邮件";
      document.getElementById("phone-label").innerHTML = "电话号码";
      document.getElementById("name-label").innerHTML = "姓名";
      document.getElementById("signup-password-label").innerHTML = "密码";
      document.getElementById("confirm-button").innerHTML = "确认";
      document.getElementById("back-login-button").innerHTML = "返回登录";
    } else if (language == "ja") {
      document.getElementById("exchange-menu-link").innerHTML = "現在の為替レート";
      document.getElementById("food-menu-link").innerHTML = "おすすめグルメ";
      document.getElementById("travel-menu-link").innerHTML = "旅に出る";
      document.getElementById("flights-menu-link").innerHTML = "航空券";
      document.getElementById("stays-menu-link").innerHTML = "宿泊施設";
      document.getElementById("exchange-title").innerHTML = "現在の為替レート";
      document.getElementById("calculator-title").innerHTML = "通貨換算";
      document.getElementById("amount-label").innerHTML = "金額";
      document.getElementById("from-currency-label").innerHTML = "換算元";
      document.getElementById("to-currency-label").innerHTML = "換算先";
      document.getElementById("login-button").innerHTML = "ログイン";
      document.getElementById("hero-eyebrow").innerHTML = "次の物語はここから始まる";
      document.getElementById("trip-title").innerHTML = "出かけよう<br><span>今日の旅へ</span>";
      document.getElementById("hero-description").innerHTML = "BYTRIPと一緒に、新しい景色に出会う旅を始めましょう。";
      document.getElementById("destination-search-label").innerHTML = "次はどこへ行きますか？";
      document.getElementById("destination-search-button-label").innerHTML = "旅先を探す";
      document.getElementById("featured-eyebrow").innerHTML = "旅のインスピレーション";
      document.getElementById("fansion-title").innerHTML = "今すぐ出かけたい場所";
      document.getElementById("featured-description").innerHTML = "心が向かう場所から、次の旅を始めましょう。";
      document.getElementById("all-stays-link").innerHTML = "宿泊先を見る <span aria-hidden=\"true\">↗</span>";
      document.getElementById("taj-title").innerHTML = "東京に泊まる";
      document.getElementById("osaka-title").innerHTML = "大阪に泊まる";
      document.getElementById("hoian-title").innerHTML = "ダナンに泊まる";
      document.getElementById("tokyo-caption").innerHTML = "街の活気と静かな路地のあいだ";
      document.getElementById("osaka-caption").innerHTML = "おいしい一日が待つ街";
      document.getElementById("danang-caption").innerHTML = "陽ざしと海に包まれる休息";
      document.getElementById("closing-eyebrow").innerHTML = "景色のいい道を行こう";
      document.getElementById("trips-title").innerHTML = "次の旅は<br>どこから始めますか？";
      document.getElementById("closing-link").innerHTML = "旅先を見つける <span aria-hidden=\"true\">↗</span>";
      document.getElementById("login-title").innerHTML = "ログイン";
      document.getElementById("id-label").innerHTML = "ユーザー名";
      document.getElementById("password-label").innerHTML = "パスワード";
      document.getElementById("login-submit").innerHTML = "ログイン";
      document.getElementById("signup-button").innerHTML = "新規登録";
      document.getElementById("menu-button").innerHTML = "メニューに戻る";
      document.getElementById("signup-title").innerHTML = "新規登録";
      document.getElementById("email-label").innerHTML = "メールアドレス";
      document.getElementById("phone-label").innerHTML = "電話番号";
      document.getElementById("name-label").innerHTML = "名前";
      document.getElementById("signup-password-label").innerHTML = "パスワード";
      document.getElementById("confirm-button").innerHTML = "確認";
      document.getElementById("back-login-button").innerHTML = "ログインに戻る";
    } else {
      document.getElementById("exchange-menu-link").innerHTML = "현재 환율";
      document.getElementById("food-menu-link").innerHTML = "맛집 추천";
      document.getElementById("travel-menu-link").innerHTML = "여행 떠나기";
      document.getElementById("flights-menu-link").innerHTML = "항공권";
      document.getElementById("stays-menu-link").innerHTML = "숙소";
      document.getElementById("exchange-title").innerHTML = "현재 환율";
      document.getElementById("calculator-title").innerHTML = "환율 계산기";
      document.getElementById("amount-label").innerHTML = "금액";
      document.getElementById("from-currency-label").innerHTML = "보내는 통화";
      document.getElementById("to-currency-label").innerHTML = "받는 통화";
      document.getElementById("login-button").innerHTML = "로그인";
      document.getElementById("hero-eyebrow").innerHTML = "YOUR NEXT CHAPTER STARTS HERE";
      document.getElementById("trip-title").innerHTML = "떠나고 싶은<br><span>오늘의 여행</span>";
      document.getElementById("hero-description").innerHTML = "새로운 풍경을 만나는 가장 설레는 방법, BYTRIP과 함께 시작해요.";
      document.getElementById("destination-search-label").innerHTML = "어디로 떠나세요?";
      document.getElementById("destination-search-button-label").innerHTML = "여행지 둘러보기";
      document.getElementById("featured-eyebrow").innerHTML = "A LITTLE INSPIRATION";
      document.getElementById("fansion-title").innerHTML = "지금 떠나기 좋은 여행지";
      document.getElementById("featured-description").innerHTML = "마음이 먼저 도착한 곳에서 다음 여행을 시작해 보세요.";
      document.getElementById("all-stays-link").innerHTML = "숙소 둘러보기 <span aria-hidden=\"true\">↗</span>";
      document.getElementById("taj-title").innerHTML = "도쿄에서 머물기";
      document.getElementById("osaka-title").innerHTML = "오사카에서 머물기";
      document.getElementById("hoian-title").innerHTML = "다낭에서 머물기";
      document.getElementById("tokyo-caption").innerHTML = "도시의 활기와 고요한 골목 사이";
      document.getElementById("osaka-caption").innerHTML = "맛있는 하루가 기다리는 도시";
      document.getElementById("danang-caption").innerHTML = "햇살과 바다가 반겨주는 휴식";
      document.getElementById("closing-eyebrow").innerHTML = "TAKE THE SCENIC ROUTE";
      document.getElementById("trips-title").innerHTML = "다음 여행은<br>어디에서 시작할까요?";
      document.getElementById("closing-link").innerHTML = "여행지 발견하기 <span aria-hidden=\"true\">↗</span>";
      document.getElementById("login-title").innerHTML = "로그인";
      document.getElementById("id-label").innerHTML = "아이디";
      document.getElementById("password-label").innerHTML = "비밀번호";
      document.getElementById("login-submit").innerHTML = "로그인";
      document.getElementById("signup-button").innerHTML = "회원가입";
      document.getElementById("menu-button").innerHTML = "메뉴로 돌아가기";
      document.getElementById("signup-title").innerHTML = "회원가입";
      document.getElementById("email-label").innerHTML = "이메일";
      document.getElementById("phone-label").innerHTML = "전화번호";
      document.getElementById("name-label").innerHTML = "이름";
      document.getElementById("signup-password-label").innerHTML = "비밀번호";
      document.getElementById("confirm-button").innerHTML = "확인";
      document.getElementById("back-login-button").innerHTML = "로그인으로 돌아가기";
    }
  }
}

var exchangeRates = null;
var exchangeIsLoading = false;
var exchangeRateUpdatedAt = null;
var exchangeRateProviderId = "frankfurter";
var exchangeStatusState = "loading";
var exchangeRefreshCopy = {
  ko: { refresh: "새로고침", loading: "새로고침 중..." },
  en: { refresh: "Refresh", loading: "Refreshing..." },
  zh: { refresh: "刷新", loading: "刷新中..." },
  ja: { refresh: "更新", loading: "更新中..." }
};
var exchangeStatusCopy = {
  ko: {
    loading: "환율 정보를 불러오는 중...",
    success: "환율 기준일: {date} · 기준 통화: KRW",
    cached: "저장된 환율 표시 중 · 기준일: {date}",
    offline: "실시간 환율을 불러오지 못해 저장된 환율을 표시합니다 · 기준일: {date}",
    failed: "환율 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
    unavailable: "환율 계산을 사용할 수 없습니다.",
    source: "환율 데이터 제공: "
  },
  en: {
    loading: "Loading exchange rates...",
    success: "Rates as of {date} · Base currency: KRW",
    cached: "Showing saved rates · Date: {date}",
    offline: "Live rates are unavailable; showing saved rates · Date: {date}",
    failed: "Exchange rates could not be loaded. Please try again.",
    unavailable: "Currency conversion is unavailable.",
    source: "Exchange rate data: "
  },
  zh: {
    loading: "正在加载汇率...",
    success: "汇率日期：{date} · 基准货币：KRW",
    cached: "正在显示已保存的汇率 · 日期：{date}",
    offline: "实时汇率暂不可用，正在显示已保存的汇率 · 日期：{date}",
    failed: "无法加载汇率，请稍后重试。",
    unavailable: "暂时无法进行货币换算。",
    source: "汇率数据来源："
  },
  ja: {
    loading: "為替レートを読み込み中...",
    success: "レート基準日：{date} · 基準通貨：KRW",
    cached: "保存済みレートを表示中 · 基準日：{date}",
    offline: "最新レートを取得できないため、保存済みレートを表示しています · 基準日：{date}",
    failed: "為替レートを取得できませんでした。しばらくしてから再試行してください。",
    unavailable: "通貨換算を利用できません。",
    source: "為替データ提供元："
  }
};
var exchangeCurrencies = [
  { code: "USD", name: "미국 달러" },
  { code: "JPY", name: "일본 엔" },
  { code: "EUR", name: "유로" },
  { code: "CNY", name: "중국 위안" },
  { code: "SGD", name: "싱가포르 달러" },
  { code: "THB", name: "태국 바트" }
];
var exchangeRateProviders = [
  {
    id: "frankfurter",
    url: "https://api.frankfurter.dev/v1/latest?base=KRW&symbols=USD,JPY,EUR,CNY,SGD,THB",
    attributionUrl: "https://www.frankfurter.dev/",
    attributionName: "Frankfurter API",
    read: function (data) {
      if (!data || data.base !== "KRW") {
        throw new Error("Frankfurter returned an unexpected base currency.");
      }
      return { rates: data.rates, updatedAt: data.date };
    }
  },
  {
    id: "exchange-rate-api",
    url: "https://open.er-api.com/v6/latest/KRW",
    attributionUrl: "https://www.exchangerate-api.com/",
    attributionName: "ExchangeRate-API",
    read: function (data) {
      if (!data || data.result !== "success" || data.base_code !== "KRW") {
        throw new Error("ExchangeRate-API returned an unexpected response.");
      }
      return { rates: data.rates, updatedAt: data.time_last_update_utc };
    }
  }
];

function updateExchangeRefreshButton() {
  var language = document.getElementById("language").value;
  var copy = exchangeRefreshCopy[language] || exchangeRefreshCopy.ko;
  var button = document.getElementById("exchange-refresh-button");
  button.disabled = exchangeIsLoading;
  button.setAttribute("aria-busy", String(exchangeIsLoading));
  button.classList.toggle("is-loading", exchangeIsLoading);
  document.getElementById("exchange-refresh-label").textContent =
    exchangeIsLoading ? copy.loading : copy.refresh;
}

function updateExchangeAttribution() {
  var language = document.getElementById("language").value;
  var copy = exchangeStatusCopy[language] || exchangeStatusCopy.ko;
  var provider = exchangeRateProviders.find(function (item) {
    return item.id === exchangeRateProviderId;
  }) || exchangeRateProviders[0];
  var link = document.getElementById("exchange-source-link");
  link.href = provider.attributionUrl;
  link.textContent = copy.source + provider.attributionName;
}

function formatExchangeDate(value) {
  var date = new Date(value);
  if (!Number.isFinite(date.getTime())) {
    return "—";
  }
  var language = document.getElementById("language").value;
  var locales = { ko: "ko-KR", en: "en-US", zh: "zh-CN", ja: "ja-JP" };
  return new Intl.DateTimeFormat(locales[language] || "ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}

function updateExchangeStatus(state) {
  if (state) {
    exchangeStatusState = state;
  }
  var language = document.getElementById("language").value;
  var copy = exchangeStatusCopy[language] || exchangeStatusCopy.ko;
  var message = copy[exchangeStatusState] || copy.loading;
  if (message.indexOf("{date}") !== -1) {
    message = message.replace("{date}", formatExchangeDate(exchangeRateUpdatedAt));
  }
  document.getElementById("exchange-date").textContent = message;
  if (exchangeStatusState === "failed" && !exchangeRates) {
    document.getElementById("exchange-result").textContent = copy.unavailable;
  }
}

function hasValidExchangeRates(rates) {
  return rates && exchangeCurrencies.every(function (currency) {
    return Number.isFinite(rates[currency.code]) && rates[currency.code] > 0;
  });
}

function restoreCachedExchangeRates() {
  try {
    var cached = JSON.parse(localStorage.getItem("bytrip-exchange-rates"));
    if (!cached || cached.base !== "KRW" || !hasValidExchangeRates(cached.rates) ||
        !Number.isFinite(Date.parse(cached.updatedAt))) {
      return false;
    }
    exchangeRates = cached.rates;
    exchangeRateUpdatedAt = cached.updatedAt;
    exchangeRateProviderId = cached.provider || "exchange-rate-api";
    updateExchangeStatus("cached");
    updateExchangeAttribution();
    renderExchangeRates();
    convertCurrency();
    return true;
  } catch (error) {
    console.warn("Cached exchange rates could not be read.", error);
    return false;
  }
}

function fetchExchangeRatesFrom(provider) {
  var requestController = new AbortController();
  var requestTimeout = window.setTimeout(function () {
    requestController.abort();
  }, 8000);
  return fetch(provider.url, {
    cache: "no-store",
    signal: requestController.signal
  })
    .then(function (response) {
      if (!response.ok) {
        throw new Error(provider.attributionName + " request failed: " + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      var result = provider.read(data);
      if (!hasValidExchangeRates(result.rates) || !Number.isFinite(Date.parse(result.updatedAt))) {
        throw new Error(provider.attributionName + " returned invalid currency rates.");
      }
      return {
        rates: result.rates,
        updatedAt: result.updatedAt,
        provider: provider.id
      };
    })
    .finally(function () {
      window.clearTimeout(requestTimeout);
    });
}

function fetchLatestExchangeRates() {
  return fetchExchangeRatesFrom(exchangeRateProviders[0]).catch(function (primaryError) {
    console.warn("Frankfurter request failed; trying ExchangeRate-API.", primaryError);
    return fetchExchangeRatesFrom(exchangeRateProviders[1]);
  });
}

function loadExchangeRates() {
  if (exchangeIsLoading) {
    return;
  }

  exchangeIsLoading = true;
  updateExchangeRefreshButton();
  if (!exchangeRates) {
    updateExchangeStatus("loading");
  }

  fetchLatestExchangeRates()
    .then(function (data) {
      exchangeRates = data.rates;
      exchangeRateUpdatedAt = data.updatedAt;
      exchangeRateProviderId = data.provider;
      try {
        localStorage.setItem("bytrip-exchange-rates", JSON.stringify({
          base: "KRW",
          rates: data.rates,
          updatedAt: data.updatedAt,
          provider: data.provider
        }));
      } catch (error) {
        console.warn("Exchange rate cache could not be saved.", error);
      }
      updateExchangeStatus("success");
      updateExchangeAttribution();
      renderExchangeRates();
      convertCurrency();
    })
    .catch(function (error) {
      console.error(error);
      updateExchangeStatus(exchangeRates ? "offline" : "failed");
    })
    .finally(function () {
      exchangeIsLoading = false;
      updateExchangeRefreshButton();
    });
}

function renderExchangeRates() {
  var container = document.getElementById("exchange-rates");
  var language = document.getElementById("language").value;
  var localizedCurrencies = currencyNames[language] || currencyNames.ko;

  container.innerHTML = exchangeCurrencies.map(function (currency) {
    var wonPerUnit = 1 / exchangeRates[currency.code];
    var formattedRate = new Intl.NumberFormat("ko-KR", {
      maximumFractionDigits: 2
    }).format(wonPerUnit);
    return '<div class="exchange-rate-card"><span>1 ' + currency.code + ' · ' + localizedCurrencies[currency.code] +
      '</span><strong>' + formattedRate + ' KRW</strong></div>';
  }).join("");
}

function applyMenuFontSize() {
  var input = document.getElementById("menu-font-size");
  var fontSize = Number(input.value);

  if (input.value === "" || !Number.isInteger(fontSize) ||
      fontSize < Number(input.min) || fontSize > Number(input.max)) {
    return;
  }

  document.querySelectorAll(".menu a").forEach(function (link) {
    link.style.fontSize = fontSize + "px";
  });
}

function convertCurrency() {
  if (!exchangeRates) {
    return;
  }

  var amountInput = document.getElementById("exchange-amount");
  var amount = Number(amountInput.value);
  var fromCurrency = document.getElementById("from-currency").value;
  var toCurrency = document.getElementById("to-currency").value;
  var result = document.getElementById("exchange-result");

  if (!Number.isFinite(amount) || amount < 0) {
    result.textContent = "0 이상의 금액을 입력해 주세요.";
    return;
  }

  var amountInWon = fromCurrency === "KRW" ? amount : amount / exchangeRates[fromCurrency];
  var convertedAmount = toCurrency === "KRW" ? amountInWon : amountInWon * exchangeRates[toCurrency];
  var formattedAmount = new Intl.NumberFormat("ko-KR", {
    maximumFractionDigits: 6
  }).format(convertedAmount);

  result.textContent = amountInput.value + " " + fromCurrency + " = " +
    formattedAmount + " " + toCurrency;
}

document.getElementById("exchange-amount").addEventListener("input", convertCurrency);
document.getElementById("from-currency").addEventListener("change", convertCurrency);
document.getElementById("to-currency").addEventListener("change", convertCurrency);
document.getElementById("exchange-refresh-button").addEventListener("click", loadExchangeRates);
restoreCachedExchangeRates();
loadExchangeRates();

function showLogin() {
  document.querySelector("header").style.display = "none";
  document.getElementById("menu-page").style.display = "none";
  document.getElementById("login-page").style.display = "block";
  document.getElementById("signup-page").style.display = "none";
  document.body.classList.add("login-background");
}

function showSignup() {
  document.querySelector("header").style.display = "none";
  document.getElementById("login-page").style.display = "none";
  document.getElementById("signup-page").style.display = "block";
  document.body.classList.add("login-background");
}

function signupComplete() {
  alert("회원가입 되셨습니다!");
  showMenu();
}

function showMenu() {
  document.querySelector("header").style.display = "flex";
  document.getElementById("menu-page").style.display = "block";
  document.getElementById("login-page").style.display = "none";
  document.getElementById("signup-page").style.display = "none";
  document.body.classList.remove("login-background");
  document.body.classList.remove("exchange-page");
}

function showExchangePage() {
  document.querySelector("header").style.display = "flex";
  document.getElementById("menu-page").style.display = "block";
  document.getElementById("login-page").style.display = "none";
  document.getElementById("signup-page").style.display = "none";
  document.body.classList.remove("login-background");
  document.body.classList.add("exchange-page");
}

function startHeroSlideshow() {
  var slideshow = document.getElementById("hero-slideshow");
  var slides = slideshow.querySelectorAll(".hero-slide");
  var images = [
    "../이미지 폴더/plane.jpeg",
    "../이미지 폴더/plane front.jpg",
    "../이미지 폴더/plane2.jpeg",
    "../이미지 폴더/pngtree-airplane-cockpit-view-picture-image_15511995.jpg"
  ];

  images.forEach(function (src) {
    var image = new Image();
    image.src = src;
  });

  slides[0].style.backgroundImage = 'url("' + images[0] + '")';
  var activeSlide = 0;
  var nextImage = 1;
  window.setInterval(function () {
    var nextSlide = (activeSlide + 1) % slides.length;
    slides[nextSlide].style.backgroundImage = 'url("' + images[nextImage] + '")';
    slides[nextSlide].classList.add("is-active");
    slides[activeSlide].classList.remove("is-active");
    activeSlide = nextSlide;
    nextImage = (nextImage + 1) % images.length;
  }, 5000);
}

var savedLanguage = new URLSearchParams(window.location.search).get("lang") || localStorage.getItem("bytrip-language") || "ko";
if (["ko", "en", "zh", "ja"].indexOf(savedLanguage) === -1) savedLanguage = "ko";
document.getElementById("language").value = savedLanguage;
changeLanguage();
startHeroSlideshow();

var menuLinks = document.querySelectorAll(".menu a");
menuLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    menuLinks.forEach(function (menuLink) {
      menuLink.classList.remove("is-active");
    });
    link.classList.add("is-active");
  });
});

var menuFontSizeInput = document.getElementById("menu-font-size");
menuFontSizeInput.addEventListener("input", applyMenuFontSize);
applyMenuFontSize();

document.getElementById("destination-search").addEventListener("submit", function (event) {
  event.preventDefault();
  var destination = document.getElementById("destination-select").value;
  var url = new URL("accommodation.html", window.location.href);
  url.searchParams.set("destination", destination);
  url.searchParams.set("lang", document.getElementById("language").value);
  window.location.href = url.href;
});
