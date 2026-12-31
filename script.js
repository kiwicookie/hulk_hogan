const bestScoreKey = 'hulk_page_best_score';
const fortuneButton = document.querySelector('#fortuneButton');
const fortuneResult = document.querySelector('#fortuneResult');
const fortuneLucky = document.querySelector('#fortuneLucky');
const lunchButton = document.querySelector('#lunchButton');
const lunchResult = document.querySelector('#lunchResult');
const lunchNote = document.querySelector('#lunchNote');
const petBoy = document.querySelector('#petBoy');
const petBubble = document.querySelector('#petBubble');
const easterScreen = document.querySelector('#easterScreen');
const moonDate = document.querySelector('#moonDate');
const moonVisual = document.querySelector('#moonVisual');
const moonPhaseName = document.querySelector('#moonPhaseName');
const moonSummary = document.querySelector('#moonSummary');
const moonIllumination = document.querySelector('#moonIllumination');
const moonRiseTime = document.querySelector('#moonRiseTime');
const moonDirection = document.querySelector('#moonDirection');
const albumTrack = document.querySelector('.album-track');
const stagePhotoTrack = document.querySelector('.stage-photo-track');
const albumModal = document.querySelector('#albumModal');
const albumFullImage = document.querySelector('#albumFullImage');
const albumClose = document.querySelector('#albumClose');
const albumPrev = document.querySelector('#albumPrev');
const albumNext = document.querySelector('#albumNext');
const albumCounter = document.querySelector('#albumCounter');
const welldoneDday = document.querySelector('#welldoneDday');
const adminToggle = document.querySelector('#adminToggle');
const adminLoginModal = document.querySelector('#adminLoginModal');
const adminLoginClose = document.querySelector('#adminLoginClose');
const adminLoginForm = document.querySelector('#adminLoginForm');
const adminPassword = document.querySelector('#adminPassword');
const adminError = document.querySelector('#adminError');
const adminPanelModal = document.querySelector('#adminPanelModal');
const adminPanelClose = document.querySelector('#adminPanelClose');
const adminTotalVisitors = document.querySelector('#adminTotalVisitors');
const adminTotalVisits = document.querySelector('#adminTotalVisits');
const adminBestScore = document.querySelector('#adminBestScore');
const adminBgmStatus = document.querySelector('#adminBgmStatus');
const adminVisitStatus = document.querySelector('#adminVisitStatus');
const adminVisitList = document.querySelector('#adminVisitList');
const adminPasswordValue = '19940618';
const visitorIdKey = 'hulk_page_visitor_id';
const visitorAnalyticsConfig = {
  supabaseUrl: 'https://sdxubxgrucablahubyue.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkeHVieGdydWNhYmxhaHVieXVlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ1NzEyMDUsImV4cCI6MjEwMDE0NzIwNX0.hHPnYh_BrGEHrkf9rVwiVbgVKbFjgS_ErWyeq2BadY8',
  tableName: 'visitor_logs',
  functionsBaseUrl: 'https://sdxubxgrucablahubyue.supabase.co/functions/v1',
  trackFunctionName: 'visitor-track',
  adminStatsFunctionName: 'visitor-admin-stats'
};
const fortunes = [
  '민지는 오늘 생각보다 더 많은 응원을 받는 날이야.',
  '민지는 오늘 작은 선택 하나로 기분 좋은 흐름을 만들 수 있어.',
  '민지는 오늘 맛있는 걸 먹으면 행운이 두 배로 커질 거야.',
  '민지는 오늘 웃는 순간마다 좋은 일이 가까워지는 운세야.',
  '민지는 오늘 무리하지 않을수록 더 예쁘게 빛나는 날이야.',
  '민지는 오늘 기다리던 소식이나 다정한 말에 마음이 풀릴 수 있어.',
  '민지는 오늘 하고 싶은 일을 하나만 해도 충분히 잘 보낸 하루가 될 거야.',
  '민지는 오늘 주변 사람에게 따뜻한 인상을 남기는 운세야.',
  '민지는 오늘 오래 미뤄둔 작은 일 하나가 술술 풀리는 날이야.',
  '민지는 오늘 사진 한 장, 노래 한 곡에서 뜻밖의 위로를 받을 수 있어.',
  '민지는 오늘 천천히 걸을수록 좋은 생각이 떠오르는 운세야.',
  '민지는 오늘 고마운 사람에게 짧은 인사를 건네면 행운이 돌아와.',
  '민지는 오늘 새로운 취향 하나를 발견하기 좋은 날이야.',
  '민지는 오늘 달빛처럼 은은하게, 하지만 확실하게 빛나는 날이야.',
  '민지는 오늘 걱정하던 일이 생각보다 가볍게 지나가는 운세야.',
  '민지는 오늘 스스로에게 작은 선물을 주면 하루가 완성되는 날이야.'
];
const luckyColors = ['딸기 우유 핑크', '민트 크림', '레몬 버터', '라벤더', '하늘 소다', '복숭아 코랄', '말차 그린', '바닐라 크림'];
const luckyItems = ['따뜻한 차 한 잔', '좋아하는 노래', '작은 메모지', '달 모양 액세서리', '달콤한 간식', '포근한 담요', '반짝이는 립밤', '손글씨 카드'];
const lunchMenus = [
  { name: '스파이시 이탈리안', note: '민지의 점심에 매콤한 기분 전환이 필요한 날이야.' },
  { name: '짜장면', note: '민지에게 달콤짭짤한 행복이 착 붙는 메뉴야.' },
  { name: '돈까스', note: '바삭한 한 입으로 민지의 오후 에너지를 채워줄 거야.' },
  { name: '딸기 팬케이크', note: '민지의 하루를 폭신하고 달콤하게 만들어줄 점심이야.' },
  { name: '크림 파스타', note: '부드럽고 고소한 맛이 민지 마음까지 말랑하게 해줄 거야.' },
  { name: '허니버터 치킨', note: '달콤짭짤해서 민지가 웃으면서 먹기 좋은 메뉴야.' },
  { name: '망고 샐러드와 샌드위치', note: '상큼하고 든든해서 민지의 오후가 가벼워질 거야.' },
  { name: '초코 와플 브런치', note: '오늘 민지에게는 점심도 디저트처럼 달콤해도 괜찮아.' },
  { name: '카라멜 프렌치토스트', note: '민지의 점심시간을 포근한 카페처럼 바꿔줄 메뉴야.' },
  { name: '떡볶이와 튀김', note: '매콤달콤한 조합이 민지의 기분을 확 살려줄 거야.' },
  { name: '연어 덮밥', note: '든든하고 산뜻해서 민지에게 잘 어울리는 점심이야.' },
  { name: '고구마 피자', note: '달콤한 고구마와 치즈가 민지의 행복 버튼을 눌러줄 거야.' },
  { name: '마라탕', note: '민지에게 얼얼하고 따뜻한 기운이 필요한 날 잘 어울려.' },
  { name: '김치볶음밥', note: '익숙하고 든든한 맛으로 민지의 오후를 힘 있게 채워줄 거야.' },
  { name: '오므라이스', note: '노란 계란 이불처럼 민지의 점심을 포근하게 덮어줄 메뉴야.' },
  { name: '치즈 라볶이', note: '매콤한 떡볶이에 치즈가 녹아서 민지 기분까지 부드러워질 거야.' },
  { name: '소금빵 샌드위치', note: '짭짤하고 고소해서 민지의 점심 산책 같은 맛이야.' },
  { name: '바질 토마토 파스타', note: '향긋하고 산뜻해서 민지에게 기분 좋은 리셋이 되어줄 거야.' },
  { name: '불고기 덮밥', note: '달달한 불고기가 민지의 배도 마음도 든든하게 채워줄 거야.' },
  { name: '새우 크림 리조또', note: '몽글몽글한 크림 맛이 민지의 점심을 다정하게 만들어줄 거야.' },
  { name: '닭갈비 볶음밥', note: '매콤하고 고소해서 민지의 오후 집중력을 깨워줄 메뉴야.' },
  { name: '딸기 생크림 샌드', note: '달콤한 딸기와 크림이 민지에게 작은 생일 기분을 줄 거야.' },
  { name: '말차 티라미수와 샐러드', note: '달콤쌉싸름한 조합이 민지의 점심을 특별하게 만들어줄 거야.' },
  { name: '치킨마요 덮밥', note: '달콤짭짤하고 든든해서 민지가 편하게 고르기 좋은 메뉴야.' },
  { name: '쌀국수', note: '따뜻한 국물이 민지의 속을 편안하게 안아줄 점심이야.' },
  { name: '브리오슈 프렌치토스트', note: '폭신하고 달콤해서 민지의 하루에 부드러운 쉼표가 될 거야.' }
];

