// ===== REPERTOIRE DATA =====
const repertoire = [
  // ── 뮤지컬 (같은 작품끼리 묶음) ─────────────────────────────────
  { num: 1,  title: "Seasons of Love",                     source: "뮤지컬 렌트",                      genre: "뮤지컬" },
  { num: 2,  title: "One Short Day",                       source: "뮤지컬 위키드",                    genre: "뮤지컬" },
  { num: 3,  title: "Defying Gravity",                     source: "뮤지컬 위키드",                    genre: "뮤지컬" },
  { num: 4,  title: "All I Ask of You",                    source: "뮤지컬 오페라의 유령",              genre: "뮤지컬" },
  { title: "The Phantom of the Opera",            source: "뮤지컬 오페라의 유령 · 영어",       genre: "뮤지컬" },
  { num: 5,  title: "지금 이 순간",                        source: "뮤지컬 지킬 앤 하이드",             genre: "뮤지컬" },
  { num: 6,  title: "컨프론테이션",                        source: "뮤지컬 지킬 앤 하이드",             genre: "뮤지컬" },
  { num: 7,  title: "그 날을 기약하며",                    source: "뮤지컬 영웅",                      genre: "뮤지컬" },
  { num: 8,  title: "You Will Be Found",                   source: "뮤지컬 디어 에반 핸슨",             genre: "뮤지컬" },
  { num: 9,  title: "Waving Through a Window",             source: "뮤지컬 디어 에반 핸슨",             genre: "뮤지컬" },
  { num: 11, title: "Land of Lola",                        source: "뮤지컬 킹키부츠",                  genre: "뮤지컬" },
  { num: 12, title: "Everybody Say Yeah",                  source: "뮤지컬 킹키부츠",                  genre: "뮤지컬" },
  { num: 13, title: "C'mon Everybody",                     source: "뮤지컬 올 슉 업",                  genre: "뮤지컬" },
  { num: 14, title: "슈퍼스타",                            source: "뮤지컬 지저스 크라이스트 수퍼스타", genre: "뮤지컬" },
  { num: 15, title: "Steal Your Rock N Roll",              source: "뮤지컬 멤피스",                    genre: "뮤지컬" },
  { num: 16, title: "And I Am Telling You I'm Not Going",  source: "뮤지컬 드림걸즈",                  genre: "뮤지컬" },
  { num: 17, title: "Let It Go",                           source: "뮤지컬 겨울왕국",                  genre: "뮤지컬" },

  // ── 디즈니 ──────────────────────────────────────────────────────
  { title: "사랑은 열린 문",              source: "영화 겨울왕국",                   genre: "디즈니" },
  { title: "Ring in the Season",           source: "올라프의 겨울왕국 어드벤처 OST",  genre: "디즈니" },
  { title: "A Whole New World",            source: "영화 알라딘",                     genre: "디즈니" },
  { title: "Arabian Nights",               source: "영화 알라딘",                     genre: "디즈니" },
  { title: "Prince Ali",                   source: "영화 알라딘",                     genre: "디즈니" },
  { title: "Can You Feel the Love Tonight", source: "영화 라이온킹",                  genre: "디즈니" },
  { title: "How Far I'll Go",              source: "영화 모아나",                     genre: "디즈니" },
  { title: "Under the Sea",                source: "영화 인어공주",                   genre: "디즈니" },
  { title: "Part of Your World",           source: "영화 인어공주",                   genre: "디즈니" },
  { title: "Colors of the Wind",           source: "영화 포카혼타스",                 genre: "디즈니" },
  { title: "Try Everything",               source: "영화 주토피아",                   genre: "디즈니" },
  { title: "Beauty and the Beast",         source: "영화 미녀와 야수",                genre: "디즈니" },
  { title: "Belle",                        source: "영화 미녀와 야수",                genre: "디즈니" },
  { title: "디즈니 메들리",                source: "Disney 곡 모음",                  genre: "디즈니" },

  // ── 팝 ──────────────────────────────────────────────────────────
  { num: 21, title: "Can't Help Falling in Love", source: "Elvis Presley 원곡",        genre: "팝" },
  { num: 23, title: "This Is Me",                 source: "영화 위대한 쇼맨",           genre: "팝" },

  // ── 가요 ──────────────────────────────────────────────────────────
  { num: 24, title: "꽃이 피고 지듯이",       source: "영화 사도 OST · 조승우",       genre: "가요" },
  { num: 25, title: "빙글빙글",               source: "나미",                         genre: "가요" },
  { num: 26, title: "삐에로는 우릴 보고 웃지", source: "김완선",                      genre: "가요" },
  { num: 27, title: "널 사랑하겠어",          source: "—",                            genre: "가요", wedding: true },
  { num: 28, title: "이제 나만 믿어요",        source: "임영웅",                       genre: "가요", wedding: true },
  { num: 29, title: "바람의 노래",            source: "소향",                         genre: "가요" },
  { num: 30, title: "라라라",                 source: "SG 워너비",                    genre: "가요" },
  { num: 31, title: "아름다운 나라",          source: "심문희",                       genre: "가요" },
  { num: 32, title: "Welcome to the Show",    source: "DAY6",                         genre: "가요" },
  { num: 33, title: "질풍가도",               source: "유정석 · 애니 쾌걸 근육맨 2세", genre: "가요" },
  { num: 34, title: "깊은 밤을 날아서",       source: "규현",                         genre: "가요" },
  { num: 35, title: "촛불하나",               source: "이문세",                       genre: "가요" },
  { num: 36, title: "붉은노을",               source: "이문세",                       genre: "가요" },
  { num: 37, title: "서울의 달",              source: "김건모",                       genre: "가요" },
  { num: 38, title: "그대 고운 내 사랑",      source: "이정열 / 어반자카파",           genre: "가요", wedding: true },
  { num: 39, title: "LOVE DAY",               source: "양요섭, 정은지",               genre: "가요", wedding: true },
  { num: 40, title: "버터플라이",             source: "국가대표 OST",                 genre: "가요" },
  { num: 41, title: "슈퍼스타",               source: "미도와 파라솔",                genre: "가요" },
  { num: 42, title: "새들처럼",               source: "변진섭",                       genre: "가요" },
  { title: "여행을 떠나요",                   source: "이승기",                       genre: "가요" },
  { title: "사람들이 움직이는 게",            source: "악동뮤지션",                   genre: "가요" },
  { title: "멸종위기 사랑",                   source: "이찬혁",                       genre: "가요" },
  { title: "I Love You",                      source: "악동뮤지션",                   genre: "가요", wedding: true },
  { title: "밤양갱",                          source: "비비",                         genre: "가요" },
  { title: "Golden",                          source: "케이팝 데몬 헌터스 OST",        genre: "가요" },
  { title: "꿈",                              source: "태연",                         genre: "가요" },
  { title: "언제나 사랑해",                   source: "케이시",                       genre: "가요", wedding: true },
  { title: "너에게 난, 나에게 넌",            source: "자전거 탄 풍경",               genre: "가요" },
  { title: "나성에 가면",                     source: "심은경",                       genre: "가요" },
  { title: "아름다운 구속",                   source: "서영은",                       genre: "가요", wedding: true },
  { title: "휘파람",                          source: "로이킴",                       genre: "가요" },
  { title: "내게 사랑이 뭐냐고 물어본다면",   source: "로이킴",                       genre: "가요", wedding: true },
  { title: "사랑시 고백구 행복동",            source: "제이세라",                     genre: "가요", wedding: true },
  { title: "인연",                            source: "이선희",                       genre: "가요", wedding: true },
  { title: "좋겠다",                          source: "스윗소로우",                   genre: "가요", wedding: true },
  { title: "아로하",                          source: "조정석",                       genre: "가요", wedding: true },
  { title: "Perhaps Love",                    source: "하울 & 제이",                  genre: "가요" },
  { title: "MAMA",                            source: "엑소",                         genre: "가요" },
  { title: "시작",                            source: "가호 · 드라마 이태원 클라쓰 OST", genre: "가요" },
  { title: "Lazenca, Save Us",                source: "국카스텐 · 영어 버전",          genre: "가요" },
  { title: "예술이야",                        source: "싸이",                         genre: "가요" },

  // ── 트로트 ──────────────────────────────────────────────────────
  { num: 43, title: "아모르파티",  source: "김연자",        genre: "트로트" },
  { num: 44, title: "아파트",      source: "윤수일",        genre: "트로트" },
  { num: 45, title: "당신이 좋아", source: "장윤정 / 남진", genre: "트로트" },
  { num: 46, title: "10분 내로",   source: "이찬원",        genre: "트로트" },

  // ── 팝페라 ──────────────────────────────────────────────────────
  { num: 47, title: "Il libro dell'amor", source: "팝페라",                       genre: "팝페라" },
  { num: 48, title: "Champions",          source: "조수미 · 2002 FIFA 월드컵 테마", genre: "팝페라" },

  // ── 민요·기타 ────────────────────────────────────────────────────
  { num: 49, title: "아리랑연곡",  source: "한국 전통민요 메들리", genre: "민요" },
  { num: 50, title: "캐롤 메들리", source: "크리스마스 캐롤 모음", genre: "캐롤" },
];

