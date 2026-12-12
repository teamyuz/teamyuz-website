// ============================================================
//  굿즈 주문서 (2026-12 겨울 굿즈부터)
//
//  [주문하기] → 주문서(성함·휴대폰·주소·상세주소·옵션) 필수 입력
//  → Supabase goods_orders 에 먼저 저장 → 저장돼야만 페이앱 결제로 이동
//  페이앱 결제창에 붙여넣을 주소·메모 문구를 복사 버튼으로 제공
//
//  버튼: <button data-order="hoodie">  (상품 id는 아래 ORDER_PRODUCTS 키)
//  필요 스크립트: supabase-js (CDN) → goods-order.js
// ============================================================
const ORDER_SB_URL = 'https://iwaeswhrysvcuopqeyia.supabase.co';
const ORDER_SB_KEY = 'sb_publishable_AZWK-T5m0Q-dKOw4WeJ5Pw_uzyVrXA-';
const SHIP = 3500;
// 판매 오픈 시각 — 이 시각 전에는 버튼이 '오픈 예정'으로 잠기고 타이머가 돌아감. 시각이 되면 자동으로 열림
const ORDER_OPEN_AT = new Date('2026-12-11T19:00:00+09:00');
const ORDER_OPEN = Date.now() >= ORDER_OPEN_AT;
const SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'];

const ORDER_PRODUCTS = {
  hoodie: {
    name: 'TEAM YUZ 로고 기모 후드집업', unit: 48000, max: 3,
    url: 'https://www.payapp.kr/L/z4pI1F',
    opts: { '색상': ['블랙', '모쿠그레이', '다크브라운'], '사이즈': SIZES },
    soldOut: { '블랙': ['M', 'L'], '모쿠그레이': ['L'] }
  },
  sweat: {
    name: 'TEAM YUZ 로고 기모 맨투맨', unit: 39000, max: 3,
    url: 'https://www.payapp.kr/L/z4pI23',
    opts: { '색상': ['네이비', '모쿠그레이'], '사이즈': SIZES }
  },
  weekly: {
    name: '2027 TEAM YUZ 위클리 다이어리', unit: 24000, max: 3,
    url: 'https://www.payapp.kr/L/z4pI3D',
    opts: { '표지 색상': ['밀키블루', '클래식 블루'] }
  },
  monthly: {
    name: '2027 TEAM YUZ 먼슬리 다이어리', unit: 22000, max: 3,
    url: 'https://www.payapp.kr/L/z4pI5A',
    opts: { '표지 색상': ['밀키블루', '클래식 블루'] }
  },
  bag: {
    name: 'TEAM YUZ 로고 짐색', unit: 19000, max: 5,
    url: 'https://www.payapp.kr/L/z4n2ZD'
  },
  hoodieSet: {
    name: '후드집업 + 짐색 세트', fixed: 70500, max: 1,
    url: 'https://www.payapp.kr/L/z4pI68',
    opts: { '집업 색상': ['블랙', '모쿠그레이', '다크브라운'], '집업 사이즈': SIZES },
    soldOut: { '블랙': ['M', 'L'], '모쿠그레이': ['L'] }
  },
  sweatSet: {
    name: '후드집업 + 맨투맨 세트 (세트 할인 3,000원)', fixed: 87500, max: 1,
    url: 'https://www.payapp.kr/L/z4pIaC',
    opts: { '집업 색상': ['블랙', '모쿠그레이', '다크브라운'], '집업 사이즈': SIZES, '맨투맨 색상': ['네이비', '모쿠그레이'], '맨투맨 사이즈': SIZES },
    soldOut: { '블랙': ['M', 'L'], '모쿠그레이': ['L'] }
  },
  diarySet: {
    name: '다이어리 세트 (위클리 + 먼슬리)', fixed: 49500, max: 1,
    url: 'https://www.payapp.kr/L/z4pI76',
    opts: { '위클리 표지 색상': ['밀키블루', '클래식 블루'], '먼슬리 표지 색상': ['밀키블루', '클래식 블루'] }
  }
};

