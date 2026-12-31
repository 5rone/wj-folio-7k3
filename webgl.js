/* WebGL 배경 설정과 셰이더 (main.js 에서 사용) — 색은 0~1 사이 RGB */

/* 01 메인 비주얼 파티클 */
const PARTICLE = {
  ringSize: 1.16,    // 처음 링 지름 = 글자 폭의 몇 배
  grow: 1.75,        // 터지기 직전 몇 배까지 커질지
  trigger: .36,      // 화면 높이의 몇 배만큼 스크롤하면 터질지
  burstTime: 1.9,    // 폭발이 퍼지는 시간(초)
  textBack: 2,       // 스크롤을 멈춰도 터지고 이만큼(초) 지나면 글자가 다시 모임
  // top 초록 → mid 청록 → low 파랑
  dark:  { top: [.24, .96, .68], mid: [.10, .70, .90], low: [.10, .42, .98], glow: [.86, 1.0, .97] },
  light: { top: [.00, .72, .46], mid: [.00, .58, .78], low: [.02, .36, .94], glow: [.00, .36, .66] }
};

/* 02 소개 유리 타일 (색은 PARTICLE 과 같이 씀) */
const TILES = {
  size: 1.1,      // 타일 크기 배율
  start: .45,     // 섹션 윗변이 화면의 이 높이까지 올라오면 켜지기 시작
  spread: .95,    // 다 켜질 때까지 스크롤 길이 (화면 높이의 배수)
  dim: .38        // 글이 나온 뒤 밝기
};