function dailyPick(list, salt, date) {
  const seedText = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}-${salt}`;
  let hash = 0;
  for (let i = 0; i < seedText.length; i += 1) {
    hash = ((hash * 31) + seedText.charCodeAt(i)) >>> 0;
  }
  return list[hash % list.length];
}

function showFortune() {
  const today = new Date();
  const isBirthday = today.getMonth() === 5 && today.getDate() === 18;
  fortuneResult.textContent = isBirthday
    ? '오늘은 민지씨 생일! 일 년 중 가장 반짝이는 운세가 민지씨 편이야. 🎂'
    : dailyPick(fortunes, 'fortune', today);
  if (fortuneLucky) {
    const luckyNumber = dailyPick([3, 6, 7, 8, 11, 18, 21, 27], 'number', today);
    fortuneLucky.innerHTML = '';
    [
      ['행운의 색', dailyPick(luckyColors, 'color', today)],
      ['행운의 아이템', dailyPick(luckyItems, 'item', today)],
      ['행운의 숫자', String(luckyNumber)]
    ].forEach(([label, value]) => {
      const chip = document.createElement('span');
      chip.className = 'fortune-chip';
      chip.textContent = `${label} `;
      const strong = document.createElement('strong');
      strong.textContent = value;
      chip.appendChild(strong);
      fortuneLucky.appendChild(chip);
    });
    fortuneLucky.hidden = false;
  }
}

function showLunchMenu() {
  const randomIndex = Math.floor(Math.random() * lunchMenus.length);
  const menu = lunchMenus[randomIndex];
  lunchResult.textContent = menu.name;
  lunchNote.textContent = menu.note;
}

function normalizeDegrees(degrees) {
  return ((degrees % 360) + 360) % 360;
}

function toJulianDate(date) {
  return date.getTime() / 86400000 + 2440587.5;
}

function directionFromAzimuth(azimuth) {
  if (azimuth < 67.5) return '북동쪽';
  if (azimuth < 112.5) return '동쪽';
  if (azimuth < 157.5) return '남동쪽';
  return '남쪽에 가까운 동남쪽';
}

function phaseName(age) {
  if (age < 1.85 || age >= 27.68) return '삭에 가까운 달';
  if (age < 5.54) return '초승달';
  if (age < 9.23) return '상현달';
  if (age < 12.92) return '차오르는 보름달';
  if (age < 16.61) return '보름달';
  if (age < 20.30) return '기우는 보름달';
  if (age < 23.99) return '하현달';
  return '그믐달';
}

function formatMoonTime(hour) {
  const normalized = ((hour % 24) + 24) % 24;
  const wholeHour = Math.floor(normalized);
  const minutes = Math.round((normalized - wholeHour) * 60);
  const displayHour = (wholeHour + Math.floor(minutes / 60)) % 24;
  const displayMinutes = minutes % 60;
  const dayLabel = hour >= 24 ? '내일 ' : '';
  return `${dayLabel}${String(displayHour).padStart(2, '0')}:${String(displayMinutes).padStart(2, '0')}`;
}

function renderWelldoneDday() {
  if (!welldoneDday) return;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let targetDate = new Date(now.getFullYear(), 5, 18); // 생일 6월 18일
  if (today > targetDate) targetDate = new Date(now.getFullYear() + 1, 5, 18);
  const daysLeft = Math.round((targetDate - today) / 86400000);
  welldoneDday.textContent = daysLeft === 0 ? 'D-Day' : `D-${daysLeft}`;
}

function renderMoonTracker() {
  const now = new Date();
  const synodicMonth = 29.530588853;
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14);
  const daysSinceNewMoon = (now.getTime() - knownNewMoon) / 86400000;
  const age = ((daysSinceNewMoon % synodicMonth) + synodicMonth) % synodicMonth;
  const phaseRatio = age / synodicMonth;
  const illumination = (1 - Math.cos(2 * Math.PI * phaseRatio)) / 2;

  const julianDays = toJulianDate(now) - 2451545;
  const sunLongitude = normalizeDegrees(280.46 + 0.9856474 * julianDays);
  const moonLongitude = normalizeDegrees(sunLongitude + phaseRatio * 360);
  const moonLatitude = 5.14 * Math.sin((julianDays * 13.176 + 93.3) * Math.PI / 180);
  const obliquity = 23.439 * Math.PI / 180;
  const lambda = moonLongitude * Math.PI / 180;
  const beta = moonLatitude * Math.PI / 180;
  const declination = Math.asin(Math.sin(beta) * Math.cos(obliquity) + Math.cos(beta) * Math.sin(obliquity) * Math.sin(lambda));
  const koreaLatitude = 37.5665 * Math.PI / 180;
  const azimuthInput = Math.max(-1, Math.min(1, Math.sin(declination) / Math.cos(koreaLatitude)));
  const riseAzimuth = Math.acos(azimuthInput) * 180 / Math.PI;
  const moonriseHour = 6.1 + age * 24.84 / synodicMonth;

  const isWaxing = age < synodicMonth / 2;
  const litPercent = Math.round(illumination * 100);
  const shadowPosition = isWaxing ? 100 - litPercent : litPercent;
  const lightSide = isWaxing ? 'right' : 'left';
  const moonGradient = lightSide === 'right'
    ? `linear-gradient(90deg, #2c2430 ${shadowPosition}%, #ffe9a6 ${shadowPosition}%)`
    : `linear-gradient(90deg, #ffe9a6 ${shadowPosition}%, #2c2430 ${shadowPosition}%)`;

  moonDate.textContent = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'full' }).format(now);
  moonVisual.style.background = `radial-gradient(circle at 34% 30%, rgba(255,255,255,0.34), transparent 12%), ${moonGradient}`;
  moonPhaseName.textContent = phaseName(age);
  moonSummary.textContent = `오늘 달은 약 ${age.toFixed(1)}일 된 달이야. ${directionFromAzimuth(riseAzimuth)}에서 떠올라 밤하늘을 천천히 지나갈 거야.`;
  moonIllumination.textContent = `${litPercent}%`;
  moonRiseTime.textContent = formatMoonTime(moonriseHour);
  moonDirection.textContent = `${directionFromAzimuth(riseAzimuth)} (${Math.round(riseAzimuth)}°)`;
}

let albumPhotos = [];
let albumIndex = 0;

function openAlbumPhoto(index) {
  if (!albumPhotos.length) return;
  albumIndex = ((index % albumPhotos.length) + albumPhotos.length) % albumPhotos.length;
  albumFullImage.src = albumPhotos[albumIndex].dataset.full;
  albumFullImage.alt = `애니화 앨범 원본 이미지 ${albumIndex + 1}번째`;
  if (albumCounter) albumCounter.textContent = `${albumIndex + 1} / ${albumPhotos.length}`;
  albumModal.hidden = false;
}

function stepAlbumPhoto(delta) {
  if (albumModal.hidden) return;
  openAlbumPhoto(albumIndex + delta);
}

function setupAlbum() {
  albumPhotos = Array.from(albumTrack.querySelectorAll('.album-photo'));
  albumPhotos.forEach((photo) => {
    const clone = photo.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    albumTrack.appendChild(clone);
  });

  albumTrack.addEventListener('click', (event) => {
    const photo = event.target.closest('.album-photo');
    if (!photo) return;
    const index = albumPhotos.findIndex((original) => original.dataset.full === photo.dataset.full);
    openAlbumPhoto(index >= 0 ? index : 0);
  });
}

function setupStageBackdrop() {
  const photos = Array.from(stagePhotoTrack.querySelectorAll('img'));
  photos.forEach((photo) => {
    const clone = photo.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    stagePhotoTrack.appendChild(clone);
  });
}

function closeAlbumModal() {
  albumModal.hidden = true;
  albumFullImage.removeAttribute('src');
}

function isVisitorAnalyticsConfigured() {
  return Boolean(
    visitorAnalyticsConfig.functionsBaseUrl
      || (visitorAnalyticsConfig.supabaseUrl && visitorAnalyticsConfig.supabaseAnonKey)
  );
}

function isVisitorFunctionMode() {
  return Boolean(visitorAnalyticsConfig.functionsBaseUrl);
}

function supabaseEndpoint(query = '') {
  const baseUrl = visitorAnalyticsConfig.supabaseUrl.replace(/\/$/, '');
  return `${baseUrl}/rest/v1/${visitorAnalyticsConfig.tableName}${query}`;
}

function visitorFunctionEndpoint(functionName) {
  const baseUrl = visitorAnalyticsConfig.functionsBaseUrl.replace(/\/$/, '');
  return `${baseUrl}/${functionName}`;
}

function visitorFunctionHeaders(extraHeaders = {}) {
  const headers = { ...extraHeaders };
  if (visitorAnalyticsConfig.supabaseAnonKey) {
    headers.apikey = visitorAnalyticsConfig.supabaseAnonKey;
    headers.Authorization = `Bearer ${visitorAnalyticsConfig.supabaseAnonKey}`;
  }
  return headers;
}

function supabaseHeaders(extraHeaders = {}) {
  return {
    apikey: visitorAnalyticsConfig.supabaseAnonKey,
    Authorization: `Bearer ${visitorAnalyticsConfig.supabaseAnonKey}`,
    ...extraHeaders
  };
}

function getVisitorId() {
  let visitorId = localStorage.getItem(visitorIdKey);
  if (!visitorId) {
    visitorId = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    localStorage.setItem(visitorIdKey, visitorId);
  }
  return visitorId;
}

async function fetchApproxLocation() {
  try {
    const response = await fetch('https://ipapi.co/json/');
    if (!response.ok) return {};
    const data = await response.json();
    return {
      ip: data.ip || '',
      country: data.country_name || data.country || '',
      region: data.region || '',
      city: data.city || '',
      latitude: data.latitude || null,
      longitude: data.longitude || null
    };
  } catch {
    return {};
  }
}

async function recordVisit() {
  if (!isVisitorAnalyticsConfigured()) return;
  const location = await fetchApproxLocation();
  const now = new Date();
  const payload = {
    visitor_id: getVisitorId(),
    visited_at: now.toISOString(),
    local_time: new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium', timeStyle: 'medium' }).format(now),
    page_path: window.location.pathname,
    page_hash: window.location.hash,
    referrer: document.referrer,
    user_agent: navigator.userAgent,
    language: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    ...location
  };

  try {
    if (isVisitorFunctionMode()) {
      await fetch(visitorFunctionEndpoint(visitorAnalyticsConfig.trackFunctionName), {
        method: 'POST',
        headers: visitorFunctionHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(payload)
      });
    } else {
      await fetch(supabaseEndpoint(), {
        method: 'POST',
        headers: supabaseHeaders({
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        }),
        body: JSON.stringify(payload)
      });
    }
  } catch {
    // 방문 기록 실패는 페이지 경험을 막지 않는다.
  }
}

function formatVisitLocation(visit) {
  return [visit.country, visit.region, visit.city].filter(Boolean).join(' / ') || '위치 정보 없음';
}

function renderVisitRows(visits) {
  adminVisitList.innerHTML = '';
  if (!visits.length) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'admin-note';
    emptyMessage.textContent = '아직 기록된 방문이 없어.';
    adminVisitList.appendChild(emptyMessage);
    return;
  }
  visits.forEach((visit) => {
    const row = document.createElement('div');
    row.className = 'admin-visit-row';
    [
      ['방문 시간', visit.local_time || new Date(visit.visited_at).toLocaleString('ko-KR')],
      ['위치', formatVisitLocation(visit)],
      ['페이지', visit.page_path || '/']
    ].forEach(([label, value]) => {
      const cell = document.createElement('span');
      const strong = document.createElement('strong');
      cell.textContent = label;
      strong.textContent = value;
      cell.appendChild(strong);
      row.appendChild(cell);
    });
    adminVisitList.appendChild(row);
  });
}

