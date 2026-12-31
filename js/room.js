// 채현이 방
const ROOM = { L: -7.9, D2: -6.25, R: 4.5, B: -3, H: 6.6, DOOR: -.72, BEDTOP: .78 };
function buildRoom(scene) {
  const R = {}, r = grp(scene), wall = M('#F0BFC4', { b: .03, rim: .02 }), wall2 = M('#E3A5AE', { b: .03, rim: .02 }), wood = M('#C98F5E'), woodD = M('#A97046'), cream = M('#FFF6E8');
  // 바닥
  const fl = add(r, new THREE.PlaneGeometry(12.8, 10), new THREE.MeshStandardMaterial({ roughness: .85, bumpMap: BUMP, bumpScale: .02, map: canvasTex(1024, 1024, (g, w, h) => { const c = ['#DDB083', '#D7A777', '#E3B98D', '#D9AB7D']; for (let y = 0; y < 14; y++) for (let x = -1; x < 8; x++) { g.fillStyle = c[(x * 3 + y * 7 + 30) % 4]; const X = x * 170 + (y % 2) * 85, Y = y * h / 14; g.fillRect(X, Y, 220, h / 14); g.fillStyle = 'rgba(120,70,30,.28)'; g.fillRect(X, Y, 3, h / 14); g.fillRect(X, Y, 220, 3); } }) }), -1.7, 0, 2, false); fl.rotation.x = -PI / 2;
  // 벽 (문 구멍)
  const dw = 1.6, dh = 3.1, w = (x0, x1, y0, y1, m = wall) => box(r, m, x1 - x0, y1 - y0, .2, (x0 + x1) / 2, (y0 + y1) / 2, ROOM.B - .1, .01).castShadow = false;
  w(ROOM.L, ROOM.D2 - dw / 2, 0, ROOM.H); w(ROOM.D2 + dw / 2, ROOM.DOOR - dw / 2, 0, ROOM.H); w(ROOM.D2 - dw / 2, ROOM.D2 + dw / 2, dh, ROOM.H); w(ROOM.DOOR + dw / 2, ROOM.R, 0, ROOM.H); w(ROOM.DOOR - dw / 2, ROOM.DOOR + dw / 2, dh, ROOM.H);
  for (const x of [ROOM.L - .1, ROOM.R + .1]) box(r, wall2, .2, ROOM.H, 10, x, ROOM.H / 2, 2, .01).castShadow = false;
  for (const [a, b] of [[ROOM.L, ROOM.D2 - dw / 2 - .1], [ROOM.D2 + dw / 2 + .1, ROOM.DOOR - dw / 2 - .1], [ROOM.DOOR + dw / 2 + .1, ROOM.R]]) box(r, cream, b - a, .24, .09, (a + b) / 2, .12, ROOM.B + .04, .03);
  box(r, cream, .09, .24, 8, ROOM.L + .04, .12, 1, .03); box(r, cream, .09, .24, 8, ROOM.R - .04, .12, 1, .03);
  // 화장실
  const ba = R.bath = grp(r, ROOM.DOOR, 0, ROOM.B - .2), tile = M('#CFEBEA', { em: '#CFEBEA', ei: .25 });
  box(ba, tile, 2.8, 3.8, .1, 0, 1.7, -3, .01); for (const x of [-1.25, 1.25]) box(ba, tile, .1, 3.8, 3, x, 1.7, -1.5, .01); box(ba, M('#BFD9DD'), 2.8, .04, 3.1, 0, 0, -1.5, .01);
  ell(ba, cream, .3, .2, .36, .45, .5, -2.35); cyl(ba, cream, .17, .24, .45, .45, .22, -2.4); box(ba, cream, .55, .6, .25, .45, .85, -2.75, .08);
  const frame = M('#FFF6E8'); box(r, frame, .13, dh + .12, .3, ROOM.DOOR - dw / 2 - .04, dh / 2, ROOM.B + .02, .04); box(r, frame, .13, dh + .12, .3, ROOM.DOOR + dw / 2 + .04, dh / 2, ROOM.B + .02, .04); box(r, frame, dw + .22, .14, .3, ROOM.DOOR, dh + .05, ROOM.B + .02, .04);
  R.door = grp(r, ROOM.DOOR - dw / 2 + .02, 0, ROOM.B + .02); const dm = M('#A6D6C6'); box(R.door, dm, dw - .04, dh - .04, .1, dw / 2 - .02, dh / 2, 0, .04); for (const y of [.85, 2.1]) box(R.door, M('#8FC7B4'), dw - .4, 1, .05, dw / 2 - .02, y, .04, .05); ell(R.door, M('#FFD36B', { r: .3 }), .07, .07, .07, dw - .2, 1.45, .11);
  R.sign = canvasTex(256, 96, () => {}); R.setSign = busy => R.sign.redraw((g, w, h) => { g.fillStyle = busy ? '#F06A5B' : '#FFF6E8'; g.fillRect(0, 0, w, h); g.fillStyle = busy ? '#fff' : '#7A5C48'; g.font = "52px Jua, sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(busy ? '사용 중' : '화장실', w / 2, h / 2 + 3); });
  R.setSign(false); plane(R.door, R.sign, .62, .23, dw / 2 - .02, 2.8, .062); R.doorOpen = 0; R.doorT = 0;
  // 방문과 바깥(눈 오는 날)
  { const X = ROOM.D2; box(r, frame, .13, dh + .12, .3, X - dw / 2 - .04, dh / 2, ROOM.B + .02, .04); box(r, frame, .13, dh + .12, .3, X + dw / 2 + .04, dh / 2, ROOM.B + .02, .04); box(r, frame, dw + .22, .14, .3, X, dh + .05, ROOM.B + .02, .04);
    const o = R.out = grp(r, X, 0, ROOM.B - .2); plane(o, canvasTex(256, 320, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#A9BEDC'); q.addColorStop(1, '#EAF1FA'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = '#C3A9A0'; g.fillRect(20, 120, 76, 130); g.fillStyle = '#A8B8A6'; g.fillRect(150, 90, 86, 160); g.fillStyle = '#FFE9B0'; for (const [x, y] of [[34, 140], [66, 140], [34, 180], [168, 112], [202, 112], [168, 152], [202, 192]]) g.fillRect(x, y, 18, 22); g.fillStyle = '#fff'; g.fillRect(14, 112, 88, 12); g.fillRect(144, 82, 98, 12); g.beginPath(); g.ellipse(128, 292, 190, 62, 0, 0, 7); g.fill(); for (let i = 0; i < 70; i++) { g.beginPath(); g.arc((i * 89) % w, (i * 61) % h, 1.5 + i % 4, 0, 7); g.fill(); } }), 4.2, 4.4, 0, 1.9, -2.9, { em: .7 }); box(o, M('#F6FAFF', { em: '#E6F0FC', ei: .3 }), 4.2, .04, 3, 0, 0, -1.5, .01); R.flakes = []; for (let i = 0; i < 40; i++) R.flakes.push(ell(o, M('#FFFFFF', { em: '#FFFFFF', ei: .5, nb: 1 }), .035, .035, .035, rand(-1.2, 1.2), rand(0, 3.4), rand(-2.6, -.3)));
    const d = R.door2 = grp(r, X - dw / 2 + .02, 0, ROOM.B + .02), m1 = M('#FBE7D3'), m2 = M('#F4D3BC'); box(d, m1, dw - .04, dh - .04, .1, dw / 2 - .02, dh / 2, 0, .04); for (const y of [.8, 1.95]) box(d, m2, dw - .4, .95, .05, dw / 2 - .02, y, .04, .05); ell(d, M('#FFD36B', { r: .3 }), .07, .07, .07, dw - .2, 1.42, .11);
    plane(d, canvasTex(300, 100, (g, w, h) => { g.fillStyle = '#FFF9F1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#F0A0B4'; g.lineWidth = 8; g.strokeRect(5, 5, w - 10, h - 10); g.fillStyle = '#B0566E'; g.font = '50px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('채현이 방', w / 2, h / 2 + 3); }), .82, .27, dw / 2 - .02, 2.72, .062);
    const mt = box(r, M('#D98C86', { b: .06 }), 1.3, .05, .7, X, .03, -2.3, .03); box(mt, M('#FFF3E4'), 1.1, .02, .5, 0, .025, 0, .01); for (const s of [-1, 1]) { ell(r, M('#F3F1EE'), .11, .08, .2, X + 1.05 + s * .14, .09, -2.55); }
    box(r, woodD, 1.0, .12, .08, -7.38, 2.55, ROOM.B + .05, .03); for (const x of [-7.68, -7.38, -7.08]) ell(r, M('#FFD36B', { r: .3 }), .045, .045, .09, x, 2.5, ROOM.B + .13);
    R.door2Hit = add(d, new THREE.BoxGeometry(dw, dh, .2), new THREE.MeshBasicMaterial(), dw / 2, dh / 2, .05, false); R.door2Hit.visible = false; R.d2 = 0; R.d2T = 0; R.out.visible = false; }
  // 창문
  const wx = -3.45; R.sky = canvasTex(256, 256, () => {}); plane(r, R.sky, 1.7, 1.7, wx, 3.55, ROOM.B + .012, { em: .75 });
  R.setSky = h => R.sky.redraw((g, w, H) => {
    const n = h < 6 || h >= 19, d = (h >= 17 && h < 19) || (h >= 6 && h < 7), q = g.createLinearGradient(0, 0, 0, H); const c = n ? ['#1B2150', '#4A4C8C'] : d ? ['#6C86C8', '#FFB98A'] : ['#6FC0F2', '#D6F0FF']; q.addColorStop(0, c[0]); q.addColorStop(1, c[1]); g.fillStyle = q; g.fillRect(0, 0, w, H);
    if (n) { g.fillStyle = '#fff'; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((i * 97) % w, (i * 53) % 170, 1 + i % 3, 0, 7); g.fill(); } g.fillStyle = '#FFF0B8'; g.beginPath(); g.arc(180, 66, 26, 0, 7); g.fill(); }
    else { g.fillStyle = 'rgba(255,255,255,.95)'; for (const [x, y] of [[60, 90], [180, 60]]) for (const [a, b, k] of [[0, 0, 22], [24, 6, 18], [-24, 6, 17], [8, -12, 18]]) { g.beginPath(); g.arc(x + a, y + b, k, 0, 7); g.fill(); } }
    g.fillStyle = n ? '#2F3566' : '#8CCB87'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(i * 52, 262, 46 + i % 2 * 12, 0, 7); g.fill(); }
  });
  for (const [ww, hh, x, y] of [[1.95, .13, 0, .9], [2.1, .16, 0, -.92], [.13, 1.9, -.92, 0], [.13, 1.9, .92, 0], [.08, 1.7, 0, 0], [1.7, .08, 0, 0]]) box(r, cream, ww, hh, .13, wx + x, 3.55 + y, ROOM.B + .06, .04);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) ell(r, M('#F5D48A'), .13, 1.12, .1, wx + s * (.98 + i * .16), 3.5, ROOM.B + .16); tube(r, woodD, [[wx - 1.4, 4.65, ROOM.B + .17], [wx + 1.4, 4.65, ROOM.B + .17]], .045);
  // 침대
  const bd = grp(r, -3.22, 0, -2.05); box(bd, wood, 3.25, .42, 1.62, 0, .32, 0, .1); for (const x of [-1.45, 1.45]) for (const z of [-.65, .65]) cyl(bd, woodD, .09, .08, .2, x, .08, z); box(bd, woodD, .16, 1.35, 1.66, -1.58, .72, 0, .08); box(bd, woodD, .14, .75, 1.66, 1.58, .5, 0, .07);
  box(bd, cream, 3.02, .32, 1.5, 0, .62, 0, .14); const pl = ell(bd, M('#FFFDF7'), .42, .19, .56, -1.08, .9, 0); pl.rotation.z = .16;
  R.blanket = grp(bd, .45, .78, 0); R.blk = box(R.blanket, M('#F29BB0'), 2.2, .5, 1.66, 0, .05, .02, .22); R.blk2 = box(R.blanket, M('#FFF3EC'), .32, .53, 1.7, -1.02, .06, .02, .14); for (let i = 0; i < 4; i++) for (const y of [-.02]) ell(R.blk, M('#FFD36B'), .09, .09, .02, -.55 + i * .5, y, .83); R.blanketH = .45; R.blanketX = .45;
  // 곰인형
  const be = grp(bd, 1.05, .98, .15), bm = M('#C99263'); R.bear = be; ell(be, bm, .2, .22, .18); ell(be, bm, .19, .17, .17, 0, .3, .02); for (const s of [-1, 1]) { ell(be, bm, .07, .07, .05, s * .14, .44, .02); ell(be, bm, .07, .12, .07, s * .2, .06, .06); ell(be, bm, .08, .08, .12, s * .12, -.14, .16); ell(be, M('#3A2320'), .02, .025, .02, s * .065, .32, .175); } ell(be, M('#F0D3B0'), .08, .06, .05, 0, .25, .17); ell(be, M('#3A2320'), .025, .018, .02, 0, .275, .215);
  // 인생네컷(5장). 각각 눌러서 바꿀 수 있어요
  const spots = [[-2.03, 3.98, .05], [-1.22, 4.1, -.04], [-.42, 4.02, .03], [.37, 4.12, -.05], [-2.05, 2.72, -.03]], tc = ['#F9A9B4', '#FFD36B', '#8AD8C0', '#8FB8E8', '#F9A9B4'];
  R.photos = spots.map(([x, y, z], i) => {
    const g = grp(r, x, y, ROOM.B + .03); g.rotation.z = z; const pic = plane(g, null, 1, 1, 0, 0, .025), back = add(g, rbox(1, 1, .03, .012), M('#FFFDF8', { nb: 1 })), tape = box(g, M(tc[i], { op: .9 }), .22, .08, .02, 0, 0, .035, .008); tape.rotation.z = i % 2 ? .15 : -.12;
    const hit = add(g, new THREE.BoxGeometry(1, 1, .2), new THREE.MeshBasicMaterial(), 0, 0, .05, false); hit.visible = false; hit.userData.photo = i;
    return { g, hit, set(cv) { const a = cv.width / cv.height, h = Math.min(1.12, .7 / a), w = h * a, t = new THREE.CanvasTexture(cv), m = pic.material; t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; if (m.map) m.map.dispose(); m.map = t; m.color.set('#ffffff'); m.needsUpdate = true; pic.scale.set(w, h, 1); back.scale.set(w + .05, h + .05, 1); hit.scale.set(w + .1, h + .1, 1); tape.position.y = h / 2 + .01; } };
  });
  // 옷장
  const wd = grp(r, 1.14, 0, -2.5); R.wardrobe = wd; box(wd, '#E8C79B', 1.5, 2.95, .95, 0, 1.55, 0, .12); for (const s of [-1, 1]) { box(wd, '#F3DAB5', .66, 2.6, .08, s * .355, 1.58, .47, .06); ell(wd, M('#8C5B3C'), .05, .09, .05, s * .09, 1.55, .54); } for (const x of [-.55, .55]) for (const z of [-.3, .3]) cyl(wd, woodD, .08, .07, .14, x, .06, z);
  box(wd, '#D88F6D', .62, .3, .55, -.35, 3.18, 0, .06); const ball = ell(wd, M('#FF8FA6'), .25, .25, .25, .38, 3.27, .1); ball.name = 'ball'; for (const a of [0, PI / 2]) { const q = add(wd, new THREE.TorusGeometry(.251, .011, 6, 30), M('#E86F8C'), .38, 3.27, .1); q.rotation.y = a + .4; }
  // GG 네온
  R.neonDraw = g => { g.shadowBlur = 0; g.clearRect(0, 0, 256, 128); g.font = "92px Jua, sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#FF5FA8'; g.shadowBlur = 22; g.fillStyle = '#FF5FA8'; g.fillText('채랭', 128, 70); g.shadowBlur = 5; g.fillStyle = '#FFEAF5'; for (let i = 0; i < 2; i++) g.fillText('채랭', 128, 70); }; const ng = canvasTex(256, 128, R.neonDraw); R.neon = plane(r, ng, 1.05, .52, 1.42, 4.45, ROOM.B + .05, { em: 1.1, tr: 1 }); R.neonTex = ng;
  // 책상·컴퓨터
  const dk = grp(r, 3.42, 0, -1.75); R.desk = dk; box(dk, '#FFF3E4', 1.95, .13, 2.1, 0, 1.2, 0, .05); for (const x of [-.85, .85]) for (const z of [-.9, .9]) box(dk, '#E9CDB0', .12, 1.15, .12, x, .6, z, .03);
  const mon = grp(dk, .3, 1.27, -.5); mon.rotation.y = -.3; box(mon, '#22242E', 1.6, .98, .09, 0, 1.04, 0, .05); box(mon, '#22242E', .12, .7, .08, 0, .35, -.05, .03); puck(mon, '#22242E', .26, .05, 0, .03, 0, .02);
  R.screen = canvasTex(640, 374, () => {}); R.scr = plane(mon, R.screen, 1.5, .877, 0, 1.04, .05, { em: .55 }); R.scr.material.color.set('#999999');
  R.drawScreen = (mode, t) => R.screen.redraw((g, w, h) => {
    if (mode === 'claude') return drawClaude(g, w, h, t);
    g.fillStyle = '#171A2B'; g.fillRect(0, 0, w, h); g.fillStyle = '#8FA3FF'; g.font = '68px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(new Date().toTimeString().slice(0, 5), w / 2, h / 2);
  });
  R.drawScreen('idle', 0);
  R.kb = grp(dk, -.5, 1.29, .2); R.kb.rotation.y = -.5; box(R.kb, '#23252F', .78, .06, .3, 0, 0, 0, .025); R.keys = []; const kc = ['#FF7AA8', '#FFB45E', '#FFE36B', '#7FE6A4', '#6CC7FF', '#B493FF']; for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) { const k = box(R.kb, M(kc[(i + j) % 6], { em: kc[(i + j) % 6], ei: .35, nb: 1 }), .068, .04, .068, -.32 + i * .08, .045, -.08 + j * .08, .012); k.castShadow = false; }
  ell(dk, M('#23252F'), .07, .05, .1, .02, 1.31, .2);
  // 편입수학 책
  R.book = grp(dk, -.12, 1.29, .72); R.book.rotation.y = -.35; const pg = canvasTex(320, 220, (g, w, h) => { g.fillStyle = '#FFFDF5'; g.fillRect(0, 0, w, h); g.fillStyle = '#C44B3A'; g.font = "26px Jua, sans-serif"; g.fillText('편입영어', 14, 34); g.fillStyle = '#4A3326'; g.font = "24px Georgia, serif"; ['candid', 'ubiquitous', 'whom / who'].forEach((s, i) => g.fillText(s, 16, 78 + i * 46)); ['솔직한', '어디에나', '목적격', '외우자!'].forEach((s, i) => g.fillText(s, 180, 44 + i * 46)); g.fillStyle = 'rgba(80,50,30,.25)'; g.fillRect(w / 2 - 2, 0, 4, h); }); box(R.book, '#F08CA6', .84, .04, .58, 0, 0, 0, .015); const pgm = plane(R.book, pg, .78, .53, 0, .03, 0); pgm.rotation.x = -PI / 2; 
  R.bookSt = grp(dk, .6, 1.27, .62); ['#D2604C', '#5E7FC4', '#F2C14E'].forEach((c, i) => { box(R.bookSt, c, .5, .1, .36, 0, .05 + i * .105, 0, .02).rotation.y = i * .2 - .2; });
  R.deskHp = grp(dk, .63, 1.15, 1.4); R.deskHp.rotation.y = -.3; headphoneModel(R.deskHp).scale.setScalar(.3);
  cyl(dk, '#F06A5B', .08, .08, .25, .75, 1.38, .05);
  R.pc = box(r, '#FFF1E6', .5, 1.0, .85, 4.05, .52, -.35, .06); const fan = add(r, new THREE.TorusGeometry(.14, .025, 8, 26), M('#7CF0D8', { em: '#5BE8CC', ei: 1, nb: 1 }), 4.05, .72, .085); const fan2 = fan.clone(); fan2.material = M('#FF8AC4', { em: '#FF6FB5', ei: 1, nb: 1 }); fan2.position.y = .34; r.add(fan2);
  // 게이밍 의자
  const ch = R.chair = grp(r, 1.72, 0, -1.2); ch.rotation.y = .95; const cr = M('#F08CA6'), cb = M('#FFF1E6'); box(ch, cb, .95, .2, .9, 0, .66, 0, .09); box(ch, cb, .9, 1.5, .2, 0, 1.45, -.46, .1); for (const s of [-1, 1]) { box(ch, cr, .17, 1.35, .24, s * .4, 1.45, -.43, .08); box(ch, cb, .12, .08, .5, s * .55, 1.05, .02, .04); box(ch, cb, .07, .35, .08, s * .55, .86, -.05, .03); } cyl(ch, '#8A8E9C', .07, .07, .45, 0, .4, 0); for (let i = 0; i < 5; i++) { const a = i * TAU / 5; const l = box(ch, cb, .09, .08, .48, Math.sin(a) * .22, .14, Math.cos(a) * .22, .03); l.rotation.y = a; ell(ch, cb, .06, .06, .06, Math.sin(a) * .44, .06, Math.cos(a) * .44); }
  // 포스터(직접 그린 게임풍 그림)·선반
  const post = (x, y, rot, f, W = .95, H = 1.3) => { const p = plane(r, canvasTex(190, 260, f), W, H, x, y, ROOM.B + .02); p.rotation.z = rot; p.userData.f = f; return p; };
  R.posters = [post(2.55, 3.65, -.04, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#7FC8E8'); q.addColorStop(1, '#FFD0DC'); g.fillStyle = q; g.fillRect(0, 0, w, h); for (let i = 0; i < 7; i++) { g.save(); g.translate(w / 2, 112); g.rotate(i * TAU / 7); g.fillStyle = '#FFFDF8'; g.beginPath(); g.ellipse(0, -44, 21, 34, 0, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#FFC93D'; g.beginPath(); g.arc(w / 2, 112, 24, 0, 7); g.fill(); g.fillStyle = '#A8324A'; g.font = '38px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('오월소녀', w / 2, 236); }),
    post(3.7, 3.75, .05, (g, w, h) => { g.fillStyle = '#F7D774'; g.fillRect(0, 0, w, h); g.fillStyle = '#6CBF7B'; g.beginPath(); g.arc(w / 2, 150, 72, PI, 0); g.fill(); g.fillRect(23, 148, 144, 26); g.fillStyle = '#3A2320'; for (const x of [72, 118]) { g.beginPath(); g.arc(x, 132, 9, 0, 7); g.fill(); } g.strokeStyle = '#3A2320'; g.lineWidth = 6; g.beginPath(); g.arc(95, 142, 13, .2, PI - .2); g.stroke(); g.font = '33px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('탱탱볼!', w / 2, 226); })];
  box(r, wood, 1.9, .1, .42, 3.15, 4.95, ROOM.B + .22, .04); const tr = grp(r, 2.55, 5.0, ROOM.B + .24), go = M('#FFCB45', { r: .3, m: .25 }); puck(tr, woodD, .16, .1, 0, .05, 0, .03); cyl(tr, go, .04, .06, .16, 0, .16, 0); ell(tr, go, .16, .17, .16, 0, .36, 0); for (const s of [-1, 1]) add(tr, new THREE.TorusGeometry(.07, .02, 6, 16), go, s * .17, .37, 0);
  const sl = grp(r, 3.15, 5.0, ROOM.B + .24); ell(sl, M('#7CC6F2'), .2, .17, .18, 0, .15, 0); for (const s of [-1, 1]) ell(sl, M('#3A2320'), .02, .03, .02, s * .06, .17, .165); const gem = add(r, new THREE.OctahedronGeometry(.17), M('#8FD6FF', { r: .15, em: '#4BA8E8', ei: .3 }), 3.75, 5.22, ROOM.B + .24); gem.scale.y = 1.3; R.gem = gem;
  // LED 띠·러그·쓰레기통·아령
  R.led = box(r, M('#FFA6C0', { em: '#FF7FA8', ei: 1.2, nb: 1, own: 1 }), 9.2, .05, .05, -.2, 6.15, ROOM.B + .05, .02); R.led.scale.x = 1.33; R.led.position.x = -1.7; R.led.castShadow = false;
  const rug = puck(r, '#FFF3EC', 1.75, .07, 0, .035, .75, .035); puck(r, '#F7A8B8', 1.45, .075, 0, .038, .75, .035); puck(r, '#FFF1DA', 1.12, .08, 0, .042, .75, .035);
  ell(r, M('#FF8FA6', { r: .4 }), .4, .4, .4, 3.75, .4, 1.15); const bs = cyl(r, '#8FB8E8', .24, .19, .5, 1.62, .25, -1.85); 
  // 철봉(운동할 때 등장)
  R.bar = grp(r); const st = M('#5F6577', { r: .4 }); for (const s of [-1, 1]) { box(R.bar, st, .13, 3.9, .13, s * 1.18, 1.95, 0, .05); box(R.bar, M('#E2574C'), .2, .12, 1.1, s * 1.18, .1, 0, .05); } const b = cyl(R.bar, st, .055, .055, 2.5, 0, 3.72, 0, 16); b.rotation.z = PI / 2; R.bar.visible = false;
  // 밥상
  R.table = grp(r); puck(R.table, wood, .86, .1, 0, .47, 0); for (const s of [-1, 1]) for (const z of [-1, 1]) cyl(R.table, woodD, .06, .05, .42, s * .5, .21, z * .42); R.table.visible = false;
  return R;
}
function dumb(g, s = 1) { const st = M('#8A8E9C', { r: .35 }); const c = cyl(g, st, .035 * s, .035 * s, .5 * s, 0, 0, 0, 12); c.rotation.z = PI / 2; for (const k of [-1, 1]) { const a = puck(g, '#E2574C', .15 * s, .1 * s, k * .2 * s, 0, 0, .03 * s); a.rotation.z = PI / 2; const b = puck(g, '#C8463C', .11 * s, .08 * s, k * .29 * s, 0, 0, .025 * s); b.rotation.z = PI / 2; } }
