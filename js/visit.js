// 말랑 남친이 채현이 방에 놀러 와요. (주인 h 채현 / 손님 g 재혁) 같은 동작 코드를 몸만 바꿔서(asG) 써요
const VFOOD = BoyKit.FOODS; let GA = null, visitQ = null, lastVisit = -150, keepG = false, visitEnd = 0;
const visiting = () => !!(GA && GA.C.root.visible), visitX = () => clamp((HOST.root.position.x + GA.C.root.position.x) / 2 * .95, -.6, .6);
function guest() { if (GA) return GA; const P = GuestPack(), c = new P.Character(); c.setLook({ ...P.DEFAULT_LOOK }); c.root.visible = false; scene.add(c.root); return GA = { C: c, root: c.root, posture: 'floor', piece: null }; }
function asG(f) { const o = [C, root, posture, piece]; C = GA.C; root = GA.root; posture = GA.posture; piece = GA.piece; try { return f(); } finally { GA.posture = posture; GA.piece = piece;[C, root, posture, piece] = o; } }
function guestSay(t, d) { t = dots(t); lastSaid = t; bubWho = GA.C; if (!asking) boySay(t); bub.textContent = t; bub.classList.remove('pop'); void bub.offsetWidth; bub.classList.add('on', 'pop', 'him'); bubT = d || clamp(1.8 + t.length * .09, 2.2, 7); }
function mimic() { // 새해 장면: 채현이가 재혁이 동작을 거울처럼 따라 해요
  const h = HOST, g = GA.C, T = h.T, G = g.T; for (const k of ['rx', 'hy', 'lean', 'hX', 'hY0', 'knee', 'elbow']) if (k in T) G[k] = T[k]; for (const k of ['hZ', 'sway', 'twist', 'hY', 'hx', 'rz']) G[k] = -T[k]; const f = v => V(-v.x, v.y, v.z); G.FL = f(T.FR); G.FR = f(T.FL);
  if (h.arm.L.grip || T.L.w || T.R.w) g.hands(-.2, .72, .5, .2, .72, .5); else { G.L = { v: f(T.R.v) }; G.R = { v: f(T.L.v) }; } g.handK = 11; const a = h.face, b = g.face; if (a.eyes !== b.eyes || a.mouth !== b.mouth) g.expr(a.eyes, a.mouth, { blush: a.blush, puff: a.puff, browA: a.browA, big: a.big });
}
function stepGuest(dt) { if (visiting()) { const g = GA.C; if (partyTwo) mimic(); g.talking = Voice.speaking && bubWho === g; g.update(dt); } }
function hideG() { if (!GA) return; asG(() => { if (piece) { piece.parent && piece.parent.remove(piece); piece = null; } C.ungrip(); C.reset(true); }); GA.root.visible = false; if (bubWho === GA.C) { bubWho = HOST; bub.classList.remove('on', 'him'); } visitDish(null); }
let dish2 = null; const visitDish = g => { if (dish2) scene.remove(dish2); dish2 = g; if (g) scene.add(g); };
function* both(h, g) { // 둘이 동시에
  let a = true, b = true; try { a = !h.next().done; b = !asG(() => g.next()).done; while (a || b) { const dt = yield; if (a) a = !h.next(dt).done; if (b) b = !asG(() => g.next(dt)).done; } } finally { h.return(); asG(() => g.return()); }
}
function* slide(x, z, yaw, t = .45) { // 가까우면 등 돌리지 않고 종종걸음
  const p = root.position, a = root.rotation.y; if (posture !== 'floor' || p.y > .01 || Math.hypot(p.x - x, p.z - z) > 1.1 || C.T.knee > .5) { yield* walk(x, z, 2.2); yield* turn(yaw, .2); return; }
  const x0 = p.x, z0 = p.z, d = angTo(a, yaw), far = Math.hypot(x - x0, z - z0) > .06; yield* wait(t, e => { const u = Math.min(1, e / t), q = u * u * (3 - 2 * u); p.x = x0 + (x - x0) * q; p.z = z0 + (z - z0) * q; root.rotation.y = a + d * q; if (far) { const w = Math.sin(e * 22); C.T.FL.y = .08 + Math.max(0, w) * .1; C.T.FR.y = .08 + Math.max(0, -w) * .1; } }); C.T.FL.y = C.T.FR.y = .08; }