// 곡 번호는 배열 순서대로 자동 부여 — 곡을 추가해도 번호를 손댈 필요 없음
repertoire.forEach((r, i) => { r.num = i + 1; });

// ===== RENDER REPERTOIRE =====
function renderRep(filter) {
  const grid = document.getElementById('repGrid');
  const items = filter === 'all' ? repertoire : repertoire.filter(r => {
    if (filter === 'wedding') return r.wedding;
    if (filter === '민요') return r.genre === '민요' || r.genre === '캐롤';
    return r.genre === filter;
  });
  grid.innerHTML = items.map(r => `
    <div class="rep-item">
      <span class="rep-num">#${String(r.num).padStart(2,'0')}</span>
      <span class="rep-title">${r.title}</span>
      <span class="rep-source">${r.source}</span>
      <span class="rep-tags">
        <span class="rep-genre ${r.genre}">${r.genre}</span>
        ${r.wedding ? '<span class="rep-wedding">웨딩 축가</span>' : ''}
      </span>
    </div>
  `).join('');
}

// ===== SCHEDULE DATA =====
// 날짜만 적으면 예정/완료는 자동 계산됩니다. '2026.7.11'(일 단위) 또는 '2026.5'(월 단위) 형식.
const schedule = [
  { date: '2026.12.31', title: '고창군 공연 · 14:00~15:00', venue: '고창군 (전북)' },
  { date: '2026.12.30', title: '대구 인터불고 공연', venue: '인터불고 (대구)' },
  { date: '2026.12.25', title: '부산 영화의전당 크리스마스 빌리지 공연 · 15:15', venue: '영화의전당 (부산)' },
  { date: '2026.12.25', title: '한화 벨버디어 크리스마스 축제 공연', venue: '한화 벨버디어' },
  { date: '2026.12.25', title: '송정박길 윈터빌리지 크리스마스 축제 공연', venue: '송정박길 윈터빌리지' },
  { date: '2026.12.21', title: '서울 서초구 중·고등학생 대상 공연', venue: '서초구 (서울)' },
  { date: '2026.12.20', title: '분천 산타축제 공연', venue: '분천 산타마을 (경북 봉화)' },
  { date: '2026.12.20', title: '전북 고창 공연', venue: '고창 (전북)' },
  { date: '2026.12.19', title: '부산 남포동 발코니 뮤직쇼', venue: '남포동 (부산)' },
  { date: '2026.12.16', title: '법무부위원회 학생 공연', venue: '법무부위원회' },
  { date: '2026.12.15', title: '부산 혜성학교 공연', venue: '부산 혜성학교' },
  { date: '2026.12.15', title: '부산 혜남학교 공연', venue: '부산 혜남학교' },
  { date: '2026.12.11', title: '부산 파라다이스 호텔 공연', venue: '파라다이스 호텔 부산' },
  { date: '2026.12.9', title: '대구 동중학교 공연', venue: '대구 동중학교' },
  { date: '2026.12.5', title: '대구 그랜드홀 공연', venue: '그랜드홀 (대구)' },
  { date: '2026.12.3', title: '문경 STX 리조트 공연', venue: 'STX 리조트 (경북 문경)' },
  { date: '2026.12.2', title: '서울 수능 기념 행사 공연', venue: '서울 (장소 협의 중)' },
  { date: '2026.12.1', title: '서울 공연', venue: '서울 (장소 협의 중)' },
  { date: '2026.11.26', title: '삼성전자 구미 공연', venue: '삼성전자 구미사업장 (경북 구미)' },
  { date: '2026.11.18', title: '수요일엔 바다 ON 과학 콘서트 축하공연', venue: '국립울진해양과학관 해어울림 홀 (경북 울진)' },
  { date: '2026.11.7', title: '상주 생명과학고등학교 공연', venue: '상주 생명과학고등학교 (경북)' },
  { date: '2026.11.1', title: '대구광역시 공연', venue: '대구' },
  { date: '2026.10.31', title: '부산 영도다리 페스티벌 공연', venue: '영도다리 (부산)' },
  { date: '2026.10.30', title: '경산 뷰티 페스타 공연', venue: '경산 (경북)' },
  { date: '2026.10.24', title: '2026 백두대간 지역상생 산림치유 박람회', venue: '영주 (경북)' },
  { date: '2026.10.24', title: '남포동 발코니 음악회 공연', venue: '남포동 (부산)' },
  { date: '2026.10.23', title: '밀양관아 음악회', venue: '밀양관아 (경남 밀양)' },
  { date: '2026.10.22', title: '영광 공연', venue: '영광 (전남)' },
  { date: '2026.10.17', title: '부산 서구 페스티벌 공연', venue: '부산 서구' },
  { date: '2026.10.16', title: '부산 강서구 공연', venue: '부산 강서구' },
  { date: '2026.10.10~11', title: '여수 거문도 공연 2회차', venue: '거문도 (여수)' },
  { date: '2026.10.9', title: 'SSG 랜더스 홈 최종전 공연', venue: '인천 SSG 랜더스필드' },
  { date: '2026.10.8', title: '부산 북구 미래비전 공유회 공연', venue: '북구문화예술회관 (부산 북구)' },
  { date: '2026.10.7', title: '함양 산삼축제 공연', venue: '함양 (경남)' },
  { date: '2026.9.30', title: '대구 동중학교 학생 힐링 공연', venue: '대구 동중학교' },
  { date: '2026.9.19', title: '안동 개목나루 공연', venue: '개목나루 (안동)' },
  { date: '2026.9.15', title: '대구 북구 창조캠퍼스 공연', venue: '창조캠퍼스 (대구 북구)' },
  { date: '2026.9.11', title: '대구 동성로 인디053 공연', venue: '인디053 (대구 동성로)' },
  { date: '2026.9.6', title: '대구 북구 수상한 시네마 공연', venue: '동화천 광장 (대구 북구)' },
  { date: '2026.9.5', title: '제13회 김천 산내들 한여름 밤의 음악회 공연', venue: '부항댐 산내들공원 (김천)' },
  { date: '2026.9.4', title: '동서화합 문화예술관광 박람회 공연', venue: '동성로 28아트스퀘어 (대구)' },
  { date: '2026.8.29~30', title: '여수 거문도 공연 1회차', venue: '거문도 (여수)' },
  { date: '2026.8.5', title: '영남대 천마아트홀 공연', venue: '천마아트홀 그랜드홀 (영남대)' },
  { date: '2026.8.2', title: '거제 한화 벨버디어 호텔 공연', venue: '한화 벨버디어 호텔 (거제)' },
  { date: '2026.7.24', title: '수성못 아이콘 공연', venue: '수성못 (대구)' },
  { date: '2026.7.11', title: '부산 영도 깡깡이 마을 공연', venue: '깡깡이 마을 (부산 영도)' },
  { date: '2026.6.20', title: '수성못 뮤직앤비어 페스티벌', venue: '수성못 (대구)' },
  { date: '2026.5', title: '광안리 발코니 음악회', venue: '부산 수영구' },
  { date: '2026.5', title: '숲속 작은 음악회', venue: '부산 북구' },
  { date: '2026.5', title: '경산 어린이날 큰 잔치', venue: '경산 (경북)' },
  { date: '2026.3', title: 'NC 다이노스 개막식 공연', venue: 'NC 다이노스 구장' },
];

