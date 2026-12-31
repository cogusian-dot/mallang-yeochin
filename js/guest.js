// 말랑 남친(mallang-namchin)에서 가져온 음식·손동작·캐릭터. build_yeo.py가 만들어요
const BoyKit = (() => {
// 음식 5종. parts는 한 입마다 하나씩 사라지고, bite()는 손에 들리는 조각이에요
const FOODS = {
  chicken: { name: '치킨', say: ['바삭바삭! 역시 치킨이지', '닭다리는 내 거… 아니 너 줄게'], make() {
    const g = grp(), parts = [], c = M('#D9893B', { b: .05 }), c2 = M('#C8742B', { b: .05 });
    puck(g, '#F4F1EA', .56, .08, 0, .04, 0);
    [[-.22, .16, .08, .4], [.2, .16, .12, -.5], [0, .16, -.18, 1.6], [-.06, .34, .05, 1.1], [.12, .36, -.06, -.9], [0, .5, 0, .2]].forEach(([x, y, z, r], i) => { const p = drum(i % 2 ? c : c2); p.position.set(x, y, z); p.rotation.set(0, r, .15); g.add(p); parts.push(p); });
    ell(g, M('#FFFFFF'), .1, .08, .1, .4, .13, .22); ell(g, M('#FBFBFB'), .09, .07, .09, .42, .12, .1);
    return { g, parts }; }, bite: () => { const d = drum(M('#D9893B', { b: .05 })); d.rotation.z = 1.2; return d; } },
  pizza: { name: '피자', say: ['치즈 쭈욱~', '한 판 순삭 가능'], make() {
    const g = grp(), parts = []; puck(g, '#C99B66', .68, .06, 0, .03, 0);
    for (let i = 0; i < 6; i++) { const s = slice(); s.rotation.y = i * TAU / 6; s.position.y = .06; g.add(s); parts.push(s); }
    return { g, parts }; }, bite: () => { const b = grp(), s = slice(); s.scale.setScalar(.62); s.rotation.set(.5, PI, 0); s.position.set(0, 0, .2); b.add(s); return b; } },
  noodle: { name: '물냉면', tag: '오이 없음', say: ['오이 없는 냉면 최고', '후루룩… 머리 띵해!'], make() {
    const g = grp(), parts = [], metal = M('#C9CED6', { r: .28, m: .55, nb: 1 });
    const pts = [[0, 0], [.3, .01], [.48, .12], [.6, .3], [.63, .33], [.6, .35], [.56, .3], [.44, .15], [0, .06]].map(a => new THREE.Vector2(...a)); add(g, new THREE.LatheGeometry(pts, 40), metal);
    const soup = cyl(g, M('#C99F6A', { r: .12, nb: 1, op: .92 }), .53, .5, .02, 0, .25, 0); soup.castShadow = false;
    const nm = M('#8C6A55'); for (let j = 0; j < 4; j++) { const p = grp(g, 0, .24 + j * .045, 0); for (let i = 0; i < 6; i++) { const n = add(p, new THREE.TorusGeometry(.1 + i * .03 - j * .018 + .06, .017, 6, 30), nm, rand(-.03, .03), i % 2 * .015, rand(-.03, .03)); n.rotation.x = PI / 2 + rand(-.12, .12); } parts.push(p); }
    for (let i = 0; i < 3; i++) { const b = ell(g, M('#9A6A58'), .13, .02, .08, -.17 + i * .07, .43 + i * .012, .1 - i * .03); b.rotation.y = .5; }
    for (let i = 0; i < 3; i++) box(g, M('#FBF3D4'), .17, .025, .05, .16, .42 + i * .02, -.08 + i * .04, .01).rotation.y = .4;
    const e = grp(g, .05, .47, .14); ell(e, M('#FFFFFF'), .115, .07, .09); ell(e, M('#FFC23D'), .055, .035, .05, 0, .045, .01);
    for (const [x, z] of [[.38, .15], [-.36, -.18], [.3, -.28]]) box(g, M('#EAF7FF', { r: .1, op: .75, nb: 1 }), .11, .09, .11, x, .28, z, .025).rotation.y = x * 5;
    return { g, parts }; }, bite: () => { const b = grp(); for (let i = 0; i < 6; i++) tube(b, M('#8C6A55'), [[-.05 + i * .02, .1, 0], [-.06 + i * .024, -.05, .02], [-.04 + i * .018, -.24, 0]], .014, 8, 5); sticks(b); return b; } },
  sushi: { name: '초밥', say: ['연어부터 먹을래', '입에서 사르르…'], make() {
    const g = grp(), parts = []; box(g, '#B9855A', 1.25, .08, .72, 0, .1, 0, .03); for (const x of [-.4, .4]) box(g, '#A5744C', .1, .08, .6, x, .04, 0, .02);
    [['#FF9A66', 1], ['#E8505B', 0], ['#FFE07A', 2], ['#FF9A66', 1], ['#FFC0A8', 3], ['#E8505B', 0]].forEach((c, i) => { const s = nigiri(...c); s.position.set(-.38 + (i % 3) * .38, .15, i < 3 ? -.17 : .17); s.rotation.y = .25; g.add(s); parts.push(s); });
    ell(g, M('#9CC56B'), .055, .045, .055, .56, .17, .25); return { g, parts }; }, bite: () => { const b = grp(), n = nigiri('#FF9A66', 1); n.position.y = -.1; b.add(n); sticks(b); return b; } },
  tteok: { name: '떡볶이', tag: '청년다방', say: ['긴 떡은 가위로 싹둑!', '매콤달콤… 볶음밥까지 가자'], make() {
    const g = grp(), parts = [], pan = M('#3B3A40', { r: .4 });
    const pts = [[0, 0], [.6, 0], [.68, .1], [.7, .2], [.66, .2], [.62, .08], [0, .06]].map(a => new THREE.Vector2(...a)); add(g, new THREE.LatheGeometry(pts, 40), pan); for (const s of [-1, 1]) box(g, pan, .2, .05, .2, s * .76, .16, 0, .02);
    const so = cyl(g, M('#DB3F22', { r: .22, nb: 1 }), .64, .62, .03, 0, .12, 0); so.castShadow = false;
    const t = M('#F26B45', { r: .35 }); for (let i = 0; i < 5; i++) { const x = -.36 + i * .18, l = Math.sqrt(.3 - x * x) * .95; parts.push(tube(g, t, [[x, .17, -l], [x + .05, .19, -l / 3], [x - .04, .19, l / 3], [x + .02, .17, l]], .06, 16, 9)); }
    const sq = grp(g, .02, .3, -.05), f = M('#E9A94B', { b: .05 }); sq.rotation.y = .5; ell(sq, f, .13, .09, .25, 0, 0, -.12); ell(sq, f, .2, .05, .09, 0, 0, -.3); for (let i = -2; i <= 2; i++) tube(sq, f, [[i * .035, 0, .08], [i * .07, .02, .22], [i * .1, .06, .36]], .025, 8, 6);
    for (const [x, z] of [[-.38, .2], [.4, .24]]) { const e = grp(g, x, .2, z); ell(e, M('#FFF6E6'), .11, .09, .1); ell(e, M('#FFC23D'), .055, .03, .05, 0, .075, 0); }
    for (let i = 0; i < 9; i++) { const o = add(g, new THREE.TorusGeometry(.028, .012, 6, 12), M('#7CB957'), rand(-.4, .4), .23, rand(-.38, .38)); o.rotation.x = PI / 2; }
    return { g, parts }; }, bite: () => { const b = grp(); tube(b, M('#F26B45', { r: .35 }), [[0, .06, 0], [.02, -.08, .02], [-.01, -.22, 0]], .05, 8, 8); sticks(b); return b; } },
};
function drum(m) { const g = grp(); ell(g, m, .17, .13, .13, -.06, 0, 0); ell(g, m, .11, .09, .09, .07, 0, 0); cyl(g, '#FFF4E0', .028, .028, .16, .19, 0, 0, 10).rotation.z = PI / 2; ell(g, M('#FFF4E0'), .042, .042, .042, .27, .025, 0); ell(g, M('#FFF4E0'), .042, .042, .042, .27, -.025, 0); return g; }
function slice() {
  const g = grp(), w = TAU / 6 * .94, sh = new THREE.Shape(); sh.moveTo(0, .03); sh.absarc(0, 0, .53, PI / 2 - w / 2, PI / 2 + w / 2); sh.lineTo(0, .03);
  const e = add(g, new THREE.ExtrudeGeometry(sh, { depth: .035, bevelEnabled: true, bevelSize: .01, bevelThickness: .012, bevelSegments: 2 }), M('#FFCB57', { r: .45 })); e.rotation.x = -PI / 2;
  const pts = []; for (let i = 0; i <= 8; i++) { const a = PI / 2 - w / 2 + w * i / 8; pts.push([Math.cos(a) * .55, .035, -Math.sin(a) * .55]); } tube(g, M('#D9974E'), pts, .05, 14, 8);
  for (const [x, z] of [[0, -.24], [-.1, -.4], [.11, -.42]]) puck(g, M('#D8503C'), .06, .025, x, .058, z, .01); ell(g, M('#6FAE55'), .035, .012, .02, .05, .055, -.31); return g;
}
function nigiri(c, k) { const g = grp(); ell(g, M('#FFFCF3', { b: .05 }), .11, .07, .155, 0, .05, 0); const t = ell(g, M(c, { r: .35 }), .12, .045, .185, 0, .115, 0); if (k === 1) for (let i = -1; i <= 1; i++) tube(g, M('#FFE0CE', { nb: 1 }), [[-.09, .135, i * .08], [0, .163, i * .08 + .03], [.09, .135, i * .08]], .008, 6, 5); if (k === 2) { const n = add(g, new THREE.TorusGeometry(.105, .016, 6, 20), M('#2F3B33'), 0, .08, 0); n.scale.y = .8; } if (k === 3) for (let i = -1; i <= 1; i++) ell(g, M('#E98A72'), .025, .012, .05, i * .06, .155, .05); return g; }
function sticks(b) { for (const s of [-1, 1]) { const c = cyl(b, '#8C5B3C', .012, .016, .62, .1 + s * .025, .2, .06, 8); c.rotation.set(.35, 0, -.5); } }

// 먹는 손과 먹는 동작. 손가락이 있는 손 3종: chop(젓가락질) pinch(집기) hold(피자 받쳐 들기)
// 손 좌표는 "화면에서 본 방향" 기준이고, 왼쪽 손(재혁이의 오른손)이 안쪽(+x)을 향해요
const TIP = V(.6, -.07, .02), PIN = V(.235, -.005, .01);
function buildHands(C) {
  const sk = C.mat.skin, F = (g, p, r = .034) => tube(g, sk, p, r, 12, 9), steel = M('#D3D8DF', { r: .25, m: .6, nb: 1 });
  const stick = (g, a, b) => { const A = V(...a), B = V(...b), m = add(g, new THREE.CylinderGeometry(.0105, .019, A.distanceTo(B), 10), steel); m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(UP, B.clone().sub(A).normalize()); return m; };
  for (const k of ['L', 'R']) {
    const a = C.arm[k], rig = a.rig = { mitt: grp(a.end) }; a.end.children.filter(c => c !== rig.mitt && c !== a.cuff).forEach(c => rig.mitt.add(c)); a.gq = new THREE.Quaternion(); a.gt = new THREE.Quaternion(); a.grip = '';
    const mk = (n, f) => { const g = rig[n] = grp(a.end); if (k === 'R') g.scale.x = -1; f(g); g.visible = false; };
    mk('chop', g => {
      ell(g, sk, .108, .1, .082, -.015, .005, 0); ell(g, sk, .06, .075, .06, .035, .035, .03);
      F(g, [[.02, .06, .045], [.09, .098, .07], [.155, .072, .062], [.2, .03, .035]]); F(g, [[.03, .02, .062], [.105, .045, .088], [.17, .018, .07], [.212, -.018, .03]]);
      F(g, [[.025, -.025, .06], [.095, -.018, .088], [.145, -.048, .062], [.15, -.066, .018]]); F(g, [[.01, -.062, .05], [.065, -.068, .075], [.1, -.09, .045], [.09, -.098, .01]], .03);
      F(g, [[-.04, .06, -.02], [.03, .1, -.025], [.11, .082, -.015], [.175, .035, .0]], .037);
      stick(g, [.6, -.082, .02], [-.13, .118, .0]); const up = g.up = grp(g, .12, .07, .01); stick(up, [.48, -.13, .01], [-.24, .09, .0]);
      g.tip = grp(g, TIP.x, TIP.y, TIP.z); });
    mk('pinch', g => {
      ell(g, sk, .105, .095, .085, -.02, .01, 0); ell(g, sk, .06, .07, .06, .035, .02, .02);
      F(g, [[.02, .055, .025], [.1, .105, .045], [.185, .1, .045], [.235, .062, .035]]); F(g, [[.025, .05, -.02], [.105, .112, -.015], [.19, .106, -.015], [.24, .066, -.015]]);
      F(g, [[.02, .02, .055], [.09, .035, .085], [.135, .01, .07], [.12, -.02, .04]], .032); F(g, [[.01, -.03, .055], [.07, -.03, .08], [.11, -.05, .055], [.09, -.065, .025]], .029);
      F(g, [[-.02, -.05, .02], [.06, -.098, .03], [.15, -.1, .02], [.21, -.07, .01]], .038); g.tip = grp(g, PIN.x, PIN.y, PIN.z); });
    mk('hold', g => { // 조각의 옆 모서리를 잡아요: 엄지는 위, 네 손가락은 밑
      ell(g, sk, .085, .075, .11, -.06, -.01, 0); F(g, [[-.07, .035, .05], [-.01, .078, .05], [.06, .078, .03], [.105, .062, .015]], .037);
      for (let i = 0; i < 4; i++) F(g, [[-.06, -.03, .075 - i * .052], [.0, -.062, .08 - i * .055], [.075, -.06, .078 - i * .054], [.13, -.045, .07 - i * .05]], .031); });
  }
  C.open = 0; C.openT = 0;
}
const qE = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, 'YXZ'));
const handMixin = {
  grip(k, n, q) { const a = this.arm[k]; if (!n || n === 'mitt') { a.grip = ''; } else { if (!a.grip) a.gq.copy(a.end.quaternion); a.grip = n; if (q) a.gt.copy(q); } for (const r in a.rig) a.rig[r].visible = r === (a.grip || 'mitt'); },
  ungrip() { this.grip('L'); this.grip('R'); this.openT = 0; },
  tipTo(k, p, q) { const a = this.arm[k], o = a.grip === 'chop' ? TIP : PIN; if (q) a.gt.copy(q); this.handW(k, p.clone().sub(o.clone().multiplyScalar(this.kk || K).applyQuaternion(a.gt))); },
  mouthW(z = .8, x = 0, y = -.27) { return this.skull.localToWorld(V(x, y, z)); },
};

