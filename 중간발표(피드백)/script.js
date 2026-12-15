// 기준 주소 좌표: 경기도 화성시 봉담읍 삼천병마로 1182 (장안대학교)
// Kakao Developers에서 발급한 JavaScript 키를 따옴표 안에 입력하세요.
const KAKAO_MAP_APP_KEY = "";

const SEARCH_CENTER = {
  latitude: 37.2378873,
  longitude: 126.9616413,
  radiusKm: 6,
  address: "경기도 화성시 봉담읍 삼천병마로 1182"
};

// 화면 확인용 예시 데이터입니다. 실제 좌표와 요금은 주차장 API 데이터로 교체하세요.
const parkingLots = [
  {
    id: "bongdam-public-1",
    name: "봉담 공영주차장 예시 1",
    address: "경기도 화성시 봉담읍 삼천병마로 일대",
    rate: 1200,
    rateUnit: "10분",
    hours: "24시간",
    type: "공영",
    totalSpaces: 82,
    availableSpaces: 14,
    latitude: 37.2397,
    longitude: 126.9592
  },
  {
    id: "bongdam-private-1",
    name: "봉담 민영주차장 예시 1",
    address: "경기도 화성시 봉담읍 상리 일대",
    rate: 1500,
    rateUnit: "10분",
    hours: "00:00–24:00",
    type: "민영",
    totalSpaces: 56,
    availableSpaces: 8,
    latitude: 37.2433,
    longitude: 126.9681
  },
  {
    id: "bongdam-public-2",
    name: "봉담 공영주차장 예시 2",
    address: "경기도 화성시 봉담읍 동화길 일대",
    rate: 0,
    rateUnit: "",
    hours: "평일 09:00–18:00",
    type: "공영",
    totalSpaces: 120,
    availableSpaces: 23,
    latitude: 37.2308,
    longitude: 126.9663
  },
  {
    id: "bongdam-private-2",
    name: "봉담 민영주차장 예시 2",
    address: "경기도 화성시 봉담읍 와우로 일대",
    rate: 600,
    rateUnit: "5분",
    hours: "08:00–21:00",
    type: "민영",
    totalSpaces: 28,
    availableSpaces: 5,
    latitude: 37.2466,
    longitude: 126.9538
  },
  {
    id: "bongdam-private-3",
    name: "봉담 민영주차장 예시 3",
    address: "경기도 화성시 봉담읍 수영리 일대",
    rate: 2000,
    rateUnit: "10분",
    hours: "06:00–23:00",
    type: "민영",
    totalSpaces: 96,
    availableSpaces: 31,
    latitude: 37.2168,
    longitude: 126.9724
  },
  {
    id: "bongdam-public-3",
    name: "봉담 공영주차장 예시 3",
    address: "경기도 화성시 봉담읍 왕림리 일대",
    rate: 0,
    rateUnit: "",
    hours: "평일 09:00–22:00",
    type: "공영",
    totalSpaces: 42,
    availableSpaces: 11,
    latitude: 37.2571,
    longitude: 126.9739
  },
  {
    id: "bongdam-outside-radius",
    name: "검색 반경 밖 주차장 예시",
    address: "경기도 화성시 봉담읍 외곽 일대",
    rate: 1000,
    rateUnit: "10분",
    hours: "24시간",
    type: "민영",
    totalSpaces: 30,
    availableSpaces: 9,
    latitude: 37.298,
    longitude: 126.9616
  }
];

const FAVORITES_KEY = "parking-eodiga-favorites";
const elements = {
  list: document.querySelector("#parking-list"),
  markers: document.querySelector("#map-markers"),
  title: document.querySelector("#panel-title"),
  summary: document.querySelector("#result-summary"),
  empty: document.querySelector("#empty-state"),
  emptyTitle: document.querySelector("#empty-title"),
  emptyDescription: document.querySelector("#empty-description"),
  favoriteCount: document.querySelector("#favorite-count"),
  allCount: document.querySelector("#all-count"),
  searchInput: document.querySelector("#search-input"),
  toast: document.querySelector("#toast"),
  mapCanvas: document.querySelector("#map-canvas"),
  kakaoMap: document.querySelector("#kakao-map"),
  mapCaption: document.querySelector("#map-caption"),
  mapDisclaimer: document.querySelector("#map-disclaimer")
};