const PARTICLE_VS = `
precision highp float;
attribute vec2 aGrid; attribute vec4 aRnd; attribute vec2 aRnd2;
uniform vec2 uRes; uniform float uTime, uDpr, uFit, uCharge, uBurst, uAfter, uGather, uTilt, uOut, uLight, uIntro, uHalo, uRing, uGrow, uCols;
uniform vec2 uPtr; uniform float uHover;
uniform vec3 uTop, uMid, uLow, uGlow;
varying vec3 vCol; varying float vA, vGlint;
const float PI = 3.14159265;
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
/* 물결치는 표면: u = 둘레, v = 단면. 바깥쪽은 둥근 테두리, 안쪽은 가운데까지 이어진 면.
   돌려주는 값: xyz = 위치, w = 물결 높이 */
vec4 surf(float u, float v, float t){
  float amp = .85 + .55 * uCharge, q = min(abs(v / PI - 1.) * 2., 1.);   // q: 가운데 0 → 테두리 1
  float w = .40 * sin(u * 4. + v * 3. + t) + .22 * sin(u * 7. - v * 4. - t * 1.2) + .36 * sin(u * 3. - v * 5. + t * .7) + .15 * sin(u * 11. + v * 5. - t * .9);
  vec3 c = vec3(cos(u), sin(u), 0.);
  float R = .82 + .030 * sin(u * 3. + t * .7) + .026 * sin(u * 2. - t * .5);
  vec2 m = c.xy * q;   // 가운데는 한 점으로 모이지 않게 평면 물결로 바꿈
  w = mix(.62 * sin(m.x * 4.4 + m.y * 2.4 + t) + .52 * sin(m.y * 5.2 - m.x * 2.0 - t * .8) + .30 * sin(m.x * 7.2 - m.y * 6.2 + t * .6), w, smoothstep(.25, .95, q));
  float d = .132 * w * amp, r = .45 + d;
  if (q < 1.) return vec4(c * R * q + vec3(0., 0., v < PI ? 1. : -1.) * (r + .10 * (1. - q * q)), d);
  return vec4(c * R + (c * cos(v) + vec3(0., 0., 1.) * sin(v)) * r, d);
}
void main(){
  float t = uTime, dust = step(1.5, aGrid.y);

  /* 1) 원반: 점들이 격자로 깔린 둥근 표면이 물결침 */
  float u = aGrid.x * 2. * PI + t * .06, v = aGrid.y * 2. * PI;
  float tt = t * .8, h0 = .012;
  vec4 sf = surf(u, v, tt);
  vec3 ring = sf.xyz, rim0 = vec3(cos(u), sin(u), 0.) * .82;
  float inner = min(abs(aGrid.y * 2. - 1.) * 2., 1.), side = v < PI ? 1. : -1.;
  vec3 n = normalize(cross(surf(u + max(h0, h0 / max(inner, .05)), v, tt).xyz - ring, surf(u, v - h0 * side, tt).xyz - ring));
  vec3 smoothN = inner < 1. ? vec3(0., 0., side) : normalize(ring - rim0);
  if (dot(n, smoothN) < 0.) n = -n;
  float fold = sf.w;   // 솟은 주름 +, 골 -
  /* 가운데로 갈수록 한 줄의 점 수를 절반씩 줄여 간격을 고르게 */
  float keep = 1., lvl = -log2(max(inner, .01)), idx = floor(aGrid.x * uCols + .01), step2 = 2.;
  for (int k = 1; k < 7; k++) { if (mod(idx, step2) > .5) keep *= 1. - smoothstep(float(k) - 1., float(k), lvl); step2 *= 2.; }
  if (dust > .5) { ring = normalize(aRnd.xyz - .5) * (1.1 + 1.6 * aRnd.w); n = vec3(0., 0., 1.); fold = 0.; keep = 1.; }
  float ry = uPtr.x * .38 + .16 * sin(t * .3) + .10, rx = -uPtr.y * .30 - .24 + .06 * sin(t * .23);
  ring.xz *= rot(ry); ring.yz *= rot(rx); n.xz *= rot(ry); n.yz *= rot(rx);
  vec3 base = ring;
  ring *= mix(uRing * mix(1., uGrow, uCharge), 1., dust);

  /* 입체감: 앞면만 보이고, 위쪽 조명·주름·가장자리 빛으로 음영 */
  vec3 toCam = normalize(vec3(0., 0., 4.2) - ring);
  float face = dust > .5 ? 1. : dot(n, toCam);
  float lit = max(dot(n, normalize(vec3(-.45, .75, .55))), 0.);
  float back = max(dot(n, normalize(vec3(.6, -.7, .25))), 0.);
  float rim = pow(1. - clamp(face, 0., 1.), 2.4) * step(0., face);
  float front = smoothstep(-.04, .16, face);
  float ringA = front * (.20 + .80 * pow(lit, 2.5) + .42 * back * back + .95 * rim + 4.2 * max(fold, 0.) - 2.4 * max(-fold, 0.)) + (1. - front) * .035;
  ringA = clamp(ringA, .035, 1.15) * keep;

  /* 2) 폭발: 입자마다 방향·속도가 달라 가루처럼 흩어짐 */
  vec3 dir = normalize(base * vec3(1., 1., .7) + (aRnd.xyz - .5) * 1.25 + vec3(0., 0., .15));
  float jet = sin(base.x * 6.5 + sin(base.y * 5.) * 2.) * sin(base.y * 7.3 + 1.3) + .5 * sin(atan(base.y, base.x) * 13. + base.z * 6.);
  jet = smoothstep(-.35, 1.1, jet);
  dir = normalize(mix(dir, normalize(base * vec3(1., 1., .6)), jet * .72));
  float speed = mix(.12 + 1.25 * pow(aRnd.w, 2.2), .45 + 2.5 * pow(aRnd.w, 1.2), jet);
  float e = clamp(uBurst * 1.18 - aRnd2.x * .18, 0., 1.); e = 1. - pow(1. - e, 4.);
  vec3 boom = ring * (1. - .35 * e) + dir * speed * e;
  vec3 q = boom * 1.5 + aRnd2.y * .6;
  boom += e * .22 * vec3(sin(q.y * 1.7 + t * .5), sin(q.z * 1.9 + t * .4 + 2.), sin(q.x * 1.6 - t * .45));
  boom *= 1. + .06 * uAfter * e; boom.y -= e * .05 * uAfter * (.4 + aRnd.x);

  /* 3) 은하: 나선 팔을 따라 다시 모임 */
  float rr = .04 + 1.85 * pow(aRnd.w, .95);
  float arm = floor(aRnd.x * 2.) * PI;
  float sp = (aRnd.y - .5); sp = sign(sp) * pow(abs(sp) * 2., 3.2);
  float th = arm + log(rr + .22) * 3.3 + sp * 1.7 + t * .10;
  float rs = rr + (aRnd.z - .5) * .16;
  float core = exp(-rr * 2.6);
  vec3 gal = vec3(cos(th) * rs * 1.12, (aRnd2.x - .5) * (.07 + .5 * core) + pow(aRnd2.y, 9.) * .55 * (aRnd.z - .35), sin(th) * rs);
  gal.yz *= rot(mix(.42, .035, uTilt) + uPtr.y * .06); gal.xy *= rot(-.05 - uPtr.x * .03);
  float g = smoothstep(0., 1., clamp(uGather * 1.45 - aRnd2.y * .45, 0., 1.));
  vec3 p = mix(boom, gal, g);

  /* 4) 별가루로 흩어지며 사라짐 */
  p += normalize(gal + (aRnd.zxy - .5) * 1.6) * uOut * (.4 + 2.2 * aRnd.x);

  p += (1. - uIntro) * dir * (1.1 * aRnd.w + .25);

  /* 마우스가 닿으면 비켜남 */
  float cam = 4.2, z = cam - p.z;
  vec2 s = p.xy / max(z, .05) * cam;
  vec2 ptr = uPtr * vec2(uRes.x, uRes.y) / uFit;
  vec2 dm = s - ptr; float dl = length(dm);
  float push = uHover * exp(-dl * dl * 7.) * mix(.20, .30, e);
  s += dm / max(dl, .001) * push;

  gl_Position = vec4(s * uFit / uRes, 0., 1.);
  if (z < .35) gl_Position = vec4(2., 2., 0., 1.);

  /* 반짝임 */
  float tw = pow(.5 + .5 * sin(t * (1.2 + 3.6 * aRnd.z + 5. * (1. - e) * uBurst) + aRnd2.y * 40.), 10.);
  float loose = max(e, g);
  float glint = step(.965, aRnd2.x);
  vGlint = glint * loose;
  float px = mix(mix(1.3, 2.7, front) + rim * .7 + max(fold, 0.) * 5. + uCharge * 1.5, 1.5 + 2.0 * aRnd2.y * aRnd2.y, loose) + tw * 1.6 * loose + glint * loose * (2.5 + 9. * tw);
  px *= mix(1., 1.32, uLight) * mix(1., mix(9., 7., uLight), uHalo);
  gl_PointSize = clamp(px * uDpr * cam / z * min(1., uFit / (uDpr * 560.) + .35), 1., mix(26., 60., uHalo) * uDpr);

  float h = mix(clamp(base.y * .46 + .5, 0., 1.), clamp(.25 + rr * .40 + aRnd.y * .25, 0., 1.), g);
  vec3 col = h > .5 ? mix(uMid, uTop, (h - .5) * 2.) : mix(uLow, uMid, h * 2.);
  float hot = clamp((rim * .55 + lit * lit * .22 + max(fold, 0.) * 1.6) * front * (1. - dust) * (1. - loose) + tw * tw * .55 * loose + exp(-uBurst * 5.) * step(.001, uBurst) * .32 + g * (1. - min(abs(sp) * 5., 1.)) * .16 + push * 1.5, 0., 1.);
  vCol = mix(col, uGlow, hot);
  float a = mix(ringA * mix(1., .30 + .5 * tw, dust), (.42 + .75 * tw + glint * .3) * mix(1., 2.3, exp(-uBurst * 3.)), loose);
  a = mix(a, .34 + .6 * tw + .30 * (1. - min(abs(sp) * 4., 1.)), g);
  a *= smoothstep(.35, 1.1, z);
  a *= mix(1., step(.86, aRnd2.y) * (.35 + tw), smoothstep(.05, .9, uOut));
  a *= smoothstep(0., .5, uIntro) * (1. + .6 * uCharge * (1. - e));
  a = mix(a, pow(clamp(a, 0., 1.), mix(.62, 1.25, smoothstep(.1, .8, uOut))) * 1.12, uLight);   // 흰 바탕에서는 옅은 점도 진하게
  vA = mix(clamp(a, 0., 1.2), a * mix(.045, .030, uLight), uHalo); vGlint *= 1. - uHalo;
}`;