async function loadVisitStats() {
  adminTotalVisitors.textContent = '-';
  adminTotalVisits.textContent = '-';
  adminVisitStatus.textContent = '방문 기록을 불러오는 중이야.';
  adminVisitList.innerHTML = '';

  if (!isVisitorAnalyticsConfigured()) {
    adminVisitStatus.textContent = 'Supabase Functions URL을 script.js에 넣으면 GitHub Pages에서도 방문 기록이 저장돼.';
    const setupMessage = document.createElement('p');
    setupMessage.className = 'admin-note';
    setupMessage.textContent = '설정 위치: visitorAnalyticsConfig';
    adminVisitList.appendChild(setupMessage);
    return;
  }

  if (isVisitorFunctionMode()) {
    try {
      const response = await fetch(visitorFunctionEndpoint(visitorAnalyticsConfig.adminStatsFunctionName), {
        method: 'POST',
        headers: visitorFunctionHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          password: adminSessionPassword
        })
      });
      if (response.status === 401 || response.status === 403) {
        adminVisitStatus.textContent = '관리자 비밀번호가 맞지 않아.';
        return;
      }
      if (!response.ok) throw new Error('방문 기록 조회 실패');
      const data = await response.json();
      adminTotalVisitors.textContent = data.uniqueVisitors;
      adminTotalVisits.textContent = data.totalVisits;
      adminVisitStatus.textContent = `최근 ${data.visits.length}건의 역대 방문 기록이야.`;
      renderVisitRows(data.visits);
    } catch {
      adminVisitStatus.textContent = '방문 기록을 불러오지 못했어. Supabase Function 설정을 확인해줘.';
    }
    return;
  }

  const query = '?select=visitor_id,visited_at,local_time,page_path,country,region,city&order=visited_at.desc&limit=1000';

  try {
    const response = await fetch(supabaseEndpoint(query), {
      headers: supabaseHeaders()
    });
    if (!response.ok) throw new Error('방문 기록 조회 실패');
    const visits = await response.json();
    const uniqueVisitors = new Set(visits.map((visit) => visit.visitor_id).filter(Boolean));
    adminTotalVisitors.textContent = uniqueVisitors.size;
    adminTotalVisits.textContent = visits.length;
    adminVisitStatus.textContent = `최근 ${Math.min(visits.length, 50)}건의 역대 방문 기록이야.`;
    renderVisitRows(visits.slice(0, 50));
  } catch {
    adminVisitStatus.textContent = '방문 기록을 불러오지 못했어. Supabase 설정과 테이블 권한을 확인해줘.';
  }
}

function openAdminLogin() {
  adminError.textContent = '';
  adminPassword.value = '';
  adminLoginModal.hidden = false;
  requestAnimationFrame(() => adminPassword.focus());
}

function closeAdminLogin() {
  adminLoginModal.hidden = true;
  adminError.textContent = '';
  adminPassword.value = '';
}

function updateAdminPanel() {
  adminBestScore.textContent = bestScore;
  adminBgmStatus.textContent = bgmAudio.paused || bgmAudio.muted ? '꺼짐' : '켜짐';
  loadVisitStats();
}

function openAdminPanel() {
  closeAdminLogin();
  updateAdminPanel();
  adminPanelModal.hidden = false;
}

function closeAdminPanel() {
  adminPanelModal.hidden = true;
}

function closeAdminModals() {
  closeAdminLogin();
  closeAdminPanel();
  adminSessionPassword = '';
}

function handleAdminLogin(event) {
  event.preventDefault();
  if (adminPassword.value === adminPasswordValue) {
    adminSessionPassword = adminPassword.value;
    openAdminPanel();
    return;
  }
  adminError.textContent = '비밀번호가 틀렸어. 다시 확인해줘.';
  adminPassword.classList.remove('shake');
  void adminPassword.offsetWidth;
  adminPassword.classList.add('shake');
  adminPassword.select();
}

function spawnMusicNote() {
  if (!moonlightActive) return;
  const note = document.createElement('span');
  note.className = 'music-note';
  note.textContent = ['♪', '♫', '♬', '♩'][Math.floor(Math.random() * 4)];
  note.style.left = `${16 + Math.random() * 68}vw`;
  note.style.setProperty('--note-drift', `${Math.random() * 180 - 90}px`);
  musicNotes.appendChild(note);
  setTimeout(() => note.remove(), 7600);
}

function startMoonlightMode() {
  if (moonlightActive) {
    clearTimeout(moonlightTimerId);
    moonlightTimerId = setTimeout(stopMoonlightMode, 269000);
    return;
  }

  moonlightActive = true;
  savedBgmState = {
    src: bgmAudio.getAttribute('src') || normalBgmSrc,
    paused: bgmAudio.paused,
    muted: bgmAudio.muted,
    volume: bgmAudio.volume
  };
  document.body.classList.add('moonlight-mode');
  petSay('민지씨를 위한 달빛 공연 시작!');
  bgmAudio.src = moonlightBgmSrc;
  bgmAudio.muted = false;
  bgmAudio.volume = Math.min(0.24, Math.max(0.14, Number(bgmVolume.value) / 100 || defaultBgmVolume));
  bgmAudio.play().then(updateBgmButton).catch(() => {
    bgmStarted = false;
    updateBgmButton();
  });
  spawnMusicNote();
  moonlightNotesId = setInterval(spawnMusicNote, 1250);
  moonlightTimerId = setTimeout(stopMoonlightMode, 269000);
}

function stopMoonlightMode() {
  moonlightActive = false;
  document.body.classList.remove('moonlight-mode');
  clearTimeout(moonlightTimerId);
  clearInterval(moonlightNotesId);
  moonlightTimerId = null;
  moonlightNotesId = null;
  musicNotes.innerHTML = '';

  if (savedBgmState) {
    bgmAudio.src = savedBgmState.src || normalBgmSrc;
    bgmAudio.muted = savedBgmState.muted;
    bgmAudio.volume = savedBgmState.volume;
    bgmStarted = !savedBgmState.paused;
    if (savedBgmState.paused) {
      bgmAudio.pause();
    } else {
      bgmAudio.play().catch(() => {});
    }
  }
  savedBgmState = null;
  updateBgmButton();
}

function countMoonClick() {
  const now = Date.now();
  moonClickTimes = moonClickTimes.filter((time) => now - time <= 10000);
  moonClickTimes.push(now);
  if (moonClickTimes.length >= 20) {
    moonClickTimes = [];
    startMoonlightMode();
  }
}

const canvas = document.querySelector('#heartGame');
const ctx = canvas.getContext('2d');
const scoreEl = document.querySelector('#score');
const timeEl = document.querySelector('#timeLeft');
const bestEl = document.querySelector('#bestScore');
const startBtn = document.querySelector('#startGame');
const resetBtn = document.querySelector('#resetGame');
const swordCanvas = document.querySelector('#swordGame');
const swordCtx = swordCanvas.getContext('2d');
const swordScoreEl = document.querySelector('#swordScore');
const swordHpEl = document.querySelector('#swordHp');
const swordBestEl = document.querySelector('#swordBestScore');
let swordBestScore = Number(localStorage.getItem('hulk_page_sword_best_score') || 0);
if (swordBestEl) swordBestEl.textContent = swordBestScore;
const startSwordBtn = document.querySelector('#startSwordGame');
const resetSwordBtn = document.querySelector('#resetSwordGame');
const memoryCanvas = document.querySelector('#memoryGame');
const memoryCtx = memoryCanvas.getContext('2d');
const memoryLevelEl = document.querySelector('#memoryLevel');
const memoryStreakEl = document.querySelector('#memoryStreak');
const memoryBestEl = document.querySelector('#memoryBestLevel');
let memoryBestLevel = Number(localStorage.getItem('hulk_page_memory_best_level') || 0);
if (memoryBestEl) memoryBestEl.textContent = memoryBestLevel;
const startMemoryBtn = document.querySelector('#startMemoryGame');
const resetMemoryBtn = document.querySelector('#resetMemoryGame');
const rewardPop = document.querySelector('#rewardPop');
const rewardImage = document.querySelector('#rewardImage');
const rewardImages = ['assets/minji/na/1.jpg', 'assets/minji/na/2.jpg'];
const bgmAudio = document.querySelector('#bgmAudio');
const bgmToggle = document.querySelector('#bgmToggle');
const bgmVolume = document.querySelector('#bgmVolume');
const defaultBgmVolume = 0.45;
const bgmVolumeKey = 'hulk_page_bgm_volume';
const bgmMutedKey = 'hulk_page_bgm_muted';
let bgmMutedPreference = localStorage.getItem(bgmMutedKey) === 'true';
const savedBgmVolume = localStorage.getItem(bgmVolumeKey);
if (savedBgmVolume !== null && Number.isFinite(Number(savedBgmVolume))) {
  bgmVolume.value = String(Math.min(100, Math.max(0, Math.round(Number(savedBgmVolume)))));
}
const normalBgmSrc = 'assets/bgm/don%27t%20hate%20me.mp3';
const moonlightBgmSrc = 'assets/bgm/radi.mp3';
const musicNotes = document.querySelector('#musicNotes');

let basket = { x: canvas.width / 2 - 42, y: canvas.height - 54, w: 84, h: 26, speed: 8 };
let hearts = [];
let keys = new Set();
let score = 0;
let bestScore = Number(localStorage.getItem(bestScoreKey) || 0);
let timeLeft = 30;
let playing = false;
let lastSpawn = 0;
let lastTick = 0;
let animationId = null;
let timerId = null;
let audioCtx = null;
let rewardShown = false;
let heartCombo = 0;
let rewardTimerId = null;
let bgmStarted = false;
let petX = Math.min(90, window.innerWidth - 120);
let petY = Math.max(90, window.innerHeight - 180);
let petVx = 1.25;
let petVy = 0;
let petMode = '';
let petLastFrame = 0;
let petNextDecisionAt = 0;
let petClimbUntil = 0;
let petClimbStepAt = 0;
let petNextTalkAt = Date.now() + 11000;
let petDrag = null;
let petTalkTimerId = null;
let petEasterTimerId = null;
let petClickTimes = [];
let moonClickTimes = [];
let moonlightActive = false;
let moonlightTimerId = null;
let moonlightNotesId = null;
let savedBgmState = null;
let adminSessionPassword = '';
const petPhrases = [
  '민지씨 오늘도 귀여워!',
  '하트 모으러 가자!',
  '점심은 맛있는 걸로!',
  '나 잡아봐라~',
  '민지씨 웃으면 최고야!',
  '생일 축하 작전 중!',
  '선물은 어디 있을까?'
];