// '2026.7.11' → 그날, '2026.8.8~9' → 8일 시작·9일 종료, '2026.5' → 그달 (월 단위는 월이 끝나야 '완료' 처리)
function schedDate(str, which = 'start') {
  const p = String(str).split('.');
  const y = Number(p[0]), m = Number(p[1]);
  if (!y || !m) return null;
  if (p.length >= 3) {
    const days = String(p[2]).split('~').map(Number);
    const day = which === 'end' ? days[days.length - 1] : days[0];
    return day ? new Date(y, m - 1, day) : null;
  }
  return which === 'end' ? new Date(y, m, 0) : new Date(y, m - 1, 1);
}

function schedStatus(s) {
  const d = schedDate(s.date, 'end');
  if (!d) return s.status || 'past';
  const endOfDay = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  return new Date() < endOfDay ? 'upcoming' : 'past';
}

// 실적 표의 '예정' 표시를 날짜 기준으로 자동 갱신 — 공연이 지나면 클래스를 손댈 필요 없음
function syncPerfTableStatus() {
  const now = new Date();
  document.querySelectorAll('.perf-table tbody tr').forEach(row => {
    if (row.classList.contains('year-header')) return;
    const end = schedDate(row.cells[0]?.textContent.trim(), 'end');
    if (!end) return;
    const past = now >= new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1);
    row.classList.toggle('perf-upcoming', !past);
  });
}

