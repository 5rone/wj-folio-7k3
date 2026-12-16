/* 사이트 내용 (index.html 에서 사용) */
const SITE = {
  name: 'WONJEONG',
  email: 'dnjswjd0502@naver.com',

  // 함께 일한 브랜드 로고 (logos 폴더) · h = PC 로고 높이(px)
  clients: [
    { name: "Kiehl's", img: 'logos/logo01.png', h: 56 },
    { name: "LG", img: 'logos/logo02.png', h: 52 },
    { name: "Samsung", img: 'logos/logo03.png', h: 45 },
    { name: "Courtyard by Marriott", img: 'logos/logo04.png', h: 31 },
    { name: "Air Busan", img: 'logos/logo05.png', h: 44 },
    { name: "POSCO International", img: 'logos/logo06.png', h: 40 },
    { name: "한화정밀기계", img: 'logos/logo07.png', h: 37 },
    { name: "삼성생명", img: 'logos/logo08.png', h: 45 },
    { name: "Next Study", img: 'logos/logo09.png', h: 30 },
    { name: "영신디엔씨", img: 'logos/logo11.png', h: 39 },
    { name: "Pablo Air", img: 'logos/logo12.png', h: 35 },
    { name: "kt", img: 'logos/logo13.png', h: 58 },
    { name: "JW중외제약", img: 'logos/logo14.png', h: 42 },
    { name: "당신의 포레스트", img: 'logos/logo15.png', h: 43 },
    { name: "grow V", img: 'logos/logo16.png', h: 39 },
    { name: "신협", img: 'logos/logo17.png', h: 44 }
  ],
};

/* 작업 목록 (위에서부터 순서대로)
   name 이름 · types 배지 · desc 설명 · img 썸네일 · detailImg 세로로 긴 상세 이미지 · bg 여백 색 · link 주소 */
const PROJECTS = [
  { name: '차량 종합관리 플랫폼', types: ['일반 APP', '협력업체 WEB', '기업/교회 WEB', 'ADMIN'],
    desc: '정비 서비스와 업체를 골라 예약하고 부품을 구매합니다. 정비소 예약 연동과 교회 기부금 캐시백 기능을 함께 담았습니다.',
    img: 'images/works/1_01ji.jpg?v=20261216230823', detailImg: 'images/works/1_01ji_s.jpg?v=20261216232818', bg: '#f0f1f3', link: '#' },
  { name: '은행 회원 전용 혜택 플랫폼', types: ['APP', 'ADMIN'],
    desc: '은행 회원 전용 퍼실리티를 결제하고 예약합니다. 이용할수록 쌓이는 베네핏으로 원하는 시설을 먼저 예약할 수 있습니다.',
    img: 'images/works/1_02sin.jpg?v=20261216230823', detailImg: 'images/works/1_02sin_s.jpg?v=20261216230823', bg: '#ecf7fd', link: '#' },
  { name: '프로필 기반 매칭 앱', types: ['APP', 'ADMIN'],
    desc: '프로필 정보로 서로 맞는 사람을 연결합니다. 얼굴 인증으로 신뢰를 높이고, 활동 포인트를 환전해 수익으로 바꿀 수 있습니다.',
    img: 'images/works/1_03fl.jpg?v=20261216230823', detailImg: 'images/works/1_03fl_s.jpg?v=20261216230823', bg: '#fafdff', link: '#' },
  { name: '렌터카 배차·계약 관리', types: ['APP', '업체/지점 WEB', 'ADMIN'],
    desc: '렌터카 계약서 작성과 일반렌트·보험대차 배차를 한 곳에서 처리합니다. 차량 현황은 실시간으로 확인할 수 있습니다.',
    img: 'images/works/1_04op.jpg?v=20261216230823', detailImg: 'images/works/1_04op_s.jpg?v=20261217053757', bg: '#f4f4f4', link: '#' },
  { name: '항공사 제휴 여행 커머스', types: ['APP', '판매자 WEB', 'ADMIN'],
    desc: '항공사와 제휴한 여행 상품을 사고팝니다. 같은 항공사를 이용하는 근처 이용객을 찾아 바로 채팅할 수 있습니다.',
    img: 'images/works/1_05as.jpg?v=20261216230823', detailImg: 'images/works/1_05as_s.jpg?v=20261216230823', bg: '#f1f7ff', link: '#' },
  { name: '무인 운동공간 예약 앱', types: ['APP', '공간대여/트레이너 WEB', 'ADMIN'],
    desc: '프라이빗 운동 공간을 예약하고 트레이너를 매칭합니다. 운동노트로 매일의 운동 기록을 남기고 관리할 수 있습니다.',
    img: 'images/works/1_06sol.jpg?v=20261216230823', detailImg: 'images/works/1_06sol_s.jpg?v=20261216230823', bg: '#ececec', link: '#' },
];

