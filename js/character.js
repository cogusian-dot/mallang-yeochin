// 캐릭터 모델. 자세는 T(목표값)를 바꾸면 말랑하게 따라가요
const HR = { x: .76, y: .69, z: .7 };
const LOOKS = {
  top: Object.keys(OUTFITS).map(k => [k, OUTFITS[k].name, OUTFITS[k].c]),
  hair: [['blk', '긴 검정 생머리'], ['long', '긴 밝은갈색'], ['mid', '고동색 중단발'], ['up', '묶은 머리']],
  glasses: [[false, '안 쓰기'], [true, '재혁이 안경']],
  frog: [[false, '그냥 머리'], [true, '개구리 모자']],
};
const DEFAULT_LOOK = { top: 'blackhood', hair: 'blk', glasses: false, frog: false };
const hairTexOf = (base, hi, lo = 'rgba(18,13,15,.45)') => canvasTex(256, 256, (g, w, h) => { // 머릿결
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { g.strokeStyle = Math.random() < .55 ? hi : lo; g.lineWidth = rand(.6, 2.4); const x = Math.random() * w, y = rand(-40, h); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + rand(-6, 6), y + 40, x + rand(-4, 4), y + rand(50, 130)); g.stroke(); }
});

const HAIR_TEX = { mid: hairTexOf('#3C2620', 'rgba(120,80,64,.3)', 'rgba(24,12,10,.3)'), long: hairTexOf('#8C6248', 'rgba(196,152,118,.3)', 'rgba(84,52,36,.28)'), blk: hairTexOf('#221D21', 'rgba(104,94,108,.26)') }; HAIR_TEX.up = HAIR_TEX.blk; for (const k in HAIR_TEX) HAIR_TEX[k].wrapS = HAIR_TEX[k].wrapT = THREE.RepeatWrapping;
// 매끈한 머리카락 한 장: 정수리에서 머리를 따라 내려오다가 귀 높이부터 아래로 곧게 떨어져요
function hairSheet(p, m, { a0 = -PI, a1 = PI, s0 = 0, end, k = 1.05, flare = () => 0, wave = .006, na = 168, ns = 34, cy = .03 }) {
  const pos = [], uv = [], ix = [], Q = 1.28; for (let i = 0; i <= na; i++) { const a = a0 + (a1 - a0) * i / na, E = end(a); for (let j = 0; j <= ns; j++) { const s = s0 + (E - s0) * j / ns, th = Math.min(s / Q, 1) * PI / 2, d = Math.max(0, s - Q), r = Math.sin(th) * (k + Math.sin(a * 46) * wave * Math.min(1, s * 1.6) + flare(a, d, j / ns)); pos.push(Math.sin(a) * r * HR.x, Math.cos(th) * k * HR.y - d + cy, Math.cos(a) * r * HR.z); uv.push(a * .62, 1 - s * .42); if (i < na && j < ns) { const q = i * (ns + 1) + j; ix.push(q, q + 1, q + ns + 1, q + 1, q + ns + 2, q + ns + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return add(p, g, m);
}
const hsm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const tips = (a, n, seed) => { const x = a * n + seed + Math.sin(a * 3.1 + seed) * .35, i = Math.floor(x), f = Math.abs(x - i - .5) * 2, r = Math.abs(Math.sin(i * 12.9 + seed) * 43.7) % 1; return (1 - Math.pow(f, 1.7)) * (.6 + r * .4); }; // 0 골 ~ 1 끝
const K = .82; // 캐릭터 크기
class Character {
  constructor() {
    this.root = grp(); this.root.scale.setScalar(K); this.buttBig = 0; this.buttT = 0; this.buttW = 0; this.tilt = grp(this.root); this.torso = grp(this.tilt, 0, .58, 0);
    this.mat = { skin: M('#FFCFAE', { own: 1 }), top: M('#37353D', { own: 1, rim: .2 }), topD: M('#37353D', { own: 1, rim: .2 }), arm: M('#37353D', { own: 1, rim: .2 }), cuff: M('#37353D', { own: 1, rim: .2 }), str: M('#F3F1EE', { own: 1 }), bel: M('#37353D', { own: 1, rim: .2 }), hair: M('#FFFFFF', { own: 1, r: .5, rim: .16 }), pants: M('#7F9CC4', { own: 1, rim: .2 }), sock: M('#F3F1EE'), sole: M('#CFCDD0'), lip: M('#EE8C8C', { r: .45 }), dark: M('#2C1E1D', { r: .3, nb: 1 }), blush: M('#FF7F78', { own: 1, op: .5, nb: 1, rim: 0 }), ear: M('#FFAE90', { own: 1 }) };
    this.mat.hair.map = HAIR_TEX.mid; this.blushMat = this.mat.blush; this.blushMat.depthWrite = false;
    this.P = {}; this.T = {}; this.rate = 11; this.handK = 14; this.bulk = .9;
    this.sq = 0; this.sqV = 0; this.time = 0; this.blinkT = 2;
    this.face = { eyes: 'open', mouth: 'smile', blush: .35, squish: 0, stL: 0, stR: 0, puff: 0, mess: 0, brow: 0, browA: 0 };
    this.fc = { blush: .45, squish: 0, stL: 0, stR: 0, puff: 0, mess: 0, brow: 0, browA: 0 }; this.fv = { squish: 0, stL: 0, stR: 0 };
    this.buildBody(); BoyKit.buildHands(this); this.buildHead(); this.buildHeartHands(); this.reset(true); this.setLook(DEFAULT_LOOK);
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
    this.print = add(t, new THREE.SphereGeometry(1, 20, 14, PI / 2 - .56, 1.12, 1.1, .74), new THREE.MeshStandardMaterial({ transparent: true, roughness: .8, map: canvasTex(256, 220, (g, w, h) => { g.lineCap = 'round'; g.fillStyle = '#FF8FA6'; g.beginPath(); g.arc(128, 62, 46, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(110, 42, 13, 8, -.6, 0, 7); g.fill(); g.fillStyle = '#3A2320'; for (const x of [110, 146]) { g.beginPath(); g.arc(x, 60, 5, 0, 7); g.fill(); } g.strokeStyle = '#3A2320'; g.lineWidth = 5; g.beginPath(); g.arc(128, 66, 10, .3, PI - .3); g.stroke(); g.fillStyle = '#FFF4E8'; g.font = '56px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('탱탱볼', 128, 164); }) }), 0, .46, 0, false); this.print.scale.set(.447, .6, .382);
    // 후드티일 때만
    const hd = this.hoodie = grp(t); const hood = add(hd, new THREE.TorusGeometry(.27, .1, 12, 28), m.topD, 0, .88, -.04); hood.rotation.x = PI / 2 + .12; ell(hd, m.topD, .3, .2, .14, 0, .78, -.3);
    for (const s of [-1, 1]) tube(hd, m.str, [[s * .1, .8, .32], [s * .115, .68, .37], [s * .11, .57, .39]], .017, 8, 6);
    this.neckRing = neck;
    { const q = this.collar = grp(t), cm = this.mat.col = M('#1F2C49', { own: 1, rim: .2 }), r = add(q, new THREE.TorusGeometry(.27, .065, 10, 30), cm, 0, .905, -.01); r.rotation.x = PI / 2 + .2; r.scale.z = 1.5; for (const s of [-1, 1]) { const f = box(q, cm, .2, .17, .05, s * .135, .8, .285, .035); f.rotation.set(-.55, s * .3, s * .5); } }
    { const q = this.furC = grp(t); for (let r = 0; r < 3; r++) for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + r * .17, R = .34 + r * .075; const e = ell(q, M(['#B9A78F', '#CBBBA5', '#A08D76'][(i + r) % 3], { r: 1, b: .05 }), .1, .13, .1, Math.sin(a) * R, .95 - r * .085, .02 + Math.cos(a) * R * .95); e.rotation.set(rand(-.4, .4), 0, rand(-.5, .5)); } }
    { const q = this.laceH = grp(t); for (let i = 0; i < 34; i++) { const a = i / 34 * TAU; ell(q, M('#FFFFFF', { r: .9 }), .046, .05, .03, Math.sin(a) * .425, -.012, Math.cos(a) * .37).castShadow = false; } }
    { const q = this.puffG = grp(t), pm = this.mat.puf = M('#E9E3D8', { own: 1, rim: .25 }); [[.09, .435, .37], [.25, .45, .385], [.41, .44, .375], [.57, .4, .345], [.72, .34, .3]].forEach(([y, x, z]) => { const e = add(q, new THREE.TorusGeometry(1, .22, 12, 40), pm, 0, y, 0); e.rotation.x = PI / 2; e.scale.set(x * .93, z * .93, .36); }); tube(q, M('#8D8576', { nb: 1 }), [[0, .02, .47], [0, .4, .48], [0, .76, .38]], .014, 14, 6); const cl = add(q, new THREE.TorusGeometry(.27, .1, 12, 32), pm, 0, .88, 0); cl.rotation.x = PI / 2 + .12; cl.scale.z = 1.3; }
    { const q = this.pack = grp(t), pm = M('#3B3F52', { r: .8 }), p2 = M('#2C2F3F', { r: .8 }); box(q, pm, .66, .74, .34, 0, .46, -.6, .14); box(q, p2, .46, .3, .12, 0, .32, -.79, .06); for (const s of [-1, 1]) tube(q, p2, [[s * .25, .82, -.42], [s * .27, .94, -.12], [s * .27, .84, .27], [s * .3, .52, .46], [s * .38, .22, .34], [s * .4, .16, -.1], [s * .3, .2, -.44]], .04, 30, 8); q.visible = false; }
    { const q = this.snowT = grp(t); for (const [x, y, z, r] of [[-.36, .84, .02, .1], [.37, .83, .05, .11], [-.27, .9, .12, .08], [.28, .9, .1, .07], [-.45, .72, .08, .06], [.44, .71, .1, .06]]) ell(q, M('#FFFFFF', { r: 1, em: '#DDEBFA', ei: .15 }), r, r * .55, r, x, y, z); q.visible = false; }
    this.bellyM = ell(t, m.bel, .001, .001, .001, 0, .3, .2); this.bellyS = grp(t); ell(this.bellyS, this.mat.skin, 1, 1, 1, 0, 0, 0); ell(this.bellyS, M('#E8A384'), .1, .11, .06, 0, .1, .985).castShadow = false; this.belly = 0; this.bellyT = 0; this.pinch = 0;
    const pocket = ell(hd, m.topD, .25, .13, .08, 0, .23, .305); pocket.rotation.x = -.12;
    // 팔다리
    const limb = (mt, r1, r2) => ({ a: add(this.tilt, CYL, mt), b: add(this.tilt, CYL, mt), j: ell(this.tilt, mt, 1, 1, 1), k: ell(this.tilt, mt, 1, 1, 1), r1, r2, end: grp(this.tilt), cur: V(), mid: V() });
    this.arm = {}; this.leg = {};
    for (const k of ['L', 'R']) {
      const s = k === 'L' ? -1 : 1, a = this.arm[k] = limb(m.top, .105, .1), l = this.leg[k] = limb(m.pants, .185, .195);
      a.sh = V(s * .37, .72, 0); a.l1 = .34; a.l2 = .33; a.s = s; l.sh = V(s * .19, -.04, 0); l.l1 = .27; l.l2 = .27; l.s = s;
      ell(a.end, m.skin, .125, .125, .12); const th = ell(a.end, m.skin, .045, .07, .045, -s * .09, .05, .04); th.rotation.z = s * .6;
      a.b.material = m.skin; a.cuff = add(a.end, new THREE.TorusGeometry(.095, .035, 8, 18), m.cuff); a.sleeve = add(this.tilt, new THREE.CylinderGeometry(.13, .175, .24, 20, 1), m.top); a.hem = add(a.sleeve, new THREE.TorusGeometry(.16, .024, 8, 22), m.topD, 0, -.115, 0); a.hem.rotation.x = PI / 2;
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
    this.ears = grp(c); for (const s of [-1, 1]) { ell(this.ears, m.skin, .15, .165, .1, s * .81, -.08, -.02); ell(this.ears, m.ear, .085, .1, .04, s * .83, -.085, .055); }
    const nose = add(c, new THREE.ConeGeometry(.058, .11, 20), M('#F59A7C', { em: '#F07850', ei: .12, rim: .03 }), 0, -.085, .72); nose.scale.set(.85, .8, .7); // 코
    this.surf = (x, y) => HR.z * Math.sqrt(Math.max(0, 1 - (x / HR.x) ** 2 - (y / HR.y) ** 2));
    // 눈
    this.eyes = { open: grp(c), happy: grp(c), sleep: grp(c), squeeze: grp(c), wide: grp(c), heart: grp(c), half: grp(c), wink: grp(c) };
    const dark = m.dark, W = M('#FFFFFF', { em: '#ffffff', ei: .5, nb: 1 }), EW = M('#FFF6EE', { em: '#FFE9DC', ei: .15, nb: 1 });
    this.openEyes = [];
    for (const s of [-1, 1]) {
      const x = s * .285, y = .035, z = this.surf(x, y), ry = s * .36;
      const mk = (k, f) => { const q = grp(this.eyes[k], x, y, z); q.rotation.y = ry; f(q); return q; };
      this.openEyes.push(mk('open', q => { ell(q, EW, .108, .1, .03); ell(q, dark, .076, .096, .034, -s * .008, 0, .01); ell(q, W, .024, .028, .014, -.022, .04, .04); ell(q, W, .011, .013, .01, .024, -.035, .041); tube(q, dark, [[-.115, .055, 0], [-.05, .098, .02], [.04, .1, .02], [.115, .055, 0]], .018, 12, 6); for (const [a, b, dx, dy] of [[.112, .056, .04, .022], [.085, .08, .026, .036]]) tube(q, dark, [[s * a, b, .004], [s * (a + dx), b + dy, .012]], .011, 4, 5); q.scale.setScalar(1.08); }));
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
    const lipLine = M('#C24F55', { nb: 1, r: .4 });
    mk('smile', q => tube(q, lipLine, [[-.095, .025, -.012], [-.045, -.018, .012], [0, -.028, .016], [.045, -.018, .012], [.095, .025, -.012]], .017, 16, 7));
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
    const silver = M('#DADDE4', { r: .22, m: .6, nb: 1 }); for (const s of [-1, 1]) { const e = add(this.ears, new THREE.TorusGeometry(.06, .02, 8, 20), silver, s * .85, -.29, .06); e.rotation.y = .5 * s; } // 귀걸이
    { const q = this.smear = grp(c); [[.17, -.31, .032], [-.16, -.25, .026], [.12, -.4, .024], [-.1, -.39, .03], [.24, -.23, .02], [-.23, -.33, .021], [.02, -.44, .022], [.2, -.4, .017], [-.27, -.22, .016]].forEach(([x, y, r], i) => { const e = ell(q, M('#fff'), r * 2.1, r * 1.5, r * .7, x, y, this.surf(x, y) + r * .2); e.rotation.set(-y * .5, x * 1.1, i); e.castShadow = false; }); q.visible = false; }
    this.zit = ell(c, M('#F0655E', { r: .4, nb: 1 }), .034, .034, .022, .27, -.29, this.surf(.27, -.29) + .012); this.zit.visible = false;
    this.hairG = grp(c);
    { const q = this.pods = grp(c), w = M('#FFFFFF', { r: .25, nb: 1 }); for (const s of [-1, 1]) { const e = grp(q, s * .815, -.1, .3); e.rotation.z = s * .12; ell(e, w, .055, .06, .055); tube(e, w, [[0, 0, .015], [0, -.09, .03], [0, -.17, .035]], .024, 8, 8); } q.visible = false; }
    { const q = this.snowH = grp(c); for (let i = 0; i < 15; i++) { const a = i * 2.4, e = 1.5 - (i / 15) * .85, r = .06 + (i * 7 % 5) * .018; ell(q, M('#FFFFFF', { r: 1, em: '#DDEBFA', ei: .15 }), r * 1.2, r * .6, r * 1.2, Math.sin(a) * Math.cos(e) * .84, Math.sin(e) * .77 + .05, Math.cos(a) * Math.cos(e) * .78); } q.visible = false; }
    { const q = this.coldG = grp(c), rm = M('#F2645F', { op: .5, nb: 1 }); rm.depthWrite = false; for (const s of [-1, 1]) { const e = ell(q, rm, .15, .1, .06, s * .43, -.17, this.surf(.43, -.17) - .015); e.rotation.y = s * .7; e.castShadow = false; } ell(q, M('#F07A70', { r: .5 }), .05, .042, .035, 0, -.075, this.surf(0, -.075) + .022); q.visible = false; }
    // 검은 헤드폰
    const hp = this.headphones = headphoneModel(c);
    hp.visible = false;
    this.hitHead = add(c, new THREE.SphereGeometry(.84, 20, 16), new THREE.MeshBasicMaterial(), 0, .03, 0, false); this.hitHead.visible = false;
  }
  setLook(l) {
    this.look = l; const m = this.mat, k0 = OUTFITS[l.top] ? l.top : 'blackhood', o = OUTFITS[k0], hood = o.kind !== 'tee'; this.hood = hood; const put = (mt, map, c) => { if (!!mt.map !== !!map) mt.needsUpdate = true; mt.map = map || null; mt.color.set(map ? '#ffffff' : c); };
    put(m.top, outTex(k0, 'body')); put(m.arm, o.sleeve ? outTex(k0, 'sleeve') : null, o.arm || o.c); m.topD.color.set(o.trim); m.cuff.color.set(o.cuff || o.trim); m.str.color.set(o.str || '#F3F1EE'); m.bel.color.set(o.c); put(m.pants, o.pmap ? outTex(k0, 'pants') : null, o.pants); if (o.col) m.col.color.set(o.col);
    this.hoodie.visible = o.kind === 'hood'; this.print.visible = false; this.collar.visible = o.kind === 'jacket'; this.furC.visible = o.kind === 'coat'; this.laceH.visible = !!o.lace; this.puffG.visible = o.kind === 'puffer'; if (o.kind === 'puffer') m.puf.color.set(o.c); this.neckRing.visible = o.kind === 'tee' || o.kind === 'hood';
    for (const k of ['L', 'R']) { const a = this.arm[k], bare = o.kind === 'cami', tee = o.kind === 'tee', am = bare || tee ? m.skin : m.arm; a.a.material = a.b.material = a.j.material = am; a.k.material = bare ? m.skin : tee ? m.bel : m.arm; a.cuff.visible = !bare && !tee; a.sleeve.visible = tee; a.sleeve.material = m.bel; }
    this.glasses.visible = l.glasses; this.frog.visible = l.frog; if (this.hairStyle !== l.hair) this.buildHair(l.hair); this.headphones.scale.setScalar(l.frog ? 1.18 : 1); this.crownG.visible = !l.frog; this.hairG.scale.setScalar(l.frog ? .99 : 1.05);
  }
  buildHair(style) {
    this.hairStyle = style; this.ears.visible = style === 'up'; this.clumps = []; const m = this.mat.hair; m.map = HAIR_TEX[style]; m.needsUpdate = true;
    while (this.hairG.children.length) this.hairG.remove(this.hairG.children[0]); this.crownG = grp(this.hairG); m.side = 2;
    const wrap = (b, up) => { const k = grp(this.hairG); this.clumps.push({ k, a: rand(-.25, .25), b, up }); return k; }, A = Math.abs;
    // 앞머리: 눈썹에 살짝 닿고 이마가 비치게, 옆은 광대 쪽으로 자연스럽게 길어져요
    const side = style === 'mid' ? .5 : style === 'up' ? .55 : .3;
    hairSheet(wrap(.3, .5), m, { a0: -1.08, a1: 1.08, s0: .12, k: 1.075, end: a => .945 + tips(a, 5.2, 2.3) * .19 + hsm(.62, 1.06, A(a)) * side, flare: (a, d, v) => -.03 * v * v });
    hairSheet(wrap(.3, .5), m, { a0: -1.0, a1: 1.0, s0: .1, k: 1.055, end: a => .9 + tips(a, 6.7, 5.1) * .2 + hsm(.6, 1, A(a)) * .2 });
    if (style === 'up') {
      hairSheet(this.hairG, m, { k: 1.05, end: a => .72 + hsm(.7, 1.15, A(a)) * .4 + hsm(1.5, 2.3, A(a)) * .62, flare: (a, d) => -d * .25 }); const cap = ell(this.hairG, m, .7, .62, .62, 0, .06, -.05); cap.rotation.x = -.1;
      const pt = grp(this.hairG, 0, .5, -.8), k = wrap(.4, .5); k.position.set(0, 0, 0); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, e = ell(pt, M('#FBFAF7', { r: .9 }), .1, .09, .1, Math.cos(a) * .145, Math.sin(a) * .145, 0); e.rotation.z = a; } pt.rotation.x = -.55;
      const pf = []; for (let i = 0; i <= 14; i++) { const u = i / 14; pf.push(new THREE.Vector2(Math.max(.004, (.1 + Math.sin(Math.min(1, u * 1.5) * PI * .62) * .15) * (u > .72 ? Math.sqrt(Math.max(0, 1 - ((u - .72) / .28) ** 2)) : 1)), -u * 1.25)); } const tail = add(k, new THREE.LatheGeometry(pf, 30), m, 0, .58, -.98); tail.rotation.x = .17; const kn = ell(k, m, .17, .16, .2, 0, .55, -.9); kn.rotation.x = -.4;
    } else {
      const L = style === 'mid' ? 1.98 : 2.56, bend = style === 'mid' ? .1 : .015;
      hairSheet(wrap(.12, .3), m, { k: 1.05, end: a => { const f = hsm(.8, 1.06, A(a)); return .72 + (L - .72) * f + tips(a, 7.4, 1.7) * .07 * f; }, flare: (a, d) => (style === 'mid' ? -.05 * hsm(0, .5, d) + bend * hsm(.4, .75, d) : -.05 * hsm(0, 1.2, d)) - .1 * hsm(1.35, .8, A(a)) * hsm(0, .6, d) });
      const cap = ell(this.hairG, m, .7, .62, .62, 0, .06, -.05); cap.rotation.x = -.1;
      if (style === 'mid') { // 레이어드: 길이가 다른 층
        hairSheet(wrap(.2, .4), m, { a0: .96, a1: TAU - .96, k: 1.085, s0: .2, end: a => 1.5 + tips(a, 3.1, 3.3) * .2, flare: (a, d) => .1 * hsm(.05, .4, d) }); }
      else hairSheet(wrap(.15, .3), m, { a0: 1.0, a1: TAU - 1.0, k: 1.075, s0: .2, end: a => L - .42 + tips(a, 4.6, 4.3) * .2, flare: (a, d) => -.045 * hsm(0, 1, d) });
    }
    this.frizz = grp(this.hairG);
    for (let i = 0; i < 12; i++) { const a = i * 2.399, e = rand(.6, 1.45), d = V(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e) - .1), r = .84, w = rand(-.12, .12); tube(this.frizz, m, [[d.x * r, d.y * r + .04, d.z * r], [d.x * (r + .16) + w, d.y * (r + .16), d.z * (r + .16)], [d.x * (r + rand(.12, .22)) + w * 2.6, d.y * (r + .21), d.z * (r + .22)]], .034, 8, 6); }
  }
  // ── 자세 ──
  reset(snap) {
    Object.assign(this.T, { rx: 0, rz: 0, hy: .58, lean: 0, twist: 0, sway: 0, hx: 0, hX: 0, hY: 0, hZ: 0, knee: 0, elbow: 0 });
    this.T.L = { v: V(-.53, .16, .1) }; this.T.R = { v: V(.53, .16, .1) }; this.T.FL = V(-.18, .08, .03); this.T.FR = V(.18, .08, .03);
    this.rate = 11; this.handK = 14;
    if (snap) { for (const k in this.T) if (typeof this.T[k] === 'number') this.P[k] = this.T[k]; }
  }
  setSmear(cols, n) { this.smear.visible = n > 0; this.smear.children.forEach((e, i) => { e.visible = i < n; if (cols) e.material = M(cols[i % cols.length], { r: .4 }); }); }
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
    this.belly = damp(this.belly, this.bellyT, 6, dt); this.bellyM.visible = this.belly > .02; { const b = this.belly, q = this.pinch; this.bellyM.scale.set(Math.max(.001, .31 * b * (1 - q * .28)), Math.max(.001, .235 * b * (1 + q * .12)), Math.max(.001, (.2 + q * .1) * b)); this.bellyM.position.set(0, .34, .2 + b * .06 + q * .02); this.bellyS.visible = b > .02; this.bellyS.scale.set(Math.max(.001, .31 * b * (1 - q * .3)), Math.max(.001, .17 * b * (1 + q * .1)), Math.max(.001, (.225 + q * .13) * b)); this.bellyS.position.set(0, .15 - q * .015, .2 + b * .07 + q * .04); }
    this.head.rotation.set(P.hX - this.sq * .3, P.hY, P.hZ); this.head.position.y = .9 + br * .7 - this.sq * .15;
    this.buttBig = damp(this.buttBig, this.buttT, 9, dt); this.butt.forEach((b, i) => { const g = this.buttBig, r = .165 + g * .09, j = 1 + Math.sin(this.buttW * 2 + i * PI) * .1 * g; b.scale.set(r * j, r / j, r * .95); b.position.set((i ? 1 : -1) * (.14 + g * .04), -.05 - g * .05, -.17 - g * .1); });
    this.root.updateMatrixWorld(true);
    // 표정
    for (const k of ['blush', 'puff', 'mess', 'brow', 'browA']) f[k] = damp(f[k], F[k], k === 'mess' ? 7 : 12, dt);
    for (const k of ['squish', 'stL', 'stR']) { this.fv[k] += ((F[k] - f[k]) * 260 - this.fv[k] * 15) * dt; f[k] += this.fv[k] * dt; }
    const inf = this.faceMesh.morphTargetInfluences; inf[0] = f.squish; inf[1] = f.stL; inf[2] = f.stR; inf[3] = f.puff;
    this.blinkT -= dt; if (this.blinkT < -.13) this.blinkT = rand(1.8, 4.5);
    for (const k in this.eyes) this.eyes[k].visible = k === F.eyes;
    for (const e of this.openEyes) e.scale.y = this.blinkT < 0 ? .12 : 1.12;
    this.mouthS = damp(this.mouthS, 1, 16, dt); let talked = false; for (const k in this.mouths) { if (talked && k === 'open') continue; const q = this.mouths[k]; q.visible = k === F.mouth; q.scale.setScalar(this.mouthS * (F.big || 1)); if (this.talking && k !== 'sleep') { const a = Math.abs(Math.sin(t * 13) * Math.sin(t * 5.3 + 1)); if (q.visible && /smile|smirk|flat|wave|frown/.test(k)) { q.visible = false; this.mouths.open.visible = true; this.mouths.open.scale.set(.55 + a * .15, .2 + a * .55, .8); talked = true; } else q.scale.y *= .75 + a * .5; } }
    this.blushMat.opacity = clamp(f.blush, 0, .95);
    this.blushes.forEach((b, i) => { const s = i ? 1 : -1, st = i ? f.stR : f.stL; b.position.set(s * (.475 + st * .3 - f.squish * .12 + f.puff * .08), -.2 - st * .03, .5 + st * .015 + f.squish * .1 + f.puff * .07); b.rotation.y = s * (.78 - st * .35); b.scale.set(.125 + st * .13, .085 + f.blush * .025 + st * .035, .04 + st * .02); });
    this.brows.forEach((b, i) => { b.position.y = .2 + f.brow * .06; b.rotation.z = (i ? 1 : -1) * (-f.browA * .4 - .14); });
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
Object.assign(Character.prototype, BoyKit.handMixin);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 22, 1, true);
const LOCK = (() => { // 끝이 뾰족한 머리 뭉치
  const g = new THREE.SphereGeometry(1, 22, 20), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = y < .2 ? 1 - .5 * ((.2 - y) / 1.2) ** 1.5 : 1; p.setXYZ(i, p.getX(i) * k * 1.12, y * (y < 0 ? 1.18 : 1), p.getZ(i) * (.6 + .4 * k)); }
  g.computeVertexNormals(); return g;
})();
const SOFT = (() => { // 끝이 둥글게 말린 머리 뭉치
  const g = new THREE.SphereGeometry(1, 24, 24), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), r = Math.hypot(p.getX(i), p.getZ(i)) || 1, k = Math.pow(Math.max(0, 1 - Math.abs(y) ** 4), .5) / Math.max(.02, r) * Math.min(1, r * 40); p.setX(i, p.getX(i) * k * (y < 0 ? 1 + y * .12 : 1)); p.setZ(i, p.getZ(i) * k * (y < 0 ? 1 + y * .12 : 1)); }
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
