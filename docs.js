/* 푸터의 자기소개서 · 경력기술서 버튼을 누르면 뜨는 글 (내용 수정은 이 파일에서) */
const DOCS = {
  intro: { title: '자기소개서', html: `
<p class="doc__lead">AI 활용·사람과 협업·소통 잘하는 UI/UX 디자이너 | 웹에이전시·SI 개발회사 10년</p>
<p>웹에이전시 디자인 6년, SI 개발회사 기획·PM 4년의 경력으로 탄탄한 디자인 기본기 위에 설계 역량을 더한 UI/UX 디자이너 전원정입니다.</p>
<p>기업 홈페이지부터 플랫폼, ERP·어드민까지 확장 가능한 화면을 설계하고, 디자이너·개발자·고객사 사이를 잇는 소통과 협업, AI를 활용한 실무 효율화로 일을 끝까지 완성해 왔습니다.</p>
<h4 class="doc__h"><span class="doc__num">1</span>디자인에서 설계로 — 화면 너머의 구조를 보는 디자이너</h4>
<p>제 경력은 웹에이전시 디자이너로 시작했습니다. 키엘 공식몰, 르노삼성 순정 쇼핑몰, 코트야드 메리어트 웨딩 사이트 등 브랜드 사이트를 구축하고 유지보수하며 레이아웃, 타이포그래피, 브랜드 톤을 다루는 디자인 기본기를 다졌습니다.</p>
<p>이후 SI 개발회사에 디자이너로 입사해 4개월 만에 기획으로 직무를 전환했고, UX/UI 팀장을 거쳐 PM까지 역할을 확장했습니다. 단순한 기업 홈페이지에서 시작해 플랫폼, 그리고 최근에는 ERP처럼 복잡한 데이터를 다루는 시스템과 어드민 화면까지 기획하면서 &#x27;설계&#x27;를 몸으로 익혔습니다. 반복되는 화면과 방대한 데이터를 다루다 보면, 처음에 기초 프레임을 어떻게 잡고 컴포넌트와 디자인 에셋을 어떻게 관리하느냐가 결과물의 품질과 속도를 좌우한다는 것을 알게 됩니다. 그래서 저는 화면 한 장을 그릴 때도 이후의 확장을 먼저 생각하고, 공통 요소를 체계화해 적용합니다. 이것이 디자인과 설계를 함께 해 온 저의 가장 큰 강점입니다.</p>
<p>총괄 팀장으로서 약 30명 규모의 조직을 운영하고, PM으로서 수십 개의 프로젝트를 동시에 관리했습니다. 관리에만 머물지 않고 실무자로서 기획과 디자인을 함께 수행했으며, 납품 시점의 QA를 도맡아 진행했습니다. 또한 QA, WBS, 산출물, 인수인계 매뉴얼을 표준화해, 누가 맡아도 같은 품질로 프로젝트가 마무리되는 체계를 만들었습니다.</p>
<h4 class="doc__h"><span class="doc__num">2</span>디자이너·개발자·고객을 잇는 소통과 협업</h4>
<p>좋은 결과물은 혼자가 아니라 사람들 사이에서 나온다고 믿습니다. 내부적으로는 디자이너, 개발자와 긴밀하게 소통하며 협업해 왔습니다. 우양선기 ERP 구축 당시에는 개발자들이 Node.js, Java, Flutter, React, Python 등 서로 다른 언어로 각 파트를 맡고 있었습니다. 저는 업무를 단위별로 나눠 시나리오를 구성하고, 단위마다 내부 개발 회의, QA, 고객 컨펌 순으로 진행하는 프로세스를 설계해 기존 일정보다 3개월 앞당겨 완료했습니다. 이렇게 개발자들과 끊임없이 대화하는 과정에서 다양한 개발 환경과 기술 지식을 자연스럽게 익혔고, 덕분에 처음부터 구현 가능성을 고려해 디자인합니다.</p>
<p>외부적으로는 고객과의 신뢰를 쌓는 데 집중했습니다. 웹에이전시 시절에는 유지보수 계약 갱신 때 담당 고객사가 모두 재계약했고, 기존 고객사의 소개로 새로운 브랜드를 수주하기도 했습니다. JW중외제약 프로젝트에서는 파트별로 흩어진 연구진의 피드백을 분석해 &quot;기존 프로그램과 조금이라도 다르면 불편으로 느낀다&quot;는 핵심 니즈를 찾아냈습니다. 이를 바탕으로 주간 회의에서 화면을 한 장씩 시연하며 합의를 이끌었고, 130명이 참석한 기획 브리핑 당일 센터장이 추가 개발과 유지보수를 먼저 언급할 만큼 높은 만족도를 얻었습니다.</p>
<p>또한 외부 파견이나 조직 개편으로 PM이 사실상 없는 현장을 여러 번 맡아, 흩어진 이해관계자 사이에서 진행 방향과 프로세스를 세우고 모두를 한 방향으로 모아 왔습니다. 아시아나IDT 파견 당시에는 합병 직후 내부 역할이 정리되지 않은 상황에서 프로세스를 직접 설계해 일정을 완수했고, 마지막 날 담당 실무진과 상무로부터 감사 인사를 받았습니다.</p>
<h4 class="doc__h"><span class="doc__num">3</span>AI를 도구로, 판단은 사람의 몫으로</h4>
<p>저는 새로운 툴과 정보를 받아들이는 데 거리낌이 없고, 오히려 흥미를 느낍니다. 새로 나온 툴은 직접 써 보고, 필요한 곳에 알맞게 적용합니다.</p>
<p>사내 프로젝트인 AI 감정 기반 채팅 서비스 &#x27;나도그래&#x27;에서 비즈니스 모델 수립부터 마케팅 운영까지 맡았습니다. 디자인 툴을 넘어 개발 툴과 영상 툴까지 활용해 실제 서비스를 만들었고, 직접 기획한 숏폼 콘텐츠는 1개월 만에 30만 조회, 누적 65.7만 조회(2026년 6월 기준)를 기록했습니다.</p>
<p>1인 쇼핑몰을 운영할 때도 업무 대부분을 AI로 자동화했습니다. 상품 등록과 관리, 상세페이지 제작, 검색 최적화(SEO)에 AI를 활용했고, 그 결과 등록한 상품이 네이버 스마트스토어에서는 검색 상위권에, 쿠팡에서는 아이템위너로 노출되었습니다.</p>
<p>AI가 도입되면서 결과물을 만드는 속도는 빨라졌지만, 그만큼 그 결과물이 맞는지 판단하고 검수하는 사람의 역할은 더 중요해졌다고 생각합니다. 저는 디자인, 기획, 개발 협업, QA까지 프로젝트의 전 과정을 거쳐 왔기에, AI가 만든 결과물도 사용자와 서비스 관점에서 살피고 실제 구현까지 고려해 검수할 수 있습니다. AI를 활용해 빠르게 만들고, 그 결과를 끝까지 책임지고 완성하는 디자이너로 일하겠습니다.</p>` },
  career: { title: '경력기술서', html: `
<h5 class="doc__sub">경력 요약</h5>
<p>웹디자이너로 시작해 UX/UI 기획, PM, 조직 총괄까지 수행한 디자인 기반 기획자</p>
<ul class="doc__list">
<li>총 경력 약 10년 (웹디자인 약 6년 / 기획·PM·팀장 약 4년)</li>
<li>핵심 역량 : 앱/웹 서비스 기획, 화면설계, 프로젝트 관리(PM), QA, 제안·수주, 조직 운영</li>
<li>주요 고객 : JW중외제약, 아시아나항공(Gate26), 키엘, 르노삼성, 코트야드 메리어트 등</li>
</ul>
<h4 class="doc__co">디몬스터 | UX/UI 팀장 · PM · 사내 총괄 팀장</h4>
<p class="doc__meta">2021.03 ~ 2026.04 (5년 1개월) / 부산</p>
<p class="doc__meta">외주 개발 전문 기업 (위시켓 1위, 크몽 2025 엔터프라이즈상 수상)</p>
<h5 class="doc__sub">직무 이력</h5>
<p>웹디자이너 입사 → 입사 4개월 차 기획 직무 전환 → UX/UI 팀장 → 사내 총괄 팀장 · 인사관리자</p>
<ul class="doc__list">
<li>약 30명 규모 조직의 운영 및 인사 총괄</li>
</ul>
<h5 class="doc__sub">담당 업무</h5>
<ul class="doc__list">
<li>앱/웹 서비스 기획 : 기능정의서, 화면설계서 작성</li>
<li>프로젝트 관리(PM) : 일정 · 이슈 · 산출물 관리, QA, 하자보수 및 유지보수</li>
<li>영업 지원 : 회사소개서 · 제안서 작성, 고객 제안 및 수주</li>
<li>조직 운영 : 전사 프로젝트 관리, 사내 프로그램 및 이벤트 운영</li>
<li>업무 표준화 : QA · WBS · 산출물 · 인수인계 매뉴얼 체계 수립</li>
</ul>
<h5 class="doc__sub">주요 프로젝트</h5>
<h6 class="doc__pj"><span class="doc__num">1</span>JW중외제약 | 동물실험 플랫폼 및 통합사이트 구축</h6>
<p class="doc__meta">기간 : 약 10개월 (계약 사항 대외비)</p>
<p class="doc__meta">역할 : 기획 · PM</p>
<ul class="doc__list">
<li>과제 : 업무 파트가 세분화되어 요구사항 취합이 어려운 환경</li>
<li>분석 : 연구진 피드백 분석을 통해 &quot;기존 프로그램과의 차이 자체를 불편으로 인식&quot;하는 핵심 니즈 도출</li>
<li>수행 : 파트별 의사결정자 정리, 일정 및 프로세스 수립, 주간 회의에서 화면 단위 시연 및 컨펌 진행</li>
<li>성과 : 130명 대상 기획 브리핑 직접 진행, 센터장의 추가 개발 및 유지보수 요청으로 이어짐</li>
</ul>
<h6 class="doc__pj"><span class="doc__num">2</span>우양선기 | ERP 시스템 구축</h6>
<p class="doc__meta">기간 : 구축 약 10개월 (계약 사항 대외비)</p>
<p class="doc__meta">역할 : 단독 PM (요건 정의 ~ 디자인 ~ 개발)</p>
<ul class="doc__list">
<li>과제 : 약 8개월간의 고객사 요건 협의를 거쳐 구축 확정, 개발자별 사용 언어가 상이한 환경 (Node.js, Java, Flutter, React, Python)</li>
<li>수행 : 업무 단위별 시나리오 구성, 단위마다 내부 개발 회의 → QA → 고객 컨펌 순으로 진행하는 프로세스 설계</li>
<li>성과 : 기존 일정 대비 3개월 단축 완료</li>
</ul>
<h6 class="doc__pj"><span class="doc__num">3</span>아시아나항공 Gate26 | 커머스 앱/웹 리뉴얼</h6>
<p class="doc__meta">역할 : 파견 PM (내부 · 외부 PM 겸임)</p>
<ul class="doc__list">
<li>과제 : 합병 및 조직 개편으로 역할 체계가 정리되지 않은 파견 현장</li>
<li>수행 : 프로젝트 진행 프로세스 직접 설계 및 운영</li>
<li>성과 : 계획 일정 내 완수, 실무진 및 상무로부터 직접 감사 인사를 받음</li>
</ul>
<h6 class="doc__pj"><span class="doc__num">4</span>당신의포레스트 | 심리검사 시스템 및 홈페이지</h6>
<p class="doc__meta">역할 : 기획 · 운영</p>
<ul class="doc__list">
<li>약 5년간 지속 운영 및 고도화 담당</li>
</ul>
<h6 class="doc__pj"><span class="doc__num">5</span>나도그래 | 감정 기반 채팅앱 (사내 자체 서비스)</h6>
<p class="doc__meta">역할 : 기획 · 마케팅 총괄</p>
<ul class="doc__list">
<li>숏폼 콘텐츠 마케팅으로 1개월 만에 조회수 30만 회 달성</li>
<li>누적 조회수 65.7만 회 (2026.06 기준)</li>
</ul>
<h4 class="doc__co">컬처팩토리 | 팀장</h4>
<p class="doc__meta">2020.06 ~ 2021.03 (10개월) / 부산</p>
<ul class="doc__list">
<li>자사 홈페이지 및 앱 기획 · 디자인 (기획 업무 본격 수행)</li>
<li>치매예방 교구 디스플레이 디자인</li>
</ul>
<h4 class="doc__co">티그룹 | 디자인팀 팀원</h4>
<p class="doc__meta">2018.07 ~ 2019.12 (1년 6개월) / 부산</p>
<ul class="doc__list">
<li>웹하드 서비스 웹/앱 디자인 유지보수 및 신규 페이지 구축</li>
<li>스마트TV 웹사이트 구축</li>
<li>제휴 프로모션 디자인</li>
</ul>
<h4 class="doc__co">위즈그룹 | 디자인팀 대리 (파트장)</h4>
<p class="doc__meta">2017.01 ~ 2018.02 (1년 2개월) / 부산</p>
<ul class="doc__list">
<li>운영 담당 : 키엘 공식몰 · 이커머스, 르노삼성 순정 쇼핑몰, 엘리자베스아덴</li>
<li>신규 구축 : 줄라이 티저 사이트, 코트야드 메리어트 남대문 웨딩 사이트</li>
<li>성과 : 유지보수 계약 갱신 시 담당 고객사 전건 재계약, 고객 소개를 통한 신규 브랜드 추가 수주</li>
</ul>
<h4 class="doc__co">기타 경력</h4>
<h5 class="doc__sub">1인 사업 | 탁구 의류 · 용품 쇼핑몰 운영 <span>2026</span></h5>
<ul class="doc__list">
<li>상품 등록 및 관리, 사이트 운영, 발주, CS, 정산 및 부가세 신고 등 운영 전반 단독 수행</li>
</ul>
<h5 class="doc__sub">쇼핑몰 웹디자이너</h5>
<ul class="doc__list">
<li>고객사 : 아보키/아루키(아보키스트), 왓솜(SN패션그룹), 조아맘, Nain(바이와이제이), 카키라벨</li>
<li>업무 : 모델 사진 보정, 상세페이지 · 배너 · 이벤트 페이지 제작</li>
</ul>` },
};
(function () {
  const wrap = document.createElement('div');
  wrap.className = 'docmodal'; wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML = `
    <div class="docmodal__backdrop" data-doc-close></div>
    <div class="docmodal__box" role="dialog" aria-modal="true" aria-labelledby="docmodal-title" tabindex="-1">
      <div class="docmodal__head">
        <h3 class="docmodal__title" id="docmodal-title"></h3>
        <button class="docmodal__close" type="button" aria-label="닫기" data-doc-close>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <div class="docmodal__body doc"></div>
    </div>`;
  document.body.appendChild(wrap);
  const box = wrap.querySelector('.docmodal__box'), body = wrap.querySelector('.docmodal__body');
  let last = null;
  function open(key) {
    const d = DOCS[key]; if (!d) return;
    last = document.activeElement;
    wrap.querySelector('.docmodal__title').textContent = d.title;
    body.innerHTML = d.html; body.scrollTop = 0;
    wrap.classList.add('is-open'); wrap.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    box.focus({ preventScroll: true });
  }
  function close() {
    wrap.classList.remove('is-open'); wrap.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    last?.focus({ preventScroll: true });
  }
  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-doc]'); if (b) { ev.preventDefault(); open(b.dataset.doc); return; }
    if (ev.target.closest('[data-doc-close]')) close();
  });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && wrap.classList.contains('is-open')) close(); });
})();