bestEl.textContent = bestScore;
bgmAudio.volume = Number(bgmVolume.value) / 100;
bgmAudio.muted = bgmMutedPreference;
updateBgmButton();

function movePet(x, y) {
  const maxX = window.innerWidth - petBoy.offsetWidth - 8;
  const maxY = window.innerHeight - petBoy.offsetHeight - 8;
  petX = Math.max(8, Math.min(maxX, x));
  petY = Math.max(72, Math.min(maxY, y));
  petBoy.style.transform = `translate(${petX}px, ${petY}px)`;
}

function petFloorY() {
  return window.innerHeight - petBoy.offsetHeight - 8;
}

function setPetMode(mode) {
  if (petMode === mode) return;
  petMode = mode;
  petBoy.classList.toggle('walking', mode === 'walk');
  petBoy.classList.toggle('climbing', mode === 'climb');
  petBoy.classList.toggle('flying', mode === 'fly');
}

function petSay(message) {
  petBubble.textContent = message;
  petBubble.classList.add('show');
  clearTimeout(petTalkTimerId);
  petTalkTimerId = setTimeout(() => petBubble.classList.remove('show'), 2200);
}

function choosePetAction(now) {
  if (now < petNextDecisionAt) return;
  petNextDecisionAt = now + 1400 + Math.random() * 2100;

  if (Math.random() < 0.54) petVx = (Math.random() > 0.5 ? 1 : -1) * (1.2 + Math.random() * 1.9);
  if (petMode === 'walk' && Math.random() < 0.28) {
    setPetMode('fly');
    petVy = -8.8 - Math.random() * 3.8;
  }
  if (petMode === 'walk' && Math.random() < 0.34) {
    setPetMode('climb');
    petClimbUntil = now + 5200 + Math.random() * 3800;
    petClimbStepAt = 0;
    petVy = 0;
    petVx = petX < window.innerWidth / 2 ? 0.18 : -0.18;
  }
}

function maybePetTalk(now) {
  if (now < petNextTalkAt || petDrag) return;
  petNextTalkAt = now + 13000 + Math.random() * 13000;
  if (Math.random() < 0.55) petSay(petPhrases[Math.floor(Math.random() * petPhrases.length)]);
}

function updatePet(now) {
  if (!petLastFrame) petLastFrame = now;
  const delta = Math.min(2.2, (now - petLastFrame) / 16.67);
  petLastFrame = now;

  if (moonlightActive) {
    petVx = 0;
    petVy = 0;
    petBoy.classList.remove('walking', 'climbing', 'flying');
    petX += ((window.innerWidth / 2 - petBoy.offsetWidth / 2) - petX) * 0.06;
    petY += ((petFloorY() - 22) - petY) * 0.06;
    petBoy.classList.remove('facing-left');
    movePet(petX, petY);
    requestAnimationFrame(updatePet);
    return;
  }

  if (!petDrag) {
    choosePetAction(now);
    const floorY = petFloorY();
    const maxX = window.innerWidth - petBoy.offsetWidth - 8;

    if (petMode === 'climb') {
      if (now >= petClimbStepAt) {
        petClimbStepAt = now + 360 + Math.random() * 260;
        petX += (petVx * 34) + (Math.random() * 10 - 5);
        petY -= 10 + Math.random() * 12;
      }
      petY += 0.08 * delta;
      if (petY < 82 || now > petClimbUntil) {
        setPetMode('fly');
        petVy = -1.8;
        petVx = petVx < 0 ? -1.6 : 1.6;
      }
    } else {
      petVy += 0.48 * delta;
      petX += petVx * delta;
      petY += petVy * delta;
      if (petMode !== 'fly') setPetMode('walk');
    }

    if (petX <= 8 || petX >= maxX) {
      petVx *= -1;
      petX = Math.max(8, Math.min(maxX, petX));
      if (petMode === 'walk' && Math.random() < 0.42) {
        setPetMode('climb');
        petClimbUntil = now + 5200 + Math.random() * 3800;
        petClimbStepAt = 0;
        petVy = 0;
      }
    }

    if (petY >= floorY) {
      petY = floorY;
      petVy = 0;
      if (petMode === 'climb') setPetMode('walk');
      if (petMode === 'fly') setPetMode('walk');
    }

    petBoy.classList.toggle('facing-left', petVx < 0);
    movePet(petX, petY);
    maybePetTalk(now);
  }

  requestAnimationFrame(updatePet);
}

function showPetEasterEgg() {
  easterScreen.hidden = false;
  clearTimeout(petEasterTimerId);
  petEasterTimerId = setTimeout(() => {
    easterScreen.hidden = true;
  }, 10000);
}

function countPetClick() {
  const now = Date.now();
  petClickTimes = petClickTimes.filter((time) => now - time <= 10000);
  petClickTimes.push(now);
  if (petClickTimes.length >= 5) {
    petClickTimes = [];
    showPetEasterEgg();
  } else if (petClickTimes.length % 6 === 0 || Math.random() < 0.12) {
    petSay(petPhrases[Math.floor(Math.random() * petPhrases.length)]);
  }
}

function startPetDrag(event) {
  event.preventDefault();
  petVy = 0;
  petDrag = {
    offsetX: event.clientX - petX,
    offsetY: event.clientY - petY,
    startX: event.clientX,
    startY: event.clientY,
    moved: false
  };
  petBoy.classList.add('dragging');
  petBoy.classList.remove('walking', 'climbing', 'flying');
  petMode = 'drag';
  petBoy.setPointerCapture(event.pointerId);
}

function dragPet(event) {
  if (!petDrag) return;
  const deltaX = Math.abs(event.clientX - petDrag.startX);
  const deltaY = Math.abs(event.clientY - petDrag.startY);
  if (deltaX + deltaY > 6) petDrag.moved = true;
  movePet(event.clientX - petDrag.offsetX, event.clientY - petDrag.offsetY);
}

function dropPet(event) {
  if (!petDrag) return;
  const wasMoved = petDrag.moved;
  petDrag = null;
  petBoy.classList.remove('dragging');
  if (petBoy.hasPointerCapture(event.pointerId)) petBoy.releasePointerCapture(event.pointerId);
  petNextDecisionAt = 0;
  if (wasMoved) petSay('여기가 민지씨가 정해준 자리!');
  else countPetClick();
}

function saveBgmPreference() {
  localStorage.setItem(bgmVolumeKey, String(bgmVolume.value));
  localStorage.setItem(bgmMutedKey, String(bgmMutedPreference));
}

function updateBgmButton() {
  bgmToggle.textContent = bgmAudio.paused || bgmAudio.muted ? 'BGM 켜기' : 'BGM 끄기';
  bgmToggle.setAttribute('aria-pressed', String(bgmAudio.muted));
}

function startBgm() {
  if (bgmStarted) return;
  bgmStarted = true;
  bgmAudio.muted = false;
  bgmAudio.volume = Number(bgmVolume.value) / 100;
  bgmAudio.play().then(updateBgmButton).catch(() => {
    bgmStarted = false;
    bgmToggle.textContent = 'BGM 켜기';
  });
}

function attemptBgmAutoplay() {
  if (moonlightActive || bgmStarted || bgmMutedPreference) return;
  startBgm();
}

function toggleBgm() {
  if (bgmAudio.paused) {
    bgmAudio.muted = false;
    bgmMutedPreference = false;
    if (Number(bgmVolume.value) === 0) bgmVolume.value = String(defaultBgmVolume * 100);
    saveBgmPreference();
    if (moonlightActive && bgmAudio.getAttribute('src') !== moonlightBgmSrc) bgmAudio.src = moonlightBgmSrc;
    startBgm();
    updateBgmButton();
    return;
  }
  bgmAudio.muted = !bgmAudio.muted;
  bgmMutedPreference = bgmAudio.muted;
  saveBgmPreference();
  updateBgmButton();
}

function updateBgmVolume() {
  bgmAudio.volume = Number(bgmVolume.value) / 100;
  if (bgmAudio.volume > 0 && bgmAudio.muted) {
    bgmAudio.muted = false;
    bgmMutedPreference = false;
  }
  saveBgmPreference();
  updateBgmButton();
}

function handleFirstBgmGesture(event) {
  if (event.target instanceof Element && event.target.closest('#bgmToggle')) return;
  if (moonlightActive || bgmMutedPreference) return;
  startBgm();
  window.removeEventListener('pointerdown', handleFirstBgmGesture);
  window.removeEventListener('keydown', handleFirstBgmGesture);
}

function getAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) audioCtx = new AudioContextClass();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

const swordState = {
  playing: false,
  player: { x: 360, y: 325, r: 17, speed: 5.4 },
  enemies: [],
  bullets: [],
  score: 0,
  hp: 5,
  level: 1,
  lastEnemy: 0,
  lastBullet: 0,
  lastFrame: 0,
  slashUntil: 0,
  animationId: null
};

function drawSwordHero(x, y, slashing) {
  swordCtx.save();
  swordCtx.translate(x, y);
  swordCtx.fillStyle = '#2c2430';
  swordCtx.beginPath();
  swordCtx.arc(0, -16, 12, 0, Math.PI * 2);
  swordCtx.fill();
  swordCtx.fillStyle = '#73d7c4';
  swordCtx.fillRect(-12, -4, 24, 30);
  swordCtx.fillStyle = '#ffe07a';
  swordCtx.fillRect(-5, -28, 10, 7);
  swordCtx.strokeStyle = slashing ? '#ffe07a' : '#ffffff';
  swordCtx.lineWidth = slashing ? 8 : 4;
  swordCtx.beginPath();
  swordCtx.moveTo(13, -6);
  swordCtx.lineTo(slashing ? 52 : 32, slashing ? -24 : -16);
  swordCtx.stroke();
  if (slashing) {
    swordCtx.strokeStyle = 'rgba(255,224,122,0.55)';
    swordCtx.lineWidth = 13;
    swordCtx.beginPath();
    swordCtx.arc(10, -8, 48, -0.82, 0.32);
    swordCtx.stroke();
  }
  swordCtx.restore();
}

