// 한 번 받은 예보에서 날짜를 바꿔 보도록 10분 동안 재사용합니다.
const forecasts = new Map();
let tripStart = "";

function forecastFor(city, latitude, longitude) {
  const cached = forecasts.get(city);
  if (cached && Date.now() - cached.time < 600000) return cached.request;

  const url = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude
    + "&timezone=auto&forecast_days=16&current=temperature_2m,weather_code"
    + "&daily=weather_code,temperature_2m_min,temperature_2m_max,precipitation_probability_max";
  const request = fetch(url, { signal: AbortSignal.timeout(12000) })
    .then(response => {
      if (!response.ok) throw new Error("Weather API " + response.status);
      return response.json();
    })
    .then(data => {
      if (!data.daily?.time?.length || !data.current?.time) throw new Error("Missing weather");
      return data;
    })
    .catch(error => {
      forecasts.delete(city);
      throw error;
    });
  forecasts.set(city, { time: Date.now(), request });
  return request;
}

const infoLabels = {
  ko: ["현지 날씨", "시작일", "현재", "강수", "대한민국 공관", "업무시간", "영사안전콜센터 · 24시간", "국내 긴급 연락처", "경찰", "소방·구급", "조회 중…", "예보를 불러오지 못했습니다.", "다시 시도", "예보 제공 기간", "현지 기준"],
  en: ["Weather", "Start date", "Now", "Precip.", "Korean mission", "Office hours", "Consular helpline · 24h", "Local emergency", "Police", "Fire / ambulance", "Loading…", "Forecast unavailable.", "Retry", "Forecast range", "Local time"],
  zh: ["当地天气", "开始日期", "现在", "降水", "韩国驻外机构", "办公时间", "领事热线 · 24小时", "韩国紧急电话", "警察", "消防·急救", "查询中…", "无法获取天气预报。", "重试", "预报日期", "当地时间"],
  ja: ["現地の天気", "開始日", "現在", "降水", "韓国の在外公館", "執務時間", "領事相談 · 24時間", "韓国の緊急連絡先", "警察", "消防・救急", "取得中…", "予報を取得できません。", "再試行", "予報期間", "現地時間"]
};

function weatherText(code, lang) {
  const labels = {
    ko: ["맑음", "대체로 맑음", "구름 조금", "흐림", "안개", "이슬비", "비", "눈", "소나기", "눈 소나기", "뇌우"],
    en: ["Clear", "Mostly clear", "Partly cloudy", "Overcast", "Fog", "Drizzle", "Rain", "Snow", "Showers", "Snow showers", "Thunderstorms"],
    zh: ["晴", "晴间多云", "多云", "阴", "雾", "毛毛雨", "雨", "雪", "阵雨", "阵雪", "雷暴"],
    ja: ["快晴", "晴れ", "晴れ時々曇り", "曇り", "霧", "霧雨", "雨", "雪", "にわか雨", "にわか雪", "雷雨"]
  };
  // Open-Meteo WMO 기상 코드
  const group = [0, 1, 2, 3, 48, 57, 67, 77, 82, 86, 99].findIndex(limit => code <= limit);
  return Number.isFinite(code) ? labels[lang][group] || "—" : "—";
}

function showDestinationInfo(panel, key, days, lang) {
  if (!tripPlaces[key]) return;
  const [city, lat, lon, office] = tripPlaces[key];
  const planTranslation = window.BYTRIP_PLAN_TRANSLATIONS?.[lang]?.[key];
  const localizedCity = planTranslation?.facts?.weatherCity || city;
  const [weather, start, now, rain, mission, hours, hotline, domestic, police, rescue,
    loading, error, retry, range, local] = infoLabels[lang];
  const [name, number] = koreanMissions[office] || [];
  const localizedMission = planTranslation?.facts?.missionName || name;
  const phone = value => `<a href="tel:${value.replaceAll("-", "")}">${value}</a>`;
  const link = (url, text) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;

  panel.classList.add("destination-info");
  panel.innerHTML = `
    <div class="trip-weather">
      <div class="trip-line"><b>${localizedCity} · ${weather}</b>
        <label>${start} <input type="date" disabled></label>
      </div>
      <div class="forecast" role="status">${loading}</div>
    </div>
    <div class="trip-contact">
      ${office ? `<b>${mission} · ${link("https://www.mofa.go.kr/" + office + "-ko/index.do", localizedMission)}</b>
        <div class="trip-line">${hours} ${phone(number)}</div>
        <div class="trip-line">${link("https://www.0404.go.kr/bbs/contsPst/MST0000000000105/5/detail", hotline)} ${phone("+82-2-3210-0404")}</div>`
      : `<b>${domestic}</b><div class="trip-line">${police} ${phone("112")}</div>
        <div class="trip-line">${rescue} ${phone("119")}</div>`}
    </div>`;

  const input = panel.querySelector("input");
  const output = panel.querySelector(".forecast");
  const temp = n => Number.isFinite(n) ? Math.round(n) + "°C" : "—";

  async function load() {
    output.textContent = loading;
    try {
      const {current, daily} = await forecastFor(city, lat, lon);
      if (!output.isConnected) return;
      input.min = daily.time[0];
      // 일부 시간대의 마지막 날짜에는 아직 기온 예보가 없습니다.
      const last = daily.temperature_2m_max.findLastIndex(Number.isFinite);
      if (last < 0) throw new Error("Missing daily temperatures");
      input.max = daily.time[last];
      input.value = tripStart || input.min;
      input.disabled = false;

      function render() {
        const first = daily.time.indexOf(input.value);
        const items = first < 0 ? [] : daily.time.slice(first, Math.min(first + days, last + 1));
        const rows = items.map((date, offset) => {
          const i = first + offset;
          const probability = daily.precipitation_probability_max[i];
          return `<div class="trip-line"><b>${date.slice(5).replace("-", "/")}</b>
            <span>${weatherText(daily.weather_code[i], lang)}</span>
            <span>${temp(daily.temperature_2m_min[i])} / ${temp(daily.temperature_2m_max[i])}</span>
            <span>${rain} ${probability == null ? "—" : probability + "%"}</span></div>`;
        });
        if (items.length < days) {
          const today = { ko: "현지 오늘", en: "Today", zh: "今天", ja: "今日" }[lang];
          rows.push(`<small>${range} · ${input.min} ~ ${input.max} <button type="button">${today}</button></small>`);
        }
        output.innerHTML = rows.join("") + `<small>${now} ${temp(current.temperature_2m)} ${weatherText(current.weather_code, lang)}
          · ${local} ${current.time.slice(5).replace("T", " ")} · ${link("https://open-meteo.com/", "Open-Meteo")}</small>`;
        const reset = output.querySelector("button");
        if (reset) reset.onclick = () => {
          input.value = input.min;
          tripStart = "";
          render();
        };
      }
      input.onchange = () => {
        tripStart = input.value === input.min ? "" : input.value;
        if (!tripStart) input.value = input.min;
        render();
      };
      render();
    } catch {
      output.innerHTML = `${error} <button type="button">${retry}</button>`;
      output.querySelector("button").onclick = load;
    }
  }
  load();
}