let activeView = "nearby";
let activeTypeFilter = "all";
let activePriceFilter = "all";
let searchTerm = "";
let selectedId = null;
let favorites = loadFavorites();
let toastTimer;
let zoomLevel = 1;
let kakaoMap = null;
let kakaoPlaces = null;
let kakaoCenter = null;
let kakaoMarkers = [];
let kakaoInfoWindow = null;

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    const knownIds = new Set(parkingLots.map((lot) => lot.id));
    return Array.isArray(saved)
      ? saved.filter((id) => typeof id === "string" && knownIds.has(id))
      : [];
  } catch (error) {
    console.error("즐겨찾기 정보를 불러오지 못했습니다.", error);
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    return true;
  } catch (error) {
    console.error("즐겨찾기 정보를 저장하지 못했습니다.", error);
    showToast("즐겨찾기를 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.");
    return false;
  }
}

function formatPrice(amount) {
  return new Intl.NumberFormat("ko-KR").format(amount);
}

function isFavorite(id) {
  return favorites.includes(id);
}

function getDistanceKm(lot) {
  const toRadians = (degrees) => degrees * Math.PI / 180;
  const latitudeDifference = toRadians(lot.latitude - SEARCH_CENTER.latitude);
  const longitudeDifference = toRadians(lot.longitude - SEARCH_CENTER.longitude);
  const centerLatitude = toRadians(SEARCH_CENTER.latitude);
  const haversine = Math.sin(latitudeDifference / 2) ** 2
    + Math.cos(centerLatitude) * Math.cos(toRadians(lot.latitude))
    * Math.sin(longitudeDifference / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

function getMapPosition(lot) {
  const longitudeScale = Math.cos(SEARCH_CENTER.latitude * Math.PI / 180);
  const eastKm = (lot.longitude - SEARCH_CENTER.longitude) * 111.32 * longitudeScale;
  const northKm = (lot.latitude - SEARCH_CENTER.latitude) * 111.32;
  const scale = 40 / SEARCH_CENTER.radiusKm;
  return {
    x: Math.max(8, Math.min(92, 50 + eastKm * scale)),
    y: Math.max(12, Math.min(88, 50 - northKm * scale))
  };
}

function getVisibleLots() {
  return parkingLots.filter((lot) => {
    const matchesSearch = !searchTerm
      || `${lot.name} ${lot.address}`.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase());
    const withinRadius = getDistanceKm(lot) <= SEARCH_CENTER.radiusKm;
    const matchesType = activeTypeFilter === "all" || lot.type === activeTypeFilter;
    const matchesPrice = activePriceFilter === "all"
      || (activePriceFilter === "free" ? lot.rate === 0 : lot.rate > 0);
    const matchesView = activeView !== "favorites" || isFavorite(lot.id);
    return withinRadius && matchesSearch && matchesType && matchesPrice && matchesView;
  });
}

function renderCard(lot) {
  const favorite = isFavorite(lot.id);
  const price = lot.rate === 0
    ? '<span class="price-tag is-free">무료</span>'
    : `<span class="price-tag">${formatPrice(lot.rate)}원 <small>/ ${lot.rateUnit}</small></span>`;

  return `
    <article class="parking-card${selectedId === lot.id ? " is-focused" : ""}" data-lot-id="${lot.id}" tabindex="0" aria-label="${lot.name} 상세 정보 보기">
      <div class="card-topline">
        <div class="card-name-wrap">
          <h2 class="parking-name">${lot.name}</h2>
          <p class="parking-address">${lot.address}</p>
        </div>
        <button class="favorite-button${favorite ? " is-favorite" : ""}" type="button" data-favorite-id="${lot.id}" aria-label="${favorite ? "즐겨찾기 해제" : "즐겨찾기 추가"}: ${lot.name}" aria-pressed="${favorite}">
          <svg viewBox="0 0 24 24" fill="${favorite ? "currentColor" : "none"}" aria-hidden="true"><path d="M20.8 8.8c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
      <div class="card-meta">
        ${price}
        <span class="meta-divider" aria-hidden="true"></span>
        <span class="meta-text">${lot.hours}</span>
        <span class="meta-divider" aria-hidden="true"></span>
        <span class="meta-text">${getDistanceKm(lot).toFixed(1)}km</span>
        <span class="type-tag">${lot.type}</span>
      </div>
    </article>`;
}

function renderMarker(lot) {
  const favoritePrice = lot.rate === 0 ? "무료" : `${formatPrice(lot.rate)}원`;
  const selected = selectedId === lot.id;
  const position = getMapPosition(lot);
  return `<button class="map-marker${selected ? " is-selected" : ""}${lot.rate === 0 ? " is-free" : ""}" type="button" data-marker-id="${lot.id}" style="left:${position.x}%;top:${position.y}%" aria-label="${lot.name}, ${favoritePrice}">${favoritePrice}</button>`;
}

function renderDetails(lot) {
  const price = lot.rate === 0
    ? '<strong class="detail-free">무료</strong>'
    : `<strong>${formatPrice(lot.rate)}원</strong><span> / ${lot.rateUnit}</span>`;
  const favorite = isFavorite(lot.id);

  return `
    <div class="detail-view">
      <button class="detail-back" type="button" data-detail-back>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 18-6-6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        주차장 목록
      </button>
      <div class="detail-title-row">
        <div>
          <span class="detail-type">${lot.type} 주차장</span>
          <h2 class="detail-name">${lot.name}</h2>
        </div>
        <button class="favorite-button detail-favorite${favorite ? " is-favorite" : ""}" type="button" data-detail-favorite="${lot.id}" aria-label="${favorite ? "즐겨찾기 해제" : "즐겨찾기 추가"}" aria-pressed="${favorite}">
          <svg viewBox="0 0 24 24" fill="${favorite ? "currentColor" : "none"}" aria-hidden="true"><path d="M20.8 8.8c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
      <p class="detail-address">${lot.address}</p>
      <div class="detail-price-card">
        <span class="detail-section-label">주차 요금</span>
        <div class="detail-price-row"><span>기본 요금</span>${price}</div>
        <div class="detail-price-row"><span>추가 요금</span>${price}</div>
      </div>
      <div class="detail-info-list">
        <div class="detail-info-row"><span class="detail-info-icon">◷</span><span>운영시간</span><strong>${lot.hours}</strong></div>
        <div class="detail-info-row"><span class="detail-info-icon">▦</span><span>주차장 종류</span><strong>${lot.type}</strong></div>
        <div class="detail-info-row"><span class="detail-info-icon">⌖</span><span>장안대학교에서</span><strong>${getDistanceKm(lot).toFixed(1)}km</strong></div>
        <div class="detail-info-row"><span class="detail-info-icon">P</span><span>주차 가능</span><strong>${lot.availableSpaces}대 <small>/ 총 ${lot.totalSpaces}대</small></strong></div>
      </div>
      <p class="detail-note">요금 및 운영시간은 예시 정보입니다. 방문 전 현장 정보를 확인해 주세요.</p>
    </div>`;
}

function render() {
  const visibleLots = getVisibleLots();
  const selectedLot = visibleLots.find((lot) => lot.id === selectedId);
  if (!selectedLot && selectedId) selectedId = null;
  elements.list.innerHTML = selectedLot
    ? renderDetails(selectedLot)
    : visibleLots.map(renderCard).join("");
  elements.markers.innerHTML = visibleLots.map(renderMarker).join("");
  elements.favoriteCount.textContent = favorites.length;
  elements.allCount.textContent = parkingLots.filter((lot) => getDistanceKm(lot) <= SEARCH_CENTER.radiusKm).length;
  elements.title.textContent = selectedLot
    ? selectedLot.name
    : activeView === "favorites" ? "즐겨찾기" : "주변 주차장";

  if (selectedLot) {
    elements.summary.textContent = selectedLot.address;
  } else if (activeView === "favorites") {
    elements.summary.textContent = `저장한 주차장 ${favorites.length}곳을 모아봤어요.`;
    elements.emptyTitle.textContent = "아직 저장한 주차장이 없어요";
    elements.emptyDescription.textContent = "마음에 드는 주차장의 하트를 눌러 저장해 보세요.";
  } else if (searchTerm) {
    elements.summary.textContent = `"${searchTerm}" 검색 결과 ${visibleLots.length}곳`;
    elements.emptyTitle.textContent = "검색 결과가 없어요";
    elements.emptyDescription.textContent = "다른 지역이나 주차장 이름으로 다시 검색해 보세요.";
  } else {
    elements.summary.textContent = `장안대학교에서 반경 ${SEARCH_CENTER.radiusKm}km 내 주차장 ${visibleLots.length}곳`;
    elements.emptyTitle.textContent = "주차장이 없어요";
    elements.emptyDescription.textContent = "검색어나 필터를 바꿔 다시 찾아보세요.";
  }

  elements.list.hidden = visibleLots.length === 0;
  elements.empty.hidden = visibleLots.length !== 0;
  document.querySelectorAll(".nav-link").forEach((button) => {
    const isActive = button.dataset.view === activeView;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-current", isActive ? "page" : "false");
  });
}

function toggleFavorite(id) {
  const wasFavorite = isFavorite(id);
  favorites = wasFavorite ? favorites.filter((favoriteId) => favoriteId !== id) : [...favorites, id];
  if (saveFavorites()) {
    render();
    showToast(wasFavorite ? "즐겨찾기에서 삭제했어요." : "즐겨찾기에 저장했어요.");
  }
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 2200);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function showKakaoPlaces(keyword) {
  if (!kakaoPlaces || !kakaoCenter) return;

  kakaoMarkers.forEach((marker) => marker.setMap(null));
  kakaoMarkers = [];
  kakaoPlaces.keywordSearch(keyword, (places, status) => {
    if (status === kakao.maps.services.Status.ZERO_RESULT) {
      elements.mapCaption.textContent = `"${keyword}" 검색 결과가 없어요`;
      showToast("반경 6km 안에서 검색 결과를 찾지 못했어요.");
      return;
    }
    if (status !== kakao.maps.services.Status.OK) {
      console.error("카카오 장소 검색에 실패했습니다.", status);
      showToast("카카오 장소 검색에 실패했어요. 브라우저 콘솔을 확인해 주세요.");
      return;
    }

    places.forEach((place) => {
      const position = new kakao.maps.LatLng(place.y, place.x);
      const marker = new kakao.maps.Marker({ map: kakaoMap, position });
      kakao.maps.event.addListener(marker, "click", () => {
        const address = place.road_address_name || place.address_name || "주소 정보 없음";
        const content = `<div class="kakao-info-window"><strong>${escapeHtml(place.place_name)}</strong><span>${escapeHtml(address)}</span></div>`;
        kakaoInfoWindow.setContent(content);
        kakaoInfoWindow.open(kakaoMap, marker);
      });
      kakaoMarkers.push(marker);
    });

    elements.mapCaption.textContent = `장안대학교 반경 6km · 검색 결과 ${places.length}곳`;
  }, {
    location: kakaoCenter,
    radius: SEARCH_CENTER.radiusKm * 1000,
    size: 15,
    sort: kakao.maps.services.SortBy.DISTANCE
  });
}

function initializeKakaoMap() {
  if (!KAKAO_MAP_APP_KEY.trim()) return;

  const sdk = document.createElement("script");
  sdk.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(KAKAO_MAP_APP_KEY.trim())}&autoload=false&libraries=services`;
  sdk.async = true;
  sdk.onerror = () => {
    console.error("카카오 지도 SDK를 불러오지 못했습니다. JavaScript 키와 Web 플랫폼 도메인을 확인해 주세요.");
    showToast("카카오 지도 SDK를 불러오지 못했어요. 키와 등록 도메인을 확인해 주세요.");
  };
  sdk.onload = () => {
    if (!window.kakao || !window.kakao.maps) {
      console.error("카카오 지도 SDK가 정상적으로 초기화되지 않았습니다.");
      showToast("카카오 지도 SDK 초기화에 실패했어요. 키 설정을 확인해 주세요.");
      return;
    }

    kakao.maps.load(() => {
      const geocoder = new kakao.maps.services.Geocoder();
      geocoder.addressSearch(SEARCH_CENTER.address, (result, status) => {
        if (status !== kakao.maps.services.Status.OK || result.length === 0) {
          console.error("장안대학교 기준 주소를 찾지 못했습니다.", status);
          showToast("기준 주소를 찾지 못했어요. 카카오 주소 검색 결과를 확인해 주세요.");
          return;
        }

        kakaoCenter = new kakao.maps.LatLng(result[0].y, result[0].x);
        kakaoMap = new kakao.maps.Map(elements.kakaoMap, {
          center: kakaoCenter,
          level: 7
        });
        const radiusCircle = new kakao.maps.Circle({
          map: kakaoMap,
          center: kakaoCenter,
          radius: SEARCH_CENTER.radiusKm * 1000,
          strokeWeight: 2,
          strokeColor: "#237a52",
          strokeOpacity: 0.8,
          strokeStyle: "dash",
          fillColor: "#237a52",
          fillOpacity: 0.08
        });
        kakaoMap.setBounds(radiusCircle.getBounds());
        new kakao.maps.Marker({ map: kakaoMap, position: kakaoCenter });
        kakaoInfoWindow = new kakao.maps.InfoWindow({ zIndex: 3 });
        kakaoPlaces = new kakao.maps.services.Places();
        elements.mapCanvas.classList.add("is-kakao-ready");
        elements.mapCaption.innerHTML = '<span class="map-caption-dot"></span> 장안대학교 · 반경 6km';
        elements.mapDisclaimer.textContent = "주차장 마커를 눌러 장소·주소 확인 · 요금은 제공되지 않음";
        showKakaoPlaces("주차장");
        window.setTimeout(() => kakaoMap.relayout(), 0);
      });
    });
  };
  document.head.appendChild(sdk);
}

function selectParkingLot(id) {
  selectedId = selectedId === id ? null : id;
  render();
}

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  searchTerm = elements.searchInput.value.trim();
  selectedId = null;
  render();
  if (kakaoMap) showKakaoPlaces(searchTerm || "주차장");
});

elements.searchInput.addEventListener("input", () => {
  if (!elements.searchInput.value.trim() && searchTerm) {
    searchTerm = "";
    render();
  }
});

document.querySelector(".top-nav").addEventListener("click", (event) => {
  const button = event.target.closest("[data-view]");
  if (!button) return;
  activeView = button.dataset.view;
  selectedId = null;
  render();
});

document.querySelector(".filter-groups").addEventListener("click", (event) => {
  const typeButton = event.target.closest("[data-type-filter]");
  const priceButton = event.target.closest("[data-price-filter]");
  if (!typeButton && !priceButton) return;
  if (typeButton) activeTypeFilter = typeButton.dataset.typeFilter;
  if (priceButton) activePriceFilter = priceButton.dataset.priceFilter;
  document.querySelectorAll("[data-type-filter], [data-price-filter]").forEach((button) => {
    const isSelected = button === typeButton || button === priceButton;
    if (button.matches("[data-type-filter]") && !typeButton) return;
    if (button.matches("[data-price-filter]") && !priceButton) return;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  render();
});

elements.list.addEventListener("click", (event) => {
  if (event.target.closest("[data-detail-back]")) {
    selectedId = null;
    render();
    return;
  }
  const detailFavorite = event.target.closest("[data-detail-favorite]");
  if (detailFavorite) {
    toggleFavorite(detailFavorite.dataset.detailFavorite);
    return;
  }
  const favoriteButton = event.target.closest("[data-favorite-id]");
  if (favoriteButton) {
    event.stopPropagation();
    toggleFavorite(favoriteButton.dataset.favoriteId);
    return;
  }
  const card = event.target.closest("[data-lot-id]");
  if (card) selectParkingLot(card.dataset.lotId);
});

elements.list.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest("[data-lot-id]");
  if (!card || event.target.closest("button")) return;
  event.preventDefault();
  selectParkingLot(card.dataset.lotId);
});

elements.markers.addEventListener("click", (event) => {
  const marker = event.target.closest("[data-marker-id]");
  if (marker) selectParkingLot(marker.dataset.markerId);
});

document.querySelector("#reset-button").addEventListener("click", () => {
  activeView = "nearby";
  activeTypeFilter = "all";
  activePriceFilter = "all";
  searchTerm = "";
  elements.searchInput.value = "";
  document.querySelectorAll("[data-type-filter], [data-price-filter]").forEach((chip) => {
    const isSelected = chip.dataset.typeFilter === "all" || chip.dataset.priceFilter === "all";
    chip.classList.toggle("is-selected", isSelected);
    chip.setAttribute("aria-pressed", String(isSelected));
  });
  render();
});

document.querySelector("#location-button").addEventListener("click", () => {
  selectedId = null;
  render();
  if (kakaoMap && kakaoCenter) {
    kakaoMap.setCenter(kakaoCenter);
    showKakaoPlaces("주차장");
  }
  showToast("장안대학교를 중심으로 반경 6km를 표시하고 있어요.");
});

document.querySelector(".map-zoom").addEventListener("click", (event) => {
  const button = event.target.closest("[data-zoom]");
  if (!button) return;
  if (kakaoMap) {
    const levelChange = button.dataset.zoom === "in" ? -1 : 1;
    kakaoMap.setLevel(Math.max(1, Math.min(14, kakaoMap.getLevel() + levelChange)));
    return;
  }
  zoomLevel = Math.min(1.3, Math.max(0.9, zoomLevel + (button.dataset.zoom === "in" ? 0.1 : -0.1)));
  document.querySelector(".map-art").style.transform = `scale(${zoomLevel})`;
  elements.markers.style.transform = `scale(${zoomLevel})`;
  elements.markers.style.transformOrigin = "center";
});

render();
initializeKakaoMap();