// ── 한 입씩 줄어드는 음식 ──
function bitten(stage) { // 피자 조각: 뾰족한 끝부터 이빨 자국대로 사라져요. 0 그대로 ~ 3 테두리만
  const g = grp(), w = TAU / 6 * .94, R = .53, cut = [0, .17, .32, .45][stage], a0 = PI / 2 - w / 2, a1 = PI / 2 + w / 2, at = (a, r) => [Math.cos(a) * r, Math.sin(a) * r];
  const edge = (sh, d) => { if (!stage) return sh.lineTo(0, .03 - d); const n = stage + 1; for (let i = 0; i < n; i++) { const b = a1 - (a1 - a0) * (i + 1) / n, m = a1 - (a1 - a0) * (i + .5) / n; sh.quadraticCurveTo(...at(m, cut + .095 - d), ...at(b, cut - d + (i % 2 ? .012 : 0))); } };
  const layer = (d, h, y, mt) => { const sh = new THREE.Shape(); sh.moveTo(...at(a0, stage ? cut - d : .03)); sh.absarc(0, 0, R, a0, a1); if (stage) sh.lineTo(...at(a1, cut - d)); edge(sh, d); const e = add(g, new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 2, curveSegments: 10 }), mt, 0, y, 0); e.rotation.x = -PI / 2; };
  layer(.022, .022, 0, M('#E9BE85')); layer(0, .018, .028, M('#FFCB57', { r: .4 }));
  const pts = []; for (let i = 0; i <= 8; i++) { const a = a0 + w * i / 8; pts.push([Math.cos(a) * .55, .03, -Math.sin(a) * .55]); } tube(g, M('#D9974E'), pts, .05, 14, 8);
  for (const [x, z] of [[0, -.24], [-.1, -.4], [.11, -.42]]) if (Math.hypot(x, z) > cut + (stage ? .09 : 0)) puck(g, M('#D8503C'), .06, .025, x, .062, z, .01); if (stage < 2) ell(g, M('#6FAE55'), .035, .012, .02, .05, .06, -.33); return g;
}
function boneIn(stage) { // 닭다리: 0 그대로, 1 한 입, 2 뼈만. 뼈 쪽을 잡아요
  const g = grp(), m = M('#D9893B', { b: .05 }), w = M('#F7DDBB', { b: .04 }), b = M('#FFF4E0'); cyl(g, b, .026, .026, .3, -.12, 0, 0, 10).rotation.z = PI / 2; ell(g, b, .042, .042, .042, -.27, .025, 0); ell(g, b, .042, .042, .042, -.27, -.025, 0);
  if (stage === 0) { ell(g, m, .17, .13, .13, .1, 0, 0); ell(g, m, .11, .09, .09, -.03, 0, 0); }
  if (stage === 1) { ell(g, m, .1, .1, .1, -.03, 0, 0); ell(g, m, .08, .11, .115, .035, -.012, 0); for (const [y, z] of [[.045, .035], [-.04, .04], [.0, -.045]]) ell(g, w, .05, .05, .05, .085, y, z); }
  if (stage === 2) { ell(g, w, .06, .036, .036, -.03, 0, 0); ell(g, b, .045, .05, .05, .05, 0, 0); } return g;
}
function cake(stage) { const g = grp(), t = M('#F0623C', { r: .3 }), L = stage ? .12 : .27; tube(g, t, [[-.06, .004, 0], [L * .45, .006, .004], [L, -.012, 0]], .054, 12, 10); if (stage) { const e = ell(g, M('#FFF1E2'), .016, .047, .047, L + .046, -.012, 0); e.castShadow = false; } return g; }
function strands() { // 위쪽 끝이 원점, 아래로 1만큼
  const g = grp(), m = M('#8C6A55'); for (let i = 0; i < 9; i++) { const x = (i % 3 - 1) * .026, z = (Math.floor(i / 3) - 1) * .022, w = rand(-.016, .016), c = new THREE.CatmullRomCurve3([V(x, .03, z), V(x * 1.3 + w, -.3, z), V(x * 1.7 - w, -.65, z * 1.4), V(x * 2.2 + w, -rand(.92, 1), z * 1.6)]); add(g, new THREE.TubeGeometry(c, 14, .017, 6), m); } return g;
}
const clearG = g => { while (g.children.length) g.remove(g.children[0]); };
// ── 음식별 동작 ──
const Eat = {
  * chew(t = 1.1, big = 1) { Sound.pop && C.boing(1.2); C.expr('happy', 'chew', { puff: big, blush: .55 }); let c = 0; yield* wait(t, e => { C.face.puff = big * .75 + Math.sin(e * 17) * .35; C.T.hZ = Math.sin(e * 8.5) * .05; if (Math.floor(e * 5) > c) { c++; Sound.chew(); } }); C.T.hZ = 0; },
  // 젓가락: 집을 때는 끝이 아래로, 먹을 때는 입 쪽으로 눕혀요
  DOWN: () => qE(.2, -.15, -.62), EAT: () => qE(.1, .5, .42),
  * noodle(cx, tz, parts, talk) {
    const D = this.DOWN(), E = this.EAT(), bowl = V(cx + .02, .86, tz - .04); C.grip('L', 'chop', D); C.handW('R', V(cx + .6, .78, tz - .1)); C.arm.R.gt.copy(qE(0, 0, 0)); C.handK = 10;
    for (let i = 0; i < 4; i++) {
      C.expr('open', 'smile'); C.T.lean = .12; C.T.hX = .14; C.openT = 1; C.tipTo('L', bowl.clone().add(V(-.05, .24, 0)), D); yield* wait(.45); C.tipTo('L', bowl.clone().add(V(0, -.06, 0))); yield* wait(.28);
      yield* wait(.5, e => { C.openT = .45 + .35 * Math.sin(e * 18); C.tipTo('L', bowl.clone().add(V(Math.sin(e * 13) * .05, -.05, Math.cos(e * 13) * .03))); }); C.openT = .22; // 면을 휘휘 풀어서
      piece = strands(); const tip = C.arm.L.rig.chop.tip, wp = V(); scene.add(piece); piece.scale.set(1, .05, 1); if (parts[parts.length - 1 - i]) parts[parts.length - 1 - i].visible = false; Sound.pop();
      const hang = (f, sw) => { tip.getWorldPosition(wp); piece.position.copy(wp); piece.rotation.z = sw; piece.scale.y = Math.max(.02, f); };
      yield* wait(.75, e => { const u = Math.min(1, e / .6); C.tipTo('L', bowl.clone().add(V(0, -.04 + u * .5, 0))); hang(Math.min(.52, wp.y - .76), Math.sin(e * 14) * .05 * u); });
      C.expr('open', 'open'); C.T.lean = .15; C.T.hX = .04; let m; yield* wait(.5, e => { m = C.mouthW(.86); C.tipTo('L', m, E); hang(Math.min(.52, Math.max(.3, wp.y - .74)), Math.sin(e * 12) * .05); });
      C.expr('happy', 'o', { blush: .5 }); Sound.slurp(); let s = 0; yield* wait(1.05, e => { m = C.mouthW(.86); C.tipTo('L', m.add(V(-.02, -.05 + Math.sin(e * 22) * .008, .01)), E); if (e > .5 && !s) { s = 1; Sound.slurp(); } tip.getWorldPosition(wp); const p = C.mouthW(.77); piece.position.copy(p); piece.rotation.z = Math.sin(e * 24) * .09; piece.scale.y = Math.max(.02, .52 * (1 - e / 1) ** .8); C.face.puff = e * .8; });
      scene.remove(piece); piece = null; C.openT = 0; C.T.lean = .1; C.T.hX = 0; C.tipTo('L', V(cx - .3, 1.08, tz - .05), qE(.2, -.1, -.35)); yield* this.chew(.95); if (i === 1) talk();
    } },
  * tteok(cx, tz, parts, talk) {
    const D = this.DOWN(), E = this.EAT(); C.grip('L', 'chop', D); C.handW('R', V(cx + .66, .62, tz - .3)); C.handK = 10; const hold = C.arm.L.rig.chop.tip;
    for (let i = 0; i < 4; i++) {
      const at = V(cx - .3 + ((i * 2) % 5) * .16, .7, tz - .02), src = parts[(i * 2) % 5]; C.expr('open', 'smile'); C.T.lean = .12; C.T.hX = .14; C.openT = 1; C.tipTo('L', at.clone().add(V(-.04, .24, 0)), D); yield* wait(.45); C.tipTo('L', at); yield* wait(.3); C.openT = .5; yield* wait(.14);
      src.visible = false; piece = grp(hold); piece.rotation.z = .15; piece.add(cake(0)); Sound.pop(); yield* wait(.4, e => C.tipTo('L', at.clone().add(V(0, .3 * Math.min(1, e / .3), 0))));
      for (const b of [0, 1]) { // 긴 떡은 두 입에 나눠서
        C.expr('open', 'open', { big: 1.15 }); C.T.lean = .14; C.T.hX = .04; yield* wait(.5, () => C.tipTo('L', C.mouthW(b ? .84 : 1.0, b ? -.08 : -.19), E)); yield* wait(.14, () => C.tipTo('L', C.mouthW(b ? .7 : .84, b ? -.02 : -.12), E));
        Sound.chew(); clearG(piece); if (!b) piece.add(cake(1)); C.expr('happy', 'chew', { puff: .8, blush: .55 }); C.tipTo('L', C.mouthW(1.05, -.42, -.5), qE(.15, .3, .3)); C.T.lean = .08; yield* this.chew(b ? .85 : .6, b ? 1 : .8); }
      C.arm.L.rig.chop.tip.remove(piece); piece = null; if (i === 1) talk();
    } },
  * sushi(cx, tz, parts, talk) {
    const D = qE(-.1, .1, -1.15), E = qE(.35, 1.0, .45); C.grip('L', 'pinch', D); C.handW('R', V(cx + .62, .62, tz - .34)); C.handK = 11; const hold = C.arm.L.rig.pinch.tip;
    for (let i = 0; i < 5; i++) {
      const src = parts[i], at = src.getWorldPosition(V()).add(V(0, .1, 0)); C.expr('open', 'smile'); C.T.lean = .12; C.T.hX = .14; C.tipTo('L', at.clone().add(V(-.03, .24, 0)), D); yield* wait(.42); C.tipTo('L', at); yield* wait(.32);
      src.visible = false; piece = grp(hold); const n = nigiri(...SUSHI[i]); n.rotation.set(0, PI / 2, 0); n.position.set(.06, -.085, 0); n.scale.setScalar(.92); piece.add(n); Sound.pop(); yield* wait(.3, e => C.tipTo('L', at.clone().add(V(0, .28 * Math.min(1, e / .22), 0))));
      C.expr('open', 'open', { big: 1.55, brow: .6 }); C.T.lean = .12; C.T.hX = -.05; yield* wait(.45, () => C.tipTo('L', C.mouthW(1.06, -.05, -.29), E)); // 아~
      C.handK = 20; yield* wait(.2, e => { C.tipTo('L', C.mouthW(1.06 - e * 1.5, -.03, -.29), E); }); piece.parent.remove(piece); piece = null; C.handK = 11; // 한입에 쏙
      C.expr('happy', 'chew', { puff: 1.5, blush: .6 }); C.boing(2.2); Sound.chew(); yield* wait(.16); C.tipTo('L', V(cx - .4, .95, tz - .02), qE(.1, .3, -.2)); C.T.lean = .06; C.T.hX = 0; yield* this.chew(1.05, 1.5); if (i === 1) talk();
    } },
  * pizza(cx, tz, parts, talk) {
    C.handK = 22; const X = V(1, 0, 0), q0 = new THREE.Quaternion();
    for (const [j, id] of [3, 2].entries()) {
      const src = parts[id], yaw = id === 3 ? PI : PI * 2 / 3; const pose = { p: V(cx, .53, tz), q: qE(0, yaw, 0) }, put = (p, q, k = 1) => { pose.p.lerp(p, k); pose.q.slerp(q, k); place(); };
      const place = () => { if (piece) { piece.position.copy(pose.p); piece.quaternion.copy(pose.q); } for (const s of [-1, 1]) { const h = s < 0 ? 'L' : 'R'; C.handW(h, V(-s * .275, .015, -.47).applyQuaternion(pose.q).add(pose.p)); C.arm[h].gt.copy(pose.q).multiply(FLIP); } };
      C.expr('open', 'smile'); C.T.lean = .32; C.T.hX = -.02; C.grip('L', 'hold'); C.grip('R', 'hold'); C.handK = 10; place(); yield* wait(.6);
      src.visible = false; piece = bitten(0); scene.add(piece); place(); Sound.pop(); C.handK = 26;
      const tilt = a => qE(-a, PI, 0), away = () => C.mouthW(.98, 0, -.4), atM = d => C.mouthW(.8, 0, -.29).add(V(0, d * .43, -d * .9)); // 끝이 입을 향하게
      yield* wait(.6, (e, dt) => { put(away().add(V(0, -.02, .08)), tilt(.7), 1 - Math.exp(-8 * dt)); C.T.lean = .16; C.T.hX = .04; });
      for (let b = 1; b <= 4; b++) {
        const eaten = [0, 0, .17, .32, .45][b]; C.expr('open', 'open', { big: 1.3 }); yield* wait(.42, (e, dt) => put(atM(eaten + .06), tilt(.45), 1 - Math.exp(-13 * dt))); C.T.hX = .12; yield* wait(.1); // 앙
        scene.remove(piece); piece = b < 4 ? bitten(b) : null; piece && scene.add(piece); place(); Sound.chew(); C.boing(1.6); C.expr('happy', 'chew', { puff: .9, blush: .55 }); C.T.hX = 0;
        const ch = b < 3 ? add(scene, CYL, M('#FFD877', { r: .35 })) : null; try { // 치즈 쭈욱
          yield* wait(.6, (e, dt) => { put(away().add(V(0, [0, .1, .19, .26, 0][b], -[0, .1, .2, .28, 0][b])), tilt(.78), 1 - Math.exp(-7 * dt)); if (ch) { const a = C.mouthW(.78), z = V(0, .04, -(b === 1 ? .22 : .37)).applyQuaternion(pose.q).add(pose.p); bone(ch, a, z, Math.max(.002, .02 * (1 - e / .55))); } });
        } finally { ch && scene.remove(ch); }
        if (b === 4) { C.ungrip(); C.handK = 12; C.hands(-.4, .5, .42); } yield* this.chew(b === 4 ? .9 : .55, .9); if (j === 0 && b === 1) talk();
      }
    } },
  * chicken(cx, tz, parts, talk) {
    const D = qE(0, .2, -.9), E = qE(.1, .55, .4); C.grip('L', 'pinch', D); C.handW('R', V(cx + .62, .62, tz - .3)); C.handK = 11; const hold = C.arm.L.rig.pinch.tip;
    for (let i = 0; i < 3; i++) {
      const src = parts[parts.length - 1 - i], at = src.getWorldPosition(V()).add(V(-.12, .06, 0)); C.expr('open', 'smile'); C.T.lean = .12; C.T.hX = .14; C.tipTo('L', at.clone().add(V(-.03, .2, 0)), D); yield* wait(.4); C.tipTo('L', at); yield* wait(.3);
      src.visible = false; piece = grp(hold); piece.position.x = .1; piece.add(boneIn(0)); piece.children[0].position.x = .12; Sound.pop(); yield* wait(.3, e => C.tipTo('L', at.clone().add(V(0, .3 * Math.min(1, e / .22), 0))));
      for (const b of [1, 2]) { C.expr('open', 'open', { big: 1.35 }); C.T.lean = .12; C.T.hX = .04; const x = b === 1 ? -.36 : -.24; yield* wait(.45, () => C.tipTo('L', C.mouthW(1.12, x, -.42), E)); yield* wait(.13, () => C.tipTo('L', C.mouthW(1.0, x + .05, -.4), E)); clearG(piece); piece.add(boneIn(b)); piece.children[0].position.x = .12; Sound.chew(); C.boing(1.6); C.expr('happy', 'chew', { puff: 1, blush: .55 }); C.tipTo('L', C.mouthW(1.05, -.6, -.6), qE(.1, .3, .25)); yield* this.chew(.85, 1); if (!i && b === 1) talk(); }
      hold.remove(piece); piece = null;
    } },
};
const FLIP = new THREE.Quaternion();
const SUSHI = [['#FF9A66', 1], ['#E8505B', 0], ['#FFE07A', 2], ['#FF9A66', 1], ['#FFC0A8', 3], ['#E8505B', 0]];