const PARTICLE_FS = `
precision highp float;
uniform float uLight, uHalo; varying vec3 vCol; varying float vA, vGlint;
void main(){
  vec2 p = gl_PointCoord * 2. - 1.; float d = length(p);
  float core = smoothstep(1., .25, d) * mix(1., exp(-d * d * 3.), uHalo);
  float star = exp(-d * 7.) * 1.3 + (exp(-abs(p.x) * 22.) * exp(-abs(p.y) * 3.2) + exp(-abs(p.y) * 22.) * exp(-abs(p.x) * 3.2)) * smoothstep(1., .5, d);
  float a = clamp(mix(core, star, step(.01, vGlint) * min(vGlint * 1.5, 1.)) * vA, 0., 1.);
  gl_FragColor = vec4(vCol * a, a * mix(.6, 1., uLight));
}`;

const TILE_VS = `
precision highp float;
attribute vec2 aId, aUv, aRnd;
uniform vec2 uRes; uniform float uTile, uP, uDim, uVel, uHover, uReach; uniform vec2 uPtr;
varying vec2 vUv, vW; varying vec4 vS;
const float TILT = 1.13, CAM = 9.5;
/* 평평한 바닥을 눕혀서 본 원근. 돌려주는 값: 화면 좌표(타일 단위), 배율 */
vec3 floorAt(vec2 w, float lift){
  float y = w.y * cos(TILT) + lift * sin(TILT), k = CAM / max(CAM + w.y * sin(TILT) - lift * cos(TILT), .6);
  return vec3(w.x * k, y * k + uRes.y / uTile * .33 - CAM * cos(TILT) / sin(TILT), k);
}
void main(){
  float h = aRnd.x, h2 = aRnd.y;
  /* 화면 가운데서 번짐: 타일이 살짝 아래에서 올라와 자리 잡으며 켜짐 */
  vec3 c0 = floorAt(aId, 0.);
  float dist = length(c0.xy) + (h - .5) * 1.1, front = uP * (uReach + 2.4);
  float on = smoothstep(0., 1.7, front - dist);
  float x = (front - dist - 1.) / .8, flash = exp(-x * x) * (1. - smoothstep(.92, 1., uP));
  vec3 p = floorAt(aId + aUv * mix(.60, .91, on), (1. - on) * -.55);
  vec2 ndc = p.xy * uTile / (uRes * .5); float wq = 1. / p.z;
  gl_Position = vec4(ndc * wq, 0., wq);

  vec2 n0 = c0.xy * uTile / (uRes * .5);
  float dl = length(c0.xy - uPtr * uRes * .5 / uTile), near = uHover * exp(-dl * dl * .40);
  float pool = exp(-(n0.x * n0.x * 1.7 + (n0.y + .12) * (n0.y + .12) * 2.2));
  float power = .16 + .52 * pool + step(.80, h2) * .42 + step(.93, h) * .25 + near * .7 + uVel * step(.7, h) * .22 + flash * .6;
  float fade = uDim * smoothstep(0., .4, on) * smoothstep(.20, .46, c0.z) * (1. - smoothstep(.70, 1.30, length(n0 * vec2(.92, .80))));
  vUv = aUv; vW = aId + aUv;
  vS = vec4(power, fade, clamp(ndc.y * .75 + .52, 0., 1.), flash + near * .5);
}`;