const HX = -.72, GX = .74, VZ = .35, LOOKIN = .38;
// ── 말풍선 티키타카 ── [누가(h 채현 / g 재혁), 대사, 표정·몸짓]
const CONVO = [
  [['h', '재혁아', 'nod'], ['g', '엉', 'nod'], ['h', '아니 그냥 불러봤엉', 'giggle'], ['g', '모야 ㅋㅋ', 'giggle']],
  [['g', '채미말엉\n(채현이 미지근 말랑 엉덩이)', 'sly'], ['h', '또 줄였지 우씨', 'mad'], ['g', '메롱', 'tongue']],
  [['h', '나 유미할까 레오나할까', 'think'], ['g', '유미', 'nod'], ['h', '유미는 재혁이한테 붙어있을수 있엉', 'love'], ['g', '그럼 유미 해야지', 'love']],
  [['h', '나 진짜 예뻤어! (당당)', 'proud'], ['g', '지금도 예뻐', 'love'], ['h', '히', 'giggle']],
  [['g', '방구 뀌었지', 'sly'], ['h', '우씨\n재혁이한테 옮은거야', 'mad'], ['g', '난 아닌데', 'sly'], ['h', '악랄하네', 'mad']],
  [['h', '나 보고싶었징', 'love'], ['g', '엄청', 'love'], ['h', '나두~~~~', 'love']],
  [['g', '나 오늘 편입수학 풀었어', 'proud'], ['h', '적분푸는 바보가 어딨어', 'giggle'], ['g', '바보 아니거든', 'mad']],
  [['g', '채랭이 볼 말랑하네', 'giggle'], ['h', '내가 만두냐뇨', 'mad'], ['g', '노릇노릇 만두', 'sly']],
  [['g', '내 비타민 왔네', 'love'], ['h', '너 반응해주면 나 신나버려', 'cheer'], ['g', '웅 더 신나도 돼', 'love']],
  [['h', '와리 이겼엉?!', 'cheer'], ['g', '나 너무 쎈데? ㅎㅎ', 'proud'], ['h', '지면 내가 안아줄겡', 'love'], ['g', '그럼 질래', 'giggle']],
  [['h', '나 진짜 많이 먹었어 (진지)', 'think'], ['g', '더 먹어\n귀여우니까', 'love'], ['h', '재혁이 최고당', 'cheer']],
];
const VF = { sorry: ['wide', 'frown', { browA: 1, blush: .65 }], nod: ['open', 'smile'], giggle: ['happy', 'grin', { blush: .75 }], sly: ['half', 'smirk', { blush: .5 }], mad: ['half', 'pout', { browA: -1, blush: .6 }], tongue: ['wink', 'tongue', { blush: .7 }], think: ['open', 'o'], love: ['happy', 'grin', { blush: .95 }], proud: ['happy', 'smirk', { blush: .6 }], cheer: ['happy', 'open', { blush: .7 }] };
function vpose(k, e) { // 지금 몸(C)으로 몸짓
  const T = C.T, w = (s) => Math.sin(e * s); T.hy = .58; T.lean = 0; T.hX = 0; T.sway = 0; T.hZ = w(4) * .05; T.elbow = 0;
  if (k === 'giggle') { C.hands(-.2, .9, .6, .2, .9, .6); T.hy = .56 + Math.abs(w(13)) * .025; } else if (k === 'love') { C.hands(-.58, .85 + w(8) * .07, .42, .58, .85 - w(8) * .07, .42); T.hZ = w(5) * .1; } else if (k === 'proud') { C.hands(-.44, .14, .16); T.elbow = 1.2; T.lean = -.12; T.hX = -.12; }
  else if (k === 'mad') { C.hands(.2, .5, .46, -.2, .44, .5); T.elbow = .6; T.hy = .58 + Math.max(0, w(12)) * .03; } else if (k === 'sorry') { C.hands(-.09, .5 + w(3) * .015, .56, .09, .5 - w(3) * .015, .56); T.hX = .1; T.hZ = w(1.6) * .06; } else if (k === 'think') { C.hands(-.2, .46, .48, .16, .84, .64); T.hZ = .12; } else if (k === 'cheer') { const h = Math.abs(w(7)); root.position.y = h * .16; C.hands(-.62, 1.05 + h * .1, .15); } else if (k === 'tongue') { T.lean = .16; T.hZ = .14 + w(10) * .05; C.hands(-.42, .16, .16, .5, .98, .5); T.elbow = .8; } else if (k === 'sly') { C.hands(-.44, .16, .2, .4, .6, .5); T.hZ = .1; } else { C.hands(-.5, .2, .1); T.hX = Math.max(0, w(8)) * .12 * (e < 1.2); }
}
const vexpr = k => C.expr(...(VF[k] || VF.nod));
function* side() { // 나란히 서서 서로 살짝 보기
  yield* both(slide(HX, VZ, LOOKIN), slide(GX, VZ, -LOOKIN));
}
function* line(who, text, k) {
  const H = who === 'h', sp = f => H ? f() : asG(f), ls = f => H ? asG(f) : f(); sp(() => { vexpr(k); C.boing(1.6); say(text); C.T.hY = 0; }); if (k === 'love') sp(() => burst('heart', 4, headTop(.4), 1.1)); ls(() => { C.expr('open', k === 'love' ? 'grin' : 'smile', { blush: k === 'love' ? .8 : .45 }); C.reset(); });
  let e = 0; const m = clamp(1.3 + text.length * .075, 1.7, 4.2); while (e < m || (Voice.speaking && e < 9)) { sp(() => { vpose(k, e); C.T.hY = H ? .18 : -.18; }); ls(() => { C.T.hY = H ? -.3 : .3; C.T.hZ = Math.sin(e * 2) * .04; C.T.hX = .04; }); e += yield; }
  sp(() => { root.position.y = 0; C.reset(); C.expr('open', 'smile', { blush: .5 }); });
}
function* chat(c) { for (const l of c) yield* line(...l); }
function* cuddle(kiss) { // 꼬옥 안고 뽀뽀
  const D = .545; yield* both(slide(-D - .12, VZ, .82), slide(D + .12, VZ, -.82));
  const me = f => { f(); asG(f); }; me(() => { C.expr('happy', 'smile', { blush: 1 }); C.boing(3); C.handK = 12; }); Sound.stretch(); const x0 = HOST.root.position.x, g0 = GA.root.position.x;
  let n = 0; yield* wait(3.6, e => { const u = Math.min(1, e / .45); HOST.root.position.x = x0 + (-D - x0) * u; GA.root.position.x = g0 + (D - g0) * u; const s = Math.sin(e * 2.1); HOST.T.hZ = -.13 - s * .03; GA.C.T.hZ = .13 - s * .03; me(() => { C.hands(-.3, .5, .3 + u * .62, .3, .62, .3 + u * .62); C.T.sway = 0; C.T.lean = .07 * u; C.face.squish = .12 + .1 * Math.abs(s); }); if (e > n) { n += .55; fx('heart', V(rand(-.5, .5), 2.1, .7), V(rand(-.25, .25), .8, .1), 1.6, { sway: .5 }); } });
  if (kiss) { me(() => { C.expr('happy', 'pout', { blush: 1 }); }); yield* wait(.55, () => me(() => { C.T.lean = -.04; C.T.hZ = 0; })); yield* wait(.4, () => me(() => { C.T.lean = .16; C.T.hX = -.08; })); Sound.kiss(); burst('heart', 14, V(0, 1.45, .95), 2.1); me(() => C.boing(3)); say('쪽!', 1.2); yield* wait(.9); Sound.love(); me(() => { C.expr('heart', 'grin', { blush: 1 }); C.T.lean = 0; C.T.hX = 0; }); yield* wait(1.3); }
  me(() => { C.reset(); C.handK = 14; C.expr('happy', 'smile', { blush: .85 }); }); gain({ happy: 10 }, 6);
}
const seat = (cx, yaw = 0) => function* () { yield* slide(cx, .2, yaw); };
function* dinner(k) { // 나란히 앉아서 같이 먹기
  const F = VFOOD[k], tz = 1.34, X = .76; catSpot(60); yield* both(seat(-X)(), seat(X)()); RM.table.position.set(0, 0, tz); RM.table.visible = true; Sound.pop(); const a = F.make(), b = F.make(); food = a.g; food.position.set(-X, .47, tz); scene.add(food); visitDish(b.g); b.g.position.set(X, .47, tz);
  const me = f => { f(); asG(f); }; me(() => { sit('floor'); C.T.hy = .5; C.expr('happy', 'grin', { blush: .6 }); C.hands(-.45, .75, .3); }); say('같이 먹장');
  yield* wait(1.2, e => { const s = Math.min(1, e * 4), q = s + Math.sin(s * PI) * .2; RM.table.scale.set(q * .88 * 2.0, q * .88, q * .88); const f = clamp((e - .15) * 4, .01, 1); a.g.scale.setScalar(f); b.g.scale.setScalar(f); });
  yield* both(BoyKit.Eat[k](-X, tz, a.parts, () => { }), (function* () { yield* wait(.35); yield* BoyKit.Eat[k](X, tz, b.parts, () => say(pick(F.say))); })());
  me(() => { C.ungrip(); C.handK = 14; C.T.lean = C.T.hX = 0; C.hands(-.4, .5, .4); });
  // 아~ 먹여주기
  asG(() => { say('채랭아 아 해봐', 2.6); C.expr('happy', 'grin', { blush: .8 }); }); yield* both(turn(.55, .3), turn(-.55, .3)); let berry; asG(() => { C.grip('L', 'pinch', BoyKit.qE(.1, .25, .25)); piece = grp(C.arm.L.rig.pinch.tip); berry = piece; const s = ell(piece, M('#E8434F', { r: .35 }), .095, .115, .095, .03, 0, 0); s.rotation.z = 1.4; ell(piece, M('#6FAE55'), .03, .05, .05, .09, 0, 0); });
  // 채현이 손은 왼쪽을 향해야 해서 손목을 돌려요
  const QF = BoyKit.qE(0, PI - .55, .1); C.expr('happy', 'open', { big: 1.45, blush: .8 }); yield* wait(1.0, e => { const m = HOST.mouthW(e < .65 ? 1.0 : .86); asG(() => { C.handK = 9; C.tipTo('L', m, QF); C.T.lean = .12; C.T.sway = .1; }); C.T.lean = .1; C.T.sway = -.06; });
  asG(() => { piece.parent.remove(piece); piece = null; C.ungrip(); C.handK = 14; C.T.lean = C.T.sway = 0; C.hands(-.2, .9, .6, .2, .9, .6); C.expr('happy', 'grin', { blush: .9 }); }); Sound.chew(); C.T.sway = 0; burst('heart', 7, headTop(.4), 1.5); yield* BoyKit.Eat.chew(1.2, 1.2); say('재혁이가 주니까 더 맛있당', 3); C.expr('happy', 'grin', { blush: .95 }); yield* wait(2.6);
  gain({ hunger: 38, happy: 10 }, 9); S.needToilet = true; RM.table.visible = false; scene.remove(food); food = null; visitDish(null); me(() => { C.T.hX = 0; C.reset(); }); yield* wait(.25);
}
function* arrive() { // 화면 오른쪽에서 들어와요
  const g = guest(); g.root.position.set(3.3, 0, 1.1); g.root.rotation.y = -PI / 2; g.posture = 'floor'; Sound.ding(); yield* stand(); C.expr('open', 'o'); say('누구징?', 1.6); if (root.position.z < -.4) yield* walk(clamp(root.position.x, -1, .2), .5, 2.8); yield* turn(.9, .25); yield* wait(.5); g.root.visible = true; asG(() => { C.reset(true); C.expr('happy', 'open', { blush: .7 }); });
  yield* both((function* () { yield* wait(.8); C.expr('wide', 'open', { blush: .7 }); C.boing(4); say('재혁이당!!', 2); Sound.love(); yield* walk(HX, VZ, 2.4); yield* turn(.5, .15); })(), (function* () { yield* walk(GX + .1, VZ, 2.1); yield* turn(-.5, .15); })());
  asG(() => { say('채랭 보고싶었어', 2.4); C.expr('happy', 'grin', { blush: .9 }); }); C.expr('happy', 'grin', { blush: .9 }); yield* wait(1.9, e => { const h = Math.abs(Math.sin(e * 7)); asG(() => { root.position.y = h * .22; C.hands(-.62, 1.1 + h * .1, .15); }); C.hands(-.53, .3, .2, .68, 1.0 + Math.sin(e * 12) * .1, .3); }); asG(() => { root.position.y = 0; C.reset(); }); C.reset();
}
function* leave() {
  asG(() => { say('나 이제 갈게\n내일 또 올게', 3); C.expr('open', 'pout', { blush: .6 }); }); yield* wait(2.6, e => asG(() => vpose('nod', e))); C.expr('open', 'frown', { blush: .5, browA: 1 }); say('조시미 가아 재혁아', 2.4); yield* wait(1.8); yield* cuddle(false); C.expr('happy', 'smile', { blush: .8 }); yield* turn(.7, .2);
  yield* both(wait(2.4, e => C.hands(-.5, .2, .1, .7, 1.05 + Math.sin(e * 11) * .12, .3)), walk(3.5, 1.1, 1.9)); hideG(); C.reset(); yield* turn(0, .25); C.expr('half', 'frown', { blush: .4 }); say('벌써 보고싶당', 2.6); yield* wait(2.4);
}
let lastC = -1;
A.visit = function* (byUser) {
  try {
    lastVisit = C.time; visitQ = null; visitBtn(); catSpot(400); yield* arrive(); yield* cuddle(true); visitEnd = C.time + (byUser ? 95 : 60); let step = 0;
    for (; ;) {
      const q = visitQ; visitQ = null; if (q) { if (q[0] === 'bye') break; if (q[0] === 'eat') yield* dinner(VFOOD[q[1]] ? q[1] : pick(Object.keys(VFOOD))); else if (q[0] === 'hug') yield* cuddle(true); else if (q[0] === 'duo') yield* duoGame(); else if (q[0] === 'sleep') { yield* coSleep(); visitEnd = Math.max(visitEnd, C.time + 15); } step++; continue; }
      if (C.time > visitEnd) break; if (step === 4 && isNight()) { step++; yield* coSleep(); continue; } if (step === 3) { step++; yield* duoGame(); continue; } if (step === 1) { step++; yield* dinner(pick(Object.keys(VFOOD))); continue; } yield* side(); let i; do i = Math.floor(Math.random() * CONVO.length); while (i === lastC); lastC = i; yield* chat(CONVO[i]); step++; yield* wait(.6); if (step % 4 === 0) yield* cuddle(true);
    }
    yield* leave(); lastVisit = C.time;
  } finally { visitDish(null); if (GA) asG(() => { if (piece) { piece.parent && piece.parent.remove(piece); piece = null; } C.ungrip(); C.reset(); }); if (!keepG) hideG(); setTimeout(visitBtn); }
};
function visitAsk(k, arg, user) { // 놀러 와 있는 동안 버튼·터치
  if (!user) return; if (coS) { if (k === 'sleep') coEnd = true; return; } if (k === 'sleep' || k === 'duo') { visitQ = [k]; visitEnd = Math.max(visitEnd, C.time + 30); return; } if (k === 'eat') { visitQ = ['eat', arg]; say('웅 재혁이랑 먹을랭', 2); } else if (['hug', 'kiss', 'pat', 'squish', 'pull', 'chest', 'butt', 'tickle'].includes(k)) { if (!visitQ) visitQ = ['hug']; burst('heart', 5, headTop(.4), 1.3); C.boing(2.4); } else if (k !== 'reply') say('지금 재혁이랑 놀고있엉', 2.4);
  visitEnd = Math.max(visitEnd, C.time + 30);
}
const visitBtn = () => { const on = !!act && act.key === 'visit', b = $('#b-visit'); b.textContent = on ? '재혁이 보내기' : '재혁이 부르기'; b.setAttribute('aria-pressed', on); b.hidden = !!party; document.body.classList.toggle('with-two', on && !party); };
$('#b-visit').onclick = () => { Sound.init(); closePops(); if (party) return; if (act && act.key === 'visit') { visitQ = ['bye']; visitEnd = 0; $('#b-visit').textContent = '곧 갈 거예요'; return; } go('visit', true); };