/* 대표 프로젝트 (06) — PROJECTS 와 같은 항목 + features: [['제목', '설명'], ...] */
const FEATURED = [
  { name: '제약회사 포털 ERP Modules', types: ['WEB', 'APP', 'ADMIN'], img: 'images/jw.jpg', link: '#',
    desc: '세포주/조직병리 관리, 연구기기 예약·등록 관리, 연구데이터 AI 등 개별 모듈을 하나의 포털 도메인으로 묶는 통합 플랫폼',
    features: [
      ['통합 포털 홈과 모듈 접근 제어', '포털 도메인으로 로그인하면 홈에서 각 모듈로 이동할 수 있습니다. 권한이 없는 모듈은 접근 차단 알럿을 띄우고, 최고관리자가 사용자별 모듈 권한을 부여합니다.'],
      ['연구기기 등록과 관리', '구매자 정보, 관리부서, 관리담당자, 사용부서, 점검주기를 등록합니다. 점검예정일 전 메일 알림과 엑셀 업로드·다운로드, 일괄 수정으로 많은 기기를 한 번에 관리합니다.'],
      ['연구기기 사용예약 (웹·모바일)', '사용부서 소속 사용자는 바로 사용하고, 그 외 부서는 관리담당자 승인 후 사용하도록 했습니다. 기기에 부착한 QR 코드를 스캔하면 모바일 웹에서도 예약할 수 있습니다.'],
      ['예약 승인과 내 예약 현황', '관리담당자 중 한 명이라도 승인하면 예약이 확정되고, 반려 시에는 사유를 입력하도록 했습니다. 사용자는 내 예약 현황에서 신청을 취소하거나 사용을 종료할 수 있습니다.'],
      ['기기 이력관리와 운영자 권한 설정', '기기별 사용이력과 관리이력을 확인하고, 관리이력은 파일을 첨부해 등록·다운로드할 수 있습니다. 운영자는 메뉴별 읽기·쓰기 권한을 체크박스로 설정하고 엑셀로 내려받을 수 있습니다.'],
    ] },
  { name: '선박 기계 물류 회사 ERP · 재고관리/배송앱', types: ['WEB', 'APP'], img: 'images/wy.jpg', link: '#',
    desc: '기초관리, 영업관리, 자재관리, 경영통계 등 기업 운영의 핵심 영역을 통합 관리하는 ERP 솔루션',
    features: [
      ['OCR 인식 및 M/L 기반 견적 작성', '다른 양식의 견적의뢰서를 OCR로 인식해 의뢰 내용을 텍스트로 추출합니다. 추출한 내역으로 기존 등록 정보를 불러오거나 가공해 견적서를 작성합니다.'],
      ['개인·공유·업체 일정 캘린더', '개인 일정과 팀에 공유하는 일정을 캘린더에 등록하고 관리합니다. 업체 수주가 등록되면 수주 날짜에 업체명이 표시됩니다.'],
      ['임시 보관함', '견적의뢰서와 견적서를 임시 저장할 수 있습니다. 작성 내용은 실시간으로 저장되어 작업 중인 내용이 사라지지 않습니다.'],
      ['QR 인식을 통한 재고관리', '등록된 품목의 QR 코드를 인식해 재고를 등록하거나 차감할 수 있도록 했습니다. 재고 입출 처리를 간편하게 할 수 있습니다.'],
      ['직원앱을 통한 배송·배달 현황 파악', '택배로 보낼 물품인지 직접 배송할 상품인지 구분해 담당자에게 표시합니다. 직접 배송 건은 실시간 위치추적으로 진행 상황을 확인할 수 있습니다.'],
    ] },
  { name: '통신사 데이터 리포트 플랫폼', types: ['WEB', 'ADMIN'], img: 'images/uplus.jpg', link: '#',
    desc: '통신 데이터를 기반으로 주거인구·지역 등급과 문화·유통시설 방문객을 지도와 리포트로 분석하는 데이터 플랫폼',
    features: [
      ['주거인구 기반 지역 분석 (Homebiz+)', '인구, 외국인, 소득대출, 지역경제, 부동산 중 기준을 고르면 시군구·행정동별 1~5등급을 지도에 표시합니다. 산업과 인프라는 해당 기업·시설만 지도에 표시하고, 마우스를 올리면 이름과 주소를 보여줍니다.'],
      ['지역 리포트', '지역을 클릭하면 오른쪽에 리포트 팝업이 열려 7개 분야의 데이터를 차트·그래프·지도로 확인합니다. 일자별·월별로 조회하고 엑셀로 내려받을 수 있습니다.'],
      ['시설 방문객 분석 (Culture+ · Mall+ · Market+)', '문화시설, 대형 유통시설, 전통시장을 선택하면 유입고객, 연계소비, 소비패턴, 체류시간, 전후동선 리포트 요약본을 보여줍니다. [상세리포트]에서 더 자세히 보고, 자주 찾는 시설은 관심구역으로 등록합니다. 권한에 따라 볼 수 있는 분야를 나눴습니다.'],
      ['활용사례 · 데이터 실험실', '협력기관 사례, 연구 보고서, 데이터 인사이트를 갤러리 형식으로 게시합니다. 태그·카테고리 필터와 검색, 조회수 기반 인기글로 원하는 콘텐츠를 빠르게 찾을 수 있습니다.'],
      ['구매 데이터 다운로드와 보안', '샘플·단건 데이터는 CSV·Excel로, 대용량 데이터는 AWS 링크로 내려받습니다. 관리자가 설정한 비밀번호를 입력해야 다운로드되고, 3번 틀리면 해당 데이터를 받을 수 없도록 했습니다.'],
    ] },
  { name: '무역 금융 소통 플랫폼', types: ['WEB', 'ADMIN'], img: 'images/pos.jpg?v=20261216205834', link: '#',
    desc: '무역 관련 문서, 대금 정보, 신용장 등 주요 데이터를 통합 관리하고 외부 은행과 실시간으로 소통하며 협업할 수 있는 통합 비즈니스 플랫폼',
    features: [
      ['사용자 그룹별 맞춤 기능', '은행, 영업, 무역금융 그룹별로 필요한 기능을 나눠 제공합니다. 은행은 매입 리스트와 입금 내역, 한도를 조회하고 수정하며, 영업은 무역대금 리스트와 신용장 관리, 공지 작성을 담당합니다. 무역금융 그룹은 두 그룹의 기능에 NEGO(신용장 거래) 데이터 관리를 더해 사용합니다.'],
      ['보안 및 권한 설정', 'SSO 로그인, DRM, 모의 해킹 테스트, SMS 인증으로 계정과 데이터를 보호합니다. 부서와 권한별로 데이터 접근을 제어하고 폐쇄형 IP 제한 서비스를 적용했습니다.'],
      ['실시간 소통', '실시간 채팅으로 직원 간 신속한 커뮤니케이션을 지원합니다. 직원과 은행 사이에도 실시간 채팅으로 바로 소통할 수 있습니다.'],
      ['문서 자동화 및 관리', '신용장 리스트를 확인하고 신규 등록과 수정을 처리하며, 알림 메시지를 제공합니다. OCR 서비스로 이미지 기반 문서를 텍스트로 자동 변환합니다.'],
    ] },
  { name: '요양병원 IoT 환자 모니터링 플랫폼', types: ['WEB', 'ADMIN'], img: 'images/ra.jpg?v=20261216234635', link: '#',
    desc: '요양병원 침대에 장착된 IoT 장치로 환자 상태를 실시간 모니터링하고, 장치와 업체를 통합 관리하는 플랫폼',
    features: [
      ['모니터링', '업체 전체 환자의 자세(낙상, 앉음, 누움, 걸터앉음, 자리비움 등)를 실시간으로 확인합니다. 개인별 이력은 엑셀로 다운로드할 수 있고, 시간별 심박수·호흡수 그래프와 자세 그래프를 제공합니다.'],
      ['장치 관리', '장치 상태, 관리 업체, 층수, 사용자 개인정보 등 장치의 기본 정보를 표시합니다. 장치별 알람 상세 설정과 엑셀 업로드 기능을 제공합니다.'],
      ['알람 설정', '업체 단위의 전체 알람과 층별 알람을 나눠 설정할 수 있도록 했습니다. 알람 비프음의 유지시간과 알람 표시색도 함께 설정합니다.'],
      ['업체 관리', '업체의 기본 정보를 관리하고 업체별 계정을 등록하고 관리합니다. 업체와 사용자가 장치 데이터를 확인하는 기반 역할을 합니다.'],
      ['서버 관리', '서버 상태, DB 상태, 로그 상태를 모니터링합니다. 서버 상태 이상을 한곳에서 확인할 수 있도록 했습니다.'],
    ] },
];