function renderSchedule() {
  const list = document.getElementById('scheduleList');
  if (!list) return;
  list.innerHTML = schedule.map(s => {
    const status = schedStatus(s);
    return `
    <div class="sched-row">
      <span class="sched-date">${s.date}</span>
      <span class="sched-title">${s.title}</span>
      <span class="sched-venue">${s.venue}</span>
      <span class="sched-badge ${status}">${status === 'upcoming' ? '예정' : '완료'}</span>
    </div>
  `;
  }).join('');
}

// ===== FILTER BUTTONS =====
function initFilters() {
  renderRep('all');
  document.querySelectorAll('.rep-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.rep-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderRep(btn.dataset.filter);
    });
  });
}

// ===== NAV SCROLL =====
function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  function setMenu(open) {
    links.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) links.scrollTop = 0;
  }
  toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  matchMedia('(max-width: 1080px)').addEventListener('change', () => {
    if (links.classList.contains('open')) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (!links.classList.contains('open')) return;
    if (e.key === 'Escape') { setMenu(false); toggle.focus(); }
    if (e.key !== 'Tab') return;
    const last = links.querySelector('.nav-cta');
    if (e.shiftKey && document.activeElement === toggle) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); toggle.focus(); }
  });
}

// ===== SUPABASE CLIENT (방명록·문의 공용) =====
let _sb = null;
function getSupabase() {
  if (!_sb && window.supabase) {
    _sb = window.supabase.createClient(
      'https://iwaeswhrysvcuopqeyia.supabase.co',
      'sb_publishable_AZWK-T5m0Q-dKOw4WeJ5Pw_uzyVrXA-'
    );
  }
  return _sb;
}