function drawSwordGame() {
  swordCtx.clearRect(0, 0, swordCanvas.width, swordCanvas.height);
  swordCtx.fillStyle = '#f8fffc';
  swordCtx.fillRect(0, 0, swordCanvas.width, swordCanvas.height);
  swordCtx.fillStyle = 'rgba(44,36,48,0.06)';
  for (let i = 0; i < 12; i++) swordCtx.fillRect(i * 68, 360 + Math.sin(i) * 6, 38, 60);

  swordState.enemies.forEach((enemy) => {
    swordCtx.fillStyle = enemy.hit ? '#ffe07a' : '#ff8a6b';
    swordCtx.beginPath();
    swordCtx.arc(enemy.x, enemy.y, enemy.r, 0, Math.PI * 2);
    swordCtx.fill();
    swordCtx.fillStyle = '#2c2430';
    swordCtx.fillRect(enemy.x - 8, enemy.y - 4, 16, 4);
  });
  swordState.bullets.forEach((bullet) => {
    swordCtx.fillStyle = bullet.color;
    swordCtx.beginPath();
    swordCtx.arc(bullet.x, bullet.y, bullet.r, 0, Math.PI * 2);
    swordCtx.fill();
  });
  drawSwordHero(swordState.player.x, swordState.player.y, performance.now() < swordState.slashUntil);

  if (!swordState.playing && swordState.score === 0) {
    swordCtx.fillStyle = 'rgba(44, 36, 48, 0.72)';
    swordCtx.font = '22px Segoe UI, sans-serif';
    swordCtx.textAlign = 'center';
    swordCtx.fillText('Start를 누르고 방향키/WASD로 이동, Space로 베기', swordCanvas.width / 2, swordCanvas.height / 2);
  }
}

function spawnSwordEnemy(now) {
  if (now - swordState.lastEnemy < Math.max(360, 950 - swordState.level * 70)) return;
  swordState.lastEnemy = now;
  const side = Math.floor(Math.random() * 4);
  const enemy = { x: 0, y: 0, r: 15, speed: 1.1 + swordState.level * 0.12, hit: false };
  if (side === 0) { enemy.x = -20; enemy.y = Math.random() * swordCanvas.height; }
  if (side === 1) { enemy.x = swordCanvas.width + 20; enemy.y = Math.random() * swordCanvas.height; }
  if (side === 2) { enemy.x = Math.random() * swordCanvas.width; enemy.y = -20; }
  if (side === 3) { enemy.x = Math.random() * swordCanvas.width; enemy.y = swordCanvas.height + 20; }
  swordState.enemies.push(enemy);
}

function spawnSwordBullets(now) {
  if (now - swordState.lastBullet < Math.max(420, 1300 - swordState.level * 90)) return;
  swordState.lastBullet = now;
  const cx = swordCanvas.width / 2;
  const cy = swordCanvas.height / 2;
  const count = Math.min(18, 6 + swordState.level);
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 / count) * i + now / 900;
    swordState.bullets.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * (1.2 + swordState.level * 0.09),
      vy: Math.sin(angle) * (1.2 + swordState.level * 0.09),
      r: 5,
      color: i % 2 ? '#f26f91' : '#73d7c4'
    });
  }
}

function updateSwordGame(now) {
  if (!swordState.playing) return;
  if (!swordState.lastFrame) swordState.lastFrame = now;
  // 60fps 기준 프레임 단위로 환산해 120Hz 등 고주사율 화면에서도 속도가 같게 유지된다.
  const delta = Math.min(3, (now - swordState.lastFrame) / 16.67);
  swordState.lastFrame = now;
  const player = swordState.player;
  if (keys.has('ArrowLeft') || keys.has('a')) player.x -= player.speed * delta;
  if (keys.has('ArrowRight') || keys.has('d')) player.x += player.speed * delta;
  if (keys.has('ArrowUp') || keys.has('w')) player.y -= player.speed * delta;
  if (keys.has('ArrowDown') || keys.has('s')) player.y += player.speed * delta;
  player.x = Math.max(player.r, Math.min(swordCanvas.width - player.r, player.x));
  player.y = Math.max(player.r, Math.min(swordCanvas.height - player.r, player.y));
  const newLevel = 1 + Math.floor(swordState.score / 120);
  if (newLevel > swordState.level) {
    swordState.level = newLevel;
    if (swordState.hp < 5) { swordState.hp += 1; swordHpEl.textContent = swordState.hp; }
  }

  spawnSwordEnemy(now);
  spawnSwordBullets(now);
  swordState.enemies.forEach((enemy) => {
    const angle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
    enemy.x += Math.cos(angle) * enemy.speed * delta;
    enemy.y += Math.sin(angle) * enemy.speed * delta;
  });
  swordState.bullets.forEach((bullet) => {
    bullet.x += bullet.vx * delta;
    bullet.y += bullet.vy * delta;
  });

  const slashing = now < swordState.slashUntil;
  swordState.enemies = swordState.enemies.filter((enemy) => {
    const distance = Math.hypot(player.x - enemy.x, player.y - enemy.y);
    if (slashing && distance < 72) {
      swordState.score += 20;
      swordScoreEl.textContent = swordState.score;
      if (swordState.score > swordBestScore) {
        swordBestScore = swordState.score;
        localStorage.setItem('hulk_page_sword_best_score', String(swordBestScore));
        if (swordBestEl) swordBestEl.textContent = swordBestScore;
      }
      return false;
    }
    if (distance < player.r + enemy.r) {
      if (now < (swordState.invulnUntil || 0)) return false;
      swordState.invulnUntil = now + 800;
      swordState.hp -= 1;
      swordHpEl.textContent = swordState.hp;
      return false;
    }
    return true;
  });
  swordState.bullets = swordState.bullets.filter((bullet) => {
    const distance = Math.hypot(player.x - bullet.x, player.y - bullet.y);
    if (slashing && distance < 72) { swordState.score += 2; swordScoreEl.textContent = swordState.score; return false; }
    if (distance < player.r + bullet.r) {
      if (now < (swordState.invulnUntil || 0)) return false;
      swordState.invulnUntil = now + 800;
      swordState.hp -= 1;
      swordHpEl.textContent = swordState.hp;
      return false;
    }
    return bullet.x > -30 && bullet.x < swordCanvas.width + 30 && bullet.y > -30 && bullet.y < swordCanvas.height + 30;
  });

  if (swordState.hp <= 0) {
    swordState.playing = false;
    startSwordBtn.textContent = 'Restart';
    drawSwordGame();
    swordCtx.fillStyle = 'rgba(44,36,48,0.78)';
    swordCtx.font = '28px Segoe UI, sans-serif';
    swordCtx.textAlign = 'center';
    swordCtx.fillText(`검객 점수 ${swordState.score}점!`, swordCanvas.width / 2, swordCanvas.height / 2);
    return;
  }

  drawSwordGame();
  swordState.animationId = requestAnimationFrame(updateSwordGame);
}

function startSwordGame() {
  cancelAnimationFrame(swordState.animationId);
  Object.assign(swordState.player, { x: swordCanvas.width / 2, y: swordCanvas.height - 70 });
  swordState.enemies = [];
  swordState.bullets = [];
  swordState.score = 0;
  swordState.hp = 5;
  swordState.level = 1;
  swordState.lastEnemy = 0;
  swordState.lastBullet = 0;
  swordState.lastFrame = 0;
  swordState.slashUntil = 0;
  swordState.playing = true;
  swordScoreEl.textContent = swordState.score;
  swordHpEl.textContent = swordState.hp;
  startSwordBtn.textContent = 'Playing';
  swordState.animationId = requestAnimationFrame(updateSwordGame);
}

function resetSwordGame() {
  cancelAnimationFrame(swordState.animationId);
  Object.assign(swordState.player, { x: swordCanvas.width / 2, y: swordCanvas.height - 70 });
  swordState.enemies = [];
  swordState.bullets = [];
  swordState.score = 0;
  swordState.hp = 5;
  swordState.level = 1;
  swordState.lastEnemy = 0;
  swordState.lastBullet = 0;
  swordState.lastFrame = 0;
  swordState.slashUntil = 0;
  swordState.playing = false;
  swordScoreEl.textContent = swordState.score;
  swordHpEl.textContent = swordState.hp;
  startSwordBtn.textContent = 'Start';
  drawSwordGame();
}

const memoryPads = [
  { x: 190, y: 142, r: 50, color: '#f26f91' },
  { x: 360, y: 142, r: 50, color: '#73d7c4' },
  { x: 530, y: 142, r: 50, color: '#ffe07a' },
  { x: 275, y: 290, r: 50, color: '#ff8a6b' },
  { x: 445, y: 290, r: 50, color: '#b7a4ff' }
];
const memoryState = {
  active: false,
  showing: false,
  sequence: [],
  inputIndex: 0,
  level: 0,
  streak: 0,
  litPad: null,
  timers: [],
  message: 'Start를 누르면 별이 반짝이는 순서를 보여줄게.'
};