// ── 자정 파티에 재혁이도 같이 ──
let partyTwo = false; const catSpot = t => { Cat.mute = Cat.time + t; if (Cat.on || Cat.mode === 'hop' || Cat.held) return; Cat.go(2.1, .35, 2.8, 'sit'); };
function* partyIn() { keepG = false; const here = visiting(), g = guest(); if (!here) { g.root.position.set(3.1, 0, .9); g.posture = 'floor'; asG(() => { C.reset(true); C.expr('happy', 'open', { blush: .7 }); }); g.root.visible = true; Sound.ding(); } yield* both((function* () { yield* walk(-.7, .25, 3); yield* turn(.2, .2); })(), (function* () { if (Math.hypot(root.position.x - .74, root.position.z - .25) > .1) yield* walk(.74, .25, 3); yield* turn(-.2, .2); })()); partyTwo = true; visitBtn(); }
function* partyOut() { asG(() => say('올해도 잘 부탁해 채랭아', 3.2)); yield* wait(3); partyTwo = false; asG(() => C.reset()); C.reset(); yield* cuddle(true); yield* leave(); lastVisit = C.time; }
// ── 재혁이 목소리: 미리 만든 녹음(js/voices/boy.js) ──
const PACKS = {}, packIn = (n, p) => { PACKS[n] = p; };
function clipVoice() {
  if (!(window.AudioContext || window.webkitAudioContext)) return null;
  const loads = {}, bufs = new Map(); let cb = () => { }, live = [], run = 0;
  const load = n => loads[n] || (loads[n] = new Promise((ok, no) => { const e = document.createElement('script'); e.src = `js/voices/${n}.js`; e.onload = () => PACKS[n] ? ok(PACKS[n]) : no(new Error('pack')); e.onerror = () => { delete loads[n]; e.remove(); no(new Error('load')); }; document.head.append(e); }));
  const buf = (n, p, k) => { const id = n + k; if (bufs.has(id)) return bufs.get(id); if (bufs.size > 160) bufs.delete(bufs.keys().next().value); const b = atob(p[k]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); const r = new Promise((ok, no) => { const q = Sound.ctx.decodeAudioData(u.buffer, ok, no); if (q && q.catch) q.catch(no); }); bufs.set(id, r); return r; };
  const num = (n, u) => { const o = [], h = Math.floor(n / 1000), a = Math.floor(n / 100) % 10, t = Math.floor(n / 10) % 10; if (h) o.push('#k' + h); if (a) o.push('#h' + a); if (t) o.push('#t' + t); o.push('#' + u + n % 10); return o; };
  // 녹음에 없는 말(클로드가 새로 지어낸 답)은 재혁이 목소리로 웅얼웅얼
  const V = [0, 1, 0, 1, 4, 1, 4, 1, 8, 0, 1, 1, 8, 13, 4, 1, 20, 13, 18, 20, 20], O = { 1: 0, 4: 3, 8: 7, 10: 9, 13: 12, 14: 12, 15: 0, 16: 3, 17: 7 };
  const mumble = s => [...s.replace(/\d/g, d => '영일이삼사오육칠팔구'[d])].filter(c => /[가-힣]/.test(c)).slice(0, 26).map(c => { const x = c.charCodeAt(0) - 0xAC00, o = Math.floor(x / 588); return `@${o in O ? O[o] : o}_${V[Math.floor(x % 588 / 28)]}`; });
  const plan = (p, s) => { // [[조각들, 뒤에 쉬는 시간]]
    const out = [], K = t => t.replace(/[^가-힣A-Za-z0-9]/g, '');
    const one = (t, gap) => { const k = K(t).replace(/^7월16일$/, '칠월십육일'); if (!k) return; if (p[k]) return out.push([[k], gap, 1]); let m; if ((m = /^(?:오늘)(\d+)일째$/.exec(k)) && +m[1] < 4000) return out.push([['#오늘', ...num(+m[1], 'd')], gap, 1, .02]); if ((m = /^(\d+)일남았어$/.exec(k)) && +m[1] < 4000) return out.push([num(+m[1], 'n'), gap, 1, .01]); return false; };
    if (one(s, .1) !== false) return out;
    for (const t of s.split(/(?<=[.!?…])\s+/)) { if (one(t, .22) !== false) continue; const c = t.split(/,\s*/); if (c.length > 1 && c.every(x => p[K(x)])) { c.forEach(x => one(x, .12)); continue; } for (const w of t.split(/\s+/)) { const g = mumble(w); if (p[K(w)]) out.push([[K(w)], .06, 1]); else if (g.length) out.push([g, .07, 0]); } }
    return out;
  };
  return { onState(f) { cb = f; }, load, plan, stop() { run++; live.forEach(n => { try { n.stop(); } catch (e) { } }); live = []; cb({ state: 'idle' }); }, unlock() { Sound.init(); load('boy').catch(() => { }); },
    async speak(text, o) {
      if (!Voice.unlocked) throw { code: 'locked' }; Sound.init(); if (!Sound.ctx) return; this.stop(); const id = run, pk = await load(o.voice); if (id !== run) return;
      const parts = plan(pk, text), L = await Promise.all(parts.map(async ([ks, gap, real, lap]) => [(await Promise.all(ks.filter(k => pk[k]).map(k => buf(o.voice, pk, k).catch(() => null)))).filter(Boolean), gap, real, lap])); if (id !== run) return;
      const ac = Sound.ctx; if (ac.state !== 'running') await Promise.race([ac.resume(), new Promise(r => setTimeout(r, 400))]); if (id !== run) return; let at = ac.currentTime + .03; const t0 = at;
      for (const [bs, gap, real, lap] of L) { for (const b of bs) { const n = ac.createBufferSource(); n.buffer = b; n.connect(Sound.voiceOut); if (real) { n.start(at); at += b.duration - (lap || 0); } else { const d = Math.min(b.duration, .19); n.playbackRate.value = rand(.96, 1.06); n.start(at); n.stop(at + d); at += d * .72; } live.push(n); } at += gap; }
      if (at === t0) return; cb({ state: 'speaking' }); await new Promise(r => setTimeout(r, (at - ac.currentTime) * 1000)); if (id === run) { live = []; cb({ state: 'idle' }); }
    } };
}
const boyV = clipVoice(); let boyN = 0; if (boyV) boyV.onState(({ state }) => { Voice.speaking = state === 'speaking'; });
function boySay(t) { if (!boyV || !Voice.name || !Sound.on || document.hidden) return; Voice.stop(); const id = ++boyN; boyV.speak(Voice.clean(t), { voice: 'boy' }).catch(() => { }).then(() => { if (id === boyN) Voice.speaking = false; }); }
{ const s0 = Voice.stop.bind(Voice), y0 = Voice.say.bind(Voice); Voice.say = (...a) => { boyN++; boyV && boyV.stop(); y0(...a); }; Voice.stop = () => { s0(); boyV && boyV.stop(); }; }