// ===== CONTACT FORM =====
function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = new FormData(form);
    const status = document.getElementById('inquiryStatus');
    if (data.get('hp_website')) return;
    const digits = data.get('phone').replace(/[^0-9]/g, '');
    if (digits.length < 7 || digits.length > 15) {
      status.textContent = '지역번호를 포함한 연락처를 확인해 주세요.';
      form.elements.phone.focus();
      return;
    }
    status.replaceChildren();
    for (const key of ['org', 'phone', 'message']) {
      if (!data.get(key).trim()) {
        status.textContent = '필수 항목에 내용을 입력해 주세요.';
        form.elements[key].focus();
        return;
      }
    }
    const btn = form.querySelector('button[type="submit"]');
    if (btn.disabled) return;
    btn.disabled = true;
    btn.textContent = '전송 중…';

    // 1) Supabase에 먼저 저장 — 메일 앱이 없어도 문의가 유실되지 않도록
    let saved = false;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const db = getSupabase();
      if (db) {
        const { error } = await db.from('inquiries').insert({
          org: data.get('org'),
          phone: data.get('phone'),
          email: data.get('email') || null,
          event_type: data.get('eventType'),
          event_date: data.get('eventDate') || null,
          venue: data.get('venue') || null,
          budget: data.get('budget') || null,
          message: data.get('message'),
        }).abortSignal(controller.signal);
        if (error?.code === 'PT429') {
          btn.disabled = false;
          btn.textContent = '다시 보내기';
          status.textContent = '같은 연락처로 여러 건의 문의가 접수됐습니다. 2분 뒤 다시 시도해 주세요.';
          return;
        }
        saved = !error;
      }
    } catch { saved = false; }
    finally { clearTimeout(timeout); }

    // 2) 기존 메일 채널도 그대로 유지
    const subject = encodeURIComponent(`[팀유즈 공연문의] ${data.get('org')} - ${data.get('eventType')}`);
    const body = encodeURIComponent(
`단체/성함: ${data.get('org')}
연락처: ${data.get('phone')}
이메일: ${data.get('email') || '—'}
행사 유형: ${data.get('eventType')}
행사 날짜: ${data.get('eventDate') || '미정'}
행사 장소: ${data.get('venue') || '—'}
예산 규모: ${data.get('budget') || '미정'}

문의 내용:
${data.get('message')}`
    );
    if (!saved) {
      const mail = document.createElement('a');
      mail.href = 'mailto:' + ['yuzevent','naver.com'].join('@') + '?subject=' + subject + '&body=' + body;
      mail.textContent = '이메일로 보내기';
      btn.disabled = false;
      btn.textContent = '다시 보내기';
      status.append('접수 여부를 확인하지 못했습니다. 다시 시도하거나 ', mail, '를 눌러 메일 앱에서 전송해 주세요.');
      return;
    }
    form.reset();
    form.style.display = 'none';
    const success = document.createElement('div');
    success.className = 'form-success visible';
    success.tabIndex = -1;
    success.innerHTML = '<h3>문의가 접수되었습니다</h3><p>영업일 기준 1~2일 내 답변드리겠습니다.<br>긴급 문의 <a href="tel:010-6668-2436">010-6668-2436</a></p>';
    form.parentNode.appendChild(success);
    success.focus();
  });
}

// ===== SCROLL REVEAL (간단) =====
function initReveal() {
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.id-card, .featured-card, .member-card, .program-card, .stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    obs.observe(el);
  });
}

// ===== PERF PHOTO MODAL =====
function keyboardButton(el) {
  el.tabIndex = 0;
  if (el.tagName !== 'TR') el.setAttribute('role', 'button');
  el.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
  });
}