const won = n => n.toLocaleString('ko-KR') + '원';
const unitWord = id => (id === 'hoodie' || id === 'sweat') ? '벌' : (id === 'weekly' || id === 'monthly') ? '권' : '개';
const amountOf = (p, qty) => p.fixed ? p.fixed : p.unit * qty + SHIP;

function orderCode() {
  const d = new Date();
  const ymd = String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  const rnd = crypto.getRandomValues(new Uint32Array(1))[0].toString(36).padStart(7, '0').toUpperCase();
  return 'YUZ' + ymd + '-' + rnd;
}

let _orderSb = null;
function orderDb() {
  if (!_orderSb && window.supabase) _orderSb = window.supabase.createClient(ORDER_SB_URL, ORDER_SB_KEY);
  return _orderSb;
}

// 다음(카카오) 우편번호 — 필요할 때만 불러오기
function loadPostcode() {
  if (window.daum && window.daum.Postcode) return Promise.resolve();
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
    s.onload = res; s.onerror = rej;
    document.head.appendChild(s);
  });
}

function buildModal() {
  const m = document.createElement('div');
  m.className = 'order-modal';
  m.id = 'orderModal';
  m.hidden = true;
  m.innerHTML = `
  <div class="order-bg" data-order-close></div>
  <div class="order-box" role="dialog" aria-modal="true" aria-labelledby="orderTitle">
    <form class="order-form" id="orderForm" novalidate>
      <h2 class="order-title" id="orderTitle">주문서 작성</h2>
      <p class="order-product" id="orderProduct"></p>

      <div class="order-field" id="orderQtyWrap">
        <label for="orderQty">수량</label>
        <select id="orderQty"></select>
      </div>
      <div id="orderOpts"></div>

      <h3 class="order-sub">받는 분 정보 <span>모두 필수</span></h3>
      <div class="order-field">
        <label for="orderName">받는 분 성함</label>
        <input id="orderName" maxlength="100" autocomplete="name" placeholder="홍길동" required />
      </div>
      <div class="order-field">
        <label for="orderPhone">휴대폰 번호</label>
        <input id="orderPhone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="010-1234-5678" required />
        <p class="order-hint">결제할 때도 이 번호를 입력해 주세요.</p>
      </div>
      <div class="order-field">
        <label>주소</label>
        <div class="order-addr-row">
          <input id="orderZip" placeholder="우편번호" readonly required />
          <button type="button" class="order-addr-btn" id="orderAddrBtn">주소 검색</button>
        </div>
        <input id="orderAddr" placeholder="주소 검색 버튼을 눌러 주세요" readonly required />
        <div class="order-postcode" id="orderPostcode" hidden></div>
        <input id="orderDetail" maxlength="500" placeholder="상세주소 (동·호수 / 단독주택이면 '단독주택')" required />
      </div>

      <label class="order-agree"><input type="checkbox" id="orderAgreeCustom" required />
        <span>주문 확인 후 제작하는 <strong>주문제작 상품</strong>이라 제작이 시작되면 단순 변심 취소·반품이 어렵다는 점을 확인했습니다. (상품 하자·오배송은 교환·환불)</span></label>
      <label class="order-agree"><input type="checkbox" id="orderAgreePrivacy" required />
        <span>주문 처리·배송을 위해 성함·휴대폰·주소를 수집·이용하는 데 동의합니다. (전자상거래법에 따라 거래 종료 후 5년 보관) <a href="/privacy/" target="_blank" rel="noopener">개인정보처리방침</a></span></label>

      <p class="order-error" id="orderError" role="alert"></p>
      <div class="order-total"><span>결제 금액</span><strong id="orderAmount"></strong></div>
      <div class="order-actions">
        <button type="submit" class="btn btn-primary order-go" id="orderSubmit">주문서 저장하고 결제하기</button>
        <button type="button" class="order-close" data-order-close>닫기</button>
      </div>
    </form>

    <div class="order-done" id="orderDone" hidden>
      <h2 class="order-title">주문서가 저장되었어요</h2>
      <p class="order-code">주문번호 <strong id="doneCode"></strong></p>
      <p class="order-lead">다음 결제 화면에서 아래처럼 입력해 주세요.</p>
      <ol class="order-steps">
        <li><span>①</span><div>금액 선택: <strong id="doneAmount"></strong></div></li>
        <li><span>②</span><div>휴대폰: <strong id="donePhone"></strong></div></li>
        <li><span>③</span><div>[주소] 칸에 붙여넣기
          <pre id="doneAddr"></pre><button type="button" class="order-copy" data-copy="doneAddr">주소 복사</button></div></li>
        <li id="doneMemoRow"><span>④</span><div>[메모] 칸에 붙여넣기
          <pre id="doneMemo"></pre><button type="button" class="order-copy" data-copy="doneMemo">메모 복사</button></div></li>
      </ol>
      <p class="order-warn">주문서는 이미 저장돼서, 결제창 입력이 조금 달라도 주문번호로 확인해 드려요.</p>
      <div class="order-actions">
        <button type="button" class="btn btn-primary order-go" id="orderPay">결제하러 가기</button>
        <button type="button" class="order-close" data-order-close>닫기</button>
      </div>
    </div>
  </div>`;
  document.body.appendChild(m);
  return m;
}

