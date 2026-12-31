// 오월이. 하얀 스코티쉬폴드. 늘 혀를 살짝 내밀고 있어요. 돌아다니고, 슬리퍼에 발 넣고, 침대에 기대고, 냥펀치도 해요
function catModel(p) {
  const g = grp(p), w = M('#FFFDF9', { rim: .2 }), w2 = M('#F6EFE8', { rim: .16 }), ep = M('#F6CFCB'), pk = M('#F08F98'), tg = M('#F77F90', { r: .35 }), am = M('#E9950C', { r: .22, nb: 1, em: '#E08600', ei: .2 }), dk = M('#1E1718', { r: .2, nb: 1 }), rimE = M('#8A5A50', { nb: 1 }), hi = M('#FFFFFF', { em: '#ffffff', ei: .5, nb: 1 }), c = { g };
  const b = c.body = grp(g, 0, .31, 0); ell(b, w, .225, .21, .3); ell(b, w, .2, .16, .22, 0, -.055, .02); ell(b, w, .165, .185, .16, 0, .04, .19); ell(b, w, .235, .215, .205, 0, -.005, -.13);
  for (const [x, y, z, r] of [[0, .03, .345, 0], [-.075, .06, .325, .3], [.075, .06, .325, -.3], [-.045, -.06, .325, .15], [.045, -.06, .325, -.15], [-.12, -.01, .28, .4], [.12, -.01, .28, -.4]]) { const q = add(b, LOCK, w2); q.position.set(x, y, z); q.scale.set(.052, .1, .045); q.rotation.set(-.2, 0, r); } // 가슴털
  const H = c.head = grp(g, 0, .56, .3), h = grp(H, 0, .045, .0); h.scale.set(1.3, 1.22, 1.2); for (const s of [-1, 1]) { ell(h, w, .085, .075, .08, s * .125, -.075, .09); ell(h, M('#FBC3C4', { nb: 1, r: .9 }), .034, .02, .012, s * .148, -.058, .152).castShadow = false; } ell(h, w, .222, .222, .195); ell(h, w, .2, .13, .17, 0, -.085, .02); ell(h, w, .13, .09, .12, 0, .13, .02);
  for (const s of [-1, 1]) { const e = grp(h, s * .15, .165, .03); e.rotation.set(.35, s * .25, -s * .42); ell(e, w, .085, .036, .075); const t = add(e, new THREE.ConeGeometry(.05, .13, 14), w, s * .085, -.018, .012); t.rotation.z = -s * (PI / 2 + .35); t.scale.z = .55; ell(e, ep, .058, .012, .05, s * .02, -.022, .034); } // 옆으로 접힌 귀
  c.open = grp(h); c.shut = grp(h); c.pup = [];
  for (const s of [-1, 1]) { const e = grp(c.open, s * .1, .032, .163); e.rotation.y = s * .4; ell(e, rimE, .06, .06, .018); ell(e, am, .054, .054, .024, 0, 0, .004); c.pup.push(ell(e, dk, .034, .041, .018, 0, 0, .017)); ell(e, hi, .014, .016, .008, -.014, .02, .034); ell(e, hi, .007, .007, .006, .015, -.014, .036); tube(c.shut, dk, [[s * .148, .038, .15], [s * .1, .016, .185], [s * .054, .03, .195]], .0095, 10, 6); }
  ell(h, w, .062, .055, .05, -.045, -.055, .175); ell(h, w, .062, .055, .05, .045, -.055, .175); ell(h, pk, .024, .021, .018, 0, .002, .2); tube(h, pk, [[0, -.01, .21], [0, -.05, .222]], .006, 5, 5);
  const m = c.mouth = grp(h, 0, -.092, .196); c.jaw = ell(m, M('#8E3B46', { nb: 1 }), .034, .026, .022, 0, 0, 0); c.tongue = ell(m, tg, .022, .034, .014, 0, -.018, .02); for (const s of [-1, 1]) tube(m, M('#B98A88', { nb: 1 }), [[0, .034, .022], [s * .03, .006, .02], [s * .056, -.03, .002]], .0055, 8, 5); ell(h, w, .07, .035, .06, 0, -.145, .13);
  for (const s of [-1, 1]) for (const y of [0, .03, .06]) tube(h, M('#EFE6DF', { nb: 1 }), [[s * .085, -.075 + y * .4, .19], [s * .19, -.095 + y, .19], [s * .3, -.15 + y * 1.8, .15]], .0038, 8, 4);
  c.legs = [[-.095, .19], [.095, .19], [-.12, -.18], [.12, -.18]].map(([x, z]) => { const l = grp(g, x, .26, z); ell(l, w, .072, .16, .076, 0, -.1, 0); ell(l, w, .084, .055, .098, 0, -.208, .026); return l; });
  c.tail = grp(g, 0, .36, -.27); const pts = [[0, 0, 0], [0, .06, -.12], [.02, .18, -.2], [.05, .34, -.2], [.08, .46, -.13]]; tube(c.tail, w, pts, .06, 16, 9); ell(c.tail, w, .085, .13, .085, .045, .28, -.2); ell(c.tail, w, .07, .1, .07, .075, .42, -.15);
  return c;
}
function catHouse(p) { // 노란 곰돌이 스크래처 집
  const g = grp(p, 2.72, 0, .42), y = M('#E9A92F'), b = M('#B89A78', { b: .06 }); box(g, b, 1.05, .55, .62, 0, .28, -.02, .04); box(g, y, 1.1, .56, .06, 0, .28, .3, .05); for (const s of [-1, 1]) ell(g, y, .1, .1, .035, s * .42, .6, .3); box(g, b, 1.0, .05, .58, 0, .57, -.02, .02); box(g, M('#3A2A22'), .5, .36, .02, .08, .25, .333, .009);
  for (const x of [-.04, .2]) { tube(g, M('#FFFFFF'), [[x, .42, .35], [x, .26, .36]], .008, 4, 5); ell(g, M('#FFFFFF', { r: 1 }), .06, .06, .05, x, .2, .365); } for (const x of [-.47, .47]) for (const Y of [.1, .47]) ell(g, M('#2A2422'), .02, .02, .012, x, Y, .335); return g;
}
function slippers(p) { const g = grp(p, -1.5, .06, 1.4), m = M('#F2C64C'); for (const [x, z, r] of [[0, 0, .5], [-.42, .22, .15]]) { const s = grp(g, x, .035, z); s.rotation.y = r; ell(s, m, .125, .035, .25); const q = add(s, new THREE.SphereGeometry(1, 18, 10, 0, TAU, 0, PI / 2), M('#F2C64C', { ds: 1 }), 0, .01, .05); q.scale.set(.135, .13, .13); ell(s, M('#D9A92F'), .09, .012, .19, 0, .03, -.03); } return g; }
const FURN = [[-1.3, -.98, -PI / 2, '침대'], [.72, -1.62, PI, '옷장'], [-1.3, -.35, -PI / 2, '침대'], [1.6, -.42, PI, '의자']]; // 긁는 곳
const Cat = {
  init(scene) { catHouse(scene); slippers(scene); this.c = catModel(scene); const g = this.c.g; g.scale.setScalar(1.12); g.position.set(1.35, 0, 1.35); this.hit = add(g, new THREE.BoxGeometry(.62, .95, .85), new THREE.MeshBasicMaterial(), 0, .42, .05, false); this.hit.visible = false; this.mode = 'sit'; this.t = 3; this.p = { pitch: 0, low: 0, yaw: .3, side: 0 }; this.time = 0; this.happy = 0; this.wow = 0; this.held = false; this.on = ''; this.el = document.querySelector('#cb'); this.sayT = 0; this.punch = 0; this.yawnT = 0; this.sq = 0; this.sv = 0; this.cool = 12; this.scr = 0; this.near = false; },
  say(t, d = 2) { this.el.textContent = t; this.el.classList.add('on'); this.sayT = d; },
  pos() { return this.c.g.position; },
  get onBed() { return this.on === 'bed'; },
  go(x, z, sp = .75, then = '', yaw) { this.mode = 'walk'; this.tx = x; this.tz = z; this.sp = sp; this.then = then; this.thenYaw = yaw; },
  pet() {
    this.wow = 0; if (['walk', 'loaf', 'side', 'lean', 'slip'].includes(this.mode) && !this.on) this.mode = 'sit'; this.t = 5; const p = this.pos().clone(); p.y += 1.05;
    if (!this.held && Math.random() < .3) { this.punch = 1.1; this.mode = this.on ? this.mode : 'sit'; this.say(pick(['냥펀치!', '팡', '팡팡'])); Sound.meow(); fx('star', p.clone().add(V(.15, -.15, .3)), V(.2, .5, .3), .9, { s: .8 }); return; }
    this.happy = 3.2; this.boing(3); this.say(pick(['냐앙~', '골골골골…', '야옹', '메롱', '먀아'])); Math.random() < .5 ? Sound.meow() : Sound.purr(); for (let i = 0; i < 4; i++) fx('heart', p.clone().add(V(rand(-.25, .25), rand(0, .2), .2)), V(rand(-.3, .3), .8, .1), 1.4, { s: .7, sway: .4 });
  },
  boing(v = 2.5) { this.sv += v; },
  startle() { this.boing(4); this.wow = 2.4; this.happy = 0; this.say('?!', 2); },
  hop(b, on, end, yaw) { this.mode = 'hop'; this.h = 0; this.a = this.pos().clone(); this.b = b; this.to = on; this.end = end; this.p.yaw = yaw; },
  topY(k) { if (k === 'bed') { const b = RM.blanket; return b.position.y + b.scale.y * .29 - .02; } return k === 'house' ? .6 : 0; },
  next() { // 다음에 뭐 할지
    const r = C.root.position, k = Math.random();
    if (this.on === 'house') return this.hop([1.75, 1.1], '', 'sit', -.6);
    if (k < .2) { const f = pick(FURN); this.furn = f[3]; return this.go(f[0], f[1], .9, 'lean', f[2]); } if (k < .3) return this.go(-1.38, 1.12, .8, 'slip', -.15); if (k < .37) return this.go(1.8, 1.0, .9, 'house'); if ((k < .7 || this.cool < -25) && r.z > -.5) return this.go(clamp(r.x + (this.pos().x < r.x ? -1.27 : 1.27), -2.1, 2.3), clamp(r.z + rand(.1, .5), -.4, 1.8), .85, 'come'); if (k > .9) return this.go(rand(-1.7, 1.9), rand(.9, 1.85), 2.2); this.go(rand(-1.7, 2.0), rand(-.35, 1.85));
  },
  update(dt, bedded) {
    const c = this.c, g = c.g, P = g.position; this.time += dt; this.cool -= dt; for (let i = 0; i < 2; i++) { this.sv += (-170 * this.sq - 7 * this.sv) * dt / 2; this.sq += this.sv * dt / 2; } this.sq = clamp(this.sq, -.28, .28); const t = this.time; for (const k of ['happy', 'wow', 't', 'sayT', 'punch', 'yawnT']) this[k] -= dt; if (this.sayT < 0) this.el.classList.remove('on');
    if (bedded && this.mode !== 'hop' && !this.onBed) { if (this.on) this.hop([1.75, 1.1], '', 'sit', -.6); else if (Math.hypot(P.x + 1.35, P.z + .5) > .25) { if (this.mode !== 'walk' || this.tx !== -1.35) this.go(-1.35, -.5, 1.3); } else this.hop([-1.62, -1.92], 'bed', 'loaf', .5); } // 잘 때는 침대 발치로
    if (!bedded && this.onBed && this.mode !== 'hop') this.hop([-1.2, .1], '', 'sit', .8);
    if (this.mode === 'hop') { this.h += dt * 2.2; const u = Math.min(1, this.h), top = this.topY(this.to); P.set(this.a.x + (this.b[0] - this.a.x) * u, this.a.y + (top - this.a.y) * u + Math.sin(u * PI) * .6, this.a.z + (this.b[1] - this.a.z) * u); if (u >= 1) { this.on = this.to; this.mode = this.end; this.t = rand(7, 12); } }
    else if (this.on) P.y = damp(P.y, this.topY(this.on), 14, dt);
      if (this.mode !== 'walk') this.ev = false;
      if (!this.held && !this.on && this.mode !== 'hop' && C.root.visible) { const r = C.root.position, ex = P.x - r.x, G = this.mode === 'side' ? 1.45 : 1.18; // 채현이랑 안 겹치게 옆으로 비켜요
        if (r.z > -.7 && Math.abs(r.x) < 3 && Math.abs(ex) < G && !this.ev) { if (this.mode === 'walk' && Math.abs(ex) > G - .1) { P.x = r.x + (ex < 0 ? -G : G); this.mode = 'sit'; this.then = ''; this.t = rand(2, 5); } else { let d = ex < 0 ? -1 : 1; if (r.x + d * 1.29 < -2.1 || r.x + d * 1.29 > 2.3) d = -d; this.go(clamp(r.x + d * 1.29, -2.1, 2.3), clamp(P.z, .2, 1.4), 2.3, 'sit'); this.ev = true; } } }
    if (this.mode === 'walk') {
      const dx = this.tx - P.x, dz = this.tz - P.z, d = Math.hypot(dx, dz);
      if (d < .08) { if (this.then === 'house') this.hop([2.72, .42], 'house', pick(['loaf', 'sit']), -.35); else { this.near = this.then === 'come'; if (this.near) this.then = ''; this.mode = this.then || pick(['sit', 'sit', 'loaf', 'lick', 'side', 'side']); if (this.thenYaw !== undefined) this.p.yaw = this.thenYaw; this.t = this.then ? rand(6, 9) : rand(4, 9); if (this.mode === 'side') this.p.yaw = pick([-1.2, 1.2]); if (this.mode === 'lean') { this.say('벅벅벅', 2.4); this.scr = 6; } } this.then = ''; }
      else { this.p.yaw = Math.atan2(dx, dz); P.x += dx / d * this.sp * dt; P.z += dz / d * this.sp * dt; }
      if ((this.stuck = (this.stuck || 0) + dt) > 9) { this.stuck = 0; this.mode = 'sit'; this.t = 2; }
    } else { this.stuck = 0; if (!this.onBed && !this.held && this.mode !== 'hop' && this.t < 0 && !(this.mute > this.time)) { this.next(); if (Math.random() < .2) { this.say(pick(['냥', '야옹', '…'])); Sound.meow(); } } }
    if (this.yawnT < -14 && ['sit', 'loaf', 'side'].includes(this.mode) && Math.random() < dt * .06) { this.yawnT = 1.7; this.say('하아암', 1.6); }
    if (this.mode !== 'lean') this.scr = 0; else { this.scr -= dt; if (Math.random() < dt * 3) fx('puff', V(P.x + Math.sin(this.p.yaw) * .45, .75, P.z + Math.cos(this.p.yaw) * .45), V(rand(-.3, .3), .2, .2), .5, { s: .4 }); } const m = this.mode, w = m === 'walk', loaf = m === 'loaf' || m === 'slip', sit = m === 'sit' || m === 'lick' || m === 'churu', f = t * (this.sp || .75) * 13, yw = this.yawnT > 0 ? Math.sin(this.yawnT / 1.7 * PI) : 0;
    this.p.pitch = damp(this.p.pitch, m === 'lean' ? 1.32 : sit ? .72 : 0, 7, dt); this.p.low = damp(this.p.low, loaf ? 1 : 0, 6, dt); this.p.side = damp(this.p.side, m === 'side' ? 1 : 0, 6, dt); g.rotation.y += Math.atan2(Math.sin(this.p.yaw - g.rotation.y), Math.cos(this.p.yaw - g.rotation.y)) * (1 - Math.exp(-7 * dt));
    if (!w && !this.on && ['sit', 'loaf', 'lick'].includes(m)) this.p.yaw = damp(this.p.yaw, clamp(this.p.yaw, -.9, .9), 2, dt);
    const s = this.p.pitch, l = this.p.low, S1 = this.p.side, br = Math.sin(t * (loaf ? 1.8 : 3)) * .006, up = Math.max(0, s - .72) / .6;
    g.rotation.z = S1 * (this.p.yaw > 0 ? 1 : -1) * 1.25; if (!this.on && m !== 'hop') P.y = S1 * .13;
    c.body.rotation.x = -s * .95; c.body.position.set(0, .31 - s * .03 - l * .13 + (w ? Math.abs(Math.sin(f)) * .012 : 0) + br + up * .1, -s * .06); c.body.scale.set(1 + l * .14, 1 - l * .05, 1 - l * .06 + up * .15); { const j = this.sq + (w ? Math.sin(f * 2) * .035 : Math.sin(t * 2.6) * .012), z = 1.12; g.scale.set(z * (1 - j * .6), z * (1 + j), z * (1 - j * .6)); }
    c.head.position.set(0, .56 + s * .15 - l * .17 + br * 2 + up * .1, .3 - s * .17 - l * .02 - up * .02); c.head.rotation.set(-yw * .3, 0, 0);
    c.legs.forEach((q, i) => { const ph = i === 0 || i === 3 ? 0 : PI, fr = i < 2; q.rotation.x = w ? Math.sin(f + ph) * .5 : fr ? 0 : -s * .8 * (1 - up); q.scale.set(1, 1 - l * .7, 1); q.position.set((i % 2 ? 1 : -1) * (fr ? .095 : .12), .26 - l * .16 - (fr ? 0 : s * .05), fr ? .19 - s * .06 : -.18 + s * .09); });
    if (up > .02) for (const i of [0, 1]) { c.legs[i].position.y = .26 + up * .36; c.legs[i].position.z = .15 + up * .02; c.legs[i].rotation.x = -up * (1.15 + Math.sin(t * 9 + i * PI) * .28); }
    if (m === 'slip') for (const i of [0, 1]) { c.legs[i].scale.y = .85; c.legs[i].rotation.x = -1.35; c.legs[i].position.y = .11; }
    if (S1 > .05) c.legs.forEach((q, i) => { q.rotation.x = S1 * ((i < 2 ? -.7 : -.95) + Math.sin(t * 1.3 + i) * .06); });
    if (m === 'pang') { c.body.rotation.x = .24 + Math.abs(this.sq) * .5; c.body.position.y = .33; c.legs[0].scale.y = c.legs[1].scale.y = .82; c.head.position.y = .47; } if (m === 'churu') { c.head.rotation.set(-.12 + Math.sin(t * 9) * .05, 0, Math.sin(t * 2) * .05); c.head.position.z += .06; } else if (m === 'lick') { c.head.rotation.x = .3 + Math.sin(t * 7) * .12; c.legs[0].rotation.x = -1.35; c.legs[0].position.y = .36; } else if (!w) { c.head.rotation.y = m === 'lean' ? 1.15 : Math.sin(t * .7) * .3 * (loaf ? .25 : 1); c.head.rotation.z = this.happy > 0 ? Math.sin(t * 6) * .14 : m === 'lean' ? .22 : S1 * -.5 * (this.p.yaw > 0 ? 1 : -1) + Math.sin(t * .8) * .09; }
    if (this.punch > 0) { const a = Math.abs(Math.sin(this.punch * 9)); c.legs[1].rotation.x = -1.0 - a * .8; c.legs[1].position.y = .36; c.legs[1].position.z = .2 + a * .12; }
    c.tail.rotation.set(s * .9 + l * .9 - up * .4, 0, Math.sin(t * (this.happy > 0 ? 7 : 2.2)) * (.35 + (w ? .1 : 0))); c.tail.position.y = .36 - s * .2 - l * .17; if (m === 'pang') { c.tail.rotation.set(-.35, 0, Math.sin(t * 9) * .18); c.tail.position.y = .46; }
    const doze = m === 'loaf' && this.wow <= 0, shut = this.wow <= 0 && (doze || this.happy > 0 || yw > .4 || (t % 4.3) < .13); c.open.visible = !shut; c.shut.visible = shut; const k = this.wow > 0 ? 1.25 : 1; c.pup.forEach(q => q.scale.set(.034 * k, .041 * k, .018)); c.jaw.scale.set(.034 + yw * .022, .026 + yw * .06, .022); c.jaw.position.y = -yw * .035; c.tongue.scale.set(.022, .034 + yw * .02 + (m === 'lick' ? Math.abs(Math.sin(t * 7)) * .02 : m === 'churu' ? Math.abs(Math.sin(t * 9)) * .035 : 0), .014); c.tongue.position.y = -.018 - yw * .05;
  },
};
