// 음식 5종. parts는 한 입마다 하나씩 사라지고, bite()는 손에 들리는 조각이에요
const FOODS = {
  chicken: { name: '치킨', say: ['바삭바삭! 역시 치킨이지', '닭다리 하나는 재혁이 거'], make() {
    const g = grp(), parts = [], c = M('#D9893B', { b: .05 }), c2 = M('#C8742B', { b: .05 });
    puck(g, '#F4F1EA', .56, .08, 0, .04, 0);
    [[-.22, .16, .08, .4], [.2, .16, .12, -.5], [0, .16, -.18, 1.6], [-.06, .34, .05, 1.1], [.12, .36, -.06, -.9], [0, .5, 0, .2]].forEach(([x, y, z, r], i) => { const p = drum(i % 2 ? c : c2); p.position.set(x, y, z); p.rotation.set(0, r, .15); g.add(p); parts.push(p); });
    ell(g, M('#FFFFFF'), .1, .08, .1, .4, .13, .22); ell(g, M('#FBFBFB'), .09, .07, .09, .42, .12, .1);
    return { g, parts }; }, bite: () => { const d = drum(M('#D9893B', { b: .05 })); d.rotation.z = 1.2; return d; } },
  pizza: { name: '피자', say: ['치즈 쭈욱~', '한 판 순삭 가능'], make() {
    const g = grp(), parts = []; puck(g, '#C99B66', .68, .06, 0, .03, 0);
    for (let i = 0; i < 6; i++) { const s = slice(); s.rotation.y = i * TAU / 6; s.position.y = .06; g.add(s); parts.push(s); }
    return { g, parts }; }, bite: () => { const b = grp(), s = slice(); s.scale.setScalar(.62); s.rotation.set(.5, PI, 0); s.position.set(0, 0, .2); b.add(s); return b; } },
  noodle: { name: '짬뽕파스타', tag: '니뽕내뽕', say: ['국물있는 양식 최고', '후루룩… 매콤해!'], make() {
    const g = grp(), parts = [], metal = M('#FFF6EA', { r: .35, nb: 1 });
    const pts = [[0, 0], [.3, .01], [.48, .12], [.6, .3], [.63, .33], [.6, .35], [.56, .3], [.44, .15], [0, .06]].map(a => new THREE.Vector2(...a)); add(g, new THREE.LatheGeometry(pts, 40), metal);
    const soup = cyl(g, M('#E2552F', { r: .12, nb: 1, op: .92 }), .53, .5, .02, 0, .25, 0); soup.castShadow = false;
    const nm = M('#F6CF7C'); for (let j = 0; j < 4; j++) { const p = grp(g, 0, .24 + j * .045, 0); for (let i = 0; i < 6; i++) { const n = add(p, new THREE.TorusGeometry(.1 + i * .03 - j * .018 + .06, .017, 6, 30), nm, rand(-.03, .03), i % 2 * .015, rand(-.03, .03)); n.rotation.x = PI / 2 + rand(-.12, .12); } parts.push(p); }
    for (let i = 0; i < 3; i++) { const b = ell(g, M('#FF9A76'), .13, .02, .08, -.17 + i * .07, .43 + i * .012, .1 - i * .03); b.rotation.y = .5; }
    for (let i = 0; i < 3; i++) box(g, M('#7CB957'), .17, .025, .05, .16, .42 + i * .02, -.08 + i * .04, .01).rotation.y = .4;
    const e = grp(g, .05, .47, .14); ell(e, M('#FFFFFF'), .115, .07, .09); ell(e, M('#FFC23D'), .055, .035, .05, 0, .045, .01);
    for (const [x, z] of [[.38, .15], [-.36, -.18], [.3, -.28]]) box(g, M('#FFFDF2', { r: .5 }), .11, .09, .11, x, .28, z, .025).rotation.y = x * 5;
    return { g, parts }; }, bite: () => { const b = grp(); for (let i = 0; i < 6; i++) tube(b, M('#F6CF7C'), [[-.05 + i * .02, .1, 0], [-.06 + i * .024, -.05, .02], [-.04 + i * .018, -.24, 0]], .014, 8, 5); sticks(b); return b; } },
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