function drawMemoryGame() {
  memoryCtx.clearRect(0, 0, memoryCanvas.width, memoryCanvas.height);
  memoryCtx.fillStyle = '#f8fffc';
  memoryCtx.fillRect(0, 0, memoryCanvas.width, memoryCanvas.height);
  memoryCtx.fillStyle = 'rgba(44,36,48,0.05)';
  for (let i = 0; i < 38; i++) {
    memoryCtx.beginPath();
    memoryCtx.arc((i * 97) % memoryCanvas.width, 28 + ((i * 53) % 350), 1.8, 0, Math.PI * 2);
    memoryCtx.fill();
  }
  memoryPads.forEach((pad, index) => {
    const active = memoryState.litPad === index;
    memoryCtx.fillStyle = active ? '#ffffff' : pad.color;
    memoryCtx.shadowColor = pad.color;
    memoryCtx.shadowBlur = active ? 32 : 12;
    memoryCtx.beginPath();
    memoryCtx.arc(pad.x, pad.y, active ? pad.r + 8 : pad.r, 0, Math.PI * 2);
    memoryCtx.fill();
    memoryCtx.shadowBlur = 0;
    memoryCtx.fillStyle = active ? pad.color : 'rgba(255,255,255,0.82)';
    memoryCtx.font = '24px Segoe UI, sans-serif';
    memoryCtx.textAlign = 'center';
    memoryCtx.fillText(String(index + 1), pad.x, pad.y + 8);
  });
  memoryCtx.fillStyle = 'rgba(44, 36, 48, 0.74)';
  memoryCtx.font = '20px Segoe UI, sans-serif';
  memoryCtx.textAlign = 'center';
  memoryCtx.fillText(memoryState.message, memoryCanvas.width / 2, 392);
}

function resetMemoryGame() {
  memoryState.timers.forEach((timerId) => clearTimeout(timerId));
  memoryState.active = false;
  memoryState.showing = false;
  memoryState.sequence = [];
  memoryState.inputIndex = 0;
  memoryState.level = 0;
  memoryState.streak = 0;
  memoryState.litPad = null;
  memoryState.timers = [];
  memoryState.message = 'Start를 누르면 별이 반짝이는 순서를 보여줄게.';
  memoryLevelEl.textContent = memoryState.level;
  memoryStreakEl.textContent = memoryState.streak;
  startMemoryBtn.textContent = 'Start';
  drawMemoryGame();
}

function flashMemoryPad(index, duration = 430) {
  memoryState.litPad = index;
  drawMemoryGame();
  setTimeout(() => {
    if (memoryState.litPad === index) {
      memoryState.litPad = null;
      drawMemoryGame();
    }
  }, duration);
}

function showMemorySequence() {
  memoryState.showing = true;
  memoryState.inputIndex = 0;
  memoryState.message = '순서를 잘 기억해봐.';
  drawMemoryGame();
  memoryState.sequence.forEach((padIndex, order) => {
    memoryState.timers.push(setTimeout(() => flashMemoryPad(padIndex), 520 + order * Math.max(380, 650 - memoryState.level * 25)));
  });
  memoryState.timers.push(setTimeout(() => {
    memoryState.showing = false;
    memoryState.message = '이제 같은 순서로 별을 눌러줘.';
    drawMemoryGame();
  }, 650 + memoryState.sequence.length * Math.max(380, 650 - memoryState.level * 25)));
}

function nextMemoryRound() {
  memoryState.replayUsed = false;
  memoryState.level += 1;
  memoryState.sequence.push(Math.floor(Math.random() * memoryPads.length));
  memoryLevelEl.textContent = memoryState.level;
  if (memoryState.level > memoryBestLevel) {
    memoryBestLevel = memoryState.level;
    localStorage.setItem('hulk_page_memory_best_level', String(memoryBestLevel));
    if (memoryBestEl) memoryBestEl.textContent = memoryBestLevel;
  }
  showMemorySequence();
}

function startMemoryGame() {
  resetMemoryGame();
  memoryState.active = true;
  startMemoryBtn.textContent = 'Playing';
  nextMemoryRound();
}

function handleMemoryPick(index) {
  if (!memoryState.active || memoryState.showing) return;
  flashMemoryPad(index, 240);
  if (memoryState.sequence[memoryState.inputIndex] !== index) {
    memoryState.message = `아쉬워! ${memoryState.level}단계까지 기억했어.`;
    memoryState.active = false;
    startMemoryBtn.textContent = 'Restart';
    drawMemoryGame();
    return;
  }
  memoryState.inputIndex += 1;
  if (memoryState.inputIndex >= memoryState.sequence.length) {
    memoryState.streak += 1;
    memoryStreakEl.textContent = memoryState.streak;
    memoryState.message = '성공! 다음 별자리가 더 길어져.';
    drawMemoryGame();
    setTimeout(nextMemoryRound, 720);
  }
}

function playCatchSound() {
  const sound = getAudioContext();
  if (!sound) return;
  const now = sound.currentTime;
  const gain = sound.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  gain.connect(sound.destination);

  [880, 1174].forEach((frequency, index) => {
    const oscillator = sound.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, now + index * 0.055);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.18, now + 0.14 + index * 0.055);
    oscillator.connect(gain);
    oscillator.start(now + index * 0.055);
    oscillator.stop(now + 0.2 + index * 0.055);
  });
}

function hideReward() {
  rewardPop.hidden = true;
  rewardImage.removeAttribute('src');
  clearTimeout(rewardTimerId);
  rewardTimerId = null;
}

function showReward() {
  if (rewardShown) return;
  rewardShown = true;
  const randomImage = rewardImages[Math.floor(Math.random() * rewardImages.length)];
  rewardImage.src = randomImage;
  rewardPop.hidden = false;
  clearTimeout(rewardTimerId);
  rewardTimerId = setTimeout(hideReward, 10000);
}

function drawHeart(x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 32, size / 32);
  ctx.beginPath();
  ctx.moveTo(0, 9);
  ctx.bezierCurveTo(-24, -8, -15, -28, 0, -15);
  ctx.bezierCurveTo(15, -28, 24, -8, 0, 9);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff8fb';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(115, 215, 196, 0.18)';
  for (let i = 0; i < 8; i++) ctx.fillRect(i * 95 - 20, 335 + Math.sin(i) * 8, 54, 120);

  hearts.forEach((heart) => drawHeart(heart.x, heart.y, heart.size, heart.color));

  ctx.fillStyle = '#2c2430';
  ctx.beginPath();
  ctx.roundRect(basket.x, basket.y, basket.w, basket.h, 12);
  ctx.fill();
  ctx.fillStyle = '#ffe07a';
  ctx.fillRect(basket.x + 14, basket.y + 7, basket.w - 28, 5);

  if (!playing && score === 0) {
    ctx.fillStyle = 'rgba(44, 36, 48, 0.72)';
    ctx.font = '24px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Start를 눌러 하트를 받아보세요', canvas.width / 2, canvas.height / 2);
  }
}

function spawnHeart(now) {
  if (now - lastSpawn < 520) return;
  lastSpawn = now;
  const roll = Math.random();
  const kind = roll < 0.12 ? 'golden' : roll < 0.2 ? 'bomb' : 'normal';
  hearts.push({
    x: 30 + Math.random() * (canvas.width - 60),
    y: -30,
    size: 22 + Math.random() * 18,
    speed: (2.3 + Math.random() * 2.4) * (kind === 'golden' ? 1.35 : 1),
    kind,
    color: kind === 'golden' ? '#f5b301' : kind === 'bomb' ? '#2c2430' : ['#f26f91', '#ff8a6b', '#73d7c4', '#ffd45f'][Math.floor(Math.random() * 4)]
  });
}

function update(now) {
  if (!playing) return;
  if (!lastTick) lastTick = now;
  // 60fps 기준 프레임 단위로 환산해 고주사율 화면에서도 속도가 같게 유지된다.
  const delta = Math.min(3, (now - lastTick) / 16.67);
  lastTick = now;
  if (keys.has('ArrowLeft') || keys.has('a')) basket.x -= basket.speed * delta;
  if (keys.has('ArrowRight') || keys.has('d')) basket.x += basket.speed * delta;
  basket.x = Math.max(0, Math.min(canvas.width - basket.w, basket.x));

  spawnHeart(now);
  hearts.forEach((heart) => heart.y += heart.speed * delta);
  hearts = hearts.filter((heart) => {
    const caught = heart.y + heart.size / 2 >= basket.y && heart.x >= basket.x && heart.x <= basket.x + basket.w;
    if (caught) {
      if (heart.kind === 'bomb') {
        score = Math.max(0, score - 20);
        heartCombo = 0;
      } else {
        heartCombo += 1;
        score += (heart.kind === 'golden' ? 50 : 10) + Math.min(heartCombo, 10);
        playCatchSound();
      }
      scoreEl.textContent = score;
      const comboEl = document.querySelector('#heartCombo');
      if (comboEl) comboEl.textContent = heartCombo;
      if (score >= 500) showReward();
      return false;
    }
    if (heart.y >= canvas.height + 40 && heart.kind !== 'bomb' && heartCombo) {
      heartCombo = 0;
      const comboEl = document.querySelector('#heartCombo');
      if (comboEl) comboEl.textContent = 0;
    }
    return heart.y < canvas.height + 40;
  });
  drawGame();
  animationId = requestAnimationFrame(update);
}

function endGame() {
  playing = false;
  clearInterval(timerId);
  cancelAnimationFrame(animationId);
  bestScore = Math.max(bestScore, score);
  localStorage.setItem(bestScoreKey, String(bestScore));
  bestEl.textContent = bestScore;
  startBtn.textContent = 'Restart';
  ctx.fillStyle = 'rgba(44, 36, 48, 0.78)';
  ctx.font = '28px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`점수 ${score}점!`, canvas.width / 2, canvas.height / 2);
  if (score < 500) {
    ctx.font = '20px Segoe UI, sans-serif';
    ctx.fillText('500점을 노려봐! 그럼 좀 더 특별한 선물이 있을껄?', canvas.width / 2, canvas.height / 2 + 42);
  }
}