function initGoodsOrderForm() {
  const btns = document.querySelectorAll('[data-order]');
  if (!btns.length) return;
  const modal = buildModal();
  const $ = id => modal.querySelector('#' + id);
  const form = $('orderForm'), done = $('orderDone');
  let cur = null, pid = null, payUrl = null, lastFocus = null;

  function optRow(i, p) {
    if (!p.opts) return '';
    const keys = Object.keys(p.opts);
    const head = p.max > 1 ? `<p class="order-opt-head">${i + 1}번째</p>` : '';
    return `<div class="order-opt" data-i="${i}">${head}${keys.map(k => `
      <div class="order-field"><label>${k}</label>
        <select data-opt="${k}" required><option value="">선택해 주세요</option>
          ${p.opts[k].map(v => `<option value="${v}">${v}</option>`).join('')}</select></div>`).join('')}</div>`;
  }

  function syncSoldOut() {
    if (!cur.soldOut) return;
    modal.querySelectorAll('.order-opt').forEach(row => {
      const sels = row.querySelectorAll('select');
      const color = sels[0].value, sizeSel = sels[1];
      [...sizeSel.options].forEach(o => {
        const out = !!(cur.soldOut[color] && cur.soldOut[color].includes(o.value));
        o.disabled = out;
        o.textContent = o.value ? o.value + (out ? ' (품절)' : '') : '선택해 주세요';
        if (out && sizeSel.value === o.value) sizeSel.value = '';
      });
    });
  }

  function renderOpts() {
    const qty = Number($('orderQty').value || 1);
    $('orderOpts').innerHTML = Array.from({ length: qty }, (_, i) => optRow(i, cur)).join('');
    modal.querySelectorAll('.order-opt select').forEach(s => s.addEventListener('change', syncSoldOut));
    syncSoldOut();
    $('orderAmount').textContent = won(amountOf(cur, qty)) + (cur.fixed ? '' : ` (배송비 ${won(SHIP)} 포함)`);
  }

  function open(id) {
    pid = id; cur = ORDER_PRODUCTS[id];
    if (!cur) return;
    payUrl = null;
    lastFocus = document.activeElement;
    form.hidden = false; done.hidden = true;
    form.reset();
    $('orderError').textContent = '';
    $('orderPostcode').hidden = true;
    $('orderProduct').textContent = cur.name;
    $('orderQtyWrap').hidden = cur.max <= 1;
    $('orderQty').innerHTML = Array.from({ length: cur.max }, (_, i) =>
      `<option value="${i + 1}">${i + 1}${unitWord(pid)} · ${won(amountOf(cur, i + 1))}</option>`).join('');
    renderOpts();
    modal.hidden = false;
    document.body.classList.add('pay-confirm-open');
    $('orderName').focus();
  }

  function close() {
    if ($('orderSubmit').disabled) return;
    payUrl = null;
    form.reset();
    ['doneAddr','donePhone','doneMemo','doneCode','doneAmount'].forEach(id => $(id).textContent = '');
    $('orderPostcode').replaceChildren();
    modal.hidden = true;
    document.body.classList.remove('pay-confirm-open');
    if (lastFocus) lastFocus.focus();
  }

  $('orderQty').addEventListener('change', renderOpts);
  modal.querySelectorAll('[data-order-close]').forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (!modal.hidden && e.key === 'Escape') close(); });

  // 휴대폰 자동 하이픈
  $('orderPhone').addEventListener('input', e => {
    const d = e.target.value.replace(/\D/g, '').slice(0, 11);
    e.target.value = d.length < 4 ? d : d.length < 8 ? `${d.slice(0, 3)}-${d.slice(3)}`
      : `${d.slice(0, 3)}-${d.slice(3, d.length - 4)}-${d.slice(-4)}`;
  });

  // 주소 검색 (모달 안에 펼침 — 모바일 팝업 차단 방지)
  $('orderAddrBtn').addEventListener('click', async () => {
    const box = $('orderPostcode');
    try { await loadPostcode(); if (!window.daum?.Postcode) throw new Error(); } catch { $('orderError').textContent = '주소 검색을 불러오지 못했어요. 잠시 후 다시 눌러 주세요.'; return; }
    box.hidden = false; box.innerHTML = '';
    new window.daum.Postcode({
      oncomplete: d => {
        $('orderZip').value = d.zonecode;
        $('orderAddr').value = d.roadAddress || d.jibunAddress;
        box.hidden = true;
        $('orderDetail').focus();
      },
      width: '100%', height: '100%'
    }).embed(box);
  });
  $('orderAddr').addEventListener('click', () => $('orderAddrBtn').click());
  $('orderZip').addEventListener('click', () => $('orderAddrBtn').click());

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!ORDER_OPEN || !cur || modal.hidden || form.hidden || $('orderSubmit').disabled) return;
    const err = $('orderError');
    const name = $('orderName').value.trim();
    const phone = $('orderPhone').value.trim();
    const zip = $('orderZip').value.trim();
    const addr = $('orderAddr').value.trim();
    const detail = $('orderDetail').value.trim();
    const qty = Number($('orderQty').value || 1);
    const sels = [...modal.querySelectorAll('.order-opt select')];

    const fail = (msg, el) => { err.textContent = msg; if (el) el.focus(); };
    if (!Number.isInteger(qty) || qty < 1 || qty > cur.max) return fail("수량을 다시 선택해 주세요.");
    if (sels.some(s => !s.value)) return fail('색상과 사이즈를 모두 골라 주세요.', sels.find(s => !s.value));
    if (name.length < 2) return fail('받는 분 성함을 적어 주세요.', $('orderName'));
    if (!/^01[016789]-?\d{3,4}-?\d{4}$/.test(phone)) return fail('휴대폰 번호를 정확히 적어 주세요. (예: 010-1234-5678)', $('orderPhone'));
    if (zip.length !== 5 || !addr) return fail('[주소 검색]을 눌러 주소를 선택해 주세요.', $('orderAddrBtn'));
    if (!detail) return fail('상세주소(동·호수)를 적어 주세요. 단독주택이면 "단독주택"이라고 적어 주세요.', $('orderDetail'));
    if (!$('orderAgreeCustom').checked) return fail('주문제작 상품 안내에 동의해 주세요.', $('orderAgreeCustom'));
    if (!$('orderAgreePrivacy').checked) return fail('개인정보 수집에 동의해 주세요.', $('orderAgreePrivacy'));

    const options = [...modal.querySelectorAll('.order-opt')].map(row =>
      [...row.querySelectorAll('select')].map(s => s.value).join(' ')).join(', ');
    const code = orderCode();
    const amount = amountOf(cur, qty);

    const btn = $('orderSubmit');
    btn.disabled = true; btn.textContent = '저장 중…'; err.textContent = '';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const db = orderDb();
      if (!db) throw new Error('no db');
      const { error } = await db.from('goods_orders').insert({
        order_code: code, product: pid, product_name: cur.name, options: options || null,
        qty, amount, name, phone, zipcode: zip, address: addr, address_detail: detail,
        agree_custom: true, agree_privacy: true
      }).abortSignal(controller.signal);
      if (error) throw error;
    } catch (error) {
      btn.disabled = false; btn.textContent = '주문서 저장하고 결제하기';
      if (error?.code === 'PT429') return fail('주문서가 연속으로 접수됐습니다. 이전 주문을 확인하고 2분 후 다시 시도해 주세요.');
      return fail('주문서를 저장하지 못했어요. 잠시 후 다시 시도하시거나 인스타그램 @team_yuz_ 로 알려 주세요.');
    } finally { clearTimeout(timeout); }
    btn.disabled = false; btn.textContent = '주문서 저장하고 결제하기';

    $('doneCode').textContent = code;
    $('doneAmount').textContent = won(amount) + (cur.max > 1 ? ` (${qty}${unitWord(pid)})` : '');
    $('donePhone').textContent = phone;
    $('doneAddr').textContent = `${name} / (${zip}) ${addr}, ${detail}`;
    $('doneMemo').textContent = `${code}${options ? ' / ' + options : ''}`;
    payUrl = cur.url;
    form.hidden = true; done.hidden = false;
    $('orderPay').focus();
  });

  modal.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const t = $(b.dataset.copy).textContent;
    try { await navigator.clipboard.writeText(t); b.textContent = '복사됨 ✓'; }
    catch { b.textContent = '길게 눌러 복사해 주세요'; }
    setTimeout(() => { b.textContent = b.dataset.copy === 'doneAddr' ? '주소 복사' : '메모 복사'; }, 2000);
  }));

  $('orderPay').addEventListener('click', () => { if (payUrl) window.open(payUrl, '_blank', 'noopener'); });

  if (!ORDER_OPEN) {
    btns.forEach(b => { b.disabled = true; b.classList.add('is-soon'); b.textContent = '오픈 예정이에요'; });
    return;
  }
  document.querySelectorAll('[data-open-soon]').forEach(el => el.hidden = true);
  btns.forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(b.dataset.order); }));
}

// 오픈 카운트다운 — [data-order-cd] 안의 .gcd-hours/.gcd-mins/.gcd-secs 를 채움
// 오픈 시각이 되면 새로고침해서 주문 버튼을 엶
function initOrderCountdown() {
  const boxes = document.querySelectorAll('[data-order-cd]');
  if (!boxes.length) return;
  if (ORDER_OPEN) { boxes.forEach(b => b.hidden = true); return; }
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    const diff = ORDER_OPEN_AT - Date.now();
    if (diff <= 0) { location.reload(); return; }
    boxes.forEach(b => {
      b.querySelector('.gcd-hours').textContent = pad(Math.floor(diff / 3600000));
      b.querySelector('.gcd-mins').textContent = pad(Math.floor(diff % 3600000 / 60000));
      b.querySelector('.gcd-secs').textContent = pad(Math.floor(diff % 60000 / 1000));
    });
  };
  tick();
  setInterval(tick, 1000);
}

document.addEventListener('DOMContentLoaded', initGoodsOrderForm);
document.addEventListener('DOMContentLoaded', initOrderCountdown);