/* ---------- 작업 카드 ---------- */
const escHTML = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CARD_REG = [];   // 카드를 누르면 띄울 상세 내용
function workCardHTML(p, large) {
  const id = CARD_REG.push(p) - 1;
  const badges = (p.types || []).map(t => `<span class="chip chip--badge">${escHTML(t)}</span>`).join('');
  return `
    <a class="work-card${large ? ' work-card--large' : ''}" href="${escHTML(p.link || '#')}" data-card="${id}">
      <div class="thumb${p.img ? ' thumb--img' : ''}" style="${p.bg ? '--thumb-bg:' + escHTML(p.bg) + ';' : ''}">
        ${p.img ? `<img src="${escHTML(p.img)}" alt="${escHTML(p.name)} 화면"${large ? ' decoding="async"' : ' loading="lazy"'}>` : `<p class="work-card__thumb-name" aria-hidden="true">${escHTML(p.name)}</p>`}
      </div>
      <div class="work-card__row">
        <div class="work-card__name-wrap"><h3 class="work-card__name">${escHTML(p.name)}</h3>${badges ? `<span class="work-card__badges">${badges}</span>` : ''}</div>
      </div>
      ${p.desc ? `<p class="work-card__desc">${escHTML(p.desc).replace(/\n/g, '<br>')}</p>` : ''}
    </a>`;
}