function startGame() {
  clearInterval(timerId);
  cancelAnimationFrame(animationId);
  hideReward();
  basket.x = canvas.width / 2 - basket.w / 2;
  hearts = [];
  score = 0;
  timeLeft = 30;
  lastSpawn = 0;
  lastTick = 0;
  rewardShown = false;
  heartCombo = 0;
  playing = true;
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  startBtn.textContent = 'Playing';
  timerId = setInterval(() => {
    timeLeft -= 1;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);
  animationId = requestAnimationFrame(update);
}

function resetGame() {
  clearInterval(timerId);
  cancelAnimationFrame(animationId);
  hideReward();
  basket.x = canvas.width / 2 - basket.w / 2;
  hearts = [];
  score = 0;
  timeLeft = 30;
  lastSpawn = 0;
  lastTick = 0;
  rewardShown = false;
  playing = false;
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  startBtn.textContent = 'Start';
  drawGame();
}

window.addEventListener('keydown', (event) => {
  if ((playing || swordState.playing) && ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(event.key)) event.preventDefault();
  keys.add(event.key);
  if (event.code === 'Space' && swordState.playing) {
    event.preventDefault();
    swordState.slashUntil = performance.now() + 220;
  }
});
window.addEventListener('keyup', (event) => keys.delete(event.key));
window.addEventListener('pointerdown', handleFirstBgmGesture);
window.addEventListener('keydown', handleFirstBgmGesture);
window.addEventListener('pageshow', attemptBgmAutoplay);
canvas.addEventListener('pointermove', (event) => {
  const rect = canvas.getBoundingClientRect();
  const ratio = canvas.width / rect.width;
  basket.x = (event.clientX - rect.left) * ratio - basket.w / 2;
  basket.x = Math.max(0, Math.min(canvas.width - basket.w, basket.x));
  drawGame();
});
swordCanvas.addEventListener('pointermove', (event) => {
  const rect = swordCanvas.getBoundingClientRect();
  const ratioX = swordCanvas.width / rect.width;
  const ratioY = swordCanvas.height / rect.height;
  swordState.player.x = (event.clientX - rect.left) * ratioX;
  swordState.player.y = (event.clientY - rect.top) * ratioY;
});
swordCanvas.addEventListener('pointerdown', () => {
  if (swordState.playing) swordState.slashUntil = performance.now() + 220;
});
memoryCanvas.addEventListener('pointerdown', (event) => {
  const rect = memoryCanvas.getBoundingClientRect();
  const ratioX = memoryCanvas.width / rect.width;
  const ratioY = memoryCanvas.height / rect.height;
  const x = (event.clientX - rect.left) * ratioX;
  const y = (event.clientY - rect.top) * ratioY;
  const picked = memoryPads.findIndex((pad) => Math.hypot(x - pad.x, y - pad.y) <= pad.r + 12);
  if (picked >= 0) handleMemoryPick(picked);
});
bgmToggle.addEventListener('click', toggleBgm);
bgmVolume.addEventListener('input', updateBgmVolume);
adminToggle.addEventListener('click', openAdminLogin);
adminLoginForm.addEventListener('submit', handleAdminLogin);
adminLoginClose.addEventListener('click', closeAdminLogin);
adminPanelClose.addEventListener('click', closeAdminPanel);
adminLoginModal.addEventListener('click', (event) => {
  if (event.target === adminLoginModal) closeAdminLogin();
});
adminPanelModal.addEventListener('click', (event) => {
  if (event.target === adminPanelModal) closeAdminPanel();
});
updateBgmButton();
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', attemptBgmAutoplay, { once: true });
} else {
  attemptBgmAutoplay();
}
renderMoonTracker();
document.querySelectorAll('img:not(.welldone-photo img)').forEach((img) => { img.loading = 'lazy'; img.decoding = 'async'; });
renderWelldoneDday();
recordVisit();
setupAlbum();
setupStageBackdrop();
moonVisual.addEventListener('click', countMoonClick);
fortuneButton.addEventListener('click', showFortune);
lunchButton.addEventListener('click', showLunchMenu);
startSwordBtn.addEventListener('click', startSwordGame);
resetSwordBtn.addEventListener('click', resetSwordGame);
startMemoryBtn.addEventListener('click', startMemoryGame);
resetMemoryBtn.addEventListener('click', resetMemoryGame);
albumClose.addEventListener('click', closeAlbumModal);
if (albumPrev) albumPrev.addEventListener('click', () => stepAlbumPhoto(-1));
if (albumNext) albumNext.addEventListener('click', () => stepAlbumPhoto(1));
albumModal.addEventListener('click', (event) => {
  if (event.target === albumModal) closeAlbumModal();
});
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !albumModal.hidden) closeAlbumModal();
  if (!albumModal.hidden && event.key === 'ArrowLeft') stepAlbumPhoto(-1);
  if (!albumModal.hidden && event.key === 'ArrowRight') stepAlbumPhoto(1);
  if (event.key === 'Escape' && (!adminLoginModal.hidden || !adminPanelModal.hidden)) closeAdminModals();
});
petBoy.addEventListener('pointerdown', startPetDrag);
petBoy.addEventListener('pointermove', dragPet);
petBoy.addEventListener('pointerup', dropPet);
petBoy.addEventListener('pointercancel', dropPet);
petBoy.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    countPetClick();
  }
});
window.addEventListener('resize', () => movePet(petX, petY));
movePet(petX, petY);
setPetMode('walk');
requestAnimationFrame(updatePet);
setTimeout(() => petSay('민지씨랑 놀러 왔어!'), 900);
startBtn.addEventListener('click', startGame);
resetBtn.addEventListener('click', resetGame);
drawGame();
drawSwordGame();
drawMemoryGame();


/* more-fun widgets */
(() => {
  const box = document.querySelector('#reactionBox');
  const bestEl = document.querySelector('#reactionBest');
  if (box && bestEl) {
    let best = Number(localStorage.getItem('hulk_page_reaction_best') || 0);
    if (best) bestEl.textContent = `${best}ms`;
    let state = 'idle'; let timer = null; let readyAt = 0;
    box.addEventListener('click', () => {
      if (state === 'idle') {
        state = 'waiting'; box.className = 'reaction-box waiting'; box.textContent = '초록색이 되면 눌러줘...';
        timer = setTimeout(() => { state = 'ready'; readyAt = performance.now(); box.className = 'reaction-box ready'; box.textContent = '지금!'; }, 900 + Math.random() * 2600);
      } else if (state === 'waiting') {
        clearTimeout(timer); state = 'idle'; box.className = 'reaction-box'; box.textContent = '너무 빨랐어! 다시 눌러서 시작해줘.';
      } else {
        const ms = Math.round(performance.now() - readyAt);
        state = 'idle'; box.className = 'reaction-box'; box.textContent = `${ms}ms! 다시 하려면 눌러줘.`;
        if (!best || ms < best) { best = ms; localStorage.setItem('hulk_page_reaction_best', String(best)); bestEl.textContent = `${best}ms`; }
      }
    });
  }
  const moodStatus = document.querySelector('#moodStatus');
  const moodButtons = document.querySelectorAll('[data-mood]');
  if (moodStatus && moodButtons.length) {
    const key = 'hulk_page_mood_log_v1';
    const today = new Date().toISOString().slice(0, 10);
    let log = {};
    try { log = JSON.parse(localStorage.getItem(key) || '{}'); } catch {}
    const render = () => {
      moodButtons.forEach((b) => b.classList.toggle('selected', log[today] === b.dataset.mood));
      const days = Object.keys(log).sort().slice(-7);
      moodStatus.textContent = log[today]
        ? `오늘 기분: ${log[today]} · 최근 기록 ${days.map((d) => `${d.slice(5)} ${log[d]}`).join(' / ')}`
        : '아직 오늘 기록이 없어.';
    };
    moodButtons.forEach((b) => b.addEventListener('click', () => { log[today] = b.dataset.mood; localStorage.setItem(key, JSON.stringify(log)); render(); }));
    render();
  }
  const cheerText = document.querySelector('#cheerText');
  const cheerButton = document.querySelector('#cheerButton');
  const cheerCopy = document.querySelector('#cheerCopy');
  const cheerStatus = document.querySelector('#cheerStatus');
  if (cheerText && cheerButton) {
    const cheers = ['오늘도 잘 버텼어. 그걸로 충분해.','민지씨 웃는 얼굴이 제일 좋은 풍경이야.','조금 느려도 괜찮아. 방향만 맞으면 돼.','맛있는 거 먹고, 푹 자고, 내일 또 웃자.','힘든 날에도 너는 여전히 반짝여.','잘하고 있어. 진짜로.','오늘의 너에게 박수 한 번 보낼게. 👏','쉬는 것도 실력이야. 잠깐 쉬어가자.'];
    let last = -1;
    cheerButton.addEventListener('click', () => {
      let i; do { i = Math.floor(Math.random() * cheers.length); } while (i === last);
      last = i; cheerText.textContent = cheers[i]; if (cheerStatus) cheerStatus.textContent = '';
    });
    if (cheerCopy) cheerCopy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(cheerText.textContent); cheerStatus.textContent = '복사했어!'; }
      catch { cheerStatus.textContent = '복사가 막혔어. 길게 눌러서 복사해줘.'; }
    });
  }
})();