return { FOODS, Eat, buildHands, handMixin, qE };
})();
const GuestPack = () => {
  const { buildHands, handMixin } = BoyKit;
// 캐릭터 모델. 자세는 T(목표값)를 바꾸면 말랑하게 따라가요
const HR = { x: .76, y: .69, z: .7 };
const LOOKS = {
  top: [['tee', '검은 티', '#4B4954'], ['hood', '검은 후드', '#45424F'], ['navy', '네이비 후드', '#3B4F78'], ['white', '흰 티', '#F4F0E8'], ['khaki', '카키 후드', '#7C8468']],
  glasses: [[true, '뿔테안경'], [false, '안경 벗기']],
  frog: [[false, '그냥 머리'], [true, '개구리 모자']],
};
const DEFAULT_LOOK = { top: 'tee', glasses: true, frog: false };
const hairTex = canvasTex(256, 256, (g, w, h) => { // 머릿결
  g.fillStyle = '#2E2627'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { g.strokeStyle = Math.random() < .55 ? 'rgba(96,78,74,.4)' : 'rgba(18,13,15,.45)'; g.lineWidth = rand(.6, 2.4); const x = Math.random() * w, y = rand(-40, h); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + rand(-6, 6), y + 40, x + rand(-4, 4), y + rand(50, 130)); g.stroke(); }
});