function initPerfModal() {
  const overlay = document.getElementById('perfModal');
  const img     = document.getElementById('perfModalImg');
  const title   = document.getElementById('perfModalTitle');
  const counter = document.getElementById('perfModalCounter');
  const prev    = document.getElementById('perfModalPrev');
  const next    = document.getElementById('perfModalNext');
  const close   = document.getElementById('perfModalClose');
  if (!overlay) return;

  let imgs = [], idx = 0;

  function show(i) {
    idx = (i + imgs.length) % imgs.length;
    const n = String(idx_to_num(idx)).padStart(3, '0');
    img.src = `images/perf-imgs/img-${n}.jpg`;
    img.alt = title.textContent;
    counter.textContent = `${idx + 1} / ${imgs.length}`;
    prev.style.display = imgs.length > 1 ? '' : 'none';
    next.style.display = imgs.length > 1 ? '' : 'none';
  }

  function idx_to_num(i) { return imgs[i]; }

  let trigger;
  function open(imgNums, titleText, source) {
    trigger = source;
    imgs = imgNums;
    title.textContent = titleText;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    show(0);
    close.focus();
  }

  function closeModal() {
    overlay.classList.remove('open');
    trigger?.focus({ preventScroll: true });
    document.body.style.overflow = '';
  }

  close.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  prev.addEventListener('click', () => show(idx - 1));
  next.addEventListener('click', () => show(idx + 1));
  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') {
      const last = imgs.length > 1 ? next : close;
      if (e.shiftKey && document.activeElement === close) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); close.focus(); }
    }
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  document.querySelectorAll('.perf-table tbody tr[data-imgs]').forEach(row => {
    keyboardButton(row);
    row.addEventListener('click', () => {
      const nums = row.dataset.imgs.split(',').map(Number);
      const t = row.dataset.title || row.cells[1]?.textContent || '';
      open(nums, t, row);
    });
  });

  document.querySelectorAll('.gallery-item[data-imgs]').forEach(item => {
    keyboardButton(item);
    item.addEventListener('click', () => {
      const nums = item.dataset.imgs.split(',').map(Number);
      const t = item.dataset.title || '';
      open(nums, t, item);
    });
  });
}

// ===== TYPING ANIMATION (1) =====
function initTyping() {
  const el = document.getElementById('heroSub');
  if (!el) return;
  const phrases = [
    'CROSSOVER MUSIC PERFORMANCE',
    '뮤지컬 · 팝페라 · 실용음악',
    '무대에서 노는 걸 제일 좋아하는 팀',
    '대구 · 부산 · 경북 기반 6인 퍼포먼스',
  ];
  let pi = 0, ci = 0, deleting = false, paused = false;

  function tick() {
    if (paused) return;
    const phrase = phrases[pi];
    if (!deleting) {
      ci++;
      el.textContent = phrase.slice(0, ci);
      if (ci === phrase.length) {
        deleting = true; paused = true;
        setTimeout(() => { paused = false; tick(); }, 2200);
        return;
      }
      setTimeout(tick, 75);
    } else {
      ci--;
      el.textContent = phrase.slice(0, ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
      }
      setTimeout(tick, ci === 0 ? 300 : 38);
    }
  }
  setTimeout(tick, 800);
}

// ===== COUNT-UP ANIMATION (3) =====
function initCountUp() {
  const stats = document.querySelectorAll('.stat-num');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const raw = el.textContent.trim();
      const hasPlus = raw.endsWith('+');
      const target = parseInt(raw);
      if (isNaN(target)) return;
      const duration = 1400, step = 16;
      let start = 0;
      const inc = target / (duration / step);
      const timer = setInterval(() => {
        start += inc;
        if (start >= target) {
          el.textContent = target + (hasPlus ? '+' : '');
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(start) + (hasPlus ? '+' : '');
        }
      }, step);
      obs.unobserve(el);
    });
  }, { threshold: 0.6 });
  stats.forEach(s => obs.observe(s));
}

// ===== PARTICLES (4) =====
function initParticles() {
  const canvas = document.getElementById('heroParticles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.4,
    dx: (Math.random() - 0.5) * 0.35,
    dy: -(Math.random() * 0.45 + 0.15),
    alpha: Math.random() * 0.45 + 0.15,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(168,216,240,${p.alpha})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.y < -4) { p.y = canvas.height + 4; p.x = Math.random() * canvas.width; }
      if (p.x < -4) p.x = canvas.width + 4;
      if (p.x > canvas.width + 4) p.x = -4;
    });
    requestAnimationFrame(draw);
  }
  draw();
}

// ===== STAR ANIMATION (20) =====
function initStarAnimation() {
  const cards = document.querySelectorAll('.review-card');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const stars = entry.target.querySelectorAll('.review-stars span');
      stars.forEach((star, i) => {
        setTimeout(() => star.classList.add('lit'), i * 130 + 250);
      });
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.3 });
  cards.forEach(c => obs.observe(c));
}

