/* 화면 동작: 테마 · 스크롤 연출 · 히어로 파티클 · 유리 타일 · 작업 단계 · 프로젝트 슬라이드 */
(function () {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const desk = matchMedia('(min-width: 1024px)');
  const ok = () => !reduce.matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = n => String(n).padStart(2, '0');
  const el = (cls, tag = 'div') => { const e = document.createElement(tag); e.className = cls; return e; };
  const header = $('[data-site-header]');
  const headerH = () => header.offsetHeight;

  /* ---------- 내용 채우기 ---------- */
  $('#clients').innerHTML = SITE.clients.map(c =>
    `<li class="clients__logo"><img src="${escHTML(c.img)}" alt="${escHTML(c.name)}" style="--h:${c.h}px" decoding="async"></li>`).join('');

  $('#featured').innerHTML = FEATURED.map(p => workCardHTML(p, true)).join('');
  $('#works').innerHTML = [...PROJECTS, ...FEATURED.filter(p => p.inWorks)].map(p => `<li>${workCardHTML(p, false)}</li>`).join('');

  /* ---------- 헤더 ---------- */
  const onHeader = () => {   // 파티클 히어로에서는 제목이 헤더에 닿을 때부터 배경 표시
    const t = $('.hero.is-particle .hero__title');
    header.classList.toggle('is-scrolled', t ? $('.hero__fit').getBoundingClientRect().top < 0 && t.getBoundingClientRect().top < headerH() - 8 : scrollY > 4);
  };
  addEventListener('scroll', onHeader, { passive: true }); onHeader();
  /* ---------- 부드러운 스크롤 · 맨 위로 버튼 ---------- */
  const smooth = () => ok() ? 'smooth' : 'auto';
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]:not([href="#"])'), target = a && $(a.hash);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: smooth(), block: 'start' });
    history.replaceState(null, '', a.hash);
  });
  const toTop = $('[data-to-top]'), projects = $('[data-projects]');
  const showTop = () => {   // 대표 작업 화살표와 겹치지 않게, 그 섹션이 화면을 채우는 동안은 숨김
    const r = projects.getBoundingClientRect();
    toTop.classList.toggle('is-show', scrollY > innerHeight && !(r.top < innerHeight * .5 && r.bottom > innerHeight * .6));
  };
  addEventListener('scroll', showTop, { passive: true }); showTop();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: smooth() }));

  /* ---------- 다크/라이트 전환 버튼 ---------- */
  (function () {
    const btn = $('[data-theme-toggle]'), meta = $('meta[name="theme-color"]'), root = document.documentElement;
    const isLight = () => root.dataset.theme === 'light';
    const sync = () => {
      btn.setAttribute('aria-pressed', isLight());
      btn.setAttribute('aria-label', isLight() ? '다크 모드로 바꾸기' : '라이트 모드로 바꾸기');
      meta.content = isLight() ? '#ffffff' : '#000000';
    };
    btn.addEventListener('click', () => {
      if (isLight()) delete root.dataset.theme; else root.dataset.theme = 'light';
      try { localStorage.setItem('theme', isLight() ? 'light' : 'dark'); } catch (e) {}
      sync();
    });
    sync();
  })();

  /* ---------- 로고 띠: 복제해 무한 반복 ---------- */
  (function () {
    const box = $('.marquee'), group = $('.marquee__group'), clone = group.cloneNode(true);
    clone.removeAttribute('id'); clone.setAttribute('aria-hidden', 'true');
    $$('img', clone).forEach(i => i.alt = '');
    group.after(clone);
    const setDur = () => box.style.setProperty('--marquee-dur', Math.max(20, group.scrollWidth / 40).toFixed(1) + 's');   // 1초에 40px
    setDur(); document.fonts?.ready.then(setDur);
    box.classList.add('is-ready');
  })();

  /* ---------- 스크롤 연출: 측정(measure)과 그리기(update)를 한 프레임에 모아서 ---------- */
  const tasks = [];
  let ticking = false;
  const run = () => { ticking = false; tasks.forEach(t => t.update()); };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
  const measureAll = () => { tasks.forEach(t => t.measure()); request(); };
  addEventListener('scroll', request, { passive: true });
  let lastW = innerWidth, lastH = innerHeight, rt;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (innerWidth === lastW && Math.abs(innerHeight - lastH) < 120) return;   // 모바일 주소창 접힘은 무시
      lastW = innerWidth; lastH = innerHeight; measureAll();
    }, 120);
  });

  /* ---------- 02 소개: 바닥에 깔린 유리 타일이 가운데부터 번지며 켜짐 ---------- */
  (function () {
    const pin = $('.intro__pin'), view = $('.intro__view'), about = $('.intro__about');
    const canvas = el('', 'canvas');
    const scene = createScene(canvas, TILE_VS, TILE_FS, [['aId', 2], ['aUv', 2], ['aRnd', 2]], 'OES_standard_derivatives');
    const motion = () => ok() && !!scene;
    let p = 0, c = 1, pinned = false;   // p: 타일이 켜진 정도, c: 글이 나온 정도

    tasks.push({
      measure() {
        pinned = motion() && desk.matches && about.offsetHeight + headerH() + 48 <= innerHeight;
        pin.classList.toggle('is-pinned', pinned);
        pin.classList.toggle('is-flow', motion() && !pinned);
      },
      update() {
        if (!motion()) { if (scene) draw(); return; }
        const top = pin.getBoundingClientRect().top / innerHeight;
        p = pinned ? clamp((TILES.start - top) / TILES.spread, 0, 1) : clamp((TILES.start + .1 - top) / (TILES.spread * .75), 0, 1);
        c = pinned ? clamp((-top - .38) / .34, 0, 1) : clamp((.02 - top) / .3, 0, 1);
        pin.style.setProperty('--c', c.toFixed(3));
      }
    });
    if (!scene) return;
    view.append(canvas);

    const { gl } = scene;
    let count = 0, tile = 0, reach = 1, dpr = 1, theme = '', still = '';
    let on = 0, dim = 1, vel = 0, lastY = scrollY, last = 0, raf = 0, visible = false;
    let target = [0, 0], ptr = [0, 0], hoverTo = 0, hover = 0;

    const size = () => {
      dpr = scene.resize(2);
      const W = view.clientWidth, H = view.clientHeight, next = (W < 700 ? 74 : clamp(W / 13.5, 88, 132)) * TILES.size;
      reach = Math.hypot(W, H) / 2 / next;
      if (next !== tile) {
        tile = next;
        const nx = Math.ceil(W / tile * 1.75), data = [];
        for (let i = -nx; i <= nx; i++) for (let j = -8; j <= 34; j++) {
          const r1 = Math.random(), r2 = Math.random();
          for (const [u, v] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]]) data.push(i, j, u - .5, v - .5, r1, r2);
        }
        count = data.length / 6; scene.fill(data);
      }
      if (!ok()) draw();
    };

    function draw(now = 0) {
      raf = 0;
      const anim = ok();
      if (anim && !visible) { last = 0; return; }
      if (anim) {
        const dt = last ? Math.min((now - last) / 1000, .05) : 0, k = f => 1 - Math.pow(f, dt * 60);
        last = now;
        const v = Math.min(Math.abs(scrollY - lastY) / 60, 1); lastY = scrollY;
        vel += (v - vel) * k(v > vel ? .7 : .9); if (vel < .002) vel = 0;
        on += (p - on) * k(.88);
        dim += (lerp(1, TILES.dim * (theme === 'light' ? .55 : 1), c) - dim) * k(.92);
        ptr = ptr.map((x, i) => x + (target[i] - x) * k(.9));
        hover += (hoverTo - hover) * k(.93);
        raf = requestAnimationFrame(draw);
      } else { on = 1; dim = TILES.dim; }
      theme = scene.syncTheme();
      const state = [on, dim, vel, hover, ...ptr].map(n => n.toFixed(3)) + theme + canvas.width + 'x' + canvas.height;
      if (anim && state === still) return;   // 바뀐 게 없으면 다시 그리지 않음
      still = state;
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (on < .001) return;
      scene.set({ uRes: [canvas.width, canvas.height], uTile: tile * dpr, uReach: reach, uP: on, uDim: dim, uVel: vel, uPtr: ptr, uHover: hover });
      gl.drawArrays(gl.TRIANGLES, 0, count);
    }

    pin.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = view.getBoundingClientRect();
      target = [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2]; hoverTo = 1;
    });
    pin.addEventListener('pointerleave', () => { hoverTo = 0; });
    new ResizeObserver(size).observe(view);
    new IntersectionObserver(en => {
      visible = en[0].isIntersecting;
      if (visible && !raf && ok()) { lastY = scrollY; raf = requestAnimationFrame(draw); }
    }).observe($('.intro__tiles'));
  })();

  /* ---------- 03 숫자: 화면에 들어오면 0부터 부드럽게 올라감 ---------- */
  if (ok()) (function () {
    const DUR = 2000, items = $$('[data-count]').map(box => {
      const text = box.textContent, num = el('', 'span');
      box.innerHTML = `<span class="sr-only">${text}</span><span class="count" aria-hidden="true"><i>${text}</i></span>`;
      num.textContent = '0'; box.lastChild.append(num);
      return { num, end: +text };
    });
    let t0 = 0;
    const step = now => {
      t0 = t0 || now;
      const p = Math.min((now - t0) / DUR, 1), e = 1 - Math.pow(1 - p, 3);   // 빠르게 시작해 천천히 멈춤
      items.forEach(o => { o.num.textContent = Math.round(o.end * e); });
      if (p < 1) requestAnimationFrame(step);
    };
    new IntersectionObserver((en, io) => { if (en[0].isIntersecting) { io.disconnect(); requestAnimationFrame(step); } }, { threshold: .6 }).observe($('.numbers h2'));
  })();

  /* ---------- 04 일하는 방식 4단계 테스트 시트: 상태 칸을 차례로 선택 ---------- */
  let qaTimers = [];
  const later = (ms, fn) => qaTimers.push(setTimeout(fn, ms));
  const setChip = (cell, v) => { const c = $('.qa-chip', cell); c.textContent = v; c.dataset.v = v; };
  function playQA(scene) {
    qaTimers.forEach(clearTimeout); qaTimers = [];
    const sheet = $('.qa-sheet', scene), cells = $$('.qa-st', scene), menu = $('.qa-menu', scene);
    const items = $$('li[data-v]', menu), fx = $('.qa-fx-val', scene), ref = $('.qa-ref', scene);
    cells.forEach(c => { setChip(c, ''); c.classList.remove('is-sel'); });
    menu.classList.remove('is-open'); fx.textContent = ''; ref.textContent = 'F2';
    if (!ok()) { cells.forEach(c => setChip(c, c.dataset.target)); return; }
    const STEP = 1150, START = 1300;
    cells.forEach((cell, k) => {
      const t = START + k * STEP, target = cell.dataset.target, ti = items.findIndex(li => li.dataset.v === target);
      later(t, () => {
        cells.forEach(c => c.classList.remove('is-sel')); cell.classList.add('is-sel');
        ref.textContent = 'F' + (k + 2); fx.textContent = '';
        const r = cell.getBoundingClientRect(), sr = sheet.getBoundingClientRect(), k2 = sr.width / sheet.offsetWidth || 1;
        menu.style.left = (r.left - sr.left) / k2 + 'px';
        const below = (r.bottom - sr.top) / k2 + 2, h = menu.offsetHeight;
        menu.style.top = (below + h > sheet.offsetHeight ? (r.top - sr.top) / k2 - h - 2 : below) + 'px';
        items.forEach(li => li.classList.remove('is-hover'));
        menu.classList.add('is-open');
      });
      for (let j = 0; j <= ti; j++) later(t + 250 + j * (450 / (ti + 1)), () => { items.forEach(li => li.classList.remove('is-hover')); items[j].classList.add('is-hover'); });
      later(t + 800, () => { menu.classList.remove('is-open'); setChip(cell, target); fx.textContent = target; });
    });
    later(START + cells.length * STEP + 300, () => cells.forEach(c => c.classList.remove('is-sel')));
  }

  /* ---------- 04 일하는 방식: 스크롤로 단계 전환 ---------- */
  (function () {
    const sec = $('[data-process]'), pin = $('.process__pin', sec), scene = $('.process__scene', sec);
    const inner = $('.process__inner', sec), line = $('.process__line', sec);
    const screens = $$('.process__screen', sec), texts = $$('.process__text', sec), chips = $$('.process__steps .chip', sec);
    const wrap = $('.process__screens', sec);
    const N = chips.length;
    let cur = -1, stepLen = 0, top = 0, pinned = false, loop;

    const play = i => {
      const s = screens[i];
      s.classList.remove('is-play'); void s.offsetWidth; s.classList.add('is-play');
      if (i === 3) playQA(s);
      clearTimeout(loop);
      if (ok()) loop = setTimeout(() => play(i), 9000);   // 장면 되풀이
    };
    const setStep = i => {
      if (i === cur) return; cur = i;
      screens.forEach((s, k) => s.classList.toggle('is-active', k === i));
      texts.forEach((t, k) => t.classList.toggle('is-active', k === i));
      chips.forEach((c, k) => { c.classList.toggle('is-active', k === i); c.setAttribute('aria-selected', k === i); });
      play(i);
    };
    // 창 폭에 맞춰 760×428 무대를 줄임
    new ResizeObserver(() => wrap.style.setProperty('--stage-k', wrap.clientWidth / 760)).observe(wrap);
    // 화면에 처음 들어올 때 재생 시작
    new IntersectionObserver((en, io) => { if (en[0].isIntersecting) { play(Math.max(cur, 0)); io.disconnect(); } }, { threshold: .3 }).observe(wrap);

    chips.forEach((c, k) => c.addEventListener('click', () => {
      if (pinned) scrollTo({ top: pin.getBoundingClientRect().top + scrollY - (parseFloat(sec.style.getPropertyValue('--process-top')) || top) + k * stepLen + stepLen * .3, behavior: smooth() });
      else setStep(k);
    }));
    setStep(0);

    tasks.push({
      measure() {
        sec.classList.remove('is-motion');
        top = headerH();
        const avail = innerHeight - top;
        const cs = getComputedStyle(inner);
        const contentH = inner.offsetHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
        pinned = ok() && avail >= contentH;
        sec.classList.toggle('is-motion', pinned);
        if (!pinned) return;
        stepLen = Math.round(avail * .6);
        const sceneH = scene.offsetHeight;
        // 아래 끝이 화면 아래에 닿을 때 고정 (화면이 낮으면 내용 위 끝을 머리말 바로 아래로)
        const st = Math.max(innerHeight - sceneH, top - parseFloat(cs.paddingTop));
        sec.style.setProperty('--process-top', st + 'px');
        sec.style.setProperty('--process-pin-h', (sceneH + stepLen * (N - 1) + stepLen * .5) + 'px');
      },
      update() {
        const r = pin.getBoundingClientRect();
        // 연결선: 섹션이 아래에서 들어오는 동안 위→아래로 그려짐
        if (ok()) line.style.setProperty('--line-p', clamp((innerHeight - line.getBoundingClientRect().top) / (innerHeight * .35), 0, 1).toFixed(3));
        if (!pinned) return;
        const st = parseFloat(sec.style.getPropertyValue('--process-top')) || top;
        const passed = st - r.top;
        setStep(clamp(Math.floor(passed / stepLen + .0001), 0, N - 1));
      }
    });
  })();

  /* ---------- 05 서비스 (모바일): 밀어 넘길 때 위치 표시 ---------- */
  (function () {
    const list = $('.services__list'), nav = $('[data-nav-for="services"]');
    const n = list.children.length;
    const set = () => {
      const i = clamp(Math.round(list.scrollLeft / (list.children[0].offsetWidth + 16)), 0, n - 1);
      $('.slider-nav__count', nav).textContent = `${pad(i + 1)} / ${pad(n)}`;
      $('.slider-nav__bar', nav).style.width = ((i + 1) / n * 100) + '%';
    };
    list.addEventListener('scroll', set, { passive: true }); set();
  })();

  /* ---------- 06 대표 프로젝트: 세로 스크롤 → 가로 이동 ---------- */
  (function () {
    const sec = $('[data-projects]'), pin = $('.projects__pin', sec), inner = $('.projects__inner', sec);
    const viewport = $('.projects__viewport', sec), track = $('.projects__track', sec);
    const cards = [...track.children], n = cards.length, nav = $('[data-nav-for="projects"]', sec);
    const [prev, next] = $$('.slider-nav__arrows .btn', sec);
    let travel = 0, top = 0, motion = false, idx = 0;

    const stops = () => cards.map(c => Math.min(c.offsetLeft, travel));
    const showIdx = i => {
      idx = i;
      $('.slider-nav__count', nav).textContent = `${pad(i + 1)} / ${pad(n)}`;
      $('.slider-nav__bar', nav).style.width = ((i + 1) / n * 100) + '%';
      prev.disabled = i === 0; next.disabled = i >= n - 1;
    };
    const nearest = x => { const s = stops(); let b = 0; s.forEach((v, i) => { if (Math.abs(v - x) < Math.abs(s[b] - x)) b = i; }); return b; };

    prev.addEventListener('click', () => go(idx - 1));
    next.addEventListener('click', () => go(idx + 1));
    function go(i) {
      i = clamp(i, 0, n - 1);
      if (motion) scrollTo({ top: pin.getBoundingClientRect().top + scrollY - parseFloat(sec.style.getPropertyValue('--projects-top')) + stops()[i], behavior: smooth() });
      else viewport.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: smooth() });
    }
    viewport.addEventListener('scroll', () => { if (!motion) showIdx(nearest(viewport.scrollLeft)); }, { passive: true });

    tasks.push({
      measure() {
        sec.classList.remove('is-motion', 'is-fit');
        sec.style.removeProperty('--projects-thumb-h');
        track.style.transform = '';
        top = headerH();
        const avail = innerHeight - top;
        travel = Math.max(0, track.scrollWidth - viewport.clientWidth);
        const cs = getComputedStyle(inner);
        const pt = parseFloat(cs.paddingTop), pb = parseFloat(cs.paddingBottom);
        const contentH = inner.offsetHeight - pt - pb;
        const slider = $('.projects__slider', sec);
        motion = ok() && desk.matches && travel > 0;
        if (motion && contentH > avail - 80) {
          // 제목까지는 안 들어가면 카드 줄만 화면에 남기고, 그래도 크면 썸네일 높이를 줄여 맞춘다
          const thumb = $('.thumb', track);
          const sliderH = slider.offsetHeight;
          if (sliderH > avail - 80) {
            const th = Math.max(340, thumb.offsetHeight - (sliderH - (avail - 80)));
            sec.classList.add('is-fit'); sec.style.setProperty('--projects-thumb-h', th + 'px');
          }
        }
        sec.classList.toggle('is-motion', motion);
        if (!motion) { showIdx(nearest(viewport.scrollLeft)); return; }
        const sceneH = inner.offsetHeight;
        const sliderTop = slider.offsetTop;
        let st;
        if (sceneH - pt - pb <= avail - 80) st = Math.max(innerHeight - sceneH, top - pt);                       // 다 들어가면 아래 끝을 화면 아래에
        else st = top + (avail - slider.offsetHeight) / 2 - sliderTop;                           // 아니면 카드 줄을 가운데에 (제목은 위로 지나감)
        sec.style.setProperty('--projects-top', st + 'px');
        sec.style.setProperty('--projects-pin-h', (sceneH + travel) + 'px');
      },
      update() {
        if (!motion) return;
        const st = parseFloat(sec.style.getPropertyValue('--projects-top'));
        const x = clamp(st - pin.getBoundingClientRect().top, 0, travel);
        track.style.transform = `translate3d(${-x}px,0,0)`;
        showIdx(nearest(x));
      }
    });
  })();

  /* ---------- 스크롤 등장 (묶음 안에서 0.08초씩 차례로) ---------- */
  if (ok()) {
    const groups = [
      ['.intro__lead', ':scope > *'], ['.intro__facts', ':scope > .fact'],
      ['.numbers .v-line', null], ['.numbers__text', ':scope > *'], ['.clients', null],
      ['.services .section-head', ':scope > *'], ['.services__slider', '.service-card'],
      ['.projects__head', '.section-head > *'],
      ['.works__list > li', null],
    ];
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        en.target.__items.forEach((el, i) => {
          el.style.setProperty('--reveal-delay', (i * .08) + 's');
          el.classList.add('is-in');
          el.addEventListener('transitionend', () => { el.classList.remove('reveal', 'is-in'); el.style.removeProperty('--reveal-delay'); }, { once: true });
        });
      });
    }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
    groups.forEach(([box, sel]) => $$(box).forEach(b => {
      const items = sel ? $$(sel, b) : [b];
      items.forEach(el => el.classList.add('reveal'));
      b.__items = items; io.observe(b);
    }));
  }

  measureAll();
  document.fonts?.ready.then(measureAll);
  addEventListener('load', measureAll);

  /* ---------- 01 히어로: 글자 쪼개기 · 외곽선 겹침층 · 파티클(링 → 폭발 → 은하 → 별가루) ---------- */
  (function () {
    const title = $('.hero__title'), hero = $('.hero'), lines = $$('.hero__line', title), back = $('.hero__line--back', title);
    const word = back.textContent, ghost = el('hero__ghost', 'span');
    ghost.setAttribute('aria-hidden', 'true');
    ghost.textContent = word;
    back.after(ghost);
    if (!ok()) return;

    const addChars = (box, text) => [...text].forEach((ch, i) => {
      const c = el('hero__char', 'span');
      c.textContent = ch; c.style.setProperty('--ci', i); box.append(c);
    });
    lines.forEach((line, i) => {
      const box = el('hero__word', 'span');
      addChars(box, line.textContent);
      line.replaceChildren(box);
      line.setAttribute('aria-hidden', 'true'); line.style.setProperty('--line', i);
    });
    title.classList.add('is-split');

    /* 마우스 깊이감 */
    const depth = [1, .45, .8];
    let target = [0, 0], shift = [0, 0], shiftRaf = 0;
    const move = () => {
      shiftRaf = 0;
      shift = shift.map((v, i) => v + (target[i] - v) * .08);
      lines.forEach((l, i) => { l.style.transform = `translate3d(${(-shift[0] * 26 * depth[i]).toFixed(2)}px,${(shift[1] * 14 * depth[i]).toFixed(2)}px,0)`; });
      ghost.style.transform = back.style.transform;
      if (shift.some((v, i) => Math.abs(target[i] - v) > .001)) shiftRaf = requestAnimationFrame(move);
    };
    let hoverTo = 0;
    const point = (x, y, over) => { target = [x, y]; hoverTo = over; if (!shiftRaf) shiftRaf = requestAnimationFrame(move); };

    const canvas = el('hero__particles', 'canvas');
    const scene = createScene(canvas, PARTICLE_VS, PARTICLE_FS, [['aGrid', 2], ['aRnd', 4], ['aRnd2', 2]]);
    const area = scene ? el('hero__view') : hero;
    hero.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = area.getBoundingClientRect();
      point(clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1), clamp(1 - (e.clientY - r.top) / r.height * 2, -1, 1), 1);
    });
    hero.addEventListener('pointerleave', () => point(0, 0, 0));
    if (!scene) return;

    /* 화면 구조: 캔버스는 히어로 전체 뒤에 고정, 제목은 폭발하는 동안 멈춰 있음 */
    const sky = el('hero__sky'), flash = el('hero__flash'), pin = el('hero__pin'), fit = $('.hero__fit');
    sky.setAttribute('aria-hidden', 'true');
    area.append(canvas, flash); sky.append(area); hero.prepend(sky);
    fit.before(pin); pin.append(fit);
    hero.classList.add('is-particle');
    ghost.textContent = ''; addChars(ghost, word);
    $$('.hero__char', title).forEach(c => {   // 터질 때 글자마다 날아갈 방향
      const a = Math.random() * 2 * Math.PI, d = .8 + Math.random() * 1.6;
      c.style.setProperty('--bx', (Math.cos(a) * d).toFixed(2) + 'em');
      c.style.setProperty('--by', (Math.sin(a) * d).toFixed(2) + 'em');
      c.style.setProperty('--br', (Math.random() * 140 - 70).toFixed(0) + 'deg');
      c.style.setProperty('--bd', (Math.random() * .35).toFixed(2) + 's');
    });

    /* 입자: 도넛 격자 + 떠다니는 먼지. 섞어 두면 앞쪽 일부만 그려도 고르게 뽑힘 */
    const small = !desk.matches, NU = small ? 230 : 380, NV = small ? 78 : 132, GRID = NU * NV;
    const N = GRID + (small ? 900 : 2600), HALO = Math.round(N * .14), rows = [];
    for (let i = 0; i < N; i++) {
      const row = Math.floor(i / NU), rnd = Array.from({ length: 6 }, Math.random);
      rows.push(i < GRID ? [(i % NU + (row % 2) * .5) / NU, row / NV, ...rnd] : [Math.random(), 2, ...rnd]);
    }
    for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rows[i], rows[j]] = [rows[j], rows[i]]; }
    scene.fill(rows.flat());

    const { gl } = scene;
    let dpr = 1, ring = 1;
    const size = () => {
      dpr = scene.resize(small ? 2 : 1.75);
      const words = $$('.hero__word', title), left = Math.min(...words.map(w => w.offsetLeft)), right = Math.max(...words.map(w => w.offsetLeft + w.offsetWidth));
      ring = (right - left) * PARTICLE.ringSize / 2;   // 링 지름 = 제목 글자 폭보다 조금 크게
    };
    new ResizeObserver(size).observe(canvas);
    document.fonts?.ready.then(size);

    const smoothstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
    const flashAt = (opacity, scale, offset) => ({ opacity, transform: `translate(-50%,-50%) scale(${scale})`, offset });
    let s = scrollY / innerHeight, burst = 0, after = 0, settle = 0, on = false, intro = 0, ptr = [0, 0], hover = 0;
    let clock = 4, last = 0, raf = 0, visible = true;

    const draw = now => {
      raf = 0;
      if (!visible || !ok()) { last = 0; return; }
      raf = requestAnimationFrame(draw);
      const dt = last ? Math.min((now - last) / 1000, .05) : 0, k = f => 1 - Math.pow(f, dt * 60), raw = scrollY / innerHeight;
      last = now; clock += dt;
      s += (raw - s) * k(.86);
      ptr = ptr.map((v, i) => v + (target[i] - v) * k(.92));
      hover += (hoverTo - hover) * k(.93);
      intro += (1 - intro) * k(.965);

      /* 스크롤하면 링이 커지다가 trigger 지점에서 터지고, 위로 돌아오면 다시 뭉침 */
      const charge = smoothstep(0, PARTICLE.trigger, s);
      if (!on && s > PARTICLE.trigger * .97) {
        on = true;
        flash.animate([flashAt(0, .25, 0), flashAt(1, .6, .12), flashAt(0, 1.8, 1)], { duration: 1100, easing: 'cubic-bezier(.1,.7,.2,1)' });
      } else if (on && raw < PARTICLE.trigger * .7) on = false;
      burst = clamp(burst + (on ? dt / PARTICLE.burstTime : -dt / 1.1), 0, 1);
      after = on ? after + dt : Math.max(0, after - dt * 4);

      /* 은하로 모이기 시작하거나 textBack 초가 지나면 흩어진 글자가 다시 모임 */
      const isBack = on && (after > PARTICLE.textBack || (after > .7 && s > .95));
      hero.classList.toggle('is-burst', on); hero.classList.toggle('is-back', isBack);
      settle += (isBack - settle) * k(.94);
      title.style.scale = (1 + .14 * charge * (1 - settle)).toFixed(4);

      scene.syncTheme();
      gl.clear(gl.COLOR_BUFFER_BIT);
      const unit = Math.min(canvas.width * .37, canvas.height * .325);
      scene.set({
        uRes: [canvas.width / 2, canvas.height / 2], uDpr: dpr, uTime: clock, uFit: unit,
        uRing: ring * dpr / (unit * 1.31), uGrow: PARTICLE.grow, uCharge: charge, uBurst: burst, uAfter: Math.min(after, 6),
        uGather: smoothstep(.92, 1.42, s) * burst, uTilt: smoothstep(1.38, 1.9, s), uOut: smoothstep(1.85, 2.5, s),
        uIntro: intro, uPtr: ptr, uHover: hover, uHalo: 1,
      });
      gl.drawArrays(gl.POINTS, 0, HALO);   // 번지는 빛
      scene.set({ uHalo: 0 });
      gl.drawArrays(gl.POINTS, 0, N);
    };
    new IntersectionObserver(en => { visible = en[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(draw); }).observe(area);
    onHeader(); measureAll();
  })();
})();