const K = .85; // 캐릭터 크기
class Character {
  constructor() {
    this.root = grp(); this.root.scale.setScalar(K); this.buttBig = 0; this.buttT = 0; this.buttW = 0; this.tilt = grp(this.root); this.torso = grp(this.tilt, 0, .58, 0);
    this.mat = { skin: M('#FFC096', { own: 1 }), top: M('#37353D', { own: 1, rim: .2 }), topD: M('#37353D', { own: 1, rim: .2 }), hair: M('#FFFFFF', { own: 1, r: .5, rim: .16 }), pants: M('#464551', { own: 1, rim: .2 }), sock: M('#F3F1EE'), sole: M('#CFCDD0'), lip: M('#EE8C8C', { r: .45 }), dark: M('#2C1E1D', { r: .3, nb: 1 }), blush: M('#FF7F78', { own: 1, op: .5, nb: 1, rim: 0 }), ear: M('#F79A78', { own: 1 }) };
    this.mat.hair.map = hairTex; this.blushMat = this.mat.blush; this.blushMat.depthWrite = false;
    this.P = {}; this.T = {}; this.rate = 11; this.handK = 14; this.bulk = 1;
    this.sq = 0; this.sqV = 0; this.time = 0; this.blinkT = 2;
    this.face = { eyes: 'open', mouth: 'smile', blush: .35, squish: 0, stL: 0, stR: 0, puff: 0, mess: 0, brow: 0, browA: 0 };
    this.fc = { blush: .45, squish: 0, stL: 0, stR: 0, puff: 0, mess: 0, brow: 0, browA: 0 }; this.fv = { squish: 0, stL: 0, stR: 0 };
    this.buildBody(); buildHands(this); this.buildHead(); this.buildHeartHands(); this.reset(true); this.setLook(DEFAULT_LOOK);
  }
  buildBody() {
    const t = this.torso, m = this.mat;
    const prof = a => new THREE.LatheGeometry(new THREE.SplineCurve(a.map(q => new THREE.Vector2(...q))).getPoints(40), 40); // 박시한 티셔츠
    this.body = add(t, prof([[.36, .03], [.415, 0], [.435, .03], [.435, .16], [.44, .35], [.425, .55], [.385, .72], [.29, .85], [.18, .92], [.02, .95]]), m.top); this.body.material.side = THREE.DoubleSide;
    this.hips = grp(t); ell(this.hips, m.pants, .395, .26, .33, 0, -.02, 0);
    this.butt = [-1, 1].map(s => ell(this.hips, m.pants, .235, .235, .22, s * .17, -.1, -.25));
    // 목둘레·가슴 프린트
    ell(t, m.skin, .2, .14, .19, 0, .94, .02);
    const neck = add(t, new THREE.TorusGeometry(.235, .04, 10, 28), m.topD, 0, .915, .015); neck.rotation.x = PI / 2 + .12;
    this.print = add(t, new THREE.SphereGeometry(1, 20, 14, PI / 2 - .56, 1.12, 1.1, .74), new THREE.MeshStandardMaterial({ transparent: true, roughness: .8, map: canvasTex(256, 220, (g, w, h) => { g.fillStyle = 'rgba(150,146,158,.55)'; for (const [x, y, a, b] of [[14, 12, 66, 60], [92, 12, 66, 60], [172, 12, 70, 60], [14, 150, 58, 56], [190, 150, 52, 56]]) g.fillRect(x, y, a, b); g.beginPath(); g.arc(128, 130, 44, 0, 7); g.fill(); g.fillRect(84, 170, 92, 36); g.fillStyle = 'rgba(40,38,46,.8)'; for (const [x, y, r] of [[112, 126, 8], [144, 126, 8], [46, 42, 14], [126, 40, 16], [206, 42, 12]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.fillRect(108, 148, 40, 6); for (let i = 0; i < 300; i++) g.clearRect(Math.random() * w, Math.random() * h, 5, 3); }) }), 0, .46, 0, false); this.print.scale.set(.447, .6, .382);
    // 후드티일 때만
    const hd = this.hoodie = grp(t); const hood = add(hd, new THREE.TorusGeometry(.27, .1, 12, 28), m.topD, 0, .88, -.04); hood.rotation.x = PI / 2 + .12; ell(hd, m.topD, .3, .2, .14, 0, .78, -.3);
    for (const s of [-1, 1]) tube(hd, m.sock, [[s * .1, .8, .32], [s * .115, .68, .37], [s * .11, .57, .39]], .017, 8, 6);
    const pocket = ell(hd, m.topD, .25, .13, .08, 0, .23, .305); pocket.rotation.x = -.12;
    // 팔다리
    const limb = (mt, r1, r2) => ({ a: add(this.tilt, CYL, mt), b: add(this.tilt, CYL, mt), j: ell(this.tilt, mt, 1, 1, 1), k: ell(this.tilt, mt, 1, 1, 1), r1, r2, end: grp(this.tilt), cur: V(), mid: V() });
    this.arm = {}; this.leg = {};
    for (const k of ['L', 'R']) {
      const s = k === 'L' ? -1 : 1, a = this.arm[k] = limb(m.top, .105, .1), l = this.leg[k] = limb(m.pants, .185, .195);
      a.sh = V(s * .37, .72, 0); a.l1 = .34; a.l2 = .33; a.s = s; l.sh = V(s * .19, -.04, 0); l.l1 = .27; l.l2 = .27; l.s = s;
      ell(a.end, m.skin, .125, .125, .12); const th = ell(a.end, m.skin, .045, .07, .045, -s * .09, .05, .04); th.rotation.z = s * .6;
      a.b.material = m.skin; a.cuff = add(a.end, new THREE.TorusGeometry(.095, .035, 8, 18), m.topD); a.sleeve = add(this.tilt, new THREE.CylinderGeometry(.13, .175, .24, 20, 1), m.top); a.hem = add(a.sleeve, new THREE.TorusGeometry(.16, .024, 8, 22), m.topD, 0, -.115, 0); a.hem.rotation.x = PI / 2;
      ell(l.end, m.sock, .165, .125, .235, 0, .04, .075); const so = puck(l.end, m.sole, .5, .3, 0, -.045, .075, .12); so.scale.set(.345, .17, .49); for (let i = 0; i < 2; i++) tube(l.end, m.sole, [[-.07, .145 - i * .018, .09 + i * .06], [0, .163 - i * .02, .1 + i * .06], [.07, .145 - i * .018, .09 + i * .06]], .012, 6, 5);
      const lc = add(l.end, new THREE.TorusGeometry(.165, .05, 8, 22), m.pants, 0, .115, 0); l.cuff = lc;
    }
    // 터치 판정용(보이지 않음)
    this.hitBody = add(t, new THREE.BoxGeometry(1.3, 1.6, .8), new THREE.MeshBasicMaterial(), 0, .15, 0, false); this.hitBody.visible = false;
  }
  // 손하트: 두 손으로 만드는 큰 하트
  buildHeartHands() { const g = this.heartHands = grp(this.torso, 0, 1.5, .98), p = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * TAU, x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); p.push([x * .0345, y * .0345, 0]); } tube(g, this.mat.skin, p, .062, 90, 10); g.visible = false; }
  buildHead() {
    const m = this.mat, h = this.head = grp(this.torso, 0, .9, 0), c = this.skull = grp(h, 0, .6, 0);
    // 얼굴: 볼이 눌리고 늘어나는 모프
    const g = new THREE.SphereGeometry(1, 56, 42), p = g.attributes.position, N = p.count, base = [];
    const CH = V(.5, -.24, .42);
    for (let i = 0; i < N; i++) {
      const v = V(p.getX(i) * HR.x, p.getY(i) * HR.y, p.getZ(i) * HR.z), s = Math.sign(v.x) || 1;
      const w = Math.exp(-V(Math.abs(v.x), v.y, v.z).distanceToSquared(CH) / .1); v.x += s * .045 * w; v.y -= .02 * w; v.z += .02 * w;
      p.setXYZ(i, v.x, v.y, v.z); base.push(v);
    }
    g.computeVertexNormals(); fixSeam(g);
    const morph = f => {
      const q = g.clone(); q.morphAttributes = {}; const a = q.attributes.position, dp = new Float32Array(N * 3), dn = new Float32Array(N * 3);
      base.forEach((v, i) => { const s = v.x < 0 ? -1 : 1, w2 = V(Math.abs(v.x), v.y, v.z).distanceToSquared(CH), o = v.clone(); f(o, s, w2); a.setXYZ(i, o.x, o.y, o.z); o.sub(v).toArray(dp, i * 3); });
      q.computeVertexNormals(); fixSeam(q);
      const n0 = g.attributes.normal, n1 = q.attributes.normal; for (let i = 0; i < N * 3; i++) dn[i] = n1.array[i] - n0.array[i];
      return [new THREE.BufferAttribute(dp, 3), new THREE.BufferAttribute(dn, 3)];
    };
    const ms = [
      morph((o, s, d) => { const w = Math.exp(-d / .075); o.x -= s * .2 * w; o.z += .09 * w; const c2 = Math.exp(-(o.x * o.x / .05 + (o.y + .3) ** 2 / .05)) * (o.z > 0 ? 1 : 0); o.z += .1 * c2; const u = Math.exp(-(((o.y + .02) ** 2) / .02)) * (o.z > .2 ? 1 : 0) * Math.exp(-((Math.abs(o.x) - .36) ** 2) / .03); o.z += .05 * u; }),
      morph((o, s, d) => { if (s < 0) { const w = Math.exp(-d / .06); o.x -= .5 * w; o.y -= .04 * w; } }),
      morph((o, s, d) => { if (s > 0) { const w = Math.exp(-d / .06); o.x += .5 * w; o.y -= .04 * w; } }),
      morph((o, s, d) => { const w = Math.exp(-d / .07); o.x += s * .12 * w; o.z += .09 * w; }),
    ];
    g.morphTargetsRelative = true; g.morphAttributes.position = ms.map(a => a[0]); g.morphAttributes.normal = ms.map(a => a[1]);
    this.faceMesh = add(c, g, m.skin); this.faceMesh.morphTargetInfluences = [0, 0, 0, 0]; this.faceMesh.frustumCulled = false;
    for (const s of [-1, 1]) { ell(c, m.skin, .15, .165, .1, s * .81, -.08, -.02); ell(c, m.ear, .085, .1, .04, s * .83, -.085, .055); }
    const nose = add(c, new THREE.ConeGeometry(.058, .11, 20), M('#F2621C', { em: '#E8500C', ei: .2, rim: .03 }), 0, -.075, .735); nose.scale.set(1.15, 1.1, .8); // 주황 코
    this.surf = (x, y) => HR.z * Math.sqrt(Math.max(0, 1 - (x / HR.x) ** 2 - (y / HR.y) ** 2));
    // 눈
    this.eyes = { open: grp(c), happy: grp(c), sleep: grp(c), squeeze: grp(c), wide: grp(c), heart: grp(c), half: grp(c), wink: grp(c) };
    const dark = m.dark, W = M('#FFFFFF', { em: '#ffffff', ei: .5, nb: 1 }), EW = M('#FFF6EE', { em: '#FFE9DC', ei: .15, nb: 1 });
    this.openEyes = [];
    for (const s of [-1, 1]) {
      const x = s * .285, y = .035, z = this.surf(x, y), ry = s * .36;
      const mk = (k, f) => { const q = grp(this.eyes[k], x, y, z); q.rotation.y = ry; f(q); return q; };
      this.openEyes.push(mk('open', q => { ell(q, EW, .108, .1, .03); ell(q, dark, .076, .096, .034, -s * .008, 0, .01); ell(q, W, .024, .028, .014, -.022, .04, .04); ell(q, W, .011, .013, .01, .024, -.035, .041); tube(q, dark, [[-.115, .055, 0], [-.05, .098, .02], [.04, .1, .02], [.115, .055, 0]], .016, 12, 6); }));
      mk('wide', q => { ell(q, W, .115, .135, .04); ell(q, dark, .055, .065, .03, 0, 0, .03); ell(q, W, .02, .022, .015, -.015, .025, .055); });
      mk('half', q => { ell(q, EW, .108, .055, .03, 0, -.02, 0); ell(q, dark, .07, .056, .034, -s * .008, -.018, .01); ell(q, W, .018, .014, .012, -.02, .004, .042); tube(q, dark, [[-.12, .03, 0], [-.04, .036, .03], [.04, .036, .03], [.12, .03, 0]], .02, 12, 6); });
      mk('wink', q => { if (s < 0) tube(q, dark, [[-.1, -.035, 0], [-.055, .03, .022], [0, .052, .026], [.055, .03, .022], [.1, -.035, 0]], .023, 16, 7); else { ell(q, EW, .108, .085, .03, 0, -.008, 0); ell(q, dark, .074, .082, .034, -.02, -.006, .01); ell(q, W, .022, .024, .014, -.036, .028, .04); tube(q, dark, [[-.115, .035, 0], [-.05, .07, .022], [.04, .072, .022], [.115, .035, 0]], .018, 12, 6); } });
      mk('happy', q => tube(q, dark, [[-.1, -.035, 0], [-.055, .03, .022], [0, .052, .026], [.055, .03, .022], [.1, -.035, 0]], .023, 16, 7));
      mk('sleep', q => tube(q, dark, [[-.1, .015, 0], [-.05, -.035, .022], [0, -.05, .026], [.05, -.035, .022], [.1, .015, 0]], .02, 16, 7));
      mk('squeeze', q => { const a = s * .085; tube(q, dark, [[a, .075, 0], [0, .035, .02], [-a, 0, .028]], .022, 8, 7); tube(q, dark, [[a, -.075, 0], [0, -.035, .02], [-a, 0, .028]], .022, 8, 7); });
      mk('heart', q => { const e = add(q, heartGeo(), M('#FF5C7A', { r: .4 })); e.scale.setScalar(.15); });
    }
    // 눈썹
    this.brows = [-1, 1].map(s => { const b = grp(c, s * .29, .2, this.surf(.29, .2) + .012); b.rotation.y = s * .36; tube(b, m.hair, [[-.08, -.008, 0], [0, .014, .014], [.08, -.008, 0]], .021, 10, 7); return b; });
    // 입
    const mz = this.surf(0, -.27); const mo = this.mouths = {}; const mk = (k, f) => { const q = mo[k] = grp(c, 0, -.27, mz); f(q); };
    const red = M('#B34A4A', { nb: 1, r: .5 }), tongue = M('#FF9A9A');
    mk('smile', q => tube(q, dark, [[-.095, .025, -.012], [-.045, -.018, .012], [0, -.028, .016], [.045, -.018, .012], [.095, .025, -.012]], .017, 16, 7));
    mk('smirk', q => { tube(q, dark, [[-.075, -.012, -.006], [-.02, -.024, .014], [.05, -.012, .014], [.115, .05, -.012]], .018, 16, 7); });
    mk('tongue', q => { tube(q, dark, [[-.105, .03, -.012], [-.045, -.012, .012], [0, -.02, .016], [.045, -.012, .012], [.105, .03, -.012]], .018, 16, 7); const a = ell(q, tongue, .058, .085, .032, .02, -.075, .03); a.rotation.x = -.25; tube(q, red, [[.02, -.035, .062], [.022, -.09, .064]], .006, 4, 5); }); // 메롱
    mk('duck', q => { const a = ell(q, m.lip, .125, .05, .06, 0, .03, .03); const b = ell(q, m.lip, .1, .045, .06, 0, -.03, .035); a.rotation.x = .2; b.rotation.x = -.1; for (const s of [-1, 1]) { const t = ell(q, m.lip, .05, .034, .035, s * .105, -.012, .012); t.rotation.z = -s * .7; } tube(q, dark, [[-.13, -.035, .03], [-.06, .004, .082], [0, .01, .09], [.06, .004, .082], [.13, -.035, .03]], .008, 14, 5); }); // 입 삐죽
    mk('frown', q => tube(q, dark, [[-.085, -.03, -.012], [-.04, .012, .012], [0, .02, .016], [.04, .012, .012], [.085, -.03, -.012]], .017, 16, 7));
    mk('grin', q => { const sh = new THREE.Shape(); sh.moveTo(-.16, .045); sh.quadraticCurveTo(0, .015, .16, .045); sh.bezierCurveTo(.15, -.16, -.15, -.16, -.16, .045); const e = add(q, new THREE.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: true, bevelSize: .014, bevelThickness: .014, bevelSegments: 3, curveSegments: 16 }), red, 0, 0, -.015); e.castShadow = false; ell(q, tongue, .075, .04, .02, 0, -.075, .025); const te = box(q, M('#FFFFFF', { nb: 1 }), .21, .035, .02, 0, .022, .022, .01); te.castShadow = false; });
    mk('o', q => { ell(q, red, .055, .07, .025, 0, 0, .008); });
    mk('open', q => { ell(q, red, .1, .115, .035, 0, -.01, .004); ell(q, tongue, .06, .045, .02, 0, -.06, .028); });
    mk('flat', q => tube(q, dark, [[-.06, 0, 0], [0, .004, .01], [.06, 0, 0]], .017, 8, 7));
    mk('wave', q => tube(q, dark, [[-.1, -.012, -.008], [-.06, .02, .004], [-.02, -.015, .014], [.02, .02, .014], [.06, -.015, .004], [.1, .015, -.008]], .017, 20, 7));
    mk('sleep', q => { ell(q, red, .035, .042, .02, .02, 0, .01); const d = ell(q, M('#BFE6FF', { r: .15, op: .85, nb: 1 }), .025, .045, .02, .055, -.05, .02); d.castShadow = false; });
    const lips = (q, k) => { const a = add(q, new THREE.TorusGeometry(.068 * k, .05 * k, 14, 28), m.lip, 0, .005, .06 * k); a.scale.set(1.05, 1.2, 1.25); ell(q, m.dark, .03 * k, .042 * k, .02, 0, .005, .07 * k); ell(q, m.skin, .12 * k, .12 * k, .07 * k, 0, 0, -.005); };
    mk('octo', q => { lips(q, 1.25); q.position.z += .07; }); mk('pout', q => lips(q, .9));
    mk('chew', q => { ell(q, m.lip, .062, .032, .03, 0, .016, .01); ell(q, m.lip, .055, .035, .03, 0, -.022, .01); });
    this.mouthS = 1;
    // 볼터치
    this.blushes = [-1, 1].map(s => { const b = ell(c, this.blushMat, .125, .085, .035, s * .475, -.2, .5); b.rotation.y = s * .78; b.castShadow = false; b.receiveShadow = false; return b; });
    // 안경
    this.glasses = grp(c); const gm = M('#211F24', { r: .3, nb: 1 });
    for (const s of [-1, 1]) {
      const r = grp(this.glasses, s * .295, .015, .725), pts = [], hw = .205, hh = .16, q = .125; r.rotation.y = s * .24;
      for (const [cx, cy, a0] of [[hw - q, hh - q, 0], [-hw + q, hh - q, PI / 2], [-hw + q, -hh + q, PI], [hw - q, -hh + q, PI * 1.5]]) for (let i = 0; i <= 4; i++) { const a = a0 + i / 4 * PI / 2; pts.push(V(cx + Math.cos(a) * q, cy + Math.sin(a) * q, 0)); }
      add(r, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true, 'catmullrom', .3), 70, .023, 9, true), gm);
      const lens = add(r, new THREE.PlaneGeometry(.38, .27), M('#DDF1FF', { op: .1, nb: 1, r: .1, rim: 0 }), 0, 0, .004, false); lens.receiveShadow = false;
      tube(this.glasses, gm, [[s * .49, .06, .66], [s * .7, .05, .38], [s * .8, .03, .02]], .02, 10, 6);
    }
    tube(this.glasses, gm, [[-.095, .05, .745], [0, .07, .77], [.095, .05, .745]], .021, 8, 6);
    // 개구리 모자
    const fr = this.frog = grp(c), fg = M('#8DB255'), fgD = M('#7DA247');
    const fh = add(fr, new THREE.SphereGeometry(1, 40, 28, PI / 2 + .98, TAU - 1.96), M('#8DB255', { ds: 1 }), 0, .06, -.06); fh.scale.set(1.0, .98, .98);
    const crown = add(fr, new THREE.SphereGeometry(1, 40, 14, 0, TAU, 0, .72), M('#8DB255', { ds: 1 }), 0, .06, -.06); crown.scale.set(1.0, .98, .98);
    for (const s of [-1, 1]) { ell(fr, fg, .25, .25, .22, s * .5, .93, .22); ell(fr, M('#FFFFFF'), .165, .165, .08, s * .52, .95, .39); ell(fr, m.dark, .115, .115, .06, s * .52, .95, .435); ell(fr, W, .035, .035, .02, s * .52 - .03, 1.0, .49); ell(fr, fgD, .018, .012, .01, s * .06, .86, .56); }
    ell(c, M('#5A3527', { r: .5, nb: 1 }), .015, .015, .01, .5, -.07, this.surf(.5, -.07) + .012); // 볼 점
    this.zit = ell(c, M('#F0655E', { r: .4, nb: 1 }), .034, .034, .022, .27, -.29, this.surf(.27, -.29) + .012); this.zit.visible = false;
    this.hairG = grp(c);
    // 검은 헤드폰
    const hp = this.headphones = headphoneModel(c);
    hp.visible = false;
    this.hitHead = add(c, new THREE.SphereGeometry(.84, 20, 16), new THREE.MeshBasicMaterial(), 0, .03, 0, false); this.hitHead.visible = false;
  }
  setLook(l) {
    this.look = l; const m = this.mat, o = LOOKS.top.find(t => t[0] === l.top) || LOOKS.top[0], hood = !['tee', 'white'].includes(o[0]); this.hood = hood;
    m.top.color.set(o[2]); m.topD.color.set(o[2]).multiplyScalar(.82); this.hoodie.visible = hood; this.print.visible = !hood;
    for (const k of ['L', 'R']) { const a = this.arm[k]; a.b.material = a.j.material = hood ? m.top : m.skin; a.k.material = m.top; a.cuff.visible = hood; a.a.material = hood ? m.top : m.skin; a.sleeve.visible = !hood; }
    this.glasses.visible = l.glasses; this.frog.visible = l.frog; if (!this.clumps) this.buildHair(); this.headphones.scale.setScalar(l.frog ? 1.18 : 1); this.crownG.visible = !l.frog; this.hairG.scale.setScalar(l.frog ? .99 : 1.05);
  }
  buildHair() {
    this.clumps = []; const m = this.mat.hair; this.crownG = grp(this.hairG);
    const cap = ell(this.hairG, m, .83, .75, .78, 0, .14, -.1); cap.rotation.x = -.1;
    const cl = (a, e, sx, sy, sz, roll = 0, out = 1.02, p = this.hairG) => {
      const d = V(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)), g = grp(p, d.x * HR.x * out, d.y * HR.y * out + .03, d.z * HR.z * out);
      g.rotation.order = 'YXZ'; g.rotation.set(-e, a, roll); const k = grp(g); add(k, LOCK, m).scale.set(sx, sy, sz); this.clumps.push({ k, a: rand(-1, 1), b: rand(.5, 1), up: e > .7 ? 1 : .6 }); return g;
    };
    // 눈썹 덮는 앞머리
    [[-1.14, .36, .15, .33, .11, -.1], [-.88, .52, .16, .3, .12, .06], [-.62, .6, .16, .28, .12, .2], [-.36, .63, .16, .265, .12, .26], [-.1, .65, .17, .25, .13, .1], [.16, .65, .16, .25, .13, -.12], [.4, .63, .16, .265, .12, -.24], [.66, .6, .16, .28, .12, -.16], [.9, .5, .16, .31, .12, -.04], [1.16, .35, .15, .33, .11, .1]].forEach(a => cl(...a));
    for (const [a, e] of [[-.75, 1], [-.25, 1.05], [.3, 1.05], [.8, 1]]) cl(a, e, .26, .27, .13, rand(-.2, .2), 1.05);
    for (const s of [-1, 1]) { cl(s * 1.42, .3, .15, .3, .08, 0, 1.0); cl(s * 1.72, .2, .18, .3, .08, 0, .99); }
    for (const [a, e] of [[2.1, .05], [2.6, -.02], [PI, -.04], [-2.6, -.02], [-2.1, .05]]) cl(a, e, .25, .3, .13, rand(-.1, .1), 1.04);
    // 정수리 볼륨·삐침머리, 부스스할 때 나오는 잔머리
    for (let i = 0; i < 7; i++) cl(i * TAU / 7, 1.28, .2, .24, .1, rand(-.3, .3), 1.12, this.crownG);
    const tuft = cl(.3, 1.35, .045, .11, .045, -.4, 1.24, this.crownG); tuft.rotation.x = -.35;
    this.frizz = grp(this.hairG);
    for (let i = 0; i < 24; i++) { const a = i * 2.399, e = rand(.6, 1.45), d = V(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e) - .1), r = .84, w = rand(-.12, .12); tube(this.frizz, m, [[d.x * r, d.y * r + .04, d.z * r], [d.x * (r + .16) + w, d.y * (r + .16), d.z * (r + .16)], [d.x * (r + rand(.12, .22)) + w * 2.6, d.y * (r + .21), d.z * (r + .22)]], .034, 8, 6); }
  }
  // ── 자세 ──
  reset(snap) {
    Object.assign(this.T, { rx: 0, rz: 0, hy: .58, lean: 0, twist: 0, sway: 0, hx: 0, hX: 0, hY: 0, hZ: 0, knee: 0, elbow: 0 });
    this.T.L = { v: V(-.53, .16, .1) }; this.T.R = { v: V(.53, .16, .1) }; this.T.FL = V(-.18, .08, .03); this.T.FR = V(.18, .08, .03);
    this.rate = 11; this.handK = 14;
    if (snap) { for (const k in this.T) if (typeof this.T[k] === 'number') this.P[k] = this.T[k]; }
  }
  hands(lx, ly, lz, rx = -lx, ry = ly, rz = lz) { this.T.L = { v: V(lx, ly, lz) }; this.T.R = { v: V(rx, ry, rz) }; }
  handW(k, v) { this.T[k] = { v, w: true }; }
  expr(eyes, mouth, o = {}) { Object.assign(this.face, { blush: .35, puff: 0, squish: 0, stL: 0, stR: 0, brow: 0, browA: 0, big: 1 }, o); this.face.eyes = eyes; if (this.face.mouth !== mouth) { this.face.mouth = mouth; this.mouthS = .4; } }
  boing(v = 2.4) { this.sqV += v; }
  update(dt) {
    this.time += dt; const P = this.P, T = this.T, F = this.face, f = this.fc, t = this.time;
    for (const k in P) P[k] = damp(P[k], T[k], this.rate, dt);
    this.sqV += (-150 * this.sq - 9 * this.sqV) * dt; this.sq = clamp(this.sq + this.sqV * dt, -.28, .28);
    const br = Math.sin(t * 2.3) * .012;
    this.tilt.rotation.set(P.rx, 0, P.rz);
    this.tilt.scale.set(1 + this.sq * .5, 1 - this.sq * .6, 1 + this.sq * .5);
    this.torso.position.set(P.hx, P.hy, 0); this.torso.rotation.set(P.lean, P.twist, P.sway); this.torso.updateMatrix();
    this.body.scale.set(1 + br, 1, .85 + br * 2); 
    this.head.rotation.set(P.hX - this.sq * .3, P.hY, P.hZ); this.head.position.y = .9 + br * .7 - this.sq * .15;
    this.buttBig = damp(this.buttBig, this.buttT, 9, dt); this.butt.forEach((b, i) => { const g = this.buttBig, r = .165 + g * .09, j = 1 + Math.sin(this.buttW * 2 + i * PI) * .1 * g; b.scale.set(r * j, r / j, r * .95); b.position.set((i ? 1 : -1) * (.14 + g * .04), -.05 - g * .05, -.17 - g * .1); });
    this.root.updateMatrixWorld(true);
    // 표정
    for (const k of ['blush', 'puff', 'mess', 'brow', 'browA']) f[k] = damp(f[k], F[k], k === 'mess' ? 7 : 12, dt);
    for (const k of ['squish', 'stL', 'stR']) { this.fv[k] += ((F[k] - f[k]) * 260 - this.fv[k] * 15) * dt; f[k] += this.fv[k] * dt; }
    const inf = this.faceMesh.morphTargetInfluences; inf[0] = f.squish; inf[1] = f.stL; inf[2] = f.stR; inf[3] = f.puff;
    this.blinkT -= dt; if (this.blinkT < -.13) this.blinkT = rand(1.8, 4.5);
    for (const k in this.eyes) this.eyes[k].visible = k === F.eyes;
    for (const e of this.openEyes) e.scale.y = this.blinkT < 0 ? .12 : 1;
    this.mouthS = damp(this.mouthS, 1, 16, dt); let talked = false; for (const k in this.mouths) { if (talked && k === 'open') continue; const q = this.mouths[k]; q.visible = k === F.mouth; q.scale.setScalar(this.mouthS * (F.big || 1)); if (this.talking && k !== 'sleep') { const a = Math.abs(Math.sin(t * 13) * Math.sin(t * 5.3 + 1)); if (q.visible && /smile|smirk|flat|wave|frown/.test(k)) { q.visible = false; this.mouths.open.visible = true; this.mouths.open.scale.set(.55 + a * .15, .2 + a * .55, .8); talked = true; } else q.scale.y *= .75 + a * .5; } }
    this.blushMat.opacity = clamp(f.blush, 0, .95);
    this.blushes.forEach((b, i) => { const s = i ? 1 : -1, st = i ? f.stR : f.stL; b.position.set(s * (.475 + st * .3 - f.squish * .12 + f.puff * .08), -.2 - st * .03, .5 + st * .015 + f.squish * .1 + f.puff * .07); b.rotation.y = s * (.78 - st * .35); b.scale.set(.125 + st * .13, .085 + f.blush * .025 + st * .035, .04 + st * .02); });
    this.brows.forEach((b, i) => { b.position.y = .2 + f.brow * .06; b.rotation.z = (i ? 1 : -1) * f.browA * .4; });
    for (const c of this.clumps) { c.k.rotation.set(-f.mess * .55 * c.b * c.up, f.mess * c.a * .5, f.mess * c.a * .9); c.k.position.z = f.mess * .07 * c.b; }
    this.frizz.visible = f.mess > .05; this.frizz.scale.setScalar(.8 + f.mess * .22);
    this.open = damp(this.open, this.openT, 16, dt); for (const k of ['L', 'R']) this.arm[k].rig.chop.up.rotation.z = this.open * .16;
    // 팔다리(두 마디 관절, 멀면 점토처럼 늘어남)
    const go = (l, tgt, pole, hand) => {
      const a = l.sh.clone().applyMatrix4(this.torso.matrix);
      const b = tgt.isVector3 ? tgt.clone() : tgt.w ? this.tilt.worldToLocal(tgt.v.clone()) : tgt.v.clone().applyMatrix4(this.torso.matrix);
      if (!l.init) { l.cur.copy(b); l.init = 1; } l.cur.lerp(b, 1 - Math.exp(-this.handK * dt)); const e = l.cur, d = e.clone().sub(a), len = Math.max(.05, d.length());
      const S = Math.max(1, len / (l.l1 + l.l2) * 1.0), l1 = l.l1 * S, l2 = l.l2 * S; d.normalize();
      const x = clamp((l1 * l1 - l2 * l2 + len * len) / (2 * len), -l1, l1), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
      const n = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(); l.mid.copy(a).addScaledVector(d, x).addScaledVector(n, h);
      const fat = hand ? this.bulk / Math.sqrt(S) : 1;
      bone(l.a, a, l.mid, l.r1 * fat); bone(l.b, l.mid, e, l.r2 * (hand ? 1 / Math.sqrt(S) : 1));
      const rj = l.r1 * fat; l.j.position.copy(l.mid); l.j.scale.setScalar(rj * 1.0); l.k.position.copy(a); l.k.scale.setScalar(rj * (hand && !this.hood ? 1.42 : 1)); l.end.position.copy(e);
      if (hand) { l.end.quaternion.setFromUnitVectors(V(0, -1, 0), e.clone().sub(l.mid).normalize()); l.cuff.position.set(0, .1, 0); l.cuff.rotation.set(PI / 2, 0, 0); if (l.grip) { l.gq.slerp(l.gt, 1 - Math.exp(-this.handK * dt)); l.end.quaternion.copy(l.gq); const w = l.mid.clone().sub(e).normalize().applyQuaternion(l.gq.clone().invert()); l.cuff.position.copy(w).multiplyScalar(.1); l.cuff.quaternion.setFromUnitVectors(V(0, 0, 1), w); } const u = l.mid.clone().sub(a).normalize(); l.sleeve.position.copy(a).addScaledVector(u, .1); l.sleeve.quaternion.setFromUnitVectors(V(0, -1, 0), u); l.sleeve.scale.set(fat, 1, fat); }
      else { const u = l.mid.clone().sub(e).normalize(); l.cuff.position.copy(u.multiplyScalar(.12)); l.cuff.quaternion.setFromUnitVectors(V(0, 0, 1), u.normalize()); }
    };
    for (const k of ['L', 'R']) {
      const s = k === 'L' ? -1 : 1;
      go(this.arm[k], T[k], V(s * (.7 + P.elbow), -.45, -.55).normalize(), true);
      go(this.leg[k], T['F' + k], V(s * (.12 + P.knee * 1.4), P.knee * .35, 1 - P.knee * .4).normalize(), false);
    }
  }
}
const CYL = new THREE.CylinderGeometry(1, 1, 1, 22, 1, true);
const LOCK = (() => { // 끝이 뾰족한 머리 뭉치
  const g = new THREE.SphereGeometry(1, 22, 20), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = y < .2 ? 1 - .5 * ((.2 - y) / 1.2) ** 1.5 : 1; p.setXYZ(i, p.getX(i) * k * 1.12, y * (y < 0 ? 1.18 : 1), p.getZ(i) * (.6 + .4 * k)); }
  g.computeVertexNormals(); return g;
})();
const UP = V(0, 1, 0);
function bone(m, a, b, r) { const d = b.clone().sub(a), l = Math.max(.01, d.length()); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(UP, d.divideScalar(l)); m.scale.set(r, l, r); }
function fixSeam(g) { // 구 이음매 법선 맞추기
  const n = g.attributes.normal, p = g.attributes.position, map = {};
  for (let i = 0; i < p.count; i++) { const k = p.getX(i).toFixed(4) + p.getY(i).toFixed(4) + p.getZ(i).toFixed(4); (map[k] = map[k] || []).push(i); }
  for (const k in map) if (map[k].length > 1) { const v = V(); map[k].forEach(i => v.add(V(n.getX(i), n.getY(i), n.getZ(i)))); v.normalize(); map[k].forEach(i => n.setXYZ(i, v.x, v.y, v.z)); }
}
let _heart; function heartGeo() {
  if (_heart) return _heart; const s = new THREE.Shape(); s.moveTo(0, -.75); s.bezierCurveTo(-.25, -.45, -.95, -.1, -.85, .4); s.bezierCurveTo(-.75, .85, -.15, .85, 0, .38); s.bezierCurveTo(.15, .85, .75, .85, .85, .4); s.bezierCurveTo(.95, -.1, .25, -.45, 0, -.75);
  _heart = new THREE.ExtrudeGeometry(s, { depth: .15, bevelEnabled: true, bevelThickness: .22, bevelSize: .18, bevelSegments: 6, curveSegments: 14 }); _heart.center(); return _heart;
}

Object.assign(Character.prototype, handMixin, { kk: K }); return { Character, LOOKS, DEFAULT_LOOK };
};