const TILE_FS = `#extension GL_OES_standard_derivatives : enable
precision highp float;
varying vec2 vUv, vW; varying vec4 vS;
uniform vec3 uTop, uMid, uLow, uGlow; uniform float uLight;
void main(){
  vec2 q = abs(vUv) - .5 + .17; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .17;
  float vPx = max(fwidth(d), .0005), inside = smoothstep(vPx * .8, -vPx * .8, d); if (inside <= 0.) discard;
  float i = max(-d, 0.);
  /* 모서리에서 꺾이지 않는 부드러운 가장자리 거리 */
  vec2 ed = max(.5 - abs(vUv), 0.); float si = -log(exp(-ed.x * 13.) + exp(-ed.y * 13.)) / 13.;
  si = mix(i, max(min(si + .012, i + .03), 0.), smoothstep(0., .05, i));

  /* 유리: 빛을 받는 위 왼쪽 모서리가 밝고, 반대쪽 모서리로 빛이 맺힘 */
  vec2 dir = normalize(vUv + 1e-4); float to = dot(dir, normalize(vec2(-.40, .92)));
  float side = .38 + .95 * pow(max(to, 0.), 1.6) + .55 * pow(max(-to, 0.), 2.4);
  float glow = (exp(-si / .045) * .60 + exp(-si / .15) * .46) * side * vS.x;
  float line = max(vPx, .009);
  float rim = exp(-pow((i - line) / line, 2.)) * (.10 + vS.x * side) * .62;
  float inner = exp(-pow((i - .062) / .010, 2.)) * side * vS.x * .10;                       // 유리 두께
  float sheen = exp(-pow((vUv.x * .75 - vUv.y - .10) / .15, 2.)) * (.35 + .9 * pow(.5 + .5 * sin(vW.x * .55 - vW.y * .38 + .8), 4.));   // 바닥을 가로지르는 반사광
  sheen *= (.05 + .16 * vS.x) * smoothstep(0., .1, i);
  float body = .035 + .13 * vS.x * (.55 + .45 * (vUv.y + .5));

  float y = vS.z; vec3 tint = y > .5 ? mix(uMid, uTop, (y - .5) * 2.) : mix(uLow, uMid, y * 2.);
  float g = 1. - exp(-(glow + inner + body + sheen * .5) * 1.25);
  vec3 dark = tint * g + uGlow * clamp(rim * .75 + sheen * .30 + pow(glow, 2.) * .28 + vS.w * rim * .3, 0., 1.);
  float ink = clamp(1. - exp(-(glow * 1.15 + inner + body * .75 + rim * .85)) - sheen * .35, 0., 1.);
  float al = inside * vS.y;
  gl_FragColor = mix(vec4(dark * al, clamp(max(dark.r, max(dark.g, dark.b)), 0., 1.) * al), vec4(tint * ink * al, ink * al), uLight);
}`;