// ===== MEMBER FLIP (touch 대응) (15) =====
function initMemberFlip() {
  document.querySelectorAll('.member-card').forEach(card => {
    keyboardButton(card);
    function syncCard() {
      const back = card.classList.contains('flipped');
      card.setAttribute('aria-pressed', String(back));
      card.querySelector('.member-front').setAttribute('aria-hidden', String(back));
      card.querySelector('.member-back').setAttribute('aria-hidden', String(!back));
    }
    syncCard();
    card.addEventListener('click', () => { card.classList.toggle('flipped'); syncCard(); });
  });
}

// ===== COUNTDOWN =====
// schedule 배열에서 아직 지나지 않은 가장 가까운 공연(일 단위 날짜만)을 자동으로 골라 표시.
// 예정 공연이 없으면 배너를 숨긴다 — 데이터는 schedule만 고치면 됨.
function initCountdown() {
  const banner = document.getElementById('countdownBanner');
  if (!banner) return;

  const now = new Date();
  const next = schedule
    .filter(s => String(s.date).split('.').length >= 3)
    .map(s => ({ ...s, d: schedDate(s.date), end: schedDate(s.date, 'end') }))
    .filter(s => s.d && s.end && now < new Date(s.end.getFullYear(), s.end.getMonth(), s.end.getDate() + 1))
    .sort((a, b) => a.d - b.d)[0];

  if (!next) { banner.style.display = 'none'; return; }

  const titleEl = banner.querySelector('.cd-title');
  if (titleEl) titleEl.textContent = `${next.date} · ${next.title}`;

  const els = {
    days:  document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    mins:  document.getElementById('cdMins'),
    secs:  document.getElementById('cdSecs'),
  };
  if (!els.days) return;

  const target = next.d;
  const dayEnd = new Date(next.end.getFullYear(), next.end.getMonth(), next.end.getDate() + 1);

  function tick() {
    const t = new Date();
    if (t >= dayEnd) { banner.style.display = 'none'; return; }
    const diff = target - t;
    if (diff <= 0) {
      banner.innerHTML = `<div class="countdown-inner"><span style="font-size:18px;font-weight:700;color:white">🎉 오늘 공연 날! ${next.title}</span></div>`;
      return;
    }
    els.days.textContent  = String(Math.floor(diff / 86400000)).padStart(2, '0');
    els.hours.textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    els.mins.textContent  = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    els.secs.textContent  = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);
}

// ===== GUESTBOOK (Supabase) =====
function initGuestbook() {
  const form = document.getElementById('guestbookForm');
  const list = document.getElementById('guestbookList');
  if (!form || !list) return;

  const db = getSupabase();
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  form.after(status);
  if (!db) {
    list.textContent = '방명록에 연결하지 못했습니다. 새로고침해 주세요.';
    form.style.display = 'none';
    return;
  }

  function esc(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function fmtDate(iso) {
    const d = new Date(iso);
    return `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`;
  }
  function renderEntries(entries) {
    if (!entries || !entries.length) {
      list.innerHTML = '<div class="gb-empty">아직 방명록이 비어있어요. 첫 번째 응원 메시지를 남겨주세요! 💙</div>';
      return;
    }
    list.innerHTML = entries.map(e => `
      <div class="gb-item">
        <div class="gb-avatar">${esc(e.name.charAt(0).toUpperCase())}</div>
        <div>
          <div class="gb-name">${esc(e.name)}</div>
          <div class="gb-msg">${esc(e.message)}</div>
          <div class="gb-date">${fmtDate(e.created_at)}</div>
        </div>
      </div>
    `).join('');
  }

  async function loadMessages() {
    list.innerHTML = '<div class="gb-empty">불러오는 중…</div>';
    const { data, error } = await db
      .from('guestbook')
      .select('name,message,created_at')
      .order('created_at', { ascending: false })
      .limit(50);
    if (error) {
      list.innerHTML = '<div class="gb-empty">⚠ 메시지를 불러오지 못했어요. 잠시 후 새로고침해주세요.</div>';
      return;
    }
    renderEntries(data);
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    // honeypot
    if (form.querySelector('[name="hp_website"]').value) return;
    // rate limit: 30초 쿨다운
    let lastSubmit = 0;
    try { lastSubmit = Number(localStorage.getItem('gb_last')); } catch {}
    if (Date.now() - lastSubmit < 30000) {
      status.textContent = '메시지는 30초 간격으로 남길 수 있습니다.';
      return;
    }
    const name    = document.getElementById('gbName').value.trim();
    const message = document.getElementById('gbMessage').value.trim();
    if (!name || !message) return;
    const btn = form.querySelector('button[type="submit"]');
    if (btn.disabled) return;
    btn.disabled = true;
    btn.textContent = '저장 중…';
    status.textContent = '';
    try {
      const { error } = await db.from('guestbook').insert({ name, message });
      if (error) throw error;
      try { localStorage.setItem('gb_last', Date.now()); } catch {}
      form.reset();
      status.textContent = '응원 메시지를 남겼습니다.';
      loadMessages();
    } catch (error) {
      status.textContent = error?.code === 'PT429'
        ? '같은 메시지가 연속으로 등록됐습니다. 2분 뒤 다시 시도해 주세요.'
        : '저장하지 못했습니다. 잠시 후 다시 시도해 주세요.';
    } finally {
      btn.disabled = false;
      btn.textContent = '남기기';
    }
  });

  // 실시간 업데이트 — 다른 방문자가 남기면 즉시 반영
  db.channel('guestbook_realtime')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'guestbook' }, loadMessages)
    .subscribe();

  loadMessages();
}

