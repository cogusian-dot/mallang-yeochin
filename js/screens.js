// 화면 속 화면: 폰 영상(생각 풍선)과 컴퓨터의 클로드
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
