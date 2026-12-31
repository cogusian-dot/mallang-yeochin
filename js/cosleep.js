// 둘이 같이 자기: 천장에서 내려다보는 장면. 남친/여친 게임이 같은 파일을 써요
const BOY_HOST = typeof BoyKit === 'undefined', onB = f => BOY_HOST ? f() : asG(f), onG = f => BOY_HOST ? asG(f) : f(), CX = 40;
let coS = null, coSet = null, coEnd = false, coShake = 0;
const coFade = document.createElement('div'); coFade.style.cssText = 'position:absolute;inset:0;background:#1B1424;opacity:0;transition:opacity .45s;pointer-events:none;z-index:2'; $('#stage') ? $('#stage').append(coFade) : $('#gl').parentNode.append(coFade);
function coBed() { // 위에서 보는 2인용 침대. 머리가 화면 위쪽(-z)
  if (coSet) return coSet; const g = coSet = grp(scene, CX, 0, 0), wood = M('#D9A877'), woodD = M('#B98555'), sheet = M('#FBF9F5'), pil = M(BOY_HOST ? '#FFFFFF' : '#34456F'), bl = M(BOY_HOST ? '#6C8FD6' : '#26345A'), bl2 = M(BOY_HOST ? '#EAF0FF' : '#4A5D8E');
  for (let i = -5; i <= 5; i++) box(g, M(BOY_HOST ? (i % 2 ? '#E3BD8C' : '#DDB380') : i % 2 ? '#EFECE7' : '#E6E2DB'), 1.18, .1, 14, i * 1.2, -.05, 0, .01); puck(g, M('#FBEFDC'), 2.9, .06, 0, .03, 1.9, .02);
  box(g, wood, 3.5, .5, 4.0, 0, .3, .1, .12); box(g, woodD, 3.6, .95, .2, 0, .55, -1.95, .09); box(g, sheet, 3.3, .3, 3.8, 0, .56, .1, .14);
  g.pl = [-1, 1].map(s => { const p = ell(g, pil, .78, .2, .5, s * .78, .72, -.92); return p; });
  g.bl = grp(g, 0, 1.22, .66); box(g.bl, bl, 3.42, .62, 2.3, 0, 0, .3, .26); box(g.bl, bl2, 3.46, .64, .36, 0, .01, -.78, .16); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) ell(g.bl, i % 2 && BOY_HOST ? M('#FFD36B') : bl2, .1, .02, .1, -1.3 + i * .65, .31, -.25 + j * .62 + (i % 2) * .28);
  for (const s of [-1, 1]) { box(g, woodD, .8, .7, .8, s * 2.35, .35, -1.4, .08); } puck(g, M('#FFE3A0', { em: '#FFC860', ei: .7 }), .27, .1, -2.35, .95, -1.4, .04); box(g, M('#3A3A44'), .3, .05, .5, 2.3, .73, -1.35, .02);
  for (const [x, c] of [[-2.25, '#8FB3E8'], [2.05, '#F7A8B8']]) for (const d of [0, .34]) { ell(g, M(c), .14, .07, .25, x + d, .07, .9); ell(g, M('#FFFFFF'), .1, .05, .1, x + d, .13, .78); }
  g.cush = grp(g, 2.2, .95, -.4); box(g.cush, M('#FFFFFF'), 1.0, .24, .74, 0, 0, 0, .12); for (const s of [-1, 1]) ell(g.cush, M('#FFC9D4'), .06, .02, .06, s * .28, .12, .16); g.visible = false; return g;
}
function coCam() { const s = coShake; coShake = Math.max(0, s - .02); const hw = Math.max(3.95, 6.9 * cam.aspect), D = Math.min(13, hw / cam.aspect / (2 * Math.tan(20 * PI / 180))); cam.up.set(0, 0, -1); cam.position.set(CX + rand(-s, s) * .06, D + .9, -.05 + rand(-s, s) * .06); cam.lookAt(CX, 0, -.05); }
const coFx = (k, p, v, l, o) => { const g = fx(k, p, v, l, o), i = FX[FX.length - 1]; if (i && i.g) i.g.rotation.x = -PI / 2; return g; };
function coBub(who, t, d = 1.6) { who(() => { bubWho = C; }); bub.textContent = t; bub.classList.remove('pop', 'her', 'him'); void bub.offsetWidth; bub.classList.add('on', 'pop'); if (bubWho !== HOST) bub.classList.add(BOY_HOST ? 'her' : 'him'); bubT = d; } // 소리 흉내는 읽지 않아요
const faceP = who => { let p; who(() => { p = C.skull.localToWorld(V(0, -.05, .7)); }); return p; };
function* coSleep() {
  const st = coBed(), me = f => { f(); asG(f); }, sun0 = sun.position.clone(), tg0 = sun.target.position.clone(), dim0 = dimT, gl0 = HOST.glasses && HOST.glasses.visible, gg0 = GA.C.glasses && GA.C.glasses.visible; coEnd = false;
  let br = 0, up = 0; const lie = (dt, amp = 1) => { br += dt; st.bl.scale.y = 1 + Math.sin(br * 1.7) * .035 * amp + up; me(() => { C.T.lean = 0; C.T.hy = .58; }); };
  const rest = (t, f) => wait(t, (e, dt) => { lie(dt); f && f(e, dt); if (coEnd) throwDone(); });
  try {
    yield* side(); onB(() => { C.expr('sleep', 'open', { blush: .4 }); say('이제 같이 자자', 2.2); }); onG(() => C.expr('happy', 'smile', { blush: .8 })); yield* wait(1.7, e => onB(() => { C.hands(-.5, .3, .1, .2, 1.03, .66); C.T.hX = -.12; })); coFade.style.opacity = 1; yield* wait(.55);
    coS = st; st.visible = true; sun.position.x += CX; sun.target.position.x += CX; sun.target.updateMatrixWorld(); bub.classList.remove('on');
    me(() => { C.reset(true); C.ungrip && C.ungrip(); C.rate = 7; C.handK = 8; root.position.set(CX, 1.02, .82); root.rotation.set(-PI / 2, 0, 0); C.hands(-.3, .3, .12); if (C.glasses) C.glasses.visible = false; }); onB(() => { root.position.x = CX - .74; }); onG(() => { root.position.x = CX + .74; });
    st.cush.position.set(2.25, .95, .2); st.cush.rotation.set(0, .5, 0); coFade.style.opacity = 0;
    // 잘자 인사
    onB(() => { C.T.hY = .5; C.expr('open', 'smile', { blush: .8 }); }); onG(() => { C.T.hY = -.5; C.expr('open', 'smile', { blush: .8 }); }); yield* rest(.9); onG(() => say('잘쟈 재혁아', 2)); yield* rest(2.1); onB(() => say('채랭아 잘자 사랑해', 2.6)); coFx('heart', V(CX, 1.9, -.3), V(0, .3, -.6), 1.8, { s: 1.4, sway: .3 }); yield* rest(2.7);
    dimT = .72; me(() => { C.T.hY = 0; C.expr('sleep', 'smile', { blush: .55 }); }); onB(() => { C.T.hY = -.1; }); onG(() => { C.T.hY = .12; C.T.hZ = .06; });
    let nz = 0; const zz = e => { if (e > nz) { nz = e + 1.3; const p = faceP(pick([onB, onG])); coFx('z', p.add(V(.3, .3, -.35)), V(.25, .1, -.5), 2, { s: rand(.7, 1.1), sway: .25 }); } }; const calm = t => { nz = .4; return rest(t, zz); };
    const snore = function* (v, n, mute) { // 채현이가 코 골기. v 세기
      for (let i = 0; i < n && !coEnd; i++) { Sound.snoreB(mute ? .28 : v); coBub(onG, mute ? '드릉…' : v > 1 ? '드르르렁!!!' : '드르렁~', 1.25); onG(() => C.expr('sleep', 'open', { big: 1 + v * .3, blush: .6 })); if (v > .9 && !mute) coShake = .5 * v;
        yield* rest(1.05, e => { onG(() => { C.T.hX = -.1 - Math.sin(Math.min(1, e / 1) * PI) * .16; C.T.hx = Math.sin(e * 60) * .012 * v; C.face.big = 1 + v * .3 + Math.sin(e * 45) * .12; }); if (mute) st.cush.position.y = 1.72 + Math.abs(Math.sin(e * 30)) * .02; }); onG(() => { C.T.hx = 0; C.T.hX = 0; C.expr('sleep', 'o', { blush: .6 }); }); if (!mute) coFx('puff', faceP(onG).add(V(0, .1, 0)), V(.1, .2, -.5), .9, { s: .5 }); yield* rest(.45); }
      onG(() => C.expr('sleep', 'smile', { blush: .6 }));
    };
    const startle = function* (line, tired) { // 재혁이 깜짝 깨기
      onB(() => { C.expr('wide', 'o', { blush: .3 }); C.boing(3.5); C.T.hY = .55; }); Sound.alert && Sound.alert(); coFx('bang', faceP(onB).add(V(-.1, .5, -.75)), V(0, .05, -.05), 1.2, { s: 1.2 }); yield* rest(1.1); if (line) onB(() => say(line, 2)); onB(() => C.expr('half', tired ? 'wave' : 'flat', { blush: .3 })); yield* rest(line ? 1.8 : 1.1); };
    const back = function* () { onB(() => { C.T.hY = -.1; C.expr('sleep', 'flat', { blush: .4 }); }); yield* calm(2.4); };
    const toot = function* () { // 방구
      Sound.fart(); coBub(onG, '뿌웅~', 1.6); onG(() => C.expr('sleep', 'grin', { blush: .8 })); coShake = .35; const p = V(CX + .75, 1.75, 1.0); yield* rest(.75, e => { up = Math.max(0, Math.sin(e / .75 * PI)) * .34; }); up = 0; for (let i = 0; i < 6; i++) coFx('puff', p.clone().add(V(rand(-.5, .5), 0, rand(-.2, .3))), V(rand(-.9, .3), .15, rand(-.7, .1)), 1.6, { s: rand(1, 1.7), sway: .3 }); };
    yield* calm(3);
    if (!coEnd) { yield* snore(.55, 1); yield* snore(1.05, 1); yield* startle('모야'); yield* back(); }
    if (!coEnd) { yield* toot(); yield* startle('방구 뀌었지'); onB(() => { C.expr('squeeze', 'wave', { blush: .4 }); C.T.hY = -.5; }); yield* rest(1.3, e => onB(() => C.hands(-.3, .4, .3, .16 + Math.sin(e * 14) * .16, 1.05, .82))); onB(() => C.hands(-.3, .3, .12)); onG(() => C.expr('sleep', 'smile', { blush: .6 })); yield* back(); }
    if (!coEnd) { yield* snore(1.3, 3); yield* startle('', true); }
    if (!coEnd) { // 너무 심하면 베개
      const c = st.cush, from = V(CX - .5, 1.5, .1), to = V(CX + .74, 1.72, -.46); onB(() => { C.expr('half', 'flat', { blush: .3, browA: -1 }); C.T.hY = .45; }); const grab = p => onB(() => { C.handK = 14; C.handW('L', p.clone().add(V(-.42, .06, .12))); C.handW('R', p.clone().add(V(.36, .06, .34))); });
      const w = V(), p0 = c.position.clone().add(V(CX, 0, 0)); yield* rest(.55, () => grab(p0)); yield* rest(.8, e => { const u = Math.min(1, e / .7), s = u * u * (3 - 2 * u); w.lerpVectors(p0, from, s); w.y += Math.sin(s * PI) * .6; c.position.copy(w).x -= CX; c.rotation.y = .5 * (1 - s); grab(w); }); yield* rest(.7, e => { const u = Math.min(1, e / .55), s = u * u * (3 - 2 * u); w.lerpVectors(from, to, s); w.y += Math.sin(s * PI) * .5; c.position.copy(w).x -= CX; c.rotation.y = s * -.12; grab(w); }); Sound.pop(); up = 0; onB(() => { C.handK = 8; C.hands(-.3, .3, .12); });
      yield* snore(1, 2, true); onB(() => { C.expr('happy', 'smile', { blush: .6 }); }); yield* rest(1); onB(() => { C.T.hY = -.1; C.expr('sleep', 'smile', { blush: .6 }); }); yield* calm(2.2);
      yield* rest(.7, e => { const u = Math.min(1, e / .6); c.position.set(.74 + u * 1.5, 1.72 - u * .75 + Math.sin(u * PI) * .3, -.46 + u * .7); c.rotation.y = -.12 - u * .9; onG(() => { C.T.hZ = .06 - Math.sin(u * PI) * .2; }); }); } // 뒤척이다 스르륵
    if (!coEnd) { yield* toot(); yield* startle('', true); yield* back(); }
    // 아침
    doneFlag = false; dimT = 0; coShake = 0; me(() => { C.T.hX = C.T.hx = 0; C.hands(-.3, .3, .12); }); onG(() => { C.T.hZ = 0; C.expr('open', 'o', { blush: .6 }); C.boing(2); }); onB(() => C.expr('half', 'flat', { blush: .4 })); const r2 = t => wait(t, (e, dt) => lie(dt)); yield* r2(1.3); onG(() => { C.T.hY = -.5; C.expr('open', 'smile', { blush: .8 }); say('나 코안골았지?', 2.8); }); yield* r2(2.6); onB(() => { C.T.hY = .5; C.expr('open', 'smile', { blush: .5 }); say('웅 (아니)', 2.2); }); yield* r2(1); onB(() => C.expr('half', 'smirk', { blush: .5 })); yield* r2(1.2); onB(() => { C.expr('half', 'smile', { blush: .5, browA: 1 }); say('근데 많이 피곤했어?', 3); }); yield* r2(1.4); onG(() => C.expr('happy', 'grin', { blush: 1 })); yield* r2(1.9);
    coFade.style.opacity = 1; yield* wait(.55); gain({ energy: 45, happy: 10 }, 10);
  } finally {
    coS = null; st.visible = false; sun.position.copy(sun0); sun.target.position.copy(tg0); sun.target.updateMatrixWorld(); cam.up.set(0, 1, 0); dimT = dim0 > .3 ? 0 : dim0; bub.classList.remove('on'); coShake = 0; const o = [HOST.root.position.x > 20, GA.root.position.x > 20];
    [[HOST, -.72, gl0], [GA.C, .74, gg0]].forEach(([c, x, g], i) => { c.root.rotation.set(0, 0, 0); if (o[i]) c.root.position.set(x, 0, .35); if (c.glasses) c.glasses.visible = g; c.reset(true); c.rate = 14; c.handK = 14; c.expr('open', 'smile', { blush: .5 }); }); posture = 'floor'; GA.posture = 'floor'; coFade.style.opacity = 0;
  }
  onG(() => C.expr('happy', 'open')); onB(() => C.expr('happy', 'o')); yield* wait(1.5, e => me(() => { C.hands(-.55, 1.4, -.1); C.T.sway = Math.sin(e * 3) * .1; })); me(() => { C.reset(); C.expr('open', 'smile', { blush: .5 }); });
}