// ===== INIT =====
// ===== SCROLL TO TOP =====
function initScrollTop() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initEmailLinks() {
  document.querySelectorAll('.email-link').forEach(a => {
    const addr = a.dataset.u + '@' + a.dataset.d;
    a.querySelector('.email-display').textContent = addr;
    a.addEventListener('click', e => {
      e.preventDefault();
      window.location.href = 'mailto:' + addr;
    });
  });
}

// ===== NAVER BLOG FEED =====
function initNaverBlogFeed() {
  const grid = document.getElementById('blogGrid');
  if (!grid) return;
  const rssUrl = encodeURIComponent('https://rss.blog.naver.com/yuzevent.xml');
  // rss2json 무료 플랜은 count 파라미터를 지원하지 않음 — 전체 응답에서 3개만 사용
  fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`)
    .then(r => r.json())
    .then(data => {
      if (data.status !== 'ok' || !data.items?.length) throw new Error();
      const posts = document.createDocumentFragment();
      for (const item of data.items.slice(0, 3)) {
        let url;
        try { url = new URL(item.link); } catch { continue; }
        if (url.protocol !== 'https:' || !['blog.naver.com','m.blog.naver.com'].includes(url.hostname)
            || url.username || url.password || url.port) continue;
        const html = String(item.content || item.description || '');
        const card = document.createElement('a');
        card.className = 'blog-card';
        card.href = url.href;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
        card.innerHTML = '<div class="blog-card-thumb"><div class="blog-card-thumb-ph">📝</div></div><div class="blog-card-body"><h4></h4><p></p><div class="blog-card-date"></div></div>';
        card.querySelector('h4').textContent = item.title || '공연 후기';
        card.querySelector('p').textContent = html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().slice(0,120);
        card.querySelector('.blog-card-date').textContent = String(item.pubDate || '').split(' ')[0].replace(/-/g,'.');
        const thumb = html.match(/<img[^>]+src=["']([^"']+)/i)?.[1] || item.thumbnail;
        if (/^https:\/\/[\w.-]+\.pstatic\.net\//i.test(thumb)) {
          const img = new Image();
          img.loading = 'lazy';
          img.alt = '';
          img.referrerPolicy = 'no-referrer';
          img.onerror = () => img.remove();
          img.src = thumb.replace(/&amp;/g, '&');
          card.firstElementChild.append(img);
        }
        posts.append(card);
      }
      if (!posts.childElementCount) throw new Error();
      grid.replaceChildren(posts);
    })
    .catch(() => { grid.style.display = 'none'; });
}

// ===== 긴 목록 접기 (일정 · 실적 · 레퍼토리) =====
// 처음에는 일부만 보여 주고 [전체 보기] 버튼으로 펼침 — 페이지가 끝없이 길어지는 것 방지
function initFolds() {
  const targets = [
    { sel: '#scheduleList',    h: 560, label: '공연 일정' },
    { sel: '.perf-table-wrap', h: 620, label: '공연 실적' },
    { sel: '#repGrid',         h: 520, label: '레퍼토리' }
  ];
  targets.forEach(({ sel, h, label }) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.classList.add('fold');
    el.style.setProperty('--fold-h', h + 'px');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fold-btn';
    el.insertAdjacentElement('afterend', btn);

    let open = false;
    const sync = () => {
      const need = el.scrollHeight > h + 120;   // 조금만 넘치면 접지 않음
      btn.hidden = !need;
      el.classList.toggle('is-folded', need && !open);
      btn.textContent = open ? '접기' : label + ' 전체 보기';
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => {
      open = !open;
      sync();
      if (!open) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
    // 레퍼토리 필터처럼 내용이 바뀌면 다시 계산
    new MutationObserver(sync).observe(el, { childList: true });
    window.addEventListener('resize', sync);
    sync();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initFilters();
  renderSchedule();
  syncPerfTableStatus();
  initFolds();
  initForm();
  initReveal();
  initPerfModal();
  initCountdown();
  initGuestbook();
  initScrollTop();
  initCountUp();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    initTyping();
    initParticles();
  }
  initStarAnimation();
  initMemberFlip();
  initEmailLinks();
  initNaverBlogFeed();
});