/* 셰이더 연결 — attrs: [이름, 개수] 목록. 지원하지 않으면 null */
function createScene(canvas, vs, fs, attrs, extension) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl || (extension && !gl.getExtension(extension))) return null;
  const prog = gl.createProgram();
  [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([type, src]) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
  });
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); return null; }
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  const stride = attrs.reduce((n, a) => n + a[1], 0) * 4;
  let offset = 0;
  attrs.forEach(([name, n]) => {
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, n, gl.FLOAT, false, stride, offset);
    offset += n * 4;
  });
  gl.enable(gl.BLEND);
  gl.clearColor(0, 0, 0, 0);

  const loc = {};
  for (let i = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) {
    const { name } = gl.getActiveUniform(prog, i);
    loc[name] = gl.getUniformLocation(prog, name);
  }
  let theme = '';
  return {
    gl,
    set(values) {   // 숫자는 float, 배열은 vec2 · vec3
      for (const name in values) {
        const v = values[name];
        if (v.length) gl[`uniform${v.length}fv`](loc[name], v); else gl.uniform1f(loc[name], v);
      }
    },
    fill(data) { gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); },
    resize(maxDpr) {   // 화면 배율에 맞춘 크기. 실제로 쓴 배율을 돌려줌
      const dpr = Math.min(devicePixelRatio || 1, maxDpr);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      return dpr;
    },
    syncTheme() {   // 다크/라이트가 바뀌면 색과 섞는 방식 교체
      const next = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      if (next === theme) return theme;
      theme = next;
      const light = theme === 'light', c = PARTICLE[theme];
      this.set({ uTop: c.top, uMid: c.mid, uLow: c.low, uGlow: c.glow, uLight: light ? 1 : 0 });
      gl.blendFunc(gl.ONE, light ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE);
      return theme;
    },
  };
}
