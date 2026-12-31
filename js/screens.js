// 화면 속 화면: 폰 게임(생각 풍선)과 컴퓨터의 클로드
// m = {phase, p: 지난 시간, d: 길이, good}
function drawPhoneGame(g, w, h, t, m) {
  const u = Math.min(1, m.p / m.d), P = m.phase; g.save(); g.lineCap = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const base = P === 'recall' && u > .74; g.fillStyle = base ? '#4B6C8F' : '#3C8154'; g.fillRect(0, 0, w, h);
  if (base) { g.fillStyle = '#7FA3C4'; g.beginPath(); g.ellipse(w / 2, 112, 104, 52, 0, 0, 7); g.fill(); g.fillStyle = '#9FC4E2'; g.beginPath(); g.ellipse(w / 2, 108, 76, 36, 0, 0, 7); g.fill(); g.strokeStyle = '#D8F1FF'; g.lineWidth = 4; g.beginPath(); g.ellipse(w / 2, 108, 56 + Math.sin(t * 5) * 4, 26, 0, 0, 7); g.stroke(); }
  else {
    g.translate(-Math.sin(t * .5) * 24, 0); g.strokeStyle = '#D9C08A'; g.lineWidth = 62; g.beginPath(); g.moveTo(-90, h + 40); g.lineTo(w + 90, -40); g.stroke(); g.strokeStyle = '#5CB9DE'; g.lineWidth = 34; g.beginPath(); g.moveTo(-60, 10); g.quadraticCurveTo(70, 30, 110, 90); g.stroke();
    for (let i = 0; i < 12; i++) { const x = (i * 97) % (w + 120) - 60, y = i % 2 ? 14 + (i * 13) % 40 : h - 12 - (i * 17) % 34; g.fillStyle = '#255E3C'; g.beginPath(); g.arc(x, y + 5, 19, 0, 7); g.fill(); g.fillStyle = '#4FA068'; g.beginPath(); g.arc(x - 3, y, 16, 0, 7); g.fill(); }
  }
  const blob = (x, y, r, c, hp, hc, dead) => { g.globalAlpha = dead ? .55 : 1; g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(x, y + r * .9, r, r * .4, 0, 0, 7); g.fill(); g.fillStyle = dead ? '#8B93A0' : c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); if (dead) { g.strokeStyle = '#2A2F38'; g.lineWidth = 3; for (const k of [-1, 1]) { const X = x + k * r * .35; g.beginPath(); g.moveTo(X - 4, y - 5); g.lineTo(X + 4, y + 3); g.moveTo(X + 4, y - 5); g.lineTo(X - 4, y + 3); g.stroke(); } } else { for (const k of [-.3, .35]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x + r * k, y - r * .1, r * .24, 0, 7); g.fill(); g.fillStyle = '#222'; g.beginPath(); g.arc(x + r * k + 1, y - r * .06, r * .12, 0, 7); g.fill(); } } g.globalAlpha = 1; g.fillStyle = '#17301F'; g.fillRect(x - r * 1.3, y - r - 11, r * 2.6, 6); g.fillStyle = hc; g.fillRect(x - r * 1.3, y - r - 11, r * 2.6 * Math.max(0, hp), 6); };
  const big = (s, y, c, size = 32) => { const k = Math.min(1, m.p * 6); g.save(); g.translate(w / 2 + Math.sin(t * .5) * 24, y); g.scale(k, k); g.font = size + 'px Jua, sans-serif'; g.lineWidth = 7; g.lineJoin = 'round'; g.strokeStyle = '#3A2012'; g.strokeText(s, 0, 0); g.fillStyle = c; g.fillText(s, 0, 0); g.restore(); };
  const shot = (x0, y0, x1, y1, c, sp = 1.6, o = 0) => { const k = (t * sp + o) % 1; g.fillStyle = c; g.shadowColor = c; g.shadowBlur = 12; g.beginPath(); g.arc(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, 8, 0, 7); g.fill(); g.shadowBlur = 0; };
  let hx = 150 + Math.sin(t * 2.3) * 8, hy = 106 + Math.cos(t * 1.9) * 7, hp = .75, r = 17; const ex = 236 + Math.sin(t * 1.7) * 7, ey = 64 + Math.cos(t * 2.4) * 5, G = '#6FE08A', E = '#FF6B6B';
  if (base) { hx = w / 2; hy = 94; hp = .3 + (u - .74) * 2.7; } if (P === 'recall' && !base) { hx = 118; hy = 118; hp = .22; }
  if (P === 'lane') { for (let i = 0; i < 3; i++) { blob(84 + i * 22, 156 - i * 14, 8, '#7DB8FF', .8, G); blob(264 - i * 20, 40 + i * 12, 8, '#FF9A8F', m.good ? .3 : .9, E); } hp = m.good ? .85 : 1 - u * .8; blob(ex, ey, 17, '#F0685E', m.good ? 1 - u * .85 : .95, E); m.good ? shot(hx, hy, ex, ey, '#9EF0FF') : shot(ex, ey, hx, hy, '#FFB08A'); if (u > .45) big(m.good ? '골드 +300' : '체력 부족!', 62, m.good ? '#FFE27A' : '#FF9A8F', 26); }
  if (P === 'hit') { hp = Math.max(.12, .85 - u * .75); hx += Math.sin(t * 34) * 3; blob(ex - 14, ey + 8, 27, '#C8322F', .97, E); for (let i = 0; i < 3; i++) shot(ex - 14, ey + 8, hx, hy, '#FF7A4D', 2, i / 3); }
  if (P === 'team') { const X = 206, Y = 78, dead = m.kind !== 'close' && u > .4; blob(X, Y, 15, '#7DB8FF', Math.max(m.kind === 'close' ? .06 : 0, 1 - u * 2.4), G, dead); blob(X + 52, Y - 24, 17, '#F0685E', m.kind === 'close' ? .08 : .8, E); blob(X + 28, Y - 44, 15, '#F0685E', .9, E); shot(X + 52, Y - 24, X, Y, '#FFB08A', 2); hx = 108; hy = 124; if (dead) big('아군이 당했어요', 58, '#FF9A8F', 25); else if (m.kind === 'close' && u > .4) big('아깝다…', 58, '#FFFFFF', 26); }
  if (P === 'power') { r = 23; hp = .95; g.fillStyle = 'rgba(255,214,94,.35)'; g.beginPath(); g.arc(hx, hy, 38 + Math.sin(t * 9) * 5, 0, 7); g.fill(); for (let i = 0; i < 3; i++) blob(230 + i * 28, 78 - i * 20, 14, '#F0685E', .5, E, u > .22 + i * .2); if (u < .6) shot(hx, hy, 236, 70, '#FFE27A', 3); big(u > .62 ? '트리플 처치!' : u > .42 ? '더블 처치!' : '적 처치!', 36, '#FFE27A', 27); }
  if (P === 'recall' && !base) { g.strokeStyle = '#7DD8FF'; for (let i = 0; i < 3; i++) { const k = (t * .9 + i / 3) % 1; g.globalAlpha = 1 - k; g.lineWidth = 5; g.beginPath(); g.ellipse(hx, hy + 14 - k * 48, 32, 12, 0, 0, 7); g.stroke(); } g.globalAlpha = .3; g.fillStyle = '#9BE4FF'; g.fillRect(hx - 28, hy - 46, 56, 62); g.globalAlpha = 1; }
  blob(hx, hy, r, '#FFD25E', hp, hp < .35 ? '#FF9A4D' : G);
  if (!base && P !== 'recall') { g.fillStyle = '#FFF0B8'; g.save(); g.translate(hx + r - 1, hy - 4); g.rotate(-.6 + Math.sin(t * 9) * .5); g.fillRect(0, -3, r * 1.7, 6); g.restore(); }
  g.restore();
  if (P === 'recall' && !base) { g.fillStyle = 'rgba(12,22,34,.8)'; g.fillRect(w / 2 - 62, h - 34, 124, 22); g.fillStyle = '#7DD8FF'; g.fillRect(w / 2 - 59, h - 31, 118 * u / .74, 16); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '15px Jua, sans-serif'; g.fillText('귀환 중', w / 2, h - 22); }
  if (P === 'recall' && u > .68 && u < .8) { g.fillStyle = `rgba(255,255,255,${1 - Math.abs(u - .74) / .06})`; g.fillRect(0, 0, w, h); }
  if (P === 'hit') { const q = g.createRadialGradient(w / 2, h / 2, 50, w / 2, h / 2, 190); q.addColorStop(0, 'rgba(230,30,20,0)'); q.addColorStop(1, `rgba(230,30,20,${.55 + Math.sin(t * 16) * .2})`); g.fillStyle = q; g.fillRect(0, 0, w, h); }
  g.fillStyle = 'rgba(10,20,30,.4)'; g.beginPath(); g.arc(44, h - 40, 29, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(44 + Math.cos(t * 2.3) * 11, h - 40 + Math.sin(t * 1.9) * 11, 13, 0, 7); g.fill();
  [[w - 34, h - 34, 23, '#F2A03D'], [w - 78, h - 26, 15, '#6FB7FF'], [w - 72, h - 64, 15, '#B98BFF'], [w - 34, h - 80, 15, '#6FE0A4']].forEach(([x, y, q, c], i) => { const on = Math.floor(t * 3) % 4 === i; g.fillStyle = c; g.beginPath(); g.arc(x, y, q * (on ? .88 : 1), 0, 7); g.fill(); g.strokeStyle = on ? '#fff' : 'rgba(20,20,40,.55)'; g.lineWidth = 3; g.stroke(); });
  g.fillStyle = 'rgba(12,22,34,.75)'; g.fillRect(w / 2 - 40, 0, 80, 22); g.font = '16px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#8CC6FF'; g.fillText(m.a, w / 2 - 19, 12); g.fillStyle = '#fff'; g.fillText(':', w / 2, 11); g.fillStyle = '#FF8F86'; g.fillText(m.b, w / 2 + 19, 12);
  if (P === 'win' || P === 'lose') { const W = P === 'win'; g.fillStyle = W ? 'rgba(20,50,110,.66)' : 'rgba(20,20,28,.78)'; g.fillRect(0, 0, w, h); if (W) { g.save(); g.translate(w / 2, h / 2); g.rotate(t * .4); g.fillStyle = 'rgba(255,222,120,.3)'; for (let i = 0; i < 10; i++) { g.rotate(PI / 5); g.beginPath(); g.moveTo(0, 0); g.lineTo(-22, -210); g.lineTo(22, -210); g.fill(); } g.restore(); } const k = Math.min(1, m.p * 5); g.save(); g.translate(w / 2, h / 2); g.scale(k, k); g.font = '64px Jua, sans-serif'; g.lineWidth = 11; g.lineJoin = 'round'; g.strokeStyle = W ? '#6A3A08' : '#0E1016'; g.strokeText(W ? '승리' : '패배', 0, 3); g.fillStyle = W ? '#FFE27A' : '#A9B4C8'; g.fillText(W ? '승리' : '패배', 0, 3); g.restore(); }
}
// 자기 전에 보는 영상(디저트 먹방)
function drawVideo(g, w, h, t) {
  const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#FFE3EA'); q.addColorStop(1, '#FFC4D2'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = '#E8B98C'; g.fillRect(0, 128, w, h - 128);
  const b = Math.abs(Math.sin(t * 3)) * 5, x = 128, y = 128 - b; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, 134, 66, 13, 0, 0, 7); g.fill();
  for (const [c, a, k] of [['#FFE9B8', 0, 22], ['#FFFFFF', 22, 9], ['#FF8FA6', 31, 6], ['#FFE9B8', 37, 20], ['#FFFFFF', 57, 12]]) { g.fillStyle = c; g.fillRect(x - 42, y - a - k, 84, k + 1); }
  for (const s of [-24, 0, 24]) { g.fillStyle = '#F2466A'; g.beginPath(); g.moveTo(x + s - 10, y - 74); g.quadraticCurveTo(x + s, y - 98, x + s + 10, y - 74); g.quadraticCurveTo(x + s, y - 58, x + s - 10, y - 74); g.fill(); g.fillStyle = '#6FAE55'; g.fillRect(x + s - 6, y - 88, 12, 4); }
  const f = (t * .5) % 1, fx = 252 - Math.sin(f * Math.PI) * 66, fy = 70 + Math.sin(f * Math.PI) * 22; g.strokeStyle = '#9AA0AE'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx + 60, fy - 36); g.stroke();
  g.fillStyle = '#3A2320'; g.font = '24px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('딸기케이크 먹방', w / 2, 20);
  g.fillStyle = 'rgba(40,20,20,.35)'; g.fillRect(14, h - 15, w - 28, 5); g.fillStyle = '#F0506A'; g.fillRect(14, h - 15, (w - 28) * ((t * .06) % 1), 5); g.beginPath(); g.arc(14 + (w - 28) * ((t * .06) % 1), h - 12.5, 6, 0, 7); g.fill();
}
const PROBLEMS = [
  ['candid 가 무슨 뜻이야?', ['숨김없이 말하는 느낌이에요', '비슷한 말은 frank, honest'], '솔직한'],
  ['Having eaten 은 뭐야?', ['접속사와 주어가 빠졌어요', '먹은 게 더 먼저 일어난 일'], '완료 분사구문'],
  ['It is … that 해석은?', ['앞의 It은 가짜 주어예요', 'that 뒤가 진짜 주어니까'], 'that 이하는 …하다'],
  ['ubiquitous 뜻은?', ['여기저기 다 있는 거예요', '비슷한 말은 omnipresent'], '어디에나 있는'],
  ['the man ( ) I met ?', ['met 의 목적어가 비었어요', '사람이고 목적격이니까'], 'whom'],
];
const PT = 11; // 한 문제에 11초
function drawClaude(g, w, h, t) {
  const [q, st, ans] = PROBLEMS[Math.floor(t / PT) % PROBLEMS.length], u = t % PT, F = (s) => `${s}px Jua, "Noto Sans KR", sans-serif`;
  g.fillStyle = '#FAF6EE'; g.fillRect(0, 0, w, h); g.fillStyle = '#EFE6D8'; g.fillRect(0, 0, w, 56); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#3D2E25'; g.font = F(34); g.fillText('Claude', 24, 30); g.textAlign = 'right'; g.font = F(26); g.fillStyle = '#A0583A'; g.fillText('편입영어', w - 24, 31);
  const qs = q.slice(0, Math.floor(u * 11)); g.font = F(46); const qw = g.measureText(q).width + 48; g.fillStyle = '#E6D9C6'; round(g, w - 20 - qw, 74, qw, 66, 24); g.fillStyle = '#3D2E25'; g.textAlign = 'left'; g.fillText(qs, w + 4 - qw, 109);
  if (u > 2.4 && u < 3.8) { g.fillStyle = '#D9774F'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(44 + i * 30, 186 + Math.sin(t * 8 - i) * 7, 9, 0, 7); g.fill(); } }
  if (u >= 3.8) { g.fillStyle = '#4A3A30'; g.font = F(43); st.forEach((s, i) => g.fillText(s.slice(0, Math.max(0, Math.floor((u - 3.8 - i * 1.5) * 14))), 28, 178 + i * 50)); }
  if (u > 7) { g.font = F(46); const a = '정답  ' + ans, aw = g.measureText(a).width + 52; g.fillStyle = '#D9774F'; round(g, 20, 278, aw, 76, 26); g.fillStyle = '#FFF9F0'; g.fillText(a, 46, 318); }
}
function round(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill(); }
// 마이크 없는 타원형 검정 헤드폰
function headphoneModel(p) {
  const g = grp(p), lea = M('#26252A', { r: .62, rim: .2 }), pad = M('#1B1A1E', { r: .7, rim: .16 }), met = M('#6B6862', { r: .3, m: .5, nb: 1 }), plate = M('#55524E', { r: .34, m: .5, nb: 1, rim: .2 });
  const arc = []; for (let i = 0; i <= 14; i++) { const a = PI * (.17 + .66 * i / 14); arc.push([Math.cos(a) * .95, Math.sin(a) * 1.0, 0]); } tube(g, lea, arc, .078, 40, 12).parent; g.children.forEach(c => { c.scale.z *= 2.2; });
  for (const s of [-1, 1]) {
    tube(g, met, [[s * .83, .5, 0], [s * .93, .36, 0], [s * 1.0, .2, 0], [s * 1.03, .02, -.02]], .038, 14, 8);
    const c = grp(g, s * .86, -.07, 0); c.rotation.z = s * .05; const cu = add(c, new THREE.TorusGeometry(.17, .085, 14, 34), pad, -s * .04, 0, 0); cu.rotation.y = PI / 2; cu.scale.set(.9, 1.22, 1);
    ell(c, lea, .11, .295, .235, s * .045, 0, 0); const ri = add(c, new THREE.TorusGeometry(.16, .016, 8, 36), met, s * .135, 0, 0); ri.rotation.y = PI / 2; ri.scale.set(.9, 1.28, 1); ell(c, plate, .035, .2, .142, s * .132, 0, 0);
  }
  return g;
}