/* memory replay + mole + brick games */
(() => {
  const replayBtn = document.querySelector('#replayMemoryGame');
  if (replayBtn) replayBtn.addEventListener('click', () => {
    if (!memoryState.active || memoryState.showing || memoryState.replayUsed) return;
    memoryState.replayUsed = true;
    showMemorySequence();
  });

  const grid = document.querySelector('#moleGrid');
  if (grid) {
    const scoreEl2 = document.querySelector('#moleScore');
    const timeEl2 = document.querySelector('#moleTime');
    const bestEl2 = document.querySelector('#moleBestScore');
    let best = Number(localStorage.getItem('hulk_page_mole_best_score') || 0);
    bestEl2.textContent = best;
    const holes = Array.from({ length: 9 }, () => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'mole-hole'; b.textContent = '🕳️'; b.setAttribute('aria-label', '두더지 구멍');
      grid.appendChild(b); return b;
    });
    let score = 0, time = 30, playing = false, spawnTimer = null, tickTimer = null, active = null, moleRewardShown = false;
    const clearActive = () => { if (active) { active.el.textContent = '🕳️'; active.el.className = 'mole-hole'; active = null; } };
    const spawn = () => {
      clearActive();
      const el = holes[Math.floor(Math.random() * 9)];
      const roll = Math.random();
      const kind = roll < 0.15 ? 'golden' : roll < 0.3 ? 'bomb' : 'mole';
      el.textContent = kind === 'golden' ? '👑' : kind === 'bomb' ? '💣' : '🐹';
      el.className = 'mole-hole up' + (kind === 'golden' ? ' golden' : kind === 'bomb' ? ' bomb' : '');
      active = { el, kind };
    };
    const stop = () => { playing = false; clearInterval(spawnTimer); clearInterval(tickTimer); clearActive(); document.querySelector('#startMoleGame').textContent = score ? 'Restart' : 'Start'; };
    holes.forEach((el) => el.addEventListener('click', () => {
      if (!playing || !active || active.el !== el) return;
      score = Math.max(0, score + (active.kind === 'golden' ? 50 : active.kind === 'bomb' ? -15 : 20));
      if (score >= 500 && !moleRewardShown) { moleRewardShown = true; showMoleReward(); }
      scoreEl2.textContent = score;
      if (score > best) { best = score; localStorage.setItem('hulk_page_mole_best_score', String(best)); bestEl2.textContent = best; }
      clearActive();
    }));
    document.querySelector('#startMoleGame').addEventListener('click', (e) => {
      stop(); score = 0; time = 30; playing = true; moleRewardShown = false;
      scoreEl2.textContent = 0; timeEl2.textContent = 30; e.currentTarget.textContent = 'Playing';
      spawn();
      spawnTimer = setInterval(spawn, 600);
      tickTimer = setInterval(() => { time -= 1; timeEl2.textContent = time; if (time <= 0) stop(); }, 1000);
    });
    document.querySelector('#resetMoleGame').addEventListener('click', () => { score = 0; time = 30; scoreEl2.textContent = 0; timeEl2.textContent = 30; stop(); });
  }

  const brick = document.querySelector('#brickGame');
  if (brick) {
    const bctx = brick.getContext('2d');
    const scoreEl3 = document.querySelector('#brickScore');
    const livesEl = document.querySelector('#brickLives');
    const bestEl3 = document.querySelector('#brickBestScore');
    let best = Number(localStorage.getItem('hulk_page_brick_best_score') || 0);
    bestEl3.textContent = best;
    const W = brick.width, H = brick.height;
    let paddle, ball, bricks, score, lives, playing = false, raf = null, last = 0;
    const setup = () => {
      paddle = { x: W / 2 - 55, y: H - 34, w: 110, h: 14 };
      ball = { x: W / 2, y: H - 60, vx: 3.4, vy: -3.8, r: 9 };
      bricks = [];
      const colors = ['#f26f91', '#ff8a6b', '#ffd45f', '#73d7c4', '#b7a4ff'];
      for (let row = 0; row < 5; row++) for (let col = 0; col < 8; col++)
        bricks.push({ x: 36 + col * 82, y: 42 + row * 34, w: 72, h: 24, color: colors[row], alive: true });
      score = 0; lives = 3;
      scoreEl3.textContent = 0; livesEl.textContent = 3;
    };
    const draw = () => {
      bctx.clearRect(0, 0, W, H);
      bctx.fillStyle = '#fff8fb'; bctx.fillRect(0, 0, W, H);
      bricks.forEach((b) => { if (b.alive) { bctx.fillStyle = b.color; bctx.beginPath(); bctx.roundRect(b.x, b.y, b.w, b.h, 6); bctx.fill(); } });
      bctx.fillStyle = '#2c2430'; bctx.beginPath(); bctx.roundRect(paddle.x, paddle.y, paddle.w, paddle.h, 7); bctx.fill();
      bctx.fillStyle = '#f26f91'; bctx.beginPath(); bctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); bctx.fill();
      if (!playing) { bctx.fillStyle = 'rgba(44,36,48,0.72)'; bctx.font = '22px Segoe UI, sans-serif'; bctx.textAlign = 'center'; bctx.fillText('Start를 눌러 벽돌을 깨보세요', W / 2, H / 2 + 60); }
    };
    const end = (msg) => {
      playing = false; cancelAnimationFrame(raf);
      if (score > best) { best = score; localStorage.setItem('hulk_page_brick_best_score', String(best)); bestEl3.textContent = best; }
      document.querySelector('#startBrickGame').textContent = 'Restart';
      draw();
      bctx.fillStyle = 'rgba(44,36,48,0.8)'; bctx.font = '28px Segoe UI, sans-serif'; bctx.textAlign = 'center';
      bctx.fillText(msg, W / 2, H / 2 + 60);
    };
    const step = (now) => {
      if (!playing) return;
      const delta = Math.min(3, last ? (now - last) / 16.67 : 1); last = now;
      ball.x += ball.vx * delta; ball.y += ball.vy * delta;
      if (ball.x < ball.r || ball.x > W - ball.r) ball.vx *= -1;
      if (ball.y < ball.r) ball.vy = Math.abs(ball.vy);
      if (ball.vy > 0 && ball.y + ball.r >= paddle.y && ball.y < paddle.y + paddle.h && ball.x >= paddle.x && ball.x <= paddle.x + paddle.w) {
        const offset = (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
        ball.vx = offset * 4.6; ball.vy = -Math.abs(ball.vy) * 1.01;
      }
      for (const b of bricks) {
        if (b.alive && ball.x > b.x && ball.x < b.x + b.w && ball.y > b.y && ball.y < b.y + b.h) {
          b.alive = false; ball.vy *= -1; score += 10; scoreEl3.textContent = score; break;
        }
      }
      if (bricks.every((b) => !b.alive)) { end(`전부 깼어! ${score}점 🎉`); transformWelldone(); return; }
      if (ball.y > H + 20) {
        lives -= 1; livesEl.textContent = lives;
        if (lives <= 0) { end(`벽돌 점수 ${score}점!`); return; }
        ball.x = W / 2; ball.y = H - 60; ball.vx = 3.4; ball.vy = -3.8;
      }
      draw();
      raf = requestAnimationFrame(step);
    };
    brick.addEventListener('pointermove', (event) => {
      const rect = brick.getBoundingClientRect();
      paddle.x = (event.clientX - rect.left) * (W / rect.width) - paddle.w / 2;
      paddle.x = Math.max(0, Math.min(W - paddle.w, paddle.x));
      if (!playing) draw();
    });
    document.querySelector('#startBrickGame').addEventListener('click', (e) => {
      setup(); playing = true; last = 0; e.currentTarget.textContent = 'Playing';
      cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
    });
    document.querySelector('#resetBrickGame').addEventListener('click', () => { playing = false; cancelAnimationFrame(raf); setup(); document.querySelector('#startBrickGame').textContent = 'Start'; draw(); });
    setup(); draw();
  }
})();

/* 맨 위로 버튼: 어느 정도 스크롤한 뒤에만 보여준다 */
(() => {
  const backToTopButton = document.querySelector('#backToTop');
  if (!backToTopButton) return;
  const toggleBackToTop = () => { backToTopButton.hidden = window.scrollY < 600; };
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();
  backToTopButton.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
})();


/* birthday countdown + confetti + share */
(() => {
  const el = document.querySelector('#birthdayCountdown');
  if (el) {
    const tick = () => {
      const now = new Date();
      let target = new Date(now.getFullYear(), 5, 18); // 생일 6월 18일
      if (now >= new Date(now.getFullYear(), 5, 19)) target = new Date(now.getFullYear() + 1, 5, 18);
      const diff = target - now;
      if (diff <= 0) { el.textContent = '오늘이 민지씨 생일이야! 🎂'; return; }
      const d = Math.floor(diff / 86400000);
      const hh = Math.floor(diff / 3600000) % 24;
      const mm = Math.floor(diff / 60000) % 60;
      const ss = Math.floor(diff / 1000) % 60;
      el.textContent = `다음 생일(6월 18일)까지 ${d}일 ${hh}시간 ${mm}분 ${ss}초 남았어.`;
    };
    tick(); setInterval(tick, 1000);
  }
  const confettiBtn = document.querySelector('#confettiButton');
  if (confettiBtn) confettiBtn.addEventListener('click', () => {
    const marks = ['💗','💖','✨','🎉','⭐'];
    for (let i = 0; i < 42; i++) {
      const s = document.createElement('span');
      s.className = 'confetti-heart';
      s.textContent = marks[Math.floor(Math.random() * marks.length)];
      s.style.left = `${Math.random() * 98}vw`;
      s.style.top = '-40px';
      s.style.animationDelay = `${Math.random() * 0.7}s`;
      s.style.fontSize = `${16 + Math.random() * 22}px`;
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 3800);
    }
  });
  const shareBtn = document.querySelector('#shareButton');
  const shareStatus = document.querySelector('#shareStatus');
  if (shareBtn) shareBtn.addEventListener('click', async () => {
    const url = location.href.split('#')[0];
    try {
      if (navigator.share) { await navigator.share({ title: '민지씨 생일 페이지', url }); }
      else { await navigator.clipboard.writeText(url); if (shareStatus) shareStatus.textContent = '링크를 복사했어!'; }
    } catch { if (shareStatus) shareStatus.textContent = '공유가 취소됐어.'; }
  });
})();


/* scroll reveal */
(() => {
  const targets = document.querySelectorAll('main section, .mini-game-card, .game-panel, .tip-panel');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  targets.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
})();


/* Welldone 3D 멋쟁이 변신 */
let welldoneTransformTimer = null;
function transformWelldone() {
  const pet = document.querySelector('#petBoy');
  if (!pet) return;
  pet.classList.add('transformed');
  if (typeof petSay === 'function') petSay('벽돌깨기 클리어! 멋쟁이 Welldone 등장 😎');
  const marks = ['✨','⭐','💫','🎩'];
  for (let i = 0; i < 36; i++) {
    const s = document.createElement('span');
    s.className = 'confetti-heart';
    s.textContent = marks[Math.floor(Math.random() * marks.length)];
    s.style.left = `${Math.random() * 98}vw`;
    s.style.top = '-40px';
    s.style.animationDelay = `${Math.random() * 0.7}s`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 3800);
  }
  clearTimeout(welldoneTransformTimer);
  welldoneTransformTimer = setTimeout(() => {
    pet.classList.remove('transformed');
    if (typeof petSay === 'function') petSay('휴, 멋쟁이 모드 종료!');
  }, 45000);
}


/* mole 500 reward */
let moleRewardTimer = null;
function showMoleReward() {
  const el = document.querySelector('#moleReward');
  if (!el) return;
  el.hidden = false;
  clearTimeout(moleRewardTimer);
  moleRewardTimer = setTimeout(() => { el.hidden = true; }, 3000);
}