/* ---------- 카드 클릭 → 프로젝트 상세 창 ---------- */
(function () {
  const wrap = document.createElement('div');
  wrap.className = 'pmodal';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML = `
    <div class="pmodal__backdrop" data-close></div>
    <div class="pmodal__box" role="dialog" aria-modal="true" aria-labelledby="pmodal-title" tabindex="-1">
      <button class="pmodal__close" type="button" aria-label="닫기" data-close>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <div class="pmodal__media"></div>
      <div class="pmodal__body">
        <div class="pmodal__head">
          <h3 class="pmodal__title" id="pmodal-title"></h3>
          <div class="pmodal__badges"></div>
        </div>
        <p class="pmodal__desc"></p>
        <div class="pmodal__features"></div>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  const box = wrap.querySelector('.pmodal__box');
  let lastFocus = null;

  function open(p) {
    const media = wrap.querySelector('.pmodal__media');
    media.style.setProperty('--thumb-bg', p.bg || '');
    media.style.setProperty('--thumb-name', p.dark ? '#060b1e' : '');
    media.classList.toggle('is-img', !!p.img);
    wrap.classList.toggle('pmodal--long', !!p.detailImg);
    media.innerHTML = p.detailImg
      ? `<img src="${escHTML(p.detailImg)}" alt="${escHTML(p.name)} 상세 화면" decoding="async">`
      : p.img
      ? `<img src="${escHTML(p.img)}" alt="${escHTML(p.name)} 화면">`
      : `<p class="pmodal__ph" aria-hidden="true">${escHTML(p.name)}</p>`;
    wrap.querySelector('.pmodal__title').textContent = p.name;
    wrap.querySelector('.pmodal__badges').innerHTML =
      (p.types || []).map(t => `<span class="chip chip--badge">${escHTML(t)}</span>`).join('');
    wrap.querySelector('.pmodal__desc').textContent = p.desc || '';
    // 주요 기능
    const feats = p.features || [];
    wrap.querySelector('.pmodal__features').innerHTML = feats.length
      ? `<h4 class="pmodal__feat-head">주요 기능</h4><ul class="pmodal__feat-list">${feats.map(([t, x]) =>
          `<li><strong class="pmodal__feat-title">${escHTML(t)}</strong><p class="pmodal__feat-text">${escHTML(x)}</p></li>`).join('')}</ul>`
      : '';
    wrap.querySelector('.pmodal__body').scrollTop = 0;
    lastFocus = document.activeElement;
    wrap.classList.add('is-open');
    wrap.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('is-modal-open');
    box.scrollTop = 0;
    fitLong();
    box.focus({ preventScroll: true });
  }
  // 긴 상세 창: 글 영역을 자기 높이만큼 이미지 위로 겹침
  function fitLong() {
    const body = wrap.querySelector('.pmodal__body');
    body.style.removeProperty('--body-h-neg');
    if (wrap.classList.contains('pmodal--long')) body.style.setProperty('--body-h-neg', -body.offsetHeight + 'px');
  }
  addEventListener('resize', () => { if (wrap.classList.contains('is-open')) fitLong(); });
  function close() {
    if (!wrap.classList.contains('is-open')) return;
    wrap.classList.remove('is-open');
    wrap.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('is-modal-open');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    const card = e.target.closest('[data-card]');
    if (card) { e.preventDefault(); open(CARD_REG[+card.dataset.card]); return; }
    if (e.target.closest('[data-close]')) close();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab' && wrap.classList.contains('is-open')) {   // 창 안에서만 이동
      const f = [...box.querySelectorAll('button')]; if (!f.length) return;
      e.preventDefault(); f[0].focus();
    }
  });
})();
